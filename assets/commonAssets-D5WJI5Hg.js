import{Mesh as Be,OrthographicCamera as Ae,BufferGeometry as Fe,Float32BufferAttribute as ne,ShaderMaterial as Q,UniformsUtils as ae,Vector2 as A,WebGLRenderTarget as De,HalfFloatType as ke,NoBlending as Ie,Clock as Oe,Color as Ue,MathUtils as g,DataTexture as Le,RedFormat as Ne,FloatType as Ge,RawShaderMaterial as He,ColorManagement as ze,SRGBTransfer as $e,LinearToneMapping as Ve,ReinhardToneMapping as We,CineonToneMapping as Xe,ACESFilmicToneMapping as je,AgXToneMapping as Qe,NeutralToneMapping as qe,CustomToneMapping as Ke,PlaneGeometry as Ye}from"./three.module-DK_4hUQZ.js";import{Y as Je,_ as ie,a as be,z as _e,d as ye,o as I,e as U,f as r,h as M,A as P,g as O,Z as Ze,$ as et,r as T,s as se,B as re,c as tt,t as k,C as W,w as le,T as at,q as G,E as J,H as it}from"./index-DAIz-c9D.js";import{S as L,c as st}from"./overlayLock-LrNytQ3y.js";const ot={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class N{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const nt=new Ae(-1,1,1,-1,0,1);class rt extends Fe{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const lt=new rt;class oe{constructor(e){this._mesh=new Be(lt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Se extends N{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof Q?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ae.clone(e.uniforms),this.material=new Q({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new oe(this.material)}render(e,a,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ue extends N{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,i){const o=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let n,d;this.inverse?(n=0,d=1):(n=1,d=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,n,4294967295),s.buffers.stencil.setClear(d),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class ut extends N{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ya{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const i=e.getSize(new A);this._width=i.width,this._height=i.height,a=new De(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ke}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Se(ot),this.copyPass.material.blending=Ie,this.clock=new Oe}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let i=!1;for(let o=0,s=this.passes.length;o<s;o++){const n=this.passes[o];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),n.needsSwap){if(i){const d=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}ue!==void 0&&(n instanceof ue?i=!0:n instanceof ut&&(i=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new A);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Sa extends N{constructor(e,a,i=null,o=null,s=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,a,i){const o=e.autoClear;e.autoClear=!1;let s,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=o}}const Z={uniforms:{tDiffuse:{value:null},tDisp:{value:null},byp:{value:0},amount:{value:.08},angle:{value:.02},seed:{value:.02},seed_x:{value:.02},seed_y:{value:.02},distortion_x:{value:.5},distortion_y:{value:.6},col_s:{value:.05}},vertexShader:`

		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		uniform int byp; //should we apply the glitch ?

		uniform sampler2D tDiffuse;
		uniform sampler2D tDisp;

		uniform float amount;
		uniform float angle;
		uniform float seed;
		uniform float seed_x;
		uniform float seed_y;
		uniform float distortion_x;
		uniform float distortion_y;
		uniform float col_s;

		varying vec2 vUv;


		float rand(vec2 co){
			return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453);
		}

		void main() {
			if(byp<1) {
				vec2 p = vUv;
				float xs = floor(gl_FragCoord.x / 0.5);
				float ys = floor(gl_FragCoord.y / 0.5);
				//based on staffantans glitch shader for unity https://github.com/staffantan/unityglitch
				float disp = texture2D(tDisp, p*seed*seed).r;
				if(p.y<distortion_x+col_s && p.y>distortion_x-col_s*seed) {
					if(seed_x>0.){
						p.y = 1. - (p.y + distortion_y);
					}
					else {
						p.y = distortion_y;
					}
				}
				if(p.x<distortion_y+col_s && p.x>distortion_y-col_s*seed) {
					if(seed_y>0.){
						p.x=distortion_x;
					}
					else {
						p.x = 1. - (p.x + distortion_x);
					}
				}
				p.x+=disp*seed_x*(seed/5.);
				p.y+=disp*seed_y*(seed/5.);
				//base from RGB shift shader
				vec2 offset = amount * vec2( cos(angle), sin(angle));
				vec4 cr = texture2D(tDiffuse, p + offset);
				vec4 cga = texture2D(tDiffuse, p);
				vec4 cb = texture2D(tDiffuse, p - offset);
				gl_FragColor = vec4(cr.r, cga.g, cb.b, cga.a);
				//add noise
				vec4 snow = 200.*amount*vec4(rand(vec2(xs * seed,ys * seed*50.))*0.2);
				gl_FragColor = gl_FragColor+ snow;
			}
			else {
				gl_FragColor=texture2D (tDiffuse, vUv);
			}
		}`};class Ca extends N{constructor(e=64){super(),this.uniforms=ae.clone(Z.uniforms),this.material=new Q({uniforms:this.uniforms,vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader}),this.goWild=!1,this._heightMap=this._generateHeightmap(e),this.uniforms.tDisp.value=this._heightMap,this._fsQuad=new oe(this.material),this._curF=0,this._randX=0,this._generateTrigger()}render(e,a,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.seed.value=Math.random(),this.uniforms.byp.value=0,this._curF%this._randX==0||this.goWild==!0?(this.uniforms.amount.value=Math.random()/30,this.uniforms.angle.value=g.randFloat(-Math.PI,Math.PI),this.uniforms.seed_x.value=g.randFloat(-1,1),this.uniforms.seed_y.value=g.randFloat(-1,1),this.uniforms.distortion_x.value=g.randFloat(0,1),this.uniforms.distortion_y.value=g.randFloat(0,1),this._curF=0,this._generateTrigger()):this._curF%this._randX<this._randX/5?(this.uniforms.amount.value=Math.random()/90,this.uniforms.angle.value=g.randFloat(-Math.PI,Math.PI),this.uniforms.distortion_x.value=g.randFloat(0,1),this.uniforms.distortion_y.value=g.randFloat(0,1),this.uniforms.seed_x.value=g.randFloat(-.3,.3),this.uniforms.seed_y.value=g.randFloat(-.3,.3)):this.goWild==!1&&(this.uniforms.byp.value=1),this._curF++,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._heightMap.dispose(),this._fsQuad.dispose()}_generateTrigger(){this._randX=g.randInt(120,240)}_generateHeightmap(e){const a=new Float32Array(e*e),i=e*e;for(let s=0;s<i;s++){const n=g.randFloat(0,1);a[s]=n}const o=new Le(a,e,e,Ne,Ge);return o.needsUpdate=!0,o}}const X={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class wa extends N{constructor(){super(),this.isOutputPass=!0,this.uniforms=ae.clone(X.uniforms),this.material=new He({name:X.name,uniforms:this.uniforms,vertexShader:X.vertexShader,fragmentShader:X.fragmentShader}),this._fsQuad=new oe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===$e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ve?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===We?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xe?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===je?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qe?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qe?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ke&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var Ce="uniform float uBandTop;uniform float uBandBottom;uniform float uBandLeft;uniform float uBandRight;uniform float uEdgeHold;uniform float uCurve;uniform float uIntensity;float edgeRamp(float distToEdge,float band){if(band<=0.0)return 0.0;return clamp(1.0-(distToEdge - uEdgeHold)/band,0.0,1.0);}float bandT(vec2 uv){float tY=max(edgeRamp(1.0-uv.y,uBandTop),edgeRamp(uv.y,uBandBottom));float tX=max(edgeRamp(1.0-uv.x,uBandRight),edgeRamp(uv.x,uBandLeft));return pow(max(tY,tX),uCurve);}";const we=()=>({uBandTop:{value:.25},uBandBottom:{value:.25},uBandLeft:{value:.25},uBandRight:{value:.25},uEdgeHold:{value:0},uCurve:{value:1},uIntensity:{value:1}}),dt=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Me=`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ma={uniforms:{tDiffuse:{value:null},uResolution:{value:new A(1,1)},uDirection:{value:new A(1,0)},uMinBlur:{value:.25},uMaxBlur:{value:64},uSpread:{value:3},uGrain:{value:1},...we()},vertexShader:Me,fragmentShader:`
#define HALF_TAPS 16
uniform sampler2D tDiffuse;
uniform vec2 uResolution;
uniform vec2 uDirection;
uniform float uMinBlur;
uniform float uMaxBlur;
uniform float uSpread;
uniform float uGrain;
varying vec2 vUv;
${Ce}
float rand(vec2 n) {
return fract(sin(dot(n, vec2(12.9898, 78.233))) * 43758.5453);
}
vec4 edgeBlur() {
float t = bandT(vUv);
float lo = max(uMinBlur, 0.01);
float sigma = lo * pow(max(uMaxBlur, lo) / lo, t) * uIntensity;
if (t <= 0.0 || sigma < 0.5) return texture2D(tDiffuse, vUv);
float taps = clamp(ceil(sigma * uSpread), 1.0, float(HALF_TAPS));
float stepPx = sigma * uSpread / taps;
float jitter = (rand(gl_FragCoord.xy) - 0.5) * uGrain;
vec2 texel = uDirection / uResolution;
vec4 color = vec4(0.0);
float totalWeight = 0.0;
for (int i = -HALF_TAPS; i <= HALF_TAPS; i++) {
if (abs(float(i)) > taps) continue;
float x = (float(i) + jitter) * stepPx;
vec2 uv = vUv + texel * x;
if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) continue;
float w = exp(-0.5 * (x * x) / (sigma * sigma));
color += texture2D(tDiffuse, uv) * w;
totalWeight += w;
}
return totalWeight > 0.0 ? color / totalWeight : texture2D(tDiffuse, vUv);
}
void main() {
gl_FragColor = edgeBlur();
}
`},ft=Je({lerpFactor:.05,lerpFactorMobile:.09,snapFactor:.1,scrollSpeed:.001,mouseMultiplier:.5,firefoxMultiplier:30,touchMultiplier:5,dragSensitivity:.005,moveThrottle:10,keyScrollCooldown:200,introSlides:5,baseSpacing:50,maxGapExpansion:150,gapSpeedStrength:40,gapAttack:8,gapRelease:4,blurEnabled:!0,blurBandTop:.225,blurBandBottom:.225,blurEdgeHold:0,blurCurve:.5,blurMinPx:.01,blurSlowPx:32,blurMidPx:64,blurFastPx:128,blurMaxPx:256,blurSpread:1.6,blurGrain:1,edgeFxOnScroll:!0,edgeFxMinSpeed:20,edgeFxMidSpeed:1e3,edgeFxFastSpeed:3e3,edgeFxMaxSpeed:6e3,edgeFxAttack:10,edgeFxRelease:2.5,bendEnabled:!0,bendInvert:!0,bendShape:"Sphere",bendStrength:60,bendMaxPx:300,bendFocal:1e3,bendProfile:2,bendAttack:8,bendRelease:4,honeyEnabled:!0,honeyPinch:1,honeyTaper:4.9,honeyThinning:1,honeyBreakPx:6,honeyBlend:.5,honeySmear:0,honeyLag:.08,honeyLagFollow:6,chromaEnabled:!0,chromaSlowStrength:9,chromaMidStrength:18,chromaFastStrength:27,chromaMaxStrength:36,chromaCurve:4,chromaRadial:!1,glassEnabled:!1,glassBandTop:300,glassBandBottom:300,glassRefractPx:27,glassSqueeze:.12,glassRipplePx:0,glassRippleFreq:0,glassSheen:.25}),de=(t,e,a)=>{const i=Math.min(Math.floor(e),t.length-2),o=e-i,s=t[i],n=t[i+1];return a&&s>0&&n>0?s*Math.pow(n/s,o):s+(n-s)*o},ct=(t,e)=>{const a=[e.edgeFxMinSpeed,e.edgeFxMidSpeed,e.edgeFxFastSpeed,e.edgeFxMaxSpeed];if(t<=a[0])return 0;for(let i=0;i<3;i++)if(t<a[i+1])return i+(t-a[i])/Math.max(a[i+1]-a[i],1);return 3},Pa={uniforms:{tDiffuse:{value:null},uResolution:{value:new A(1,1)},uStrength:{value:0},uChromaCurve:{value:1},uRadial:{value:0},uAxis:{value:new A(0,1)},...we()},vertexShader:Me,fragmentShader:`
uniform sampler2D tDiffuse;
uniform vec2 uResolution;
uniform float uStrength;
uniform float uChromaCurve;
uniform float uRadial;
uniform vec2 uAxis;
varying vec2 vUv;
${Ce}
vec2 mirrorUv(vec2 uv) {
return 1.0 - abs(1.0 - abs(uv));
}
vec4 edgeChroma() {
vec4 base = texture2D(tDiffuse, vUv);
float amount = uStrength * pow(bandT(vUv), uChromaCurve) * uIntensity;
if (amount < 0.01) return base;
vec2 fromCenter = vUv - 0.5;
vec2 axial = uAxis * (dot(fromCenter, uAxis) >= 0.0 ? 1.0 : -1.0);
vec2 radial = normalize(fromCenter * uResolution + 1e-5);
vec2 shift = normalize(mix(axial, radial, uRadial) + 1e-5) * amount / uResolution;
vec4 r = texture2D(tDiffuse, mirrorUv(vUv + shift));
vec4 b = texture2D(tDiffuse, mirrorUv(vUv - shift));
return vec4(r.r, base.g, b.b, max(base.a, max(r.a, b.a)));
}
void main() {
gl_FragColor = edgeChroma();
${dt}
}
`},fe=(t,e,a,i)=>{t.uIntensity.value=e,a.top!==void 0&&(t.uBandTop.value=a.top),a.bottom!==void 0&&(t.uBandBottom.value=a.bottom),a.left!==void 0&&(t.uBandLeft.value=a.left),a.right!==void 0&&(t.uBandRight.value=a.right),t.uEdgeHold.value=i.blurEdgeHold,t.uCurve.value=i.blurCurve};function Ta({blurH:t,blurV:e,chroma:a},{edgeFx:i,edgeTier:o,dpr:s,bands:n,size:d},l){const c=(d?d.width:window.innerWidth)*s,x=(d?d.height:window.innerHeight)*s,C=i*i*(3-2*i),p=C>.001;for(const R of[t,e]){const _=R.uniforms;R.enabled=l.blurEnabled&&p,_.uResolution.value.set(c,x),_.uMinBlur.value=l.blurMinPx*s,_.uMaxBlur.value=de([l.blurSlowPx,l.blurMidPx,l.blurFastPx,l.blurMaxPx],o,!0)*s,_.uSpread.value=l.blurSpread,_.uGrain.value=l.blurGrain,fe(_,C,n,l)}const m=a.uniforms,b=de([l.chromaSlowStrength,l.chromaMidStrength,l.chromaFastStrength,l.chromaMaxStrength],o,!1);a.enabled=l.chromaEnabled&&b>0&&p,m.uResolution.value.set(c,x),m.uStrength.value=b*s,m.uChromaCurve.value=l.chromaCurve,m.uRadial.value=l.chromaRadial?1:0,fe(m,C,n,l)}function ht(t,e,a,i){const o=i.edgeFxOnScroll,s=!o||e>i.edgeFxMinSpeed?1:0,n=o?ct(e,i):1;t.edgeFx=ce(t.edgeFx,s,a,i),t.edgeTier=ce(t.edgeTier,n,a,i)}const ce=(t,e,a,i)=>{const o=e>t?i.edgeFxAttack:i.edgeFxRelease,s=t+(e-t)*(1-Math.exp(-o*a));return Math.abs(e-s)<.001?e:s};function Ra(t,e,a,i,o){const s={edgeFx:t,edgeTier:e};return ht(s,a,i,o),s}const Ea={top:0,bottom:0,left:.5,right:.5},he={chromaRadial:!0},Ba=new Proxy(ft,{get:(t,e)=>e in he?he[e]:t[e]});var vt="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Pe="uniform float uBend;uniform vec2 uBendHalfSize;uniform vec2 uBendAxis;uniform float uBendProfile;uniform float uBendFocal;",Te="vec4 mvPosition=modelViewMatrix*vec4(transformed,1.0);vec4 bendClip=projectionMatrix*mvPosition;vec2 n=bendClip.xy/bendClip.w;float r2=clamp(dot(n*n,uBendAxis),0.0,1.0);float depth=uBend*(1.0-pow(r2,uBendProfile*0.5));depth=max(depth,-0.9*uBendFocal);mvPosition.xy*=uBendFocal/(uBendFocal+depth);gl_Position=projectionMatrix*mvPosition;";const mt=32,ve={Sphere:[1,1],Vertical:[1,0],Horizontal:[0,1]},pt=()=>({uBend:{value:0},uBendAxis:{value:new A(1,1)},uBendProfile:{value:2},uBendFocal:{value:1e3}}),gt=pt(),xt="gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",me=/gl_Position\s*=\s*projectionMatrix\s*\*\s*modelViewMatrix\s*\*\s*vec4\s*\(\s*position\s*,\s*1\.0\s*\)\s*;/,Aa=t=>e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${Pe}`).replace("#include <project_vertex>",Te)},Fa=(t,e,a,i,o)=>{let s=0;o.bendEnabled&&(s=Math.min(a*o.bendStrength/1e3,o.bendMaxPx)*(o.bendInvert?1:-1));const n=Math.abs(s)>Math.abs(e)?o.bendAttack:o.bendRelease;return e+=(s-e)*(1-Math.exp(-n*i)),Math.abs(s-e)<.01&&(e=s),t.uBend.value=e,t.uBendProfile.value=o.bendProfile,t.uBendFocal.value=o.bendFocal,t.uBendAxis.value.fromArray(ve[o.bendShape]||ve.Sphere),e},bt=t=>{if(!me.test(t))throw new Error("withBend: no plain gl_Position line to replace");return`${Pe}
${t.replace(me,()=>`vec3 transformed = position;
${Te}
`)}`},Da=new Ye(1,1,mt,4),ka=()=>new Q({uniforms:{...gt,uTexA:{value:null},uTexB:{value:null},uHeightA:{value:1},uHeightB:{value:1},uHeight:{value:1},uPinch:{value:.35},uPinchPos:{value:.5},uTaper:{value:1.7},uBlend:{value:.5},uSmear:{value:0},uOpacityA:{value:1},uOpacityB:{value:1}},vertexShader:bt(`
varying vec2 vUv;
void main() {
vUv = uv;
${xt}
}
`),fragmentShader:`
uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform float uHeightA;
uniform float uHeightB;
uniform float uHeight;
uniform float uPinch;
uniform float uPinchPos;
uniform float uTaper;
uniform float uBlend;
uniform float uSmear;
uniform float uOpacityA;
uniform float uOpacityB;
varying vec2 vUv;
vec4 sRGBToLinear(in vec4 value) {
return vec4(mix(pow(value.rgb * 0.9478672986 + vec3(0.0521327014), vec3(2.4)), value.rgb * 0.0773993808, vec3(lessThanEqual(value.rgb, vec3(0.04045)))), value.a);
}
void main() {
float s = vUv.x;
float pp = clamp(uPinchPos, 0.05, 0.95);
float h = s < pp ? 0.5 * s / pp : 0.5 + 0.5 * (s - pp) / (1.0 - pp);
float bell = sin(3.14159265 * h);
float taper = pow(1.0 - bell, uTaper);
float endHalf = mix(uHeightA, uHeightB, s) * 0.5;
float midHalf = min(uHeightA, uHeightB) * 0.5 * uPinch;
float halfH = mix(midHalf, endHalf, taper);
float y = (vUv.y - 0.5) * uHeight;
float d = abs(y) - halfH;
float aa = max(fwidth(d), 1e-6);
float alpha = (1.0 - smoothstep(-aa, aa, d)) * mix(uOpacityA, uOpacityB, s);
if (alpha <= 0.001) discard;
float vA = clamp(y / uHeightA + 0.5, 0.002, 0.998);
float vB = clamp(y / uHeightB + 0.5, 0.002, 0.998);
vec4 colA = sRGBToLinear(texture2D(uTexA, vec2(clamp(0.998 - uSmear * s, 0.002, 0.998), vA)));
vec4 colB = sRGBToLinear(texture2D(uTexB, vec2(clamp(0.002 + uSmear * (1.0 - s), 0.002, 0.998), vB)));
float halfBlend = max(uBlend, 0.01) * 0.5;
vec4 col = mix(colA, colB, smoothstep(pp - halfBlend, pp + halfBlend, s));
gl_FragColor = vec4(col.rgb, alpha * col.a);
}
`,transparent:!0,depthTest:!1,depthWrite:!1});var _t="uniform sampler2D tDiffuse;uniform float uIntensity;uniform vec2 uResolution;uniform float uGridSize;uniform float uPixelSizeRatio;uniform float uGrayscaleOnly;uniform float uInvertColor;varying vec2 vUv;bool getValue(float brightness,vec2 pos){if(brightness>16.0/17.0)return false;if(brightness<1.0/17.0)return true;vec2 pixel=floor(mod(pos.xy/uGridSize,4.0));int x=int(pixel.x);int y=int(pixel.y);if(x==0){if(y==0)return brightness<16.0/17.0;if(y==1)return brightness<5.0/17.0;if(y==2)return brightness<13.0/17.0;return brightness<1.0/17.0;}else if(x==1){if(y==0)return brightness<8.0/17.0;if(y==1)return brightness<12.0/17.0;if(y==2)return brightness<4.0/17.0;return brightness<9.0/17.0;}else if(x==2){if(y==0)return brightness<14.0/17.0;if(y==1)return brightness<2.0/17.0;if(y==2)return brightness<15.0/17.0;return brightness<3.0/17.0;}else{if(y==0)return brightness<6.0/17.0;if(y==1)return brightness<10.0/17.0;if(y==2)return brightness<7.0/17.0;return brightness<11.0/17.0;}}void main(){vec2 fragCoord=vUv*uResolution;if(uIntensity<=0.0){gl_FragColor=texture2D(tDiffuse,vUv);return;}float pixelSize=uGridSize*uPixelSizeRatio;vec2 pixelatedUV=floor(fragCoord/pixelSize)*pixelSize/uResolution;vec3 baseColor=texture2D(tDiffuse,pixelatedUV).rgb;vec4 originalColor=texture2D(tDiffuse,vUv);float luminance=dot(baseColor,vec3(1.0,1.0,1.0));if(uGrayscaleOnly>0.0){baseColor=vec3(luminance/3.0);}bool dithered=getValue(luminance,fragCoord);vec3 ditherColor=dithered ? vec3(0.0): baseColor;vec2 currentPixel=floor(fragCoord/pixelSize);vec2 originalPixel=floor(vUv*uResolution/pixelSize);baseColor=(currentPixel==originalPixel)? ditherColor : baseColor;if(uInvertColor>0.0){baseColor=1.0-baseColor;}vec3 finalColor=mix(originalColor.rgb,baseColor,uIntensity);gl_FragColor=vec4(finalColor,originalColor.a);}";const yt=768,St=(t=window.innerWidth)=>t<=yt;function Ct(t){return t&&(t.muted=!0,t.defaultMuted=!0,t.setAttribute("muted",""),t.setAttribute("playsinline",""),t.setAttribute("webkit-playsinline",""),t)}const q=new Set,Re=["pointerdown","touchstart","keydown"];let K=!1;const Ee=()=>{q.forEach(t=>t())},wt=()=>{K||(K=!0,Re.forEach(t=>window.addEventListener(t,Ee,{capture:!0,passive:!0})))},Mt=()=>{!K||q.size||(K=!1,Re.forEach(t=>window.removeEventListener(t,Ee,{capture:!0})))};function Pt(t){return q.add(t),wt(),()=>{q.delete(t),Mt()}}function pe(t){if(!t)return()=>{};Ct(t);let e=()=>{};const a=()=>t.play()?.catch(()=>{}),i=t.play();return i?.catch&&i.catch(()=>{e=Pt(()=>{if(!t.paused){e();return}a()})}),()=>e()}const ge={webm:"",mov:""},Tt=["16px DotGothic16","16px DM Mono"],Rt={class:"absolute top-0 left-0 w-full z-50 navbar"},Et={class:"flex justify-between items-center relative"},Bt={class:"flex items-center gap-12 lg:gap-50 relative z-10"},At=["src"],Ft=["src"],Dt={class:"flex items-center gap-12 lg:gap-50 relative z-10"},H="[UNTAMED HIM]",xe="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>",kt={__name:"Navbar",props:{is404:{type:Boolean,default:!1}},setup(t,{expose:e}){const a=t,i=ge.webm,o=ge.mov,{play:s,toggleSound:n,isSoundOn:d}=se(),l=T(null),c=T(null);let x=0,C=()=>{},p=-1;const m=T(!1);let b=!1;const R=()=>{x=requestAnimationFrame(R);const f=l.value,u=c.value;if(!f||!u||f.readyState<2||f.currentTime===p)return;p=f.currentTime;const v=window.devicePixelRatio||1,y=Math.round(f.clientWidth*v),S=Math.round(f.clientHeight*v);if(!y||!S)return;(u.width!==y||u.height!==S)&&(u.width=y,u.height=S);const w=u.getContext("2d",{willReadFrequently:!b});w.clearRect(0,0,y,S),w.drawImage(f,0,0,y,S),b||(b=!0,w.getImageData(1,1,1,1).data[3]>200&&(m.value=!0,cancelAnimationFrame(x))),a.is404&&!f.paused&&f.pause()},_=T(window.innerWidth),z=re(()=>St(_.value)),F=re(()=>z.value?"SOUND":`SOUND [${d.value?"ON":"OFF"}]`),$=()=>{_.value=window.innerWidth},Y=T(H);let E=0,V=0,D=null;const B=()=>{E++,E%3===0&&V++;const f=H.length-V%H.length,u=H.slice(f)+H.slice(0,f);let v="";for(let y=0;y<u.length;y++)v+=Math.random()<.45?u[y]:xe[Math.floor(Math.random()*xe.length)];Y.value=`[${v}]`};return be(()=>{C=pe(l.value),_e(()=>a.is404,f=>{l.value&&(f&&p!==-1?l.value.pause():pe(l.value))}),R(),D=setInterval(B,40),window.addEventListener("resize",$)}),ye(()=>{cancelAnimationFrame(x),C(),D&&clearInterval(D),window.removeEventListener("resize",$)}),e({videoRef:l}),(f,u)=>(I(),U("header",Rt,[r("div",Et,[r("div",Bt,[r("button",{onClick:u[0]||(u[0]=v=>{P(s)(),f.$emit("home")}),class:M(["nav-link logo-btn",{"disabled-link":t.is404}])},[O(L,{text:"[UNTAMED HIM]",scrambleSpeed:40,maxIterations:10,sequential:!0,revealDirection:"start",useOriginalCharsOnly:!1,class:M(["nav-link",{"disabled-link":t.is404}])},null,8,["class"])],2),r("button",{class:"nav-link",onClick:u[1]||(u[1]=v=>P(n)())},[O(L,{text:F.value,scrambleSpeed:40,maxIterations:10,sequential:!0,revealDirection:"start",useOriginalCharsOnly:!1,class:M(["nav-link",{"line-through-text":z.value&&!P(d)}])},null,8,["text","class"])])]),r("div",{class:M(["absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 video-toggle",{"opacity-50 pointer-events-none":t.is404}]),onClick:u[2]||(u[2]=v=>!t.is404&&f.$emit("video-click"))},[r("img",{src:"/-Untamedhim/logo/logo-white.png",alt:"UNTAMED HIM",class:"h-6 sm:h-7 md:h-8 w-auto object-contain select-none",style:"max-width:42vw;opacity:var(--logo-opacity,0.9)"})],2),r("div",Dt,[r("button",{class:M(["nav-link",{"disabled-link":t.is404}]),onClick:u[3]||(u[3]=v=>{P(s)(),f.$emit("shop")})},[O(L,{text:"SHOP",scrambleSpeed:40,maxIterations:10,sequential:!0,revealDirection:"start",useOriginalCharsOnly:!1,class:M(["nav-link",{"disabled-link":t.is404}])},null,8,["class"])],2),r("button",{class:M(["nav-link",{"disabled-link":t.is404}]),onClick:u[4]||(u[4]=v=>{P(s)(),f.$emit("explore")})},[O(L,{text:"PLAYGROUND",scrambleSpeed:40,maxIterations:10,sequential:!0,revealDirection:"start",useOriginalCharsOnly:!1,class:M(["nav-link",{"disabled-link":t.is404}])},null,8,["class"])],2)])])]))}},Ia=ie(kt,[["__scopeId","data-v-55728787"]]),It={class:"contact-inner"},Ot={class:"contact-grid"},Ut={class:"contact-row"},Lt={class:"row-value"},Nt={class:"contact-row"},Gt={class:"row-value manifesto"},Ht={class:"contact-row"},zt={class:"row-value"},$t={class:"contact-row"},Vt={class:"row-value"},Wt=["href"],Xt={class:"contact-row"},jt={class:"row-value"},Qt={class:"contact-row developers-row"},qt={class:"row-value developers-value"},Kt={class:"developers-list"},Yt={class:"developer-line"},Jt={class:"dev-name"},Zt={class:"dev-links"},ea=["href"],ta=["href"],aa={class:"developer-line"},ia={class:"dev-name"},sa={class:"dev-links"},oa=["href"],na=["href"],ra={__name:"Contact",props:{item:{type:Object,required:!0},visible:{type:Boolean,default:!1},type:{type:String,default:"Contact"}},emits:["close"],setup(t,{emit:e}){const{play:a}=se(),i=t,o=e,s=T(null),n=st();_e(()=>i.visible,l=>{s.value&&(G.killTweensOf(s.value),l?(n.acquire(),G.set(s.value,{autoAlpha:0,visibility:"visible",pointerEvents:"auto"}),G.to(s.value,{autoAlpha:1,duration:.6,ease:"expo.out"})):G.to(s.value,{autoAlpha:0,duration:.5,ease:"power2.inOut",onComplete:()=>{G.set(s.value,{visibility:"hidden",pointerEvents:"none"}),n.release()}}))});const d=l=>{l.key==="Escape"&&i.visible&&o("close")};return be(()=>window.addEventListener("keydown",d)),ye(()=>{window.removeEventListener("keydown",d),n.release()}),(l,c)=>(I(),tt(at,{to:"body"},[r("div",{ref_key:"overlayRef",ref:s,class:"contact-overlay",onClick:c[1]||(c[1]=le(x=>l.$emit("close"),["self"]))},[r("div",It,[r("div",Ot,[r("div",Ut,[c[2]||(c[2]=r("div",{class:"row-label"},"What",-1)),r("div",Lt,k(t.item.what),1)]),r("div",Nt,[c[3]||(c[3]=r("div",{class:"row-label"},"Manifesto",-1)),r("div",Gt,k(t.item.menifesto),1)]),r("div",Ht,[c[4]||(c[4]=r("div",{class:"row-label"},"Address",-1)),r("div",zt,k(t.item.address),1)]),r("div",$t,[c[5]||(c[5]=r("div",{class:"row-label"},"Email",-1)),r("div",Vt,[r("a",{href:`mailto:${t.item.email}`,class:"email-link"},k(t.item.email),9,Wt)])]),r("div",Xt,[c[6]||(c[6]=r("div",{class:"row-label"},"Sell With Us",-1)),r("div",jt,k(t.item.selling),1)]),r("div",Qt,[c[7]||(c[7]=r("div",{class:"row-label"},"Developers",-1)),r("div",qt,[r("div",Kt,[r("div",Yt,[r("span",Jt,k(t.item.dev.a.name),1),r("span",Zt,[t.item.dev.a.social&&t.item.dev.a.social.linkedin?(I(),U("a",{key:0,href:t.item.dev.a.social.linkedin,target:"_blank",rel:"noreferrer"}," Linkedin ",8,ea)):W("",!0),t.item.dev.a.social&&t.item.dev.a.social.x?(I(),U("a",{key:1,href:t.item.dev.a.social.x,target:"_blank",rel:"noreferrer"}," X ",8,ta)):W("",!0)])]),r("div",aa,[r("span",ia,k(t.item.dev.b.name),1),r("span",sa,[t.item.dev.b.social&&t.item.dev.b.social.linkedin?(I(),U("a",{key:0,href:t.item.dev.b.social.linkedin,target:"_blank",rel:"noreferrer"}," Linkedin ",8,oa)):W("",!0),t.item.dev.b.social&&t.item.dev.b.social.x?(I(),U("a",{key:1,href:t.item.dev.b.social.x,target:"_blank",rel:"noreferrer"}," X ",8,na)):W("",!0)])])])])])])]),r("div",{class:"close-btn",onClick:c[0]||(c[0]=le(x=>{P(a)(),l.$emit("close")},["stop"]))},[O(L,{text:"[CLOSE]"})])],512)]))}},la=ie(ra,[["__scopeId","data-v-01609542"]]),ua={class:"footer"},da={class:"footer-right"},fa={__name:"Footer",emits:["contact"],setup(t){const{play:e}=se(),a=T(!1),i=({name:s,linkedin:n,x:d})=>({name:s,social:{linkedin:n,x:d}}),o={what:"UNTAMED HIM is a modern fashion brand featuring real-time 3D and AR experiences.",menifesto:"Explore our collection in interactive 3D and augmented reality directly in your browser.",address:"UNTAMED HIM",email:J.email,selling:"Questions about a product or order? Reach out to us via email.",dev:{a:{name:"",social:{linkedin:"",x:""}},b:{name:"",social:{linkedin:"",x:""}}}};return(s,n)=>(I(),U("footer",ua,[n[2]||(n[2]=it('<div class="footer-left" data-v-6d88700b><div class="footer-bottom" data-v-6d88700b><span class="copyright" data-v-6d88700b><span class="text-red-500 text-xl" data-v-6d88700b>© </span> 2026 [UNTAMED HIM]</span></div></div><div class="footer-center" data-v-6d88700b><div class="agency-text" data-v-6d88700b> UNTAMED HIM — explore our collection in real-time 3D and augmented reality. </div></div>',2)),r("div",da,[r("button",{class:"contact-btn",onClick:n[0]||(n[0]=d=>{P(e)(),a.value=!0})},[O(L,{text:"CONTACT",scrambleSpeed:40,maxIterations:10,sequential:!0,revealDirection:"start",useOriginalCharsOnly:!1})])]),O(la,{visible:a.value,item:o,type:"Contact",onClose:n[1]||(n[1]=d=>a.value=!1)},null,8,["visible"])]))}},Oa=ie(fa,[["__scopeId","data-v-6d88700b"]]),h={intensity:0,gridSize:2,pixelSizeRatio:2,grayscale:0,invert:0,dpr:1},j=T(0),te=T(!1);function Ua(t,e=!1){const a=t.uResolution.value.x/Math.max(window.innerWidth,1);h.intensity=t.uIntensity.value,h.gridSize=t.uGridSize.value,h.pixelSizeRatio=t.uPixelSizeRatio.value,h.grayscale=t.uGrayscaleOnly.value,h.invert=t.uInvertColor.value,h.dpr=a,(Math.abs(j.value-h.intensity)>.001||h.intensity===0&&j.value!==0)&&(j.value=h.intensity),te.value!==e&&(te.value=e)}function La(){h.intensity=0,te.value=!1,j.value=0}const ca=t=>h.gridSize*t/Math.max(h.dpr,.01);function Na(){const t=new Se({uniforms:{tDiffuse:{value:null},uIntensity:{value:0},uResolution:{value:new A(1,1)},uGridSize:{value:2},uPixelSizeRatio:{value:2},uGrayscaleOnly:{value:0},uInvertColor:{value:0}},vertexShader:vt,fragmentShader:_t});return t.enabled=!1,t}function Ga(t,e,a,i){const o=t.uniforms;return o.uIntensity.value=h.intensity,o.uResolution.value.set(e,a),o.uGridSize.value=ca(i),o.uPixelSizeRatio.value=h.pixelSizeRatio,o.uGrayscaleOnly.value=h.grayscale,o.uInvertColor.value=h.invert,t.enabled=h.intensity>.001,h.intensity}const ha=[[16,5,13,1],[8,12,4,9],[14,2,15,3],[6,10,7,11]],va=t=>{const e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},ee=Array.from({length:256},(t,e)=>va(e));function Ha(t,e,a){const i=e.width,o=e.height,s=e.getContext("2d",{willReadFrequently:!0}),n=t.naturalWidth||t.videoWidth||t.width,d=t.naturalHeight||t.videoHeight||t.height;if(!i||!o||!n||!d)return;const l=Math.max(i/n,o/d),c=n*l,x=d*l;s.clearRect(0,0,i,o),s.drawImage(t,(i-c)/2,(o-x)/2,c,x);const C=s.getImageData(0,0,i,o),p=C.data,m=new Uint8ClampedArray(p),b=Math.max(a*h.pixelSizeRatio,1),R=Math.max(a,.001),_=h.grayscale>0,z=h.invert>0;for(let F=0;F<o;F++){const $=Math.min(Math.floor(Math.floor((F+.5)/b)*b),o-1),Y=Math.floor((F+.5)/R%4);for(let E=0;E<i;E++){const V=Math.min(Math.floor(Math.floor((E+.5)/b)*b),i-1),D=($*i+V)*4;let B=m[D],f=m[D+1],u=m[D+2];const v=ee[B]+ee[f]+ee[u];_&&(B=f=u=Math.round(Math.pow(v/3,.45454545454545453)*255));const y=Math.floor((E+.5)/R%4);let S;v>16/17?S=!1:v<1/17?S=!0:S=v<ha[y][Y]/17,S&&(B=f=u=0),z&&(B=255-B,f=255-f,u=255-u);const w=(F*i+E)*4;p[w]=B,p[w+1]=f,p[w+2]=u,p[w+3]=m[w+3]}}s.putImageData(C,0,0)}const ma=t=>new Promise(e=>setTimeout(e,t)),pa=(t,e=15e3)=>new Promise(a=>{if(!t||t.readyState>=2)return a();const i=()=>{clearTimeout(o),a()},o=setTimeout(i,e);t.addEventListener("loadeddata",i,{once:!0}),t.addEventListener("error",i,{once:!0})});function za(t,{timeout:e=4e3}={}){const a=document.fonts?Promise.all(Tt.map(i=>document.fonts.load(i).catch(()=>{}))):Promise.resolve();return Promise.race([Promise.all([a,pa(t,e)]),ma(e)])}async function $a(t,e=()=>{}){const a=[...new Set(t.filter(Boolean))];if(!a.length){e(1);return}let i=0;await Promise.all(a.map(o=>fetch(o).then(s=>s.ok?s.arrayBuffer():null).catch(()=>null).then(()=>e(++i/a.length))))}export{h as A,mt as B,te as C,j as D,ya as E,Me as F,Ca as G,Ha as H,ca as I,$a as J,Ba as K,gt as L,yt as M,Ia as N,dt as O,Da as P,ka as Q,Sa as R,Se as S,Ra as T,ve as U,Ea as V,N as W,oe as X,we as a,Ce as b,pa as c,Ma as d,La as e,_t as f,wa as g,Aa as h,St as i,ht as j,Fa as k,za as l,Ua as m,pt as n,Oa as o,Ct as p,Pe as q,Pt as r,ft as s,Pa as t,Na as u,vt as v,bt as w,ct as x,Ta as y,Ga as z};
