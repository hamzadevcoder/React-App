import{c as s,j as e}from"./index-nToiGWT8.js";/**
 * @license lucide-react v0.477.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c=[["path",{d:"M5 12h14",key:"1ays0h"}]],l=s("Minus",c);/**
 * @license lucide-react v0.477.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=[["polyline",{points:"22 17 13.5 8.5 8.5 13.5 2 7",key:"1r2t7k"}],["polyline",{points:"16 17 22 17 22 11",key:"11uiuu"}]],g=s("TrendingDown",b);/**
 * @license lucide-react v0.477.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]],p=s("TrendingUp",x),m=({title:r,value:t,icon:n,trend:o,trendValue:i,color:d="facebook-blue"})=>{const a={"facebook-blue":"text-facebook-blue bg-facebook-blue/10 dark:bg-facebook-blue/20","facebook-green":"text-facebook-green bg-facebook-green/10 dark:bg-facebook-green/20","instagram-pink":"text-instagram-pink bg-instagram-pink/10 dark:bg-instagram-pink/20",purple:"text-purple-500 bg-purple-500/10 dark:bg-purple-500/20",orange:"text-orange-500 bg-orange-500/10 dark:bg-orange-500/20"};return e.jsxs("div",{className:"bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-sm font-medium text-gray-500 dark:text-gray-400",children:r}),n&&e.jsx("div",{className:`p-2 rounded-lg ${a[d]||a["facebook-blue"]}`,children:e.jsx(n,{size:18})})]}),e.jsxs("div",{className:"flex items-end justify-between",children:[e.jsx("div",{className:"text-2xl font-bold text-gray-900 dark:text-white",children:t}),o&&e.jsxs("div",{className:`flex items-center gap-1 text-sm font-medium ${o==="up"?"text-green-500":o==="down"?"text-red-500":"text-gray-400"}`,children:[o==="up"?e.jsx(p,{size:16}):o==="down"?e.jsx(g,{size:16}):e.jsx(l,{size:16}),e.jsx("span",{children:i})]})]})]})};export{m as K,p as T};
