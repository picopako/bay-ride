import{a as e,c as t,i as n,l as r,n as i,o as a,r as o,s,t as c,u as l}from"./three-CEr4OGIf.js";import{$n as u,$r as d,A as f,Ar as p,Dr as m,Dt as h,Gt as g,Ha as _,Hn as v,Ht as y,Ja as b,L as x,La as S,Lt as C,N as w,Ni as ee,O as te,Pt as ne,Qa as re,Qi as ie,Qt as ae,Rn as oe,Rt as se,U as T,V as ce,Va as le,Wr as E,Yt as ue,Z as de,_r as fe,an as pe,ar as D,bt as me,ct as he,dn as ge,do as _e,ea as ve,fa as ye,ft as be,ia as xe,in as Se,io as Ce,ir as we,j as Te,jr as Ee,jt as De,kr as Oe,mt as ke,n as Ae,no as je,or as Me,pa as Ne,qt as Pe,ra as Fe,ro as O,rr as Ie,s as Le,sa as Re,sn as ze,ta as Be,to as Ve,tr as He,ua as Ue,vt as We,zi as Ge}from"./three-core-DtjtRha-.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var Ke=1e3,qe=.73,Je=.075,Ye=[`wrist`,`middle-finger-phalanx-proximal`,`index-finger-phalanx-proximal`,`pinky-finger-phalanx-proximal`,`middle-finger-tip`,`index-finger-tip`],Xe=e=>e&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z);function Ze(e,t,n){if(!t.hand||t.handedness!==`left`&&t.handedness!==`right`)return null;let r;try{r=Ye.map(r=>{let i=t.hand.get(r);return i?e.getJointPose?.(i,n)?.transform.position:null})}catch{return null}if(!r.every(Xe))return null;let[i,a,o,s,c,l]=r,u=o.x-s.x,d=o.y-s.y,f=o.z-s.z,p=a.x-i.x,m=a.y-i.y,h=a.z-i.z,g=Math.hypot(u,d,f),_=Math.hypot(p,m,h);if(g<.025||g>.16||_<.025||_>.19)return null;let v=d*h-f*m,y=f*p-u*h,b=u*m-d*p,x=Math.hypot(v,y,b);if(x<g*_*.45)return null;let S=y/x*(t.handedness===`left`?-1:1),C=(e,t)=>{let n=e.x-t.x,r=e.y-t.y,i=e.z-t.z;return(n*p+r*m+i*h)/_>=_*.37};return{normalY:S,openFingers:C(c,a)&&C(l,o),point:{x:(i.x+a.x)/2,y:(i.y+a.y)/2,z:(i.z+a.z)/2}}}function Qe(){let e=null,t=null,n=0,r=null,i=()=>{e=null,t=null,r=null,n=0};function a(i,a,o,s,c){let l=null,u=null,d=!1,f=c.position,p=c.matrix,m=-(p?.[8]??0),h=-(p?.[10]??1),g=Math.hypot(m,h);for(let t of s){let n=Ze(a,t,o);if(!n)continue;d=!0;let{point:i,normalY:s,openFingers:c}=n,p=i.x-f.x,_=i.z-f.z,v=i.y-f.y,y=g<.2||(p*m+_*h)/g>.1,b=c&&s>=qe&&v>=-.67&&v<=.24&&y&&Math.hypot(p,_)<1.05;t.handedness===r&&!b&&(r=null),t.handedness!==r&&b&&(!l||t===e)&&(l=t,u=i)}if(!l)return e=null,t=null,{tracked:d,progress:0,anchor:null,open:!1};(e!==l||!t||i<n||Math.hypot(u.x-t.x,u.y-t.y,u.z-t.z)>Je)&&(e=l,t=u,n=i);let _=Math.max(0,Math.min(1,(i-n)/Ke));return _===1?(r=l.handedness,e=null,t=null,{tracked:d,progress:_,anchor:u,open:!0}):{tracked:d,progress:_,anchor:u,open:!1}}return{reset:i,sample:a}}function $e(){let e=null,t=0,n=!1;return(r,i,a=!1)=>{(e!==r||i<t)&&(e=r,t=i,n=!1);let o=e==null?0:Math.min(1,(i-t)/1e3),s=e!=null&&!n&&(a||o===1);return s&&(n=!0),{progress:o,fire:s}}}function et(e,t){return Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)}function tt(e,t,n,r){let i=r=>{let i=t.hand.get(r);return i&&e.getJointPose(i,n)?.transform.position},a=i(`thumb-tip`),o=i(`index-finger-tip`),s=i(`index-finger-metacarpal`),c=i(`pinky-finger-metacarpal`),l=i(`wrist`),u=i(`middle-finger-phalanx-proximal`),d=l&&u?et(l,u):s&&c?et(s,c):0;return!!(a&&o&&d>.025&&et(a,o)/d<(r?.46:.28))}var nt=/^zh/i.test(navigator.language),rt=e=>e.split(`|`)[+!nt]||e.split(`|`)[0],it=Math.PI*2,at=e=>Math.abs(e)>.18?e:0;function ot(e,t,n,r,i){let[a,o,s]=i.colors,c=new e.Group,l=new e.PerspectiveCamera(60,1,.045,r.far);l.layers.mask=r.layers.mask,c.add(l),c.renderOrder=1e4;let u=()=>new e.Vector3,d=u(),f=u(),p=u(),m=u(),h=u(),g=new e.Quaternion,_=new e.Vector3(0,1,0),v=Qe(),y=$e(),b=$e(),x=new Map,S={active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:`head`,turn:0,begin:Ue,draw:We},C,w=!1,ee=0,te=!0,ne=!1,re=!1,ie=!1,ae=!1,oe=!1,se=-1,T=-1/0,ce,le,E,ue=null,de,fe=document.createElement(`button`);fe.type=`button`,fe.className=`pico-enter`;let pe=rt(`进入全空间|Enter VR`);fe.textContent=pe,fe.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${o};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${s};background:${a};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`,fe.title=rt(`掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s`),fe.setAttribute(`aria-label`,pe+` · `+fe.title),fe.onpointerdown=e=>e.stopPropagation(),fe.onclick=async e=>{if(e.stopPropagation(),w||C)return;w=!0,fe.textContent=rt(`连接中…|Connecting…`);let r;try{if(r=await navigator.xr.requestSession(`immersive-vr`,{optionalFeatures:[`hand-tracking`],requiredFeatures:t.backend?.isWebGPUBackend?[`webgpu`]:[]}),C=r,ce=t.xr.enabled,le=t.autoClear,C.addEventListener(`end`,he,{once:!0}),C.addEventListener(`visibilitychange`,me),C.addEventListener(`inputsourceschange`,D),C.addEventListener(`selectstart`,ge),t.xr.enabled=!0,t.xr.setReferenceSpaceType(`local`),t.xr.setFramebufferScaleFactor(i.resolution??.72),await t.xr.setSession(C),C!==r)return;E=t.xr.getReferenceSpace(),E.addEventListener?.(`reset`,me),te=!0,S.turn=0,ee=0,De=0,n.add(c),S.active=!0,fe.style.display=`none`,i.enter?.()}catch(e){console.warn(`PICO XR`,e),r&&await r.end().catch(()=>{}),fe.style.display=`block`,fe.textContent=rt(`重试全空间|Retry VR`)}finally{w=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported(`immersive-vr`).then(e=>{e&&document.body.append(fe)}).catch(()=>{});function D(){x.clear(),S.x=S.y=S.drive=S.steer=S.thrust=0,S.action=S.pressed=S.grip=!1,re=!0,S.primaryHeld=ne=ae=oe=ie=!1,ue=null,y(null,0),b(null,0),v.reset()}function me(){D(),te=!0,S.menu=!1,i.release?.()}function he(){C.removeEventListener(`visibilitychange`,me),C.removeEventListener(`inputsourceschange`,D),C.removeEventListener(`selectstart`,ge),E?.removeEventListener?.(`reset`,me),E=C=null,S.active=!1,me(),c.removeFromParent(),t.xr.enabled=ce,t.autoClear=le,fe.textContent=pe,fe.style.display=`block`,i.leave?.()}function ge(e){let t=e.inputSource;S.active&&E&&C.visibilityState===`visible`&&(t.hand||t.targetRayMode===`tracked-pointer`&&t.gamepad||(ue=e.frame.getPose(t.targetRaySpace,E)?.transform,ie=!0))}function _e(t,n,r){let i=new e.Mesh(t,new e.MeshBasicMaterial({color:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:e.DoubleSide}));return i.frustumCulled=!1,i.renderOrder=1e4+r,c.add(i),i}function ve(t,n,r,i,a){let o=document.createElement(`canvas`);o.width=t,o.height=n;let s=_e(new e.PlaneGeometry(r,i),16777215,a),c=new e.CanvasTexture(o);return c.colorSpace=e.SRGBColorSpace,c.generateMipmaps=!1,c.minFilter=e.LinearFilter,s.material.map=c,{m:s,c:o.getContext(`2d`),map:c}}function ye(e,t,n,r,i){e.add(t),t.position.set(n,r,i)}let be=new e.Group,xe=new e.Group;c.add(be,xe),be.renderOrder=xe.renderOrder=1e4;let Se=_e(new e.CylinderGeometry(.085,.097,.04,i.sides??8),a,1);Se.rotation.x=Math.PI/2,ye(be,Se,0,0,0);let Ce=_e(new e.TorusGeometry(.083,.004,6,48),o,2);ye(be,Ce,0,0,.024);let we=ve(256,256,.145,.145,3);ye(be,we.m,0,0,.027);let Te=ve(896,100,.7,.078,4);ye(be,Te.m,-.17,-.136,0);let Ee=Te.c;Ee.fillStyle=a,Ee.beginPath(),Ee.roundRect(3,3,890,94,47),Ee.fill(),Ee.strokeStyle=o,Ee.lineWidth=4,Ee.stroke(),Ee.fillStyle=s,Ee.font=`600 40px system-ui,sans-serif`,Ee.textAlign=`center`,Ee.fillText(rt(`掌心朝上或注视徽记 1 秒|Palm up or look at emblem for 1 s`),448,65,814),Te.map.needsUpdate=!0;let De=0,Oe=ve(1152,640,1.08,.6,1);ye(xe,Oe.m,0,0,0);let ke=ve(192,192,.058,.058,9),Ae=ve(192,192,.14,.14,10),je=ve(192,192,.068,.068,8);be.visible=xe.visible=ke.m.visible=Ae.m.visible=je.m.visible=!1;function Me(e,t){let n=e.c;n.translate(t/2,t/2),n.scale(t/100,t/100),n.lineJoin=n.lineCap=`round`,n.lineWidth=4,n.strokeStyle=s,n.shadowColor=o,n.shadowBlur=14,n.stroke(new Path2D(i.icon)),e.map.needsUpdate=!0}Me(we,256),Me(je,192);function Ne(e,t){let n=Math.round(t*60);if(e.last===n)return;e.last=n;let r=e.c;r.clearRect(0,0,192,192),r.beginPath(),r.arc(96,96,76,0,it),r.strokeStyle=a,r.lineWidth=18,r.stroke(),r.strokeStyle=s,r.lineWidth=5,r.stroke(),r.beginPath(),r.arc(96,96,76,-Math.PI/2,it*t-Math.PI/2),r.strokeStyle=o,r.lineWidth=14,r.stroke(),e===ke&&(r.beginPath(),r.arc(96,96,14,0,it),r.fillStyle=s,r.fill(),r.strokeStyle=a,r.lineWidth=5,r.stroke()),e.map.needsUpdate=!0}let Pe=[...i.actions,[`回正|Recenter`,()=>{S.turn=0,te=!0,Ve()}],[`收起|Close`,Ve],[`退出全空间|Exit VR`,()=>C?.end()]].map(([e,t],n)=>({text:rt(e),run:t,x:36+n%3*364,y:n<3?116:372,w:352,h:136})),Fe=``;function O(e){let t=e+S.source;if(Fe===t)return;Fe=t;let n=Oe.c;n.clearRect(0,0,1152,640);function r(e,t,r,i,a,o,s){n.beginPath(),n.roundRect(e,t,r,i,a),n.fillStyle=o,n.fill(),n.lineWidth=4,n.strokeStyle=s,n.stroke()}function c(e,t,r,i,a,o){n.fillStyle=a,n.font=`600 `+i+`px system-ui,sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,t,r,o)}r(6,6,1140,628,i.sides===4?12:58,a,o),c(rt(i.title),576,61,46,s,1e3);for(let[t,n]of Pe.entries())r(n.x,n.y,n.w,n.h,i.sides===4?8:36,t===e?o:a,t===e?s:o),c(n.text,n.x+n.w/2,n.y+n.h/2,41,t===e?a:s,320);let l={head:`头瞄|Head`,gaze:`注视|Gaze`,controller:`手柄|Controller`,select:`点选|Select`}[S.source];c(rt(l)+`  ·  `+rt(`停留 1 秒|Hold 1 s`),277,312,33,o,470),c(rt(`移出 1 秒收起|Look away 1 s to hide`),864,312,31,o,466),c(rt(i.hint),576,568,31,s,1050),Oe.map.needsUpdate=!0}let Ie=new e.Quaternion,Le=u(),Re=u();function ze(e,t){if(Ie.copy(e.quaternion).invert(),Le.copy(t.position).sub(e.position).applyQuaternion(Ie),Re.set(0,0,-1).applyQuaternion(t.orientation).applyQuaternion(Ie),Re.z>=-.001||Le.z<=0)return-2;if(p.copy(Le).addScaledVector(Re,-Le.z/Re.z),e===be)return p.lengthSq()<.013?6:-2;let n=(p.x/1.08+.5)*1152,r=(.5-p.y/.6)*640;return n<0||r<0||n>1152||r>640?-2:Pe.findIndex(e=>n>=e.x&&n<=e.x+e.w&&r>=e.y&&r<=e.y+e.h)}function Be(e,t,n,r,i){e.quaternion.copy(t.orientation),e.position.set(n,r,i).applyQuaternion(e.quaternion).add(d)}function Ve(){S.menu=!1,re=!0,y(null,0),b(null,0),se=-1}function He(e){Ve(),S.menu=!0,De=-1,Be(xe,e,0,0,-1.25),i.release?.()}function Ue(e,n=t.xr.getFrame()){if(!S.active||!n||!E)return!1;let r=n.getViewerPose(E)?.transform;if(!r||C.visibilityState!==`visible`)return me(),!1;d.copy(r.position),S.dt=ee?Math.min(.05,Math.max(0,(e-ee)/1e3)):0,(e-ee>250||ee>e)&&(D(),i.release?.()),ee=e,De||=e+6500,Te.m.visible=e<De,te&&=(m.copy(d),Be(be,r,.36,-.3,-1.22),!1);let a=v.sample(e,n,E,C.inputSources,r),o,s,c=!1,l=!1,u=!1,h=!1,g=!1,_=0,w=0,ce=0,le=S.menu?xe:be,fe=Array.from(C.inputSources).some(e=>!e.hand&&e.gamepad&&e.handedness===`left`);for(let e of C.inputSources)if(e.hand){let t=tt(n,e,E,x.get(e));x.set(e,t),e.handedness===`left`?l||=t:c||=t}else if(e.targetRayMode===`gaze`)o=n.getPose(e.targetRaySpace,E)?.transform;else if(e.targetRayMode===`tracked-pointer`){let t=n.getPose(e.targetRaySpace,E)?.transform,r=e.gamepad,i=r?.buttons,a=!!i?.[0]?.pressed;t&&ze(le,t)!==-2&&(!s||a)&&(s=t),h||=a,u||=!!(i?.[4]?.pressed||i?.[5]?.pressed),g||=!!i?.[1]?.pressed;let o=r?.axes;if(o?.length>=2){let t=at(o[o.length-2]),n=-at(o[o.length-1]);e.handedness===`right`&&fe?ce=t:(_=t,w=n)}}let pe=l||c||h||ie,he=pe&&!ne,ge=(l||h)&&!S.primaryHeld;S.primaryHeld=l||h,ne=pe,!pe&&!g&&!_&&!w&&(re=!1);let _e=u&&!ae;ae=u;let ve=o||r,ye=s&&(h||!o&&ze(le,ve)===-2),Se=ue||(ye?s:ve);S.source=ue?`select`:ye?`controller`:o?`gaze`:`head`;let Ee=ze(le,Se),Oe=Ee!==-2,Me=(he||ie)&&!re;ue=null,ie=!1;let Fe=y(Ee>=0&&(!ye||h)?S.source+Ee:null,e,Me);_e?S.menu?Ve():He(r):S.menu?b(ze(le,ve)!==-2||Me?null:`away`,e).fire?Ve():Ee>=0&&Fe.fire&&(T=e,Pe[Ee].run(),re=!0):(a.open||Fe.fire)&&He(r),ze(le,Se);let Ie=le===(S.menu?xe:be)&&Oe;if(se=Ie?Ee:-1,be.visible=!S.menu,xe.visible=S.menu,Ce.scale.setScalar(1+.05*Math.sin(e*.003)),we.m.position.z=.031+.006*Math.sin(e*.003),je.m.visible=S.menu,S.menu&&(O(se),Be(je.m,r,0,0,-1.16),je.m.rotateZ(.14*Math.sin(e*.004)),je.m.scale.setScalar(1+.1*Math.sin(e*.005)+(e-T<230?.2:0))),ke.m.visible=Ie||S.menu,ke.m.visible){let e=Ie?p.applyQuaternion(le.quaternion).add(le.position).distanceTo(Se.position):1.18;ke.m.position.set(0,0,-e+.05).applyQuaternion(Se.orientation).add(Se.position),ke.m.quaternion.copy(r.orientation),Ne(ke,Ie?Fe.progress:0)}Ae.m.visible=!S.menu&&!!a.anchor,Ae.m.visible&&(Ae.m.position.copy(a.anchor),Ae.m.position.y+=.055,Ae.m.quaternion.copy(r.orientation),Ne(Ae,a.progress));let Le=!S.menu&&!re&&(!Oe||ye&&!h)&&!a.anchor&&!_e;Le&&Math.abs(ce)>.7&&!oe&&(S.turn-=Math.sign(ce)*Math.PI/6),oe=Math.abs(ce)>.42,f.set(0,0,-1).applyQuaternion(ve.orientation),S.aim=Math.atan2(f.x,-f.z)-S.turn,S.aim=Math.atan2(Math.sin(S.aim),Math.cos(S.aim)),S.elevation=f.y,S.action=Le&&(l||h||S.source===`select`),S.pressed=Le&&(ge||S.source===`select`),S.grip=Le&&g,S.steer=Le?_:0,S.thrust=Le?c?.65:w:0;let Re=Math.cos(S.aim),Ue=Math.sin(S.aim);return S.x=S.steer*Re+S.thrust*Ue,S.y=S.thrust*Re-S.steer*Ue,S.drive=S.steer||(S.thrust?Math.sign(S.aim)*Math.min(1,Math.max(0,Math.abs(S.aim)-.09)*1.6):0),de=t.getRenderTarget(),t.xr.enabled=!1,i.input?.(S),!0}function We(){if(!S.active)return;r.getWorldDirection(h);let e=Math.atan2(-h.x,-h.z)+S.turn;if(g.setFromAxisAngle(_,e),c.quaternion.copy(g),c.position.copy(r.position).sub(p.copy(m).applyQuaternion(g)),c.updateMatrixWorld(!0),t.getRenderTarget()!==de&&t.setRenderTarget(de),t.xr.enabled=!0,t.autoClear=!0,!t.reversedDepthBuffer||!t.backend?.isWebGLBackend){t.render(n,l);return}let i=t.xr,a=i.cameraAutoUpdate;i.updateCamera(l);for(let e of i.getCamera().cameras){let{near:t,far:n,projectionMatrix:r}=e;r.elements[10]=t/(n-t),r.elements[14]=t*n/(n-t),e.projectionMatrixInverse.copy(r).invert()}i.cameraAutoUpdate=!1;try{t.render(n,l)}finally{i.cameraAutoUpdate=a}}return S}var st=new URLSearchParams(typeof location>`u`?``:location.search),ct=st.get(`mobile`),lt=ct===`1`||ct!==`0`&&null,ut=e=>typeof matchMedia==`function`&&matchMedia(e).matches,dt=navigator.userAgent,ft=/iPhone|iPad|iPod/.test(dt)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1,pt=/Android/.test(dt),mt=ft||pt||/Mobile|Silk|Kindle/.test(dt)||ut(`(pointer: coarse)`)&&ut(`(hover: none)`),ht={forced:lt,phone:lt??mt,touch:lt??ut(`(pointer: coarse)`),ios:ft,android:pt},gt={dpr:1.5,res:[1,.75,1],budget:[14.5,12,18,13],singlePass:!1,msaa:4,shadow:2048,charShadow:1024,paint:.85,bloom:.5,refl:[.5,2,4],flora:`high`,seaMesh:1,shadowEvery:1,treeCards:1,dune:1,treeMass:1,fineLines:!1,softWake:!1,seaLite:!1,alphaCut:!1,horAspect:0,shadowSpread:1,inkFoliage:!0,wireR:.012,reflTrees:1},_t={dpr:1,res:[.9,.8,1],budget:[26,18,38,22],singlePass:!0,msaa:0,shadow:1024,charShadow:512,paint:.85,bloom:.25,refl:[.35,2,0],flora:`xlow`,seaMesh:2,shadowEvery:4,treeCards:.35,dune:.5,treeMass:0,fineLines:!0,softWake:!0,seaLite:!0,alphaCut:!0,horAspect:1.6,shadowSpread:1.75,inkFoliage:!1,wireR:.028,reflTrees:0};function vt(e){let t=st.get(`tier`);if(!t)return e;let n={...e};for(let e of t.split(`,`)){let[t,r]=e.split(`:`);if(!(t in n)||r===void 0)continue;let i=n[t];n[t]=Array.isArray(i)?r.split(`/`).map(Number):typeof i==`number`?Number(r):typeof i==`boolean`?r===`1`||r===`true`:r}return n}var yt=/PicoBrowser|Quest|OculusBrowser/i.test(dt)&&lt===null,bt={..._t,dpr:1,seaMesh:3,treeCards:.22,dune:.32,shadow:768,charShadow:256,shadowEvery:6,refl:[.24,4,0]},k=vt(yt?bt:ht.phone?_t:gt);function xt(e){let t=!!(e.getExtension(`EXT_color_buffer_float`)||e.getExtension(`EXT_color_buffer_half_float`)),n=!1;if(t&&st.get(`nofloat`)!==`1`){let t=e.createTexture(),r=e.createFramebuffer(),i=e.getParameter(e.FRAMEBUFFER_BINDING),a=e.getParameter(e.TEXTURE_BINDING_2D);e.bindTexture(e.TEXTURE_2D,t),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),n=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,i),e.bindTexture(e.TEXTURE_2D,a),e.deleteFramebuffer(r),e.deleteTexture(t)}let r=t=>{try{let n=e.getInternalformatParameter(e.RENDERBUFFER,t,e.SAMPLES);return n&&n.length?Math.max(...n):0}catch{return 0}};return{halfFloat:n,samplesHalf:n?r(e.RGBA16F):0,samples8:r(e.RGBA8),maxTexture:e.getParameter(e.MAX_TEXTURE_SIZE)}}var St=[];function Ct(e){ht.touch?e():St.push(e)}if(ht.touch)document.documentElement.classList.add(`touch`);else if(lt===null&&(navigator.maxTouchPoints>0||`ontouchstart`in window)){let e=t=>{if(t.pointerType===`touch`){removeEventListener(`pointerdown`,e,!0),ht.touch=!0,document.documentElement.classList.add(`touch`);for(let e of St.splice(0))e()}};addEventListener(`pointerdown`,e,!0)}var wt=`
html.phone, html.phone body { position: fixed; inset: 0; width: 100%; height: 100%; overflow: hidden;
  overscroll-behavior: none; touch-action: none; -webkit-user-select: none; user-select: none;
  -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; -webkit-text-size-adjust: 100%; }
html.phone canvas { touch-action: none; }
html.phone #loader .bar { margin-bottom: calc(9dvh + env(safe-area-inset-bottom)); }
html.phone #loader .start, html.phone #loader .note { bottom: calc(9dvh + 12px + env(safe-area-inset-bottom)); }
html.phone #loader .title { top: 14dvh; }
html.phone #loader .title h1 { font-size: clamp(40px, 8.4vw, 118px); }
html.phone #loader .title p { font-size: clamp(10px, 1.6vw, 17px); }
html.phone #loader .note { font-size: clamp(10px, 1.5vw, 15px); padding: 0 calc(16px + env(safe-area-inset-left)) 0 calc(16px + env(safe-area-inset-right)); }
`;if(ht.phone){document.documentElement.classList.add(`phone`);let e=document.createElement(`style`);e.textContent=wt,document.head.append(e);let t=e=>e.preventDefault();for(let e of[`gesturestart`,`gesturechange`,`gestureend`])document.addEventListener(e,t,{passive:!1});document.addEventListener(`touchmove`,t,{passive:!1}),document.addEventListener(`dblclick`,t,{passive:!1}),document.addEventListener(`contextmenu`,t),document.addEventListener(`selectstart`,t)}function Tt(){let e=document.querySelector(`#loader .start`);e&&(e.textContent=`tap to start`,e.style.textShadow=`0 1px 3px rgba(40, 26, 18, 0.6), 0 0 14px rgba(40, 26, 18, 0.5)`);let t=document.querySelector(`#loader .title`);if(t){t.style.top=`3vh`,t.style.left=`60%`,t.style.right=`env(safe-area-inset-right)`;let e=t.querySelector(`h1`);e&&(e.style.fontSize=`clamp(36px, 7vw, 96px)`)}}function Et(e){let t=n=>{n.pointerType!==`mouse`&&e()&&(removeEventListener(`touchend`,t,!0),removeEventListener(`pointerup`,t,!0))};addEventListener(`touchend`,t,{capture:!0,passive:!0}),addEventListener(`pointerup`,t,{capture:!0,passive:!0})}function Dt(){if(!ht.android||ht.forced!==null||kt)return;let e=document.documentElement;e.requestFullscreen&&!document.fullscreenElement&&e.requestFullscreen({navigationUI:`hide`}).then(()=>screen.orientation.lock?.(`landscape`)).catch(()=>{})}function Ot(e){let t=innerWidth,n=innerHeight,r=0,i=0,a=()=>{clearTimeout(r),i=0;let a=()=>{let o=innerWidth,s=innerHeight;(o!==t||s!==n)&&(t=o,n=s,e(t,n)),++i<4&&(r=window.setTimeout(a,i===1?120:250))};r=window.setTimeout(a,60)};addEventListener(`resize`,a),addEventListener(`orientationchange`,a),visualViewport?.addEventListener(`resize`,a),document.addEventListener(`fullscreenchange`,a)}var kt=(()=>{try{return window.self!==window.top}catch{return!0}})();function At(){return ht.phone&&innerHeight>innerWidth*(kt?1.2:1.05)}var jt=(e,t,n)=>new T(e,t,n),Mt={uSkySun:{value:new O(-.55,.42,.72).normalize()},uSunGlow:{value:jt(1,.8,.5)},uSunGlowAmt:{value:new je(.16,.3)},uHaze:{value:jt(.86,.84,.72)},uHazeAmt:{value:.45},uHorizGlow:{value:jt(1,.6,.4)},uHorizGlowK:{value:new je(0,6)},uCloudTop:{value:jt(1,.955,.871)},uCloudMid:{value:jt(.791,.799,.863)},uCloudLow:{value:jt(.392,.423,.597)},uCloudRim:{value:jt(1,.96,.86)},uCloudK:{value:new O(.5,0,0)},uCloudUnder:{value:jt(1,.6,.4)},uWisp:{value:jt(.95,.96,.98)},uSunDisk:{value:jt(0,0,0)},uStars:{value:0},uNight:{value:0},uWorldTint:{value:jt(1,1,1)},uFarTint:{value:jt(1,1,1)},uFarHaze:{value:0},uGlint:{value:0},uGlintDir:{value:new O(-.55,.42,.72).normalize()},uGlintCol:{value:jt(1,.95,.85)},uMoonDir:{value:new O(.3,.5,-.8).normalize()},uMoonCol:{value:jt(0,0,0)},uWaterShallow:{value:jt(.2,.62,.58)},uWaterDeep:{value:jt(.02,.12,.3)},uWaterRefl:{value:jt(1,1,1)},uBeam:{value:0},uLampPos:{value:new O(-197,16,-22)},uBeamDir:{value:new je(1,0)},uWispAmt:{value:.5},uKeyHue:{value:0},uCloudLight:{value:new O(-.55,.42,.72).normalize()},uGlintShape:{value:new je(.12,.2)}},Nt=`
uniform vec3 uSkySun;
uniform vec3 uSunGlow;
uniform vec2 uSunGlowAmt;
uniform vec3 uHaze;
uniform float uHazeAmt;
uniform vec3 uHorizGlow;
uniform vec2 uHorizGlowK;
uniform vec3 uCloudTop;
uniform vec3 uCloudMid;
uniform vec3 uCloudLow;
uniform vec3 uCloudRim;
uniform vec3 uCloudK;
uniform vec3 uCloudUnder;
uniform vec3 uWisp;
uniform vec3 uSunDisk;
uniform float uStars;
uniform float uNight;
uniform vec3 uWorldTint;
uniform vec3 uFarTint;
uniform float uFarHaze;
uniform float uGlint;
uniform vec3 uGlintDir;
uniform vec3 uGlintCol;
uniform vec3 uMoonDir;
uniform vec3 uMoonCol;
uniform vec3 uWaterShallow;
uniform vec3 uWaterDeep;
uniform vec3 uWaterRefl;
uniform float uBeam;
uniform vec3 uLampPos;
uniform vec2 uBeamDir;
uniform float uWispAmt; uniform float uKeyHue;
uniform vec3 uCloudLight;
uniform vec2 uGlintShape;
// Emission added after lighting (not tinted by uWorldTint), set by lamp/window/lantern surfaces.
vec3 gEmit = vec3(0.0);
`,Pt={uGradeMul:{value:jt(1,1,1)},uSat:{value:1.05}},Ft=e=>new T(e),A={uTime:{value:0},uSunDir:{value:new O(-.55,.42,.72).normalize()},uSunColor:{value:Ft(`#fff1dc`)},uShadowTint:{value:Ft(`#8a90b0`)},uSkyZenith:{value:Ft(`#0f6f7d`)},uSkyMid:{value:Ft(`#2fa3c0`)},uSkyHorizon:{value:Ft(`#bfe3e6`)},uFogColor:{value:Ft(`#c6ddd8`)},uFogDensity:{value:95e-5},uRimColor:{value:Ft(`#fff1d0`)},uWindDir:{value:new je(.8,-.6).normalize()},uShadowMap:{value:null},uShadowMat:{value:new we},uShadowOn:{value:0},uShadowTexel:{value:new je(1/2048,1/2048)},uShadowRange:{value:300},uShadowCenter:{value:new O},uShadowHalf:{value:55},uCharShadowMap:{value:null},uCharShadowMat:{value:new we},uCharShadowOn:{value:0},uCharShadowTexel:{value:1/1024},uCharShadowDir:{value:new O(0,1,0)},uNoFringe:{value:0},uLeafTex:{value:null},uSignTex:{value:null},uDither:{value:0},uPush:{value:new Ce(0,0,.8,0)},uRiderWind:{value:new Ce(0,0,0,0)},uPierLamps:{value:[new Ce,new Ce,new Ce]},...Mt},It=`
bool badF3(vec3 c){ uvec3 e = floatBitsToUint(c) & uvec3(0x7f800000u); return any(equal(e, uvec3(0x7f800000u))); }
bool badF1(float c){ return (floatBitsToUint(c) & 0x7f800000u) == 0x7f800000u; }
vec3 safe3(vec3 c){ return badF3(c) ? vec3(0.0) : clamp(c, 0.0, 64.0); }
float safe1(float a){ return badF1(a) ? 0.0 : clamp(a, 0.0, 1.0); }
`,Lt=`
${It}
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uShadowTint;
uniform vec3 uSkyZenith;
uniform vec3 uSkyMid;
uniform vec3 uSkyHorizon;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uRimColor;
uniform vec2 uWindDir;
uniform float uNoFringe;
uniform sampler2D uLeafTex;
uniform sampler2D uSignTex;
uniform float uDither;
uniform vec4 uPush;
uniform sampler2D uShadowMap;
uniform mat4 uShadowMat;
uniform float uShadowOn;
uniform vec2 uShadowTexel;
uniform float uShadowRange;
uniform vec3 uShadowCenter;
uniform float uShadowHalf;
uniform sampler2D uCharShadowMap;
uniform mat4 uCharShadowMat;
uniform float uCharShadowOn;
uniform float uCharShadowTexel;
uniform vec3 uCharShadowDir;
${Nt}

float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3){ p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
float vnoise3(vec3 p){
  vec3 i = floor(p), f = fract(p); vec3 u = f * f * (3.0 - 2.0 * f);
  float a = mix(mix(hash13(i), hash13(i + vec3(1,0,0)), u.x), mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), u.x), u.y);
  float b = mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), u.x), mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), u.x), u.y);
  return mix(a, b, u.z);
}
float fbm2(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }

vec3 skyColor(vec3 dir){
  float h = clamp(dir.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyMid, smoothstep(0.0, 0.2, h));
  col = mix(col, uSkyZenith, smoothstep(0.14, 0.7, h));
  float sd = max(dot(dir, uSkySun), 0.0);
  col += uSunGlow * (pow(sd, 5.0) * uSunGlowAmt.x + pow(sd, 48.0) * uSunGlowAmt.y);
  if (uHorizGlowK.x > 0.0) {
    // Low sun: the horizon glows warm toward it (sunset band), fading around the sky.
    float az = dot(normalize(dir.xz + 1e-5), normalize(uSkySun.xz + 1e-5)) * 0.5 + 0.5;
    col = mix(col, uHorizGlow, clamp(exp(-h * uHorizGlowK.y) * az * az * uHorizGlowK.x, 0.0, 1.0));
  }
  // Aerial haze: a tight band on the horizon plus a broad lightening that still reaches above
  // the hills, the same in every direction.
  col = mix(col, uHaze, (exp(-h * 26.0) * 0.7 + exp(-h * 5.0) * 0.45) * uHazeAmt);
  return col;
}

vec3 applyFog(vec3 col, vec3 wpos){
  col = col * uWorldTint + gEmit;
  vec3 d = wpos - cameraPosition;
  float dist = length(d);
  vec3 dir = d / max(dist, 0.001);
  // Haze thins with height (scale ~90 m above the sea): a view from high up looks through less of it.
  float y0 = max(cameraPosition.y + 3.0, 0.0), y1 = max(wpos.y + 3.0, 0.0);
  float dy = (y0 - y1) / 90.0;
  float hk = abs(dy) < 1e-3 ? exp(-y0 / 90.0) : (exp(-y1 / 90.0) - exp(-y0 / 90.0)) / dy;
  float f = 1.0 - exp(-max(dist - 70.0, 0.0) * uFogDensity * hk);
  vec3 fc = mix(uFogColor, skyColor(normalize(vec3(dir.x, 0.03, dir.z))), 0.45);
  fc *= vec3(1.03, 1.0, 0.95);
  return mix(col, fc, f * 0.9);
}

// Metres per pixel along the surface's longest screen-space axis (set at the top of main, outside
// any branch). At a grazing angle this is many times the distance-based estimate, and fine detail
// has to go flat long before it shimmers.
float gFoot = 0.0;
// 1 while a pattern of freq cycles per metre is resolvable at this pixel, 0 when it would alias.
float footKeep(float freq){ return 1.0 - smoothstep(0.2, 0.5, gFoot * freq); }

// Directional brush strokes that stick to the surface (world space, planar by dominant normal).
// The stroke direction wanders through a gentle warp of world space. Turning the world position
// by a varying angle instead multiplies the stroke frequency by the distance from the origin:
// on the beach that drew a swirl of fine streaks no footprint filter could hold back.
float brush(vec3 wp, vec3 n){
  vec3 an = abs(n);
  bool horiz = an.y > max(an.x, an.z);
  vec2 p = horiz ? wp.xz : (an.x > an.z ? wp.zy : wp.xy);
  // Warp gain at most 1 (the value noise's steepest corner), typically ~0.4: no folds, and the
  // stroke frequency stays near its nominal value.
  vec2 w = vec2(vnoise(p * 0.12), vnoise(p * 0.12 + 7.3)) - 0.5;
  vec2 q = (horiz ? mat2(0.8, -0.6, 0.6, 0.8) : mat2(0.94, 0.34, -0.34, 0.94)) * p + w * 4.0;
  // Band-limited by pixel footprint: stroke octaves fade to their mean before they can alias.
  float fp = max(length(wp - cameraPosition) * 0.0011, gFoot) * 1.3;
  float k1 = 1.0 - smoothstep(0.25, 0.6, fp * 6.0), k2 = 1.0 - smoothstep(0.25, 0.6, fp * 13.0);
  return 0.5 + (vnoise(q * vec2(1.1, 6.0)) - 0.5) * 0.6 * k1 + (vnoise(q * vec2(2.3, 13.0)) - 0.5) * 0.4 * k2;
}

// Her shadow from her own tight map (soft 0..1, 1 = lit). Ortho, so no divide; the receiver is
// nudged 1.2 cm toward the light and the depth bias is ~2 cm, which keeps her skin free of acne.
float charShadow(vec3 wpos){
  if (uCharShadowOn < 0.5) return 1.0;
  vec3 s = (uCharShadowMat * vec4(wpos + uCharShadowDir * 0.012, 1.0)).xyz;
  if (s.x <= 0.0 || s.x >= 1.0 || s.y <= 0.0 || s.y >= 1.0 || s.z >= 1.0) return 1.0;
  vec2 tc = s.xy / uCharShadowTexel - 0.5;
  vec2 f = fract(tc);
  vec2 b0 = (floor(tc) + 0.5) * uCharShadowTexel;
  float z0 = s.z - 0.0005;
  float l00 = step(z0, textureLod(uCharShadowMap, b0, 0.0).r);
  float l10 = step(z0, textureLod(uCharShadowMap, b0 + vec2(uCharShadowTexel, 0.0), 0.0).r);
  float l01 = step(z0, textureLod(uCharShadowMap, b0 + vec2(0.0, uCharShadowTexel), 0.0).r);
  float l11 = step(z0, textureLod(uCharShadowMap, b0 + vec2(uCharShadowTexel), 0.0).r);
  return mix(mix(l00, l10, f.x), mix(l01, l11, f.x), f.y);
}

// Toon-thresholded shadow map: 1 = sunlit, 0 = in shadow. Her own shadow comes from charShadow
// (she isn't in the bay's map), taken with the same threshold.
bool gFastShadow = false;
// Painted wood (the skiff): shade stays a warm violet multiply of the paint, whites included.
float gWarmShade = 0.0;
// The pier lamps' light at this fragment, taken before the toon lighting: inside a pool the lamp
// outshines the moon, so the moon's hard cast shadows (rails, bollards) wash out there instead of
// printing as orange glyphs where only the lamp is left.
vec3 gLamp = vec3(0.0);
float shadowVis(vec3 wpos, vec3 N){
  float ch = smoothstep(0.35, 0.65, charShadow(wpos));
  if (uShadowOn < 0.5) return ch;
  vec2 rel = abs(wpos.xz - uShadowCenter.xz);
  float edge = smoothstep(uShadowHalf * 0.82, uShadowHalf * 0.98, max(rel.x, rel.y));
  if (edge >= 1.0) return ch;
  vec3 p = wpos + N * 0.05 + uSunDir * 0.04;
  vec4 sc = uShadowMat * vec4(p, 1.0);
  vec3 s = sc.xyz / sc.w;
  if (s.x <= 0.0 || s.x >= 1.0 || s.y <= 0.0 || s.y >= 1.0 || s.z >= 1.0) return ch;
  vec2 tc = s.xy / uShadowTexel - 0.5;
  vec2 f = fract(tc);
  vec2 b0 = (floor(tc) + 0.5) * uShadowTexel;
  if (gFastShadow) {
    // Foliage: one bilinear 2x2 tap is plenty under the leaf texture (and far cheaper on canopies).
    float l00 = step(s.z - 0.0008, textureLod(uShadowMap, b0, 0.0).r);
    float l10 = step(s.z - 0.0008, textureLod(uShadowMap, b0 + vec2(uShadowTexel.x, 0.0), 0.0).r);
    float l01 = step(s.z - 0.0008, textureLod(uShadowMap, b0 + vec2(0.0, uShadowTexel.y), 0.0).r);
    float l11 = step(s.z - 0.0008, textureLod(uShadowMap, b0 + uShadowTexel, 0.0).r);
    return min(mix(mix(mix(l00, l10, f.x), mix(l01, l11, f.x), f.y), 1.0, edge), ch);
  }
  // 3x3 bilinear PCF from a 4x4 texel footprint: smooth, stair-free edges.
  float L[16];
  float bz = 0.0, bn = 0.0;
  for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
    float d = textureLod(uShadowMap, b0 + vec2(float(i - 1), float(j - 1)) * uShadowTexel${k.shadowSpread===1?``:` * ${k.shadowSpread.toFixed(2)}`}, 0.0).r;
    float lit = step(s.z - 0.0008, d);
    L[j * 4 + i] = lit;
    bz += (1.0 - lit) * (s.z - d);
    bn += 1.0 - lit;
  }
  float vis = 0.0;
  for (int j = 0; j < 3; j++) for (int i = 0; i < 3; i++) {
    float a = mix(L[j * 4 + i], L[j * 4 + i + 1], f.x);
    float c = mix(L[(j + 1) * 4 + i], L[(j + 1) * 4 + i + 1], f.x);
    vis += mix(a, c, f.y);
  }
  vis /= 9.0;
  // Dappled sun flecks belong under tree canopies only; the open coast has none yet.
  // On the skiff a shadow cast from metres away (a buoy) has a wide, uneven penumbra instead of
  // a crisp stamped shape.
  float pen = gWarmShade * smoothstep(0.6, 4.0, bz / max(bn, 1.0) * uShadowRange);
  float vj = (vnoise(wpos.xz * 7.0 + wpos.y * 9.0) - 0.5) * 0.45 * pen;
  vis = smoothstep(0.35 - 0.3 * pen, 0.65 + 0.3 * pen, vis + vj);
  return min(mix(vis, 1.0, edge), ch);
}

// Three-step cel lighting (lit / shadow / dark shadow), painterly terminator, rim light.
// Set by the skin branch: one crisp cel step on the form, but cast shadows (hair) stay soft.
float gSoftCast = 0.0;
// Rider cloth: gentle form shade where the blouse turns away from the camera.
float gForm = 0.0;
// 1 on her (rider uber materials and the face): moonlit key and rim at night.
float gHer = 0.0;
// Her hair and clothes: her own thin parts shadowing each other read as patches, so soften it.
float gHairCast = 0.0;
float gHairLock = 0.0;
// Her painted shade colours (warm skin, cream shorts) are absolute by day. Under the moon they
// follow the scene's own shadow level (0.28 = noon's) with a cool moon cast, so her shaded side
// never glows above her lit side.
vec3 herShade(vec3 warm){
  float k = dot(uShadowTint, vec3(0.2126, 0.7152, 0.0722)) / 0.28;
  return mix(warm, mix(warm * k, uShadowTint, 0.5) * 1.5, uNight);
}
vec3 toonT(vec3 base, vec3 N, vec3 wpos, float jitter, float paint, float rimAmt, float soft, vec3 shTint){
  float br = brush(wpos, N);
  // Flat ground under a low sun sits inside the light ramp: stroke noise on the terminator would
  // draw its isolines there as swirling contours, so up-facing surfaces take only a little.
  float flatK = 1.0 - 0.75 * smoothstep(0.7, 0.95, N.y);
  // At night her key comes partly from the camera's side (a painted moonlight fill), so her face
  // and form keep a lit side and a shaded side whichever way the moon falls.
  vec3 Ld = uSunDir;
  if (gHer > 0.5 && uNight > 0.0) {
    vec3 Vk = normalize(cameraPosition - wpos);
    vec3 Vh = normalize(vec3(Vk.x, 0.0, Vk.z) + vec3(1e-4));
    // About 70 degrees off the view, on the moon's side: a lit cheek and a shaded one.
    vec3 sd = vec3(-Vh.z, 0.0, Vh.x);
    sd *= dot(sd, uSunDir) < 0.0 ? -1.0 : 1.0;
    vec3 kd = normalize(Vh * 0.3 + sd * 0.95 + vec3(0.0, 0.45, 0.0));
    Ld = normalize(mix(uSunDir, kd, 0.65 * uNight));
  }
  float t = dot(N, Ld) + (br - 0.5) * 0.32 * paint * flatK + jitter;
  float sv = shadowVis(wpos, N);
  sv = mix(sv, 1.0, 0.3 * uNight * gHer);
  sv = mix(sv, 1.0, clamp(dot(gLamp, vec3(0.6, 0.3, 0.1)) * 4.0, 0.0, 0.9));
  // Skin (the only very soft material): cast shadows from hair/cap fall softly, no hard seams.
  // Her hair too: thin overlapping locks shadowing each other read as crumpled patches.
  if (soft > 0.12 || gSoftCast > 0.5 || gHairCast > 0.5) sv = mix(sv, 1.0, 0.45);
  float lit = smoothstep(0.02 - soft, 0.06 + soft, t) * sv;
  float mid = smoothstep(-0.5 - soft, -0.44 + soft, t);
  float al = dot(base, vec3(0.2126, 0.7152, 0.0722));
  // Moonlight on her is lifted a touch so her face and form read at boat distance.
  vec3 cLit = base * uSunColor * (1.0 + 0.2 * uNight * gHer);
  // Her skin stays warm under the cool moon: the light's level, a little of its hue.
  if (gSoftCast > 0.5 && gHer > 0.5) {
    float ml = dot(uSunColor, vec3(0.2126, 0.7152, 0.0722)) * 1.5;
    cLit = mix(cLit, base * ml * vec3(1.12, 0.97, 0.92), 0.45 * uNight);
  }
  // Bright ground (sand, paving) takes a warm sun only partly: keep it under the sky's brightness
  // and let some cool sky ambient through, instead of a flat saturated slab at a low sun.
  float chroma0 = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));
  float bright = smoothstep(0.3, 0.6, al) * smoothstep(0.08, 0.2, chroma0);
  float sunL = dot(uSunColor, vec3(0.2126, 0.7152, 0.0722));
  vec3 calm = base * (mix(vec3(sunL), uSunColor, 0.35) * 0.74 + uSkyMid * 0.16);
  calm *= 0.88 + 0.2 * vnoise(wpos.xz * 0.07);
  cLit = mix(cLit, calm, bright);
  // High-albedo surfaces (blouse, plaster, socks) shade to a light, less saturated blue-grey so
  // they read as white-in-shade, never as holes or sky.
  float chroma = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));
  float whiteK = smoothstep(0.35, 0.75, al) * (1.0 - smoothstep(0.12, 0.3, chroma));
  vec3 cSh = base * mix(shTint, mix(vec3(0.37, 0.4, 0.52), shTint * 1.3, uNight), whiteK * (1.0 - gWarmShade));
  // Painted key at a low sun or under the moon: lit faces take the light's own hue with a raking
  // gradient, shade goes toward the cool shadow colour, so land changes colour, not just level.
  // Faces barely turned to the light go violet, faces turned to it take its warm hue.
  float kh = uKeyHue * (1.0 - gSoftCast) * (1.0 - bright * 0.8);
  vec3 keyCol = mix(shTint * (al * 1.8 + 0.07), uSunColor * (al * 1.9 + 0.05), smoothstep(0.04, 0.42, t));
  cLit = mix(cLit, keyCol, kh);
  cSh = mix(cSh, shTint * (al * 1.6 + 0.07), kh * 0.5 * (1.0 - gWarmShade));
  vec3 cDk = cSh * mix(vec3(0.7, 0.72, 0.84), vec3(0.76, 0.68, 0.7), gWarmShade);
  vec3 col = mix(cDk, cSh, max(mid, 1.0 - sv));
  col = mix(col, cLit, lit);
  col += base * uSkyMid * 0.1 * (N.y * 0.5 + 0.5);
  // Warm bounce light from the sunlit ground (the golden-hour warmth, without yellowing whites).
  col += base * vec3(0.07, 0.045, 0.02) * (0.5 - N.y * 0.5) * (1.0 - lit);
  vec3 V = normalize(cameraPosition - wpos);
  float fr = 1.0 - max(dot(N, V), 0.0);
  // Flat ground seen at a grazing angle is not a silhouette: no rim there.
  float rim = smoothstep(0.58, 0.72, fr) * rimAmt * (1.0 - 0.85 * smoothstep(0.75, 0.97, N.y));
  float sunSide = smoothstep(-0.3, 0.3, dot(N, Ld) + 0.2) * (0.3 + 0.7 * sv);
  col += uRimColor * base * rim * (0.2 + 0.8 * sunSide) * 0.8;
  // Skin turning away from the camera takes one soft cel shade (far cheek in 3/4, jaw edges).
  if (gSoftCast > 0.5) col = mix(col, cSh, smoothstep(0.46, 0.6, fr) * 0.75);
  if (gForm > 0.0) col = mix(col, cSh, smoothstep(0.42, 0.62, fr) * gForm);
  // Her moon rim: a soft cool edge on the moon side of her silhouette, over the form shade.
  // (Weak on her hair: its lock ends would outline as a bright sawtooth.)
  float moonRim = smoothstep(0.66, 0.86, fr) * smoothstep(-0.25, 0.35, dot(N, Ld)) * uNight * gHer;
  col += uRimColor * (base * 0.5 + 0.06) * moonRim * 0.75 * (1.0 - 0.7 * gHairLock);
  // At dusk and night she sits in the scene's light like everything round her, only a little above
  // it (any more and she reads self-lit, the brightest thing in the frame), and a soft cool rim
  // round her silhouette (whatever side the moon is on) separates her from the dark: a wide
  // fresnel band (~2-3 px past the ink at 8-10 m), cool against the warm lamp-lit boards.
  col *= 1.0 + 0.15 * uNight * gHer;
  float herRim = smoothstep(0.4, 0.8, fr);
  col += vec3(0.62, 0.76, 1.0) * (base * 0.3 + 0.02) * herRim * herRim * uNight * gHer * (1.0 - 0.6 * gHairLock);
  col *= 1.0 + (br - 0.5) * 0.14 * paint;
  // Under the moon whites stay a dim cool grey: the moonlight is far weaker than the sun, and
  // unchecked they read as lit from within against the dark water.
  col *= 1.0 - 0.4 * whiteK * uNight;
  return min(col, vec3(0.97));
}
vec3 toon(vec3 base, vec3 N, vec3 wpos, float jitter, float paint, float rimAmt, float soft){
  return toonT(base, N, wpos, jitter, paint, rimAmt, soft, uShadowTint);
}
`,Rt=`
layout(location = 0) out vec4 gColor;
layout(location = 1) out vec4 gNormal;
uniform float uId;
uniform float uMask;
// Coverage for alpha-cut cards: with MSAA + alphaToCoverage this becomes a per-sample mask, so
// blade and leaf edges resolve smoothly instead of crawling as the camera moves.
float gAlpha = 1.0;
// Without MSAA, alpha-to-coverage has a single sample and turns partial alpha fully opaque
// (near leaf cards). Then a screen-fixed 4x4 ordered dither stands in for it.
const float BAYER4[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
void writeOut(vec3 col, vec3 wN, float mask){
  if (uDither > 0.5 && gAlpha < 0.999) {
    ${k.alphaCut?`if (gAlpha < 0.5) discard;`:`ivec2 q = ivec2(gl_FragCoord.xy) & 3;
    if (gAlpha * 16.0 <= BAYER4[q.y * 4 + q.x] + 0.5) discard;`}
    gAlpha = 1.0;
  }
  vec3 vn = normalize((viewMatrix * vec4(wN, 0.0)).xyz);
  if (badF3(vn)) vn = vec3(0.0, 0.0, 1.0);
  gColor = vec4(safe3(col), gAlpha);
  gNormal = vec4(vn.xy * 0.5 + 0.5, uId / 32.0, mask);
}
`,zt=`
float leafShape(vec2 uv){
  vec2 q = uv - 0.5;
  if (dot(q, q) < 0.15 * 0.15) return 1.0;
  // Seven pointed leaves (vesica outlines) of uneven length radiating from a small core: the
  // card edge reads as a serrated leaf cluster even when a near canopy fills the screen.
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float ang = fi * 0.8976 + 0.3 + 0.25 * sin(fi * 2.7);
    vec2 dv = vec2(cos(ang), sin(ang));
    float L = 0.12 + 0.075 * fract(sin(fi * 12.9898) * 43758.5453);
    vec2 d = q - dv * (0.08 + L);
    float along = dot(d, dv), across = dot(d, vec2(-dv.y, dv.x));
    float k = 1.0 - along * along / (L * L);
    if (k > 0.0 && abs(across) < 0.062 * k) return 1.0;
  }
  return 0.0;
}
`,Bt=`
#include <skinning_pars_vertex>
void skinPN(inout vec3 p, inout vec3 n){
#ifdef USE_SKINNING
  mat4 bm = getBoneMatrix(skinIndex.x) * skinWeight.x + getBoneMatrix(skinIndex.y) * skinWeight.y
          + getBoneMatrix(skinIndex.z) * skinWeight.z + getBoneMatrix(skinIndex.w) * skinWeight.w;
  bm = bindMatrixInverse * bm * bindMatrix;
  p = (bm * vec4(p, 1.0)).xyz;
  n = mat3(bm) * n;
#endif
}
`,Vt=`
${Lt}
${Bt}
#ifdef RIDER

uniform vec4 uRiderWind;
vec3 flutter(vec3 wp, vec3 obj, float w){
  float s = uRiderWind.z;
  vec2 d = uRiderWind.xy;
  float ph = dot(obj, vec3(23.0, 31.0, 17.0));
  float sp = 6.0 + 1.1 * s;
  float rip = sin(uTime * sp - ph) * 0.6 + sin(uTime * sp * 1.73 - ph * 1.6 + 1.3) * 0.4;
  float k = w * (0.35 + 0.65 * uRiderWind.w);
  vec3 o = vec3(d.x, 0.0, d.y) * k * (0.004 * s + 0.0015 * s * rip);
  o.y += k * (0.0012 * s * rip + 0.0006 * s);
  return o;
}

#endif
in float aMat;
in float aWind;
out vec3 vWPos;
out vec3 vN;
out vec3 vCol;
out vec2 vUv;
out vec3 vObj;
flat out int vMat;

vec3 windOffset(vec3 wp, float w){
  // Coherent wind: every blade leans the same way, and gust bands travel downwind.
  vec2 d = uWindDir;
  float along = dot(wp.xz, d);
  float wave = sin(along * 0.22 - uTime * 2.1) * 0.5 + 0.5;
  wave = wave * wave;
  float flutter = sin(uTime * 3.3 + dot(wp.xz, vec2(1.7, 2.3))) * 0.12;
  float gust = vnoise(wp.xz * 0.03 - d * uTime * 0.35);
  float k = 0.22 + wave * 0.55 + gust * 0.35 + flutter;
  vec3 o = vec3(d.x, 0.0, d.y) * k * w * 0.34;
  o.y = -w * k * k * 0.08;
  return o;
}

void main(){
  vec3 pos = position;
  vec3 nrm = normal;
  skinPN(pos, nrm);
  mat4 m = modelMatrix;
#ifdef USE_INSTANCING
  m = modelMatrix * instanceMatrix;
#endif
  int mt = int(aMat + 0.5);
  vec3 ipos = m[3].xyz;
  float ph = hash12(floor(ipos.xz * 3.0)) * 6.2831;
  if (mt == 12) {
    float flap = sin(uTime * 16.0 + ph * 3.0) * 1.1;
    float ax = abs(pos.x);
    pos = vec3(sign(pos.x) * ax * cos(flap), pos.y + ax * sin(flap), pos.z);
  }
  vec4 wp = m * vec4(pos, 1.0);
  if (mt == 12) {
    float t = uTime * 0.8;
    wp.xyz += vec3(sin(t * 0.7 + ph) * 1.4 + sin(t * 1.9 + ph * 2.0) * 0.35,
                   sin(t * 1.3 + ph) * 0.3 + sin(t * 3.7 + ph) * 0.08,
                   cos(t * 0.5 + ph) * 1.4);
  }
  if (mt == 18) {
    // Drifting light motes / seed fluff in a box that wraps around the camera.
    vec3 base = ipos;
    base.xz += uWindDir * uTime * 0.6;
    base.y += sin(uTime * 0.4 + ph) * 0.6;
    vec3 rel = base - cameraPosition;
    rel.xz = mod(rel.xz + 18.0, 36.0) - 18.0;
    rel.y = mod(rel.y + 1.0, 7.0) - 1.0;
    vec3 c = cameraPosition + rel + vec3(0.0, 0.2, 0.0);
    // Camera-facing billboard; motes closer than ~5 m collapse (never big blobs on the lens).
    float near = smoothstep(4.0, 8.0, length(rel)) * (0.55 + 0.9 * hash12(ipos.xz * 7.1));
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    wp = vec4(c + (right * position.x + up * position.y) * near, 1.0);
  }
#ifdef RIDER
  if (aWind > 0.0) wp.xyz += flutter(wp.xyz, position, aWind);
#else
  if (aWind > 0.0) wp.xyz += windOffset(wp.xyz, aWind);
  if (aWind > 0.0 && uPush.w > 0.0) {
    vec2 pd = wp.xz - uPush.xy;
    float pl = length(pd);
    float pf = (1.0 - smoothstep(uPush.z * 0.35, uPush.z, pl)) * uPush.w;
    wp.xz += pd / max(pl, 1e-3) * pf * min(aWind, 1.0) * 0.45;
    wp.y -= pf * min(aWind, 1.0) * 0.12;
  }
#endif
  vWPos = wp.xyz;
  vN = normalize(mat3(m) * nrm);
  vCol = color;
#ifdef USE_INSTANCING_COLOR
  vCol *= instanceColor;
#endif
  vUv = uv;
  vObj = position;
  vMat = mt;
  gl_Position = projectionMatrix * viewMatrix * wp;
  if (mt == 21 && uNoFringe > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,Ht=`
// Compile-time material set: branches for ids the mesh never carries fold away (smaller program,
// fewer registers, better occupancy). Default: every branch.
#ifndef MT_MASK_V
#define MT_MASK_V 0xFFFFFFFFu
#endif
const uint MT_MASK = MT_MASK_V;
#define HAS(x) ((MT_MASK & (1u << uint(x))) != 0u)
${Lt}
${Rt}
${zt}
in vec3 vWPos;
in vec3 vN;
in vec3 vCol;
in vec2 vUv;
in vec3 vObj;
flat in int vMat;

// The pier's lamps after dusk: a soft warm pool of light round each one on the deck, the rails, the
// bollards and the moored skiff. Wrapped and eased so it reads as painted light rather than a hard
// spot, and it never blows out right under a lamp head; gone by 10 m.
uniform vec4 uPierLamps[3];
vec3 pierLampLight(vec3 p, vec3 N){
  float L = 0.0;
  for (int i = 0; i < 3; i++) {
    vec4 Lp = uPierLamps[i];
    vec3 d = Lp.xyz - p;
    float d2 = dot(d, d);
    if (Lp.w < 0.5 || d2 > 100.0) continue;
    float ndl = clamp((dot(N, d) * inversesqrt(max(d2, 1e-4)) + 0.35) / 1.35, 0.0, 1.0);
    L += ndl * (1.0 - smoothstep(16.0, 100.0, d2)) / (1.0 + d2 * 0.07);
  }
  // From sunset (uNight 0.3, when the lamp heads are already lit) a soft pool at 0.4 of full, full by dusk.
  return vec3(1.0, 0.62, 0.3) * L * 1.2 * (0.4 * smoothstep(0.2, 0.3, uNight) + 0.6 * smoothstep(0.3, 0.75, uNight));
}

vec2 cellular(vec2 p){
  vec2 i = floor(p), f = fract(p); float d = 8.0; vec2 best = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 o = vec2(hash12(i + g), hash12(i + g + 17.3));
    vec2 r = g + o - f; float dd = dot(r, r);
    if (dd < d) { d = dd; best = g; }
  }
  return vec2(sqrt(d), hash12(i + best + 41.7));
}

// Anti-aliased periodic line of half-width hw (cell units) on every integer of x. Once cells shrink
// below a few pixels it fades to its average coverage instead of crawling (moiré / shimmer).
float aaLine(float x, float hw){
  float w = fwidth(x);
  float d = abs(fract(x + 0.5) - 0.5);
  float l = 1.0 - smoothstep(hw - w, hw + w, d);
  return mix(l, 2.0 * hw, smoothstep(0.2, 0.5, w));
}
float aaStep(float e, float x){ float w = fwidth(x) * 0.7 + 1e-5; return smoothstep(e - w, e + w, x); }
// Fine-detail fade: 1 while the pattern of frequency x is resolvable, 0 when it would alias.
float aaKeep(float x){ return 1.0 - smoothstep(0.15, 0.45, fwidth(x)); }

void main(){
  gFoot = max(length(dFdx(vWPos)), length(dFdy(vWPos)));
  vec3 N = normalize(vN);
  // Her hair locks are thin double-sided tubes shaded on the hair-mass normal (out from the head,
  // tools/character hair.py), whichever side shows: flipping it per face lit them facet by facet.
  if (!gl_FrontFacing && vMat != 17 && vMat != 21 && vMat != 15) N = -N;
  vec3 base = vCol;
  float paint = 1.0, rim = 0.55, soft = 0.03, jit = 0.0, leafHi = 0.0;
  bool card = false;
  vec3 emis = vec3(0.0);
  float mask = uMask;
  int mt = vMat;
  // Terrain sand off the beach mesh (island shore, coves) takes the evening light like the beach.
  if (mt == 0 && abs(uId - 1.0) < 0.5) {
    float sk = smoothstep(0.4, 0.6, base.r) * smoothstep(0.15, 0.28, base.r - base.b);
    base *= mix(1.0, 0.62 - 0.27 * uStars, uNight * sk);
  }

  if ((HAS(20) && mt == 20)) {           // flower card: five rounded petals + a golden eye, alpha-cut
    vec2 d = vUv - 0.5;
    float r = length(d), th = atan(d.y, d.x);
    float petal = 0.3 + 0.16 * cos(th * 5.0);
    float edge = petal - r;
    float fa = clamp(edge / max(fwidth(edge), 1e-4) + 0.5, 0.0, 1.0);
    if (fa < 0.02) discard;
    gAlpha = fa;
    base = mix(vec3(0.95, 0.62, 0.08), base, smoothstep(0.08, 0.11, r)) * (0.85 + 0.3 * r / petal);
    N = normalize(mix(N, vec3(0.0, 1.0, 0.0), 0.5));
    mask = -1.0; paint = 0.3; rim = 0.3;
  }
  float leafTone = -1.0, leafVar = 0.5;
  if ((HAS(17) && mt == 17) || (HAS(21) && mt == 21)) { // leaf card: painted leaf cluster from the atlas (uv already in the atlas)
    vec4 lt = texture(uLeafTex, vUv);
    // Sharpen the mipmapped coverage to ~1 px, then hand it to alpha-to-coverage.
    float a = clamp((lt.a - 0.5) / max(fwidth(lt.a), 1e-3) + 0.5, 0.0, 1.0);
    if (a < 0.02) discard;
    gAlpha = a;
    leafTone = lt.r; leafVar = lt.g;
    mt = 1;
    mask = -1.0;
    card = true;
  }
  if ((HAS(1) && mt == 1)) {            // foliage: painted leaf clumps
    gFastShadow = true;
    vec3 an = abs(N);
    // Close to the camera the leaf cells get smaller and softer so they read as foliage, not facets.
    float nearK = 1.0 - smoothstep(5.0, 16.0, distance(vWPos, cameraPosition));
    vec2 p = (an.y > 0.55 ? vWPos.xz : (an.x > an.z ? vWPos.zy : vWPos.xy)) * mix(1.9, 4.2, nearK);
    // Second octave from cheap value noise (a second cellular lookup cost ~10% fps under canopies).
    float n2 = vnoise(p * 2.6 + 5.0);
    if (card) {
      // Cards already carry a leaf silhouette: value noise alone is enough (and cheap: they overlap).
      float n1 = vnoise(p * 1.1);
      jit = ((n1 - 0.5) * 0.8 + (n2 - 0.5) * 0.3) * mix(1.0, 0.6, nearK);
      leafHi = smoothstep(0.62, 0.9, n2) * 0.6;
    } else {
      vec2 c = cellular(p);
      jit = ((c.y - 0.5) * 0.7 + (n2 - 0.5) * 0.3 - smoothstep(0.5, 0.95, c.x) * 0.3) * mix(1.0, 0.6, nearK);
      leafHi = smoothstep(0.62, 0.9, n2) * (1.0 - smoothstep(0.3, 0.8, c.x));
      // Canopy surface painted with atlas leaves in two overlapping world-space layers (textureGrad
      // keeps the mip choice continuous across the fract() wrap: no seam lines).
      vec2 wp = (an.y > 0.55 ? vWPos.xz : (an.x > an.z ? vWPos.zy : vWPos.xy)) * 1.35;
      vec2 wq = mat2(0.8, -0.6, 0.6, 0.8) * wp * 1.6 + 3.7;
      vec2 cA = vec2(0.0, 0.5), cB = vec2(0.5, 0.0); // ovate + small-leaf cells
      vec4 la = textureGrad(uLeafTex, cA + fract(wp) * 0.5, dFdx(wp) * 0.5, dFdy(wp) * 0.5);
      vec4 lb = textureGrad(uLeafTex, cB + fract(wq) * 0.5, dFdx(wq) * 0.5, dFdy(wq) * 0.5);
      float ka = smoothstep(0.35, 0.65, la.a), kb = smoothstep(0.35, 0.65, lb.a);
      leafTone = mix(mix(0.1, lb.r * 0.85, kb), la.r, ka);
      leafVar = mix(lb.g, la.g, ka);
    }
    // Grey light probe: the canopy palette is applied to the toon light response below.
    base = vec3(0.25);
    // Low paint/jitter: thresholding smooth noise draws its isolines, which read as concentric
    // contour rings on a near bush. The painted leaves carry the texture instead.
    if (!card) jit *= 0.55;
    paint = card ? 0.25 : 0.4; rim = 0.5;
    // Cards brushing past the lens fade out through coverage instead of popping at the near plane.
    if (card) gAlpha *= smoothstep(0.25, 0.9, distance(vWPos, cameraPosition));
  } else if ((HAS(2) && mt == 2)) {     // dark stained vertical wall boards
    vec2 tg = normalize(vec2(-N.z, N.x) + 1e-4);
    float s = dot(vWPos.xz, tg);
    float bx = s / 0.21;
    float board = floor(bx);
    // Per-board tone, seams, fine vertical grain and the odd knot (all fade before they alias).
    float tone = 0.88 + 0.2 * hash12(vec2(board, 3.7));
    float grain = (vnoise(vec2(s * 55.0, vWPos.y * 1.6 + board * 7.0)) - 0.5) * 0.22 * aaKeep(s * 55.0);
    vec2 kp = vec2(fract(bx) - 0.5, fract(vWPos.y * 0.6 + hash12(vec2(board, 9.1))) - 0.5) * vec2(0.21, 1.66);
    float knot = (1.0 - smoothstep(0.012, 0.03, length(kp))) * step(0.7, hash12(vec2(board, floor(vWPos.y * 0.6))));
    base *= tone * (1.0 + grain) * (1.0 - 0.45 * aaLine(bx, 0.045)) * (1.0 - knot * 0.35 * aaKeep(bx * 8.0));
    // Weathering: darker and mossier toward the stone footing.
    base = mix(base, base * vec3(0.8, 0.9, 0.7), (1.0 - smoothstep(0.3, 1.0, vWPos.y)) * 0.6);
    paint = 0.5;
  } else if ((HAS(26) && mt == 26)) {    // pier deck: boards across x, sun-bleached, seams that never alias
    float bx = vWPos.x / 0.24;
    float board = floor(bx);
    float near = aaKeep(bx);
    float tone = 1.0 + (hash12(vec2(board, 5.3)) - 0.5) * 0.14 * near;
    float grain = (vnoise(vec2(vWPos.z * 1.4 + board * 7.0, vWPos.x * 40.0)) - 0.5) * 0.16 * aaKeep(vWPos.x * 40.0) * near;
    // A broad, soft bleaching drift along the pier (metres, not boards) keeps it from reading flat.
    float drift = (vnoise(vWPos.xz * vec2(0.08, 0.5)) - 0.5) * 0.08;
    base *= tone * (1.0 + grain + drift) * (1.0 - 0.38 * aaLine(bx, 0.04) * step(0.6, N.y));
    paint = 0.45;
  } else if ((HAS(3) && mt == 3)) {     // kawara roof tiles (uv in metres): ribs down the slope, course lines
    vec2 t = vec2(vUv.x / 0.25, vUv.y / 0.28);
    vec2 id = floor(t);
    float cu = fract(t.x);
    float rib = 0.5 + 0.5 * sin(cu * 6.2831);
    float var = 0.85 + 0.3 * hash12(id);
    base = mix(vec3(0.0144, 0.0185, 0.0203), vec3(0.0409, 0.0529, 0.0612), rib) * (vCol.r > 0.5 ? 1.0 : 0.9) * var;
    // Each course's lower lip: dark gap then a lit rounded edge, anti-aliased.
    float lip = aaLine(t.y, 0.06);
    float edge = aaLine(t.y - 0.1, 0.05);
    base *= (1.0 - 0.55 * lip) * (1.0 + 0.7 * edge * rib);
    // Lichen / weathering blooms, stronger toward the eaves (low uv.y is the gutter edge).
    float lich = smoothstep(0.62, 0.8, vnoise(vUv * 3.1 + 11.0)) * (1.0 - smoothstep(0.0, 2.2, vUv.y) * 0.6);
    base = mix(base, vec3(0.12, 0.13, 0.07), lich * 0.5);
    paint = 0.4; rim = 1.2;
  } else if ((HAS(4) && mt == 4)) {     // shoji: matte cream paper in a wooden lattice (daylight, no glow)
    float frame = max(aaLine(vUv.x * 5.0, 0.045), aaLine(vUv.y * 4.0, 0.04));
    frame = max(frame, 1.0 - aaStep(0.03, vUv.x) * aaStep(0.03, vUv.y) * (1.0 - aaStep(0.97, vUv.x)) * (1.0 - aaStep(0.97, vUv.y)));
    float fib = (vnoise(vUv * vec2(40.0, 90.0)) - 0.5) * 0.08 * aaKeep(vUv.y * 90.0);
    base = mix(vec3(0.8, 0.72, 0.53) * (1.0 + fib), vec3(0.08, 0.05, 0.03), frame);
    paint = 0.3;
    gEmit = vec3(1.0, 0.64, 0.32) * (1.0 - frame) * uNight * step(0.3, hash12(floor(vWPos.xz / 6.0))) * 0.9;
  } else if ((HAS(5) && mt == 5)) {     // glass: dark interior, sky sheen streak, faint warm depth
    float frame = max(aaLine(vUv.x * 3.0, 0.03), aaLine(vUv.y * 2.0, 0.025));
    frame = max(frame, 1.0 - aaStep(0.04, vUv.x) * (1.0 - aaStep(0.96, vUv.x)));
    // One broad soft sheen (a sharp repeating stripe shimmered as the camera moved).
    float streak = 1.0 - smoothstep(0.0, 0.35, abs(vUv.x * 0.8 + vUv.y * 0.6 - 0.75));
    vec3 glass = vec3(0.03, 0.045, 0.05) + uSkyMid * 0.16 * streak + vec3(0.12, 0.07, 0.03) * (1.0 - vUv.y) * 0.5;
    base = mix(glass, vec3(0.06, 0.04, 0.025), frame);
    paint = 0.2; rim = 0.0;
    gEmit = vec3(1.0, 0.6, 0.3) * (1.0 - frame) * uNight * step(0.45, hash12(floor(vWPos.xz / 6.0) + 3.1)) * 0.7;
  } else if ((HAS(6) && mt == 6)) {     // grass blades: soft up-facing normals, no ink
    N = normalize(mix(N, vec3(0.0, 1.0, 0.0), 0.7));
    // Cool dense grass: offset the warm sun so lit tips land near the authored #6f9a3e.
    base *= vec3(1.0, 1.22, 1.75);
    // Pale straw (marram, tussocks, bleached tips) takes the evening light like the sand it grows
    // in, or it is the lightest thing on the beach at dusk; the green salt grass keeps its value.
    float straw = smoothstep(0.75, 0.95, vCol.r / max(vCol.g, 1e-3));
    base *= mix(1.0, 0.62 - 0.27 * uStars, uNight * straw);
    // Wind-sway bands: tips brighten where the travelling gust wave (same as windOffset) leans them.
    float wv = sin(dot(vWPos.xz, uWindDir) * 0.22 - uTime * 2.1) * 0.5 + 0.5;
    base *= 1.0 + smoothstep(0.5, 1.0, wv) * clamp(vObj.y * 1.3 - 0.25, 0.0, 1.0) * 0.28;
    paint = 0.8; rim = 0.7; soft = 0.06;
    mask = -1.0;
  } else if ((HAS(7) && mt == 7)) {     // skin: a single clean cel step, soft cast shadows
    paint = 0.0; soft = 0.065; rim = 0.5; gSoftCast = 1.0;
  } else if ((HAS(22) && mt == 22)) {    // glasses acetate: flat, clean, no brush strokes
    paint = 0.0; soft = 0.02; rim = 0.0;
  } else if ((HAS(8) && mt == 8)) {     // cloth
    paint = 0.6; rim = 0.7;
    if (uId == 13.0) gForm = 0.45;
  } else if ((HAS(9) && mt == 9)) {     // bark / weathered wood
    base *= 0.85 + 0.25 * vnoise(vec2(atan(vObj.x, vObj.z) * 3.0, vWPos.y * 0.7) * 2.0);
    paint = 1.2;
  } else if ((HAS(10) && mt == 10)) {    // painted metal / signs
    paint = 0.3; rim = 0.5;
  } else if ((HAS(11) && mt == 11)) {    // ground: grass meadow paint
    float n = fbm2(vWPos.xz * 0.11);
    float fl = hash12(floor(vWPos.xz * 2.3));
    base *= 0.82 + 0.36 * n;
    base = mix(base, base * vec3(1.2, 1.2, 0.8), step(0.93, fl) * 0.5 * footKeep(2.3));
    paint = 1.6; rim = 0.0;
  } else if ((HAS(12) && mt == 12)) {    // butterfly (bright, unshaded)
    gColor = vec4(safe3(applyFog(base * 0.92, vWPos)), 1.0);
    gNormal = vec4(0.5, 0.5, uId / 32.0, -1.0);
    return;
  } else if ((HAS(13) && mt == 13)) {    // stone
    base *= 0.8 + 0.35 * mix(0.5, vnoise(vWPos.xz * 4.0 + vWPos.y * 3.0), footKeep(4.0));
    // Up-facing stone (lane treads, slipways, caps): worn paving, slabs in running bond with soft
    // dark joints, each its own tone, and broad mottling that still reads at play distance.
    float up = smoothstep(0.75, 0.9, N.y);
    if (up > 0.0) {
      vec2 pq = vWPos.xz * vec2(1.25, 1.7);
      pq.x += 0.5 * floor(pq.y);
      vec2 f = fract(pq);
      float j = min(min(f.x, 1.0 - f.x) / 1.25, min(f.y, 1.0 - f.y) / 1.7);
      float joint = (1.0 - smoothstep(0.01, 0.03, j)) * footKeep(1.7);
      float tone = mix(1.0, 0.88 + 0.2 * hash12(floor(pq)), footKeep(0.8));
      float mot = 0.84 + 0.2 * vnoise(vWPos.xz * 0.55) + 0.1 * vnoise(vWPos.xz * 1.9 + 7.0);
      base *= mix(1.0, tone * mot * (1.0 - 0.3 * joint), up);
    }
    // Pale paving takes the evening light like the sand, a little less; so does the ground's pale
    // masonry at any slope (the sea wall's face, slipway sides), or it outshines the beach at night.
    float wallK = (1.0 - step(0.5, abs(uId - 1.0))) * smoothstep(0.3, 0.38, dot(vCol, vec3(0.2126, 0.7152, 0.0722)));
    base *= mix(1.0, 0.75 - 0.15 * uStars, uNight * max(up, wallK));
    paint = 1.4;
  } else if ((HAS(23) && mt == 23) || (HAS(24) && mt == 24)) { // painted signage from the atlas; 24 = lit (vending, phone)
    vec4 sg = texture(uSignTex, vUv);
    if (sg.a < 0.5) discard;
    base = sg.rgb * vCol;
    paint = 0.12; rim = 0.3; soft = 0.05;
    if ((HAS(24) && mt == 24)) emis = base * 0.28;
    // Dusk: lit panels (vending, phone) glow; painted shop signs catch a little lamplight.
    gEmit = base * uNight * ((HAS(24) && mt == 24) ? 0.7 : 0.18);
  } else if ((HAS(25) && mt == 25)) {    // plaster: rain streaks under the eaves, grime toward the ground
    vec2 tg = normalize(vec2(-N.z, N.x) + 1e-4);
    float sx = dot(vWPos.xz, tg);
    float st = vnoise(vec2(sx * 7.0, vWPos.y * 0.35)) * vnoise(vec2(sx * 2.3 + 4.0, 1.0));
    base *= 1.0 - 0.16 * smoothstep(0.3, 0.6, st) * aaKeep(sx * 7.0);
    base *= mix(0.84, 1.0, smoothstep(0.2, 1.4, vObj.y));
    paint = 0.7;
  } else if ((HAS(14) && mt == 14)) {    // paper lantern (soft, never a lamp in daylight)
    emis = base * 0.18;
    // Albedo-driven: paper lanterns bloom, dark shop interiors stay a warm dim glow.
    gEmit = (base * 2.2 + vec3(0.26, 0.14, 0.05)) * uNight;
    paint = 0.3;
  } else if ((HAS(27) && mt == 27)) {    // woven straw (hat): rows of plait in object space, fading before they alias
    float r = length(vObj.xz);
    float row = r * 260.0 + vObj.y * 260.0;
    float plait = aaLine(row, 0.12);
    float twill = vnoise(vec2(atan(vObj.x, vObj.z) * 70.0, row * 0.5));
    float keep = aaKeep(row);
    base *= (1.0 - 0.22 * plait * keep) * (0.92 + 0.16 * mix(0.5, twill, keep));
    paint = 0.3; rim = 0.6;
  } else if ((HAS(28) && mt == 28)) {    // linen: soft slub weave and a faint stripe of crumple tone
    float keep = aaKeep(vObj.y * 420.0);
    float slub = vnoise(vec2(vObj.x * 90.0 + vObj.z * 90.0, vObj.y * 420.0));
    float crum = vnoise(vObj.xy * 30.0 + vObj.z * 20.0);
    base *= (0.95 + 0.08 * mix(0.5, slub, keep)) * (0.94 + 0.12 * crum);
    paint = 0.45; rim = 0.75;
#ifdef RIDER
    // Her shirt reads as clean painted linen: no crumple mottle, little paint break-up.
    base /= 0.94 + 0.09 * crum;
    paint = 0.15;
#endif
    gForm = 0.4;
  } else if ((HAS(15) && mt == 15)) {    // hair: strand highlights
    float s = vnoise(vec2(atan(vObj.x, vObj.z) * 9.0, vObj.y * 3.0));
    base *= 0.95 + 0.1 * s;
    // A mass normal turned away from the eye (the inner side of a lock) lies on the silhouette.
    vec3 Vh = normalize(cameraPosition - vWPos);
    float nv = dot(N, Vh);
    if (nv < 0.2) N = normalize(N + Vh * (0.2 - nv));
#ifdef RIDER
    gHairCast = 1.0; gHairLock = 1.0;
#endif
    // The night rim stays weak on hair: the lock ends would outline as a bright sawtooth.
    paint = 0.12; rim = mix(1.4, 0.5, uNight); soft = 0.02;
  } else if ((HAS(16) && mt == 16)) {    // yellow/black pole guard
    float st = aaStep(0.5, fract(vWPos.y * 2.2 + atan(vObj.x, vObj.z) * 0.16));
    base = mix(vec3(0.02, 0.02, 0.02), vec3(0.9, 0.62, 0.04), st);
    paint = 0.3;
  } else if ((HAS(18) && mt == 18)) {    // light mote
    vec2 d = vUv - 0.5;
    float a = 1.0 - smoothstep(0.2, 0.5, length(d));
    if (a < 0.5) discard;
    // Only float in the shade under canopies and eaves, low down: sunbeam dust, never sky specks.
    float shade = 1.0 - shadowVis(vec3(vWPos.x, 0.0, vWPos.z), vec3(0.0, 1.0, 0.0));
    if (shade < 0.5 || vWPos.y > 5.0) discard;
    // ~60% coverage (the Kuwahara pass melts the dither into a soft glow).
    if (hash12(floor(gl_FragCoord.xy)) > 0.6) discard;
    gColor = vec4(vec3(1.0, 0.9, 0.62) * 1.02 * uWorldTint, 1.0);
    gNormal = vec4(0.5, 0.5, uId / 32.0, -1.0);
    return;
  } else if ((HAS(31) && mt == 31)) {    // stone-lantern fire box: dark by day, a warm flame at dusk
    gEmit = vec3(1.0, 0.58, 0.24) * uNight * 2.2;
  } else if ((HAS(30) && mt == 30)) {    // lamp glass: dark, sky-tinted glass by day, lit warm from sunset
    paint = 0.3; rim = 0.5;
    vec3 lampCol = base;
    // By day the pale lamp colour in full sun read as a bright dot, flickering once it was smaller
    // than a pixel: the glass stays a dim grey-green with a little of its colour until the lamps come on.
    base = mix(vec3(0.07, 0.08, 0.075) + lampCol * 0.12 + uSkyMid * 0.05, lampCol, smoothstep(0.15, 0.35, uNight));
    gEmit = mix(lampCol, vec3(1.0, 0.93, 0.8), 0.35) * uNight * 1.3;
    // A lamp only a pixel or two across: a steady modest glow rather than a sparkle.
    gEmit *= mix(1.0, 0.4, smoothstep(0.03, 0.15, gFoot));
#ifndef RIDER
    // The pier lamps' heads burn well above a sign panel, so the bloom gives them a halo that reads
    // as a lit lamp from far along the pier.
    for (int i = 0; i < 3; i++) {
      vec3 dh = vWPos - uPierLamps[i].xyz;
      if (uPierLamps[i].w > 0.5 && dot(dh, dh) < 0.16) gEmit *= 2.6;
    }
#endif
  } else if ((HAS(19) && mt == 19)) {    // painted distant mountains: authored colour, soft top-lit gradient
    float h = clamp(vObj.y / 160.0, 0.0, 1.0);
    float f0 = gFoot; gFoot *= 0.05;
    vec3 c = base * (0.9 + 0.18 * h) * (0.94 + 0.12 * brush(vWPos * 0.05, N));
    gFoot = f0;
    vec3 V = normalize(vWPos - cameraPosition);
    c = mix(c * uFarTint, skyColor(normalize(vec3(V.x, 0.02, V.z))), 0.25 * (1.0 - h) + uFarHaze * (1.0 - 0.5 * h));
    // At night far land stays a silhouette darker than the sky behind it.
    c = mix(c, min(c, skyColor(normalize(vec3(V.x, 0.08, V.z))) * 0.72), uNight);
    gColor = vec4(safe3(c), 1.0);
    gNormal = vec4(0.5, 0.5, uId / 32.0, uMask);
    return;
  }
#ifndef RIDER
  if (uNight > 0.2) gLamp = pierLampLight(vWPos, N);
#endif

  // Skin shades warm (peach/rose) instead of the cool environment shadow.
  // Skin shades to a soft pink-lavender instead of the cool environment shadow.
  vec3 shT = (HAS(7) && mt == 7) ? vec3(0.9, 0.75, 0.7) : (HAS(15) && mt == 15) ? vec3(0.42, 0.4, 0.38) : uShadowTint;
  if ((HAS(7) && mt == 7)) jit += 0.34;
  if (abs(uId - 20.0) < 0.5) {
    gWarmShade = 1.0;
    float shL = dot(uShadowTint, vec3(0.2126, 0.7152, 0.0722));
    shT = mix(uShadowTint, vec3(1.0, 0.82, 0.9) * shL * 1.4, 0.7);
    // Under a warm low sun the paint's shade stays in the warm key: a rosy darkening of the
    // cream, not the cool sky shadow.
    shT = mix(shT, vec3(1.0, 0.78, 0.8) * shL * 1.5, 0.8 * smoothstep(0.08, 0.35, uSunColor.r - uSunColor.b) * (1.0 - uNight));
  }
#ifdef RIDER
  gHer = 1.0;
  if (mt == 7 || mt == 15) shT = herShade(shT);
  // Cream shorts shade toward tan (not the blue-grey of whites in shade); the coral camisole
  // toward a soft rose (the ribbon on the same id is teal and keeps the cool shade).
  if (uId == 23.0) { gWarmShade = 1.0; shT = herShade(vec3(0.7, 0.6, 0.5)); }
  if (uId == 22.0 && base.r > base.b * 1.4) { gWarmShade = 1.0; shT = herShade(vec3(0.78, 0.55, 0.55)); }
  // Her value range at play distance: the shades sit deeper (hue-kept) and the sage shirt's lit
  // side a little brighter, so her figure separates from sand and grass. The mint shirt shades
  // toward olive-sage, not the blue-grey of whites in shade, and its folds shadowing each other
  // stay soft, so no blue patches over the mint.
  if (uId == 13.0) { gWarmShade = 1.0; gHairCast = 1.0; shT = herShade(vec3(0.5, 0.6, 0.5)) / 1.1; base *= 1.1; }
  // The shorts' inseam (the two legs' inner walls meet flush, edge-on from front and back) draws
  // no ink: a few pixels either side of it are unmasked (bind-pose position, y up).
  if (uId == 23.0) mask *= smoothstep(0.008, 0.02, abs(vObj.x)) + step(0.805, vObj.y) + step(vObj.y, 0.6);
#endif
  vec3 col = toonT(base, N, vWPos, jit, paint, rim, soft, shT) + emis;
  if ((HAS(1) && mt == 1)) {
    // Canopy palette over the probe's light response: deep blue-green core (#1b3a2a), near-black
    // band on the far side (#10211d), sunlit clusters (#4f7d3a) only on the sun-facing upper shell.
    vec3 Lr = col * 4.0;
    float sunLit = smoothstep(0.35, 0.8, (Lr.r - uShadowTint.r) / max(uSunColor.r - uShadowTint.r, 0.05));
    float ndl = dot(N, uSunDir);
    vec3 cCore = vec3(0.0103, 0.0423, 0.0232);
    vec3 tintK = mix(vec3(1.0), clamp(vCol / cCore, 0.5, 1.8), 0.6);
    float v = 0.86 + jit * 0.3;
    vec3 core = cCore * tintK * v;
    vec3 band = vec3(0.0056, 0.0152, 0.0122) * tintK;
    vec3 sunC = vec3(0.078, 0.205, 0.042) * tintK * (1.02 + jit * 0.25);
    float farSide = max(smoothstep(-0.2, -0.55, ndl + jit * 0.35), smoothstep(-0.3, -0.8, N.y + jit * 0.25) * 0.2);
    float upper = smoothstep(0.05, 0.5, N.y + ndl * 0.3 + jit * 0.35);
    float clump = smoothstep(0.42, 0.62, vnoise(vWPos.xz * 0.55 + vWPos.y * 0.45) * 0.7 + (jit + 0.5) * 0.3);
    float litC = sunLit * upper * clump;
    vec3 c = mix(core, band, farSide);
    c += core * uSkyMid * 0.5 * max(N.y, 0.0) * (1.0 - litC);
    // Undersides seen from the road: clumpy variation + faint warm ground bounce, never a flat void.
    float under = smoothstep(-0.1, -0.7, N.y);
    c *= 1.0 + under * (clump * 0.6 - 0.1);
    c += vec3(0.012, 0.02, 0.008) * under * (0.5 + jit);
    c = mix(c, sunC, litC);
    c = mix(c, vec3(0.12, 0.25, 0.055), leafHi * litC * 0.45);
    if (leafTone >= 0.0) {
      // Painted leaves: 3-4 tones per leaf (dark core, shaded half, lit half, sunlit edge), with a
      // little hue drift per leaf. Shade + sun response stays from the canopy model above.
      c *= mix(0.5, 1.45, leafTone) * (0.9 + 0.22 * leafVar);
      c = mix(c, sunC * vec3(1.18, 1.12, 0.9), litC * smoothstep(0.62, 0.92, leafTone) * 0.55);
      c = mix(c, c * vec3(1.05, 1.1, 0.72), (leafVar - 0.5) * 0.35);
    }
    col = c;
  }
#ifndef RIDER
  // Lamplight is light, not paint: added after the night's world tint, so it stays warm. Not on her:
  // her painted face has its own shader and would stay cool under a lit body.
  gEmit += base * gLamp;
#endif
  col = applyFog(col, vWPos);
  writeOut(col, N, mask);
}
`,Ut=new Map;function Wt(e,t=1,n=0,r=0,i=!1){let a=`${e}|${t}|${n}|${r>>>0}|${+!!i}`,o=Ut.get(a);return o||(o=new Be({glslVersion:g,uniforms:{...A,uId:{value:e},uMask:{value:t}},vertexShader:Vt,fragmentShader:Ht,defines:{...r?{MT_MASK_V:`0x${(r>>>0).toString(16)}u`}:{},...i?{RIDER:1}:{}},vertexColors:!0,side:n,alphaToCoverage:!0}),o.userData.uber={id:e,mask:t,side:n,rider:i},Ut.set(a,o)),o}function Gt(e){let t=e.attributes.aMat;if(!t)return 4294967295;let n=0;for(let e=0;e<t.count;e++)n|=1<<Math.round(t.getX(e));return n>>>0}function Kt(e,t){let n=new Map;e.traverse(e=>{let r=e;if(!r.isMesh)return;let i=r.material;if(!i?.userData?.uber||i.defines?.MT_MASK_V)return;let a=n.get(i)??{bits:0,meshes:[]};a.bits|=Gt(r.geometry);for(let e of t?.(r)??[])a.bits|=Gt(e);a.meshes.push(r),n.set(i,a)});for(let[e,t]of n){let{id:n,mask:r,side:i,rider:a}=e.userData.uber;t.bits&2228224&&(t.bits|=2);let o=Wt(n,r,i,t.bits|1,a);for(let e of t.meshes)e.material=o}return n.size}function qt(){return new Be({glslVersion:g,side:2,uniforms:{uLeafTex:A.uLeafTex},vertexShader:`
      ${Bt}
      in float aMat;
      out vec2 vUv; flat out int vMat;
      void main(){
        mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = modelMatrix * instanceMatrix;
      #endif
        vec3 p = position, n = vec3(0.0, 1.0, 0.0);
        skinPN(p, n);
        vUv = uv; vMat = int(aMat + 0.5);
        gl_Position = projectionMatrix * viewMatrix * m * vec4(p, 1.0);
        if (vMat == 21) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // fringe cards: no shadow, clipped
      }`,fragmentShader:`
      uniform sampler2D uLeafTex;
      in vec2 vUv; flat in int vMat;
      layout(location = 0) out vec4 o;
      void main(){
        if (vMat == 17 && texture(uLeafTex, vUv).a < 0.5) discard;
        o = vec4(1.0);
      }`})}var Jt={uRefl:{value:null},uReflMat:{value:new we},uReflOn:{value:0},uReflY:{value:-.25}};function Yt(){return new Be({glslVersion:g,uniforms:{...A,uId:{value:1},uMask:{value:.3}},vertexShader:`
      out vec3 vWPos; out vec2 vUv;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz; vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${Lt}
      ${Rt}
      in vec3 vWPos; in vec2 vUv;
      vec2 cell(vec2 p){
        vec2 i = floor(p), f = fract(p); float d = 8.0, d2 = 8.0; float h = 0.0;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
          vec2 g = vec2(float(x), float(y));
          vec2 o = vec2(hash12(i + g), hash12(i + g + 17.3));
          float dd = length(g + o - f);
          if (dd < d) { d2 = d; d = dd; h = hash12(i + g + 41.7); } else if (dd < d2) d2 = dd;
        }
        return vec2(d2 - d, h);
      }
      void main(){
        gFoot = max(length(dFdx(vWPos)), length(dFdy(vWPos)));
        float u = vUv.x, v = vUv.y;
        float n = fbm2(vec2(u * 0.9, v * 0.3));
        float jag = (vnoise(vec2(v * 0.55, 3.0 + sign(u) * 9.0)) - 0.5) * 0.55 + (vnoise(vec2(v * 2.6, 7.0 + sign(u) * 5.0)) - 0.5) * 0.22;
        float au = abs(u) + jag;
        // Warm weathered asphalt.
        // Low-frequency warm/cool drift (#6c5e51 <-> #7a6a55) so the slab never reads as flat grey.
        float lf = fbm2(vec2(u * 0.18, v * 0.045) + 3.7);
        vec3 asph = mix(vec3(0.15, 0.114, 0.092), vec3(0.19, 0.145, 0.1), smoothstep(0.3, 0.7, lf));
        asph *= 0.9 + 0.2 * n;
        float sp = mix(0.5, vnoise(vec2(u, v) * 6.0), footKeep(6.0)) * 0.6 + mix(0.5, vnoise(vec2(u, v) * 17.0), footKeep(17.0)) * 0.4;
        asph *= 0.94 + 0.1 * sp;
        // Faint polished tyre tracks (slightly lighter, wavering).
        float tw = (vnoise(vec2(v * 0.08, 1.0)) - 0.5) * 0.3;
        float track = smoothstep(0.22, 0.0, abs(abs(u + tw) - 0.95)) * (0.6 + 0.4 * vnoise(vec2(u * 3.0, v * 0.5)));
        asph *= 1.0 + 0.09 * track;
        // Repair patches: soft-edged, subtle, irregular (no hard polygon facets).
        vec2 pc = cell(vec2(u * 0.7, v * 0.2) + vec2(vnoise(vec2(v * 0.3, u)) * 0.6, 0.0));
        float patchy = step(0.8, pc.y) * step(abs(u), 2.2) * smoothstep(0.02, 0.12, pc.x);
        asph *= mix(1.0, pc.y > 0.9 ? 0.9 : 1.06, patchy);
        float seam = (1.0 - smoothstep(0.0, 0.025, pc.x)) * step(0.8, pc.y) * step(abs(u), 2.2) * footKeep(8.0);
        asph *= 1.0 - seam * 0.18;
        // Darker worn/oily edges before the crumbling margin.
        asph *= 1.0 - 0.18 * smoothstep(1.5, 2.25, abs(u) + jag * 0.5);
        // Cracks: thin network, denser toward the crumbling edges.
        float cr = abs(vnoise(vec2(u * 2.4, v * 0.8) * 2.2) - 0.5);
        float edgeK = smoothstep(1.2, 2.3, abs(u));
        float crack = (1.0 - smoothstep(0.0, 0.01 + 0.01 * edgeK, cr)) * step(0.62 - 0.3 * edgeK, vnoise(vec2(u, v) * 0.35 + 4.0));
        asph *= 1.0 - crack * 0.35 * footKeep(14.0);
        // Faded, broken edge line remnant.
        float line = (1.0 - smoothstep(0.05, 0.08, abs(abs(u) - 2.05))) * step(0.45, vnoise(vec2(v * 0.25, sign(u) * 3.0)));
        line *= 0.16 * (0.4 + 0.6 * mix(0.5, vnoise(vec2(u * 20.0, v * 3.0)), footKeep(20.0))) * step(0.5, vnoise(vec2(v * 1.7, u)));
        asph = mix(asph, vec3(0.62, 0.6, 0.55), line);
        vec3 dirt = mix(vec3(0.24, 0.19, 0.11), vec3(0.33, 0.27, 0.17), vnoise(vec2(u, v) * 1.8));
        // Hill side: grass verge; sea side: the promenade paving (matches the terrain colours).
        vec3 grass = mix(vec3(0.078, 0.195, 0.033), vec3(0.159, 0.323, 0.048), fbm2(vWPos.xz * 0.11));
        vec3 paving = vec3(0.624, 0.558, 0.445) * (0.92 + 0.12 * n);
        vec3 base = asph;
        base = mix(base, u > 0.0 ? dirt : paving * 0.8, smoothstep(2.3, 2.45, au));
        base = mix(base, u > 0.0 ? grass : paving, smoothstep(2.6, 2.95, au + (n - 0.5) * 0.4));
        vec3 N = vec3(0.0, 1.0, 0.0);
        vec3 col = toon(base, N, vWPos, 0.0, 1.0, 0.0, 0.03);
        col = applyFog(col, vWPos);
        writeOut(col, N, uMask * smoothstep(2.6, 3.2, au));
      }`})}var Xt=`out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Zt=`
${It}
in vec2 vUv;
layout(location = 0) out vec4 o;
float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
`,Qt=`
${Zt}
uniform sampler2D tColor;
uniform vec2 uStep;  // one half-res texel in uv
uniform vec2 uS, uMaxF;
vec3 tap(vec2 d){ vec3 c = safe3(textureLod(tColor, min(vUv * uS + d * uStep, uMaxF), 0.0).rgb); return c / (1.0 + c); }
void main(){
  vec3 a = tap(vec2(-1.0, -1.0)), b = tap(vec2(0.0, -1.0)), c = tap(vec2(1.0, -1.0));
  vec3 d = tap(vec2(-1.0, 0.0)), f = tap(vec2(1.0, 0.0));
  vec3 g = tap(vec2(-1.0, 1.0)), h = tap(vec2(0.0, 1.0)), i = tap(vec2(1.0, 1.0));
  vec3 sx = (c + 2.0 * f + i - a - 2.0 * d - g) * 0.25;
  vec3 sy = (g + 2.0 * h + i - a - 2.0 * b - c) * 0.25;
  o = vec4(dot(sx, sx), dot(sx, sy), dot(sy, sy), 1.0);
}
`,$t=`
${Zt}
uniform sampler2D tTensor;
uniform vec2 uStep;
uniform vec2 uS, uMaxH;
void main(){
  // 3x3 bilinear taps 1.5 texels apart: a ~6x6 Gaussian-ish footprint for 9 fetches.
  vec4 s = vec4(0.0);
  float wsum = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    float w = (i == 0 ? 2.0 : 1.0) * (j == 0 ? 2.0 : 1.0);
    s += textureLod(tTensor, min(vUv * uS + vec2(float(i), float(j)) * 1.5 * uStep, uMaxH), 0.0) * w;
    wsum += w;
  }
  o = s / wsum;
}
`,en=`
${Zt}
uniform sampler2D tColor;
uniform sampler2D tNormal;
uniform sampler2D tDepth;
uniform sampler2D tTensor;
uniform vec2 uFull;    // one full-res texel in uv
uniform float uRadius; // kernel radius in half-res texels
uniform float uQ, uHard, uZero;
uniform float uNear, uFar;
uniform vec2 uS, uMaxF, uMaxH;
float linz(float d){ float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
vec3 src(vec2 uv){ return sqrt(clamp(safe3(textureLod(tColor, min(uv, uMaxF), 0.0).rgb), 0.0, 16.0)); }
void main(){
  // One exact full-res texel under this half-res pixel (a bilinear read would blend the ids).
  ivec2 fp = ivec2(gl_FragCoord.xy * 2.0);
  float dz = linz(texelFetch(tDepth, fp, 0).r);
  float id = floor(texelFetch(tNormal, fp, 0).z * 32.0 + 0.5);
  // The sea is left alone (its glitter and strokes are painted crisp already); grass, leaves,
  // flowers and stone take a broader brush. Her whole figure (shirt 13, hair 14, skin 18, face 19, clothes and hat 22-24) and the skiff
  // (20, 21) take no brush at all: at play distance the sectors turned her into blotches.
  float rk = (id == 2.0 || id == 13.0 || id == 14.0 || (id >= 18.0 && id <= 24.0)) ? 0.0
           : (id == 3.0 || id == 6.0 || id == 16.0) ? 1.35 : 1.0;
  float R = uRadius * rk;
  vec2 uv0 = vUv * uS;
  vec3 c0 = src(uv0);
  if (R < 0.6) { o = vec4(c0 * c0, dz); return; }
  vec3 g = textureLod(tTensor, min(uv0, uMaxH), 0.0).xyz;
  float disc = sqrt(max((g.x - g.z) * (g.x - g.z) + 4.0 * g.y * g.y, 0.0));
  float l1 = 0.5 * (g.x + g.z + disc), l2 = 0.5 * (g.x + g.z - disc);
  // t: the minor eigenvector, along the local stroke; the kernel stretches along it.
  vec2 v = vec2(l1 - g.x, -g.y);
  vec2 t = dot(v, v) > 1e-12 ? normalize(v) : vec2(0.0, 1.0);
  float phi = atan(t.y, t.x);
  float A = l1 + l2 > 1e-9 ? (l1 - l2) / (l1 + l2) : 0.0;
  float a = R * clamp(1.0 + A, 0.1, 2.0);
  float b = R * clamp(1.0 / (1.0 + A), 0.1, 2.0);
  float cp = cos(phi), sp = sin(phi);
  mat2 SR = mat2(0.5 / a, 0.0, 0.0, 0.5 / b) * mat2(cp, -sp, sp, cp);
  int mx = int(sqrt(a * a * cp * cp + b * b * sp * sp));
  int my = int(sqrt(a * a * sp * sp + b * b * cp * cp));
  mx = min(mx, 7);
  my = min(my, 7);
  // Sector overlap: zeta = 1 / radius, eta from a zero crossing at uZero rad (0.58 ~ 33 deg).
  float zeta = 1.0 / max(R, 1.0);
  float eta = (zeta + cos(uZero)) / max(sin(uZero) * sin(uZero), 1e-3);
  vec4 m[8];
  vec3 s[8];
  for (int k = 0; k < 8; k++) { m[k] = vec4(0.0); s[k] = vec3(0.0); }
  vec2 step2 = uFull * 2.0;
  for (int j = -my; j <= my; j++) {
    for (int i = -mx; i <= mx; i++) {
      vec2 off = vec2(float(i), float(j));
      vec2 w2 = SR * off;
      if (dot(w2, w2) > 0.25) continue;
      vec3 c = src(uv0 + off * step2);
      float w[8];
      float sum = 0.0, z, vxx, vyy;
      vxx = zeta - eta * w2.x * w2.x;
      vyy = zeta - eta * w2.y * w2.y;
      z = max(0.0, w2.y + vxx); w[0] = z * z;
      z = max(0.0, -w2.x + vyy); w[2] = z * z;
      z = max(0.0, -w2.y + vxx); w[4] = z * z;
      z = max(0.0, w2.x + vyy); w[6] = z * z;
      vec2 r2 = 0.70710678 * vec2(w2.x - w2.y, w2.x + w2.y);
      vxx = zeta - eta * r2.x * r2.x;
      vyy = zeta - eta * r2.y * r2.y;
      z = max(0.0, r2.y + vxx); w[1] = z * z;
      z = max(0.0, -r2.x + vyy); w[3] = z * z;
      z = max(0.0, -r2.y + vxx); w[5] = z * z;
      z = max(0.0, r2.x + vyy); w[7] = z * z;
      for (int k = 0; k < 8; k++) sum += w[k];
      float gk = exp(-3.125 * dot(w2, w2)) / max(sum, 1e-6);
      for (int k = 0; k < 8; k++) {
        float wk = w[k] * gk;
        m[k] += vec4(c * wk, wk);
        s[k] += c * c * wk;
      }
    }
  }
  vec4 acc = vec4(0.0);
  for (int k = 0; k < 8; k++) {
    if (m[k].w <= 1e-6) continue;
    vec3 mean = m[k].rgb / m[k].w;
    vec3 var = abs(s[k] / m[k].w - mean * mean);
    float sig = var.r + var.g + var.b;
    float wk = 1.0 / (1.0 + pow(uHard * 1000.0 * sig, 0.5 * uQ));
    acc += vec4(mean * wk, wk);
  }
  vec3 p = acc.w > 1e-6 ? acc.rgb / acc.w : c0;
  if (badF3(p)) p = c0;
  o = vec4(p * p, dz);
}
`,tn=`
${Zt}
uniform sampler2D tColor;
uniform sampler2D tNormal;
uniform sampler2D tDepth;
uniform sampler2D tPaint;
uniform vec2 uHalf;    // half-res texture size in texels
uniform float uStrength;
uniform float uNear, uFar;
uniform vec2 uS, uMaxH;
float linz(float d){ float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
void main(){
  ivec2 fp = ivec2(gl_FragCoord.xy);
  vec3 col = safe3(texelFetch(tColor, fp, 0).rgb);
  vec4 nrm = texelFetch(tNormal, fp, 0);
  float id = floor(nrm.z * 32.0 + 0.5);
  // The sea (id 2) stays exactly as drawn: the filter would smear its glitter into a glow and lift
  // its tone. The swash beach (ground id with no ink mask) only settles a little.
  bool wet = id == 1.0 && abs(nrm.a) < 0.05;
  float w = uStrength * (wet ? 0.25 : (id == 3.0 || id == 4.0 || id == 6.0 || id == 16.0) ? 1.15 : 1.0);
  if (id == 2.0 || id == 13.0 || id == 14.0 || (id >= 18.0 && id <= 24.0) || w <= 0.0) { o = vec4(col, 1.0); return; }
  // Depth-aware upsample: the four nearest half-res texels, weighted by how close their depth is
  // to this pixel's (no background paint bleeding onto a silhouette, or the reverse).
  float dz = linz(texelFetch(tDepth, fp, 0).r);
  vec2 hp = vUv * uS * uHalf - 0.5;
  vec2 b = floor(hp), f = hp - b;
  vec4 acc = vec4(0.0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    vec4 p = textureLod(tPaint, min((b + vec2(float(i), float(j)) + 0.5) / uHalf, uMaxH), 0.0);
    float bw = (i == 0 ? 1.0 - f.x : f.x) * (j == 0 ? 1.0 - f.y : f.y);
    float dw = exp(-abs(p.a - dz) / max(dz * 0.04, 0.02) * 2.0);
    float ww = bw * dw + 1e-5;
    acc += vec4(safe3(p.rgb) * ww, ww);
  }
  vec3 paint = acc.rgb / acc.w;
  // Thin things a sector filter would erase: wires (they carry no ink line of their own), birds,
  // butterflies and fish (a few pixels), poles, rails and signs (inked, but keep their paint).
  if (id == 9.0) w = 0.0;
  else if (id == 17.0) w *= 0.15;
  else if (id == 8.0 || id == 10.0 || id == 11.0) w *= 0.5;
  float lp = lum(paint), lc = lum(col);
  // The water's glitter stays crisp wherever it outshines the paint; elsewhere any HDR point light
  // (fireflies, lamp heads, sparkles) that the sectors would average away.
  if (wet) w *= 1.0 - smoothstep(lp * 1.15 + 0.02, lp * 1.6 + 0.06, lc);
  else w *= 1.0 - smoothstep(1.0, 1.4, lc) * smoothstep(lp * 1.4 + 0.1, lp * 1.9 + 0.2, lc);
  vec3 outc = mix(col, paint, clamp(w, 0.0, 1.0));
  o = vec4(badF3(outc) ? col : outc, 1.0);
}
`,nn=ue,rn=(e,t)=>new _e(e,t,{type:nn,depthBuffer:!1,minFilter:oe,magFilter:oe});function an(e,n){let r=new Be({glslVersion:g,uniforms:n,vertexShader:Xt,fragmentShader:e,depthTest:!1,depthWrite:!1});return new t(r)}var on=class{strength=.85;radius=3;fine=!1;output;tA;tB;kw;tensor;blur;kuwa;comp;H=1080;W=1920;scale=1;uS={value:new je(1,1)};uMaxF={value:new je(1,1)};uMaxH={value:new je(1,1)};constructor(e,t,n,r=ue){nn=r;let i=Math.max(1,Math.floor(e/2)),a=Math.max(1,Math.floor(t/2));this.tA=rn(i,a),this.tB=rn(i,a),this.kw=rn(i,a),this.output=rn(e,t),this.output.texture.name=`painted`;let o=n.textures[0],s=n.textures[1],c=n.depthTexture,{uS:l,uMaxF:u,uMaxH:d}=this;this.tensor=an(Qt,{tColor:{value:o},uStep:{value:new je},uS:l,uMaxF:u}),this.blur=an($t,{tTensor:{value:this.tA.texture},uStep:{value:new je},uS:l,uMaxH:d}),this.kuwa=an(en,{tColor:{value:o},tNormal:{value:s},tDepth:{value:c},tTensor:{value:this.tB.texture},uFull:{value:new je},uRadius:{value:3},uQ:{value:8},uHard:{value:8},uZero:{value:.58},uNear:{value:.15},uFar:{value:4200},uS:l,uMaxF:u,uMaxH:d}),this.comp=an(tn,{tColor:{value:o},tNormal:{value:s},tDepth:{value:c},tPaint:{value:this.kw.texture},uHalf:{value:new je(i,a)},uStrength:{value:this.strength},uNear:{value:.15},uFar:{value:4200},uS:l,uMaxH:d}),this.setSize(e,t)}get materials(){return[this.tensor,this.blur,this.kuwa,this.comp].map(e=>e.material)}setSize(e,t){let n=Math.max(1,Math.floor(e/2)),r=Math.max(1,Math.floor(t/2));for(let e of[this.tA,this.tB,this.kw])e.setSize(n,r);this.output.setSize(e,t),this.H=t,this.W=e,this.setScale(this.scale),this.tensor.material.uniforms.uStep.value.set(1/n,1/r),this.blur.material.uniforms.uStep.value.set(1/n,1/r),this.kuwa.material.uniforms.uFull.value.set(1/e,1/t),this.comp.material.uniforms.uHalf.value.set(n,r)}setScale(e){this.scale=e;let t=e>=1?this.W:2*Math.max(1,Math.round(this.W*e/2)),n=e>=1?this.H:2*Math.max(1,Math.round(this.H*e/2)),r=Math.max(1,Math.floor(this.W/2)),i=Math.max(1,Math.floor(this.H/2));this.uS.value.set(t/this.W,n/this.H),this.uMaxF.value.set((t-.5)/this.W,(n-.5)/this.H),this.uMaxH.value.set((t/2-.5)/r,(n/2-.5)/i);for(let e of[this.tA,this.tB,this.kw])e.viewport.set(0,0,Math.ceil(t/2),Math.ceil(n/2));this.output.viewport.set(0,0,t,n)}setNear(e){this.kuwa.material.uniforms.uNear.value=e,this.comp.material.uniforms.uNear.value=e}render(e){if(this.strength<=0)return!1;let t=this.kuwa.material;t.uniforms.uRadius.value=Math.min(7,this.radius*(this.fine?this.H/1080:Math.max(.5,this.H/1080))*this.uS.value.y),this.comp.material.uniforms.uStrength.value=Math.min(1,this.strength);let n=e.getRenderTarget();return e.setRenderTarget(this.tA),this.tensor.render(e),e.setRenderTarget(this.tB),this.blur.render(e),e.setRenderTarget(this.kw),this.kuwa.render(e),e.setRenderTarget(this.output),this.comp.render(e),e.setRenderTarget(n),!0}},sn=new Me({visible:!1}),cn=new WeakMap,ln=/layout\s*\(\s*location\s*=\s*(\d+)\s*\)\s*out\s+((?:(?:lowp|mediump|highp)\s+)?\w+)\s+(\w+)\s*;/g;function un(e){let t=!1,n=e.replace(ln,(e,n,r,i)=>n===`1`?(t=!0,e):`${r} ${i};`);return t?n:null}function dn(e){let t=cn.get(e);return t||(t=fn(e),cn.set(e,t)),t}function fn(e){let t=e;if(!t.isShaderMaterial||!t.colorWrite||!t.visible)return sn;let n=t.userData.normalFS??un(t.fragmentShader);if(!n)return sn;let r=t.depthTest&&t.depthWrite,i=new Be({name:t.name,glslVersion:t.glslVersion,uniforms:t.uniforms,defines:{...t.defines},extensions:{...t.extensions},vertexShader:t.vertexShader,fragmentShader:n,side:t.side,vertexColors:t.vertexColors,transparent:t.transparent,blending:t.blending,blendSrc:t.blendSrc,blendDst:t.blendDst,blendEquation:t.blendEquation,blendSrcAlpha:t.blendSrcAlpha,blendDstAlpha:t.blendDstAlpha,blendEquationAlpha:t.blendEquationAlpha,premultipliedAlpha:t.premultipliedAlpha,depthTest:t.depthTest,depthWrite:!1,depthFunc:r?4:t.depthFunc,polygonOffset:t.polygonOffset,polygonOffsetFactor:t.polygonOffsetFactor,polygonOffsetUnits:t.polygonOffsetUnits,clipping:t.clipping,fog:t.fog,lights:t.lights,wireframe:t.wireframe,forceSinglePass:t.forceSinglePass,alphaToCoverage:!1});return t.index0AttributeName&&(i.index0AttributeName=t.index0AttributeName),i.blendColor.copy(t.blendColor),i.blendAlpha=t.blendAlpha,i}var pn=e=>Array.isArray(e)?e.map(dn):dn(e),mn=e=>Array.isArray(e)?e.map(()=>sn):sn,hn=e=>Array.isArray(e)?e.some(e=>e.transparent):e.transparent,gn=e=>!Array.isArray(e)&&e.visible&&!e.colorWrite&&e.depthWrite&&!e.transparent,_n=[],vn=[],yn=[],bn=new y,xn=new we;function Sn(e){_n.length=vn.length=0,e.traverse(e=>{let t=e;t.material&&=(_n.push(t),vn.push(t.material),pn(t.material))})}function Cn(){for(let e=0;e<_n.length;e++)_n[e].material=vn[e];_n.length=vn.length=0}function wn(e,t,n,r,i){let a=1/0;n.updateMatrixWorld(),bn.setFromProjectionMatrix(xn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),_n.length=vn.length=yn.length=0,t.traverseVisible(e=>{let t=e;t.material&&e.layers.test(n.layers)&&(_n.push(t),vn.push(t.material),gn(t.material)&&e.renderOrder<a&&(!e.isMesh||bn.intersectsObject(e))&&(a=e.renderOrder))});for(let e=0;e<_n.length;e++)yn.push(_n[e].renderOrder<a&&!hn(vn[e])?0:1);let o=a===1/0?[-1]:[0,1],s=t.matrixWorldAutoUpdate,c=r.samples,l=o.length*2,u=()=>{--l>0&&(r.samples=0),e.render(t,n),r.samples=c,t.matrixWorldAutoUpdate=!1},d=0,f=0;for(let t of o){for(let e=0;e<_n.length;e++)_n[e].material=t<0||yn[e]===t?vn[e]:mn(vn[e]);i(!1);let n=e.info.render.calls,r=e.info.render.triangles;u(),d+=e.info.render.calls-n,f+=e.info.render.triangles-r;for(let e=0;e<_n.length;e++)_n[e].material=t<0||yn[e]===t?pn(vn[e]):mn(vn[e]);i(!0),u()}t.matrixWorldAutoUpdate=s;for(let e=0;e<_n.length;e++)_n[e].material=vn[e];return _n.length=vn.length=yn.length=0,[d,f]}var Tn=.75,En=.05,Dn=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;function On(e,t){if(!t)return[Math.max(1,e/1080)*1.35,1];let n=e/1080*1.35;return[Math.max(n,.5),Math.min(1,n/.5)]}var kn=class{renderer;mrt;composer;ink;grade;smaa;sharpen;bloom;paint;prof=null;singlePass=new URLSearchParams(location.search).has(`mrt1`);wrapped=!1;sceneCalls=0;sceneTris=0;scale=1;adaptive;fine;W;H;timer;queries=[];freeQ=[];lastFrame=0;ctlT=0;ema=0;over=0;under=0;hold=0;lastRaise=-1e9;raiseBlock=0;backoff=4e3;hot=0;changed=-1e9;floor=Tn;ceil=1;budget=[14.5,12,18,13];scaleLog=[];get msaa(){return this.mrt.samples}setMsaa(e){this.mrt.samples!==e&&(this.mrt.samples=e,this.mrt.dispose(),this.smaa.enabled=e===0)}constructor(t,r,i,o){this.renderer=t;let c=t.getPixelRatio(),l=Math.floor(r*c),u=Math.floor(i*c);this.W=l,this.H=u,this.fine=!!o.fineLines;let d=new URLSearchParams(location.search).get(`res`),f=d!==null&&d!==``&&Number.isFinite(Number(d))?He.clamp(Number(d),.5,1):null;this.adaptive=f===null,o.res&&([,this.floor,this.ceil]=o.res),o.budget&&(this.budget=o.budget);let p=o.colorType??1016;if(this.timer=t.getContext().getExtension(`EXT_disjoint_timer_query_webgl2`),this.mrt=new _e(l,u,{count:2,type:p,depthTexture:new me(l,u,re),samples:o.msaa??4}),this.mrt.textures[0].name=`color`,this.mrt.textures[1].name=`normal`,this.composer=p===1016?new a(t):new a(t,new _e(l,u,{type:p})),this.composer.setPixelRatio(c),this.composer.setSize(r,i),this.ink=new s({uniforms:{tDiffuse:{value:null},tColor:{value:null},tNormal:{value:null},tDepth:{value:null},uRes:{value:new je(l,u)},uNear:{value:.15},uFar:{value:4200},uWidth:{value:On(u,this.fine)[0]},...this.fine?{uInkK:{value:On(u,!0)[1]}}:{},uKuwa:{value:+!!o.kuwahara},uInk:{value:new T(`#1c1418`)},uS:{value:new je(1,1)},uMax:{value:new je(1,1)}},vertexShader:Dn,fragmentShader:`
        ${It}
        uniform sampler2D tColor, tNormal, tDepth;
        uniform vec2 uRes; uniform float uNear, uFar, uWidth, uKuwa; uniform vec3 uInk;${this.fine?` uniform float uInkK;`:``}
        uniform vec2 uS, uMax;
        varying vec2 vUv;
        float linz(float d){ float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
        float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }

        // 4-sector Kuwahara (radius 2): flattens texture into gouache-like patches, keeps edges.
        vec4 kuwahara(vec2 uv){
          vec2 px = 1.0 / uRes;
          vec3 m[4]; float s[4];
          for (int k = 0; k < 4; k++){
            vec2 dir = vec2(k == 1 || k == 2 ? -1.0 : 1.0, k >= 2 ? -1.0 : 1.0);
            vec3 sum = vec3(0.0); float sq = 0.0;
            for (int j = 0; j <= 2; j++) for (int i = 0; i <= 2; i++){
              vec3 c = textureLod(tColor, min(uv + vec2(float(i), float(j)) * dir * px, uMax), 0.0).rgb;
              sum += c; float l = lum(c); sq += l * l;
            }
            vec3 mean = sum / 9.0; float lm = lum(mean);
            m[k] = mean; s[k] = sq / 9.0 - lm * lm;
          }
          vec3 best = m[0]; float bs = s[0];
          for (int k = 1; k < 4; k++) if (s[k] < bs) { bs = s[k]; best = m[k]; }
          // Even the calmest sector is busy: this is real detail (lattice, leaves, tiles), keep it.
          return vec4(best, bs);
        }

        void main(){
          // The scene fills the lower-left uS of its targets (adaptive resolution); line widths stay
          // in output pixels. Colour upsamples bilinearly; ids and depth come from the nearest texel.
          vec2 uv = vUv * uS;
          vec2 uvC = (floor(uv * uRes) + 0.5) / uRes;
          vec3 col = safe3(textureLod(tColor, uv, 0.0).rgb);
          vec4 nC = textureLod(tNormal, uvC, 0.0);
          // Eye features (irises, catch-lights, lashes, brows, glasses) stay crisp: no paint filter.
          bool crisp = abs(nC.z * 32.0 - 19.0) < 0.5;
          float dC = linz(textureLod(tDepth, uvC, 0.0).r);
          float iC = 1.0 / dC;
          // On her (shirt 13, hair 14, skin 18, face 19, clothes 22-24) the taps close in with
          // distance, so a far figure keeps fine lines instead of clotted outlines.
          float id0 = floor(nC.z * 32.0 + 0.5);
          bool her = id0 == 13.0 || id0 == 14.0 || id0 == 18.0 || id0 == 19.0 || (id0 >= 22.0 && id0 <= 24.0);
          vec2 px = uWidth * uS / uRes * (her ? mix(1.0, 0.85, smoothstep(6.0, 30.0, dC)) : 1.0);
          float eD = 0.0, eN = 0.0, eI = 0.0, mask = max(nC.a, 0.0), nBoat = 0.0;
          vec2 offs[4];
          offs[0] = vec2(1.0, 0.0); offs[1] = vec2(0.0, 1.0); offs[2] = vec2(0.7071, 0.7071); offs[3] = vec2(0.7071, -0.7071);
          for (int i = 0; i < 4; i++){
            vec2 o = offs[i] * px;
            ${this.fine?`// Ids, masks and depths are per texel: a bilinear read between a grass texel (mask -1) and the
            // sand beside it reads as neither, so the sand drew a ring round every blade. Nearest texel.
            vec2 u1 = (floor(min(uv + o, uMax) * uRes) + 0.5) / uRes, u2 = (floor((uv - o) * uRes) + 0.5) / uRes;
            vec4 n1 = textureLod(tNormal, u1, 0.0), n2 = textureLod(tNormal, u2, 0.0);`:`vec4 n1 = textureLod(tNormal, min(uv + o, uMax), 0.0), n2 = textureLod(tNormal, uv - o, 0.0);`}
            // Excluded surfaces (mask < 0: grass, leaf cards, motes) never ink or induce ink.
            if (n1.a < 0.0 || n2.a < 0.0) continue;
            ${this.fine?`float i1 = 1.0 / linz(textureLod(tDepth, u1, 0.0).r);
            float i2 = 1.0 / linz(textureLod(tDepth, u2, 0.0).r);`:`float i1 = 1.0 / linz(textureLod(tDepth, min(uv + o, uMax), 0.0).r);
            float i2 = 1.0 / linz(textureLod(tDepth, uv - o, 0.0).r);`}
            // Laplacian of 1/z is zero on planes: only creases and silhouettes light up.
            eD = max(eD, abs(i1 + i2 - 2.0 * iC) / iC);
            eN = max(eN, length(n1.xy - nC.xy) + length(n2.xy - nC.xy));
            eI = max(eI, step(0.01, abs(n1.z - nC.z)) + step(0.01, abs(n2.z - nC.z)));
            nBoat = max(nBoat, max(step(abs(n1.z * 32.0 - 20.5), 0.75), step(abs(n2.z * 32.0 - 20.5), 0.75)));
            mask = max(mask, max(n1.a, n2.a));
          }
          if (nC.a < 0.0) mask = 0.0;
          float e = max(smoothstep(0.05, 0.16, eD), smoothstep(0.55, 1.0, eN));
          e = max(e, min(eI, 1.0));
          // Paint filter: a light gouache flattening on calm mid/far surfaces only. It stays off
          // near the camera, on ink edges and on fine detail (it boils frame to frame there).
          if (uKuwa > 0.5 && !crisp) {
            float wK = 0.5 * smoothstep(6.0, 40.0, dC) * (1.0 - clamp(max(e, min(eI, 1.0)) * 1.5, 0.0, 1.0));
            if (wK > 0.02) {
              vec4 k = kuwahara(uv);
              wK *= 1.0 - smoothstep(0.0015, 0.012, k.a);
              if (!badF3(k.rgb) && !badF1(wK)) col = mix(col, k.rgb, wK);
            }
          }
          float fade = 1.0 - smoothstep(60.0, 420.0, dC) * 0.75;
          e *= clamp(mask, 0.0, 1.0) * fade;
          // The rider (shirt 13, hair 14, skin 18, face 19, clothes 22-24) is inked in warm dark brown.
          float idC = floor(nC.z * 32.0 + 0.5);
          float chr = (idC == 13.0 || idC == 14.0 || idC == 18.0 || idC == 19.0 || (idC >= 22.0 && idC <= 24.0)) ? 1.0 : 0.0;
          // Inside her hair only the big clump overlaps ink (deep steps); creases stay soft.
          float hairIn = (idC == 14.0 && eI < 0.5) ? 1.0 : 0.0;
          e *= mix(1.0, 0.15 + 0.75 * smoothstep(0.035, 0.11, eD), hairIn);
          // The boat (hull 20, outboard 21) thins its line with distance, drawing it on her own
          // pixels only and in a shade of her paint, so far off she stays a light painted shape.
          float boatC = (idC == 20.0 || idC == 21.0) ? 1.0 : 0.0;
          float bFar = smoothstep(20.0, 110.0, dC);
          e *= mix(1.0, mix(1.0 - 0.45 * bFar, 1.0 - bFar, 1.0 - boatC), max(boatC, nBoat));
          vec3 inkCol = mix(mix(col * 0.22, uInk, 0.55), vec3(0.042, 0.023, 0.016), chr * 0.85);
          inkCol = mix(inkCol, col * 0.55, boatC * bFar * 0.7);
          col = mix(col, inkCol, safe1(e) * 0.92${this.fine?` * uInkK`:``});
          gl_FragColor = vec4(safe3(col), 1.0);
        }`}),this.ink.uniforms.tColor.value=this.mrt.textures[0],this.ink.uniforms.tNormal.value=this.mrt.textures[1],this.ink.uniforms.tDepth.value=this.mrt.depthTexture,this.composer.addPass(this.ink),this.paint=o.kuwahara?new on(l,u,this.mrt,p):null,this.paint&&(this.paint.fine=this.fine),this.paint){let e=new URLSearchParams(location.search).get(`paint`);e!==null&&Number.isFinite(Number(e))&&(this.paint.strength=Number(e)),this.ink.uniforms.uKuwa.value=0,Object.assign(this.ink,{paintMaterials:this.paint.materials})}if(this.bloom=new e(new je(r/2,i/2),.28,.5,1),o.bloom!==void 0&&o.bloom!==.5){let e=this.bloom.setSize.bind(this.bloom),t=o.bloom*2;this.bloom.setSize=(n,r)=>e(Math.max(2,Math.round(n*t)),Math.max(2,Math.round(r*t)))}if(p!==1016){let e=this.bloom;for(let t of[e.renderTargetBright,...e.renderTargetsHorizontal,...e.renderTargetsVertical])t.texture.type=p}if(this.composer.addPass(this.bloom),this.grade=new s({uniforms:{tDiffuse:{value:null},uRes:{value:new je(l,u)},uTime:{value:0}},vertexShader:Dn,fragmentShader:`
        ${It}
        uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime;
        uniform vec3 uGradeMul; uniform float uSat;
        varying vec2 vUv;
        float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(h12(i), h12(i + vec2(1, 0)), u.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), u.x), u.y); }
        vec3 toSRGB(vec3 c){ c = max(c, 0.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
        void main(){
          vec3 c = safe3(texture2D(tDiffuse, vUv).rgb) * uGradeMul;
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c = mix(vec3(l), c, uSat);
          // Split tone: cool teal shadows, warm (#fff1d8) highlight lift.
          c *= mix(vec3(0.96, 1.0, 1.04), vec3(1.0, 0.945, 0.85) * 1.04, smoothstep(0.08, 0.75, l));
          // Soft shoulder.
          c = c / (1.0 + max(c - 0.85, 0.0) * 0.8);
          vec3 s = toSRGB(c);
          // Vignette.
          vec2 q = vUv - 0.5; q.x *= uRes.x / uRes.y;
          s *= mix(1.0, 0.8, smoothstep(0.45, 1.05, length(q)));
          // Paper / brush grain (screen space, very subtle).
          vec2 fc = gl_FragCoord.xy;
          float paper = vn(fc * 0.35) * 0.5 + vn(fc * 0.09 + 7.0) * 0.5;
          float fib = vn(vec2(fc.x * 0.02, fc.y * 0.6));
          s *= 0.978 + paper * 0.04 + fib * 0.006;
          s += (h12(fc) - 0.5) * 0.01;
          gl_FragColor = vec4(badF3(s) ? vec3(0.0) : clamp(s, 0.0, 1.0), 1.0);
        }`}),Object.assign(this.grade.uniforms,Pt),this.composer.addPass(this.grade),this.smaa=new n,p!==1016){let e=this.smaa;for(let t of[e._edgesRT,e._weightsRT])t.texture.type=p}this.smaa.enabled=!(o.msaa??4),this.composer.addPass(this.smaa),this.sharpen=new s({uniforms:{tDiffuse:{value:null},uTexel:{value:new je(1/l,1/u)},uAmount:{value:.45}},vertexShader:Dn,fragmentShader:`
        uniform sampler2D tDiffuse; uniform vec2 uTexel; uniform float uAmount;
        varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          vec3 n = texture2D(tDiffuse, vUv + vec2(0.0, uTexel.y)).rgb;
          vec3 s = texture2D(tDiffuse, vUv - vec2(0.0, uTexel.y)).rgb;
          vec3 e = texture2D(tDiffuse, vUv + vec2(uTexel.x, 0.0)).rgb;
          vec3 w = texture2D(tDiffuse, vUv - vec2(uTexel.x, 0.0)).rgb;
          vec3 mn = min(c, min(min(n, s), min(e, w))), mx = max(c, max(max(n, s), max(e, w)));
          // Less sharpening where local contrast is already high (edges), more on soft texture.
          vec3 amp = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, 1e-4), 0.0, 1.0));
          vec3 wgt = -amp * mix(0.125, 0.2, uAmount);
          vec3 o = (c + (n + s + e + w) * wgt) / (1.0 + 4.0 * wgt);
          gl_FragColor = vec4(clamp(o, 0.0, 1.0), 1.0);
        }`}),this.composer.addPass(this.sharpen),this.setScale(f??o.res?.[0]??1)}restartAdaptive(e){this.adaptive&&(this.setScale(e),this.ema=this.over=this.under=this.hot=0,this.hold=performance.now()+1500)}setScale(e){this.scale=e;let t=e>=1?this.W:2*Math.max(1,Math.round(this.W*e/2)),n=e>=1?this.H:2*Math.max(1,Math.round(this.H*e/2));this.mrt.viewport.set(0,0,t,n),this.ink.uniforms.uS.value.set(t/this.W,n/this.H),this.ink.uniforms.uMax.value.set((t-.5)/this.W,(n-.5)/this.H),this.paint?.setScale(e)}control(e,t){let n=performance.now(),r=Math.min(.1,Math.max(0,(n-this.ctlT)/1e3));if(this.ctlT=n,n<this.hold)return;this.ema=this.ema>0?this.ema+(e-this.ema)*.15:e;let[i,a,o,s]=this.budget,c=t?i:o,l=t?a:s,u=this.floor,d=this.ceil;this.hot=e>c*1.12?this.hot+1:0,this.ema>c?(this.over+=r,this.under=0):this.ema<l?(this.under+=r,this.over=0):(this.over=0,this.under=0);let f=this.scale;if(this.hot>=3&&this.scale>u){let t=this.scale*Math.sqrt(c*.95/e);f=Math.max(u,Math.min(this.scale-En,Math.round(t*20)/20))}else this.over>=.5&&this.scale>u?f=Math.max(u,Math.round((this.scale-En)*20)/20):this.under>=2&&this.scale<d&&n>=this.raiseBlock&&n-this.changed>=3e3&&(f=Math.min(d,Math.round((this.scale+En)*20)/20),this.lastRaise=n);f<this.scale&&n-this.lastRaise<3e3&&(this.raiseBlock=n+this.backoff,this.backoff=Math.min(3e4,this.backoff*2)),f!==this.scale&&(this.scaleLog.length<200&&this.scaleLog.push([Math.round(n),f,+e.toFixed(1)]),this.setScale(f),this.over=this.under=0,this.hot=0,this.ema=0,this.changed=n,this.hold=n+400)}timeBegin(e){if(!this.adaptive)return null;let t=performance.now(),n=!!this.timer&&!e;if(!n&&this.lastFrame>0&&t-this.lastFrame<250&&this.control(t-this.lastFrame,!1),this.lastFrame=t,!n)return null;let r=this.renderer.getContext(),i=this.timer,a=r.getParameter(i.GPU_DISJOINT_EXT);for(;this.queries.length;){let e=this.queries[0];if(!r.getQueryParameter(e,r.QUERY_RESULT_AVAILABLE))break;let t=r.getQueryParameter(e,r.QUERY_RESULT);a||this.control(t/1e6,!0),this.freeQ.push(e),this.queries.shift()}if(this.queries.length>4)return null;let o=this.freeQ.pop()??r.createQuery();return r.beginQuery(i.TIME_ELAPSED_EXT,o),o}timeEnd(e){e&&(this.renderer.getContext().endQuery(this.timer.TIME_ELAPSED_EXT),this.queries.push(e))}warmSmaa(){let e=this.smaa.enabled;this.smaa.enabled=!0,this.composer.render(),this.smaa.enabled=e}setNear(e){this.ink.uniforms.uNear.value=e,this.paint?.setNear(e)}setSize(e,t){let n=this.renderer.getPixelRatio(),r=Math.floor(e*n),i=Math.floor(t*n);this.W=r,this.H=i,this.mrt.setSize(r,i),this.paint?.setSize(r,i),this.composer.setSize(e,t),this.ink.uniforms.uRes.value.set(r,i);let[a,o]=On(i,this.fine);this.ink.uniforms.uWidth.value=a,this.fine&&(this.ink.uniforms.uInkK.value=o),this.grade.uniforms.uRes.value.set(r,i),this.sharpen.uniforms.uTexel.value.set(1/r,1/i),this.setScale(this.scale)}renderScene(e,t){let n=this.renderer,r=n.getContext(),i=n.autoClear;if(n.setRenderTarget(this.mrt),n.clear(),n.autoClear=!1,A.uDither.value=+(this.mrt.samples===0),this.singlePass){let r=n.info.render.calls,a=n.info.render.triangles;return n.render(e,t),A.uDither.value=0,n.autoClear=i,[n.info.render.calls-r,n.info.render.triangles-a]}let a=wn(n,e,t,this.mrt,e=>{n.setRenderTarget(this.mrt),r.drawBuffers(e?[r.NONE,r.COLOR_ATTACHMENT1]:[r.COLOR_ATTACHMENT0,r.NONE])});return n.setRenderTarget(this.mrt),r.drawBuffers([r.COLOR_ATTACHMENT0,r.COLOR_ATTACHMENT1]),A.uDither.value=0,n.autoClear=i,a}render(e,t,n){let r=this.prof?.on?this.prof:null;if(r&&!this.wrapped){this.wrapped=!0;let e=[`ink+kuwahara`,`bloom`,`grade`,`smaa`,`sharpen`];this.composer.passes.forEach((t,n)=>{let i=t.render.bind(t);t.render=(...t)=>{r.begin(e[n]??`pass${n}`,this.renderer),i(...t),r.end(e[n]??`pass${n}`,this.renderer)}})}let i=this.timeBegin(r);r?.begin(`scene`,this.renderer);let a=performance.now();[this.sceneCalls,this.sceneTris]=this.renderScene(e,t),r?.cpuMark(`scene`,performance.now()-a),r?.end(`scene`,this.renderer),r?.begin(`paint`,this.renderer);let o=this.paint?.render(this.renderer)??!1;r?.end(`paint`,this.renderer),this.ink.uniforms.tColor.value=o?this.paint.output.texture:this.mrt.textures[0],this.renderer.setRenderTarget(null),this.grade.uniforms.uTime.value=n,this.composer.render(),this.timeEnd(i)}};function An(e,...t){e.traverse(e=>{for(let n of t)e.layers.enable(n)})}var jn=class{rt;cam;mat=qt();size;half;dir=null;bias=new we().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);constructor(e=2048,t=55){this.size=e,this.half=t,this.rt=new _e(e,e,{depthTexture:new me(e,e,re),type:b}),this.rt.depthTexture.minFilter=fe,this.rt.depthTexture.magFilter=fe,this.cam=new m(-t,t,t,-t,1,320),this.cam.layers.set(1),A.uShadowMap.value=this.rt.depthTexture,A.uShadowTexel.value.set(1/e,1/e),A.uShadowRange.value=319,A.uShadowHalf.value=t}update(e,t,n){let r=this.dir??A.uSunDir.value,i=this.half*2/this.size,a=new we().lookAt(r,new O,new O(0,1,0)),o=a.clone().invert(),s=n.clone().applyMatrix4(o);s.x=Math.round(s.x/i)*i,s.y=Math.round(s.y/i)*i,s.applyMatrix4(a),this.cam.position.copy(s).addScaledVector(r,160),this.cam.up.set(0,1,0),this.cam.lookAt(s),this.cam.updateMatrixWorld(),this.cam.updateProjectionMatrix(),A.uShadowMat.value.copy(this.bias).multiply(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse),A.uShadowCenter.value.copy(n),A.uShadowOn.value=1;let c=t.overrideMaterial;t.overrideMaterial=this.mat,e.setRenderTarget(this.rt),e.clear(),e.render(t,this.cam),t.overrideMaterial=c,e.setRenderTarget(null)}},Mn=class{mat;rt;cam;bias=new we().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);hatCam;hatMat=null;constructor(e,t=1024,n=1.25){this.mat=e,this.rt=new _e(t,t,{depthTexture:new me(t,t,re),type:b}),this.rt.depthTexture.minFilter=fe,this.rt.depthTexture.magFilter=fe,this.cam=new m(-n,n,n,-n,.5,40),this.cam.layers.set(3),this.hatCam=this.cam.clone(),this.hatCam.layers.set(4),A.uCharShadowMap.value=this.rt.depthTexture,A.uCharShadowTexel.value=1/t}update(e,t,n,r,i){if(A.uCharShadowOn.value=+!!i,!i)return;this.cam.position.copy(n).addScaledVector(r,20),this.cam.up.set(0,1,0),this.cam.lookAt(n),this.cam.updateMatrixWorld(),A.uCharShadowMat.value.copy(this.bias).multiply(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse),A.uCharShadowDir.value.copy(r);let a=t.overrideMaterial;if(t.overrideMaterial=this.mat,e.setRenderTarget(this.rt),e.clear(),e.render(t,this.cam),this.hatMat){this.hatCam.position.copy(this.cam.position),this.hatCam.quaternion.copy(this.cam.quaternion),this.hatCam.updateMatrixWorld();let n=e.autoClear;e.autoClear=!1,t.overrideMaterial=this.hatMat,e.render(t,this.hatCam),e.autoClear=n}t.overrideMaterial=a,e.setRenderTarget(null)}get hatPass(){return this.hatMat?[{rt:this.rt,cam:this.hatCam,mat:this.hatMat}]:[]}},Nn=class{rt;cam=new Oe;tex=new we;normal=new O(0,1,0);constructor(e,t,n=4,r=ue){this.rt=new _e(e,t,{type:r,samples:n}),this.cam.layers.set(2),Jt.uRefl.value=this.rt.textures[0],Jt.uReflOn.value=1}setSize(e,t){this.rt.setSize(e,t)}every=2;tick=0;update(e,t,n,r){if(this.tick++%this.every!==0)return!1;let i=this.normal,a=new O(0,r,0);a.x=n.position.x,a.z=n.position.z;let o=new O().setFromMatrixPosition(n.matrixWorld),s=new O().subVectors(a,o);if(s.dot(i)>0)return!1;s.reflect(i).negate().add(a);let c=new we().extractRotation(n.matrixWorld),l=new O(0,0,-1).applyMatrix4(c).add(o),u=new O().subVectors(a,l).reflect(i).negate().add(a),d=this.cam;d.position.copy(s),d.up.set(0,1,0).applyMatrix4(c).reflect(i),d.lookAt(u),d.far=n.far,d.near=n.near,d.updateMatrixWorld(),d.projectionMatrix.copy(n.projectionMatrix),this.tex.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.tex.multiply(d.projectionMatrix).multiply(d.matrixWorldInverse),Jt.uReflMat.value.copy(this.tex),Jt.uReflY.value=r;let f=new p().setFromNormalAndCoplanarPoint(i,a);f.applyMatrix4(d.matrixWorldInverse);let m=new Ce(f.normal.x,f.normal.y,f.normal.z,f.constant),h=d.projectionMatrix.elements,g=new Ce((Math.sign(m.x)+h[8])/h[0],(Math.sign(m.y)+h[9])/h[5],-1,(1+h[10])/h[14]);m.multiplyScalar(2/m.dot(g)),h[2]=m.x,h[6]=m.y,h[10]=m.z+1-.003,h[14]=m.w,d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),e.setRenderTarget(this.rt);let _=e.getClearAlpha();return e.setClearAlpha(0),e.clear(),e.setClearAlpha(_),A.uNoFringe.value=1,e.render(t,d),A.uNoFringe.value=0,e.setRenderTarget(null),!0}},Pn=4;async function Fn(e,t,n,r,i,a,o,s,c){let l=e.getRenderTarget(),d=()=>e.info.programs??[],f=new Set(d()),p=()=>d().filter(e=>!f.has(e)&&!e.isReady()).length,h=performance.now();for(let i of a){let a=[];i.traverse(e=>{e.material&&a.push(e)});for(let i of a){for(;p()>=Pn;)await s();let a=d().length;e.setRenderTarget(r.mrt),e.compile(i,n,t),k.singlePass||(Sn(i),e.compile(i,n,t),Cn()),e.setRenderTarget(l),d().length>a&&await s()}}c?.(`compile submitted`,performance.now()-h);for(let n of i){let r=[];t.traverse(e=>{let t=e;t.isMesh&&t.layers.test(n.cam.layers)&&(r.push([t,t.material]),t.material=n.mat)}),e.setRenderTarget(n.rt),e.compile(t,n.cam);for(let[e,t]of r)e.material=t;e.setRenderTarget(l),await s()}let g=new Te;g.setAttribute(`position`,new C([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute(`uv`,new C([0,2,0,0,2,0],2));let _=new m(-1,1,1,-1,0,1),v=(t,n)=>{let r=new ve;for(let e of t)r.add(new D(g,e));e.setRenderTarget(n),e.compile(r,_)},y=e=>{let t=new Set,n=e=>{e instanceof u&&!(e instanceof Me)&&t.add(e)};for(let t of Object.values(e))Array.isArray(t)?t.forEach(n):n(t),n(t?.material);return t},b=r.composer.passes,x=new Set;for(let e of b)for(let t of y(e))x.add(t);v(x,r.composer.renderTarget1);let S=[...b].reverse().find(e=>e.enabled);S&&v(y(S),null),e.setRenderTarget(l),g.dispose();let w=d(),ee=Math.max(1,w.length);for(;;){let e=w.filter(e=>!e.isReady()).length;if(o(1-e/ee),e===0)break;await s()}}async function In(e,t,n,r,i,a,o,s,c){let l=[],u=[];t.traverse(e=>{e.frustumCulled&&(e.frustumCulled=!1,l.push(e));let t=e;t.isInstancedMesh&&t.count===0&&(t.count=1,u.push(()=>t.count=0));let n=e.geometry;n?.isInstancedBufferGeometry&&n.instanceCount===0&&(n.instanceCount=1,u.push(()=>n.instanceCount=0)),n&&n.drawRange.count===0&&(n.drawRange.count=1/0,u.push(()=>n.drawRange.count=0))});let d=a.map(e=>e.visible),f=e.getRenderTarget();for(let l=0;l<a.length;l++){a.forEach((e,t)=>e.visible=t===l),r.renderScene(t,n),e.setRenderTarget(o);let u=o.samples===0?Jt.uRefl.value:null;u&&(Jt.uRefl.value=null),e.render(t,n),u&&(Jt.uRefl.value=u);let d=t.overrideMaterial;for(let n of i)t.overrideMaterial=n.mat,e.setRenderTarget(n.rt),e.render(t,n.cam);t.overrideMaterial=d,e.setRenderTarget(f),s(l),await c()}a.forEach((e,t)=>e.visible=d[t]);for(let e of l)e.frustumCulled=!0;for(let e of u)e()}function Ln(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var j=(e,t,n)=>t+(n-t)*e(),Rn=(e,t)=>t[Math.floor(e()*t.length)%t.length],zn=(e,t,n)=>e<t?t:e>n?n:e,Bn=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),Vn={ovate:0,broad:1,lance:2,small:3},Hn=1024,Un=Hn/2,Wn=[{count:11,len:[150,215],ratio:.44,fan:[-1.5,1.5],base:[.5,.62],spread:40,tipCurl:.15},{count:7,len:[170,230],ratio:.66,fan:[-1.35,1.35],base:[.5,.66],spread:30,tipCurl:.1},{count:7,len:[300,440],ratio:.16,fan:[-.55,.55],base:[.5,.97],spread:22,tipCurl:.35},{count:22,len:[80,120],ratio:.5,fan:[-3.1,3.1],base:[.5,.5],spread:95,tipCurl:.1}];function Gn(e,t,n,r,i){let a=r*t*.25;e.beginPath(),e.moveTo(0,0),i<=0?e.bezierCurveTo(-n*.62,-t*.18,-n*.52,-t*.72,a,-t):e.bezierCurveTo(0,-t*.3,a*.5,-t*.7,a,-t),i>=0?e.bezierCurveTo(n*.52,-t*.72,n*.62,-t*.18,0,0):e.bezierCurveTo(a*.5,-t*.7,0,-t*.3,0,0),e.closePath()}function Kn(e,t,n,r,i){let a=Ln(i),o=Array.from({length:r.count},()=>{let e=j(a,r.fan[0],r.fan[1]);return{a:e,L:j(a,r.len[0],r.len[1])*(1-Math.abs(e)*.12),ox:j(a,-r.spread,r.spread),oy:j(a,-r.spread,r.spread)*.6,v:a(),curl:j(a,-r.tipCurl,r.tipCurl),depth:a()}});o.sort((e,t)=>e.depth-t.depth),e.save(),e.beginPath(),e.rect(t,n,Un,Un),e.clip();for(let i of o){let a=i.L*r.ratio,o=.72+.28*i.depth,s=Math.round(i.v*255);e.save(),e.translate(t+Un*r.base[0]+i.ox,n+Un*r.base[1]+i.oy),e.rotate(i.a);for(let t of[-1,1]){let n=t<0,r=e.createLinearGradient(0,0,0,-i.L),c=(n?.5:.24)*o,l=(n?.98:.56)*o;r.addColorStop(0,`rgb(${Math.round(c*255)},${s},0)`),r.addColorStop(.75,`rgb(${Math.round(l*255)},${s},0)`),r.addColorStop(1,`rgb(${Math.round(l*.9*255)},${s},0)`),e.fillStyle=r,Gn(e,i.L,a,i.curl,t),e.fill()}e.lineJoin=`round`,e.strokeStyle=`rgb(36,${s},0)`,e.lineWidth=Math.max(2,a*.035),Gn(e,i.L,a,i.curl,0),e.stroke(),e.strokeStyle=`rgb(${Math.round(.2*o*255)},${s},0)`,e.lineWidth=Math.max(1.5,a*.03),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(i.curl*i.L*.25*.4,-i.L*.6,i.curl*i.L*.25,-i.L*.96),e.stroke(),e.lineWidth=Math.max(2,a*.05),e.beginPath(),e.moveTo(0,0),e.lineTo(0,a*.22),e.stroke(),e.restore()}e.restore()}var qn=null;function Jn(e){if(qn)return qn;let t=document.createElement(`canvas`);t.width=t.height=Hn;let n=t.getContext(`2d`);return n.clearRect(0,0,Hn,Hn),Wn.forEach((e,t)=>Kn(n,t%2*Un,Math.floor(t/2)*Un,e,101+t*17)),qn=new x(t),qn.colorSpace=``,qn.generateMipmaps=!0,qn.minFilter=v,qn.magFilter=oe,qn.anisotropy=e.capabilities.getMaxAnisotropy(),qn.wrapS=qn.wrapT=ce,qn.needsUpdate=!0,qn}function Yn(e,t,n){let r=e%2,i=Math.floor(e/2);return[(t+r)/2,(n+(1-i))/2]}var Xn=class{renderer;target;rt=new _e(512,512,{depthBuffer:!1});mat=new Be({uniforms:{uN:{value:3e3}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform int uN; varying vec2 vUv;
      void main(){ vec2 p = vUv; float a = 0.0; for (int i = 0; i < uN; i++) { p = fract(p * 1.37 + vec2(0.11, 0.17) + a); a += p.x * p.y * 1e-4; } gl_FragColor = vec4(a); }`,depthTest:!1,depthWrite:!1});quad=new t(this.mat);gl;ext;q=null;waiting=!1;ms=0;constructor(e,t=8){this.renderer=e,this.target=t,this.gl=e.getContext(),this.ext=this.gl.getExtension(`EXT_disjoint_timer_query_webgl2`)}run(){let e=this.gl,t=this.ext,n=this.mat.uniforms.uN;this.waiting&&this.q&&e.getQueryParameter(this.q,e.QUERY_RESULT_AVAILABLE)&&(this.ms=e.getQueryParameter(this.q,e.QUERY_RESULT)/1e6,this.waiting=!1,this.ms>0&&(n.value=Math.round(He.clamp(n.value*He.clamp(this.target/this.ms,.5,2),50,2e5))));let r=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.rt);let i=!!t&&!this.waiting;i&&e.beginQuery(t.TIME_ELAPSED_EXT,this.q??=e.createQuery()),this.quad.render(this.renderer),i&&(e.endQuery(t.TIME_ELAPSED_EXT),this.waiting=!0),this.renderer.setRenderTarget(r),e.flush()}},Zn=class{on;gl=null;ext=null;pending=[];free=[];open=null;gpu=new Map;cpu=new Map;calls=new Map;tris=new Map;cpuT=0;cpuName=``;info0={calls:0,tris:0};filler=null;constructor(e,t,n=!1){if(this.on=t,!t)return;let r=e.getContext();this.ext=r.getExtension(`EXT_disjoint_timer_query_webgl2`),this.gl=this.ext?r:null,n&&this.gl&&(this.filler=new Xn(e))}frameStart(){this.filler?.run()}get fillMs(){return this.filler?.ms??0}add(e,t,n){let r=e.get(t)??{sum:0,n:0};r.sum+=n,r.n++,e.set(t,r)}begin(e,t){if(!this.on||(t&&(this.info0={calls:t.info.render.calls,tris:t.info.render.triangles}),!this.gl||!this.ext||this.open))return;let n=this.free.pop()??this.gl.createQuery();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,n),this.open={name:e,q:n}}end(e,t){this.on&&(t&&(this.add(this.calls,e,t.info.render.calls-this.info0.calls),this.add(this.tris,e,t.info.render.triangles-this.info0.tris)),this.gl&&this.ext&&this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.pending.push(this.open),this.open=null))}cpuBegin(e){this.on&&(this.cpuName=e,this.cpuT=performance.now())}cpuEnd(){this.on&&this.add(this.cpu,this.cpuName,performance.now()-this.cpuT)}cpuMark(e,t){this.on&&this.add(this.cpu,e,t)}poll(){if(!this.gl||!this.ext)return;let e=this.gl,t=e.getParameter(this.ext.GPU_DISJOINT_EXT);for(;this.pending.length;){let n=this.pending[0];if(!e.getQueryParameter(n.q,e.QUERY_RESULT_AVAILABLE))break;let r=e.getQueryParameter(n.q,e.QUERY_RESULT);t||this.add(this.gpu,n.name,r/1e6),this.free.push(n.q),this.pending.shift()}}reset(){this.gpu.clear(),this.cpu.clear(),this.calls.clear(),this.tris.clear()}report(){let e=e=>Object.fromEntries([...e].map(([e,t])=>[e,+(t.sum/Math.max(1,t.n)).toFixed(3)]));return{gpuMs:e(this.gpu),cpuMs:e(this.cpu),calls:e(this.calls),tris:e(this.tris)}}},Qn=class{gl;ext;pending=[];free=[];filler=null;gpuMs=[];cpuMs=[];fillMs=[];constructor(e,t=!0){let n=e.getContext();this.ext=n.getExtension(`EXT_disjoint_timer_query_webgl2`),this.gl=this.ext?n:null,t&&this.gl&&(this.filler=new Xn(e))}begin(){let e=this.gl;if(!e||!this.ext)return null;let t=e.getParameter(this.ext.GPU_DISJOINT_EXT);for(;this.pending.length&&e.getQueryParameter(this.pending[0],e.QUERY_RESULT_AVAILABLE);){let n=this.pending.shift();t||$n(this.gpuMs,e.getQueryParameter(n,e.QUERY_RESULT)/1e6),this.free.push(n)}if(this.pending.length>6)return null;this.filler&&(this.filler.run(),this.filler.ms&&$n(this.fillMs,this.filler.ms));let n=this.free.pop()??e.createQuery();return e.beginQuery(this.ext.TIME_ELAPSED_EXT,n),n}end(e){e&&this.gl&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.pending.push(e))}cpu(e){$n(this.cpuMs,e)}reset(){this.gpuMs.length=this.cpuMs.length=this.fillMs.length=0}stats(){let e=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length,r=e=>n?t[Math.min(n-1,Math.floor(e*n))]:NaN;return{n,median:+r(.5).toFixed(3),p90:+r(.9).toFixed(3),mean:n?+(t.reduce((e,t)=>e+t,0)/n).toFixed(3):NaN}};return{gpu:e(this.gpuMs),cpu:e(this.cpuMs),fill:e(this.fillMs)}}},$n=(e,t)=>{e.push(t),e.length>600&&e.splice(0,e.length-600)},er=-230,tr=2.4,nr=3.6,rr=45,ir=-30,ar=200,or=(e,t,n)=>e<t?t:e>n?n:e;function M(e){return rr*Math.cos(or((e-ir)/ar,-1,1)*(Math.PI/2))}function sr(e){let t=(e-ir)/ar;return t<=-1||t>=1?0:-45*Math.sin(Math.PI/2*t)*(Math.PI/2)/ar}function cr(e){return Math.atan(sr(e))}function N(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function lr(e,t,n=0){return(Math.sin(e*.031+t*.017+n*1.7)*.5+Math.sin(e*.073-t*.051+n*3.1)*.3+Math.sin(e*.19+t*.23+n)*.2)*.5+.5}var P={plain:0,foliage:1,planks:2,roof:3,shoji:4,glass:5,grass:6,skin:7,cloth:8,bark:9,metal:10,ground:11,butterfly:12,stone:13,lantern:14,hair:15,guard:16,leafCard:17,mote:18,distant:19,flower:20,fringeCard:21,lacquer:22,sign:23,signGlow:24,plaster:25,deck:26,straw:27,linen:28,glow:30,fire:31},F={sky:0,ground:1,water:2,berm:3,grass:4,rice:5,tree:6,house:7,pole:8,wire:9,fence:10,sign:11,pier:12,rider:13,hair:14,hills:15,flower:16,butterfly:17,skin:18,eye:19,boat:20,motor:21,top:22,shorts:23,hat:24},ur=new T;function I(e,t,n=0,r=0){let i=e.attributes.position.count;if(!e.index){let t=new Uint32Array(i);for(let e=0;e<i;e++)t[e]=e;e.setIndex(new f(t,1))}for(let n of Object.keys(e.attributes))n!==`position`&&n!==`normal`&&n!==`uv`&&(n!==`color`||t!==null)&&e.deleteAttribute(n);if(e.attributes.normal||e.computeVertexNormals(),e.attributes.uv||e.setAttribute(`uv`,new f(new Float32Array(i*2),2)),t!==null){ur.set(t);let n=new Float32Array(i*3);for(let e=0;e<i;e++)n[e*3]=ur.r,n[e*3+1]=ur.g,n[e*3+2]=ur.b;e.setAttribute(`color`,new f(n,3))}return e.setAttribute(`aMat`,new f(new Float32Array(i).fill(n),1)),e.setAttribute(`aWind`,new f(new Float32Array(i).fill(r),1)),e.clearGroups(),e.morphAttributes={},e}function dr(e,t,n,r,i=2){let a=e.attributes.position,o=e.attributes.aWind;for(let e=0;e<a.count;e++){let s=Math.min(1,Math.max(0,(a.getY(e)-t)/(n-t)));o.setX(e,s**+i*r)}return e}var fr=new we,pr=new E,mr=new De,hr=new O,gr=new O;function L(e,t,n,r,i=0,a=0,o=0,s=1,c=s,l=s){return mr.set(i,a,o,`YXZ`),pr.setFromEuler(mr),fr.compose(hr.set(t,n,r),pr,gr.set(s,c,l)),e.applyMatrix4(fr),e}function R(e,t,n,r,i=0){return I(new te(e,t,n),r,i)}function _r(e,t,n,r,i=0){let a=new te(e,t,n),o=a.attributes.uv,s=a.attributes.normal;for(let r=0;r<o.count;r++){let i=Math.abs(s.getX(r)),a=Math.abs(s.getY(r)),c=i>.5?n:e,l=a>.5?n:t;o.setXY(r,o.getX(r)*c,o.getY(r)*l)}return I(a,r,i)}function z(e,t,n,r,i=0,a=8){return I(new he(e,t,n,a,1),r,i)}function vr(e,t,n=0,r=12,i=8){return I(new Ne(e,r,i),t,n)}var yr=new O(0,1,0),br=new O;function B(e,t,n,r,i=0,a=6,o=n){br.subVectors(t,e);let s=br.length(),c=new he(o,n,s,a,1);return c.translate(0,s/2,0),pr.setFromUnitVectors(yr,br.normalize()),fr.compose(e,pr,gr.set(1,1,1)),c.applyMatrix4(fr),I(c,r,i)}function xr(e,t,n,r,i,a=12){let o=[],s=new O,c=new O;for(let l=0;l<a;l++){let u=l/a,d=(l+1)/a;s.lerpVectors(e,t,u).y-=n*4*u*(1-u),c.lerpVectors(e,t,d).y-=n*4*d*(1-d),o.push(B(s.clone(),c.clone(),r,i,P.metal,4))}return o}function Sr(e){let t=i(e,!1);if(!t)throw Error(`mergeGeometries failed (attribute mismatch)`);for(let t of e)t.dispose();return t}function Cr(e,t,n,r){let i=new ae(e,t);i.deleteAttribute(`uv`),i.deleteAttribute(`normal`),i=o(i);let a=i.attributes.position,s=new O;for(let t=0;t<a.count;t++){s.fromBufferAttribute(a,t);let i=Math.sin(s.x*1.7/e+r)*Math.sin(s.y*2.3/e+r*1.3)*Math.sin(s.z*1.9/e+r*.7),o=Math.sin(s.x*4.1/e+r*2.1)*Math.sin(s.z*3.7/e-r);s.multiplyScalar(1+n*(i*.7+o*.3)),a.setXYZ(t,s.x,s.y,s.z)}return i.computeVertexNormals(),i}function wr(e,t,n,r=1){let i=e.attributes.position,a=e.attributes.normal,o=new O,s=new O;for(let e=0;e<i.count;e++)o.fromBufferAttribute(i,e).sub(t),o.y*=r,o.normalize(),s.fromBufferAttribute(a,e).lerp(o,n).normalize(),a.setXYZ(e,s.x,s.y,s.z);return e}var Tr=[[[58,-181],[64,-172],[71,-158],[77,-140],[82,-126],[86,-104],[89,-78],[91,-50],[93,-20],[95,15],[97,50],[98,74]],[[5.5,38],[14,42],[26,48],[40,56],[54,64],[68,72],[84,74],[98,74]],[[5.5,-120],[20,-117],[38,-121],[60,-128],[82,-126]]].map(e=>e.map(([e,t])=>[M(t)+e,t])),Er=[[82.5,-124],[70,78]];function Dr(e,t,n=8){let r=n;for(let i of Tr)for(let a=0;a+1<i.length;a++){let[o,s]=i[a],[c,l]=i[a+1];if(Math.min(o,c)-n>e||Math.max(o,c)+n<e||Math.min(s,l)-n>t||Math.max(s,l)+n<t)continue;let u=c-o,d=l-s,f=Math.max(0,Math.min(1,((e-o)*u+(t-s)*d)/(u*u+d*d))),p=Math.hypot(e-o-u*f,t-s-d*f);p<r&&(r=p)}return r}var Or={uGrassFar:{value:new Ce(22,50,100,140)},uGrassK:{value:1},uFlowerFar:{value:new je(70,95)},uLeafDeep:{value:new O(.2,.4,.42)},uLeafLit:{value:new O(1.55,1.5,.78)},uLeafHi:{value:.6},uGrassBack:{value:.55},uGrassWave:{value:.34}},kr=`
vec3 windOffset(vec3 wp, float w){
  vec2 d = uWindDir;
  float along = dot(wp.xz, d);
  float wave = sin(along * 0.22 - uTime * 2.1) * 0.5 + 0.5;
  wave = wave * wave;
  float flutter = sin(uTime * 3.3 + dot(wp.xz, vec2(1.7, 2.3))) * 0.12;
  float gust = vnoise(wp.xz * 0.03 - d * uTime * 0.35);
  float k = 0.22 + wave * 0.55 + gust * 0.35 + flutter;
  vec3 o = vec3(d.x, 0.0, d.y) * k * w * 0.34;
  o.y = -w * k * k * 0.08;
  return o;
}
// Broad gust waves rolling across a field (~70 m apart, ~6 m/s, bent by noise): 0..1.
float fieldWave(vec2 xz){
  float along = dot(xz, uWindDir);
  float across = dot(xz, vec2(-uWindDir.y, uWindDir.x));
  float w = sin(along * 0.09 - uTime * 0.55 + vnoise(vec2(across * 0.025, along * 0.01)) * 3.0);
  return smoothstep(0.2, 1.0, w);
}
vec3 pushOffset(vec3 wp, float w){
  if (uPush.w <= 0.0) return vec3(0.0);
  vec2 pd = wp.xz - uPush.xy;
  float pl = length(pd);
  float pf = (1.0 - smoothstep(uPush.z * 0.35, uPush.z, pl)) * uPush.w * min(w, 1.0);
  return vec3(pd.x / max(pl, 1e-3) * pf * 0.45, -pf * 0.12, pd.y / max(pl, 1e-3) * pf * 0.45);
}
`,Ar=`
uniform vec4 uGrassFar;
uniform float uGrassK;
uniform vec2 uFlowerFar;
uniform vec3 uLeafDeep;
uniform vec3 uLeafLit;
uniform float uLeafHi;
uniform float uGrassBack;
uniform float uGrassWave;
`,jr=`
${Lt}
${Ar}
${kr}
in vec2 aEdge;
in vec4 aOff;   // world x, y, z, yaw
in vec4 aVar;   // height (m), width scale, hue 0..1, rank 0..1
out vec3 vWPos;
out vec3 vN;
// Centroid: with 4x MSAA a sliver blade's pixel centre can lie off the triangle, and vTip
// extrapolated there (tip squared drives the sun tint) printed saturated yellow specks.
centroid out vec3 vCol;
centroid out float vTip;
centroid out float vHue;
centroid out float vWave;
void main(){
  vec3 root = aOff.xyz;
  float d = distance(root, cameraPosition);
  // Density by distance: an instance whose rank is above the local density folds into the ground.
  float dens = uGrassK * (1.0 - 0.65 * smoothstep(uGrassFar.x, uGrassFar.y, d)
                              - 0.23 * smoothstep(uGrassFar.y, uGrassFar.z, d)
                              - 0.12 * smoothstep(uGrassFar.z, uGrassFar.w, d));
  float keep = smoothstep(aVar.w, aVar.w + 0.07, dens) * smoothstep(0.4, 1.3, d);
  float h = aVar.x * keep;
  // Thinned far off, so the blades that stay grow wider and keep the field's cover.
  float wd = aVar.y * (1.0 + d * 0.022);
  float c = cos(aOff.w), s = sin(aOff.w);
  mat2 rot = mat2(c, s, -s, c);
  vec3 q = position * h;
  q.xz += aEdge * h * wd;
  q.xz = rot * q.xz;
  vec3 wp = root + q;
  float tip = clamp(position.y, 0.0, 1.0);
  float w = pow(tip, 1.5) * h;
  float fw = fieldWave(root.xz);
  wp += windOffset(wp, w) * (1.0 + fw * 0.9) + vec3(uWindDir.x, 0.0, uWindDir.y) * fw * w * 0.12;
  wp += pushOffset(wp, w * 2.0);
  vec2 nxz = rot * normal.xz;
  vN = normalize(vec3(nxz.x, normal.y, nxz.y));
  vWPos = wp;
  vCol = color;
  vTip = tip;
  vHue = aVar.z;
  vWave = fw;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  if (keep < 0.01) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,Mr=e=>`{
    float kN = smoothstep(0.55, 0.8, uSunDir.y) * (1.0 - uNight) * (${e});
    vec3 gN = col * vec3(0.76, 1.0, 1.2);
    float lA = dot(col, vec3(0.2126, 0.7152, 0.0722)), lB = dot(gN, vec3(0.2126, 0.7152, 0.0722));
    col = mix(col, gN * (lA / max(lB, 1e-5)), kN);
  }`,Nr=`
${Lt}
${Rt}
${Ar}
in vec3 vWPos;
in vec3 vN;
centroid in vec3 vCol;
centroid in float vTip;
centroid in float vHue;
centroid in float vWave;
void main(){
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  // Soft up-facing normals: the field shades as painted drifts, not blade by blade.
  vec3 Ns = normalize(mix(N, vec3(0.0, 1.0, 0.0), 0.55));
  vec3 base = vCol * mix(vec3(0.84, 0.98, 1.06), vec3(1.1, 1.06, 0.84), vHue);
  // Big painted drifts: warmer yellow-green swathes and cooler blue-green hollows.
  float pn = vnoise(vWPos.xz * 0.045 + 3.1);
  base *= mix(vec3(0.86, 0.97, 1.06), vec3(1.07, 1.05, 0.88), smoothstep(0.35, 0.75, pn));
  // Travelling gust bands lift the leaning tips.
  float wv = sin(dot(vWPos.xz, uWindDir) * 0.22 - uTime * 2.1) * 0.5 + 0.5;
  base *= 1.0 + (smoothstep(0.55, 1.0, wv) * 0.6 + vWave) * vTip * uGrassWave;
  gFastShadow = true;
  float sv = shadowVis(vWPos, Ns);
  float ndl = dot(Ns, uSunDir);
  float lit = smoothstep(-0.12, 0.2, ndl + (vTip - 0.5) * 0.3) * sv;
  // A low sun warms the tips; the blades' body keeps its green (the light's level, part of its hue).
  float sunL = dot(uSunColor, vec3(0.2126, 0.7152, 0.0722));
  vec3 cLit = base * mix(vec3(sunL), uSunColor, 0.38 + 0.55 * vTip * vTip);
  vec3 cSh = base * uShadowTint * vec3(0.92, 1.0, 1.05);
  // Shade keeps the grass's own green (a low sun behind a slope otherwise leaves grey tufts).
  float lS = dot(cSh, vec3(0.2126, 0.7152, 0.0722));
  cSh = max(mix(vec3(lS), cSh, 1.35), 0.0);
  vec3 col = mix(cSh, cLit, lit);
  // Darker down among the roots, bright tips.
  col *= mix(0.6, 1.0, smoothstep(0.0, 0.6, vTip));
  col += base * uSkyMid * 0.16;
  // Sunlight through the blades when looking toward the sun (tips glow yellow-green).
  vec3 V = normalize(cameraPosition - vWPos);
  float back = pow(max(dot(-V, uSunDir), 0.0), 3.0);
  col += base * uSunColor * vec3(0.9, 1.0, 0.5) * back * vTip * uGrassBack * sv;
  col *= 1.0 - 0.2 * uNight;
  ${Mr(`1.0`)}
  col = applyFog(col, vWPos);
  writeOut(col, Ns, -1.0);
}
`,Pr=`
${Lt}
out vec3 vWPos;
out vec3 vN;
centroid out vec3 vCol;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWPos = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vCol = color;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Fr=`
${Lt}
${Rt}
${Ar}
in vec3 vWPos;
in vec3 vN;
centroid in vec3 vCol;
void main(){
  gFoot = max(length(dFdx(vWPos)), length(dFdy(vWPos)));
  vec3 N = normalize(vN);
  vec3 base = vCol;
  // Worn footpaths are painted warm into the vertex colour: they keep it.
  // A ratio, so the shade pools' darkening doesn't read as path.
  float pathK = smoothstep(-0.085, -0.015, (base.r - base.g) / (base.r + base.g + 0.02));
  // From the bay a worn path is a thin pale scribble down the hill: far off it melts into the grass.
  // Below 4 m the warm paint is a headland foot's sand ramp, which stays sand from the bay.
  float pathFar = smoothstep(0.25, 1.0, gFoot) * 0.8 * smoothstep(4.0, 6.0, vWPos.y);
  // Grey-brown rock paint (far less saturated than the tan path) stays rock from the bay.
  float sat = (max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b))) / max(base.r, 1e-3);
  pathFar *= smoothstep(0.4, 0.5, sat);
  base = mix(base, vec3(0.105, 0.26, 0.07), pathK * pathFar);
  pathK *= 1.0 - pathFar;
  float pn = vnoise(vWPos.xz * 0.045 + 3.1);
  vec3 g = base * mix(vec3(0.86, 0.97, 1.06), vec3(1.07, 1.05, 0.88), smoothstep(0.35, 0.75, pn));
  float big = vnoise(vWPos.xz * 0.011 + 7.0) * 0.65 + vnoise(vWPos.xz * 0.027 + 2.0) * 0.35;
  g *= mix(vec3(0.5, 0.68, 0.8), vec3(1.06, 1.06, 0.86), smoothstep(0.3, 0.7, big));
  // Hillside-scale patches (a few hundred metres): darker cool hollows and warm dry crests, so the
  // slope reads as light and shade from the water instead of one even green.
  float huge = vnoise(vWPos.xz * 0.0045 + 13.0) * 0.7 + vnoise(vWPos.xz * 0.009 + 5.0) * 0.3;
  g *= mix(vec3(0.7, 0.8, 0.86), vec3(1.1, 1.05, 0.84), smoothstep(0.28, 0.72, huge));
  float mid = vnoise(vWPos.xz * 0.06 + 1.7);
  g *= mix(vec3(0.8, 0.88, 0.95), vec3(1.05, 1.04, 0.92), smoothstep(0.25, 0.75, mid));
  // Strokes along the contour (the slope's level direction), small near and broad far.
  // On two fixed world axes blended by which way the slope faces: rotating the coordinates by the
  // normal (hundreds of metres from the origin) jumped the stroke phase at every grid triangle and
  // drew chevrons up the steep ground.
  float cx = N.x * N.x, cz = (abs(N.z) + 0.25) * (abs(N.z) + 0.25);
  float wa = smoothstep(0.3, 0.7, cx / (cx + cz));
  // One pair of lookups wherever the slope faces one way (most of the screen), both in the blend.
  float s1 = 0.0, s2 = 0.0;
  if (wa < 0.999) {
    s1 = vnoise(vWPos.xz * vec2(0.42, 2.1));
    s2 = vnoise(vWPos.xz * vec2(0.08, 0.42) + 11.0);
  }
  if (wa > 0.001) {
    s1 = mix(s1, vnoise(vWPos.zx * vec2(0.42, 2.1) + 5.3), wa);
    s2 = mix(s2, vnoise(vWPos.zx * vec2(0.08, 0.42) + 17.0), wa);
  }
  float k1 = 1.0 - smoothstep(0.12, 0.5, gFoot);
  float k2 = 1.0 - smoothstep(1.2, 4.0, gFoot);
  float st = (s1 - 0.5) * 0.42 * k1 + (s2 - 0.5) * 0.36 * k2;
  g *= 1.0 + st;
  // Flecks of lime tips and dark tufts where the blades thin out. A fleck is under a metre across:
  // gone while it still spans several pixels, else it shimmers into bright squares from the bay.
  float fl = vnoise(vWPos.xz * 1.3 + vec2(s1 * 1.5, 0.0));
  float kf = 1.0 - smoothstep(0.025, 0.07, gFoot);
  g = mix(g, g * vec3(1.22, 1.2, 0.78), smoothstep(0.7, 0.8, fl) * kf * 0.5);
  g = mix(g, g * vec3(0.62, 0.74, 0.82), smoothstep(0.3, 0.2, fl) * kf * 0.5);
  // Up the hill: a patchwork of fields in warped, rotated cells, divided by soft hedge bands.
  // Not on the island (centre -200, -20, radius 38): heath there, no fields.
  float hill = smoothstep(4.0, 12.0, vWPos.y) * (1.0 - pathK) * smoothstep(48.0, 62.0, length(vWPos.xz - vec2(-200.0, -20.0)));
  vec2 w = vec2(dot(vWPos.xz, vec2(0.94, 0.34)), dot(vWPos.xz, vec2(-0.34, 0.94)));
  w += vec2(3.5 * sin(w.y * 0.043 + 1.0), 3.0 * sin(w.x * 0.061 + 2.0));
  if (hill > 0.0) {
    vec2 sz = vec2(46.0, 34.0);
    vec2 cP = floor(w / sz), fP = w / sz - cP;
    float t = hash12(cP + 0.37);
    vec3 tone = t < 0.28 ? vec3(1.14, 1.1, 0.84) : t < 0.52 ? vec3(0.72, 0.84, 0.9) : t < 0.64 ? vec3(1.26, 1.12, 0.7) : t < 0.8 ? vec3(0.9, 0.98, 0.94) : vec3(1.04, 1.04, 1.0);
    float rows = 0.5 + 0.5 * sin(dot(w, t < 0.3 ? vec2(0.0, 1.9) : vec2(1.9, 0.0)));
    tone *= 1.0 + (rows - 0.5) * 0.1 * step(t, 0.64) * k2;
    g *= mix(vec3(1.0), tone, hill);
    vec2 sideX = vec2(fP.x < 0.5 ? cP.x : cP.x + 1.0, cP.y), sideY = vec2(cP.x, fP.y < 0.5 ? cP.y : cP.y + 1.0);
    float dX = min(fP.x, 1.0 - fP.x) * sz.x, dY = min(fP.y, 1.0 - fP.y) * sz.y;
    float onX = step(hash12(sideX + 5.1), 0.62), onY = step(hash12(sideY + 9.3), 0.55);
    // Field boundaries: a band of a few metres in world units (never held to a pixel width, which
    // drew a network of dark cracks from the bay), soft-edged, a deep cool green rather than ink,
    // its contrast easing off with distance so far fields are divided by tone, not by lines.
    float bush = vnoise(w * 0.35) * 0.9 + 0.3;
    float wx = 2.6 * bush + 0.8, wy = 2.6 * bush + 0.8;
    float hx = onX * (1.0 - smoothstep(0.0, wx, dX)), hy = onY * (1.0 - smoothstep(0.0, wy, dY));
    float gap = smoothstep(0.1, 0.3, vnoise(w * 0.09 + 4.0));
    float far = smoothstep(0.12, 0.7, gFoot);
    float hed = max(hx, hy) * gap * hill * smoothstep(0.035, 0.11, gFoot) * mix(0.5, 0.1, far);
    g = mix(g, g * vec3(0.52, 0.66, 0.68) * (0.85 + 0.25 * bush), hed);
  }
  g = mix(g, base * (0.9 + 0.2 * s1), pathK);
  // Full shadow filtering only where a pixel is small enough to show its stair steps.
  gFastShadow = gFoot > 0.12;
  float sv = shadowVis(vWPos, N);
  float ndl = dot(N, uSunDir);
  float lit = smoothstep(-0.06, 0.22, ndl + st * 0.4) * sv;
  float sunL = dot(uSunColor, vec3(0.2126, 0.7152, 0.0722));
  vec3 cLit = g * mix(vec3(sunL), uSunColor, mix(0.38, 1.0, pathK)) * mix(0.86, 1.0, pathK);
  cLit += g * uSunColor * 0.22 * smoothstep(0.45, 0.85, ndl) * (1.0 - pathK);
  vec3 cSh = g * uShadowTint * vec3(0.86, 1.0, 1.12);
  vec3 col = mix(cSh, cLit, lit);
  col += g * uSkyMid * 0.1 * (N.y * 0.5 + 0.5);
  col *= 1.0 - 0.15 * uNight;
  // Pale sand and worn paths take the evening light like the beach (src/water/beach.ts).
  col *= mix(1.0, 0.62 - 0.27 * uStars, uNight * pathK);
  ${Mr(`1.0 - pathK`)}
  col = applyFog(col, vWPos);
  writeOut(col, N, uMask);
}
`,Ir=`
${Lt}
in float aMat;
in float aWind;
out vec3 vWPos;
out vec3 vN;
centroid out vec3 vCol;
out vec2 vUv;
flat out int vMat;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  int mt = int(aMat + 0.5);
  if (aWind > 0.0) {
    // The crown sways as a whole with the gusts; leaf cards flutter on top of that.
    float ph = dot(wp.xz, vec2(0.11, 0.07));
    float gust = vnoise(wp.xz * 0.02 - uWindDir * uTime * 0.3);
    float sway = sin(uTime * 1.1 + ph) * 0.55 + sin(uTime * 2.3 + ph * 1.7) * 0.2 + gust * 0.85;
    wp.xz += uWindDir * sway * aWind * 0.14;
    float card = (mt == 17 || mt == 21) ? 1.0 : 0.0;
    float fp = dot(wp.xyz, vec3(2.1, 1.3, 1.7));
    wp.xyz += vec3(sin(uTime * 4.7 + fp), sin(uTime * 5.3 + fp * 1.3), cos(uTime * 4.1 + fp * 0.7)) * aWind * 0.022 * card;
  }
  vN = normalize(mat3(modelMatrix) * normal);
  // Far off the cards thin to a few pixels and a crown read as a stick: its solid leafy masses
  // swell out to the cards' shell with distance, so a far crown is always a full mass.
  if (mt == 1) wp.xyz += vN * 0.6 * smoothstep(40.0, 100.0, distance(wp.xyz, cameraPosition));
  vWPos = wp.xyz;
  vCol = color;
  vUv = uv;
  vMat = mt;
  gl_Position = projectionMatrix * viewMatrix * wp;
  if (mt == 21 && uNoFringe > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,Lr=`
${Lt}
${Rt}
${Ar}
in vec3 vWPos;
in vec3 vN;
centroid in vec3 vCol;
in vec2 vUv;
flat in int vMat;
void main(){
  gFoot = max(length(dFdx(vWPos)), length(dFdy(vWPos)));
  vec3 N = normalize(vN);
  vec3 base = vCol;
  if (vMat == 9) {
    // Bark: vertical streaks, inked like the other wood.
    if (!gl_FrontFacing) N = -N;
    base *= 0.85 + 0.3 * vnoise(vec2(vWPos.x * 3.0 + vWPos.z * 3.0, vWPos.y * 0.8));
    vec3 c = toon(base, N, vWPos, 0.0, 1.1, 0.3, 0.03);
    writeOut(applyFog(c, vWPos), N, 1.0);
    return;
  }
  float tone = 0.32, lvar = 0.5;
  if (vMat == 17 || vMat == 21) {
    vec4 lt = texture(uLeafTex, vUv);
    // In the small mips a card's coverage averages well under 0.5: with a fixed cut the canopy
    // dissolved at distance and left the bare limbs. The cut eases down as the card shrinks on
    // screen, so a far crown keeps its mass (its silhouette is still the cards' scalloped edge).
    float cut = mix(0.5, 0.18, smoothstep(0.04, 0.35, gFoot));
    float a = clamp((lt.a - cut) / max(fwidth(lt.a), 1e-3) + 0.5, 0.0, 1.0);
    if (a < 0.02) discard;
    // Cards brushing past the lens fade out through coverage.
    gAlpha = a * smoothstep(0.3, 1.0, distance(vWPos, cameraPosition));
    tone = lt.r;
    lvar = lt.g;
  } else {
    if (!gl_FrontFacing) N = -N;
    // Solid crown masses painted with the atlas leaves in two overlapping world-space layers
    // (textureGrad keeps the mip choice continuous across the fract() wrap: no seams), so the
    // volume under the cards reads as more leaves, never as a smooth ball.
    vec3 an = abs(N);
    vec2 wp = (an.y > 0.55 ? vWPos.xz : (an.x > an.z ? vWPos.zy : vWPos.xy)) * 1.35;
    vec2 wq = mat2(0.8, -0.6, 0.6, 0.8) * wp * 1.6 + 3.7;
    vec2 cA = vec2(0.0, 0.5), cB = vec2(0.5, 0.0);
    vec4 la = textureGrad(uLeafTex, cA + fract(wp) * 0.5, dFdx(wp) * 0.5, dFdy(wp) * 0.5);
    vec4 lb = textureGrad(uLeafTex, cB + fract(wq) * 0.5, dFdx(wq) * 0.5, dFdy(wq) * 0.5);
    float ka = smoothstep(0.35, 0.65, la.a), kb = smoothstep(0.35, 0.65, lb.a);
    // Far off the leaves average out: settle to a mid tone instead of the dark gaps' value.
    float far = smoothstep(0.08, 0.5, gFoot);
    tone = mix(mix(mix(0.1, lb.r * 0.85, kb), la.r, ka), 0.45, far);
    lvar = mix(lb.g, la.g, ka);
  }
  gFastShadow = true;
  float sv = shadowVis(vWPos, N);
  float ndl = dot(N, uSunDir);
  float t = ndl + (tone - 0.5) * 0.55 + (lvar - 0.5) * 0.16;
  float lit = smoothstep(-0.02, 0.14, t) * sv;
  float mid = smoothstep(-0.6, -0.32, t);
  // Painted volume: dark teal-green pockets, a mid green, lime on the sunlit shell.
  vec3 cDeep = vec3(base.r * uLeafDeep.x, base.g * uLeafDeep.y, base.g * uLeafDeep.z + base.b * 0.25);
  vec3 cMid = base * vec3(0.8, 0.92, 0.96);
  // The painted shade tones are noon's: they follow the scene's shade level and hue from there
  // (noon's shadow tint has luma 0.28 and that hue), as the ground's shade does, so crowns dim and
  // cool with the evening instead of glowing cyan over dark fields.
  vec3 lumW = vec3(0.2126, 0.7152, 0.0722);
  float shL = dot(uShadowTint, lumW);
  vec3 amb = pow(shL / 0.283, 0.9) * mix(vec3(1.0), uShadowTint / max(shL, 1e-3) / vec3(0.788, 0.986, 1.777), 0.6);
  float sunL = dot(uSunColor, lumW);
  // A low key light colours the shade too (gold, rose, moon blue): the teal pockets stay green.
  amb *= mix(vec3(1.0), uSunColor / max(sunL, 1e-3), 0.6 * uKeyHue);
  cDeep.b = mix(cDeep.b, base.g * uLeafDeep.x + base.b * 0.25, uKeyHue);
  cDeep *= amb;
  cMid *= amb;
  vec3 cLit = base * uLeafLit * mix(vec3(sunL), uSunColor, mix(0.42, 0.9, uKeyHue));
  vec3 col = mix(cDeep, cMid, mid);
  col = mix(col, cLit, lit);
  // Each leaf's sunlit edge: a crisp bright touch on the light side of the crown. Far off a leaf
  // is a pixel or less: its touch (and the back-light) became lone lime specks that blinked frame
  // to frame on the hills and the island, so both fade out with the pixel footprint.
  float nearLeaf = 1.0 - smoothstep(0.03, 0.18, gFoot);
  float hi = lit * smoothstep(0.7, 0.95, tone) * smoothstep(0.2, 0.7, ndl) * nearLeaf;
  col = mix(col, base * uLeafLit * vec3(1.35, 1.35, 1.2) * uSunColor, hi * uLeafHi);
  // Sunlight through the leaves at the silhouette, looking toward the sun.
  vec3 V = normalize(cameraPosition - vWPos);
  float back = pow(max(dot(-V, uSunDir), 0.0), 4.0) * (1.0 - smoothstep(0.1, 0.8, ndl));
  col += base * vec3(0.6, 0.8, 0.2) * uSunColor * back * 0.6 * sv * mix(0.25, 1.0, nearLeaf);
  // ...and no far leaf lit brighter than the crown's own sunlit tone.
  col = min(col, mix(vec3(64.0), cLit * 1.12 + 0.002, 1.0 - nearLeaf));
  // Sky fill on the upper shell, a touch of warm bounce underneath.
  col += base * uSkyMid * 0.1 * max(N.y, 0.0) + base * vec3(0.05, 0.035, 0.0) * max(-N.y, 0.0);
  col *= 1.0 - 0.15 * uNight;
  col = applyFog(col, vWPos);
  writeOut(col, N, -1.0);
}
`,Rr=`
${Lt}
${Ar}
${kr}
in float aPart;
in float aWind;
in vec4 aOff;   // world x, y, z, yaw
in vec4 aTint;  // petal tint rgb, scale
out vec3 vWPos;
out vec3 vN;
centroid out vec3 vCol;
out vec2 vUv;
flat out int vPart;
void main(){
  float d = distance(aOff.xyz, cameraPosition);
  float k = aTint.w * (1.0 - smoothstep(uFlowerFar.x, uFlowerFar.y, d)) * smoothstep(0.25, 0.8, d);
  float c = cos(aOff.w), s = sin(aOff.w);
  mat2 rot = mat2(c, s, -s, c);
  vec3 q = position * k;
  q.xz = rot * q.xz;
  vec3 wp = aOff.xyz + q;
  float w = aWind * k;
  wp += windOffset(wp, w) * 0.85 + pushOffset(wp, w * 2.5);
  vec2 nxz = rot * normal.xz;
  vN = normalize(vec3(nxz.x, normal.y, nxz.y));
  vWPos = wp;
  int part = int(aPart + 0.5);
  vCol = (part >= 1 && part <= 5) ? color * aTint.rgb : color;
  vUv = uv;
  vPart = part;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  if (k < 0.01) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,zr=`
${Lt}
${Rt}
${Ar}
in vec3 vWPos;
in vec3 vN;
centroid in vec3 vCol;
in vec2 vUv;
flat in int vPart;
// Petal outline of each bloom kind: > 0 inside (in uv units), r = distance from the centre.
float petalEdge(int p, vec2 d, out float r){
  r = length(d);
  float th = atan(d.y, d.x);
  if (p == 1) return 0.2 + 0.26 * pow(abs(cos(th * 6.0)), 0.55) - r;
  if (p == 2) return 0.34 + 0.12 * cos(th * 5.0) - r;
  if (p == 3) return 0.28 + 0.16 * cos(th * 4.0) - r;
  if (p == 4) return 0.4 + 0.05 * sin(th * 9.0) + 0.03 * sin(th * 23.0) - r;
  return 0.09 + 0.38 * pow(0.5 + 0.5 * cos(th * 5.0), 2.6) - r;
}
void main(){
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 base = vCol;
  int p = vPart;
  float petal = 0.0;
  if (p == 6) {
    vec4 lt = texture(uLeafTex, vUv);
    float a = clamp((lt.a - 0.5) / max(fwidth(lt.a), 1e-3) + 0.5, 0.0, 1.0);
    if (a < 0.02) discard;
    gAlpha = a;
    base *= mix(0.55, 1.35, lt.r);
  } else if (p >= 1) {
    vec2 d = vUv - 0.5;
    float r;
    float e = petalEdge(p, d, r);
    float a = clamp(e / max(fwidth(e), 1e-4) + 0.5, 0.0, 1.0);
    if (a < 0.02) discard;
    gAlpha = a;
    petal = 1.0;
    // Painted petals: lighter toward the rim, a darker throat; daisies and stars get a golden eye.
    base *= 0.8 + 0.35 * smoothstep(0.05, 0.4, r);
    if (p == 1 || p == 5) base = mix(vec3(0.95, 0.55, 0.05), base, smoothstep(0.08, 0.115, r));
    if (p == 2) base = mix(vec3(0.07, 0.03, 0.03), base, smoothstep(0.05, 0.09, r));
    if (p == 4) base *= 0.85 + 0.3 * hash12(floor(vUv * 9.0));
    N = normalize(mix(N, vec3(0.0, 1.0, 0.0), 0.5));
  }
  gFastShadow = true;
  float sv = shadowVis(vWPos, N);
  float ndl = dot(N, uSunDir);
  float lit = smoothstep(-0.2, 0.25, ndl) * sv;
  vec3 cSh = base * uShadowTint * mix(1.0, 1.15, petal);
  vec3 col = mix(cSh, base * uSunColor, lit);
  col += base * uSkyMid * 0.1;
  vec3 V = normalize(cameraPosition - vWPos);
  col += base * uSunColor * pow(max(dot(-V, uSunDir), 0.0), 3.0) * 0.4 * sv;
  if (p == 0) col *= mix(0.6, 1.0, smoothstep(0.0, 0.3, vUv.y));
  col *= 1.0 - 0.2 * uNight;
  col = applyFog(col, vWPos);
  writeOut(col, N, -1.0);
}
`,Br=()=>({...A,...Or,uId:{value:0},uMask:{value:-1}});function Vr(){let e=new Be({glslVersion:g,uniforms:{...Br(),uId:{value:F.grass}},vertexShader:jr,fragmentShader:Nr,vertexColors:!0,side:2});return e.name=`meadow`,e}function Hr(){let e=new Be({glslVersion:g,uniforms:{...Br(),uId:{value:F.ground},uMask:{value:.08}},vertexShader:Pr,fragmentShader:Fr,vertexColors:!0});return e.name=`field`,e}function Ur(){let e=new Be({glslVersion:g,uniforms:{...Br(),uId:{value:F.tree}},vertexShader:Ir,fragmentShader:Lr,vertexColors:!0,side:2,alphaToCoverage:!0});return e.name=`foliage`,e}function Wr(){let e=new Be({glslVersion:g,uniforms:{...Br(),uId:{value:F.flower}},vertexShader:Rr,fragmentShader:zr,vertexColors:!0,side:2,alphaToCoverage:!0});return e.name=`flowers`,e}var V={x:-200,z:-20,r:38,top:15},Gr={x:V.x+3,z:V.z-2},Kr=-5.6,qr=-1.4;function Jr(e){return-28-4*Math.sin(e*.021+.6)-2*Math.sin(e*.057)}function Yr(e,t){let n=M(t)+e;if(e>=3.6){let r=58*N(6,210,e)**1.15+16*N(200,650,e),i=(lr(n,t,1)-.5)*9*N(12,70,e)+(lr(n*2.3,t*2.3,4)-.5)*2.2*N(8,30,e);return .22*N(nr,6,e)+r+i}if(e>=-5.6)return 0;if(e>=-7)return qr*((Kr-e)/1.4000000000000004)**.7;let r=Jr(t);if(e>=r){let t=(e-r)/(-7-r);return-3+(qr- -3)*(.55*t+.45*t*t)}let i=r-e,a=Math.min(i,34)*.07,o=Math.max(0,i-34)*.12,s=(lr(n*1.7,t*1.7,7)-.5)*.5*N(4,20,i);return-3.02-Math.min(26,a+o)+s}function Xr(e,t,n,r,i,a,o){let s=10*Math.sin(e*.021+o)+5*Math.sin(e*.067+o*2),c=(t-n-s)/r,l=N(i-30,140,e);return-17+(a+16)*l**.55*N(i-40,i+20,e)+(lr(e,t,o)-.5)*8-Math.abs(c)**1.6*(a*.9+10)}function Zr(e,t){return Math.max(Xr(e,t,262,62,-190,52,1.3),Xr(e,t,-298,58,-165,44,4.1))}function Qr(e,t){let n=e-V.x,r=t-V.z,i=Math.atan2(r,n),a=Math.hypot(n,r)/(1+.14*Math.sin(3*i+1)+.07*Math.sin(7*i+2.2));if(a>80)return-100;let o=18*(1-N(4,V.r,a))**.6,s=-10*N(V.r-4,V.r+26,a),c=(lr(e*3.1,t*3.1,9)-.5)*2.2*N(10,36,a);return-3+o+s+c}function $r(e,t){let n=e-M(t);return Math.max(Yr(n,t),Zr(e,t),Qr(e,t))}var ei={uu:new Float64Array,zs:new Float64Array,rx:new Float64Array,pos:new Float32Array,nu:0},ti={col:null,mat:null};function ni(e,t,n,r){let i=ti.col,a=ti.mat,o=ei;if(!i||!a)return;let s=ai(o.zs,t-n),c=ai(o.zs,t+n)+1;for(let l=s;l<=c;l++){let s=o.zs[l]-t,c=e-o.rx[l],u=ai(o.uu,c-n),d=ai(o.uu,c+n)+1;for(let e=u;e<=d;e++){let t=((o.uu[e]-c)**2+s*s)/(n*n);if(t>=1)continue;let u=l*o.nu+e;if(a.getX(u)!==P.ground)continue;let d=(1-t)*(1-t)*r;i.setXYZ(u,i.getX(u)*(1-.5*d),i.getY(u)*(1-.36*d),i.getZ(u)*(1-.18*d))}}}function ri(e,t,n,r,i,a,o){let s=ti.col,c=ti.mat,l=ei;if(!s||!c)return;let u=Math.cos(n),d=Math.sin(n),f=Math.max(r,i),p=ai(l.zs,t-f),m=ai(l.zs,t+f)+1;for(let n=p;n<=m;n++){let p=l.zs[n]-t,m=e-l.rx[n],h=ai(l.uu,m-f),g=ai(l.uu,m+f)+1;for(let e=h;e<=g;e++){let t=l.uu[e]-m,f=(t*u+p*d)/r,h=(-t*d+p*u)/i,g=f*f+h*h;if(g>=1)continue;let _=n*l.nu+e;if(c.getX(_)!==P.ground)continue;let v=(1-g)*a;s.setXYZ(_,s.getX(_)+(o.r-s.getX(_))*v,s.getY(_)+(o.g-s.getY(_))*v,s.getZ(_)+(o.b-s.getZ(_))*v)}}}function ii(){ti.col&&(ti.col.needsUpdate=!0)}function ai(e,t){let n=0,r=e.length-1;if(t<=e[0])return 0;if(t>=e[r])return r-1;for(;r-n>1;){let i=n+r>>1;e[i]<=t?n=i:r=i}return n}function oi(e,t){let n=ei;if(!n.nu)return Math.max(Yr(e-M(t),t),Zr(e,t));let r=ai(n.zs,t),i=Math.min(1,Math.max(0,(t-n.zs[r])/(n.zs[r+1]-n.zs[r]))),a=e-(n.rx[r]+(n.rx[r+1]-n.rx[r])*i),o=ai(n.uu,a),s=Math.min(1,Math.max(0,(a-n.uu[o])/(n.uu[o+1]-n.uu[o]))),c=n.pos,l=(r*n.nu+o)*3+1,u=l+n.nu*3,d=c[l],f=c[l+3],p=c[u],m=c[u+3];return s+i<=1?d+(f-d)*s+(p-d)*i:m+(p-m)*(1-s)+(f-m)*(1-i)}var si={sandDry:new T(`#ecdcb2`),sandWet:new T(`#b9a37a`),seabed:new T(`#d8c696`),wall:new T(`#b7b0a2`),paving:new T(`#cfc5b2`),grass:new T(`#5e9049`),grassDark:new T(`#3d6e45`),rock:new T(`#8c8273`),ochre:new T(`#a68b62`),earth:new T(`#8a7350`),rockDark:new T(`#6a6258`),shingle:new T(`#9d968a`),wrack:new T(`#6e6a48`),path:new T(`#b5a07a`)};function ci(e,t,n){let r=[],i=Math.max(1,Math.round((t-e)/n));for(let n=0;n<i;n++)r.push(e+(t-e)*n/i);return r}function li(e,t,n,r,i,a){let o=lr(n*.9,t*.9,3);if(e>-7.05&&e<-5.55&&r<-.02&&r>-2)return a.copy(si.wall),P.stone;if(e>=-5.6&&e<-3.4&&Math.abs(r)<.1)return a.copy(si.paving),P.plain;if(e<-500&&r>-4&&r<-1.5+.5*o&&i<.24){let e=lr(n*.06,t*.06,23),i=lr(n*.035,t*.035,29),o=r- -3,s=.42+.22*e,c=.95+.35*i;a.copy(si.sandDry).lerp(si.sandWet,1-N(.05,.4+.1*e,o)),a.lerp(si.sandWet,(1-N(-.2,.18,o))*.5).multiplyScalar(1-.12*(1-N(-.1,.2,o)));let l=N(s-.1,s+.08,o)*(1-N(c-.1,c+.12,o));a.lerp(si.shingle,l*(.55+.35*N(.3,.7,i)));let u=1-N(.06,.2,Math.abs(o-(s-.08+.1*i)));return a.lerp(si.wrack,u*.6*N(.25,.55,e)),a.lerp(si.grassDark,N(c-.05,c+.45,o)*N(.35,.65,e)*.45),P.plain}if(e<-500&&r>-4&&(r<-1.4+1.2*o||i>.36+.15*o)){let e=Math.sin(r*2.6+o*2.4+lr(n*.3,t*.3,7)*3)*.5+.5;return a.copy(si.rock).lerp(si.ochre,N(.55,.9,e)*.8).lerp(si.rockDark,N(.35,.05,e)*.85),P.stone}if(e<-500&&r>-4){a.copy(si.grass).lerp(si.grassDark,N(.3,.8,o));let e=N(.2,.34,i)*N(.45,.7,lr(n*1.7,t*1.7,9));return a.lerp(si.earth,e*.7),P.ground}if(i>.42||r<-3+2.2&&r>-4&&i>.18&&e<-60)return a.copy(si.rock).lerp(si.rockDark,o),i<.62&&e>-60?P.ground:P.stone;if(e<0&&r>.15&&r<4.5){let e=N(.15,2.6+1.6*lr(n*.05,t*.05,31),r);return a.copy(si.grass).lerp(si.grassDark,N(.3,.8,o)*.6).lerp(si.sandDry,(1-e)*.85),P.ground}if(r>.15||e>0){a.copy(si.grass).lerp(si.grassDark,N(.3,.8,o)),a.lerp(si.rock,N(.3,.42,i)*.9);let r=e>4&&e<140?Dr(n,t,3):3;return r<2.4&&a.lerp(si.path,(1-N(.5,2.4,r))*.8),P.ground}if(r<-3.35)return a.copy(si.seabed),P.plain;let s=1-N(-2.85,-2.45,r);return a.copy(si.sandDry).lerp(si.sandWet,s*.85),P.plain}function ui(e){let t=[...ci(-700,-330,20),...ci(-330,-120,4),...ci(-120,-42,2),...ci(-42,-7.5,.5),-7.5,-7.25,-7,-6.92,...ci(-5.68,Kr,.08),Kr,-5.1,...ci(-4.6,8,.5),...ci(8,40,1),...ci(40,200,4),...ci(200,700,20),700];t.sort((e,t)=>e-t);let n=t.filter((e,n)=>n===0||e-t[n-1]>.001),r=[...ci(-660,-300,4),...ci(-300,260,2),...ci(260,620,4),620],i=n.length,a=r.length,o=new Float32Array(i*a*3);for(let e=0;e<a;e++){let t=r[e],a=M(t);for(let r=0;r<i;r++){let s=n[r],c=a+s,l=Math.max(Yr(s,t),Zr(c,t));Math.abs(s)<3.6-.3&&t<200&&t>-260&&l<.05&&(l-=.25);let u=(e*i+r)*3;o[u]=c,o[u+1]=l,o[u+2]=t}}ei.uu=Float64Array.from(n),ei.zs=Float64Array.from(r),ei.rx=Float64Array.from(r,M),ei.pos=o,ei.nu=i;let s=new Uint8Array(i*a);for(let e=0;e<a;e++){let t=r[e],a=M(t),o=Jr(t);for(let r=0;r<i;r++){let c=n[r];s[e*i+r]=+(c<-7.3&&c>o-16&&Yr(c,t)>=Zr(a+c,t))}}let c=[],l=[];for(let e=0;e<a-1;e++)for(let t=0;t<i-1;t++){let n=e*i+t,r=n+1,a=n+i,o=a+1;(s[n]&&s[r]&&s[a]&&s[o]?l:c).push(n,a,r,r,a,o)}let u=new Te;u.setAttribute(`position`,new f(o,3)),u.setIndex(new f(new Uint32Array([...c,...l]),1)),u.computeVertexNormals(),u.setIndex(new f(new Uint32Array(c),1)),pi(u,(e,t)=>e-M(t)),ti.col=u.attributes.color,ti.mat=u.attributes.aMat;let d=new D(u,Wt(F.ground,.6));d.frustumCulled=!1,An(d,1,2),fi(d);let p=new Te;p.setAttribute(`position`,u.attributes.position),p.setAttribute(`normal`,u.attributes.normal),p.setIndex(new f(new Uint32Array(l),1));let m=new D(p,e);return m.frustumCulled=!1,{terrain:d,beach:m}}function di(){let e=[];for(let t=0;t<=44;t++){let n=82*(t/44)**1.25;for(let t=0;t<96;t++){let r=t/96*Math.PI*2,i=V.x+Math.cos(r)*n,a=V.z+Math.sin(r)*n;e.push(i,Math.max(Qr(i,a),-15),a)}}let t=[];for(let e=0;e<44;e++)for(let n=0;n<96;n++){let r=e*96+n,i=e*96+(n+1)%96,a=r+96,o=i+96;t.push(r,i,a,i,o,a)}let n=new Te;n.setAttribute(`position`,new C(e,3)),n.setIndex(t),n.computeVertexNormals(),pi(n,()=>-1e3);let r=new D(n,Wt(F.ground,.6));return An(r,1,2),fi(r),r}function fi(e){let t=e.geometry,n=t.attributes.aMat,r=t.index,i=[],a=[];for(let e=0;e<r.count;e+=3){let t=r.getX(e),o=r.getX(e+1),s=r.getX(e+2);(n.getX(t)===P.ground&&n.getX(o)===P.ground&&n.getX(s)===P.ground?a:i).push(t,o,s)}t.setIndex(new f(new Uint32Array(i),1));let o=new Te;for(let e of[`position`,`normal`,`color`,`aMat`])o.setAttribute(e,t.attributes[e]);o.setIndex(new f(new Uint32Array(a),1)),o.computeBoundingSphere();let s=new D(o,Hr());s.name=`field`,s.frustumCulled=e.frustumCulled,An(s,1,2),e.add(s)}function pi(e,t){let n=e.attributes.position,r=e.attributes.normal,i=new Float32Array(n.count*3),a=new Float32Array(n.count),o=new T;for(let e=0;e<n.count;e++){let s=n.getX(e),c=n.getY(e),l=n.getZ(e);a[e]=li(t(s,l),l,s,c,1-r.getY(e),o),i[e*3]=o.r,i[e*3+1]=o.g,i[e*3+2]=o.b}I(e,null),e.setAttribute(`color`,new f(i,3)),e.setAttribute(`aMat`,new f(a,1))}function mi(e,t,n){let r=ci(-nr,nr,.6).concat(nr),i=ci(t,e,1).concat(e),a=[],o=[],s=[];for(let e=0;e<i.length;e++){let t=i[e],n=M(t);for(let e of r)a.push(n+e,.02,t),o.push(e,-t)}let c=r.length;for(let e=0;e<i.length-1;e++)for(let t=0;t<c-1;t++){let n=e*c+t,r=n+1,i=n+c,a=i+1;s.push(n,i,r,r,i,a)}let l=new Te;l.setAttribute(`position`,new C(a,3)),l.setAttribute(`uv`,new C(o,2)),l.setIndex(s),l.computeVertexNormals();let u=new D(l,n);return u.frustumCulled=!1,An(u,2),u}var hi=10,gi=200,_i=18,vi=`
layout(location = 0) out vec4 gColor;
layout(location = 1) out vec4 gNormal;
uniform float uBeam;
`,yi=class{group=new Pe;turn=new Pe;flash={value:0};constructor(e){this.group.position.copy(e),A.uLampPos.value.copy(e);let t=new Be({glslVersion:g,uniforms:{uBeam:A.uBeam,uFogDensity:A.uFogDensity,uLampPos:A.uLampPos,uTime:A.uTime},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`
        out float vS;
        out float vA;
        out vec3 vN;
        out vec3 vWPos;
        void main(){
          vS = length(position.xz) / ${gi.toFixed(1)};
          vA = uv.x * ${_i.toFixed(1)};
          vN = normalize(mat3(modelMatrix) * normal);
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:`
        ${vi}
        in float vS;
        in float vA;
        in vec3 vN;
        in vec3 vWPos;
        uniform float uFogDensity;
        uniform vec3 uLampPos;
        uniform float uTime;
        float bHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        // Value noise wrapping every ${_i} cells in x (round the cone).
        float bNoise(vec2 p){
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float x0 = mod(i.x, ${_i.toFixed(1)}), x1 = mod(i.x + 1.0, ${_i.toFixed(1)});
          return mix(mix(bHash(vec2(x0, i.y)), bHash(vec2(x1, i.y)), f.x), mix(bHash(vec2(x0, i.y + 1.0)), bHash(vec2(x1, i.y + 1.0)), f.x), f.y);
        }
        void main(){
          vec3 V = normalize(cameraPosition - vWPos);
          // Seen across the cone the core is the longest path through the beam: a slim bright core,
          // soft out to the edges.
          float core = pow(abs(dot(normalize(vN), V)), 5.0);
          // Most of the light is gone within a few island widths, and the open end fades out rather
          // than stopping; denser haze shows more of the beam.
          float fall = smoothstep(0.0, 0.025, vS) * exp(-vS * 5.0) * (1.0 - smoothstep(0.5, 1.0, vS));
          // Painted: long soft streaks of haze along the beam, drifting slowly outward.
          float streak = 0.5 + 0.5 * bNoise(vec2(vA, vS * 3.0 - uTime * 0.08));
          // From high above, a beam crosses little haze against the dark sea.
          float hi = 1.0 - 0.6 * smoothstep(12.0, 70.0, cameraPosition.y - uLampPos.y);
          float haze = clamp(uFogDensity / 0.0008, 0.5, 1.5);
          gColor = vec4(vec3(1.0, 0.88, 0.66) * core * fall * streak * hi * 0.24 * haze * uBeam, 1.0);
          gNormal = vec4(0.5, 0.5, 0.0, 0.0);
        }`});for(let e of[0,Math.PI]){let n=new he(.45,5,gi,24,1,!0);n.translate(0,-100,0),n.rotateZ(Math.PI/2-.02),n.rotateY(e);let r=new D(n,t);r.frustumCulled=!1,this.turn.add(r)}this.group.add(this.turn);let n=new Be({glslVersion:g,uniforms:{uBeam:A.uBeam,uFlash:this.flash},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        out vec2 vUv;
        void main(){
          vUv = uv;
          vec3 c = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          // Pulled a little toward the viewer so the lamp room never cuts it.
          c += normalize(cameraPosition - c) * 2.5;
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vec3 wp = c + (right * position.x + up * position.y) * 16.0;
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }`,fragmentShader:`
        ${vi}
        uniform float uFlash;
        in vec2 vUv;
        void main(){
          float r = length(vUv - 0.5) * 2.0;
          float glow = exp(-r * r * 9.0) * 0.55 + exp(-r * 22.0) * 0.9 + exp(-r * 3.5) * 0.12;
          glow *= 1.0 + uFlash * 2.5;
          gColor = vec4(vec3(1.0, 0.86, 0.6) * glow * uBeam, 1.0);
          gNormal = vec4(0.5, 0.5, 0.0, 0.0);
        }`}),r=new D(new Ee(1,1),n);r.frustumCulled=!1,r.renderOrder=2,this.group.add(r),An(this.group,2),this.group.visible=!1}_toCam=new O;update(e,t){let n=A.uBeam.value>.01;this.group.visible=n;let r=e/hi*Math.PI*2+3.81;this.turn.rotation.y=r;let i=Math.cos(r),a=-Math.sin(r);if(A.uBeamDir.value.set(i,a),!n)return;let o=this._toCam.subVectors(t,this.group.position).setY(0).normalize(),s=Math.abs(o.x*i+o.z*a);this.flash.value=s**40}},bi=(e,t,n)=>new O(e,t,n),xi=[{u:14,z:-150,w:7,d:6.5,floors:2,wall:`#efe5d2`,balcony:!0,shutters:`#3d7f86`,boxes:!0,door:`#3f6672`},{u:13.5,z:-160.5,w:6.5,d:6,floors:2,wall:`#e9c99a`,ridgeZ:!0,ac:!0,balcony:!0,laundry:`balcony`,door:`#7a3b2e`},{u:13,z:-171,w:8,d:7.5,floors:1,wall:`#f3ece0`,shop:!0},{u:14,z:-192,w:7,d:6.5,floors:2,wall:`#d8dfdc`,boxes:!0,shutters:`#5b7d4a`,door:`#4a3a2e`},{u:13.5,z:-201.5,w:6.5,d:5.5,floors:1,wall:`#efc1a4`,ridgeZ:!0,boxes:!0,door:`#3f6672`},{u:15,z:-218,w:7.5,d:6.5,floors:2,wall:`#efe5d2`,balcony:!0,laundry:`balcony`,shutters:`#8a4f3a`},{u:25,z:-154,w:6.5,d:6,floors:2,wall:`#e7b98f`,shutters:`#8a4f3a`,chimney:!0,door:`#4a3a2e`},{u:26,z:-165.5,w:7,d:6.5,floors:2,wall:`#dfe4dc`,ac:!0,boxes:!0,door:`#7a3b2e`},{u:24.5,z:-174.5,w:6.5,d:6,floors:1,wall:`#e8d08e`,laundry:`yard`,door:`#3f6672`},{u:25.5,z:-195,w:7,d:6.5,floors:2,wall:`#f0e2cc`,ridgeZ:!0,balcony:!0,shutters:`#3d7f86`},{u:27,z:-218,w:7,d:6,floors:1,wall:`#dcd6c8`,chimney:!0,door:`#4a3a2e`},{u:37,z:-160,w:7,d:6.5,floors:2,wall:`#efe5d2`,chimney:!0,ac:!0,boxes:!0},{u:38,z:-171,w:6.5,d:6,floors:1,wall:`#e3a98f`,boxes:!0,door:`#5b7d4a`},{u:37,z:-192,w:7.5,d:6.5,floors:2,wall:`#e3dccf`,balcony:!0,shutters:`#3f6f95`,laundry:`balcony`},{u:37.5,z:-202,w:6.5,d:5.5,floors:1,wall:`#f3ece0`,ridgeZ:!0,door:`#7a3b2e`},{u:38,z:-218,w:7,d:6,floors:1,wall:`#e9c99a`,boxes:!0},{u:48,z:-155,w:6.5,d:6,floors:1,wall:`#efe5d2`,chimney:!0},{u:49,z:-166,w:7,d:6,floors:2,wall:`#dfe4dc`,laundry:`yard`,shutters:`#3d7f86`},{u:50,z:-193,w:7,d:6.5,floors:1,wall:`#efc1a4`,chimney:!0,boxes:!0},{u:49,z:-214,w:6.5,d:6,floors:2,wall:`#ead2bc`,ridgeZ:!0,ac:!0}],Si=[{z:-181,u0:4.6,u1:58,half:1.15},{z:-209,u0:4.6,u1:46,half:1}],Ci={z0:-175.2,z1:-166.8,u0:4.5},wi=1.3,Ti=.05,Ei=.07,Di=[],Oi=[];function ki(e,t){for(let n of Di){if(e>n.kx-.05&&e<n.kx+.25&&Math.abs(t-n.z)<n.half+.22)return n.ky;if(Math.abs(t-n.z)>n.half)continue;let r=(e-n.x0)/wi,i=Math.floor(r);if(i<0||i>=n.g.length-1)continue;let a=r-i;return n.g[i]+Ei+(n.g[i+1]-Ti-n.g[i])*a}for(let n of Oi)if(e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1)return n.y;return-1/0}function Ai(e,t,n,r,i,a){let o=(e,t,n)=>i===`x`?[n,t,e]:[e,t,n];return{at:(o,s,c)=>i===`x`?bi(e+a*(n/2+c),s,t+o):bi(e+o,s,t+a*(r/2+c)),box(e,t,n,r,i,a,s,c=P.plain){let l=this.at(e,t,n),[u,d,f]=o(r,i,a);return L(R(u,d,f,s,c),l.x,l.y,l.z)}}}var ji=`#f2efe6`,Mi=`#4a3a2e`;function Ni(e,t,n,r,i,a,o,s){let{out:c}=e;if(e.r()<.36?c.push(t.box(n,r,.04,i,a,.08,Rn(e.r,[`#5a3a1e`,`#4e3422`,`#634022`]),P.lantern)):c.push(t.box(n,r,.04,i,a,.08,`#20262c`,P.glass)),c.push(t.box(n,r+a/2+.04,.07,i+.16,.08,.12,s)),c.push(t.box(n,r-a/2-.03,.09,i+.24,.06,.2,s)),c.push(t.box(n-i/2-.04,r,.07,.08,a,.12,s)),c.push(t.box(n+i/2+.04,r,.07,.08,a,.12,s)),o.shutters)for(let e of[-1,1])c.push(t.box(n+e*(i/2+.1+i/4),r,.05,i/2,a+.04,.05,o.shutters,P.planks));if(o.boxes&&e.r()<.75){let o=r-a/2-.16;c.push(t.box(n,o,.16,i+.1,.2,.22,Rn(e.r,[`#b5653f`,`#6d5946`,`#c4795a`])));for(let r of[-.32,0,.32]){let a=t.at(n+r*i,o+.1,.16);e.layout.spot(a.x,a.z,.05,2,[`pink`,`poppy`,`daisy`,`yellow`,`pink`],a.y,.5)}}}function Pi(e,t,n){let r=[e.box(t,n,.17,.8,.56,.3,`#d6d4ca`,P.metal)],i=e.at(t+.12,n,.33),a=z(.19,.19,.03,`#4c4e52`,P.metal,14);a.rotateX(Math.PI/2);let o=e.at(0,0,1).sub(e.at(0,0,0));a.lookAt(o),a.translate(i.x,i.y,i.z),r.push(a);for(let i=-2;i<=2;i++)r.push(e.box(t+.12,n+i*.06,.34,.36,.012,.012,`#9a9c9e`));return r.push(e.box(t-.3,n-.5,.06,.05,.9,.05,`#e0ddd0`)),r}function Fi(e,t,n){e.out.push(B(t,n,.008,`#d9d4c8`,P.plain,4));let r=4+Math.floor(e.r()*3),i=t.distanceTo(n),a=n.clone().sub(t).normalize(),o=Math.atan2(-a.z,a.x),s=.15;for(let n=0;n<r&&s<i-.3;n++){let n=j(e.r,.32,.62),r=j(e.r,.38,.78),c=.06*Math.sin(Math.PI*(s+n/2)/i),l=t.clone().addScaledVector(a,s+n/2),u=new Ee(n,r,2,3);u.translate(0,-r/2,0),I(u,Rn(e.r,[`#f4f1ea`,`#a8c8e0`,`#e88a78`,`#f0d070`,`#a8d8c0`,`#f4f1ea`,`#d8b4d8`]),P.cloth);let d=u.attributes.position,f=u.attributes.aWind;for(let e=0;e<d.count;e++)f.setX(e,Math.min(.6,-d.getY(e)/r*.6));u.rotateY(o),u.translate(l.x,l.y-c-.02,l.z),e.cloth.push(u),s+=n+j(e.r,.08,.2)}}function Ii(e,t,n,r,i){let a=j(e.r,.17,.24);e.out.push(L(z(a,a*.75,a*1.5,Rn(e.r,[`#b5653f`,`#a85a3a`,`#8f7a6a`,`#c4795a`]),P.plain,10),t,n+a*.75,r)),e.layout.spot(t,r,a*.4,2,i,n+a*1.5-.02,.6)}var Li=[{slab:`#b65a3c`,line:`#93452e`,lip:`#cf7a58`,cap:`#7a3528`},{slab:`#4d6788`,line:`#3d536f`,lip:`#6a84a3`,cap:`#2f3e52`},{slab:`#c4714a`,line:`#9f5737`,lip:`#da9068`,cap:`#86442c`},{slab:`#5f7184`,line:null,lip:``,cap:`#3c4652`},{slab:`#3d7b74`,line:`#2f625c`,lip:`#5a988f`,cap:`#244a46`},{slab:`#ad5136`,line:`#8a3e29`,lip:`#c86c4e`,cap:`#6e3022`},{slab:`#58708f`,line:`#465b75`,lip:`#7790ad`,cap:`#34445a`}];function Ri(e,t,n,r){let i=(e,t,r)=>n===`x`?[e,t,r]:[r,t,e];if(!r.line)return _r(...i(e,.22,t),r.slab,P.roof);let a=[R(...i(e,.22,t),r.slab,P.plain)];for(let o=-e/2+.2;o<e/2-.05;o+=.36){let e=(e,t,r)=>n===`x`?L(e,t,r,0):L(e,0,r,t);a.push(e(R(...i(.1,.03,t),r.line,P.plain),o,.115)),a.push(e(R(...i(.06,.03,t),r.lip,P.plain),o-.09,.12))}return Sr(a)}function zi(e,t,n){let{out:r,r:i}=e,a=M(t.z)+t.u,o=t.z,{w:s,d:c}=t,l=3.1*t.floors+.6,u=1/0;for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,0]])u=Math.min(u,$r(a+e*s/2,o+t*c/2));u-=.4,r.push(L(_r(s,l,c,t.wall,P.plaster),a,u+l/2,o)),r.push(L(R(s+.32,1.05,c+.32,`#8f8a80`,P.stone),a,u+.42,o)),r.push(L(R(s+.42,.12,c+.42,`#b5ad9c`,P.stone),a,u+.98,o)),r.push(L(R(s+.03,.42,c+.03,new T(t.wall).multiplyScalar(.62).getStyle(),P.plaster),a,u+l-.21,o));let d=.5,f=t.ridgeZ?s:c,p=t.ridgeZ?c:s,m=f/2*Math.tan(d),h=f/2/Math.cos(d)+.5,g=u+l+m*.98,_=u+l,v=Li[xi.indexOf(t)%Li.length];for(let e of[-1,1]){let n=(_+g)/2;t.ridgeZ?r.push(L(Ri(h,p+.7,`x`,v),a+e*f/4,n,o,0,0,-e*d)):r.push(L(Ri(h,p+.7,`z`,v),a,n,o+e*f/4,e*d,0,0));let i=f/2+.42,s=t.ridgeZ?bi(a+e*i,_-.18,o-p/2-.35):bi(a-p/2-.35,_-.18,o+e*i),c=t.ridgeZ?bi(a+e*i,_-.18,o+p/2+.35):bi(a+p/2+.35,_-.18,o+e*i);r.push(B(s,c,.055,`#8e9294`,P.metal,6))}let y=t.ridgeZ?bi(a,g+.1,o-p/2-.36):bi(a-p/2-.36,g+.1,o),b=t.ridgeZ?bi(a,g+.1,o+p/2+.36):bi(a+p/2+.36,g+.1,o);r.push(B(y,b,.15,v.cap,P.metal,8));let x=new Fe([new je(-f/2,0),new je(f/2,0),new je(0,m)]),S=new ne(x,{depth:p-.1,bevelEnabled:!1});S.translate(0,0,-(p-.1)/2),t.ridgeZ||S.rotateY(Math.PI/2),r.push(L(I(S,t.wall,P.plaster),a,u+l-.05,o));for(let e of[-1,1])for(let n of[-1,1]){let i=t.ridgeZ?bi(a+n*(f/2+.4),_-.05,o+e*(p/2+.36)):bi(a+e*(p/2+.36),_-.05,o+n*(f/2+.4)),s=t.ridgeZ?bi(a,g+.06,o+e*(p/2+.36)):bi(a+e*(p/2+.36),g+.06,o);r.push(B(i,s,.06,Mi,P.planks,4))}if(t.chimney){let e=a+(t.ridgeZ?.6:p*.22),n=o+(t.ridgeZ?p*.2:.6);r.push(L(R(.55,1.5,.55,`#b9ad9a`,P.stone),e,g-.1,n)),r.push(L(R(.7,.1,.7,`#6d6a66`,P.plain),e,g+.68,n))}let C=Ai(a,o,s,c,`x`,-1),w=Ai(a,o,s,c,`x`,1),ee=[Ai(a,o,s,c,`z`,-1),Ai(a,o,s,c,`z`,1)],te=t.shutters||i()<.5?ji:Mi;if(t.shop)Vi(e,t,a,u,o);else{let n=c*.26;r.push(C.box(n,u+1.05+.4,.05,1,2.1,.1,t.door??Mi,P.planks)),r.push(C.box(n,u+2.55,.08,1.24,.1,.14,ji)),r.push(C.box(n-.56,u+1.45,.08,.1,2.1,.14,ji)),r.push(C.box(n+.56,u+1.45,.08,.1,2.1,.14,ji)),r.push(C.box(n,u+2.78,.32,1.5,.08,.66,`#4d4a48`)),r.push(C.box(n,u+.48,.32,1.3,.18,.62,`#bdb6a6`,P.stone)),r.push(C.box(n+.85,u+2.15,.12,.2,.3,.2,`#f1d9a8`,P.lantern));for(let t of[-1,1]){let r=C.at(n+t*.95,0,.42);Ii(e,r.x,oi(r.x,r.z),r.z,[`hydrangea`,`pink`,`fern`,`daisy`]),e.colliders.push({x:r.x,z:r.z,r:.22,top:oi(r.x,r.z)+.6})}let i=C.at(-c*.18,0,.45);e.layout.spot(i.x,i.z,1,7,[`hydrangea`,`pink`,`daisy`,`fern`,`lavender`])}for(let n=0;n<t.floors;n++){let r=u+1.7+n*3.1+.25;if(n===1&&t.balcony)Bi(e,t,C,u+3.1+.55);else if(!t.shop||n>0){let i=n===0?[-c*.2]:[-c*.27,c*.22];for(let n of i)Ni(e,C,n,r,1,1.2,t,te)}Ni(e,w,0,r,1,1.2,{...t,boxes:!1},te);for(let i of ee)Ni(e,i,(n%2?.8:-.9)*(s*.2),r,.9,1.1,t,te)}if(t.ac&&r.push(...Pi(ee[i()<.5?0:1],s*.22,u+2.55)),t.laundry===`yard`){let t=a+s/2+1.7,n=oi(t,o-1.7),i=oi(t,o+1.7);for(let[a,s]of[[o-1.7,n],[o+1.7,i]])r.push(B(bi(t,s-.2,a),bi(t,s+1.85,a),.04,`#6d5946`,P.bark,5)),r.push(B(bi(t,s+1.8,a-.25),bi(t,s+1.8,a+.25),.03,`#6d5946`,P.bark,4)),e.colliders.push({x:t,z:a,r:.12,top:s+1.85});Fi(e,bi(t,n+1.78,o-1.65),bi(t,i+1.78,o+1.65))}e.layout.perches.push([t.ridgeZ?a:a-p*.25,g+.26,t.ridgeZ?o-p*.2:o,i()*6.28]);for(let[t,n]of[[1,1],[1,-1]])i()<.6&&e.trees.push({x:a+t*(s/2+.8),z:o+n*(c/2+.7),kind:`bush`,scale:j(i,.8,1.2),seed:Math.floor(i()*1e6)});e.colliders.push({x:a,z:o,r:Math.min(s,c)/2+.3,top:g,kind:`house`}),n.push({x0:a-s/2-.1,x1:a+s/2+.1,z0:o-c/2-.1,z1:o+c/2+.1,top:g}),e.layout.rect(a-s/2-.25,a+s/2+.25,o-c/2-.25,o+c/2+.25),t.balcony&&e.layout.rect(a-s/2-1.1,a-s/2,o-1.7,o+1.7)}function Bi(e,t,n,r){let{out:i}=e,a=t.shutters?`#f2efe6`:`#3a3f40`;i.push(n.box(0,r-.06,.45,3.4,.12,.9,`#cfc8ba`,P.stone)),i.push(n.box(0,r+1.05,.04,1.3,2,.08,`#20262c`,P.glass)),i.push(n.box(0,r+2.1,.07,1.46,.08,.12,ji));for(let e of[-1,1])i.push(n.box(e*.69,r+1.05,.07,.08,2,.12,ji));i.push(n.box(0,r+.95,.88,3.4,.05,.05,a,P.metal));for(let e=-1.65;e<=1.66;e+=.18)i.push(n.box(e,r+.48,.88,.025,.9,.025,a,P.metal));for(let e of[-1,1]){i.push(n.box(e*1.68,r+.95,.45,.05,.05,.9,a,P.metal));for(let t=.1;t<.85;t+=.18)i.push(n.box(e*1.68,r+.48,t,.025,.9,.025,a,P.metal))}for(let t of[-1.25,1.25]){let i=n.at(t,0,.6);Ii(e,i.x,r,i.z,[`hydrangea`,`pink`,`poppy`])}t.laundry===`balcony`&&Fi(e,n.at(-1.6,r+1.75,.8),n.at(1.6,r+1.75,.8))}function Vi(e,t,n,r,i){let{out:a,r:o}=e,s=Ai(n,i,t.w,t.d,`x`,-1),c=Math.max(r+.45,oi(n-t.w/2-1,i));a.push(s.box(-.9,c+1.25,.04,3.6,1.9,.08,`#20262c`,P.glass)),a.push(s.box(2.25,c+1.1,.04,1.1,2.2,.08,`#2b3a3e`,P.glass)),a.push(s.box(-.9,c+.2,.1,3.8,.4,.2,`#4f6f6c`)),a.push(s.box(.55,c+1.25,.08,.1,2.4,.14,ji));let l=6.4,u=1.9,d=c+2.75,f=.5,p=Math.atan2(f,u);for(let e=0;e<10;e++){let t=-6.4/2+(e+.5)*(l/10),n=s.at(t,d-f/2,1.05);a.push(L(R(u/Math.cos(p),.03,l/10,e%2?`#f1e8d2`:`#2f8f8a`,P.cloth),n.x,n.y,n.z,0,0,p));let r=s.at(t,d-f-.12,2);a.push(L(R(.03,.22,l/10-.02,e%2?`#f1e8d2`:`#2f8f8a`,P.cloth),r.x,r.y,r.z))}for(let e of[-1,1]){let t=s.at(e*l/2,d,.1),n=s.at(e*l/2,d-f,2);a.push(B(t,n,.025,`#3a3f40`,P.metal,4))}let m=s.at(0,d+.55,.1);a.push(L(R(.08,.7,3.2,`#2f6f78`,P.metal),m.x,m.y,m.z));let h=new Fe;h.moveTo(-.5,0),h.quadraticCurveTo(-.1,.26,.32,.02),h.lineTo(.55,.2),h.lineTo(.5,-.18),h.lineTo(.32,-.02),h.quadraticCurveTo(-.1,-.26,-.5,0);let g=new xe(h);g.rotateY(-Math.PI/2),a.push(L(I(g,`#f4efe2`,P.plain),m.x-.05,m.y,m.z-.6));let _=z(.13,.1,.24,`#f4efe2`,P.plain,10);a.push(L(_,m.x-.1,m.y-.04,m.z+.8)),a.push(L(I(new S(.07,.02,4,8).rotateY(Math.PI/2),`#f4efe2`,P.plain),m.x-.1,m.y-.02,m.z+.97));for(let e=0;e<3;e++){let t=s.at(-2.4+e*.75,c+.72,.9);a.push(L(R(.6,.06,.62,`#8a6f52`,P.planks),t.x,t.y-.25,t.z)),a.push(L(R(.56,.24,.5,`#a88a62`,P.planks),t.x,t.y-.08,t.z));let n=Rn(o,[`#f08a2c`,`#d8402e`,`#9cc23e`,`#f2c63a`]);for(let e=0;e<9;e++)a.push(L(vr(.055,n,P.plain,8,6),t.x+(e%3-1)*.15,t.y+.08,t.z+(Math.floor(e/3)-1)*.14))}let v=s.at(-1.65,c+.25,.9);a.push(s.box(-1.65,c+.2,.9,2.4,.5,.7,`#6d5946`,P.planks)),e.colliders.push({x:v.x,z:v.z-.6,r:.42,top:c+.8},{x:v.x,z:v.z+.6,r:.42,top:c+.8});let y=s.at(1.5,c,.75);a.push(L(z(.2,.16,.36,`#8e9aa0`,P.metal,10),y.x,c+.18,y.z)),e.layout.spot(y.x,y.z,.1,3,[`poppy`,`pink`,`daisy`],c+.32,.75),e.colliders.push({x:y.x,z:y.z,r:.25,top:c+.5});let b=s.at(2.6,c,.6);for(let e=0;e<4;e++){let t=new S(.32,.1,6,14);a.push(L(I(t,Rn(o,[`#f06c5a`,`#5ab0d8`,`#f2c63a`,`#f4f1ea`]),P.plain),b.x-.05-e*.04,c+.45+e*.05,b.z,0,Math.PI/2+j(o,-.15,.15),0))}e.colliders.push({x:b.x,z:b.z,r:.4,top:c+1});let x=s.at(2.1,c,1.1);a.push(L(R(.42,.05,1.5,`#8a6f52`,P.planks),x.x,c+.45,x.z));for(let e of[-.6,.6])a.push(L(R(.36,.42,.06,`#4a3a2e`,P.planks),x.x,c+.21,x.z+e));e.colliders.push({x:x.x,z:x.z,r:.5,top:c+.5});let C=Math.max(M(Ci.z0),M(Ci.z1))+Ci.u0,w=n-t.w/2;Oi.push({x0:C,x1:w,z0:Ci.z0,z1:Ci.z1,y:c+.02}),a.push(L(R(w-C,.3,Ci.z1-Ci.z0,`#c9c0ae`,P.stone),(C+w)/2,c-.13,(Ci.z0+Ci.z1)/2)),e.layout.rect(C-.2,w,Ci.z0-.2,Ci.z1+.2),e.layout.perches.push([m.x,m.y+.38,m.z,0])}function Hi(e,t){for(let n of Si){let r=M(n.z)+n.u0,i=M(n.z)+n.u1,a=Math.ceil((i-r)/wi),o=new Float64Array(a+1),s=n.half+.22;for(let e=0;e<=a;e++){let t=r+e*wi;o[e]=Math.max(oi(t,n.z),oi(t,n.z-s),oi(t,n.z+s),oi(t,n.z-n.half),oi(t,n.z+n.half))}Di.push({z:n.z,half:n.half,x0:r,g:o,kx:r+a*wi,ky:o[a]+Ei+.08});for(let i=0;i<a;i++){let a=o[i]+Ei,s=o[i+1]-Ti+Ei,c=Math.atan2(s-a,wi),l=r+(i+.5)*wi;t.push(L(R(wi/Math.cos(c)+.02,.5,n.half*2,i%3?`#c4bcaa`:`#bab2a0`,P.stone),l,(a+s)/2-.25,n.z,0,0,c));let u=o[i]+Ei+.1,d=o[i+1]+Ei+.1,f=Math.atan2(d-u,wi);for(let e of[-1,1])t.push(L(R(wi/Math.cos(f)+.03,.62,.22,`#9f978a`,P.stone),l,(u+d)/2-.31,n.z+e*(n.half+.11),0,0,f));if(i%6==3){let t=n.z+(i%12==3?1:-1)*(n.half+.35),r=oi(l,t);e.out.push(B(bi(l,r-.2,t),bi(l,r+1.7,t),.05,`#2f4a45`,P.metal,6)),e.out.push(L(R(.24,.32,.24,`#f1d9a8`,P.lantern),l,r+1.88,t)),e.out.push(L(z(.02,.2,.12,`#2f4a45`,P.metal,4),l,r+2.1,t,0,Math.PI/4,0)),e.colliders.push({x:l,z:t,r:.12,top:r+2.1}),e.layout.spot(l,t+Math.sign(t-n.z)*.35,.7,6,[`fern`,`weed`,`pink`,`daisy`,`yellow`]),e.layout.perches.push([l,r+2.18,t,0])}else if(i%4==1){let t=n.z+(i%8==1?1:-1)*(n.half+.5);e.layout.spot(l,t,.6,4,[`fern`,`pink`,`daisy`,`weed`])}}let c=r+a*wi,l=o[a]+Ei;t.push(L(R(.3,.7,n.half*2+.44,`#9f978a`,P.stone),c+.1,l+.08-.35,n.z));for(let t of[-1,1])e.layout.spot(c+.5,n.z+t*(n.half+.3),.8,6,[`weed`,`fern`,`daisy`,`pink`]);e.layout.spot(c+.9,n.z,.9,5,[`weed`,`fern`,`daisy`]),e.layout.seg(r-.5,n.z,i+.4,n.z,n.half+.3)}}function Ui(e,t,n,r){let i={out:[],cloth:[],r:Ln(1717),layout:n,colliders:e,trees:r},a=[];Hi(i,a);for(let e of xi)zi(i,e,t);let o=new Pe;o.name=`town`;let s=new D(Sr(i.out),Wt(F.house,2)),c=new D(Sr(a),Wt(F.berm,.8));for(let e of[s,c])An(e,1,2),o.add(e);if(i.cloth.length){let e=new D(Sr(i.cloth),Wt(F.house,.4,2));e.name=`laundry`,An(e,1),o.add(e)}return{group:o,houses:xi.length}}var H={z:-193,x0:7.2,x1:-94,half:1.5,deck:-1.3,flatX:-20,railFrom:4.5,rail:1},Wi={x0:-93,x1:-87.6},Gi={x0:H.x1+.3,step:3.4,n:30,dz:1.32,r:.15},Ki={x0:-89.9,x1:-92.4,z0:H.z-H.half-.04,z1:H.z-H.half-1.54,y:-2.6},qi={x0:-88.2,x1:-89,z0:H.z-H.half-.13,z1:H.z-H.half-1,n:6,going:.285,rise:(H.deck-Ki.y)/6,railZ:H.z-H.half-.96,railH:.92},Ji=qi.x1-(qi.n-1)*qi.going,Yi={x:-90.52,z:Ki.z1+.12,r:.09,top:Ki.y+.9},Xi=new O(Yi.x,Yi.top-.3,Yi.z-Yi.r-.03),Zi=.24;function Qi(e){let t=qi;if(e>=t.x1)return H.deck;let n=Math.ceil((t.x1-e)/t.going-1e-9);return n>=t.n?Ki.y:H.deck-n*t.rise}function $i(e){let t=qi;return t.z0+Math.max(0,1-(t.x1-e)/.8)*(H.z-H.half+.12-t.z0)}function ea(e){let t=qi;return Math.min(H.deck,Math.max(Ki.y+t.rise,H.deck-t.rise*(t.x1-e)/t.going))+t.railH}function ta(e,t,n,r){let i=qi,a=Ki;if(e>i.x0+.6||e<a.x1-.6||t>H.z-H.half+.15||t<a.z1-.12)return NaN;let o=r?0:Zi,s=r?i.z1:i.railZ+o;if(e>=i.x1&&e<=i.x0-o&&t>=s)return n<H.deck-.7?NaN:H.deck;if(e<i.x1&&e>Ji&&t>=s&&t<=$i(e)){let t=r?Qi(e):Math.max(a.y,H.deck-i.rise*(i.x1-e)/i.going);return n<t-.7?NaN:t}return t>H.z-H.half?NaN:e<=(t<i.z1?a.x0:Ji)-(t<i.z1?o:0)&&e>=a.x1+o&&t>=a.z1+o&&t<=a.z0?n<a.y-.7?NaN:a.y:n<a.y-.7?NaN:-1/0}var na=[],ra=[];function ia(e){if(e<=H.flatX)return H.deck;let t=Math.min(1,(e-H.flatX)/(H.x0-H.flatX));return H.deck+(.02-H.deck)*t}function aa(e,t,n=0){return e<=H.x0+n&&e>=H.x1-.1-n&&Math.abs(t-H.z)<=H.half+.08+n}function oa(e,t,n=1/0){let r=sa(e,t,n,!0);return Number.isNaN(r)?void 0:r===-1/0?null:{h:r,kind:`wood`}}function sa(e,t,n=1/0,r=!1){let i=ta(e,t,n,r);if(!Number.isNaN(i))return i;let a=fa(e,t,n,r);if(!Number.isNaN(a))return a;let o=Math.abs(t-H.z);if(e>H.x0||e<H.x1-.6||o>H.half+.6)return NaN;let s=ia(e),c=$r(e,t);return n<s-.7?c<s-1.9?NaN:-1/0:e<H.x1+.3?-1/0:o<=(t<H.z&&e>Wi.x0&&e<Wi.x1?H.half-.12:H.half-.24)?s:e>H.railFrom&&c>s-ca&&c>-2.8?o<=H.half+.05?s:NaN:-1/0}var ca=.7,la={x0:4.75,x1:5.95,going:.28},ua=null;function da(){if(ua)return ua;let e=la,t=(e.x0+e.x1)/2,n=ia(e.x1);ua=[];let r=(n,r)=>{let i=H.z+n*(H.half+r);return Math.min($r(e.x0,i),$r(e.x1,i),$r(t,i))};for(let t of[1])for(let i=.1;i<4;i+=.05){if(n-.75*i>r(t,i))continue;let a=Math.max(2,Math.round(i/e.going)),o=r(t,a*e.going);n-o>ca&&ua.push({s:t,top:n,n:a,rise:(n-o)/a});break}return ua}function fa(e,t,n,r){let i=la;if(e<i.x0-.3||e>i.x1+.3)return NaN;for(let a of da()){let o=a.s*(t-H.z)-H.half;if(o<-.3||o>a.n*i.going+.05)continue;let s=r?0:Zi;if(o<0)return e>=i.x0+s&&e<=i.x1-s&&n>=a.top-.7?ia(e):NaN;if(e<i.x0+s||e>i.x1-s)return n<a.top-a.n*a.rise-.7?NaN:-1/0;let c=r?a.top-Math.min(a.n,Math.ceil(o/i.going-1e-9))*a.rise:a.top-a.rise*o/i.going;return n<c-.7?NaN:Math.max(c,$r(e,t))}return NaN}function pa(e,t,n){return aa(e,n,.1)&&t<ia(e)+H.rail+.1&&t>Math.max($r(e,n),-4)}function ma(e,t,n){let r=qi,i=Ki,a=ha(e,t,n,(H.x0+H.x1-.1)/2,H.z,(H.x0-(H.x1-.1))/2,H.half+.08);if(t>i.z1-n-.5&&e<r.x0+n&&e>i.x1-n){let o=ha(e,t,n,(r.x0+Ji)/2,(r.z0+r.z1)/2,(r.x0-Ji)/2,(r.z0-r.z1)/2);o&&(!a||o.pen>a.pen)&&(a=o);let s=ha(e,t,n,(i.x0+i.x1)/2,(i.z0+i.z1+.2)/2,(i.x0-i.x1)/2,(i.z0-i.z1-.2)/2);s&&(!a||s.pen>a.pen)&&(a=s)}return a}function ha(e,t,n,r,i,a,o){let s=e-r,c=t-i,l=Math.abs(s)-a,u=Math.abs(c)-o;if(l>n||u>n)return null;if(l>0&&u>0){let e=Math.hypot(l,u);return e>=n?null:{pen:n-e,nx:Math.sign(s)*l/e,nz:Math.sign(c)*u/e}}return l>u?{pen:n-l,nx:Math.sign(s),nz:0}:{pen:n-u,nx:0,nz:Math.sign(c)}}var U={plank:`#ad977a`,timber:`#6d5946`,wet:`#3f362d`,weed:`#4c5a3c`,rail:`#eee8dc`,iron:`#34393a`,lamp:`#2f4a45`},ga=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};function _a(e){let t=[],n=[],r=H.z,i=H.half,a=Math.atan((.02-H.deck)/(H.x0-H.flatX)),o=(e,t,n)=>new O(e,t,n),s=H.flatX-H.x1;t.push(L(_r(s,.08,2*i,U.plank,P.deck),(H.x1+H.flatX)/2,H.deck-.04,r));let c=Math.hypot(H.x0-H.flatX,.02-H.deck),l=(H.x0+H.flatX)/2;t.push(L(_r(c+.02,.08,2*i,U.plank,P.deck),l,ia(l)-.04,r,0,0,a));let u=Gi;for(let n=0;n<u.n;n++){let a=u.x0+n*u.step,s=ia(a)-.08;for(let i of[-1,1]){let o=r+i*u.dz,c=$r(a,o),l=(ga(n*2+i)-.5)*.03,d=c-.4,f=Math.min(-2.58,s-.3);f>d&&(t.push(L(z(u.r*1.04,u.r*1.08,f-d,U.wet,P.bark,9),a,(d+f)/2,o,l,0,0)),f>-3.1&&t.push(L(z(u.r*1.09,u.r*1.09,.22,U.weed,P.plain,9),a,-2.88,o)));let p=Math.max(d,f);t.push(L(z(u.r,u.r*1.03,s-p,U.timber,P.bark,9),a,(p+s)/2,o,l,0,0)),c>-3.45&&e.push({x:a,z:o,r:u.r+.05,top:s})}t.push(L(R(.24,.2,2*i+.3,U.timber,P.bark),a,s-.1,r));let c=Math.max(-2.65,$r(a,r)+.3);n%2==0&&s-c>1.2&&(t.push(B(o(a,s-.25,r-u.dz),o(a,c,r+u.dz),.055,U.timber,P.bark,5)),t.push(B(o(a,s-.25,r+u.dz),o(a,c,r-u.dz),.055,U.timber,P.bark,5)))}let d=[H.x1-.02];for(let e=0;e<u.n;e++)d.push(u.x0+e*u.step);d.push(H.x0);for(let e=0;e<d.length-1;e++){let n=d[e],a=d[e+1];for(let e of[-1,1])t.push(B(o(n,ia(n)-.16,r+e*(i+.03)),o(a,ia(a)-.16,r+e*(i+.03)),.09,U.timber,P.bark,4))}t.push(L(R(.08,.24,2*i+.06,U.timber,P.bark),H.x1-.05,H.deck-.14,r));let f=u.step/2,p=[];for(let e=H.x1+.08;e<=H.railFrom;e+=f)p.push(e);let m=H.rail;for(let e of[-1,1]){let t=r+e*(i-.06);for(let r=0;r<p.length;r++){let i=p[r];e<0&&i>Wi.x0+.05&&i<Wi.x1-.05||n.push(L(R(.09,m,.09,U.rail,P.plain),i,ia(i)+m/2,t));let a=p[r+1];if(a!==void 0&&!(e<0&&a>Wi.x0&&i<Wi.x1))for(let e of[1,.52])n.push(B(o(i,ia(i)+m*e,t),o(a,ia(a)+m*e,t),e===1?.045:.03,U.rail,P.plain,5))}}let h=H.x1+.08;for(let[e,t]of[[r-i+.06,r+.2],[r+1,r+i-.06]]){n.push(L(R(.09,m,.09,U.rail,P.plain),h,H.deck+m/2,e===r-i+.06?t:e));for(let r of[1,.52])n.push(B(o(h,H.deck+m*r,e),o(h,H.deck+m*r,t),r===1?.045:.03,U.rail,P.plain,5))}{let e=H.x1-.12,t=r+.6,i=H.deck+.9;for(let r of[-1,1])n.push(B(o(e,-3.9,t+r*.24),o(e,i,t+r*.24),.03,U.iron,P.metal,5));for(let r=H.deck-.25;r>-3.8;r-=.3)n.push(B(o(e,r,t-.24),o(e,r,t+.24),.018,U.iron,P.metal,4))}for(let t of[Wi.x0+.25,Wi.x1-.25]){let a=r-i+.22,s=H.deck;n.push(L(z(.12,.14,.42,U.iron,P.metal,10),t,s+.21,a)),n.push(L(z(.17,.15,.08,U.iron,P.metal,10),t,s+.44,a)),na.push(o(t,s+.36,a)),e.push({x:t,z:a,r:.2,top:s+.48})}for(let[t,a]of[[H.x1+1,1],[-58,-1],[-24,1]]){let s=r+a*(i-.16),c=ia(t),l=3.3;n.push(L(z(.11,.13,.3,U.lamp,P.metal,8),t,c+.15,s)),n.push(L(z(.05,.065,l,U.lamp,P.metal,8),t,c+l/2,s)),n.push(B(o(t,c+l-.05,s),o(t,c+l+.08,s-a*.42),.03,U.lamp,P.metal,5));let u=s-a*.42;n.push(L(z(.16,.06,.12,U.lamp,P.metal,8),t,c+l+.06,u)),n.push(L(z(.11,.09,.26,`#ffe2a0`,P.glow,8),t,c+l-.13,u)),ra.push(o(t,c+l-.13,u)),e.push({x:t,z:s,r:.16,top:c+l})}{let e=r+i+.02,t=H.deck+.58;for(let r=0;r<8;r++){let i=new S(.3,.07,6,4,Math.PI/4);i.rotateZ(r*Math.PI/4),n.push(L(I(i,r%2?`#f2eee6`:`#d0493c`,P.plain),-78.5,t,e))}}ya(t,n,e),va(t,n);let g=new Pe,_=new D(Sr(t),Wt(F.pier,1)),v=new D(Sr(n),Wt(F.fence,1));for(let e of[_,v])An(e,1,2),g.add(e);return g}function va(e,t){let n=la,r=n.x1-n.x0,i=(n.x0+n.x1)/2,a=(e,t,n)=>new O(e,t,n);for(let o of da()){let s=e=>H.z+o.s*(H.half+e);for(let t=1;t<=o.n;t++){let a=(t-.5)*n.going;e.push(L(_r(r-.08,.05,n.going+.03,U.plank,P.deck),i,o.top-t*o.rise-.025,s(a)))}let c=o.n*n.going,l=o.n*o.rise,u=Math.hypot(c,l),d=Math.atan2(l,c)*o.s;for(let r of[n.x0+.03,n.x1-.03]){e.push(L(R(.06,.22,u+.1,U.timber,P.bark),r,o.top-l/2-.16,s(c/2),d));let n=o.top+.9,i=o.top-l+.9;e.push(L(R(.08,1.2,.08,U.timber,P.bark),r,o.top+.9-.6,s(.04))),e.push(L(R(.08,1.2,.08,U.timber,P.bark),r,o.top-l+.9-.6,s(c-.04))),t.push(B(a(r,n,s(.04)),a(r,i,s(c-.04)),.028,U.rail,P.plain,5))}}}function ya(e,t,n){let r=qi,i=Ki,a=H.deck,o=(e,t,n)=>new O(e,t,n),s=(t,n,r,i)=>{let a=$r(t,n)-.4,o=Math.min(-2.58,r-.05);o>a&&(e.push(L(z(i*1.04,i*1.08,o-a,U.wet,P.bark,8),t,(a+o)/2,n)),e.push(L(z(i*1.1,i*1.1,.2,U.weed,P.plain,8),t,-2.88,n)));let s=Math.max(a,o);r>s&&e.push(L(z(i,i*1.03,r-s,U.timber,P.bark,8),t,(s+r)/2,n))},c=(e,t,n,r,i,a,o,s,c,l)=>{let u=Math.hypot(n-e,r-t);l.push(L(R(u,a,o,s,c),(e+n)/2,(t+r)/2,i,0,0,Math.atan2(r-t,n-e)))},l=i.x0-i.x1,u=i.z0-i.z1,d=(i.x0+i.x1)/2,f=(i.z0+i.z1)/2;e.push(L(_r(l,.08,u,U.plank,P.deck),d,i.y-.04,f));for(let t of[i.x0-.16,d,i.x1+.16]){e.push(L(R(.14,.16,u+.04,U.timber,P.bark),t,i.y-.16,f));for(let e of[i.z0-.16,i.z1+.16])s(t,e,i.y-.24,.11)}e.push(L(R(l+.06,.15,.05,U.timber,P.bark),d,i.y-.115,i.z1-.02));for(let t of[i.x0+.02,i.x1-.02])e.push(L(R(.05,.15,u,U.timber,P.bark),t,i.y-.115,f));let p=Yi;s(p.x,p.z,p.top,p.r),e.push(L(z(p.r+.012,p.r+.012,.035,U.timber,P.bark,8),p.x,p.top+.017,p.z));let m=Xi;t.push(L(R(.05,.035,.05,U.iron,P.metal),m.x,m.y,m.z+.02)),t.push(L(z(.016,.016,.24,U.iron,P.metal,6),m.x,m.y+.02,m.z,0,0,Math.PI/2));for(let e of[-1,1])t.push(L(vr(.022,U.iron,P.metal,6,4),m.x+e*.12,m.y+.02,m.z));n.push({x:p.x,z:p.z,r:p.r+.03,top:p.top});for(let e of[i.x1+.7,i.x0-.9]){let n=new S(.17,.07,6,10);t.push(L(I(n,U.wet,P.plain),e,i.y-.2,i.z1-.08))}let h=r.x0-r.x1,g=(r.x0+r.x1)/2,_=H.z-H.half;e.push(L(_r(h,.08,_-r.z1,U.plank,P.deck),g,a-.04,(_+r.z1)/2)),e.push(L(R(h+.04,.16,.12,U.timber,P.bark),g,a-.16,r.z1+.06));for(let e of[r.x0-.08,r.x1+.08])s(e,r.z1+.08,a-.24,.09);let v=r.z0-r.z1,y=(r.z0+r.z1)/2;for(let t=1;t<r.n;t++)e.push(L(_r(r.going+.03,.05,v-.08,U.plank,P.deck),r.x1-(t-.5)*r.going-.015,a-t*r.rise-.025,y));let b=e=>a-r.rise*(r.x1-e)/r.going,x=Ji-.1,C=r.x1+.04;for(let t of[r.z0-.025,r.z1+.025])c(x,Math.max(i.y+.06,b(x)-.14),C,b(C)-.14,t,.2,.05,U.timber,P.bark,e);let w=r.railZ,ee=[r.x0,r.x1,r.x1-2.5*r.going,Ji-.05];for(let e of ee){let n=e>=r.x1?a:e<Ji?i.y:Qi(e)-.06,o=ea(e)+.03;t.push(L(R(.07,o-n,.07,U.rail,P.plain),e,(n+o)/2,w))}t.push(L(R(.07,r.railH+.03,.07,U.rail,P.plain),r.x0,a+(r.railH+.03)/2,r.z0+.05));for(let e of[1,.5]){let n=e===1?.03:.022,i=(e-1)*r.railH;t.push(B(o(r.x0,a+r.railH+i,r.z0+.05),o(r.x0,a+r.railH+i,w),n,U.rail,P.plain,5));for(let e=0;e<ee.length-1;e++){let r=ee[e],a=ee[e+1];t.push(B(o(r,ea(r)+i,w),o(a,ea(a)+i,w),n,U.rail,P.plain,5))}}}var ba=class{group=new Pe;spans=[];a=new O;b=new O;m=new O;up=new O(0,1,0);constructor(){let e=z(.022,.022,1,`#d9cdb0`,P.plain,5);e.translate(0,.5,0);let t=Wt(F.pier,.6);for(let n=0;n<4;n++){let n=new D(e,t);n.frustumCulled=!1,An(n,1,2),this.spans.push(n),this.group.add(n)}}update(e,t,n){if(this.group.visible=n&&na.length>=2,!this.group.visible)return;let r=[e,t];for(let e=0;e<2;e++)this.a.copy(e===0?na[0]:Xi),this.b.copy(r[e]),this.m.lerpVectors(this.a,this.b,.5),this.m.y-=.06+.05*this.a.distanceTo(this.b),this.span(this.spans[e*2],this.a,this.m),this.span(this.spans[e*2+1],this.m,this.b)}d=new O;span(e,t,n){this.d.subVectors(n,t);let r=this.d.length();e.position.copy(t),e.quaternion.setFromUnitVectors(this.up,this.d.multiplyScalar(1/Math.max(r,1e-4))),e.scale.set(1,r,1)}},xa=[-245,-205,-160,-120,-70,-25,15,42,85,125,165,205],Sa=1.4,Ca=1/3.6,wa=[];function Ta(e,t,n=0){for(let r of wa){let i=e-r.x,a=t-r.z,o=i*r.nx+a*r.nz;if(!(o<-n||o>r.len+n)&&!(Math.abs(i*r.nz-a*r.nx)>Sa+n))return-Math.max(o,0)*Ca}return-1/0}function Ea(){let e=Math.atan(Ca),t=1.2,n=new we().makeRotationZ(-e),r=new O(0,1,0),i=new O,a=new O,o=[];for(let s of xa){let c=sr(s),l=Math.hypot(1,c),u={x:M(s)+Kr,z:s,nx:-1/l,nz:c/l,len:3};for(;u.len<14&&-u.len*Ca>oi(u.x+u.nx*u.len,s+u.nz*u.len);)u.len+=.05;wa.push(u);let d=(u.len+.4)/Math.cos(e),f=-d/2*Math.cos(e)+t/2*Math.sin(e),p=d/2*Math.sin(e)+t/2*Math.cos(e),m=new we().makeTranslation(-f,-p,0).multiply(n);i.set(u.nx,0,u.nz),a.crossVectors(i,r);let h=new we().makeBasis(i,r,a).setPosition(u.x,0,s),g=R(d,t,Sa*2,`#bdb6a6`,P.stone),_=[-1,1].map(e=>R(d,1.3599999999999999,.2,`#a29b8d`,P.stone).translate(0,.08,e*1.5));for(let e of[g,..._])o.push(e.applyMatrix4(m).applyMatrix4(h))}let s=new D(Sr(o),Wt(F.ground,.6));return s.name=`slipways`,An(s,1,2),s}var Da=new T,Oa=new T,ka=new T,Aa=new T;function ja(e,t,n,r,i,a,o,s,c){let l=Ln(c),u=[],d=[],f=[];for(let c=0;c<e;c++){let e=l()*Math.PI*2,c=t*j(l,.6,1.1),p=n*j(l,.75,1.2),m=i*Math.sqrt(l()),h=Math.cos(e)*m,g=Math.sin(e)*m,_=e+j(l,-.5,.5),v=Math.cos(_),y=Math.sin(_),b=r*j(l,.5,1.4),x=-y,S=v;Da.set(a),ka.set(o),Oa.set(s);let C=l();C>.7?Oa.lerp(ka,.45):C<.2&&Oa.multiplyScalar(.85);let w=u.length/3;for(let e=0;e<=3;e++){let t=e/3,n=b*t*t*c,r=p*(1-t*.9)*.5,i=h+v*n,a=g+y*n,o=c*t*(1-b*.35*t);u.push(i-x*r,o,a-S*r,i+x*r,o,a+S*r),t<.5?Aa.copy(Da).lerp(ka,t*2):Aa.copy(ka).lerp(Oa,(t-.5)*2),d.push(Aa.r,Aa.g,Aa.b,Aa.r,Aa.g,Aa.b)}for(let e=0;e<3;e++){let t=w+e*2;f.push(t,t+1,t+2,t+1,t+3,t+2)}}let p=new Te;p.setAttribute(`position`,new C(u,3)),p.setAttribute(`color`,new C(d,3)),p.setIndex(f),p.computeVertexNormals();let m=p.attributes.normal;for(let e=0;e<m.count;e++)m.setXYZ(e,m.getX(e)*.35,1,m.getZ(e)*.35);return p.normalizeNormals(),I(p,null,P.grass),dr(p,0,t,1,1.6)}var Ma=e=>ja(16,.62,.034,.22,.2,`#2f4a2c`,`#5d7d42`,`#bdb978`,e),Na=e=>ja(16,.9,.042,.38,.18,`#59603a`,`#8e9152`,`#ddd29b`,e),Pa=e=>ja(36,1.1,.055,.5,.32,`#615f3c`,`#949456`,`#e2d6a2`,e);function Fa(e){let t=Ln(e),n=[ja(9,.14,.03,.5,.1,`#27402a`,`#3d5f35`,`#6d8a4c`,e+7)],r=3+Math.floor(t()*3);for(let e=0;e<r;e++){let e=t()*Math.PI*2,r=j(t,0,.09),i=j(t,.17,.27),a=Math.cos(e)*r,o=Math.sin(e)*r,s=new he(.004,.006,i,3,1).translate(a,i/2,o),c=new ae(j(t,.026,.034),0).translate(a,i,o);n.push(I(s,`#4c6a38`,P.plain),I(c,t()>.5?`#e9a3bb`:`#f2bfd0`,P.plain))}return dr(Sr(n),0,.27,.6,1.4)}var Ia=50,La=new O(1.15,1.1,1.15);function Ra(e,t){let n=new Pe;n.name=`dune grass`;let r=[Ma(11),Na(23),Fa(37),Pa(41)],i=Wt(F.grass,k.inkFoliage?0:-1,2),a=(n,r)=>{if(Math.abs(r-H.z)<H.half+2.5&&n<H.x0+6||Ta(n,r,.8)>-1/0||t&&t.clearance(n,r,1)<.3)return!1;for(let t of e){let e=n-t.x,i=r-t.z,a=t.r+.9;if(Math.abs(e)<a&&Math.abs(i)<a&&e*e+i*i<a*a)return!1}return!0},o=Ln(4242),s=new we,c=new E,l=new O,u=new O,d=new O(0,1,0),f=Math.min(170,er),p=Math.max(170,er);for(let e=f;e<p;e+=Ia){let t=[[],[],[],[]],f=(e,n,r,i)=>{l.set(n,$r(n,r)-.03,r),c.setFromAxisAngle(d,o()*Math.PI*2),u.set(i,i*j(o,.85,1.2),i),t[e].push(s.compose(l,c,u).clone())};for(let t=e;t<Math.min(e+Ia,p);t+=.9){let e=M(t);for(let n=nr+.35;n<15;n+=.9){let r=n+j(o,-.4,.4),i=t+j(o,-.4,.4),s=e+r,c=lr(s*.35,i*.35,21),l=(1-N(7,16,r))*(.5+.5*N(.3,.55,c));o()>l||!a(s,i)||(o()<.07&&r<9?f(2,s,i,j(o,.9,1.3)):f(0,s,i,j(o,.85,1.4)*(.8+.5*c)))}for(let n=-7.35;n>-13.2;n-=.6){let r=n+j(o,-.35,.35),i=t+j(o,-.35,.35),s=e+r,c=lr(s*.22,i*.22,33),l=N(.5,.68,c),u=(1-N(2,6.2,-7-r))*(.35+.65*N(.3,.55,c));o()>u||!a(s,i)||(o()<l*.35?f(3,s,i,j(o,.85,1.25)*(.85+.3*c)):f(o()<.1?2:1,s,i,j(o,.85,1.3)*(.8+.5*c)))}}t.forEach((e,t)=>{let a=k.dune<1?e.filter((e,t)=>t*.6180339887%1<k.dune).map(e=>e.scale(La)):e;if(!a.length)return;let o=new ze(r[t],i,a.length);a.forEach((e,t)=>o.setMatrixAt(t,e)),o.computeBoundingSphere(),o.frustumCulled=!0,n.add(o)})}return n}function W(e,t){let n=oi(e,t),r=e-V.x,i=t-V.z;return r*r+i*i<8100?Math.max(n,Qr(e,t)):n}function za(e,t){let n=.6,r=(W(e+n,t)-W(e-n,t))/(2*n),i=(W(e,t+n)-W(e,t-n))/(2*n);return 1-1/Math.sqrt(1+r*r+i*i)}var Ba=(e,t)=>e-M(t),Va=8,Ha=(e,t)=>e*4096+t,Ua=class{cells=new Map;spots=[];perches=[];add(e,t,n,r,i){for(let a=Math.floor((t-2)/Va);a<=Math.floor((n+2)/Va);a++)for(let t=Math.floor((r-2)/Va);t<=Math.floor((i+2)/Va);t++){let n=Ha(a,t),r=this.cells.get(n);r||this.cells.set(n,r=[]),r.push(e)}}rect(e,t,n,r){this.add({x0:e,x1:t,z0:n,z1:r},e,t,n,r)}seg(e,t,n,r,i){this.add({ax:e,az:t,bx:n,bz:r,hw:i},Math.min(e,n)-i,Math.max(e,n)+i,Math.min(t,r)-i,Math.max(t,r)+i)}line(e,t){for(let n=0;n+1<e.length;n++)this.seg(e[n][0],e[n][1],e[n+1][0],e[n+1][1],t)}spot(e,t,n,r,i,a=NaN,o=1){this.spots.push({x:e,z:t,y:a,r:n,n:r,kinds:i,s:o})}clearance(e,t,n=4){let r=this.cells.get(Ha(Math.floor(e/Va),Math.floor(t/Va))),i=n;if(!r)return i;for(let n of r){let r;if(`hw`in n){let i=n.bx-n.ax,a=n.bz-n.az,o=i*i+a*a||1,s=Math.max(0,Math.min(1,((e-n.ax)*i+(t-n.az)*a)/o));r=Math.hypot(e-n.ax-i*s,t-n.az-a*s)-n.hw}else{let i=Math.max(n.x0-e,e-n.x1),a=Math.max(n.z0-t,t-n.z1);r=i>0||a>0?Math.hypot(Math.max(i,0),Math.max(a,0)):Math.max(i,a)}r<i&&(i=r)}return i}free(e,t,n=0){if(t<200&&t>-260){let n=Ba(e,t);if(n>-7.3&&n<3.85)return!1}return this.clearance(e,t)<n||Ta(e,t,.6+n)>-1/0||Math.abs(t-H.z)<H.half+.6&&e<H.x0+1&&e>H.x1-1?!1:W(e,t)>-2.75}},Wa=(e,t,n)=>new O(e,t,n),Ga=new T,Ka=new T,qa={stem:0,daisy:1,cup:2,floret:3,pom:4,star:5,leaf:6},Ja=class{pos=[];nrm=[];uv=[];col=[];part=[];wind=[];idx=[];get n(){return this.pos.length/3}blade(e,t,n,r,i,a,o=2){let s=this.n,c=t.clone().sub(e),l=Wa(-c.z,0,c.x);l.lengthSq()<1e-8&&l.set(1,0,0),l.normalize();let u=l.clone().cross(c).normalize();u.y<0&&u.negate(),Ga.set(i);for(let i=0;i<=o;i++){let s=i/o,c=e.clone().lerp(t,s).addScaledVector(a,s*(1-s)*4*.5),d=(n+(r-n)*s)/2;for(let e of[-1,1]){this.pos.push(c.x+l.x*d*e,c.y,c.z+l.z*d*e),this.nrm.push(u.x,u.y,u.z),this.uv.push(e<0?0:1,s);let t=.75+.25*s;this.col.push(Ga.r*t,Ga.g*t,Ga.b*t),this.part.push(qa.stem),this.wind.push(Math.min(1,c.y*1.4))}}for(let e=0;e<o;e++){let t=s+e*2;this.idx.push(t,t+1,t+2,t+1,t+3,t+2)}}card(e,t,n,r,i,a=0,o=-1){let s=this.n,c=new E().setFromUnitVectors(Wa(0,0,1),t.clone().normalize()),l=Math.cos(a),u=Math.sin(a),d=n/2;Ga.set(i);let f=t.clone().normalize();for(let[t,n,i,a]of[[-d,-d,0,0],[d,-d,1,0],[-d,d,0,1],[d,d,1,1]]){let s=Wa(t*l-n*u,t*u+n*l,0).applyQuaternion(c).add(e);this.pos.push(s.x,s.y,s.z),this.nrm.push(f.x,f.y,f.z),o>=0?this.uv.push(...Yn(o,i,a)):this.uv.push(i,a),this.col.push(Ga.r,Ga.g,Ga.b),this.part.push(r),this.wind.push(Math.min(1,s.y*1.4))}this.idx.push(s,s+1,s+2,s+1,s+3,s+2)}build(){let e=new pe;return e.setAttribute(`position`,new C(this.pos,3)),e.setAttribute(`normal`,new C(this.nrm,3)),e.setAttribute(`uv`,new C(this.uv,2)),e.setAttribute(`color`,new C(this.col,3)),e.setAttribute(`aPart`,new C(this.part,1)),e.setAttribute(`aWind`,new C(this.wind,1)),e.setIndex(this.idx),e}};function Ya(e,t,n,r,i,a=.06){for(let o=0;o<n;o++){let n=t()*Math.PI*2,o=j(t,0,a),s=Wa(Math.cos(n)*o,0,Math.sin(n)*o),c=s.clone().add(Wa(Math.cos(n)*r*.5,r*j(t,.6,1),Math.sin(n)*r*.5));e.blade(s,c,.03,.004,i,Wa(Math.cos(n)*.05,-.02,Math.sin(n)*.05))}}var Xa=`#4a7a32`;function Za(e){let t=Ln(e),n=new Ja;Ya(n,t,9,.28,`#5f8458`,.08);for(let e=0;e<8;e++){let e=t()*Math.PI*2,r=j(t,0,.09),i=j(t,.5,.74),a=Wa(Math.cos(e)*r,0,Math.sin(e)*r),o=Wa(a.x+Math.cos(e)*i*.22,i,a.z+Math.sin(e)*i*.22);n.blade(a,o,.008,.004,`#6c8a50`,Wa(0,0,0));for(let e=0;e<8;e++){let r=.62+e/7*.38,i=a.clone().lerp(o,r),s=.05*(1.15-r*.5),c=e*2.4+t();n.card(i,Wa(Math.cos(c),.4,Math.sin(c)),s,qa.floret,`#ffffff`,t()*6.28),n.card(i,Wa(-Math.sin(c),.4,Math.cos(c)),s,qa.floret,`#f4f0fa`,t()*6.28)}}return n}function Qa(e,t,n,r,i){let a=Ln(e),o=new Ja;Ya(o,a,6,.22,i,.07);for(let e=0;e<t;e++){let e=a()*Math.PI*2,t=j(a,.02,.12),i=j(a,n[0],n[1]),s=Wa(Math.cos(e)*t,0,Math.sin(e)*t),c=Wa(s.x+Math.cos(e)*i*.18,i,s.z+Math.sin(e)*i*.18);o.blade(s,c,.009,.005,Xa,Wa(Math.cos(e)*.04,0,Math.sin(e)*.04)),o.card(c,Wa(Math.cos(e)*.5,1,Math.sin(e)*.5),r*j(a,.85,1.15),qa.cup,`#ffffff`,a()*6.28)}return o}function $a(e){let t=Ln(e),n=new Ja;Ya(n,t,7,.2,`#4d7a3a`,.08);for(let e=0;e<9;e++){let e=t()*Math.PI*2,r=j(t,.02,.14),i=j(t,.28,.5),a=Wa(Math.cos(e)*r,0,Math.sin(e)*r),o=Wa(a.x+Math.cos(e)*i*.15,i,a.z+Math.sin(e)*i*.15);n.blade(a,o,.007,.004,Xa,Wa(0,0,0)),n.card(o,Wa(Math.cos(e)*.35,1,Math.sin(e)*.35),j(t,.07,.095),qa.daisy,`#ffffff`,t()*6.28)}return n}function eo(e){let t=Ln(e),n=new Ja;Ya(n,t,6,.2,`#4f7d36`,.06);for(let e=0;e<4;e++){let e=t()*Math.PI*2,r=j(t,.35,.6),i=Wa(Math.cos(e)*.08,r,Math.sin(e)*.08);n.blade(Wa(0,0,0),i,.008,.005,Xa,Wa(0,0,0));for(let r=0;r<4;r++){let r=e+j(t,-1.4,1.4),a=i.clone().add(Wa(Math.cos(r)*.09,j(t,.03,.1),Math.sin(r)*.09));n.blade(i.clone().multiplyScalar(.85),a,.005,.003,Xa,Wa(0,0,0),1),n.card(a,Wa(Math.cos(r)*.4,1,Math.sin(r)*.4),j(t,.045,.065),qa.star,`#ffffff`,t()*6.28)}}return n}function to(e){let t=Ln(e),n=new Ja;Ya(n,t,12,.12,`#3d5f35`,.1);for(let e=0;e<6;e++){let e=t()*Math.PI*2,r=j(t,0,.09),i=j(t,.15,.27),a=Wa(Math.cos(e)*r,0,Math.sin(e)*r),o=Wa(a.x,i,a.z);n.blade(a,o,.006,.004,`#5b7a40`,Wa(0,0,0),1),n.card(o,Wa(Math.cos(e)*.3,1,Math.sin(e)*.3),j(t,.05,.065),qa.pom,`#ffffff`,t()*6.28),n.card(o,Wa(-Math.sin(e),.2,Math.cos(e)),j(t,.045,.06),qa.pom,`#f6eef2`,t()*6.28)}return n}function no(e){let t=Ln(e),n=new Ja;for(let e=0;e<12;e++){let r=e/12*Math.PI*2+t()*.4,i=Wa(Math.cos(r),j(t,.5,1),Math.sin(r)).normalize();n.card(Wa(Math.cos(r)*.22,j(t,.2,.5),Math.sin(r)*.22),i,j(t,.32,.42),qa.leaf,`#3f7a3c`,t()*6.28,Vn.broad)}for(let e=0;e<7;e++){let e=t()*Math.PI*2,r=j(t,.05,.28),i=Wa(Math.cos(e)*r,j(t,.5,.78),Math.sin(e)*r);n.card(i,Wa(Math.cos(e)*.5,1,Math.sin(e)*.5),j(t,.2,.26),qa.pom,`#ffffff`,t()*6.28),n.card(i,Wa(-Math.sin(e),.25,Math.cos(e)),j(t,.18,.22),qa.pom,`#f2f2f8`,t()*6.28)}return n}function ro(e){let t=Ln(e),n=new Ja;for(let e=0;e<4;e++){let e=t()*Math.PI*2,r=j(t,.6,1.05),i=Wa(Math.cos(e)*r*.2,r,Math.sin(e)*r*.2);n.blade(Wa(Math.cos(e)*.03,0,Math.sin(e)*.03),i,.012,.005,`#47702e`,Wa(0,0,0));for(let r=0;r<5;r++){let a=.25+r*.16,o=Wa(Math.cos(e+r*2.2),.55,Math.sin(e+r*2.2)).normalize();n.card(i.clone().multiplyScalar(a).addScaledVector(o,.12),o,j(t,.3,.42),qa.leaf,Rn(t,[`#2f5a30`,`#3a6a34`,`#447536`]),j(t,-.5,.5),Vn.lance)}}return n}function io(e){let t=Ln(e),n=new Ja;for(let e=0;e<9;e++){let r=e/9*Math.PI*2+t()*.5,i=Wa(Math.cos(r),j(t,.6,1.1),Math.sin(r)).normalize();n.card(Wa(Math.cos(r)*.16,j(t,.14,.3),Math.sin(r)*.16),i,j(t,.34,.48),qa.leaf,Rn(t,[`#2e5a30`,`#386836`,`#30603a`]),j(t,-.4,.4),Vn.broad)}return n}var ao={lavender:[`#9a86d6`,`#8f7fd0`,`#ae98de`,`#a08ad8`],poppy:[`#d8362f`,`#e24a40`,`#cc2c30`],pink:[`#f08cb4`,`#f4a8c8`,`#e66f9e`,`#f7c0d4`],daisy:[`#fbf8f0`,`#fffdf6`,`#f4f1ea`],yellow:[`#f2c53a`,`#f5d84a`,`#eaa82c`,`#f7e070`],thrift:[`#ec9ab8`,`#f2b8cc`,`#e488aa`],hydrangea:[`#7f9be0`,`#a58ad8`,`#e8a0c0`,`#93b4ea`],weed:[`#ffffff`],fern:[`#ffffff`]},oo=Object.keys(ao),so={lavender:[.85,1.2],poppy:[.85,1.2],pink:[.85,1.25],daisy:[.8,1.2],yellow:[.85,1.25],thrift:[.85,1.3],hydrangea:[.85,1.15],weed:[.7,1.25],fern:[.75,1.3]},co=32,lo=class{name;cap;mesh;geo;off;tint;data=new Float32Array;buckets=new Map;list=[];constructor(e,t,n,r){this.name=e,this.cap=r,this.geo=t.build(),this.off=new Se(new Float32Array(r*4),4),this.tint=new Se(new Float32Array(r*4),4),this.off.setUsage(h),this.tint.setUsage(h),this.geo.setAttribute(`aOff`,this.off),this.geo.setAttribute(`aTint`,this.tint),this.geo.instanceCount=0,this.mesh=new D(this.geo,n),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.name=`flowers: ${e}`}seal(){let e=this.list.length/8,t=e=>Math.floor(this.list[e*8]/co)*4096+Math.floor(this.list[e*8+2]/co),n=Array.from({length:e},(e,t)=>t).sort((e,n)=>t(e)-t(n));this.data=new Float32Array(e*8),n.forEach((e,n)=>{for(let t=0;t<8;t++)this.data[n*8+t]=this.list[e*8+t];let r=t(e),i=this.buckets.get(r);i?i[1]=n+1:this.buckets.set(r,[n,n+1])}),this.list.length=0}repack(e,t,n){let r=this.off.array,i=this.tint.array,a=this.data,o=n*n,s=0,c=Math.floor((e-n)/co),l=Math.floor((e+n)/co),u=Math.floor((t-n)/co),d=Math.floor((t+n)/co);for(let n=c;n<=l;n++)for(let c=u;c<=d;c++){let l=this.buckets.get(n*4096+c);if(l)for(let n=l[0];n<l[1]&&s<this.cap;n++){let c=a[n*8]-e,l=a[n*8+2]-t;if(!(c*c+l*l>o)){for(let e=0;e<4;e++)r[s*4+e]=a[n*8+e],i[s*4+e]=a[n*8+4+e];s++}}}return this.geo.instanceCount=s,this.off.clearUpdateRanges(),this.tint.clearUpdateRanges(),s>0&&(this.off.addUpdateRange(0,s*4),this.tint.addUpdateRange(0,s*4),this.off.needsUpdate=!0,this.tint.needsUpdate=!0),s}},uo=class{group=new Pe;drifts=[];kinds=new Map;lastAt=new je(1/0,1/0);total=0;drawn=0;constructor(e){this.group.name=`flowers`;let t=Wr(),n={lavender:Za(301),poppy:Qa(302,5,[.35,.58],.11,`#4a7a36`),pink:Qa(303,6,[.45,.72],.1,`#4d7d3a`),daisy:$a(304),yellow:eo(305),thrift:to(306),hydrangea:no(307),weed:ro(308),fern:io(309)};for(let e of oo)this.kinds.set(e,new lo(e,n[e],t,12e3));let r=Ln(5150),i=(e,t,n,i,a=1)=>{let o=this.kinds.get(e);Ga.set(Rn(r,ao[e])),Ga.offsetHSL(j(r,-.015,.015),0,j(r,-.05,.04));let[s,c]=so[e];o.list.push(t,n,i,r()*Math.PI*2,Ga.r,Ga.g,Ga.b,j(r,s,c)*a)},a=(t,n,a,o,s,c,l=1)=>{o>=6&&Number.isNaN(c)&&s.some(e=>e!==`weed`&&e!==`fern`)&&this.drifts.push([t,W(t,n),n,a]);for(let u=0;u<o;u++){let o=r()*Math.PI*2,u=a*r()**.75,d=t+Math.cos(o)*u,f=n+Math.sin(o)*u,p=s[Math.floor(r()*s.length)];if(Number.isNaN(c)){if(!e.free(d,f,p===`fern`||p===`weed`?0:.1))continue;i(p,d,W(d,f)-.03,f,l)}else i(p,d,c,f,l)}};for(let t of e.spots)a(t.x,t.z,t.r,t.n,t.kinds,t.y,t.s);let o=[[`lavender`],[`poppy`],[`daisy`],[`yellow`],[`pink`],[`daisy`,`yellow`],[`poppy`,`daisy`],[`lavender`,`pink`]],s=0;for(let t=0;t<900&&s<120;t++){let t=j(r,-280,250),n=10+r()**1.6*140,i=M(t)+n;if(Zr(i,t)>Yr(n,t)+.5||!e.free(i,t,1)||za(i,t)>.3||r()>.4+.6*(1-N(20,120,n)))continue;s++;let c=Rn(r,o);a(i,t,j(r,2.5,6.5),Math.round(j(r,12,34)*(.7+.6*lr(i*.1,t*.1,2))),c,NaN)}let c={lavender:`#8a7ab4`,daisy:`#c8c8a8`,yellow:`#c8b440`,pink:`#b07890`},l=[`lavender`,`poppy`,`daisy`,`yellow`,`pink`,`lavender`,`daisy`,`poppy`],u=[[M(80)+66,74],[M(80)+80,88],[M(80)+70,92],[80,-78],[90,-92],[70,-96],[96,-106],[62,-54],[58,-67],[84,-66]];for(let t=0,n=0;n<900&&t<52;n++){let n=t<u.length?u[t]:null,a=n?n[1]+j(r,-3,3):j(r,-275,245),o=n?n[0]+j(r,-3,3):M(a)+j(r,14,150),s=o-M(a);if(Zr(o,a)>Yr(s,a)+.5||!e.free(o,a,3)||za(o,a)>.3)continue;t++;let d=l[t%l.length],f=j(r,-.6,.6)+(r()<.5?0:Math.PI/2),p=j(r,9,24),m=p*j(r,.3,.5),h=Math.cos(f),g=Math.sin(f),_=Math.round(p*m*j(r,1.7,2.4));this.drifts.push([o,W(o,a),a,Math.min(p,9)]);for(let t=0;t<_;t++){let t=j(r,-1,1),n=(r()+r()+r()-1.5)*.8*(1-.5*Math.abs(t)),s=o+h*t*p-g*n*m,c=a+g*t*p+h*n*m;e.free(s,c,.1)&&i(r()<.12?d===`daisy`?`yellow`:`daisy`:d,s,W(s,c)-.03,c,j(r,1.1,1.4))}let v=c[d];v&&ri(o,a,f,p*.9,m*.8,.32,Ka.set(v))}let d=[[`daisy`,`yellow`],[`lavender`],[`pink`,`daisy`],[`yellow`],[`daisy`],[`lavender`,`pink`]];for(let t of Tr){let n=Rn(r,d),a=0;for(let o=0;o+1<t.length;o++){let[s,c]=t[o],[l,u]=t[o+1],f=Math.hypot(l-s,u-c),p=-(u-c)/f,m=(l-s)/f;for(let t=0;t<f;t+=.7){--a<0&&(n=Rn(r,d),a=6+Math.floor(r()*14));let o=t/f,h=(r()<.5?-1:1)*j(r,1.2,3.6),g=s+(l-s)*o+p*h,_=c+(u-c)*o+m*h;if(!(lr(g*2.5,_*2.5,5)<.3||!e.free(g,_,.1)||za(g,_)>.4))for(let t=0;t<3;t++){let t=g+j(r,-.5,.5),a=_+j(r,-.5,.5);e.free(t,a,.1)&&i(Rn(r,n),t,W(t,a)-.03,a)}}}}let f=[[`daisy`,`yellow`],[`pink`,`daisy`],[`lavender`],[`yellow`,`weed`],[`daisy`,`fern`],[`lavender`,`pink`]],p=Rn(r,f),m=0;for(let t=-226;t<166;t+=.55){--m<0&&(p=Rn(r,f),m=8+Math.floor(r()*20));let n=lr(t*3.1,7.7,11);if(!(n<.32))for(let a=0,o=1+Math.floor(n*4);a<o;a++){let n=4.3+r()**1.8*5.5,a=t+j(r,-.3,.3),o=M(a)+n;e.free(o,a,.1)&&za(o,a)<.45&&i(Rn(r,p),o,W(o,a)-.03,a,j(r,.95,1.2))}}ii();for(let e=0;e<70;e++){let t=e%2==0?j(r,225,300):j(r,-335,-262),n=j(r,-170,120),i=W(n,t);Zr(n,t)<Yr(Ba(n,t),t)+.5||i<-.5||za(n,t)>.32||a(n,t,j(r,1.5,4),Math.round(j(r,6,16)),r()<.6?[`thrift`]:[`yellow`,`thrift`],NaN)}for(let e=0;e<16;e++){let e=r()*Math.PI*2,t=j(r,5,24),n=Gr.x+Math.cos(e)*t,i=Gr.z+Math.sin(e)*t;W(n,i)<V.top-14||a(n,i,j(r,1.2,3),Math.round(j(r,5,12)),[`thrift`,`thrift`,`daisy`],NaN)}for(let e of this.kinds.values())this.total+=e.list.length/8,e.seal(),this.group.add(e.mesh)}update(e){if(Math.hypot(e.x-this.lastAt.x,e.z-this.lastAt.y)<4)return;this.lastAt.set(e.x,e.z);let t=Or.uFlowerFar.value.y+4,n=0;for(let r of this.kinds.values())n+=r.repack(e.x,e.z,t);this.drawn=n}counts(){let e={};for(let[t,n]of this.kinds)e[t]=n.mesh.geometry.instanceCount;return e}},fo=32,po=1/Math.sqrt(2.6),mo=new T,ho=new T,go=new T,_o=new T;function vo(e,t,n,r){let i=Ln(r),a=[],o=[],s=[],c=[],l=[];for(let r=0;r<e;r++){let e=i()*Math.PI*2,r=.21*Math.sqrt(i()),u=Math.cos(e)*r,d=Math.sin(e)*r,f=e+j(i,-.6,.6),p=Math.cos(f),m=Math.sin(f),h=j(i,.12,.42),g=j(i,.6,1),_=j(i,.017,.028)*n;mo.set(`#123a32`),ho.set(i()<.5?`#3a7340`:`#457d48`);let v=i();go.set(v<.3?`#7aa856`:v<.85?`#98ba66`:`#b9c47a`);let y=a.length/3;for(let e=0;e<=t;e++){let n=e/t,r=h*n*n*g,i=g*n*(1-h*.3*n),l=_*(1-n*.92),f=u+p*r,v=d+m*r;for(let e of[-1,1]){a.push(f,i,v),c.push(-m*l*e,p*l*e);let t=.35+.5*n,r=Math.hypot(p,t,m);o.push(p/r,t/r,m/r),n<.45?_o.copy(mo).lerp(ho,n/.45):_o.copy(ho).lerp(go,((n-.45)/.55)**.9),s.push(_o.r,_o.g,_o.b)}}for(let e=0;e<t;e++){let t=y+e*2;l.push(t,t+1,t+2,t+1,t+3,t+2)}}let u=new Te;return u.setAttribute(`position`,new C(a,3)),u.setAttribute(`normal`,new C(o,3)),u.setAttribute(`color`,new C(s,3)),u.setAttribute(`aEdge`,new C(c,2)),u.setIndex(l),u}function yo(e){let t=Or.uGrassFar.value;return Or.uGrassK.value*(1-.65*N(t.x,t.y,e)-.23*N(t.y,t.z,e)-.12*N(t.z,t.w,e))}var bo=class e{group=new Pe;chunks=[];total=0;drawn=0;draws=0;static async build(t,n){let r=new e;return await r.fill(t,n),r}constructor(){}async fill(e,t){this.group.name=`meadow`;let n=Vr(),r=vo(9,3,1,71),i=vo(5,2,1.35,72),a=new Map,o=Ln(9090),s=(e,t,n,r,i,s)=>{let c=Math.floor(e/fo)*4096+Math.floor(n/fo),l=a.get(c);l||a.set(c,l=[]),l.push(e,t-.04,n,o()*Math.PI*2,r,i,s,o())},c=(t,n)=>{let r=Ba(t,n);if(r<7.5)return;let i=lr(t*.07,n*.07,5),a=lr(t*.031+40,n*.027,8),c=(.45+.55*N(.25,.6,i))*N(7.5,11.5,r);if(r>95&&(c*=.65),o()>c||Zr(t,n)>Yr(r,n)+.5||!e.free(t,n,.15))return;let l=W(t,n);if(l<-1.5)return;let u=za(t,n);if(u>.36)return;let d=j(o,.7,1.12)*(1-.35*N(60,150,r))*(1-u*1.1);d*=.55+.45*N(.3,.55,a);let f=e.clearance(t,n,2),p=(1-N(.6,1.9,f))*N(.48,.62,lr(t*.55,n*.55,14));d*=(.55+.45*N(0,1.6,f))*(1-p)+p*1.05;let m=Math.min(1,Math.max(0,j(o,0,.75)+(i-.5)*.5));if(s(t,l,n,Math.max(.28,d),j(o,.85,1.25),m),p>.5)for(let r=0;r<2;r++){let r=t+j(o,-.3,.3),i=n+j(o,-.3,.3);e.free(r,i,.1)&&s(r,W(r,i),i,d*j(o,.75,1),j(o,.9,1.3),m)}},l=0;for(let e=-300;e<268;e+=po){for(let t=M(e)+7.5;t<M(e)+230;t+=po)c(t+j(o,-.95,.95)*po,e+j(o,-.95,.95)*po);++l%48==0&&await t()}await t();let u=(t,n)=>{if(o()>.85)return;let r=Ba(t,n);if(Zr(t,n)<Yr(r,n)+.5)return;let i=W(t,n);if(i<.5)return;let a=za(t,n);if(a>.32||!e.free(t,n,.1))return;let c=j(o,.35,.68)*(1-a);s(t,i,n,c,j(o,.9,1.3),j(o,.55,1))};for(let[e,t]of[[262,-175],[-298,-150]])for(let n=e-75;n<e+75;n+=po)for(let e=t;e<150;e+=po)u(e+j(o,-.95,.95)*po,n+j(o,-.95,.95)*po);for(let e=V.z-34;e<V.z+34;e+=po*.9)for(let t=V.x-34;t<V.x+34;t+=po*.9){let n=t+j(o,-.5,.5)*po,r=e+j(o,-.5,.5)*po;if(Math.hypot(n-Gr.x,r-Gr.z)<4)continue;let i=W(n,r);i<-1.1||za(n,r)>.3||i<-3+3.4&&o()>(i- -3-1.9)/1.5*.6||s(n,i,r,j(o,.6,.95),j(o,.9,1.3),j(o,.4,.95))}await t();let d=0;for(let[e,o]of a){++d%24==0&&await t();let a=o.length/8,s=Array.from({length:a},(e,t)=>t).sort((e,t)=>o[e*8+7]-o[t*8+7]),c=new Float32Array(a*4),l=new Float32Array(a*4),u=1/0,f=-1/0,p=1/0,m=-1/0,h=1/0,g=-1/0;s.forEach((e,t)=>{for(let n=0;n<4;n++)c[t*4+n]=o[e*8+n],l[t*4+n]=o[e*8+4+n];u=Math.min(u,c[t*4]),f=Math.max(f,c[t*4]),h=Math.min(h,c[t*4+1]),g=Math.max(g,c[t*4+1]),p=Math.min(p,c[t*4+2]),m=Math.max(m,c[t*4+2])});let _=new Se(c,4),v=new Se(l,4),y=new ye(new O((u+f)/2,(h+g)/2+.6,(p+m)/2),0);y.radius=Math.hypot(f-u,g-h+1.5,m-p)/2+1.5;let b=e=>{let t=new pe;t.index=e.index;for(let n of[`position`,`normal`,`color`,`aEdge`])t.setAttribute(n,e.getAttribute(n));return t.setAttribute(`aOff`,_),t.setAttribute(`aVar`,v),t.instanceCount=Math.min(a,32),t.boundingSphere=y,t},x=b(r),S=b(i),C=new D(e%2?S:x,n);C.matrixAutoUpdate=!1,C.name=`meadow chunk`,this.group.add(C),this.chunks.push({mesh:C,near:x,far:S,n:a,x0:u,x1:f,z0:p,z1:m,y:(h+g)/2}),this.total+=a}}update(e){let t=0,n=0,r=Or.uGrassFar.value.w;for(let i of this.chunks){let a=Math.max(i.x0-e.x,0,e.x-i.x1),o=Math.max(i.z0-e.z,0,e.z-i.z1),s=Math.hypot(a,o,Math.max(0,Math.abs(e.y-i.y)-6));if(s>r){i.mesh.visible=!1;continue}let c=yo(s),l=Math.min(i.n,Math.ceil(i.n*Math.min(1,c+.08)));i.mesh.visible=l>0;let u=s>46?i.far:i.near;i.mesh.geometry=u,u.instanceCount=l,t+=l,n++}this.drawn=t,this.draws=n}},xo=1,So=1,Co=(e,t,n)=>new O(e,t,n),wo=new E,To=Co(0,0,1),Eo=new T,Do=Co(0,0,0),Oo=Co(0,0,0),ko=new Ie,Ao=class{pos=[];nrm=[];uv=[];col=[];mat=[];wind=[];idx=[];get count(){return this.pos.length/3}geo(e,t,n){let r=this.count,i=e.attributes.position,a=e.attributes.normal,o=e.attributes.uv,s=e.attributes.color,c=e.attributes.aMat,l=e.attributes.aWind;t&&ko.getNormalMatrix(t);for(let e=0;e<i.count;e++){Do.fromBufferAttribute(i,e),Oo.fromBufferAttribute(a,e);let r=n?n(Do.y):l.getX(e);t&&(Do.applyMatrix4(t),Oo.applyMatrix3(ko).normalize()),this.pos.push(Do.x,Do.y,Do.z),this.nrm.push(Oo.x,Oo.y,Oo.z),this.uv.push(o.getX(e),o.getY(e)),this.col.push(s.getX(e),s.getY(e),s.getZ(e)),this.mat.push(c.getX(e)),this.wind.push(r)}let u=e.index;for(let e=0;e<u.count;e++)this.idx.push(r+u.getX(e));e.dispose()}card(e,t,n,r,i,a,o,s,c){let l=this.count;wo.setFromUnitVectors(To,t);let u=Math.cos(a),d=Math.sin(a),f=n/2,p=[[-f,-f,0,0],[f,-f,1,0],[-f,f,0,1],[f,f,1,1]];for(let[t,n,a,l]of p){Do.set(t*u-n*d,t*d+n*u,0).applyQuaternion(wo).add(e),this.pos.push(Do.x,Do.y,Do.z),this.nrm.push(i.x,i.y,i.z);let[f,p]=Yn(s,a,l);this.uv.push(f,p),this.col.push(r.r,r.g,r.b),this.mat.push(o),this.wind.push(c)}this.idx.push(l,l+1,l+2,l+1,l+3,l+2)}build(){let e=new Te;return e.setAttribute(`position`,new C(this.pos,3)),e.setAttribute(`normal`,new C(this.nrm,3)),e.setAttribute(`uv`,new C(this.uv,2)),e.setAttribute(`color`,new C(this.col,3)),e.setAttribute(`aMat`,new C(this.mat,1)),e.setAttribute(`aWind`,new C(this.wind,1)),e.setIndex(this.count>65535?new _(this.idx,1):new le(this.idx,1)),e.computeBoundingSphere(),e}};function jo(e,t=.12){let n=e()*2-1,r=e()*Math.PI*2,i=Math.sqrt(1-n*n);return Co(i*Math.cos(r),n*.85+t,i*Math.sin(r)).normalize()}var Mo=[`#3f7d3a`,`#468a3c`,`#3a7444`,`#4f8a3a`,`#437f40`,`#2f6e4c`,`#5b9a3e`],No=[`#2f5a45`,`#365f48`,`#2c5440`],Po=[`#3d7a3f`,`#4a8040`,`#3a7048`,`#527f3c`];function Fo(e,t,n,r,i,a,o,s,c,l,u=1,d=.35,f=1/0){for(let o of n){let n=o.c.distanceTo(r)<f,p=xo<1?1:.74,m=I(Cr(o.r*(n?.82:.68)*p,k.treeMass,.18,t()*50),Eo.set(i[Math.floor(t()*i.length)]).multiplyScalar(n?.78:.88),P.foliage,0);m.scale(1,u,1),m.translate(o.c.x,o.c.y,o.c.z),wr(m,r,.55,u<1?1/.6:1),e.geo(m,null,l);for(let n=0,f=Math.round(a*xo);n<f;n++){let n=jo(t,u<1?.3:.12),a=o.r*j(t,.72,1),f=Co(o.c.x+n.x*a,o.c.y+n.y*a*u,o.c.z+n.z*a),p=f.clone().sub(r);p.y/=u<1?.6:1,p.normalize().lerp(n,d).normalize();let m=p.clone().add(Co(j(t,-.5,.5),j(t,-.25,.5),j(t,-.5,.5))).normalize();Eo.set(i[Math.floor(t()*i.length)]).multiplyScalar(j(t,.85,1.15)),e.card(f,m,j(t,s[0],s[1])*o.r*So,Eo,p,t()*6.283,P.leafCard,t()<.82?c:Vn.small,l(f.y))}}for(let a=0,f=Math.round(o*xo);a<f;a++){let a=n[Math.floor(t()*n.length)],o=jo(t,u<1?.2:0),f=a.r*j(t,.95,1.12),p=Co(a.c.x+o.x*f,a.c.y+o.y*f*u,a.c.z+o.z*f),m=!1;for(let e of n)e!==a&&p.distanceTo(e.c)<e.r*.92&&(m=!0);if(m)continue;let h=p.clone().sub(r).normalize().lerp(o,Math.max(.3,d)).normalize(),g=o.clone().add(Co(j(t,-.6,.6),j(t,-.5,.3),j(t,-.6,.6))).normalize();Eo.set(i[Math.floor(t()*i.length)]).multiplyScalar(j(t,.9,1.2)),e.card(p,g,j(t,s[0],s[1])*a.r*1.1*So,Eo,h,t()*6.283,P.fringeCard,c,l(p.y))}}var Io=(e,t)=>n=>Math.min(1,Math.max(0,(n-.8)/Math.max(e-.8,.5)))**2*t,Lo=(e,t,n,r)=>B(e,t,n,`#5b4634`,P.bark,6,r);function Ro(e,t,n){let r=Ln(t.seed),i=t.scale;xo=t.far?.32:1,So=t.far?1.35:1,k.treeCards<1&&(xo*=k.treeCards,So*=Math.min(1.5,1/Math.sqrt(k.treeCards)));let a=r()*Math.PI*2,o=new we().compose(Co(t.x,n,t.z),new E().setFromAxisAngle(Co(0,1,0),a),Co(i,i,i)),s=new Ao,c=0,l=0;if(t.kind===`round`||t.kind===`tall`||t.kind===`hero`){let e=t.kind===`tall`,n=t.kind===`hero`;l=n?j(r,4.6,5.4):e?j(r,3.6,4.4):j(r,2.6,3.3);let i=n?j(r,4.2,4.8):e?j(r,2.4,2.9):j(r,2.5,3.1),a=Co(j(r,-.3,.3),l,j(r,-.3,.3));c=n?.46:.3;let o=Io(l+i*(e?1.7:1.3),n?.7:.9);s.geo(Lo(Co(0,-.3,0),a,c,c*.6),null,o);let u=Co(a.x,l+i*(e?.75:.5),a.z),d=r()*Math.PI*2,f=Co(Math.cos(d),0,Math.sin(d)).multiplyScalar(i*.28),p=n?13:7+Math.floor(r()*3),m=[{c:u.clone(),r:i*.6}];for(let t=0;t<p;t++){let c=t/p*Math.PI*2+j(r,-.5,.5),h=i*j(r,.45,.85),g=(t%3==0?.45:t%3==1?-.25:.1)+j(r,-.2,.2),_=Co(u.x+Math.cos(c)*h,u.y+g*i*(e?1.3:.85),u.z+Math.sin(c)*h);_.addScaledVector(f,Math.max(0,Math.cos(c-d))*.8+.2),m.push({c:_,r:i*j(r,.38,.54)}),s.geo(Lo(Co(a.x*.6,l*.7,a.z*.6),Co(_.x*.85,_.y-i*.18,_.z*.85),.13*(n?1.7:1),.055),null,o)}Fo(s,r,m,u,Mo,n?36:28,n?260:130,[.64,.94],Vn.ovate,o,1,.55,i*.72)}else if(t.kind===`pine`){l=j(r,5.6,7.6);let e=Co(j(r,-1,1),0,j(r,-1,1)).normalize().multiplyScalar(l*.22),t=Co(e.x*.4,l*.5,e.z*.4),n=Co(e.x,l,e.z);c=.26;let i=Io(l+1.2,.6);s.geo(Lo(Co(0,-.3,0),t,.26,.2),null,i),s.geo(Lo(t,n,.2,.1),null,i);let a=[{c:Co(n.x,l+.5,n.z),r:j(r,1.9,2.4)}],o=5+Math.floor(r()*3);for(let t=0;t<o;t++){let t=r()*Math.PI*2,n=l*j(r,.4,.92),o=j(r,1.5,2.8),c=Co(e.x*n/l,n,e.z*n/l),u=c.clone().add(Co(Math.cos(t)*o,j(r,.2,.7),Math.sin(t)*o));s.geo(Lo(c,u,.08,.04),null,i),a.push({c:u.clone().add(Co(0,.35,0)),r:j(r,1.3,1.9)})}Fo(s,r,a,Co(n.x,l*.8,n.z),No,26,34,[.55,.8],Vn.lance,i,.42)}else if(t.kind===`poplar`||t.kind===`conifer`){let e=t.kind===`poplar`;l=e?j(r,7.5,9.5):j(r,6,8),c=e?.24:.22;let n=Io(l+1,e?1:.5),i=Co(j(r,-.15,.15),l,j(r,-.15,.15));s.geo(Lo(Co(0,-.3,0),i,c,c*.5),null,n);let a=[],o=e?10:6+Math.floor(r()*2);for(let t=0;t<o;t++){let n=t/(o-1),s=l*(e?.3+n*.78:.22+n*.86),c=e?1.15*(1-.55*Math.abs(n-.4)**1.5):2.1*(1-n*.82),u=r()*Math.PI*2,d=c*.18;a.push({c:Co(i.x*n+Math.cos(u)*d,s,i.z*n+Math.sin(u)*d),r:c*j(r,.9,1.1)})}Fo(s,r,a,Co(i.x,l*.62,i.z),e?Mo:No,e?8:14,e?44:28,e?[.5,.72]:[.55,.78],e?Vn.ovate:Vn.lance,n,e?1:.55,.3)}else{let e=t.kind===`hedge`,n=e?.7:j(r,.55,.85);l=n*1.6;let i=Co(0,n*.95,0),a=[{c:i.clone(),r:n}],o=2+Math.floor(r()*3);for(let e=0;e<o;e++){let e=r()*Math.PI*2;a.push({c:Co(Math.cos(e)*n*.6,n*j(r,.6,1.1),Math.sin(e)*n*.6),r:n*j(r,.55,.8)})}Fo(s,r,a,i,Po,e?26:24,e?34:40,[.5,.75],r()<.6?Vn.broad:Vn.ovate,e=>Math.min(1,Math.max(0,e/(n*2)))*.55,1,.5)}return e.geo(s.build(),o,null),{trunk:c*i,h:l*i}}var zo=.12;function Bo(e,t,n,r){let i=t.y!==void 0&&!Number.isNaN(t.y)?t.y:W(t.x,t.z)-.15,{trunk:a,h:o}=Ro(e,t,i);if(a>0)r.push({x:t.x,z:t.z,r:a+.12,top:i+o,kind:a>=zo?void 0:`plant`}),n.rect(t.x-a-.25,t.x+a+.25,t.z-a-.25,t.z+a+.25);else if(t.kind===`bush`||t.kind===`hedge`){let e=.45*t.scale;r.push({x:t.x,z:t.z,r:e,top:i+o*.8,kind:`plant`})}}async function Vo(e,t,n,r=async()=>{}){let i=new Pe;i.name=`trees`;let a=Ur(),o=0,s=0;for(let c of e){if(!c.spots.length)continue;i.children.length&&await r();let e=new Ao;for(let r of c.spots)Bo(e,r,t,n);o+=c.spots.length;for(let t of e.mat)(t===P.leafCard||t===P.fringeCard)&&s++;let l=new D(e.build(),a);l.name=`trees: ${c.name}`,l.matrixAutoUpdate=!1,c.name.startsWith(`hill`)||k.reflTrees<1&&c.name!==`island`?An(l,1):An(l,1,2),i.add(l)}return{group:i,trees:o,cards:Math.round(s/4)}}var Ho={xlow:{grass:.4,far:[13,30,56,75],flowers:[36,48]},low:{grass:.55,far:[16,38,70,95],flowers:[45,60]},med:{grass:.8,far:[19,44,85,120],flowers:[58,78]},high:{grass:1,far:[22,50,100,140],flowers:[70,95]}};function Uo(e){let t=Ho[e];Or.uGrassK.value=t.grass,Or.uGrassFar.value.set(t.far[0],t.far[1],t.far[2],t.far[3]),Or.uFlowerFar.value.set(t.flowers[0],t.flowers[1])}function Wo(e){let t=Ln(6060),n=()=>Math.floor(t()*1e9),r=[],i=[],a=[],o=[],s=[],c=e=>e<-40?r:i,l=(t,n,r,i=.32)=>e.free(t,n,r)&&za(t,n)<i,u=(e,t)=>Zr(e,t)<Yr(Ba(e,t),t)+.5,d=[],f=(e,t,n)=>d.every(r=>(r.x-e)**2+(r.z-t)**2>n*n),p=(r,i,a,o,s,p)=>{let m=Math.cos(a),h=Math.sin(a),g=t(),_=()=>{let e=t();return g<.55?e<.12?`conifer`:e<.36?`tall`:`round`:g<.75?e<.7?`conifer`:e<.85?`pine`:`round`:e<.35?`poplar`:e<.5?`conifer`:e<.7?`tall`:`round`};for(let e=0,a=0;e<s&&a<s*6;a++){let a=j(t,-.5,.5)*o,s=(t()+t()+t()-1.5)*p,g=r+m*a-h*s,v=i+h*a+m*s,y=t()<.12?j(t,1.35,1.6):.6+t()**1.4*.7;u(g,v)&&l(g,v,2.5)&&f(g,v,2.3+y*1.2)&&(e++,d.push({x:g,z:v}),c(v).push({x:g,z:v,kind:_(),scale:y,seed:n()}))}for(let e=0;e<s;e++){let e=j(t,-.6,.6)*o,a=(t()<.5?-1:1)*j(t,p*.8,p*1.8),s=r+m*e-h*a,d=i+h*e+m*a;u(s,d)&&l(s,d,1)&&c(d).push({x:s,z:d,kind:`bush`,scale:j(t,.8,1.4),seed:n()})}e.spot(r+j(t,-6,6),i+j(t,-6,6),3,14,[`daisy`,`pink`,`fern`,`lavender`])};for(let e=0,n=0;e<17&&n<600;n++){let n=j(t,-270,235),r=j(t,50,165),i=M(n)+r;if(!u(i,n)||!l(i,n,4))continue;e++;let a=t()<.55;p(i,n,Math.PI/2+j(t,-.5,.5),a?j(t,28,50):j(t,10,18),5+Math.floor(t()*(a?10:6)),a?3.2:5)}p(M(-195)+92,-195,Math.PI/2,80,18,9),p(M(-160)+118,-160,Math.PI/2+.3,40,10,6);let m=r=>{for(let i=0;i+1<r.length;i++){let[a,o]=r[i],[s,u]=r[i+1],p=Math.hypot(s-a,u-o),m=Math.max(1,Math.round(p/1.7));for(let r=0;r<m;r++){let i=(r+t()*.5)/m,p=o+(u-o)*i,h=a+(s-a)*i+j(t,1.3,1.9),g=M(p)+h;e.free(g,p,.6)&&(t()<.07&&l(g+1,p,2.5)&&f(g+1,p,3.4)?(d.push({x:g+1,z:p}),c(p).push({x:g+1,z:p,kind:`round`,scale:j(t,.8,1.05),seed:n()})):c(p).push({x:g,z:p,kind:t()<.6?`hedge`:`bush`,scale:j(t,.85,1.25),seed:n()}))}}};m([[62,-112],[63.5,-92],[64,-70],[65.5,-52],[66,-40]]),m([[30,57],[30.5,75],[31,95]]),m([[44,66],[44,98]]),m([[7.4,-100],[7.4,-58]]);for(let e=0,r=0;e<16&&r<400;r++){let r=j(t,-260,230),i=j(t,40,160),a=M(r)+i;if(!u(a,r)||!l(a,r,3))continue;e++;let o=t();c(r).push({x:a,z:r,kind:o<.25?`tall`:o<.4?`conifer`:o<.5?`poplar`:`round`,scale:j(t,.65,1.45),seed:n()})}for(let e=0,r=0;e<5&&r<200;r++){let r=j(t,-250,220),i=j(t,45,150),a=M(r)+i;if(!u(a,r)||!l(a,r,3))continue;e++;let o=j(t,0,Math.PI),s=4+Math.floor(t()*5),p=j(t,4.2,5.5);for(let e=0;e<s;e++){let i=a+Math.cos(o)*p*e+j(t,-.6,.6),s=r+Math.sin(o)*p*e+j(t,-.6,.6);u(i,s)&&l(i,s,2)&&f(i,s,3)&&(d.push({x:i,z:s}),c(s).push({x:i,z:s,kind:`poplar`,scale:j(t,.85,1.15),seed:n()}))}}for(let e of[-140,-128,-104,-76,-52,-30,-12,8,26,44,64,82,98,118,136,154]){let r=e+j(t,-4,4),i=j(t,10.5,14),a=M(r)+i;l(a,r,2.5,.4)&&f(a,r,7)&&(d.push({x:a,z:r}),c(r).push({x:a,z:r,kind:t()<.2?`tall`:`round`,scale:j(t,1.2,1.55),seed:n()}))}c(78).push({x:M(80)+73.5,z:80,kind:`hero`,scale:1,seed:4242});for(let e=0,r=0;e<70&&r<1800;r++){let r=j(t,-280,245),i=8+t()**1.5*140,a=M(r)+i;if(u(a,r)&&l(a,r,1.2,.36)){e++;for(let e=0,i=t()<.75?1:2;e<i;e++){let i=a+(e?j(t,-2.2,2.2):0),o=r+(e?j(t,-2.2,2.2):0);(e===0||u(i,o)&&l(i,o,.8,.4))&&c(o).push({x:i,z:o,kind:`bush`,scale:j(t,.6,1.4),seed:n()})}}}let h=Ln(6161),g=[],_=[];for(let e=0,t=0;e<40&&t<1200;t++){let t=j(h,-290,250),n=j(h,170,430),r=M(t)+n;if(!u(r,t)||!l(r,t,4,.4))continue;e++;let i=h()<.6,a=i?j(h,40,90):j(h,14,26),o=i?12+Math.floor(h()*12):6+Math.floor(h()*6),s=Math.PI/2+j(h,-.35,.35),c=Math.cos(s),p=Math.sin(s),m=i?6:8;for(let e=0,n=0;e<o&&n<o*5;n++){let n=j(h,-.5,.5)*a,i=(h()+h()-1)*m,o=r+c*n-p*i,s=t+p*n+c*i,v=j(h,1.15,1.85);if(!u(o,s)||!l(o,s,2,.42)||!f(o,s,3.2+v*1.5))continue;e++,d.push({x:o,z:s});let y=h();(s<-40?g:_).push({x:o,z:s,kind:y<.14?`conifer`:y<.38?`tall`:`round`,scale:v,seed:Math.floor(h()*1e9),far:Ba(o,s)>215})}}for(let e=0,t=0;e<70&&t<900;t++){let t=j(h,-290,250),n=j(h,165,440),r=M(t)+n;if(!u(r,t)||!l(r,t,2,.42)||!f(r,t,6))continue;e++,d.push({x:r,z:t});let i=h()<.45;(t<-40?g:_).push({x:r,z:t,kind:i?`bush`:h()<.3?`tall`:`round`,scale:i?j(h,1.6,2.4):j(h,.9,1.4),seed:Math.floor(h()*1e9),far:Ba(r,t)>215})}let v=Ln(6464),y=(t,n,r,i,a,o,s,c)=>{for(let l=0,u=0;l<i&&u<i*6;u++){let i=v()*Math.PI*2,u=a*Math.sqrt(v()),d=n+Math.cos(i)*u,f=r+Math.sin(i)*u;if(W(d,f)<o||za(d,f)>.5||!e.free(d,f,1.2)||t.some(e=>Math.hypot(e.x-d,e.z-f)<2.2))continue;l++;let p=1-u/a,m=u>a*.75&&v()<.55,h=m?`bush`:v()<s?`pine`:`round`;t.push({x:d,z:f,kind:h,scale:m?j(v,.9,1.3):j(v,.75,.95)+(c-.95)*p,seed:Math.floor(v()*1e9)})}};for(let[t,n]of[[262,a],[-298,o]]){let r=[];for(let n=0;r.length<4&&n<600;n++){let n=t+j(v,-50,50),i=j(v,-165,120);u(i,n)||W(i,n)<3||za(i,n)>.4||!e.free(i,n,3)||r.some(([e,t])=>Math.hypot(e-i,t-n)<40)||r.push([i,n])}for(let[e,t]of r)y(n,e,t,6+Math.floor(v()*4),j(v,6,9),1,.55,1.45)}for(let e=0,t=0;e<2&&t<300;t++){let t=v()*Math.PI*2,n=j(v,13,24);if(Math.cos(t)*.52-Math.sin(t)*.85>.2)continue;let r=Gr.x+Math.cos(t)*n,i=Gr.z+Math.sin(t)*n;W(r,i)<2||za(r,i)>.4||(e++,y(s,r,i,5,5,1,.7,1.05))}for(let e=0,r=0;e<30&&r<600;r++){let r=t()*Math.PI*2,i=j(t,12,44),a=Gr.x+Math.cos(r)*i,o=Gr.z+Math.sin(r)*i;if(!(W(a,o)<1.5||za(a,o)>.5)){e++;for(let e=0,r=2+Math.floor(t()*4);e<r;e++){let e=a+j(t,-2.6,2.6),r=o+j(t,-2.6,2.6);W(e,r)>1&&s.push({x:e,z:r,kind:`bush`,scale:j(t,.8,1.35),seed:n()})}}}let b=Ln(6262);for(let e=-242;e<-142;e+=j(b,3.5,6)){let t=M(e)+j(b,67,86);u(t,e)&&l(t,e,2,.4)&&f(t,e,4.2)&&(d.push({x:t,z:e}),r.push({x:t,z:e,kind:b()<.25?`tall`:`round`,scale:j(b,1.1,1.6),seed:Math.floor(b()*1e9)}))}for(let[t,n,r,i]of[[262,1.3,-190,a],[-298,4.1,-165,o]])for(let a=r+35;a<125;a+=j(b,3,5)){if(Math.sin(a*.045+n*3)+.5*Math.sin(a*.11+n)<-.15)continue;let r=t+10*Math.sin(a*.021+n)+5*Math.sin(a*.067+n*2)+j(b,-5,5);u(a,r)||W(a,r)<3||za(a,r)>.5||!e.free(a,r,2)||i.push({x:a,z:r,kind:b()<.35?`bush`:`round`,scale:j(b,1.2,1.8),seed:Math.floor(b()*1e9),far:!0})}let x=Ln(6363),S=e=>e-Math.floor(e),C=(e,t)=>{let n=S(e*.1031),r=S(t*.1031),i=S(e*.1031),a=n*(r+33.33)+r*(i+33.33)+i*(n+33.33);return n+=a,r+=a,i+=a,S((n+r)*i)},w=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=(e,t,n)=>e+(t-e)*n;return c(c(C(n,r),C(n+1,r),o),c(C(n,r+1),C(n+1,r+1),o),s)},ee=new Set;for(let t=-275;t<245;t+=1.5)for(let n=30;n<205;n+=1.5){let r=M(t)+n+j(x,-.4,.4);if(W(r,t)<9||!u(r,t))continue;let i=.94*r+.34*t,a=-.34*r+.94*t,o=i+3.5*Math.sin(a*.043+1),s=a+3*Math.sin(i*.061+2),l=Math.floor(o/46),p=Math.floor(s/34),m=o/46-l,h=s/34-p,g=Math.min(m,1-m)*46,_=Math.min(h,1-h)*34,v=C((m<.5?l:l+1)+5.1,p+5.1)<=.62,y=C(l+9.3,(h<.5?p:p+1)+9.3)<=.55;if(!(v&&g<.9||y&&_<.9)||w(o*.09+4,s*.09+4)<.24)continue;let b=`${Math.round(r/3.2)},${Math.round(t/3.2)}`;if(ee.has(b)||za(r,t)>.42||!e.free(r,t,1.2))continue;ee.add(b);let S=x()<.06&&f(r,t,5);S&&d.push({x:r,z:t}),c(t).push({x:r,z:t,kind:S?x()<.5?`round`:`tall`:`bush`,scale:S?j(x,1,1.4):j(x,1.35,1.9),seed:Math.floor(x()*1e9)})}for(let e=0,t=0;e<14&&t<900;t++){let t=j(x,-265,235),n=j(x,45,190),r=M(t)+n,i=W(r,t);if(!((W(r+14,t)+W(r-14,t)+W(r,t+14)+W(r,t-14))/4-i<.9||!u(r,t)||!l(r,t,3,.4)||!f(r,t,6))){e++;for(let e=0,n=5+Math.floor(x()*5);e<n;e++){let e=r+j(x,-9,9),n=t+j(x,-9,9);if(!u(e,n)||!l(e,n,2.2,.42)||!f(e,n,3.2))continue;d.push({x:e,z:n});let i=x();c(n).push({x:e,z:n,kind:i<.45?`conifer`:i<.75?`round`:`tall`,scale:j(x,.95,1.45),seed:Math.floor(x()*1e9)})}}}for(let e=0,t=0;e<7&&t<400;t++){let t=j(x,-250,225),n=j(x,55,175),r=M(t)+n;u(r,t)&&l(r,t,5,.3)&&f(r,t,14)&&(e++,d.push({x:r,z:t}),c(t).push({x:r,z:t,kind:`hero`,scale:j(x,1,1.25),seed:Math.floor(x()*1e9)}))}for(let t=0,n=0;t<12&&n<400;n++){let n=b()*Math.PI*2,r=j(b,12,36),i=Gr.x+Math.cos(n)*r,a=Gr.z+Math.sin(n)*r;Math.cos(n)*.52-Math.sin(n)*.85>.35&&r<24||W(i,a)<1.5||za(i,a)>.42||!e.free(i,a,2.5)||(t++,s.push({x:i,z:a,kind:`bush`,scale:j(b,1.8,2.5),seed:Math.floor(b()*1e9)}))}return[{name:`hill south`,spots:r},{name:`hill north`,spots:i},{name:`hill far south`,spots:g},{name:`hill far north`,spots:_},{name:`north headland`,spots:a},{name:`south headland`,spots:o},{name:`island`,spots:s}]}var Go=[[19.5,-160,`round`,.9],[31.5,-166.5,`round`,.95],[43.5,-186.2,`tall`,.9],[31,-204.2,`round`,.85],[42.5,-150.5,`round`,1],[56,-175,`tall`,1],[56,-201,`round`,1.05],[20,-228,`round`,.9],[44.5,-225,`round`,.95],[9.2,-186.8,`round`,.75],[61,-160,`round`,1.1],[60,-214,`tall`,.95]],Ko=class e{group=new Pe;meadow;flowers;trees=0;leafCards=0;static async build(t,n,r,i,a){let o=new e;o.group.name=`flora`;let s=Ln(3131),c=[...r];for(let[e,n,r,i]of Go){let a=M(n)+e;t.free(a,n,1.6)&&c.push({x:a,z:n,kind:r,scale:i*1.2,seed:Math.floor(s()*1e9)})}let l=[{name:`town`,spots:c.filter(e=>e.y!==void 0||t.free(e.x,e.z,.5))},...Wo(t)];for(let e of l)for(let t of e.spots){if(t.y!==void 0&&!Number.isNaN(t.y))continue;let e=t.kind!==`bush`&&t.kind!==`hedge`;ni(t.x,t.z,(e?t.kind===`hero`?8:5.2:2.2)*t.scale,e?.55:.35)}ii();let u=await Vo(l,t,n,a);return o.trees=u.trees,o.leafCards=u.cards,o.group.add(u.group),await i(`trees`),o.meadow=await bo.build(t,a),await i(`meadow`),o.flowers=new uo(t),o.group.add(o.meadow.group,o.flowers.group),await i(`flowers`),o}constructor(){}update(e){this.meadow.update(e),this.flowers.update(e)}},qo=(e,t,n)=>new O(e,t,n),Jo=e=>Math.atan(sr(e));function Yo(e,t,n,r,i=0){return L(e,M(n)+t,r,n,0,Jo(n)+i,0)}function Xo(e,t){let n=[];n.push(B(qo(0,-.4,0),qo(0,e,0),.15,`#6e5d49`,P.bark,8,.12));let r=z(.17,.17,1.8,`#ffffff`,P.guard,10);r.translate(0,.9,0),n.push(r),n.push(L(R(1.8,.12,.12,`#4a3d30`),0,e-.5,0)),n.push(L(R(1.15,.1,.1,`#4a3d30`),0,e-1.3,0));let i=[];for(let t of[-.72,0,.72])n.push(L(z(.05,.06,.16,`#dcdcd4`,P.metal,6),t,e-.36,0)),i.push(qo(t,e-.28,0));for(let t of[-.46,.46])n.push(L(z(.04,.05,.12,`#dcdcd4`,P.metal,6),t,e-1.18,0)),i.push(qo(t,e-1.12,0));n.push(B(qo(-.62,e-.55,0),qo(0,e-1.1,0),.03,`#4a4a4a`,P.metal,4)),n.push(B(qo(.62,e-.55,0),qo(0,e-1.1,0),.03,`#4a4a4a`,P.metal,4)),t&&(n.push(L(z(.28,.28,.8,`#8f959a`,P.metal,12),0,e-2.6,.36)),n.push(L(z(.3,.3,.06,`#747a7e`,P.metal,12),0,e-2.18,.36)));for(let t=2.2;t<e-1.5;t+=.45)n.push(L(R(.22,.03,.03,`#555555`),0,t,0,0,t*2));return{geo:n,tips:i}}function Zo(e){let t=[];return t.push(L(z(.12,.15,.4,`#2f4a45`,P.metal,8),0,.2,0)),t.push(B(qo(0,0,0),qo(0,e,0),.07,`#2f4a45`,P.metal,8,.05)),t.push(B(qo(0,e-.05,0),qo(-.55,e+.25,0),.04,`#2f4a45`,P.metal,5)),t.push(B(qo(-.55,e+.25,0),qo(-1.05,e+.12,0),.04,`#2f4a45`,P.metal,5)),t.push(L(z(.22,.08,.16,`#2f4a45`,P.metal,10),-1.1,e+.04,0)),t.push(L(z(.15,.12,.14,`#ffe2a0`,P.glow,10),-1.1,e-.1,0)),t}function Qo(){let e=[];for(let t=0;t<3;t++)e.push(L(R(.12,.04,1.7,`#a07a52`,P.planks),-.15+t*.14,.45,0));for(let t=0;t<2;t++)e.push(L(R(.04,.11,1.7,`#a07a52`,P.planks),.2+t*.02,.62+t*.16,0,0,0,-.2));for(let t of[-.72,.72])e.push(L(R(.5,.06,.06,`#2f3335`,P.metal),0,.42,t)),e.push(L(R(.06,.45,.06,`#2f3335`,P.metal),-.18,.22,t)),e.push(L(R(.06,.9,.06,`#2f3335`,P.metal),.2,.45,t,0,0,-.2));return e}function $o(e){let t=[L(z(.035,.035,2.5,`#b8bcc0`,P.metal,6),0,1.25,.03)],n=`#1b1814`,r=2.3,i=(e,n,r,i=0)=>t.push(L(e,n,r,-.045,0,0,i));if(e===`curveL`||e===`curveR`||e===`fork`){if(t.push(L(R(.62,.62,.03,`#eeb622`,P.metal),0,r,-.01,0,0,Math.PI/4)),t.push(L(R(.7,.7,.02,n,P.metal),0,r,.01,0,0,Math.PI/4)),e===`fork`)i(R(.07,.26,.02,n),0,2.1799999999999997),i(R(.06,.2,.02,n),-.07,2.38,.55),i(R(.06,.2,.02,n),.07,2.38,-.55);else{let t=e===`curveL`?1:-1;i(R(.07,.3,.02,n),-.02*t,2.1799999999999997),i(R(.07,.22,.02,n),.06*t,2.3899999999999997,-.6*t),i(R(.16,.05,.02,n),.12*t,2.48,-.6*t)}}else if(e===`keep`){let e=z(.32,.32,.03,`#2a62b0`,P.metal,20);e.rotateX(Math.PI/2),t.push(L(e,0,r,-.01)),i(R(.07,.32,.02,`#f4f2ea`),.04,2.26,-.75),i(R(.2,.06,.02,`#f4f2ea`),-.06,2.4,-.75)}else if(e===`noEntry`){let e=z(.34,.34,.03,`#c8302c`,P.metal,20);e.rotateX(Math.PI/2),t.push(L(e,0,r,-.01)),i(R(.44,.11,.02,`#f4f2ea`),0,r)}else{t.push(L(R(.66,.66,.03,`#2a62b0`,P.metal),0,r,-.01));let e=new Fe;e.moveTo(-.22,.02),e.lineTo(.22,.02),e.lineTo(.15,-.08),e.lineTo(-.15,-.08),e.closePath(),i(I(new xe(e),`#f4f2ea`,P.plain).rotateY(Math.PI),0,r),i(R(.025,.2,.02,`#f4f2ea`),0,2.42),i(R(.4,.03,.02,`#f4f2ea`),0,2.13)}return t}function es(e,t,n,r,i,a){let o=Math.hypot(r-t,i-n),s=Math.max(1,Math.ceil(o/.55));for(let o=0;o<=s;o++){let c=o/s,l=t+(r-t)*c,u=n+(i-n)*c;e.colliders.push({x:l,z:u,r:.3,top:oi(l,u)+a})}}function ts(e,t,n,r,i,a){let o=Math.hypot(r-t,i-n),s=Math.max(1,Math.round(o/1.8)),c=[];for(let o=0;o<=s;o++){let l=o/s,u=t+(r-t)*l,d=n+(i-n)*l,f=oi(u,d);c.push(qo(u,f,d)),e.out.push(L(R(.1,1.15,.1,a,P.bark),u,f+.5,d,j(e.r,-.04,.04),j(e.r,-.2,.2),j(e.r,-.04,.04))),o%2==0&&e.layout.spot(u,d,.55,3,[`daisy`,`weed`,`yellow`,`poppy`,`fern`]),o%5==2&&e.layout.perches.push([u,f+1.12,d,e.r()*6.28])}for(let t=0;t<s;t++)for(let n of[.95,.5])e.out.push(B(c[t].clone().setY(c[t].y+n),c[t+1].clone().setY(c[t+1].y+n),.04,a,P.bark,4));es(e,t,n,r,i,1.1),e.layout.seg(t,n,r,i,.25)}function ns(e,t){for(let n=0;n+1<t.length;n++){let[r,i]=t[n],[a,o]=t[n+1],s=Math.hypot(a-r,o-i),c=(a-r)/s,l=(o-i)/s;for(let t=0;t<s;t+=j(e.r,.32,.46)){let n=r+c*t,a=i+l*t,o=oi(n,a);for(let[t,r]of[[.18,.3],[.48,.26],[.7,.22]]){let i=I(Cr(r*j(e.r,.85,1.2),1,.25,e.r()*90),e.r()<.5?`#9a9488`:`#8a857c`,P.stone);i.scale(j(e.r,1.1,1.5),j(e.r,.7,.9),1),e.stone.push(L(i,n+j(e.r,-.06,.06),o+t,a+j(e.r,-.06,.06),0,Math.atan2(-l,c)+j(e.r,-.3,.3),0))}e.r()<.28&&e.layout.spot(n+l*.5*(e.r()<.5?1:-1),a-c*.5,.55,3,[`fern`,`weed`,`daisy`,`poppy`,`yellow`])}es(e,r,i,a,o,.8),e.layout.seg(r,i,a,o,.5)}}function rs(e,t,n){let r=Kr+.14,i=Math.max(1,Math.round(Math.abs(n-t)/1.5)),a=[];for(let o=0;o<=i;o++){let s=t+(n-t)*o/i,c=M(s)+r;a.push(qo(c,0,s)),e.out.push(L(R(.08,1,.08,`#eee8dc`,P.plain),c,.5,s))}for(let t=0;t<i;t++)for(let[n,r]of[[1,.04],[.52,.028]])e.out.push(B(a[t].clone().setY(n),a[t+1].clone().setY(n),r,`#eee8dc`,P.plain,5));es(e,a[0].x,t,a[i].x,n,1)}function is(e,t){let n={out:[],wires:[],stone:[],r:Ln(2323),layout:e,colliders:t},{out:r}=n,i=4.3,a=8.6,o=[];for(let n=er+6,s=0;n<168;n+=34,s++){let c=Xo(a,s%4==1),l=oi(M(n)+i,n),u=Jo(n),d=new we().compose(qo(M(n)+i,l,n),new E().setFromAxisAngle(qo(0,1,0),u),qo(1,1,1));for(let e of c.geo)r.push(e.applyMatrix4(d));o.push({z:n,tips:c.tips.map(e=>e.clone().applyMatrix4(d))}),t.push({x:M(n)+i,z:n,r:.2,top:l+a}),e.spot(M(n)+i+.5,n,.8,5,[`weed`,`daisy`,`yellow`,`fern`]);let f=qo(.36,8.16,0).applyMatrix4(d);e.perches.push([f.x,f.y,f.z,u+Math.PI/2])}for(let e=0;e+1<o.length;e++)for(let t=0;t<5;t++){let r=o[e].tips[t],i=o[e+1].tips[t];n.wires.push(...xr(r,i,j(n.r,.55,.85)*(t<3?1:1.15),k.wireR,`#2a2a2a`,10))}let s=(e,t)=>n.wires.push(...xr(e,t,.35+e.distanceTo(t)*.012,.01,`#2a2a2a`,8));for(let[e,t,n,r,i]of[[-156,14,-150,7,-152],[-156,13.5,-160.5,6.5,-158.5],[-190,14,-192,7,-190.2],[-190,14,-192,7,-194],[-224,15,-218,7.5,-219.5],[-224,15,-218,7.5,-216.5]]){let a=o.find(t=>Math.abs(t.z-e)<1);if(!a)continue;let c=M(n)+t-r/2-.03;s(a.tips[3],qo(c,oi(c,i)+3.7,i))}{let n=-183.4,i=[19.6,31,43].map(i=>{let a=M(n)+i,o=oi(a,n);return r.push(B(qo(a,o-.3,n),qo(a,o+6.2,n),.12,`#6e5d49`,P.bark,7,.1)),r.push(L(R(.12,.1,.9,`#4a3d30`),a,o+5.8,n)),t.push({x:a,z:n,r:.17,top:o+6.2}),e.spot(a,-183.8,.5,3,[`fern`,`weed`,`daisy`]),qo(a,o+5.85,n)}),a=o.find(e=>Math.abs(e.z+190)<1);a&&s(a.tips[4],i[0]),s(i[0],i[1]),s(i[1],i[2]);for(let[e,t,n]of[[0,24.5,-177.6],[1,37,-188.8],[2,50,-189.6],[1,38,-174.1]])s(i[e],qo(M(n)+t,oi(M(n)+t,n)+3.5,n))}for(let n of[-200,-165,-130,-95,-60,-25,10,45,72,104,138]){let i=4.05,a=M(n)+i,o=oi(a,n);for(let e of Zo(4.4))r.push(Yo(e,i,n,o));t.push({x:a,z:n,r:.17,top:o+4.6}),e.spot(a+.4,n,1,9,[`daisy`,`yellow`,`weed`,`fern`,`pink`,`poppy`])}for(let n of[-150,-100,-40,30,100]){let i=Kr+.55;for(let e of Zo(3.8))r.push(Yo(e,i,n,0,Math.PI));t.push({x:M(n)+i,z:n,r:.17,top:4});let a=n+.7;r.push(Yo(R(.5,.42,.5,`#b7ae9c`,P.stone),i,a,.21)),e.spot(M(a)+i,a,.15,3,[`daisy`,`pink`,`yellow`,`poppy`],.42,.7),t.push({x:M(a)+i,z:a,r:.3,top:.45});let o=n+3;for(let e of Qo())r.push(Yo(e,-4.75,o,0));for(let e of[-.6,.6])t.push({x:M(o+e)-4.75,z:o+e,r:.32,top:.9});e.perches.push([M(o)-4.55,.86,o,Math.PI/2])}for(let[n,i]of Er){let a=oi(M(i)+n,i);for(let e of Qo())r.push(Yo(e,n,i,a-.02));for(let e of[-.6,.6])t.push({x:M(i+e)+n,z:i+e,r:.32,top:a+.9});e.rect(M(i)+n-.6,M(i)+n+.6,i-1.1,i+1.1),e.spot(M(i)+n+1.2,i-1.4,1.2,9,[`lavender`,`daisy`,`yellow`])}let c=(n,i,a,o)=>{let s=oi(M(a)+i,a);for(let e of $o(n))r.push(Yo(e,i,a,s,o?Math.PI:0));t.push({x:M(a)+i,z:a,r:.12,top:s+2.6}),e.spot(M(a)+i,a,.5,3,[`weed`,`daisy`,`yellow`])};c(`curveR`,4.1,122,!1),c(`curveL`,4.1,-112,!0),c(`fork`,4.2,-177.5,!0),c(`keep`,4.15,-196,!1),c(`harbour`,Kr+.8,-188.6,!0),c(`noEntry`,3.1,er-1.5,!0);for(let e of[-2.6,-.9,.8,2.5]){let n=er-2.5,i=R(1.6,.8,.45,`#ffffff`,P.guard);r.push(Yo(i,e,n,.4)),t.push({x:M(n)+e,z:n,r:.5,top:.8})}rs(n,-186.2,-191.3),rs(n,-194.7,-203.3),rs(n,-206.7,-212);let l=(e,t)=>[M(t)+e,t];ts(n,...l(7.4,-100),...l(7.4,-58),`#7a6650`),ts(n,...l(44,66),...l(44,98),`#7a6650`),ns(n,[l(62,-112),l(63.5,-92),l(64,-70),l(65.5,-52),l(66,-40)]),ns(n,[l(30,57),l(30.5,75),l(31,95)]),ns(n,[l(54,-186.6),l(57.5,-186.6)]);for(let t of Tr){e.line(t,.85);for(let r=0;r+1<t.length;r++){let[i,a]=t[r],[o,s]=t[r+1],c=Math.hypot(o-i,s-a);for(let t=0;t<c;t+=j(n.r,2.2,4.2)){let r=t/c,l=n.r()<.5?-1:1,u=-(s-a)/c,d=(o-i)/c;e.spot(i+(o-i)*r+u*l*1.25,a+(s-a)*r+d*l*1.25,.6,3,[`daisy`,`yellow`,`lavender`,`poppy`,`pink`])}}}let u=new Pe;u.name=`street`;let d=new D(Sr(r),Wt(F.pole,1));An(d,1,2);let f=new D(Sr(n.stone),Wt(F.berm,.8));An(f,1);let p=new D(Sr(n.wires),Wt(F.wire,0));return An(p,1),u.add(d,f,p),u}var as=(e,t,n)=>new O(e,t,n),os=[`#8a6f52`,`#7a6248`,`#9a7d5c`],ss=[`#e8632c`,`#f0a030`,`#e84a3a`,`#f4f1ea`,`#3a7ab0`];function cs(e,t,n,r,i=.55,a=0){let o=Rn(e.r,os);e.out.push(L(R(i,i,i,o,P.planks),t,n+i/2,r,0,a,0));for(let o of[-.18,.18])e.out.push(L(R(i+.02,.05,i+.02,`#5b4836`,P.planks),t,n+i/2+o*i,r,0,a,0))}function ls(e,t,n,r,i=!1){let a=z(.27,.24,.82,Rn(e.r,[`#7a5a3e`,`#6d5238`,`#4f6a6a`]),P.planks,12),o=[-.3,0,.3].map(e=>L(z(.285,.285,.04,`#3a3a3a`,P.metal,12),0,e,0));for(let s of[a,...o])i&&s.rotateZ(Math.PI/2),e.out.push(L(s,t,n+(i?.27:.41),r))}function us(e,t,n,r){for(let i=0;i<3;i++){let a=new S(.26-i*.04,.045,5,16);a.rotateX(Math.PI/2),e.out.push(L(I(a,`#cdbf9a`,P.plain),t,n+.045+i*.07,r))}e.out.push(B(as(t+.24,n+.18,r),as(t+.6,n+.03,r+.25),.04,`#cdbf9a`,P.plain,5))}function ds(e,t,n,r,i){let a=[R(.62,.05,.46,`#7a6248`,P.planks)];a[0].translate(0,.025,0);let o=R(.56,.3,.42,`#3c4a44`,P.plain);o.translate(0,.2,0),a.push(o);for(let e of[-.26,0,.26]){let t=new S(.22,.015,4,10,Math.PI);t.rotateY(Math.PI/2),t.translate(e,.08,0),a.push(I(t,`#5b4836`,P.bark))}for(let e of[-.12,.12])a.push(B(as(-.3,.29,e),as(.3,.29,e),.012,`#5b4836`,P.bark,4));for(let o of a)e.out.push(L(o,t,n,r,0,i,0))}function fs(e,t,n,r,i){for(let a=0;a<i;a++){let o=e.r()*Math.PI*2,s=j(e.r,0,.35);e.out.push(L(vr(j(e.r,.1,.15),Rn(e.r,ss),P.plain,10,7),t+Math.cos(o)*s,n+.12+(a>i*.6?.18:0),r+Math.sin(o)*s))}}function ps(e,t,n,r){e.out.push(L(R(.7,.38,.42,`#6d5946`,P.planks),t,n+.19,r)),e.out.push(L(R(.74,.05,.46,`#5b4836`,P.planks),t,n+.38,r)),e.layout.spot(t,r,.18,4,[`pink`,`daisy`,`poppy`,`yellow`],n+.38,.7),e.colliders.push({x:t,z:r,r:.4,top:n+.45})}function ms(e,t,n,r,i=`#9aa3a6`){e.out.push(L(z(.17,.13,.3,i,P.metal,12),t,n+.15,r)),e.out.push(L(z(.18,.18,.03,`#7d8588`,P.metal,12),t,n+.3,r));let a=new S(.17,.008,3,12,Math.PI);a.rotateY(.6),e.out.push(L(I(a,`#5f6669`,P.metal),t,n+.3,r))}function hs(e){let t=H.z,n=H.deck,r=t+H.half-.36,i=t-H.half+.36;us(e,-83.2,n,r-.05),ms(e,-83.9,n,r+.05),e.colliders.push({x:-83.2,z:r+.05,r:.34,top:n+.32},{x:-83.9,z:r+.05,r:.22,top:n+.32});let a=t+H.half-.12;e.out.push(B(as(-83.60000000000001,n+.03,r+.02),as(-86.5,n+1.06,a),.016,`#7a5636`,P.planks,5)),e.out.push(L(z(.05,.05,.05,`#2c3135`,P.metal,8),-83.95,n+.2,r+.05,Math.PI/2,0,0)),cs(e,-83.6,n,i+.04,.5,.2),e.out.push(L(R(.2,.26,.2,`#ffe2a0`,P.glow),-83.6,n+.63,i+.04)),e.out.push(L(z(.02,.15,.1,`#2c3135`,P.metal,8),-83.6,n+.81,i+.04)),ys(e,-82.9,n,i+.02,2,-.15),e.colliders.push({x:-83.6,z:i-.06,r:.36,top:n+.85},{x:-82.9,z:i-.06,r:.38,top:n+.45});let o=H.x1+1,s=t+H.half-.16-.24,c=n+3.3-.75;e.out.push(B(as(o,n+3.3,s),as(o,c+.2,s),.006,`#2c3135`,P.metal,3));let l=new Ne(.2,10,5,0,Math.PI*2,Math.PI/2,Math.PI/2);e.out.push(L(I(l,`#6d5946`,P.planks),o,c+.2,s)),e.layout.spot(o,s,.16,5,[`pink`,`poppy`,`yellow`,`pink`],c+.18,.75)}function gs(e){hs(e);let t=H.z,n=H.deck,r=t+H.half-.5,i=t-H.half+.5;cs(e,-72.3,n,r,.55,.05),cs(e,-71.7,n,r,.55,-.08),cs(e,-72,n+.55,r,.5,.3),e.colliders.push({x:-72.3,z:r,r:.36,top:n+1.1},{x:-71.7,z:r,r:.36,top:n+1.1}),e.layout.perches.push([-72,n+1.06,r,.4]),ls(e,-66.3,n,i),ls(e,-65.7,n,i+.05),ls(e,-67.2,n,i+.02,!0),e.colliders.push({x:-66.3,z:i,r:.32,top:n+.85},{x:-65.7,z:i,r:.32,top:n+.85},{x:-67.2,z:i,r:.4,top:n+.55});let a=I(Cr(.6,1,.3,4.2),`#3f5048`,P.plain);a.scale(1.6,.42,.95),e.out.push(L(a,-52.5,n+.12,r-.05)),fs(e,-52.3,n+.12,r-.05,4),e.colliders.push({x:-52.5,z:r-.05,r:.6,top:n+.45}),us(e,-47,n,i),e.colliders.push({x:-47,z:i,r:.35,top:n+.25}),ds(e,-37.4,n,r,.05),ds(e,-36.7,n,r,-.04),ds(e,-37.05,n+.33,r,.2),e.colliders.push({x:-37.4,z:r,r:.35,top:n+.7},{x:-36.7,z:r,r:.35,top:n+.7});let o=t+H.half+.06;for(let t=0;t<4;t++){let r=-41.6+t*.55,i=j(e.r,.25,.45);e.out.push(B(as(r,n+1,o),as(r,n+1-i,o+.04),.008,`#cdbf9a`,P.plain,3)),e.out.push(L(vr(.12,Rn(e.r,ss),P.plain,10,7),r,n+1-i-.1,o+.05))}ps(e,-57.45,n,t-H.half+.38),ps(e,-23.45,ia(-23.45),t+H.half-.38);let s=e=>H.x1+.08+Math.round((e-H.x1-.08)/1.7)*1.7;for(let[r,i]of[[-94,1],[-60.4,1],[-45.1,-1],[-30,1],[-62.1,-1]])e.layout.perches.push([s(r),n+1.02,t+i*(H.half-.06),Math.PI/2]);e.layout.perches.push([-58,n+3.42,t-H.half+.16+.42,0],[-24,n+3.42,t+H.half-.16-.42,Math.PI])}function _s(e,t){let n=-179.2,r=M(n)+-10.9,i=2.6,a=3.2,o=2.15,s=2.65,c=Math.min(oi(r-i/2,n),oi(r+i/2,n),oi(r,n-a/2),oi(r,-177.6))-.12,{out:l}=e;l.push(L(R(2.8000000000000003,.35,3.4000000000000004,`#9a948a`,P.stone),r,c+.1,n)),l.push(L(R(i,o,a,`#5a4636`,P.planks),r,c+.25+o/2,n));let u=.5,d=new Fe([new je(-2.6/2,0),new je(i/2,0),new je(i/2,u)]),f=new ne(d,{depth:a,bevelEnabled:!1});f.translate(0,0,-3.2/2),l.push(L(I(f,`#5a4636`,P.planks),r,c+.25+o,n));let p=Math.atan2(u,i),m=i/Math.cos(p)+.6;l.push(L(R(m,.06,3.7,`#5f7f86`,P.metal),r-.05,c+.25+o+u/2+.04,n,0,0,p));for(let e=0;e<9;e++)l.push(L(R(m,.04,.05,`#4f6a70`,P.metal),r-.05,c+.25+o+u/2+.09,n-a/2-.2+3.6/8*e,0,0,p));l.push(L(R(.08,.6,.8,`#20262c`,P.glass),r-i/2-.03,c+1.5,-179.79999999999998)),l.push(L(R(.1,.08,.96,`#d8d0bc`),r-i/2-.05,c+1.84,-179.79999999999998)),l.push(L(R(.1,.08,.96,`#d8d0bc`),r-i/2-.05,c+1.17,-179.79999999999998)),l.push(L(R(.9,1.9,.08,`#6d5a48`,P.planks),r+.3,c+.25+.95,-177.57));for(let e=0;e<8;e++){let t=new S(.28,.065,6,4,Math.PI/4);t.rotateZ(e*Math.PI/4),t.rotateY(Math.PI/2),l.push(L(I(t,e%2?`#f2eee6`:`#d0493c`,P.plain),r-i/2-.1,c+1.55,-178.45))}for(let t=0;t<3;t++)l.push(L(vr(.13,Rn(e.r,ss),P.plain,10,7),r-.4+t*.4,c+1.55,n-a/2-.12));for(let e of[0,.35])l.push(B(as(r+.3+e,c+.05,n-a/2-.45),as(r+.45+e,c+2.1,n-a/2-.06),.03,`#b89a6a`,P.planks,5));t.push({x0:r-i/2-.15,x1:r+i/2+.15,z0:n-a/2-.15,z1:-177.45,top:c+.25+s}),e.colliders.push({x:r,z:n,r:1.55,top:c+s,kind:`house`}),e.layout.rect(r-i/2-.4,r+i/2+.4,n-a/2-.4,-177.2),e.layout.perches.push([r-i/2+.2,c+.25+o+.1,n,Math.PI/2]);let h=oi(r+.2,n-a/2-1.1);ds(e,r-.5,h,n-a/2-1,.3),ds(e,r+.25,h,n-a/2-1.15,-.2),cs(e,r+i/2+.6,oi(r+i/2+.6,-178.39999999999998),-178.39999999999998,.5,.4),fs(e,r-i/2-.8,oi(r-i/2-.8,-178),-178,6),e.colliders.push({x:r-.1,z:n-a/2-1.05,r:.55,top:h+.4},{x:r+i/2+.6,z:-178.39999999999998,r:.38,top:oi(r+i/2+.6,-178.39999999999998)+.55}),e.layout.spot(r+i/2+.6,-180.2,1.1,7,[`thrift`,`thrift`,`yellow`])}var vs=[`#3a7ab0`,`#e8e4da`,`#e8632c`,`#4f8a6a`];function ys(e,t,n,r,i,a){for(let o=0;o<i;o++){let i=Rn(e.r,vs),s=a+j(e.r,-.12,.12);e.out.push(L(R(.72,.2,.46,i,P.plain),t+j(e.r,-.04,.04),n+.1+o*.21,r,0,s,0)),e.out.push(L(R(.76,.03,.5,`#2c2f33`,P.plain),t,n+.2+o*.21,r,0,s,0))}}function bs(e,t,n,r,i=!0){if(e.out.push(L(z(.15,.19,.55,`#33383d`,P.metal,10),t,n+.275,r)),e.out.push(L(z(.22,.22,.08,`#33383d`,P.metal,10),t,n+.59,r)),i){let i=new S(.19,.035,5,14);i.rotateX(Math.PI/2-.2),e.out.push(L(I(i,`#cdbf9a`,P.plain),t,n+.45,r)),us(e,t+.45,n,r+.2)}e.colliders.push({x:t,z:r,r:.25,top:n+.63})}function xs(e,t,n,r,i){let a=[R(1.6,.06,.42,`#8a6f52`,P.planks),R(1.6,.36,.05,`#8a6f52`,P.planks)];a[0].translate(0,.45,0),a[1].translate(0,.72,-.2);for(let e of[-.7,.7])a.push(R(.06,.45,.4,`#33383d`,P.metal).translate(e,.22,0));for(let o of a)e.out.push(L(o,t,n,r,0,i,0));let o=Math.cos(i)*.6,s=-Math.sin(i)*.6;e.colliders.push({x:t+o,z:r+s,r:.32,top:n+.9},{x:t-o,z:r-s,r:.32,top:n+.9})}function Ss(e,t,n,r){e.out.push(L(z(.06,.08,2.3,`#2c3135`,P.metal,8),t,n+1.15,r)),e.out.push(L(R(.26,.34,.26,`#ffe2a0`,P.glow),t,n+2.45,r)),e.out.push(L(z(.02,.2,.14,`#2c3135`,P.metal,8),t,n+2.68,r)),e.colliders.push({x:t,z:r,r:.14,top:n+2.7})}function Cs(e,t,n,r,i=1){e.out.push(L(z(.24*i,.17*i,.38*i,`#b5643e`,P.plain,10),t,n+.19*i,r)),e.out.push(L(z(.26*i,.26*i,.05*i,`#a35a38`,P.plain,10),t,n+.37*i,r)),e.layout.spot(t,r,.12*i,3,[`pink`,`poppy`,`yellow`,`lavender`,`daisy`],n+.36*i,.7),e.colliders.push({x:t,z:r,r:.27*i,top:n+.4*i})}function ws(e){let t=H.z,n=t+H.half-.5,r=t-H.half+.5;ys(e,-30.6,ia(-30.6),r,3,.04),ys(e,-29.8,ia(-29.8),r+.02,2,-.06),e.colliders.push({x:-30.2,z:r,r:.55,top:ia(-30.2)+.7}),cs(e,-26.4,ia(-26.4),n,.55,.1),cs(e,-25.8,ia(-25.8),n,.5,-.15),ys(e,-26.1,ia(-26.1)+.55,n,1,.2),e.colliders.push({x:-26.1,z:n,r:.6,top:ia(-26.1)+.8}),us(e,-21.2,ia(-21.2),r),e.colliders.push({x:-21.2,z:r,r:.35,top:ia(-21.2)+.25});let i=ia(-17.5),a=I(Cr(.6,1,.3,7.1),`#3f5048`,P.plain);a.scale(1.5,.75,.14),e.out.push(L(a,-17.5,i+.62,t+H.half-.04)),fs(e,-16.7,i,n+.15,2),e.colliders.push({x:-17.5,z:n+.2,r:.45,top:i+1});for(let n=0;n<3;n++){let r=-13.2+n*1.1,i=ia(r),a=t-H.half-.1;e.out.push(B(as(r,i+1,a+.06),as(r,i+.62,a),.01,`#cdbf9a`,P.plain,3)),e.out.push(L(z(.12,.12,.48,n===1?`#f4f1ea`:`#2f6e9a`,P.plain,10),r,i+.36,a))}let o=(e,t)=>[M(t)+e,t];for(let t of[-189.4,-197.2])bs(e,o(-5.05,t)[0],0,t);for(let t of[-190.9,-195.3])Ss(e,o(-4.9,t)[0],0,t);{let[t,n]=o(-4.2,-187.6);ds(e,t,0,n,.4),ds(e,t+.1,0,n-.7,.2),ds(e,t+.05,.33,n-.35,.6),e.colliders.push({x:t+.05,z:n-.35,r:.7,top:.7})}{let[t,n]=o(-4.25,-199.6);cs(e,t,0,n,.6,.3),cs(e,t+.05,.6,n,.5,.1),ys(e,t+.1,0,n-.8,3,.4),e.colliders.push({x:t,z:n-.4,r:.8,top:1.1})}{let[t,n]=o(-4.75,-201.9);xs(e,t,0,n,-Math.PI/2+.2)}bs(e,o(-5.05,-207.4)[0],0,-207.4);{let[t,n]=o(-4.3,-208.8);ys(e,t,0,n,2,.3),ds(e,t+.1,0,n-.8,.5),e.colliders.push({x:t,z:n-.4,r:.7,top:.6})}{let[t,n]=o(-4.3,-202.7);for(let r of[0,.3])e.out.push(B(as(t-.4+r,.02,n),as(t+.2+r,2,n-.1),.03,`#b89a6a`,P.planks,5));e.colliders.push({x:t,z:n,r:.35,top:2})}for(let[t,n,r]of[[3.35,-188.4,1],[3.4,-189.2,.8],[3.35,-197.6,1.1],[3.4,-198.5,.85],[3.4,-183.2,1]]){let[i]=o(t,n);Cs(e,i,Math.max(.02,oi(i,n)),n,r)}}function Ts(e){let t=-185.5,n=M(t)+-15.8,r=oi(n,t),i=new Ne(1,20,8,0,Math.PI*2,Math.PI/2,Math.PI/2);i.scale(1.3,.48,.62);let a=new we().compose(as(n,r+.36,t),new E().setFromEuler(new De(.2,.5,.06,`YXZ`)),as(1,1,1));e.hull.push(I(i,`#eeeae0`,P.plain).applyMatrix4(a));let o=[L(R(1.9,.04,.6,`#9a7d5c`,P.planks),0,-.36,0),L(R(.22,.04,1.05,`#8a6f52`,P.planks),-.35,-.12,0),L(R(.22,.04,.9,`#8a6f52`,P.planks),.5,-.14,0),B(as(-.9,-.08,-.25),as(.9,-.05,.3),.025,`#b89a6a`,P.planks,5)],s=new S(1,.03,4,28);s.rotateX(Math.PI/2),s.scale(1.3,1,.62),o.push(I(s,`#3d7f86`,P.plain));for(let t of o)e.out.push(t.applyMatrix4(a));for(let i of[-.8,0,.8])e.colliders.push({x:n+Math.cos(.5)*i,z:t-Math.sin(.5)*i,r:.6,top:r+.8});e.layout.spot(n+1.6,-184.3,1.2,6,[`thrift`,`yellow`])}function Es(e,t,n){let r={out:[],hull:[],r:Ln(8181),colliders:t,layout:e};gs(r),ws(r),_s(r,n),Ts(r);for(let t of[-3.2,3.4]){let n=H.z+t,r=M(n)-8.6;e.spot(r,n,1.6,10,[`thrift`,`thrift`,`yellow`,`daisy`])}let i=new Pe;i.name=`harbour`;let a=new D(Sr(r.out),Wt(F.pier,1)),o=new D(Sr(r.hull),Wt(F.pier,1,2));for(let e of[a,o])An(e,1,2),i.add(e);return i}var Ds=(e,t,n)=>new O(e,t,n),Os=-226,ks=166,As=80;function js(e){let t=Jr(e);return t+.42*(-7-t)+.7*Math.sin(e*.11+1.3)+.4*Math.sin(e*.37)}var Ms=[`#8f8558`,`#857d52`,`#9a8f62`,`#8a7f55`,`#a09264`],Ns=[`#b7a77e`,`#c0b08a`,`#ad9f78`],Ps=[`#f2ebdc`,`#efd9c4`,`#e8c2b0`,`#f4e2c8`,`#d9a68a`,`#e6e0d4`],Fs=[`#a39d90`,`#958e82`,`#b0a898`,`#8a847a`,`#a39a8a`,`#c0b8a8`],Is=[`#b9ae9c`,`#a89c88`,`#c8bfae`,`#9e9282`];function Ls(e,t,n,r,i){let a=.3,o=(W(t+a,n)-W(t-a,n))/(2*a),s=(W(t,n+a)-W(t,n-a))/(2*a);return e.rotateY(i),L(e,t,W(t,n)+r,n,-Math.atan(s),0,Math.atan(o))}function Rs(e,t,n,r){let i=j(e,.16,.42),a=j(e,.035,.07),o=new Ee(i,a,3,1),s=o.attributes.position,c=j(e,-.5,.5);for(let e=0;e<s.count;e++){let t=s.getX(e)/i;s.setY(e,s.getY(e)+c*i*t*t)}return o.rotateX(-Math.PI/2),I(o,Rn(e,r?Ns:Ms),P.plain),Ls(o,t,n,.012,e()*Math.PI)}function zs(e,t,n){let r=j(e,.08,.18),i=new ae(1,1);return i.scale(r*j(e,1.2,2),r*.28,r),I(i,Rn(e,Ms),P.plain),Ls(i,t,n,r*.05,e()*Math.PI)}function Bs(e,t,n){let r=j(e,.018,.04),i;return e()<.75?(i=new Ne(r,7,2,0,Math.PI*2,0,Math.PI/2),i.scale(1,.5,1.15)):(i=new he(r*.08,r*.5,r*2.6,5,1),i.rotateZ(Math.PI/2),i.translate(0,r*.35,0)),I(i,Rn(e,Ps),P.plain),Ls(i,t,n,0,e()*Math.PI*2)}function Vs(e,t,n,r){let i=r?j(e,.06,.13):j(e,.025,.06),a=new ae(1,0);return a.scale(i*j(e,1,1.5),i*j(e,.45,.7),i),I(a,Rn(e,Fs),P.stone),Ls(a,t,n,i*.15,e()*Math.PI)}function Hs(e,t,n,r,i,a){let o=e()*Math.PI,s=Math.cos(o),c=Math.sin(o),l=Rn(e,Is),u=Ds(n-s*i/2,0,r-c*i/2),d=Ds(n+s*i/2,0,r+c*i/2),f=Ds(n+j(e,-.1,.1)*i*-c,0,r+j(e,-.1,.1)*i*s);for(let e of[u,d,f])e.y=W(e.x,e.z)+a*.55;t.push(B(u,f,a,l,P.bark,6,a*.9),B(f,d,a*.9,l,P.bark,6,a*.55));for(let n=0;n<(i>1.2?2:1);n++){let n=j(e,.25,.75),r=u.clone().lerp(d,n);r.y=W(r.x,r.z)+a*.6;let o=j(e,.6,1.4)*(e()<.5?1:-1),f=Ds(r.x+(-c*o+s*.3)*i*.3,0,r.z+(s*o+c*.3)*i*.3);f.y=W(f.x,f.z)+a*.4+j(e,0,.12),t.push(B(r,f,a*.45,l,P.bark,5,a*.25))}}function Us(e,t,n,r,i){let a=Math.hypot(r-t,i-n),o=(r-t)/a,s=(i-n)/a,c=Math.atan2(o,s);for(let r=0,i=0;r<a;r+=.62,i++){let a=i%2?.1:-.1,l=t+o*r-s*a,u=n+s*r+o*a,d=new Ne(1,8,3,0,Math.PI*2,0,Math.PI/2);d.scale(.055,.006,.12),e.push(L(I(d,`#c4ad84`,P.plain),l,W(l,u)-.004,u,0,c,0))}}function Ws(e,t,n,r){let i=W(n,r),a=`#dcc596`;e.push(L(z(.55,.7,.18,a,P.plain,14),n,i+.06,r)),e.push(L(z(.26,.3,.3,a,P.plain,10),n,i+.3,r));for(let t=0;t<6;t++){let o=t/6*Math.PI*2;e.push(L(R(.07,.07,.07,a,P.plain),n+Math.cos(o)*.22,i+.48,r+Math.sin(o)*.22,0,-o,0))}for(let[t,o]of[[.42,.25],[-.38,-.3]])e.push(L(z(.11,.13,.26,a,P.plain,8),n+t,i+.2,r+o)),e.push(L(z(0,.12,.14,a,P.plain,8),n+t,i+.4,r+o));let o=n+.85,s=r-.35,c=W(o,s);e.push(L(z(.12,.09,.2,`#e84a3a`,P.plain,12),o,c+.1,s)),e.push(L(z(.125,.125,.02,`#f0a030`,P.plain,12),o,c+.2,s)),e.push(B(Ds(o+.25,c+.01,s+.35),Ds(o+.45,c+.42,s+.6),.015,`#3a7ab0`,P.plain,4)),e.push(L(R(.14,.02,.18,`#3a7ab0`,P.plain),o+.22,c+.03,s+.3,0,.6,0)),t.push({x:n,z:r,r:.7,top:i+.5})}function Gs(e,t,n,r){for(let i of[-.09,.09]){let a=new he(1,1,1,10);a.scale(.05,.02,.13),e.push(L(I(a,`#2f8f8a`,P.plain),t+Math.cos(r)*i,W(t,n)+.01,n-Math.sin(r)*i,0,r+i,0))}}function Ks(e,t,n,r,i){let a=W(n,r);e.push(L(R(.6,.36,.38,`#3a7ab0`,P.plain),n,a+.18,r,0,i,0)),e.push(L(R(.62,.07,.4,`#f4f1ea`,P.plain),n,a+.39,r,0,i,0)),e.push(L(R(.3,.04,.05,`#f4f1ea`,P.plain),n,a+.45,r,0,i,0)),t.push({x:n,z:r,r:.38,top:a+.45})}function qs(e,t,n,r){let i=W(n,r),a=Ds(.12,1,.05).normalize(),o=Ds(n,i-.25,r).addScaledVector(a,2.35);e.push(B(Ds(n,i-.25,r),o,.022,`#e8e2d6`,P.metal,6));let s=new E().setFromUnitVectors(Ds(0,1,0),a),c=o.clone().addScaledVector(a,-.36);for(let t=0;t<8;t++){let n=new he(.05,1.15,.38,3,1,!1,t/8*Math.PI*2,Math.PI/4);n.translate(0,.19,0),I(n,t%2?`#f4ecd8`:`#e8604c`,P.cloth),n.applyQuaternion(s),e.push(L(n,c.x,c.y,c.z))}let l=new he(1.15,1.15,.1,24,1,!0);I(l,`#2f8f8a`,P.cloth),l.applyQuaternion(s);let u=c.clone().addScaledVector(a,-.05);e.push(L(l,u.x,u.y,u.z));let d=z(.012,.03,.08,`#c9b07a`,P.metal,6);d.applyQuaternion(s);let f=o.clone().addScaledVector(a,.04);e.push(L(d,f.x,f.y,f.z)),t.push({x:n,z:r,r:.18,top:i+2.3})}function Js(e,t,n,r){let i=[`#2f8f8a`,`#f1e8d2`,`#e88a78`,`#f1e8d2`,`#2f8f8a`],a=.85;i.forEach((o,s)=>{let c=R(1.7,.012,a/i.length+.002,o,P.cloth);c.translate(0,0,-.85/2+(s+.5)*(a/i.length)),e.push(Ls(c,t,n,.012,r))})}function Ys(e,t,n,r){let i=W(n,r);e.push(L(z(.21,.17,.28,`#c8a46a`,P.plain,12),n,i+.14,r));for(let t of[.06,.15,.25])e.push(L(z(.21-(.28-t)*.12+.006,.21-(.28-t)*.12+.006,.018,`#9a7a48`,P.plain,12),n,i+t,r));let a=new S(.17,.012,4,12,Math.PI);e.push(L(I(a,`#9a7a48`,P.plain),n,i+.28,r,0,.6,0)),e.push(L(z(.05,.05,.36,`#e88a78`,P.cloth,8),n+.05,i+.36,r-.03,.4,0,.25)),t.push({x:n,z:r,r:.25,top:i+.4})}function Xs(e,t){let n=Ln(9393),r=new Map,i=(e,t)=>{let n=Math.max(0,Math.floor((e-Os)/As)),i=r.get(n);i||r.set(n,i=[]),i.push(t)},a=[],o=(e,t)=>M(t)+e,s=(t,n,r=0)=>e.free(t,n,r);for(let e=Os;e<ks;e+=.22){let t=Math.sin(e*.043+.4)*.5+Math.sin(e*.131+2.1)*.35+Math.sin(e*.37)*.15;if(t<-.35)continue;let r=.25+.25*Math.min(1,(t+.35)*1.4);for(let t=0;t<2;t++){if(n()>r)continue;let t=e+j(n,-.11,.11),a=js(t)+j(n,-.45,.45)*(n()<.2?2.5:1),c=o(a,t);if(!s(c,t))continue;let l=n();i(t,l<.72?Rs(n,c,t,a>js(t)+.25):l<.84?zs(n,c,t):l<.94?Bs(n,c,t):Vs(n,c,t,!1))}}for(let e=0;e<70;e++){let e=j(n,Os,ks),t=n()<.55?-7-j(n,.3,1.6):js(e)+j(n,-1.2,1.2),r=Math.floor(j(n,12,40)),a=j(n,.4,1.4);for(let c=0;c<r;c++){let r=n()*Math.PI*2,c=Math.sqrt(n())*a,l=e+Math.sin(r)*c*1.6,u=o(t+Math.cos(r)*c*.6,l);s(u,l)&&i(l,Vs(n,u,l,n()<.25))}}for(let e=0;e<420;e++){let e=j(n,Os,ks),t=Jr(e),r=o(t+1.6+n()**1.4*(js(e)-t),e);s(r,e)&&i(e,Bs(n,r,e))}for(let r=0,c=0;r<120&&c<34;r++){let r=j(n,-222,162),l=n()<.35,u=o(l?j(n,-11.5,-8.2):js(r)+j(n,-.6,.8),r);if(!s(u,r,l?1.2:.4))continue;c++;let d=l?j(n,1.4,3.2):j(n,.4,1.1),f=l?j(n,.07,.13):j(n,.025,.05);if(l)Hs(n,a,u,r,d,f);else{let e=[];Hs(n,e,u,r,d,f);for(let t of e)i(r,t)}l&&(t.push({x:u,z:r,r:d*.45,top:W(u,r)+f*1.6}),e.rect(u-d/2,u+d/2,r-d/2,r+d/2))}{let r=o(-27,40),s=(e,t)=>[r+-.585*e+.811*t,40+-.811*e+-.585*t],c=(e,t,n=.06)=>W(e,t)>-3+n,[l,u]=s(5,3.2);c(l,u)&&(Hs(n,a,l,u,2.4,.11),t.push({x:l,z:u,r:1.1,top:W(l,u)+.2}));let[d,f]=s(4.4,1.3);c(d,f,.1)&&(Ws(a,t,d,f),e.rect(d-1,d+1.3,f-1,f+1));let[p,m]=s(1.6,2.2),[h,g]=s(10,-.6);Us(a,p,m,h,g);for(let[t,n]of[[2.6,3.9],[3.6,2.6],[6.5,4.4]]){let[r,i]=s(t,n);c(r,i,.08)&&e.spot(r,i,1.1,16,[`weed`,`weed`,`thrift`,`weed`])}for(let e=0;e<90;e++){let[e,t]=s(j(n,3.2,8),j(n,-1.5,5));c(e,t)&&i(t,n()<.55?Vs(n,e,t,n()<.55):Bs(n,e,t))}for(let e=0;e<60;e++){let t=e/59,[r,a]=s(3.4+t*5+j(n,-.25,.25),4.2-t*4.5+j(n,-.25,.25));c(r,a)&&i(a,n()<.75?Rs(n,r,a,n()<.4):zs(n,r,a))}for(let[t,n]of[[3.8,5.2],[6.5,5.8],[8.5,4.6]]){let[r,i]=s(t,n);c(r,i,.1)&&e.spot(r,i,.8,10,[`weed`,`weed`,`thrift`,`weed`])}}{let n=o(-12.2,55.2);qs(a,t,n-.3,56.5),Js(a,n+.6,54.900000000000006,.35),Ys(a,t,n+1.75,55.85),Gs(a,n+1.55,54.300000000000004,.4),Ks(a,t,n+1.1,57.1,.3),Us(a,o(-7.4,58.400000000000006),58.400000000000006,n+1.3,54.6),e.rect(n-.8,n+2.1,54.2,57.6)}for(let t=-218;t<158;t+=j(n,9,16)){let r=o(-7-j(n,.6,1.6),t);s(r,t,.5)&&e.spot(r,t,j(n,.8,1.6),Math.floor(j(n,4,9)),[`weed`,`thrift`,`weed`,`yellow`,`thrift`])}e.spot(o(-9.6,59),59,1.6,14,[`weed`,`thrift`,`weed`,`yellow`]),e.spot(o(-9.4,51),51,1.4,11,[`weed`,`thrift`,`daisy`]);let c=new Pe;c.name=`beach`;let l=Wt(F.ground,-1);for(let[e,t]of r){let n=new D(Sr(t),l);n.name=`beach debris ${e}`,c.add(n)}if(a.length){let e=new D(Sr(a),Wt(F.pier,1));e.name=`beach props`,An(e,1),c.add(e)}return c}var Zs=class e{group=new Pe;layout=new Ua;flora;stats={};static async build(t,n,r,i){let a=new e,o=performance.now(),s=async e=>{i?.(e,performance.now()-o),await r(),o=performance.now()};a.group.name=`world detail`;let c=new URLSearchParams(location.search).get(`detail`)??k.flora;Uo(c===`xlow`||c===`low`||c===`med`?c:`high`);let l=[],u=t.length,d=Ui(t,n,a.layout,l);await s(`town`);let f=is(a.layout,t);return await s(`street`),a.group.add(d.group,f,Es(a.layout,t,n),Qs(a.layout,t)),await s(`harbour`),a.group.add(Xs(a.layout,t)),await s(`beach`),a.flora=await Ko.build(a.layout,t,l,s,r),a.group.add(a.flora.group),Object.assign(a.stats,{houses:d.houses,trees:a.flora.trees,leafCards:a.flora.leafCards,grassClumps:a.flora.meadow.total,flowerClumps:a.flora.flowers.total,flowerSpots:a.layout.spots.length,colliders:t.length-u}),a}constructor(){}update(e){this.flora.update(e)}tune=Or;setTier(e){Uo(e)}};function Qs(e,t){let n=Ln(7070),r=n,i=Ln(7171),a=[],o=new T(`#8e877c`),s=new T(`#6b665f`),c=new T(`#5f7a3a`),l=new T(`#c4b45e`),u=new T(`#b3a88f`),d=new T(`#9a8670`),p=new T(`#6c7282`),m=new T(`#c08a4c`),h=new T,g=new T(`#4f4c49`),_=0,v=(n,i,_,v,y,b=r,x=!0)=>{let S=b()*100,C=I(Cr(1,_>1.1?3:2,.12,S),null,P.stone),w=C.attributes.position;for(let e=0;e<w.count;e++){let t=w.getX(e),n=w.getY(e),r=w.getZ(e),i=1+.2*(Math.sin(t*2.1+S)*Math.sin(n*2.7+S*1.3)*Math.sin(r*2.3+S*.7));w.setXYZ(e,t*i,(n>0?n*.66:n*.32)*i,r*i)}C.computeVertexNormals();let ee=C.attributes.normal,te=new Float32Array(w.count*3);for(let e=0;e<w.count;e++){let t=ee.getY(e),n=w.getX(e),r=w.getY(e),i=w.getZ(e),a=.5+.5*Math.sin(n*5.3+S)*Math.sin(i*4.7-S)*Math.sin(r*6.1+1.3);h.copy(o).lerp(d,.35+.35*Math.sin(n*2.1+i*1.7+S)),h.lerp(u,Math.max(0,Math.min(1,(t-.2)*1.6))*.75),h.lerp(p,Math.max(0,Math.min(1,-t*1.4))*.8),h.lerp(s,.12+.25*(1-a)*(t<0?1:.4));let f=Math.sin(n*4.1-S)*Math.sin(i*3.7+S*.7)*Math.sin(r*3.3+S);y?(h.lerp(g,Math.max(0,Math.min(1,(.05-r)*2.5))*.6+.12),h.lerp(l,Math.max(0,Math.min(1,(f-.35)*3))*Math.max(0,t)*.45)):(h.lerp(c.clone().lerp(l,a*.25),Math.max(0,Math.min(1,(t-.3+(a-.5)*.8)*2.2))*.8),t>-.2&&h.lerp(f>.75?m:l,Math.max(0,Math.min(1,(f-.45)*3))*.55)),te[e*3]=h.r,te[e*3+1]=h.g,te[e*3+2]=h.b}C.setAttribute(`color`,new f(te,3)),C.scale(_*j(b,1,1.5),_*j(b,.55,.8),_*j(b,.9,1.3)),a.push(L(C,n,v+_*(y?.02:.04),i,j(b,-.15,.15),b()*6.28,j(b,-.15,.15))),x&&(t.push({x:n,z:i,r:_*1.1,top:v+_*.75,kind:`rock`}),e.rect(n-_*1.1,n+_*1.1,i-_*1.1,i+_*1.1))};for(let t=0;t<600&&_<42;t++){let t=j(n,-285,250),r=9+n()**1.3*150,a=M(t)+r;if(Zr(a,t)>Yr(r,t)+.5&&n()<.5||!e.free(a,t,1.5)||za(a,t)>.35)continue;_++;let o=j(n,.5,1.4);v(a,t,o,W(a,t),!1);for(let n=0,r=1+Math.floor(i()*2);n<r;n++){let n=i()*6.28,r=o*j(i,1.3,1.9),s=a+Math.cos(n)*r,c=t+Math.sin(n)*r;e.free(s,c,.2)&&v(s,c,o*j(i,.28,.45),W(s,c)-.04,!1,i,!1)}e.spot(a-o*1.6,t+j(n,-1,1),o*1.8,Math.round(8+o*8),[`daisy`,`yellow`,`lavender`,`poppy`,`pink`]),e.spot(a+o*1.3,t,o,4,[`fern`,`weed`]),Ba(a,t)<60&&e.perches.push([a,W(a,t)+o*.72,t,n()*6.28])}for(let t=n()*.4,r=0;t<Math.PI*2&&r<30;t+=j(n,.25,.6),r++){let r=Math.cos(t),i=Math.sin(t),a=12;for(;a<80&&Qr(V.x+r*a,V.z+i*a)>-2.9;)a+=.5;if(a>=80||n()<.45)continue;let o=j(n,.05,1.1),s=a;for(;s>8&&Qr(V.x+r*s,V.z+i*s)<-3+o;)s-=.4;let c=n()<.45?1:n()<.6?2:3;for(let t=0;t<c;t++){let a=V.x+r*s+j(n,-1.6,1.6)*t,o=V.z+i*s+j(n,-1.6,1.6)*t,c=t===0?j(n,1.1,2.6):j(n,.6,1.3);_++,v(a,o,c,Qr(a,o)-c*.22,!0),t===0&&n()<.35&&e.perches.push([a,Qr(a,o)+c*.7,o,n()*6.28])}}let y=new D(a.length?Sr(a):new Te,Wt(F.berm,.8));return y.name=`boulders`,An(y,1,2),y}var $s=`
${Lt}
in vec4 aAnchor; // drift centre x, y, z, phase
in vec4 aCol;    // colour rgb, wander radius
out vec3 vWPos;
out vec3 vCol;
out float vShade;
vec3 wander(float t, float ph, float R){
  return vec3((sin(t * 0.71 + ph) * 1.0 + sin(t * 1.87 + ph * 2.0) * 0.3) * R,
              0.5 + 0.28 * sin(t * 1.31 + ph) + 0.09 * sin(t * 3.7 + ph * 1.3),
              (cos(t * 0.53 + ph * 1.7) * 1.0 + sin(t * 1.41 + ph * 0.6) * 0.28) * R);
}
void main(){
  float t = uTime, ph = aAnchor.w, R = aCol.w;
  vec3 a = aAnchor.xyz;
  // Settling: now and then it lands on a flower near the middle of its drift.
  float rest = smoothstep(0.78, 0.93, sin(t * 0.11 + ph * 3.0) * 0.5 + 0.5);
  vec3 seat = vec3(cos(ph * 2.3) * R * 0.5, 0.42, sin(ph * 2.3) * R * 0.5);
  vec3 w0 = wander(t, ph, R), w1 = wander(t + 0.06, ph, R);
  vec3 p = a + mix(w0, seat, rest);
  vec2 dir = mix(w1.xz - w0.xz, vec2(sin(ph), cos(ph)), rest);
  float yaw = atan(dir.x, dir.y);
  // Quick flutter in flight, a slow open-and-close when settled.
  float fl = sin(t * 17.0 + ph * 7.0);
  float ang = mix(mix(0.15, 1.35, fl * 0.5 + 0.5), 0.75 + 0.55 * sin(t * 1.6 + ph), rest);
  p.y += 0.035 * fl * (1.0 - rest);
  float d = distance(p, cameraPosition);
  float k = (0.85 + 0.35 * fract(ph * 13.7)) * (1.0 - uNight) * (1.0 - smoothstep(45.0, 62.0, d)) * smoothstep(0.35, 0.9, d);
  vec3 q = position;
  float ax = abs(q.x);
  q = vec3(sign(q.x) * ax * cos(ang), ax * sin(ang), q.z);
  float c = cos(yaw), s = sin(yaw);
  q.xz = mat2(c, -s, s, c) * q.xz;
  vec3 wp = p + q * k;
  vWPos = wp;
  vCol = aCol.rgb * color;
  vShade = 0.85 + 0.15 * cos(ang);
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  if (k < 0.01) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,ec=`
${Lt}
${Rt}
in vec3 vWPos;
in vec3 vCol;
in float vShade;
void main(){
  // Bright and nearly unshaded: small painted flecks catching the light.
  vec3 col = vCol * vShade * mix(vec3(1.0), uSunColor, 0.5) * 0.95;
  writeOut(applyFog(col, vWPos), vec3(0.0, 1.0, 0.0), -1.0);
}
`;function tc(){let e=[],t=[],n=[];for(let r of[1,-1])for(let[i,a,o,s]of[[-.008,.042,.03,6],[.016,.03,.022,5]]){let c=e.length/3;e.push(0,0,i),t.push(.75,.75,.75);for(let n=0;n<=s;n++){let c=-Math.PI/2+n/s*Math.PI;e.push(r*Math.cos(c)*a,0,i+Math.sin(c)*o*(i<0?1.15:1)),t.push(1,1,1)}for(let e=0;e<s;e++)n.push(c,c+1+e,c+2+e)}let r=new pe;return r.setAttribute(`position`,new C(e,3)),r.setAttribute(`color`,new C(t,3)),r.setIndex(n),r}var nc=[[`#f2d038`,.6],[`#f6f3e8`,.24],[`#f08a2c`,.11],[`#6aa0e0`,.05]],rc=class{mesh;geo;anchor;col;all;lastAt=new je(1/0,1/0);cap;total;drawn=0;constructor(e,t=200){let n=Ln(4545),r=[],i=new T;for(let[t,a,o,s]of e){let e=Math.min(3,Math.max(1,Math.round(s/2.2+n()*1.2)));for(let c=0;c<e;c++){let e=n(),c=nc[0][0];for(let[t,n]of nc){if(e<n){c=t;break}e-=n}i.set(c),r.push(t+j(n,-.5,.5),a,o+j(n,-.5,.5),n()*100,i.r,i.g,i.b,Math.max(.8,Math.min(2.6,s*j(n,.45,.7))))}}this.all=Float32Array.from(r),this.total=r.length/8,this.geo=tc(),this.anchor=new Se(new Float32Array(t*4),4),this.col=new Se(new Float32Array(t*4),4),this.anchor.setUsage(h),this.col.setUsage(h),this.geo.setAttribute(`aAnchor`,this.anchor),this.geo.setAttribute(`aCol`,this.col),this.geo.instanceCount=0;let a=new Be({glslVersion:g,uniforms:{...A,uId:{value:F.butterfly},uMask:{value:-1}},vertexShader:$s,fragmentShader:ec,vertexColors:!0,side:2});a.name=`butterflies`,this.mesh=new D(this.geo,a),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.name=`butterflies`,this.cap=t}update(e,t){if(this.mesh.visible=t>.02,Math.hypot(e.x-this.lastAt.x,e.z-this.lastAt.y)<6)return;this.lastAt.set(e.x,e.z);let n=this.anchor.array,r=this.col.array,i=this.all,a=0;for(let t=0;t*8<i.length&&a<this.cap;t++){let o=i[t*8]-e.x,s=i[t*8+2]-e.z;if(!(o*o+s*s>4096)){for(let e=0;e<4;e++)n[a*4+e]=i[t*8+e],r[a*4+e]=i[t*8+4+e];a++}}this.geo.instanceCount=a,this.drawn=a,a&&(this.anchor.clearUpdateRanges(),this.col.clearUpdateRanges(),this.anchor.addUpdateRange(0,a*4),this.col.addUpdateRange(0,a*4),this.anchor.needsUpdate=!0,this.col.needsUpdate=!0)}},ic=240,ac=[44,10,44],oc=`
${Lt}
in vec4 aP;  // box position 0..1 (xyz), phase
in vec4 aK;  // kind (0 petal, 1 flake, 2 seed), size, colour pick, spin
out vec3 vWPos;
out vec2 vQ;
out vec3 vCol;
flat out int vKind;
out float vFace;
const vec3 BOX = vec3(${ac[0].toFixed(1)}, ${ac[1].toFixed(1)}, ${ac[2].toFixed(1)});
void main(){
  float t = uTime, ph = aP.w;
  int kind = int(aK.x + 0.5);
  float rate = kind == 2 ? 0.05 : 0.14 + 0.08 * fract(ph * 3.1);
  vec3 p = aP.xyz * BOX;
  p.xz += uWindDir * t * (kind == 2 ? 1.3 : 0.85 + 0.4 * fract(ph * 7.3));
  p.y -= t * rate;
  p += vec3(sin(t * 1.3 + ph * 6.0), sin(t * 0.9 + ph * 4.0) * 0.5, cos(t * 1.1 + ph * 5.0)) * 0.55;
  // Wrap into a box round the camera, a little more of it below eye height than above.
  vec3 lo = cameraPosition - BOX * vec3(0.5, 0.35, 0.5);
  vec3 c = lo + mod(p - lo, BOX);
  float d = distance(c, cameraPosition);
  float k = aK.y * (1.0 - uNight) * smoothstep(0.7, 1.6, d) * (1.0 - smoothstep(16.0, 22.0, d));
  // Seen well above the eye they stand against the open sky, where a pale dot reads as a star in
  // daylight: they show only low in the view, against the land and the water.
  k *= 1.0 - smoothstep(0.1, 0.24, (c.y - cameraPosition.y) / max(d, 1e-3));
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 off;
  vFace = 1.0;
  if (kind == 2) {
    off = (right * position.x + up * position.y) * k;
  } else {
    // Tumbling: the petal turns about its own axis, edge-on and face-on by turns.
    float a = t * (1.6 + 2.2 * fract(ph * 11.0)) * aK.w + ph;
    vec3 ax = normalize(vec3(sin(ph * 3.0), cos(ph * 5.0), sin(ph * 7.0)));
    vec3 l = vec3(position.x * (kind == 0 ? 0.7 : 1.0), position.y, 0.0) * k;
    off = l * cos(a) + cross(ax, l) * sin(a) + ax * dot(ax, l) * (1.0 - cos(a));
    vec3 n = vec3(0.0, 0.0, 1.0) * cos(a) + cross(ax, vec3(0.0, 0.0, 1.0)) * sin(a) + ax * ax.z * (1.0 - cos(a));
    vFace = abs(dot(n, normalize(cameraPosition - c)));
  }
  vWPos = c + off;
  vQ = position.xy * 2.0;
  vKind = kind;
  float pick = aK.z;
  vCol = kind == 2 ? vec3(0.96, 0.95, 0.9) : pick < 0.45 ? vec3(0.95, 0.62, 0.72) : pick < 0.8 ? vec3(0.97, 0.94, 0.9) : vec3(0.96, 0.86, 0.55);
  gl_Position = projectionMatrix * viewMatrix * vec4(vWPos, 1.0);
  if (k < 0.005) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,sc=`
${Lt}
${Rt}
in vec3 vWPos;
in vec2 vQ;
in vec3 vCol;
flat in int vKind;
in float vFace;
void main(){
  float r = length(vQ);
  float a;
  if (vKind == 2) {
    // Seed fluff: a soft star of fine rays round a dot.
    float th = atan(vQ.y, vQ.x);
    a = (1.0 - smoothstep(0.15, 1.0, r)) * (0.35 + 0.65 * pow(abs(cos(th * 5.0)), 8.0)) + (1.0 - smoothstep(0.1, 0.2, r));
  } else {
    // Petal: an oval, notched at the tip for the pink ones.
    float e = 1.0 - length(vQ * vec2(1.0, 0.75));
    if (vKind == 0) e -= 0.35 * (1.0 - smoothstep(0.0, 0.25, abs(vQ.x))) * smoothstep(0.6, 1.0, vQ.y);
    a = clamp(e / max(fwidth(e), 1e-4) + 0.5, 0.0, 1.0);
  }
  if (a < 0.35) discard;
  gAlpha = min(a, 1.0);
  vec3 col = vCol * (uSunColor * (0.6 + 0.4 * vFace) + uSkyMid * 0.2);
  writeOut(applyFog(col, vWPos), vec3(0.0, 1.0, 0.0), -1.0);
}
`,cc=class{mesh;constructor(){let e=new Ee(1,1),t=new pe;t.index=e.index,t.setAttribute(`position`,e.attributes.position);let n=Ln(2626),r=new Float32Array(960),i=new Float32Array(960);for(let e=0;e<ic;e++){r.set([n(),n(),n(),n()*100],e*4);let t=n(),a=t<.45?0:t<.7?1:2;i.set([a,a===2?.06+n()*.03:.035+n()*.02,n(),n()<.5?1:-1],e*4)}t.setAttribute(`aP`,new Se(r,4)),t.setAttribute(`aK`,new Se(i,4)),t.instanceCount=ic;let a=new Be({glslVersion:g,uniforms:{...A,uId:{value:F.sky},uMask:{value:-1}},vertexShader:oc,fragmentShader:sc,side:2,alphaToCoverage:!0});a.name=`drift`,this.mesh=new D(t,a),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.name=`petals and seeds`}update(e){this.mesh.visible=e>.02}},lc=150,uc=6,dc=44,fc=class{layout;mesh;off;r=Ln(911);init=!1;clumps=new Float32Array(30).fill(NaN);stale=new Uint8Array(lc);cursor=0;turn=0;constructor(e){this.layout=e;let t=new Ee(1,1),n=new pe;n.index=t.index,n.setAttribute(`position`,t.attributes.position),n.instanceCount=lc,this.off=new Se(new Float32Array(600),4),this.off.setUsage(h),n.setAttribute(`aOff`,this.off);let r=new Be({glslVersion:g,uniforms:{uTime:A.uTime,uNight:A.uNight},vertexShader:`
        uniform float uTime; uniform float uNight;
        in vec4 aOff;
        out vec2 vQ; out float vB;
        void main(){
          float ph = aOff.w, t = uTime;
          vec3 h = fract(ph * vec3(0.618, 0.414, 0.732));
          // A slow wander round its spot, a quicker weave on top and a lazy rise and fall, each fly
          // at its own pace.
          vec3 c = aOff.xyz + vec3(
            sin(t * (0.2 + 0.18 * h.x) + ph) * (0.6 + 0.7 * h.y) + sin(t * (0.9 + 0.7 * h.z) + ph * 2.3) * 0.2,
            sin(t * (0.3 + 0.3 * h.y) + ph * 1.7) * (0.12 + 0.2 * h.z) + sin(t * (1.6 + h.x) + ph * 3.1) * 0.04,
            cos(t * (0.17 + 0.16 * h.z) + ph * 1.3) * (0.6 + 0.7 * h.x) + cos(t * (0.8 + 0.6 * h.y) + ph * 0.7) * 0.2);
          // Slow blink: a soft flash, then a long dark gap; the flies out of step with each other.
          float cyc = fract(t / (3.2 + 2.8 * h.z) + ph * 0.137);
          vB = smoothstep(0.0, 0.1, cyc) * (1.0 - smoothstep(0.18, 0.5, cyc)) * smoothstep(0.25, 0.75, uNight);
          float d = distance(c, cameraPosition);
          // Never smaller than ~7 px, so they survive the paint filter.
          float s = max(0.09, d * 0.0075) * step(0.01, vB) * smoothstep(0.6, 1.4, d);
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vQ = position.xy * 2.0;
          gl_Position = projectionMatrix * viewMatrix * vec4(c + (right * position.x + up * position.y) * s, 1.0);
          if (s <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:`
        in vec2 vQ; in float vB;
        layout(location = 0) out vec4 gColor;
        layout(location = 1) out vec4 gNormal;
        void main(){
          float r = length(vQ);
          if (r > 1.0 || vB < 0.01) discard;
          float k = 1.0 - smoothstep(0.2, 1.0, r);
          gColor = vec4(mix(vec3(0.55, 0.9, 0.25), vec3(1.0, 1.0, 0.7), k) * (0.6 + 4.0 * k) * vB * k, 0.0);
          gNormal = vec4(0.0);
        }`,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201});r.name=`fireflies`,this.mesh=new D(n,r),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.name=`fireflies`}grassy(e,t){let n=Ba(e,t);return n<4&&!(n<-7.5&&n>-13&&t<170&&t>-230)&&Math.hypot(e-V.x,t-V.z)>V.r+2?!1:this.layout.free(e,t,0)}placeClump(e,t,n,r,i,a){let o=this.r,s=this.clumps;for(let c=0;c<12;c++){let l=a&&c<8,u=l?Math.atan2(i,r)+j(o,-.9,.9):o()*Math.PI*2,d=l?j(o,18,38):j(o,3,!a&&e===0?14:38),f=t+Math.cos(u)*d,p=n+Math.sin(u)*d;if(!this.grassy(f,p)||c<8&&this.layout.clearance(f,p)>3.5&&o()<.5)continue;let m=!1;for(let t=0;t<uc&&!m;t++)m=t!==e&&c<10&&Math.hypot(s[t*5]-f,s[t*5+1]-p)<9;if(!m)return s.set([f,p,j(o,2.5,6),j(o,.6,1),o()*Math.PI],e*5),!0}return s[e*5]=NaN,!1}place(e){let t=this.r,n=this.off.array,r=this.clumps,i=e%uc*5;if(this.stale[e]=0,n[e*4+1]=-1e4,Number.isNaN(r[i]))return;let a=Math.cos(r[i+4]),o=Math.sin(r[i+4]);for(let s=0;s<6;s++){let s=r[i+2]*.5*Math.sqrt(-2*Math.log(1-t()*.999)),c=t()*Math.PI*2,l=Math.cos(c)*s,u=Math.sin(c)*s*.55,d=r[i]+l*a-u*o,f=r[i+1]+l*o+u*a;if(this.grassy(d,f)){n[e*4]=d,n[e*4+1]=W(d,f)+.45+2.05*r[i+3]*t()**1.6,n[e*4+2]=f,n[e*4+3]=t()*100;return}}}update(e,t,n,r,i){if(this.mesh.visible=e>.25,!this.mesh.visible){this.init=!1;return}let a=this.clumps,o=0;if(this.init){let e=this.turn;if(this.turn=(e+1)%uc,(Number.isNaN(a[e*5])||Math.hypot(a[e*5]-t,a[e*5+1]-n)>dc)&&this.placeClump(e,t,n,r,i,!0))for(let t=e;t<lc;t+=uc)this.stale[t]=1;for(let e=0;e<lc&&o<3;e++){let t=(this.cursor+e)%lc;this.stale[t]&&(this.place(t),o++)}}else{a.fill(NaN);for(let e=0;e<uc;e++)this.placeClump(e,t,n,r,i,!1);for(let e=0;e<lc;e++)this.place(e);o=lc,this.init=!0}this.cursor=(this.cursor+7)%lc,o&&(this.off.needsUpdate=!0)}},pc=9.81,mc=Math.atan2(.28,.96),hc=[[17,-16,.04,.3],[11.3,23,.045,2.1],[7.6,-31,.05,4.4],[5.1,9,.055,1.2],[3.4,37,.06,5.6],[2.3,-12,.06,3.3],[1.55,28,.055,.8],[1.05,-39,.05,2.7]].map(([e,t,n,r])=>{let i=2*Math.PI/e,a=mc+t*Math.PI/180;return{dx:Math.cos(a),dz:Math.sin(a),k:i,a:n/i,w:Math.sqrt(pc*i),ph:r,ka:n}}),gc={x:Math.cos(mc),z:Math.sin(mc)},_c=e=>e.toFixed(5),vc=`
const vec2 O_WIND = vec2(${_c(gc.x)}, ${_c(gc.z)});
const vec4 O_T[8] = vec4[8](${hc.map(e=>`vec4(${_c(e.dx)}, ${_c(e.dz)}, ${_c(e.k)}, ${_c(e.a)})`).join(`, `)});
const vec3 O_P[8] = vec3[8](${hc.map(e=>`vec3(${_c(e.w)}, ${_c(e.ph)}, ${_c(e.ka)})`).join(`, `)});

/** Open water starts a few metres deep: no chop in the surf zone. */
float oDeep(float h){ return smoothstep(1.5, 8.0, h); }
/** Slow incommensurate warp of the chop's coordinates (no straight endless crests). */
vec2 oWarp(vec2 q){
  return q + 5.0 * vec2(sin(q.y * 0.023 + 1.7) + 0.6 * sin(q.x * 0.041 - q.y * 0.017 + 0.4),
                        sin(q.x * 0.019 + 2.9) + 0.6 * sin(q.y * 0.037 + q.x * 0.013 + 5.1));
}
/** Envelope along the crest of train i: crests come in short segments. */
float oEnv(vec2 q, int i){
  vec4 T = O_T[i];
  float s = dot(q, vec2(-T.y, T.x)) * T.z * 0.11 + O_P[i].y * 3.0;
  return 0.55 + 0.45 * sin(s) * sin(s * 0.37 + dot(q, T.xy) * T.z * 0.05);
}
/** Height of the chop trains that move the mesh (matches chopEta on the CPU). */
float oChopEta(vec2 q, float t){
  vec2 w = oWarp(q);
  float e = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 T = O_T[i]; vec3 P = O_P[i];
    e += T.w * oEnv(q, i) * sin(dot(w, T.xy) * T.z - P.x * t + P.y);
  }
  return e;
}
/**
 * Chop slope for shading. gust scales the short trains (wind patches); px = metres per pixel
 * along the view; resVar / lostVar = slope variance drawn / faded out.
 */
vec2 oChopGrad(vec2 q, float t, float px, float gust, out float resVar, out float lostVar){
  vec2 w = oWarp(q);
  vec2 gr = vec2(0.0);
  resVar = 0.0; lostVar = 0.0;
  for (int i = 0; i < 8; i++) {
    vec4 T = O_T[i]; vec3 P = O_P[i];
    float L = 6.2831853 / T.z;
    float lod = 1.0 - smoothstep(0.07 * L, 0.22 * L, px);
    float gk = mix(1.0, gust, smoothstep(2.0, 6.0, float(i)));
    // A train faded out entirely counts with its envelope's mean square (0.594 rms), so the far
    // water skips the envelope.
    if (lod <= 0.0) { float vl = P.z * gk * 0.594; lostVar += 0.5 * vl * vl; continue; }
    float v = P.z * gk * oEnv(q, i);
    lostVar += (1.0 - lod * lod) * 0.5 * v * v;
    resVar += lod * lod * 0.5 * v * v;
    gr += T.xy * (v * lod * cos(dot(w, T.xy) * T.z - P.x * t + P.y));
  }
  return gr;
}
`,yc=(e,t)=>e+5*(Math.sin(t*.023+1.7)+.6*Math.sin(e*.041-t*.017+.4)),bc=(e,t)=>t+5*(Math.sin(e*.019+2.9)+.6*Math.sin(t*.037+e*.013+5.1));function xc(e,t,n){let r=yc(e,t),i=bc(e,t),a=0;for(let o=0;o<4;o++){let s=hc[o],c=(-s.dz*e+s.dx*t)*s.k*.11+s.ph*3,l=.55+.45*Math.sin(c)*Math.sin(c*.37+(s.dx*e+s.dz*t)*s.k*.05);a+=s.a*l*Math.sin((r*s.dx+i*s.dz)*s.k-s.w*n+s.ph)}return a}function Sc(e){let t=Math.min(1,Math.max(0,(e-1.5)/6.5));return t*t*(3-2*t)}var Cc=k.seaLite,wc={cDeep:12,period:[7.4,11.3],dir:[Tc(.97,-.24),Tc(.93,.37)]};function Tc(e,t){let n=Math.hypot(e,t);return[e/n,t/n]}var Ec=e=>Number.isInteger(e)?e.toFixed(1):String(e),Dc=`
${vc}
const float W_SEA = ${Ec(-3)};
const float W_CDEEP = ${Ec(wc.cDeep)};
const vec2 W_DIR0 = vec2(${wc.dir[0][0]}, ${wc.dir[0][1]});
const vec2 W_DIR1 = vec2(${wc.dir[1][0]}, ${wc.dir[1][1]});
const float W_P0 = ${Ec(wc.period[0])};
const float W_P1 = ${Ec(wc.period[1])};

uint wIh(uint x){ x ^= x >> 16u; x *= 0x7feb352du; x ^= x >> 15u; x *= 0x846ca68bu; x ^= x >> 16u; return x; }
float wH(int n, int s){ return float(wIh(uint(n + 65536) * 0x9E3779B1u + uint(s) * 0x85EBCA77u) >> 8u) * (1.0 / 16777216.0); }
float wH2(int a, int b, int s){ return float(wIh((uint(a + 65536) * 0x9E3779B1u) ^ wIh(uint(b + 65536) * 0x85EBCA77u + uint(s))) >> 8u) * (1.0 / 16777216.0); }
float wVn(float x, int n, int s){ float i = floor(x); float t = x - i; t = t * t * (3.0 - 2.0 * t); int ii = int(i); return mix(wH2(ii, n, s), wH2(ii + 1, n, s), t); }

/** (seabed y, travel-time offset of train 0, of train 1, rock cover 0..1) at xz. */
vec4 wField(vec2 xz){
  vec2 uv = (xz - uDepthXf.xy) * uDepthXf.z;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec4(-40.0, 0.0, 0.0, 0.0);
  return textureLod(uDepthTex, uv, 0.0);
}
/**
 * The field with a smooth cubic B-spline filter (four bilinear taps): arrival-time contours on the
 * flat swash slope must not show the texel grid.
 */
vec4 wFieldS(vec2 xz){
  vec2 uv = (xz - uDepthXf.xy) * uDepthXf.z;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec4(-40.0, 0.0, 0.0, 0.0);
  vec2 ts = vec2(textureSize(uDepthTex, 0));
  vec2 st = uv * ts - 0.5;
  vec2 i = floor(st), fr = st - i;
  vec2 fr2 = fr * fr, fr3 = fr2 * fr;
  vec2 w0 = (1.0 - 3.0 * fr + 3.0 * fr2 - fr3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * fr2 + 3.0 * fr3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * fr + 3.0 * fr2 - 3.0 * fr3) / 6.0;
  vec2 w3 = fr3 / 6.0;
  vec2 g0 = w0 + w1, g1 = w2 + w3;
  vec2 h0 = (i - 0.5 + w1 / g0) / ts, h1 = (i + 1.5 + w3 / g1) / ts;
  return (textureLod(uDepthTex, vec2(h0.x, h0.y), 0.0) * g0.x + textureLod(uDepthTex, vec2(h1.x, h0.y), 0.0) * g1.x) * g0.y
       + (textureLod(uDepthTex, vec2(h0.x, h1.y), 0.0) * g0.x + textureLod(uDepthTex, vec2(h1.x, h1.y), 0.0) * g1.x) * g1.y;
}
float wPeriod(int k){ return k == 0 ? W_P0 : W_P1; }
vec2 wDir(int k){ return k == 0 ? W_DIR0 : W_DIR1; }
float wTravel(vec2 xz, vec4 F, int k){ return dot(xz, wDir(k)) / W_CDEEP + (k == 0 ? F.g : F.b); }
float wEmit(int n, int k){ float P = wPeriod(k); return float(n) * P + (wH(n, 11 + k) - 0.5) * 0.5 * P; }
/** Deep-water height of wave n: the main train comes in sets (two or three big waves, then a lull, ~30 s). */
float wH0(int n, int k){
  if (k == 0) { float g = 0.5 + 0.5 * sin(float(n) * 1.62 + 0.4); return 0.16 + 0.78 * g * g + 0.12 * wH(n, 3); }
  return 0.1 + 0.1 * wH(n, 23);
}
float wAlong(vec2 xz){ return xz.y + 0.2 * xz.x; }
/** Alongshore height and arrival-time wobble of one wave (peaks and low sections, no two crests alike). */
float wMod(float along, int n, int k){ return (0.3 + 0.95 * wVn(along / 42.0, n, 31 + k)) * (0.7 + 0.6 * wVn(along / 13.0, n, 33 + k)); }
float wWob(float along, int n, int k){ return (wVn(along / 64.0, n, 41 + k) - 0.5) * 1.6; }
/** Per-section readiness to break: some stretches of a crest spill early, others stay green. */
float wBrkVar(float along, int n, int k){ float v = wVn(along / 18.0, n, 51 + k); return mix(0.42, 1.5, smoothstep(0.3, 0.7, v)); }

/**
 * One wave at a point of water depth h: elevation, d(eta)/d(tau), and its state. tau = seconds
 * since its crest passed (negative: still coming). Before breaking: a swell pulse that steepens
 * (short front, long back) as it shoals. Once its height outgrows ~0.78 h it spills: a bore with
 * a steep foaming front whose height is limited by the depth, fading to nothing at the waterline.
 */
float wOne(int k, int n, float T, float along, float h, float t, out float dEdTau, out float tau, out float beta, out float size){
  float P = wPeriod(k);
  tau = t - wEmit(n, k) - T - wWob(along, n, k);
  size = wH0(n, k) * wMod(along, n, k);
  float hh = max(h, 0.0);
  float Hs = size * pow(10.0 / max(hh, 0.5), 0.25);
  beta = Hs / (0.78 * max(hh, 0.02)) * wBrkVar(along, n, k);
  float brk = smoothstep(0.8, 1.05, beta);
  float H = min(Hs, 0.7 * hh);
  float a = clamp(beta, 0.0, 1.0);
  float wf = P * (0.2 - 0.12 * a), wb = P * (0.3 + 0.12 * a);
  float w = tau < 0.0 ? wf : wb;
  float x = tau / w;
  float g = exp(-2.0 * x * x);
  float dg = -4.0 * x * g / w;
  float fF = 0.05 * P + 0.15, fB = 0.22 * P;
  float bo = tau < 0.0 ? exp(-(tau * tau) / (fF * fF)) : exp(-tau / fB);
  float dbo = tau < 0.0 ? -2.0 * tau / (fF * fF) * bo : -bo / fB;
  dEdTau = H * mix(dg, dbo, brk);
  return H * (mix(g, bo, brk) - 0.1);
}

/** Water elevation above mean sea level (vertex displacement). */
float wEta(vec2 xz, float t){
  vec4 F = wField(xz);
  float h = W_SEA - F.r;
  float along = wAlong(xz);
  float eta = 0.0, d, tau, beta, sz;
  for (int k = 0; k < 2; k++) {
    float T = wTravel(xz, F, k);
    int n0 = int(floor((t - T) / wPeriod(k)));
    for (int i = -2; i <= 1; i++) eta += wOne(k, n0 + i, T, along, h, t, d, tau, beta, sz);
  }
  return eta + oChopEta(xz, t) * oDeep(h);
}

/** Distance to the nearest bubble centre, in units of that bubble's own size (sizes vary). */
float wBub(vec2 p, float ph){
  vec2 i = floor(p), fr = fract(p); float d = 8.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 hh = vec2(hash12(i + g), hash12(i + g + 17.3));
    vec2 o = 0.5 + 0.4 * sin(ph + 6.2831 * hh);
    float hr = hash12(i + g + 41.7);
    float rad = 0.28 + 0.95 * hr * hr;
    d = min(d, length(g + o - fr) / rad);
  }
  return d;
}

/**
 * Painted foam lace at density dens (1 = a solid sheet, 0.5 = broad patches pierced by bubble holes,
 * 0.15 = a few scattered scraps, 0 = none). Flat painted shapes: blobby patches with clean but
 * irregular edges, round holes punched inside them that grow as the foam thins. p in metres in
 * the foam's own (advected) frame; px = metres per pixel (far away it melts to its coverage).
 */
float wLace(vec2 p, float dens, float seed, float px){
  if (dens < 0.02) return 0.0;
  const float F2 = 3.2;
  float far = smoothstep(0.3, 0.9, px * 1.6);
  float cov = pow(clamp(dens, 0.0, 1.0), 1.3) * 0.85;
  if (far > 0.99) return cov;
  vec2 q = p + vec2(seed * 13.7, seed * 5.3);
  q += (vec2(vnoise(q * 0.3), vnoise(q * 0.3 + 7.0)) - 0.5) * 1.6;
  // Patch shapes ~1-2 m: large enough to be followed from frame to frame as they drift.
  float c = vnoise(q * 0.62) * 0.62 + vnoise(q * 1.5 + 4.0) * 0.28 + vnoise(q * 3.4 + 9.0) * 0.1;
  ${Cc?`c += (vnoise(q * 4.5 + seed) - 0.5) * 0.16; if (px < 0.06) c += (vnoise(q * 11.0 + seed * 2.0) - 0.5) * 0.07 * (1.0 - smoothstep(0.02, 0.06, px));`:`c += (vnoise(q * 4.5 + seed) - 0.5) * 0.16 + (vnoise(q * 11.0 + seed * 2.0) - 0.5) * 0.07 * (1.0 - smoothstep(0.02, 0.06, px));`}
  float d = clamp(dens, 0.0, 1.0);
  float th = mix(0.8, 0.18, d);
  float aa = 0.025 + px * 0.9;
  float patchM = smoothstep(th - aa, th + aa, c);
  // Bubble holes inside the patches, bigger and more of them where the foam is thin.
  // Hole size and how many there are wander across the foam; two scales, so the band reads as an
  // open network of threads around bubbles of every size rather than one perforated strip.
  float m = vnoise(q * 0.45 + 2.0);
  float hr = mix(0.62, 0.2, d) * smoothstep(th - 0.05, th + 0.18, c) * (0.55 + 0.9 * m);
  vec2 qs = vec2(q.x * 0.8, q.y * 1.25);
  float b = wBub(qs * F2, seed);
  float holes = 1.0 - smoothstep(hr - aa * F2, hr + aa * F2, b);
  ${Cc?`float holes2 = 0.0;
  if (px < 0.06) {
    float hr2 = mix(0.55, 0.25, d) * smoothstep(0.35, 0.75, vnoise(q * 0.8 + 6.0));
    float b2 = wBub(q * F2 * 2.4 + 3.1, seed + 1.7);
    holes2 = (1.0 - smoothstep(hr2 - aa * F2 * 2.4, hr2 + aa * F2 * 2.4, b2)) * (1.0 - smoothstep(0.02, 0.06, px));
  }`:`float hr2 = mix(0.55, 0.25, d) * smoothstep(0.35, 0.75, vnoise(q * 0.8 + 6.0));
  float b2 = wBub(q * F2 * 2.4 + 3.1, seed + 1.7);
  float holes2 = (1.0 - smoothstep(hr2 - aa * F2 * 2.4, hr2 + aa * F2 * 2.4, b2)) * (1.0 - smoothstep(0.02, 0.06, px));`}
  float l = patchM * (1.0 - max(holes * smoothstep(0.08, 0.22, hr), holes2));
  return mix(l, cov, far);
}

/** Water colour kept cool: warm presets only tint it, never turn it khaki. */
vec3 wCool(vec3 c){
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return mix(c, l * vec3(0.62, 1.06, 1.04), smoothstep(-0.05, 0.1, c.r - c.b) * 0.75);
}

/**
 * Foam colour: near-white tinted by the key light (warm white-gold at low sun). At night it is only
 * a little lighter than the water under it, brighter just inside the moon's glitter path.
 */
vec3 wFoamColor(vec3 N, vec2 q, vec3 under, float glintPath){
  // Lit foam is the brightest thing on the water: near-white with only a hint of the key's hue.
  vec3 hue = uSunColor / max(max(uSunColor.r, max(uSunColor.g, uSunColor.b)), 0.05);
  vec3 key = mix(vec3(1.0), hue, 0.3);
  float ft = smoothstep(-0.45, 0.2, dot(N, uSunDir) + 0.25 * (vnoise(q * 1.7) - 0.5));
  vec3 lit = key * 0.96 + uSkyMid * 0.04;
  vec3 sh = mix(mix(uShadowTint, uSkyMid, 0.4), key, 0.55) * 0.88;
  float lum = dot(uSunColor, vec3(0.2126, 0.7152, 0.0722));
  vec3 day = mix(sh, lit, ft) * mix(1.0, clamp(lum, 0.0, 1.0), uNight);
  // Night foam stays readable: a cool value ~20% above the water under it, brighter in the moon path.
  vec3 nite = under * 1.2 + vec3(0.045, 0.058, 0.095) + uGlintCol * uGlint * glintPath * 0.5;
  return mix(day, nite, uNight);
}

/** Painted caustics on a shallow bed: wobbly bright filaments where two drifting ridged noises
 * meet (no cells, so they never read like the foam). */
float wCaustic(vec2 p, float t){
  vec2 w = p * 0.9 + (vec2(vnoise(p * 0.3 + t * 0.2), vnoise(p * 0.3 - t * 0.17 + 5.0)) - 0.5) * 2.4;
  float a = 1.0 - abs(2.0 * vnoise(w + vec2(t * 0.25, -t * 0.1)) - 1.0);
  float b = 1.0 - abs(2.0 * vnoise(w * 1.7 + vec2(-t * 0.3, t * 0.2) + 9.0) - 1.0);
  return pow(a * b, 5.0);
}

/**
 * The preset's shallow-water colour, kept cool. A warm (olive) one, as at golden hour, keeps a
 * clear turquoise hue at its own brightness: the low sun's warmth belongs on the crests and the
 * glitter, not in the water.
 */
vec3 wShallowCol(){
  vec3 c = wCool(uWaterShallow);
  vec3 tq = vec3(0.13, 0.6, 0.55) * (dot(c, vec3(0.2126, 0.7152, 0.0722)) / 0.5);
  return mix(c, tq, 0.85 * smoothstep(0.0, 0.1, uWaterShallow.r - uWaterShallow.b) * (1.0 - uNight));
}

/**
 * Sand seen through clear shallow water hd metres deep, shared by the sea (its last metres) and the
 * beach (its strip below the waterline), so the two meet in one colour wherever the sea's edge
 * tucks under the sand. wBedAlb is the bed's albedo (lit by the caller); wBedSeen adds the
 * caustics and the painted depth stages. pb = bed point, px = metres per pixel.
 */
vec3 wBedAlb(vec2 pb, float hd, float px){
  float rkeep = 1.0 - smoothstep(0.03, 0.12, px);
  vec3 alb = mix(vec3(0.43, 0.365, 0.23), vec3(0.62, 0.55, 0.33), smoothstep(0.15, 1.2, hd));
  // Sand ripples along the shore (lit crests, shaded troughs) right up to ankle depth, scattered
  // stones and pebbles.
  float rp = sin(dot(pb, vec2(1.0, 0.18)) * 6.5 + vnoise(pb * 0.45) * 7.0);
  alb *= 1.0 + (0.1 * rp + 0.12 * (smoothstep(0.4, 0.9, rp) - 0.3)) * rkeep * smoothstep(0.01, 0.3, hd);
  alb *= 0.88 + 0.24 * vnoise(pb * 0.11);
  float stoneK = smoothstep(0.05, 0.3, hd) * (1.0 - smoothstep(0.06, 0.2, px));
  if (stoneK > 0.0) {
    vec2 sc = floor(pb * 0.7);
    vec2 so = fract(pb * 0.7) - 0.5 - (vec2(hash12(sc + 2.3), hash12(sc + 9.1)) - 0.5) * 0.6;
    float stone = step(0.86, hash12(sc + 5.5)) * (1.0 - smoothstep(0.12, 0.2 + 0.06 * vnoise(pb * 6.0), length(so * vec2(1.0, 1.4))));
    alb = mix(alb, vec3(0.2, 0.2, 0.17) * (0.8 + 0.4 * hash12(sc)), stone * stoneK);
    vec2 sc2 = floor(pb * 2.3);
    vec2 so2 = fract(pb * 2.3) - 0.5 - (vec2(hash12(sc2 + 1.7), hash12(sc2 + 6.2)) - 0.5) * 0.5;
    float peb = step(0.8, hash12(sc2 + 3.3)) * (1.0 - smoothstep(0.1, 0.18, length(so2 * vec2(1.0, 1.3))));
    alb = mix(alb, vec3(0.3, 0.27, 0.21) * (0.7 + 0.5 * hash12(sc2)), peb * stoneK * (1.0 - smoothstep(0.03, 0.08, px)));
  }
  // The thin water at the edge is as dark as the beach's wet sand; the bed brightens steadily as
  // the water deepens.
  return alb * mix(vec3(0.52, 0.5, 0.47), vec3(1.0), smoothstep(0.03, 0.6, hd + 0.2 * (vnoise(pb * 0.12) - 0.5)));
}
/** lit = the lit bed albedo; q = surface point (stage edges), nq9 = vnoise(q * 0.09), cW = wShallowCol(). */
vec3 wBedSeen(vec3 lit, vec3 alb, vec2 pb, vec2 q, float hd, float px, float rock, vec3 cW, float nq9){
  float sunUp = clamp(uSunDir.y * 3.0, 0.0, 1.0) * (1.0 - uNight);
  // Caustics as flat painted filaments of warm light, from the first centimetres of depth.
  float caK = smoothstep(0.01, 0.15, hd) * exp(-hd * 0.35) * sunUp * (1.0 - rock * 0.6) * (1.0 - smoothstep(0.08, 0.3, px));
  if (caK > 0.0) lit += mix(alb, vec3(1.0, 0.95, 0.75), 0.5) * uSunColor * smoothstep(0.1, 0.24, wCaustic(pb, uTime)) * caK * 0.5;
  // Painted stages over the bed, as flat bands with wobbly edges: nearly clear at the edge, a
  // yellow-green stage, then green, then the shallow-water colour. Low sun keeps them cool so the
  // warm light never turns the shallows khaki, and clear rather than grey.
  vec3 tint = cW / max(max(cW.r, max(cW.g, cW.b)), 0.05);
  float warmK = smoothstep(0.08, 0.35, uSunColor.r - uSunColor.b);
  float low = smoothstep(0.3, 0.6, uSunColor.r - uSunColor.b) * (1.0 - uNight);
  float hw = hd + 0.12 * (nq9 - 0.5);
  // The first stage comes in gradually over the ankle-deep water, its edge only lightly wandering:
  // a wide noisy edge drew big pale ribbons across the shallows.
  float f1 = smoothstep(0.1, 0.45, hw + 0.08 * (vnoise(q * 0.04 + 3.0) - 0.5)), f2 = smoothstep(0.55, 0.7, hw), f3 = smoothstep(1.5, 1.8, hw);
  vec3 st1 = mix(vec3(0.9, 1.0, 0.72), tint * vec3(0.84, 1.0, 0.9), 0.65 * warmK);
  vec3 st2 = tint * vec3(0.78, 1.0, 0.8);
  vec3 wt = mix(mix(mix(vec3(0.97, 1.0, 0.95), st1, f1), st2, f2), tint * 0.88, f3);
  vec3 seen = lit * wt;
  seen = mix(seen, wCool(seen), 0.45 * warmK);
  return mix(vec3(dot(seen, vec3(0.2126, 0.7152, 0.0722))), seen, mix(0.85, 0.94, low));
}

struct WSurf {
  float eta;      // elevation above mean sea level
  vec2 grad;      // d(eta)/dx, d(eta)/dz
  float foam;     // foam cover 0..1 (lace applied)
  float crest;    // unbroken crest height share 0..1 (light through the wave lip)
  float brk;      // how broken the surf is here
  float h;        // still-water depth
  float rock;     // rock cover from the field
  float swell;    // unbroken swell crest line (-1 trough .. 1 crest), for painted crest highlights
  float expose;   // 1 where the swell runs straight in, 0 in the lee where it has wrapped round
  vec2 up;        // uphill direction of the bed (toward shore)
  float pulse;    // a crest has just passed (0..1): drives foam bursts on rocks and shores
  vec2 dir;       // local wave travel direction (refracted)
};

/** Full surface state for shading (gradient, foam lace per wave). */
WSurf wSurface(vec2 xz, float t, float px){
  WSurf s;
  vec4 F = wFieldS(xz);
  const float e = 1.2;
  vec4 Fx0 = wField(xz - vec2(e, 0.0)), Fx1 = wField(xz + vec2(e, 0.0));
  vec4 Fz0 = wField(xz - vec2(0.0, e)), Fz1 = wField(xz + vec2(0.0, e));
  vec2 gA = vec2(Fx1.g - Fx0.g, Fz1.g - Fz0.g) / (2.0 * e);
  vec2 gB = vec2(Fx1.b - Fx0.b, Fz1.b - Fz0.b) / (2.0 * e);
  float h = W_SEA - F.r;
  s.h = h; s.rock = F.a;
  float along = wAlong(xz);
  s.eta = 0.0; s.grad = vec2(0.0); s.foam = 0.0; s.crest = 0.0; s.brk = 0.0; s.swell = 0.0; s.pulse = 0.0;
  vec2 g0 = wDir(0) / W_CDEEP + gA;
  s.dir = normalize(g0 + 1e-6);
  s.expose = smoothstep(0.35, 0.85, dot(s.dir, wDir(0)));
  s.up = normalize(vec2(Fx1.r - Fx0.r, Fz1.r - Fz0.r) + 1e-6);
  for (int k = 0; k < 2; k++) {
    float T = wTravel(xz, F, k);
    vec2 gT = wDir(k) / W_CDEEP + (k == 0 ? gA : gB);
    int n0 = int(floor((t - T) / wPeriod(k)));
    for (int i = -2; i <= 1; i++) {
      int n = n0 + i;
      float dE, tau, beta, sz;
      s.eta += wOne(k, n, T, along, h, t, dE, tau, beta, sz);
      s.grad -= dE * gT;
      float brk = smoothstep(0.8, 1.05, beta);
      s.brk = max(s.brk, brk * exp(-max(tau, 0.0) / 3.0) * step(-0.5, tau));
      // Light through the lip of a steep unbroken crest.
      s.crest = max(s.crest, smoothstep(0.45, 0.85, beta) * (1.0 - brk) * exp(-pow((tau + 0.15) / 0.45, 2.0)) * smoothstep(0.08, 0.3, sz));
      // Painted swell lines: light crests, darker troughs ahead of them.
      // Broken into staggered tapering strokes along each crest, fading in the island's lee.
      // Offshore they sit on the refracted travel-time isochrones (no beach-only wobble), so they
      // curve round the island into its lee and bend into the bay.
      float tauS = tau + wWob(along, n, k) * smoothstep(12.0, 30.0, h);
      float ac = dot(xz, vec2(-s.dir.y, s.dir.x));
      // Tapered dashes of uneven length with real gaps between them, each wave a little stronger
      // or fainter than the last: never long ruled lines across the bay.
      float seg = smoothstep(0.32, 0.62, vnoise(vec2(ac / 24.0, float(n) * 1.37 + float(k) * 5.0))) * (0.5 + 0.5 * wH(n, 71 + k));
      float szS = mix(sz, wH0(n, k), smoothstep(12.0, 30.0, h));
      float sw = smoothstep(0.05, 0.35, szS) * (1.0 - brk) * seg * mix(0.6, 1.0, s.expose);
      s.swell += sw * (exp(-pow(tauS / 0.9, 2.0)) - 0.45 * exp(-pow((tauS + 2.2) / 1.3, 2.0)));
      s.pulse = max(s.pulse, smoothstep(0.1, 0.5, sz) * smoothstep(-0.6, 0.0, tau) * exp(-max(tau, 0.0) / 2.2));
      // Foam that belongs to this wave: the crest whitens where its section starts to spill, then a
      // white roller rides the bore with a clean leading edge, trailing streaks that fade.
      float onset = smoothstep(0.72, 1.0, beta);
      // The broken front comes in lobes with gaps along the crest (a few metres to tens of metres),
      // its edge running ahead and lagging, so the surf reads as several broken foam lines
      // rather than one white line along the beach; the residual streaks still show in the gaps.
      float sv = wVn(along / 1.1, n, 81 + k);
      float lob = wVn(along / 8.0, n, 91 + k) * 0.75 + sv * 0.25;
      float tauL = tau - 0.45 * (lob - 0.5);
      float xc = (tau - 0.05) / 0.38, xb = (tauL + 0.05) / 0.06;
      float crestF = onset * exp(-xc * xc) * smoothstep(0.12, 0.45, lob);
      float bore = brk * (tauL > -0.05 ? exp(-max(tauL, 0.0) / mix(0.5, 1.1, lob)) : exp(-xb * xb)) * smoothstep(0.2, 0.5, lob);
      float streak = smoothstep(0.42, 0.72, sv * 0.7 + vnoise(vec2(along * 0.7, tau * 0.35)) * 0.3);
      float resid = brk * step(0.0, tau) * 0.5 * exp(-tau / 3.0) * streak;
      float dens = max(crestF * 0.95, max(bore, resid)) * smoothstep(0.06, 0.22, sz) * smoothstep(-0.05, 0.12, h);
      if (dens > 0.02) {
        vec2 fp = vec2(along * 0.9, tau * 2.4 + along * 0.05);
        s.foam = max(s.foam, wLace(fp, dens, float((n + 65536) % 97) + float(k) * 0.37, px));
      }
    }
  }
  s.swell = clamp(s.swell, -1.0, 1.0);
  return s;
}

/**
 * Swash on the beach at a sand point zs metres above mean sea level: each arriving bore turns into
 * a thin sheet that runs up the slope in tongues, slows, stops at its own run-up height, then thins
 * and drains back over a few seconds. Where it has been, the sand stays dark and glossy and slowly
 * dries; each run-up leaves a faint high-water line.
 */
struct WSwash {
  float cover;  // water film present 0..1
  float film;   // film thickness (m)
  float foam;   // lace cover 0..1
  float wet;    // fresh wetness 0..1 (dark, dries unevenly over ~15-25 s)
  float mem;    // longer damp memory of recent run-ups 0..1
  float sheen;  // glossy film left behind 0..1
  float line;   // high-water line 0..1
  float adv;    // up-slope coordinate (m) of the water carrying the sheet's pattern
  float under;  // below the wandering mean waterline 0..1 (sand under still water)
};

/** Run-up height (m above mean sea level) of wave n: scales with the wave's own height, so set
 * waves run far up the beach and lull waves stop short; longer on the horns of slow beach cusps. */
float wRunup(float A, float along, int n, int k){
  float cusp = abs(fract(along / 18.0 + 0.35 * vnoise(vec2(along * 0.021, 3.0))) * 2.0 - 1.0);
  return (0.012 + 0.12 * A) * (0.75 + 0.5 * wVn(along / 7.0, n, 61 + k)) * (0.72 + 0.55 * cusp);
}

WSwash wSwash(vec2 xz, float zs, float t, float px){
  WSwash o;
  o.cover = 0.0; o.film = 0.0; o.foam = 0.0; o.wet = 0.0; o.mem = 0.0; o.sheen = 0.0; o.line = 0.0; o.under = 0.0;
  o.adv = zs / 0.04;
  vec4 F = wFieldS(xz);
  float along = wAlong(xz);
  // Frothy, never-straight outline (vertical metres; the swash slope rises ~3-4 cm per metre),
  // with slow lobes tens of metres long so the edge wanders along the beach between waves too.
  float lobeF = (vnoise(xz * vec2(1.6, 2.2) + 3.0) - 0.5) * 0.01 + (vnoise(xz * 5.0) - 0.5) * 0.003
              + (vnoise(vec2(along * 0.11, 2.0)) - 0.5) * 0.04 + (vnoise(vec2(along * 0.035, 8.0)) - 0.5) * 0.12
              + (vnoise(vec2(along * 0.02, 4.0)) - 0.5) * 0.28;
  float ew = 0.003 + px * 0.03;
  float best = 0.0;
  // Foam lace is evaluated once, for the wave carrying the most foam here.
  float lD = 0.0, lA = 1.0, lSeed = 0.0; vec2 lP = vec2(0.0);
  for (int k = 0; k < 2; k++) {
    float T = wTravel(xz, F, k);
    float P = wPeriod(k);
    int n0 = int(floor((t - T) / P)) + 1;
    int cnt = k == 0 ? 8 : 5;
    for (int i = 0; i < 8; i++) {
      if (i >= cnt) break;
      int n = n0 - i;
      float tau = t - wEmit(n, k) - T - wWob(along, n, k);
      if (tau < 0.0) continue;
      float A = wH0(n, k) * wMod(along, n, k);
      float R = wRunup(A, along, n, k);
      // Tongues on three scales: no two run-ups share an outline.
      float z = zs - ((wVn(along / 3.2, n, 63 + k) - 0.5) * 0.5 + (wVn(along / 9.0, n, 65 + k) - 0.5) * 0.4 + (wVn(along / 26.0, n, 67 + k) - 0.5) * 0.5) * (R + 0.02) - lobeF;
      if (z > R + 0.02) continue;
      float Tu = 1.3 + 4.5 * R, Td = 1.7 * Tu;
      float zr = clamp(z / R, 0.0, 1.0);
      float tLeave = Tu + Td * pow(1.0 - zr, 1.0 / 1.6);
      float sb = clamp((tau - Tu) / Td, 0.0, 1.0);
      bool up = tau < Tu;
      float zf = up ? R * (1.0 - (1.0 - tau / Tu) * (1.0 - tau / Tu)) : R * (1.0 - pow(sb, 1.6));
      float ez = zf - z;
      // Scalloped leading edge: small bubbly arcs along the uprush front.
      float scal = pow(abs(fract(along / 0.85 + wVn(along / 4.0, n, 69 + k) * 1.7) * 2.0 - 1.0), 2.0) * 0.005 * smoothstep(0.02, 0.08, R);
      float ezs = up ? ez - scal : ez;
      float seed = float((n + 65536) % 89) + float(k) * 0.61;
      // The pattern rides the water: up with the sheet, back down with the backwash.
      vec2 fp = vec2(along, (z - 0.8 * zf) / 0.04);
      if (ezs > -ew && tau < Tu + Td) {
        float cov;
        if (up) cov = smoothstep(-ew, ew, ezs);
        else {
          // The draining sheet thins into a fading film and breaks into drainage fingers.
          cov = smoothstep(-ew, ew + 0.03 * sb, ez) * (1.0 - 0.55 * sb);
          float fg = vnoise(vec2(along * 1.4 + float(n) * 3.3, fp.y * 0.18));
          cov *= mix(1.0, smoothstep(0.3, 0.62, fg), smoothstep(0.2, 0.75, sb));
        }
        if (cov > best) { best = cov; o.adv = fp.y; }
        o.cover = max(o.cover, cov);
        o.film = max(o.film, clamp(ez, 0.0, 0.25) * 0.22 * (up ? 1.0 : 1.0 - 0.75 * sb) * cov);
        // Foam: a bubbly front band of varying width, open lace behind it thinning with distance
        // from the front, scraps sliding back down with the backwash.
        float fw = 0.008 + 0.03 * vnoise(vec2(along * 0.35, float(n) * 3.1));
        float ezp = max(ezs, 0.0);
        float clump = 0.45 + 0.4 * vnoise(vec2(along * 0.4 + float(n) * 1.7, 0.5));
        float trail = 0.42 * exp(-ezp / 0.3) * smoothstep(0.22, 0.55, vnoise(vec2(along * 0.3 + float(n) * 2.1, fp.y * 0.35)));
        float d = up ? max(max(clump * exp(-ezp / fw), 0.45 * exp(-ezp / 0.05)), trail) * (1.0 - 0.3 * tau / Tu)
                     : 0.45 * exp(-sb * 1.6) * (0.5 + 0.5 * exp(-ezp / 0.03));
        d *= smoothstep(-ew, 0.5 * ew, ezs) * smoothstep(0.04, 0.2, A);
        float lo = up ? 1.0 : 1.0 - 0.55 * sb;
        if (d * lo > lD * lA) { lD = d; lA = lo; lP = fp; lSeed = seed; }
        // The sand under any water is fully wet, however thin the draining film.
        float under = max(smoothstep(-ew, 0.0, ez), step(tLeave - 0.05, tau));
        o.wet = max(o.wet, under); o.sheen = max(o.sheen, under); o.mem = max(o.mem, under);
      } else if (tau >= tLeave) {
        float age = tau - tLeave;
        // Soft, wavy top edge (it follows this run-up's tongues); the sand dries unevenly.
        float top = smoothstep(R + 0.012, R - 0.006, z);
        float dryT = 14.0 + 12.0 * vnoise(xz * 0.6 + float(n) * 1.3);
        o.wet = max(o.wet, smoothstep(0.04, 0.4, exp(-age / dryT)) * top);
        o.mem = max(o.mem, exp(-age / 45.0) * top);
        o.sheen = max(o.sheen, exp(-age / 6.0) * top);
        // High-water line at this run-up's top (melts away with distance instead of aliasing).
        float near = 1.0 - smoothstep(0.04, 0.16, px);
        o.line = max(o.line, exp(-pow((z - R) / 0.008, 2.0)) * exp(-age / 40.0) * near);
      }
    }
  }
  o.foam = wLace(lP, lD, lSeed, px) * lA;
  // Below the mean waterline (a wandering line, never a contour) the sand stays under water.
  float under = smoothstep(0.0, -0.035, zs + 0.03 * (vnoise(vec2(along * 0.11, 5.0)) - 0.5) + 0.1 * (vnoise(vec2(along * 0.04, 1.0)) - 0.5) + 0.02 * (vnoise(xz * 0.4) - 0.5));
  o.under = under;
  // Sand near the water never dries: a damp strip whose width wanders along the beach.
  float dwn = vnoise(vec2(along * 0.03, 6.0));
  float dw = 0.05 + 0.42 * dwn * dwn + 0.07 * vnoise(vec2(along * 0.13, 7.0));
  o.mem = max(o.mem, smoothstep(dw, 0.25 * dw, zs + 0.02 * (vnoise(xz * 0.3) - 0.5)) * 0.85);
  o.cover = max(o.cover, under);
  o.film = max(o.film, under * 0.012);
  o.wet = max(o.wet, under);
  o.sheen = max(o.sheen, under);
  return o;
}
`;function Oc(e){return e>>>=0,e^=e>>>16,e=Math.imul(e,2146121005)>>>0,e^=e>>>15,e=Math.imul(e,2221713035)>>>0,e^=e>>>16,e>>>0}function kc(e,t){return(Oc(Math.imul(e+65536,2654435761)+Math.imul(t,2246822519)>>>0)>>>8)/16777216}function Ac(e,t,n){let r=Oc(Math.imul(t+65536,2246822519)+n>>>0);return(Oc((Math.imul(e+65536,2654435761)^r)>>>0)>>>8)/16777216}function jc(e,t,n){let r=Math.floor(e),i=e-r;return i=i*i*(3-2*i),Ac(r,t,n)+(Ac(r+1,t,n)-Ac(r,t,n))*i}var Mc=e=>wc.period[e],Nc=(e,t)=>e*Mc(t)+(kc(e,11+t)-.5)*.5*Mc(t);function Pc(e,t){if(t===0){let t=.5+.5*Math.sin(e*1.62+.4);return .16+.78*t*t+.12*kc(e,3)}return .1+.1*kc(e,23)}var Fc=(e,t)=>t+.2*e,Ic=(e,t,n)=>(.3+.95*jc(e/42,t,31+n))*(.7+.6*jc(e/13,t,33+n)),Lc=(e,t,n)=>.42+1.08*zc(.3,.7,jc(e/18,t,51+n)),Rc=(e,t,n)=>(jc(e/64,t,41+n)-.5)*1.6,zc=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Bc=null;function Vc(e){Bc=e}var Hc=new Float32Array(4);function Uc(e,t,n){let r=wc.dir[n];return(e*r[0]+t*r[1])/wc.cDeep+(n===0?Hc[1]:Hc[2])}function Wc(e,t,n,r,i,a){let o=Mc(e),s=a-Nc(t,e)-n-Rc(r,t,e),c=Pc(t,e)*Ic(r,t,e),l=Math.max(i,0),u=c*(10/Math.max(l,.5))**.25,d=u/(.78*Math.max(l,.02))*Lc(r,t,e),f=zc(.8,1.05,d),p=Math.min(u,.7*l),m=Math.min(1,Math.max(0,d)),h=s/(s<0?o*(.2-.12*m):o*(.3+.12*m)),g=Math.exp(-2*h*h),_=.05*o+.15,v=.22*o;return p*(g+(Math.exp(s<0?-(s*s)/(_*_):-s/v)-g)*f-.1)}function Gc(e,t,n){if(!Bc)return 0;Bc(e,t,Hc);let r=-3-Hc[0],i=Fc(e,t),a=0;for(let o=0;o<2;o++){let s=Uc(e,t,o),c=Math.floor((n-s)/Mc(o));for(let e=-2;e<=1;e++)a+=Wc(o,c+e,s,i,r,n)}return(a+xc(e,t,n)*Sc(r))*zc(0,.8,r)}function Kc(e,t,n,r,i={y:NaN,depth:0,wet:0}){let a=-3+Gc(e,t,n);if(r<a-.002)return i.y=a,i.depth=a-r,i.wet=1,i;let o=r- -3,s=Fc(e,t),c=0,l=+(o<.1);for(let r=0;r<2;r++){let i=Uc(e,t,r),a=Math.floor((n-i)/Mc(r))+1;for(let e=0;e<(r===0?8:5);e++){let t=a-e,u=n-Nc(t,r)-i-Rc(s,t,r);if(u<0)continue;let d=Pc(t,r)*Ic(s,t,r),f=Math.abs((s/18%1+1)%1*2-1),p=(.012+.12*d)*(.75+.5*jc(s/7,t,61+r))*(.72+.55*f),m=o-((jc(s/3.2,t,63+r)-.5)*.5+(jc(s/9,t,65+r)-.5)*.4+(jc(s/26,t,67+r)-.5)*.5)*(p+.02);if(m>p)continue;let h=1.3+4.5*p,g=1.7*h,_=h+g*(1-Math.min(1,Math.max(0,m/p)))**(1/1.6),v=Math.min(1,Math.max(0,(u-h)/g)),y=u<h,b=(y?p*(1-(1-u/h)**2):p*(1-v**1.6))-m;b>0&&u<h+g?(c=Math.max(c,Math.min(b,.25)*.22*(y?1:1-.75*v),.003),l=1):u>=_&&(l=Math.max(l,Math.exp(-(u-_)/20)))}}return i.y=c>0?r+c:NaN,i.depth=c,i.wet=l,i}var qc=class{last=NaN;update(e,t,n){if(!Bc)return;let r=this.last;if(this.last=e,!(e>r)||e-r>1)return;let i=wc.dir[0],a=t-i[0]*12,o=n-i[1]*12;for(let[i,s,c]of[[`break`,a,o],[`runup`,t,n]]){Bc(s,c,Hc);let t=Fc(s,c),n=Uc(s,c,0),a=Math.floor((e-n)/Mc(0));for(let o=a-1;o<=a+1;o++){let a=Nc(o,0)+n+Rc(t,o,0);if(a>r&&a<=e){let e=Pc(o,0)*Ic(t,o,0);window.dispatchEvent(new CustomEvent(`shorewave`,{detail:{kind:i,size:e,wave:o,x:s,z:c}}))}}}}},Jc=.6,Yc={y:NaN,depth:0,wet:0};function Xc(e,t,n){return-3+Gc(e,t,n)}function Zc(e,t,n,r=new O){let i=(Gc(e+Jc,t,n)-Gc(e-Jc,t,n))/(2*Jc),a=(Gc(e,t+Jc,n)-Gc(e,t-Jc,n))/(2*Jc);return r.set(-i,1,-a).normalize()}function Qc(e,t,n,r,i){let a=i??{y:NaN,normal:new O(0,1,0),depth:0,wet:0};return Kc(e,t,n,r,Yc),a.y=Yc.y,a.depth=Yc.depth,a.wet=Yc.wet,Number.isNaN(Yc.y)?a.normal.set(0,1,0):Zc(e,t,n,a.normal),a}var $c=16,el=7,tl=new class{x=0;y=0;z=0;fx=0;fz=-1;px=0;pz=0;t=0;live=!1;gulls=null;q=new Float64Array(112);head=0;n=0;listen(e,t,n,r,i,a){this.x=e.x,this.y=e.y,this.z=e.z,this.fx=t,this.fz=n,this.px=r,this.pz=i,this.t=a,this.live=!0}post(e,t,n,r,i,a=0,o=0){this.n===$c&&(this.head=(this.head+1)%$c,this.n--);let s=(this.head+this.n)%$c*el,c=this.q;c[s]=e,c[s+1]=t,c[s+2]=n,c[s+3]=r,c[s+4]=i,c[s+5]=a,c[s+6]=o,this.n++}take(e){if(this.n===0)return!1;let t=this.head*el,n=this.q;return e.kind=n[t],e.x=n[t+1],e.y=n[t+2],e.z=n[t+3],e.at=n[t+4],e.a=n[t+5],e.b=n[t+6],this.head=(this.head+1)%$c,this.n--,!0}},nl=2.4,rl=2,il=e=>{let t=Math.sin(e*91.7+47.3)*43758.5453;return t-Math.floor(t)};function al(){let e=new Ne(1,12,8);e.scale(.045,.07,.17);let t=e.attributes.position,n=new Float32Array(t.count*3),r=new T;for(let e=0;e<t.count;e++)r.set(`#e6ebee`).lerp(new T(`#4a6a86`),Math.max(0,Math.min(1,t.getY(e)/.05+.4))),r.toArray(n,e*3);e.setAttribute(`color`,new f(n,3));let i=new Te;i.setAttribute(`position`,new C([0,0,-.15,0,.065,-.27,0,-.065,-.27],3)),i.setIndex([0,1,2]),i.computeVertexNormals();let a=new Te;return a.setAttribute(`position`,new C([0,.06,.04,0,.11,-.04,0,.055,-.07],3)),a.setIndex([0,1,2]),a.computeVertexNormals(),Sr([I(e,null,P.plain),I(i,`#5a7890`,P.plain),I(a,`#4a6a86`,P.plain)])}var ol=`
uniform vec3 uSunColor; uniform vec3 uSkyMid; uniform vec3 uWorldTint; uniform float uNight; uniform float uTime;
vec3 lightK(){ return (uSunColor * 0.7 + uSkyMid * 0.3) * uWorldTint * (1.0 - 0.6 * uNight); }
`,sl={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},cl=class{group=new Pe;fish;rings;crowns;ringInfo;crownInfo;leaps=[];m=new we;q=new E;e=new De;p=new O;s=new O;hide=new we().makeScale(0,0,0);count=0;constructor(){this.group.name=`fish`,this.fish=new ze(al(),Wt(F.butterfly,.7,2),rl);let e=new Ee(2,2);e.rotateX(-Math.PI/2),this.ringInfo=new Se(new Float32Array(8).fill(-1e3),2),this.ringInfo.setUsage(h),e.setAttribute(`aInfo`,this.ringInfo),this.rings=new ze(e,new Be({glslVersion:g,uniforms:{uSunColor:A.uSunColor,uSkyMid:A.uSkyMid,uWorldTint:A.uWorldTint,uNight:A.uNight,uTime:A.uTime},vertexShader:`
        in vec2 aInfo; out vec2 vUv; out vec2 vInfo;
        void main(){ vUv = uv; vInfo = aInfo; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`
        ${ol}
        in vec2 vUv; in vec2 vInfo;
        layout(location = 0) out vec4 gColor; layout(location = 1) out vec4 gNormal;
        void main(){
          // Two rings spreading and thinning, broken into soft arcs (vInfo: birth, strength).
          float age = uTime - vInfo.x;
          vec2 q = (vUv - 0.5) * 2.0;
          float r = length(q), ang = atan(q.y, q.x);
          float a = 0.0;
          for (int k = 0; k < 2; k++) {
            float lag = float(k) * 0.3;
            float t = max(age - lag, 0.0);
            float R = 0.12 + 0.8 * (1.0 - exp(-t * 1.5));
            float w = 0.03 + 0.035 * t;
            float br = 0.7 + 0.3 * sin(ang * 6.0 + vInfo.x * 7.0 + float(k) * 2.0);
            a += (1.0 - smoothstep(0.0, w, abs(r - R))) * (1.0 - smoothstep(0.5, 1.8, t)) * step(lag, age) * br * (k == 0 ? 1.0 : 0.55);
          }
          a *= vInfo.y * (1.0 - smoothstep(0.85, 1.0, r)) * step(0.0, age);
          if (a < 0.004) discard;
          gColor = vec4(lightK() * a * 0.32, 0.0);
          gNormal = vec4(0.0);
        }`,...sl}),4);let t=new Ee(1,1);t.translate(0,.5,0),this.crownInfo=new Se(new Float32Array(8).fill(-1e3),2),this.crownInfo.setUsage(h),t.setAttribute(`aInfo`,this.crownInfo),this.crowns=new ze(t,new Be({glslVersion:g,uniforms:{uSunColor:A.uSunColor,uSkyMid:A.uSkyMid,uWorldTint:A.uWorldTint,uNight:A.uNight,uTime:A.uTime},vertexShader:`
        in vec2 aInfo; out vec2 vUv; out vec2 vInfo;
        void main(){
          vUv = uv; vInfo = aInfo;
          // Upright billboard turned to the camera about the vertical.
          vec3 c = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          float sc = length(instanceMatrix[0].xyz);
          vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]) + 1e-5);
          vec3 wp = c + right * position.x * sc * 0.7 + vec3(0.0, position.y * sc * 0.55, 0.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }`,fragmentShader:`
        ${ol}
        in vec2 vUv; in vec2 vInfo;
        layout(location = 0) out vec4 gColor; layout(location = 1) out vec4 gNormal;
        void main(){
          // Droplets thrown up and falling back (uv: x across -0.5..0.5, y up 0..1).
          float age = uTime - vInfo.x;
          if (age < 0.0 || age > 0.6) discard;
          vec2 p = vec2((vUv.x - 0.5) * 1.4, vUv.y * 1.1);
          float a = 0.0;
          for (int k = 0; k < 9; k++) {
            float fk = float(k);
            float h = fract(sin(fk * 12.9898 + vInfo.x * 3.7) * 43758.5453);
            float vx = (h - 0.5) * 1.3, vy = 1.7 + 1.3 * fract(h * 7.1);
            vec2 d = vec2(vx * age, vy * age - 4.9 * age * age);
            float rr = 0.022 + 0.012 * fract(h * 3.3);
            a += 1.0 - smoothstep(rr * 0.5, rr, length(p - d));
          }
          a = min(a, 1.0) * vInfo.y * (1.0 - smoothstep(0.35, 0.6, age));
          if (a < 0.01) discard;
          gColor = vec4(lightK() * a * 0.9, 0.0);
          gNormal = vec4(0.0);
        }`,...sl}),4);for(let e of[this.fish,this.rings,this.crowns]){e.frustumCulled=!1,e.instanceMatrix.setUsage(h);for(let t=0;t<e.count;t++)e.setMatrixAt(t,this.hide);this.group.add(e)}for(let e=0;e<rl;e++)this.leaps.push({k:-1,on:!1,x:0,z:0,dx:1,dz:0,t0:0,T:1,L:1,H:.5,s:.3})}plan(e,t,n,r,i,a){e.k=n,e.on=!1;let o=n*7+t*1013;if(!(il(o)>.45))for(let s=0;s<4;s++){let c=il(o+s*31+1),l=il(o+s*31+2),u=Math.atan2(a,i)+(c-.5)*1.2,d=12+l*46,f=r.x+Math.cos(u)*d,p=r.z+Math.sin(u)*d;if($r(f,p)>-4.6||aa(f,p,5))continue;let m=il(o+5)*Math.PI*2;e.on=!0,e.x=f,e.z=p,e.dx=Math.cos(m),e.dz=Math.sin(m),e.t0=n*nl-t*1.15+il(o+6)*.9,e.T=.8+il(o+7)*.45,e.L=1.1+il(o+8)*.9,e.H=.35+il(o+9)*.4,e.s=.8+il(o+10)*.5,this.count++,tl.post(2,f,-3,p,e.t0,e.s),tl.post(3,f+e.dx*e.L,-3,p+e.dz*e.L,e.t0+e.T,e.s),this.ringInfo.setXY(t*2,e.t0,e.s),this.ringInfo.setXY(t*2+1,e.t0+e.T,e.s*.9),this.crownInfo.setXY(t*2,e.t0,e.s*.8),this.crownInfo.setXY(t*2+1,e.t0+e.T,e.s),this.ringInfo.needsUpdate=!0,this.crownInfo.needsUpdate=!0;return}}update(e,t,n,r){for(let i=0;i<rl;i++){let a=this.leaps[i],o=Math.floor((e+i*1.15)/nl);o!==a.k&&this.plan(a,i,o,t,n,r);let s=e-a.t0;if(!a.on||s>a.T+2){this.fish.setMatrixAt(i,this.hide),this.rings.setMatrixAt(i*2,this.hide),this.rings.setMatrixAt(i*2+1,this.hide),this.crowns.setMatrixAt(i*2,this.hide),this.crowns.setMatrixAt(i*2+1,this.hide);continue}for(let t=0;t<2;t++){let n=a.x+a.dx*a.L*t,r=a.z+a.dz*a.L*t,o=i*2+t,s=Xc(n,r,e);this.m.makeScale(a.s,1,a.s).setPosition(n,s+.03,r),this.rings.setMatrixAt(o,this.m),this.m.makeScale(a.s,a.s,a.s).setPosition(n,s,r),this.crowns.setMatrixAt(o,this.m)}if(s<0||s>a.T){this.fish.setMatrixAt(i,this.hide);continue}let c=s/a.T,l=Xc(a.x+a.dx*a.L*c,a.z+a.dz*a.L*c,e);this.p.set(a.x+a.dx*a.L*c,l+4*a.H*c*(1-c)-.1,a.z+a.dz*a.L*c);let u=4*a.H*(1-2*c)/a.L;this.e.set(-Math.atan(u),Math.atan2(a.dx,a.dz),Math.sin(s*9)*.25,`YXZ`),this.q.setFromEuler(this.e),this.m.compose(this.p,this.q,this.s.setScalar(a.s*.8)),this.fish.setMatrixAt(i,this.m)}this.fish.instanceMatrix.needsUpdate=!0,this.rings.instanceMatrix.needsUpdate=!0,this.crowns.instanceMatrix.needsUpdate=!0}},ll=(e,t,n)=>new O(e,t,n),ul=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};function dl(e){let t=new Ne(.1,12,8);t.scale(1,.85,2.6);let n=t.attributes.position,r=new Float32Array(n.count*3),i=new T;for(let e=0;e<n.count;e++)i.set(n.getY(e)>.035&&n.getZ(e)<.2?`#aab3bc`:`#f4f4f0`),i.toArray(r,e*3);t.setAttribute(`color`,new f(r,3));let a=new Ne(.072,10,7);a.translate(0,.07,.25);let o=new de(.018,.08,5);o.rotateX(Math.PI/2),o.translate(0,.06,.34);let s=new Te;s.setAttribute(`position`,new C([-.08,.02,-.38,.08,.02,-.38,0,.04,-.2],3)),s.setIndex([0,1,2]),s.computeVertexNormals();let c=[I(t,null,P.plain),I(a,`#f6f6f2`,P.plain),I(o,`#e8b830`,P.plain),I(s,`#e8eaea`,P.plain)];if(e)for(let e of[-.035,.035]){let t=new he(.008,.008,.16,4);t.translate(e,-.15,-.02),c.push(I(t,`#d9a07a`,P.plain))}return Sr(c)}function fl(e){let t=new Fe;e?(t.moveTo(0,.06),t.lineTo(.2,.03),t.lineTo(.42,-.06),t.lineTo(.3,-.1),t.lineTo(0,-.1)):(t.moveTo(0,.07),t.lineTo(.34,.06),t.lineTo(.34,-.1),t.lineTo(0,-.12)),t.closePath();let n=new xe(t);n.rotateX(Math.PI/2);let r=n.attributes.position,i=new Float32Array(r.count*3),a=new T;for(let t=0;t<r.count;t++){let n=r.getX(t),o=r.getZ(t);e&&n>.24?a.set(n>.38?`#f2f2ee`:`#25282c`):a.set(o<-.07?`#e9ecee`:`#b4bcc5`),a.toArray(i,t*3)}return I(n,null,P.plain),n.setAttribute(`color`,new f(i,3)),n}var pl=[{cx:-62,cz:-150,rx:55,rz:40,y:21,w:.17,ph:0,drift:18},{cx:-105,cz:30,rx:90,rz:120,y:29,w:.085,ph:2.1,drift:30},{cx:-30,cz:20,rx:26,rz:130,y:15,w:.06,ph:4,drift:12},{cx:-200,cz:-20,rx:32,rz:28,y:46,w:.2,ph:1,drift:10},{cx:-40,cz:262,rx:40,rz:30,y:58,w:.15,ph:3.3,drift:14},{cx:-20,cz:-300,rx:36,rz:26,y:52,w:.17,ph:5.1,drift:12}],ml=2.7,hl=class{group=new Pe;fly;sit;wings;outer;gulls=[];perchers=[];m=new we;q=new E;q2=new E;e=new De;s=new O;a=new O;b=new O;vel=new O;wrist=new O;hinge=new O;bodyM=new we;tmpM=new we;hide=new we().makeScale(0,0,0);zAxis=new O(0,0,1);lastT=0;lastAct=1;constructor(e){this.group.name=`gulls`;let t=Ln(919);[6,5,4,1,1,1].forEach((e,n)=>{for(let r=0;r<e;r++)this.gulls.push({path:n,ox:e>1?j(t,-9,9):0,oy:e>1?j(t,-2.5,2.5):0,oz:e>1?j(t,-9,9):0,ph:t()*50,scale:j(t,.92,1.1),need:n===2||n>=4?.75:n===3?.6:.3})});let n=e.slice().sort((e,t)=>e[0]-t[0]).slice(0,10);for(let[e,r,i,a]of n)this.perchers.push({p:ll(e,r,i),yaw:a,mode:0,t0:-1e3,out:ll(-1,0,0),from:ll(e,r,i),scale:j(t,.92,1.08)});let r=Wt(F.butterfly,.7,2);this.fly=new ze(dl(!1),r,this.gulls.length+this.perchers.length),this.sit=new ze(dl(!0),r,Math.max(1,this.perchers.length)),this.wings=new ze(fl(!1),r,(this.gulls.length+this.perchers.length)*2),this.outer=new ze(fl(!0),r,(this.gulls.length+this.perchers.length)*2);for(let e of[this.fly,this.sit,this.wings,this.outer])e.frustumCulled=!1,e.instanceMatrix.setUsage(h),this.group.add(e);tl.gulls=this}get voices(){return this.gulls.length+this.perchers.length}where(e,t,n){let r=this.gulls[e],i=this.perchers[e-this.gulls.length],a=this.lastT+t;if(r&&this.lastAct>=r.need)this.flyingAt(r,a,n);else if(r||!i)return 0;else i.mode===0?n.copy(i.p):i.mode===1?this.awayAt(i,a,n):this.returnAt(i,a,n);return r||i.mode!==0?1:2}pathAt(e,t,n){let r=pl[e],i=t*r.w+r.ph,a=Math.sin(t*.021+r.ph)*r.drift,o=Math.cos(t*.017+r.ph*1.3)*r.drift;return n.set(r.cx+a+Math.cos(i)*r.rx,r.y+Math.sin(t*.13+r.ph)*2.5,r.cz+o+Math.sin(i)*r.rz)}flyingAt(e,t,n){this.pathAt(e.path,t,n);let r=t*.11+e.ph;return n.set(n.x+e.ox+Math.sin(r)*2.2,n.y+e.oy+Math.sin(r*1.7)*.8,n.z+e.oz+Math.cos(r*.8)*2.2)}flapness(e,t,n){let r=Math.floor(t/6),i=t-r*6,a=ul(e*31+r)<.55?1.5+ul(e*17+r)*1.1:0,o=Math.min(1,Math.max(0,Math.min(i/.4,(a-i)/.5)));return Math.min(1,o+Math.max(0,n)*.6)}pose(e,t,n,r,i,a,o,s){let c=Math.hypot(n.x,n.z)||1e-4,l=Math.atan2(n.x,n.z),u=-Math.atan2(n.y,c)*.7,d=Math.max(-.7,Math.min(.7,s*2.2));this.e.set(u,l,d,`YXZ`),this.q.setFromEuler(this.e),this.bodyM.compose(t,this.q,this.s.setScalar(o)),this.fly.setMatrixAt(e,this.bodyM);let f=i*ml*Math.PI*2+a*3.1,p=(1-r)*.1+r*Math.sin(f)*.62,m=(1-r)*-.32+r*(Math.sin(f-.7)*.5-.05),h=(1-r)*.38+r*(.12+.12*Math.sin(f+1.2));for(let t=0;t<2;t++){let n=t?1:-1;this.e.set(0,0,n*p,`YXZ`),this.q2.setFromEuler(this.e),this.tmpM.compose(this.hinge.set(n*.04,.04,.02),this.q2,this.s.set(n,1,1)),this.m.multiplyMatrices(this.bodyM,this.tmpM),this.wings.setMatrixAt(e*2+ +(n>0),this.m),this.wrist.set(.33,0,0).applyMatrix4(this.tmpM),this.e.set(0,n*h,n*(p+m),`YXZ`),this.q2.setFromEuler(this.e),this.tmpM.compose(this.wrist,this.q2,this.s.set(n,1,1)),this.m.multiplyMatrices(this.bodyM,this.tmpM),this.outer.setMatrixAt(e*2+ +(n>0),this.m)}}hideBird(e){this.fly.setMatrixAt(e,this.hide);for(let t=0;t<2;t++)this.wings.setMatrixAt(e*2+t,this.hide),this.outer.setMatrixAt(e*2+t,this.hide)}update(e,t,n,r,i,a){this.lastT=e,this.lastAct=a;let o=this.gulls.length;for(let t=0;t<o;t++){let n=this.gulls[t];if(a<n.need){this.hideBird(t);continue}this.flyingAt(n,e,this.a),this.flyingAt(n,e-.25,this.b),this.vel.subVectors(this.a,this.b).multiplyScalar(4);let r=pl[n.path].w*Math.sign(pl[n.path].rx);this.pose(t,this.a,this.vel,this.flapness(t,e,this.vel.y*.3),e,t,n.scale,r)}let s=0;for(let a=0;a<this.perchers.length;a++){let c=this.perchers[a],l=o+a,u=Math.hypot(n-c.p.x,r-c.p.z),d=i.distanceTo(c.p);if(c.mode===0&&t>0&&(u<3.6||d<2.2)?(c.mode=1,c.t0=e,c.out.set(c.p.x-n,0,c.p.z-r),c.out.x-=3,c.out.normalize(),tl.post(1,c.p.x,c.p.y,c.p.z,e,e*ml+(a+40)*3.1/(2*Math.PI),ml)):c.mode===1&&e-c.t0>22&&u>11&&d>6?(this.awayAt(c,e,c.from),c.mode=2,c.t0=e):c.mode===2&&e-c.t0>6&&(c.mode=0),c.mode===0){let t=Math.sin(e*.37+a*2.1)*.5+Math.sin(e*1.3+a)*.15;this.e.set(0,c.yaw+t,0,`YXZ`),this.q.setFromEuler(this.e),this.m.compose(this.a.copy(c.p).setY(c.p.y+.22*c.scale),this.q,this.s.setScalar(c.scale)),this.sit.setMatrixAt(s++,this.m);for(let e=0;e<2;e++){let t=e?1:-1;this.e.set(.05,t*1.45,t*.12,`YXZ`),this.q2.setFromEuler(this.e),this.tmpM.compose(this.b.set(t*.07,.05,.12),this.q2,this.s.set(t*.9,1,.9)),this.bodyM.multiplyMatrices(this.m,this.tmpM),this.wings.setMatrixAt(l*2+ +(t>0),this.bodyM),this.outer.setMatrixAt(l*2+ +(t>0),this.hide)}this.fly.setMatrixAt(l,this.hide);continue}c.mode===1?(this.awayAt(c,e,this.a),this.awayAt(c,e-.2,this.b)):(this.returnAt(c,e,this.a),this.returnAt(c,e-.2,this.b)),this.vel.subVectors(this.a,this.b).multiplyScalar(5);let f=e-c.t0,p=c.mode===1?f<3?1:this.flapness(a+40,e,0):f>4.2?1:.2;this.pose(l,this.a,this.vel,p,e,a+40,c.scale,c.mode===1&&f>4?.6:0)}this.sit.count=s,this.fly.instanceMatrix.needsUpdate=!0,this.sit.instanceMatrix.needsUpdate=!0,this.wings.instanceMatrix.needsUpdate=!0,this.outer.instanceMatrix.needsUpdate=!0}awayAt(e,t,n){let r=Math.max(0,t-e.t0),i=Math.min(1,r/4),a=i*i*(3-2*i),o=e.p.x+e.out.x*30,s=e.p.z+e.out.z*30,c=Math.max(e.p.y,0)+12,l=r*.55,u=o+Math.cos(l)*9,d=s+Math.sin(l)*9,f=e.p.x+e.out.x*14*a,p=e.p.z+e.out.z*14*a,m=e.p.y+9*a,h=Math.min(1,Math.max(0,(r-3)/3)),g=h*h*(3-2*h);return n.set(f+(u-f)*g,m+(c-m)*g,p+(d-p)*g)}returnAt(e,t,n){let r=Math.min(1,Math.max(0,(t-e.t0)/6)),i=r*r*(3-2*r),a=(e.from.x+e.p.x)/2,o=(e.from.z+e.p.z)/2,s=Math.max(e.from.y,e.p.y)+3,c=1-i;return n.set(c*c*e.from.x+2*c*i*a+i*i*e.p.x,c*c*e.from.y+2*c*i*s+i*i*(e.p.y+.22),c*c*e.from.z+2*c*i*o+i*i*e.p.z)}},gl=class{group=new Pe;gulls;butterflies;fish;drift;fireflies;fwd=new O;constructor(e,t){this.group.name=`life`,this.gulls=new hl(e.perches),this.butterflies=new rc(t),this.fish=new cl,this.drift=new cc,this.fireflies=new fc(e),this.group.add(this.gulls.group,this.butterflies.mesh,this.fish.group,this.drift.mesh,this.fireflies.mesh)}update(e,t,n,r){t.getWorldDirection(this.fwd);let i=Math.hypot(this.fwd.x,this.fwd.z)||1,a=this.fwd.x/i,o=this.fwd.z/i;tl.listen(t.position,a,o,n,r,e.t);let s=1-e.night;this.gulls.update(e.t,e.dt,n,r,t.position,e.birds),this.butterflies.update(t.position,s),this.fish.update(e.t,t.position,a,o),this.drift.update(s),this.fireflies.update(e.night,n,r,a,o)}};function _l(e,t,n,r,i,a){return{x:M(t)+Jr(t)+e,z:t,r:n,top:-3+r,sy:i,seed:a}}function vl(){let e=[_l(-13,21,2.1,.7,.55,1),_l(-15.5,17.5,1.2,.35,.6,2),_l(-8,31,1.4,.05,.5,3),_l(-21,9,1.6,-.35,.5,4),_l(-5,2,.9,-.25,.5,5),_l(-10,182,2.6,1,.6,6),_l(-14,189,1.8,.4,.55,7),_l(-6,196,1.5,.55,.6,8),_l(-19,201,2.2,.2,.5,9),_l(-24,176,1.7,-.5,.5,10),_l(-4,207,1.1,.35,.6,11),_l(-12,-186,2,.8,.6,12),_l(-17,-193,1.4,.25,.55,13),_l(-8,-199,1.2,.45,.6,14),_l(-23,-178,1.9,-.45,.5,15)],t=Ln(77);for(let n=0;n<26;n++){let r=-170+t()*340,i=-6-t()*26;e.some(e=>Math.hypot(e.z-r,M(r)+Jr(r)+i-e.x)<6)||e.push(_l(i,r,.6+t()*1.3,-.5-t()*.9-(-i-6)*.03,.45,20+n))}return e}var yl=vl();function bl(e,t){let n=-1/0,r=0;for(let i of yl){let a=e-i.x,o=t-i.z;if(Math.abs(a)>i.r+3||Math.abs(o)>i.r+3)continue;let s=Math.hypot(a,o)/i.r;if(s<1){let e=i.top-i.r*i.sy;n=Math.max(n,e+i.r*i.sy*Math.sqrt(1-s*s)),r=1}else i.top>-3.4&&(r=Math.max(r,.95*(1-(s-1)*i.r/2.5)))}return{y:n,cover:Math.max(0,r)}}function xl(e,t){let n=-1/0;for(let r of yl){let i=e-r.x,a=t-r.z;if(Math.abs(i)>r.r||Math.abs(a)>r.r)continue;let o=(i*i+a*a)/(r.r*r.r);o<1&&(n=Math.max(n,r.top-r.r*r.sy*(1-Math.sqrt(1-o))))}return n}function Sl(){let e=yl.filter(e=>e.top>-3.4).sort((e,t)=>t.top-e.top).slice(0,16).map(e=>{let t=(-3-(e.top-e.r*e.sy))/(e.r*e.sy),n=e.top>-3?e.r*Math.sqrt(Math.max(.05,1-t*t)):e.r*.45;return new Ce(e.x,e.z,n*(.9+.1*Math.sin(e.seed)),e.seed)});for(;e.length<16;)e.push(new Ce(1e5,1e5,0,0));return e}var Cl=new T(`#8e877c`),wl=new T(`#a99f89`),Tl=new T(`#9a8670`),El=new T(`#6c7282`),Dl=new T(`#6b665f`),Ol=new T(`#3d3f39`),kl=new T(`#e2dccb`),Al=new T(`#5a5c2c`),jl=new T(`#3f4a2c`),Ml=new T(`#c4b45e`);function Nl(e){let t=Ln(e.seed*7919+13),n=e.r*.78,r=[{x:e.x,z:e.z,rad:n,top:e.top,sy:e.sy,seed:e.seed*1.37}],i=e.r>1.3?3:2,a=t()*Math.PI*2;for(let o=0;o<i;o++){a+=1.4+t()*1.8;let i=e.r*(.3+t()*.16),s=n*.78+i*.55;r.push({x:e.x+Math.cos(a)*s,z:e.z+Math.sin(a)*s,rad:i,top:e.top-e.r*e.sy*(.35+t()*.45),sy:.55+t()*.2,seed:e.seed*3.1+o*11.7})}return r}function Pl(){let e=[],t=new T,n=e=>Math.min(1,Math.max(0,e)),r=new O;for(let i of yl)if(!(i.top<-4.6))for(let a of Nl(i)){if(a.top<-4.2)continue;let i=Ln(Math.floor(a.seed*1e3)+7),o=a.seed,s=Cr(1,a.rad>.9?3:2,.1,o),c=a.top-a.rad*a.sy,l=Math.min($r(a.x,a.z),$r(a.x+a.rad,a.z),$r(a.x-a.rad,a.z),$r(a.x,a.z+a.rad),$r(a.x,a.z-a.rad)),u=Math.max(1.2,(c-(l-.35))/(a.rad*a.sy)),d=[0,1].map(()=>{let e=i()*Math.PI*2,t=.2+i()*.7;return[new O(Math.cos(e)*Math.cos(t),Math.sin(t),Math.sin(e)*Math.cos(t)),.62+i()*.18]}),p=s.attributes.position;for(let e=0;e<p.count;e++){r.set(p.getX(e),p.getY(e),p.getZ(e));let t=Math.sin(r.x*2.2+o)*Math.sin(r.y*2.8+o*1.3)*Math.sin(r.z*2.4+o*.7),n=Math.sin(r.x*5.3-o)*Math.sin(r.y*4.6+o*.4)*Math.sin(r.z*5.9+o*1.9);r.multiplyScalar(1+.22*t+.06*n);for(let[e,t]of d){let n=r.dot(e)-t;n>0&&r.addScaledVector(e,-n*.75)}let i=r.y>.6?.6+(r.y-.6)*.5:r.y;p.setXYZ(e,r.x,i<0?i*u:i,r.z)}s=I(s,null,P.stone),L(s,a.x,c,a.z,(i()-.5)*.3,i()*6.28,(i()-.5)*.3,a.rad*(.88+i()*.17),a.rad*a.sy,a.rad*(.75+i()*.2)),s.computeVertexNormals();let m=s.attributes.position,h=s.attributes.normal,g=new Float32Array(m.count*3);for(let e=0;e<m.count;e++){let r=m.getX(e),i=m.getY(e),a=m.getZ(e),s=h.getY(e),c=.07*Math.sin(r*1.7+a*1.3+o)+.04*Math.sin(r*4.3-a*3.1),l=i- -3+c,u=.5+.5*Math.sin(r*3.1+o)*Math.sin(a*2.7-o)*Math.sin(i*3.7+1.3),d=.5+.5*Math.sin(r*7.3-o)*Math.sin(a*6.1+o*.5);t.copy(Cl).lerp(Tl,.25+.4*u),t.lerp(wl,n((s-.45)*1.8)*.6),t.lerp(El,n(-s*1.4)*.6),t.lerp(Dl,.2+.4*(1-d)*(s<.3?1:.5)),l>.45&&s>.2&&t.lerp(Ml,n((d-.72)*4)*.45);let f=.5+.5*Math.sin(r*2.3+a*1.9+o*2);t.lerp(kl,n(1-Math.abs(l-.34)/.07)*(.45+.45*f)),t.lerp(Ol,n((.28-l)/.12)*.85),t.lerp(u>.5?Al:jl,n(1-Math.abs(l-.06)/.12)*(.55+.4*d)),g[e*3]=t.r,g[e*3+1]=t.g,g[e*3+2]=t.b}s.setAttribute(`color`,new f(g,3)),e.push(s)}let i=new D(Sr(e),Wt(F.berm,.8));return An(i,1,2),i}var Fl={x0:-520,z0:-480,size:960},Il=512,G=256,Ll={uDepthTex:{value:null},uDepthXf:{value:new O(Fl.x0,Fl.z0,1/Fl.size)}},Rl=`
uniform sampler2D uDepthTex;
uniform vec3 uDepthXf;
/** Seabed height (world y) under xz; deep outside the baked area. */
float seabedY(vec2 xz){
  vec2 uv = (xz - uDepthXf.xy) * uDepthXf.z;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return -40.0;
  return textureLod(uDepthTex, uv, 0.0).r;
}
`;function zl(e,t){return Math.max(-40,Math.min(60,Math.max($r(e,t),bl(e,t).y)))}var Bl=class{idx;key;n=0;constructor(e){this.idx=new Int32Array(e),this.key=new Float64Array(e)}push(e,t){let n=this.n++;for(;n>0;){let e=n-1>>1;if(this.key[e]<=t)break;this.idx[n]=this.idx[e],this.key[n]=this.key[e],n=e}this.idx[n]=e,this.key[n]=t}pop(){let e=this.idx[0],t=this.idx[--this.n],n=this.key[this.n],r=0;for(;;){let e=2*r+1;if(e>=this.n||(e+1<this.n&&this.key[e+1]<this.key[e]&&e++,this.key[e]>=n))break;this.idx[r]=this.idx[e],this.key[r]=this.key[e],r=e}return this.idx[r]=t,this.key[r]=n,e}get topKey(){return this.key[0]}},Vl=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1],[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]];function Hl(e,t,n){let r=Ul(e,t),i=Ul(e,t,n);for(let t=0;t<i.length;t++){let n=Math.min(Math.max((e[t]-3)/17,0),1);i[t]=r[t]+(i[t]-r[t])*n*n*(3-2*n)}return i}function Ul(e,t,n=0){let r=n>0,i=2*Math.PI/(wc.cDeep*n),{x0:a,z0:o,size:s}=Fl,c=s/G,l=new Float32Array(G*G);for(let t=0;t<G*G;t++){let n=e[t],a=r?wc.cDeep*Math.tanh(i*n):wc.cDeep;l[t]=n<.12?0:1/Math.min(Math.max(Math.sqrt(9.81*n),3.6),a)}let u=new Float64Array(G*G).fill(1/0),d=new Uint8Array(G*G),f=new Bl(G*G*8);for(let n=0;n<G;n++)for(let i=0;i<G;i++){let s=n*G+i;if(e[s]<16||r&&i>0&&n>0&&i<255&&n<255)continue;let l=a+(i+.5)*c,d=o+(n+.5)*c;u[s]=(l*t[0]+d*t[1])/wc.cDeep,f.push(s,u[s])}for(;f.n>0;){let e=f.topKey,t=f.pop();if(d[t]||e>u[t])continue;d[t]=1;let n=t%G,r=t/G|0;for(let[e,i]of Vl){let a=n+e,o=r+i;if(a<0||o<0||a>=G||o>=G)continue;let s=o*G+a;if(d[s]||l[s]===0)continue;let p=u[t]+Math.hypot(e,i)*c*.5*(l[t]+l[s]);p<u[s]&&(u[s]=p,f.push(s,p))}}let p=new Float32Array(G*G).fill(NaN),m=[];for(let e=0;e<G;e++)for(let n=0;n<G;n++){let r=e*G+n;if(!Number.isFinite(u[r]))continue;let i=a+(n+.5)*c,s=o+(e+.5)*c;p[r]=u[r]-(i*t[0]+s*t[1])/wc.cDeep,m.push(r)}for(let e=0;e<m.length;e++){let t=m[e],n=t%G,r=t/G|0;for(let e=0;e<4;e++){let[i,a]=Vl[e],o=n+i,s=r+a;if(o<0||s<0||o>=G||s>=G)continue;let c=s*G+o;Number.isNaN(p[c])&&(p[c]=p[t],m.push(c))}}for(let e=0;e<p.length;e++)Number.isNaN(p[e])&&(p[e]=0);let h=new Float32Array(p.length);for(let e=0;e<2;e++){for(let e=0;e<G;e++)for(let t=0;t<G;t++){let n=0,r=0;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=t+a,s=e+i;o<0||s<0||o>=G||s>=G||(n+=p[s*G+o],r++)}h[e*G+t]=n/r}p.set(h)}return p}function Wl(e,t,n){let r=Math.min(254.999,Math.max(0,t*G-.5)),i=Math.min(254.999,Math.max(0,n*G-.5)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=e[o*G+a],u=e[o*G+a+1],d=e[(o+1)*G+a],f=e[(o+1)*G+a+1];return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}async function Gl(e=async()=>{}){let{x0:t,z0:n,size:r}=Fl,i=r/G,a=new Float32Array(G*G);for(let e=0;e<G;e++)for(let r=0;r<G;r++)a[e*G+r]=-3-zl(t+(r+.5)*i,n+(e+.5)*i);await e();let o=Hl(a,wc.dir[0],wc.period[0]);await e();let s=Hl(a,wc.dir[1],wc.period[1]);await e();let c=new Float32Array(Il*Il*4),l=new Uint16Array(Il*Il*4);for(let i=0;i<Il;i++){i%64==63&&await e();let a=(i+.5)/Il,u=n+a*r;for(let e=0;e<Il;e++){let n=(e+.5)/Il,d=t+n*r,f=bl(d,u),p=(i*Il+e)*4;c[p]=zl(d,u),c[p+1]=Wl(o,n,a),c[p+2]=Wl(s,n,a),c[p+3]=f.cover;for(let e=0;e<4;e++)l[p+e]=ke.toHalfFloat(c[p+e])}}let u=new be(l,Il,Il,d,ue);return u.magFilter=oe,u.minFilter=oe,u.wrapS=u.wrapT=ce,u.needsUpdate=!0,Ll.uDepthTex.value=u,Vc((e,i,a)=>{let o=(e-t)/r,s=(i-n)/r;if(o<0||s<0||o>1||s>1)return a[0]=-40,a[1]=a[2]=a[3]=0,a;let l=Math.min(510.999,Math.max(0,o*Il-.5)),u=Math.min(510.999,Math.max(0,s*Il-.5)),d=Math.floor(l),f=Math.floor(u),p=l-d,m=u-f;for(let e=0;e<4;e++){let t=c[(f*Il+d)*4+e],n=c[(f*Il+d+1)*4+e],r=c[((f+1)*Il+d)*4+e],i=c[((f+1)*Il+d+1)*4+e];a[e]=t+(n-t)*p+(r-t)*m+(t-n-r+i)*p*m}return a}),u}var Kl=[[-112,44,0],[-138,18,1],[-70,-150,2],[-48,-205,0],[-150,-70,1],[-100,112,2]],ql=Kl.map(([e,t])=>[e,t]),Jl={value:Array.from({length:6},()=>new Ce(1e5,1e5,0,0))},Yl=class{group=new Pe;items=[];n=new O;q=new E;qy=new E;up=new O(0,1,0);constructor(){let e=Wt(F.pole,1),t=[[`#c8423a`,`#e8e2d4`],[`#e2b23a`,`#3a3a3e`],[`#ece6da`,`#c8423a`]];Kl.forEach(([n,r,i],a)=>{let[o,s]=t[i],c=Sr([L(z(.62,.55,.7,o,P.metal,14),0,.05,0),L(z(.66,.66,.12,s,P.metal,14),0,.42,0),L(z(.12,.5,.75,o,P.metal,12),0,.85,0),L(z(.05,.05,.9,`#3a3a3e`,P.metal,6),0,1.6,0),L(z(.012,.21,.36,s,P.metal,10),0,2.2,0)]),l=new D(c,e);An(l,1,2),this.group.add(l),this.items.push({m:l,x:n,z:r,ph:a*1.7,y:0}),a<6&&Jl.value[a].set(n,r,.62,0)})}update(e){this.items.forEach((t,n)=>{let r=Xc(t.x,t.z,e)-.18+.04*Math.sin(e*1.3+t.ph),i=(Xc(t.x,t.z,e+.1)-Xc(t.x,t.z,e-.1))*5;t.y=r,Zc(t.x,t.z,e,this.n),this.n.x*=2.2,this.n.z*=2.2,this.n.x+=.05*Math.sin(e*.9+t.ph),this.n.normalize(),this.q.setFromUnitVectors(this.up,this.n),this.qy.setFromAxisAngle(this.up,t.ph+.2*Math.sin(e*.3+t.ph)),t.m.quaternion.multiplyQuaternions(this.q,this.qy),t.m.position.set(t.x,r,t.z),n<6&&(Jl.value[n].w=Math.max(-1,Math.min(1,i)))})}},Xl=.4,Zl=.16,Ql={uWake:{value:Array.from({length:32},()=>new Ce)},uWakeE:{value:Array.from({length:32},()=>new Ce)},uWakeInfo:{value:new Ce},uWakeBox:{value:new Ce(1e5,1e5,-1e5,-1e5)},uBoat:{value:new Ce(1e5,1e5,0,0)},uBoatB:{value:new Ce(1.8,.74,0,0)}};function $l(e,t,n){let r=Math.min(e.length,32),i=1e9,a=1e9,o=-1e9,s=-1e9;for(let t=0;t<r;t++){let n=e[t];Ql.uWake.value[t].set(n.x,n.z,n.odo,n.age),Ql.uWakeE.value[t].set(n.speed,n.churn,Math.sin(n.yaw),Math.cos(n.yaw)),i=Math.min(i,n.x),a=Math.min(a,n.z),o=Math.max(o,n.x),s=Math.max(s,n.z)}let c=r?Math.min(72,.38*(t.odo-e[r-1].odo)+6):0;Ql.uWakeBox.value.set(i-c,a-c,o+c,s+c);let l=Math.max(Math.abs(t.speed),1.6);Ql.uWakeInfo.value.set(r,t.odo,Math.abs(t.speed),9.81/(l*l*Zl)),Ql.uBoat.value.set(t.x,t.z,t.yaw,t.speed),Ql.uBoatB.value.set(n.halfLen,n.halfBeam,t.throttle,1)}var eu=(31*Xl).toFixed(2),tu=k.softWake,nu=k.seaLite,ru=`
#define WAKE_N 32
uniform vec4 uWake[WAKE_N];
uniform vec4 uWakeE[WAKE_N];
uniform vec4 uWakeInfo;
uniform vec4 uWakeBox;
uniform vec4 uBoat;
uniform vec4 uBoatB;

struct WakeP { float x; float y; float age; float spd; float churn; float odo; vec2 T; };

/** Nearest point on the trail (false outside its box). */
bool wakeFind(vec2 q, out WakeP w){
  w.x = 0.0; w.y = 0.0; w.age = 1e3; w.spd = 0.0; w.churn = 0.0; w.odo = 0.0; w.T = vec2(0.0, 1.0);
  if (q.x < uWakeBox.x || q.y < uWakeBox.y || q.x > uWakeBox.z || q.y > uWakeBox.w) return false;
  int n = int(uWakeInfo.x);
  // Coarse pass over every fourth point, then the segments around the nearest one.
  float cb = 1e12; int ci = 0;
  for (int i = 0; i < WAKE_N; i += 4) {
    if (i >= n) break;
    vec2 e = q - uWake[i].xy;
    float d2 = dot(e, e);
    if (d2 < cb) { cb = d2; ci = i; }
  }
  int i0 = max(ci - 5, 0), i1 = min(ci + 5, n - 1);
  float best = 1e12; int bi = 0; float bu = 0.0;
  for (int k = 0; k < 10; k++) {
    int i = i0 + k;
    if (i >= i1) break;
    vec2 a = uWake[i].xy, ab = uWake[i + 1].xy - a;
    float u = clamp(dot(q - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
    vec2 d = q - a - ab * u;
    float d2 = dot(d, d);
    if (d2 < best) { best = d2; bi = i; bu = u; }
  }
  vec4 A = uWake[bi], B = uWake[bi + 1];
  vec2 ab = B.xy - A.xy;
  // The heading interpolated along the segment (pointing aft): continuous across the joints, so
  // offsets and distances measured with it never step where one segment hands over to the next.
  vec2 Ts = mix(uWakeE[bi].zw, uWakeE[bi + 1].zw, bu);
  float lt = length(Ts);
  w.T = lt > 1e-3 ? Ts / lt : vec2(sin(uBoat.z), cos(uBoat.z));
  vec2 d = q - A.xy - ab * bu;
  w.y = d.x * w.T.y - d.y * w.T.x;
  w.odo = mix(A.z, B.z, bu);
  w.x = uWakeInfo.y - w.odo + dot(d, w.T);
  w.age = mix(A.w, B.w, bu);
  w.spd = mix(uWakeE[bi].x, uWakeE[bi + 1].x, bu);
  w.churn = mix(uWakeE[bi].y, uWakeE[bi + 1].y, bu);
  return true;
}

/**
 * Kelvin wake height (m) and slope at trail coords; pxm = metres per pixel (shorter waves fade).
 * info = (transverse phase, diverging phase, transverse share, diverging share).
 */
float wakeKelvin(WakeP w, float pxm, out vec2 grad, out vec4 info){
  grad = vec2(0.0);
  info = vec4(0.0);
  float x = w.x;
  float ay = abs(w.y);
  if (x <= 0.05 || ay > 0.6 * x) return 0.0;
  float S = smoothstep(0.8, 4.5, w.spd) * mix(1.0, 0.7, smoothstep(5.5, 8.5, w.spd));
  float H = 0.12 * S * inversesqrt(1.0 + x / 7.0) * exp(-w.age / 16.0) * (1.0 - smoothstep(${eu} * 0.7, ${eu}, w.age)) * smoothstep(0.3, 3.5, x);
  if (H < 1e-4) return 0.0;
  float k0 = uWakeInfo.w;
  float r = ay / x, r2 = r * r;
  // Stationary-phase crest families: sin^2 of the wave angle on the transverse and diverging branch.
  float D = sqrt(max(1.0 - 8.0 * r2, 0.0));
  float den = 2.0 * (1.0 + r2);
  float uT = (1.0 - 2.0 * r2 - D) / den;
  float uD = (1.0 - 2.0 * r2 + D) / den;
  float cT = sqrt(1.0 - uT), cD = sqrt(max(1.0 - uD, 0.02));
  float phT = k0 * x / (cT * (1.0 + uT));
  float phD = k0 * x / (cD * (1.0 + uD));
  // Energy piles up along the cusp lines (the arms of the V) and dies away outside them.
  float cusp = 1.0 + 1.1 * (1.0 - smoothstep(0.0, 0.45, D));
  float outV = exp(-max(r - 0.3536, 0.0) * 28.0);
  float tN = (1.0 - smoothstep(0.28, 0.37, r)) * mix(1.0, 0.4, smoothstep(4.0, 8.0, uWakeInfo.z)) * cusp;
  // Diverging crests only as short broken feathers near the arms: carried inward to the track they
  // would be long straight lines fanning from the bow across the calm water.
  float dN = smoothstep(0.17, 0.3, r) * cusp * outV * 1.15 * (0.35 + 0.65 * smoothstep(0.35, 0.65, vnoise(vec2(w.odo * 0.35, ay * 1.3))));
  float lT = 6.2831853 * cT * cT / k0, lD = 6.2831853 * cD * cD / k0;
  tN *= smoothstep(3.0 * pxm, 6.0 * pxm, lT);
  dN *= smoothstep(3.0 * pxm, 6.0 * pxm, lD);
  float aT = H * tN, aD = H * dN;
  vec2 No = vec2(w.T.y, -w.T.x) * sign(w.y);
  float kT = k0 / (cT * cT), kD = k0 / (cD * cD);
  grad = -aT * sin(phT) * kT * (cT * w.T + sqrt(uT) * No) - aD * sin(phD) * kD * (cD * w.T + sqrt(uD) * No);
  float gl = length(grad);
  if (gl > 0.4) grad *= 0.4 / gl;
  info = vec4(phT, phD, tN, dN);
  return aT * cos(phT) + aD * cos(phD);
}

/** Mesh displacement from the wake (vertex shader). */
float hullDist(vec2 q, out float tt, out float f, out float s);
float wakeHeight(vec2 q, float pxm){
  WakeP w;
  if (!wakeFind(q, w)) return 0.0;
  vec2 g; vec4 inf;
  // Calm right against the hull, so the waterline stays on the planking.
  float tt, f, s;
  float near = smoothstep(0.2, 2.2, hullDist(q, tt, f, s));
  return wakeKelvin(w, pxm, g, inf) * near;
}

/**
 * Waterline footprint of the hull in its own frame: f forward of amidships, s to starboard.
 * Returns the distance (m) outside the hull's waterline (negative inside), tt = 0 transom … 1 bow.
 */
float hullDist(vec2 q, out float tt, out float f, out float s){
  vec2 rel = q - uBoat.xy;
  float cy = cos(uBoat.z), sy = sin(uBoat.z);
  f = dot(rel, vec2(-sy, -cy));
  s = dot(rel, vec2(cy, -sy));
  float L = 2.0 * uBoatB.x;
  tt = (f + uBoatB.x * 1.1) / L;
  float bw = uBoatB.y * (1.0 - pow(max(tt - 0.35, 0.0) / 0.65, 1.7)) * (0.86 + 0.14 * smoothstep(0.0, 0.3, tt));
  return max(abs(s) - max(bw, 0.0), max(-tt, tt - 1.0) * L);
}
`,iu=`
struct Wake { float h; vec2 grad; float foam; float slick; float aer; float contact; float crest; float near; float brk; };

/**
 * Streamwise wake lace at density dens: p = (across, along) the track in metres. Cells drawn out
 * along the flow and of mixed sizes, joined by long thin threads; as the density falls the cells
 * open, merge and leave only threads and scraps. Far off it melts into its average coverage.
 */
float wakeLace(vec2 p, float dens, float seed, float px, float threads, float holes){
  if (dens < 0.02) return 0.0;
  float cov = pow(clamp(dens, 0.0, 1.0), 1.3) * 0.8;
  float far = smoothstep(0.05, 0.16, px);
  if (far > 0.99) return cov;
  vec2 q = p + seed * vec2(7.3, 19.1);
  // Warped mostly sideways and slowly along the track, so the threads meander.
  vec2 wq = vec2(q.x * 1.6, q.y * 0.35);
  q.x += (vnoise(wq + 3.1) - 0.5) * 0.4 + (vnoise(wq * 2.3 + 8.7) - 0.5) * 0.15;
  q.y += (vnoise(wq * 1.3 + 5.2) - 0.5) * 1.0;
  // Cells ~0.15-0.4 m across and 0.4-1 m along, three octaves of mixed sizes.
  float fine = 1.0 - smoothstep(0.012, 0.035, px);
  float c = vnoise(vec2(q.x * 3.8, q.y * 1.15)) * 0.5
          + vnoise(vec2(q.x * 8.0, q.y * 2.5) + 4.0) * 0.32
          ${nu?`+ 0.09; if (fine > 0.0) c += (vnoise(vec2(q.x * 16.0, q.y * 5.0) + 9.0) - 0.5) * 0.18 * fine;`:`+ (vnoise(vec2(q.x * 16.0, q.y * 5.0) + 9.0) - 0.5) * 0.18 * fine + 0.09;`}
  // Threads: ridges of a streamwise noise, thin filaments joining the cells.
  // Broken into short meandering pieces, so none runs on straight across many cells.
  float r = (1.0 - abs(vnoise(vec2(q.x * 6.0, q.y * 2.1) + 2.0) * 2.0 - 1.0)) * smoothstep(0.3, 0.55, vnoise(vec2(q.x * 2.2, q.y * 0.9) + 13.0));
  float d = clamp(dens, 0.0, 1.0);
  // Holes stay open even in the densest boil. Up close the edges are soft and torn and bubble
  // holes open inside the thicker clumps: a solid flat-edged blob reads as a paper cut-out.
  float hn = vnoise(vec2(q.x * 9.0, q.y * 3.2) + seed * 3.1 + 17.0);
  float th = mix(0.76, 0.32, d) + 0.09 * (hn - 0.5) * fine;
  float aa = 0.012 + px * ${tu?`10.0`:`5.0`};
  float aaP = aa + 0.05 * (1.0 - smoothstep(0.004, 0.02, px));
  float patchM = smoothstep(th - aaP, th + aaP, c);
  patchM *= 1.0 - 0.85 * holes * smoothstep(0.6, 0.72, hn) * smoothstep(th, th + 0.22, c) * fine;
  float tw = mix(0.94, 0.82, d);
  float thread = smoothstep(tw - aa * 3.0, tw + aa * 3.0, r) * smoothstep(th - 0.25, th - 0.05, c) * (1.0 - smoothstep(0.012, 0.03, px)) * threads;
  // Thin lace fades rather than shrinking to a few solid flecks (flat white scraps).
  return mix(max(patchM, thread * 0.9) * mix(0.25, 1.0, smoothstep(0.04, 0.45, d)), cov, far);
}

Wake wakeShade(vec2 q, float px, float pxm){
  Wake o;
  o.h = 0.0; o.grad = vec2(0.0); o.foam = 0.0; o.slick = 0.0; o.aer = 0.0; o.contact = 0.0; o.crest = 0.0; o.near = 0.0; o.brk = 0.0;
  if (uBoatB.w < 0.5) return o;
  WakeP w;
  // Beyond the widest part of the pattern (the aerated band and the V's outer edge) nothing shows.
  if (wakeFind(q, w) && w.x > -3.0 && abs(w.y) < 0.62 * max(w.x, 0.0) + 4.0) {
    vec4 inf;
    o.h = wakeKelvin(w, pxm, o.grad, inf);
    float x = w.x, ay = abs(w.y), sd = sign(w.y);
    float S = smoothstep(0.8, 4.5, w.spd);
    // Softly to nothing at the box the trail is searched in and at the outer edge of the V, so no
    // feature is ever cut off by the search range.
    float bE = min(min(q.x - uWakeBox.x, uWakeBox.z - q.x), min(q.y - uWakeBox.y, uWakeBox.w - q.y));
    float edgeK = smoothstep(0.0, 12.0, bE) * (1.0 - smoothstep(0.62 * max(x, 0.0) + 1.0, 0.62 * max(x, 0.0) + 4.0, ay));
    float fade = (1.0 - smoothstep(${eu} * 0.45, ${eu}, w.age)) * edgeK;
    o.h *= edgeK;
    o.grad *= edgeK;
    // Far off, anything narrower than about a pixel and a half would break into dots: it is
    // widened to that and thinned to keep the same weight, so the V still reads as lines.
    float pxW = 2.4 * pxm;
    // The lace resolves by the longer axis of the pixel's footprint, so at a grazing angle a
    // foreshortened trail turns into solid painted line instead of a row of holes.
    float pxL = max(px, pxm * 0.9);
    // Widening keeps a feature's weight where the pixel is blurred both ways; where it is only
    // stretched (low across the water) the widened band is still a thin line on screen and keeps
    // its full strength.
    float keep = smoothstep(1.5, 4.0, pxm / max(px, 1e-4));
    float xT = 2.06 * uBoatB.x;

    // The arms: they leave the stem, hug the hull's flare, then run out along the cusp lines,
    // widening and breaking up with distance and age.
    // The bow wave stands out from the stem past the gunwale's flare, so seen from astern the arm
    // runs the whole length of her side instead of appearing at the quarters.
    float hb = uBoatB.y * 1.15 * sqrt(clamp(x / 1.4, 0.0, 1.0)) + 0.1 * smoothstep(0.0, 0.6, x);
    float wob = (0.06 + 0.025 * x) * (vnoise(vec2(w.odo * 0.09, sd * 5.0)) - 0.5) * smoothstep(0.5, 3.0, x);
    float yA = max(0.34 * x + 0.03, hb + 0.05) + wob;
    float wA = 0.1 + 0.045 * x + 0.05 * w.age;
    float wE = max(wA, pxW);
    float da = (ay - yA) / wE;
    // A crisp outer edge and a long ragged tail inward where the broken crest spills back. The
    // edge itself wanders in and out along the arm, so it never draws a ruled line.
    float daR = da + (vnoise(vec2(w.odo * 0.45, sd * 4.0)) - 0.5) * 1.4 + (vnoise(vec2(w.odo * 1.7, ay * 0.8)) - 0.5) * 0.7;
    float prof = daR > 0.0 ? exp(-daR * daR * ${tu?`1.4`:`3.0`}) : exp(-daR * daR * 0.8);
    float amp = S * exp(-x / 34.0) * exp(-w.age / 9.0) * smoothstep(-0.1, 0.5, x) * fade;
    // Feathers: the diverging crests cross the arm as short chevrons; once they are only a few
    // pixels apart they average out into an even band.
    float lamD = 4.19 / max(uWakeInfo.w, 0.05);
    float fe = smoothstep(-0.25, 0.75, cos(inf.y + 1.4 * (vnoise(vec2(w.odo * 0.22, ay * 0.6)) - 0.5)));
    fe = mix(fe, 0.6, 1.0 - smoothstep(4.0, 9.0, lamD / pxm));
    // Where the bow wave climbs into the arm, it is a dense crest of white.
    float feed = 1.0 + 0.5 * exp(-x / 2.2);
    float dens = amp * prof * feed * mix(sqrt(wA / wE), 1.0, keep) * mix(0.5, 1.0, fe) * (1.0 + ${tu?`0.7`:`1.8`} * smoothstep(0.05, 0.4, pxL));
    // Its outer edge breaks harder than its core.
    dens *= mix(1.0, 0.7 + 0.3 * vnoise(vec2(w.odo * 0.6, ay * 3.0) + sd * 3.0), smoothstep(0.0, 1.2, da));
    // White belongs to the inner arms by the boat: further out the arm is clear water carrying
    // its crest line, with only scattered patches. Far off the thinning is left to the lace's
    // own averaging, so the distant V keeps its weight.
    float gapA = smoothstep(0.25, 0.6, vnoise(vec2(w.odo * 0.3, sd * 11.0 + ay * 0.15)));
    float gapB = smoothstep(0.35, 0.65, vnoise(vec2(w.odo * 1.1 + sd * 5.0, ay * 0.7)));
    float latF = mix(1.0, (0.05 + 0.45 * gapA) * gapB, smoothstep(0.85, 2.2, ay)) * mix(1.0, gapA, 0.5 * smoothstep(1.5, 4.0, x))
               * mix(1.0, 0.3 + 0.7 * gapB, smoothstep(0.0, 1.0, daR));
    dens *= mix(latF, 1.0, smoothstep(0.25, 0.8, pxL));
    float arm = wakeLace(vec2(w.y, w.odo), clamp(dens * 0.85, 0.0, 1.0), 2.0 + sd, pxL, 1.0, 1.0);

    // Transverse crests curving across between the arms, from just aft of the transom: painted
    // tone (lighter crests, darker troughs) and broken white along the first one or two.
    float r = ay / max(x, 0.05);
    float inV = 1.0 - smoothstep(yA - wE, yA, ay);
    float tVis = (1.0 - smoothstep(0.24, 0.36, r)) * S * exp(-max(x - xT, 0.0) / 26.0) * exp(-w.age / 12.0)
               * smoothstep(xT - 1.0, xT + 2.0, x) * fade;
    float lamT = 6.2831853 / max(uWakeInfo.w, 0.05);
    float tRes = smoothstep(3.0, 7.0, lamT / pxm);
    float cTr = cos(inf.x);
    float tTone = (smoothstep(0.35, 0.9, cTr) - 0.7 * smoothstep(-0.2, -0.85, cTr)) * tVis * tRes;
    float tC = smoothstep(0.6, 0.95, cTr) * tVis * tRes * exp(-max(x - xT, 0.0) / (1.3 * lamT)) * inV;
    float trans = wakeLace(vec2(w.y + 9.0, w.odo * 1.6), clamp(tC * 0.38, 0.0, 1.0), 7.0, pxL, 0.0, 1.0);

    // The propeller: a boil about the beam's width right behind the transom for a boat length or
    // two, narrowing and breaking into patches and scraps by ~12 m, a paler aerated band that
    // outlives it a little, and a smooth calm slick beyond with no white at all.
    float xs = x - xT;
    float behind = smoothstep(-0.5, 0.4, xs);
    float wP = (0.42 + 0.14 * smoothstep(0.0, 2.5, xs)) * (1.0 - 0.45 * smoothstep(3.0, 14.0, xs));
    float wPe = max(wP, pxW);
    float lat = ay / wPe;
    float stage = exp(-max(xs - 1.0, 0.0) / 2.6) * exp(-w.age / 6.0);
    float boil = w.churn * behind * exp(-lat * lat * 1.6) * stage * mix(sqrt(wP / wPe), 1.0, keep) * (1.0 + ${tu?`0.25`:`0.8`} * smoothstep(0.05, 0.4, pxL));
    boil *= (0.6 + 0.6 * vnoise(vec2(w.odo * 0.3, w.y * 1.4))) * (1.0 + 0.9 * exp(-max(xs, 0.0) / 1.5));
    // Capped short of solid so holes of dark water stay open, densest only in the prop's own wash.
    // One churned mass: no bubble holes or thread loops (on lone clumps both draw rings), cells
    // drawn out along the track so the gaps between them are irregular streaks of dark water.
    float boilF = wakeLace(vec2(w.y * 1.2, w.odo * 0.5) + vec2(0.0, w.age * 0.3), clamp(boil * 0.8, 0.0, mix(${tu?`0.5, 0.7`:`0.78, 0.94`}, exp(-max(xs, 0.0) / 1.5))), 5.0, pxL, ${tu?`1.0, 1.0`:`0.0, 0.0`});
    // Churned patches with dark water between, drifting as the water ages; whole in the prop wash,
    // and its mean where the pixel is too coarse to draw them.
    float chM = smoothstep(0.32, 0.62, vnoise(vec2(w.y * 2.4, w.odo * 0.9) + w.age * 0.7));
    chM = mix(mix(chM, 1.0, 0.6 * exp(-max(xs, 0.0) / 1.2)), 0.55, smoothstep(0.08, 0.3, pxL));
    float wA2 = wPe * 1.5 + 0.25;
    // The aerated band and the slick have soft edges that wander in and out along the track,
    // never a ruled boundary, and the slick is patchy: calm lanes with chop creeping back in.
    float edgeN = vnoise(vec2(w.odo * 0.22, sd * 3.0)) - 0.5, edgeF = vnoise(vec2(w.odo * 0.9, w.y * 0.6 + 4.0)) - 0.5;
    float ayA = max(ay + edgeN * 0.5 * wA2 + edgeF * 0.25 * wA2, 0.0);
    // Patchy, so the band astern is broken pale water and never one flat wedge.
    o.aer = w.churn * behind * exp(-max(xs, 0.0) / 6.0) * mix(0.35, 1.0, chM) * exp(-ayA * ayA / (wA2 * wA2)) * (0.45 + 0.7 * smoothstep(0.25, 0.7, vnoise(vec2(w.y * 0.8, w.odo * 0.5)))) * fade;
    float wS = max((0.75 + 0.05 * max(xs, 0.0)) * (0.75 + 0.5 * vnoise(vec2(w.odo * 0.12, sd * 7.0))), pxW);
    float ayS = max(ay + (edgeN * 0.7 + edgeF * 0.35) * wS, 0.0);
    o.slick = max(w.churn, S * 0.6) * 0.75 * exp(-w.age / 10.0) * exp(-ayS * ayS / (wS * wS)) * smoothstep(-1.0, 1.0, xs) * fade
            * (0.55 + 0.45 * smoothstep(0.25, 0.65, vnoise(vec2(w.odo * 0.35, w.y * 0.9) + 2.0)));
    o.foam = max(arm, max(boilF, trans));
    // The slick is glassy: the wake's waves lie flat across it.
    o.grad *= 1.0 - 0.75 * clamp(o.slick * 1.3, 0.0, 1.0);

    // Churned water holds no mirror image: behind the transom, a band a little wider than her
    // beam, fading as the water settles into the slick.
    float lB = ay / (uBoatB.y * 1.25 + 0.06 * max(xs, 0.0));
    o.brk = clamp(w.churn * smoothstep(-0.6, 0.2, xs) * exp(-lB * lB * 1.4) * exp(-max(xs, 0.0) / 5.5) * 1.4 * chM + boilF * 0.8 + boil * 0.15 + amp * prof * 0.7, 0.0, 1.0);

    // Broken water roughs up the mirror and the glitter (fades before it could shimmer).
    float rough = clamp(amp * prof * 1.2 + boil + o.aer * 0.35, 0.0, 1.0) * (1.0 - smoothstep(0.1, 0.4, pxm));
    o.grad += (vec2(vnoise(q * 1.7), vnoise(q * 1.7 + 5.0)) - 0.5) * 0.4 * rough;

    // Painted crest tone: thin light crest lines and darker troughs where they are wide enough
    // to draw, a soft swell of tone where they are not.
    float aMax = 0.12 * S * inversesqrt(1.0 + x / 7.0) * exp(-w.age / 16.0) * smoothstep(0.3, 3.5, x) * fade;
    float cT = cos(inf.x), cD = cos(inf.y);
    float sharpT = smoothstep(0.5, 0.95, cT) - 0.55 * smoothstep(-0.4, -0.95, cT);
    float sharpD = smoothstep(0.5, 0.95, cD) - 0.55 * smoothstep(-0.4, -0.95, cD);
    float sk = smoothstep(8.0, 16.0, lamD / pxm);
    o.crest = clamp(mix(cT, sharpT, sk) * inf.z + mix(cD, sharpD, sk) * inf.w, -1.0, 1.0) * smoothstep(0.005, 0.05, aMax);
    // Near the eye a soft crest spans the whole V: broken into patches, its sides fraying out
    // irregularly short of the arms, and its light side held down, so it never lays a pale
    // straight-edged sheet between them.
    float brkC = 0.3 + 0.7 * smoothstep(0.2, 0.7, vnoise(vec2(w.odo * 0.35, w.y * 0.6) + 6.0));
    float edgeC = 1.0 - smoothstep(0.45, 0.95, ay / max(yA, 0.05) + edgeN * 0.6 + edgeF * 0.3);
    float nearC = 1.0 - smoothstep(0.06, 0.3, pxm);
    float breakC = mix(1.0, brkC * edgeC, nearC);
    o.crest *= breakC * (o.crest > 0.0 ? 1.0 - 0.45 * nearC : 1.0);
    tTone *= breakC * (tTone > 0.0 ? 1.0 - 0.45 * nearC : 1.0);
    // The arms' own swell: a darker line just outside the foam (the wave's face turned to the
    // eye) and a lighter one on it. Thin and soft near; far off, where the waves can no longer be
    // drawn, it is what carries the V (at least a couple of pixels wide).
    // Seen low across the water from afar the arms are long lines catching the light: a bright
    // crest on the arm with its dark face just outside, kept at least a few pixels wide and as
    // long-lived as the far trail.
    float graze = smoothstep(0.12, 0.5, pxm) * keep;
    float wL = max(0.25 + 0.03 * x, pxW * mix(0.8, 1.3, graze));
    float dO = (ay - yA - wE * 0.6 - wL * 0.6) / wL;
    float dC = (ay - yA) / wL;
    float swA = S * exp(-x / mix(60.0, 110.0, graze)) * exp(-w.age / mix(14.0, 30.0, graze)) * smoothstep(0.5, 3.0, x) * fade;
    // On the side facing the eye the arm opens toward the viewer as a fan of separate parallel
    // crest lines inside it: spaced a few pixels apart down the screen (the foreshortened
    // direction), each broken along its length, fading inward and with age.
    float fan = 0.0;
    if (graze > 0.01 && dot(cameraPosition.xz - q, vec2(w.T.y, -w.T.x)) * w.y > 0.0) {
      float spF = max(0.6 + 0.03 * x, 3.6 * pxm), wFn = max(0.12 + 0.008 * x, 0.75 * pxm);
      for (int n = 1; n <= 4; n++) {
        float fn = float(n);
        float yn = yA - fn * spF;
        float dn = (ay - yn) / wFn;
        float brk = smoothstep(0.3, 0.55, vnoise(vec2(w.odo * 0.08 + fn * 3.7, fn)));
        fan += exp(-dn * dn) * (1.0 - 0.17 * fn) * brk * smoothstep(0.15 * yA, 0.4 * yA, yn);
      }
      fan *= graze * swA * smoothstep(2.0, 8.0, x);
    }
    o.crest = clamp(o.crest - mix(0.9, 1.3, graze) * swA * exp(-dO * dO) + 0.5 * swA * prof * smoothstep(0.05, 0.3, pxm)
                    + 2.4 * graze * swA * exp(-dC * dC * 1.2) + 3.0 * fan + 0.75 * tTone * inV, -1.0, 1.0);  }
  // The hull: a thin broken collar of foam hugging the waterline, piled up at the bow when she
  // moves, and a faint darker line right against the planking. Nothing reaches past about a
  // metre, and the stern is left to the propeller's boil.
  float tt, f, s;
  float d = hullDist(q, tt, f, s);
  o.near = 1.0 - smoothstep(3.0, 9.0, d);
  if (d < 1.2) {
    float spd = clamp(abs(uBoat.w) / 7.0, 0.0, 1.0);
    float bowK = smoothstep(0.5, 1.0, tt);
    float sternK = smoothstep(0.02, 0.25, tt);
    float wF = 0.05 + 0.05 * spd + 0.22 * spd * bowK;
    float wFe = max(wF, 0.8 * pxm);
    float hf = exp(-max(d, 0.0) / wFe) * smoothstep(-0.1, -0.01, d) * (1.0 - smoothstep(0.5, 1.1, d)) * sternK * (1.0 - smoothstep(0.97, 1.04, tt));
    hf *= mix(0.5, 1.0, max(spd, bowK)) * (wF / wFe);
    // Under throttle the stern settles onto its own wave: a heaped ring of broken white round the
    // transom and its corners, churned by the prop.
    float thr = clamp(uBoatB.z, 0.0, 1.0);
    float ring = thr * (1.0 - smoothstep(0.02, 0.22, tt)) * exp(-max(d, 0.0) / (0.14 + 0.16 * thr)) * smoothstep(-0.12, -0.02, d);
    hf = max(hf, ring * (0.45 + 0.35 * vnoise(vec2(s * 4.0, uTime * 2.0))));
    o.brk = max(o.brk, ring);
    // Laced in the boat's own frame: the hull distance has corners and creases that would draw
    // nested outlines of the hull across the water.
    vec2 cq = vec2(s * 1.6, f + uWakeInfo.y + uTime * 0.3);
    o.foam = max(o.foam, wakeLace(cq, clamp(hf * ${tu?`0.8, 0.0, 0.8`:`1.1, 0.0, 1.0`}), 11.0, px, 0.0, 1.0));
    o.contact = (1.0 - smoothstep(0.0, 0.1 + 0.1 * spd, d)) * smoothstep(-0.08, -0.01, d) * sternK * (1.0 - smoothstep(0.1, 0.3, px));
  }
  return o;
}
`,au={uDusk:{value:0}},ou=k.seaLite,su=`
layout(location = 0) out vec4 gColor;
layout(location = 1) out vec4 gNormal;
uniform float uId;
uniform float uMask;
`,cu={z0:-320,z1:300,outer:-150,inner:3},lu=`
float coastRoadX(float z){ return 45.0 * cos(clamp((z + 30.0) / 200.0, -1.0, 1.0) * 1.5707963); }
float coastWaterU(float z){ return -28.0 - 4.0 * sin(z * 0.021 + 0.6) - 2.0 * sin(z * 0.057); }
`,uu=(()=>{let e=e=>18*(1-N(4,V.r,e))**.6-10*N(V.r-4,V.r+26,e),t=4,n=80;for(let r=0;r<40;r++){let r=.5*(t+n);e(r)>0?t=r:n=r}return t})(),du=8,fu={value:new je},pu=A.uPierLamps,mu=!1,hu=`
  ${Lt}
  ${Rl}
  ${Dc}
  ${ru}
  uniform vec2 uGridO;
  uniform float uBand;
  out vec3 vWPos;
  out vec2 vFoc;
  void main(){
    vec4 wp = modelMatrix * vec4(position, 1.0);
    if (uBand < 0.5) {
      wp.xz += uGridO;
      wp.y = W_SEA;
    }
    // The swell and the longer chop move the surface (the same height the water query returns);
    // far out the mesh is too coarse to carry them and the shading alone draws the waves.
    float camK = 1.0 - smoothstep(280.0, 650.0, length(wp.xz - cameraPosition.xz));
    float hv = W_SEA - wField(wp.xz).r;
    if (uBand > 0.5) {
      // The surface settles flat into the last metre of depth and tucks just under the sand: on the
      // beach itself the swash sheet takes over (beach.ts), so the sea never floods the sand.
      // The tuck depth wanders along the shore so the meeting line with the sand is never ruled,
      // down to a few metres (the last term), so it never draws a straight seam across the shallows.
      float tuck = 0.035 + 0.05 * vnoise(wp.xz * vec2(0.09, 0.23)) + 0.22 * smoothstep(0.25, 0.85, vnoise(vec2(wp.z * 0.03, wp.x * 0.05 + 2.0))) + 0.08 * vnoise(vec2(wp.z * 0.09, 4.0))
                 + 0.07 * (vnoise(vec2(wp.z * 0.26, wp.x * 0.21 + 7.0)) - 0.3);
      wp.y += wEta(wp.xz, uTime) * camK * smoothstep(0.0, 0.8, hv) - tuck * (1.0 - smoothstep(0.0, 1.0, hv));
    } else if (camK > 0.0) wp.y += wEta(wp.xz, uTime) * camK * smoothstep(0.0, 0.8, hv);
    // The boat's wake lifts the surface a little near the eye.
    float cd = length(wp.xz - cameraPosition.xz);
    if (cd < 260.0) wp.y += wakeHeight(wp.xz, max(0.02, cd * 0.0009)) * (1.0 - smoothstep(150.0, 260.0, cd)) * smoothstep(0.3, 1.5, hv);
    vWPos = wp.xyz;
    vFoc = vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,gu=`
  ${Lt}
  ${su}
  ${Rl}
  ${Dc}
  ${ru}
  ${iu}
  ${lu}
  uniform sampler2D uRefl;
  uniform mat4 uReflMat;
  uniform float uReflOn;
  uniform float uReflY;
  uniform vec4 uRocks[16];
  uniform vec4 uBuoys[6];
  // The pier's lamp heads (xyz) and whether each is there (w).
  uniform vec4 uPierLamps[3];
  // 1 on the surf band along the beach, 0 on the open-sea grid round the camera (one program for both).
  uniform float uBand;
  // 1 at dusk (water/look.ts).
  uniform float uDusk;
  in vec3 vWPos;
  in vec2 vFoc;

  // Surf on rocks: bursts on the side the waves come from, pulsing as each crest hits, ragged
  // skirts, and streaks trailing off the lee side.
  float rockFoam(vec2 q, vec2 dir, float pulse, float t, float px){
    float f = 0.0;
    vec2 side = vec2(-dir.y, dir.x);
    for (int i = 0; i < 16; i++) {
      vec4 R = uRocks[i];
      vec2 d = q - R.xy;
      float L = length(d);
      float dd = L - R.z;
      if (dd > 10.0 || R.z <= 0.0) continue;
      vec2 n = d / max(L, 1e-3);
      float face = dot(n, -dir);
      float flank = 1.0 - abs(face);
      float rag = 0.45 + 1.0 * vnoise(vec2(atan(n.y, n.x) * 2.6 + R.w * 7.0, t * 0.5 + R.w));
      // Wide burst on the face the waves hit, wrapping round the flanks, thin on the lee.
      float w = (0.15 + 2.4 * max(face, 0.0) + 0.6 * flank) * (0.3 + 1.4 * pulse) * rag * (0.7 + 0.16 * min(R.z, 5.0));
      float skirt = exp(-max(dd, 0.0) / max(w, 0.05)) * smoothstep(-0.25, 0.05, dd);
      float ax = dot(d, dir), sd = dot(d, side);
      // Streaks trailing off the lee side, drifting shoreward with the water.
      float lee = smoothstep(0.0, R.z, ax) * exp(-max(dd, 0.0) / 7.0) * (1.0 - smoothstep(R.z * 0.5, R.z * 1.6, abs(sd)));
      float st = smoothstep(0.38, 0.72, vnoise(vec2(sd * 1.6 + R.w, ax * 0.3 - t * 0.8)));
      f = max(f, max(skirt * (0.55 + 0.7 * pulse), lee * st * (0.4 + 0.55 * pulse)));
    }
    return f;
  }

  // Foam round the buoys: a thin collar that swells as they heave, and a short broken streak
  // trailing downwind.
  // Also returns rings: light ripple rings spreading as the buoy bobs, and contact: the darker
  // water right at the waterline.
  float buoyFoam(vec2 q, float t, vec2 dqx, vec2 dqy, float px, out float rings, out float contact){
    float f = 0.0;
    rings = 0.0; contact = 0.0;
    vec2 side = vec2(-O_WIND.y, O_WIND.x);
    for (int i = 0; i < 6; i++) {
      vec4 B = uBuoys[i];
      vec2 d = q - B.xy;
      float L = length(d);
      if (L > 7.0 + 12.0 * length(dqx) * length(q - cameraPosition.xz) / max(cameraPosition.y - uReflY, 0.3) || B.z <= 0.0) continue;
      float an = atan(d.y, d.x);
      float ring = exp(-max(L - B.z, 0.0) / (0.3 + 0.45 * abs(B.w))) * smoothstep(B.z - 0.12, B.z + 0.02, L);
      ring *= 0.55 + 0.6 * vnoise(vec2(an * 2.2 + float(i) * 5.0, t * 0.7));
      // Far off the collar is held to a few pixels round the hull, so it still reads as a ring.
      // It swells as the buoy heaves and thins as it rides up.
      if (px > 0.02) {
        // Pixel footprint from the camera geometry (across and along the view), steady at a
        // grazing angle where the screen derivatives are not.
        vec2 cq = q - cameraPosition.xz;
        float cl = max(length(cq), 1e-3);
        vec2 fw = cq / cl;
        float hM = length(dqx);
        float dM = max(hM * cl / max(cameraPosition.y - uReflY, 0.3), hM);
        vec2 dp = vec2(dot(d, vec2(-fw.y, fw.x)) / hM, dot(d, fw) / dM);
        vec2 bp = B.z / vec2(hM, dM);
        float pul = 1.0 + 0.4 * abs(B.w);
        // A collar in proportion to the hull on screen: a few pixels round a far float, never a
        // disc many times its size.
        vec2 ex = min(vec2(10.0, 7.5), bp * vec2(1.1, 0.8) + vec2(1.5, 1.0));
        float e = length(dp / (bp + ex * pul * (0.8 + 0.4 * vnoise(vec2(an * 3.0 + float(i) * 4.0, t * 0.6)))));
        ring = max(ring, (1.0 - smoothstep(0.75, 1.0, e)) * smoothstep(0.02, 0.08, px) * (0.7 + 0.4 * vnoise(vec2(an * 4.0 + float(i), t * 0.9))));
      }
      contact = max(contact, 1.0 - smoothstep(B.z, B.z + 0.6, L));
      // Two or three rings travelling out from the hull, fading as they spread.
      float r = L - B.z;
      float ph = fract(r / 1.3 - t * 0.55 + float(i) * 0.37);
      float rr = (1.0 - smoothstep(0.0, 0.12, abs(ph - 0.5))) * (1.0 - smoothstep(0.5, 4.5, r)) * smoothstep(0.1, 0.4, r);
      // Rings and the lee streak are too fine to read far off: gone by a few hundred metres.
      float farB = 1.0 - smoothstep(200.0, 320.0, length(q - cameraPosition.xz));
      rings = max(rings, rr * farB * smoothstep(0.3, 0.6, vnoise(vec2(an * 3.0 + float(i), r * 0.6 - t * 0.4))));
      float ax = dot(d, O_WIND), sd = dot(d, side);
      // Gone well inside the 7 m search radius: a faint tail cut there leaves a lone straight-edged
      // scrap of foam on open water metres from the buoy.
      float lee = smoothstep(0.2, 1.2, ax) * exp(-ax / 3.0) * (1.0 - smoothstep(0.4, 1.0, abs(sd) / (B.z + 0.18 * ax))) * (1.0 - smoothstep(3.5, 5.5, L));
      lee *= smoothstep(0.35, 0.7, vnoise(vec2(sd * 3.0 + float(i), ax * 0.9 - t * 1.1))) * mix(0.25, 1.0, farB);
      f = max(f, max(ring, lee * 0.6));
    }
    return f;
  }

  // View-anchored cells over the water: rows by depression angle (somewhat narrower toward the horizon),
  // a whole number of columns round the viewer in each row, so the ring closes with no seam.
  // Painted marks drawn in them keep a steady on-screen shape and stay put when the camera turns.
  // Returns the continuous cell coordinates (fract = position in the cell) and the cell id.
  // fd: depression^0.75 and the azimuth turn fraction 0..1 (shared by every layer).
  vec2 oFanD(vec3 V){
    float dep = max(-V.y, 1e-4) / max(length(V.xz), 1e-4);
    return vec2(pow(dep, 0.75), atan(V.z, V.x) / 6.2831853 + 0.5);
  }
  vec2 oFan(vec2 fd, float rowH, float colW, float scroll, out vec2 id){
    float v = fd.x / rowH + scroll;
    float row = floor(v);
    float rc = pow(max((row - scroll + 0.5) * rowH, rowH * 0.5), 1.0 / 3.0);
    float N = max(floor(6.2831853 / (colW * rc)), 3.0);
    // Each row starts at its own phase, so the columns never line up from row to row.
    float a = fd.y * N + hash12(vec2(row, colW * 17.0)) * N;
    id = vec2(mod(floor(a), N), row);
    return vec2(a, v);
  }
  // A painted brush stroke in a cell: long and flat, bowed a little, one end fuller than the
  // other (a comma), soft at both ends and along its edges; length, width, bow and taper vary
  // per stroke. g opens it (0..1), lenK scales its length.
  float oBrush(vec2 f, vec2 hid, float g, vec2 aa, float lenK, float widK){
    float h1 = hash12(hid + 7.0), h2 = fract(h1 * 41.37 + 0.13), h3 = fract(h1 * 73.11 + 0.57), h4 = fract(h2 * 59.3 + 0.71), h5 = fract(h3 * 37.7 + 0.29);
    float len = (0.16 + 0.3 * h1 * h1 + 0.1 * h2) * lenK * (0.6 + 0.4 * g);
    float wid = (0.055 + 0.075 * h2) * (0.5 + 0.5 * g) * mix(1.15, 0.8, h1) * widK;
    vec2 c = vec2(len + 0.03 + max(1.0 - 2.0 * len - 0.06, 0.0) * h3, 0.5 + (0.4 - min(wid, 0.3)) * (h4 - 0.5) * 2.0);
    vec2 d = f - c;
    float x = d.x / len;
    float bow = (h5 - 0.5) * 1.6 * wid;
    float tail = (fract(h5 * 7.3) - 0.5) * 1.5;
    float w = wid * sqrt(max(1.0 - x * x, 0.0)) * clamp(1.0 + tail * x, 0.25, 1.6);
    float soft = max(aa.y * 0.8, wid * 0.4);
    float m = smoothstep(-soft, soft, w - abs(d.y - bow * (x * x - 0.35)));
    return m * (1.0 - smoothstep(0.45, 1.0, abs(x))) * (1.0 - smoothstep(0.0, 1.5, aa.x / len - 0.3));
  }
  // A flat lens-shaped dab in a cell (pointed ends left and right). r = half size in cell units.
  float oLens(vec2 f, vec2 c, vec2 r, vec2 aa){
    vec2 d = (f - c) / r;
    float w = max(aa.x / r.x, aa.y / r.y) * 0.9 + 0.03;
    float e = abs(d.y) - (1.0 - d.x * d.x);
    return 1.0 - smoothstep(-w, w, max(e, abs(d.x) - 1.0));
  }
  // Painted ripple marks on water whose chop is too fine to draw: sparse lens dabs that open and
  // close over a few seconds, mostly darker (facets turned to the viewer show the higher sky and
  // the water body), a few lighter. Signed: + dark, - light.
  float oFanDabs(vec2 fd, float t, float gust){
    float s = 0.0;
    for (int k = 0; k < ${ou?1:2}; k++) {
      float fk = float(k);
      vec2 id;
      vec2 F = oFan(fd, k == 0 ? 0.034 : 0.021, k == 0 ? 0.5 : 0.32, 0.0, id);
      vec2 aa = vec2(fwidth(F.x), fwidth(F.y));
      vec2 f = fract(F);
      float per = 4.5 + 3.5 * hash12(id + 1.7 + fk * 9.0);
      float cyc = t / per + hash12(id + 4.1 + fk * 9.0) * 9.0;
      float n = floor(cyc), life = fract(cyc);
      vec2 hid = id + n * vec2(3.17, 1.91) + fk * 13.0;
      if (hash12(hid) > 0.2 + 0.2 * gust) continue;
      float g = sin(3.14159 * life);
      float m = oBrush(f, hid, g, aa, 1.15, 0.95) * smoothstep(0.0, 0.25, g) * (0.6 + 0.4 * hash12(hid + 3.9));
      s += m * (hash12(hid + 11.0) < 0.3 ? -0.85 : 0.9) * (1.0 - 0.25 * fk);
    }
    return clamp(s, -1.0, 1.0);
  }
  // Stochastic glitter where the chop is too fine to draw: each cell is one wave facet with a
  // random slope that turns slowly; it flashes as a flat dab when it mirrors a light into the eye.
  // Two lights in one pass over the cells: x = the sun or moon (needed slope sH, spread sig round
  // the mean slope g0), y = the lighthouse lamp (sH1, sig1 round g1). A needed slope of 100 is off.
  vec2 oFanGlint2(vec2 fd, float t, vec2 g0, vec2 sH, float sig, float rad, vec2 g1, vec2 sH1, float sig1, float rad1){
    vec2 best = vec2(0.0);
    for (int k = 0; k < ${ou?2:3}; k++) {
      vec2 id;
      vec2 F = oFan(fd, k == 0 ? 0.016 : k == 1 ? 0.0105 : 0.0072, k == 0 ? 0.17 : k == 1 ? 0.115 : 0.08, -t * (0.3 + 0.12 * float(k)), id);
      vec2 aa = vec2(fwidth(F.x), fwidth(F.y));
      vec2 f = fract(F);
      vec2 hid = id + float(k) * 31.0;
      float h1 = hash12(hid + 0.5), h2 = hash12(hid + 3.3), h3 = hash12(hid + 6.1), h4 = hash12(hid + 9.7);
      // A random facet slope (Box-Muller) turning slowly: one angle for both.
      float ph = 6.2831853 * (h2 - h3) - t * (0.2 + 0.4 * h4);
      vec2 gs = sqrt(-2.0 * log(max(h1, 1e-4))) * vec2(cos(ph), sin(ph));
      vec2 mm = vec2(1.0 - smoothstep(rad * 0.45, rad, length(g0 + gs * sig - sH)), 1.0 - smoothstep(rad1 * 0.45, rad1, length(g1 + gs * sig1 - sH1)));
      float m = max(mm.x, mm.y);
      if (m <= 0.0) continue;
      vec2 c = vec2(0.3 + 0.4 * h3, 0.36 + 0.28 * h4);
      vec2 r = vec2(0.16 + 0.12 * h1, 0.2 + 0.12 * h2) * (0.5 + 0.5 * m);
      // Broken into two or three uneven flecks with ragged rims, so a flash is never one smooth
      // oval however large the cell is on screen.
      float u = (f.x - c.x) / r.x;
      float brk = smoothstep(0.4, 0.6, vnoise(vec2(u * 2.6 + h2 * 17.0, (f.y - c.y) / r.y * 1.1 + h3 * 9.0)) + 0.1 * (1.0 - abs(u)));
      vec2 cj = c + vec2(0.0, (h3 - 0.5) * 0.7 * r.y * u);
      vec2 rr = r * (0.8 + 0.4 * vnoise(f * vec2(9.0, 3.0) + hid));
      // A cell many pixels tall on screen (near the eye, or a steep view) would show a filled
      // oval: there the flash is one or two flat, broken horizontal flecks, wider than it is
      // far off (kept inside its cell, so no edge is cut square).
      float big = smoothstep(0.06, 0.025, aa.y);
      rr.y *= mix(1.0, 0.6, big);
      rr.x = min(rr.x * mix(1.0, 1.3, big), 1.05 * min(c.x, 1.0 - c.x));
      float vy = (f.y - cj.y) / rr.y;
      float lines = big > 0.0 ? smoothstep(0.2, 0.6, sin(vy * 4.2 + h1 * 6.28 + 2.0 * vnoise(vec2(u * 3.0, h4 * 9.0)))) : 1.0;
      best = max(best, mm * (oLens(f, cj, rr, aa) * brk * mix(1.0, lines, big)));
    }
    return best;
  }
  // Painted near chop: short horizontal tonal dashes, a few pixels tall and several times as wide,
  // in view-anchored rows of equal log depression (so they shrink and crowd toward the horizon),
  // drifting toward the eye and opening and closing over a few seconds. Signed: + dark, - light.
  float oStrokes(vec3 V, float t, float gust){
    float dep = max(-V.y, 1e-4) / max(length(V.xz), 1e-4);
    const float rowH = 0.072;
    float sc = t * 0.12;
    float v = log(dep) / rowH + sc;
    float row = floor(v);
    // Column width a few times the row height at that depression, in azimuth.
    float dr = exp((row - sc + 0.5) * rowH);
    float N = max(floor(6.2831853 / (5.0 * rowH * dr)), 3.0);
    // World azimuth (the strokes stay put when the camera turns); N is whole, so the ring closes.
    float a = (atan(V.z, V.x) / 6.2831853 + 0.5) * N + hash12(vec2(row, 0.7)) * 7.0;
    vec2 F = vec2(a, v);
    vec2 aa = vec2(fwidth(F.x), fwidth(F.y));
    vec2 id = vec2(mod(floor(a), N), row);
    vec2 f = fract(F);
    float per = 2.5 + 3.0 * hash12(id + 2.7);
    float cyc = t / per + hash12(id + 8.3) * 7.0;
    float n = floor(cyc), life = fract(cyc);
    vec2 hid = id + n * vec2(2.13, 3.71);
    if (hash12(hid) > 0.55 + 0.25 * (gust - 0.9)) return 0.0;
    float g = sin(3.14159 * life);
    float m = oBrush(f, hid, g, aa, 1.25, 1.9) * smoothstep(0.0, 0.3, g) * (0.6 + 0.4 * hash12(hid + 3.9));
    return m * (hash12(hid + 9.2) < 0.3 ? -0.8 : 1.0);
  }
  // Wave break bands across the mirror: irregular horizontal bands spaced by log distance (so
  // they crowd toward the horizon), of uneven width and spacing, drifting toward the eye with
  // the swell; their ends wander. x: broad bands 0..1, y: thin ripple lines 0..1, z: sideways
  // offset -1..1.
  // Azimuth measured from the camera's heading, so the noise seam sits behind the viewer.
  float oAz(vec3 V){
    vec2 cf = normalize(-vec2(viewMatrix[0][2], viewMatrix[2][2]) + 1e-5);
    return atan(dot(V.xz, vec2(-cf.y, cf.x)), dot(V.xz, cf));
  }
  vec3 oBreak(vec2 rq, vec3 V, float t, float flr){
    float lr = log(max(length(rq), 1.0));
    float az = oAz(V);
    float bw = vnoise(vec2(az * 1.0 + 5.0, lr * 0.8 - t * 0.03));
    float bA = vnoise(vec2(az * 1.3 + bw * 1.2, lr * 2.3 + t * 0.07));
    float bB = vnoise(vec2(az * 1.6 + 2.0, lr * 6.5 + t * 0.16 + bw * 1.5));
    float wide = smoothstep(0.56, 0.68, bA) * (1.0 - smoothstep(0.8, 0.92, bA) * 0.5);${ou?` return vec3(wide, 0.0, 0.0);`:``}
    float lw = max(0.035 + 0.03 * bw, flr * 6.5 * 1.8);
    float line = (1.0 - smoothstep(0.0, lw, abs(bB - 0.62))) * smoothstep(0.3, 0.5, bw + 0.2) * min(1.0, 0.05 / lw);
    // The thin lines belong to the mirrored scene further out; near the eye the strokes take over.
    line *= smoothstep(4.0, 5.0, lr);
    return vec3(wide, line, (vnoise(vec2(az * 3.0, lr * 9.0 - t * 0.3) + 9.0) - 0.5) * 2.0);
  }

  void main(){
    if (uBand < 0.5) {
      float u = vWPos.x - coastRoadX(vWPos.z) - coastWaterU(vWPos.z);
      if (vWPos.z > ${cu.z0.toFixed(1)} && vWPos.z < ${cu.z1.toFixed(1)} && u > ${(cu.outer+.4).toFixed(1)}) discard;
    }
    vec2 q = vWPos.xz;
    vec3 V = normalize(vWPos - cameraPosition);
    float dist = length(vWPos - cameraPosition);
    vec2 dqx = dFdx(q), dqy = dFdy(q);
    float px = sqrt(length(dqx) * length(dqy));
    float pxM = max(length(dqx), length(dqy));
    Wake wk = wakeShade(q, px, pxM);
    WSurf s = wSurface(q, uTime, px);
    vec3 cW = wShallowCol();
    // Looking down, V.xz shrinks to nothing and swings with every small camera move, so the view
    // axis leans on the screen's up direction there (the camera's forward plus up, never zero).
    vec2 camA = vec2(viewMatrix[0][1] - viewMatrix[0][2], viewMatrix[2][1] - viewMatrix[2][2]);
    vec2 fwd = normalize(V.xz + 0.3 * camA / max(length(camA), 1e-4));
    vec2 side = vec2(-fwd.y, fwd.x);
    // Streaks drawn along the view axis read as zebra stripes seen from above.
    float flatK = 1.0 - smoothstep(0.42, 0.75, -V.y);

    // Open water: wind chop over the swell, fading out over the surf zone (the breakers own it).
    float deepK = oDeep(s.h);
    // Away from the beach (harbour, island shores) the chop's painted strokes carry on over the
    // shallows; only the surf in front of the beach stays free of it.
    float u = q.x - coastRoadX(q.y) - coastWaterU(q.y);
    float offBeach = 1.0 - (1.0 - smoothstep(${(cu.z1-60).toFixed(1)}, ${(cu.z1-30).toFixed(1)}, abs(q.y))) * smoothstep(-90.0, -70.0, u);
    float chopK = max(deepK, smoothstep(0.6, 2.5, s.h) * (1.0 - smoothstep(0.05, 0.3, s.brk + s.foam)) * offBeach * 0.75);
    // Near the eye the chop is drawn bolder; far off it melts into one smooth reflective band.
    float nearK = 1.0 - smoothstep(25.0, 160.0, dist);
    float farK = smoothstep(260.0, 1000.0, dist);
    // Gusts roughen the chop in slow drifting patches with glassier water between them.
    vec2 gq = q - O_WIND * uTime * 2.5;
    float gust = 0.4 + 1.0 * smoothstep(0.3, 0.72, vnoise(gq * 0.0045 + 3.0) * 0.65 + vnoise(gq * 0.013 + 7.0) * 0.35);
    float resV, lostV;
    vec2 gC = oChopGrad(q, uTime, pxM, gust, resV, lostV) * chopK * (1.0 + 0.7 * nearK);
    resV *= chopK * chopK; lostV *= chopK * chopK;
    float sigR = sqrt(resV);
    float lostF = lostV / max(lostV + resV, 1e-6);
    // Painted ripples on top of the swell in the shallows, calmed with distance so they never
    // alias, and smoothed out inside the foam.
    float near = 1.0 - smoothstep(40.0, 500.0, dist);
    vec2 r1 = vec2(vnoise(q * 0.31 + vec2(uTime * 0.21, uTime * 0.08)), vnoise(q * 0.27 - vec2(uTime * 0.15, -uTime * 0.19) + 7.0)) - 0.5;
    vec2 r2 = vec2(vnoise(q * 1.2 + uTime * 0.45), vnoise(q * 1.05 - uTime * 0.38 + 3.0)) - 0.5;
    vec2 rip = (r1 * (0.06 + 0.1 * near) + r2 * 0.08 * near * near) * (1.0 - 0.6 * s.foam) * (1.0 - 0.8 * deepK);
    vec2 sl = s.grad * (1.0 - smoothstep(150.0, 900.0, dist) * 0.7) + wk.grad * 1.5;
    // 1 under a low sun (morning, golden hour, sunset), 0 at noon and at night.
    float lowSun = smoothstep(0.3, 0.6, uSunColor.r - uSunColor.b) * (1.0 - uNight);
    // The wake's painted crest lines: inside them the chop, the marks and the glitter step back so
    // the V's arms read.
    float wCr = smoothstep(0.03, 0.12, abs(wk.crest));
    // Long flat ripple strokes (~4 m across by ~0.6 m deep) near the eye: they break the mirrored
    // sky into bands below, and under a low sun the chop's tone too.
    float bandK = (1.0 - smoothstep(60.0, 420.0, dist)) * (1.0 - smoothstep(0.08, 0.2, pxM)) * chopK * flatK;
    float bn = 0.5;
    if (bandK > 0.0) {
      vec2 rq = q - cameraPosition.xz;
      bn = vnoise(vec2(dot(rq, side) * 0.22, dot(rq, fwd) * 1.7) + vec2(uTime * 0.15, -uTime * 0.5));
    }
    // Painted chop: the slope toward the viewer is flattened into three tones with soft clean
    // edges, so the facets read as brushed strokes rather than a noisy normal map. Near the eye
    // under a low sun the resolved chop alone drew a few big flat-filled shapes (gold mirror and
    // slate facets, a lava-lamp look): there the tone is also broken by those ripple strokes and
    // metre-scale ripples, so it paints as strokes of the chop, its edges a little softer.
    float brkT = (0.15 + 0.85 * lowSun) * (1.0 - smoothstep(20.0, 160.0, dist)) * chopK * flatK;
    float tv = dot(gC, fwd) / max(sigR, 0.004) + ((bn - 0.5) * 2.4 + (r2.x + 0.6 * r2.y) * 0.9) * brkT;
    float aw = fwidth(tv) * 1.5 + 0.1 + 0.12 * lowSun * nearK;
    // Tones wider than the filter can hold fade to flat instead of shimmering.
    // At dusk the swing is halved: the mirror holds the pale afterglow and the dark violet sky above
    // it, and full-strength tones cut the water into hard dark blotches between them.
    float tone = (smoothstep(0.55 - aw, 0.55 + aw, tv) - smoothstep(0.55 - aw, 0.55 + aw, -tv)) * (1.0 - smoothstep(0.6, 1.4, aw)) * (1.0 - farK) * (1.0 - 0.5 * uDusk);
    vec2 gU = mix(gC, fwd * tone * sigR * 1.3 + side * dot(gC, side) * 0.6, 0.7) * (1.0 - farK) * (1.0 - 0.75 * wk.slick);
    // Near the eye, short horizontal ripple bands break the mirrored sky into strokes.
    float band = 0.0;
    // Faded before its rows (~0.6 m) get thinner than a pixel, or they alias into hairlines.
    if (bandK > 0.0) {
      band = (smoothstep(0.58, 0.66, bn) - 0.7 * smoothstep(0.34, 0.26, bn)) * bandK * (0.6 + 0.4 * gust);
      gU += fwd * band * 0.05 * nearK;
    }
    // Mid-distance, where the chop is too fine to draw, sparse painted comma strokes stand in for
    // it; they are gone before the far band, which stays one smooth gradient.
    float dabs = 0.0;
    float dabK = chopK * mix(0.6, 1.0, lostF) * smoothstep(0.012, 0.03, -V.y) * (1.0 - smoothstep(320.0, 900.0, dist)) * flatK;
    vec2 fanD = oFanD(V);
    // Swell crests gather more chop than the troughs.
    float crestK = mix(0.55, 1.25, smoothstep(-0.3, 0.5, s.swell));
    if (dabK > 0.01) {
      // The rows wander (a warp continuous round the viewer), so the marks never sit on a grid.
      vec2 vd = V.xz / max(length(V.xz), 1e-4);
      vec2 fw = fanD + vec2(0.006 * (sin(vd.x * 23.0 + fanD.x * 41.0) + sin(vd.y * 37.0 - fanD.x * 67.0 + 1.3)), 0.0);
      dabs = oFanDabs(fw, uTime, gust) * dabK * crestK * (1.0 - 0.6 * wk.slick) * (1.0 - 0.4 * wCr);
    }
    gU += fwd * dabs * 0.06;
    // Near the eye the chop is painted as readable strokes, so the water never reads as glass.
    float strokes = 0.0;
    // The bay in front of the beach is chopped too once it is past the surf.
    float stC = max(chopK, smoothstep(1.5, 4.0, s.h) * (1.0 - smoothstep(0.05, 0.3, s.brk + s.foam)) * 0.85);
    float stK = stC * (1.0 - smoothstep(90.0, 260.0, dist)) * smoothstep(0.02, 0.05, -V.y) * (1.0 - 0.4 * uNight) * flatK;
    // The slick keeps a sparser set of strokes: calmer water, not a painted-over sheet.
    if (stK > 0.01) strokes = oStrokes(V, uTime, gust) * stK * crestK * (1.0 - 0.6 * wk.slick) * (1.0 - 0.4 * wCr);
    gU += fwd * strokes * 0.05;
    // Where those marks are gone (far off, or low across the water past a few tens of metres) a
    // faint layer of small painted dashes carries on out to the haze: one sparse dab per
    // view-anchored cell in rows of a fixed screen height (so they never alias), each opening and
    // closing over a few seconds, softened to its footprint. Signed: + dark, - light.
    float farM = 0.0;
    float fmK = chopK * (1.0 - smoothstep(0.012, 0.03, -V.y) * (1.0 - smoothstep(320.0, 900.0, dist))) * smoothstep(0.0025, 0.008, -V.y)
              * (1.0 - smoothstep(1800.0, 2800.0, dist)) * (1.0 - 0.5 * uNight) * (1.0 - 0.6 * wk.slick) * (1.0 - 0.4 * wCr);
    vec2 fmId;
    vec2 fmF = oFan(fanD, 0.0125, 0.12, -uTime * 0.08, fmId);
    vec2 fmA = vec2(fwidth(fmF.x), fwidth(fmF.y));
    if (fmK > 0.01) {
      float per = 4.0 + 4.0 * hash12(fmId + 2.9);
      float cyc = uTime / per + hash12(fmId + 6.7) * 5.0;
      vec2 hid = fmId + floor(cyc) * vec2(2.71, 1.37);
      float g = sin(3.14159 * fract(cyc));
      float h2 = hash12(hid + 8.1);
      float m = oLens(fract(fmF), vec2(0.3 + 0.4 * h2, 0.5), vec2((0.14 + 0.14 * fract(h2 * 7.3)) * (0.6 + 0.4 * g), 0.16), fmA) * smoothstep(0.0, 0.3, g) * step(hash12(hid + 3.7), 0.3);
      farM = m * (hash12(hid + 1.9) < 0.35 ? -0.75 : 1.0) * fmK * crestK;
    }
    // Break bands across the mirror (open water only), animated with the swell.
    // Only where the mirror shows at a grazing angle; looking steeply down it is not seen.
    vec3 brkB = vec3(0.0);
    float brkK = chopK * (1.0 - 0.6 * farK) * (1.0 - smoothstep(0.08, 0.14, -V.y)) * (1.0 - smoothstep(1000.0, 1600.0, dist));
    if (brkK > 0.01) brkB = oBreak(q - cameraPosition.xz, V, uTime, pxM / max(length(q - cameraPosition.xz), 1.0)) * brkK;
    // The wake's waves and broken water tilt the painted facets too, so they break the mirror
    // and the glitter rather than lying on top as a decal.
    gU += wk.grad * 0.7 * (1.0 - farK);
    vec3 Nw = normalize(vec3(-(sl.x + gU.x) + rip.x, 1.0, -(sl.y + gU.y) + rip.y));

    float surfY = W_SEA + s.eta;
    // Clear shallows: the seabed seen through the surface, displaced by refraction (the deeper the
    // water and the more the surface tilts, the further the floor shifts).
    float hs = max(surfY - (W_SEA - s.h), 0.0);
    vec3 Rr = refract(V, Nw, 0.75);
    vec2 pb = q + Rr.xz / max(-Rr.y, 0.3) * min(hs, 5.0);
    vec4 Fb = wField(pb);
    float hd = max(surfY - Fb.r, 0.0);
    float seeBed = 1.0 - smoothstep(4.0, 9.0, hd);
    float nq9 = vnoise(q * 0.09);
    vec3 seen = vec3(0.0);
    // Past ~7.5 m the bed adds under 1% (clarity), so it is skipped.
    if (seeBed > 0.0 && hd < 7.5) {
      // Sand, ripples, stones, the wet-sand edge, caustics and the painted stages as the beach
      // paints its strip under the water (waves.ts), so the two meet in one colour; patchy weed
      // further out and the rocks are the sea's own.
      vec3 alb = wBedAlb(pb, hd, px);
      if (hd > 1.2) alb = mix(alb, vec3(0.13, 0.17, 0.08), smoothstep(0.6, 0.7, fbm2(pb * 0.05 + 4.0)) * smoothstep(1.2, 3.0, hd) * 0.55);
      float rk = smoothstep(0.9, 0.99, Fb.a);
      alb = mix(alb, vec3(0.16, 0.17, 0.13) * (0.75 + 0.5 * vnoise(pb * 1.7)), rk);
      vec3 lit = toonT(alb, vec3(0.0, 1.0, 0.0), vec3(pb.x, Fb.r, pb.y), 0.0, 0.25, 0.0, 0.05, uShadowTint);
      seen = wBedSeen(lit, alb, pb, q, hd, px, rk, cW, nq9);
    }
    // Depth colour, in painted stages: the clear shallows, turquoise over a few metres of sand,
    // then the preset's deep blue offshore.
    // The depth used for colour wanders by a quarter either way in broad patches, so the stage
    // edges are soft and irregular rather than following one contour.
    // Broad patches and a ragged edge, so no stage follows one contour round the island.
    float hdc = hd * (0.6 + 0.8 * vnoise(q * 0.012 + 11.0)) + 2.5 * (vnoise(q * 0.035 + 4.0) - 0.5) + 1.2 * (nq9 - 0.5);
    float depthK = 1.0 - exp(-max(hdc, 0.0) * 0.16);
    float kb = depthK * 5.0 + vnoise(q * 0.04);
    depthK = mix(depthK, (floor(kb) + smoothstep(0.2, 0.8, fract(kb))) / 5.0, 0.12);
    vec3 turq = mix(cW, uWaterDeep, 0.32);
    turq = max(mix(vec3(dot(turq, vec3(0.2126, 0.7152, 0.0722))), turq, 0.84), 0.0) * vec3(0.94, 1.02, 1.0);
    // Open water: the preset's deep blue at full saturation.
    vec3 deepS = max(mix(vec3(dot(uWaterDeep, vec3(0.2126, 0.7152, 0.0722))), uWaterDeep, 1.2), 0.0);
    vec3 teal = mix(turq, deepS, 0.55) * vec3(0.95, 1.03, 1.0);
    float tealE = depthK + 0.08 * (nq9 - 0.5);
    vec3 bodyCol = mix(mix(mix(cW, turq, smoothstep(0.02, 0.3, depthK)), teal, smoothstep(0.3, 0.48, tealE)), deepS, smoothstep(0.5, 0.82, tealE));
    // The shallow cyan calms toward teal with distance.
    bodyCol = mix(bodyCol, teal, smoothstep(40.0, 300.0, dist) * 0.35 * (1.0 - smoothstep(0.4, 0.8, depthK)));
    vec3 coolBody = bodyCol;
    // The low sun and the warm sky tint the whole body, whichever way the view looks.
    float warmSky = smoothstep(0.08, 0.35, uSunColor.r - uSunColor.b) * (1.0 - uNight);
    // 1 under a low sun (morning, golden hour, sunset), 0 at noon and at night: then the sea keeps a
    // cool slate and blue-green body, with the warmth on the crests, the mirror's bright facets and
    // the glitter, never one milky field (lowSun, declared with the chop above).
    vec3 sunHue = uSunColor / max(max(uSunColor.r, max(uSunColor.g, uSunColor.b)), 0.05);
    // The night's darker mirror, eased at dusk: the twilight sky still lights the water.
    float nDim = uNight * (1.0 - 0.7 * uDusk);
    bodyCol = mix(bodyCol, bodyCol * mix(vec3(1.0), sunHue * 1.1, 0.35 * (1.0 - 0.75 * lowSun)), warmSky);
    // Ankle-deep water is wholly clear: the bed reads through the last decimetres as it does through
    // the beach's strip under the water.
    float clarity = mix(1.0, exp(-hd * 0.38), smoothstep(0.1, 0.6, hd)) * seeBed;
    vec3 col = mix(bodyCol, seen, clarity);
    // Aerated water under the propeller trail: a paler band of the water's own colour, taking the
    // light's hue at a low sun (warm grey-gold, never slate); the slick beyond it a touch darker
    // and glassier.
    float colL = dot(col, vec3(0.2126, 0.7152, 0.0722));
    vec3 aerC = mix(vec3(colL), col, 0.75) * mix(1.06, 1.2, warmSky) + 0.01 * (1.0 - uNight);
    aerC = mix(aerC, colL * 1.25 * sunHue + 0.02, 0.6 * warmSky * (1.0 - 0.45 * lowSun));
    col = mix(col, aerC, max(wk.aer * 0.55, wk.brk * 0.65));
    col *= 1.0 - 0.07 * wk.slick * (1.0 - wk.aer);
    // Wave faces turned to the light read a shade lighter, backs a shade darker; not in the last
    // decimetres, which match the beach's strip under the water.
    vec2 Ls = normalize(uSunDir.xz + 1e-5);
    col *= 1.0 + clamp(dot(-sl, Ls) * 2.0, -0.16, 0.16) * (1.0 - uNight * 0.5) * smoothstep(0.1, 0.6, hd);
    // Painted swell lines offshore: lighter crests, darker troughs (they show the swell bending),
    // fading well before the far haze.
    float offs = smoothstep(1.5, 5.0, s.h);
    float swk = offs * (1.0 - 0.6 * uNight * (1.0 - 0.5 * uDusk)) * (1.0 - 0.8 * smoothstep(500.0, 1800.0, dist)) * smoothstep(0.008, 0.04, -V.y);
    col *= 1.0 + s.swell * 0.4 * swk;
    // Under a low sun the crests catch its warm light; at dusk the afterglow's last warmth (rose).
    vec3 crestC = mix(cW, cW * 0.5 + sunHue * 0.45, lowSun) * 1.15 + 0.05;
    crestC = mix(crestC, uSkyHorizon * 0.3 / max(uWorldTint, vec3(0.05)), 0.6 * uDusk);
    col = mix(col, crestC, smoothstep(0.35, 0.85, s.swell) * 0.45 * swk);
    // Light through the thin lip of a steepening crest.
    col = mix(col, cW * 1.3 * mix(vec3(1.0), uSunColor, 0.5) + 0.02, s.crest * 0.55);
    // Ripple marks and the chop's painted tones also shade the body a touch (facets turned to the
    // viewer deeper, the backs paler).
    col *= 1.0 - 0.07 * tone * deepK * (1.0 - lostF);

    // Mirror: the real scene above the water (sky, clouds, hills, island, buoys), broken up by
    // the waves.
    vec3 skyH = skyColor(normalize(vec3(V.x, 0.004, V.z)));
    vec3 refl;
    vec3 streak = vec3(0.0);
    vec2 tilt = rip + sl * 0.6 + gU;
    float grazing = 1.0 - smoothstep(0.02, 0.35, -V.y);
    float rough = sqrt(resV + lostV) * gust;
    // The night look on the water, held off the boat's own mirror image (warm wood and her skin
    // are no lights); the lamps' own reflections (pre-divided by the world tint, as light) and
    // the lighthouse lamp's column, which also gathers its sparkles in the glitter below.
    float nK = smoothstep(0.35, 0.7, uNight) * (1.0 - wk.near);
    // The lamps' own reflections come from the water's slopes, not the mirror, so they also lie
    // round the moored skiff: the end lamp's pool and column are right beside her.
    float nL = smoothstep(0.35, 0.7, uNight);
    vec3 lampAdd = vec3(0.0);
    float lampCol = 0.0;
    if (uReflOn > 0.5) {
      vec4 rp = uReflMat * vec4(vWPos.x, uReflY, vWPos.z, 1.0);
      vec2 ruv = rp.xy / rp.w;
      // Shallow-water distortion as before; offshore a facet tilted by g turns the mirrored ray by
      // 2g, so the image shifts by that angle on screen: mostly up and down (reflections stretch
      // into broken vertical bands), painted gentler than the physics so they stay readable.
      // At night less sideways zig-zag, so lit windows streak instead of squiggling.
      vec2 dS = tilt * vec2(0.05 * (1.0 - 0.5 * uNight), 0.08) * (0.25 + 0.75 * near);
      vec2 dO = vec2(vFoc.x * dot(tilt, side) * 0.25, vFoc.y * dot(tilt, fwd) * (1.0 - 0.45 * uDusk)) * 0.3 * (1.0 - 0.85 * farK);
      // Near the eye the chop would shear the mirror into vertical slivers; there it is shifted
      // by the horizontal ripple bands instead.
      vec2 tB = rip + sl * 0.6 + fwd * band * 0.06;
      // Close to the eye a few metres of water span many rows of the mirror, so the swell's tilt
      // is eased there or it would stretch tall objects apart (a gap under the lantern).
      vec2 dB = vec2(vFoc.x * dot(tB, side) * 0.25, vFoc.y * dot(tB, fwd) * mix(0.2, 1.0, smoothstep(5.0, 60.0, dist))) * 0.3;
      vec2 ruv0 = ruv;
      ruv += mix(dS, mix(dO, dB, 1.0 - smoothstep(60.0, 400.0, dist)), chopK);
      // Churned water behind the boat scatters what little mirror is left into fragments.
      if (wk.brk > 0.002) ruv += (vec2(vnoise(q * 2.3 + uTime), vnoise(q * 2.3 - uTime + 4.0)) - 0.5) * 0.05 * wk.brk;
      // Inside a break band the facets look further up the scene (sky shows through a dark
      // reflection), the band's ends shifted sideways; the strokes jog the image up and down.
      ruv += vec2(brkB.z * brkB.x * 0.006, -brkB.x * (0.01 + 0.02 * grazing) - strokes * 0.006 - dabs * 0.004);
      // A broad tilt of the shallows could carry the image off the texture's side, where its edge
      // column smeared into a straight vertical seam: the sideways shift is capped, and the taps
      // fold back at the texture's sides (below) rather than clamping.
      ruv.x = ruv0.x + clamp(ruv.x - ruv0.x, -0.03, 0.03);
      // Beyond the mirrored horizon the texture holds only the underside of the sky dome (dark):
      // no tap may cross it, so the far water never picks up dark patches.
      vec4 rh = uReflMat * vec4(cameraPosition.x + V.x * 2e4, uReflY, cameraPosition.z + V.z * 2e4, 1.0);
      float hy = rh.y / rh.w - 0.002;
      // Brushed softness: taps down the screen, longer where the water is rougher, at grazing
      // angles and inside the break bands. A reflection also blurs with its distance from what it
      // mirrors: the far edge of a reflected hill (well below the mirrored horizon) blends into the
      // sky over tens of pixels, while the houses and the island at the waterline stay crisp.
      float farR = (1.0 - uNight) * grazing * smoothstep(0.06, 0.14, hy - ruv.y);
      // ...and its far edge wanders with large smooth noise, so no single contour runs across.
      float blurD = 0.0;
      if (farR > 0.001) {
        ruv.y += (vnoise(q * 0.012 + 7.0) - 0.5) * 0.035 * farR;
        blurD = 0.1 * (1.0 - uNight) * grazing * clamp(hy - ruv.y - 0.08, 0.0, 0.25) * (0.6 + 0.8 * vnoise(q * 0.02 + 3.0));
      }
      float span = (0.004 + 0.018 * clamp(rough * 5.0, 0.0, 1.0) + 0.012 * brkB.x) * (0.35 + 0.65 * grazing) * chopK + blurD;
      // Her own image is a soft painted band, never the half-res texture's stepped edges.
      span = max(span, 0.004 * wk.near);
      vec3 acc = vec3(0.0), mx = vec3(0.0);
      float ws = 0.0;
      float wph = vnoise(vec2(ruv.y * 70.0 + brkB.z, uTime * 0.8)) * 6.2831853;
      float wam = 0.0015 * chopK;
      vec3 skyFill = skyH * uWorldTint;
      // Taps jittered per pixel, so a wide blur is a smooth ramp and not five stacked steps.
      float tj = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) * 0.5 * smoothstep(0.002, 0.008, blurD);
      // Under about a texel of spread (steep views) one tap is the same image.
      int nT = span > 0.0025 ? ${ou?1:2} : 0;
      for (int i = -nT; i <= nT; i++) {
        float fi = float(i) * ${ou?`1.0`:`0.5`} + tj;
        float wob = sin(wph + fi * 2.7) * wam;
        vec2 tu = ruv + vec2(wob, fi * span);
        tu = vec2(1.0 - abs(1.0 - abs(tu.x)), min(tu.y, hy));
        vec4 c4 = textureLod(uRefl, clamp(tu, 0.001, 0.999), 0.0);
        // At night reflected land and roofs are a darker band than the sky they stand against.
        vec3 c = mix(skyFill, c4.rgb * (1.0 - 0.4 * nDim), clamp(c4.a, 0.0, 1.0));
        float w = 1.0 - 0.6 * abs(fi);
        acc += c * w; ws += w;
        mx = max(mx, c);
      }
      refl = acc / ws;
      float lift = dot(mx - refl, vec3(0.2126, 0.7152, 0.0722));
      // Only at night: at sunset the brightest tap would drag the sun's halo into needles.
      streak = max(mx - refl, 0.0) * smoothstep(0.35, 0.7, uNight) * smoothstep(0.012, 0.1, lift);
      // Under a low sun the mirror's darker parts (reflected land, the higher sky) sit a step below
      // the bright horizon they stand against, so the mirrored hills keep their weight.
      refl *= 1.0 - 0.2 * lowSun * smoothstep(0.02, 0.12, dot(skyFill - refl, vec3(0.2126, 0.7152, 0.0722)));
      // Night: only the lights (windows, lamps, the lantern) smear into long streaks toward the
      // eye, three to six times their own height, tapering away from the light; the dark
      // reflections of the hills and the island stay whole. The streaks break into dashes of
      // uneven length and gap from noise in log distance and azimuth, and wobble sideways.
      if (uNight > 0.35) {
        // Taps about one small light's height apart, so a window smears into one continuous
        // streak (no copies, no ladder) several times its own height.
        float sl2 = (0.08 + 0.09 * grazing) * max(chopK, 0.75);
        vec2 rq = q - cameraPosition.xz;
        float lr = log(max(length(rq), 1.0));
        float az = oAz(V);
        // Long dashes with uneven gaps (a few short breaks), not a row of short squiggles.
        float dn2 = vnoise(vec2(az * 30.0, lr * 3.2 - uTime * 0.4)) * 0.6 + vnoise(vec2(az * 60.0 + 3.0, lr * 8.0 + uTime * 0.7)) * 0.4;
        float lumR = dot(refl, vec3(0.2126, 0.7152, 0.0722));
        // Dim, broad light (the beams' haze in the mirror) is broken by the chop into uneven
        // patches with a few sparkles at their edges, never a smooth band or a chain of puffs.
        float bz = vnoise(q * 0.05 + vec2(uTime * 0.07, 0.0)) * 0.55 + vnoise(q * 0.17 - vec2(0.0, uTime * 0.11) + 4.0) * 0.3 + vnoise(q * 0.6 + 9.0) * 0.15;
        float bP = smoothstep(0.38, 0.62, bz);
        float bS = step(0.955, hash12(floor(gl_FragCoord.xy * 0.5) + floor(uTime * 3.0))) * smoothstep(0.2, 0.5, bz) * (1.0 - bP);
        float bBrk = 0.2 + 1.0 * bP + 1.6 * bS;
        // Whatever the mirror shows above the sky's own level (the beam haze, the pale tower)
        // breaks into those patches too.
        vec3 exS = max(refl - skyFill, 0.0);
        refl -= exS * (1.0 - mix(1.0, bBrk, 0.85)) * nK * (1.0 - 0.7 * uDusk);
        // Wide enough to take the window's anti-aliased rim too, or hollow frames are left behind.
        // Also the near-white lamp room: bright and not blue (the moon and the sky are). At dusk
        // the pale pink afterglow is no lamp: only what stands well above the sky's own level.
        float hk = smoothstep(0.06, 0.2, lumR) * max(smoothstep(-0.02, 0.05, refl.r - refl.b), smoothstep(0.3, 0.6, lumR) * step(refl.b, refl.r * 1.05)) * nK;
        hk *= mix(1.0, smoothstep(1.2, 1.7, lumR / max(dot(skyFill, vec3(0.2126, 0.7152, 0.0722)), 0.02)), uDusk);
        // Held at about the water's own mirror value, so the gaps in a light's streak are water,
        // never darker than the water round it.
        refl = mix(refl, min(refl, skyFill * 0.6), hk);
        // Every light the smear can pick up (windows, street and promenade lamps) stands on the
        // mainland, landward of x = -8; the lantern and the pier lamps have their own reflections
        // below. A mirrored ray that heads out to sea, or climbs too steeply to come down past the
        // highest light (90 m) before it reaches the land, finds none, so the taps are skipped:
        // most of the bay from the high views, everything looking out from the pier and the beach.
        // The bound is conservative: the taps' furthest reach toward the horizon (in mirror rows
        // over the focal length, so never less steep than the real ray), and a few degrees of
        // sideways wobble on the heading.
        float lV = max(length(V.xz), 1e-4);
        float dxm = V.x / lV + 0.06;
        float dC = q.x >= -8.0 ? 0.0 : (dxm > 0.02 ? (-8.0 - q.x) / dxm : 1e6);
        float tP = -V.y / lV;
        float dE = 2.0 * max(min(ruv.y + sl2 + 0.004, hy) - ruv0.y, 0.0) / vFoc.y;
        float tMin = tP - dE * (1.0 + tP * tP);
        vec3 sk = vec3(0.0);
        float exL = 1.0;
        if (tMin * (length(rq) + dC) < 90.0 + max(cameraPosition.y - uReflY, 0.0)) {
          // Taps closer together than a window is tall, so the smear is continuous: fewer would
          // print a ladder of window copies, and dithering them reads as hatching.
          vec3 lm = vec3(0.0);
          float lmB = 0.0, fB = 0.0, lcB = 0.0;
          float wph2 = vnoise(vec2(ruv.y * 22.0, uTime * 0.6 + az * 9.0)) * 6.2831853;
          for (int i = 0; i < 16; i++) {
            float fi = (float(i) + 0.5) / 16.0;
            float wob = sin(wph2 + fi * 4.3) * 0.002 * chopK * (0.5 + fi);
            vec2 tu = ruv + vec2(wob, fi * sl2);
            tu = vec2(1.0 - abs(1.0 - abs(tu.x)), min(tu.y, hy));
            vec3 c = textureLod(uRefl, clamp(tu, 0.001, 0.999), 0.0).rgb;
            float lc = dot(c, vec3(0.2126, 0.7152, 0.0722));
            // Lamps and windows are warm; the pale tower, the sky and the moon are not. Relative, as
            // a lamp's over-bright core is nearly white.
            float wm = max(smoothstep(0.04, 0.12, (c.r - c.b) / (c.r + 0.05)), smoothstep(0.9, 1.6, lc) * step(c.b, c.r * 1.02));
            vec3 ct = c * smoothstep(0.1, 0.3, lc) * wm * (1.0 - 0.4 * fi);
            float cl = dot(ct, vec3(0.2126, 0.7152, 0.0722));
            if (cl > lmB) { lmB = cl; fB = fi; lcB = lc; }
            lm = max(lm, ct);
          }
          float dash = smoothstep(0.24, 0.36, dn2 + 0.2 * brkB.x - 0.15 * brkB.y + 0.1 * strokes);
          // Dashes measured in log distance along the water (smooth down the streak), uneven lengths
          // and gaps from the noise, wider gaps further from the light. One field for every light, so
          // a lamp's dim rim and bright core break together (two would leave a hollow outline).
          float dashS = smoothstep(0.27 + 0.3 * fB, 0.38 + 0.3 * fB, vnoise(vec2(az * 22.0 + 5.0, lr * 9.0 - uTime * 0.5)) * 0.7 + 0.3 * vnoise(vec2(az * 47.0 + 9.0, lr * 23.0 + uTime * 0.9)));
          dash = mix(dashS, dash * dashS, 0.3);
          // Unbroken at the light itself: its own image stays whole, the gaps open further down.
          dash = max(dash, 1.0 - smoothstep(0.03, 0.15, fB));
          sk = max(lm - refl, 0.0);
          float skL = dot(sk, vec3(0.2126, 0.7152, 0.0722));
          // Capped first, dashed after, so the gaps stay gaps however bright the light.
          // Light, not paint: a warm glow added over the dark water, a bright soft-shouldered core
          // (never clipped), dark water in the gaps, fading down the streak.
          // Soft shoulder: the light's own falloff survives instead of a flat plateau, and the red
          // stays below where the tone curve would bleach it pink-grey.
          float lampK = smoothstep(1.2, 3.0, lcB);
          float skC = skL / (skL + mix(0.6, 3.0, lampK));
          float fade = (1.0 - 0.55 * fB) * (0.75 + 0.25 * vnoise(vec2(az * 140.0, ruv.y * 90.0)));
          // Lights far brighter than a window glow gold rather than grey: more gain, deeper orange.
          sk = mix(vec3(1.0, 0.55, 0.2) * 0.85, vec3(1.0, 0.5, 0.16) * 1.5, lampK) * skC * dash * fade;
          float dimK = 1.0 - smoothstep(0.2, 0.45, lcB);
          sk *= mix(1.0, bBrk, dimK);
          // The lighthouse lantern and the pier lamps get their own reflections below: they are left
          // out of the smear, which copied the lamp room's hard outline down the water as flat blocks
          // (and in the clear shallows, where the mirror is gone, left one floating on its own).
          vec2 tuB = vec2(ruv.x, min(ruv.y + fB * sl2, hy));
          vec2 asp = vec2(vFoc.y / vFoc.x, 1.0);
          vec4 luv = uReflMat * vec4(uLampPos, 1.0);
          if (luv.w > 0.0) {
            float rL = 0.5 * vFoc.y * 3.4 / max(distance(cameraPosition, uLampPos), 1.0);
            exL = smoothstep(rL * 0.7, rL * 1.5, length((tuB - luv.xy / luv.w) * asp));
          }
          for (int i = 0; i < 3; i++) {
            vec4 Lp = uPierLamps[i];
            if (Lp.w < 0.5) continue;
            vec4 puv = uReflMat * vec4(Lp.xyz, 1.0);
            if (puv.w <= 0.0) continue;
            float rP = 0.5 * vFoc.y * 0.8 / max(distance(cameraPosition, Lp.xyz), 1.0);
            exL = min(exL, smoothstep(rP * 0.7, rP * 1.5, length((tuB - puv.xy / puv.w) * asp)));
          }
        }
        // Replaces the brushed-taps streak, which has no dashes.
        streak = mix(streak, sk * exL, nK);

        // The lamps' reflections come from the water's own slopes: the facets that send a lamp's
        // light to the eye. A bright core where the lamp's image lies, and a long soft column
        // round it toward the eye and away, wobbling with the ripples and the chop and breaking
        // into dashes away from the core; the pier lamps also lay a soft warm pool on the water
        // round their feet. They thin out in the last half metre of depth, where the water shows
        // the sand rather than the sky, so nothing is cut off at the shore.
        vec3 Pw = vec3(vWPos.x, surfY, vWPos.z);
        vec2 mG = sl * 0.6 + (gU - rip) * 0.35;
        // A long, fairly narrow column (a lamp is no moon) and a small core, even on choppy water.
        float sgU = sqrt(resV * 0.5 + lostV);
        float sgG = 0.025 + 0.65 * sgU, sgC = 0.01 + 0.15 * sgU;
        float dashL = smoothstep(0.3, 0.52, dn2 + 0.12 * brkB.y - 0.1 * strokes);
        float shL = smoothstep(0.04, 0.45, hd + 0.25 * (vnoise(q * 0.12) - 0.5)) * (1.0 - s.foam) * (1.0 - 0.6 * s.brk);
        {
          vec3 Hl = normalize(normalize(uLampPos - Pw) - V + vec3(0.0, 1e-4, 0.0));
          vec2 el = -Hl.xz / max(Hl.y, 0.05) - mG;
          float ee = dot(el, el);
          float gL = exp(-ee / (2.0 * sgG * sgG)), cL = exp(-ee / (2.0 * sgC * sgC));
          float onL = smoothstep(0.0, 0.5, uBeam);
          lampCol = sqrt(sqrt(gL)) * onL * shL;
          lampAdd += vec3(1.0, 0.64, 0.3) * (0.16 * gL * mix(dashL, 1.0, cL) + 0.6 * cL) * onL;
        }
        for (int i = 0; i < 3; i++) {
          vec4 Lp = uPierLamps[i];
          if (Lp.w < 0.5) continue;
          vec3 toL = Lp.xyz - cameraPosition;
          float dL2 = dot(toL, toL);
          vec2 dq = q - Lp.xz;
          float dq2 = dot(dq, dq);
          // Past 300 m a pier lamp's column is a few pixels (it fades out from 200 m) and its pool
          // is gone 20 m from its foot: nothing left to draw.
          if (dL2 > 9e4 && dq2 > 400.0) continue;
          vec3 Hp = normalize(normalize(Lp.xyz - Pw) - V + vec3(0.0, 1e-4, 0.0));
          vec2 ep = -Hp.xz / max(Hp.y, 0.05) - mG;
          float ee = dot(ep, ep);
          float gP = exp(-ee / (2.0 * sgG * sgG)), cP = exp(-ee / (2.0 * sgC * sgC));
          float nearP = (1.0 - smoothstep(4e4, 9e4, dL2)) / (1.0 + dL2 / 3600.0);
          // A wide soft pool round the lamp's foot (the deck shades the water right under it).
          float pool = exp(-dq2 / 90.0) * (0.55 + 0.45 * bP);
          lampAdd += vec3(1.0, 0.6, 0.26) * ((0.14 * gP * mix(dashL, 1.0, cP) + 0.5 * cP) * nearP + 0.09 * pool);
        }
        lampAdd *= nL * shL;
      }
      // In the surf zone the breaking crests stand between the water and distant land, so the
      // shallows mirror only the sky.
      // At night the dark hills and roofs show across the top of the water instead.
      float surfK = (1.0 - smoothstep(2.0, 5.0, s.h)) * (1.0 - 0.95 * uNight);
      if (surfK > 0.0) {
        vec3 R = reflect(V, normalize(vec3(tilt.x * 0.4, 1.0, tilt.y * 0.4)));
        R.y = max(R.y, 0.02);
        refl = mix(refl, skyColor(normalize(R)) * uWorldTint, surfK);
      }
    } else {
      vec3 R = reflect(V, normalize(vec3(tilt.x * 0.4, 1.0, tilt.y * 0.4)));
      R.y = max(R.y, 0.02);
      refl = skyColor(normalize(R)) * uWorldTint;
    }
    // Churned water holds no image, but its broken facets still scatter the sky's broad colour,
    // so the boil stays in the scene's light (gold at a low sun) instead of the cool body.
    refl = mix(refl, skyH * uWorldTint, clamp(wk.brk * 1.2, 0.0, 1.0));
    vec3 reflRaw = refl;
    // The boat's own mirror image sits under her slightly darker and greyer, in her own hues: it
    // is not tinted by the sky's mirror colour nor washed into the blue water. It is found as the
    // mirror differing from the sky that mirror ray would see: against the horizon colour, a high
    // eye's mirrored zenith counted as her image over the whole box round the hull.
    float objR = 0.0;
    if (wk.near > 0.0) {
      vec3 R0 = reflect(V, vec3(0.0, 1.0, 0.0));
      vec3 skyE = mix(skyColor(normalize(vec3(R0.x, max(R0.y, 0.02), R0.z))), skyH, clamp(wk.brk * 1.2, 0.0, 1.0)) * uWorldTint;
      objR = wk.near * smoothstep(0.25, 0.45, length(reflRaw - skyE));
    }
    vec3 reflB = mix(vec3(dot(reflRaw, vec3(0.2126, 0.7152, 0.0722))), reflRaw, 0.8) * 0.8 / max(uWorldTint, vec3(0.05));
    float rl = dot(refl, vec3(0.2126, 0.7152, 0.0722));
    // In low sun the warmth comes from the bright sky in the mirror, not from the body; under a low
    // sun the preset's warm reflection tint is half neutral, as that sky is gold already.
    vec3 wRefl = mix(uWaterRefl, vec3(dot(uWaterRefl, vec3(0.3333))), 0.5 * lowSun);
    refl = mix(vec3(rl), refl, 1.15) * wRefl * mix(0.9, 0.68, nDim) * (1.0 + 0.12 * warmSky * (1.0 - lowSun));
    refl /= max(uWorldTint, vec3(0.05));
    // At dusk the dark mirrored hills and roofs take the deep water's blue-violet at their own value:
    // a soft darker band in twilight water, never a brown hole. The bright afterglow keeps its warmth.
    float rlD = dot(refl, vec3(0.2126, 0.7152, 0.0722));
    vec3 deepHue = mix(vec3(1.0), uWaterDeep / max(dot(uWaterDeep, vec3(0.2126, 0.7152, 0.0722)), 1e-3), 0.5);
    refl = mix(refl, rlD * deepHue, 0.6 * uDusk * (1.0 - smoothstep(0.08, 0.3, rlD)));
    refl = mix(refl, wCool(refl), 0.55 * (1.0 - smoothstep(0.3, 1.5, s.h)));
    refl = mix(refl, reflB, objR);
    float cosT = max(dot(-V, Nw), 0.0);
    // Offshore the balance is painted: the mirror takes over toward grazing angles, the water's
    // own colour looking down.
    // At night and in low sun the mirror carries more of the scene (sky gradient, hill and roof
    // silhouettes), so the water is never one flat field.
    float fres = mix(0.04 + 0.96 * pow(1.0 - cosT, 5.0), 0.06 + 0.9 * pow(1.0 - cosT, 3.0), chopK);
    // Under a low sun only a little: looking down the water shows its cool body, not the gold sky.
    fres = max(fres, 0.32 * uNight * max(chopK, 0.5 * offs) + 0.42 * warmSky * chopK * (1.0 - 0.6 * lowSun));
    // Wave faces and the churned surf zone show their own body; the clear shallows let the bed through.
    float rk = (1.0 - s.foam) * (1.0 - mix(0.85, 0.25, deepK) * clamp(length(sl) * 3.0, 0.0, 1.0)) * (1.0 - 0.75 * s.brk) * mix(0.6, 1.0, smoothstep(0.8, 4.0, s.h));
    // Water a few centimetres deep shows the sand rather than the sky, so the sea fades into the
    // beach's swash sheet with no seam.
    rk *= mix(0.04, 1.0, smoothstep(0.5, 1.4, hd + 0.3 * (vnoise(q * 0.12) - 0.5)));
    // Inside churned water the mirror is only that scattered sky, and weaker.
    rk *= 1.0 - 0.5 * wk.brk;
    // Under her image the blue body is greyed first: a part blend of red paint into blue water
    // would print violet.
    col = mix(col, vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), objR * 0.7);
    col = mix(col, refl, fres * 0.92 * rk);
    col = mix(col, reflB, objR * rk * 0.85);
    // Sun shadows cast near the boat (her own, a buoy's) darken the water body a shade, warm-violet,
    // never revealing anything brighter.
    // One bilinear 2x2 tap: the full PCF would bloat the whole sea shader for a soft tint.
    if (wk.near > 0.01 && uNight < 0.9 && uShadowOn > 0.5) {
      vec4 sc = uShadowMat * vec4(vWPos.x, surfY + 0.05, vWPos.z, 1.0) + vec4(uSunDir * 0.04, 0.0);
      vec3 sp = sc.xyz / sc.w;
      if (sp.x > 0.0 && sp.x < 1.0 && sp.y > 0.0 && sp.y < 1.0 && sp.z < 1.0) {
        vec2 tc = sp.xy / uShadowTexel - 0.5, ff = fract(tc), b0 = (floor(tc) + 0.5) * uShadowTexel;
        float z0 = sp.z - 0.0008;
        float l00 = step(z0, textureLod(uShadowMap, b0, 0.0).r), l10 = step(z0, textureLod(uShadowMap, b0 + vec2(uShadowTexel.x, 0.0), 0.0).r);
        float l01 = step(z0, textureLod(uShadowMap, b0 + vec2(0.0, uShadowTexel.y), 0.0).r), l11 = step(z0, textureLod(uShadowMap, b0 + uShadowTexel, 0.0).r);
        float shd = (1.0 - mix(mix(l00, l10, ff.x), mix(l01, l11, ff.x), ff.y)) * wk.near * (1.0 - uNight);
        col *= mix(vec3(1.0), vec3(0.78, 0.7, 0.76), shd);
      }
    }
    // Her own shadow comes from her map (she is not in the bay's): wading, or beside the skiff.
    if (uCharShadowOn > 0.5 && uNight < 0.9) {
      float shc = (1.0 - charShadow(vec3(vWPos.x, surfY + 0.02, vWPos.z))) * (1.0 - uNight);
      col *= mix(vec3(1.0), vec3(0.78, 0.7, 0.76), shc);
    }
    // The troughs and darker strokes keep the cool body, so warm water never reads as sand.
    col = mix(col, coolBody * 0.9, (0.35 + 0.2 * lowSun) * warmSky * clamp(smoothstep(0.1, 0.7, -s.swell) * offs + 0.3 * brkB.x, 0.0, 1.0) * rk);
    // Under a low sun the chop's facets turned to the eye mirror the higher, cooler sky: painted as
    // slate and blue-green strokes between the gold of the facets that mirror the low sky, so the
    // sea is never one milky field (the far band, where the chop is too fine to draw, stays gold).
    vec3 coolSky = mix(coolBody, uSkyZenith * 0.95 / max(uWorldTint, vec3(0.05)), 0.6);
    // Each face shaded within: coolest where it turns most to the eye, so no face is one flat fill.
    col = mix(col, coolSky, 0.85 * lowSun * chopK * smoothstep(0.15, 0.85, tone) * mix(0.6, 1.0, smoothstep(0.6, 1.8, tv)) * rk * (1.0 - 0.5 * wCr));
    // ...and the gold between them carries the ripple strokes and the swell's lit and shaded faces,
    // so no large patch is uniform.
    col *= 1.0 + lowSun * chopK * rk * (0.16 * (bn - 0.5) * nearK + 0.06 * s.swell * offs) * (1.0 - farK);
    // Thin ripple lines of the break bands catch a little more light, broken along their length.
    col *= 1.0 + 0.08 * brkB.y * rk * smoothstep(0.35, 0.6, vnoise(q * 0.21 + 3.0));
    // Night: broad moonlit and sky-lit swells of tone over the water body.
    col *= 1.0 + uNight * chopK * (0.35 * (vnoise(q * 0.006 + uTime * 0.01) - 0.5) + 0.12 * s.swell * offs - 0.1 * tone);
    // Far off the sea is one smooth band brightening toward the horizon, taken from the sky.
    float hK = smoothstep(0.06, 0.004, -V.y) * smoothstep(150.0, 700.0, dist) * offs;
    col = mix(col, mix(col, skyH * uWaterRefl * mix(0.82, 0.6, nDim), 0.5 + 0.4 * smoothstep(0.03, 0.004, -V.y)), hK);
    // Lights stretched by the ripples are bright facets, not a faint mirror: they read at any angle.
    // Lit windows streak right up to the shore: only foam and broken surf hide them.
    // Light, not lit surface: undo the world tint applied later, or the warm streaks go tan-grey.
    vec3 stA = streak * uWaterRefl * (1.0 - s.foam) * (1.0 - 0.5 * s.brk) * 1.1 / max(uWorldTint, vec3(0.05));
    col += stA + lampAdd / max(uWorldTint, vec3(0.05));
    // Painted ripple marks: dark ones show more of the water body, light ones catch more sky.
    // Painted chop marks and near strokes are darker or lighter versions of the local colour
    // (never a fixed grey): dark ones a shade deeper, light ones lifted toward the sky they catch.
    // Light ones only a little above the local value (they never paint the sky over a reflection).
    // Under a low sun the dark ones are the cool body showing through the warm mirror.
    float mD = (0.2 * max(dabs, 0.0) + 0.24 * max(strokes, 0.0) + 0.12 * max(farM, 0.0)) * (1.0 - s.foam);
    float mL = (0.15 * max(-dabs, 0.0) + 0.18 * max(-strokes, 0.0) + 0.1 * max(-farM, 0.0)) * (1.0 - s.foam);
    col = mix(col, coolSky * 0.9, clamp(mD * 2.2 * lowSun, 0.0, 1.0));
    col *= (1.0 - mD) * (1.0 + mL);

    // The lighthouse beams' wedge on the water, and the facet slope that mirrors the lamp into the
    // eye (its sparkles come from the same pass over the facet cells as the glitter below).
    float bk = 0.0, sb = 0.03;
    vec2 sHb = vec2(100.0);
    if (uBeam > 0.0) {
      vec2 rel = q - uLampPos.xz;
      float rlen = length(rel);
      vec2 rd = rel / max(rlen, 1e-3);
      float al = dot(rd, uBeamDir);
      float cr = dot(rd, vec2(-uBeamDir.y, uBeamDir.x)) * sign(al);
      // Uneven in both directions (2D noise over the water), so the edge never wiggles regularly.
      float wob = 0.03 * (vnoise(q * 0.018 + vec2(uTime * 0.05, 0.0)) - 0.5) + 0.012 * (vnoise(q * 0.07 + 5.0) - 0.5);
      // A soft feathered wedge (no hard edge), brightest along its axis, its rims eaten unevenly,
      // fading along its length well before it can lay one long grey band across the bay.
      float cx = abs(cr + wob);
      float bw = 0.085 * (0.75 + 0.5 * vnoise(q * 0.025 + 11.0));
      float wedge = exp(-cx * cx / (2.0 * bw * bw)) * smoothstep(0.5, 0.9, abs(al));
      wedge *= mix(1.0, smoothstep(0.25, 0.65, vnoise(q * 0.09 + vec2(0.0, uTime * 0.1))), smoothstep(0.4, 1.4, cx / bw));
      bk = wedge * smoothstep(14.0, 60.0, rlen) * exp(-rlen / 170.0);
      vec3 Hb = normalize(normalize(uLampPos - vWPos) - V + vec3(0.0, 1e-4, 0.0));
      sHb = -Hb.xz / max(Hb.y, 0.05);
      sb = sqrt(resV + lostV) * 1.4 + 0.03;
    }

    // Glitter path under the sun or moon: a broken column of flat painted dabs. Each wave facet
    // flashes when it mirrors the light into the eye, so the column is as wide as the water is
    // rough (the chop, its gusts and each preset's spread) and follows the swell's tilt.
    vec3 Ld = normalize(uGlintDir);
    vec3 H = normalize(Ld - V);
    vec2 sH = -H.xz / max(H.y, 0.05);
    // Under a low sun the facets that send it to the eye near the viewer would have to be
    // steeper than the chop; the path is painted on down to the foreground instead.
    float lowL = 1.0 - smoothstep(0.1, 0.45, Ld.y);
    vec2 sH0 = sH;
    sH -= fwd * dot(sH, fwd) * 0.8 * lowL;
    float lightUp = smoothstep(-0.02, 0.04, Ld.y);
    float spread = uGlintShape.x / 0.15;
    // The column narrows toward the horizon and widens toward the eye.
    float colW = 0.55 + 0.45 * smoothstep(0.0, 0.14, -V.y) + 0.35 * lowL * smoothstep(0.05, 0.4, -V.y);
    float sigT = mix(uGlintShape.x, sqrt(resV * 0.5 + lostV) * spread * 2.6 + 0.02, deepK) * colW;
    // The wake's slopes fan out from the boat; tilting the broad path and glow with them draws
    // bright rays from the stern, so only the facets below follow them.
    vec2 dH = sH - (sl - wk.grad * 1.35) * 0.6;
    float path = exp(-dot(dH, dH) / (2.0 * sigT * sigT)) * lightUp;
    // A soft glow under the low sun or the moon, tinted by the light (pale gold, orange-pink).
    float glowS = sigT * 2.4;
    float glow = exp(-dot(dH, dH) / (2.0 * glowS * glowS)) * lightUp * chopK;
    vec3 gCol = mix(uGlintCol, uGlintCol * mix(vec3(1.0), sunHue, 0.6), warmSky);
    // Shallows: the old soft dashes.
    float dn = 0.0;
    if (path > 0.04) {
      // A frame fixed for the whole frame (the camera heading): one turning with each pixel's view
      // sweeps the world position across the noise and draws radial needles.
      vec2 cf = normalize(-vec2(viewMatrix[0][2], viewMatrix[2][2]) + 1e-5);
      vec2 sq = vec2(dot(q, vec2(-cf.y, cf.x)), dot(q, cf)) / (1.5 + dist * 0.012);
      dn = vnoise(sq * vec2(0.7, 1.8) + vec2(uTime * 0.4, -uTime * 0.8)) * 0.65
         + vnoise(sq * vec2(1.5, 3.2) + vec2(-uTime * 0.5, uTime * 0.45) + 5.0) * 0.35;
      float th = 1.0 - path * 0.32;
      dn = smoothstep(th, th + 0.07, dn) * smoothstep(0.04, 0.3, path) * 1.8 * path;
    }
    // The path itself: a dense broken column of short flat flecks, each a pixel or two high and a
    // few to a dozen wide (sub-cells of the far marks' view-anchored rows, so they keep their
    // on-screen size and never shimmer), lit at random as the facets turn, more of them where the
    // path is stronger. Hard-edged: no radial falloff, so nothing reads as a soft disc.
    float pd = 0.0, pdM = 0.0;
    if (deepK > 0.0 && path > 0.04) {
      vec2 sf = fract(fmF) * vec2(4.0, 3.0);
      vec2 sc = fmId * vec2(4.0, 3.0) + floor(sf);
      vec2 sid = sc + floor(uTime * 2.5 + hash12(sc) * 7.0) * vec2(17.0, 31.0);
      vec2 f = fract(sf), sA = fmA * vec2(4.0, 3.0) + 1e-4;
      float hL = hash12(sid + 0.7), hY = hash12(sid + 4.1);
      float len = 0.25 + 0.6 * hL, x0 = (1.0 - len) * hash12(sid + 9.3);
      float th = mix(0.3, 0.55, step(0.6, hY)), y0 = (1.0 - th) * fract(hY * 5.3);
      float fl = smoothstep(x0 - sA.x, x0 + sA.x, f.x) * (1.0 - smoothstep(x0 + len - sA.x, x0 + len + sA.x, f.x))
               * smoothstep(y0 - sA.y * 0.5, y0 + sA.y * 0.5, f.y) * (1.0 - smoothstep(y0 + th - sA.y * 0.5, y0 + th + sA.y * 0.5, f.y));
      pd = fl * step(hash12(sid + 2.3), clamp(path * 1.3, 0.0, 0.8)) * (0.55 + 0.45 * hash12(sid + 5.9)) * (1.0 - 0.5 * wCr);
      // The few flecks a resolved facet near the eye may light: one to three, not a disc.
      pdM = fl * step(hash12(sid + 6.6), 0.35);
    }
    // Open water: resolved facets near, stochastic facets in view-anchored cells further out. One
    // pass over the cells serves the sun or moon path and the lighthouse lamp (column and beams).
    float glit = 0.0, lampG = 0.0;
    bool gA = deepK > 0.0 && path > 0.04;
    // Only where its sparkles can show: the column's outer skirt and the beams' faint rims (a large
    // share of the bay from the high views) skip the cell pass.
    bool gB = deepK > 0.0 && (bk > 0.02 || lampCol * nL > 0.1);
    if (gA || gB) {
      // Where the chop is all too fine to draw there are no resolved facets.
      float gN = 0.0;
      if (gA && lostF < 0.97) {
        vec2 e2 = sl * 0.6 + gC * spread - sH0;
        float rN = sigR * spread * 0.22 + 0.003;
        float aN = fwidth(length(e2)) + 1e-4;
        // Broken into the path's flecks so the resolved facets never draw continuous slope
        // contours or a round blob.
        gN = (1.0 - smoothstep(rN - aN, rN + aN, length(e2))) * pdM;
      }
      // Every facet is a mix of the drawn chop and finer ripples, so the cells sit on the chop.
      float sigF = sqrt(resV * 0.5 + lostV) * spread * 2.6 + 0.02;
      vec2 gF = oFanGlint2(fanD, uTime, sl * 0.6 + gC * spread * 0.6, gA ? sH : vec2(100.0), sigF, sigF, sl * 0.6, gB ? sHb : vec2(100.0), sb, sb * 1.1);
      // The glassy slick behind the boat holds a smooth, unbroken streak of light instead.
      glit = max(gN * 0.6 * (1.0 - lostF), gF.x) * (1.0 - 0.6 * wk.slick) * (1.0 - 0.5 * wCr);
      lampG = gF.y;
    }
    // Under a low sun the path is crisp broken sparkle dabs over a gentle glow: the dabs brighter and
    // near-white, the sheen and the glow held down so the dabs outshine them (and the paint filter
    // keeps them), and capped below the blown white that the bloom would smear into a soft column.
    float glitter = mix(dn, glit * (1.6 + 1.2 * lowSun) + pd * (1.1 + 1.1 * lowSun) * (1.0 - 0.5 * uNight) + dn * 0.6, deepK) + path * uGlintShape.y * (1.0 - 0.6 * lowSun);
    // No sun flakes on the boat's own mirror image or right round her, where a lone white dab
    // reads as a stray scrap floating off the hull.
    float gk = uGlint * lightUp * (1.0 - s.foam) * mix(0.35, 1.0, smoothstep(0.8, 4.0, s.h)) * (1.0 - wk.brk) * (1.0 - objR * rk) * (1.0 - 0.6 * max(objR, wk.contact));
    // Never a blown white with a bloom halo under a high sun; the low sun's path may burn brighter.
    vec3 gAdd = mix(gCol, vec3(1.0, 0.97, 0.9), 0.4 * lowSun) * glitter * gk;
    gAdd *= min(1.0, mix(0.3, mix(4.0, 1.9, lowSun), max(lowL, uNight)) / max(max(gAdd.r, max(gAdd.g, gAdd.b)), 1e-4));
    col += gAdd;
    col += gCol * glow * gk * (0.05 + 0.32 * warmSky * (1.0 - 0.65 * lowSun) + 0.1 * uNight);
    // The lighthouse lamp's own sparkles in its column on the water.
    col += vec3(1.0, 0.72, 0.42) * lampG * lampCol * nL * smoothstep(0.1, 0.25, lampCol * nL) * 0.9 / max(uWorldTint, vec3(0.05));

    // Foam: white water of the breaking waves, surf on the rocks, and a skirt of surf where the
    // swell meets the island and headland shores (the beach has its own bores and swash).
    // The rocks stand in shallow water: the deep sea skips the loop over them.
    float rf = s.h < 12.0 ? rockFoam(q, s.dir, s.pulse, uTime, px) : 0.0;
    float skirt = (1.0 - smoothstep(0.15, 3.2, s.h)) * smoothstep(-0.3, 0.05, s.h) * (0.45 + 0.75 * s.pulse) * offBeach;
    skirt *= 0.6 + 0.8 * vnoise(q * 0.12 + vec2(0.0, uTime * 0.05));
    // Thick on shores facing the swell, a thin trickle in the lee.
    skirt *= mix(0.2, 1.5, smoothstep(-0.5, 0.6, dot(wDir(0), s.up))) * mix(0.5, 1.0, s.expose);
    // Every island and headland waterline keeps a thin broken wash, even in the lee.
    skirt = max(skirt, (1.0 - smoothstep(0.05, 0.9, s.h)) * smoothstep(-0.3, 0.02, s.h) * offBeach * (0.35 + 0.5 * vnoise(q * 0.3 + vec2(uTime * 0.2, 0.0))) * (0.6 + 0.5 * s.pulse));
    // Far off a waterline a metre wide is less than a pixel: the island and headland skirts are
    // held to a few pixels of broken foam, measured in screen space from the depth's slope.
    float pxd = s.h / max(fwidth(s.h), 1e-4);
    float skPx = 0.0;
    if (px > 0.06 && pxd < 6.0 && s.h < 3.0) {
      skPx = (1.0 - smoothstep(2.0, 5.5, pxd)) * smoothstep(-0.2, 0.02, s.h) * offBeach * smoothstep(0.06, 0.25, px);
      skPx *= smoothstep(0.3, 0.6, vnoise(q * 0.07 + vec2(uTime * 0.12, 0.0)) + 0.25 * s.pulse) * 0.6 + 0.4 * vnoise(q * 0.3 + 5.0);
      skirt = max(skirt, skPx);
    }
    // The island's own shore is too steep for the smoothed depth field, so its skirt is measured
    // from the island's outline: a few pixels of broken surf wherever it meets the water.
    {
      vec2 di = q - vec2(${V.x.toFixed(1)}, ${V.z.toFixed(1)});
      float lI = length(di);
      // One pixel's footprint across the outline, from the camera geometry: fwidth jumps from
      // pixel to pixel at a grazing view.
      vec2 uI = di / max(lI, 1e-3);
      float hM = length(dqx);
      float dM = hM * dist / max(cameraPosition.y - uReflY, 0.3);
      float fI = max(abs(dot(fwd, uI)) * dM + abs(dot(side, uI)) * hM, 1e-3);
      // At a grazing view one pixel row spans metres, so the band is held in pixels, not metres.
      if (lI - ${(uu*1.21).toFixed(1)} < min(80.0, 40.0 * fI + 0.6)) {
        float an = atan(di.y, di.x);
        float dI = lI - ${uu.toFixed(2)} * (1.0 + 0.14 * sin(3.0 * an + 1.0) + 0.07 * sin(7.0 * an + 2.2));
        float pI = (dI - 0.6) / fI;
        // Lumpy where the swell meets the shore, a thinner wash in the lee, and the band
        // breathes with the swell.
        float exI = smoothstep(-0.4, 0.7, dot(wDir(0), -di / lI));
        // Uneven lumps (noise, not a regular ripple): narrow wash in the lee, bulging surf on the
        // exposed side, a ragged outer edge, and gaps where the band breaks.
        // Its angular noise is held to its mean once a cell is under a couple of pixels along the
        // shore (far off they speckle the waterline); tI is the pixel's footprint along it, in radians.
        float tI = (abs(dot(fwd, vec2(-uI.y, uI.x))) * dM + abs(dot(side, vec2(-uI.y, uI.x))) * hM) / max(lI, 1.0);
        float lumpI = mix(vnoise(vec2(an * 18.0, uTime * 0.25)), 0.5, smoothstep(0.2, 0.5, 18.0 * tI)) * 0.65
                    + mix(vnoise(vec2(an * 47.0 + 3.0, uTime * 0.4)), 0.5, smoothstep(0.2, 0.5, 47.0 * tI)) * 0.35;
        float wI = mix(7.0, 15.0, exI) * (0.4 + 1.5 * lumpI * (0.6 + 0.8 * exI)) * (0.9 + 0.2 * s.pulse);
        wI *= 0.8 + 0.4 * mix(vnoise(vec2(an * 90.0, pI * 0.4 + uTime * 0.5)), 0.5, smoothstep(0.2, 0.5, 90.0 * tI));
        float sI = (1.0 - smoothstep(wI * 0.6, wI, pI)) * smoothstep(-7.0, -3.0, dI);
        sI *= smoothstep(0.18, 0.42, mix(vnoise(vec2(an * 34.0 + 5.0, pI * 0.12 - uTime * 0.3)), 0.5, smoothstep(0.2, 0.5, 34.0 * tI)) + 0.25 * exI + 0.2 * s.pulse);
        // Wet, shadowed water right at the rock: the sky the waves lift into view there would
        // otherwise read as one even pale line, and the foam lumps show against it.
        float cI = (1.0 - smoothstep(0.5, 4.0, pI)) * smoothstep(-7.0, -3.0, dI);
        col *= 1.0 - 0.45 * cI;
        skPx = max(skPx, sI);
        skirt = max(skirt, sI);
      }
    }
    vec2 fq = q - s.dir * uTime * 0.5;
    float fskirt = wLace(fq * 0.9, skirt, 9.0, px);
    float frock = wLace(vec2(dot(q, s.dir) - uTime * 0.6, dot(q, vec2(-s.dir.y, s.dir.x))) * 1.2, clamp(rf * 1.6, 0.0, 1.0), 5.0, px);
    // Lace a few pixels wide is mostly holes: the far skirt keeps its broken body.
    float foam = max(max(s.foam, max(frock, fskirt)), skPx * 0.8);
    // Sparse whitecaps offshore, as fits a light breeze: a short crest spills in a gust, then
    // thins into a streak drifting downwind and fades. One per cell at most, so a few in view.
    // Irregular sizes and lifetimes, a broken crest of two or three ragged dabs, a short trail
    // left upwind as the crest runs on, fewer near the eye and fading out with distance.
    float wcK = deepK * smoothstep(30.0, 90.0, dist) * (1.0 - smoothstep(500.0, 1300.0, dist));
    if (wcK > 0.01) {
      vec2 f = vec2(dot(q, O_WIND), dot(q, vec2(-O_WIND.y, O_WIND.x)));
      vec2 cs = vec2(34.0, 26.0);
      vec2 cid = floor(f / cs);
      vec2 fl = f - cid * cs;
      float per = 5.0 + 8.0 * hash12(cid + 3.0);
      float cyc = uTime / per + hash12(cid + 17.0) * 13.0;
      float n = floor(cyc), life = fract(cyc);
      vec2 hid = cid + n * vec2(1.37, 2.71);
      if (hash12(hid + 0.3) < 0.07 + 0.12 * smoothstep(0.8, 1.3, gust)) {
        float sz = 0.45 + 1.1 * hash12(hid + 2.2) * hash12(hid + 4.4);
        vec2 c = vec2(6.0 + 14.0 * hash12(hid + 5.1), 6.0 + 12.0 * hash12(hid + 8.3));
        float run = life * per * 0.5;
        vec2 d = fl - c - vec2(run, 0.0);
        float L = (1.0 + 2.2 * hash12(hid + 6.6)) * sz;
        float grow = smoothstep(0.0, 0.08, life), die = 1.0 - smoothstep(0.08, 0.5, life);
        // The crest: ragged dabs strung along it, gaps between them.
        float rag = vnoise(vec2(d.y * 1.6 / sz, d.x * 2.2) + n * 3.1) - 0.5;
        float along = d.y / L;
        // Far off (a few pixels per metre) the crest thins and splits into more, shorter dashes.
        float fk = smoothstep(0.08, 0.35, px);
        float seg = 0.5 + 0.5 * sin(along * (3.0 + 3.0 * hash12(hid + 9.9)) * mix(1.0, 1.7, fk) + hash12(hid + 1.1) * 6.28);
        // Two or three uneven dabs with soft ragged rims and patchy tone inside, never a solid
        // white oval.
        float crest = length(vec2(along, (d.x + 0.1) / (0.35 * sz * mix(1.0, 0.45, fk)))) + rag * 0.7 - seg * mix(0.6, 1.1, fk);
        float inner = 0.5 + 0.5 * vnoise(vec2(d.y * 1.3 / sz, d.x * 2.0) + n * 1.7 + 3.0);
        float dens = (1.0 - smoothstep(0.2, 0.9, crest)) * grow * die * inner;
        // The trail: thin broken streaks behind the crest, dissolving as they age.
        float back = -d.x;
        float tl = (1.0 + 4.0 * hash12(hid + 3.7)) * sz * smoothstep(0.0, 0.4, life);
        float trail = smoothstep(-0.2, 0.3, back) * (1.0 - smoothstep(tl * 0.5, tl, back))
                    * (1.0 - smoothstep(0.4, 1.0, abs(along) + rag * 0.4))
                    * mix(smoothstep(0.45, 0.75, vnoise(vec2(d.y * 2.4 / sz, back * 0.7) + n)), 0.2, smoothstep(0.15, 0.5, px))
                    * (1.0 - smoothstep(0.3, 1.0, life)) * 0.75;
        dens = max(dens, trail) * wcK;
        // Lumps sized to the crest itself, so far off, where the lace is solid, a cap is still
        // three or four broken dabs and never one smooth oval.
        float lump = vnoise(vec2(along * 4.0, d.x / (0.32 * sz)) + n * 5.3 + cid * 1.7) + 0.12 * rag;
        dens *= smoothstep(0.38, 0.52, lump + 0.2 * seg - 0.1);
        vec2 lp = vec2(f.y * 1.1, (f.x - run) * 1.4) + cid * 7.3;
        // Held below full white: a far cap stays a soft off-white, with no bloom round it. None
        // right round the boat, where a lone cap reads as a scrap of her own foam cast adrift.
        foam = max(foam, wLace(lp, dens, 3.0 + mod(n, 17.0), px) * mix(0.8, 0.55, smoothstep(0.1, 0.5, px)) * (1.0 - smoothstep(0.35, 1.0, px)) * (1.0 - wk.near));
      }
    }
    // Foam round the buoys.
    float bRing, bDark;
    float bf = buoyFoam(q, uTime, dqx, dqy, px, bRing, bDark);
    if (bf > 0.02) foam = max(foam, max(wLace((q - O_WIND * uTime * 0.25) * 1.7, clamp(bf, 0.0, 1.0), 21.0, px), clamp(bf, 0.0, 1.0) * 0.7 * smoothstep(0.04, 0.15, px)));
    col *= 1.0 - 0.3 * bDark;
    col = mix(col, refl * 1.1 + 0.04, bRing * 0.45 * (1.0 - smoothstep(0.05, 0.25, px)));
    // Pier posts: a thin broken collar where each stands in the water, swelling as the swell
    // passes, and the darker wet water hugging it. The bents are evenly spaced, so the nearest
    // pair is found directly.
    {
      vec2 pq = q - vec2(${Gi.x0.toFixed(2)}, ${H.z.toFixed(2)});
      if (abs(pq.y) < 3.5 && pq.x > -2.0 && pq.x < ${((Gi.n-1)*Gi.step+2).toFixed(1)} && s.h > 0.05 && px < 0.5) {
        float k = clamp(floor(pq.x / ${Gi.step.toFixed(2)} + 0.5), 0.0, ${(Gi.n-1).toFixed(1)});
        vec2 d = vec2(pq.x - k * ${Gi.step.toFixed(2)}, abs(pq.y) - ${Gi.dz.toFixed(2)});
        float L = length(d) - ${(Gi.r*1.08).toFixed(3)};
        float an = atan(d.y, d.x);
        float w = (0.12 + 0.2 * s.pulse) * (0.6 + 0.8 * vnoise(vec2(an * 2.3 + k * 3.7 + sign(pq.y) * 5.0, uTime * 0.7)));
        float collar = exp(-max(L, 0.0) / w) * smoothstep(-0.04, 0.03, L) * smoothstep(0.05, 0.5, s.h);
        float fade = 1.0 - smoothstep(0.12, 0.5, px);
        foam = max(foam, wLace(q * 2.1, clamp(collar * 1.2, 0.0, 1.0), 13.0, px) * 0.85 * fade);
        col *= 1.0 - 0.28 * exp(-max(L, 0.0) / 0.45) * smoothstep(0.05, 0.5, s.h);
      }
    }
    // The last half metre of depth hands over to the beach's swash foam, so the lace carries on
    // across the waterline instead of stopping at it.
    float hA = 0.02 + max(-u, 0.0) * 0.07;
    if (uBand > 0.5 && hA < 0.6 && s.rock < 0.2) {
      WSwash sw = wSwash(q, -s.h, uTime, px);
      foam = mix(sw.foam, foam, max(smoothstep(0.15, 0.6, hA), smoothstep(0.0, 0.2, s.rock)));
    }
    // The wake: painted crest tone, the dark water against the hull, then its foam. Under a low sun
    // the crest lines catch the sun's warmth and stand well above the gold water, the faces turned
    // away a shade darker: the fan inside the near arm read no brighter than the chop, so a
    // crossing boat trailed one line instead of a V.
    float cG = mix(0.2, 0.38, smoothstep(0.1, 0.8, pxM)) * (1.0 - 0.5 * farK);
    float cP = max(wk.crest, 0.0), cN = min(wk.crest, 0.0);
    col *= (1.0 + cP * mix(cG, max(cG, 0.42), lowSun) + cN * cG * (1.0 + 0.3 * lowSun)) * (1.0 - 0.22 * wk.contact);
    col = mix(col, col * mix(vec3(1.0), sunHue * 1.15, 0.6), lowSun * clamp(cP * 1.5, 0.0, 1.0) * (1.0 - 0.5 * farK));
    // Seen low across the water the glassy slick reads as a lane: a shade darker and deeper than the
    // sparkling chop by day (calm water mirroring a clear sky, never a pale sheet), a little paler
    // under the moon.
    col *= 1.0 + wk.slick * max(grazing, 0.35) * mix(-0.3, 0.2, uNight);
    col *= mix(vec3(1.0), vec3(0.92, 0.96, 1.04), clamp(wk.slick * 1.3, 0.0, 1.0) * (1.0 - uNight) * (1.0 - lowSun));
    float foamW = step(foam, wk.foam) * step(0.002, wk.foam);
    foam = max(foam, wk.foam);
    if (foam > 0.002) {
      vec3 Nf = normalize(Nw + vec3(0.0, 1.2, 0.0));
      vec3 fc = wFoamColor(normalize(Nf - vec3(0.0, 0.3 * s.crest, 0.0)), q, col, path);
      // Wake foam is lit by the scene: the low sun's warmth and a broken lit-and-shaded tone through
      // its clumps by day; under the moon a dim cool grey lace a step above the dark water (about a
      // quarter of the day's contrast, so it still reads beside the boat). Its lace lets the water
      // show through, more so at night.
      if (foamW > 0.5) {
        float ft = 0.8 + 0.2 * vnoise(q * 1.9 + vec2(uTime * 0.25, 3.0));
        fc = mix(fc * mix(vec3(1.0), sunHue, 0.45 * warmSky) * ft, mix(col, fc * vec3(0.92, 0.97, 1.08), 0.62), uNight);
      }
      col = mix(col, fc, foam * mix(1.0, mix(0.88, 0.7, uNight), foamW));
    }

    // Lighthouse beams sweeping over the water (the wedge found above): as each turns, a long soft
    // band of light fans out across the bay from the island, and the wave facets inside it catch
    // the lamp as sparkles. Most of a beam's light grazes past the water, so seen from high above
    // little more than its sparkles shows.
    if (bk > 0.002) {
      // Broken up by the chop like the moon path: the facets turned to the lamp catch more.
      // Feathered patches of light with gaps between, not lines: no term here follows the chop's
      // tone contours.
      float bnz = vnoise(q * 0.03 + uTime * 0.05) * 0.6 + vnoise(q * 0.11 - uTime * 0.08 + 3.0) * 0.4;
      float br = 0.1 + 0.9 * smoothstep(0.3, 0.8, bnz) - 0.15 * dabs;
      float hiK = 1.0 - 0.7 * smoothstep(8.0, 60.0, cameraPosition.y - uReflY);
      col += vec3(1.0, 0.86, 0.6) * uBeam * bk * (0.4 * br * hiK + 1.2 * lampG * smoothstep(0.02, 0.06, bk) + 0.3 * foam);
    }
    col = applyFog(col, vWPos);
    // The far sea melts into the horizon haze: sky and sea meet at a soft light line.
    col = mix(col, skyH, smoothstep(1800.0, 3800.0, dist) * 0.85);
    gColor = vec4(safe3(col), 1.0);
    vec3 vn = normalize((viewMatrix * vec4(Nw, 0.0)).xyz);
    if (badF3(vn)) vn = vec3(0.0, 0.0, 1.0);
    gNormal = vec4(vn.xy * 0.5 + 0.5, uId / 32.0, 0.0);
  }`,_u=`
  layout(location = 1) out vec4 gNormal;
  uniform float uId;
  uniform float uBand;
  in vec3 vWPos;
  in vec2 vFoc;
  ${lu}
  void main(){
    if (uBand < 0.5) {
      float u = vWPos.x - coastRoadX(vWPos.z) - coastWaterU(vWPos.z);
      if (vWPos.z > ${cu.z0.toFixed(1)} && vWPos.z < ${cu.z1.toFixed(1)} && u > ${(cu.outer+.4).toFixed(1)}) discard;
    }
    // Reads every varying, so the vertex stage (and the depth it lands on) is built as for colour.
    if (vFoc.x < -1e30) discard;
    vec3 vn = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
    gNormal = vec4(vn.xy * 0.5 + 0.5, uId / 32.0, 0.0);
  }`,vu={value:Sl()};function yu(e){let t=new Be({glslVersion:g,uniforms:{...A,...Ll,...Jt,...Ql,...au,uRocks:vu,uBuoys:Jl,uGridO:fu,uBand:{value:+!!e},uId:{value:F.water},uMask:{value:0}},vertexShader:hu,fragmentShader:gu});return t.userData.normalFS=_u,t}function bu(e,t,n){let r=[],i=Math.max(1,Math.round((t-e)/n));for(let n=0;n<i;n++)r.push(e+(t-e)*n/i);return r}function xu(){let e=k.seaMesh,t=[...bu(cu.outer,-80,3*e),...bu(-80,-45,.8*e),...bu(-45,cu.inner,.3*e),cu.inner],n=[...bu(cu.z0,cu.z1,.8*e),cu.z1],r=t.length,i=n.length,a=new Float32Array(r*i*3);for(let e=0;e<i;e++){let i=n[e],o=M(i)+Jr(i);for(let n=0;n<r;n++){let s=e*r+n;a[s*3]=o+t[n],a[s*3+1]=-3,a[s*3+2]=i}}let o=new Uint32Array((r-1)*(i-1)*6),s=0;for(let e=0;e<i-1;e++)for(let t=0;t<r-1;t++){let n=e*r+t,i=n+1,a=n+r,c=a+1;o[s++]=n,o[s++]=a,o[s++]=i,o[s++]=i,o[s++]=a,o[s++]=c}let c=new Te;c.setAttribute(`position`,new f(a,3)),c.setIndex(new f(o,1));let l=new D(c,yu(!0));return l.frustumCulled=!1,l}function Su(){let e=k.seaMesh>1,t=e?128:192,n=[0];for(let t=.5;t<4e3;t*=t<280?e?1.07:1.045:t<650?1.09:1.6)n.push(t);n.push(4e3);let r=n.length,i=new Float32Array(r*t*3);for(let e=0;e<r;e++)for(let r=0;r<t;r++){let a=r/t*Math.PI*2,o=(e*t+r)*3;i[o]=Math.cos(a)*n[e],i[o+2]=Math.sin(a)*n[e]}let a=new Uint32Array((r-1)*t*6),o=0;for(let e=0;e<r-1;e++)for(let n=0;n<t;n++){let r=(n+1)%t,i=e*t+n,s=e*t+r,c=(e+1)*t+n,l=(e+1)*t+r;a[o++]=i,a[o++]=s,a[o++]=c,a[o++]=s,a[o++]=l,a[o++]=c}let s=new Te;s.setAttribute(`position`,new f(i,3)),s.setIndex(new f(a,1));let c=new D(s,yu(!1));return c.frustumCulled=!1,c}function Cu(e){if(fu.value.set(Math.round(e.x/du)*du,Math.round(e.z/du)*du),!mu&&ra.length>0){for(let e=0;e<pu.value.length&&e<ra.length;e++)pu.value[e].set(ra[e].x,ra[e].y,ra[e].z,1);mu=!0}}function wu(){let e=new Pe;e.add(Su(),xu());for(let t of e.children)t.renderOrder=1;return e}function Tu(){return new Be({glslVersion:g,uniforms:{...A,...Ll,uId:{value:F.ground},uMask:{value:0}},vertexShader:`
      out vec3 vWPos;
      out vec3 vN;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${Lt}
      layout(location = 0) out vec4 gColor;
      layout(location = 1) out vec4 gNormal;
      uniform float uId;
      uniform float uMask;
      ${Rl}
      ${Dc}
      ${lu}
      // Beach profile height above mean sea level (terrain.ts coastH), smooth between the grid
      // vertices so the swash front follows a clean contour.
      float beachZs(vec2 q){
        float uw = coastWaterU(q.y);
        float u = q.x - coastRoadX(q.y);
        if (u >= uw) { float t = (u - uw) / (${(-7).toFixed(2)} - uw); return (${(qr- -3).toFixed(3)}) * (0.55 * t + 0.45 * t * t); }
        return -0.02 - min(uw - u, 34.0) * 0.07;
      }
      in vec3 vWPos;
      in vec3 vN;
      void main(){
        vec3 N = normalize(vN);
        vec2 q = vWPos.xz;
        float px = sqrt(length(dFdx(q)) * length(dFdy(q)));
        // Fine sand detail fades by the long axis of the footprint: at a grazing angle the mean
        // underestimates it many times over and the detail aliases into streaks along the view.
        gFoot = max(length(dFdx(vWPos)), length(dFdy(vWPos)));
        float zs = beachZs(q);
        WSwash w = wSwash(q, zs, uTime, px);

        // Sand: pale and warm when dry; wet it is a deeper, richer version of the same sand (35-40%
        // darker on screen, nudged cool), one gradient from fresh-wet at the water to drying above.
        float n1 = vnoise(q * 0.45), n2 = vnoise(q * 2.7 + 3.0);
        float keep = 1.0 - smoothstep(0.04, 0.14, gFoot);
        vec3 dry = vec3(0.8, 0.69, 0.44) * (0.94 + 0.08 * n1 + 0.05 * (n2 - 0.5) * keep);
        float patchy = 0.8 + 0.4 * vnoise(q * 0.7 + 9.0);
        float wet = clamp(max(w.wet, 0.8 * w.mem * patchy), 0.0, 1.0);
        // Under a running sheet the water fills the surface instead of the pores, so the sand reads
        // lighter than freshly drained sand; the last draining film stays at the wet value.
        wet *= 1.0 - 0.32 * w.cover * smoothstep(0.004, 0.02, w.film) * smoothstep(-0.3, 0.03, zs);
        // Linear factor ~0.27: after tone mapping it reads ~35% darker on screen. Scaling the sand colour
        // keeps its hue; large soft patches keep it from reading as one flat slab.
        vec3 base = dry * mix(vec3(1.0), vec3(0.24, 0.21, 0.175) * (0.88 + 0.24 * vnoise(q * 0.06 + 2.0)), wet);
        // The high-water line of recent run-ups: a thin darker damp edge.
        base *= 1.0 - 0.2 * w.line * (1.0 - w.cover);
        // Backwash ripple marks on the wet sand (diamond pattern), soft and only up close.
        float rA = abs(fract(dot(q, vec2(0.82, 0.57)) * 1.3 + vnoise(q * 0.6) * 0.7) - 0.5);
        float rB = abs(fract(dot(q, vec2(0.82, -0.57)) * 1.3 + vnoise(q * 0.6 + 4.0) * 0.7) - 0.5);
        base *= 1.0 - 0.06 * (smoothstep(0.32, 0.5, rA) + smoothstep(0.32, 0.5, rB)) * wet * keep;
        // Below the wandering mean waterline the sand is seen through still water exactly as the sea
        // paints its last metres (waves.ts wBedAlb, wBedSeen): the two meet in one colour wherever
        // the sea's edge tucks under the sand, and ankle-deep water shows its ripples, pebbles and
        // caustics instead of a flat sheet.
        float kU = w.under;
        float dB = max(-zs, 0.0) + max(w.film - 0.012, 0.0);
        float nq9 = vnoise(q * 0.09);
        vec3 albU = vec3(0.0);
        if (kU > 0.001) {
          albU = wBedAlb(q, dB, px);
          base = mix(base, albU, kU);
        }
        vec3 col = toonT(base, N, vWPos, 0.0, 0.25, 0.0, 0.06, uShadowTint);
        // Evening: pale dry sand would stay the brightest thing in the frame. It takes the dusk
        // light (about half at dusk, a third at night, cooled toward the shade's hue), under the grass.
        float shL = dot(uShadowTint, vec3(0.2126, 0.7152, 0.0722));
        vec3 eve = mix(vec3(1.0), (0.62 - 0.27 * uStars) * mix(vec3(1.0), uShadowTint / max(shL, 1e-3), 0.35), uNight);
        col *= mix(vec3(1.0), eve, 1.0 - 0.5 * wet);
        if (kU > 0.001) col = mix(col, wBedSeen(col, albU, q, q, dB, px, 0.0, wShallowCol(), nq9), kU);
        // The moving swash above it: everything below applies there only.
        float sheet = 1.0 - kU;

        // The swash sheet: a clear film in two flat painted bands (barely tinted where thin,
        // yellow-green where it deepens, the edge wobbling), kept cool against warm sand at low sun.
        float warmK = smoothstep(0.08, 0.35, uSunColor.r - uSunColor.b);
        float thin = smoothstep(0.0, 0.012, w.film);
        float hwB = dB + 0.12 * (nq9 - 0.5);
        float band = max(smoothstep(0.01, 0.02, w.film + 0.006 * (vnoise(q * vec2(1.3, 0.9) + vec2(uTime * 0.25, 0.0)) - 0.5)), smoothstep(0.12, 0.32, hwB + 0.2 * (vnoise(q * 0.04 + 3.0) - 0.5)) * step(0.0, -zs));
        vec3 filmTint = mix(mix(vec3(0.95, 1.0, 0.86), vec3(0.86, 1.0, 0.6), band), vec3(0.8, 0.96, 0.92), warmK);
        // A clear film: the wet sand shows through, a touch brighter where it deepens (sky gloss below
        // adds the rest); only the last thin draining film darkens it, glassy rather than muddy.
        col *= mix(vec3(1.0), filmTint * 1.22, w.cover * thin * sheet);
        col *= mix(1.0, mix(0.88, 1.0, smoothstep(0.003, 0.012, w.film)), w.cover);
        col = mix(col, wCool(col), 0.35 * warmK * w.cover * sheet);
        // Faint warm caustic lines run with the sheet over the sand it covers.
        float sunUp = clamp(uSunDir.y * 3.0, 0.0, 1.0) * (1.0 - uNight);
        float caS = w.cover * thin * sheet * sunUp * (1.0 - smoothstep(0.08, 0.3, px));
        if (caS > 0.01) col += mix(base, vec3(1.0, 0.95, 0.75), 0.5) * uSunColor * smoothstep(0.12, 0.26, wCaustic(q * 1.4 + vec2(0.0, w.adv * 0.05), uTime * 1.5)) * caS * 0.22;

        // Sheen: a few broad, soft painted strokes along the shore that ride with the water, well
        // below foam white, fading out toward the camera. Drained sand keeps a fainter version.
        vec3 V = normalize(vWPos - cameraPosition);
        float dist = length(vWPos - cameraPosition);
        float along = wAlong(q);
        vec3 R = reflect(V, vec3(0.0, 1.0, 0.0));
        vec3 sky = skyColor(normalize(vec3(R.x, max(R.y, 0.03), R.z))) * uWorldTint;
        sky = mix(sky, wCool(sky), 0.8) * uWaterRefl * mix(0.85, 0.7, uNight) / max(uWorldTint, vec3(0.05));
        float cosT = max(-V.y, 0.0);
        float fres = 0.02 + 0.98 * pow(1.0 - cosT, 5.0);
        float sn = vnoise(vec2(along * 0.14, w.adv * 0.55 + 1.5 * vnoise(vec2(along * 0.09, 3.0)))) * 0.7 + vnoise(vec2(along * 0.4 + 3.0, w.adv * 1.3)) * 0.3;
        // Only on moving sheets: below the waterline the pattern coordinate is a fixed contour.
        float stroke = smoothstep(0.58, 0.72, sn) * smoothstep(2.5, 10.0, dist) * smoothstep(-0.04, 0.02, zs + 0.03 * (vnoise(q * 0.2) - 0.5));
        // A light gloss on the running film (more would turn it a milky grey sheet), and under the
        // still water only as little as the sea's own shallows mirror.
        float gl = w.cover * thin * (0.045 + 0.11 * fres) * (1.0 - 0.5 * step(0.0, -zs) * (1.0 - smoothstep(0.012, 0.02, w.film))) + stroke * w.cover * mix(0.04, 0.1, thin)
                 + (1.0 - w.cover) * w.sheen * (0.08 + 0.12 * fres + 0.06 * stroke);
        gl *= mix(1.0, 0.3, kU);
        col = mix(col, min(sky, vec3(0.7)), clamp(gl, 0.0, 0.3));
        // At night the sheet keeps a faint cool glint so the water's edge still reads.
        col += vec3(0.012, 0.018, 0.03) * uNight * (w.cover + stroke * w.cover) * sheet;

        // Foam lace on top.
        col = mix(col, wFoamColor(vec3(0.0, 1.0, 0.0), q, col, 0.0), w.foam * 0.92);

        col = applyFog(col, vWPos);
        vec3 vn = normalize((viewMatrix * vec4(N, 0.0)).xyz);
        gColor = vec4(safe3(col), 1.0);
        gNormal = vec4(vn.xy * 0.5 + 0.5, uId / 32.0, uMask);
      }`})}function Eu(e,t){return t<-360||t>335||e<-600||e-M(t)>200}var Du=.5,Ou=class e{root=new Pe;colliders=[];boxes=[];lamp=new O;beam;detail;life;static async build(t,n){let r=new e;for(let[e,i]of r.steps(t,n)){let r=performance.now();await i()||n?.(e,performance.now()-r),await t()}return r}constructor(){}steps(e,t){return[[`terrain`,()=>{let{terrain:e,beach:t}=ui(Tu());this.root.add(e,t)}],[`rocks`,()=>{this.root.add(Pl(),Ea());for(let e of yl)e.top>-3.2&&this.colliders.push({x:e.x,z:e.z,r:e.r*.85,top:e.top,kind:`rock`})}],[`island`,()=>{this.root.add(di()),this.root.add(mi(200,er-30,Yt())),this.root.add(this.lighthouse()),this.colliders.push({x:Gr.x,z:Gr.z,r:2.9,top:Qr(Gr.x,Gr.z)+20})}],[`pier`,()=>{this.root.add(_a(this.colliders))}],[`detail`,async()=>(this.detail=await Zs.build(this.colliders,this.boxes,e,t),this.root.add(this.detail.group),!0)],[`dune grass`,()=>{this.root.add(Ra(this.colliders,this.detail.layout))}],[`life`,()=>{this.life=new gl(this.detail.layout,this.detail.flora.flowers.drifts),this.root.add(this.life.group),this.beam=new yi(this.lamp),this.root.add(this.beam.group)}]]}update(e,t,n,r){this.detail.update(t.position),this.life.update(e,t,n,r)}lighthouse(){let e=Gr.x,t=Gr.z,n=Qr(e,t)-.4,r=[L(z(2.3,2.9,1.2,`#cfc8b8`,P.stone,16),0,.6,0),L(z(1.55,2.2,13,`#f4f0e6`,P.plaster,20),0,7.7,0),L(z(1.62,1.75,2.2,`#c8473a`,P.plain,20),0,8.35,0),L(z(2.25,2.25,.25,`#3a3a3e`,P.metal,20),0,14.2+.12,0),L(z(1.15,1.15,1.5,`#ffe7a8`,P.glow,16),0,15.2,0),L(z(.3,1.45,1.1,`#c8473a`,P.plain,16),0,16.5,0),L(z(.12,.12,.7,`#3a3a3e`,P.metal,6),0,14.2+3.15,0)],i=new D(Sr(r),Wt(F.house,1));return i.position.set(e,n,t),this.lamp.set(e,n+1.2+13+1,t),An(i,1,2),i}groundAt(e,t,n=1/0){if(Eu(e,t))return null;let r=oa(e,t,n);if(r!==void 0)return r;let i=this.surfaceH(e,t);if(i<-3.5)return null;if(i>oi(e,t)+1e-4&&Qr(e,t)>=i-1e-4)return{h:Math.max(i,-3-Du),kind:i<-2.65?`wetsand`:i<-3+2.4?`stone`:`grass`};let a=e-M(t),o=t<200&&t>-260,s=`grass`;return o&&Math.abs(a)<2.4||Ta(e,t)>=i-.001||ki(e,t)>=i-.001?s=`asphalt`:o&&a>=-5.6&&a<4||a>4&&a<140&&Dr(e,t,1.2)<1?s=`dirt`:i<.1&&a<-5.6&&(s=i<-2.65?`wetsand`:`sand`),{h:Math.max(i,-3-Du),kind:s}}walkH(e,t,n=1/0){if(Eu(e,t))return NaN;let r=sa(e,t,n);if(r===-1/0)return NaN;if(!Number.isNaN(r))return r;let i=this.surfaceH(e,t);return i<-3.5?NaN:i}surfaceH(e,t){let n=oi(e,t),r=e-M(t),i=Math.abs(r)<3.6&&t<200&&t>-260?.02:-1/0,a=Math.abs(e-V.x)<80&&Math.abs(t-V.z)<80?Qr(e,t):-1/0;return Math.max(n,a,i,Ta(e,t),r>4&&r<60?ki(e,t):-1/0)}seaWall(e,t){let n=e-M(t);return n<-7.1||n>-5.55||Ta(e,t,.1)>-1/0||e<H.x0+.3&&Math.abs(t-H.z)<H.half+.1?!1:Zr(e,t)<Yr(n,t)}roofAt(e,t,n){for(let r of this.boxes)if(e>r.x0-n&&e<r.x1+n&&t>r.z0-n&&t<r.z1+n)return r.top;return 0}overWater(e,t,n=0){return aa(e,t,n)}blocks(e,t,n){return pa(e,t,n)}contact(e,t,n){let r=ma(e,t,n)??{pen:0,nx:0,nz:0};for(let i of this.colliders){let a=e-i.x,o=t-i.z,s=n+i.r,c=a*a+o*o;if(c>=s*s)continue;let l=Math.sqrt(c);s-l>r.pen&&(r.pen=s-l,r.nx=l>1e-5?a/l:1,r.nz=l>1e-5?o/l:0)}return r}landFloor(e,t){return Math.max(this.surfaceH(e,t),Qr(e,t),xl(e,t),aa(e,t,.3)?ia(e):-1/0)+.3}camFloor(e,t){return Math.max(this.landFloor(e,t),-2.55)}seaNear(e,t){let n=e-M(t);return Math.max(0,Math.min(1,1-(n+8)/40))}};function ku(){return new Be({glslVersion:g,uniforms:{...A,uId:{value:0},uMask:{value:0}},side:1,depthWrite:!1,vertexShader:`
      out vec3 vWPos;
      void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWPos = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`
      ${Lt}
      ${Rt}
      in vec3 vWPos;
      // Screen-round disc coordinates around a sky direction, in units of its angular radius:
      // measured on the view plane so a disc stays a circle anywhere in a wide frame.
      vec2 discQ(vec3 dir, vec3 c, float ang, out float ok){
        vec3 a = mat3(viewMatrix) * dir;
        vec3 b = mat3(viewMatrix) * c;
        ok = step(0.0, -b.z) * step(0.0, -a.z);
        vec2 pa = a.xy / max(-a.z, 1e-5);
        vec2 pb = b.xy / max(-b.z, 1e-5);
        return (pa - pb) * -b.z / ang;
      }
      const vec2 WISP_AX = vec2(0.9004, 0.4350);
      float cirrus(vec3 dir){
        float h = max(dir.y, 0.02);
        vec2 p = dir.xz / h * 0.6;
        // A bounded warp bends the wisps without multiplying their frequency far out.
        vec2 pw = p + (vec2(vnoise(p * 0.16 + 3.7), vnoise(p * 0.16 + 9.1)) - 0.5) * 2.6;
        vec2 q = vec2(dot(pw, WISP_AX), dot(pw, vec2(-WISP_AX.y, WISP_AX.x))) + vec2(uTime * 0.004, 0.0);
        float w = fbm2(q * vec2(0.75, 1.5));
        float seg = smoothstep(0.45, 0.78, vnoise(q * vec2(0.7, 1.2) + 5.1));
        float wisp = smoothstep(0.56, 0.8, w) * seg;
        float along = abs(dot(normalize(dir.xz + vec2(1e-5)), WISP_AX));
        wisp *= 1.0 - 0.85 * smoothstep(0.55, 0.9, along);
        return wisp * smoothstep(0.12, 0.3, dir.y) * (1.0 - smoothstep(0.55, 0.95, dir.y));
      }
      void main(){
        vec3 dir = normalize(vWPos - cameraPosition);
        vec3 col = skyColor(dir);
        float skyLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        // Thin cirrus wisps high up; dim at night, a little brighter near the moon.
        float wisp = uWispAmt > 0.0 ? cirrus(dir) : 0.0;
        float md = dot(dir, uMoonDir);
        vec3 wc = uWisp + uMoonCol * pow(max(md, 0.0), 6.0) * 0.25 * uNight;
        col = mix(col, wc, wisp * uWispAmt);
        if (uStars > 0.0 && dir.y > 0.02) {
          vec2 sp = dir.xz / (1.0 + dir.y) * 70.0;
          vec2 ci = floor(sp);
          float hs = hash12(ci);
          vec2 off = vec2(hash12(ci + 3.1), hash12(ci + 7.7)) * 0.6 + 0.2;
          float d = length(fract(sp) - off);
          float tw = 0.65 + 0.35 * sin(uTime * (0.8 + hs * 2.5) + hs * 40.0);
          float star = step(0.94, hs) * (1.0 - smoothstep(0.03, 0.11 + 0.08 * fract(hs * 17.0), d)) * tw;
          float minY = mix(0.6, 0.06, uStars);
          // Late dusk to night only: none while any daylight is left, gone again by morning.
          float dark = (1.0 - smoothstep(0.05, 0.16, skyLum)) * smoothstep(0.6, 1.0, uNight);
          col += vec3(0.95, 0.95, 1.0) * star * smoothstep(minY, minY + 0.15, dir.y) * dark * (1.0 - wisp * 0.8);
        }
        float ok;
        if (dot(uSunDisk, vec3(1.0)) > 0.0 && dot(dir, uSkySun) > 0.6) {
          // The disc, its halo and its rays stay out of the water's mirror (the glitter path draws
          // the sun on the water instead).
          vec2 q = discQ(dir, uSkySun, 0.011, ok);
          float r = length(q);
          float fw = max(fwidth(r), 0.02);
          float disk = (1.0 - smoothstep(1.0 - fw, 1.0 + fw, r)) * ok * (1.0 - uNoFringe);
          float ang = atan(q.y, q.x);
          float rays = pow(abs(sin(ang * 4.0 + 0.4)), 40.0) + pow(abs(sin(ang * 7.0 + 1.3)), 60.0) * 0.6;
          rays *= exp(-max(r - 1.0, 0.0) * 0.16) * smoothstep(1.0, 2.0, r) * ok * (1.0 - uNoFringe);
          float halo = exp(-max(r - 1.0, 0.0) * 0.55) * 0.35 + exp(-max(r - 1.0, 0.0) * 0.09) * 0.12;
          halo *= mix(1.0, 0.3, smoothstep(0.35, 0.85, skyLum)) * (1.0 - uNoFringe);
          vec3 hot = uSunDisk;
          col = mix(col, hot, disk);
          col += normalize(hot + 1e-4) * (halo * ok * (1.0 - disk) + rays * 0.22) * min(length(hot), 1.4);
          col += uSunGlow * exp(-max(r - 1.0, 0.0) * 0.06) * uSunGlowAmt.y * 0.35 * ok * (1.0 - disk);
        }
        if (dot(uMoonCol, vec3(1.0)) > 0.0 && md > 0.6) {
          vec2 q = discQ(dir, uMoonDir, 0.026, ok);
          float r = length(q);
          float fw = max(fwidth(r), 0.02);
          float disk = (1.0 - smoothstep(1.0 - fw, 1.0 + fw, r)) * ok;
          vec2 mq = q * 1.6;
          float maria = smoothstep(0.38, 0.78, vnoise(mq * 1.2 + 3.0) * 0.65 + vnoise(mq * 2.6 + 9.0) * 0.35);
          vec3 mc = uMoonCol * mix(vec3(1.0), vec3(0.8, 0.77, 0.72), maria * 0.8);
          col = mix(col, mc, disk * (1.0 - wisp * 0.4 * uWispAmt));
          float halo = exp(-max(r - 1.0, 0.0) * 2.2) * 0.32 + exp(-max(r - 1.0, 0.0) * 0.18) * 0.06;
          col += uMoonCol * halo * (1.0 - disk) * ok;
        }
        gColor = vec4(safe3(col), 1.0);
        gNormal = vec4(0.5, 0.5, 0.0, 0.0);
      }`})}function Au(e){return new Be({glslVersion:g,uniforms:{...A,uLobes:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`
      in vec2 aCorner;
      in vec2 aSize;
      in vec3 aInfo;
      out vec2 vP;
      out vec3 vWPos;
      out vec3 vRight;
      out vec3 vFwd;
      flat out int vRow;
      out float vSeed;
      out float vHaze;
      void main(){
        vec3 c = (modelMatrix * vec4(position, 1.0)).xyz;
        // Camera right, kept horizontal: the card is parallel to the image plane's horizontal.
        vec3 right = vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]);
        right = normalize(right + vec3(1e-5, 0.0, 0.0));
        vec3 toCam = vec3(-right.z, 0.0, right.x);
        vec3 wp = c + right * aCorner.x * aSize.x + vec3(0.0, 1.0, 0.0) * aCorner.y * aSize.x * aSize.y;
        vP = aCorner;
        vWPos = wp;
        vRight = right;
        vFwd = toCam;
        vRow = int(aInfo.x + 0.5);
        vSeed = aInfo.y;
        vHaze = aInfo.z;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }`,fragmentShader:`
      ${Lt}
      layout(location = 0) out vec4 gColor;
      layout(location = 1) out vec4 gNormal;
      uniform sampler2D uLobes;
      in vec2 vP;
      in vec3 vWPos;
      in vec3 vRight;
      in vec3 vFwd;
      flat in int vRow;
      in float vSeed;
      in float vHaze;

      float smin(float a, float b, float k){
        float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
        return mix(b, a, h) - k * h * (1.0 - h);
      }
      // One pass over the lobes: the smooth-union distance (negative inside, cloud units), and the
      // front surface of the lobe spheres (each at its own depth, .w) as a soft maximum, so the
      // pixel takes the sphere normal of the lobe in front, blended over a narrow crease where two
      // lobes meet. The crease is where no single lobe dominates.
      struct Hit { float sd; vec3 n; float crease; float lobeY; vec2 n2; };
      Hit lobes(vec2 p){
        Hit h; h.sd = 10.0; h.n2 = vec2(0.0, 1.0);
        const float K = 0.022;
        float m = -1e3, S = 0.0, Y = 0.0, nearD = 1e3;
        vec3 A = vec3(0.0);
        for (int i = 0; i < 31; i++) {
          vec4 L = texelFetch(uLobes, ivec2(i, vRow), 0);
          if (L.z <= 0.0) break;
          vec2 q = p - L.xy;
          float r2 = dot(q, q);
          float d = sqrt(r2) - L.z;
          h.sd = smin(h.sd, d, 0.035);
          if (d < nearD) { nearD = d; h.n2 = q / max(sqrt(r2), 1e-4); }
          if (d < 0.0) {
            float zl = sqrt(L.z * L.z - r2);
            float s = zl + L.w;
            vec3 nI = vec3(q, zl) / L.z;
            if (s > m) {
              float f = exp((m - s) / K);
              S = S * f + 1.0; A = A * f + nI; Y = Y * f + L.y; m = s;
            } else {
              float e = exp((s - m) / K);
              S += e; A += nI * e; Y += L.y * e;
            }
          }
        }
        h.n = S > 0.0 ? normalize(A + vec3(0.0, 0.0, 1e-4)) : vec3(0.0, 0.0, 1.0);
        h.lobeY = S > 0.0 ? Y / S : 0.0;
        h.crease = S > 0.0 ? smoothstep(0.5, 0.85, 1.0 / S) : 1.0;
        return h;
      }
      // Soft, slightly wavy base a little above the lowest lobe edges (never a ruler line).
      float baseSd(vec2 p){
        float wav = 0.018 * sin(p.x * 5.0 + vSeed * 6.0) + 0.022 * (vnoise(vec2(p.x * 6.0, vSeed * 17.0)) - 0.5);
        return wav - p.y;
      }
      void main(){
        // Cauliflower edge: warp the lookup a little, coarse and fine.
        vec2 w = vec2(vnoise(vP * 2.6 + vSeed * 13.0), vnoise(vP * 2.6 + vSeed * 13.0 + 7.3)) - 0.5;
        vec2 p = vP + w * vec2(0.08, 0.05) * smoothstep(-0.02, 0.12, vP.y);
        float top = texelFetch(uLobes, ivec2(31, vRow), 0).x;
        Hit hit = lobes(p);
        float ls = hit.sd;
        float bs = baseSd(p);
        float sd = max(ls, bs);
        // Defined edge: about a pixel and a half of ramp, nudged by a fine brush wobble.
        float brushN = vnoise(vec2(p.x * 14.0 + p.y * 3.0, p.y * 30.0) + vSeed * 29.0) - 0.5;
        float aa = max(fwidth(sd), 0.0015);
        float alpha = 1.0 - smoothstep(-aa * 1.5, aa * 1.5, sd + brushN * 0.007);
        // The flat base thins out softly over the last few metres.
        alpha *= smoothstep(-0.015, 0.04, p.y + brushN * 0.025 - 0.012 * sin(p.x * 9.0 + vSeed * 3.0));
        // Never a straight cut at the card's edge: fade out just inside it.
        alpha *= smoothstep(1.45, 1.3, abs(vP.x)) * smoothstep(top + 0.4, top + 0.28, vP.y);
        if (alpha < 0.004) discard;

        vec2 n2 = hit.n2;
        // Outside every sphere (the blended necks and the brushed rim) the outline normal stands in.
        vec3 nLobe = hit.n.z > 0.0 && ls < 0.0 ? hit.n : normalize(vec3(n2, 0.35));
        // Whole-cloud envelope: one big rounded mass, so light also falls on a few large planes.
        vec2 e = (p - vec2(0.0, top * 0.5)) / vec2(1.05, top * 0.68);
        vec3 nEnv = normalize(vec3(e, sqrt(max(1.0 - dot(e, e), 0.08))));
        vec3 N = normalize(mix(nEnv, nLobe, 0.72));
        vec3 up = vec3(0.0, 1.0, 0.0);
        vec3 Nw = normalize(vRight * N.x + up * N.y + vFwd * N.z);
        vec3 L = uCloudLight;

        float br = vnoise(p * vec2(3.0, 5.0) + vSeed * 3.0) * 0.6 + vnoise(p * 9.0 + vSeed) * 0.4;
        float ph = p.y / max(top, 0.1);
        float lobePh = hit.lobeY / max(top, 0.1);
        // The lower lobes sit in the body's own shade, lobe by lobe (each keeps its round shape).
        float selfSh = 1.0 - smoothstep(0.1, 0.7, mix(ph, lobePh, 0.6) + nLobe.y * 0.2 + (br - 0.5) * 0.14);
        // Each lobe's own underside turns away from the sky.
        float underLobe = 1.0 - smoothstep(-0.65, 0.05, nLobe.y);
        // Sky light from above: tops stay bright even when the sun sits behind the viewer.
        float sky = smoothstep(0.1, 0.8, Nw.y);
        float t = dot(Nw, L) * 0.5 + 0.5 + (br - 0.5) * 0.14 - selfSh * 0.36 - underLobe * 0.16 + sky * 0.12;
        float lit = smoothstep(0.52, 0.6, t);
        float mid = smoothstep(0.3, 0.4, t);
        vec3 col = mix(uCloudLow, uCloudMid, mid);
        col = mix(col, uCloudTop, lit);
        // Creases between lobes and the flat underside take the blue-grey shade.
        float crease = (1.0 - hit.crease) * (1.0 - lit * 0.5);
        col = mix(col, uCloudLow * 0.92, crease * 0.3);
        float baseK = 1.0 - smoothstep(0.0, 0.12, ph + (br - 0.5) * 0.06);
        col = mix(col, uCloudLow * 0.9, baseK * 0.4);

        vec3 dir = normalize(vWPos - cameraPosition);
        vec2 Lh = normalize(L.xz + 1e-5);
        // How close the cloud sits to the sun or moon on the sky (1 = right beside it).
        float near = smoothstep(0.55, 0.98, dot(normalize(dir.xz + 1e-5), Lh)) * smoothstep(-0.25, 0.1, L.y);
        // Low sun: a broad band of the underside and low flanks takes the warm light.
        float lowSun = 1.0 - smoothstep(0.08, 0.5, L.y);
        float lowPart = 1.0 - smoothstep(0.0, 0.5, ph + nLobe.y * 0.12 + (br - 0.5) * 0.12);
        float sunSide = smoothstep(-0.3, 0.7, dot(normalize(Nw.xz + 1e-5), Lh));
        float under = uCloudK.z * lowPart * (0.45 + 0.3 * near + 0.25 * sunSide) * mix(0.45, 1.0, lowSun);
        col = mix(col, uCloudUnder, clamp(under, 0.0, 1.0));

        // Rim on the part of the outline that faces the light as seen on screen. Under the moon it is
        // a soft moonlit edge fading inward, clear only on clouds near the moon (never a bright
        // outline round every cloud).
        vec2 Lc = vec2(dot(L, vRight), L.y);
        float lcLen = length(Lc);
        vec2 Ls = Lc / max(lcLen, 1e-4);
        float moonLit = smoothstep(0.9, 0.99, dot(L, uMoonDir)) * step(0.001, dot(uMoonCol, vec3(1.0)));
        float edge = 1.0 - smoothstep(0.0, 0.055, -sd);
        edge *= mix(1.0, edge, moonLit);
        float facing = smoothstep(0.15, 0.85, dot(n2, Ls)) * smoothstep(0.02, 0.15, lcLen);
        col = mix(col, uCloudRim, clamp(edge * facing * uCloudK.x * mix(1.0, 0.3 + 0.7 * near, moonLit), 0.0, 1.0));
        // Silver lining: only clouds close to the light.
        col += uCloudRim * edge * near * near * smoothstep(-0.2, 0.5, dot(n2, Ls)) * uCloudK.y * 0.7;

        // Aerial perspective toward the sky behind (more for distant and low clouds).
        float haze = clamp(vHaze + (1.0 - smoothstep(0.0, 0.1, dir.y)) * 0.22, 0.0, 0.8);
        col = mix(col, skyColor(dir), haze);
        gColor = vec4(safe3(col), safe1(alpha));
        gNormal = vec4(0.5, 0.5, 0.0, 0.0);
      }`})}var ju=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},Mu=class{group=new Pe;far=new Pe;dayClouds;nightClouds;nightK=-1;constructor(){let e=new D(new Ne(4100,48,24),ku());e.frustumCulled=!1,e.renderOrder=-10,this.group.add(e),this.dayClouds=Nu(Iu(Ln(77))),this.nightClouds=Nu(Iu(Ln(79),!0)),this.far.add(this.dayClouds.mesh,this.nightClouds.mesh),this.swapClouds(0);let t=Math.PI/2;[[820,150,1,`#2f5a40`,P.foliage,1.45],[1100,215,4,`#3f6a5a`,P.foliage,1.6],[1450,260,2,`#6c90a8`,P.distant,1.85],[1800,330,3,`#90aec2`,P.distant,2],[2300,450,6,`#b3c8d6`,P.distant,2.05]].forEach(([e,n,r,i,a,o],s)=>{let c=Ru(e,n,r*13+5,i,a,s<2,s===4,t-o,t+o),l=new D(c,Wt(F.hills,s<2?.5:0,2));l.frustumCulled=!1,this.far.add(l)}),this.far.position.set(60,-3,0),An(this.group,2),An(this.far,2);let n=Ln(78),r=I(new Ee(.06,.06),`#ffffff`,P.mote),i=new ze(r,Wt(F.sky,-1,2),160),a=new we;for(let e=0;e<160;e++){let t=j(n,.6,1.4);a.makeScale(t,t,t).setPosition(j(n,-18,18),j(n,.3,5),j(n,-18,18)),i.setMatrixAt(e,a)}i.frustumCulled=!1,i.visible=!1,this.motes=i}motes;follow(e){this.group.position.set(e.x,0,e.z),this.swapClouds(ju((A.uNight.value-.6)/.3))}swapClouds(e){e!==this.nightK&&(this.nightK=e,this.dayClouds.scale(1-e),this.nightClouds.scale(e))}};function Nu(e){let t=e.geometry.getAttribute(`aSize`),n=t.array,r=n.slice();return{mesh:e,scale(i){for(let e=0;e<n.length;e+=2)n[e]=r[e]*i;t.needsUpdate=!0,e.visible=i>0}}}var Pu=(e,t)=>Math.max(-.97+t,Math.min(.97-t,e));function Fu(e,t){let n=[],r=(t,r,i,a=-r*.15+e()*.18*i/.3)=>{n.length<31&&n.push([Pu(t,i),r,i,a])},i=(t,i,a)=>{let o=n.slice();for(let s=0;s<t&&n.length<31;s++){let t=o[Math.floor(e()*o.length)],n=j(e,.25,Math.PI-.25),s=j(e,i,a),c=t[2]-s*j(e,.15,.55),l=t[3]+Math.sqrt(Math.max(0,t[2]*t[2]-c*c));r(t[0]+Math.cos(n)*c,t[1]+Math.sin(n)*c,s,l-s*j(e,.35,.6))}};if(t===`strata`){let t=6+Math.floor(e()*6),n=e()*6.28,i=1.7/t,a=e()<.4?Math.floor(e()*t):-1;for(let o=0,s=-.85+j(e,0,.06);o<t&&s<.9;o++,s+=i*j(e,.8,1.15)){if(o===a)continue;let t=i*(.6+.7*Math.max(0,Math.sin(s*2.1+n)))*j(e,.85,1.2);r(s,t*j(e,.7,.95)+.02*Math.sin(s*4+n),t,e()*.03)}}else if(t===`cumulus`){let t=3+Math.floor(e()*2);for(let n=0;n<t;n++){let i=j(e,.26,.36);r((n/(t-1)*2-1)*(.8-i)+j(e,-.05,.05),i*j(e,.45,.65),i)}let a=j(e,-.25,.25),o=2+Math.floor(e()*2),s=.3;for(let t=0;t<o;t++){s+=j(e,.2,.26);let n=j(e,.3,.38)*(1-t*.1);r(a+j(e,-.18,.18),s,n),e()<.6&&r(a+j(e,-.35,.35),s-j(e,.05,.15),n*j(e,.65,.85))}i(Math.min(31-n.length,12+Math.floor(e()*7)),.08,.16)}else if(t===`bank`){let t=4+Math.floor(e()*2);for(let n=0;n<t;n++){let i=n/(t-1),a=(.12+.26*Math.sin(Math.PI*(.1+.8*i)))*j(e,.85,1.15);r((i*2-1)*(.86-a)+j(e,-.04,.04),a*j(e,.3,.5),a)}for(let t=0,n=1+Math.floor(e()*2);t<n;t++)r(j(e,-.35,.35),j(e,.22,.34),j(e,.24,.34));i(3+Math.floor(e()*3),.1,.18)}else{let t=1+Math.floor(e()*3);for(let n=0;n<t;n++){let i=j(e,.26,.42)*(t===1?1.25:1);r(t===1?j(e,-.15,.15):(n/(t-1)*2-1)*(.78-i)+j(e,-.08,.08),i*j(e,.35,.6),i)}if(e()<.6){let t=n[Math.floor(e()*n.length)];r(t[0]+j(e,-.2,.2),t[1]+t[2]*j(e,.5,.8),t[2]*j(e,.6,.8))}e()<.5&&r(j(e,-.75,.75),j(e,.06,.12),j(e,.12,.2)),i(8+Math.floor(e()*9),.07,.15)}return{lobes:n,top:Math.max(...n.map(e=>e[1]+e[2]))}}function Iu(e,t=!1){let n=Math.PI/180,r=[[-112,4.5],[-100,12],[-78,24],[-62,11],[-84,19]].map(([e,t])=>[e*n,t*n]),i=(e,t)=>Math.abs((e-t+Math.PI*3)%(Math.PI*2)-Math.PI),a=[],o=(t,n,o,s,c,l,u)=>{let{lobes:d,top:f}=Fu(e,t),p=Math.atan(c*1.05/o),m=Math.atan(s/o),h=Math.atan((s+f*c*l)/o);if(h>(t===`cumulus`?.3:t===`strata`?.4:.25)||r.some(([e,t])=>i(n,e)<p+.12&&t>m-.06&&t<h+.08))return!1;for(let e of a)if(!(i(n,e.az)>p+e.halfA+.015)&&!(h<e.elLo-.01||m>e.elHi+.01)&&Math.abs(o-e.d)<.35*Math.max(o,e.d))return!1;return a.push({x:Math.sin(n)*o,y:s,z:Math.cos(n)*o,hw:c,sy:l,haze:u,lobes:d,top:f,d:o,az:n,halfA:p,elLo:m,elHi:h}),!0};if(t){for(let t of[-140,-40,80,165])for(let r=0;r<40&&!o(`bank`,(t+j(e,-12,12))*n,j(e,950,1400),j(e,70,110),j(e,300,420),j(e,.55,.7),.38);r++);for(let t=0;t<3;t++)for(let t=0;t<40&&!o(`bank`,e()*Math.PI*2,j(e,1600,2500),j(e,100,160),j(e,400,540),j(e,.4,.55),.5);t++);return Lu(a,e)}for(let t of[-160,-66,74,158])for(let r=0;r<30&&!o(`cumulus`,(t+j(e,-8,8))*n,j(e,1e3,1300),j(e,70,110),j(e,200,290),j(e,.9,1.05),.02);r++);for(let[t,n,r,i,a,s,c,l,u,d,f]of[[3,500,800,55,100,70,120,`heap`,.8,1,0],[9,850,1750,90,180,110,240,`heap`,.75,1,.06],[10,1800,2700,115,190,160,380,`strata`,.45,.7,.14]])for(let p=0;p<t;p++)for(let t=0;t<30;t++){let t=s+(c-s)*e()**.8;if(o(l,e()*Math.PI*2,j(e,n,r),j(e,i,a),t,j(e,u,d),f))break}return Lu(a,e)}function Lu(e,t){e.sort((e,t)=>t.d-e.d);let n=e.length,r=new Float32Array(32*n*4),i=[],a=[],o=[],s=[],c=[];e.forEach((e,n)=>{e.lobes.forEach((e,t)=>r.set(e,(n*32+t)*4)),r.set([e.top,0,0,0],(n*32+32-1)*4);let l=t(),u=i.length/3;for(let[t,r]of[[-1.45,-.1],[1.45,-.1],[1.45,e.top+.4],[-1.45,e.top+.4]])i.push(e.x,e.y,e.z),a.push(t,r),o.push(e.hw,e.sy),s.push(n,l,e.haze);c.push(u,u+1,u+2,u,u+2,u+3)});let l=new be(r,32,n,d,se);l.magFilter=l.minFilter=fe,l.needsUpdate=!0;let u=new Te;u.setAttribute(`position`,new C(i,3)),u.setAttribute(`aCorner`,new C(a,2)),u.setAttribute(`aSize`,new C(o,2)),u.setAttribute(`aInfo`,new C(s,3)),u.setIndex(c);let f=new D(u,Au(l));return f.frustumCulled=!1,f.renderOrder=-5,f}function Ru(e,t,n,r,a,o,s,c,l){let u=l-c,d=Math.ceil(u/(Math.PI*2)*(o?360:200)),f=e=>{let t=(e-c)/u;return ju(t/.16)*ju((1-t)/.16)},p=o?10:5,m=[],h=[],g=n,_=e=>{if(s){let n=Math.abs(Math.sin(e*2.5+g))**2.2*.55+Math.abs(Math.sin(e*5+g*1.3))**3*.3+Math.sin(e*17+g)*.03;return t*Math.max(.1,.12+n)}let n=Math.sin(e*3+g)*.35+Math.sin(e*7+g*1.7)*.25+Math.sin(e*13+g*.3)*.15+Math.sin(e*29+g)*.06;return t*Math.max(.12,.5+n)},v=(e,t)=>Math.sin(e*61+g+t*2)*.5+Math.sin(e*23+g*2.3-t)*.5;for(let t=0;t<=d;t++){let n=c+t/d*u,r=f(n),i=_(n)*r-14*(1-r);for(let t=0;t<=p;t++){let r=t/p,a=-6+(i+6)*Math.sin(r*Math.PI/2),s=e+(1-r)*e*.08+(o?v(n,r)*e*.012*Math.sin(r*Math.PI):0);m.push(Math.sin(n)*s,a,-Math.cos(n)*s)}}for(let e=0;e<d;e++)for(let t=0;t<p;t++){let n=e*(p+1)+t,r=n+1,i=n+p+1,a=i+1;h.push(n,r,i,r,a,i)}let y=new Te;y.setAttribute(`position`,new C(m,3)),y.setIndex(h),y.computeVertexNormals();let b=I(y.toNonIndexed(),r,a);if(b.computeVertexNormals(),!o)return b;let x=new T(r),S=x.clone().lerp(new T(`#6f9a48`),.45),w=x.clone().multiplyScalar(.72),ee=b.attributes.color,te=b.attributes.position,ne=new T,re=Ln(n);for(let e=0;e<te.count;e++){let t=te.getX(e),n=te.getY(e),r=te.getZ(e),i=Math.atan2(t,-r),a=Math.sin(i*37+g)*Math.sin(i*11-g+n*.05)*.5+.5;ne.copy(x).lerp(a>.6?S:w,Math.abs(a-.5)*1.4),ee.setXYZ(e,ne.r,ne.g,ne.b)}ee.needsUpdate=!0;let ie=[b],ae=e/430*5.5,oe=Math.floor(u*e/ae);for(let t=0;t<oe;t++){let n=c+t/oe*u+re()*.004,r=f(n);if(r<.35)continue;let i=_(n)*r-14*(1-r);for(let r of[0,1]){if(r===1&&re()>.55)continue;let o=(r===0?j(re,5,10):j(re,4,7))*(e/430),s=r===0?i-o*.25:i*j(re,.45,.8),c=e-o*.2+(r===0?0:-e*.004),l=Cr(o,1,.2,t*7+r);l.scale(1,j(re,.7,1),1),l.translate(Math.sin(n)*c,s,-Math.cos(n)*c);let u=r===0?j(re,.8,1.05):j(re,.7,.95);ie.push(I(l.index?l.toNonIndexed():l,x.clone().multiplyScalar(u),a))}}return i(ie.map(e=>(e.deleteAttribute(`uv`),e)),!1)}var zu=[`morning`,`noon`,`golden`,`sunset`,`dusk`,`night`],K=(e,t=1)=>{let n=new T(e);return[n.r*t,n.g*t,n.b*t]},Bu=Math.PI/180,Vu={morning:{az:140,el:13,shadeMin:15,keyHue:.15,sun:K(`#ffd9b4`,.98),shadow:K(`#7b8ac4`),rim:K(`#ffd2a8`,1.35),zenith:K(`#208ca3`),mid:K(`#55b5ca`),horizon:K(`#f2dccc`),fog:K(`#dedfe2`),fogD:.001,glow:[1,.82,.62],glowA:.24,glowB:.36,haze:[.97,.9,.86],hazeA:.5,hgl:K(`#ffd2b0`),hglA:.38,hglF:8,cTop:[1,.9,.8],cMid:[.8,.83,.88],cLow:[.48,.55,.66],cRim:[1,.86,.72],cRimK:.6,cBack:.35,cUnder:[1,.8,.68],cUnderA:.25,wisp:[1,.93,.88],wispA:.5,disk:[1.7,1.5,1.2],stars:0,night:0,world:[1.02,.98,.94],far:[.94,.95,1.04],farHaze:.26,grade:[1.02,1,.98],sat:.98,bloomS:.3,bloomR:.5,bloomT:.95,moonAz:-78,moonEl:24,moon:[.86,.88,.92],wShallow:K(`#86cfc6`),wDeep:K(`#326c9c`),wRefl:[1,.97,.95],glint:.55,glintCol:[1,.9,.78],glintMoon:0,gSpread:.15,gSheen:.12,beam:0,dusk:0,evening:.25,birds:1},noon:{az:-150,el:62,shadeMin:62,keyHue:0,sun:K(`#fff5e6`),shadow:K(`#8290bc`),rim:K(`#fff1d6`),zenith:K(`#167586`),mid:K(`#04a8c0`),horizon:K(`#afe8f6`),fog:K(`#c8e6ea`),fogD:75e-5,glow:[1,.92,.75],glowA:.12,glowB:.25,haze:[.82,.93,.94],hazeA:.4,hgl:K(`#ffffff`),hglA:0,hglF:6,cTop:[1,.98,.94],cMid:[.8,.85,.9],cLow:[.42,.5,.63],cRim:[1,.98,.92],cRimK:.45,cBack:.1,cUnder:[1,.9,.8],cUnderA:0,wisp:[.96,.97,1],wispA:.55,disk:[3,2.9,2.6],stars:0,night:0,world:[1,1,1],far:[.96,1,1.06],farHaze:.14,grade:[1,1,1.01],sat:1.06,bloomS:.26,bloomR:.5,bloomT:1,moonAz:0,moonEl:-30,moon:[0,0,0],wShallow:K(`#58d6c8`),wDeep:K(`#1a5aa0`),wRefl:[1.12,.95,1.05],glint:.5,glintCol:[1,.97,.9],glintMoon:0,gSpread:.17,gSheen:.1,beam:0,dusk:0,evening:0,birds:1},golden:{az:-100,el:12,shadeMin:9,keyHue:.45,sun:K(`#ffc887`,1.02),shadow:K(`#5b7f90`),rim:K(`#ffbe74`,1.7),zenith:K(`#3f7a8e`),mid:K(`#d4b37c`),horizon:K(`#f6cf90`),fog:K(`#dfcaa4`),fogD:.001,glow:[1,.72,.36],glowA:.24,glowB:.45,haze:[.98,.82,.55],hazeA:.45,hgl:K(`#ffc480`),hglA:.45,hglF:7,cTop:[1,.84,.55],cMid:[.68,.54,.38],cLow:[.44,.35,.3],cRim:[1,.8,.42],cRimK:.9,cBack:.7,cUnder:[1,.74,.38],cUnderA:.6,wisp:[1,.86,.66],wispA:.45,disk:[1.6,1.3,.82],stars:0,night:0,world:[1.04,.96,.86],far:[1,.9,.82],farHaze:.14,grade:[1.02,1,.96],sat:1,bloomS:.26,bloomR:.5,bloomT:1.05,moonAz:0,moonEl:-30,moon:[0,0,0],wShallow:K(`#a2b590`),wDeep:K(`#2e5a76`),wRefl:[1.1,.96,.78],glint:1,glintCol:[1,.84,.56],glintMoon:0,gSpread:.14,gSheen:.16,beam:0,dusk:0,evening:.8,birds:1},sunset:{az:-112,el:4.5,shadeMin:6,keyHue:.45,sun:K(`#ffa676`,.92),shadow:K(`#5f5596`),rim:K(`#ff9448`,2.1),zenith:K(`#2c5078`),mid:K(`#c08ca4`),horizon:K(`#ffab68`),fog:K(`#8a76a2`),fogD:8e-4,glow:[1,.6,.28],glowA:.4,glowB:.55,haze:[1,.66,.42],hazeA:.38,hgl:K(`#ff8a5c`),hglA:.6,hglF:5,cTop:[.46,.33,.38],cMid:[.3,.22,.3],cLow:[.18,.14,.23],cRim:[1,.62,.28],cRimK:.9,cBack:.7,cUnder:[1,.5,.2],cUnderA:.95,wisp:[1,.62,.48],wispA:.45,disk:[2,1.55,1.05],stars:0,night:.3,world:[.94,.84,.8],far:[.5,.4,.62],farHaze:.2,grade:[1.02,.98,.96],sat:1.05,bloomS:.3,bloomR:.45,bloomT:1.05,moonAz:0,moonEl:-30,moon:[0,0,0],wShallow:K(`#9a90a2`),wDeep:K(`#2a3868`),wRefl:[1.05,.9,.85],glint:1,glintCol:[1,.66,.38],glintMoon:0,gSpread:.12,gSheen:.14,beam:.3,dusk:0,evening:.95,birds:.5},dusk:{az:-116,el:-3,shadeMin:18,keyHue:.4,sun:K(`#535d96`),shadow:K(`#40497a`),rim:K(`#ff9a6a`,.7),zenith:K(`#141a46`),mid:K(`#3a4c7c`),horizon:K(`#dd8e6c`),fog:K(`#343c66`),fogD:9e-4,glow:[1,.55,.35],glowA:.18,glowB:.12,haze:[.56,.45,.56],hazeA:.3,hgl:K(`#ff9a60`),hglA:.55,hglF:14,cTop:[.3,.27,.4],cMid:[.2,.2,.33],cLow:[.11,.12,.23],cRim:[1,.5,.6],cRimK:.95,cBack:.6,cUnder:[.9,.42,.5],cUnderA:.55,wisp:[.16,.13,.22],wispA:.25,disk:[0,0,0],stars:.45,night:1,world:[.4,.44,.64],far:[.32,.34,.56],farHaze:.3,grade:[.97,.98,1.04],sat:1.05,bloomS:.6,bloomR:.55,bloomT:.85,moonAz:-62,moonEl:11,moon:[.95,.88,.72],wShallow:K(`#6e78ae`),wDeep:K(`#4e4e92`),wRefl:[1,1,1],glint:.25,glintCol:[1,.62,.45],glintMoon:0,gSpread:.12,gSheen:.1,beam:1,dusk:1,evening:1,birds:0},night:{az:-84,el:19,shadeMin:15,keyHue:.55,sun:K(`#7d90c8`,.66),shadow:K(`#26305e`),rim:K(`#a8bce8`,.8),zenith:K(`#071131`),mid:K(`#172a5a`),horizon:K(`#33497e`),fog:K(`#141d3e`),fogD:7e-4,glow:[.62,.72,.98],glowA:.1,glowB:.22,haze:[.2,.25,.44],hazeA:.3,hgl:K(`#3a4e86`),hglA:.22,hglF:10,cTop:[.13,.155,.27],cMid:[.07,.09,.18],cLow:[.04,.05,.11],cRim:[.34,.38,.54],cRimK:.45,cBack:.35,cUnder:[.2,.22,.38],cUnderA:.05,wisp:[.035,.05,.11],wispA:.3,disk:[0,0,0],stars:1,night:1,world:[.3,.35,.58],far:[.17,.21,.4],farHaze:.22,grade:[.96,.98,1.06],sat:1.05,bloomS:.6,bloomR:.55,bloomT:.85,moonAz:-84,moonEl:19,moon:[.95,.88,.7],wShallow:K(`#264874`),wDeep:K(`#0e2048`),wRefl:[.9,.92,1],glint:.75,glintCol:[1,.92,.74],glintMoon:1,gSpread:.13,gSheen:.14,beam:1,dusk:0,evening:1,birds:0}};function Hu(e,t,n,r){let i=r;for(let r of Object.keys(e)){let a=e[r],o=t[r];if(Array.isArray(a)){let e=i[r],t=o;for(let r=0;r<3;r++)e[r]=a[r]+(t[r]-a[r])*n}else i[r]=a+(o-a)*n}return r}var Uu=e=>{let t={...e};for(let e in t)Array.isArray(t[e])&&(t[e]=[...t[e]]);return t},Wu=(e,t,n)=>{let r=t*Bu,i=n*Bu;return e.set(Math.sin(r)*Math.cos(i),Math.sin(i),Math.cos(r)*Math.cos(i))},Gu=3.6;function Ku(e){if(!e)return null;let t=e.toLowerCase().replace(/[^a-z]/g,``);return t===`goldenhour`?`golden`:zu.includes(t)?t:null}function qu(e=location.search){let t=new URLSearchParams(e);return t.get(`timelapse`)===`1`?`morning`:Ku(t.get(`tod`)??t.get(`time`))??`golden`}var Ju=class{post;shadow;looks=zu.map(e=>Vu[e]);from;to;k=1;idx;cur;lapse;lapseT=0;blend;lapseDone=!1;dirty=!0;shadowDir=new O;listeners=[];_water={shallow:new T,deep:new T,reflTint:new T,glitter:0,night:0,beam:0};constructor(e,t,n,r=!1){this.post=e,this.shadow=t,this.idx=zu.indexOf(n),this.cur=this.from=this.to=this.looks[this.idx],this.blend=Uu(this.looks[0]),this.lapse=r,this.lapse&&(this.idx=0),this.apply(this.lapse?this.looks[0]:this.cur)}get preset(){return zu[this.idx]}get evening(){return this.cur.evening}get birds(){return this.cur.birds}get night(){return this.cur.night}get water(){let e=this._water,t=this.cur;return e.shallow.setRGB(...t.wShallow),e.deep.setRGB(...t.wDeep),e.reflTint.setRGB(...t.wRefl),e.glitter=t.glint,e.night=t.night,e.beam=t.beam,e}onChange(e){this.listeners.push(e)}cycle(){this.set(zu[(this.idx+1)%zu.length])}set(e,t=!1){this.lapse=!1,this.idx=zu.indexOf(e),this.from=Uu(this.cur),this.to=this.looks[this.idx],this.k=+!!t,t&&(this.cur=this.to),this.dirty=!0;for(let t of this.listeners)t(e)}along(e){let t=this.looks.length-1,n=Math.min(t-1,Math.floor(e)),r=e-n;return Hu(this.looks[n],this.looks[n+1],r*r*(3-2*r)*.35+r*.65,this.blend)}update(e){let t=this.looks.length-1;if(this.lapse&&!this.lapseDone){this.lapseT+=e;let n=Math.min(t,Math.max(0,(this.lapseT-2)/56*t));this.cur=this.along(n),this.idx=Math.min(t,Math.round(n)),n>=t&&(this.lapseDone=!0,this.cur=this.looks[t]),this.dirty=!0}else if(this.k<1){this.k=Math.min(1,this.k+e/Gu);let t=this.k*this.k*(3-2*this.k);this.cur=this.k>=1?this.to:Hu(this.from,this.to,t,this.blend),this.dirty=!0}this.dirty&&=(this.apply(this.cur),!1)}apply(e){Wu(A.uSkySun.value,e.az,e.el),Wu(A.uSunDir.value,e.az,Math.max(e.el,e.shadeMin)),this.shadow.dir=Wu(this.shadowDir,e.az,Math.max(e.el,3)),A.uSunColor.value.setRGB(...e.sun),A.uShadowTint.value.setRGB(...e.shadow),A.uRimColor.value.setRGB(...e.rim),A.uSkyZenith.value.setRGB(...e.zenith),A.uSkyMid.value.setRGB(...e.mid),A.uSkyHorizon.value.setRGB(...e.horizon),A.uFogColor.value.setRGB(...e.fog),A.uFogDensity.value=e.fogD,A.uSunGlow.value.setRGB(...e.glow),A.uSunGlowAmt.value.set(e.glowA,e.glowB),A.uHaze.value.setRGB(...e.haze),A.uHazeAmt.value=e.hazeA,A.uHorizGlow.value.setRGB(...e.hgl),A.uHorizGlowK.value.set(e.hglA,e.hglF),A.uCloudTop.value.setRGB(...e.cTop),A.uCloudMid.value.setRGB(...e.cMid),A.uCloudLow.value.setRGB(...e.cLow),A.uCloudRim.value.setRGB(...e.cRim),A.uCloudK.value.set(e.cRimK,e.cBack,e.cUnderA),A.uCloudUnder.value.setRGB(...e.cUnder),A.uKeyHue.value=e.keyHue,A.uWisp.value.setRGB(...e.wisp),A.uWispAmt.value=e.wispA,A.uSunDisk.value.setRGB(...e.disk),A.uStars.value=e.stars,A.uNight.value=e.night,A.uWorldTint.value.setRGB(...e.world),A.uFarTint.value.setRGB(...e.far),A.uFarHaze.value=e.farHaze,Wu(A.uMoonDir.value,e.moonAz,e.moonEl),A.uMoonCol.value.setRGB(...e.moon),A.uGlint.value=e.glint,A.uGlintDir.value.copy(A.uSkySun.value).lerp(A.uMoonDir.value,e.glintMoon).normalize(),A.uGlintCol.value.setRGB(...e.glintCol),A.uGlintShape.value.set(e.gSpread,e.gSheen),A.uCloudLight.value.copy(A.uGlintDir.value),A.uWaterShallow.value.setRGB(...e.wShallow),A.uWaterDeep.value.setRGB(...e.wDeep),A.uWaterRefl.value.setRGB(...e.wRefl),au.uDusk.value=e.dusk,A.uBeam.value=e.beam,Pt.uGradeMul.value.setRGB(...e.grade),Pt.uSat.value=e.sat,this.post.bloom.strength=e.bloomS,this.post.bloom.radius=e.bloomR,this.post.bloom.threshold=e.bloomT}},Yu=`
  uniform vec2 uGridO;
  uniform float uBand;
  out vec3 vWPos;
  void main(){
    vec4 wp = modelMatrix * vec4(position, 1.0);
    if (uBand < 0.5) wp.xz += uGridO;
    wp.y = ${(-3).toFixed(3)} - 0.03 * uBand;
    vWPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,Xu=`
  ${Lt}
  ${lu}
  layout(location = 0) out vec4 gColor;
  layout(location = 1) out vec4 gNormal;
  uniform float uId;
  uniform float uBand;
  in vec3 vWPos;
  void main(){
    if (uBand < 0.5) {
      float u = vWPos.x - coastRoadX(vWPos.z) - coastWaterU(vWPos.z);
      if (vWPos.z > ${cu.z0.toFixed(1)} && vWPos.z < ${cu.z1.toFixed(1)} && u > ${(cu.outer+.4).toFixed(1)}) discard;
    }
    vec3 V = normalize(cameraPosition - vWPos);
    vec3 R = reflect(-V, vec3(0.0, 1.0, 0.0));
    float fres = pow(1.0 - max(V.y, 0.0), 3.0);
    float n = vnoise(vWPos.xz * 0.08 + uTime * 0.05) * 0.5 + vnoise(vWPos.xz * 0.23 - uTime * 0.07) * 0.5;
    vec3 body = mix(uWaterDeep, uWaterShallow, 0.18 + 0.12 * n);
    vec3 col = mix(body, skyColor(R) * uWaterRefl, 0.2 + 0.6 * fres);
    col += uGlintCol * uGlint * pow(max(dot(R, uGlintDir), 0.0), 160.0) * (0.6 + 0.8 * n);
    col = applyFog(col, vWPos);
    vec3 vn = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
    gColor = vec4(safe3(col), 1.0);
    gNormal = vec4(vn.xy * 0.5 + 0.5, uId / 32.0, 0.0);
  }`;function Zu(e){return new Be({glslVersion:g,uniforms:{...A,uGridO:e.uniforms.uGridO,uBand:e.uniforms.uBand,uId:{value:F.water}},vertexShader:Yu,fragmentShader:Xu})}var Qu={uGaze:{value:new je},uBlink:{value:0},uSmile:{value:.35},uLens:{value:1},uHatShade:{value:1}},$u=e=>{let t=new T(e);return`vec3(${t.r.toFixed(4)}, ${t.g.toFixed(4)}, ${t.b.toFixed(4)})`},q=e=>Number.isInteger(e)?e.toFixed(1):String(e);function ed(){return`
${Lt}
${Bt}
uniform vec3 uHeadC;
out vec3 vWPos; out vec3 vN; out vec3 vF; out vec3 vCol; out vec3 vDirB; out vec3 vRight;
void main(){
  vec3 p = position, n = normal;
  vF = position - uHeadC;
  skinPN(p, n);
  // The head bone's rotation (her face is rigid on it): skin three axes through the origin.
  vec3 o = vec3(0.0), rx = vec3(1.0, 0.0, 0.0), q2 = vec3(0.0), ry = vec3(0.0, 1.0, 0.0), q3 = vec3(0.0), rz = vec3(0.0, 0.0, 1.0);
  skinPN(o, rx); skinPN(q2, ry); skinPN(q3, rz);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWPos = wp.xyz;
  vN = normalize(mat3(modelMatrix) * n);
  vRight = normalize(mat3(modelMatrix) * rx);
  vCol = color;
  // View ray (camera to this point) in the head's bind frame.
  vDirB = transpose(mat3(modelMatrix) * mat3(normalize(rx), normalize(ry), normalize(rz))) * (wp.xyz - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`}function td(e){let t=e.eye,n=e.brow,r=e.lens;return`
${Lt}
${Rt}
uniform vec2 uGaze;
uniform float uBlink, uSmile, uLens, uHatShade;
in vec3 vWPos; in vec3 vN; in vec3 vF; in vec3 vCol; in vec3 vDirB; in vec3 vRight;

void over(inout vec3 c, vec3 k, float a){ c = mix(c, k, clamp(a, 0.0, 1.0)); }
float cov(float sd, float pw){ return 1.0 - smoothstep(-pw, pw, sd); }
float capsule(vec2 p, vec2 a, vec2 b, float ra, float rb){
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - mix(ra, rb, h);
}

const float EX = ${q(t.x)}, EY = ${q(t.y)}, HW = ${q(t.hw)}, HH = ${q(t.hh)}, TILT = ${q(t.tilt)};
const float IRX = ${q(t.irx)}, IRY = ${q(t.iry)};
// Upper lid: an almond arch peaking a little toward the inner side, sweeping down to a lifted
// outer corner; lower lid flatter.
float lidTop(float u){ float k = max(0.0, 1.0 - u * u); return HH * pow(k, 0.46) * (1.0 - 0.16 * u) + TILT * u; }
float lidBot(float u){ float k = max(0.0, 1.0 - u * u); return -0.62 * HH * pow(k, 0.7) * (1.0 + 0.1 * u) + TILT * u + 0.0005 * u; }

// One eye painted into c. p = face-plane point, sd = +1 her left eye (+x), -1 her right eye.
void paintEye(inout vec3 c, vec2 p, float sd, vec3 Le, float pw){
  vec2 e = vec2((p.x - sd * EX) * sd, p.y - EY);   // x toward the outer corner
  float u = e.x / HW;
  float open = 1.0 - uBlink;
  float uc = clamp(u, -1.0, 1.0);
  float t0 = lidTop(uc), b0 = lidBot(uc);
  float top = mix(mix(t0, b0, 0.82), t0, open);
  // Soft rosy-peach lid wash, deeper toward the outer corner.
  float crease = t0 + 0.0040 + 0.0007 * u;
  float lidA = smoothstep(-1.2, 0.3, u) * (1.0 - smoothstep(1.0, 1.32, u)) * smoothstep(crease + 0.0032, top, e.y) * step(top - 0.0004, e.y);
  over(c, c * ${$u(`#e2988a`)} * 1.18, lidA * 0.34);
  // Lid crease: a fine warm line over the middle of the lid.
  float dc = abs(e.y - crease) - 0.00024;
  float crA = cov(dc, pw) * smoothstep(-0.55, -0.25, u) * (1.0 - smoothstep(0.8, 1.02, u)) * (1.0 - smoothstep(0.0012, 0.003, pw));
  over(c, c * ${$u(`#a66b5d`)}, crA * 0.6);
  // The opening.
  float dIn = min(min(top - e.y, e.y - b0), (1.0 - abs(u)) * HW * 0.32);
  float inA = cov(-dIn, pw * 0.8);
  if (inA > 0.001) {
    vec3 sc = ${$u(`#fbf7f1`)};
    // Upper lid casts a soft cool shade over the white; the corners are pinker.
    float lidSh = smoothstep(0.0052, 0.0, top - e.y);
    sc = mix(sc, ${$u(`#a9b4cc`)}, lidSh * 0.85);
    sc = mix(sc, ${$u(`#e8c9c3`)}, smoothstep(0.55, 1.0, abs(u)) * 0.55);
    // Iris: a tall oval, deep blue at the top, luminous turquoise below, fine radial streaks.
    vec2 ic = vec2(0.0003 + uGaze.x * sd, 0.0010 + uGaze.y);
    vec2 q = (e - ic) / vec2(IRX, IRY);
    float r = length(q);
    float irA = cov((r - 1.0) * IRX, pw * 0.8);
    vec3 ir = mix(${$u(`#2f7fd0`)}, ${$u(`#14306a`)}, smoothstep(-0.2, 0.78, q.y));
    ir = mix(ir, ${$u(`#57c6ef`)}, smoothstep(0.0, -0.85, q.y) * 0.88);
    float glow = 1.0 - smoothstep(0.2, 0.95, length((q - vec2(0.0, -0.5)) / vec2(0.82, 0.42)));
    ir = mix(ir, ${$u(`#bff3ff`)}, glow * 0.55 * (1.0 - 0.7 * uNight));
    float ang = atan(q.y, q.x);
    float fineK = 1.0 - smoothstep(0.0005, 0.0015, pw);
    float streak = vnoise(vec2(ang * 10.0, r * 2.2)) - 0.5;
    ir *= 1.0 + streak * 0.38 * smoothstep(0.28, 0.62, r) * fineK;
    // Dark limbal ring and pupil, with a darker collar.
    ir = mix(ir, ${$u(`#0b1838`)}, smoothstep(0.68, 0.97, r) * 0.95);
    float pr = length((q - vec2(0.0, 0.07)) / vec2(0.36, 0.40));
    ir = mix(ir, ir * 0.6, (1.0 - smoothstep(0.9, 1.55, pr)) * 0.6);
    ir = mix(ir, ${$u(`#08112a`)}, cov((pr - 1.0) * 0.0026, pw * 0.8));
    // The upper lid's shadow across the top of the iris.
    ir *= mix(1.0, 0.48, smoothstep(0.0058, 0.0, top - e.y));
    vec3 ec = mix(sc, ir, irA);
    // Catch lights, on the same screen side in both eyes: a big soft one up and toward the
    // light side, a small one opposite below, a tiny sparkle on the lower rim.
    vec2 icF = vec2(sd * EX + ic.x * sd, EY + ic.y);
    float catchK = 1.0 - smoothstep(0.0016, 0.0045, pw);
    vec2 h1 = mat2(0.94, -0.34, 0.34, 0.94) * (p - (icF + vec2(-0.0026, 0.0032)));
    float c1 = cov((length(h1 / vec2(0.0019, 0.0025)) - 1.0) * 0.0019, pw * 0.7);
    float c2 = cov(length(p - (icF + vec2(0.0026, -0.0030))) - 0.0009, pw * 0.7);
    float c3 = cov(length(p - (icF + vec2(-0.0011, -0.0054))) - 0.0004, pw * 0.7) * fineK;
    over(ec, vec3(1.0), (c1 * 0.97 + c2 * 0.9 + c3 * 0.75) * catchK * (0.25 + 0.75 * open));
    over(c, ec * Le, inA);
  }
  // Upper lash line: fine at the inner corner, thickening outward, a small winged flick, and a
  // few fine lashes fanning up and out.
  float th = 0.0006 + 0.0028 * smoothstep(-0.8, 0.95, u);
  float dl = max(top - 0.0003 - e.y, e.y - (top + th));
  dl = max(dl, (abs(u) - 1.0) * HW);
  vec2 w0 = vec2(0.88 * HW, lidTop(0.88) + 0.0008), w1 = vec2(1.36 * HW, lidTop(0.88) + 0.0046 + 0.001 * (1.0 - open));
  dl = min(dl, capsule(e, w0, w1, 0.0015, 0.00018));
  float lashFine = 1.0 - smoothstep(0.0007, 0.0018, pw);
  for (int k = 0; k < 5; k++) {
    float fk = float(k);
    float uk = 0.18 + 0.18 * fk;
    vec2 a = vec2(uk * HW, mix(lidTop(uk), b0, 1.0 - open) + th * 0.5);
    vec2 dir = normalize(vec2(0.35 + 0.32 * fk, 1.0));
    float len = 0.0016 + 0.00055 * fk;
    dl = min(dl, capsule(e, a, a + dir * len, 0.00034, 0.00005) + (1.0 - lashFine) * 0.01);
  }
  over(c, ${$u(`#23130e`)} * min(Le, vec3(1.0)), cov(dl, pw * 0.8) * 0.97);
  // Lower lashes: a fine warm line on the outer two thirds, a soft shade under it.
  float bl = abs(e.y - (b0 - 0.0003)) - (0.00024 + 0.00036 * smoothstep(0.2, 0.95, u));
  float blA = cov(bl, pw * 0.8) * smoothstep(-0.15, 0.35, u) * (1.0 - smoothstep(0.98, 1.1, u));
  over(c, c * ${$u(`#7a4a3e`)}, blA * 0.85);
  float under = smoothstep(0.0030, 0.0, b0 - 0.0003 - e.y) * step(e.y, b0) * smoothstep(-0.4, 0.4, u) * (1.0 - smoothstep(0.9, 1.1, u));
  over(c, c * ${$u(`#e6b2a6`)}, under * 0.3);
}

// Brows: soft, natural, a little fuller at the inner end, arching at about two thirds out.
void paintBrow(inout vec3 c, vec2 p, float sd, float pw){
  float x = p.x * sd;
  float v = (x - ${q(n.x0)}) / ${q(n.x1-n.x0)};
  if (v < -0.1 || v > 1.1) return;
  float vc = clamp(v, 0.0, 1.0);
  float yc = ${q(n.y)} + ${q(n.arch)} * sin(3.14159 * min(1.0, vc * 1.15)) - ${q(n.drop)} * vc * vc;
  float sl = (${q(n.arch)} * 3.14159 * 1.15 * cos(3.14159 * min(1.0, vc * 1.15)) * step(vc * 1.15, 1.0) - 2.0 * ${q(n.drop)} * vc) / ${q(n.x1-n.x0)};
  float th = (0.00045 + 0.00135 * pow(1.0 - vc, 0.75)) * smoothstep(-0.06, 0.14, v);
  float d = abs(p.y - yc) / sqrt(1.0 + sl * sl) - th;
  d = max(d, (abs(v - 0.5) - 0.5) * ${q(n.x1-n.x0)});
  vec3 bc = mix(${$u(`#8a5c4c`)}, ${$u(`#5a3a2c`)}, smoothstep(0.05, 0.4, vc));
  // Softer at the inner end, crisp toward the tail.
  float a = mix(0.62, 0.92, smoothstep(0.0, 0.35, vc));
  over(c, bc, cov(d, pw * 0.8 + 0.00025 * (1.0 - vc)) * a);
}

// Sunglass lens (the frames share this outline): where the ray from this face point toward the
// eye crosses the lens plane. Returns coverage; lq = lens coordinates (-1..1).
const float LX = ${q(r.x)}, LY = ${q(r.y)}, LHW = ${q(r.hw)}, LHH = ${q(r.hh)}, LN = ${q(r.n)}, LFL = ${q(r.flare)}, LWR = ${q(r.wrap)}, LTI = ${q(r.tilt)}, LZ = ${q(r.z)};
float lens(vec3 fp, vec3 dB, float pw, out vec2 lq){
  lq = vec2(9.0);
  float s = fp.x >= 0.0 ? 1.0 : -1.0;
  vec3 n = vec3(LWR * s, -LTI, 1.0);
  vec3 D = -normalize(dB);
  float dn = dot(n, D);
  if (abs(dn) < 1e-4) return 0.0;
  float t = dot(n, vec3(s * LX, LY, LZ) - fp) / dn;
  if (t <= 0.0) return 0.0;
  vec3 h = fp + D * t;
  float y = h.y - LY, x = (s * h.x - LX) / (1.0 + LFL * y / LHH);
  lq = vec2(x / LHW, y / LHH);
  float F = pow(abs(lq.x), LN) + pow(abs(lq.y), LN);
  return cov((pow(F, 1.0 / LN) - 1.0) * LHH, pw * 1.5);
}

void main(){
  gFoot = max(length(dFdx(vWPos)), length(dFdy(vWPos)));
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 base = vCol;
  gSoftCast = 1.0;
  gHer = 1.0;
  vec3 shT = herShade(vec3(0.9, 0.75, 0.7));
  // By day the face is lit nearly all round; under the moon it keeps a lit and a shaded cheek.
  vec3 col = toonT(base, N, vWPos, 0.34 - 0.28 * uNight, 0.0, 0.5, 0.065 + 0.1 * uNight, shT);
  vec3 Lgt = col / max(base, vec3(0.02));
  float Lm = max(Lgt.r, max(Lgt.g, Lgt.b));
  vec3 Le = mix(Lgt, vec3(Lm), 0.35) * 0.95 + 0.05 * uSunColor;
  vec3 fp = vF;
  // Under the moon the face is painted with a lit and a shaded side (its normals are near flat):
  // a soft cel step across it just past the middle, the lit side catching cool moonlight and the
  // shaded side keeping the skin's warmth (lit about 1.7x the shade).
  float ks = dot(vRight, uSunDir) > 0.0 ? 1.0 : -1.0;
  // The step runs down the nose, then sweeps out under the shaded eye socket and round its
  // cheekbone (the light wraps under the eye), easing back in toward the jaw.
  float under = 1.0 - smoothstep(${q(e.blush.y)} + 0.002, LY - 0.004, fp.y);
  float ease = 1.0 - 0.55 * (1.0 - smoothstep(${q(e.mouth.y)}, ${q(e.blush.y)} - 0.006, fp.y));
  float bx = 0.004 - 0.6 * ${q(e.blush.x)} * under * ease * (1.0 - 0.3 * smoothstep(0.0, 0.03, -fp.x * ks));
  float kg = smoothstep(-0.006, 0.010, fp.x * ks - bx);
  col *= mix(vec3(1.0), mix(vec3(0.6, 0.54, 0.5), vec3(1.08, 1.16, 1.28), kg), uNight);
  vec3 shade = toonT(base, -normalize(uSunDir), vWPos, 0.34, 0.0, 0.0, 0.065, shT);
  // Hat brim: a soft painted shade over the upper face, lower when the sun is high.
  float line = 0.058 - 0.07 * clamp(uSunDir.y, 0.0, 1.0) + 0.003 * sin(fp.x * 180.0);
  float hat = smoothstep(line - 0.012, line + 0.012, fp.y) * uHatShade * (1.0 - 0.85 * uNight);
  col = mix(col, mix(col, shade, 0.8), hat * 0.62);
  // Under the jaw: the chin's soft painted shade on the throat (anime neck shadow), its edge
  // following the jaw line and dropping lower when the sun is high.
  float ax = abs(fp.x);
  float jaw = ${q(e.jaw.menton)} + ${q(e.jaw.lift)} * pow(min(ax / ${q(e.jaw.gx)}, 1.45), ${q(e.jaw.p)});
  jaw = ${q(e.jaw.zk)} + (jaw - ${q(e.jaw.zk)}) / ${q(e.jaw.lower)};
  float drop = 0.008 + 0.022 * clamp(uSunDir.y, 0.0, 1.0) + 0.003 * sin(fp.x * 140.0);
  float neckSh = smoothstep(jaw - drop - 0.004, jaw - drop + 0.003, fp.y) * (1.0 - smoothstep(jaw - 0.0005, jaw + 0.0035, fp.y));
  neckSh *= smoothstep(-0.04, 0.0, fp.z) * (1.0 - smoothstep(0.06, 0.085, ax));
  // In the face's own hue (not pink): ~15% darker.
  col = mix(col, col * vec3(0.86, 0.85, 0.83), neckSh * (1.0 - 0.6 * uNight));
  // By day the far cheek turns into one soft side-plane shade (~10%), in the skin's hue.
  float farC = smoothstep(0.03, 0.058, -fp.x * ks) * (1.0 - neckSh);
  col = mix(col, col * vec3(0.9, 0.895, 0.88), farC * (1.0 - uNight));
  float pw = length(fwidth(fp.xy)) * 0.7 + 1e-6;
  if (fp.z > 0.035) {
    vec2 p = fp.xy;
    // Blush: soft rose ovals with three faint diagonal strokes.
    for (int s = 0; s < 2; s++) {
      float sd = s == 0 ? 1.0 : -1.0;
      vec2 bq = (p - vec2(sd * ${q(e.blush.x)}, ${q(e.blush.y)})) / vec2(${q(e.blush.rx)}, ${q(e.blush.ry)});
      float bA = 1.0 - smoothstep(0.15, 1.0, length(bq));
      over(col, col * ${$u(`#f39b90`)} * 1.22, bA * 0.45);
      vec2 hq = mat2(0.86, 0.5, -0.5, 0.86) * vec2((p.x - sd * ${q(e.blush.x)}) * sd, p.y - ${q(e.blush.y)});
      float hatch = cov(abs(fract(hq.x / 0.0042 + 0.5) - 0.5) * 0.0042 - 0.00017, pw * 0.6) * (1.0 - smoothstep(0.45, 0.85, length(bq))) * (1.0 - smoothstep(0.0006, 0.0014, pw));
      over(col, col * ${$u(`#e2847c`)}, hatch * 0.28);
    }
    if (p.y > EY - 0.03 && p.y < EY + 0.04) {
      paintEye(col, p, 1.0, Le, pw);
      paintEye(col, p, -1.0, Le, pw);
      paintBrow(col, p, 1.0, pw);
      paintBrow(col, p, -1.0, pw);
    }
    // Nose: a short soft shade on the side away from the light, the tip's shade below it,
    // nostril hints, a small highlight on the tip.
    float ny = ${q(e.nose.y)}, nb = ${q(e.nose.yb)};
    float ns = dot(vRight, uSunDir) > 0.0 ? -1.0 : 1.0;
    float nd = capsule(p, vec2(ns * 0.0040, ny + 0.010), vec2(ns * 0.0047, ny - 0.001), 0.00018, 0.00048);
    over(col, col * ${$u(`#d99a8b`)}, cov(nd, pw * 1.4) * 0.38);
    over(col, col * ${$u(`#d8938a`)}, (1.0 - smoothstep(0.2, 1.0, length((p - vec2(0.0, nb - 0.0006)) / vec2(0.0052, 0.0014)))) * 0.45);
    for (int s = 0; s < 2; s++) {
      float sd = s == 0 ? 1.0 : -1.0;
      float nn = capsule(p, vec2(sd * 0.0017, nb + 0.0002), vec2(sd * 0.0040, nb + 0.0011), 0.00042, 0.0002);
      over(col, col * ${$u(`#bf7769`)}, cov(nn, pw) * 0.42);
    }
    over(col, mix(col, Le * base * 1.08, 0.5), (1.0 - smoothstep(0.2, 1.0, length((p - vec2(0.0012, ny + 0.0012)) / vec2(0.0018, 0.0012)))) * 0.25 * (1.0 - smoothstep(0.001, 0.002, pw)));
    // Mouth: a soft upper lip line lifting at the corners, coral lips, a small highlight.
    float ym = ${q(e.mouth.y)};
    float xm = p.x / ${q(e.mouth.hw)};
    if (abs(xm) < 1.45 && abs(p.y - ym) < 0.011) {
      float yl = ym + 0.0007 * xm * xm * (1.0 + 1.6 * uSmile) + 0.0011 * uSmile * pow(abs(xm), 3.0) - 0.0003 * exp(-xm * xm * 30.0);
      float tl = (0.00048 * (1.0 - 0.65 * xm * xm) + 0.00012) * step(abs(xm), 1.0);
      float ld = max(abs(p.y - yl) - tl, (abs(xm) - 1.0) * ${q(e.mouth.hw)});
      // Upper lip: a bow (two soft lobes either side of a dip at the philtrum).
      vec2 uq = (p - vec2(0.0, ym + 0.0019)) / vec2(0.0098, 0.0019);
      float upA = (1.0 - smoothstep(0.4, 1.0, length(uq))) * (1.0 - 0.45 * exp(-xm * xm * 40.0) * smoothstep(0.0, 0.6, uq.y));
      over(col, ${$u(`#d86a5c`)} * Le, upA * 0.78);
      float lo = 1.0 - smoothstep(0.35, 1.0, length((p - vec2(0.0, ym - 0.0033)) / vec2(0.0088, 0.0031)));
      over(col, ${$u(`#ea7d6c`)} * Le, lo * 0.9);
      over(col, mix(col, Le, 0.65), (1.0 - smoothstep(0.2, 1.0, length((p - vec2(-0.0016, ym - 0.0034)) / vec2(0.0030, 0.0008)))) * 0.38 * (1.0 - smoothstep(0.001, 0.002, pw)));
      over(col, ${$u(`#8f4038`)} * Le, cov(ld, pw * 0.8) * 0.85);
      for (int s = 0; s < 2; s++) {
        float sd = s == 0 ? 1.0 : -1.0;
        over(col, col * ${$u(`#b8645a`)}, cov(length(p - vec2(sd * ${q(e.mouth.hw*1.03)}, ym + 0.0009 + 0.0009 * uSmile)) - 0.00045, pw) * 0.55);
      }
      over(col, col * ${$u(`#dcb0a2`)}, (1.0 - smoothstep(0.3, 1.0, length((p - vec2(0.0, ym - 0.0080)) / vec2(0.0062, 0.0017)))) * 0.25);
    }
  }
  // Tinted lenses: a light, even warm-brown tint (the same density across the lens) and one clean
  // white reflection streak, so her eyes read clearly through them at every time of day.
  if (uLens > 0.5 && fp.z > 0.0) {
    vec2 lq;
    float lA = lens(fp, vDirB, pw, lq);
    if (lA > 0.0) {
      // A light, even warm-brown tint (about 20% darker, the same over the whole lens): her
      // irises, pupils and catch-lights stay clear through it.
      col = mix(col, col * ${$u(`#dcc6b2`)}, lA);
      // One clean white reflection streak (lens x is mirrored, + = outer): a straight diagonal band
      // from the upper outer corner down toward the lower inner side, passing outside the iris,
      // about 17% of the lens width, never under ~2 px wide (it stays put: lens space, AA by footprint).
      vec2 lm = vec2(lq.x * LHW, lq.y * LHH);
      vec2 sa = vec2(0.95 * LHW, LHH), sb = vec2(0.15 * LHW, -LHH);
      vec2 sd = normalize(sb - sa);
      float across = abs(dot(lm - sa, vec2(-sd.y, sd.x)));
      float shw = max(0.17 * LHW, pw * 1.4);
      float streak = cov(across - shw, pw * 0.9);
      over(col, vec3(mix(1.0, 0.5, uNight)), streak * 0.9 * lA);
    }
  }
  col = applyFog(col, vWPos);
  writeOut(col, N, 1.0);
}`}function nd(e,t){return new Be({glslVersion:g,uniforms:{...A,...Qu,uHeadC:{value:new O(...e.headC)},uShadowOn:{value:0},uCharShadowOn:{value:0},uId:{value:t},uMask:{value:1}},vertexShader:ed(),fragmentShader:td(e),vertexColors:!0})}var rd={id:F.rider,mt:P.linen,side:2,group:`shirt`},id={id:F.shorts,mt:P.linen,side:2,group:`shorts`},ad={skin:{id:F.skin,mt:P.skin,group:`skin`},hair:{id:F.hair,mt:P.hair,side:2,group:`hair`},shirt:rd,collar:rd,sleeve:rd,knot:rd,tail:rd,cami:{id:F.top,mt:P.cloth,side:2,group:`cami`},shorts:id,shorts_leg:id,sandal:{...id,mt:P.plain},metal:{...id,mt:P.metal},straw:{id:F.hat,mt:P.straw,side:2,group:`hat`},ribbon:{id:F.top,mt:P.cloth,side:2,group:`ribbon`},frame:{id:F.eye,mt:P.lacquer,group:`frame`}},od={ribbon:.5,sandal:.55,knot:.78};async function sd(e){let t=await new c().loadAsync(e),n=new Pe;n.name=`heroine`,n.add(t.scene);let r=null;if(t.scene.traverse(e=>{let t=e.userData.heroine;typeof t==`string`&&(r=JSON.parse(t))}),!r)throw Error(`heroine.glb carries no layout extras`);let i=r,a=nd(i.face,F.eye);Qu.uHatShade.value=+!!i.materials.includes(`straw`);let o=[],s=new Map,l=new Map,u=0;return t.scene.traverse(e=>{e.isBone&&s.set(e.name,e);let t=e;if(!t.isMesh)return;let n=t.geometry,r=t.material.name.replace(/\.\d+$/,``),i=n.attributes.position.count,c=n.getAttribute(`color`),d=new Float32Array(i*3).fill(1);if(c)for(let e=0;e<i;e++)d[e*3]=c.getX(e),d[e*3+1]=c.getY(e),d[e*3+2]=c.getZ(e);let p=od[r];if(p)for(let e=0;e<i*3;e++)d[e]*=p;n.setAttribute(`color`,new f(d,3));let m=n.getAttribute(`_wind`);n.setAttribute(`aWind`,m??new f(new Float32Array(i),1)),m&&n.deleteAttribute(`_wind`);let h=ad[r];n.setAttribute(`aMat`,new f(new Float32Array(i).fill(h?h.mt:P.skin),1));let g=r===`face`?`face`:h?.group??`skin`;l.has(g)||l.set(g,r===`face`?a:ud(g,h?.id??F.skin,h?.side??0)),t.material=l.get(g),t.userData.role=r,t.userData.group=g,t.userData.hatPart=r===`straw`||r===`ribbon`,t.userData.headPart=r===`face`,t.frustumCulled=!1,u+=(n.index?n.index.count:i)/3,o.push(t)}),{root:n,clips:new Map(t.animations.map(e=>[e.name,e])),mixer:new Le(t.scene),meta:i,bones:s,meshes:o,tris:u}}function cd(e){let t=new Map;for(let n of e.meshes){let e=n.userData.group;t.has(e)||t.set(e,[]),t.get(e).push(n)}let n=new Map,r=e.meshes[0],a=r.skeleton,o=a.bones.map(e=>e.name).join();for(let[e,s]of t){for(let e of s)if(e.skeleton.bones.map(e=>e.name).join()!==o||!e.bindMatrix.equals(r.bindMatrix))throw Error(`heroine: ${e.name} is bound differently`);let t=i(s.map(e=>e.geometry),!1);if(!t)throw Error(`heroine: merge failed for ${e}`);t.computeBoundingSphere();let c=new Ue(t,s[0].material);c.name=`heroine_${e}`,c.frustumCulled=!1,c.userData.group=e,c.userData.hatPart=e===`hat`||e===`ribbon`,c.userData.headPart=e===`face`,r.parent.add(c),c.bind(a,r.bindMatrix),n.set(e,c)}for(let t of e.meshes)t.removeFromParent(),t.geometry.dispose();return e.meshes=[...n.values()],n}var ld=`float sv = shadowVis(wpos, N);`;function ud(e,t,n){let r=Wt(t,1,n,0,!0);return e!==`shorts`||!r.fragmentShader.includes(ld)?r:new Be({glslVersion:r.glslVersion,uniforms:r.uniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader.replace(ld,`float sv = shadowVis(wpos + N * (0.025 * step(0.0, dot(N, uCharShadowDir))), N);`),defines:{...r.defines},vertexColors:!0,side:n,alphaToCoverage:!0})}var dd=new T(`#8a90b0`).lerp(new T(`#fff1dc`),.75),fd=`uniform vec3 uSunColor; uniform vec3 uShadowTint;
  vec3 todLight(){ return clamp(mix(uShadowTint, uSunColor, 0.75) / vec3(${dd.r.toFixed(4)}, ${dd.g.toFixed(4)}, ${dd.b.toFixed(4)}), 0.0, 1.2); }`,pd=64,md=24,hd=new we,gd=new we,_d=new O,vd=new O,yd=new E,bd=new O(0,1,0),xd=new O(1,1,1),Sd=null;function Cd(e){Sd=e}var wd=new O,Td=new we().makeScale(0,0,0),Ed=.3,Dd=class{water;group=new Pe;prints;rings;pInfo;rInfo;p=[];r=[];pNext=0;rNext=0;check=0;wadeT=[0,0];collarS=[0,0];uNow={value:0};constructor(e){this.water=e;let t=new Ee(.12,.27).rotateX(-Math.PI/2);this.pInfo=new Se(new Float32Array(256),4),t.setAttribute(`aInfo`,this.pInfo);let n=new Be({glslVersion:g,uniforms:{uNow:this.uNow,uSunColor:A.uSunColor,uShadowTint:A.uShadowTint},vertexShader:`
        in vec4 aInfo; out vec2 vUv; out vec4 vInfo;
        void main(){ vUv = uv; vInfo = aInfo; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform float uNow; in vec2 vUv; in vec4 vInfo;
        layout(location = 0) out vec4 gColor; layout(location = 1) out vec4 gNormal;
        void main(){
          // vInfo: side, birth time, wet 0..1, wipe start (or 0).
          vec2 q = (vUv - 0.5) * vec2(0.12, 0.27);
          q.x *= vInfo.x;
          // Sandal outline: heel, waist toward the arch, wide ball, rounded toes.
          float y = q.y / 0.125;
          float w = mix(0.034, 0.05, smoothstep(-0.9, 0.35, y)) - 0.008 * exp(-pow((y + 0.05) / 0.3, 2.0)) * step(0.0, -q.x);
          float d = max(abs(q.x + 0.004 * y) - w * sqrt(max(0.0, 1.0 - pow(abs(y), 6.0))), abs(y) - 1.0);
          float fw = fwidth(d) + 1e-4;
          float inside = 1.0 - smoothstep(-fw, fw, d);
          float rim = (1.0 - smoothstep(0.0, 0.012, abs(d - 0.006))) * (1.0 - inside);
          // Deeper under the heel and the ball.
          float press = 0.6 + 0.4 * max(exp(-pow((y + 0.62) / 0.25, 2.0)), exp(-pow((y - 0.45) / 0.3, 2.0)));
          float age = uNow - vInfo.y;
          float fade = (1.0 - smoothstep(25.0, 70.0, age)) * smoothstep(0.0, 0.08, age);
          if (vInfo.w > 0.0) fade *= 1.0 - smoothstep(0.0, 1.6, uNow - vInfo.w);
          float wet = vInfo.z;
          float dark = inside * press * mix(0.16, 0.3, wet) - rim * mix(0.08, 0.03, wet);
          if (fade * abs(dark) < 0.003) discard;
          vec3 m = vec3(1.0 - dark * fade);
          // Water standing in a fresh wet print: a faint cool sheen.
          m *= mix(vec3(1.0), vec3(0.94, 0.98, 1.06), inside * wet * fade * (1.0 - smoothstep(4.0, 15.0, age)));
          gColor = vec4(m, 1.0);
          gNormal = vec4(1.0);
        }`,transparent:!0,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});this.prints=new ze(t,n,pd),this.prints.count=0,this.prints.frustumCulled=!1,this.prints.renderOrder=1;let r=new Ee(1,1).rotateX(-Math.PI/2);this.rInfo=new Se(new Float32Array(104),4),r.setAttribute(`aInfo`,this.rInfo);let i=new Be({glslVersion:g,uniforms:{uNow:this.uNow,uSunColor:A.uSunColor,uShadowTint:A.uShadowTint,uWorldTint:A.uWorldTint,uNight:A.uNight},vertexShader:`
        in vec4 aInfo; out vec2 vUv; out vec4 vInfo;
        void main(){ vUv = uv; vInfo = aInfo; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`
        ${fd}
        uniform float uNow; uniform vec3 uWorldTint; uniform float uNight; in vec2 vUv; in vec4 vInfo;
        layout(location = 0) out vec4 gColor; layout(location = 1) out vec4 gNormal;
        void main(){
          vec2 q = (vUv - 0.5) * 2.0;
          float r = length(q);
          float ang = atan(q.y, q.x);
          vec3 light = todLight() * mix(vec3(0.95, 0.97, 1.0), vec3(0.35, 0.42, 0.55), uNight);
          if (vInfo.z > 0.5) {
            // Foam collar where a leg meets the water (vInfo: seed, strength): a soft lapping band
            // hugging the leg, broken into drifting arcs, in two painted steps; dimmer at night.
            float sd = vInfo.x;
            float rr = r + 0.035 * sin(uNow * 2.3 + sd) * (0.6 + 0.4 * sin(ang * 2.0 + sd));
            float band = smoothstep(0.27, 0.36, rr) * (1.0 - smoothstep(0.4, 0.78, rr));
            float br = 0.55 + 0.45 * sin(ang * 3.0 + uNow * 1.1 + sd) * sin(ang * 5.0 - uNow * 0.7 + sd * 2.0);
            float c = band * br;
            c = smoothstep(0.16, 0.3, c) * 0.7 + smoothstep(0.45, 0.6, c) * 0.3;
            c *= vInfo.y;
            if (c < 0.004) discard;
            gColor = vec4(light * uWorldTint * c * 0.34 * mix(1.0, 0.6, uNight), 0.0);
            gNormal = vec4(0.0);
            return;
          }
          // vInfo: birth, strength. Two rings spreading and thinning, broken into soft arcs.
          float age = uNow - vInfo.x;
          float a = 0.0;
          for (int k = 0; k < 2; k++) {
            float lag = float(k) * 0.35;
            float t = max(age - lag, 0.0);
            float R = 0.2 + 0.65 * (1.0 - exp(-t * 1.6));
            float w = 0.025 + 0.03 * t;
            float br = 0.75 + 0.25 * sin(ang * 5.0 + vInfo.x * 7.0 + float(k) * 2.0);
            a += (1.0 - smoothstep(0.0, w, abs(r - R))) * (1.0 - smoothstep(0.4, 1.9, t)) * step(lag, age) * br * (k == 0 ? 1.0 : 0.6);
          }
          a *= vInfo.y * (1.0 - smoothstep(0.85, 1.0, r));
          if (a < 0.004) discard;
          gColor = vec4(light * uWorldTint * a * 0.2, 0.0);
          gNormal = vec4(0.0);
        }`,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201});this.rings=new ze(r,i,26);for(let e=0;e<26;e++)this.rings.setMatrixAt(e,Td);this.rings.count=26,this.rings.frustumCulled=!1,this.rings.renderOrder=3,this.group.add(this.prints,this.rings)}plant(e,t,n,r,i,a,o){let s=this.water(e,n);if(s.depth>.015&&t<s.y+.05&&this.ring(e,n,o,Math.min(1,.5+s.depth*3)),a!==`sand`&&a!==`wetsand`||s.depth>.25)return;let c=this.pNext;this.pNext=(this.pNext+1)%pd,this.p[c]={x:e,y:t,z:n,yaw:r,side:i,t0:o,wet:Math.max(s.wet,a===`wetsand`?.8:0),wipe:0},this.prints.count=Math.max(this.prints.count,c+1);let l=hd.compose(_d.set(e,t+.012,n),yd.setFromAxisAngle(bd,r),xd);l.multiply(gd.makeTranslation(0,0,-.055)),this.prints.setMatrixAt(c,l),this.prints.instanceMatrix.needsUpdate=!0,this.pInfo.setXYZW(c,i,o,this.p[c].wet,0),this.pInfo.needsUpdate=!0}ring(e,t,n,r){let i=this.rNext;this.rNext=(this.rNext+1)%md,this.r[i]={x:e,z:t,t0:n,s:r},this.rInfo.setXYZW(i,n,r,0,0),this.rInfo.needsUpdate=!0}update(e,t,n){this.uNow.value=e;let r=hd;yd.identity();for(let t=0;t<this.r.length;t++){let n=this.r[t];if(!n)continue;let i=e-n.t0,a=this.water(n.x,n.z),o=Number.isFinite(a.y)?a.y+.01:-100,s=i<2.6&&i>=0?1.6:0;r.compose(_d.set(n.x,o,n.z),yd,vd.set(s,1,s)),this.rings.setMatrixAt(t,r)}for(let e=0;e<2;e++){let i=0,a=0;if(n&&Sd){let t=this.water(n[e].x,n[e].z);Number.isFinite(t.y)&&t.depth>.03&&n[e].y<t.y&&Sd(e,t.y,wd)&&(a=this.water(wd.x,wd.z).y,Number.isFinite(a)||(a=t.y),i=Math.min(1,(t.depth-.03)/.05)*Math.min(1,(t.y-n[e].y)/.04))}let o=this.collarS[e]+=(i-this.collarS[e])*(t>0?1-Math.exp(-8*t):1);o>.01?r.compose(_d.set(wd.x,a+.008,wd.z),yd,vd.set(Ed,1,Ed)):r.copy(Td),this.rings.setMatrixAt(md+e,r),this.rInfo.setXYZW(md+e,1.7+e*2.3,o,1,0)}if(this.rInfo.needsUpdate=!0,this.rings.instanceMatrix.needsUpdate=!0,n&&t>0)for(let r=0;r<2;r++){let i=this.water(n[r].x,n[r].z);i.depth>.03&&n[r].y<i.y+.03&&(this.wadeT[r]-=t,this.wadeT[r]<=0&&(this.ring(n[r].x,n[r].z,e,.45),this.wadeT[r]=1.3+.4*r))}if(this.check-=t,this.check<=0){this.check=.25;for(let t=0;t<this.p.length;t++){let n=this.p[t];!n||n.wipe>0||e-n.t0<1||this.water(n.x,n.z).depth>.02&&(n.wipe=e,this.pInfo.setW(t,e),this.pInfo.needsUpdate=!0)}}}resolve(e){for(let t=0;t<this.p.length;t++){let n=this.p[t];if(n){for(let r=n.t0+1;r<=e;r+=.4)if(this.water(n.x,n.z,r).depth>.02){n.wipe=r,this.pInfo.setW(t,r);break}}}this.pInfo.needsUpdate=!0}clear(){this.p=[],this.r=[],this.prints.count=0;for(let e=0;e<26;e++)this.rings.setMatrixAt(e,Td);this.rings.instanceMatrix.needsUpdate=!0,this.collarS[0]=this.collarS[1]=0,this.pNext=this.rNext=0}},Od={v:1.3,T:1.1},kd={v:3.4,T:20/30},Ad=Od.v*Od.T,jd=kd.v*kd.T,Md=(e,t=Od.v)=>{let n=Ad*Math.min(1,Math.max(t,.05)/Od.v);return n+(jd-n)*Fd(e,0,1)},Nd={crouch:.27,takeOff:.4,touchDown:.85,end:1.2};function Pd(e,t,n,r,i){let a=Nd;if(e>=0)return[a.crouch+e,Ld(0,.06,e)];if(n)return[a.takeOff+(a.touchDown-a.takeOff)*Math.min(t/i,.96),1];let o=a.touchDown+r;return o>=a.end?[a.end,0]:[o,1-Ld(.17,a.end-a.touchDown,r)]}var Fd=(e,t,n)=>Math.min(n,Math.max(t,e)),Id=e=>e-Math.floor(e),Ld=(e,t,n)=>{let r=Fd((n-e)/(t-e),0,1);return r*r*(3-2*r)},Rd=e=>Id(Math.sin(e*127.1+311.7)*43758.5453),zd=e=>Math.atan2(Math.sin(e),Math.cos(e)),Bd=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),Vd=new O,Hd=new O,Ud=new O,Wd=new O,Gd=new O,Kd=new O,qd=new O,Jd=360,Yd=.014,Xd=new E,Zd=new E,Qd=new E,$d=new O(0,1,0),ef=new O,tf=new O,nf=new O,rf=new O,af=new O,of=new O,sf=new O,cf=new O,lf=new O,uf=new O,df=new O,ff=new O,pf=new O,mf=new O,hf=new E,gf=new E,_f=[new O,new O],vf=[new E,new E],yf=[0,0,0],bf=Math.PI/180;function xf(e,t,n,r){let i=Math.cos(n),a=Math.sin(n),o=t.dot(e);return r.crossVectors(t,e),e.multiplyScalar(i).addScaledVector(r,a).addScaledVector(t,o*(1-i))}var Sf=[.27,.37,.47,.62,.78,.9,1.04,1.2],Cf=[14,12,30,54,48,28,18,14],wf=[-30,-48,100,26,16,30,14,8],Tf=[34,32,40,50,52,46,36,30],Ef=[0,2,4,10,12,6,2,0],Df=(e,t,n)=>e[t]+(e[t+1]-e[t])*n;function Of(e,t,n){let r=t>0?e:e-.025,i=0;for(;i<Sf.length-2&&r>Sf[i+1];)i++;let a=Ld(Sf[i],Sf[i+1],r),o=Df(Ef,i,a)*t;return n[0]=Df(Cf,i,a)+o,n[1]=Df(wf,i,a),n[2]=Df(Tf,i,a)-o*.5,n}var kf=.16,Af=.21,jf=.07;function Mf(e,t){e.parent.getWorldQuaternion(Qd),Zd.copy(Qd).invert().multiply(t).multiply(Qd),e.quaternion.premultiply(Zd),e.updateMatrixWorld(!0)}function Nf(e,t){e.parent.getWorldQuaternion(Qd),e.quaternion.copy(Qd.invert().multiply(t)),e.updateMatrixWorld(!0)}var J=(e,t)=>t.setFromMatrixPosition(e.matrixWorld);function Pf(e,t,n,r,i){let a=J(e,Gd),o=J(t,Kd),s=J(n,qd),c=a.distanceTo(o),l=o.distanceTo(s),u=Fd(r.distanceTo(a),1e-4,(c+l)*.9999),d=Vd.subVectors(s,a).normalize(),f=Hd.subVectors(o,a).normalize(),p=Ud.copy(f).negate(),m=Wd.subVectors(s,o).normalize(),h=Math.acos(Fd(d.dot(f),-1,1)),g=Math.acos(Fd(p.dot(m),-1,1)),_=Math.acos(Fd((l*l-c*c-u*u)/(-2*c*u),-1,1)),v=Math.acos(Fd((u*u-c*c-l*l)/(-2*c*l),-1,1)),y=ef.crossVectors(d,f).addScaledVector(i,.02).normalize(),b=Ud.subVectors(r,a).normalize(),x=Math.acos(Fd(d.dot(b),-1,1)),S=tf.crossVectors(d,b);Mf(t,Xd.setFromAxisAngle(y,v-g)),Mf(e,Xd.setFromAxisAngle(y,_-h)),S.lengthSq()>1e-12&&Mf(e,Xd.setFromAxisAngle(S.normalize(),x))}function Ff(e,t){if(!e?.contacts)return t;let n=e.duration;return[`R`,`L`].map(t=>(e.contacts[t]??[]).map(([e,t])=>[e/n,Id((t-e)/n)||+(t>e)]))}var If=(e,t)=>{for(let[n,r]of e){let e=Id(t-n);if(e<r)return[!0,e/r]}return[!1,0]},Lf=class{planted=!1;s=new je;psi=0;s0=new je;psi0=0;heel=new O;ball=new O;ank=new O;yaw=0;has=!1;gOff=0;cY=0;hov=0;restep=-1;kind=`wood`;swingT=0;sDown=!1;fx=0;fx0=0;fxT=0;fxI=0;hL=new O;bL=new O;hasL=!1;gS=NaN;plantT=0};function Rf(e,t){let n=qi;return t<=n.z0+.1&&t>=n.z1-.05&&e<n.x1+.45&&e>Ji-.45}function zf(e,t){let n=qi,r=t+Math.sign(t-e)*.07,i=Math.min(e,r),a=Math.max(e,r),o=Fd(Math.ceil((n.x1-(i+a)/2)/n.going),0,n.n),s=0,c=1/0;for(let e=Math.max(0,o-1);e<=Math.min(n.n,o+1);e++){let t=e===n.n?-1/0:n.x1-e*n.going-.01,r=e===0?1/0:n.x1-(e-1)*n.going-.03;if(a-i>r-t)continue;let o=i<t?t-i:a>r?r-a:0;Math.abs(o)<c&&(c=Math.abs(o),s=o)}return s}var Bf=new O,Vf=new O,Hf=new O,Uf=new O(-.005,.017,.045),Wf=[`face`,`hair`,`hat`,`ribbon`,`frame`,`shirt`,`cami`],Gf=class e{walker=new Pe;ground=null;groundOverride=null;settlePath=null;onPlant=null;onSettle=null;settleT=3;gazeTarget=null;shadowProxies=[];contact=[!1,!1];gait={stance:[{x:.1,z:0},{x:-.1,z:0}],heel:[{x:0,z:.05},{x:0,z:.05}],ball:[{x:0,z:-.15},{x:0,z:-.15}],strike:[.5,0]};idleFootQ=[new E,new E];soleDrop=[.07,.07];meshes;h;bone;act={};win;legs;legLen=.8;feet=[new Lf,new Lf];springs=[];headC=new O;eyeC=new O;arms;brimW=new O;brimP=new O;standK=1;fppOn=!1;fppArms=!1;simInit=!1;simAcc=0;lastPos=new O;vel=new O;vy=0;ay=0;wind=new O;settledAt=NaN;lookYaw=0;lookPitch=0;drop=0;sDrop=0;phLast=NaN;phRate=0;static async load(t=`./models/heroine.glb`){return new e(await sd(t))}constructor(e){this.h=e,this.meshes=cd(e),e.root.rotation.y=Math.PI,this.walker.add(e.root),this.walker.name=`rider`,this.bone=t=>{let n=e.bones.get(t);if(!n)throw Error(`heroine: no bone ${t}`);return n};let t=e.meta.clips??{};for(let[n,r]of[[`walk`,Od],[`run`,kd]]){let i=t[n];i?.speed&&(Math.abs(i.speed-r.v)>.001||Math.abs((e.clips.get(n)?.duration??0)-r.T)>.01)&&console.warn(`heroine: ${n} clip timing differs from the gait constants`)}for(let t of[`idle`,`walk`,`run`,`sit_tiller`,`jump`]){let n=e.clips.get(t);if(!n)throw Error(`heroine: no clip ${t}`);let r=e.mixer.clipAction(n);r.play(),r.setEffectiveWeight(0),this.act[t]=r}this.win={walk:Ff(t.walk,[[[.5,.62]],[[0,.62]]]),run:Ff(t.run,[[[.5,.36]],[[0,.36]]]),jump:Ff(t.jump,[[[0,.33],[.71,.29]],[[0,.33],[.71,.29]]])},this.walker.updateMatrixWorld(!0),this.legs=[`R`,`L`].map(e=>{let t=this.bone(`thigh_${e}`),n=this.bone(`shin_${e}`),r=this.bone(`foot_${e}`),i=this.bone(`toe_${e}`),a=J(r,new O),o=J(i,new O);return{thigh:t,shin:n,foot:r,toe:i,heelL:r.worldToLocal(new O(a.x,0,a.z+.045)),ballL:r.worldToLocal(new O(o.x,0,o.z))}});let n=this.legs[0];this.legLen=J(n.thigh,Gd).distanceTo(J(n.shin,Kd))+Kd.distanceTo(J(n.foot,qd));let r=this.bone(`head`),i=e.meta.face.headC;this.headC.copy(r.worldToLocal(e.root.localToWorld(new O(i[0],i[1],i[2])))),this.eyeC.copy(r.worldToLocal(e.root.localToWorld(new O(i[0],i[1]-.009,i[2]+.075)))),this.brimW.copy(r.worldToLocal(e.root.localToWorld(new O(i[0]+.118,i[1]-.012,i[2]+.07)))),this.brimP.copy(r.worldToLocal(e.root.localToWorld(new O(i[0]+.1,i[1]+.075,i[2]+.13)))),this.arms=[`L`,`R`].map(e=>({s:e===`L`?1:-1,up:this.bone(`upperarm_${e}`),fore:this.bone(`forearm_${e}`),hand:this.bone(`hand_${e}`)})),Cd((e,t,n)=>this.legAt(e,t,n));let a=(e,t)=>{let n=e.length===3?[.42,.33,.25]:[.55,.45];this.springs.push({bones:e.map(this.bone),share:n,gain:.05,inertia:.6,max:.4,hz:1.6,head:!1,droop:0,twist:0,o:new O,ov:new O,prev:new O,lag:new O,lagV:new O,...t})};for(let e of[`Fringe`,`SideL`,`SideR`,`EarL`,`EarR`,`BackL`,`Back`,`BackR`]){let t=e===`Fringe`||e.startsWith(`Side`);a([1,2,3].map(t=>`hair${e}_${t}`),{gain:t?.035:.055,inertia:t?.35:.6,max:t?.22:.45,hz:t?2.2:1.5,head:!0})}for(let e of[`L`,`R`])a([1,2,3].map(t=>`ribbon_${e}${t}`),{gain:.13,inertia:1,max:1,hz:1.2,droop:.09,twist:.35}),a([1,2].map(t=>`knot_${e}${t}`),{gain:.03,inertia:.5,max:.25,hz:2.4});for(let e of[`hat`,`ribbon`,`face`]){let t=this.meshes.get(e);if(!t)continue;t.userData.noCast=!0;let n=new Ue(t.geometry,Kf);n.name=`${t.name}_shadow`,n.frustumCulled=!1,n.userData.shadowProxy=!0,n.layers.set(4),t.parent.add(n),n.bind(t.skeleton,t.bindMatrix),this.shadowProxies.push(n)}let o=this.meshes.get(`shorts`);if(o){let e=o.geometry.attributes.position,t=Math.max(1,Math.floor(e.count/Jd)),n=o.skeleton,r=n.bones.indexOf(this.legs[0].thigh),i=r>=0?Vd.setFromMatrixPosition(new we().copy(n.boneInverses[r]).invert()).x:-1;for(let n=0;n<e.count&&this.clearIdx.length<Jd;n+=t)this.clearIdx.push(n),this.clearLeg.push(e.getX(n)*i>0?0:1),this.clearPts.push(new O);this.shortsMesh=o}this.fingers=[`R`,`L`].map(e=>[`index`,`middle`,`ring`,`pinky`].map(t=>[this.bone(`${t}1_${e}`),this.bone(`${t}2_${e}`)])),Qu.uLens.value=1,this.walker.add(Jf(.62,.62)),this.weights(1,0,0,0,0),e.mixer.update(0),this.walker.updateMatrixWorld(!0);for(let e=0;e<2;e++){let t=this.legs[e],n=J(t.foot,new O),r=t.foot.localToWorld(t.heelL.clone()),i=t.foot.localToWorld(t.ballL.clone());this.gait.stance[e]={x:n.x,z:n.z},this.gait.heel[e]={x:r.x-n.x,z:r.z-n.z},this.gait.ball[e]={x:i.x-n.x,z:i.z-n.z},this.soleDrop[e]=n.y-Math.min(r.y,i.y),t.foot.getWorldQuaternion(this.idleFootQ[e]),this.gait.strike[e]=this.win.walk[e][0]?.[0]??(e===0?.5:0)}}setFirstPerson(e,t=e){if(t&&=e,e===this.fppOn&&t===this.fppArms)return;this.fppOn=e,this.fppArms=t;for(let t of Wf){let n=this.meshes.get(t);n&&(e?n.layers.disable(0):n.layers.enable(0))}let n=this.meshes.get(`skin`);n&&(e&&!t?n.layers.disable(0):n.layers.enable(0))}setSkirtHidden(e){}eyeWorld(e){return this.walker.updateMatrixWorld(!0),this.bone(`head`).localToWorld(e.copy(this.eyeC))}headWorld(e){return this.walker.updateMatrixWorld(!0),this.bone(`head`).localToWorld(e.copy(this.headC))}get standing(){return this.standK}footWorld(e,t=new O){return this.walker.updateMatrixWorld(!0),J(this.legs[e].foot,t)}soleWorld(e,t,n){let r=this.legs[e];r.foot.localToWorld(t.copy(r.heelL)),r.foot.localToWorld(n.copy(r.ballL))}reset(){for(let e of this.feet)Object.assign(e,new Lf,{planted:!0});this.simInit=!1,this.phLast=NaN,this.drop=this.sDrop=0}update(e,t){e===0&&t.time!==this.settledAt&&!Number.isNaN(t.time)?this.settle(t):this.step(e,t)}settle(e){let t=this.settleT,n=1/60;this.onSettle?.();let r=this.walker,i=r.position.clone(),a=r.quaternion.clone(),o=new De().setFromQuaternion(a,`YXZ`).y,s=new O(-Math.sin(o),0,-Math.cos(o)),c=!e.boating&&e.speed>.05,l={...e};for(let e of this.feet)Object.assign(e,new Lf);this.simInit=!1;let u=Math.round(t/n);for(let t=u;t>=0;t--){let a=t*n;if(this.settlePath){let i=this.settlePath(e.time-a);r.updateMatrixWorld(!0),this.step(t===u?0:n,t===0?e:i);continue}if(l.time=e.time-a,c&&(l.phase=e.phase-e.speed*a/Md(e.run,e.speed)*Math.PI*2,r.position.copy(i).addScaledVector(s,-e.speed*a),this.ground)){let e=this.ground(r.position.x,r.position.z,i.y);e&&(r.position.y=e.h)}r.updateMatrixWorld(!0),this.step(t===u?0:n,l)}r.position.copy(i),r.quaternion.copy(a),this.settledAt=e.time}pose=null;keepPose(){let e=this.h.bones,t=this.pose??=new Float64Array(e.size*10),n=0;for(let r of e.values())r.position.toArray(t,n),r.quaternion.toArray(t,n+3),r.scale.toArray(t,n+7),n+=10}restorePose(){let e=this.pose;if(!e)return;let t=0;for(let n of this.h.bones.values())n.position.fromArray(e,t),n.quaternion.fromArray(e,t+3),n.scale.fromArray(e,t+7),t+=10}weights(e,t,n,r,i){let a=e+t+n+r+i||1;this.act.idle.setEffectiveWeight(e/a),this.act.walk.setEffectiveWeight(t/a),this.act.run.setEffectiveWeight(n/a),this.act.sit_tiller.setEffectiveWeight(r/a),this.act.jump.setEffectiveWeight(i/a)}step(e,t){let n=this.walker;n.updateMatrixWorld(!0);let r=Fd(t.seat??0,0,1);this.standK=1-r;let i=Vd.setFromMatrixPosition(n.matrixWorld);if(!this.simInit||i.distanceTo(this.lastPos)>1.5)this.simInit=!1,this.vel.set(0,0,0),this.vy=this.ay=0;else if(e>0){let t=(i.y-this.lastPos.y)/e;this.ay=Bd(this.ay,Fd((t-this.vy)/e,-30,30),8,e),this.vy=t,this.vel.lerp(Hd.subVectors(i,this.lastPos).divideScalar(e).clampLength(0,12),1-Math.exp(-10*e))}this.lastPos.copy(i);let a=Fd(t.run,0,1),o=t.boating&&r>.5?0:Fd(t.speed/Od.v,0,1),s=r>0?0:Fd(t.jumpW??0,0,1),c=(1-r)*(1-s);this.weights(c*(1-o),c*o*(1-a),c*o*a,r,(1-r)*s);let l=Id(t.phase/(Math.PI*2));this.act.walk.time=l*this.act.walk.getClip().duration,this.act.run.time=l*this.act.run.getClip().duration,this.act.idle.time=Id(t.time/this.act.idle.getClip().duration)*this.act.idle.getClip().duration,this.act.sit_tiller.time=Id(t.time/this.act.sit_tiller.getClip().duration)*this.act.sit_tiller.getClip().duration,this.act.jump.time=Fd(t.jumpT??0,0,this.act.jump.getClip().duration-1e-4),this.restorePose(),this.h.mixer.update(0),this.keepPose(),n.updateMatrixWorld(!0),this.faceAnim(t),this.bodyLean(t,r);let u=!!t.boating||r>0;this.feetIK(e,t,u,o,a,s),r>0?this.seatLegs(r):this.bodyLife(t,o,a,s),t.reach&&(t.reachW??0)>.001&&this.reachIK(t.reach,t.reachW,t.reachSide??-1),r<.5&&this.handsClearShorts(),r>0&&t.grip&&this.armIK(t.grip,r),this.secondary(e,t,r),this.simInit=!0}bodyLean(e,t){let n=this.walker,r=Vd.set(0,0,-1).applyQuaternion(n.quaternion),i=Hd.set(1,0,0).applyQuaternion(n.quaternion),a=Fd(e.turn*e.speed*.035,-.12,.12)*(1-t),o=(Fd(-e.turn*.18,-.12,.12)-(e.roll??0)*.55)*t,s=Fd(-this.ay*.012,-.08,.08)*t,c=a+o;Xd.setFromAxisAngle(r,-c*.55),Mf(this.bone(`spine`),Xd),Xd.setFromAxisAngle(r,-c*.45),Mf(this.bone(`spine1`),Xd),s!==0&&Mf(this.bone(`spine1`),Xd.setFromAxisAngle(i,s));let l=c*.4;Mf(this.bone(`neck`),Xd.setFromAxisAngle($d,this.lookYaw*.4)),Mf(this.bone(`neck`),Xd.setFromAxisAngle(i,this.lookPitch*.35)),Mf(this.bone(`head`),Xd.setFromAxisAngle($d,this.lookYaw*.6)),Mf(this.bone(`head`),Xd.setFromAxisAngle(i,this.lookPitch*.65)),Mf(this.bone(`head`),Xd.setFromAxisAngle(r,l))}feetIK(e,t,n,r,i,a){let o=this.walker,s=Id(t.phase/(Math.PI*2)),c=(t.air??0)>.5,l=r<.12&&a<.5,u=o.position.y;if(e>0){if(Number.isFinite(this.phLast)){let t=Id(s-this.phLast)/e;t<4&&(this.phRate=t)}this.phLast=s}let d=Vd.set(1,0,0).applyQuaternion(o.quaternion).clone(),f=[],p=[],m=new O,h=new O;for(let r=0;r<2;r++){let d=this.legs[r],g=this.feet[r];d.foot.localToWorld(m.copy(d.heelL)),d.foot.localToWorld(h.copy(d.ballL));let _=J(d.foot,new O),v=Math.atan2(-(h.x-m.x),-(h.z-m.z)),y,b=0;if(n||c)y=!1;else if(a>=.5)y=If(this.win.jump[r],(t.jumpT??0)/Nd.end)[0];else if(l)y=!0;else{let e=i>.5?this.win.run[r]:this.win.walk[r];if([y]=If(e,s),!y){let[t,n]=e[0];b=Fd((Id(s-t)-n)/(1-n),0,1)}}if(g.restep>=0&&(y=!1),this.contact[r]=y,y){if(!g.planted){g.planted=!0,o.worldToLocal(g.hL.copy(m)),o.worldToLocal(g.bL.copy(h)),g.hasL=!l;let n=this.groundAt(h.x+g.s.x+g.fx,h.z+g.s.y,u);if(g.kind=n?.kind??g.kind,e>0){let e=J(d.foot,Gd);this.onPlant?.(e.x+g.s.x+g.fx,n?.h??u,e.z+g.s.y,v+g.psi,r===0?1:-1,g.kind,t.time)}}else if(g.has){let e=m.y<h.y,t=e?m:h,n=e?g.heel:g.ball,r=Ud.subVectors(n,g.ank).applyAxisAngle($d,g.psi).add(g.ank);r.x+=g.s.x,r.z+=g.s.y,g.psi=Fd(g.psi-zd(v-g.yaw),-1.1,1.1);let i=Wd.subVectors(t,_).applyAxisAngle($d,g.psi).add(_);g.s.set(r.x-i.x,r.z-i.z).clampLength(0,.4)}g.s0.copy(g.s),g.psi0=g.psi,g.swingT=0,(g.plantT<.15&&!l||l&&Number.isFinite(g.gS))&&g.restep<0&&e>0&&(g.fx=Bd(g.fx,g.fxI,l?22:30,e)),g.plantT+=e}else{g.plantT=0,g.planted&&(g.planted=!1,g.s0.copy(g.s),g.psi0=g.psi,g.fx0=g.fx,g.swingT=0),g.swingT+=e;let t=n||c||a>=.5?Ld(0,.25,g.swingT):Ld(0,.75,b);if(g.restep<0){g.s.copy(g.s0).multiplyScalar(1-t),g.psi=g.psi0*(1-t);let e=0;if(!n&&!c&&a<.5&&g.hasL&&!l){let t=i>.5?this.win.run[r]:this.win.walk[r],n=this.phRate>.05?Math.min(Id(t[0][0]-s)/this.phRate,1):0;Bf.copy(g.hL).applyMatrix4(o.matrixWorld).addScaledVector(this.vel,n),Vf.copy(g.bL).applyMatrix4(o.matrixWorld).addScaledVector(this.vel,n),Rf((Bf.x+Vf.x)/2,(Bf.z+Vf.z)/2)&&(e=zf(Bf.x,Vf.x))}g.fx=g.fx0+(e-g.fx0)*t}}g.heel.copy(m),g.ball.copy(h),g.ank.copy(_),g.yaw=v,g.has=!0;let x=0;if(g.restep>=0){g.restep+=e;let t=Ld(0,.3,g.restep);g.s.copy(g.s0).multiplyScalar(1-t),g.psi=g.psi0*(1-t),g.fx=g.fx0+(g.fxT-g.fx0)*t,x=.045*Math.sin(Math.PI*Fd(g.restep/.3,0,1)),g.restep>=.3&&(g.restep=-1,g.planted=!1)}Bf.subVectors(m,_).applyAxisAngle($d,g.psi).add(_),Vf.subVectors(h,_).applyAxisAngle($d,g.psi).add(_),Bf.x+=g.s.x+g.fx,Bf.z+=g.s.y,Vf.x+=g.s.x+g.fx,Vf.z+=g.s.y;let S=!n&&!c&&!t.busy&&Rf((Bf.x+Vf.x)/2,(Bf.z+Vf.z)/2);g.fxI=S?g.fx+zf(Bf.x,Vf.x):0;let C=g.restep>=0?Fd(g.restep/.3,0,1):b;g.gS=NaN;let w=0;if(S){let e=this.groundAt(Bf.x,Bf.z,u),t=this.groundAt(Vf.x,Vf.z,u),n=this.groundAt((Bf.x+Vf.x)/2,(Bf.z+Vf.z)/2,u),r=this.groundAt(Vf.x+(Vf.x-Bf.x)*.9,Vf.z+(Vf.z-Bf.z)*.9,u),i=Math.max(e?.h??-1/0,t?.h??-1/0),a=y||C>.7?n?.h:Math.max(i,g.restep>=0?-1/0:r?.h??-1/0);a!==void 0&&Number.isFinite(a)&&(w=Fd(a-u,-.35,.35),g.gS=a)}else if(!n&&!c){let e=J(d.foot,Gd),t=this.groundAt(e.x+g.s.x+g.fx,e.z+g.s.y,u);t&&(w=Fd(t.h-u,-.35,.35))}g.gOff=e>0&&this.simInit?Bd(g.gOff,w,y||S&&w>g.gOff?40:18,e):w;let ee=S?.25:.08,te=y&&!n&&!c?Fd(u-Math.min(m.y,h.y),-ee,ee):0;g.cY=y&&!S||e<=0||!this.simInit?te:Bd(g.cY,te,y?30:10,e);let ne=_.clone();if(ne.x+=g.s.x+g.fx,ne.z+=g.s.y,ne.y+=g.gOff+x+g.cY,S&&!y){let e=ne.y-_.y;Hf.subVectors(Vf,Bf).setY(0).normalize().multiplyScalar(.07).add(Vf);let t=.03*(1-Ld(.7,1,C)),n=Math.hypot(this.vel.x,this.vel.z),r=n>.1?.1*(1-Ld(.55,.8,C))/n:0,i=0;for(let n of[Bf,Vf,Hf])for(let a of[0,r])for(let r of[0,-.035,.035]){let o=this.groundAt(n.x+this.vel.x*a+r,n.z+this.vel.z*a,u);o&&(i=Math.max(i,o.h+t-(n.y+e)))}ne.y+=i}if(!S&&!y&&!n&&!c&&!t.boating&&g.restep<0){let e=ne.y-_.y,t=0;for(let n of[Bf,Vf]){let r=this.groundAt(n.x,n.z,u);r&&Math.abs(r.h-u)<.3&&(t=Math.max(t,r.h-(n.y+e)))}ne.y+=Math.min(t,.05)}if(g.hov=S&&y&&Number.isFinite(g.gS)?Math.min(Bf.y,Vf.y)+ne.y-_.y-g.gS:0,n&&t.busy&&!c){let e=this.groundAt(ne.x,ne.z,u),t=Math.min(m.y,h.y)+(ne.y-_.y);e&&t<e.h&&(ne.y+=e.h-t)}let re=d.foot.getWorldQuaternion(new E).premultiply(Xd.setFromAxisAngle($d,g.psi)),ie=t.stepP&&t.stepW?Fd(t.stepW[r],0,1):0;if(ie>.001){let n=t.stepP[r],i=t.stepYaw?.[r]??0;if(ne.lerp(Ud.set(n.x,n.y+this.soleDrop[r],n.z),ie),re.slerp(Xd.setFromAxisAngle($d,i).multiply(this.idleFootQ[r]),ie),ie>=.5){let a=!!t.stepDown?.[r];this.contact[r]=a,a&&!g.sDown&&e>0&&this.onPlant?.(n.x,n.y,n.z,i,r===0?1:-1,this.groundAt(n.x,n.z,n.y+.3)?.kind??g.kind,t.time),g.sDown=a}ie>.999&&(g.planted=!0,g.s.set(0,0),g.s0.set(0,0),g.psi=g.psi0=0,g.fx=g.fx0=0,g.restep=-1)}else g.sDown=!1;f.push(ne),p.push(re)}if(l&&!n&&!c&&this.feet[0].restep<0&&this.feet[1].restep<0){let t=e=>Math.max(e.s.length()/.1,Math.abs(e.psi)/.35,Math.abs(e.fxI-e.fx)/.015,e.hov/.03),n=t(this.feet[0]),r=t(this.feet[1]),i=n>=r?0:1;if(Math.max(n,r)>1&&e>0){let e=this.feet[i];e.restep=0,e.s0.copy(e.s),e.psi0=e.psi,e.fx0=e.fx,e.fxT=e.fxI,this.contact[i]=!1}}let g=0;for(let e=0;e<2;e++){let t=J(this.legs[e].thigh,Gd).distanceTo(f[e])-this.legLen*.985;t>0&&(g=Math.max(g,Math.min(t*1.1,Number.isFinite(this.feet[e].gS)?.45:.3)))}let _=0;for(let e of this.feet)Number.isFinite(e.gS)&&(_=Math.max(_,Fd(u-e.gS,0,.25)*.8));this.sDrop=e>0&&this.simInit?Bd(this.sDrop,_,8,e):_;let v=Math.max(g,this.sDrop);if(this.drop=v>this.drop||e===0?v:Bd(this.drop,v,10,e),this.drop>1e-4){let e=this.bone(`hips`),t=J(e,Kd);t.y-=this.drop,e.position.copy(e.parent.worldToLocal(t)),e.updateMatrixWorld(!0)}for(let e=0;e<2;e++){let t=this.legs[e];Pf(t.thigh,t.shin,t.foot,f[e],d),Nf(t.foot,p[e])}}groundAt(e,t,n){if(this.groundOverride){let r=this.groundOverride(e,t,n);if(r)return r}return this.ground?this.ground(e,t,n):{h:n,kind:`wood`}}armIK(e,t){let n=this.bone(`upperarm_R`),r=this.bone(`forearm_R`),i=this.bone(`hand_R`),a=i.getWorldQuaternion(new E),o=Ud.copy(e).add(Uf).applyMatrix4(this.walker.matrixWorld),s=J(i,Wd);o.lerpVectors(s,o,t).clone(),Pf(n,r,i,o.clone(),new O(0,-1,0)),Nf(i,a)}shortsMesh=null;clearIdx=[];clearLeg=[];clearPts=[];fingers=[];handsClearShorts(){let e=this.shortsMesh;if(e){this.walker.updateMatrixWorld(!0),e.skeleton.update();for(let t=0;t<this.clearIdx.length;t++)e.getVertexPosition(this.clearIdx[t],this.clearPts[t]).applyMatrix4(e.matrixWorld);for(let e=0;e<2;e++){let t=this.legs[e],n=this.arms[1-e];J(t.thigh,Bf),J(t.shin,Vf).sub(Bf);let r=Math.max(Vf.lengthSq(),1e-6),i=Yd;for(let[t,n]of this.fingers[e]){J(n,Hf).sub(J(t,ff)).multiplyScalar(1.6).add(ff);let a=1e9,o=-1;for(let t=0;t<this.clearIdx.length;t++){if(this.clearLeg[t]!==e)continue;let n=this.clearPts[t].distanceToSquared(Hf);n<a&&(a=n,o=t)}if(o<0||a>.0064)continue;let s=this.clearPts[o],c=Fd(df.subVectors(s,Bf).dot(Vf)/r,0,1.2);df.copy(Bf).addScaledVector(Vf,c),uf.subVectors(s,df);let l=uf.length();if(l<1e-4)continue;uf.divideScalar(l);let u=lf.subVectors(Hf,s).dot(uf);u<i&&(i=u,mf.copy(Hf))}if(i>=Yd||(J(this.legs[0].thigh,cf).add(J(this.legs[1].thigh,sf)).multiplyScalar(.5),mf.sub(cf),J(this.bone(`neck`),sf).sub(cf).normalize(),mf.addScaledVector(sf,-mf.dot(sf)),mf.lengthSq()<1e-6))continue;mf.normalize(),J(n.up,cf),pf.subVectors(J(n.hand,sf),cf);let a=pf.length();lf.crossVectors(pf,mf),!(lf.lengthSq()<1e-8||a<.1)&&(lf.normalize(),Mf(n.up,Xd.setFromAxisAngle(lf,Math.min(.35,(Yd-i)/a))))}}}chestFrame(){J(this.bone(`spine2`),sf),J(this.bone(`neck`),nf).sub(sf).normalize(),J(this.arms[0].up,rf).sub(J(this.arms[1].up,sf)).normalize(),af.crossVectors(rf,nf).normalize(),rf.crossVectors(nf,af).normalize()}aimArm(e,t,n,r,i,a){if(i<=.001)return;let o=this.arms[e>0?0:1];lf.copy(nf).multiplyScalar(-Math.cos(t*bf)).addScaledVector(rf,e*Math.sin(t*bf)),xf(lf,rf,-n*bf,ff).normalize(),uf.copy(af).multiplyScalar(.7).addScaledVector(rf,-.4*e).addScaledVector(nf,.5),uf.addScaledVector(lf,-uf.dot(lf)).normalize(),df.copy(lf).multiplyScalar(Math.cos(r*bf)).addScaledVector(uf,Math.sin(r*bf)),ff.subVectors(J(o.fore,cf),J(o.up,sf)).normalize(),Mf(o.up,gf.identity().slerp(hf.setFromUnitVectors(ff,lf),i)),ff.subVectors(J(o.hand,cf),J(o.fore,sf)).normalize(),Mf(o.fore,gf.identity().slerp(hf.setFromUnitVectors(ff,df),i)),a>0&&(ff.copy(df).addScaledVector(nf,-.3).normalize(),Mf(o.hand,gf.identity().slerp(hf.setFromUnitVectors(df,ff),a*i)))}bendElbow(e,t){let n=this.arms[e>0?0:1],r=J(n.fore,sf);cf.subVectors(r,J(n.up,lf)).normalize(),lf.subVectors(J(n.hand,uf),r).normalize(),uf.crossVectors(cf,lf),!(uf.lengthSq()<1e-6)&&Mf(n.fore,hf.setFromAxisAngle(uf.normalize(),t))}bodyLife(e,t,n,r){let i=this.walker,a=e.time,o=(1-r)*(1-Ld(.04,.25,t))*(e.boating||e.busy?0:1)*((e.air??0)>.5?0:1),s=of.set(0,0,-1).applyQuaternion(i.quaternion);if(o>.001){let e=.5+.5*Math.tanh(2.5*Math.sin(a*Math.PI*2/7.3+.7)),t=-(9+3*e)*bf*o;for(let e=0;e<2;e++)J(this.legs[e].foot,_f[e]),this.legs[e].foot.getWorldQuaternion(vf[e]);let n=this.bone(`hips`),r=J(this.legs[0].thigh,sf).y;Mf(n,hf.setFromAxisAngle(s,t));let c=J(n,cf);c.y+=r-J(this.legs[0].thigh,sf).y,c.addScaledVector(lf.set(1,0,0).applyQuaternion(i.quaternion),(.008+.012*e)*o),n.position.copy(n.parent.worldToLocal(c)),n.updateMatrixWorld(!0),Mf(this.bone(`spine`),hf.setFromAxisAngle(s,-t*1.1)),mf.set(1,0,0).applyQuaternion(i.quaternion);for(let t=0;t<2;t++){let n=this.legs[t];if(Pf(n.thigh,n.shin,n.foot,_f[t],mf),t===1){let t=J(n.thigh,sf);cf.subVectors(_f[1],t).normalize(),lf.subVectors(J(n.shin,uf),t),uf.crossVectors(cf,lf);let r=Math.sign(uf.dot(mf))||1;Mf(n.thigh,hf.setFromAxisAngle(cf,r*(6+4*e)*bf*o))}Nf(n.foot,vf[t])}Mf(this.bone(`head`),hf.setFromAxisAngle(s,(2.5+1.5*Math.sin(a*.7))*bf*o))}if(r<=.001&&o<=.001&&n*t<=.001)return;if(this.chestFrame(),r>.001){let t=Fd(e.jumpT??0,Sf[0],Sf[Sf.length-1]);for(let e=1;e>=-1;e-=2)Of(t,e,yf),this.aimArm(e,yf[0],yf[1],yf[2],r,.6)}let c=t*n*(1-r);if(c>.001)for(let e of this.arms){let t=J(e.up,sf),n=J(e.hand,cf),r=n.y-(t.y-kf);if(r<=0)continue;lf.subVectors(n,t);let i=Math.max(Math.hypot(lf.x,lf.z),.08);uf.crossVectors(lf,df.set(0,-1,0)),!(uf.lengthSq()<1e-8)&&Mf(e.up,hf.setFromAxisAngle(uf.normalize(),Math.min(r/i,.7)*c))}if(o>.001){this.bendElbow(1,7*bf*o),this.bendElbow(-1,6*bf*o);let e=Id((a+4)/13)*13,t=a-e+1.5,n=.5+.5*Math.sin(t*.9)*Math.sin(t*.37+1.1),r=Ld(0,.75,e)*(1-Ld(2.2,3.1,e))*Ld(.3,.45,n)*Ld(.85,1,o);if(r>.001){let e=this.arms[0];this.aimArm(1,62,50,115,r,0);let t=this.bone(`head`);t.localToWorld(pf.copy(this.brimW)),pf.lerpVectors(J(e.hand,sf),pf,r),Pf(e.up,e.fore,e.hand,pf,af),t.localToWorld(cf.copy(this.brimP)).sub(J(e.hand,sf)).normalize(),lf.subVectors(sf,J(e.fore,uf)).normalize(),Mf(e.hand,gf.identity().slerp(hf.setFromUnitVectors(lf,cf),r*.8))}}}seatLegs(e){let t=this.walker,n=of.set(0,0,-1).applyQuaternion(t.quaternion);mf.set(1,0,0).applyQuaternion(t.quaternion);let r=this.legs[1],i=J(r.shin,df);for(let t=0;t<2;t++){let r=this.legs[t];r.foot.getWorldQuaternion(vf[t]),J(r.foot,_f[t]).addScaledVector(n,Af*e),t===1&&_f[t].addScaledVector(mf,jf*Math.min(1,e*2)),Pf(r.thigh,r.shin,r.foot,_f[t],mf),Nf(r.foot,vf[t])}let a=this.arms[0];a.hand.getWorldQuaternion(gf),cf.lerpVectors(J(r.shin,cf),J(r.thigh,lf),.3*e),pf.copy(J(a.hand,sf)).add(cf).sub(i),Pf(a.up,a.fore,a.hand,pf,ff.set(0,-1,0)),Nf(a.hand,gf)}reachIK(e,t,n){let r=this.arms[n>0?0:1],i=J(r.up,df),a=i.distanceTo(J(r.fore,sf))+sf.distanceTo(J(r.hand,cf)),o=i.distanceTo(e)-a*.96;if(ff.subVectors(e,i).setY(0),o>0&&ff.lengthSq()>1e-6){ff.normalize(),lf.set(ff.z,0,-ff.x);let e=Math.min(.52,o/.2)*t*.8;Mf(this.bone(`spine1`),hf.setFromAxisAngle(lf,e)),Mf(this.bone(`spine2`),hf.setFromAxisAngle(lf,e))}pf.lerpVectors(J(r.hand,sf),e,t),mf.set(n,-.6,0).applyQuaternion(this.walker.quaternion).normalize(),Pf(r.up,r.fore,r.hand,pf,mf),lf.subVectors(J(r.hand,sf),J(r.fore,cf)).normalize(),uf.set(lf.x,Math.min(lf.y,0)*.25,lf.z),!(uf.lengthSq()<1e-6)&&Mf(r.hand,gf.identity().slerp(hf.setFromUnitVectors(lf,uf.normalize()),t*.8))}wristWorld(e,t){return J(this.arms[e>0?0:1].hand,t)}legAt(e,t,n){let r=this.legs[e],i=J(r.foot,sf),a=J(r.shin,cf);if(t<i.y)return!1;if(t<=a.y)return!!n.lerpVectors(i,a,(t-i.y)/Math.max(a.y-i.y,1e-4));let o=J(r.thigh,lf);return t>o.y?!1:!!n.lerpVectors(a,o,(t-a.y)/Math.max(o.y-a.y,1e-4))}gripError(e){let t=Ud.copy(e).add(Uf).applyMatrix4(this.walker.matrixWorld);return J(this.bone(`hand_R`),Wd).distanceTo(t)}secondary(e,t,n){let r=t.time,i=.5+.5*Math.sin(r*.9)*Math.sin(r*.37+1.1),a=A.uWindDir.value,o=new De().setFromQuaternion(this.walker.quaternion,`YXZ`).y;this.wind.set(a.x,0,a.y).multiplyScalar(1+1.6*i),n>.5?this.wind.addScaledVector(Vd.set(-Math.sin(o),0,-Math.cos(o)),-(t.wind??0)):this.wind.addScaledVector(this.vel,-1);let s=this.wind.length();A.uRiderWind.value.set(s>.001?this.wind.x/s:0,s>.001?this.wind.z/s:0,s,i);let c=this.bone(`head`).localToWorld(qd.copy(this.headC)),l=!this.simInit;e>0&&!l&&(this.simAcc=Math.min(this.simAcc+e,.1));let u=new O,d=new O,f=new O,p=new O,m=new O,h=1/120,g=Math.floor(this.simAcc/h+1e-6);for(let e of this.springs){let t=J(e.bones[0],Gd),n=J(e.bones[e.bones.length-1],Kd);d.subVectors(n,t);let a=d.length()||.001;d.divideScalar(a);let o=e.hz*Math.PI*2;l&&(e.prev.copy(t),e.lag.copy(t),e.lagV.set(0,0,0));let s=Hd.subVectors(t,e.prev).divideScalar(Math.max(g,1)*h);for(let n=1;n<=g;n++)m.lerpVectors(e.prev,t,n/g),e.lagV.addScaledVector(Vd.subVectors(m,e.lag).multiplyScalar(o*o).addScaledVector(Ud.subVectors(s,e.lagV),1.2*o),h),e.lag.addScaledVector(e.lagV,h);if(e.prev.copy(t),u.copy(this.wind).multiplyScalar(e.gain).addScaledVector(Vd.subVectors(e.lag,t),e.inertia/a),u.y-=e.droop,f.copy(u).addScaledVector(d,-u.dot(d)).clampLength(0,e.max),e.head){p.copy(t).addScaledVector(d,a*.7);let e=Vd.subVectors(c,p).normalize(),n=f.dot(e);n>0&&f.addScaledVector(e,-n)}if(l)e.o.copy(f),e.ov.set(0,0,0);else for(let t=0;t<g;t++)e.ov.addScaledVector(Vd.subVectors(f,e.o).multiplyScalar(o*o).addScaledVector(e.ov,-.7*o),h),e.o.addScaledVector(e.ov,h);if(!(e.o.lengthSq()<1e-8)){Xd.setFromUnitVectors(d,Vd.copy(d).add(e.o).normalize());for(let t=0;t<e.bones.length;t++)Mf(e.bones[t],gf.identity().slerp(Xd,e.share[t]));if(e.twist>0){let n=e.twist*(.4+.6*i)*Math.sin(r*2.7+e.share.length*1.3+t.x*9);for(let t=1;t<e.bones.length;t++)Mf(e.bones[t],gf.setFromAxisAngle(Vd,n*e.share[t]))}}}this.simAcc-=g*h}faceAnim(e){let t=e.time,n=Math.floor(t/4.1),r=0;for(let e of[n-1,n]){let n=(t-(e*4.1+2.6*Rd(e)))/.16;n>0&&n<1&&(r=Math.max(r,Math.sin(Math.PI*n)**.7))}Qu.uBlink.value=r;let i=e.look,a=e.lookUp,o,s;if(this.gazeTarget){let e=this.headWorld(Wd),t=Ud.subVectors(this.gazeTarget,e).applyQuaternion(Xd.copy(this.walker.quaternion).invert()),n=Math.atan2(-t.x,-t.z),r=Math.atan2(t.y,Math.hypot(t.x,t.z));i=Fd(n,-.9,.9)*.55,a=Fd(r,-.5,.5)*.5,o=Fd(n-i,-.5,.5),s=Fd(r-a,-.4,.4)}else o=(e.look-this.lookYaw)*1.5,s=(e.lookUp-this.lookPitch)*1.2;this.lookYaw=i,this.lookPitch=a;let c=4e-4*Math.sin(t*.7)*Math.sin(t*1.9+1);Qu.uGaze.value.set(Fd(o*.006+c,-.0032,.0032),Fd(s*.004,-.0018,.0022)),Qu.uSmile.value=.3+.1*Math.sin(t*.17)}},Kf=(()=>{let e=qt();return e.vertexShader=e.vertexShader.replace(`gl_Position = projectionMatrix * viewMatrix * m * vec4(p, 1.0);`,`gl_Position = projectionMatrix * viewMatrix * m * vec4(p, 1.0); gl_Position.z += 2.0 * 0.6 / 39.5 * gl_Position.w;`),e})(),qf=Kf;function Jf(e,t){let n=new D(new Ee(e,t).rotateX(-Math.PI/2),new Be({glslVersion:g,transparent:!0,depthWrite:!1,uniforms:{},vertexShader:`out vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`in vec2 vUv; layout(location=0) out vec4 gColor; layout(location=1) out vec4 gNormal;
        void main(){ vec2 d = (vUv - 0.5) * 2.0; float a = 1.0 - smoothstep(0.3, 1.0, length(d));
          gColor = vec4(0.035, 0.035, 0.05, a * 0.32); gNormal = vec4(0.5, 1.0, 1.0/32.0, 0.0) * a; }`}));return n.position.y=.03,n.renderOrder=1,n.userData.noCast=!0,n}function Yf(e,t){let n=k.horAspect;return!n||t>=n?e:Math.atan(Math.tan(e*Math.PI/360)*(n/t))*360/Math.PI}var Xf=45,Zf=70,Qf=.15,$f=[`chase`,`front`,`flank`],ep={front:{az:-2.72,r:5.6,y:1.3,look:[.2,.05,.62],fov:38},flank:{az:-Math.PI*1.5+.14,r:5,y:1.05,look:[.25,0,.55],fov:40}},tp=1.8,np=150*Math.PI/180,rp=-.17,ip=.96,ap=100*Math.PI/180,op=Math.PI/4,sp=1.5,cp=(e,t,n)=>Math.min(n,Math.max(t,e)),lp=new O(0,1,0),up=new O(1,0,0),dp=new O,fp=new O,pp=class{clear=null;capD=1e9;fast=0;cam;mode=`chase`;fpp=0;customPos=new O;customLook=new O;blend=0;pos=new O;look=new O;yaw=0;init=!1;qT=new E;qF=new E;eye=new O;m4=new we;tr=null;pending=null;fov=Xf;mouseLook=!0;lYaw=0;lPitch=0;lYawS=0;lPitchS=0;fYaw=0;fPitch=0;fYawS=0;fPitchS=0;lookIdle=1e9;constructor(e){this.cam=new Oe(Xf,e,Qf,4200)}toggle(){if(this.mode!==`chase`||this.tr){this.pos.copy(this.cam.position),this.look.copy(this.cam.position).add(new O(0,0,-4).applyQuaternion(this.cam.quaternion)),this.mode=`chase`,this.tr=null,this.pending=null,this.fpp=1;return}this.fpp=this.fpp>.5?0:1}cycle(){if(this.fpp>.5||this.blend>.05){this.fpp=0,this.pending=`front`;return}let e=$f.indexOf(this.mode);this.swingTo($f[(e<0?0:e+1)%$f.length])}handoff(e=this.mode){this.fpp=0,this.blend=0,this.pending=null,this.swingTo(e===`front`||e===`flank`?e:`chase`)}forceThirdPerson(e){this.fpp=0,this.blend=0,this.pending=null,e.setFirstPerson(!1),e.setSkirtHidden(!1)}lookBy(e,t){this.mouseLook&&this.mode===`chase`&&!this.tr&&(this.lookIdle=0,this.fpp>.5?(this.fYaw=cp(this.fYaw-e*.0035,-ap,ap),this.fPitch=cp(this.fPitch-t*.003,-op,op)):(this.lYaw=cp(this.lYaw-e*.0045,-np,np),this.lPitch=cp(this.lPitch+t*.0035,-.24000000000000002,.8899999999999999)))}get lookState(){return{yaw:this.lYawS,pitch:this.lPitchS,fppYaw:this.fYawS,fppPitch:this.fPitchS}}swingTo(e){this.mode=e,this.tr={from:{az:0,r:0,y:0,lf:0,lr:0,ly:0,fov:this.fov},k:-1}}get fppBlend(){return this.blend}get cinematic(){return this.mode===`front`||this.mode===`flank`||this.tr!==null}shift(e){this.pos.z+=e,this.look.z+=e}by=0;wasBoat=!1;blendInit=!1;update(e,t,n,r){let i=-Math.sin(t.yaw),a=-Math.cos(t.yaw),o=t.boat;this.by=!this.init||!this.wasBoat?o.y:Bn(this.by,o.y,1.6,e),this.wasBoat=!0;let s=this.by,c=Math.cos(t.yaw),l=-Math.sin(t.yaw);this.init||(this.yaw=t.yaw),this.yaw=Bn(this.yaw,t.yaw,2.2,e);let u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=Math.cos(this.yaw),p=-Math.sin(this.yaw),m=Math.sin(n*.7)*.05+Math.sin(n*1.9)*.015;this.fast=Bn(this.fast,cp((Math.abs(t.speed)-9.5)/4,0,1),2,e);let h=this.fast*this.fast*(3-2*this.fast),g=(Math.sin(n*23.1)+Math.sin(n*31.7+1.3))*.006*h*h,_=Math.sin(n*1.1)*.025+g,v=5.4+.012*Math.min(Math.abs(t.speed),9)**2;if(this.pending&&this.blend<.02){let e=this.pending;this.pending=null,this.pos.copy(this.cam.position),this.swingTo(e)}let y,b,x=this.mode!==`chase`,S=r.eyeWorld(new O),C=Xf+5.5*h,w=C,ee=()=>new O(t.x+u*v+f*(m+.3),s+1.95+_*.6,t.z+d*v+p*(m+.3)),te=()=>new O(t.x+i*9+f*1.1,s+.5,t.z+a*9+p*1.1),ne=-u,re=-d,ie=(e,n,r)=>{let i=e.x-t.x,a=e.z-t.z,o=i*ne+a*re,s=i*f+a*p,c=n.x-t.x,l=n.z-t.z;return{az:Math.atan2(s,-o),r:Math.hypot(o,s),y:e.y,lf:c*ne+l*re,lr:c*f+l*p,ly:n.y,fov:r}},ae=(e,n,r)=>{let i=Math.cos(e.az),a=Math.sin(e.az);n.set(t.x+(u*i+f*a)*e.r,e.y,t.z+(d*i+p*a)*e.r),r.set(t.x+ne*e.lf+f*e.lr,e.ly,t.z+re*e.lf+p*e.lr)},oe=e=>{let t=ep[e],r=e===`front`?Math.sin(n*.43)*.05:Math.sin(n*.37)*.06;return{az:t.az+r*.3,r:t.r+Math.sin(n*.29)*.04,y:s+t.y+_*.6,lf:t.look[0],lr:t.look[1],ly:s+t.look[2]+Math.sin(n*.8)*.01,fov:t.fov}};switch(this.mode){case`front`:case`flank`:{x=!0;let e=oe(this.mode);y=new O,b=new O,ae(e,y,b),w=e.fov;break}case`face`:y=new O(S.x+i*.85+c*.45,S.y+.02,S.z+a*.85+l*.45),b=S.clone().setY(S.y-.06);break;case`faceside`:y=new O(S.x+c*.95+i*.05,S.y+0,S.z+l*.95+a*.05),b=S.clone().setY(S.y-.06);break;case`back`:y=new O(S.x-i*1.3+c*.2,S.y+.1,S.z-a*1.3+l*.2),b=S.clone().setY(S.y-.25);break;case`custom`:y=this.customPos.clone().add(new O(t.x,0,t.z)),b=this.customLook.clone().add(new O(t.x,0,t.z));break;default:x=!1,y=ee(),b=te()}if(this.tr){let n=this.tr;if(n.k<0){let e=this.cam.position.clone().add(new O(0,0,-4).applyQuaternion(this.cam.quaternion));n.from=ie(this.cam.position,e,this.fov),n.k=0}n.k=Math.min(1,n.k+e/tp);let r;if(this.mode===`front`||this.mode===`flank`)r=oe(this.mode);else{let e=Math.max(0,t.speed),n=ee(),o=te();n.x-=i*e/4.5,n.z-=a*e/4.5,o.x-=i*e/6,o.z-=a*e/6,r=ie(n,o,C)}let o=r.az;for(;o>n.from.az;)o-=Math.PI*2;for(;o<n.from.az-Math.PI*2;)o+=Math.PI*2;let s=n.k,c=s*s*s*(s*(s*6-15)+10),l={az:n.from.az+(o-n.from.az)*c,r:n.from.r+(r.r-n.from.r)*c,y:n.from.y+(r.y-n.from.y)*c+Math.sin(Math.PI*c)*.18,lf:n.from.lf+(r.lf-n.from.lf)*c,lr:n.from.lr+(r.lr-n.from.lr)*c,ly:n.from.ly+(r.ly-n.from.ly)*c,fov:n.from.fov+(r.fov-n.from.fov)*c};l.r=Math.max(l.r,Math.min(n.from.r,r.r,1.6)+Math.sin(Math.PI*c)*.4),ae(l,this.pos,this.look),w=l.fov,n.k>=1&&(this.tr=null),this.init=!0}else if(!this.init||x){if(this.pos.copy(y),this.look.copy(b),!this.init&&!x){let e=Math.max(0,t.speed);this.pos.x-=i*e/4.5,this.pos.z-=a*e/4.5,this.look.x-=i*e/6,this.look.z-=a*e/6}this.init=!0}else this.pos.x=Bn(this.pos.x,y.x,4.5,e),this.pos.y=Bn(this.pos.y,y.y,3,e),this.pos.z=Bn(this.pos.z,y.z,4.5,e),this.look.x=Bn(this.look.x,b.x,6,e),this.look.y=Bn(this.look.y,b.y,6,e),this.look.z=Bn(this.look.z,b.z,6,e);this.fov=w,this.lookIdle+=e;let se=this.mode===`chase`&&!this.tr;(!se||this.lookIdle>sp&&Math.abs(t.speed)>.5)&&(this.lYaw=Bn(this.lYaw,0,1.4,e),this.lPitch=Bn(this.lPitch,0,1.4,e)),(!se||this.lookIdle>sp||this.fpp<.5)&&(this.fYaw=Bn(this.fYaw,0,2.2,e),this.fPitch=Bn(this.fPitch,0,2.2,e)),this.lYawS=Bn(this.lYawS,this.lYaw,14,e),this.lPitchS=Bn(this.lPitchS,this.lPitch,14,e),this.fYawS=Bn(this.fYawS,this.fYaw,14,e),this.fPitchS=Bn(this.fPitchS,this.fPitch,14,e);let T=this.pos.clone(),ce=this.look.clone(),le=s+.85;if(Math.abs(this.lYawS)>1e-4||Math.abs(this.lPitchS)>1e-4){let e=new O(t.x,le,t.z),n=T.clone().sub(e),r=n.length(),i=Math.max(Math.hypot(n.x,n.z),.001),a=cp(Math.atan2(n.y,i)+this.lPitchS,rp,ip);n.set(n.x/i*Math.cos(a)*r,Math.sin(a)*r,n.z/i*Math.cos(a)*r).applyAxisAngle(lp,this.lYawS),T.copy(e).add(n),ce.sub(e).applyAxisAngle(lp,this.lYawS).add(e),ce.lerp(e,cp(Math.abs(this.lPitchS)/.6,0,1)*.85)}if(this.clear&&(Math.abs(this.lYawS)>.001||Math.abs(this.lPitchS)>.001)){let n=dp.set(t.x,le,t.z),r=cp((Math.abs(this.lYawS)-1.2)/.8,0,1);T.y=Math.max(T.y,this.clear.camFloor(T.x,T.z),le+.2*r*r*(3-2*r));let i=fp.subVectors(T,n),a=i.length();i.divideScalar(Math.max(a,1e-4));let o=this.clear.obstruct(n,i,a);this.capD=o<this.capD?o:Bn(this.capD,o,2.5,e),T.copy(n).addScaledVector(i,Math.min(a,this.capD)),ce.y=Math.max(ce.y,s+.4)}else this.capD=1e9;this.m4.lookAt(T,ce,new O(0,1,0)),this.qT.setFromRotationMatrix(this.m4),this.mode===`chase`&&this.qT.multiply(new E().setFromAxisAngle(new O(0,0,1),-t.lean*.12));let ue=this.mode===`chase`&&!this.tr?this.fpp:0,de=this.blendInit?1-Math.exp(-e/.14):1;this.blendInit=!0,this.blend+=(ue-this.blend)*de,Math.abs(ue-this.blend)<.002&&(this.blend=ue);let fe=this.blend*this.blend*(3-2*this.blend);r.eyeWorld(this.eye),this.eye.x+=i*.04,this.eye.z+=a*.04,this.eye.y+=.03;let pe=new O(this.eye.x+i*10,this.eye.y-1.6,this.eye.z+a*10);this.m4.lookAt(this.eye,pe,new O(0,1,0)),this.qF.setFromRotationMatrix(this.m4),this.qF.multiply(new E().setFromAxisAngle(new O(0,0,1),-o.roll*.7)),(this.fYawS||this.fPitchS)&&(this.qF.premultiply(new E().setFromAxisAngle(lp,this.fYawS)),this.qF.multiply(new E().setFromAxisAngle(up,this.fPitchS))),this.cam.position.lerpVectors(T,this.eye,fe),this.cam.position.y+=Math.sin(Math.PI*fe)*.45,this.clear&&fe<.5&&(this.cam.position.y=Math.max(this.cam.position.y,this.clear.landFloor(this.cam.position.x,this.cam.position.z))),this.cam.quaternion.slerpQuaternions(this.qT,this.qF,fe),this.cam.fov=Yf(w+(Zf-w)*fe,this.cam.aspect),this.cam.near=Qf+-.12*fe,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),r.setFirstPerson(fe>.12,fe>.93),r.setSkirtHidden(fe>.3&&fe<.97)}},mp=1.86,hp=-1.98,gp={halfLen:1.88,halfBeam:.74,waterY:.08,draft:.29,freeboard:.41},_p=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},vp=e=>mp-e*3.84;function yp(e){let t=.8*(1-(Math.max(e-.42,0)/.58)**2.6)*(.84+.16*_p(0,.32,e)),n=-.21+.36*(Math.max(e-.5,0)/.5)**1.7+.05*(Math.max(.3-e,0)/.3)**2,r=.41+.07*(1-e)**2+.45*e**1.8,i=t*(.8-.1*e),a=Math.min(n+.1+.12*e,r-.05),o=[[0,n],[i,a]];for(let e=1;e<=2;e++){let n=e/3;o.push([i+(t-i)*n+.035*Math.sin(Math.PI*n)*(t/.76),a+(r-a)*n])}return o.push([t,r]),o}function bp(e,t){let n=yp(e);for(let e=0;e<n.length-1;e++){let[r,i]=n[e],[a,o]=n[e+1];if(t>=i&&t<=o)return Math.max(0,r+(a-r)*(t-i)/Math.max(o-i,1e-4)-.045)}return t<n[0][1]?0:Math.max(0,n[n.length-1][0]-.045)}var xp=e=>(mp-e)/3.84;function Sp(e){let t=xp(e);return t<=0||t>=1||yp(t)[0][1]>=gp.waterY?0:bp(t,gp.waterY)+.045}var Cp=hp,wp=mp,Tp={bottom:new T(`#a5483b`),boot:new T(`#c9533f`),side:new T(`#f7f2e7`),sheer:new T(`#4c9fb8`),wood:new T(`#b98451`),woodDark:new T(`#8a5a33`),woodLap:new T(`#a5703f`),rail:new T(`#a46b3a`)},Ep=class{pos=[];nrm=[];col=[];tri(e,t,n,r,i,a,o){for(let[s,c]of[[e,r],[t,i],[n,a]])this.pos.push(s.x,s.y,s.z),this.nrm.push(c.x,c.y,c.z),this.col.push(o.r,o.g,o.b)}geo(e){let t=new Te;return t.setAttribute(`position`,new C(this.pos,3)),t.setAttribute(`normal`,new C(this.nrm,3)),t.setAttribute(`color`,new C(this.col,3)),I(t,null,e)}},Dp=(e,t,n)=>new O(e,t,n);function Op(e,t){let n=Array.from({length:23},(e,n)=>{let r=yp(n/22);if(t){let e=r[r.length-1][0],t=1-.035/Math.max(e,.12);return r.map(([e,n],i)=>[e*Math.max(t,0),i===r.length-1?n:n+.03])}return r}),r=n[0].length-1,i=(e,t,r)=>{let i=vp(r/22),a=vp((r+1)/22);return[Dp(n[r][t][0]*e,n[r][t][1],i),Dp(n[r][t+1][0]*e,n[r][t+1][1],i),Dp(n[r+1][t][0]*e,n[r+1][t][1],a),Dp(n[r+1][t+1][0]*e,n[r+1][t+1][1],a)]};for(let n of[1,-1])for(let a=0;a<r;a++){let o=[],s=[];for(let e=0;e<22;e++){let[r,c,l,u]=i(n,a,e),d=new O().crossVectors(l.clone().sub(r),c.clone().sub(r));d.add(new O().crossVectors(l.clone().sub(c),u.clone().sub(c)));let f=r.clone().add(c).add(l).add(u).multiplyScalar(.25),p=f.clone().sub(Dp(0,.12,f.z)),m=d.dot(p)<0;t&&(m=!m),m&&d.multiplyScalar(-1),d.lengthSq()<1e-12&&d.set(n*(t?-1:1),0,0),o.push(d.normalize()),s.push(m)}let c=e=>o[Math.max(0,e-1)].clone().add(o[Math.min(21,e)]).normalize(),l=t?a===0?Tp.woodDark:a%2?Tp.wood:Tp.woodLap:a===0?Tp.bottom:a===1?Tp.boot:a===r-1?Tp.sheer:Tp.side,u=[],d=t||a===0?0:a===1?1:2;d===0&&u.push([0,1,l]);let f=l.clone().lerp(new T(1,1,1),.32).multiplyScalar(1.04),p=l.clone().multiplyScalar(.48);for(let e=0;e<d;e++){let t=e/d,n=(e+1)/d,r=n-t;u.push([t,t+.12*r,f],[t+.12*r,n-.17*r,l],[n-.17*r,n,p])}for(let t=0;t<22;t++){let[r,o,l,d]=i(n,a,t),f=c(t),p=c(t+1);for(let[n,i,a]of u){let c=r.clone().lerp(o,n),u=r.clone().lerp(o,i),m=l.clone().lerp(d,n),h=l.clone().lerp(d,i);s[t]?(e.tri(c,u,m,f,f,p,a),e.tri(u,h,m,f,p,p,a)):(e.tri(c,m,u,f,p,f,a),e.tri(u,m,h,f,p,p,a))}}}}function kp(e){for(let t of[1,-1]){let n=e=>{let n=yp(e),[r,i]=n[n.length-1],a=r*Math.max(1-.035/Math.max(r,.12),0),o=vp(e);return[Dp((r+.018)*t,i-.04,o),Dp((r+.018)*t,i+.022,o),Dp((a-.008)*t,i+.022,o),Dp((a-.008)*t,i-.025,o)]},r=[Dp(t,-.2,0),Dp(t*.4,1,0),Dp(-t*.4,1,0),Dp(-t,-.2,0)].map(e=>e.normalize());for(let t=0;t<26;t++){let i=n(t/26),a=n((t+1)/26);for(let t=0;t<3;t++){let n=r[t].clone().add(r[t+1]).normalize(),o=i[t],s=i[t+1],c=a[t],l=a[t+1];new O().crossVectors(c.clone().sub(o),s.clone().sub(o)).dot(n)>=0?(e.tri(o,c,s,n,n,n,Tp.rail),e.tri(s,c,l,n,n,n,Tp.rail)):(e.tri(o,s,c,n,n,n,Tp.rail),e.tri(s,l,c,n,n,n,Tp.rail))}}}}var Ap={x:0,y:0,z:1.7400000000000002};function jp(e){let t=`#2b2a2c`,n=Vp(Ap.z),r=n.half+.02,i=Ap.z,a=n.y;Ap.x=r,e.push(L(z(.012,.014,.2,t,P.metal,6),r,a+.1,i));let o=a+.2;e.push(L(z(.046,.05,.014,t,P.metal,10),r,o+.007,i)),e.push(L(z(.037,.037,.09,`#ffb04a`,P.glow,10),r,o+.059,i));for(let n=0;n<4;n++){let a=(n+.5)*(Math.PI/2);e.push(L(R(.007,.1,.007,t,P.metal),r+Math.cos(a)*.041,o+.059,i+Math.sin(a)*.041))}let s=o+.104;e.push(L(z(.018,.05,.034,t,P.metal,10),r,s+.017,i)),e.push(L(z(.011,.012,.022,t,P.metal,6),r,s+.045,i));let c=[Dp(r-.042,s+.01,i),Dp(r-.03,s+.07,i),Dp(r,s+.088,i),Dp(r+.03,s+.07,i),Dp(r+.042,s+.01,i)];for(let n=0;n<c.length-1;n++)e.push(B(c[n],c[n+1],.0035,t,P.metal,4));Ap.y=o+.059}var Mp=.05,Np=.11,Pp=(e,t,n)=>Math.abs(e)<Np?n:n+Mp*(1-Math.min(1,(e/t)**2))*Math.min(1,(Math.abs(e)-Np)/.03);function Fp(e){let t=yp(0),[n,r]=t[t.length-1],i=t[0][1],a=t[1][1],o=e=>{for(let n=0;n<t.length-1;n++){let[r,i]=t[n],[a,o]=t[n+1];if(e>=i&&e<=o)return r+(a-r)*(e-i)/Math.max(o-i,1e-4)}return e<i?0:n},s=new T(`#c4483a`),c=e=>e<a?Tp.bottom:e<a+.05?Tp.boot:e<r-.13?Tp.side:e<r-.105?s:e<r-.09?Tp.side:Tp.sheer,l=[];for(let e=i;e<r;e+=.02)l.push(e);for(let e of[a,a+.05,r-.13,r-.105,r-.09])l.push(e);l.push(r),l.sort((e,t)=>e-t);for(let[t,i,a]of[[mp,1,!1],[1.82,-1,!0]]){let s=Dp(0,0,i),u=(t,n,r,a,o)=>{i>0?(e.tri(t,n,r,s,s,s,o),e.tri(n,a,r,s,s,s,o)):(e.tri(t,r,n,s,s,s,o),e.tri(n,r,a,s,s,s,o))};for(let e=0;e<l.length-1;e++){let n=l[e],r=l[e+1];if(r-n<1e-4)continue;let i=o(n),s=o(r),d=a?Tp.wood:c((n+r)/2);u(Dp(-i,n,t),Dp(i,n,t),Dp(-s,r,t),Dp(s,r,t),d)}for(let e=0;e<10;e++){let i=-n+2*n*e/10,o=-n+2*n*(e+1)/10;u(Dp(i,r,t),Dp(o,r,t),Dp(i,Pp(i,n,r),t),Dp(o,Pp(o,n,r),t),a?Tp.wood:Tp.sheer)}}}function Ip(e){let t=yp(0),[n,r]=t[t.length-1];for(let t=0;t<8;t++){let i=-n-.01+(2*n+.02)*t/8,a=-n-.01+(2*n+.02)*(t+1)/8,o=Pp(Math.min(Math.abs(i),n),n,r)+.008,s=Pp(Math.min(Math.abs(a),n),n,r)+.008;e.push(B(Dp(i,o,1.8450000000000002),Dp(a,s,1.8450000000000002),.022,`#a46b3a`,P.plain,5))}}function Lp(e){for(let t of[1.05,.62,.3,-.12,-.5,-.85,-1.2]){let n=yp(xp(t)),r=n[n.length-1][0],i=1-.05/Math.max(r,.12),a=n.map(([e,t],r)=>[e*Math.max(i,0),r===n.length-1?t-.01:t+.04]);for(let n of[-1,1])for(let r=0;r<a.length-1;r++){if(a[r+1][1]<-.09)continue;let i=a[r],o=a[r+1],s=Math.max(i[1],Rp),c=s===i[1]?i[0]:i[0]+(o[0]-i[0])*(s-i[1])/Math.max(o[1]-i[1],1e-4);e.push(B(Dp(n*c,s,t),Dp(n*o[0],o[1],t),.016,`#7a4f2c`,P.plain,4))}}}var Rp=-.09,zp={z:1.3,depth:.36,top:.2},Bp=()=>bp(xp(zp.z),zp.top-.02)-.005;function Vp(e,t={y:0,half:0}){let n=yp(Math.min(1,Math.max(0,xp(e)))),[r,i]=n[n.length-1];return t.y=i+.022,t.half=r-.045,t}function Hp(){let e=new Pe,t=new Ep;Op(t,!1),Op(t,!0),kp(t),Fp(t);let n=[t.geo(P.metal)],r=Rp;for(let e=-2;e<=2;e++){let t=e*.17,r=1.6;for(let e=1.6;e>-1.6&&!(bp(xp(e),-.11)<Math.abs(t)+.08);e-=.02)r=e;let i=1.6,a=i-r;if(a<=.3)continue;let o=r+a*(.45+.12*((e+2)%2));for(let[a,s]of[[r,o-.006],[o+.006,i]])n.push(L(R(.15,.025,s-a,e%2?`#6f4a2c`:`#7a5332`,P.plain),t,-.1025,(a+s)/2))}for(let e of[1.45,.75,-.05]){let t=2*bp(xp(e),-.11)-.04;t>.2&&n.push(L(R(t,.012,.035,`#4a3020`,P.plain),0,-.086,e))}Lp(n);let i=(e,t,r)=>{let i=2*bp(xp(e),r-.02)-.01;n.push(L(R(i,.035,t,`#b98953`,P.plain),0,r-.0175,e));let a=i*.32+.03,o=-.095;for(let t of[-.03,.03]){let n=xp(e+t),i=yp(n)[0][1];for(;i<r&&bp(n,i)<a;)i+=.005;o=Math.max(o,i)}let s=o,c=r-.035;for(let t of[-1,1])n.push(L(R(.05,c-s,.05,`#8a5a33`,P.plain),t*i*.32,(s+c)/2,e))};i(zp.z,zp.depth,zp.top),i(.12,.22,.21),i(-1.12,.2,.26);for(let e of[-1,1])n.push(L(R(.04,.16,.22,`#8a5a33`,P.plain),e*.5,.25,1.62,.5));for(let[e,t]of[[-.36,.03],[-.46,-.02]]){let r=[];r.push(L(z(.02,.02,2,`#c9a271`,P.plain,6),0,0,0,Math.PI/2)),r.push(L(R(.13,.012,.48,`#c49a68`,P.plain),0,0,-1.18)),r.push(L(z(.024,.024,.18,`#7b5232`,P.plain,6),0,0,.93,Math.PI/2)),r.push(L(z(.026,.026,.06,`#3a3a3e`,P.metal,6),0,0,.35,Math.PI/2));let i=Sr(r);n.push(L(i,e,.245,.15,0,t))}{let e=yp(xp(.38)),[t,r]=e[e.length-1];for(let e of[-1,1])n.push(L(z(.012,.012,.09,`#4a4a4e`,P.metal,6),e*t,r+.06,.38)),n.push(L(z(.035,.035,.012,`#4a4a4e`,P.metal,8),e*t,r+.1,.38,0,0,Math.PI/2))}{let e=-.72;for(let t=0;t<3;t++){let r=new S(.15-t*.012,.021,6,18);r.rotateX(Math.PI/2),n.push(L(I(r,`#d8c49a`,P.cloth),.04+t*.012,-.06999999999999999+t*.034,e-t*.01))}let t=yp(.985),r=t[t.length-1][1];n.push(B(Dp(.18000000000000002,-.009999999999999995,e),Dp(.02,r-.08,-1.78),.018,`#d8c49a`,P.cloth,5)),n.push(L(z(.035,.035,.014,`#4a4a4e`,P.metal,8),0,r-.05,-1.8599999999999999,0,0,Math.PI/2))}n.push(L(R(.2,.2,.3,`#c2412f`,P.metal),-.3,.010000000000000009,1.3)),n.push(L(z(.025,.025,.05,`#2e2e30`,P.metal,6),-.3,.13,1.2)),Ip(n),jp(n);let a=new D(Sr(n),Wt(F.boat,1));e.add(a);let o=new Pe,s=yp(0)[4][1];o.position.set(0,s+.01,1.9000000000000001);let c=`#e8e1cf`,l=`#33393d`,u=(e,t,n,r,i,a,o,s=1)=>L(z(s,1,1,e,P.metal,16),t,n,r,0,0,0,i,a,o),d=[L(R(.14,.15,.12,`#4a5157`,P.metal),0,-.04,-.02),u(l,0,.06,.13,.105,.07,.145,.97),u(`#c8473a`,0,.1,.13,.108,.022,.148),u(c,0,.145,.13,.104,.07,.144,.92),L(vr(1,c,P.metal,16,8),0,.18,.13,0,0,0,.095,.05,.132),u(l,0,-.01,.12,.06,.06,.085,1.2),L(z(.6,1,1,l,P.metal,10),0,-.3,.12,0,0,0,.045,.52,.07),L(R(.25,.018,.27,l,P.metal),0,-.6,.15),L(z(.055,.045,.3,l,P.metal,10),0,-.71,.15,Math.PI/2),L(R(.02,.13,.13,l,P.metal),0,-.79,.18),L(z(.022,.022,.05,`#4a4f54`,P.metal,8),0,.12,-.02,Math.PI/2),B(Dp(0,.12,-.04),Dp(0,.1,-.66),.015,`#9a6a3e`,P.plain,8,.011),L(z(.0165,.0145,.14,`#c99460`,P.plain,8),0,.1,-.735,Math.PI/2),L(vr(.019,`#b9844f`,P.plain,8,6),0,.1,-.81)],f=new D(Sr(d),Wt(F.motor,1));o.add(f);let p=[L(z(.03,.03,.08,l,P.metal,8),0,0,0,Math.PI/2)];for(let e=0;e<3;e++)p.push(L(R(.16,.012,.05,`#6c7277`,P.metal),0,0,0,.25,0,e*Math.PI*2/3));let m=new D(Sr(p),Wt(F.motor,1));return m.position.set(0,-.71,.32),o.add(m),e.add(o),An(e,1,2),e.add(Up()),{root:e,motor:o,prop:m,grip:Dp(0,.1,-.74),seat:Dp(-.3,r,1.3)}}function Up(){let e=[],t=[];for(let n=0;n<=26;n++){let r=n/26,i=yp(r),[a,o]=i[i.length-1],s=a*Math.max(1-.035/Math.max(a,.12),0)-.008,c=n===0?1.82:vp(r);if(e.push(-s,o+.022,c,s,o+.022,c),n<26){let e=n*2;t.push(e,e+2,e+1,e+1,e+2,e+3)}}let n=new Te;n.setAttribute(`position`,new C(e,3)),n.setIndex(t);let r=new D(n,new Me({colorWrite:!1,side:2}));return r.renderOrder=.5,r.name=`seaLid`,r}var Wp={x:-90.95,z:Ki.z1+.24,y:Ki.y},Gp=qi.x0-.4,Kp={x:Wp.x-1.3,z:Ki.z1-.17-gp.halfBeam,yaw:Math.PI/2,stand:{x:Gp,z:H.z-H.half+.4,y:ia(Gp)},stage:Wp,reach:3.6},qp={x:Wi.x1+.6,z:H.z-.9,yaw:2.2,orbit:[0,.17,6.6]},Jp={x:-30,z:22,yaw:Math.PI/2+.3},Yp=[{len:64,k:0},{len:42*.69,k:1/42},{len:75,k:0},{len:198,k:1/55},{len:400,k:0}],Xp=8.2,Zp=2.6,Qp=(()=>{let e=[],{x:t,z:n,yaw:r}=Jp,i=0;for(let a of Yp)e.push({x:t,z:n,yaw:r,s:i}),[t,n,r]=$p(t,n,r,a.k,a.len),i+=a.len;return e.push({x:t,z:n,yaw:r,s:i}),e})();function $p(e,t,n,r,i){if(Math.abs(r)<1e-9)return[e-Math.sin(n)*i,t-Math.cos(n)*i,n];let a=n+r*i;return[e+(Math.cos(a)-Math.cos(n))/r,t-(Math.sin(a)-Math.sin(n))/r,a]}function em(e){if(e<=0)return[0,0];let t=Math.exp(-e/Zp);return[Xp*(e-Zp*(1-t)),Xp*(1-t)]}function tm(e,t){let n=e<0?e:e%60,[r,i]=em(n),a=0;for(;a<Yp.length-1&&r>Qp[a+1].s;)a++;let o=Qp[a],s=Yp[a],[c,l,u]=$p(o.x,o.z,o.yaw,s.k,Math.min(r-o.s,s.len+50));return t.x=c,t.z=l,t.yaw=u,t.speed=i,t.yawRate=s.k*i,t.throttle=n<=0?0:.82+.18*Math.exp(-Math.max(n-4,0)/2),t.s=r,t}var nm=1.8,rm=1.85,im=3.55,am=.12,om=.035,sm=.96,cm=1.3,lm=1.35,um=1.5,dm=new O,fm=new we,pm={y:0,half:0},mm=1.25,hm=.38,gm=1.15,_m=[[1.35,0],[-1.75,0],[0,-.62],[0,.62]],vm=1100,ym=(e,t,n)=>{let r=zn((n-e)/(t-e),0,1);return r*r*(3-2*r)},bm=class{bay;model;mode=`idle`;x=Kp.x;z=Kp.z;yaw=Kp.yaw;u=0;v=0;yawRate=0;throttle=0;steer=0;odo=0;y=-3;pitch=0;roll=0;waterH=-3;wBow=-3;wStern=-3;vy=0;slipLoss=0;vp=0;vr=0;latLP=0;uPrev=0;accLP=0;bowVelMin=0;slapCool=0;lastT=null;onSlap=()=>{};bumped=0;hist=new Float64Array(vm*7);hHead=0;hLen=0;sp={x:0,z:0,yaw:0,speed:0,yawRate:0,throttle:0,s:0};trail=Array.from({length:32},()=>({x:0,z:0,odo:0,age:0,speed:0,churn:0,yaw:0}));m4=new we;constructor(e){this.bay=e,this.model=Hp(),this.y=Xc(this.x,this.z,0)-gp.waterY}get root(){return this.model.root}get fx(){return-Math.sin(this.yaw)}get fz(){return-Math.cos(this.yaw)}hullDistance(e,t){let n=e-this.x,r=t-this.z,i=n*this.fx+r*this.fz,a=n*Math.cos(this.yaw)-r*Math.sin(this.yaw),o=Math.max(Math.abs(i)-1.9,0),s=Math.max(Math.abs(a)-.75,0);return Math.hypot(o,s)}seatMatrix(e){return this.model.root.updateMatrixWorld(!0),this.m4.makeTranslation(this.model.seat),e.multiplyMatrices(this.model.root.matrixWorld,this.m4)}gripWorld(e){return this.model.motor.updateMatrixWorld(!0),e.copy(this.model.grip).applyMatrix4(this.model.motor.matrixWorld)}get aground(){for(let[e,t]of _m)if(this.depthAt(e,t)<.44)return!0;return!1}halt(){this.u=this.v=this.yawRate=this.throttle=this.steer=0}moor(){this.x=Kp.x,this.z=Kp.z,this.yaw=Kp.yaw,this.u=this.v=this.yawRate=this.throttle=this.steer=0,this.apply(0)}reset(){this.moor(),this.setLoad(0,0,0),this.hHead=this.hLen=0,this.lastT=null,this.bowVelMin=this.slapCool=0}update(e,t,n){if(this.bumped=0,this.mode===`scripted`)this.runScript(t);else{(this.lastT===null||this.lastT!==-1)&&(this.settle(t),this.lastT=-1);let r=Math.max(1,Math.ceil(e/(1/90)));for(let i=0;i<r;i++){let a=t-e+(i+1)*e/r;this.physics(e/r,this.mode===`driven`?n:null),this.floatStep(e/r,a)}e>0&&this.record(t)}this.apply(e),this.uploadWake(t)}physics(e,t){if(e<=0)return;let n=t?.fwd??0,r=n>0&&t.run&&n>.8?lm:n,i=r>this.throttle?this.throttle>=1?.6:.9:2.2;this.throttle+=zn(r-this.throttle,-i*e,i*e);let a=t?.str??0;this.steer+=(a-this.steer)*(1-Math.exp(-5*e));let o=0;this.throttle>0?o=this.throttle*im:this.throttle<0&&(o=this.u>.3?this.throttle*cm:this.throttle*sm),o-=am*this.u+om*this.u*Math.abs(this.u),this.u+=o*e;let s=this.v;this.v*=Math.exp(-(um+.5*Math.abs(this.v))*e),this.slipLoss=s-this.v;let c=Math.abs(this.u),l=ym(.2,3,c)*(1-.3*ym(5,9,c))*Math.sign(this.u||1),u=.3*Math.max(this.throttle,0)*(1-ym(0,2,c)),d=-this.steer*(.62*l+u);this.yawRate+=(d-this.yawRate)*(1-Math.exp(-2.4*e)),this.u*=1-Math.abs(this.yawRate)*.05*e*c;let f=this.yawRate*e,p=Math.cos(f*.35),m=Math.sin(f*.35),h=this.u*p-this.v*m,g=this.u*m+this.v*p;this.u=h,this.v=g,this.yaw+=f;let _=99;for(let[e,t]of _m)_=Math.min(_,this.depthAt(e,t));if(_<gm){let t=zn((gm-_)/.7699999999999999,0,1),n=Math.exp(-2.2*t*t*e);this.u*=n,this.v*=n}if(this.mode===`idle`){let t=Kp.x-this.x,n=Kp.z-this.z;if(t*t+n*n<64){let r=t*Math.cos(this.yaw)-n*Math.sin(this.yaw),i=t*this.fx+n*this.fz;this.u+=(i*.6-this.u*1.2)*e,this.v+=(r*.6-this.v*1.2)*e;let a=Math.atan2(Math.sin(Kp.yaw-this.yaw),Math.cos(Kp.yaw-this.yaw));this.yawRate+=(a*.5-this.yawRate*1)*e}}let v=this.x,y=this.z,b=this.fx*this.u+Math.cos(this.yaw)*this.v,x=this.fz*this.u-Math.sin(this.yaw)*this.v;this.x+=b*e,this.z+=x*e,this.odo+=Math.abs(this.u)*e,this.collide(v,y,e),this.x=zn(this.x,-560,560),this.z=zn(this.z,-480,480)}depthAt(e,t,n=this.x,r=this.z){let i=Math.cos(this.yaw),a=Math.sin(this.yaw);return-3-$r(n+this.fx*e+i*t,r+this.fz*e-a*t)}collide(e,t,n){let r=0,i=0,a=!1,o=0,s=0,c=!1,l=Math.cos(this.yaw),u=Math.sin(this.yaw);for(let[e,t]of _m){let n=this.fx*e+l*t,d=this.fz*e-u*t,f=this.x+n,p=this.z+d;if(-3-$r(f,p)<hm){let e=.6,t=$r(f+e,p)-$r(f-e,p),n=$r(f,p+e)-$r(f,p-e),o=Math.hypot(t,n)||1;r-=t/o,i-=n/o,a=!0}let m=this.bay.contact(f,p,.45),h=m.pen,g=m.nx,_=m.nz;for(let[e,t]of ql){let n=f-e,r=p-t,i=Math.hypot(n,r);i<1.15&&i>.001&&1.15-i>h&&(h=1.15-i,g=n/i,_=r/i)}h>0&&(o+=g*h,s+=_*h,c=!0)}a?this.runAground(e,t,r,i,l,u):c&&this.slide(o,s,l,u,n)}slide(e,t,n,r,i){let a=Math.hypot(e,t);if(a<1e-6)return;let o=e/a,s=t/a,c=Math.min(a,.25);this.x+=o*c,this.z+=s*c;let l=this.fx*this.u+n*this.v,u=this.fz*this.u-r*this.v,d=l*o+u*s,f=l,p=u,m=-s,h=o,g=(n*m-r*h)*this.slipLoss;if(f+=g*m,p+=g*h,d<0){f-=1.05*d*o,p-=1.05*d*s,-d>.8&&(this.bumped=zn(-d/5,.2,1),this.onSlap(this.bumped*.7));let e=this.fx*m+this.fz*h,t=Math.abs(e)>.08?Math.sign(e):Math.sign(f*m+p*h)||1,n=Math.atan2(-t*m,-t*h)-this.yaw,r=zn(Math.atan2(Math.sin(n),Math.cos(n))*1.5,-.6,.6);this.yawRate+=(r-this.yawRate)*(1-Math.exp(-5*i))*(1-.8*Math.abs(this.steer))}let _=Math.exp(-.8*i);f*=_,p*=_,this.u=f*this.fx+p*this.fz,this.v=f*n-p*r}runAground(e,t,n,r,i,a){let o=Math.hypot(n,r)||1;n/=o,r/=o,this.x=e+n*.03,this.z=t+r*.03;let s=this.fx*this.u+i*this.v,c=this.fz*this.u-a*this.v,l=s*n+c*r,u=s,d=c;l<0&&(u-=1.35*l*n,d-=1.35*l*r,-l>.8&&(this.bumped=zn(-l/5,.2,1),this.onSlap(this.bumped*.7))),u*=.55,d*=.55,this.u=u*this.fx+d*this.fz,this.v=u*i-d*a,this.yawRate*=.6}record(e){let t=this.hHead*7,n=this.hist;n[t]=e,n[t+1]=this.x,n[t+2]=this.z,n[t+3]=this.yaw,n[t+4]=this.u,n[t+5]=this.throttle,n[t+6]=this.odo,this.hHead=(this.hHead+1)%vm,this.hLen=Math.min(vm,this.hLen+1)}stateAt(e,t){if(this.mode===`scripted`){let n=tm(e,this.sp);return t.x=n.x,t.z=n.z,t.yaw=n.yaw,t.speed=n.speed,t.throttle=n.throttle,t.odo=n.s,t.y=Xc(n.x,n.z,e),t}let n=this.hist,r=e=>(this.hHead-1-e+vm*2)%vm*7,i=0;if(this.hLen===0||e>=n[r(0)])return t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.speed=this.u,t.throttle=this.throttle,t.odo=this.odo,t.y=Xc(this.x,this.z,e),t;let a=this.hLen-1;if(e<=n[r(a)])i=a;else for(i=0;a-i>1;){let t=i+a>>1;n[r(t)]>=e?i=t:a=t}let o=r(i),s=r(Math.min(i+1,this.hLen-1)),c=n[o]-n[s],l=c>1e-6?zn((n[o]-e)/c,0,1):0,u=e=>n[o+e]+(n[s+e]-n[o+e])*l;return t.x=u(1),t.z=u(2),t.yaw=n[o+3]+Math.atan2(Math.sin(n[s+3]-n[o+3]),Math.cos(n[s+3]-n[o+3]))*l,t.speed=u(4),t.throttle=u(5),t.odo=u(6),t.y=Xc(t.x,t.z,e),t}runScript(e){let t=this.lastT;(t===null||t===-1||e<t||e-t>4)&&(t=e-4,this.syncScript(t),this.settle(t));for(let n=t;n<e-1e-9;){let t=Math.min(.011111111111111112,e-n);n+=t,this.syncScript(n),this.floatStep(t,n)}this.syncScript(e),this.lastT=e}syncScript(e){let t=tm(e,this.sp);this.x=t.x,this.z=t.z,this.yaw=t.yaw,this.u=t.speed,this.v=0,this.yawRate=t.yawRate,this.throttle=t.throttle,this.steer=zn(-t.yawRate/.45,-1,1),this.odo=t.s}targets(e){let t=Math.cos(this.yaw),n=Math.sin(this.yaw),r=(r,i)=>Xc(this.x+this.fx*r+t*i,this.z+this.fz*r-n*i,e),i=r(1.3,0),a=r(-1.5,0),o=r(0,-.6),s=r(0,.6),c=r(0,0),l=Math.abs(this.u),u=ym(1.2,4.2,l)*(1-.5*ym(5,8,l)),d=zn(this.accLP,-2.5,2.5),f=(i+a+o+s+c*2)/6;this.waterH=f,this.wBow=i,this.wStern=a;let p=f-gp.waterY+.02*ym(4.5,8,l)+Math.min(d,0)*.012,m=zn(Math.atan2(i-a,2.8)*.85+.04*u*Math.sign(this.u||1)+.009*d,-.07,.06),h=this.u*this.yawRate,g=zn(.11*this.latLP-.1*(h-this.latLP),-.24,.24);return[p,m,Math.atan2(s-o,1.2)*.8+g-this.v*.05]}settle(e){let[t,n,r]=this.targets(e);this.y=t,this.pitch=n,this.roll=r,this.vy=this.vp=this.vr=0,this.latLP=this.u*this.yawRate,this.uPrev=this.u,this.accLP=0}floatStep(e,t){if(e<=0)return;let n=this.u*this.yawRate;this.latLP+=(n-this.latLP)*(1-Math.exp(-e/.75));let r=(this.u-this.uPrev)/e;this.uPrev=this.u,this.accLP+=(r-this.accLP)*(1-Math.exp(-e/.5));let[i,a,o]=this.targets(t),s=(t,n,r,i,a)=>{let o=i*i*(r-t)-2*a*i*n;return n+=o*e,[t+n*e,n]},c=this.vy+this.vp*1.4;[this.y,this.vy]=s(this.y,this.vy,i,6.5,.45),[this.pitch,this.vp]=s(this.pitch,this.vp,a,6,.42),[this.roll,this.vr]=s(this.roll,this.vr,o,3.6,.3),this.pitch=zn(this.pitch,-.09,.075);let l=this.y+gp.waterY-(this.waterH+.14);l>0&&(this.y-=l,this.vy=Math.min(this.vy,0));let u=Math.sin(this.pitch),d=Math.max(this.waterH-.05-(this.y+gp.waterY),this.wStern-.06-(this.y+gp.waterY-1.5*u),this.wBow-.1-(this.y+gp.waterY+1.3*u));d>0&&(this.y+=d,this.vy=Math.max(this.vy,0)),this.slapCool-=e,this.bowVelMin=Math.min(this.bowVelMin+e*.6,c,0);let f=this.vy+this.vp*1.4;this.bowVelMin<-.3&&f>-.05&&Math.abs(this.u)>2&&this.slapCool<=0&&(this.onSlap(zn(-this.bowVelMin*.9*Math.min(1,Math.abs(this.u)/6),.15,1)),this.slapCool=.35,this.bowVelMin=0)}setLoad(e,t,n){let r=this.load;(r.h!==e||r.p!==t||r.r!==n)&&(r.h=e,r.p=t,r.r=n,this.apply(0))}load={h:0,p:0,r:0};standH(e,t,n=this.y){let r=this.model.root;r.updateMatrixWorld(!0);let i=dm.set(e,n,t).applyMatrix4(fm.copy(r.matrixWorld).invert()),a=Vp(i.z,pm),o=Math.abs(i.z-zp.z)<zp.depth/2&&Math.abs(i.x)<this.benchHalf;return i.y=Math.abs(i.x)>a.half-.01&&i.y>a.y-.45?a.y:o?zp.top:Rp,i.applyMatrix4(r.matrixWorld).y}benchHalf=Bp();apply(e){let t=this.model.root,n=this.load;t.position.set(this.x,this.y+n.h,this.z),t.rotation.set(this.pitch+n.p,this.yaw,this.roll+n.r,`YXZ`),this.model.motor.rotation.y=this.steer*.45,this.model.prop.rotation.z+=e*(6+70*Math.abs(this.throttle))}get churn(){return zn(Math.max(this.throttle,0)*(.55+.45*ym(.5,5,Math.abs(this.u)))+.25*Math.max(-this.throttle,0),0,mm)}snap={x:0,z:0,yaw:0,speed:0,throttle:0,odo:0,y:0};uploadWake(e){let t=this.snap;for(let n=0;n<32;n++){let r=e-n*Xl;n===0?(t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.speed=this.u,t.throttle=this.throttle,t.odo=this.odo):this.stateAt(r,t);let i=this.trail[n];i.x=t.x-Math.sin(t.yaw)*rm,i.z=t.z-Math.cos(t.yaw)*rm,i.odo=t.odo,i.yaw=t.yaw,i.age=n*Xl,i.speed=Math.max(t.speed,0),i.churn=zn(Math.max(t.throttle,0)*(.55+.45*ym(.5,5,Math.abs(t.speed))),0,mm)*ym(.3,2.5,Math.abs(t.speed)+1.2*Math.max(t.throttle,0))}$l(this.trail,{x:this.x,z:this.z,yaw:this.yaw,speed:this.u,throttle:this.throttle,odo:this.odo},{halfLen:nm,halfBeam:gp.halfBeam})}},xm=110,Sm=224,Cm=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},wm=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)},Tm=e=>Math.min(Math.max(e,0),1);function Em(e){return e.transparent=!0,e.depthWrite=!1,e.blending=5,e.blendSrc=204,e.blendDst=205,e.blendSrcAlpha=200,e.blendDstAlpha=201,e}var Dm=`
vec3 waterLit(vec3 Nw, vec3 V, float thin){
  vec3 hue = uSunColor / max(max(uSunColor.r, max(uSunColor.g, uSunColor.b)), 0.05);
  vec3 key = mix(vec3(1.0), hue, 0.35);
  float lum = clamp(dot(uSunColor, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
  float ft = smoothstep(-0.4, 0.4, dot(Nw, uSunDir));
  vec3 sky = mix(uSkyMid, vec3(dot(uSkyMid, vec3(0.333))), 0.3);
  vec3 sh = sky * 0.5 + key * 0.55;
  vec3 day = mix(sh, key * 0.96 + sky * 0.06, ft);
  // Thin water lit from behind: the light comes through it.
  day += key * thin * 0.35 * pow(max(dot(V, uSunDir), 0.0), 3.0);
  day *= mix(1.0, lum, uNight);
  // Under the moon a dim cool grey, a little above the dark water.
  vec3 nite = uMoonCol * 0.22 + uSkyMid * 0.5 + vec3(0.03, 0.04, 0.06);
  return mix(day, nite, uNight);
}
`,Om=class{boat;mesh;bowWave;aP;aF;aV;geo;snap={x:0,z:0,yaw:0,speed:0,throttle:0,odo:0,y:0};uBow={value:new Ce};constructor(e){this.boat=e;let t=new Ee(1,1);this.geo=new pe,this.geo.index=t.index,this.geo.setAttribute(`position`,t.getAttribute(`position`)),this.geo.setAttribute(`uv`,t.getAttribute(`uv`)),this.aP=new Se(new Float32Array(896),4),this.aF=new Se(new Float32Array(896),4),this.aV=new Se(new Float32Array(672),3);for(let e of[this.aP,this.aF,this.aV])e.setUsage(h);this.geo.setAttribute(`aP`,this.aP),this.geo.setAttribute(`aF`,this.aF),this.geo.setAttribute(`aV`,this.aV),this.geo.instanceCount=0;let n=new Be({glslVersion:g,uniforms:{...A},vertexShader:`
        in vec4 aP;
        in vec4 aF;
        in vec3 aV;
        out vec2 vUv;
        out vec4 vF;
        out vec3 vWPos;
        void main(){
          vUv = uv;
          vF = aF;
          // Stretched along the flight as seen on screen: drops into short streaks, sheets into
          // long thin veils.
          vec3 vv = (viewMatrix * vec4(aV, 0.0)).xyz;
          vec2 dir = length(vv.xy) > 1e-4 ? normalize(vv.xy) : vec2(0.0, 1.0);
          // (x, y) -> (nrm, dir) must keep the quad's handedness or it is back-face culled.
          vec2 nrm = vec2(dir.y, -dir.x);
          float len = aP.w * (1.0 + aF.z), wid = aP.w;
          vec4 c = viewMatrix * vec4(aP.xyz, 1.0);
          c.xy += dir * position.y * len + nrm * position.x * wid;
          vWPos = (inverse(viewMatrix) * c).xyz;
          gl_Position = projectionMatrix * c;
        }`,fragmentShader:`
        ${Lt}
        ${Dm}
        layout(location = 0) out vec4 gColor;
        layout(location = 1) out vec4 gNormal;
        in vec2 vUv;
        in vec4 vF;
        in vec3 vWPos;
        void main(){
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float a, life = clamp(vF.x, 0.0, 1.0);
          ${k.softWake?`if (vF.w > 1.5) { a = (1.0 - smoothstep(0.1, 0.8, r + (vnoise(p * 2.6 + vF.y * 23.0) - 0.5) * 0.4)) * 0.5 * smoothstep(0.0, 0.3, life); } else `:``}if (vF.w > 0.5) {
            // A sheet of spray: a flat, hard-edged shape tapering to a sharp tip, torn ragged,
            // with a clean hole or two.
            float wdt = mix(1.0, 0.18, clamp(p.y * 0.5 + 0.5, 0.0, 1.0));
            float rv = length(vec2(p.x / wdt, p.y)) + (vnoise(vec2(p.y * 2.5 + vF.y * 30.0, p.x * 1.5)) - 0.5) * 0.45;
            float hv = vnoise(p * 3.0 + vF.y * 17.0);
            // Dying sheets shrink and tear rather than going see-through.
            float m = min(0.8 * sqrt(life) - rv, (hv - 0.28 - 0.4 * (1.0 - life)) * 2.0);
            float fw = max(fwidth(m), 1e-3) * 0.75;
            a = smoothstep(-fw, fw, m) * 0.95;
          } else {
            float rd = 0.7 * sqrt(life);
            float fw = max(fwidth(r), 1e-3) * 0.75;
            ${k.softWake?`a = (1.0 - smoothstep(rd * 0.3, rd + fw, r)) * 0.75;`:`a = 1.0 - smoothstep(rd - fw, rd + fw, r);`}
          }
          a *= mix(1.0, 0.6, uNight);
          if (a < 0.01) discard;
          vec3 V = normalize(vWPos - cameraPosition);
          vec3 Nw = normalize(vec3(p.x * 0.5, 0.7, p.y * 0.5));
          vec3 col = waterLit(Nw, V, vF.w > 0.5 ? 1.0 : 0.5);
          col = applyFog(col, vWPos);
          gColor = vec4(safe3(col), safe1(a));
          gNormal = vec4(0.0);
        }`});this.mesh=new D(this.geo,Em(n)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.bowWave=this.buildBowWave(),e.root.add(this.bowWave)}buildBowWave(){let e=.2,t=Cp+.04,n=[],r=[],i=[],a=gp.waterY-.45,o=gp.waterY+.24;for(let s of[-1,1]){let c=n.length/3;for(let i=0;i<=22;i++){let c=i/22,l=e+(t-e)*c,u=Math.max(Sp(l),.02);n.push(s*(u+.012),a,l,s*(u+.03+.03*c),o,l),r.push(c,0,s,c,1,s)}for(let e=0;e<22;e++){let t=c+e*2;s>0?i.push(t,t+2,t+1,t+1,t+2,t+3):i.push(t,t+1,t+2,t+1,t+3,t+2)}}let s=new Te;s.setAttribute(`position`,new C(n,3)),s.setAttribute(`aK`,new C(r,3)),s.setIndex(i);let c=new Be({glslVersion:g,uniforms:{...A,uBow:this.uBow},side:2,vertexShader:`
        uniform vec4 uBow;
        in vec3 aK;
        out vec3 vK;
        out vec3 vWPos;
        out float vH;
        void main(){
          vK = aK;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWPos = wp.xyz;
          // Height above the real water surface, not the hull's floating waterline: when the
          // bow lifts the sheet still stands on the water.
          vH = wp.y - uBow.w + ${gp.waterY.toFixed(3)};
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:`
        ${Lt}
        ${Dm}
        uniform vec4 uBow;
        layout(location = 0) out vec4 gColor;
        layout(location = 1) out vec4 gNormal;
        in vec3 vK;
        in vec3 vWPos;
        in float vH;
        void main(){
          float u = vK.x, v = vK.y;
          float spd = uBow.x;
          // Water slides aft along the hull: the pattern is tied to the distance run. u is 1 at the
          // stem, so the run is subtracted for the pattern to travel toward the transom.
          float sx = (1.0 - u) * 3.2 - uBow.y - uTime * 0.35;
          float n = vnoise(vec2(sx * 2.2, vK.z * 7.0)) * 0.65 + vnoise(vec2(sx * 6.0, v * 3.0 + vK.z)) * 0.35;
          // Crest height above the floating waterline: a low lapping collar at rest, a tall
          // curling sheet at the stem when she runs, sinking aft along the hull.
          float bowK = smoothstep(0.35, 0.85, u) * (1.0 - 0.6 * smoothstep(0.9, 1.0, u));
          float crest = ${(gp.waterY+.005).toFixed(3)} + (0.025 + 0.075 * spd * bowK) * (0.6 + 0.8 * n);
          // A painted shape, not a haze: a hard edge one pixel wide, its top torn into sharp
          // teeth that lean aft, holes cut clean like the arm foam's lace.
          float teeth = abs(fract(sx * 3.1 + 0.4 * vnoise(vec2(sx * 1.3, vK.z))) * 2.0 - 1.0);
          float edge = crest + (teeth * teeth - 0.35) * (0.012 + 0.03 * spd * bowK) + (vnoise(vec2(sx * 9.0, vK.z * 5.0)) - 0.5) * 0.012;
          float aw = max(fwidth(vH), 1e-4) * 0.75;
          // The holes' torn edge (below) is dropped where its noise is under ~3 px a cycle.
          float fineK = 1.0 - smoothstep(0.2, 0.45, max(fwidth(sx) * 14.0, fwidth(vH) * 70.0));
          float top = 1.0 - smoothstep(edge - aw, edge + aw, vH);
          if (top < 0.01) discard;
          // Holes most toward its top; aft it breaks up into scraps rather than fading. A finer noise
          // tears their edges like the arm foam's lace.
          float rag = (vnoise(vec2(sx * 14.0, vH * 70.0) + vK.z * 5.0) - 0.5) * 0.2 * fineK;
          float hn = vnoise(vec2(sx * 4.0, vH * 22.0) + vK.z * 3.0) + rag + 0.35 * (1.0 - smoothstep(crest - 0.06, crest, vH))
                   - 0.7 * (1.0 - smoothstep(0.0, 0.3, u));
          float hw = max(fwidth(hn), 1e-3) * 0.75;
          float a = top * smoothstep(0.42 - hw, 0.42 + hw, hn) * mix(0.97, 0.75, uNight);
          if (a < 0.02) discard;
          vec3 V = normalize(vWPos - cameraPosition);
          vec3 col = waterLit(normalize(vec3(0.0, 1.0, 0.0) + V * -0.3), V, 0.6);
          // Two tone steps: a lit lip along the crest, the body below a flat shade darker.
          col *= mix(0.82, 1.0, step(edge - 0.025 - 0.01 * spd, vH));
          col = applyFog(col, vWPos);
          gColor = vec4(safe3(col), safe1(a));
          gNormal = vec4(0.0);
        }`}),l=new D(s,Em(c));return l.frustumCulled=!1,l.renderOrder=1,l}update(e){let t=this.boat;this.uBow.value.set(wm(.5,6.5,Math.abs(t.u)),t.odo,t.throttle,Xc(t.x-Math.sin(t.yaw),t.z-Math.cos(t.yaw),e));let n=this.aP.array,r=this.aF.array,i=this.aV.array,a=0,o=this.snap;for(let s=0;s<Sm;s++){let c=s<xm?0:s<180?1:2,l=c===0?.3+.25*Cm(s,1):c===1?.22+.16*Cm(s,1):.25+.2*Cm(s,1),u=l*1.2,d=Cm(s,2)*u,f=Math.floor((e-d)/u)*u+d,p=e-f;if(p>l)continue;t.stateAt(f-.25,o);let m=o.speed;t.stateAt(f,o);let h=Math.max(o.speed,0),g=Math.max(o.throttle,0)*wm(.15,.9,(h-m)/.25),_=Tm((o.throttle-1)/(lm-1))*wm(4,9,h),v=c===2?Math.max(o.throttle,0)*wm(.5,3,h)*(.5+.5*g):Math.min(1,wm(2,7,h)*.5+.8*g*wm(1,3,h)+.4*_);if(Cm(s,3)>v)continue;let y=s&1?1:-1,b=-Math.sin(o.yaw),x=-Math.cos(o.yaw),S=Math.cos(o.yaw),C=-Math.sin(o.yaw),w,ee,te,ne,re,ie,ae,oe=wm(2,7.5,h);if(c===2)w=-1.95-.35*Cm(s,4),ee=(Cm(s,5)-.5)*.4,te=(Cm(s,6)-.5)*(1.2+1.2*g),ne=(.55+.9*Cm(s,7))*(1+.8*g),re=h*.55,ie=(.07+.07*Cm(s,8))*(1+.8*g),ae=.9;else{w=(c===0?.9:.6)+(c===0?.85:.95)*Cm(s,4),ee=y*(Sp(-w)+.04);let e=1+.6*g+.3*_;c===0?(te=(1.2+1.4*Cm(s,5))*(.45+.45*oe)*e,ne=(1.6+1.8*Cm(s,6))*(.45+.45*oe)*e,ie=(.026+.026*Cm(s,7))*e,ae=2.5):(te=(1.4+.8*Cm(s,5))*(.6+.5*oe)*e,ne=(.9+.9*Cm(s,6))*(.6+.5*oe)*e,ie=(.1+.09*Cm(s,7))*(1+.5*g),ae=1.7),re=h*(.8+.12*Cm(s,8))}let se=o.x+b*w+S*ee,T=o.z+x*w+C*ee,ce=o.y+(c===2?.04:.06+.06*oe),le=Math.exp(-2.6*p),E=(1-le)/2.6,ue=b*re+S*y*te,de=x*re+C*y*te,fe=ce+ne*E-4.9*p*p;if(fe<ce-.03&&p>.04)continue;let pe=p/l,D=wm(0,.12,pe)*(1-wm(.4,1,pe)),me=a*4,he=a*3;n[me]=se+ue*E,n[me+1]=Math.max(fe,ce),n[me+2]=T+de*E,n[me+3]=ie*(1+(c===1?.35:.8)*pe),r[me]=D,r[me+1]=Cm(s,9),r[me+2]=ae,r[me+3]=c===0?0:c===2&&k.softWake?2:1,i[he]=ue*le-b*h+.001,i[he+1]=ne*le-9.8*p,i[he+2]=de*le-x*h,a++}this.geo.instanceCount=a;for(let e of[this.aP,this.aF,this.aV])e.needsUpdate=!0,e.addUpdateRange(0,a*e.itemSize)}},km=13,Am=new O(-.4,zp.top,zp.z),jm=new O(-.27,zp.top,zp.z),Mm=new O(-.3,Rp,.86),Nm=.62,Pm=(e=Nm)=>Math.min(Vp(e).half-.32,bp(xp(e),Rp+.02)-.33),Fm=[{z:Nm,from:0},{z:.05,from:0},{z:-.5,from:1},{z:-1.1,from:1},{z:-1.5,from:1}],Im={min:.45,max:1.45,hop:1.7},Lm=-.5,Rm=[{x:Pm(),z:Nm},{x:Pm(Lm),z:Lm}],zm={h:-.022,p:.008,r:.012},Bm=Math.PI/2,Vm=(qi.z0+qi.railZ)/2+.03,Hm={x:qi.x1+.3,z:Vm,y:H.deck},Um={x:Ji-.36,z:Vm+.02},Wm=e=>qi.x1-(e-.5)*qi.going,Gm=e=>e<=0?H.deck:e>=qi.n?Ki.y:H.deck-e*qi.rise,Km=.35,qm=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Jm=e=>Math.atan2(Math.sin(e),Math.cos(e)),Ym=e=>e*e*(3-2*e),Xm=new O,Zm=new O,Qm=new we,$m=new E,eh=new O,th=new O,nh=[new O,new O,new O,new O],rh=[0,0,0,0],ih=new O(0,1,0),ah=(e,t,n,r)=>({v:new O(e,t,n),boat:r}),oh=(e,t,n)=>e*Math.cos(n)+t*Math.sin(n),sh=(e,t,n)=>-e*Math.sin(n)+t*Math.cos(n),ch=(e,t,n,r,i,a)=>{let o=(r-t)/Math.max(n-e,1e-6),s=(a-r)/Math.max(i-n,1e-6);return o*s<=0?0:2*o*s/(o+s)},lh=(e,t,n,r,i,a,o)=>{let s=r-e,c=s>1e-6?(o-e)/s:1,l=c*c,u=l*c;return(2*u-3*l+1)*t+(u-2*l+c)*s*n+(-2*u+3*l)*i+(u-l)*s*a},uh=class e{boat;groundH;gait;kind=`board`;end=0;tLand=0;tOff=0;tHand=0;stepSpan=[0,0];segs=[];phase0=0;grips=[];loadX=-.3;loadZ=1.3;loadIn=1;st=null;sT=0;out={pos:new O,yaw:0,quat:new E,seat:0,speed:0,phase:0,jumpT:0,jumpW:0,air:0,reach:new O,reachW:0,reachSide:-1,stepP:[new O,new O],stepW:[0,0],stepYaw:[0,0],stepDown:[!0,!0],onBoat:!1,done:!1};constructor(e,t,n){this.boat=e,this.groundH=t,this.gait=n}static walkT(e){return Math.min(4.5,Math.max(.42,.3+e/1.6))}seg(e,t,n,r,i,a,o={}){let s=this.end,c={kind:e,t0:s,t1:s+t,a:n,b:r,ya:i,yh:NaN,yb:a,yaRel:!1,ybRel:!1,vy:0,ground:!1,c:null,c2:null,off:null,d0:0,len:0,st:null,ph0:0,...o};return this.end=c.t1,this.segs.push(c),c}world(e,t){return e.boat?(this.boat.root.updateMatrixWorld(!0),t.copy(e.v).applyMatrix4(this.boat.root.matrixWorld)):t.copy(e.v)}toBoat(e,t,n,r){return this.boat.root.updateMatrixWorld(!0),r.set(e,t,n).applyMatrix4(Qm.copy(this.boat.root.matrixWorld).invert())}hopT(e,t,n){let r=this.world(e,Xm).y,i=this.world(t,Zm).y-r,a=n*n-26*i;return(n+Math.sqrt(Math.max(a,.01)))/km}begin(e,t){this.kind=e,this.segs.length=0,this.grips.length=0,this.end=0,this.tLand=this.tOff=this.tHand=0,this.stepSpan[0]=this.stepSpan[1]=0,this.phase0=t,this.out.done=!1}finish(){let e=0,t=this.phase0/(Math.PI*2);for(let n of this.segs)if(n.kind===`walk`){n.d0=e;let r=this.world(n.a,Xm),i=this.world(n.b,Zm);if(n.c){let e=0,t=r.x,a=r.z;for(let o=1;o<=32;o++)this.curve(n,r,i,o/32,eh),e+=Math.hypot(eh.x-t,eh.z-a),t=eh.x,a=eh.z;n.len=e}else n.len=Math.hypot(i.x-r.x,i.z-r.z);e+=n.len,t+=this.walkPhase(n,1)/(Math.PI*2)}else if(n.kind===`steps`&&n.st){n.ph0=t;let e=t,r=-1;n.st.keys[0].ph=t;for(let t=1;t<n.st.keys.length;t++){let i=n.st.keys[t],a=n.st.keys[t-1],o=i.h[0]===a.h[0]?i.h[1]===a.h[1]?-1:1:0;if(o<0){i.ph=e;continue}let s=this.gait.strike[o],c=Math.floor(e)+s;for(;c<e+(r<0?.3:.25);)c+=1;i.ph=e=c,r=o}t=e}}curve(e,t,n,r,i){let a=e.c,o=1-r;if(e.c2){let s=e.c2,c=o*o*o,l=3*o*o*r,u=3*o*r*r,d=r*r*r;return i.set(c*t.x+l*a.x+u*s.x+d*n.x,0,c*t.z+l*a.z+u*s.z+d*n.z)}return i.set(o*o*t.x+2*o*r*a.x+r*r*n.x,0,o*o*t.z+2*o*r*a.z+r*r*n.z)}along(e,t,n,r,i){if(!e.c)return i.lerpVectors(t,n,r),Number.isNaN(e.yh)?Math.atan2(-(n.x-t.x),-(n.z-t.z)):e.yh;this.curve(e,t,n,r,i);let a=this.curve(e,t,n,Math.min(1,r+.001),th),o=a.x,s=a.z,c=this.curve(e,t,n,Math.max(0,r-.001),th);return Math.atan2(-(o-c.x),-(s-c.z))}grip(e,t,n,r,i,a,o){this.grips.push({p:e,dir:t,side:n,t:[r,i,a,o]}),this.grips.length===1&&(this.tHand=i)}stepsBegin(e,t,n,r){let i=this.gait,a=a=>({p:ah(e+oh(i.stance[a].x,i.stance[a].z,r),t,n+sh(i.stance[a].x,i.stance[a].z,r),!1),yaw:r,rel:!1,t0:this.end,t1:this.end,lift:0,d:0});this.st={holds:[[a(0)],[a(1)]],keys:[]},this.sT=this.end,this.key(r,!1,0),this.sT+=.15,this.key(r,!1,0)}key(e,t,n){let r=this.st,i=e,a=r.keys[r.keys.length-1];a&&a.rel===t&&(i=a.yaw+Jm(e-a.yaw)),r.keys.push({t:this.sT,h:[r.holds[0].length-1,r.holds[1].length-1],yaw:i,rel:t,v:n,ph:0})}ankleFor(e,t,n,r){let i=this.gait,a=(i.heel[e].x+i.ball[e].x)/2,o=(i.heel[e].z+i.ball[e].z)/2;return[t-oh(a,o,r),n-sh(a,o,r)]}foot(e,t,n,r={}){let i=this.st,a=this.sT+(r.dbl??.1),o=a+(r.swing??.34),s=i.holds[e][i.holds[e].length-1],c=this.world(t,Xm).y<this.world(s.p,Zm).y-.02,l={p:t,yaw:n,rel:!!r.rel,t0:a,t1:o,lift:r.lift??.07,d:r.d??(c?.45:.6)};return i.holds[e].push(l),this.sT=o,this.key(r.body??n,!!r.rel,r.v??.75),l}stance(e,t,n,r,i,a,o={}){let s=this.gait,c=ah(t+oh(s.stance[e].x,s.stance[e].z,i),n,r+sh(s.stance[e].x,s.stance[e].z,i),a);return this.foot(e,c,i,{...o,rel:a})}stepsEnd(e=.05){let t=this.st,n=t.keys[t.keys.length-1];this.sT+=e,this.key(n.yaw,n.rel,0),this.sT+=.12,this.key(n.yaw,n.rel,0);let r=t.keys[0].t,i=t.holds[0][0].p,a=t.holds[0][t.holds[0].length-1].p,o=this.seg(`steps`,this.sT-r,i,a,t.keys[0].yaw,n.yaw,{st:t});return this.st=null,o}descend(e,t){let n=t;for(let t=e+1;t<=qi.n-1;t++){let[r,i]=this.ankleFor(n,Wm(t)-.025,Vm+(n===0?-.1:.1),Bm);this.foot(n,ah(r,Gm(t),i,!1),Bm,{dbl:t===e+1?0:.04,swing:.34,lift:.08,d:.62,v:.75}),n=1-n}return n}toStageEdge(e){let t=Kp.stage,[n,r]=this.ankleFor(e,Ji-.27,Vm+(e===0?-.1:.1),Bm-.15);this.foot(e,ah(n,Ki.y,r,!1),Bm-.15,{dbl:.04,swing:.34,lift:.08,d:.62,v:.7}),e=1-e,this.stance(e,(t.x+Ji-.3)/2-.05,t.y,(t.z+Vm)/2+.05,.75,!1,{dbl:.04,swing:.32,v:.65}),e=1-e,this.stance(e,t.x,t.y,t.z,0,!1,{dbl:.04,swing:.32,v:.5}),e=1-e,this.stance(e,t.x,t.y,t.z,0,!1,{dbl:.04,swing:.28,lift:.04,v:0})}stepIn(){let e=this.boat.yaw;this.sT+=.15,this.key(0,!1,0);let t=this.foot(0,ah(Am.x,Am.y,Am.z,!0),.3-e,{rel:!0,dbl:0,swing:.46,lift:.12,d:.55,v:.3,body:.15-e});this.stepSpan[0]=t.t0,this.tLand=t.t1,this.loadX=Am.x,this.loadZ=Am.z,this.loadIn=1,this.stance(1,Mm.x,Mm.y,Mm.z,0,!0,{dbl:.13,swing:.44,lift:.1,d:.5,v:.3});let n=this.stance(0,Mm.x,Mm.y,Mm.z,0,!0,{dbl:.06,swing:.3,lift:.06,d:.4,v:0});this.stepSpan[1]=n.t1}postPt(e,t){let n=Yi,r=Math.hypot(e-n.x,t-n.z)||1;return ah(n.x+(e-n.x)/r*.035,n.top+.05,n.z+(t-n.z)/r*.035,!1)}planBoard(t,n,r,i,a){this.begin(`board`,a);let o=qi,s=Kp.stage,c=n<Ki.y+.15&&t<o.x1,l=!c&&t<o.x1&&t>Ji-.05&&r<H.z-H.half,u=0,d=-1;if(c){let a=Math.hypot(s.x-t,s.z-r);a>.12&&this.seg(`walk`,e.walkT(a),ah(t,n,r,!1),ah(s.x,s.y,s.z,!1),i,0,{yh:Math.atan2(-(s.x-t),-(s.z-r)),ground:!0}),this.stepsBegin(s.x,s.y,s.z,a>.12?0:i),a<=.12&&Math.abs(Jm(i))>.1&&(this.stance(1,s.x,s.y,s.z,0,!1,{dbl:0,swing:.36,lift:.04,v:0}),this.stance(0,s.x,s.y,s.z,0,!1,{swing:.34,lift:.04,v:0}))}else{let a=0;if(l)a=Math.min(o.n-1,Math.max(1,Math.ceil((o.x1-t)/o.going-1e-6))),this.stepsBegin(t,n,r,i),d=this.sT;else{let a=Hm,o=Math.hypot(a.x-t,a.z-r);if(o>.12){let s=new O(t-.5*Math.sin(i),n,r-.5*Math.cos(i));s.z=Math.max(s.z,H.z-H.half+.8);let c=new O(a.x+.05,a.y,H.z-H.half+.75);this.seg(`walk`,e.walkT(o+.4),ah(t,n,r,!1),ah(a.x,a.y,a.z,!1),i,Bm,{yh:0,ground:!0,c:s,c2:c})}this.stepsBegin(a.x,a.y,a.z,o>.12?Bm:i),d=this.end-.35}u=this.descend(a,0);let s=this.sT;this.toStageEdge(u),this.grip(null,-1,-1,Math.max(0,d),Math.max(.2,d+.35),s+.15,s+.45)}let f=this.sT;this.stepIn();let p=this.st.holds[0][this.st.holds[0].length-3],m=this.world(p.p,eh);this.grip(this.postPt(m.x+.15,m.z+.1),0,-1,f-.15,f+.3,this.tLand+.1,this.tLand+.4),this.stepsEnd();let h=ah(Mm.x,Mm.y,Mm.z,!0),g=ah(this.boat.model.seat.x,this.boat.model.seat.y,this.boat.model.seat.z,!0);this.seg(`sit`,.45,h,g,0,0,{yaRel:!0,ybRel:!0}),this.finish()}planLeaveBerth(t){this.begin(`leaveBerth`,t);let n=qi,r=Kp.stage,i=this.boat.yaw,a=Math.PI,o=-Math.PI/2,s=ah(this.boat.model.seat.x,this.boat.model.seat.y,this.boat.model.seat.z,!0),c=ah(Mm.x,Mm.y,Mm.z,!0);this.seg(`stand`,.45,s,c,0,0,{yaRel:!0,ybRel:!0});let l=this.world(c,eh);this.stepsBegin(l.x,l.y,l.z,i);let u=this.foot(1,ah(jm.x,jm.y,jm.z,!0),a-1.05-i,{rel:!0,dbl:0,swing:.42,lift:.06,d:.5,v:.3});this.stepSpan[0]=u.t0;let d=this.stance(0,r.x,r.y,r.z+.05,a,!1,{dbl:.14,swing:.5,lift:.14,d:.55,v:.3}),f=this.stance(1,r.x,r.y,r.z+.05,a,!1,{dbl:.1,swing:.42,lift:.16,d:.4,v:.2});this.tOff=f.t0,this.stepSpan[1]=f.t1,this.loadX=jm.x,this.loadZ=jm.z,this.loadIn=-1,this.grip(this.postPt(r.x+.2,r.z+.1),0,1,u.t1-.1,d.t1-.05,f.t1+.05,f.t1+.35),this.stance(0,r.x+.05,r.y,(r.z+Um.z)/2+.05,a+.6,!1,{dbl:.1,swing:.4,v:.5}),this.stance(1,Um.x,r.y,Um.z,a+Math.PI/2,!1,{swing:.4,v:.6}),this.stance(0,Um.x,r.y,Um.z,a+Math.PI/2,!1,{swing:.36,lift:.04,v:.4});let p=this.sT,m=0;for(let e=n.n-1;e>=1;e--){let[t,r]=this.ankleFor(m,Wm(e)-.04,Vm+(m===0?.1:-.1),o);this.foot(m,ah(t,Gm(e),r,!1),o,{dbl:e===n.n-1?.06:.08,swing:.4,lift:.1,d:.35,v:.7}),m=1-m}let h=Hm;this.stance(m,h.x+.05,h.y,h.z,o,!1,{dbl:.08,swing:.4,lift:.1,d:.35,v:.6});let g=this.sT;this.stance(1-m,h.x+.05,h.y,h.z,o,!1,{dbl:.08,swing:.36,lift:.1,d:.35,v:0}),this.grip(null,1,1,p-.2,p+.15,g-.1,g+.25);let _=this.stepsEnd(0),v=this.world(_.st.holds[0][_.st.holds[0].length-1].p,eh),y=_.st.holds[1][_.st.holds[1].length-1].p.v,b=this.gait,x=(b.stance[0].x+b.stance[1].x)/2,S=(b.stance[0].z+b.stance[1].z)/2,C=(v.x+y.x)/2-oh(x,S,o),w=(v.z+y.z)/2-sh(x,S,o),ee=Kp.stand;this.seg(`walk`,e.walkT(Math.hypot(ee.x-C,ee.z-w)),ah(C,h.y,w,!1),ah(ee.x,ee.y,ee.z,!1),o,2.2,{ground:!0}),this.finish()}sidePoint(e,t,n,r){let i=this.toBoat(e,n,t,Xm).x>=0?1:-1,a=Vp(Nm);for(let e=.45;e<=1.6;e+=.12){r.v.set(i*(a.half+e),0,Nm).applyMatrix4(this.boat.root.matrixWorld);let t=this.groundH(r.v.x,r.v.z,n);if(!Number.isNaN(t))return r.v.y=t,i}return r.v.set(e,n,t),i}planBoardShore(t,n,r,i,a){this.begin(`boardShore`,a);let o=ah(0,0,0,!1),s=this.sidePoint(t,r,n,o),c=Vp(Nm),l=this.boat.yaw+s*Math.PI/2,u=Math.hypot(o.v.x-t,o.v.z-r);this.seg(`walk`,e.walkT(u),ah(t,n,r,!1),o,i,l,{yh:u>.3?Math.atan2(-(o.v.x-t),-(o.v.z-r)):NaN,ground:!0});let d=this.end;this.seg(`crouch`,.24,o,o,l,l,{off:new O(0,-.07,0)});let f=ah(s*Pm(),Rp,Nm,!0),p=this.world(ah(s*c.half,c.y,Nm,!0),Xm).y,m=Math.sqrt(26*Math.max(p+.24-o.v.y,.1));this.tOff=this.end,this.seg(`hop`,this.hopT(o,f,m),o,f,l,l,{vy:m}),this.tLand=this.end,this.seg(`land`,.22,f,f,l,l);let h=ah(Mm.x,Mm.y,Mm.z,!0),g=this.world(f,eh);this.stepsBegin(g.x,g.y,g.z,l);let _=Jm(l-this.boat.yaw);this.stance(0,h.v.x,Rp,h.v.z,_*.4,!0,{dbl:0,swing:.4,lift:.07,v:.4}),this.stance(1,h.v.x,Rp,h.v.z,0,!0,{dbl:.08,swing:.4,lift:.07,v:.3}),this.stance(0,h.v.x,Rp,h.v.z,0,!0,{dbl:.06,swing:.3,lift:.04,v:0}),this.stepsEnd(.02);let v=ah(this.boat.model.seat.x,this.boat.model.seat.y,this.boat.model.seat.z,!0);this.seg(`sit`,.45,h,v,0,0,{yaRel:!0,ybRel:!0}),this.grip(ah(s*(c.half+.02),c.y+.04,Nm-s*.12,!0),0,-1,d-.1,d+.16,this.tOff+.1,this.tOff+.3),this.loadX=f.v.x,this.loadZ=Nm,this.loadIn=1,this.finish()}planLeaveShore(e,t,n,r=0){this.begin(`leaveShore`,e);let i=ah(n.x,n.y,n.z,!1),a=Rm[r],o=Vp(a.z),s=ah(this.boat.model.seat.x,this.boat.model.seat.y,this.boat.model.seat.z,!0),c=ah(Mm.x,Mm.y,Mm.z,!0),l=ah(t*a.x,Rp,a.z,!0),u=this.world(l,Xm),d=Math.atan2(-(n.x-u.x),-(n.z-u.z));this.seg(`stand`,.45,s,c,0,0,{yaRel:!0,ybRel:!0});let f=this.world(c,eh);this.stepsBegin(f.x,f.y,f.z,this.boat.yaw);let p=d-this.boat.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),d=this.boat.yaw+p;let m=p*.45,h=this.boat.yaw+m,g=r===1;this.stance(0,l.v.x,Rp,l.v.z,m*(g?.6:.8),!0,{dbl:0,swing:g?.55:.42,lift:g?.4:.08,d:.5,v:.3}),this.stance(1,l.v.x,Rp,l.v.z,m,!0,{dbl:.12,swing:g?.55:.42,lift:g?.4:.08,d:.5,v:.2}),this.stepsEnd(.02);let _=this.end;this.seg(`crouch`,.24,l,l,h,h,{off:new O(0,-.17,0)});let v=this.world(ah(t*o.half,o.y,a.z,!0),Xm).y,y=this.world(l,Zm).y,b=Math.sqrt(26*Math.max(v+.24-y,.1));this.tOff=this.end,this.seg(`hop`,this.hopT(l,i,b),l,i,h,d,{vy:b}),this.tLand=this.end,this.seg(`land`,.34,i,i,d,d),this.grip(ah(t*(o.half+.02),o.y+.04,a.z+.12,!0),0,-t,_-.2,_+.2,this.tOff+.08,this.tOff+.26),this.loadX=l.v.x,this.loadZ=a.z,this.loadIn=-1,this.finish()}landing(e){return this.world(this.segs[this.segs.length-1].b,e)}holds(){let e=[];for(let t of this.segs)if(t.st)for(let n=0;n<2;n++)for(let r of t.st.holds[n])e.push({foot:n,p:this.world(r.p,new O),t0:r.t0,t1:r.t1});return e}yawOf(e,t,n){let r=this.boat.yaw,i=e.yaRel?r+e.ya:e.ya,a=e.ybRel?r+e.yb:e.yb;return e.kind===`walk`?Number.isNaN(e.yh)?Jm(i+Jm(a-i)*qm(.1,.9,t)):Jm(i+Jm(n-i)*qm(0,.3,t)+Jm(a-n)*qm(.6,1,t)):Jm(i+Jm(a-i)*Ym(t))}walkSpeed(e,t){return e.len*6*t*(1-t)/(e.t1-e.t0)}walkPhase(e,t){let n=0;for(let r=0;r<24;r++){let i=(r+.5)/24*t,a=this.walkSpeed(e,i);n+=a/Md(0,a)}return n*t/24*(e.t1-e.t0)*Math.PI*2}keyRoot(e,t,n){let r=this.gait,i=this.world(e.holds[0][t.h[0]].p,eh),a=this.world(e.holds[1][t.h[1]].p,th),o=t.rel?this.boat.yaw+t.yaw:t.yaw,s=(r.stance[0].x+r.stance[1].x)/2,c=(r.stance[0].z+r.stance[1].z)/2;return n.set((i.x+a.x)/2-oh(s,c,o),Math.min(i.y,a.y)+Km*Math.abs(i.y-a.y),(i.z+a.z)/2-sh(s,c,o)),o}stepsPose(e,t,n){let r=e.st,i=r.keys,a=0;for(;a<i.length-2&&t>i[a+1].t;)a++;for(let e=0;e<4;e++){let t=i[Math.min(i.length-1,Math.max(0,a-1+e))];rh[e]=this.keyRoot(r,t,nh[e])}for(let e=1;e<4;e++)rh[e]=rh[e-1]+Jm(rh[e]-rh[e-1]);let o=i[Math.max(0,a-1)],s=i[a],c=i[Math.min(i.length-1,a+1)],l=i[Math.min(i.length-1,a+2)],u=[o.t,s.t,c.t,l.t],d=e=>{let n=a===0?0:ch(u[0],e[0],u[1],e[1],u[2],e[2]),r=a+1>=i.length-1?0:ch(u[1],e[1],u[2],e[2],u[3],e[3]);return lh(u[1],e[1],n,u[2],e[2],r,Math.min(Math.max(t,u[1]),u[2]))};n.pos.set(d([nh[0].x,nh[1].x,nh[2].x,nh[3].x]),d([nh[0].y,nh[1].y,nh[2].y,nh[3].y]),d([nh[0].z,nh[1].z,nh[2].z,nh[3].z]));let f=d(rh),p=c.t>s.t?Math.min(1,Math.max(0,(t-s.t)/(c.t-s.t))):1;n.speed=s.v+(c.v-s.v)*p,n.phase=(s.ph+(c.ph-s.ph)*p)*Math.PI*2;let m=i[i.length-1].t;for(let i=0;i<2;i++){let a=r.holds[i],o=0;for(;o<a.length-1&&t>=a[o+1].t0;)o++;let s=a[o],c=n.stepP[i],l=e=>e.rel?this.boat.yaw+e.yaw:e.yaw;if(o>0&&t<s.t1){let e=this.world(a[o-1].p,eh),r=this.world(s.p,th),u=(t-s.t0)/Math.max(s.t1-s.t0,1e-4),d=Ym(u),f=r.y<e.y?qm(s.d,1,u):qm(0,s.d,u);c.set(e.x+(r.x-e.x)*d,e.y+(r.y-e.y)*f+s.lift*Math.sin(Math.PI*u),e.z+(r.z-e.z)*d);let p=l(a[o-1]);n.stepYaw[i]=p+Jm(l(s)-p)*d,n.stepDown[i]=!1}else this.world(s.p,c),n.stepYaw[i]=l(s),n.stepDown[i]=!0;n.stepW[i]=qm(e.t0,e.t0+.15,t)*(1-qm(m-.12,m,t))}return f}railAt(e,t,n){let r=qi,i=Math.min(r.x0-.06,Math.max(Ji+.02,e+t*.12));return n.set(i,ea(i)+.045,r.railZ+.035)}pose(e){let t=this.out,n=this.segs,r=Math.min(Math.max(e,0),this.end),i=0;for(;i<n.length-1&&r>n[i].t1;)i++;let a=n[i],o=a.t1>a.t0?Math.min(1,Math.max(0,(r-a.t0)/(a.t1-a.t0))):1;this.rock(Math.max(e,0));let s=this.world(a.a,Xm),c=this.world(a.b,Zm);t.speed=0,t.air=0,t.seat=0,t.stepW[0]=t.stepW[1]=0;let l=0,u=NaN;switch(a.kind){case`walk`:{let e=Ym(o);if(l=this.along(a,s,c,e,t.pos),a.ground){let n=this.groundH(t.pos.x,t.pos.z,Math.max(s.y,c.y)+.3);t.pos.y=Number.isNaN(n)?s.y+(c.y-s.y)*e:n}else t.pos.y=s.y+(c.y-s.y)*qm(.15,.85,o);t.speed=this.walkSpeed(a,o);break}case`steps`:u=this.stepsPose(a,r,t);break;case`crouch`:t.pos.copy(s),a.off&&t.pos.addScaledVector(a.off,Ym(o));break;case`land`:t.pos.copy(s);break;case`hop`:{let e=a.t1-a.t0,r=o*e,l=a.vy*e-.5*km*e*e;t.pos.lerpVectors(s,c,o),t.pos.y=s.y+a.vy*r-.5*km*r*r+(c.y-s.y-l)*o;let u=n[i-1];u?.off&&t.pos.addScaledVector(u.off,1-qm(0,.3,o)),t.air=+(o<1);break}case`sit`:case`stand`:{let e=Ym(o);t.pos.lerpVectors(s,c,e),t.seat=a.kind===`sit`?e:1-e;break}}if(t.yaw=Number.isNaN(u)?this.yawOf(a,o,l):Jm(u),t.quat.setFromAxisAngle(ih,t.yaw),t.seat>0&&(this.boat.seatMatrix(Qm),Qm.decompose(Xm,$m,Zm),t.quat.slerp($m,t.seat)),a.kind!==`steps`){let e=this.phase0;for(let t=0;t<n.length;t++){let i=n[t];if(!(i.t0>=r)){if(i.kind===`walk`)e+=this.walkPhase(i,Math.min(1,(r-i.t0)/(i.t1-i.t0)));else if(i.kind===`steps`&&i.st){let t=i.st.keys;e=t[t.length-1].ph*Math.PI*2}}}t.phase=e}t.jumpT=0,t.jumpW=0;let d=this.kind===`boardShore`||this.kind===`leaveShore`;if(a.kind===`crouch`)t.jumpT=Nd.crouch+(Nd.takeOff-Nd.crouch)*o,t.jumpW=qm(0,.3,o)*(a.vy||1);else if(a.kind===`hop`)t.jumpT=Nd.takeOff+(Nd.touchDown-Nd.takeOff)*Math.min(o,.96),t.jumpW=1;else if(d&&r>=this.tLand&&this.tLand>0){let e=r-this.tLand;t.jumpT=Math.min(Nd.touchDown+e,Nd.end),t.jumpW=1-qm(.17,Nd.end-Nd.touchDown,e)}t.reachW=0;let f=0,p=0;t.reach.set(0,0,0);for(let e of this.grips){let n=qm(e.t[0],e.t[1],r)*(1-qm(e.t[2],e.t[3],r));n<=1e-4||n>p&&(p=n,t.reachSide=e.side)}for(let e of this.grips){let n=qm(e.t[0],e.t[1],r)*(1-qm(e.t[2],e.t[3],r));if(n<=1e-4||e.side!==t.reachSide)continue;let i=e.p?this.world(e.p,eh):this.railAt(t.pos.x,e.dir,eh);t.reach.addScaledVector(i,n),f+=n}return f>0&&(t.reach.divideScalar(f),t.reachW=Math.min(1,f)),t.onBoat=this.kind===`board`||this.kind===`boardShore`?r>=this.tLand-.02:r<=this.tOff,t.done=e>=this.end,t}rock(e){let t=this.loadIn>0,n=t?this.tLand:this.tOff,r=t?qm(n,n+.15,e):1-qm(n,n+.12,e),i=e-n,a=zm.h*r,o=zm.p*r,s=zm.r*r;if(i>0){let e=this.kind===`board`||this.kind===`leaveBerth`,n=(t?1:.7)*(e?.6:1),r=-this.loadX/.5,c=this.loadZ/1.3;a+=-.05*n*Math.sin(2*Math.PI*i/.85)*Math.exp(-i/.4),s+=.06*n*r*Math.sin(2*Math.PI*i/1.5)*Math.exp(-i/.9),o+=.02*n*c*Math.sin(2*Math.PI*i/1.1)*Math.exp(-i/.5)}this.boat.setLoad(a,o,s)}static seatedLoad(e){e.setLoad(zm.h,zm.p,zm.r)}},dh=3.5,fh=1.3,ph=.5,mh=1.3,hh=3.4,gh=.52,_h=.8;function vh(e,t){let n=qi;return e>n.x1||e<Ji||t>$i(e)+.1||t<n.z1-.05?NaN:zn(H.deck-n.rise*((n.x1-e)/n.going+.5),Ki.y,H.deck)}var yh=.24,bh=13,xh=3.4,Sh=.13,Ch=2*xh/bh,wh=.3,Th=1.6,Eh=.3,Dh=.2,Oh=.45,kh=.25,Ah=-.17,jh=.96,Mh=.1,Nh=.55,Ph=1.15,Fh=[.5,-.5,1,-1,1.35,-1.35],Ih=e=>Math.atan2(Math.sin(e),Math.cos(e)),Lh=class{bay;rider;chase;audio;canvas;mode=`walk`;x=0;z=0;y=0;yaw=0;speed=0;gy=0;air=!1;vy=0;airT=0;takeoffY=0;crouchT=-1;landT=1;landK=0;jumpBuf=0;jumpsSeen=0;run=0;grade=0;phase=0;turn=0;look=0;lookUp=0;lookT=0;lookTarget=0;idleT=0;glance=0;surface=`wood`;oYaw=0;oPitch=.16;oDist=3.4;dCur=3.4;pivot=new O;touched=0;dragging=!1;dragMoved=0;dragT=0;lastX=0;lastY=0;foot={speed:0,phase:0,run:0,turn:0,look:0,lookUp:0,time:0};autoWalk=null;enabled=!1;lookAround=!0;boat=null;shore=new O;shoreYaw=0;seatM=new we;seatP=new O;seatQ=new E;seatS=new O;grip=new O;trans=null;tau=0;rockT=1e9;_bg={h:0,kind:`wood`};boatGround=(e,t,n)=>{let r=this.boat;if(!r||!this.trans||this.mode!==`board`&&this.mode!==`leave`)return null;if(!this.trans.out.onBoat||r.hullDistance(e,t)>.02)return Math.abs(t-H.z)>H.half||e>H.x0||e<H.x1||n<H.deck-.7?null:(this._bg.h=ia(e),this._bg);let i=r.standH(e,t,n);for(let a=0;a<4;a++)i=Math.max(i,r.standH(e+Vh[a][0],t+Vh[a][1],n));return this._bg.h=i,this._bg};constructor(e,t,n,r,i){this.bay=e,this.rider=t,this.chase=n,this.audio=r,this.canvas=i,addEventListener(`keydown`,e=>{e.ctrlKey||e.metaKey||e.altKey||!e.repeat&&this.enabled&&(e.code===`KeyF`?this.pressF():e.code===`KeyC`&&this.mode===`boat`&&this.chase.cycle())}),addEventListener(`blur`,()=>{this.dragging=!1}),i.addEventListener(`pointerdown`,e=>{e.button===0&&(this.dragging=!0,this.dragMoved=0,this.dragT=performance.now(),this.lastX=e.clientX,this.lastY=e.clientY)}),addEventListener(`pointermove`,e=>{let t=document.pointerLockElement===i,n=0,r=0;t?(n=e.movementX,r=e.movementY):this.dragging&&(n=e.clientX-this.lastX,r=e.clientY-this.lastY,this.lastX=e.clientX,this.lastY=e.clientY,this.dragMoved+=Math.abs(n)+Math.abs(r)),(n||r)&&this.onFoot&&this.orbitBy(n,r)}),addEventListener(`pointerup`,()=>{if(this.dragging&&this.dragMoved<5&&performance.now()-this.dragT<350&&(this.onFoot||this.lockAboard)&&document.pointerLockElement!==i)try{i.requestPointerLock()?.catch?.(()=>{})}catch{}this.dragging=!1}),i.addEventListener(`wheel`,e=>{this.onFoot&&(this.oDist=zn(this.oDist*Math.exp(e.deltaY*.0011),1.4,7),this.touched=3)},{passive:!0})}lockAboard=!1;get onFoot(){return this.mode===`walk`||this.mode===`board`||this.mode===`leave`}get inBoat(){return this.mode===`boat`}get playerZ(){return this.mode===`boat`&&this.boat?this.boat.z:this.z}get playerX(){return this.mode===`boat`&&this.boat?this.boat.x:this.x}get nearBoat(){let e=this.boat;if(!e||this.mode!==`walk`||e.mode!==`idle`||Math.hypot(e.u,e.v)>=1)return!1;if(Math.hypot(e.x-Kp.x,e.z-Kp.z)<6){let e=qi,t=Ki;return this.x<e.x0+.1&&this.x>t.x1-.1&&this.z<H.z-H.half&&this.z>t.z1-.1&&this.y<H.deck+.3||Math.hypot(this.x-Kp.stand.x,this.z-Kp.stand.z)<Kp.reach&&Math.abs(this.y-Kp.stand.y)<.6}return e.hullDistance(this.x,this.z)<Kp.reach}get canStepAshore(){let e=this.boat;return!e||this.mode!==`boat`?!1:this.atBerth?Math.hypot(e.u,e.v)<=fh:Math.hypot(e.u,e.v)>fh&&!e.aground?!1:this.shoreStep()!==null}pressF(){this.mode===`walk`&&!this.air&&this.crouchT<0&&this.nearBoat?this.startBoard():this.mode===`boat`&&this.tryLeave()}spawn(e,t,n,r=0,i=.12,a=3.6){this.mode=`walk`,this.endTransit(),this.onGround(),this.x=e,this.z=t,this.yaw=n,this.speed=0,this.y=this.gy=this.bay.groundAt(e,t)?.h??0,this.rider.walker.position.set(e,this.y,t),this.rider.walker.rotation.set(0,n,0),this.setOrbit(r,i,a),this.touched=0,this.rider.headWorld(this.pivot)}setDown(e,t,n,r,i,a,o=!1){let s=this.mode!==`walk`;s&&this.chase.forceThirdPerson(this.rider),this.spawn(e,t,n,r,i,a),this.run=this.turn=this.grade=this.lift=0,this.look=this.lookUp=this.lookTarget=this.idleT=0,this.refuseT=9,this.jumpsStale=!0,this.snapCam=!0,this.rider.reset();let c=this.boat;c&&(s||o)?c.reset():c?.setLoad(0,0,0)}jumpsStale=!1;snapCam=!1;orbitFromCam(){let e=this.chase.cam.position;this.rider.headWorld(this.pivot),this.pivot.y-=Mh;let t=e.x-this.pivot.x,n=e.y-this.pivot.y,r=e.z-this.pivot.z,i=Math.max(.5,Math.hypot(t,n,r));this.oYaw=Math.atan2(t,r),this.oPitch=zn(Math.asin(zn(n/i,-1,1)),Ah,jh),this.oDist=zn(i,1.4,7),this.dCur=this.oDist,this.touched=0}seatInBoat(){let e=this.boat;e&&(this.onGround(),this.shore.set(e.x,e.y,e.z),this.shoreYaw=e.yaw,this.mode=`boat`,this.endTransit(),uh.seatedLoad(e))}endTransit(){this.rider.groundOverride=null,this.rockT=1e9}transit(){return this.trans??=new uh(this.boat,(e,t,n)=>this.standable(e,t)?this.bay.groundAt(e,t,n)?.h??NaN:NaN,this.rider.gait)}get atBerth(){let e=this.boat;return Math.hypot(e.x-Kp.x,e.z-Kp.z)<6}onGround(){this.air=!1,this.vy=0,this.crouchT=-1,this.landT=1,this.landK=0,this.jumpBuf=0}startBoard(){let e=this.transit();this.atBerth?e.planBoard(this.x,this.y,this.z,this.yaw,this.phase):e.planBoardShore(this.x,this.y,this.z,this.yaw,this.phase),this.startTransit(`board`)}startTransit(e){this.mode=e,this.tau=0,this.rockT=1e9,this.onGround(),this.speed=0,this.rider.groundOverride=this.boatGround}transitAt(e,t,n,r=0,i=0,a=0){let o=this.transit(),s=e===`board`?`board`:`leaveBerth`;(this.mode!==e||o.kind!==s)&&(e===`board`?(this.x=r,this.z=i,this.yaw=a,this.y=this.gy=this.bay.groundAt(r,i)?.h??this.y,o.planBoard(r,this.y,i,a,0)):o.planLeaveBerth(0),this.startTransit(e)),this.tau=t,this.applyTransit(0,n)}applyTransit(e,t){let n=this.trans,r=this.boat,i=n.pose(this.tau);if(e>0){let t=this.tau-e,i=n.kind===`board`||n.kind===`leaveBerth`;this.mode===`board`&&t<n.tLand&&this.tau>=n.tLand&&r.onSlap(i?.25:.4),this.mode===`leave`&&t<n.tOff&&this.tau>=n.tOff&&r.onSlap(i?.18:.25)}let a=this.rider.walker;a.position.copy(i.pos),a.quaternion.copy(i.quat),this.x=i.pos.x,this.y=i.pos.y,this.z=i.pos.z,this.yaw=i.yaw,this.speed=i.speed,this.phase=i.phase,this.run=zn((i.speed-mh)/2.0999999999999996,0,1),this.turn=0,i.seat>0&&this.seatPose(),this.surface=i.onBoat?`wood`:this.bay.groundAt(this.x,this.z,this.y+.3)?.kind??this.surface;let o=this.foot;o.seat=i.seat,o.grip=i.seat>0?this.grip:void 0,o.wind=0,o.boating=!1,o.roll=i.onBoat?r.roll:0,o.speed=i.speed,o.phase=i.phase,o.run=this.run,o.turn=0,o.look=this.look=0,o.lookUp=this.lookUp=0,o.time=t,o.air=i.air,o.crouch=0,o.vy=0,o.jumpT=i.jumpT,o.jumpW=i.jumpW,o.reach=i.reach,o.reachW=i.reachW,o.reachSide=i.reachSide,o.stepP=i.stepP,o.stepW=i.stepW,o.stepYaw=i.stepYaw,o.stepDown=i.stepDown,o.busy=!0,A.uPush.value.set(this.x,this.z,.85,i.onBoat||i.air?0:1)}seatPose(){let e=this.boat;e.seatMatrix(this.seatM),this.seatM.decompose(this.seatP,this.seatQ,this.seatS),e.gripWorld(this.grip),this.grip.applyMatrix4(Rh.copy(this.seatM).invert())}tryLeave(){let e=this.boat;if(!e)return;let t=this.transit();if(this.atBerth){if(Math.hypot(e.u,e.v)>fh)return;(Math.hypot(e.x-Kp.x,e.z-Kp.z)>1||Math.abs(Ih(e.yaw-Kp.yaw))>.3)&&e.moor(),this.shore.set(Kp.stand.x,Kp.stand.y,Kp.stand.z),t.planLeaveBerth(this.phase)}else{let n=this.shoreStep();if(!n){this.refuseT=0;return}if(Math.hypot(e.u,e.v)>fh&&!e.aground)return;e.halt(),t.planLeaveShore(this.phase,n.side,this.shore,n.from)}this.startTransit(`leave`),this.orbitFromCam(),this.chase.forceThirdPerson(this.rider)}shoreStep(){let e=this.boat;e.root.updateMatrixWorld(!0);let t=e.root.matrixWorld.elements,n=1/0,r=0,i=0;for(let e=0;e<Fm.length;e++){let{z:a,from:o}=Fm[e],s=Vp(a).half,c=Rm[o];for(let l of[-1,1])for(let u=Im.min;u<=Im.max+1e-6;u+=.1){let d=l*(s+u);if(Math.hypot(d-l*c.x,a-c.z)>Im.hop)break;let f=t[0]*d+t[8]*a+t[12],p=t[2]*d+t[10]*a+t[14];if(!this.standable(f,p))continue;let m=this.bay.walkH(f,p,this.y);if(m<-2.8&&this.bay.overWater(f,p,ph)||this.circles(f,p).pen>0)continue;let h=Math.max(0,-3-m)+.1*(u-Im.min)+.03*e+.08*o;h<n&&(n=h,r=l,i=o,this.shore.set(f,m,p));break}}return r?{side:r,from:i}:null}refuseT=9;circles(e,t){let n=this._pen;n.pen=n.nx=n.nz=0;for(let r of this.bay.colliders){if(r.kind===`house`||r.kind===`plant`||r.top<this.y+.25)continue;let i=e-r.x,a=t-r.z,o=r.r+yh;if(Math.abs(i)>=o||Math.abs(a)>=o)continue;let s=i*i+a*a;if(s>=o*o)continue;let c=Math.sqrt(s);o-c>n.pen&&(n.pen=o-c,n.nx=c>1e-5?i/c:1,n.nz=c>1e-5?a/c:0)}return n}_pen={pen:0,nx:0,nz:0};obstruct(e,t,n){let r=this._p;for(let i=1;i<=14;i++){let a=i/14*n;r.copy(e).addScaledVector(t,a);let o=this.bay.roofAt(r.x,r.z,.3),s=o>0&&r.y<o||r.y<this.bay.camFloor(r.x,r.z)-.05;if(!s&&r.y<3.2){for(let e of this.bay.colliders)if((!e.kind||e.kind===`plant`)&&r.y<e.top&&e.r>=.35&&e.r<=1.2&&Math.hypot(r.x-e.x,r.z-e.z)<e.r*.7+.2){s=!0;break}}if(s)return Math.max(1,a-.35)}return n}_p=new O;camFloor(e,t){return this.bay.camFloor(e,t)}landFloor(e,t){return this.bay.landFloor(e,t)}standable(e,t){return!Number.isNaN(this.bay.walkH(e,t,this.y))&&this.bay.roofAt(e,t,yh)===0}passable(e,t){let n=this.bay.walkH(e,t,this.y);if(Number.isNaN(n)||this.bay.roofAt(e,t,yh)>0)return!1;if(this.air)return n<=this.y+.05&&(n<=this.takeoffY+.05||this.steepness(e,t,n)<=Th&&!this.bay.seaWall(e,t));let r=n-this.gy;if(!Number.isNaN(vh(e,t))&&!Number.isNaN(vh(this.x,this.z)))return r<=Eh;if(r>Eh||r>0&&(this.steepness(e,t,n)>Th||this.bay.seaWall(e,t)))return!1;let i=e-this.x,a=t-this.z,o=Math.hypot(i,a)||1,s=e+i/o*kh,c=t+a/o*kh,l=this.bay.walkH(s,c,n);return Number.isNaN(l)||l-this.gy<.05||this.steepness(s,c,l)<=Th&&!this.bay.seaWall(s,c)}steepness(e,t,n){let r=.15,i=this.bay.walkH(e+r,t,n),a=this.bay.walkH(e,t+r,n);return Number.isNaN(i)||Number.isNaN(a)?0:Math.hypot(i-n,a-n)/r}move(e,t){let n=this.x+e,r=this.z+t;for(let e=0;e<2;e++){let e=this.circles(n,r);if(e.pen<=0)break;n+=e.nx*e.pen,r+=e.nz*e.pen}if(this.passable(n,r)||!this.standable(this.x,this.z)){this.x=n,this.z=r;return}for(let n of Fh){let r=Math.cos(n),i=Math.sin(n),a=this.x+(e*r-t*i)*r,o=this.z+(e*i+t*r)*r;if(this.circles(a,o).pen<.002&&this.passable(a,o)){this.x=a,this.z=o;return}}this.speed*=.6}vertical(e){this.crouchT>=0&&(this.crouchT+=e,this.crouchT>=Sh&&(this.crouchT=-1,this.air=!0,this.vy=xh,this.airT=0,this.takeoffY=this.gy));let t=this.bay.groundAt(this.x,this.z,this.y);if(t){let e=vh(this.x,this.z);this.gy=Number.isNaN(e)||Math.abs(e-t.h)>.3?t.h:e,this.surface=t.kind}if(this.air){this.airT+=e,this.vy-=bh*e,this.y+=this.vy*e,(t&&this.vy<=0&&this.y<=t.h||this.airT>3)&&(this.landK=zn(-this.vy/5.5,.3,1),this.landT=0,this.air=!1,this.y=this.gy,this.vy=0);return}if(!t)return;this.landT+=e;let n=this.gy;if(n<this.y-wh){this.air=!0,this.vy=0,this.airT=0,this.takeoffY=this.y;return}this.y=Math.max(n-.04,Bn(this.y,n,14,e))}jumpInput(e,t){this.jumpsStale&&(this.jumpsStale=!1,this.jumpsSeen=t.jumps),t.jumps!==this.jumpsSeen&&(this.jumpsSeen=t.jumps,this.enabled&&(this.jumpBuf=.15)),this.jumpBuf=Math.max(0,this.jumpBuf-e),this.jumpBuf>0&&!this.air&&this.crouchT<0&&this.landT>.12&&(this.jumpBuf=0,this.crouchT=0)}update(e,t,n){switch(this.mode){case`walk`:this.jumpInput(e,t),this.locomotion(e,t);break;case`board`:case`leave`:{this.tau+=e,this.applyTransit(e,n);let t=this.trans;if(!t.out.done){this.idleLook(e);return}this.rockT=this.tau,this.rider.groundOverride=null,this.foot.busy=!1,this.foot.reachW=0,this.mode===`board`?(this.mode=`boat`,!this.lockAboard&&document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.chase.handoff(`chase`)):(this.mode=`walk`,t.landing(Hh),this.x=Hh.x,this.z=Hh.z,this.y=this.gy=Hh.y,this.onGround());break}}this.rockT<dh&&this.trans&&this.boat?(this.rockT+=e,this.trans.rock(this.rockT)):this.boat&&this.rockT<1e9&&(this.mode===`boat`?uh.seatedLoad(this.boat):this.boat.setLoad(0,0,0),this.rockT=1e9);let r=this.onFoot,i=this.mode===`boat`,a=0;if(i&&this.boat){this.seatPose();let t=this.rider.walker;if(t.position.copy(this.seatP),t.quaternion.copy(this.seatQ),a=1,this.x=t.position.x,this.z=t.position.z,this.y=t.position.y,this.speed=0,this.yaw=this.boat.yaw,this.idleLook(e),this.refuseT<1.5){this.refuseT+=e;let t=this.refuseT,n=Wh(t/.35)*(1-Wh((t-.75)/.5));this.look=.8*n+(t>.7&&t<1.3?.2*Math.sin((t-.7)/.6*Math.PI*4):0),this.lookUp=-.45*n}}else r&&(this.vertical(e),this.rider.walker.position.set(this.x,this.y,this.z),this.rider.walker.rotation.set(0,this.yaw,0),this.idleLook(e));let o=this.foot;o.seat=a,o.grip=a>0?this.grip:void 0,o.wind=i&&this.boat?Math.abs(this.boat.u):0,o.boating=i,o.roll=i&&this.boat?this.boat.roll:0,o.speed=this.speed,o.phase=this.phase,o.run=this.run,o.turn=this.turn,o.look=this.look,o.lookUp=this.lookUp,o.time=n,o.reachW=0,o.stepW=void 0,o.busy=!1;let s=r&&!i,c=this.crouchT>=0?Wh(this.crouchT/Sh):0,l=this.landK*Wh(this.landT/.05)*(1-Wh((this.landT-.05)/.21000000000000002));o.air=s&&this.air?1:0,o.crouch=s?Math.max(c*.8,l):0,o.vy=this.vy,[o.jumpT,o.jumpW]=s?Pd(this.crouchT,this.airT,this.air,this.landT,Ch):[0,0],A.uPush.value.set(this.x,this.z,.85,s&&!this.air?1:0)}steerToward(e,t,n){let r=Ih(e-this.yaw),i=r*(1-Math.exp(-n*t));return this.yaw=Ih(this.yaw+i),this.turn=Bn(this.turn,t>0?i/t:0,8,t),r}advancePhase(e){this.run=zn((this.speed-mh)/2.0999999999999996,0,1),this.phase+=this.speed*e/Md(this.run,this.speed)*Math.PI*2}footfall(){if(this.mode===`boat`)return;let e=this.speed>.35?.5+.55*this.run+.15*Math.min(1,this.speed/mh):.3;this.audio.footstep(this.surface,e)}locomotion(e,t){let n=t.fwd,r=t.str,i=Math.sin(this.oYaw),a=Math.cos(this.oYaw),o=-i*n+a*r,s=-a*n-i*r,c=t.run;this.autoWalk&&(o=this.autoWalk.dx,s=this.autoWalk.dz,c=this.autoWalk.run,n=1,r=0);let l=Math.hypot(o,s);if(this.air){l>.01&&this.steerToward(Math.atan2(-o/l,-s/l),e,1.5),this.speed>.001&&this.move(-Math.sin(this.yaw)*this.speed*e,-Math.cos(this.yaw)*this.speed*e);return}let u=0;if(l>.01){o/=l,s/=l,u=c?hh:mh;let t=Math.max(0,-3-this.gy);u=Math.min(u,mh+2.0999999999999996*(1-Wh((t-.1)/.2))),u*=1-.45*Wh((t-.08)/(Du-.08));let n=.45+.4*this.speed,r=this.x-Math.sin(this.yaw)*n,i=this.z-Math.cos(this.yaw)*n,a=(e,t)=>e<qi.x1+.05&&e>Ji-.05&&t<=qi.z0+.1&&t>=qi.z1-.05;(a(this.x,this.z)||a(r,i))&&(u=Math.min(u,c?_h:gh));let d=this.bay.walkH(this.x+o*.6,this.z+s*.6,this.y+.3),f=Number.isNaN(d)?0:Math.max(0,(d-this.gy)/.6);this.grade=Bn(this.grade,f,4,e),u=Math.min(u,mh+2.0999999999999996*(1-Wh((this.grade-Oh+.15)/.3))),u*=1-.62*Wh((this.grade-Dh)/1.0000000000000002);let p=this.steerToward(Math.atan2(-o,-s),e,u>mh?7:9);u*=zn(Math.cos(p)*1.2,.1,1)}else this.turn=Bn(this.turn,0,6,e);let d=u>this.speed?u>mh?3.2:3.6:6.5;if(this.speed=Math.max(0,this.speed+zn(u-this.speed,-d*e,d*e)),this.speed>.001&&this.move(-Math.sin(this.yaw)*this.speed*e,-Math.cos(this.yaw)*this.speed*e),this.advancePhase(e),this.touched=Math.max(0,this.touched-e),n>0&&this.touched<=0&&this.speed>.2){let t=this.yaw;this.oYaw=Ih(this.oYaw+Ih(t-this.oYaw)*(1-Math.exp(-.35*e*(this.speed/mh))))}}idleLook(e){if(this.mode===`walk`&&this.speed<.08&&this.lookAround?this.idleT+=e:(this.idleT=0,this.lookTarget=0),this.idleT>2.2&&(this.lookT-=e,this.lookT<=0)){let e=++this.glance,t=Uh(e),n=Uh(e+.5),r=Uh(e+.25);this.lookTarget=this.lookTarget!==0&&t<.55?0:(t<.5?-1:1)*(.35+n*.35),this.lookT=1.6+r*2.6}this.look=Bn(this.look,this.lookTarget,2.4,e),this.lookUp=Bn(this.lookUp,this.lookTarget===0?0:-.08+.05*Math.sin(this.idleT*.7),1.5,e)}lookBy(e,t){this.onFoot?this.orbitBy(e,t):this.chase.lookBy(e,t)}orbitBy(e,t){this.oYaw=Ih(this.oYaw-e*.0055),this.oPitch=zn(this.oPitch+t*.004,Ah,jh),this.touched=3}setOrbit(e,t,n){this.oYaw=Ih(this.yaw+e),this.oPitch=zn(t,Ah,jh),this.oDist=zn(n,1.4,7),this.dCur=this.oDist,this.touched=1e9}drive(e,t,n,r,i,a,o=0){this.mode=`walk`,this.endTransit(),this.onGround(),this.x=e,this.z=t,this.yaw=n,this.speed=r,this.phase=i,this.run=o,this.turn=0;let s=this.bay.groundAt(e,t,this.y);if(s){let n=vh(e,t);this.y=this.gy=Number.isNaN(n)||Math.abs(n-s.h)>.3?s.h:n,this.surface=s.kind}this.rider.walker.position.set(e,this.y,t),this.rider.walker.rotation.set(0,n,0);let c=this.foot;c.seat=0,c.grip=void 0,c.wind=0,c.boating=!1,c.roll=0,c.speed=r,c.phase=i,c.run=o,c.turn=0,c.look=0,c.lookUp=0,c.time=a,c.air=c.crouch=c.vy=c.jumpW=c.reachW=0,c.stepW=void 0,c.busy=!1,A.uPush.value.set(e,t,.85,1)}standAt(e,t,n=this.yaw){this.mode===`walk`&&(this.onGround(),this.x=e,this.z=t,this.yaw=n,this.y=this.gy=this.bay.groundAt(e,t)?.h??this.y,this.speed=0)}teleport(e,t,n=cr(t)){this.onGround(),this.x=M(t)+e,this.z=t,this.yaw=n,this.y=this.gy=this.bay.groundAt(this.x,t)?.h??0,this.speed=0,this.rider.headWorld(this.pivot)}slopeFloor(e,t){let n=this.bay;return Math.max(n.camFloor(e,t),n.camFloor(e+1,t),n.camFloor(e-1,t),n.camFloor(e,t+1),n.camFloor(e,t-1))+Nh}lift=0;updateCamera(e,t){this.snapCam&&(this.snapCam=!1,e=30);let n=this.rider.headWorld(zh);n.y-=Mh,this.pivot.x=Bn(this.pivot.x,n.x,9,e),this.pivot.z=Bn(this.pivot.z,n.z,9,e),this.pivot.y=Bn(this.pivot.y,n.y,5,e);let r=Math.sin(this.oYaw),i=Math.cos(this.oYaw),a=this.oPitch;for(let e=0;e<4;e++){let e=Math.cos(a),t=this.oDist*e,n=this.slopeFloor(this.pivot.x+r*t,this.pivot.z+i*t)-this.pivot.y;if(this.oDist*Math.sin(a)>=n-.01)break;a=Math.min(Ph,Math.asin(zn(n/this.oDist,-1,1))+.02)}let o=a-this.oPitch;this.lift=o>this.lift?Bn(this.lift,o,10,e):Bn(this.lift,o,1.6,e);let s=Math.min(Ph,this.oPitch+this.lift),c=Math.cos(s),l=Bh.set(r*c,Math.sin(s),i*c),u=this.obstruct(this.pivot,l,this.oDist);this.dCur=u<this.dCur?u:Bn(this.dCur,u,2.5,e),t.position.copy(this.pivot).addScaledVector(l,this.dCur);let d=t.position.x,f=t.position.z,p=this.bay;t.position.y=Math.max(t.position.y,p.camFloor(d,f),p.camFloor(d+.6,f),p.camFloor(d-.6,f),p.camFloor(d,f+.6),p.camFloor(d,f-.6)),t.fov=Yf(45,t.aspect),t.near=.1,t.updateProjectionMatrix(),t.lookAt(this.pivot.x,this.pivot.y+.05,this.pivot.z),t.updateMatrixWorld()}},Rh=new we,zh=new O,Bh=new O,Vh=[[.1,0],[-.1,0],[0,.1],[0,-.1]],Hh=new O,Uh=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};new E,new O(0,1,0);var Wh=e=>{let t=zn(e,0,1);return t*t*(3-2*t)},Gh=(e,t)=>`rgba(${e[0]}, ${e[1]}, ${e[2]}, ${t.toFixed(3)})`,Kh={morning:{sky:[`#2b98ad`,`#5bb5c6`,`#b6d8d6`,`#f3dfc9`],sea:[`#9ccac8`,`#4f9db0`,`#2f7c9c`,`#24688a`],glow:[.84,.86,[255,222,186],.5,.5],headland:`#7fa5b0`,island:`#6c94a4`,haze:[243,223,201],ink:[10,60,90],cloudBody:[186,198,214],cloudLit:[255,242,226],cloudBase:[160,172,196],cloudA:1,glint:[255,240,220],line:[251,246,234],stars:0,moon:!1,lamp:!1},noon:{sky:[`#168fb0`,`#36a9c6`,`#9fd6dc`,`#dcefe6`],sea:[`#7cbcc6`,`#3f97ad`,`#25789a`,`#1d6588`],glow:[.78,.55,[255,244,214],.45,.45],headland:`#6f9fb0`,island:`#5d8ea2`,haze:[226,240,232],ink:[10,60,90],cloudBody:[176,194,214],cloudLit:[255,252,244],cloudBase:[150,170,196],cloudA:1,glint:[255,250,230],line:[251,246,234],stars:0,moon:!1,lamp:!1},golden:{sky:[`#3f7a8e`,`#b3a684`,`#ebc78c`,`#f6d49a`],sea:[`#e2c18c`,`#8f9a86`,`#3a6a80`,`#28506a`],glow:[.8,.9,[255,204,128],.6,.55],headland:`#7d8a8a`,island:`#6a7a7e`,haze:[246,214,160],ink:[60,50,40],cloudBody:[184,160,140],cloudLit:[255,228,172],cloudBase:[150,124,110],cloudA:1,glint:[255,222,150],line:[255,240,214],stars:0,moon:!1,lamp:!1},sunset:{sky:[`#2c5078`,`#9c7f9c`,`#e9a58c`,`#ffb878`],sea:[`#e8a07a`,`#8a7896`,`#3a4c78`,`#25335a`],glow:[.8,.97,[255,150,90],.65,.6],headland:`#5c5470`,island:`#4f4866`,haze:[255,180,130],ink:[40,30,60],cloudBody:[104,82,106],cloudLit:[255,172,112],cloudBase:[84,64,92],cloudA:.95,glint:[255,190,120],line:[255,226,200],stars:0,moon:!1,lamp:!0},dusk:{sky:[`#141a46`,`#34467a`,`#8a6e88`,`#dd8e6c`],sea:[`#8a7a9a`,`#4e5a92`,`#2c3466`,`#1a2048`],glow:[.8,.98,[221,142,108],.35,.6],headland:`#2f3458`,island:`#282c50`,haze:[200,130,120],ink:[8,10,30],cloudBody:[52,52,86],cloudLit:[120,100,136],cloudBase:[40,40,72],cloudA:.9,glint:[255,170,130],line:[236,226,236],stars:.45,moon:!1,lamp:!0},night:{sky:[`#071131`,`#122452`,`#22386a`,`#33497e`],sea:[`#2c4470`,`#1a3058`,`#10224a`,`#0a1838`],glow:[.76,.3,[214,222,236],.22,.32],headland:`#101a38`,island:`#0d1634`,haze:[60,80,130],ink:[2,6,20],cloudBody:[24,30,56],cloudLit:[64,74,108],cloudBase:[18,22,46],cloudA:.85,glint:[220,228,244],line:[214,222,240],stars:1,moon:!0,lamp:!0}};function qh(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Jh=.63,Yh=.8;function Xh(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function Zh(e,t,n){let[r,i]=Xh(e,t),a=t*Jh,o=i.createLinearGradient(0,0,0,a);[0,.45,.82,1].forEach((e,t)=>o.addColorStop(e,n.sky[t])),i.fillStyle=o,i.fillRect(0,0,e,a+1);let s=qh(77);if(n.stars>0)for(let r=0;r<220;r++){let r=s()*e,o=s()*a*.85,c=s();o>a*(.25+.55*n.stars)||(i.fillStyle=`rgba(240, 242, 255, ${((.3+.6*c)*n.stars).toFixed(3)})`,i.beginPath(),i.arc(r,o,Math.max(.6,t*(.0012+.0016*c)),0,Math.PI*2),i.fill())}let[c,l,u,d,f]=n.glow,p=i.createRadialGradient(e*c,a*l,0,e*c,a*l,e*f);if(p.addColorStop(0,Gh(u,d)),p.addColorStop(1,Gh(u,0)),i.fillStyle=p,i.fillRect(0,0,e,a),n.moon){let n=t*.022;i.fillStyle=`#eef0ea`,i.beginPath(),i.arc(e*c,a*l,n,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(170, 172, 168, 0.35)`,i.beginPath(),i.arc(e*c-n*.3,a*l-n*.15,n*.35,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(e*c+n*.25,a*l+n*.3,n*.25,0,Math.PI*2),i.fill()}let m=i.createLinearGradient(0,a,0,t);[0,.18,.6,1].forEach((e,t)=>m.addColorStop(e,n.sea[t])),i.fillStyle=m,i.fillRect(0,a,e,t-a);for(let r=0;r<260;r++){let r=s()*t,o=s()*e,c=r>a,l=(c?.05+s()*.16:.08+s()*.22)*e,u=(c?.002+s()*.004:.004+s()*.01)*t,d=s()<.55,f=(c?.05+s()*.06:.03+s()*.04)*(n.stars>0?.35:1);i.fillStyle=d?`rgba(255, 255, 250, ${f.toFixed(3)})`:Gh(n.ink,.03+s()*.05),i.beginPath(),i.ellipse(o,r,l/2,u,(s()-.5)*.04,0,Math.PI*2),i.fill()}i.fillStyle=n.headland,i.beginPath(),i.moveTo(0,a);for(let n=0;n<=e*.34;n+=e/160){let r=n/(e*.34);i.lineTo(n,a-t*(.07*(1-r*r)+.012*Math.sin(r*17)*(1-r)))}i.lineTo(e*.36,a),i.fill(),i.fillStyle=n.island;let h=e*.66,g=e*.11;i.beginPath(),i.moveTo(h-g/2,a),i.quadraticCurveTo(h-g*.2,a-t*.045,h,a-t*.05),i.quadraticCurveTo(h+g*.25,a-t*.042,h+g/2,a),i.fill();let _=Math.max(2,e*.004),v=t*.05;if(i.fillStyle=`#f4f0e6`,i.fillRect(h-_/2,a-t*.048-v,_,v),i.fillStyle=`#c8473a`,i.fillRect(h-_/2,a-t*.048-v*.55,_,v*.16),i.fillRect(h-_*.7,a-t*.048-v-_*.8,_*1.4,_*.9),n.lamp){let e=a-t*.048-v-_*.35,n=i.createRadialGradient(h,e,0,h,e,t*.03);n.addColorStop(0,`rgba(255, 236, 190, 0.95)`),n.addColorStop(.25,`rgba(255, 214, 150, 0.4)`),n.addColorStop(1,`rgba(255, 214, 150, 0)`),i.fillStyle=n,i.fillRect(h-t*.03,e-t*.03,t*.06,t*.06)}let y=i.createLinearGradient(0,a-t*.02,0,a+t*.03);y.addColorStop(0,Gh(n.haze,0)),y.addColorStop(.5,Gh(n.haze,.35)),y.addColorStop(1,Gh(n.haze,0)),i.fillStyle=y,i.fillRect(0,a-t*.02,e,t*.05);let b=i.getImageData(0,0,e,t),x=b.data;for(let e=0;e<x.length;e+=4){let t=(s()-.5)*7;x[e]+=t,x[e+1]+=t,x[e+2]+=t}return i.putImageData(b,0,0),r}function Qh(e,t,n,r){let[i,a]=Xh(e,t),o=qh(n),s=[];for(let n=0;n<26;n++){let n=o(),r=e*(.12+.76*n),i=t*.78,a=t*(.12+.24*Math.sin(Math.PI*n)*(.6+.4*o()));s.push([r+(o()-.5)*e*.05,i-a*(.4+.9*o())*Math.sin(Math.PI*n),a])}s.sort((e,t)=>t[1]-e[1]);for(let[e,t,n]of s){let i=a.createRadialGradient(e,t+n*.2,n*.2,e,t,n),o=r.cloudBody;i.addColorStop(0,Gh([Math.min(255,o[0]+20),Math.min(255,o[1]+16),Math.min(255,o[2]+10)],1)),i.addColorStop(.85,Gh(o,1)),i.addColorStop(1,Gh(o,0)),a.fillStyle=i,a.beginPath(),a.arc(e,t,n,0,Math.PI*2),a.fill()}for(let[e,t,n]of s){let i=a.createRadialGradient(e+n*.25,t-n*.35,n*.05,e+n*.15,t-n*.2,n*.85);i.addColorStop(0,Gh(r.cloudLit,1)),i.addColorStop(.7,Gh(r.cloudLit,.9)),i.addColorStop(1,Gh(r.cloudLit,0)),a.fillStyle=i,a.beginPath(),a.arc(e+n*.12,t-n*.16,n*.86,0,Math.PI*2),a.fill()}a.globalCompositeOperation=`destination-out`,a.fillStyle=`rgba(0,0,0,1)`,a.fillRect(0,t*.84,e,t*.16),a.globalCompositeOperation=`source-over`;let c=a.createLinearGradient(0,t*.62,0,t*.84);return c.addColorStop(0,Gh(r.cloudBase,0)),c.addColorStop(1,Gh(r.cloudBase,.5)),a.globalCompositeOperation=`source-atop`,a.fillStyle=c,a.fillRect(0,t*.62,e,t*.22),a.globalCompositeOperation=`source-over`,i}var $h=class{canvas=document.createElement(`canvas`);g;backdrop=null;clouds=[];w=0;h=0;shown=0;lastP=0;lastPT=performance.now();raf=0;t0=performance.now();done=!1;stopped=!1;still=matchMedia(`(prefers-reduced-motion: reduce)`).matches;progress=0;pal;constructor(e,t=`golden`){this.pal=Kh[t],this.g=this.canvas.getContext(`2d`),this.canvas.className=`intro`;let n=document.createElement(`style`);n.textContent=`
      #loader canvas.intro { position: absolute; inset: 0; width: 100%; height: 100%; transition: opacity 1.6s ease; }
      #loader:not(.ready) .bar { opacity: 0; }
      #loader.ready canvas.intro { opacity: 0; }
      #loader .bar { position: relative; z-index: 1; }`,document.head.appendChild(n),e.prepend(this.canvas),this.resize(),addEventListener(`resize`,this.onResize),this.draw(performance.now()),this.raf=requestAnimationFrame(this.frame)}onResize=()=>this.resize();resize(){let e=Math.min(1,Math.max(.5,900/Math.max(innerHeight,1))),t=Math.max(320,Math.round(innerWidth*e)),n=Math.max(180,Math.round(innerHeight*e));(t!==this.w||n!==this.h)&&(this.w=this.canvas.width=t,this.h=this.canvas.height=n,this.backdrop=Zh(t,n,this.pal),this.clouds=[Qh(Math.round(t*.42),Math.round(n*.3),11,this.pal),Qh(Math.round(t*.2),Math.round(n*.15),23,this.pal)])}frame=e=>{this.stopped||(this.draw(e),this.raf=requestAnimationFrame(this.frame))};draw(e){let{g:t,w:n,h:r}=this;if(!this.backdrop)return;let i=this.still?0:(e-this.t0)/1e3;t.drawImage(this.backdrop,0,0);let[a,o]=this.clouds,s=this.pal,c=(n*.08+i*n*.006)%(n+a.width)-a.width*.2;t.globalAlpha=s.cloudA,t.drawImage(a,c,r*.12);let l=(n*.62+i*n*.009)%(n+o.width)-o.width*.3;t.globalAlpha=.92*s.cloudA,t.drawImage(o,l,r*.3),t.globalAlpha=1;let u=r*Jh;for(let e=0;e<14;e++){let a=Math.sin(i*(1.3+e%5*.37)+e*2.1)*.5+.5;if(a<.55)continue;let o=n*(s.glow[0]-.06+.12*Math.sin(e*12.9)),c=u+r*(.01+.06*(e*.618%1));t.fillStyle=Gh(s.glint,(a-.55)*1.6*(s.moon?.7:1)),t.fillRect(o,c,n*(.006+.01*(e*.37%1)),Math.max(1,r*.002))}this.progress!==this.lastP&&(this.lastP=this.progress,this.lastPT=e);let d=(Math.min(.97,this.progress+.2)-this.progress)*(1-Math.exp(-(e-this.lastPT)/3e4)),f=this.done?1:Math.max(this.shown,this.progress+d);this.shown+=(f-this.shown)*.08,f-this.shown<.002&&(this.shown=f);let p=r*Yh,m=n*this.shown,h=Math.max(1.2,r*.0024),g=this.done?.65+.25*Math.sin(i*2.2):.85;t.lineWidth=h,t.lineCap=`round`,t.strokeStyle=Gh(s.line,g),t.beginPath();let _=e=>p+r*(.009*Math.sin(e/n*9-i*.9)+.005*Math.sin(e/n*23+i*1.4)+.003*Math.sin(e/n*47-i*2.1));t.moveTo(0,_(0));for(let e=0;e<=m;e+=Math.max(2,n/240))t.lineTo(e,_(e));m>1&&t.lineTo(m,_(m)),t.stroke(),!this.done&&m>1&&(t.fillStyle=Gh(s.line,.95),t.beginPath(),t.arc(m,_(m),h*1.6,0,Math.PI*2),t.fill())}ready(){this.done=!0}stop(){this.stopped=!0,cancelAnimationFrame(this.raf),removeEventListener(`resize`,this.onResize)}},eg=(e,t,n,r,i)=>({x:e,z:t,yaw:Math.atan2(e-n,t-r),orbit:i}),tg=[{x:qp.x,z:qp.z,yaw:qp.yaw,orbit:qp.orbit,home:!0},eg(-162,-19,30,-175,[.45,0,3.6]),eg(-200.8,-25.8,40,-180,[0,.08,4]),{x:72.6,z:-181,yaw:Math.PI/2,orbit:[0,.25,4.2]},eg(223.8,-130,V.x,V.z,[0,.1,4.5]),eg(34,-36,V.x,V.z,[0,.06,4]),eg(-17,272,V.x,V.z,[0,.06,4]),eg(-80,-284,V.x,V.z,[0,.06,4]),eg(-10,195,V.x,V.z,[0,.06,4]),{x:4,z:-193,yaw:Math.PI/2,orbit:[0,.12,4.5]}],ng=.2,rg=.35,ig=/^(?:Digit|Numpad)(\d)$/,ag=e=>e*e*(3-2*e);function og(e){let{sky:t,sea:n}=Kh[e],r=e=>`${e.toFixed(1)}%`;return`linear-gradient(to bottom, ${t[0]} 0%, ${t[1]} ${r(28.35)}, ${t[2]} ${r(51.66)}, ${t[3]} ${r(63)}, ${n[0]} ${r(63)}, ${n[1]} ${r(74.1)}, ${n[2]} ${r(87.05)}, ${n[3]} 100%)`}var sg=class{explore;tod;veil=document.createElement(`div`);to=null;phase=0;k=0;last=0;constructor(e,t,n){this.explore=e,this.tod=t,this.veil.style.cssText=`position: fixed; inset: 0; pointer-events: none; opacity: 0; display: none`,n.after(this.veil),addEventListener(`keydown`,e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||this.phase||!this.explore.enabled)return;let t=ig.exec(e.code);t&&this.go(tg[Number(t[1])])})}go(e){this.to=e,this.phase=1,this.k=0,this.veil.style.background=og(this.tod.preset),this.veil.style.opacity=`0`,this.veil.style.display=`block`,this.last=performance.now(),requestAnimationFrame(this.tick)}tick=e=>{let t=Math.min(.1,Math.max(0,(e-this.last)/1e3));if(this.last=e,this.phase===1){if(this.k=Math.min(1,this.k+t/ng),this.veil.style.opacity=ag(this.k).toFixed(3),this.k>=1){let e=this.to;this.explore.setDown(e.x,e.z,e.yaw,e.orbit[0],e.orbit[1],e.orbit[2],e.home),this.phase=2,this.k=0}}else if(this.k=Math.min(1,this.k+t/rg),this.veil.style.opacity=(1-ag(this.k)).toFixed(3),this.k>=1){this.veil.style.display=`none`,this.phase=0,this.to=null;return}requestAnimationFrame(this.tick)}},cg=.88,lg=class{up=!1;down=!1;left=!1;right=!1;shift=!1;jumps=0;stick={x:0,y:0,on:!1};get fwd(){return this.stick.on?this.stick.y:+!!this.up-!!this.down}get str(){return this.stick.on?this.stick.x:+!!this.right-!!this.left}get run(){return this.shift||this.stick.on&&Math.hypot(this.stick.x,this.stick.y)>=.88}constructor(e,t=()=>{}){let n=(e,t)=>{switch(e){case`KeyW`:case`ArrowUp`:return this.up=t,!0;case`KeyS`:case`ArrowDown`:return this.down=t,!0;case`KeyA`:case`ArrowLeft`:return this.left=t,!0;case`KeyD`:case`ArrowRight`:return this.right=t,!0;case`ShiftLeft`:case`ShiftRight`:return this.shift=t,!1}return!1};addEventListener(`keydown`,r=>{e(),r.code===`KeyV`&&!r.repeat&&t(),r.code===`Space`&&(r.preventDefault(),r.repeat||this.jumps++),n(r.code,!0)&&r.preventDefault()}),addEventListener(`keyup`,e=>{n(e.code,!1)}),addEventListener(`pointerdown`,e),addEventListener(`blur`,()=>{this.up=this.down=this.left=this.right=this.shift=!1,this.stick.x=this.stick.y=0,this.stick.on=!1})}},ug=Math.PI*2;function dg(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Y=(e,t,n)=>t+(n-t)*e(),fg=(e,t)=>-Math.log(1-e()*.999999)*t,pg=(e,t,n)=>e<t?t:e>n?n:e,mg=(e,t,n)=>e+(t-e)*n,hg=e=>{let t=pg(e,0,1);return t*t*(3-2*t)},gg=(e,t,n)=>hg((n-e)/(t-e)),_g=4096,vg=new Float32Array(4097);for(let e=0;e<=_g;e++)vg[e]=Math.sin(ug*e/_g);function yg(e){let t=(e-Math.floor(e))*_g,n=t|0;return vg[n]+(vg[n+1]-vg[n])*(t-n)}function bg(e,t){let n=Math.imul((e|0)^Math.imul(t|0,2654435761),668265261);return n^=n>>>15,n=Math.imul(n,2246822507),n^=n>>>13,(n>>>0)/4294967296}function xg(e,t=0){let n=Math.floor(e),r=e-n;return mg(bg(n,t),bg(n+1,t),r*r*(3-2*r))}var X=class{b0=1;b1=0;b2=0;a1=0;a2=0;z1=0;z2=0;constructor(e,t,n,r=.707){let i=ug*Math.min(n,t*.49)/t,a=Math.cos(i),o=Math.sin(i)/(2*r),s=1+o,c,l,u;e===`lp`?(c=(1-a)/2,l=1-a,u=c):e===`hp`?(c=(1+a)/2,l=-(1+a),u=c):(c=o,l=0,u=-o),this.b0=c/s,this.b1=l/s,this.b2=u/s,this.a1=-2*a/s,this.a2=(1-o)/s}run(e){let t=this.b0*e+this.z1;return this.z1=this.b1*e-this.a1*t+this.z2,this.z2=this.b2*e-this.a2*t,t}};function Sg(e,t,n=!1){if(n)for(let n=Math.max(0,e.length-6e3);n<e.length;n++)t.run(e[n]);for(let n=0;n<e.length;n++)e[n]=t.run(e[n]);return e}function Cg(e,t){let n=new Float32Array(e);for(let r=0;r<e;r++)n[r]=t()*2-1;return n}function wg(e,t){let n=new Float32Array(e),r=0,i=0,a=0,o=0,s=0,c=0,l=0;for(let u=0;u<e;u++){let e=t()*2-1;r=.99886*r+e*.0555179,i=.99332*i+e*.0750759,a=.969*a+e*.153852,o=.8665*o+e*.3104856,s=.55*s+e*.5329522,c=-.7616*c-e*.016898,n[u]=r+i+a+o+s+c+l+e*.5362,l=e*.115926}return n}function Tg(e,t){let n=new Float32Array(e),r=0;for(let i=0;i<e;i++)r=(r+.02*(t()*2-1))/1.02,n[i]=r;return Sg(n,new X(`hp`,48e3,12,.7))}function Eg(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return Math.sqrt(t/Math.max(1,e.length))}function Dg(e,t){for(let n=0;n<e.length;n++)e[n]*=t;return e}function Og(e,t){let n=Eg(e);return n>0?Dg(e,t/n):e}function kg(e,t=.9){let n=0;for(let t of e)for(let e=0;e<t.length;e++)n=Math.max(n,Math.abs(t[e]));if(n>0)for(let r of e)Dg(r,t/n);return e}function Ag(e,t){let n=e.length-t,r=e.slice(0,n);for(let i=0;i<t;i++){let a=i/t*(Math.PI/2);r[i]=e[i]*Math.sin(a)+e[n+i]*Math.cos(a)}return r}function jg(e,t){let n=e.length-1;for(;n>0&&Math.abs(e[n])<1e-4;)n--;let r=e.slice(0,Math.min(e.length,n+Math.floor(t*.02))),i=Math.min(64,r.length);for(let e=0;e<i;e++)r[r.length-1-e]*=e/i;return r}function Mg(e,t,n,r,i,a,o=[1]){let s=Math.round(n*t),c=Math.max(1,Math.round(r*t)),l=t*.45,u=0;for(let n=0;n<c;n++){let r=s+n;if(r>=e.length)break;let d=n/c,f=i(d);u+=f/t,u>=1&&(u-=Math.floor(u));let p=0;for(let e=0;e<o.length&&!(f*(e+1)>l);e++)p+=o[e]*yg(u*(e+1));e[r]+=a(d)*p}}function Ng(e,t,n,r,i,a,o=0,s=8e-4){if(r>=t*.47)return;let c=Math.round(n*t),l=Math.min(e.length-c,Math.ceil(a*7*t)),u=Math.exp(-1/(a*t)),d=Math.max(1,s*t),f=i,p=r/t,m=o;for(let t=0;t<l;t++)e[c+t]+=f*(t<d?t/d:1)*yg(m),m+=p,f*=u}function Pg(e,t,n=3.2,r=2.4){let i=Math.floor(e*n),a=Math.floor(.014*e),o=[];for(let n=0;n<2;n++){let n=new Float32Array(i);for(let r=0;r<9;r++){let r=Y(t,.004,.11),o=a+Math.floor(r*e);o<i&&(n[o]+=Y(t,.05,.22)*Math.exp(-r*14)*(t()<.5?-1:1))}let s=0;for(let o=a;o<i;o+=64){let c=(o-a)/e,l=Math.exp(-6.9*c/r)*(1-Math.exp(-c/.045)),u=1-Math.exp(-ug*(6500*Math.exp(-c*1.3)+700)/e),d=Math.min(i,o+64);for(let e=o;e<d;e++)s+=u*((t()*2-1)*l-s),n[e]+=s}let c=Math.floor(e*.2);for(let e=0;e<c;e++)n[i-1-e]*=e/c;let l=0;for(let e=0;e<i;e++)l+=n[e]*n[e];Dg(n,1/Math.sqrt(l)),o.push(n)}return o}var Fg=32e3,Ig=class{ctx;rng;white;pink;pinkSt;brown;nodes=0;timings={};banks=new Map;jobs=[];constructor(e,t){this.ctx=e;let n=performance.now();this.rng=dg(t);let r=e.sampleRate,i=this.rng,a=Math.floor(r*.1),o=e=>Og(Ag(e,a),.25);this.white=this.buffer([o(Cg(r*3+a,i))],r),this.pink=this.buffer([o(wg(r*4+a,i))],r),this.pinkSt=this.buffer([o(wg(r*6+a,i)),o(wg(r*6+a,i))],r),this.brown=this.buffer([o(Tg(r*5+a,i))],r),this.timings.noise=performance.now()-n}buffer(e,t){let n=this.ctx.createBuffer(e.length,e[0].length,t);return e.forEach((e,t)=>n.copyToChannel(e,t)),n}bank(e,t,n,r,i=!1){for(let a=0;a<t;a++){let t=()=>{let t=performance.now(),i=this.banks.get(e)??[];i.push(this.buffer(r(this.rng,n),n)),this.banks.set(e,i),this.timings[e]=(this.timings[e]??0)+performance.now()-t};i?t():this.jobs.push(t)}}defer(e,t){this.jobs.push(()=>{let n=performance.now();t(),this.timings[e]=(this.timings[e]??0)+performance.now()-n})}loopBank(e,t,n,r){let i=[];for(let a=0;a<t;a++)this.jobs.push(()=>{let a=performance.now();i.push(r(this.rng,n)[0]),i.length===t&&this.banks.set(e,[this.buffer(i,n)]),this.timings[e]=(this.timings[e]??0)+performance.now()-a})}pump(e){let t=performance.now();for(;this.jobs.length&&(this.jobs.shift()(),!(performance.now()-t>e)););return this.jobs.length===0}get pending(){return this.jobs.length}has(e){return(this.banks.get(e)?.length??0)>0}get(e){return this.banks.get(e)??[]}pick(e){let t=this.banks.get(e);return t&&t.length?t[Math.floor(this.rng()*t.length)%t.length]:null}loop(e,t=1){let n=this.ctx.createBufferSource();return n.buffer=e,n.loop=!0,n.playbackRate.value=t,n.start(this.ctx.currentTime,this.rng()*e.duration),n}fire(e,t,n,r=1){let i=this.ctx.createBufferSource();i.buffer=e,r!==1&&(i.playbackRate.value=r),i.connect(n),i.onended=()=>i.disconnect(),i.start(t),this.nodes++}play(e,t,n){let r=this.ctx,i=r.createBufferSource();i.buffer=e;let a=Math.max(.25,n.rate??1);i.playbackRate.value=a;let o=r.createGain();o.gain.value=n.gain??1;let s=r.createStereoPanner(),c=Lg(n.pan??0);s.pan.setValueAtTime(c,t),n.panTo!==void 0&&s.pan.linearRampToValueAtTime(Lg(n.panTo),t+e.duration/a),i.connect(o).connect(s).connect(n.dest);let l=null;n.wet&&n.wetDest&&(l=r.createGain(),l.gain.value=n.wet,s.connect(l).connect(n.wetDest)),i.onended=()=>{i.disconnect(),o.disconnect(),s.disconnect(),l?.disconnect()},i.start(t),this.nodes+=l?4:3}},Lg=e=>e<-1?-1:e>1?1:Number.isFinite(e)?e:0;function Rg(e,t,n,r){Number.isFinite(t)&&e.setTargetAtTime(t,n,r)}var zg=class{g;dest;on=!0;quietSince=-1;constructor(e,t){this.g=e,this.dest=t,e.gain.value=0,e.connect(t)}set(e,t,n){Number.isFinite(e)&&(e>1e-5?(this.on||=(this.g.gain.cancelScheduledValues(t),this.g.gain.setValueAtTime(0,t),this.g.connect(this.dest),!0),this.quietSince=-1,this.g.gain.setTargetAtTime(e,t,n)):this.on&&(this.g.gain.setTargetAtTime(0,t,n),this.quietSince<0?this.quietSince=t:t-this.quietSince>n*8+.25&&(this.g.disconnect(),this.on=!1)))}},Bg=new WeakMap;function Vg(e,t,n,r){if(!Number.isFinite(t))return;let i=Bg.get(e),a=i===void 0?t:i+(t-i)*(1-Math.exp(-1/30/r));Bg.set(e,a),(i===void 0||Math.abs(a-i)>Math.abs(i)*.002)&&e.setValueAtTime(a,n)}var Hg=class{kit;out;wet;ctx;constructor(e){this.kit=e,this.ctx=e.ctx,this.out=e.ctx.createGain(),this.wet=e.ctx.createGain()}filter(e,t,n=.707){let r=this.ctx.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r}gain(e=0){let t=this.ctx.createGain();return t.gain.value=e,t}osc(e,t=`sine`){let n=this.ctx.createOscillator();return n.type=t,n.frequency.value=e,n.start(),n}},Ug=.05,Wg=.11,Gg=.025,Kg=class extends Hg{gL;gR;lpL;lpR;airy;airyBP;constructor(e){super(e);let t=e.loop(e.pinkSt),n=this.ctx.createChannelSplitter(2),r=this.ctx.createChannelMerger(2);t.connect(this.filter(`highpass`,90,.6)).connect(n),this.lpL=this.filter(`lowpass`,500,.5),this.lpR=this.filter(`lowpass`,520,.5),this.gL=this.gain(),this.gR=this.gain(),n.connect(this.lpL,0).connect(this.gL).connect(r,0,0),n.connect(this.lpR,1).connect(this.gR).connect(r,0,1),r.connect(this.out),this.airy=this.gain(),this.airyBP=this.filter(`bandpass`,1400,.6),e.loop(e.pinkSt,.93).connect(this.airyBP).connect(this.filter(`lowpass`,2600,.6)).connect(this.airy).connect(this.out),this.wet.gain.value=.06,this.airy.connect(this.wet)}events(){}params(e,t,n){let r=pg(t.move/10,0,1.5),i=1-.35*t.night,a=.25+.75*n.gust,o=r*r,s=pg(t.steer*.3+(xg(e/13,5)-.5)*.5,-.5,.5),c=(Ug*a*i+Wg*o)*(1+.25*t.sea);Rg(this.gL.gain,c*(1-s*.5),e,.25),Rg(this.gR.gain,c*(1+s*.5),e,.25),Vg(this.lpL.frequency,380+260*a+650*Math.min(1,r)+120*(xg(e/3.1,7)-.5),e,.3),Vg(this.lpR.frequency,400+260*a+650*Math.min(1,r)+120*(xg(e/2.7,8)-.5),e,.3),Rg(this.airy.gain,Gg*n.gust**1.6*i*(1+.6*Math.min(1,r)),e,.5),Vg(this.airyBP.frequency,1200+500*n.gust+300*Math.min(1,r),e,.4)}},qg=(e,t,n=.9)=>kg([jg(e,t)],n);function Jg(e,t,n){let r=Math.min(e.length,Math.max(1,Math.floor(n*t)));for(let t=0;t<r;t++)e[t]*=.5-.5*Math.cos(Math.PI*t/r);return e}var Yg=e=>(t,n)=>{let r=Math.floor(n*.2),i=Math.floor(n*e)+r,a=new Float32Array(i),o=Math.floor(e*260);for(let e=0;e<o;e++){let e=t()*(i/n-.02),r=Y(t,900,3200),o=Y(t,.002,.006),s=t()**2*.5,c=Math.floor(e*n),l=Math.min(i-c,Math.floor(o*6*n)),u=Math.floor(.0012*n),d=t(),f=s,p=Math.exp(-1/(o*n)),m=.8/(o*6*n);for(let e=0;e<l;e++)d+=r*(1+m*e)/n,a[c+e]+=f*(e<u?e/u:1)*yg(d),f*=p}let s=new X(`bp`,n,1800,.5);for(let e=0;e<i;e++)a[e]+=s.run(t()*2-1)*.12;return Sg(a,new X(`lp`,n,4200,.6)),Sg(a,new X(`hp`,n,400,.6)),[Og(Ag(a,r),.2)]},Xg=(e,t)=>{let n=new Float32Array(Math.floor(t*.5)),r=new X(`bp`,t,Y(e,380,620),.8),i=Y(e,.08,.16),a=Y(e,.025,.045);for(let o=0;o<n.length;o++){let s=o/t,c=s<a?hg(s/a):Math.exp(-(s-a)/i);n[o]=r.run(e()*2-1)*c}if(e()<.75){let r=Y(e,260,480),i=Y(e,.01,.04),a=Math.floor(i*t),o=Y(e,.025,.045),s=0;for(let e=0;e+a<n.length;e++){let i=e/t;s+=r*(1+.5*Math.min(1,i/.05))/t,n[a+e]+=.5*Math.min(1,i/.006)*Math.exp(-i/o)*Math.sin(ug*s)}}return Sg(n,new X(`lp`,t,1600,.6)),qg(n,t)},Zg=(e,t)=>{let n=new Float32Array(Math.floor(t*.8));Mg(n,t,0,.35,t=>mg(Y(e,85,100),50,Math.sqrt(t)),e=>e<.04?hg(e/.04):Math.exp(-(e-.04)*9),[1,.25]);let r=new X(`lp`,t,380,.7),i=new X(`bp`,t,Y(e,1100,1600),.6);for(let a=0;a<n.length;a++){let o=a/t,s=hg(Math.min(1,o/.014))*Math.exp(-o/.09),c=hg(Math.min(1,o/.06))*Math.exp(-o/.22),l=e()*2-1;n[a]+=r.run(l)*s*.9+i.run(l)*c*.22}return Sg(n,new X(`lp`,t,2800,.6)),qg(n,t)},Qg=(e,t)=>{let n=2+Math.floor(e()*4),r=e()<.35,i=Y(e,780,980),a=.02,o=[];for(let t=0;t<n;t++){let n=r?Y(e,.16,.24):Y(e,.32,.5);o.push([a,n,1-.1*t]),a+=n+(r?Y(e,.06,.12):Y(e,.18,.4))}let s=new Float32Array(Math.floor(t*(a+.4)));for(let[n,r,a]of o){let o=i*Y(e,1.25,1.45),c=i*Y(e,.72,.85),l=Y(e,5,8);Mg(s,t,n,r,e=>(e<.18?mg(i,o,hg(e/.18)):mg(o,c,hg((e-.18)/.82)))*(1+.006*Math.sin(ug*l*e*r)),e=>a*(e<.12?hg(e/.12):(1-(e-.12)/.88)**1.4),[1,.5,.28,.12,.05])}return Sg(s,new X(`bp`,t,1300,.55)),Sg(s,new X(`lp`,t,2600,.6)),qg(Jg(s,t,.01),t)},$g=2.7,e_=.035,t_=(e,t)=>{let n=7+Math.floor(e()*3),r=1/$g,i=new Float32Array(Math.floor(t*(n*r+.4))),a=new X(`bp`,t,Y(e,420,560),.9),o=new X(`lp`,t,900,.6),s=Math.floor(.22*t);for(let c=0;c<n;c++){let n=Math.max(0,Math.floor((c*r+Y(e,-.006,.006))*t)),l=(c===0?1:.85)*.8**c*Y(e,.85,1.1),u=Y(e,120,160);for(let r=0;r<s&&n+r<i.length;r++){let s=r/t,c=l*(s<.035?hg(s/e_):Math.exp(-(s-e_)/.07)),d=e()*2-1;i[n+r]+=c*(a.run(d)*.9+o.run(d)*.35+.25*yg(u*s))}}return Sg(i,new X(`lp`,t,1800,.6)),Sg(i,new X(`hp`,t,90,.6)),qg(Jg(i,t,.005),t)};function n_(e,t,n,r,i,a,o,s,c){let l=Math.max(1,Math.floor(.0025*t));for(let u=0;u<r;u++){let r=Math.floor(Y(n,i,a)*t),u=Y(n,o,s),d=Y(n,.008,.02),f=c*Y(n,.4,1),p=Math.min(e.length-r,Math.floor(d*6*t)),m=0;for(let n=0;n<p;n++){let i=n/t;m+=u*(1+.5*Math.min(1,i/(d*3)))/t,e[r+n]+=f*(n<l?n/l:1)*Math.exp(-i/d)*yg(m)}}}var r_=(e,t)=>{let n=new Float32Array(Math.floor(t*.45)),r=new X(`bp`,t,Y(e,900,1300),.9);for(let i=0;i<n.length;i++){let a=i/t;n[i]=r.run(e()*2-1)*(a<.006?hg(a/.006):Math.exp(-(a-.006)/.035))*.8}return n_(n,t,e,3+Math.floor(e()*3),.05,.3,1e3,2e3,.25),Sg(n,new X(`lp`,t,3e3,.6)),qg(n,t,.85)},i_=(e,t)=>{let n=new Float32Array(Math.floor(t*.6)),r=new X(`bp`,t,Y(e,600,900),.8),i=new X(`lp`,t,500,.7);for(let a=0;a<n.length;a++){let o=a/t,s=e()*2-1,c=o<.008?hg(o/.008):Math.exp(-(o-.008)/.07),l=o<.01?hg(o/.01):Math.exp(-(o-.01)/.05);n[a]=r.run(s)*c*.7+i.run(s)*l*.5}let a=Y(e,260,380),o=Math.floor(Y(e,.012,.025)*t),s=Math.floor(.25*t),c=0;for(let e=0;e<s&&o+e<n.length;e++){let r=e/t;c+=a*(1+1.1*Math.min(1,r/.06))/t,n[o+e]+=.6*hg(r/.006)*Math.exp(-r/.045)*yg(c)}return n_(n,t,e,4+Math.floor(e()*4),.12,.42,800,1700,.22),Sg(n,new X(`lp`,t,2800,.6)),Sg(n,new X(`hp`,t,80,.6)),qg(n,t)},a_=e=>(t,n)=>{let r=Math.floor(n*.5),i=Math.floor(n*e)+r,a=new Float32Array(i);for(let e=0;e<3;e++){let r=Y(t,2300,2900),o=Y(t,13,19),s=e===0?1:Y(t,.3,.7),c=t()<.5,l=Y(t,.55,.9),u=3+Math.floor(t()*3),d=Y(t,3,6),f=t(),p=t();for(let e=0;e<i;e++){let t=e/n;p+=r/n;let i=t*o,m=Math.floor(i),h=i-m;if(h>=.45||!c&&Math.floor(m/o%l*o)>=u)continue;let g=.5-.5*yg(h/.45+.25);a[e]+=s*g*(c?.55+.45*yg(t/d+f):1)*yg(p)}}return Sg(a,new X(`hp`,n,1500,.6)),Sg(a,new X(`lp`,n,3600,.6)),[Og(Ag(a,r),.15)]},o_=.16,s_=.05,c_=.06,l_=.2,u_=13,d_=1.35,f_=.62,p_=class extends Hg{motor;eng;engLP;burbleBP;burble;burbleLvl;wobble;wash;washBP;nextSlap=0;lastSlap=-1;thr=0;constructor(e){super(e),e.bank(`hull`,5,Fg,Zg);let t=this.ctx,n=new Float32Array(19),r=new Float32Array(19);for(let e=1;e<=18;e++)n[e]=e**-.85*Math.exp(-e/14);this.eng=this.osc(u_),this.eng.setPeriodicWave(t.createPeriodicWave(n,r,{disableNormalization:!1})),this.wobble=this.gain(1);let i=this.gain(.12);e.loop(e.brown,.5).connect(this.filter(`lowpass`,6,.5)).connect(i).connect(this.wobble.gain),this.engLP=this.filter(`lowpass`,260,.6),this.motor=new zg(this.gain(),this.out),this.eng.connect(this.filter(`highpass`,30,.6)).connect(this.engLP).connect(this.filter(`lowpass`,1100,.5)).connect(this.wobble).connect(this.motor.g),this.burble=this.gain(0),this.eng.connect(this.burble.gain),this.burbleBP=this.filter(`bandpass`,180,.8),this.burbleLvl=this.gain(s_/o_),e.loop(e.pink).connect(this.burbleBP).connect(this.burble).connect(this.filter(`lowpass`,700,.6)).connect(this.burbleLvl).connect(this.wobble),this.washBP=this.filter(`bandpass`,600,.6),this.wash=new zg(this.gain(),this.out),e.loop(e.pinkSt,1.07).connect(this.washBP).connect(this.filter(`lowpass`,1800,.6)).connect(this.wash.g),this.wet.gain.value=.15,this.out.connect(this.wet)}events(e,t,n){if(n.slap>.05&&this.slap(e+.01,n.slap),n.boat<.5||n.boatSpeed<1.2){this.nextSlap=0;return}let r=this.kit;this.nextSlap||=e+Y(r.rng,.5,2),e>=this.nextSlap&&(e-this.lastSlap>1&&this.slap(e+.02,pg(Y(r.rng,.3,.9)*gg(1,7,n.boatSpeed),0,1)),this.nextSlap=e+.6+fg(r.rng,3.5/(.4+n.boatSpeed/4)))}params(e,t){let n=t.boat;this.thr+=(pg(t.throttle,-1,d_)-this.thr)*.08;let r=pg(this.thr,0,1),i=gg(1,d_,this.thr),a=pg(-this.thr,0,1),o=Math.max(r,f_*a),s=(u_+25*o**.9)*(1+.07*i)*(1+.015*(xg(e*.7,91)-.5));Vg(this.eng.frequency,s,e,.12),Vg(this.engLP.frequency,220+420*o+90*i,e,.2),Vg(this.burbleBP.frequency,150+200*o-40*a,e,.2),Rg(this.burbleLvl.gain,s_/o_*(1+.9*a),e,.3),this.motor.set(o_*n*(.32+.68*o**1.1)*(1+.12*i),e,.25);let c=gg(.5,7,t.boatSpeed);this.wash.set(c_*n*Math.min(1,c+.35*a)*(.8+.2*xg(e/1.7,92)),e,.4),Vg(this.washBP.frequency,450+500*c-130*a,e,.4)}slap(e,t){if(e-this.lastSlap<.25)return;this.lastSlap=e;let n=this.kit,r=n.pick(`hull`);r&&n.play(r,e,{gain:l_*pg(t,0,1.2),pan:Y(n.rng,-.25,.25),rate:Y(n.rng,.9,1.1),dest:this.out,wet:.25,wetDest:this.wet})}},m_=class{kit;fall;voices=[];constructor(e,t,n,r,i){this.kit=e,this.fall=i;let a=e.ctx;for(let e=0;e<r;e++){let e=a.createGain();e.gain.value=0;let r=a.createBiquadFilter();r.type=`lowpass`,r.frequency.value=i.bright,r.Q.value=.5;let o=a.createStereoPanner(),s=a.createGain();s.gain.value=0,e.connect(r).connect(o).connect(t),o.connect(s).connect(n),this.voices.push({g:e,lp:r,p:o,w:s,until:0})}}level(e){return 1/(1+Math.max(0,e-this.fall.near)/this.fall.half)}cut(e,t){let n=this.fall;return pg(n.bright*(n.near/Math.max(e,n.near))**.35,n.dark,n.bright)*(1-.22*pg(t,0,1))}wetAt(e){let t=this.fall;return t.wet*(1+gg(t.near,t.near+8*t.half,e))}play(e,t,n,r,i=1){let a=null;for(let e=0;e<this.voices.length;e++)if(this.voices[e].until<=t){a=this.voices[e];break}if(!a||!Number.isFinite(t)||!Number.isFinite(n.pan)||!Number.isFinite(n.dist))return!1;i=pg(i,.5,2);let o=t+e.duration/i,s=Number.isFinite(n.panTo)&&Number.isFinite(n.distTo),c=pg(n.pan,-1,1);a.g.gain.cancelScheduledValues(t),a.lp.frequency.cancelScheduledValues(t),a.p.pan.cancelScheduledValues(t),a.w.gain.cancelScheduledValues(t),a.g.gain.setValueAtTime(r*this.level(n.dist),t),a.lp.frequency.setValueAtTime(this.cut(n.dist,n.back),t),a.p.pan.setValueAtTime(c,t),a.w.gain.setValueAtTime(this.wetAt(n.dist),t),s&&(a.g.gain.linearRampToValueAtTime(r*this.level(n.distTo),o),a.lp.frequency.linearRampToValueAtTime(this.cut(n.distTo,n.back),o),a.p.pan.linearRampToValueAtTime(pg(n.panTo,-1,1),o),a.w.gain.linearRampToValueAtTime(this.wetAt(n.distTo),o));let l=this.kit.ctx.createBufferSource();return l.buffer=e,l.playbackRate.value=i,l.connect(a.g),l.onended=()=>l.disconnect(),l.start(t),a.until=o+.05,this.kit.nodes++,!0}},h_=.06,g_=.1,__=.07,v_=class extends Hg{far;spots;next=0;answer=0;answerPan=0;placer=null;at={pan:0,dist:60,back:0,panTo:NaN,distTo:NaN,perched:!1};constructor(e){super(e),e.bank(`gull`,6,Fg,Qg),e.bank(`flutter`,4,Fg,t_),this.far=this.filter(`lowpass`,2200,.5),this.far.connect(this.out),this.spots=new m_(e,this.out,this.wet,3,{near:8,half:30,bright:2400,dark:1e3,wet:.45}),this.wet.gain.value=1}activity(e){return pg((1-e.night)*(1-.6*e.evening)*(.6+.4*Math.max(e.sea,1-Math.min(1,e.shore/80))),0,1)}events(e,t,n){let r=this.kit,i=this.activity(n);if(this.next||=e+Y(r.rng,8,20),this.answer&&e>=this.answer&&(this.answer=0,i>.05&&this.call(e+.02,this.answerPan,Y(r.rng,.75,1))),e<this.next)return;let a=!1;if(i>.05&&r.has(`gull`)){let t=Y(r.rng,-.85,.85);a=this.call(e+.02,t,Y(r.rng,.6,1)),a&&r.rng()<.35&&(this.answer=e+Y(r.rng,1.5,4),this.answerPan=pg(-t+Y(r.rng,-.3,.3),-.9,.9))}this.next=e+(a||!this.placer?8+fg(r.rng,24/Math.max(.15,i)):Y(r.rng,4,8))}call(e,t,n=.8){let r=this.kit,i=r.pick(`gull`);if(!i)return!1;let a=Y(r.rng,.93,1.06);if(this.placer){let t=this.at;return this.placer(i.duration/a,t)?this.spots.play(i,e,t,g_*(t.perched?.7:1),t.perched?a*.95:a):!1}return r.play(i,e,{gain:h_*(1.3-.7*n),pan:t,panTo:pg(t+Y(r.rng,-.35,.35),-.95,.95),rate:a,dest:this.far,wet:.6+.5*n,wetDest:this.wet}),!0}flutter(e,t,n=1){let r=this.kit.pick(`flutter`);r&&this.spots.play(r,e,t,__,n)}params(){}},y_=.11,b_=.014,x_=16e3,S_=class extends Hg{spots;constructor(e){super(e),e.bank(`fish-out`,4,Fg,r_),e.bank(`fish-in`,5,Fg,i_),this.spots=new m_(e,this.out,this.wet,3,{near:6,half:9,bright:3200,dark:1300,wet:.35}),this.wet.gain.value=1}events(){}params(){}splash(e,t,n,r){let i=this.kit.pick(t?`fish-in`:`fish-out`);if(!i)return;let a=pg(r,.6,1.4);this.spots.play(i,e,n,y_*(t?1:.6)*(.7+.3*a),Y(this.kit.rng,.94,1.06)*(1.12-.12*a))}},C_=class extends Hg{gate;src=null;lp;constructor(e){super(e),e.loopBank(`crickets`,2,x_,a_(6)),this.lp=this.filter(`lowpass`,3400,.5),this.gate=new zg(this.gain(),this.out),this.lp.connect(this.gate.g),this.wet.gain.value=.5,this.out.connect(this.wet)}level(e){return pg((e.night-.35)/.65,0,1)**1.5*e.grass*(1-e.sea)}events(e,t,n){this.src||this.level(n)<=0||!this.kit.has(`crickets`)||(this.src=this.kit.loop(this.kit.get(`crickets`)[0]),this.src.connect(this.lp))}params(e,t){this.gate.set(b_*this.level(t)*(.75+.25*xg(e/11,51)),e,1.5)}},w_={morning:{key:2,bpm:72,meter:4,lydian:.5,progs:[0,1,5,6,9,2],accomp:[`flow`,`broken`],melodyBox:.15,sparkle:.3,pad:.45,strings:.1,density:.7,bright:4200,center:9,gain:1.45},noon:{key:5,bpm:76,meter:4,lydian:.2,progs:[0,1,2,6,4,8],accomp:[`flow`,`broken`],melodyBox:.05,sparkle:.15,pad:.4,strings:.2,density:.75,bright:4200,center:8,gain:1.3},golden:{key:3,bpm:68,meter:4,lydian:.1,progs:[3,4,0,7,2,8],accomp:[`broken`,`rolled`,`flow`],melodyBox:0,sparkle:.1,pad:.7,strings:.45,density:.6,bright:3800,center:7,gain:1.1},sunset:{key:1,bpm:64,meter:4,lydian:0,progs:[3,7,4,2,9],accomp:[`rolled`,`broken`],melodyBox:0,sparkle:.08,pad:.8,strings:.6,density:.5,bright:3500,center:7,gain:1.1},dusk:{key:10,bpm:62,meter:3,lydian:.1,progs:[7,2,3,8,0],accomp:[`waltz`,`rock`],melodyBox:.3,sparkle:.15,pad:.75,strings:.35,density:.45,bright:3200,center:7,gain:1},night:{key:7,bpm:60,meter:3,lydian:0,progs:[0,7,2,9],accomp:[`rock`,`waltz`],melodyBox:.7,sparkle:.2,pad:.6,strings:.15,density:.4,bright:3e3,center:5,gain:.55}},T_={I:{root:0,tones:[0,4,7,14]},Imaj7:{root:0,tones:[0,4,7,11]},II:{root:2,tones:[0,4,7,14]},ii:{root:2,tones:[0,3,7,10]},iii:{root:4,tones:[0,3,7,10]},IV:{root:5,tones:[0,4,7,11]},IVadd9:{root:5,tones:[0,4,7,14]},iv:{root:5,tones:[0,3,7,14]},V:{root:7,tones:[0,4,7,14]},Vsus:{root:7,tones:[0,5,7,14]},vi:{root:9,tones:[0,3,7,14]},bVII:{root:10,tones:[0,4,7,14]}},E_=[[`I`,`IVadd9`,`vi`,`Vsus`],[`I`,`iii`,`IV`,`V`],[`vi`,`IV`,`I`,`Vsus`],[`IV`,`V`,`iii`,`vi`],[`IVadd9`,`V`,`I`,`vi`],[`I`,`II`,`IVadd9`,`I`],[`Imaj7`,`V`,`vi`,`IV`],[`IV`,`iv`,`I`,`Imaj7`],[`vi`,`ii`,`Vsus`,`I`],[`I`,`bVII`,`IV`,`I`]],D_=[`IV`,`Vsus`,`I`,`I`],O_={flow:[[0,0,1],[1,2,.55],[2,3,.6],[3,4,.55],[4,3,.6],[5,2,.5],[6,1,.5],[7,2,.45]],broken:[[0,0,1],[2,2,.6],[4,3,.65],[6,2,.5]],rolled:[[0,0,1],[.18,1,.55],[.36,2,.55],[.54,3,.5],[4,2,.42],[4.2,3,.4]],sparse:[[0,0,.9],[4,2,.45]],waltz:[[0,0,1],[2,2,.5],[2.1,3,.45],[4,2,.45],[4.1,3,.4]],rock:[[0,0,1],[1,2,.5],[2,3,.55],[3,4,.5],[4,3,.5],[5,2,.45]],sparse3:[[0,0,.9],[3,2,.45]]},k_=[[2,2,2,2],[1,1,2,4],[2,2,4],[3,1,4],[4,2,2],[3,3,2],[2,6],[6,2],[4,4],[8]],A_=[[2,2,2],[1,1,4],[3,1,2],[2,4],[4,2],[3,3],[6]],j_=[1,.1,1,.1,1,.4,.45,1,.1,.9,.1,.35],M_=24e3,N_=.2,P_=.11,F_=.018,I_=.03,L_=.03,R_=.36,z_=88,B_=e=>440*2**((e-69)/12),V_=e=>(e%12+12)%12;function H_(e,t,n){let r=B_(e),i=pg(3.2*Math.sqrt(262/r),1.3,6),a=Math.floor(t*Math.min(7.5,i*3.2+.3)),o=new Float32Array(a),s=[1,.5,.3,.17,.1,.06,.035,.02],c=Math.floor(.014*t);for(let e=1;e<=s.length;e++){let l=r*e*Math.sqrt(1+35e-5*e*e);if(l>6e3)break;let u=s[e-1]*Math.exp(-l/5e3),d=i/(1+.55*(e-1)),f=Math.exp(-1/(d*.16*t)),p=Math.exp(-1/(d*t)),m=e<=3?2:1;for(let e=0;e<m;e++){let r=l*(m===2?e===0?.9997:1.0004:1)/t,i=n(),s=.55*u/m,d=.45*u/m;for(let e=0;e<a;e++){let t=e<c?.5-.5*Math.cos(Math.PI*e/c):1;o[e]+=(s+d)*t*yg(i),i+=r,s*=f,d*=p}}}let l=Math.min(180,r*.5+60);for(let e=0;e<Math.min(a,t*.08);e++){let n=e/t;o[e]+=.05*Math.min(1,n/.006)*Math.exp(-n/.018)*Math.sin(ug*l*n)}let u=Math.floor(t*.3);for(let e=0;e<u;e++)o[a-1-e]*=e/u;return o}function U_(e,t,n){let r=B_(e),i=Math.floor(t*3.2),a=new Float32Array(i),o=Math.floor(.016*t);for(let[e,s,c]of[[1,1,1.5],[2,.14,.45],[3,.04,.2]]){let l=r*e;if(l>5500)continue;let u=Math.exp(-1/(c*t)),d=s,f=n();for(let e=0;e<i;e++){let n=e<o?.5-.5*Math.cos(Math.PI*e/o):1;a[e]+=d*n*yg(f),f+=l/t,d*=u}}let s=Math.floor(t*.3);for(let e=0;e<s;e++)a[i-1-e]*=e/s;return a}var W_=class{kit;ctx;r;fade;tone;melBus;loBus;hiBus;padBus;padLP;strBus;strWave;strIn;piano=new Map;box=new Map;mood=w_.golden;enabled=!0;running=!1;piece=null;section=0;bar=0;nextBar=0;melody=[];voicing=[];strLast=0;themeTimes=0;nodes=0;constructor(e,t){this.kit=e;let n=this.ctx=e.ctx;this.r=dg(e.rng()*2**31|0);let r=n.createGain();this.tone=n.createBiquadFilter(),this.tone.type=`lowpass`,this.tone.frequency.value=this.mood.bright,this.tone.Q.value=.5,this.fade=n.createGain(),this.fade.gain.value=0;let i=n.createBiquadFilter();i.type=`highpass`,i.frequency.value=45,r.connect(i).connect(this.tone);let a=n.createBiquadFilter();a.type=`lowpass`,a.frequency.value=3600;let o=n.createConvolver();o.normalize=!1,e.defer(`music-hall`,()=>o.buffer=e.buffer(Pg(n.sampleRate,e.rng,3.8,3.2),n.sampleRate));let s=n.createGain();s.gain.value=.55,r.connect(a).connect(o).connect(s).connect(this.tone),this.tone.connect(this.fade).connect(t);let c=e=>{let t=n.createGain(),i=n.createStereoPanner();return i.pan.value=e,t.connect(i).connect(r),t};this.melBus=c(.05),this.loBus=c(-.22),this.hiBus=c(.18),this.padLP=n.createBiquadFilter(),this.padLP.type=`lowpass`,this.padLP.frequency.value=1100,this.padLP.Q.value=.5,this.padBus=n.createGain(),this.padBus.connect(this.padLP).connect(r);let l=n.createBiquadFilter();l.type=`lowpass`,l.frequency.value=1500,l.Q.value=.5,this.strBus=c(-.1);let u=n.createGain();u.connect(l).connect(this.strBus),this.strIn=u;let d=new Float32Array(11),f=new Float32Array(11);for(let e=1;e<=10;e++)f[e]=e**-1.9;this.strWave=n.createPeriodicWave(d,f);for(let t=33;t<=90;t+=3)e.defer(`piano${t}`,()=>this.piano.set(t,e.buffer([H_(t,M_,this.r)],M_)));for(let t=66;t<=90;t+=3)e.defer(`box${t}`,()=>this.box.set(t,e.buffer([U_(t,M_,this.r)],M_)))}start(e,t=4){this.running||(this.running=!0,this.piece=null,this.nextBar=e+t,this.enabled&&this.fadeTo(1,e+t*.5,2.5))}setEnabled(e,t){e!==this.enabled&&(this.enabled=e,e?(this.piece=null,this.nextBar=Math.max(this.nextBar,t+1.5),this.fadeTo(1,t,1.2)):this.fadeTo(0,t,.5))}get isEnabled(){return this.enabled}setMood(e,t){let n=w_[e];n&&n!==this.mood&&(this.mood=n,this.running?this.tone.frequency.setTargetAtTime(n.bright,t,3):this.tone.frequency.setValueAtTime(n.bright,t),this.enabled&&this.running&&this.fadeTo(1,t,4))}fadeTo(e,t,n){let r=this.fade.gain;r.cancelScheduledValues(t),r.setTargetAtTime(e*R_*this.mood.gain,t,n)}tick(e){if(!this.running)return;if(!this.enabled){this.nextBar<e&&(this.nextBar=e);return}this.nextBar<e-.5&&(this.nextBar=e+.1);let t=0;for(;this.nextBar<e+.8&&t++<4;)this.scheduleBar(this.nextBar)}newPiece(){let e=this.r,t=this.mood,n=n=>{for(let r=0;r<6;r++){let r=E_[t.progs[Math.floor(e()*t.progs.length)]];if(r!==n)return r}return E_[t.progs[0]]},r=n(null),i=e()<.5?r:n(r),a=n(r);a===i&&(a=n(i));let o=t.meter===4?k_:A_,s=()=>{let n=e()<t.density?Math.floor(e()*o.length):o.length-1-Math.floor(e()*3);return o[pg(n,0,o.length-1)]},c=s(),l=s(),u=s(),d=t.meter===4?e()<.5?[6,-2]:[8]:e()<.5?[6]:[4,-2],f=t.meter===4?[8]:[6],p=[c,l,e()<.6?c:u,d,c,l,u,f],m=e()<.7?[`intro`,`theme`,`vary`,`contrast`,`theme`,`outro`]:[`intro`,`theme`,`contrast`,`vary`,`outro`];return{mood:t,tonic:60+(t.key>7?t.key-12:t.key),lydian:e()<t.lydian,progs:[r,i,a],rhythm:p,theme:null,accomp:t.accomp[Math.floor(e()*t.accomp.length)],box:e()<t.melodyBox,sections:m}}progFor(e,t){return t===`vary`?e.progs[1]:t===`contrast`?e.progs[2]:t===`outro`?D_:e.progs[0]}chordPcs(e,t){let n=T_[t];return n.tones.map(t=>V_(e.tonic+n.root+t))}scalePcs(e){let t=e.lydian?[0,2,4,6,7,9,11]:[0,2,4,5,7,9,11];return new Set(t.map(t=>V_(e.tonic+t)))}makeMelody(e,t,n,r,i=0){let a=this.r,o=e.mood.meter*2,s=this.scalePcs(e),c=e.tonic+2+i,l=Math.min(86,e.tonic+19+i),u=e.tonic+e.mood.center+i,d=[],f=u,p=0,m=0;for(let i=0;i<8;i++){let h=i*o,g=e.rhythm[i];for(let _=0;_<g.length;_++){let v=g[_];if(v<0){d.push({pos:h,dur:-v,midi:-1,vel:0}),h+=-v,m++;continue}let y=n?n[m]:void 0;m++;let b=t[Math.floor(i/2)],x=this.chordPcs(e,b),S=i<4?0:1,C=(h-S*4*o)/(4*o),w=(i===3||i===7)&&_===g.length-1-(g[g.length-1]<0),ee=h%(e.mood.meter===4?4:6)==0||v>=3||w,te=u+7*Math.sin(Math.PI*C)-(S?3*C:0)-2,ne=.45;y&&y.midi>0&&a()<r&&(te=y.midi,ne=1.2);let re=ee?e=>x.includes(V_(e)):e=>s.has(V_(e));if(w&&i===3){let t=[V_(e.tonic+2),V_(e.tonic+7),V_(e.tonic+4)].filter(e=>x.includes(e));t.length&&(re=e=>t.includes(V_(e)))}else if(w&&i===7){let t=T_[b].root===0?[V_(e.tonic),V_(e.tonic+4)]:x.slice(0,3);re=e=>t.includes(V_(e))}let ie=f,ae=-1e9;for(let t=c;t<=l;t++){if(!re(t))continue;let n=Math.abs(t-f),r=Math.log(j_[V_(t-e.tonic)]+.05);r-=n<=2?0:n<=4?.35:n<=7?1.1:5,n===0&&(r-=1.2),Math.abs(p)>4&&Math.sign(t-f)===Math.sign(p)&&(r-=1.5),r-=Math.abs(t-te)*ne,r+=a()*.9,r>ae&&(ae=r,ie=t)}p=ie-f,f=ie;let oe=pg(.6+.16*Math.sin(Math.PI*C)+(ee?.08:0)-(w?.06:0)+(a()-.5)*.08,.3,.95);d.push({pos:h,dur:v,midi:ie,vel:oe}),h+=v}}return d}voice(e,t){let n=T_[t],r=e.tonic-12+n.root,i=r;for(;i<36;)i+=12;for(;i>47;)i-=12;let a=n.tones.map(e=>V_(r+e)),o=this.voicing.length===5?this.voicing.slice(1):[55,59,62,66],s=[],c=1e9;for(let e=0;e<a.length;e++)for(let t of[!1,!0]){let i=[...a.slice(e),...a.slice(0,e)],l=[],u=50;for(;V_(u)!==i[0];)u++;l.push(u);for(let e=1;e<i.length;e++){let t=l[e-1]+1;for(;V_(t)!==i[e];)t++;l.push(t)}t&&(l[1]+=12),l.sort((e,t)=>e-t);for(let e of[0,12]){let t=l.map(t=>t+e);if(t[0]<50||t[t.length-1]>74)continue;let i=n.tones.findIndex(e=>V_(r+e)===V_(t[0]))===3?6:0,a=0;for(let e=1;e<t.length;e++)t[e]-t[e-1]===1&&(a+=16);let u=t.reduce((e,t,n)=>e+Math.abs(t-o[n]),0)+(t[1]-t[0]<3?3:0)+i+a;u<c&&(c=u,s=t)}}return this.voicing=[i,...s],this.voicing}scheduleBar(e){let t=this.r;this.piece||(this.piece=this.newPiece(),this.section=0,this.bar=0);let n=this.piece,r=n.mood,i=60/r.bpm,a=i/2,o=i*r.meter,s=n.sections[this.section],c=this.progFor(n,s),l=c[Math.floor(this.bar/2)],u=this.bar%2==0;this.bar===0&&(s===`theme`?(n.theme||(n.theme=this.makeMelody(n,c,null,0),this.themeTimes=0),this.melody=this.themeTimes++===0?n.theme:this.makeMelody(n,c,n.theme,.85)):this.melody=s===`vary`?this.makeMelody(n,c,n.theme,.55):s===`contrast`?this.makeMelody(n,c,null,0,2):[]);let d=u?this.voice(n,l):this.voicing;if(u){let t=r.pad*(s===`intro`&&this.bar===0?.7:1);this.padChord(e,o*2,d.slice(1),t),(s!==`intro`||this.bar>=2)&&this.bass(e,o*2,d[0]),this.padLP.frequency.setTargetAtTime(mg(900,1500,r.pad)*(r.bright/4e3),e,2)}let f=n.accomp;s===`intro`&&this.bar<2&&(f=r.meter===4?`sparse`:`sparse3`),s===`outro`&&this.bar>=4&&(f=r.meter===4?`sparse`:`sparse3`);let p=s===`outro`&&this.bar===7;if(p)d.forEach((t,n)=>this.pianoNote(e+n*.09,t,.38,o*2.5,t<60?this.loBus:this.hiBus)),this.pianoNote(e+.5,n.tonic+12<=z_?n.tonic+12:n.tonic,.32,o*2.5,this.melBus);else for(let[n,i,s]of O_[f]){if(n>=r.meter*2)continue;let c=i,l=s;if(!u&&i===0){if(t()<.5)continue;l*=.7}!u&&i>0&&t()<.2&&(c=pg(i+(t()<.5?-1:1),1,4));let f=d[Math.min(c,d.length-1)],p=e+n*a+(t()-.5)*.012,m=i===0?o*1.5:a*3;this.pianoNote(p,f,.42*l*(.92+.16*t()),m,f<60?this.loBus:this.hiBus)}let m=r.meter*2,h=this.bar*m,g=s===`contrast`&&r.strings>.4&&t()<.5;for(let i of this.melody){if(i.midi<0||i.pos<h||i.pos>=h+m)continue;let o=e+(i.pos-h)*a+(t()-.5)*.015,s=i.dur*a;g&&i.dur>=2?this.stringNote(o,i.midi-12,s*1.1,.9*i.vel):n.box?this.boxNote(o,i.midi,i.vel*.9):this.pianoNote(o,i.midi,i.vel*.75,s*1.3+.3,this.melBus),!n.box&&i.dur>=3&&t()<r.sparkle&&i.midi+12<=z_&&this.boxNote(o+.02,i.midi+12,i.vel*.45)}if(s!==`intro`&&t()<r.sparkle*.6){let i=this.chordPcs(n,l),o=i[Math.floor(t()*i.length)],s=n.tonic+24;for(;V_(s)!==o;)s--;s>z_&&(s-=12),this.boxNote(e+(Math.floor(t()*r.meter)*2+1)*a,s,.35)}if(s!==`intro`&&!p&&t()<r.strings){let t=this.chordPcs(n,l),r=this.strLast||n.tonic,i=1e9;for(let e=n.tonic-5;e<=n.tonic+7;e++){if(!t.includes(V_(e)))continue;let a=Math.abs(e-(this.strLast||n.tonic+2))+(e===this.strLast?.5:0);a<i&&(i=a,r=e)}this.strLast=r,this.stringNote(e+.05,r,o*.98,.7)}this.nextBar=e+o,++this.bar>=8&&(this.bar=0,++this.section>=n.sections.length?(this.piece=null,this.voicing=[],this.nextBar=e+o*2+14+t()*22):this.mood!==n.mood&&n.sections[this.section]!==`outro`&&(this.section=n.sections.length-1))}sample(e,t,n){let r=n+Math.round((t-n)/3)*3,i=e.get(r);return i?{buf:i,rate:2**((t-r)/12)}:null}pianoNote(e,t,n,r,i){let a=this.sample(this.piano,pg(t,33,90),33);if(!a)return;let o=this.ctx,s=o.createBufferSource();s.buffer=a.buf,s.playbackRate.value=a.rate;let c=o.createGain(),l=N_*n*n*(t>76?.8:1);c.gain.setValueAtTime(l,e);let u=Math.min(e+r,e+a.buf.duration/a.rate);c.gain.setTargetAtTime(0,u,.35),s.connect(c).connect(i),s.start(e),s.stop(Math.min(u+2,e+a.buf.duration/a.rate)),this.track(s,c)}boxNote(e,t,n){let r=this.sample(this.box,pg(t,66,90),66);if(!r)return;let i=this.ctx,a=i.createBufferSource();a.buffer=r.buf,a.playbackRate.value=r.rate;let o=i.createGain();o.gain.value=P_*n,a.connect(o).connect(this.hiBus),a.start(e),this.track(a,o)}padChord(e,t,n,r){if(r<=.01)return;let i=this.ctx,a=Math.min(2.5,t*.35),o=2.8,s=i.createGain();s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(F_*r,e+a),s.gain.setTargetAtTime(F_*r*.8,e+a,t*.4),s.gain.setTargetAtTime(0,e+t,o/3),s.connect(this.padBus);let c=[];for(let r of n)for(let n of[-5,4.5]){let a=i.createOscillator();a.type=`triangle`,a.frequency.value=B_(r),a.detune.value=n+(this.r()-.5)*2,a.connect(s),a.start(e),a.stop(e+t+o*2),c.push(a)}c[c.length-1].onended=()=>{for(let e of c)e.disconnect();s.disconnect()},this.nodes+=c.length+1}bass(e,t,n){let r=this.ctx,i=r.createGain();i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(I_,e+.12),i.gain.setTargetAtTime(I_*.45,e+.12,1.2),i.gain.setTargetAtTime(0,e+t*.95,.5);let a=r.createOscillator();a.frequency.value=B_(n);let o=r.createOscillator();o.frequency.value=B_(n+12);let s=r.createGain();s.gain.value=.25,a.connect(i),o.connect(s).connect(i),i.connect(this.loBus);for(let n of[a,o])n.start(e),n.stop(e+t+2.5);o.onended=()=>{a.disconnect(),o.disconnect(),s.disconnect(),i.disconnect()},this.nodes+=4}stringNote(e,t,n,r){let i=this.ctx,a=i.createOscillator();a.setPeriodicWave(this.strWave),a.frequency.value=B_(t);let o=i.createOscillator();o.frequency.value=4.8+this.r()*.6;let s=i.createGain();s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(B_(t)*.003,e+Math.min(1.2,n*.6)),o.connect(s).connect(a.frequency);let c=i.createGain(),l=Math.min(.7,n*.4);c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(L_*r,e+l),c.gain.setTargetAtTime(0,e+n,.45),a.connect(c).connect(this.strIn),a.start(e),o.start(e),a.stop(e+n+2.5),o.stop(e+n+2.5),a.onended=()=>{a.disconnect(),o.disconnect(),s.disconnect(),c.disconnect()},this.nodes+=4}track(e,t){this.nodes+=2,e.onended=()=>{e.disconnect(),t.disconnect()}}},G_=.05,K_=.3,q_=.05,J_=.045,Y_=.035,X_=.13,Z_=.15,Q_=16,$_=e=>1/(1+(Math.max(0,e)/14)**1.3),ev=class extends Hg{voices=[];fizzes=[];fizzSrc=null;fizzIn;bed;bedLP;busLP;busG;busPan;next=0;fi=0;setLeft=0;evAt=-1e9;constructor(e){super(e),e.loopBank(`fizz`,2,Fg,Yg(4));let t=this.gain(1);this.busLP=this.filter(`lowpass`,2400,.5),this.busG=this.gain(),this.busPan=this.ctx.createStereoPanner(),t.connect(this.busLP).connect(this.busG).connect(this.busPan).connect(this.out),this.busPan.connect(this.gain(.35)).connect(this.wet),this.bed=this.gain(),this.bedLP=this.filter(`lowpass`,260,.6),e.loop(e.brown).connect(this.filter(`highpass`,40,.6)).connect(this.bedLP).connect(this.bed).connect(t);for(let n=0;n<3;n++){let n=this.filter(`lowpass`,400,.5),r=this.gain(),i=this.ctx.createStereoPanner();e.loop(e.pinkSt,Y(e.rng,.92,1.05)).connect(this.filter(`highpass`,60,.6)).connect(n).connect(r).connect(i).connect(t),this.voices.push({g:r,lp:n,p:i,used:-1e9,wave:NaN})}this.fizzIn=this.gain(1);for(let e=0;e<2;e++){let e=this.gain(),n=this.ctx.createStereoPanner();this.fizzIn.connect(e).connect(n).connect(t),this.fizzes.push({g:e,p:n})}}events(e,t,n){let r=this.kit;if(!this.fizzSrc&&r.has(`fizz`)&&(this.fizzSrc=r.loop(r.get(`fizz`)[0]),this.fizzSrc.connect(this.fizzIn)),e-this.evAt<Q_){this.next=0;return}if(this.next||=e+Y(r.rng,.5,2),e+Z_<this.next)return;let i=r.rng,a=Math.max(e+.02,this.next);this.setLeft<=0&&(this.setLeft=2+Math.floor(i()*4)),this.setLeft--;let o=xg(e/60,71),s=pg(Y(i,.45,1)*(.7+.5*o)*(this.setLeft===0?.75:1),.3,1);this.wave(a,s,n),this.next=a+Y(i,6.5,10.5)*(.85+.3*(1-s))+(i()<.12?Y(i,3,6):0)}shoreEvent(e,t,n,r,i){if(!Number.isFinite(e)||!Number.isFinite(n))return;this.evAt=e;let a=.25+.75*gg(.05,1,n);t===`break`?this.spill(e,a,r):this.wash(e,a,pg(n,0,1.6),r,i)}take(e,t){let n=this.voices[0];for(let t of this.voices){if(t.wave===e){n=t;break}t.used<n.used&&(n=t)}return n.used=t,n.wave=e,n}spill(e,t,n){let r=this.take(n,e),i=r.g.gain,a=r.lp.frequency;i.cancelScheduledValues(e),a.cancelScheduledValues(e),i.setTargetAtTime(.8*t,e,.18),a.setTargetAtTime(900+1e3*t,e,.22),i.setTargetAtTime(.4*t,e+.8,.9),a.setTargetAtTime(800+200*t,e+.8,1),i.setTargetAtTime(0,e+5,1.2),a.setTargetAtTime(380,e+5,1.2),r.p.pan.cancelScheduledValues(e),r.p.pan.setTargetAtTime(Y(this.kit.rng,-.35,.35),e,.3)}wash(e,t,n,r,i){let a=this.take(r,e),o=this.kit.rng,s=1.3+4.5*(.012+.12*n),c=1.7*s,l=a.g.gain,u=a.lp.frequency;l.cancelScheduledValues(e),u.cancelScheduledValues(e),l.setTargetAtTime(.75*t,e,.2),u.setTargetAtTime(1e3+700*t,e,.25),l.setTargetAtTime(.38*t,e+.6*s,.3*s),u.setTargetAtTime(900,e+.6*s,.4*s),l.setTargetAtTime(.14*t,e+s,.35*c),u.setTargetAtTime(480,e+s,.4*c),l.setTargetAtTime(0,e+s+c,.7),u.setTargetAtTime(340,e+s+c,.9),a.p.pan.cancelScheduledValues(e),a.p.pan.setTargetAtTime(Y(o,-.2,.2),e,1.2);let d=this.fizzes[this.fi++%this.fizzes.length],f=.6+.4*$_(i.shore),p=d.g.gain;p.cancelScheduledValues(e),p.setTargetAtTime(.35*t*f,e+.2,.3),p.setTargetAtTime(.75*t*f,e+.8*s,.35),p.setTargetAtTime(0,e+s+.55*c,.3*c),d.p.pan.cancelScheduledValues(e),d.p.pan.setTargetAtTime(Y(o,-.5,.5),e,.5)}wave(e,t,n){let r=this.kit.rng,i=this.take(NaN,e),a=Y(r,1.4,2.4),o=e+a,s=o+Y(r,.6,.9),c=s+Y(r,2.2,3.2),l=i.g.gain,u=i.lp.frequency;l.cancelScheduledValues(e),u.cancelScheduledValues(e),l.setTargetAtTime(.14*t,e,a/3),u.setTargetAtTime(380,e,a/3),l.setTargetAtTime(t,o,.22),u.setTargetAtTime(1300+900*t,o,.25),l.setTargetAtTime(.32*t,s,.8),u.setTargetAtTime(650,s,1.1),l.setTargetAtTime(0,c,.9),u.setTargetAtTime(350,c,1);let d=pg(Y(r,-.6,.6),-1,1);i.p.pan.cancelScheduledValues(e),i.p.pan.setTargetAtTime(d,e,.3),i.p.pan.setTargetAtTime(d*.6,s,1.5);let f=this.fizzes[this.fi++%this.fizzes.length],p=s+Y(r,.4,.8);f.g.gain.cancelScheduledValues(e),f.g.gain.setTargetAtTime(t*(.6+.4*$_(n.shore)),p,.45),f.g.gain.setTargetAtTime(0,p+Y(r,1.4,2.2),1),f.p.pan.setTargetAtTime(pg(d+Y(r,-.3,.3),-.8,.8),p,.5)}params(e,t){let n=$_(t.shore);Rg(this.busG.gain,K_*(.04+.96*n),e,.4),Vg(this.busLP.frequency,500+3e3*n*n,e,.4),Rg(this.busPan.pan,pg(t.shorePan,-1,1)*(.25+.4*n),e,.3),Rg(this.bed.gain,G_/K_*(.7+.3*xg(e/17,31)),e,.6),Vg(this.bedLP.frequency,220+80*n,e,.6),Rg(this.fizzIn.gain,q_/K_*n**1.5,e,.4)}},tv=class extends Hg{slosh;sloshBP;sloshPan;open;nextPlop=0;constructor(e){super(e),e.bank(`plop`,8,Fg,Xg),this.sloshBP=this.filter(`bandpass`,420,.7),this.sloshPan=this.ctx.createStereoPanner(),this.slosh=new zg(this.gain(),this.sloshPan),e.loop(e.pinkSt,.9).connect(this.sloshBP).connect(this.filter(`lowpass`,1e3,.6)).connect(this.slosh.g),this.sloshPan.connect(this.out),this.open=new zg(this.gain(),this.out),e.loop(e.pinkSt,.8).connect(this.filter(`lowpass`,520,.5)).connect(this.filter(`highpass`,70,.6)).connect(this.open.g),this.wet.gain.value=1}amount(e){let t=e.boat*pg(1-e.boatSpeed/5,0,1);return pg(Math.max(e.pier,t),0,1)}events(e,t,n){let r=this.kit,i=this.amount(n);if(i<.02){this.nextPlop=0;return}if(this.nextPlop||=e+Y(r.rng,.2,1),e<this.nextPlop)return;let a=r.pick(`plop`);if(a){let t=pg((n.boat>.5?0:n.pierPan*.6)+Y(r.rng,-.6,.6),-.9,.9);r.play(a,e+.02,{gain:X_*i*Y(r.rng,.4,1),pan:t,rate:Y(r.rng,.85,1.12),dest:this.out,wet:.18,wetDest:this.wet}),this.nextPlop=e+(r.rng()<.45?Y(r.rng,.15,.4):fg(r.rng,1.3/(.4+i)))}else this.nextPlop=e+.5}params(e,t,n){let r=this.amount(t),i=.55+.45*xg(e/2.3,81);this.slosh.set(Y_*r*i,e,.35),Vg(this.sloshBP.frequency,mg(320,520,xg(e/3.7,82)),e,.4),Rg(this.sloshPan.pan,t.boat>.5?0:pg(t.pierPan,-1,1)*.5,e,.5),this.open.set(J_*t.sea*(.7+.3*n.gust),e,.8)}},nv=[`asphalt`,`grass`,`dirt`,`sand`,`wetsand`,`wood`,`stone`,`water`],rv=.2,iv=.16,av={asphalt:.8,grass:.8,dirt:.85,sand:1,wetsand:1,wood:.9,stone:.75,water:.85},ov={asphalt:[.6,1],grass:[.5,.95],dirt:[.55,.95],sand:[.45,.85],wetsand:[.55,.9],wood:[.9,1.2],stone:[.6,1.05],water:[0,1]},sv=.14;function cv(e,t){return Sg(e,new X(`lp`,t,3e3,.6)),Sg(e,new X(`lp`,t,3400,.6))}var lv=(e,t,n)=>e<t?hg(e/t):Math.exp(-(e-t)/n);function uv(e,t){let n=new Float32Array(Math.floor(t*.18)),r=new X(`bp`,t,Y(e,900,1300),.9),i=new X(`lp`,t,1600,.7),a=Y(e,80,105),o=Y(e,.025,.035);for(let s=0;s<n.length;s++){let c=s/t,l=e()*2-1,u=c>o?lv(c-o,.006,.03)*.35:0;n[s]=r.run(l)*lv(c,.007,.014)*.8+i.run(l)*u+Math.sin(2*Math.PI*a*c)*lv(c,.007,.025)*.5}return Sg(n,new X(`lp`,t,2600,.6)),kg([cv(n,t)],.8)}function dv(e,t){let n=new Float32Array(Math.floor(t*.3)),r=new X(`bp`,t,Y(e,1800,2400),.7),i=Y(e,60,80),a=Y(e,.08,.12);for(let o=0;o<n.length;o++){let s=o/t;n[o]=r.run(e()*2-1)*lv(s,.02,a)*.8+Math.sin(2*Math.PI*i*s)*lv(s,.006,.03)*.35}return Sg(n,new X(`lp`,t,3200,.6)),kg([cv(n,t)],.7)}function fv(e,t){let n=new Float32Array(Math.floor(t*.22)),r=new X(`bp`,t,Y(e,900,1300),.8),i=Y(e,70,90),a=0,o=0;for(let s=0;s<n.length;s++){let c=s/t;a--<=0&&(a=Math.floor(t*Y(e,.001,.004)),o=e()<.6?Y(e,.4,1):.15),n[s]=r.run((e()*2-1)*o)*lv(c,.01,.05)+Math.sin(2*Math.PI*i*c)*lv(c,.008,.028)*.45}return Sg(n,new X(`lp`,t,2600,.6)),kg([cv(n,t)],.8)}function pv(e,t){let n=new Float32Array(Math.floor(t*.32)),r=new X(`bp`,t,Y(e,700,1e3),.6),i=new X(`lp`,t,1800,.6),a=Y(e,.06,.09),o=0,s=0;for(let c=0;c<n.length;c++){let l=c/t;o--<=0&&(o=Math.floor(t*Y(e,6e-4,.002)),s=Y(e,.3,1)),n[c]=i.run(r.run((e()*2-1)*s))*lv(l,.022,a)+Math.sin(2*Math.PI*55*l)*lv(l,.015,.03)*.15}return kg([cv(n,t)],.75)}function mv(e,t){let n=new Float32Array(Math.floor(t*.34)),r=new X(`lp`,t,Y(e,550,750),.7),i=new X(`bp`,t,Y(e,300,420),2.2),a=Y(e,55,70),o=Y(e,.09,.13);for(let s=0;s<n.length;s++){let c=s/t,l=e()*2-1,u=c>o?lv(c-o,.02,.05)*.5:0;n[s]=r.run(l)*lv(c,.012,.06)+i.run(l)*u+Math.sin(2*Math.PI*a*c)*lv(c,.01,.04)*.4}return Sg(n,new X(`lp`,t,1400,.6)),kg([cv(n,t)],.75)}function hv(e,t){let n=new Float32Array(Math.floor(t*.35)),r=Y(e,150,185);Ng(n,t,0,r,.7,Y(e,.05,.07),0,.004),Ng(n,t,0,r*Y(e,1.9,2.1),.45,Y(e,.035,.05),e(),.004),Ng(n,t,0,r*Y(e,3.2,3.6),.25,Y(e,.02,.03),e(),.003),Ng(n,t,0,r*Y(e,6,7),.08,.012,e(),.003),Ng(n,t,0,Y(e,85,100),.35,.09,0,.006);let i=new X(`lp`,t,1500,.7);for(let r=0;r<n.length;r++){let a=r/t;n[r]+=i.run(e()*2-1)*lv(a,.003,.015)*.3}return Sg(n,new X(`lp`,t,2400,.6)),kg([cv(n,t)],.8)}function gv(e,t){let n=new Float32Array(Math.floor(t*.2)),r=new X(`bp`,t,Y(e,1300,1700),1.1),i=new X(`lp`,t,2e3,.7),a=Y(e,95,120),o=Y(e,.035,.05);for(let s=0;s<n.length;s++){let c=s/t,l=e()*2-1,u=c>o?lv(c-o,.004,.018)*.3:0;n[s]=r.run(l)*lv(c,.005,.011)*.75+i.run(l)*u+Math.sin(2*Math.PI*a*c)*lv(c,.006,.02)*.45}return Sg(n,new X(`lp`,t,2900,.6)),kg([cv(n,t)],.8)}function _v(e,t,n,r,i,a,o,s,c){let l=Math.max(1,Math.floor(.0025*t));for(let u=0;u<r;u++){let r=Math.floor(Y(n,i,a)*t),u=Y(n,o,s),d=Y(n,.008,.018),f=c*Y(n,.4,1),p=Math.min(e.length-r,Math.floor(d*6*t)),m=0;for(let n=0;n<p;n++){let i=n/t;m+=u*(1+.5*Math.min(1,i/(d*3)))/t,e[r+n]+=f*(n<l?n/l:1)*Math.exp(-i/d)*yg(m)}}}function vv(e,t){let n=new Float32Array(Math.floor(t*.45)),r=new X(`bp`,t,Y(e,700,1e3),.8),i=new X(`bp`,t,Y(e,1400,1900),1.2);for(let a=0;a<n.length;a++){let o=a/t,s=e()*2-1;n[a]=r.run(s)*lv(o,.025,.07)*.8+i.run(s)*lv(o,.008,.025)*.35}return _v(n,t,e,3+Math.floor(e()*4),.08,.32,900,1700,.15),Sg(n,new X(`lp`,t,2600,.6)),kg([cv(n,t)],.75)}function yv(e,t){let n=new Float32Array(Math.floor(t*.7)),r=new X(`bp`,t,Y(e,450,650),.7),i=new X(`lp`,t,1600,.6),a=Y(e,60,80);for(let o=0;o<n.length;o++){let s=o/t,c=e()*2-1;n[o]=r.run(c)*lv(s,.06,.16)*.9+i.run(c)*lv(s,.02,.05)*.3+Math.sin(2*Math.PI*a*s)*lv(s,.02,.06)*.25}return _v(n,t,e,2+Math.floor(e()*3),.18,.5,600,1100,.12),Sg(n,new X(`lp`,t,2200,.6)),kg([cv(n,t)],.75)}function bv(e,t){let n=new Float32Array(Math.floor(t*.32)),r=Y(e,80,95);Mg(n,t,0,.22,e=>mg(r,52,Math.sqrt(e)),e=>e<.05?hg(e/.05):Math.exp(-(e-.05)*7),[1,.3,.1]);let i=new X(`lp`,t,420,.7);for(let r=0;r<n.length;r++){let a=r/t;n[r]+=i.run(e()*2-1)*hg(a/.008)*Math.exp(-a/.05)*.6}return Sg(n,new X(`lp`,t,900,.6)),kg([n],.8)}var xv={asphalt:uv,grass:dv,dirt:fv,sand:pv,wetsand:mv,wood:hv,stone:gv,water:vv},Sv=class{kit;dest;wet;lastPan=.06;constructor(e,t,n){this.kit=e,this.dest=t,this.wet=n;for(let t of nv)e.bank(`step-${t}`,5,Fg,xv[t]);e.bank(`step-wade`,4,Fg,yv),e.bank(`land`,4,Fg,bv)}play(e,t,n,r=0,i=1){let a=(t===`water`&&r>=sv?this.kit.pick(`step-wade`):null)??this.kit.pick(`step-${t}`)??this.kit.pick(`step-dirt`);if(!a)return;this.lastPan=-this.lastPan;let o=pg(n,0,1.6),s=t===`water`?.8+.5*gg(.02,.4,r):1;this.kit.play(a,e,{gain:rv*(av[t]??.8)*o*s,pan:this.lastPan,rate:Y(this.kit.rng,.94,1.06)*i,dest:this.dest,wet:t===`wood`?.3:t===`stone`?.26:.15,wetDest:this.wet})}land(e,t,n,r=0){let i=pg(n,.3,1);this.play(e,t,.75+.45*i,t===`water`?Math.max(r,sv):r,.9),this.thud(e+.004,t,i)}takeoff(e,t,n,r=0){let i=pg(n,.3,1);this.play(e,t,.5+.3*i,r,.97),this.thud(e+.003,t,i*.35)}thud(e,t,n){let[r,i]=ov[t]??ov.dirt,a=r>0?this.kit.pick(`land`):null;a&&this.kit.play(a,e,{gain:iv*r*n,pan:0,rate:i*Y(this.kit.rng,.95,1.05),dest:this.dest,wet:.12,wetDest:this.wet})}},Cv=[`wind`,`shore`,`lap`,`boat`,`gulls`,`fish`,`insects`],wv=1/30,Tv=(e,t,n=0,r=1)=>e===void 0||!Number.isFinite(e)?t:pg(e,n,r),Ev=class{ctx;kit;layers;music;output;boat;gulls;shore;fish;steps;env={gust:0,turb:0};volume;mix;sfx;verbIn;routed=new Set;lazy;lastParams=-1;state={speed:0,steer:0,move:0,shore:30,shorePan:-.5,sea:0,pier:0,pierPan:0,boat:0,throttle:0,boatSpeed:0,slap:0,evening:.5,night:0,grass:0};constructor(e,t,n={}){this.ctx=e,this.lazy=n.lazy??!1;let r=this.kit=new Ig(e,n.seed??Math.random()*2**31|0),i=this.mix=e.createGain(),a=e.createBiquadFilter();a.type=`highpass`,a.frequency.value=45,a.Q.value=.6;let o=e.createBiquadFilter();o.type=`highshelf`,o.frequency.value=6e3,o.gain.value=-4;let s=e.createBiquadFilter();s.type=`lowpass`,s.frequency.value=9500,s.Q.value=.5;let c=e.createDynamicsCompressor();c.threshold.value=-24,c.knee.value=12,c.ratio.value=2,c.attack.value=.04,c.release.value=.4,this.volume=e.createGain(),this.volume.gain.value=1;let l=e.createDynamicsCompressor();l.threshold.value=-10,l.knee.value=4,l.ratio.value=12,l.attack.value=.003,l.release.value=.25;let u=e.createGain();u.gain.value=1.25;let d=e.createWaveShaper();d.curve=Dv(),i.connect(a).connect(o).connect(s).connect(c).connect(this.volume).connect(l).connect(u).connect(d).connect(t),this.output=d,this.sfx=e.createGain(),this.sfx.connect(i);let f=e.createBiquadFilter();f.type=`bandpass`,f.frequency.value=900,f.Q.value=.4;let p=e.createConvolver();p.normalize=!1,r.defer(`reverb`,()=>p.buffer=r.buffer(Pg(e.sampleRate,r.rng,2.4,2),e.sampleRate));let m=e.createGain();m.gain.value=.8,f.connect(p).connect(m).connect(this.sfx),this.verbIn=f,this.boat=new p_(r),this.gulls=new v_(r),this.shore=new ev(r),this.fish=new S_(r),this.layers={wind:new Kg(r),shore:this.shore,lap:new tv(r),boat:this.boat,gulls:this.gulls,fish:this.fish,insects:new C_(r)},this.steps=new Sv(r,this.sfx,f),this.music=n.music===!1?null:new W_(r,i),this.solo(null),this.lazy||r.pump(1/0)}tick(e,t,n){this.lazy&&this.kit.pending&&this.kit.pump(3),t=pg(Number.isFinite(t)?t:0,0,.1);let r=this.state;r.speed=Tv(n.speed,0,0,40),r.steer=Tv(n.steer,0,-1,1),r.boat=Tv(n.boat,r.boat),r.throttle=Tv(n.throttle,r.throttle,-1,1.35),r.boatSpeed=Tv(n.boatSpeed,r.boatSpeed,0,30),r.move=Tv(n.move,Math.max(r.speed,r.boat*r.boatSpeed),0,40),r.shore=Tv(n.shore,r.shore,0,5e3),r.shorePan=Tv(n.shorePan,r.shorePan,-1,1),r.sea=Tv(n.sea,r.sea),r.pier=Tv(n.pier,r.pier),r.pierPan=Tv(n.pierPan,r.pierPan,-1,1),r.slap=Tv(n.slap,0,0,2),r.evening=Tv(n.evening,r.evening),r.night=Tv(n.night,r.night),r.grass=Tv(n.grass,r.grass);let i=this.env;i.gust=gg(.3,.85,.55*xg(e/9,21)+.45*xg(e/23,22)),i.turb=xg(e*3.3,23);for(let n=0;n<Cv.length;n++)this.layers[Cv[n]].events(e,t,r,i);if(this.lastParams<0||e-this.lastParams>=wv||e<this.lastParams){this.lastParams=e;for(let t=0;t<Cv.length;t++)this.layers[Cv[t]].params(e,r,i);this.music?.tick(e)}}setVolume(e,t,n=.08){this.volume.gain.cancelScheduledValues(t),this.volume.gain.setTargetAtTime(pg(e,0,2),t,n)}solo(e){let t=e===null?Cv:e===`music`?[]:Array.isArray(e)?e:[e];for(let e of Cv){let n=this.layers[e],r=t.includes(e);r!==this.routed.has(e)&&(r?(n.out.connect(this.sfx),n.wet.connect(this.verbIn),this.routed.add(e)):(n.out.disconnect(this.sfx),n.wet.disconnect(this.verbIn),this.routed.delete(e)))}this.sfx.gain.value=e===`music`?0:1}slap(e,t){this.boat.slap(e,t)}footstep(e,t,n,r=0){this.steps.play(e,t,n,r)}land(e,t,n,r=0){this.steps.land(e,t,n,r)}takeoff(e,t,n,r=0){this.steps.takeoff(e,t,n,r)}shoreWave(e,t,n,r){this.shore.shoreEvent(e,t,n,r,this.state)}set gullPlacer(e){this.gulls.placer=e}gullTakeoff(e,t,n=1){this.gulls.flutter(e,t,n)}fishSplash(e,t,n,r){this.fish.splash(e,t,n,r)}startMusic(e,t){this.music?.start(e,t)}setMusic(e,t){this.music?.setEnabled(e,t)}setMood(e,t){this.music?.setMood(e,t)}trigger(e,t){switch(e){case`gull`:this.gulls.call(t,(this.kit.rng()-.5)*1.4,.7);return;case`slap`:return this.boat.slap(t,.8)}}};function Dv(){let e=4096,t=new Float32Array(e),n=.5;for(let r=0;r<e;r++){let e=r/4095*2-1,i=Math.abs(e);t[r]=i<n?e:Math.sign(e)*(n+.16800000000000004*Math.tanh((i-n)/.16800000000000004))}return t}var Ov=`bay-ride:audio`,kv=2.5,Av=5,jv=tr+1.6,Mv=.01,Nv=e=>Math.min(1,Math.max(.3,-e/5.5)),Pv=class{ctx=null;engine=null;vol=.8;mute=!1;musicOn=!0;hideTimer=0;onVis=()=>this.visibility();mood=`golden`;world={speed:0,shore:30,shorePan:-.5,sea:0,pier:0,pierPan:0,boat:0,throttle:0,boatSpeed:0,grass:0};slapQ=0;musicPending=!1;cue={kind:0,x:0,y:0,z:0,at:0,a:0,b:0};spot={pan:0,dist:10,back:0,panTo:NaN,distTo:NaN};gullAt=new O;lastGull=-1;wa={y:NaN,depth:0,wet:0};surface=`wood`;depth=0;aloft=!1;minVy=0;landedAt=-1;landK=.5;landDone=!0;secondAt=-1;constructor(){try{let e=JSON.parse(localStorage.getItem(Ov)??`{}`);typeof e.volume==`number`&&Number.isFinite(e.volume)&&(this.vol=Math.min(1,Math.max(0,e.volume))),typeof e.muted==`boolean`&&(this.mute=e.muted),typeof e.music==`boolean`&&(this.musicOn=e.music)}catch{}}get state(){return this.ctx?this.ctx.state:`off`}get muted(){return this.mute}get music(){return this.musicOn}get volume(){return this.vol}start(){if(this.ctx){this.ctx.state===`suspended`&&!document.hidden&&this.ctx.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=new e({latencyHint:`playback`});this.ctx=t;let n=this.engine=new Ev(t,t.destination,{lazy:!0});n.setVolume(0,t.currentTime,.01),this.applyVolume(kv/3),n.setMood(this.mood,t.currentTime),n.setMusic(this.musicOn,t.currentTime),n.gullPlacer=this.placeGull,this.musicPending=!0,document.addEventListener(`visibilitychange`,this.onVis),window.addEventListener(`shorewave`,this.onShore),t.state===`suspended`&&t.resume()}update(e,t){let n=this.ctx,r=this.engine;if(!n||!r||n.state!==`running`)return;let i=n.currentTime,a=this.world;a.speed=t?.speed??0,a.steer=t?.steer,t?.evening!==void 0&&(a.evening=t.evening),t?.night!==void 0&&(a.night=t.night),a.grass=tl.live?Math.min(1,Math.max(0,(tl.px-M(tl.pz)-4)/26)):0,a.slap=this.slapQ,this.slapQ=0,this.musicPending&&(this.musicPending=!1,r.startMusic(i,Av)),this.feet(i,t?.air??0,t?.vy??0),this.placed(i),r.tick(i,e,a)}setTimeOfDay(e){Iv(e)&&e!==this.mood&&(this.mood=e,this.ctx&&this.engine&&this.engine.setMood(e,this.ctx.currentTime))}setShore(e,t=0){this.world.shore=e,this.world.shorePan=t}setOpenWater(e){this.world.sea=e}setNearPier(e,t=0){this.world.pier=e,this.world.pierPan=t}setMotion(e){this.world.move=e}setInBoat(e){this.world.boat=+!!e,e||(this.world.throttle=0,this.world.boatSpeed=0)}setBoatThrottle(e){this.world.throttle=e}setBoatSpeed(e){this.world.boatSpeed=e}boatSlap(e=.6){this.slapQ=Math.max(this.slapQ,e)}footstep(e,t=.8){let n=this.ctx,r=this.engine;if(!n||!r)return;let i=n.currentTime,a=this.surface=this.ground(e);if(!this.landDone&&(this.aloft||i-this.landedAt<.2)){this.landDone=!0,this.secondAt=i,r.land(i+.005,a,this.aloft?Nv(this.minVy):this.landK,this.depth);return}r.footstep(i+.005,a,i-this.secondAt<.2?t*.45:t,this.depth)}trigger(e){this.ctx&&this.engine&&this.engine.trigger(e,this.ctx.currentTime+.02)}setMasterVolume(e){this.vol=Math.min(1,Math.max(0,Number.isFinite(e)?e:this.vol)),this.applyVolume(),this.save()}setMuted(e){this.mute=e,this.applyVolume(),this.save()}toggleMute(){return this.setMuted(!this.mute),this.mute}setMusic(e){this.musicOn=e,this.ctx&&this.engine&&this.engine.setMusic(e,this.ctx.currentTime),this.save()}toggleMusic(){return this.setMusic(!this.musicOn),this.musicOn}setPaused(e){this.ducked=e,this.applyVolume(.13)}musicKey(e){this.start(),e?this.toggleMute():this.mute?(this.setMuted(!1),this.musicOn||this.setMusic(!0)):this.toggleMusic()}unlock(){this.start();let e=this.ctx;if(!e)return!1;e.state!==`running`&&!document.hidden&&e.resume();try{let t=e.createBufferSource();t.buffer=e.createBuffer(1,1,e.sampleRate),t.connect(e.destination),t.start(0)}catch{}return e.state===`running`}bindKeys(e=window){let t=e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&e.code===`KeyM`&&this.musicKey(e.shiftKey)};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)}dispose(){document.removeEventListener(`visibilitychange`,this.onVis),window.removeEventListener(`shorewave`,this.onShore),clearTimeout(this.hideTimer),this.ctx?.close(),this.ctx=null,this.engine=null}ducked=!1;onShore=e=>{let t=e.detail,n=this.ctx;n&&this.engine&&n.state===`running`&&t&&this.engine.shoreWave(n.currentTime+.02,t.kind===`break`?`break`:`runup`,t.size,t.wave)};ground(e){if(this.depth=0,!tl.live)return e;let t=tl.px,n=tl.pz;if(e===`sand`||e===`wetsand`){let e=Kc(t,n,tl.t,oi(t,n),this.wa).depth;if(e>Mv)return this.depth=e,`water`}else if(e===`asphalt`&&t-M(n)>jv)return`stone`;return e}feet(e,t,n){let r=this.engine;t>=.5?(this.aloft||(this.aloft=!0,this.landDone=!1,this.minVy=n,n>.8&&r.takeoff(e+.005,this.surface,Math.min(1,n/3.5),this.depth)),this.minVy=Math.min(this.minVy,n)):this.aloft&&(this.aloft=!1,this.landedAt=e,this.landK=Nv(this.minVy)),!this.landDone&&!this.aloft&&e-this.landedAt>.15&&(this.landDone=!0,r.land(e,this.surface,this.landK,this.depth))}where(e,t,n,r){let i=e-tl.x,a=t-tl.y,o=n-tl.z,s=Math.max(.5,Math.sqrt(i*i+a*a+o*o));r.pan=(i*-tl.fz+o*tl.fx)/s,r.dist=s,r.back=Math.max(0,-(i*tl.fx+o*tl.fz)/s)}placed(e){let t=this.engine,n=this.cue,r=this.spot;for(;tl.take(n);){let i=e+.02+(n.at-tl.t);if(i>e-.05&&i<e+4){if(this.where(n.x,n.y,n.z,r),r.panTo=r.distTo=NaN,n.kind===1){let a=n.b>0?n.b:$g,o=((.5-n.a)%1+1)%1/a-e_*$g/a;o<0&&(o+=1/a),t.gullTakeoff(Math.max(e+.005,i+o),r,a/$g)}else(n.kind===2||n.kind===3)&&t.fishSplash(Math.max(e+.005,i),n.kind===3,r,n.a)}}}placeGull=(e,t)=>{let n=tl.gulls,r=this.gullAt;if(!n||!tl.live||n.voices<=0)return!1;for(let i=0;i<8;i++){let i=Math.floor(Math.random()*n.voices);if(i===this.lastGull)continue;let a=n.where(i,0,r);if(a===0||a===2&&Math.random()>.3||(this.where(r.x,r.y,r.z,t),t.dist>240))continue;let o=t.pan,s=t.dist,c=t.back;return n.where(i,e,r),this.where(r.x,r.y,r.z,t),t.panTo=t.pan,t.distTo=t.dist,t.pan=o,t.dist=s,t.back=c,t.perched=a===2,this.lastGull=i,!0}return!1};applyVolume(e=.08){this.ctx&&this.engine&&this.engine.setVolume(this.mute?0:this.ducked?this.vol*.03:this.vol,this.ctx.currentTime,e)}save(){try{localStorage.setItem(Ov,JSON.stringify({volume:this.vol,muted:this.mute,music:this.musicOn}))}catch{}}visibility(){let e=this.ctx;e&&this.engine&&(clearTimeout(this.hideTimer),document.hidden?(this.engine.setVolume(0,e.currentTime,.04),this.hideTimer=window.setTimeout(()=>void e.suspend(),250)):e.resume().then(()=>this.applyVolume(.3)))}},Fv=[`morning`,`noon`,`golden`,`sunset`,`dusk`,`night`],Iv=e=>Fv.includes(e),Lv={shore:30,shorePan:-.5,sea:0};function Rv(e,t,n,r){let i=e-M(t),a=Jr(t),o=Math.sign(a-i)||-1,s=Math.hypot(n,r)||1;return Lv.shore=Math.abs(i-a),Lv.shorePan=Math.max(-1,Math.min(1,-r/s*o)),Lv.sea=Math.max(0,Math.min(1,(a-i-12)/70)),Lv}var zv=class{skip;el;bar;intro=null;progress=0;constructor(e){this.skip=e,this.el=document.getElementById(`loader`),this.bar=this.el.querySelector(`.bar i`),e?this.el.classList.add(`quiet`):this.intro=new $h(this.el,qu())}advance(e,t){this.progress=Math.min(1,this.progress+e),this.bar.style.transform=`scaleX(${this.progress.toFixed(3)})`,this.intro&&(this.intro.progress=this.progress)}ready(e){this.progress=1,this.bar.style.transform=`scaleX(1)`,this.intro?.ready(),this.el.classList.add(`ready`),setTimeout(()=>this.intro?.stop(),1800);let t=t=>{removeEventListener(`pointerdown`,n),removeEventListener(`keydown`,r),e(t)},n=()=>t(!0),r=e=>{e.repeat||t(!1)};addEventListener(`pointerdown`,n),addEventListener(`keydown`,r)}dissolve(){this.el.classList.add(`gone`),setTimeout(()=>this.remove(),900)}remove(){this.intro?.stop(),this.el.remove()}};function Bv(e,t){document.body.innerHTML=``;let n=document.createElement(`div`);n.className=`fatal`;let r=document.createElement(`h2`);r.textContent=e;let i=document.createElement(`p`);i.textContent=t;let a=document.createElement(`button`);a.textContent=`Reload`,a.onclick=()=>location.reload(),n.append(r,i,a),document.body.appendChild(n)}var Vv=class{help;constructor(e,t=!0){this.help=document.createElement(`div`),this.help.className=`help`;for(let[e,t]of[[`W A S D`,`walk`],[`Shift`,`run · in the boat, full speed`],[`Space`,`jump`],[`mouse`,`look around`],[`F`,`into the boat / back onto the pier`],[`W S · A D`,`throttle · tiller`],[`V / C`,`boat cameras`],[`T`,`time of day`],[`M · Shift M`,`music · mute`],[`H`,`this card`]]){let n=document.createElement(`div`),r=document.createElement(`b`);r.textContent=e,n.append(r,document.createTextNode(t)),this.help.appendChild(n)}document.body.append(this.help),addEventListener(`keydown`,t=>{t.repeat||t.ctrlKey||t.metaKey||t.altKey||(t.code===`KeyT`?e.cycle():(t.code===`KeyH`||t.code===`F1`)&&(t.preventDefault(),this.help.classList.toggle(`on`)))})}},Hv=(e,t,n)=>new O(e,t,n),Uv={1:{name:`shoreline`,eye:Hv(M(40)-27,-1.15,40),look:Hv(M(40)-58,-2.4,4),fov:50},2:{name:`coast road`,eye:Hv(M(60)-1.6,1.6,60),look:Hv(V.x,1,V.z),fov:50},3:{name:`pier end`,eye:Hv(-92,-3+3.2,-192),look:Hv(30,6,-168),fov:50},4:{name:`lighthouse`,eye:Hv(-82,-1.7,74),look:Hv(Gr.x-6,8,Gr.z+12),fov:50},5:{name:`establishing`,eye:Hv(215,100,250),look:Hv(-90,2,-80),fov:46},6:{name:`road grazing`,eye:Hv(M(10)+.6,1.62,10),look:Hv(M(70)+.6,.9,70),fov:50},7:{name:`beach grazing`,eye:Hv(M(30)-13,-3+3.4,30),look:Hv(M(90)-15,-3+2.2,90),fov:50},8:{name:`bay to the hills`,eye:Hv(-150,-3+3.2,-40),look:Hv(60,22,-60),fov:55},9:{name:`bay to the north shore`,eye:Hv(-120,-3+3.2,110),look:Hv(80,24,150),fov:55},10:{name:`on the hill`,eye:Hv(M(-10)+70,$r(M(-10)+70,-10)+1.7,-10),look:Hv(M(30)+40,$r(M(30)+40,30)+.5,30),fov:55},11:{name:`beach to the island`,eye:Hv(M(-40)-16,-3+2.1,-40),look:Hv(V.x,3,V.z),fov:55},12:{name:`crest, onward`,eye:Hv(M(-60)+196,$r(M(-60)+196,-60)+1.7,-60),look:Hv(M(-40)+300,$r(M(-40)+300,-40)+2,-40),fov:55},13:{name:`crest, back to the bay`,eye:Hv(M(-60)+196,$r(M(-60)+196,-60)+1.7,-60),look:Hv(M(-90)+20,0,-90),fov:55},14:{name:`town lane`,eye:Hv(M(-178)+6,$r(M(-178)+6,-178)+1.65,-178),look:Hv(M(-188)+60,$r(M(-188)+60,-188)+3,-188),fov:55},15:{name:`dunes north`,eye:Hv(M(140)-15,-1.2,140),look:Hv(M(200)-14,-1.5,200),fov:55},17:{name:`steep climb`,eye:Hv(M(-181)+62,$r(M(-181)+62,-181)+4.5,-181),look:Hv(M(-181)+76,$r(M(-181)+76,-181)+.5,-181),fov:55},18:{name:`pier to the town`,eye:Hv(-62,-3+4.2,-193),look:Hv(20,14,-190),fov:50},19:{name:`lane top, down`,eye:Hv(M(-181)+63,$r(M(-181)+63,-181)+2.6,-180),look:Hv(M(-181)+30,$r(M(-181)+30,-181)-1,-181),fov:55},16:{name:`dunes south`,eye:Hv(M(-209)-9,-1.2,-209),look:Hv(M(-262)-14,-1.5,-262),fov:55}};function Wv(e){let t=Uv[Number(e.get(`shot`))]??null,n=e.get(`t`);return{shot:t,time:n!==null&&Number.isFinite(Number(n))?Number(n):null,hud:!t&&e.get(`hud`)!==`0`&&!e.has(`nohud`)}}function Gv(e,t){e.position.copy(t.eye),e.up.set(0,1,0),e.lookAt(t.look),e.fov!==t.fov&&(e.fov=t.fov,e.updateProjectionMatrix()),e.updateMatrixWorld()}function Kv(e){let t=e.get(`cam`);return t===`portrait`||t===`turn`||t===`walk`||t===`jump`||t===`boatseat`||t===`board`||t===`leave`||t===`stairs`||t===`stairwalk`?t:e.get(`pose`)===`wade`?`wade`:null}var qv=1.3,Jv=3.4,Yv={v:3.4,g:13,crouch:.13,period:1.4},Xv=.85,Zv=new O(-84.9,-.7,-202.4),Qv=new O(-91,-2.2,-196),$v=new O(-88,-.15,-199.4),ey=new O(-89.6,-1.75,-195.1),ty=(qi.z0+qi.z1)/2,ny=[[0,2.9,-88.4,-89.71],[4.4,7.4,-89.71,-91],[8.6,13.6,-91,-88.4]],ry=.4;function iy(e,t,n){let r=n/(t-ry),i=r/ry;if(e<=0)return[0,0];if(e>=t)return[n,0];if(e<ry)return[.5*i*e*e,i*e];if(e>t-ry){let r=t-e;return[n-.5*i*r*r,i*r]}return[.5*r*ry+r*(e-ry),r]}var ay=.14,oy=(e,t,n)=>new O(e,t,n),sy=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},cy=class{mode;explore;rider;boat;angle;dist;aimH;run;jumpY=0;head=new O;constructor(e,t,n,r,i){this.mode=e,this.explore=n,this.rider=r,this.boat=i,this.angle=Number(t.get(`a`)??0)*Math.PI/180,this.dist=Number(t.get(`d`)??(e===`jump`?3.8:3.1)),this.aimH=Number(t.get(`h`)??(e===`jump`?1.12:.87)),this.run=+(t.get(`run`)===`1`),e===`wade`&&(r.settleT=12),e===`walk`&&(r.settleT=6),e===`jump`&&(r.settleT=1),(e===`board`||e===`leave`||e===`stairs`||e===`stairwalk`)&&(r.settleT=2.5,r.settlePath=e=>(this.drive(e),n.foot))}get drives(){return this.mode!==`boatseat`}wadeX(e){let t=M(e)+Jr(e),n=t-30,r=t+10;for(let t=0;t<40;t++){let t=(n+r)/2;$r(t,e)<-3-ay?n=t:r=t}return(n+r)/2}drive(e){let t=this.explore;if(this.mode===`walk`){let n=this.run?Jv:qv,r=-50-n*e;t.drive(r,H.z-.85,Math.PI/2,n,n*e/Md(this.run,n)*Math.PI*2,e,this.run)}else if(this.mode===`jump`){t.drive(qp.x,qp.z,qp.yaw,0,0,e);let n=((e-12)%Yv.period+Yv.period)%Yv.period-Yv.crouch,r=2*Yv.v/Yv.g,i=t.foot;this.jumpY=0,n<0?(i.crouch=.8*sy((n+Yv.crouch)/Yv.crouch),[i.jumpT,i.jumpW]=Pd(n+Yv.crouch,0,!1,1,r)):n<r?(i.air=1,i.vy=Yv.v-Yv.g*n,this.jumpY=Yv.v*n-.5*Yv.g*n*n,this.rider.walker.position.y+=this.jumpY,[i.jumpT,i.jumpW]=Pd(-1,n,!0,0,r)):(i.crouch=.75*Math.exp(-(n-r)/.12)*sy((n-r)/.04),[i.jumpT,i.jumpW]=Pd(-1,0,!1,n-r,r))}else if(this.mode===`wade`){let n=6+Xv*e,r=this.wadeX(n),i=this.wadeX(n+.5),a=Math.atan2(-(i-r),-.5);t.drive(r,n,a,Xv,Xv*e/Md(0,Xv)*Math.PI*2,e)}else if(this.mode===`stairwalk`){let n=e-12,r=Md(0,.52),i=ny[0][2],a=0,o=Math.PI/2,s=0;for(let[e,t,r,c]of ny){if(n<e)break;let[l,u]=iy(n-e,t-e,Math.abs(c-r));i=r+Math.sign(c-r)*l,a=u,s+=l,o=c<r?Math.PI/2:-Math.PI/2}let c=sy((n-7.8)/.7);n>=ny[1][1]&&n<ny[2][0]&&(o=Math.PI/2-Math.PI*c),t.drive(i,ty,o,a,s/r*Math.PI*2,e)}else this.mode===`board`||this.mode===`stairs`?t.transitAt(`board`,e-12,e,qp.x,qp.z,qp.yaw):this.mode===`leave`?t.transitAt(`leave`,e-12,e):t.drive(qp.x,qp.z,qp.yaw,0,0,e)}camera(e){let t=this.rider,n=t.walker;t.headWorld(this.head);let r=this.mode===`boatseat`?this.boat.yaw:new De().setFromQuaternion(n.quaternion,`YXZ`).y,i=oy(-Math.sin(r),0,-Math.cos(r)),a=oy(Math.cos(r),0,-Math.sin(r)),o=n.position,s,c,l;switch(this.mode){case`portrait`:{let e=.42;s=this.head.clone().addScaledVector(i,.66*Math.cos(e)).addScaledVector(a,.66*Math.sin(e)).add(oy(0,.03,0)),c=this.head.clone().add(oy(0,-.035,0)).addScaledVector(a,.02),l=30,t.gazeTarget=s.clone();break}case`turn`:case`jump`:{let e=this.dist,n=i.clone().multiplyScalar(Math.cos(this.angle)).addScaledVector(a,Math.sin(this.angle)),r=o.clone().add(oy(0,-this.jumpY,0));s=r.clone().addScaledVector(n,e).add(oy(0,this.aimH+e/3.1*.15,0)),c=r.clone().add(oy(0,this.aimH,0)),l=36,t.gazeTarget=null;break}case`walk`:{let e=ia(o.x);s=oy(o.x-.25,e+.92,H.z+1.3),c=oy(o.x,e+.83,o.z),l=50;break}case`wade`:s=o.clone().addScaledVector(i,2.4).addScaledVector(a,2).add(oy(0,1.25,0)),c=o.clone().addScaledVector(i,-.4).add(oy(0,.45,0)),l=46;break;case`board`:case`leave`:s=Zv.clone(),c=Qv.clone().lerp(this.head,.35),l=40,t.gazeTarget=null;break;case`stairs`:s=$v.clone(),c=ey.clone().lerp(this.head,.2),l=40,t.gazeTarget=null;break;case`stairwalk`:s=oy(Math.min(-88.4,Math.max(-91,o.x))+.3,Math.max(o.y+.32,-2.3),-197.3),c=oy(o.x,o.y+.22,o.z),l=38,t.gazeTarget=null;break;default:s=this.head.clone().addScaledVector(i,1.55).addScaledVector(a,.95).add(oy(0,.12,0)),c=this.head.clone().add(oy(0,-.28,0)).addScaledVector(i,-.05),l=42}e.position.copy(s),e.up.set(0,1,0),e.lookAt(c),e.fov=l,e.near=.05,e.updateProjectionMatrix(),e.updateMatrixWorld()}},ly={board:`<path d="M3.5 14.5h17l-2.6 4.2H6.1z"/><path d="M12 14.5V4.2l5.8 7.6H12"/><path d="M12 7.6 8 11.8h4"/>`,ashore:`<path d="M7.6 4.6c1.6 0 2.3 1.6 2.1 3.7-.2 2-1 3.4-2.4 3.4s-2-1.5-1.9-3.4c.1-2.1.8-3.7 2.2-3.7z"/><path d="M6.2 13.3h2.6l-.3 2.4c-.1.9-.7 1.4-1.2 1.4s-1.1-.6-1.1-1.5z"/><path d="M16.4 8.6c1.6 0 2.3 1.6 2.1 3.7-.2 2-1 3.4-2.4 3.4s-2-1.5-1.9-3.4c.1-2.1.8-3.7 2.2-3.7z"/><path d="M15 17.3h2.6l-.3 2.4c-.1.9-.7 1.4-1.2 1.4s-1.1-.6-1.1-1.5z"/>`,time:`<path d="M3.5 17h17"/><path d="M7 17a5 5 0 0 1 10 0"/><path d="M12 6.2v2.2M5.6 9.2l1.5 1.5M18.4 9.2l-1.5 1.5M3.6 13.6h1.8M18.6 13.6h1.8"/>`,camera:`<rect x="3.5" y="7.5" width="17" height="11" rx="2.4"/><circle cx="12" cy="13" r="3.3"/><path d="M8.6 7.5l1.3-2.3h4.2l1.3 2.3"/>`,music:`<path d="M9.5 17.2V6.4l9-2v10.4"/><circle cx="7.4" cy="17.2" r="2.1"/><circle cx="16.4" cy="14.8" r="2.1"/>`,musicOff:`<path d="M9.5 17.2V6.4l9-2v10.4"/><circle cx="7.4" cy="17.2" r="2.1"/><circle cx="16.4" cy="14.8" r="2.1"/><path d="M4.5 4.5l15 15"/>`,stick:`<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="10.4" r="3.4"/>`,run:`<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="4.6" r="3"/><path d="M8.6 11.6h6.8M9.8 14.8h4.4"/>`,drag:`<path d="M4.5 12h15M16.5 9l3 3-3 3M7.5 9l-3 3 3 3"/>`,tap:`<circle cx="12" cy="12" r="2.6"/><path d="M12 4.6v2M12 17.4v2M4.6 12h2M17.4 12h2"/>`},uy=(e,t=``)=>`<svg class="${t}" viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,dy=`
.tc { position: fixed; inset: 0; z-index: 4; pointer-events: none; -webkit-user-select: none; user-select: none; touch-action: none; }
.tc-btn { position: absolute; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; pointer-events: auto; touch-action: none;
  background: rgba(248, 241, 226, 0.8); box-shadow: 0 6px 20px rgba(40, 28, 18, 0.2), 0 1px 3px rgba(40, 28, 18, 0.14);
  transition: opacity 0.6s ease, transform 0.14s ease, background 0.14s ease; -webkit-tap-highlight-color: transparent; }
.tc-btn svg, .tc-stick svg { width: 25px; height: 25px; fill: none; stroke: #3d342b; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.tc-btn.big { width: 64px; height: 64px; }
.tc-btn.big svg { width: 30px; height: 30px; }
.tc-btn.down { transform: scale(0.9); background: rgba(255, 251, 241, 0.96); }
.tc-btn.gone { opacity: 0; pointer-events: none; transform: scale(0.82); transition: opacity 0.12s ease, transform 0.12s ease; }
.tc-btn.hello { animation: tc-hello 2.4s ease-in-out 2; }
@keyframes tc-hello { 0%, 100% { box-shadow: 0 6px 20px rgba(40, 28, 18, 0.2), 0 0 0 0 rgba(255, 250, 236, 0.0); } 50% { box-shadow: 0 6px 20px rgba(40, 28, 18, 0.2), 0 0 0 9px rgba(255, 250, 236, 0.32); } }
.tc-act { right: calc(env(safe-area-inset-right) + 18px); top: calc(50% - 32px + (env(safe-area-inset-top) - env(safe-area-inset-bottom)) / 2); }
.tc-act.high { top: calc(env(safe-area-inset-top) + 82px); }
.tc-cam { right: calc(env(safe-area-inset-right) + 24px); bottom: calc(env(safe-area-inset-bottom) + 18px); }
.tc-mus { right: calc(env(safe-area-inset-right) + 16px); top: calc(env(safe-area-inset-top) + 14px); }
.tc-tod { right: calc(env(safe-area-inset-right) + 80px); top: calc(env(safe-area-inset-top) + 14px); }
.tc-stick { position: absolute; left: 0; top: 0; width: 116px; height: 116px; margin: -58px 0 0 -58px; border-radius: 50%;
  border: 1.5px solid rgba(255, 252, 244, 0.6); background: radial-gradient(closest-side, rgba(248, 241, 226, 0.22), rgba(248, 241, 226, 0.08));
  box-shadow: 0 4px 22px rgba(40, 28, 18, 0.12); opacity: 0.55; transition: opacity 0.5s ease; }
.tc-stick.held { opacity: 1; transition: opacity 0.12s ease; }
.tc-knob { position: absolute; left: 50%; top: 50%; width: 50px; height: 50px; margin: -25px 0 0 -25px; border-radius: 50%;
  background: rgba(248, 241, 226, 0.86); box-shadow: 0 4px 14px rgba(40, 28, 18, 0.22); display: grid; place-items: center; }
.tc-knob svg { width: 20px; height: 20px; opacity: 0.55; }
.tc-stick.rim .tc-knob { background: rgba(255, 246, 222, 0.96); }
.tc.dim .tc-btn:not(.gone):not(.tc-act) { opacity: 0.55; }
.tc.dim .tc-btn.down { opacity: 1; }
.tc.dim .tc-stick:not(.held) { opacity: 0.38; }
.tc.idle .tc-stick:not(.held) { opacity: 0.28; }
.tc-port { position: fixed; inset: 0; z-index: 9; display: none; place-items: center; background: var(--boot, #efe6d2); touch-action: none; }
.tc-port.on { display: grid; }
.tc-portrait .tc { visibility: hidden; }
.tc-port .card { display: grid; justify-items: center; gap: 10px; padding: 22px 24px 20px; border-radius: 16px; text-align: center; max-width: calc(100vw - 48px);
  background: rgba(248, 241, 226, 0.9); box-shadow: 0 8px 28px rgba(40, 28, 18, 0.22); color: #3d342b;
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif; }
.tc-port .card b { font-weight: 400; font-style: italic; font-size: 19px; letter-spacing: 0.03em; }
.tc-port .card span { font-size: 10.5px; letter-spacing: 0.12em; white-space: nowrap; text-transform: uppercase; color: #6a5a48; }
.tc-port svg { width: 58px; height: 58px; fill: none; stroke: #3d342b; stroke-width: 1.3; stroke-linecap: round; stroke-linejoin: round; animation: tc-turn 2.6s ease-in-out infinite; }
@keyframes tc-turn { 0%, 18% { transform: rotate(0deg); } 52%, 82% { transform: rotate(-90deg); } 100% { transform: rotate(0deg); } }
`,fy=!1;function py(){if(fy)return;fy=!0;let e=document.createElement(`style`);e.textContent=dy,document.head.append(e)}var my=46,hy=.12,gy=1.25,_y=240,vy=12,yy=3.5,by=class{d;root;looked=!1;stick;knob;btn;stickId=-1;sx=0;sy=0;lookId=-1;lx=0;ly=0;lookT=0;lookMoved=0;downBtn=new Map;idle=0;actKind=``;musicOn=null;lastTouchEnd=-1e9;enabled=!1;constructor(e){this.d=e,py();let t=this.root=document.createElement(`div`);t.className=`tc`,t.innerHTML=`<div class="tc-stick"><div class="tc-knob">${uy(ly.stick)}</div></div><div class="tc-btn big tc-act gone" data-b="act"></div><div class="tc-btn tc-cam gone" data-b="cam">${uy(ly.camera)}</div><div class="tc-btn tc-tod" data-b="tod">${uy(ly.time)}</div><div class="tc-btn tc-mus" data-b="mus"></div>`,document.body.append(t),this.stick=t.querySelector(`.tc-stick`),this.knob=t.querySelector(`.tc-knob`);let n=e=>t.querySelector(`[data-b="${e}"]`);this.btn={act:n(`act`),cam:n(`cam`),tod:n(`tod`),mus:n(`mus`)},this.restStick();let r={capture:!0,passive:!1};addEventListener(`pointerdown`,this.onDown,r),addEventListener(`pointermove`,this.onMove,r),addEventListener(`pointerup`,this.onUp,r),addEventListener(`pointercancel`,this.onUp,r),addEventListener(`lostpointercapture`,this.onUp,r),addEventListener(`click`,this.onClick,r),addEventListener(`blur`,()=>this.releaseAll()),document.addEventListener(`visibilitychange`,()=>document.hidden&&this.releaseAll()),addEventListener(`resize`,()=>this.restStick())}isTouch(e){return e.pointerType===`touch`||e.pointerType===`pen`}restStick(){if(this.stickId>=0)return;let e=Sy();this.place(e.left+10+58,innerHeight-e.bottom-6-58)}place(e,t){this.sx=e,this.sy=t,this.stick.style.transform=`translate(${e.toFixed(1)}px, ${t.toFixed(1)}px)`}onDown=e=>{if(!this.isTouch(e)||!this.enabled||(e.stopPropagation(),this.wake(),At()))return;let t=e.target?.closest?.(`.tc-btn`);if(t&&!t.classList.contains(`gone`)){e.preventDefault();let n=t.dataset.b;this.downBtn.set(e.pointerId,n),t.classList.add(`down`),this.press(n);return}let n=Sy();if(this.stickId<0&&e.clientX<n.left+(innerWidth-n.left-n.right)*.42){this.stickId=e.pointerId;let t=Math.min(Math.max(e.clientX,n.left+62),innerWidth*.5),r=Math.min(Math.max(e.clientY,n.top+62),innerHeight-n.bottom-62);this.place(t,r),this.stick.classList.add(`held`),this.moveStick(e.clientX,e.clientY)}else this.lookId<0&&(this.lookId=e.pointerId,this.lx=e.clientX,this.ly=e.clientY,this.lookT=performance.now(),this.lookMoved=0)};onMove=e=>{if(this.isTouch(e)&&this.enabled){if(e.stopPropagation(),e.pointerId===this.stickId)this.moveStick(e.clientX,e.clientY);else if(e.pointerId===this.lookId){let t=e.clientX-this.lx,n=e.clientY-this.ly;this.lx=e.clientX,this.ly=e.clientY,this.lookMoved+=Math.abs(t)+Math.abs(n),this.lookMoved>24&&(this.looked=!0),this.enabled&&(t||n)&&this.d.explore.lookBy(t*gy,n*gy)}else return;this.wake()}};onUp=e=>{if(!this.isTouch(e)||!this.enabled)return;e.stopPropagation(),this.lastTouchEnd=performance.now(),e.pointerId===this.stickId?this.releaseStick():e.pointerId===this.lookId&&(this.lookId=-1,e.type===`pointerup`&&this.enabled&&this.lookMoved<vy&&performance.now()-this.lookT<_y&&this.d.input.jumps++);let t=this.downBtn.get(e.pointerId);t&&(this.downBtn.delete(e.pointerId),this.btn[t].classList.remove(`down`))};onClick=e=>{if(!this.enabled)return;let t=e.pointerType;(t===`touch`||t===`pen`||t!==`mouse`&&performance.now()-this.lastTouchEnd<700)&&e.stopPropagation()};moveStick(e,t){let n=(e-this.sx)/my,r=(t-this.sy)/my,i=Math.hypot(n,r);i>1&&(n/=i,r/=i);let a=Math.min(1,i);this.knob.style.transform=`translate(${(n*my).toFixed(1)}px, ${(r*my).toFixed(1)}px)`;let o=this.d.input.stick,s=a>hy?(a-hy)/.88:0;o.x=a>1e-6?n/a*s:0,o.y=a>1e-6?-r/a*s:0,o.on=!0,this.stick.classList.toggle(`rim`,s>=cg)}releaseStick(){this.stickId=-1;let e=this.d.input.stick;e.x=e.y=0,e.on=!1,this.knob.style.transform=``,this.stick.classList.remove(`held`,`rim`),this.restStick()}releaseAll(){this.stickId>=0&&this.releaseStick(),this.lookId=-1;for(let e of this.downBtn.values())this.btn[e].classList.remove(`down`);this.downBtn.clear()}wake(){this.idle=0,this.root.classList.remove(`idle`)}press(e){let{explore:t,chase:n,tod:r,audio:i}=this.d;if(e===`act`)t.enabled&&t.pressF();else if(e===`cam`){if(t.mode!==`boat`)return;n.mode===`chase`&&!n.cinematic&&n.fpp<.5?n.toggle():n.cycle()}else e===`tod`?r.cycle():i.musicKey(!1)}update(e,t){this.idle+=e,this.idle>yy&&this.stickId<0&&this.lookId<0&&this.root.classList.add(`idle`),this.root.classList.toggle(`dim`,this.d.tod.preset===`dusk`||this.d.tod.preset===`night`);let n=t.nearBoat&&!t.aboard?`board`:t.aboard&&t.canAshore?`ashore`:``;if(n!==this.actKind){let e=this.btn.act;n&&(e.innerHTML=uy(n===`board`?ly.board:ly.ashore),e.setAttribute(`aria-label`,n===`board`?`board the boat`:`step ashore`),e.classList.remove(`hello`),e.offsetWidth,e.classList.add(`hello`)),e.classList.toggle(`gone`,!n),this.actKind=n}let r=t.boatBox,i=Sy(),a=innerWidth-i.right-18-64,o=innerHeight/2-32+(i.top-i.bottom)/2;this.btn.act.classList.toggle(`high`,!!r&&r.x<a+68&&a-4<r.x+r.w&&r.y<o+68&&o-4<r.y+r.h),this.btn.cam.classList.toggle(`gone`,!t.aboard);let s=this.d.audio.music&&!this.d.audio.muted;s!==this.musicOn&&(this.musicOn=s,this.btn.mus.innerHTML=uy(s?ly.music:ly.musicOff))}layout(){let e={},t=(t,n,r)=>{let i=n.getBoundingClientRect();e[t]={x:+i.x.toFixed(1),y:+i.y.toFixed(1),w:+i.width.toFixed(1),h:+i.height.toFixed(1),shown:r}},n=At();t(`stick`,this.stick,!n);for(let[e,r]of Object.entries(this.btn))t(e,r,!r.classList.contains(`gone`)&&!n);return e}},xy=null;function Sy(){xy||(xy=document.createElement(`div`),xy.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)`,document.body.append(xy));let e=getComputedStyle(xy);return{top:parseFloat(e.paddingTop)||0,right:parseFloat(e.paddingRight)||0,bottom:parseFloat(e.paddingBottom)||0,left:parseFloat(e.paddingLeft)||0}}var Cy=class{el;constructor(){py(),this.el=document.createElement(`div`),this.el.className=`tc-port`,this.el.innerHTML=`<div class="card"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="22" y="8" width="20" height="48" rx="4.5"/><path d="M29 13h6"/><circle cx="32" cy="50.5" r="1.6"/></svg><b>turn your phone sideways</b><span>the bay plays in landscape</span></div>`,document.body.append(this.el);let e=()=>{let e=At();this.el.classList.toggle(`on`,e),document.documentElement.classList.toggle(`tc-portrait`,e)};e(),addEventListener(`resize`,e),addEventListener(`orientationchange`,()=>setTimeout(e,60)),visualViewport?.addEventListener(`resize`,e)}get shown(){return this.el.classList.contains(`on`)}},wy=`
.bh-card, .bh-hint { position: fixed; z-index: 4; pointer-events: none; user-select: none;
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif; color: #3d342b;
  background: rgba(248, 241, 226, 0.88); box-shadow: 0 6px 24px rgba(40, 28, 18, 0.18), 0 1px 3px rgba(40, 28, 18, 0.12);
  opacity: 0; transition: opacity 1.1s ease, transform 1.1s ease; }
.bh-card { left: max(22px, 2.2vw); bottom: max(22px, 3vh); padding: 14px 20px 13px; border-radius: 12px;
  font-size: clamp(12px, 0.8vw, 15px); line-height: 1.7; transform: translateY(8px); }
.bh-card h3 { margin: 0 0 4px; font-weight: 400; font-style: italic; font-size: 1.08em; letter-spacing: 0.05em; color: #6a5a48; }
.bh-card .cols { display: grid; grid-template-columns: auto auto; gap: 0 26px; }
.bh-card div div { white-space: nowrap; }
.bh-card kbd, .bh-hint kbd { display: inline-block; min-width: 13px; margin-right: 6px; padding: 0 5px; border: 1px solid rgba(61, 52, 43, 0.55);
  border-radius: 4px; font: 400 0.84em/1.45 Georgia, serif; text-align: center; color: #3d342b; background: rgba(255, 252, 244, 0.7); }
.bh-hint { left: 50%; bottom: max(26px, 6vh); padding: 7px 16px 6px; border-radius: 999px; white-space: nowrap;
  font-size: clamp(12px, 0.82vw, 15px); font-style: italic; letter-spacing: 0.03em; transform: translate(-50%, 6px); }
.bh-card.on { opacity: 1; transform: none; }
.bh-hint.on { opacity: 1; transform: translate(-50%, 0); }
`,Ty=e=>`<kbd>${e}</kbd>`,Ey=`
.bh-touch.bh-card { left: 50%; top: auto; bottom: calc(env(safe-area-inset-bottom) + 12px); padding: 6px 15px 5px; border-radius: 14px; box-sizing: border-box;
  width: max-content; max-width: calc(100vw - 2 * (env(safe-area-inset-left) + 140px)); font-size: 11.5px; line-height: 1.55; transform: translate(-50%, 8px); }
.bh-touch.bh-card.on { transform: translate(-50%, 0); }
.bh-touch.bh-card .row { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 2px 13px; }
.bh-touch.bh-card .row > * { white-space: nowrap; }
.bh-touch.bh-card h3 { margin: 0; font-size: 1.04em; }
.bh-touch.bh-hint { font-size: 11.5px; max-width: calc(100vw - 2 * (env(safe-area-inset-right) + 136px)); white-space: normal; text-align: center; }
.bh-touch.bh-act, .bh-touch.bh-helm { top: calc(env(safe-area-inset-top) + 14px); bottom: auto; transform: translate(-50%, -6px); }
.bh-touch.bh-act.on, .bh-touch.bh-helm.on { transform: translate(-50%, 0); }
.bh-ico { display: inline-grid; place-items: center; width: 19px; height: 19px; margin-right: 7px; border-radius: 50%; vertical-align: -5px;
  border: 1px solid rgba(61, 52, 43, 0.4); background: rgba(255, 252, 244, 0.7); }
.bh-hint .bh-ico { margin: 0 3px; }
.bh-ico svg { width: 13px; height: 13px; fill: none; stroke: #3d342b; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
`,Dy=e=>`<span class="bh-ico">${uy(e)}</span>`,Oy=class{max;el;t=0;live=!1;done=!1;constructor(e,t,n){this.max=n,this.el=document.createElement(`div`),this.el.className=e,this.el.innerHTML=t,document.body.append(this.el)}show(){this.done||this.live||(this.live=!0,requestAnimationFrame(()=>this.el.classList.add(`on`)))}hide(){this.done||(this.done=!0,this.el.classList.remove(`on`),setTimeout(()=>this.el.remove(),1300))}get shown(){return this.live&&!this.done}tick(e){this.shown&&(this.t+=e,this.t>this.max&&this.hide())}},ky=class{el;on=!1;constructor(e,t=`bh-hint`){this.el=document.createElement(`div`),this.el.className=t,this.el.innerHTML=e,document.body.append(this.el)}set(e){e!==this.on&&(this.on=e,this.el.classList.toggle(`on`,e))}get shown(){return this.on}},Ay=class{touch;card;board;helm;ashore;t=0;walked=0;drove=0;constructor(e=!1){this.touch=e;let t=document.createElement(`style`);if(t.textContent=e?wy+Ey:wy,document.head.append(t),e){this.card=new Oy(`bh-card bh-touch`,`<div class="row"><h3>On foot</h3><span>${Dy(ly.stick)}walk</span><span>${Dy(ly.run)}run</span><span>${Dy(ly.drag)}look</span><span>${Dy(ly.tap)}hop</span></div>`,8),this.board=new ky(`tap ${Dy(ly.board)} to board the boat`,`bh-hint bh-touch bh-act`),this.helm=new Oy(`bh-hint bh-touch bh-helm`,`In the boat &middot; ${Dy(ly.stick)}drive &middot; ${Dy(ly.run)}full speed &middot; ${Dy(ly.camera)}views`,9),this.ashore=new ky(`tap ${Dy(ly.ashore)} to step ashore`,`bh-hint bh-touch bh-act`);return}this.card=new Oy(`bh-card`,`<h3>On foot</h3><div class="cols"><div><div>${Ty(`W`)}${Ty(`A`)}${Ty(`S`)}${Ty(`D`)}walk</div><div>${Ty(`Shift`)}run</div><div>${Ty(`Space`)}jump</div><div>${Ty(`F`)}board, by the boat</div></div><div><div>${Ty(`T`)}time of day</div><div>${Ty(`M`)}music</div><div>${Ty(`H`)}help</div></div></div>`,14),this.board=new ky(`press ${Ty(`F`)} to board the boat`),this.helm=new Oy(`bh-hint`,`${Ty(`W`)}/${Ty(`S`)} throttle &middot; ${Ty(`A`)}/${Ty(`D`)} steer &middot; ${Ty(`Shift`)} boost`,8),this.ashore=new ky(`press ${Ty(`F`)} to step ashore`),addEventListener(`keydown`,e=>{(e.code===`KeyH`||e.code===`F1`)&&this.card.hide()})}dispose(){this.card.hide(),this.helm.hide(),this.board.set(!1),this.ashore.set(!1);for(let e of[this.board,this.ashore])setTimeout(()=>e.el.remove(),1300);this.update=()=>{}}layout(){let e={},t=(t,n,r)=>{let i=n.getBoundingClientRect();e[t]={x:+i.x.toFixed(1),y:+i.y.toFixed(1),w:+i.width.toFixed(1),h:+i.height.toFixed(1),shown:r}};return t(`card`,this.card.el,this.card.shown),t(`boardHint`,this.board.el,this.board.shown),t(`ashoreHint`,this.ashore.el,this.ashore.shown),t(`helmHint`,this.helm.el,this.helm.shown),e}update(e,t){if(this.touch)return this.updateTouch(e,t);this.t+=e,this.t>.8&&this.card.show(),t.walking&&this.card.shown&&(this.walked+=e),this.walked>3&&(this.card.max=Math.min(this.card.max,this.card.t+1.5)),this.card.tick(e),this.board.set(t.nearBoat&&!t.aboard&&!(this.touch&&this.card.shown)),this.ashore.set(t.aboard&&t.canAshore),t.aboard&&t.driving&&!this.ashore.shown&&this.helm.show(),this.helm.shown&&(this.drove+=e,(this.drove>5||!t.aboard||this.ashore.shown)&&this.helm.hide()),this.helm.tick(e)}updateTouch(e,t){this.t+=e,this.t>.8&&!t.aboard&&this.card.show(),t.walking&&this.card.shown&&(this.walked+=e),this.walked>1.5&&t.looked&&(this.card.max=Math.min(this.card.max,this.card.t+1)),t.aboard&&this.card.shown&&this.card.hide(),this.card.tick(e),this.board.set(t.nearBoat&&!t.aboard&&!this.card.shown),t.aboard&&this.helm.show(),this.helm.shown&&(t.driving&&(this.drove+=e),(this.drove>6||!t.aboard)&&this.helm.hide()),this.helm.tick(e),this.ashore.set(t.aboard&&t.canAshore&&!this.helm.shown)}},jy={};function My(e,t){if(!Object.keys(jy).length){for(let t of[e.FLOAT,e.FLOAT_VEC2,e.FLOAT_VEC3,e.FLOAT_VEC4,e.INT,e.INT_VEC2,e.INT_VEC3,e.INT_VEC4,e.BOOL,e.BOOL_VEC2,e.BOOL_VEC3,e.BOOL_VEC4,e.UNSIGNED_INT,e.UNSIGNED_INT_VEC2,e.UNSIGNED_INT_VEC3,e.UNSIGNED_INT_VEC4])jy[t]=1;jy[e.FLOAT_MAT2]=2,jy[e.FLOAT_MAT3]=3,jy[e.FLOAT_MAT4]=4,jy[e.FLOAT_MAT2x3]=2,jy[e.FLOAT_MAT2x4]=2,jy[e.FLOAT_MAT3x2]=3,jy[e.FLOAT_MAT3x4]=3,jy[e.FLOAT_MAT4x2]=4,jy[e.FLOAT_MAT4x3]=4}return jy[t]??0}var Ny=(e,t)=>[e.SAMPLER_2D,e.SAMPLER_3D,e.SAMPLER_CUBE,e.SAMPLER_2D_SHADOW,e.SAMPLER_2D_ARRAY,e.SAMPLER_2D_ARRAY_SHADOW,e.SAMPLER_CUBE_SHADOW,e.INT_SAMPLER_2D,e.INT_SAMPLER_3D,e.INT_SAMPLER_CUBE,e.INT_SAMPLER_2D_ARRAY,e.UNSIGNED_INT_SAMPLER_2D,e.UNSIGNED_INT_SAMPLER_3D,e.UNSIGNED_INT_SAMPLER_CUBE,e.UNSIGNED_INT_SAMPLER_2D_ARRAY].includes(t);function Py(e){let t=new Map([[`GL_ES`,`1`],[`__VERSION__`,`300`],[`GL_FRAGMENT_PRECISION_HIGH`,`1`]]),n=[],r=[],i=()=>r.every(e=>e.active),a=e=>{let n=e.replace(/defined\s*\(\s*(\w+)\s*\)|defined\s+(\w+)/g,(e,n,r)=>t.has(n??r)?`1`:`0`);n=n.replace(/\b[A-Za-z_]\w*\b/g,e=>{let n=t.get(e)?.trim();return n===void 0?`0`:/^-?[\d.]+$/.test(n)?n:`1`});try{return!!Function(`return (${n});`)()}catch{return!1}};for(let o of e.split(`
`)){let e=o.match(/^\s*#\s*(\w+)\s*(.*)$/);if(!e){i()&&n.push(o);continue}let s=e[1],c=e[2].replace(/\/\*.*?\*\//g,``).replace(/\/\/.*$/,``).trim();if(s===`ifdef`||s===`ifndef`||s===`if`){let e=i(),n=s===`ifdef`?t.has(c.trim()):s===`ifndef`?!t.has(c.trim()):a(c);r.push({active:e&&n,taken:n,parent:e})}else if(s===`elif`){let e=r[r.length-1],t=!e.taken&&a(c);e.active=e.parent&&t,e.taken||=t}else if(s===`else`){let e=r[r.length-1];e.active=e.parent&&!e.taken,e.taken=!0}else if(s===`endif`)r.pop();else if(i()){if(s===`define`){let e=c.match(/^(\w+)(?:\s+(.*))?$/);e&&t.set(e[1],e[2]??``)}else s===`undef`&&t.delete(c.trim());n.push(o)}}return n.join(`
`)}function Fy(e){let t=Py(e),n=[],r=new Set;for(let e of t.matchAll(/(?<=^|[;{}])\s*((?:(?:flat|smooth|centroid|noperspective)\s+)*)(?:in|varying)\s+((?:lowp|mediump|highp)\s+)?(\w+)\s+(\w+)\s*(\[\s*\d+\s*\])?\s*;/gm)){let[,i=``,,a,o,s]=e;if(r.has(o))continue;r.add(o);let c=RegExp(`\\b${o}\\b`,`g`);if((t.match(c)??[]).length<2)continue;let l=s?Number(s.replace(/\D/g,``)):1,u=(/^mat4/.test(a)?4:/^mat3/.test(a)?3:/^mat2/.test(a)?2:1)*l;n.push({decl:`${i.trim()} out ${a} ${o}${s??``};`.trim(),name:o,rows:u})}return n}var Iy=``;function Ly(e,t,n){let r=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},i=e.createProgram(),a=r(e.VERTEX_SHADER,t),o=r(e.FRAGMENT_SHADER,n);e.attachShader(i,a),e.attachShader(i,o),e.linkProgram(i);let s=e.getProgramParameter(i,e.LINK_STATUS);return s||(Iy=`${e.getShaderInfoLog(a)??``} ${e.getShaderInfoLog(o)??``} ${e.getProgramInfoLog(i)??``}`.replace(/\s+/g,` `).slice(0,240)),e.deleteShader(a),e.deleteShader(o),s?i:(e.deleteProgram(i),null)}function Ry(e,t){let n=0,r=0,i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;a++){let i=e.getActiveUniform(t,a);Ny(e,i.type)?r+=i.size:n+=My(e,i.type)*i.size}return{vectors:n,samplers:r}}var zy=`#version 300 es
precision highp float;
out vec4 o_;
void main(){ o_ = vec4(0.0); }`;function By(e){let t=e.getContext(),n=[];for(let r of e.info.programs??[]){let e=r.program,i=t.getAttachedShaders(e)??[],a=i.find(e=>t.getShaderParameter(e,t.SHADER_TYPE)===t.VERTEX_SHADER),o=i.find(e=>t.getShaderParameter(e,t.SHADER_TYPE)===t.FRAGMENT_SHADER);if(!a||!o)continue;let s=t.getShaderSource(a)??``,c=t.getShaderSource(o)??``,l=Ly(t,s,zy),u=l?Ry(t,l):null;l&&t.deleteProgram(l);let d=Fy(c),f=Ly(t,`#version 300 es\nprecision highp float;\nprecision highp int;\n${d.map(e=>e.decl).join(`
`)}\nvoid main(){ gl_Position = vec4(0.0); }`,c),p=f?Ry(t,f):null;f&&t.deleteProgram(f);let m=d.reduce((e,t)=>e+t.rows,0),h=[];u?(u.vectors>256&&h.push(`vertex uniforms ${u.vectors} > 256`),u.samplers>16&&h.push(`vertex samplers ${u.samplers} > 16`)):h.push(`vertex stage did not relink`),p?(p.vectors>224&&h.push(`fragment uniforms ${p.vectors} > 224`),p.samplers>16&&h.push(`fragment samplers ${p.samplers} > 16`)):h.push(`fragment stage did not relink: ${Iy}`),m>15&&h.push(`varyings ${m} > 15`),(u?.samplers??0)+(p?.samplers??0)>32&&h.push(`combined samplers > 32`),n.push({name:r.name||``,vertex:u,fragment:p,varyings:m,over:h})}return{programs:n,max:{vertexVectors:Math.max(0,...n.map(e=>e.vertex?.vectors??0)),fragmentVectors:Math.max(0,...n.map(e=>e.fragment?.vectors??0)),varyings:Math.max(0,...n.map(e=>e.varyings)),vertexSamplers:Math.max(0,...n.map(e=>e.vertex?.samplers??0)),fragmentSamplers:Math.max(0,...n.map(e=>e.fragment?.samplers??0)),programs:n.length},over:n.filter(e=>e.over.length)}}var Vy={[b]:1,[w]:1,[ue]:2,[se]:4,[re]:4,[ge]:4,[Ve]:2,[Re]:2},Hy={[d]:4,[ee]:2,[Ge]:1,[We]:1,[Ae]:1};function Uy(e,t,n){let r=new Set,i=0,a=0,o=0,s=0,c=``,l=e=>{if(!e||r.has(e))return;r.add(e);let t=e.image,n=t?.width??0,a=t?.height??0;Math.max(n,a)>s&&(s=Math.max(n,a),c=e.name||e.constructor.name),i+=n*a*(Hy[e.format]??4)*(Vy[e.type]??1)*(e.generateMipmaps?4/3:1)};for(let e of t){let t=e.textures.length,n=Math.max(1,e.samples);for(let t of e.textures){r.add(t);let i=(Hy[t.format]??4)*(Vy[t.type]??1);a+=e.width*e.height*i*(e.samples>0?n+1:1),Math.max(e.width,e.height)>s&&(s=Math.max(e.width,e.height),c=t.name||`render target`)}(e.depthBuffer||e.depthTexture)&&(a+=e.width*e.height*4*(e.samples>0?n+1:1)*(t>0)),e.depthTexture&&r.add(e.depthTexture)}for(let e of n)l(e);let u=new Set;e.traverse(e=>{let t=e,n=t.geometry;if(n?.attributes)for(let e of[...Object.values(n.attributes),n.index]){let t=e?.array;t&&!u.has(t.buffer)&&(u.add(t.buffer),o+=t.byteLength)}let r=e;r.isInstancedMesh&&!u.has(r.instanceMatrix.array.buffer)&&(u.add(r.instanceMatrix.array.buffer),o+=r.instanceMatrix.array.byteLength);let i=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let e of i){let t=e.uniforms;if(t)for(let e of Object.values(t))e?.value?.isTexture&&l(e.value)}});let d=e=>+(e/1048576).toFixed(1);return{renderTargetsMB:d(a),texturesMB:d(i),geometryMB:d(o),totalMB:d(a+i+o),largestTexture:s,largestTextureName:c}}var Wy=new URLSearchParams(location.search),Gy=Wv(Wy),Ky=Gy.shot,qy=Wy.has(`autoplay`)&&Wy.get(`autoplay`)!==`0`,Jy=Ky?null:Kv(Wy),Yy=Wy.get(`boat`)===`1`||Jy===`boatseat`,Xy=Yy&&!Ky&&Gy.time!==null,Zy=!!Ky||!!Jy||Wy.has(`skipintro`)&&Wy.get(`skipintro`)!==`0`,Qy=!Ky&&!Yy&&Zy&&!qy&&Gy.time!==null,$y=!!Jy&&Gy.time!==null,eb=!!Ky||Xy||Qy||$y,tb=Wy.get(`hints`)===`1`||!Zy&&!qy&&!Yy&&Gy.time===null&&!navigator.webdriver&&!Wy.has(`cam`)&&!Wy.has(`shot`),nb=null,rb=0,ib=!Ky&&!Jy&&!Yy&&!qy,ab=null,ob=!1,sb=.04,cb=.2,lb=.2,ub=.5,db=.06;if(!document.createElement(`canvas`).getContext(`webgl2`))throw Bv(`This browser can't draw the bay`,`Bay Ride needs WebGL 2. Try an up-to-date Chrome, Edge, Firefox or Safari, and check that hardware acceleration is turned on.`),Error(`WebGL2 unavailable`);var Z;try{Z=new r({antialias:!1,powerPreference:`high-performance`,stencil:!1,preserveDrawingBuffer:!!Ky})}catch(e){throw Bv(`The graphics couldn't start`,`Your browser refused to create a WebGL 2 context. Closing other 3D tabs or restarting the browser usually helps.`),e}if(Z.domElement.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),Bv(`The graphics took a break`,`The GPU reset or the browser reclaimed the 3D context. Reload to keep going.`)}),Z.domElement.addEventListener(`webglcontextrestored`,()=>location.reload()),Wy.has(`gpu`)){let e=Z.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`);console.info(`[gpu]`,t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):`unknown`)}var fb=xt(Z.getContext()),pb=fb.halfFloat?ue:b,mb=fb.halfFloat?fb.samplesHalf:fb.samples8,hb=e=>mb>0?Math.min(e,mb):e;Z.setPixelRatio(Math.min(devicePixelRatio,k.dpr)),Z.setSize(innerWidth,innerHeight),Z.autoClear=!0,Z.info.autoReset=!1,Z.outputColorSpace=ie,document.body.appendChild(Z.domElement),A.uLeafTex.value=Jn(Z);{let e=new be(new Uint8Array([0,0,0,0]),1,1);e.needsUpdate=!0,A.uSignTex.value=e}var gb=new zv(Zy);gb.advance(sb),ht.touch&&Tt();var _b=ht.phone?new Cy:null,vb=[],yb=performance.now(),bb=()=>new Promise(e=>{let t=setTimeout(e,120);requestAnimationFrame(()=>setTimeout(()=>(clearTimeout(t),e()),0))});async function xb(e,t,n){let r=performance.now(),i=n();return vb.push([e,Math.round(performance.now()-r)]),gb.advance(t),await bb(),i}await bb();var Sb=wu();if(Wy.has(`seafail`))for(let e of Sb.children)e.material.fragmentShader+=`
#error forced sea failure (?seafail)
`;{let e=new _e(1,1,{type:pb}),t=new Oe;Z.setRenderTarget(e),Z.compile(Sb,t),k.singlePass||(Sn(Sb),Z.compile(Sb,t),Cn()),Z.setRenderTarget(null),e.dispose()}await bb();var Cb=new ve,wb=await Ou.build(bb,(e,t)=>{vb.push([e,Math.round(t)]),gb.advance(cb*.5/12)});Cb.add(wb.root);{let e=performance.now();await Gl(bb),vb.push([`the sea`,Math.round(performance.now()-e)]),gb.advance(cb*.15)}Cb.add(Sb);var Tb=new Yl;wb.root.add(Tb.group);var Eb=await xb(`the sky`,cb*.25,()=>new Mu);Cb.add(Eb.group,Eb.far,Eb.motes);var Db=await xb(`the rider`,cb*.1,()=>Gf.load());An(Db.walker,3,2),Db.walker.traverse(e=>{e.userData.noCast&&e.layers.disable(3),e.userData.shadowProxy&&e.layers.set(4);let t=e.geometry,n=t?.attributes.skinIndex;n&&!(n.array instanceof Float32Array)&&!n.normalized&&t.setAttribute(`skinIndex`,new f(Float32Array.from(n.array),n.itemSize))}),Cb.add(Db.walker);var Q=new bm(wb);Cb.add(Q.root);var Ob=new ba;Cb.add(Ob.group);var kb=new O,Ab=new O;function jb(){Q.model.root.updateMatrixWorld(!0);let e=Q.model.root.matrixWorld;kb.set(0,.84,Cp+.12).applyMatrix4(e),Ab.set(-.6,.52,wp-.2).applyMatrix4(e),Ob.update(kb,Ab,Q.mode===`idle`&&Math.hypot(Q.x-Kp.x,Q.z-Kp.z)<2.5)}var Mb=new Om(Q);Cb.add(Mb.mesh);var Nb={y:NaN,normal:new O,depth:0,wet:0},Pb=new Dd((e,t,n)=>Qc(e,t,n??cx,$r(e,t),Nb));if(Cb.add(Pb.group),Yy&&(Q.mode=`scripted`),Q.update(0,Gy.time??0,null),!Wy.has(`nospec`))for(let e of[wb.root,Db.walker,Q.root,Ob.group])Kt(e);var Fb=new jn(k.shadow,55),Ib=new Mn(Fb.mat,k.charShadow);Ib.hatMat=qf;var Lb=new O,Rb=k.refl[0],zb=new Nn(Math.floor(innerWidth*Rb),Math.floor(innerHeight*Rb),hb(k.refl[2]),pb),Bb=new pp(innerWidth/innerHeight),Vb=Wy.get(`cam`);Vb===`fpp`?Bb.fpp=1:Vb===`boat`?Bb.mode=`chase`:Vb&&!Jy&&(Bb.mode=Vb);var Hb=new kn(Z,innerWidth,innerHeight,{kuwahara:Wy.get(`kuwahara`)!==`0`&&k.paint>0,msaa:hb(Number(Wy.get(`msaa`)??k.msaa)),res:k.res,budget:k.budget,bloom:k.bloom,fineLines:k.fineLines,colorType:pb});k.singlePass&&(Hb.singlePass=!0),Hb.paint&&!Wy.has(`paint`)&&(Hb.paint.strength=k.paint);var Ub=new Zn(Z,Wy.has(`prof`),Wy.get(`prof`)===`fill`);Hb.prof=Ub;var Wb=Ku(Wy.get(`tod`)??Wy.get(`time`))??`golden`,Gb=new Ju(Hb,Fb,Wb,Wy.get(`timelapse`)===`1`);new Vv(Gb,!Ky&&Gy.hud),Ky&&(Gv(Bb.cam,Ky),Db.walker.visible=!1);{let e=performance.now(),t=0,n=[Sb,...wb.root.children,Eb.far,Eb.group,Eb.motes,Db.walker,Q.root,Mb.mesh,Ob.group,Pb.group],r=[Fb,Ib,...Ib.hatPass];await Fn(Z,Cb,Bb.cam,Hb,r,n,e=>{gb.advance((e-t)*lb),t=e},bb,(e,t)=>vb.push([e,Math.round(t)])),vb.push([`compile`,Math.round(performance.now()-e)]);let i=performance.now();await In(Z,Cb,Bb.cam,Hb,r,n,zb.rt,e=>{let t=performance.now();vb.push([`draw${e}`,Math.round(t-i)]),i=t,gb.advance(ub/n.length)},bb);let a=Sb.children,o=e=>Z.properties.get(e).currentProgram?.diagnostics?.runnable===!1;if(a.some(e=>o(e.material))){console.warn(`[sea] the sea's shader failed on this GPU: plain painted water instead`);for(let e of a)e.material=Zu(e.material);Z.setRenderTarget(Hb.mrt),Z.compile(Sb,Bb.cam,Cb),k.singlePass||(Sn(Sb),Z.compile(Sb,Bb.cam,Cb),Cn()),Z.setRenderTarget(null)}}var Kb=new Pv;(ht.touch||navigator.maxTouchPoints>0)&&Et(()=>(ht.phone&&Dt(),Kb.unlock()));var qb=new lg(()=>Kb.start(),()=>{$.onFoot||Bb.toggle()});Kb.bindKeys();var $=new Lh(wb,Db,Bb,Kb,Z.domElement);Bb.clear=$,Bb.mouseLook=!qy&&!Ky&&!Yy,$.lockAboard=!qy&&!Ky&&!Yy,$.boat=Q,new sg($,Gb,Z.domElement);{let e=e=>(Wy.get(e)??``).split(`,`).filter(e=>e.trim()!==``).map(Number).filter(Number.isFinite),[t=qp.x,n=qp.z,r=qp.yaw]=e(`spawn`),[i=qp.orbit[0],a=qp.orbit[1],o=qp.orbit[2]]=e(`orbit`);$.spawn(t,n,r,i,a,o)}qy&&($.autoWalk={dx:1,dz:0,run:!1}),Db.ground=(e,t,n)=>wb.groundAt(e,t,n),Db.onPlant=(e,t,n,r,i,a,o)=>{Pb.plant(e,t,n,r,i,a,o),$.footfall()},Db.onSettle=()=>Pb.clear();var Jb=Jy?new cy(Jy,Wy,$,Db,Q):null;Jb?.drives&&($.lookAround=!1);var Yb=[new O,new O],Xb=!1;Q.onSlap=e=>Kb.boatSlap(e*.8),Yy&&($.seatInBoat(),$.lookAround=!1,Db.walker.visible=!0);var Zb={x:0,z:0,yaw:0,speed:0,lean:0,boat:{y:0,roll:0}},Qb=Z.domElement,$b=()=>{try{Qb.requestPointerLock()?.catch?.(()=>{})}catch{}};Qb.addEventListener(`click`,()=>{xx&&!bx&&!qy&&!Ky&&document.pointerLockElement!==Qb&&$b()}),addEventListener(`pointermove`,e=>{document.pointerLockElement===Qb&&!$.onFoot&&Bb.lookBy(e.movementX,e.movementY)});function ex(e=innerWidth,t=innerHeight){Z.setSize(e,t),Bb.cam.aspect=e/t,Bb.cam.updateProjectionMatrix(),Hb.setSize(e,t),zb.setSize(Math.floor(e*Rb),Math.floor(t*Rb))}var tx=innerWidth,nx=innerHeight;ht.phone?Ot((e,t)=>{At()||e===tx&&t===nx||(tx=e,nx=t,ex(e,t))}):addEventListener(`resize`,()=>ex());var rx=0,ix=0,ax=0,ox=[],sx=performance.now(),cx=Gy.time??0,lx=0,ux=new qc,dx=new O,fx=new O,px=new T,mx={t:0,dt:0,birds:1,night:0},hx=8,gx=.45,_x=document.getElementById(`fade`),vx=0,yx=0,bx=!1,xx=!1;function Sx(){ht.phone&&Hb.restartAdaptive(k.res[0]),tb&&(nb=new Ay(ht.touch),ob=ht.touch),ib&&Ct(()=>{nb&&!ob&&(nb.dispose(),nb=new Ay(!0),ob=!0),ab??=new by({input:qb,explore:$,chase:Bb,tod:Gb,audio:Kb}),ab.enabled=!0})}var Cx=0,wx=Wy.has(`gpums`)&&!Hb.adaptive&&!Ub.on?new Qn(Z,Wy.get(`gpums`)!==`raw`):null;function Tx(e,t){Ub.on&&Ub.frameStart();let n=wx?.begin()??null;Bb.cam.getWorldDirection(fx);let r=Math.hypot(fx.x,fx.z)||1;if(Ky){let e=Math.min(40,Ky.eye.distanceTo(Ky.look));dx.set(Ky.eye.x+fx.x/r*e,0,Ky.eye.z+fx.z/r*e)}else dx.set(e+fx.x/r*22,0,t+fx.z/r*22);Z.info.reset();let i=Ub.on?Ub:null;i?.begin(`shadow`,Z),++Cx%k.shadowEvery===0&&Fb.update(Z,Cb,dx),i?.end(`shadow`,Z),Lb.copy(Db.walker.position).y+=.85,i?.begin(`charShadow`,Z),Ib.update(Z,Cb,Lb,Fb.dir??A.uSunDir.value,Db.walker.visible),i?.end(`charShadow`,Z),wb.beam.update(cx,Bb.cam.position);let a=A.uStars.value;A.uStars.value=0,px.copy(A.uMoonCol.value),A.uMoonCol.value.setScalar(0);let o=1-He.smoothstep(Bb.cam.position.distanceTo(Q.root.position),40,100);i?.begin(`reflection`,Z),zb.update(Z,Cb,Bb.cam,-3+o*(Q.waterH- -3)),i?.end(`reflection`,Z),A.uStars.value=a,A.uMoonCol.value.copy(px),Hb.setNear(Bb.cam.near),Ax?.active?Ax.draw():Hb.render(Cb,Bb.cam,cx),wx?.end(n)}var Ex=Wy.has(`progwarn`),Dx=-1,Ox=!0;addEventListener(`visibilitychange`,()=>Ox=!0);function kx(e){let t=Z.info.programs??[];if(Dx>=0&&t.length>Dx){let e=t.slice(Dx).map(e=>e.name||e.cacheKey.slice(0,48));console.warn(`[shader] ${t.length-Dx} program(s) compiled during play at t=${cx.toFixed(2)} (${$.mode}, ${Gb.preset}): ${e.join(`, `)}`)}Dx=t.length,!Ox&&!bx&&e>250&&document.visibilityState===`visible`&&console.warn(`[frame] ${Math.round(e)} ms stall at t=${cx.toFixed(2)} (${$.mode}, ${Gb.preset}, ${Z.info.render.calls} draws)`),Ox=bx}var Ax;function jx(e){if(bx||Ax?.active&&!Ax.begin(e))return;if(Ax?.active&&(Object.assign(qb.stick,{on:!0,x:$.onFoot?Ax.x:Ax.drive,y:$.onFoot?Ax.y:Ax.thrust}),Ax.pressed&&($.onFoot?qb.jumps++:$.pressF())),xx&&!Ax?.active&&At()){sx=e;return}let t=performance.now(),n=e-sx,r=Math.max(0,n/1e3);if(sx=e,r>.1&&(r=.1),vx<hx)vx++,r=0,gb.advance(db/hx);else if(Zy&&_x.style.display!==`none`){yx+=r;let e=eb?1:Math.min(1,yx/gx);_x.style.opacity=String(1-e*e*(3-2*e)),e>=1&&(_x.style.display=`none`)}let i=Gy.time===null?r:0;cx+=i,A.uTime.value=cx,$.enabled=xx&&!bx&&!Ky&&!Yy,Yy||(Q.mode=$.inBoat?`driven`:`idle`),Q.update(i,cx,$.inBoat?qb:null),Mb.update(cx),jb();let a=Yy||$.inBoat;Ky&&Yy&&$.update(0,qb,cx),Jb?.drives?Jb.drive(cx):Ky||$.update(i,qb,cx);let o=$.playerX,s=$.playerZ,c=$.onFoot;if((nb||ab)&&(rb+=i,rb>.2)){let e=$.boat,t={walking:c&&Math.abs($.speed)>.4,nearBoat:$.nearBoat,aboard:$.inBoat,driving:$.inBoat&&!!e&&Math.abs(e.throttle)>.2,canAshore:$.canStepAshore,looked:ab?.looked??!1,boatBox:ab?Px(Q.root,120):null};nb?.update(rb,t),ab?.update(rb,t),rb=0}if((!Ky||Yy)&&Db.update(i,$.foot),eb&&!Xb&&!Ky&&(Pb.resolve(cx),Xb=!0),!Ky){let e=c&&$.mode===`walk`;if(e)for(let e=0;e<2;e++)Db.footWorld(e,Yb[e]);Pb.update(cx,i,e?Yb:null)}if(a&&(Zb.x=Q.x,Zb.z=Q.z,Zb.yaw=Q.yaw,Zb.speed=Q.u,Zb.lean=-Q.roll*.8,Zb.boat.y=Q.y,Zb.boat.roll=Q.roll),Ky?Gv(Bb.cam,Ky):Jb?Jb.camera(Bb.cam):c&&Bb.mode!==`custom`?$.updateCamera(i,Bb.cam):Bb.update(i,Zb,cx,Db),Eb.follow(Bb.cam.position),Cu(Bb.cam.position),Tb.update(cx),mx.t=cx,mx.dt=i,mx.birds=Gb.birds,mx.night=Gb.night,wb.update(mx,Bb.cam,o,s),Gb.update(r),ux.update(cx,M(s)+Jr(s),s),Kb.state===`running`){Bb.cam.getWorldDirection(fx);let e=Rv(o,s,fx.x,fx.z);if(Kb.setShore(e.shore,e.shorePan),Kb.setOpenWater(e.sea),Kb.setTimeOfDay(Gb.preset),Kb.setInBoat(a),a)Kb.setBoatThrottle(Q.throttle),Kb.setBoatSpeed(Math.abs(Q.u)),Kb.setMotion(Math.hypot(Q.u,Q.v)),Kb.setNearPier(Math.max(0,1-Math.hypot(Q.x-Kp.x,Q.z-Kp.z)/18));else{Kb.setMotion(void 0);let e=Q.hullDistance(o,s),t=Math.hypot(Q.x-o,Q.z-s),n=t>.5?Math.max(-1,Math.min(1,((Q.x-o)*-fx.z+(Q.z-s)*fx.x)/t)):0,r=wb.overWater(o,s,.5)?.55:0;Kb.setNearPier(Math.max(r,1-e/14),n)}Kb.update(i,{speed:a?0:$.foot.speed,steer:Math.max(-1,Math.min(1,$.foot.turn/2)),evening:Gb.evening,night:Gb.night,air:$.foot.air,vy:$.foot.vy})}if(Tx(o,s),Ub.poll(),wx&&xx&&wx.cpu(performance.now()-t),Ex&&xx&&kx(n),rx++,ix+=r,ix>=1&&(ax=rx/ix,ox.push(Math.round(ax)),ox.length>3600&&ox.splice(0,ox.length-3600),rx=0,ix=0),xx&&eb&&++lx===6&&(Hb.warmSmaa(),window.__ready=!0),vx===hx&&!xx){if(xx=!0,Ky||(Ax=ot(l,Z,Cb,Bb.cam,{resolution:.58,title:`海湾航标|Bay beacon`,sides:6,colors:[`#092c43`,`#6ed8e8`,`#fff0cc`],icon:`M-38 6 L38 6 L25 22 H-24 Z M0 1 V-34 L28 -1 Z M-7 -26 L-7 -1 H-27 Z M-36 30 Q-26 24 -12 30 T12 30 T36 30`,hint:`右捏前进 · 看向航向 · 左捏跳跃或下船|R move · Look to steer · L jump or disembark`,enter(){Kb.start(),bx&&(bx=!1,sx=performance.now(),gb.remove(),Sx())},release(){Object.assign(qb.stick,{on:!1,x:0,y:0})},actions:[[`上下船|Board / exit`,()=>$.pressF()],[`船上视角|Boat view`,()=>Bb.toggle()],[`换时辰|Time`,()=>Gb.set(zu[(zu.indexOf(Gb.preset)+1)%zu.length],!0)]]})),Hb.warmSmaa(),vb.push([`total`,Math.round(performance.now()-yb)]),Zy)gb.remove(),Sx();else{_x.style.display=`none`,bx=!0,ht.phone&&Hb.restartAdaptive(k.res[0]),gb.ready(e=>{Kb.start(),!qy&&e&&!ht.touch&&$b(),bx=!1,sx=performance.now(),gb.dissolve(),Sx()});return}}if(eb&&window.__ready&&Gy.time!==null){Z.setAnimationLoop(null);return}}if(Wy.get(`timelapse`)!==`1`){let e=performance.now();zb.every=1;for(let e of zu)Gb.set(e,!0),Gb.update(0),Tx($.playerX,$.playerZ),await bb();zb.every=k.refl[1],Gb.set(Wb,!0),Gb.update(0),vb.push([`presets`,Math.round(performance.now()-e)])}Z.setAnimationLoop(jx),window.__ready=!1,window.__ride={renderer:Z,scene:Cb,camera:Bb.cam,rider:Db,explore:$,gaitCycle:Md,bay:wb,audio:Kb,post:Hb,prof:Ub,tod:Gb,bootLog:vb,fpsLog:ox,get fps(){return ax},get ready(){return vx>=hx},get waiting(){return bx},get time(){return cx},get timeOfDay(){return Gb.preset},setTime(e,t=!1){Gb.set(e,t)},get water(){return Gb.water},shore:{seaLevel:-3,eta:(e,t,n)=>Gc(e,t,n??cx),waterAt:(e,t,n,r)=>Kc(e,t,n??cx,$r(e,t),r)},sea:{seaLevel:-3,height:(e,t,n)=>Xc(e,t,n??cx),normal:(e,t,n)=>Zc(e,t,n??cx),sample:(e,t,n,r)=>Qc(e,t,n??cx,$r(e,t),r)},setCam(e){Bb.fpp=+(e===`fpp`),Bb.mode=e===`fpp`||e===`tpp`?`chase`:e},get player(){return{x:$.x,y:$.y,z:$.z,yaw:$.yaw,speed:$.speed,mode:$.mode,spawn:qp}},standAt(e,t,n){$.standAt(e,t,n)},get footMode(){return $.mode},get boat(){return{x:Q.x,z:Q.z,y:Q.y,yaw:Q.yaw,speed:Q.u,slip:Q.v,pitch:Q.pitch,roll:Q.roll,throttle:Q.throttle,mode:Q.mode,aboard:$.inBoat,berth:Kp}},seaProbe(e=32,t=18){let n=Bb.cam;n.updateMatrixWorld();let r=n.position,i=new O,a=[],o=[[new O($.playerX,$.y+.9,$.playerZ),1.3],[Q.root.position.clone(),3.4]];($.inBoat||Yy)&&o[0][0].copy(Q.root.position);for(let s=0;s<t;s++)for(let c=0;c<e;c++){let l=(c+.5)/e,u=(s+.5)/t;if(i.set(l*2-1,1-u*2,.5).unproject(n).sub(r).normalize(),i.y>-.001)continue;let d=(-3-r.y)/i.y;if(d<=0||d>1800)continue;let f=r.x+i.x*d,p=r.z+i.z*d;if($r(f,p)>-4||wb.overWater(f,p,1.5))continue;let m=!1;for(let e=1;e<96&&!m;e++){let t=d*(e/96)**1.6,n=r.y+i.y*t;(n<$r(r.x+i.x*t,r.z+i.z*t)+.1||wb.blocks(r.x+i.x*t,n,r.z+i.z*t))&&(m=!0)}for(let[e,t]of o){let n=Math.max(0,e.clone().sub(r).dot(i));r.clone().addScaledVector(i,n).distanceTo(e)<t&&(m=!0)}m||a.push([l,u])}return a},stats(){return{calls:Z.info.render.calls,triangles:Z.info.render.triangles,sceneCalls:Hb.sceneCalls,sceneTris:Hb.sceneTris,fps:Math.round(ax)}},get world(){let e=wb.detail.flora,t=wb.life;return{...wb.detail.stats,grassDrawn:e.meadow.drawn,grassChunks:e.meadow.draws,flowersDrawn:e.flowers.drawn,flowerKinds:e.flowers.counts(),butterflies:t.butterflies.drawn,fishLeaps:t.fish.count,paint:Hb.paint,tune:wb.detail.tune,setTier:e=>wb.detail.setTier(e)}},mobile:{platform:ht,tier:k,caps:fb,get touchOn(){return!!ab},layout(){let e=Z.domElement;return{viewport:{w:innerWidth,h:innerHeight,dpr:devicePixelRatio,vv:visualViewport?{w:visualViewport.width,h:visualViewport.height}:null},safeArea:Sy(),canvas:{cssW:e.clientWidth,cssH:e.clientHeight,w:e.width,h:e.height,pixelRatio:Z.getPixelRatio(),aspect:+Bb.cam.aspect.toFixed(4),scale:Hb.scale},portrait:_b?.shown??!1,fullscreen:!!document.fullscreenElement,controls:ab?.layout()??null,stick:{...qb.stick},hints:nb?.layout()??null,her:Px(Db.walker),boat:Px(Q.root),mode:$.mode,camMode:Bb.mode,fpp:Bb.fpp,tod:Gb.preset,fps:_b?.shown?0:Math.round(ax),paused:_b?.shown??!1,audio:Kb.state,music:Kb.music}},timer:wx?{stats:()=>wx.stats(),reset:()=>wx.reset(),frames:()=>[...wx.gpuMs]}:null,limits:()=>By(Z),memory(){let e=Hb,t=[Hb.mrt,zb.rt,Fb.rt,Ib.rt,Hb.composer.renderTarget1,Hb.composer.renderTarget2];return e.paint&&t.push(e.paint.tA,e.paint.tB,e.paint.kw,e.paint.output),t.push(e.bloom.renderTargetBright,...e.bloom.renderTargetsHorizontal,...e.bloom.renderTargetsVertical),t.push(e.smaa._edgesRT,e.smaa._weightsRT),Uy(Cb,t.filter(Boolean),[A.uLeafTex.value,A.uSignTex.value,e.smaa._areaTexture,e.smaa._searchTexture])}}};var Mx=new O,Nx=new O;function Px(e,t=3e3){let n=Bb.cam;e.updateWorldMatrix(!0,!0),n.updateMatrixWorld();let r=1/0,i=1/0,a=-1/0,o=-1/0;if(e.traverseVisible(e=>{let s=e;if(!s.isMesh||!s.layers.test(n.layers)||e.userData.noCast||e.userData.shadowProxy)return;let c=s.material;if(!c||!c.visible||!c.colorWrite)return;let l=s.geometry.attributes.position;if(!l)return;let u=s,d=Math.max(1,Math.floor(l.count/t));for(let e=0;e<l.count;e+=d){if(u.isSkinnedMesh?u.getVertexPosition(e,Mx):Mx.fromBufferAttribute(l,e),Mx.applyMatrix4(s.matrixWorld),Nx.copy(Mx).applyMatrix4(n.matrixWorldInverse).z>-n.near)continue;Mx.project(n);let t=(Mx.x*.5+.5)*innerWidth,c=(.5-Mx.y*.5)*innerHeight;r=Math.min(r,t),a=Math.max(a,t),i=Math.min(i,c),o=Math.max(o,c)}}),r===1/0)return null;let s=Math.max(0,r),c=Math.max(0,i),l=Math.min(innerWidth,a),u=Math.min(innerHeight,o);return l<=s||u<=c?null:{x:+s.toFixed(1),y:+c.toFixed(1),w:+(l-s).toFixed(1),h:+(u-c).toFixed(1)}}