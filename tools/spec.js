const T=.018,G=.003;
function buildSpec(){
 const parts=[],els=[];let cur;
 const P=(m,x0,y0,z0,x1,y1,z1,o)=>{const p=Object.assign({m,b:[Math.min(x0,x1),Math.min(y0,y1),Math.min(z0,z1),Math.max(x0,x1),Math.max(y0,y1),Math.max(z0,z1)]},o||{});if(cur!==undefined)p.e=cur;parts.push(p)};
 const Q=(s,m,u0,y0,w0,u1,y1,w1,o)=>s?P(m,w0,y0,u0,w1,y1,u1,o):P(m,u0,y0,w0,u1,y1,w1,o);
 const mod=(s,u0,u1)=>{Q(s,'carc',u0,.1,0,u0+T,.86,.57);Q(s,'carc',u1-T,.1,0,u1,.86,.57);Q(s,'carc',u0,.1,0,u1,.118,.57);Q(s,'carc',u0,.1,0,u1,.86,.016);Q(s,'blk',u0,.828,.55,u1,.86,.6)};
 const drawer=(s,u0,u1,y0,y1,lab,tall)=>{
  els.push({type:'drawer',lab,dir:s?[1,0]:[0,1],travel:.4,o:[0,0]});cur=els.length-1;
  Q(s,'front',u0+G,y0,.58,u1-G,y1,.6,{g:tall?1:0});
  const a=u0+T+.013,b=u1-T-.013,f=y0+.04;
  Q(s,'carc',a,f,.12,b,f+.018,.55);Q(s,'carc',a,f,.12,a+.015,f+.17,.55);Q(s,'carc',b-.015,f,.12,b,f+.17,.55);Q(s,'carc',a,f,.12,b,f+.17,.135);Q(s,'carc',a,f,.535,b,f+.17,.55);
  cur=undefined};
 const door=(s,uh,uf,y0,y1,lab)=>{
  const far=s?[0,uf>uh?1:-1]:[uf>uh?1:-1,0],out=s?[1,0]:[0,1];
  els.push({type:'door',lab,hinge:s?[.6,uh]:[uh,.6],o:s?[.6,uh]:[uh,.6],ang:1.5708,sgn:(far[1]*out[0]-far[0]*out[1])>0?1:-1});cur=els.length-1;
  Q(s,'front',Math.min(uh,uf)+G,y0,.58,Math.max(uh,uf)-G,y1,.6,{g:1});cur=undefined};
 const gap=(s,u0,u1,y)=>Q(s,'blk',u0+G,y,.57,u1-G,y+.015,.58);
 let n=0;const dn=()=>'Ящик '+(++n);let k=0;const dr=()=>'Дверца '+(++k);
 // plinths, end caps
 P('blk',0,0,0,3.54,.1,.54);P('blk',0,0,.6,.54,.1,2.34);
 P('front',3.6,.1,0,3.618,.9,.62,{g:1});P('front',0,.1,2.4,.62,2.5,2.418,{g:1});
 // main run: x .6..3.6 , z 0..0.6
 mod(0,.6,1.2);drawer(0,.6,1.2,.11,.47,dn());gap(0,.6,1.2,.47);drawer(0,.6,1.2,.485,.828,dn());
 mod(0,1.2,2.1);door(0,1.2,1.65,.11,.828,dr());door(0,2.1,1.65,.11,.828,dr());
 mod(0,2.1,2.7);drawer(0,2.1,2.7,.11,.47,dn());gap(0,2.1,2.7,.47);drawer(0,2.1,2.7,.485,.828,dn());
 mod(0,2.7,3.6);drawer(0,2.7,3.6,.11,.47,dn());gap(0,2.7,3.6,.47);drawer(0,2.7,3.6,.485,.828,dn());
 // side run: z .6..2.4 , x 0..0.6
 mod(1,.6,1.2);drawer(1,.6,1.2,.11,.47,dn());gap(1,.6,1.2,.47);drawer(1,.6,1.2,.485,.828,dn());
 // Integrated fridge/freezer beside the oven tower, with matching furniture doors.
 Q(1,'front',1.2,.1,0,1.2+T,2.5,.57);Q(1,'front',1.8-T,.1,0,1.8,2.5,.57);
 Q(1,'front',1.2,2.482,0,1.8,2.5,.57);
 Q(1,'front',1.2,.1,0,1.8,.118,.57);
 Q(1,'fridgeWhite',1.218,.118,.025,1.782,2.07,.052);
 Q(1,'fridgeWhite',1.218,.118,.052,1.234,2.07,.567);Q(1,'fridgeWhite',1.766,.118,.052,1.782,2.07,.567);
 Q(1,'fridgeWhite',1.234,.118,.052,1.766,.142,.567);Q(1,'fridgeWhite',1.234,2.05,.052,1.766,2.07,.567);
 Q(1,'fridgeWhite',1.234,.73,.052,1.766,.765,.567);
 for(const y of [1.01,1.32,1.63,1.90]){
 Q(1,'fridgeWhite',1.234,y-.012,.065,1.251,y,.528);Q(1,'fridgeWhite',1.749,y-.012,.065,1.766,y,.528);
 Q(1,'fridgeShelf',1.248,y,.065,1.752,y+.007,.528);
 Q(1,'fridgeWhite',1.248,y,.519,1.752,y+.013,.532);
 }
 // Each bin is a genuine sliding group with a bottom, sides, back and clear front.
 const fridgeDrawer=(u0,u1,y,h,lab,requires)=>{
 const z0=.075,z1=.465;
 els.push({type:'drawer',lab,dir:[1,0],travel:.32,o:[0,0],requires});cur=els.length-1;
 Q(1,'fridgeWhite',u0,y,z0,u1,y+.013,z1);
 Q(1,'fridgeBin',u0,y+.013,z0,u0+.012,y+h,z1-.018);
 Q(1,'fridgeBin',u1-.012,y+.013,z0,u1,y+h,z1-.018);
 Q(1,'fridgeBin',u0+.012,y+.013,z0,u1-.012,y+h,z0+.012);
 Q(1,'fridgeBin',u0,y+.013,z1-.018,u1,y+h,z1);
 Q(1,'fridgeWhite',u0+.012,y+h-.018,z1-.022,u1-.012,y+h-.006,z1+.004);
 Q(1,'fridgeHandle',u0+(u1-u0)*.28,y+h-.036,z1+.001,u1-(u1-u0)*.28,y+h-.025,z1+.010);
 cur=undefined;
 for(const u of [u0-.009,u1])Q(1,'fridgeRail',u,y-.009,z0,u+.009,y,z1);
 };
 for(let i=0;i<3;i++)fridgeDrawer(1.30,1.751,.16+i*.185,.159,'Ящик морозилки '+(i+1),'Морозильная камера');
 // Full-width stationary crisper, with a recessed front to clear door storage.
 Q(1,'fridgeWhite',1.239,.778,.065,1.761,.795,.455);
 for(const u of [1.239,1.749])Q(1,'fridgeBin',u,.795,.065,u+.012,.974,.455);
 Q(1,'fridgeBin',1.251,.795,.065,1.749,.974,.077);
 Q(1,'fridgeBin',1.239,.795,.443,1.761,.974,.455);
 Q(1,'fridgeWhite',1.239,.958,.439,1.761,.974,.459);
 Q(1,'fridgeWhite',1.245,1.985,.12,1.755,2.025,.30);
 Q(1,'fridgeLight',1.29,1.981,.145,1.71,1.986,.275);
 Q(1,'front',1.2,2.07,0,1.8,2.09,.57);
 door(1,1.2,1.8,.11,.748,'Морозильная камера');
 door(1,1.2,1.8,.751,2.073,'Холодильник');
 door(1,1.2,1.8,2.076,2.49,'Шкаф над холодильником');
 for(const e of els.slice(-3,-1)){e.ang=110*Math.PI/180;e.hinge=[.64,1.2];e.o=e.hinge;}
 // Door liners, seals and integrated dark handles follow the existing door groups.
 for(const e of els.slice(-3,-1)){
 const idx=els.indexOf(e),p=parts.find(p=>p.e===idx&&p.m==='front'),y0=p.b[1],y1=p.b[4];
 cur=idx;
 Q(1,'fridgeWhite',1.235,y0+.025,.558,1.765,y1-.025,.58);
 for(const u of [1.228,1.758])Q(1,'fridgeSeal',u,y0+.012,.552,u+.014,y1-.012,.568);
 for(const y of [y0+.012,y1-.026])Q(1,'fridgeSeal',1.242,y,.552,1.758,y+.014,.568);
 Q(1,'fridgeHandle',1.745,e.lab==='Холодильник'?y0+.09:y1-.29,.60,1.767,e.lab==='Холодильник'?y0+.35:y1-.03,.628);
 if(e.lab==='Холодильник')for(const y of [y0+.13,y0+.42,y0+.71,y0+1.00]){Q(1,'fridgeWhite',1.26,y,.483,1.74,y+.017,.558);Q(1,'fridgeBin',1.26,y+.017,.483,1.74,y+.097,.50);for(const u of [1.26,1.725])Q(1,'fridgeBin',u,y+.017,.50,u+.015,y+.097,.558);}
 cur=undefined;
 }
 // oven tower z 1.8..2.4
 Q(1,'front',1.8,.1,0,1.8+T,2.5,.57);Q(1,'front',2.4-T,.1,0,2.4,2.5,.57);Q(1,'carc',1.8,.1,0,2.4,2.5,.016);Q(1,'front',1.8,2.482,0,2.4,2.5,.57);Q(1,'carc',1.8,.1,0,2.4,.118,.57);
 Q(1,'carc',1.8,.84,0,2.4,.865,.58);Q(1,'carc',1.8,1.455,0,2.4,1.47,.58);Q(1,'carc',1.8,1.85,0,2.4,1.868,.58);
 drawer(1,1.8,2.4,.11,.838,dn(),1);
 door(1,2.4,1.8,1.868,2.49,'Шкаф над духовкой');
 // oven
 Q(1,'app',1.818,.867,.05,2.382,1.453,.585);Q(1,'steel',1.818,.867,.585,2.382,1.453,.6);Q(1,'glass',1.84,.89,.6,2.36,1.38,.604);
 Q(1,'dark',1.83,1.39,.6,2.37,1.44,.603);Q(1,'disp',2.07,1.405,.603,2.13,1.425,.605);
 Q(1,'steel',1.86,1.33,.604,2.34,1.345,.63);Q(1,'steel',1.875,1.33,.6,1.89,1.345,.63);Q(1,'steel',2.31,1.33,.6,2.325,1.345,.63);
 // microwave
 Q(1,'app',1.818,1.472,.1,2.382,1.848,.585);Q(1,'steel',1.818,1.472,.585,2.382,1.848,.6);Q(1,'glass',1.835,1.49,.6,2.14,1.83,.604);
 Q(1,'dark',2.16,1.49,.6,2.365,1.83,.603);Q(1,'disp',2.2,1.77,.603,2.33,1.79,.605);[1.7,1.62,1.54].forEach(y=>Q(1,'steel',2.2,y,.603,2.33,y+.03,.608));
 // countertops
 const sink=[1.37,1.93,.11,.51],hob=[2.87,3.43,.065,.555];
 let x=0;[sink,hob].forEach(c=>{P('top',x,.86,0,c[0],.9,.62);P('top',c[0],.86,0,c[1],.9,c[2]);P('top',c[0],.86,c[3],c[1],.9,.62);x=c[1]});P('top',x,.86,0,3.6,.9,.62);
 P('top',0,.86,.62,.62,.9,1.2);
 // sink basin
 P('steel',1.37,.66,.11,1.93,.67,.51);P('steel',1.37,.66,.11,1.38,.9,.51);P('steel',1.92,.66,.11,1.93,.9,.51);P('steel',1.37,.66,.11,1.93,.9,.12);P('steel',1.37,.66,.5,1.93,.9,.51);
 P('steel',1.36,.9,.1,1.94,.903,.11);P('steel',1.36,.9,.51,1.94,.903,.52);P('steel',1.36,.9,.11,1.37,.903,.51);P('steel',1.93,.9,.11,1.94,.903,.51);
 // hob body + glass
 P('blk',2.87,.78,.065,3.43,.9,.555);P('hobg',2.865,.9,.06,3.435,.904,.56);
 // splashbacks
 P('splash',.018,.9,0,3.6,2.5,.018);P('splash',0,.9,.018,.018,2.5,1.2);
 // upper cabinets (flag up)
 const U={up:1};
 const upper=(side,a,b,label,depth=.33,hingeAtStart=false)=>{
 Q(side,'upper',a,1.45,.019,a+T,2.25,depth,U);Q(side,'upper',b-T,1.45,.019,b,2.25,depth,U);
 Q(side,'upper',a+T,1.45,.019,b-T,1.45+T,depth,U);
 Q(side,'upper',a+T,2.232,.019,b-T,2.25,depth,U);
 Q(side,'upper',a+T,1.84,.037,b-T,1.84+T,depth-.01,U);
 Q(side,'upper',a+T,1.468,.019,b-T,2.232,.037,U);
 const h=hingeAtStart?a:b;els.push({type:'door',lab:label,hinge:side?[depth+.02,h]:[h,depth+.02],o:side?[depth+.02,h]:[h,depth+.02],ang:Math.PI/2,sgn:(side?-1:1)*(hingeAtStart?-1:1)});cur=els.length-1;
 Q(side,'upper',a+G,1.475,depth,b-G,2.25,depth+.02,U);cur=undefined;
 Q(side,'blk',a+G,1.45,depth,b-G,1.475,depth+.02,U);
 };
 // Closed blind corner, with matching facade and no decorative open shelf.
 // Open shelf niche with continuous backsplash, closed side and matching grey plinth.
 P('upper',.018,1.45,.018,.036,2.25,.35,U);
 P('upper',.036,1.493,.019,.35,1.84,.037,U);P('upper',.036,1.858,.019,.35,2.232,.037,U);
 P('upper',.036,1.475,.018,.35,1.493,.35,U);
 P('upper',.036,1.84,.018,.35,1.858,.35,U);
 P('upper',.036,2.232,.018,.35,2.25,.35,U);
 P('blk',.018,1.45,.33,.35,1.475,.35,U);
 upper(0,.35,1.1125,'Угловой верхний шкаф',.33,true);
 for(let i=1;i<4;i++)upper(0,.6+i*.5125,.6+(i+1)*.5125,'Верхний шкаф '+(i+1),.33,false);
 // No upper cabinet on the short run next to the appliance tower.
 P('led',.02,1.442,.24,2.65,1.45,.26,U);
 // hood
 P('blk',2.75,1.45,0,3.55,1.52,.5);P('blk',3.02,1.52,0,3.28,2.5,.3);
 // rear decor: wood panel + slats and black inserts
 P('front',-.02,.1,-.02,3.6,2.5,0,{g:1});P('front',-.02,.1,0,0,2.5,2.4,{g:1});
 for(let i=0;i<51;i++)P(i%6===3?'blk':'front',i*.07,.1,-.04,i*.07+.04,2.5,-.02,{g:1});
 for(let i=0;i<34;i++)P(i%6===3?'blk':'front',-.04,.1,i*.07,-.02,2.5,i*.07+.04,{g:1});
 return{parts,els};
}
function poseBoxes(e,t,parts,i){return parts.filter(p=>p.e===i).map(p=>{const b=p.b;
 if(e.type==='drawer'){const d=e.travel*t;return[b[0]+e.dir[0]*d,b[1],b[2]+e.dir[1]*d,b[3]+e.dir[0]*d,b[4],b[5]+e.dir[1]*d]}
 const a=e.ang*t*e.sgn,c=Math.cos(a),s=Math.sin(a),h=e.hinge,xs=[],zs=[];
 for(const x of[b[0],b[3]])for(const z of[b[2],b[5]]){const dx=x-h[0],dz=z-h[1];xs.push(h[0]+c*dx+s*dz);zs.push(h[1]-s*dx+c*dz)}
 return[Math.min(...xs),b[1],Math.min(...zs),Math.max(...xs),b[4],Math.max(...zs)]})}
const hit=(a,b,e)=>a[0]<b[3]-e&&a[3]>b[0]+e&&a[1]<b[4]-e&&a[4]>b[1]+e&&a[2]<b[5]-e&&a[5]>b[2]+e;
// returns label of what blocks element i from opening, or null (checks swept poses t=0..1 against fixed parts and other elements' target poses)
function blocker(spec,i,e2=.002){
 const {parts,els}=spec,e=els[i];
 for(let k=0;k<=12;k++){const bx=poseBoxes(e,k/12,parts,i);
  for(const p of parts)if(p.e===undefined&&p.m!=='led'&&!p.m.startsWith('fridge'))for(const b of bx)if(hit(b,p.b,e2))return 'корпус ('+p.m+')';
  for(let j=0;j<els.length;j++)if(j!==i&&!(els[j].requires===e.lab&&!els[j].open&&!(els[j].t>.01)))for(const b of bx)for(const c of poseBoxes(els[j],Math.max(els[j].open||0,els[j].t||0),parts,j))if(hit(b,c,e2))return els[j].lab;}
 return null}

module.exports={buildSpec,blocker,poseBoxes,hit};
