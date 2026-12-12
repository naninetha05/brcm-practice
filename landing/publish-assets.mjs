import {copyFileSync} from 'node:fs'
for (const file of ['hero.css','hero.js']) copyFileSync('dist/'+file,'../'+file)
