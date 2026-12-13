const fs = require('node:fs');
const {createHash}=require('node:crypto');
fs.rmSync('dist',{recursive:true,force:true});
fs.mkdirSync('dist/static',{recursive:true});
let html=fs.readFileSync('index.html','utf8');
function publish(source,original){
 const bytes=fs.readFileSync(source);
 const tag=createHash('sha256').update(bytes).digest('hex').slice(0,16);
 const path='/static/'+tag+'-'+source.split('/').pop();
 if(!html.includes(original))throw Error('Missing asset reference: '+original);
 fs.writeFileSync('dist'+path,bytes);
 html=html.replaceAll(original,path);
}
publish('node_modules/three/build/three.min.js','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
publish('node_modules/three/examples/js/controls/OrbitControls.js','https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/js/controls/OrbitControls.js');
for(const color of ['black','white'])publish('assets/'+color+'-marble.webp','/assets/'+color+'-marble.webp');
fs.copyFileSync('node_modules/three/LICENSE','dist/LICENSE');
fs.writeFileSync('dist/index.html',html);
