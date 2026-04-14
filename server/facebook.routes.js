import express from 'express';
import facebookService from './facebook.service.js';

const router = express.Router();

/**
 * MOCK DATABASE 
 * Used to store session mapping since we don't have a real DB.
 * Maps session ID string -> { accessToken, expiresIn, profileData }
 */
const mockDb = new Map();

// Helper to determine the "session ID" for testing. 
// We will use a predictable session ID "local_dev_user" for this single-user tool.
const getSessionId = (req) => {
  return "local_dev_user";
}

/**
 * GET /api/facebook/status
 * Returns connection state to the frontend.
 */
router.get('/status', (req, res) => {
  const session = mockDb.get(getSessionId(req));
  
  if (session && session.accessToken) {
    return res.json({
      connected: true,
      profile: session.profileData
    });
  }
  
  return res.json({ connected: false, profile: null });
});

/**
 * POST /api/facebook/connect
 * Receives short-lived token from frontend, exchanges it, tests it, and stores it.
 */
router.post('/connect', async (req, res) => {
  try {
    const { shortLivedToken } = req.body;
    if (!shortLivedToken) {
      return res.status(400).json({ error: 'Missing shortLivedToken' });
    }

    // 1. Exchange for long-lived token
    const tokenData = await facebookService.exchangeForLongLivedToken(shortLivedToken);
    const longLivedToken = tokenData.access_token;
    
    // 2. Fetch basic user profile to confirm it works & to cache name/picture
    const profile = await facebookService.get('/me', longLivedToken, {
      fields: 'id,name,email,picture.width(200).height(200)'
    });

    // 3. Store securely in our "Database"
    const sessionId = getSessionId(req);
    mockDb.set(sessionId, {
      accessToken: longLivedToken,
      expiresIn: tokenData.expires_in,
      profileData: {
        id: profile.id,
        name: profile.name,
        email: profile.email,
        picture: profile.picture?.data?.url
      }
    });

    res.json({ success: true, profile: mockDb.get(sessionId).profileData });
  } catch (error) {
    console.error('Connect error:', error);
    res.status(500).json({ error: 'Failed to connect Facebook account', details: error.message });
  }
});

/**
 * DELETE /api/facebook/disconnect
 * Revokes Graph API token via the API and clears local mock DB.
 */
router.delete('/disconnect', async (req, res) => {
  try {
    const session = mockDb.get(getSessionId(req));
    if (session && session.accessToken) {
      // Revoke from Facebook side
      await facebookService.delete('/me/permissions', session.accessToken);
      // Remove from our DB
      mockDb.delete(getSessionId(req));
    }
    res.json({ success: true });
  } catch (error) {
    console.error('Disconnect error:', error);
    // Even if Graph fails, delete local
    mockDb.delete(getSessionId(req));
    res.status(500).json({ error: 'Failed to fully disconnect', details: error.message });
  }
});

/**
 * GET /api/facebook/data/:section
 * Dynamic endpoint to fetch particular Graph API edge.
 * Proxies securely without exposing token.
 */
router.get('/data/:section', async (req, res) => {
  try {
    const session = mockDb.get(getSessionId(req));
    if (!session || !session.accessToken) {
      return res.status(401).json({ error: { code: 190, message: 'User is not connected' } });
    }

    const { section } = req.params;
    let endpoint = '/me';
    let params = {};

    switch (section) {
      case 'profile':
        endpoint = '/me';
        params = { fields: 'id,name,email,picture.width(150),birthday' };
        break;
      case 'friends':
        endpoint = '/me/friends'; // Note: Only returns friends who ALSO use the app
        params = { fields: 'name,picture.width(50)' };
        break;
      case 'posts':
        endpoint = '/me/posts';
        params = { limit: 10, fields: 'message,created_time,full_picture' };
        break;
      case 'photos':
        endpoint = '/me/photos';
        params = { type: 'uploaded', limit: 10, fields: 'images,created_time' };
        break;
      case 'pages':
        endpoint = '/me/accounts';
        params = { fields: 'name,category,followers_count,picture.width(50)' };
        break;
      case 'likes':
        endpoint = '/me/likes';
        params = { fields: 'name,category', limit: 15 };
        break;
      default:
        return res.status(400).json({ error: 'Invalid section' });
    }

    // Call Graph API
    const data = await facebookService.get(endpoint, session.accessToken, params);
    
    // We could add simple caching here to prevent Rate limits, 
    // but typically Graph API rate limits are high enough for general testing.
    res.json(data);
    
  } catch (error) {
    res.status(error.code === 190 ? 401 : 500).json({
      error: { code: error.code, message: error.message, isAuthError: error.isAuthError }
    });
  }
});

export default router;
