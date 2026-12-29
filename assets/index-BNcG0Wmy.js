var Yd=Object.defineProperty;var Xd=(s,t,e)=>t in s?Yd(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var w=(s,t,e)=>Xd(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();var fi=Uint8Array,xs=Uint16Array,jd=Int32Array,$h=new fi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Zh=new fi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),qd=new fi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Qh=function(s,t){for(var e=new xs(31),i=0;i<31;++i)e[i]=t+=1<<s[i-1];for(var n=new jd(e[30]),i=1;i<30;++i)for(var a=e[i];a<e[i+1];++a)n[a]=a-e[i]<<5|i;return{b:e,r:n}},Jh=Qh($h,2),td=Jh.b,$d=Jh.r;td[28]=258,$d[258]=28;var Zd=Qh(Zh,0),Qd=Zd.b,Do=new xs(32768);for(var xe=0;xe<32768;++xe){var cn=(xe&43690)>>1|(xe&21845)<<1;cn=(cn&52428)>>2|(cn&13107)<<2,cn=(cn&61680)>>4|(cn&3855)<<4,Do[xe]=((cn&65280)>>8|(cn&255)<<8)>>1}var ia=(function(s,t,e){for(var i=s.length,n=0,a=new xs(t);n<i;++n)s[n]&&++a[s[n]-1];var r=new xs(t);for(n=1;n<t;++n)r[n]=r[n-1]+a[n-1]<<1;var o;if(e){o=new xs(1<<t);var l=15-t;for(n=0;n<i;++n)if(s[n])for(var c=n<<4|s[n],h=t-s[n],d=r[s[n]-1]++<<h,u=d|(1<<h)-1;d<=u;++d)o[Do[d]>>l]=c}else for(o=new xs(i),n=0;n<i;++n)s[n]&&(o[n]=Do[r[s[n]-1]++]>>15-s[n]);return o}),ca=new fi(288);for(var xe=0;xe<144;++xe)ca[xe]=8;for(var xe=144;xe<256;++xe)ca[xe]=9;for(var xe=256;xe<280;++xe)ca[xe]=7;for(var xe=280;xe<288;++xe)ca[xe]=8;var ed=new fi(32);for(var xe=0;xe<32;++xe)ed[xe]=5;var Jd=ia(ca,9,1),tu=ia(ed,5,1),Ur=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Si=function(s,t,e){var i=t/8|0;return(s[i]|s[i+1]<<8)>>(t&7)&e},Nr=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},eu=function(s){return(s+7)/8|0},Tl=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new fi(s.subarray(t,e))},iu=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ui=function(s,t,e){var i=new Error(t||iu[s]);if(i.code=s,Error.captureStackTrace&&Error.captureStackTrace(i,ui),!e)throw i;return i},nu=function(s,t,e,i){var n=s.length,a=i?i.length:0,r=n*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,d=t.p||0,u=t.b||0,m=t.l,v=t.d,p=t.m,g=t.n;if(!n||h&&!m)return o?new fi(0):e.subarray(0,t.b||0);o&&(e=new fi(n*3));var f=function(Bt){var vt=e.length;if(Bt>vt){var Gt=new fi(Math.max(vt*2,Bt));Gt.set(e),e=Gt}};do{if(!m){h=Si(s,d,1);var y=Si(s,d+1,3);if(d+=3,y)if(y==1)m=Jd,v=tu,p=9,g=5;else if(y==2){var T=Si(s,d,31)+257,P=Si(s,d+10,15)+4,R=T+Si(s,d+5,31)+1;d+=14;for(var b=new fi(R),_=new fi(19),A=0;A<P;++A)_[qd[A]]=Si(s,d+A*3,7);d+=P*3;for(var L=Ur(_),I=(1<<L)-1,F=ia(_,L,1),A=0;A<R;){var O=F[Si(s,d,I)];d+=O&15;var M=O>>4;if(M<16)b[A++]=M;else{var U=0,W=0;for(M==16?(W=3+Si(s,d,3),d+=2,U=b[A-1]):M==17?(W=3+Si(s,d,7),d+=3):M==18&&(W=11+Si(s,d,127),d+=7);W--;)b[A++]=U}}var K=b.subarray(0,T),J=b.subarray(T);p=Ur(K),g=Ur(J),m=ia(K,p,1),v=ia(J,g,1)}else ui(1);else{var M=eu(d)+4,x=s[M-4]|s[M-3]<<8,E=M+x;if(E>n){ui(0);break}c&&f(u+x),e.set(s.subarray(M,Math.min(E,M+e.length-u)),u),t.b=u+=x,t.p=d=E*8,t.f=h;continue}if(d>r){ui(0);break}}c&&f(u+131072);for(var $=(1<<p)-1,st=(1<<g)-1,dt=d;;dt=d){var U=m[Nr(s,d)&$],Ct=U>>4;if(d+=U&15,d>r){ui(0);break}if(U||ui(2),Ct<256)e[u++]=Ct;else if(Ct==256){dt=d,m=null;break}else{var X=Ct-254;if(Ct>264){var A=Ct-257,H=$h[A];X=Si(s,d,(1<<H)-1)+td[A],d+=H}var tt=v[Nr(s,d)&st],et=tt>>4;tt||ui(3),d+=tt&15;var J=Qd[et];if(et>3){var H=Zh[et];J+=Nr(s,d)&(1<<H)-1,d+=H}if(d>r){ui(0);break}c&&f(u+131072);var ct=u+X;if(u<J){var xt=a-J,Mt=Math.min(J,ct);for(xt+u<0&&ui(3);u<Mt;++u)e[u]=i[xt+u]}for(;u<ct;++u)e[u]=e[u-J]}}t.l=m,t.p=dt,t.b=u,t.f=h,m&&(h=1,t.m=p,t.d=v,t.n=g)}while(!h&&(c||u<e.length));return u!=e.length&&o?Tl(e,0,u):e.subarray(0,u)},su=new fi(0),Ni=function(s,t){return s[t]|s[t+1]<<8},wi=function(s,t){return(s[t]|s[t+1]<<8|s[t+2]<<16|s[t+3]<<24)>>>0},na=function(s,t){return wi(s,t)+wi(s,t+4)*4294967296};function au(s,t){return nu(s,{i:2},t&&t.out,t&&t.dictionary)}var Fo=typeof TextDecoder<"u"&&new TextDecoder,ru=0;try{Fo.decode(su,{stream:!0}),ru=1}catch{}var ou=function(s){for(var t="",e=0;;){var i=s[e++],n=(i>127)+(i>223)+(i>239);if(e+n>s.length)return{s:t,r:Tl(s,e-1)};n?n==3?(i=((i&15)<<18|(s[e++]&63)<<12|(s[e++]&63)<<6|s[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):n&1?t+=String.fromCharCode((i&31)<<6|s[e++]&63):t+=String.fromCharCode((i&15)<<12|(s[e++]&63)<<6|s[e++]&63):t+=String.fromCharCode(i)}};function jl(s,t){if(t){for(var e="",i=0;i<s.length;i+=16384)e+=String.fromCharCode.apply(null,s.subarray(i,i+16384));return e}else{if(Fo)return Fo.decode(s);var n=ou(s),a=n.s,e=n.r;return e.length&&ui(8),a}}var lu=function(s,t){return t+30+Ni(s,t+26)+Ni(s,t+28)},cu=function(s,t,e){return t?jl(s):e?e(s):jl(s,!0)},hu=function(s){return new Date((s>>25)+1980,(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(s&31)<<1)},du=function(s,t,e){var i=Ni(s,t+28),n=Ni(s,t+30),a=cu(s.subarray(t+46,t+46+i),Ni(s,t+8)&2048,e),r=t+46+i,o=uu(s,r,n,wi(s,t+20),wi(s,t+24),wi(s,t+42)),l=o[0],c=o[1],h=o[2];return[Ni(s,t+10),hu(wi(s,t+12)),l,c,a,r+n+Ni(s,t+32),wi(s,t+38),h]},uu=function(s,t,e,i,n,a){var r=i==4294967295,o=n==4294967295,l=a==4294967295,c=t+e,h=r+o+l;if(h){for(;t+4<c;t+=4+Ni(s,t+2))if(Ni(s,t)==1)return[r?na(s,t+4+8*o):i,o?na(s,t+4):n,l?na(s,t+4+8*(o+r)):a,1]}return[i,n,a,0]};function pu(s,t){for(var e=Object.create(null),i=s.length,n=i-22;wi(s,n)!=101010256;--n)(n<0||i-n>65558)&&ui(13);var a=Ni(s,n+8),r=wi(s,n+16);if(wi(s,n-20)==117853008){var o=na(s,n-12);wi(s,o)==101075792&&(a=wi(s,o+32),r=na(s,o+48))}if(!a)return e;for(var l=t,c=0;c<a;++c){var h=du(s,r,l),d=h[0];h[1];var u=h[2],m=h[3],v=h[4],p=h[5];h[6];var g=h[7],f=lu(s,g);r=p,(r>i||f+u>i||d==8&&m>u*1032)&&ui(13),d?d==8?e[v]=au(s.subarray(f,f+u),{out:new fi(m)}):ui(14,"unknown compression type "+d):e[v]=Tl(s,f,f+u)}return e}const ql=[{lo:"mpr-16096.26",hi:"mpr-16097.27",label:"Bank 0 — Stages, Rings & Large Models"},{lo:"mpr-16098.28",hi:"mpr-16099.29",label:"Bank 1 — Fighter Parts & Joint Morphs A"},{lo:"mpr-16100.30",hi:"mpr-16101.31",label:"Bank 2 — Fighter Parts & Joint Morphs B"},{lo:"mpr-16102.32",hi:"mpr-16103.33",label:"Bank 3 — Fighter Parts, Logos & Props"}];function fu(s){const t=s.toLowerCase();return t==="epr-16080.4"||t==="epr-16081.5"?{subsystem:"maincpu",role:"NEC V60 Main CPU Program ROM"}:t==="epr-16082.14"||t==="epr-16083.15"?{subsystem:"romboard",role:"ROM Board Motion / Data Tables"}:/^mpr-160(8[4-9]|9[01])\./.test(t)?{subsystem:"romboard",role:"ROM Board 2D Tiles / Fonts / Data"}:/^mpr-16(09[6-9]|10[0-3])\./.test(t)?{subsystem:"poly",role:"Model 1 3D Polygon Geometry ROM (16-bit half)"}:/^opr1474[2-8]\.bin$/.test(t)?{subsystem:"tgp_lut",role:"Fujitsu MB86233 TGP Math / Trig / Shading LUT"}:t==="epr-16120.7"||t==="epr-16121.8"?{subsystem:"soundcpu",role:"Motorola 68000 Sound CPU Program ROM"}:/^mpr-1612[2-5]\./.test(t)?{subsystem:"multipcm",role:"Sega MultiPCM (YMW-258-F) Audio Samples"}:t==="epr-15112.17"?{subsystem:"comm",role:"Z80 Communication / I/O Board ROM"}:{subsystem:"unknown",role:"Auxiliary ROM Chip"}}function $l(s,t){const e=Math.min(s.length,t.length)&-2,i=new ArrayBuffer(e*2),n=new Uint8Array(i);let a=0;for(let r=0;r<e;r+=2)n[a]=s[r],n[a+1]=s[r+1],n[a+2]=t[r],n[a+3]=t[r+1],a+=4;return i}function Ns(s,t){const e=Math.min(s.length,t.length),i=new Uint8Array(e*2);let n=0;for(let a=0;a<e;a++)i[n]=s[a],i[n+1]=t[a],n+=2;return i}function mu(s){const t=new TextDecoder("latin1").decode(s);return["AKIRA","PAI","LAU","WOLF","JEFFRY","KAGE","SARAH","JACKY","DURAL"].filter(i=>t.includes(i))}function gu(s,t){const e=performance.now(),i=new Uint8Array(s),n=pu(i),a=new Map,r=[];let o=0;const l=Object.keys(n).sort();for(const X of l){const H=n[X];if(!H||H.length===0)continue;const tt=X.split("/").pop()??X,et=tt.toLowerCase();a.set(et,H),o+=H.length;const{subsystem:ct,role:xt}=fu(tt);r.push({name:tt,size:H.length,subsystem:ct,role:xt})}const c=[];for(let X=0;X<ql.length;X++){const H=ql[X],tt=a.get(H.lo),et=a.get(H.hi);if(!tt||!et)throw new Error(`Missing polygon ROM pair: ${H.lo} + ${H.hi}`);const ct=$l(tt,et);c.push({bankIndex:X,label:H.label,loChip:H.lo,hiChip:H.hi,buffer:ct,u32:new Uint32Array(ct),f32:new Float32Array(ct)})}let h=null;const d=a.get("opr14742.bin"),u=a.get("opr14743.bin");d&&u&&(h=new Float32Array($l(d,u)));let m=null,v=[];const p=a.get("epr-16080.4"),g=a.get("epr-16081.5");p&&g&&(m=new Uint8Array(p.length+g.length),m.set(p,0),m.set(g,p.length),v=mu(m));let f=null,y=null;const M=a.get("epr-16120.7"),x=a.get("epr-16121.8");if(M&&M.length>=8){const X=M.length+(x?x.length:0),H=new Uint8Array(X),tt=(ct,xt)=>{for(let Mt=0;Mt+1<ct.length;Mt+=2)H[xt+Mt]=ct[Mt+1],H[xt+Mt+1]=ct[Mt]};tt(M,0),x&&tt(x,M.length),y=H;const et=new DataView(H.buffer);f={ssp:et.getUint32(0,!1),pc:et.getUint32(4,!1)}}const E=[],T=[{idx:0,r0:"mpr-16122.32",r1:"mpr-16123.33",label:"MultiPCM #1 — SFX / BGM Samples"},{idx:1,r0:"mpr-16124.4",r1:"mpr-16125.5",label:"MultiPCM #2 — Voices / Combat SFX"}];for(const X of T){const H=a.get(X.r0),tt=a.get(X.r1);if(H&&tt){const et=new Uint8Array(H.length+tt.length);et.set(H,0),et.set(tt,H.length),E.push({chipIndex:X.idx,label:X.label,rom0:X.r0,rom1:X.r1,data:et})}}let P=null,R=null;const b=a.get("mpr-16090.12"),_=a.get("mpr-16091.13");if(b&&_){const X=Ns(b,_);R=X,P=new Uint16Array(X.buffer)}let A=null;const L=a.get("mpr-16084.6"),I=a.get("mpr-16085.7");L&&I&&(A=Ns(L,I));let F=null;const O=a.get("mpr-16086.8"),U=a.get("mpr-16087.9");O&&U&&(F=Ns(O,U));let W=null;const K=a.get("mpr-16088.10"),J=a.get("mpr-16089.11");K&&J&&(W=Ns(K,J));let $=null,st=null;const dt=a.get("epr-16082.14"),Ct=a.get("epr-16083.15");if(dt&&Ct){const X=Ns(dt,Ct);$=X;const H=890428;if(X.byteLength>=H+2048){const tt=new DataView(X.buffer,H,2048);st=new Uint16Array(1024);for(let et=0;et<1024;et++)st[et]=tt.getUint16(et*2,!0)}}return{archiveName:t,archiveSize:s.byteLength,totalUncompressedSize:o,chips:r,polyBanks:c,multiPcmBanks:E,polyColorIndices:P,romPaletteRgb555:st,motionBank1:W,motionBank2:$,stageBgRom:F,uiTilesRom:A,tilemapRom:R,tgpSinLut:h,mainCpuRom:m,detectedRoster:v,soundCpuVectors:f,soundCpuRom:y,parseTimeMs:performance.now()-e}}function Gn(s,t){if(!s||s.length<16384)return Math.sin(t);const e=Math.floor(t/(Math.PI*2)*65536)&65535,i=e>>14,n=e&16383;return i===0?s[n]:i===1?n===0?1:s[16384-n]:i===2?-s[n]:n===0?-1:-s[16384-n]}function Zl(s,t){return Gn(s,t+Math.PI*.5)}const vu="vf1-model1-rom-cache",bu=1,kn="rom",Al="active";function Rl(){return typeof indexedDB>"u"?Promise.resolve(null):new Promise(s=>{try{const t=indexedDB.open(vu,bu);t.onupgradeneeded=()=>{const e=t.result;e.objectStoreNames.contains(kn)||e.createObjectStore(kn)},t.onsuccess=()=>s(t.result),t.onerror=()=>s(null)}catch{s(null)}})}async function xu(){const s=await Rl();return s?new Promise(t=>{try{const e=s.transaction(kn,"readonly"),i=e.objectStore(kn).get(Al);i.onsuccess=()=>{const n=i.result;n&&typeof n.name=="string"&&n.buffer instanceof ArrayBuffer&&n.buffer.byteLength>0?t({name:n.name,buffer:n.buffer,savedAt:typeof n.savedAt=="number"?n.savedAt:Date.now()}):t(null)},i.onerror=()=>t(null),e.oncomplete=()=>s.close(),e.onerror=()=>s.close()}catch{s.close(),t(null)}}):null}async function _u(s,t){const e=await Rl();return e?new Promise(i=>{try{const n=e.transaction(kn,"readwrite"),a={name:s,buffer:t,savedAt:Date.now()};n.objectStore(kn).put(a,Al),n.oncomplete=()=>{e.close(),i(!0)},n.onerror=()=>{e.close(),i(!1)},n.onabort=()=>{e.close(),i(!1)}}catch{e.close(),i(!1)}}):!1}async function Ql(){const s=await Rl();if(s)return new Promise(t=>{try{const e=s.transaction(kn,"readwrite");e.objectStore(kn).delete(Al),e.oncomplete=()=>{s.close(),t()},e.onerror=()=>{s.close(),t()}}catch{s.close(),t()}})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cl="172",Ms={ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yu=0,Jl=1,Mu=2,id=1,wu=2,Qi=3,ki=0,je=1,mi=2,Mn=0,ws=1,tc=2,ec=3,ic=4,ku=5,Un=100,Su=101,Eu=102,Pu=103,Tu=104,Au=200,Ru=201,Cu=202,Iu=203,Bo=204,Oo=205,Lu=206,Du=207,Fu=208,Bu=209,Ou=210,Uu=211,Nu=212,Gu=213,Hu=214,Uo=0,No=1,Go=2,Es=3,Ho=4,zo=5,Vo=6,Ko=7,nd=0,zu=1,Vu=2,wn=0,Ku=1,Wu=2,Yu=3,Xu=4,ju=5,qu=6,$u=7,sd=300,Ps=301,Ts=302,Wo=303,Yo=304,Lr=306,ra=1e3,en=1001,Xo=1002,oi=1003,Zu=1004,ya=1005,gi=1006,Gr=1007,Hn=1008,on=1009,ad=1010,rd=1011,oa=1012,Il=1013,Vn=1014,nn=1015,ha=1016,Ll=1017,Dl=1018,As=1020,od=35902,ld=1021,cd=1022,vi=1023,hd=1024,dd=1025,ks=1026,Rs=1027,ud=1028,Fl=1029,pd=1030,Bl=1031,Ol=1033,hr=33776,dr=33777,ur=33778,pr=33779,jo=35840,qo=35841,$o=35842,Zo=35843,Qo=36196,Jo=37492,tl=37496,el=37808,il=37809,nl=37810,sl=37811,al=37812,rl=37813,ol=37814,ll=37815,cl=37816,hl=37817,dl=37818,ul=37819,pl=37820,fl=37821,fr=36492,ml=36494,gl=36495,fd=36283,vl=36284,bl=36285,xl=36286,Qu=3200,Ju=3201,tp=0,ep=1,_n="",pi="srgb",Cs="srgb-linear",yr="linear",ge="srgb",Yn=7680,nc=519,ip=512,np=513,sp=514,md=515,ap=516,rp=517,op=518,lp=519,sc=35044,ac="300 es",sn=2e3,Mr=2001;class Wn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mr=Math.PI/180,_l=180/Math.PI;function da(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function cp(s,t){return(s%t+t)%t}function Hr(s,t,e){return(1-e)*s+e*t}function Gs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function si(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const hp={DEG2RAD:mr};class Yt{constructor(t=0,e=0){Yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,i,n,a,r,o,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c)}set(t,e,i,n,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],m=i[5],v=i[8],p=n[0],g=n[3],f=n[6],y=n[1],M=n[4],x=n[7],E=n[2],T=n[5],P=n[8];return a[0]=r*p+o*y+l*E,a[3]=r*g+o*M+l*T,a[6]=r*f+o*x+l*P,a[1]=c*p+h*y+d*E,a[4]=c*g+h*M+d*T,a[7]=c*f+h*x+d*P,a[2]=u*p+m*y+v*E,a[5]=u*g+m*M+v*T,a[8]=u*f+m*x+v*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*a*h+i*o*l+n*a*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,u=o*l-h*a,m=c*a-r*l,v=e*d+i*u+n*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/v;return t[0]=d*p,t[1]=(n*c-h*i)*p,t[2]=(o*i-n*r)*p,t[3]=u*p,t[4]=(h*e-n*l)*p,t[5]=(n*a-o*e)*p,t[6]=m*p,t[7]=(i*l-c*e)*p,t[8]=(r*e-i*a)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-n*c,n*l,-n*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(zr.makeScale(t,e)),this}rotate(t){return this.premultiply(zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new Wt;function gd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function dp(){const s=wr("canvas");return s.style.display="block",s}const rc={};function gs(s){s in rc||(rc[s]=!0,console.warn(s))}function up(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function pp(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fp(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const oc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){const s={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ge&&(n.r=rn(n.r),n.g=rn(n.g),n.b=rn(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ge&&(n.r=Ss(n.r),n.g=Ss(n.g),n.b=Ss(n.b))),n},fromWorkingColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},toWorkingColorSpace:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_n?yr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Cs]:{primaries:t,whitePoint:i,transfer:yr,toXYZ:oc,fromXYZ:lc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:oc,fromXYZ:lc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),s}const de=mp();function rn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Xn;class gp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xn===void 0&&(Xn=wr("canvas")),Xn.width=t.width,Xn.height=t.height;const i=Xn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Xn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=rn(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rn(e[i]/255)*255):e[i]=rn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vp=0;class vd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=da(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(Vr(n[r].image)):a.push(Vr(n[r]))}else a=Vr(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function Vr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?gp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bp=0;class ii extends Wn{constructor(t=ii.DEFAULT_IMAGE,e=ii.DEFAULT_MAPPING,i=en,n=en,a=gi,r=Hn,o=vi,l=on,c=ii.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=da(),this.name="",this.source=new vd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ra:t.x=t.x-Math.floor(t.x);break;case en:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ra:t.y=t.y-Math.floor(t.y);break;case en:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=sd;ii.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,i=0,n=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],v=l[9],p=l[2],g=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-p)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+p)<.1&&Math.abs(v+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(m+1)/2,E=(f+1)/2,T=(h+u)/4,P=(d+p)/4,R=(v+g)/4;return M>x&&M>E?M<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(M),n=T/i,a=P/i):x>E?x<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(x),i=T/n,a=R/n):E<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(E),i=P/a,n=R/a),this.set(i,n,a,e),this}let y=Math.sqrt((g-v)*(g-v)+(d-p)*(d-p)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-v)/y,this.y=(d-p)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xp extends Wn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new ii(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new vd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends xp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class bd extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=oi,this.minFilter=oi,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _p extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=oi,this.minFilter=oi,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ce{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=a[r+0],m=a[r+1],v=a[r+2],p=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=v,t[e+3]=p;return}if(d!==p||l!==u||c!==m||h!==v){let g=1-o;const f=l*u+c*m+h*v+d*p,y=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const E=Math.sqrt(M),T=Math.atan2(E,f*y);g=Math.sin(g*T)/E,o=Math.sin(o*T)/E}const x=o*y;if(l=l*g+u*x,c=c*g+m*x,h=h*g+v*x,d=d*g+p*x,g===1-o){const E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=a[r],u=a[r+1],m=a[r+2],v=a[r+3];return t[e]=o*v+h*d+l*m-c*u,t[e+1]=l*v+h*u+c*d-o*m,t[e+2]=c*v+h*m+o*u-l*d,t[e+3]=h*v-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(a/2),u=l(i/2),m=l(n/2),v=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d-u*m*v;break;case"YXZ":this._x=u*h*d+c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d+u*m*v;break;case"ZXY":this._x=u*h*d-c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d-u*m*v;break;case"ZYX":this._x=u*h*d-c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d+u*m*v;break;case"YZX":this._x=u*h*d+c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d-u*m*v;break;case"XZY":this._x=u*h*d-c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d+u*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(a-c)*m,this._z=(r-n)*m}else if(i>o&&i>d){const m=2*Math.sqrt(1+i-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(n+r)/m,this._z=(a+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-i-d);this._w=(a-c)/m,this._x=(n+r)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-i-o);this._w=(r-n)/m,this._x=(a+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+n*c-a*l,this._y=n*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-n*o,this._w=r*h-i*o-n*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*i+e*this._x,this._y=m*n+e*this._y,this._z=m*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*n-o*i),h=2*(o*e-a*n),d=2*(a*i-r*e);return this.x=e+l*c+r*d-o*h,this.y=i+l*h+o*c-a*d,this.z=n+l*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kr.copy(this).projectOnVector(t),this.sub(Kr)}reflect(t){return this.sub(Kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kr=new B,cc=new Ce;class Sn{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ei):Ei.fromBufferAttribute(a,r),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ma.copy(i.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),wa.subVectors(this.max,Hs),jn.subVectors(t.a,Hs),qn.subVectors(t.b,Hs),$n.subVectors(t.c,Hs),hn.subVectors(qn,jn),dn.subVectors($n,qn),An.subVectors(jn,$n);let e=[0,-hn.z,hn.y,0,-dn.z,dn.y,0,-An.z,An.y,hn.z,0,-hn.x,dn.z,0,-dn.x,An.z,0,-An.x,-hn.y,hn.x,0,-dn.y,dn.x,0,-An.y,An.x,0];return!Wr(e,jn,qn,$n,wa)||(e=[1,0,0,0,1,0,0,0,1],!Wr(e,jn,qn,$n,wa))?!1:(ka.crossVectors(hn,dn),e=[ka.x,ka.y,ka.z],Wr(e,jn,qn,$n,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Vi=[new B,new B,new B,new B,new B,new B,new B,new B],Ei=new B,Ma=new Sn,jn=new B,qn=new B,$n=new B,hn=new B,dn=new B,An=new B,Hs=new B,wa=new B,ka=new B,Rn=new B;function Wr(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){Rn.fromArray(s,a);const o=n.x*Math.abs(Rn.x)+n.y*Math.abs(Rn.y)+n.z*Math.abs(Rn.z),l=t.dot(Rn),c=e.dot(Rn),h=i.dot(Rn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const yp=new Sn,zs=new B,Yr=new B;class ua{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):yp.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(zs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Yr)),this.expandByPoint(zs.copy(t.center).sub(Yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ki=new B,Xr=new B,Sa=new B,un=new B,jr=new B,Ea=new B,qr=new B;class Ul{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Xr.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),un.copy(this.origin).sub(Xr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Sa),o=un.dot(this.direction),l=-un.dot(Sa),c=un.lengthSq(),h=Math.abs(1-r*r);let d,u,m,v;if(h>0)if(d=r*l-o,u=r*o-l,v=a*h,d>=0)if(u>=-v)if(u<=v){const p=1/h;d*=p,u*=p,m=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),m=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-v?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),m=-d*d+u*(u+2*l)+c):u<=v?(d=0,u=Math.min(Math.max(-a,-l),a),m=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),m=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),m=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Xr).addScaledVector(Sa,u),m}intersectSphere(t,e){Ki.subVectors(t.center,this.origin);const i=Ki.dot(this.direction),n=Ki.dot(Ki)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,n,a){jr.subVectors(e,t),Ea.subVectors(i,t),qr.crossVectors(jr,Ea);let r=this.direction.dot(qr),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;un.subVectors(this.origin,t);const l=o*this.direction.dot(Ea.crossVectors(un,Ea));if(l<0)return null;const c=o*this.direction.dot(jr.cross(un));if(c<0||l+c>r)return null;const h=-o*un.dot(qr);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,i,n,a,r,o,l,c,h,d,u,m,v,p,g){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c,h,d,u,m,v,p,g)}set(t,e,i,n,a,r,o,l,c,h,d,u,m,v,p,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=v,f[11]=p,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Zn.setFromMatrixColumn(t,0).length(),a=1/Zn.setFromMatrixColumn(t,1).length(),r=1/Zn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,m=r*d,v=o*h,p=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+v*c,e[5]=u-p*c,e[9]=-o*l,e[2]=p-u*c,e[6]=v+m*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,m=l*d,v=c*h,p=c*d;e[0]=u+p*o,e[4]=v*o-m,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=m*o-v,e[6]=p+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,m=l*d,v=c*h,p=c*d;e[0]=u-p*o,e[4]=-r*d,e[8]=v+m*o,e[1]=m+v*o,e[5]=r*h,e[9]=p-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,m=r*d,v=o*h,p=o*d;e[0]=l*h,e[4]=v*c-m,e[8]=u*c+p,e[1]=l*d,e[5]=p*c+u,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,m=r*c,v=o*l,p=o*c;e[0]=l*h,e[4]=p-u*d,e[8]=v*d+m,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+v,e[10]=u-p*d}else if(t.order==="XZY"){const u=r*l,m=r*c,v=o*l,p=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+p,e[5]=r*h,e[9]=m*d-v,e[2]=v*d-m,e[6]=o*h,e[10]=p*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,wp)}lookAt(t,e,i){const n=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),pn.crossVectors(i,hi),pn.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),pn.crossVectors(i,hi)),pn.normalize(),Pa.crossVectors(hi,pn),n[0]=pn.x,n[4]=Pa.x,n[8]=hi.x,n[1]=pn.y,n[5]=Pa.y,n[9]=hi.y,n[2]=pn.z,n[6]=Pa.z,n[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],m=i[13],v=i[2],p=i[6],g=i[10],f=i[14],y=i[3],M=i[7],x=i[11],E=i[15],T=n[0],P=n[4],R=n[8],b=n[12],_=n[1],A=n[5],L=n[9],I=n[13],F=n[2],O=n[6],U=n[10],W=n[14],K=n[3],J=n[7],$=n[11],st=n[15];return a[0]=r*T+o*_+l*F+c*K,a[4]=r*P+o*A+l*O+c*J,a[8]=r*R+o*L+l*U+c*$,a[12]=r*b+o*I+l*W+c*st,a[1]=h*T+d*_+u*F+m*K,a[5]=h*P+d*A+u*O+m*J,a[9]=h*R+d*L+u*U+m*$,a[13]=h*b+d*I+u*W+m*st,a[2]=v*T+p*_+g*F+f*K,a[6]=v*P+p*A+g*O+f*J,a[10]=v*R+p*L+g*U+f*$,a[14]=v*b+p*I+g*W+f*st,a[3]=y*T+M*_+x*F+E*K,a[7]=y*P+M*A+x*O+E*J,a[11]=y*R+M*L+x*U+E*$,a[15]=y*b+M*I+x*W+E*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],v=t[3],p=t[7],g=t[11],f=t[15];return v*(+a*l*d-n*c*d-a*o*u+i*c*u+n*o*m-i*l*m)+p*(+e*l*m-e*c*u+a*r*u-n*r*m+n*c*h-a*l*h)+g*(+e*c*d-e*o*m-a*r*d+i*r*m+a*o*h-i*c*h)+f*(-n*o*h-e*l*d+e*o*u+n*r*d-i*r*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],v=t[12],p=t[13],g=t[14],f=t[15],y=d*g*c-p*u*c+p*l*m-o*g*m-d*l*f+o*u*f,M=v*u*c-h*g*c-v*l*m+r*g*m+h*l*f-r*u*f,x=h*p*c-v*d*c+v*o*m-r*p*m-h*o*f+r*d*f,E=v*d*l-h*p*l-v*o*u+r*p*u+h*o*g-r*d*g,T=e*y+i*M+n*x+a*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=y*P,t[1]=(p*u*a-d*g*a-p*n*m+i*g*m+d*n*f-i*u*f)*P,t[2]=(o*g*a-p*l*a+p*n*c-i*g*c-o*n*f+i*l*f)*P,t[3]=(d*l*a-o*u*a-d*n*c+i*u*c+o*n*m-i*l*m)*P,t[4]=M*P,t[5]=(h*g*a-v*u*a+v*n*m-e*g*m-h*n*f+e*u*f)*P,t[6]=(v*l*a-r*g*a-v*n*c+e*g*c+r*n*f-e*l*f)*P,t[7]=(r*u*a-h*l*a+h*n*c-e*u*c-r*n*m+e*l*m)*P,t[8]=x*P,t[9]=(v*d*a-h*p*a-v*i*m+e*p*m+h*i*f-e*d*f)*P,t[10]=(r*p*a-v*o*a+v*i*c-e*p*c-r*i*f+e*o*f)*P,t[11]=(h*o*a-r*d*a-h*i*c+e*d*c+r*i*m-e*o*m)*P,t[12]=E*P,t[13]=(h*p*n-v*d*n+v*i*u-e*p*u-h*i*g+e*d*g)*P,t[14]=(v*o*n-r*p*n-v*i*l+e*p*l+r*i*g-e*o*g)*P,t[15]=(r*d*n-h*o*n+h*i*l-e*d*l-r*i*u+e*o*u)*P,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*r,0,c*l-n*o,h*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,d=o+o,u=a*c,m=a*h,v=a*d,p=r*h,g=r*d,f=o*d,y=l*c,M=l*h,x=l*d,E=i.x,T=i.y,P=i.z;return n[0]=(1-(p+f))*E,n[1]=(m+x)*E,n[2]=(v-M)*E,n[3]=0,n[4]=(m-x)*T,n[5]=(1-(u+f))*T,n[6]=(g+y)*T,n[7]=0,n[8]=(v+M)*P,n[9]=(g-y)*P,n[10]=(1-(u+p))*P,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let a=Zn.set(n[0],n[1],n[2]).length();const r=Zn.set(n[4],n[5],n[6]).length(),o=Zn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],Pi.copy(this);const c=1/a,h=1/r,d=1/o;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=d,Pi.elements[9]*=d,Pi.elements[10]*=d,e.setFromRotationMatrix(Pi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,n,a,r,o=sn){const l=this.elements,c=2*a/(e-t),h=2*a/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let m,v;if(o===sn)m=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Mr)m=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=sn){const l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(r-a),u=(e+t)*c,m=(i+n)*h;let v,p;if(o===sn)v=(r+a)*d,p=-2*d;else if(o===Mr)v=a*d,p=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=p,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Zn=new B,Pi=new we,Mp=new B(0,0,0),wp=new B(1,1,1),pn=new B,Pa=new B,hi=new B,hc=new we,dc=new Ce;class Ve{constructor(t=0,e=0,i=0,n=Ve.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-te(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dc.setFromEuler(this),this.setFromQuaternion(dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ve.DEFAULT_ORDER="XYZ";class xd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kp=0;const uc=new B,Qn=new Ce,Wi=new we,Ta=new B,Vs=new B,Sp=new B,Ep=new Ce,pc=new B(1,0,0),fc=new B(0,1,0),mc=new B(0,0,1),gc={type:"added"},Pp={type:"removed"},Jn={type:"childadded",child:null},$r={type:"childremoved",child:null};class li extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=da(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=li.DEFAULT_UP.clone();const t=new B,e=new Ve,i=new Ce,n=new B(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new we},normalMatrix:{value:new Wt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=li.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qn.setFromAxisAngle(t,e),this.quaternion.multiply(Qn),this}rotateOnWorldAxis(t,e){return Qn.setFromAxisAngle(t,e),this.quaternion.premultiply(Qn),this}rotateX(t){return this.rotateOnAxis(pc,t)}rotateY(t){return this.rotateOnAxis(fc,t)}rotateZ(t){return this.rotateOnAxis(mc,t)}translateOnAxis(t,e){return uc.copy(t).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pc,t)}translateY(t){return this.translateOnAxis(fc,t)}translateZ(t){return this.translateOnAxis(mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ta.copy(t):Ta.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Vs,Ta,this.up):Wi.lookAt(Ta,Vs,this.up),this.quaternion.setFromRotationMatrix(Wi),n&&(Wi.extractRotation(n.matrixWorld),Qn.setFromRotationMatrix(Wi),this.quaternion.premultiply(Qn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gc),Jn.child=t,this.dispatchEvent(Jn),Jn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),$r.child=t,this.dispatchEvent($r),$r.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gc),Jn.child=t,this.dispatchEvent(Jn),Jn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,Sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),m=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=n,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}li.DEFAULT_UP=new B(0,1,0);li.DEFAULT_MATRIX_AUTO_UPDATE=!0;li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ti=new B,Yi=new B,Zr=new B,Xi=new B,ts=new B,es=new B,vc=new B,Qr=new B,Jr=new B,to=new B,eo=new Pe,io=new Pe,no=new Pe;class Ci{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ti.subVectors(t,e),n.cross(Ti);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){Ti.subVectors(n,e),Yi.subVectors(i,e),Zr.subVectors(t,e);const r=Ti.dot(Ti),o=Ti.dot(Yi),l=Ti.dot(Zr),c=Yi.dot(Yi),h=Yi.dot(Zr),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,m=(c*l-o*h)*u,v=(r*h-o*l)*u;return a.set(1-m-v,v,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,i,n,a,r,o,l){return this.getBarycoord(t,e,i,n,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Xi.x),l.addScaledVector(r,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(t,e,i,n,a,r){return eo.setScalar(0),io.setScalar(0),no.setScalar(0),eo.fromBufferAttribute(t,e),io.fromBufferAttribute(t,i),no.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(eo,a.x),r.addScaledVector(io,a.y),r.addScaledVector(no,a.z),r}static isFrontFacing(t,e,i,n){return Ti.subVectors(i,e),Yi.subVectors(t,e),Ti.cross(Yi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Ti.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return Ci.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return Ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;ts.subVectors(n,i),es.subVectors(a,i),Qr.subVectors(t,i);const l=ts.dot(Qr),c=es.dot(Qr);if(l<=0&&c<=0)return e.copy(i);Jr.subVectors(t,n);const h=ts.dot(Jr),d=es.dot(Jr);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(ts,r);to.subVectors(t,a);const m=ts.dot(to),v=es.dot(to);if(v>=0&&m<=v)return e.copy(a);const p=m*c-l*v;if(p<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(es,o);const g=h*v-m*d;if(g<=0&&d-h>=0&&m-v>=0)return vc.subVectors(a,n),o=(d-h)/(d-h+(m-v)),e.copy(n).addScaledVector(vc,o);const f=1/(g+p+u);return r=p*f,o=u*f,e.copy(i).addScaledVector(ts,r).addScaledVector(es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function so(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ee{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=de.workingColorSpace){if(t=cp(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=so(r,a,t+1/3),this.g=so(r,a,t),this.b=so(r,a,t-1/3)}return de.toWorkingColorSpace(this,n),this}setStyle(t,e=pi){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pi){const i=_d[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pi){return de.fromWorkingColorSpace(We.copy(this),t),Math.round(te(We.r*255,0,255))*65536+Math.round(te(We.g*255,0,255))*256+Math.round(te(We.b*255,0,255))}getHexString(t=pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(We.copy(this),e);const i=We.r,n=We.g,a=We.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(n-a)/d+(n<a?6:0);break;case n:l=(a-i)/d+2;break;case a:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=pi){de.fromWorkingColorSpace(We.copy(this),t);const e=We.r,i=We.g,n=We.b;return t!==pi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(fn),this.setHSL(fn.h+t,fn.s+e,fn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fn),t.getHSL(Aa);const i=Hr(fn.h,Aa.h,e),n=Hr(fn.s,Aa.s,e),a=Hr(fn.l,Aa.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new ee;ee.NAMES=_d;let Tp=0;class pa extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=da(),this.name="",this.type="Material",this.blending=ws,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=Oo,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yn,this.stencilZFail=Yn,this.stencilZPass=Yn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bo&&(i.blendSrc=this.blendSrc),this.blendDst!==Oo&&(i.blendDst=this.blendDst),this.blendEquation!==Un&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends pa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new B,Ra=new Yt;class Re{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sc,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=si(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=si(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=si(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=si(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=si(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=si(e,this.array),i=si(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=si(e,this.array),i=si(i,this.array),n=si(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=si(e,this.array),i=si(i,this.array),n=si(n,this.array),a=si(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sc&&(t.usage=this.usage),t}}class yd extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Md extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ke extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Ap=0;const bi=new we,ao=new li,is=new B,di=new Sn,Ks=new Sn,Ue=new B;class ni extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=da(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gd(t)?Md:yd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Wt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return ao.lookAt(t),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ke(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];di.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(di.min,Ks.min),di.expandByPoint(Ue),Ue.addVectors(di.max,Ks.max),di.expandByPoint(Ue)):(di.expandByPoint(Ks.min),di.expandByPoint(Ks.max))}di.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)Ue.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(Ue));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),Ue.add(is)),n=Math.max(n,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new B,l[R]=new B;const c=new B,h=new B,d=new B,u=new Yt,m=new Yt,v=new Yt,p=new B,g=new B;function f(R,b,_){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,_),u.fromBufferAttribute(a,R),m.fromBufferAttribute(a,b),v.fromBufferAttribute(a,_),h.sub(c),d.sub(c),m.sub(u),v.sub(u);const A=1/(m.x*v.y-v.x*m.y);isFinite(A)&&(p.copy(h).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(A),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(A),o[R].add(p),o[b].add(p),o[_].add(p),l[R].add(g),l[b].add(g),l[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,b=y.length;R<b;++R){const _=y[R],A=_.start,L=_.count;for(let I=A,F=A+L;I<F;I+=3)f(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const M=new B,x=new B,E=new B,T=new B;function P(R){E.fromBufferAttribute(n,R),T.copy(E);const b=o[R];M.copy(b),M.sub(E.multiplyScalar(E.dot(b))).normalize(),x.crossVectors(T,b);const A=x.dot(l[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,A)}for(let R=0,b=y.length;R<b;++R){const _=y[R],A=_.start,L=_.count;for(let I=A,F=A+L;I<F;I+=3)P(t.getX(I+0)),P(t.getX(I+1)),P(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const n=new B,a=new B,r=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,m=t.count;u<m;u+=3){const v=t.getX(u+0),p=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),h.subVectors(r,a),d.subVectors(n,a),h.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)n.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(n,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let m=0,v=0;for(let p=0,g=l.length;p<g;p++){o.isInterleavedBufferAttribute?m=l[p]*o.data.stride+o.offset:m=l[p]*h;for(let f=0;f<h;f++)u[v++]=c[m++]}return new Re(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ni,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],m=t(u,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bc=new we,Cn=new Ul,Ca=new ua,xc=new B,Ia=new B,La=new B,Da=new B,ro=new B,Fa=new B,_c=new B,Ba=new B;class be extends li{constructor(t=new ni,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){Fa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],d=a[l];h!==0&&(ro.fromBufferAttribute(d,t),r?Fa.addScaledVector(ro,h):Fa.addScaledVector(ro.sub(e),h))}e.add(Fa)}return e}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(a),Cn.copy(t.ray).recast(t.near),!(Ca.containsPoint(Cn.origin)===!1&&(Cn.intersectSphere(Ca,xc)===null||Cn.origin.distanceToSquared(xc)>(t.far-t.near)**2))&&(bc.copy(a).invert(),Cn.copy(t.ray).applyMatrix4(bc),!(i.boundingBox!==null&&Cn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cn)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,p=u.length;v<p;v++){const g=u[v],f=r[g.materialIndex],y=Math.max(g.start,m.start),M=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let x=y,E=M;x<E;x+=3){const T=o.getX(x),P=o.getX(x+1),R=o.getX(x+2);n=Oa(this,f,t,i,c,h,d,T,P,R),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const v=Math.max(0,m.start),p=Math.min(o.count,m.start+m.count);for(let g=v,f=p;g<f;g+=3){const y=o.getX(g),M=o.getX(g+1),x=o.getX(g+2);n=Oa(this,r,t,i,c,h,d,y,M,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,p=u.length;v<p;v++){const g=u[v],f=r[g.materialIndex],y=Math.max(g.start,m.start),M=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let x=y,E=M;x<E;x+=3){const T=x,P=x+1,R=x+2;n=Oa(this,f,t,i,c,h,d,T,P,R),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const v=Math.max(0,m.start),p=Math.min(l.count,m.start+m.count);for(let g=v,f=p;g<f;g+=3){const y=g,M=g+1,x=g+2;n=Oa(this,r,t,i,c,h,d,y,M,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Rp(s,t,e,i,n,a,r,o){let l;if(t.side===je?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,t.side===ki,o),l===null)return null;Ba.copy(o),Ba.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ba);return c<e.near||c>e.far?null:{distance:c,point:Ba.clone(),object:s}}function Oa(s,t,e,i,n,a,r,o,l,c){s.getVertexPosition(o,Ia),s.getVertexPosition(l,La),s.getVertexPosition(c,Da);const h=Rp(s,t,e,i,Ia,La,Da,_c);if(h){const d=new B;Ci.getBarycoord(_c,Ia,La,Da,d),n&&(h.uv=Ci.getInterpolatedAttribute(n,o,l,c,d,new Yt)),a&&(h.uv1=Ci.getInterpolatedAttribute(a,o,l,c,d,new Yt)),r&&(h.normal=Ci.getInterpolatedAttribute(r,o,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new B,materialIndex:0};Ci.getNormal(Ia,La,Da,u.normal),h.face=u,h.barycoord=d}return h}class fa extends ni{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,m=0;v("z","y","x",-1,-1,i,e,t,r,a,0),v("z","y","x",1,-1,i,e,-t,r,a,1),v("x","z","y",1,1,t,i,e,n,r,2),v("x","z","y",1,-1,t,i,-e,n,r,3),v("x","y","z",1,-1,t,e,i,n,a,4),v("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function v(p,g,f,y,M,x,E,T,P,R,b){const _=x/P,A=E/R,L=x/2,I=E/2,F=T/2,O=P+1,U=R+1;let W=0,K=0;const J=new B;for(let $=0;$<U;$++){const st=$*A-I;for(let dt=0;dt<O;dt++){const Ct=dt*_-L;J[p]=Ct*y,J[g]=st*M,J[f]=F,c.push(J.x,J.y,J.z),J[p]=0,J[g]=0,J[f]=T>0?1:-1,h.push(J.x,J.y,J.z),d.push(dt/P),d.push(1-$/R),W+=1}}for(let $=0;$<R;$++)for(let st=0;st<P;st++){const dt=u+st+O*$,Ct=u+st+O*($+1),X=u+(st+1)+O*($+1),H=u+(st+1)+O*$;l.push(dt,Ct,H),l.push(Ct,X,H),K+=6}o.addGroup(m,K,b),m+=K,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Is(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ti(s){const t={};for(let e=0;e<s.length;e++){const i=Is(s[e]);for(const n in i)t[n]=i[n]}return t}function Cp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function wd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Ip={clone:Is,merge:ti};var Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends pa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class kd extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=sn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mn=new B,yc=new Yt,Mc=new Yt;class Mi extends kd{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mn.x,mn.y).multiplyScalar(-t/mn.z),mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mn.x,mn.y).multiplyScalar(-t/mn.z)}getViewSize(t,e){return this.getViewBounds(t,yc,Mc),e.subVectors(Mc,yc)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(mr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ns=-90,ss=1;class Fp extends li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Mi(ns,ss,t,e);n.layers=this.layers,this.add(n);const a=new Mi(ns,ss,t,e);a.layers=this.layers,this.add(a);const r=new Mi(ns,ss,t,e);r.layers=this.layers,this.add(r);const o=new Mi(ns,ss,t,e);o.layers=this.layers,this.add(o);const l=new Mi(ns,ss,t,e);l.layers=this.layers,this.add(l);const c=new Mi(ns,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===sn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const p=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,a),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=p,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Sd extends ii{constructor(t,e,i,n,a,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ps,super(t,e,i,n,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bp extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Sd(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new fa(5,5,5),a=new Gi({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Mn});a.uniforms.tEquirect.value=e;const r=new be(n,a),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=gi),new Fp(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}class Op extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ed extends ii{constructor(t=null,e=1,i=1,n,a,r,o,l,c=oi,h=oi,d,u){super(null,r,o,l,c,h,n,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const oo=new B,Up=new B,Np=new Wt;class xn{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=oo.subVectors(i,e).cross(Up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(oo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Np.getNormalMatrix(t),n=this.coplanarPoint(oo).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const In=new ua,Ua=new B;class Pd{constructor(t=new xn,e=new xn,i=new xn,n=new xn,a=new xn,r=new xn){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=sn){const i=this.planes,n=t.elements,a=n[0],r=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],m=n[8],v=n[9],p=n[10],g=n[11],f=n[12],y=n[13],M=n[14],x=n[15];if(i[0].setComponents(l-a,u-c,g-m,x-f).normalize(),i[1].setComponents(l+a,u+c,g+m,x+f).normalize(),i[2].setComponents(l+r,u+h,g+v,x+y).normalize(),i[3].setComponents(l-r,u-h,g-v,x-y).normalize(),i[4].setComponents(l-o,u-d,g-p,x-M).normalize(),e===sn)i[5].setComponents(l+o,u+d,g+p,x+M).normalize();else if(e===Mr)i[5].setComponents(o,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),In.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),In.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(In)}intersectsSprite(t){return In.center.set(0,0,0),In.radius=.7071067811865476,In.applyMatrix4(t.matrixWorld),this.intersectsSphere(In)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Ua.x=n.normal.x>0?t.max.x:t.min.x,Ua.y=n.normal.y>0?t.max.y:t.min.y,Ua.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nl extends pa{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const kr=new B,Sr=new B,wc=new we,Ws=new Ul,Na=new ua,lo=new B,kc=new B;class Gp extends li{constructor(t=new ni,e=new Nl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)kr.fromBufferAttribute(e,n-1),Sr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=kr.distanceTo(Sr);t.setAttribute("lineDistance",new ke(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(n),Na.radius+=a,t.ray.intersectsSphere(Na)===!1)return;wc.copy(n).invert(),Ws.copy(t.ray).applyMatrix4(wc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const m=Math.max(0,r.start),v=Math.min(h.count,r.start+r.count);for(let p=m,g=v-1;p<g;p+=c){const f=h.getX(p),y=h.getX(p+1),M=Ga(this,t,Ws,l,f,y);M&&e.push(M)}if(this.isLineLoop){const p=h.getX(v-1),g=h.getX(m),f=Ga(this,t,Ws,l,p,g);f&&e.push(f)}}else{const m=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let p=m,g=v-1;p<g;p+=c){const f=Ga(this,t,Ws,l,p,p+1);f&&e.push(f)}if(this.isLineLoop){const p=Ga(this,t,Ws,l,v-1,m);p&&e.push(p)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ga(s,t,e,i,n,a){const r=s.geometry.attributes.position;if(kr.fromBufferAttribute(r,n),Sr.fromBufferAttribute(r,a),e.distanceSqToSegment(kr,Sr,lo,kc)>i)return;lo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(lo);if(!(l<t.near||l>t.far))return{distance:l,point:kc.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const Sc=new B,Ec=new B;class Er extends Gp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)Sc.fromBufferAttribute(e,n),Ec.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Sc.distanceTo(Ec);t.setAttribute("lineDistance",new ke(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class he extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Td extends ii{constructor(t,e,i,n,a,r,o,l,c,h=ks){if(h!==ks&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ks&&(i=Vn),i===void 0&&h===Rs&&(i=As),super(null,n,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:oi,this.minFilter=l!==void 0?l:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Dr extends ni{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new B,h=new Yt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const m=i+d/e*n;c.x=t*Math.cos(m),c.y=t*Math.sin(m),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gl extends ni{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),a=Math.floor(a);const h=[],d=[],u=[],m=[];let v=0;const p=[],g=i/2;let f=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(m,2));function y(){const x=new B,E=new B;let T=0;const P=(e-t)/i;for(let R=0;R<=a;R++){const b=[],_=R/a,A=_*(e-t)+t;for(let L=0;L<=n;L++){const I=L/n,F=I*l+o,O=Math.sin(F),U=Math.cos(F);E.x=A*O,E.y=-_*i+g,E.z=A*U,d.push(E.x,E.y,E.z),x.set(O,P,U).normalize(),u.push(x.x,x.y,x.z),m.push(I,1-_),b.push(v++)}p.push(b)}for(let R=0;R<n;R++)for(let b=0;b<a;b++){const _=p[b][R],A=p[b+1][R],L=p[b+1][R+1],I=p[b][R+1];(t>0||b!==0)&&(h.push(_,A,I),T+=3),(e>0||b!==a-1)&&(h.push(A,L,I),T+=3)}c.addGroup(f,T,0),f+=T}function M(x){const E=v,T=new Yt,P=new B;let R=0;const b=x===!0?t:e,_=x===!0?1:-1;for(let L=1;L<=n;L++)d.push(0,g*_,0),u.push(0,_,0),m.push(.5,.5),v++;const A=v;for(let L=0;L<=n;L++){const F=L/n*l+o,O=Math.cos(F),U=Math.sin(F);P.x=b*U,P.y=g*_,P.z=b*O,d.push(P.x,P.y,P.z),u.push(0,_,0),T.x=O*.5+.5,T.y=U*.5*_+.5,m.push(T.x,T.y),v++}for(let L=0;L<n;L++){const I=E+L,F=A+L;x===!0?h.push(F,F+1,I):h.push(F+1,F,I),R+=3}c.addGroup(f,R,x===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fr extends ni{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,m=[],v=[],p=[],g=[];for(let f=0;f<h;f++){const y=f*u-r;for(let M=0;M<c;M++){const x=M*d-a;v.push(x,-y,0),p.push(0,0,1),g.push(M/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const M=y+c*f,x=y+c*(f+1),E=y+1+c*(f+1),T=y+1+c*f;m.push(M,x,T),m.push(x,E,T)}this.setIndex(m),this.setAttribute("position",new ke(v,3)),this.setAttribute("normal",new ke(p,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pr extends ni{constructor(t=.5,e=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/n,m=new B,v=new Yt;for(let p=0;p<=n;p++){for(let g=0;g<=i;g++){const f=a+g/i*r;m.x=d*Math.cos(f),m.y=d*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/e+1)/2,v.y=(m.y/e+1)/2,h.push(v.x,v.y)}d+=u}for(let p=0;p<n;p++){const g=p*(i+1);for(let f=0;f<i;f++){const y=f+g,M=y,x=y+i+1,E=y+i+2,T=y+1;o.push(M,x,T),o.push(x,E,T)}}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Hl extends ni{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new B,u=new B,m=[],v=[],p=[],g=[];for(let f=0;f<=i;f++){const y=[],M=f/i;let x=0;f===0&&r===0?x=.5/e:f===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const T=E/e;d.x=-t*Math.cos(n+T*a)*Math.sin(r+M*o),d.y=t*Math.cos(r+M*o),d.z=t*Math.sin(n+T*a)*Math.sin(r+M*o),v.push(d.x,d.y,d.z),u.copy(d).normalize(),p.push(u.x,u.y,u.z),g.push(T+x,1-M),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){const M=h[f][y+1],x=h[f][y],E=h[f+1][y],T=h[f+1][y+1];(f!==0||r>0)&&m.push(M,x,T),(f!==i-1||l<Math.PI)&&m.push(x,E,T)}this.setIndex(m),this.setAttribute("position",new ke(v,3)),this.setAttribute("normal",new ke(p,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hp extends pa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zp extends pa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Vp extends kd{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kp extends Mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pc{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Wp extends Er{constructor(t=10,e=10,i=4473924,n=8947848){i=new ee(i),n=new ee(n);const a=e/2,r=t/e,o=t/2,l=[],c=[];for(let u=0,m=0,v=-o;u<=e;u++,v+=r){l.push(-o,0,v,o,0,v),l.push(v,0,-o,v,0,o);const p=u===a?i:n;p.toArray(c,m),m+=3,p.toArray(c,m),m+=3,p.toArray(c,m),m+=3,p.toArray(c,m),m+=3}const h=new ni;h.setAttribute("position",new ke(l,3)),h.setAttribute("color",new ke(c,3));const d=new Nl({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Yp extends Wn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Tc(s,t,e,i){const n=Xp(i);switch(e){case ld:return s*t;case hd:return s*t;case dd:return s*t*2;case ud:return s*t/n.components*n.byteLength;case Fl:return s*t/n.components*n.byteLength;case pd:return s*t*2/n.components*n.byteLength;case Bl:return s*t*2/n.components*n.byteLength;case cd:return s*t*3/n.components*n.byteLength;case vi:return s*t*4/n.components*n.byteLength;case Ol:return s*t*4/n.components*n.byteLength;case hr:case dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ur:case pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qo:case Zo:return Math.max(s,16)*Math.max(t,8)/4;case jo:case $o:return Math.max(s,8)*Math.max(t,8)/2;case Qo:case Jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fr:case ml:case gl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case fd:case vl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case bl:case xl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xp(s){switch(s){case on:case ad:return{byteLength:1,components:1};case oa:case rd:case ha:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Vn:case Il:case nn:return{byteLength:4,components:1};case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ad(){let s=null,t=!1,e=null,i=null;function n(a,r){e(a,r),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function jp(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<d.length;m++){const v=d[u],p=d[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++u,d[u]=p)}d.length=u+1;for(let m=0,v=d.length;m<v;m++){const p=d[m];s.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:r}}var qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_f=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,yf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Of=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,am=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Um=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Km=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,i0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,n0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,s0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,f0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,g0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,v0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,k0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,S0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,P0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,T0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:qp,alphahash_pars_fragment:$p,alphamap_fragment:Zp,alphamap_pars_fragment:Qp,alphatest_fragment:Jp,alphatest_pars_fragment:tf,aomap_fragment:ef,aomap_pars_fragment:nf,batching_pars_vertex:sf,batching_vertex:af,begin_vertex:rf,beginnormal_vertex:of,bsdfs:lf,iridescence_fragment:cf,bumpmap_pars_fragment:hf,clipping_planes_fragment:df,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:pf,clipping_planes_vertex:ff,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:vf,color_vertex:bf,common:xf,cube_uv_reflection_fragment:_f,defaultnormal_vertex:yf,displacementmap_pars_vertex:Mf,displacementmap_vertex:wf,emissivemap_fragment:kf,emissivemap_pars_fragment:Sf,colorspace_fragment:Ef,colorspace_pars_fragment:Pf,envmap_fragment:Tf,envmap_common_pars_fragment:Af,envmap_pars_fragment:Rf,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:zf,envmap_vertex:If,fog_vertex:Lf,fog_pars_vertex:Df,fog_fragment:Ff,fog_pars_fragment:Bf,gradientmap_pars_fragment:Of,lightmap_pars_fragment:Uf,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:Gf,lights_pars_begin:Hf,lights_toon_fragment:Vf,lights_toon_pars_fragment:Kf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Yf,lights_physical_fragment:Xf,lights_physical_pars_fragment:jf,lights_fragment_begin:qf,lights_fragment_maps:$f,lights_fragment_end:Zf,logdepthbuf_fragment:Qf,logdepthbuf_pars_fragment:Jf,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:im,map_pars_fragment:nm,map_particle_fragment:sm,map_particle_pars_fragment:am,metalnessmap_fragment:rm,metalnessmap_pars_fragment:om,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:dm,morphtarget_vertex:um,normal_fragment_begin:pm,normal_fragment_maps:fm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:vm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:ym,iridescence_pars_fragment:Mm,opaque_fragment:wm,packing:km,premultiplied_alpha_fragment:Sm,project_vertex:Em,dithering_fragment:Pm,dithering_pars_fragment:Tm,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Im,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Fm,skinning_pars_vertex:Bm,skinning_vertex:Om,skinnormal_vertex:Um,specularmap_fragment:Nm,specularmap_pars_fragment:Gm,tonemapping_fragment:Hm,tonemapping_pars_fragment:zm,transmission_fragment:Vm,transmission_pars_fragment:Km,uv_pars_fragment:Wm,uv_pars_vertex:Ym,uv_vertex:Xm,worldpos_vertex:jm,background_vert:qm,background_frag:$m,backgroundCube_vert:Zm,backgroundCube_frag:Qm,cube_vert:Jm,cube_frag:t0,depth_vert:e0,depth_frag:i0,distanceRGBA_vert:n0,distanceRGBA_frag:s0,equirect_vert:a0,equirect_frag:r0,linedashed_vert:o0,linedashed_frag:l0,meshbasic_vert:c0,meshbasic_frag:h0,meshlambert_vert:d0,meshlambert_frag:u0,meshmatcap_vert:p0,meshmatcap_frag:f0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:v0,meshphong_frag:b0,meshphysical_vert:x0,meshphysical_frag:_0,meshtoon_vert:y0,meshtoon_frag:M0,points_vert:w0,points_frag:k0,shadow_vert:S0,shadow_frag:E0,sprite_vert:P0,sprite_frag:T0},Tt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ui={basic:{uniforms:ti([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ti([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ti([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ti([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ti([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ti([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ti([Tt.points,Tt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ti([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ti([Tt.common,Tt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ti([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ti([Tt.sprite,Tt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:ti([Tt.common,Tt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:ti([Tt.lights,Tt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ui.physical={uniforms:ti([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Ha={r:0,b:0,g:0},Ln=new Ve,A0=new we;function R0(s,t,e,i,n,a,r){const o=new ee(0);let l=a===!0?0:1,c,h,d=null,u=0,m=null;function v(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function p(M){let x=!1;const E=v(M);E===null?f(o,l):E&&E.isColor&&(f(E,1),x=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,x){const E=v(x);E&&(E.isCubeTexture||E.mapping===Lr)?(h===void 0&&(h=new be(new fa(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:Is(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Ln.copy(x.backgroundRotation),Ln.x*=-1,Ln.y*=-1,Ln.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ln.y*=-1,Ln.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(Ln)),h.material.toneMapped=de.getTransfer(E.colorSpace)!==ge,(d!==E||u!==E.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,m=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new be(new Fr(2,2),new Gi({name:"BackgroundMaterial",uniforms:Is(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=de.getTransfer(E.colorSpace)!==ge,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,d=E,u=E.version,m=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,x){M.getRGB(Ha,wd(s)),i.buffers.color.setClear(Ha.r,Ha.g,Ha.b,x,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:p,addToRenderList:g,dispose:y}}function C0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let a=n,r=!1;function o(_,A,L,I,F){let O=!1;const U=d(I,L,A);a!==U&&(a=U,c(a.object)),O=m(_,I,L,F),O&&v(_,I,L,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,x(_,A,L,I),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function d(_,A,L){const I=L.wireframe===!0;let F=i[_.id];F===void 0&&(F={},i[_.id]=F);let O=F[A.id];O===void 0&&(O={},F[A.id]=O);let U=O[I];return U===void 0&&(U=u(l()),O[I]=U),U}function u(_){const A=[],L=[],I=[];for(let F=0;F<e;F++)A[F]=0,L[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:I,object:_,attributes:{},index:null}}function m(_,A,L,I){const F=a.attributes,O=A.attributes;let U=0;const W=L.getAttributes();for(const K in W)if(W[K].location>=0){const $=F[K];let st=O[K];if(st===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),$===void 0||$.attribute!==st||st&&$.data!==st.data)return!0;U++}return a.attributesNum!==U||a.index!==I}function v(_,A,L,I){const F={},O=A.attributes;let U=0;const W=L.getAttributes();for(const K in W)if(W[K].location>=0){let $=O[K];$===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&($=_.instanceColor));const st={};st.attribute=$,$&&$.data&&(st.data=$.data),F[K]=st,U++}a.attributes=F,a.attributesNum=U,a.index=I}function p(){const _=a.newAttributes;for(let A=0,L=_.length;A<L;A++)_[A]=0}function g(_){f(_,0)}function f(_,A){const L=a.newAttributes,I=a.enabledAttributes,F=a.attributeDivisors;L[_]=1,I[_]===0&&(s.enableVertexAttribArray(_),I[_]=1),F[_]!==A&&(s.vertexAttribDivisor(_,A),F[_]=A)}function y(){const _=a.newAttributes,A=a.enabledAttributes;for(let L=0,I=A.length;L<I;L++)A[L]!==_[L]&&(s.disableVertexAttribArray(L),A[L]=0)}function M(_,A,L,I,F,O,U){U===!0?s.vertexAttribIPointer(_,A,L,F,O):s.vertexAttribPointer(_,A,L,I,F,O)}function x(_,A,L,I){p();const F=I.attributes,O=L.getAttributes(),U=A.defaultAttributeValues;for(const W in O){const K=O[W];if(K.location>=0){let J=F[W];if(J===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),J!==void 0){const $=J.normalized,st=J.itemSize,dt=t.get(J);if(dt===void 0)continue;const Ct=dt.buffer,X=dt.type,H=dt.bytesPerElement,tt=X===s.INT||X===s.UNSIGNED_INT||J.gpuType===Il;if(J.isInterleavedBufferAttribute){const et=J.data,ct=et.stride,xt=J.offset;if(et.isInstancedInterleavedBuffer){for(let Mt=0;Mt<K.locationSize;Mt++)f(K.location+Mt,et.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Mt=0;Mt<K.locationSize;Mt++)g(K.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let Mt=0;Mt<K.locationSize;Mt++)M(K.location+Mt,st/K.locationSize,X,$,ct*H,(xt+st/K.locationSize*Mt)*H,tt)}else{if(J.isInstancedBufferAttribute){for(let et=0;et<K.locationSize;et++)f(K.location+et,J.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let et=0;et<K.locationSize;et++)g(K.location+et);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let et=0;et<K.locationSize;et++)M(K.location+et,st/K.locationSize,X,$,st*H,st/K.locationSize*et*H,tt)}}else if(U!==void 0){const $=U[W];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(K.location,$);break;case 3:s.vertexAttrib3fv(K.location,$);break;case 4:s.vertexAttrib4fv(K.location,$);break;default:s.vertexAttrib1fv(K.location,$)}}}}y()}function E(){R();for(const _ in i){const A=i[_];for(const L in A){const I=A[L];for(const F in I)h(I[F].object),delete I[F];delete A[L]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;const A=i[_.id];for(const L in A){const I=A[L];for(const F in I)h(I[F].object),delete I[F];delete A[L]}delete i[_.id]}function P(_){for(const A in i){const L=i[A];if(L[_.id]===void 0)continue;const I=L[_.id];for(const F in I)h(I[F].object),delete I[F];delete L[_.id]}}function R(){b(),r=!0,a!==n&&(a=n,c(a.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:p,enableAttribute:g,disableUnusedAttributes:y}}function I0(s,t,e){let i;function n(c){i=c}function a(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,d){d!==0&&(s.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v];e.update(m,i,1)}function l(c,h,d,u){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)r(c[v],h[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let v=0;for(let p=0;p<d;p++)v+=h[p]*u[p];e.update(v,i,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function L0(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(P){return!(P!==vi&&i.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const R=P===ha&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==on&&i.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==nn&&!R)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=v>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:p,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:E,maxSamples:T}}function D0(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new xn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||i!==0||n;return n=u,i=d.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){const v=d.clippingPlanes,p=d.clipIntersection,g=d.clipShadows,f=s.get(d);if(!n||v===null||v.length===0||a&&!g)a?h(null):c();else{const y=a?0:i,M=y*4;let x=f.clippingState||null;l.value=x,x=h(v,u,M,m);for(let E=0;E!==M;++E)x[E]=e[E];f.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,m,v){const p=d!==null?d.length:0;let g=null;if(p!==0){if(g=l.value,v!==!0||g===null){const f=m+p*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,x=m;M!==p;++M,x+=4)r.copy(d[M]).applyMatrix4(y,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}function F0(s){let t=new WeakMap;function e(r,o){return o===Wo?r.mapping=Ps:o===Yo&&(r.mapping=Ts),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Wo||o===Yo)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Bp(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",n),e(c.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const ys=4,Ac=[.125,.215,.35,.446,.526,.582],Nn=20,co=new Vp,Rc=new ee;let ho=null,uo=0,po=0,fo=!1;const Bn=(1+Math.sqrt(5))/2,as=1/Bn,Cc=[new B(-Bn,as,0),new B(Bn,as,0),new B(-as,0,Bn),new B(as,0,Bn),new B(0,Bn,-as),new B(0,Bn,as),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Ic{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ho,uo,po),this._renderer.xr.enabled=fo,t.scissorTest=!1,za(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:ha,format:vi,colorSpace:Cs,depthBuffer:!1},n=Lc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lc(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B0(a)),this._blurMaterial=O0(a,t,e)}return n}_compileMaterial(t){const e=new be(this._lodPlanes[0],t);this._renderer.compile(e,co)}_sceneToCubeUV(t,e,i,n){const o=new Mi(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Rc),h.toneMapping=wn,h.autoClear=!1;const m=new tn({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),v=new be(new fa,m);let p=!1;const g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,p=!0):(m.color.copy(Rc),p=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const M=this._cubeSize;za(n,y*M,f>2?M:0,M,M),h.setRenderTarget(n),p&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Ps||t.mapping===Ts;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dc());const a=n?this._cubemapMaterial:this._equirectMaterial,r=new be(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;za(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,co)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let a=1;a<n;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Cc[(n-a-1)%Cc.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,n,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",a),this._halfBlur(r,t,i,i,n,"longitudinal",a)}_halfBlur(t,e,i,n,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new be(this._lodPlanes[n],c),u=c.uniforms,m=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Nn-1),p=a/v,g=isFinite(a)?1+Math.floor(h*p):Nn;g>Nn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Nn}`);const f=[];let y=0;for(let P=0;P<Nn;++P){const R=P/p,b=Math.exp(-R*R/2);f.push(b),P===0?y+=b:P<g&&(y+=2*b)}for(let P=0;P<f.length;P++)f[P]=f[P]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=v,u.mipInt.value=M-i;const x=this._sizeLods[n],E=3*x*(n>M-ys?n-M+ys:0),T=4*(this._cubeSize-x);za(e,E,T,3*x,2*x),l.setRenderTarget(e),l.render(d,co)}}function B0(s){const t=[],e=[],i=[];let n=s;const a=s-ys+1+Ac.length;for(let r=0;r<a;r++){const o=Math.pow(2,n);e.push(o);let l=1/o;r>s-ys?l=Ac[r-s+ys-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,v=6,p=3,g=2,f=1,y=new Float32Array(p*v*m),M=new Float32Array(g*v*m),x=new Float32Array(f*v*m);for(let T=0;T<m;T++){const P=T%3*2/3-1,R=T>2?0:-1,b=[P,R,0,P+2/3,R,0,P+2/3,R+1,0,P,R,0,P+2/3,R+1,0,P,R+1,0];y.set(b,p*v*T),M.set(u,g*v*T);const _=[T,T,T,T,T,T];x.set(_,f*v*T)}const E=new ni;E.setAttribute("position",new Re(y,p)),E.setAttribute("uv",new Re(M,g)),E.setAttribute("faceIndex",new Re(x,f)),t.push(E),n>ys&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Lc(s,t,e){const i=new Kn(s,t,e);return i.texture.mapping=Lr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function za(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function O0(s,t,e){const i=new Float32Array(Nn),n=new B(0,1,0);return new Gi({name:"SphericalGaussianBlur",defines:{n:Nn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Dc(){return new Gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Fc(){return new Gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function zl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function U0(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Wo||l===Yo,h=l===Ps||l===Ts;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Ic(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&n(m)?(e===null&&(e=new Ic(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function N0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&gs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function G0(s,t,e,i){const n={},a=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",r),delete n[u.id];const m=a.get(u);m&&(t.remove(m),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",r),n[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const m in u)t.update(u[m],s.ARRAY_BUFFER)}function c(d){const u=[],m=d.index,v=d.attributes.position;let p=0;if(m!==null){const y=m.array;p=m.version;for(let M=0,x=y.length;M<x;M+=3){const E=y[M+0],T=y[M+1],P=y[M+2];u.push(E,T,T,P,P,E)}}else if(v!==void 0){const y=v.array;p=v.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const E=M+0,T=M+1,P=M+2;u.push(E,T,T,P,P,E)}}else return;const g=new(gd(u)?Md:yd)(u,1);g.version=p;const f=a.get(d);f&&t.remove(f),a.set(d,g)}function h(d){const u=a.get(d);if(u){const m=d.index;m!==null&&u.version<m.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function H0(s,t,e){let i;function n(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,m){s.drawElements(i,m,a,u*r),e.update(m,i,1)}function c(u,m,v){v!==0&&(s.drawElementsInstanced(i,m,a,u*r,v),e.update(m,i,v))}function h(u,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,u,0,v);let g=0;for(let f=0;f<v;f++)g+=m[f];e.update(g,i,1)}function d(u,m,v,p){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<u.length;f++)c(u[f]/r,m[f],p[f]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,a,u,0,p,0,v);let f=0;for(let y=0;y<v;y++)f+=m[y]*p[y];e.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function z0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function V0(s,t,e){const i=new WeakMap,n=new Pe;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let _=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",_)};var m=_;u!==void 0&&u.texture.dispose();const v=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;v===!0&&(x=1),p===!0&&(x=2),g===!0&&(x=3);let E=o.attributes.position.count*x,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const P=new Float32Array(E*T*4*d),R=new bd(P,E,T,d);R.type=nn,R.needsUpdate=!0;const b=x*4;for(let A=0;A<d;A++){const L=f[A],I=y[A],F=M[A],O=E*T*4*A;for(let U=0;U<L.count;U++){const W=U*b;v===!0&&(n.fromBufferAttribute(L,U),P[O+W+0]=n.x,P[O+W+1]=n.y,P[O+W+2]=n.z,P[O+W+3]=0),p===!0&&(n.fromBufferAttribute(I,U),P[O+W+4]=n.x,P[O+W+5]=n.y,P[O+W+6]=n.z,P[O+W+7]=0),g===!0&&(n.fromBufferAttribute(F,U),P[O+W+8]=n.x,P[O+W+9]=n.y,P[O+W+10]=n.z,P[O+W+11]=F.itemSize===4?n.w:1)}}u={count:d,texture:R,size:new Yt(E,T)},i.set(o,u),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const p=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function K0(s,t,e,i){let n=new WeakMap;function a(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function r(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}const Rd=new ii,Bc=new Td(1,1),Cd=new bd,Id=new _p,Ld=new Sd,Oc=[],Uc=[],Nc=new Float32Array(16),Gc=new Float32Array(9),Hc=new Float32Array(4);function Ls(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=Oc[n];if(a===void 0&&(a=new Float32Array(n),Oc[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Br(s,t){let e=Uc[t];e===void 0&&(e=new Int32Array(t),Uc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function W0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function X0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function j0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function q0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(De(e,i))return;Hc.set(i),s.uniformMatrix2fv(this.addr,!1,Hc),Fe(e,i)}}function $0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(De(e,i))return;Gc.set(i),s.uniformMatrix3fv(this.addr,!1,Gc),Fe(e,i)}}function Z0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(De(e,i))return;Nc.set(i),s.uniformMatrix4fv(this.addr,!1,Nc),Fe(e,i)}}function Q0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function J0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function tg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function eg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function ig(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ng(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function sg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function ag(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function rg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?(Bc.compareFunction=md,a=Bc):a=Rd,e.setTexture2D(t||a,n)}function og(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Id,n)}function lg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ld,n)}function cg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Cd,n)}function hg(s){switch(s){case 5126:return W0;case 35664:return Y0;case 35665:return X0;case 35666:return j0;case 35674:return q0;case 35675:return $0;case 35676:return Z0;case 5124:case 35670:return Q0;case 35667:case 35671:return J0;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ig;case 36294:return ng;case 36295:return sg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function dg(s,t){s.uniform1fv(this.addr,t)}function ug(s,t){const e=Ls(t,this.size,2);s.uniform2fv(this.addr,e)}function pg(s,t){const e=Ls(t,this.size,3);s.uniform3fv(this.addr,e)}function fg(s,t){const e=Ls(t,this.size,4);s.uniform4fv(this.addr,e)}function mg(s,t){const e=Ls(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function gg(s,t){const e=Ls(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function vg(s,t){const e=Ls(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function bg(s,t){s.uniform1iv(this.addr,t)}function xg(s,t){s.uniform2iv(this.addr,t)}function _g(s,t){s.uniform3iv(this.addr,t)}function yg(s,t){s.uniform4iv(this.addr,t)}function Mg(s,t){s.uniform1uiv(this.addr,t)}function wg(s,t){s.uniform2uiv(this.addr,t)}function kg(s,t){s.uniform3uiv(this.addr,t)}function Sg(s,t){s.uniform4uiv(this.addr,t)}function Eg(s,t,e){const i=this.cache,n=t.length,a=Br(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Fe(i,a));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||Rd,a[r])}function Pg(s,t,e){const i=this.cache,n=t.length,a=Br(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Fe(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Id,a[r])}function Tg(s,t,e){const i=this.cache,n=t.length,a=Br(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Fe(i,a));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||Ld,a[r])}function Ag(s,t,e){const i=this.cache,n=t.length,a=Br(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Fe(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Cd,a[r])}function Rg(s){switch(s){case 5126:return dg;case 35664:return ug;case 35665:return pg;case 35666:return fg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return bg;case 35667:case 35671:return xg;case 35668:case 35672:return _g;case 35669:case 35673:return yg;case 5125:return Mg;case 36294:return wg;case 36295:return kg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}class Cg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}}class Ig{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rg(e.type)}}class Lg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function zc(s,t){s.seq.push(t),s.map[t.id]=t}function Dg(s,t,e){const i=s.name,n=i.length;for(mo.lastIndex=0;;){const a=mo.exec(i),r=mo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){zc(e,c===void 0?new Cg(o,s,t):new Ig(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Lg(o),zc(e,d)),e=d}}}class gr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const a=t.getActiveUniform(e,n),r=t.getUniformLocation(e,a.name);Dg(a,r,this)}}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Vc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Fg=37297;let Bg=0;function Og(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Kc=new Wt;function Ug(s){de._getMatrix(Kc,de.workingColorSpace,s);const t=`mat3( ${Kc.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(s)){case yr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Wc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+Og(s.getShaderSource(t),r)}else return n}function Ng(s,t){const e=Ug(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gg(s,t){let e;switch(t){case Ku:e="Linear";break;case Wu:e="Reinhard";break;case Yu:e="Cineon";break;case Xu:e="ACESFilmic";break;case qu:e="AgX";break;case $u:e="Neutral";break;case ju:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Va=new B;function Hg(){de.getLuminanceCoefficients(Va);const s=Va.x.toFixed(4),t=Va.y.toFixed(4),e=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function Vg(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kg(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function ea(s){return s!==""}function Yc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(s){return s.replace(Wg,Xg)}const Yg=new Map;function Xg(s,t){let e=qt[t];if(e===void 0){const i=Yg.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}const jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(s){return s.replace(jg,qg)}function qg(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function qc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $g(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===id?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===wu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Zg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ps:case Ts:t="ENVMAP_TYPE_CUBE";break;case Lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ts:t="ENVMAP_MODE_REFRACTION";break}return t}function Jg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case nd:t="ENVMAP_BLENDING_MULTIPLY";break;case zu:t="ENVMAP_BLENDING_MIX";break;case Vu:t="ENVMAP_BLENDING_ADD";break}return t}function tv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ev(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=$g(e),c=Zg(e),h=Qg(e),d=Jg(e),u=tv(e),m=zg(e),v=Vg(a),p=n.createProgram();let g,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ea).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ea).join(`
`),f.length>0&&(f+=`
`)):(g=[qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),f=[qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?qt.tonemapping_pars_fragment:"",e.toneMapping!==wn?Gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Ng("linearToOutputTexel",e.outputColorSpace),Hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),r=yl(r),r=Yc(r,e),r=Xc(r,e),o=yl(o),o=Yc(o,e),o=Xc(o,e),r=jc(r),o=jc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=y+g+r,x=y+f+o,E=Vc(n,n.VERTEX_SHADER,M),T=Vc(n,n.FRAGMENT_SHADER,x);n.attachShader(p,E),n.attachShader(p,T),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function P(A){if(s.debug.checkShaderErrors){const L=n.getProgramInfoLog(p).trim(),I=n.getShaderInfoLog(E).trim(),F=n.getShaderInfoLog(T).trim();let O=!0,U=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,E,T);else{const W=Wc(n,E,"vertex"),K=Wc(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+W+`
`+K)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||F==="")&&(U=!1);U&&(A.diagnostics={runnable:O,programLog:L,vertexShader:{log:I,prefix:g},fragmentShader:{log:F,prefix:f}})}n.deleteShader(E),n.deleteShader(T),R=new gr(n,p),b=Kg(n,p)}let R;this.getUniforms=function(){return R===void 0&&P(this),R};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(p,Fg)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=T,this}let iv=0;class nv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new sv(t),e.set(t,i)),i}}class sv{constructor(t){this.id=iv++,this.code=t,this.usedTimes=0}}function av(s,t,e,i,n,a,r){const o=new xd,l=new nv,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let m=n.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,_,A,L,I){const F=L.fog,O=I.geometry,U=b.isMeshStandardMaterial?L.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||U),K=W&&W.mapping===Lr?W.image.height:null,J=v[b.type];b.precision!==null&&(m=n.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const $=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,st=$!==void 0?$.length:0;let dt=0;O.morphAttributes.position!==void 0&&(dt=1),O.morphAttributes.normal!==void 0&&(dt=2),O.morphAttributes.color!==void 0&&(dt=3);let Ct,X,H,tt;if(J){const le=Ui[J];Ct=le.vertexShader,X=le.fragmentShader}else Ct=b.vertexShader,X=b.fragmentShader,l.update(b),H=l.getVertexShaderID(b),tt=l.getFragmentShaderID(b);const et=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),xt=I.isInstancedMesh===!0,Mt=I.isBatchedMesh===!0,Bt=!!b.map,vt=!!b.matcap,Gt=!!W,D=!!b.aoMap,Nt=!!b.lightMap,ot=!!b.bumpMap,bt=!!b.normalMap,ht=!!b.displacementMap,Dt=!!b.emissiveMap,lt=!!b.metalnessMap,C=!!b.roughnessMap,k=b.anisotropy>0,z=b.clearcoat>0,q=b.dispersion>0,it=b.iridescence>0,Z=b.sheen>0,wt=b.transmission>0,_t=k&&!!b.anisotropyMap,ut=z&&!!b.clearcoatMap,Rt=z&&!!b.clearcoatNormalMap,nt=z&&!!b.clearcoatRoughnessMap,pt=it&&!!b.iridescenceMap,kt=it&&!!b.iridescenceThicknessMap,At=Z&&!!b.sheenColorMap,gt=Z&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Ot=!!b.specularColorMap,ae=!!b.specularIntensityMap,N=wt&&!!b.transmissionMap,yt=wt&&!!b.thicknessMap,Q=!!b.gradientMap,rt=!!b.alphaMap,St=b.alphaTest>0,Et=!!b.alphaHash,Ht=!!b.extensions;let _e=wn;b.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(_e=s.toneMapping);const ye={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:Ct,fragmentShader:X,defines:b.defines,customVertexShaderID:H,customFragmentShaderID:tt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Mt,batchingColor:Mt&&I._colorsTexture!==null,instancing:xt,instancingColor:xt&&I.instanceColor!==null,instancingMorph:xt&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Cs,alphaToCoverage:!!b.alphaToCoverage,map:Bt,matcap:vt,envMap:Gt,envMapMode:Gt&&W.mapping,envMapCubeUVHeight:K,aoMap:D,lightMap:Nt,bumpMap:ot,normalMap:bt,displacementMap:u&&ht,emissiveMap:Dt,normalMapObjectSpace:bt&&b.normalMapType===ep,normalMapTangentSpace:bt&&b.normalMapType===tp,metalnessMap:lt,roughnessMap:C,anisotropy:k,anisotropyMap:_t,clearcoat:z,clearcoatMap:ut,clearcoatNormalMap:Rt,clearcoatRoughnessMap:nt,dispersion:q,iridescence:it,iridescenceMap:pt,iridescenceThicknessMap:kt,sheen:Z,sheenColorMap:At,sheenRoughnessMap:gt,specularMap:Vt,specularColorMap:Ot,specularIntensityMap:ae,transmission:wt,transmissionMap:N,thicknessMap:yt,gradientMap:Q,opaque:b.transparent===!1&&b.blending===ws&&b.alphaToCoverage===!1,alphaMap:rt,alphaTest:St,alphaHash:Et,combine:b.combine,mapUv:Bt&&p(b.map.channel),aoMapUv:D&&p(b.aoMap.channel),lightMapUv:Nt&&p(b.lightMap.channel),bumpMapUv:ot&&p(b.bumpMap.channel),normalMapUv:bt&&p(b.normalMap.channel),displacementMapUv:ht&&p(b.displacementMap.channel),emissiveMapUv:Dt&&p(b.emissiveMap.channel),metalnessMapUv:lt&&p(b.metalnessMap.channel),roughnessMapUv:C&&p(b.roughnessMap.channel),anisotropyMapUv:_t&&p(b.anisotropyMap.channel),clearcoatMapUv:ut&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:gt&&p(b.sheenRoughnessMap.channel),specularMapUv:Vt&&p(b.specularMap.channel),specularColorMapUv:Ot&&p(b.specularColorMap.channel),specularIntensityMapUv:ae&&p(b.specularIntensityMap.channel),transmissionMapUv:N&&p(b.transmissionMap.channel),thicknessMapUv:yt&&p(b.thicknessMap.channel),alphaMapUv:rt&&p(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(bt||k),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Bt||rt),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ct,skinning:I.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:dt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:Bt&&b.map.isVideoTexture===!0&&de.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:Dt&&b.emissiveMap.isVideoTexture===!0&&de.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mi,flipSided:b.side===je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ht&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&b.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function f(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)_.push(A),_.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(y(_,b),M(_,b),_.push(s.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function y(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const _=v[b.type];let A;if(_){const L=Ui[_];A=Ip.clone(L.uniforms)}else A=b.uniforms;return A}function E(b,_){let A;for(let L=0,I=h.length;L<I;L++){const F=h[L];if(F.cacheKey===_){A=F,++A.usedTimes;break}}return A===void 0&&(A=new ev(s,_,b,a),h.push(A)),A}function T(b){if(--b.usedTimes===0){const _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function P(b){l.remove(b)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:E,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:R}}function rv(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function ov(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function $c(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Zc(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(d,u,m,v,p,g){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:m,groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},s[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=v,f.renderOrder=d.renderOrder,f.z=p,f.group=g),t++,f}function o(d,u,m,v,p,g){const f=r(d,u,m,v,p,g);m.transmission>0?i.push(f):m.transparent===!0?n.push(f):e.push(f)}function l(d,u,m,v,p,g){const f=r(d,u,m,v,p,g);m.transmission>0?i.unshift(f):m.transparent===!0?n.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||ov),i.length>1&&i.sort(u||$c),n.length>1&&n.sort(u||$c)}function h(){for(let d=t,u=s.length;d<u;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function lv(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new Zc,s.set(i,[r])):n>=a.length?(r=new Zc,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function cv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ee};break;case"SpotLight":e={position:new B,direction:new B,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function hv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let dv=0;function uv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function pv(s){const t=new cv,e=hv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const n=new B,a=new we,r=new we;function o(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,v=0,p=0,g=0,f=0,y=0,M=0,x=0,E=0,T=0,P=0;c.sort(uv);for(let b=0,_=c.length;b<_;b++){const A=c[b],L=A.color,I=A.intensity,F=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*I,d+=L.g*I,u+=L.b*I;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],I);P++}else if(A.isDirectionalLight){const U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const W=A.shadow,K=e.get(A);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=A.shadow.matrix,y++}i.directional[m]=U,m++}else if(A.isSpotLight){const U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(L).multiplyScalar(I),U.distance=F,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[p]=U;const W=A.shadow;if(A.map&&(i.spotLightMap[E]=A.map,E++,W.updateMatrices(A),A.castShadow&&T++),i.spotLightMatrix[p]=W.matrix,A.castShadow){const K=e.get(A);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.spotShadow[p]=K,i.spotShadowMap[p]=O,x++}p++}else if(A.isRectAreaLight){const U=t.get(A);U.color.copy(L).multiplyScalar(I),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=U,g++}else if(A.isPointLight){const U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){const W=A.shadow,K=e.get(A);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,i.pointShadow[v]=K,i.pointShadowMap[v]=O,i.pointShadowMatrix[v]=A.shadow.matrix,M++}i.point[v]=U,v++}else if(A.isHemisphereLight){const U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(I),U.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[f]=U,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const R=i.hash;(R.directionalLength!==m||R.pointLength!==v||R.spotLength!==p||R.rectAreaLength!==g||R.hemiLength!==f||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==E||R.numLightProbes!==P)&&(i.directional.length=m,i.spot.length=p,i.rectArea.length=g,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,R.directionalLength=m,R.pointLength=v,R.spotLength=p,R.rectAreaLength=g,R.hemiLength=f,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=E,R.numLightProbes=P,i.version=dv++)}function l(c,h){let d=0,u=0,m=0,v=0,p=0;const g=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const M=c[f];if(M.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),d++}else if(M.isSpotLight){const x=i.spot[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const x=i.rectArea[v];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const x=i.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const x=i.hemi[p];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Qc(s){const t=new pv(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function r(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function fv(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new Qc(s),t.set(n,[o])):a>=r.length?(o=new Qc(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function vv(s,t,e){let i=new Pd;const n=new Yt,a=new Yt,r=new Pe,o=new Hp({depthPacking:Ju}),l=new zp,c={},h=e.maxTextureSize,d={[ki]:je,[je]:ki,[mi]:mi},u=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const v=new ni;v.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new be(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=id;let f=this.type;this.render=function(T,P,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const b=s.getRenderTarget(),_=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Mn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=f!==Qi&&this.type===Qi,F=f===Qi&&this.type!==Qi;for(let O=0,U=T.length;O<U;O++){const W=T[O],K=W.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;n.copy(K.mapSize);const J=K.getFrameExtents();if(n.multiply(J),a.copy(K.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/J.x),n.x=a.x*J.x,K.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/J.y),n.y=a.y*J.y,K.mapSize.y=a.y)),K.map===null||I===!0||F===!0){const st=this.type!==Qi?{minFilter:oi,magFilter:oi}:{};K.map!==null&&K.map.dispose(),K.map=new Kn(n.x,n.y,st),K.map.texture.name=W.name+".shadowMap",K.camera.updateProjectionMatrix()}s.setRenderTarget(K.map),s.clear();const $=K.getViewportCount();for(let st=0;st<$;st++){const dt=K.getViewport(st);r.set(a.x*dt.x,a.y*dt.y,a.x*dt.z,a.y*dt.w),L.viewport(r),K.updateMatrices(W,st),i=K.getFrustum(),x(P,R,K.camera,W,this.type)}K.isPointLightShadow!==!0&&this.type===Qi&&y(K,R),K.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(b,_,A)};function y(T,P){const R=t.update(p);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Kn(n.x,n.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(P,null,R,u,p,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(P,null,R,m,p,null)}function M(T,P,R,b){let _=null;const A=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)_=A;else if(_=R.isPointLight===!0?l:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const L=_.uuid,I=P.uuid;let F=c[L];F===void 0&&(F={},c[L]=F);let O=F[I];O===void 0&&(O=_.clone(),F[I]=O,P.addEventListener("dispose",E)),_=O}if(_.visible=P.visible,_.wireframe=P.wireframe,b===Qi?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:d[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const L=s.properties.get(_);L.light=R}return _}function x(T,P,R,b,_){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Qi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const I=t.update(T),F=T.material;if(Array.isArray(F)){const O=I.groups;for(let U=0,W=O.length;U<W;U++){const K=O[U],J=F[K.materialIndex];if(J&&J.visible){const $=M(T,J,b,_);T.onBeforeShadow(s,T,P,R,I,$,K),s.renderBufferDirect(R,null,I,$,T,K),T.onAfterShadow(s,T,P,R,I,$,K)}}}else if(F.visible){const O=M(T,F,b,_);T.onBeforeShadow(s,T,P,R,I,O,null),s.renderBufferDirect(R,null,I,O,T,null),T.onAfterShadow(s,T,P,R,I,O,null)}}const L=T.children;for(let I=0,F=L.length;I<F;I++)x(L[I],P,R,b,_)}function E(T){T.target.removeEventListener("dispose",E);for(const R in c){const b=c[R],_=T.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const bv={[Uo]:No,[Go]:Vo,[Ho]:Ko,[Es]:zo,[No]:Uo,[Vo]:Go,[Ko]:Ho,[zo]:Es};function xv(s,t){function e(){let N=!1;const yt=new Pe;let Q=null;const rt=new Pe(0,0,0,0);return{setMask:function(St){Q!==St&&!N&&(s.colorMask(St,St,St,St),Q=St)},setLocked:function(St){N=St},setClear:function(St,Et,Ht,_e,ye){ye===!0&&(St*=_e,Et*=_e,Ht*=_e),yt.set(St,Et,Ht,_e),rt.equals(yt)===!1&&(s.clearColor(St,Et,Ht,_e),rt.copy(yt))},reset:function(){N=!1,Q=null,rt.set(-1,0,0,0)}}}function i(){let N=!1,yt=!1,Q=null,rt=null,St=null;return{setReversed:function(Et){if(yt!==Et){const Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const _e=St;St=null,this.setClear(_e)}yt=Et},getReversed:function(){return yt},setTest:function(Et){Et?et(s.DEPTH_TEST):ct(s.DEPTH_TEST)},setMask:function(Et){Q!==Et&&!N&&(s.depthMask(Et),Q=Et)},setFunc:function(Et){if(yt&&(Et=bv[Et]),rt!==Et){switch(Et){case Uo:s.depthFunc(s.NEVER);break;case No:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case Es:s.depthFunc(s.LEQUAL);break;case Ho:s.depthFunc(s.EQUAL);break;case zo:s.depthFunc(s.GEQUAL);break;case Vo:s.depthFunc(s.GREATER);break;case Ko:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=Et}},setLocked:function(Et){N=Et},setClear:function(Et){St!==Et&&(yt&&(Et=1-Et),s.clearDepth(Et),St=Et)},reset:function(){N=!1,Q=null,rt=null,St=null,yt=!1}}}function n(){let N=!1,yt=null,Q=null,rt=null,St=null,Et=null,Ht=null,_e=null,ye=null;return{setTest:function(le){N||(le?et(s.STENCIL_TEST):ct(s.STENCIL_TEST))},setMask:function(le){yt!==le&&!N&&(s.stencilMask(le),yt=le)},setFunc:function(le,Be,qe){(Q!==le||rt!==Be||St!==qe)&&(s.stencilFunc(le,Be,qe),Q=le,rt=Be,St=qe)},setOp:function(le,Be,qe){(Et!==le||Ht!==Be||_e!==qe)&&(s.stencilOp(le,Be,qe),Et=le,Ht=Be,_e=qe)},setLocked:function(le){N=le},setClear:function(le){ye!==le&&(s.clearStencil(le),ye=le)},reset:function(){N=!1,yt=null,Q=null,rt=null,St=null,Et=null,Ht=null,_e=null,ye=null}}}const a=new e,r=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,m=[],v=null,p=!1,g=null,f=null,y=null,M=null,x=null,E=null,T=null,P=new ee(0,0,0),R=0,b=!1,_=null,A=null,L=null,I=null,F=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,W=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(K)[1]),U=W>=1):K.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),U=W>=2);let J=null,$={};const st=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),Ct=new Pe().fromArray(st),X=new Pe().fromArray(dt);function H(N,yt,Q,rt){const St=new Uint8Array(4),Et=s.createTexture();s.bindTexture(N,Et),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<Q;Ht++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(yt+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return Et}const tt={};tt[s.TEXTURE_2D]=H(s.TEXTURE_2D,s.TEXTURE_2D,1),tt[s.TEXTURE_CUBE_MAP]=H(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[s.TEXTURE_2D_ARRAY]=H(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),tt[s.TEXTURE_3D]=H(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),et(s.DEPTH_TEST),r.setFunc(Es),ot(!1),bt(Jl),et(s.CULL_FACE),D(Mn);function et(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function ct(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function xt(N,yt){return d[N]!==yt?(s.bindFramebuffer(N,yt),d[N]=yt,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=yt),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function Mt(N,yt){let Q=m,rt=!1;if(N){Q=u.get(yt),Q===void 0&&(Q=[],u.set(yt,Q));const St=N.textures;if(Q.length!==St.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,Ht=St.length;Et<Ht;Et++)Q[Et]=s.COLOR_ATTACHMENT0+Et;Q.length=St.length,rt=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,rt=!0);rt&&s.drawBuffers(Q)}function Bt(N){return v!==N?(s.useProgram(N),v=N,!0):!1}const vt={[Un]:s.FUNC_ADD,[Su]:s.FUNC_SUBTRACT,[Eu]:s.FUNC_REVERSE_SUBTRACT};vt[Pu]=s.MIN,vt[Tu]=s.MAX;const Gt={[Au]:s.ZERO,[Ru]:s.ONE,[Cu]:s.SRC_COLOR,[Bo]:s.SRC_ALPHA,[Ou]:s.SRC_ALPHA_SATURATE,[Fu]:s.DST_COLOR,[Lu]:s.DST_ALPHA,[Iu]:s.ONE_MINUS_SRC_COLOR,[Oo]:s.ONE_MINUS_SRC_ALPHA,[Bu]:s.ONE_MINUS_DST_COLOR,[Du]:s.ONE_MINUS_DST_ALPHA,[Uu]:s.CONSTANT_COLOR,[Nu]:s.ONE_MINUS_CONSTANT_COLOR,[Gu]:s.CONSTANT_ALPHA,[Hu]:s.ONE_MINUS_CONSTANT_ALPHA};function D(N,yt,Q,rt,St,Et,Ht,_e,ye,le){if(N===Mn){p===!0&&(ct(s.BLEND),p=!1);return}if(p===!1&&(et(s.BLEND),p=!0),N!==ku){if(N!==g||le!==b){if((f!==Un||x!==Un)&&(s.blendEquation(s.FUNC_ADD),f=Un,x=Un),le)switch(N){case ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tc:s.blendFunc(s.ONE,s.ONE);break;case ec:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ic:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ec:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ic:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,M=null,E=null,T=null,P.set(0,0,0),R=0,g=N,b=le}return}St=St||yt,Et=Et||Q,Ht=Ht||rt,(yt!==f||St!==x)&&(s.blendEquationSeparate(vt[yt],vt[St]),f=yt,x=St),(Q!==y||rt!==M||Et!==E||Ht!==T)&&(s.blendFuncSeparate(Gt[Q],Gt[rt],Gt[Et],Gt[Ht]),y=Q,M=rt,E=Et,T=Ht),(_e.equals(P)===!1||ye!==R)&&(s.blendColor(_e.r,_e.g,_e.b,ye),P.copy(_e),R=ye),g=N,b=!1}function Nt(N,yt){N.side===mi?ct(s.CULL_FACE):et(s.CULL_FACE);let Q=N.side===je;yt&&(Q=!Q),ot(Q),N.blending===ws&&N.transparent===!1?D(Mn):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const rt=N.stencilWrite;o.setTest(rt),rt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(N){_!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),_=N)}function bt(N){N!==yu?(et(s.CULL_FACE),N!==A&&(N===Jl?s.cullFace(s.BACK):N===Mu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ct(s.CULL_FACE),A=N}function ht(N){N!==L&&(U&&s.lineWidth(N),L=N)}function Dt(N,yt,Q){N?(et(s.POLYGON_OFFSET_FILL),(I!==yt||F!==Q)&&(s.polygonOffset(yt,Q),I=yt,F=Q)):ct(s.POLYGON_OFFSET_FILL)}function lt(N){N?et(s.SCISSOR_TEST):ct(s.SCISSOR_TEST)}function C(N){N===void 0&&(N=s.TEXTURE0+O-1),J!==N&&(s.activeTexture(N),J=N)}function k(N,yt,Q){Q===void 0&&(J===null?Q=s.TEXTURE0+O-1:Q=J);let rt=$[Q];rt===void 0&&(rt={type:void 0,texture:void 0},$[Q]=rt),(rt.type!==N||rt.texture!==yt)&&(J!==Q&&(s.activeTexture(Q),J=Q),s.bindTexture(N,yt||tt[N]),rt.type=N,rt.texture=yt)}function z(){const N=$[J];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(N){Ct.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Ct.copy(N))}function gt(N){X.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),X.copy(N))}function Vt(N,yt){let Q=c.get(yt);Q===void 0&&(Q=new WeakMap,c.set(yt,Q));let rt=Q.get(N);rt===void 0&&(rt=s.getUniformBlockIndex(yt,N.name),Q.set(N,rt))}function Ot(N,yt){const rt=c.get(yt).get(N);l.get(yt)!==rt&&(s.uniformBlockBinding(yt,rt,N.__bindingPointIndex),l.set(yt,rt))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},J=null,$={},d={},u=new WeakMap,m=[],v=null,p=!1,g=null,f=null,y=null,M=null,x=null,E=null,T=null,P=new ee(0,0,0),R=0,b=!1,_=null,A=null,L=null,I=null,F=null,Ct.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:et,disable:ct,bindFramebuffer:xt,drawBuffers:Mt,useProgram:Bt,setBlending:D,setMaterial:Nt,setFlipSided:ot,setCullFace:bt,setLineWidth:ht,setPolygonOffset:Dt,setScissorTest:lt,activeTexture:C,bindTexture:k,unbindTexture:z,compressedTexImage2D:q,compressedTexImage3D:it,texImage2D:pt,texImage3D:kt,updateUBOMapping:Vt,uniformBlockBinding:Ot,texStorage2D:Rt,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:wt,compressedTexSubImage2D:_t,compressedTexSubImage3D:ut,scissor:At,viewport:gt,reset:ae}}function _v(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap;let d;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,k){return m?new OffscreenCanvas(C,k):wr("canvas")}function p(C,k,z){let q=1;const it=lt(C);if((it.width>z||it.height>z)&&(q=z/Math.max(it.width,it.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(q*it.width),wt=Math.floor(q*it.height);d===void 0&&(d=v(Z,wt));const _t=k?v(Z,wt):d;return _t.width=Z,_t.height=wt,_t.getContext("2d").drawImage(C,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+wt+")."),_t}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function g(C){return C.generateMipmaps}function f(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(C,k,z,q,it=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=k;if(k===s.RED&&(z===s.FLOAT&&(Z=s.R32F),z===s.HALF_FLOAT&&(Z=s.R16F),z===s.UNSIGNED_BYTE&&(Z=s.R8)),k===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.R8UI),z===s.UNSIGNED_SHORT&&(Z=s.R16UI),z===s.UNSIGNED_INT&&(Z=s.R32UI),z===s.BYTE&&(Z=s.R8I),z===s.SHORT&&(Z=s.R16I),z===s.INT&&(Z=s.R32I)),k===s.RG&&(z===s.FLOAT&&(Z=s.RG32F),z===s.HALF_FLOAT&&(Z=s.RG16F),z===s.UNSIGNED_BYTE&&(Z=s.RG8)),k===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RG8UI),z===s.UNSIGNED_SHORT&&(Z=s.RG16UI),z===s.UNSIGNED_INT&&(Z=s.RG32UI),z===s.BYTE&&(Z=s.RG8I),z===s.SHORT&&(Z=s.RG16I),z===s.INT&&(Z=s.RG32I)),k===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),z===s.UNSIGNED_INT&&(Z=s.RGB32UI),z===s.BYTE&&(Z=s.RGB8I),z===s.SHORT&&(Z=s.RGB16I),z===s.INT&&(Z=s.RGB32I)),k===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),z===s.UNSIGNED_INT&&(Z=s.RGBA32UI),z===s.BYTE&&(Z=s.RGBA8I),z===s.SHORT&&(Z=s.RGBA16I),z===s.INT&&(Z=s.RGBA32I)),k===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),k===s.RGBA){const wt=it?yr:de.getTransfer(q);z===s.FLOAT&&(Z=s.RGBA32F),z===s.HALF_FLOAT&&(Z=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Z=wt===ge?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(C,k){let z;return C?k===null||k===Vn||k===As?z=s.DEPTH24_STENCIL8:k===nn?z=s.DEPTH32F_STENCIL8:k===oa&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===Vn||k===As?z=s.DEPTH_COMPONENT24:k===nn?z=s.DEPTH_COMPONENT32F:k===oa&&(z=s.DEPTH_COMPONENT16),z}function E(C,k){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==oi&&C.minFilter!==gi?Math.log2(Math.max(k.width,k.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?k.mipmaps.length:1}function T(C){const k=C.target;k.removeEventListener("dispose",T),R(k),k.isVideoTexture&&h.delete(k)}function P(C){const k=C.target;k.removeEventListener("dispose",P),_(k)}function R(C){const k=i.get(C);if(k.__webglInit===void 0)return;const z=C.source,q=u.get(z);if(q){const it=q[k.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(C),Object.keys(q).length===0&&u.delete(z)}i.remove(C)}function b(C){const k=i.get(C);s.deleteTexture(k.__webglTexture);const z=C.source,q=u.get(z);delete q[k.__cacheKey],r.memory.textures--}function _(C){const k=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(k.__webglFramebuffer[q]))for(let it=0;it<k.__webglFramebuffer[q].length;it++)s.deleteFramebuffer(k.__webglFramebuffer[q][it]);else s.deleteFramebuffer(k.__webglFramebuffer[q]);k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer[q])}else{if(Array.isArray(k.__webglFramebuffer))for(let q=0;q<k.__webglFramebuffer.length;q++)s.deleteFramebuffer(k.__webglFramebuffer[q]);else s.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&s.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let q=0;q<k.__webglColorRenderbuffer.length;q++)k.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(k.__webglColorRenderbuffer[q]);k.__webglDepthRenderbuffer&&s.deleteRenderbuffer(k.__webglDepthRenderbuffer)}const z=C.textures;for(let q=0,it=z.length;q<it;q++){const Z=i.get(z[q]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),r.memory.textures--),i.remove(z[q])}i.remove(C)}let A=0;function L(){A=0}function I(){const C=A;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),A+=1,C}function F(C){const k=[];return k.push(C.wrapS),k.push(C.wrapT),k.push(C.wrapR||0),k.push(C.magFilter),k.push(C.minFilter),k.push(C.anisotropy),k.push(C.internalFormat),k.push(C.format),k.push(C.type),k.push(C.generateMipmaps),k.push(C.premultiplyAlpha),k.push(C.flipY),k.push(C.unpackAlignment),k.push(C.colorSpace),k.join()}function O(C,k){const z=i.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){const q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,C,k);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+k)}function U(C,k){const z=i.get(C);if(C.version>0&&z.__version!==C.version){X(z,C,k);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+k)}function W(C,k){const z=i.get(C);if(C.version>0&&z.__version!==C.version){X(z,C,k);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+k)}function K(C,k){const z=i.get(C);if(C.version>0&&z.__version!==C.version){H(z,C,k);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+k)}const J={[ra]:s.REPEAT,[en]:s.CLAMP_TO_EDGE,[Xo]:s.MIRRORED_REPEAT},$={[oi]:s.NEAREST,[Zu]:s.NEAREST_MIPMAP_NEAREST,[ya]:s.NEAREST_MIPMAP_LINEAR,[gi]:s.LINEAR,[Gr]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},st={[ip]:s.NEVER,[lp]:s.ALWAYS,[np]:s.LESS,[md]:s.LEQUAL,[sp]:s.EQUAL,[op]:s.GEQUAL,[ap]:s.GREATER,[rp]:s.NOTEQUAL};function dt(C,k){if(k.type===nn&&t.has("OES_texture_float_linear")===!1&&(k.magFilter===gi||k.magFilter===Gr||k.magFilter===ya||k.magFilter===Hn||k.minFilter===gi||k.minFilter===Gr||k.minFilter===ya||k.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,J[k.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,J[k.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,J[k.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,$[k.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,$[k.minFilter]),k.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,st[k.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===oi||k.minFilter!==ya&&k.minFilter!==Hn||k.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,n.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function Ct(C,k){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,k.addEventListener("dispose",T));const q=k.source;let it=u.get(q);it===void 0&&(it={},u.set(q,it));const Z=F(k);if(Z!==C.__cacheKey){it[Z]===void 0&&(it[Z]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,z=!0),it[Z].usedTimes++;const wt=it[C.__cacheKey];wt!==void 0&&(it[C.__cacheKey].usedTimes--,wt.usedTimes===0&&b(k)),C.__cacheKey=Z,C.__webglTexture=it[Z].texture}return z}function X(C,k,z){let q=s.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),k.isData3DTexture&&(q=s.TEXTURE_3D);const it=Ct(C,k),Z=k.source;e.bindTexture(q,C.__webglTexture,s.TEXTURE0+z);const wt=i.get(Z);if(Z.version!==wt.__version||it===!0){e.activeTexture(s.TEXTURE0+z);const _t=de.getPrimaries(de.workingColorSpace),ut=k.colorSpace===_n?null:de.getPrimaries(k.colorSpace),Rt=k.colorSpace===_n||_t===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,k.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,k.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let nt=p(k.image,!1,n.maxTextureSize);nt=Dt(k,nt);const pt=a.convert(k.format,k.colorSpace),kt=a.convert(k.type);let At=M(k.internalFormat,pt,kt,k.colorSpace,k.isVideoTexture);dt(q,k);let gt;const Vt=k.mipmaps,Ot=k.isVideoTexture!==!0,ae=wt.__version===void 0||it===!0,N=Z.dataReady,yt=E(k,nt);if(k.isDepthTexture)At=x(k.format===Rs,k.type),ae&&(Ot?e.texStorage2D(s.TEXTURE_2D,1,At,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,At,nt.width,nt.height,0,pt,kt,null));else if(k.isDataTexture)if(Vt.length>0){Ot&&ae&&e.texStorage2D(s.TEXTURE_2D,yt,At,Vt[0].width,Vt[0].height);for(let Q=0,rt=Vt.length;Q<rt;Q++)gt=Vt[Q],Ot?N&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,gt.width,gt.height,pt,kt,gt.data):e.texImage2D(s.TEXTURE_2D,Q,At,gt.width,gt.height,0,pt,kt,gt.data);k.generateMipmaps=!1}else Ot?(ae&&e.texStorage2D(s.TEXTURE_2D,yt,At,nt.width,nt.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,pt,kt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,At,nt.width,nt.height,0,pt,kt,nt.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){Ot&&ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,At,Vt[0].width,Vt[0].height,nt.depth);for(let Q=0,rt=Vt.length;Q<rt;Q++)if(gt=Vt[Q],k.format!==vi)if(pt!==null)if(Ot){if(N)if(k.layerUpdates.size>0){const St=Tc(gt.width,gt.height,k.format,k.type);for(const Et of k.layerUpdates){const Ht=gt.data.subarray(Et*St/gt.data.BYTES_PER_ELEMENT,(Et+1)*St/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Et,gt.width,gt.height,1,pt,Ht)}k.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,gt.width,gt.height,nt.depth,pt,gt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,At,gt.width,gt.height,nt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,gt.width,gt.height,nt.depth,pt,kt,gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,At,gt.width,gt.height,nt.depth,0,pt,kt,gt.data)}else{Ot&&ae&&e.texStorage2D(s.TEXTURE_2D,yt,At,Vt[0].width,Vt[0].height);for(let Q=0,rt=Vt.length;Q<rt;Q++)gt=Vt[Q],k.format!==vi?pt!==null?Ot?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,gt.width,gt.height,pt,gt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,At,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?N&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,gt.width,gt.height,pt,kt,gt.data):e.texImage2D(s.TEXTURE_2D,Q,At,gt.width,gt.height,0,pt,kt,gt.data)}else if(k.isDataArrayTexture)if(Ot){if(ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,At,nt.width,nt.height,nt.depth),N)if(k.layerUpdates.size>0){const Q=Tc(nt.width,nt.height,k.format,k.type);for(const rt of k.layerUpdates){const St=nt.data.subarray(rt*Q/nt.data.BYTES_PER_ELEMENT,(rt+1)*Q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,rt,nt.width,nt.height,1,pt,kt,St)}k.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,kt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,At,nt.width,nt.height,nt.depth,0,pt,kt,nt.data);else if(k.isData3DTexture)Ot?(ae&&e.texStorage3D(s.TEXTURE_3D,yt,At,nt.width,nt.height,nt.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,kt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,At,nt.width,nt.height,nt.depth,0,pt,kt,nt.data);else if(k.isFramebufferTexture){if(ae)if(Ot)e.texStorage2D(s.TEXTURE_2D,yt,At,nt.width,nt.height);else{let Q=nt.width,rt=nt.height;for(let St=0;St<yt;St++)e.texImage2D(s.TEXTURE_2D,St,At,Q,rt,0,pt,kt,null),Q>>=1,rt>>=1}}else if(Vt.length>0){if(Ot&&ae){const Q=lt(Vt[0]);e.texStorage2D(s.TEXTURE_2D,yt,At,Q.width,Q.height)}for(let Q=0,rt=Vt.length;Q<rt;Q++)gt=Vt[Q],Ot?N&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,pt,kt,gt):e.texImage2D(s.TEXTURE_2D,Q,At,pt,kt,gt);k.generateMipmaps=!1}else if(Ot){if(ae){const Q=lt(nt);e.texStorage2D(s.TEXTURE_2D,yt,At,Q.width,Q.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,kt,nt)}else e.texImage2D(s.TEXTURE_2D,0,At,pt,kt,nt);g(k)&&f(q),wt.__version=Z.version,k.onUpdate&&k.onUpdate(k)}C.__version=k.version}function H(C,k,z){if(k.image.length!==6)return;const q=Ct(C,k),it=k.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+z);const Z=i.get(it);if(it.version!==Z.__version||q===!0){e.activeTexture(s.TEXTURE0+z);const wt=de.getPrimaries(de.workingColorSpace),_t=k.colorSpace===_n?null:de.getPrimaries(k.colorSpace),ut=k.colorSpace===_n||wt===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,k.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,k.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const Rt=k.isCompressedTexture||k.image[0].isCompressedTexture,nt=k.image[0]&&k.image[0].isDataTexture,pt=[];for(let rt=0;rt<6;rt++)!Rt&&!nt?pt[rt]=p(k.image[rt],!0,n.maxCubemapSize):pt[rt]=nt?k.image[rt].image:k.image[rt],pt[rt]=Dt(k,pt[rt]);const kt=pt[0],At=a.convert(k.format,k.colorSpace),gt=a.convert(k.type),Vt=M(k.internalFormat,At,gt,k.colorSpace),Ot=k.isVideoTexture!==!0,ae=Z.__version===void 0||q===!0,N=it.dataReady;let yt=E(k,kt);dt(s.TEXTURE_CUBE_MAP,k);let Q;if(Rt){Ot&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Vt,kt.width,kt.height);for(let rt=0;rt<6;rt++){Q=pt[rt].mipmaps;for(let St=0;St<Q.length;St++){const Et=Q[St];k.format!==vi?At!==null?Ot?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,Et.width,Et.height,At,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,Vt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,Et.width,Et.height,At,gt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,Vt,Et.width,Et.height,0,At,gt,Et.data)}}}else{if(Q=k.mipmaps,Ot&&ae){Q.length>0&&yt++;const rt=lt(pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Vt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(nt){Ot?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,pt[rt].width,pt[rt].height,At,gt,pt[rt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Vt,pt[rt].width,pt[rt].height,0,At,gt,pt[rt].data);for(let St=0;St<Q.length;St++){const Ht=Q[St].image[rt].image;Ot?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,Ht.width,Ht.height,At,gt,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,Vt,Ht.width,Ht.height,0,At,gt,Ht.data)}}else{Ot?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At,gt,pt[rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Vt,At,gt,pt[rt]);for(let St=0;St<Q.length;St++){const Et=Q[St];Ot?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,At,gt,Et.image[rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,Vt,At,gt,Et.image[rt])}}}g(k)&&f(s.TEXTURE_CUBE_MAP),Z.__version=it.version,k.onUpdate&&k.onUpdate(k)}C.__version=k.version}function tt(C,k,z,q,it,Z){const wt=a.convert(z.format,z.colorSpace),_t=a.convert(z.type),ut=M(z.internalFormat,wt,_t,z.colorSpace),Rt=i.get(k),nt=i.get(z);if(nt.__renderTarget=k,!Rt.__hasExternalTextures){const pt=Math.max(1,k.width>>Z),kt=Math.max(1,k.height>>Z);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,ut,pt,kt,k.depth,0,wt,_t,null):e.texImage2D(it,Z,ut,pt,kt,0,wt,_t,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),bt(k)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,it,nt.__webglTexture,0,ot(k)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,it,nt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function et(C,k,z){if(s.bindRenderbuffer(s.RENDERBUFFER,C),k.depthBuffer){const q=k.depthTexture,it=q&&q.isDepthTexture?q.type:null,Z=x(k.stencilBuffer,it),wt=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=ot(k);bt(k)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,Z,k.width,k.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,Z,k.width,k.height):s.renderbufferStorage(s.RENDERBUFFER,Z,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,C)}else{const q=k.textures;for(let it=0;it<q.length;it++){const Z=q[it],wt=a.convert(Z.format,Z.colorSpace),_t=a.convert(Z.type),ut=M(Z.internalFormat,wt,_t,Z.colorSpace),Rt=ot(k);z&&bt(k)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,ut,k.width,k.height):bt(k)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt,ut,k.width,k.height):s.renderbufferStorage(s.RENDERBUFFER,ut,k.width,k.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ct(C,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(k.depthTexture);q.__renderTarget=k,(!q.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)&&(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),O(k.depthTexture,0);const it=q.__webglTexture,Z=ot(k);if(k.depthTexture.format===ks)bt(k)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(k.depthTexture.format===Rs)bt(k)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function xt(C){const k=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),q){const it=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,q.removeEventListener("dispose",it)};q.addEventListener("dispose",it),k.__depthDisposeCallback=it}k.__boundDepthTexture=q}if(C.depthTexture&&!k.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ct(k.__webglFramebuffer,C)}else if(z){k.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer[q]),k.__webglDepthbuffer[q]===void 0)k.__webglDepthbuffer[q]=s.createRenderbuffer(),et(k.__webglDepthbuffer[q],C,!1);else{const it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=k.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=s.createRenderbuffer(),et(k.__webglDepthbuffer,C,!1);else{const q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=k.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(C,k,z){const q=i.get(C);k!==void 0&&tt(q.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&xt(C)}function Bt(C){const k=C.texture,z=i.get(C),q=i.get(k);C.addEventListener("dispose",P);const it=C.textures,Z=C.isWebGLCubeRenderTarget===!0,wt=it.length>1;if(wt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=k.version,r.memory.textures++),Z){z.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(k.mipmaps&&k.mipmaps.length>0){z.__webglFramebuffer[_t]=[];for(let ut=0;ut<k.mipmaps.length;ut++)z.__webglFramebuffer[_t][ut]=s.createFramebuffer()}else z.__webglFramebuffer[_t]=s.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){z.__webglFramebuffer=[];for(let _t=0;_t<k.mipmaps.length;_t++)z.__webglFramebuffer[_t]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(wt)for(let _t=0,ut=it.length;_t<ut;_t++){const Rt=i.get(it[_t]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=s.createTexture(),r.memory.textures++)}if(C.samples>0&&bt(C)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let _t=0;_t<it.length;_t++){const ut=it[_t];z.__webglColorRenderbuffer[_t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[_t]);const Rt=a.convert(ut.format,ut.colorSpace),nt=a.convert(ut.type),pt=M(ut.internalFormat,Rt,nt,ut.colorSpace,C.isXRRenderTarget===!0),kt=ot(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,pt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,z.__webglColorRenderbuffer[_t])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),et(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),dt(s.TEXTURE_CUBE_MAP,k);for(let _t=0;_t<6;_t++)if(k.mipmaps&&k.mipmaps.length>0)for(let ut=0;ut<k.mipmaps.length;ut++)tt(z.__webglFramebuffer[_t][ut],C,k,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ut);else tt(z.__webglFramebuffer[_t],C,k,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(k)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let _t=0,ut=it.length;_t<ut;_t++){const Rt=it[_t],nt=i.get(Rt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),dt(s.TEXTURE_2D,Rt),tt(z.__webglFramebuffer,C,Rt,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,0),g(Rt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let _t=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_t=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(_t,q.__webglTexture),dt(_t,k),k.mipmaps&&k.mipmaps.length>0)for(let ut=0;ut<k.mipmaps.length;ut++)tt(z.__webglFramebuffer[ut],C,k,s.COLOR_ATTACHMENT0,_t,ut);else tt(z.__webglFramebuffer,C,k,s.COLOR_ATTACHMENT0,_t,0);g(k)&&f(_t),e.unbindTexture()}C.depthBuffer&&xt(C)}function vt(C){const k=C.textures;for(let z=0,q=k.length;z<q;z++){const it=k[z];if(g(it)){const Z=y(C),wt=i.get(it).__webglTexture;e.bindTexture(Z,wt),f(Z),e.unbindTexture()}}}const Gt=[],D=[];function Nt(C){if(C.samples>0){if(bt(C)===!1){const k=C.textures,z=C.width,q=C.height;let it=s.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=i.get(C),_t=k.length>1;if(_t)for(let ut=0;ut<k.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let ut=0;ut<k.length;ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),_t){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[ut]);const Rt=i.get(k[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Rt,0)}s.blitFramebuffer(0,0,z,q,0,0,z,q,it,s.NEAREST),l===!0&&(Gt.length=0,D.length=0,Gt.push(s.COLOR_ATTACHMENT0+ut),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Gt.push(Z),D.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_t)for(let ut=0;ut<k.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,wt.__webglColorRenderbuffer[ut]);const Rt=i.get(k[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,Rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const k=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[k])}}}function ot(C){return Math.min(n.maxSamples,C.samples)}function bt(C){const k=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function ht(C){const k=r.render.frame;h.get(C)!==k&&(h.set(C,k),C.update())}function Dt(C,k){const z=C.colorSpace,q=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Cs&&z!==_n&&(de.getTransfer(z)===ge?(q!==vi||it!==on)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),k}function lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=K,this.rebindTextures=Mt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=bt}function yv(s,t){function e(i,n=_n){let a;const r=de.getTransfer(n);if(i===on)return s.UNSIGNED_BYTE;if(i===Ll)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Dl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===od)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return s.BYTE;if(i===rd)return s.SHORT;if(i===oa)return s.UNSIGNED_SHORT;if(i===Il)return s.INT;if(i===Vn)return s.UNSIGNED_INT;if(i===nn)return s.FLOAT;if(i===ha)return s.HALF_FLOAT;if(i===ld)return s.ALPHA;if(i===cd)return s.RGB;if(i===vi)return s.RGBA;if(i===hd)return s.LUMINANCE;if(i===dd)return s.LUMINANCE_ALPHA;if(i===ks)return s.DEPTH_COMPONENT;if(i===Rs)return s.DEPTH_STENCIL;if(i===ud)return s.RED;if(i===Fl)return s.RED_INTEGER;if(i===pd)return s.RG;if(i===Bl)return s.RG_INTEGER;if(i===Ol)return s.RGBA_INTEGER;if(i===hr||i===dr||i===ur||i===pr)if(r===ge)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===hr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===hr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ur)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jo||i===qo||i===$o||i===Zo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===jo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$o)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qo||i===Jo||i===tl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Qo||i===Jo)return r===ge?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===tl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===el||i===il||i===nl||i===sl||i===al||i===rl||i===ol||i===ll||i===cl||i===hl||i===dl||i===ul||i===pl||i===fl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===el)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===al)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ll)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fr||i===ml||i===gl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===fr)return r===ge?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fd||i===vl||i===bl||i===xl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===fr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===vl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const Mv={type:"move"};class go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const p of t.hand.values()){const g=e.getJointPose(p,i),f=this._getHandJoint(c,p);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,v=.005;c.inputState.pinching&&u>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mv)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new he;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Sv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new ii,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Gi({vertexShader:wv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Fr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ev extends Wn{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,v=null;const p=new Sv,g=e.getContextAttributes();let f=null,y=null;const M=[],x=[],E=new Yt;let T=null;const P=new Mi;P.viewport=new Pe;const R=new Mi;R.viewport=new Pe;const b=[P,R],_=new Kp;let A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let H=M[X];return H===void 0&&(H=new go,M[X]=H),H.getTargetRaySpace()},this.getControllerGrip=function(X){let H=M[X];return H===void 0&&(H=new go,M[X]=H),H.getGripSpace()},this.getHand=function(X){let H=M[X];return H===void 0&&(H=new go,M[X]=H),H.getHandSpace()};function I(X){const H=x.indexOf(X.inputSource);if(H===-1)return;const tt=M[H];tt!==void 0&&(tt.update(X.inputSource,X.frame,c||r),tt.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",O);for(let X=0;X<M.length;X++){const H=x[X];H!==null&&(x[X]=null,M[X].disconnect(H))}A=null,L=null,p.reset(),t.setRenderTarget(f),m=null,u=null,d=null,n=null,y=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(f=t.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",F),n.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let tt=null,et=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?Rs:ks,et=g.stencil?As:Vn);const xt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(xt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Kn(u.textureWidth,u.textureHeight,{format:vi,type:on,depthTexture:new Td(u.textureWidth,u.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(n,e,tt),n.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Kn(m.framebufferWidth,m.framebufferHeight,{format:vi,type:on,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),Ct.setContext(n),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(X){for(let H=0;H<X.removed.length;H++){const tt=X.removed[H],et=x.indexOf(tt);et>=0&&(x[et]=null,M[et].disconnect(tt))}for(let H=0;H<X.added.length;H++){const tt=X.added[H];let et=x.indexOf(tt);if(et===-1){for(let xt=0;xt<M.length;xt++)if(xt>=x.length){x.push(tt),et=xt;break}else if(x[xt]===null){x[xt]=tt,et=xt;break}if(et===-1)break}const ct=M[et];ct&&ct.connect(tt)}}const U=new B,W=new B;function K(X,H,tt){U.setFromMatrixPosition(H.matrixWorld),W.setFromMatrixPosition(tt.matrixWorld);const et=U.distanceTo(W),ct=H.projectionMatrix.elements,xt=tt.projectionMatrix.elements,Mt=ct[14]/(ct[10]-1),Bt=ct[14]/(ct[10]+1),vt=(ct[9]+1)/ct[5],Gt=(ct[9]-1)/ct[5],D=(ct[8]-1)/ct[0],Nt=(xt[8]+1)/xt[0],ot=Mt*D,bt=Mt*Nt,ht=et/(-D+Nt),Dt=ht*-D;if(H.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Dt),X.translateZ(ht),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ct[10]===-1)X.projectionMatrix.copy(H.projectionMatrix),X.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const lt=Mt+ht,C=Bt+ht,k=ot-Dt,z=bt+(et-Dt),q=vt*Bt/C*lt,it=Gt*Bt/C*lt;X.projectionMatrix.makePerspective(k,z,q,it,lt,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function J(X,H){H===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(H.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let H=X.near,tt=X.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(tt=p.depthFar)),_.near=R.near=P.near=H,_.far=R.far=P.far=tt,(A!==_.near||L!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,L=_.far),P.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,_.layers.mask=P.layers.mask|R.layers.mask;const et=X.parent,ct=_.cameras;J(_,et);for(let xt=0;xt<ct.length;xt++)J(ct[xt],et);ct.length===2?K(_,P,R):_.projectionMatrix.copy(P.projectionMatrix),$(X,_,et)};function $(X,H,tt){tt===null?X.matrix.copy(H.matrixWorld):(X.matrix.copy(tt.matrixWorld),X.matrix.invert(),X.matrix.multiply(H.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(H.projectionMatrix),X.projectionMatrixInverse.copy(H.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=_l*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(_)};let st=null;function dt(X,H){if(h=H.getViewerPose(c||r),v=H,h!==null){const tt=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let et=!1;tt.length!==_.cameras.length&&(_.cameras.length=0,et=!0);for(let xt=0;xt<tt.length;xt++){const Mt=tt[xt];let Bt=null;if(m!==null)Bt=m.getViewport(Mt);else{const Gt=d.getViewSubImage(u,Mt);Bt=Gt.viewport,xt===0&&(t.setRenderTargetTextures(y,Gt.colorTexture,u.ignoreDepthValues?void 0:Gt.depthStencilTexture),t.setRenderTarget(y))}let vt=b[xt];vt===void 0&&(vt=new Mi,vt.layers.enable(xt),vt.viewport=new Pe,b[xt]=vt),vt.matrix.fromArray(Mt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Mt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),xt===0&&(_.matrix.copy(vt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),et===!0&&_.cameras.push(vt)}const ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")){const xt=d.getDepthInformation(tt[0]);xt&&xt.isValid&&xt.texture&&p.init(t,xt,n.renderState)}}for(let tt=0;tt<M.length;tt++){const et=x[tt],ct=M[tt];et!==null&&ct!==void 0&&ct.update(et,H,c||r)}st&&st(X,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),v=null}const Ct=new Ad;Ct.setAnimationLoop(dt),this.setAnimationLoop=function(X){st=X},this.dispose=function(){}}}const Dn=new Ve,Pv=new we;function Tv(s,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,wd(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function n(g,f,y,M,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(g,f):f.isMeshToonMaterial?(a(g,f),d(g,f)):f.isMeshPhongMaterial?(a(g,f),h(g,f)):f.isMeshStandardMaterial?(a(g,f),u(g,f),f.isMeshPhysicalMaterial&&m(g,f,x)):f.isMeshMatcapMaterial?(a(g,f),v(g,f)):f.isMeshDepthMaterial?a(g,f):f.isMeshDistanceMaterial?(a(g,f),p(g,f)):f.isMeshNormalMaterial?a(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,y,M):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===je&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===je&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const y=t.get(f),M=y.envMap,x=y.envMapRotation;M&&(g.envMap.value=M,Dn.copy(x),Dn.x*=-1,Dn.y*=-1,Dn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Dn.y*=-1,Dn.z*=-1),g.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(Dn)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,y,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=M*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,y){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===je&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function p(g,f){const y=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Av(s,t,e,i){let n={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const x=M.program;i.uniformBlockBinding(y,x)}function c(y,M){let x=n[y.id];x===void 0&&(v(y),x=h(y),n[y.id]=x,y.addEventListener("dispose",g));const E=M.program;i.updateUBOMapping(y,E);const T=t.render.frame;a[y.id]!==T&&(u(y),a[y.id]=T)}function h(y){const M=d();y.__bindingPointIndex=M;const x=s.createBuffer(),E=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,E,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,x),x}function d(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const M=n[y.id],x=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,P=x.length;T<P;T++){const R=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,_=R.length;b<_;b++){const A=R[b];if(m(A,T,b,E)===!0){const L=A.__offset,I=Array.isArray(A.value)?A.value:[A.value];let F=0;for(let O=0;O<I.length;O++){const U=I[O],W=p(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,L+F,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,F),F+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(y,M,x,E){const T=y.value,P=M+"_"+x;if(E[P]===void 0)return typeof T=="number"||typeof T=="boolean"?E[P]=T:E[P]=T.clone(),!0;{const R=E[P];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return E[P]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function v(y){const M=y.uniforms;let x=0;const E=16;for(let P=0,R=M.length;P<R;P++){const b=Array.isArray(M[P])?M[P]:[M[P]];for(let _=0,A=b.length;_<A;_++){const L=b[_],I=Array.isArray(L.value)?L.value:[L.value];for(let F=0,O=I.length;F<O;F++){const U=I[F],W=p(U),K=x%E,J=K%W.boundary,$=K+J;x+=J,$!==0&&E-$<W.storage&&(x+=E-$),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=W.storage}}}const T=x%E;return T>0&&(x+=E-T),y.__size=x,y.__cache={},this}function p(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete a[M.id]}function f(){for(const y in n)s.deleteBuffer(n[y]);r=[],n={},a={}}return{bind:l,update:c,dispose:f}}class Rv{constructor(t={}){const{canvas:e=dp(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const v=new Uint32Array(4),p=new Int32Array(4);let g=null,f=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pi,this.toneMapping=wn,this.toneMappingExposure=1;const x=this;let E=!1,T=0,P=0,R=null,b=-1,_=null;const A=new Pe,L=new Pe;let I=null;const F=new ee(0);let O=0,U=e.width,W=e.height,K=1,J=null,$=null;const st=new Pe(0,0,U,W),dt=new Pe(0,0,U,W);let Ct=!1;const X=new Pd;let H=!1,tt=!1;this.transmissionResolutionScale=1;const et=new we,ct=new we,xt=new B,Mt=new Pe,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function Gt(){return R===null?K:1}let D=i;function Nt(S,G){return e.getContext(S,G)}try{const S={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cl}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Et,!1),D===null){const G="webgl2";if(D=Nt(G,S),D===null)throw Nt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ot,bt,ht,Dt,lt,C,k,z,q,it,Z,wt,_t,ut,Rt,nt,pt,kt,At,gt,Vt,Ot,ae,N;function yt(){ot=new N0(D),ot.init(),Ot=new yv(D,ot),bt=new L0(D,ot,t,Ot),ht=new xv(D,ot),bt.reverseDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),Dt=new z0(D),lt=new rv,C=new _v(D,ot,ht,lt,bt,Ot,Dt),k=new F0(x),z=new U0(x),q=new jp(D),ae=new C0(D,q),it=new G0(D,q,Dt,ae),Z=new K0(D,it,q,Dt),At=new V0(D,bt,C),nt=new D0(lt),wt=new av(x,k,z,ot,bt,ae,nt),_t=new Tv(x,lt),ut=new lv,Rt=new fv(ot),kt=new R0(x,k,z,ht,Z,m,l),pt=new vv(x,Z,bt),N=new Av(D,Dt,bt,ht),gt=new I0(D,ot,Dt),Vt=new H0(D,ot,Dt),Dt.programs=wt.programs,x.capabilities=bt,x.extensions=ot,x.properties=lt,x.renderLists=ut,x.shadowMap=pt,x.state=ht,x.info=Dt}yt();const Q=new Ev(x,D);this.xr=Q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const S=ot.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ot.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(S){S!==void 0&&(K=S,this.setSize(U,W,!1))},this.getSize=function(S){return S.set(U,W)},this.setSize=function(S,G,j=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=S,W=G,e.width=Math.floor(S*K),e.height=Math.floor(G*K),j===!0&&(e.style.width=S+"px",e.style.height=G+"px"),this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(U*K,W*K).floor()},this.setDrawingBufferSize=function(S,G,j){U=S,W=G,K=j,e.width=Math.floor(S*j),e.height=Math.floor(G*j),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(A)},this.getViewport=function(S){return S.copy(st)},this.setViewport=function(S,G,j,Y){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,G,j,Y),ht.viewport(A.copy(st).multiplyScalar(K).round())},this.getScissor=function(S){return S.copy(dt)},this.setScissor=function(S,G,j,Y){S.isVector4?dt.set(S.x,S.y,S.z,S.w):dt.set(S,G,j,Y),ht.scissor(L.copy(dt).multiplyScalar(K).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(S){ht.setScissorTest(Ct=S)},this.setOpaqueSort=function(S){J=S},this.setTransparentSort=function(S){$=S},this.getClearColor=function(S){return S.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(S=!0,G=!0,j=!0){let Y=0;if(S){let V=!1;if(R!==null){const at=R.texture.format;V=at===Ol||at===Bl||at===Fl}if(V){const at=R.texture.type,ft=at===on||at===Vn||at===oa||at===As||at===Ll||at===Dl,mt=kt.getClearColor(),Pt=kt.getClearAlpha(),It=mt.r,Ut=mt.g,Lt=mt.b;ft?(v[0]=It,v[1]=Ut,v[2]=Lt,v[3]=Pt,D.clearBufferuiv(D.COLOR,0,v)):(p[0]=It,p[1]=Ut,p[2]=Lt,p[3]=Pt,D.clearBufferiv(D.COLOR,0,p))}else Y|=D.COLOR_BUFFER_BIT}G&&(Y|=D.DEPTH_BUFFER_BIT),j&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),kt.dispose(),ut.dispose(),Rt.dispose(),lt.dispose(),k.dispose(),z.dispose(),Z.dispose(),ae.dispose(),N.dispose(),wt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ln),Q.removeEventListener("sessionend",Hi),ci.stop()};function rt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const S=Dt.autoReset,G=pt.enabled,j=pt.autoUpdate,Y=pt.needsUpdate,V=pt.type;yt(),Dt.autoReset=S,pt.enabled=G,pt.autoUpdate=j,pt.needsUpdate=Y,pt.type=V}function Et(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ht(S){const G=S.target;G.removeEventListener("dispose",Ht),_e(G)}function _e(S){ye(S),lt.remove(S)}function ye(S){const G=lt.get(S).programs;G!==void 0&&(G.forEach(function(j){wt.releaseProgram(j)}),S.isShaderMaterial&&wt.releaseShaderCache(S))}this.renderBufferDirect=function(S,G,j,Y,V,at){G===null&&(G=Bt);const ft=V.isMesh&&V.matrixWorld.determinant()<0,mt=ma(S,G,j,Y,V);ht.setMaterial(Y,ft);let Pt=j.index,It=1;if(Y.wireframe===!0){if(Pt=it.getWireframeAttribute(j),Pt===void 0)return;It=2}const Ut=j.drawRange,Lt=j.attributes.position;let Kt=Ut.start*It,ie=(Ut.start+Ut.count)*It;at!==null&&(Kt=Math.max(Kt,at.start*It),ie=Math.min(ie,(at.start+at.count)*It)),Pt!==null?(Kt=Math.max(Kt,0),ie=Math.min(ie,Pt.count)):Lt!=null&&(Kt=Math.max(Kt,0),ie=Math.min(ie,Lt.count));const me=ie-Kt;if(me<0||me===1/0)return;ae.setup(V,Y,mt,j,Pt);let ne,Jt=gt;if(Pt!==null&&(ne=q.get(Pt),Jt=Vt,Jt.setIndex(ne)),V.isMesh)Y.wireframe===!0?(ht.setLineWidth(Y.wireframeLinewidth*Gt()),Jt.setMode(D.LINES)):Jt.setMode(D.TRIANGLES);else if(V.isLine){let Ft=Y.linewidth;Ft===void 0&&(Ft=1),ht.setLineWidth(Ft*Gt()),V.isLineSegments?Jt.setMode(D.LINES):V.isLineLoop?Jt.setMode(D.LINE_LOOP):Jt.setMode(D.LINE_STRIP)}else V.isPoints?Jt.setMode(D.POINTS):V.isSprite&&Jt.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Jt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Jt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ft=V._multiDrawStarts,Me=V._multiDrawCounts,Zt=V._multiDrawCount,se=Pt?q.get(Pt).bytesPerElement:1,re=lt.get(Y).currentProgram.getUniforms();for(let jt=0;jt<Zt;jt++)re.setValue(D,"_gl_DrawID",jt),Jt.render(Ft[jt]/se,Me[jt])}else if(V.isInstancedMesh)Jt.renderInstances(Kt,me,V.count);else if(j.isInstancedBufferGeometry){const Ft=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Me=Math.min(j.instanceCount,Ft);Jt.renderInstances(Kt,me,Me)}else Jt.render(Kt,me)};function le(S,G,j){S.transparent===!0&&S.side===mi&&S.forceSinglePass===!1?(S.side=je,S.needsUpdate=!0,Pn(S,G,j),S.side=ki,S.needsUpdate=!0,Pn(S,G,j),S.side=mi):Pn(S,G,j)}this.compile=function(S,G,j=null){j===null&&(j=S),f=Rt.get(j),f.init(G),M.push(f),j.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),S!==j&&S.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),f.setupLights();const Y=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const at=V.material;if(at)if(Array.isArray(at))for(let ft=0;ft<at.length;ft++){const mt=at[ft];le(mt,j,V),Y.add(mt)}else le(at,j,V),Y.add(at)}),M.pop(),f=null,Y},this.compileAsync=function(S,G,j=null){const Y=this.compile(S,G,j);return new Promise(V=>{function at(){if(Y.forEach(function(ft){lt.get(ft).currentProgram.isReady()&&Y.delete(ft)}),Y.size===0){V(S);return}setTimeout(at,10)}ot.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Be=null;function qe(S){Be&&Be(S)}function ln(){ci.stop()}function Hi(){ci.start()}const ci=new Ad;ci.setAnimationLoop(qe),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(S){Be=S,Q.setAnimationLoop(S),S===null?ci.stop():ci.start()},Q.addEventListener("sessionstart",ln),Q.addEventListener("sessionend",Hi),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,G,R),f=Rt.get(S,M.length),f.init(G),M.push(f),ct.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),X.setFromProjectionMatrix(ct),tt=this.localClippingEnabled,H=nt.init(this.clippingPlanes,tt),g=ut.get(S,y.length),g.init(),y.push(g),Q.enabled===!0&&Q.isPresenting===!0){const at=x.xr.getDepthSensingMesh();at!==null&&zi(at,G,-1/0,x.sortObjects)}zi(S,G,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(J,$),vt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,vt&&kt.addToRenderList(g,S),this.info.render.frame++,H===!0&&nt.beginShadows();const j=f.state.shadowsArray;pt.render(j,S,G),H===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,V=g.transmissive;if(f.setupLights(),G.isArrayCamera){const at=G.cameras;if(V.length>0)for(let ft=0,mt=at.length;ft<mt;ft++){const Pt=at[ft];Fs(Y,V,S,Pt)}vt&&kt.render(S);for(let ft=0,mt=at.length;ft<mt;ft++){const Pt=at[ft];Ds(g,S,Pt,Pt.viewport)}}else V.length>0&&Fs(Y,V,S,G),vt&&kt.render(S),Ds(g,S,G);R!==null&&P===0&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(x,S,G),ae.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(f=M[M.length-1],H===!0&&nt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function zi(S,G,j,Y){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||X.intersectsSprite(S)){Y&&Mt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ct);const ft=Z.update(S),mt=S.material;mt.visible&&g.push(S,ft,mt,j,Mt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||X.intersectsObject(S))){const ft=Z.update(S),mt=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Mt.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Mt.copy(ft.boundingSphere.center)),Mt.applyMatrix4(S.matrixWorld).applyMatrix4(ct)),Array.isArray(mt)){const Pt=ft.groups;for(let It=0,Ut=Pt.length;It<Ut;It++){const Lt=Pt[It],Kt=mt[Lt.materialIndex];Kt&&Kt.visible&&g.push(S,ft,Kt,j,Mt.z,Lt)}}else mt.visible&&g.push(S,ft,mt,j,Mt.z,null)}}const at=S.children;for(let ft=0,mt=at.length;ft<mt;ft++)zi(at[ft],G,j,Y)}function Ds(S,G,j,Y){const V=S.opaque,at=S.transmissive,ft=S.transparent;f.setupLightsView(j),H===!0&&nt.setGlobalState(x.clippingPlanes,j),Y&&ht.viewport(A.copy(Y)),V.length>0&&En(V,G,j),at.length>0&&En(at,G,j),ft.length>0&&En(ft,G,j),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Fs(S,G,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new Kn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?ha:on,minFilter:Hn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const at=f.state.transmissionRenderTarget[Y.id],ft=Y.viewport||A;at.setSize(ft.z*x.transmissionResolutionScale,ft.w*x.transmissionResolutionScale);const mt=x.getRenderTarget();x.setRenderTarget(at),x.getClearColor(F),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),vt&&kt.render(j);const Pt=x.toneMapping;x.toneMapping=wn;const It=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),H===!0&&nt.setGlobalState(x.clippingPlanes,Y),En(S,j,Y),C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let Lt=0,Kt=G.length;Lt<Kt;Lt++){const ie=G[Lt],me=ie.object,ne=ie.geometry,Jt=ie.material,Ft=ie.group;if(Jt.side===mi&&me.layers.test(Y.layers)){const Me=Jt.side;Jt.side=je,Jt.needsUpdate=!0,Bs(me,j,Y,ne,Jt,Ft),Jt.side=Me,Jt.needsUpdate=!0,Ut=!0}}Ut===!0&&(C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at))}x.setRenderTarget(mt),x.setClearColor(F,O),It!==void 0&&(Y.viewport=It),x.toneMapping=Pt}function En(S,G,j){const Y=G.isScene===!0?G.overrideMaterial:null;for(let V=0,at=S.length;V<at;V++){const ft=S[V],mt=ft.object,Pt=ft.geometry,It=Y===null?ft.material:Y,Ut=ft.group;mt.layers.test(j.layers)&&Bs(mt,G,j,Pt,It,Ut)}}function Bs(S,G,j,Y,V,at){S.onBeforeRender(x,G,j,Y,V,at),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(x,G,j,Y,S,at),V.transparent===!0&&V.side===mi&&V.forceSinglePass===!1?(V.side=je,V.needsUpdate=!0,x.renderBufferDirect(j,G,Y,V,S,at),V.side=ki,V.needsUpdate=!0,x.renderBufferDirect(j,G,Y,V,S,at),V.side=mi):x.renderBufferDirect(j,G,Y,V,S,at),S.onAfterRender(x,G,j,Y,V,at)}function Pn(S,G,j){G.isScene!==!0&&(G=Bt);const Y=lt.get(S),V=f.state.lights,at=f.state.shadowsArray,ft=V.state.version,mt=wt.getParameters(S,V.state,at,G,j),Pt=wt.getProgramCacheKey(mt);let It=Y.programs;Y.environment=S.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(S.isMeshStandardMaterial?z:k).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,It===void 0&&(S.addEventListener("dispose",Ht),It=new Map,Y.programs=It);let Ut=It.get(Pt);if(Ut!==void 0){if(Y.currentProgram===Ut&&Y.lightsStateVersion===ft)return Us(S,mt),Ut}else mt.uniforms=wt.getUniforms(S),S.onBeforeCompile(mt,x),Ut=wt.acquireProgram(mt,Pt),It.set(Pt,Ut),Y.uniforms=mt.uniforms;const Lt=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=nt.uniform),Us(S,mt),Y.needsLights=va(S),Y.lightsStateVersion=ft,Y.needsLights&&(Lt.ambientLightColor.value=V.state.ambient,Lt.lightProbe.value=V.state.probe,Lt.directionalLights.value=V.state.directional,Lt.directionalLightShadows.value=V.state.directionalShadow,Lt.spotLights.value=V.state.spot,Lt.spotLightShadows.value=V.state.spotShadow,Lt.rectAreaLights.value=V.state.rectArea,Lt.ltc_1.value=V.state.rectAreaLTC1,Lt.ltc_2.value=V.state.rectAreaLTC2,Lt.pointLights.value=V.state.point,Lt.pointLightShadows.value=V.state.pointShadow,Lt.hemisphereLights.value=V.state.hemi,Lt.directionalShadowMap.value=V.state.directionalShadowMap,Lt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Lt.spotShadowMap.value=V.state.spotShadowMap,Lt.spotLightMatrix.value=V.state.spotLightMatrix,Lt.spotLightMap.value=V.state.spotLightMap,Lt.pointShadowMap.value=V.state.pointShadowMap,Lt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Ut,Y.uniformsList=null,Ut}function Os(S){if(S.uniformsList===null){const G=S.currentProgram.getUniforms();S.uniformsList=gr.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function Us(S,G){const j=lt.get(S);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function ma(S,G,j,Y,V){G.isScene!==!0&&(G=Bt),C.resetTextureUnits();const at=G.fog,ft=Y.isMeshStandardMaterial?G.environment:null,mt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Cs,Pt=(Y.isMeshStandardMaterial?z:k).get(Y.envMap||ft),It=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ut=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Lt=!!j.morphAttributes.position,Kt=!!j.morphAttributes.normal,ie=!!j.morphAttributes.color;let me=wn;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(me=x.toneMapping);const ne=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Jt=ne!==void 0?ne.length:0,Ft=lt.get(Y),Me=f.state.lights;if(H===!0&&(tt===!0||S!==_)){const pe=S===_&&Y.id===b;nt.setState(Y,S,pe)}let Zt=!1;Y.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Me.state.version||Ft.outputColorSpace!==mt||V.isBatchedMesh&&Ft.batching===!1||!V.isBatchedMesh&&Ft.batching===!0||V.isBatchedMesh&&Ft.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ft.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ft.instancing===!1||!V.isInstancedMesh&&Ft.instancing===!0||V.isSkinnedMesh&&Ft.skinning===!1||!V.isSkinnedMesh&&Ft.skinning===!0||V.isInstancedMesh&&Ft.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ft.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ft.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ft.instancingMorph===!1&&V.morphTexture!==null||Ft.envMap!==Pt||Y.fog===!0&&Ft.fog!==at||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==nt.numPlanes||Ft.numIntersection!==nt.numIntersection)||Ft.vertexAlphas!==It||Ft.vertexTangents!==Ut||Ft.morphTargets!==Lt||Ft.morphNormals!==Kt||Ft.morphColors!==ie||Ft.toneMapping!==me||Ft.morphTargetsCount!==Jt)&&(Zt=!0):(Zt=!0,Ft.__version=Y.version);let se=Ft.currentProgram;Zt===!0&&(se=Pn(Y,G,V));let re=!1,jt=!1,Te=!1;const Qt=se.getUniforms(),Ee=Ft.uniforms;if(ht.useProgram(se.program)&&(re=!0,jt=!0,Te=!0),Y.id!==b&&(b=Y.id,jt=!0),re||_!==S){ht.buffers.depth.getReversed()?(et.copy(S.projectionMatrix),pp(et),fp(et),Qt.setValue(D,"projectionMatrix",et)):Qt.setValue(D,"projectionMatrix",S.projectionMatrix),Qt.setValue(D,"viewMatrix",S.matrixWorldInverse);const fe=Qt.map.cameraPosition;fe!==void 0&&fe.setValue(D,xt.setFromMatrixPosition(S.matrixWorld)),bt.logarithmicDepthBuffer&&Qt.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Qt.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),_!==S&&(_=S,jt=!0,Te=!0)}if(V.isSkinnedMesh){Qt.setOptional(D,V,"bindMatrix"),Qt.setOptional(D,V,"bindMatrixInverse");const pe=V.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),Qt.setValue(D,"boneTexture",pe.boneTexture,C))}V.isBatchedMesh&&(Qt.setOptional(D,V,"batchingTexture"),Qt.setValue(D,"batchingTexture",V._matricesTexture,C),Qt.setOptional(D,V,"batchingIdTexture"),Qt.setValue(D,"batchingIdTexture",V._indirectTexture,C),Qt.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&Qt.setValue(D,"batchingColorTexture",V._colorsTexture,C));const Oe=j.morphAttributes;if((Oe.position!==void 0||Oe.normal!==void 0||Oe.color!==void 0)&&At.update(V,j,se),(jt||Ft.receiveShadow!==V.receiveShadow)&&(Ft.receiveShadow=V.receiveShadow,Qt.setValue(D,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Ee.envMap.value=Pt,Ee.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(Ee.envMapIntensity.value=G.environmentIntensity),jt&&(Qt.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&ga(Ee,Te),at&&Y.fog===!0&&_t.refreshFogUniforms(Ee,at),_t.refreshMaterialUniforms(Ee,Y,K,W,f.state.transmissionRenderTarget[S.id]),gr.upload(D,Os(Ft),Ee,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(gr.upload(D,Os(Ft),Ee,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Qt.setValue(D,"center",V.center),Qt.setValue(D,"modelViewMatrix",V.modelViewMatrix),Qt.setValue(D,"normalMatrix",V.normalMatrix),Qt.setValue(D,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const pe=Y.uniformsGroups;for(let fe=0,$e=pe.length;fe<$e;fe++){const He=pe[fe];N.update(He,se),N.bind(He,se)}}return se}function ga(S,G){S.ambientLightColor.needsUpdate=G,S.lightProbe.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function va(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,G,j){lt.get(S.texture).__webglTexture=G,lt.get(S.depthTexture).__webglTexture=j;const Y=lt.get(S);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=j===void 0,Y.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,G){const j=lt.get(S);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};const ce=D.createFramebuffer();this.setRenderTarget=function(S,G=0,j=0){R=S,T=G,P=j;let Y=!0,V=null,at=!1,ft=!1;if(S){const Pt=lt.get(S);if(Pt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Pt.__webglFramebuffer===void 0)C.setupRenderTarget(S);else if(Pt.__hasExternalTextures)C.rebindTextures(S,lt.get(S.texture).__webglTexture,lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Lt=S.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&lt.has(Lt)&&(S.width!==Lt.image.width||S.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(S)}}const It=S.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ft=!0);const Ut=lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[G])?V=Ut[G][j]:V=Ut[G],at=!0):S.samples>0&&C.useMultisampledRTT(S)===!1?V=lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?V=Ut[j]:V=Ut,A.copy(S.viewport),L.copy(S.scissor),I=S.scissorTest}else A.copy(st).multiplyScalar(K).floor(),L.copy(dt).multiplyScalar(K).floor(),I=Ct;if(j!==0&&(V=ce),ht.bindFramebuffer(D.FRAMEBUFFER,V)&&Y&&ht.drawBuffers(S,V),ht.viewport(A),ht.scissor(L),ht.setScissorTest(I),at){const Pt=lt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pt.__webglTexture,j)}else if(ft){const Pt=lt.get(S.texture),It=G;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.__webglTexture,j,It)}else if(S!==null&&j!==0){const Pt=lt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pt.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(S,G,j,Y,V,at,ft){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){ht.bindFramebuffer(D.FRAMEBUFFER,mt);try{const Pt=S.texture,It=Pt.format,Ut=Pt.type;if(!bt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=S.width-Y&&j>=0&&j<=S.height-V&&D.readPixels(G,j,Y,V,Ot.convert(It),Ot.convert(Ut),at)}finally{const Pt=R!==null?lt.get(R).__webglFramebuffer:null;ht.bindFramebuffer(D.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(S,G,j,Y,V,at,ft){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){const Pt=S.texture,It=Pt.format,Ut=Pt.type;if(!bt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=S.width-Y&&j>=0&&j<=S.height-V){ht.bindFramebuffer(D.FRAMEBUFFER,mt);const Lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Lt),D.bufferData(D.PIXEL_PACK_BUFFER,at.byteLength,D.STREAM_READ),D.readPixels(G,j,Y,V,Ot.convert(It),Ot.convert(Ut),0);const Kt=R!==null?lt.get(R).__webglFramebuffer:null;ht.bindFramebuffer(D.FRAMEBUFFER,Kt);const ie=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await up(D,ie,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,at),D.deleteBuffer(Lt),D.deleteSync(ie),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,G=null,j=0){S.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1]);const Y=Math.pow(2,-j),V=Math.floor(S.image.width*Y),at=Math.floor(S.image.height*Y),ft=G!==null?G.x:0,mt=G!==null?G.y:0;C.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,ft,mt,V,at),ht.unbindTexture()};const Xt=D.createFramebuffer(),ue=D.createFramebuffer();this.copyTextureToTexture=function(S,G,j=null,Y=null,V=0,at=null){S.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,S=arguments[1],G=arguments[2],at=arguments[3]||0,j=null),at===null&&(V!==0?(gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=V,V=0):at=0);let ft,mt,Pt,It,Ut,Lt,Kt,ie,me;const ne=S.isCompressedTexture?S.mipmaps[at]:S.image;if(j!==null)ft=j.max.x-j.min.x,mt=j.max.y-j.min.y,Pt=j.isBox3?j.max.z-j.min.z:1,It=j.min.x,Ut=j.min.y,Lt=j.isBox3?j.min.z:0;else{const Oe=Math.pow(2,-V);ft=Math.floor(ne.width*Oe),mt=Math.floor(ne.height*Oe),S.isDataArrayTexture?Pt=ne.depth:S.isData3DTexture?Pt=Math.floor(ne.depth*Oe):Pt=1,It=0,Ut=0,Lt=0}Y!==null?(Kt=Y.x,ie=Y.y,me=Y.z):(Kt=0,ie=0,me=0);const Jt=Ot.convert(G.format),Ft=Ot.convert(G.type);let Me;G.isData3DTexture?(C.setTexture3D(G,0),Me=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(C.setTexture2DArray(G,0),Me=D.TEXTURE_2D_ARRAY):(C.setTexture2D(G,0),Me=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const Zt=D.getParameter(D.UNPACK_ROW_LENGTH),se=D.getParameter(D.UNPACK_IMAGE_HEIGHT),re=D.getParameter(D.UNPACK_SKIP_PIXELS),jt=D.getParameter(D.UNPACK_SKIP_ROWS),Te=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ne.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ne.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,It),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ut),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Lt);const Qt=S.isDataArrayTexture||S.isData3DTexture,Ee=G.isDataArrayTexture||G.isData3DTexture;if(S.isDepthTexture){const Oe=lt.get(S),pe=lt.get(G),fe=lt.get(Oe.__renderTarget),$e=lt.get(pe.__renderTarget);ht.bindFramebuffer(D.READ_FRAMEBUFFER,fe.__webglFramebuffer),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let He=0;He<Pt;He++)Qt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(S).__webglTexture,V,Lt+He),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(G).__webglTexture,at,me+He)),D.blitFramebuffer(It,Ut,ft,mt,Kt,ie,ft,mt,D.DEPTH_BUFFER_BIT,D.NEAREST);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||lt.has(S)){const Oe=lt.get(S),pe=lt.get(G);ht.bindFramebuffer(D.READ_FRAMEBUFFER,Xt),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,ue);for(let fe=0;fe<Pt;fe++)Qt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.__webglTexture,V,Lt+fe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Oe.__webglTexture,V),Ee?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pe.__webglTexture,at,me+fe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pe.__webglTexture,at),V!==0?D.blitFramebuffer(It,Ut,ft,mt,Kt,ie,ft,mt,D.COLOR_BUFFER_BIT,D.NEAREST):Ee?D.copyTexSubImage3D(Me,at,Kt,ie,me+fe,It,Ut,ft,mt):D.copyTexSubImage2D(Me,at,Kt,ie,It,Ut,ft,mt);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ee?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Me,at,Kt,ie,me,ft,mt,Pt,Jt,Ft,ne.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Me,at,Kt,ie,me,ft,mt,Pt,Jt,ne.data):D.texSubImage3D(Me,at,Kt,ie,me,ft,mt,Pt,Jt,Ft,ne):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,at,Kt,ie,ft,mt,Jt,Ft,ne.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,at,Kt,ie,ne.width,ne.height,Jt,ne.data):D.texSubImage2D(D.TEXTURE_2D,at,Kt,ie,ft,mt,Jt,Ft,ne);D.pixelStorei(D.UNPACK_ROW_LENGTH,Zt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,se),D.pixelStorei(D.UNPACK_SKIP_PIXELS,re),D.pixelStorei(D.UNPACK_SKIP_ROWS,jt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Te),at===0&&G.generateMipmaps&&D.generateMipmap(Me),ht.unbindTexture()},this.copyTextureToTexture3D=function(S,G,j=null,Y=null,V=0){return S.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Y=arguments[1]||null,S=arguments[2],G=arguments[3],V=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,G,j,Y,V)},this.initRenderTarget=function(S){lt.get(S).__webglFramebuffer===void 0&&C.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?C.setTextureCube(S,0):S.isData3DTexture?C.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?C.setTexture2DArray(S,0):C.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){T=0,P=0,R=null,ht.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}function Cv(s){const t=performance.now(),e=[],i=s.map(()=>[]),n=[];let a=0,r=0,o=0,l=0,c=0;for(const h of s){const d=h.u32,u=h.f32,m=d.length,v=i[h.bankIndex];let p=0,g=0;for(;p<m;){const y=d[p];if(y===4294967295||(y&3)===0){p++;continue}const M=p;let x=0,E=0,T=0,P=0,R=1/0,b=1/0,_=1/0,A=-1/0,L=-1/0,I=-1/0;const F=new Set,O=new Set;for(;p+10<=m;){const U=d[p];if(U===4294967295||(U&3)===0)break;const W=U&3,K=U>>8&3,J=U>>17&15,$=U>>10&8191;F.add(J),O.add($),(U&2048)!==0&&P++,K!==0&&(W===1?E++:W===2&&T++);const st=u[p+4],dt=-u[p+5],Ct=-u[p+6],X=u[p+7],H=-u[p+8],tt=-u[p+9];Number.isFinite(st)&&Math.abs(st)<1e4&&Math.abs(dt)<1e4&&Math.abs(Ct)<1e4&&(st<R&&(R=st),st>A&&(A=st),dt<b&&(b=dt),dt>L&&(L=dt),Ct<_&&(_=Ct),Ct>I&&(I=Ct)),Number.isFinite(X)&&Math.abs(X)<1e4&&Math.abs(H)<1e4&&Math.abs(tt)<1e4&&(X<R&&(R=X),X>A&&(A=X),H<b&&(b=H),H>L&&(L=H),tt<_&&(_=tt),tt>I&&(I=tt)),x++,p+=10}if(x>0&&Number.isFinite(R)){const U={bankIndex:h.bankIndex,objectIndex:g,globalId:a,dwordOffset:M,colorTableOffset:c,polyRecords:x,quadCount:E,triCount:T,minX:R,minY:b,minZ:_,maxX:A,maxY:L,maxZ:I,sizeX:A-R,sizeY:L-b,sizeZ:I-_,materialSlots:Array.from(F).sort((W,K)=>W-K),rawAttrs:Array.from(O).sort((W,K)=>W-K),isStageLike:P>x*.5,morphGroupId:null};e.push(U),v.push(U),r+=x,o+=E,l+=T,c+=Math.max(0,x-1),g++,a++}}let f=0;for(;f<v.length;){const y=v[f].polyRecords;let M=f+1;if(y>=16)for(;M<v.length&&v[M].polyRecords===y&&Math.abs(v[M].sizeX-v[f].sizeX)<.25;)M++;const x=M-f;if(x>=5){const E=n.length;for(let T=f;T<M;T++)v[T].morphGroupId=E;n.push({id:E,bankIndex:h.bankIndex,startObjectIndex:f,length:x,polyRecords:y,label:`Bank ${h.bankIndex} #${f}–#${M-1} (${x} frames × ${y} polys)`})}f=M}}return{objects:e,byBank:i,morphSequences:n,totalPolyRecords:r,totalQuads:o,totalTris:l,indexTimeMs:performance.now()-t}}function Tr(s,t,e,i){const n=s.u32,a=s.f32,r=t.polyRecords*6,o=new Float32Array(r*3),l=new Float32Array(r*3),c=new Float32Array(r*3),h=new Float32Array(r*2),d=new Float32Array(t.polyRecords*6);let u=0,m=0,v=0,p=0,g=0,f=0,y=0,M=0,x=0,E=0,T=0,P=0,R=0;const b=new ee,A=Math.max(t.sizeX,t.sizeY,t.sizeZ,.05)*.045,L=(Mt,Bt,vt,Gt,D,Nt,ot,bt,ht,Dt,lt)=>{o[m]=Mt,o[m+1]=Bt,o[m+2]=vt,l[m]=Gt,l[m+1]=D,l[m+2]=Nt,c[m]=ot,c[m+1]=bt,c[m+2]=ht,m+=3,h[v]=Dt,h[v+1]=lt,v+=2};let I=t.dwordOffset;const F=t.dwordOffset+t.polyRecords*10;let O=0;const U=!!(i!=null&&i.useTrueRomColors)&&(i==null?void 0:i.polyColorIndices)!=null&&(i==null?void 0:i.romPaletteRgb555)!=null,W=(i==null?void 0:i.polyColorIndices)??null,K=(i==null?void 0:i.romPaletteRgb555)??null,J=t.isStageLike&&t.sizeY<.06&&t.sizeX>2;for(;I<F;){const Mt=n[I],Bt=Mt&3,vt=Mt>>8&3,Gt=a[I+1],D=-a[I+2],Nt=-a[I+3],ot=a[I+4],bt=-a[I+5],ht=-a[I+6],Dt=a[I+7],lt=-a[I+8],C=-a[I+9];if(vt===0)M=ot,x=bt,E=ht,T=Dt,P=lt,R=C,f++;else{const k=J?-O*25e-6:0;let z,q,it;if(U&&W&&K&&O>=1){const kt=t.colorTableOffset+O-1,At=kt<W.length?W[kt]&1023:0,gt=K[At];z=(gt&31)/31,q=(gt>>5&31)/31,it=(gt>>10&31)/31}else{const kt=Mt>>17&15,At=e.colors[kt%e.colors.length];b.setHex(At),z=b.r,q=b.g,it=b.b}const Z=Mt>>13&1?1:0,wt=Mt>>18&1?1:0;(Mt>>11&1?1:0)>.5&&y++;let ut=Gt,Rt=D,nt=Nt;const pt=Math.hypot(ut,Rt,nt);if(pt>.01)ut/=pt,Rt/=pt,nt/=pt;else{const kt=T-M,At=P-x,gt=R-E,Vt=Dt-M,Ot=lt-x,ae=C-E;ut=At*ae-gt*Ot,Rt=gt*Vt-kt*ae,nt=kt*Ot-At*Vt;const N=Math.hypot(ut,Rt,nt)||1;ut/=N,Rt/=N,nt/=N}if(Bt===2){L(M,x+k,E,ut,Rt,nt,z,q,it,Z,wt),L(T,P+k,R,ut,Rt,nt,z,q,it,Z,wt),L(ot,bt+k,ht,ut,Rt,nt,z,q,it,Z,wt),g++;const kt=(M+T+ot)/3,At=(x+P+bt)/3+k,gt=(E+R+ht)/3;d[u++]=kt,d[u++]=At,d[u++]=gt,d[u++]=kt+ut*A,d[u++]=At+Rt*A,d[u++]=gt+nt*A}else{L(M,x+k,E,ut,Rt,nt,z,q,it,Z,wt),L(T,P+k,R,ut,Rt,nt,z,q,it,Z,wt),L(Dt,lt+k,C,ut,Rt,nt,z,q,it,Z,wt),L(M,x+k,E,ut,Rt,nt,z,q,it,Z,wt),L(Dt,lt+k,C,ut,Rt,nt,z,q,it,Z,wt),L(ot,bt+k,ht,ut,Rt,nt,z,q,it,Z,wt),p++;const kt=(M+T+Dt+ot)*.25,At=(x+P+lt+bt)*.25+k,gt=(E+R+C+ht)*.25;d[u++]=kt,d[u++]=At,d[u++]=gt,d[u++]=kt+ut*A,d[u++]=At+Rt*A,d[u++]=gt+nt*A}vt===1?(T=ot,P=bt,R=ht):vt===2?(M=ot,x=bt,E=ht,T=Dt,P=lt,R=C):vt===3&&(M=Dt,x=lt,E=C)}O++,I+=10}const $=new ni,st=o.subarray(0,m),dt=l.subarray(0,m),Ct=c.subarray(0,m),X=h.subarray(0,v),H=d.subarray(0,u);if(!t.isStageLike&&m>=9){const Mt=(t.minX+t.maxX)*.5,Bt=(t.minY+t.maxY)*.5,vt=(t.minZ+t.maxZ)*.5;let Gt=0;for(let D=0;D<m;D+=9){const Nt=(st[D]+st[D+3]+st[D+6])/3-Mt,ot=(st[D+1]+st[D+4]+st[D+7])/3-Bt,bt=(st[D+2]+st[D+5]+st[D+8])/3-vt,ht=Nt*dt[D]+ot*dt[D+1]+bt*dt[D+2];Gt+=ht>=0?1:-1}if(Gt<0){for(let D=0;D<m;D+=9){for(let Nt=0;Nt<3;Nt++){const ot=st[D+3+Nt];st[D+3+Nt]=st[D+6+Nt],st[D+6+Nt]=ot;const bt=Ct[D+3+Nt];Ct[D+3+Nt]=Ct[D+6+Nt],Ct[D+6+Nt]=bt}for(let Nt=0;Nt<9;Nt++)dt[D+Nt]=-dt[D+Nt]}for(let D=0;D<u;D+=6)H[D+3]=2*H[D]-H[D+3],H[D+4]=2*H[D+1]-H[D+4],H[D+5]=2*H[D+2]-H[D+5]}}$.setAttribute("position",new Re(st,3)),$.setAttribute("normal",new Re(dt,3)),$.setAttribute("color",new Re(Ct,3)),$.setAttribute("aM1Flags",new Re(X,2)),$.computeBoundingBox(),$.computeBoundingSphere();const tt=new ni;tt.setAttribute("position",new Re(H,3));const et=$.boundingSphere??new ua(new B,1),ct=$.boundingBox??new Sn,xt=p+g;return{geometry:$,drawnQuads:p,drawnTris:g,emittedTriangles:m/9,seedRecords:f,doubleSidedRatio:xt>0?y/xt:0,center:et.center.clone(),radius:Math.max(et.radius,.01),minY:ct.min.y,normalLines:tt}}function Iv(s){const t=[];let e=0;for(const i of s){const n=i.data,a=[];for(let r=0;r<512;r++){const o=r*12;if(o+12>n.length)break;let l=!0,c=!0;for(let M=0;M<12;M++){const x=n[o+M];x!==0&&(l=!1),x!==255&&(c=!1)}if(l||c)continue;const h=n[o]<<16|n[o+1]<<8|n[o+2],d=h>>22&3;let u=h&4194303;const m=n[o+3]<<8|n[o+4],v=n[o+5]<<8|n[o+6],p=v!==0?65536-v:0;if(u>=1048576&&n.length>=4194304&&(i.chipIndex===0?r>=190?u+=2097152:r>=128&&(u+=1048576):i.chipIndex===1&&(r>=175?u+=2097152:r>=111&&(u+=1048576))),u<6144||u>=n.length||p<16||p>65536)continue;const g=(d&2)!==0,f=g?Math.ceil(p*3/2):p;if(u+f>n.length)continue;let y="";for(let M=7;M<12;M++)y+=n[o+M].toString(16).padStart(2,"0");a.push({chipIndex:i.chipIndex,sampleIndex:r,startAddr:u,format:d,is12Bit:g,loopPoint:m,sampleCount:p,isLooped:m<p-16,envHex:y})}t.push(a),e+=a.length}return{byChip:t,totalSamples:e}}function Ar(s,t){const e=new Float32Array(t.sampleCount),i=t.startAddr;if(t.is12Bit)for(let n=0;n<t.sampleCount;n++){const a=n>>1,r=i+a*3;let o;(n&1)===0?o=s[r]<<4|s[r+1]>>4&15:o=(s[r+1]&15)<<8|s[r+2],o>=2048&&(o-=4096),e[n]=o/2048}else for(let n=0;n<t.sampleCount;n++){const a=s[i+n],r=a>=128?a-256:a;e[n]=r/128}return e}class Lv{constructor(){w(this,"ctx",null);w(this,"activeSource",null);w(this,"gainNode",null);w(this,"volume",.85);w(this,"bufferCache",new Map);w(this,"statusListeners",new Set);w(this,"voicesPlayed",0)}notifyStatus(){const t=this.isRunning()?"running":"locked";for(const e of this.statusListeners)e(t)}onStatusChange(t){return this.statusListeners.add(t),t(this.isRunning()?"running":"locked"),()=>this.statusListeners.delete(t)}isRunning(){return this.ctx!==null&&this.ctx.state==="running"}getState(){return this.ctx?this.ctx.state:"uninitialized"}getVoicesPlayed(){return this.voicesPlayed}getContext(){return this.ctx}getVolume(){return this.volume}createContextIfNeeded(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.gainNode=this.ctx.createGain(),this.gainNode.gain.value=this.volume,this.gainNode.connect(this.ctx.destination),this.ctx.onstatechange=()=>this.notifyStatus()}return this.ctx}unlock(){try{const t=this.createContextIfNeeded();if(t.state==="running")return this.notifyStatus(),Promise.resolve(!0);try{const e=t.createBuffer(1,1,22050),i=t.createBufferSource();i.buffer=e,i.connect(t.destination),i.start(0)}catch{}return t.resume().then(()=>(this.notifyStatus(),t.state==="running")).catch(()=>(this.notifyStatus(),!1))}catch{return Promise.resolve(!1)}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.gainNode&&this.ctx&&this.gainNode.gain.setValueAtTime(this.volume,this.ctx.currentTime)}stop(){if(this.activeSource){try{this.activeSource.stop(),this.activeSource.disconnect()}catch{}this.activeSource=null}}clearCache(){this.bufferCache.clear()}getOrDecodeBuffer(t,e,i,n){const a=`${i.chipIndex}:${i.sampleIndex}:${n}`,r=this.bufferCache.get(a);if(r)return{buffer:r};const o=Ar(e,i),l=t.createBuffer(1,o.length,n);return l.getChannelData(0).set(o),this.bufferCache.set(a,l),{buffer:l,pcm:o}}playSample(t,e,i=32e3,n=!1,a=0){const r=Ar(t,e),o=this.createContextIfNeeded();this.stop();const l=()=>{const c=o.createBuffer(1,r.length,i);c.getChannelData(0).set(r);const h=o.createBufferSource();h.buffer=c,h.playbackRate.value=Math.pow(2,a/12),n&&e.loopPoint<e.sampleCount-2&&(h.loop=!0,h.loopStart=e.loopPoint/i,h.loopEnd=e.sampleCount/i),h.connect(this.gainNode),h.start(),this.voicesPlayed++,this.activeSource=h,h.onended=()=>{this.activeSource===h&&(this.activeSource=null)}};return o.state==="running"?l():o.resume().then(()=>{this.notifyStatus(),o.state==="running"&&l()}),r}triggerOneShot(t,e,i=32e3,n=1,a=0){if(!this.ctx||!this.gainNode)return!1;const r=this.ctx,o=this.gainNode,l=()=>{try{const{buffer:h}=this.getOrDecodeBuffer(r,t,e,i),d=r.createBufferSource();if(d.buffer=h,a!==0&&(d.playbackRate.value=Math.pow(2,a/12)),n!==1){const u=r.createGain();u.gain.value=n,d.connect(u),u.connect(o)}else d.connect(o);d.start(),this.voicesPlayed++}catch{}};if(r.state==="running")return l(),!0;const c=performance.now();return r.resume().then(()=>{this.notifyStatus(),r.state==="running"&&performance.now()-c<180&&l()}).catch(()=>{}),!1}}const Dv={15:"BGM #15 — Stage 1: Jacky (Beach)",3:"BGM #03 — Stage 2: Jeffry (Canyon)",16:"BGM #16 — Stage 3: Sarah (City)",10:"BGM #10 — Stage 4: Kage (Wetland)",9:"BGM #09 — Stage 5: Pai (Lake)",14:"BGM #14 — Stage 6: Wolf (Sunset)",5:"BGM #05 — Stage 7: Lau (Desert)",4:"BGM #04 — Stage 8: Akira (Dawn)",13:"BGM #13 — Final: Dural Stage",1:"BGM #01 — Fighter Select (キャラ選択)",6:"BGM #06 — Opening / Advertize Candidate",11:"BGM #11 — Name Entry",19:"BGM #19 — Advertize / Ending"},Fv=2304*4/8e6,vo=44100;function Jc(s){const t=s>>4&15;return t===0||t===8?0:t<=7?t/7*.85:-((16-t)/7)*.85}function th(s){const t=s&127;return t===0?0:Math.min(255,(t<<1)+1)}class Bv{constructor(){w(this,"rom",null);w(this,"dv",null);w(this,"pcm0Rom",null);w(this,"pcm0ByIdx",new Map);w(this,"bufferCache",new Map);w(this,"tracks",[]);w(this,"ctx",null);w(this,"bgmGain",null);w(this,"bgmLowShelf",null);w(this,"bgmComp",null);w(this,"volume",1);w(this,"enabled",!0);w(this,"playing",!1);w(this,"paused",!1);w(this,"loopTrack",!0);w(this,"currentTrack",null);w(this,"chunkIndex",0);w(this,"chunkEvents",[]);w(this,"eventCursor",0);w(this,"nextTickTime",0);w(this,"currentTick",0);w(this,"currentPreset",0);w(this,"masterVol255",241);w(this,"timerId",null);w(this,"notesTriggered",0);w(this,"chProg",new Uint8Array(16));w(this,"chVol255",new Uint8Array(16).fill(255));w(this,"chTranspose",new Int8Array(16));w(this,"chPan",new Float32Array(16));w(this,"chPitchBendSemis",new Float32Array(16));w(this,"chPbRangeSemis",new Float32Array(16).fill(2));w(this,"activeVoices",[]);w(this,"chunkCache",new Map)}loadFromRom(t,e){if(this.stop(),this.bufferCache.clear(),this.chunkCache.clear(),this.tracks=[],!t.soundCpuRom||!t.multiPcmBanks[0])return;this.rom=t.soundCpuRom,this.dv=new DataView(this.rom.buffer,this.rom.byteOffset,this.rom.byteLength),this.pcm0Rom=t.multiPcmBanks[0].data,this.pcm0ByIdx.clear();for(const r of e.byChip[0]??[])this.pcm0ByIdx.set(r.sampleIndex,r);const i=new Set,n=[4,15,3,16,10,9,14,5,13,1,6,11,19],a=new Map;for(let r=1;r<21;r++){const o=this.dv.getUint32(7132+r*4,!1);if(o<9216||o>=12288||i.has(o)||this.rom[o]!==16||this.rom[o+1]!==16||this.rom[o+2]!==16||this.rom[o+3]!==16)continue;i.add(o);const l=[];let c=o+4;for(;c+4<=12288;){const m=this.dv.getUint32(c,!1);if(m===4294967295)break;(m>=32768&&m<131072||m>=524288&&m<655360)&&l.push(m),c+=4}if(l.length===0)continue;const h=this.decodeChunk(l[0]);if(!h||h.events.length<15)continue;let d=0;const u=new Set(l);for(const m of u){const v=this.decodeChunk(m);if(v)for(const p of v.events)p.type==="noteOn"&&p.ch!==14&&d++}d<300||a.set(r,{slotId:r,label:Dv[r]??`BGM #${String(r).padStart(2,"0")}`,bpm:136,bank:h.initialPreset,chunkAddrs:l,noteCount:d})}for(const r of n){const o=a.get(r);o&&(this.tracks.push(o),a.delete(r))}for(const r of a.values())this.tracks.push(r)}map68kOffset(t){return t<131072?t:t>=524288&&t<655360?131072+(t-524288):-1}decodeChunk(t){const e=this.chunkCache.get(t);if(e)return e;if(!this.rom)return null;const i=this.map68kOffset(t);if(i<0||i>=this.rom.length-4)return null;const n=this.rom;let a=i,r=0,o=0,l=120,c=0,h=!1;const d=[],u=()=>{let p=0;for(let g=0;g<4&&a<n.length;g++){const f=n[a++];if(p=p<<7|f&127,(f&128)===0)break}return p},m=i<131072?131072:n.length;for(;a<m-2;){const p=n[a];if(p===255){if(n[a+1]===47)break;a+=2;continue}let g;(p&128)!==0?(g=p,a++,r=g):g=r;const f=g&240,y=g&15;if(f===192){const M=n[a++];d.push({tick:o,type:"prog",ch:y,d1:M&127,d2:0}),(M&128)===0&&(o+=u())}else if(f===208)(n[a++]&128)===0&&(o+=u());else if(f===128){const M=n[a++];d.push({tick:o,type:"noteOff",ch:y,d1:M&127,d2:0}),(M&128)===0&&(o+=u())}else if(f===144||f===160||f===176||f===224){const M=n[a++],x=n[a++],E=x&127;f===144?d.push({tick:o,type:E>0?"noteOn":"noteOff",ch:y,d1:M&127,d2:E}):f===176?M===16?(h||(l=E,h=!0),d.push({tick:o,type:"masterVol",ch:y,d1:E,d2:0})):M===32?(c=E&7,d.push({tick:o,type:"preset",ch:y,d1:E&7,d2:0})):M===7?d.push({tick:o,type:"vol",ch:y,d1:E,d2:0}):M===10&&d.push({tick:o,type:"pan",ch:y,d1:E,d2:0}):f===224&&d.push({tick:o,type:"pitch",ch:y,d1:M&127,d2:E}),(x&128)===0&&(o+=u())}else a++}const v={events:d,totalTicks:o,initialMasterVol:l,initialPreset:c};return this.chunkCache.set(t,v),v}applyHardwarePreset(t){if(this.currentPreset=t&7,!this.rom||!this.dv)return;this.chProg.fill(0),this.chVol255.fill(255),this.chTranspose.fill(12),this.chPan.fill(0),this.chPitchBendSemis.fill(0),this.chPbRangeSemis.fill(2),this.chProg[15]=240;const e=this.dv.getUint32(17102+(t&127)*4,!1);if(!(e<16896||e+80>this.rom.length))for(let i=0;i<8;i++){const n=e+i*10;if((this.rom[n]&128)===0)continue;const r=this.rom[n+1]&15,o=this.rom[n+2],l=this.rom[n+3],c=this.rom[n+4],h=c>=128?c-256:c,d=this.rom[n+7],u=this.rom[n+9]&15;this.chVol255[r]=o,this.chProg[r]=l,this.chTranspose[r]=h,this.chPan[r]=Jc(d);const m=[1,2,3,4,1,2,3,4,1,2,3,12];this.chPbRangeSemis[r]=m[u]??2}}setEnabled(t,e){this.enabled=t,t?e&&this.currentTrack&&!this.playing&&this.playTrack(this.currentTrack.slotId,e):this.stop()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.bgmGain&&this.ctx&&this.bgmGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.02)}isPlaying(){return this.playing&&!this.paused}isPaused(){return this.paused}pause(){!this.playing||this.paused||(this.paused=!0,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null),this.ctx&&this.ctx.state==="running"&&this.ctx.suspend())}resume(t){if(!this.paused)return;this.paused=!1;const e=t??this.ctx;e&&(this.ctx=e,e.state==="suspended"&&e.resume()),this.playing&&this.currentTrack&&this.timerId===null&&(this.timerId=window.setInterval(()=>this.schedulerTick(),25),this.schedulerTick())}getCurrentSlotId(){var t,e;return((t=this.currentTrack)==null?void 0:t.slotId)??((e=this.tracks[0])==null?void 0:e.slotId)??10}getCurrentPreset(){return this.currentPreset}getNotesTriggered(){return this.notesTriggered}stop(){var t;this.playing=!1,this.paused=!1,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null);for(const e of this.activeVoices)try{e.src.stop(),e.src.disconnect(),e.gain.disconnect(),(t=e.panner)==null||t.disconnect()}catch{}this.activeVoices=[]}playTrack(t,e,i=!0){const n=this.tracks.find(a=>a.slotId===t)??this.tracks[0];if(n){if(this.currentTrack=n,this.loopTrack=i,!this.enabled||!e||e.state!=="running"){this.playing=!1;return}if(this.stop(),this.ctx!==e&&(this.bufferCache.clear(),this.bgmGain=null,this.bgmLowShelf=null,this.bgmComp=null),this.ctx=e,this.bgmGain)this.bgmGain.gain.setValueAtTime(this.volume,e.currentTime);else{this.bgmGain=e.createGain(),this.bgmGain.gain.value=this.volume;let a=this.bgmGain;typeof e.createBiquadFilter=="function"&&(this.bgmLowShelf=e.createBiquadFilter(),this.bgmLowShelf.type="lowshelf",this.bgmLowShelf.frequency.value=145,this.bgmLowShelf.gain.value=4.5,a.connect(this.bgmLowShelf),a=this.bgmLowShelf),typeof e.createDynamicsCompressor=="function"?(this.bgmComp=e.createDynamicsCompressor(),this.bgmComp.threshold.value=-4.5,this.bgmComp.knee.value=8,this.bgmComp.ratio.value=2.5,this.bgmComp.attack.value=.012,this.bgmComp.release.value=.09,a.connect(this.bgmComp),this.bgmComp.connect(e.destination)):a.connect(e.destination)}this.masterVol255=241,this.applyHardwarePreset(n.bank),this.chunkIndex=0,this.paused=!1,this.loadCurrentChunk(e.currentTime+.04),this.playing=!0,this.timerId=window.setInterval(()=>this.schedulerTick(),25),this.schedulerTick()}}loadCurrentChunk(t){if(!this.currentTrack)return;const e=this.currentTrack.chunkAddrs[this.chunkIndex],i=this.decodeChunk(e);this.chunkEvents=i?i.events:[],this.eventCursor=0,this.currentTick=0,this.nextTickTime=t}schedulerTick(){if(!this.playing||this.paused||!this.ctx||!this.currentTrack)return;if(this.ctx.state==="suspended"){this.ctx.resume();return}if(this.ctx.state!=="running")return;const t=this.ctx.currentTime;this.nextTickTime<t-.25&&(this.nextTickTime=t+.02);const e=t+.14;let i=0;for(;this.nextTickTime<=e&&i<256;){if(i++,this.eventCursor>=this.chunkEvents.length){if(this.chunkIndex++,this.chunkIndex>=this.currentTrack.chunkAddrs.length){if(!this.loopTrack){this.playing=!1,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null);return}this.chunkIndex=this.currentTrack.chunkAddrs.length>2?1:0}if(this.loadCurrentChunk(Math.max(this.nextTickTime,t+.01)),this.chunkEvents.length===0)break}const n=this.chunkEvents[this.eventCursor],a=Math.max(0,n.tick-this.currentTick),r=Math.min(a,1536);if(r>0&&(this.nextTickTime+=r*Fv,this.currentTick=n.tick,this.nextTickTime>e))break;this.eventCursor++;try{this.dispatchEvent(n,Math.max(this.nextTickTime,t))}catch{}}}getSampleBuffer(t){if(!this.ctx||!this.pcm0Rom)return null;const e=this.pcm0ByIdx.get(t);if(!e)return null;let i=this.bufferCache.get(t);if(!i){const n=Ar(this.pcm0Rom,e);i=this.ctx.createBuffer(1,n.length,vo),i.getChannelData(0).set(n),this.bufferCache.set(t,i)}return{buffer:i,meta:e}}resolveInstrumentZone(t,e,i){if(!this.rom||!this.dv)return null;const n=this.dv.getUint32(20476+(e&127)*4,!1);if(n<20480||n>=24576)return null;const a=i+this.chTranspose[t]&127;let r=n+1;for(let o=0;o<24&&r+4<=this.rom.length;o++){const l=this.rom[r],c=this.rom[r+1],h=this.rom[r+2]>=128?this.rom[r+2]-256:this.rom[r+2],d=this.rom[r+3]>=128?this.rom[r+3]-256:this.rom[r+3];if(a<l||l>=127){const u=a+d&127,m=this.rom[20040+u],v=m>>4&15,p=v>=8?v-16:v,g=m&15,f=Math.max(.04,Math.min(16,Math.pow(2,p+(g+h/16)/12)));return{sampleIdx:c,rate:f}}r+=4}return null}resolveDrumNote(t,e){if(!this.rom||!this.dv)return null;const i=this.chProg[t],n=i>=240?i-240&3:0,a=this.dv.getUint32(21932+n*4,!1);if(a<21760||a>=28672)return null;const r=a+(e&127)*4;if(r+4>this.rom.length)return null;const o=this.rom[r],l=this.rom[r+1],c=this.rom[r+2],h=this.rom[r+3];if(o===255||h===0||h===255)return null;const d=l>>4&15,u=d>=8?d-16:d,m=l&15,v=Math.max(.15,Math.min(8,Math.pow(2,u)*(1+m/16))),p=o===128?this.chPan[t]:Jc(o),g=Math.max(.14,c*.068);return{sampleIdx:h,rate:v,pan:p,gateSec:g}}computeHardwareGain(t,e,i){const n=this.chVol255[t]*this.masterVol255>>8,r=(~(e*n>>8)&255)>>1,o=Math.pow(10,-.375*r/20),l=!i&&(t===0||this.chTranspose[t]>=36);return i?o*.92:l?o*.74:o*.37}dispatchEvent(t,e){switch(t.type){case"masterVol":{this.masterVol255=th(t.d1);break}case"preset":{this.applyHardwarePreset(t.d1);break}case"prog":{t.ch!==14&&(this.chProg[t.ch]=t.d1);break}case"vol":{this.chVol255[t.ch]=th(t.d1);for(const i of this.activeVoices)if(i.ch===t.ch&&!i.isDrum){const n=this.computeHardwareGain(i.ch,i.velLut,!1);try{i.gain.gain.setTargetAtTime(Math.max(1e-4,n),e,.015)}catch{}}break}case"pan":{const i=Math.max(-.88,Math.min(.88,(t.d1-64)/64));this.chPan[t.ch]=i;for(const n of this.activeVoices)if(n.ch===t.ch&&n.panner)try{n.panner.pan.setTargetAtTime(i,e,.015)}catch{}break}case"pitch":{const n=((t.d2<<7|t.d1)-8192)/8192*this.chPbRangeSemis[t.ch];this.chPitchBendSemis[t.ch]=n;const a=Math.pow(2,n/12);for(const r of this.activeVoices)if(r.ch===t.ch&&!r.isDrum)try{r.src.playbackRate.setTargetAtTime(Math.max(.04,Math.min(16,r.baseRate*a)),e,.006)}catch{}break}case"noteOff":t.ch!==14&&this.releaseVoice(t.ch,t.d1,e);break;case"noteOn":t.ch!==14&&this.triggerVoice(t.ch,t.d1,t.d2,e);break}}releaseVoice(t,e,i){if(this.ctx)for(let n=this.activeVoices.length-1;n>=0;n--){const a=this.activeVoices[n];if(a.ch===t&&a.note===e){try{a.gain.gain.cancelScheduledValues(i),a.gain.gain.setTargetAtTime(1e-4,i,.032),a.src.stop(i+.14)}catch{}this.activeVoices.splice(n,1)}}}triggerVoice(t,e,i,n){if(!this.ctx||!this.bgmGain||!this.rom)return;const a=t===15||this.chProg[t]>=240;let r=0,o=1,l=this.chPan[t],c=0;if(a){const y=this.resolveDrumNote(t,e);if(!y)return;r=y.sampleIdx,o=y.rate,l=y.pan,c=y.gateSec}else{const y=this.resolveInstrumentZone(t,this.chProg[t],e);if(!y)return;r=y.sampleIdx,o=y.rate}const h=this.getSampleBuffer(r);if(!h)return;if(this.activeVoices.length>=32){const y=this.activeVoices.findIndex(x=>x.isDrum),M=this.activeVoices.splice(y>=0?y:0,1)[0];if(M)try{M.src.stop(n)}catch{}}const d=this.ctx.createBufferSource();d.buffer=h.buffer;const u=a?1:Math.pow(2,this.chPitchBendSemis[t]/12);d.playbackRate.setValueAtTime(Math.max(.04,Math.min(16,o*u)),n),!a&&h.meta.isLooped&&h.meta.loopPoint<h.meta.sampleCount-8&&(d.loop=!0,d.loopStart=h.meta.loopPoint/vo,d.loopEnd=h.meta.sampleCount/vo);const m=this.rom[20220+(i&127)],v=this.computeHardwareGain(t,m,a),p=this.ctx.createGain();p.gain.setValueAtTime(Math.max(1e-4,v),n);let g=null;typeof this.ctx.createStereoPanner=="function"?(g=this.ctx.createStereoPanner(),g.pan.setValueAtTime(Math.max(-.88,Math.min(.88,l)),n),d.connect(p),p.connect(g),g.connect(this.bgmGain)):(d.connect(p),p.connect(this.bgmGain)),d.start(n),d.loop?(p.gain.setTargetAtTime(1e-4,n+8,.4),d.stop(n+10)):a&&c>0&&h.buffer.duration/Math.max(.15,o)>c+.08&&(p.gain.setTargetAtTime(1e-4,n+c,.045),d.stop(n+c+.18)),this.notesTriggered++;const f={src:d,gain:p,panner:g,ch:t,note:e,baseRate:o,velLut:m,isDrum:a,startedAt:n};this.activeVoices.push(f),d.onended=()=>{const y=this.activeVoices.indexOf(f);y!==-1&&this.activeVoices.splice(y,1)}}}const ei=43,Ys=Math.PI*2/65536;function Ov(s){return s=s-(s>>>1&1431655765),s=(s&858993459)+(s>>>2&858993459),(s+(s>>>4)&252645135)*16843009>>>24}function Uv(s,t,e){let i=0,n=-1;for(let a=0;a<e;a++){const r=s[t+a];if(r!==0){i+=Ov(r);const o=31-Math.clz32(r);n=a*8+o}}return{pop:i,maxBit:n}}function Nv(s,t,e){return(s[t+(e>>3)]>>(e&7)&1)!==0}function Gv(s,t,e,i,n){const a=n-i;if(a<ei)return null;const r=s===1?4:2;let o=0,l=0,c=0,h=0,d=0,u=0;for(let b=0;b<ei;b++){const _=e[i+b];_>o&&(o=_),_>1&&l++,b<3?_===0?c++:d+=_:_===0?h++:u+=_}if(o===0&&c+h===ei)return null;let m=-1,v=0;const p=Math.min(255,Math.max(o+1,200));for(let b=Math.max(1,o);b<=p;b++){const _=b+7>>3,A=ei+l*_+(d+c*b)*r+(u+h*b)*2;if(A===a||A+1===a){let L=!0,I=i+ei;for(let F=0;F<ei;F++){const O=e[i+F];if(O>1){const U=Uv(e,I,_);if(U.pop!==O||U.maxBit>=b){L=!1;break}I+=_}}if(L){m=b,v=_;break}}}if(m<=0)return null;const g=new Int32Array(ei).fill(-1);let f=i+ei;for(let b=0;b<ei;b++)e[i+b]>1&&(g[b]=f,f+=v);const y=new DataView(e.buffer,e.byteOffset,e.byteLength),M=new Float32Array(ei*m),x=new Float32Array(m),E=new Int32Array(m);for(let b=0;b<ei;b++){const _=e[i+b],A=b<3&&s===1,L=b<3&&s===2,I=A?4:2,F=b*m,O=U=>{if(A)return y.getFloat32(U,!0);const W=y.getInt16(U,!0);return L?W/5e3:W};if(_===0){for(let U=0;U<m;U++){const W=O(f+U*I);M[F+U]=b>=3?W*Ys:W}f+=m*I}else if(_===1){const U=O(f),W=b>=3?U*Ys:U;for(let K=0;K<m;K++)M[F+K]=W;f+=I}else{const U=g[b];let W=0;for(let $=0;$<m;$++)Nv(e,U,$)&&(E[W]=$,x[W]=O(f+W*I),W++);if(f+=_*I,W===0)continue;const K=x[0];for(let $=0;$<=E[0];$++)M[F+$]=b>=3?K*Ys:K;for(let $=0;$<W-1;$++){const st=E[$],dt=E[$+1],Ct=x[$];let H=x[$+1]-Ct;b>=3&&(H>32768?H-=65536:H<-32768&&(H+=65536));const tt=dt-st;for(let et=st;et<=dt;et++){const ct=Ct+H*((et-st)/tt);M[F+et]=b>=3?ct*Ys:ct}}const J=x[W-1];for(let $=E[W-1];$<m;$++)M[F+$]=b>=3?J*Ys:J}}let T=1/0,P=-1/0;for(let b=0;b<m;b++){const _=M[m+b];_<T&&(T=_),_>P&&(P=_)}const R=M[2*m+(m-1)]-M[2*m];return{bank:s,id:t,frameCount:m,channels:M,rootYMin:T,rootYMax:P,rootZDelta:R}}function eh(s,t,e){const i=new Map;if(!t||t.byteLength<64)return i;const n=new DataView(t.buffer,t.byteOffset,t.byteLength),a=n.getUint32(0,!0);if(a<=e||a>=e+t.byteLength)return i;const r=a-e>>>2,o=new Uint32Array(r),l=new Set;for(let d=0;d<r;d++){const u=n.getUint32(d*4,!0);o[d]=u,u>=e&&u<e+t.byteLength&&l.add(u)}const c=Array.from(l).sort((d,u)=>d-u),h=new Map;for(let d=0;d<c.length-1;d++)h.set(c[d],c[d+1]);for(let d=0;d<r;d++){const u=o[d],m=h.get(u);if(m===void 0||m<=u)continue;const v=Gv(s,d,t,u-e,m-e);v&&i.set(d,v)}return i}function Hv(s){const t=performance.now(),e=eh(1,s.motionBank1,1048576),i=eh(2,s.motionBank2,2097152),n=s.motionBank1,a=s.motionBank2;if(n&&a&&n.byteLength>=64&&a.byteLength>=64){const r=new DataView(n.buffer,n.byteOffset,n.byteLength),o=new DataView(a.buffer,a.byteOffset,a.byteLength),l=r.getUint32(0,!0),c=o.getUint32(0,!0);if(l>1048576&&l<1048576+n.byteLength&&c>2097152&&c<2097152+a.byteLength){const h=l-1048576>>>2,d=c-2097152>>>2,u=new Map;for(let m=0;m<h;m++){const v=e.get(m);v&&u.set(r.getUint32(m*4,!0),v)}for(let m=0;m<d;m++){if(i.has(m))continue;const v=o.getUint32(m*4,!0);if(v>=1048576&&v<2097152){const p=u.get(v);p&&i.set(m,{...p,bank:2,id:m})}}}}return{bank1:e,bank2:i,totalDecoded:e.size+i.size,decodeTimeMs:performance.now()-t}}const Ne=new Ve,rs=new Ve,ji=new Ce,os=new Ce;function xi(s,t,e,i,n,a,r,o){const l=s[e*t+i],c=s[(e+1)*t+i],h=s[(e+2)*t+i];if(a<=1e-4||i===n){o[e]=l,o[e+1]=c,o[e+2]=h;return}const d=s[e*t+n],u=s[(e+1)*t+n],m=s[(e+2)*t+n];r==="YXZ"?(Ne.set(l,c,h,"YXZ"),rs.set(d,u,m,"YXZ"),ji.setFromEuler(Ne),os.setFromEuler(rs),ji.slerp(os,a),Ne.setFromQuaternion(ji,"YXZ"),o[e]=Ne.x,o[e+1]=Ne.y,o[e+2]=Ne.z):r==="XZY"?(Ne.set(l,c,-h,"XZY"),rs.set(d,u,-m,"XZY"),ji.setFromEuler(Ne),os.setFromEuler(rs),ji.slerp(os,a),Ne.setFromQuaternion(ji,"XZY"),o[e]=Ne.x,o[e+1]=Ne.y,o[e+2]=-Ne.z):(Ne.set(l,-h,c,"XYZ"),rs.set(d,-m,u,"XYZ"),ji.setFromEuler(Ne),os.setFromEuler(rs),ji.slerp(os,a),Ne.setFromQuaternion(ji,"XYZ"),o[e]=Ne.x,o[e+1]=Ne.z,o[e+2]=-Ne.y)}function Ka(s,t,e){let i=t-s;return i>Math.PI?i-=Math.PI*2:i<-Math.PI&&(i+=Math.PI*2),s+i*e}function Dd(s,t,e,i){const n=s.frameCount,a=s.channels;if(n<=1){for(let h=0;h<ei;h++)i[h]=a[h*n];return}let r=t;e?r=(r%n+n)%n:r=Math.max(0,Math.min(n-1.0001,r));const o=Math.floor(r),l=e?(o+1)%n:Math.min(n-1,o+1),c=r-o;for(let h=0;h<3;h++){const d=h*n;i[h]=a[d+o]+(a[d+l]-a[d+o])*c}xi(a,n,3,o,l,c,"YXZ",i),xi(a,n,6,o,l,c,"XZY",i),xi(a,n,9,o,l,c,"XZY",i),xi(a,n,12,o,l,c,"XZY",i),i[15]=Ka(a[15*n+o],a[15*n+l],c),xi(a,n,16,o,l,c,"XZY",i),xi(a,n,19,o,l,c,"XZY",i),i[22]=Ka(a[22*n+o],a[22*n+l],c),xi(a,n,23,o,l,c,"XZY",i),xi(a,n,26,o,l,c,"XZY",i),xi(a,n,29,o,l,c,"XZY",i),i[32]=Ka(a[32*n+o],a[32*n+l],c),xi(a,n,33,o,l,c,"XZY",i),xi(a,n,36,o,l,c,"XZY",i),i[39]=Ka(a[39*n+o],a[39*n+l],c),xi(a,n,40,o,l,c,"XZY",i)}const $t={idle:18,walkFwd:30,walkBack:32,dashFwd:129,backstep:130,crouch:19,guardHigh:21,guardLow:24,jump:11,p1:0,p3:22,k:1,jp:123,jk:12,hitHigh:54,hitLow:56,juggle:26,knockdown:117,getup:27,ringout:72},zv=[{bank:1,id:18,label:"B1 #18 — Idle Fighting Stance (30f)"},{bank:1,id:0,label:"B1 #0 — Standing Jab P (12f)"},{bank:1,id:1,label:"B1 #1 — High Side Kick K (25f)"},{bank:1,id:2,label:"B1 #2 — Forward Stepping Punch (16f)"},{bank:1,id:3,label:"B1 #3 — Forward Stepping Kick (25f)"},{bank:1,id:5,label:"B1 #5 — Spinning / Back Kick (25f)"},{bank:1,id:6,label:"B1 #6 — Crouching Low Punch (14f)"},{bank:1,id:7,label:"B1 #7 — Crouching Low Sweep (25f)"},{bank:1,id:8,label:"B1 #8 — Heavy Rising Strike (33f)"},{bank:1,id:10,label:"B1 #10 — Forward Dash (25f)"},{bank:1,id:11,label:"B1 #11 — VF1 High Jump 2.11m (40f)"},{bank:1,id:19,label:"B1 #19 — Crouching Stance (30f)"},{bank:1,id:26,label:"B1 #26 — Knockdown Launch Back (30f)"},{bank:1,id:27,label:"B1 #27 — Knockdown Get-Up (30f)"},{bank:1,id:30,label:"B1 #30 — Walk Forward (16f)"},{bank:1,id:32,label:"B1 #32 — Walk Backward (16f)"},{bank:1,id:36,label:"B1 #36 — Shoulder Throw (40f)"},{bank:1,id:21,label:"B1 #21 — Standing High Guard (5f)"},{bank:1,id:72,label:"B1 #72 — Ring-Out Fall Tumble (25f)"},{bank:1,id:106,label:"B1 #106 — Upright Victory Pose (90f)"},{bank:1,id:179,label:"B1 #179 — Victory Martial Arts Kata (90f)"}],qi=16515072,ls=2097152,Vv=16592527,Kv={lau:0,jacky:1,kage:2,"siba-unused":3,wolf:4,sarah:6,pai:7,jeffry:8,akira:11,"lau-2p":12,"jacky-2p":13,"kage-2p":14,"wolf-2p":16,"sarah-2p":17,"pai-2p":18,"jeffry-2p":19,"akira-2p":22};function Wv(s,t,e){const i=Kv[e];if(i===void 0)return null;const n=s.mainCpuRom,a=s.motionBank2;if(!n||!a)return null;const r=new DataView(n.buffer,n.byteOffset,n.byteLength),o=new DataView(a.buffer,a.byteOffset,a.byteLength),l=qi+n.byteLength,c=ls+a.byteLength,h=y=>y>=qi&&y+4<=l?r.getUint32(y-qi,!0):y>=ls&&y+4<=c?o.getUint32(y-ls,!0):0,d=y=>y>=qi&&y<l?n[y-qi]:y>=ls&&y<c?a[y-ls]:0,u=h(Vv+i*4);if(u<qi||u>=l)return null;const m=h(u+114);if(m<qi||m>=l)return null;const v=y=>{const M=y>>>20&3,x=y&1048575,E=t.byBank[M];if(!E)return null;let T=0,P=E.length-1;for(;T<=P;){const R=T+P>>>1,b=E[R].dwordOffset-x;if(Math.abs(b)<=6)return{bankIdx:M,meta:E[R]};b<0?T=R+1:P=R-1}return null},p=[];let g=0;for(let y=0;y<9;y++){const M=h(m+y*4);if(!M||M<qi||M>=l){p.push(null);continue}const x=y<4?1:y<8?17:49,E=[];for(let T=0;T<x;T++){const P=h(M+T*4);if(P<ls||P+12>c)break;const R=h(P+8),b=v(R);if(!b)break;E.push(b)}E.length>0?(p.push(E),g++):p.push(null)}if(g<4)return null;const f=new Map;for(let y=1;y<=7;y++){const M=h(m+32+y*4);if(M<qi||M+2>=l)continue;const x=d(M);if(x===0||x>64)continue;const E=[];let T=M+1;for(let P=0;P<12&&T<l;P++){const R=d(T);if(R>=128||R>=9)break;const b=new Uint8Array(x);for(let _=0;_<x&&T+1+_<l;_++)b[_]=d(T+1+_);E.push({partIdx:R,frames:b}),T+=1+x}E.length>0&&f.set(y,{id:y,length:x,tracks:E})}return{fighterId:e,slot:i,parts:p,scripts:f}}function Yv(s,t,e,i){const n=new he;n.name="v60-face-rig",n.visible=!0,t&&(t.visible=!1),e.add(n);const a={def:s,staticHead:t,faceRoot:n,buildMesh:i,partHolders:Array.from({length:9},()=>new Map),activeVariants:new Int16Array(9).fill(-1),partFrameIdx:new Uint8Array(9),exprCmd:0,exprFrame30:0,stepAccum30:0,lastModeKey:"",victoryHoldSec:0,isFaceActive:!0};return Fd(a),a}function Xv(s,t){const e=s.replace(/-2p$/,""),i=t===0;return e==="akira"&&i?{triggerFrame60:80,exprId:1}:(e==="pai"||e==="jeffry")&&i?{triggerFrame60:50,exprId:1}:{triggerFrame60:50,exprId:5}}function jv(s,t,e){const i=s.def.parts[t];if(!i||i.length===0)return;const n=Math.max(0,Math.min(i.length-1,e)),a=s.activeVariants[t];if(a===n)return;const r=s.partHolders[t];if(a>=0){const l=r.get(a);l&&(l.visible=!1)}let o=r.get(n);if(!o){const l=i[n];o=s.buildMesh(l.bankIdx,l.meta),s.faceRoot.add(o),r.set(n,o)}o.visible=!0,s.activeVariants[t]=n}function ih(s,t){s.isFaceActive!==t&&(s.isFaceActive=t,s.faceRoot.visible=t,s.staticHead&&(s.staticHead.visible=!t))}function Fd(s){for(let t=0;t<9;t++)s.def.parts[t]&&jv(s,t,s.partFrameIdx[t])}function Vl(s,t,e,i,n,a=!1){if(a){ih(s,!1);return}if(t==="victory"){const l=Xv(s.def.fighterId,i),c=`vic:${i}`;if(s.lastModeKey!==c&&e<l.triggerFrame60&&(s.lastModeKey=c,s.exprCmd=0,s.exprFrame30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0)),e>=l.triggerFrame60&&s.lastModeKey!==`${c}:fired`&&(s.lastModeKey=`${c}:fired`,s.exprCmd=l.exprId,s.exprFrame30=0,s.stepAccum30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0)),(s.exprCmd&128)!==0){const h=s.exprCmd&127;h>0&&(h&1)===1&&(s.victoryHoldSec+=n,s.victoryHoldSec>=1.25&&s.def.scripts.has(h+1)&&(s.exprCmd=h+1,s.exprFrame30=0,s.victoryHoldSec=0))}}else if(t==="hitstun"||t==="juggle"||t==="ko")s.lastModeKey!=="pain"&&(s.lastModeKey="pain",s.exprCmd=3,s.exprFrame30=0,s.stepAccum30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0));else if(s.lastModeKey!=="neutral"){s.lastModeKey="neutral";const l=s.exprCmd&127;l>0&&(l&1)===1&&s.def.scripts.has(l+1)?(s.exprCmd=l+1,s.exprFrame30=0,s.stepAccum30=0):l===0&&s.partFrameIdx.fill(0)}const r=s.exprCmd&127,o=(s.exprCmd&128)!==0;if(r>0){const l=s.def.scripts.get(r);if(!l)s.exprCmd=0,s.partFrameIdx.fill(0);else if(o)(r&1)===0&&(s.exprCmd=0,s.partFrameIdx.fill(0));else{s.stepAccum30+=Math.max(0,Math.min(.1,n));const c=1/30;for(s.exprFrame30===0&&(s.stepAccum30=Math.max(s.stepAccum30,c));s.stepAccum30>=c&&(s.exprCmd&128)===0;){s.stepAccum30-=c;let h=s.exprFrame30+1;h>=l.length&&(s.exprCmd|=128,h=l.length),s.exprFrame30=h;const d=Math.max(0,Math.min(l.length-1,h-1));for(const u of l.tracks)s.partFrameIdx[u.partIdx]=u.frames[d]}}}ih(s,!0),Fd(s)}const Ie=[{id:"akira",name:"Akira Yuki (結城 晶)",bankIndex:0,baseObjectIndex:449,defaultPaletteId:"vf1-arcade",description:"Bank 0 #449–#464 + 白鉢巻(#465)・黒帯(#466–#467) — 八極拳",hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"head",anchor:[-.016,.138,-.106],basePitchX:.3,baseYawY:-.24,objectIds:[465,465,465],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[-.03,-.018,.116],basePitchX:-.1,baseYawY:-.18,objectIds:[466,467],stiffness:15,damping:1.9,inertia:5}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.75,.75]},{id:"pai",name:"Pai Chan (パイ・チェン)",bankIndex:0,baseObjectIndex:194,defaultPaletteId:"vf1-arcade",description:"Bank 0 #194–#209 + 帽子(#210) + 髪飾り房(#212–#221) — 燕青拳",partFallback:{12:{bank:0,obj:133},13:{bank:0,obj:134}},headProp:{objectId:210,pos:[0,.18,-.005],rot:[Math.PI,0,0],scale:10},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau",name:"Lau Chan (ラウ・チェン)",bankIndex:0,baseObjectIndex:51,defaultPaletteId:"vf1-arcade",description:"Bank 0 #51–#66 + 辮髪チェーン(#67×5+#72) — 虎燕拳",hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf",name:"Wolf Hawkfield (ウルフ)",bankIndex:0,baseObjectIndex:158,defaultPaletteId:"vf1-arcade",description:"Bank 0 #158–#173 + 後ろ髪(#176×2+#177) — プロレス",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry",name:"Jeffry McWild (ジェフリー)",bankIndex:0,baseObjectIndex:73,defaultPaletteId:"vf1-arcade",description:"Bank 0 #73–#88 + ドレッド房(#89×3) — 褐色肌・髭・パンクラチオン",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage",name:"Kage-Maru (影丸)",bankIndex:0,baseObjectIndex:90,defaultPaletteId:"vf1-arcade",description:"Bank 0 #90–#105 + 素顔頭部(#108) + 着脱額当て(#107) + 垂れ(#110–#120) — 葉隠流柔術",partFallback:{5:{bank:0,obj:108}},headProp:{objectId:107,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:.85},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[110,111,112,113,114],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[116,117,118,119,120],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah",name:"Sarah Bryant (サラ)",bankIndex:0,baseObjectIndex:121,defaultPaletteId:"vf1-arcade",description:"Bank 0 #121–#136 + ポニーテール(#137–#141×6節 V60 ROM準拠) — マーシャルアーツ",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky",name:"Jacky Bryant (ジャッキー)",bankIndex:0,baseObjectIndex:142,defaultPaletteId:"vf1-arcade",description:"Bank 0 #142–#157 — 逆立て金髪・黒タンクトップ・截拳道",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"dural",name:"Dural (デュラル)",bankIndex:0,baseObjectIndex:222,defaultPaletteId:"dural-chrome",description:"Bank 0 #222–#237 — 全身クローム金属シェーディング（bit 18 / 0x105）",handMorphBank1:{rightStart:598,leftStart:614,frameCount:16,forceChrome:!0},stanceHandOpen:[.85,.85]},{id:"akira-2p",name:"Akira Yuki 2P (結城 晶 2P)",bankIndex:0,baseObjectIndex:468,defaultPaletteId:"vf1-arcade",description:"Bank 0 #468–#483 + 白鉢巻(B3#202)・赤黒リストバンド — 2P カラー衣装",hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"head",anchor:[-.016,.138,-.106],basePitchX:.3,baseYawY:-.24,objectIds:[465,465,465],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[-.03,-.018,.116],basePitchX:-.1,baseYawY:-.18,objectIds:[466,467],stiffness:15,damping:1.9,inertia:5}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.75,.75]},{id:"pai-2p",name:"Pai Chan 2P (パイ・チェン 2P)",bankIndex:0,baseObjectIndex:365,defaultPaletteId:"vf1-arcade",description:"Bank 0 #365–#382 — 2P ピンク＆イエロー衣装 + 2P帽子(B3#182 / #368) + 髪飾り房",partFallback:{3:{bank:0,obj:369},4:{bank:0,obj:370},5:{bank:0,obj:378},6:{bank:0,obj:372},7:{bank:0,obj:373},8:{bank:0,obj:374},9:{bank:0,obj:375},10:{bank:0,obj:376},11:{bank:0,obj:377},12:{bank:0,obj:379},13:{bank:0,obj:380},14:{bank:0,obj:381},15:{bank:0,obj:382}},headProp:{objectId:368,pos:[0,.18,-.005],rot:[Math.PI,0,0],scale:1},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau-2p",name:"Lau Chan 2P (ラウ・チェン 2P)",bankIndex:0,baseObjectIndex:383,defaultPaletteId:"vf1-arcade",description:"Bank 0 #383–#398 — 2P ゴールド＆ブラック衣装 + 辮髪チェーン",hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf-2p",name:"Wolf Hawkfield 2P (ウルフ 2P)",bankIndex:0,baseObjectIndex:270,defaultPaletteId:"vf1-arcade",description:"Bank 0 #270–#285 — 2P ブラック＆シルバー衣装 + 後ろ髪",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry-2p",name:"Jeffry McWild 2P (ジェフリー 2P)",bankIndex:0,baseObjectIndex:302,defaultPaletteId:"vf1-arcade",description:"Bank 0 #302–#317 — 2P ダークグリーンパンツ衣装 + ドレッド房",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage-2p",name:"Kage-Maru 2P (影丸 2P)",bankIndex:0,baseObjectIndex:334,defaultPaletteId:"vf1-arcade",description:"Bank 0 #334–#364 + 黒頭巾(B3#125)・漆黒忍装束 + 着脱額当て(#337) + 黒垂れ(#353–#363)",partFallback:{3:{bank:0,obj:338},4:{bank:0,obj:339},5:{bank:0,obj:347},6:{bank:0,obj:341},7:{bank:0,obj:342},8:{bank:0,obj:343},9:{bank:0,obj:344},10:{bank:0,obj:345},11:{bank:0,obj:346},12:{bank:0,obj:348},13:{bank:0,obj:349},14:{bank:0,obj:350},15:{bank:0,obj:351}},headProp:{objectId:337,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:8.5},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[353,354,355,356,357],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[359,360,361,362,363],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah-2p",name:"Sarah Bryant 2P (サラ 2P)",bankIndex:0,baseObjectIndex:318,defaultPaletteId:"vf1-arcade",description:"Bank 0 #318–#333 — 2P ダークネイビー＆ブラック衣装 + ポニーテール(6節 V60 ROM準拠)",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky-2p",name:"Jacky Bryant 2P (ジャッキー 2P)",bankIndex:0,baseObjectIndex:286,defaultPaletteId:"vf1-arcade",description:"Bank 0 #286–#301 — 2P ダーククリムゾン衣装",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"siba-unused",name:"[未実装] Siba (シバ・アラビア拳法)",bankIndex:0,baseObjectIndex:178,defaultPaletteId:"vf1-arcade",description:"Bank 0 #178–#193 — 開発終盤でアキラと差し替えられた幻のボツキャラ",handMorphBank1:{rightStart:310,leftStart:342,frameCount:32},stanceHandOpen:[.55,.45]},{id:"beta-b1-278",name:"[試作] Beta Fighter A (Bank 1 #278)",bankIndex:1,baseObjectIndex:278,defaultPaletteId:"vf1-arcade",description:"Bank 1 #278–#293 — ROM内に残存する試作モデルA",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]},{id:"beta-b1-294",name:"[試作] Beta Fighter B (Bank 1 #294)",bankIndex:1,baseObjectIndex:294,defaultPaletteId:"vf1-arcade",description:"Bank 1 #294–#309 — 胸傷のある試作モデルB",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]}],nh=8,qv={lau:0,jacky:1,kage:2,"siba-unused":3,wolf:4,dural:5,sarah:6,pai:7,jeffry:8,akira:11,"lau-2p":12,"jacky-2p":13,"kage-2p":14,"wolf-2p":16,"sarah-2p":17,"pai-2p":18,"jeffry-2p":19,"akira-2p":22},bo=16515072,$v=16592527;function Zv(s,t){const e=qv[t];if(e===void 0)return null;const i=s.mainCpuRom;if(!i||i.byteLength<262144)return null;const n=new DataView(i.buffer,i.byteOffset,i.byteLength),a=h=>{const d=h-bo;return d<0||d+4>i.byteLength?0:n.getUint32(d,!0)},r=a($v+e*4);if(r<bo)return null;const l=a(r)-bo;if(l<0||l+180>i.byteLength)return null;const c=[];for(let h=0;h<15;h++){const d=l+h*12,u=n.getFloat32(d,!0),m=n.getFloat32(d+4,!0),v=n.getFloat32(d+8,!0);if(!Number.isFinite(u)||!Number.isFinite(m)||!Number.isFinite(v)||Math.abs(u)>2||Math.abs(m)>2||Math.abs(v)>2)return null;c.push([u,m,v])}return c}function sh(s,t,e,i,n,a,r,o,l,c,h){var Ds,Fs,En,Bs,Pn,Os,Us,ma,ga,va;const d=t.byBank[e.bankIndex],u=e.baseObjectIndex,m=[],v=[],p=[],g=[];let f=0,y=0;const M=ce=>{var G,j;const Xt=(G=e.partFallback)==null?void 0:G[ce];if(Xt){const Y=(j=t.byBank[Xt.bank])==null?void 0:j[Xt.obj];if(Y)return{bankIdx:Xt.bank,meta:Y}}const ue=u+ce,S=ue>=0&&ue<d.length?d[ue]:null;return S?{bankIdx:e.bankIndex,meta:S}:null},x={polyColorIndices:s.polyColorIndices,romPaletteRgb555:s.romPaletteRgb555,useTrueRomColors:i.id!=="material-debug"},E=(ce,Xt,ue,S,G,j=0,Y=0,V=0,at=!0,ft=!1,mt=1)=>{const Pt=s.polyBanks[ce],It=Tr(Pt,Xt,i,x);if(mt!==1){const se=It.geometry.getAttribute("position");if(se){for(let jt=0;jt<se.count;jt++)se.setXYZ(jt,se.getX(jt)*mt,se.getY(jt)*mt,se.getZ(jt)*mt);se.needsUpdate=!0,It.geometry.computeBoundingBox(),It.geometry.computeBoundingSphere()}const re=It.normalLines.getAttribute("position");if(re){for(let jt=0;jt<re.count;jt++)re.setXYZ(jt,re.getX(jt)*mt,re.getY(jt)*mt,re.getZ(jt)*mt);re.needsUpdate=!0}}if(ft){const se=It.geometry.getAttribute("aM1Flags"),re=It.geometry.getAttribute("color");if(se&&re){for(let jt=0;jt<se.count;jt++)se.setY(jt,1),re.setXYZ(jt,.96,.98,1);se.needsUpdate=!0,re.needsUpdate=!0}}const Ut=e.id==="sarah"&&ce===0&&Xt.objectIndex===126||e.id==="sarah-2p"&&ce===0&&Xt.objectIndex===323,Lt=e.id==="lau"&&ce===0&&Xt.objectIndex===56||e.id==="lau-2p"&&ce===0&&Xt.objectIndex===388,Kt=e.id==="wolf"&&ce===0&&Xt.objectIndex===163||e.id==="wolf-2p"&&ce===0&&Xt.objectIndex===275,ie=e.id==="jeffry"&&ce===0&&Xt.objectIndex===78,me=e.id==="pai-2p"&&ce===0&&Xt.objectIndex===378;if(Ut||Lt||Kt||ie||me){const se=It.geometry,re=se.getAttribute("position"),jt=se.getAttribute("normal"),Te=se.getAttribute("color"),Qt=se.getAttribute("aM1Flags");if(re&&Te){const Ee=Math.floor(re.count/3),Oe=[];for(let pe=0;pe<Ee;pe++){const fe=pe*3,$e=(re.getX(fe)+re.getX(fe+1)+re.getX(fe+2))/3;if(Ut){let He=!1;for(let Ii=0;Ii<3;Ii++){const Tn=fe+Ii;Te.getZ(Tn)>.7&&Te.getX(Tn)<.65&&(He=!0)}if($e<-.115&&!He)continue}else if(Lt){if($e<-.108)continue}else if(Kt){if($e<-.112)continue}else if(ie){if(pe>=380&&pe<=727||pe>=1099)continue}else if(me&&pe>=740&&pe<=1146){const He=(re.getY(fe)+re.getY(fe+1)+re.getY(fe+2))/3,Ii=(re.getZ(fe)+re.getZ(fe+1)+re.getZ(fe+2))/3;if(Math.abs(He)>.095||Ii<.095||$e<-.085)continue}Oe.push(pe)}if(Oe.length<Ee){const pe=Oe.length*3,fe=new Float32Array(pe*3),$e=jt?new Float32Array(pe*3):null,He=new Float32Array(pe*3),Ii=Qt?new Float32Array(pe*Qt.itemSize):null,Tn=Qt?Qt.itemSize:0;for(let ba=0;ba<Oe.length;ba++){const Kd=Oe[ba]*3,Wd=ba*3;for(let xa=0;xa<3;xa++){const Li=Kd+xa,Di=Wd+xa;if(fe[Di*3]=re.getX(Li),fe[Di*3+1]=re.getY(Li),fe[Di*3+2]=re.getZ(Li),$e&&jt&&($e[Di*3]=jt.getX(Li),$e[Di*3+1]=jt.getY(Li),$e[Di*3+2]=jt.getZ(Li)),He[Di*3]=Te.getX(Li),He[Di*3+1]=Te.getY(Li),He[Di*3+2]=Te.getZ(Li),Ii&&Qt)for(let _a=0;_a<Tn;_a++)Ii[Di*Tn+_a]=Qt.array[Li*Tn+_a]}}se.setAttribute("position",new Re(fe,3)),$e&&se.setAttribute("normal",new Re($e,3)),se.setAttribute("color",new Re(He,3)),Ii&&se.setAttribute("aM1Flags",new Re(Ii,Tn)),se.computeBoundingSphere()}}}m.push(It.geometry,It.normalLines),at&&(f+=It.emittedTriangles,y++);const ne=new he;ne.position.set(j,Y,V),ne.rotation.set(ue,S,G);const Jt=new be(It.geometry,n);Jt.frustumCulled=!1,ne.add(Jt);const Ft=new be(It.geometry,r);Ft.visible=l,Ft.frustumCulled=!1,Ft.matrixAutoUpdate=!1,ne.add(Ft),v.push(Ft);const Me=new be(It.geometry,a);Me.visible=c,Me.frustumCulled=!1,ne.add(Me),p.push(Me);const Zt=new Er(It.normalLines,o);return Zt.visible=h,Zt.frustumCulled=!1,Zt.matrixAutoUpdate=!1,ne.add(Zt),g.push(Zt),ne},T=(ce,Xt,ue,S,G,j=0,Y=0,V=0)=>{var It;const at=M(Xt);if(!at)return null;if(Xt===5&&e.id==="jacky-2p"&&((It=t.byBank[0])!=null&&It[147])){const Ut=t.byBank[0][147],Lt=E(0,Ut,ue,S,G,j,Y,V,!0,!1,1);return ce.add(Lt),Ut}const ft=Math.max(at.meta.sizeX,at.meta.sizeY,at.meta.sizeZ),mt=Xt===5&&ft>0&&ft<.08?10:1,Pt=E(at.bankIdx,at.meta,ue,S,G,j,Y,V,!0,!1,mt);return ce.add(Pt),at.meta},P=(ce,Xt,ue)=>{const S=e.handMorphBank1,G=t.byBank[1];if(S&&G){const j=ue==="L"?S.leftStart:S.rightStart,Y=S.frameCount-1,V=[];for(let at=0;at<nh;at++){const ft=Math.round(at/(nh-1)*Y),mt=G[j+ft];if(!mt)continue;const Pt=E(1,mt,Math.PI,0,0,0,0,0,at===0,S.forceChrome??!1);Pt.visible=at===0,ce.add(Pt),V.push(Pt)}if(V.length>=2)return{holders:V,activeIdx:0,currentOpen:0}}return T(ce,Xt,Math.PI,0,0),null},R=Zv(s,e.id),b=R!==null,_=((Ds=M(8))==null?void 0:Ds.meta)??null,A=((Fs=M(11))==null?void 0:Fs.meta)??null,L=((En=M(9))==null?void 0:En.meta)??null,I=((Bs=M(3))==null?void 0:Bs.meta)??null,F=((Pn=M(0))==null?void 0:Pn.meta)??null,O=((Os=M(6))==null?void 0:Os.meta)??null,U=((Us=M(14))==null?void 0:Us.meta)??null,W=_?Math.max(.11,_.maxX*.56):.19,K=A?A.maxX:.39,J=O&&O.minX<0&&O.minX>-.15?O.minX:-.075,$=A?Math.max(K*.66,Math.min(K*.78,K*.92+J)):.28,st=A?Math.max(.14,A.sizeZ*.44):.185,dt=_?Math.max(.085,_.sizeZ*.29):.09,Ct=L?Math.max(.35,L.maxX*.9):.39,X=I?Math.max(.38,I.maxX*.9):.44,H=U&&U.minX<0&&U.minX>-.1?U.minX:-.032,tt=O?Math.max(.22,Math.min(.3,O.maxX+H)):.26,et=U?Math.max(.18,U.maxX*.88):.21,ct=R?R[1]:[K-.008,0,0],xt=R?R[2]:[$,0,-st],Mt=R?R[3]:[tt,0,0],Bt=R?R[4]:[et,0,0],vt=R?R[5]:[$,0,+st],Gt=R?R[6]:[tt,0,0],D=R?R[7]:[et,0,0],Nt=R?R[9]:[W,0,-dt],ot=R?R[10]:[Ct,0,0],bt=R?R[11]:[X,0,0],ht=R?R[12]:[W,0,+dt],Dt=R?R[13]:[Ct,0,0],lt=R?R[14]:[X,0,0],C=F?Math.max(.08,F.maxY+.015):.115,k=Nt[0]+ot[0]+bt[0]+C,z=new he,q=new he;q.rotation.y=Math.PI,z.add(q);const it=new he;it.rotation.order="YXZ",it.position.set(0,k*.88,0),q.add(it);const Z=Math.PI,wt=new we().makeBasis(new B(0,1,0),new B(0,0,1),new B(1,0,0)),_t=new Ve().setFromRotationMatrix(wt),ut=new we().makeBasis(new B(0,0,-1),new B(-1,0,0),new B(0,1,0)),Rt=new Ve().setFromRotationMatrix(ut),nt=new he;nt.rotation.order="XZY",it.add(nt),T(nt,11,Math.PI,0,0,0,0,0);const pt=new he;pt.rotation.order="XZY",pt.position.set(ct[0],ct[1],ct[2]),nt.add(pt),T(pt,5,0,0,0,0,0,0);const kt=pt.children[pt.children.length-1]??null;e.id==="kage-2p"&&kt&&kt.traverse(ce=>{if(ce instanceof be&&ce.geometry){const Xt=ce.geometry.getAttribute("color");if(Xt){for(let ue=0;ue<Xt.count;ue++)Xt.getX(ue)>.65&&Xt.getY(ue)<.15&&Xt.getZ(ue)<.15&&Xt.setXYZ(ue,.1,.1,.1);Xt.needsUpdate=!0}}});const At=Wv(s,t,e.id),gt=At?Yv(At,kt,pt,(ce,Xt)=>E(ce,Xt,0,0,0,0,0,0,!1,!1,1)):null,Vt=[],Ot=new he;Ot.rotation.copy(_t),pt.add(Ot);let ae=null;if(e.headProp){const ce=(ma=t.byBank[0])==null?void 0:ma[e.headProp.objectId];if(ce){const Xt=E(0,ce,e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2],e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2],!0,!1),ue=e.headProp.scaleVec??[e.headProp.scale,e.headProp.scale,e.headProp.scale];Xt.scale.set(ue[0],ue[1],ue[2]),gt&&(Xt.visible=!1),Ot.add(Xt),ae={mesh:Xt,restParent:Ot,restPos:new B(e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2]),restRot:new Ve(e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2]),restScale:e.headProp.scale,restScaleVec:new B(ue[0],ue[1],ue[2]),detached:!1,worldPos:new B,worldVel:new B,angVel:new B,settled:!1}}}const N=new he;N.rotation.order="XZY",N.position.set(xt[0],xt[1],xt[2]),nt.add(N),T(N,7,Math.PI,0,0);const yt=new he;yt.position.set(Mt[0],Mt[1],Mt[2]),N.add(yt),T(yt,15,Math.PI,0,0);const Q=new he;Q.rotation.order="XZY",Q.position.set(Bt[0],Bt[1],Bt[2]),yt.add(Q);const rt=P(Q,13,"L"),St=new he;St.rotation.order="XZY",St.position.set(vt[0],vt[1],vt[2]),nt.add(St),T(St,6,Math.PI,0,0);const Et=new he;Et.position.set(Gt[0],Gt[1],Gt[2]),St.add(Et),T(Et,14,Math.PI,0,0);const Ht=new he;Ht.rotation.order="XZY",Ht.position.set(D[0],D[1],D[2]),Et.add(Ht);const _e=P(Ht,12,"R"),ye=new he;ye.rotation.order="XZY",it.add(ye),T(ye,8,Math.PI,0,0,0,0,0);const le=new he;if(le.rotation.copy(Rt),ye.add(le),e.hairChains){const ce=s.polyBanks[0],Xt=t.byBank[0];for(let ue=0;ue<e.hairChains.length;ue++){const S=e.hairChains[ue],G=S.attachTo??"head";let j=G==="pelvis"?le:Ot;for(let Y=0;Y<S.objectIds.length;Y++){const V=S.objectIds[Y],at=Xt[V];if(!at)continue;const ft=Tr(ce,at,i,x);m.push(ft.geometry,ft.normalLines),f+=ft.emittedTriangles,y++;const mt=new he;mt.rotation.order="YXZ";const Pt=Y===0?S.basePitchX:.04,It=Y===0?S.baseYawY??0:0,Ut=S.segSpacingScale??.88,Lt=S.meshScale??1;if(Y===0)mt.position.set(S.anchor[0],S.anchor[1],S.anchor[2]),mt.rotation.set(Pt,It,0);else{const Te=Xt[S.objectIds[Y-1]],Qt=(ga=S.stepLengths)==null?void 0:ga[Y-1],Ee=Qt!==void 0?Qt:Te?Math.max(.036,Te.maxY*Ut*Lt):.065;mt.position.set(0,-Ee,0)}j.add(mt);const Kt=new he;if(Kt.rotation.set(Math.PI,0,0),Lt!==1&&Kt.scale.setScalar(Lt),S.colorOverride!==void 0){const Te=ft.geometry.getAttribute("color");if(Te){const Qt=new ee(S.colorOverride);for(let Ee=0;Ee<Te.count;Ee++)Te.setXYZ(Ee,Qt.r,Qt.g,Qt.b);Te.needsUpdate=!0}}const ie=new be(ft.geometry,n);ie.frustumCulled=!1,Kt.add(ie);const me=new be(ft.geometry,r);me.visible=l,me.frustumCulled=!1,me.matrixAutoUpdate=!1,Kt.add(me),v.push(me);const ne=new Er(ft.normalLines,o);ne.visible=h,ne.frustumCulled=!1,ne.matrixAutoUpdate=!1,Kt.add(ne),g.push(ne),mt.add(Kt);const Jt=G==="pelvis"?le:Ot,Ft=(va=S.stepLengths)==null?void 0:va[Y],Me=Ft!==void 0?Ft:Math.max(.036,(at.maxY>.005?at.maxY:.075)*Ut*Lt),Zt=new B(0,-1,0).applyEuler(new Ve(S.basePitchX*(Y===0?1:Math.pow(.7,Y)),S.baseYawY??0,0,"YXZ")).normalize(),se=S.stiffness??12,re=S.damping??.89,jt=S.inertia??1;Vt.push({node:mt,parentNode:j,anchorNode:Jt,attachTo:G,detachWithHeadProp:S.detachWithHeadProp??!1,basePitchX:Pt,baseYawY:It,linkIndex:Y,chainId:ue,segLen:Me,restDirLocal:Zt,tipWorld:new B,prevTipWorld:new B,hasVerletInit:!1,angleX:Pt,angleZ:0,velX:0,velZ:0,stiffness:se,damping:re,inertia:jt,springUp:S.springUp??!1}),j=mt}}}const Be=new he;Be.rotation.order="XZY",Be.position.set(Nt[0],Nt[1],Nt[2]),ye.add(Be),T(Be,10,Math.PI,0,0);const qe=new he;qe.position.set(ot[0],ot[1],ot[2]),Be.add(qe),T(qe,4,Math.PI,0,0);const ln=new he;ln.rotation.order="XZY",ln.position.set(bt[0],bt[1],bt[2]),qe.add(ln),T(ln,1,0,0,Z);const Hi=new he;Hi.rotation.order="XZY",Hi.position.set(ht[0],ht[1],ht[2]),ye.add(Hi),T(Hi,9,Math.PI,0,0);const ci=new he;ci.position.set(Dt[0],Dt[1],Dt[2]),Hi.add(ci),T(ci,3,Math.PI,0,0);const zi=new he;return zi.rotation.order="XZY",zi.position.set(lt[0],lt[1],lt[2]),ci.add(zi),T(zi,0,0,0,Z),{def:e,root:z,motionRoot:q,rootPose:it,joints:{pelvis:ye,torso:nt,head:pt,shoulderL:N,elbowL:yt,wristL:Q,shoulderR:St,elbowR:Et,wristR:Ht,hipL:Be,kneeL:qe,ankleL:ln,hipR:Hi,kneeR:ci,ankleR:zi},headProp:ae,hairLinks:Vt,hairPhysics:{prevHeadPos:new B,prevHeadVel:new B,prevHeadForward:new B(0,0,1),prevPelvisPos:new B,prevPelvisVel:new B,prevPelvisForward:new B(0,0,1),initialized:!1},handMorphL:rt,handMorphR:_e,faceRig:gt,basePelvisY:k,useRomSkeleton:b,footSoleDepth:C,blendChannels:new Float32Array(ei),blendQuats:Array.from({length:12},()=>new Ce),hasBlendInit:!1,totalTriangles:f,partCount:y,geometries:m,wireMeshes:v,shadowMeshes:p,normalLines:g,dispose:()=>{for(const ce of m)ce.dispose()}}}function ah(s,t,e){if(!s||s.holders.length<2)return;const i=Math.max(0,Math.min(1,t));s.currentOpen+=(i-s.currentOpen)*e;const n=Math.round(s.currentOpen*(s.holders.length-1));n!==s.activeIdx&&(s.holders[s.activeIdx].visible=!1,s.holders[n].visible=!0,s.activeIdx=n)}function On(s,t,e,i=.28){ah(s.handMorphL,t,i),ah(s.handMorphR,e,i)}function Qv(s,t,e,i,n){var a;s.faceRig&&Vl(s.faceRig,t,e,i,n,!!((a=s.headProp)!=null&&a.detached))}const rh=new Ce,gn=new Ce,oh=new B,lh=new B,ch=new Ce,hh=new B,dh=new Ce,uh=new Ve;function Jv(s,t,e,i,n){const a=s.headProp;if(!(!a||a.detached)){s.root.updateMatrixWorld(!0),a.mesh.getWorldPosition(a.worldPos),a.mesh.getWorldQuaternion(ch),a.mesh.getWorldScale(hh),a.mesh.visible=!0,t.add(a.mesh),a.mesh.position.copy(a.worldPos),a.mesh.quaternion.copy(ch),a.mesh.scale.copy(hh),a.worldVel.set(e,i,n),a.angVel.set((Math.random()>.5?1:-1)*(8.5+Math.random()*5),(Math.random()-.5)*9,(Math.random()>.5?1:-1)*(6.5+Math.random()*4.5)),a.detached=!0,a.settled=!1,s.faceRig&&Vl(s.faceRig,"knockdown",0,0,0,!0);for(const r of s.hairLinks)r.detachWithHeadProp&&r.linkIndex===0&&(r.node.visible=!1)}}function t1(s){const t=s.headProp;if(t){t.mesh.parent!==t.restParent&&t.restParent.add(t.mesh),t.mesh.position.copy(t.restPos),t.mesh.rotation.copy(t.restRot),t.mesh.scale.copy(t.restScaleVec),t.mesh.visible=!s.faceRig,t.detached=!1,t.settled=!1,t.worldVel.set(0,0,0),t.angVel.set(0,0,0),s.faceRig&&Vl(s.faceRig,"idle",0,0,0,!1);for(const e of s.hairLinks)e.detachWithHeadProp&&e.linkIndex===0&&(e.node.visible=!0)}}function e1(s,t,e=4.05){const i=s.headProp;if(!i||!i.detached||i.settled)return;const n=Math.min(Math.max(t,1/240),1/30);i.worldVel.y-=14.8*n,i.worldPos.addScaledVector(i.worldVel,n),uh.set(i.angVel.x*n,i.angVel.y*n,i.angVel.z*n),dh.setFromEuler(uh),i.mesh.quaternion.premultiply(dh).normalize();const r=Math.abs(i.worldPos.x)<e&&Math.abs(i.worldPos.z)<e?.05:-.5;i.worldPos.y<=r&&(i.worldPos.y=r,Math.abs(i.worldVel.y)>.55?(i.worldVel.y=-i.worldVel.y*.44,i.worldVel.x*=.68,i.worldVel.z*=.68,i.angVel.multiplyScalar(.55)):(i.worldVel.y=0,i.worldVel.x*=.78,i.worldVel.z*=.78,i.angVel.multiplyScalar(.7),i.worldVel.lengthSq()<.008&&i.angVel.lengthSq()<.04&&(i.settled=!0))),i.mesh.position.copy(i.worldPos)}const i1=new B(0,-1,0),n1=new B(0,1,0),$i=new B,cs=new B,Wa=new B,Ye=new B,Ze=new B,Xs=new B,js=new B,xo=new B,_o=new B,Ya=new B,yi=new B,hs=new Ce,yo=new Ce,ph=new Ce;function ds(s,t,e){yi.subVectors(s,t);const i=yi.lengthSq();i<e*e&&(i<1e-6?s.set(t.x,t.y,t.z-e):(yi.multiplyScalar(e/Math.sqrt(i)),s.copy(t).add(yi)))}function vr(s,t,e=!1){if(s.hairLinks.length===0)return;const i=Math.min(Math.max(t,1/240),1/30);e||s.root.updateMatrixWorld(!0),s.joints.head.getWorldPosition(Xs),s.joints.head.getWorldQuaternion(rh),yi.set(0,0,.095).applyQuaternion(rh),Xs.add(yi),s.joints.torso.getWorldPosition(js),s.joints.torso.getWorldQuaternion(gn),xo.copy(js),_o.copy(js),yi.set(.26,0,0).applyQuaternion(gn),js.add(yi),yi.set(.15,0,0).applyQuaternion(gn),xo.add(yi),yi.set(.04,0,0).applyQuaternion(gn),_o.add(yi),s.joints.pelvis.getWorldPosition(Ya);const a=Ya.y<0||Xs.y<.05?-.49:s.root.position.y+.02,r=Xs.y-a<.42,o=Math.pow(.76,i*60),l=i*i,c=.065*(i*60),h=c*c;for(let d=0;d<s.hairLinks.length;d++){const u=s.hairLinks[d],m=u.linkIndex===0,v=u.attachTo==="pelvis";if($i.copy(u.node.position).applyMatrix4(u.parentNode.matrixWorld),u.anchorNode.getWorldQuaternion(hs),cs.copy(u.restDirLocal).applyQuaternion(hs).normalize(),!u.hasVerletInit||$i.distanceToSquared(u.tipWorld)>2.25)u.tipWorld.copy($i).addScaledVector(cs,u.segLen),u.prevTipWorld.copy(u.tipWorld),u.hasVerletInit=!0;else{Wa.subVectors(u.tipWorld,u.prevTipWorld).multiplyScalar(o);const g=Wa.lengthSq();if(g>h&&Wa.multiplyScalar(c/Math.sqrt(g)),u.prevTipWorld.copy(u.tipWorld),u.tipWorld.add(Wa),u.springUp)u.tipWorld.y-=2.2*l,u.tipWorld.addScaledVector(cs,48*l);else{const f=v?15:13.5;u.tipWorld.y-=f*l;const M=(m?5.5:3.2)*(r?.15:1);u.tipWorld.addScaledVector(cs,M*l)}}Ye.subVectors(u.tipWorld,$i);const p=Ye.length();if(p>1e-5?Ye.multiplyScalar(1/p):Ye.copy(cs),u.tipWorld.copy($i).addScaledVector(Ye,u.segLen),u.parentNode.getWorldQuaternion(gn),gn.invert(),Ze.copy(Ye).applyQuaternion(gn).normalize(),u.springUp){const g=Math.max(-1,Math.min(1,Ze.dot(u.restDirLocal))),f=Math.acos(g),y=.48;if(f>y){const M=y/f;Ze.lerpVectors(u.restDirLocal,Ze,M).normalize(),u.parentNode.getWorldQuaternion(hs),Ye.copy(Ze).applyQuaternion(hs).normalize(),u.tipWorld.copy($i).addScaledVector(Ye,u.segLen)}}else{const g=m?r?2.35:1.48:r?1.15:.78,f=Math.max(-1,Math.min(1,-Ze.y));if(Math.acos(f)>g){const M=Math.sin(g),x=Math.cos(g),E=Math.hypot(Ze.x,Ze.z);E>1e-5?Ze.set(Ze.x/E*M,-x,Ze.z/E*M):Ze.set(0,-x,-M),u.parentNode.getWorldQuaternion(hs),Ye.copy(Ze).applyQuaternion(hs).normalize(),u.tipWorld.copy($i).addScaledVector(Ye,u.segLen)}}if(!u.springUp)for(let g=0;g<3;g++){v?ds(u.tipWorld,Ya,.105):(ds(u.tipWorld,Ya,.122),ds(u.tipWorld,_o,.128),ds(u.tipWorld,xo,.132),ds(u.tipWorld,js,.124),ds(u.tipWorld,Xs,.12)),u.tipWorld.y<a&&(u.tipWorld.y=a),Ye.subVectors(u.tipWorld,$i);const f=Ye.length();f>1e-5?Ye.multiplyScalar(1/f):Ye.copy(cs),u.tipWorld.copy($i).addScaledVector(Ye,u.segLen)}Ze.copy(Ye).applyQuaternion(gn).normalize(),yo.setFromUnitVectors(i1,Ze),u.baseYawY!==0?(ph.setFromAxisAngle(n1,u.baseYawY),u.node.quaternion.copy(yo).multiply(ph)):u.node.quaternion.copy(yo),u.node.updateMatrixWorld(!1)}}const fh=new Float32Array(ei),mh=new Ve,Mo=new Ce,Xa=new Ce,zn=new Ce;function Ml(s,t,e,i,n,a,r){mh.set(t,e,i,n),Mo.setFromEuler(mh),r&&a<.999?s.slerp(Mo,a):s.copy(Mo)}function Fi(s,t,e,i,n,a,r,o){Ml(t,e,i,n,a,r,o),s.quaternion.copy(t)}function Bd(s,t,e,i,n){const a=(n==null?void 0:n.applyRootXZ)??!1,r=(n==null?void 0:n.applyRootY)??!0,o=(n==null?void 0:n.allowNegativeRootY)??!1,l=(n==null?void 0:n.blendAlpha)??1,c=s.hasBlendInit,h=s.blendChannels;if(c&&l<.999){for(let y=0;y<3;y++)h[y]+=(t[y]-h[y])*l;for(const y of[15,22,32,39]){let M=t[y]-h[y];M>Math.PI?M-=Math.PI*2:M<-Math.PI&&(M+=Math.PI*2),h[y]+=M*l}}else h.set(t);const d=s.useRomSkeleton?1:s.basePelvisY/1.15,u=a?h[0]:0,m=r?o?h[1]*d:Math.max(.08,h[1]*d):s.basePelvisY*.84,v=a?-h[2]:0;s.rootPose.position.set(u,m,v);const p=s.blendQuats,g=s.joints;if(Fi(s.rootPose,p[0],t[3],t[4],-t[5],"YXZ",l,c),Fi(g.torso,p[1],t[6],t[7],-t[8],"XZY",l,c),Fi(g.head,p[2],t[9],t[10],-t[11],"XZY",l,c),Fi(g.shoulderR,p[3],t[12],t[13],-t[14],"XZY",l,c),g.elbowR.rotation.set(0,0,-h[15]),Fi(g.wristR,p[4],t[16],t[17],-t[18],"XZY",l,c),Fi(g.shoulderL,p[5],t[19],t[20],-t[21],"XZY",l,c),g.elbowL.rotation.set(0,0,-h[22]),Fi(g.wristL,p[6],t[23],t[24],-t[25],"XZY",l,c),Fi(g.pelvis,p[7],t[26],t[27],-t[28],"XZY",l,c),Fi(g.hipR,p[8],t[29],t[30],-t[31],"XZY",l,c),g.kneeR.rotation.set(0,0,-h[32]),Fi(g.hipL,p[10],t[36],t[37],-t[38],"XZY",l,c),g.kneeL.rotation.set(0,0,-h[39]),Ml(p[9],t[33],t[34],-t[35],"XZY",l,c),Xa.copy(s.rootPose.quaternion).multiply(g.pelvis.quaternion).multiply(g.hipR.quaternion).multiply(g.kneeR.quaternion),zn.copy(Xa).invert(),g.ankleR.quaternion.copy(zn).multiply(p[9]),Ml(p[11],t[40],t[41],-t[42],"XZY",l,c),Xa.copy(s.rootPose.quaternion).multiply(g.pelvis.quaternion).multiply(g.hipL.quaternion).multiply(g.kneeL.quaternion),zn.copy(Xa).invert(),g.ankleL.quaternion.copy(zn).multiply(p[11]),s.hasBlendInit=!0,((n==null?void 0:n.groundFeet)??!0)&&r&&h[1]>.52&&h[1]<1.35){s.root.updateMatrixWorld(!0),g.ankleL.getWorldPosition(oh),g.ankleR.getWorldPosition(lh);const y=Math.min(oh.y,lh.y)-s.footSoleDepth-s.root.position.y;Math.abs(y)<.35&&(s.rootPose.position.y-=y)}}function gh(s,t,e,i,n=!0,a=!1,r=1){const o=e*30;Dd(t,o,n,fh),Bd(s,fh,e,i,{applyRootXZ:a,applyRootY:!0,blendAlpha:r,groundFeet:!0})}function ja(s,t,e,i,n,a,r=1/60){const[o]=s.def.stanceHandOpen??[.6,.6];if(t==="tpose"){const l=s.joints;s.rootPose.position.set(0,s.basePelvisY*.92,0),s.rootPose.rotation.set(0,0,0),l.torso.rotation.set(Math.PI*.5,Math.PI*.5,0,"XZY"),l.head.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),l.pelvis.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),l.shoulderL.rotation.set(0,-Math.PI*.5,0,"XZY"),l.elbowL.rotation.set(0,0,0),l.wristL.rotation.set(0,0,0),l.shoulderR.rotation.set(0,Math.PI*.5,0,"XZY"),l.elbowR.rotation.set(0,0,0),l.wristR.rotation.set(0,0,0),l.hipL.rotation.set(0,0,0),l.kneeL.rotation.set(0,0,0),zn.copy(l.pelvis.quaternion).invert(),l.ankleL.quaternion.copy(zn),l.hipR.rotation.set(0,0,0),l.kneeR.rotation.set(0,0,0),l.ankleR.quaternion.copy(zn);const c=.5+.5*Math.sin(e*2.6);On(s,c,c,.35),vr(s,r);return}if(a){gh(s,a,e,i,!0,!1,1);const l=.5+.5*Math.sin(e*3);On(s,l,l,.28),vr(s,r);return}if(n&&n.bank1.size>0){const l={akira:[2,138],"akira-2p":[2,138],pai:[2,128],lau:[1,217],wolf:[1,211],jeffry:[1,227],kage:[1,232],sarah:[1,212],jacky:[1,212],dural:[1,18]};let c;if(t==="stance"){const h=l[s.def.id];h&&(c=h[0]===2?n.bank2.get(h[1]):n.bank1.get(h[1]))}if(!c){const h=t==="punch"?$t.p1:t==="kick"?$t.k:t==="guard"?$t.guardHigh:$t.idle;c=n.bank1.get(h)??n.bank1.get($t.idle)}if(c){gh(s,c,e,i,!0,!1,1);const h=.5+.5*Math.sin(e*3.2);if(t==="punch"){const d=e*30%c.frameCount/c.frameCount,u=d>.12&&d<.72?0:o;On(s,u,u,.45)}else if(t==="kick")On(s,.95,.95,.35);else if(t==="guard")On(s,.15,.15,.3);else{const d=Math.max(.05,Math.min(1,o+(h-.5)*.35));On(s,d,d,.24)}vr(s,r);return}}}const us=[{id:"vf1-arcade",name:"VF1 Classic Arcade",description:"Model 1 風クラシック配色（肌・道着・帯・リング識別）",colors:[14205854,15251606,15921909,3107012,2369588,13187122,14198330,3967832,8162464,12099706,7243161,13088924,10729417,9402978,5139338,16777215],ambient:.28,diffuse:.82,specularBoost:.25},{id:"akira-1p",name:"Akira 1P (白道着)",description:"結城晶 1P カラー（白道着・黒帯・赤鉢巻）",colors:[14075816,15711894,16053752,2839976,1908260,13904940,15055170,3826841,15790322,12956307,9082278,14470064,10794440,8942684,3426654,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"akira-2p",name:"Akira 2P (青道着)",description:"2P ミラー対戦カラー（青道着・白帯）",colors:[13028822,15711894,2775224,1718650,2040362,15050026,15921909,4029020,3171272,10070200,7109776,12109010,9083824,6846086,2507896,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"dural-chrome",name:"Dural (金属鏡面)",description:"デュラル風シルバー・高コントラスト金属シェーディング",colors:[12109008,13161696,14476524,10135736,8161946,15002868,11057352,8951976,13688040,9741492,7899288,11583696,10267320,8425116,6846600,16777215],ambient:.22,diffuse:.9,specularBoost:.65},{id:"material-debug",name:"Material Slot ID Debug",description:"link[20:17] マテリアルスロット番号をビビッド色で可視化",colors:[9741240,3718648,16020150,4906624,16498468,16281969,10980346,3003583,16486972,15235577,8490232,3462041,16436245,16478597,6333946,16777215],ambient:.32,diffuse:.78,specularBoost:.15}],vh={type:"change"},Kl={type:"start"},Od={type:"end"},qa=new Ul,bh=new xn,s1=Math.cos(70*hp.DEG2RAD),Le=new B,ai=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wo=1e-6;class a1 extends Yp{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ms.ROTATE,MIDDLE:Ms.DOLLY,RIGHT:Ms.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Ce,this._lastTargetPosition=new B,this._quat=new Ce().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pc,this._sphericalDelta=new Pc,this._scale=1,this._panOffset=new B,this._rotateStart=new Yt,this._rotateEnd=new Yt,this._rotateDelta=new Yt,this._panStart=new Yt,this._panEnd=new Yt,this._panDelta=new Yt,this._dollyStart=new Yt,this._dollyEnd=new Yt,this._dollyDelta=new Yt,this._dollyDirection=new B,this._mouse=new Yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=o1.bind(this),this._onPointerDown=r1.bind(this),this._onPointerUp=l1.bind(this),this._onContextMenu=m1.bind(this),this._onMouseWheel=d1.bind(this),this._onKeyDown=u1.bind(this),this._onTouchStart=p1.bind(this),this._onTouchMove=f1.bind(this),this._onMouseDown=c1.bind(this),this._onMouseMove=h1.bind(this),this._interceptControlDown=g1.bind(this),this._interceptControlUp=v1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vh),this.update(),this.state=ve.NONE}update(t=null){const e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=ai:i>Math.PI&&(i-=ai),n<-Math.PI?n+=ai:n>Math.PI&&(n-=ai),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Le.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(qa.origin.copy(this.object.position),qa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qa.direction))<s1?this.object.lookAt(this.target):(bh.setFromNormalAndCoplanarPoint(this.object.up,this.target),qa.intersectPlane(bh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>wo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wo||this._lastTargetPosition.distanceToSquared(this.target)>wo?(this.dispatchEvent(vh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ai/60*this.autoRotateSpeed*t:ai/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;Le.copy(n).sub(this.target);let a=Le.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=t-i.left,a=e-i.top,r=i.width,o=i.height;this._mouse.x=n/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(n,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function r1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function o1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function l1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Od),this.state=ve.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function c1(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ve.DOLLY;break;case Ms.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ve.ROTATE}break;case Ms.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Kl)}function h1(s){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function d1(s){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(s.preventDefault(),this.dispatchEvent(Kl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Od))}function u1(s){this.enabled!==!1&&this._handleKeyDown(s)}function p1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case _s.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ve.TOUCH_ROTATE;break;case _s.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case _s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ve.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Kl)}function f1(s){switch(this._trackPointer(s),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ve.NONE}}function m1(s){this.enabled!==!1&&s.preventDefault()}function g1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function v1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ko(){return new Gi({uniforms:{uLightDir:{value:new B(.45,.78,.43).normalize()},uAmbient:{value:.28},uDiffuse:{value:.82},uSpecularBoost:{value:.25},uMode:{value:0},uFastMode:{value:0}},vertexShader:`
      attribute vec3 color;
      attribute vec2 aM1Flags;

      uniform vec3 uLightDir;
      uniform float uAmbient;
      uniform float uDiffuse;
      uniform float uSpecularBoost;
      uniform int uMode;
      uniform float uFastMode;

      varying vec3 vLitColor;
      varying vec3 vBackLitColor;

      vec3 shadeModel1Fast(vec3 n, vec3 l, vec3 baseCol, vec2 flags) {
        float ndotl = max(dot(n, l), 0.0);
        float intensity = clamp(uAmbient + ndotl * uDiffuse + 0.08, 0.0, 1.08);
        float spec = flags.x * ndotl * ndotl * 0.22;
        vec3 rgb = clamp(baseCol * intensity + vec3(spec), 0.0, 1.0);
        if (uMode == 0) {
          rgb = floor(rgb * 31.0 + 0.5) / 31.0;
        }
        return rgb;
      }

      vec3 shadeModel1(vec3 n, vec3 l, vec3 v, vec3 baseCol, vec2 flags) {
        if (uMode == 2) {
          return n * 0.5 + 0.5;
        }
        float ndotl = max(dot(n, l), 0.0);
        vec3 backLight = normalize(vec3(-l.x, 0.28, -l.z));

        // Model 1 Metallic Chrome path (hardware bit 18 / attr 0x105 — Dural!)
        if (flags.y > 0.5) {
          vec3 ref = reflect(-v, n);
          float h = clamp(ref.y, -1.0, 1.0);
          vec3 skyCol = vec3(0.76, 0.86, 0.98);
          vec3 horizonCol = vec3(0.24, 0.29, 0.38);
          vec3 groundCol = vec3(0.56, 0.52, 0.48);
          vec3 envCol = h >= 0.0
            ? mix(horizonCol, skyCol, pow(h, 0.55))
            : mix(horizonCol, groundCol, pow(-h, 0.65));

          float keyDiff = 0.30 + ndotl * 0.42 + max(dot(n, backLight), 0.0) * 0.20;
          vec3 halfVec = normalize(l + v);
          float spec = pow(max(dot(n, halfVec), 0.0), 28.0) * 0.52;
          float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.5) * 0.22;

          vec3 chromeRgb = clamp(baseCol * (envCol * 0.72 + vec3(keyDiff * 0.38)) + vec3(spec + fresnel), 0.0, 0.98);
          if (uMode == 0) {
            chromeRgb = floor(chromeRgb * 31.0 + 0.5) / 31.0;
          }
          return chromeRgb;
        }

        // Standard Sega Model 1 flat shading + subtle opposite fill light
        float backFill = max(dot(n, backLight), 0.0) * 0.16;
        float intensity = clamp(uAmbient + ndotl * uDiffuse + backFill, 0.0, 1.08);

        vec3 halfVec = normalize(l + v);
        float specPow = mix(16.0, 28.0, flags.x);
        float specAmt = pow(max(dot(n, halfVec), 0.0), specPow) * (uSpecularBoost * 0.55 + flags.x * 0.30);

        if (uMode == 0) {
          intensity = floor(intensity * 31.0 + 0.5) / 31.0;
          specAmt = floor(specAmt * 15.0 + 0.5) / 15.0;
        }

        vec3 rgb = clamp(baseCol * intensity + vec3(specAmt), 0.0, 1.0);
        if (uMode == 0) {
          rgb = floor(rgb * 31.0 + 0.5) / 31.0;
        }
        return rgb;
      }

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vec3 wn = normalize(mat3(modelMatrix) * normal);
        vec3 ld = normalize(uLightDir);

        if (uFastMode > 0.5 && uMode != 2 && aM1Flags.y < 0.5) {
          vLitColor = shadeModel1Fast(wn, ld, color, aM1Flags);
          vBackLitColor = vLitColor * 0.74;
        } else {
          vec3 vd = normalize(cameraPosition - worldPos.xyz);
          vLitColor = shadeModel1(wn, ld, vd, color, aM1Flags);
          vBackLitColor = shadeModel1(-wn, ld, vd, color, aM1Flags);
        }
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      varying vec3 vLitColor;
      varying vec3 vBackLitColor;

      void main() {
        gl_FragColor = vec4(gl_FrontFacing ? vLitColor : vBackLitColor, 1.0);
      }
    `,side:ki})}function xh(){return new Gi({uniforms:{uLightDir:{value:new B(.45,.78,.43).normalize()},uPlaneY:{value:.014},uOuterPlaneY:{value:-.501},uShadowAlpha:{value:.38},uRingHalf:{value:999},uDualPlane:{value:0}},vertexShader:`
      uniform vec3 uLightDir;
      uniform float uPlaneY;
      uniform float uOuterPlaneY;
      uniform float uRingHalf;
      uniform float uDualPlane;
      varying vec2 vProjXZ;
      varying float vOnOuter;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vec3 l = normalize(uLightDir);
        float denom = max(l.y, 0.22);

        float tDeck = max(0.0, (worldPos.y - uPlaneY) / denom);
        vec2 deckXZ = vec2(worldPos.x - l.x * tDeck, worldPos.z - l.z * tDeck);
        bool onDeck = (uDualPlane < 0.5) ||
          (worldPos.y >= -0.03 && abs(deckXZ.x) <= uRingHalf && abs(deckXZ.y) <= uRingHalf);

        vec3 projected;
        if (onDeck) {
          vOnOuter = 0.0;
          projected = vec3(deckXZ.x, uPlaneY + 0.0005, deckXZ.y);
        } else {
          vOnOuter = 1.0;
          float tOut = max(0.0, (worldPos.y - uOuterPlaneY) / denom);
          projected = vec3(
            worldPos.x - l.x * tOut,
            uOuterPlaneY + 0.0005,
            worldPos.z - l.z * tOut
          );
        }
        vProjXZ = projected.xz;
        gl_Position = projectionMatrix * viewMatrix * vec4(projected, 1.0);
      }
    `,fragmentShader:`
      uniform float uShadowAlpha;
      uniform float uRingHalf;
      uniform float uDualPlane;
      varying vec2 vProjXZ;
      varying float vOnOuter;
      void main() {
        if (uDualPlane >= 0.5) {
          // Discard triangles straddling the 50cm pedestal drop (no stretched cliff shadows!)
          if (vOnOuter > 0.02 && vOnOuter < 0.98) discard;
          if (vOnOuter < 0.5) {
            if (abs(vProjXZ.x) > uRingHalf || abs(vProjXZ.y) > uRingHalf) discard;
          } else {
            // Outer-ground shadow cannot shine underneath the opaque 50cm stone ring pedestal!
            if (abs(vProjXZ.x) < uRingHalf && abs(vProjXZ.y) < uRingHalf) discard;
          }
        } else {
          if (abs(vProjXZ.x) > uRingHalf || abs(vProjXZ.y) > uRingHalf) discard;
        }
        gl_FragColor = vec4(0.03, 0.04, 0.07, uShadowAlpha);
      }
    `,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:mi})}const b1={akira:{p1:{vid:408,bank:2,id:166,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:411,bank:2,id:169,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:410,bank:2,id:168,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},spP:{vid:132,bank:1,id:131,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},spPP:{vid:60,bank:1,id:59,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},spPPP:{vid:61,bank:1,id:60,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},spPPPK:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:448,bank:2,id:206,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:246,bank:2,id:4,dur30:30,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:80,endsGrounded:!1,romReachM:1.5,limb:16,kbIdx:0,kdE:!0,reactIdx:16},bk:{vid:6,bank:1,id:5,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:1.2,limb:9,kbIdx:0,kdE:!1,reactIdx:3},dfP:{vid:243,bank:2,id:1,dur30:21,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:65,endsGrounded:!1,romReachM:1.5,limb:26,kbIdx:2,kdE:!0,reactIdx:0},dfK:{vid:87,bank:1,id:86,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},dashP:{vid:241,bank:1,id:240,dur30:18,hitA30:5,hitB30:6,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:3,kbIdx:3,kdE:!0,reactIdx:7},dashK:{vid:696,bank:2,id:454,dur30:43,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:20},dashKK:{vid:697,bank:2,id:455,dur30:37,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:7},sigPK:{vid:132,bank:1,id:131,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:279,bank:2,id:37,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},pppk:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},kk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:814,bank:2,id:572,dur30:32,hitA30:10,hitB30:32,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:438,bank:2,id:196,dur30:36,hitA30:22,hitB30:23,hitLevel:"down",romDamage:20,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:745,bank:2,id:503,dur30:25,hitA30:9,hitB30:10,hitLevel:"low",romDamage:15,endsGrounded:!1,romReachM:1,limb:6,kbIdx:0,kdE:!0,reactIdx:18}},pai:{p1:{vid:571,bank:2,id:329,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:574,bank:2,id:332,dur30:18,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:578,bank:2,id:336,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},k:{vid:617,bank:2,id:375,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:691,bank:2,id:449,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:620,bank:2,id:378,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:573,bank:2,id:331,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:374,bank:2,id:132,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:597,bank:2,id:355,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:616,bank:2,id:374,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:573,bank:2,id:331,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},bk:{vid:199,bank:1,id:198,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:766,bank:2,id:524,dur30:34,hitA30:11,hitB30:13,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},lowKG:{vid:766,bank:2,id:524,dur30:34,hitA30:11,hitB30:13,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashP:{vid:843,bank:2,id:601,dur30:24,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1.5,limb:4,kbIdx:1,kdE:!1,reactIdx:7},dashK:{vid:765,bank:2,id:523,dur30:35,hitA30:12,hitB30:14,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:9,bank:1,id:8,dur30:33,hitA30:9,hitB30:11,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigKG:{vid:194,bank:1,id:193,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:767,bank:2,id:525,dur30:37,hitA30:9,hitB30:12,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:10},pppkLow:{vid:373,bank:2,id:131,dur30:38,hitA30:8,hitB30:11,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:618,bank:2,id:376,dur30:27,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},throw:{vid:248,bank:2,id:6,dur30:60,hitA30:10,hitB30:60,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:488,bank:2,id:246,dur30:41,hitA30:19,hitB30:21,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:7,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:837,bank:2,id:595,dur30:25,hitA30:9,hitB30:12,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1,limb:5,kbIdx:0,kdE:!0,reactIdx:18}},lau:{p1:{vid:303,bank:2,id:61,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:322,bank:2,id:80,dur30:19,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:323,bank:2,id:81,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:691,bank:2,id:449,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:447,bank:2,id:205,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:633,bank:2,id:391,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:471,bank:2,id:229,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:824,bank:2,id:582,dur30:36,hitA30:13,hitB30:15,hitLevel:"high",romDamage:45,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},dfP:{vid:472,bank:2,id:230,dur30:25,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:15,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:422,bank:2,id:180,dur30:36,hitA30:13,hitB30:15,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},lowKG:{vid:422,bank:2,id:180,dur30:36,hitA30:13,hitB30:15,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashP:{vid:843,bank:2,id:601,dur30:24,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1.5,limb:4,kbIdx:1,kdE:!1,reactIdx:7},dashK:{vid:829,bank:2,id:587,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:18,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},sigPK:{vid:9,bank:1,id:8,dur30:33,hitA30:9,hitB30:11,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigKG:{vid:194,bank:1,id:193,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},pppk:{vid:340,bank:2,id:98,dur30:38,hitA30:10,hitB30:13,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:10},pppkLow:{vid:373,bank:2,id:131,dur30:38,hitA30:8,hitB30:11,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:87,bank:1,id:86,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},throw:{vid:489,bank:2,id:247,dur30:58,hitA30:10,hitB30:58,hitLevel:"throw",romDamage:40,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:381,bank:2,id:139,dur30:35,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:11,kbIdx:0,kdE:!0,reactIdx:18}},wolf:{p1:{vid:582,bank:2,id:340,dur30:13,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:585,bank:2,id:343,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:406,bank:2,id:164,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:627,bank:2,id:385,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:762,bank:2,id:520,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:36,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:583,bank:2,id:341,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:599,bank:2,id:357,dur30:15,hitA30:6,hitB30:7,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:626,bank:2,id:384,dur30:26,hitA30:9,hitB30:10,hitLevel:"low",romDamage:12,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:688,bank:2,id:446,dur30:35,hitA30:10,hitB30:14,hitLevel:"mid",romDamage:70,endsGrounded:!1,romReachM:.7,limb:1,kbIdx:0,kdE:!0,reactIdx:15},bk:{vid:761,bank:2,id:519,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dfP:{vid:406,bank:2,id:164,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:759,bank:2,id:517,dur30:18,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},dashP:{vid:273,bank:2,id:31,dur30:44,hitA30:12,hitB30:16,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.7,limb:23,kbIdx:0,kdE:!0,reactIdx:19},dashK:{vid:386,bank:2,id:144,dur30:30,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:50,endsGrounded:!0,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:584,bank:2,id:342,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:628,bank:2,id:386,dur30:29,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:28,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:630,bank:2,id:388,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:449,bank:2,id:207,dur30:70,hitA30:10,hitB30:70,hitLevel:"throw",romDamage:70,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:469,bank:2,id:227,dur30:37,hitA30:18,hitB30:19,hitLevel:"down",romDamage:30,endsGrounded:!0,romReachM:1.1,limb:24,kbIdx:0,kdE:!0,reactIdx:18}},jeffry:{p1:{vid:589,bank:2,id:347,dur30:13,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:592,bank:2,id:350,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:660,bank:2,id:418,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:622,bank:2,id:380,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:762,bank:2,id:520,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:36,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:590,bank:2,id:348,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:600,bank:2,id:358,dur30:15,hitA30:6,hitB30:7,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:621,bank:2,id:379,dur30:26,hitA30:9,hitB30:10,hitLevel:"low",romDamage:12,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:403,bank:2,id:161,dur30:25,hitA30:7,hitB30:9,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:761,bank:2,id:519,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dfP:{vid:402,bank:2,id:160,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:759,bank:2,id:517,dur30:18,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},dashP:{vid:675,bank:2,id:433,dur30:23,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:3,kbIdx:1,kdE:!1,reactIdx:6},dashK:{vid:386,bank:2,id:144,dur30:30,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:50,endsGrounded:!0,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:591,bank:2,id:349,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:783,bank:2,id:541,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:6},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:625,bank:2,id:383,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:290,bank:2,id:48,dur30:89,hitA30:10,hitB30:89,hitLevel:"throw",romDamage:60,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:746,bank:2,id:504,dur30:56,hitA30:15,hitB30:16,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:20,kbIdx:0,kdE:!0,reactIdx:18}},kage:{p1:{vid:560,bank:2,id:318,dur30:11,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:563,bank:2,id:321,dur30:14,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:567,bank:2,id:325,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:607,bank:2,id:365,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:510,bank:2,id:268,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:6,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:723,bank:2,id:481,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:610,bank:2,id:368,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:445,bank:2,id:203,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:598,bank:2,id:356,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:606,bank:2,id:364,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:562,bank:2,id:320,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},bk:{vid:822,bank:2,id:580,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:35,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},lowKG:{vid:822,bank:2,id:580,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:35,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashP:{vid:635,bank:2,id:393,dur30:23,hitA30:5,hitB30:14,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1.1,limb:20,kbIdx:0,kdE:!1,reactIdx:7},dashK:{vid:512,bank:2,id:270,dur30:60,hitA30:11,hitB30:20,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:748,bank:2,id:506,dur30:58,hitA30:11,hitB30:18,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:500,bank:2,id:258,dur30:40,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:770,bank:2,id:528,dur30:30,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:0},pppk:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},kk:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},throw:{vid:37,bank:1,id:36,dur30:40,hitA30:10,hitB30:40,hitLevel:"throw",romDamage:60,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:750,bank:2,id:508,dur30:45,hitA30:25,hitB30:26,hitLevel:"down",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:21,kbIdx:0,kdE:!0,reactIdx:18}},sarah:{p1:{vid:549,bank:2,id:307,dur30:11,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:503,bank:2,id:261,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:504,bank:2,id:262,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:96,bank:1,id:95,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:612,bank:2,id:370,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:520,bank:2,id:278,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:3,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:457,bank:2,id:215,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:57,bank:1,id:56,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:12,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:596,bank:2,id:354,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:611,bank:2,id:369,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:468,bank:2,id:226,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:22,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:3},bk:{vid:281,bank:2,id:39,dur30:28,hitA30:6,hitB30:7,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:1.2,limb:9,kbIdx:0,kdE:!1,reactIdx:3},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:867,bank:2,id:625,dur30:25,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:7},lowKG:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},dashP:{vid:551,bank:2,id:309,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},dashK:{vid:705,bank:2,id:463,dur30:34,hitA30:7,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:.9,limb:8,kbIdx:0,kdE:!1,reactIdx:3},sigPK:{vid:615,bank:2,id:373,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},sigKG:{vid:771,bank:2,id:529,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:508,bank:2,id:266,dur30:40,hitA30:8,hitB30:10,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},pppkLow:{vid:872,bank:2,id:630,dur30:38,hitA30:15,hitB30:16,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:874,bank:2,id:632,dur30:21,hitA30:11,hitB30:12,hitLevel:"high",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},throw:{vid:238,bank:1,id:237,dur30:57,hitA30:7,hitB30:57,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:470,bank:2,id:228,dur30:43,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:28,kbIdx:0,kdE:!0,reactIdx:18}},jacky:{p1:{vid:389,bank:2,id:147,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:392,bank:2,id:150,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:396,bank:2,id:154,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:516,bank:2,id:274,dur30:28,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:658,bank:2,id:416,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:520,bank:2,id:278,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:3,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:455,bank:2,id:213,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},ppbp:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppbpK:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:468,bank:2,id:226,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:22,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:3},bk:{vid:870,bank:2,id:628,dur30:25,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:7},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},lowKG:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},dashP:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},dashK:{vid:419,bank:2,id:177,dur30:36,hitA30:13,hitB30:15,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:653,bank:2,id:411,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},sigKG:{vid:312,bank:2,id:70,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:467,bank:2,id:225,dur30:32,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:9,kbIdx:0,kdE:!1,reactIdx:14},throw:{vid:275,bank:2,id:33,dur30:78,hitA30:10,hitB30:78,hitLevel:"throw",romDamage:60,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:470,bank:2,id:228,dur30:43,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:28,kbIdx:0,kdE:!0,reactIdx:18}},dural:{p1:{vid:1,bank:1,id:0,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:60,bank:1,id:59,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:61,bank:1,id:60,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:57,bank:1,id:56,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:12,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:471,bank:2,id:229,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:696,bank:2,id:454,dur30:43,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:20},dfP:{vid:243,bank:2,id:1,dur30:21,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:65,endsGrounded:!1,romReachM:1.5,limb:26,kbIdx:2,kdE:!0,reactIdx:0},dfK:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},dashP:{vid:273,bank:2,id:31,dur30:44,hitA30:12,hitB30:16,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.7,limb:23,kbIdx:0,kdE:!0,reactIdx:19},dashK:{vid:765,bank:2,id:523,dur30:35,hitA30:12,hitB30:14,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:246,bank:2,id:4,dur30:30,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:80,endsGrounded:!1,romReachM:1.5,limb:16,kbIdx:0,kdE:!0,reactIdx:16},sigKG:{vid:312,bank:2,id:70,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},pppkLow:{vid:10,bank:1,id:9,dur30:35,hitA30:11,hitB30:13,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:449,bank:2,id:207,dur30:70,hitA30:10,hitB30:70,hitLevel:"throw",romDamage:70,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:439,bank:2,id:197,dur30:65,hitA30:25,hitB30:26,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:7,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:837,bank:2,id:595,dur30:25,hitA30:9,hitB30:12,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1,limb:5,kbIdx:0,kdE:!0,reactIdx:18}}};function vs(s,t){var n;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e;return(n=b1[i])==null?void 0:n[t]}const yn={p1:{id:"p1",label:"Jab (P)",startup:7,active:4,recovery:11,damage:10,hitLevel:"high",knockback:.85,blockPush:.9,launchY:0,hitstun:20,blockstun:11,hitstop:2,activeLimb:"wristL",reachOffset:.12,hitRadius:.17,lungeSpeed:.65,chainWindowStart:4,nextChainP:"p2",nextChainK:"pk"},p2:{id:"p2",label:"Straight (P-P)",startup:7,active:5,recovery:13,damage:12,hitLevel:"high",knockback:1,blockPush:1.1,launchY:0,hitstun:22,blockstun:12,hitstop:2,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:2.8,chainWindowStart:4,nextChainP:"p3",nextChainK:"ppk"},p3:{id:"p3",label:"Palm Finisher (P-P-P)",startup:9,active:5,recovery:18,damage:17,hitLevel:"mid",knockback:2.6,blockPush:1.8,launchY:2.6,hitstun:22,blockstun:13,hitstop:6,activeLimb:"wristL",reachOffset:.15,hitRadius:.2,lungeSpeed:3.8,chainWindowStart:5,nextChainK:"pppk",sfxHeavy:!0},spP:{id:"spP",label:"スペシャルパンチ Special Punch (→→+P+K)",startup:10,active:4,recovery:18,damage:12,hitLevel:"high",knockback:1,blockPush:1,launchY:0,hitstun:20,blockstun:11,hitstop:2,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3,chainWindowStart:5,nextChainP:"spPP",nextChainK:"pk"},spPP:{id:"spPP",label:"連捶派生 P止め (→→+P+K, P)",startup:10,active:4,recovery:16,damage:12,hitLevel:"high",knockback:1,blockPush:1.1,launchY:0,hitstun:20,blockstun:11,hitstop:2,activeLimb:"wristL",reachOffset:.14,hitRadius:.18,lungeSpeed:2.6,chainWindowStart:5,nextChainP:"spPPP",nextChainK:"ppk"},spPPP:{id:"spPPP",label:"連捶派生 PP止め (→→+P+K, P, P)",startup:12,active:4,recovery:16,damage:12,hitLevel:"high",knockback:1.2,blockPush:1.2,launchY:0,hitstun:22,blockstun:12,hitstop:3,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:2.8,chainWindowStart:6,nextChainK:"spPPPK"},spPPPK:{id:"spPPPK",label:"連捶背旋腿 (→→+P+K, P, P, K)",startup:18,active:4,recovery:44,damage:30,hitLevel:"high",knockback:3.6,blockPush:2.2,launchY:3.6,hitstun:28,blockstun:15,hitstop:7,activeLimb:"ankleL",reachOffset:.17,hitRadius:.19,lungeSpeed:2.4,sfxHeavy:!0},dashKK:{id:"dashKK",label:"連環腿 Double Jumping Kick (→→+K, K)",startup:14,active:4,recovery:56,damage:30,hitLevel:"mid",knockback:3.8,blockPush:2.2,launchY:4,hitstun:28,blockstun:15,hitstop:7,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:3.2,sfxHeavy:!0},pppk:{id:"pppk",label:"4-Hit Combo Kick (P-P-P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleL",reachOffset:.18,hitRadius:.25,lungeSpeed:1.8,sfxHeavy:!0},pppkLow:{id:"pppkLow",label:"4-Hit Low Sweep (P-P-P-↓+K)",startup:11,active:6,recovery:22,damage:22,hitLevel:"low",knockback:2.1,blockPush:1.8,launchY:2.6,hitstun:28,blockstun:15,hitstop:7,activeLimb:"ankleR",reachOffset:.17,hitRadius:.18,lungeSpeed:2.2,isSweep:!0,sfxHeavy:!0},ppbp:{id:"ppbp",label:"Beat Backfist (P-P-←+P)",startup:9,active:5,recovery:16,damage:16,hitLevel:"high",knockback:1.5,blockPush:1.4,launchY:0,hitstun:24,blockstun:13,hitstop:4,activeLimb:"wristR",reachOffset:.13,hitRadius:.16,lungeSpeed:2.6,chainWindowStart:4,nextChainK:"ppbpK",sfxHeavy:!0},ppbpK:{id:"ppbpK",label:"Beat Spin Kick (P-P-←+P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"high",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},pk:{id:"pk",label:"Snap Kick (P-K)",startup:9,active:5,recovery:16,damage:17,hitLevel:"high",knockback:3.4,blockPush:2,launchY:0,hitstun:21,blockstun:13,hitstop:5,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:2.2,chainWindowStart:6,nextChainK:"kk",sfxHeavy:!0},ppk:{id:"ppk",label:"Roundhouse (P-P-K)",startup:10,active:5,recovery:19,damage:22,hitLevel:"high",knockback:3.4,blockPush:2.2,launchY:3.5,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.15,hitRadius:.18,lungeSpeed:2.5,sfxHeavy:!0},fp:{id:"fp",label:"Mid Elbow (→+P)",startup:10,active:5,recovery:16,damage:20,hitLevel:"mid",knockback:2.8,blockPush:1.9,launchY:2.4,hitstun:22,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.4,sfxHeavy:!0},bp:{id:"bp",label:"Signature Strike (←+P)",startup:11,active:5,recovery:18,damage:25,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.6,hitstun:26,blockstun:15,hitstop:8,activeLimb:"torso",reachOffset:.16,hitRadius:.2,lungeSpeed:3.8,sfxHeavy:!0},dashP:{id:"dashP",label:"Lunge Special (→→+P)",startup:10,active:6,recovery:18,damage:26,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.9,hitstun:26,blockstun:14,hitstop:8,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:4.2,sfxHeavy:!0},dfP:{id:"dfP",label:"Diagonal Strike (↘+P)",startup:10,active:5,recovery:16,damage:21,hitLevel:"mid",knockback:3.1,blockPush:2,launchY:3.4,hitstun:24,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.2,sfxHeavy:!0},dfK:{id:"dfK",label:"Diagonal Kick (↘+K)",startup:10,active:6,recovery:19,damage:20,hitLevel:"low",knockback:2.4,blockPush:1.8,launchY:2.8,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,isSweep:!0,sfxHeavy:!0},dashK:{id:"dashK",label:"Dash Special Kick (→→+K)",startup:11,active:6,recovery:21,damage:26,hitLevel:"mid",knockback:4.2,blockPush:2.4,launchY:4.4,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:4,sfxHeavy:!0},cp:{id:"cp",label:"Low Punch (↓+P)",startup:8,active:4,recovery:11,damage:9,hitLevel:"low",knockback:1.4,blockPush:1,launchY:0,hitstun:14,blockstun:9,hitstop:4,activeLimb:"wristL",reachOffset:.11,hitRadius:.15,lungeSpeed:.45},k:{id:"k",label:"High Side Kick (K)",startup:10,active:5,recovery:17,damage:19,hitLevel:"high",knockback:3.6,blockPush:2.1,launchY:0,hitstun:21,blockstun:13,hitstop:6,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:.9,chainWindowStart:5,nextChainK:"kk",sfxHeavy:!0},kk:{id:"kk",label:"Double Kick (K-K)",startup:10,active:5,recovery:19,damage:23,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:25,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,sfxHeavy:!0},fk:{id:"fk",label:"Launching Knee (→+K)",startup:11,active:5,recovery:19,damage:21,hitLevel:"mid",knockback:1.9,blockPush:1.8,launchY:6.6,hitstun:30,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.14,hitRadius:.18,lungeSpeed:3,sfxHeavy:!0},bk:{id:"bk",label:"Signature Kick (←+K)",startup:11,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:4.1,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},ck:{id:"ck",label:"Low Sweep (↓+K)",startup:11,active:5,recovery:21,damage:18,hitLevel:"low",knockback:1.9,blockPush:1.6,launchY:2.6,hitstun:28,blockstun:15,hitstop:6,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2,isSweep:!0,sfxHeavy:!0},sigPK:{id:"sigPK",label:"Special Strike (P+K)",startup:11,active:6,recovery:20,damage:28,hitLevel:"mid",knockback:4.4,blockPush:2.6,launchY:4.3,hitstun:30,blockstun:15,hitstop:9,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:3.4,sfxHeavy:!0},sigKG:{id:"sigKG",label:"Special Kick (K+G)",startup:12,active:6,recovery:21,damage:27,hitLevel:"high",knockback:4.5,blockPush:2.5,launchY:4.6,hitstun:30,blockstun:15,hitstop:9,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:3,sfxHeavy:!0},jp:{id:"jp",label:"Jump Punch",startup:6,active:12,recovery:10,damage:15,hitLevel:"mid",knockback:2.4,blockPush:1.6,launchY:0,hitstun:18,blockstun:12,hitstop:5,activeLimb:"wristR",reachOffset:.12,hitRadius:.17,lungeSpeed:0,isAir:!0},jk:{id:"jk",label:"Flying Kick",startup:20,active:6,recovery:44,damage:30,hitLevel:"mid",knockback:3.4,blockPush:2.8,launchY:3,hitstun:24,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:0,isAir:!0,sfxHeavy:!0},throw:{id:"throw",label:"Shoulder Throw (P+G)",startup:4,active:5,recovery:15,damage:34,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.14,hitRadius:.25,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwF:{id:"throwF",label:"Forward Command Throw (→+P+G)",startup:4,active:5,recovery:15,damage:40,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwB:{id:"throwB",label:"Back Command Throw (←+P+G)",startup:4,active:5,recovery:15,damage:42,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwBF:{id:"throwBF",label:"Special Command Throw (←→+P+G)",startup:4,active:6,recovery:16,damage:52,hitLevel:"throw",knockback:9,blockPush:0,launchY:5.8,hitstun:40,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.16,hitRadius:.27,lungeSpeed:.7,isThrow:!0,sfxHeavy:!0},pounce:{id:"pounce",label:"Pouncing Down Attack (↑+P)",startup:34,active:28,recovery:14,damage:24,hitLevel:"down",knockback:1.5,blockPush:0,launchY:0,hitstun:18,blockstun:0,hitstop:8,activeLimb:"wristR",reachOffset:.22,hitRadius:.65,lungeSpeed:0,hitsDowned:!0,isPounce:!0,sfxHeavy:!0},lowDown:{id:"lowDown",label:"Ground Down Strike (↓+P)",startup:8,active:6,recovery:14,damage:15,hitLevel:"down",knockback:1,blockPush:0,launchY:0,hitstun:14,blockstun:0,hitstop:6,activeLimb:"wristL",reachOffset:.28,hitRadius:.62,lungeSpeed:2,hitsDowned:!0,sfxHeavy:!0},lowKG:{id:"lowKG",label:"レッグスライサー Leg Slicer (↓+K+G)",startup:18,active:6,recovery:36,damage:26,hitLevel:"low",knockback:2.2,blockPush:1.8,launchY:2,hitstun:26,blockstun:16,hitstop:7,activeLimb:"ankleR",reachOffset:.22,hitRadius:.22,lungeSpeed:2.4,isSweep:!0,sfxHeavy:!0},somersault:{id:"somersault",label:"サマーソルトキック Somersault (↖+K)",startup:10,active:8,recovery:22,damage:26,hitLevel:"mid",knockback:3.4,blockPush:2.2,launchY:4.5,hitstun:30,blockstun:14,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.2,lungeSpeed:1.4,sfxHeavy:!0}},Rr={akira:{bp:"鉄山靠 Body Check (←→→+P+K)",bk:"昇腿 High Kick (K)",dfP:"猛虎硬爬山 Single Palm (↓長押し→+P)",dfK:"側腿 Side Kick (↘+K)",dashP:"裡門頂肘 Dashing Elbow (→→+P)",dashK:"連環腿 Single Jumping Kick (→→+K)",sigPK:"スペシャルパンチ Special Punch (→→+P+K)",sigKG:"独歩頂膝 Knee (→→+K+G→G離し)",pppk:"連捶背旋腿 (→→+P+K, P, P, K)",throwLabel:"引っ掛け Trip (←+P 相手ガード中)",pounce:"撃崩捶 Jumping Punch (↑+P 相手ダウン中)"},pai:{bp:"燕青裏掌 Ensei Back Palm (←+P)",bk:"高蹴腿 High Crescent Kick (←+K)",dfP:"燕青崩拳 Ensei Upper (↘+P)",dfK:"旋裁腿 Low Spin Sweep (↘+K)",dashP:"翻身掌 Hanshinsho (→→+P)",dashK:"旋風脚 Senpukyaku (→→+K)",sigPK:"燕青連脚 Ensei Spin Kick (P+K)",sigKG:"燕青脚 Ensei Rising Kick (K+G)",lowKG:"旋裁腿 Low Spin Sweep (↓+K+G)",pppk:"燕青拳四連撃 (P-P-P-K)",throwLabel:"背負い投げ (P+G)",pounce:"燕青追い討ち (↑+P)"},lau:{bp:"斜上掌 Shajousho (←+P)",bk:"虎燕旋風脚 Spin Kick (←+K)",dfP:"虎砲 Kohou Upper Palm (↘+P)",dfK:"地掃腿 Low Spin Sweep (↘+K)",dashP:"虎燕突き Koen Thrust (→→+P)",dashK:"虎燕飛び蹴り Koen Jump Kick (→→+K)",sigPK:"虎燕連脚 Koen Spin Kick (P+K)",sigKG:"虎燕脚 Koen Crescent (K+G)",lowKG:"地掃腿 Low Spin Sweep (↓+K+G)",pppk:"虎燕四連撃 (P-P-P-K)",throwLabel:"虎燕投げ (P+G)",pounce:"虎燕追い討ち (↑+P)"},wolf:{bp:"ショートラリアット Lariat (←+P)",bk:"ローリングソバット Sobat (←+K)",dfP:"ボディブロー / アッパー (↘+P)",dfK:"ローニー / ミドルキック (↘+K)",dashP:"ボディプレス Body Press (→→+P)",dashK:"ドロップキック Dropkick (→→+K)",sigPK:"トマホークチョップ Chop (P+K)",sigKG:"フライングニールキック (K+G)",pppk:"パワーコンビネーション (P-P-P-K)",throwLabel:"ボディスラム / スープレックス (P+G)",pounce:"エルボードロップ追い討ち (↑+P)"},jeffry:{bp:"ハンマーパンチ Hammer (←+P)",bk:"ヒールキック Heel Kick (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"トーキック Toe Kick (↘+K)",dashP:"ヘッドバット Headbutt (→→+P)",dashK:"ヒップアタック / 飛び蹴り (→→+K)",sigPK:"ダブルハンマー Double (P+K)",sigKG:"ケンカキック Power Kick (K+G)",pppk:"パンクラチオン連撃 (P-P-P-K)",throwLabel:"バックドロップ / スープレックス (P+G)",pounce:"ボディスタンプ追い討ち (↑+P)"},kage:{bp:"霞掌打 / 裏拳 Uraken (←+P)",bk:"弧月蹴り Kogetsu Kick (←+K)",dfP:"水月掌 Suigetsu Palm (↘+P)",dfK:"影すくい Low Spin Sweep (↘+K)",dashP:"影滑り・前転突進 Roll (→→+P)",dashK:"龍尾閃 Dragon Roll Kick (→→+K)",sigPK:"葉隠疾風連撃 Shippu (P+K)",sigKG:"踵落とし Heel Drop (K+G)",lowKG:"弧月蹴り Kogetsu Kick (↓+K+G)",pppk:"葉隠四連撃 (P-P-P-K)",throwLabel:"肩車 / 葉隠投げ (P+G)",pounce:"忍法追い討ち (↑+P)"},sarah:{bp:"スピンバックナックル Backfist (←+P)",bk:"スピンハイキック Spin High Kick (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"ジャックナイフキック Jackknife (↘+K)",dashP:"ライジングエルボー Elbow (→→+P)",dashK:"ダッシュニー / フライングキック (→→+K)",sigPK:"ハイステップキック Step High Kick (P+K)",sigKG:"スピンサイドキック Spin Side (K+G)",lowKG:"レッグスライサー Leg Slicer (↓+K+G)",pppk:"マーシャル四連撃 (P-P-P-K)",throwLabel:"ネックブリーカー (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},jacky:{bp:"スピンバックナックル (←+P)",bk:"スピンヒールキック Spin (←+K)",dfP:"ライトニングアッパー (↘+P)",dfK:"サイドキック Side Kick (↘+K)",dashP:"ビートバックナックル Backfist (→→+P)",dashK:"ハイスピンキック Spin (→→+K)",sigPK:"ライトニングキック (P+K)",sigKG:"スピンサイドキック (K+G)",lowKG:"レッグスライサー Leg Slicer (↓+K+G)",pppk:"截拳道四連撃 (P-P-P-K)",throwLabel:"ブレーンバスター (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},dural:{bp:"クローム斜上掌 Chrome Bash (←+P)",bk:"クローム連環腿 Spin Kick (←+K)",dfP:"クローム猛虎硬爬山 (↘+P)",dfK:"クローム影すくい Sweep (↘+K)",dashP:"クロームボディプレス (→→+P)",dashK:"クローム旋風脚 High Spin (→→+K)",sigPK:"クローム鉄山靠 Tetsuzanko (P+K)",sigKG:"クロームスピンキック (K+G)",pppk:"デュラル四連撃 (P-P-P-K)",throwLabel:"クロームスープレックス (P+G)",pounce:"クローム追い討ち (↑+P)"}},Or={akira:{throwB:{label:"鷂子穿林 Reverse Body Check (←↘+P+K ガード中)",cmd:"← ↘ + P+K (ガード中)"},throwBF:{label:"心意把 Push-Out (↙→+P ガード中)",cmd:"↙ → + P (ガード中)"}},pai:{throwF:{label:"旋風投げ Senpu Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"燕青返し Ensei Return (←+P+G)",cmd:"← + P+G"},throwBF:{label:"燕青大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},lau:{throwB:{label:"虎燕巴投げ Koen Tomoe (←+P+G)",cmd:"← + P+G"},throwBF:{label:"虎燕大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},wolf:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"ダブルアームスープレックス (←+P+G)",cmd:"← + P+G"},throwBF:{label:"ジャイアントスイング Giant Swing (←→+P+G / ←↙↓↘→+P)",cmd:"←→+P+G / ←↙↓↘→+P"}},jeffry:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"バックブリーカー Backbreaker (←+P+G)",cmd:"← + P+G"},throwBF:{label:"スプラッシュマウンテン Splash Mountain (←→+P+G)",cmd:"← → + P+G"}},kage:{throwF:{label:"巴投げ Tomoe Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"十尺投げ Tenfoot Toss (←+P+G)",cmd:"← + P+G"},throwBF:{label:"葉隠返し Hagakure Throw (←→+P+G)",cmd:"← → + P+G"}},sarah:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},jacky:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},dural:{throwF:{label:"クロームスプラッシュマウンテン (→+P+G)",cmd:"→ + P+G"},throwB:{label:"クローム巴投げ (←+P+G)",cmd:"← + P+G"},throwBF:{label:"クロームジャイアントスイング (←→+P+G)",cmd:"← → + P+G"}}};function Ai(s,t){var i;const e=s.replace(/-2p$/,"").startsWith("akira")?"akira":s.replace(/-2p$/,"");return!!((i=Or[e])!=null&&i[t])}function Ud(s,t){var a;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e;if(t==="throwF"||t==="throwB"||t==="throwBF"){const r=(a=Or[i])==null?void 0:a[t];if(r)return r.label}const n=Rr[i];if(n){if(i==="akira"){if(t==="p1")return"冲拳 Punch (P)";if(t==="p2")return"連拳 Double Punch (P, P)";if(t==="cp")return"掃冲拳 Low Punch (↓+P)";if(t==="fp")return"上歩頂肘 Elbow (→+P)";if(t==="k")return"昇腿 High Kick (K / Gキャンセル可)";if(t==="ck")return"ローキック Low Kick (↓+K)";if(t==="lowDown")return"槍下炮 Ground Punch (↘+P ダウン中)";if(t==="pk")return"連捶派生 K止め (→→+P+K, K)";if(t==="ppk")return"連捶派生 PK止め (→→+P+K, P, K)"}if(t==="bp")return n.bp;if(t==="bk")return n.bk;if(t==="dfP")return n.dfP;if(t==="dfK")return n.dfK;if(t==="dashP")return n.dashP;if(t==="dashK")return n.dashK;if(t==="sigPK")return n.sigPK;if(t==="sigKG")return n.sigKG;if(t==="lowKG"&&n.lowKG)return n.lowKG;if(t==="pppk")return n.pppk;if(t==="throw")return n.throwLabel;if(t==="pounce")return n.pounce}return yn[t].label}function Fn(s,t,e,i){const n=s.replace(/-2p$/,""),a=n.startsWith("akira")?"akira":n;if(t==="p1")return e==="p"?"p2":"pk";if(a==="akira"){if(t==="spP"||t==="sigPK")return e==="p"?"spPP":"pk";if(t==="spPP")return e==="p"?"spPPP":"ppk";if(t==="spPPP")return e==="k"?"spPPPK":null;if(t==="dashK")return e==="k"?"dashKK":null}if(t==="p2")return a==="akira"?null:e==="p"?a==="jacky"&&i.back?"ppbp":"p3":a==="wolf"||a==="jeffry"?null:a==="sarah"&&(i.back||i.up)?"somersault":"ppk";if(t==="p3"){if(e==="k"){if(a==="sarah"&&(i.up||i.back))return"somersault";if(a==="pai"||a==="lau"||a==="sarah"||a==="dural")return i.down?"pppkLow":"pppk";if(a==="kage")return"pppk"}return null}return t==="ppbp"?e==="k"&&a==="jacky"?"ppbpK":null:t==="k"?a==="sarah"?e==="p"?"kk":null:e==="k"&&a==="jacky"?"kk":null:t==="fp"&&e==="k"&&a==="sarah"?"pk":null}const _h={akira:"P-P (連拳) · →→+K, K (連環腿) · →→+P+K, P, P, K (連捶背旋腿・各P/K派生)",pai:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",lau:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",jacky:"P-P-P · P-P-K · P-P-←+P-K · P-K · K-K",sarah:"P-P-P-K · P-P-P-←+K (コンボサマー) · P-P-P-↓+K · P-P-K · P-K · K-P · →+P-K",kage:"P-P-P-K · P-P-K · P-K",wolf:"P-P-P (3連打) · P-K",jeffry:"P-P-P (3連打) · P-K",dural:"P-P-P-K · P-P-K · P-K"};function br(s){var i;const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return!!((i=Rr[e])!=null&&i.lowKG)}function Cr(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return e==="akira"||e==="pai"||e==="dural"}function sa(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return e==="sarah"||e==="pai"||e==="jacky"||e==="kage"||e==="dural"}function x1(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;if(e==="akira")return[["Move / Jump","A D W S (or ← → ↑ ↓) · Double-tap Dash"],["P / P, P","冲拳 / 連拳 Double Punch (上)"],["↓ + P","掃冲拳 Low Punch (下)"],["→ + P","上歩頂肘 Elbow (中)"],["→→ + P","裡門頂肘 Dashing Elbow (中・ガード中可)"],["↓(長押し)→+P","猛虎硬爬山 Single Palm (中・立ち途中/ガード中可)"],["K (発生前G)","昇腿 High Kick (上・Gキャンセル可)"],["↓ + K / ↘ + K","ローキック (下) / 側腿 Side Kick (中)"],["→→ + K (, K)","連環腿 Single / Double Jumping Kick (中・ガード中可)"],["← → → + P + K","鉄山靠 Body Check (中・ガード中可)"],["→→ + P + K","スペシャルパンチ (上) → K / P / P,K / P,P / P,P,K(連捶背旋腿)"],["→→ + K + G→G離","独歩頂膝 Knee (中・投げ間合い限定)"],["← + P (ガード中)","引っ掛け Trip (崩し・P+G通常投げなし)"],["↙ → + P (ガード中)","心意把 Push-Out (崩し)"],["← ↘ + P+K (ガード中)","鷂子穿林 Reverse Body Check (崩し)"],["↘ + P / ↑ + P","ダウン攻撃: 槍下炮 / 撃崩捶 (相手ダウン中)"]];const i=Rr[e]??Rr.akira,n=_h[e]??_h.akira,a=[["Move / Jump","A D W S (or ← → ↑ ↓) · Double-tap Dash"],["ROM Combos",n],["↘ + P",i.dfP],["↘ + K",i.dfK],["← + P",i.bp],["← + K",i.bk],["→→ + P",i.dashP],["→→ + K",i.dashK],["P + K (or I)",i.sigPK],["K + G (or O)",i.sigKG]];i.lowKG&&a.push(["↓ + K + G",i.lowKG]),sa(e)&&a.push(["↖ + K (後上+K)","サマーソルトキック Somersault Kick"]),a.push([Cr(e)?"↑+P / ↓+P":"↑ + P",`ダウン攻撃: ${i.pounce} (相手ダウン中)`],e==="akira"?["→ + P+G","倒身捜腿 (コマンド投げ・P+G単体投げなし)"]:["P + G (or U)",i.throwLabel]);const r=Or[e];if(r)for(const o of["throwF","throwB","throwBF"]){const l=r[o];l&&a.push([l.cmd,l.label])}return a}function Nd(s){return s.startup+s.active+s.recovery}const _1={akira:{p1:[12,5,6,6],p2:[15,5,6,0],spP:[16,5,6,6],spPP:[15,5,6,6],spPPP:[16,6,7,7],spPPPK:[33,9,10,0],pk:[23,7,8,0],ppk:[28,8,9,0],k:[25,8,9,0],fk:[25,8,9,0],fp:[20,6,7,0],cp:[14,5,6,0],ck:[25,8,9,0],bp:[30,6,7,0],bk:[25,8,9,0],dfP:[21,6,7,0],dfK:[28,8,9,0],dashP:[18,5,6,0],dashK:[43,6,7,7],dashKK:[37,7,8,0],sigPK:[16,5,6,6],sigKG:[35,8,9,0],lowDown:[25,9,10,0],pounce:[36,22,23,0]},pai:{p1:[15,3,6,6],p2:[18,3,6,7],p3:[15,4,7,7],pk:[30,7,11,0],ppk:[28,7,11,0],pppk:[37,8,14,0],pppkLow:[38,8,12,0],bp:[20,4,9,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[34,9,14,0],dashP:[40,14,23,0],dashK:[35,9,14,0],sigPK:[33,8,13,0],sigKG:[30,6,11,0],k:[24,7,10,0],fk:[24,7,10,0],lowDown:[25,9,13,0],pounce:[41,19,21,0],somersault:[30,4,12,0]},lau:{p1:[16,4,6,6],p2:[19,3,7,7],p3:[20,5,8,8],pk:[30,7,11,0],ppk:[30,7,11,0],pppk:[38,9,15,0],pppkLow:[38,8,12,0],bp:[25,6,11,0],bk:[36,10,15,0],dfP:[25,5,10,0],dfK:[36,10,15,0],dashP:[24,5,11,0],dashK:[25,9,15,0],sigPK:[40,14,23,0],sigKG:[30,6,11,0],k:[25,7,11,0],fk:[25,7,11,0],pounce:[35,19,25,0]},jacky:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,3,7,0],ppbp:[20,5,8,8],ppbpK:[30,7,11,0],pk:[28,7,10,0],ppk:[28,7,11,0],bp:[24,6,11,0],bk:[25,8,13,0],dfP:[24,5,11,0],dfK:[30,7,11,0],dashP:[20,5,10,0],dashK:[36,10,15,0],sigPK:[28,6,11,0],sigKG:[27,8,13,0],k:[24,7,10,9],fk:[35,8,11,0],kk:[32,9,14,0],pounce:[43,19,20,0],somersault:[30,4,12,0]},sarah:{p1:[11,3,5,5],p2:[15,4,6,6],p3:[16,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[40,5,12,0],pppkLow:[38,11,18,0],bp:[24,6,11,0],bk:[28,6,9,0],dfP:[24,6,10,0],dfK:[25,6,10,0],lowKG:[30,9,12,0],dashP:[20,6,9,0],dashK:[34,7,11,0],sigPK:[24,7,10,0],sigKG:[27,10,13,0],k:[24,6,9,8],fp:[20,6,8,7],fk:[35,8,11,0],kk:[21,2,11,0],pounce:[43,19,20,0],somersault:[30,4,12,0]},kage:{p1:[11,3,5,5],p2:[14,3,6,6],p3:[15,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],bp:[40,12,20,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[39,11,17,0],dashP:[23,4,11,0],dashK:[60,10,18,0],sigPK:[58,9,18,0],sigKG:[40,5,13,0],k:[24,6,10,0],fk:[24,6,10,0],pounce:[45,25,26,0],somersault:[30,6,13,0]},wolf:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[35,6,14,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[44,12,22,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[29,7,12,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[37,18,19,0]},jeffry:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[25,6,11,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[23,4,11,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[27,8,13,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[56,15,16,0]},dural:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,4,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],pppkLow:[35,9,14,0],bp:[25,6,11,0],bk:[43,5,13,0],dfP:[21,5,10,0],dfK:[39,11,17,0],dashP:[44,12,22,0],dashK:[35,9,14,0],sigPK:[30,8,16,0],sigKG:[27,8,13,0],k:[25,7,11,0],fk:[35,8,11,0],lowDown:[25,9,13,0],pounce:[65,25,26,0],somersault:[30,4,12,0]}};function bn(s,t){var o;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e,n=vs(i,t),a=(o=_1[i])==null?void 0:o[t];if(n&&n.dur30>0){const l=n.dur30,c=n.hitA30,h=Math.max(n.hitA30,n.hitB30),d=a?a[3]:0,u=Math.max(2,(c-1)*2),m=Math.max(u+4,h*2+1),v=Math.max(m+6,l*2),p=d>0?Math.max(u+2,d*2):m;return{startup60:u,activeEnd60:m,total60:v,chain60:p}}if(a){const[l,c,h,d]=a,u=Math.max(2,(c-1)*2),m=Math.max(u+4,h*2+1),v=Math.max(m+6,l*2),p=d>0?Math.max(u+2,d*2):m;return{startup60:u,activeEnd60:m,total60:v,chain60:p}}const r=yn[t];return{startup60:r.startup,activeEnd60:r.startup+r.active,total60:Nd(r),chain60:r.startup+r.active}}const ze=new Float32Array(ei),yh={akira:{idle:{bank:2,id:138},walkFwd:{bank:2,id:546},walkBack:{bank:1,id:32},p1:{bank:2,id:166},p1Far:{bank:2,id:167},p2:{bank:2,id:169},p3:{bank:2,id:168},spP:{bank:1,id:131},spPP:{bank:1,id:59},spPPP:{bank:1,id:60},spPPPK:{bank:1,id:101},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:2,id:206},ppk:{bank:1,id:103},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:4},bk:{bank:1,id:5},dfP:{bank:2,id:1},dfK:{bank:1,id:86},dashP:{bank:1,id:240},dashK:{bank:2,id:454},dashKK:{bank:2,id:455},sigPK:{bank:1,id:131},sigKG:{bank:2,id:37},pppk:{bank:1,id:101},kk:{bank:1,id:3},throwAtk:{bank:2,id:572},throwDef:{bank:2,id:573},throwMeta:{total30:32,slam30:19,atkEnd:[.21,-.02],defEnd:[-.25,.85],defEndKdYawOffset:-1.222,atkEndsGrounded:!1,damage:50},cmdThrows:{throwB:{atk:{bank:2,id:243},def:{bank:2,id:244},meta:{total30:47,slam30:13,impactIsStrike:!0,defEndsStanding:!0,atkEnd:[.1,.33],defEnd:[-1.48,1.62],defEndKdYawOffset:-2.279,atkEndsGrounded:!1,damage:30}},throwBF:{atk:{bank:2,id:178},def:{bank:2,id:179},meta:{total30:55,slam30:38,atkEnd:[0,.21],defEnd:[0,-2.54],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:50}}},pounce:{bank:2,id:196},lowDown:{bank:2,id:503},victoryA:{bank:1,id:90},victoryB:{bank:2,id:56}},pai:{idle:{bank:2,id:128},walkFwd:{bank:2,id:473},walkBack:{bank:1,id:32},p1:{bank:2,id:329},p1Far:{bank:2,id:330},p2:{bank:2,id:332},p3:{bank:2,id:336},pk:{bank:2,id:64},k:{bank:2,id:375},fk:{bank:2,id:378},fp:{bank:2,id:331},ppk:{bank:2,id:132},cp:{bank:2,id:355},ck:{bank:2,id:374},bp:{bank:2,id:331},bk:{bank:1,id:198},dfP:{bank:2,id:317},dfK:{bank:2,id:524},lowKG:{bank:2,id:524},dashP:{bank:2,id:601},dashK:{bank:2,id:523},sigPK:{bank:1,id:8},sigKG:{bank:1,id:193},somersault:{bank:2,id:538},pppk:{bank:2,id:525},pppkLow:{bank:2,id:131},kk:{bank:2,id:376},throwAtk:{bank:2,id:6},throwDef:{bank:2,id:7},throwMeta:{total30:60,slam30:37,atkEnd:[.1,0],defEnd:[-1,.2],defEndKdYawOffset:-.782,atkEndsGrounded:!1,damage:50},cmdThrows:{throwF:{atk:{bank:2,id:42},def:{bank:2,id:43},meta:{total30:47,slam30:34,atkEnd:[-.34,.07],defEnd:[0,1.5],defEndKdYawOffset:-.007,atkEndsGrounded:!0,damage:60}},throwB:{atk:{bank:2,id:570},def:{bank:2,id:571},meta:{total30:39,slam30:20,atkEnd:[-.45,1.21],defEnd:[-.75,1.74],defEndKdYawOffset:-1.939,atkEndsGrounded:!1,damage:50}},throwBF:{atk:{bank:2,id:496},def:{bank:2,id:497},meta:{total30:60,slam30:21,atkEnd:[-.38,4.45],defEnd:[-.38,2.53],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:60}}},pounce:{bank:2,id:246},lowDown:{bank:2,id:595},victoryA:{bank:2,id:60},victoryB:{bank:2,id:109}},lau:{idle:{bank:1,id:217},walkFwd:{bank:2,id:471},walkBack:{bank:1,id:32},p1:{bank:2,id:61},p1Far:{bank:2,id:62},p2:{bank:2,id:80},p3:{bank:2,id:81},pk:{bank:2,id:64},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:2,id:205},ppk:{bank:2,id:391},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:582},dfP:{bank:2,id:230},dfK:{bank:2,id:180},lowKG:{bank:2,id:180},dashP:{bank:2,id:601},dashK:{bank:2,id:587},sigPK:{bank:1,id:8},sigKG:{bank:1,id:193},pppk:{bank:2,id:98},pppkLow:{bank:2,id:131},kk:{bank:1,id:86},throwAtk:{bank:2,id:247},throwDef:{bank:2,id:248},throwMeta:{total30:64,slam30:45,atkEnd:[-.08,.86],defEnd:[-.16,-.41],defEndKdYawOffset:2.586,atkEndsGrounded:!1,damage:40},cmdThrows:{throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:60}},throwBF:{atk:{bank:2,id:19},def:{bank:2,id:20},meta:{total30:83,slam30:50,atkEnd:[1.2,.7],defEnd:[0,.1],defEndKdYawOffset:2.606,atkEndsGrounded:!1,damage:80}}},pounce:{bank:2,id:139},victoryA:{bank:2,id:59},victoryB:{bank:2,id:58}},wolf:{idle:{bank:1,id:211},walkFwd:{bank:2,id:469},walkBack:{bank:1,id:32},p1:{bank:2,id:340},p1Far:{bank:2,id:341},p2:{bank:2,id:343},p3:{bank:2,id:164},pk:{bank:1,id:99},k:{bank:2,id:385},fk:{bank:1,id:57},fp:{bank:2,id:341},ppk:{bank:1,id:103},cp:{bank:2,id:357},ck:{bank:2,id:384},bp:{bank:2,id:446},bk:{bank:2,id:519},dfP:{bank:2,id:164},dfK:{bank:2,id:517},dashP:{bank:2,id:31},dashK:{bank:2,id:144},sigPK:{bank:2,id:342},sigKG:{bank:2,id:386},pppk:{bank:1,id:57},kk:{bank:2,id:388},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:70},cmdThrows:{throwF:{atk:{bank:2,id:145},def:{bank:2,id:146},meta:{total30:90,slam30:57,atkEnd:[0,.26],defEnd:[-.11,1.6],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:50},def:{bank:2,id:51},meta:{total30:92,slam30:58,atkEnd:[0,1.35],defEnd:[0,-.08],defEndKdYawOffset:-3.129,atkEndsGrounded:!1,damage:60}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:227},victoryA:{bank:2,id:54},victoryB:{bank:2,id:53}},jeffry:{idle:{bank:1,id:227},walkFwd:{bank:2,id:489},walkBack:{bank:1,id:229},p1:{bank:2,id:347},p1Far:{bank:2,id:348},p2:{bank:2,id:350},p3:{bank:2,id:418},pk:{bank:1,id:99},k:{bank:2,id:380},fk:{bank:1,id:57},fp:{bank:2,id:348},ppk:{bank:1,id:103},cp:{bank:2,id:358},ck:{bank:2,id:379},bp:{bank:2,id:161},bk:{bank:2,id:519},dfP:{bank:2,id:160},dfK:{bank:2,id:517},dashP:{bank:2,id:433},dashK:{bank:2,id:144},sigPK:{bank:2,id:349},sigKG:{bank:2,id:541},pppk:{bank:1,id:57},kk:{bank:2,id:383},throwAtk:{bank:2,id:48},throwDef:{bank:2,id:49},throwMeta:{total30:89,slam30:58,atkEnd:[0,1.19],defEnd:[0,0],defEndKdYawOffset:1.585,atkEndsGrounded:!0,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:526},def:{bank:2,id:527},meta:{total30:127,slam30:114,atkEnd:[0,.71],defEnd:[2.96,.87],defEndKdYawOffset:-1.562,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:46},def:{bank:2,id:47},meta:{total30:80,slam30:36,atkEnd:[-.72,1.29],defEnd:[.11,.11],defEndKdYawOffset:2.639,atkEndsGrounded:!1,damage:50}},throwBF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:504},victoryA:{bank:2,id:105},victoryB:{bank:2,id:55}},kage:{idle:{bank:1,id:232},walkFwd:{bank:2,id:491},walkBack:{bank:1,id:32},p1:{bank:2,id:318},p1Far:{bank:2,id:319},p2:{bank:2,id:321},p3:{bank:2,id:325},pk:{bank:1,id:99},k:{bank:2,id:365},fk:{bank:2,id:368},fp:{bank:2,id:203},ppk:{bank:1,id:103},cp:{bank:2,id:356},ck:{bank:2,id:364},bp:{bank:2,id:320},bk:{bank:2,id:580},dfP:{bank:2,id:317},dfK:{bank:2,id:276},lowKG:{bank:2,id:580},dashP:{bank:2,id:393},dashK:{bank:2,id:270},sigPK:{bank:2,id:506},sigKG:{bank:2,id:258},somersault:{bank:2,id:528},pppk:{bank:1,id:101},kk:{bank:2,id:276},throwAtk:{bank:1,id:36},throwDef:{bank:1,id:37},throwMeta:{total30:40,slam30:29,atkEnd:[-.11,.96],defEnd:[.55,.49],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:186},def:{bank:2,id:187},meta:{total30:50,slam30:28,atkEnd:[.01,1.23],defEnd:[-.12,2.42],defEndKdYawOffset:-1.016,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:78},def:{bank:2,id:79},meta:{total30:70,slam30:59,atkEnd:[0,1.51],defEnd:[0,-.58],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:40}},throwBF:{atk:{bank:2,id:92},def:{bank:2,id:93},meta:{total30:46,slam30:29,atkEnd:[0,.76],defEnd:[.2,1.83],defEndKdYawOffset:-.776,atkEndsGrounded:!1,damage:50}}},pounce:{bank:2,id:508},victoryA:{bank:2,id:112},victoryB:{bank:2,id:110}},sarah:{idle:{bank:1,id:212},walkFwd:{bank:2,id:485},walkBack:{bank:1,id:214},p1:{bank:2,id:307},p1Far:{bank:2,id:308},p2:{bank:2,id:261},p3:{bank:2,id:262},pk:{bank:1,id:95},k:{bank:2,id:370},fk:{bank:2,id:215},fp:{bank:1,id:56},ppk:{bank:1,id:103},cp:{bank:2,id:354},ck:{bank:2,id:369},bp:{bank:2,id:226},bk:{bank:2,id:39},dfP:{bank:2,id:317},dfK:{bank:2,id:625},lowKG:{bank:2,id:272},dashP:{bank:2,id:309},dashK:{bank:2,id:463},sigPK:{bank:2,id:373},sigKG:{bank:2,id:529},somersault:{bank:2,id:538},pppk:{bank:2,id:266},pppkLow:{bank:2,id:630},kk:{bank:2,id:632},throwAtk:{bank:1,id:237},throwDef:{bank:1,id:238},throwMeta:{total30:57,slam30:26,atkEnd:[-.1,.9],defEnd:[.75,.39],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:50},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:50}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:108},victoryB:{bank:2,id:107}},jacky:{idle:{bank:1,id:212},walkFwd:{bank:2,id:453},walkBack:{bank:1,id:214},p1:{bank:2,id:147},p1Far:{bank:2,id:148},p2:{bank:2,id:150},p3:{bank:2,id:154},pk:{bank:2,id:274},k:{bank:2,id:416},fk:{bank:2,id:213},fp:{bank:2,id:199},ppk:{bank:1,id:103},ppbp:{bank:2,id:199},ppbpK:{bank:2,id:64},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:226},bk:{bank:2,id:628},dfP:{bank:2,id:317},dfK:{bank:2,id:272},lowKG:{bank:2,id:272},dashP:{bank:2,id:199},dashK:{bank:2,id:177},sigPK:{bank:2,id:411},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:2,id:64},kk:{bank:2,id:225},throwAtk:{bank:2,id:33},throwDef:{bank:2,id:34},throwMeta:{total30:80,slam30:61,atkEnd:[-.45,.92],defEnd:[-.63,2],defEndKdYawOffset:.207,atkEndsGrounded:!0,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:50}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:57},victoryB:{bank:2,id:111}},dural:{idle:{bank:1,id:18},walkFwd:{bank:1,id:30},walkBack:{bank:1,id:32},p1:{bank:1,id:0},p1Far:{bank:1,id:132},p2:{bank:1,id:59},p3:{bank:1,id:60},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:57},fp:{bank:1,id:56},ppk:{bank:1,id:103},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:454},dfP:{bank:2,id:1},dfK:{bank:2,id:276},dashP:{bank:2,id:31},dashK:{bank:2,id:523},sigPK:{bank:2,id:4},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:1,id:101},pppkLow:{bank:1,id:9},kk:{bank:1,id:3},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:70},cmdThrows:{throwF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:100}},throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:60}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:197},lowDown:{bank:2,id:595},victoryA:{bank:1,id:90},victoryB:{bank:1,id:90}}};function zt(s,t){return t.bank===2?s.bank2.get(t.id)??s.bank1.get($t.p3):s.bank1.get(t.id)}function wl(s){if(!s)return"akira";const t=s.replace(/-2p$/,"");return t.startsWith("akira")?"akira":t}function Wl(s){const t=wl(s);return yh[t]??yh.akira}function kl(s,t="throw"){var i;const e=Wl(s);return t!=="throw"&&((i=e.cmdThrows)!=null&&i[t])?e.cmdThrows[t]:{atk:e.throwAtk,def:e.throwDef,meta:e.throwMeta}}function Sl(s,t,e,i=!1){const n=Wl(t);if(e==="p1")return zt(s,i?n.p1Far:n.p1);if(e==="p2")return zt(s,n.p2);if(e==="p3")return zt(s,n.p3);if(e==="spP")return zt(s,n.spP??n.sigPK);if(e==="spPP")return zt(s,n.spPP??n.p2);if(e==="spPPP")return zt(s,n.spPPP??n.p3);if(e==="spPPPK")return zt(s,n.spPPPK??n.pppk);if(e==="k")return zt(s,n.k);if(e==="pk")return zt(s,n.pk);if(e==="fk")return zt(s,n.fk);if(e==="fp")return zt(s,n.fp);if(e==="ppk")return zt(s,n.ppk);if(e==="cp")return zt(s,n.cp);if(e==="ck")return zt(s,n.ck);if(e==="bp")return zt(s,n.bp);if(e==="bk")return zt(s,n.bk);if(e==="dfP")return zt(s,n.dfP);if(e==="dfK")return zt(s,n.dfK);if(e==="dashP")return zt(s,n.dashP);if(e==="dashK")return zt(s,n.dashK);if(e==="dashKK")return zt(s,n.dashKK??n.dashK);if(e==="sigPK")return zt(s,n.sigPK);if(e==="sigKG")return zt(s,n.sigKG);if(e==="lowKG")return zt(s,n.lowKG??n.ck);if(e==="somersault")return zt(s,n.somersault??n.sigKG);if(e==="pppk")return zt(s,n.pppk);if(e==="pppkLow")return zt(s,n.pppkLow??n.pppk);if(e==="ppbp")return zt(s,n.ppbp??n.p3);if(e==="ppbpK")return zt(s,n.ppbpK??n.ppk);if(e==="kk")return zt(s,n.kk);if(e==="lowDown")return zt(s,n.lowDown??n.cp)}function y1(s,t){const e=t.bank1,i=Wl(s.fighterId);if(s.directRomMotion){const n=s.directRomMotion,a=zt(t,{bank:n.bank,id:n.id});if(a)return{clip:a,frameFloat:n.loop?n.frameFloat:Math.min(a.frameCount-1,Math.max(0,n.frameFloat)),loop:!!n.loop,useRomY:n.useRomY!==!1}}switch(s.state){case"idle":case"char_select":return{clip:zt(t,i.idle)??e.get($t.idle),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"walk_fwd":return{clip:zt(t,i.walkFwd)??e.get($t.walkFwd),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"walk_back":return{clip:zt(t,i.walkBack)??e.get($t.walkBack),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"dash_fwd":{const n=s.stateFrame*.5;if(n<13){const o=t.bank2.get(558)??e.get($t.dashFwd);return{clip:o,frameFloat:o?Math.min(o.frameCount-1,n):0,loop:!1,useRomY:!0}}const a=(n-13)%12;return{clip:a<6?t.bank2.get(559)??t.bank2.get(561)??e.get($t.dashFwd):t.bank2.get(561)??t.bank2.get(559)??e.get($t.dashFwd),frameFloat:a<6?a:a-6,loop:!1,useRomY:!0}}case"backstep":{const n=e.get($t.backstep);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"crouch":return{clip:e.get($t.crouch),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"guard_high":{if(s.guardBlockFrames&&s.guardBlockFrames>0&&s.guardBlockClipId){const n=e.get(s.guardBlockClipId)??e.get($t.guardHigh),a=Math.max(1,s.guardBlockTotal??20),r=Math.max(0,a-s.guardBlockFrames);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,r*.5):0,loop:!1,useRomY:!0}}return{clip:e.get($t.guardHigh),frameFloat:0,loop:!1,useRomY:!0}}case"guard_low":{if(s.guardBlockFrames&&s.guardBlockFrames>0&&s.guardBlockClipId){const n=e.get(s.guardBlockClipId)??e.get($t.guardLow),a=Math.max(1,s.guardBlockTotal??20),r=Math.max(0,a-s.guardBlockFrames);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,r*.5):0,loop:!1,useRomY:!0}}return{clip:e.get($t.guardLow),frameFloat:0,loop:!1,useRomY:!0}}case"jump":{const n=e.get($t.jump),a=Math.max(.12,Math.min(.88,.5-s.vy/17.5));return{clip:n,frameFloat:n?a*(n.frameCount-1):0,loop:!1,useRomY:!1}}case"attack":{const n=s.moveId??"p1",a=yn[n];let r;if(n==="throw"||n==="throwF"||n==="throwB"||n==="throwBF")r=zt(t,i.p1)??e.get($t.p1);else if(n==="pounce"){const c=(s.fighterId??"").replace(/-2p$/,"");s.pounceIsHigh&&c==="jeffry"?r=t.bank2.get(85)??zt(t,i.pounce)??e.get(15):s.pounceIsHigh&&c==="kage"?r=t.bank2.get(197)??zt(t,i.pounce)??e.get(15):r=zt(t,i.pounce)??e.get(15)}else if(n==="jp"){const c=wl(s.fighterId);c==="lau"||c==="pai"?r=t.bank2.get(449)??e.get(123):c==="jacky"||c==="sarah"?r=t.bank2.get(278)??e.get(123):c==="kage"?r=t.bank2.get(268)??e.get(123):r=e.get(123)??e.get($t.jp)}else if(n==="jk"){const c=wl(s.fighterId);s.jumpAttackKind==="short"?c==="lau"?r=t.bank2.get(587):c==="pai"||c==="sarah"||c==="kage"?r=t.bank2.get(516):c==="wolf"||c==="jeffry"?r=t.bank2.get(517):r=e.get(51):s.jumpAttackKind==="shortBack"?c==="sarah"?r=t.bank2.get(612):c==="jacky"?r=t.bank2.get(614):c==="kage"?r=t.bank2.get(617):r=e.get(51):s.jumpAttackKind==="highFwd"?c==="akira"||c==="lau"||c==="jacky"||c==="kage"?r=t.bank2.get(599):c==="wolf"||c==="jeffry"?r=t.bank2.get(144):c==="sarah"?r=t.bank2.get(254):c==="pai"?r=t.bank2.get(125):r=e.get(12):s.jumpAttackKind==="highBack"?r=c==="wolf"||c==="jeffry"?t.bank2.get(521):e.get(15):s.jumpAttackKind==="highMid"?r=e.get(13):s.jumpAttackKind==="highLow"?r=e.get(14):c==="kage"?r=t.bank2.get(481):c==="wolf"||c==="jeffry"?r=t.bank2.get(520):r=e.get(12),r=r??e.get(12)??e.get($t.jk)}else r=Sl(t,s.fighterId,n,!!s.p1IsFar);r=r??zt(t,i.p1)??e.get($t.p1);const o=n==="jk"&&s.jumpAttackKind==="highBack"&&s.y<=.05;let l=r?Math.min(r.frameCount-1,s.moveFrame*.5):0;if(r&&n==="pounce"&&s.pounceIsHigh){const c=s.pounceHold66F??18,h=s.pounceImpact670??19;if(s.pounceLandedAtFrame&&s.pounceLandedAtFrame>0){const d=Math.max(0,(s.moveFrame-s.pounceLandedAtFrame)*.5);l=Math.min(r.frameCount-1,h+d)}else{const d=s.pounceHitFrame60??h*2,u=Math.max(0,(d-s.moveFrame)*.5),m=Math.min(h-.5,Math.max(c,h-u));l=Math.min(r.frameCount-1,Math.min(s.moveFrame*.5,m))}}return{clip:r,frameFloat:l,loop:!1,useRomY:!a.isAir||o}}case"throw_exec":{const n=s.stateFrame*.5,a=kl(s.fighterId,s.activeThrowSlot??"throw"),r=a.meta.followUpClip;if(r&&n>=r.start30){const l=zt(t,r.ref),c=Math.min(((l==null?void 0:l.frameCount)??r.dur30)-1,Math.max(0,n-r.start30));return{clip:l,frameFloat:c,loop:!1,useRomY:!0,addRootXZ:r.addOffsetXZ}}return{clip:zt(t,a.atk),frameFloat:n,loop:!1,useRomY:!0}}case"thrown":{const n=kl(s.throwAttackerId,s.activeThrowSlot??"throw");return{clip:zt(t,n.def)??e.get($t.knockdown),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}case"hitstun":return{clip:e.get(s.hitstunLow?$t.hitLow:$t.hitHigh),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0};case"juggle":{const n=e.get($t.juggle),a=Math.min(19,4+s.stateFrame*.55);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,a):0,loop:!1,useRomY:!0}}case"knockdown":case"ko":{if(s.downHitReactFrames&&s.downHitReactFrames>0){const a=26-s.downHitReactFrames;if(a<6){const o=e.get(26)??e.get($t.knockdown);return{clip:o,frameFloat:o?Math.min(o.frameCount-1,27+a*.35):0,loop:!1,useRomY:!0}}const r=e.get(116)??e.get($t.knockdown);return{clip:r,frameFloat:r?Math.min(r.frameCount-1,(a-6)*.25):0,loop:!1,useRomY:!0}}if(s.postThrowDown)return{clip:e.get(116)??e.get($t.knockdown),frameFloat:0,loop:!1,useRomY:!0};const n=e.get(26)??e.get($t.knockdown);return s.airLandBounce?{clip:n,frameFloat:n?Math.min(n.frameCount-1,19+s.stateFrame*.5):0,loop:!1,useRomY:!0}:{clip:n,frameFloat:n?Math.min(n.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"getup":{const n=s.getupKind??"normal",a=n==="midKick"?119:n==="lowKick"?115:n==="rollFwd"?136:n==="rollBack"?128:n==="rollLeft"?93:n==="rollRight"?92:$t.getup,r=e.get(a)??e.get($t.getup),o=n==="midKick"||n==="lowKick"?72:n==="rollFwd"?80:n==="rollLeft"||n==="rollRight"?70:60,l=Math.min(1,s.stateFrame/o);return{clip:r,frameFloat:r?l*(r.frameCount-1):0,loop:!1,useRomY:!0}}case"ringout":{if(s.ringoutKind==="fwd"){const a=t.bank2.get(590)??e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="back"){const a=e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="downFwd"){const a=e.get(83)??e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="downBack"){const a=e.get(73)??e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.y<=-.46||s.airLandBounce||s.postThrowDown)return{clip:e.get(116)??e.get($t.knockdown),frameFloat:0,loop:!1,useRomY:!0};const n=e.get(26)??e.get($t.juggle);return{clip:n,frameFloat:n?Math.min(18,10+s.stateFrame*.45):0,loop:!1,useRomY:!0}}case"victory":{const n=s.victoryVariant===1?i.victoryB:i.victoryA;return{clip:zt(t,n)??e.get(90),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}}}function M1(s,t,e){const[i]=s.def.stanceHandOpen??[.6,.6],n=.5+.5*Math.sin(e*3.2);switch(t.state){case"idle":case"char_select":case"walk_fwd":case"walk_back":{const a=Math.max(.05,Math.min(1,i+(n-.5)*.3));return[a,a,.24]}case"dash_fwd":case"backstep":return[.75,.75,.32];case"crouch":return[.35,.35,.25];case"guard_high":case"guard_low":return[.15,.15,.4];case"jump":return[.9,.9,.3];case"attack":{const a=t.moveId??"p1",r=yn[a],o=Math.max(1,Nd(r)),l=Math.min(1,t.moveFrame/o),c=l>=.12&&l<=.72;return a==="p3"||a==="fp"||a==="bp"||a==="sigPK"?c?[1,1,.55]:[.15,.15,.35]:a==="p1"||a==="p2"||a==="cp"||a==="jp"||a==="dashP"||a==="pounce"||a==="lowDown"?c?[0,0,.55]:[i,i,.3]:a==="throw"||a==="throwF"||a==="throwB"||a==="throwBF"?l<.65?[1,1,.7]:[.85,.85,.4]:[.95,.95,.4]}case"throw_exec":return[.05,.05,.55];case"thrown":case"hitstun":case"juggle":case"knockdown":case"ringout":case"ko":return[1,1,.5];case"getup":return[.85,.85,.3];case"victory":return[.05,.05,.25]}}function Mh(s,t,e,i,n,a=1/60){var M;if(!n||n.bank1.size===0)return;const r=y1(t,n),o=r.clip??n.bank1.get($t.idle);if(!o)return;Dd(o,r.frameFloat,r.loop,ze),t.state==="char_select"&&(t.fighterId==="jeffry"||t.fighterId==="jeffry-2p")&&(ze[14]+=.58,ze[15]+=.28,ze[21]-=.3),r.addRootXZ&&(ze[0]+=r.addRootXZ[0],ze[2]+=r.addRootXZ[1]);const l=t.state==="getup"&&(t.getupKind==="rollFwd"||t.getupKind==="rollBack"||t.getupKind==="rollLeft"||t.getupKind==="rollRight");if(l&&o){const x=o.frameCount;ze[0]-=o.channels[0],ze[2]-=o.channels[2*x]}if(t.state==="juggle"){const x=Math.min(1,t.stateFrame/16);let E=.86*(1-x)+.1*x;if(t.vy<=0&&t.y<.55){const T=Math.max(0,Math.min(1,t.y/.55));E=Math.min(E,.1+T*.24)}ze[1]=E}t.state==="attack"&&t.moveId==="pounce"&&(ze[0]=0,ze[1]=t.y>.05?Math.max(.08,Math.min(1,ze[1])):Math.max(.08,ze[1]),ze[2]=0);const c=t.state==="throw_exec"||t.state==="thrown"||!!((M=t.directRomMotion)!=null&&M.useRomXZ),h=t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"),d=(t.state==="knockdown"||t.state==="ko")&&(!!t.postThrowDown||!!t.airLandBounce)&&t.stateFrame<=2,u=t.state==="attack"&&(t.moveId==="pppkLow"||t.moveId==="dfK"||t.moveId==="pppk"),m=t.state==="knockdown"||t.state==="ko",v=c?t.stateFrame<=1?1:r.addRootXZ?.62:.88:d||u||r.allowNegativeRootY||l&&t.stateFrame<=1?1:m?t.stateFrame<=1?.72:1:t.state==="juggle"?.85:t.state==="attack"?t.moveFrame<=1?.82:.95:t.state==="hitstun"?.65:.36,p=!c&&!h&&!r.allowNegativeRootY&&r.useRomY&&t.state!=="knockdown"&&t.state!=="ko"&&t.state!=="juggle"&&ze[1]>=.35&&(t.state!=="victory"||ze[1]<1.15);Bd(s,ze,e,i,{applyRootXZ:c||h,applyRootY:r.useRomY,allowNegativeRootY:!!r.allowNegativeRootY,blendAlpha:v,groundFeet:p});const[g,f,y]=M1(s,t,e);On(s,g,f,y),Qv(s,t.state,t.stateFrame,t.victoryVariant??0,a>0?a:1/60),a>0&&vr(s,a,p&&Math.abs(s.rootPose.position.y)>0)}new B;const Zi=1048576,w1=8126464,k1=9437184;function S1(s){const t=Math.round((s&31)/31*255),e=Math.round((s>>5&31)/31*255),i=Math.round((s>>10&31)/31*255);return[t,e,i]}function wh(s,t,e){let i=0,n=0,a=0,r=0;const o=e*t*4;for(let d=0;d<t;d+=4){const u=o+d*4;i+=s[u],n+=s[u+1],a+=s[u+2],r++}if(r===0)return 725538;const l=Math.round(i/r)&255,c=Math.round(n/r)&255,h=Math.round(a/r)&255;return l<<16|c<<8|h}function E1(s,t){if(!s||s.byteLength<256)return null;const e=new DataView(s.buffer,s.byteOffset,s.byteLength),i=e.getUint32(0,!0);if(i<Zi+4||i>Zi+256)return null;const n=Math.floor((i-Zi)/4);if(t<0||t>=n)return null;const a=e.getUint32(t*4,!0)-Zi;if(a<0||a+40>s.byteLength)return null;const r=new Uint8Array(262144),o=new Uint16Array(4096);let l=e.getUint32(a,!0)-Zi,c=0;for(;l>=0&&l+8<=s.byteLength&&c<64;){c++;const x=e.getUint32(l,!0),E=e.getUint32(l+4,!0);if(x===0)break;const T=x-Zi;if(T>=0&&T+4<=s.byteLength){const R=e.getUint32(T,!0)*32,b=E-w1;b>=0&&b+R<=r.length&&T+4+R<=s.byteLength&&r.set(s.subarray(T+4,T+4+R),b)}l+=8}const h=e.getUint32(a+4,!0)-Zi;if(h>=0&&h+8<=s.byteLength){const x=e.getUint32(h,!0),E=e.getUint32(h+4,!0),T=x-k1>>1;for(let P=0;P<E;P++){const R=h+8+P*2;if(R+2>s.byteLength)break;const b=T+P;b>=0&&b<o.length&&(o[b]=e.getUint16(R,!0))}}const d=[],u=[];for(let x=0;x<4;x++)d.push(e.getUint32(a+(2+x)*4,!0)-Zi),u.push(e.getUint32(a+(6+x)*4,!0)-Zi);const m=d[0]!==u[0],v=m?[...d,...u]:d,p=e.getUint32(v[0]+4,!0),g=e.getUint32(v[0]+8,!0);if(g===0||p===0||g>64||p>64)return null;const f=g*v.length*8,y=p*8,M=new Uint8Array(f*y*4);for(let x=0;x<v.length;x++){const E=v[x];if(E<0||E+12>s.byteLength)continue;const T=e.getUint32(E+4,!0),P=e.getUint32(E+8,!0);for(let R=0;R<T;R++)for(let b=0;b<P;b++){const _=E+12+(R*P+b)*2;if(_+2>s.byteLength)continue;const A=e.getUint16(_,!0),L=A&8191,I=A>>7&255,F=L*32,O=I*16,U=(x*P+b)*8,W=R*8;for(let K=0;K<8;K++){const J=F+K*4,$=(W+K)*f;for(let st=0;st<8;st++){const dt=r[J+(st>>1)],Ct=(st&1)===0?dt>>4&15:dt&15,[X,H,tt]=S1(o[O+Ct]),et=($+U+st)*4;M[et]=X,M[et+1]=H,M[et+2]=tt,M[et+3]=255}}}}return{packIndex:t,width:f,height:y,rgba:M,topSkyColor:wh(M,f,1),bottomGroundColor:wh(M,f,y-2),twoLayers:m}}const Gd=[{id:"akira",label:"Stage 8: Akira — Dawn (夜明け・チェッカー)",ringIds:[9,10],bgPack:7,bgmSlot:4},{id:"jacky",label:"Stage 1: Jacky — Beach (海岸・石畳)",ringIds:[0,1],bgPack:0,bgmSlot:15},{id:"jeffry",label:"Stage 2: Jeffry — Canyon (峡谷・ヘリポート)",ringIds:[14,15,16],bgPack:1,bgmSlot:3},{id:"sarah",label:"Stage 3: Sarah — City (夜景シティ・ネオン)",ringIds:[11,12,13],bgPack:3,bgmSlot:16},{id:"kage",label:"Stage 4: Kage — Mt. Fuji (富士山・丸石)",ringIds:[6,7,8],bgPack:4,bgmSlot:10},{id:"pai",label:"Stage 5: Pai — Lake (霧の湖畔・木板)",ringIds:[2,3],bgPack:6,bgmSlot:9},{id:"wolf",label:"Stage 6: Wolf — Sunset (夕陽・レンガ)",ringIds:[4,5],bgPack:2,bgmSlot:14},{id:"lau",label:"Stage 7: Lau — Desert (砂漠・石板)",ringIds:[17,18,19],bgPack:5,bgmSlot:5},{id:"dural",label:"Final: Dural — Cyber Dawn (夜明け・ヘリポート)",ringIds:[14,15,16],bgPack:7,bgmSlot:13},{id:"none",label:"No Ring (Grid Only)",ringIds:null,bgPack:-1,bgmSlot:4}],kh=new WeakMap;function P1(s,t){let e=kh.get(s);return e||(e=new Map,kh.set(s,e)),e.has(t)||e.set(t,E1(s,t)),e.get(t)??null}function T1(s,t){const e=new he,i=[],n=[],a=[];if(s==="none")return{group:e,geometries:i,materials:n,textures:a,fogColor:725538};const r=Gd.find(u=>u.id===s),o=(r==null?void 0:r.bgPack)??7,l=t!=null&&t.stageBgRom&&o>=0?P1(t.stageBgRom,o):null;if(l){const{width:u,height:m,rgba:v,topSkyColor:p,bottomGroundColor:g}=l,f=new Uint8Array(v.length),y=u*4;for(let vt=0;vt<m;vt++){const Gt=vt*y,D=(m-1-vt)*y;f.set(v.subarray(Gt,Gt+y),D)}const M=new Ed(f,u,m,vi);M.colorSpace=pi,M.wrapS=ra,M.wrapT=en,M.magFilter=gi,M.minFilter=gi,M.generateMipmaps=!1,M.needsUpdate=!0,a.push(M);const x=92,T={0:.38,1:.08,2:.08,3:.35,4:.06,5:.05,6:.06,7:.07}[o]??.08,P=m>=320?22:23,R=(P- -.55)/Math.max(.25,1-T),b=P-R,_=(P+b)*.5,A=new Gl(x,x,R,48,1,!0),L=A.getAttribute("uv");for(let vt=0;vt<L.count;vt++)L.setX(vt,1-L.getX(vt));L.needsUpdate=!0;const I=new tn({map:M,side:je,depthWrite:!1,fog:!1}),F=new be(A,I);F.position.y=_;const O={jacky:2.42,jeffry:-1.76,sarah:2.1,kage:.47,pai:-.75,wolf:1.38,lau:1.76,akira:2.45,dural:2.45};F.rotation.y=O[s]??0,F.frustumCulled=!1,F.renderOrder=-10,F.matrixAutoUpdate=!1,F.updateMatrix(),e.add(F),i.push(A),n.push(I);const U=new Dr(x+1,32);U.rotateX(Math.PI*.5);const W=new tn({color:p,side:mi,depthWrite:!1,fog:!1}),K=new be(U,W);K.position.y=P-.1,K.frustumCulled=!1,K.renderOrder=-11,K.matrixAutoUpdate=!1,K.updateMatrix(),e.add(K),i.push(U),n.push(W);const J=-.506,$=new Pr(.1,x+.5,48,4);$.rotateX(-Math.PI*.5);const st=$.getAttribute("position"),dt=new Float32Array(st.count*3),Ct=new ee(g),X=Ct.clone().lerp(new ee(2634308),Ct.r+Ct.g+Ct.b<.25?.35:.14),H=X.clone().multiplyScalar(.55),tt=new ee;for(let vt=0;vt<st.count;vt++){const Gt=st.getX(vt),D=st.getZ(vt),Nt=Math.hypot(Gt,D);if(Nt<4.5)tt.copy(H);else{const ot=Math.min(1,(Nt-4.5)/(x-4.5));tt.copy(X).lerp(Ct,Math.pow(ot,.7))}dt[vt*3]=tt.r,dt[vt*3+1]=tt.g,dt[vt*3+2]=tt.b}$.setAttribute("color",new Re(dt,3));const et=new tn({vertexColors:!0,side:mi,fog:!1}),ct=new be($,et);ct.position.y=J,ct.frustumCulled=!1,ct.renderOrder=-6,ct.matrixAutoUpdate=!1,ct.updateMatrix(),e.add(ct),i.push($),n.push(et);const xt=new Pr(4.02,6.2,4,1);xt.rotateX(-Math.PI*.5),xt.rotateY(Math.PI*.25);const Mt=new tn({color:X.clone().multiplyScalar(.84),transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),Bt=new be(xt,Mt);return Bt.position.y=J+.002,Bt.frustumCulled=!1,Bt.renderOrder=-5,Bt.matrixAutoUpdate=!1,Bt.updateMatrix(),e.add(Bt),i.push(xt),n.push(Mt),{group:e,geometries:i,materials:n,textures:a,fogColor:g}}const c=new Hl(92,16,10),h=new tn({color:725538,side:je,depthWrite:!1,fog:!1}),d=new be(c,h);return d.frustumCulled=!1,d.renderOrder=-10,e.add(d),i.push(c),n.push(h),{group:e,geometries:i,materials:n,textures:a,fogColor:725538}}const Sh={jacky:{mode:1,pos:[0,3.239,20.363],look:[0,1.239,0]},jeffry:{mode:2,pos:[-4.98,3.239,0],look:[0,1.239,0]},sarah:{mode:1,pos:[0,.139,2.363],look:[0,1.239,0]},kage:{mode:2,pos:[3.73,.239,3.73],look:[0,1.239,0]},pai:{mode:1,pos:[0,19.239,5.363],look:[0,1.239,0]},wolf:{mode:2,pos:[-3.73,.239,3.73],look:[0,1.239,0]},lau:{mode:1,pos:[0,.239,5.363],look:[0,1.239,0]},akira:{mode:2,pos:[4.45,4.239,0],look:[0,1.239,0]},dural:{mode:1,pos:[0,3.239,16.5],look:[0,1.239,0]},none:{mode:1,pos:[0,3.239,14],look:[0,1.239,0]}};class A1{constructor(t){w(this,"container");w(this,"renderer");w(this,"scene");w(this,"camera");w(this,"controls");w(this,"modelGroup");w(this,"orientGroup");w(this,"arenaGroup");w(this,"mainMaterial");w(this,"p2Material");w(this,"stageMaterial");w(this,"shadowMaterial");w(this,"ringOutShadowMaterial");w(this,"wireframeMaterial");w(this,"normalLineMaterial");w(this,"gridHelper");w(this,"activeMesh",null);w(this,"activeWire",null);w(this,"activeShadow",null);w(this,"activeNormals",null);w(this,"currentDecoded",null);w(this,"sceneMode","single");w(this,"p1Rig",null);w(this,"p2Rig",null);w(this,"stageGeometries",[]);w(this,"stageRingHolder",null);w(this,"stageBackdropMaterials",[]);w(this,"stageBackdropTextures",[]);w(this,"stageWireMeshes",[]);w(this,"p1Pose","stance");w(this,"p2Pose","stance");w(this,"animTimeSec",0);w(this,"motionCatalog",null);w(this,"customArenaMotion",null);w(this,"simAccumSec",0);w(this,"combatStepCallback",null);w(this,"latestPlayFrame",null);w(this,"camCurrentPos",new B(.25,1.55,4.55));w(this,"camCurrentLook",new B(0,.92,0));w(this,"camDesiredPos",new B(.25,1.55,4.55));w(this,"camDesiredLook",new B(0,.92,0));w(this,"camAxisSide",1);w(this,"stageVerticalOffsetPct",0);w(this,"currentStageThemeId","akira");w(this,"charSelectMode",!1);w(this,"charSelectOffsetPx",[0,0]);w(this,"charSelectSkyTex",null);w(this,"wasIntroCam",!1);w(this,"wasReplay",!1);w(this,"wasVictoryCam",!1);w(this,"victoryCamTime",0);w(this,"replayBaseYaw",0);w(this,"replayOrbitDir",1);w(this,"_camWp1",new B);w(this,"_camWp2",new B);w(this,"p1DiscShadow");w(this,"p2DiscShadow");w(this,"tmpVecA",new B);w(this,"tmpVecB",new B);w(this,"renderFrameParity",0);w(this,"dynamicDprCeiling",1.5);w(this,"dynLowFpsStreak",0);w(this,"dynHighFpsStreak",0);w(this,"tgpSinLut",null);w(this,"rotAngle",0);w(this,"options",{shadingMode:"model1-rgb555",wireframe:!1,showNormals:!1,showShadow:!0,showGrid:!1,doubleSided:!0,autoRotate:!1,orientation:"model1-ydown",fpsCap:0,dprCap:1.5,qualityPreset:"balanced"});w(this,"rafId",0);w(this,"lastTick",performance.now());w(this,"lastRender",performance.now());w(this,"frameCounter",0);w(this,"fpsAccum",0);w(this,"telemetryCallback",null);w(this,"morphTickCallback",null);w(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.applyCameraViewOffset(),this.renderer.setSize(t,e)});this.container=t;let e=null;try{e=window.localStorage.getItem("vf1_graphics_quality_v1")}catch{e=null}const i=e==="low"||e==="ultra";this.renderer=new Rv({antialias:!i,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(263951,1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.options.dprCap)),this.renderer.setSize(t.clientWidth,t.clientHeight),t.appendChild(this.renderer.domElement),this.scene=new Op,this.scene.background=new ee(263951),this.camera=new Mi(42,Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight),.12,240),this.camera.position.set(2.4,1.8,3.6),this.controls=new a1(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=.05,this.controls.maxDistance=60,this.modelGroup=new he,this.orientGroup=new he,this.arenaGroup=new he,this.modelGroup.add(this.orientGroup),this.modelGroup.add(this.arenaGroup),this.scene.add(this.modelGroup),this.mainMaterial=ko(),this.p2Material=ko(),this.stageMaterial=ko(),this.syncMaterialSide(),this.shadowMaterial=xh(),this.shadowMaterial.uniforms.uPlaneY.value=.014,this.shadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.shadowMaterial.uniforms.uRingHalf.value=4.02,this.shadowMaterial.uniforms.uDualPlane.value=1,this.ringOutShadowMaterial=xh(),this.ringOutShadowMaterial.uniforms.uPlaneY.value=-.501,this.ringOutShadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.ringOutShadowMaterial.uniforms.uRingHalf.value=999,this.ringOutShadowMaterial.uniforms.uDualPlane.value=0,this.wireframeMaterial=new tn({color:3718648,wireframe:!0,transparent:!0,opacity:.42,depthTest:!0}),this.normalLineMaterial=new Nl({color:16096779,transparent:!0,opacity:.85}),this.gridHelper=new Wp(12,24,3718648,1976635),this.gridHelper.position.y=-.002,this.gridHelper.visible=!1,this.scene.add(this.gridHelper);const n=new Dr(.56,16);n.rotateX(-Math.PI*.5);const a=new tn({color:263950,transparent:!0,opacity:.42,depthWrite:!1});this.p1DiscShadow=new be(n,a),this.p2DiscShadow=new be(n,a),this.p1DiscShadow.position.y=.019,this.p2DiscShadow.position.y=.019,this.p1DiscShadow.visible=!1,this.p2DiscShadow.visible=!1,this.p1DiscShadow.frustumCulled=!1,this.p2DiscShadow.frustumCulled=!1,this.scene.add(this.p1DiscShadow,this.p2DiscShadow),window.addEventListener("resize",this.handleResize),this.startLoop()}isLowGpuPreset(){return this.options.qualityPreset==="low"||this.options.qualityPreset==="ultra"}syncMaterialSide(){const t=this.options.qualityPreset==="ultra",e=this.isLowGpuPreset(),i=t?ki:this.options.doubleSided?mi:ki;this.mainMaterial.side=i,this.mainMaterial.uniforms.uFastMode.value=e?1:0,this.mainMaterial.needsUpdate=!0,this.p2Material.side=i,this.p2Material.uniforms.uFastMode.value=e?1:0,this.p2Material.needsUpdate=!0,this.stageMaterial.side=e?ki:i,this.stageMaterial.uniforms.uFastMode.value=e?1:0,this.stageMaterial.needsUpdate=!0}setQualityPreset(t){this.dynLowFpsStreak=0,this.dynHighFpsStreak=0,t==="high"?(this.dynamicDprCeiling=2,this.updateOptions({qualityPreset:"high",dprCap:2,showShadow:!0,doubleSided:!0})):t==="balanced"?(this.dynamicDprCeiling=1.5,this.updateOptions({qualityPreset:"balanced",dprCap:1.5,showShadow:!0,doubleSided:!0})):t==="ultra"?(this.dynamicDprCeiling=.75,this.updateOptions({qualityPreset:"ultra",dprCap:.75,showShadow:!0,doubleSided:!1})):(this.dynamicDprCeiling=1,this.updateOptions({qualityPreset:"low",dprCap:1,showShadow:!0,doubleSided:!0}))}setTgpSinLut(t){this.tgpSinLut=t}setMotionCatalog(t){this.motionCatalog=t}setCustomArenaMotion(t){this.customArenaMotion=t,this.animTimeSec=0}onTelemetry(t){this.telemetryCallback=t}onMorphTick(t){this.morphTickCallback=t}onCombatStep(t){this.combatStepCallback=t}getRigs(){return{p1:this.p1Rig,p2:this.p2Rig}}setPlayMode(t){t?(this.sceneMode="play",this.controls.enabled=!1,this.rotAngle=0,this.modelGroup.rotation.y=0,this.simAccumSec=0,this.camCurrentPos.set(.25,1.34,4.6),this.camCurrentLook.set(0,1.03,0),this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)):(this.controls.enabled=!0,this.sceneMode==="play"&&(this.sceneMode="arena",this.controls.target.copy(this.camCurrentLook),this.controls.update()))}triggerResize(){this.handleResize()}getOptions(){return{...this.options}}applyPalette(t,e="p1"){const i=e==="p1"?this.mainMaterial:e==="p2"?this.p2Material:this.stageMaterial;i.uniforms.uAmbient.value=t.ambient,i.uniforms.uDiffuse.value=t.diffuse,i.uniforms.uSpecularBoost.value=t.specularBoost}setPoses(t,e){this.p1Pose=t,this.p2Pose=e}updateOptions(t){Object.assign(this.options,t);const e=this.options.shadingMode==="model1-rgb555"?0:this.options.shadingMode==="flat-24bit"?1:2;for(const r of[this.mainMaterial,this.p2Material,this.stageMaterial])r.uniforms.uMode.value=e;this.syncMaterialSide(),this.activeWire&&(this.activeWire.visible=this.options.wireframe),this.activeNormals&&(this.activeNormals.visible=this.options.showNormals),this.activeShadow&&(this.activeShadow.visible=this.options.showShadow);const i=this.options.showShadow&&!this.isLowGpuPreset(),n=this.options.showShadow&&this.isLowGpuPreset();for(const r of[this.p1Rig,this.p2Rig])if(r){for(const o of r.wireMeshes)o.visible=this.options.wireframe;for(const o of r.shadowMeshes)o.visible=i;for(const o of r.normalLines)o.visible=this.options.showNormals}this.p1DiscShadow.visible=n&&!!this.p1Rig&&this.sceneMode!=="single",this.p2DiscShadow.visible=n&&!!this.p2Rig&&this.sceneMode!=="single";for(const r of this.stageWireMeshes)r.visible=this.options.wireframe;this.gridHelper.visible=this.options.showGrid,this.sceneMode==="single"&&this.applyOrientationTransform();const a=this.options.dprCap<=0?window.devicePixelRatio||1:Math.min(window.devicePixelRatio||1,this.options.dprCap);this.renderer.setPixelRatio(a),this.handleResize()}setLightAngle(t,e){const i=t*Math.PI/180,n=e*Math.PI/180,a=Zl(this.tgpSinLut,n),r=a*Gn(this.tgpSinLut,i),o=Gn(this.tgpSinLut,n),l=a*Zl(this.tgpSinLut,i);for(const c of[this.mainMaterial,this.p2Material,this.stageMaterial,this.shadowMaterial,this.ringOutShadowMaterial])c.uniforms.uLightDir.value.set(r,o,l).normalize()}displayFighterArena(t,e,i,n,a,r,o,l,c=!0,h="akira"){if(this.clearSingleMesh(),this.clearArena(),this.sceneMode="arena",this.controls.enabled=!0,this.currentStageThemeId=h,h!=="none"){const g=T1(h,t);this.arenaGroup.add(g.group),this.stageGeometries.push(...g.geometries),this.stageBackdropMaterials.push(...g.materials),this.stageBackdropTextures.push(...g.textures),this.scene.fog=null}else this.scene.fog=null;this.applyPalette(n,"p1"),this.applyPalette(r,"p2"),this.applyPalette(l,"stage");let d=0;if(o&&o.length>0){const g=t.polyBanks[0],f=e.byBank[0],y=new he;this.stageRingHolder=y,y.rotation.x=Math.PI;const M={polyColorIndices:t.polyColorIndices,romPaletteRgb555:t.romPaletteRgb555,useTrueRomColors:!0};let x=0;for(let E=0;E<o.length;E++){const T=o[E],P=f[T];if(!P)continue;const R=Tr(g,P,l,M);this.stageGeometries.push(R.geometry,R.normalLines),d+=R.emittedTriangles;const b=new be(R.geometry,this.stageMaterial);P.maxY>.25?(b.position.y=.006,b.renderOrder=0):(b.position.y=-.004+x*.0025,b.renderOrder=2-Math.min(x,1),x++),b.matrixAutoUpdate=!1,b.updateMatrix(),y.add(b);const A=new be(R.geometry,this.wireframeMaterial);A.visible=this.options.wireframe,A.position.y=b.position.y,A.matrixAutoUpdate=!1,A.updateMatrix(),y.add(A),this.stageWireMeshes.push(A)}y.position.y=0,y.matrixAutoUpdate=!1,y.updateMatrix(),this.arenaGroup.add(y)}this.shadowMaterial.uniforms.uPlaneY.value=.014,this.shadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.shadowMaterial.uniforms.uDualPlane.value=o&&o.length>0?1:0,this.gridHelper.position.y=o?-.508:-.004,this.gridHelper.visible=this.options.showGrid&&h==="none";const u=this.options.showShadow&&!this.isLowGpuPreset();this.p1Rig=sh(t,e,i,n,this.mainMaterial,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,u,this.options.showNormals),a?(this.p1Rig.root.position.set(-.95,0,0),this.p1Rig.root.rotation.y=Math.PI*.5,this.arenaGroup.add(this.p1Rig.root),this.p2Rig=sh(t,e,a,r,this.p2Material,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,u,this.options.showNormals),this.p2Rig.root.position.set(.95,0,0),this.p2Rig.root.rotation.y=-Math.PI*.5,this.arenaGroup.add(this.p2Rig.root)):(this.p1Rig.root.position.set(0,0,0),this.p1Rig.root.rotation.y=0,this.arenaGroup.add(this.p1Rig.root));const m=this.options.showShadow&&this.options.qualityPreset==="low";this.p1DiscShadow.visible=m,this.p2DiscShadow.visible=m&&!!this.p2Rig,ja(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion),this.p2Rig&&ja(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null),c&&(this.rotAngle=0,this.modelGroup.rotation.y=0,a?(this.controls.target.set(0,.92,0),this.camera.position.set(.25,1.55,4.55)):(this.controls.target.set(0,.95,0),this.camera.position.set(1.35,1.45,2.55)),this.controls.update());const v=this.p1Rig.totalTriangles,p=this.p2Rig?this.p2Rig.totalTriangles:0;return{p1Triangles:v,p2Triangles:p,stageTriangles:d,totalTriangles:v+p+d,partCount:this.p1Rig.partCount+(this.p2Rig?this.p2Rig.partCount:0)}}displayDecodedMesh(t,e=!0){this.clearArena(),this.clearSingleMesh(),this.sceneMode="single",this.controls.enabled=!0,this.currentDecoded=t;const i=t.radius>0?1/t.radius:1;this.activeMesh=new be(t.geometry,this.mainMaterial),this.activeWire=new be(t.geometry,this.wireframeMaterial),this.activeWire.visible=this.options.wireframe,this.activeNormals=new Er(t.normalLines,this.normalLineMaterial),this.activeNormals.visible=this.options.showNormals,this.activeShadow=new be(t.geometry,this.shadowMaterial),this.activeShadow.visible=this.options.showShadow;for(const n of[this.activeMesh,this.activeWire,this.activeNormals,this.activeShadow])n.position.set(-t.center.x*i,-t.center.y*i,-t.center.z*i),n.scale.setScalar(i),this.orientGroup.add(n);this.applyOrientationTransform(),this.shadowMaterial.uniforms.uPlaneY.value=0,this.shadowMaterial.uniforms.uDualPlane.value=0,this.gridHelper.position.y=-.001,e&&(this.rotAngle=0,this.modelGroup.rotation.y=0,this.resetCameraView())}applyOrientationTransform(){if(this.orientGroup.rotation.set(0,0,0),this.options.orientation==="raw-yup"?this.orientGroup.rotation.x=Math.PI:this.options.orientation==="bone-xup"?this.orientGroup.rotation.z=Math.PI/2:this.options.orientation==="bone-zup"&&(this.orientGroup.rotation.x=-Math.PI/2),this.orientGroup.position.set(0,0,0),this.activeMesh){this.orientGroup.updateMatrixWorld(!0);const t=new Sn().setFromObject(this.activeMesh);Number.isFinite(t.min.y)&&(this.orientGroup.position.y=-t.min.y)}}resetCameraView(){if(this.rotAngle=0,this.modelGroup.rotation.y=0,this.sceneMode==="arena"){this.controls.target.set(0,.92,0),this.p2Rig?this.camera.position.set(.25,1.55,4.55):this.camera.position.set(1.35,1.45,2.55),this.controls.update();return}if(!this.activeMesh)return;this.orientGroup.updateMatrixWorld(!0);const t=new Sn().setFromObject(this.activeMesh),i=Math.max(.2,t.max.y-t.min.y)*.5;this.controls.target.set(0,i,0),this.camera.position.set(2.1,i+1.05,2.5),this.controls.update()}clearArena(){for(this.p1Rig&&(this.arenaGroup.remove(this.p1Rig.root),this.p1Rig.dispose(),this.p1Rig=null),this.p2Rig&&(this.arenaGroup.remove(this.p2Rig.root),this.p2Rig.dispose(),this.p2Rig=null);this.arenaGroup.children.length>0;)this.arenaGroup.remove(this.arenaGroup.children[0]);for(const t of this.stageGeometries)t.dispose();this.stageGeometries=[],this.stageRingHolder=null;for(const t of this.stageBackdropMaterials)t.dispose();this.stageBackdropMaterials=[];for(const t of this.stageBackdropTextures)t.dispose();this.stageBackdropTextures=[],this.stageWireMeshes=[],this.scene.fog=null}clearSingleMesh(){this.activeMesh&&(this.orientGroup.remove(this.activeMesh),this.activeMesh=null),this.activeWire&&(this.orientGroup.remove(this.activeWire),this.activeWire=null),this.activeShadow&&(this.orientGroup.remove(this.activeShadow),this.activeShadow=null),this.activeNormals&&(this.orientGroup.remove(this.activeNormals),this.activeNormals=null),this.currentDecoded&&(this.currentDecoded.geometry.dispose(),this.currentDecoded.normalLines.dispose(),this.currentDecoded=null)}setStageRingScale(t){this.stageRingHolder&&(this.stageRingHolder.scale.set(t,1,t),this.stageRingHolder.updateMatrix(),this.stageRingHolder.updateMatrixWorld(!0));const e=t>0?4.02*t:999;this.shadowMaterial.uniforms.uRingHalf.value=e,this.shadowMaterial.uniforms.uDualPlane.value=t>0?1:0}setCharSelectView(t,e,i=512,n=224,a=[0,0]){if(this.charSelectMode=t,this.charSelectOffsetPx=[a[0],a[1]],t){if(e&&!this.charSelectSkyTex){const r=new Ed(e,i,n,vi);r.flipY=!0,r.wrapS=ra,r.wrapT=en,r.magFilter=oi,r.minFilter=gi,r.repeat.set(192/i,1),r.needsUpdate=!0,this.charSelectSkyTex=r}this.charSelectSkyTex&&(this.scene.background=this.charSelectSkyTex),this.gridHelper.visible=!1,this.stageRingHolder&&(this.stageRingHolder.visible=!1)}else this.scene.background=null,this.stageRingHolder&&(this.stageRingHolder.visible=!0);this.applyCameraViewOffset()}updateCharSelectOffset(t){this.charSelectOffsetPx=[t[0],t[1]],this.charSelectMode&&this.applyCameraViewOffset()}setStageVerticalOffset(t){const e=Math.max(-30,Math.min(35,Math.round(t)));this.stageVerticalOffsetPct=e,this.applyCameraViewOffset()}getStageVerticalOffset(){return this.stageVerticalOffsetPct}applyCameraViewOffset(){const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);if(this.charSelectMode){const[i,n]=this.charSelectOffsetPx;this.camera.setViewOffset(t,e,Math.round(i),Math.round(n),t,e)}else if(Math.abs(this.stageVerticalOffsetPct)<.25)this.camera.clearViewOffset();else{const i=Math.round(this.stageVerticalOffsetPct/100*e);this.camera.setViewOffset(t,e,0,i,t,e)}this.camera.updateProjectionMatrix()}startLoop(){const t=e=>{var l,c;this.rafId=requestAnimationFrame(t);const i=e-this.lastTick;if(this.lastTick=e,this.options.fpsCap===30&&e-this.lastRender<32.5)return;const n=e-this.lastRender;this.lastRender=e;const a=Math.min(n/1e3,.1);if(this.animTimeSec+=a,this.sceneMode==="play"){const h=.016666666666666666;for(this.simAccumSec=Math.min(this.simAccumSec+a,h*3);this.simAccumSec>=h;)if(this.simAccumSec-=h,this.combatStepCallback){const d=this.combatStepCallback();d&&(this.latestPlayFrame=d)}if(this.latestPlayFrame){const{p1:d,p2:u,phase:m,cameraShake:v,replayProgress:p=0,replayWinnerSlot:g=-1,introProgress:f=1,hideP2:y=!1,customCamera:M=null}=this.latestPlayFrame;this.renderFrameParity=(this.renderFrameParity+1)%6;const x=this.options.qualityPreset==="ultra"?this.renderFrameParity%3===0?a*3:0:this.options.qualityPreset==="low"?this.renderFrameParity%2===0?a*2:0:a;this.p1Rig&&(this.p1Rig.root.position.set(d.x,d.y,d.z),this.p1Rig.root.rotation.y=d.facingYaw,Mh(this.p1Rig,d,this.animTimeSec,this.tgpSinLut,this.motionCatalog,x),this.syncHeadProp(this.p1Rig,d,a)),this.p2Rig&&(this.p2Rig.root.visible=!y,y||(this.p2Rig.root.position.set(u.x,u.y,u.z),this.p2Rig.root.rotation.y=u.facingYaw,Mh(this.p2Rig,u,this.animTimeSec+.7,this.tgpSinLut,this.motionCatalog,x),this.syncHeadProp(this.p2Rig,u,a)));const E=!this.charSelectMode&&this.options.showShadow&&!this.isLowGpuPreset(),T=!this.charSelectMode&&this.options.showShadow&&this.isLowGpuPreset();if(this.charSelectMode&&this.charSelectSkyTex&&(this.charSelectSkyTex.offset.x=(this.charSelectSkyTex.offset.x+a*.1171875)%1),this.p1Rig){for(const P of this.p1Rig.shadowMeshes)P.visible=E,E&&P.material!==this.shadowMaterial&&(P.material=this.shadowMaterial);if(T){const P=((l=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:l.value)||4.02;this.p1Rig.joints.pelvis.getWorldPosition(this.tmpVecA);const b=Math.abs(this.tmpVecA.x)>P||Math.abs(this.tmpVecA.z)>P||this.tmpVecA.y<-.02?-.501:.014,_=Math.max(.45,1-Math.max(0,this.tmpVecA.y-.85-b)*.22);this.p1DiscShadow.position.set(this.tmpVecA.x,b,this.tmpVecA.z),this.p1DiscShadow.scale.setScalar(_),this.p1DiscShadow.visible=!0}else this.p1DiscShadow.visible=!1}else this.p1DiscShadow.visible=!1;if(this.p2Rig){for(const P of this.p2Rig.shadowMeshes)P.visible=E&&!y,E&&P.material!==this.shadowMaterial&&(P.material=this.shadowMaterial);if(T&&!y){const P=((c=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:c.value)||4.02;this.p2Rig.joints.pelvis.getWorldPosition(this.tmpVecB);const b=Math.abs(this.tmpVecB.x)>P||Math.abs(this.tmpVecB.z)>P||this.tmpVecB.y<-.02?-.501:.014,_=Math.max(.45,1-Math.max(0,this.tmpVecB.y-.85-b)*.22);this.p2DiscShadow.position.set(this.tmpVecB.x,b,this.tmpVecB.z),this.p2DiscShadow.scale.setScalar(_),this.p2DiscShadow.visible=!0}else this.p2DiscShadow.visible=!1}else this.p2DiscShadow.visible=!1;if(M){this.camDesiredPos.set(M.pos[0],M.pos[1],M.pos[2]),this.camDesiredLook.set(M.look[0],M.look[1],M.look[2]);const P=M.fov??42;Math.abs(this.camera.fov-P)>.05&&(this.camera.fov=P,this.camera.updateProjectionMatrix()),M.hardCut?(this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook)):(this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook)),this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)}else Math.abs(this.camera.fov-42)>.05&&(this.camera.fov=42,this.camera.updateProjectionMatrix()),this.updatePlayCamera(d,u,m,v,a,p,g,f)}}else this.options.autoRotate&&(this.rotAngle+=a*.45,this.modelGroup.rotation.y=this.rotAngle),this.sceneMode==="arena"?(this.p1Rig&&ja(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion,a),this.p2Rig&&ja(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null,a)):this.morphTickCallback&&this.morphTickCallback(a),this.controls.update();const r=performance.now();this.renderer.render(this.scene,this.camera);const o=performance.now()-r;if(this.frameCounter++,this.fpsAccum+=i,this.fpsAccum>=350){const h=this.frameCounter*1e3/this.fpsAccum;if(this.frameCounter=0,this.fpsAccum=0,this.sceneMode==="play"&&this.options.fpsCap===0&&this.isLowGpuPreset()){const d=this.options.qualityPreset==="ultra"?.55:.72,u=Math.min(window.devicePixelRatio||1,this.dynamicDprCeiling),m=this.renderer.getPixelRatio();if(h<53){if(this.dynHighFpsStreak=0,this.dynLowFpsStreak++,this.dynLowFpsStreak>=2&&m>d+.02){this.dynLowFpsStreak=0;const v=Math.max(d,Math.round((m-.1)*20)/20);this.renderer.setPixelRatio(v),this.handleResize()}}else if(h>=58.5){if(this.dynLowFpsStreak=0,this.dynHighFpsStreak++,this.dynHighFpsStreak>=6&&m<u-.02){this.dynHighFpsStreak=0;const v=Math.min(u,Math.round((m+.05)*20)/20);this.renderer.setPixelRatio(v),this.handleResize()}}else this.dynLowFpsStreak=0,this.dynHighFpsStreak=0}this.telemetryCallback&&this.telemetryCallback({fps:h,frameMs:o,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,dpr:this.renderer.getPixelRatio(),targetFpsCap:this.options.fpsCap})}};this.rafId=requestAnimationFrame(t)}updatePlayCamera(t,e,i,n,a,r=0,o=-1,l=1){let c=t.x,h=t.z,d=e.x,u=e.z;const m=t.state==="throw_exec"||t.state==="thrown"||t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"),v=e.state==="throw_exec"||e.state==="thrown"||e.state==="ringout"&&(e.ringoutKind==="fwd"||e.ringoutKind==="back"||e.ringoutKind==="downFwd"||e.ringoutKind==="downBack");(m||v)&&this.p1Rig&&this.p2Rig&&(m&&(this.p1Rig.root.updateMatrixWorld(!0),this.p1Rig.joints.pelvis.getWorldPosition(this._camWp1),c=this._camWp1.x,h=this._camWp1.z),v&&(this.p2Rig.root.updateMatrixWorld(!0),this.p2Rig.joints.pelvis.getWorldPosition(this._camWp2),d=this._camWp2.x,u=this._camWp2.z));const p=(c+d)*.5,g=(h+u)*.5,f=Math.max(Math.max(0,t.y),Math.max(0,e.y)),y=Math.max(-2.2,Math.min(t.y,e.y)),M=1.12+f*.42+(y<0?y*.35:0),x=d-c,E=u-h,T=Math.hypot(x,E);let P=0,R=1;T>.12&&(P=-E/T,R=x/T,R<0&&(P=-P,R=-R));const b=Math.max(.35,this.camera.aspect),_=this.camera.fov*Math.PI/360,A=Math.tan(_),L=A*b,I=b>=1.2&&b<=1.48,F=I?.9:b>1.48?1.15:.95,O=(T*.5+F)/Math.max(.12,L),U=(1.6+f*.65)/Math.max(.18,A),W=Math.max(4.95,3.46354+T*.77419+f*.55),K=b>1.48?Math.max(.84,Math.min(1,1.38/b)):1,J=I?W:Math.max(4.45,W*K),$=Math.min(22,Math.max(J,O,U)),st=1.239+f*.36+(T>3.8?.16:0)+Math.max(0,$-6.8)*.075;let dt=!1;if(i==="intro"&&l<1){const H=Sh[this.currentStageThemeId]??Sh.jacky,tt=Math.max(0,Math.min(1,l)),et=p+P*$,ct=st,xt=g+R*$,Mt=p,Bt=M,vt=g;if(H.mode===2){const Gt=H.look[0],D=H.look[1],Nt=H.look[2],ot=Math.hypot(H.pos[0]-Gt,H.pos[1]-D,H.pos[2]-Nt),bt=Math.hypot(et-Mt,ct-Bt,xt-vt),ht=ot+(bt-ot)*tt,Dt=H.pos[0]+(et-H.pos[0])*tt,lt=H.pos[1]+(ct-H.pos[1])*tt,C=H.pos[2]+(xt-H.pos[2])*tt,k=Gt+(Mt-Gt)*tt,z=D+(Bt-D)*tt,q=Nt+(vt-Nt)*tt,it=Math.max(.001,Math.hypot(Dt-k,lt-z,C-q)),Z=ht/it;this.camDesiredPos.set(k+(Dt-k)*Z,z+(lt-z)*Z,q+(C-q)*Z),this.camDesiredLook.set(k,z,q)}else this.camDesiredPos.set(H.pos[0]+(et-H.pos[0])*tt,H.pos[1]+(ct-H.pos[1])*tt,H.pos[2]+(xt-H.pos[2])*tt),this.camDesiredLook.set(H.look[0]+(Mt-H.look[0])*tt,H.look[1]+(Bt-H.look[1])*tt,H.look[2]+(vt-H.look[2])*tt);this.wasIntroCam||(this.wasIntroCam=!0,this.wasReplay=!1,this.wasVictoryCam=!1),dt=!0}else if(i==="replay"){if(this.wasIntroCam=!1,!this.wasReplay){this.wasReplay=!0,this.wasVictoryCam=!1,this.replayOrbitDir=-this.replayOrbitDir;const ot=Math.atan2(P,R);this.replayBaseYaw=ot+this.replayOrbitDir*2.35,dt=!0}const H=Math.max(0,Math.min(1,r)),tt=o===0?e:o===1?t:e,et=tt===t?c:d,ct=tt===t?h:u,xt=.25+.35*H,Mt=p+(et-p)*xt,Bt=g+(ct-g)*xt,vt=.92+f*.32+(tt.state==="ringout"?-.22*H:y<0?y*.45:0),Gt=this.replayBaseYaw+this.replayOrbitDir*.92*H,D=Math.min(14,Math.max(2.85,Math.max(2.6+T*.68,(T*.5+.8)/Math.max(.12,L)))),Nt=Math.max(.55,.86+H*.52+f*.34);this.camDesiredLook.set(Mt,vt,Bt),this.camDesiredPos.set(Mt+Math.sin(Gt)*D,Nt,Bt+Math.cos(Gt)*D)}else{this.wasIntroCam=!1,this.wasReplay&&(this.wasReplay=!1,dt=!0);const H=i==="match_end"?t.wins>=e.wins?t:e:i==="round_end"&&(t.state==="victory"||e.state==="victory")?t.state==="victory"?t:e:null;if(H){this.wasVictoryCam?this.victoryCamTime+=a:(this.wasVictoryCam=!0,this.victoryCamTime=0,dt=!0);const tt=Math.min(1,this.victoryCamTime/3.4),et=tt*tt*(3-2*tt),ct=H.facingYaw-.34+et*.68,xt=(1.38+et*.24)*Math.max(1,1.18/Math.max(.65,this.camera.aspect)),Mt=1.32+et*.1;this.camDesiredLook.set(H.x,1.34,H.z),this.camDesiredPos.set(H.x+Math.sin(ct)*xt,Mt,H.z+Math.cos(ct)*xt)}else{this.wasVictoryCam&&(this.wasVictoryCam=!1,dt=!0);const tt=.14*this.camAxisSide;this.camDesiredLook.set(p,M,g),this.camDesiredPos.set(p+P*$+x/Math.max(.5,T)*tt,st,g+R*$)}}if(dt)this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook);else{const H=this.camCurrentPos.distanceTo(this.camCurrentLook),tt=this.camDesiredPos.distanceTo(this.camDesiredLook),et=i==="replay"?6:tt>H+.15?11.5:7.5,ct=1-Math.exp(-et*a);this.camCurrentPos.lerp(this.camDesiredPos,ct),this.camCurrentLook.lerp(this.camDesiredLook,ct)}const Ct=n>0?(Math.random()-.5)*n*2.2:0,X=n>0?(Math.random()-.5)*n*1.8:0;this.camera.position.set(this.camCurrentPos.x+Ct,this.camCurrentPos.y+X,this.camCurrentPos.z),this.camera.lookAt(this.camCurrentLook)}syncHeadProp(t,e,i){var a;if(!t.headProp)return;if(e.hatKnockImpulse){const[r,o,l]=e.hatKnockImpulse;e.hatKnockImpulse=null,Jv(t,this.arenaGroup,r,o,l)}else!e.hatKnockedOff&&t.headProp.detached&&t1(t);const n=((a=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:a.value)||4.05;e1(t,i,n)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.clearArena(),this.clearSingleMesh(),this.renderer.dispose()}}const Eh={akira:{guardMult:1.15,aggroMult:.95,comboMult:.95,throwWeight:.34,guardBreakThrowWeight:.56,lowWeight:.08,jabWeight:.24,sigStrikeWeight:.44,specialWeight:.16,highKickWeight:.08,pounceMult:1,idleTimeoutScale:1,preferRange:1.55,commandThrowOnly:!0,v60Note:"slot 1 (mid=1, close=2, poke=7, FD0EE0 active, command throw only)"},pai:{guardMult:1.08,aggroMult:1.08,comboMult:1.12,throwWeight:.3,guardBreakThrowWeight:.5,lowWeight:.16,jabWeight:.34,sigStrikeWeight:.22,specialWeight:.16,highKickWeight:.12,pounceMult:.95,idleTimeoutScale:.9,preferRange:1.48,commandThrowOnly:!1,v60Note:"slot 5 (mid=6, close=5, poke=7 — highest variety)"},lau:{guardMult:1.12,aggroMult:1.1,comboMult:1.16,throwWeight:.26,guardBreakThrowWeight:.44,lowWeight:.14,jabWeight:.38,sigStrikeWeight:.24,specialWeight:.14,highKickWeight:.1,pounceMult:.95,idleTimeoutScale:.88,preferRange:1.45,commandThrowOnly:!1,v60Note:"slot 4 (FD105C=0xfe6720 special Lau defense, combo rush)"},wolf:{guardMult:.96,aggroMult:1.02,comboMult:.85,throwWeight:.58,guardBreakThrowWeight:.78,lowWeight:.1,jabWeight:.16,sigStrikeWeight:.38,specialWeight:.24,highKickWeight:.12,pounceMult:1.25,idleTimeoutScale:.95,preferRange:1.2,commandThrowOnly:!1,v60Note:"slot 6 (FD0FA0=0xfe7bb1 unique Wolf grappler handler)"},jeffry:{guardMult:.92,aggroMult:.98,comboMult:.82,throwWeight:.52,guardBreakThrowWeight:.74,lowWeight:.12,jabWeight:.18,sigStrikeWeight:.4,specialWeight:.2,highKickWeight:.1,pounceMult:1.22,idleTimeoutScale:1.02,preferRange:1.32,commandThrowOnly:!1,v60Note:"slot 7 (mid=3, close=2, poke=4 — power grappler)"},kage:{guardMult:1.06,aggroMult:1.12,comboMult:1.02,throwWeight:.36,guardBreakThrowWeight:.56,lowWeight:.18,jabWeight:.24,sigStrikeWeight:.26,specialWeight:.18,highKickWeight:.14,pounceMult:1.18,idleTimeoutScale:.85,preferRange:1.62,commandThrowOnly:!1,v60Note:"slot 2 (FD105C=0xfe67d1, FD0FA0=0xfe7be3 — agile ninja poke/low)"},sarah:{guardMult:1.02,aggroMult:1.1,comboMult:1.1,throwWeight:.28,guardBreakThrowWeight:.48,lowWeight:.15,jabWeight:.28,sigStrikeWeight:.24,specialWeight:.17,highKickWeight:.16,pounceMult:1,idleTimeoutScale:.88,preferRange:1.56,commandThrowOnly:!1,v60Note:"slot 8 (mid=5, close=3, poke=6 — kick-heavy pressure)"},jacky:{guardMult:1.02,aggroMult:1.06,comboMult:1.08,throwWeight:.3,guardBreakThrowWeight:.5,lowWeight:.12,jabWeight:.3,sigStrikeWeight:.3,specialWeight:.16,highKickWeight:.12,pounceMult:1,idleTimeoutScale:.92,preferRange:1.52,commandThrowOnly:!1,v60Note:"slot 0 (mid=3, close=2, poke=6 — rushdown striker)"},dural:{guardMult:1.28,aggroMult:1.25,comboMult:1.2,throwWeight:.48,guardBreakThrowWeight:.72,lowWeight:.14,jabWeight:.24,sigStrikeWeight:.28,specialWeight:.22,highKickWeight:.12,pounceMult:1.3,idleTimeoutScale:.7,preferRange:1.48,commandThrowOnly:!1,v60Note:"slot 11 (FD105C=0xfe6850, FD0FA0=0xfe7bd4 — boss AI)"}};function R1(s){const t=s.replace(/_2p$/,"").toLowerCase();return Eh[t]??Eh.jacky}function an(){return{forward:!1,back:!1,up:!1,down:!1,p:!1,k:!1,g:!1,pPressed:!1,kPressed:!1,gPressed:!1,throwPressed:!1,pkPressed:!1,kgPressed:!1,dashFwdPressed:!1,backstepPressed:!1}}const oe=1/60,$a=-14.8,C1=-9.80001,I1=7.5,Ge=1,Ph={akira:[1.18*Ge,.5*Ge],pai:[1.37*Ge,.55*Ge],lau:[1.18*Ge,.5*Ge],wolf:[.85*Ge,.45*Ge],jeffry:[.89*Ge,.45*Ge],kage:[1.3*Ge,.52*Ge],sarah:[1.37*Ge,.84*Ge],jacky:[1.26*Ge,.84*Ge],dural:[.78*Ge,.45*Ge]},Th=5.4,Ah=5.6,Rh=3.6;function Ch(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return Ph[e]??Ph.akira}const L1={pai:50,sarah:55,lau:65,kage:65,jacky:70,akira:75,wolf:95,dural:100,jeffry:110},D1=9.80001/60*oe;function xr(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return L1[e]??75}function Za(s){const t=Math.hypot(s.vx,s.vz);if(t<=1e-6){s.vx=0,s.vz=0;return}const e=xr(s.fighterId)*D1;if(t<=e)s.vx=0,s.vz=0;else{const i=1-e/t;s.vx*=i,s.vz*=i}}const Ih={akira:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},pai:{shortDmg:14,shortBackDmg:14,hasShortBack:!1,highDmg:30,highFwdDmg:30,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},lau:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},wolf:{shortDmg:22,shortBackDmg:22,hasShortBack:!1,highDmg:36,highFwdDmg:50,highBackDmg:48,highFwdEndsGrounded:!0,hasHighFwd:!0,hasUpKCmd36:!1},jeffry:{shortDmg:22,shortBackDmg:22,hasShortBack:!1,highDmg:36,highFwdDmg:50,highBackDmg:48,highFwdEndsGrounded:!0,hasHighFwd:!0,hasUpKCmd36:!0},kage:{shortDmg:14,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},sarah:{shortDmg:14,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!0},jacky:{shortDmg:18,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!0},dural:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:30,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!1,hasUpKCmd36:!0}};function qs(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return Ih[e]??Ih.akira}const Lh=1.05,F1=1.1,ps=[["torso",.24,-.01,-.13,.124,"core"],["torso",.24,-.01,.13,.124,"core"],["pelvis",.03,0,-.15,.128,"core"],["shoulderR",0,.01,-.01,.08,"arm"],["shoulderR",.19,.01,-.01,.06,"arm"],["elbowR",.02,-.01,.01,.08,"arm"],["elbowR",.16,-.01,.01,.06,"arm"],["wristR",.09,-.01,0,.07,"arm"],["shoulderL",0,.01,.01,.08,"arm"],["shoulderL",.19,.01,.01,.06,"arm"],["elbowL",.02,-.01,-.01,.08,"arm"],["elbowL",.16,-.01,-.01,.06,"arm"],["wristL",.09,-.01,0,.07,"arm"],["head",.03,.01,0,.13,"core"],["hipR",.04,-.01,0,.124,"leg"],["hipR",.23,-.03,-.01,.117,"leg"],["hipR",.41,-.03,-.01,.105,"leg"],["kneeR",.06,-.01,-.01,.115,"leg"],["kneeR",.24,-.01,0,.095,"leg"],["kneeR",.38,-.01,0,.085,"leg"],["ankleR",0,-.06,-.03,.08,"leg"],["ankleR",0,-.08,-.19,.069,"leg"],["hipL",.04,-.01,0,.124,"leg"],["hipL",.23,-.03,.01,.117,"leg"],["hipL",.41,-.03,.01,.105,"leg"],["kneeL",.06,-.01,.01,.115,"leg"],["kneeL",.24,-.01,0,.095,"leg"],["kneeL",.38,-.01,0,.085,"leg"],["ankleL",0,-.06,-.03,.08,"leg"],["ankleL",0,-.08,-.19,.069,"leg"]],vn={0:[],1:[3,4],2:[8,9],3:[5,6],4:[10,11],5:[7,5,6],6:[12,10,11],7:[17,18,19],8:[25,26,27],9:[17,18,19,20,21],10:[25,26,27,28,29],11:[20,21],12:[28,29],13:[7,12],14:[14,15,16,17,18,19,20,21],15:[22,23,24,25,26,27,28,29],16:[0,1],17:[2],18:[13],19:[0,1,2],20:[0,1,13],21:[20,21,28,29],22:[3,4,5,6],23:[8,9,10,11],24:[0,1,3,4,5,6],25:[0,1,8,9,10,11],26:[3,4,5,6,7],27:[8,9,10,11,12],28:[20,21,28,29,17,18,19,25,26,27]},Dh=[[8192,1],[12288,1.5],[8192,.6],[9216,.8]],B1={1:170,3:166,5:176,6:173,7:170,8:172,9:188,10:168,13:174,14:175,15:173,16:173,17:173,20:173,21:173,22:173},Xe=new B,fs=new Float32Array(90),_i=new Float32Array(90),Fh=new Uint8Array(30),Bh=new Uint8Array(30),O1={normal:60,rollFwd:80,rollBack:60,rollLeft:70,rollRight:70,midKick:72,lowKick:72},Qa=-.5,aa=160,Oh=1800,Ja=2,Ri=new B,$s=new B,Zs=new B,Qs=new B,ms=new B,Qe=new B;function tr(s,t,e){return{slot:s,fighterId:e,name:t,x:s===0?-1.22:1.22,y:0,z:0,vx:0,vy:0,vz:0,facingYaw:s===0?Math.PI*.5:-Math.PI*.5,hp:aa,maxHp:aa,trailHp:aa,wins:0,state:"idle",stateFrame:0,moveId:null,moveFrame:0,moveHasHit:!1,moveWhooshPlayed:!1,moveHitCount:0,guardBlockClipId:0,guardBlockFrames:0,guardBlockTotal:0,bufferedChain:null,nextBufferedChain:null,stunFrames:0,hitstunLow:!1,juggleCount:0,comboCount:0,comboTimer:0,invulnFrames:0,downHitTaken:!1,pounceStepX:0,pounceStepZ:0,pounceHitFrame60:0,pounceIsHigh:!1,pounceGravity:0,pounceLandedAtFrame:0,pounceHold66F:18,pounceImpact670:19,jumpDur60:0,downHitReactFrames:0,postThrowDown:!1,airLandBounce:!1,hatKnockedOff:!1,hatKnockImpulse:null,getupKind:"normal",getupHasHit:!1,queuedGetup:null,getupMashCount:0,victoryVariant:0,lastMoveLabel:""}}const ri=class ri{constructor(t="AKIRA",e="DURAL"){w(this,"p1");w(this,"p2");w(this,"phase","intro");w(this,"phaseFrame",0);w(this,"roundNumber",1);w(this,"timerFrames",Oh);w(this,"roundTimeLimitFrames",Oh);w(this,"ringHalfOverride",null);w(this,"ringOutDisabledByUser",!1);w(this,"hitstopFrames",0);w(this,"slowMoCounter",0);w(this,"ringHalfExtent",5.72);w(this,"ringOutEnabled",!0);w(this,"difficulty","normal");w(this,"autoTestLongDown",!1);w(this,"bannerTitle","ROUND 1");w(this,"bannerSub","READY");w(this,"calloutP1","");w(this,"calloutP2","");w(this,"calloutTimerP1",0);w(this,"calloutTimerP2",0);w(this,"winnerSlot",-1);w(this,"activeThrow",null);w(this,"motionCatalog",null);w(this,"cameraShake",0);w(this,"recentBackFrames",[0,0]);w(this,"recentDownFrames",[0,0]);w(this,"recentDownBackFrames",[0,0]);w(this,"crouchHoldFrames",[0,0]);w(this,"risingFromCrouchFrames",[0,0]);w(this,"akiraKneeArmFrames",[0,0]);w(this,"recentDashBackFrames",[0,0]);w(this,"recentDashFwdFrames",[0,0]);w(this,"upHoldFrames",[0,0]);w(this,"recoveryInputBuf",[{p:!1,k:!1,thr:!1,pk:!1,kg:!1,dashFwd:!1,backstep:!1,ttl:0},{p:!1,k:!1,thr:!1,pk:!1,kg:!1,dashFwd:!1,backstep:!1,ttl:0}]);w(this,"frameSfxStartIdx",0);w(this,"pendingLandingBackKick",[!1,!1]);w(this,"tickContactKind","none");w(this,"sfxQueue",[]);w(this,"sparkQueue",[]);w(this,"aiDecisionCooldown",[0,0]);w(this,"aiAction",["idle","idle"]);w(this,"aiActionTimer",[0,0]);w(this,"aiMacroQueue",[[],[]]);w(this,"aiInput",an());w(this,"dummyInput",an());w(this,"roundWinnerSlot",-1);w(this,"roundVictoryTriggered",!1);w(this,"roundEndCause","ko");w(this,"replayEnabled",!0);w(this,"replayRing",[]);w(this,"replayClip",[]);w(this,"replaySubTick",0);w(this,"replayDone",!1);w(this,"replayP1");w(this,"replayP2");this.p1=tr(0,t,"akira"),this.p2=tr(1,e,"dural"),this.replayP1=tr(0,t,"akira"),this.replayP2=tr(1,e,"dural"),this.resetMatch(t,e,"akira","dural")}setRingBounds(t){this.ringOutDisabledByUser?(this.ringOutEnabled=!1,this.ringHalfExtent=8):this.ringHalfOverride!==null?(this.ringOutEnabled=t,this.ringHalfExtent=this.ringHalfOverride):(this.ringOutEnabled=t,this.ringHalfExtent=t?5.72:6.5)}setRoundTimeLimit(t){this.roundTimeLimitFrames=t<=0?0:Math.round(t*60),(this.phase==="fighting"||this.phase==="intro")&&(this.timerFrames=this.roundTimeLimitFrames)}setRingSizeMode(t,e=!0){if(t==="inf")this.ringOutDisabledByUser=!0,this.ringHalfOverride=8,this.ringOutEnabled=!1,this.ringHalfExtent=8;else{this.ringOutDisabledByUser=!1;const i=t==="8"?3.72:t==="12"?5.72:7.72;this.ringHalfOverride=i,this.ringOutEnabled=e,this.ringHalfExtent=i}}setDifficulty(t){this.difficulty=t}setMotionCatalog(t){this.motionCatalog=t}abortActiveThrow(){this.activeThrow=null,this.p1.activeThrowSlot=void 0,this.p2.activeThrowSlot=void 0,this.recentBackFrames=[0,0],this.recentDownFrames=[0,0]}resetMatch(t,e,i,n){t&&(this.p1.name=t),e&&(this.p2.name=e),i&&(this.p1.fighterId=i),n&&(this.p2.fighterId=n),this.p1.wins=0,this.p2.wins=0,this.roundNumber=1,this.winnerSlot=-1,this.startRound()}startRound(){const t=(e,i)=>{e.x=i===0?-1.23:1.23,e.y=0,e.z=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=i===0?Math.PI*.5:-Math.PI*.5,e.hp=aa,e.trailHp=aa,e.state="idle",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.moveHasHit=!1,e.moveHitCount=0,e.guardBlockClipId=0,e.guardBlockFrames=0,e.guardBlockTotal=0,e.bufferedChain=null,e.nextBufferedChain=null,e.stunFrames=0,e.hitstunLow=!1,e.juggleCount=0,e.comboCount=0,e.comboTimer=0,e.invulnFrames=0,e.downHitTaken=!1,e.downHitReactFrames=0,e.postThrowDown=!1,e.airLandBounce=!1,e.hatKnockedOff=!1,e.hatKnockImpulse=null,e.getupKind="normal",e.getupHasHit=!1,e.queuedGetup=null,e.getupMashCount=0,e.directRomMotion=void 0,e.lastMoveLabel=""};t(this.p1,0),t(this.p2,1),this.phase="intro",this.phaseFrame=0,this.roundWinnerSlot=-1,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayRing.length=0,this.replayClip.length=0,this.replaySubTick=0,this.replayDone=!1,this.timerFrames=this.roundTimeLimitFrames,this.hitstopFrames=0,this.slowMoCounter=0,this.aiDecisionCooldown=[0,0],this.aiAction=["idle","idle"],this.aiActionTimer=[0,0],this.aiMacroQueue[0].length=0,this.aiMacroQueue[1].length=0,this.activeThrow=null,this.p1.throwAttackerId=void 0,this.p2.throwAttackerId=void 0,this.recentBackFrames=[0,0],this.recentDownFrames=[0,0],this.recentDownBackFrames=[0,0],this.crouchHoldFrames=[0,0],this.risingFromCrouchFrames=[0,0],this.akiraKneeArmFrames=[0,0],this.recentDashBackFrames=[0,0],this.recentDashFwdFrames=[0,0],this.upHoldFrames=[0,0],this.pendingLandingBackKick=[!1,!1],this.clearRecoveryEdges(0),this.clearRecoveryEdges(1),this.bannerTitle=`ROUND ${this.roundNumber}`,this.bannerSub="READY",this.calloutP1="",this.calloutP2="",this.calloutTimerP1=0,this.calloutTimerP2=0,this.cameraShake=0,this.sfxQueue.push({kind:"roundStart",roundNumber:this.roundNumber})}consumeSfx(){if(this.sfxQueue.length===0)return[];const t=this.sfxQueue.slice();return this.sfxQueue.length=0,t}consumeSparks(){if(this.sparkQueue.length===0)return[];const t=this.sparkQueue.slice();return this.sparkQueue.length=0,t}step(t,e,i,n){this.frameSfxStartIdx=this.sfxQueue.length,this.cameraShake*=.84,this.cameraShake<.002&&(this.cameraShake=0);for(const l of[this.p1,this.p2])l.trailHp>l.hp?l.trailHp=Math.max(l.hp,l.trailHp-1.15):l.trailHp=l.hp,l.comboTimer>0&&(l.comboTimer--,l.comboTimer===0&&(l.comboCount=0)),l.invulnFrames>0&&l.invulnFrames--;if(this.calloutTimerP1>0&&--this.calloutTimerP1===0&&(this.calloutP1=""),this.calloutTimerP2>0&&--this.calloutTimerP2===0&&(this.calloutP2=""),this.phase==="fighting"&&this.hitstopFrames>0){this.bufferComboInput(this.p1,t),this.difficulty==="human"&&this.bufferComboInput(this.p2,e),this.hitstopFrames--;return}if(this.phaseFrame++,this.phase==="intro"){this.phaseFrame===56?(this.bannerTitle="GO!",this.bannerSub="",this.sfxQueue.push({kind:"roundGo"})):this.phaseFrame>=76&&(this.phase="fighting",this.phaseFrame=0,this.bannerTitle="",this.bannerSub=""),this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1);return}if(this.phase==="replay"){if(this.replayClip.length===0){this.replayDone=!0,this.phase="round_end",this.phaseFrame=86,this.bannerTitle="",this.bannerSub="";return}const l=this.phaseFrame>=18&&(t.pPressed||t.kPressed||t.gPressed||t.throwPressed||e!==null&&(e.pPressed||e.kPressed||e.gPressed||e.throwPressed)),c=Math.max(0,this.replayClip.length-1)+16;if(l||this.replaySubTick>=c){this.replayDone=!0,this.phase="round_end",this.phaseFrame=86,this.bannerTitle="",this.bannerSub="";return}if(this.replaySubTick<this.replayClip.length){const h=this.replayClip[this.replaySubTick].sfx;if(h&&h.length>0)for(let d=0;d<h.length;d++)this.sfxQueue.push(h[d])}this.replaySubTick++;return}if(this.phase==="round_end"){if(this.activeThrow)this.stepActiveThrow();else if(this.roundEndCause==="ko"&&!this.roundVictoryTriggered&&!this.replayDone&&this.roundWinnerSlot!==-1){const d=this.roundWinnerSlot===0?this.p1:this.p2,u=this.roundWinnerSlot===0?this.p2:this.p1,m=this.roundWinnerSlot===0?i:n,v=this.roundWinnerSlot===0?n:i,p=this.roundWinnerSlot===0?t:this.difficulty==="human"&&e?e:an();this.updateFacing(d,u),this.stepFighter(d,u,p),this.stepFighterPhysicsOnly(u),this.resolveBodyCollision(),this.checkAttackHit(d,u,m,v)}else this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2);!this.replayDone&&this.roundEndCause!=="timeover"&&this.phaseFrame<=80&&this.recordReplayFrame();const c=this.roundEndCause==="ko"&&this.roundWinnerSlot!==-1&&(this.activeThrow!==null||(this.roundWinnerSlot===0?this.p1:this.p2).state==="attack"||(this.roundWinnerSlot===0?this.p1:this.p2).state==="jump")?128:90;if(!this.replayDone&&this.replayEnabled&&!this.autoTestLongDown&&this.roundEndCause!=="timeover"&&this.phaseFrame>=c){const d=Math.min(130,this.replayRing.length);if(d>=16){this.replayClip=this.replayRing.slice(this.replayRing.length-d),this.replaySubTick=0,this.phase="replay",this.phaseFrame=0,this.bannerTitle="",this.bannerSub="";return}this.replayDone=!0}const h=this.replayDone||!this.replayEnabled||this.autoTestLongDown||this.roundEndCause==="timeover";if(h&&!this.roundVictoryTriggered&&this.roundWinnerSlot!==-1){const d=this.roundWinnerSlot===0?this.p1:this.p2,u=d.state!=="attack"&&d.state!=="throw_exec"&&d.y<=.01;(this.phaseFrame>=44&&u||this.phaseFrame>=84)&&(this.roundVictoryTriggered=!0,d.state="victory",d.stateFrame=0,d.moveId=null,d.victoryVariant=(d.victoryVariant+1)%3,d.vx=0,d.vz=0,this.sfxQueue.push({kind:"victory",fighterId:d.fighterId,victoryVariant:d.victoryVariant}))}if(h&&this.phaseFrame>=188)if(this.p1.wins>=Ja||this.p2.wins>=Ja){this.phase="match_end",this.phaseFrame=0;const d=this.p1.wins>=Ja?this.p1:this.p2;this.winnerSlot=d.slot,this.bannerTitle=`${d.name} WINS`,this.bannerSub="",d.state!=="victory"&&(d.state="victory",d.stateFrame=0,this.sfxQueue.push({kind:"victory",fighterId:d.fighterId,victoryVariant:d.victoryVariant}))}else this.roundNumber++,this.startRound();return}if(this.phase==="match_end"){if(!this.bannerTitle){const l=this.winnerSlot===0?this.p1:this.winnerSlot===1?this.p2:this.p1.wins>=this.p2.wins?this.p1:this.p2;this.bannerTitle=`${l.name} WINS`}this.p1.stateFrame++,this.p2.stateFrame++,this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2);return}if(this.roundTimeLimitFrames>0&&this.timerFrames>0&&(this.timerFrames--,this.timerFrames===0)){this.resolveTimeOver();return}if(this.activeThrow){const l=this.activeThrow,c=l.attackerSlot===0?t:this.difficulty==="human"&&e?e:null;c&&(c.up?this.upHoldFrames[l.attackerSlot]=Math.min(60,this.upHoldFrames[l.attackerSlot]+1):this.upHoldFrames[l.attackerSlot]=0,l.duration60-l.frame<=8&&this.captureRecoveryEdges(l.attackerSlot,c)),this.stepActiveThrow(),this.recordReplayFrame();return}const a=this.difficulty==="dummy"||this.difficulty.startsWith("debug_");let r;if(a)if(this.p2.hp<50&&(this.p2.hp=100),this.difficulty==="debug_down")this.p2.state!=="knockdown"&&this.p2.state!=="ko"?(this.p2.state="knockdown",this.p2.stateFrame=25,this.p2.y=0,this.p2.vy=0,this.p2.vx=0,this.p2.vz=0,this.p2.postThrowDown=!0,this.p2.downHitTaken=!1,this.p2.downHitReactFrames=0):this.p2.downHitReactFrames===0&&this.p2.stateFrame>=68&&(this.p2.stateFrame=25,this.p2.downHitTaken=!1),r=this.dummyInput;else if(this.difficulty==="debug_guard_high")r={...this.dummyInput,g:!0};else if(this.difficulty==="debug_crouch")r={...this.dummyInput,down:!0};else if(this.difficulty==="debug_guard_low")r={...this.dummyInput,down:!0,g:!0};else if(this.difficulty==="debug_punch"){const l=this.timerFrames%45===1;r={...this.dummyInput,p:l,pPressed:l}}else if(this.difficulty==="debug_kick"){const l=this.timerFrames%55===1;r={...this.dummyInput,k:l,kPressed:l}}else r=this.dummyInput;else this.difficulty==="human"&&e?r=e:r=this.computeCpuInput(this.p2,this.p1);if(this.stepFighter(this.p1,this.p2,t),this.activeThrow){this.recordReplayFrame();return}if(this.stepFighter(this.p2,this.p1,r),this.activeThrow){this.recordReplayFrame();return}this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1);const o=()=>{i&&(i.root.position.set(this.p1.x,this.p1.y,this.p1.z),i.root.rotation.y=this.p1.facingYaw,i.root.updateMatrixWorld(!0)),n&&(n.root.position.set(this.p2.x,this.p2.y,this.p2.z),n.root.rotation.y=this.p2.facingYaw,n.root.updateMatrixWorld(!0))};if(this.tickContactKind="none",o(),this.checkAttackHit(this.p1,this.p2,i,n),this.phase==="fighting"&&this.checkAttackHit(this.p2,this.p1,n,i),this.phase!=="fighting"){this.recordReplayFrame();return}this.resolveBodyCollision(i,n),this.checkRingOut(),this.recordReplayFrame()}updateFacing(t,e){const i=t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch"||t.state==="guard_high"||t.state==="guard_low",n=t.state==="attack"&&t.moveFrame<=10;if(!i&&!n)return;const a=e.x-t.x,r=e.z-t.z;if(a*a+r*r<=1e-4)return;let l=Math.atan2(a,r)-t.facingYaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;if(n){if(Math.abs(l)>ri.V60_TRACK_CONE_RAD)return;const c=ri.V60_TURN_TRACK_60HZ;t.facingYaw+=Math.abs(l)>c?Math.sign(l)*c:l}else{const c=ri.V60_TURN_NORMAL_60HZ;t.facingYaw+=Math.abs(l)>c?Math.sign(l)*c:l}}isOpponentDownTargetable(t,e=.45){if(t.state==="knockdown"||t.state==="ko")return!0;if(t.state==="getup"){const i=t.getupKind??"normal";return i==="normal"?t.stateFrame<40:i==="midKick"||i==="lowKick"?t.stateFrame<24:t.stateFrame<12}return t.state==="juggle"&&t.y<e&&t.vy<=0}captureRecoveryEdges(t,e){const i=this.recoveryInputBuf[t];let n=!1;e.pPressed&&(i.p=!0,n=!0),e.kPressed&&(i.k=!0,n=!0),e.throwPressed&&(i.thr=!0,n=!0),e.pkPressed&&(i.pk=!0,n=!0),e.kgPressed&&(i.kg=!0,n=!0),e.dashFwdPressed&&(i.dashFwd=!0,n=!0),e.backstepPressed&&(i.backstep=!0,n=!0),n&&(i.ttl=6)}clearRecoveryEdges(t){const e=this.recoveryInputBuf[t];e.p=!1,e.k=!1,e.thr=!1,e.pk=!1,e.kg=!1,e.dashFwd=!1,e.backstep=!1,e.ttl=0}decayRecoveryEdges(t){const e=this.recoveryInputBuf[t];e.ttl>0&&(e.ttl--,e.ttl===0&&this.clearRecoveryEdges(t))}stepFighter(t,e,i){var g;if(t.state==="throw_exec"||t.state==="thrown")return;t.stateFrame++;const n=t.slot,a=t.fighterId.replace(/-2p$/,""),r=a.startsWith("akira")?"akira":a;if(this.decayRecoveryEdges(n),i.up?this.upHoldFrames[n]=Math.min(60,this.upHoldFrames[n]+1):this.upHoldFrames[n]=0,i.back?this.recentBackFrames[n]=28:this.recentBackFrames[n]>0&&this.recentBackFrames[n]--,i.down?(this.recentDownFrames[n]=20,this.crouchHoldFrames[n]=Math.min(60,this.crouchHoldFrames[n]+1),this.crouchHoldFrames[n]>=8&&(this.risingFromCrouchFrames[n]=18)):(this.recentDownFrames[n]>0&&this.recentDownFrames[n]--,this.crouchHoldFrames[n]=0,this.risingFromCrouchFrames[n]>0&&this.risingFromCrouchFrames[n]--),i.down&&i.back?this.recentDownBackFrames[n]=22:this.recentDownBackFrames[n]>0&&this.recentDownBackFrames[n]--,this.recentDashBackFrames[n]>0&&this.recentDashBackFrames[n]--,i.dashFwdPressed?(this.recentDashFwdFrames[n]=14,this.recentBackFrames[n]>0&&(this.recentDashBackFrames[n]=24)):this.recentDashFwdFrames[n]>0&&this.recentDashFwdFrames[n]--,this.akiraKneeArmFrames[n]>0&&(this.akiraKneeArmFrames[n]--,r==="akira"&&!i.g&&t.y<=.01&&(t.state==="idle"||t.state==="dash_fwd"||t.state==="guard_high"||t.state==="walk_fwd")&&(this.akiraKneeArmFrames[n]=0,Math.hypot(e.x-t.x,e.z-t.z)<=1.5))){this.startAttack(t,"sigKG");return}const o=Math.sin(t.facingYaw),l=Math.cos(t.facingYaw);if(t.state!=="knockdown"&&(t.y>0||t.vy>0||t.state==="jump"||t.state==="juggle")){if(t.state==="jump"){if(t.stateFrame<=6&&i.back&&i.kPressed&&sa(t.fighterId)){t.y=0,t.vy=0,t.vx=0,t.vz=0,this.startAttack(t,"somersault");return}if(t.stateFrame<=4&&i.up&&!i.forward&&!i.back&&i.kPressed&&qs(t.fighterId).hasUpKCmd36){t.y=0,t.vy=0,t.vx=0,t.vz=0,this.startAttack(t,"sigKG");return}i.up&&t.stateFrame>=2&&(t.jumpDur60=r==="kage"?44:36);const x=this.recoveryInputBuf[n],E=i.pPressed||x.ttl>0&&x.p&&t.jumpDur60>=36,T=t.jumpDur60>=36,P=T?34:22,R=this.isOpponentDownTargetable(e,T?1.15:.45)&&!e.downHitTaken;if(t.stateFrame<=P&&E&&R&&Math.hypot(e.x-t.x,e.z-t.z)<6.5){this.clearRecoveryEdges(n);const b=T?Math.max(t.y,.72):0;this.startPounceAttack(t,e,b);return}if(t.jumpDur60>=36&&t.vy<=0&&i.back&&i.k&&(this.pendingLandingBackKick[n]=!0),i.kPressed||t.jumpDur60>=36&&t.vy<=0&&i.back&&i.k&&t.y<=.72){const b=qs(t.fighterId),_=t.vx*o+t.vz*l,A=Math.hypot(e.x-t.x,e.z-t.z);t.jumpDur60<36?t.jumpAttackKind=_<-.5&&b.hasShortBack?"shortBack":"short":t.vy>0?t.jumpAttackKind=_>.5&&A>=3&&b.hasHighFwd?"highFwd":"highRise":i.back?(t.jumpAttackKind="highBack",this.pendingLandingBackKick[n]=!1):i.forward&&b.hasHighFwd?t.jumpAttackKind="highFwd":t.jumpAttackKind=t.y>.65?"highMid":"highLow",this.startAttack(t,"jk")}else i.pPressed&&(t.jumpAttackKind=t.jumpDur60<36?"short":"highRise",this.startAttack(t,"jp"))}else if(t.state==="attack"&&t.moveId){t.moveFrame++;const x=bn(t.fighterId,t.moveId);this.emitMoveWhooshIfDue(t,x),t.moveId!=="pounce"&&t.moveId!=="jk"&&t.moveFrame>=x.total60&&(t.state="jump",t.moveId=null,t.stateFrame=0),t.moveId==="pounce"&&(t.moveFrame<=t.pounceHitFrame60?(t.x+=t.pounceStepX,t.z+=t.pounceStepZ):(t.pounceStepX=0,t.pounceStepZ=0),t.vx=0,t.vz=0)}const f=t.state==="attack"&&t.moveId==="pounce"&&t.pounceGravity<0?t.pounceGravity:t.state==="juggle"?C1:$a;t.vy+=f*oe,t.x+=t.vx*oe,t.y+=t.vy*oe,t.z+=t.vz*oe;const y=this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent),M=y?Qa:0;if(t.y<=M&&t.vy<=0)if(t.y=M,t.vy=0,t.state==="juggle")t.state="knockdown",t.stateFrame=0,t.downHitTaken=!1,t.postThrowDown=!1,t.airLandBounce=!0,this.dropHeadgearOnKnockdown(t,t.vx*.45,3.4,t.vz*.45),t.vx*=.58,t.vz*=.58,t.juggleCount=0,y?this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!0}):(this.cameraShake=Math.max(this.cameraShake,.045),this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!1}));else if(t.state==="attack"&&t.moveId==="pounce")t.pounceIsHigh&&t.pounceLandedAtFrame===0&&(t.pounceLandedAtFrame=Math.max(1,t.moveFrame)),t.pounceGravity=0,t.vx=0,t.vz=0;else if(t.state==="jump"&&this.pendingLandingBackKick[n])this.pendingLandingBackKick[n]=!1,t.jumpAttackKind="highBack",t.vx=0,t.vz=0,this.startAttack(t,"jk");else if(t.state==="attack"&&t.moveId==="jk"&&t.jumpAttackKind==="highBack"&&t.moveFrame<44)t.vx=0,t.vz=0;else{this.pendingLandingBackKick[n]=!1;const x=t.state==="attack"&&t.moveId==="jk"&&t.jumpAttackKind==="highFwd"&&qs(t.fighterId).highFwdEndsGrounded;t.state=x?"getup":"idle",x&&(t.getupKind="normal"),t.moveId=null,t.jumpAttackKind=void 0,t.stateFrame=0,t.vx=0,t.vz=0}return}if((t.state==="guard_high"||t.state==="guard_low")&&t.stunFrames>0){t.x+=t.vx*oe,t.z+=t.vz*oe,Za(t),t.stunFrames--,t.guardBlockFrames>0&&t.guardBlockFrames--,t.stunFrames<=8&&this.captureRecoveryEdges(n,i),t.stunFrames<=0&&(t.vx=0,t.vz=0,i.g||(t.state="idle",t.stateFrame=0,t.guardBlockFrames=0));return}if(t.guardBlockFrames>0&&t.guardBlockFrames--,t.state==="hitstun"){t.x+=t.vx*oe,t.z+=t.vz*oe,Za(t),t.stunFrames--,t.stunFrames<=8&&this.captureRecoveryEdges(n,i),t.stunFrames<=0&&(t.state="idle",t.stateFrame=0,t.vx=0,t.vz=0);return}if(t.state==="knockdown"){t.x+=t.vx*oe,t.z+=t.vz*oe,Za(t),(t.y>0||t.vy>0)&&(t.vy+=$a*oe,t.y+=t.vy*oe,t.y<=0&&t.vy<=0&&(t.y=0,t.vy=0,this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)?this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!0}):this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!1}))),t.downHitReactFrames>0&&t.downHitReactFrames--;const f=this.autoTestLongDown&&t.slot===1,y=!f&&(i.pPressed||i.kPressed||i.gPressed);f||(i.kPressed?(t.getupMashCount++,t.getupMashCount>=3&&(t.queuedGetup=i.down?"lowKick":"midKick")):i.gPressed||i.up?t.queuedGetup||(t.queuedGetup=t.z>=0?"rollLeft":"rollRight"):i.dashFwdPressed||i.forward?t.queuedGetup||(t.queuedGetup="rollFwd"):(i.backstepPressed||i.back)&&(t.queuedGetup||(t.queuedGetup="rollBack")),y&&(t.stateFrame+=2));const M=t.postThrowDown||t.airLandBounce,x=f?240:M?76:96,E=M?44:60,T=!f&&(t.queuedGetup==="rollFwd"||t.queuedGetup==="rollBack"||t.queuedGetup==="rollLeft"||t.queuedGetup==="rollRight")&&t.stateFrame>=E&&(i.gPressed||i.dashFwdPressed||i.backstepPressed),P=!f&&(t.queuedGetup==="midKick"||t.queuedGetup==="lowKick")&&t.getupMashCount>=3&&t.stateFrame>=E&&(i.kPressed||i.pPressed);if(t.downHitReactFrames===0&&(T||P||t.stateFrame>=x)){const R=t.queuedGetup??"normal";t.state="getup",t.stateFrame=0,t.getupKind=R,t.getupHasHit=!1,t.queuedGetup=null,t.getupMashCount=0,t.postThrowDown=!1,t.airLandBounce=!1,t.downHitReactFrames=0,t.y=0,t.vy=0,t.vx=0,t.vz=0,t.invulnFrames=0,R==="rollFwd"?(t.lastMoveLabel="Wake-Up Forward Roll (B1#136)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):R==="rollBack"?(t.lastMoveLabel="Wake-Up Back Roll (B1#128)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):R==="rollLeft"||R==="rollRight"?(t.lastMoveLabel=R==="rollLeft"?"Wake-Up Left Roll (B1#93)":"Wake-Up Right Roll (B1#92)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):R==="midKick"?t.lastMoveLabel="Wake-Up Mid Kick (B1#119)":R==="lowKick"&&(t.lastMoveLabel="Wake-Up Low Sweep (B1#115)")}return}if(t.state==="getup"){const f=t.getupKind??"normal",y=O1[f];if((f==="midKick"||f==="lowKick")&&(t.stateFrame===26&&this.sfxQueue.push({kind:"whoosh",whooshTier:"heavy"}),!t.getupHasHit&&t.stateFrame>=36&&t.stateFrame<=(f==="midKick"?42:40))){const x=e.x-t.x,E=e.z-t.z,T=Math.hypot(x,E),P=T>.01?(x*Math.sin(t.facingYaw)+E*Math.cos(t.facingYaw))/T:1;if(e.invulnFrames<=0&&e.state!=="knockdown"&&e.state!=="ko"&&e.state!=="ringout"&&e.y<(f==="lowKick"?.35:1)&&T<=1.25&&P>=.1){t.getupHasHit=!0;const b=Math.sin(t.facingYaw),_=Math.cos(t.facingYaw);if(e.y<=.05&&(f==="midKick"&&e.state==="guard_high"||f==="lowKick"&&e.state==="guard_low")){const L=Math.sqrt(.5333328)*.3,F=1+.6*(xr(e.fighterId)*.0166667-1),O=Math.sqrt(2*L/(60*F))*30;e.vx=b*O,e.vz=_*O,e.stunFrames=(Math.floor(16/3)+3)*2,e.guardBlockClipId=f==="lowKick"?175:173,e.guardBlockTotal=20,e.guardBlockFrames=20,this.tickContactKind="guard",this.sfxQueue.push({kind:"guard"})}else{const L=e.state==="attack",I=L?22:16;e.hp=Math.max(0,e.hp-I),this.cameraShake=Math.max(this.cameraShake,.065),e.hp<=0?(e.state="juggle",e.stateFrame=0,e.vx=b*2.8,e.vz=_*2.8,e.vy=3.8,L&&this.sfxQueue.push({kind:"hitCounter"}),this.triggerKo(t,e)):(this.sfxQueue.push({kind:L?"hitCounter":"hitHeavy"}),f==="lowKick"||L?(e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.vx=b*1.9,e.vz=_*1.9):(e.state="hitstun",e.stateFrame=0,e.stunFrames=18,e.hitstunLow=!1,e.vx=b*2.4,e.vz=_*2.4))}}}if(f==="rollFwd"||f==="rollBack"||f==="rollLeft"||f==="rollRight"){const x=Math.cos(t.facingYaw),E=Math.sin(t.facingYaw),T=f==="rollLeft"?1.18:f==="rollRight"?-1.19:0,P=f==="rollFwd"?2.05:f==="rollBack"?-1.08:.38,R=T/y,b=P/y;let _=-R*x+b*E,A=R*E+b*x;if(f==="rollFwd"&&Math.abs(e.y-t.y)<.95){const L=t.x+_,I=t.z+A,F=Math.hypot(e.x-t.x,e.z-t.z),O=Math.hypot(e.x-L,e.z-I);O<Lh&&O<F&&(_=0,A=0)}if(t.x+=_,t.z+=A,!this.ringOutEnabled){const L=this.ringHalfExtent-.12;t.x=Math.max(-L,Math.min(L,t.x)),t.z=Math.max(-L,Math.min(L,t.z))}}y-t.stateFrame<=8&&this.captureRecoveryEdges(n,i),t.stateFrame>=y&&(t.state="idle",t.stateFrame=0,t.getupKind="normal",t.getupHasHit=!1,t.downHitTaken=!1,t.vx=0,t.vz=0);return}if(t.state==="dash_fwd"){const f=e.x-t.x,y=e.z-t.z,M=Math.hypot(f,y),x=Math.sin(t.facingYaw),E=Math.cos(t.facingYaw);if(i.forward&&M>1.22&&t.stateFrame>=10?(t.vx=x*Ah,t.vz=E*Ah):(t.vx*=.92,t.vz*=.92),t.x+=t.vx*oe,t.z+=t.vz*oe,i.pkPressed||i.pPressed&&i.k||i.kPressed&&i.p){if(r==="akira"){if(this.recentDashBackFrames[n]>0||this.recentBackFrames[n]>0){this.recentDashBackFrames[n]=0,this.recentBackFrames[n]=0,this.startAttack(t,"bp");return}this.startAttack(t,"spP");return}this.startAttack(t,"sigPK");return}if(i.kgPressed||i.kPressed&&i.g||i.gPressed&&i.k){if(r==="akira"){if(Math.hypot(e.x-t.x,e.z-t.z)<=1.5){if(!i.g){this.startAttack(t,"sigKG");return}this.akiraKneeArmFrames[n]=8,t.vx=0,t.vz=0,t.state="guard_high";return}t.vx=0,t.vz=0,t.state="guard_high";return}this.startAttack(t,"sigKG");return}if(i.g){t.state=i.down?"guard_low":"guard_high",t.stateFrame=0,t.vx=0,t.vz=0;return}if(i.throwPressed){const T=this.resolveThrowMove(t.fighterId,t.slot,i,!1);if(T&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,T);return}}if(i.pPressed){this.startAttack(t,"dashP");return}if(i.kPressed){this.startAttack(t,"dashK");return}t.stateFrame>=14&&(!i.forward||M<=1.22)&&(t.state="idle",t.stateFrame=0);return}if(t.state==="backstep"){t.x+=t.vx*oe,t.z+=t.vz*oe,t.vx*=.9,t.vz*=.9,20-t.stateFrame<=6&&this.captureRecoveryEdges(n,i),t.stateFrame>=20&&(t.state="idle",t.stateFrame=0);return}if(t.state==="attack"&&t.moveId){t.moveFrame++;const f=yn[t.moveId],y=bn(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,y),r==="akira"&&t.moveId==="k"&&t.moveFrame<y.startup60&&i.gPressed){t.state=i.down?"guard_low":"guard_high",t.moveId=null,t.moveFrame=0,t.stateFrame=0,t.vx=0,t.vz=0;return}if((t.moveId==="p1"||t.moveId==="fp"||t.moveId==="bp"||t.moveId==="cp"||t.moveId==="dfP"||t.moveId==="k"||t.moveId==="fk"||t.moveId==="bk"||t.moveId==="ck"||t.moveId==="dfK")&&r!=="akira"){const E=t.moveFrame<=6?this.resolveThrowMove(t.fighterId,t.slot,i,!0):null;if(E&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,E);return}if(t.moveFrame<=4&&(i.pkPressed||i.p&&i.k)){this.startAttack(t,"sigPK");return}if(t.moveFrame<=4&&(i.kgPressed||i.k&&i.g)){this.startAttack(t,i.down&&br(t.fighterId)?"lowKG":"sigKG");return}}if(t.moveFrame>=1&&t.moveFrame<=y.total60&&this.bufferComboInput(t,i),t.bufferedChain&&t.moveFrame>=y.chain60){const E=t.bufferedChain,T=t.nextBufferedChain??null;this.startAttack(t,E,T);return}t.moveId==="pounce"?(t.moveFrame<=t.pounceHitFrame60?(t.x+=t.pounceStepX,t.z+=t.pounceStepZ):(t.pounceStepX=0,t.pounceStepZ=0),t.vx=0,t.vz=0):this.applyAttackRootAdvance(t,f,y,o,l,1);const x=this.getPounceEndFrame60(t,y.total60);if(!t.bufferedChain&&x-t.moveFrame<=8&&this.captureRecoveryEdges(n,i),t.moveFrame>=x){const E=t.moveId;(g=vs(t.fighterId,E))!=null&&g.endsGrounded?(t.state="getup",t.getupKind="normal",t.downHitTaken=!1,t.moveId=null,t.stateFrame=0,t.vx=0,t.vz=0):(t.state="idle",t.moveId=null,t.stateFrame=0)}return}const c=this.recoveryInputBuf[n],h=c.ttl>0?{...i,pPressed:i.pPressed||c.p,kPressed:i.kPressed||c.k,throwPressed:i.throwPressed||c.thr,pkPressed:i.pkPressed||c.pk,kgPressed:i.kgPressed||c.kg,dashFwdPressed:i.dashFwdPressed||c.dashFwd,backstepPressed:i.backstepPressed||c.backstep}:i;h.dashFwdPressed&&(this.recentDashFwdFrames[n]=Math.max(this.recentDashFwdFrames[n],14));const d=h.dashFwdPressed||this.recentDashFwdFrames[n]>0;if(r==="akira"){const f=e.state==="guard_high"||e.state==="guard_low",y=e.y<=.25&&Math.hypot(e.x-t.x,e.z-t.z)<=1.5,M=h.pkPressed||h.pPressed&&h.k||h.kPressed&&h.p,x=t.state==="guard_high"||t.state==="guard_low",E=h.kgPressed||h.kPressed&&h.gPressed||h.gPressed&&h.k||h.kPressed&&h.g&&!x;if(M&&h.down&&h.forward&&this.recentBackFrames[n]>0&&f&&y&&!this.activeThrow){this.recentBackFrames[n]=0,this.startSynchronizedThrow(t,e,"throwB");return}if(h.pPressed&&!h.k&&!h.g&&h.forward&&!h.down&&this.recentDownBackFrames[n]>0&&f&&y&&!this.activeThrow){this.recentDownBackFrames[n]=0,this.startSynchronizedThrow(t,e,"throwBF");return}if(h.pPressed&&!h.k&&!h.g&&h.back&&!h.down&&f&&y&&!this.activeThrow){this.startSynchronizedThrow(t,e,"throw");return}if(M){if(!h.down&&(d||h.forward)&&(this.recentDashBackFrames[n]>0||this.recentBackFrames[n]>0)){this.recentBackFrames[n]=0,this.recentDashBackFrames[n]=0,this.recentDashFwdFrames[n]=0,this.startAttack(t,"bp");return}if(d&&!h.down){this.recentDashFwdFrames[n]=0,this.startAttack(t,"spP");return}}if(E&&d){if(this.recentDashFwdFrames[n]=0,Math.hypot(e.x-t.x,e.z-t.z)<=1.5){if(!h.g){this.startAttack(t,"sigKG");return}this.akiraKneeArmFrames[n]=8}t.vx=0,t.vz=0,t.state="guard_high";return}if(d&&h.pPressed&&!h.k){this.recentDashFwdFrames[n]=0,this.startAttack(t,"dashP");return}if(d&&h.kPressed&&!h.p){this.recentDashFwdFrames[n]=0,this.startAttack(t,"dashK");return}if(h.pPressed&&!h.k&&h.forward&&!h.down&&this.risingFromCrouchFrames[n]>0){this.risingFromCrouchFrames[n]=0,this.startAttack(t,"dfP");return}}const u=h.throwPressed||h.pPressed&&h.g||h.gPressed&&h.p;if(d&&h.pPressed&&!h.k&&!h.throwPressed&&r!=="akira"){this.recentDashFwdFrames[n]=0,this.startAttack(t,"dashP");return}const m=this.resolveThrowMove(t.fighterId,t.slot,h,!1);if(m){if(this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,m);return}if(u){this.clearRecoveryEdges(n),t.vx=0,t.vz=0,t.state=h.g?h.down?"guard_low":"guard_high":"idle";return}}if(u){this.clearRecoveryEdges(n),t.vx=0,t.vz=0,t.state=h.g?h.down?"guard_low":"guard_high":"idle";return}const v=h.up&&this.upHoldFrames[n]>=3;if(this.isOpponentDownTargetable(e,v?1.15:.45)&&!e.downHitTaken){const f=Math.hypot(e.x-t.x,e.z-t.z);if(h.pPressed&&h.up&&f<6.5){this.startPounceAttack(t,e,v?.72:0);return}if(Cr(t.fighterId)&&(e.state==="knockdown"||e.state==="getup"&&(e.getupKind??"normal")==="normal"&&e.stateFrame<40)&&h.pPressed&&!h.g&&(h.down||f<1.38)){this.startAttack(t,"lowDown");return}}if(h.pkPressed||h.pPressed&&h.k||h.kPressed&&h.p){if(r==="akira"){this.startAttack(t,"p1");return}this.startAttack(t,"sigPK");return}if(h.kgPressed||h.kPressed&&h.g||h.gPressed&&h.k){if(r==="akira"){this.clearRecoveryEdges(n),t.vx=0,t.vz=0,t.state=h.down?"guard_low":"guard_high";return}this.startAttack(t,h.down&&br(t.fighterId)?"lowKG":"sigKG");return}if(h.pPressed){if(d&&r!=="akira"){this.recentDashFwdFrames[n]=0,this.startAttack(t,"dashP");return}if(r==="akira"){h.down&&h.forward?this.startAttack(t,"dfP"):h.forward&&this.risingFromCrouchFrames[n]>0?(this.risingFromCrouchFrames[n]=0,this.startAttack(t,"dfP")):h.down?this.startAttack(t,"cp"):h.forward?this.startAttack(t,"fp"):this.startAttack(t,"p1");return}h.down&&h.forward?this.startAttack(t,"dfP"):h.down?this.startAttack(t,"cp"):h.forward?this.startAttack(t,"fp"):h.back?this.startAttack(t,"bp"):this.startAttack(t,"p1");return}if(h.kPressed){if(d&&r!=="akira"){this.recentDashFwdFrames[n]=0,this.startAttack(t,"dashK");return}if(r==="akira"){h.down&&h.forward?this.startAttack(t,"dfK"):h.down?this.startAttack(t,"ck"):this.startAttack(t,"k");return}h.up&&h.back&&sa(t.fighterId)?this.startAttack(t,"somersault"):h.up&&!h.forward&&!h.back&&qs(t.fighterId).hasUpKCmd36?this.startAttack(t,"sigKG"):h.down&&h.forward?this.startAttack(t,"dfK"):h.down?this.startAttack(t,"ck"):h.forward?this.startAttack(t,"fk"):h.back?this.startAttack(t,"bk"):this.startAttack(t,"k");return}if(h.g){t.vx=0,t.vz=0,t.state=h.down?"guard_low":"guard_high";return}if(h.up){t.state="jump",t.stateFrame=0,t.jumpDur60=this.upHoldFrames[n]>=3?r==="kage"?44:36:0,t.vy=I1;const f=h.forward?2.85:h.back?-2.25:0;t.vx=o*f,t.vz=l*f,this.sfxQueue.push({kind:"whoosh"});return}if(h.dashFwdPressed){this.clearRecoveryEdges(n),this.recentBackFrames[n]>0&&(this.recentDashBackFrames[n]=24),t.state="dash_fwd",t.stateFrame=0,t.vx=o*Th,t.vz=l*Th;return}if(h.backstepPressed){this.clearRecoveryEdges(n),t.state="backstep",t.stateFrame=0,t.vx=-o*Rh,t.vz=-l*Rh;return}if(i.down){t.vx=0,t.vz=0,t.state="crouch";return}if(i.forward){const[f]=Ch(t.fighterId);t.state="walk_fwd",t.vx=o*f,t.vz=l*f,t.x+=t.vx*oe,t.z+=t.vz*oe;return}if(i.back){const[,f]=Ch(t.fighterId);t.state="walk_back",t.vx=-o*f,t.vz=-l*f,t.x+=t.vx*oe,t.z+=t.vz*oe;return}t.vx=0,t.vz=0,t.state!=="idle"&&(t.state="idle",t.stateFrame=0)}stepFighterPhysicsOnly(t){if(t.stateFrame++,t.state==="attack"&&t.moveId){t.moveFrame++;const e=yn[t.moveId],i=bn(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,i),t.moveId!=="pounce"&&t.y<=.01){const a=Math.sin(t.facingYaw),r=Math.cos(t.facingYaw);if(this.applyAttackRootAdvance(t,e,i,a,r,.45),!this.ringOutEnabled){const o=this.ringHalfExtent-.16;t.x=Math.max(-o,Math.min(o,t.x)),t.z=Math.max(-o,Math.min(o,t.z))}}const n=this.getPounceEndFrame60(t,i.total60);t.moveFrame>=n&&(t.state=t.y>.01?"jump":"idle",t.moveId=null,t.stateFrame=0)}else(t.state==="dash_fwd"&&t.stateFrame>=14||t.state==="backstep"&&t.stateFrame>=15||t.state==="getup"&&t.stateFrame>=22)&&(t.state="idle",t.stateFrame=0);if(t.state==="ringout"){if(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"){t.vx=0,t.vz=0,t.y=0,t.vy=0;return}t.vy+=$a*1.15*oe,t.vx*=.985,t.vz*=.985,t.x+=t.vx*oe,t.y+=t.vy*oe,t.z+=t.vz*oe;const e=this.ringHalfExtent+.95;if(Math.abs(t.x)>=Math.abs(t.z)){const i=Math.sign(t.x)||1;Math.abs(t.x)<e&&t.y<.05&&(t.x+=i*4.2*oe,Math.abs(t.x)>e&&(t.x=i*e))}else{const i=Math.sign(t.z)||1;Math.abs(t.z)<e&&t.y<.05&&(t.z+=i*4.2*oe,Math.abs(t.z)>e&&(t.z=i*e))}t.y<=Qa&&(t.y=Qa,Math.abs(t.vy)>1.8?(t.vy=-t.vy*.34,t.vx*=.48,t.vz*=.48,this.cameraShake=Math.max(this.cameraShake,.055),this.sfxQueue.push({kind:"matLand"})):(t.vy=0,t.vx*=.72,t.vz*=.72));return}if(t.y>0||t.vy!==0){t.vy+=$a*oe,t.x+=t.vx*oe,t.y+=t.vy*oe,t.z+=t.vz*oe;const i=this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)?Qa:0;t.y<=i&&(t.y=i,t.vy=0,t.vx*=.58,t.vz*=.58,t.hp<=0?(t.state="ko",t.stateFrame=0,t.postThrowDown=!1,t.airLandBounce=!0):t.state==="jump"&&(t.state="idle",t.stateFrame=0))}else t.x+=t.vx*oe,t.z+=t.vz*oe,Za(t)}canThrowOpponent(t,e){if(this.activeThrow||e.y>.25||e.state==="knockdown"||e.state==="ko"||e.state==="ringout"||e.state==="thrown"||e.state==="throw_exec"||e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck"))return!1;const i=t.fighterId.replace(/-2p$/,""),n=i==="wolf"||i==="jeffry"?1.6:1.5;return Math.hypot(e.x-t.x,e.z-t.z)<=n}resolveThrowMove(t,e,i,n){const a=t.replace(/-2p$/,""),r=a.startsWith("akira")?"akira":a;if(r==="akira")return null;const o=this.recentBackFrames[e]>0,l=this.recentDownFrames[e]>0;return!n&&(r==="wolf"||r==="dural")&&i.pPressed&&i.forward&&o&&l&&Ai(r,"throwBF")?(this.recentBackFrames[e]=0,this.recentDownFrames[e]=0,"throwBF"):!n&&(r==="jeffry"||r==="dural")&&i.down&&i.forward&&(i.pkPressed||i.pPressed&&i.k||i.kPressed&&i.p)&&Ai(r,"throwBF")?"throwBF":(n?i.throwPressed||i.p&&i.g:i.throwPressed||i.pPressed&&i.g||i.gPressed&&i.p)?i.forward&&o&&Ai(r,"throwBF")?(this.recentBackFrames[e]=0,"throwBF"):i.forward?Ai(r,"throwF")?"throwF":"throw":i.back?Ai(r,"throwB")?"throwB":"throw":r==="akira"?null:"throw":null}getMoveWhooshTier(t){switch(t){case"p1":case"p2":case"cp":case"jp":return"light";case"pppk":case"pppkLow":case"ppbpK":case"ppk":case"kk":case"bk":case"bp":case"dfP":case"dfK":case"dashP":case"dashK":case"sigPK":case"sigKG":case"somersault":case"pounce":return"heavy";default:return"medium"}}getV60MoveVoiceRow(t,e){var a;const i=t.replace(/-2p$/,""),n=i.startsWith("akira")?"akira":i;return(a=ri.V60_MOVE_VOICE_ROW[n])==null?void 0:a[e]}getV60HitSfxIdx(t,e){var a;const i=t.replace(/-2p$/,""),n=i.startsWith("akira")?"akira":i;return((a=ri.V60_MOVE_HIT_SFX_IDX[n])==null?void 0:a[e])??0}emitMoveWhooshIfDue(t,e){if(t.moveWhooshPlayed||!t.moveId)return;if(t.moveId==="throw"||t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"){if(t.moveFrame<4)return}else{const n=Math.max(1,e.startup60-5);if(t.moveFrame<n)return}t.moveWhooshPlayed=!0;const i=this.getV60MoveVoiceRow(t.fighterId,t.moveId);this.sfxQueue.push({kind:"whoosh",whooshTier:this.getMoveWhooshTier(t.moveId),fighterId:i!==void 0?t.fighterId:void 0,voiceRow:i})}sampleClipRootXZ(t,e){const i=t.frameCount;if(i<=1)return[t.channels[0]??0,t.channels[2*i]??0];const n=Math.max(0,Math.min(i-1.0001,e)),a=Math.floor(n),r=Math.min(i-1,a+1),o=n-a,l=t.channels[a]+(t.channels[r]-t.channels[a])*o,c=2*i,h=t.channels[c+a]+(t.channels[c+r]-t.channels[c+a])*o;return[l,h]}sampleClipRootXYZ(t,e){const i=t.frameCount;if(i<=1)return[t.channels[0]??0,t.channels[i]??0,t.channels[2*i]??0];const n=Math.max(0,Math.min(i-1.0001,e)),a=Math.floor(n),r=Math.min(i-1,a+1),o=n-a,l=t.channels[a]+(t.channels[r]-t.channels[a])*o,c=t.channels[i+a]+(t.channels[i+r]-t.channels[i+a])*o,h=2*i,d=t.channels[h+a]+(t.channels[h+r]-t.channels[h+a])*o;return[l,c,d]}applyAttackRootAdvance(t,e,i,n,a,r){if(t.attackUseRomRoot&&this.motionCatalog&&t.moveId){const o=Sl(this.motionCatalog,t.fighterId,t.moveId,!!t.p1IsFar);if(o){const[l,c]=this.sampleClipRootXZ(o,t.moveFrame*.5),h=l-(t.attackPrevRootX??l),d=c-(t.attackPrevRootZ??c);t.attackPrevRootX=l,t.attackPrevRootZ=c;const u=Math.cos(t.facingYaw),m=Math.sin(t.facingYaw);t.x+=-h*u+d*m,t.z+=h*m+d*u;return}}if(t.moveFrame<=i.activeEnd60&&e.lungeSpeed>0){const o=e.lungeSpeed*r*(1-t.moveFrame/(i.activeEnd60+4));t.x+=n*o*oe,t.z+=a*o*oe}}bufferComboInput(t,e){if(!e||t.state!=="attack"||!t.moveId)return;const i={down:e.down,back:e.back,up:e.up},n=a=>{if(!t.moveId)return;if(t.bufferedChain){const o=Fn(t.fighterId,t.bufferedChain,a,i);if(o){t.nextBufferedChain=o;return}}const r=Fn(t.fighterId,t.moveId,a,i);r&&(t.bufferedChain=r,t.nextBufferedChain=null)};e.pPressed&&n("p"),e.kPressed&&n("k")}startAttack(t,e,i=null){this.clearRecoveryEdges(t.slot);const n=t.state==="attack"?t.moveId:null,a=!!t.p1IsFar,r=t.attackPrevRootX??0,o=t.attackPrevRootZ??0;t.state="attack",t.stateFrame=0,t.moveId=e,t.moveFrame=0,t.moveHasHit=!1,t.moveWhooshPlayed=!1,t.moveHitCount=0,t.guardBlockFrames=0,t.bufferedChain=i,t.nextBufferedChain=null,t.lastMoveLabel=Ud(t.fighterId,e);const l=t.slot===0?this.p2:this.p1;if(t.p1IsFar=e==="p1"&&Math.hypot(l.x-t.x,l.z-t.z)>1.5,t.attackUseRomRoot=!1,t.attackPrevRootX=0,t.attackPrevRootZ=0,this.motionCatalog&&e!=="pounce"&&e!=="jp"&&e!=="jk"){const c=Sl(this.motionCatalog,t.fighterId,e,t.p1IsFar);if(c&&c.frameCount>1){const h=c.frameCount,d=2*h,u=c.channels[d];let m=u;for(let v=1;v<h;v++){const p=c.channels[d+v];p>m&&(m=p)}(m-u>=.025||e==="somersault")&&(t.attackUseRomRoot=!0,(e==="p2"&&n==="p1"&&!a||e==="p3"&&n==="p2")&&u>o?(t.attackPrevRootX=r,t.attackPrevRootZ=o):(t.attackPrevRootX=c.channels[0],t.attackPrevRootZ=u))}}}getPounceTbl(t){const e=t.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e;return ri.V60_POUNCE_208_278[i]}getPounceEndFrame60(t,e){if(t.moveId==="pounce"&&t.pounceIsHigh&&t.pounceLandedAtFrame>0){const i=this.getPounceTbl(t.fighterId),n=i?i.highDur30:Math.round(e*.5),a=t.pounceImpact670||(i?i.highImpact670:19);return t.pounceLandedAtFrame+Math.max(8,(n-a)*2)}return e}startPounceAttack(t,e,i=0){this.startAttack(t,"pounce");const n=bn(t.fighterId,"pounce"),a=i>.04;t.pounceIsHigh=a,t.pounceLandedAtFrame=0;const r=e.x-t.x,o=e.z-t.z,l=Math.hypot(r,o),c=l>.001?r/l:Math.sin(t.facingYaw),h=l>.001?o/l:Math.cos(t.facingYaw),d=e.x-c*.45,u=e.z-h*.45,m=d-t.x,v=u-t.z,p=this.getPounceTbl(t.fighterId);if(t.pounceHold66F=(p==null?void 0:p.highHold66F)??18,t.pounceImpact670=(p==null?void 0:p.highImpact670)??19,a&&p){const f=p.highG669*9.80001,y=p.high170A,M=y/30,x=y*2;t.y=i,t.vy=.5*f*M+(0-i)/M,t.pounceGravity=-f,t.pounceHitFrame60=x,t.pounceStepX=m/x,t.pounceStepZ=v/x}else{const g=p?p.shortHit30*2:n.startup60,f=Math.max(1,Math.max(n.startup60,g)-t.moveFrame+1);t.pounceHitFrame60=Math.max(n.startup60,g),t.pounceStepX=m/f,t.pounceStepZ=v/f,t.y=0,t.vy=0,t.pounceGravity=0}t.vx=0,t.vz=0,t.lastMoveLabel=a?"大ジャンプダウン攻撃 (↑+P)":"ダウン攻撃 (↑+P)",l>.15&&(t.facingYaw=Math.atan2(r,o))}resolveBodyCollision(t=null,e=null){if(this.activeThrow||this.p1.state==="ringout"||this.p2.state==="ringout"||this.p1.state==="throw_exec"||this.p2.state==="throw_exec"||this.p1.state==="thrown"||this.p2.state==="thrown"||this.p1.state==="attack"&&this.p1.moveId==="pounce"||this.p2.state==="attack"&&this.p2.moveId==="pounce"||Math.abs(this.p1.y-this.p2.y)>.65)return;const i=this.p2.x-this.p1.x,n=this.p2.z-this.p1.z,a=Math.hypot(i,n),r=Math.sin(this.p1.facingYaw),o=Math.cos(this.p1.facingYaw),l=i*r+n*o,c=l<.2,h=c?r:a>.001?i/a:r,d=c?o:a>.001?n/a:o,u=this.p1.state==="knockdown"||this.p1.state==="getup"||this.p1.state==="ko",m=this.p2.state==="knockdown"||this.p2.state==="getup"||this.p2.state==="ko",v=this.p1.state==="attack",p=this.p2.state==="attack",g=this.p1.state==="crouch"||this.p2.state==="crouch"||this.p1.state==="guard_low"||this.p2.state==="guard_low";let f=0;if(t&&e&&!u&&!m&&a<1.8){const y=b=>{if(b.state!=="attack"||!b.moveId)return!1;const _=vs(b.fighterId,b.moveId);if(!_)return!1;const A=_.vid;return A===57||A===99||A===241||A===243||A===246||A===282||A===863},M=b=>{if(b.state!=="attack"||!b.moveId)return!1;const _=bn(b.fighterId,b.moveId);return b.moveFrame>=_.startup60&&b.moveFrame<=_.activeEnd60},x=!M(this.p1)&&!M(this.p2)&&(y(this.p1)||y(this.p2)),E=new Uint8Array(30),T=new Uint8Array(30);if(x)for(let b=0;b<30;b++)b!==0&&b!==1&&b!==2&&b!==13&&(E[b]=1,T[b]=1);else{const b=(_,A)=>{if(_.state!=="attack"||!_.moveId||this.tickContactKind==="guard")return;const L=vs(_.fighterId,_.moveId),I=(L==null?void 0:L.limb)??0,F=I>0?vn[I]:void 0;if(F&&F.length>0)for(let O=0;O<F.length;O++)A[F[O]]=1};b(this.p1,E),b(this.p2,T)}for(let b=0;b<30;b++){const[_,A,L,I]=ps[b],F=E[b]===1;Fh[b]=F?1:0,F||(Xe.set(A,L,I).applyMatrix4(t.joints[_].matrixWorld),fs[b*3]=Xe.x,fs[b*3+1]=Xe.y,fs[b*3+2]=Xe.z);const O=T[b]===1;Bh[b]=O?1:0,O||(Xe.set(A,L,I).applyMatrix4(e.joints[_].matrixWorld),_i[b*3]=Xe.x,_i[b*3+1]=Xe.y,_i[b*3+2]=Xe.z)}let P=0;for(let b=0;b<30;b++){if(Fh[b])continue;const _=fs[b*3],A=fs[b*3+1],L=fs[b*3+2],I=ps[b][4];for(let F=0;F<30;F++){if(Bh[F])continue;const O=_i[F*3],U=_i[F*3+1],W=_i[F*3+2],K=I+ps[F][4],J=_-O,$=A-U,st=L-W,dt=J*J+$*$+st*st;if(dt<K*K){const Ct=K-Math.sqrt(dt);Ct>P&&(P=Ct)}}}const R=this.tickContactKind==="hit"?.5:1;f=Math.max(Math.max(0,.2-l),P*R)}else f=Math.max(0,(u||m?.62:g?F1:Lh)-a);if(!(f<=5e-4))if(m&&!u)this.p1.x-=h*f,this.p1.z-=d*f;else if(u&&!m)this.p2.x+=h*f,this.p2.z+=d*f;else if(v!==p)v?(this.p2.x+=h*f,this.p2.z+=d*f):(this.p1.x-=h*f,this.p1.z-=d*f);else{const y=f*.5;this.p1.x-=h*y,this.p1.z-=d*y,this.p2.x+=h*y,this.p2.z+=d*y}}checkRingOut(){if(this.phase!=="fighting")return;const t=this.ringHalfExtent;if(!this.ringOutEnabled){for(const e of[this.p1,this.p2])e.x=Math.max(-t,Math.min(t,e.x)),e.z=Math.max(-t,Math.min(t,e.z));return}for(const[e,i]of[[this.p1,this.p2],[this.p2,this.p1]]){const n=e.state==="knockdown"||e.state==="ko",a=n?t-.14:t;if(Math.abs(e.x)>a||Math.abs(e.z)>a){const r=!n&&(e.y>.08||e.vy>.5||e.state==="attack"||e.state==="juggle"||e.state==="jump"||e.state==="getup"||e.state==="throw_exec"||e.state==="thrown"),o=Math.max(Math.abs(e.x),Math.abs(e.z))>t+.22;e.state="ringout",e.stateFrame=0;const l=Math.abs(e.x)>=Math.abs(e.z)?Math.sign(e.x):0,c=Math.abs(e.z)>Math.abs(e.x)?Math.sign(e.z):0,h=Math.abs(e.x)>a?Math.sign(e.x):Math.sign(e.vx),d=Math.abs(e.z)>a?Math.sign(e.z):Math.sign(e.vz),u=h*Math.sin(e.facingYaw)+d*Math.cos(e.facingYaw);if(r||o){e.ringoutKind="air";const m=l,v=c;m!==0&&Math.abs(e.x)<t+.45&&(e.x=m*(t+.45)),v!==0&&Math.abs(e.z)<t+.45&&(e.z=v*(t+.45)),e.vx=m!==0?m*Math.max(2.6,Math.abs(e.vx)):e.vx*.7,e.vz=v!==0?v*Math.max(2.6,Math.abs(e.vz)):e.vz*.7,e.y>=-.02&&e.vy>=0&&(e.vy=Math.min(e.vy,.4))}else if(n){e.ringoutKind=u>=0?"downFwd":"downBack";const m=Math.atan2(l,c);e.facingYaw=e.ringoutKind==="downFwd"?m:m+Math.PI,l!==0&&(e.x=l*(t-.02)),c!==0&&(e.z=c*(t-.02)),e.vx=0,e.vz=0,e.y=0,e.vy=0}else{e.ringoutKind=u>=0?"fwd":"back";const m=Math.atan2(l,c);e.facingYaw=e.ringoutKind==="fwd"?m:m+Math.PI,e.vx=0,e.vz=0,e.y=0,e.vy=0}i.wins++,this.roundWinnerSlot=i.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ringout",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.bannerTitle="RING OUT",this.bannerSub="",this.cameraShake=0,this.sfxQueue.push({kind:"ringOut"});return}}}checkAttackHit(t,e,i,n){var Nt;if(t.state!=="attack"||!t.moveId||t.moveHasHit)return;const a=this.phase==="round_end"&&this.roundEndCause==="ko";if(e.invulnFrames>0||e.state==="ringout"||e.state==="ko"&&!a)return;const r=yn[t.moveId],o=bn(t.fighterId,t.moveId),l=r.isPounce&&t.pounceIsHigh?t.pounceLandedAtFrame>0?t.pounceLandedAtFrame:t.pounceHitFrame60:0,c=l>0?l:o.startup60,h=l>0?Math.max(o.activeEnd60,l+18):r.isPounce?Math.max(o.activeEnd60,o.startup60+14):o.activeEnd60;if(t.moveFrame<c||t.moveFrame>=h)return;if(r.hitsDowned&&(e.state==="knockdown"||a||r.isPounce&&e.state==="getup"||e.state==="getup"&&(e.getupKind??"normal")==="normal"&&e.stateFrame<40||e.state==="juggle"&&e.y<.35)){if(!r.hitsDowned||r.isPounce&&t.pounceIsHigh&&t.y>.12)return;const ot=t.fighterId.startsWith("akira")&&(t.moveId==="lowDown"||t.moveId==="pounce"),bt=ot?2:1;if(t.moveHitCount>=bt||!a&&(!ot&&e.downHitTaken||ot&&t.moveHitCount===0&&e.downHitTaken))return;if(ot){const Rt=t.moveId==="lowDown"?17:l>0?l:40,nt=t.moveId==="lowDown"?29:l>0?l+10:50;if(t.moveHitCount===0&&t.moveFrame<Rt||t.moveHitCount===1&&t.moveFrame<nt)return}let ht=!1;if(i&&n){n.joints.torso.getWorldPosition(Zs),n.joints.pelvis.getWorldPosition(Qs),n.joints.head.getWorldPosition($s);const Rt=r.isPounce?["ankleL","ankleR","wristL","wristR","pelvis"]:["wristR","wristL","ankleR","ankleL"],nt=r.isPounce?.78:.72;let pt=1/0;for(const kt of Rt){i.joints[kt].getWorldPosition(Qe);const At=Math.min(Qe.distanceTo(Zs),Qe.distanceTo(Qs),Qe.distanceTo($s));if(At<pt&&(pt=At,Ri.copy(Qe)),At<=nt){ht=!0;break}}if(!ht&&r.isPounce){n.joints.kneeL.getWorldPosition(ms);for(const kt of["ankleL","ankleR","wristR"])if(i.joints[kt].getWorldPosition(Qe),Qe.distanceTo(ms)<=.68){ht=!0,Ri.copy(Qe);break}}}else{const Rt=e.x-t.x,nt=e.z-t.z,pt=Math.hypot(Rt,nt),kt=pt>.01?(Rt*Math.sin(t.facingYaw)+nt*Math.cos(t.facingYaw))/pt:1,At=r.isPounce?1.05:.96;pt<=At&&(pt<.5||kt>=.15)&&(ht=!0,Ri.set(e.x,.25,e.z))}if(!ht)return;if(!a&&(e.state==="juggle"||e.state==="getup")&&(e.state="knockdown",e.stateFrame=18,e.getupKind="normal",e.getupHasHit=!1,e.queuedGetup=null,e.getupMashCount=0,e.invulnFrames=0,e.y=0,e.vy=0,e.juggleCount=0),t.moveHitCount++,t.moveHitCount>=bt)t.moveHasHit=!0;else if(ot&&!a){const Rt=this.autoTestLongDown&&e.slot===1?240:e.postThrowDown?42:56;e.stateFrame=Math.min(e.stateFrame,Rt-22)}if(!a){e.downHitTaken=!0;const Rt=this.autoTestLongDown&&e.slot===1?182:18;e.stateFrame=Math.min(e.stateFrame,Rt)}const Dt=e.x-t.x,lt=e.z-t.z,C=Math.hypot(Dt,lt),k=C>.001?Dt/C:Math.sin(t.facingYaw),z=C>.001?lt/C:Math.cos(t.facingYaw);e.vy=0,e.y=0,e.vx=k*(r.isPounce?1.1:.7),e.vz=z*(r.isPounce?1.1:.7),e.downHitReactFrames=26,e.airLandBounce=!0,e.postThrowDown=!1,this.sparkQueue.push({x:e.x,y:.25,z:e.z,kind:"heavy"});const q=r.isPounce?this.getPounceTbl(t.fighterId):void 0,it=vs(t.fighterId,t.moveId),Z=q?t.pounceIsHigh?q.highDmg:q.shortDmg:it?it.romDamage:null,wt=Z!==null?Math.max(1,Math.round(Z*(e.maxHp/160))):r.damage,_t=ot?t.moveHitCount===1?Math.round(wt*.55):Math.max(6,wt-Math.round(wt*.55)+4):wt;a||(e.hp=Math.max(0,e.hp-_t)),t.comboCount++,t.comboTimer=55;const ut=ot&&t.moveHitCount===2?"2 HIT DOWN ATTACK!":"DOWN ATTACK!";t.slot===0?(this.calloutP1=ut,this.calloutTimerP1=55):(this.calloutP2=ut,this.calloutTimerP2=55),this.hitstopFrames=0,this.cameraShake=.12,!a&&e.hp<=0?this.triggerKo(t,e):this.sfxQueue.push({kind:"hitHeavy"});return}if(!(r.hitsDowned&&!r.isPounce)){if(r.isPounce)return}if(r.isThrow){if(this.activeThrow||e.y>.25||e.state==="thrown"||e.state==="throw_exec"||Math.hypot(e.x-t.x,e.z-t.z)>1.24)return;const bt=t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"?t.moveId:"throw";t.moveHasHit=!0,this.startSynchronizedThrow(t,e,bt);return}const u=vs(t.fighterId,t.moveId),m=u&&u.hitLevel!=="throw"&&u.hitLevel!=="down"?u.hitLevel:r.hitLevel;let v=u?u.romDamage:null;if(t.moveId==="jk"){const ot=qs(t.fighterId);v=t.jumpAttackKind==="short"?ot.shortDmg:t.jumpAttackKind==="shortBack"?ot.shortBackDmg:t.jumpAttackKind==="highFwd"?ot.highFwdDmg:t.jumpAttackKind==="highBack"?ot.highBackDmg:t.jumpAttackKind==="highMid"||t.jumpAttackKind==="highLow"?30:ot.highDmg}const p=v!==null?Math.max(1,Math.round(v*(e.maxHp/160))):r.damage,g=e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck");if(m==="high"&&g&&e.y<=.05)return;if(!(t.moveId==="bk"||t.moveId==="pppk"||t.moveId==="pppkLow"||t.moveId==="dfK"||t.moveId==="lowKG"||t.moveId==="somersault")){const ot=e.x-t.x,bt=e.z-t.z,ht=Math.hypot(ot,bt);if(ht>.25&&(ot*Math.sin(t.facingYaw)+bt*Math.cos(t.facingYaw))/ht<-.15)return}if(n)n.joints.head.getWorldPosition($s),n.joints.torso.getWorldPosition(Zs),n.joints.pelvis.getWorldPosition(Qs);else{const ot=g?-.42:0;$s.set(e.x,e.y+1.55+ot,e.z),Zs.set(e.x,e.y+1.15+ot,e.z),Qs.set(e.x,e.y+.78+ot*.6,e.z)}const y=(ot,bt,ht)=>{const Dt=ht.x-bt.x,lt=ht.y-bt.y,C=ht.z-bt.z,k=Dt*Dt+lt*lt+C*C;if(k<1e-6)return ot.distanceTo(bt);const z=Math.max(0,Math.min(1,((ot.x-bt.x)*Dt+(ot.y-bt.y)*lt+(ot.z-bt.z)*C)/k)),q=bt.x+Dt*z,it=bt.y+lt*z,Z=bt.z+C*z;return Math.hypot(ot.x-q,ot.y-it,ot.z-Z)},M=Math.min(.11,r.hitRadius*.62),x=u&&u.romReachM>0?Math.min(.16,Math.max(.04,(u.romReachM-.6)*.14+.04)):Math.min(.07,r.reachOffset*.45),E=e.state==="guard_high",T=E?.23:.13,P=E?.27:.17,R=E?.23:.15;let b=!1;if(i&&n){const ot=u&&u.limb>0&&((Nt=vn[u.limb])!=null&&Nt.length)?vn[u.limb]:r.activeLimb==="wristR"?vn[5]:r.activeLimb==="wristL"?vn[6]:r.activeLimb==="ankleR"?vn[9]:r.activeLimb==="ankleL"?vn[10]:vn[16];for(let lt=0;lt<30;lt++){const[C,k,z,q]=ps[lt];Xe.set(k,z,q).applyMatrix4(n.joints[C].matrixWorld),_i[lt*3]=Xe.x,_i[lt*3+1]=Xe.y,_i[lt*3+2]=Xe.z}const ht=e.state==="guard_high"||e.state==="guard_low"?.035:0;let Dt=1/0;for(let lt=0;lt<ot.length;lt++){const C=ot[lt],[k,z,q,it,Z]=ps[C];Xe.set(z,q,it).applyMatrix4(i.joints[k].matrixWorld);const wt=Xe.x,_t=Xe.y,ut=Xe.z;for(let Rt=0;Rt<30;Rt++){const nt=_i[Rt*3],pt=_i[Rt*3+1],kt=_i[Rt*3+2],At=Z+ps[Rt][4]+ht,gt=wt-nt,Vt=_t-pt,Ot=ut-kt,ae=gt*gt+Vt*Vt+Ot*Ot;if(ae<At*At){const N=Math.sqrt(ae)-At;N<Dt&&(Dt=N,Ri.set((wt+nt)*.5,(_t+pt)*.5,(ut+kt)*.5)),b=!0}}if(b)break}}else{const ot=Math.sin(t.facingYaw),bt=Math.cos(t.facingYaw),ht=r.activeLimb==="ankleL"||r.activeLimb==="ankleR",Dt=u&&u.romReachM>0?u.romReachM:(ht?.88:.74)+x,lt=m==="low"?.35:m==="high"?1.38:1.05;ms.set(t.x+ot*.15,t.y+lt,t.z+bt*.15),Qe.set(t.x+ot*Dt,t.y+lt,t.z+bt*Dt),Ri.copy(Qe);const C=y($s,ms,Qe)<M+T,k=y(Zs,ms,Qe)<M+P,z=y(Qs,ms,Qe)<M+R,q=Math.hypot(Qe.x-e.x,Qe.z-e.z),it=m==="low"&&e.y<.25&&q<M+.15;b=C||k||z||it}if(!b)return;t.moveHasHit=!0;const _=e.y<=.05&&(e.state==="guard_high"&&(m==="high"||m==="mid")||e.state==="guard_low"&&m==="low"),A=Math.sin(t.facingYaw),L=Math.cos(t.facingYaw);if(_){const ot=u?u.limb!==5&&u.limb!==6:r.activeLimb==="ankleL"||r.activeLimb==="ankleR",bt=u&&u.reactIdx>0?B1[u.reactIdx]:void 0,ht=e.state==="guard_low"?ot?175:176:p>=35?188:bt??(m==="high"?ot?166:170:173),Dt=ht===188?40:20;e.guardBlockClipId=ht,e.guardBlockTotal=Dt,e.guardBlockFrames=Dt;const lt=Math.sqrt(Math.max(1,p)*.0333333)*.3,k=1+.6*(xr(e.fighterId)*.0166667-1),z=Math.sqrt(2*lt/(60*k))*30;e.vx=A*z,e.vz=L*z,e.stunFrames=(Math.floor(p/3)+3)*2,this.tickContactKind="guard",this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,p>=25?.045:.025),this.sparkQueue.push({x:Ri.x,y:Ri.y,z:Ri.z,kind:"guard"}),this.sfxQueue.push({kind:"guard"});return}this.tickContactKind="hit";const I=e.state==="attack"||e.state==="getup"&&(e.getupKind==="midKick"||e.getupKind==="lowKick"),F=e.state==="juggle",O=!F&&(e.y>.12||e.state==="jump");let U=p;(I||O)&&(U=Math.floor(U*3/2)),e.hp=Math.max(0,e.hp-U),t.comboCount++,t.comboTimer=55;const W=t.comboCount>=2?`${t.comboCount} HIT COMBO!`:I?"COUNTER HIT!":"";W&&(t.slot===0?(this.calloutP1=W,this.calloutTimerP1=54):(this.calloutP2=W,this.calloutTimerP2=54));const K=u?u.limb===5||u.limb===6:r.activeLimb==="wristL"||r.activeLimb==="wristR",J=e.fighterId.startsWith("dural"),$=this.getV60HitSfxIdx(t.fighterId,t.moveId),st=r.sfxHeavy||I||U>=20;this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,st?.085:.035),this.sparkQueue.push({x:Ri.x,y:Ri.y,z:Ri.z,kind:st?"heavy":"hit"});const dt={damage:U,isKick:!K,defenderIsDural:J,hitSfxIdx:$},X=1+.6*(xr(e.fighterId)*.0166667-1);let H=Math.sqrt(Math.max(1,U)*.0333333)*.3;const tt=Dh[(u==null?void 0:u.kbIdx)??0]??Dh[0];let et=tt[0],ct=H*tt[1];t.fighterId.startsWith("akira")&&(et+=1536,ct*=1.2),I&&(et+=3584,ct*=1.2),et>13824&&(et=13824);const xt=Math.sqrt(2*ct/(60*X))*30,Mt=et/65536*Math.PI*2,Bt=xt*Math.sin(Mt),vt=xt*Math.cos(Mt);if(a){e.state="juggle",e.stateFrame=0,e.vx=A*Math.min(2.2,vt),e.vz=L*Math.min(2.2,vt),e.vy=Math.max(2.2,Bt),this.sfxQueue.push({kind:st?"hitHeavy":"hitLight",...dt});return}if(e.hp<=0){this.hitstopFrames=0,e.state="juggle",e.stateFrame=0,e.vx=A*vt,e.vz=L*vt,e.vy=Math.max(2.4,Bt),this.dropHeadgearOnKnockdown(e,A*2,3.6,L*2),I&&this.sfxQueue.push({kind:"hitCounter",...dt}),this.triggerKo(t,e);return}this.sfxQueue.push({kind:I?"hitCounter":st?"hitHeavy":"hitLight",...dt});const Gt=F||O||((u==null?void 0:u.kdE)??!1)||U>=30;if(Gt&&m==="low"&&!F&&!O)e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.y=0,e.vy=0,e.vx=A*(xt*.55),e.vz=L*(xt*.55),this.dropHeadgearOnKnockdown(e,A*1.4,3.2,L*1.4);else if(Gt)e.state="juggle",e.stateFrame=0,e.downHitTaken=!1,this.clearRecoveryEdges(e.slot),e.juggleCount=F?e.juggleCount+1:1,e.vy=Math.max(1.8,Bt),e.vx=A*vt,e.vz=L*vt,e.y<.08&&(e.y=.08);else{const ot=Math.sqrt(2*H/(60*X))*30;e.state="hitstun",e.stateFrame=0,e.stunFrames=(Math.floor(U*4/10)+2)*2,e.hitstunLow=m==="low",e.vx=A*ot,e.vz=L*ot}}startSynchronizedThrow(t,e,i="throw"){const n=kl(t.fighterId,i),a=n.meta,r=e.x-t.x,o=e.z-t.z,l=r*r+o*o>4e-4?Math.atan2(r,o):t.facingYaw;t.state="throw_exec",t.stateFrame=0,this.clearRecoveryEdges(t.slot),this.clearRecoveryEdges(e.slot),t.moveId=null,t.moveFrame=0,t.bufferedChain=null,t.nextBufferedChain=null,t.activeThrowSlot=i,t.y=0,t.vx=0,t.vy=0,t.vz=0,t.facingYaw=l,t.comboCount=1,t.comboTimer=a.total30*2+20,e.state="thrown",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.bufferedChain=null,e.nextBufferedChain=null,e.throwAttackerId=t.fighterId,e.activeThrowSlot=i,e.x=t.x,e.z=t.z,e.y=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=l,e.juggleCount=0;const c=t.fighterId.replace(/-2p$/,""),h=c.startsWith("akira")?i==="throwBF"?"心意把!":i==="throwB"?"鷂子穿林!":"引っ掛け!":i==="throwBF"&&(c==="wolf"||c==="dural")?"GIANT SWING!":i==="throwBF"&&c==="jeffry"?"SPLASH MOUNTAIN!":i==="throwB"&&c==="kage"?"TENFOOT TOSS!":"THROW!";t.slot===0?(this.calloutP1=h,this.calloutTimerP1=72):(this.calloutP2=h,this.calloutTimerP2=72);const d=this.motionCatalog?n.atk.bank===1?this.motionCatalog.bank1.get(n.atk.id):this.motionCatalog.bank2.get(n.atk.id):void 0,u=this.motionCatalog?n.def.bank===1?this.motionCatalog.bank1.get(n.def.id):this.motionCatalog.bank2.get(n.def.id):void 0;this.activeThrow={attackerSlot:t.slot,defenderSlot:e.slot,attackerId:t.fighterId,throwSlot:i,originX:t.x,originZ:t.z,yaw:l,frame:0,duration60:Math.max(30,a.total30*2),slam60:Math.max(10,Math.min(a.total30*2-4,a.slam30*2)),slamDone:!1,impactIsStrike:!!a.impactIsStrike,defEndsStanding:!!a.defEndsStanding,extraHit60:a.extraHit30?a.extraHit30*2:-1,extraHitDone:!1,atkEnd:a.atkEnd,defEnd:a.defEnd,defEndKdYawOffset:a.defEndKdYawOffset,atkEndsGrounded:a.atkEndsGrounded,damage:a.damage,atkClip:d,defClip:u,firstOutSlot:-1};const m=this.getV60MoveVoiceRow(t.fighterId,i);this.sfxQueue.push({kind:"throw",fighterId:m!==void 0?t.fighterId:void 0,voiceRow:m})}stepActiveThrow(){const t=this.activeThrow;if(!t)return;const e=t.attackerSlot===0?this.p1:this.p2,i=t.defenderSlot===0?this.p1:this.p2;t.frame++,e.stateFrame=t.frame,i.stateFrame=t.frame,e.x=t.originX,e.z=t.originZ,e.facingYaw=t.yaw,i.x=t.originX,i.z=t.originZ,i.facingYaw=t.yaw;const n=Math.cos(t.yaw),a=Math.sin(t.yaw),r=(b,_)=>[t.originX+-b*n+_*a,t.originZ+b*a+_*n],o=this.ringHalfExtent,l=(b,_)=>this.ringOutEnabled&&(Math.abs(b)>o||Math.abs(_)>o);let c=t.originX,h=1,d=t.originZ,u=t.originX,m=1,v=t.originZ,p=!1;if(t.atkClip&&t.defClip){p=!0;const b=t.frame*.5,[_,A,L]=this.sampleClipRootXYZ(t.atkClip,b),[I,F,O]=this.sampleClipRootXYZ(t.defClip,b);if([c,d]=r(_,L),[u,v]=r(I,O),h=A,m=F,t.firstOutSlot===-1&&this.ringOutEnabled&&t.frame>=t.slam60-4){const U=l(c,d)&&h<=.55,W=l(u,v)&&m<=.55;if(U&&!W)t.firstOutSlot=e.slot;else if(W&&!U)t.firstOutSlot=i.slot;else if(U&&W){const K=Math.max(Math.abs(c),Math.abs(d)),J=Math.max(Math.abs(u),Math.abs(v));t.firstOutSlot=K>=J?e.slot:i.slot}}}if(!t.slamDone&&t.frame>=t.slam60){t.slamDone=!0;const b=t.extraHit60>0?Math.round(t.damage*.55):t.damage;if(t.impactIsStrike)i.hp=Math.max(0,i.hp-b),this.cameraShake=.14,this.sfxQueue.push({kind:"hitHeavy",damage:b,isKick:!1,defenderIsDural:i.fighterId.startsWith("dural")}),i.hp<=0&&this.phase==="fighting"&&this.triggerKo(e,i,!0);else{const[L,I]=p?[u,v]:r(t.defEnd[0],t.defEnd[1]),[F,O]=p?[c,d]:r(t.atkEnd[0],t.atkEnd[1]),U=l(L,I),W=t.atkEndsGrounded&&l(F,O);!U&&!W?(i.hp=Math.max(0,i.hp-b),this.cameraShake=.14,this.sfxQueue.push({kind:"throwSlam",fighterId:i.fighterId}),i.hp<=0&&this.phase==="fighting"&&this.triggerKo(e,i,!0)):U||(i.hp=Math.max(0,i.hp-b))}const _=Math.sin(t.yaw),A=Math.cos(t.yaw);this.dropHeadgearOnKnockdown(i,_*2.4,4.4,A*2.4)}if(t.extraHit60>0&&!t.extraHitDone&&t.frame>=t.extraHit60&&(t.extraHitDone=!0,i.hp>0)){const b=t.damage-Math.round(t.damage*.55);i.hp=Math.max(0,i.hp-b),this.cameraShake=.12,this.sfxQueue.push({kind:"hitHeavy",damage:b,isKick:!1,defenderIsDural:i.fighterId.startsWith("dural")}),i.hp<=0&&this.phase==="fighting"&&this.triggerKo(e,i,!0)}const g=this.ringOutEnabled&&t.slamDone&&t.frame>=t.slam60+2&&p&&(l(c,d)&&h<=.45||l(u,v)&&m<=.45);if(t.frame<t.duration60&&!g)return;const[f,y]=g?[c,d]:r(t.atkEnd[0],t.atkEnd[1]),[M,x]=g?[u,v]:r(t.defEnd[0],t.defEnd[1]);if(this.ringOutEnabled)e.x=f,e.z=y;else{const b=this.ringHalfExtent-.18;e.x=Math.max(-b,Math.min(b,f)),e.z=Math.max(-b,Math.min(b,y))}i.x=M,i.z=x;const E=i.x-e.x,T=i.z-e.z;E*E+T*T>.002&&(e.facingYaw=Math.atan2(E,T)),i.facingYaw=t.yaw+t.defEndKdYawOffset,this.activeThrow=null,e.activeThrowSlot=void 0,i.throwAttackerId=void 0,i.activeThrowSlot=void 0;const P=l(e.x,e.z),R=l(i.x,i.z);if(this.phase==="fighting"&&(P||R)){let b,_;if(P&&!R)b=e,_=i;else if(R&&!P)b=i,_=e;else if(t.firstOutSlot===e.slot)b=e,_=i;else if(t.firstOutSlot===i.slot)b=i,_=e;else{const I=Math.max(Math.abs(e.x),Math.abs(e.z)),F=Math.max(Math.abs(i.x),Math.abs(i.z));b=I>=F?e:i,_=b===e?i:e}const A=Math.abs(b.x)>=Math.abs(b.z)?Math.sign(b.x):0,L=Math.abs(b.z)>Math.abs(b.x)?Math.sign(b.z):0;if(b.state="ringout",b.stateFrame=0,b.ringoutKind="air",b.postThrowDown=!0,b.airLandBounce=!1,A!==0&&Math.abs(b.x)<o+.45&&(b.x=A*(o+.45)),L!==0&&Math.abs(b.z)<o+.45&&(b.z=L*(o+.45)),b.y=Math.max(.02,g?Math.max(.02,(b===e?h:m)-.12):.02),b.vx=A*2.2,b.vz=L*2.2,b.vy=-1.2,_.state=_===i?"knockdown":t.atkEndsGrounded?"getup":"idle",_.stateFrame=0,_.postThrowDown=_===i,l(_.x,_.z)){const I=Math.abs(_.x)>=Math.abs(_.z)?Math.sign(_.x):0,F=Math.abs(_.z)>Math.abs(_.x)?Math.sign(_.z):0;_.y=.04,_.vy=-1,_.vx=I*1.4,_.vz=F*1.4}else _.y=0,_.vy=0,_.vx=0,_.vz=0;_.wins++,this.roundWinnerSlot=_.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ringout",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.bannerTitle="RING OUT",this.bannerSub="",this.cameraShake=0,this.sfxQueue.push({kind:"ringOut"});return}if(e.state=t.atkEndsGrounded?"getup":"idle",e.stateFrame=0,i.hp<=0){i.state="ko",i.stateFrame=0,i.downHitTaken=!1,i.postThrowDown=!t.defEndsStanding,R&&(i.y=Math.max(.02,g?Math.max(.02,m-.12):.02),i.vy=-1.2),this.phase==="fighting"&&this.triggerKo(e,i,!0);return}t.defEndsStanding?(i.state="idle",i.stateFrame=0,i.postThrowDown=!1,i.downHitTaken=!1,E*E+T*T>.002&&(i.facingYaw=Math.atan2(-E,-T))):(i.state="knockdown",i.stateFrame=0,i.postThrowDown=!0,i.downHitTaken=!1)}dropHeadgearOnKnockdown(t,e,i,n){if(t.hatKnockedOff)return;t.hatKnockedOff=!0;const a=Math.random()>.5?1:-1;t.hatKnockImpulse=[e+a*(.9+Math.random()*.7),i+Math.random()*1.1,n-a*(.8+Math.random()*.7)]}triggerKo(t,e,i=!1){if(this.phase!=="fighting")return;t.wins++,this.roundWinnerSlot=t.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.hitstopFrames=0,this.cameraShake=i?.04:.12;const n=t.hp===t.maxHp;this.bannerTitle=n?"EXCELLENT":"K.O.",this.bannerSub="",e.downHitTaken=!1,this.sfxQueue.push({kind:"ko",isExcellent:n,fromThrow:i})}resolveTimeOver(){this.phase="round_end",this.phaseFrame=0,this.roundVictoryTriggered=!1,this.roundEndCause="timeover",this.replayDone=!0;const t=this.p1.hp>=this.p2.hp?this.p1:this.p2;t.wins++,this.roundWinnerSlot=t.slot,t.state="victory",t.stateFrame=0,this.roundVictoryTriggered=!0,this.bannerTitle="TIME OVER",this.bannerSub="",this.sfxQueue.push({kind:"timeOver"}),this.sfxQueue.push({kind:"victory",fighterId:t.fighterId,victoryVariant:t.victoryVariant})}computeAttractP1Input(){return{...this.computeCpuInput(this.p1,this.p2)}}computeCpuInput(t,e){const i=t.slot,n=this.aiInput;n.forward=!1,n.back=!1,n.up=!1,n.down=!1,n.p=!1,n.k=!1,n.g=!1,n.pPressed=!1,n.kPressed=!1,n.gPressed=!1,n.throwPressed=!1,n.pkPressed=!1,n.kgPressed=!1,n.dashFwdPressed=!1,n.backstepPressed=!1;const a=e.x-t.x,r=e.z-t.z,o=Math.hypot(a,r),l=t.fighterId.replace(/-2p$/,""),c=l.startsWith("akira")?"akira":l,h=c==="wolf"||c==="jeffry"?1.58:1.48,d=this.aiMacroQueue[i];if(d.length>0&&(t.state==="hitstun"||t.state==="knockdown"||t.state==="thrown"||t.state==="juggle"||t.state==="ringout"||t.state==="ko"||t.state==="getup")&&(d.length=0),d.length>0){const A=d.shift();return A.forward&&(n.forward=!0),A.back&&(n.back=!0),A.up&&(n.up=!0),A.down&&(n.down=!0),A.p&&(n.p=!0),A.k&&(n.k=!0),A.g&&(n.g=!0),A.pPressed&&(n.pPressed=!0),A.kPressed&&(n.kPressed=!0),A.gPressed&&(n.gPressed=!0),A.throwPressed&&(n.throwPressed=!0),A.pkPressed&&(n.pkPressed=!0),A.kgPressed&&(n.kgPressed=!0),A.dashFwdPressed&&(n.dashFwdPressed=!0),A.backstepPressed&&(n.backstepPressed=!0),n}const u=R1(t.fighterId),m=this.difficulty==="easy"?.2:this.difficulty==="normal"?.52:.78,v=this.difficulty==="easy"?.05:this.difficulty==="normal"?.11:.16,p=this.difficulty==="easy"?.48:this.difficulty==="normal"?.84:.96,g=Math.min(.95,m*u.guardMult),f=Math.min(.36,v*u.aggroMult),y=Math.min(.98,p*u.comboMult);if(t.state==="attack"&&t.moveId&&(t.moveId==="p1"||t.moveId==="p2"||t.moveId==="p3"||t.moveId==="k"||t.moveId==="fp"||t.moveId==="ppbp"||t.moveId==="spP"||t.moveId==="spPP"||t.moveId==="spPPP"||t.moveId==="dashK")){const A=bn(t.fighterId,t.moveId);if(t.moveFrame>=A.chain60-5&&t.moveFrame<=A.chain60+3&&o<2.3&&Math.random()<y){const L=Fn(t.fighterId,t.moveId,"k",{down:!1,back:!0}),I=Fn(t.fighterId,t.moveId,"p",{down:!1,back:!0}),F=Fn(t.fighterId,t.moveId,"k",{down:!0,back:!1}),O=Fn(t.fighterId,t.moveId,"p",{down:!1,back:!1}),U=Fn(t.fighterId,t.moveId,"k",{down:!1,back:!1});if(L&&L!==U&&Math.random()<.62)return n.back=!0,n.k=!0,n.kPressed=!0,n;if(I&&I!==O&&Math.random()<.5)return n.back=!0,n.p=!0,n.pPressed=!0,n;if(F&&F!==U&&Math.random()<.56)return n.down=!0,n.k=!0,n.kPressed=!0,n;if(O&&U){const W=t.moveId==="p1"||t.moveId==="p2"||t.moveId==="spP"||t.moveId==="spPP"?.76:.58;return Math.random()<W?(n.p=!0,n.pPressed=!0):(n.k=!0,n.kPressed=!0),n}else{if(O)return n.p=!0,n.pPressed=!0,n;if(U)return n.k=!0,n.kPressed=!0,n}}}if(t.state!=="jump"&&e.state==="juggle"&&o<2.1&&e.y>.2&&e.y<1.75&&Math.random()<y*.34)return c==="sarah"&&Math.random()<.38?(n.up=!0,n.back=!0,n.k=!0,n.kPressed=!0):(n.p=!0,n.pPressed=!0),n;if(this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken&&t.state!=="attack"&&t.state!=="knockdown"&&t.state!=="getup"&&o<4.6){if(t.state==="jump"&&t.stateFrame>=6&&t.stateFrame<=18)return n.up=!0,n.p=!0,n.pPressed=!0,n;const A=Math.min(.92,(this.difficulty==="easy"?.16:this.difficulty==="normal"?.36:.58)*u.pounceMult);if(t.state!=="jump"&&Math.random()<A)return Cr(t.fighterId)&&o<1.35&&Math.random()<.28?(n.down=!0,n.forward=!0,n.p=!0,n.pPressed=!0):Math.random()<.85?n.up=!0:(n.up=!0,n.p=!0,n.pPressed=!0),n}const M=this.aiAction[i]==="guard"||this.aiAction[i]==="crouch_guard";if(e.state==="attack"&&e.moveId&&o<2.15){const A=yn[e.moveId];!M&&Math.random()<g*.25&&(this.aiAction[i]=A.hitLevel==="low"?"crouch_guard":"guard",this.aiActionTimer[i]=18+Math.floor(Math.random()*14))}else!M&&o<1.55&&(t.state==="idle"||t.state==="walk_fwd")&&Math.random()<g*.035&&(this.aiAction[i]="guard",this.aiActionTimer[i]=18+Math.floor(Math.random()*14));if(this.aiActionTimer[i]>0){if(this.aiActionTimer[i]--,this.aiAction[i]==="guard")return n.g=!0,n;if(this.aiAction[i]==="crouch_guard")return n.g=!0,n.down=!0,n}const x=Math.abs(t.x)>this.ringHalfExtent-.85||Math.abs(t.z)>this.ringHalfExtent-.85;this.aiDecisionCooldown[i]>0&&this.aiDecisionCooldown[i]--;const E=e.state==="guard_high"||e.state==="guard_low",T=e.y<=.25&&(e.state==="idle"||e.state==="walk_fwd"||e.state==="walk_back"||e.state==="guard_high"||e.state==="hitstun"),P=t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="guard_high";if(P&&E&&c==="akira"){if(o<=1.49&&Math.random()<.72){this.aiDecisionCooldown[i]=10;const A=Math.random();return A<.36?(d.push({forward:!0,p:!0,pPressed:!0}),n.down=!0,n.back=!0,n):A<.72?(d.push({down:!0,forward:!0,p:!0,k:!0,pPressed:!0,kPressed:!0,pkPressed:!0}),n.back=!0,n):(n.back=!0,n.p=!0,n.pPressed=!0,n)}else if(o>1.49&&o<1.95)return n.forward=!0,n}if(c!=="akira"&&P&&this.aiDecisionCooldown[i]===0&&o<=h&&T){const A=E?Math.min(.65,Math.max(.38,u.guardBreakThrowWeight*.85)):Math.min(.38,Math.max(.2,u.throwWeight*.78));if(Math.random()<A){this.aiDecisionCooldown[i]=this.difficulty==="easy"?24:this.difficulty==="normal"?14:10;const L=Ai(c,"throwBF"),I=Ai(c,"throwF"),F=Ai(c,"throwB"),O=Math.random();return L&&O<.44?(d.push({forward:!0,p:!0,g:!0,pPressed:!0,gPressed:!0,throwPressed:!0}),n.back=!0,n):I&&O<.68?(n.forward=!0,n.p=!0,n.g=!0,n.pPressed=!0,n.gPressed=!0,n.throwPressed=!0,n):F&&O<.85?(n.back=!0,n.p=!0,n.g=!0,n.pPressed=!0,n.gPressed=!0,n.throwPressed=!0,n):(n.p=!0,n.g=!0,n.pPressed=!0,n.gPressed=!0,n.throwPressed=!0,n)}}const R=o>1.5?.55:1,b=E&&o<=h?.28:o<=h?.1:0;if(this.aiDecisionCooldown[i]===0&&o<1.85&&Math.random()<Math.min(.6,(f+b)*R)){const A=Math.random(),L=this.difficulty==="easy"?20:this.difficulty==="normal"?11:7;if(this.aiDecisionCooldown[i]=Math.max(4,Math.round(L*u.idleTimeoutScale)),c==="akira"){if(E&&o<=1.48&&A<Math.max(.75,u.guardBreakThrowWeight)){const $=Math.random();return $<.36?(d.push({forward:!0,p:!0,pPressed:!0}),n.down=!0,n.back=!0,n):$<.72?(d.push({down:!0,forward:!0,p:!0,k:!0,pPressed:!0,kPressed:!0,pkPressed:!0}),n.back=!0,n):(n.back=!0,n.p=!0,n.pPressed=!0,n)}const J=Math.random();if(J<.16)return d.push({dashFwdPressed:!0,forward:!0,p:!0,k:!0,pPressed:!0,kPressed:!0,pkPressed:!0}),n.back=!0,n;if(J<.32)return n.dashFwdPressed=!0,n.forward=!0,n.p=!0,n.k=!0,n.pPressed=!0,n.kPressed=!0,n.pkPressed=!0,n;if(J<.45)return n.dashFwdPressed=!0,n.forward=!0,n.p=!0,n.pPressed=!0,n;if(J<.56)return n.dashFwdPressed=!0,n.forward=!0,n.k=!0,n.kPressed=!0,n;if(J<.66&&o<=1.46)return d.push({k:!0}),n.dashFwdPressed=!0,n.forward=!0,n.k=!0,n.g=!0,n.kPressed=!0,n.gPressed=!0,n.kgPressed=!0,n;if(J<.76){for(let $=0;$<7;$++)d.push({down:!0});return d.push({forward:!0,p:!0,pPressed:!0}),n.down=!0,n}else return J<.85?(Math.random()<.5&&(n.forward=!0),n.p=!0,n.pPressed=!0,n):J<.93?(n.down=!0,Math.random()<.55&&(n.forward=!0),n.k=!0,n.kPressed=!0,n):(n.k=!0,n.kPressed=!0,n)}const I=E?Math.min(.82,Math.max(.55,u.guardBreakThrowWeight*1.35)):Math.min(.58,Math.max(.32,u.throwWeight*1.55));if(o<=h&&T&&A<I){const J=Ai(c,"throwBF"),$=Ai(c,"throwF"),st=Ai(c,"throwB"),dt=Math.random();return J&&dt<.42?(d.push({forward:!0,p:!0,g:!0,pPressed:!0,gPressed:!0,throwPressed:!0}),n.back=!0,n):$&&dt<.66?(n.forward=!0,n.p=!0,n.g=!0,n.pPressed=!0,n.gPressed=!0,n.throwPressed=!0,n):st&&dt<.84?(n.back=!0,n.p=!0,n.g=!0,n.pPressed=!0,n.gPressed=!0,n.throwPressed=!0,n):(n.p=!0,n.g=!0,n.pPressed=!0,n.gPressed=!0,n.throwPressed=!0,n)}const F=Math.random(),O=Math.max(.32,u.jabWeight),U=O+u.sigStrikeWeight,W=U+u.specialWeight,K=W+u.lowWeight;if(F<O)n.p=!0,n.pPressed=!0;else if(F<U){const J=Math.random();J<.25?(n.forward=!0,n.p=!0,n.pPressed=!0):J<.5?(n.forward=!0,n.k=!0,n.kPressed=!0):J<.72?(n.dashFwdPressed=!0,n.forward=!0,Math.random()<.5?(n.p=!0,n.pPressed=!0):(n.k=!0,n.kPressed=!0)):(n.back=!0,n.p=!0,n.pPressed=!0)}else if(F<W){const J=Math.random();sa(t.fighterId)&&J<.42?(n.up=!0,n.back=!0,n.k=!0,n.kPressed=!0):br(t.fighterId)&&J<.62?(n.down=!0,n.k=!0,n.g=!0,n.kPressed=!0,n.gPressed=!0,n.kgPressed=!0):J<.8?(n.p=!0,n.k=!0,n.pPressed=!0,n.kPressed=!0,n.pkPressed=!0):(n.k=!0,n.g=!0,n.kPressed=!0,n.gPressed=!0,n.kgPressed=!0)}else F<K?(n.down=!0,Math.random()<.45&&(n.forward=!0),n.k=!0,n.kPressed=!0):(n.back=!0,n.k=!0,n.kPressed=!0);return n}const _=Math.min(1.3,u.preferRange);return this.aiActionTimer[i]<=0&&(o>_?(this.aiAction[i]="approach",this.aiActionTimer[i]=14+Math.floor(Math.random()*14)):o<.92&&!x&&Math.random()<.22?(this.aiAction[i]="retreat",this.aiActionTimer[i]=8+Math.floor(Math.random()*8)):(this.aiAction[i]=Math.random()<.72?"approach":"idle",this.aiActionTimer[i]=10+Math.floor(Math.random()*10))),this.aiAction[i]==="approach"?(n.forward=!0,o>2.6&&Math.random()<.05&&(n.dashFwdPressed=!0)):this.aiAction[i]==="retreat"&&!x&&(n.back=!0),n}snapFighterForReplay(t){return{x:t.x,y:t.y,z:t.z,facingYaw:t.facingYaw,state:t.state,stateFrame:t.stateFrame,moveId:t.moveId,moveFrame:t.moveFrame,hitstunLow:t.hitstunLow,postThrowDown:t.postThrowDown,airLandBounce:t.airLandBounce,getupKind:t.getupKind,ringoutKind:t.ringoutKind,jumpAttackKind:t.jumpAttackKind,p1IsFar:t.p1IsFar,guardBlockClipId:t.guardBlockClipId,guardBlockFrames:t.guardBlockFrames,guardBlockTotal:t.guardBlockTotal,throwAttackerId:t.throwAttackerId,activeThrowSlot:t.activeThrowSlot,victoryVariant:t.victoryVariant,hatKnockedOff:t.hatKnockedOff}}recordReplayFrame(){if(!this.replayEnabled||this.autoTestLongDown)return;const t=[];for(let e=this.frameSfxStartIdx;e<this.sfxQueue.length;e++){const i=this.sfxQueue[e];i.kind!=="roundStart"&&i.kind!=="roundGo"&&i.kind!=="victory"&&t.push({...i})}this.replayRing.push({p1:this.snapFighterForReplay(this.p1),p2:this.snapFighterForReplay(this.p2),cameraShake:this.cameraShake,sfx:t}),this.replayRing.length>180&&this.replayRing.shift()}applyReplaySnap(t,e,i,n,a){t.fighterId=e.fighterId,t.name=e.name,t.x=i.x+(n.x-i.x)*a,t.y=i.y+(n.y-i.y)*a,t.z=i.z+(n.z-i.z)*a;let r=n.facingYaw-i.facingYaw;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;t.facingYaw=i.facingYaw+r*a,t.state=i.state,t.stateFrame=i.stateFrame,t.moveId=i.moveId,t.moveFrame=i.moveFrame,t.hitstunLow=i.hitstunLow,t.postThrowDown=i.postThrowDown,t.airLandBounce=i.airLandBounce,t.getupKind=i.getupKind??"normal",t.ringoutKind=i.ringoutKind,t.jumpAttackKind=i.jumpAttackKind,t.p1IsFar=i.p1IsFar,t.guardBlockClipId=i.guardBlockClipId??0,t.guardBlockFrames=i.guardBlockFrames??0,t.guardBlockTotal=i.guardBlockTotal??0,t.throwAttackerId=i.throwAttackerId,t.activeThrowSlot=i.activeThrowSlot,t.victoryVariant=i.victoryVariant;const o=t.hatKnockedOff;t.hatKnockedOff=i.hatKnockedOff,t.hatKnockImpulse=!o&&i.hatKnockedOff?[.8,2.2,.7]:null}getRenderFrame(){if(this.phase==="replay"&&this.replayClip.length>0){const t=this.replayClip.length-1,e=Math.min(t,this.replaySubTick),i=this.replayClip[e];return this.applyReplaySnap(this.replayP1,this.p1,i.p1,i.p1,0),this.applyReplaySnap(this.replayP2,this.p2,i.p2,i.p2,0),{p1:this.replayP1,p2:this.replayP2,phase:"replay",cameraShake:i.cameraShake*.5,replayProgress:t>0?Math.min(1,e/t):1,replayWinnerSlot:this.roundWinnerSlot}}return{p1:this.p1,p2:this.p2,phase:this.phase,cameraShake:this.cameraShake,replayProgress:0,replayWinnerSlot:this.roundWinnerSlot,introProgress:this.phase==="intro"?Math.min(1,this.phaseFrame/60):1}}getHudSnapshot(){const t=Math.floor(this.timerFrames/60),e=Math.floor(this.timerFrames%60/60*100);return{phase:this.phase,roundNumber:this.roundNumber,roundsToWin:Ja,timerSec:t,timerCentis:e,timerUnlimited:this.roundTimeLimitFrames===0,isReplay:this.phase==="replay",bannerTitle:this.bannerTitle,bannerSub:this.bannerSub,calloutP1:this.calloutP1,calloutP2:this.calloutP2,p1:{name:this.p1.name,hp:this.p1.hp,trailHp:this.p1.trailHp,maxHp:this.p1.maxHp,wins:this.p1.wins,combo:this.p1.comboCount,state:this.p1.state,lastMove:this.p1.lastMoveLabel},p2:{name:this.p2.name,hp:this.p2.hp,trailHp:this.p2.trailHp,maxHp:this.p2.maxHp,wins:this.p2.wins,combo:this.p2.comboCount,state:this.p2.state,lastMove:this.p2.lastMoveLabel},winnerSlot:this.winnerSlot}}};w(ri,"V60_TURN_NORMAL_60HZ",1820/65536*Math.PI*2*.5),w(ri,"V60_TURN_TRACK_60HZ",364/65536*Math.PI*2*.5),w(ri,"V60_TRACK_CONE_RAD",10920/65536*Math.PI*2),w(ri,"V60_MOVE_VOICE_ROW",{akira:{bp:4,dfP:1,dashP:1,throw:0,throwB:0,throwBF:0,pounce:1},pai:{pppk:4,throw:0,throwF:0,throwB:0,throwBF:0,pounce:1},lau:{pppk:4,throw:0,throwB:0,throwBF:0,pounce:1},wolf:{bp:4,throw:2,throwF:0,throwB:2,throwBF:0,pounce:1},jeffry:{throwF:0,throwB:0,throwBF:0,pounce:4},kage:{throw:0,throwF:0,throwB:2,throwBF:0,pounce:4},sarah:{p1:1,dashP:1,throw:0,throwF:0,pounce:1},jacky:{throw:0,throwF:0,pounce:1},dural:{}}),w(ri,"V60_MOVE_HIT_SFX_IDX",{akira:{bp:2,dfP:1,dashP:3,jk:5},pai:{somersault:9,pppk:4,jk:5},lau:{pppk:4,jk:5},wolf:{jk:5},jeffry:{jk:5},kage:{jk:5},sarah:{bp:10,somersault:9,jk:5},jacky:{bp:10,somersault:9,jk:5},dural:{dfP:1,sigPK:2,somersault:9,jk:5}}),w(ri,"V60_POUNCE_208_278",{akira:{shortDmg:20,highDmg:20,shortHit30:5,highHit30:5,shortDur30:36,highDur30:36,highHold66F:18,highImpact670:19,highG669:1,high170A:20,highOffX1702:0,highOffZ1706:.6},pai:{shortDmg:30,highDmg:40,shortHit30:7,highHit30:7,shortDur30:41,highDur30:41,highHold66F:18,highImpact670:19,highG669:2,high170A:18,highOffX1702:0,highOffZ1706:.14},lau:{shortDmg:30,highDmg:25,shortHit30:11,highHit30:11,shortDur30:35,highDur30:35,highHold66F:11,highImpact670:19,highG669:1,high170A:22,highOffX1702:0,highOffZ1706:.15},wolf:{shortDmg:30,highDmg:40,shortHit30:24,highHit30:24,shortDur30:37,highDur30:37,highHold66F:17,highImpact670:18,highG669:3,high170A:20,highOffX1702:.5,highOffZ1706:.26},jeffry:{shortDmg:30,highDmg:40,shortHit30:20,highHit30:18,shortDur30:56,highDur30:50,highHold66F:15,highImpact670:17,highG669:1,high170A:25,highOffX1702:0,highOffZ1706:.32},kage:{shortDmg:40,highDmg:30,shortHit30:21,highHit30:7,shortDur30:45,highDur30:65,highHold66F:24,highImpact670:25,highG669:1,high170A:26,highOffX1702:0,highOffZ1706:0},sarah:{shortDmg:30,highDmg:40,shortHit30:28,highHit30:28,shortDur30:43,highDur30:43,highHold66F:18,highImpact670:19,highG669:2,high170A:20,highOffX1702:.26,highOffZ1706:.25},jacky:{shortDmg:30,highDmg:40,shortHit30:28,highHit30:28,shortDur30:43,highDur30:43,highHold66F:18,highImpact670:19,highG669:2,high170A:20,highOffX1702:.26,highOffZ1706:.25},dural:{shortDmg:30,highDmg:30,shortHit30:7,highHit30:7,shortDur30:65,highDur30:65,highHold66F:24,highImpact670:25,highG669:1,high170A:26,highOffX1702:0,highOffZ1706:0}});let El=ri;const er=350,ir=.28,Hd=.35,So="vf1_gamepad_map_v1",zd={g:0,p:2,k:1,thr:5,pk:7,kg:6,start:9},U1=[{index:-1,label:"未割当 (None)"},{index:0,label:"A / × (Btn 0)"},{index:1,label:"B / ○ (Btn 1)"},{index:2,label:"X / □ (Btn 2)"},{index:3,label:"Y / △ (Btn 3)"},{index:4,label:"LB / L1 (Btn 4)"},{index:5,label:"RB / R1 (Btn 5)"},{index:6,label:"LT / L2 (Btn 6)"},{index:7,label:"RT / R2 (Btn 7)"},{index:8,label:"Back / Select (Btn 8)"},{index:9,label:"Start / Menu (Btn 9)"},{index:10,label:"L3 (Btn 10)"},{index:11,label:"R3 (Btn 11)"}];function _r(){return{...zd}}function Uh(s){const t=_r();if(!s||typeof s!="object")return t;const e=["g","p","k","thr","pk","kg","start"];for(const i of e){const n=s[i];typeof n=="number"&&Number.isInteger(n)&&n>=-1&&n<=15&&(t[i]=n)}return t}function Oi(s,t,e=Hd){const i=s[t];return i?!!i.pressed||typeof i.value=="number"&&i.value>=e:!1}function Ji(s,t){return t<0?!1:Oi(s,t,t===6||t===7?Hd:.5)}function bs(s,t=zd){if(!s||!s.connected)return{left:!1,right:!1,up:!1,down:!1,p:!1,k:!1,g:!1,thr:!1,pk:!1,kg:!1,start:!1,select:!1,confirmButton:!1,anyButton:!1};const e=s.buttons??[],i=s.axes??[],n=i[0]??0,a=i[1]??0;let r=n<-ir||Oi(e,14,.5),o=n>ir||Oi(e,15,.5),l=a<-ir||Oi(e,12,.5),c=a>ir||Oi(e,13,.5);if(s.mapping!=="standard"){if(i.length>=8){const E=i[6]??0,T=i[7]??0;E<-.5&&(r=!0),E>.5&&(o=!0),T<-.5&&(l=!0),T>.5&&(c=!0)}if(i.length>=10){const E=i[9];typeof E=="number"&&E>=-1.05&&E<=1.05&&((E<-.57||E>.86)&&(l=!0),E>-.86&&E<0&&(o=!0),E>-.28&&E<.57&&(c=!0),E>.28&&E<=1.05&&(r=!0))}}const h=Ji(e,t.g),d=Ji(e,t.p),u=Ji(e,t.k),m=Ji(e,t.thr)||d&&h,v=Ji(e,t.pk)||d&&u,p=Ji(e,t.kg)||u&&h,g=Ji(e,t.start),f=Oi(e,8,.5);let y=!1;const M=Math.min(e.length,12);for(let E=0;E<M;E++)if(Ji(e,E)){y=!0;break}const x=d||u||h||g||Oi(e,0,.5)||Oi(e,1,.5)||Oi(e,2,.5)||Oi(e,9,.5);return{left:r,right:o,up:l,down:c,p:d,k:u,g:h,thr:m,pk:v,kg:p,start:g,select:f,confirmButton:x,anyButton:y}}class N1{constructor(){w(this,"keys",new Set);w(this,"stickPointerId",null);w(this,"stickDirs",{left:!1,right:!1,up:!1,down:!1});w(this,"stickBallEl",null);w(this,"stickShaftEl",null);w(this,"stickGateEl",null);w(this,"stickDirDotMap",new Map);w(this,"padRectsDirty",!0);w(this,"cachedStickRect",null);w(this,"cachedActionRects",[]);w(this,"stickVisualDirty",!1);w(this,"pendingStickActive",!1);w(this,"pendingStickDx",0);w(this,"pendingStickDy",0);w(this,"pendingStickDirTag","");w(this,"lastStickActive",!1);w(this,"lastStickDx",9999);w(this,"lastStickDy",9999);w(this,"lastStickDirTag","");w(this,"lastRenderedBtn",{p:!1,k:!1,g:!1,throw:!1});w(this,"visualRafId",0);w(this,"actionPointers",new Map);w(this,"actionButtonsEl",[]);w(this,"activeActions",{p:!1,k:!1,g:!1,throw:!1});w(this,"extBtnHold",{p:0,k:0,g:0,throw:0});w(this,"extDirHoldFrames",0);w(this,"extLastDir",{dx:0,dy:0,tag:""});w(this,"editMode",!1);w(this,"p1Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});w(this,"p2Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});w(this,"p1PrevFacingRight",!0);w(this,"p2PrevFacingRight",!1);w(this,"p1LastFwdTap",0);w(this,"p1LastBackTap",0);w(this,"p2LastFwdTap",0);w(this,"p2LastBackTap",0);w(this,"p1Out",an());w(this,"p2Out",an());w(this,"enabled",!1);w(this,"local2p",!1);w(this,"rematchCallback",null);w(this,"pauseCallback",null);w(this,"gamepadChangeCallback",null);w(this,"gamepadAnyPressCallback",null);w(this,"gamepadMap",_r());w(this,"uiCaptureMode",!1);w(this,"prevGpStart",!1);w(this,"prevGpAny",!1);w(this,"prevGpConfirm",!1);w(this,"prevGpLeft",!1);w(this,"prevGpRight",!1);w(this,"prevGpUp",!1);w(this,"prevGpDown",!1);w(this,"prevGpRawBtns",new Array(16).fill(!1));w(this,"prevVpUi",{left:!1,right:!1,up:!1,down:!1,confirm:!1});w(this,"lastGpCount",-1);w(this,"lastGpLabel","");w(this,"gpIdleProbeTick",0);w(this,"onVisibilityChange",()=>{document.hidden&&(this.keys.clear(),this.clearTouchState())});w(this,"onGlobalTouchEnd",t=>{t.touches.length===0&&(this.actionPointers.size>0||this.stickPointerId!==null)&&this.clearTouchState()});w(this,"onGlobalTouchCancel",()=>{this.clearTouchState()});w(this,"onWindowLayoutChanged",()=>{this.padRectsDirty=!0});w(this,"onGamepadStatusChanged",()=>{this.refreshGamepadStatus()});w(this,"onKeyDown",t=>{if(!this.enabled||t.target instanceof HTMLInputElement||t.target instanceof HTMLSelectElement)return;const e=t.code;if((e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Space")&&t.preventDefault(),e==="Enter"&&this.rematchCallback){this.rematchCallback();return}this.keys.add(e)});w(this,"onKeyUp",t=>{this.keys.delete(t.code)});w(this,"onBlur",()=>{this.keys.clear(),this.clearTouchState()});w(this,"onGlobalPointerMove",t=>{if(this.editMode)return;if(t.pointerType==="mouse"&&t.buttons===0){(this.stickPointerId===t.pointerId||this.actionPointers.has(t.pointerId))&&this.onGlobalPointerEnd(t);return}if(this.stickPointerId===t.pointerId){this.updateStickFromPoint(t.clientX,t.clientY);return}const e=this.actionPointers.get(t.pointerId);e&&(e.x=t.clientX,e.y=t.clientY,this.recomputeActionButtons())});w(this,"onGlobalPointerEnd",t=>{this.stickPointerId===t.pointerId&&(this.stickPointerId=null,this.resetStickVisual()),this.actionPointers.delete(t.pointerId)&&this.recomputeActionButtons()});this.loadGamepadMap(),window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),document.addEventListener("visibilitychange",this.onVisibilityChange),window.addEventListener("pointermove",this.onGlobalPointerMove,{passive:!0}),window.addEventListener("pointerup",this.onGlobalPointerEnd,{passive:!0}),window.addEventListener("pointercancel",this.onGlobalPointerEnd,{passive:!0}),window.addEventListener("touchend",this.onGlobalTouchEnd,{passive:!0}),window.addEventListener("touchcancel",this.onGlobalTouchCancel,{passive:!0}),window.addEventListener("resize",this.onWindowLayoutChanged,{passive:!0}),window.addEventListener("gamepadconnected",this.onGamepadStatusChanged),window.addEventListener("gamepaddisconnected",this.onGamepadStatusChanged)}loadGamepadMap(){try{const t=window.localStorage.getItem(So);t&&(this.gamepadMap=Uh(JSON.parse(t)))}catch{this.gamepadMap=_r()}}getGamepadMap(){return{...this.gamepadMap}}setGamepadMap(t,e=!0){if(this.gamepadMap=Uh({...this.gamepadMap,...t}),e)try{window.localStorage.setItem(So,JSON.stringify(this.gamepadMap))}catch{}return this.getGamepadMap()}resetGamepadMap(){this.gamepadMap=_r();try{window.localStorage.removeItem(So)}catch{}return this.getGamepadMap()}setUiCaptureMode(t){this.uiCaptureMode=t}invalidatePadRects(){this.padRectsDirty=!0}ensurePadRects(){if(!this.padRectsDirty)return;this.padRectsDirty=!1;const t=this.stickGateEl;if(t){const e=t.getBoundingClientRect(),i=t.offsetWidth||146;e.width>4&&(this.cachedStickRect={cx:e.left+e.width*.5,cy:e.top+e.height*.5,radius:Math.max(24,e.width*.5),scaleX:Math.max(.25,e.width/Math.max(1,i)),localRadius:Math.max(24,i*.5)})}this.cachedActionRects=[];for(let e=0;e<this.actionButtonsEl.length;e++){const i=this.actionButtonsEl[e],n=i.getBoundingClientRect();if(n.width<=0||n.height<=0)continue;const a=i.classList.contains("round"),r=n.left+n.width*.5,o=n.top+n.height*.5,l=Math.max(n.width,n.height)*.5+8;this.cachedActionRects.push({el:i,name:i.dataset.vbtn,isRound:a,cx:r,cy:o,r2:l*l,left:n.left-4,right:n.right+4,top:n.top-4,bottom:n.bottom+4})}}onPauseShortcut(t){this.pauseCallback=t}onGamepadChange(t){this.gamepadChangeCallback=t,this.refreshGamepadStatus()}onGamepadAnyPress(t){this.gamepadAnyPressCallback=t}getConnectedGamepads(t=!1){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return[];if(!t&&this.lastGpCount===0&&(this.gpIdleProbeTick=(this.gpIdleProbeTick+1)%60,this.gpIdleProbeTick!==0))return[];const e=navigator.getGamepads(),i=[];if(!e)return i;for(let n=0;n<e.length;n++){const a=e[n];a&&a.connected&&i.push(a)}return i}formatGamepadLabel(t){if(!t)return"";const e=(t.id||"").toLowerCase();return e.includes("xbox")||e.includes("xinput")||e.includes("045e")?"Xbox":e.includes("dualsense")||e.includes("dualshock")||e.includes("054c")||e.includes("playstation")?"PS":e.includes("nintendo")||e.includes("pro controller")||e.includes("joy-con")||e.includes("057e")?"Switch":e.includes("8bitdo")?"8BitDo":"Gamepad"}refreshGamepadStatus(){var n;const t=this.getConnectedGamepads(!0),e=t.length,i=this.formatGamepadLabel(t[0]);(e!==this.lastGpCount||i!==this.lastGpLabel)&&(this.lastGpCount=e,this.lastGpLabel=i,(n=this.gamepadChangeCallback)==null||n.call(this,e,i))}pollGamepadSystem(){const t=this.getConnectedGamepads(),e=t.length;e!==this.lastGpCount&&this.refreshGamepadStatus();let i=!1,n=!1,a=!1,r=!1,o=!1,l=!1,c=!1,h=-1;const d=new Array(16).fill(!1);for(const M of t){const x=bs(M,this.gamepadMap);x.start&&(i=!0),x.anyButton&&(n=!0),x.confirmButton&&(a=!0),x.left&&(r=!0),x.right&&(o=!0),x.up&&(l=!0),x.down&&(c=!0);const E=M.buttons??[],T=Math.min(E.length,12);for(let P=0;P<T;P++)Ji(E,P)&&(d[P]=!0)}for(let M=0;M<12;M++)d[M]&&!this.prevGpRawBtns[M]&&h<0&&(h=M),this.prevGpRawBtns[M]=d[M];const u=i&&!this.prevGpStart,m=n&&!this.prevGpAny,v=a&&!this.prevGpConfirm,p=r&&!this.prevGpLeft,g=o&&!this.prevGpRight,f=l&&!this.prevGpUp,y=c&&!this.prevGpDown;return this.prevGpStart=i,this.prevGpAny=n,this.prevGpConfirm=a,this.prevGpLeft=r,this.prevGpRight=o,this.prevGpUp=l,this.prevGpDown=c,this.uiCaptureMode||(m&&this.gamepadAnyPressCallback&&this.gamepadAnyPressCallback(),u&&this.enabled&&this.pauseCallback&&this.pauseCallback()),{startPressed:u,anyPressed:m,confirmPressed:v,leftPressed:p,rightPressed:g,upPressed:f,downPressed:y,rawPressedButtonIdx:h,count:e}}pollVirtualPadUiNav(){if(this.editMode)return this.prevVpUi.left=!1,this.prevVpUi.right=!1,this.prevVpUi.up=!1,this.prevVpUi.down=!1,this.prevVpUi.confirm=!1,{leftPressed:!1,rightPressed:!1,upPressed:!1,downPressed:!1,confirmPressed:!1};const t=this.stickDirs.left,e=this.stickDirs.right,i=this.stickDirs.up,n=this.stickDirs.down,a=this.activeActions.p||this.activeActions.k||this.activeActions.g||this.activeActions.throw,r={leftPressed:t&&!this.prevVpUi.left,rightPressed:e&&!this.prevVpUi.right,upPressed:i&&!this.prevVpUi.up,downPressed:n&&!this.prevVpUi.down,confirmPressed:a&&!this.prevVpUi.confirm};return this.prevVpUi.left=t,this.prevVpUi.right=e,this.prevVpUi.up=i,this.prevVpUi.down=n,this.prevVpUi.confirm=a,r}setEnabled(t){this.enabled=t,t||(this.keys.clear(),this.clearTouchState())}setEditMode(t){this.editMode=t,t&&this.clearTouchState()}setLocal2P(t){this.local2p=t}onRematchShortcut(t){this.rematchCallback=t}bindVirtualPad(t){const e=t.querySelector("#vpad-stick-zone");this.stickGateEl=t.querySelector("#vpad-stick-gate"),this.stickBallEl=t.querySelector("#vpad-stick-ball"),this.stickShaftEl=t.querySelector("#vpad-stick-shaft"),this.stickDirDotMap.clear(),t.querySelectorAll("[data-stick-dir]").forEach(n=>{const a=n.dataset.stickDir;a&&this.stickDirDotMap.set(a,n)});const i=t.querySelectorAll("[data-vpad-btn-zone]");this.actionButtonsEl=Array.from(t.querySelectorAll("[data-vbtn]")),this.padRectsDirty=!0,e&&e.addEventListener("pointerdown",n=>{var a;this.editMode||(a=n.target)!=null&&a.closest(".vpad-resize-handle")||this.stickPointerId===null&&(this.ensurePadRects(),this.stickPointerId=n.pointerId,this.updateStickFromPoint(n.clientX,n.clientY))},{passive:!0}),i.forEach(n=>{n.addEventListener("pointerdown",a=>{var r;this.editMode||(r=a.target)!=null&&r.closest(".vpad-resize-handle")||(this.ensurePadRects(),this.actionPointers.set(a.pointerId,{x:a.clientX,y:a.clientY}),this.recomputeActionButtons())},{passive:!0})})}scheduleStickVisualFlush(){this.visualRafId===0&&(this.visualRafId=window.requestAnimationFrame(()=>{this.visualRafId=0,this.flushStickVisual()}))}flushStickVisual(){var a,r;if(!this.stickVisualDirty)return;this.stickVisualDirty=!1;const t=this.pendingStickActive,e=Math.round(this.pendingStickDx*2)*.5,i=Math.round(this.pendingStickDy*2)*.5,n=this.pendingStickDirTag;if(this.stickBallEl&&(t!==this.lastStickActive&&(this.stickBallEl.classList.toggle("active",t),this.lastStickActive=t),(e!==this.lastStickDx||i!==this.lastStickDy)&&(this.stickBallEl.style.transform=e===0&&i===0?"translate3d(-50%, -50%, 0)":`translate3d(calc(-50% + ${e}px), calc(-50% + ${i}px), 0)`)),this.stickShaftEl&&(e!==this.lastStickDx||i!==this.lastStickDy)){const o=Math.hypot(e,i);if(o>2){const l=Math.atan2(i,e)*180/Math.PI;this.stickShaftEl.style.transform=`translate3d(0, -50%, 0) rotate(${l.toFixed(1)}deg) scaleX(${o.toFixed(1)})`,this.stickShaftEl.style.opacity="1"}else this.stickShaftEl.style.opacity="0"}this.lastStickDx=e,this.lastStickDy=i,n!==this.lastStickDirTag&&(this.lastStickDirTag&&((a=this.stickDirDotMap.get(this.lastStickDirTag))==null||a.classList.remove("lit")),n&&((r=this.stickDirDotMap.get(n))==null||r.classList.add("lit")),this.lastStickDirTag=n)}setButtonVisuals(t,e,i,n){const a=this.lastRenderedBtn;if(!(a.p===t&&a.k===e&&a.g===i&&a.throw===n)){a.p=t,a.k=e,a.g=i,a.throw=n;for(let r=0;r<this.actionButtonsEl.length;r++){const o=this.actionButtonsEl[r],l=o.dataset.vbtn,c=l==="p"?t:l==="k"?e:l==="g"?i:n;o.classList.toggle("pressed",c)}}}updateStickFromPoint(t,e){this.ensurePadRects();const i=this.cachedStickRect;if(!i)return;const n=i.radius*.72,a=t-i.cx,r=e-i.cy,o=Math.hypot(a,r),l=Math.min(o,n),c=o>.001?a/o:0,h=o>.001?r/o:0,d=n*.19;let u=!1,m=!1,v=!1,p=!1,g="";if(o>=d){const f=Math.atan2(r,a)*180/Math.PI;f>=-22.5&&f<22.5?(m=!0,g="e"):f>=22.5&&f<67.5?(m=!0,p=!0,g="se"):f>=67.5&&f<112.5?(p=!0,g="s"):f>=112.5&&f<157.5?(u=!0,p=!0,g="sw"):f>=157.5||f<-157.5?(u=!0,g="w"):f>=-157.5&&f<-112.5?(u=!0,v=!0,g="nw"):f>=-112.5&&f<-67.5?(v=!0,g="n"):(m=!0,v=!0,g="ne")}this.stickDirs.left=u,this.stickDirs.right=m,this.stickDirs.up=v,this.stickDirs.down=p,this.pendingStickActive=!0,this.pendingStickDx=c*l/i.scaleX,this.pendingStickDy=h*l/i.scaleX,this.pendingStickDirTag=g,this.stickVisualDirty=!0,this.scheduleStickVisualFlush()}resetStickVisual(){this.stickDirs.left=!1,this.stickDirs.right=!1,this.stickDirs.up=!1,this.stickDirs.down=!1,this.pendingStickActive=!1,this.pendingStickDx=0,this.pendingStickDy=0,this.pendingStickDirTag="",this.stickVisualDirty=!0,this.scheduleStickVisualFlush()}recomputeActionButtons(){let t=!1,e=!1,i=!1,n=!1;if(this.actionPointers.size>0){this.ensurePadRects();const a=this.cachedActionRects;for(const r of this.actionPointers.values())for(let o=0;o<a.length;o++){const l=a[o];let c=!1;if(l.isRound){const h=r.x-l.cx,d=r.y-l.cy;c=h*h+d*d<=l.r2}else c=r.x>=l.left&&r.x<=l.right&&r.y>=l.top&&r.y<=l.bottom;c&&(l.name==="p"?t=!0:l.name==="k"?e=!0:l.name==="g"?i=!0:l.name==="throw"&&(n=!0))}}this.activeActions.p=t,this.activeActions.k=e,this.activeActions.g=i,this.activeActions.throw=n,this.setButtonVisuals(t,e,i,n)}clearTouchState(){this.stickPointerId=null,this.resetStickVisual(),this.actionPointers.clear(),this.recomputeActionButtons()}renderExternalPadState(t,e){var y;const i=e?t.back:t.forward,n=e?t.forward:t.back,a=t.up,r=t.down;let o=(n?1:0)-(i?1:0),l=(r?1:0)-(a?1:0),c="";a&&i?c="nw":a&&n?c="ne":r&&i?c="sw":r&&n?c="se":a?c="n":r?c="s":i?c="w":n&&(c="e"),c?(this.extLastDir={dx:o,dy:l,tag:c},this.extDirHoldFrames=6):this.extDirHoldFrames>0&&(this.extDirHoldFrames--,o=this.extLastDir.dx,l=this.extLastDir.dy,c=this.extLastDir.tag);const d=(((y=this.cachedStickRect)==null?void 0:y.localRadius)??73)*.68,u=Math.hypot(o,l);this.pendingStickActive=u>0,this.pendingStickDx=u>0?o/u*d:0,this.pendingStickDy=u>0?l/u*d:0,this.pendingStickDirTag=c,this.stickVisualDirty=!0,this.flushStickVisual();const m=t.p||t.pPressed,v=t.k||t.kPressed,p=t.g||t.gPressed,g=t.throwPressed||m&&p,f=6;this.extBtnHold.p=m?f:Math.max(0,this.extBtnHold.p-1),this.extBtnHold.k=v?f:Math.max(0,this.extBtnHold.k-1),this.extBtnHold.g=p?f:Math.max(0,this.extBtnHold.g-1),this.extBtnHold.throw=g?f:Math.max(0,this.extBtnHold.throw-1),this.setButtonVisuals(this.extBtnHold.p>0,this.extBtnHold.k>0,this.extBtnHold.g>0,this.extBtnHold.throw>0)}resetExternalPadState(){this.extBtnHold={p:0,k:0,g:0,throw:0},this.extDirHoldFrames=0,this.resetStickVisual(),this.setButtonVisuals(this.activeActions.p,this.activeActions.k,this.activeActions.g,this.activeActions.throw)}sampleP1(t){const e=this.keys,i=this.stickDirs,n=this.activeActions,a=!this.local2p,r=this.getConnectedGamepads(),o=this.uiCaptureMode?bs(null):bs(r[0],this.gamepadMap),l=e.has("KeyA")||a&&e.has("ArrowLeft")||i.left||o.left,c=e.has("KeyD")||a&&e.has("ArrowRight")||i.right||o.right,h=e.has("KeyW")||a&&e.has("ArrowUp")||i.up||o.up,d=e.has("KeyS")||a&&e.has("ArrowDown")||i.down||o.down,u=e.has("KeyJ")||e.has("KeyX")||n.p||o.p,m=e.has("KeyK")||e.has("KeyC")||n.k||o.k,v=e.has("KeyL")||e.has("KeyZ")||n.g||o.g,p=e.has("KeyU")||e.has("Space")||n.throw||o.thr||u&&v,g=e.has("KeyI")||o.pk||u&&m,f=e.has("KeyO")||o.kg||m&&v,y=t?c:l,M=t?l:c;t!==this.p1PrevFacingRight&&(this.p1PrevFacingRight=t,this.p1Prev.fwd=y,this.p1Prev.back=M);const x=performance.now(),E=y&&!this.p1Prev.fwd,T=M&&!this.p1Prev.back;let P=!1;E&&(x-this.p1LastFwdTap<er&&(P=!0),this.p1LastFwdTap=x);let R=!1;T&&(x-this.p1LastBackTap<er&&(R=!0),this.p1LastBackTap=x);const b=this.p1Out;return b.forward=y,b.back=M,b.up=h,b.down=d,b.p=u,b.k=m,b.g=v,b.pPressed=u&&!this.p1Prev.p,b.kPressed=m&&!this.p1Prev.k,b.gPressed=v&&!this.p1Prev.g,b.throwPressed=p&&!this.p1Prev.throw,b.pkPressed=g&&!this.p1Prev.pk,b.kgPressed=f&&!this.p1Prev.kg,b.dashFwdPressed=P,b.backstepPressed=R,this.p1Prev.p=u,this.p1Prev.k=m,this.p1Prev.g=v,this.p1Prev.throw=p,this.p1Prev.pk=g,this.p1Prev.kg=f,this.p1Prev.fwd=y,this.p1Prev.back=M,this.stickPointerId===null&&this.actionPointers.size===0&&!this.editMode&&this.renderKeyboardPadState(l,c,h,d,u,m,v,p),b}renderKeyboardPadState(t,e,i,n,a,r,o,l){var y;const c=(e?1:0)-(t?1:0),h=(n?1:0)-(i?1:0);let d="";i&&t?d="nw":i&&e?d="ne":n&&t?d="sw":n&&e?d="se":i?d="n":n?d="s":t?d="w":e&&(d="e");const m=(((y=this.cachedStickRect)==null?void 0:y.localRadius)??73)*.68,v=Math.hypot(c,h),p=v>0?c/v*m:0,g=v>0?h/v*m:0,f=v>0;(f!==this.lastStickActive||Math.round(p*2)*.5!==this.lastStickDx||Math.round(g*2)*.5!==this.lastStickDy||d!==this.lastStickDirTag)&&(this.pendingStickActive=f,this.pendingStickDx=p,this.pendingStickDy=g,this.pendingStickDirTag=d,this.stickVisualDirty=!0,this.flushStickVisual()),this.setButtonVisuals(a,r,o,l)}sampleP2(t){const e=this.keys,i=this.getConnectedGamepads(),n=this.uiCaptureMode?bs(null):bs(i[1],this.gamepadMap),a=e.has("ArrowLeft")||n.left,r=e.has("ArrowRight")||n.right,o=e.has("ArrowUp")||n.up,l=e.has("ArrowDown")||n.down,c=e.has("Numpad1")||e.has("KeyN")||n.p,h=e.has("Numpad2")||e.has("KeyM")||n.k,d=e.has("Numpad3")||e.has("Comma")||n.g,u=e.has("Numpad0")||e.has("Period")||n.thr||c&&d,m=e.has("Numpad4")||n.pk||c&&h,v=e.has("Numpad5")||n.kg||h&&d,p=t?r:a,g=t?a:r;t!==this.p2PrevFacingRight&&(this.p2PrevFacingRight=t,this.p2Prev.fwd=p,this.p2Prev.back=g);const f=performance.now();let y=!1;p&&!this.p2Prev.fwd&&(f-this.p2LastFwdTap<er&&(y=!0),this.p2LastFwdTap=f);let M=!1;g&&!this.p2Prev.back&&(f-this.p2LastBackTap<er&&(M=!0),this.p2LastBackTap=f);const x=this.p2Out;return x.forward=p,x.back=g,x.up=o,x.down=l,x.p=c,x.k=h,x.g=d,x.pPressed=c&&!this.p2Prev.p,x.kPressed=h&&!this.p2Prev.k,x.gPressed=d&&!this.p2Prev.g,x.throwPressed=u&&!this.p2Prev.throw,x.pkPressed=m&&!this.p2Prev.pk,x.kgPressed=v&&!this.p2Prev.kg,x.dashFwdPressed=y,x.backstepPressed=M,this.p2Prev.p=c,this.p2Prev.k=h,this.p2Prev.g=d,this.p2Prev.throw=u,this.p2Prev.pk=m,this.p2Prev.kg=v,this.p2Prev.fwd=p,this.p2Prev.back=g,x}dispose(){this.visualRafId!==0&&(window.cancelAnimationFrame(this.visualRafId),this.visualRafId=0),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),document.removeEventListener("visibilitychange",this.onVisibilityChange),window.removeEventListener("pointermove",this.onGlobalPointerMove),window.removeEventListener("pointerup",this.onGlobalPointerEnd),window.removeEventListener("pointercancel",this.onGlobalPointerEnd),window.removeEventListener("touchend",this.onGlobalTouchEnd),window.removeEventListener("touchcancel",this.onGlobalTouchCancel),window.removeEventListener("resize",this.onWindowLayoutChanged),window.removeEventListener("gamepadconnected",this.onGamepadStatusChanged),window.removeEventListener("gamepaddisconnected",this.onGamepadStatusChanged)}}function G1(s,t){const e=t?s.back:s.forward,i=t?s.forward:s.back;let n="●";s.up&&e?n="↖":s.up&&i?n="↗":s.down&&e?n="↙":s.down&&i?n="↘":s.up?n="↑":s.down?n="↓":e?n="←":i&&(n="→");const a=[];return(s.p||s.pPressed)&&a.push("P"),(s.k||s.kPressed)&&a.push("K"),(s.g||s.gPressed)&&a.push("G"),s.throwPressed&&!(s.p&&s.g)&&a.push("P+G"),{arrow:n,buttons:a}}function H1(s,t){s.forward=t==="F"||t==="UF"||t==="DF",s.back=t==="B"||t==="UB"||t==="DB",s.up=t==="U"||t==="UF"||t==="UB",s.down=t==="D"||t==="DF"||t==="DB"}function z1(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t,i=o=>bn(e,o).chain60,n=o=>Ud(e,o),a=[];a.push({id:"pp",name:"2連パンチ (P-P)",command:"P → P",expectedSeq:["p1","p2"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:26,dir:"N"}]}),a.push({id:"pk",name:"ワンツーキック (P-K)",command:"P → K",expectedSeq:["p1","pk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&a.push({id:"ppp",name:"3連パンチ (P-P-P)",command:"P → P → P",expectedSeq:["p1","p2","p3"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&e!=="wolf"&&e!=="jeffry"&&a.push({id:"ppk",name:"3連コンビネーション (P-P-K)",command:"P → P → K",expectedSeq:["p1","p2","ppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:38,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="kage"||e==="dural")&&a.push({id:"pppk",name:"4連コンボ (P-P-P-K)",command:"P → P → P → K",expectedSeq:["p1","p2","p3","pppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:48,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="dural")&&a.push({id:"pppkLow",name:"4連下段派生 (P-P-P-↓+K)",command:"P → P → P → ↓+K",expectedSeq:["p1","p2","p3","pppkLow"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"D"},{frames:1,dir:"D",k:!0,kTap:!0},{frames:45,dir:"N"}]}),e==="jacky"&&a.push({id:"ppbpK",name:"ビート&スピン (P-P-←+P-K)",command:"P → P → ←+P → K",expectedSeq:["p1","p2","ppbp","ppbpK"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"B"},{frames:1,dir:"B",p:!0,pTap:!0},{frames:Math.max(4,i("ppbp")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:42,dir:"N"}]}),e==="jacky"&&a.push({id:"kk",name:"2連キック (K-K)",command:"K → K",expectedSeq:["k","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",k:!0,kTap:!0},{frames:Math.max(5,i("k")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:36,dir:"N"}]}),e==="sarah"&&a.push({id:"combo-somersault",name:"コンボサマーソルト (P-P-P-←+K)",command:"P → P → P → ←+K",expectedSeq:["p1","p2","p3","somersault"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"B"},{frames:1,dir:"B",k:!0,kTap:!0},{frames:48,dir:"N"}]},{id:"kp",name:"ハイキックストレート (K-P)",command:"K → P",expectedSeq:["k","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",k:!0,kTap:!0},{frames:Math.max(5,i("k")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:34,dir:"N"}]},{id:"fp-k",name:"ダブルジョイントバット (→+P-K)",command:"→+P → K",expectedSeq:["fp","pk"],setup:"close",buildSteps:()=>[{frames:1,dir:"F",p:!0,pTap:!0},{frames:Math.max(5,i("fp")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:38,dir:"N"}]}),br(e)&&a.push({id:"lowKG",name:n("lowKG"),command:"↓ + K+G",expectedSeq:["lowKG"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,g:!0,kTap:!0,gTap:!0},{frames:48,dir:"N"}]}),sa(e)&&a.push({id:"somersault",name:"サマーソルトキック (↖+K)",command:"↖(後上) + K",expectedSeq:["somersault"],setup:"mid",buildSteps:()=>[{frames:2,dir:"UB",k:!0,kTap:!0},{frames:48,dir:"N"}]}),e==="akira"?a.push({id:"fp",name:"上歩頂肘 Elbow (→+P)",command:"→ + P",expectedSeq:["fp"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,pTap:!0},{frames:32,dir:"N"}]},{id:"dashP",name:"裡門頂肘 Dashing Elbow (→→+P)",command:"→→ + P",expectedSeq:["dashP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",p:!0,pTap:!0},{frames:40,dir:"N"}]},{id:"dfP",name:"猛虎硬爬山 Single Palm (↓長押し→+P)",command:"↓(長押し) → → + P",expectedSeq:["dfP"],setup:"mid",buildSteps:()=>[{frames:10,dir:"D"},{frames:2,dir:"F",p:!0,pTap:!0},{frames:36,dir:"N"}]},{id:"cp",name:"掃冲拳 Low Punch (↓+P)",command:"↓ + P",expectedSeq:["cp"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:28,dir:"N"}]},{id:"ck",name:"ローキック Low Kick (↓+K)",command:"↓ + K",expectedSeq:["ck"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"dfK",name:"側腿 Side Kick (↘+K)",command:"↘ + K",expectedSeq:["dfK"],setup:"close",buildSteps:()=>[{frames:2,dir:"DF",k:!0,kTap:!0},{frames:40,dir:"N"}]},{id:"dashK",name:"連環腿（単発）(→→+K)",command:"→→ + K",expectedSeq:["dashK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",k:!0,kTap:!0},{frames:48,dir:"N"}]},{id:"dashKK",name:"連環腿（2連）(→→+K, K)",command:"→→ + K → K",expectedSeq:["dashK","dashKK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:1,dir:"F",k:!0,kTap:!0},{frames:10,dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:52,dir:"N"}]},{id:"bp",name:"鉄山靠 Body Check (←→→+P+K)",command:"← → → + P + K",expectedSeq:["bp"],setup:"mid",buildSteps:()=>[{frames:4,dir:"B"},{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",p:!0,k:!0,pTap:!0,kTap:!0},{frames:44,dir:"N"}]},{id:"spPPPK",name:"連捶背旋腿 (→→+P+K, P, P, K)",command:"→→+P+K → P → P → K",expectedSeq:["spP","spPP","spPPP","spPPPK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:1,dir:"F",p:!0,k:!0,pTap:!0,kTap:!0},{frames:Math.max(4,i("spP")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("spPP")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("spPPP")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:52,dir:"N"}]},{id:"sigKG",name:"独歩頂膝 Knee (→→+K+G→G離し)",command:"→→ + K+G → G離し",expectedSeq:["sigKG"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",k:!0,g:!0,kTap:!0,gTap:!0},{frames:2,dir:"F",k:!0,g:!1},{frames:46,dir:"N"}]}):a.push({id:"fp",name:n("fp"),command:"→ + P",expectedSeq:["fp"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,pTap:!0},{frames:32,dir:"N"}]},{id:"fk",name:n("fk"),command:"→ + K",expectedSeq:["fk"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"cp",name:n("cp"),command:"↓ + P",expectedSeq:["cp"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:28,dir:"N"}]},{id:"ck",name:n("ck"),command:"↓ + K",expectedSeq:["ck"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"dfP",name:n("dfP"),command:"↘ + P",expectedSeq:["dfP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",p:!0,pTap:!0},{frames:34,dir:"N"}]},{id:"dfK",name:n("dfK"),command:"↘ + K",expectedSeq:["dfK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",k:!0,kTap:!0},{frames:42,dir:"N"}]},{id:"bp",name:n("bp"),command:"← + P",expectedSeq:["bp"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",p:!0,pTap:!0},{frames:36,dir:"N"}]},{id:"bk",name:n("bk"),command:"← + K",expectedSeq:["bk"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",k:!0,kTap:!0},{frames:38,dir:"N"}]},{id:"dashP",name:n("dashP"),command:"→→ + P",expectedSeq:["dashP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",p:!0,pTap:!0},{frames:42,dir:"N"}]},{id:"dashK",name:n("dashK"),command:"→→ + K",expectedSeq:["dashK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",k:!0,kTap:!0},{frames:48,dir:"N"}]},{id:"sigPK",name:n("sigPK"),command:"P + K",expectedSeq:["sigPK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",p:!0,k:!0,pTap:!0,kTap:!0},{frames:40,dir:"N"}]},{id:"sigKG",name:n("sigKG"),command:"K + G",expectedSeq:["sigKG"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",k:!0,g:!0,kTap:!0,gTap:!0},{frames:40,dir:"N"}]}),e==="akira"?a.push({id:"akira-no-pg",name:"P+G通常投げなし確認 (原作仕様)",command:"P + G (投げ不発)",expectedSeq:[],expectNoThrow:!0,setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]},{id:"akira-trip",name:"引っ掛け Trip (←+P ガード中)",command:"← + P (相手ガード中)",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"guarding",buildSteps:()=>[{frames:2,dir:"B",p:!0,pTap:!0},{frames:20,dir:"N"}]},{id:"akira-pushout",name:"心意把 Push-Out (↙→+P ガード中)",command:"↙ → + P (相手ガード中)",expectedSeq:["throwBF"],expectThrowExec:!0,expectThrowSlot:"throwBF",setup:"guarding",buildSteps:()=>[{frames:4,dir:"DB"},{frames:2,dir:"F",p:!0,pTap:!0},{frames:20,dir:"N"}]},{id:"akira-rev-body",name:"鷂子穿林 Reverse Body Check (←↘+P+K)",command:"← ↘ + P + K (相手ガード中)",expectedSeq:["throwB"],expectThrowExec:!0,expectThrowSlot:"throwB",setup:"guarding",buildSteps:()=>[{frames:4,dir:"B"},{frames:2,dir:"DF",p:!0,k:!0,pTap:!0,kTap:!0},{frames:20,dir:"N"}]}):a.push({id:"throw",name:"通常投げ (P+G)",command:"P + G",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]});const r=e==="akira"?void 0:Or[e];if(r&&(r.throwF&&a.push({id:"cmd-throw-f",name:r.throwF.label,command:r.throwF.cmd,expectedSeq:["throwF"],expectThrowExec:!0,expectThrowSlot:"throwF",setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwB&&a.push({id:"cmd-throw-b",name:r.throwB.label,command:r.throwB.cmd,expectedSeq:["throwB"],expectThrowExec:!0,expectThrowSlot:"throwB",setup:"close",buildSteps:()=>[{frames:2,dir:"B",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwBF)){const o=e==="wolf";a.push({id:"cmd-throw-bf",name:r.throwBF.label,command:r.throwBF.cmd,expectedSeq:["throwBF"],expectThrowExec:!0,expectThrowSlot:"throwBF",setup:"close",buildSteps:()=>o?[{frames:3,dir:"B"},{frames:3,dir:"DB"},{frames:3,dir:"D"},{frames:3,dir:"DF"},{frames:2,dir:"F",p:!0,pTap:!0},{frames:20,dir:"N"}]:[{frames:4,dir:"B"},{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]})}return Cr(e)&&a.push({id:"lowDown",name:e==="akira"?"槍下炮 Ground Punch (↘+P)":"ダウン攻撃 (↓+P)",command:e==="akira"?"↘ + P (相手ダウン中)":"↓ + P (相手ダウン中)",expectedSeq:["lowDown"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:e==="akira"?"DF":"D",p:!0,pTap:!0},{frames:62,dir:"N"}]}),a.push({id:"pounce",name:e==="akira"?"撃崩捶 Jumping Punch (↑+P)":"飛び込みダウン (↑+P)",command:"↑ + P (相手ダウン中)",expectedSeq:["pounce"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:"U",p:!0,pTap:!0},{frames:84,dir:"N"}]}),a}class V1{constructor(){w(this,"fighterId","akira");w(this,"cases",[]);w(this,"results",new Map);w(this,"queue",[]);w(this,"activeCase",null);w(this,"steps",[]);w(this,"stepIdx",0);w(this,"stepFrame",0);w(this,"activeEngine",null);w(this,"observedSeq",[]);w(this,"observedThrowExec",!1);w(this,"observedThrowSlot",null);w(this,"observedDownHit",!1);w(this,"lastTrackedMove",null);w(this,"lastTrackedState","");w(this,"settleFrames",0);w(this,"waitFinishFrames",0);w(this,"postMovePauseFrames",0);w(this,"manualSeq",[]);w(this,"manualLastMove",null);w(this,"manualLastState","");w(this,"manualIdleFrames",0);w(this,"lastFrameInput",an());w(this,"isAutoRunning",!1);w(this,"loopAll",!1);w(this,"loopCount",0);w(this,"activeAutoLabel","");w(this,"onStatusChange",null)}setFighter(t){var e;this.stopAuto(),this.fighterId=t,this.cases=z1(t),this.results.clear();for(const i of this.cases)this.results.set(i.id,{auto:"idle",manual:!1,detail:""});this.manualSeq=[],this.manualLastMove=null,(e=this.onStatusChange)==null||e.call(this)}stopAuto(){var t;this.activeEngine&&(this.activeEngine.autoTestLongDown=!1,this.activeEngine=null),this.queue=[],this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.loopCount=0,this.activeAutoLabel="",this.lastFrameInput=an(),(t=this.onStatusChange)==null||t.call(this)}runSingle(t,e){const i=this.cases.find(n=>n.id===t);i&&(this.stopAuto(),this.activeEngine=e,e.autoTestLongDown=!0,this.loopAll=!1,this.queue=[i],this.startNextCase(e))}runAll(t){this.stopAuto();for(const e of this.cases){const i=this.results.get(e.id);i&&(i.auto="idle",i.detail="")}this.activeEngine=t,t.autoTestLongDown=!0,this.loopAll=!0,this.loopCount=1,this.queue=[...this.cases],this.startNextCase(t)}startNextCase(t){var o,l;let e=this.queue.shift()??null;if(!e&&this.loopAll&&this.cases.length>0&&(this.loopCount++,this.queue=[...this.cases],e=this.queue.shift()??null),!e){t.autoTestLongDown=!1,this.activeEngine=null,this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.activeAutoLabel="",this.lastFrameInput=an(),(o=this.onStatusChange)==null||o.call(this);return}this.activeCase=e,this.isAutoRunning=!0,t.autoTestLongDown=!0,this.activeAutoLabel=this.loopAll?`[∞ #${this.loopCount}] ${e.name} [${e.command}]`:`${e.name} [${e.command}]`,this.steps=e.buildSteps(this.fighterId),this.stepIdx=0,this.stepFrame=0,this.observedSeq=[],this.observedThrowExec=!1,this.observedThrowSlot=null,this.observedDownHit=!1,this.lastTrackedMove=null,this.lastTrackedState="",this.settleFrames=14,this.waitFinishFrames=0,this.postMovePauseFrames=0;const i=this.results.get(e.id);i&&(i.auto="running",i.detail="実行中..."),t.abortActiveThrow(),t.phase="fighting",t.phaseFrame=60,t.timerFrames=1800,t.hitstopFrames=0,t.bannerTitle="",t.bannerSub="";const n=t.p1,a=t.p2;n.hp=n.maxHp,n.trailHp=n.maxHp,a.hp=a.maxHp,a.trailHp=a.maxHp,n.state="idle",n.stateFrame=0,n.moveId=null,n.moveFrame=0,n.bufferedChain=null,n.nextBufferedChain=null,n.y=0,n.vx=0,n.vy=0,n.vz=0,n.comboCount=0,a.y=0,a.vx=0,a.vy=0,a.vz=0,a.invulnFrames=0,a.downHitTaken=!1,a.moveId=null,a.moveFrame=0,a.bufferedChain=null,a.nextBufferedChain=null;const r=e.setup==="close"||e.setup==="guarding"?.43:e.setup==="downed"?.5:.54;n.x=-r,n.z=0,n.facingYaw=Math.PI*.5,a.x=r,a.z=0,a.facingYaw=-Math.PI*.5,e.setup==="downed"?(a.state="knockdown",a.stateFrame=2,a.postThrowDown=!1):e.setup==="guarding"?(t.setDifficulty("debug_guard_high"),a.state="guard_high",a.stateFrame=0):(t.difficulty==="debug_guard_high"&&t.setDifficulty("dummy"),a.state="idle",a.stateFrame=0),(l=this.onStatusChange)==null||l.call(this)}produceAutoInput(t){if(!this.activeCase)return null;const e=an();if(this.settleFrames>0)return this.settleFrames--,this.lastFrameInput=e,e;if(t.timerFrames=1800,t.p1.hp<50&&(t.p1.hp=t.p1.maxHp,t.p1.trailHp=t.p1.maxHp),t.p2.hp<50&&(t.p2.hp=t.p2.maxHp,t.p2.trailHp=t.p2.maxHp),this.stepIdx<this.steps.length){const n=this.steps[this.stepIdx];return H1(e,n.dir),e.p=!!n.p,e.k=!!n.k,e.g=!!n.g,this.stepFrame===0&&(e.pPressed=!!n.pTap,e.kPressed=!!n.kTap,e.gPressed=!!n.gTap,e.dashFwdPressed=!!n.dashFwd,e.throwPressed=!!(e.p&&e.g&&(e.pPressed||e.gPressed)),e.pkPressed=!!(e.p&&e.k&&(e.pPressed||e.kPressed)),e.kgPressed=!!(e.k&&e.g&&(e.kPressed||e.gPressed))),this.stepFrame++,this.stepFrame>=n.frames&&(this.stepIdx++,this.stepFrame=0),this.lastFrameInput=e,e}return(t.p1.state==="attack"||t.p1.state==="throw_exec"||t.p1.state==="jump"||t.p1.state==="getup"||t.p1.y>.02)&&this.waitFinishFrames<360?(this.waitFinishFrames++,this.lastFrameInput=e,e):this.postMovePauseFrames<42?(this.postMovePauseFrames++,this.lastFrameInput=e,e):(this.finishActiveCase(t),this.lastFrameInput=e,e)}observeAfterStep(t,e,i){if(this.activeCase){if(t.state==="attack"&&t.moveId&&(t.moveId!==this.lastTrackedMove||t.moveFrame<=1&&this.lastTrackedState!=="attack")&&this.observedSeq[this.observedSeq.length-1]!==t.moveId&&this.observedSeq.push(t.moveId),t.state==="throw_exec"){const n=t.activeThrowSlot??"throw";this.observedThrowExec=!0,this.observedThrowSlot=n,this.observedSeq[this.observedSeq.length-1]!==n&&this.observedSeq.push(n)}(i!=null&&i.downHitTaken||this.activeCase.expectDownHit&&t.moveHitCount>0)&&(this.observedDownHit=!0),this.lastTrackedMove=t.moveId,this.lastTrackedState=t.state;return}e&&(this.lastFrameInput=e),t.state==="attack"&&t.moveId?(this.manualIdleFrames=0,(t.moveId!==this.manualLastMove||t.moveFrame<=1&&this.manualLastState!=="attack")&&(this.manualSeq.push(t.moveId),this.manualSeq.length>8&&this.manualSeq.shift(),this.checkManualMatches(!1,null))):t.state==="throw_exec"&&this.manualLastState!=="throw_exec"?(this.manualIdleFrames=0,this.checkManualMatches(!0,t.activeThrowSlot??"throw")):(t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch")&&(this.manualIdleFrames++,this.manualIdleFrames===24&&(this.manualSeq=[])),this.manualLastMove=t.moveId,this.manualLastState=t.state}checkManualMatches(t,e){var n;let i=!1;for(const a of this.cases){const r=this.results.get(a.id);if(!(!r||r.manual||a.expectNoThrow)){if(a.expectThrowExec){t&&(!a.expectThrowSlot||a.expectThrowSlot===e)&&(r.manual=!0,i=!0);continue}a.expectedSeq.length>0&&this.seqContainsSubsequence(this.manualSeq,a.expectedSeq)&&(r.manual=!0,i=!0)}}i&&((n=this.onStatusChange)==null||n.call(this))}seqContainsSubsequence(t,e){if(e.length===0||t.length<e.length)return!1;for(let i=0;i<=t.length-e.length;i++){let n=!0;for(let a=0;a<e.length;a++)if(t[i+a]!==e[a]){n=!1;break}if(n)return!0}return!1}finishActiveCase(t){const e=this.activeCase;if(!e)return;const i=this.results.get(e.id);if(i){let n=!1;e.expectNoThrow?(n=!this.observedThrowExec&&!this.observedSeq.includes("throw"),i.detail=n?"不発OK (原作準拠)":`誤発動: ${this.observedSeq.join("→")}`):e.expectThrowExec?(n=this.observedThrowExec&&(!e.expectThrowSlot||this.observedThrowSlot===e.expectThrowSlot),i.detail=n?`投げ成立 OK (${this.observedThrowSlot??"throw"})`:`未成立 (期待:${e.expectThrowSlot??"throw"} / 実測:${this.observedThrowSlot??this.observedSeq.join("→")??"なし"})`):e.expectDownHit?(n=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq)&&this.observedDownHit,i.detail=n?`ダウン命中 OK (${this.observedSeq.join("→")})`:`NG (技:${this.observedSeq.join("→")||"なし"} / 命中:${this.observedDownHit?"済":"未"})`):(n=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq),i.detail=n?`OK (${this.observedSeq.join("→")})`:`NG (期待:${e.expectedSeq.join("→")} / 実測:${this.observedSeq.join("→")||"なし"})`),i.auto=n?"pass":"fail"}this.startNextCase(t)}}const K1=149.625,W1=Math.tan(42*Math.PI/360);function Y1(s){const t=Math.max(40,s),e=Math.atan(K1/t*W1);return Math.max(10,Math.min(75,e*360/Math.PI))}const Js=[{frame30:0,mode:1,focalScale:232,pos:[2,1,9],look:[0,1,0]},{frame30:1,mode:1,focalScale:232,pos:[2,1,9],look:[0,1,0]},{frame30:90,mode:0,focalScale:232,pos:[-2,1,9],look:[0,1,0]},{frame30:91,mode:0,focalScale:232,pos:[-1.61,.54,4.05],look:[-.3,.65,1.1]},{frame30:103,mode:2,focalScale:170,pos:[-8.1,.24,1.84],look:[.15,.65,1.1]},{frame30:194,mode:0,focalScale:150,pos:[-3,.24,5.1],look:[.15,.65,1.1]},{frame30:195,mode:1,focalScale:400,pos:[-5,.3,10],look:[0,.5,0]},{frame30:223,mode:0,focalScale:400,pos:[-5,.3,10],look:[3,.5,0]},{frame30:224,mode:1,focalScale:150,pos:[3.1,.5,5.4],look:[1.95,.8,0]},{frame30:270,mode:0,focalScale:150,pos:[-.27,.5,6.46],look:[2.5,.8,0]},{frame30:271,mode:1,focalScale:150,pos:[8,1,5],look:[0,1,0]},{frame30:331,mode:1,focalScale:150,pos:[3.7,.15,1.5],look:[.85,.45,0]},{frame30:360,mode:0,focalScale:150,pos:[3,.15,1.2],look:[.85,.45,0]},{frame30:361,mode:0,focalScale:450,pos:[-10,1,-8],look:[0,1,0]},{frame30:411,mode:1,focalScale:300,pos:[-.1,1.21,2.55],look:[.55,.9,0]},{frame30:500,mode:0,focalScale:300,pos:[-10,.5,12],look:[0,.5,0]},{frame30:501,mode:1,focalScale:500,pos:[0,1,15],look:[0,1,0]},{frame30:523,mode:0,focalScale:500,pos:[0,1,15],look:[2.4,1,0]},{frame30:524,mode:0,focalScale:250,pos:[0,1,3],look:[2.4,1,0]},{frame30:538,mode:0,focalScale:250,pos:[2.55,.25,6.35],look:[1.65,.6,0]},{frame30:591,mode:1,focalScale:250,pos:[1,1.5,2.35],look:[-.95,1.3,0]},{frame30:680,mode:0,focalScale:250,pos:[-.45,1.5,2.35],look:[-.95,1.3,0]},{frame30:681,mode:1,focalScale:150,pos:[-5,1.19,.89],look:[0,1,0]},{frame30:741,mode:1,focalScale:150,pos:[5,1.19,.89],look:[0,1,0]},{frame30:850,mode:0,focalScale:150,pos:[12.3,1.19,.89],look:[0,1,0]}];function X1(s){let t=0;for(let m=0;m<Js.length&&s>=Js[m].frame30;m++)t=m;const e=Js[t],i=Js[Math.min(Js.length-1,t+1)],n=Y1(e.focalScale);if(e.mode===0||e===i||i.frame30<=e.frame30)return{pos:[e.pos[0],e.pos[1],e.pos[2]],look:[e.look[0],e.look[1],e.look[2]],fov:n,keyIndex:t};const a=i.frame30-e.frame30,r=Math.max(0,Math.min(1,(s-e.frame30)/a));if(e.mode===1)return{pos:[e.pos[0]+(i.pos[0]-e.pos[0])*r,e.pos[1]+(i.pos[1]-e.pos[1])*r,e.pos[2]+(i.pos[2]-e.pos[2])*r],look:[e.look[0]+(i.look[0]-e.look[0])*r,e.look[1]+(i.look[1]-e.look[1])*r,e.look[2]+(i.look[2]-e.look[2])*r],fov:n,keyIndex:t};const o=Math.hypot(e.pos[0]-e.look[0],e.pos[1]-e.look[1],e.pos[2]-e.look[2]),l=e.pos[0]+(i.pos[0]-e.pos[0])*r,c=e.pos[1]+(i.pos[1]-e.pos[1])*r,h=e.pos[2]+(i.pos[2]-e.pos[2])*r,d=Math.max(.001,Math.hypot(l-e.look[0],c-e.look[1],h-e.look[2])),u=o/d;return{pos:[e.look[0]+(l-e.look[0])*u,e.look[1]+(c-e.look[1])*u,e.look[2]+(h-e.look[2])*u],look:[e.look[0],e.look[1],e.look[2]],fov:n,keyIndex:t}}const nr=[{id:"cut1_sarah_vs_kage",start30:0,end30:194,p1Id:"sarah",p2Id:"kage",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"SARAH BRYANT",p2Name:"KAGE-MARU"},{id:"cut2_pai_vs_jacky",start30:194,end30:270,p1Id:"pai",p2Id:"jacky-2p",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.5,0],p1Name:"PAI CHAN",p2Name:"JACKY BRYANT"},{id:"cut3_jeffry_vs_wolf",start30:270,end30:360,p1Id:"jeffry",p2Id:"wolf",stageRingId:"jacky",p1Start:[-.6,0],p2Start:[.6,0],p1Name:"JEFFRY McWILD",p2Name:"WOLF HAWKFIELD"},{id:"cut4_sarah_vs_lau",start30:360,end30:410,p1Id:"sarah",p2Id:"lau",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"SARAH BRYANT",p2Name:"LAU CHAN"},{id:"cut5_kage_vs_sarah",start30:410,end30:500,p1Id:"kage",p2Id:"sarah",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"KAGE-MARU",p2Name:"SARAH BRYANT"},{id:"cut6_jacky_vs_jeffry",start30:500,end30:590,p1Id:"jacky-2p",p2Id:"jeffry",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"JACKY BRYANT",p2Name:"JEFFRY McWILD"},{id:"cut7_akira_vs_lau",start30:590,end30:900,p1Id:"akira-2p",p2Id:"lau",stageRingId:"jacky",p1Start:[-1.3,0],p2Start:[.3,.5],p1Name:"AKIRA YUKI",p2Name:"LAU CHAN"}];function j1(s){return s<242?{bank:1,id:Math.max(0,s-1)}:{bank:2,id:s-242}}function Se(s,t,e,i=0){const{bank:n,id:a}=j1(e);return{frame30:s,actor:t,vid:e,bank:n,id:a,flags:i}}const Nh=[Se(90,0,1,0),Se(100,0,9,0),Se(194,0,133,0),Se(200,0,60,0),Se(206,0,61,0),Se(213,0,340,0),Se(270,0,57,0),Se(282,0,113,15),Se(360,0,238,15),Se(420,0,320,15),Se(505,0,133,0),Se(511,0,60,0),Se(517,0,61,0),Se(529,0,9,0),Se(692,0,4,0),Se(707,0,130,0),Se(712,0,99,0),Se(726,0,130,0),Se(728,0,243,0),Se(92,1,60,0),Se(272,1,60,0),Se(694,1,4,0)],Eo={1:{dur30:12,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.32,advanceM:.22,whooshTier:"light"},4:{dur30:25,hit30:8,dmg:30,isKick:!0,knockdown:!1,launchVy:0,knockbackVx:.45,advanceM:.35,whooshTier:"medium"},9:{dur30:33,hit30:9,dmg:40,isKick:!0,knockdown:!0,spinKnockdown:!0,launchVy:3.1,knockbackVx:2.85,advanceM:.45,whooshTier:"heavy",voiceRow:4},57:{dur30:20,hit30:6,dmg:12,isKick:!0,knockdown:!1,launchVy:0,knockbackVx:.28,advanceM:.26,whooshTier:"medium"},60:{dur30:15,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.22,advanceM:.24,whooshTier:"light"},61:{dur30:16,hit30:6,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.24,advanceM:.24,whooshTier:"medium"},99:{dur30:25,hit30:9,dmg:20,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.36,advanceM:.38,whooshTier:"medium"},130:{dur30:20,hit30:0,dmg:0,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:0,advanceM:.46,whooshTier:"light"},133:{dur30:16,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.24,advanceM:.42,whooshTier:"light"},243:{dur30:21,hit30:6,dmg:65,isKick:!1,knockdown:!0,launchVy:4.9,knockbackVx:4.1,advanceM:.56,whooshTier:"heavy",voiceRow:1,hitSfxIdx:1},340:{dur30:38,hit30:10,dmg:50,isKick:!0,knockdown:!0,spinKnockdown:!0,launchVy:3.6,knockbackVx:3.3,advanceM:.48,whooshTier:"heavy",voiceRow:4}},sr={113:{atkBank:1,atkId:112,defBank:1,defId:113,atkDur30:80,defDur30:80,slam30:46,voiceRow:0},238:{atkBank:1,atkId:237,defBank:1,defId:238,atkDur30:57,defDur30:37,slam30:26,voiceRow:0},320:{atkBank:2,atkId:78,defBank:2,defId:79,atkDur30:45,defDur30:70,slam30:59,voiceRow:2}},Pl=900*2,Vd=300,q1=1200,$1=Pl+Vd+q1,Po=9.80001;function Gh(s,t,e,i){return{fighterId:s,x:t,y:0,z:e,vx:0,vy:0,vz:0,facingYaw:i,state:"idle",stateFrame:0,moveId:null,moveFrame:0,hitstunLow:!1,postThrowDown:!1,airLandBounce:!1,victoryVariant:0}}class Z1{constructor(){w(this,"active",!1);w(this,"tick",0);w(this,"lastSceneKey","");w(this,"lastCamKeyIdx",-1);w(this,"emittedSfxKeys",new Set)}start(){this.active=!0,this.tick=0,this.lastSceneKey="",this.lastCamKeyIdx=-1,this.emittedSfxKeys.clear()}stop(){this.active=!1,this.tick=0,this.lastSceneKey="",this.lastCamKeyIdx=-1,this.emittedSfxKeys.clear()}emitOnce(t,e,i){this.emittedSfxKeys.has(t)||(this.emittedSfxKeys.add(t),i.push(e))}step(){if(!this.active)return null;const t=this.tick%$1,e=t===0;if(e&&this.tick>0&&(this.emittedSfxKeys.clear(),this.lastCamKeyIdx=-1),this.tick++,t<Pl){const a=t*.5,r=Math.max(0,nr.findIndex(P=>a>=P.start30&&a<P.end30)),o=nr[r]??nr[nr.length-1],l=`v60:${o.id}`,c=l!==this.lastSceneKey;this.lastSceneKey=l;const h=X1(a),d=c||h.keyIndex!==this.lastCamKeyIdx;this.lastCamKeyIdx=h.keyIndex;const u=[],m=Gh(o.p1Id,o.p1Start[0],o.p1Start[1],Math.PI*.5),v=Gh(o.p2Id,o.p2Start[0],o.p2Start[1],-Math.PI*.5),p=Nh.filter(P=>P.actor===0&&P.frame30>=o.start30&&P.frame30<=a),g=Nh.filter(P=>P.actor===1&&P.frame30>=o.start30&&P.frame30<=a);let f=0,y=0,M=null;for(let P=0;P<p.length;P++){const R=p[P],b=Math.max(0,a-R.frame30);if(R.flags===15&&sr[R.vid]){const F=sr[R.vid];this.emitOnce(`thr:${R.frame30}`,{kind:"throw",fighterId:o.p1Id,voiceRow:F.voiceRow},u),b>=F.slam30&&this.emitOnce(`slam:${R.frame30}`,{kind:"throwSlam",fighterId:o.p2Id},u);continue}const _=Eo[R.vid];if(!_)continue;this.emitOnce(`w:${R.frame30}`,{kind:"whoosh",fighterId:o.p1Id,whooshTier:_.whooshTier,voiceRow:_.voiceRow},u);const A=P+1<p.length?p[P+1].frame30:R.frame30+_.dur30,L=Math.max(1,Math.min(_.dur30,A-R.frame30)),I=Math.min(1,b/L);if(f+=_.advanceM*I,_.hit30>0&&b>=_.hit30){const F=R.frame30+_.hit30;if(M={ev:R,meta:_,hitAt30:F},this.emitOnce(`hit:${R.frame30}`,{kind:_.knockdown||_.dmg>=30?"hitHeavy":"hitLight",fighterId:o.p1Id,damage:_.dmg,isKick:_.isKick,hitSfxIdx:_.hitSfxIdx},u),!_.knockdown){const O=Math.min(10,a-F);y+=_.knockbackVx*Math.min(1,O/4)}}}const x=p.length>0?p[p.length-1]:null,E=g.length>0?g[g.length-1]:null;if(x&&x.flags===15&&sr[x.vid]){const P=sr[x.vid],R=Math.max(0,a-x.frame30);m.x=o.p1Start[0],m.z=o.p1Start[1],v.x=o.p1Start[0],v.z=o.p1Start[1],v.facingYaw=m.facingYaw,m.directRomMotion={bank:P.atkBank,id:P.atkId,frameFloat:Math.min(P.atkDur30-1,R),loop:!1,useRomY:!0,useRomXZ:!0},v.directRomMotion={bank:P.defBank,id:P.defId,frameFloat:Math.min(P.defDur30-1,R),loop:!1,useRomY:!0,useRomXZ:!0}}else{const P=o.p2Start[0]-o.p1Start[0],R=o.p2Start[1]-o.p1Start[1],b=Math.max(.001,Math.hypot(P,R)),_=P/b,A=R/b;if(Math.abs(R)>.05&&(m.facingYaw=Math.atan2(P,R),v.facingYaw=Math.atan2(-P,-R)),m.x=o.p1Start[0]+_*f,m.z=o.p1Start[1]+A*f,x){const L=Math.max(0,a-x.frame30),I=Eo[x.vid];!I||L<I.dur30?m.directRomMotion={bank:x.bank,id:x.id,frameFloat:L,loop:!1,useRomY:!0}:(m.state="idle",m.stateFrame=Math.floor((L-I.dur30)*2))}else m.state="idle",m.stateFrame=Math.floor((a-o.start30)*2);if(M){const{ev:L,meta:I,hitAt30:F}=M,O=Math.max(0,(a-F)/30),U=Math.floor((a-F)*2);if(I.knockdown){const W=2*I.launchVy/Po,K=Math.min(O,W),J=Math.max(0,I.launchVy*K-.5*Po*K*K),$=O<=W?O:W+(1-Math.exp(-(O-W)*4.5))*.35;if(v.x=o.p2Start[0]+_*(y+I.knockbackVx*$),v.z=o.p2Start[1]+A*(y+I.knockbackVx*$),v.y=J,o.p2Id.startsWith("kage")){v.hatKnockedOff=!0;const st=`hat:${L.frame30}`;this.emittedSfxKeys.has(st)||(this.emittedSfxKeys.add(st),v.hatKnockImpulse=[_*2.6,3.4,A*1.2+.9])}if(I.spinKnockdown){const st=Math.max(0,a-F);v.directRomMotion={bank:1,id:87,frameFloat:Math.min(29,st),loop:!1,useRomY:!0},O>=W&&(v.y=0,this.emitOnce(`mat:${L.frame30}`,{kind:"matLand",fighterId:o.p2Id},u))}else if(O<W)v.state="juggle",v.stateFrame=U,v.vy=I.launchVy-Po*O;else{const st=Math.floor((O-W)*60);v.state="knockdown",v.airLandBounce=!0,v.stateFrame=st,this.emitOnce(`mat:${L.frame30}`,{kind:"matLand",fighterId:o.p2Id},u)}}else v.x=o.p2Start[0]+_*y,v.z=o.p2Start[1]+A*y,U<24?(v.state="hitstun",v.stateFrame=U):(v.state="idle",v.stateFrame=U-24)}else if(E){const L=Math.max(0,a-E.frame30),I=Eo[E.vid];this.emitOnce(`w1:${E.frame30}`,{kind:"whoosh",fighterId:o.p2Id,whooshTier:(I==null?void 0:I.whooshTier)??"light"},u),!I||L<I.dur30?v.directRomMotion={bank:E.bank,id:E.id,frameFloat:L,loop:!1,useRomY:!0}:(v.state="idle",v.stateFrame=Math.floor((L-I.dur30)*2))}else v.state="idle",v.stateFrame=Math.floor((a-o.start30)*2)}return{act:"v60_opening",restartOpeningBgm:e,sceneSwap:c?{p1Id:o.p1Id,p2Id:o.p2Id,stageRingId:o.stageRingId,hideP2:!1,startDemoBout:!1}:null,pairPoses:{p1:m,p2:v},camera:{pos:h.pos,look:h.look,fov:h.fov,hardCut:d},sfxEvents:u,ui:{showTitle:!1,showFullTitleLogo:!1,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!1}}}if(t<Pl+Vd){const a="act1b:title_logo";return this.lastSceneKey=a,{act:"title_logo",restartOpeningBgm:!1,sceneSwap:null,pairPoses:null,camera:null,sfxEvents:[],ui:{showTitle:!1,showFullTitleLogo:!0,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!1}}}const i="act2:demo_bout",n=i!==this.lastSceneKey;return this.lastSceneKey=i,{act:"demo_bout",restartOpeningBgm:!1,sceneSwap:n?{p1Id:"akira",p2Id:"jacky",stageRingId:"jacky",hideP2:!1,startDemoBout:!0}:null,pairPoses:null,camera:null,sfxEvents:[],ui:{showTitle:!1,showFullTitleLogo:!1,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!0}}}}const Q1=954236,ta=18,Hh=954816,ar=1027876;function J1(s){const t=s.motionBank2;if(!t||t.byteLength<ar+12+2976*2)return null;const e=new DataView(t.buffer,t.byteOffset,t.byteLength),i=e.getUint32(Hh,!0);if(i<100||i>8192)return null;const n=e.getUint32(ar+4,!0),a=e.getUint32(ar+8,!0);if(n!==48||a!==62)return null;const r=new Uint8Array(ta*16),o=new Uint8Array(ta*16),l=new Uint8Array(ta*16);for(let v=0;v<ta*16;v++){const p=e.getUint16(Q1+v*2,!0);r[v]=(p&31)*255/31,o[v]=(p>>5&31)*255/31,l[v]=(p>>10&31)*255/31}const c=a*8,h=n*8,d=new Uint8ClampedArray(c*h*4),u=Hh+4,m=ar+12;for(let v=0;v<n;v++)for(let p=0;p<a;p++){const g=e.getUint16(m+(v*a+p)*2,!0),f=g&8191,y=(g>>7&255)-64;if(f>=i||y<0||y>=ta)continue;const M=u+f*32,x=y*16;for(let E=0;E<8;E++){const T=M+E*4,R=((v*8+E)*c+p*8)*4;for(let b=0;b<4;b++){const _=t[T+(b^1)],A=_>>4&15,L=_&15;if(A!==0){const I=R+b*8;d[I]=r[x+A],d[I+1]=o[x+A],d[I+2]=l[x+A],d[I+3]=255}if(L!==0){const I=R+b*8+4;d[I]=r[x+L],d[I+1]=o[x+L],d[I+2]=l[x+L],d[I+3]=255}}}}return{width:c,height:h,rgba:d}}function tb(s){const t=J1(s);if(!t||typeof document>"u")return null;const e=document.createElement("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");if(!i)return null;const n=new ImageData(new Uint8ClampedArray(t.rgba),t.width,t.height);return i.putImageData(n,0,0),e.toDataURL("image/png")}class Yl{constructor(t){w(this,"vramTiles",new Uint8Array(131072));w(this,"palR",new Uint8Array(4096));w(this,"palG",new Uint8Array(4096));w(this,"palB",new Uint8Array(4096));this.loadPack0(t)}static create(t){if(!t.uiTilesRom||t.uiTilesRom.byteLength<1048576)return null;try{return new Yl(t.uiTilesRom)}catch{return null}}u32(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0}u16(t,e){return(t[e]|t[e+1]<<8)&65535}loadPack0(t){const i=this.u32(t,0)-1048576,n=this.u32(t,i),a=this.u32(t,i+4);let r=n-1048576;for(;r+8<=t.byteLength;){const o=this.u32(t,r),l=this.u32(t,r+4);if(r+=8,o===0)break;const c=o-1048576,d=this.u32(t,c)*32,u=l-7864320;u>=0&&u+d<=this.vramTiles.byteLength&&this.vramTiles.set(t.subarray(c+4,c+4+d),u)}for(r=a-1048576;r+4<=t.byteLength;){const o=this.u32(t,r);if(r+=4,o===0)break;const l=this.u32(t,r);r+=4;const c=o-9437184>>1;for(let h=0;h<l;h++){const d=c+h;if(d>=0&&d<4096){const u=this.u16(t,r+h*2);this.palR[d]=Math.round((u&31)*255/31),this.palG[d]=Math.round((u>>5&31)*255/31),this.palB[d]=Math.round((u>>10&31)*255/31)}}r+=l*2}}renderLines(t,e="yellow",i=6){const n=t.map(u=>u.toUpperCase().trim()).filter(u=>u.length>0);if(n.length===0)return{width:1,height:1,rgba:new Uint8ClampedArray(4)};const a=e==="silver"?256:1152,o=(e==="silver"?2:9)*16,l=Math.max(...n.map(u=>u.length)),c=Math.max(16,l*16),h=n.length*24+Math.max(0,n.length-1)*i,d=new Uint8ClampedArray(c*h*4);for(let u=0;u<n.length;u++){const m=n[u],v=Math.floor((c-m.length*16)*.5),p=u*(24+i);for(let g=0;g<m.length;g++){const f=m.charCodeAt(g)-32;if(f<=0||f>=96)continue;const y=a+f*6;for(let M=0;M<3;M++)for(let x=0;x<2;x++){const E=(y+M*2+x)*32,T=v+g*16+x*8,P=p+M*8;for(let R=0;R<8;R++){const b=E+R*4,_=P+R;if(_<0||_>=h)continue;const A=_*c;for(let L=0;L<8;L++){const I=T+L;if(I<0||I>=c)continue;const F=this.vramTiles[b+(L>>1^1)],O=(L&1)===0?F>>4&15:F&15;if(O===0)continue;const U=o+O,W=(A+I)*4;d[W]=this.palR[U],d[W+1]=this.palG[U],d[W+2]=this.palB[U],d[W+3]=255}}}}}return{width:c,height:h,rgba:d}}drawToCanvas(t,e,i="yellow",n=6){const a=this.renderLines(e,i,n);t.width=a.width,t.height=a.height;const r=t.getContext("2d");if(!r)return!1;r.clearRect(0,0,a.width,a.height);const o=new ImageData(new Uint8ClampedArray(a.rgba),a.width,a.height);return r.putImageData(o,0,0),!0}}const la=496,Ir=384,Bi=["akira","pai","lau","wolf","jeffry","kage","sarah","jacky"],eb=[3143148,1907095,1906971,1907591,1907467,1907715,1907219,1906847],ib=[1902791,1903571,3140188,1904507,3140272,1903259,1903727,1902947],nb=[1882947,1891967,1897379,1900987,1899183,1888359,1893771,1884751],zh=[0,0,3140578,0,3140524,0,0,0],sb=[3140168,3140168,3140148,3140168,3140108,3140148,3140128,3140108],Vh=[{x:0,y:-.1,z:.9,yawOffset:.22},{x:.01,y:-.12,z:.8,yawOffset:.18},{x:0,y:-.08,z:.84,yawOffset:.18},{x:-.02,y:-.09,z:.89,yawOffset:.2},{x:0,y:-.1,z:.78,yawOffset:.18},{x:0,y:-.1,z:.92,yawOffset:.2},{x:0,y:-.1,z:.86,yawOffset:.2},{x:0,y:-.1,z:.82,yawOffset:.22}],rr={x:24,y:48,w:192,h:200};function ab(s,t){const e=s*la,i=t*Ir;if(i<288||i>368)return-1;for(let n=0;n<8;n++){const a=(3+n*7)*8,r=a+56;if(e>=a&&e<=r)return n}return-1}class Xl{constructor(t,e,i){w(this,"bank01");w(this,"bank31");w(this,"bank20");w(this,"vramTiles",new Uint8Array(524288));w(this,"vramPal",new Uint8Array(8192));w(this,"palR",new Uint8Array(4096));w(this,"palG",new Uint8Array(4096));w(this,"palB",new Uint8Array(4096));w(this,"layerA",new Uint16Array(4096));w(this,"layerB",new Uint16Array(4096));w(this,"layerC",new Uint16Array(4096));w(this,"skyWidth",512);w(this,"skyHeight",224);w(this,"skyRgba",new Uint8ClampedArray(512*224*4));w(this,"fgRgba",new Uint8ClampedArray(la*Ir*4));this.bank01=t,this.bank31=e,this.bank20=i,this.initializeVram()}static create(t){if(!t.uiTilesRom||!t.tilemapRom||!t.motionBank2||t.uiTilesRom.byteLength<1048576||t.tilemapRom.byteLength<1048576)return null;try{return new Xl(t.uiTilesRom,t.tilemapRom,t.motionBank2)}catch{return null}}resolveRom(t,e=1){if(t>=2097152&&t<3145728)return{buf:this.bank20,off:t-2097152};if(t>=1048576&&t<2097152)return{buf:e===49?this.bank31:this.bank01,off:t-1048576};throw new Error(`Invalid V60 ROM address 0x${t.toString(16)}`)}u32(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0}u16(t,e){return(t[e]|t[e+1]<<8)&65535}loadPack(t){const{buf:e,off:i}=this.resolveRom(t,1),n=this.u32(e,i),a=this.u32(e,i+4);let r=n-1048576;for(;r+8<=e.byteLength;){const o=this.u32(e,r),l=this.u32(e,r+4);if(r+=8,o===0)break;const c=this.resolveRom(o,1),d=this.u32(c.buf,c.off)*32,u=l-7864320;u>=0&&u+d<=this.vramTiles.byteLength&&this.vramTiles.set(c.buf.subarray(c.off+4,c.off+4+d),u)}for(r=a-1048576;r+4<=e.byteLength;){const o=this.u32(e,r);if(r+=4,o===0)break;const l=this.u32(e,r);r+=4;const c=l*2,h=o-9437184;h>=0&&h+c<=this.vramPal.byteLength&&this.vramPal.set(e.subarray(r,r+c),h),r+=c}}loadPatchTiles(t,e){const i=this.resolveRom(t,1),n=this.u32(i.buf,i.off),a=this.resolveRom(n,1),o=this.u32(a.buf,a.off)*32,l=e*4096;l>=0&&l+o<=this.vramTiles.byteLength&&this.vramTiles.set(a.buf.subarray(a.off+4,a.off+4+o),l)}loadPatchPal(t,e,i){const n=this.resolveRom(t,1),a=e*32,r=i*32;r>=0&&r+a<=this.vramPal.byteLength&&this.vramPal.set(n.buf.subarray(n.off,n.off+a),r)}drawMap(t,e,i,n){if(!n)return;const{buf:a,off:r}=this.resolveRom(n,49),o=this.u16(a,r),l=this.u16(a,r+2),c=this.u32(a,r+4),h=this.u32(a,r+8);let d=r+12;const u=i-e>>1,m=u>>6,v=u&63;for(let p=0;p<c;p++){const g=m+p&63;for(let f=0;f<h;f++){let y;l?(y=this.u16(a,d)+o&65535,d+=2):(y=a[d]+o&65535,d+=1),t[g*64+(v+f&63)]=y}}}drawTimerDigit(t,e){const{buf:i,off:n}=this.resolveRom(1907839,49),a=this.u16(i,n+6),r=this.u16(i,n+8),o=Math.max(0,Math.min(9,e|0));let l=n+10+o*a*r;const c=42880,h=t-7340032>>1,d=h>>6,u=h&63;for(let m=0;m<a;m++){const v=d+m&63;for(let p=0;p<r;p++){const g=i[l++]+c&65535;this.layerA[v*64+(u+p&63)]=g}}}initializeVram(){this.loadPack(this.u32(this.bank01,0)),this.loadPack(this.u32(this.bank01,12)),this.loadPatchTiles(3015616,88),this.loadPatchPal(3041816,1,88),this.loadPatchTiles(3015624,89),this.loadPatchPal(3041848,7,89),this.loadPatchTiles(3130992,96),this.loadPatchPal(3131008,1,96),this.loadPatchTiles(3130996,97),this.loadPatchPal(3143116,1,97),this.loadPatchTiles(3131e3,98),this.loadPatchPal(3131040,2,98),this.loadPatchTiles(3131004,100),this.loadPatchPal(3131104,1,100);for(let e=0;e<4096;e++){const i=this.u16(this.vramPal,e*2);this.palR[e]=(i&31)*255/31,this.palG[e]=(i>>5&31)*255/31,this.palB[e]=(i>>10&31)*255/31}this.layerC.fill(0),this.drawMap(this.layerC,7364608,7365376,3042076),this.drawMap(this.layerC,7364608,7365440,3043880);const t=this.skyWidth;for(let e=0;e<28;e++){const i=e+6&63;for(let n=0;n<64;n++){const a=this.layerC[i*64+n],r=a&16383,o=(a>>7&127)*16,l=r*32;for(let c=0;c<8;c++){const h=((e*8+c)*t+n*8)*4;for(let d=0;d<4;d++){const u=this.vramTiles[l+c*4+(d^1)],m=u>>4&15,v=u&15,p=h+d*8;this.skyRgba[p]=this.palR[o+m],this.skyRgba[p+1]=this.palG[o+m],this.skyRgba[p+2]=this.palB[o+m],this.skyRgba[p+3]=255;const g=p+4;this.skyRgba[g]=this.palR[o+v],this.skyRgba[g+1]=this.palG[o+v],this.skyRgba[g+2]=this.palB[o+v],this.skyRgba[g+3]=255}}}}}blitLayer(t,e){const i=la;for(let n=0;n<48;n++)for(let a=0;a<62;a++){const r=t[n*64+a];if(r===0)continue;const o=r&16383,l=(r>>7&127)*16,c=o*32;for(let h=0;h<8;h++){const d=((n*8+h)*i+a*8)*4;for(let u=0;u<4;u++){const m=this.vramTiles[c+h*4+(u^1)],v=m>>4&15,p=m&15;if(v!==0){const g=d+u*8;e[g]=this.palR[l+v],e[g+1]=this.palG[l+v],e[g+2]=this.palB[l+v],e[g+3]=255}if(p!==0){const g=d+u*8+4;e[g]=this.palR[l+p],e[g+1]=this.palG[l+p],e[g+2]=this.palB[l+p],e[g+3]=255}}}}}renderForeground(t,e,i=!1){const n=(t%8+8)%8;this.layerA.fill(0),this.layerB.fill(0),this.drawMap(this.layerB,7356416,7356416,1870491),this.drawMap(this.layerA,7340032,7340032,1870491);for(let r=0;r<8;r++)this.drawMap(this.layerB,7356416,7356416+(2371+r*7)*2,eb[r]);this.drawMap(this.layerA,7340032,7340806,1868067),this.drawMap(this.layerA,7340032,7340032+(2371+n*7)*2,i?1881019:1880523),this.drawMap(this.layerA,7340032,7340032+1987*2,ib[n]),this.drawMap(this.layerB,7356416,7357238,1876915),this.drawMap(this.layerA,7340032,7340854,nb[n]),zh[n]&&this.drawMap(this.layerA,7340032,7341778,zh[n]),this.drawMap(this.layerA,7340032,7343184,sb[n]);const a=Math.max(0,Math.min(99,Math.floor(e)));return this.drawTimerDigit(7340524,Math.floor(a/10)),this.drawTimerDigit(7340530,a%10),this.fgRgba.fill(0),this.blitLayer(this.layerB,this.fgRgba),this.blitLayer(this.layerA,this.fgRgba),this.fgRgba}}const or=["stick","g","p","k","editBtn"],rb="vf1_vpad_layout_v2",Kh="vf1_vpad_layout_portrait_v2",Wh="vf1_vpad_layout_landscape_v2",Yh="vf1_graphics_quality_v1",Xh="vf1_fullscreen_aspect_v1",jh="vf1_show_touch_pad_v1",qh="vf1_show_move_input_hud_v1",lr=["jacky","jeffry","sarah","kage","pai","wolf","lau","akira","dural"],To=2,Ao=98,Ro=2,Co=95,Io=.35,Lo=3,ob={stick:{x:15,y:20,scale:1},g:{x:71,y:15,scale:1},p:{x:81,y:21,scale:1},k:{x:91,y:17,scale:1},editBtn:{x:50,y:4,scale:1}},lb={stick:{x:10,y:28,scale:.9},g:{x:85,y:18,scale:.9},p:{x:90,y:38,scale:.9},k:{x:95,y:22,scale:.9},editBtn:{x:92,y:4,scale:1}};function cr(s="portrait"){const t=s==="landscape"?lb:ob;return{stick:{...t.stick},g:{...t.g},p:{...t.p},k:{...t.k},editBtn:{...t.editBtn}}}const cb=[{title:"Stage Ring Floor",meta:"Bank 0 #0 (True ROM Color)",bank:0,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Stage Ring Platform",meta:"Bank 0 #1 (8m×8m)",bank:0,objectIndex:1,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Akira Head (499p)",meta:"Bank 0 #454 (白鉢巻・本番)",bank:0,objectIndex:454,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Akira Gi Torso (431p)",meta:"Bank 0 #460 (白道着・黒帯)",bank:0,objectIndex:460,paletteId:"vf1-arcade",orientation:"bone-xup"},{title:"Kage-Maru Head (433p)",meta:"Bank 0 #95 (甲額当て)",bank:0,objectIndex:95,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Fist/Hand Morph 64f",meta:"Bank 1 #0 (143p×64)",bank:1,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown",playMorph:!0},{title:"AM2 Palm Logo",meta:"Bank 3 #789 (3098p)",bank:3,objectIndex:789,paletteId:"vf1-arcade",orientation:"raw-yup"},{title:"3D Emblem / Logo B",meta:"Bank 3 #790 (2801p)",bank:3,objectIndex:790,paletteId:"vf1-arcade",orientation:"raw-yup"}],Je=Gd;class hb{constructor(){w(this,"romSet",null);w(this,"catalog",null);w(this,"pcmCatalog",null);w(this,"motionCatalog",null);w(this,"audio",new Lv);w(this,"bgm",new Bv);w(this,"viewer");w(this,"combat",new El("AKIRA","DURAL"));w(this,"input",new N1);w(this,"moveTester",new V1);w(this,"attractDemo",new Z1);w(this,"attractSavedBgmSlot",4);w(this,"lastAttractUiKey","");w(this,"lastAttractAct","");w(this,"openingBgmPlayedThisCycle",!1);w(this,"waitingInitialTap",!1);w(this,"romTitleLogoUrl",null);w(this,"romFont",null);w(this,"charSelectRenderer",null);w(this,"charSelectActive",!1);w(this,"charSelectIdx",0);w(this,"charSelectTimerFrames",1200);w(this,"charSelectConfirmed",!1);w(this,"charSelectConfirmFrames",0);w(this,"charSelectLastDrawnKey","");w(this,"charSelectPadCooldown",0);w(this,"tmpHeadPos",new B);w(this,"arcadeModeActive",!1);w(this,"arcadeStageIdx",0);w(this,"arcadeAdvanceTimer",0);w(this,"fullScreenAspect",!1);w(this,"showMoveAndInputHud",!0);w(this,"showInputMonitor",!0);w(this,"lastInputHudKey","");w(this,"wasAutoTesting",!1);w(this,"isPlayMode",!1);w(this,"romCachedInBrowser",!1);w(this,"cpuDifficulty","normal");w(this,"p1CpuEnabled",!1);w(this,"spectateMode",!1);w(this,"spectateNextTimer",0);w(this,"playSfxEnabled",!0);w(this,"playBgmEnabled",!0);w(this,"audioUserMuted",!1);w(this,"isPaused",!1);w(this,"connectedGamepadCount",0);w(this,"connectedGamepadLabel","");w(this,"selectedBgmSlot",4);w(this,"showTouchPad",!1);w(this,"vpadEditMode",!1);w(this,"vpadEditTarget","stick");w(this,"vpadOrientation",typeof window<"u"&&window.innerWidth>window.innerHeight?"landscape":"portrait");w(this,"vpadLayout",cr(typeof window<"u"&&window.innerWidth>window.innerHeight?"landscape":"portrait"));w(this,"allowAppExit",!1);w(this,"lastHudKey","");w(this,"matchEndFocusIdx",0);w(this,"matchEndWasVisible",!1);w(this,"uiNavCooldownFrames",0);w(this,"gamepadCaptureAction",null);w(this,"triggerHudRematchFn",null);w(this,"triggerHudExitDemoFn",null);w(this,"safeInsetProbeEl",null);w(this,"arenaVersus",!0);w(this,"p1FighterId","akira");w(this,"p2FighterId","dural");w(this,"stageRingId","akira");w(this,"p1Pose","stance");w(this,"p2Pose","stance");w(this,"selectedBank",0);w(this,"selectedObjIdx",1);w(this,"selectedPalette",us[0]);w(this,"minPolysFilter",0);w(this,"morphPlaying",!1);w(this,"activeMorphSeq",null);w(this,"morphFrameFloat",0);w(this,"morphFps",12);w(this,"selectedPcmChip",1);w(this,"selectedSampleIdx",0);w(this,"pcmSampleRate",32e3);w(this,"pcmPitch",0);w(this,"pcmLoop",!1);this.renderShell(),this.audio.setVolume(.5),this.bgm.setVolume(1),this.viewer=new A1(this.el("viewport")),this.bindEvents(),this.tryAutoLoadDevRom()}el(t){const e=document.getElementById(t);if(!e)throw new Error(`Missing element #${t}`);return e}renderShell(){const t=document.getElementById("app");t.innerHTML=`
      <div id="app-layout" class="layout">
        <div id="sidebar-backdrop" class="sidebar-backdrop"></div>
        <aside id="sidebar" class="sidebar">
          <div class="brand">
            <div>
              <h1>VF1 / SEGA MODEL 1</h1>
              <div class="sub">M3: Playable 1v1 + Real ROM Engine</div>
              <div class="sidebar-build-ts" id="sidebar-build-ts">v140 · 2026-12-29 18:35 JST</div>
            </div>
            <span class="badge" id="rom-badge">NO ROM</span>
          </div>

          <div class="tabs">
            <button class="tab-btn tab-play active" data-tab="play">▶ Play</button>
            <button class="tab-btn" data-tab="fighter">Fighter</button>
            <button class="tab-btn" data-tab="sound">Sound</button>
            <button class="tab-btn" data-tab="browse">Objects</button>
            <button class="tab-btn" data-tab="render">GPU</button>
            <button class="tab-btn" data-tab="rom">ROM</button>
          </div>

          <!-- TAB 0: PLAYABLE 1v1 ARCADE MODE (MILESTONE 3) -->
          <div id="tab-play" class="tab-panel active">
            <div class="section">
              <div class="section-title">
                <span>1v1 Arcade Match (60Hz Sim)</span>
                <button id="btn-open-rom-play" class="btn secondary btn-sm">Load ZIP</button>
              </div>

              <div class="row">
                <button id="btn-play-restart" class="btn amber" style="flex:1">▶ Restart Match</button>
                <button id="btn-play-fullscreen" class="btn" style="flex:1">⛶ Fullscreen</button>
              </div>
              <div class="row" style="margin-top:6px;">
                <button id="btn-attract-demo" class="btn secondary" style="flex:1">🕹 アーケードモード</button>
                <button id="btn-app-reload" class="btn secondary" style="flex:0 0 auto" title="アプリを再読み込み（最新版を反映）">↻ リロード</button>
              </div>

              <label class="field">
                1P Fighter (Player / CPU)
                <select id="play-p1-select"></select>
              </label>

              <label class="field">
                1P Mode (手動 / CPU観戦)
                <select id="play-p1-mode-select">
                  <option value="human" selected>1P — Player (手動操作)</option>
                  <option value="cpu">1P — CPU (CPU同士バトル観戦)</option>
                </select>
              </label>

              <label class="field">
                2P Fighter (Opponent)
                <select id="play-p2-select"></select>
              </label>

              <label class="field">
                Opponent AI / Mode
                <select id="play-diff-select">
                  <option value="easy">CPU — Easy (Beginner)</option>
                  <option value="normal" selected>CPU — Normal (Arcade)</option>
                  <option value="hard">CPU — Hard (Aggressive)</option>
                  <option value="dummy">Dummy — 棒立ち (Debug)</option>
                  <option value="debug_down">Dummy — ダウン状態 (Debug)</option>
                  <option value="debug_guard_high">Dummy — 立ちガード (Debug)</option>
                  <option value="debug_crouch">Dummy — しゃがみ (Debug)</option>
                  <option value="debug_guard_low">Dummy — しゃがみガード (Debug)</option>
                  <option value="debug_punch">Dummy — 一定間隔P (Counter)</option>
                  <option value="debug_kick">Dummy — 一定間隔K (Counter)</option>
                  <option value="human">2P Local Keyboard (Versus)</option>
                </select>
              </label>

              <label class="field">
                Stage Ring (8m×8m Ring Out)
                <select id="play-ring-select"></select>
              </label>

              <label class="field">
                バトル時間 (Round Timer)
                <select id="play-timer-select">
                  <option value="30" selected>30秒 (Arcade VF1)</option>
                  <option value="45">45秒</option>
                  <option value="60">60秒</option>
                  <option value="99">99秒</option>
                  <option value="0">∞ (無制限)</option>
                </select>
              </label>

              <label class="field">
                ステージサイズ (Ring Size)
                <select id="play-ring-size-select">
                  <option value="8">8m×8m (Sudden Death)</option>
                  <option value="12" selected>12m×12m (標準・ワイド)</option>
                  <option value="16">16m×16m (大)</option>
                  <option value="inf">∞ (リングアウトなし)</option>
                </select>
              </label>

              <label class="field">
                画質 / パフォーマンス (Quality / FPS)
                <select id="play-quality-select">
                  <option value="high">高画質 (High — DPR 2.0x / 実影)</option>
                  <option value="balanced" selected>標準・高効率 (Balanced — 高画質維持・軽量)</option>
                  <option value="low">軽量・60FPS優先 (Low — 自動DPR・影軽量化)</option>
                  <option value="ultra">超軽量 60FPS優先 (低スペックタブレット向け · 自動DPR)</option>
                </select>
              </label>

              <div class="toggle-grid">
                <label class="toggle"><input id="chk-play-sfx" type="checkbox" checked /> MultiPCM SFX</label>
                <label class="toggle"><input id="chk-play-bgm" type="checkbox" checked /> ROM BGM</label>
                <label class="toggle"><input id="chk-touch-pad" type="checkbox" /> 仮想パッド表示</label>
                <label class="toggle"><input id="chk-play-30fps" type="checkbox" /> 30 FPS VF1</label>
                <label class="toggle" style="grid-column: span 2;"><input id="chk-play-move-hud" type="checkbox" checked /> 技名・操作表示 (プレイ中HUD)</label>
                <label class="toggle" style="grid-column: span 2;"><input id="chk-fullscreen-aspect" type="checkbox" /> 全画面比率表示 (OFF時は縦長画面で4:3上部表示)</label>
                <label class="toggle" style="grid-column: span 2;"><input id="chk-spectate-mode" type="checkbox" /> 観戦モード (ランダムCPU連続バトル)</label>
              </div>

              <label class="field">
                ROM Stage BGM (68k epr-16120+21 → MultiPCM)
                <select id="play-bgm-select"></select>
              </label>

              <div class="row" style="align-items:center;margin-top:4px;">
                <label class="field" style="flex:1;margin:0;">
                  SFX Vol: <span id="play-vol-val">50%</span>
                  <input id="play-vol-slider" type="range" min="0" max="100" value="50" />
                </label>
                <label class="field" style="flex:1;margin:0;">
                  BGM Vol: <span id="play-bgm-vol-val">100%</span>
                  <input id="play-bgm-vol-slider" type="range" min="0" max="100" value="100" />
                </label>
                <button id="btn-test-sfx" class="btn secondary btn-sm" style="margin-top:12px;">🔊 Test</button>
              </div>

              <div class="row" style="align-items:center;margin-top:6px;gap:6px;">
                <label class="field" style="flex:1;margin:0;">
                  ステージ画面位置 (上下): <span id="play-stage-y-val">0%</span>
                  <input id="play-stage-y-slider" type="range" min="-30" max="35" step="1" value="0" />
                </label>
                <button type="button" id="btn-stage-y-down" class="btn secondary btn-sm" style="margin-top:12px;" title="下へ">−</button>
                <button type="button" id="btn-stage-y-up" class="btn secondary btn-sm" style="margin-top:12px;" title="上へ">+</button>
                <button type="button" id="btn-stage-y-reset" class="btn secondary btn-sm" style="margin-top:12px;" title="中央に戻す">↺</button>
              </div>
            </div>

            <div class="section">
              <div class="section-title">
                <span>操作設定（アストロシティ仮想パッド）</span>
                <button id="btn-vpad-edit" class="btn secondary btn-sm">⚙ スワイプ配置</button>
              </div>
              <div class="vpad-opt-tabs">
                <button type="button" class="btn btn-sm active-pose" data-vpad-select="stick">🕹</button>
                <button type="button" class="btn btn-sm secondary" data-vpad-select="g">G</button>
                <button type="button" class="btn btn-sm secondary" data-vpad-select="p">P</button>
                <button type="button" class="btn btn-sm secondary" data-vpad-select="k">K</button>
                <button type="button" class="btn btn-sm secondary" data-vpad-select="editBtn">⚙配置</button>
              </div>
              <div class="vpad-fine-grid">
                <span class="vf-lbl">横位置 (X)</span>
                <div class="vf-step">
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="x:-1">−</button>
                  <span id="vpad-opt-x-val" class="vf-val">15%</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="x:1">+</button>
                </div>
                <span class="vf-lbl">縦位置 (Y)</span>
                <div class="vf-step">
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="y:-1">−</button>
                  <span id="vpad-opt-y-val" class="vf-val">20%</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="y:1">+</button>
                </div>
                <span class="vf-lbl">サイズ</span>
                <div class="vf-step">
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="scale:-0.05">−</button>
                  <span id="vpad-opt-scale-val" class="vf-val">100%</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="scale:0.05">+</button>
                </div>
              </div>
              <div class="row" style="margin-top:8px;">
                <button type="button" id="btn-vpad-reset" class="btn secondary btn-sm" style="flex:1;">↺ 初期配置に戻す</button>
              </div>
              <div style="font-size:10px;color:var(--muted);line-height:1.45;">
                「⚙ スワイプ配置」ON中、レバーや G / P / K / P+G を1つずつスワイプ移動＆⤢ハンドルでサイズ変更できます（−/＋で微調整、自動保存）。
              </div>
            </div>

            <div class="section" id="gamepad-map-section">
              <div class="section-title">
                <span>物理コントローラ設定 (Gamepad)</span>
                <span id="gp-status-badge" class="gp-status-badge">未接続</span>
              </div>
              <div id="gp-map-grid" class="gp-map-grid"></div>
              <div class="row" style="margin-top:8px;">
                <button type="button" id="btn-gp-reset" class="btn secondary btn-sm" style="flex:1;">↺ デフォルトに戻す</button>
              </div>
              <div id="gp-capture-hint" style="font-size:10px;color:var(--muted);line-height:1.45;">
                各ボタンをプルダウン選択、または「割当」押下後にコントローラのボタンを押して変更できます（自動保存）。
              </div>
            </div>

            <div class="section">
              <div class="section-title">
                <span>技・コンボ検証 (自動 / 手動)</span>
                <label class="toggle" style="font-size:10px;gap:4px;"><input id="chk-input-hud" type="checkbox" checked /> 入力表示</label>
              </div>
              <div class="row">
                <button type="button" id="btn-mt-run-all" class="btn btn-sm" style="flex:1;">▶ 全技一括テスト</button>
                <button type="button" id="btn-mt-stop" class="btn secondary btn-sm">■ 停止</button>
              </div>
              <div id="mt-summary" class="mt-summary">自動: 0/0 · 手動: 0/0 (2P棒立ち推奨)</div>
              <div id="mt-list" class="mt-list"></div>
            </div>

            <div class="section">
              <div class="section-title"><span id="cmd-list-title">VF1 Command List (P / K / G)</span></div>
              <div id="play-cmd-list" class="cmd-list"></div>
            </div>

            <div class="section">
              <div class="section-title"><span>Active ROM Simulation</span></div>
              <div id="play-kv" class="kv-grid"></div>
            </div>
          </div>

          <!-- TAB 1: FIGHTER HIERARCHY & ARENA -->
          <div id="tab-fighter" class="tab-panel">
            <div class="section">
              <div class="section-title">
                <span>15-Part ROM Fighter Assembly</span>
                <button id="btn-open-rom-2" class="btn secondary btn-sm">Load ZIP</button>
              </div>

              <div class="row">
                <button id="btn-mode-versus" class="btn active-pose" style="flex:1">1v1 Ring Arena</button>
                <button id="btn-mode-solo" class="btn secondary" style="flex:1">Solo Fighter</button>
              </div>

              <label class="field">
                1P Fighter (16-Object ROM Block)
                <select id="p1-fighter-select"></select>
              </label>

              <label class="field" id="p2-fighter-wrap">
                2P Opponent
                <select id="p2-fighter-select"></select>
              </label>

              <label class="field">
                ROM Stage Ring (Bank 0)
                <select id="stage-ring-select"></select>
              </label>
            </div>

            <div class="section">
              <div class="section-title"><span>Authentic AM2 ROM Motions (43-ch)</span></div>
              <div class="pose-grid">
                <button class="btn btn-sm active-pose" data-pose="stance">Stance</button>
                <button class="btn btn-sm secondary" data-pose="punch">Punch (P)</button>
                <button class="btn btn-sm secondary" data-pose="kick">Kick (K)</button>
                <button class="btn btn-sm secondary" data-pose="guard">Guard (G)</button>
                <button class="btn btn-sm secondary" data-pose="tpose">T-Pose</button>
                <button id="btn-reset-arena-cam" class="btn btn-sm secondary">Cam Reset</button>
              </div>
              <label class="field">
                Curated AM2 ROM Clips (mpr-16088+89)
                <select id="rom-motion-preset"></select>
              </label>
              <div class="row">
                <select id="rom-motion-bank" style="width:92px;">
                  <option value="1">Bank 1</option>
                  <option value="2">Bank 2</option>
                </select>
                <input id="rom-motion-id" type="number" min="0" max="640" value="18" />
                <button id="btn-motion-prev" class="btn secondary btn-sm">◀</button>
                <button id="btn-motion-next" class="btn secondary btn-sm">▶</button>
              </div>
              <div style="font-size:10px;color:var(--muted);line-height:1.45;">
                mpr-16088+89 (237種) / epr-16082+83 (593種) の実 ROM 43ch ビットマスク・キーフレームを直接復号し、R = Rx·Rz(-c2)·Ry 階層で駆動しています。
              </div>
            </div>

            <div class="section">
              <div class="section-title"><span>Assembled Scene Telemetry</span></div>
              <div id="arena-kv" class="kv-grid"></div>
            </div>
          </div>

          <!-- TAB 2: MULTIPCM AUDIO -->
          <div id="tab-sound" class="tab-panel">
            <div class="section">
              <div class="section-title">
                <span>Yamaha YMW-258-F (MultiPCM ×2)</span>
                <span id="pcm-count-label" style="font-family:var(--font-mono)">0 samples</span>
              </div>

              <label class="field">
                Sound ROM Chip (8 MB Total)
                <select id="pcm-chip-select">
                  <option value="1">MultiPCM #2 — Voices / Combat SFX (mpr-16124+125)</option>
                  <option value="0">MultiPCM #1 — SFX / BGM Instruments (mpr-16122+123)</option>
                </select>
              </label>

              <canvas id="wave-canvas" class="wave-canvas" width="300" height="76"></canvas>

              <div class="row">
                <button id="btn-pcm-play" class="btn" style="flex:1">▶ Play Sample</button>
                <button id="btn-pcm-stop" class="btn secondary">■ Stop</button>
                <label class="toggle"><input id="chk-pcm-loop" type="checkbox" /> Loop</label>
              </div>

              <div class="row">
                <label class="field" style="flex:1">
                  Sample Rate
                  <select id="pcm-rate">
                    <option value="22050">22.05 kHz</option>
                    <option value="32000" selected>32.0 kHz (Arcade)</option>
                    <option value="44100">44.1 kHz (Native)</option>
                  </select>
                </label>
                <label class="field" style="flex:1">
                  Pitch: <span id="pcm-pitch-val">0 st</span>
                  <input id="pcm-pitch" type="range" min="-12" max="12" value="0" />
                </label>
              </div>

              <div id="pcm-kv" class="kv-grid"></div>
            </div>

            <div class="section">
              <div class="section-title"><span>Sample Bank (Click to Play)</span></div>
              <div id="pcm-list" class="obj-list" style="max-height:240px;"></div>
            </div>
          </div>

          <!-- TAB 3: RAW POLYGON OBJECTS -->
          <div id="tab-browse" class="tab-panel">
            <div class="section">
              <div class="section-title">
                <span>Quick Jump Presets</span>
                <button id="btn-open-rom" class="btn secondary btn-sm">Load ZIP</button>
              </div>
              <div class="preset-grid" id="preset-grid"></div>
            </div>

            <div class="section" id="morph-box" style="display:none;">
              <div class="section-title">
                <span>AM2 Pre-Baked Joint Morph</span>
                <span id="morph-frame-label" style="color:var(--accent);font-family:var(--font-mono)"></span>
              </div>
              <div class="row">
                <button id="btn-morph-play" class="btn amber btn-sm">▶ Play Morph</button>
                <input id="morph-slider" type="range" min="0" max="10" value="0" />
              </div>
            </div>

            <div class="section">
              <div class="section-title">
                <span>Polygon ROM Browser (16 MB)</span>
                <span id="bank-count" style="font-family:var(--font-mono)">0 objs</span>
              </div>

              <label class="field">
                Polygon Bank (mpr-16096..16103)
                <select id="bank-select"></select>
              </label>

              <div class="row">
                <button id="btn-prev-obj" class="btn secondary btn-sm">◀ Prev</button>
                <input id="obj-index-input" type="number" min="0" value="0" />
                <button id="btn-next-obj" class="btn secondary btn-sm">Next ▶</button>
              </div>

              <label class="field">
                Min Polygons Filter: <span id="filter-val">0</span>
                <input id="min-polys-slider" type="range" min="0" max="500" step="10" value="0" />
              </label>

              <div id="obj-list" class="obj-list"></div>
            </div>

            <div class="section">
              <div class="section-title"><span>Selected Object Telemetry</span></div>
              <div id="obj-kv" class="kv-grid"></div>
            </div>
          </div>

          <!-- TAB 4: MODEL 1 GPU -->
          <div id="tab-render" class="tab-panel">
            <div class="section">
              <div class="section-title"><span>Model 1 Shading Pipeline</span></div>
              <label class="field">
                Shading Algorithm
                <select id="shading-mode">
                  <option value="model1-rgb555">Model 1 Hardware (5-bit LUT + RGB555)</option>
                  <option value="flat-24bit">Modern Smooth Flat (24-bit)</option>
                  <option value="normals">ROM Face Normals (Debug RGB)</option>
                </select>
              </label>

              <label class="field">
                Single-Object Palette (link[20:17])
                <select id="palette-select"></select>
              </label>

              <label class="field">
                Frame Pacing (Arcade 30 FPS vs Modern 60 FPS)
                <select id="fps-cap">
                  <option value="0">Native Display Refresh (60 / 120 FPS)</option>
                  <option value="30">1993 Arcade VF1 Authentic (30 FPS)</option>
                </select>
              </label>

              <label class="field">
                Single-Object Axis Orientation
                <select id="axis-orient">
                  <option value="model1-ydown">Model 1 World (Y-Down → Y-Up)</option>
                  <option value="raw-yup">Raw ROM Y-Up (AM2 Logos / 2D)</option>
                  <option value="bone-xup">Bone Local +X Up</option>
                  <option value="bone-zup">Bone Local +Z Up (Heads)</option>
                </select>
              </label>

              <label class="field">
                Resolution DPR Cap (Mobile Perf Test)
                <select id="dpr-cap">
                  <option value="2">Balanced (Max 2.0x — Recommended)</option>
                  <option value="1.5">Mobile Eco (Max 1.5x)</option>
                  <option value="1">Low-End Mobile (1.0x)</option>
                  <option value="0">Native Uncapped</option>
                </select>
              </label>
            </div>

            <div class="section">
              <div class="section-title"><span>Geometry &amp; TGP Lighting</span></div>
              <div class="toggle-grid">
                <label class="toggle"><input id="chk-rotate" type="checkbox" /> Auto Rotate</label>
                <label class="toggle"><input id="chk-shadow" type="checkbox" checked /> Planar Shadow</label>
                <label class="toggle"><input id="chk-wire" type="checkbox" /> Wireframe</label>
                <label class="toggle"><input id="chk-normals" type="checkbox" /> Face Normals</label>
                <label class="toggle"><input id="chk-double" type="checkbox" checked /> Double-Sided</label>
                <label class="toggle"><input id="chk-grid" type="checkbox" /> Floor Grid</label>
              </div>

              <label class="field">
                Light Azimuth (TGP opr14742/43 LUT): <span id="light-az-val">35°</span>
                <input id="light-az" type="range" min="0" max="360" value="35" />
              </label>
              <label class="field">
                Light Elevation: <span id="light-el-val">52°</span>
                <input id="light-el" type="range" min="10" max="88" value="52" />
              </label>

              <button id="btn-reset-cam" class="btn secondary">Reset Camera</button>
            </div>
          </div>

          <!-- TAB 5: ROM / TGP -->
          <div id="tab-rom" class="tab-panel">
            <div class="section">
              <div class="section-title">
                <span>Verified Sega Model 1 ROM Set</span>
                <button id="btn-clear-rom-cache" class="btn secondary btn-sm">保存ROM削除</button>
              </div>
              <div id="rom-summary-kv" class="kv-grid"></div>
            </div>

            <div class="section">
              <div class="section-title"><span>TGP Math LUT Check (opr14742+43)</span></div>
              <div id="tgp-lut-kv" class="kv-grid"></div>
            </div>

            <div class="section">
              <div class="section-title">
                <span>All 34 ROM Chips</span>
                <span id="chip-total-size" style="font-family:var(--font-mono)"></span>
              </div>
              <div id="chip-list" class="chip-list"></div>
            </div>
          </div>
        </aside>

        <main id="viewport-wrap" class="viewport-wrap">
          <div id="game-screen" class="game-screen">
            <div id="viewport" style="width:100%;height:100%;"></div>

            <!-- Transparent Top HUD Utility Overlay:
                 Left-aligned above 1P HP: FPS only
                 Immediately left of TIME: Sound icon
                 Right-aligned above 2P HP: Pause & Controls / Exit Fullscreen -->
            <div id="hud-utility-bar" class="hud-utility-bar">
              <div class="hud-util-left">
                <span class="hud-fps" id="hud-fps">-- FPS</span>
                <button id="btn-audio-pill" class="audio-pill active" title="音声 ON / OFF 切替">🔊</button>
              </div>
              <div class="hud-util-center"></div>
              <div class="hud-util-right">
                <button id="btn-hud-pause" class="hud-pause-pill" title="一時停止 / 再開">⏸</button>
                <button id="btn-exit-fs" class="btn btn-sm btn-exit-fs">☰ Setup / Exit</button>
                <button id="btn-mobile-menu" class="btn btn-sm mobile-toggle">☰ Controls</button>
              </div>
            </div>

            <!-- 1993 VIRTUA FIGHTER 1 ARCADE HUD (Exact 1993 Model 1 Layout) -->
            <div id="arcade-hud" class="arcade-hud">
              <div class="vf-topbar">
                <div class="vf-side p1">
                  <div class="vf-hp-frame">
                    <div id="hud-p1-trail" class="vf-hp-trail" style="width:100%"></div>
                    <div id="hud-p1-fill" class="vf-hp-fill" style="width:100%"></div>
                  </div>
                  <div class="vf-name-row">
                    <span id="hud-p1-name" class="vf-name">AKIRA</span>
                    <div class="vf-win-wrap">
                      <span class="vf-win-tag">WIN</span>
                      <div class="vf-pips">
                        <span id="hud-p1-pip-0" class="vf-pip"></span>
                        <span id="hud-p1-pip-1" class="vf-pip"></span>
                      </div>
                    </div>
                  </div>
                  <div class="vf-sub-row">
                    <span id="hud-p1-move" class="vf-move-tag"></span>
                    <span id="hud-p1-callout" class="vf-callout"></span>
                  </div>
                </div>

                <div class="vf-timer-wrap">
                  <span class="vf-time-tag">TIME</span>
                  <div class="vf-timer-box">
                    <div id="hud-timer" class="vf-timer">
                      <span id="hud-timer-sec" class="vf-timer-sec">30</span><span id="hud-timer-cs-wrap" class="vf-timer-cs-wrap"><span class="vf-timer-quote">"</span><span id="hud-timer-cs" class="vf-timer-cs">00</span></span>
                    </div>
                  </div>
                </div>

                <div class="vf-side p2">
                  <div class="vf-hp-frame">
                    <div id="hud-p2-trail" class="vf-hp-trail" style="width:100%"></div>
                    <div id="hud-p2-fill" class="vf-hp-fill" style="width:100%"></div>
                  </div>
                  <div class="vf-name-row">
                    <span id="hud-p2-name" class="vf-name">DURAL</span>
                    <div class="vf-win-wrap">
                      <span class="vf-win-tag">WIN</span>
                      <div class="vf-pips">
                        <span id="hud-p2-pip-0" class="vf-pip"></span>
                        <span id="hud-p2-pip-1" class="vf-pip"></span>
                      </div>
                    </div>
                  </div>
                  <div class="vf-sub-row">
                    <span id="hud-p2-move" class="vf-move-tag"></span>
                    <span id="hud-p2-callout" class="vf-callout"></span>
                  </div>
                </div>
              </div>

              <div id="hud-replay-badge" class="vf-replay-badge">
                <canvas id="hud-replay-canvas" class="rom-font-canvas rom-font-replay"></canvas>
              </div>

              <div id="hud-banner" class="vf-banner">
                <canvas id="hud-banner-canvas" class="rom-font-canvas rom-font-banner"></canvas>
                <div id="hud-banner-title" class="vf-banner-title" style="display:none;">ROUND 1</div>
                <div id="hud-banner-sub" class="vf-banner-sub" style="display:none;"></div>
              </div>
              <!-- 1993 VF1 Opening Attract Demo & Runtime ROM Title Logo Overlay -->
              <div id="attract-overlay" class="attract-overlay">
                <div id="attract-title-box" class="attract-title-box">
                  <div class="attract-title-main">VIRTUA FIGHTER</div>
                  <div class="attract-title-sub">SEGA AM2 · MODEL 1 (1993)</div>
                </div>
                <div id="attract-full-logo" class="attract-full-logo">
                  <img id="attract-rom-logo-img" class="attract-rom-logo-img" alt="Virtua Fighter 1993 ROM Title Logo" />
                </div>
                <div id="attract-profile-box" class="attract-profile-box">
                  <div id="attract-prof-name" class="attract-prof-name">AKIRA YUKI</div>
                  <div id="attract-prof-style" class="attract-prof-style">BAJIQUAN / 八極拳</div>
                  <div id="attract-prof-country" class="attract-prof-country">JAPAN</div>
                </div>
                <div id="attract-demo-badge" class="attract-demo-badge">
                  <canvas id="attract-demo-canvas" class="rom-font-canvas rom-font-demo"></canvas>
                </div>
                <div class="attract-footer">
                  <canvas id="attract-press-start-canvas" class="rom-font-canvas rom-font-press-start"></canvas>
                </div>
              </div>
              <!-- 1:1 1993 VF1 ROM Character Select Overlay (496x384 live decoded from ROM + live 3D ROM Head!) -->
              <div id="char-select-overlay" class="char-select-overlay">
                <div id="cs-rom-stage" class="cs-rom-stage">
                  <canvas id="cs-fg-canvas" class="cs-fg-canvas" width="496" height="384"></canvas>
                </div>
              </div>
              <!-- Live Lever & Button Input Monitor (Auto & Manual Verification: G, P, K arcade order) -->
              <div id="input-monitor-hud" class="input-monitor-hud">
                <span id="im-mode" class="im-badge manual">MANUAL</span>
                <span id="im-arrow" class="im-arrow">●</span>
                <span id="im-btn-g" class="im-btn">G</span>
                <span id="im-btn-p" class="im-btn">P</span>
                <span id="im-btn-k" class="im-btn">K</span>
                <span id="im-move" class="im-move">READY</span>
              </div>
            </div>
          </div>

          <button id="btn-vpad-quick-edit" class="vpad-quick-edit-pill" title="仮想パッドの位置・サイズをスワイプ＆−/＋で調整">⚙ 配置</button>

          <!-- Top-level Match End / Game Over Actions (above virtual pad & outside 4:3 overflow clipping!) -->
          <div id="hud-match-end-actions" class="vf-match-end-actions">
            <button type="button" id="btn-hud-rematch" class="vf-rematch-btn">▶ REMATCH</button>
            <button type="button" id="btn-hud-exit-demo" class="vf-exit-demo-btn">⏹ 終了してデモへ</button>
          </div>

          <!-- Startup TAP TO PLAY banner for mobile/browser Web Audio unlock -->
          <div id="tap-to-play-overlay" class="tap-to-play-overlay">
            <button type="button" id="btn-tap-to-play" class="tap-to-play-btn">
              <span class="ttp-icon">🔊</span>
              <span class="ttp-title">TAP TO PLAY</span>
              <span class="ttp-sub">タップして音声ONで開始</span>
            </button>
          </div>

          <!-- SEGA ASTRO CITY 8-WAY ARCADE STICK & MULTI-TOUCH 3-BUTTON PAD -->
          <div id="virtual-pad" class="virtual-pad">
            <!-- Floating On-Screen Fine-Tune Bar (visible during Swipe Layout Edit Mode) -->
            <div id="vpad-edit-toolbar" class="vpad-edit-toolbar">
              <div class="vpad-et-head">
                <span class="vpad-et-title">⚙ 個別配置（スワイプ移動 / ⤢サイズ / −＋微調整）</span>
                <div class="vpad-et-head-btns">
                  <button type="button" class="btn btn-sm active-pose" data-vpad-select="stick">🕹</button>
                  <button type="button" class="btn btn-sm secondary" data-vpad-select="g">G</button>
                  <button type="button" class="btn btn-sm secondary" data-vpad-select="p">P</button>
                  <button type="button" class="btn btn-sm secondary" data-vpad-select="k">K</button>
                  <button type="button" class="btn btn-sm secondary" data-vpad-select="editBtn">⚙配置</button>
                  <button type="button" id="btn-et-reset" class="btn btn-sm secondary">↺ 初期化</button>
                  <button type="button" id="btn-et-done" class="btn btn-sm">✓ 完了</button>
                </div>
              </div>
              <div class="vpad-et-steps">
                <div class="vpad-et-cell">
                  <span>X</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="x:-1">−</button>
                  <strong id="vpad-et-x-val">15%</strong>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="x:1">+</button>
                </div>
                <div class="vpad-et-cell">
                  <span>Y</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="y:-1">−</button>
                  <strong id="vpad-et-y-val">20%</strong>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="y:1">+</button>
                </div>
                <div class="vpad-et-cell">
                  <span>SIZE</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="scale:-0.05">−</button>
                  <strong id="vpad-et-scale-val">100%</strong>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="scale:0.05">+</button>
                </div>
              </div>
            </div>

            <!-- Astro City 8-Way Sanwa Joystick Widget -->
            <div id="vpad-stick-zone" class="vpad-widget vpad-stick-widget" data-vpad-widget="stick">
              <div class="vpad-edit-tag">🕹 8方向レバー</div>
              <div class="vpad-resize-handle" data-vpad-resize="stick" title="スワイプでサイズ変更">⤢</div>
              <div id="vpad-stick-gate" class="astro-stick-base">
                <div class="astro-stick-ring"></div>
                <span class="astro-dir-dot d-n" data-stick-dir="n"></span>
                <span class="astro-dir-dot d-ne" data-stick-dir="ne"></span>
                <span class="astro-dir-dot d-e" data-stick-dir="e"></span>
                <span class="astro-dir-dot d-se" data-stick-dir="se"></span>
                <span class="astro-dir-dot d-s" data-stick-dir="s"></span>
                <span class="astro-dir-dot d-sw" data-stick-dir="sw"></span>
                <span class="astro-dir-dot d-w" data-stick-dir="w"></span>
                <span class="astro-dir-dot d-nw" data-stick-dir="nw"></span>
                <div class="astro-dust-washer"></div>
                <div id="vpad-stick-shaft" class="astro-stick-shaft"></div>
                <div id="vpad-stick-ball" class="astro-stick-ball"></div>
              </div>
            </div>

            <!-- Individually Positionable & Resizable Multi-Touch Action Buttons (G / P / K / P+G) -->
            <div id="vpad-btn-g" class="vpad-widget vpad-btn-widget" data-vpad-widget="g" data-vpad-btn-zone="g">
              <div class="vpad-edit-tag">G</div>
              <div class="vpad-resize-handle" data-vpad-resize="g" title="スワイプでサイズ変更">⤢</div>
              <button type="button" class="vbtn round btn-g" data-vbtn="g">G</button>
            </div>

            <div id="vpad-btn-p" class="vpad-widget vpad-btn-widget" data-vpad-widget="p" data-vpad-btn-zone="p">
              <div class="vpad-edit-tag">P</div>
              <div class="vpad-resize-handle" data-vpad-resize="p" title="スワイプでサイズ変更">⤢</div>
              <button type="button" class="vbtn round btn-p" data-vbtn="p">P</button>
            </div>

            <div id="vpad-btn-k" class="vpad-widget vpad-btn-widget" data-vpad-widget="k" data-vpad-btn-zone="k">
              <div class="vpad-edit-tag">K</div>
              <div class="vpad-resize-handle" data-vpad-resize="k" title="スワイプでサイズ変更">⤢</div>
              <button type="button" class="vbtn round btn-k" data-vbtn="k">K</button>
            </div>
          </div>

          <div class="hud-bottom-bar" id="hud-bottom">
            Move: A/D/W/S · P: J/X · K: K/C · G: L/Z · Throw: U/Space
          </div>

          <div id="drop-overlay" class="drop-overlay hidden">
            <div id="drop-card" class="drop-card">
              <h2>Virtua Fighter 1 (Sega Model 1)</h2>
              <p>
                実アーケード ROM ZIP のポリゴン・RGB555カラー・V60モーション・MultiPCM音声/BGMをブラウザ内（外部送信なし）でリアルタイム復号して 1v1 対戦できます。<br />
                初回に読み込んだ ZIP はブラウザ内（IndexedDB）に自動保存され、次回からはドラッグ不要で自動起動します。
              </p>
              <div id="load-status" class="status-line">保存済み ROM を確認中...</div>
              <div class="row" style="justify-content:center;margin-top:6px;">
                <button id="btn-pick-file" class="btn">ZIPファイルを選択</button>
                <button id="btn-retry-dev" class="btn secondary" style="display:none;">ローカルROMを再読込</button>
              </div>
              <input id="file-input" type="file" accept=".zip" style="display:none;" />
            </div>
          </div>
          <div id="exit-confirm-overlay" class="exit-confirm-overlay">
            <div class="exit-confirm-card">
              <h3>アプリを終了しますか？</h3>
              <p>現在のプレイを終了して前の画面に戻ります。</p>
              <div class="exit-confirm-btns">
                <button type="button" id="btn-exit-cancel" class="btn secondary">キャンセル</button>
                <button type="button" id="btn-exit-confirm" class="btn">終了する</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    `;const e=this.el("p1-fighter-select"),i=this.el("p2-fighter-select"),n=this.el("play-p1-select"),a=this.el("play-p2-select");for(const d of Ie)for(const u of[e,i,n,a]){const m=document.createElement("option");m.value=d.id,m.textContent=d.name,u.appendChild(m)}e.value=this.p1FighterId,i.value=this.p2FighterId,n.value=this.p1FighterId,a.value=this.p2FighterId;const r=this.el("stage-ring-select"),o=this.el("play-ring-select");for(const d of Je)for(const u of[r,o]){const m=document.createElement("option");m.value=d.id,m.textContent=d.label,u.appendChild(m)}try{const d=window.localStorage.getItem(jh);this.showTouchPad=d===null?!0:d==="1"}catch{this.showTouchPad=!0}this.el("chk-touch-pad").checked=this.showTouchPad,this.el("virtual-pad").classList.toggle("visible",this.showTouchPad),this.el("btn-vpad-quick-edit").classList.toggle("visible",this.showTouchPad),this.vpadOrientation=this.detectVPadOrientation(),this.vpadLayout=this.loadVPadLayout(this.vpadOrientation),this.applyVPadLayout(),this.input.bindVirtualPad(this.el("virtual-pad")),this.bindVPadLayoutEditor(),this.renderGamepadMapEditor();try{const d=window.localStorage.getItem(qh);this.showMoveAndInputHud=d===null?!0:d==="1"}catch{this.showMoveAndInputHud=!0}this.showInputMonitor=this.showMoveAndInputHud,this.el("chk-play-move-hud").checked=this.showMoveAndInputHud,this.el("chk-input-hud").checked=this.showInputMonitor,this.el("viewport-wrap").classList.toggle("hide-move-hud",!this.showMoveAndInputHud),this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor);const l=this.el("palette-select");for(const d of us){const u=document.createElement("option");u.value=d.id,u.textContent=d.name,l.appendChild(u)}const c=this.el("preset-grid");for(const d of cb){const u=document.createElement("button");u.className="preset-btn",u.innerHTML=`<span class="p-title">${d.title}</span><span class="p-meta">${d.meta}</span>`,u.addEventListener("click",()=>this.applyPreset(d)),c.appendChild(u)}try{this.fullScreenAspect=window.localStorage.getItem(Xh)==="1"}catch{this.fullScreenAspect=!1}this.el("chk-fullscreen-aspect").checked=this.fullScreenAspect;const h=this.el("rom-motion-preset");for(const d of zv){const u=document.createElement("option");u.value=`${d.bank}:${d.id}`,u.textContent=d.label,h.appendChild(u)}}bindEvents(){var v;document.querySelectorAll(".tab-btn").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.tab;document.querySelectorAll(".tab-btn").forEach(f=>f.classList.remove("active")),document.querySelectorAll(".tab-panel").forEach(f=>f.classList.remove("active")),p.classList.add("active"),this.el(`tab-${g}`).classList.add("active"),g==="play"&&this.romSet?this.enterPlayMode(!0):(this.exitPlayMode(),g==="fighter"&&this.romSet?this.rebuildArena(!1):g==="browse"&&this.romSet&&this.selectObject(this.selectedBank,this.selectedObjIdx,!0))})}),this.el("btn-open-rom-play").addEventListener("click",()=>this.el("file-input").click()),this.el("btn-play-restart").addEventListener("click",()=>{this.audio.unlock().then(p=>{p&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.enterPlayMode(!0)}),this.el("btn-app-reload").addEventListener("click",()=>{"serviceWorker"in navigator?navigator.serviceWorker.getRegistration().then(p=>p==null?void 0:p.update().catch(()=>{})).catch(()=>{}).finally(()=>window.location.reload()):window.location.reload()});let t=0;const e=()=>{const p=performance.now();p-t<300||(t=p,this.el("hud-match-end-actions").classList.remove("visible"),this.matchEndWasVisible=!1,this.isPaused&&this.togglePauseState(),this.audio.unlock().then(g=>{g&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.lastHudKey="",this.combat.resetMatch())},i=()=>{const p=performance.now();p-t<300||(t=p,this.el("hud-match-end-actions").classList.remove("visible"),this.matchEndWasVisible=!1,this.isPaused&&this.togglePauseState(),this.arcadeModeActive=!1,this.spectateMode=!1,this.el("chk-spectate-mode").checked=!1,this.startAttractDemo(!1))};this.triggerHudRematchFn=e,this.triggerHudExitDemoFn=i,this.el("btn-hud-rematch").addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.matchEndFocusIdx=0,this.syncMatchEndFocusUi(),e()}),this.el("btn-hud-rematch").addEventListener("click",p=>{p.stopPropagation(),e()}),this.el("btn-hud-exit-demo").addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.matchEndFocusIdx=1,this.syncMatchEndFocusUi(),i()}),this.el("btn-hud-exit-demo").addEventListener("click",p=>{p.stopPropagation(),i()}),this.el("btn-play-fullscreen").addEventListener("click",()=>{this.audio.unlock().then(p=>{p&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.el("app-layout").classList.add("fullscreen-play"),this.el("sidebar").classList.remove("open"),this.viewer.triggerResize()}),this.el("btn-exit-fs").addEventListener("click",()=>{this.el("app-layout").classList.remove("fullscreen-play"),this.viewer.triggerResize()}),this.el("btn-attract-demo").addEventListener("click",()=>{this.romSet&&(this.attractDemo.active||this.charSelectActive||this.arcadeModeActive?this.enterDebugMode():this.audio.unlock().then(()=>{this.startAttractDemo()}))}),this.el("cs-fg-canvas").addEventListener("pointerdown",p=>{if(p.stopPropagation(),!this.charSelectActive||this.charSelectConfirmed)return;const f=this.el("cs-fg-canvas").getBoundingClientRect(),y=(p.clientX-f.left)/Math.max(1,f.width),M=(p.clientY-f.top)/Math.max(1,f.height),x=ab(y,M);x>=0?x===this.charSelectIdx?this.confirmCharSelect():this.selectCharCursor(x):M<.72&&this.confirmCharSelect()}),this.el("chk-fullscreen-aspect").addEventListener("change",p=>{this.fullScreenAspect=p.target.checked;try{window.localStorage.setItem(Xh,this.fullScreenAspect?"1":"0")}catch{}this.applyViewportAspectLayout()}),window.addEventListener("resize",()=>this.applyViewportAspectLayout()),window.addEventListener("orientationchange",()=>{window.setTimeout(()=>this.applyViewportAspectLayout(),60)}),this.applyViewportAspectLayout();try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}window.addEventListener("popstate",()=>{if(this.allowAppExit)return;if(this.el("sidebar").classList.contains("open")){this.setSidebarOpen(!1);try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}return}const p=this.el("exit-confirm-overlay");if(p.classList.contains("visible")){p.classList.remove("visible");try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}return}p.classList.add("visible");try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}}),this.el("btn-exit-cancel").addEventListener("click",()=>{this.el("exit-confirm-overlay").classList.remove("visible")}),this.el("btn-exit-confirm").addEventListener("click",()=>{this.allowAppExit=!0,this.bgm.stop(),this.el("exit-confirm-overlay").classList.remove("visible"),window.history.go(-2),window.setTimeout(()=>{try{window.close()}catch{}},120)}),window.addEventListener("keydown",p=>{var g,f;if(!(p.target instanceof HTMLInputElement||p.target instanceof HTMLSelectElement)){if(this.waitingInitialTap&&!p.metaKey&&!p.ctrlKey&&!p.altKey){p.preventDefault(),this.beginOpeningDemoAfterInitialTap();return}if(this.matchEndWasVisible&&!p.metaKey&&!p.ctrlKey&&!p.altKey){if(p.key==="ArrowLeft"||p.key==="ArrowRight"||p.key==="ArrowUp"||p.key==="ArrowDown"||p.key==="a"||p.key==="d"){p.preventDefault(),this.matchEndFocusIdx=this.matchEndFocusIdx===0?1:0,this.syncMatchEndFocusUi();return}if(p.key==="Enter"||p.key===" "){p.preventDefault(),this.matchEndFocusIdx===0?(g=this.triggerHudRematchFn)==null||g.call(this):(f=this.triggerHudExitDemoFn)==null||f.call(this);return}}if(this.attractDemo.active&&!p.metaKey&&!p.ctrlKey&&!p.altKey){p.preventDefault(),this.audio.unlock().then(()=>this.openCharSelectFromAttract());return}this.charSelectActive&&!this.charSelectConfirmed&&!p.metaKey&&!p.ctrlKey&&!p.altKey&&(p.key==="ArrowRight"||p.key==="d"||p.key==="D"?(p.preventDefault(),this.selectCharCursor((this.charSelectIdx+1)%Bi.length)):p.key==="ArrowLeft"||p.key==="a"||p.key==="A"?(p.preventDefault(),this.selectCharCursor((this.charSelectIdx+Bi.length-1)%Bi.length)):(p.key==="Enter"||p.key===" "||p.key==="j"||p.key==="J"||p.key==="k"||p.key==="K")&&(p.preventDefault(),this.confirmCharSelect()))}}),this.el("tap-to-play-overlay").addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.beginOpeningDemoAfterInitialTap()}),this.el("virtual-pad").addEventListener("pointerdown",p=>{var f;if(!(this.vpadEditMode||!((f=p.target)!=null&&f.closest("[data-vbtn]")))){if(this.waitingInitialTap){this.beginOpeningDemoAfterInitialTap();return}if(this.attractDemo.active){this.audio.unlock().then(()=>this.openCharSelectFromAttract());return}this.charSelectActive&&!this.charSelectConfirmed&&this.confirmCharSelect()}}),this.el("game-screen").addEventListener("pointerdown",p=>{var g;if(!((g=p.target)!=null&&g.closest("#char-select-overlay"))){if(this.el("sidebar").classList.contains("open")){this.setSidebarOpen(!1);return}if(!this.vpadEditMode){if(this.waitingInitialTap){this.beginOpeningDemoAfterInitialTap();return}this.attractDemo.active&&this.audio.unlock().then(()=>this.openCharSelectFromAttract())}}}),this.el("play-p1-select").addEventListener("change",p=>{this.p1FighterId=p.target.value,this.el("p1-fighter-select").value=this.p1FighterId,this.enterPlayMode(!0)}),this.el("play-p1-mode-select").addEventListener("change",p=>{this.p1CpuEnabled=p.target.value==="cpu",!this.p1CpuEnabled&&!this.moveTester.isAutoRunning&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1)}),this.el("play-p2-select").addEventListener("change",p=>{this.p2FighterId=p.target.value,this.el("p2-fighter-select").value=this.p2FighterId,this.enterPlayMode(!0)}),this.el("play-diff-select").addEventListener("change",p=>{this.cpuDifficulty=p.target.value,this.combat.setDifficulty(this.cpuDifficulty),this.input.setLocal2P(this.cpuDifficulty==="human")}),this.el("play-timer-select").addEventListener("change",p=>{const g=Number(p.target.value);this.combat.setRoundTimeLimit(Number.isFinite(g)?g:30)}),this.el("play-ring-size-select").addEventListener("change",p=>{const g=p.target.value,f=Je.find(M=>M.id===this.stageRingId);this.combat.setRingSizeMode(g,(f==null?void 0:f.ringIds)!==null);const y=g==="8"?1:g==="12"?1.5:g==="16"?2:2.5;this.viewer.setStageRingScale(y)}),this.el("play-ring-select").addEventListener("change",p=>{this.stageRingId=p.target.value,this.el("stage-ring-select").value=this.stageRingId;const g=Je.find(f=>f.id===this.stageRingId);if(g){this.selectedBgmSlot=g.bgmSlot;const f=this.el("play-bgm-select");Array.from(f.options).some(y=>Number(y.value)===g.bgmSlot)&&(f.value=String(g.bgmSlot))}this.enterPlayMode(!0)});const n=(p,g=!0)=>{this.viewer.setQualityPreset(p),this.el("play-quality-select").value=p,this.el("app-layout").classList.toggle("low-gpu-mode",p==="low"||p==="ultra");const f=p==="high"?2:p==="balanced"?1.5:1,y=this.el("dpr-cap");if(Array.from(y.options).some(M=>Number(M.value)===f)&&(y.value=String(f)),g)try{window.localStorage.setItem(Yh,p)}catch{}};this.el("play-quality-select").addEventListener("change",p=>{const g=p.target.value;n(g,!0)});try{const p=window.localStorage.getItem(Yh);(p==="high"||p==="balanced"||p==="low"||p==="ultra")&&n(p,!1)}catch{}this.el("chk-play-sfx").addEventListener("change",p=>{this.playSfxEnabled=p.target.checked,this.updateAudioPillUi()}),this.el("chk-play-bgm").addEventListener("change",p=>{this.playBgmEnabled=p.target.checked,this.audio.unlock().then(()=>{this.bgm.setEnabled(this.playBgmEnabled&&this.isPlayMode,this.audio.getContext()),this.playBgmEnabled&&this.isPlayMode&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-bgm-select").addEventListener("change",p=>{this.selectedBgmSlot=Number(p.target.value)||10,this.audio.unlock().then(()=>{this.playBgmEnabled&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-vol-slider").addEventListener("input",p=>{const g=Number(p.target.value);this.el("play-vol-val").textContent=`${g}%`,this.audio.setVolume(g/100)}),this.el("play-bgm-vol-slider").addEventListener("input",p=>{const g=Number(p.target.value);this.el("play-bgm-vol-val").textContent=`${g}%`,this.bgm.setVolume(g/100)});const a="vf1_stage_voffset_pct",r=(p,g=!0)=>{const f=Math.max(-30,Math.min(35,Math.round(p)));this.el("viewport-wrap").style.setProperty("--stage-y-pct",String(f));const y=this.el("viewport-wrap").classList.contains("portrait-43");if(this.viewer.setStageVerticalOffset(y&&f<0?0:f),this.el("play-stage-y-slider").value=String(f),this.el("play-stage-y-val").textContent=`${f>0?"+":""}${f}%`,g)try{localStorage.setItem(a,String(f))}catch{}};let o=0;try{const p=localStorage.getItem(a);p!==null&&Number.isFinite(Number(p))&&(o=Number(p))}catch{}r(o,!1),this.el("play-stage-y-slider").addEventListener("input",p=>{r(Number(p.target.value))}),this.el("btn-stage-y-down").addEventListener("click",()=>{const p=Number(this.el("play-stage-y-slider").value)||0;r(p-2)}),this.el("btn-stage-y-up").addEventListener("click",()=>{const p=Number(this.el("play-stage-y-slider").value)||0;r(p+2)}),this.el("btn-stage-y-reset").addEventListener("click",()=>{r(0)}),this.el("btn-test-sfx").addEventListener("click",()=>{this.audio.unlock().then(p=>{p&&(this.playCombatSfx({kind:"victory",fighterId:this.p1FighterId}),this.startPlayBgmIfReady()),this.updateAudioPillUi()})}),this.el("btn-audio-pill").addEventListener("click",p=>{p.stopPropagation(),this.audio.isRunning()&&!this.audioUserMuted&&(this.playSfxEnabled||this.playBgmEnabled)?(this.audioUserMuted=!0,this.playSfxEnabled=!1,this.playBgmEnabled=!1,this.el("chk-play-sfx").checked=!1,this.el("chk-play-bgm").checked=!1,this.bgm.setEnabled(!1,this.audio.getContext()),this.updateAudioPillUi()):(this.audioUserMuted=!1,this.playSfxEnabled=!0,this.playBgmEnabled=!0,this.el("chk-play-sfx").checked=!0,this.el("chk-play-bgm").checked=!0,this.audio.unlock().then(f=>{f&&(this.bgm.setEnabled(!0,this.audio.getContext()),this.startPlayBgmIfReady(),this.playCombatSfx({kind:"roundGo"})),this.updateAudioPillUi()}))}),(v=document.getElementById("btn-hud-pause"))==null||v.addEventListener("click",p=>{p.stopPropagation(),this.togglePauseState()}),this.input.onPauseShortcut(()=>{!this.isPlayMode||this.attractDemo.active||this.waitingInitialTap||this.combat.phase==="match_end"||this.matchEndWasVisible||this.togglePauseState()}),this.input.onGamepadAnyPress(()=>{this.gamepadCaptureAction===null&&(this.waitingInitialTap||this.uiNavCooldownFrames>0||(this.audioUserMuted||this.audio.unlock().then(p=>{p&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.attractDemo.active&&this.openCharSelectFromAttract()))}),this.input.onGamepadChange((p,g)=>{this.connectedGamepadCount=p,this.connectedGamepadLabel=g,this.updateGamepadStatusUi(),this.updatePlayBottomHint()}),this.el("chk-touch-pad").addEventListener("change",p=>{this.showTouchPad=p.target.checked;try{window.localStorage.setItem(jh,this.showTouchPad?"1":"0")}catch{}this.el("virtual-pad").classList.toggle("visible",this.showTouchPad),this.el("btn-vpad-quick-edit").classList.toggle("visible",this.showTouchPad),!this.showTouchPad&&this.vpadEditMode&&this.setVPadEditMode(!1),this.updatePlayBottomHint()}),this.el("chk-play-move-hud").addEventListener("change",p=>{this.showMoveAndInputHud=p.target.checked,this.showInputMonitor=this.showMoveAndInputHud;try{window.localStorage.setItem(qh,this.showMoveAndInputHud?"1":"0")}catch{}this.el("chk-input-hud").checked=this.showInputMonitor,this.el("viewport-wrap").classList.toggle("hide-move-hud",!this.showMoveAndInputHud),this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor),this.updatePlayBottomHint()}),this.el("chk-play-30fps").addEventListener("change",p=>{const g=p.target.checked?30:0;this.el("fps-cap").value=String(g),this.viewer.updateOptions({fpsCap:g})}),this.el("chk-spectate-mode").addEventListener("change",p=>{const g=p.target.checked;this.spectateMode=g,this.spectateNextTimer=0,g?((this.cpuDifficulty==="human"||this.cpuDifficulty.startsWith("debug_"))&&(this.cpuDifficulty="normal",this.el("play-diff-select").value="normal",this.input.setLocal2P(!1)),this.p1CpuEnabled=!0,this.el("play-p1-mode-select").value="cpu",this.startRandomSpectateBout()):(this.input.resetExternalPadState(),this.wasAutoTesting=!1)}),this.input.onRematchShortcut(()=>{this.isPlayMode&&this.combat.phase==="match_end"&&this.combat.resetMatch()});const l=()=>{if(!this.audioUserMuted){if(this.audio.isRunning()){window.removeEventListener("pointerdown",l,!0),window.removeEventListener("keydown",l,!0),window.removeEventListener("touchstart",l,!0),window.removeEventListener("click",l,!0);return}this.audio.unlock().then(p=>{p&&!this.audioUserMuted&&(this.startPlayBgmIfReady(),window.removeEventListener("pointerdown",l,!0),window.removeEventListener("keydown",l,!0),window.removeEventListener("touchstart",l,!0),window.removeEventListener("click",l,!0)),this.updateAudioPillUi()})}};window.addEventListener("pointerdown",l,!0),window.addEventListener("keydown",l,!0),window.addEventListener("touchstart",l,!0),window.addEventListener("click",l,!0),this.audio.onStatusChange(()=>{this.startPlayBgmIfReady(),this.updateAudioPillUi()}),window.__vf1AudioDebug=()=>({state:this.audio.getState(),running:this.audio.isRunning(),voicesPlayed:this.audio.getVoicesPlayed(),volume:this.audio.getVolume(),sfxEnabled:this.playSfxEnabled,bgmPlaying:this.bgm.isPlaying(),bgmSlot:this.bgm.getCurrentSlotId(),bgmNotes:this.bgm.getNotesTriggered(),bgmTracks:this.bgm.tracks.length}),this.moveTester.onStatusChange=()=>{(window.innerWidth<=820||this.el("app-layout").classList.contains("landscape-43")||this.el("app-layout").classList.contains("landscape-169"))&&!this.el("sidebar").classList.contains("open")||this.renderMoveTesterList()},this.el("chk-input-hud").addEventListener("change",p=>{this.showInputMonitor=p.target.checked,this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor)}),this.el("btn-mt-run-all").addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runAll(this.combat))}),this.el("btn-mt-stop").addEventListener("click",()=>{this.moveTester.stopAuto(),this.input.resetExternalPadState(),this.wasAutoTesting=!1}),this.viewer.onCombatStep(()=>{var b,_,A;if(!this.isPlayMode)return null;const p=this.input.pollGamepadSystem(),g=this.input.pollVirtualPadUiNav();if(this.uiNavCooldownFrames>0&&this.uiNavCooldownFrames--,this.gamepadCaptureAction!==null&&p.rawPressedButtonIdx>=0){const L=this.gamepadCaptureAction;this.input.setGamepadMap({[L]:p.rawPressedButtonIdx}),this.setGamepadCaptureAction(null),this.syncGamepadMapUi(),this.uiNavCooldownFrames=18}if(this.waitingInitialTap&&((b=document.getElementById("btn-tap-to-play"))==null||b.classList.toggle("gp-focused",p.count>0),this.gamepadCaptureAction===null&&this.uiNavCooldownFrames===0&&(p.anyPressed||p.confirmPressed||p.startPressed||g.confirmPressed)&&(this.uiNavCooldownFrames=22,this.beginOpeningDemoAfterInitialTap())),this.matchEndWasVisible&&this.gamepadCaptureAction===null){const L=p.leftPressed||p.rightPressed||p.upPressed||p.downPressed||g.leftPressed||g.rightPressed||g.upPressed||g.downPressed,I=p.confirmPressed||p.startPressed||g.confirmPressed;L?(this.matchEndFocusIdx=this.matchEndFocusIdx===0?1:0,this.syncMatchEndFocusUi(),this.playCombatSfx({kind:"whoosh",fighterId:this.p1FighterId,whooshTier:"light"})):this.uiNavCooldownFrames===0&&I&&(this.uiNavCooldownFrames=20,this.matchEndFocusIdx===0?(_=this.triggerHudRematchFn)==null||_.call(this):(A=this.triggerHudExitDemoFn)==null||A.call(this))}if(this.charSelectActive){if(this.charSelectConfirmed){if(this.charSelectConfirmFrames++,this.charSelectConfirmFrames>=45)return this.finishCharSelectIntoArcade(),null}else{if(this.pollCharSelectGamepad(),!this.vpadEditMode&&this.charSelectPadCooldown===0){const $=this.input.sampleP1(!0);$.forward?(this.charSelectPadCooldown=14,this.selectCharCursor((this.charSelectIdx+1)%Bi.length)):$.back&&(this.charSelectPadCooldown=14,this.selectCharCursor((this.charSelectIdx+Bi.length-1)%Bi.length))}this.charSelectTimerFrames>0?this.charSelectTimerFrames--:this.confirmCharSelect()}const L=Math.ceil(this.charSelectTimerFrames/60);this.drawCharSelectRomCanvas(L),this.syncCharSelectHeadWindowOffset(),this.combat.p1.state=this.charSelectConfirmed?"victory":"char_select",this.combat.p1.stateFrame++;const I=this.viewer.getRigs();let F=0,O=1.46,U=0;I.p1&&(I.p1.root.updateMatrixWorld(!0),I.p1.joints.head.getWorldPosition(this.tmpHeadPos),F=this.tmpHeadPos.x,O=this.tmpHeadPos.y,U=this.tmpHeadPos.z);const W=Vh[this.charSelectIdx]??Vh[0],K=Math.max(1.32,W.z*1.48),J=W.yawOffset*.85;return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!0,customCamera:{pos:[F+Math.sin(J)*K,O+.14,U+Math.cos(J)*K],look:[F,O+.11,U],fov:40,hardCut:!0}}}if(this.attractDemo.active){if(this.waitingInitialTap)return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:{pos:[2,1,9],look:[0,1,0],fov:44,hardCut:!0}};if(this.isPaused)return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:null};const L=this.attractDemo.step();if(!L)return null;this.lastAttractAct=L.act,L.restartOpeningBgm&&(this.openingBgmPlayedThisCycle=!1,this.startOpeningAttractBgm()),L.sceneSwap&&this.romSet&&this.catalog&&this.loadAttractScene(L.sceneSwap),this.renderAttractUi(L.ui);for(const I of L.sfxEvents)this.playCombatSfx(I);if(L.act==="title_logo")return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!0,customCamera:null};if(L.act==="demo_bout"){this.bgm.isPlaying()&&this.bgm.stop();const I=this.viewer.getRigs();this.combat.replayEnabled=!1;const F=this.combat.computeAttractP1Input();this.combat.step(F,null,I.p1,I.p2),this.combat.consumeSparks();for(const O of this.combat.consumeSfx())this.playCombatSfx(O);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.combat.getRenderFrame()}if(L.pairPoses){const I=(F,O)=>{F.fighterId=O.fighterId,F.x=O.x,F.y=O.y,F.z=O.z,F.vx=O.vx,F.vy=O.vy,F.vz=O.vz,F.facingYaw=O.facingYaw,F.state=O.state,F.stateFrame=O.stateFrame,F.moveId=O.moveId,F.moveFrame=O.moveFrame,F.hitstunLow=O.hitstunLow,F.postThrowDown=!!O.postThrowDown,F.airLandBounce=!!O.airLandBounce,F.throwAttackerId=O.throwAttackerId,F.activeThrowSlot=O.activeThrowSlot,F.victoryVariant=O.victoryVariant??0,F.directRomMotion=O.directRomMotion,F.hatKnockedOff=!!O.hatKnockedOff,F.hatKnockImpulse=O.hatKnockImpulse??null};I(this.combat.p1,L.pairPoses.p1),I(this.combat.p2,L.pairPoses.p2)}return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:L.camera}}this.arcadeModeActive&&this.combat.phase==="match_end"?this.combat.p1.wins>=this.combat.p2.wins&&this.arcadeStageIdx<lr.length-1&&(this.arcadeAdvanceTimer++,this.arcadeAdvanceTimer>=200&&(this.arcadeAdvanceTimer=0,this.startArcadeStage(this.arcadeStageIdx+1))):this.arcadeAdvanceTimer=0,this.spectateMode&&this.combat.phase==="match_end"?(this.spectateNextTimer++,this.spectateNextTimer>=210&&(this.spectateNextTimer=0,this.startRandomSpectateBout())):this.spectateNextTimer=0;const f=this.viewer.getRigs(),y=this.combat.p2.x>=this.combat.p1.x,M=this.combat.phase==="fighting",x=M?this.moveTester.produceAutoInput(this.combat):null,E=M&&!x&&(this.p1CpuEnabled||this.spectateMode)?this.combat.computeAttractP1Input():null,T=x||E?null:this.input.sampleP1(y),P=x??E??T,R=M&&this.cpuDifficulty==="human"&&!x?this.input.sampleP2(!y):null;if(x||E?(this.input.renderExternalPadState(P,y),this.wasAutoTesting=!0):this.wasAutoTesting&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1),this.isPaused)return this.combat.getRenderFrame();this.combat.replayEnabled=!this.moveTester.isAutoRunning,this.combat.step(P,R,f.p1,f.p2),this.moveTester.observeAfterStep(this.combat.p1,T,this.combat.p2),this.combat.consumeSparks();for(const L of this.combat.consumeSfx())this.playCombatSfx(L);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.renderInputMonitorHud(P,y),this.combat.getRenderFrame()}),this.el("btn-mobile-menu").addEventListener("click",p=>{p.stopPropagation(),this.setSidebarOpen(!this.el("sidebar").classList.contains("open"))}),this.el("sidebar-backdrop").addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.setSidebarOpen(!1)});const c=this.el("file-input");this.el("btn-pick-file").addEventListener("click",()=>c.click()),this.el("btn-open-rom").addEventListener("click",()=>c.click()),this.el("btn-open-rom-2").addEventListener("click",()=>c.click()),this.el("btn-retry-dev").addEventListener("click",()=>this.tryAutoLoadDevRom()),this.el("btn-clear-rom-cache").addEventListener("click",async()=>{await Ql(),this.romCachedInBrowser=!1,this.bgm.stop(),this.populateRomInspector(),this.el("load-status").textContent="ブラウザ保存済み ROM キャッシュを削除しました。新しい ROM ZIP をドラッグ＆ドロップまたは選択してください。",this.el("drop-overlay").classList.remove("hidden")}),c.addEventListener("change",async()=>{var g;const p=(g=c.files)==null?void 0:g[0];p&&await this.loadFromBlob(p,p.name),c.value=""});const h=this.el("drop-card");window.addEventListener("dragover",p=>{p.preventDefault(),h.classList.add("dragover")}),window.addEventListener("dragleave",()=>{h.classList.remove("dragover")}),window.addEventListener("drop",async p=>{var f,y;p.preventDefault(),h.classList.remove("dragover");const g=(y=(f=p.dataTransfer)==null?void 0:f.files)==null?void 0:y[0];g&&await this.loadFromBlob(g,g.name)}),this.el("btn-mode-versus").addEventListener("click",()=>{this.arenaVersus=!0,this.el("btn-mode-versus").className="btn active-pose",this.el("btn-mode-solo").className="btn secondary",this.el("p2-fighter-wrap").style.display="flex",this.rebuildArena(!0)}),this.el("btn-mode-solo").addEventListener("click",()=>{this.arenaVersus=!1,this.el("btn-mode-solo").className="btn active-pose",this.el("btn-mode-versus").className="btn secondary",this.el("p2-fighter-wrap").style.display="none",this.rebuildArena(!0)}),this.el("p1-fighter-select").addEventListener("change",p=>{this.p1FighterId=p.target.value,this.el("play-p1-select").value=this.p1FighterId,this.rebuildArena(!1)}),this.el("p2-fighter-select").addEventListener("change",p=>{this.p2FighterId=p.target.value,this.el("play-p2-select").value=this.p2FighterId,this.rebuildArena(!1)}),this.el("stage-ring-select").addEventListener("change",p=>{this.stageRingId=p.target.value,this.el("play-ring-select").value=this.stageRingId,this.rebuildArena(!1)}),document.querySelectorAll("[data-pose]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.pose;if(this.p1Pose=g,this.p2Pose=g==="punch"||g==="kick"?"guard":g,this.viewer.setCustomArenaMotion(null),this.viewer.setPoses(this.p1Pose,this.p2Pose),document.querySelectorAll("[data-pose]").forEach(f=>{f.className=f===p?"btn btn-sm active-pose":"btn btn-sm secondary"}),(g==="punch"||g==="kick")&&this.romSet&&this.pcmCatalog){const f=this.romSet.multiPcmBanks[1],y=this.pcmCatalog.byChip[1];if(f&&y&&y.length>6){const M=g==="punch"?y[3]:y[5];this.audio.unlock().then(x=>{x&&this.audio.triggerOneShot(f.data,M,32e3)})}}})});const d=(p,g)=>{if(!this.motionCatalog)return;const y=(p===1?this.motionCatalog.bank1:this.motionCatalog.bank2).get(g);y&&(this.p1Pose="stance",this.viewer.setCustomArenaMotion(y),this.el("rom-motion-bank").value=String(p),this.el("rom-motion-id").value=String(g))};this.el("rom-motion-preset").addEventListener("change",p=>{const[g,f]=p.target.value.split(":");d(Number(g)===2?2:1,Number(f))});const u=p=>{if(!this.motionCatalog)return;const g=Number(this.el("rom-motion-bank").value)===2?2:1,f=g===1?this.motionCatalog.bank1:this.motionCatalog.bank2,y=Array.from(f.keys()).sort((T,P)=>T-P);if(y.length===0)return;const M=Number(this.el("rom-motion-id").value)||0,x=y.indexOf(M),E=x>=0?(x+p+y.length)%y.length:0;d(g,y[E])};this.el("btn-motion-prev").addEventListener("click",()=>u(-1)),this.el("btn-motion-next").addEventListener("click",()=>u(1)),this.el("rom-motion-id").addEventListener("change",p=>{const g=Number(this.el("rom-motion-bank").value)===2?2:1;d(g,Number(p.target.value)||0)}),this.el("rom-motion-bank").addEventListener("change",()=>{const p=Number(this.el("rom-motion-bank").value)===2?2:1;d(p,p===1?18:1)}),this.el("btn-reset-arena-cam").addEventListener("click",()=>this.viewer.resetCameraView()),this.el("pcm-chip-select").addEventListener("change",p=>{this.selectedPcmChip=Number(p.target.value),this.selectedSampleIdx=0,this.rebuildPcmList(),this.previewSelectedSample(!1)}),this.el("btn-pcm-play").addEventListener("click",()=>this.previewSelectedSample(!0)),this.el("btn-pcm-stop").addEventListener("click",()=>this.audio.stop()),this.el("chk-pcm-loop").addEventListener("change",p=>{this.pcmLoop=p.target.checked}),this.el("pcm-rate").addEventListener("change",p=>{this.pcmSampleRate=Number(p.target.value),this.previewSelectedSample(!0)}),this.el("pcm-pitch").addEventListener("input",p=>{this.pcmPitch=Number(p.target.value),this.el("pcm-pitch-val").textContent=`${this.pcmPitch>0?"+":""}${this.pcmPitch} st`}),this.el("bank-select").addEventListener("change",p=>{this.stopMorph(),this.selectedBank=Number(p.target.value),this.selectedObjIdx=0,this.rebuildObjectList(),this.selectObject(this.selectedBank,0,!0)}),this.el("btn-prev-obj").addEventListener("click",()=>this.stepObject(-1)),this.el("btn-next-obj").addEventListener("click",()=>this.stepObject(1)),this.el("obj-index-input").addEventListener("change",p=>{this.stopMorph();const g=Math.max(0,Number(p.target.value)||0);this.selectObject(this.selectedBank,g,!0)}),this.el("min-polys-slider").addEventListener("input",p=>{this.minPolysFilter=Number(p.target.value),this.el("filter-val").textContent=String(this.minPolysFilter),this.rebuildObjectList()}),this.el("btn-morph-play").addEventListener("click",()=>{this.morphPlaying=!this.morphPlaying,this.updateMorphUi()}),this.el("morph-slider").addEventListener("input",p=>{if(!this.activeMorphSeq)return;this.morphPlaying=!1;const g=Number(p.target.value);this.morphFrameFloat=g,this.selectObject(this.activeMorphSeq.bankIndex,this.activeMorphSeq.startObjectIndex+g,!1),this.updateMorphUi()}),this.el("shading-mode").addEventListener("change",p=>{this.viewer.updateOptions({shadingMode:p.target.value})}),this.el("palette-select").addEventListener("change",p=>{const g=p.target.value,f=us.find(y=>y.id===g);f&&(this.selectedPalette=f,this.viewer.applyPalette(f,"p1"),this.el("tab-browse").classList.contains("active")&&this.selectObject(this.selectedBank,this.selectedObjIdx,!1))}),this.el("fps-cap").addEventListener("change",p=>{const g=Number(p.target.value)===30?30:0;this.el("chk-play-30fps").checked=g===30,this.viewer.updateOptions({fpsCap:g})}),this.el("axis-orient").addEventListener("change",p=>{this.viewer.updateOptions({orientation:p.target.value}),this.viewer.resetCameraView()}),this.el("dpr-cap").addEventListener("change",p=>{this.viewer.updateOptions({dprCap:Number(p.target.value)})}),this.el("chk-rotate").addEventListener("change",p=>this.viewer.updateOptions({autoRotate:p.target.checked})),this.el("chk-shadow").addEventListener("change",p=>this.viewer.updateOptions({showShadow:p.target.checked})),this.el("chk-wire").addEventListener("change",p=>this.viewer.updateOptions({wireframe:p.target.checked})),this.el("chk-normals").addEventListener("change",p=>this.viewer.updateOptions({showNormals:p.target.checked})),this.el("chk-double").addEventListener("change",p=>this.viewer.updateOptions({doubleSided:p.target.checked})),this.el("chk-grid").addEventListener("change",p=>this.viewer.updateOptions({showGrid:p.target.checked}));const m=()=>{const p=Number(this.el("light-az").value),g=Number(this.el("light-el").value);this.el("light-az-val").textContent=`${p}°`,this.el("light-el-val").textContent=`${g}°`,this.viewer.setLightAngle(p,g)};this.el("light-az").addEventListener("input",m),this.el("light-el").addEventListener("input",m),this.el("btn-reset-cam").addEventListener("click",()=>this.viewer.resetCameraView()),window.addEventListener("keydown",p=>{p.target instanceof HTMLInputElement||p.target instanceof HTMLSelectElement||this.el("tab-browse").classList.contains("active")&&(p.key==="ArrowRight"?this.stepObject(1):p.key==="ArrowLeft"?this.stepObject(-1):p.key===" "&&this.activeMorphSeq&&(p.preventDefault(),this.morphPlaying=!this.morphPlaying,this.updateMorphUi()))}),this.viewer.onTelemetry(p=>{const g=this.el("hud-fps");g.textContent=`${p.fps.toFixed(1)} FPS`,g.classList.toggle("warn",p.fps<28)}),this.viewer.onMorphTick(p=>{if(!this.morphPlaying||!this.activeMorphSeq)return;this.morphFrameFloat=(this.morphFrameFloat+p*this.morphFps)%this.activeMorphSeq.length;const g=Math.floor(this.morphFrameFloat),f=this.activeMorphSeq.startObjectIndex+g;f!==this.selectedObjIdx&&this.selectObject(this.activeMorphSeq.bankIndex,f,!1),this.el("morph-slider").value=String(g),this.el("morph-frame-label").textContent=`${g+1} / ${this.activeMorphSeq.length}`})}async tryAutoLoadDevRom(){const t=this.el("load-status"),e=await xu();if(e)try{this.romCachedInBrowser=!0,this.ingestRomBuffer(e.buffer,e.name);return}catch{await Ql(),this.romCachedInBrowser=!1}{this.el("drop-overlay").classList.remove("hidden"),t.textContent="初回のみお手持ちの VF1 ROM ZIP をドラッグ＆ドロップまたは選択してください（ブラウザ内に自動保存され、次回から自動起動します）。";return}}async loadFromBlob(t,e){const i=this.el("load-status");this.el("drop-overlay").classList.remove("hidden"),i.textContent=`解凍・解析中: ${e} (${(t.size/1024/1024).toFixed(2)} MB)...`;try{const n=await t.arrayBuffer();this.ingestRomBuffer(n,e);const a=await _u(e,n);this.romCachedInBrowser=a,this.populateRomInspector()}catch(n){i.textContent=`読込エラー: ${n instanceof Error?n.message:String(n)}`}}ingestRomBuffer(t,e){const i=gu(t,e),n=Cv(i.polyBanks),a=Iv(i.multiPcmBanks),r=Hv(i);this.romSet=i,this.catalog=n,this.pcmCatalog=a,this.motionCatalog=r,this.bgm.loadFromRom(i,a);const o=this.el("play-bgm-select");o.innerHTML="";for(const h of this.bgm.tracks){const d=document.createElement("option");d.value=String(h.slotId),d.textContent=h.label,o.appendChild(d)}if(this.bgm.tracks.length>0){const h=Je.find(u=>u.id===this.stageRingId)??Je[0],d=this.bgm.tracks.find(u=>u.slotId===h.bgmSlot);this.selectedBgmSlot=d?d.slotId:this.bgm.tracks[0].slotId,o.value=String(this.selectedBgmSlot)}this.viewer.setTgpSinLut(i.tgpSinLut),this.viewer.setMotionCatalog(r),this.combat.setMotionCatalog(r),this.viewer.setLightAngle(35,52),this.el("drop-overlay").classList.add("hidden"),this.el("rom-badge").textContent=`${n.objects.length.toLocaleString()} MESH · ${r.totalDecoded} MOT`;const l=this.el("bank-select");l.innerHTML="";for(const h of i.polyBanks){const d=document.createElement("option");d.value=String(h.bankIndex),d.textContent=`${h.label} (${n.byBank[h.bankIndex].length})`,l.appendChild(d)}this.romTitleLogoUrl=tb(i);const c=document.getElementById("attract-rom-logo-img");c&&this.romTitleLogoUrl&&(c.src=this.romTitleLogoUrl),this.romFont=Yl.create(i),this.romFont&&(this.romFont.drawToCanvas(this.el("attract-press-start-canvas"),["PRESS START"],"yellow"),this.romFont.drawToCanvas(this.el("attract-demo-canvas"),["DEMO PLAY"],"yellow"),this.romFont.drawToCanvas(this.el("hud-replay-canvas"),["REPLAY"],"yellow")),this.charSelectRenderer=Xl.create(i),this.populateRomInspector(),this.rebuildObjectList(),this.rebuildPcmList(),this.previewSelectedSample(!1),this.applyViewportAspectLayout(),this.startAttractDemo(!0)}shortFighterName(t){const e=t.toLowerCase().replace(/-2p$/,""),i={akira:"AKIRA",pai:"PAI",lau:"LAU",wolf:"WOLF",jeffry:"JEFFRY",kage:"KAGE",sarah:"SARAH",jacky:"JACKY",dural:"DURAL"};return i[e]?i[e]:(t.replace(/^\[[^\]]+\]\s*/,"").replace(/\s*\([^)]*\)/g,"").trim().split(/\s+/)[0]||"AKIRA").toUpperCase()}enterPlayMode(t){var d,u;if(!this.romSet||!this.catalog)return;this.isPlayMode=!0,this.arenaVersus=!0,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("viewport-wrap").classList.add("playing"),this.input.setEnabled(!0),this.input.setLocal2P(this.cpuDifficulty==="human");const e=Ie.find(m=>m.id===this.p1FighterId)??Ie[0];let i=Ie.find(m=>m.id===this.p2FighterId)??Ie[8];if(i.id===e.id){const m=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,v=Ie.find(p=>p.id===m);v&&(i=v)}const n=this.getPalette(e.defaultPaletteId),a=i.id===e.id?this.getPalette("akira-2p"):this.getPalette(i.defaultPaletteId),r=Je.find(m=>m.id===this.stageRingId)??Je[0],o=this.viewer.displayFighterArena(this.romSet,this.catalog,e,n,i,a,r.ringIds,this.getPalette("vf1-arcade"),!1,r.id);this.combat.setRingBounds(r.ringIds!==null);const l=this.el("play-ring-size-select").value||"12",c=l==="8"?1:l==="12"?1.5:l==="16"?2:2.5;this.viewer.setStageRingScale(c),this.combat.setDifficulty(this.cpuDifficulty),t&&this.combat.resetMatch(this.shortFighterName(e.id),this.shortFighterName(i.id),e.id,i.id),this.el("cmd-list-title").textContent=`${this.shortFighterName(e.name)} — Command List`;const h=x1(e.id);this.el("play-cmd-list").innerHTML=h.map(([m,v])=>`<span class="ck">${m}</span><span class="cv">${v}</span>`).join(""),this.moveTester.fighterId!==e.id||this.moveTester.cases.length===0?this.moveTester.setFighter(e.id):this.moveTester.stopAuto(),this.viewer.setPlayMode(!0),this.el("hud-match-end-actions").classList.remove("visible"),this.matchEndWasVisible=!1,this.lastHudKey="",this.renderArcadeHud(this.combat.getHudSnapshot()),this.startPlayBgmIfReady(),this.updateAudioPillUi(),this.el("play-kv").innerHTML=`
      <span class="k">Matchup</span><span class="v">${this.shortFighterName(e.name)} vs ${this.shortFighterName(i.name)}</span>
      <span class="k">ROM Motions</span><span class="v">${((d=this.motionCatalog)==null?void 0:d.totalDecoded)??0} AM2 Clips (43-ch ROM)</span>
      <span class="k">ROM Audio</span><span class="v">${this.bgm.tracks.length} 68k BGM + ${((u=this.pcmCatalog)==null?void 0:u.totalSamples)??0} MultiPCM</span>
      <span class="k">ROM Tris</span><span class="v">${o.totalTriangles.toLocaleString()} tris (${o.partCount} parts)</span>
      <span class="k">Ring Out</span><span class="v">${r.ringIds?"Active (8m×8m Edge)":"Off (No Ring)"}</span>
    `,this.updatePlayBottomHint()}setSidebarOpen(t){this.el("sidebar").classList.toggle("open",t),this.el("sidebar-backdrop").classList.toggle("visible",t),t?(this.renderMoveTesterList(),this.syncGamepadMapUi()):this.gamepadCaptureAction!==null&&this.setGamepadCaptureAction(null)}detectVPadOrientation(){return window.innerWidth>window.innerHeight?"landscape":"portrait"}probeSafeAreaHorizontalInsets(){if(typeof document>"u")return{left:0,right:0};if(!this.safeInsetProbeEl){const e=document.createElement("div");e.style.cssText="position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px);",document.body.appendChild(e),this.safeInsetProbeEl=e}const t=window.getComputedStyle(this.safeInsetProbeEl);return{left:Number.parseFloat(t.paddingLeft)||0,right:Number.parseFloat(t.paddingRight)||0}}applyViewportAspectLayout(){const t=window.innerWidth,e=window.innerHeight,i=e>t,n=e>t*1.05,a=t>e*1.1&&e<=600,r=this.probeSafeAreaHorizontalInsets(),o=r.left>1||r.right>1,l=!i&&(o||a&&t/Math.max(1,e)>1.79),c=n&&!this.fullScreenAspect,h=a&&!this.fullScreenAspect,d=this.fullScreenAspect&&l,u=this.el("viewport-wrap"),m=this.el("app-layout");u.classList.toggle("is-portrait",i),u.classList.toggle("is-landscape",!i),m.classList.toggle("is-portrait",i),m.classList.toggle("is-landscape",!i),u.classList.toggle("portrait-43",c),m.classList.toggle("portrait-43",c),u.classList.toggle("landscape-43",h),m.classList.toggle("landscape-43",h),u.classList.toggle("landscape-169",d),m.classList.toggle("landscape-169",d);const v=this.detectVPadOrientation();v!==this.vpadOrientation&&(this.vpadOrientation=v,this.vpadLayout=this.loadVPadLayout(v),this.applyVPadLayout());const p=Number(this.el("play-stage-y-slider").value)||0;this.el("viewport-wrap").style.setProperty("--stage-y-pct",String(p)),this.viewer.setStageVerticalOffset(c&&p<0?0:p),this.input.invalidatePadRects(),this.viewer.triggerResize(),requestAnimationFrame(()=>{this.viewer.triggerResize(),this.input.invalidatePadRects(),this.charSelectActive&&this.syncCharSelectHeadWindowOffset()})}updateArcadeDebugButtonLabel(){const t=this.attractDemo.active||this.charSelectActive||this.arcadeModeActive;this.el("btn-attract-demo").textContent=t?"🛠 デバッグモード":"🕹 アーケードモード"}startOpeningAttractBgm(){if(!this.playBgmEnabled||this.audioUserMuted)return;const t=this.audio.getContext();if(!t||t.state!=="running")return;const e=this.bgm.tracks.find(i=>i.slotId===19)??this.bgm.tracks.find(i=>i.slotId===6)??this.bgm.tracks[0];e&&(this.openingBgmPlayedThisCycle=!0,this.bgm.playTrack(e.slotId,t,!1))}startPlayBgmIfReady(){if(!this.isPlayMode||!this.playBgmEnabled||this.audioUserMuted)return;const t=this.audio.getContext();if(!(!t||t.state!=="running")){if(this.attractDemo.active){if(this.lastAttractAct==="demo_bout"){this.bgm.isPlaying()&&this.bgm.stop();return}!this.openingBgmPlayedThisCycle&&this.lastAttractAct==="v60_opening"&&this.startOpeningAttractBgm();return}if(this.charSelectActive){const e=this.bgm.tracks.find(i=>i.slotId===1)??this.bgm.tracks[0];e&&(!this.bgm.isPlaying()||this.bgm.getCurrentSlotId()!==e.slotId)&&this.bgm.playTrack(e.slotId,t);return}(!this.bgm.isPlaying()||this.bgm.getCurrentSlotId()!==this.selectedBgmSlot)&&this.bgm.playTrack(this.selectedBgmSlot,t)}}beginOpeningDemoAfterInitialTap(){this.audioUserMuted=!1;const t=this.waitingInitialTap;this.waitingInitialTap=!1,this.audio.unlock().then(e=>{e&&(this.bgm.setEnabled(this.playBgmEnabled,this.audio.getContext()),t&&this.attractDemo.active?(this.attractDemo.start(),this.lastAttractUiKey="",this.lastAttractAct="v60_opening",this.openingBgmPlayedThisCycle=!1,this.startOpeningAttractBgm()):this.attractDemo.active&&this.lastAttractAct!=="demo_bout"&&!this.openingBgmPlayedThisCycle?this.startOpeningAttractBgm():this.startPlayBgmIfReady()),this.updateAudioPillUi()})}startAttractDemo(t=!1){!this.romSet||!this.catalog||(this.isPaused&&this.togglePauseState(),this.charSelectActive=!1,this.charSelectConfirmed=!1,this.arcadeModeActive=!1,this.viewer.setCharSelectView(!1),this.el("char-select-overlay").classList.remove("visible"),this.el("hud-match-end-actions").classList.remove("visible"),this.matchEndWasVisible=!1,(!this.isPlayMode||!this.viewer.getRigs().p1)&&this.enterPlayMode(!1),this.moveTester.stopAuto(),this.input.setEnabled(!1),this.attractSavedBgmSlot=this.selectedBgmSlot,this.attractDemo.start(),this.lastAttractUiKey="",this.lastAttractAct="v60_opening",this.openingBgmPlayedThisCycle=!1,this.waitingInitialTap=t&&!this.audio.isRunning()&&!this.audioUserMuted,this.el("viewport-wrap").classList.add("playing","attract-mode"),this.el("viewport-wrap").classList.remove("char-select-mode"),this.el("attract-overlay").classList.add("visible"),this.setSidebarOpen(!1),this.loadAttractScene({p1Id:"sarah",p2Id:"kage",stageRingId:"jacky",hideP2:!1,startDemoBout:!1}),this.viewer.setPlayMode(!0),this.updateArcadeDebugButtonLabel(),this.waitingInitialTap?this.bgm.stop():this.startOpeningAttractBgm(),this.updateAudioPillUi())}openCharSelectFromAttract(){if(!(!this.romSet||!this.catalog)){if(this.attractDemo.stop(),this.combat.p1.directRomMotion=void 0,this.combat.p2.directRomMotion=void 0,this.charSelectActive=!0,this.charSelectConfirmed=!1,this.charSelectConfirmFrames=0,this.charSelectTimerFrames=1200,this.charSelectLastDrawnKey="",this.arcadeModeActive=!1,this.charSelectPadCooldown=14,this.isPlayMode=!0,this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("hud-match-end-actions").classList.remove("visible"),this.matchEndWasVisible=!1,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("viewport-wrap").classList.add("playing","char-select-mode"),this.el("char-select-overlay").classList.add("visible"),this.input.setEnabled(!1),this.updateArcadeDebugButtonLabel(),this.playBgmEnabled&&!this.audioUserMuted){const t=this.audio.getContext();if(t&&t.state==="running"){const e=this.bgm.tracks.find(i=>i.slotId===1)??this.bgm.tracks[0];e&&this.bgm.playTrack(e.slotId,t)}}this.selectCharCursor(this.charSelectIdx,!1),this.drawCharSelectRomCanvas(20),requestAnimationFrame(()=>this.syncCharSelectHeadWindowOffset())}}drawCharSelectRomCanvas(t){if(!this.charSelectRenderer)return;const e=`${this.charSelectIdx}|${t}|${this.charSelectConfirmed?1:0}`;if(e===this.charSelectLastDrawnKey)return;this.charSelectLastDrawnKey=e;const i=document.getElementById("cs-fg-canvas"),n=i==null?void 0:i.getContext("2d");if(!i||!n)return;const a=this.charSelectRenderer.renderForeground(this.charSelectIdx,t,this.charSelectConfirmed);n.putImageData(new ImageData(new Uint8ClampedArray(a),la,Ir),0,0)}syncCharSelectHeadWindowOffset(){var d,u,m;if(!this.charSelectActive)return;const t=this.el("viewport"),e=this.el("cs-fg-canvas"),i=t.getBoundingClientRect(),n=e.getBoundingClientRect();if(i.width<10||n.width<10)return;const a=n.left+n.width*((rr.x+rr.w*.5)/la),r=n.top+n.height*((rr.y+rr.h*.5)/Ir),o=i.left+i.width*.5,l=i.top+i.height*.5,c=o-a,h=l-r;this.viewer.setCharSelectView(!0,(d=this.charSelectRenderer)==null?void 0:d.skyRgba,((u=this.charSelectRenderer)==null?void 0:u.skyWidth)??512,((m=this.charSelectRenderer)==null?void 0:m.skyHeight)??224,[c,h])}selectCharCursor(t,e=!0){const i=Bi.length;this.charSelectIdx=(t%i+i)%i;const n=Bi[this.charSelectIdx];if(this.charSelectLastDrawnKey="",e&&this.playCombatSfx({kind:"whoosh",fighterId:n,whooshTier:"light"}),this.romSet&&this.catalog){const a=Ie.find(r=>r.id===n)??Ie[0];this.viewer.displayFighterArena(this.romSet,this.catalog,a,this.getPalette(a.defaultPaletteId),null,this.getPalette(a.defaultPaletteId),null,this.getPalette("vf1-arcade"),!1,"none"),this.viewer.setPlayMode(!0),this.combat.p1.fighterId=a.id,this.combat.p1.x=0,this.combat.p1.y=0,this.combat.p1.z=0,this.combat.p1.facingYaw=0,this.combat.p1.state="idle",this.combat.p1.stateFrame=0,this.syncCharSelectHeadWindowOffset()}}pollCharSelectGamepad(){if(this.charSelectPadCooldown>0){this.charSelectPadCooldown--;return}if(typeof navigator>"u"||!navigator.getGamepads)return;const t=navigator.getGamepads(),e=this.input.getGamepadMap();for(let i=0;i<t.length;i++){const n=t[i];if(!n||!n.connected)continue;const a=bs(n,e);if(a.confirmButton){this.charSelectPadCooldown=20,this.confirmCharSelect();return}if(a.right){this.charSelectPadCooldown=12,this.selectCharCursor(this.charSelectIdx+1);return}if(a.left){this.charSelectPadCooldown=12,this.selectCharCursor(this.charSelectIdx-1);return}}}confirmCharSelect(){if(this.charSelectConfirmed)return;this.charSelectConfirmed=!0,this.charSelectConfirmFrames=0,this.charSelectLastDrawnKey="";const t=Bi[this.charSelectIdx];this.playCombatSfx({kind:"roundGo",fighterId:t}),this.drawCharSelectRomCanvas(Math.ceil(this.charSelectTimerFrames/60))}finishCharSelectIntoArcade(){const t=Bi[this.charSelectIdx];this.charSelectActive=!1,this.charSelectConfirmed=!1,this.viewer.setCharSelectView(!1),this.el("char-select-overlay").classList.remove("visible"),this.el("viewport-wrap").classList.remove("char-select-mode"),this.startArcadeMode(t)}startArcadeMode(t){this.p1FighterId=t,this.el("play-p1-select").value=t,this.el("p1-fighter-select").value=t,this.p1CpuEnabled=!1,this.el("play-p1-mode-select").value="human",this.spectateMode=!1,this.el("chk-spectate-mode").checked=!1,this.arcadeModeActive=!0,this.arcadeStageIdx=0,this.arcadeAdvanceTimer=0,this.updateArcadeDebugButtonLabel(),this.startArcadeStage(0)}startArcadeStage(t){this.arcadeStageIdx=Math.max(0,Math.min(lr.length-1,t));const e=lr[this.arcadeStageIdx],i=e===this.p1FighterId?`${e}-2p`:e;this.p2FighterId=i,this.stageRingId=e;const n=Je.find(r=>r.id===e)??Je[0];this.selectedBgmSlot=n.bgmSlot,this.cpuDifficulty=this.arcadeStageIdx>=6?"hard":"normal",this.el("play-p2-select").value=i,this.el("p2-fighter-select").value=i,this.el("play-ring-select").value=e,this.el("stage-ring-select").value=e,this.el("play-diff-select").value=this.cpuDifficulty;const a=this.el("play-bgm-select");Array.from(a.options).some(r=>Number(r.value)===n.bgmSlot)&&(a.value=String(n.bgmSlot)),this.enterPlayMode(!0),this.startPlayBgmIfReady()}enterDebugMode(){this.attractDemo.stop(),this.charSelectActive=!1,this.charSelectConfirmed=!1,this.arcadeModeActive=!1,this.viewer.setCharSelectView(!1),this.combat.p1.directRomMotion=void 0,this.combat.p2.directRomMotion=void 0,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo","char-select-mode"),this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("char-select-overlay").classList.remove("visible"),this.selectedBgmSlot=this.attractSavedBgmSlot,this.updateArcadeDebugButtonLabel(),this.enterPlayMode(!0)}loadAttractScene(t){if(!this.romSet||!this.catalog)return;const e=Ie.find(o=>o.id===t.p1Id)??Ie[0],i=Ie.find(o=>o.id===t.p2Id)??Ie[7],n=Je.find(o=>o.id===t.stageRingId)??Je[0];this.viewer.displayFighterArena(this.romSet,this.catalog,e,this.getPalette(e.defaultPaletteId),i,this.getPalette(i.defaultPaletteId),n.ringIds,this.getPalette("vf1-arcade"),!1,n.id),this.viewer.setPlayMode(!0);const a=this.el("play-ring-size-select").value||"12",r=a==="8"?1:a==="12"?1.5:a==="16"?2:2.5;this.viewer.setStageRingScale(r),this.combat.setRingBounds(n.ringIds!==null),this.combat.setDifficulty("hard"),t.startDemoBout?(this.bgm.stop(),this.combat.resetMatch(this.shortFighterName(e.id),this.shortFighterName(i.id),e.id,i.id),this.combat.phase="fighting",this.combat.phaseFrame=0,this.combat.bannerTitle="",this.combat.bannerSub="",this.el("viewport-wrap").classList.remove("attract-solo")):this.el("viewport-wrap").classList.add("attract-solo")}renderAttractUi(t){const e=`${t.showTitle?1:0}|${t.showFullTitleLogo?1:0}|${t.profileName}|${t.showDemoBadge?1:0}`;if(e===this.lastAttractUiKey)return;this.lastAttractUiKey=e,this.el("attract-title-box").classList.toggle("visible",t.showTitle&&!t.showFullTitleLogo),this.el("attract-full-logo").classList.toggle("visible",t.showFullTitleLogo),this.el("attract-profile-box").classList.toggle("visible",t.profileName.length>0&&!t.showFullTitleLogo),t.profileName.length>0&&(this.el("attract-prof-name").textContent=t.profileName,this.el("attract-prof-style").textContent=t.profileStyle,this.el("attract-prof-country").textContent=t.profileCountry),this.el("attract-demo-badge").classList.toggle("visible",t.showDemoBadge)}exitPlayMode(){(this.attractDemo.active||this.charSelectActive||this.arcadeModeActive)&&(this.attractDemo.stop(),this.charSelectActive=!1,this.charSelectConfirmed=!1,this.arcadeModeActive=!1,this.viewer.setCharSelectView(!1),this.el("viewport-wrap").classList.remove("attract-mode","attract-solo","char-select-mode"),this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("char-select-overlay").classList.remove("visible"),this.updateArcadeDebugButtonLabel()),this.isPlayMode=!1,this.el("hud-match-end-actions").classList.remove("visible"),this.matchEndWasVisible=!1,this.moveTester.stopAuto(),this.bgm.stop(),this.input.setEnabled(!1),this.el("viewport-wrap").classList.remove("playing"),this.el("app-layout").classList.remove("fullscreen-play"),this.el("hud-bottom").style.display="flex",this.viewer.setPlayMode(!1),this.viewer.triggerResize(),this.updateAudioPillUi()}togglePauseState(){this.isPaused=!this.isPaused,this.isPaused?this.bgm.pause():this.bgm.resume(this.audio.getContext());const t=document.getElementById("btn-hud-pause");t&&(t.textContent=this.isPaused?"▶":"⏸",t.classList.toggle("paused",this.isPaused),t.title=this.isPaused?"再開":"一時停止")}updatePlayBottomHint(){const t=this.el("hud-bottom"),e=this.el("viewport-wrap");if(!this.showMoveAndInputHud||this.connectedGamepadCount>0||this.showTouchPad){t.style.display="none",e.classList.add("no-bottom-hint");return}t.style.display="flex",e.classList.remove("no-bottom-hint"),t.textContent=this.cpuDifficulty==="human"?"1P: WASD + J(P)/K(K)/L(G) · 投げ: J+L / U · 2P: Arrows + N/M/, · 投げ: N+, / .":"Move: A/D/W/S · P: J · K: K · G: L · 投げ: P+G (J+L / U) · ↖+K: サマーソルト · ダウン攻撃: ↑+P / ↓+P"}syncMatchEndFocusUi(){var t,e;(t=document.getElementById("btn-hud-rematch"))==null||t.classList.toggle("gp-focused",this.matchEndFocusIdx===0),(e=document.getElementById("btn-hud-exit-demo"))==null||e.classList.toggle("gp-focused",this.matchEndFocusIdx===1)}updateGamepadStatusUi(){const t=document.getElementById("gp-status-badge");if(t)if(this.connectedGamepadCount>0){const e=this.connectedGamepadCount>=2?`🎮 ${this.connectedGamepadLabel} x${this.connectedGamepadCount}`:`🎮 ${this.connectedGamepadLabel} 接続中`;t.textContent=e,t.classList.add("connected")}else t.textContent="未接続",t.classList.remove("connected")}setGamepadCaptureAction(t){this.gamepadCaptureAction=t,this.input.setUiCaptureMode(t!==null),document.querySelectorAll("[data-gp-listen]").forEach(i=>{const n=t!==null&&i.dataset.gpListen===t;i.className=n?"btn btn-sm active-pose":"btn secondary btn-sm",i.textContent=n?"入力待ち…":"割当"});const e=document.getElementById("gp-capture-hint");e&&(e.textContent=t?"コントローラの割り当てたいボタンを押してください（もう一度「入力待ち…」を押すとキャンセル）。":"各ボタンをプルダウン選択、または「割当」押下後にコントローラのボタンを押して変更できます（自動保存）。")}syncGamepadMapUi(){const t=this.input.getGamepadMap();document.querySelectorAll("[data-gp-select]").forEach(e=>{const i=e.dataset.gpSelect;i in t&&(e.value=String(t[i]))})}renderGamepadMapEditor(){var n;const t=document.getElementById("gp-map-grid");if(!t)return;const e=[{key:"g",label:"G (ガード)"},{key:"p",label:"P (パンチ)"},{key:"k",label:"K (キック)"},{key:"thr",label:"P+G (投げ)"},{key:"pk",label:"P+K"},{key:"kg",label:"K+G"},{key:"start",label:"Start / ポーズ"}],i=this.input.getGamepadMap();t.innerHTML="";for(const a of e){const r=document.createElement("span");r.className="gp-map-lbl",r.textContent=a.label;const o=document.createElement("select");o.className="gp-map-sel",o.dataset.gpSelect=a.key;for(const c of U1){const h=document.createElement("option");h.value=String(c.index),h.textContent=c.label,o.appendChild(h)}o.value=String(i[a.key]),o.addEventListener("change",()=>{const c=Number(o.value);this.input.setGamepadMap({[a.key]:Number.isFinite(c)?c:-1}),this.gamepadCaptureAction===a.key&&this.setGamepadCaptureAction(null)});const l=document.createElement("button");l.type="button",l.className="btn secondary btn-sm gp-listen-btn",l.dataset.gpListen=a.key,l.textContent="割当",l.addEventListener("click",()=>{this.gamepadCaptureAction===a.key?this.setGamepadCaptureAction(null):this.setGamepadCaptureAction(a.key)}),t.append(r,o,l)}(n=document.getElementById("btn-gp-reset"))==null||n.addEventListener("click",()=>{this.setGamepadCaptureAction(null),this.input.resetGamepadMap(),this.syncGamepadMapUi()}),this.updateGamepadStatusUi()}renderMoveTesterList(){const t=this.el("mt-list"),e=this.el("mt-summary"),i=this.moveTester.cases;let n=0,a=0,r=0;for(const l of i){const c=this.moveTester.results.get(l.id);(c==null?void 0:c.auto)==="pass"&&n++,(c==null?void 0:c.auto)==="fail"&&a++,c!=null&&c.manual&&r++}const o=a>0?` · NG:${a}`:"";e.textContent=`自動: ${n}/${i.length} PASS${o} · 手動: ${r}/${i.length} OK`,t.innerHTML="";for(const l of i){const c=this.moveTester.results.get(l.id)??{auto:"idle",manual:!1,detail:""},h=document.createElement("div");h.className=`mt-row${c.auto==="running"?" running":""}`;const d=document.createElement("div");d.className="mt-info";const u=document.createElement("div");u.className="mt-name",u.textContent=l.name;const m=document.createElement("div");m.className="mt-cmd",m.textContent=c.detail?`${l.command} · ${c.detail}`:l.command,d.append(u,m);const v=document.createElement("div");v.className="mt-badges";const p=document.createElement("span");p.className=`mt-pill ${c.auto}`,p.textContent=c.auto==="pass"?"自動✓":c.auto==="fail"?"自動NG":c.auto==="running"?"実行中":"自動-";const g=document.createElement("span");g.className=`mt-pill ${c.manual?"pass":"idle"}`,g.textContent=l.expectNoThrow?"仕様":c.manual?"手動✓":"手動-";const f=document.createElement("button");f.type="button",f.className="btn secondary btn-sm mt-run-btn",f.textContent="▶",f.title=`${l.name} を自動入力テスト`,f.addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runSingle(l.id,this.combat))}),v.append(p,g,f),h.append(d,v),t.appendChild(h)}}renderInputMonitorHud(t,e){const i=this.el("input-monitor-hud");if(!this.showInputMonitor){i.classList.add("hidden");return}i.classList.remove("hidden");const{arrow:n}=G1(t,e),a=t.p||t.pPressed,r=t.k||t.kPressed,o=t.g||t.gPressed,l=this.moveTester.isAutoRunning?"AUTO":this.p1CpuEnabled?"1P CPU":"MANUAL",c=this.moveTester.isAutoRunning?this.moveTester.activeAutoLabel:this.combat.p1.lastMoveLabel||this.combat.p1.state.toUpperCase(),h=`${l}|${n}|${a?1:0}${r?1:0}${o?1:0}|${c}`;if(h===this.lastInputHudKey)return;this.lastInputHudKey=h;const d=this.el("im-mode");d.textContent=l,d.className=`im-badge ${this.moveTester.isAutoRunning||this.p1CpuEnabled?"auto":"manual"}`,this.el("im-arrow").textContent=n,this.el("im-btn-p").classList.toggle("lit",a),this.el("im-btn-k").classList.toggle("lit",r),this.el("im-btn-g").classList.toggle("lit",o),this.el("im-move").textContent=c}startRandomSpectateBout(){const t=m=>{const v=m.replace(/-2p$/,"");return v.startsWith("akira")?"akira":v},e=Ie,i=e[Math.floor(Math.random()*e.length)],n=e.filter(m=>t(m.id)!==t(i.id)),a=n.length>0?n:e,r=a[Math.floor(Math.random()*a.length)],o=Je.filter(m=>m.ringIds!==null),l=o.length>0?o:Je,c=l.filter(m=>m.id!==this.stageRingId),h=c.length>0?c:l,d=h[Math.floor(Math.random()*h.length)];this.p1FighterId=i.id,this.p2FighterId=r.id,this.stageRingId=d.id,this.selectedBgmSlot=d.bgmSlot,this.el("play-p1-select").value=i.id,this.el("play-p2-select").value=r.id,this.el("p1-fighter-select").value=i.id,this.el("p2-fighter-select").value=r.id,this.el("play-ring-select").value=d.id,this.el("stage-ring-select").value=d.id;const u=this.el("play-bgm-select");Array.from(u.options).some(m=>Number(m.value)===d.bgmSlot)&&(u.value=String(d.bgmSlot)),this.p1CpuEnabled=!0,this.el("play-p1-mode-select").value="cpu",this.enterPlayMode(!0),this.startPlayBgmIfReady()}renderArcadeHud(t){const e=this.arcadeModeActive&&t.phase==="match_end"&&t.p1.wins<t.p2.wins,i=this.arcadeModeActive&&t.phase==="match_end"&&t.p1.wins>=t.p2.wins&&this.arcadeStageIdx<lr.length-1,n=t.phase==="match_end"&&!i&&!this.spectateMode&&!this.attractDemo.active&&!this.charSelectActive;n&&!this.matchEndWasVisible&&(this.matchEndFocusIdx=0,this.uiNavCooldownFrames=18,this.syncMatchEndFocusUi()),this.matchEndWasVisible=n,this.el("hud-match-end-actions").classList.toggle("visible",n);const a=Math.max(0,Math.min(100,t.p1.hp/t.p1.maxHp*100)),r=Math.max(0,Math.min(100,t.p1.trailHp/t.p1.maxHp*100)),o=Math.max(0,Math.min(100,t.p2.hp/t.p2.maxHp*100)),l=Math.max(0,Math.min(100,t.p2.trailHp/t.p2.maxHp*100)),c=this.moveTester.isAutoRunning||!!t.timerUnlimited,h=[a.toFixed(1),r.toFixed(1),o.toFixed(1),l.toFixed(1),t.p1.wins,t.p2.wins,c?"INF":`${t.timerSec}:${t.timerCentis}`,t.roundNumber,t.bannerTitle,t.bannerSub,t.calloutP1,t.calloutP2,t.p1.lastMove,t.p2.lastMove,t.phase,t.isReplay?1:0,this.showMoveAndInputHud?1:0,this.arcadeModeActive?1:0,this.arcadeStageIdx,this.spectateMode?1:0].join("|");if(h===this.lastHudKey)return;this.lastHudKey=h,this.el("hud-p1-name").textContent=t.p1.name,this.el("hud-p2-name").textContent=t.p2.name;const d=this.el("hud-p1-fill");d.style.width=`${a}%`,d.classList.toggle("danger",a<25),this.el("hud-p1-trail").style.width=`${r}%`;const u=this.el("hud-p2-fill");u.style.width=`${o}%`,u.classList.toggle("danger",o<25),this.el("hud-p2-trail").style.width=`${l}%`,this.el("hud-p1-pip-0").classList.toggle("won",t.p1.wins>=1),this.el("hud-p1-pip-1").classList.toggle("won",t.p1.wins>=2),this.el("hud-p2-pip-0").classList.toggle("won",t.p2.wins>=1),this.el("hud-p2-pip-1").classList.toggle("won",t.p2.wins>=2);const m=this.el("hud-timer"),v=this.el("hud-timer-sec"),p=this.el("hud-timer-cs-wrap"),g=this.el("hud-timer-cs");c?(v.textContent="∞",p.style.display="none"):(v.textContent=String(t.timerSec).padStart(2,"0"),g.textContent=String(t.timerCentis).padStart(2,"0"),p.style.display=""),m.classList.toggle("low",!c&&t.timerSec<=9),this.el("hud-replay-badge").classList.toggle("visible",t.isReplay),this.el("hud-p1-move").textContent=this.showMoveAndInputHud?t.p1.lastMove:"",this.el("hud-p2-move").textContent=this.showMoveAndInputHud?t.p2.lastMove:"",this.el("hud-p1-callout").textContent=this.showMoveAndInputHud?t.calloutP1:"",this.el("hud-p2-callout").textContent=this.showMoveAndInputHud?t.calloutP2:"";const f=this.el("hud-banner"),y=e?"GAME OVER":t.bannerTitle||(t.phase==="match_end"?`${t.p1.wins>=t.p2.wins?t.p1.name:t.p2.name} WINS`:""),M=y.length>0&&!t.isReplay;if(f.classList.toggle("visible",M),M){const x=y,E=t.bannerSub?[x,t.bannerSub]:[x],T=this.el("hud-banner-canvas");this.romFont&&this.romFont.drawToCanvas(T,E,"yellow",8)?(T.style.display="block",this.el("hud-banner-title").style.display="none",this.el("hud-banner-sub").style.display="none"):(T.style.display="none",this.el("hud-banner-title").style.display="block",this.el("hud-banner-title").textContent=x,this.el("hud-banner-sub").style.display=t.bannerSub?"block":"none",this.el("hud-banner-sub").textContent=t.bannerSub)}}updateAudioPillUi(){const t=document.getElementById("btn-audio-pill"),e=this.audio.isRunning()&&!this.audioUserMuted&&(this.playSfxEnabled||this.playBgmEnabled);t&&(e?(t.textContent="🔊",t.title="音声 ON（タップで OFF）",t.className="audio-pill active"):(t.textContent="🔇",t.title=this.audioUserMuted?"音声 OFF（タップで ON）":"タップで音声・BGM を有効化",t.className="audio-pill locked"));const i=document.getElementById("tap-to-play-overlay");if(i){const n=!!this.romSet&&(this.waitingInitialTap||!this.audio.isRunning()&&!this.audioUserMuted);i.classList.toggle("visible",n)}}playCombatSfx(t){if(!this.playSfxEnabled||!this.romSet||!this.pcmCatalog)return;const e=(c,h=32e3,d=.85,u=0)=>{const m=this.romSet.multiPcmBanks[1],v=this.pcmCatalog.byChip[1];if(!m||!v||v.length===0)return;const p=v.find(g=>g.sampleIndex===c)??v[c%v.length];p&&this.audio.triggerOneShot(m.data,p,h,d,u)},i={akira:[213,214,216,212,215,217,216],"akira-2p":[213,214,216,212,215,217,216],lau:[226,225,222,223,224,223,223],jacky:[221,218,221,220,219,220,220],kage:[247,249,255,253,254,252,251],wolf:[210,207,208,209,211,209,209],dural:[null,null,null,null,null,null,null],sarah:[235,233,232,236,234,236,236],pai:[227,230,227,229,231,229,229],jeffry:[246,242,244,245,243,245,245]},n=24e3,a=16500,r=15750,o=(c,h,d=.78)=>{if(!c||h===void 0)return;const u=c.replace(/-2p$/,""),m=i[u];if(!m)return;const v=m[h];v!=null&&e(v,r,d,0)},l=c=>{const h=t.damage??(t.kind==="hitHeavy"?24:12),d=!!t.isKick,u=t.hitSfxIdx??0;if(c)e(23,n,1,0);else if(u===1)e(48,n,.96,0),e(53,n,.78,0);else if(u===2||u===3)e(50,n,.96,0),e(53,n,.78,0);else if(u===9)e(41,n,.94,0),e(43,n,.78,0);else if(u===10||u===6)e(39,n,.94,0);else if(u===4||u===5||u===8)e(20,n,.96,0);else{const m=h>=40?2:h>=20?1:0,v=d?18+m:21+m;e(v,n,m>=1?.96:.88,0)}t.defenderIsDural&&e(d?15:14,n,.82,0)};switch(t.kind){case"whoosh":{const c=t.whooshTier??"medium";e(c==="light"?1:c==="heavy"?3:2,n,c==="light"?.44:c==="heavy"?.76:.62,0),t.voiceRow!==void 0&&o(t.fighterId,t.voiceRow,.78);break}case"hitLight":l(!1);break;case"hitHeavy":l(!1);break;case"hitCounter":l(!0);break;case"guard":e(8,n,.88,0);break;case"throw":t.voiceRow!==void 0&&o(t.fighterId,t.voiceRow,.88),e(32,n,.55,0);break;case"throwSlam":t.fighterId==="dural"?e(29,n,1,0):(e(29,n,.98,0),e(30,n,.65,0));break;case"matLand":t.isOutside?e(7,n,.65,0):t.fighterId==="dural"?e(29,n,.55,0):e(30,n,.42,0);break;case"ko":t.fromThrow||e(30,n,1,0),e(165,n,.96,0),t.isExcellent&&window.setTimeout(()=>e(181,a,.95,0),750);break;case"ringOut":e(178,a,.98,0);break;case"timeOver":e(168,a,.96,0);break;case"roundStart":{const c=Math.max(1,Math.min(9,t.roundNumber??1));e(205,a,.9,0),window.setTimeout(()=>e(184+c,a,.9,0),420),window.setTimeout(()=>e(183,n,.92,0),820);break}case"roundGo":e(206,n,.98,0);break;case"victory":{const c=(t.fighterId??"akira").replace(/-2p$/,""),h=i[c]??i.akira,d=t.victoryVariant===1?3:t.victoryVariant===2?6:5,u=h[d];u!=null?(e(u,r,.98,0),window.setTimeout(()=>e(176,a,.92,0),1550)):e(176,a,.95,0);break}}}getPalette(t){return us.find(e=>e.id===t)??us[0]}rebuildArena(t){if(!this.romSet||!this.catalog)return;const e=Ie.find(c=>c.id===this.p1FighterId)??Ie[0];let i=this.arenaVersus?Ie.find(c=>c.id===this.p2FighterId)??Ie[1]:null;if(i&&i.id===e.id){const c=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,h=Ie.find(d=>d.id===c);h&&(i=h)}const n=this.getPalette(e.defaultPaletteId),a=i&&i.id===e.id?this.getPalette("akira-2p"):this.getPalette((i==null?void 0:i.defaultPaletteId)??"dural-chrome"),r=Je.find(c=>c.id===this.stageRingId)??Je[0],o=this.getPalette("vf1-arcade"),l=this.viewer.displayFighterArena(this.romSet,this.catalog,e,n,i,a,r.ringIds,o,t,r.id);this.el("arena-kv").innerHTML=`
      <span class="k">1P Fighter</span><span class="v">${e.name} (${l.p1Triangles.toLocaleString()} tris)</span>
      <span class="k">2P Fighter</span><span class="v">${i?`${i.name} (${l.p2Triangles.toLocaleString()} tris)`:"Solo Mode"}</span>
      <span class="k">Stage Ring</span><span class="v">${r.ringIds?`${l.stageTriangles.toLocaleString()} tris (Bank 0 #${r.ringIds.join("+#")})`:"Disabled"}</span>
      <span class="k">Total Scene</span><span class="v">${l.totalTriangles.toLocaleString()} tris (${l.partCount} ROM parts)</span>
      <span class="k">Hierarchy</span><span class="v">Pelvis → Torso → Head/Arms &amp; Legs</span>
    `,this.el("hud-bottom").textContent=i?`1v1 Arena: ${e.name} vs ${i.name} · ${l.totalTriangles.toLocaleString()} tris (Real ROM Meshes + Stage Ring)`:`Solo Fighter: ${e.name} · ${l.totalTriangles.toLocaleString()} tris (${l.partCount} ROM parts)`}rebuildPcmList(){if(!this.pcmCatalog)return;const t=this.pcmCatalog.byChip[this.selectedPcmChip]??[];this.el("pcm-count-label").textContent=`${t.length} samples`;const e=this.el("pcm-list");e.innerHTML="";for(let i=0;i<t.length;i++){const n=t[i],a=(n.sampleCount/this.pcmSampleRate*1e3).toFixed(0),r=document.createElement("button");r.className="obj-item",i===this.selectedSampleIdx&&r.classList.add("selected"),r.innerHTML=`
        <span>#${n.sampleIndex} ${n.isLooped?"⟳":"♪"}</span>
        <span class="dim">0x${n.startAddr.toString(16)} · ${a}ms (${n.is12Bit?"12b":"8b"})</span>
      `,r.addEventListener("click",()=>{this.selectedSampleIdx=i,e.querySelectorAll(".obj-item").forEach((o,l)=>{o.classList.toggle("selected",l===i)}),this.previewSelectedSample(!0)}),e.appendChild(r)}}previewSelectedSample(t){if(!this.romSet||!this.pcmCatalog)return;const e=this.romSet.multiPcmBanks[this.selectedPcmChip],i=this.pcmCatalog.byChip[this.selectedPcmChip];if(!e||!i||i.length===0)return;const n=i[Math.max(0,Math.min(this.selectedSampleIdx,i.length-1))],a=t?this.audio.playSample(e.data,n,this.pcmSampleRate,this.pcmLoop,this.pcmPitch):Ar(e.data,n);this.drawWaveform(a,n);const r=(n.sampleCount/this.pcmSampleRate*1e3).toFixed(1);this.el("pcm-kv").innerHTML=`
      <span class="k">Chip / Slot</span><span class="v">MultiPCM #${n.chipIndex+1} — Sample #${n.sampleIndex}</span>
      <span class="k">ROM Offset</span><span class="v">0x${n.startAddr.toString(16).padStart(6,"0")} (${n.is12Bit?"12-bit":"8-bit signed"})</span>
      <span class="k">Length</span><span class="v">${n.sampleCount.toLocaleString()} samples (${r} ms)</span>
      <span class="k">Loop Point</span><span class="v">${n.loopPoint.toLocaleString()} (${n.isLooped?"Looped":"One-Shot"})</span>
      <span class="k">ADSR Env</span><span class="v">0x${n.envHex}</span>
    `}drawWaveform(t,e){const i=this.el("wave-canvas"),n=i.getContext("2d");if(!n)return;const a=i.width,r=i.height;n.fillStyle="#060a14",n.fillRect(0,0,a,r),n.strokeStyle="rgba(148, 163, 184, 0.25)",n.beginPath(),n.moveTo(0,r/2),n.lineTo(a,r/2),n.stroke();const o=Math.max(1,Math.floor(t.length/a));n.strokeStyle="#38bdf8",n.beginPath();for(let l=0;l<a;l++){const c=Math.floor(l/a*t.length);let h=1,d=-1;for(let v=0;v<o&&c+v<t.length;v++){const p=t[c+v];p<h&&(h=p),p>d&&(d=p)}const u=(.5-d*.45)*r,m=(.5-h*.45)*r;n.moveTo(l+.5,u),n.lineTo(l+.5,Math.max(m,u+1))}if(n.stroke(),e.isLooped&&e.sampleCount>0){const l=e.loopPoint/e.sampleCount*a;n.strokeStyle="#f59e0b",n.beginPath(),n.moveTo(l,0),n.lineTo(l,r),n.stroke()}}populateRomInspector(){if(!this.romSet||!this.catalog||!this.pcmCatalog)return;const t=this.romSet,e=this.catalog;this.el("rom-summary-kv").innerHTML=`
      <span class="k">Archive</span><span class="v">${t.archiveName}</span>
      <span class="k">Browser Cache</span><span class="v">${this.romCachedInBrowser?"IndexedDB 保存済（次回自動起動）":"未保存（Dev/一時読込）"}</span>
      <span class="k">Uncompressed</span><span class="v">${(t.totalUncompressedSize/1024/1024).toFixed(2)} MB (${t.chips.length} chips)</span>
      <span class="k">Decode + Index</span><span class="v">${(t.parseTimeMs+e.indexTimeMs).toFixed(0)} ms</span>
      <span class="k">3D Objects</span><span class="v">${e.objects.length.toLocaleString()} (${Ie.length} full rigs)</span>
      <span class="k">Poly Records</span><span class="v">${e.totalPolyRecords.toLocaleString()} (Q:${e.totalQuads.toLocaleString()} / T:${e.totalTris.toLocaleString()})</span>
      <span class="k">AM2 Motions</span><span class="v">${this.motionCatalog?`${this.motionCatalog.totalDecoded} clips (B1:${this.motionCatalog.bank1.size} B2:${this.motionCatalog.bank2.size})`:"N/A"}</span>
      <span class="k">MultiPCM Audio</span><span class="v">${this.pcmCatalog.totalSamples} samples (8 MB)</span>
      <span class="k">V60 Roster</span><span class="v">${t.detectedRoster.join(", ")||"N/A"}</span>
      <span class="k">68k Sound Vec</span><span class="v">${t.soundCpuVectors?`SSP 0x${t.soundCpuVectors.ssp.toString(16)} / PC 0x${t.soundCpuVectors.pc.toString(16)}`:"N/A"}</span>
    `;const i=Gn(t.tgpSinLut,Math.PI/6),n=Gn(t.tgpSinLut,Math.PI/4),a=Gn(t.tgpSinLut,Math.PI/2),r=Gn(t.tgpSinLut,Math.PI*1.5);this.el("tgp-lut-kv").innerHTML=`
      <span class="k">Quarter-Wave</span><span class="v">${t.tgpSinLut?"16,384 float32 (0..90°)":"Missing"}</span>
      <span class="k">sin(30°)</span><span class="v">${i.toFixed(6)} (err ${Math.abs(i-.5).toExponential(1)})</span>
      <span class="k">sin(45°)</span><span class="v">${n.toFixed(6)} (err ${Math.abs(n-Math.SQRT1_2).toExponential(1)})</span>
      <span class="k">sin(90°)</span><span class="v">${a.toFixed(6)} (err ${Math.abs(a-1).toExponential(1)})</span>
      <span class="k">sin(270°)</span><span class="v">${r.toFixed(6)} (err ${Math.abs(r+1).toExponential(1)})</span>
    `,this.el("chip-total-size").textContent=`${(t.totalUncompressedSize/1024/1024).toFixed(2)} MB`;const o=this.el("chip-list");o.innerHTML="";for(const l of t.chips){const c=document.createElement("div");c.className="chip-row",c.innerHTML=`
        <span>${l.name} <span class="sub-tag">${l.subsystem}</span></span>
        <span style="color:var(--muted)">${(l.size/1024).toFixed(0)} KB</span>
      `,c.title=l.role,o.appendChild(c)}}rebuildObjectList(){if(!this.catalog)return;const t=this.catalog.byBank[this.selectedBank]??[],e=t.filter(a=>a.polyRecords>=this.minPolysFilter);this.el("bank-count").textContent=`${e.length} / ${t.length} objs`;const i=this.el("obj-list");i.innerHTML="";const n=e.slice(0,250);for(const a of n){const r=document.createElement("button");r.className="obj-item",r.dataset.idx=String(a.objectIndex),a.objectIndex===this.selectedObjIdx&&r.classList.add("selected");const o=a.morphGroupId!==null?" ⟳":a.isStageLike?" ◼":"";r.innerHTML=`
        <span>#${a.objectIndex}${o}</span>
        <span class="dim">${a.polyRecords}p · ${a.sizeX.toFixed(2)}×${a.sizeY.toFixed(2)}</span>
      `,r.addEventListener("click",()=>{this.stopMorph(),this.selectObject(a.bankIndex,a.objectIndex,!0)}),i.appendChild(r)}}applyPreset(t){if(this.catalog){if(this.stopMorph(),t.paletteId){const e=us.find(i=>i.id===t.paletteId);e&&(this.selectedPalette=e,this.el("palette-select").value=e.id,this.viewer.applyPalette(e,"p1"))}t.orientation&&(this.el("axis-orient").value=t.orientation,this.viewer.updateOptions({orientation:t.orientation})),this.selectedBank=t.bank,this.el("bank-select").value=String(t.bank),this.minPolysFilter=0,this.el("min-polys-slider").value="0",this.el("filter-val").textContent="0",this.rebuildObjectList(),this.selectObject(t.bank,t.objectIndex,!0),t.playMorph&&this.activeMorphSeq&&(this.morphPlaying=!0,this.updateMorphUi())}}stepObject(t){if(!this.catalog)return;this.stopMorph();const e=this.catalog.byBank[this.selectedBank];if(!e||e.length===0)return;const i=(this.selectedObjIdx+t+e.length)%e.length;this.selectObject(this.selectedBank,i,!0)}selectObject(t,e,i){if(!this.romSet||!this.catalog)return;const n=this.catalog.byBank[t];if(!n||n.length===0)return;const a=Math.max(0,Math.min(e,n.length-1)),r=n[a];this.selectedBank=t,this.selectedObjIdx=a,this.el("obj-index-input").value=String(a),document.querySelectorAll("#obj-list .obj-item").forEach(c=>{c.classList.toggle("selected",Number(c.dataset.idx)===a)});const o=Tr(this.romSet.polyBanks[t],r,this.selectedPalette,{polyColorIndices:this.romSet.polyColorIndices,romPaletteRgb555:this.romSet.romPaletteRgb555,useTrueRomColors:this.selectedPalette.id!=="material-debug"});this.viewer.displayDecodedMesh(o,i),this.el("obj-kv").innerHTML=`
      <span class="k">Bank / ID</span><span class="v">Bank ${t} #${r.objectIndex} (Global #${r.globalId})</span>
      <span class="k">ROM Offset</span><span class="v">dw 0x${r.dwordOffset.toString(16).padStart(6,"0")} (${(r.dwordOffset*4).toLocaleString()} B)</span>
      <span class="k">Records</span><span class="v">${r.polyRecords} (Seeds: ${o.seedRecords})</span>
      <span class="k">Primitives</span><span class="v">${o.drawnQuads} Quads + ${o.drawnTris} Tris = ${o.emittedTriangles} GPU Tris</span>
      <span class="k">ROM Bounds</span><span class="v">${r.sizeX.toFixed(3)} × ${r.sizeY.toFixed(3)} × ${r.sizeZ.toFixed(3)}</span>
      <span class="k">Mat Slots</span><span class="v">[${r.materialSlots.join(", ")}]</span>
      <span class="k">Link Attrs</span><span class="v">${r.rawAttrs.map(c=>"0x"+c.toString(16)).join(", ")}</span>
    `,this.el("hud-bottom").textContent=`Bank ${t} #${r.objectIndex} · @0x${r.dwordOffset.toString(16)} · ${o.drawnQuads}Q + ${o.drawnTris}T (${o.emittedTriangles} tris) · Slots [${r.materialSlots.join(",")}]`;const l=this.el("morph-box");if(r.morphGroupId!==null){const c=this.catalog.morphSequences[r.morphGroupId];this.activeMorphSeq=c;const h=a-c.startObjectIndex;this.morphFrameFloat=h,l.style.display="flex";const d=this.el("morph-slider");d.max=String(c.length-1),d.value=String(h),this.el("morph-frame-label").textContent=`${h+1} / ${c.length}`,this.updateMorphUi()}else this.activeMorphSeq=null,this.morphPlaying=!1,l.style.display="none"}stopMorph(){this.morphPlaying=!1,this.updateMorphUi()}updateMorphUi(){const t=this.el("btn-morph-play");t.textContent=this.morphPlaying?"⏸ Pause Morph":"▶ Play Morph"}getVPadWidgetElement(t){return t==="stick"?this.el("vpad-stick-zone"):t==="editBtn"?this.el("btn-vpad-quick-edit"):this.el(`vpad-btn-${t}`)}loadVPadLayout(t=this.vpadOrientation){const e=cr(t),i=cr(t),n=t==="landscape"?Wh:Kh;try{const a=window.localStorage.getItem(n)??(t==="portrait"?window.localStorage.getItem(rb):null);if(!a)return i;const r=JSON.parse(a),o=(l,c,h,d)=>typeof l=="number"&&Number.isFinite(l)?Math.max(c,Math.min(h,l)):d;for(const l of or){const c=r[l],h=e[l];c&&(i[l]={x:o(c.x,To,Ao,h.x),y:o(c.y,Ro,Co,h.y),scale:o(c.scale,Io,Lo,h.scale)})}}catch{}return i}saveVPadLayout(){const t=this.vpadOrientation==="landscape"?Wh:Kh;try{window.localStorage.setItem(t,JSON.stringify(this.vpadLayout))}catch{}}applyVPadLayout(){for(const a of or){const r=this.vpadLayout[a],o=this.getVPadWidgetElement(a);o.style.left=`${r.x.toFixed(1)}%`,o.style.bottom=`${r.y.toFixed(1)}%`,o.style.transform=`translate3d(-50%, 50%, 0) scale(${r.scale.toFixed(2)})`,o.classList.toggle("selected",a===this.vpadEditTarget)}this.input.invalidatePadRects();const t=this.vpadLayout[this.vpadEditTarget],e=`${t.x.toFixed(0)}%`,i=`${t.y.toFixed(0)}%`,n=`${Math.round(t.scale*100)}%`;this.el("vpad-opt-x-val").textContent=e,this.el("vpad-opt-y-val").textContent=i,this.el("vpad-opt-scale-val").textContent=n,this.el("vpad-et-x-val").textContent=e,this.el("vpad-et-y-val").textContent=i,this.el("vpad-et-scale-val").textContent=n,document.querySelectorAll("[data-vpad-select]").forEach(a=>{const r=a.dataset.vpadSelect===this.vpadEditTarget;a.className=r?"btn btn-sm active-pose":"btn btn-sm secondary"})}setVPadEditMode(t){this.vpadEditMode=t,t&&!this.showTouchPad&&(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.input.setEditMode(t),this.el("virtual-pad").classList.toggle("edit-mode",t);const e=this.el("btn-vpad-edit");e.textContent=t?"✓ 配置完了":"⚙ スワイプ配置",e.className=t?"btn btn-sm active-pose":"btn secondary btn-sm";const i=this.el("btn-vpad-quick-edit");i.classList.toggle("active",t),i.textContent=t?"✓ 完了":"⚙ 配置",this.applyVPadLayout()}selectVPadEditTarget(t){this.vpadEditTarget=t,this.applyVPadLayout()}stepVPadProp(t,e){const i=this.vpadLayout[this.vpadEditTarget];t==="x"?i.x=Math.max(To,Math.min(Ao,Math.round((i.x+e)*10)/10)):t==="y"?i.y=Math.max(Ro,Math.min(Co,Math.round((i.y+e)*10)/10)):t==="scale"&&(i.scale=Math.max(Io,Math.min(Lo,Math.round((i.scale+e)*100)/100))),this.applyVPadLayout(),this.saveVPadLayout()}bindVPadLayoutEditor(){let t=!1;this.el("btn-vpad-edit").addEventListener("click",()=>this.setVPadEditMode(!this.vpadEditMode)),this.el("btn-vpad-quick-edit").addEventListener("click",()=>{if(t){t=!1;return}this.setVPadEditMode(!this.vpadEditMode)}),this.el("btn-et-done").addEventListener("click",()=>this.setVPadEditMode(!1));let e=!1,i=0;const n=this.el("btn-vpad-reset"),a=this.el("btn-et-reset"),r=()=>{e=!1,i&&(window.clearTimeout(i),i=0),n.textContent="↺ 初期配置に戻す",a.textContent="↺ 初期化"},o=d=>{if(d.preventDefault(),d.stopPropagation(),!e){e=!0,n.textContent="⚠ もう一度押すと初期化",a.textContent="⚠ 再押しで初期化",i&&window.clearTimeout(i),i=window.setTimeout(r,3e3);return}r(),this.vpadLayout=cr(this.vpadOrientation),this.applyVPadLayout(),this.saveVPadLayout()};n.addEventListener("click",o),a.addEventListener("click",o),document.querySelectorAll("[data-vpad-select]").forEach(d=>{d.addEventListener("click",u=>{u.preventDefault(),u.stopPropagation(),r();const m=d.dataset.vpadSelect;or.includes(m)&&this.selectVPadEditTarget(m)})}),document.querySelectorAll("[data-vpad-step]").forEach(d=>{d.addEventListener("click",u=>{u.preventDefault(),u.stopPropagation(),r();const[m,v]=(d.dataset.vpadStep??"").split(":"),p=Number(v);Number.isFinite(p)&&(m==="x"||m==="y"||m==="scale")&&(this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible")),this.stepVPadProp(m,p))})});const l=this.el("virtual-pad");let c=null;for(const d of or){const u=this.getVPadWidgetElement(d);u.addEventListener("pointerdown",m=>{var P;if(!this.vpadEditMode)return;d!=="editBtn"&&m.preventDefault(),m.stopPropagation(),this.selectVPadEditTarget(d);try{u.setPointerCapture(m.pointerId)}catch{}const v=d!=="editBtn"&&!!((P=m.target)!=null&&P.closest("[data-vpad-resize]")),p=u.getBoundingClientRect(),g=p.left+p.width*.5,f=p.top+p.height*.5,y=this.vpadLayout[d],M=m.clientX-g,x=m.clientY-f,E=Math.max(20,Math.hypot(M,x)),T=Math.hypot(M,x);c={kind:v?"resize":"move",target:d,pointerId:m.pointerId,startClientX:m.clientX,startClientY:m.clientY,startValX:y.x,startValY:y.y,startScale:y.scale,centerClientX:g,centerClientY:f,startRadius:E,dirX:T>1?M/T:Math.SQRT1_2,dirY:T>1?x/T:Math.SQRT1_2,moved:!1}},{passive:!1})}window.addEventListener("pointermove",d=>{if(!c||c.pointerId!==d.pointerId)return;const u=Math.hypot(d.clientX-c.startClientX,d.clientY-c.startClientY);if(c.target==="editBtn"&&!c.moved&&u<6)return;u>=6&&(c.moved=!0,c.target==="editBtn"&&(t=!0));const m=l.getBoundingClientRect(),v=Math.max(1,m.width),p=Math.max(1,m.height),g=this.vpadLayout[c.target];if(c.kind==="move"){const f=(d.clientX-c.startClientX)/v*100,y=-(d.clientY-c.startClientY)/p*100;g.x=Math.max(To,Math.min(Ao,Math.round((c.startValX+f)*2)/2)),g.y=Math.max(Ro,Math.min(Co,Math.round((c.startValY+y)*2)/2))}else{const y=((d.clientX-c.centerClientX)*c.dirX+(d.clientY-c.centerClientY)*c.dirY)/c.startRadius,M=c.startScale*y;g.scale=Math.max(Io,Math.min(Lo,Math.round(M*100)/100))}this.applyVPadLayout()},{passive:!0});const h=d=>{if(!c||c.pointerId!==d.pointerId)return;const u=c.target==="editBtn"&&c.moved;c=null,this.saveVPadLayout(),u&&window.setTimeout(()=>{t=!1},120)};window.addEventListener("pointerup",h),window.addEventListener("pointercancel",h)}}new hb;"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
