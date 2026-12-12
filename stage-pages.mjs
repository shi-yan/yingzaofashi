import {mkdirSync,copyFileSync} from 'node:fs'

// Both bundles include their assets. Keep the relative links used by the LAN site.
mkdirSync('dist',{recursive:true})
copyFileSync('Timber-Atlas.html','dist/index.html')
copyFileSync('Pavilion.html','dist/building.html')
