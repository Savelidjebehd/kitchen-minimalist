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

// Vendor FBX parser and its dependencies from the pinned Three.js package.
for(const p of ['libs/fflate.min.js','curves/NURBSUtils.js','curves/NURBSCurve.js','loaders/FBXLoader.js'])fs.copyFileSync('node_modules/three/examples/js/'+p,'dist/vendor/'+p.split('/').pop());
const applianceFiles={"microwave":"assets/BIMobject-AEG BI Microwave Oven Stainless steel with antifin/Kitchen_Appliances_AEG_AEG-BI-Microwave-Oven-Stainless-steel-wi.fbx","oven":"assets/BIMobject-AEG BI Oven Electric 60x60 Horizon Line Stainless/Kitchen_Appliances_AEG_AEG-BI_Oven_Electric-60x60-Horizon-Line.fbx","hood":"assets/BIMobject-AEG Chimney Design Hood Wake 80 Black/Kitchen_Appliances_AEG_AEG-Chimney-Design-Hood-Wake-80-Black.fbx","hob":"assets/BIMobject-Induction hob HI2642FBG1/HI3642FB1.fbx","sink":"assets/BIMobject-Sink combi 660/c71_f660_08_sink_combi_660_43202000.fbx"};
for(const [name,src] of Object.entries(applianceFiles)){const dst='dist/assets/bim/'+name;fs.mkdirSync(dst,{recursive:true});fs.copyFileSync(src,dst+'/model.fbx');}

// Extract original image maps from ZIP central directories.
const zlib=require('node:zlib'),path=require('node:path');
function extractImages(zip,dst){
 const b=fs.readFileSync(zip);let end=-1;
 for(let p=b.length-22;p>=Math.max(0,b.length-65557);p--)if(b.readUInt32LE(p)===0x06054b50){end=p;break}
 if(end<0)throw Error('Invalid ZIP: '+zip);
 let p=b.readUInt32LE(end+16),count=b.readUInt16LE(end+10);
 for(let i=0;i<count;i++){
 if(b.readUInt32LE(p)!==0x02014b50)throw Error('Invalid central directory');
 const method=b.readUInt16LE(p+10),len=b.readUInt32LE(p+20),n=b.readUInt16LE(p+28),extra=b.readUInt16LE(p+30),comment=b.readUInt16LE(p+32),off=b.readUInt32LE(p+42);
 const name=path.basename(b.toString('utf8',p+46,p+46+n).replace(/\\/g,'/'));p+=46+n+extra+comment;
 if(!/\.(jpe?g|png|bmp|tga|webp)$/i.test(name))continue;
 const start=off+30+b.readUInt16LE(off+26)+b.readUInt16LE(off+28),data=b.subarray(start,start+len);
 if(method!==0&&method!==8)continue;
 fs.writeFileSync(path.join(dst,name),method===8?zlib.inflateRawSync(data):data);
 console.log('BIM texture:',name);
 }
}
for(const [name,src] of Object.entries(applianceFiles)){
 const dir=path.dirname(src),dst='dist/assets/bim/'+name;
 for(const f of fs.readdirSync(dir))if(f.toLowerCase().endsWith('.zip'))extractImages(path.join(dir,f),dst);
 fs.writeFileSync(path.join(dst,'textures.json'),JSON.stringify(fs.readdirSync(dst).filter(x=>/\.(jpe?g|png|bmp|tga|webp)$/i.test(x))));
}
