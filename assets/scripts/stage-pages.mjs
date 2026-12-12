import {mkdirSync,copyFileSync,readFileSync,writeFileSync} from 'node:fs'

// Only published viewers include Tag Manager. Keep offline bundles self-contained.
const analytics=`<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-N3VDGGNN"></script>`
mkdirSync('dist',{recursive:true})
for(const [source,target] of [['Timber-Atlas.html','atlas.html'],['Pavilion.html','index.html']]){
 let page=readFileSync(source,'utf8')
 if(target==='index.html')page=page.replace(/<script type="text\/plain" id="ez-source">[\s\S]*?<\/script>/,'')
 if(process.env.GITHUB_ACTIONS==='true'){
  const title='</title>'
  if(!page.includes(title))throw Error('Missing title in '+source)
  page=page.replace(title,title+'\n'+analytics)
 }
 writeFileSync('dist/'+target,page)
}
mkdirSync('dist/assets/js/vendor',{recursive:true})
copyFileSync('assets/js/vendor/ez-tree.umd.js','dist/assets/js/vendor/ez-tree.umd.js')
copyFileSync('building.html','dist/building.html')
copyFileSync('LICENSE','dist/LICENSE.txt')
