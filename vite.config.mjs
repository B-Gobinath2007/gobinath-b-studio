import tailwind from '@tailwindcss/vite'
import {loadEnv} from 'vite'
export default ({mode})=>{
const url=loadEnv(mode,process.cwd()).VITE_SITE_URL?.replace(/\/$/,'')
return {plugins:[tailwind(),{name:'seo',transformIndexHtml(html){return url?html.replace('</head>',`<link rel="canonical" href="${url}/"><meta property="og:url" content="${url}/"></head>`).replace('content="/images/',`content="${url}/images/`):html},generateBundle(){if(url)this.emitFile({type:'asset',fileName:'sitemap.xml',source:`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}/</loc></url></urlset>`})}}]}}
