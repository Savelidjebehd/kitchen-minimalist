const fs = require('node:fs');
fs.mkdirSync('dist/vendor',{recursive:true});
const html=fs.readFileSync('index.html','utf8').replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','/vendor/three.min.js').replace('https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/js/controls/OrbitControls.js','/vendor/OrbitControls.js');
fs.writeFileSync('dist/index.html',html);
fs.copyFileSync('node_modules/three/build/three.min.js','dist/vendor/three.min.js');
fs.copyFileSync('node_modules/three/examples/js/controls/OrbitControls.js','dist/vendor/OrbitControls.js');
fs.copyFileSync('node_modules/three/LICENSE','dist/vendor/LICENSE');

fs.mkdirSync('dist/assets',{recursive:true});
fs.copyFileSync('assets/white-marble.webp','dist/assets/white-marble.webp');
fs.copyFileSync('assets/black-marble.webp','dist/assets/black-marble.webp');

fs.copyFileSync('node_modules/three/examples/js/loaders/GLTFLoader.js','dist/vendor/GLTFLoader.js');
for (const name of ['black-microwave-oven.glb','drip-coffee-maker.glb']) {const src='assets/'+name;if(fs.existsSync(src))fs.copyFileSync(src,'dist/assets/'+name);}
