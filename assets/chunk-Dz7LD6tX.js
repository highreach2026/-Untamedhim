import{W as T,F as D,b as C,O as y,X as U,d as v,a as R,t as A}from"./commonAssets-D5WJI5Hg.js";import{ShaderMaterial as p,UniformsUtils as c,Vector2 as h,WebGLRenderTarget as w,HalfFloatType as O,LinearFilter as M}from"./three.module-DK_4hUQZ.js";const S={uniforms:{tDiffuse:{value:null},uTexel:{value:new h(1,1)},uSpan:{value:.5}},vertexShader:D,fragmentShader:`
uniform sampler2D tDiffuse;
uniform vec2 uTexel;
uniform float uSpan;
varying vec2 vUv;
void main() {
vec2 o = uTexel * uSpan;
gl_FragColor = 0.25 * (
texture2D(tDiffuse, vUv + vec2(-o.x, -o.y)) +
texture2D(tDiffuse, vUv + vec2( o.x, -o.y)) +
texture2D(tDiffuse, vUv + vec2(-o.x,  o.y)) +
texture2D(tDiffuse, vUv + vec2( o.x,  o.y)));
}
`},b={uniforms:{tDiffuse:{value:null},tBlur:{value:null},uBlurOn:{value:0},uMinBlur:{value:.25},uMaxBlur:{value:64},uMixFrom:{value:.5},uMixTo:{value:2},uChromaOn:{value:0},uResolution:{value:new h(1,1)},uStrength:{value:0},uChromaCurve:{value:1},uRadial:{value:0},uAxis:{value:new h(0,1)},...R()},vertexShader:D,fragmentShader:`
uniform sampler2D tDiffuse;
uniform sampler2D tBlur;
uniform float uBlurOn;
uniform float uMinBlur;
uniform float uMaxBlur;
uniform float uMixFrom;
uniform float uMixTo;
uniform float uChromaOn;
uniform vec2 uResolution;
uniform float uStrength;
uniform float uChromaCurve;
uniform float uRadial;
uniform vec2 uAxis;
varying vec2 vUv;
${C}
vec4 frameAt(vec2 uv, float t) {
if (uBlurOn < 0.5) return texture2D(tDiffuse, uv);
float lo = max(uMinBlur, 0.01);
float sigma = lo * pow(max(uMaxBlur, lo) / lo, t) * uIntensity;
float m = smoothstep(uMixFrom, uMixTo, sigma);
if (m >= 0.999) return texture2D(tBlur, uv);
vec4 sharp = texture2D(tDiffuse, uv);
return m > 0.0 ? mix(sharp, texture2D(tBlur, uv), m) : sharp;
}
vec2 mirrorUv(vec2 uv) {
return 1.0 - abs(1.0 - abs(uv));
}
void main() {
float t = bandT(vUv);
vec4 base = frameAt(vUv, t);
float amount = uChromaOn * uStrength * pow(t, uChromaCurve) * uIntensity;
if (amount >= 0.01) {
vec2 fromCenter = vUv - 0.5;
vec2 axial = uAxis * (dot(fromCenter, uAxis) >= 0.0 ? 1.0 : -1.0);
vec2 radial = normalize(fromCenter * uResolution + 1e-5);
vec2 shift = normalize(mix(axial, radial, uRadial) + 1e-5) * amount / uResolution;
vec2 uvR = mirrorUv(vUv + shift);
vec2 uvB = mirrorUv(vUv - shift);
vec4 r = frameAt(uvR, bandT(uvR));
vec4 b = frameAt(uvB, bandT(uvB));
base = vec4(r.r, base.g, b.b, max(base.a, max(r.a, b.a)));
}
gl_FragColor = base;
${y}
}
`},g=f=>({enabled:!1,uniforms:c.clone(f.uniforms)}),B=Object.keys(R());class H extends T{constructor({scale:e=.5}={}){super(),this.scale=e,this.h=g(v),this.v=g(v),this.chroma=g(A),this.forced=!1;const r=()=>new w(1,1,{minFilter:M,magFilter:M,type:O,depthBuffer:!1});this.halfA=r(),this.halfB=r(),this.copyMaterial=new p({uniforms:c.clone(S.uniforms),vertexShader:S.vertexShader,fragmentShader:S.fragmentShader});const a=()=>new p({uniforms:c.clone(v.uniforms),vertexShader:v.vertexShader,fragmentShader:v.fragmentShader});this.blurH=a(),this.blurV=a(),this.composite=new p({uniforms:c.clone(b.uniforms),vertexShader:b.vertexShader,fragmentShader:b.fragmentShader}),this.composite.uniforms.uMixFrom.value=.25/e,this.composite.uniforms.uMixTo.value=1/e,this.quad=new U(this.copyMaterial)}get enabled(){return this.forced||this.h.enabled||this.v.enabled||this.chroma.enabled}set enabled(e){this.forced=!!e}setSize(e,r){const a=Math.max(1,Math.round(e*this.scale)),l=Math.max(1,Math.round(r*this.scale));this.halfA.setSize(a,l),this.halfB.setSize(a,l)}blurStep(e,r,a,l){const i=e.uniforms,s=l.uniforms;i.tDiffuse.value=r.texture,i.uResolution.value.set(r.width,r.height),i.uDirection.value.copy(a),i.uMinBlur.value=s.uMinBlur.value*this.scale,i.uMaxBlur.value=s.uMaxBlur.value*this.scale,i.uSpread.value=s.uSpread.value,i.uGrain.value=s.uGrain.value;for(const t of B)i[t].value=s[t].value;this.quad.material=e}render(e,r,a){const l=this.forced||this.h.enabled||this.v.enabled,i=this.forced||this.chroma.enabled,s=this.h.enabled||!this.v.enabled?this.h:this.v;if(l){const u=this.copyMaterial.uniforms;u.tDiffuse.value=a.texture,u.uTexel.value.set(1/a.width,1/a.height),u.uSpan.value=.25/this.scale,this.quad.material=this.copyMaterial,e.setRenderTarget(this.halfA),this.quad.render(e),this.blurStep(this.blurH,this.halfA,F,s),e.setRenderTarget(this.halfB),this.quad.render(e),this.blurStep(this.blurV,this.halfB,E,s),e.setRenderTarget(this.halfA),this.quad.render(e)}const t=this.composite.uniforms,o=this.chroma.uniforms;t.tDiffuse.value=a.texture,t.tBlur.value=this.halfA.texture,t.uBlurOn.value=l?1:0,t.uMinBlur.value=s.uniforms.uMinBlur.value,t.uMaxBlur.value=s.uniforms.uMaxBlur.value,t.uChromaOn.value=i?1:0,t.uResolution.value.copy(o.uResolution.value),t.uStrength.value=o.uStrength.value,t.uChromaCurve.value=o.uChromaCurve.value,t.uRadial.value=o.uRadial.value,t.uAxis.value.copy(o.uAxis.value);const n=l?s.uniforms:o;for(const u of B)t[u].value=n[u].value;this.quad.material=this.composite,e.setRenderTarget(this.renderToScreen?null:r),this.clear&&e.clear(),this.quad.render(e)}dispose(){this.halfA.dispose(),this.halfB.dispose(),this.copyMaterial.dispose(),this.blurH.dispose(),this.blurV.dispose(),this.composite.dispose(),this.quad.dispose()}}const F=new h(1,0),E=new h(0,1);function L({max:f,min:e,step:r=.25,slowFps:a=50,slowSeconds:l=1.5,apply:i}){let o=f,n=0,u=0,m=0,d=0;return{get ratio(){return o},frame(x){if(o<=e)return;if(x>.25){n=0,u=0;return}if(d>0){d-=x;return}n++,u+=x,!(u<.5||(m=n/u<a?m+u:0,n=0,u=0,m<l))&&(o=Math.max(e,o-r),m=0,d=1,i(o))}}}var N="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}";export{H,L as c,N as v};
