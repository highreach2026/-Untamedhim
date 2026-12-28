import{i as wa,l as xa,_ as Sa,p as ya,r as se,a as ba,n as Ca,b as Ea,d as Ta,o as Ma,e as Da,f as ve,g as Pt,h as Wt,j as Bt,w as At,k as Pa,t as Wa,m as Ba,u as Aa,q as Ie,s as Ra,v as La,x as Fa,y as Ua}from"./index-DAIz-c9D.js";import{b as za,O as Ga,F as _a,a as Oa,w as ka,p as Ha,c as Ia,r as Va,l as Na,N as Xa,i as Ae,B as Rt,E as Ka,R as ja,S as $e,d as Lt,e as Ya,f as $a,v as qa,G as Ja,g as Qa,h as Za,s as ue,j as eo,k as to,m as ao,n as oo,o as no}from"./commonAssets-D5WJI5Hg.js";import{Mesh as Je,Vector2 as k,BufferGeometry as ro,BufferAttribute as Ft,ShaderMaterial as Nt,DoubleSide as lt,Vector4 as Ut,MathUtils as de,Color as dt,PlaneGeometry as st,AdditiveBlending as io,VideoTexture as lo,SRGBColorSpace as ft,ClampToEdgeWrapping as Ge,TextureLoader as so,Texture as uo,DataTexture as co,WebGLRenderer as zt,Scene as fo,OrthographicCamera as po,ACESFilmicToneMapping as ho,MeshBasicMaterial as Gt,WebGLRenderTarget as mo,HalfFloatType as vo,Clock as go,Raycaster as wo}from"./three.module-DK_4hUQZ.js";import{i as xo}from"./overlayLock-LrNytQ3y.js";import{g as Xt}from"./ktx2-BeQcASff.js";import"./scene-DtprL-uC.js";const So=16,_t=["/-Untamedhim/playground/red-pouch.pixelvault","/-Untamedhim/playground/vanta-profile.pixelvault","/-Untamedhim/playground/collection-tag.pixelvault","/-Untamedhim/playground/vault-montage.pixelvault","/-Untamedhim/playground/sd-card.pixelvault","/-Untamedhim/playground/vanta-turntable.pixelvault","/-Untamedhim/playground/vault-sigil.pixelvault","/-Untamedhim/playground/forge-negative.pixelvault"],Ot=["/-Untamedhim/product/forge/forge-ETC1S/forge-front-close.pixelvault","/-Untamedhim/product/forge/forge-ETC1S/forge-front.pixelvault","/-Untamedhim/product/forge/forge-ETC1S/forge-back-close.pixelvault","/-Untamedhim/product/forge/forge-ETC1S/forge-back.pixelvault","/-Untamedhim/product/forge/forge-ETC1S/forge-left-close.pixelvault","/-Untamedhim/product/forge/forge-ETC1S/forge-left.pixelvault","/-Untamedhim/product/forge/forge-ETC1S/forge-right-close.pixelvault","/-Untamedhim/product/forge/forge-ETC1S/forge-right.pixelvault","/-Untamedhim/product/vanta/vanta-ETC1S/vanta-front-close.pixelvault","/-Untamedhim/product/vanta/vanta-ETC1S/vanta-front.pixelvault","/-Untamedhim/product/vanta/vanta-ETC1S/vanta-back-close.pixelvault","/-Untamedhim/product/vanta/vanta-ETC1S/vanta-back.pixelvault","/-Untamedhim/product/vanta/vanta-ETC1S/vanta-air-left-close.pixelvault","/-Untamedhim/product/vanta/vanta-ETC1S/vanta-air-left.pixelvault","/-Untamedhim/product/vanta/vanta-ETC1S/vanta-air-right-close.pixelvault","/-Untamedhim/product/vanta/vanta-ETC1S/vanta-air-right.pixelvault"],kt=["PIXEL DREAMS","VAULT RUNNER","NOISE FIELD","META FRAME","ECHO LENS","REVEAL NODE","SHOCKWAVE","VOID DRIFTER"],X={forward:{direction:1},backward:{direction:-1},curve:2,strength:40,maxDepth:100,focal:1e3,attack:8,release:4,bridgePinch:.175,shading:.5,relief:.5,sheen:.5},_e={uWheelBendF:{value:0},uWheelBendB:{value:0},uWheelOriginF:{value:1},uWheelOriginB:{value:0},uWheelCenter:{value:new k(0,0)},uWheelRadius:{value:300},uCardHeight:{value:100},uWheelCurve:{value:2},uWheelShade:{value:1},uWheelRelief:{value:1},uWheelSheen:{value:.7},uWheelFocal:{value:1e3}},Kt=`
uniform float uWheelBendF;
uniform float uWheelBendB;
uniform float uWheelOriginF;
uniform float uWheelOriginB;
uniform vec2 uWheelCenter;
uniform float uWheelRadius;
uniform float uCardHeight;
uniform float uWheelCurve;
uniform float uWheelFocal;
uniform float uWheelShade;
uniform float uWheelRelief;
uniform float uWheelSheen;
varying float vWheelLight;
varying float vWheelSheen;
vec2 wheelBend(float across, float bend, float origin) {
float t = mix(1.0 - across, across, origin);
float lift = pow(t, uWheelCurve);
float dLift = uWheelCurve * pow(max(t, 1e-4), uWheelCurve - 1.0) * (origin > 0.5 ? 1.0 : -1.0);
return vec2(bend * lift, bend * dLift / uCardHeight);
}
`,jt=`
varying float vWheelLight;
varying float vWheelSheen;
`,Yt=`
vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
vec2 fromCenter = mvPosition.xy - uWheelCenter;
float across = clamp((length(fromCenter) - uWheelRadius) / uCardHeight + 0.5, 0.0, 1.0);
vec2 bend = wheelBend(across, uWheelBendF, uWheelOriginF) + wheelBend(across, uWheelBendB, uWheelOriginB);
float depth = max(bend.x, -0.9 * uWheelFocal);
float slope = bend.y * uWheelRelief;
vec2 radial = length(fromCenter) > 1e-3 ? normalize(fromCenter) : vec2(0.0, 1.0);
vec3 bendNormal = normalize(vec3(radial * slope, 1.0));
vec3 lightDir = normalize(vec3(-0.45, 0.55, 1.0));
float diffuse = clamp(dot(bendNormal, lightDir) / lightDir.z, 0.0, 1.2);
float depthShade = clamp(1.0 - depth / uWheelFocal * 0.9, 0.55, 1.15);
vWheelLight = mix(1.0, diffuse * depthShade, uWheelShade);
float glint = max(reflect(-lightDir, bendNormal).z, 0.0);
vWheelSheen = max(pow(glint, 24.0) - pow(lightDir.z, 24.0), 0.0) * uWheelSheen * uWheelShade;
mvPosition.xy = uWheelCenter + fromCenter * (uWheelFocal / (uWheelFocal + depth));
gl_Position = projectionMatrix * mvPosition;
`,yo=a=>{Object.assign(a.uniforms,_e),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Kt}`).replace("#include <project_vertex>",Yt),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${jt}`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb = diffuseColor.rgb * vWheelLight + vWheelSheen;`)},K={forward:0,backward:0,lastDir:1};function bo(){K.forward=K.backward=0,K.lastDir=1,_e.uWheelBendF.value=0,_e.uWheelBendB.value=0}const Ht=(a,l,o,i)=>l*Math.pow(o>.5?a:1-a,i);function Co(a,l,o){const i=_e,u=i.uWheelBendF.value,f=i.uWheelBendB.value,r=i.uWheelCenter.value.x,h=i.uWheelCenter.value.y,y=l-r,U=o-h,z=Math.hypot(y,U);if(!u&&!f||z<.001)return a.set(l,o);const n=i.uWheelRadius.value,x=i.uCardHeight.value,m=i.uWheelFocal.value,L=i.uWheelCurve.value;let H=z;for(let V=0;V<8;V++){const ge=de.clamp((H-n)/x+.5,0,1),we=Math.max(Ht(ge,u,i.uWheelOriginF.value,L)+Ht(ge,f,i.uWheelOriginB.value,L),-.9*m);H=z*(m+we)/m}return a.set(r+y/z*H,h+U/z*H)}const It=(a,l,o)=>{const i=Math.abs(l)>Math.abs(a)?X.attack:X.release,u=a+(l-a)*(1-Math.exp(-i*o));return Math.abs(l-u)<.01?l:u};function Eo(a,l,{wheelAmount:o,radius:i,cardHeight:u}){const f=Math.abs(a);f>1&&(K.lastDir=a<0?1:-1);let r=0;r=Math.min(f*X.strength/1e3,X.maxDepth)*o;const h=X.forward,y=X.backward,U=K.lastDir>0?r*Math.sign(h.direction):0,z=K.lastDir<0?r*Math.sign(y.direction):0;K.forward=It(K.forward,U,l),K.backward=It(K.backward,z,l);const n=_e;n.uWheelBendF.value=K.forward,n.uWheelBendB.value=K.backward,n.uWheelOriginF.value=1,n.uWheelOriginB.value=0,n.uWheelRadius.value=i,n.uCardHeight.value=u,n.uWheelCurve.value=Math.max(X.curve,1),n.uWheelShade.value=X.shading,n.uWheelRelief.value=X.relief,n.uWheelSheen.value=X.sheen,n.uWheelFocal.value=X.focal}const Te=16,Me=8,To=()=>{const a=new ro,l=Me+1,o=new Float32Array((Te+1)*l*3),i=new Float32Array((Te+1)*l*2),u=[];for(let f=0;f<=Te;f++)for(let r=0;r<=Me;r++)if(i.set([f/Te,r/Me],(f*l+r)*2),f<Te&&r<Me){const h=f*l+r,y=h+l;u.push(h,y,h+1,h+1,y,y+1)}return a.setAttribute("position",new Ft(o,3)),a.setAttribute("uv",new Ft(i,2)),a.setIndex(u),a},Mo=()=>new Nt({uniforms:{..._e,uTexA:{value:null},uTexB:{value:null},uCropA:{value:new Ut(1,1,0,0)},uCropB:{value:new Ut(1,1,0,0)},uEdgeA:{value:1},uEdgeB:{value:0},uFlipA:{value:0},uFlipB:{value:0},uHeight:{value:1},uPinch:{value:.35},uPresence:{value:1},uPinchPos:{value:.5},uTaper:{value:1.7},uBlend:{value:.5},uSmear:{value:0}},vertexShader:`
varying vec2 vUv;
${Kt}
void main() {
vUv = uv;
vec3 transformed = position;
${Yt}
}
`,fragmentShader:`
uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform vec4 uCropA;
uniform vec4 uCropB;
uniform float uEdgeA;
uniform float uEdgeB;
uniform float uFlipA;
uniform float uFlipB;
uniform float uHeight;
uniform float uPinch;
uniform float uPresence;
uniform float uPinchPos;
uniform float uTaper;
uniform float uBlend;
uniform float uSmear;
varying vec2 vUv;
${jt}
vec4 edgeColor(sampler2D tex, vec4 crop, float edge, float flip, float v, float smear) {
v = clamp(mix(v, 1.0 - v, flip), 0.002, 0.998);
float u = mix(clamp(0.002 + smear, 0.002, 0.998), clamp(0.998 - smear, 0.002, 0.998), edge);
return texture2D(tex, vec2(u, v) * crop.xy + crop.zw);
}
void main() {
float s = vUv.x;
float pp = clamp(uPinchPos, 0.05, 0.95);
float h = s < pp ? 0.5 * s / pp : 0.5 + 0.5 * (s - pp) / (1.0 - pp);
float bell = sin(3.14159265 * h);
float taper = pow(1.0 - bell, uTaper);
float halfH = mix(uHeight * 0.5 * uPinch, uHeight * 0.5, taper) * uPresence;
float y = (vUv.y - 0.5) * uHeight;
float d = abs(y) - halfH;
float aa = clamp(fwidth(d), 0.5, 2.0);
float alpha = (1.0 - smoothstep(-aa, aa, d)) * smoothstep(0.0, 0.35, uPresence);
if (alpha <= 0.001) discard;
vec4 colA = edgeColor(uTexA, uCropA, uEdgeA, uFlipA, vUv.y, uSmear * s);
vec4 colB = edgeColor(uTexB, uCropB, uEdgeB, uFlipB, vUv.y, uSmear * (1.0 - s));
float halfBlend = max(uBlend, 0.01) * 0.5;
vec4 col = mix(colA, colB, smoothstep(pp - halfBlend, pp + halfBlend, s));
gl_FragColor = vec4(col.rgb * vWheelLight + vWheelSheen, alpha * col.a);
}
`,transparent:!0,depthTest:!1,depthWrite:!1,side:lt});function Do(a,l){const o=[];for(let i=0;i<l;i++){const u=new Je(To(),Mo());u.position.z=-.5,u.frustumCulled=!1,u.visible=!1,a.add(u),o.push(u)}return o}const Ee=new k,Re=new k,Le=new k,Fe=new k,Ue=new k;function Po(a,l,{thumbW:o,thumbH:i,presence:u,lag:f,skipIndex:r,maxGap:h},y){const U=y.honeyEnabled&&u>.001,z=i*.5,n=z/2;for(let x=0;x<a.length;x++){const m=a[x],L=(x+1)%l.length,H=l[x],V=l[L];Ee.set(V.position.x-H.position.x,V.position.y-H.position.y);const ge=Ee.length(),we=ge-o;if(m.visible=U&&x!==r&&L!==r&&we>0&&we<=h,!m.visible)continue;Ee.divideScalar(ge);const J=Math.cos(H.rotation.z),Ve=Math.sin(H.rotation.z),ae=Math.cos(V.rotation.z),Ne=Math.sin(V.rotation.z),j=Ee.x*J+Ee.y*Ve>=0,xe=Ee.x*ae+Ee.y*Ne<0;Re.set(J,Ve).multiplyScalar(j?1:-1),Le.set(ae,Ne).multiplyScalar(xe?1:-1),Fe.set(H.position.x,H.position.y).addScaledVector(Re,o/2-1),Ue.set(V.position.x,V.position.y).addScaledVector(Le,o/2-1);const O=Fe.distanceTo(Ue),fe=m.geometry.attributes.position;for(let oe=0;oe<=Te;oe++){const A=oe/Te,M=A*A,w=M*A,P=2*w-3*M+1,he=w-2*M+A,ne=-2*w+3*M,I=w-M,R=6*M-6*A,G=3*M-4*A+1,Z=-6*M+6*A,Y=3*M-2*A,Se=P*Fe.x+he*Re.x*O+ne*Ue.x-I*Le.x*O,De=P*Fe.y+he*Re.y*O+ne*Ue.y-I*Le.y*O;let N=R*Fe.x+G*Re.x*O+Z*Ue.x-Y*Le.x*O,Pe=R*Fe.y+G*Re.y*O+Z*Ue.y-Y*Le.y*O;const Oe=Math.hypot(N,Pe)||1;N/=Oe,Pe/=Oe;for(let $=0;$<=Me;$++){const We=($/Me*2-1)*n;fe.setXYZ(oe*(Me+1)+$,Se-Pe*We,De+N*We,0)}}fe.needsUpdate=!0;const F=m.material.uniforms,pe=H.material.map,Q=V.material.map;F.uTexA.value=pe,F.uTexB.value=Q,F.uCropA.value.set(pe.repeat.x,pe.repeat.y,pe.offset.x,pe.offset.y),F.uCropB.value.set(Q.repeat.x,Q.repeat.y,Q.offset.x,Q.offset.y),F.uEdgeA.value=j?1:0,F.uFlipA.value=j?0:1,F.uEdgeB.value=xe?1:0,F.uFlipB.value=xe?1:0,F.uHeight.value=z,F.uPinch.value=X.bridgePinch,F.uPresence.value=u,F.uPinchPos.value=.5+f,F.uTaper.value=y.honeyTaper,F.uBlend.value=y.honeyBlend,F.uSmear.value=y.honeySmear}}const ut=a=>Math.sqrt(Math.max(a,0)*4/Math.PI),Wo={uniforms:{tDiffuse:{value:null},uResolution:{value:new k(1,1)},uChromaStrength:{value:0},uChromaCurve:{value:1},uChromaRadial:{value:1},uChromaAxis:{value:new k(1,0)},...Oa(),uVignette:{value:1},uAmount:{value:1},uSize:{value:ut(.05)},uSoftness:{value:1.29-ut(.05)},uShape:{value:2},uRoundness:{value:0},uDesaturate:{value:.2},uTint:{value:new dt("#05060a")},uDither:{value:2},uTime:{value:0},uGrainAmount:{value:.025},uGrainSpeed:{value:5}},vertexShader:_a,fragmentShader:`
uniform sampler2D tDiffuse;
uniform vec2 uResolution;
uniform float uChromaStrength;
uniform float uChromaCurve;
uniform float uChromaRadial;
uniform vec2 uChromaAxis;
uniform float uVignette;
uniform float uAmount;
uniform float uSize;
uniform float uSoftness;
uniform float uShape;
uniform float uRoundness;
uniform float uDesaturate;
uniform vec3 uTint;
uniform float uDither;
uniform float uTime;
uniform float uGrainAmount;
uniform float uGrainSpeed;
varying vec2 vUv;
${za}
float rand(vec2 n) {
return fract(sin(dot(n, vec2(12.9898, 78.233))) * 43758.5453);
}
float grainHash(vec2 p) {
return fract(1e4 * sin(17.0 * p.x + p.y * 0.1) * (0.1 + abs(sin(p.y * 13.0 + p.x))));
}
vec2 mirrorUv(vec2 uv) {
return 1.0 - abs(1.0 - abs(uv));
}
vec4 edgeChroma() {
vec4 base = texture2D(tDiffuse, vUv);
float amount = uChromaStrength * pow(bandT(vUv), uChromaCurve) * uIntensity;
if (amount < 0.01) return base;
vec2 fromCenter = vUv - 0.5;
vec2 axial = uChromaAxis * (dot(fromCenter, uChromaAxis) >= 0.0 ? 1.0 : -1.0);
vec2 radial = normalize(fromCenter * uResolution + 1e-5);
vec2 shift = normalize(mix(axial, radial, uChromaRadial) + 1e-5) * amount / uResolution;
vec4 r = texture2D(tDiffuse, mirrorUv(vUv + shift));
vec4 b = texture2D(tDiffuse, mirrorUv(vUv - shift));
return vec4(r.r, base.g, b.b, max(base.a, max(r.a, b.a)));
}
vec3 vignette(vec3 color) {
float aspect = uResolution.x / max(uResolution.y, 1.0);
vec2 p = (vUv - 0.5) * 2.0;
p.x *= mix(1.0, aspect, uRoundness);
float n = max(uShape, 1.0);
float d = pow(pow(abs(p.x), n) + pow(abs(p.y), n), 1.0 / n);
float v = smoothstep(uSize, uSize + max(uSoftness, 0.001), d) * uVignette;
float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
color = mix(color, vec3(luma), v * uDesaturate);
color = mix(color, uTint, v * uAmount);
return color + (rand(gl_FragCoord.xy) - 0.5) / 255.0 * uDither * uVignette;
}
void main() {
vec4 color = edgeChroma();
color.rgb = vignette(color.rgb);
float bw = step(0.5, grainHash(vUv + mod(uTime, 100.0) * uGrainSpeed));
color.rgb = mix(color.rgb, vec3(bw), uGrainAmount);
gl_FragColor = color;
${Ga}
}
`},ze={intensity:5,color:"#ffffff",gapForFull:140,coreForFull:6,core:1,edgeSoftness:.4,glow:70,glowAmount:.3,ditherIntensity:10,ditherGlowAmount:.5},Bo=a=>new Nt({uniforms:{...a,uIntensity:{value:0},uCorePresence:{value:0},uGlowPresence:{value:0},uColor:{value:new dt(ze.color)},uGap:{value:0},uCore:{value:ze.core},uEdgeSoftness:{value:ze.edgeSoftness},uGlow:{value:ze.glow},uGlowAmount:{value:ze.glowAmount},uWidth:{value:1}},vertexShader:ka(`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`),fragmentShader:`
uniform float uIntensity;
uniform float uCorePresence;
uniform float uGlowPresence;
uniform vec3 uColor;
uniform float uGap;
uniform float uCore;
uniform float uEdgeSoftness;
uniform float uGlow;
uniform float uGlowAmount;
uniform float uWidth;
varying vec2 vUv;
void main() {
float halfG = max(uGap * 0.5, 0.5);
float x = abs(vUv.x - 0.5) * uWidth;
float soft = clamp(uEdgeSoftness, 0.0, 1.0);
float core = 1.0 - smoothstep(halfG * (1.0 - soft), halfG + 2.0, x);
float glow = exp(-max(x - halfG, 0.0) / max(uGlow, 1.0)) * uGlowAmount;
float light = (core * uCore * uCorePresence + glow * uGlowPresence) * uIntensity;
if (light <= 0.0005) discard;
gl_FragColor = vec4(uColor * light, 1.0);
}
`,transparent:!0,depthTest:!1,depthWrite:!1,blending:io});function Ao(a,l,o){const i=new st(1,1,4,32),u=Bo(o),f=[];for(let r=0;r<l;r++){const h=new Je(i,u);h.position.z=-5,h.frustumCulled=!1,h.visible=!1,a.add(h),f.push(h)}return{meshes:f,geometry:i,material:u}}function Ro(a,{gapCenters:l,gap:o,height:i,opacity:u,ditherMix:f=0}){const r=ze,h=o,y=de.smoothstep(h,0,Math.max(r.coreForFull,.5))*u,U=de.smoothstep(h,0,Math.max(r.gapForFull,1))*u,z=y>.001,n=h+r.glow*12+8,x=i*1.3;if(z){const m=a.material.uniforms,L=de.lerp(r.intensity,r.ditherIntensity,f);m.uIntensity.value=L,m.uCorePresence.value=y,m.uGlowPresence.value=U,m.uColor.value.set(r.color),m.uGap.value=h,m.uWidth.value=n,m.uCore.value=r.core,m.uEdgeSoftness.value=r.edgeSoftness,m.uGlow.value=r.glow,m.uGlowAmount.value=de.lerp(r.glowAmount,r.ditherGlowAmount,f)}for(let m=0;m<a.meshes.length;m++){const L=a.meshes[m];L.visible=z&&m<l.length,L.visible&&(L.position.set(l[m],0,-5),L.scale.set(n,x,1))}}const Lo=new so,Fo=1e4,$t=()=>{const a=new co(new Uint8Array([16,16,16,255]),1,1);return a.needsUpdate=!0,a},Uo=a=>Math.ceil(Math.max(window.screen?.height||0,window.innerHeight)*Math.min(window.devicePixelRatio||1,1.25)/a),zo=512,qt=async(a,l=()=>{})=>{const o=Ha(document.createElement("video"));o.crossOrigin="anonymous",o.loop=!0,o.preload="auto",o.src=a;const i=new lo(o);i.colorSpace=ft,i.wrapS=Ge,i.wrapT=Ge;const u=()=>{i.userData.mediaSize=new k(o.videoWidth,o.videoHeight)};o.readyState>=1?u():o.addEventListener("loadedmetadata",u,{once:!0});let f=!0,r=null;const h=()=>{r?.(),r=null},y=()=>{o.play()?.catch(()=>{r||!f||(r=Va(()=>{if(!f||!o.paused){h();return}o.play()?.catch(()=>{})}))})};return i.userData.setActive=U=>{U!==f&&(f=U,U?y():(h(),o.pause()))},i.userData.release=()=>{f=!1,h(),o.pause(),o.removeAttribute("src"),o.load(),l()},y(),await Ia(o,Fo),o.error?(ct(i),$t()):i},ct=a=>{a.userData.release?.(),a.dispose()},Jt=a=>{a.colorSpace=ft,a.wrapS=Ge,a.wrapT=Ge,a.userData.isKTX2=!0;const l=a.image;return l&&(a.userData.mediaSize=new k(l.width,l.height)),a},Qt=async(a,l)=>{let o=await Lo.loadAsync(a);const i=o.image;if(i&&i.height>l){const f=l/i.height,r=document.createElement("canvas");r.width=Math.round(i.width*f),r.height=l;const h=r.getContext("2d");h.imageSmoothingQuality="high",h.drawImage(i,0,0,r.width,r.height),o.dispose(),o=new uo(r),o.needsUpdate=!0}o.colorSpace=ft,o.wrapS=Ge,o.wrapT=Ge;const u=o.image;return u&&(o.userData.mediaSize=new k(u.naturalWidth||u.width,u.naturalHeight||u.height)),o},Go=async(a,l,o)=>{const{buffer:i,type:u}=await xa(a);if(u==="image/ktx2"){const h=await new Promise((y,U)=>Xt(l).parse(i,y,U));return Jt(h)}const f=URL.createObjectURL(new Blob([i],{type:u})),r=()=>URL.revokeObjectURL(f);if(u.startsWith("video/"))return qt(f,r);try{return await Qt(f,o)}finally{r()}},Vt=async(a,l,o)=>{try{return wa(a)?await Go(a,l,o):a.endsWith(".mp4")||a.endsWith(".webm")?await qt(a):a.endsWith(".ktx2")?Jt(await Xt(l).loadAsync(a)):await Qt(a,o)}catch{return $t()}},_o=(a,l,o=1)=>{const i=a.image;if(!i||!i.width||!i.height)return;const u=i.width/i.height;let f=1,r=1;l>u?r=u/l:f=l/u,a.userData.isKTX2?(a.repeat.set(f*o,-r*o),a.offset.set((1-a.repeat.x)/2,1-(1-r*o)/2)):(a.repeat.set(f*o,r*o),a.offset.set((1-a.repeat.x)/2,(1-a.repeat.y)/2))},Oo={class:"title-container"},ce=.8,ko=1.4,Ho=8,qe=3,Io=2e3,Vo={__name:"index",setup(a){ya();const l=Aa(),{playDrag:o,play:i}=Ra(),u=So,f=se(null),r=se(null),h=se(null),y=se(!1),U=se(!0);let z=!1;const n={current:0,target:0,speed:0,lspeed:0,isDragging:!1,dragStartX:0,dragStartTarget:0,lastKeyTime:0,keyBoostUntil:0,introActive:!1},x={lerpFactor:.04,lerpFactorMobile:.12,keyLerpFactor:.08,snapFactor:.1,scrollSpeed:.001,mouseMultiplier:.5,firefoxMultiplier:30,dragSensitivity:.005,keyScrollCooldown:200,speedDecay:.95,speedSpread:1,introSlides:5,introLerpFactor:.04,introLerpFactorMobile:.12,introSpeedKick:5},m=window.matchMedia?.("(pointer: coarse)").matches??!1,L=(t,e)=>1-Math.pow(1-t,e*60),H=(t,e)=>(t%e+e)%e,V=t=>{const e=n;e.speed=de.clamp(e.speed*Math.pow(x.speedDecay,2*t*60),-1,1),Math.abs(e.speed)<.001&&(e.speed=0),e.lspeed=m?0:e.lspeed+(Math.abs(e.speed)-e.lspeed)*L(.1,t);const p=Math.round(e.target);e.target+=(p-e.target)*L(x.snapFactor,t);const C=e.introActive?m?x.introLerpFactorMobile:x.introLerpFactor:Date.now()<e.keyBoostUntil?x.keyLerpFactor:m?x.lerpFactorMobile:x.lerpFactor;e.current+=(e.target-e.current)*L(C,t),!e.isDragging&&Math.abs(e.target-p)<1e-4&&Math.abs(e.current-p)<1e-4&&(e.target=e.current=p,e.introActive=!1)},ge=()=>window.innerWidth*(Ae()?.8:.45),we=()=>{const t=Ae();return{radius:t?150:300,thumbW:t?30:70,thumbH:t?45:100,thumbSpacing:t?80:160}};let J=we();const Ve=()=>{const t=Math.round(x.introSlides);t<=0||(n.target=Math.round(n.target),n.current=n.target+t,n.introActive=!0,m||(n.speed=n.lspeed=x.introSpeedKick),te())},ae={progress:0,target:0},Ne=()=>{y.value=!y.value,ae.target=y.value?1:0,te(),i()},j=Array.from({length:u},(t,e)=>({id:e,title:kt[e%kt.length],sliderUrl:_t[e%_t.length],wheelUrl:Ot[e%Ot.length]})),xe=se(j[0].title),O=new Map,fe=new Map,F=()=>{O.forEach(ct),fe.forEach(ct),O.clear(),fe.clear()},pe=()=>{O.forEach(t=>{t&&(t.userData.isKTX2?(t.repeat.set(ce,-ce),t.offset.set((1-ce)/2,1-(1-ce)/2)):(t.repeat.set(ce,ce),t.offset.set((1-ce)/2,(1-ce)/2)))}),fe.forEach(t=>_o(t,J.thumbW/J.thumbH))},Q=se(null);let oe=null,A,M,w,P,he,ne,I,R,G,Z,Y=null,Se=null;const De=se(!1),N={intensity:1,gridSize:2,pixelSizeRatio:m?2.8:2,fadeSeconds:.8,glitchMs:600};let Pe=!0,Oe=null,$=null;const We=[];let me=[],re=[];const Be=[],pt=new wo,ht=new k,Qe=new k,Ze=oo(),Zt=Za(Ze);let mt=0,ke=[];const vt={edgeFx:0,edgeTier:0};let et=0;const ye={thumbW:0,thumbH:0,presence:0,lag:0,skipIndex:-1,maxGap:0},be={bandLeft:.3,bandRight:.3,minBlurPx:.15,maxBlurPx:64,chromaPx:18};let ee=0;const gt={openArea:.05,reach:1.29},ea=()=>{if(!I)return;const t=ut(gt.openArea);I.uniforms.uSize.value=t,I.uniforms.uSoftness.value=Math.max(gt.reach-t,.02)},tt=se(!1);let wt=performance.now(),Ce=1;const te=()=>{wt=performance.now()};let q=!1,Xe=-1;const Ke=[],ie={x:0,y:0,rotation:0,scale:1};let je=null,He=null;const ta=()=>{A=new fo,A.background=new dt(0);const t=window.innerWidth,e=window.innerHeight;M=new po(t/-2,t/2,e/2,e/-2,-1e3,1e3),M.position.z=100,w||(w=new zt({canvas:Q.value,alpha:!1,antialias:!1})),w.setSize(t,e),w.setPixelRatio(Math.min(window.devicePixelRatio,Ae()?1:1.25)),w.toneMapping=ho,w.toneMappingExposure=1;const p=new st(1,1,4,24);Be.push(p);const C=new Map;j.forEach((d,v)=>{let _=C.get(d.wheelUrl);if(!_){_=new Gt({map:fe.get(d.wheelUrl),transparent:!0,side:lt});const s=yo,g=v%2;_.userData.uEffectType={value:g},_.onBeforeCompile=E=>{s(E),E.uniforms.uEffectType=_.userData.uEffectType,E.fragmentShader=`
uniform int uEffectType;
`+E.fragmentShader,E.fragmentShader=E.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
if (uEffectType == 1) {
vec3 srgb = pow(clamp(gl_FragColor.rgb, 0.0, 1.0), vec3(1.0 / 2.2));
srgb = vec3(1.0) - srgb;
gl_FragColor.rgb = pow(srgb, vec3(2.2));
}
`)},C.set(d.wheelUrl,_)}const B=new Je(p,_);B.userData={index:v,type:"thumb"},A.add(B),re.push(B)}),ke=Do(A,re.length),bo();const T=new st(1,1,Rt,Rt);Be.push(T);for(let d=-qe;d<=qe;d++){const v=new Gt({map:O.get(j[0].sliderUrl),transparent:!0,side:lt});v.userData.uPlaneSize={value:new k(1,1)},v.userData.uMediaSize={value:new k(1,1)},v.onBeforeCompile=B=>{Zt(B),B.uniforms.uPlaneSize=v.userData.uPlaneSize,B.uniforms.uMediaSize=v.userData.uMediaSize,B.fragmentShader=`
uniform vec2 uPlaneSize;
uniform vec2 uMediaSize;
vec2 coverUV(vec2 uv, vec2 planeSize, vec2 mediaSize) {
float planeAspect = planeSize.x / planeSize.y;
float mediaAspect = mediaSize.x / mediaSize.y;
vec2 scale = planeAspect > mediaAspect
? vec2(1.0, mediaAspect / planeAspect)
: vec2(planeAspect / mediaAspect, 1.0);
return (uv - 0.5) * scale + 0.5;
}
`+B.fragmentShader,B.fragmentShader=B.fragmentShader.replace("#include <map_fragment>",`
#ifdef USE_MAP
vec2 coverUv = coverUV(vMapUv, uPlaneSize, uMediaSize);
vec4 sampledDiffuseColor = texture2D( map, coverUv );
#ifdef DECODE_VIDEO_TEXTURE
sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
#endif
diffuseColor *= sampledDiffuseColor;
#endif
`)};const _=new Je(T,v);_.position.z=-10,A.add(_),me.push(_)}$=Ao(A,me.length-1,Ze),Be.push($.geometry),pe();const c=w.getPixelRatio();P=new Ka(w,new mo(t*c,e*c,{type:vo,depthBuffer:!1})),P.addPass(new ja(A,M)),he=new $e(Lt),ne=new $e(Lt),ne.uniforms.uDirection.value.set(0,1);for(const d of[he,ne])d.uniforms.uSpread.value=3,d.uniforms.uGrain.value=1,d.uniforms.uBandTop.value=0,d.uniforms.uBandBottom.value=0,d.uniforms.uCurve.value=1,d.enabled=!1,P.addPass(d);I=new $e(Wo),I.uniforms.uBandTop.value=0,I.uniforms.uBandBottom.value=0,I.uniforms.uCurve.value=1,I.uniforms.uResolution.value.set(t*c,e*c),ea(),P.addPass(I),Ya(),R=new $e({uniforms:{tDiffuse:{value:null},uIntensity:{value:0},uResolution:{value:new k(t*c,e*c)},uGridSize:{value:N.gridSize},uPixelSizeRatio:{value:N.pixelSizeRatio},uGrayscaleOnly:{value:0},uInvertColor:{value:0}},vertexShader:qa,fragmentShader:$a}),R.enabled=!1,P.addPass(R),G=new Ja,G.enabled=!1,P.addPass(G),Z=new Qa,Z.enabled=!1,P.addPass(Z),ke.forEach(d=>{d.visible=!0}),$.meshes.forEach(d=>{d.visible=!0}),w.compile(A,M),ee=1,at(0,0);for(const d of[R,G,Z])d.enabled=!0;P.render();for(const d of[R,G,Z])d.enabled=!1;ee=0,at(0,0);const b=new go;let W=0,S=0;const D=()=>{if(!w||!Pe)return;const d=b.getElapsedTime(),v=Math.min(d-W,.1);W=d;const _=n.current;q||V(v),ae.progress+=(ae.target-ae.progress)*L(.08,v);const B=ge(),s=v>0?(n.current-_)*B/v:0,g=Math.abs(s);S+=(s/60*.015-S)*L(.1,v),aa(v),eo(vt,g,v,ue);const E=ue.honeyEnabled?de.clamp(-s*ue.honeyLag/1e3,-.4,.4):0;et+=(E-et)*(1-Math.exp(-ue.honeyLagFollow*v)),Eo(s,v,{wheelAmount:1-ae.progress,radius:J.radius,cardHeight:J.thumbH}),oa(B),na(B,S),at(g,v),mt=to(Ze,mt,g,v,ue),I.uniforms.uTime.value=d,Z.enabled=R.enabled||G.enabled,ao(R.uniforms,G.enabled),P.render(),oe=requestAnimationFrame(D)};D()},aa=t=>{(n.isDragging||q||n.current!==n.target||n.speed!==0)&&te();const p=performance.now()-wt>Io;p!==tt.value&&(tt.value=p);const C=p?0:1;Ce+=(C-Ce)*(1-Math.exp(-4*t)),Math.abs(C-Ce)<.001&&(Ce=C)},at=(t,e)=>{const p=q?0:Math.min(t/60*.1,1),C=p>ee?ue.edgeFxAttack:ue.edgeFxRelease;ee+=(p-ee)*(1-Math.exp(-C*e)),p===0&&ee<.001&&(ee=0);const T=ee>.001,c=w.getPixelRatio(),b=window.innerWidth*c,W=window.innerHeight*c,S=I.uniforms;if(S.uResolution.value.set(b,W),S.uIntensity.value=ee,S.uChromaStrength.value=be.chromaPx*c,S.uChromaCurve.value=ue.chromaCurve,S.uChromaRadial.value=1,S.uBandLeft.value=be.bandLeft,S.uBandRight.value=be.bandRight,he.enabled=ne.enabled=T,!!T)for(const D of[he,ne]){const d=D.uniforms;d.uIntensity.value=ee,d.uResolution.value.set(b,W),d.uMinBlur.value=be.minBlurPx*c,d.uMaxBlur.value=be.maxBlurPx*c,d.uBandLeft.value=be.bandLeft,d.uBandRight.value=be.bandRight}},ot=new Set,oa=t=>{const e=1+n.lspeed*x.speedSpread,p=Math.round(-n.current),C=Ce>.001;for(let c=0;c<me.length;c++){const b=me[c],W=p+c-qe;b.position.x=(W+n.current)*t*e,b.scale.set(t+2,window.innerHeight,1);const S=O.get(j[H(W,u)].sliderUrl);b.material.map=S,b.material.opacity=Ce,b.visible=C,b.material.userData.uPlaneSize&&b.material.userData.uPlaneSize.value.set(t+2,window.innerHeight),b.material.userData.uMediaSize&&S&&S.userData&&S.userData.mediaSize&&b.material.userData.uMediaSize.value.copy(S.userData.mediaSize),C&&S?.userData.setActive&&Math.abs(b.position.x)<window.innerWidth/2+t*e*1.5&&ot.add(S)}O.forEach(c=>c.userData.setActive?.(ot.has(c))),ot.clear();for(let c=0;c<me.length-1;c++)We[c]=(p+c-qe+.5+n.current)*t*e;We.length=me.length-1,Ro($,{gapCenters:We,gap:t*(e-1),height:window.innerHeight,opacity:Ce,ditherMix:R?.enabled?de.clamp(R.uniforms.uIntensity.value/Math.max(N.intensity,.001),0,1):0});const T=j[H(p,u)].title;xe.value!==T&&(xe.value=T)},na=(t,e)=>{const p=window.innerWidth,C=window.innerHeight,{radius:T,thumbW:c,thumbH:b,thumbSpacing:W}=J,S=Math.PI*2/u,D=n.current*t,d=D*.0015,v=u*W,_=.5,B=Math.abs(e),s=ae.progress;for(let g=0;g<re.length;g++){const E=re[g],le=g*S+d,bt=p/2+Math.cos(le)*T-c/2,Ct=C/2+Math.sin(le)*T-b/2,da=le*180/Math.PI+90;let rt=g*W+D*_;rt=(rt%v+v)%v;const Et=p/2+rt-v/2-c/2,fa=C/2-b/2+(Ae()?C/4:260),pa=(Et+c/2-p/2)/W*B*60/100*c,ha=Et+pa,ma=bt+(ha-bt)*s,va=Ct+(fa-Ct)*s,ga=da*(1-s),Tt=-p/2+ma+c/2,Mt=C/2-va-b/2,Dt=-ga*Math.PI/180,it=Ke[g]||(Ke[g]={tx:0,ty:0,rotation:0});it.tx=Tt,it.ty=Mt,it.rotation=Dt,Xe!==g&&(E.position.set(Tt,Mt,0),E.rotation.z=Dt,E.scale.set(c,b,1))}ye.thumbW=c,ye.thumbH=b,ye.presence=de.smoothstep(vt.edgeTier,.35,2),ye.lag=et,ye.skipIndex=Xe,ye.maxGap=W*2,Po(ke,re,ye,ue)},ra=()=>{if(!R)return;Y?.kill(),Y=null;const t=R.uniforms.uIntensity;if(De.value){De.value=!1,Y=Ie.to(t,{value:0,duration:N.fadeSeconds,ease:"power2.inOut",onComplete:()=>{R&&(R.enabled=!1),Y=null}});return}De.value=!0,R.enabled=!0,Y=Ie.to(t,{value:N.intensity,duration:N.fadeSeconds,ease:"power2.inOut",onComplete:()=>{Y=null}}),G&&N.glitchMs>0&&(clearTimeout(Se),G.enabled=!0,G.goWild=!0,Se=setTimeout(()=>{Se=null,G&&(G.goWild=!1,G.enabled=!1)},N.glitchMs))},ia=()=>{Ie.killTweensOf(ie),clearTimeout(je),je=null},la=t=>{if(q)return;q=!0,Xe=t,i();const e=re[t],p=Ke[t]||{tx:0,ty:0,rotation:0};Object.assign(ie,{x:p.tx,y:p.ty,rotation:p.rotation,scale:1});const C=()=>{const{thumbW:T,thumbH:c}=J;e.position.set(ie.x,ie.y,10),e.rotation.z=ie.rotation,e.scale.set(T*ie.scale,c*ie.scale,1)};Ie.to(ie,{x:0,y:0,rotation:0,scale:3,duration:1.2,ease:"power4.out",onUpdate:C,onComplete:()=>{je=setTimeout(()=>{je=null;const T=Ke[t];Ie.to(ie,{x:T.tx,y:T.ty,rotation:T.rotation,scale:1,duration:1,ease:"power3.inOut",onUpdate:C,onComplete:()=>{e.position.z=0,q=!1,Xe=-1,te()}})},800)}})},Ye=()=>{if(J=we(),!w||!P||!M)return;const t=window.innerWidth,e=window.innerHeight;M.left=t/-2,M.right=t/2,M.top=e/2,M.bottom=e/-2,M.updateProjectionMatrix(),w.setPixelRatio(Math.min(window.devicePixelRatio,Ae()?1:1.25)),w.setSize(t,e),P.setPixelRatio(w.getPixelRatio()),P.setSize(t,e);const p=w.getPixelRatio();R?.uniforms.uResolution.value.set(t*p,e*p),pe()},nt=xo,xt=t=>t instanceof Element&&!!f.value?.contains(t)&&!t.closest('header, button, a, input, textarea, select, [contenteditable="true"]'),sa=t=>t instanceof Element&&!!t.closest('input, textarea, select, [contenteditable="true"]'),ua=()=>{let t=0;const e=120,p=()=>{if(q)return;const s=performance.now();s-t<e||(t=s,o())},C=s=>{if(q||n.isDragging||s.ctrlKey||nt()||!xt(s.target))return;let g=s.wheelDeltaX||-s.deltaX,E=s.wheelDeltaY||-s.deltaY;!s.wheelDeltaX&&!s.wheelDeltaY&&s.deltaMode===1&&(g*=x.firefoxMultiplier,E*=x.firefoxMultiplier);const le=(g+E)*x.mouseMultiplier;n.introActive=!1,n.target+=le*x.scrollSpeed,n.speed=le*15e-5*5,p(),te()};let T=!1,c=0,b=0,W=0,S=null;const D=s=>{q||!s.isPrimary||nt()||!xt(s.target)||(T=!0,n.introActive=!1,n.isDragging=!0,n.dragStartX=s.clientX,n.dragStartTarget=n.target,c=W=s.clientX,b=s.clientY,S=null,r.value&&(r.value.style.cursor="grabbing"),te())},d=s=>{if(!n.isDragging||!s.isPrimary)return;let g=s.clientX-n.dragStartX;if(s.pointerType==="touch"){const E=s.clientY-b;!S&&Math.max(Math.abs(g),Math.abs(E))>Ho&&(S=Math.abs(E)>Math.abs(g)?"y":"x"),S==="y"&&(g=E),Ae()&&(g*=ko)}n.speed=g*.001,n.target=n.dragStartTarget+g*x.dragSensitivity,s.clientX!==W&&p(),W=s.clientX,te()},v=s=>{if(!T||!s.isPrimary||(T=!1,n.isDragging=!1,r.value&&(r.value.style.cursor="grab"),te(),s.type!=="pointerup"||q)||Math.abs(s.clientX-c)>=5||Math.abs(s.clientY-b)>=5)return;const g=window.innerWidth,E=window.innerHeight;Co(Qe,s.clientX-g/2,E/2-s.clientY),ht.set(Qe.x/(g/2),Qe.y/(E/2)),pt.setFromCamera(ht,M);const le=pt.intersectObjects(re);le.length>0&&la(le[0].object.userData.index)},_={ArrowLeft:1,KeyA:1,ArrowRight:-1,KeyD:-1,Space:-1},B=s=>{const g=_[s.code];if(!g||q||s.metaKey||s.ctrlKey||s.altKey||nt()||sa(s.target))return;s.preventDefault();const E=Date.now();E-n.lastKeyTime<x.keyScrollCooldown||(n.lastKeyTime=E,n.introActive=!1,n.target=Math.round(n.target)+g,n.keyBoostUntil=E+x.keyScrollCooldown+500,p(),te())};window.addEventListener("wheel",C,{passive:!0}),window.addEventListener("pointerdown",D),window.addEventListener("pointermove",d),window.addEventListener("pointerup",v),window.addEventListener("pointercancel",v),window.addEventListener("keydown",B),He=()=>{window.removeEventListener("wheel",C),window.removeEventListener("pointerdown",D),window.removeEventListener("pointermove",d),window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),window.removeEventListener("keydown",B),n.isDragging=!1}},ca=()=>{Pe=!1,oe&&cancelAnimationFrame(oe),oe=null,ia(),Y?.kill(),Y=null,clearTimeout(Se),Se=null,De.value=!1,Oe?.destroy(),Oe=null,P&&(P.passes.forEach(e=>{e.dispose&&e.dispose(),e.material&&e.material.dispose(),e.fsQuad&&e.fsQuad.dispose&&e.fsQuad.dispose()}),P.renderTarget1?.dispose(),P.renderTarget2?.dispose());const t=new Set;[...me,...re,...ke,...$?.meshes||[]].forEach(e=>{t.add(e.material),Be.includes(e.geometry)||e.geometry.dispose()}),t.forEach(e=>e.dispose()),Be.forEach(e=>e.dispose()),Be.length=0,F(),A?.clear(),w&&(w.dispose(),w.forceContextLoss()),me=[],re=[],ke=[],$=null,w=null,P=null,A=null,M=null,he=ne=I=R=G=Z=null};ba(async()=>{const t=Ba(),e=t.step(1),p=t.step(6),C=t.step(2);let T=!1;try{await Na(h.value?.videoRef),e(1),w||(w=new zt({canvas:Q.value,alpha:!1,antialias:!1}));const c=[...new Set(j.map(D=>D.sliderUrl))],b=[...new Set(j.map(D=>D.wheelUrl))],W=[...c.map(D=>Vt(D,w,Uo(ce)).then(d=>{O.set(D,d)})),...b.map(D=>Vt(D,w,zo).then(d=>{fe.set(D,d)}))];let S=0;if(await Promise.all(W.map(D=>D.catch(()=>{}).then(()=>p(++S/W.length)))),await Ca(),z||!Q.value){F();return}ta(),T=!0,C(1),t.complete()}catch(c){console.error("[playground] loading failed:",c),Ea()}z||(U.value=!1,T&&Fa(Ve),La(),T&&(ua(),window.addEventListener("resize",Ye),window.addEventListener("orientationchange",Ye),te()))}),Ta(()=>{z=!0,window.removeEventListener("resize",Ye),window.removeEventListener("orientationchange",Ye),He?.(),He=null,Ua(ca)});let St=!1;const yt=t=>{U.value||St||(St=!0,He?.(),He=null,setTimeout(()=>{l.push(t)}))};return(t,e)=>(Ma(),Da("div",{class:"explore-view",ref_key:"rootRef",ref:f},[ve("canvas",{ref_key:"noiseCanvas",ref:Q,class:"noise-bg"},null,512),Pt(Xa,{ref_key:"navbarRef",ref:h,onHome:e[0]||(e[0]=p=>yt("/")),onShop:e[1]||(e[1]=p=>yt("/shop")),onVideoClick:ra},null,512),ve("button",{class:"grid-toggle-btn",onPointerdown:e[2]||(e[2]=At(()=>{},["stop"])),onClick:At(Ne,["stop"])},[ve("span",{class:Wt({active:!y.value})},"WHEEL",2),e[3]||(e[3]=Bt(" / ",-1)),ve("span",{class:Wt({active:y.value})},"GRID",2)],32),ve("div",{class:"viewport",ref_key:"viewportRef",ref:r},[ve("div",Oo,[ve("p",{class:"slide-title",style:Pa({opacity:tt.value?0:1})},[e[4]||(e[4]=ve("span",{style:{color:"#E21A1B"}},"//",-1)),Bt(" "+Wa(xe.value),1)],4)])],512),Pt(no)],512))}},Jo=Sa(Vo,[["__scopeId","data-v-1a58ad77"]]);export{Jo as default};
