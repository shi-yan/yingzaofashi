import {cpSync,mkdirSync,copyFileSync,readFileSync,writeFileSync} from 'node:fs'

const base='https://shi-yan.github.io/yingzaofashi/'
const image=base+'assets/img/pavilion-card.png'
const alt='A two-storey Chinese timber pavilion with red columns, blue tiled roofs and trees, beside the 營造法式 seal.'
function published(page,atlas=false){
 const url=atlas?base+'atlas.html':base
 const title=atlas?'營造法式 · Timber Atlas':'營造法式 · Pavilion Studio'
 const description=atlas?
  'Explore the timber components of the Yingzao Fashi in 3D, with bilingual notes, dimensions, OpenSCAD code and downloadable STL models.':
  'Design a Chinese timber pavilion in 3D. Adjust the roof, columns and floors, then pull the layers apart to see how Song dynasty timber joints fit together.'
 return page.replace(/<link rel="icon" [^>]+>/,`<link rel="icon" type="image/png" href="assets/img/favicon.png">
<link rel="apple-touch-icon" sizes="180x180" href="assets/img/favicon.png">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#a93822">
<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="營造法式 · Yingzao Fashi">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${alt}">`)
}

// Only published viewers include Tag Manager. Keep offline bundles self-contained.
const analytics=`<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-N3VDGGNN"></script>`
mkdirSync('dist',{recursive:true})
for(const [source,target] of [['Timber-Atlas.html','atlas.html'],['Pavilion.html','index.html']]){
 let page=published(readFileSync(source,'utf8'),target==='atlas.html')
 if(target==='index.html')page=page.replace(/<script type="text\/plain" id="ez-source">[\s\S]*?<\/script>/,'')
 if(target==='index.html')page=page.replace(/<script type="application\/json" id="ambient-data">[\s\S]*?<\/script>/,'')
 if(target==='index.html')page=page.replace(/<script type="text\/plain" data-manual="[^"]+">[\s\S]*?<\/script>/g,'')
 if(process.env.GITHUB_ACTIONS==='true'){
  const title='</title>'
  if(!page.includes(title))throw Error('Missing title in '+source)
  page=page.replace(title,title+'\n'+analytics)
 }
 writeFileSync('dist/'+target,page)
}
cpSync('assets/sounds','dist/assets/sounds',{recursive:true})
mkdirSync('dist/assets/js/vendor',{recursive:true})
for(const path of ['vendor/jspdf.umd.min.js','vendor/jspdf.LICENSE','manual-data.js','manual.js'])
 copyFileSync('assets/js/'+path,'dist/assets/js/'+path)
copyFileSync('assets/js/vendor/ez-tree.umd.js','dist/assets/js/vendor/ez-tree.umd.js')
writeFileSync('dist/building.html',published(readFileSync('building.html','utf8')))
copyFileSync('LICENSE','dist/LICENSE.txt')
mkdirSync('dist/assets/img',{recursive:true})
for(const image of ['favicon.png','pavilion-card.png'])copyFileSync('assets/img/'+image,'dist/assets/img/'+image)

// The render tab loads its own model scripts. Studio only passes a URL.
const renderPage=readFileSync('render.html','utf8')
const renderAssets=[...renderPage.matchAll(/<script src="([^"]+)"/g)].map(match=>match[1])
for(const path of ['render.html','assets/css/building.css',...renderAssets,'experiments/render/trace.bundle.js']){
 if(path.includes('/'))mkdirSync('dist/'+path.slice(0,path.lastIndexOf('/')),{recursive:true})
 copyFileSync(path,'dist/'+path)
}
