var Cd=Object.defineProperty;var Id=(s,t,e)=>t in s?Cd(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var E=(s,t,e)=>Id(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();var _i=Uint8Array,vs=Uint16Array,Ld=Int32Array,Nh=new _i([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Gh=new _i([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Dd=new _i([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),zh=function(s,t){for(var e=new vs(31),i=0;i<31;++i)e[i]=t+=1<<s[i-1];for(var n=new Ld(e[30]),i=1;i<30;++i)for(var a=e[i];a<e[i+1];++a)n[a]=a-e[i]<<5|i;return{b:e,r:n}},Hh=zh(Nh,2),Vh=Hh.b,Fd=Hh.r;Vh[28]=258,Fd[258]=28;var Bd=zh(Gh,0),Od=Bd.b,yo=new vs(32768);for(var be=0;be<32768;++be){var un=(be&43690)>>1|(be&21845)<<1;un=(un&52428)>>2|(un&13107)<<2,un=(un&61680)>>4|(un&3855)<<4,yo[be]=((un&65280)>>8|(un&255)<<8)>>1}var $s=(function(s,t,e){for(var i=s.length,n=0,a=new vs(t);n<i;++n)s[n]&&++a[s[n]-1];var r=new vs(t);for(n=1;n<t;++n)r[n]=r[n-1]+a[n-1]<<1;var o;if(e){o=new vs(1<<t);var c=15-t;for(n=0;n<i;++n)if(s[n])for(var h=n<<4|s[n],u=t-s[n],d=r[s[n]-1]++<<u,l=d|(1<<u)-1;d<=l;++d)o[yo[d]>>c]=h}else for(o=new vs(i),n=0;n<i;++n)s[n]&&(o[n]=yo[r[s[n]-1]++]>>15-s[n]);return o}),ia=new _i(288);for(var be=0;be<144;++be)ia[be]=8;for(var be=144;be<256;++be)ia[be]=9;for(var be=256;be<280;++be)ia[be]=7;for(var be=280;be<288;++be)ia[be]=8;var Kh=new _i(32);for(var be=0;be<32;++be)Kh[be]=5;var Ud=$s(ia,9,1),Nd=$s(Kh,5,1),Sr=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Di=function(s,t,e){var i=t/8|0;return(s[i]|s[i+1]<<8)>>(t&7)&e},Er=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},Gd=function(s){return(s+7)/8|0},gl=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new _i(s.subarray(t,e))},zd=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],bi=function(s,t,e){var i=new Error(t||zd[s]);if(i.code=s,Error.captureStackTrace&&Error.captureStackTrace(i,bi),!e)throw i;return i},Hd=function(s,t,e,i){var n=s.length,a=i?i.length:0,r=n*8,o=!e,c=t.i,h=o||c!=2,u=t.f||0,d=t.p||0,l=t.b||0,p=t.l,m=t.d,v=t.m,g=t.n;if(!n||u&&!p)return o?new _i(0):e.subarray(0,t.b||0);o&&(e=new _i(n*3));var f=function(Ut){var Mt=e.length;if(Ut>Mt){var Gt=new _i(Math.max(Mt*2,Ut));Gt.set(e),e=Gt}};do{if(!p){u=Di(s,d,1);var M=Di(s,d+1,3);if(d+=3,M)if(M==1)p=Ud,m=Nd,v=9,g=5;else if(M==2){var S=Di(s,d,31)+257,k=Di(s,d+10,15)+4,P=S+Di(s,d+5,31)+1;d+=14;for(var b=new _i(P),_=new _i(19),R=0;R<k;++R)_[Dd[R]]=Di(s,d+R*3,7);d+=k*3;for(var D=Sr(_),L=(1<<D)-1,H=$s(_,D,1),R=0;R<P;){var Y=H[Di(s,d,L)];d+=Y&15;var y=Y>>4;if(y<16)b[R++]=y;else{var O=0,K=0;for(y==16?(K=3+Di(s,d,3),d+=2,O=b[R-1]):y==17?(K=3+Di(s,d,7),d+=3):y==18&&(K=11+Di(s,d,127),d+=7);K--;)b[R++]=O}}var V=b.subarray(0,S),at=b.subarray(S);v=Sr(V),g=Sr(at),p=$s(V,v,1),m=$s(at,g,1)}else bi(1);else{var y=Gd(d)+4,x=s[y-4]|s[y-3]<<8,A=y+x;if(A>n){bi(0);break}h&&f(l+x),e.set(s.subarray(y,Math.min(A,y+e.length-l)),l),t.b=l+=x,t.p=d=A*8,t.f=u;continue}if(d>r){bi(0);break}}h&&f(l+131072);for(var et=(1<<v)-1,nt=(1<<g)-1,bt=d;;bt=d){var O=p[Er(s,d)&et],It=O>>4;if(d+=O&15,d>r){bi(0);break}if(O||bi(2),It<256)e[l++]=It;else if(It==256){bt=d,p=null;break}else{var W=It-254;if(It>264){var R=It-257,N=Nh[R];W=Di(s,d,(1<<N)-1)+Vh[R],d+=N}var Q=m[Er(s,d)&nt],J=Q>>4;Q||bi(3),d+=Q&15;var at=Od[J];if(J>3){var N=Gh[J];at+=Er(s,d)&(1<<N)-1,d+=N}if(d>r){bi(0);break}h&&f(l+131072);var ht=l+W;if(l<at){var wt=a-at,St=Math.min(at,ht);for(wt+l<0&&bi(3);l<St;++l)e[l]=i[wt+l]}for(;l<ht;++l)e[l]=e[l-at]}}t.l=p,t.p=bt,t.b=l,t.f=u,p&&(u=1,t.m=v,t.d=m,t.n=g)}while(!u&&(h||l<e.length));return l!=e.length&&o?gl(e,0,l):e.subarray(0,l)},Vd=new _i(0),Wi=function(s,t){return s[t]|s[t+1]<<8},Ri=function(s,t){return(s[t]|s[t+1]<<8|s[t+2]<<16|s[t+3]<<24)>>>0},Zs=function(s,t){return Ri(s,t)+Ri(s,t+4)*4294967296};function Kd(s,t){return Hd(s,{i:2},t&&t.out,t&&t.dictionary)}var Mo=typeof TextDecoder<"u"&&new TextDecoder,Wd=0;try{Mo.decode(Vd,{stream:!0}),Wd=1}catch{}var Yd=function(s){for(var t="",e=0;;){var i=s[e++],n=(i>127)+(i>223)+(i>239);if(e+n>s.length)return{s:t,r:gl(s,e-1)};n?n==3?(i=((i&15)<<18|(s[e++]&63)<<12|(s[e++]&63)<<6|s[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):n&1?t+=String.fromCharCode((i&31)<<6|s[e++]&63):t+=String.fromCharCode((i&15)<<12|(s[e++]&63)<<6|s[e++]&63):t+=String.fromCharCode(i)}};function Ol(s,t){if(t){for(var e="",i=0;i<s.length;i+=16384)e+=String.fromCharCode.apply(null,s.subarray(i,i+16384));return e}else{if(Mo)return Mo.decode(s);var n=Yd(s),a=n.s,e=n.r;return e.length&&bi(8),a}}var Xd=function(s,t){return t+30+Wi(s,t+26)+Wi(s,t+28)},jd=function(s,t,e){return t?Ol(s):e?e(s):Ol(s,!0)},qd=function(s){return new Date((s>>25)+1980,(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(s&31)<<1)},$d=function(s,t,e){var i=Wi(s,t+28),n=Wi(s,t+30),a=jd(s.subarray(t+46,t+46+i),Wi(s,t+8)&2048,e),r=t+46+i,o=Zd(s,r,n,Ri(s,t+20),Ri(s,t+24),Ri(s,t+42)),c=o[0],h=o[1],u=o[2];return[Wi(s,t+10),qd(Ri(s,t+12)),c,h,a,r+n+Wi(s,t+32),Ri(s,t+38),u]},Zd=function(s,t,e,i,n,a){var r=i==4294967295,o=n==4294967295,c=a==4294967295,h=t+e,u=r+o+c;if(u){for(;t+4<h;t+=4+Wi(s,t+2))if(Wi(s,t)==1)return[r?Zs(s,t+4+8*o):i,o?Zs(s,t+4):n,c?Zs(s,t+4+8*(o+r)):a,1]}return[i,n,a,0]};function Qd(s,t){for(var e=Object.create(null),i=s.length,n=i-22;Ri(s,n)!=101010256;--n)(n<0||i-n>65558)&&bi(13);var a=Wi(s,n+8),r=Ri(s,n+16);if(Ri(s,n-20)==117853008){var o=Zs(s,n-12);Ri(s,o)==101075792&&(a=Ri(s,o+32),r=Zs(s,o+48))}if(!a)return e;for(var c=t,h=0;h<a;++h){var u=$d(s,r,c),d=u[0];u[1];var l=u[2],p=u[3],m=u[4],v=u[5];u[6];var g=u[7],f=Xd(s,g);r=v,(r>i||f+l>i||d==8&&p>l*1032)&&bi(13),d?d==8?e[m]=Kd(s.subarray(f,f+l),{out:new _i(p)}):bi(14,"unknown compression type "+d):e[m]=gl(s,f,f+l)}return e}const Ul=[{lo:"mpr-16096.26",hi:"mpr-16097.27",label:"Bank 0 — Stages, Rings & Large Models"},{lo:"mpr-16098.28",hi:"mpr-16099.29",label:"Bank 1 — Fighter Parts & Joint Morphs A"},{lo:"mpr-16100.30",hi:"mpr-16101.31",label:"Bank 2 — Fighter Parts & Joint Morphs B"},{lo:"mpr-16102.32",hi:"mpr-16103.33",label:"Bank 3 — Fighter Parts, Logos & Props"}];function Jd(s){const t=s.toLowerCase();return t==="epr-16080.4"||t==="epr-16081.5"?{subsystem:"maincpu",role:"NEC V60 Main CPU Program ROM"}:t==="epr-16082.14"||t==="epr-16083.15"?{subsystem:"romboard",role:"ROM Board Motion / Data Tables"}:/^mpr-160(8[4-9]|9[01])\./.test(t)?{subsystem:"romboard",role:"ROM Board 2D Tiles / Fonts / Data"}:/^mpr-16(09[6-9]|10[0-3])\./.test(t)?{subsystem:"poly",role:"Model 1 3D Polygon Geometry ROM (16-bit half)"}:/^opr1474[2-8]\.bin$/.test(t)?{subsystem:"tgp_lut",role:"Fujitsu MB86233 TGP Math / Trig / Shading LUT"}:t==="epr-16120.7"||t==="epr-16121.8"?{subsystem:"soundcpu",role:"Motorola 68000 Sound CPU Program ROM"}:/^mpr-1612[2-5]\./.test(t)?{subsystem:"multipcm",role:"Sega MultiPCM (YMW-258-F) Audio Samples"}:t==="epr-15112.17"?{subsystem:"comm",role:"Z80 Communication / I/O Board ROM"}:{subsystem:"unknown",role:"Auxiliary ROM Chip"}}function Nl(s,t){const e=Math.min(s.length,t.length)&-2,i=new ArrayBuffer(e*2),n=new Uint8Array(i);let a=0;for(let r=0;r<e;r+=2)n[a]=s[r],n[a+1]=s[r+1],n[a+2]=t[r],n[a+3]=t[r+1],a+=4;return i}function Ls(s,t){const e=Math.min(s.length,t.length),i=new Uint8Array(e*2);let n=0;for(let a=0;a<e;a++)i[n]=s[a],i[n+1]=t[a],n+=2;return i}function tu(s){const t=new TextDecoder("latin1").decode(s);return["AKIRA","PAI","LAU","WOLF","JEFFRY","KAGE","SARAH","JACKY","DURAL"].filter(i=>t.includes(i))}function eu(s,t){const e=performance.now(),i=new Uint8Array(s),n=Qd(i),a=new Map,r=[];let o=0;const c=Object.keys(n).sort();for(const W of c){const N=n[W];if(!N||N.length===0)continue;const Q=W.split("/").pop()??W,J=Q.toLowerCase();a.set(J,N),o+=N.length;const{subsystem:ht,role:wt}=Jd(Q);r.push({name:Q,size:N.length,subsystem:ht,role:wt})}const h=[];for(let W=0;W<Ul.length;W++){const N=Ul[W],Q=a.get(N.lo),J=a.get(N.hi);if(!Q||!J)throw new Error(`Missing polygon ROM pair: ${N.lo} + ${N.hi}`);const ht=Nl(Q,J);h.push({bankIndex:W,label:N.label,loChip:N.lo,hiChip:N.hi,buffer:ht,u32:new Uint32Array(ht),f32:new Float32Array(ht)})}let u=null;const d=a.get("opr14742.bin"),l=a.get("opr14743.bin");d&&l&&(u=new Float32Array(Nl(d,l)));let p=null,m=[];const v=a.get("epr-16080.4"),g=a.get("epr-16081.5");v&&g&&(p=new Uint8Array(v.length+g.length),p.set(v,0),p.set(g,v.length),m=tu(p));let f=null,M=null;const y=a.get("epr-16120.7"),x=a.get("epr-16121.8");if(y&&y.length>=8){const W=y.length+(x?x.length:0),N=new Uint8Array(W),Q=(ht,wt)=>{for(let St=0;St+1<ht.length;St+=2)N[wt+St]=ht[St+1],N[wt+St+1]=ht[St]};Q(y,0),x&&Q(x,y.length),M=N;const J=new DataView(N.buffer);f={ssp:J.getUint32(0,!1),pc:J.getUint32(4,!1)}}const A=[],S=[{idx:0,r0:"mpr-16122.32",r1:"mpr-16123.33",label:"MultiPCM #1 — SFX / BGM Samples"},{idx:1,r0:"mpr-16124.4",r1:"mpr-16125.5",label:"MultiPCM #2 — Voices / Combat SFX"}];for(const W of S){const N=a.get(W.r0),Q=a.get(W.r1);if(N&&Q){const J=new Uint8Array(N.length+Q.length);J.set(N,0),J.set(Q,N.length),A.push({chipIndex:W.idx,label:W.label,rom0:W.r0,rom1:W.r1,data:J})}}let k=null,P=null;const b=a.get("mpr-16090.12"),_=a.get("mpr-16091.13");if(b&&_){const W=Ls(b,_);P=W,k=new Uint16Array(W.buffer)}let R=null;const D=a.get("mpr-16084.6"),L=a.get("mpr-16085.7");D&&L&&(R=Ls(D,L));let H=null;const Y=a.get("mpr-16086.8"),O=a.get("mpr-16087.9");Y&&O&&(H=Ls(Y,O));let K=null;const V=a.get("mpr-16088.10"),at=a.get("mpr-16089.11");V&&at&&(K=Ls(V,at));let et=null,nt=null;const bt=a.get("epr-16082.14"),It=a.get("epr-16083.15");if(bt&&It){const W=Ls(bt,It);et=W;const N=890428;if(W.byteLength>=N+2048){const Q=new DataView(W.buffer,N,2048);nt=new Uint16Array(1024);for(let J=0;J<1024;J++)nt[J]=Q.getUint16(J*2,!0)}}return{archiveName:t,archiveSize:s.byteLength,totalUncompressedSize:o,chips:r,polyBanks:h,multiPcmBanks:A,polyColorIndices:k,romPaletteRgb555:nt,motionBank1:K,motionBank2:et,stageBgRom:H,uiTilesRom:R,tilemapRom:P,tgpSinLut:u,mainCpuRom:p,detectedRoster:m,soundCpuVectors:f,soundCpuRom:M,parseTimeMs:performance.now()-e}}function Nn(s,t){if(!s||s.length<16384)return Math.sin(t);const e=Math.floor(t/(Math.PI*2)*65536)&65535,i=e>>14,n=e&16383;return i===0?s[n]:i===1?n===0?1:s[16384-n]:i===2?-s[n]:n===0?-1:-s[16384-n]}function Gl(s,t){return Nn(s,t+Math.PI*.5)}const iu="vf1-model1-rom-cache",nu=1,kn="rom",vl="active";function bl(){return typeof indexedDB>"u"?Promise.resolve(null):new Promise(s=>{try{const t=indexedDB.open(iu,nu);t.onupgradeneeded=()=>{const e=t.result;e.objectStoreNames.contains(kn)||e.createObjectStore(kn)},t.onsuccess=()=>s(t.result),t.onerror=()=>s(null)}catch{s(null)}})}async function su(){const s=await bl();return s?new Promise(t=>{try{const e=s.transaction(kn,"readonly"),i=e.objectStore(kn).get(vl);i.onsuccess=()=>{const n=i.result;n&&typeof n.name=="string"&&n.buffer instanceof ArrayBuffer&&n.buffer.byteLength>0?t({name:n.name,buffer:n.buffer,savedAt:typeof n.savedAt=="number"?n.savedAt:Date.now()}):t(null)},i.onerror=()=>t(null),e.oncomplete=()=>s.close(),e.onerror=()=>s.close()}catch{s.close(),t(null)}}):null}async function au(s,t){const e=await bl();return e?new Promise(i=>{try{const n=e.transaction(kn,"readwrite"),a={name:s,buffer:t,savedAt:Date.now()};n.objectStore(kn).put(a,vl),n.oncomplete=()=>{e.close(),i(!0)},n.onerror=()=>{e.close(),i(!1)},n.onabort=()=>{e.close(),i(!1)}}catch{e.close(),i(!1)}}):!1}async function zl(){const s=await bl();if(s)return new Promise(t=>{try{const e=s.transaction(kn,"readwrite");e.objectStore(kn).delete(vl),e.oncomplete=()=>{s.close(),t()},e.onerror=()=>{s.close(),t()}}catch{s.close(),t()}})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xl="172",_s={ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ru=0,Hl=1,ou=2,Wh=1,lu=2,nn=3,Ci=0,$e=1,yi=2,Mn=0,ys=1,Vl=2,Kl=3,Wl=4,cu=5,On=100,hu=101,du=102,uu=103,pu=104,fu=200,mu=201,gu=202,vu=203,wo=204,ko=205,bu=206,xu=207,_u=208,yu=209,Mu=210,wu=211,ku=212,Su=213,Eu=214,So=0,Eo=1,To=2,ks=3,Ao=4,Po=5,Ro=6,Co=7,Yh=0,Tu=1,Au=2,wn=0,Pu=1,Ru=2,Cu=3,Iu=4,Lu=5,Du=6,Fu=7,Xh=300,Ss=301,Es=302,Io=303,Lo=304,xr=306,Js=1e3,an=1001,Do=1002,pi=1003,Bu=1004,la=1005,Mi=1006,Tr=1007,Gn=1008,hn=1009,jh=1010,qh=1011,ta=1012,_l=1013,Hn=1014,rn=1015,na=1016,yl=1017,Ml=1018,Ts=1020,$h=35902,Zh=1021,Qh=1022,wi=1023,Jh=1024,td=1025,Ms=1026,As=1027,ed=1028,wl=1029,id=1030,kl=1031,Sl=1033,Qa=33776,Ja=33777,tr=33778,er=33779,Fo=35840,Bo=35841,Oo=35842,Uo=35843,No=36196,Go=37492,zo=37496,Ho=37808,Vo=37809,Ko=37810,Wo=37811,Yo=37812,Xo=37813,jo=37814,qo=37815,$o=37816,Zo=37817,Qo=37818,Jo=37819,tl=37820,el=37821,ir=36492,il=36494,nl=36495,nd=36283,sl=36284,al=36285,rl=36286,Ou=3200,Uu=3201,Nu=0,Gu=1,yn="",xi="srgb",Ps="srgb-linear",or="linear",pe="srgb",Wn=7680,Yl=519,zu=512,Hu=513,Vu=514,sd=515,Ku=516,Wu=517,Yu=518,Xu=519,Xl=35044,jl="300 es",on=2e3,lr=2001;class Kn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nr=Math.PI/180,ol=180/Math.PI;function sa(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[s&255]+We[s>>8&255]+We[s>>16&255]+We[s>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function ju(s,t){return(s%t+t)%t}function Ar(s,t,e){return(1-e)*s+e*t}function Ds(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function hi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const qu={DEG2RAD:nr};class jt{constructor(t=0,e=0){jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,i,n,a,r,o,c,h){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,h)}set(t,e,i,n,a,r,o,c,h){const u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=a,u[5]=c,u[6]=i,u[7]=r,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],c=i[6],h=i[1],u=i[4],d=i[7],l=i[2],p=i[5],m=i[8],v=n[0],g=n[3],f=n[6],M=n[1],y=n[4],x=n[7],A=n[2],S=n[5],k=n[8];return a[0]=r*v+o*M+c*A,a[3]=r*g+o*y+c*S,a[6]=r*f+o*x+c*k,a[1]=h*v+u*M+d*A,a[4]=h*g+u*y+d*S,a[7]=h*f+u*x+d*k,a[2]=l*v+p*M+m*A,a[5]=l*g+p*y+m*S,a[8]=l*f+p*x+m*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],h=t[7],u=t[8];return e*r*u-e*o*h-i*a*u+i*o*c+n*a*h-n*r*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],h=t[7],u=t[8],d=u*r-o*h,l=o*c-u*a,p=h*a-r*c,m=e*d+i*l+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(n*h-u*i)*v,t[2]=(o*i-n*r)*v,t[3]=l*v,t[4]=(u*e-n*c)*v,t[5]=(n*a-o*e)*v,t[6]=p*v,t[7]=(i*c-h*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const c=Math.cos(a),h=Math.sin(a);return this.set(i*c,i*h,-i*(c*r+h*o)+r+t,-n*h,n*c,-n*(-h*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Pr.makeScale(t,e)),this}rotate(t){return this.premultiply(Pr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pr=new Xt;function ad(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $u(){const s=cr("canvas");return s.style.display="block",s}const ql={};function gs(s){s in ql||(ql[s]=!0,console.warn(s))}function Zu(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Qu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ju(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $l=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zl=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){const s={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===pe&&(n.r=cn(n.r),n.g=cn(n.g),n.b=cn(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pe&&(n.r=ws(n.r),n.g=ws(n.g),n.b=ws(n.b))),n},fromWorkingColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},toWorkingColorSpace:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===yn?or:this.spaces[n].transfer},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ps]:{primaries:t,whitePoint:i,transfer:or,toXYZ:$l,fromXYZ:Zl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:$l,fromXYZ:Zl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),s}const de=tp();function cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Yn;class ep{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yn===void 0&&(Yn=cr("canvas")),Yn.width=t.width,Yn.height=t.height;const i=Yn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Yn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=cr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=cn(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cn(e[i]/255)*255):e[i]=cn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ip=0;class rd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=sa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(Rr(n[r].image)):a.push(Rr(n[r]))}else a=Rr(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function Rr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ep.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let np=0;class ri extends Kn{constructor(t=ri.DEFAULT_IMAGE,e=ri.DEFAULT_MAPPING,i=an,n=an,a=Mi,r=Gn,o=wi,c=hn,h=ri.DEFAULT_ANISOTROPY,u=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=sa(),this.name="",this.source=new rd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Js:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Js:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=Xh;ri.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,i=0,n=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const c=t.elements,h=c[0],u=c[4],d=c[8],l=c[1],p=c[5],m=c[9],v=c[2],g=c[6],f=c[10];if(Math.abs(u-l)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+l)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(h+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(h+1)/2,x=(p+1)/2,A=(f+1)/2,S=(u+l)/4,k=(d+v)/4,P=(m+g)/4;return y>x&&y>A?y<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(y),n=S/i,a=k/i):x>A?x<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(x),i=S/n,a=P/n):A<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(A),i=k/a,n=P/a),this.set(i,n,a,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(l-u)*(l-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-v)/M,this.z=(l-u)/M,this.w=Math.acos((h+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sp extends Kn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new ri(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new rd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends sp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class od extends ri{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=pi,this.minFilter=pi,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ap extends ri{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=pi,this.minFilter=pi,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pe{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let c=i[n+0],h=i[n+1],u=i[n+2],d=i[n+3];const l=a[r+0],p=a[r+1],m=a[r+2],v=a[r+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=l,t[e+1]=p,t[e+2]=m,t[e+3]=v;return}if(d!==v||c!==l||h!==p||u!==m){let g=1-o;const f=c*l+h*p+u*m+d*v,M=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const A=Math.sqrt(y),S=Math.atan2(A,f*M);g=Math.sin(g*S)/A,o=Math.sin(o*S)/A}const x=o*M;if(c=c*g+l*x,h=h*g+p*x,u=u*g+m*x,d=d*g+v*x,g===1-o){const A=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=A,h*=A,u*=A,d*=A}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],c=i[n+1],h=i[n+2],u=i[n+3],d=a[r],l=a[r+1],p=a[r+2],m=a[r+3];return t[e]=o*m+u*d+c*p-h*l,t[e+1]=c*m+u*l+h*d-o*p,t[e+2]=h*m+u*p+o*l-c*d,t[e+3]=u*m-o*d-c*l-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,h=o(i/2),u=o(n/2),d=o(a/2),l=c(i/2),p=c(n/2),m=c(a/2);switch(r){case"XYZ":this._x=l*u*d+h*p*m,this._y=h*p*d-l*u*m,this._z=h*u*m+l*p*d,this._w=h*u*d-l*p*m;break;case"YXZ":this._x=l*u*d+h*p*m,this._y=h*p*d-l*u*m,this._z=h*u*m-l*p*d,this._w=h*u*d+l*p*m;break;case"ZXY":this._x=l*u*d-h*p*m,this._y=h*p*d+l*u*m,this._z=h*u*m+l*p*d,this._w=h*u*d-l*p*m;break;case"ZYX":this._x=l*u*d-h*p*m,this._y=h*p*d+l*u*m,this._z=h*u*m-l*p*d,this._w=h*u*d+l*p*m;break;case"YZX":this._x=l*u*d+h*p*m,this._y=h*p*d+l*u*m,this._z=h*u*m-l*p*d,this._w=h*u*d-l*p*m;break;case"XZY":this._x=l*u*d-h*p*m,this._y=h*p*d-l*u*m,this._z=h*u*m+l*p*d,this._w=h*u*d+l*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],c=e[9],h=e[2],u=e[6],d=e[10],l=i+o+d;if(l>0){const p=.5/Math.sqrt(l+1);this._w=.25/p,this._x=(u-c)*p,this._y=(a-h)*p,this._z=(r-n)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(n+r)/p,this._z=(a+h)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(a-h)/p,this._x=(n+r)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(r-n)/p,this._x=(a+h)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,c=e._y,h=e._z,u=e._w;return this._x=i*u+r*o+n*h-a*c,this._y=n*u+r*c+a*o-i*h,this._z=a*u+r*h+i*c-n*o,this._w=r*u-i*o-n*c-a*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const h=Math.sqrt(c),u=Math.atan2(h,o),d=Math.sin((1-e)*u)/h,l=Math.sin(e*u)/h;return this._w=r*d+this._w*l,this._x=i*d+this._x*l,this._y=n*d+this._y*l,this._z=a*d+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,c=t.w,h=2*(r*n-o*i),u=2*(o*e-a*n),d=2*(a*i-r*e);return this.x=e+c*h+r*d-o*u,this.y=i+c*u+o*h-a*d,this.z=n+c*d+a*u-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=n*c-a*o,this.y=a*r-i*c,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cr.copy(this).projectOnVector(t),this.sub(Cr)}reflect(t){return this.sub(Cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cr=new F,Ql=new Pe;class Sn{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Fi):Fi.fromBufferAttribute(a,r),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),ha.subVectors(this.max,Fs),Xn.subVectors(t.a,Fs),jn.subVectors(t.b,Fs),qn.subVectors(t.c,Fs),pn.subVectors(jn,Xn),fn.subVectors(qn,jn),Tn.subVectors(Xn,qn);let e=[0,-pn.z,pn.y,0,-fn.z,fn.y,0,-Tn.z,Tn.y,pn.z,0,-pn.x,fn.z,0,-fn.x,Tn.z,0,-Tn.x,-pn.y,pn.x,0,-fn.y,fn.x,0,-Tn.y,Tn.x,0];return!Ir(e,Xn,jn,qn,ha)||(e=[1,0,0,0,1,0,0,0,1],!Ir(e,Xn,jn,qn,ha))?!1:(da.crossVectors(pn,fn),e=[da.x,da.y,da.z],Ir(e,Xn,jn,qn,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xi=[new F,new F,new F,new F,new F,new F,new F,new F],Fi=new F,ca=new Sn,Xn=new F,jn=new F,qn=new F,pn=new F,fn=new F,Tn=new F,Fs=new F,ha=new F,da=new F,An=new F;function Ir(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){An.fromArray(s,a);const o=n.x*Math.abs(An.x)+n.y*Math.abs(An.y)+n.z*Math.abs(An.z),c=t.dot(An),h=e.dot(An),u=i.dot(An);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}const rp=new Sn,Bs=new F,Lr=new F;class aa{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):rp.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Bs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(Lr)),this.expandByPoint(Bs.copy(t.center).sub(Lr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ji=new F,Dr=new F,ua=new F,mn=new F,Fr=new F,pa=new F,Br=new F;class El{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Dr.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),mn.copy(this.origin).sub(Dr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ua),o=mn.dot(this.direction),c=-mn.dot(ua),h=mn.lengthSq(),u=Math.abs(1-r*r);let d,l,p,m;if(u>0)if(d=r*c-o,l=r*o-c,m=a*u,d>=0)if(l>=-m)if(l<=m){const v=1/u;d*=v,l*=v,p=d*(d+r*l+2*o)+l*(r*d+l+2*c)+h}else l=a,d=Math.max(0,-(r*l+o)),p=-d*d+l*(l+2*c)+h;else l=-a,d=Math.max(0,-(r*l+o)),p=-d*d+l*(l+2*c)+h;else l<=-m?(d=Math.max(0,-(-r*a+o)),l=d>0?-a:Math.min(Math.max(-a,-c),a),p=-d*d+l*(l+2*c)+h):l<=m?(d=0,l=Math.min(Math.max(-a,-c),a),p=l*(l+2*c)+h):(d=Math.max(0,-(r*a+o)),l=d>0?a:Math.min(Math.max(-a,-c),a),p=-d*d+l*(l+2*c)+h);else l=r>0?-a:a,d=Math.max(0,-(r*l+o)),p=-d*d+l*(l+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Dr).addScaledVector(ua,l),p}intersectSphere(t,e){ji.subVectors(t.center,this.origin);const i=ji.dot(this.direction),n=ji.dot(ji)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,c;const h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,l=this.origin;return h>=0?(i=(t.min.x-l.x)*h,n=(t.max.x-l.x)*h):(i=(t.max.x-l.x)*h,n=(t.min.x-l.x)*h),u>=0?(a=(t.min.y-l.y)*u,r=(t.max.y-l.y)*u):(a=(t.max.y-l.y)*u,r=(t.min.y-l.y)*u),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),d>=0?(o=(t.min.z-l.z)*d,c=(t.max.z-l.z)*d):(o=(t.max.z-l.z)*d,c=(t.min.z-l.z)*d),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,n,a){Fr.subVectors(e,t),pa.subVectors(i,t),Br.crossVectors(Fr,pa);let r=this.direction.dot(Br),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;mn.subVectors(this.origin,t);const c=o*this.direction.dot(pa.crossVectors(mn,pa));if(c<0)return null;const h=o*this.direction.dot(Fr.cross(mn));if(h<0||c+h>r)return null;const u=-o*mn.dot(Br);return u<0?null:this.at(u/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,i,n,a,r,o,c,h,u,d,l,p,m,v,g){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,h,u,d,l,p,m,v,g)}set(t,e,i,n,a,r,o,c,h,u,d,l,p,m,v,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=a,f[5]=r,f[9]=o,f[13]=c,f[2]=h,f[6]=u,f[10]=d,f[14]=l,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/$n.setFromMatrixColumn(t,0).length(),a=1/$n.setFromMatrixColumn(t,1).length(),r=1/$n.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(n),h=Math.sin(n),u=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const l=r*u,p=r*d,m=o*u,v=o*d;e[0]=c*u,e[4]=-c*d,e[8]=h,e[1]=p+m*h,e[5]=l-v*h,e[9]=-o*c,e[2]=v-l*h,e[6]=m+p*h,e[10]=r*c}else if(t.order==="YXZ"){const l=c*u,p=c*d,m=h*u,v=h*d;e[0]=l+v*o,e[4]=m*o-p,e[8]=r*h,e[1]=r*d,e[5]=r*u,e[9]=-o,e[2]=p*o-m,e[6]=v+l*o,e[10]=r*c}else if(t.order==="ZXY"){const l=c*u,p=c*d,m=h*u,v=h*d;e[0]=l-v*o,e[4]=-r*d,e[8]=m+p*o,e[1]=p+m*o,e[5]=r*u,e[9]=v-l*o,e[2]=-r*h,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const l=r*u,p=r*d,m=o*u,v=o*d;e[0]=c*u,e[4]=m*h-p,e[8]=l*h+v,e[1]=c*d,e[5]=v*h+l,e[9]=p*h-m,e[2]=-h,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const l=r*c,p=r*h,m=o*c,v=o*h;e[0]=c*u,e[4]=v-l*d,e[8]=m*d+p,e[1]=d,e[5]=r*u,e[9]=-o*u,e[2]=-h*u,e[6]=p*d+m,e[10]=l-v*d}else if(t.order==="XZY"){const l=r*c,p=r*h,m=o*c,v=o*h;e[0]=c*u,e[4]=-d,e[8]=h*u,e[1]=l*d+v,e[5]=r*u,e[9]=p*d-m,e[2]=m*d-p,e[6]=o*u,e[10]=v*d+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(op,t,lp)}lookAt(t,e,i){const n=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),gn.crossVectors(i,gi),gn.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),gn.crossVectors(i,gi)),gn.normalize(),fa.crossVectors(gi,gn),n[0]=gn.x,n[4]=fa.x,n[8]=gi.x,n[1]=gn.y,n[5]=fa.y,n[9]=gi.y,n[2]=gn.z,n[6]=fa.z,n[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],c=i[8],h=i[12],u=i[1],d=i[5],l=i[9],p=i[13],m=i[2],v=i[6],g=i[10],f=i[14],M=i[3],y=i[7],x=i[11],A=i[15],S=n[0],k=n[4],P=n[8],b=n[12],_=n[1],R=n[5],D=n[9],L=n[13],H=n[2],Y=n[6],O=n[10],K=n[14],V=n[3],at=n[7],et=n[11],nt=n[15];return a[0]=r*S+o*_+c*H+h*V,a[4]=r*k+o*R+c*Y+h*at,a[8]=r*P+o*D+c*O+h*et,a[12]=r*b+o*L+c*K+h*nt,a[1]=u*S+d*_+l*H+p*V,a[5]=u*k+d*R+l*Y+p*at,a[9]=u*P+d*D+l*O+p*et,a[13]=u*b+d*L+l*K+p*nt,a[2]=m*S+v*_+g*H+f*V,a[6]=m*k+v*R+g*Y+f*at,a[10]=m*P+v*D+g*O+f*et,a[14]=m*b+v*L+g*K+f*nt,a[3]=M*S+y*_+x*H+A*V,a[7]=M*k+y*R+x*Y+A*at,a[11]=M*P+y*D+x*O+A*et,a[15]=M*b+y*L+x*K+A*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],c=t[9],h=t[13],u=t[2],d=t[6],l=t[10],p=t[14],m=t[3],v=t[7],g=t[11],f=t[15];return m*(+a*c*d-n*h*d-a*o*l+i*h*l+n*o*p-i*c*p)+v*(+e*c*p-e*h*l+a*r*l-n*r*p+n*h*u-a*c*u)+g*(+e*h*d-e*o*p-a*r*d+i*r*p+a*o*u-i*h*u)+f*(-n*o*u-e*c*d+e*o*l+n*r*d-i*r*l+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],h=t[7],u=t[8],d=t[9],l=t[10],p=t[11],m=t[12],v=t[13],g=t[14],f=t[15],M=d*g*h-v*l*h+v*c*p-o*g*p-d*c*f+o*l*f,y=m*l*h-u*g*h-m*c*p+r*g*p+u*c*f-r*l*f,x=u*v*h-m*d*h+m*o*p-r*v*p-u*o*f+r*d*f,A=m*d*c-u*v*c-m*o*l+r*v*l+u*o*g-r*d*g,S=e*M+i*y+n*x+a*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/S;return t[0]=M*k,t[1]=(v*l*a-d*g*a-v*n*p+i*g*p+d*n*f-i*l*f)*k,t[2]=(o*g*a-v*c*a+v*n*h-i*g*h-o*n*f+i*c*f)*k,t[3]=(d*c*a-o*l*a-d*n*h+i*l*h+o*n*p-i*c*p)*k,t[4]=y*k,t[5]=(u*g*a-m*l*a+m*n*p-e*g*p-u*n*f+e*l*f)*k,t[6]=(m*c*a-r*g*a-m*n*h+e*g*h+r*n*f-e*c*f)*k,t[7]=(r*l*a-u*c*a+u*n*h-e*l*h-r*n*p+e*c*p)*k,t[8]=x*k,t[9]=(m*d*a-u*v*a-m*i*p+e*v*p+u*i*f-e*d*f)*k,t[10]=(r*v*a-m*o*a+m*i*h-e*v*h-r*i*f+e*o*f)*k,t[11]=(u*o*a-r*d*a-u*i*h+e*d*h+r*i*p-e*o*p)*k,t[12]=A*k,t[13]=(u*v*n-m*d*n+m*i*l-e*v*l-u*i*g+e*d*g)*k,t[14]=(m*o*n-r*v*n-m*i*c+e*v*c+r*i*g-e*o*g)*k,t[15]=(r*d*n-u*o*n+u*i*c-e*d*c-r*i*l+e*o*l)*k,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,c=t.z,h=a*r,u=a*o;return this.set(h*r+i,h*o-n*c,h*c+n*o,0,h*o+n*c,u*o+i,u*c-n*r,0,h*c-n*o,u*c+n*r,a*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,h=a+a,u=r+r,d=o+o,l=a*h,p=a*u,m=a*d,v=r*u,g=r*d,f=o*d,M=c*h,y=c*u,x=c*d,A=i.x,S=i.y,k=i.z;return n[0]=(1-(v+f))*A,n[1]=(p+x)*A,n[2]=(m-y)*A,n[3]=0,n[4]=(p-x)*S,n[5]=(1-(l+f))*S,n[6]=(g+M)*S,n[7]=0,n[8]=(m+y)*k,n[9]=(g-M)*k,n[10]=(1-(l+v))*k,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let a=$n.set(n[0],n[1],n[2]).length();const r=$n.set(n[4],n[5],n[6]).length(),o=$n.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],Bi.copy(this);const h=1/a,u=1/r,d=1/o;return Bi.elements[0]*=h,Bi.elements[1]*=h,Bi.elements[2]*=h,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=d,Bi.elements[9]*=d,Bi.elements[10]*=d,e.setFromRotationMatrix(Bi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,n,a,r,o=on){const c=this.elements,h=2*a/(e-t),u=2*a/(i-n),d=(e+t)/(e-t),l=(i+n)/(i-n);let p,m;if(o===on)p=-(r+a)/(r-a),m=-2*r*a/(r-a);else if(o===lr)p=-r/(r-a),m=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=on){const c=this.elements,h=1/(e-t),u=1/(i-n),d=1/(r-a),l=(e+t)*h,p=(i+n)*u;let m,v;if(o===on)m=(r+a)*d,v=-2*d;else if(o===lr)m=a*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const $n=new F,Bi=new Me,op=new F(0,0,0),lp=new F(1,1,1),gn=new F,fa=new F,gi=new F,Jl=new Me,tc=new Pe;class Ve{constructor(t=0,e=0,i=0,n=Ve.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],c=n[1],h=n[5],u=n[9],d=n[2],l=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(l,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ee(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tc.setFromEuler(this),this.setFromQuaternion(tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ve.DEFAULT_ORDER="XYZ";class ld{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cp=0;const ec=new F,Zn=new Pe,qi=new Me,ma=new F,Os=new F,hp=new F,dp=new Pe,ic=new F(1,0,0),nc=new F(0,1,0),sc=new F(0,0,1),ac={type:"added"},up={type:"removed"},Qn={type:"childadded",child:null},Or={type:"childremoved",child:null};class fi extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fi.DEFAULT_UP.clone();const t=new F,e=new Ve,i=new Pe,n=new F(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Me},normalMatrix:{value:new Xt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=fi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ld,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zn.setFromAxisAngle(t,e),this.quaternion.multiply(Zn),this}rotateOnWorldAxis(t,e){return Zn.setFromAxisAngle(t,e),this.quaternion.premultiply(Zn),this}rotateX(t){return this.rotateOnAxis(ic,t)}rotateY(t){return this.rotateOnAxis(nc,t)}rotateZ(t){return this.rotateOnAxis(sc,t)}translateOnAxis(t,e){return ec.copy(t).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ic,t)}translateY(t){return this.translateOnAxis(nc,t)}translateZ(t){return this.translateOnAxis(sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ma.copy(t):ma.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Os,ma,this.up):qi.lookAt(ma,Os,this.up),this.quaternion.setFromRotationMatrix(qi),n&&(qi.extractRotation(n.matrixWorld),Zn.setFromRotationMatrix(qi),this.quaternion.premultiply(Zn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ac),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(up),Or.child=t,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ac),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){const d=c[h];a(t.shapes,d)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(a(t.materials,this.material[c]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),h=r(t.textures),u=r(t.images),d=r(t.shapes),l=r(t.skeletons),p=r(t.animations),m=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),l.length>0&&(i.skeletons=l),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function r(o){const c=[];for(const h in o){const u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}fi.DEFAULT_UP=new F(0,1,0);fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Oi=new F,$i=new F,Ur=new F,Zi=new F,Jn=new F,ts=new F,rc=new F,Nr=new F,Gr=new F,zr=new F,Hr=new Ee,Vr=new Ee,Kr=new Ee;class Ni{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Oi.subVectors(t,e),n.cross(Oi);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){Oi.subVectors(n,e),$i.subVectors(i,e),Ur.subVectors(t,e);const r=Oi.dot(Oi),o=Oi.dot($i),c=Oi.dot(Ur),h=$i.dot($i),u=$i.dot(Ur),d=r*h-o*o;if(d===0)return a.set(0,0,0),null;const l=1/d,p=(h*c-o*u)*l,m=(r*u-o*c)*l;return a.set(1-p-m,m,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,i,n,a,r,o,c){return this.getBarycoord(t,e,i,n,Zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Zi.x),c.addScaledVector(r,Zi.y),c.addScaledVector(o,Zi.z),c)}static getInterpolatedAttribute(t,e,i,n,a,r){return Hr.setScalar(0),Vr.setScalar(0),Kr.setScalar(0),Hr.fromBufferAttribute(t,e),Vr.fromBufferAttribute(t,i),Kr.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Hr,a.x),r.addScaledVector(Vr,a.y),r.addScaledVector(Kr,a.z),r}static isFrontFacing(t,e,i,n){return Oi.subVectors(i,e),$i.subVectors(t,e),Oi.cross($i).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Oi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return Ni.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return Ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;Jn.subVectors(n,i),ts.subVectors(a,i),Nr.subVectors(t,i);const c=Jn.dot(Nr),h=ts.dot(Nr);if(c<=0&&h<=0)return e.copy(i);Gr.subVectors(t,n);const u=Jn.dot(Gr),d=ts.dot(Gr);if(u>=0&&d<=u)return e.copy(n);const l=c*d-u*h;if(l<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(i).addScaledVector(Jn,r);zr.subVectors(t,a);const p=Jn.dot(zr),m=ts.dot(zr);if(m>=0&&p<=m)return e.copy(a);const v=p*h-c*m;if(v<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(i).addScaledVector(ts,o);const g=u*m-p*d;if(g<=0&&d-u>=0&&p-m>=0)return rc.subVectors(a,n),o=(d-u)/(d-u+(p-m)),e.copy(n).addScaledVector(rc,o);const f=1/(g+v+l);return r=v*f,o=l*f,e.copy(i).addScaledVector(Jn,r).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Wr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=de.workingColorSpace){if(t=ju(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=Wr(r,a,t+1/3),this.g=Wr(r,a,t),this.b=Wr(r,a,t-1/3)}return de.toWorkingColorSpace(this,n),this}setStyle(t,e=xi){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xi){const i=cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cn(t.r),this.g=cn(t.g),this.b=cn(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xi){return de.fromWorkingColorSpace(Ye.copy(this),t),Math.round(ee(Ye.r*255,0,255))*65536+Math.round(ee(Ye.g*255,0,255))*256+Math.round(ee(Ye.b*255,0,255))}getHexString(t=xi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(Ye.copy(this),e);const i=Ye.r,n=Ye.g,a=Ye.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let c,h;const u=(o+r)/2;if(o===r)c=0,h=0;else{const d=r-o;switch(h=u<=.5?d/(r+o):d/(2-r-o),r){case i:c=(n-a)/d+(n<a?6:0);break;case n:c=(a-i)/d+2;break;case a:c=(i-n)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=xi){de.fromWorkingColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,n=Ye.b;return t!==xi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(vn),this.setHSL(vn.h+t,vn.s+e,vn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vn),t.getHSL(ga);const i=Ar(vn.h,ga.h,e),n=Ar(vn.s,ga.s,e),a=Ar(vn.l,ga.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new ie;ie.NAMES=cd;let pp=0;class ra extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=sa(),this.name="",this.type="Material",this.blending=ys,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=ko,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wn,this.stencilZFail=Wn,this.stencilZPass=Wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wo&&(i.blendSrc=this.blendSrc),this.blendDst!==ko&&(i.blendDst=this.blendDst),this.blendEquation!==On&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class sn extends ra{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new F,va=new jt;class Ae{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xl,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ds(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=hi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=hi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=hi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=hi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=hi(e,this.array),i=hi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=hi(e,this.array),i=hi(i,this.array),n=hi(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=hi(e,this.array),i=hi(i,this.array),n=hi(n,this.array),a=hi(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}}class hd extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class dd extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class we extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}}let fp=0;const Si=new Me,Yr=new fi,es=new F,vi=new Sn,Us=new Sn,Be=new F;class oi extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?dd:hd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Xt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,i){return Si.makeTranslation(t,e,i),this.applyMatrix4(Si),this}scale(t,e,i){return Si.makeScale(t,e,i),this.applyMatrix4(Si),this}lookAt(t){return Yr.lookAt(t),Yr.updateMatrix(),this.applyMatrix4(Yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new we(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];vi.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new aa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(vi.min,Us.min),vi.expandByPoint(Be),Be.addVectors(vi.max,Us.max),vi.expandByPoint(Be)):(vi.expandByPoint(Us.min),vi.expandByPoint(Us.max))}vi.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)Be.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(Be));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Be.fromBufferAttribute(o,h),c&&(es.fromBufferAttribute(t,h),Be.add(es)),n=Math.max(n,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<i.count;P++)o[P]=new F,c[P]=new F;const h=new F,u=new F,d=new F,l=new jt,p=new jt,m=new jt,v=new F,g=new F;function f(P,b,_){h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,_),l.fromBufferAttribute(a,P),p.fromBufferAttribute(a,b),m.fromBufferAttribute(a,_),u.sub(h),d.sub(h),p.sub(l),m.sub(l);const R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(R),o[P].add(v),o[b].add(v),o[_].add(v),c[P].add(g),c[b].add(g),c[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,b=M.length;P<b;++P){const _=M[P],R=_.start,D=_.count;for(let L=R,H=R+D;L<H;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new F,x=new F,A=new F,S=new F;function k(P){A.fromBufferAttribute(n,P),S.copy(A);const b=o[P];y.copy(b),y.sub(A.multiplyScalar(A.dot(b))).normalize(),x.crossVectors(S,b);const R=x.dot(c[P])<0?-1:1;r.setXYZW(P,y.x,y.y,y.z,R)}for(let P=0,b=M.length;P<b;++P){const _=M[P],R=_.start,D=_.count;for(let L=R,H=R+D;L<H;L+=3)k(t.getX(L+0)),k(t.getX(L+1)),k(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let l=0,p=i.count;l<p;l++)i.setXYZ(l,0,0,0);const n=new F,a=new F,r=new F,o=new F,c=new F,h=new F,u=new F,d=new F;if(t)for(let l=0,p=t.count;l<p;l+=3){const m=t.getX(l+0),v=t.getX(l+1),g=t.getX(l+2);n.fromBufferAttribute(e,m),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),u.subVectors(r,a),d.subVectors(n,a),u.cross(d),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),o.add(u),c.add(u),h.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let l=0,p=e.count;l<p;l+=3)n.fromBufferAttribute(e,l+0),a.fromBufferAttribute(e,l+1),r.fromBufferAttribute(e,l+2),u.subVectors(r,a),d.subVectors(n,a),u.cross(d),i.setXYZ(l+0,u.x,u.y,u.z),i.setXYZ(l+1,u.x,u.y,u.z),i.setXYZ(l+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,c){const h=o.array,u=o.itemSize,d=o.normalized,l=new h.constructor(c.length*u);let p=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*u;for(let f=0;f<u;f++)l[m++]=h[p++]}return new Ae(l,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new oi,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],h=t(c,i);e.setAttribute(o,h)}const a=this.morphAttributes;for(const o in a){const c=[],h=a[o];for(let u=0,d=h.length;u<d;u++){const l=h[u],p=t(l,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const h=i[c];t.data.attributes[c]=h.toJSON(t.data)}const n={};let a=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],u=[];for(let d=0,l=h.length;d<l;d++){const p=h[d];u.push(p.toJSON(t.data))}u.length>0&&(n[c]=u,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const h in n){const u=n[h];this.setAttribute(h,u.clone(e))}const a=t.morphAttributes;for(const h in a){const u=[],d=a[h];for(let l=0,p=d.length;l<p;l++)u.push(d[l].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,u=r.length;h<u;h++){const d=r[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oc=new Me,Pn=new El,ba=new aa,lc=new F,xa=new F,_a=new F,ya=new F,Xr=new F,Ma=new F,cc=new F,wa=new F;class me extends fi{constructor(t=new oi,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){Ma.set(0,0,0);for(let c=0,h=a.length;c<h;c++){const u=o[c],d=a[c];u!==0&&(Xr.fromBufferAttribute(d,t),r?Ma.addScaledVector(Xr,u):Ma.addScaledVector(Xr.sub(e),u))}e.add(Ma)}return e}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(a),Pn.copy(t.ray).recast(t.near),!(ba.containsPoint(Pn.origin)===!1&&(Pn.intersectSphere(ba,lc)===null||Pn.origin.distanceToSquared(lc)>(t.far-t.near)**2))&&(oc.copy(a).invert(),Pn.copy(t.ray).applyMatrix4(oc),!(i.boundingBox!==null&&Pn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pn)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,h=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,l=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,v=l.length;m<v;m++){const g=l[m],f=r[g.materialIndex],M=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let x=M,A=y;x<A;x+=3){const S=o.getX(x),k=o.getX(x+1),P=o.getX(x+2);n=ka(this,f,t,i,h,u,d,S,k,P),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){const M=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);n=ka(this,r,t,i,h,u,d,M,y,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,v=l.length;m<v;m++){const g=l[m],f=r[g.materialIndex],M=Math.max(g.start,p.start),y=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=M,A=y;x<A;x+=3){const S=x,k=x+1,P=x+2;n=ka(this,f,t,i,h,u,d,S,k,P),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){const M=g,y=g+1,x=g+2;n=ka(this,r,t,i,h,u,d,M,y,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function mp(s,t,e,i,n,a,r,o){let c;if(t.side===$e?c=i.intersectTriangle(r,a,n,!0,o):c=i.intersectTriangle(n,a,r,t.side===Ci,o),c===null)return null;wa.copy(o),wa.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(wa);return h<e.near||h>e.far?null:{distance:h,point:wa.clone(),object:s}}function ka(s,t,e,i,n,a,r,o,c,h){s.getVertexPosition(o,xa),s.getVertexPosition(c,_a),s.getVertexPosition(h,ya);const u=mp(s,t,e,i,xa,_a,ya,cc);if(u){const d=new F;Ni.getBarycoord(cc,xa,_a,ya,d),n&&(u.uv=Ni.getInterpolatedAttribute(n,o,c,h,d,new jt)),a&&(u.uv1=Ni.getInterpolatedAttribute(a,o,c,h,d,new jt)),r&&(u.normal=Ni.getInterpolatedAttribute(r,o,c,h,d,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const l={a:o,b:c,c:h,normal:new F,materialIndex:0};Ni.getNormal(xa,_a,ya,l.normal),u.face=l,u.barycoord=d}return u}class oa extends oi{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const c=[],h=[],u=[],d=[];let l=0,p=0;m("z","y","x",-1,-1,i,e,t,r,a,0),m("z","y","x",1,-1,i,e,-t,r,a,1),m("x","z","y",1,1,t,i,e,n,r,2),m("x","z","y",1,-1,t,i,-e,n,r,3),m("x","y","z",1,-1,t,e,i,n,a,4),m("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function m(v,g,f,M,y,x,A,S,k,P,b){const _=x/k,R=A/P,D=x/2,L=A/2,H=S/2,Y=k+1,O=P+1;let K=0,V=0;const at=new F;for(let et=0;et<O;et++){const nt=et*R-L;for(let bt=0;bt<Y;bt++){const It=bt*_-D;at[v]=It*M,at[g]=nt*y,at[f]=H,h.push(at.x,at.y,at.z),at[v]=0,at[g]=0,at[f]=S>0?1:-1,u.push(at.x,at.y,at.z),d.push(bt/k),d.push(1-et/P),K+=1}}for(let et=0;et<P;et++)for(let nt=0;nt<k;nt++){const bt=l+nt+Y*et,It=l+nt+Y*(et+1),W=l+(nt+1)+Y*(et+1),N=l+(nt+1)+Y*et;c.push(bt,It,N),c.push(It,W,N),V+=6}o.addGroup(p,V,b),p+=V,l+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rs(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ni(s){const t={};for(let e=0;e<s.length;e++){const i=Rs(s[e]);for(const n in i)t[n]=i[n]}return t}function gp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ud(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const vp={clone:Rs,merge:ni};var bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends ra{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class pd extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=on}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bn=new F,hc=new jt,dc=new jt;class Pi extends pd{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bn.x,bn.y).multiplyScalar(-t/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bn.x,bn.y).multiplyScalar(-t/bn.z)}getViewSize(t,e){return this.getViewBounds(t,hc,dc),e.subVectors(dc,hc)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(nr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,h=r.fullHeight;a+=r.offsetX*n/c,e-=r.offsetY*i/h,n*=r.width/c,i*=r.height/h}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const is=-90,ns=1;class _p extends fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Pi(is,ns,t,e);n.layers=this.layers,this.add(n);const a=new Pi(is,ns,t,e);a.layers=this.layers,this.add(a);const r=new Pi(is,ns,t,e);r.layers=this.layers,this.add(r);const o=new Pi(is,ns,t,e);o.layers=this.layers,this.add(o);const c=new Pi(is,ns,t,e);c.layers=this.layers,this.add(c);const h=new Pi(is,ns,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,c]=e;for(const h of e)this.remove(h);if(t===on)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,h,u]=this.children,d=t.getRenderTarget(),l=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,a),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,h),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,u),t.setRenderTarget(d,l,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class fd extends ri{constructor(t,e,i,n,a,r,o,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,i,n,a,r,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yp extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new fd(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new oa(5,5,5),a=new Yi({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Mn});a.uniforms.tEquirect.value=e;const r=new me(n,a),o=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Mi),new _p(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}class Mp extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class md extends ri{constructor(t=null,e=1,i=1,n,a,r,o,c,h=pi,u=pi,d,l){super(null,r,o,c,h,u,n,a,d,l),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jr=new F,wp=new F,kp=new Xt;class _n{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=jr.subVectors(i,e).cross(wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(jr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||kp.getNormalMatrix(t),n=this.coplanarPoint(jr).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rn=new aa,Sa=new F;class gd{constructor(t=new _n,e=new _n,i=new _n,n=new _n,a=new _n,r=new _n){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=on){const i=this.planes,n=t.elements,a=n[0],r=n[1],o=n[2],c=n[3],h=n[4],u=n[5],d=n[6],l=n[7],p=n[8],m=n[9],v=n[10],g=n[11],f=n[12],M=n[13],y=n[14],x=n[15];if(i[0].setComponents(c-a,l-h,g-p,x-f).normalize(),i[1].setComponents(c+a,l+h,g+p,x+f).normalize(),i[2].setComponents(c+r,l+u,g+m,x+M).normalize(),i[3].setComponents(c-r,l-u,g-m,x-M).normalize(),i[4].setComponents(c-o,l-d,g-v,x-y).normalize(),e===on)i[5].setComponents(c+o,l+d,g+v,x+y).normalize();else if(e===lr)i[5].setComponents(o,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rn)}intersectsSprite(t){return Rn.center.set(0,0,0),Rn.radius=.7071067811865476,Rn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Sa.x=n.normal.x>0?t.max.x:t.min.x,Sa.y=n.normal.y>0?t.max.y:t.min.y,Sa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tl extends ra{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const hr=new F,dr=new F,uc=new Me,Ns=new El,Ea=new aa,qr=new F,pc=new F;class Sp extends fi{constructor(t=new oi,e=new Tl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)hr.fromBufferAttribute(e,n-1),dr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=hr.distanceTo(dr);t.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(n),Ea.radius+=a,t.ray.intersectsSphere(Ea)===!1)return;uc.copy(n).invert(),Ns.copy(t.ray).applyMatrix4(uc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=this.isLineSegments?2:1,u=i.index,l=i.attributes.position;if(u!==null){const p=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let v=p,g=m-1;v<g;v+=h){const f=u.getX(v),M=u.getX(v+1),y=Ta(this,t,Ns,c,f,M);y&&e.push(y)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(p),f=Ta(this,t,Ns,c,v,g);f&&e.push(f)}}else{const p=Math.max(0,r.start),m=Math.min(l.count,r.start+r.count);for(let v=p,g=m-1;v<g;v+=h){const f=Ta(this,t,Ns,c,v,v+1);f&&e.push(f)}if(this.isLineLoop){const v=Ta(this,t,Ns,c,m-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ta(s,t,e,i,n,a){const r=s.geometry.attributes.position;if(hr.fromBufferAttribute(r,n),dr.fromBufferAttribute(r,a),e.distanceSqToSegment(hr,dr,qr,pc)>i)return;qr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(qr);if(!(c<t.near||c>t.far))return{distance:c,point:pc.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const fc=new F,mc=new F;class ur extends Sp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)fc.fromBufferAttribute(e,n),mc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+fc.distanceTo(mc);t.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ce extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}}class vd extends ri{constructor(t,e,i,n,a,r,o,c,h,u=Ms){if(u!==Ms&&u!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ms&&(i=Hn),i===void 0&&u===As&&(i=Ts),super(null,n,a,r,o,c,u,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:pi,this.minFilter=c!==void 0?c:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _r extends oi{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const a=[],r=[],o=[],c=[],h=new F,u=new jt;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,l=3;d<=e;d++,l+=3){const p=i+d/e*n;h.x=t*Math.cos(p),h.y=t*Math.sin(p),r.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(r[l]/t+1)/2,u.y=(r[l+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Al extends oi{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const h=this;n=Math.floor(n),a=Math.floor(a);const u=[],d=[],l=[],p=[];let m=0;const v=[],g=i/2;let f=0;M(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(p,2));function M(){const x=new F,A=new F;let S=0;const k=(e-t)/i;for(let P=0;P<=a;P++){const b=[],_=P/a,R=_*(e-t)+t;for(let D=0;D<=n;D++){const L=D/n,H=L*c+o,Y=Math.sin(H),O=Math.cos(H);A.x=R*Y,A.y=-_*i+g,A.z=R*O,d.push(A.x,A.y,A.z),x.set(Y,k,O).normalize(),l.push(x.x,x.y,x.z),p.push(L,1-_),b.push(m++)}v.push(b)}for(let P=0;P<n;P++)for(let b=0;b<a;b++){const _=v[b][P],R=v[b+1][P],D=v[b+1][P+1],L=v[b][P+1];(t>0||b!==0)&&(u.push(_,R,L),S+=3),(e>0||b!==a-1)&&(u.push(R,D,L),S+=3)}h.addGroup(f,S,0),f+=S}function y(x){const A=m,S=new jt,k=new F;let P=0;const b=x===!0?t:e,_=x===!0?1:-1;for(let D=1;D<=n;D++)d.push(0,g*_,0),l.push(0,_,0),p.push(.5,.5),m++;const R=m;for(let D=0;D<=n;D++){const H=D/n*c+o,Y=Math.cos(H),O=Math.sin(H);k.x=b*O,k.y=g*_,k.z=b*Y,d.push(k.x,k.y,k.z),l.push(0,_,0),S.x=Y*.5+.5,S.y=O*.5*_+.5,p.push(S.x,S.y),m++}for(let D=0;D<n;D++){const L=A+D,H=R+D;x===!0?u.push(H,H+1,L):u.push(H+1,H,L),P+=3}h.addGroup(f,P,x===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yr extends oi{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),c=Math.floor(n),h=o+1,u=c+1,d=t/o,l=e/c,p=[],m=[],v=[],g=[];for(let f=0;f<u;f++){const M=f*l-r;for(let y=0;y<h;y++){const x=y*d-a;m.push(x,-M,0),v.push(0,0,1),g.push(y/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<o;M++){const y=M+h*f,x=M+h*(f+1),A=M+1+h*(f+1),S=M+1+h*f;p.push(y,x,S),p.push(x,A,S)}this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.width,t.height,t.widthSegments,t.heightSegments)}}class pr extends oi{constructor(t=.5,e=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],c=[],h=[],u=[];let d=t;const l=(e-t)/n,p=new F,m=new jt;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){const f=a+g/i*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),h.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,u.push(m.x,m.y)}d+=l}for(let v=0;v<n;v++){const g=v*(i+1);for(let f=0;f<i;f++){const M=f+g,y=M,x=M+i+1,A=M+i+2,S=M+1;o.push(y,x,S),o.push(x,A,S)}}this.setIndex(o),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Pl extends oi{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let h=0;const u=[],d=new F,l=new F,p=[],m=[],v=[],g=[];for(let f=0;f<=i;f++){const M=[],y=f/i;let x=0;f===0&&r===0?x=.5/e:f===i&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const S=A/e;d.x=-t*Math.cos(n+S*a)*Math.sin(r+y*o),d.y=t*Math.cos(r+y*o),d.z=t*Math.sin(n+S*a)*Math.sin(r+y*o),m.push(d.x,d.y,d.z),l.copy(d).normalize(),v.push(l.x,l.y,l.z),g.push(S+x,1-y),M.push(h++)}u.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){const y=u[f][M+1],x=u[f][M],A=u[f+1][M],S=u[f+1][M+1];(f!==0||r>0)&&p.push(y,x,S),(f!==i-1||c<Math.PI)&&p.push(x,A,S)}this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ep extends ra{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Tp extends ra{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ap extends pd{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Pp extends Pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class gc{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rp extends ur{constructor(t=10,e=10,i=4473924,n=8947848){i=new ie(i),n=new ie(n);const a=e/2,r=t/e,o=t/2,c=[],h=[];for(let l=0,p=0,m=-o;l<=e;l++,m+=r){c.push(-o,0,m,o,0,m),c.push(m,0,-o,m,0,o);const v=l===a?i:n;v.toArray(h,p),p+=3,v.toArray(h,p),p+=3,v.toArray(h,p),p+=3,v.toArray(h,p),p+=3}const u=new oi;u.setAttribute("position",new we(c,3)),u.setAttribute("color",new we(h,3));const d=new Tl({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Cp extends Kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function vc(s,t,e,i){const n=Ip(i);switch(e){case Zh:return s*t;case Jh:return s*t;case td:return s*t*2;case ed:return s*t/n.components*n.byteLength;case wl:return s*t/n.components*n.byteLength;case id:return s*t*2/n.components*n.byteLength;case kl:return s*t*2/n.components*n.byteLength;case Qh:return s*t*3/n.components*n.byteLength;case wi:return s*t*4/n.components*n.byteLength;case Sl:return s*t*4/n.components*n.byteLength;case Qa:case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case tr:case er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bo:case Uo:return Math.max(s,16)*Math.max(t,8)/4;case Fo:case Oo:return Math.max(s,8)*Math.max(t,8)/2;case No:case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case tl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case el:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ir:case il:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case nd:case sl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case al:case rl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ip(s){switch(s){case hn:case jh:return{byteLength:1,components:1};case ta:case qh:case na:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case Hn:case _l:case rn:return{byteLength:4,components:1};case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bd(){let s=null,t=!1,e=null,i=null;function n(a,r){e(a,r),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Lp(s){const t=new WeakMap;function e(o,c){const h=o.array,u=o.usage,d=h.byteLength,l=s.createBuffer();s.bindBuffer(c,l),s.bufferData(c,h,u),o.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:l,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,h){const u=c.array,d=c.updateRanges;if(s.bindBuffer(h,o),d.length===0)s.bufferSubData(h,0,u);else{d.sort((p,m)=>p.start-m.start);let l=0;for(let p=1;p<d.length;p++){const m=d[l],v=d[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++l,d[l]=v)}d.length=l+1;for(let p=0,m=d.length;p<m;p++){const v=d[p];s.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:n,remove:a,update:r}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rf=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pf=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mf=`#ifdef USE_GRADIENTMAP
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
}`,wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,If=`PhysicalMaterial material;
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
#endif`,Lf=`struct PhysicalMaterial {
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
}`,Df=`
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kf=`#if defined( USE_POINTS_UV )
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
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$f=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xm=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,zm=`#if DEPTH_PACKING == 3200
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
}`,Hm=`#define DISTANCE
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
}`,Vm=`#define DISTANCE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,Jm=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,n0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,a0=`#define STANDARD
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
}`,r0=`#define TOON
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
}`,o0=`#define TOON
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
}`,l0=`uniform float size;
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Dp,alphahash_pars_fragment:Fp,alphamap_fragment:Bp,alphamap_pars_fragment:Op,alphatest_fragment:Up,alphatest_pars_fragment:Np,aomap_fragment:Gp,aomap_pars_fragment:zp,batching_pars_vertex:Hp,batching_vertex:Vp,begin_vertex:Kp,beginnormal_vertex:Wp,bsdfs:Yp,iridescence_fragment:Xp,bumpmap_pars_fragment:jp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Qp,color_fragment:Jp,color_pars_fragment:tf,color_pars_vertex:ef,color_vertex:nf,common:sf,cube_uv_reflection_fragment:af,defaultnormal_vertex:rf,displacementmap_pars_vertex:of,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:hf,colorspace_fragment:df,colorspace_pars_fragment:uf,envmap_fragment:pf,envmap_common_pars_fragment:ff,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Tf,envmap_vertex:vf,fog_vertex:bf,fog_pars_vertex:xf,fog_fragment:_f,fog_pars_fragment:yf,gradientmap_pars_fragment:Mf,lightmap_pars_fragment:wf,lights_lambert_fragment:kf,lights_lambert_pars_fragment:Sf,lights_pars_begin:Ef,lights_toon_fragment:Af,lights_toon_pars_fragment:Pf,lights_phong_fragment:Rf,lights_phong_pars_fragment:Cf,lights_physical_fragment:If,lights_physical_pars_fragment:Lf,lights_fragment_begin:Df,lights_fragment_maps:Ff,lights_fragment_end:Bf,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Uf,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:Gf,map_fragment:zf,map_pars_fragment:Hf,map_particle_fragment:Vf,map_particle_pars_fragment:Kf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Yf,morphinstance_vertex:Xf,morphcolor_vertex:jf,morphnormal_vertex:qf,morphtarget_pars_vertex:$f,morphtarget_vertex:Zf,normal_fragment_begin:Qf,normal_fragment_maps:Jf,normal_pars_fragment:tm,normal_pars_vertex:em,normal_vertex:im,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:rm,iridescence_pars_fragment:om,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:hm,project_vertex:dm,dithering_fragment:um,dithering_pars_fragment:pm,roughnessmap_fragment:fm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:vm,shadowmap_vertex:bm,shadowmask_pars_fragment:xm,skinbase_vertex:_m,skinning_pars_vertex:ym,skinning_vertex:Mm,skinnormal_vertex:wm,specularmap_fragment:km,specularmap_pars_fragment:Sm,tonemapping_fragment:Em,tonemapping_pars_fragment:Tm,transmission_fragment:Am,transmission_pars_fragment:Pm,uv_pars_fragment:Rm,uv_pars_vertex:Cm,uv_vertex:Im,worldpos_vertex:Lm,background_vert:Dm,background_frag:Fm,backgroundCube_vert:Bm,backgroundCube_frag:Om,cube_vert:Um,cube_frag:Nm,depth_vert:Gm,depth_frag:zm,distanceRGBA_vert:Hm,distanceRGBA_frag:Vm,equirect_vert:Km,equirect_frag:Wm,linedashed_vert:Ym,linedashed_frag:Xm,meshbasic_vert:jm,meshbasic_frag:qm,meshlambert_vert:$m,meshlambert_frag:Zm,meshmatcap_vert:Qm,meshmatcap_frag:Jm,meshnormal_vert:t0,meshnormal_frag:e0,meshphong_vert:i0,meshphong_frag:n0,meshphysical_vert:s0,meshphysical_frag:a0,meshtoon_vert:r0,meshtoon_frag:o0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:d0,sprite_vert:u0,sprite_frag:p0},Tt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Ki={basic:{uniforms:ni([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ni([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ni([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ni([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ni([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ni([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ni([Tt.points,Tt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ni([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ni([Tt.common,Tt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ni([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ni([Tt.sprite,Tt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:ni([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:ni([Tt.lights,Tt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ki.physical={uniforms:ni([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Aa={r:0,b:0,g:0},Cn=new Ve,f0=new Me;function m0(s,t,e,i,n,a,r){const o=new ie(0);let c=a===!0?0:1,h,u,d=null,l=0,p=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const A=m(y);A===null?f(o,c):A&&A.isColor&&(f(A,1),x=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,x){const A=m(x);A&&(A.isCubeTexture||A.mapping===xr)?(u===void 0&&(u=new me(new oa(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Rs(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,k,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Cn.copy(x.backgroundRotation),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Cn.y*=-1,Cn.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(f0.makeRotationFromEuler(Cn)),u.material.toneMapped=de.getTransfer(A.colorSpace)!==pe,(d!==A||l!==A.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,d=A,l=A.version,p=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new me(new yr(2,2),new Yi({name:"BackgroundMaterial",uniforms:Rs(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=de.getTransfer(A.colorSpace)!==pe,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||l!==A.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=A,l=A.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function f(y,x){y.getRGB(Aa,ud(s)),i.buffers.color.setClear(Aa.r,Aa.g,Aa.b,x,r)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(o,c)},render:v,addToRenderList:g,dispose:M}}function g0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=l(null);let a=n,r=!1;function o(_,R,D,L,H){let Y=!1;const O=d(L,D,R);a!==O&&(a=O,h(a.object)),Y=p(_,L,D,H),Y&&m(_,L,D,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,x(_,R,D,L),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return s.createVertexArray()}function h(_){return s.bindVertexArray(_)}function u(_){return s.deleteVertexArray(_)}function d(_,R,D){const L=D.wireframe===!0;let H=i[_.id];H===void 0&&(H={},i[_.id]=H);let Y=H[R.id];Y===void 0&&(Y={},H[R.id]=Y);let O=Y[L];return O===void 0&&(O=l(c()),Y[L]=O),O}function l(_){const R=[],D=[],L=[];for(let H=0;H<e;H++)R[H]=0,D[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:L,object:_,attributes:{},index:null}}function p(_,R,D,L){const H=a.attributes,Y=R.attributes;let O=0;const K=D.getAttributes();for(const V in K)if(K[V].location>=0){const et=H[V];let nt=Y[V];if(nt===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor)),et===void 0||et.attribute!==nt||nt&&et.data!==nt.data)return!0;O++}return a.attributesNum!==O||a.index!==L}function m(_,R,D,L){const H={},Y=R.attributes;let O=0;const K=D.getAttributes();for(const V in K)if(K[V].location>=0){let et=Y[V];et===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(et=_.instanceColor));const nt={};nt.attribute=et,et&&et.data&&(nt.data=et.data),H[V]=nt,O++}a.attributes=H,a.attributesNum=O,a.index=L}function v(){const _=a.newAttributes;for(let R=0,D=_.length;R<D;R++)_[R]=0}function g(_){f(_,0)}function f(_,R){const D=a.newAttributes,L=a.enabledAttributes,H=a.attributeDivisors;D[_]=1,L[_]===0&&(s.enableVertexAttribArray(_),L[_]=1),H[_]!==R&&(s.vertexAttribDivisor(_,R),H[_]=R)}function M(){const _=a.newAttributes,R=a.enabledAttributes;for(let D=0,L=R.length;D<L;D++)R[D]!==_[D]&&(s.disableVertexAttribArray(D),R[D]=0)}function y(_,R,D,L,H,Y,O){O===!0?s.vertexAttribIPointer(_,R,D,H,Y):s.vertexAttribPointer(_,R,D,L,H,Y)}function x(_,R,D,L){v();const H=L.attributes,Y=D.getAttributes(),O=R.defaultAttributeValues;for(const K in Y){const V=Y[K];if(V.location>=0){let at=H[K];if(at===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),at!==void 0){const et=at.normalized,nt=at.itemSize,bt=t.get(at);if(bt===void 0)continue;const It=bt.buffer,W=bt.type,N=bt.bytesPerElement,Q=W===s.INT||W===s.UNSIGNED_INT||at.gpuType===_l;if(at.isInterleavedBufferAttribute){const J=at.data,ht=J.stride,wt=at.offset;if(J.isInstancedInterleavedBuffer){for(let St=0;St<V.locationSize;St++)f(V.location+St,J.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<V.locationSize;St++)g(V.location+St);s.bindBuffer(s.ARRAY_BUFFER,It);for(let St=0;St<V.locationSize;St++)y(V.location+St,nt/V.locationSize,W,et,ht*N,(wt+nt/V.locationSize*St)*N,Q)}else{if(at.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)f(V.location+J,at.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let J=0;J<V.locationSize;J++)g(V.location+J);s.bindBuffer(s.ARRAY_BUFFER,It);for(let J=0;J<V.locationSize;J++)y(V.location+J,nt/V.locationSize,W,et,nt*N,nt/V.locationSize*J*N,Q)}}else if(O!==void 0){const et=O[K];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(V.location,et);break;case 3:s.vertexAttrib3fv(V.location,et);break;case 4:s.vertexAttrib4fv(V.location,et);break;default:s.vertexAttrib1fv(V.location,et)}}}}M()}function A(){P();for(const _ in i){const R=i[_];for(const D in R){const L=R[D];for(const H in L)u(L[H].object),delete L[H];delete R[D]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;const R=i[_.id];for(const D in R){const L=R[D];for(const H in L)u(L[H].object),delete L[H];delete R[D]}delete i[_.id]}function k(_){for(const R in i){const D=i[R];if(D[_.id]===void 0)continue;const L=D[_.id];for(const H in L)u(L[H].object),delete L[H];delete D[_.id]}}function P(){b(),r=!0,a!==n&&(a=n,h(a.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function v0(s,t,e){let i;function n(h){i=h}function a(h,u){s.drawArrays(i,h,u),e.update(u,i,1)}function r(h,u,d){d!==0&&(s.drawArraysInstanced(i,h,u,d),e.update(u,i,d))}function o(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,d);let p=0;for(let m=0;m<d;m++)p+=u[m];e.update(p,i,1)}function c(h,u,d,l){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)r(h[m],u[m],l[m]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,u,0,l,0,d);let m=0;for(let v=0;v<d;v++)m+=u[v]*l[v];e.update(m,i,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function b0(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const k=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(k){return!(k!==wi&&i.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(k){const P=k===na&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==hn&&i.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==rn&&!P)}function c(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const d=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:l,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:A,maxSamples:S}}function x0(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new _n,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,l){const p=d.length!==0||l||i!==0||n;return n=l,i=d.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,l){e=u(d,l,0)},this.setState=function(d,l,p){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,f=s.get(d);if(!n||m===null||m.length===0||a&&!g)a?u(null):h();else{const M=a?0:i,y=M*4;let x=f.clippingState||null;c.value=x,x=u(m,l,y,p);for(let A=0;A!==y;++A)x[A]=e[A];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,l,p,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const f=p+v*4,M=l.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,x=p;y!==v;++y,x+=4)r.copy(d[y]).applyMatrix4(M,o),r.normal.toArray(g,x),g[x+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function _0(s){let t=new WeakMap;function e(r,o){return o===Io?r.mapping=Ss:o===Lo&&(r.mapping=Es),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Io||o===Lo)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const h=new yp(c.height);return h.fromEquirectangularTexture(s,r),t.set(r,h),r.addEventListener("dispose",n),e(h.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const xs=4,bc=[.125,.215,.35,.446,.526,.582],Un=20,$r=new Ap,xc=new ie;let Zr=null,Qr=0,Jr=0,to=!1;const Dn=(1+Math.sqrt(5))/2,ss=1/Dn,_c=[new F(-Dn,ss,0),new F(Dn,ss,0),new F(-ss,0,Dn),new F(ss,0,Dn),new F(0,Dn,-ss),new F(0,Dn,ss),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class yc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Zr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),Jr=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zr,Qr,Jr),this._renderer.xr.enabled=to,t.scissorTest=!1,Pa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),Jr=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:na,format:wi,colorSpace:Ps,depthBuffer:!1},n=Mc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mc(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y0(a)),this._blurMaterial=M0(a,t,e)}return n}_compileMaterial(t){const e=new me(this._lodPlanes[0],t);this._renderer.compile(e,$r)}_sceneToCubeUV(t,e,i,n){const o=new Pi(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,l=u.toneMapping;u.getClearColor(xc),u.toneMapping=wn,u.autoClear=!1;const p=new sn({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),m=new me(new oa,p);let v=!1;const g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,v=!0):(p.color.copy(xc),v=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(o.up.set(0,c[f],0),o.lookAt(h[f],0,0)):M===1?(o.up.set(0,0,c[f]),o.lookAt(0,h[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,h[f]));const y=this._cubeSize;Pa(n,M*y,f>2?y:0,y,y),u.setRenderTarget(n),v&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=l,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Ss||t.mapping===Es;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());const a=n?this._cubemapMaterial:this._equirectMaterial,r=new me(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;Pa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,$r)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let a=1;a<n;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=_c[(n-a-1)%_c.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,n,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",a),this._halfBlur(r,t,i,i,n,"longitudinal",a)}_halfBlur(t,e,i,n,a,r,o){const c=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new me(this._lodPlanes[n],h),l=h.uniforms,p=this._sizeLods[i]-1,m=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Un-1),v=a/m,g=isFinite(a)?1+Math.floor(u*v):Un;g>Un&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Un}`);const f=[];let M=0;for(let k=0;k<Un;++k){const P=k/v,b=Math.exp(-P*P/2);f.push(b),k===0?M+=b:k<g&&(M+=2*b)}for(let k=0;k<f.length;k++)f[k]=f[k]/M;l.envMap.value=t.texture,l.samples.value=g,l.weights.value=f,l.latitudinal.value=r==="latitudinal",o&&(l.poleAxis.value=o);const{_lodMax:y}=this;l.dTheta.value=m,l.mipInt.value=y-i;const x=this._sizeLods[n],A=3*x*(n>y-xs?n-y+xs:0),S=4*(this._cubeSize-x);Pa(e,A,S,3*x,2*x),c.setRenderTarget(e),c.render(d,$r)}}function y0(s){const t=[],e=[],i=[];let n=s;const a=s-xs+1+bc.length;for(let r=0;r<a;r++){const o=Math.pow(2,n);e.push(o);let c=1/o;r>s-xs?c=bc[r-s+xs-1]:r===0&&(c=0),i.push(c);const h=1/(o-2),u=-h,d=1+h,l=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,m=6,v=3,g=2,f=1,M=new Float32Array(v*m*p),y=new Float32Array(g*m*p),x=new Float32Array(f*m*p);for(let S=0;S<p;S++){const k=S%3*2/3-1,P=S>2?0:-1,b=[k,P,0,k+2/3,P,0,k+2/3,P+1,0,k,P,0,k+2/3,P+1,0,k,P+1,0];M.set(b,v*m*S),y.set(l,g*m*S);const _=[S,S,S,S,S,S];x.set(_,f*m*S)}const A=new oi;A.setAttribute("position",new Ae(M,v)),A.setAttribute("uv",new Ae(y,g)),A.setAttribute("faceIndex",new Ae(x,f)),t.push(A),n>xs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Mc(s,t,e){const i=new Vn(s,t,e);return i.texture.mapping=xr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pa(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function M0(s,t,e){const i=new Float32Array(Un),n=new F(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:Un,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function wc(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function kc(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function w0(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,h=c===Io||c===Lo,u=c===Ss||c===Es;if(h||u){let d=t.get(o);const l=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==l)return e===null&&(e=new yc(s)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return h&&p&&p.height>0||u&&p&&n(p)?(e===null&&(e=new yc(s)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function n(o){let c=0;const h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function a(o){const c=o.target;c.removeEventListener("dispose",a);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function k0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&gs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function S0(s,t,e,i){const n={},a=new WeakMap;function r(d){const l=d.target;l.index!==null&&t.remove(l.index);for(const m in l.attributes)t.remove(l.attributes[m]);l.removeEventListener("dispose",r),delete n[l.id];const p=a.get(l);p&&(t.remove(p),a.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function o(d,l){return n[l.id]===!0||(l.addEventListener("dispose",r),n[l.id]=!0,e.memory.geometries++),l}function c(d){const l=d.attributes;for(const p in l)t.update(l[p],s.ARRAY_BUFFER)}function h(d){const l=[],p=d.index,m=d.attributes.position;let v=0;if(p!==null){const M=p.array;v=p.version;for(let y=0,x=M.length;y<x;y+=3){const A=M[y+0],S=M[y+1],k=M[y+2];l.push(A,S,S,k,k,A)}}else if(m!==void 0){const M=m.array;v=m.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const A=y+0,S=y+1,k=y+2;l.push(A,S,S,k,k,A)}}else return;const g=new(ad(l)?dd:hd)(l,1);g.version=v;const f=a.get(d);f&&t.remove(f),a.set(d,g)}function u(d){const l=a.get(d);if(l){const p=d.index;p!==null&&l.version<p.version&&h(d)}else h(d);return a.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function E0(s,t,e){let i;function n(l){i=l}let a,r;function o(l){a=l.type,r=l.bytesPerElement}function c(l,p){s.drawElements(i,p,a,l*r),e.update(p,i,1)}function h(l,p,m){m!==0&&(s.drawElementsInstanced(i,p,a,l*r,m),e.update(p,i,m))}function u(l,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,l,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,i,1)}function d(l,p,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<l.length;f++)h(l[f]/r,p[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,a,l,0,v,0,m);let f=0;for(let M=0;M<m;M++)f+=p[M]*v[M];e.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function T0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function A0(s,t,e){const i=new WeakMap,n=new Ee;function a(r,o,c){const h=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let l=i.get(o);if(l===void 0||l.count!==d){let _=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",_)};var p=_;l!==void 0&&l.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let A=o.attributes.position.count*x,S=1;A>t.maxTextureSize&&(S=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const k=new Float32Array(A*S*4*d),P=new od(k,A,S,d);P.type=rn,P.needsUpdate=!0;const b=x*4;for(let R=0;R<d;R++){const D=f[R],L=M[R],H=y[R],Y=A*S*4*R;for(let O=0;O<D.count;O++){const K=O*b;m===!0&&(n.fromBufferAttribute(D,O),k[Y+K+0]=n.x,k[Y+K+1]=n.y,k[Y+K+2]=n.z,k[Y+K+3]=0),v===!0&&(n.fromBufferAttribute(L,O),k[Y+K+4]=n.x,k[Y+K+5]=n.y,k[Y+K+6]=n.z,k[Y+K+7]=0),g===!0&&(n.fromBufferAttribute(H,O),k[Y+K+8]=n.x,k[Y+K+9]=n.y,k[Y+K+10]=n.z,k[Y+K+11]=H.itemSize===4?n.w:1)}}l={count:d,texture:P,size:new jt(A,S)},i.set(o,l),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<h.length;g++)m+=h[g];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",h)}c.getUniforms().setValue(s,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",l.size)}return{update:a}}function P0(s,t,e,i){let n=new WeakMap;function a(c){const h=i.render.frame,u=c.geometry,d=t.get(c,u);if(n.get(d)!==h&&(t.update(d),n.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){const l=c.skeleton;n.get(l)!==h&&(l.update(),n.set(l,h))}return d}function r(){n=new WeakMap}function o(c){const h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:r}}const xd=new ri,Sc=new vd(1,1),_d=new od,yd=new ap,Md=new fd,Ec=[],Tc=[],Ac=new Float32Array(16),Pc=new Float32Array(9),Rc=new Float32Array(4);function Cs(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=Ec[n];if(a===void 0&&(a=new Float32Array(n),Ec[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Mr(s,t){let e=Tc[t];e===void 0&&(e=new Int32Array(t),Tc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function R0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function I0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function D0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Rc.set(i),s.uniformMatrix2fv(this.addr,!1,Rc),De(e,i)}}function F0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Pc.set(i),s.uniformMatrix3fv(this.addr,!1,Pc),De(e,i)}}function B0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Ac.set(i),s.uniformMatrix4fv(this.addr,!1,Ac),De(e,i)}}function O0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function U0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function G0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function z0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function H0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function V0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function K0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function W0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?(Sc.compareFunction=sd,a=Sc):a=xd,e.setTexture2D(t||a,n)}function Y0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||yd,n)}function X0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Md,n)}function j0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||_d,n)}function q0(s){switch(s){case 5126:return R0;case 35664:return C0;case 35665:return I0;case 35666:return L0;case 35674:return D0;case 35675:return F0;case 35676:return B0;case 5124:case 35670:return O0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return G0;case 5125:return z0;case 36294:return H0;case 36295:return V0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return j0}}function $0(s,t){s.uniform1fv(this.addr,t)}function Z0(s,t){const e=Cs(t,this.size,2);s.uniform2fv(this.addr,e)}function Q0(s,t){const e=Cs(t,this.size,3);s.uniform3fv(this.addr,e)}function J0(s,t){const e=Cs(t,this.size,4);s.uniform4fv(this.addr,e)}function tg(s,t){const e=Cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function eg(s,t){const e=Cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ig(s,t){const e=Cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ng(s,t){s.uniform1iv(this.addr,t)}function sg(s,t){s.uniform2iv(this.addr,t)}function ag(s,t){s.uniform3iv(this.addr,t)}function rg(s,t){s.uniform4iv(this.addr,t)}function og(s,t){s.uniform1uiv(this.addr,t)}function lg(s,t){s.uniform2uiv(this.addr,t)}function cg(s,t){s.uniform3uiv(this.addr,t)}function hg(s,t){s.uniform4uiv(this.addr,t)}function dg(s,t,e){const i=this.cache,n=t.length,a=Mr(e,n);Le(i,a)||(s.uniform1iv(this.addr,a),De(i,a));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||xd,a[r])}function ug(s,t,e){const i=this.cache,n=t.length,a=Mr(e,n);Le(i,a)||(s.uniform1iv(this.addr,a),De(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||yd,a[r])}function pg(s,t,e){const i=this.cache,n=t.length,a=Mr(e,n);Le(i,a)||(s.uniform1iv(this.addr,a),De(i,a));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||Md,a[r])}function fg(s,t,e){const i=this.cache,n=t.length,a=Mr(e,n);Le(i,a)||(s.uniform1iv(this.addr,a),De(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||_d,a[r])}function mg(s){switch(s){case 5126:return $0;case 35664:return Z0;case 35665:return Q0;case 35666:return J0;case 35674:return tg;case 35675:return eg;case 35676:return ig;case 5124:case 35670:return ng;case 35667:case 35671:return sg;case 35668:case 35672:return ag;case 35669:case 35673:return rg;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return fg}}class gg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=q0(e.type)}}class vg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mg(e.type)}}class bg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const eo=/(\w+)(\])?(\[|\.)?/g;function Cc(s,t){s.seq.push(t),s.map[t.id]=t}function xg(s,t,e){const i=s.name,n=i.length;for(eo.lastIndex=0;;){const a=eo.exec(i),r=eo.lastIndex;let o=a[1];const c=a[2]==="]",h=a[3];if(c&&(o=o|0),h===void 0||h==="["&&r+2===n){Cc(e,h===void 0?new gg(o,s,t):new vg(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new bg(o),Cc(e,d)),e=d}}}class sr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const a=t.getActiveUniform(e,n),r=t.getUniformLocation(e,a.name);xg(a,r,this)}}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Ic(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const _g=37297;let yg=0;function Mg(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Lc=new Xt;function wg(s){de._getMatrix(Lc,de.workingColorSpace,s);const t=`mat3( ${Lc.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(s)){case or:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Dc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+Mg(s.getShaderSource(t),r)}else return n}function kg(s,t){const e=wg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sg(s,t){let e;switch(t){case Pu:e="Linear";break;case Ru:e="Reinhard";break;case Cu:e="Cineon";break;case Iu:e="ACESFilmic";break;case Du:e="AgX";break;case Fu:e="Neutral";break;case Lu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ra=new F;function Eg(){de.getLuminanceCoefficients(Ra);const s=Ra.x.toFixed(4),t=Ra.y.toFixed(4),e=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function Ag(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Pg(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function qs(s){return s!==""}function Fc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(s){return s.replace(Rg,Ig)}const Cg=new Map;function Ig(s,t){let e=qt[t];if(e===void 0){const i=Cg.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ll(e)}const Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(s){return s.replace(Lg,Dg)}function Dg(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Uc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Fg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===nn&&(t="SHADOWMAP_TYPE_VSM"),t}function Bg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ss:case Es:t="ENVMAP_TYPE_CUBE";break;case xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Og(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Es:t="ENVMAP_MODE_REFRACTION";break}return t}function Ug(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yh:t="ENVMAP_BLENDING_MULTIPLY";break;case Tu:t="ENVMAP_BLENDING_MIX";break;case Au:t="ENVMAP_BLENDING_ADD";break}return t}function Ng(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Gg(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=Fg(e),h=Bg(e),u=Og(e),d=Ug(e),l=Ng(e),p=Tg(e),m=Ag(a),v=n.createProgram();let g,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qs).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qs).join(`
`),f.length>0&&(f+=`
`)):(g=[Uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),f=[Uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?qt.tonemapping_pars_fragment:"",e.toneMapping!==wn?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),r=ll(r),r=Fc(r,e),r=Bc(r,e),o=ll(o),o=Fc(o,e),o=Bc(o,e),r=Oc(r),o=Oc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=M+g+r,x=M+f+o,A=Ic(n,n.VERTEX_SHADER,y),S=Ic(n,n.FRAGMENT_SHADER,x);n.attachShader(v,A),n.attachShader(v,S),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function k(R){if(s.debug.checkShaderErrors){const D=n.getProgramInfoLog(v).trim(),L=n.getShaderInfoLog(A).trim(),H=n.getShaderInfoLog(S).trim();let Y=!0,O=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,A,S);else{const K=Dc(n,A,"vertex"),V=Dc(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+K+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||H==="")&&(O=!1);O&&(R.diagnostics={runnable:Y,programLog:D,vertexShader:{log:L,prefix:g},fragmentShader:{log:H,prefix:f}})}n.deleteShader(A),n.deleteShader(S),P=new sr(n,v),b=Pg(n,v)}let P;this.getUniforms=function(){return P===void 0&&k(this),P};let b;this.getAttributes=function(){return b===void 0&&k(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(v,_g)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=S,this}let zg=0;class Hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Vg(t),e.set(t,i)),i}}class Vg{constructor(t){this.id=zg++,this.code=t,this.usedTimes=0}}function Kg(s,t,e,i,n,a,r){const o=new ld,c=new Hg,h=new Set,u=[],d=n.logarithmicDepthBuffer,l=n.vertexTextures;let p=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function g(b,_,R,D,L){const H=D.fog,Y=L.geometry,O=b.isMeshStandardMaterial?D.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),V=K&&K.mapping===xr?K.image.height:null,at=m[b.type];b.precision!==null&&(p=n.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const et=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,nt=et!==void 0?et.length:0;let bt=0;Y.morphAttributes.position!==void 0&&(bt=1),Y.morphAttributes.normal!==void 0&&(bt=2),Y.morphAttributes.color!==void 0&&(bt=3);let It,W,N,Q;if(at){const he=Ki[at];It=he.vertexShader,W=he.fragmentShader}else It=b.vertexShader,W=b.fragmentShader,c.update(b),N=c.getVertexShaderID(b),Q=c.getFragmentShaderID(b);const J=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),wt=L.isInstancedMesh===!0,St=L.isBatchedMesh===!0,Ut=!!b.map,Mt=!!b.matcap,Gt=!!K,I=!!b.aoMap,zt=!!b.lightMap,rt=!!b.bumpMap,ft=!!b.normalMap,lt=!!b.displacementMap,Ot=!!b.emissiveMap,ct=!!b.metalnessMap,C=!!b.roughnessMap,w=b.anisotropy>0,G=b.clearcoat>0,q=b.dispersion>0,tt=b.iridescence>0,$=b.sheen>0,_t=b.transmission>0,xt=w&&!!b.anisotropyMap,pt=G&&!!b.clearcoatMap,mt=G&&!!b.clearcoatNormalMap,it=G&&!!b.clearcoatRoughnessMap,gt=tt&&!!b.iridescenceMap,At=tt&&!!b.iridescenceThicknessMap,Et=$&&!!b.sheenColorMap,vt=$&&!!b.sheenRoughnessMap,Ht=!!b.specularMap,Nt=!!b.specularColorMap,Qt=!!b.specularIntensityMap,B=_t&&!!b.transmissionMap,kt=_t&&!!b.thicknessMap,Z=!!b.gradientMap,st=!!b.alphaMap,Rt=b.alphaTest>0,Pt=!!b.alphaHash,Kt=!!b.extensions;let ge=wn;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ge=s.toneMapping);const Re={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:It,fragmentShader:W,defines:b.defines,customVertexShaderID:N,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:St,batchingColor:St&&L._colorsTexture!==null,instancing:wt,instancingColor:wt&&L.instanceColor!==null,instancingMorph:wt&&L.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ps,alphaToCoverage:!!b.alphaToCoverage,map:Ut,matcap:Mt,envMap:Gt,envMapMode:Gt&&K.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:zt,bumpMap:rt,normalMap:ft,displacementMap:l&&lt,emissiveMap:Ot,normalMapObjectSpace:ft&&b.normalMapType===Gu,normalMapTangentSpace:ft&&b.normalMapType===Nu,metalnessMap:ct,roughnessMap:C,anisotropy:w,anisotropyMap:xt,clearcoat:G,clearcoatMap:pt,clearcoatNormalMap:mt,clearcoatRoughnessMap:it,dispersion:q,iridescence:tt,iridescenceMap:gt,iridescenceThicknessMap:At,sheen:$,sheenColorMap:Et,sheenRoughnessMap:vt,specularMap:Ht,specularColorMap:Nt,specularIntensityMap:Qt,transmission:_t,transmissionMap:B,thicknessMap:kt,gradientMap:Z,opaque:b.transparent===!1&&b.blending===ys&&b.alphaToCoverage===!1,alphaMap:st,alphaTest:Rt,alphaHash:Pt,combine:b.combine,mapUv:Ut&&v(b.map.channel),aoMapUv:I&&v(b.aoMap.channel),lightMapUv:zt&&v(b.lightMap.channel),bumpMapUv:rt&&v(b.bumpMap.channel),normalMapUv:ft&&v(b.normalMap.channel),displacementMapUv:lt&&v(b.displacementMap.channel),emissiveMapUv:Ot&&v(b.emissiveMap.channel),metalnessMapUv:ct&&v(b.metalnessMap.channel),roughnessMapUv:C&&v(b.roughnessMap.channel),anisotropyMapUv:xt&&v(b.anisotropyMap.channel),clearcoatMapUv:pt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:At&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(b.sheenRoughnessMap.channel),specularMapUv:Ht&&v(b.specularMap.channel),specularColorMapUv:Nt&&v(b.specularColorMap.channel),specularIntensityMapUv:Qt&&v(b.specularIntensityMap.channel),transmissionMapUv:B&&v(b.transmissionMap.channel),thicknessMapUv:kt&&v(b.thicknessMap.channel),alphaMapUv:st&&v(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ft||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!Y.attributes.uv&&(Ut||st),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ht,skinning:L.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:bt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:Ut&&b.map.isVideoTexture===!0&&de.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:Ot&&b.emissiveMap.isVideoTexture===!0&&de.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yi,flipSided:b.side===$e,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Kt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&b.extensions.multiDraw===!0||St)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=h.has(1),Re.vertexUv2s=h.has(2),Re.vertexUv3s=h.has(3),h.clear(),Re}function f(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)_.push(R),_.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(_,b),y(_,b),_.push(s.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function y(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const _=m[b.type];let R;if(_){const D=Ki[_];R=vp.clone(D.uniforms)}else R=b.uniforms;return R}function A(b,_){let R;for(let D=0,L=u.length;D<L;D++){const H=u[D];if(H.cacheKey===_){R=H,++R.usedTimes;break}}return R===void 0&&(R=new Gg(s,_,b,a),u.push(R)),R}function S(b){if(--b.usedTimes===0){const _=u.indexOf(b);u[_]=u[u.length-1],u.pop(),b.destroy()}}function k(b){c.remove(b)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:A,releaseProgram:S,releaseShaderCache:k,programs:u,dispose:P}}function Wg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function Yg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Nc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Gc(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(d,l,p,m,v,g){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:l,material:p,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},s[t]=f):(f.id=d.id,f.object=d,f.geometry=l,f.material=p,f.groupOrder=m,f.renderOrder=d.renderOrder,f.z=v,f.group=g),t++,f}function o(d,l,p,m,v,g){const f=r(d,l,p,m,v,g);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):e.push(f)}function c(d,l,p,m,v,g){const f=r(d,l,p,m,v,g);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):e.unshift(f)}function h(d,l){e.length>1&&e.sort(d||Yg),i.length>1&&i.sort(l||Nc),n.length>1&&n.sort(l||Nc)}function u(){for(let d=t,l=s.length;d<l;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:o,unshift:c,finish:u,sort:h}}function Xg(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new Gc,s.set(i,[r])):n>=a.length?(r=new Gc,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function jg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ie};break;case"SpotLight":e={position:new F,direction:new F,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function qg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let $g=0;function Zg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Qg(s){const t=new jg,e=qg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new F);const n=new F,a=new Me,r=new Me;function o(h){let u=0,d=0,l=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,M=0,y=0,x=0,A=0,S=0,k=0;h.sort(Zg);for(let b=0,_=h.length;b<_;b++){const R=h[b],D=R.color,L=R.intensity,H=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*L,d+=D.g*L,l+=D.b*L;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],L);k++}else if(R.isDirectionalLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=R.shadow.matrix,M++}i.directional[p]=O,p++}else if(R.isSpotLight){const O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(D).multiplyScalar(L),O.distance=H,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[v]=O;const K=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,K.updateMatrices(R),R.castShadow&&S++),i.spotLightMatrix[v]=K.matrix,R.castShadow){const V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=Y,x++}v++}else if(R.isRectAreaLight){const O=t.get(R);O.color.copy(D).multiplyScalar(L),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=O,g++}else if(R.isPointLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const K=R.shadow,V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=R.shadow.matrix,y++}i.point[m]=O,m++}else if(R.isHemisphereLight){const O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(L),O.groundColor.copy(R.groundColor).multiplyScalar(L),i.hemi[f]=O,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=l;const P=i.hash;(P.directionalLength!==p||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==f||P.numDirectionalShadows!==M||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==k)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+A-S,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=k,P.directionalLength=p,P.pointLength=m,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=f,P.numDirectionalShadows=M,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=k,i.version=$g++)}function c(h,u){let d=0,l=0,p=0,m=0,v=0;const g=u.matrixWorldInverse;for(let f=0,M=h.length;f<M;f++){const y=h[f];if(y.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),d++}else if(y.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const x=i.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),r.identity(),a.copy(y.matrixWorld),a.premultiply(g),r.extractRotation(a),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){const x=i.point[l];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),l++}else if(y.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function zc(s){const t=new Qg(s),e=[],i=[];function n(u){h.camera=u,e.length=0,i.length=0}function a(u){e.push(u)}function r(u){i.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function Jg(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new zc(s),t.set(n,[o])):a>=r.length?(o=new zc(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`;function iv(s,t,e){let i=new gd;const n=new jt,a=new jt,r=new Ee,o=new Ep({depthPacking:Uu}),c=new Tp,h={},u=e.maxTextureSize,d={[Ci]:$e,[$e]:Ci,[yi]:yi},l=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:tv,fragmentShader:ev}),p=l.clone();p.defines.HORIZONTAL_PASS=1;const m=new oi;m.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new me(m,l),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wh;let f=this.type;this.render=function(S,k,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const b=s.getRenderTarget(),_=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Mn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=f!==nn&&this.type===nn,H=f===nn&&this.type!==nn;for(let Y=0,O=S.length;Y<O;Y++){const K=S[Y],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);const at=V.getFrameExtents();if(n.multiply(at),a.copy(V.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(a.x=Math.floor(u/at.x),n.x=a.x*at.x,V.mapSize.x=a.x),n.y>u&&(a.y=Math.floor(u/at.y),n.y=a.y*at.y,V.mapSize.y=a.y)),V.map===null||L===!0||H===!0){const nt=this.type!==nn?{minFilter:pi,magFilter:pi}:{};V.map!==null&&V.map.dispose(),V.map=new Vn(n.x,n.y,nt),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const et=V.getViewportCount();for(let nt=0;nt<et;nt++){const bt=V.getViewport(nt);r.set(a.x*bt.x,a.y*bt.y,a.x*bt.z,a.y*bt.w),D.viewport(r),V.updateMatrices(K,nt),i=V.getFrustum(),x(k,P,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===nn&&M(V,P),V.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(b,_,R)};function M(S,k){const P=t.update(v);l.defines.VSM_SAMPLES!==S.blurSamples&&(l.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,l.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Vn(n.x,n.y)),l.uniforms.shadow_pass.value=S.map.texture,l.uniforms.resolution.value=S.mapSize,l.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(k,null,P,l,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(k,null,P,p,v,null)}function y(S,k,P,b){let _=null;const R=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)_=R;else if(_=P.isPointLight===!0?c:o,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const D=_.uuid,L=k.uuid;let H=h[D];H===void 0&&(H={},h[D]=H);let Y=H[L];Y===void 0&&(Y=_.clone(),H[L]=Y,k.addEventListener("dispose",A)),_=Y}if(_.visible=k.visible,_.wireframe=k.wireframe,b===nn?_.side=k.shadowSide!==null?k.shadowSide:k.side:_.side=k.shadowSide!==null?k.shadowSide:d[k.side],_.alphaMap=k.alphaMap,_.alphaTest=k.alphaTest,_.map=k.map,_.clipShadows=k.clipShadows,_.clippingPlanes=k.clippingPlanes,_.clipIntersection=k.clipIntersection,_.displacementMap=k.displacementMap,_.displacementScale=k.displacementScale,_.displacementBias=k.displacementBias,_.wireframeLinewidth=k.wireframeLinewidth,_.linewidth=k.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=s.properties.get(_);D.light=P}return _}function x(S,k,P,b,_){if(S.visible===!1)return;if(S.layers.test(k.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===nn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);const L=t.update(S),H=S.material;if(Array.isArray(H)){const Y=L.groups;for(let O=0,K=Y.length;O<K;O++){const V=Y[O],at=H[V.materialIndex];if(at&&at.visible){const et=y(S,at,b,_);S.onBeforeShadow(s,S,k,P,L,et,V),s.renderBufferDirect(P,null,L,et,S,V),S.onAfterShadow(s,S,k,P,L,et,V)}}}else if(H.visible){const Y=y(S,H,b,_);S.onBeforeShadow(s,S,k,P,L,Y,null),s.renderBufferDirect(P,null,L,Y,S,null),S.onAfterShadow(s,S,k,P,L,Y,null)}}const D=S.children;for(let L=0,H=D.length;L<H;L++)x(D[L],k,P,b,_)}function A(S){S.target.removeEventListener("dispose",A);for(const P in h){const b=h[P],_=S.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const nv={[So]:Eo,[To]:Ro,[Ao]:Co,[ks]:Po,[Eo]:So,[Ro]:To,[Co]:Ao,[Po]:ks};function sv(s,t){function e(){let B=!1;const kt=new Ee;let Z=null;const st=new Ee(0,0,0,0);return{setMask:function(Rt){Z!==Rt&&!B&&(s.colorMask(Rt,Rt,Rt,Rt),Z=Rt)},setLocked:function(Rt){B=Rt},setClear:function(Rt,Pt,Kt,ge,Re){Re===!0&&(Rt*=ge,Pt*=ge,Kt*=ge),kt.set(Rt,Pt,Kt,ge),st.equals(kt)===!1&&(s.clearColor(Rt,Pt,Kt,ge),st.copy(kt))},reset:function(){B=!1,Z=null,st.set(-1,0,0,0)}}}function i(){let B=!1,kt=!1,Z=null,st=null,Rt=null;return{setReversed:function(Pt){if(kt!==Pt){const Kt=t.get("EXT_clip_control");kt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);const ge=Rt;Rt=null,this.setClear(ge)}kt=Pt},getReversed:function(){return kt},setTest:function(Pt){Pt?J(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(Pt){Z!==Pt&&!B&&(s.depthMask(Pt),Z=Pt)},setFunc:function(Pt){if(kt&&(Pt=nv[Pt]),st!==Pt){switch(Pt){case So:s.depthFunc(s.NEVER);break;case Eo:s.depthFunc(s.ALWAYS);break;case To:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case Ao:s.depthFunc(s.EQUAL);break;case Po:s.depthFunc(s.GEQUAL);break;case Ro:s.depthFunc(s.GREATER);break;case Co:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=Pt}},setLocked:function(Pt){B=Pt},setClear:function(Pt){Rt!==Pt&&(kt&&(Pt=1-Pt),s.clearDepth(Pt),Rt=Pt)},reset:function(){B=!1,Z=null,st=null,Rt=null,kt=!1}}}function n(){let B=!1,kt=null,Z=null,st=null,Rt=null,Pt=null,Kt=null,ge=null,Re=null;return{setTest:function(he){B||(he?J(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(he){kt!==he&&!B&&(s.stencilMask(he),kt=he)},setFunc:function(he,li,ki){(Z!==he||st!==li||Rt!==ki)&&(s.stencilFunc(he,li,ki),Z=he,st=li,Rt=ki)},setOp:function(he,li,ki){(Pt!==he||Kt!==li||ge!==ki)&&(s.stencilOp(he,li,ki),Pt=he,Kt=li,ge=ki)},setLocked:function(he){B=he},setClear:function(he){Re!==he&&(s.clearStencil(he),Re=he)},reset:function(){B=!1,kt=null,Z=null,st=null,Rt=null,Pt=null,Kt=null,ge=null,Re=null}}}const a=new e,r=new i,o=new n,c=new WeakMap,h=new WeakMap;let u={},d={},l=new WeakMap,p=[],m=null,v=!1,g=null,f=null,M=null,y=null,x=null,A=null,S=null,k=new ie(0,0,0),P=0,b=!1,_=null,R=null,D=null,L=null,H=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,K=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=K>=2);let at=null,et={};const nt=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),It=new Ee().fromArray(nt),W=new Ee().fromArray(bt);function N(B,kt,Z,st){const Rt=new Uint8Array(4),Pt=s.createTexture();s.bindTexture(B,Pt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<Z;Kt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(kt,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(kt+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return Pt}const Q={};Q[s.TEXTURE_2D]=N(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=N(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=N(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=N(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),J(s.DEPTH_TEST),r.setFunc(ks),rt(!1),ft(Hl),J(s.CULL_FACE),I(Mn);function J(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function ht(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function wt(B,kt){return d[B]!==kt?(s.bindFramebuffer(B,kt),d[B]=kt,B===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=kt),B===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=kt),!0):!1}function St(B,kt){let Z=p,st=!1;if(B){Z=l.get(kt),Z===void 0&&(Z=[],l.set(kt,Z));const Rt=B.textures;if(Z.length!==Rt.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let Pt=0,Kt=Rt.length;Pt<Kt;Pt++)Z[Pt]=s.COLOR_ATTACHMENT0+Pt;Z.length=Rt.length,st=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,st=!0);st&&s.drawBuffers(Z)}function Ut(B){return m!==B?(s.useProgram(B),m=B,!0):!1}const Mt={[On]:s.FUNC_ADD,[hu]:s.FUNC_SUBTRACT,[du]:s.FUNC_REVERSE_SUBTRACT};Mt[uu]=s.MIN,Mt[pu]=s.MAX;const Gt={[fu]:s.ZERO,[mu]:s.ONE,[gu]:s.SRC_COLOR,[wo]:s.SRC_ALPHA,[Mu]:s.SRC_ALPHA_SATURATE,[_u]:s.DST_COLOR,[bu]:s.DST_ALPHA,[vu]:s.ONE_MINUS_SRC_COLOR,[ko]:s.ONE_MINUS_SRC_ALPHA,[yu]:s.ONE_MINUS_DST_COLOR,[xu]:s.ONE_MINUS_DST_ALPHA,[wu]:s.CONSTANT_COLOR,[ku]:s.ONE_MINUS_CONSTANT_COLOR,[Su]:s.CONSTANT_ALPHA,[Eu]:s.ONE_MINUS_CONSTANT_ALPHA};function I(B,kt,Z,st,Rt,Pt,Kt,ge,Re,he){if(B===Mn){v===!0&&(ht(s.BLEND),v=!1);return}if(v===!1&&(J(s.BLEND),v=!0),B!==cu){if(B!==g||he!==b){if((f!==On||x!==On)&&(s.blendEquation(s.FUNC_ADD),f=On,x=On),he)switch(B){case ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vl:s.blendFunc(s.ONE,s.ONE);break;case Kl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Kl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,y=null,A=null,S=null,k.set(0,0,0),P=0,g=B,b=he}return}Rt=Rt||kt,Pt=Pt||Z,Kt=Kt||st,(kt!==f||Rt!==x)&&(s.blendEquationSeparate(Mt[kt],Mt[Rt]),f=kt,x=Rt),(Z!==M||st!==y||Pt!==A||Kt!==S)&&(s.blendFuncSeparate(Gt[Z],Gt[st],Gt[Pt],Gt[Kt]),M=Z,y=st,A=Pt,S=Kt),(ge.equals(k)===!1||Re!==P)&&(s.blendColor(ge.r,ge.g,ge.b,Re),k.copy(ge),P=Re),g=B,b=!1}function zt(B,kt){B.side===yi?ht(s.CULL_FACE):J(s.CULL_FACE);let Z=B.side===$e;kt&&(Z=!Z),rt(Z),B.blending===ys&&B.transparent===!1?I(Mn):I(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),a.setMask(B.colorWrite);const st=B.stencilWrite;o.setTest(st),st&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ot(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function rt(B){_!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),_=B)}function ft(B){B!==ru?(J(s.CULL_FACE),B!==R&&(B===Hl?s.cullFace(s.BACK):B===ou?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),R=B}function lt(B){B!==D&&(O&&s.lineWidth(B),D=B)}function Ot(B,kt,Z){B?(J(s.POLYGON_OFFSET_FILL),(L!==kt||H!==Z)&&(s.polygonOffset(kt,Z),L=kt,H=Z)):ht(s.POLYGON_OFFSET_FILL)}function ct(B){B?J(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function C(B){B===void 0&&(B=s.TEXTURE0+Y-1),at!==B&&(s.activeTexture(B),at=B)}function w(B,kt,Z){Z===void 0&&(at===null?Z=s.TEXTURE0+Y-1:Z=at);let st=et[Z];st===void 0&&(st={type:void 0,texture:void 0},et[Z]=st),(st.type!==B||st.texture!==kt)&&(at!==Z&&(s.activeTexture(Z),at=Z),s.bindTexture(B,kt||Q[B]),st.type=B,st.texture=kt)}function G(){const B=et[at];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _t(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(B){It.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),It.copy(B))}function vt(B){W.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),W.copy(B))}function Ht(B,kt){let Z=h.get(kt);Z===void 0&&(Z=new WeakMap,h.set(kt,Z));let st=Z.get(B);st===void 0&&(st=s.getUniformBlockIndex(kt,B.name),Z.set(B,st))}function Nt(B,kt){const st=h.get(kt).get(B);c.get(kt)!==st&&(s.uniformBlockBinding(kt,st,B.__bindingPointIndex),c.set(kt,st))}function Qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},at=null,et={},d={},l=new WeakMap,p=[],m=null,v=!1,g=null,f=null,M=null,y=null,x=null,A=null,S=null,k=new ie(0,0,0),P=0,b=!1,_=null,R=null,D=null,L=null,H=null,It.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:J,disable:ht,bindFramebuffer:wt,drawBuffers:St,useProgram:Ut,setBlending:I,setMaterial:zt,setFlipSided:rt,setCullFace:ft,setLineWidth:lt,setPolygonOffset:Ot,setScissorTest:ct,activeTexture:C,bindTexture:w,unbindTexture:G,compressedTexImage2D:q,compressedTexImage3D:tt,texImage2D:gt,texImage3D:At,updateUBOMapping:Ht,uniformBlockBinding:Nt,texStorage2D:mt,texStorage3D:it,texSubImage2D:$,texSubImage3D:_t,compressedTexSubImage2D:xt,compressedTexSubImage3D:pt,scissor:Et,viewport:vt,reset:Qt}}function av(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new jt,u=new WeakMap;let d;const l=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return p?new OffscreenCanvas(C,w):cr("canvas")}function v(C,w,G){let q=1;const tt=ct(C);if((tt.width>G||tt.height>G)&&(q=G/Math.max(tt.width,tt.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(q*tt.width),_t=Math.floor(q*tt.height);d===void 0&&(d=m($,_t));const xt=w?m($,_t):d;return xt.width=$,xt.height=_t,xt.getContext("2d").drawImage(C,0,0,$,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+_t+")."),xt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function g(C){return C.generateMipmaps}function f(C){s.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,w,G,q,tt=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=w;if(w===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),w===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),w===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),w===s.RGBA){const _t=tt?or:de.getTransfer(q);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=_t===pe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(C,w){let G;return C?w===null||w===Hn||w===Ts?G=s.DEPTH24_STENCIL8:w===rn?G=s.DEPTH32F_STENCIL8:w===ta&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hn||w===Ts?G=s.DEPTH_COMPONENT24:w===rn?G=s.DEPTH_COMPONENT32F:w===ta&&(G=s.DEPTH_COMPONENT16),G}function A(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==pi&&C.minFilter!==Mi?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function S(C){const w=C.target;w.removeEventListener("dispose",S),P(w),w.isVideoTexture&&u.delete(w)}function k(C){const w=C.target;w.removeEventListener("dispose",k),_(w)}function P(C){const w=i.get(C);if(w.__webglInit===void 0)return;const G=C.source,q=l.get(G);if(q){const tt=q[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(C),Object.keys(q).length===0&&l.delete(G)}i.remove(C)}function b(C){const w=i.get(C);s.deleteTexture(w.__webglTexture);const G=C.source,q=l.get(G);delete q[w.__cacheKey],r.memory.textures--}function _(C){const w=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let tt=0;tt<w.__webglFramebuffer[q].length;tt++)s.deleteFramebuffer(w.__webglFramebuffer[q][tt]);else s.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)s.deleteFramebuffer(w.__webglFramebuffer[q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=C.textures;for(let q=0,tt=G.length;q<tt;q++){const $=i.get(G[q]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),r.memory.textures--),i.remove(G[q])}i.remove(C)}let R=0;function D(){R=0}function L(){const C=R;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),R+=1,C}function H(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function Y(C,w){const G=i.get(C);if(C.isVideoTexture&&lt(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(G,C,w);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function O(C,w){const G=i.get(C);if(C.version>0&&G.__version!==C.version){W(G,C,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function K(C,w){const G=i.get(C);if(C.version>0&&G.__version!==C.version){W(G,C,w);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function V(C,w){const G=i.get(C);if(C.version>0&&G.__version!==C.version){N(G,C,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}const at={[Js]:s.REPEAT,[an]:s.CLAMP_TO_EDGE,[Do]:s.MIRRORED_REPEAT},et={[pi]:s.NEAREST,[Bu]:s.NEAREST_MIPMAP_NEAREST,[la]:s.NEAREST_MIPMAP_LINEAR,[Mi]:s.LINEAR,[Tr]:s.LINEAR_MIPMAP_NEAREST,[Gn]:s.LINEAR_MIPMAP_LINEAR},nt={[zu]:s.NEVER,[Xu]:s.ALWAYS,[Hu]:s.LESS,[sd]:s.LEQUAL,[Vu]:s.EQUAL,[Yu]:s.GEQUAL,[Ku]:s.GREATER,[Wu]:s.NOTEQUAL};function bt(C,w){if(w.type===rn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Mi||w.magFilter===Tr||w.magFilter===la||w.magFilter===Gn||w.minFilter===Mi||w.minFilter===Tr||w.minFilter===la||w.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,at[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,at[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,at[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,et[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,et[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pi||w.minFilter!==la&&w.minFilter!==Gn||w.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function It(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",S));const q=w.source;let tt=l.get(q);tt===void 0&&(tt={},l.set(q,tt));const $=H(w);if($!==C.__cacheKey){tt[$]===void 0&&(tt[$]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,G=!0),tt[$].usedTimes++;const _t=tt[C.__cacheKey];_t!==void 0&&(tt[C.__cacheKey].usedTimes--,_t.usedTimes===0&&b(w)),C.__cacheKey=$,C.__webglTexture=tt[$].texture}return G}function W(C,w,G){let q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=s.TEXTURE_3D);const tt=It(C,w),$=w.source;e.bindTexture(q,C.__webglTexture,s.TEXTURE0+G);const _t=i.get($);if($.version!==_t.__version||tt===!0){e.activeTexture(s.TEXTURE0+G);const xt=de.getPrimaries(de.workingColorSpace),pt=w.colorSpace===yn?null:de.getPrimaries(w.colorSpace),mt=w.colorSpace===yn||xt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let it=v(w.image,!1,n.maxTextureSize);it=Ot(w,it);const gt=a.convert(w.format,w.colorSpace),At=a.convert(w.type);let Et=y(w.internalFormat,gt,At,w.colorSpace,w.isVideoTexture);bt(q,w);let vt;const Ht=w.mipmaps,Nt=w.isVideoTexture!==!0,Qt=_t.__version===void 0||tt===!0,B=$.dataReady,kt=A(w,it);if(w.isDepthTexture)Et=x(w.format===As,w.type),Qt&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,Et,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Et,it.width,it.height,0,gt,At,null));else if(w.isDataTexture)if(Ht.length>0){Nt&&Qt&&e.texStorage2D(s.TEXTURE_2D,kt,Et,Ht[0].width,Ht[0].height);for(let Z=0,st=Ht.length;Z<st;Z++)vt=Ht[Z],Nt?B&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,vt.width,vt.height,gt,At,vt.data):e.texImage2D(s.TEXTURE_2D,Z,Et,vt.width,vt.height,0,gt,At,vt.data);w.generateMipmaps=!1}else Nt?(Qt&&e.texStorage2D(s.TEXTURE_2D,kt,Et,it.width,it.height),B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,gt,At,it.data)):e.texImage2D(s.TEXTURE_2D,0,Et,it.width,it.height,0,gt,At,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Nt&&Qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,Et,Ht[0].width,Ht[0].height,it.depth);for(let Z=0,st=Ht.length;Z<st;Z++)if(vt=Ht[Z],w.format!==wi)if(gt!==null)if(Nt){if(B)if(w.layerUpdates.size>0){const Rt=vc(vt.width,vt.height,w.format,w.type);for(const Pt of w.layerUpdates){const Kt=vt.data.subarray(Pt*Rt/vt.data.BYTES_PER_ELEMENT,(Pt+1)*Rt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,Pt,vt.width,vt.height,1,gt,Kt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,it.depth,gt,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Et,vt.width,vt.height,it.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,it.depth,gt,At,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,Et,vt.width,vt.height,it.depth,0,gt,At,vt.data)}else{Nt&&Qt&&e.texStorage2D(s.TEXTURE_2D,kt,Et,Ht[0].width,Ht[0].height);for(let Z=0,st=Ht.length;Z<st;Z++)vt=Ht[Z],w.format!==wi?gt!==null?Nt?B&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,Et,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?B&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,vt.width,vt.height,gt,At,vt.data):e.texImage2D(s.TEXTURE_2D,Z,Et,vt.width,vt.height,0,gt,At,vt.data)}else if(w.isDataArrayTexture)if(Nt){if(Qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,Et,it.width,it.height,it.depth),B)if(w.layerUpdates.size>0){const Z=vc(it.width,it.height,w.format,w.type);for(const st of w.layerUpdates){const Rt=it.data.subarray(st*Z/it.data.BYTES_PER_ELEMENT,(st+1)*Z/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,it.width,it.height,1,gt,At,Rt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,At,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Et,it.width,it.height,it.depth,0,gt,At,it.data);else if(w.isData3DTexture)Nt?(Qt&&e.texStorage3D(s.TEXTURE_3D,kt,Et,it.width,it.height,it.depth),B&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,At,it.data)):e.texImage3D(s.TEXTURE_3D,0,Et,it.width,it.height,it.depth,0,gt,At,it.data);else if(w.isFramebufferTexture){if(Qt)if(Nt)e.texStorage2D(s.TEXTURE_2D,kt,Et,it.width,it.height);else{let Z=it.width,st=it.height;for(let Rt=0;Rt<kt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,Et,Z,st,0,gt,At,null),Z>>=1,st>>=1}}else if(Ht.length>0){if(Nt&&Qt){const Z=ct(Ht[0]);e.texStorage2D(s.TEXTURE_2D,kt,Et,Z.width,Z.height)}for(let Z=0,st=Ht.length;Z<st;Z++)vt=Ht[Z],Nt?B&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,gt,At,vt):e.texImage2D(s.TEXTURE_2D,Z,Et,gt,At,vt);w.generateMipmaps=!1}else if(Nt){if(Qt){const Z=ct(it);e.texStorage2D(s.TEXTURE_2D,kt,Et,Z.width,Z.height)}B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,At,it)}else e.texImage2D(s.TEXTURE_2D,0,Et,gt,At,it);g(w)&&f(q),_t.__version=$.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function N(C,w,G){if(w.image.length!==6)return;const q=It(C,w),tt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);const $=i.get(tt);if(tt.version!==$.__version||q===!0){e.activeTexture(s.TEXTURE0+G);const _t=de.getPrimaries(de.workingColorSpace),xt=w.colorSpace===yn?null:de.getPrimaries(w.colorSpace),pt=w.colorSpace===yn||_t===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const mt=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,gt=[];for(let st=0;st<6;st++)!mt&&!it?gt[st]=v(w.image[st],!0,n.maxCubemapSize):gt[st]=it?w.image[st].image:w.image[st],gt[st]=Ot(w,gt[st]);const At=gt[0],Et=a.convert(w.format,w.colorSpace),vt=a.convert(w.type),Ht=y(w.internalFormat,Et,vt,w.colorSpace),Nt=w.isVideoTexture!==!0,Qt=$.__version===void 0||q===!0,B=tt.dataReady;let kt=A(w,At);bt(s.TEXTURE_CUBE_MAP,w);let Z;if(mt){Nt&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,Ht,At.width,At.height);for(let st=0;st<6;st++){Z=gt[st].mipmaps;for(let Rt=0;Rt<Z.length;Rt++){const Pt=Z[Rt];w.format!==wi?Et!==null?Nt?B&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,0,0,Pt.width,Pt.height,Et,Pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,Ht,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,0,0,Pt.width,Pt.height,Et,vt,Pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,Ht,Pt.width,Pt.height,0,Et,vt,Pt.data)}}}else{if(Z=w.mipmaps,Nt&&Qt){Z.length>0&&kt++;const st=ct(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,Ht,st.width,st.height)}for(let st=0;st<6;st++)if(it){Nt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,gt[st].width,gt[st].height,Et,vt,gt[st].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ht,gt[st].width,gt[st].height,0,Et,vt,gt[st].data);for(let Rt=0;Rt<Z.length;Rt++){const Kt=Z[Rt].image[st].image;Nt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,0,0,Kt.width,Kt.height,Et,vt,Kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,Ht,Kt.width,Kt.height,0,Et,vt,Kt.data)}}else{Nt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Et,vt,gt[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ht,Et,vt,gt[st]);for(let Rt=0;Rt<Z.length;Rt++){const Pt=Z[Rt];Nt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,0,0,Et,vt,Pt.image[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,Ht,Et,vt,Pt.image[st])}}}g(w)&&f(s.TEXTURE_CUBE_MAP),$.__version=tt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Q(C,w,G,q,tt,$){const _t=a.convert(G.format,G.colorSpace),xt=a.convert(G.type),pt=y(G.internalFormat,_t,xt,G.colorSpace),mt=i.get(w),it=i.get(G);if(it.__renderTarget=w,!mt.__hasExternalTextures){const gt=Math.max(1,w.width>>$),At=Math.max(1,w.height>>$);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,pt,gt,At,w.depth,0,_t,xt,null):e.texImage2D(tt,$,pt,gt,At,0,_t,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ft(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,tt,it.__webglTexture,0,rt(w)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,tt,it.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function J(C,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){const q=w.depthTexture,tt=q&&q.isDepthTexture?q.type:null,$=x(w.stencilBuffer,tt),_t=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=rt(w);ft(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,$,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,$,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,$,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,C)}else{const q=w.textures;for(let tt=0;tt<q.length;tt++){const $=q[tt],_t=a.convert($.format,$.colorSpace),xt=a.convert($.type),pt=y($.internalFormat,_t,xt,$.colorSpace),mt=rt(w);G&&ft(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,pt,w.width,w.height):ft(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,pt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,pt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y(w.depthTexture,0);const tt=q.__webglTexture,$=rt(w);if(w.depthTexture.format===Ms)ft(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(w.depthTexture.format===As)ft(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function wt(C){const w=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",tt)};q.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=q}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ht(w.__webglFramebuffer,C)}else if(G){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=s.createRenderbuffer(),J(w.__webglDepthbuffer[q],C,!1);else{const tt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),J(w.__webglDepthbuffer,C,!1);else{const q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(C,w,G){const q=i.get(C);w!==void 0&&Q(q.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&wt(C)}function Ut(C){const w=C.texture,G=i.get(C),q=i.get(w);C.addEventListener("dispose",k);const tt=C.textures,$=C.isWebGLCubeRenderTarget===!0,_t=tt.length>1;if(_t||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=w.version,r.memory.textures++),$){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let pt=0;pt<w.mipmaps.length;pt++)G.__webglFramebuffer[xt][pt]=s.createFramebuffer()}else G.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<w.mipmaps.length;xt++)G.__webglFramebuffer[xt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(_t)for(let xt=0,pt=tt.length;xt<pt;xt++){const mt=i.get(tt[xt]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),r.memory.textures++)}if(C.samples>0&&ft(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<tt.length;xt++){const pt=tt[xt];G.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);const mt=a.convert(pt.format,pt.colorSpace),it=a.convert(pt.type),gt=y(pt.internalFormat,mt,it,pt.colorSpace,C.isXRRenderTarget===!0),At=rt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,gt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),J(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),bt(s.TEXTURE_CUBE_MAP,w);for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)Q(G.__webglFramebuffer[xt][pt],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,pt);else Q(G.__webglFramebuffer[xt],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(w)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let xt=0,pt=tt.length;xt<pt;xt++){const mt=tt[xt],it=i.get(mt);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),bt(s.TEXTURE_2D,mt),Q(G.__webglFramebuffer,C,mt,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,0),g(mt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,q.__webglTexture),bt(xt,w),w.mipmaps&&w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)Q(G.__webglFramebuffer[pt],C,w,s.COLOR_ATTACHMENT0,xt,pt);else Q(G.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,xt,0);g(w)&&f(xt),e.unbindTexture()}C.depthBuffer&&wt(C)}function Mt(C){const w=C.textures;for(let G=0,q=w.length;G<q;G++){const tt=w[G];if(g(tt)){const $=M(C),_t=i.get(tt).__webglTexture;e.bindTexture($,_t),f($),e.unbindTexture()}}}const Gt=[],I=[];function zt(C){if(C.samples>0){if(ft(C)===!1){const w=C.textures,G=C.width,q=C.height;let tt=s.COLOR_BUFFER_BIT;const $=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=i.get(C),xt=w.length>1;if(xt)for(let pt=0;pt<w.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let pt=0;pt<w.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),xt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);const mt=i.get(w[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,mt,0)}s.blitFramebuffer(0,0,G,q,0,0,G,q,tt,s.NEAREST),c===!0&&(Gt.length=0,I.length=0,Gt.push(s.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Gt.push($),I.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let pt=0;pt<w.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);const mt=i.get(w[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function rt(C){return Math.min(n.maxSamples,C.samples)}function ft(C){const w=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(C){const w=r.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Ot(C,w){const G=C.colorSpace,q=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Ps&&G!==yn&&(de.getTransfer(G)===pe?(q!==wi||tt!==hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=Y,this.setTexture2DArray=O,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=St,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ft}function rv(s,t){function e(i,n=yn){let a;const r=de.getTransfer(n);if(i===hn)return s.UNSIGNED_BYTE;if(i===yl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return s.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return s.BYTE;if(i===qh)return s.SHORT;if(i===ta)return s.UNSIGNED_SHORT;if(i===_l)return s.INT;if(i===Hn)return s.UNSIGNED_INT;if(i===rn)return s.FLOAT;if(i===na)return s.HALF_FLOAT;if(i===Zh)return s.ALPHA;if(i===Qh)return s.RGB;if(i===wi)return s.RGBA;if(i===Jh)return s.LUMINANCE;if(i===td)return s.LUMINANCE_ALPHA;if(i===Ms)return s.DEPTH_COMPONENT;if(i===As)return s.DEPTH_STENCIL;if(i===ed)return s.RED;if(i===wl)return s.RED_INTEGER;if(i===id)return s.RG;if(i===kl)return s.RG_INTEGER;if(i===Sl)return s.RGBA_INTEGER;if(i===Qa||i===Ja||i===tr||i===er)if(r===pe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Qa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===er)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Qa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===er)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fo||i===Bo||i===Oo||i===Uo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Fo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===No||i===Go||i===zo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===No||i===Go)return r===pe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===zo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ho||i===Vo||i===Ko||i===Wo||i===Yo||i===Xo||i===jo||i===qo||i===$o||i===Zo||i===Qo||i===Jo||i===tl||i===el)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ho)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ko)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$o)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tl)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===el)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ir||i===il||i===nl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===ir)return r===pe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===il)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nd||i===sl||i===al||i===rl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===ir)return a.COMPRESSED_RED_RGTC1_EXT;if(i===sl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===al)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const ov={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),f=this._getHandJoint(h,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],l=u.position.distanceTo(d.position),p=.02,m=.005;h.inputState.pinching&&l>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&l<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ov)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`;class hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new ri,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Yi({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new yr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dv extends Kn{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",c=1,h=null,u=null,d=null,l=null,p=null,m=null;const v=new hv,g=e.getContextAttributes();let f=null,M=null;const y=[],x=[],A=new jt;let S=null;const k=new Pi;k.viewport=new Ee;const P=new Pi;P.viewport=new Ee;const b=[k,P],_=new Pp;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let N=y[W];return N===void 0&&(N=new io,y[W]=N),N.getTargetRaySpace()},this.getControllerGrip=function(W){let N=y[W];return N===void 0&&(N=new io,y[W]=N),N.getGripSpace()},this.getHand=function(W){let N=y[W];return N===void 0&&(N=new io,y[W]=N),N.getHandSpace()};function L(W){const N=x.indexOf(W.inputSource);if(N===-1)return;const Q=y[N];Q!==void 0&&(Q.update(W.inputSource,W.frame,h||r),Q.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",Y);for(let W=0;W<y.length;W++){const N=x[W];N!==null&&(x[W]=null,y[W].disconnect(N))}R=null,D=null,v.reset(),t.setRenderTarget(f),p=null,l=null,d=null,n=null,M=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return l!==null?l:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(f=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",H),n.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let Q=null,J=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?As:Ms,J=g.stencil?Ts:Hn);const wt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:a};d=new XRWebGLBinding(n,e),l=d.createProjectionLayer(wt),n.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),M=new Vn(l.textureWidth,l.textureHeight,{format:wi,type:hn,depthTexture:new vd(l.textureWidth,l.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}else{const Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,e,Q),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Vn(p.framebufferWidth,p.framebufferHeight,{format:wi,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,r=await n.requestReferenceSpace(o),It.setContext(n),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(W){for(let N=0;N<W.removed.length;N++){const Q=W.removed[N],J=x.indexOf(Q);J>=0&&(x[J]=null,y[J].disconnect(Q))}for(let N=0;N<W.added.length;N++){const Q=W.added[N];let J=x.indexOf(Q);if(J===-1){for(let wt=0;wt<y.length;wt++)if(wt>=x.length){x.push(Q),J=wt;break}else if(x[wt]===null){x[wt]=Q,J=wt;break}if(J===-1)break}const ht=y[J];ht&&ht.connect(Q)}}const O=new F,K=new F;function V(W,N,Q){O.setFromMatrixPosition(N.matrixWorld),K.setFromMatrixPosition(Q.matrixWorld);const J=O.distanceTo(K),ht=N.projectionMatrix.elements,wt=Q.projectionMatrix.elements,St=ht[14]/(ht[10]-1),Ut=ht[14]/(ht[10]+1),Mt=(ht[9]+1)/ht[5],Gt=(ht[9]-1)/ht[5],I=(ht[8]-1)/ht[0],zt=(wt[8]+1)/wt[0],rt=St*I,ft=St*zt,lt=J/(-I+zt),Ot=lt*-I;if(N.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ot),W.translateZ(lt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ht[10]===-1)W.projectionMatrix.copy(N.projectionMatrix),W.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{const ct=St+lt,C=Ut+lt,w=rt-Ot,G=ft+(J-Ot),q=Mt*Ut/C*ct,tt=Gt*Ut/C*ct;W.projectionMatrix.makePerspective(w,G,q,tt,ct,C),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function at(W,N){N===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(N.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let N=W.near,Q=W.far;v.texture!==null&&(v.depthNear>0&&(N=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),_.near=P.near=k.near=N,_.far=P.far=k.far=Q,(R!==_.near||D!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,D=_.far),k.layers.mask=W.layers.mask|2,P.layers.mask=W.layers.mask|4,_.layers.mask=k.layers.mask|P.layers.mask;const J=W.parent,ht=_.cameras;at(_,J);for(let wt=0;wt<ht.length;wt++)at(ht[wt],J);ht.length===2?V(_,k,P):_.projectionMatrix.copy(k.projectionMatrix),et(W,_,J)};function et(W,N,Q){Q===null?W.matrix.copy(N.matrixWorld):(W.matrix.copy(Q.matrixWorld),W.matrix.invert(),W.matrix.multiply(N.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(N.projectionMatrix),W.projectionMatrixInverse.copy(N.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ol*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(l===null&&p===null))return c},this.setFoveation=function(W){c=W,l!==null&&(l.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let nt=null;function bt(W,N){if(u=N.getViewerPose(h||r),m=N,u!==null){const Q=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let J=!1;Q.length!==_.cameras.length&&(_.cameras.length=0,J=!0);for(let wt=0;wt<Q.length;wt++){const St=Q[wt];let Ut=null;if(p!==null)Ut=p.getViewport(St);else{const Gt=d.getViewSubImage(l,St);Ut=Gt.viewport,wt===0&&(t.setRenderTargetTextures(M,Gt.colorTexture,l.ignoreDepthValues?void 0:Gt.depthStencilTexture),t.setRenderTarget(M))}let Mt=b[wt];Mt===void 0&&(Mt=new Pi,Mt.layers.enable(wt),Mt.viewport=new Ee,b[wt]=Mt),Mt.matrix.fromArray(St.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(St.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),wt===0&&(_.matrix.copy(Mt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),J===!0&&_.cameras.push(Mt)}const ht=n.enabledFeatures;if(ht&&ht.includes("depth-sensing")){const wt=d.getDepthInformation(Q[0]);wt&&wt.isValid&&wt.texture&&v.init(t,wt,n.renderState)}}for(let Q=0;Q<y.length;Q++){const J=x[Q],ht=y[Q];J!==null&&ht!==void 0&&ht.update(J,N,h||r)}nt&&nt(W,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),m=null}const It=new bd;It.setAnimationLoop(bt),this.setAnimationLoop=function(W){nt=W},this.dispose=function(){}}}const In=new Ve,uv=new Me;function pv(s,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,ud(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function n(g,f,M,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(g,f):f.isMeshToonMaterial?(a(g,f),d(g,f)):f.isMeshPhongMaterial?(a(g,f),u(g,f)):f.isMeshStandardMaterial?(a(g,f),l(g,f),f.isMeshPhysicalMaterial&&p(g,f,x)):f.isMeshMatcapMaterial?(a(g,f),m(g,f)):f.isMeshDepthMaterial?a(g,f):f.isMeshDistanceMaterial?(a(g,f),v(g,f)):f.isMeshNormalMaterial?a(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,M,y):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===$e&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===$e&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const M=t.get(f),y=M.envMap,x=M.envMapRotation;y&&(g.envMap.value=y,In.copy(x),In.x*=-1,In.y*=-1,In.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(In.y*=-1,In.z*=-1),g.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(In)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,M,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=y*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function l(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,M){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$e&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){const M=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function fv(s,t,e,i){let n={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const x=y.program;i.uniformBlockBinding(M,x)}function h(M,y){let x=n[M.id];x===void 0&&(m(M),x=u(M),n[M.id]=x,M.addEventListener("dispose",g));const A=y.program;i.updateUBOMapping(M,A);const S=t.render.frame;a[M.id]!==S&&(l(M),a[M.id]=S)}function u(M){const y=d();M.__bindingPointIndex=y;const x=s.createBuffer(),A=M.__size,S=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,A,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function d(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(M){const y=n[M.id],x=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,k=x.length;S<k;S++){const P=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,_=P.length;b<_;b++){const R=P[b];if(p(R,S,b,A)===!0){const D=R.__offset,L=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let Y=0;Y<L.length;Y++){const O=L[Y],K=v(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,D+H,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,y,x,A){const S=M.value,k=y+"_"+x;if(A[k]===void 0)return typeof S=="number"||typeof S=="boolean"?A[k]=S:A[k]=S.clone(),!0;{const P=A[k];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return A[k]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function m(M){const y=M.uniforms;let x=0;const A=16;for(let k=0,P=y.length;k<P;k++){const b=Array.isArray(y[k])?y[k]:[y[k]];for(let _=0,R=b.length;_<R;_++){const D=b[_],L=Array.isArray(D.value)?D.value:[D.value];for(let H=0,Y=L.length;H<Y;H++){const O=L[H],K=v(O),V=x%A,at=V%K.boundary,et=V+at;x+=at,et!==0&&A-et<K.storage&&(x+=A-et),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=K.storage}}}const S=x%A;return S>0&&(x+=A-S),M.__size=x,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function f(){for(const M in n)s.deleteBuffer(n[M]);r=[],n={},a={}}return{bind:c,update:h,dispose:f}}class mv{constructor(t={}){const{canvas:e=$u(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,f=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xi,this.toneMapping=wn,this.toneMappingExposure=1;const x=this;let A=!1,S=0,k=0,P=null,b=-1,_=null;const R=new Ee,D=new Ee;let L=null;const H=new ie(0);let Y=0,O=e.width,K=e.height,V=1,at=null,et=null;const nt=new Ee(0,0,O,K),bt=new Ee(0,0,O,K);let It=!1;const W=new gd;let N=!1,Q=!1;this.transmissionResolutionScale=1;const J=new Me,ht=new Me,wt=new F,St=new Ee,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function Gt(){return P===null?V:1}let I=i;function zt(T,U){return e.getContext(T,U)}try{const T={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xl}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),I===null){const U="webgl2";if(I=zt(U,T),I===null)throw zt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,ft,lt,Ot,ct,C,w,G,q,tt,$,_t,xt,pt,mt,it,gt,At,Et,vt,Ht,Nt,Qt,B;function kt(){rt=new k0(I),rt.init(),Nt=new rv(I,rt),ft=new b0(I,rt,t,Nt),lt=new sv(I,rt),ft.reverseDepthBuffer&&l&&lt.buffers.depth.setReversed(!0),Ot=new T0(I),ct=new Wg,C=new av(I,rt,lt,ct,ft,Nt,Ot),w=new _0(x),G=new w0(x),q=new Lp(I),Qt=new g0(I,q),tt=new S0(I,q,Ot,Qt),$=new P0(I,tt,q,Ot),Et=new A0(I,ft,C),it=new x0(ct),_t=new Kg(x,w,G,rt,ft,Qt,it),xt=new pv(x,ct),pt=new Xg,mt=new Jg(rt),At=new m0(x,w,G,lt,$,p,c),gt=new iv(x,$,ft),B=new fv(I,Ot,ft,lt),vt=new v0(I,rt,Ot),Ht=new E0(I,rt,Ot),Ot.programs=_t.programs,x.capabilities=ft,x.extensions=rt,x.properties=ct,x.renderLists=pt,x.shadowMap=gt,x.state=lt,x.info=Ot}kt();const Z=new dv(x,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(O,K,!1))},this.getSize=function(T){return T.set(O,K)},this.setSize=function(T,U,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,K=U,e.width=Math.floor(T*V),e.height=Math.floor(U*V),X===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(O*V,K*V).floor()},this.setDrawingBufferSize=function(T,U,X){O=T,K=U,V=X,e.width=Math.floor(T*X),e.height=Math.floor(U*X),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(nt)},this.setViewport=function(T,U,X,j){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,U,X,j),lt.viewport(R.copy(nt).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(bt)},this.setScissor=function(T,U,X,j){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,U,X,j),lt.scissor(D.copy(bt).multiplyScalar(V).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(T){lt.setScissorTest(It=T)},this.setOpaqueSort=function(T){at=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(T=!0,U=!0,X=!0){let j=0;if(T){let z=!1;if(P!==null){const ot=P.texture.format;z=ot===Sl||ot===kl||ot===wl}if(z){const ot=P.texture.type,yt=ot===hn||ot===Hn||ot===ta||ot===Ts||ot===yl||ot===Ml,ut=At.getClearColor(),dt=At.getClearAlpha(),Ct=ut.r,Bt=ut.g,Lt=ut.b;yt?(m[0]=Ct,m[1]=Bt,m[2]=Lt,m[3]=dt,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=Ct,v[1]=Bt,v[2]=Lt,v[3]=dt,I.clearBufferiv(I.COLOR,0,v))}else j|=I.COLOR_BUFFER_BIT}U&&(j|=I.DEPTH_BUFFER_BIT),X&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),At.dispose(),pt.dispose(),mt.dispose(),ct.dispose(),w.dispose(),G.dispose(),$.dispose(),Qt.dispose(),B.dispose(),_t.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Is),Z.removeEventListener("sessionend",oe),Vt.stop()};function st(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=Ot.autoReset,U=gt.enabled,X=gt.autoUpdate,j=gt.needsUpdate,z=gt.type;kt(),Ot.autoReset=T,gt.enabled=U,gt.autoUpdate=X,gt.needsUpdate=j,gt.type=z}function Pt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Kt(T){const U=T.target;U.removeEventListener("dispose",Kt),ge(U)}function ge(T){Re(T),ct.remove(T)}function Re(T){const U=ct.get(T).programs;U!==void 0&&(U.forEach(function(X){_t.releaseProgram(X)}),T.isShaderMaterial&&_t.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,X,j,z,ot){U===null&&(U=Ut);const yt=z.isMesh&&z.matrixWorld.determinant()<0,ut=_e(T,U,X,j,z);lt.setMaterial(j,yt);let dt=X.index,Ct=1;if(j.wireframe===!0){if(dt=tt.getWireframeAttribute(X),dt===void 0)return;Ct=2}const Bt=X.drawRange,Lt=X.attributes.position;let Yt=Bt.start*Ct,ne=(Bt.start+Bt.count)*Ct;ot!==null&&(Yt=Math.max(Yt,ot.start*Ct),ne=Math.min(ne,(ot.start+ot.count)*Ct)),dt!==null?(Yt=Math.max(Yt,0),ne=Math.min(ne,dt.count)):Lt!=null&&(Yt=Math.max(Yt,0),ne=Math.min(ne,Lt.count));const se=ne-Yt;if(se<0||se===1/0)return;Qt.setup(z,j,ut,X,dt);let Jt,Wt=vt;if(dt!==null&&(Jt=q.get(dt),Wt=Ht,Wt.setIndex(Jt)),z.isMesh)j.wireframe===!0?(lt.setLineWidth(j.wireframeLinewidth*Gt()),Wt.setMode(I.LINES)):Wt.setMode(I.TRIANGLES);else if(z.isLine){let Ft=j.linewidth;Ft===void 0&&(Ft=1),lt.setLineWidth(Ft*Gt()),z.isLineSegments?Wt.setMode(I.LINES):z.isLineLoop?Wt.setMode(I.LINE_LOOP):Wt.setMode(I.LINE_STRIP)}else z.isPoints?Wt.setMode(I.POINTS):z.isSprite&&Wt.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Wt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Wt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ft=z._multiDrawStarts,ue=z._multiDrawCounts,te=z._multiDrawCount,Ke=dt?q.get(dt).bytesPerElement:1,dn=ct.get(j).currentProgram.getUniforms();for(let Qe=0;Qe<te;Qe++)dn.setValue(I,"_gl_DrawID",Qe),Wt.render(Ft[Qe]/Ke,ue[Qe])}else if(z.isInstancedMesh)Wt.renderInstances(Yt,se,z.count);else if(X.isInstancedBufferGeometry){const Ft=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ue=Math.min(X.instanceCount,Ft);Wt.renderInstances(Yt,se,ue)}else Wt.render(Yt,se)};function he(T,U,X){T.transparent===!0&&T.side===yi&&T.forceSinglePass===!1?(T.side=$e,T.needsUpdate=!0,Ze(T,U,X),T.side=Ci,T.needsUpdate=!0,Ze(T,U,X),T.side=yi):Ze(T,U,X)}this.compile=function(T,U,X=null){X===null&&(X=T),f=mt.get(X),f.init(U),y.push(f),X.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),T!==X&&T.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const j=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ot=z.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){const ut=ot[yt];he(ut,X,z),j.add(ut)}else he(ot,X,z),j.add(ot)}),y.pop(),f=null,j},this.compileAsync=function(T,U,X=null){const j=this.compile(T,U,X);return new Promise(z=>{function ot(){if(j.forEach(function(yt){ct.get(yt).currentProgram.isReady()&&j.delete(yt)}),j.size===0){z(T);return}setTimeout(ot,10)}rt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let li=null;function ki(T){li&&li(T)}function Is(){Vt.stop()}function oe(){Vt.start()}const Vt=new bd;Vt.setAnimationLoop(ki),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(T){li=T,Z.setAnimationLoop(T),T===null?Vt.stop():Vt.start()},Z.addEventListener("sessionstart",Is),Z.addEventListener("sessionend",oe),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(U),U=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,U,P),f=mt.get(T,y.length),f.init(U),y.push(f),ht.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),W.setFromProjectionMatrix(ht),Q=this.localClippingEnabled,N=it.init(this.clippingPlanes,Q),g=pt.get(T,M.length),g.init(),M.push(g),Z.enabled===!0&&Z.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&le(ot,U,-1/0,x.sortObjects)}le(T,U,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(at,et),Mt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Mt&&At.addToRenderList(g,T),this.info.render.frame++,N===!0&&it.beginShadows();const X=f.state.shadowsArray;gt.render(X,T,U),N===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,z=g.transmissive;if(f.setupLights(),U.isArrayCamera){const ot=U.cameras;if(z.length>0)for(let yt=0,ut=ot.length;yt<ut;yt++){const dt=ot[yt];Ne(j,z,T,dt)}Mt&&At.render(T);for(let yt=0,ut=ot.length;yt<ut;yt++){const dt=ot[yt];Zt(g,T,dt,dt.viewport)}}else z.length>0&&Ne(j,z,T,U),Mt&&At.render(T),Zt(g,T,U);P!==null&&k===0&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(x,T,U),Qt.resetDefaultState(),b=-1,_=null,y.pop(),y.length>0?(f=y[y.length-1],N===!0&&it.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function le(T,U,X,j){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){j&&St.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ht);const yt=$.update(T),ut=T.material;ut.visible&&g.push(T,yt,ut,X,St.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){const yt=$.update(T),ut=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),St.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),St.copy(yt.boundingSphere.center)),St.applyMatrix4(T.matrixWorld).applyMatrix4(ht)),Array.isArray(ut)){const dt=yt.groups;for(let Ct=0,Bt=dt.length;Ct<Bt;Ct++){const Lt=dt[Ct],Yt=ut[Lt.materialIndex];Yt&&Yt.visible&&g.push(T,yt,Yt,X,St.z,Lt)}}else ut.visible&&g.push(T,yt,ut,X,St.z,null)}}const ot=T.children;for(let yt=0,ut=ot.length;yt<ut;yt++)le(ot[yt],U,X,j)}function Zt(T,U,X,j){const z=T.opaque,ot=T.transmissive,yt=T.transparent;f.setupLightsView(X),N===!0&&it.setGlobalState(x.clippingPlanes,X),j&&lt.viewport(R.copy(j)),z.length>0&&Fe(z,U,X),ot.length>0&&Fe(ot,U,X),yt.length>0&&Fe(yt,U,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ne(T,U,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new Vn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?na:hn,minFilter:Gn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const ot=f.state.transmissionRenderTarget[j.id],yt=j.viewport||R;ot.setSize(yt.z*x.transmissionResolutionScale,yt.w*x.transmissionResolutionScale);const ut=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(H),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),Mt&&At.render(X);const dt=x.toneMapping;x.toneMapping=wn;const Ct=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),N===!0&&it.setGlobalState(x.clippingPlanes,j),Fe(T,X,j),C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Lt=0,Yt=U.length;Lt<Yt;Lt++){const ne=U[Lt],se=ne.object,Jt=ne.geometry,Wt=ne.material,Ft=ne.group;if(Wt.side===yi&&se.layers.test(j.layers)){const ue=Wt.side;Wt.side=$e,Wt.needsUpdate=!0,ve(se,X,j,Jt,Wt,Ft),Wt.side=ue,Wt.needsUpdate=!0,Bt=!0}}Bt===!0&&(C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot))}x.setRenderTarget(ut),x.setClearColor(H,Y),Ct!==void 0&&(j.viewport=Ct),x.toneMapping=dt}function Fe(T,U,X){const j=U.isScene===!0?U.overrideMaterial:null;for(let z=0,ot=T.length;z<ot;z++){const yt=T[z],ut=yt.object,dt=yt.geometry,Ct=j===null?yt.material:j,Bt=yt.group;ut.layers.test(X.layers)&&ve(ut,U,X,dt,Ct,Bt)}}function ve(T,U,X,j,z,ot){T.onBeforeRender(x,U,X,j,z,ot),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(x,U,X,j,T,ot),z.transparent===!0&&z.side===yi&&z.forceSinglePass===!1?(z.side=$e,z.needsUpdate=!0,x.renderBufferDirect(X,U,j,z,T,ot),z.side=Ci,z.needsUpdate=!0,x.renderBufferDirect(X,U,j,z,T,ot),z.side=yi):x.renderBufferDirect(X,U,j,z,T,ot),T.onAfterRender(x,U,X,j,z,ot)}function Ze(T,U,X){U.isScene!==!0&&(U=Ut);const j=ct.get(T),z=f.state.lights,ot=f.state.shadowsArray,yt=z.state.version,ut=_t.getParameters(T,z.state,ot,U,X),dt=_t.getProgramCacheKey(ut);let Ct=j.programs;j.environment=T.isMeshStandardMaterial?U.environment:null,j.fog=U.fog,j.envMap=(T.isMeshStandardMaterial?G:w).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ct===void 0&&(T.addEventListener("dispose",Kt),Ct=new Map,j.programs=Ct);let Bt=Ct.get(dt);if(Bt!==void 0){if(j.currentProgram===Bt&&j.lightsStateVersion===yt)return Ge(T,ut),Bt}else ut.uniforms=_t.getUniforms(T),T.onBeforeCompile(ut,x),Bt=_t.acquireProgram(ut,dt),Ct.set(dt,Bt),j.uniforms=ut.uniforms;const Lt=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=it.uniform),Ge(T,ut),j.needsLights=ke(T),j.lightsStateVersion=yt,j.needsLights&&(Lt.ambientLightColor.value=z.state.ambient,Lt.lightProbe.value=z.state.probe,Lt.directionalLights.value=z.state.directional,Lt.directionalLightShadows.value=z.state.directionalShadow,Lt.spotLights.value=z.state.spot,Lt.spotLightShadows.value=z.state.spotShadow,Lt.rectAreaLights.value=z.state.rectArea,Lt.ltc_1.value=z.state.rectAreaLTC1,Lt.ltc_2.value=z.state.rectAreaLTC2,Lt.pointLights.value=z.state.point,Lt.pointLightShadows.value=z.state.pointShadow,Lt.hemisphereLights.value=z.state.hemi,Lt.directionalShadowMap.value=z.state.directionalShadowMap,Lt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Lt.spotShadowMap.value=z.state.spotShadowMap,Lt.spotLightMatrix.value=z.state.spotLightMatrix,Lt.spotLightMap.value=z.state.spotLightMap,Lt.pointShadowMap.value=z.state.pointShadowMap,Lt.pointShadowMatrix.value=z.state.pointShadowMatrix),j.currentProgram=Bt,j.uniformsList=null,Bt}function xe(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=sr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Ge(T,U){const X=ct.get(T);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function _e(T,U,X,j,z){U.isScene!==!0&&(U=Ut),C.resetTextureUnits();const ot=U.fog,yt=j.isMeshStandardMaterial?U.environment:null,ut=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ps,dt=(j.isMeshStandardMaterial?G:w).get(j.envMap||yt),Ct=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Bt=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Lt=!!X.morphAttributes.position,Yt=!!X.morphAttributes.normal,ne=!!X.morphAttributes.color;let se=wn;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(se=x.toneMapping);const Jt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Wt=Jt!==void 0?Jt.length:0,Ft=ct.get(j),ue=f.state.lights;if(N===!0&&(Q===!0||T!==_)){const Je=T===_&&j.id===b;it.setState(j,T,Je)}let te=!1;j.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ue.state.version||Ft.outputColorSpace!==ut||z.isBatchedMesh&&Ft.batching===!1||!z.isBatchedMesh&&Ft.batching===!0||z.isBatchedMesh&&Ft.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ft.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ft.instancing===!1||!z.isInstancedMesh&&Ft.instancing===!0||z.isSkinnedMesh&&Ft.skinning===!1||!z.isSkinnedMesh&&Ft.skinning===!0||z.isInstancedMesh&&Ft.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ft.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ft.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ft.instancingMorph===!1&&z.morphTexture!==null||Ft.envMap!==dt||j.fog===!0&&Ft.fog!==ot||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==it.numPlanes||Ft.numIntersection!==it.numIntersection)||Ft.vertexAlphas!==Ct||Ft.vertexTangents!==Bt||Ft.morphTargets!==Lt||Ft.morphNormals!==Yt||Ft.morphColors!==ne||Ft.toneMapping!==se||Ft.morphTargetsCount!==Wt)&&(te=!0):(te=!0,Ft.__version=j.version);let Ke=Ft.currentProgram;te===!0&&(Ke=Ze(j,U,z));let dn=!1,Qe=!1,zi=!1;const ae=Ke.getUniforms(),ye=Ft.uniforms;if(lt.useProgram(Ke.program)&&(dn=!0,Qe=!0,zi=!0),j.id!==b&&(b=j.id,Qe=!0),dn||_!==T){lt.buffers.depth.getReversed()?(J.copy(T.projectionMatrix),Qu(J),Ju(J),ae.setValue(I,"projectionMatrix",J)):ae.setValue(I,"projectionMatrix",T.projectionMatrix),ae.setValue(I,"viewMatrix",T.matrixWorldInverse);const ci=ae.map.cameraPosition;ci!==void 0&&ci.setValue(I,wt.setFromMatrixPosition(T.matrixWorld)),ft.logarithmicDepthBuffer&&ae.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ae.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,Qe=!0,zi=!0)}if(z.isSkinnedMesh){ae.setOptional(I,z,"bindMatrix"),ae.setOptional(I,z,"bindMatrixInverse");const Je=z.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),ae.setValue(I,"boneTexture",Je.boneTexture,C))}z.isBatchedMesh&&(ae.setOptional(I,z,"batchingTexture"),ae.setValue(I,"batchingTexture",z._matricesTexture,C),ae.setOptional(I,z,"batchingIdTexture"),ae.setValue(I,"batchingIdTexture",z._indirectTexture,C),ae.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&ae.setValue(I,"batchingColorTexture",z._colorsTexture,C));const ze=X.morphAttributes;if((ze.position!==void 0||ze.normal!==void 0||ze.color!==void 0)&&Et.update(z,X,Ke),(Qe||Ft.receiveShadow!==z.receiveShadow)&&(Ft.receiveShadow=z.receiveShadow,ae.setValue(I,"receiveShadow",z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ye.envMap.value=dt,ye.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&U.environment!==null&&(ye.envMapIntensity.value=U.environmentIntensity),Qe&&(ae.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&mi(ye,zi),ot&&j.fog===!0&&xt.refreshFogUniforms(ye,ot),xt.refreshMaterialUniforms(ye,j,V,K,f.state.transmissionRenderTarget[T.id]),sr.upload(I,xe(Ft),ye,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(sr.upload(I,xe(Ft),ye,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ae.setValue(I,"center",z.center),ae.setValue(I,"modelViewMatrix",z.modelViewMatrix),ae.setValue(I,"normalMatrix",z.normalMatrix),ae.setValue(I,"modelMatrix",z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Je=j.uniformsGroups;for(let ci=0,kr=Je.length;ci<kr;ci++){const En=Je[ci];B.update(En,Ke),B.bind(En,Ke)}}return Ke}function mi(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function ke(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,U,X){ct.get(T.texture).__webglTexture=U,ct.get(T.depthTexture).__webglTexture=X;const j=ct.get(T);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=X===void 0,j.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){const X=ct.get(T);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0};const Gi=I.createFramebuffer();this.setRenderTarget=function(T,U=0,X=0){P=T,S=U,k=X;let j=!0,z=null,ot=!1,yt=!1;if(T){const dt=ct.get(T);if(dt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(dt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(dt.__hasExternalTextures)C.rebindTextures(T,ct.get(T.texture).__webglTexture,ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Lt=T.depthTexture;if(dt.__boundDepthTexture!==Lt){if(Lt!==null&&ct.has(Lt)&&(T.width!==Lt.image.width||T.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(yt=!0);const Bt=ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[U])?z=Bt[U][X]:z=Bt[U],ot=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?z=ct.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[X]:z=Bt,R.copy(T.viewport),D.copy(T.scissor),L=T.scissorTest}else R.copy(nt).multiplyScalar(V).floor(),D.copy(bt).multiplyScalar(V).floor(),L=It;if(X!==0&&(z=Gi),lt.bindFramebuffer(I.FRAMEBUFFER,z)&&j&&lt.drawBuffers(T,z),lt.viewport(R),lt.scissor(D),lt.setScissorTest(L),ot){const dt=ct.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,dt.__webglTexture,X)}else if(yt){const dt=ct.get(T.texture),Ct=U;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.__webglTexture,X,Ct)}else if(T!==null&&X!==0){const dt=ct.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dt.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(T,U,X,j,z,ot,yt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(ut=ut[yt]),ut){lt.bindFramebuffer(I.FRAMEBUFFER,ut);try{const dt=T.texture,Ct=dt.format,Bt=dt.type;if(!ft.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-j&&X>=0&&X<=T.height-z&&I.readPixels(U,X,j,z,Nt.convert(Ct),Nt.convert(Bt),ot)}finally{const dt=P!==null?ct.get(P).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(T,U,X,j,z,ot,yt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(ut=ut[yt]),ut){const dt=T.texture,Ct=dt.format,Bt=dt.type;if(!ft.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-j&&X>=0&&X<=T.height-z){lt.bindFramebuffer(I.FRAMEBUFFER,ut);const Lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.bufferData(I.PIXEL_PACK_BUFFER,ot.byteLength,I.STREAM_READ),I.readPixels(U,X,j,z,Nt.convert(Ct),Nt.convert(Bt),0);const Yt=P!==null?ct.get(P).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,Yt);const ne=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Zu(I,ne,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ot),I.deleteBuffer(Lt),I.deleteSync(ne),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,X=0){T.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);const j=Math.pow(2,-X),z=Math.floor(T.image.width*j),ot=Math.floor(T.image.height*j),yt=U!==null?U.x:0,ut=U!==null?U.y:0;C.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,yt,ut,z,ot),lt.unbindTexture()};const Ii=I.createFramebuffer(),Li=I.createFramebuffer();this.copyTextureToTexture=function(T,U,X=null,j=null,z=0,ot=null){T.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,T=arguments[1],U=arguments[2],ot=arguments[3]||0,X=null),ot===null&&(z!==0?(gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=z,z=0):ot=0);let yt,ut,dt,Ct,Bt,Lt,Yt,ne,se;const Jt=T.isCompressedTexture?T.mipmaps[ot]:T.image;if(X!==null)yt=X.max.x-X.min.x,ut=X.max.y-X.min.y,dt=X.isBox3?X.max.z-X.min.z:1,Ct=X.min.x,Bt=X.min.y,Lt=X.isBox3?X.min.z:0;else{const ze=Math.pow(2,-z);yt=Math.floor(Jt.width*ze),ut=Math.floor(Jt.height*ze),T.isDataArrayTexture?dt=Jt.depth:T.isData3DTexture?dt=Math.floor(Jt.depth*ze):dt=1,Ct=0,Bt=0,Lt=0}j!==null?(Yt=j.x,ne=j.y,se=j.z):(Yt=0,ne=0,se=0);const Wt=Nt.convert(U.format),Ft=Nt.convert(U.type);let ue;U.isData3DTexture?(C.setTexture3D(U,0),ue=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),ue=I.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),ue=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const te=I.getParameter(I.UNPACK_ROW_LENGTH),Ke=I.getParameter(I.UNPACK_IMAGE_HEIGHT),dn=I.getParameter(I.UNPACK_SKIP_PIXELS),Qe=I.getParameter(I.UNPACK_SKIP_ROWS),zi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Jt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Jt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Lt);const ae=T.isDataArrayTexture||T.isData3DTexture,ye=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const ze=ct.get(T),Je=ct.get(U),ci=ct.get(ze.__renderTarget),kr=ct.get(Je.__renderTarget);lt.bindFramebuffer(I.READ_FRAMEBUFFER,ci.__webglFramebuffer),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,kr.__webglFramebuffer);for(let En=0;En<dt;En++)ae&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.get(T).__webglTexture,z,Lt+En),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.get(U).__webglTexture,ot,se+En)),I.blitFramebuffer(Ct,Bt,yt,ut,Yt,ne,yt,ut,I.DEPTH_BUFFER_BIT,I.NEAREST);lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||ct.has(T)){const ze=ct.get(T),Je=ct.get(U);lt.bindFramebuffer(I.READ_FRAMEBUFFER,Ii),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Li);for(let ci=0;ci<dt;ci++)ae?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.__webglTexture,z,Lt+ci):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ze.__webglTexture,z),ye?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Je.__webglTexture,ot,se+ci):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Je.__webglTexture,ot),z!==0?I.blitFramebuffer(Ct,Bt,yt,ut,Yt,ne,yt,ut,I.COLOR_BUFFER_BIT,I.NEAREST):ye?I.copyTexSubImage3D(ue,ot,Yt,ne,se+ci,Ct,Bt,yt,ut):I.copyTexSubImage2D(ue,ot,Yt,ne,Ct,Bt,yt,ut);lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ye?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(ue,ot,Yt,ne,se,yt,ut,dt,Wt,Ft,Jt.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(ue,ot,Yt,ne,se,yt,ut,dt,Wt,Jt.data):I.texSubImage3D(ue,ot,Yt,ne,se,yt,ut,dt,Wt,Ft,Jt):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ot,Yt,ne,yt,ut,Wt,Ft,Jt.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ot,Yt,ne,Jt.width,Jt.height,Wt,Jt.data):I.texSubImage2D(I.TEXTURE_2D,ot,Yt,ne,yt,ut,Wt,Ft,Jt);I.pixelStorei(I.UNPACK_ROW_LENGTH,te),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ke),I.pixelStorei(I.UNPACK_SKIP_PIXELS,dn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zi),ot===0&&U.generateMipmaps&&I.generateMipmap(ue),lt.unbindTexture()},this.copyTextureToTexture3D=function(T,U,X=null,j=null,z=0){return T.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,j=arguments[1]||null,T=arguments[2],U=arguments[3],z=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,X,j,z)},this.initRenderTarget=function(T){ct.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){S=0,k=0,P=null,lt.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}function gv(s){const t=performance.now(),e=[],i=s.map(()=>[]),n=[];let a=0,r=0,o=0,c=0,h=0;for(const u of s){const d=u.u32,l=u.f32,p=d.length,m=i[u.bankIndex];let v=0,g=0;for(;v<p;){const M=d[v];if(M===4294967295||(M&3)===0){v++;continue}const y=v;let x=0,A=0,S=0,k=0,P=1/0,b=1/0,_=1/0,R=-1/0,D=-1/0,L=-1/0;const H=new Set,Y=new Set;for(;v+10<=p;){const O=d[v];if(O===4294967295||(O&3)===0)break;const K=O&3,V=O>>8&3,at=O>>17&15,et=O>>10&8191;H.add(at),Y.add(et),(O&2048)!==0&&k++,V!==0&&(K===1?A++:K===2&&S++);const nt=l[v+4],bt=-l[v+5],It=-l[v+6],W=l[v+7],N=-l[v+8],Q=-l[v+9];Number.isFinite(nt)&&Math.abs(nt)<1e4&&Math.abs(bt)<1e4&&Math.abs(It)<1e4&&(nt<P&&(P=nt),nt>R&&(R=nt),bt<b&&(b=bt),bt>D&&(D=bt),It<_&&(_=It),It>L&&(L=It)),Number.isFinite(W)&&Math.abs(W)<1e4&&Math.abs(N)<1e4&&Math.abs(Q)<1e4&&(W<P&&(P=W),W>R&&(R=W),N<b&&(b=N),N>D&&(D=N),Q<_&&(_=Q),Q>L&&(L=Q)),x++,v+=10}if(x>0&&Number.isFinite(P)){const O={bankIndex:u.bankIndex,objectIndex:g,globalId:a,dwordOffset:y,colorTableOffset:h,polyRecords:x,quadCount:A,triCount:S,minX:P,minY:b,minZ:_,maxX:R,maxY:D,maxZ:L,sizeX:R-P,sizeY:D-b,sizeZ:L-_,materialSlots:Array.from(H).sort((K,V)=>K-V),rawAttrs:Array.from(Y).sort((K,V)=>K-V),isStageLike:k>x*.5,morphGroupId:null};e.push(O),m.push(O),r+=x,o+=A,c+=S,h+=Math.max(0,x-1),g++,a++}}let f=0;for(;f<m.length;){const M=m[f].polyRecords;let y=f+1;if(M>=16)for(;y<m.length&&m[y].polyRecords===M&&Math.abs(m[y].sizeX-m[f].sizeX)<.25;)y++;const x=y-f;if(x>=5){const A=n.length;for(let S=f;S<y;S++)m[S].morphGroupId=A;n.push({id:A,bankIndex:u.bankIndex,startObjectIndex:f,length:x,polyRecords:M,label:`Bank ${u.bankIndex} #${f}–#${y-1} (${x} frames × ${M} polys)`})}f=y}}return{objects:e,byBank:i,morphSequences:n,totalPolyRecords:r,totalQuads:o,totalTris:c,indexTimeMs:performance.now()-t}}function fr(s,t,e,i){const n=s.u32,a=s.f32,r=t.polyRecords*6,o=new Float32Array(r*3),c=new Float32Array(r*3),h=new Float32Array(r*3),u=new Float32Array(r*2),d=new Float32Array(t.polyRecords*6);let l=0,p=0,m=0,v=0,g=0,f=0,M=0,y=0,x=0,A=0,S=0,k=0,P=0;const b=new ie,R=Math.max(t.sizeX,t.sizeY,t.sizeZ,.05)*.045,D=(St,Ut,Mt,Gt,I,zt,rt,ft,lt,Ot,ct)=>{o[p]=St,o[p+1]=Ut,o[p+2]=Mt,c[p]=Gt,c[p+1]=I,c[p+2]=zt,h[p]=rt,h[p+1]=ft,h[p+2]=lt,p+=3,u[m]=Ot,u[m+1]=ct,m+=2};let L=t.dwordOffset;const H=t.dwordOffset+t.polyRecords*10;let Y=0;const O=!!(i!=null&&i.useTrueRomColors)&&(i==null?void 0:i.polyColorIndices)!=null&&(i==null?void 0:i.romPaletteRgb555)!=null,K=(i==null?void 0:i.polyColorIndices)??null,V=(i==null?void 0:i.romPaletteRgb555)??null,at=t.isStageLike&&t.sizeY<.06&&t.sizeX>2;for(;L<H;){const St=n[L],Ut=St&3,Mt=St>>8&3,Gt=a[L+1],I=-a[L+2],zt=-a[L+3],rt=a[L+4],ft=-a[L+5],lt=-a[L+6],Ot=a[L+7],ct=-a[L+8],C=-a[L+9];if(Mt===0)y=rt,x=ft,A=lt,S=Ot,k=ct,P=C,f++;else{const w=at?-Y*25e-6:0;let G,q,tt;if(O&&K&&V&&Y>=1){const At=t.colorTableOffset+Y-1,Et=At<K.length?K[At]&1023:0,vt=V[Et];G=(vt&31)/31,q=(vt>>5&31)/31,tt=(vt>>10&31)/31}else{const At=St>>17&15,Et=e.colors[At%e.colors.length];b.setHex(Et),G=b.r,q=b.g,tt=b.b}const $=St>>13&1?1:0,_t=St>>18&1?1:0;(St>>11&1?1:0)>.5&&M++;let pt=Gt,mt=I,it=zt;const gt=Math.hypot(pt,mt,it);if(gt>.01)pt/=gt,mt/=gt,it/=gt;else{const At=S-y,Et=k-x,vt=P-A,Ht=Ot-y,Nt=ct-x,Qt=C-A;pt=Et*Qt-vt*Nt,mt=vt*Ht-At*Qt,it=At*Nt-Et*Ht;const B=Math.hypot(pt,mt,it)||1;pt/=B,mt/=B,it/=B}if(Ut===2){D(y,x+w,A,pt,mt,it,G,q,tt,$,_t),D(S,k+w,P,pt,mt,it,G,q,tt,$,_t),D(rt,ft+w,lt,pt,mt,it,G,q,tt,$,_t),g++;const At=(y+S+rt)/3,Et=(x+k+ft)/3+w,vt=(A+P+lt)/3;d[l++]=At,d[l++]=Et,d[l++]=vt,d[l++]=At+pt*R,d[l++]=Et+mt*R,d[l++]=vt+it*R}else{D(y,x+w,A,pt,mt,it,G,q,tt,$,_t),D(S,k+w,P,pt,mt,it,G,q,tt,$,_t),D(Ot,ct+w,C,pt,mt,it,G,q,tt,$,_t),D(y,x+w,A,pt,mt,it,G,q,tt,$,_t),D(Ot,ct+w,C,pt,mt,it,G,q,tt,$,_t),D(rt,ft+w,lt,pt,mt,it,G,q,tt,$,_t),v++;const At=(y+S+Ot+rt)*.25,Et=(x+k+ct+ft)*.25+w,vt=(A+P+C+lt)*.25;d[l++]=At,d[l++]=Et,d[l++]=vt,d[l++]=At+pt*R,d[l++]=Et+mt*R,d[l++]=vt+it*R}Mt===1?(S=rt,k=ft,P=lt):Mt===2?(y=rt,x=ft,A=lt,S=Ot,k=ct,P=C):Mt===3&&(y=Ot,x=ct,A=C)}Y++,L+=10}const et=new oi,nt=o.subarray(0,p),bt=c.subarray(0,p),It=h.subarray(0,p),W=u.subarray(0,m),N=d.subarray(0,l);if(!t.isStageLike&&p>=9){const St=(t.minX+t.maxX)*.5,Ut=(t.minY+t.maxY)*.5,Mt=(t.minZ+t.maxZ)*.5;let Gt=0;for(let I=0;I<p;I+=9){const zt=(nt[I]+nt[I+3]+nt[I+6])/3-St,rt=(nt[I+1]+nt[I+4]+nt[I+7])/3-Ut,ft=(nt[I+2]+nt[I+5]+nt[I+8])/3-Mt,lt=zt*bt[I]+rt*bt[I+1]+ft*bt[I+2];Gt+=lt>=0?1:-1}if(Gt<0){for(let I=0;I<p;I+=9){for(let zt=0;zt<3;zt++){const rt=nt[I+3+zt];nt[I+3+zt]=nt[I+6+zt],nt[I+6+zt]=rt;const ft=It[I+3+zt];It[I+3+zt]=It[I+6+zt],It[I+6+zt]=ft}for(let zt=0;zt<9;zt++)bt[I+zt]=-bt[I+zt]}for(let I=0;I<l;I+=6)N[I+3]=2*N[I]-N[I+3],N[I+4]=2*N[I+1]-N[I+4],N[I+5]=2*N[I+2]-N[I+5]}}et.setAttribute("position",new Ae(nt,3)),et.setAttribute("normal",new Ae(bt,3)),et.setAttribute("color",new Ae(It,3)),et.setAttribute("aM1Flags",new Ae(W,2)),et.computeBoundingBox(),et.computeBoundingSphere();const Q=new oi;Q.setAttribute("position",new Ae(N,3));const J=et.boundingSphere??new aa(new F,1),ht=et.boundingBox??new Sn,wt=v+g;return{geometry:et,drawnQuads:v,drawnTris:g,emittedTriangles:p/9,seedRecords:f,doubleSidedRatio:wt>0?M/wt:0,center:J.center.clone(),radius:Math.max(J.radius,.01),minY:ht.min.y,normalLines:Q}}function vv(s){const t=[];let e=0;for(const i of s){const n=i.data,a=[];for(let r=0;r<512;r++){const o=r*12;if(o+12>n.length)break;let c=!0,h=!0;for(let y=0;y<12;y++){const x=n[o+y];x!==0&&(c=!1),x!==255&&(h=!1)}if(c||h)continue;const u=n[o]<<16|n[o+1]<<8|n[o+2],d=u>>22&3;let l=u&4194303;const p=n[o+3]<<8|n[o+4],m=n[o+5]<<8|n[o+6],v=m!==0?65536-m:0;if(l>=1048576&&n.length>=4194304&&(i.chipIndex===0?r>=190?l+=2097152:r>=128&&(l+=1048576):i.chipIndex===1&&(r>=175?l+=2097152:r>=111&&(l+=1048576))),l<6144||l>=n.length||v<16||v>65536)continue;const g=(d&2)!==0,f=g?Math.ceil(v*3/2):v;if(l+f>n.length)continue;let M="";for(let y=7;y<12;y++)M+=n[o+y].toString(16).padStart(2,"0");a.push({chipIndex:i.chipIndex,sampleIndex:r,startAddr:l,format:d,is12Bit:g,loopPoint:p,sampleCount:v,isLooped:p<v-16,envHex:M})}t.push(a),e+=a.length}return{byChip:t,totalSamples:e}}function mr(s,t){const e=new Float32Array(t.sampleCount),i=t.startAddr;if(t.is12Bit)for(let n=0;n<t.sampleCount;n++){const a=n>>1,r=i+a*3;let o;(n&1)===0?o=s[r]<<4|s[r+1]>>4&15:o=(s[r+1]&15)<<8|s[r+2],o>=2048&&(o-=4096),e[n]=o/2048}else for(let n=0;n<t.sampleCount;n++){const a=s[i+n],r=a>=128?a-256:a;e[n]=r/128}return e}class bv{constructor(){E(this,"ctx",null);E(this,"activeSource",null);E(this,"gainNode",null);E(this,"volume",.85);E(this,"bufferCache",new Map);E(this,"statusListeners",new Set);E(this,"voicesPlayed",0)}notifyStatus(){const t=this.isRunning()?"running":"locked";for(const e of this.statusListeners)e(t)}onStatusChange(t){return this.statusListeners.add(t),t(this.isRunning()?"running":"locked"),()=>this.statusListeners.delete(t)}isRunning(){return this.ctx!==null&&this.ctx.state==="running"}getState(){return this.ctx?this.ctx.state:"uninitialized"}getVoicesPlayed(){return this.voicesPlayed}getContext(){return this.ctx}getVolume(){return this.volume}createContextIfNeeded(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.gainNode=this.ctx.createGain(),this.gainNode.gain.value=this.volume,this.gainNode.connect(this.ctx.destination),this.ctx.onstatechange=()=>this.notifyStatus()}return this.ctx}unlock(){try{const t=this.createContextIfNeeded();if(t.state==="running")return this.notifyStatus(),Promise.resolve(!0);try{const e=t.createBuffer(1,1,22050),i=t.createBufferSource();i.buffer=e,i.connect(t.destination),i.start(0)}catch{}return t.resume().then(()=>(this.notifyStatus(),t.state==="running")).catch(()=>(this.notifyStatus(),!1))}catch{return Promise.resolve(!1)}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.gainNode&&this.ctx&&this.gainNode.gain.setValueAtTime(this.volume,this.ctx.currentTime)}stop(){if(this.activeSource){try{this.activeSource.stop(),this.activeSource.disconnect()}catch{}this.activeSource=null}}clearCache(){this.bufferCache.clear()}getOrDecodeBuffer(t,e,i,n){const a=`${i.chipIndex}:${i.sampleIndex}:${n}`,r=this.bufferCache.get(a);if(r)return{buffer:r};const o=mr(e,i),c=t.createBuffer(1,o.length,n);return c.getChannelData(0).set(o),this.bufferCache.set(a,c),{buffer:c,pcm:o}}playSample(t,e,i=32e3,n=!1,a=0){const r=mr(t,e),o=this.createContextIfNeeded();this.stop();const c=()=>{const h=o.createBuffer(1,r.length,i);h.getChannelData(0).set(r);const u=o.createBufferSource();u.buffer=h,u.playbackRate.value=Math.pow(2,a/12),n&&e.loopPoint<e.sampleCount-2&&(u.loop=!0,u.loopStart=e.loopPoint/i,u.loopEnd=e.sampleCount/i),u.connect(this.gainNode),u.start(),this.voicesPlayed++,this.activeSource=u,u.onended=()=>{this.activeSource===u&&(this.activeSource=null)}};return o.state==="running"?c():o.resume().then(()=>{this.notifyStatus(),o.state==="running"&&c()}),r}triggerOneShot(t,e,i=32e3,n=1,a=0){if(!this.ctx||!this.gainNode)return!1;const r=this.ctx,o=this.gainNode,c=()=>{try{const{buffer:u}=this.getOrDecodeBuffer(r,t,e,i),d=r.createBufferSource();if(d.buffer=u,a!==0&&(d.playbackRate.value=Math.pow(2,a/12)),n!==1){const l=r.createGain();l.gain.value=n,d.connect(l),l.connect(o)}else d.connect(o);d.start(),this.voicesPlayed++}catch{}};if(r.state==="running")return c(),!0;const h=performance.now();return r.resume().then(()=>{this.notifyStatus(),r.state==="running"&&performance.now()-h<180&&c()}).catch(()=>{}),!1}}const xv={15:"BGM #15 — Stage 1: Jacky (Beach)",3:"BGM #03 — Stage 2: Jeffry (Canyon)",16:"BGM #16 — Stage 3: Sarah (City)",10:"BGM #10 — Stage 4: Kage (Wetland)",9:"BGM #09 — Stage 5: Pai (Lake)",14:"BGM #14 — Stage 6: Wolf (Sunset)",5:"BGM #05 — Stage 7: Lau (Desert)",4:"BGM #04 — Stage 8: Akira (Dawn)",13:"BGM #13 — Final: Dural Stage",1:"BGM #01 — Fighter Select (キャラ選択)",6:"BGM #06 — Opening / Advertize Candidate",11:"BGM #11 — Name Entry",19:"BGM #19 — Advertize / Ending"},_v=2304*4/8e6,no=44100;function Hc(s){const t=s>>4&15;return t===0||t===8?0:t<=7?t/7*.85:-((16-t)/7)*.85}function Vc(s){const t=s&127;return t===0?0:Math.min(255,(t<<1)+1)}class yv{constructor(){E(this,"rom",null);E(this,"dv",null);E(this,"pcm0Rom",null);E(this,"pcm0ByIdx",new Map);E(this,"bufferCache",new Map);E(this,"tracks",[]);E(this,"ctx",null);E(this,"bgmGain",null);E(this,"bgmLowShelf",null);E(this,"bgmComp",null);E(this,"volume",1);E(this,"enabled",!0);E(this,"playing",!1);E(this,"paused",!1);E(this,"loopTrack",!0);E(this,"currentTrack",null);E(this,"chunkIndex",0);E(this,"chunkEvents",[]);E(this,"eventCursor",0);E(this,"nextTickTime",0);E(this,"currentTick",0);E(this,"currentPreset",0);E(this,"masterVol255",241);E(this,"timerId",null);E(this,"notesTriggered",0);E(this,"chProg",new Uint8Array(16));E(this,"chVol255",new Uint8Array(16).fill(255));E(this,"chTranspose",new Int8Array(16));E(this,"chPan",new Float32Array(16));E(this,"chPitchBendSemis",new Float32Array(16));E(this,"chPbRangeSemis",new Float32Array(16).fill(2));E(this,"activeVoices",[]);E(this,"chunkCache",new Map)}loadFromRom(t,e){if(this.stop(),this.bufferCache.clear(),this.chunkCache.clear(),this.tracks=[],!t.soundCpuRom||!t.multiPcmBanks[0])return;this.rom=t.soundCpuRom,this.dv=new DataView(this.rom.buffer,this.rom.byteOffset,this.rom.byteLength),this.pcm0Rom=t.multiPcmBanks[0].data,this.pcm0ByIdx.clear();for(const r of e.byChip[0]??[])this.pcm0ByIdx.set(r.sampleIndex,r);const i=new Set,n=[4,15,3,16,10,9,14,5,13,1,6,11,19],a=new Map;for(let r=1;r<21;r++){const o=this.dv.getUint32(7132+r*4,!1);if(o<9216||o>=12288||i.has(o)||this.rom[o]!==16||this.rom[o+1]!==16||this.rom[o+2]!==16||this.rom[o+3]!==16)continue;i.add(o);const c=[];let h=o+4;for(;h+4<=12288;){const p=this.dv.getUint32(h,!1);if(p===4294967295)break;(p>=32768&&p<131072||p>=524288&&p<655360)&&c.push(p),h+=4}if(c.length===0)continue;const u=this.decodeChunk(c[0]);if(!u||u.events.length<15)continue;let d=0;const l=new Set(c);for(const p of l){const m=this.decodeChunk(p);if(m)for(const v of m.events)v.type==="noteOn"&&v.ch!==14&&d++}d<300||a.set(r,{slotId:r,label:xv[r]??`BGM #${String(r).padStart(2,"0")}`,bpm:136,bank:u.initialPreset,chunkAddrs:c,noteCount:d})}for(const r of n){const o=a.get(r);o&&(this.tracks.push(o),a.delete(r))}for(const r of a.values())this.tracks.push(r)}map68kOffset(t){return t<131072?t:t>=524288&&t<655360?131072+(t-524288):-1}decodeChunk(t){const e=this.chunkCache.get(t);if(e)return e;if(!this.rom)return null;const i=this.map68kOffset(t);if(i<0||i>=this.rom.length-4)return null;const n=this.rom;let a=i,r=0,o=0,c=120,h=0,u=!1;const d=[],l=()=>{let v=0;for(let g=0;g<4&&a<n.length;g++){const f=n[a++];if(v=v<<7|f&127,(f&128)===0)break}return v},p=i<131072?131072:n.length;for(;a<p-2;){const v=n[a];if(v===255){if(n[a+1]===47)break;a+=2;continue}let g;(v&128)!==0?(g=v,a++,r=g):g=r;const f=g&240,M=g&15;if(f===192){const y=n[a++];d.push({tick:o,type:"prog",ch:M,d1:y&127,d2:0}),(y&128)===0&&(o+=l())}else if(f===208)(n[a++]&128)===0&&(o+=l());else if(f===128){const y=n[a++];d.push({tick:o,type:"noteOff",ch:M,d1:y&127,d2:0}),(y&128)===0&&(o+=l())}else if(f===144||f===160||f===176||f===224){const y=n[a++],x=n[a++],A=x&127;f===144?d.push({tick:o,type:A>0?"noteOn":"noteOff",ch:M,d1:y&127,d2:A}):f===176?y===16?(u||(c=A,u=!0),d.push({tick:o,type:"masterVol",ch:M,d1:A,d2:0})):y===32?(h=A&7,d.push({tick:o,type:"preset",ch:M,d1:A&7,d2:0})):y===7?d.push({tick:o,type:"vol",ch:M,d1:A,d2:0}):y===10&&d.push({tick:o,type:"pan",ch:M,d1:A,d2:0}):f===224&&d.push({tick:o,type:"pitch",ch:M,d1:y&127,d2:A}),(x&128)===0&&(o+=l())}else a++}const m={events:d,totalTicks:o,initialMasterVol:c,initialPreset:h};return this.chunkCache.set(t,m),m}applyHardwarePreset(t){if(this.currentPreset=t&7,!this.rom||!this.dv)return;this.chProg.fill(0),this.chVol255.fill(255),this.chTranspose.fill(12),this.chPan.fill(0),this.chPitchBendSemis.fill(0),this.chPbRangeSemis.fill(2),this.chProg[15]=240;const e=this.dv.getUint32(17102+(t&127)*4,!1);if(!(e<16896||e+80>this.rom.length))for(let i=0;i<8;i++){const n=e+i*10;if((this.rom[n]&128)===0)continue;const r=this.rom[n+1]&15,o=this.rom[n+2],c=this.rom[n+3],h=this.rom[n+4],u=h>=128?h-256:h,d=this.rom[n+7],l=this.rom[n+9]&15;this.chVol255[r]=o,this.chProg[r]=c,this.chTranspose[r]=u,this.chPan[r]=Hc(d);const p=[1,2,3,4,1,2,3,4,1,2,3,12];this.chPbRangeSemis[r]=p[l]??2}}setEnabled(t,e){this.enabled=t,t?e&&this.currentTrack&&!this.playing&&this.playTrack(this.currentTrack.slotId,e):this.stop()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.bgmGain&&this.ctx&&this.bgmGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.02)}isPlaying(){return this.playing&&!this.paused}isPaused(){return this.paused}pause(){!this.playing||this.paused||(this.paused=!0,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null),this.ctx&&this.ctx.state==="running"&&this.ctx.suspend())}resume(t){if(!this.paused)return;this.paused=!1;const e=t??this.ctx;e&&(this.ctx=e,e.state==="suspended"&&e.resume()),this.playing&&this.currentTrack&&this.timerId===null&&(this.timerId=window.setInterval(()=>this.schedulerTick(),25),this.schedulerTick())}getCurrentSlotId(){var t,e;return((t=this.currentTrack)==null?void 0:t.slotId)??((e=this.tracks[0])==null?void 0:e.slotId)??10}getCurrentPreset(){return this.currentPreset}getNotesTriggered(){return this.notesTriggered}stop(){var t;this.playing=!1,this.paused=!1,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null);for(const e of this.activeVoices)try{e.src.stop(),e.src.disconnect(),e.gain.disconnect(),(t=e.panner)==null||t.disconnect()}catch{}this.activeVoices=[]}playTrack(t,e,i=!0){const n=this.tracks.find(a=>a.slotId===t)??this.tracks[0];if(n){if(this.currentTrack=n,this.loopTrack=i,!this.enabled||!e||e.state!=="running"){this.playing=!1;return}if(this.stop(),this.ctx!==e&&(this.bufferCache.clear(),this.bgmGain=null,this.bgmLowShelf=null,this.bgmComp=null),this.ctx=e,this.bgmGain)this.bgmGain.gain.setValueAtTime(this.volume,e.currentTime);else{this.bgmGain=e.createGain(),this.bgmGain.gain.value=this.volume;let a=this.bgmGain;typeof e.createBiquadFilter=="function"&&(this.bgmLowShelf=e.createBiquadFilter(),this.bgmLowShelf.type="lowshelf",this.bgmLowShelf.frequency.value=145,this.bgmLowShelf.gain.value=4.5,a.connect(this.bgmLowShelf),a=this.bgmLowShelf),typeof e.createDynamicsCompressor=="function"?(this.bgmComp=e.createDynamicsCompressor(),this.bgmComp.threshold.value=-4.5,this.bgmComp.knee.value=8,this.bgmComp.ratio.value=2.5,this.bgmComp.attack.value=.012,this.bgmComp.release.value=.09,a.connect(this.bgmComp),this.bgmComp.connect(e.destination)):a.connect(e.destination)}this.masterVol255=241,this.applyHardwarePreset(n.bank),this.chunkIndex=0,this.paused=!1,this.loadCurrentChunk(e.currentTime+.04),this.playing=!0,this.timerId=window.setInterval(()=>this.schedulerTick(),25),this.schedulerTick()}}loadCurrentChunk(t){if(!this.currentTrack)return;const e=this.currentTrack.chunkAddrs[this.chunkIndex],i=this.decodeChunk(e);this.chunkEvents=i?i.events:[],this.eventCursor=0,this.currentTick=0,this.nextTickTime=t}schedulerTick(){if(!this.playing||this.paused||!this.ctx||!this.currentTrack)return;if(this.ctx.state==="suspended"){this.ctx.resume();return}if(this.ctx.state!=="running")return;const t=this.ctx.currentTime;this.nextTickTime<t-.25&&(this.nextTickTime=t+.02);const e=t+.14;let i=0;for(;this.nextTickTime<=e&&i<256;){if(i++,this.eventCursor>=this.chunkEvents.length){if(this.chunkIndex++,this.chunkIndex>=this.currentTrack.chunkAddrs.length){if(!this.loopTrack){this.playing=!1,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null);return}this.chunkIndex=this.currentTrack.chunkAddrs.length>2?1:0}if(this.loadCurrentChunk(Math.max(this.nextTickTime,t+.01)),this.chunkEvents.length===0)break}const n=this.chunkEvents[this.eventCursor],a=Math.max(0,n.tick-this.currentTick),r=Math.min(a,1536);if(r>0&&(this.nextTickTime+=r*_v,this.currentTick=n.tick,this.nextTickTime>e))break;this.eventCursor++;try{this.dispatchEvent(n,Math.max(this.nextTickTime,t))}catch{}}}getSampleBuffer(t){if(!this.ctx||!this.pcm0Rom)return null;const e=this.pcm0ByIdx.get(t);if(!e)return null;let i=this.bufferCache.get(t);if(!i){const n=mr(this.pcm0Rom,e);i=this.ctx.createBuffer(1,n.length,no),i.getChannelData(0).set(n),this.bufferCache.set(t,i)}return{buffer:i,meta:e}}resolveInstrumentZone(t,e,i){if(!this.rom||!this.dv)return null;const n=this.dv.getUint32(20476+(e&127)*4,!1);if(n<20480||n>=24576)return null;const a=i+this.chTranspose[t]&127;let r=n+1;for(let o=0;o<24&&r+4<=this.rom.length;o++){const c=this.rom[r],h=this.rom[r+1],u=this.rom[r+2]>=128?this.rom[r+2]-256:this.rom[r+2],d=this.rom[r+3]>=128?this.rom[r+3]-256:this.rom[r+3];if(a<c||c>=127){const l=a+d&127,p=this.rom[20040+l],m=p>>4&15,v=m>=8?m-16:m,g=p&15,f=Math.max(.04,Math.min(16,Math.pow(2,v+(g+u/16)/12)));return{sampleIdx:h,rate:f}}r+=4}return null}resolveDrumNote(t,e){if(!this.rom||!this.dv)return null;const i=this.chProg[t],n=i>=240?i-240&3:0,a=this.dv.getUint32(21932+n*4,!1);if(a<21760||a>=28672)return null;const r=a+(e&127)*4;if(r+4>this.rom.length)return null;const o=this.rom[r],c=this.rom[r+1],h=this.rom[r+2],u=this.rom[r+3];if(o===255||u===0||u===255)return null;const d=c>>4&15,l=d>=8?d-16:d,p=c&15,m=Math.max(.15,Math.min(8,Math.pow(2,l)*(1+p/16))),v=o===128?this.chPan[t]:Hc(o),g=Math.max(.14,h*.068);return{sampleIdx:u,rate:m,pan:v,gateSec:g}}computeHardwareGain(t,e,i){const n=this.chVol255[t]*this.masterVol255>>8,r=(~(e*n>>8)&255)>>1,o=Math.pow(10,-.375*r/20),c=!i&&(t===0||this.chTranspose[t]>=36);return i?o*.92:c?o*.74:o*.37}dispatchEvent(t,e){switch(t.type){case"masterVol":{this.masterVol255=Vc(t.d1);break}case"preset":{this.applyHardwarePreset(t.d1);break}case"prog":{t.ch!==14&&(this.chProg[t.ch]=t.d1);break}case"vol":{this.chVol255[t.ch]=Vc(t.d1);for(const i of this.activeVoices)if(i.ch===t.ch&&!i.isDrum){const n=this.computeHardwareGain(i.ch,i.velLut,!1);try{i.gain.gain.setTargetAtTime(Math.max(1e-4,n),e,.015)}catch{}}break}case"pan":{const i=Math.max(-.88,Math.min(.88,(t.d1-64)/64));this.chPan[t.ch]=i;for(const n of this.activeVoices)if(n.ch===t.ch&&n.panner)try{n.panner.pan.setTargetAtTime(i,e,.015)}catch{}break}case"pitch":{const n=((t.d2<<7|t.d1)-8192)/8192*this.chPbRangeSemis[t.ch];this.chPitchBendSemis[t.ch]=n;const a=Math.pow(2,n/12);for(const r of this.activeVoices)if(r.ch===t.ch&&!r.isDrum)try{r.src.playbackRate.setTargetAtTime(Math.max(.04,Math.min(16,r.baseRate*a)),e,.006)}catch{}break}case"noteOff":t.ch!==14&&this.releaseVoice(t.ch,t.d1,e);break;case"noteOn":t.ch!==14&&this.triggerVoice(t.ch,t.d1,t.d2,e);break}}releaseVoice(t,e,i){if(this.ctx)for(let n=this.activeVoices.length-1;n>=0;n--){const a=this.activeVoices[n];if(a.ch===t&&a.note===e){try{a.gain.gain.cancelScheduledValues(i),a.gain.gain.setTargetAtTime(1e-4,i,.032),a.src.stop(i+.14)}catch{}this.activeVoices.splice(n,1)}}}triggerVoice(t,e,i,n){if(!this.ctx||!this.bgmGain||!this.rom)return;const a=t===15||this.chProg[t]>=240;let r=0,o=1,c=this.chPan[t],h=0;if(a){const M=this.resolveDrumNote(t,e);if(!M)return;r=M.sampleIdx,o=M.rate,c=M.pan,h=M.gateSec}else{const M=this.resolveInstrumentZone(t,this.chProg[t],e);if(!M)return;r=M.sampleIdx,o=M.rate}const u=this.getSampleBuffer(r);if(!u)return;if(this.activeVoices.length>=32){const M=this.activeVoices.findIndex(x=>x.isDrum),y=this.activeVoices.splice(M>=0?M:0,1)[0];if(y)try{y.src.stop(n)}catch{}}const d=this.ctx.createBufferSource();d.buffer=u.buffer;const l=a?1:Math.pow(2,this.chPitchBendSemis[t]/12);d.playbackRate.setValueAtTime(Math.max(.04,Math.min(16,o*l)),n),!a&&u.meta.isLooped&&u.meta.loopPoint<u.meta.sampleCount-8&&(d.loop=!0,d.loopStart=u.meta.loopPoint/no,d.loopEnd=u.meta.sampleCount/no);const p=this.rom[20220+(i&127)],m=this.computeHardwareGain(t,p,a),v=this.ctx.createGain();v.gain.setValueAtTime(Math.max(1e-4,m),n);let g=null;typeof this.ctx.createStereoPanner=="function"?(g=this.ctx.createStereoPanner(),g.pan.setValueAtTime(Math.max(-.88,Math.min(.88,c)),n),d.connect(v),v.connect(g),g.connect(this.bgmGain)):(d.connect(v),v.connect(this.bgmGain)),d.start(n),d.loop?(v.gain.setTargetAtTime(1e-4,n+8,.4),d.stop(n+10)):a&&h>0&&u.buffer.duration/Math.max(.15,o)>h+.08&&(v.gain.setTargetAtTime(1e-4,n+h,.045),d.stop(n+h+.18)),this.notesTriggered++;const f={src:d,gain:v,panner:g,ch:t,note:e,baseRate:o,velLut:p,isDrum:a,startedAt:n};this.activeVoices.push(f),d.onended=()=>{const M=this.activeVoices.indexOf(f);M!==-1&&this.activeVoices.splice(M,1)}}}const ai=43,Gs=Math.PI*2/65536;function Mv(s){return s=s-(s>>>1&1431655765),s=(s&858993459)+(s>>>2&858993459),(s+(s>>>4)&252645135)*16843009>>>24}function wv(s,t,e){let i=0,n=-1;for(let a=0;a<e;a++){const r=s[t+a];if(r!==0){i+=Mv(r);const o=31-Math.clz32(r);n=a*8+o}}return{pop:i,maxBit:n}}function kv(s,t,e){return(s[t+(e>>3)]>>(e&7)&1)!==0}function Sv(s,t,e,i,n){const a=n-i;if(a<ai)return null;const r=s===1?4:2;let o=0,c=0,h=0,u=0,d=0,l=0;for(let b=0;b<ai;b++){const _=e[i+b];_>o&&(o=_),_>1&&c++,b<3?_===0?h++:d+=_:_===0?u++:l+=_}if(o===0&&h+u===ai)return null;let p=-1,m=0;const v=Math.min(255,Math.max(o+1,200));for(let b=Math.max(1,o);b<=v;b++){const _=b+7>>3,R=ai+c*_+(d+h*b)*r+(l+u*b)*2;if(R===a||R+1===a){let D=!0,L=i+ai;for(let H=0;H<ai;H++){const Y=e[i+H];if(Y>1){const O=wv(e,L,_);if(O.pop!==Y||O.maxBit>=b){D=!1;break}L+=_}}if(D){p=b,m=_;break}}}if(p<=0)return null;const g=new Int32Array(ai).fill(-1);let f=i+ai;for(let b=0;b<ai;b++)e[i+b]>1&&(g[b]=f,f+=m);const M=new DataView(e.buffer,e.byteOffset,e.byteLength),y=new Float32Array(ai*p),x=new Float32Array(p),A=new Int32Array(p);for(let b=0;b<ai;b++){const _=e[i+b],R=b<3&&s===1,D=b<3&&s===2,L=R?4:2,H=b*p,Y=O=>{if(R)return M.getFloat32(O,!0);const K=M.getInt16(O,!0);return D?K/5e3:K};if(_===0){for(let O=0;O<p;O++){const K=Y(f+O*L);y[H+O]=b>=3?K*Gs:K}f+=p*L}else if(_===1){const O=Y(f),K=b>=3?O*Gs:O;for(let V=0;V<p;V++)y[H+V]=K;f+=L}else{const O=g[b];let K=0;for(let et=0;et<p;et++)kv(e,O,et)&&(A[K]=et,x[K]=Y(f+K*L),K++);if(f+=_*L,K===0)continue;const V=x[0];for(let et=0;et<=A[0];et++)y[H+et]=b>=3?V*Gs:V;for(let et=0;et<K-1;et++){const nt=A[et],bt=A[et+1],It=x[et];let N=x[et+1]-It;b>=3&&(N>32768?N-=65536:N<-32768&&(N+=65536));const Q=bt-nt;for(let J=nt;J<=bt;J++){const ht=It+N*((J-nt)/Q);y[H+J]=b>=3?ht*Gs:ht}}const at=x[K-1];for(let et=A[K-1];et<p;et++)y[H+et]=b>=3?at*Gs:at}}let S=1/0,k=-1/0;for(let b=0;b<p;b++){const _=y[p+b];_<S&&(S=_),_>k&&(k=_)}const P=y[2*p+(p-1)]-y[2*p];return{bank:s,id:t,frameCount:p,channels:y,rootYMin:S,rootYMax:k,rootZDelta:P}}function Kc(s,t,e){const i=new Map;if(!t||t.byteLength<64)return i;const n=new DataView(t.buffer,t.byteOffset,t.byteLength),a=n.getUint32(0,!0);if(a<=e||a>=e+t.byteLength)return i;const r=a-e>>>2,o=new Uint32Array(r),c=new Set;for(let d=0;d<r;d++){const l=n.getUint32(d*4,!0);o[d]=l,l>=e&&l<e+t.byteLength&&c.add(l)}const h=Array.from(c).sort((d,l)=>d-l),u=new Map;for(let d=0;d<h.length-1;d++)u.set(h[d],h[d+1]);for(let d=0;d<r;d++){const l=o[d],p=u.get(l);if(p===void 0||p<=l)continue;const m=Sv(s,d,t,l-e,p-e);m&&i.set(d,m)}return i}function Ev(s){const t=performance.now(),e=Kc(1,s.motionBank1,1048576),i=Kc(2,s.motionBank2,2097152),n=s.motionBank1,a=s.motionBank2;if(n&&a&&n.byteLength>=64&&a.byteLength>=64){const r=new DataView(n.buffer,n.byteOffset,n.byteLength),o=new DataView(a.buffer,a.byteOffset,a.byteLength),c=r.getUint32(0,!0),h=o.getUint32(0,!0);if(c>1048576&&c<1048576+n.byteLength&&h>2097152&&h<2097152+a.byteLength){const u=c-1048576>>>2,d=h-2097152>>>2,l=new Map;for(let p=0;p<u;p++){const m=e.get(p);m&&l.set(r.getUint32(p*4,!0),m)}for(let p=0;p<d;p++){if(i.has(p))continue;const m=o.getUint32(p*4,!0);if(m>=1048576&&m<2097152){const v=l.get(m);v&&i.set(p,{...v,bank:2,id:p})}}}}return{bank1:e,bank2:i,totalDecoded:e.size+i.size,decodeTimeMs:performance.now()-t}}const Oe=new Ve,as=new Ve,Qi=new Pe,rs=new Pe;function Ei(s,t,e,i,n,a,r,o){const c=s[e*t+i],h=s[(e+1)*t+i],u=s[(e+2)*t+i];if(a<=1e-4||i===n){o[e]=c,o[e+1]=h,o[e+2]=u;return}const d=s[e*t+n],l=s[(e+1)*t+n],p=s[(e+2)*t+n];r==="YXZ"?(Oe.set(c,h,u,"YXZ"),as.set(d,l,p,"YXZ"),Qi.setFromEuler(Oe),rs.setFromEuler(as),Qi.slerp(rs,a),Oe.setFromQuaternion(Qi,"YXZ"),o[e]=Oe.x,o[e+1]=Oe.y,o[e+2]=Oe.z):r==="XZY"?(Oe.set(c,h,-u,"XZY"),as.set(d,l,-p,"XZY"),Qi.setFromEuler(Oe),rs.setFromEuler(as),Qi.slerp(rs,a),Oe.setFromQuaternion(Qi,"XZY"),o[e]=Oe.x,o[e+1]=Oe.y,o[e+2]=-Oe.z):(Oe.set(c,-u,h,"XYZ"),as.set(d,-p,l,"XYZ"),Qi.setFromEuler(Oe),rs.setFromEuler(as),Qi.slerp(rs,a),Oe.setFromQuaternion(Qi,"XYZ"),o[e]=Oe.x,o[e+1]=Oe.z,o[e+2]=-Oe.y)}function Ca(s,t,e){let i=t-s;return i>Math.PI?i-=Math.PI*2:i<-Math.PI&&(i+=Math.PI*2),s+i*e}function wd(s,t,e,i){const n=s.frameCount,a=s.channels;if(n<=1){for(let u=0;u<ai;u++)i[u]=a[u*n];return}let r=t;e?r=(r%n+n)%n:r=Math.max(0,Math.min(n-1.0001,r));const o=Math.floor(r),c=e?(o+1)%n:Math.min(n-1,o+1),h=r-o;for(let u=0;u<3;u++){const d=u*n;i[u]=a[d+o]+(a[d+c]-a[d+o])*h}Ei(a,n,3,o,c,h,"YXZ",i),Ei(a,n,6,o,c,h,"XZY",i),Ei(a,n,9,o,c,h,"XZY",i),Ei(a,n,12,o,c,h,"XZY",i),i[15]=Ca(a[15*n+o],a[15*n+c],h),Ei(a,n,16,o,c,h,"XZY",i),Ei(a,n,19,o,c,h,"XZY",i),i[22]=Ca(a[22*n+o],a[22*n+c],h),Ei(a,n,23,o,c,h,"XZY",i),Ei(a,n,26,o,c,h,"XZY",i),Ei(a,n,29,o,c,h,"XZY",i),i[32]=Ca(a[32*n+o],a[32*n+c],h),Ei(a,n,33,o,c,h,"XZY",i),Ei(a,n,36,o,c,h,"XZY",i),i[39]=Ca(a[39*n+o],a[39*n+c],h),Ei(a,n,40,o,c,h,"XZY",i)}const $t={idle:18,walkFwd:30,walkBack:32,dashFwd:129,backstep:130,crouch:19,guardHigh:21,guardLow:24,jump:11,p1:0,p3:22,k:1,jp:123,jk:12,hitHigh:54,hitLow:56,juggle:26,knockdown:117,getup:27,ringout:72},Tv=[{bank:1,id:18,label:"B1 #18 — Idle Fighting Stance (30f)"},{bank:1,id:0,label:"B1 #0 — Standing Jab P (12f)"},{bank:1,id:1,label:"B1 #1 — High Side Kick K (25f)"},{bank:1,id:2,label:"B1 #2 — Forward Stepping Punch (16f)"},{bank:1,id:3,label:"B1 #3 — Forward Stepping Kick (25f)"},{bank:1,id:5,label:"B1 #5 — Spinning / Back Kick (25f)"},{bank:1,id:6,label:"B1 #6 — Crouching Low Punch (14f)"},{bank:1,id:7,label:"B1 #7 — Crouching Low Sweep (25f)"},{bank:1,id:8,label:"B1 #8 — Heavy Rising Strike (33f)"},{bank:1,id:10,label:"B1 #10 — Forward Dash (25f)"},{bank:1,id:11,label:"B1 #11 — VF1 High Jump 2.11m (40f)"},{bank:1,id:19,label:"B1 #19 — Crouching Stance (30f)"},{bank:1,id:26,label:"B1 #26 — Knockdown Launch Back (30f)"},{bank:1,id:27,label:"B1 #27 — Knockdown Get-Up (30f)"},{bank:1,id:30,label:"B1 #30 — Walk Forward (16f)"},{bank:1,id:32,label:"B1 #32 — Walk Backward (16f)"},{bank:1,id:36,label:"B1 #36 — Shoulder Throw (40f)"},{bank:1,id:21,label:"B1 #21 — Standing High Guard (5f)"},{bank:1,id:72,label:"B1 #72 — Ring-Out Fall Tumble (25f)"},{bank:1,id:106,label:"B1 #106 — Upright Victory Pose (90f)"},{bank:1,id:179,label:"B1 #179 — Victory Martial Arts Kata (90f)"}],Ji=16515072,os=2097152,Av=16592527,Pv={lau:0,jacky:1,kage:2,"siba-unused":3,wolf:4,sarah:6,pai:7,jeffry:8,akira:11,"lau-2p":12,"jacky-2p":13,"kage-2p":14,"wolf-2p":16,"sarah-2p":17,"pai-2p":18,"jeffry-2p":19,"akira-2p":22};function Rv(s,t,e){const i=Pv[e];if(i===void 0)return null;const n=s.mainCpuRom,a=s.motionBank2;if(!n||!a)return null;const r=new DataView(n.buffer,n.byteOffset,n.byteLength),o=new DataView(a.buffer,a.byteOffset,a.byteLength),c=Ji+n.byteLength,h=os+a.byteLength,u=M=>M>=Ji&&M+4<=c?r.getUint32(M-Ji,!0):M>=os&&M+4<=h?o.getUint32(M-os,!0):0,d=M=>M>=Ji&&M<c?n[M-Ji]:M>=os&&M<h?a[M-os]:0,l=u(Av+i*4);if(l<Ji||l>=c)return null;const p=u(l+114);if(p<Ji||p>=c)return null;const m=M=>{const y=M>>>20&3,x=M&1048575,A=t.byBank[y];if(!A)return null;let S=0,k=A.length-1;for(;S<=k;){const P=S+k>>>1,b=A[P].dwordOffset-x;if(Math.abs(b)<=6)return{bankIdx:y,meta:A[P]};b<0?S=P+1:k=P-1}return null},v=[];let g=0;for(let M=0;M<9;M++){const y=u(p+M*4);if(!y||y<Ji||y>=c){v.push(null);continue}const x=M<4?1:M<8?17:49,A=[];for(let S=0;S<x;S++){const k=u(y+S*4);if(k<os||k+12>h)break;const P=u(k+8),b=m(P);if(!b)break;A.push(b)}A.length>0?(v.push(A),g++):v.push(null)}if(g<4)return null;const f=new Map;for(let M=1;M<=7;M++){const y=u(p+32+M*4);if(y<Ji||y+2>=c)continue;const x=d(y);if(x===0||x>64)continue;const A=[];let S=y+1;for(let k=0;k<12&&S<c;k++){const P=d(S);if(P>=128||P>=9)break;const b=new Uint8Array(x);for(let _=0;_<x&&S+1+_<c;_++)b[_]=d(S+1+_);A.push({partIdx:P,frames:b}),S+=1+x}A.length>0&&f.set(M,{id:M,length:x,tracks:A})}return{fighterId:e,slot:i,parts:v,scripts:f}}function Cv(s,t,e,i){const n=new ce;n.name="v60-face-rig",n.visible=!0,t&&(t.visible=!1),e.add(n);const a={def:s,staticHead:t,faceRoot:n,buildMesh:i,partHolders:Array.from({length:9},()=>new Map),activeVariants:new Int16Array(9).fill(-1),partFrameIdx:new Uint8Array(9),exprCmd:0,exprFrame30:0,stepAccum30:0,lastModeKey:"",victoryHoldSec:0,isFaceActive:!0};return kd(a),a}function Iv(s,t){const e=s.replace(/-2p$/,""),i=t===0;return e==="akira"&&i?{triggerFrame60:80,exprId:1}:(e==="pai"||e==="jeffry")&&i?{triggerFrame60:50,exprId:1}:{triggerFrame60:50,exprId:5}}function Lv(s,t,e){const i=s.def.parts[t];if(!i||i.length===0)return;const n=Math.max(0,Math.min(i.length-1,e)),a=s.activeVariants[t];if(a===n)return;const r=s.partHolders[t];if(a>=0){const c=r.get(a);c&&(c.visible=!1)}let o=r.get(n);if(!o){const c=i[n];o=s.buildMesh(c.bankIdx,c.meta),s.faceRoot.add(o),r.set(n,o)}o.visible=!0,s.activeVariants[t]=n}function Wc(s,t){s.isFaceActive!==t&&(s.isFaceActive=t,s.faceRoot.visible=t,s.staticHead&&(s.staticHead.visible=!t))}function kd(s){for(let t=0;t<9;t++)s.def.parts[t]&&Lv(s,t,s.partFrameIdx[t])}function Cl(s,t,e,i,n,a=!1){if(a){Wc(s,!1);return}if(t==="victory"){const c=Iv(s.def.fighterId,i),h=`vic:${i}`;if(s.lastModeKey!==h&&e<c.triggerFrame60&&(s.lastModeKey=h,s.exprCmd=0,s.exprFrame30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0)),e>=c.triggerFrame60&&s.lastModeKey!==`${h}:fired`&&(s.lastModeKey=`${h}:fired`,s.exprCmd=c.exprId,s.exprFrame30=0,s.stepAccum30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0)),(s.exprCmd&128)!==0){const u=s.exprCmd&127;u>0&&(u&1)===1&&(s.victoryHoldSec+=n,s.victoryHoldSec>=1.25&&s.def.scripts.has(u+1)&&(s.exprCmd=u+1,s.exprFrame30=0,s.victoryHoldSec=0))}}else if(t==="hitstun"||t==="juggle"||t==="ko")s.lastModeKey!=="pain"&&(s.lastModeKey="pain",s.exprCmd=3,s.exprFrame30=0,s.stepAccum30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0));else if(s.lastModeKey!=="neutral"){s.lastModeKey="neutral";const c=s.exprCmd&127;c>0&&(c&1)===1&&s.def.scripts.has(c+1)?(s.exprCmd=c+1,s.exprFrame30=0,s.stepAccum30=0):c===0&&s.partFrameIdx.fill(0)}const r=s.exprCmd&127,o=(s.exprCmd&128)!==0;if(r>0){const c=s.def.scripts.get(r);if(!c)s.exprCmd=0,s.partFrameIdx.fill(0);else if(o)(r&1)===0&&(s.exprCmd=0,s.partFrameIdx.fill(0));else{s.stepAccum30+=Math.max(0,Math.min(.1,n));const h=1/30;for(s.exprFrame30===0&&(s.stepAccum30=Math.max(s.stepAccum30,h));s.stepAccum30>=h&&(s.exprCmd&128)===0;){s.stepAccum30-=h;let u=s.exprFrame30+1;u>=c.length&&(s.exprCmd|=128,u=c.length),s.exprFrame30=u;const d=Math.max(0,Math.min(c.length-1,u-1));for(const l of c.tracks)s.partFrameIdx[l.partIdx]=l.frames[d]}}}Wc(s,!0),kd(s)}const Ce=[{id:"akira",name:"Akira Yuki (結城 晶)",bankIndex:0,baseObjectIndex:449,defaultPaletteId:"vf1-arcade",description:"Bank 0 #449–#464 + 白鉢巻(#465)・黒帯(#466–#467) — 八極拳",neckYScale:.99,hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"head",anchor:[-.016,.138,-.106],basePitchX:.3,baseYawY:-.24,objectIds:[465,465,465],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[-.03,-.018,.116],basePitchX:-.1,baseYawY:-.18,objectIds:[466,467],stiffness:15,damping:1.9,inertia:5}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.75,.75]},{id:"pai",name:"Pai Chan (パイ・チェン)",bankIndex:0,baseObjectIndex:194,defaultPaletteId:"vf1-arcade",description:"Bank 0 #194–#209 + 帽子(#210) + 髪飾り房(#212–#221) — 燕青拳",partFallback:{12:{bank:0,obj:133},13:{bank:0,obj:134}},headProp:{objectId:210,pos:[0,.18,-.005],rot:[Math.PI,0,0],scale:10},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau",name:"Lau Chan (ラウ・チェン)",bankIndex:0,baseObjectIndex:51,defaultPaletteId:"vf1-arcade",description:"Bank 0 #51–#66 + 辮髪チェーン(#67×5+#72) — 虎燕拳",partFallback:{6:{bank:0,obj:58},7:{bank:0,obj:57}},headZOffset:.02,hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf",name:"Wolf Hawkfield (ウルフ)",bankIndex:0,baseObjectIndex:158,defaultPaletteId:"vf1-arcade",description:"Bank 0 #158–#173 + 後ろ髪(#176×2+#177) — プロレス",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry",name:"Jeffry McWild (ジェフリー)",bankIndex:0,baseObjectIndex:73,defaultPaletteId:"vf1-arcade",description:"Bank 0 #73–#88 + ドレッド房(#89×3) — 褐色肌・髭・パンクラチオン",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage",name:"Kage-Maru (影丸)",bankIndex:0,baseObjectIndex:90,defaultPaletteId:"vf1-arcade",description:"Bank 0 #90–#105 + 素顔頭部(#108) + 着脱額当て(#107) + 垂れ(#110–#120) — 葉隠流柔術",partFallback:{5:{bank:0,obj:108}},headProp:{objectId:107,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:.85},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[110,111,112,113,114],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[116,117,118,119,120],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah",name:"Sarah Bryant (サラ)",bankIndex:0,baseObjectIndex:121,defaultPaletteId:"vf1-arcade",description:"Bank 0 #121–#136 + ポニーテール(#137–#141×6節 V60 ROM準拠) — マーシャルアーツ",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky",name:"Jacky Bryant (ジャッキー)",bankIndex:0,baseObjectIndex:142,defaultPaletteId:"vf1-arcade",description:"Bank 0 #142–#157 — 逆立て金髪・黒タンクトップ・截拳道",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"dural",name:"Dural (デュラル)",bankIndex:0,baseObjectIndex:222,defaultPaletteId:"dural-chrome",description:"Bank 0 #222–#237 — 全身クローム金属シェーディング（bit 18 / 0x105）",headZOffset:.012,handMorphBank1:{rightStart:598,leftStart:614,frameCount:16,forceChrome:!0},stanceHandOpen:[.85,.85]},{id:"akira-2p",name:"Akira Yuki 2P (結城 晶 2P)",bankIndex:0,baseObjectIndex:468,defaultPaletteId:"vf1-arcade",description:"Bank 0 #468–#483 + 白鉢巻(B3#202)・赤黒リストバンド — 2P カラー衣装",hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"head",anchor:[-.016,.138,-.106],basePitchX:.3,baseYawY:-.24,objectIds:[465,465,465],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[-.03,-.018,.116],basePitchX:-.1,baseYawY:-.18,objectIds:[466,467],stiffness:15,damping:1.9,inertia:5}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.75,.75]},{id:"pai-2p",name:"Pai Chan 2P (パイ・チェン 2P)",bankIndex:0,baseObjectIndex:365,defaultPaletteId:"vf1-arcade",description:"Bank 0 #365–#382 — 2P ピンク＆イエロー衣装 + 2P帽子(B3#182 / #368) + 髪飾り房",partFallback:{3:{bank:0,obj:369},4:{bank:0,obj:370},5:{bank:0,obj:378},6:{bank:0,obj:372},7:{bank:0,obj:373},8:{bank:0,obj:374},9:{bank:0,obj:375},10:{bank:0,obj:376},11:{bank:0,obj:377},12:{bank:0,obj:379},13:{bank:0,obj:380},14:{bank:0,obj:381},15:{bank:0,obj:382}},headProp:{objectId:368,pos:[0,.18,-.005],rot:[Math.PI,0,0],scale:1},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau-2p",name:"Lau Chan 2P (ラウ・チェン 2P)",bankIndex:0,baseObjectIndex:383,defaultPaletteId:"vf1-arcade",description:"Bank 0 #383–#398 — 2P ゴールド＆ブラック衣装 + 辮髪チェーン",partFallback:{6:{bank:0,obj:390},7:{bank:0,obj:389}},headZOffset:.02,hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf-2p",name:"Wolf Hawkfield 2P (ウルフ 2P)",bankIndex:0,baseObjectIndex:270,defaultPaletteId:"vf1-arcade",description:"Bank 0 #270–#285 — 2P ブラック＆シルバー衣装 + 後ろ髪",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry-2p",name:"Jeffry McWild 2P (ジェフリー 2P)",bankIndex:0,baseObjectIndex:302,defaultPaletteId:"vf1-arcade",description:"Bank 0 #302–#317 — 2P ダークグリーンパンツ衣装 + ドレッド房",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage-2p",name:"Kage-Maru 2P (影丸 2P)",bankIndex:0,baseObjectIndex:334,defaultPaletteId:"vf1-arcade",description:"Bank 0 #334–#364 + 黒頭巾(B3#125)・漆黒忍装束 + 着脱額当て(#337) + 黒垂れ(#353–#363)",partFallback:{3:{bank:0,obj:338},4:{bank:0,obj:339},5:{bank:0,obj:347},6:{bank:0,obj:341},7:{bank:0,obj:342},8:{bank:0,obj:343},9:{bank:0,obj:344},10:{bank:0,obj:345},11:{bank:0,obj:346},12:{bank:0,obj:348},13:{bank:0,obj:349},14:{bank:0,obj:350},15:{bank:0,obj:351}},headProp:{objectId:337,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:8.5},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[353,354,355,356,357],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[359,360,361,362,363],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah-2p",name:"Sarah Bryant 2P (サラ 2P)",bankIndex:0,baseObjectIndex:318,defaultPaletteId:"vf1-arcade",description:"Bank 0 #318–#333 — 2P ダークネイビー＆ブラック衣装 + ポニーテール(6節 V60 ROM準拠)",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky-2p",name:"Jacky Bryant 2P (ジャッキー 2P)",bankIndex:0,baseObjectIndex:286,defaultPaletteId:"vf1-arcade",description:"Bank 0 #286–#301 — 2P ダーククリムゾン衣装",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"siba-unused",name:"[未実装] Siba (シバ・アラビア拳法)",bankIndex:0,baseObjectIndex:178,defaultPaletteId:"vf1-arcade",description:"Bank 0 #178–#193 — 開発終盤でアキラと差し替えられた幻のボツキャラ",handMorphBank1:{rightStart:310,leftStart:342,frameCount:32},stanceHandOpen:[.55,.45]},{id:"beta-b1-278",name:"[試作] Beta Fighter A (Bank 1 #278)",bankIndex:1,baseObjectIndex:278,defaultPaletteId:"vf1-arcade",description:"Bank 1 #278–#293 — ROM内に残存する試作モデルA",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]},{id:"beta-b1-294",name:"[試作] Beta Fighter B (Bank 1 #294)",bankIndex:1,baseObjectIndex:294,defaultPaletteId:"vf1-arcade",description:"Bank 1 #294–#309 — 胸傷のある試作モデルB",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]}],Yc=8;function Xc(s,t,e,i,n,a,r,o,c,h,u){var st,Rt,Pt,Kt,ge,Re,he,li,ki,Is;const d=t.byBank[e.bankIndex],l=e.baseObjectIndex,p=[],m=[],v=[],g=[];let f=0,M=0;const y=oe=>{var Ne,Fe;const Vt=(Ne=e.partFallback)==null?void 0:Ne[oe];if(Vt){const ve=(Fe=t.byBank[Vt.bank])==null?void 0:Fe[Vt.obj];if(ve)return{bankIdx:Vt.bank,meta:ve}}const le=l+oe,Zt=le>=0&&le<d.length?d[le]:null;return Zt?{bankIdx:e.bankIndex,meta:Zt}:null},x={polyColorIndices:s.polyColorIndices,romPaletteRgb555:s.romPaletteRgb555,useTrueRomColors:i.id!=="material-debug"},A=(oe,Vt,le,Zt,Ne,Fe=0,ve=0,Ze=0,xe=!0,Ge=!1,_e=1)=>{const mi=s.polyBanks[oe],ke=fr(mi,Vt,i,x);if(_e!==1){const ut=ke.geometry.getAttribute("position");if(ut){for(let Ct=0;Ct<ut.count;Ct++)ut.setXYZ(Ct,ut.getX(Ct)*_e,ut.getY(Ct)*_e,ut.getZ(Ct)*_e);ut.needsUpdate=!0,ke.geometry.computeBoundingBox(),ke.geometry.computeBoundingSphere()}const dt=ke.normalLines.getAttribute("position");if(dt){for(let Ct=0;Ct<dt.count;Ct++)dt.setXYZ(Ct,dt.getX(Ct)*_e,dt.getY(Ct)*_e,dt.getZ(Ct)*_e);dt.needsUpdate=!0}}if(Ge){const ut=ke.geometry.getAttribute("aM1Flags"),dt=ke.geometry.getAttribute("color");if(ut&&dt){for(let Ct=0;Ct<ut.count;Ct++)ut.setY(Ct,1),dt.setXYZ(Ct,.96,.98,1);ut.needsUpdate=!0,dt.needsUpdate=!0}}const Gi=e.id==="sarah"&&oe===0&&Vt.objectIndex===126||e.id==="sarah-2p"&&oe===0&&Vt.objectIndex===323,Ii=e.id==="lau"&&oe===0&&Vt.objectIndex===56||e.id==="lau-2p"&&oe===0&&Vt.objectIndex===388,Li=e.id==="wolf"&&oe===0&&Vt.objectIndex===163||e.id==="wolf-2p"&&oe===0&&Vt.objectIndex===275,T=e.id==="jeffry"&&oe===0&&Vt.objectIndex===78,U=e.id==="pai-2p"&&oe===0&&Vt.objectIndex===378;if(Gi||Ii||Li||T||U){const ut=ke.geometry,dt=ut.getAttribute("position"),Ct=ut.getAttribute("normal"),Bt=ut.getAttribute("color"),Lt=ut.getAttribute("aM1Flags");if(dt&&Bt){const Yt=Math.floor(dt.count/3),ne=[];for(let se=0;se<Yt;se++){const Jt=se*3,Wt=(dt.getX(Jt)+dt.getX(Jt+1)+dt.getX(Jt+2))/3;if(Gi){let Ft=!1;for(let ue=0;ue<3;ue++){const te=Jt+ue;Bt.getZ(te)>.7&&Bt.getX(te)<.65&&(Ft=!0)}if(Wt<-.115&&!Ft)continue}else if(Ii){if(Wt<-.108)continue}else if(Li){if(Wt<-.112)continue}else if(T){if(se>=380&&se<=727||se>=1099)continue}else if(U&&se>=740&&se<=1146){const Ft=(dt.getY(Jt)+dt.getY(Jt+1)+dt.getY(Jt+2))/3,ue=(dt.getZ(Jt)+dt.getZ(Jt+1)+dt.getZ(Jt+2))/3;if(Math.abs(Ft)>.095||ue<.095||Wt<-.085)continue}ne.push(se)}if(ne.length<Yt){const se=ne.length*3,Jt=new Float32Array(se*3),Wt=Ct?new Float32Array(se*3):null,Ft=new Float32Array(se*3),ue=Lt?new Float32Array(se*Lt.itemSize):null,te=Lt?Lt.itemSize:0;for(let Ke=0;Ke<ne.length;Ke++){const dn=ne[Ke]*3,Qe=Ke*3;for(let zi=0;zi<3;zi++){const ae=dn+zi,ye=Qe+zi;if(Jt[ye*3]=dt.getX(ae),Jt[ye*3+1]=dt.getY(ae),Jt[ye*3+2]=dt.getZ(ae),Wt&&Ct&&(Wt[ye*3]=Ct.getX(ae),Wt[ye*3+1]=Ct.getY(ae),Wt[ye*3+2]=Ct.getZ(ae)),Ft[ye*3]=Bt.getX(ae),Ft[ye*3+1]=Bt.getY(ae),Ft[ye*3+2]=Bt.getZ(ae),ue&&Lt)for(let ze=0;ze<te;ze++)ue[ye*te+ze]=Lt.array[ae*te+ze]}}ut.setAttribute("position",new Ae(Jt,3)),Wt&&ut.setAttribute("normal",new Ae(Wt,3)),ut.setAttribute("color",new Ae(Ft,3)),ue&&ut.setAttribute("aM1Flags",new Ae(ue,te)),ut.computeBoundingSphere()}}}p.push(ke.geometry,ke.normalLines),xe&&(f+=ke.emittedTriangles,M++);const X=new ce;X.position.set(Fe,ve,Ze),X.rotation.set(le,Zt,Ne);const j=new me(ke.geometry,n);j.frustumCulled=!1,X.add(j);const z=new me(ke.geometry,r);z.visible=c,z.frustumCulled=!1,z.matrixAutoUpdate=!1,X.add(z),m.push(z);const ot=new me(ke.geometry,a);ot.visible=h,ot.frustumCulled=!1,X.add(ot),v.push(ot);const yt=new ur(ke.normalLines,o);return yt.visible=u,yt.frustumCulled=!1,yt.matrixAutoUpdate=!1,X.add(yt),g.push(yt),X},S=(oe,Vt,le,Zt,Ne,Fe=0,ve=0,Ze=0)=>{var ke;const xe=y(Vt);if(!xe)return null;if(Vt===5&&e.id==="jacky-2p"&&((ke=t.byBank[0])!=null&&ke[147])){const Gi=t.byBank[0][147],Ii=A(0,Gi,le,Zt,Ne,Fe,ve,Ze,!0,!1,1);return oe.add(Ii),Gi}const Ge=Math.max(xe.meta.sizeX,xe.meta.sizeY,xe.meta.sizeZ),_e=Vt===5&&Ge>0&&Ge<.08?10:1,mi=A(xe.bankIdx,xe.meta,le,Zt,Ne,Fe,ve,Ze,!0,!1,_e);return oe.add(mi),xe.meta},k=(oe,Vt,le)=>{const Zt=e.handMorphBank1,Ne=t.byBank[1];if(Zt&&Ne){const Fe=le==="L"?Zt.leftStart:Zt.rightStart,ve=Zt.frameCount-1,Ze=[];for(let xe=0;xe<Yc;xe++){const Ge=Math.round(xe/(Yc-1)*ve),_e=Ne[Fe+Ge];if(!_e)continue;const mi=A(1,_e,Math.PI,0,0,0,0,0,xe===0,Zt.forceChrome??!1);mi.visible=xe===0,oe.add(mi),Ze.push(mi)}if(Ze.length>=2)return{holders:Ze,activeIdx:0,currentOpen:0}}return S(oe,Vt,Math.PI,0,0),null},P=((st=y(8))==null?void 0:st.meta)??null,b=((Rt=y(11))==null?void 0:Rt.meta)??null,_=((Pt=y(9))==null?void 0:Pt.meta)??null,R=((Kt=y(3))==null?void 0:Kt.meta)??null,D=((ge=y(0))==null?void 0:ge.meta)??null,L=((Re=y(6))==null?void 0:Re.meta)??null,H=((he=y(14))==null?void 0:he.meta)??null,Y=P?Math.max(.11,P.maxX*.56):.14,O=b?b.maxX:.4,K=b?Math.max(.32,b.maxX*.94):.39,V=L&&L.minX<0&&L.minX>-.15?L.minX:-.075,at=b?Math.max(O*.66,Math.min(O*.78,O*.92+V)):.28,et=b?Math.max(.14,b.sizeZ*.44):.185,nt=P?Math.max(.085,P.sizeZ*.29):.105,bt=_?Math.max(.35,_.maxX*.9):.4,It=R?Math.max(.38,R.maxX*.9):.41,W=D?Math.max(.08,D.maxY+.015):.115,N=H&&H.minX<0&&H.minX>-.1?H.minX:-.032,Q=L?Math.max(.22,Math.min(.3,L.maxX+N)):.25,J=H?Math.max(.18,H.maxX*.88):.2,ht=Y+bt+It+W,wt=new ce,St=new ce;St.rotation.y=Math.PI,wt.add(St);const Ut=new ce;Ut.rotation.order="YXZ",Ut.position.set(0,ht*.88,0),St.add(Ut);const Mt=Math.PI,Gt=new Me().makeBasis(new F(0,1,0),new F(0,0,1),new F(1,0,0)),I=new Ve().setFromRotationMatrix(Gt),zt=new Me().makeBasis(new F(0,0,-1),new F(-1,0,0),new F(0,1,0)),rt=new Ve().setFromRotationMatrix(zt),ft=new ce;ft.rotation.order="XZY",Ut.add(ft),S(ft,11,Math.PI,0,0,0,0,0);const lt=new ce;lt.rotation.order="XZY";const Ot=e.neckYScale?K*e.neckYScale:O-.008;lt.position.set(Ot,-(e.headZOffset??.012),0),ft.add(lt),S(lt,5,0,0,0,0,0,0);const ct=lt.children[lt.children.length-1]??null;e.id==="kage-2p"&&ct&&ct.traverse(oe=>{if(oe instanceof me&&oe.geometry){const Vt=oe.geometry.getAttribute("color");if(Vt){for(let le=0;le<Vt.count;le++)Vt.getX(le)>.65&&Vt.getY(le)<.15&&Vt.getZ(le)<.15&&Vt.setXYZ(le,.1,.1,.1);Vt.needsUpdate=!0}}});const C=Rv(s,t,e.id),w=C?Cv(C,ct,lt,(oe,Vt)=>A(oe,Vt,0,0,0,0,0,0,!1,!1,1)):null,G=[],q=new ce;q.rotation.copy(I),lt.add(q);let tt=null;if(e.headProp){const oe=(li=t.byBank[0])==null?void 0:li[e.headProp.objectId];if(oe){const Vt=A(0,oe,e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2],e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2],!0,!1),le=e.headProp.scaleVec??[e.headProp.scale,e.headProp.scale,e.headProp.scale];Vt.scale.set(le[0],le[1],le[2]),w&&(Vt.visible=!1),q.add(Vt),tt={mesh:Vt,restParent:q,restPos:new F(e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2]),restRot:new Ve(e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2]),restScale:e.headProp.scale,restScaleVec:new F(le[0],le[1],le[2]),detached:!1,worldPos:new F,worldVel:new F,angVel:new F,settled:!1}}}const $=new ce;$.rotation.order="XZY",$.position.set(at,0,-et),ft.add($),S($,7,Math.PI,0,0);const _t=new ce;_t.position.set(Q,0,0),$.add(_t),S(_t,15,Math.PI,0,0);const xt=new ce;xt.rotation.order="XZY",xt.position.set(J,0,0),_t.add(xt);const pt=k(xt,13,"L"),mt=new ce;mt.rotation.order="XZY",mt.position.set(at,0,+et),ft.add(mt),S(mt,6,Math.PI,0,0);const it=new ce;it.position.set(Q,0,0),mt.add(it),S(it,14,Math.PI,0,0);const gt=new ce;gt.rotation.order="XZY",gt.position.set(J,0,0),it.add(gt);const At=k(gt,12,"R"),Et=new ce;Et.rotation.order="XZY",Ut.add(Et),S(Et,8,Math.PI,0,0,0,0,0);const vt=new ce;if(vt.rotation.copy(rt),Et.add(vt),e.hairChains){const oe=s.polyBanks[0],Vt=t.byBank[0];for(let le=0;le<e.hairChains.length;le++){const Zt=e.hairChains[le],Ne=Zt.attachTo??"head";let Fe=Ne==="pelvis"?vt:q;for(let ve=0;ve<Zt.objectIds.length;ve++){const Ze=Zt.objectIds[ve],xe=Vt[Ze];if(!xe)continue;const Ge=fr(oe,xe,i,x);p.push(Ge.geometry,Ge.normalLines),f+=Ge.emittedTriangles,M++;const _e=new ce;_e.rotation.order="YXZ";const mi=ve===0?Zt.basePitchX:.04,ke=ve===0?Zt.baseYawY??0:0,Gi=Zt.segSpacingScale??.88,Ii=Zt.meshScale??1;if(ve===0)_e.position.set(Zt.anchor[0],Zt.anchor[1],Zt.anchor[2]),_e.rotation.set(mi,ke,0);else{const Bt=Vt[Zt.objectIds[ve-1]],Lt=(ki=Zt.stepLengths)==null?void 0:ki[ve-1],Yt=Lt!==void 0?Lt:Bt?Math.max(.036,Bt.maxY*Gi*Ii):.065;_e.position.set(0,-Yt,0)}Fe.add(_e);const Li=new ce;if(Li.rotation.set(Math.PI,0,0),Ii!==1&&Li.scale.setScalar(Ii),Zt.colorOverride!==void 0){const Bt=Ge.geometry.getAttribute("color");if(Bt){const Lt=new ie(Zt.colorOverride);for(let Yt=0;Yt<Bt.count;Yt++)Bt.setXYZ(Yt,Lt.r,Lt.g,Lt.b);Bt.needsUpdate=!0}}const T=new me(Ge.geometry,n);T.frustumCulled=!1,Li.add(T);const U=new me(Ge.geometry,r);U.visible=c,U.frustumCulled=!1,U.matrixAutoUpdate=!1,Li.add(U),m.push(U);const X=new ur(Ge.normalLines,o);X.visible=u,X.frustumCulled=!1,X.matrixAutoUpdate=!1,Li.add(X),g.push(X),_e.add(Li);const j=Ne==="pelvis"?vt:q,z=(Is=Zt.stepLengths)==null?void 0:Is[ve],ot=z!==void 0?z:Math.max(.036,(xe.maxY>.005?xe.maxY:.075)*Gi*Ii),yt=new F(0,-1,0).applyEuler(new Ve(Zt.basePitchX*(ve===0?1:Math.pow(.7,ve)),Zt.baseYawY??0,0,"YXZ")).normalize(),ut=Zt.stiffness??12,dt=Zt.damping??.89,Ct=Zt.inertia??1;G.push({node:_e,parentNode:Fe,anchorNode:j,attachTo:Ne,detachWithHeadProp:Zt.detachWithHeadProp??!1,basePitchX:mi,baseYawY:ke,linkIndex:ve,chainId:le,segLen:ot,restDirLocal:yt,tipWorld:new F,prevTipWorld:new F,hasVerletInit:!1,angleX:mi,angleZ:0,velX:0,velZ:0,stiffness:ut,damping:dt,inertia:Ct,springUp:Zt.springUp??!1}),Fe=_e}}}const Ht=new ce;Ht.rotation.order="XZY",Ht.position.set(Y,0,-nt),Et.add(Ht),S(Ht,10,Math.PI,0,0);const Nt=new ce;Nt.position.set(bt,0,0),Ht.add(Nt),S(Nt,4,Math.PI,0,0);const Qt=new ce;Qt.rotation.order="XZY",Qt.position.set(It,0,0),Nt.add(Qt),S(Qt,1,0,0,Mt);const B=new ce;B.rotation.order="XZY",B.position.set(Y,0,+nt),Et.add(B),S(B,9,Math.PI,0,0);const kt=new ce;kt.position.set(bt,0,0),B.add(kt),S(kt,3,Math.PI,0,0);const Z=new ce;return Z.rotation.order="XZY",Z.position.set(It,0,0),kt.add(Z),S(Z,0,0,0,Mt),{def:e,root:wt,motionRoot:St,rootPose:Ut,joints:{pelvis:Et,torso:ft,head:lt,shoulderL:$,elbowL:_t,wristL:xt,shoulderR:mt,elbowR:it,wristR:gt,hipL:Ht,kneeL:Nt,ankleL:Qt,hipR:B,kneeR:kt,ankleR:Z},headProp:tt,hairLinks:G,hairPhysics:{prevHeadPos:new F,prevHeadVel:new F,prevHeadForward:new F(0,0,1),prevPelvisPos:new F,prevPelvisVel:new F,prevPelvisForward:new F(0,0,1),initialized:!1},handMorphL:pt,handMorphR:At,faceRig:w,basePelvisY:ht,footSoleDepth:W,blendChannels:new Float32Array(ai),blendQuats:Array.from({length:12},()=>new Pe),hasBlendInit:!1,totalTriangles:f,partCount:M,geometries:p,wireMeshes:m,shadowMeshes:v,normalLines:g,dispose:()=>{for(const oe of p)oe.dispose()}}}function jc(s,t,e){if(!s||s.holders.length<2)return;const i=Math.max(0,Math.min(1,t));s.currentOpen+=(i-s.currentOpen)*e;const n=Math.round(s.currentOpen*(s.holders.length-1));n!==s.activeIdx&&(s.holders[s.activeIdx].visible=!1,s.holders[n].visible=!0,s.activeIdx=n)}function Fn(s,t,e,i=.28){jc(s.handMorphL,t,i),jc(s.handMorphR,e,i)}function Dv(s,t,e,i,n){var a;s.faceRig&&Cl(s.faceRig,t,e,i,n,!!((a=s.headProp)!=null&&a.detached))}const qc=new Pe,xn=new Pe,$c=new F,Zc=new F,Qc=new Pe,Jc=new F,th=new Pe,eh=new Ve;function Fv(s,t,e,i,n){const a=s.headProp;if(!(!a||a.detached)){s.root.updateMatrixWorld(!0),a.mesh.getWorldPosition(a.worldPos),a.mesh.getWorldQuaternion(Qc),a.mesh.getWorldScale(Jc),a.mesh.visible=!0,t.add(a.mesh),a.mesh.position.copy(a.worldPos),a.mesh.quaternion.copy(Qc),a.mesh.scale.copy(Jc),a.worldVel.set(e,i,n),a.angVel.set((Math.random()>.5?1:-1)*(8.5+Math.random()*5),(Math.random()-.5)*9,(Math.random()>.5?1:-1)*(6.5+Math.random()*4.5)),a.detached=!0,a.settled=!1,s.faceRig&&Cl(s.faceRig,"knockdown",0,0,0,!0);for(const r of s.hairLinks)r.detachWithHeadProp&&r.linkIndex===0&&(r.node.visible=!1)}}function Bv(s){const t=s.headProp;if(t){t.mesh.parent!==t.restParent&&t.restParent.add(t.mesh),t.mesh.position.copy(t.restPos),t.mesh.rotation.copy(t.restRot),t.mesh.scale.copy(t.restScaleVec),t.mesh.visible=!s.faceRig,t.detached=!1,t.settled=!1,t.worldVel.set(0,0,0),t.angVel.set(0,0,0),s.faceRig&&Cl(s.faceRig,"idle",0,0,0,!1);for(const e of s.hairLinks)e.detachWithHeadProp&&e.linkIndex===0&&(e.node.visible=!0)}}function Ov(s,t,e=4.05){const i=s.headProp;if(!i||!i.detached||i.settled)return;const n=Math.min(Math.max(t,1/240),1/30);i.worldVel.y-=14.8*n,i.worldPos.addScaledVector(i.worldVel,n),eh.set(i.angVel.x*n,i.angVel.y*n,i.angVel.z*n),th.setFromEuler(eh),i.mesh.quaternion.premultiply(th).normalize();const r=Math.abs(i.worldPos.x)<e&&Math.abs(i.worldPos.z)<e?.05:-.5;i.worldPos.y<=r&&(i.worldPos.y=r,Math.abs(i.worldVel.y)>.55?(i.worldVel.y=-i.worldVel.y*.44,i.worldVel.x*=.68,i.worldVel.z*=.68,i.angVel.multiplyScalar(.55)):(i.worldVel.y=0,i.worldVel.x*=.78,i.worldVel.z*=.78,i.angVel.multiplyScalar(.7),i.worldVel.lengthSq()<.008&&i.angVel.lengthSq()<.04&&(i.settled=!0))),i.mesh.position.copy(i.worldPos)}const Uv=new F(0,-1,0),Nv=new F(0,1,0),tn=new F,ls=new F,Ia=new F,Xe=new F,ti=new F,zs=new F,Hs=new F,so=new F,ao=new F,La=new F,Ai=new F,cs=new Pe,ro=new Pe,ih=new Pe;function hs(s,t,e){Ai.subVectors(s,t);const i=Ai.lengthSq();i<e*e&&(i<1e-6?s.set(t.x,t.y,t.z-e):(Ai.multiplyScalar(e/Math.sqrt(i)),s.copy(t).add(Ai)))}function ar(s,t,e=!1){if(s.hairLinks.length===0)return;const i=Math.min(Math.max(t,1/240),1/30);e||s.root.updateMatrixWorld(!0),s.joints.head.getWorldPosition(zs),s.joints.head.getWorldQuaternion(qc),Ai.set(0,0,.095).applyQuaternion(qc),zs.add(Ai),s.joints.torso.getWorldPosition(Hs),s.joints.torso.getWorldQuaternion(xn),so.copy(Hs),ao.copy(Hs),Ai.set(.26,0,0).applyQuaternion(xn),Hs.add(Ai),Ai.set(.15,0,0).applyQuaternion(xn),so.add(Ai),Ai.set(.04,0,0).applyQuaternion(xn),ao.add(Ai),s.joints.pelvis.getWorldPosition(La);const a=La.y<0||zs.y<.05?-.49:s.root.position.y+.02,r=zs.y-a<.42,o=Math.pow(.76,i*60),c=i*i,h=.065*(i*60),u=h*h;for(let d=0;d<s.hairLinks.length;d++){const l=s.hairLinks[d],p=l.linkIndex===0,m=l.attachTo==="pelvis";if(tn.copy(l.node.position).applyMatrix4(l.parentNode.matrixWorld),l.anchorNode.getWorldQuaternion(cs),ls.copy(l.restDirLocal).applyQuaternion(cs).normalize(),!l.hasVerletInit||tn.distanceToSquared(l.tipWorld)>2.25)l.tipWorld.copy(tn).addScaledVector(ls,l.segLen),l.prevTipWorld.copy(l.tipWorld),l.hasVerletInit=!0;else{Ia.subVectors(l.tipWorld,l.prevTipWorld).multiplyScalar(o);const g=Ia.lengthSq();if(g>u&&Ia.multiplyScalar(h/Math.sqrt(g)),l.prevTipWorld.copy(l.tipWorld),l.tipWorld.add(Ia),l.springUp)l.tipWorld.y-=2.2*c,l.tipWorld.addScaledVector(ls,48*c);else{const f=m?15:13.5;l.tipWorld.y-=f*c;const y=(p?5.5:3.2)*(r?.15:1);l.tipWorld.addScaledVector(ls,y*c)}}Xe.subVectors(l.tipWorld,tn);const v=Xe.length();if(v>1e-5?Xe.multiplyScalar(1/v):Xe.copy(ls),l.tipWorld.copy(tn).addScaledVector(Xe,l.segLen),l.parentNode.getWorldQuaternion(xn),xn.invert(),ti.copy(Xe).applyQuaternion(xn).normalize(),l.springUp){const g=Math.max(-1,Math.min(1,ti.dot(l.restDirLocal))),f=Math.acos(g),M=.48;if(f>M){const y=M/f;ti.lerpVectors(l.restDirLocal,ti,y).normalize(),l.parentNode.getWorldQuaternion(cs),Xe.copy(ti).applyQuaternion(cs).normalize(),l.tipWorld.copy(tn).addScaledVector(Xe,l.segLen)}}else{const g=p?r?2.35:1.48:r?1.15:.78,f=Math.max(-1,Math.min(1,-ti.y));if(Math.acos(f)>g){const y=Math.sin(g),x=Math.cos(g),A=Math.hypot(ti.x,ti.z);A>1e-5?ti.set(ti.x/A*y,-x,ti.z/A*y):ti.set(0,-x,-y),l.parentNode.getWorldQuaternion(cs),Xe.copy(ti).applyQuaternion(cs).normalize(),l.tipWorld.copy(tn).addScaledVector(Xe,l.segLen)}}if(!l.springUp)for(let g=0;g<3;g++){m?hs(l.tipWorld,La,.105):(hs(l.tipWorld,La,.122),hs(l.tipWorld,ao,.128),hs(l.tipWorld,so,.132),hs(l.tipWorld,Hs,.124),hs(l.tipWorld,zs,.12)),l.tipWorld.y<a&&(l.tipWorld.y=a),Xe.subVectors(l.tipWorld,tn);const f=Xe.length();f>1e-5?Xe.multiplyScalar(1/f):Xe.copy(ls),l.tipWorld.copy(tn).addScaledVector(Xe,l.segLen)}ti.copy(Xe).applyQuaternion(xn).normalize(),ro.setFromUnitVectors(Uv,ti),l.baseYawY!==0?(ih.setFromAxisAngle(Nv,l.baseYawY),l.node.quaternion.copy(ro).multiply(ih)):l.node.quaternion.copy(ro),l.node.updateMatrixWorld(!1)}}const nh=new Float32Array(ai),sh=new Ve,oo=new Pe,Da=new Pe,zn=new Pe;function cl(s,t,e,i,n,a,r){sh.set(t,e,i,n),oo.setFromEuler(sh),r&&a<.999?s.slerp(oo,a):s.copy(oo)}function Hi(s,t,e,i,n,a,r,o){cl(t,e,i,n,a,r,o),s.quaternion.copy(t)}function Sd(s,t,e,i,n){const a=(n==null?void 0:n.applyRootXZ)??!1,r=(n==null?void 0:n.applyRootY)??!0,o=(n==null?void 0:n.allowNegativeRootY)??!1,c=(n==null?void 0:n.blendAlpha)??1,h=s.hasBlendInit,u=s.blendChannels;if(h&&c<.999){for(let M=0;M<3;M++)u[M]+=(t[M]-u[M])*c;for(const M of[15,22,32,39]){let y=t[M]-u[M];y>Math.PI?y-=Math.PI*2:y<-Math.PI&&(y+=Math.PI*2),u[M]+=y*c}}else u.set(t);const d=s.basePelvisY/1.15,l=a?u[0]:0,p=r?o?u[1]*d:Math.max(.08,u[1]*d):s.basePelvisY*.84,m=a?-u[2]:0;s.rootPose.position.set(l,p,m);const v=s.blendQuats,g=s.joints;if(Hi(s.rootPose,v[0],t[3],t[4],-t[5],"YXZ",c,h),Hi(g.torso,v[1],t[6],t[7],-t[8],"XZY",c,h),Hi(g.head,v[2],t[9],t[10],-t[11],"XZY",c,h),Hi(g.shoulderR,v[3],t[12],t[13],-t[14],"XZY",c,h),g.elbowR.rotation.set(0,0,-u[15]),Hi(g.wristR,v[4],t[16],t[17],-t[18],"XZY",c,h),Hi(g.shoulderL,v[5],t[19],t[20],-t[21],"XZY",c,h),g.elbowL.rotation.set(0,0,-u[22]),Hi(g.wristL,v[6],t[23],t[24],-t[25],"XZY",c,h),Hi(g.pelvis,v[7],t[26],t[27],-t[28],"XZY",c,h),Hi(g.hipR,v[8],t[29],t[30],-t[31],"XZY",c,h),g.kneeR.rotation.set(0,0,-u[32]),Hi(g.hipL,v[10],t[36],t[37],-t[38],"XZY",c,h),g.kneeL.rotation.set(0,0,-u[39]),cl(v[9],t[33],t[34],-t[35],"XZY",c,h),Da.copy(s.rootPose.quaternion).multiply(g.pelvis.quaternion).multiply(g.hipR.quaternion).multiply(g.kneeR.quaternion),zn.copy(Da).invert(),g.ankleR.quaternion.copy(zn).multiply(v[9]),cl(v[11],t[40],t[41],-t[42],"XZY",c,h),Da.copy(s.rootPose.quaternion).multiply(g.pelvis.quaternion).multiply(g.hipL.quaternion).multiply(g.kneeL.quaternion),zn.copy(Da).invert(),g.ankleL.quaternion.copy(zn).multiply(v[11]),s.hasBlendInit=!0,((n==null?void 0:n.groundFeet)??!0)&&r&&u[1]>.52&&u[1]<1.35){s.root.updateMatrixWorld(!0),g.ankleL.getWorldPosition($c),g.ankleR.getWorldPosition(Zc);const M=Math.min($c.y,Zc.y)-s.footSoleDepth-s.root.position.y;Math.abs(M)<.35&&(s.rootPose.position.y-=M)}}function ah(s,t,e,i,n=!0,a=!1,r=1){const o=e*30;wd(t,o,n,nh),Sd(s,nh,e,i,{applyRootXZ:a,applyRootY:!0,blendAlpha:r,groundFeet:!0})}function Fa(s,t,e,i,n,a,r=1/60){const[o]=s.def.stanceHandOpen??[.6,.6];if(t==="tpose"){const c=s.joints;s.rootPose.position.set(0,s.basePelvisY*.92,0),s.rootPose.rotation.set(0,0,0),c.torso.rotation.set(Math.PI*.5,Math.PI*.5,0,"XZY"),c.head.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),c.pelvis.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),c.shoulderL.rotation.set(0,-Math.PI*.5,0,"XZY"),c.elbowL.rotation.set(0,0,0),c.wristL.rotation.set(0,0,0),c.shoulderR.rotation.set(0,Math.PI*.5,0,"XZY"),c.elbowR.rotation.set(0,0,0),c.wristR.rotation.set(0,0,0),c.hipL.rotation.set(0,0,0),c.kneeL.rotation.set(0,0,0),zn.copy(c.pelvis.quaternion).invert(),c.ankleL.quaternion.copy(zn),c.hipR.rotation.set(0,0,0),c.kneeR.rotation.set(0,0,0),c.ankleR.quaternion.copy(zn);const h=.5+.5*Math.sin(e*2.6);Fn(s,h,h,.35),ar(s,r);return}if(a){ah(s,a,e,i,!0,!1,1);const c=.5+.5*Math.sin(e*3);Fn(s,c,c,.28),ar(s,r);return}if(n&&n.bank1.size>0){const c={akira:[2,138],"akira-2p":[2,138],pai:[2,128],lau:[1,217],wolf:[1,211],jeffry:[1,227],kage:[1,232],sarah:[1,212],jacky:[1,212],dural:[1,18]};let h;if(t==="stance"){const u=c[s.def.id];u&&(h=u[0]===2?n.bank2.get(u[1]):n.bank1.get(u[1]))}if(!h){const u=t==="punch"?$t.p1:t==="kick"?$t.k:t==="guard"?$t.guardHigh:$t.idle;h=n.bank1.get(u)??n.bank1.get($t.idle)}if(h){ah(s,h,e,i,!0,!1,1);const u=.5+.5*Math.sin(e*3.2);if(t==="punch"){const d=e*30%h.frameCount/h.frameCount,l=d>.12&&d<.72?0:o;Fn(s,l,l,.45)}else if(t==="kick")Fn(s,.95,.95,.35);else if(t==="guard")Fn(s,.15,.15,.3);else{const d=Math.max(.05,Math.min(1,o+(u-.5)*.35));Fn(s,d,d,.24)}ar(s,r);return}}}const ds=[{id:"vf1-arcade",name:"VF1 Classic Arcade",description:"Model 1 風クラシック配色（肌・道着・帯・リング識別）",colors:[14205854,15251606,15921909,3107012,2369588,13187122,14198330,3967832,8162464,12099706,7243161,13088924,10729417,9402978,5139338,16777215],ambient:.28,diffuse:.82,specularBoost:.25},{id:"akira-1p",name:"Akira 1P (白道着)",description:"結城晶 1P カラー（白道着・黒帯・赤鉢巻）",colors:[14075816,15711894,16053752,2839976,1908260,13904940,15055170,3826841,15790322,12956307,9082278,14470064,10794440,8942684,3426654,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"akira-2p",name:"Akira 2P (青道着)",description:"2P ミラー対戦カラー（青道着・白帯）",colors:[13028822,15711894,2775224,1718650,2040362,15050026,15921909,4029020,3171272,10070200,7109776,12109010,9083824,6846086,2507896,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"dural-chrome",name:"Dural (金属鏡面)",description:"デュラル風シルバー・高コントラスト金属シェーディング",colors:[12109008,13161696,14476524,10135736,8161946,15002868,11057352,8951976,13688040,9741492,7899288,11583696,10267320,8425116,6846600,16777215],ambient:.22,diffuse:.9,specularBoost:.65},{id:"material-debug",name:"Material Slot ID Debug",description:"link[20:17] マテリアルスロット番号をビビッド色で可視化",colors:[9741240,3718648,16020150,4906624,16498468,16281969,10980346,3003583,16486972,15235577,8490232,3462041,16436245,16478597,6333946,16777215],ambient:.32,diffuse:.78,specularBoost:.15}],rh={type:"change"},Il={type:"start"},Ed={type:"end"},Ba=new El,oh=new _n,Gv=Math.cos(70*qu.DEG2RAD),Ie=new F,di=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lo=1e-6;class zv extends Cp{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Pe,this._lastTargetPosition=new F,this._quat=new Pe().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gc,this._sphericalDelta=new gc,this._scale=1,this._panOffset=new F,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new F,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vv.bind(this),this._onPointerDown=Hv.bind(this),this._onPointerUp=Kv.bind(this),this._onContextMenu=Zv.bind(this),this._onMouseWheel=Xv.bind(this),this._onKeyDown=jv.bind(this),this._onTouchStart=qv.bind(this),this._onTouchMove=$v.bind(this),this._onMouseDown=Wv.bind(this),this._onMouseMove=Yv.bind(this),this._interceptControlDown=Qv.bind(this),this._interceptControlUp=Jv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rh),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=di:i>Math.PI&&(i-=di),n<-Math.PI?n+=di:n>Math.PI&&(n-=di),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Ie.length();r=this._clampDistance(o*this._scale);const c=o-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){const o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;const h=new F(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),r=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ba.origin.copy(this.object.position),Ba.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ba.direction))<Gv?this.object.lookAt(this.target):(oh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ba.intersectPlane(oh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>lo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lo||this._lastTargetPosition.distanceToSquared(this.target)>lo?(this.dispatchEvent(rh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?di/60*this.autoRotateSpeed*t:di/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;Ie.copy(n).sub(this.target);let a=Ie.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=t-i.left,a=e-i.top,r=i.width,o=i.height;this._mouse.x=n/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(di*this._rotateDelta.x/e.clientHeight),this._rotateUp(di*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(n,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(di*this._rotateDelta.x/e.clientHeight),this._rotateUp(di*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Hv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Vv(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Kv(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ed),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Wv(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=fe.DOLLY;break;case _s.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=fe.ROTATE}break;case _s.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Il)}function Yv(s){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Xv(s){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(s.preventDefault(),this.dispatchEvent(Il),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Ed))}function jv(s){this.enabled!==!1&&this._handleKeyDown(s)}function qv(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=fe.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=fe.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Il)}function $v(s){switch(this._trackPointer(s),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=fe.NONE}}function Zv(s){this.enabled!==!1&&s.preventDefault()}function Qv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Jv(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function co(){return new Yi({uniforms:{uLightDir:{value:new F(.45,.78,.43).normalize()},uAmbient:{value:.28},uDiffuse:{value:.82},uSpecularBoost:{value:.25},uMode:{value:0},uFastMode:{value:0}},vertexShader:`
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
    `,side:Ci})}function lh(){return new Yi({uniforms:{uLightDir:{value:new F(.45,.78,.43).normalize()},uPlaneY:{value:.014},uOuterPlaneY:{value:-.501},uShadowAlpha:{value:.38},uRingHalf:{value:999},uDualPlane:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:yi})}const qe={p1:{id:"p1",label:"Jab (P)",startup:7,active:4,recovery:11,damage:10,hitLevel:"high",knockback:.85,blockPush:.9,launchY:0,hitstun:20,blockstun:11,hitstop:2,activeLimb:"wristL",reachOffset:.12,hitRadius:.17,lungeSpeed:.65,chainWindowStart:4,nextChainP:"p2",nextChainK:"pk"},p2:{id:"p2",label:"Straight (P-P)",startup:7,active:5,recovery:13,damage:12,hitLevel:"high",knockback:1,blockPush:1.1,launchY:0,hitstun:22,blockstun:12,hitstop:2,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:2.8,chainWindowStart:4,nextChainP:"p3",nextChainK:"ppk"},p3:{id:"p3",label:"Palm Finisher (P-P-P)",startup:9,active:5,recovery:18,damage:17,hitLevel:"mid",knockback:2.6,blockPush:1.8,launchY:2.6,hitstun:22,blockstun:13,hitstop:6,activeLimb:"wristL",reachOffset:.15,hitRadius:.2,lungeSpeed:3.8,chainWindowStart:5,nextChainK:"pppk",sfxHeavy:!0},pppk:{id:"pppk",label:"4-Hit Combo Kick (P-P-P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleL",reachOffset:.18,hitRadius:.25,lungeSpeed:1.8,sfxHeavy:!0},pppkLow:{id:"pppkLow",label:"4-Hit Low Sweep (P-P-P-↓+K)",startup:11,active:6,recovery:22,damage:22,hitLevel:"low",knockback:2.1,blockPush:1.8,launchY:2.6,hitstun:28,blockstun:15,hitstop:7,activeLimb:"ankleR",reachOffset:.17,hitRadius:.18,lungeSpeed:2.2,isSweep:!0,sfxHeavy:!0},ppbp:{id:"ppbp",label:"Beat Backfist (P-P-←+P)",startup:9,active:5,recovery:16,damage:16,hitLevel:"high",knockback:1.5,blockPush:1.4,launchY:0,hitstun:24,blockstun:13,hitstop:4,activeLimb:"wristR",reachOffset:.13,hitRadius:.16,lungeSpeed:2.6,chainWindowStart:4,nextChainK:"ppbpK",sfxHeavy:!0},ppbpK:{id:"ppbpK",label:"Beat Spin Kick (P-P-←+P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"high",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},pk:{id:"pk",label:"Snap Kick (P-K)",startup:9,active:5,recovery:16,damage:17,hitLevel:"high",knockback:3.4,blockPush:2,launchY:0,hitstun:21,blockstun:13,hitstop:5,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:2.2,chainWindowStart:6,nextChainK:"kk",sfxHeavy:!0},ppk:{id:"ppk",label:"Roundhouse (P-P-K)",startup:10,active:5,recovery:19,damage:22,hitLevel:"high",knockback:3.4,blockPush:2.2,launchY:3.5,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.15,hitRadius:.18,lungeSpeed:2.5,sfxHeavy:!0},fp:{id:"fp",label:"Mid Elbow (→+P)",startup:10,active:5,recovery:16,damage:20,hitLevel:"mid",knockback:2.8,blockPush:1.9,launchY:2.4,hitstun:22,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.4,sfxHeavy:!0},bp:{id:"bp",label:"Signature Strike (←+P)",startup:11,active:5,recovery:18,damage:25,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.6,hitstun:26,blockstun:15,hitstop:8,activeLimb:"torso",reachOffset:.16,hitRadius:.2,lungeSpeed:3.8,sfxHeavy:!0},dashP:{id:"dashP",label:"Lunge Special (→→+P)",startup:10,active:6,recovery:18,damage:26,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.9,hitstun:26,blockstun:14,hitstop:8,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:4.2,sfxHeavy:!0},dfP:{id:"dfP",label:"Diagonal Strike (↘+P)",startup:10,active:5,recovery:16,damage:21,hitLevel:"mid",knockback:3.1,blockPush:2,launchY:3.4,hitstun:24,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.2,sfxHeavy:!0},dfK:{id:"dfK",label:"Diagonal Kick (↘+K)",startup:10,active:6,recovery:19,damage:20,hitLevel:"low",knockback:2.4,blockPush:1.8,launchY:2.8,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,isSweep:!0,sfxHeavy:!0},dashK:{id:"dashK",label:"Dash Special Kick (→→+K)",startup:11,active:6,recovery:21,damage:26,hitLevel:"mid",knockback:4.2,blockPush:2.4,launchY:4.4,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:4,sfxHeavy:!0},cp:{id:"cp",label:"Low Punch (↓+P)",startup:8,active:4,recovery:11,damage:9,hitLevel:"low",knockback:1.4,blockPush:1,launchY:0,hitstun:14,blockstun:9,hitstop:4,activeLimb:"wristL",reachOffset:.11,hitRadius:.15,lungeSpeed:.45},k:{id:"k",label:"High Side Kick (K)",startup:10,active:5,recovery:17,damage:19,hitLevel:"high",knockback:3.6,blockPush:2.1,launchY:0,hitstun:21,blockstun:13,hitstop:6,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:.9,chainWindowStart:5,nextChainK:"kk",sfxHeavy:!0},kk:{id:"kk",label:"Double Kick (K-K)",startup:10,active:5,recovery:19,damage:23,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:25,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,sfxHeavy:!0},fk:{id:"fk",label:"Launching Knee (→+K)",startup:11,active:5,recovery:19,damage:21,hitLevel:"mid",knockback:1.9,blockPush:1.8,launchY:6.6,hitstun:30,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.14,hitRadius:.18,lungeSpeed:3,sfxHeavy:!0},bk:{id:"bk",label:"Signature Kick (←+K)",startup:11,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:4.1,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},ck:{id:"ck",label:"Low Sweep (↓+K)",startup:11,active:5,recovery:21,damage:18,hitLevel:"low",knockback:1.9,blockPush:1.6,launchY:2.6,hitstun:28,blockstun:15,hitstop:6,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2,isSweep:!0,sfxHeavy:!0},sigPK:{id:"sigPK",label:"Special Strike (P+K)",startup:11,active:6,recovery:20,damage:28,hitLevel:"mid",knockback:4.4,blockPush:2.6,launchY:4.3,hitstun:30,blockstun:15,hitstop:9,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:3.4,sfxHeavy:!0},sigKG:{id:"sigKG",label:"Special Kick (K+G)",startup:12,active:6,recovery:21,damage:27,hitLevel:"high",knockback:4.5,blockPush:2.5,launchY:4.6,hitstun:30,blockstun:15,hitstop:9,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:3,sfxHeavy:!0},jp:{id:"jp",label:"Jump Punch",startup:6,active:12,recovery:10,damage:15,hitLevel:"mid",knockback:2.4,blockPush:1.6,launchY:0,hitstun:18,blockstun:12,hitstop:5,activeLimb:"wristR",reachOffset:.12,hitRadius:.17,lungeSpeed:0,isAir:!0},jk:{id:"jk",label:"Flying Kick",startup:20,active:6,recovery:44,damage:30,hitLevel:"mid",knockback:3.4,blockPush:2.8,launchY:3,hitstun:24,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:0,isAir:!0,sfxHeavy:!0},throw:{id:"throw",label:"Shoulder Throw (P+G)",startup:4,active:5,recovery:15,damage:34,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.14,hitRadius:.25,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwF:{id:"throwF",label:"Forward Command Throw (→+P+G)",startup:4,active:5,recovery:15,damage:40,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwB:{id:"throwB",label:"Back Command Throw (←+P+G)",startup:4,active:5,recovery:15,damage:42,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwBF:{id:"throwBF",label:"Special Command Throw (←→+P+G)",startup:4,active:6,recovery:16,damage:52,hitLevel:"throw",knockback:9,blockPush:0,launchY:5.8,hitstun:40,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.16,hitRadius:.27,lungeSpeed:.7,isThrow:!0,sfxHeavy:!0},pounce:{id:"pounce",label:"Pouncing Down Attack (↑+P)",startup:34,active:28,recovery:14,damage:24,hitLevel:"down",knockback:1.5,blockPush:0,launchY:0,hitstun:18,blockstun:0,hitstop:8,activeLimb:"wristR",reachOffset:.22,hitRadius:.65,lungeSpeed:0,hitsDowned:!0,isPounce:!0,sfxHeavy:!0},lowDown:{id:"lowDown",label:"Ground Down Strike (↓+P)",startup:8,active:6,recovery:14,damage:15,hitLevel:"down",knockback:1,blockPush:0,launchY:0,hitstun:14,blockstun:0,hitstop:6,activeLimb:"wristL",reachOffset:.28,hitRadius:.62,lungeSpeed:2,hitsDowned:!0,sfxHeavy:!0},lowKG:{id:"lowKG",label:"レッグスライサー Leg Slicer (↓+K+G)",startup:18,active:6,recovery:36,damage:26,hitLevel:"low",knockback:2.2,blockPush:1.8,launchY:2,hitstun:26,blockstun:16,hitstop:7,activeLimb:"ankleR",reachOffset:.22,hitRadius:.22,lungeSpeed:2.4,isSweep:!0,sfxHeavy:!0},somersault:{id:"somersault",label:"サマーソルトキック Somersault (↖+K)",startup:10,active:8,recovery:22,damage:26,hitLevel:"mid",knockback:3.4,blockPush:2.2,launchY:4.5,hitstun:30,blockstun:14,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.2,lungeSpeed:1.4,sfxHeavy:!0}},gr={akira:{bp:"鉄山靠 Tetsuzanko (←+P / ←→→+P+K)",bk:"連環腿 Renkantai (←+K)",dfP:"猛虎硬爬山 Mouko Kouhazan (↘+P / ↓→+P)",dfK:"側腿 Sokutai (↘+K)",dashP:"上歩頂肘 / 裡門頂肘 (→→+P)",dashK:"躍歩飛び蹴り Yakuho Kick (→→+K)",sigPK:"崩撃雲身双虎掌 Soukosho (P+K)",sigKG:"提膝弾腿 Teishitsu Dantai (K+G)",pppk:"八極連撃 (P-P-P-K)",throwLabel:"倒身捜腿 Toushin Soutai (→+P+G)",pounce:"震脚2連追い討ち (↑+P)"},pai:{bp:"燕青裏掌 Ensei Back Palm (←+P)",bk:"高蹴腿 High Crescent Kick (←+K)",dfP:"燕青崩拳 Ensei Upper (↘+P)",dfK:"旋裁腿 Low Spin Sweep (↘+K)",dashP:"翻身掌 Hanshinsho (→→+P)",dashK:"旋風脚 Senpukyaku (→→+K)",sigPK:"燕青連脚 Ensei Spin Kick (P+K)",sigKG:"燕青脚 Ensei Rising Kick (K+G)",lowKG:"旋裁腿 Low Spin Sweep (↓+K+G)",pppk:"燕青拳四連撃 (P-P-P-K)",throwLabel:"背負い投げ (P+G)",pounce:"燕青追い討ち (↑+P)"},lau:{bp:"斜上掌 Shajousho (←+P)",bk:"虎燕旋風脚 Spin Kick (←+K)",dfP:"虎砲 Kohou Upper Palm (↘+P)",dfK:"地掃腿 Low Spin Sweep (↘+K)",dashP:"虎燕突き Koen Thrust (→→+P)",dashK:"虎燕飛び蹴り Koen Jump Kick (→→+K)",sigPK:"虎燕連脚 Koen Spin Kick (P+K)",sigKG:"虎燕脚 Koen Crescent (K+G)",lowKG:"地掃腿 Low Spin Sweep (↓+K+G)",pppk:"虎燕四連撃 (P-P-P-K)",throwLabel:"虎燕投げ (P+G)",pounce:"虎燕追い討ち (↑+P)"},wolf:{bp:"ショートラリアット Lariat (←+P)",bk:"ローリングソバット Sobat (←+K)",dfP:"ボディブロー / アッパー (↘+P)",dfK:"ローニー / ミドルキック (↘+K)",dashP:"ボディプレス Body Press (→→+P)",dashK:"ドロップキック Dropkick (→→+K)",sigPK:"トマホークチョップ Chop (P+K)",sigKG:"フライングニールキック (K+G)",pppk:"パワーコンビネーション (P-P-P-K)",throwLabel:"ボディスラム / スープレックス (P+G)",pounce:"エルボードロップ追い討ち (↑+P)"},jeffry:{bp:"ハンマーパンチ Hammer (←+P)",bk:"ヒールキック Heel Kick (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"トーキック Toe Kick (↘+K)",dashP:"ヘッドバット Headbutt (→→+P)",dashK:"ヒップアタック / 飛び蹴り (→→+K)",sigPK:"ダブルハンマー Double (P+K)",sigKG:"ケンカキック Power Kick (K+G)",pppk:"パンクラチオン連撃 (P-P-P-K)",throwLabel:"バックドロップ / スープレックス (P+G)",pounce:"ボディスタンプ追い討ち (↑+P)"},kage:{bp:"霞掌打 / 裏拳 Uraken (←+P)",bk:"弧月蹴り Kogetsu Kick (←+K)",dfP:"水月掌 Suigetsu Palm (↘+P)",dfK:"影すくい Low Spin Sweep (↘+K)",dashP:"影滑り・前転突進 Roll (→→+P)",dashK:"龍尾閃 Dragon Roll Kick (→→+K)",sigPK:"葉隠疾風連撃 Shippu (P+K)",sigKG:"踵落とし Heel Drop (K+G)",lowKG:"弧月蹴り Kogetsu Kick (↓+K+G)",pppk:"葉隠四連撃 (P-P-P-K)",throwLabel:"肩車 / 葉隠投げ (P+G)",pounce:"忍法追い討ち (↑+P)"},sarah:{bp:"スピンバックナックル Backfist (←+P)",bk:"スピンハイキック Spin High Kick (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"ジャックナイフキック Jackknife (↘+K)",dashP:"ライジングエルボー Elbow (→→+P)",dashK:"ダッシュニー / フライングキック (→→+K)",sigPK:"ハイステップキック Step High Kick (P+K)",sigKG:"スピンサイドキック Spin Side (K+G)",lowKG:"レッグスライサー Leg Slicer (↓+K+G)",pppk:"マーシャル四連撃 (P-P-P-K)",throwLabel:"ネックブリーカー (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},jacky:{bp:"スピンバックナックル (←+P)",bk:"スピンヒールキック Spin (←+K)",dfP:"ライトニングアッパー (↘+P)",dfK:"サイドキック Side Kick (↘+K)",dashP:"ビートバックナックル Backfist (→→+P)",dashK:"ハイスピンキック Spin (→→+K)",sigPK:"ライトニングキック (P+K)",sigKG:"スピンサイドキック (K+G)",lowKG:"レッグスライサー Leg Slicer (↓+K+G)",pppk:"截拳道四連撃 (P-P-P-K)",throwLabel:"ブレーンバスター (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},dural:{bp:"クローム斜上掌 Chrome Bash (←+P)",bk:"クローム連環腿 Spin Kick (←+K)",dfP:"クローム猛虎硬爬山 (↘+P)",dfK:"クローム影すくい Sweep (↘+K)",dashP:"クロームボディプレス (→→+P)",dashK:"クローム旋風脚 High Spin (→→+K)",sigPK:"クローム鉄山靠 Tetsuzanko (P+K)",sigKG:"クロームスピンキック (K+G)",pppk:"デュラル四連撃 (P-P-P-K)",throwLabel:"クロームスープレックス (P+G)",pounce:"クローム追い討ち (↑+P)"}},wr={akira:{throwB:{label:"伏虎・獅撲 Fukuho (←+P+G)",cmd:"← + P+G"},throwBF:{label:"龍尾推・大纏投げ Ryuubi (←→+P+G)",cmd:"← → + P+G"}},pai:{throwF:{label:"旋風投げ Senpu Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"燕青返し Ensei Return (←+P+G)",cmd:"← + P+G"},throwBF:{label:"燕青大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},lau:{throwB:{label:"虎燕巴投げ Koen Tomoe (←+P+G)",cmd:"← + P+G"},throwBF:{label:"虎燕大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},wolf:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"ダブルアームスープレックス (←+P+G)",cmd:"← + P+G"},throwBF:{label:"ジャイアントスイング Giant Swing (←→+P+G / ←↙↓↘→+P)",cmd:"←→+P+G / ←↙↓↘→+P"}},jeffry:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"バックブリーカー Backbreaker (←+P+G)",cmd:"← + P+G"},throwBF:{label:"スプラッシュマウンテン Splash Mountain (←→+P+G)",cmd:"← → + P+G"}},kage:{throwF:{label:"巴投げ Tomoe Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"十尺投げ Tenfoot Toss (←+P+G)",cmd:"← + P+G"},throwBF:{label:"葉隠返し Hagakure Throw (←→+P+G)",cmd:"← → + P+G"}},sarah:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},jacky:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},dural:{throwF:{label:"クロームスプラッシュマウンテン (→+P+G)",cmd:"→ + P+G"},throwB:{label:"クローム巴投げ (←+P+G)",cmd:"← + P+G"},throwBF:{label:"クロームジャイアントスイング (←→+P+G)",cmd:"← → + P+G"}}};function Vs(s,t){var i;const e=s.replace(/-2p$/,"").startsWith("akira")?"akira":s.replace(/-2p$/,"");return!!((i=wr[e])!=null&&i[t])}function Td(s,t){var a;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e;if(t==="throwF"||t==="throwB"||t==="throwBF"){const r=(a=wr[i])==null?void 0:a[t];if(r)return r.label}const n=gr[i];if(n){if(t==="bp")return n.bp;if(t==="bk")return n.bk;if(t==="dfP")return n.dfP;if(t==="dfK")return n.dfK;if(t==="dashP")return n.dashP;if(t==="dashK")return n.dashK;if(t==="sigPK")return n.sigPK;if(t==="sigKG")return n.sigKG;if(t==="lowKG"&&n.lowKG)return n.lowKG;if(t==="pppk")return n.pppk;if(t==="throw")return n.throwLabel;if(t==="pounce")return n.pounce}return qe[t].label}function us(s,t,e,i){const n=s.replace(/-2p$/,""),a=n.startsWith("akira")?"akira":n;if(t==="p1")return e==="p"?"p2":"pk";if(t==="p2")return a==="akira"?null:e==="p"?a==="jacky"&&i.back?"ppbp":"p3":a==="wolf"||a==="jeffry"?null:"ppk";if(t==="p3"){if(e==="k"){if(a==="sarah"&&(i.up||i.back))return"somersault";if(a==="pai"||a==="lau"||a==="sarah"||a==="dural")return i.down?"pppkLow":"pppk";if(a==="kage")return"pppk"}return null}return t==="ppbp"?e==="k"&&a==="jacky"?"ppbpK":null:t==="k"?a==="sarah"?e==="p"?"kk":null:e==="k"&&a==="jacky"?"kk":null:t==="fp"&&e==="k"&&a==="sarah"?"pk":null}const ch={akira:"P-P (八門開打) · P-K",pai:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",lau:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",jacky:"P-P-P · P-P-K · P-P-←+P-K · P-K · K-K",sarah:"P-P-P-K · P-P-P-←+K (コンボサマー) · P-P-P-↓+K · P-P-K · P-K · K-P · →+P-K",kage:"P-P-P-K · P-P-K · P-K",wolf:"P-P-P (3連打) · P-K",jeffry:"P-P-P (3連打) · P-K",dural:"P-P-P-K · P-P-K · P-K"};function hl(s){var i;const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return!!((i=gr[e])!=null&&i.lowKG)}function Ll(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return e==="akira"||e==="pai"||e==="dural"}function vr(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return e==="sarah"||e==="pai"||e==="jacky"||e==="kage"||e==="dural"}function t1(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t,i=gr[e]??gr.akira,n=ch[e]??ch.akira,a=[["Move / Jump","A D W S (or ← → ↑ ↓) · Double-tap Dash"],["ROM Combos",n],["↘ + P",i.dfP],["↘ + K",i.dfK],["← + P",i.bp],["← + K",i.bk],["→→ + P",i.dashP],["→→ + K",i.dashK],["P + K (or I)",i.sigPK],["K + G (or O)",i.sigKG]];i.lowKG&&a.push(["↓ + K + G",i.lowKG]),vr(e)&&a.push(["↖ + K (後上+K)","サマーソルトキック Somersault Kick"]),a.push([Ll(e)?"↑+P / ↓+P":"↑ + P",`ダウン攻撃: ${i.pounce} (相手ダウン中)`],e==="akira"?["→ + P+G","倒身捜腿 (コマンド投げ・P+G単体投げなし)"]:["P + G (or U)",i.throwLabel]);const r=wr[e];if(r)for(const o of["throwF","throwB","throwBF"]){const c=r[o];c&&a.push([c.cmd,c.label])}return a}function Ad(s){return s.startup+s.active+s.recovery}const e1={akira:{p1:[12,4,6,6],p2:[15,4,7,0],pk:[23,7,10,0],k:[25,7,11,0],fk:[25,7,11,0],bp:[30,8,16,0],bk:[43,5,13,0],dfP:[21,5,10,0],dfK:[28,5,10,0],dashP:[18,5,11,0],dashK:[35,5,14,0],sigPK:[16,3,8,0],sigKG:[28,6,12,0],lowDown:[25,8,17,0],pounce:[36,22,23,0]},pai:{p1:[15,3,6,6],p2:[18,3,6,7],p3:[15,4,7,7],pk:[30,7,11,0],ppk:[28,7,11,0],pppk:[37,8,14,0],pppkLow:[38,8,12,0],bp:[20,4,9,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[34,9,14,0],dashP:[40,14,23,0],dashK:[35,9,14,0],sigPK:[33,8,13,0],sigKG:[30,6,11,0],k:[24,7,10,0],fk:[24,7,10,0],lowDown:[25,9,13,0],pounce:[41,19,21,0],somersault:[30,4,12,0]},lau:{p1:[16,4,6,6],p2:[19,3,7,7],p3:[20,5,8,8],pk:[30,7,11,0],ppk:[30,7,11,0],pppk:[38,9,15,0],pppkLow:[38,8,12,0],bp:[25,6,11,0],bk:[36,10,15,0],dfP:[25,5,10,0],dfK:[36,10,15,0],dashP:[24,5,11,0],dashK:[25,9,15,0],sigPK:[40,14,23,0],sigKG:[30,6,11,0],k:[25,7,11,0],fk:[25,7,11,0],pounce:[35,19,25,0]},jacky:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,3,7,0],ppbp:[20,5,8,8],ppbpK:[30,7,11,0],pk:[28,7,10,0],ppk:[28,7,11,0],bp:[24,6,11,0],bk:[25,8,13,0],dfP:[24,5,11,0],dfK:[30,7,11,0],dashP:[20,5,10,0],dashK:[36,10,15,0],sigPK:[28,6,11,0],sigKG:[27,8,13,0],k:[24,7,10,9],fk:[35,8,11,0],kk:[32,9,14,0],pounce:[43,19,20,0],somersault:[30,4,12,0]},sarah:{p1:[11,3,5,5],p2:[15,4,6,6],p3:[16,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[40,5,12,0],pppkLow:[38,11,18,0],bp:[24,6,11,0],bk:[28,6,9,0],dfP:[24,6,10,0],dfK:[25,6,10,0],lowKG:[30,9,12,0],dashP:[20,6,9,0],dashK:[34,7,11,0],sigPK:[24,7,10,0],sigKG:[27,10,13,0],k:[24,6,9,8],fp:[20,6,8,7],fk:[35,8,11,0],kk:[21,2,11,0],pounce:[43,19,20,0],somersault:[30,4,12,0]},kage:{p1:[11,3,5,5],p2:[14,3,6,6],p3:[15,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],bp:[40,12,20,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[39,11,17,0],dashP:[23,4,11,0],dashK:[60,10,18,0],sigPK:[58,9,18,0],sigKG:[40,5,13,0],k:[24,6,10,0],fk:[24,6,10,0],pounce:[45,25,26,0],somersault:[30,6,13,0]},wolf:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[35,6,14,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[44,12,22,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[29,7,12,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[37,18,19,0]},jeffry:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[25,6,11,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[23,4,11,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[27,8,13,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[56,15,16,0]},dural:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,4,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],pppkLow:[35,9,14,0],bp:[25,6,11,0],bk:[43,5,13,0],dfP:[21,5,10,0],dfK:[39,11,17,0],dashP:[44,12,22,0],dashK:[35,9,14,0],sigPK:[30,8,16,0],sigKG:[27,8,13,0],k:[25,7,11,0],fk:[35,8,11,0],lowDown:[25,9,13,0],pounce:[65,25,26,0],somersault:[30,4,12,0]}};function Bn(s,t){var r;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e,n=(r=e1[i])==null?void 0:r[t];if(n){const[o,c,h,u]=n,d=Math.max(4,c*2),l=Math.max(d+4,(h+1)*2),p=Math.max(l+6,o*2),m=u>0?Math.max(d+2,u*2):l;return{startup60:d,activeEnd60:l,total60:p,chain60:m}}const a=qe[t];return{startup60:a.startup,activeEnd60:a.startup+a.active,total60:Ad(a),chain60:a.startup+a.active}}const He=new Float32Array(ai),hh={akira:{idle:{bank:2,id:138},walkFwd:{bank:2,id:546},walkBack:{bank:1,id:32},p1:{bank:2,id:166},p1Far:{bank:2,id:167},p2:{bank:2,id:169},p3:{bank:2,id:168},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:2,id:206},ppk:{bank:1,id:5},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:4},bk:{bank:2,id:454},dfP:{bank:2,id:1},dfK:{bank:1,id:52},dashP:{bank:1,id:240},dashK:{bank:1,id:57},sigPK:{bank:2,id:168},sigKG:{bank:1,id:86},pppk:{bank:1,id:57},kk:{bank:1,id:3},throwAtk:{bank:2,id:572},throwDef:{bank:2,id:573},throwMeta:{total30:32,slam30:16,atkEnd:[.21,-.02],defEnd:[-.25,.85],defEndKdYawOffset:-1.222,atkEndsGrounded:!1,damage:50},cmdThrows:{throwB:{atk:{bank:2,id:243},def:{bank:2,id:244},meta:{total30:47,slam30:33,atkEnd:[.1,.33],defEnd:[-1.48,1.62],defEndKdYawOffset:-2.279,atkEndsGrounded:!1,damage:30}},throwBF:{atk:{bank:2,id:178},def:{bank:2,id:179},meta:{total30:55,slam30:33,atkEnd:[0,.21],defEnd:[0,-2.54],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:50}}},pounce:{bank:2,id:196},lowDown:{bank:2,id:503},victoryA:{bank:1,id:90},victoryB:{bank:2,id:56}},pai:{idle:{bank:2,id:128},walkFwd:{bank:2,id:473},walkBack:{bank:1,id:32},p1:{bank:2,id:329},p1Far:{bank:2,id:330},p2:{bank:2,id:332},p3:{bank:2,id:336},pk:{bank:2,id:64},k:{bank:2,id:375},fk:{bank:2,id:378},fp:{bank:2,id:331},ppk:{bank:2,id:132},cp:{bank:2,id:355},ck:{bank:2,id:374},bp:{bank:2,id:331},bk:{bank:1,id:198},dfP:{bank:2,id:317},dfK:{bank:2,id:524},lowKG:{bank:2,id:524},dashP:{bank:2,id:601},dashK:{bank:2,id:523},sigPK:{bank:1,id:8},sigKG:{bank:1,id:193},somersault:{bank:2,id:538},pppk:{bank:2,id:525},pppkLow:{bank:2,id:131},kk:{bank:2,id:376},throwAtk:{bank:2,id:6},throwDef:{bank:2,id:7},throwMeta:{total30:60,slam30:37,atkEnd:[.1,0],defEnd:[-1,.2],defEndKdYawOffset:-.782,atkEndsGrounded:!1,damage:50},cmdThrows:{throwF:{atk:{bank:2,id:42},def:{bank:2,id:43},meta:{total30:47,slam30:34,atkEnd:[-.34,.07],defEnd:[0,1.5],defEndKdYawOffset:-.007,atkEndsGrounded:!0,damage:60}},throwB:{atk:{bank:2,id:570},def:{bank:2,id:571},meta:{total30:39,slam30:20,atkEnd:[-.45,1.21],defEnd:[-.75,1.74],defEndKdYawOffset:-1.939,atkEndsGrounded:!1,damage:50}},throwBF:{atk:{bank:2,id:496},def:{bank:2,id:497},meta:{total30:60,slam30:21,atkEnd:[-.38,4.45],defEnd:[-.38,2.53],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:60}}},pounce:{bank:2,id:246},lowDown:{bank:2,id:595},victoryA:{bank:2,id:60},victoryB:{bank:2,id:109}},lau:{idle:{bank:1,id:217},walkFwd:{bank:2,id:471},walkBack:{bank:1,id:32},p1:{bank:2,id:61},p1Far:{bank:2,id:62},p2:{bank:2,id:80},p3:{bank:2,id:81},pk:{bank:2,id:64},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:2,id:205},ppk:{bank:2,id:391},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:582},dfP:{bank:2,id:230},dfK:{bank:2,id:180},lowKG:{bank:2,id:180},dashP:{bank:2,id:601},dashK:{bank:2,id:587},sigPK:{bank:1,id:8},sigKG:{bank:1,id:193},pppk:{bank:2,id:98},pppkLow:{bank:2,id:131},kk:{bank:1,id:86},throwAtk:{bank:2,id:247},throwDef:{bank:2,id:248},throwMeta:{total30:64,slam30:45,atkEnd:[-.08,.86],defEnd:[-.16,-.41],defEndKdYawOffset:2.586,atkEndsGrounded:!1,damage:40},cmdThrows:{throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:60}},throwBF:{atk:{bank:2,id:19},def:{bank:2,id:20},meta:{total30:83,slam30:50,atkEnd:[1.2,.7],defEnd:[0,.1],defEndKdYawOffset:2.606,atkEndsGrounded:!1,damage:80}}},pounce:{bank:2,id:139},victoryA:{bank:2,id:59},victoryB:{bank:2,id:58}},wolf:{idle:{bank:1,id:211},walkFwd:{bank:2,id:469},walkBack:{bank:1,id:32},p1:{bank:2,id:340},p1Far:{bank:2,id:341},p2:{bank:2,id:343},p3:{bank:2,id:164},pk:{bank:1,id:99},k:{bank:2,id:385},fk:{bank:1,id:57},fp:{bank:2,id:341},ppk:{bank:1,id:103},cp:{bank:2,id:357},ck:{bank:2,id:384},bp:{bank:2,id:446},bk:{bank:2,id:519},dfP:{bank:2,id:164},dfK:{bank:2,id:517},dashP:{bank:2,id:31},dashK:{bank:2,id:144},sigPK:{bank:2,id:342},sigKG:{bank:2,id:386},pppk:{bank:1,id:57},kk:{bank:2,id:388},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:70},cmdThrows:{throwF:{atk:{bank:2,id:145},def:{bank:2,id:146},meta:{total30:90,slam30:57,atkEnd:[0,.26],defEnd:[-.11,1.6],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:50},def:{bank:2,id:51},meta:{total30:92,slam30:58,atkEnd:[0,1.35],defEnd:[0,-.08],defEndKdYawOffset:-3.129,atkEndsGrounded:!1,damage:60}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:227},victoryA:{bank:2,id:54},victoryB:{bank:2,id:53}},jeffry:{idle:{bank:1,id:227},walkFwd:{bank:2,id:489},walkBack:{bank:1,id:229},p1:{bank:2,id:347},p1Far:{bank:2,id:348},p2:{bank:2,id:350},p3:{bank:2,id:418},pk:{bank:1,id:99},k:{bank:2,id:380},fk:{bank:1,id:57},fp:{bank:2,id:348},ppk:{bank:1,id:103},cp:{bank:2,id:358},ck:{bank:2,id:379},bp:{bank:2,id:161},bk:{bank:2,id:519},dfP:{bank:2,id:160},dfK:{bank:2,id:517},dashP:{bank:2,id:433},dashK:{bank:2,id:144},sigPK:{bank:2,id:349},sigKG:{bank:2,id:541},pppk:{bank:1,id:57},kk:{bank:2,id:383},throwAtk:{bank:2,id:48},throwDef:{bank:2,id:49},throwMeta:{total30:89,slam30:58,atkEnd:[0,1.19],defEnd:[0,0],defEndKdYawOffset:1.585,atkEndsGrounded:!0,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:526},def:{bank:2,id:527},meta:{total30:127,slam30:114,atkEnd:[0,.71],defEnd:[2.96,.87],defEndKdYawOffset:-1.562,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:46},def:{bank:2,id:47},meta:{total30:80,slam30:36,atkEnd:[-.72,1.29],defEnd:[.11,.11],defEndKdYawOffset:2.639,atkEndsGrounded:!1,damage:50}},throwBF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:504},victoryA:{bank:2,id:105},victoryB:{bank:2,id:55}},kage:{idle:{bank:1,id:232},walkFwd:{bank:2,id:491},walkBack:{bank:1,id:32},p1:{bank:2,id:318},p1Far:{bank:2,id:319},p2:{bank:2,id:321},p3:{bank:2,id:325},pk:{bank:1,id:99},k:{bank:2,id:365},fk:{bank:2,id:368},fp:{bank:2,id:203},ppk:{bank:1,id:103},cp:{bank:2,id:356},ck:{bank:2,id:364},bp:{bank:2,id:320},bk:{bank:2,id:580},dfP:{bank:2,id:317},dfK:{bank:2,id:276},lowKG:{bank:2,id:580},dashP:{bank:2,id:393},dashK:{bank:2,id:270},sigPK:{bank:2,id:506},sigKG:{bank:2,id:258},somersault:{bank:2,id:528},pppk:{bank:1,id:101},kk:{bank:2,id:276},throwAtk:{bank:1,id:36},throwDef:{bank:1,id:37},throwMeta:{total30:40,slam30:29,atkEnd:[-.11,.96],defEnd:[.55,.49],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:186},def:{bank:2,id:187},meta:{total30:50,slam30:28,atkEnd:[.01,1.23],defEnd:[-.12,2.42],defEndKdYawOffset:-1.016,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:78},def:{bank:2,id:79},meta:{total30:70,slam30:59,atkEnd:[0,1.51],defEnd:[0,-.58],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:40}},throwBF:{atk:{bank:2,id:92},def:{bank:2,id:93},meta:{total30:46,slam30:29,atkEnd:[0,.76],defEnd:[.2,1.83],defEndKdYawOffset:-.776,atkEndsGrounded:!1,damage:50}}},pounce:{bank:2,id:508},victoryA:{bank:2,id:112},victoryB:{bank:2,id:110}},sarah:{idle:{bank:1,id:212},walkFwd:{bank:2,id:485},walkBack:{bank:1,id:214},p1:{bank:2,id:307},p1Far:{bank:2,id:308},p2:{bank:2,id:261},p3:{bank:2,id:262},pk:{bank:1,id:95},k:{bank:2,id:370},fk:{bank:2,id:215},fp:{bank:1,id:56},ppk:{bank:1,id:103},cp:{bank:2,id:354},ck:{bank:2,id:369},bp:{bank:2,id:226},bk:{bank:2,id:39},dfP:{bank:2,id:317},dfK:{bank:2,id:625},lowKG:{bank:2,id:272},dashP:{bank:2,id:309},dashK:{bank:2,id:463},sigPK:{bank:2,id:373},sigKG:{bank:2,id:529},somersault:{bank:2,id:538},pppk:{bank:2,id:266},pppkLow:{bank:2,id:630},kk:{bank:2,id:632},throwAtk:{bank:1,id:237},throwDef:{bank:1,id:238},throwMeta:{total30:57,slam30:26,atkEnd:[-.1,.9],defEnd:[.75,.39],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:50},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:50}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:108},victoryB:{bank:2,id:107}},jacky:{idle:{bank:1,id:212},walkFwd:{bank:2,id:453},walkBack:{bank:1,id:214},p1:{bank:2,id:147},p1Far:{bank:2,id:148},p2:{bank:2,id:150},p3:{bank:2,id:154},pk:{bank:2,id:274},k:{bank:2,id:416},fk:{bank:2,id:213},fp:{bank:2,id:199},ppk:{bank:1,id:103},ppbp:{bank:2,id:199},ppbpK:{bank:2,id:64},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:226},bk:{bank:2,id:628},dfP:{bank:2,id:317},dfK:{bank:2,id:272},lowKG:{bank:2,id:272},dashP:{bank:2,id:199},dashK:{bank:2,id:177},sigPK:{bank:2,id:411},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:2,id:64},kk:{bank:2,id:225},throwAtk:{bank:2,id:33},throwDef:{bank:2,id:34},throwMeta:{total30:80,slam30:61,atkEnd:[-.45,.92],defEnd:[-.63,2],defEndKdYawOffset:.207,atkEndsGrounded:!0,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:50}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:57},victoryB:{bank:2,id:111}},dural:{idle:{bank:1,id:18},walkFwd:{bank:1,id:30},walkBack:{bank:1,id:32},p1:{bank:1,id:0},p1Far:{bank:1,id:132},p2:{bank:1,id:59},p3:{bank:1,id:60},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:57},fp:{bank:1,id:56},ppk:{bank:1,id:103},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:454},dfP:{bank:2,id:1},dfK:{bank:2,id:276},dashP:{bank:2,id:31},dashK:{bank:2,id:523},sigPK:{bank:2,id:4},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:1,id:101},pppkLow:{bank:1,id:9},kk:{bank:1,id:3},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:70},cmdThrows:{throwF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:100}},throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:60}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:197},lowDown:{bank:2,id:595},victoryA:{bank:1,id:90},victoryB:{bank:1,id:90}}};function Dt(s,t){return t.bank===2?s.bank2.get(t.id)??s.bank1.get($t.p3):s.bank1.get(t.id)}function dl(s){if(!s)return"akira";const t=s.replace(/-2p$/,"");return t.startsWith("akira")?"akira":t}function Dl(s){const t=dl(s);return hh[t]??hh.akira}function ul(s,t="throw"){var i;const e=Dl(s);return t!=="throw"&&((i=e.cmdThrows)!=null&&i[t])?e.cmdThrows[t]:{atk:e.throwAtk,def:e.throwDef,meta:e.throwMeta}}function dh(s,t,e,i=!1){const n=Dl(t);if(e==="p1")return Dt(s,i?n.p1Far:n.p1);if(e==="p2")return Dt(s,n.p2);if(e==="p3")return Dt(s,n.p3);if(e==="k")return Dt(s,n.k);if(e==="pk")return Dt(s,n.pk);if(e==="fk")return Dt(s,n.fk);if(e==="fp")return Dt(s,n.fp);if(e==="ppk")return Dt(s,n.ppk);if(e==="cp")return Dt(s,n.cp);if(e==="ck")return Dt(s,n.ck);if(e==="bp")return Dt(s,n.bp);if(e==="bk")return Dt(s,n.bk);if(e==="dfP")return Dt(s,n.dfP);if(e==="dfK")return Dt(s,n.dfK);if(e==="dashP")return Dt(s,n.dashP);if(e==="dashK")return Dt(s,n.dashK);if(e==="sigPK")return Dt(s,n.sigPK);if(e==="sigKG")return Dt(s,n.sigKG);if(e==="lowKG")return Dt(s,n.lowKG??n.ck);if(e==="somersault")return Dt(s,n.somersault??n.sigKG);if(e==="pppk")return Dt(s,n.pppk);if(e==="pppkLow")return Dt(s,n.pppkLow??n.pppk);if(e==="ppbp")return Dt(s,n.ppbp??n.p3);if(e==="ppbpK")return Dt(s,n.ppbpK??n.ppk);if(e==="kk")return Dt(s,n.kk);if(e==="lowDown")return Dt(s,n.lowDown??n.cp)}function i1(s,t){const e=t.bank1,i=Dl(s.fighterId);if(s.directRomMotion){const n=s.directRomMotion,a=Dt(t,{bank:n.bank,id:n.id});if(a)return{clip:a,frameFloat:n.loop?n.frameFloat:Math.min(a.frameCount-1,Math.max(0,n.frameFloat)),loop:!!n.loop,useRomY:n.useRomY!==!1}}switch(s.state){case"idle":case"char_select":return{clip:Dt(t,i.idle)??e.get($t.idle),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"walk_fwd":return{clip:Dt(t,i.walkFwd)??e.get($t.walkFwd),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"walk_back":return{clip:Dt(t,i.walkBack)??e.get($t.walkBack),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"dash_fwd":{const n=s.stateFrame*.5;if(n<13){const o=t.bank2.get(558)??e.get($t.dashFwd);return{clip:o,frameFloat:o?Math.min(o.frameCount-1,n):0,loop:!1,useRomY:!0}}const a=(n-13)%12;return{clip:a<6?t.bank2.get(559)??t.bank2.get(561)??e.get($t.dashFwd):t.bank2.get(561)??t.bank2.get(559)??e.get($t.dashFwd),frameFloat:a<6?a:a-6,loop:!1,useRomY:!0}}case"backstep":{const n=e.get($t.backstep);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"crouch":return{clip:e.get($t.crouch),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"guard_high":{if(s.guardBlockFrames&&s.guardBlockFrames>0&&s.guardBlockClipId){const n=e.get(s.guardBlockClipId)??e.get($t.guardHigh),a=Math.max(1,s.guardBlockTotal??20),r=Math.max(0,a-s.guardBlockFrames);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,r*.5):0,loop:!1,useRomY:!0}}return{clip:e.get($t.guardHigh),frameFloat:0,loop:!1,useRomY:!0}}case"guard_low":{if(s.guardBlockFrames&&s.guardBlockFrames>0&&s.guardBlockClipId){const n=e.get(s.guardBlockClipId)??e.get($t.guardLow),a=Math.max(1,s.guardBlockTotal??20),r=Math.max(0,a-s.guardBlockFrames);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,r*.5):0,loop:!1,useRomY:!0}}return{clip:e.get($t.guardLow),frameFloat:0,loop:!1,useRomY:!0}}case"jump":{const n=e.get($t.jump),a=Math.max(.12,Math.min(.88,.5-s.vy/17.5));return{clip:n,frameFloat:n?a*(n.frameCount-1):0,loop:!1,useRomY:!1}}case"attack":{const n=s.moveId??"p1",a=qe[n];let r;if(n==="p1")r=Dt(t,s.p1IsFar?i.p1Far:i.p1);else if(n==="p2")r=Dt(t,i.p2);else if(n==="p3")r=Dt(t,i.p3);else if(n==="k")r=Dt(t,i.k);else if(n==="pk")r=Dt(t,i.pk);else if(n==="fk")r=Dt(t,i.fk);else if(n==="fp")r=Dt(t,i.fp);else if(n==="ppk")r=Dt(t,i.ppk);else if(n==="cp")r=Dt(t,i.cp);else if(n==="ck")r=Dt(t,i.ck);else if(n==="bp")r=Dt(t,i.bp);else if(n==="bk")r=Dt(t,i.bk);else if(n==="dfP")r=Dt(t,i.dfP);else if(n==="dfK")r=Dt(t,i.dfK);else if(n==="dashP")r=Dt(t,i.dashP);else if(n==="dashK")r=Dt(t,i.dashK);else if(n==="sigPK")r=Dt(t,i.sigPK);else if(n==="sigKG")r=Dt(t,i.sigKG);else if(n==="lowKG")r=Dt(t,i.lowKG??i.ck);else if(n==="somersault")r=Dt(t,i.somersault??i.sigKG);else if(n==="pppk")r=Dt(t,i.pppk);else if(n==="pppkLow")r=Dt(t,i.pppkLow??i.pppk);else if(n==="ppbp")r=Dt(t,i.ppbp??i.p3);else if(n==="ppbpK")r=Dt(t,i.ppbpK??i.ppk);else if(n==="kk")r=Dt(t,i.kk);else if(n==="throw"||n==="throwF"||n==="throwB"||n==="throwBF")r=Dt(t,i.p1)??e.get($t.p1);else if(n==="pounce"){const h=(s.fighterId??"").replace(/-2p$/,"");s.pounceIsHigh&&h==="jeffry"?r=t.bank2.get(85)??Dt(t,i.pounce)??e.get(15):s.pounceIsHigh&&h==="kage"?r=t.bank2.get(197)??Dt(t,i.pounce)??e.get(15):r=Dt(t,i.pounce)??e.get(15)}else if(n==="lowDown")r=Dt(t,i.lowDown??i.cp);else if(n==="jp"){const h=dl(s.fighterId);h==="lau"||h==="pai"?r=t.bank2.get(449)??e.get(123):h==="jacky"||h==="sarah"?r=t.bank2.get(278)??e.get(123):h==="kage"?r=t.bank2.get(268)??e.get(123):r=e.get(123)??e.get($t.jp)}else if(n==="jk"){const h=dl(s.fighterId);s.jumpAttackKind==="short"?h==="lau"?r=t.bank2.get(587):h==="pai"||h==="sarah"||h==="kage"?r=t.bank2.get(516):h==="wolf"||h==="jeffry"?r=t.bank2.get(517):r=e.get(51):s.jumpAttackKind==="shortBack"?h==="sarah"?r=t.bank2.get(612):h==="jacky"?r=t.bank2.get(614):h==="kage"?r=t.bank2.get(617):r=e.get(51):s.jumpAttackKind==="highFwd"?h==="akira"||h==="lau"||h==="jacky"||h==="kage"?r=t.bank2.get(599):h==="wolf"||h==="jeffry"?r=t.bank2.get(144):h==="sarah"?r=t.bank2.get(254):h==="pai"?r=t.bank2.get(125):r=e.get(12):s.jumpAttackKind==="highBack"?r=h==="wolf"||h==="jeffry"?t.bank2.get(521):e.get(15):s.jumpAttackKind==="highMid"?r=e.get(13):s.jumpAttackKind==="highLow"?r=e.get(14):h==="kage"?r=t.bank2.get(481):h==="wolf"||h==="jeffry"?r=t.bank2.get(520):r=e.get(12),r=r??e.get(12)??e.get($t.jk)}r=r??Dt(t,i.p1)??e.get($t.p1);const o=n==="jk"&&s.jumpAttackKind==="highBack"&&s.y<=.05,c=r?Math.min(r.frameCount-1,s.moveFrame*.5):0;return{clip:r,frameFloat:c,loop:!1,useRomY:!a.isAir||o}}case"throw_exec":{const n=s.stateFrame*.5,a=ul(s.fighterId,s.activeThrowSlot??"throw"),r=a.meta.followUpClip;if(r&&n>=r.start30){const c=Dt(t,r.ref),h=Math.min(((c==null?void 0:c.frameCount)??r.dur30)-1,Math.max(0,n-r.start30));return{clip:c,frameFloat:h,loop:!1,useRomY:!0,addRootXZ:r.addOffsetXZ}}return{clip:Dt(t,a.atk),frameFloat:n,loop:!1,useRomY:!0}}case"thrown":{const n=ul(s.throwAttackerId,s.activeThrowSlot??"throw");return{clip:Dt(t,n.def)??e.get($t.knockdown),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}case"hitstun":return{clip:e.get(s.hitstunLow?$t.hitLow:$t.hitHigh),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0};case"juggle":{const n=e.get($t.juggle),a=Math.min(19,4+s.stateFrame*.55);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,a):0,loop:!1,useRomY:!0}}case"knockdown":case"ko":{if(s.downHitReactFrames&&s.downHitReactFrames>0){const a=26-s.downHitReactFrames;if(a<6){const o=e.get(26)??e.get($t.knockdown);return{clip:o,frameFloat:o?Math.min(o.frameCount-1,27+a*.35):0,loop:!1,useRomY:!0}}const r=e.get(116)??e.get($t.knockdown);return{clip:r,frameFloat:r?Math.min(r.frameCount-1,(a-6)*.25):0,loop:!1,useRomY:!0}}if(s.postThrowDown)return{clip:e.get(116)??e.get($t.knockdown),frameFloat:0,loop:!1,useRomY:!0};const n=e.get(26)??e.get($t.knockdown);return s.airLandBounce?{clip:n,frameFloat:n?Math.min(n.frameCount-1,19+s.stateFrame*.5):0,loop:!1,useRomY:!0}:{clip:n,frameFloat:n?Math.min(n.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"getup":{const n=s.getupKind??"normal",a=n==="midKick"?119:n==="lowKick"?115:n==="rollFwd"?136:n==="rollBack"?128:n==="rollLeft"?93:n==="rollRight"?92:$t.getup,r=e.get(a)??e.get($t.getup),o=n==="midKick"||n==="lowKick"?72:n==="rollFwd"?80:n==="rollLeft"||n==="rollRight"?70:60,c=Math.min(1,s.stateFrame/o);return{clip:r,frameFloat:r?c*(r.frameCount-1):0,loop:!1,useRomY:!0}}case"ringout":{if(s.ringoutKind==="fwd"){const a=t.bank2.get(590)??e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="back"){const a=e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="downFwd"){const a=e.get(83)??e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="downBack"){const a=e.get(73)??e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.y<=-.46||s.airLandBounce||s.postThrowDown)return{clip:e.get(116)??e.get($t.knockdown),frameFloat:0,loop:!1,useRomY:!0};const n=e.get(26)??e.get($t.juggle);return{clip:n,frameFloat:n?Math.min(18,10+s.stateFrame*.45):0,loop:!1,useRomY:!0}}case"victory":{const n=s.victoryVariant===1?i.victoryB:i.victoryA;return{clip:Dt(t,n)??e.get(90),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}}}function n1(s,t,e){const[i]=s.def.stanceHandOpen??[.6,.6],n=.5+.5*Math.sin(e*3.2);switch(t.state){case"idle":case"char_select":case"walk_fwd":case"walk_back":{const a=Math.max(.05,Math.min(1,i+(n-.5)*.3));return[a,a,.24]}case"dash_fwd":case"backstep":return[.75,.75,.32];case"crouch":return[.35,.35,.25];case"guard_high":case"guard_low":return[.15,.15,.4];case"jump":return[.9,.9,.3];case"attack":{const a=t.moveId??"p1",r=qe[a],o=Math.max(1,Ad(r)),c=Math.min(1,t.moveFrame/o),h=c>=.12&&c<=.72;return a==="p3"||a==="fp"||a==="bp"||a==="sigPK"?h?[1,1,.55]:[.15,.15,.35]:a==="p1"||a==="p2"||a==="cp"||a==="jp"||a==="dashP"||a==="pounce"||a==="lowDown"?h?[0,0,.55]:[i,i,.3]:a==="throw"||a==="throwF"||a==="throwB"||a==="throwBF"?c<.65?[1,1,.7]:[.85,.85,.4]:[.95,.95,.4]}case"throw_exec":return[.05,.05,.55];case"thrown":case"hitstun":case"juggle":case"knockdown":case"ringout":case"ko":return[1,1,.5];case"getup":return[.85,.85,.3];case"victory":return[.05,.05,.25]}}function uh(s,t,e,i,n,a=1/60){var y;if(!n||n.bank1.size===0)return;const r=i1(t,n),o=r.clip??n.bank1.get($t.idle);if(!o)return;wd(o,r.frameFloat,r.loop,He),t.state==="char_select"&&(t.fighterId==="jeffry"||t.fighterId==="jeffry-2p")&&(He[14]+=.58,He[15]+=.28,He[21]-=.3),r.addRootXZ&&(He[0]+=r.addRootXZ[0],He[2]+=r.addRootXZ[1]);const c=t.state==="getup"&&(t.getupKind==="rollFwd"||t.getupKind==="rollBack"||t.getupKind==="rollLeft"||t.getupKind==="rollRight");if(c&&o){const x=o.frameCount;He[0]-=o.channels[0],He[2]-=o.channels[2*x]}if(t.state==="juggle"){const x=Math.min(1,t.stateFrame/16);let A=.86*(1-x)+.1*x;if(t.vy<=0&&t.y<.55){const S=Math.max(0,Math.min(1,t.y/.55));A=Math.min(A,.1+S*.24)}He[1]=A}t.state==="attack"&&t.moveId==="pounce"&&(He[0]=0,He[1]=t.y>.05?Math.max(.08,Math.min(1,He[1])):Math.max(.08,He[1]),He[2]=0);const h=t.state==="throw_exec"||t.state==="thrown"||!!((y=t.directRomMotion)!=null&&y.useRomXZ),u=t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"),d=(t.state==="knockdown"||t.state==="ko")&&(!!t.postThrowDown||!!t.airLandBounce)&&t.stateFrame<=2,l=t.state==="attack"&&(t.moveId==="pppkLow"||t.moveId==="dfK"||t.moveId==="pppk"),p=t.state==="knockdown"||t.state==="ko",m=h?t.stateFrame<=1?1:r.addRootXZ?.62:.88:d||l||r.allowNegativeRootY||c&&t.stateFrame<=1?1:p?t.stateFrame<=1?.72:1:t.state==="juggle"?.85:t.state==="attack"?t.moveFrame<=1?.82:.95:t.state==="hitstun"?.65:.36,v=!h&&!u&&!r.allowNegativeRootY&&r.useRomY&&t.state!=="knockdown"&&t.state!=="ko"&&t.state!=="juggle"&&He[1]>=.35&&(t.state!=="victory"||He[1]<1.15);Sd(s,He,e,i,{applyRootXZ:h||u,applyRootY:r.useRomY,allowNegativeRootY:!!r.allowNegativeRootY,blendAlpha:m,groundFeet:v});const[g,f,M]=n1(s,t,e);Fn(s,g,f,M),Dv(s,t.state,t.stateFrame,t.victoryVariant??0,a>0?a:1/60),a>0&&ar(s,a,v&&Math.abs(s.rootPose.position.y)>0)}new F;const en=1048576,s1=8126464,a1=9437184;function r1(s){const t=Math.round((s&31)/31*255),e=Math.round((s>>5&31)/31*255),i=Math.round((s>>10&31)/31*255);return[t,e,i]}function ph(s,t,e){let i=0,n=0,a=0,r=0;const o=e*t*4;for(let d=0;d<t;d+=4){const l=o+d*4;i+=s[l],n+=s[l+1],a+=s[l+2],r++}if(r===0)return 725538;const c=Math.round(i/r)&255,h=Math.round(n/r)&255,u=Math.round(a/r)&255;return c<<16|h<<8|u}function o1(s,t){if(!s||s.byteLength<256)return null;const e=new DataView(s.buffer,s.byteOffset,s.byteLength),i=e.getUint32(0,!0);if(i<en+4||i>en+256)return null;const n=Math.floor((i-en)/4);if(t<0||t>=n)return null;const a=e.getUint32(t*4,!0)-en;if(a<0||a+40>s.byteLength)return null;const r=new Uint8Array(262144),o=new Uint16Array(4096);let c=e.getUint32(a,!0)-en,h=0;for(;c>=0&&c+8<=s.byteLength&&h<64;){h++;const x=e.getUint32(c,!0),A=e.getUint32(c+4,!0);if(x===0)break;const S=x-en;if(S>=0&&S+4<=s.byteLength){const P=e.getUint32(S,!0)*32,b=A-s1;b>=0&&b+P<=r.length&&S+4+P<=s.byteLength&&r.set(s.subarray(S+4,S+4+P),b)}c+=8}const u=e.getUint32(a+4,!0)-en;if(u>=0&&u+8<=s.byteLength){const x=e.getUint32(u,!0),A=e.getUint32(u+4,!0),S=x-a1>>1;for(let k=0;k<A;k++){const P=u+8+k*2;if(P+2>s.byteLength)break;const b=S+k;b>=0&&b<o.length&&(o[b]=e.getUint16(P,!0))}}const d=[],l=[];for(let x=0;x<4;x++)d.push(e.getUint32(a+(2+x)*4,!0)-en),l.push(e.getUint32(a+(6+x)*4,!0)-en);const p=d[0]!==l[0],m=p?[...d,...l]:d,v=e.getUint32(m[0]+4,!0),g=e.getUint32(m[0]+8,!0);if(g===0||v===0||g>64||v>64)return null;const f=g*m.length*8,M=v*8,y=new Uint8Array(f*M*4);for(let x=0;x<m.length;x++){const A=m[x];if(A<0||A+12>s.byteLength)continue;const S=e.getUint32(A+4,!0),k=e.getUint32(A+8,!0);for(let P=0;P<S;P++)for(let b=0;b<k;b++){const _=A+12+(P*k+b)*2;if(_+2>s.byteLength)continue;const R=e.getUint16(_,!0),D=R&8191,L=R>>7&255,H=D*32,Y=L*16,O=(x*k+b)*8,K=P*8;for(let V=0;V<8;V++){const at=H+V*4,et=(K+V)*f;for(let nt=0;nt<8;nt++){const bt=r[at+(nt>>1)],It=(nt&1)===0?bt>>4&15:bt&15,[W,N,Q]=r1(o[Y+It]),J=(et+O+nt)*4;y[J]=W,y[J+1]=N,y[J+2]=Q,y[J+3]=255}}}}return{packIndex:t,width:f,height:M,rgba:y,topSkyColor:ph(y,f,1),bottomGroundColor:ph(y,f,M-2),twoLayers:p}}const Pd=[{id:"akira",label:"Stage 8: Akira — Dawn (夜明け・チェッカー)",ringIds:[9,10],bgPack:7,bgmSlot:4},{id:"jacky",label:"Stage 1: Jacky — Beach (海岸・石畳)",ringIds:[0,1],bgPack:0,bgmSlot:15},{id:"jeffry",label:"Stage 2: Jeffry — Canyon (峡谷・ヘリポート)",ringIds:[14,15,16],bgPack:1,bgmSlot:3},{id:"sarah",label:"Stage 3: Sarah — City (夜景シティ・ネオン)",ringIds:[11,12,13],bgPack:3,bgmSlot:16},{id:"kage",label:"Stage 4: Kage — Mt. Fuji (富士山・丸石)",ringIds:[6,7,8],bgPack:4,bgmSlot:10},{id:"pai",label:"Stage 5: Pai — Lake (霧の湖畔・木板)",ringIds:[2,3],bgPack:6,bgmSlot:9},{id:"wolf",label:"Stage 6: Wolf — Sunset (夕陽・レンガ)",ringIds:[4,5],bgPack:2,bgmSlot:14},{id:"lau",label:"Stage 7: Lau — Desert (砂漠・石板)",ringIds:[17,18,19],bgPack:5,bgmSlot:5},{id:"dural",label:"Final: Dural — Cyber Dawn (夜明け・ヘリポート)",ringIds:[14,15,16],bgPack:7,bgmSlot:13},{id:"none",label:"No Ring (Grid Only)",ringIds:null,bgPack:-1,bgmSlot:4}],fh=new WeakMap;function l1(s,t){let e=fh.get(s);return e||(e=new Map,fh.set(s,e)),e.has(t)||e.set(t,o1(s,t)),e.get(t)??null}function c1(s,t){const e=new ce,i=[],n=[],a=[];if(s==="none")return{group:e,geometries:i,materials:n,textures:a,fogColor:725538};const r=Pd.find(l=>l.id===s),o=(r==null?void 0:r.bgPack)??7,c=t!=null&&t.stageBgRom&&o>=0?l1(t.stageBgRom,o):null;if(c){const{width:l,height:p,rgba:m,topSkyColor:v,bottomGroundColor:g}=c,f=new Uint8Array(m.length),M=l*4;for(let Mt=0;Mt<p;Mt++){const Gt=Mt*M,I=(p-1-Mt)*M;f.set(m.subarray(Gt,Gt+M),I)}const y=new md(f,l,p,wi);y.colorSpace=xi,y.wrapS=Js,y.wrapT=an,y.magFilter=Mi,y.minFilter=Mi,y.generateMipmaps=!1,y.needsUpdate=!0,a.push(y);const x=92,S={0:.38,1:.08,2:.08,3:.35,4:.06,5:.05,6:.06,7:.07}[o]??.08,k=p>=320?22:23,P=(k- -.55)/Math.max(.25,1-S),b=k-P,_=(k+b)*.5,R=new Al(x,x,P,48,1,!0),D=R.getAttribute("uv");for(let Mt=0;Mt<D.count;Mt++)D.setX(Mt,1-D.getX(Mt));D.needsUpdate=!0;const L=new sn({map:y,side:$e,depthWrite:!1,fog:!1}),H=new me(R,L);H.position.y=_;const Y={jacky:2.42,jeffry:-1.76,sarah:2.1,kage:.47,pai:-.75,wolf:1.38,lau:1.76,akira:2.45,dural:2.45};H.rotation.y=Y[s]??0,H.frustumCulled=!1,H.renderOrder=-10,H.matrixAutoUpdate=!1,H.updateMatrix(),e.add(H),i.push(R),n.push(L);const O=new _r(x+1,32);O.rotateX(Math.PI*.5);const K=new sn({color:v,side:yi,depthWrite:!1,fog:!1}),V=new me(O,K);V.position.y=k-.1,V.frustumCulled=!1,V.renderOrder=-11,V.matrixAutoUpdate=!1,V.updateMatrix(),e.add(V),i.push(O),n.push(K);const at=-.506,et=new pr(.1,x+.5,48,4);et.rotateX(-Math.PI*.5);const nt=et.getAttribute("position"),bt=new Float32Array(nt.count*3),It=new ie(g),W=It.clone().lerp(new ie(2634308),It.r+It.g+It.b<.25?.35:.14),N=W.clone().multiplyScalar(.55),Q=new ie;for(let Mt=0;Mt<nt.count;Mt++){const Gt=nt.getX(Mt),I=nt.getZ(Mt),zt=Math.hypot(Gt,I);if(zt<4.5)Q.copy(N);else{const rt=Math.min(1,(zt-4.5)/(x-4.5));Q.copy(W).lerp(It,Math.pow(rt,.7))}bt[Mt*3]=Q.r,bt[Mt*3+1]=Q.g,bt[Mt*3+2]=Q.b}et.setAttribute("color",new Ae(bt,3));const J=new sn({vertexColors:!0,side:yi,fog:!1}),ht=new me(et,J);ht.position.y=at,ht.frustumCulled=!1,ht.renderOrder=-6,ht.matrixAutoUpdate=!1,ht.updateMatrix(),e.add(ht),i.push(et),n.push(J);const wt=new pr(4.02,6.2,4,1);wt.rotateX(-Math.PI*.5),wt.rotateY(Math.PI*.25);const St=new sn({color:W.clone().multiplyScalar(.84),transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),Ut=new me(wt,St);return Ut.position.y=at+.002,Ut.frustumCulled=!1,Ut.renderOrder=-5,Ut.matrixAutoUpdate=!1,Ut.updateMatrix(),e.add(Ut),i.push(wt),n.push(St),{group:e,geometries:i,materials:n,textures:a,fogColor:g}}const h=new Pl(92,16,10),u=new sn({color:725538,side:$e,depthWrite:!1,fog:!1}),d=new me(h,u);return d.frustumCulled=!1,d.renderOrder=-10,e.add(d),i.push(h),n.push(u),{group:e,geometries:i,materials:n,textures:a,fogColor:725538}}const mh={jacky:{mode:1,pos:[0,3.239,20.363],look:[0,1.239,0]},jeffry:{mode:2,pos:[-4.98,3.239,0],look:[0,1.239,0]},sarah:{mode:1,pos:[0,.139,2.363],look:[0,1.239,0]},kage:{mode:2,pos:[3.73,.239,3.73],look:[0,1.239,0]},pai:{mode:1,pos:[0,19.239,5.363],look:[0,1.239,0]},wolf:{mode:2,pos:[-3.73,.239,3.73],look:[0,1.239,0]},lau:{mode:1,pos:[0,.239,5.363],look:[0,1.239,0]},akira:{mode:2,pos:[4.45,4.239,0],look:[0,1.239,0]},dural:{mode:1,pos:[0,3.239,16.5],look:[0,1.239,0]},none:{mode:1,pos:[0,3.239,14],look:[0,1.239,0]}};class h1{constructor(t){E(this,"container");E(this,"renderer");E(this,"scene");E(this,"camera");E(this,"controls");E(this,"modelGroup");E(this,"orientGroup");E(this,"arenaGroup");E(this,"mainMaterial");E(this,"p2Material");E(this,"stageMaterial");E(this,"shadowMaterial");E(this,"ringOutShadowMaterial");E(this,"wireframeMaterial");E(this,"normalLineMaterial");E(this,"gridHelper");E(this,"activeMesh",null);E(this,"activeWire",null);E(this,"activeShadow",null);E(this,"activeNormals",null);E(this,"currentDecoded",null);E(this,"sceneMode","single");E(this,"p1Rig",null);E(this,"p2Rig",null);E(this,"stageGeometries",[]);E(this,"stageRingHolder",null);E(this,"stageBackdropMaterials",[]);E(this,"stageBackdropTextures",[]);E(this,"stageWireMeshes",[]);E(this,"p1Pose","stance");E(this,"p2Pose","stance");E(this,"animTimeSec",0);E(this,"motionCatalog",null);E(this,"customArenaMotion",null);E(this,"simAccumSec",0);E(this,"combatStepCallback",null);E(this,"latestPlayFrame",null);E(this,"camCurrentPos",new F(.25,1.55,4.55));E(this,"camCurrentLook",new F(0,.92,0));E(this,"camDesiredPos",new F(.25,1.55,4.55));E(this,"camDesiredLook",new F(0,.92,0));E(this,"camAxisSide",1);E(this,"stageVerticalOffsetPct",0);E(this,"currentStageThemeId","akira");E(this,"charSelectMode",!1);E(this,"charSelectOffsetPx",[0,0]);E(this,"charSelectSkyTex",null);E(this,"wasIntroCam",!1);E(this,"wasReplay",!1);E(this,"wasVictoryCam",!1);E(this,"victoryCamTime",0);E(this,"replayBaseYaw",0);E(this,"replayOrbitDir",1);E(this,"_camWp1",new F);E(this,"_camWp2",new F);E(this,"p1DiscShadow");E(this,"p2DiscShadow");E(this,"tmpVecA",new F);E(this,"tmpVecB",new F);E(this,"renderFrameParity",0);E(this,"dynamicDprCeiling",1.5);E(this,"dynLowFpsStreak",0);E(this,"dynHighFpsStreak",0);E(this,"tgpSinLut",null);E(this,"rotAngle",0);E(this,"options",{shadingMode:"model1-rgb555",wireframe:!1,showNormals:!1,showShadow:!0,showGrid:!1,doubleSided:!0,autoRotate:!1,orientation:"model1-ydown",fpsCap:0,dprCap:1.5,qualityPreset:"balanced"});E(this,"rafId",0);E(this,"lastTick",performance.now());E(this,"lastRender",performance.now());E(this,"frameCounter",0);E(this,"fpsAccum",0);E(this,"telemetryCallback",null);E(this,"morphTickCallback",null);E(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.applyCameraViewOffset(),this.renderer.setSize(t,e)});this.container=t;let e=null;try{e=window.localStorage.getItem("vf1_graphics_quality_v1")}catch{e=null}const i=e==="low"||e==="ultra";this.renderer=new mv({antialias:!i,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(263951,1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.options.dprCap)),this.renderer.setSize(t.clientWidth,t.clientHeight),t.appendChild(this.renderer.domElement),this.scene=new Mp,this.scene.background=new ie(263951),this.camera=new Pi(42,Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight),.12,240),this.camera.position.set(2.4,1.8,3.6),this.controls=new zv(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=.05,this.controls.maxDistance=60,this.modelGroup=new ce,this.orientGroup=new ce,this.arenaGroup=new ce,this.modelGroup.add(this.orientGroup),this.modelGroup.add(this.arenaGroup),this.scene.add(this.modelGroup),this.mainMaterial=co(),this.p2Material=co(),this.stageMaterial=co(),this.syncMaterialSide(),this.shadowMaterial=lh(),this.shadowMaterial.uniforms.uPlaneY.value=.014,this.shadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.shadowMaterial.uniforms.uRingHalf.value=4.02,this.shadowMaterial.uniforms.uDualPlane.value=1,this.ringOutShadowMaterial=lh(),this.ringOutShadowMaterial.uniforms.uPlaneY.value=-.501,this.ringOutShadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.ringOutShadowMaterial.uniforms.uRingHalf.value=999,this.ringOutShadowMaterial.uniforms.uDualPlane.value=0,this.wireframeMaterial=new sn({color:3718648,wireframe:!0,transparent:!0,opacity:.42,depthTest:!0}),this.normalLineMaterial=new Tl({color:16096779,transparent:!0,opacity:.85}),this.gridHelper=new Rp(12,24,3718648,1976635),this.gridHelper.position.y=-.002,this.gridHelper.visible=!1,this.scene.add(this.gridHelper);const n=new _r(.56,16);n.rotateX(-Math.PI*.5);const a=new sn({color:263950,transparent:!0,opacity:.42,depthWrite:!1});this.p1DiscShadow=new me(n,a),this.p2DiscShadow=new me(n,a),this.p1DiscShadow.position.y=.019,this.p2DiscShadow.position.y=.019,this.p1DiscShadow.visible=!1,this.p2DiscShadow.visible=!1,this.p1DiscShadow.frustumCulled=!1,this.p2DiscShadow.frustumCulled=!1,this.scene.add(this.p1DiscShadow,this.p2DiscShadow),window.addEventListener("resize",this.handleResize),this.startLoop()}isLowGpuPreset(){return this.options.qualityPreset==="low"||this.options.qualityPreset==="ultra"}syncMaterialSide(){const t=this.options.qualityPreset==="ultra",e=this.isLowGpuPreset(),i=t?Ci:this.options.doubleSided?yi:Ci;this.mainMaterial.side=i,this.mainMaterial.uniforms.uFastMode.value=e?1:0,this.mainMaterial.needsUpdate=!0,this.p2Material.side=i,this.p2Material.uniforms.uFastMode.value=e?1:0,this.p2Material.needsUpdate=!0,this.stageMaterial.side=e?Ci:i,this.stageMaterial.uniforms.uFastMode.value=e?1:0,this.stageMaterial.needsUpdate=!0}setQualityPreset(t){this.dynLowFpsStreak=0,this.dynHighFpsStreak=0,t==="high"?(this.dynamicDprCeiling=2,this.updateOptions({qualityPreset:"high",dprCap:2,showShadow:!0,doubleSided:!0})):t==="balanced"?(this.dynamicDprCeiling=1.5,this.updateOptions({qualityPreset:"balanced",dprCap:1.5,showShadow:!0,doubleSided:!0})):t==="ultra"?(this.dynamicDprCeiling=.75,this.updateOptions({qualityPreset:"ultra",dprCap:.75,showShadow:!0,doubleSided:!1})):(this.dynamicDprCeiling=1,this.updateOptions({qualityPreset:"low",dprCap:1,showShadow:!0,doubleSided:!0}))}setTgpSinLut(t){this.tgpSinLut=t}setMotionCatalog(t){this.motionCatalog=t}setCustomArenaMotion(t){this.customArenaMotion=t,this.animTimeSec=0}onTelemetry(t){this.telemetryCallback=t}onMorphTick(t){this.morphTickCallback=t}onCombatStep(t){this.combatStepCallback=t}getRigs(){return{p1:this.p1Rig,p2:this.p2Rig}}setPlayMode(t){t?(this.sceneMode="play",this.controls.enabled=!1,this.rotAngle=0,this.modelGroup.rotation.y=0,this.simAccumSec=0,this.camCurrentPos.set(.25,1.34,4.6),this.camCurrentLook.set(0,1.03,0),this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)):(this.controls.enabled=!0,this.sceneMode==="play"&&(this.sceneMode="arena",this.controls.target.copy(this.camCurrentLook),this.controls.update()))}triggerResize(){this.handleResize()}getOptions(){return{...this.options}}applyPalette(t,e="p1"){const i=e==="p1"?this.mainMaterial:e==="p2"?this.p2Material:this.stageMaterial;i.uniforms.uAmbient.value=t.ambient,i.uniforms.uDiffuse.value=t.diffuse,i.uniforms.uSpecularBoost.value=t.specularBoost}setPoses(t,e){this.p1Pose=t,this.p2Pose=e}updateOptions(t){Object.assign(this.options,t);const e=this.options.shadingMode==="model1-rgb555"?0:this.options.shadingMode==="flat-24bit"?1:2;for(const r of[this.mainMaterial,this.p2Material,this.stageMaterial])r.uniforms.uMode.value=e;this.syncMaterialSide(),this.activeWire&&(this.activeWire.visible=this.options.wireframe),this.activeNormals&&(this.activeNormals.visible=this.options.showNormals),this.activeShadow&&(this.activeShadow.visible=this.options.showShadow);const i=this.options.showShadow&&!this.isLowGpuPreset(),n=this.options.showShadow&&this.isLowGpuPreset();for(const r of[this.p1Rig,this.p2Rig])if(r){for(const o of r.wireMeshes)o.visible=this.options.wireframe;for(const o of r.shadowMeshes)o.visible=i;for(const o of r.normalLines)o.visible=this.options.showNormals}this.p1DiscShadow.visible=n&&!!this.p1Rig&&this.sceneMode!=="single",this.p2DiscShadow.visible=n&&!!this.p2Rig&&this.sceneMode!=="single";for(const r of this.stageWireMeshes)r.visible=this.options.wireframe;this.gridHelper.visible=this.options.showGrid,this.sceneMode==="single"&&this.applyOrientationTransform();const a=this.options.dprCap<=0?window.devicePixelRatio||1:Math.min(window.devicePixelRatio||1,this.options.dprCap);this.renderer.setPixelRatio(a),this.handleResize()}setLightAngle(t,e){const i=t*Math.PI/180,n=e*Math.PI/180,a=Gl(this.tgpSinLut,n),r=a*Nn(this.tgpSinLut,i),o=Nn(this.tgpSinLut,n),c=a*Gl(this.tgpSinLut,i);for(const h of[this.mainMaterial,this.p2Material,this.stageMaterial,this.shadowMaterial,this.ringOutShadowMaterial])h.uniforms.uLightDir.value.set(r,o,c).normalize()}displayFighterArena(t,e,i,n,a,r,o,c,h=!0,u="akira"){if(this.clearSingleMesh(),this.clearArena(),this.sceneMode="arena",this.controls.enabled=!0,this.currentStageThemeId=u,u!=="none"){const g=c1(u,t);this.arenaGroup.add(g.group),this.stageGeometries.push(...g.geometries),this.stageBackdropMaterials.push(...g.materials),this.stageBackdropTextures.push(...g.textures),this.scene.fog=null}else this.scene.fog=null;this.applyPalette(n,"p1"),this.applyPalette(r,"p2"),this.applyPalette(c,"stage");let d=0;if(o&&o.length>0){const g=t.polyBanks[0],f=e.byBank[0],M=new ce;this.stageRingHolder=M,M.rotation.x=Math.PI;const y={polyColorIndices:t.polyColorIndices,romPaletteRgb555:t.romPaletteRgb555,useTrueRomColors:!0};let x=0;for(let A=0;A<o.length;A++){const S=o[A],k=f[S];if(!k)continue;const P=fr(g,k,c,y);this.stageGeometries.push(P.geometry,P.normalLines),d+=P.emittedTriangles;const b=new me(P.geometry,this.stageMaterial);k.maxY>.25?(b.position.y=.006,b.renderOrder=0):(b.position.y=-.004+x*.0025,b.renderOrder=2-Math.min(x,1),x++),b.matrixAutoUpdate=!1,b.updateMatrix(),M.add(b);const R=new me(P.geometry,this.wireframeMaterial);R.visible=this.options.wireframe,R.position.y=b.position.y,R.matrixAutoUpdate=!1,R.updateMatrix(),M.add(R),this.stageWireMeshes.push(R)}M.position.y=0,M.matrixAutoUpdate=!1,M.updateMatrix(),this.arenaGroup.add(M)}this.shadowMaterial.uniforms.uPlaneY.value=.014,this.shadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.shadowMaterial.uniforms.uDualPlane.value=o&&o.length>0?1:0,this.gridHelper.position.y=o?-.508:-.004,this.gridHelper.visible=this.options.showGrid&&u==="none";const l=this.options.showShadow&&!this.isLowGpuPreset();this.p1Rig=Xc(t,e,i,n,this.mainMaterial,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,l,this.options.showNormals),a?(this.p1Rig.root.position.set(-.95,0,0),this.p1Rig.root.rotation.y=Math.PI*.5,this.arenaGroup.add(this.p1Rig.root),this.p2Rig=Xc(t,e,a,r,this.p2Material,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,l,this.options.showNormals),this.p2Rig.root.position.set(.95,0,0),this.p2Rig.root.rotation.y=-Math.PI*.5,this.arenaGroup.add(this.p2Rig.root)):(this.p1Rig.root.position.set(0,0,0),this.p1Rig.root.rotation.y=0,this.arenaGroup.add(this.p1Rig.root));const p=this.options.showShadow&&this.options.qualityPreset==="low";this.p1DiscShadow.visible=p,this.p2DiscShadow.visible=p&&!!this.p2Rig,Fa(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion),this.p2Rig&&Fa(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null),h&&(this.rotAngle=0,this.modelGroup.rotation.y=0,a?(this.controls.target.set(0,.92,0),this.camera.position.set(.25,1.55,4.55)):(this.controls.target.set(0,.95,0),this.camera.position.set(1.35,1.45,2.55)),this.controls.update());const m=this.p1Rig.totalTriangles,v=this.p2Rig?this.p2Rig.totalTriangles:0;return{p1Triangles:m,p2Triangles:v,stageTriangles:d,totalTriangles:m+v+d,partCount:this.p1Rig.partCount+(this.p2Rig?this.p2Rig.partCount:0)}}displayDecodedMesh(t,e=!0){this.clearArena(),this.clearSingleMesh(),this.sceneMode="single",this.controls.enabled=!0,this.currentDecoded=t;const i=t.radius>0?1/t.radius:1;this.activeMesh=new me(t.geometry,this.mainMaterial),this.activeWire=new me(t.geometry,this.wireframeMaterial),this.activeWire.visible=this.options.wireframe,this.activeNormals=new ur(t.normalLines,this.normalLineMaterial),this.activeNormals.visible=this.options.showNormals,this.activeShadow=new me(t.geometry,this.shadowMaterial),this.activeShadow.visible=this.options.showShadow;for(const n of[this.activeMesh,this.activeWire,this.activeNormals,this.activeShadow])n.position.set(-t.center.x*i,-t.center.y*i,-t.center.z*i),n.scale.setScalar(i),this.orientGroup.add(n);this.applyOrientationTransform(),this.shadowMaterial.uniforms.uPlaneY.value=0,this.shadowMaterial.uniforms.uDualPlane.value=0,this.gridHelper.position.y=-.001,e&&(this.rotAngle=0,this.modelGroup.rotation.y=0,this.resetCameraView())}applyOrientationTransform(){if(this.orientGroup.rotation.set(0,0,0),this.options.orientation==="raw-yup"?this.orientGroup.rotation.x=Math.PI:this.options.orientation==="bone-xup"?this.orientGroup.rotation.z=Math.PI/2:this.options.orientation==="bone-zup"&&(this.orientGroup.rotation.x=-Math.PI/2),this.orientGroup.position.set(0,0,0),this.activeMesh){this.orientGroup.updateMatrixWorld(!0);const t=new Sn().setFromObject(this.activeMesh);Number.isFinite(t.min.y)&&(this.orientGroup.position.y=-t.min.y)}}resetCameraView(){if(this.rotAngle=0,this.modelGroup.rotation.y=0,this.sceneMode==="arena"){this.controls.target.set(0,.92,0),this.p2Rig?this.camera.position.set(.25,1.55,4.55):this.camera.position.set(1.35,1.45,2.55),this.controls.update();return}if(!this.activeMesh)return;this.orientGroup.updateMatrixWorld(!0);const t=new Sn().setFromObject(this.activeMesh),i=Math.max(.2,t.max.y-t.min.y)*.5;this.controls.target.set(0,i,0),this.camera.position.set(2.1,i+1.05,2.5),this.controls.update()}clearArena(){for(this.p1Rig&&(this.arenaGroup.remove(this.p1Rig.root),this.p1Rig.dispose(),this.p1Rig=null),this.p2Rig&&(this.arenaGroup.remove(this.p2Rig.root),this.p2Rig.dispose(),this.p2Rig=null);this.arenaGroup.children.length>0;)this.arenaGroup.remove(this.arenaGroup.children[0]);for(const t of this.stageGeometries)t.dispose();this.stageGeometries=[],this.stageRingHolder=null;for(const t of this.stageBackdropMaterials)t.dispose();this.stageBackdropMaterials=[];for(const t of this.stageBackdropTextures)t.dispose();this.stageBackdropTextures=[],this.stageWireMeshes=[],this.scene.fog=null}clearSingleMesh(){this.activeMesh&&(this.orientGroup.remove(this.activeMesh),this.activeMesh=null),this.activeWire&&(this.orientGroup.remove(this.activeWire),this.activeWire=null),this.activeShadow&&(this.orientGroup.remove(this.activeShadow),this.activeShadow=null),this.activeNormals&&(this.orientGroup.remove(this.activeNormals),this.activeNormals=null),this.currentDecoded&&(this.currentDecoded.geometry.dispose(),this.currentDecoded.normalLines.dispose(),this.currentDecoded=null)}setStageRingScale(t){this.stageRingHolder&&(this.stageRingHolder.scale.set(t,1,t),this.stageRingHolder.updateMatrix(),this.stageRingHolder.updateMatrixWorld(!0));const e=t>0?4.02*t:999;this.shadowMaterial.uniforms.uRingHalf.value=e,this.shadowMaterial.uniforms.uDualPlane.value=t>0?1:0}setCharSelectView(t,e,i=512,n=224,a=[0,0]){if(this.charSelectMode=t,this.charSelectOffsetPx=[a[0],a[1]],t){if(e&&!this.charSelectSkyTex){const r=new md(e,i,n,wi);r.flipY=!0,r.wrapS=Js,r.wrapT=an,r.magFilter=pi,r.minFilter=Mi,r.repeat.set(192/i,1),r.needsUpdate=!0,this.charSelectSkyTex=r}this.charSelectSkyTex&&(this.scene.background=this.charSelectSkyTex),this.gridHelper.visible=!1,this.stageRingHolder&&(this.stageRingHolder.visible=!1)}else this.scene.background=null,this.stageRingHolder&&(this.stageRingHolder.visible=!0);this.applyCameraViewOffset()}updateCharSelectOffset(t){this.charSelectOffsetPx=[t[0],t[1]],this.charSelectMode&&this.applyCameraViewOffset()}setStageVerticalOffset(t){const e=Math.max(-30,Math.min(35,Math.round(t)));this.stageVerticalOffsetPct=e,this.applyCameraViewOffset()}getStageVerticalOffset(){return this.stageVerticalOffsetPct}applyCameraViewOffset(){const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);if(this.charSelectMode){const[i,n]=this.charSelectOffsetPx;this.camera.setViewOffset(t,e,Math.round(i),Math.round(n),t,e)}else if(Math.abs(this.stageVerticalOffsetPct)<.25)this.camera.clearViewOffset();else{const i=Math.round(this.stageVerticalOffsetPct/100*e);this.camera.setViewOffset(t,e,0,i,t,e)}this.camera.updateProjectionMatrix()}startLoop(){const t=e=>{var c,h;this.rafId=requestAnimationFrame(t);const i=e-this.lastTick;if(this.lastTick=e,this.options.fpsCap===30&&e-this.lastRender<32.5)return;const n=e-this.lastRender;this.lastRender=e;const a=Math.min(n/1e3,.1);if(this.animTimeSec+=a,this.sceneMode==="play"){const u=.016666666666666666;for(this.simAccumSec=Math.min(this.simAccumSec+a,u*3);this.simAccumSec>=u;)if(this.simAccumSec-=u,this.combatStepCallback){const d=this.combatStepCallback();d&&(this.latestPlayFrame=d)}if(this.latestPlayFrame){const{p1:d,p2:l,phase:p,cameraShake:m,replayProgress:v=0,replayWinnerSlot:g=-1,introProgress:f=1,hideP2:M=!1,customCamera:y=null}=this.latestPlayFrame;this.renderFrameParity=(this.renderFrameParity+1)%6;const x=this.options.qualityPreset==="ultra"?this.renderFrameParity%3===0?a*3:0:this.options.qualityPreset==="low"?this.renderFrameParity%2===0?a*2:0:a;this.p1Rig&&(this.p1Rig.root.position.set(d.x,d.y,d.z),this.p1Rig.root.rotation.y=d.facingYaw,uh(this.p1Rig,d,this.animTimeSec,this.tgpSinLut,this.motionCatalog,x),this.syncHeadProp(this.p1Rig,d,a)),this.p2Rig&&(this.p2Rig.root.visible=!M,M||(this.p2Rig.root.position.set(l.x,l.y,l.z),this.p2Rig.root.rotation.y=l.facingYaw,uh(this.p2Rig,l,this.animTimeSec+.7,this.tgpSinLut,this.motionCatalog,x),this.syncHeadProp(this.p2Rig,l,a)));const A=!this.charSelectMode&&this.options.showShadow&&!this.isLowGpuPreset(),S=!this.charSelectMode&&this.options.showShadow&&this.isLowGpuPreset();if(this.charSelectMode&&this.charSelectSkyTex&&(this.charSelectSkyTex.offset.x=(this.charSelectSkyTex.offset.x+a*.1171875)%1),this.p1Rig){for(const k of this.p1Rig.shadowMeshes)k.visible=A,A&&k.material!==this.shadowMaterial&&(k.material=this.shadowMaterial);if(S){const k=((c=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:c.value)||4.02;this.p1Rig.joints.pelvis.getWorldPosition(this.tmpVecA);const b=Math.abs(this.tmpVecA.x)>k||Math.abs(this.tmpVecA.z)>k||this.tmpVecA.y<-.02?-.501:.014,_=Math.max(.45,1-Math.max(0,this.tmpVecA.y-.85-b)*.22);this.p1DiscShadow.position.set(this.tmpVecA.x,b,this.tmpVecA.z),this.p1DiscShadow.scale.setScalar(_),this.p1DiscShadow.visible=!0}else this.p1DiscShadow.visible=!1}else this.p1DiscShadow.visible=!1;if(this.p2Rig){for(const k of this.p2Rig.shadowMeshes)k.visible=A&&!M,A&&k.material!==this.shadowMaterial&&(k.material=this.shadowMaterial);if(S&&!M){const k=((h=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:h.value)||4.02;this.p2Rig.joints.pelvis.getWorldPosition(this.tmpVecB);const b=Math.abs(this.tmpVecB.x)>k||Math.abs(this.tmpVecB.z)>k||this.tmpVecB.y<-.02?-.501:.014,_=Math.max(.45,1-Math.max(0,this.tmpVecB.y-.85-b)*.22);this.p2DiscShadow.position.set(this.tmpVecB.x,b,this.tmpVecB.z),this.p2DiscShadow.scale.setScalar(_),this.p2DiscShadow.visible=!0}else this.p2DiscShadow.visible=!1}else this.p2DiscShadow.visible=!1;if(y){this.camDesiredPos.set(y.pos[0],y.pos[1],y.pos[2]),this.camDesiredLook.set(y.look[0],y.look[1],y.look[2]);const k=y.fov??42;Math.abs(this.camera.fov-k)>.05&&(this.camera.fov=k,this.camera.updateProjectionMatrix()),y.hardCut?(this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook)):(this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook)),this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)}else Math.abs(this.camera.fov-42)>.05&&(this.camera.fov=42,this.camera.updateProjectionMatrix()),this.updatePlayCamera(d,l,p,m,a,v,g,f)}}else this.options.autoRotate&&(this.rotAngle+=a*.45,this.modelGroup.rotation.y=this.rotAngle),this.sceneMode==="arena"?(this.p1Rig&&Fa(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion,a),this.p2Rig&&Fa(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null,a)):this.morphTickCallback&&this.morphTickCallback(a),this.controls.update();const r=performance.now();this.renderer.render(this.scene,this.camera);const o=performance.now()-r;if(this.frameCounter++,this.fpsAccum+=i,this.fpsAccum>=350){const u=this.frameCounter*1e3/this.fpsAccum;if(this.frameCounter=0,this.fpsAccum=0,this.sceneMode==="play"&&this.options.fpsCap===0&&this.isLowGpuPreset()){const d=this.options.qualityPreset==="ultra"?.55:.72,l=Math.min(window.devicePixelRatio||1,this.dynamicDprCeiling),p=this.renderer.getPixelRatio();if(u<53){if(this.dynHighFpsStreak=0,this.dynLowFpsStreak++,this.dynLowFpsStreak>=2&&p>d+.02){this.dynLowFpsStreak=0;const m=Math.max(d,Math.round((p-.1)*20)/20);this.renderer.setPixelRatio(m),this.handleResize()}}else if(u>=58.5){if(this.dynLowFpsStreak=0,this.dynHighFpsStreak++,this.dynHighFpsStreak>=6&&p<l-.02){this.dynHighFpsStreak=0;const m=Math.min(l,Math.round((p+.05)*20)/20);this.renderer.setPixelRatio(m),this.handleResize()}}else this.dynLowFpsStreak=0,this.dynHighFpsStreak=0}this.telemetryCallback&&this.telemetryCallback({fps:u,frameMs:o,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,dpr:this.renderer.getPixelRatio(),targetFpsCap:this.options.fpsCap})}};this.rafId=requestAnimationFrame(t)}updatePlayCamera(t,e,i,n,a,r=0,o=-1,c=1){let h=t.x,u=t.z,d=e.x,l=e.z;const p=t.state==="throw_exec"||t.state==="thrown"||t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"),m=e.state==="throw_exec"||e.state==="thrown"||e.state==="ringout"&&(e.ringoutKind==="fwd"||e.ringoutKind==="back"||e.ringoutKind==="downFwd"||e.ringoutKind==="downBack");(p||m)&&this.p1Rig&&this.p2Rig&&(p&&(this.p1Rig.root.updateMatrixWorld(!0),this.p1Rig.joints.pelvis.getWorldPosition(this._camWp1),h=this._camWp1.x,u=this._camWp1.z),m&&(this.p2Rig.root.updateMatrixWorld(!0),this.p2Rig.joints.pelvis.getWorldPosition(this._camWp2),d=this._camWp2.x,l=this._camWp2.z));const v=(h+d)*.5,g=(u+l)*.5,f=Math.max(Math.max(0,t.y),Math.max(0,e.y)),M=Math.max(-2.2,Math.min(t.y,e.y)),y=1.12+f*.42+(M<0?M*.35:0),x=d-h,A=l-u,S=Math.hypot(x,A);let k=0,P=1;S>.12&&(k=-A/S,P=x/S,P<0&&(k=-k,P=-P));const b=Math.max(.35,this.camera.aspect),_=this.camera.fov*Math.PI/360,R=Math.tan(_),D=R*b,L=b>=1.2&&b<=1.48,H=L?.9:b>1.48?1.15:.95,Y=(S*.5+H)/Math.max(.12,D),O=(1.6+f*.65)/Math.max(.18,R),K=Math.max(4.95,3.46354+S*.77419+f*.55),V=b>1.48?Math.max(.84,Math.min(1,1.38/b)):1,at=L?K:Math.max(4.45,K*V),et=Math.min(22,Math.max(at,Y,O)),nt=1.239+f*.36+(S>3.8?.16:0)+Math.max(0,et-6.8)*.075;let bt=!1;if(i==="intro"&&c<1){const N=mh[this.currentStageThemeId]??mh.jacky,Q=Math.max(0,Math.min(1,c)),J=v+k*et,ht=nt,wt=g+P*et,St=v,Ut=y,Mt=g;if(N.mode===2){const Gt=N.look[0],I=N.look[1],zt=N.look[2],rt=Math.hypot(N.pos[0]-Gt,N.pos[1]-I,N.pos[2]-zt),ft=Math.hypot(J-St,ht-Ut,wt-Mt),lt=rt+(ft-rt)*Q,Ot=N.pos[0]+(J-N.pos[0])*Q,ct=N.pos[1]+(ht-N.pos[1])*Q,C=N.pos[2]+(wt-N.pos[2])*Q,w=Gt+(St-Gt)*Q,G=I+(Ut-I)*Q,q=zt+(Mt-zt)*Q,tt=Math.max(.001,Math.hypot(Ot-w,ct-G,C-q)),$=lt/tt;this.camDesiredPos.set(w+(Ot-w)*$,G+(ct-G)*$,q+(C-q)*$),this.camDesiredLook.set(w,G,q)}else this.camDesiredPos.set(N.pos[0]+(J-N.pos[0])*Q,N.pos[1]+(ht-N.pos[1])*Q,N.pos[2]+(wt-N.pos[2])*Q),this.camDesiredLook.set(N.look[0]+(St-N.look[0])*Q,N.look[1]+(Ut-N.look[1])*Q,N.look[2]+(Mt-N.look[2])*Q);this.wasIntroCam||(this.wasIntroCam=!0,this.wasReplay=!1,this.wasVictoryCam=!1),bt=!0}else if(i==="replay"){if(this.wasIntroCam=!1,!this.wasReplay){this.wasReplay=!0,this.wasVictoryCam=!1,this.replayOrbitDir=-this.replayOrbitDir;const rt=Math.atan2(k,P);this.replayBaseYaw=rt+this.replayOrbitDir*2.35,bt=!0}const N=Math.max(0,Math.min(1,r)),Q=o===0?e:o===1?t:e,J=Q===t?h:d,ht=Q===t?u:l,wt=.25+.35*N,St=v+(J-v)*wt,Ut=g+(ht-g)*wt,Mt=.92+f*.32+(Q.state==="ringout"?-.22*N:M<0?M*.45:0),Gt=this.replayBaseYaw+this.replayOrbitDir*.92*N,I=Math.min(14,Math.max(2.85,Math.max(2.6+S*.68,(S*.5+.8)/Math.max(.12,D)))),zt=Math.max(.55,.86+N*.52+f*.34);this.camDesiredLook.set(St,Mt,Ut),this.camDesiredPos.set(St+Math.sin(Gt)*I,zt,Ut+Math.cos(Gt)*I)}else{this.wasIntroCam=!1,this.wasReplay&&(this.wasReplay=!1,bt=!0);const N=i==="match_end"?t.wins>=e.wins?t:e:i==="round_end"&&(t.state==="victory"||e.state==="victory")?t.state==="victory"?t:e:null;if(N){this.wasVictoryCam?this.victoryCamTime+=a:(this.wasVictoryCam=!0,this.victoryCamTime=0,bt=!0);const Q=Math.min(1,this.victoryCamTime/3.4),J=Q*Q*(3-2*Q),ht=N.facingYaw-.34+J*.68,wt=(1.38+J*.24)*Math.max(1,1.18/Math.max(.65,this.camera.aspect)),St=1.32+J*.1;this.camDesiredLook.set(N.x,1.34,N.z),this.camDesiredPos.set(N.x+Math.sin(ht)*wt,St,N.z+Math.cos(ht)*wt)}else{this.wasVictoryCam&&(this.wasVictoryCam=!1,bt=!0);const Q=.14*this.camAxisSide;this.camDesiredLook.set(v,y,g),this.camDesiredPos.set(v+k*et+x/Math.max(.5,S)*Q,nt,g+P*et)}}if(bt)this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook);else{const N=this.camCurrentPos.distanceTo(this.camCurrentLook),Q=this.camDesiredPos.distanceTo(this.camDesiredLook),J=i==="replay"?6:Q>N+.15?11.5:7.5,ht=1-Math.exp(-J*a);this.camCurrentPos.lerp(this.camDesiredPos,ht),this.camCurrentLook.lerp(this.camDesiredLook,ht)}const It=n>0?(Math.random()-.5)*n*2.2:0,W=n>0?(Math.random()-.5)*n*1.8:0;this.camera.position.set(this.camCurrentPos.x+It,this.camCurrentPos.y+W,this.camCurrentPos.z),this.camera.lookAt(this.camCurrentLook)}syncHeadProp(t,e,i){var a;if(!t.headProp)return;if(e.hatKnockImpulse){const[r,o,c]=e.hatKnockImpulse;e.hatKnockImpulse=null,Fv(t,this.arenaGroup,r,o,c)}else!e.hatKnockedOff&&t.headProp.detached&&Bv(t);const n=((a=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:a.value)||4.05;Ov(t,i,n)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.clearArena(),this.clearSingleMesh(),this.renderer.dispose()}}const d1={akira:{p1:{vid:408,bank:2,id:166,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:411,bank:2,id:169,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:410,bank:2,id:168,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:448,bank:2,id:206,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:6,bank:1,id:5,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:1.2,limb:9,kbIdx:0,kdE:!1,reactIdx:3},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:246,bank:2,id:4,dur30:30,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:80,endsGrounded:!1,romReachM:1.5,limb:16,kbIdx:0,kdE:!0,reactIdx:16},bk:{vid:696,bank:2,id:454,dur30:43,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:20},dfP:{vid:243,bank:2,id:1,dur30:21,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:65,endsGrounded:!1,romReachM:1.5,limb:26,kbIdx:2,kdE:!0,reactIdx:0},dfK:{vid:53,bank:1,id:52,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:18,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dashP:{vid:241,bank:1,id:240,dur30:18,hitA30:5,hitB30:6,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:3,kbIdx:3,kdE:!0,reactIdx:7},dashK:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},sigPK:{vid:410,bank:2,id:168,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:87,bank:1,id:86,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:814,bank:2,id:572,dur30:32,hitA30:10,hitB30:32,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:438,bank:2,id:196,dur30:36,hitA30:22,hitB30:23,hitLevel:"down",romDamage:20,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:745,bank:2,id:503,dur30:25,hitA30:9,hitB30:10,hitLevel:"low",romDamage:15,endsGrounded:!1,romReachM:1,limb:6,kbIdx:0,kdE:!0,reactIdx:18}},pai:{p1:{vid:571,bank:2,id:329,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:574,bank:2,id:332,dur30:18,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:578,bank:2,id:336,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},k:{vid:617,bank:2,id:375,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:691,bank:2,id:449,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:620,bank:2,id:378,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:573,bank:2,id:331,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:374,bank:2,id:132,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:597,bank:2,id:355,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:616,bank:2,id:374,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:573,bank:2,id:331,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},bk:{vid:199,bank:1,id:198,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:766,bank:2,id:524,dur30:34,hitA30:11,hitB30:13,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},lowKG:{vid:766,bank:2,id:524,dur30:34,hitA30:11,hitB30:13,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashP:{vid:843,bank:2,id:601,dur30:24,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1.5,limb:4,kbIdx:1,kdE:!1,reactIdx:7},dashK:{vid:765,bank:2,id:523,dur30:35,hitA30:12,hitB30:14,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:9,bank:1,id:8,dur30:33,hitA30:9,hitB30:11,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigKG:{vid:194,bank:1,id:193,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:767,bank:2,id:525,dur30:37,hitA30:9,hitB30:12,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:10},pppkLow:{vid:373,bank:2,id:131,dur30:38,hitA30:8,hitB30:11,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:618,bank:2,id:376,dur30:27,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},throw:{vid:248,bank:2,id:6,dur30:60,hitA30:10,hitB30:60,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:488,bank:2,id:246,dur30:41,hitA30:19,hitB30:21,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:7,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:837,bank:2,id:595,dur30:25,hitA30:9,hitB30:12,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1,limb:5,kbIdx:0,kdE:!0,reactIdx:18}},lau:{p1:{vid:303,bank:2,id:61,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:322,bank:2,id:80,dur30:19,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:323,bank:2,id:81,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:691,bank:2,id:449,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:447,bank:2,id:205,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:633,bank:2,id:391,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:471,bank:2,id:229,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:824,bank:2,id:582,dur30:36,hitA30:13,hitB30:15,hitLevel:"high",romDamage:45,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},dfP:{vid:472,bank:2,id:230,dur30:25,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:15,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:422,bank:2,id:180,dur30:36,hitA30:13,hitB30:15,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},lowKG:{vid:422,bank:2,id:180,dur30:36,hitA30:13,hitB30:15,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashP:{vid:843,bank:2,id:601,dur30:24,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1.5,limb:4,kbIdx:1,kdE:!1,reactIdx:7},dashK:{vid:829,bank:2,id:587,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:18,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},sigPK:{vid:9,bank:1,id:8,dur30:33,hitA30:9,hitB30:11,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigKG:{vid:194,bank:1,id:193,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},pppk:{vid:340,bank:2,id:98,dur30:38,hitA30:10,hitB30:13,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:10},pppkLow:{vid:373,bank:2,id:131,dur30:38,hitA30:8,hitB30:11,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:87,bank:1,id:86,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},throw:{vid:489,bank:2,id:247,dur30:58,hitA30:10,hitB30:58,hitLevel:"throw",romDamage:40,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:381,bank:2,id:139,dur30:35,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:11,kbIdx:0,kdE:!0,reactIdx:18}},wolf:{p1:{vid:582,bank:2,id:340,dur30:13,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:585,bank:2,id:343,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:406,bank:2,id:164,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:627,bank:2,id:385,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:762,bank:2,id:520,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:36,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:583,bank:2,id:341,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:599,bank:2,id:357,dur30:15,hitA30:6,hitB30:7,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:626,bank:2,id:384,dur30:26,hitA30:9,hitB30:10,hitLevel:"low",romDamage:12,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:688,bank:2,id:446,dur30:35,hitA30:10,hitB30:14,hitLevel:"mid",romDamage:70,endsGrounded:!1,romReachM:.7,limb:1,kbIdx:0,kdE:!0,reactIdx:15},bk:{vid:761,bank:2,id:519,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dfP:{vid:406,bank:2,id:164,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:759,bank:2,id:517,dur30:18,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},dashK:{vid:386,bank:2,id:144,dur30:30,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:50,endsGrounded:!0,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:584,bank:2,id:342,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:628,bank:2,id:386,dur30:29,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:28,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:630,bank:2,id:388,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:449,bank:2,id:207,dur30:70,hitA30:10,hitB30:70,hitLevel:"throw",romDamage:70,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:469,bank:2,id:227,dur30:37,hitA30:18,hitB30:19,hitLevel:"down",romDamage:30,endsGrounded:!0,romReachM:1.1,limb:24,kbIdx:0,kdE:!0,reactIdx:18}},jeffry:{p1:{vid:589,bank:2,id:347,dur30:13,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:592,bank:2,id:350,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:660,bank:2,id:418,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:622,bank:2,id:380,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:762,bank:2,id:520,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:36,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:590,bank:2,id:348,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:600,bank:2,id:358,dur30:15,hitA30:6,hitB30:7,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:621,bank:2,id:379,dur30:26,hitA30:9,hitB30:10,hitLevel:"low",romDamage:12,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:403,bank:2,id:161,dur30:25,hitA30:7,hitB30:9,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:761,bank:2,id:519,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dfP:{vid:402,bank:2,id:160,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:759,bank:2,id:517,dur30:18,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},dashP:{vid:675,bank:2,id:433,dur30:23,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:3,kbIdx:1,kdE:!1,reactIdx:6},dashK:{vid:386,bank:2,id:144,dur30:30,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:50,endsGrounded:!0,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:591,bank:2,id:349,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:783,bank:2,id:541,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:6},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:625,bank:2,id:383,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:290,bank:2,id:48,dur30:89,hitA30:10,hitB30:89,hitLevel:"throw",romDamage:60,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:746,bank:2,id:504,dur30:56,hitA30:15,hitB30:16,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:20,kbIdx:0,kdE:!0,reactIdx:18}},kage:{p1:{vid:560,bank:2,id:318,dur30:11,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:563,bank:2,id:321,dur30:14,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:567,bank:2,id:325,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:607,bank:2,id:365,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:510,bank:2,id:268,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:6,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:723,bank:2,id:481,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:610,bank:2,id:368,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:445,bank:2,id:203,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:598,bank:2,id:356,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:606,bank:2,id:364,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:562,bank:2,id:320,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},bk:{vid:822,bank:2,id:580,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:35,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},lowKG:{vid:822,bank:2,id:580,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:35,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashK:{vid:512,bank:2,id:270,dur30:60,hitA30:11,hitB30:20,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:748,bank:2,id:506,dur30:58,hitA30:11,hitB30:18,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:500,bank:2,id:258,dur30:40,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:770,bank:2,id:528,dur30:30,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:0},pppk:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},kk:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},throw:{vid:37,bank:1,id:36,dur30:40,hitA30:10,hitB30:40,hitLevel:"throw",romDamage:60,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:750,bank:2,id:508,dur30:45,hitA30:25,hitB30:26,hitLevel:"down",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:21,kbIdx:0,kdE:!0,reactIdx:18}},sarah:{p1:{vid:549,bank:2,id:307,dur30:11,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:503,bank:2,id:261,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:504,bank:2,id:262,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:96,bank:1,id:95,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:612,bank:2,id:370,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:520,bank:2,id:278,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:3,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:457,bank:2,id:215,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:57,bank:1,id:56,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:12,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:596,bank:2,id:354,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:611,bank:2,id:369,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:468,bank:2,id:226,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:22,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:3},bk:{vid:281,bank:2,id:39,dur30:28,hitA30:6,hitB30:7,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:1.2,limb:9,kbIdx:0,kdE:!1,reactIdx:3},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:867,bank:2,id:625,dur30:25,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:7},lowKG:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},dashP:{vid:551,bank:2,id:309,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},dashK:{vid:705,bank:2,id:463,dur30:34,hitA30:7,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:.9,limb:8,kbIdx:0,kdE:!1,reactIdx:3},sigPK:{vid:615,bank:2,id:373,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},sigKG:{vid:771,bank:2,id:529,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:508,bank:2,id:266,dur30:40,hitA30:8,hitB30:10,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},pppkLow:{vid:872,bank:2,id:630,dur30:38,hitA30:15,hitB30:16,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:874,bank:2,id:632,dur30:21,hitA30:11,hitB30:12,hitLevel:"high",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},throw:{vid:238,bank:1,id:237,dur30:57,hitA30:7,hitB30:57,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:470,bank:2,id:228,dur30:43,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:28,kbIdx:0,kdE:!0,reactIdx:18}},jacky:{p1:{vid:389,bank:2,id:147,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:392,bank:2,id:150,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:396,bank:2,id:154,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:516,bank:2,id:274,dur30:28,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:658,bank:2,id:416,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:520,bank:2,id:278,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:3,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:455,bank:2,id:213,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},ppbp:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppbpK:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:468,bank:2,id:226,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:22,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:3},bk:{vid:870,bank:2,id:628,dur30:25,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:7},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},lowKG:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},dashP:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},dashK:{vid:419,bank:2,id:177,dur30:36,hitA30:13,hitB30:15,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:653,bank:2,id:411,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},sigKG:{vid:312,bank:2,id:70,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:467,bank:2,id:225,dur30:32,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:9,kbIdx:0,kdE:!1,reactIdx:14},throw:{vid:275,bank:2,id:33,dur30:78,hitA30:10,hitB30:78,hitLevel:"throw",romDamage:60,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:470,bank:2,id:228,dur30:43,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:28,kbIdx:0,kdE:!0,reactIdx:18}},dural:{p1:{vid:1,bank:1,id:0,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:60,bank:1,id:59,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:61,bank:1,id:60,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:57,bank:1,id:56,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:12,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:471,bank:2,id:229,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:696,bank:2,id:454,dur30:43,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:20},dfP:{vid:243,bank:2,id:1,dur30:21,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:65,endsGrounded:!1,romReachM:1.5,limb:26,kbIdx:2,kdE:!0,reactIdx:0},dfK:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},dashK:{vid:765,bank:2,id:523,dur30:35,hitA30:12,hitB30:14,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:246,bank:2,id:4,dur30:30,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:80,endsGrounded:!1,romReachM:1.5,limb:16,kbIdx:0,kdE:!0,reactIdx:16},sigKG:{vid:312,bank:2,id:70,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},pppkLow:{vid:10,bank:1,id:9,dur30:35,hitA30:11,hitB30:13,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:449,bank:2,id:207,dur30:70,hitA30:10,hitB30:70,hitLevel:"throw",romDamage:70,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:439,bank:2,id:197,dur30:65,hitA30:25,hitB30:26,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:7,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:837,bank:2,id:595,dur30:25,hitA30:9,hitB30:12,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1,limb:5,kbIdx:0,kdE:!0,reactIdx:18}}};function ho(s,t){var n;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e;return(n=d1[i])==null?void 0:n[t]}const gh={akira:{guardMult:1.15,aggroMult:.95,comboMult:.95,throwWeight:.34,guardBreakThrowWeight:.56,lowWeight:.08,jabWeight:.24,sigStrikeWeight:.44,specialWeight:.16,highKickWeight:.08,pounceMult:1,idleTimeoutScale:1,preferRange:1.55,commandThrowOnly:!0,v60Note:"slot 1 (mid=1, close=2, poke=7, FD0EE0 active, command throw only)"},pai:{guardMult:1.08,aggroMult:1.08,comboMult:1.12,throwWeight:.3,guardBreakThrowWeight:.5,lowWeight:.16,jabWeight:.34,sigStrikeWeight:.22,specialWeight:.16,highKickWeight:.12,pounceMult:.95,idleTimeoutScale:.9,preferRange:1.48,commandThrowOnly:!1,v60Note:"slot 5 (mid=6, close=5, poke=7 — highest variety)"},lau:{guardMult:1.12,aggroMult:1.1,comboMult:1.16,throwWeight:.26,guardBreakThrowWeight:.44,lowWeight:.14,jabWeight:.38,sigStrikeWeight:.24,specialWeight:.14,highKickWeight:.1,pounceMult:.95,idleTimeoutScale:.88,preferRange:1.45,commandThrowOnly:!1,v60Note:"slot 4 (FD105C=0xfe6720 special Lau defense, combo rush)"},wolf:{guardMult:.96,aggroMult:1.02,comboMult:.85,throwWeight:.58,guardBreakThrowWeight:.78,lowWeight:.1,jabWeight:.16,sigStrikeWeight:.38,specialWeight:.24,highKickWeight:.12,pounceMult:1.25,idleTimeoutScale:.95,preferRange:1.2,commandThrowOnly:!1,v60Note:"slot 6 (FD0FA0=0xfe7bb1 unique Wolf grappler handler)"},jeffry:{guardMult:.92,aggroMult:.98,comboMult:.82,throwWeight:.52,guardBreakThrowWeight:.74,lowWeight:.12,jabWeight:.18,sigStrikeWeight:.4,specialWeight:.2,highKickWeight:.1,pounceMult:1.22,idleTimeoutScale:1.02,preferRange:1.32,commandThrowOnly:!1,v60Note:"slot 7 (mid=3, close=2, poke=4 — power grappler)"},kage:{guardMult:1.06,aggroMult:1.12,comboMult:1.02,throwWeight:.36,guardBreakThrowWeight:.56,lowWeight:.18,jabWeight:.24,sigStrikeWeight:.26,specialWeight:.18,highKickWeight:.14,pounceMult:1.18,idleTimeoutScale:.85,preferRange:1.62,commandThrowOnly:!1,v60Note:"slot 2 (FD105C=0xfe67d1, FD0FA0=0xfe7be3 — agile ninja poke/low)"},sarah:{guardMult:1.02,aggroMult:1.1,comboMult:1.1,throwWeight:.28,guardBreakThrowWeight:.48,lowWeight:.15,jabWeight:.28,sigStrikeWeight:.24,specialWeight:.17,highKickWeight:.16,pounceMult:1,idleTimeoutScale:.88,preferRange:1.56,commandThrowOnly:!1,v60Note:"slot 8 (mid=5, close=3, poke=6 — kick-heavy pressure)"},jacky:{guardMult:1.02,aggroMult:1.06,comboMult:1.08,throwWeight:.3,guardBreakThrowWeight:.5,lowWeight:.12,jabWeight:.3,sigStrikeWeight:.3,specialWeight:.16,highKickWeight:.12,pounceMult:1,idleTimeoutScale:.92,preferRange:1.52,commandThrowOnly:!1,v60Note:"slot 0 (mid=3, close=2, poke=6 — rushdown striker)"},dural:{guardMult:1.28,aggroMult:1.25,comboMult:1.2,throwWeight:.48,guardBreakThrowWeight:.72,lowWeight:.14,jabWeight:.24,sigStrikeWeight:.28,specialWeight:.22,highKickWeight:.12,pounceMult:1.3,idleTimeoutScale:.7,preferRange:1.48,commandThrowOnly:!1,v60Note:"slot 11 (FD105C=0xfe6850, FD0FA0=0xfe7bd4 — boss AI)"}};function u1(s){const t=s.replace(/_2p$/,"").toLowerCase();return gh[t]??gh.jacky}function ln(){return{forward:!1,back:!1,up:!1,down:!1,p:!1,k:!1,g:!1,pPressed:!1,kPressed:!1,gPressed:!1,throwPressed:!1,pkPressed:!1,kgPressed:!1,dashFwdPressed:!1,backstepPressed:!1}}const re=1/60,Oa=-14.8,p1=-9.80001,f1=7.5,Ue=1,vh={akira:[1.18*Ue,.5*Ue],pai:[1.37*Ue,.55*Ue],lau:[1.18*Ue,.5*Ue],wolf:[.85*Ue,.45*Ue],jeffry:[.89*Ue,.45*Ue],kage:[1.3*Ue,.52*Ue],sarah:[1.37*Ue,.84*Ue],jacky:[1.26*Ue,.84*Ue],dural:[.78*Ue,.45*Ue]},bh=5.4,xh=5.6,_h=3.6;function yh(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return vh[e]??vh.akira}const m1={pai:50,sarah:55,lau:65,kage:65,jacky:70,akira:75,wolf:95,dural:100,jeffry:110},g1=9.80001/60*re;function rr(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return m1[e]??75}function Ua(s){const t=Math.hypot(s.vx,s.vz);if(t<=1e-6){s.vx=0,s.vz=0;return}const e=rr(s.fighterId)*g1;if(t<=e)s.vx=0,s.vz=0;else{const i=1-e/t;s.vx*=i,s.vz*=i}}const Mh={akira:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},pai:{shortDmg:14,shortBackDmg:14,hasShortBack:!1,highDmg:30,highFwdDmg:30,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},lau:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},wolf:{shortDmg:22,shortBackDmg:22,hasShortBack:!1,highDmg:36,highFwdDmg:50,highBackDmg:48,highFwdEndsGrounded:!0,hasHighFwd:!0,hasUpKCmd36:!1},jeffry:{shortDmg:22,shortBackDmg:22,hasShortBack:!1,highDmg:36,highFwdDmg:50,highBackDmg:48,highFwdEndsGrounded:!0,hasHighFwd:!0,hasUpKCmd36:!0},kage:{shortDmg:14,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},sarah:{shortDmg:14,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!0},jacky:{shortDmg:18,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!0},dural:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:30,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!1,hasUpKCmd36:!0}};function Na(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return Mh[e]??Mh.akira}const wh=1.05,v1=1.1,ps=[["torso",.24,-.01,-.13,.124,"core"],["torso",.24,-.01,.13,.124,"core"],["pelvis",.03,0,-.15,.128,"core"],["shoulderR",0,.01,-.01,.08,"arm"],["shoulderR",.19,.01,-.01,.06,"arm"],["elbowR",.02,-.01,.01,.08,"arm"],["elbowR",.16,-.01,.01,.06,"arm"],["wristR",.09,-.01,0,.07,"arm"],["shoulderL",0,.01,.01,.08,"arm"],["shoulderL",.19,.01,.01,.06,"arm"],["elbowL",.02,-.01,-.01,.08,"arm"],["elbowL",.16,-.01,-.01,.06,"arm"],["wristL",.09,-.01,0,.07,"arm"],["head",.03,.01,0,.13,"core"],["hipR",.04,-.01,0,.124,"leg"],["hipR",.23,-.03,-.01,.117,"leg"],["hipR",.41,-.03,-.01,.105,"leg"],["kneeR",.06,-.01,-.01,.115,"leg"],["kneeR",.24,-.01,0,.095,"leg"],["kneeR",.38,-.01,0,.085,"leg"],["ankleR",0,-.06,.03,.08,"leg"],["ankleR",0,-.08,.19,.069,"leg"],["hipL",.04,-.01,0,.124,"leg"],["hipL",.23,-.03,.01,.117,"leg"],["hipL",.41,-.03,.01,.105,"leg"],["kneeL",.06,-.01,.01,.115,"leg"],["kneeL",.24,-.01,0,.095,"leg"],["kneeL",.38,-.01,0,.085,"leg"],["ankleL",0,-.06,.03,.08,"leg"],["ankleL",0,-.08,.19,.069,"leg"]],Ln={0:[],1:[3,4],2:[8,9],3:[5,6],4:[10,11],5:[7,5,6],6:[12,10,11],7:[17,18,19],8:[25,26,27],9:[17,18,19,20,21],10:[25,26,27,28,29],11:[20,21],12:[28,29],13:[7,12],14:[14,15,16,17,18,19,20,21],15:[22,23,24,25,26,27,28,29],16:[0,1],17:[2],18:[13],19:[0,1,2],20:[0,1,13],21:[20,21,28,29],22:[3,4,5,6],23:[8,9,10,11],24:[0,1,3,4,5,6],25:[0,1,8,9,10,11],26:[3,4,5,6,7],27:[8,9,10,11,12],28:[20,21,28,29,17,18,19,25,26,27]},kh=[[8192,1],[12288,1.5],[8192,.6],[9216,.8]],b1={1:170,3:166,5:176,6:173,7:170,8:172,9:188,10:168,13:174,14:175,15:173,16:173,17:173,20:173,21:173,22:173},je=new F,fs=new Float32Array(90),Ti=new Float32Array(90),Sh=new Uint8Array(30),Eh=new Uint8Array(30),x1={normal:60,rollFwd:80,rollBack:60,rollLeft:70,rollRight:70,midKick:72,lowKick:72},Ga=-.5,Qs=160,Th=1800,za=2,Ui=new F,Ks=new F,Ws=new F,Ys=new F,ms=new F,ei=new F;function Ha(s,t,e){return{slot:s,fighterId:e,name:t,x:s===0?-1.22:1.22,y:0,z:0,vx:0,vy:0,vz:0,facingYaw:s===0?Math.PI*.5:-Math.PI*.5,hp:Qs,maxHp:Qs,trailHp:Qs,wins:0,state:"idle",stateFrame:0,moveId:null,moveFrame:0,moveHasHit:!1,moveWhooshPlayed:!1,moveHitCount:0,guardBlockClipId:0,guardBlockFrames:0,guardBlockTotal:0,bufferedChain:null,stunFrames:0,hitstunLow:!1,juggleCount:0,comboCount:0,comboTimer:0,invulnFrames:0,downHitTaken:!1,pounceStepX:0,pounceStepZ:0,pounceHitFrame60:0,pounceIsHigh:!1,pounceGravity:0,pounceLandedAtFrame:0,jumpDur60:0,downHitReactFrames:0,postThrowDown:!1,airLandBounce:!1,hatKnockedOff:!1,hatKnockImpulse:null,getupKind:"normal",getupHasHit:!1,queuedGetup:null,getupMashCount:0,victoryVariant:0,lastMoveLabel:""}}const si=class si{constructor(t="AKIRA",e="DURAL"){E(this,"p1");E(this,"p2");E(this,"phase","intro");E(this,"phaseFrame",0);E(this,"roundNumber",1);E(this,"timerFrames",Th);E(this,"roundTimeLimitFrames",Th);E(this,"ringHalfOverride",null);E(this,"ringOutDisabledByUser",!1);E(this,"hitstopFrames",0);E(this,"slowMoCounter",0);E(this,"ringHalfExtent",5.72);E(this,"ringOutEnabled",!0);E(this,"difficulty","normal");E(this,"autoTestLongDown",!1);E(this,"bannerTitle","ROUND 1");E(this,"bannerSub","READY");E(this,"calloutP1","");E(this,"calloutP2","");E(this,"calloutTimerP1",0);E(this,"calloutTimerP2",0);E(this,"winnerSlot",-1);E(this,"activeThrow",null);E(this,"motionCatalog",null);E(this,"cameraShake",0);E(this,"recentBackFrames",[0,0]);E(this,"recentDownFrames",[0,0]);E(this,"frameSfxStartIdx",0);E(this,"pendingLandingBackKick",[!1,!1]);E(this,"tickContactKind","none");E(this,"sfxQueue",[]);E(this,"sparkQueue",[]);E(this,"aiDecisionCooldown",0);E(this,"aiAction","idle");E(this,"aiActionTimer",0);E(this,"aiInput",ln());E(this,"dummyInput",ln());E(this,"roundWinnerSlot",-1);E(this,"roundVictoryTriggered",!1);E(this,"roundEndCause","ko");E(this,"replayEnabled",!0);E(this,"replayRing",[]);E(this,"replayClip",[]);E(this,"replaySubTick",0);E(this,"replayDone",!1);E(this,"replayP1");E(this,"replayP2");this.p1=Ha(0,t,"akira"),this.p2=Ha(1,e,"dural"),this.replayP1=Ha(0,t,"akira"),this.replayP2=Ha(1,e,"dural"),this.resetMatch(t,e,"akira","dural")}setRingBounds(t){this.ringOutDisabledByUser?(this.ringOutEnabled=!1,this.ringHalfExtent=8):this.ringHalfOverride!==null?(this.ringOutEnabled=t,this.ringHalfExtent=this.ringHalfOverride):(this.ringOutEnabled=t,this.ringHalfExtent=t?5.72:6.5)}setRoundTimeLimit(t){this.roundTimeLimitFrames=t<=0?0:Math.round(t*60),(this.phase==="fighting"||this.phase==="intro")&&(this.timerFrames=this.roundTimeLimitFrames)}setRingSizeMode(t,e=!0){if(t==="inf")this.ringOutDisabledByUser=!0,this.ringHalfOverride=8,this.ringOutEnabled=!1,this.ringHalfExtent=8;else{this.ringOutDisabledByUser=!1;const i=t==="8"?3.72:t==="12"?5.72:7.72;this.ringHalfOverride=i,this.ringOutEnabled=e,this.ringHalfExtent=i}}setDifficulty(t){this.difficulty=t}setMotionCatalog(t){this.motionCatalog=t}abortActiveThrow(){this.activeThrow=null,this.p1.activeThrowSlot=void 0,this.p2.activeThrowSlot=void 0,this.recentBackFrames=[0,0],this.recentDownFrames=[0,0]}resetMatch(t,e,i,n){t&&(this.p1.name=t),e&&(this.p2.name=e),i&&(this.p1.fighterId=i),n&&(this.p2.fighterId=n),this.p1.wins=0,this.p2.wins=0,this.roundNumber=1,this.winnerSlot=-1,this.startRound()}startRound(){const t=(e,i)=>{e.x=i===0?-1.23:1.23,e.y=0,e.z=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=i===0?Math.PI*.5:-Math.PI*.5,e.hp=Qs,e.trailHp=Qs,e.state="idle",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.moveHasHit=!1,e.moveHitCount=0,e.guardBlockClipId=0,e.guardBlockFrames=0,e.guardBlockTotal=0,e.bufferedChain=null,e.stunFrames=0,e.hitstunLow=!1,e.juggleCount=0,e.comboCount=0,e.comboTimer=0,e.invulnFrames=0,e.downHitTaken=!1,e.downHitReactFrames=0,e.postThrowDown=!1,e.airLandBounce=!1,e.hatKnockedOff=!1,e.hatKnockImpulse=null,e.getupKind="normal",e.getupHasHit=!1,e.queuedGetup=null,e.getupMashCount=0,e.directRomMotion=void 0,e.lastMoveLabel=""};t(this.p1,0),t(this.p2,1),this.phase="intro",this.phaseFrame=0,this.roundWinnerSlot=-1,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayRing.length=0,this.replayClip.length=0,this.replaySubTick=0,this.replayDone=!1,this.timerFrames=this.roundTimeLimitFrames,this.hitstopFrames=0,this.slowMoCounter=0,this.activeThrow=null,this.p1.throwAttackerId=void 0,this.p2.throwAttackerId=void 0,this.bannerTitle=`ROUND ${this.roundNumber}`,this.bannerSub="READY",this.calloutP1="",this.calloutP2="",this.calloutTimerP1=0,this.calloutTimerP2=0,this.cameraShake=0,this.sfxQueue.push({kind:"roundStart",roundNumber:this.roundNumber})}consumeSfx(){if(this.sfxQueue.length===0)return[];const t=this.sfxQueue.slice();return this.sfxQueue.length=0,t}consumeSparks(){if(this.sparkQueue.length===0)return[];const t=this.sparkQueue.slice();return this.sparkQueue.length=0,t}step(t,e,i,n){this.frameSfxStartIdx=this.sfxQueue.length,this.cameraShake*=.84,this.cameraShake<.002&&(this.cameraShake=0);for(const c of[this.p1,this.p2])c.trailHp>c.hp?c.trailHp=Math.max(c.hp,c.trailHp-1.15):c.trailHp=c.hp,c.comboTimer>0&&(c.comboTimer--,c.comboTimer===0&&(c.comboCount=0)),c.invulnFrames>0&&c.invulnFrames--;if(this.calloutTimerP1>0&&--this.calloutTimerP1===0&&(this.calloutP1=""),this.calloutTimerP2>0&&--this.calloutTimerP2===0&&(this.calloutP2=""),this.phase==="fighting"&&this.hitstopFrames>0){const c=(h,u)=>{if(!(!u||h.state!=="attack"||!h.moveId)){if(u.pPressed){const d=us(h.fighterId,h.moveId,"p",{down:u.down,back:u.back,up:u.up});d&&(h.bufferedChain=d)}else if(u.kPressed){const d=us(h.fighterId,h.moveId,"k",{down:u.down,back:u.back,up:u.up});d&&(h.bufferedChain=d)}}};c(this.p1,t),this.difficulty==="human"&&c(this.p2,e),this.hitstopFrames--;return}if(this.phaseFrame++,this.phase==="intro"){this.phaseFrame===56?(this.bannerTitle="GO!",this.bannerSub="",this.sfxQueue.push({kind:"roundGo"})):this.phaseFrame>=76&&(this.phase="fighting",this.phaseFrame=0,this.bannerTitle="",this.bannerSub=""),this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1);return}if(this.phase==="replay"){const c=this.phaseFrame>=18&&(t.pPressed||t.kPressed||t.gPressed||t.throwPressed||e!==null&&(e.pPressed||e.kPressed||e.gPressed||e.throwPressed)),h=Math.max(0,this.replayClip.length-1)+16;if(c||this.replaySubTick>=h){this.replayDone=!0,this.phase="round_end",this.phaseFrame=86,this.bannerTitle="",this.bannerSub="";return}if(this.replaySubTick<this.replayClip.length){const u=this.replayClip[this.replaySubTick].sfx;if(u&&u.length>0)for(let d=0;d<u.length;d++)this.sfxQueue.push(u[d])}this.replaySubTick++;return}if(this.phase==="round_end"){if(this.activeThrow)this.stepActiveThrow();else if(this.roundEndCause==="ko"&&!this.roundVictoryTriggered&&!this.replayDone&&this.roundWinnerSlot!==-1){const d=this.roundWinnerSlot===0?this.p1:this.p2,l=this.roundWinnerSlot===0?this.p2:this.p1,p=this.roundWinnerSlot===0?i:n,m=this.roundWinnerSlot===0?n:i,v=this.roundWinnerSlot===0?t:this.difficulty==="human"&&e?e:ln();this.updateFacing(d,l),this.stepFighter(d,l,v),this.stepFighterPhysicsOnly(l),this.resolveBodyCollision(),this.checkAttackHit(d,l,p,m)}else this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2);!this.replayDone&&this.roundEndCause!=="timeover"&&this.phaseFrame<=80&&this.recordReplayFrame();const h=this.roundEndCause==="ko"&&this.roundWinnerSlot!==-1&&((this.roundWinnerSlot===0?this.p1:this.p2).state==="attack"||(this.roundWinnerSlot===0?this.p1:this.p2).state==="jump")?128:90;if(!this.replayDone&&this.replayEnabled&&!this.autoTestLongDown&&this.roundEndCause!=="timeover"&&this.phaseFrame>=h){const d=Math.min(130,this.replayRing.length);if(d>=16){this.replayClip=this.replayRing.slice(this.replayRing.length-d),this.replaySubTick=0,this.phase="replay",this.phaseFrame=0,this.bannerTitle="",this.bannerSub="";return}this.replayDone=!0}const u=this.replayDone||!this.replayEnabled||this.autoTestLongDown||this.roundEndCause==="timeover";if(u&&!this.roundVictoryTriggered&&this.roundWinnerSlot!==-1){const d=this.roundWinnerSlot===0?this.p1:this.p2,l=d.state!=="attack"&&d.state!=="throw_exec"&&d.y<=.01;(this.phaseFrame>=44&&l||this.phaseFrame>=84)&&(this.roundVictoryTriggered=!0,d.state="victory",d.stateFrame=0,d.moveId=null,d.victoryVariant=(d.victoryVariant+1)%3,d.vx=0,d.vz=0,this.sfxQueue.push({kind:"victory",fighterId:d.fighterId,victoryVariant:d.victoryVariant}))}if(u&&this.phaseFrame>=188)if(this.p1.wins>=za||this.p2.wins>=za){this.phase="match_end",this.phaseFrame=0;const d=this.p1.wins>=za?this.p1:this.p2;this.winnerSlot=d.slot,this.bannerTitle=`${d.name} WINS`,this.bannerSub="",d.state!=="victory"&&(d.state="victory",d.stateFrame=0,this.sfxQueue.push({kind:"victory",fighterId:d.fighterId,victoryVariant:d.victoryVariant}))}else this.roundNumber++,this.startRound();return}if(this.phase==="match_end"){this.p1.stateFrame++,this.p2.stateFrame++,this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2);return}if(this.roundTimeLimitFrames>0&&this.timerFrames>0&&(this.timerFrames--,this.timerFrames===0)){this.resolveTimeOver();return}if(this.activeThrow){this.stepActiveThrow(),this.recordReplayFrame();return}const a=this.difficulty==="dummy"||this.difficulty.startsWith("debug_");let r;if(a)if(this.p2.hp<50&&(this.p2.hp=100),this.difficulty==="debug_down")this.p2.state!=="knockdown"&&this.p2.state!=="ko"?(this.p2.state="knockdown",this.p2.stateFrame=25,this.p2.y=0,this.p2.vy=0,this.p2.vx=0,this.p2.vz=0,this.p2.postThrowDown=!0,this.p2.downHitTaken=!1,this.p2.downHitReactFrames=0):this.p2.downHitReactFrames===0&&this.p2.stateFrame>=68&&(this.p2.stateFrame=25,this.p2.downHitTaken=!1),r=this.dummyInput;else if(this.difficulty==="debug_guard_high")r={...this.dummyInput,g:!0};else if(this.difficulty==="debug_crouch")r={...this.dummyInput,down:!0};else if(this.difficulty==="debug_guard_low")r={...this.dummyInput,down:!0,g:!0};else if(this.difficulty==="debug_punch"){const c=this.timerFrames%45===1;r={...this.dummyInput,p:c,pPressed:c}}else if(this.difficulty==="debug_kick"){const c=this.timerFrames%55===1;r={...this.dummyInput,k:c,kPressed:c}}else r=this.dummyInput;else this.difficulty==="human"&&e?r=e:r=this.computeCpuInput(this.p2,this.p1);if(this.stepFighter(this.p1,this.p2,t),this.activeThrow){this.recordReplayFrame();return}if(this.stepFighter(this.p2,this.p1,r),this.activeThrow){this.recordReplayFrame();return}this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1);const o=()=>{i&&(i.root.position.set(this.p1.x,this.p1.y,this.p1.z),i.root.rotation.y=this.p1.facingYaw,i.root.updateMatrixWorld(!0)),n&&(n.root.position.set(this.p2.x,this.p2.y,this.p2.z),n.root.rotation.y=this.p2.facingYaw,n.root.updateMatrixWorld(!0))};if(this.tickContactKind="none",o(),this.checkAttackHit(this.p1,this.p2,i,n),this.phase==="fighting"&&this.checkAttackHit(this.p2,this.p1,n,i),this.phase!=="fighting"){this.recordReplayFrame();return}this.resolveBodyCollision(i,n),this.checkRingOut(),this.recordReplayFrame()}updateFacing(t,e){const i=t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch"||t.state==="guard_high"||t.state==="guard_low",n=t.state==="attack"&&t.moveFrame<=10;if(!i&&!n)return;const a=e.x-t.x,r=e.z-t.z;if(a*a+r*r<=1e-4)return;let c=Math.atan2(a,r)-t.facingYaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;if(n){if(Math.abs(c)>si.V60_TRACK_CONE_RAD)return;const h=si.V60_TURN_TRACK_60HZ;t.facingYaw+=Math.abs(c)>h?Math.sign(c)*h:c}else{const h=si.V60_TURN_NORMAL_60HZ;t.facingYaw+=Math.abs(c)>h?Math.sign(c)*h:c}}isOpponentDownTargetable(t,e=.45){if(t.state==="knockdown"||t.state==="ko")return!0;if(t.state==="getup"){const i=t.getupKind??"normal";return i==="normal"?t.stateFrame<40:i==="midKick"||i==="lowKick"?t.stateFrame<24:t.stateFrame<12}return t.state==="juggle"&&t.y<e&&t.vy<=0}stepFighter(t,e,i){var u;if(t.state==="throw_exec"||t.state==="thrown")return;t.stateFrame++;const n=t.slot;i.back?this.recentBackFrames[n]=20:this.recentBackFrames[n]>0&&this.recentBackFrames[n]--,i.down?this.recentDownFrames[n]=20:this.recentDownFrames[n]>0&&this.recentDownFrames[n]--;const a=Math.sin(t.facingYaw),r=Math.cos(t.facingYaw);if(t.state!=="knockdown"&&(t.y>0||t.vy>0||t.state==="jump"||t.state==="juggle")){if(t.state==="jump"){if(t.stateFrame<=6&&i.back&&i.kPressed&&vr(t.fighterId)){t.y=0,t.vy=0,t.vx=0,t.vz=0,this.startAttack(t,"somersault");return}if(i.up&&t.stateFrame>=3&&(t.jumpDur60=t.fighterId==="kage"?44:36),t.stateFrame<=22&&i.pPressed&&this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken&&Math.hypot(e.x-t.x,e.z-t.z)<4.8){const v=t.jumpDur60>=36?Math.max(t.y,.72):0;this.startPounceAttack(t,e,v);return}if(t.jumpDur60>=36&&t.vy<=0&&i.back&&i.k&&(this.pendingLandingBackKick[n]=!0),i.kPressed||t.jumpDur60>=36&&t.vy<=0&&i.back&&i.k&&t.y<=.72){const m=Na(t.fighterId),v=t.vx*a+t.vz*r,g=Math.hypot(e.x-t.x,e.z-t.z);t.jumpDur60<36?t.jumpAttackKind=v<-.5&&m.hasShortBack?"shortBack":"short":t.vy>0?t.jumpAttackKind=v>.5&&g>=3&&m.hasHighFwd?"highFwd":"highRise":i.back?(t.jumpAttackKind="highBack",this.pendingLandingBackKick[n]=!1):i.forward&&m.hasHighFwd?t.jumpAttackKind="highFwd":t.jumpAttackKind=t.y>.65?"highMid":"highLow",this.startAttack(t,"jk")}else i.pPressed&&(t.jumpAttackKind=t.jumpDur60<36?"short":"highRise",this.startAttack(t,"jp"))}else if(t.state==="attack"&&t.moveId){t.moveFrame++;const m=Bn(t.fighterId,t.moveId);this.emitMoveWhooshIfDue(t,m),t.moveId!=="pounce"&&t.moveId!=="jk"&&t.moveFrame>=m.total60&&(t.state="jump",t.moveId=null,t.stateFrame=0),t.moveId==="pounce"&&(t.moveFrame<=t.pounceHitFrame60?(t.x+=t.pounceStepX,t.z+=t.pounceStepZ):(t.pounceStepX=0,t.pounceStepZ=0),t.vx=0,t.vz=0)}const d=t.state==="attack"&&t.moveId==="pounce"&&t.pounceGravity<0?t.pounceGravity:t.state==="juggle"?p1:Oa;t.vy+=d*re,t.x+=t.vx*re,t.y+=t.vy*re,t.z+=t.vz*re;const l=this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent),p=l?Ga:0;if(t.y<=p&&t.vy<=0)if(t.y=p,t.vy=0,t.state==="juggle")t.state="knockdown",t.stateFrame=0,t.downHitTaken=!1,t.postThrowDown=!1,t.airLandBounce=!0,this.dropHeadgearOnKnockdown(t,t.vx*.45,3.4,t.vz*.45),t.vx*=.58,t.vz*=.58,t.juggleCount=0,l?this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!0}):(this.cameraShake=Math.max(this.cameraShake,.045),this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!1}));else if(t.state==="attack"&&t.moveId==="pounce")t.pounceIsHigh&&t.pounceLandedAtFrame===0&&(t.pounceLandedAtFrame=Math.max(1,t.moveFrame)),t.pounceGravity=0,t.vx=0,t.vz=0;else if(t.state==="jump"&&this.pendingLandingBackKick[n])this.pendingLandingBackKick[n]=!1,t.jumpAttackKind="highBack",t.vx=0,t.vz=0,this.startAttack(t,"jk");else if(t.state==="attack"&&t.moveId==="jk"&&t.jumpAttackKind==="highBack"&&t.moveFrame<44)t.vx=0,t.vz=0;else{this.pendingLandingBackKick[n]=!1;const m=t.state==="attack"&&t.moveId==="jk"&&t.jumpAttackKind==="highFwd"&&Na(t.fighterId).highFwdEndsGrounded;t.state=m?"getup":"idle",m&&(t.getupKind="normal"),t.moveId=null,t.jumpAttackKind=void 0,t.stateFrame=0,t.vx=0,t.vz=0}return}if((t.state==="guard_high"||t.state==="guard_low")&&t.stunFrames>0){t.x+=t.vx*re,t.z+=t.vz*re,Ua(t),t.stunFrames--,t.guardBlockFrames>0&&t.guardBlockFrames--,t.stunFrames<=0&&(t.vx=0,t.vz=0,i.g||(t.state="idle",t.stateFrame=0,t.guardBlockFrames=0));return}if(t.guardBlockFrames>0&&t.guardBlockFrames--,t.state==="hitstun"){t.x+=t.vx*re,t.z+=t.vz*re,Ua(t),t.stunFrames--,t.stunFrames<=0&&(t.state="idle",t.stateFrame=0,t.vx=0,t.vz=0);return}if(t.state==="knockdown"){t.x+=t.vx*re,t.z+=t.vz*re,Ua(t),(t.y>0||t.vy>0)&&(t.vy+=Oa*re,t.y+=t.vy*re,t.y<=0&&t.vy<=0&&(t.y=0,t.vy=0,this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)?this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!0}):this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!1}))),t.downHitReactFrames>0&&t.downHitReactFrames--;const d=this.autoTestLongDown&&t.slot===1,l=!d&&(i.pPressed||i.kPressed||i.gPressed);d||(i.kPressed?(t.getupMashCount++,t.getupMashCount>=3&&(t.queuedGetup=i.down?"lowKick":"midKick")):i.gPressed||i.up?t.queuedGetup||(t.queuedGetup=t.z>=0?"rollLeft":"rollRight"):i.dashFwdPressed||i.forward?t.queuedGetup||(t.queuedGetup="rollFwd"):(i.backstepPressed||i.back)&&(t.queuedGetup||(t.queuedGetup="rollBack")),l&&(t.stateFrame+=2));const p=t.postThrowDown||t.airLandBounce,m=d?240:p?76:96,v=p?44:60,g=!d&&(t.queuedGetup==="rollFwd"||t.queuedGetup==="rollBack"||t.queuedGetup==="rollLeft"||t.queuedGetup==="rollRight")&&t.stateFrame>=v&&(i.gPressed||i.dashFwdPressed||i.backstepPressed),f=!d&&(t.queuedGetup==="midKick"||t.queuedGetup==="lowKick")&&t.getupMashCount>=3&&t.stateFrame>=v&&(i.kPressed||i.pPressed);if(t.downHitReactFrames===0&&(g||f||t.stateFrame>=m)){const M=t.queuedGetup??"normal";t.state="getup",t.stateFrame=0,t.getupKind=M,t.getupHasHit=!1,t.queuedGetup=null,t.getupMashCount=0,t.postThrowDown=!1,t.airLandBounce=!1,t.downHitReactFrames=0,t.y=0,t.vy=0,t.vx=0,t.vz=0,t.invulnFrames=0,M==="rollFwd"?(t.lastMoveLabel="Wake-Up Forward Roll (B1#136)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):M==="rollBack"?(t.lastMoveLabel="Wake-Up Back Roll (B1#128)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):M==="rollLeft"||M==="rollRight"?(t.lastMoveLabel=M==="rollLeft"?"Wake-Up Left Roll (B1#93)":"Wake-Up Right Roll (B1#92)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):M==="midKick"?t.lastMoveLabel="Wake-Up Mid Kick (B1#119)":M==="lowKick"&&(t.lastMoveLabel="Wake-Up Low Sweep (B1#115)")}return}if(t.state==="getup"){const d=t.getupKind??"normal",l=x1[d];if((d==="midKick"||d==="lowKick")&&(t.stateFrame===26&&this.sfxQueue.push({kind:"whoosh",whooshTier:"heavy"}),!t.getupHasHit&&t.stateFrame>=36&&t.stateFrame<=(d==="midKick"?42:40))){const m=e.x-t.x,v=e.z-t.z,g=Math.hypot(m,v),f=g>.01?(m*Math.sin(t.facingYaw)+v*Math.cos(t.facingYaw))/g:1;if(e.invulnFrames<=0&&e.state!=="knockdown"&&e.state!=="ko"&&e.state!=="ringout"&&e.y<(d==="lowKick"?.35:1)&&g<=1.25&&f>=.1){t.getupHasHit=!0;const y=Math.sin(t.facingYaw),x=Math.cos(t.facingYaw);if(e.y<=.05&&(d==="midKick"&&e.state==="guard_high"||d==="lowKick"&&e.state==="guard_low")){const S=Math.sqrt(.5333328)*.3,P=1+.6*(rr(e.fighterId)*.0166667-1),b=Math.sqrt(2*S/(60*P))*30;e.vx=y*b,e.vz=x*b,e.stunFrames=(Math.floor(16/3)+3)*2,e.guardBlockClipId=d==="lowKick"?175:173,e.guardBlockTotal=20,e.guardBlockFrames=20,this.tickContactKind="guard",this.sfxQueue.push({kind:"guard"})}else{const S=e.state==="attack",k=S?22:16;e.hp=Math.max(0,e.hp-k),this.cameraShake=Math.max(this.cameraShake,.065),e.hp<=0?(e.state="juggle",e.stateFrame=0,e.vx=y*2.8,e.vz=x*2.8,e.vy=3.8,S&&this.sfxQueue.push({kind:"hitCounter"}),this.triggerKo(t,e)):(this.sfxQueue.push({kind:S?"hitCounter":"hitHeavy"}),d==="lowKick"||S?(e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.vx=y*1.9,e.vz=x*1.9):(e.state="hitstun",e.stateFrame=0,e.stunFrames=18,e.hitstunLow=!1,e.vx=y*2.4,e.vz=x*2.4))}}}if(d==="rollFwd"||d==="rollBack"||d==="rollLeft"||d==="rollRight"){const m=Math.cos(t.facingYaw),v=Math.sin(t.facingYaw),g=d==="rollLeft"?1.18:d==="rollRight"?-1.19:0,f=d==="rollFwd"?2.05:d==="rollBack"?-1.08:.38,M=g/l,y=f/l;let x=-M*m+y*v,A=M*v+y*m;if(d==="rollFwd"&&Math.abs(e.y-t.y)<.95){const S=t.x+x,k=t.z+A,P=Math.hypot(e.x-t.x,e.z-t.z),b=Math.hypot(e.x-S,e.z-k);b<wh&&b<P&&(x=0,A=0)}if(t.x+=x,t.z+=A,!this.ringOutEnabled){const S=this.ringHalfExtent-.12;t.x=Math.max(-S,Math.min(S,t.x)),t.z=Math.max(-S,Math.min(S,t.z))}}t.stateFrame>=l&&(t.state="idle",t.stateFrame=0,t.getupKind="normal",t.getupHasHit=!1,t.vx=0,t.vz=0);return}if(t.state==="dash_fwd"){const d=e.x-t.x,l=e.z-t.z,p=Math.hypot(d,l),m=Math.sin(t.facingYaw),v=Math.cos(t.facingYaw);if(i.forward&&p>1.22&&t.stateFrame>=10?(t.vx=m*xh,t.vz=v*xh):(t.vx*=.92,t.vz*=.92),t.x+=t.vx*re,t.z+=t.vz*re,i.g){t.state=i.down?"guard_low":"guard_high",t.stateFrame=0,t.vx=0,t.vz=0;return}if(i.throwPressed){const g=this.resolveThrowMove(t.fighterId,t.slot,i,!1);if(g&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,g);return}}if(i.pkPressed){this.startAttack(t,"sigPK");return}if(i.kgPressed){this.startAttack(t,"sigKG");return}if(i.pPressed){this.startAttack(t,"dashP");return}if(i.kPressed){this.startAttack(t,"dashK");return}t.stateFrame>=14&&(!i.forward||p<=1.22)&&(t.state="idle",t.stateFrame=0);return}if(t.state==="backstep"){t.x+=t.vx*re,t.z+=t.vz*re,t.vx*=.9,t.vz*=.9,t.stateFrame>=20&&(t.state="idle",t.stateFrame=0);return}if(t.state==="attack"&&t.moveId){t.moveFrame++;const d=qe[t.moveId],l=Bn(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,l),t.moveId==="p1"||t.moveId==="fp"||t.moveId==="bp"||t.moveId==="cp"||t.moveId==="dfP"||t.moveId==="k"||t.moveId==="fk"||t.moveId==="bk"||t.moveId==="ck"||t.moveId==="dfK"){const f=t.moveFrame<=6?this.resolveThrowMove(t.fighterId,t.slot,i,!0):null;if(f&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,f);return}if(t.moveFrame<=4&&(i.pkPressed||i.p&&i.k)){this.startAttack(t,"sigPK");return}if(t.moveFrame<=4&&(i.kgPressed||i.k&&i.g)){this.startAttack(t,i.down&&hl(t.fighterId)?"lowKG":"sigKG");return}}const m=Math.max(1,l.chain60-6),v=Math.min(l.total60-2,l.chain60+8);if(t.moveFrame>=m&&t.moveFrame<=v){if(i.pPressed){const f=us(t.fighterId,t.moveId,"p",{down:i.down,back:i.back,up:i.up});f&&(t.bufferedChain=f)}else if(i.kPressed){const f=us(t.fighterId,t.moveId,"k",{down:i.down,back:i.back,up:i.up});f&&(t.bufferedChain=f)}}if(t.bufferedChain&&t.moveFrame>=l.chain60){const f=t.bufferedChain;this.startAttack(t,f);return}t.moveId==="pounce"?(t.moveFrame<=t.pounceHitFrame60?(t.x+=t.pounceStepX,t.z+=t.pounceStepZ):(t.pounceStepX=0,t.pounceStepZ=0),t.vx=0,t.vz=0):this.applyAttackRootAdvance(t,d,l,a,r,1);const g=t.moveId==="pounce"&&t.pounceIsHigh&&t.pounceLandedAtFrame>0?Math.max(0,t.pounceLandedAtFrame-l.startup60):0;if(t.moveFrame>=l.total60+g){const f=t.moveId;(u=ho(t.fighterId,f))!=null&&u.endsGrounded?(t.state="getup",t.getupKind="normal",t.moveId=null,t.stateFrame=0,t.vx=0,t.vz=0):(t.state="idle",t.moveId=null,t.stateFrame=0)}return}const o=i.throwPressed||i.pPressed&&i.g||i.gPressed&&i.p,c=this.resolveThrowMove(t.fighterId,t.slot,i,!1);if(c){if(this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,c);return}t.vx=0,t.vz=0,t.state=i.g?i.down?"guard_low":"guard_high":"idle";return}if(o){t.vx=0,t.vz=0,t.state=i.g?i.down?"guard_low":"guard_high":"idle";return}if(this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken){const d=Math.hypot(e.x-t.x,e.z-t.z);if(i.pPressed&&i.up&&d<4.8){this.startPounceAttack(t,e,0);return}if(Ll(t.fighterId)&&(e.state==="knockdown"||e.state==="getup"&&(e.getupKind??"normal")==="normal"&&e.stateFrame<40)&&i.pPressed&&!i.g&&(i.down||d<1.38)){this.startAttack(t,"lowDown");return}}if(i.pkPressed||i.pPressed&&i.k||i.kPressed&&i.p){const d=t.fighterId.replace(/-2p$/,"");if((d.startsWith("akira")?"akira":d)==="akira"&&i.forward&&this.recentBackFrames[t.slot]>0){this.recentBackFrames[t.slot]=0,this.startAttack(t,"bp");return}this.startAttack(t,"sigPK");return}if(i.kgPressed||i.kPressed&&i.g||i.gPressed&&i.k){this.startAttack(t,i.down&&hl(t.fighterId)?"lowKG":"sigKG");return}if(i.pPressed){const d=t.fighterId.replace(/-2p$/,""),l=d.startsWith("akira")?"akira":d;i.down&&i.forward?this.startAttack(t,"dfP"):l==="akira"&&i.forward&&this.recentDownFrames[t.slot]>0?(this.recentDownFrames[t.slot]=0,this.startAttack(t,"dfP")):i.down?this.startAttack(t,"cp"):i.forward?this.startAttack(t,"fp"):i.back?this.startAttack(t,"bp"):this.startAttack(t,"p1");return}if(i.kPressed){i.up&&i.back&&vr(t.fighterId)?this.startAttack(t,"somersault"):i.up&&!i.forward&&!i.back&&Na(t.fighterId).hasUpKCmd36?this.startAttack(t,"sigKG"):i.down&&i.forward?this.startAttack(t,"dfK"):i.down?this.startAttack(t,"ck"):i.forward?this.startAttack(t,"fk"):i.back?this.startAttack(t,"bk"):this.startAttack(t,"k");return}if(i.g){t.vx=0,t.vz=0,t.state=i.down?"guard_low":"guard_high";return}if(i.up){t.state="jump",t.stateFrame=0,t.jumpDur60=0,t.vy=f1;const d=i.forward?2.85:i.back?-2.25:0;t.vx=a*d,t.vz=r*d,this.sfxQueue.push({kind:"whoosh"});return}if(i.dashFwdPressed){t.state="dash_fwd",t.stateFrame=0,t.vx=a*bh,t.vz=r*bh;return}if(i.backstepPressed){t.state="backstep",t.stateFrame=0,t.vx=-a*_h,t.vz=-r*_h;return}if(i.down){t.vx=0,t.vz=0,t.state="crouch";return}if(i.forward){const[d]=yh(t.fighterId);t.state="walk_fwd",t.vx=a*d,t.vz=r*d,t.x+=t.vx*re,t.z+=t.vz*re;return}if(i.back){const[,d]=yh(t.fighterId);t.state="walk_back",t.vx=-a*d,t.vz=-r*d,t.x+=t.vx*re,t.z+=t.vz*re;return}t.vx=0,t.vz=0,t.state!=="idle"&&(t.state="idle",t.stateFrame=0)}stepFighterPhysicsOnly(t){if(t.stateFrame++,t.state==="attack"&&t.moveId){t.moveFrame++;const e=qe[t.moveId],i=Bn(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,i),t.moveId!=="pounce"&&t.y<=.01){const a=Math.sin(t.facingYaw),r=Math.cos(t.facingYaw);if(this.applyAttackRootAdvance(t,e,i,a,r,.45),!this.ringOutEnabled){const o=this.ringHalfExtent-.16;t.x=Math.max(-o,Math.min(o,t.x)),t.z=Math.max(-o,Math.min(o,t.z))}}const n=t.moveId==="pounce"&&t.pounceIsHigh&&t.pounceLandedAtFrame>0?Math.max(0,t.pounceLandedAtFrame-i.startup60):0;t.moveFrame>=i.total60+n&&(t.state=t.y>.01?"jump":"idle",t.moveId=null,t.stateFrame=0)}else(t.state==="dash_fwd"&&t.stateFrame>=14||t.state==="backstep"&&t.stateFrame>=15||t.state==="getup"&&t.stateFrame>=22)&&(t.state="idle",t.stateFrame=0);if(t.state==="ringout"){if(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"){t.vx=0,t.vz=0,t.y=0,t.vy=0;return}t.vy+=Oa*1.15*re,t.vx*=.985,t.vz*=.985,t.x+=t.vx*re,t.y+=t.vy*re,t.z+=t.vz*re;const e=this.ringHalfExtent+.95;if(Math.abs(t.x)>=Math.abs(t.z)){const i=Math.sign(t.x)||1;Math.abs(t.x)<e&&t.y<.05&&(t.x+=i*4.2*re,Math.abs(t.x)>e&&(t.x=i*e))}else{const i=Math.sign(t.z)||1;Math.abs(t.z)<e&&t.y<.05&&(t.z+=i*4.2*re,Math.abs(t.z)>e&&(t.z=i*e))}t.y<=Ga&&(t.y=Ga,Math.abs(t.vy)>1.8?(t.vy=-t.vy*.34,t.vx*=.48,t.vz*=.48,this.cameraShake=Math.max(this.cameraShake,.055),this.sfxQueue.push({kind:"matLand"})):(t.vy=0,t.vx*=.72,t.vz*=.72));return}if(t.y>0||t.vy!==0){t.vy+=Oa*re,t.x+=t.vx*re,t.y+=t.vy*re,t.z+=t.vz*re;const i=this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)?Ga:0;t.y<=i&&(t.y=i,t.vy=0,t.vx*=.58,t.vz*=.58,t.hp<=0?(t.state="ko",t.stateFrame=0,t.postThrowDown=!1,t.airLandBounce=!0):t.state==="jump"&&(t.state="idle",t.stateFrame=0))}else t.x+=t.vx*re,t.z+=t.vz*re,Ua(t)}canThrowOpponent(t,e){return this.activeThrow||e.y>.25||e.state==="knockdown"||e.state==="ko"||e.state==="ringout"||e.state==="thrown"||e.state==="throw_exec"||e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck")?!1:Math.hypot(e.x-t.x,e.z-t.z)<=1.24}resolveThrowMove(t,e,i,n){const a=t.replace(/-2p$/,""),r=a.startsWith("akira")?"akira":a,o=this.recentBackFrames[e]>0,c=this.recentDownFrames[e]>0;return!n&&(r==="wolf"||r==="dural")&&i.pPressed&&i.forward&&o&&c&&Vs(r,"throwBF")?(this.recentBackFrames[e]=0,this.recentDownFrames[e]=0,"throwBF"):!n&&(r==="jeffry"||r==="dural")&&i.down&&i.forward&&(i.pkPressed||i.pPressed&&i.k||i.kPressed&&i.p)&&Vs(r,"throwBF")?"throwBF":(n?i.throwPressed||i.p&&i.g:i.throwPressed||i.pPressed&&i.g||i.gPressed&&i.p)?i.forward&&o&&Vs(r,"throwBF")?(this.recentBackFrames[e]=0,"throwBF"):i.forward?Vs(r,"throwF")?"throwF":"throw":i.back?Vs(r,"throwB")?"throwB":"throw":r==="akira"?null:"throw":null}getMoveWhooshTier(t){switch(t){case"p1":case"p2":case"cp":case"jp":return"light";case"pppk":case"pppkLow":case"ppbpK":case"ppk":case"kk":case"bk":case"bp":case"dfP":case"dfK":case"dashP":case"dashK":case"sigPK":case"sigKG":case"somersault":case"pounce":return"heavy";default:return"medium"}}getV60MoveVoiceRow(t,e){var a;const i=t.replace(/-2p$/,""),n=i.startsWith("akira")?"akira":i;return(a=si.V60_MOVE_VOICE_ROW[n])==null?void 0:a[e]}getV60HitSfxIdx(t,e){var a;const i=t.replace(/-2p$/,""),n=i.startsWith("akira")?"akira":i;return((a=si.V60_MOVE_HIT_SFX_IDX[n])==null?void 0:a[e])??0}emitMoveWhooshIfDue(t,e){if(t.moveWhooshPlayed||!t.moveId)return;if(t.moveId==="throw"||t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"){if(t.moveFrame<4)return}else{const n=Math.max(1,e.startup60-5);if(t.moveFrame<n)return}t.moveWhooshPlayed=!0;const i=this.getV60MoveVoiceRow(t.fighterId,t.moveId);this.sfxQueue.push({kind:"whoosh",whooshTier:this.getMoveWhooshTier(t.moveId),fighterId:i!==void 0?t.fighterId:void 0,voiceRow:i})}sampleClipRootXZ(t,e){const i=t.frameCount;if(i<=1)return[t.channels[0]??0,t.channels[2*i]??0];const n=Math.max(0,Math.min(i-1.0001,e)),a=Math.floor(n),r=Math.min(i-1,a+1),o=n-a,c=t.channels[a]+(t.channels[r]-t.channels[a])*o,h=2*i,u=t.channels[h+a]+(t.channels[h+r]-t.channels[h+a])*o;return[c,u]}sampleClipRootXYZ(t,e){const i=t.frameCount;if(i<=1)return[t.channels[0]??0,t.channels[i]??0,t.channels[2*i]??0];const n=Math.max(0,Math.min(i-1.0001,e)),a=Math.floor(n),r=Math.min(i-1,a+1),o=n-a,c=t.channels[a]+(t.channels[r]-t.channels[a])*o,h=t.channels[i+a]+(t.channels[i+r]-t.channels[i+a])*o,u=2*i,d=t.channels[u+a]+(t.channels[u+r]-t.channels[u+a])*o;return[c,h,d]}applyAttackRootAdvance(t,e,i,n,a,r){if(t.attackUseRomRoot&&this.motionCatalog&&t.moveId){const o=dh(this.motionCatalog,t.fighterId,t.moveId,!!t.p1IsFar);if(o){const[c,h]=this.sampleClipRootXZ(o,t.moveFrame*.5),u=c-(t.attackPrevRootX??c),d=h-(t.attackPrevRootZ??h);t.attackPrevRootX=c,t.attackPrevRootZ=h;const l=Math.cos(t.facingYaw),p=Math.sin(t.facingYaw);t.x+=-u*l+d*p,t.z+=u*p+d*l;return}}if(t.moveFrame<=i.activeEnd60&&e.lungeSpeed>0){const o=e.lungeSpeed*r*(1-t.moveFrame/(i.activeEnd60+4));t.x+=n*o*re,t.z+=a*o*re}}startAttack(t,e){const i=t.state==="attack"?t.moveId:null,n=!!t.p1IsFar,a=t.attackPrevRootX??0,r=t.attackPrevRootZ??0;t.state="attack",t.stateFrame=0,t.moveId=e,t.moveFrame=0,t.moveHasHit=!1,t.moveWhooshPlayed=!1,t.moveHitCount=0,t.guardBlockFrames=0,t.bufferedChain=null,t.lastMoveLabel=Td(t.fighterId,e);const o=t.slot===0?this.p2:this.p1;if(t.p1IsFar=e==="p1"&&Math.hypot(o.x-t.x,o.z-t.z)>1.5,t.attackUseRomRoot=!1,t.attackPrevRootX=0,t.attackPrevRootZ=0,this.motionCatalog&&e!=="pounce"&&e!=="jp"&&e!=="jk"){const c=dh(this.motionCatalog,t.fighterId,e,t.p1IsFar);if(c&&c.frameCount>1){const h=c.frameCount,u=2*h,d=c.channels[u];let l=d;for(let p=1;p<h;p++){const m=c.channels[u+p];m>l&&(l=m)}(l-d>=.025||e==="somersault")&&(t.attackUseRomRoot=!0,(e==="p2"&&i==="p1"&&!n||e==="p3"&&i==="p2")&&d>r?(t.attackPrevRootX=a,t.attackPrevRootZ=r):(t.attackPrevRootX=c.channels[0],t.attackPrevRootZ=d))}}}startPounceAttack(t,e,i=0){this.startAttack(t,"pounce");const n=Bn(t.fighterId,"pounce"),a=i>.04;t.pounceIsHigh=a,t.pounceLandedAtFrame=0;const r=e.x-t.x,o=e.z-t.z,c=Math.hypot(r,o),h=c>.001?r/c:Math.sin(t.facingYaw),u=c>.001?o/c:Math.cos(t.facingYaw),d=e.x-h*.45,l=e.z-u*.45,p=d-t.x,m=l-t.z,v=si.V60_POUNCE_208_278[t.fighterId];if(a&&v){const f=v.highG669*9.80001,M=v.high170A+2,y=M/30,x=M*2;t.y=i,t.vy=.5*f*y+(0-i)/y,t.pounceGravity=-f,t.pounceHitFrame60=x,t.pounceStepX=p/x,t.pounceStepZ=m/x}else{const g=v?v.shortHit30*2:n.startup60,f=Math.max(1,Math.max(n.startup60,g)-t.moveFrame+1);t.pounceHitFrame60=Math.max(n.startup60,g),t.pounceStepX=p/f,t.pounceStepZ=m/f,t.y=0,t.vy=0,t.pounceGravity=0}t.vx=0,t.vz=0,t.lastMoveLabel=a?"大ジャンプダウン攻撃 (↑+P)":"ダウン攻撃 (↑+P)",c>.15&&(t.facingYaw=Math.atan2(r,o))}resolveBodyCollision(t=null,e=null){if(this.activeThrow||this.p1.state==="ringout"||this.p2.state==="ringout"||this.p1.state==="throw_exec"||this.p2.state==="throw_exec"||this.p1.state==="thrown"||this.p2.state==="thrown"||this.p1.state==="attack"&&this.p1.moveId==="pounce"||this.p2.state==="attack"&&this.p2.moveId==="pounce"||Math.abs(this.p1.y-this.p2.y)>.65)return;const i=this.p2.x-this.p1.x,n=this.p2.z-this.p1.z,a=Math.hypot(i,n),r=a>.001?i/a:Math.sin(this.p1.facingYaw),o=a>.001?n/a:Math.cos(this.p1.facingYaw),c=this.p1.state==="knockdown"||this.p1.state==="getup"||this.p1.state==="ko",h=this.p2.state==="knockdown"||this.p2.state==="getup"||this.p2.state==="ko",u=this.p1.state==="attack",d=this.p2.state==="attack",l=this.p1.state==="crouch"||this.p2.state==="crouch"||this.p1.state==="guard_low"||this.p2.state==="guard_low";let p=0;if(t&&e&&!c&&!h&&a<1.8){const m=u&&this.tickContactKind!=="guard"&&this.p1.moveId!==null&&(qe[this.p1.moveId].activeLimb==="wristL"||qe[this.p1.moveId].activeLimb==="wristR"),v=u&&this.tickContactKind!=="guard"&&this.p1.moveId!==null&&(qe[this.p1.moveId].activeLimb==="ankleL"||qe[this.p1.moveId].activeLimb==="ankleR"),g=d&&this.tickContactKind!=="guard"&&this.p2.moveId!==null&&(qe[this.p2.moveId].activeLimb==="wristL"||qe[this.p2.moveId].activeLimb==="wristR"),f=d&&this.tickContactKind!=="guard"&&this.p2.moveId!==null&&(qe[this.p2.moveId].activeLimb==="ankleL"||qe[this.p2.moveId].activeLimb==="ankleR");for(let x=0;x<30;x++){const[A,S,k,P,,b]=ps[x],_=b==="arm"&&m||b==="leg"&&v;Sh[x]=_?1:0,_||(je.set(S,k,P).applyMatrix4(t.joints[A].matrixWorld),fs[x*3]=je.x,fs[x*3+1]=je.y,fs[x*3+2]=je.z);const R=b==="arm"&&g||b==="leg"&&f;Eh[x]=R?1:0,R||(je.set(S,k,P).applyMatrix4(e.joints[A].matrixWorld),Ti[x*3]=je.x,Ti[x*3+1]=je.y,Ti[x*3+2]=je.z)}let M=0;for(let x=0;x<30;x++){if(Sh[x])continue;const A=fs[x*3],S=fs[x*3+1],k=fs[x*3+2],P=ps[x][4];for(let b=0;b<30;b++){if(Eh[b])continue;const _=Ti[b*3],R=Ti[b*3+1],D=Ti[b*3+2],L=P+ps[b][4],H=A-_,Y=S-R,O=k-D,K=H*H+Y*Y+O*O;if(K<L*L){const V=L-Math.sqrt(K);V>M&&(M=V)}}}const y=this.tickContactKind==="hit"?.5:1;p=Math.max(Math.max(0,.2-a),M*y)}else p=Math.max(0,(c||h?.62:l?v1:wh)-a);if(!(p<=5e-4))if(h&&!c)this.p1.x-=r*p,this.p1.z-=o*p;else if(c&&!h)this.p2.x+=r*p,this.p2.z+=o*p;else if(u!==d)u?(this.p2.x+=r*p,this.p2.z+=o*p):(this.p1.x-=r*p,this.p1.z-=o*p);else{const m=p*.5;this.p1.x-=r*m,this.p1.z-=o*m,this.p2.x+=r*m,this.p2.z+=o*m}}checkRingOut(){const t=this.ringHalfExtent;if(!this.ringOutEnabled){for(const e of[this.p1,this.p2])e.x=Math.max(-t,Math.min(t,e.x)),e.z=Math.max(-t,Math.min(t,e.z));return}for(const[e,i]of[[this.p1,this.p2],[this.p2,this.p1]]){const n=e.state==="knockdown"||e.state==="ko",a=n?t-.14:t;if(Math.abs(e.x)>a||Math.abs(e.z)>a){const r=!n&&(e.y>.08||e.vy>.5||e.state==="attack"||e.state==="juggle"||e.state==="jump"||e.state==="getup"||e.state==="throw_exec"||e.state==="thrown"),o=Math.max(Math.abs(e.x),Math.abs(e.z))>t+.22;e.state="ringout",e.stateFrame=0;const c=Math.abs(e.x)>=Math.abs(e.z)?Math.sign(e.x):0,h=Math.abs(e.z)>Math.abs(e.x)?Math.sign(e.z):0,u=Math.abs(e.x)>a?Math.sign(e.x):Math.sign(e.vx),d=Math.abs(e.z)>a?Math.sign(e.z):Math.sign(e.vz),l=u*Math.sin(e.facingYaw)+d*Math.cos(e.facingYaw);if(r||o){e.ringoutKind="air";const p=c,m=h;p!==0&&Math.abs(e.x)<t+.45&&(e.x=p*(t+.45)),m!==0&&Math.abs(e.z)<t+.45&&(e.z=m*(t+.45)),e.vx=p!==0?p*Math.max(2.6,Math.abs(e.vx)):e.vx*.7,e.vz=m!==0?m*Math.max(2.6,Math.abs(e.vz)):e.vz*.7,e.y>=-.02&&e.vy>=0&&(e.vy=Math.min(e.vy,.4))}else if(n){e.ringoutKind=l>=0?"downFwd":"downBack";const p=Math.atan2(c,h);e.facingYaw=e.ringoutKind==="downFwd"?p:p+Math.PI,c!==0&&(e.x=c*(t-.02)),h!==0&&(e.z=h*(t-.02)),e.vx=0,e.vz=0,e.y=0,e.vy=0}else{e.ringoutKind=l>=0?"fwd":"back";const p=Math.atan2(c,h);e.facingYaw=e.ringoutKind==="fwd"?p:p+Math.PI,e.vx=0,e.vz=0,e.y=0,e.vy=0}i.wins++,this.roundWinnerSlot=i.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ringout",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.bannerTitle="RING OUT",this.bannerSub="",this.cameraShake=0,this.sfxQueue.push({kind:"ringOut"});return}}}checkAttackHit(t,e,i,n){var zt;if(t.state!=="attack"||!t.moveId||t.moveHasHit)return;const a=this.phase==="round_end"&&this.roundEndCause==="ko"&&e.state==="ko";if(e.invulnFrames>0||e.state==="ringout"||e.state==="ko"&&!a)return;const r=qe[t.moveId],o=Bn(t.fighterId,t.moveId),c=r.isPounce&&t.pounceIsHigh?t.pounceLandedAtFrame>0?t.pounceLandedAtFrame:t.pounceHitFrame60:0,h=c>0?Math.max(8,c-3):o.startup60,u=c>0?Math.max(o.activeEnd60,c+18):r.isPounce?Math.max(o.activeEnd60,o.startup60+14):o.activeEnd60;if(t.moveFrame<h||t.moveFrame>=u)return;if(r.hitsDowned&&(e.state==="knockdown"||a||r.isPounce&&e.state==="getup"||e.state==="getup"&&(e.getupKind??"normal")==="normal"&&e.stateFrame<40||e.state==="juggle"&&e.y<.35)){if(!r.hitsDowned||r.isPounce&&t.pounceIsHigh&&t.y>.45)return;const rt=t.fighterId.startsWith("akira")&&(t.moveId==="lowDown"||t.moveId==="pounce"),ft=rt?2:1;if(t.moveHitCount>=ft||!a&&(!rt&&e.downHitTaken||rt&&t.moveHitCount===0&&e.downHitTaken))return;if(rt){const mt=t.moveId==="lowDown"?17:c>0?c:40,it=t.moveId==="lowDown"?29:c>0?c+10:50;if(t.moveHitCount===0&&t.moveFrame<mt||t.moveHitCount===1&&t.moveFrame<it)return}let lt=!1;if(i&&n){n.joints.torso.getWorldPosition(Ws),n.joints.pelvis.getWorldPosition(Ys),n.joints.head.getWorldPosition(Ks);const mt=r.isPounce?["ankleL","ankleR","wristL","wristR","pelvis"]:["wristR","wristL","ankleR","ankleL"],it=r.isPounce?.78:.72;let gt=1/0;for(const At of mt){i.joints[At].getWorldPosition(ei);const Et=Math.min(ei.distanceTo(Ws),ei.distanceTo(Ys),ei.distanceTo(Ks));if(Et<gt&&(gt=Et,Ui.copy(ei)),Et<=it){lt=!0;break}}if(!lt&&r.isPounce){n.joints.kneeL.getWorldPosition(ms);for(const At of["ankleL","ankleR","wristR"])if(i.joints[At].getWorldPosition(ei),ei.distanceTo(ms)<=.68){lt=!0,Ui.copy(ei);break}}}else{const mt=e.x-t.x,it=e.z-t.z,gt=Math.hypot(mt,it),At=gt>.01?(mt*Math.sin(t.facingYaw)+it*Math.cos(t.facingYaw))/gt:1,Et=r.isPounce?1.05:.96;gt<=Et&&(gt<.5||At>=.15)&&(lt=!0,Ui.set(e.x,.25,e.z))}if(!lt)return;if(!a&&(e.state==="juggle"||e.state==="getup")&&(e.state="knockdown",e.stateFrame=18,e.getupKind="normal",e.getupHasHit=!1,e.queuedGetup=null,e.getupMashCount=0,e.invulnFrames=0,e.y=0,e.vy=0,e.juggleCount=0),t.moveHitCount++,t.moveHitCount>=ft)t.moveHasHit=!0;else if(rt&&!a){const mt=this.autoTestLongDown&&e.slot===1?240:e.postThrowDown?42:56;e.stateFrame=Math.min(e.stateFrame,mt-22)}if(!a){e.downHitTaken=!0;const mt=this.autoTestLongDown&&e.slot===1?182:18;e.stateFrame=Math.min(e.stateFrame,mt)}const Ot=e.x-t.x,ct=e.z-t.z,C=Math.hypot(Ot,ct),w=C>.001?Ot/C:Math.sin(t.facingYaw),G=C>.001?ct/C:Math.cos(t.facingYaw);e.vy=0,e.y=0,e.vx=w*(r.isPounce?1.1:.7),e.vz=G*(r.isPounce?1.1:.7),e.downHitReactFrames=26,e.airLandBounce=!0,e.postThrowDown=!1,this.sparkQueue.push({x:e.x,y:.25,z:e.z,kind:"heavy"});const q=r.isPounce?si.V60_POUNCE_208_278[t.fighterId]:void 0,tt=ho(t.fighterId,t.moveId),$=q?t.pounceIsHigh?q.highDmg:q.shortDmg:tt?tt.romDamage:null,_t=$!==null?Math.max(1,Math.round($*(e.maxHp/160))):r.damage,xt=rt?t.moveHitCount===1?Math.round(_t*.55):Math.max(6,_t-Math.round(_t*.55)+4):_t;a||(e.hp=Math.max(0,e.hp-xt)),t.comboCount++,t.comboTimer=55;const pt=rt&&t.moveHitCount===2?"2 HIT DOWN ATTACK!":"DOWN ATTACK!";t.slot===0?(this.calloutP1=pt,this.calloutTimerP1=55):(this.calloutP2=pt,this.calloutTimerP2=55),this.hitstopFrames=0,this.cameraShake=.12,!a&&e.hp<=0?this.triggerKo(t,e):this.sfxQueue.push({kind:"hitHeavy"});return}if(!(r.hitsDowned&&!r.isPounce)){if(r.isPounce)return}if(r.isThrow){if(this.activeThrow||e.y>.25||e.state==="thrown"||e.state==="throw_exec"||Math.hypot(e.x-t.x,e.z-t.z)>1.24)return;const ft=t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"?t.moveId:"throw";t.moveHasHit=!0,this.startSynchronizedThrow(t,e,ft);return}const l=ho(t.fighterId,t.moveId),p=l&&l.hitLevel!=="throw"&&l.hitLevel!=="down"?l.hitLevel:r.hitLevel;let m=l?l.romDamage:null;if(t.moveId==="jk"){const rt=Na(t.fighterId);m=t.jumpAttackKind==="short"?rt.shortDmg:t.jumpAttackKind==="shortBack"?rt.shortBackDmg:t.jumpAttackKind==="highFwd"?rt.highFwdDmg:t.jumpAttackKind==="highBack"?rt.highBackDmg:t.jumpAttackKind==="highMid"||t.jumpAttackKind==="highLow"?30:rt.highDmg}const v=m!==null?Math.max(1,Math.round(m*(e.maxHp/160))):r.damage,g=e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck");if(p==="high"&&g&&e.y<=.05)return;if(!(t.moveId==="bk"||t.moveId==="pppk"||t.moveId==="pppkLow"||t.moveId==="dfK"||t.moveId==="lowKG"||t.moveId==="somersault")){const rt=e.x-t.x,ft=e.z-t.z,lt=Math.hypot(rt,ft);if(lt>.25&&(rt*Math.sin(t.facingYaw)+ft*Math.cos(t.facingYaw))/lt<-.15)return}if(n)n.joints.head.getWorldPosition(Ks),n.joints.torso.getWorldPosition(Ws),n.joints.pelvis.getWorldPosition(Ys);else{const rt=g?-.42:0;Ks.set(e.x,e.y+1.55+rt,e.z),Ws.set(e.x,e.y+1.15+rt,e.z),Ys.set(e.x,e.y+.78+rt*.6,e.z)}const M=(rt,ft,lt)=>{const Ot=lt.x-ft.x,ct=lt.y-ft.y,C=lt.z-ft.z,w=Ot*Ot+ct*ct+C*C;if(w<1e-6)return rt.distanceTo(ft);const G=Math.max(0,Math.min(1,((rt.x-ft.x)*Ot+(rt.y-ft.y)*ct+(rt.z-ft.z)*C)/w)),q=ft.x+Ot*G,tt=ft.y+ct*G,$=ft.z+C*G;return Math.hypot(rt.x-q,rt.y-tt,rt.z-$)},y=Math.min(.11,r.hitRadius*.62),x=l&&l.romReachM>0?Math.min(.16,Math.max(.04,(l.romReachM-.6)*.14+.04)):Math.min(.07,r.reachOffset*.45),A=e.state==="guard_high",S=A?.23:.13,k=A?.27:.17,P=A?.23:.15;let b=!1;if(i&&n){const rt=l&&l.limb>0&&((zt=Ln[l.limb])!=null&&zt.length)?Ln[l.limb]:r.activeLimb==="wristR"?Ln[5]:r.activeLimb==="wristL"?Ln[6]:r.activeLimb==="ankleR"?Ln[9]:r.activeLimb==="ankleL"?Ln[10]:Ln[16];for(let ct=0;ct<30;ct++){const[C,w,G,q]=ps[ct];je.set(w,G,q).applyMatrix4(n.joints[C].matrixWorld),Ti[ct*3]=je.x,Ti[ct*3+1]=je.y,Ti[ct*3+2]=je.z}const ft=e.state==="guard_high"||e.state==="guard_low",lt=ft?.035:0;let Ot=1/0;for(let ct=0;ct<rt.length;ct++){const C=rt[ct],[w,G,q,tt,$]=ps[C];je.set(G,q,tt).applyMatrix4(i.joints[w].matrixWorld);const _t=je.x,xt=je.y,pt=je.z;for(let mt=0;mt<30;mt++){if(!ft&&(mt===5||mt===6||mt===7||mt===10||mt===11||mt===12)||!ft&&p==="high"&&mt>=14||!ft&&p==="mid"&&(mt>=17&&mt<=21||mt>=25))continue;const it=Ti[mt*3],gt=Ti[mt*3+1],At=Ti[mt*3+2],Et=$+ps[mt][4]+lt,vt=_t-it,Ht=xt-gt,Nt=pt-At,Qt=vt*vt+Ht*Ht+Nt*Nt;if(Qt<Et*Et){const B=Math.sqrt(Qt)-Et;B<Ot&&(Ot=B,Ui.set((_t+it)*.5,(xt+gt)*.5,(pt+At)*.5)),b=!0}}if(b)break}}else{const rt=Math.sin(t.facingYaw),ft=Math.cos(t.facingYaw),lt=r.activeLimb==="ankleL"||r.activeLimb==="ankleR",Ot=l&&l.romReachM>0?l.romReachM:(lt?.88:.74)+x,ct=p==="low"?.35:p==="high"?1.38:1.05;ms.set(t.x+rt*.15,t.y+ct,t.z+ft*.15),ei.set(t.x+rt*Ot,t.y+ct,t.z+ft*Ot),Ui.copy(ei);const C=M(Ks,ms,ei)<y+S,w=M(Ws,ms,ei)<y+k,G=M(Ys,ms,ei)<y+P,q=Math.hypot(ei.x-e.x,ei.z-e.z),tt=p==="low"&&e.y<.25&&q<y+.15;b=C||w||G||tt}if(!b)return;t.moveHasHit=!0;const _=e.y<=.05&&(e.state==="guard_high"&&(p==="high"||p==="mid")||e.state==="guard_low"&&p==="low"),R=Math.sin(t.facingYaw),D=Math.cos(t.facingYaw);if(_){const rt=l?l.limb!==5&&l.limb!==6:r.activeLimb==="ankleL"||r.activeLimb==="ankleR",ft=l&&l.reactIdx>0?b1[l.reactIdx]:void 0,lt=e.state==="guard_low"?rt?175:176:v>=35?188:ft??(p==="high"?rt?166:170:173),Ot=lt===188?40:20;e.guardBlockClipId=lt,e.guardBlockTotal=Ot,e.guardBlockFrames=Ot;const ct=Math.sqrt(Math.max(1,v)*.0333333)*.3,w=1+.6*(rr(e.fighterId)*.0166667-1),G=Math.sqrt(2*ct/(60*w))*30;e.vx=R*G,e.vz=D*G,e.stunFrames=(Math.floor(v/3)+3)*2,this.tickContactKind="guard",this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,v>=25?.045:.025),this.sparkQueue.push({x:Ui.x,y:Ui.y,z:Ui.z,kind:"guard"}),this.sfxQueue.push({kind:"guard"});return}this.tickContactKind="hit";const L=e.state==="attack"||e.state==="getup"&&(e.getupKind==="midKick"||e.getupKind==="lowKick"),H=e.state==="juggle",Y=!H&&(e.y>.12||e.state==="jump");let O=v;(L||Y)&&(O=Math.floor(O*3/2)),e.hp=Math.max(0,e.hp-O),t.comboCount++,t.comboTimer=55;const K=t.comboCount>=2?`${t.comboCount} HIT COMBO!`:L?"COUNTER HIT!":"";K&&(t.slot===0?(this.calloutP1=K,this.calloutTimerP1=54):(this.calloutP2=K,this.calloutTimerP2=54));const V=l?l.limb===5||l.limb===6:r.activeLimb==="wristL"||r.activeLimb==="wristR",at=e.fighterId.startsWith("dural"),et=this.getV60HitSfxIdx(t.fighterId,t.moveId),nt=r.sfxHeavy||L||O>=20;this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,nt?.085:.035),this.sparkQueue.push({x:Ui.x,y:Ui.y,z:Ui.z,kind:nt?"heavy":"hit"});const bt={damage:O,isKick:!V,defenderIsDural:at,hitSfxIdx:et},W=1+.6*(rr(e.fighterId)*.0166667-1);let N=Math.sqrt(Math.max(1,O)*.0333333)*.3;const Q=kh[(l==null?void 0:l.kbIdx)??0]??kh[0];let J=Q[0],ht=N*Q[1];t.fighterId.startsWith("akira")&&(J+=1536,ht*=1.2),L&&(J+=3584,ht*=1.2),J>13824&&(J=13824);const wt=Math.sqrt(2*ht/(60*W))*30,St=J/65536*Math.PI*2,Ut=wt*Math.sin(St),Mt=wt*Math.cos(St);if(a){e.state="juggle",e.stateFrame=0,e.vx=R*Math.min(2.2,Mt),e.vz=D*Math.min(2.2,Mt),e.vy=Math.max(2.2,Ut),this.sfxQueue.push({kind:nt?"hitHeavy":"hitLight",...bt});return}if(e.hp<=0){this.hitstopFrames=0,e.state="juggle",e.stateFrame=0,e.vx=R*Mt,e.vz=D*Mt,e.vy=Math.max(2.4,Ut),this.dropHeadgearOnKnockdown(e,R*2,3.6,D*2),L&&this.sfxQueue.push({kind:"hitCounter",...bt}),this.triggerKo(t,e);return}this.sfxQueue.push({kind:L?"hitCounter":nt?"hitHeavy":"hitLight",...bt});const Gt=H||Y||((l==null?void 0:l.kdE)??!1)||O>=30;if(Gt&&p==="low"&&!H&&!Y)e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.y=0,e.vy=0,e.vx=R*(wt*.55),e.vz=D*(wt*.55),this.dropHeadgearOnKnockdown(e,R*1.4,3.2,D*1.4);else if(Gt)e.state="juggle",e.stateFrame=0,e.juggleCount=H?e.juggleCount+1:1,e.vy=Math.max(1.8,Ut),e.vx=R*Mt,e.vz=D*Mt,e.y<.08&&(e.y=.08);else{const rt=Math.sqrt(2*N/(60*W))*30;e.state="hitstun",e.stateFrame=0,e.stunFrames=(Math.floor(O*4/10)+2)*2,e.hitstunLow=p==="low",e.vx=R*rt,e.vz=D*rt}}startSynchronizedThrow(t,e,i="throw"){const n=ul(t.fighterId,i),a=n.meta,r=e.x-t.x,o=e.z-t.z,c=r*r+o*o>4e-4?Math.atan2(r,o):t.facingYaw;t.state="throw_exec",t.stateFrame=0,t.moveId=null,t.moveFrame=0,t.bufferedChain=null,t.activeThrowSlot=i,t.y=0,t.vx=0,t.vy=0,t.vz=0,t.facingYaw=c,t.comboCount=1,t.comboTimer=a.total30*2+20,e.state="thrown",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.bufferedChain=null,e.throwAttackerId=t.fighterId,e.activeThrowSlot=i,e.x=t.x,e.z=t.z,e.y=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=c,e.juggleCount=0;const h=t.fighterId.replace(/-2p$/,""),u=i==="throwBF"&&(h==="wolf"||h==="dural")?"GIANT SWING!":i==="throwBF"&&h==="jeffry"?"SPLASH MOUNTAIN!":i==="throwB"&&h==="kage"?"TENFOOT TOSS!":"THROW!";t.slot===0?(this.calloutP1=u,this.calloutTimerP1=72):(this.calloutP2=u,this.calloutTimerP2=72);const d=this.motionCatalog?n.atk.bank===1?this.motionCatalog.bank1.get(n.atk.id):this.motionCatalog.bank2.get(n.atk.id):void 0,l=this.motionCatalog?n.def.bank===1?this.motionCatalog.bank1.get(n.def.id):this.motionCatalog.bank2.get(n.def.id):void 0;this.activeThrow={attackerSlot:t.slot,defenderSlot:e.slot,attackerId:t.fighterId,throwSlot:i,originX:t.x,originZ:t.z,yaw:c,frame:0,duration60:Math.max(30,a.total30*2),slam60:Math.max(10,Math.min(a.total30*2-4,a.slam30*2)),slamDone:!1,extraHit60:a.extraHit30?a.extraHit30*2:-1,extraHitDone:!1,atkEnd:a.atkEnd,defEnd:a.defEnd,defEndKdYawOffset:a.defEndKdYawOffset,atkEndsGrounded:a.atkEndsGrounded,damage:a.damage,atkClip:d,defClip:l,firstOutSlot:-1};const p=this.getV60MoveVoiceRow(t.fighterId,i);this.sfxQueue.push({kind:"throw",fighterId:p!==void 0?t.fighterId:void 0,voiceRow:p})}stepActiveThrow(){const t=this.activeThrow;if(!t)return;const e=t.attackerSlot===0?this.p1:this.p2,i=t.defenderSlot===0?this.p1:this.p2;t.frame++,e.stateFrame=t.frame,i.stateFrame=t.frame,e.x=t.originX,e.z=t.originZ,e.facingYaw=t.yaw,i.x=t.originX,i.z=t.originZ,i.facingYaw=t.yaw;const n=Math.cos(t.yaw),a=Math.sin(t.yaw),r=(b,_)=>[t.originX+-b*n+_*a,t.originZ+b*a+_*n],o=this.ringHalfExtent,c=(b,_)=>this.ringOutEnabled&&(Math.abs(b)>o||Math.abs(_)>o);let h=t.originX,u=1,d=t.originZ,l=t.originX,p=1,m=t.originZ,v=!1;if(t.atkClip&&t.defClip){v=!0;const b=t.frame*.5,[_,R,D]=this.sampleClipRootXYZ(t.atkClip,b),[L,H,Y]=this.sampleClipRootXYZ(t.defClip,b);if([h,d]=r(_,D),[l,m]=r(L,Y),u=R,p=H,t.firstOutSlot===-1&&this.ringOutEnabled&&t.frame>=t.slam60-4){const O=c(h,d)&&u<=.55,K=c(l,m)&&p<=.55;if(O&&!K)t.firstOutSlot=e.slot;else if(K&&!O)t.firstOutSlot=i.slot;else if(O&&K){const V=Math.max(Math.abs(h),Math.abs(d)),at=Math.max(Math.abs(l),Math.abs(m));t.firstOutSlot=V>=at?e.slot:i.slot}}}if(!t.slamDone&&t.frame>=t.slam60){t.slamDone=!0;const[b,_]=v?[l,m]:r(t.defEnd[0],t.defEnd[1]),[R,D]=v?[h,d]:r(t.atkEnd[0],t.atkEnd[1]),L=c(b,_),H=t.atkEndsGrounded&&c(R,D);if(!L&&!H){const K=t.extraHit60>0?Math.round(t.damage*.55):t.damage;i.hp=Math.max(0,i.hp-K),this.cameraShake=.14,this.sfxQueue.push({kind:"throwSlam",fighterId:i.fighterId})}else if(!L){const K=t.extraHit60>0?Math.round(t.damage*.55):t.damage;i.hp=Math.max(0,i.hp-K)}const Y=Math.sin(t.yaw),O=Math.cos(t.yaw);this.dropHeadgearOnKnockdown(i,Y*2.4,4.4,O*2.4)}if(t.extraHit60>0&&!t.extraHitDone&&t.frame>=t.extraHit60&&(t.extraHitDone=!0,i.hp>0)){const b=t.damage-Math.round(t.damage*.55);i.hp=Math.max(0,i.hp-b),this.cameraShake=.12,this.sfxQueue.push({kind:"hitHeavy",damage:b,isKick:!1,defenderIsDural:i.fighterId.startsWith("dural")})}const g=this.ringOutEnabled&&t.slamDone&&t.frame>=t.slam60+2&&v&&(c(h,d)&&u<=.45||c(l,m)&&p<=.45);if(t.frame<t.duration60&&!g)return;const[f,M]=g?[h,d]:r(t.atkEnd[0],t.atkEnd[1]),[y,x]=g?[l,m]:r(t.defEnd[0],t.defEnd[1]);if(this.ringOutEnabled)e.x=f,e.z=M;else{const b=this.ringHalfExtent-.18;e.x=Math.max(-b,Math.min(b,f)),e.z=Math.max(-b,Math.min(b,M))}i.x=y,i.z=x;const A=i.x-e.x,S=i.z-e.z;A*A+S*S>.002&&(e.facingYaw=Math.atan2(A,S)),i.facingYaw=t.yaw+t.defEndKdYawOffset,this.activeThrow=null,e.activeThrowSlot=void 0,i.throwAttackerId=void 0,i.activeThrowSlot=void 0;const k=c(e.x,e.z),P=c(i.x,i.z);if(k||P){let b,_;if(k&&!P)b=e,_=i;else if(P&&!k)b=i,_=e;else if(t.firstOutSlot===e.slot)b=e,_=i;else if(t.firstOutSlot===i.slot)b=i,_=e;else{const L=Math.max(Math.abs(e.x),Math.abs(e.z)),H=Math.max(Math.abs(i.x),Math.abs(i.z));b=L>=H?e:i,_=b===e?i:e}const R=Math.abs(b.x)>=Math.abs(b.z)?Math.sign(b.x):0,D=Math.abs(b.z)>Math.abs(b.x)?Math.sign(b.z):0;if(b.state="ringout",b.stateFrame=0,b.ringoutKind="air",b.postThrowDown=!0,b.airLandBounce=!1,R!==0&&Math.abs(b.x)<o+.45&&(b.x=R*(o+.45)),D!==0&&Math.abs(b.z)<o+.45&&(b.z=D*(o+.45)),b.y=Math.max(.02,g?Math.max(.02,(b===e?u:p)-.12):.02),b.vx=R*2.2,b.vz=D*2.2,b.vy=-1.2,_.state=_===i?"knockdown":t.atkEndsGrounded?"getup":"idle",_.stateFrame=0,_.postThrowDown=_===i,c(_.x,_.z)){const L=Math.abs(_.x)>=Math.abs(_.z)?Math.sign(_.x):0,H=Math.abs(_.z)>Math.abs(_.x)?Math.sign(_.z):0;_.y=.04,_.vy=-1,_.vx=L*1.4,_.vz=H*1.4}else _.y=0,_.vy=0,_.vx=0,_.vz=0;_.wins++,this.roundWinnerSlot=_.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ringout",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.bannerTitle="RING OUT",this.bannerSub="",this.cameraShake=0,this.sfxQueue.push({kind:"ringOut"});return}if(e.state=t.atkEndsGrounded?"getup":"idle",e.stateFrame=0,i.hp<=0){i.state="ko",i.stateFrame=0,i.postThrowDown=!0,this.triggerKo(e,i,!0);return}i.state="knockdown",i.stateFrame=0,i.postThrowDown=!0,i.downHitTaken=!1}dropHeadgearOnKnockdown(t,e,i,n){if(t.hatKnockedOff)return;t.hatKnockedOff=!0;const a=Math.random()>.5?1:-1;t.hatKnockImpulse=[e+a*(.9+Math.random()*.7),i+Math.random()*1.1,n-a*(.8+Math.random()*.7)]}triggerKo(t,e,i=!1){t.wins++,this.roundWinnerSlot=t.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.hitstopFrames=0,this.cameraShake=i?.04:.12;const n=t.hp===t.maxHp;this.bannerTitle=n?"EXCELLENT":"K.O.",this.bannerSub="",this.sfxQueue.push({kind:"ko",isExcellent:n,fromThrow:i})}resolveTimeOver(){this.phase="round_end",this.phaseFrame=0,this.roundVictoryTriggered=!1,this.roundEndCause="timeover",this.replayDone=!0;const t=this.p1.hp>=this.p2.hp?this.p1:this.p2;t.wins++,this.roundWinnerSlot=t.slot,t.state="victory",t.stateFrame=0,this.roundVictoryTriggered=!0,this.bannerTitle="TIME OVER",this.bannerSub="",this.sfxQueue.push({kind:"timeOver"}),this.sfxQueue.push({kind:"victory",fighterId:t.fighterId,victoryVariant:t.victoryVariant})}computeAttractP1Input(){return{...this.computeCpuInput(this.p1,this.p2)}}computeCpuInput(t,e){const i=this.aiInput;i.forward=!1,i.back=!1,i.up=!1,i.down=!1,i.p=!1,i.k=!1,i.g=!1,i.pPressed=!1,i.kPressed=!1,i.gPressed=!1,i.throwPressed=!1,i.pkPressed=!1,i.kgPressed=!1,i.dashFwdPressed=!1,i.backstepPressed=!1;const n=e.x-t.x,a=e.z-t.z,r=Math.hypot(n,a),o=u1(t.fighterId),c=this.difficulty==="easy"?.2:this.difficulty==="normal"?.52:.78,h=this.difficulty==="easy"?.04:this.difficulty==="normal"?.09:.14,u=this.difficulty==="easy"?.4:this.difficulty==="normal"?.78:.94,d=Math.min(.95,c*o.guardMult),l=Math.min(.32,h*o.aggroMult),p=Math.min(.98,u*o.comboMult);if(t.state==="attack"&&t.moveId&&(t.moveId==="p1"||t.moveId==="p2"||t.moveId==="p3"||t.moveId==="k"||t.moveId==="ppbp")){const v=Bn(t.fighterId,t.moveId);if(t.moveFrame>=v.chain60-4&&t.moveFrame<=v.chain60+2&&r<2.1&&Math.random()<p){const g=us(t.fighterId,t.moveId,"p",{down:!1,back:!1}),f=us(t.fighterId,t.moveId,"k",{down:!1,back:!1});if(g&&f)return Math.random()<.56?i.pPressed=!0:i.kPressed=!0,i;if(g)return i.pPressed=!0,i;if(f)return i.kPressed=!0,t.moveId==="p3"&&Math.random()<.45&&(i.down=!0),i}}if(t.state!=="jump"&&e.state==="juggle"&&r<2&&e.y>.2&&e.y<1.75&&Math.random()<p*.28)return i.pPressed=!0,i;if(this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken&&t.state!=="attack"&&t.state!=="knockdown"&&t.state!=="getup"&&r<4.6){if(t.state==="jump"&&t.stateFrame>=6&&t.stateFrame<=18)return i.up=!0,i.p=!0,i.pPressed=!0,i;const v=Math.min(.92,(this.difficulty==="easy"?.16:this.difficulty==="normal"?.36:.58)*o.pounceMult);if(t.state!=="jump"&&Math.random()<v)return Math.random()<.85?i.up=!0:(i.up=!0,i.p=!0,i.pPressed=!0),i}if(e.state==="attack"&&e.moveId&&r<2.15){const v=qe[e.moveId];this.aiActionTimer<=0&&Math.random()<d&&(this.aiAction=v.hitLevel==="low"?"crouch_guard":"guard",this.aiActionTimer=14+Math.floor(Math.random()*10))}if(this.aiActionTimer>0){if(this.aiActionTimer--,this.aiAction==="guard")return i.g=!0,i;if(this.aiAction==="crouch_guard")return i.g=!0,i.down=!0,i}const m=Math.abs(t.x)>this.ringHalfExtent-.85||Math.abs(t.z)>this.ringHalfExtent-.85;if(this.aiDecisionCooldown>0&&this.aiDecisionCooldown--,this.aiDecisionCooldown===0&&r<2.25&&Math.random()<l){const v=Math.random(),g=e.state==="idle"||e.state==="walk_fwd"||e.state==="walk_back"||e.state==="guard_high"||e.state==="guard_low",f=e.state==="guard_high"||e.state==="guard_low"?o.guardBreakThrowWeight:o.throwWeight;if(r<1.18&&g&&v<f){const y=Math.random();o.commandThrowOnly?y<.5?i.forward=!0:i.back=!0:y<.4?i.forward=!0:y<.72&&(i.back=!0),i.throwPressed=!0}else{const y=Math.random(),x=o.jabWeight,A=x+o.sigStrikeWeight,S=A+o.specialWeight,k=S+o.lowWeight;if(y<x)i.pPressed=!0;else if(y<A){const P=Math.random();P<.34?(i.back=!0,i.pPressed=!0):P<.67?(i.forward=!0,i.pPressed=!0):(i.forward=!0,i.kPressed=!0)}else y<S?Math.random()<.55?i.pkPressed=!0:i.kgPressed=!0:y<k?(i.down=!0,i.kPressed=!0):(i.back=!0,i.kPressed=!0)}const M=this.difficulty==="easy"?22:this.difficulty==="normal"?12:7;return this.aiDecisionCooldown=Math.max(4,Math.round(M*o.idleTimeoutScale)),i}return this.aiActionTimer<=0&&(r>o.preferRange+.25?(this.aiAction="approach",this.aiActionTimer=18+Math.floor(Math.random()*16)):r<o.preferRange-.5&&!m&&Math.random()<.35?(this.aiAction="retreat",this.aiActionTimer=12+Math.floor(Math.random()*10)):(this.aiAction=Math.random()<.5?"approach":"idle",this.aiActionTimer=10+Math.floor(Math.random()*14))),this.aiAction==="approach"?(i.forward=!0,r>2.8&&Math.random()<.04&&(i.dashFwdPressed=!0)):this.aiAction==="retreat"&&!m&&(i.back=!0),i}snapFighterForReplay(t){return{x:t.x,y:t.y,z:t.z,facingYaw:t.facingYaw,state:t.state,stateFrame:t.stateFrame,moveId:t.moveId,moveFrame:t.moveFrame,hitstunLow:t.hitstunLow,postThrowDown:t.postThrowDown,airLandBounce:t.airLandBounce,getupKind:t.getupKind,ringoutKind:t.ringoutKind,jumpAttackKind:t.jumpAttackKind,p1IsFar:t.p1IsFar,guardBlockClipId:t.guardBlockClipId,guardBlockFrames:t.guardBlockFrames,guardBlockTotal:t.guardBlockTotal,throwAttackerId:t.throwAttackerId,activeThrowSlot:t.activeThrowSlot,victoryVariant:t.victoryVariant,hatKnockedOff:t.hatKnockedOff}}recordReplayFrame(){if(!this.replayEnabled||this.autoTestLongDown)return;const t=[];for(let e=this.frameSfxStartIdx;e<this.sfxQueue.length;e++){const i=this.sfxQueue[e];i.kind!=="roundStart"&&i.kind!=="roundGo"&&i.kind!=="victory"&&t.push({...i})}this.replayRing.push({p1:this.snapFighterForReplay(this.p1),p2:this.snapFighterForReplay(this.p2),cameraShake:this.cameraShake,sfx:t}),this.replayRing.length>180&&this.replayRing.shift()}applyReplaySnap(t,e,i,n,a){t.fighterId=e.fighterId,t.name=e.name,t.x=i.x+(n.x-i.x)*a,t.y=i.y+(n.y-i.y)*a,t.z=i.z+(n.z-i.z)*a;let r=n.facingYaw-i.facingYaw;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;t.facingYaw=i.facingYaw+r*a,t.state=i.state,t.stateFrame=i.stateFrame,t.moveId=i.moveId,t.moveFrame=i.moveFrame,t.hitstunLow=i.hitstunLow,t.postThrowDown=i.postThrowDown,t.airLandBounce=i.airLandBounce,t.getupKind=i.getupKind??"normal",t.ringoutKind=i.ringoutKind,t.jumpAttackKind=i.jumpAttackKind,t.p1IsFar=i.p1IsFar,t.guardBlockClipId=i.guardBlockClipId??0,t.guardBlockFrames=i.guardBlockFrames??0,t.guardBlockTotal=i.guardBlockTotal??0,t.throwAttackerId=i.throwAttackerId,t.activeThrowSlot=i.activeThrowSlot,t.victoryVariant=i.victoryVariant;const o=t.hatKnockedOff;t.hatKnockedOff=i.hatKnockedOff,t.hatKnockImpulse=!o&&i.hatKnockedOff?[.8,2.2,.7]:null}getRenderFrame(){if(this.phase==="replay"&&this.replayClip.length>0){const t=this.replayClip.length-1,e=Math.min(t,this.replaySubTick),i=this.replayClip[e];return this.applyReplaySnap(this.replayP1,this.p1,i.p1,i.p1,0),this.applyReplaySnap(this.replayP2,this.p2,i.p2,i.p2,0),{p1:this.replayP1,p2:this.replayP2,phase:"replay",cameraShake:i.cameraShake*.5,replayProgress:t>0?Math.min(1,e/t):1,replayWinnerSlot:this.roundWinnerSlot}}return{p1:this.p1,p2:this.p2,phase:this.phase,cameraShake:this.cameraShake,replayProgress:0,replayWinnerSlot:this.roundWinnerSlot,introProgress:this.phase==="intro"?Math.min(1,this.phaseFrame/60):1}}getHudSnapshot(){const t=Math.floor(this.timerFrames/60),e=Math.floor(this.timerFrames%60/60*100);return{phase:this.phase,roundNumber:this.roundNumber,roundsToWin:za,timerSec:t,timerCentis:e,timerUnlimited:this.roundTimeLimitFrames===0,isReplay:this.phase==="replay",bannerTitle:this.bannerTitle,bannerSub:this.bannerSub,calloutP1:this.calloutP1,calloutP2:this.calloutP2,p1:{name:this.p1.name,hp:this.p1.hp,trailHp:this.p1.trailHp,maxHp:this.p1.maxHp,wins:this.p1.wins,combo:this.p1.comboCount,state:this.p1.state,lastMove:this.p1.lastMoveLabel},p2:{name:this.p2.name,hp:this.p2.hp,trailHp:this.p2.trailHp,maxHp:this.p2.maxHp,wins:this.p2.wins,combo:this.p2.comboCount,state:this.p2.state,lastMove:this.p2.lastMoveLabel},winnerSlot:this.winnerSlot}}};E(si,"V60_TURN_NORMAL_60HZ",1820/65536*Math.PI*2*.5),E(si,"V60_TURN_TRACK_60HZ",364/65536*Math.PI*2*.5),E(si,"V60_TRACK_CONE_RAD",10920/65536*Math.PI*2),E(si,"V60_MOVE_VOICE_ROW",{akira:{bp:4,dfP:1,dashP:1,throw:0,throwB:0,throwBF:0,pounce:1},pai:{pppk:4,throw:0,throwF:0,throwB:0,throwBF:0,pounce:1},lau:{pppk:4,throw:0,throwB:0,throwBF:0,pounce:1},wolf:{bp:4,throw:2,throwF:0,throwB:2,throwBF:0,pounce:1},jeffry:{throwF:0,throwB:0,throwBF:0,pounce:4},kage:{throw:0,throwF:0,throwB:2,throwBF:0,pounce:4},sarah:{p1:1,dashP:1,throw:0,throwF:0,pounce:1},jacky:{throw:0,throwF:0,pounce:1},dural:{}}),E(si,"V60_MOVE_HIT_SFX_IDX",{akira:{bp:2,dfP:1,dashP:3,jk:5},pai:{somersault:9,pppk:4,jk:5},lau:{pppk:4,jk:5},wolf:{jk:5},jeffry:{jk:5},kage:{jk:5},sarah:{bp:10,somersault:9,jk:5},jacky:{bp:10,somersault:9,jk:5},dural:{dfP:1,sigPK:2,somersault:9,jk:5}}),E(si,"V60_POUNCE_208_278",{akira:{shortDmg:20,highDmg:20,shortHit30:5,highHit30:5,shortDur30:36,highDur30:36,highG669:1,high170A:20,highOffX1702:0,highOffZ1706:.6},pai:{shortDmg:30,highDmg:40,shortHit30:7,highHit30:7,shortDur30:41,highDur30:41,highG669:2,high170A:18,highOffX1702:0,highOffZ1706:.14},lau:{shortDmg:30,highDmg:25,shortHit30:11,highHit30:11,shortDur30:35,highDur30:35,highG669:1,high170A:22,highOffX1702:0,highOffZ1706:.15},wolf:{shortDmg:30,highDmg:40,shortHit30:24,highHit30:24,shortDur30:37,highDur30:37,highG669:3,high170A:20,highOffX1702:.5,highOffZ1706:.26},jeffry:{shortDmg:30,highDmg:40,shortHit30:20,highHit30:18,shortDur30:56,highDur30:50,highG669:1,high170A:25,highOffX1702:0,highOffZ1706:.32},kage:{shortDmg:40,highDmg:30,shortHit30:21,highHit30:7,shortDur30:45,highDur30:65,highG669:1,high170A:26,highOffX1702:0,highOffZ1706:0},sarah:{shortDmg:30,highDmg:40,shortHit30:28,highHit30:28,shortDur30:43,highDur30:43,highG669:2,high170A:20,highOffX1702:.26,highOffZ1706:.25},jacky:{shortDmg:30,highDmg:40,shortHit30:28,highHit30:28,shortDur30:43,highDur30:43,highG669:2,high170A:20,highOffX1702:.26,highOffZ1706:.25},dural:{shortDmg:30,highDmg:30,shortHit30:7,highHit30:7,shortDur30:65,highDur30:65,highG669:1,high170A:26,highOffX1702:0,highOffZ1706:0}});let pl=si;const Va=350,Ka=.28,fl=.35;function ui(s,t,e=fl){const i=s[t];return i?!!i.pressed||typeof i.value=="number"&&i.value>=e:!1}function uo(s){if(!s||!s.connected)return{left:!1,right:!1,up:!1,down:!1,p:!1,k:!1,g:!1,thr:!1,pk:!1,kg:!1,start:!1,select:!1,anyButton:!1};const t=s.buttons??[],e=s.axes??[],i=e[0]??0,n=e[1]??0;let a=i<-Ka||ui(t,14,.5),r=i>Ka||ui(t,15,.5),o=n<-Ka||ui(t,12,.5),c=n>Ka||ui(t,13,.5);if(s.mapping!=="standard"){if(e.length>=8){const _=e[6]??0,R=e[7]??0;_<-.5&&(a=!0),_>.5&&(r=!0),R<-.5&&(o=!0),R>.5&&(c=!0)}if(e.length>=10){const _=e[9];typeof _=="number"&&_>=-1.05&&_<=1.05&&((_<-.57||_>.86)&&(o=!0),_>-.86&&_<0&&(r=!0),_>-.28&&_<.57&&(c=!0),_>.28&&_<=1.05&&(a=!0))}}const h=ui(t,0,.5),u=ui(t,1,.5),d=ui(t,2,.5),l=ui(t,3,.5),p=ui(t,4,.5),m=ui(t,5,.5),v=ui(t,6,fl),g=ui(t,7,fl),f=ui(t,8,.5),M=ui(t,9,.5),y=d,x=u||l,A=h||p;return{left:a,right:r,up:o,down:c,p:y,k:x,g:A,thr:m||y&&A,pk:g||y&&x,kg:v||x&&A,start:M,select:f,anyButton:h||u||d||l||p||m||v||g||M||f}}class _1{constructor(){E(this,"keys",new Set);E(this,"stickPointerId",null);E(this,"stickDirs",{left:!1,right:!1,up:!1,down:!1});E(this,"stickBallEl",null);E(this,"stickShaftEl",null);E(this,"stickGateEl",null);E(this,"stickDirDotMap",new Map);E(this,"padRectsDirty",!0);E(this,"cachedStickRect",null);E(this,"cachedActionRects",[]);E(this,"stickVisualDirty",!1);E(this,"pendingStickActive",!1);E(this,"pendingStickDx",0);E(this,"pendingStickDy",0);E(this,"pendingStickDirTag","");E(this,"lastStickActive",!1);E(this,"lastStickDx",9999);E(this,"lastStickDy",9999);E(this,"lastStickDirTag","");E(this,"lastRenderedBtn",{p:!1,k:!1,g:!1,throw:!1});E(this,"visualRafId",0);E(this,"actionPointers",new Map);E(this,"actionButtonsEl",[]);E(this,"activeActions",{p:!1,k:!1,g:!1,throw:!1});E(this,"extBtnHold",{p:0,k:0,g:0,throw:0});E(this,"extDirHoldFrames",0);E(this,"extLastDir",{dx:0,dy:0,tag:""});E(this,"editMode",!1);E(this,"p1Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});E(this,"p2Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});E(this,"p1LastFwdTap",0);E(this,"p1LastBackTap",0);E(this,"p2LastFwdTap",0);E(this,"p2LastBackTap",0);E(this,"p1Out",ln());E(this,"p2Out",ln());E(this,"enabled",!1);E(this,"local2p",!1);E(this,"rematchCallback",null);E(this,"pauseCallback",null);E(this,"gamepadChangeCallback",null);E(this,"gamepadAnyPressCallback",null);E(this,"prevGpStart",!1);E(this,"prevGpAny",!1);E(this,"lastGpCount",-1);E(this,"lastGpLabel","");E(this,"gpIdleProbeTick",0);E(this,"onWindowLayoutChanged",()=>{this.padRectsDirty=!0});E(this,"onGamepadStatusChanged",()=>{this.refreshGamepadStatus()});E(this,"onKeyDown",t=>{if(!this.enabled||t.target instanceof HTMLInputElement||t.target instanceof HTMLSelectElement)return;const e=t.code;if((e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Space")&&t.preventDefault(),e==="Enter"&&this.rematchCallback){this.rematchCallback();return}this.keys.add(e)});E(this,"onKeyUp",t=>{this.keys.delete(t.code)});E(this,"onBlur",()=>{this.keys.clear(),this.clearTouchState()});E(this,"onGlobalPointerMove",t=>{if(this.editMode)return;if(this.stickPointerId===t.pointerId){this.updateStickFromPoint(t.clientX,t.clientY);return}const e=this.actionPointers.get(t.pointerId);e&&(e.x=t.clientX,e.y=t.clientY,this.recomputeActionButtons())});E(this,"onGlobalPointerEnd",t=>{this.stickPointerId===t.pointerId&&(this.stickPointerId=null,this.resetStickVisual()),this.actionPointers.delete(t.pointerId)&&this.recomputeActionButtons()});window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),window.addEventListener("pointermove",this.onGlobalPointerMove,{passive:!0}),window.addEventListener("pointerup",this.onGlobalPointerEnd,{passive:!0}),window.addEventListener("pointercancel",this.onGlobalPointerEnd,{passive:!0}),window.addEventListener("resize",this.onWindowLayoutChanged,{passive:!0}),window.addEventListener("gamepadconnected",this.onGamepadStatusChanged),window.addEventListener("gamepaddisconnected",this.onGamepadStatusChanged)}invalidatePadRects(){this.padRectsDirty=!0}ensurePadRects(){if(!this.padRectsDirty)return;this.padRectsDirty=!1;const t=this.stickGateEl;if(t){const e=t.getBoundingClientRect(),i=t.offsetWidth||146;e.width>4&&(this.cachedStickRect={cx:e.left+e.width*.5,cy:e.top+e.height*.5,radius:Math.max(24,e.width*.5),scaleX:Math.max(.25,e.width/Math.max(1,i)),localRadius:Math.max(24,i*.5)})}this.cachedActionRects=[];for(let e=0;e<this.actionButtonsEl.length;e++){const i=this.actionButtonsEl[e],n=i.getBoundingClientRect();if(n.width<=0||n.height<=0)continue;const a=i.classList.contains("round"),r=n.left+n.width*.5,o=n.top+n.height*.5,c=Math.max(n.width,n.height)*.5+8;this.cachedActionRects.push({el:i,name:i.dataset.vbtn,isRound:a,cx:r,cy:o,r2:c*c,left:n.left-4,right:n.right+4,top:n.top-4,bottom:n.bottom+4})}}onPauseShortcut(t){this.pauseCallback=t}onGamepadChange(t){this.gamepadChangeCallback=t,this.refreshGamepadStatus()}onGamepadAnyPress(t){this.gamepadAnyPressCallback=t}getConnectedGamepads(t=!1){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return[];if(!t&&this.lastGpCount===0&&(this.gpIdleProbeTick=(this.gpIdleProbeTick+1)%60,this.gpIdleProbeTick!==0))return[];const e=navigator.getGamepads(),i=[];if(!e)return i;for(let n=0;n<e.length;n++){const a=e[n];a&&a.connected&&i.push(a)}return i}formatGamepadLabel(t){if(!t)return"";const e=(t.id||"").toLowerCase();return e.includes("xbox")||e.includes("xinput")||e.includes("045e")?"Xbox":e.includes("dualsense")||e.includes("dualshock")||e.includes("054c")||e.includes("playstation")?"PS":e.includes("nintendo")||e.includes("pro controller")||e.includes("joy-con")||e.includes("057e")?"Switch":e.includes("8bitdo")?"8BitDo":"Gamepad"}refreshGamepadStatus(){var n;const t=this.getConnectedGamepads(!0),e=t.length,i=this.formatGamepadLabel(t[0]);(e!==this.lastGpCount||i!==this.lastGpLabel)&&(this.lastGpCount=e,this.lastGpLabel=i,(n=this.gamepadChangeCallback)==null||n.call(this,e,i))}pollGamepadSystem(){const t=this.getConnectedGamepads(),e=t.length;e!==this.lastGpCount&&this.refreshGamepadStatus();let i=!1,n=!1;for(const o of t){const c=uo(o);c.start&&(i=!0),c.anyButton&&(n=!0)}const a=i&&!this.prevGpStart,r=n&&!this.prevGpAny;return this.prevGpStart=i,this.prevGpAny=n,r&&this.gamepadAnyPressCallback&&this.gamepadAnyPressCallback(),a&&this.enabled&&(this.rematchCallback&&this.rematchCallback(),this.pauseCallback&&this.pauseCallback()),{startPressed:a,anyPressed:r,count:e}}setEnabled(t){this.enabled=t,t||(this.keys.clear(),this.clearTouchState())}setEditMode(t){this.editMode=t,t&&this.clearTouchState()}setLocal2P(t){this.local2p=t}onRematchShortcut(t){this.rematchCallback=t}bindVirtualPad(t){const e=t.querySelector("#vpad-stick-zone");this.stickGateEl=t.querySelector("#vpad-stick-gate"),this.stickBallEl=t.querySelector("#vpad-stick-ball"),this.stickShaftEl=t.querySelector("#vpad-stick-shaft"),this.stickDirDotMap.clear(),t.querySelectorAll("[data-stick-dir]").forEach(n=>{const a=n.dataset.stickDir;a&&this.stickDirDotMap.set(a,n)});const i=t.querySelectorAll("[data-vpad-btn-zone]");this.actionButtonsEl=Array.from(t.querySelectorAll("[data-vbtn]")),this.padRectsDirty=!0,e&&e.addEventListener("pointerdown",n=>{var a;this.editMode||(a=n.target)!=null&&a.closest(".vpad-resize-handle")||this.stickPointerId===null&&(this.ensurePadRects(),this.stickPointerId=n.pointerId,this.updateStickFromPoint(n.clientX,n.clientY))},{passive:!0}),i.forEach(n=>{n.addEventListener("pointerdown",a=>{var r;this.editMode||(r=a.target)!=null&&r.closest(".vpad-resize-handle")||(this.ensurePadRects(),this.actionPointers.set(a.pointerId,{x:a.clientX,y:a.clientY}),this.recomputeActionButtons())},{passive:!0})})}scheduleStickVisualFlush(){this.visualRafId===0&&(this.visualRafId=window.requestAnimationFrame(()=>{this.visualRafId=0,this.flushStickVisual()}))}flushStickVisual(){var a,r;if(!this.stickVisualDirty)return;this.stickVisualDirty=!1;const t=this.pendingStickActive,e=Math.round(this.pendingStickDx*2)*.5,i=Math.round(this.pendingStickDy*2)*.5,n=this.pendingStickDirTag;if(this.stickBallEl&&(t!==this.lastStickActive&&(this.stickBallEl.classList.toggle("active",t),this.lastStickActive=t),(e!==this.lastStickDx||i!==this.lastStickDy)&&(this.stickBallEl.style.transform=e===0&&i===0?"translate3d(-50%, -50%, 0)":`translate3d(calc(-50% + ${e}px), calc(-50% + ${i}px), 0)`)),this.stickShaftEl&&(e!==this.lastStickDx||i!==this.lastStickDy)){const o=Math.hypot(e,i);if(o>2){const c=Math.atan2(i,e)*180/Math.PI;this.stickShaftEl.style.transform=`translate3d(0, -50%, 0) rotate(${c.toFixed(1)}deg) scaleX(${o.toFixed(1)})`,this.stickShaftEl.style.opacity="1"}else this.stickShaftEl.style.opacity="0"}this.lastStickDx=e,this.lastStickDy=i,n!==this.lastStickDirTag&&(this.lastStickDirTag&&((a=this.stickDirDotMap.get(this.lastStickDirTag))==null||a.classList.remove("lit")),n&&((r=this.stickDirDotMap.get(n))==null||r.classList.add("lit")),this.lastStickDirTag=n)}setButtonVisuals(t,e,i,n){const a=this.lastRenderedBtn;if(!(a.p===t&&a.k===e&&a.g===i&&a.throw===n)){a.p=t,a.k=e,a.g=i,a.throw=n;for(let r=0;r<this.actionButtonsEl.length;r++){const o=this.actionButtonsEl[r],c=o.dataset.vbtn,h=c==="p"?t:c==="k"?e:c==="g"?i:n;o.classList.toggle("pressed",h)}}}updateStickFromPoint(t,e){this.ensurePadRects();const i=this.cachedStickRect;if(!i)return;const n=i.radius*.72,a=t-i.cx,r=e-i.cy,o=Math.hypot(a,r),c=Math.min(o,n),h=o>.001?a/o:0,u=o>.001?r/o:0,d=n*.19;let l=!1,p=!1,m=!1,v=!1,g="";if(o>=d){const f=Math.atan2(r,a)*180/Math.PI;f>=-22.5&&f<22.5?(p=!0,g="e"):f>=22.5&&f<67.5?(p=!0,v=!0,g="se"):f>=67.5&&f<112.5?(v=!0,g="s"):f>=112.5&&f<157.5?(l=!0,v=!0,g="sw"):f>=157.5||f<-157.5?(l=!0,g="w"):f>=-157.5&&f<-112.5?(l=!0,m=!0,g="nw"):f>=-112.5&&f<-67.5?(m=!0,g="n"):(p=!0,m=!0,g="ne")}this.stickDirs.left=l,this.stickDirs.right=p,this.stickDirs.up=m,this.stickDirs.down=v,this.pendingStickActive=!0,this.pendingStickDx=h*c/i.scaleX,this.pendingStickDy=u*c/i.scaleX,this.pendingStickDirTag=g,this.stickVisualDirty=!0,this.scheduleStickVisualFlush()}resetStickVisual(){this.stickDirs.left=!1,this.stickDirs.right=!1,this.stickDirs.up=!1,this.stickDirs.down=!1,this.pendingStickActive=!1,this.pendingStickDx=0,this.pendingStickDy=0,this.pendingStickDirTag="",this.stickVisualDirty=!0,this.scheduleStickVisualFlush()}recomputeActionButtons(){let t=!1,e=!1,i=!1,n=!1;if(this.actionPointers.size>0){this.ensurePadRects();const a=this.cachedActionRects;for(const r of this.actionPointers.values())for(let o=0;o<a.length;o++){const c=a[o];let h=!1;if(c.isRound){const u=r.x-c.cx,d=r.y-c.cy;h=u*u+d*d<=c.r2}else h=r.x>=c.left&&r.x<=c.right&&r.y>=c.top&&r.y<=c.bottom;h&&(c.name==="p"?t=!0:c.name==="k"?e=!0:c.name==="g"?i=!0:c.name==="throw"&&(n=!0))}}this.activeActions.p=t,this.activeActions.k=e,this.activeActions.g=i,this.activeActions.throw=n,this.setButtonVisuals(t,e,i,n)}clearTouchState(){this.stickPointerId=null,this.resetStickVisual(),this.actionPointers.clear(),this.recomputeActionButtons()}renderExternalPadState(t,e){var M;const i=e?t.back:t.forward,n=e?t.forward:t.back,a=t.up,r=t.down;let o=(n?1:0)-(i?1:0),c=(r?1:0)-(a?1:0),h="";a&&i?h="nw":a&&n?h="ne":r&&i?h="sw":r&&n?h="se":a?h="n":r?h="s":i?h="w":n&&(h="e"),h?(this.extLastDir={dx:o,dy:c,tag:h},this.extDirHoldFrames=6):this.extDirHoldFrames>0&&(this.extDirHoldFrames--,o=this.extLastDir.dx,c=this.extLastDir.dy,h=this.extLastDir.tag);const d=(((M=this.cachedStickRect)==null?void 0:M.localRadius)??73)*.68,l=Math.hypot(o,c);this.pendingStickActive=l>0,this.pendingStickDx=l>0?o/l*d:0,this.pendingStickDy=l>0?c/l*d:0,this.pendingStickDirTag=h,this.stickVisualDirty=!0,this.flushStickVisual();const p=t.p||t.pPressed,m=t.k||t.kPressed,v=t.g||t.gPressed,g=t.throwPressed||p&&v,f=6;this.extBtnHold.p=p?f:Math.max(0,this.extBtnHold.p-1),this.extBtnHold.k=m?f:Math.max(0,this.extBtnHold.k-1),this.extBtnHold.g=v?f:Math.max(0,this.extBtnHold.g-1),this.extBtnHold.throw=g?f:Math.max(0,this.extBtnHold.throw-1),this.setButtonVisuals(this.extBtnHold.p>0,this.extBtnHold.k>0,this.extBtnHold.g>0,this.extBtnHold.throw>0)}resetExternalPadState(){this.extBtnHold={p:0,k:0,g:0,throw:0},this.extDirHoldFrames=0,this.resetStickVisual(),this.setButtonVisuals(this.activeActions.p,this.activeActions.k,this.activeActions.g,this.activeActions.throw)}sampleP1(t){const e=this.keys,i=this.stickDirs,n=this.activeActions,a=!this.local2p,r=this.getConnectedGamepads(),o=uo(r[0]),c=e.has("KeyA")||a&&e.has("ArrowLeft")||i.left||o.left,h=e.has("KeyD")||a&&e.has("ArrowRight")||i.right||o.right,u=e.has("KeyW")||a&&e.has("ArrowUp")||i.up||o.up,d=e.has("KeyS")||a&&e.has("ArrowDown")||i.down||o.down,l=e.has("KeyJ")||e.has("KeyX")||n.p||o.p,p=e.has("KeyK")||e.has("KeyC")||n.k||o.k,m=e.has("KeyL")||e.has("KeyZ")||n.g||o.g,v=e.has("KeyU")||e.has("Space")||n.throw||o.thr||l&&m,g=e.has("KeyI")||o.pk||l&&p,f=e.has("KeyO")||o.kg||p&&m,M=t?h:c,y=t?c:h,x=performance.now(),A=M&&!this.p1Prev.fwd,S=y&&!this.p1Prev.back;let k=!1;A&&(x-this.p1LastFwdTap<Va&&(k=!0),this.p1LastFwdTap=x);let P=!1;S&&(x-this.p1LastBackTap<Va&&(P=!0),this.p1LastBackTap=x);const b=this.p1Out;return b.forward=M,b.back=y,b.up=u,b.down=d,b.p=l,b.k=p,b.g=m,b.pPressed=l&&!this.p1Prev.p,b.kPressed=p&&!this.p1Prev.k,b.gPressed=m&&!this.p1Prev.g,b.throwPressed=v&&!this.p1Prev.throw,b.pkPressed=g&&!this.p1Prev.pk,b.kgPressed=f&&!this.p1Prev.kg,b.dashFwdPressed=k,b.backstepPressed=P,this.p1Prev.p=l,this.p1Prev.k=p,this.p1Prev.g=m,this.p1Prev.throw=v,this.p1Prev.pk=g,this.p1Prev.kg=f,this.p1Prev.fwd=M,this.p1Prev.back=y,this.stickPointerId===null&&this.actionPointers.size===0&&!this.editMode&&this.renderKeyboardPadState(c,h,u,d,l,p,m,v),b}renderKeyboardPadState(t,e,i,n,a,r,o,c){var M;const h=(e?1:0)-(t?1:0),u=(n?1:0)-(i?1:0);let d="";i&&t?d="nw":i&&e?d="ne":n&&t?d="sw":n&&e?d="se":i?d="n":n?d="s":t?d="w":e&&(d="e");const p=(((M=this.cachedStickRect)==null?void 0:M.localRadius)??73)*.68,m=Math.hypot(h,u),v=m>0?h/m*p:0,g=m>0?u/m*p:0,f=m>0;(f!==this.lastStickActive||Math.round(v*2)*.5!==this.lastStickDx||Math.round(g*2)*.5!==this.lastStickDy||d!==this.lastStickDirTag)&&(this.pendingStickActive=f,this.pendingStickDx=v,this.pendingStickDy=g,this.pendingStickDirTag=d,this.stickVisualDirty=!0,this.flushStickVisual()),this.setButtonVisuals(a,r,o,c)}sampleP2(t){const e=this.keys,i=this.getConnectedGamepads(),n=uo(i[1]),a=e.has("ArrowLeft")||n.left,r=e.has("ArrowRight")||n.right,o=e.has("ArrowUp")||n.up,c=e.has("ArrowDown")||n.down,h=e.has("Numpad1")||e.has("KeyN")||n.p,u=e.has("Numpad2")||e.has("KeyM")||n.k,d=e.has("Numpad3")||e.has("Comma")||n.g,l=e.has("Numpad0")||e.has("Period")||n.thr||h&&d,p=e.has("Numpad4")||n.pk||h&&u,m=e.has("Numpad5")||n.kg||u&&d,v=t?r:a,g=t?a:r,f=performance.now();let M=!1;v&&!this.p2Prev.fwd&&(f-this.p2LastFwdTap<Va&&(M=!0),this.p2LastFwdTap=f);let y=!1;g&&!this.p2Prev.back&&(f-this.p2LastBackTap<Va&&(y=!0),this.p2LastBackTap=f);const x=this.p2Out;return x.forward=v,x.back=g,x.up=o,x.down=c,x.p=h,x.k=u,x.g=d,x.pPressed=h&&!this.p2Prev.p,x.kPressed=u&&!this.p2Prev.k,x.gPressed=d&&!this.p2Prev.g,x.throwPressed=l&&!this.p2Prev.throw,x.pkPressed=p&&!this.p2Prev.pk,x.kgPressed=m&&!this.p2Prev.kg,x.dashFwdPressed=M,x.backstepPressed=y,this.p2Prev.p=h,this.p2Prev.k=u,this.p2Prev.g=d,this.p2Prev.throw=l,this.p2Prev.pk=p,this.p2Prev.kg=m,this.p2Prev.fwd=v,this.p2Prev.back=g,x}dispose(){this.visualRafId!==0&&(window.cancelAnimationFrame(this.visualRafId),this.visualRafId=0),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),window.removeEventListener("pointermove",this.onGlobalPointerMove),window.removeEventListener("pointerup",this.onGlobalPointerEnd),window.removeEventListener("pointercancel",this.onGlobalPointerEnd),window.removeEventListener("resize",this.onWindowLayoutChanged),window.removeEventListener("gamepadconnected",this.onGamepadStatusChanged),window.removeEventListener("gamepaddisconnected",this.onGamepadStatusChanged)}}function y1(s,t){const e=t?s.back:s.forward,i=t?s.forward:s.back;let n="●";s.up&&e?n="↖":s.up&&i?n="↗":s.down&&e?n="↙":s.down&&i?n="↘":s.up?n="↑":s.down?n="↓":e?n="←":i&&(n="→");const a=[];return(s.p||s.pPressed)&&a.push("P"),(s.k||s.kPressed)&&a.push("K"),(s.g||s.gPressed)&&a.push("G"),s.throwPressed&&!(s.p&&s.g)&&a.push("P+G"),{arrow:n,buttons:a}}function M1(s,t){s.forward=t==="F"||t==="UF"||t==="DF",s.back=t==="B"||t==="UB"||t==="DB",s.up=t==="U"||t==="UF"||t==="UB",s.down=t==="D"||t==="DF"||t==="DB"}function w1(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t,i=o=>Bn(e,o).chain60,n=o=>Td(e,o),a=[];a.push({id:"pp",name:"2連パンチ (P-P)",command:"P → P",expectedSeq:["p1","p2"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:26,dir:"N"}]}),a.push({id:"pk",name:"ワンツーキック (P-K)",command:"P → K",expectedSeq:["p1","pk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&a.push({id:"ppp",name:"3連パンチ (P-P-P)",command:"P → P → P",expectedSeq:["p1","p2","p3"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&e!=="wolf"&&e!=="jeffry"&&a.push({id:"ppk",name:"3連コンビネーション (P-P-K)",command:"P → P → K",expectedSeq:["p1","p2","ppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:38,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="kage"||e==="dural")&&a.push({id:"pppk",name:"4連コンボ (P-P-P-K)",command:"P → P → P → K",expectedSeq:["p1","p2","p3","pppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:48,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="dural")&&a.push({id:"pppkLow",name:"4連下段派生 (P-P-P-↓+K)",command:"P → P → P → ↓+K",expectedSeq:["p1","p2","p3","pppkLow"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"D"},{frames:1,dir:"D",k:!0,kTap:!0},{frames:45,dir:"N"}]}),e==="jacky"&&a.push({id:"ppbpK",name:"ビート&スピン (P-P-←+P-K)",command:"P → P → ←+P → K",expectedSeq:["p1","p2","ppbp","ppbpK"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"B"},{frames:1,dir:"B",p:!0,pTap:!0},{frames:Math.max(4,i("ppbp")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:42,dir:"N"}]}),e==="jacky"&&a.push({id:"kk",name:"2連キック (K-K)",command:"K → K",expectedSeq:["k","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",k:!0,kTap:!0},{frames:Math.max(5,i("k")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:36,dir:"N"}]}),e==="sarah"&&a.push({id:"combo-somersault",name:"コンボサマーソルト (P-P-P-←+K)",command:"P → P → P → ←+K",expectedSeq:["p1","p2","p3","somersault"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"B"},{frames:1,dir:"B",k:!0,kTap:!0},{frames:48,dir:"N"}]},{id:"kp",name:"ハイキックストレート (K-P)",command:"K → P",expectedSeq:["k","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",k:!0,kTap:!0},{frames:Math.max(5,i("k")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:34,dir:"N"}]},{id:"fp-k",name:"ダブルジョイントバット (→+P-K)",command:"→+P → K",expectedSeq:["fp","pk"],setup:"close",buildSteps:()=>[{frames:1,dir:"F",p:!0,pTap:!0},{frames:Math.max(5,i("fp")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:38,dir:"N"}]}),hl(e)&&a.push({id:"lowKG",name:n("lowKG"),command:"↓ + K+G",expectedSeq:["lowKG"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,g:!0,kTap:!0,gTap:!0},{frames:48,dir:"N"}]}),vr(e)&&a.push({id:"somersault",name:"サマーソルトキック (↖+K)",command:"↖(後上) + K",expectedSeq:["somersault"],setup:"mid",buildSteps:()=>[{frames:2,dir:"UB",k:!0,kTap:!0},{frames:48,dir:"N"}]}),a.push({id:"fp",name:n("fp"),command:"→ + P",expectedSeq:["fp"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,pTap:!0},{frames:32,dir:"N"}]},{id:"fk",name:n("fk"),command:"→ + K",expectedSeq:["fk"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"cp",name:n("cp"),command:"↓ + P",expectedSeq:["cp"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:28,dir:"N"}]},{id:"ck",name:n("ck"),command:"↓ + K",expectedSeq:["ck"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"dfP",name:n("dfP"),command:e==="akira"?"↘ + P (or ↓→+P)":"↘ + P",expectedSeq:["dfP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",p:!0,pTap:!0},{frames:34,dir:"N"}]},{id:"dfK",name:n("dfK"),command:"↘ + K",expectedSeq:["dfK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",k:!0,kTap:!0},{frames:42,dir:"N"}]},{id:"bp",name:n("bp"),command:e==="akira"?"← + P (or ←→+P+K)":"← + P",expectedSeq:["bp"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",p:!0,pTap:!0},{frames:36,dir:"N"}]},{id:"bk",name:n("bk"),command:"← + K",expectedSeq:["bk"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",k:!0,kTap:!0},{frames:38,dir:"N"}]},{id:"dashP",name:n("dashP"),command:"→→ + P",expectedSeq:["dashP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",p:!0,pTap:!0},{frames:42,dir:"N"}]},{id:"dashK",name:n("dashK"),command:"→→ + K",expectedSeq:["dashK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",k:!0,kTap:!0},{frames:48,dir:"N"}]},{id:"sigPK",name:n("sigPK"),command:"P + K",expectedSeq:["sigPK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",p:!0,k:!0,pTap:!0,kTap:!0},{frames:40,dir:"N"}]},{id:"sigKG",name:n("sigKG"),command:"K + G",expectedSeq:["sigKG"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",k:!0,g:!0,kTap:!0,gTap:!0},{frames:40,dir:"N"}]}),e==="akira"?a.push({id:"akira-no-pg",name:"P+G単体投げなし確認 (原作仕様)",command:"N + P+G (投げ不発)",expectedSeq:[],expectNoThrow:!0,setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]},{id:"akira-cmd-throw",name:"倒身捜腿 Toushin Soutai (→+P+G)",command:"→ + P+G",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}):a.push({id:"throw",name:"通常投げ (P+G)",command:"P + G",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]});const r=wr[e];if(r&&(r.throwF&&a.push({id:"cmd-throw-f",name:r.throwF.label,command:r.throwF.cmd,expectedSeq:["throwF"],expectThrowExec:!0,expectThrowSlot:"throwF",setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwB&&a.push({id:"cmd-throw-b",name:r.throwB.label,command:r.throwB.cmd,expectedSeq:["throwB"],expectThrowExec:!0,expectThrowSlot:"throwB",setup:"close",buildSteps:()=>[{frames:2,dir:"B",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwBF)){const o=e==="wolf";a.push({id:"cmd-throw-bf",name:r.throwBF.label,command:r.throwBF.cmd,expectedSeq:["throwBF"],expectThrowExec:!0,expectThrowSlot:"throwBF",setup:"close",buildSteps:()=>o?[{frames:3,dir:"B"},{frames:3,dir:"DB"},{frames:3,dir:"D"},{frames:3,dir:"DF"},{frames:2,dir:"F",p:!0,pTap:!0},{frames:20,dir:"N"}]:[{frames:4,dir:"B"},{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]})}return Ll(e)&&a.push({id:"lowDown",name:e==="akira"?"2連ダウン攻撃 (↓+P)":"ダウン攻撃 (↓+P)",command:"↓ + P (相手ダウン中)",expectedSeq:["lowDown"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:62,dir:"N"}]}),a.push({id:"pounce",name:e==="akira"?"2連飛び込みダウン (↑+P)":"飛び込みダウン (↑+P)",command:"↑ + P (相手ダウン中)",expectedSeq:["pounce"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:"U",p:!0,pTap:!0},{frames:84,dir:"N"}]}),a}class k1{constructor(){E(this,"fighterId","akira");E(this,"cases",[]);E(this,"results",new Map);E(this,"queue",[]);E(this,"activeCase",null);E(this,"steps",[]);E(this,"stepIdx",0);E(this,"stepFrame",0);E(this,"activeEngine",null);E(this,"observedSeq",[]);E(this,"observedThrowExec",!1);E(this,"observedThrowSlot",null);E(this,"observedDownHit",!1);E(this,"lastTrackedMove",null);E(this,"lastTrackedState","");E(this,"settleFrames",0);E(this,"waitFinishFrames",0);E(this,"postMovePauseFrames",0);E(this,"manualSeq",[]);E(this,"manualLastMove",null);E(this,"manualLastState","");E(this,"manualIdleFrames",0);E(this,"lastFrameInput",ln());E(this,"isAutoRunning",!1);E(this,"loopAll",!1);E(this,"loopCount",0);E(this,"activeAutoLabel","");E(this,"onStatusChange",null)}setFighter(t){var e;this.stopAuto(),this.fighterId=t,this.cases=w1(t),this.results.clear();for(const i of this.cases)this.results.set(i.id,{auto:"idle",manual:!1,detail:""});this.manualSeq=[],this.manualLastMove=null,(e=this.onStatusChange)==null||e.call(this)}stopAuto(){var t;this.activeEngine&&(this.activeEngine.autoTestLongDown=!1,this.activeEngine=null),this.queue=[],this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.loopCount=0,this.activeAutoLabel="",this.lastFrameInput=ln(),(t=this.onStatusChange)==null||t.call(this)}runSingle(t,e){const i=this.cases.find(n=>n.id===t);i&&(this.stopAuto(),this.activeEngine=e,e.autoTestLongDown=!0,this.loopAll=!1,this.queue=[i],this.startNextCase(e))}runAll(t){this.stopAuto();for(const e of this.cases){const i=this.results.get(e.id);i&&(i.auto="idle",i.detail="")}this.activeEngine=t,t.autoTestLongDown=!0,this.loopAll=!0,this.loopCount=1,this.queue=[...this.cases],this.startNextCase(t)}startNextCase(t){var o,c;let e=this.queue.shift()??null;if(!e&&this.loopAll&&this.cases.length>0&&(this.loopCount++,this.queue=[...this.cases],e=this.queue.shift()??null),!e){t.autoTestLongDown=!1,this.activeEngine=null,this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.activeAutoLabel="",this.lastFrameInput=ln(),(o=this.onStatusChange)==null||o.call(this);return}this.activeCase=e,this.isAutoRunning=!0,t.autoTestLongDown=!0,this.activeAutoLabel=this.loopAll?`[∞ #${this.loopCount}] ${e.name} [${e.command}]`:`${e.name} [${e.command}]`,this.steps=e.buildSteps(this.fighterId),this.stepIdx=0,this.stepFrame=0,this.observedSeq=[],this.observedThrowExec=!1,this.observedThrowSlot=null,this.observedDownHit=!1,this.lastTrackedMove=null,this.lastTrackedState="",this.settleFrames=14,this.waitFinishFrames=0,this.postMovePauseFrames=0;const i=this.results.get(e.id);i&&(i.auto="running",i.detail="実行中..."),t.abortActiveThrow(),t.phase="fighting",t.phaseFrame=60,t.timerFrames=1800,t.hitstopFrames=0,t.bannerTitle="",t.bannerSub="";const n=t.p1,a=t.p2;n.hp=n.maxHp,n.trailHp=n.maxHp,a.hp=a.maxHp,a.trailHp=a.maxHp,n.state="idle",n.stateFrame=0,n.moveId=null,n.moveFrame=0,n.bufferedChain=null,n.y=0,n.vx=0,n.vy=0,n.vz=0,n.comboCount=0,a.y=0,a.vx=0,a.vy=0,a.vz=0,a.invulnFrames=0,a.downHitTaken=!1,a.moveId=null,a.moveFrame=0,a.bufferedChain=null;const r=e.setup==="close"?.43:e.setup==="downed"?.5:.54;n.x=-r,n.z=0,n.facingYaw=Math.PI*.5,a.x=r,a.z=0,a.facingYaw=-Math.PI*.5,e.setup==="downed"?(a.state="knockdown",a.stateFrame=2,a.postThrowDown=!1):(a.state="idle",a.stateFrame=0),(c=this.onStatusChange)==null||c.call(this)}produceAutoInput(t){if(!this.activeCase)return null;const e=ln();if(this.settleFrames>0)return this.settleFrames--,this.lastFrameInput=e,e;if(t.timerFrames=1800,t.p1.hp<50&&(t.p1.hp=t.p1.maxHp,t.p1.trailHp=t.p1.maxHp),t.p2.hp<50&&(t.p2.hp=t.p2.maxHp,t.p2.trailHp=t.p2.maxHp),this.stepIdx<this.steps.length){const n=this.steps[this.stepIdx];return M1(e,n.dir),e.p=!!n.p,e.k=!!n.k,e.g=!!n.g,this.stepFrame===0&&(e.pPressed=!!n.pTap,e.kPressed=!!n.kTap,e.gPressed=!!n.gTap,e.dashFwdPressed=!!n.dashFwd,e.throwPressed=!!(e.p&&e.g&&(e.pPressed||e.gPressed)),e.pkPressed=!!(e.p&&e.k&&(e.pPressed||e.kPressed)),e.kgPressed=!!(e.k&&e.g&&(e.kPressed||e.gPressed))),this.stepFrame++,this.stepFrame>=n.frames&&(this.stepIdx++,this.stepFrame=0),this.lastFrameInput=e,e}return(t.p1.state==="attack"||t.p1.state==="throw_exec"||t.p1.state==="jump"||t.p1.state==="getup"||t.p1.y>.02)&&this.waitFinishFrames<360?(this.waitFinishFrames++,this.lastFrameInput=e,e):this.postMovePauseFrames<42?(this.postMovePauseFrames++,this.lastFrameInput=e,e):(this.finishActiveCase(t),this.lastFrameInput=e,e)}observeAfterStep(t,e,i){if(this.activeCase){if(t.state==="attack"&&t.moveId&&(t.moveId!==this.lastTrackedMove||t.moveFrame<=1&&this.lastTrackedState!=="attack")&&this.observedSeq[this.observedSeq.length-1]!==t.moveId&&this.observedSeq.push(t.moveId),t.state==="throw_exec"){const n=t.activeThrowSlot??"throw";this.observedThrowExec=!0,this.observedThrowSlot=n,this.observedSeq[this.observedSeq.length-1]!==n&&this.observedSeq.push(n)}(i!=null&&i.downHitTaken||this.activeCase.expectDownHit&&t.moveHitCount>0)&&(this.observedDownHit=!0),this.lastTrackedMove=t.moveId,this.lastTrackedState=t.state;return}e&&(this.lastFrameInput=e),t.state==="attack"&&t.moveId?(this.manualIdleFrames=0,(t.moveId!==this.manualLastMove||t.moveFrame<=1&&this.manualLastState!=="attack")&&(this.manualSeq.push(t.moveId),this.manualSeq.length>8&&this.manualSeq.shift(),this.checkManualMatches(!1,null))):t.state==="throw_exec"&&this.manualLastState!=="throw_exec"?(this.manualIdleFrames=0,this.checkManualMatches(!0,t.activeThrowSlot??"throw")):(t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch")&&(this.manualIdleFrames++,this.manualIdleFrames===24&&(this.manualSeq=[])),this.manualLastMove=t.moveId,this.manualLastState=t.state}checkManualMatches(t,e){var n;let i=!1;for(const a of this.cases){const r=this.results.get(a.id);if(!(!r||r.manual||a.expectNoThrow)){if(a.expectThrowExec){t&&(!a.expectThrowSlot||a.expectThrowSlot===e)&&(r.manual=!0,i=!0);continue}a.expectedSeq.length>0&&this.seqContainsSubsequence(this.manualSeq,a.expectedSeq)&&(r.manual=!0,i=!0)}}i&&((n=this.onStatusChange)==null||n.call(this))}seqContainsSubsequence(t,e){if(e.length===0||t.length<e.length)return!1;for(let i=0;i<=t.length-e.length;i++){let n=!0;for(let a=0;a<e.length;a++)if(t[i+a]!==e[a]){n=!1;break}if(n)return!0}return!1}finishActiveCase(t){const e=this.activeCase;if(!e)return;const i=this.results.get(e.id);if(i){let n=!1;e.expectNoThrow?(n=!this.observedThrowExec&&!this.observedSeq.includes("throw"),i.detail=n?"不発OK (原作準拠)":`誤発動: ${this.observedSeq.join("→")}`):e.expectThrowExec?(n=this.observedThrowExec&&(!e.expectThrowSlot||this.observedThrowSlot===e.expectThrowSlot),i.detail=n?`投げ成立 OK (${this.observedThrowSlot??"throw"})`:`未成立 (期待:${e.expectThrowSlot??"throw"} / 実測:${this.observedThrowSlot??this.observedSeq.join("→")??"なし"})`):e.expectDownHit?(n=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq)&&this.observedDownHit,i.detail=n?`ダウン命中 OK (${this.observedSeq.join("→")})`:`NG (技:${this.observedSeq.join("→")||"なし"} / 命中:${this.observedDownHit?"済":"未"})`):(n=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq),i.detail=n?`OK (${this.observedSeq.join("→")})`:`NG (期待:${e.expectedSeq.join("→")} / 実測:${this.observedSeq.join("→")||"なし"})`),i.auto=n?"pass":"fail"}this.startNextCase(t)}}const S1=149.625,E1=Math.tan(42*Math.PI/360);function T1(s){const t=Math.max(40,s),e=Math.atan(S1/t*E1);return Math.max(10,Math.min(75,e*360/Math.PI))}const Xs=[{frame30:0,mode:1,focalScale:232,pos:[2,1,9],look:[0,1,0]},{frame30:1,mode:1,focalScale:232,pos:[2,1,9],look:[0,1,0]},{frame30:90,mode:0,focalScale:232,pos:[-2,1,9],look:[0,1,0]},{frame30:91,mode:0,focalScale:232,pos:[-1.61,.54,4.05],look:[-.3,.65,1.1]},{frame30:103,mode:2,focalScale:170,pos:[-8.1,.24,1.84],look:[.15,.65,1.1]},{frame30:194,mode:0,focalScale:150,pos:[-3,.24,5.1],look:[.15,.65,1.1]},{frame30:195,mode:1,focalScale:400,pos:[-5,.3,10],look:[0,.5,0]},{frame30:223,mode:0,focalScale:400,pos:[-5,.3,10],look:[3,.5,0]},{frame30:224,mode:1,focalScale:150,pos:[3.1,.5,5.4],look:[1.95,.8,0]},{frame30:270,mode:0,focalScale:150,pos:[-.27,.5,6.46],look:[2.5,.8,0]},{frame30:271,mode:1,focalScale:150,pos:[8,1,5],look:[0,1,0]},{frame30:331,mode:1,focalScale:150,pos:[3.7,.15,1.5],look:[.85,.45,0]},{frame30:360,mode:0,focalScale:150,pos:[3,.15,1.2],look:[.85,.45,0]},{frame30:361,mode:0,focalScale:450,pos:[-10,1,-8],look:[0,1,0]},{frame30:411,mode:1,focalScale:300,pos:[-.1,1.21,2.55],look:[.55,.9,0]},{frame30:500,mode:0,focalScale:300,pos:[-10,.5,12],look:[0,.5,0]},{frame30:501,mode:1,focalScale:500,pos:[0,1,15],look:[0,1,0]},{frame30:523,mode:0,focalScale:500,pos:[0,1,15],look:[2.4,1,0]},{frame30:524,mode:0,focalScale:250,pos:[0,1,3],look:[2.4,1,0]},{frame30:538,mode:0,focalScale:250,pos:[2.55,.25,6.35],look:[1.65,.6,0]},{frame30:591,mode:1,focalScale:250,pos:[1,1.5,2.35],look:[-.95,1.3,0]},{frame30:680,mode:0,focalScale:250,pos:[-.45,1.5,2.35],look:[-.95,1.3,0]},{frame30:681,mode:1,focalScale:150,pos:[-5,1.19,.89],look:[0,1,0]},{frame30:741,mode:1,focalScale:150,pos:[5,1.19,.89],look:[0,1,0]},{frame30:850,mode:0,focalScale:150,pos:[12.3,1.19,.89],look:[0,1,0]}];function A1(s){let t=0;for(let p=0;p<Xs.length&&s>=Xs[p].frame30;p++)t=p;const e=Xs[t],i=Xs[Math.min(Xs.length-1,t+1)],n=T1(e.focalScale);if(e.mode===0||e===i||i.frame30<=e.frame30)return{pos:[e.pos[0],e.pos[1],e.pos[2]],look:[e.look[0],e.look[1],e.look[2]],fov:n,keyIndex:t};const a=i.frame30-e.frame30,r=Math.max(0,Math.min(1,(s-e.frame30)/a));if(e.mode===1)return{pos:[e.pos[0]+(i.pos[0]-e.pos[0])*r,e.pos[1]+(i.pos[1]-e.pos[1])*r,e.pos[2]+(i.pos[2]-e.pos[2])*r],look:[e.look[0]+(i.look[0]-e.look[0])*r,e.look[1]+(i.look[1]-e.look[1])*r,e.look[2]+(i.look[2]-e.look[2])*r],fov:n,keyIndex:t};const o=Math.hypot(e.pos[0]-e.look[0],e.pos[1]-e.look[1],e.pos[2]-e.look[2]),c=e.pos[0]+(i.pos[0]-e.pos[0])*r,h=e.pos[1]+(i.pos[1]-e.pos[1])*r,u=e.pos[2]+(i.pos[2]-e.pos[2])*r,d=Math.max(.001,Math.hypot(c-e.look[0],h-e.look[1],u-e.look[2])),l=o/d;return{pos:[e.look[0]+(c-e.look[0])*l,e.look[1]+(h-e.look[1])*l,e.look[2]+(u-e.look[2])*l],look:[e.look[0],e.look[1],e.look[2]],fov:n,keyIndex:t}}const Wa=[{id:"cut1_sarah_vs_kage",start30:0,end30:194,p1Id:"sarah",p2Id:"kage",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"SARAH BRYANT",p2Name:"KAGE-MARU"},{id:"cut2_pai_vs_jacky",start30:194,end30:270,p1Id:"pai",p2Id:"jacky-2p",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.5,0],p1Name:"PAI CHAN",p2Name:"JACKY BRYANT"},{id:"cut3_jeffry_vs_wolf",start30:270,end30:360,p1Id:"jeffry",p2Id:"wolf",stageRingId:"jacky",p1Start:[-.6,0],p2Start:[.6,0],p1Name:"JEFFRY McWILD",p2Name:"WOLF HAWKFIELD"},{id:"cut4_sarah_vs_lau",start30:360,end30:410,p1Id:"sarah",p2Id:"lau",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"SARAH BRYANT",p2Name:"LAU CHAN"},{id:"cut5_kage_vs_sarah",start30:410,end30:500,p1Id:"kage",p2Id:"sarah",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"KAGE-MARU",p2Name:"SARAH BRYANT"},{id:"cut6_jacky_vs_jeffry",start30:500,end30:590,p1Id:"jacky-2p",p2Id:"jeffry",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"JACKY BRYANT",p2Name:"JEFFRY McWILD"},{id:"cut7_akira_vs_lau",start30:590,end30:900,p1Id:"akira-2p",p2Id:"lau",stageRingId:"jacky",p1Start:[-1.3,0],p2Start:[.3,.5],p1Name:"AKIRA YUKI",p2Name:"LAU CHAN"}];function P1(s){return s<242?{bank:1,id:Math.max(0,s-1)}:{bank:2,id:s-242}}function Se(s,t,e,i=0){const{bank:n,id:a}=P1(e);return{frame30:s,actor:t,vid:e,bank:n,id:a,flags:i}}const Ah=[Se(90,0,1,0),Se(100,0,9,0),Se(194,0,133,0),Se(200,0,60,0),Se(206,0,61,0),Se(213,0,340,0),Se(270,0,57,0),Se(282,0,113,15),Se(360,0,238,15),Se(420,0,320,15),Se(505,0,133,0),Se(511,0,60,0),Se(517,0,61,0),Se(529,0,9,0),Se(692,0,4,0),Se(707,0,130,0),Se(712,0,99,0),Se(726,0,130,0),Se(728,0,243,0),Se(92,1,60,0),Se(272,1,60,0),Se(694,1,4,0)],po={1:{dur30:12,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.32,advanceM:.22,whooshTier:"light"},4:{dur30:25,hit30:8,dmg:30,isKick:!0,knockdown:!1,launchVy:0,knockbackVx:.45,advanceM:.35,whooshTier:"medium"},9:{dur30:33,hit30:9,dmg:40,isKick:!0,knockdown:!0,spinKnockdown:!0,launchVy:3.1,knockbackVx:2.85,advanceM:.45,whooshTier:"heavy",voiceRow:4},57:{dur30:20,hit30:6,dmg:12,isKick:!0,knockdown:!1,launchVy:0,knockbackVx:.28,advanceM:.26,whooshTier:"medium"},60:{dur30:15,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.22,advanceM:.24,whooshTier:"light"},61:{dur30:16,hit30:6,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.24,advanceM:.24,whooshTier:"medium"},99:{dur30:25,hit30:9,dmg:20,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.36,advanceM:.38,whooshTier:"medium"},130:{dur30:20,hit30:0,dmg:0,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:0,advanceM:.46,whooshTier:"light"},133:{dur30:16,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.24,advanceM:.42,whooshTier:"light"},243:{dur30:21,hit30:6,dmg:65,isKick:!1,knockdown:!0,launchVy:4.9,knockbackVx:4.1,advanceM:.56,whooshTier:"heavy",voiceRow:1,hitSfxIdx:1},340:{dur30:38,hit30:10,dmg:50,isKick:!0,knockdown:!0,spinKnockdown:!0,launchVy:3.6,knockbackVx:3.3,advanceM:.48,whooshTier:"heavy",voiceRow:4}},Ya={113:{atkBank:1,atkId:112,defBank:1,defId:113,atkDur30:80,defDur30:80,slam30:46,voiceRow:0},238:{atkBank:1,atkId:237,defBank:1,defId:238,atkDur30:57,defDur30:37,slam30:26,voiceRow:0},320:{atkBank:2,atkId:78,defBank:2,defId:79,atkDur30:45,defDur30:70,slam30:59,voiceRow:2}},ml=900*2,Rd=300,R1=1200,C1=ml+Rd+R1,fo=9.80001;function Ph(s,t,e,i){return{fighterId:s,x:t,y:0,z:e,vx:0,vy:0,vz:0,facingYaw:i,state:"idle",stateFrame:0,moveId:null,moveFrame:0,hitstunLow:!1,postThrowDown:!1,airLandBounce:!1,victoryVariant:0}}class I1{constructor(){E(this,"active",!1);E(this,"tick",0);E(this,"lastSceneKey","");E(this,"lastCamKeyIdx",-1);E(this,"emittedSfxKeys",new Set)}start(){this.active=!0,this.tick=0,this.lastSceneKey="",this.lastCamKeyIdx=-1,this.emittedSfxKeys.clear()}stop(){this.active=!1,this.tick=0,this.lastSceneKey="",this.lastCamKeyIdx=-1,this.emittedSfxKeys.clear()}emitOnce(t,e,i){this.emittedSfxKeys.has(t)||(this.emittedSfxKeys.add(t),i.push(e))}step(){if(!this.active)return null;const t=this.tick%C1,e=t===0;if(e&&this.tick>0&&(this.emittedSfxKeys.clear(),this.lastCamKeyIdx=-1),this.tick++,t<ml){const a=t*.5,r=Math.max(0,Wa.findIndex(k=>a>=k.start30&&a<k.end30)),o=Wa[r]??Wa[Wa.length-1],c=`v60:${o.id}`,h=c!==this.lastSceneKey;this.lastSceneKey=c;const u=A1(a),d=h||u.keyIndex!==this.lastCamKeyIdx;this.lastCamKeyIdx=u.keyIndex;const l=[],p=Ph(o.p1Id,o.p1Start[0],o.p1Start[1],Math.PI*.5),m=Ph(o.p2Id,o.p2Start[0],o.p2Start[1],-Math.PI*.5),v=Ah.filter(k=>k.actor===0&&k.frame30>=o.start30&&k.frame30<=a),g=Ah.filter(k=>k.actor===1&&k.frame30>=o.start30&&k.frame30<=a);let f=0,M=0,y=null;for(let k=0;k<v.length;k++){const P=v[k],b=Math.max(0,a-P.frame30);if(P.flags===15&&Ya[P.vid]){const H=Ya[P.vid];this.emitOnce(`thr:${P.frame30}`,{kind:"throw",fighterId:o.p1Id,voiceRow:H.voiceRow},l),b>=H.slam30&&this.emitOnce(`slam:${P.frame30}`,{kind:"throwSlam",fighterId:o.p2Id},l);continue}const _=po[P.vid];if(!_)continue;this.emitOnce(`w:${P.frame30}`,{kind:"whoosh",fighterId:o.p1Id,whooshTier:_.whooshTier,voiceRow:_.voiceRow},l);const R=k+1<v.length?v[k+1].frame30:P.frame30+_.dur30,D=Math.max(1,Math.min(_.dur30,R-P.frame30)),L=Math.min(1,b/D);if(f+=_.advanceM*L,_.hit30>0&&b>=_.hit30){const H=P.frame30+_.hit30;if(y={ev:P,meta:_,hitAt30:H},this.emitOnce(`hit:${P.frame30}`,{kind:_.knockdown||_.dmg>=30?"hitHeavy":"hitLight",fighterId:o.p1Id,damage:_.dmg,isKick:_.isKick,hitSfxIdx:_.hitSfxIdx},l),!_.knockdown){const Y=Math.min(10,a-H);M+=_.knockbackVx*Math.min(1,Y/4)}}}const x=v.length>0?v[v.length-1]:null,A=g.length>0?g[g.length-1]:null;if(x&&x.flags===15&&Ya[x.vid]){const k=Ya[x.vid],P=Math.max(0,a-x.frame30);p.x=o.p1Start[0],p.z=o.p1Start[1],m.x=o.p1Start[0],m.z=o.p1Start[1],m.facingYaw=p.facingYaw,p.directRomMotion={bank:k.atkBank,id:k.atkId,frameFloat:Math.min(k.atkDur30-1,P),loop:!1,useRomY:!0,useRomXZ:!0},m.directRomMotion={bank:k.defBank,id:k.defId,frameFloat:Math.min(k.defDur30-1,P),loop:!1,useRomY:!0,useRomXZ:!0}}else{const k=o.p2Start[0]-o.p1Start[0],P=o.p2Start[1]-o.p1Start[1],b=Math.max(.001,Math.hypot(k,P)),_=k/b,R=P/b;if(Math.abs(P)>.05&&(p.facingYaw=Math.atan2(k,P),m.facingYaw=Math.atan2(-k,-P)),p.x=o.p1Start[0]+_*f,p.z=o.p1Start[1]+R*f,x){const D=Math.max(0,a-x.frame30),L=po[x.vid];!L||D<L.dur30?p.directRomMotion={bank:x.bank,id:x.id,frameFloat:D,loop:!1,useRomY:!0}:(p.state="idle",p.stateFrame=Math.floor((D-L.dur30)*2))}else p.state="idle",p.stateFrame=Math.floor((a-o.start30)*2);if(y){const{ev:D,meta:L,hitAt30:H}=y,Y=Math.max(0,(a-H)/30),O=Math.floor((a-H)*2);if(L.knockdown){const K=2*L.launchVy/fo,V=Math.min(Y,K),at=Math.max(0,L.launchVy*V-.5*fo*V*V),et=Y<=K?Y:K+(1-Math.exp(-(Y-K)*4.5))*.35;if(m.x=o.p2Start[0]+_*(M+L.knockbackVx*et),m.z=o.p2Start[1]+R*(M+L.knockbackVx*et),m.y=at,o.p2Id.startsWith("kage")){m.hatKnockedOff=!0;const nt=`hat:${D.frame30}`;this.emittedSfxKeys.has(nt)||(this.emittedSfxKeys.add(nt),m.hatKnockImpulse=[_*2.6,3.4,R*1.2+.9])}if(L.spinKnockdown){const nt=Math.max(0,a-H);m.directRomMotion={bank:1,id:87,frameFloat:Math.min(29,nt),loop:!1,useRomY:!0},Y>=K&&(m.y=0,this.emitOnce(`mat:${D.frame30}`,{kind:"matLand",fighterId:o.p2Id},l))}else if(Y<K)m.state="juggle",m.stateFrame=O,m.vy=L.launchVy-fo*Y;else{const nt=Math.floor((Y-K)*60);m.state="knockdown",m.airLandBounce=!0,m.stateFrame=nt,this.emitOnce(`mat:${D.frame30}`,{kind:"matLand",fighterId:o.p2Id},l)}}else m.x=o.p2Start[0]+_*M,m.z=o.p2Start[1]+R*M,O<24?(m.state="hitstun",m.stateFrame=O):(m.state="idle",m.stateFrame=O-24)}else if(A){const D=Math.max(0,a-A.frame30),L=po[A.vid];this.emitOnce(`w1:${A.frame30}`,{kind:"whoosh",fighterId:o.p2Id,whooshTier:(L==null?void 0:L.whooshTier)??"light"},l),!L||D<L.dur30?m.directRomMotion={bank:A.bank,id:A.id,frameFloat:D,loop:!1,useRomY:!0}:(m.state="idle",m.stateFrame=Math.floor((D-L.dur30)*2))}else m.state="idle",m.stateFrame=Math.floor((a-o.start30)*2)}return{act:"v60_opening",restartOpeningBgm:e,sceneSwap:h?{p1Id:o.p1Id,p2Id:o.p2Id,stageRingId:o.stageRingId,hideP2:!1,startDemoBout:!1}:null,pairPoses:{p1:p,p2:m},camera:{pos:u.pos,look:u.look,fov:u.fov,hardCut:d},sfxEvents:l,ui:{showTitle:!1,showFullTitleLogo:!1,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!1}}}if(t<ml+Rd){const a="act1b:title_logo";return this.lastSceneKey=a,{act:"title_logo",restartOpeningBgm:!1,sceneSwap:null,pairPoses:null,camera:null,sfxEvents:[],ui:{showTitle:!1,showFullTitleLogo:!0,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!1}}}const i="act2:demo_bout",n=i!==this.lastSceneKey;return this.lastSceneKey=i,{act:"demo_bout",restartOpeningBgm:!1,sceneSwap:n?{p1Id:"akira",p2Id:"jacky",stageRingId:"jacky",hideP2:!1,startDemoBout:!0}:null,pairPoses:null,camera:null,sfxEvents:[],ui:{showTitle:!1,showFullTitleLogo:!1,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!0}}}}const L1=954236,js=18,Rh=954816,Xa=1027876;function D1(s){const t=s.motionBank2;if(!t||t.byteLength<Xa+12+2976*2)return null;const e=new DataView(t.buffer,t.byteOffset,t.byteLength),i=e.getUint32(Rh,!0);if(i<100||i>8192)return null;const n=e.getUint32(Xa+4,!0),a=e.getUint32(Xa+8,!0);if(n!==48||a!==62)return null;const r=new Uint8Array(js*16),o=new Uint8Array(js*16),c=new Uint8Array(js*16);for(let m=0;m<js*16;m++){const v=e.getUint16(L1+m*2,!0);r[m]=(v&31)*255/31,o[m]=(v>>5&31)*255/31,c[m]=(v>>10&31)*255/31}const h=a*8,u=n*8,d=new Uint8ClampedArray(h*u*4),l=Rh+4,p=Xa+12;for(let m=0;m<n;m++)for(let v=0;v<a;v++){const g=e.getUint16(p+(m*a+v)*2,!0),f=g&8191,M=(g>>7&255)-64;if(f>=i||M<0||M>=js)continue;const y=l+f*32,x=M*16;for(let A=0;A<8;A++){const S=y+A*4,P=((m*8+A)*h+v*8)*4;for(let b=0;b<4;b++){const _=t[S+(b^1)],R=_>>4&15,D=_&15;if(R!==0){const L=P+b*8;d[L]=r[x+R],d[L+1]=o[x+R],d[L+2]=c[x+R],d[L+3]=255}if(D!==0){const L=P+b*8+4;d[L]=r[x+D],d[L+1]=o[x+D],d[L+2]=c[x+D],d[L+3]=255}}}}return{width:h,height:u,rgba:d}}function F1(s){const t=D1(s);if(!t||typeof document>"u")return null;const e=document.createElement("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");if(!i)return null;const n=new ImageData(new Uint8ClampedArray(t.rgba),t.width,t.height);return i.putImageData(n,0,0),e.toDataURL("image/png")}class Fl{constructor(t){E(this,"vramTiles",new Uint8Array(131072));E(this,"palR",new Uint8Array(4096));E(this,"palG",new Uint8Array(4096));E(this,"palB",new Uint8Array(4096));this.loadPack0(t)}static create(t){if(!t.uiTilesRom||t.uiTilesRom.byteLength<1048576)return null;try{return new Fl(t.uiTilesRom)}catch{return null}}u32(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0}u16(t,e){return(t[e]|t[e+1]<<8)&65535}loadPack0(t){const i=this.u32(t,0)-1048576,n=this.u32(t,i),a=this.u32(t,i+4);let r=n-1048576;for(;r+8<=t.byteLength;){const o=this.u32(t,r),c=this.u32(t,r+4);if(r+=8,o===0)break;const h=o-1048576,d=this.u32(t,h)*32,l=c-7864320;l>=0&&l+d<=this.vramTiles.byteLength&&this.vramTiles.set(t.subarray(h+4,h+4+d),l)}for(r=a-1048576;r+4<=t.byteLength;){const o=this.u32(t,r);if(r+=4,o===0)break;const c=this.u32(t,r);r+=4;const h=o-9437184>>1;for(let u=0;u<c;u++){const d=h+u;if(d>=0&&d<4096){const l=this.u16(t,r+u*2);this.palR[d]=Math.round((l&31)*255/31),this.palG[d]=Math.round((l>>5&31)*255/31),this.palB[d]=Math.round((l>>10&31)*255/31)}}r+=c*2}}renderLines(t,e="yellow",i=6){const n=t.map(l=>l.toUpperCase().trim()).filter(l=>l.length>0);if(n.length===0)return{width:1,height:1,rgba:new Uint8ClampedArray(4)};const a=e==="silver"?256:1152,o=(e==="silver"?2:9)*16,c=Math.max(...n.map(l=>l.length)),h=Math.max(16,c*16),u=n.length*24+Math.max(0,n.length-1)*i,d=new Uint8ClampedArray(h*u*4);for(let l=0;l<n.length;l++){const p=n[l],m=Math.floor((h-p.length*16)*.5),v=l*(24+i);for(let g=0;g<p.length;g++){const f=p.charCodeAt(g)-32;if(f<=0||f>=96)continue;const M=a+f*6;for(let y=0;y<3;y++)for(let x=0;x<2;x++){const A=(M+y*2+x)*32,S=m+g*16+x*8,k=v+y*8;for(let P=0;P<8;P++){const b=A+P*4,_=k+P;if(_<0||_>=u)continue;const R=_*h;for(let D=0;D<8;D++){const L=S+D;if(L<0||L>=h)continue;const H=this.vramTiles[b+(D>>1^1)],Y=(D&1)===0?H>>4&15:H&15;if(Y===0)continue;const O=o+Y,K=(R+L)*4;d[K]=this.palR[O],d[K+1]=this.palG[O],d[K+2]=this.palB[O],d[K+3]=255}}}}}return{width:h,height:u,rgba:d}}drawToCanvas(t,e,i="yellow",n=6){const a=this.renderLines(e,i,n);t.width=a.width,t.height=a.height;const r=t.getContext("2d");if(!r)return!1;r.clearRect(0,0,a.width,a.height);const o=new ImageData(new Uint8ClampedArray(a.rgba),a.width,a.height);return r.putImageData(o,0,0),!0}}const ea=496,br=384,Vi=["akira","pai","lau","wolf","jeffry","kage","sarah","jacky"],B1=[3143148,1907095,1906971,1907591,1907467,1907715,1907219,1906847],O1=[1902791,1903571,3140188,1904507,3140272,1903259,1903727,1902947],U1=[1882947,1891967,1897379,1900987,1899183,1888359,1893771,1884751],Ch=[0,0,3140578,0,3140524,0,0,0],N1=[3140168,3140168,3140148,3140168,3140108,3140148,3140128,3140108],Ih=[{x:0,y:-.1,z:.9,yawOffset:.22},{x:.01,y:-.12,z:.8,yawOffset:.18},{x:0,y:-.08,z:.84,yawOffset:.18},{x:-.02,y:-.09,z:.89,yawOffset:.2},{x:0,y:-.1,z:.78,yawOffset:.18},{x:0,y:-.1,z:.92,yawOffset:.2},{x:0,y:-.1,z:.86,yawOffset:.2},{x:0,y:-.1,z:.82,yawOffset:.22}],ja={x:24,y:48,w:192,h:200};function G1(s,t){const e=s*ea,i=t*br;if(i<288||i>368)return-1;for(let n=0;n<8;n++){const a=(3+n*7)*8,r=a+56;if(e>=a&&e<=r)return n}return-1}class Bl{constructor(t,e,i){E(this,"bank01");E(this,"bank31");E(this,"bank20");E(this,"vramTiles",new Uint8Array(524288));E(this,"vramPal",new Uint8Array(8192));E(this,"palR",new Uint8Array(4096));E(this,"palG",new Uint8Array(4096));E(this,"palB",new Uint8Array(4096));E(this,"layerA",new Uint16Array(4096));E(this,"layerB",new Uint16Array(4096));E(this,"layerC",new Uint16Array(4096));E(this,"skyWidth",512);E(this,"skyHeight",224);E(this,"skyRgba",new Uint8ClampedArray(512*224*4));E(this,"fgRgba",new Uint8ClampedArray(ea*br*4));this.bank01=t,this.bank31=e,this.bank20=i,this.initializeVram()}static create(t){if(!t.uiTilesRom||!t.tilemapRom||!t.motionBank2||t.uiTilesRom.byteLength<1048576||t.tilemapRom.byteLength<1048576)return null;try{return new Bl(t.uiTilesRom,t.tilemapRom,t.motionBank2)}catch{return null}}resolveRom(t,e=1){if(t>=2097152&&t<3145728)return{buf:this.bank20,off:t-2097152};if(t>=1048576&&t<2097152)return{buf:e===49?this.bank31:this.bank01,off:t-1048576};throw new Error(`Invalid V60 ROM address 0x${t.toString(16)}`)}u32(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0}u16(t,e){return(t[e]|t[e+1]<<8)&65535}loadPack(t){const{buf:e,off:i}=this.resolveRom(t,1),n=this.u32(e,i),a=this.u32(e,i+4);let r=n-1048576;for(;r+8<=e.byteLength;){const o=this.u32(e,r),c=this.u32(e,r+4);if(r+=8,o===0)break;const h=this.resolveRom(o,1),d=this.u32(h.buf,h.off)*32,l=c-7864320;l>=0&&l+d<=this.vramTiles.byteLength&&this.vramTiles.set(h.buf.subarray(h.off+4,h.off+4+d),l)}for(r=a-1048576;r+4<=e.byteLength;){const o=this.u32(e,r);if(r+=4,o===0)break;const c=this.u32(e,r);r+=4;const h=c*2,u=o-9437184;u>=0&&u+h<=this.vramPal.byteLength&&this.vramPal.set(e.subarray(r,r+h),u),r+=h}}loadPatchTiles(t,e){const i=this.resolveRom(t,1),n=this.u32(i.buf,i.off),a=this.resolveRom(n,1),o=this.u32(a.buf,a.off)*32,c=e*4096;c>=0&&c+o<=this.vramTiles.byteLength&&this.vramTiles.set(a.buf.subarray(a.off+4,a.off+4+o),c)}loadPatchPal(t,e,i){const n=this.resolveRom(t,1),a=e*32,r=i*32;r>=0&&r+a<=this.vramPal.byteLength&&this.vramPal.set(n.buf.subarray(n.off,n.off+a),r)}drawMap(t,e,i,n){if(!n)return;const{buf:a,off:r}=this.resolveRom(n,49),o=this.u16(a,r),c=this.u16(a,r+2),h=this.u32(a,r+4),u=this.u32(a,r+8);let d=r+12;const l=i-e>>1,p=l>>6,m=l&63;for(let v=0;v<h;v++){const g=p+v&63;for(let f=0;f<u;f++){let M;c?(M=this.u16(a,d)+o&65535,d+=2):(M=a[d]+o&65535,d+=1),t[g*64+(m+f&63)]=M}}}drawTimerDigit(t,e){const{buf:i,off:n}=this.resolveRom(1907839,49),a=this.u16(i,n+6),r=this.u16(i,n+8),o=Math.max(0,Math.min(9,e|0));let c=n+10+o*a*r;const h=42880,u=t-7340032>>1,d=u>>6,l=u&63;for(let p=0;p<a;p++){const m=d+p&63;for(let v=0;v<r;v++){const g=i[c++]+h&65535;this.layerA[m*64+(l+v&63)]=g}}}initializeVram(){this.loadPack(this.u32(this.bank01,0)),this.loadPack(this.u32(this.bank01,12)),this.loadPatchTiles(3015616,88),this.loadPatchPal(3041816,1,88),this.loadPatchTiles(3015624,89),this.loadPatchPal(3041848,7,89),this.loadPatchTiles(3130992,96),this.loadPatchPal(3131008,1,96),this.loadPatchTiles(3130996,97),this.loadPatchPal(3143116,1,97),this.loadPatchTiles(3131e3,98),this.loadPatchPal(3131040,2,98),this.loadPatchTiles(3131004,100),this.loadPatchPal(3131104,1,100);for(let e=0;e<4096;e++){const i=this.u16(this.vramPal,e*2);this.palR[e]=(i&31)*255/31,this.palG[e]=(i>>5&31)*255/31,this.palB[e]=(i>>10&31)*255/31}this.layerC.fill(0),this.drawMap(this.layerC,7364608,7365376,3042076),this.drawMap(this.layerC,7364608,7365440,3043880);const t=this.skyWidth;for(let e=0;e<28;e++){const i=e+6&63;for(let n=0;n<64;n++){const a=this.layerC[i*64+n],r=a&16383,o=(a>>7&127)*16,c=r*32;for(let h=0;h<8;h++){const u=((e*8+h)*t+n*8)*4;for(let d=0;d<4;d++){const l=this.vramTiles[c+h*4+(d^1)],p=l>>4&15,m=l&15,v=u+d*8;this.skyRgba[v]=this.palR[o+p],this.skyRgba[v+1]=this.palG[o+p],this.skyRgba[v+2]=this.palB[o+p],this.skyRgba[v+3]=255;const g=v+4;this.skyRgba[g]=this.palR[o+m],this.skyRgba[g+1]=this.palG[o+m],this.skyRgba[g+2]=this.palB[o+m],this.skyRgba[g+3]=255}}}}}blitLayer(t,e){const i=ea;for(let n=0;n<48;n++)for(let a=0;a<62;a++){const r=t[n*64+a];if(r===0)continue;const o=r&16383,c=(r>>7&127)*16,h=o*32;for(let u=0;u<8;u++){const d=((n*8+u)*i+a*8)*4;for(let l=0;l<4;l++){const p=this.vramTiles[h+u*4+(l^1)],m=p>>4&15,v=p&15;if(m!==0){const g=d+l*8;e[g]=this.palR[c+m],e[g+1]=this.palG[c+m],e[g+2]=this.palB[c+m],e[g+3]=255}if(v!==0){const g=d+l*8+4;e[g]=this.palR[c+v],e[g+1]=this.palG[c+v],e[g+2]=this.palB[c+v],e[g+3]=255}}}}}renderForeground(t,e,i=!1){const n=(t%8+8)%8;this.layerA.fill(0),this.layerB.fill(0),this.drawMap(this.layerB,7356416,7356416,1870491),this.drawMap(this.layerA,7340032,7340032,1870491);for(let r=0;r<8;r++)this.drawMap(this.layerB,7356416,7356416+(2371+r*7)*2,B1[r]);this.drawMap(this.layerA,7340032,7340806,1868067),this.drawMap(this.layerA,7340032,7340032+(2371+n*7)*2,i?1881019:1880523),this.drawMap(this.layerA,7340032,7340032+1987*2,O1[n]),this.drawMap(this.layerB,7356416,7357238,1876915),this.drawMap(this.layerA,7340032,7340854,U1[n]),Ch[n]&&this.drawMap(this.layerA,7340032,7341778,Ch[n]),this.drawMap(this.layerA,7340032,7343184,N1[n]);const a=Math.max(0,Math.min(99,Math.floor(e)));return this.drawTimerDigit(7340524,Math.floor(a/10)),this.drawTimerDigit(7340530,a%10),this.fgRgba.fill(0),this.blitLayer(this.layerB,this.fgRgba),this.blitLayer(this.layerA,this.fgRgba),this.fgRgba}}const qa=["stick","g","p","k"],z1="vf1_vpad_layout_v2",Lh="vf1_vpad_layout_portrait_v2",Dh="vf1_vpad_layout_landscape_v2",Fh="vf1_graphics_quality_v1",Bh="vf1_fullscreen_aspect_v1",Oh="vf1_show_touch_pad_v1",Uh="vf1_show_move_input_hud_v1",$a=["jacky","jeffry","sarah","kage","pai","wolf","lau","akira","dural"],mo=2,go=98,vo=2,bo=95,xo=.35,_o=3,H1={stick:{x:15,y:20,scale:1},g:{x:71,y:15,scale:1},p:{x:81,y:21,scale:1},k:{x:91,y:17,scale:1}},V1={stick:{x:10,y:28,scale:.9},g:{x:85,y:18,scale:.9},p:{x:90,y:38,scale:.9},k:{x:95,y:22,scale:.9}};function Za(s="portrait"){const t=s==="landscape"?V1:H1;return{stick:{...t.stick},g:{...t.g},p:{...t.p},k:{...t.k}}}const K1=[{title:"Stage Ring Floor",meta:"Bank 0 #0 (True ROM Color)",bank:0,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Stage Ring Platform",meta:"Bank 0 #1 (8m×8m)",bank:0,objectIndex:1,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Akira Head (499p)",meta:"Bank 0 #454 (白鉢巻・本番)",bank:0,objectIndex:454,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Akira Gi Torso (431p)",meta:"Bank 0 #460 (白道着・黒帯)",bank:0,objectIndex:460,paletteId:"vf1-arcade",orientation:"bone-xup"},{title:"Kage-Maru Head (433p)",meta:"Bank 0 #95 (甲額当て)",bank:0,objectIndex:95,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Fist/Hand Morph 64f",meta:"Bank 1 #0 (143p×64)",bank:1,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown",playMorph:!0},{title:"AM2 Palm Logo",meta:"Bank 3 #789 (3098p)",bank:3,objectIndex:789,paletteId:"vf1-arcade",orientation:"raw-yup"},{title:"3D Emblem / Logo B",meta:"Bank 3 #790 (2801p)",bank:3,objectIndex:790,paletteId:"vf1-arcade",orientation:"raw-yup"}],ii=Pd;class W1{constructor(){E(this,"romSet",null);E(this,"catalog",null);E(this,"pcmCatalog",null);E(this,"motionCatalog",null);E(this,"audio",new bv);E(this,"bgm",new yv);E(this,"viewer");E(this,"combat",new pl("AKIRA","DURAL"));E(this,"input",new _1);E(this,"moveTester",new k1);E(this,"attractDemo",new I1);E(this,"attractSavedBgmSlot",4);E(this,"lastAttractUiKey","");E(this,"lastAttractAct","");E(this,"openingBgmPlayedThisCycle",!1);E(this,"waitingInitialTap",!1);E(this,"romTitleLogoUrl",null);E(this,"romFont",null);E(this,"charSelectRenderer",null);E(this,"charSelectActive",!1);E(this,"charSelectIdx",0);E(this,"charSelectTimerFrames",1200);E(this,"charSelectConfirmed",!1);E(this,"charSelectConfirmFrames",0);E(this,"charSelectLastDrawnKey","");E(this,"charSelectPadCooldown",0);E(this,"tmpHeadPos",new F);E(this,"arcadeModeActive",!1);E(this,"arcadeStageIdx",0);E(this,"arcadeAdvanceTimer",0);E(this,"fullScreenAspect",!1);E(this,"showMoveAndInputHud",!0);E(this,"showInputMonitor",!0);E(this,"lastInputHudKey","");E(this,"wasAutoTesting",!1);E(this,"isPlayMode",!1);E(this,"romCachedInBrowser",!1);E(this,"cpuDifficulty","normal");E(this,"p1CpuEnabled",!1);E(this,"spectateMode",!1);E(this,"spectateNextTimer",0);E(this,"playSfxEnabled",!0);E(this,"playBgmEnabled",!0);E(this,"audioUserMuted",!1);E(this,"isPaused",!1);E(this,"connectedGamepadCount",0);E(this,"connectedGamepadLabel","");E(this,"selectedBgmSlot",4);E(this,"showTouchPad",!1);E(this,"vpadEditMode",!1);E(this,"vpadEditTarget","stick");E(this,"vpadOrientation",typeof window<"u"&&window.innerWidth>window.innerHeight?"landscape":"portrait");E(this,"vpadLayout",Za(typeof window<"u"&&window.innerWidth>window.innerHeight?"landscape":"portrait"));E(this,"allowAppExit",!1);E(this,"lastHudKey","");E(this,"arenaVersus",!0);E(this,"p1FighterId","akira");E(this,"p2FighterId","dural");E(this,"stageRingId","akira");E(this,"p1Pose","stance");E(this,"p2Pose","stance");E(this,"selectedBank",0);E(this,"selectedObjIdx",1);E(this,"selectedPalette",ds[0]);E(this,"minPolysFilter",0);E(this,"morphPlaying",!1);E(this,"activeMorphSeq",null);E(this,"morphFrameFloat",0);E(this,"morphFps",12);E(this,"selectedPcmChip",1);E(this,"selectedSampleIdx",0);E(this,"pcmSampleRate",32e3);E(this,"pcmPitch",0);E(this,"pcmLoop",!1);this.renderShell(),this.audio.setVolume(.5),this.bgm.setVolume(1),this.viewer=new h1(this.el("viewport")),this.bindEvents(),this.tryAutoLoadDevRom()}el(t){const e=document.getElementById(t);if(!e)throw new Error(`Missing element #${t}`);return e}renderShell(){const t=document.getElementById("app");t.innerHTML=`
      <div id="app-layout" class="layout">
        <div id="sidebar-backdrop" class="sidebar-backdrop"></div>
        <aside id="sidebar" class="sidebar">
          <div class="brand">
            <div>
              <h1>VF1 / SEGA MODEL 1</h1>
              <div class="sub">M3: Playable 1v1 + Real ROM Engine</div>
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
          <!-- Safe-Area Top Chrome Bar (safely below camera notch / rounded corners, above HP gauges!) -->
          <div id="top-chrome-bar" class="top-chrome-bar">
            <div class="top-chrome-left">
              <div class="hud-top-right">
                <div class="hud-build-ts" id="hud-build-ts">v130 · 2026-12-28 15:36 JST</div>
                <div class="hud-stat-row">
                  <span class="hud-fps" id="hud-fps">-- FPS</span>
                  <span id="hud-framems">-- ms</span>
                  <span id="hud-tris">Tris: --</span>
                  <span id="hud-dpr">DPR: --</span>
                </div>
              </div>
              <button id="btn-audio-pill" class="audio-pill active" title="音声 ON / OFF 切替">🔊</button>
            </div>
            <div class="top-chrome-right">
              <button id="btn-hud-pause" class="hud-pause-pill" title="一時停止 / 再開">⏸</button>
              <button id="btn-exit-fs" class="btn btn-sm btn-exit-fs">☰ Setup / Exit</button>
              <button id="btn-mobile-menu" class="btn btn-sm mobile-toggle">☰ Controls</button>
            </div>
          </div>

          <div id="game-screen" class="game-screen">
            <div id="viewport" style="width:100%;height:100%;"></div>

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
                <div id="hud-match-end-actions" class="vf-match-end-actions">
                  <button id="btn-hud-rematch" class="vf-rematch-btn">▶ REMATCH</button>
                  <button id="btn-hud-exit-demo" class="vf-exit-demo-btn">⏹ 終了してデモへ</button>
                </div>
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
              <!-- Live Lever & Button Input Monitor (Auto & Manual Verification) -->
              <div id="input-monitor-hud" class="input-monitor-hud">
                <span id="im-mode" class="im-badge manual">MANUAL</span>
                <span id="im-arrow" class="im-arrow">●</span>
                <span id="im-btn-p" class="im-btn">P</span>
                <span id="im-btn-k" class="im-btn">K</span>
                <span id="im-btn-g" class="im-btn">G</span>
                <span id="im-move" class="im-move">READY</span>
              </div>
            </div>
          </div>

          <button id="btn-vpad-quick-edit" class="vpad-quick-edit-pill" title="仮想パッドの位置・サイズをスワイプ＆−/＋で調整">⚙ 配置</button>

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
    `;const e=this.el("p1-fighter-select"),i=this.el("p2-fighter-select"),n=this.el("play-p1-select"),a=this.el("play-p2-select");for(const d of Ce)for(const l of[e,i,n,a]){const p=document.createElement("option");p.value=d.id,p.textContent=d.name,l.appendChild(p)}e.value=this.p1FighterId,i.value=this.p2FighterId,n.value=this.p1FighterId,a.value=this.p2FighterId;const r=this.el("stage-ring-select"),o=this.el("play-ring-select");for(const d of ii)for(const l of[r,o]){const p=document.createElement("option");p.value=d.id,p.textContent=d.label,l.appendChild(p)}try{const d=window.localStorage.getItem(Oh);this.showTouchPad=d===null?!0:d==="1"}catch{this.showTouchPad=!0}this.el("chk-touch-pad").checked=this.showTouchPad,this.el("virtual-pad").classList.toggle("visible",this.showTouchPad),this.el("btn-vpad-quick-edit").classList.toggle("visible",this.showTouchPad),this.vpadOrientation=this.detectVPadOrientation(),this.vpadLayout=this.loadVPadLayout(this.vpadOrientation),this.applyVPadLayout(),this.input.bindVirtualPad(this.el("virtual-pad")),this.bindVPadLayoutEditor();try{const d=window.localStorage.getItem(Uh);this.showMoveAndInputHud=d===null?!0:d==="1"}catch{this.showMoveAndInputHud=!0}this.showInputMonitor=this.showMoveAndInputHud,this.el("chk-play-move-hud").checked=this.showMoveAndInputHud,this.el("chk-input-hud").checked=this.showInputMonitor,this.el("viewport-wrap").classList.toggle("hide-move-hud",!this.showMoveAndInputHud),this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor);const c=this.el("palette-select");for(const d of ds){const l=document.createElement("option");l.value=d.id,l.textContent=d.name,c.appendChild(l)}const h=this.el("preset-grid");for(const d of K1){const l=document.createElement("button");l.className="preset-btn",l.innerHTML=`<span class="p-title">${d.title}</span><span class="p-meta">${d.meta}</span>`,l.addEventListener("click",()=>this.applyPreset(d)),h.appendChild(l)}try{this.fullScreenAspect=window.localStorage.getItem(Bh)==="1"}catch{this.fullScreenAspect=!1}this.el("chk-fullscreen-aspect").checked=this.fullScreenAspect;const u=this.el("rom-motion-preset");for(const d of Tv){const l=document.createElement("option");l.value=`${d.bank}:${d.id}`,l.textContent=d.label,u.appendChild(l)}}bindEvents(){var d;document.querySelectorAll(".tab-btn").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.tab;document.querySelectorAll(".tab-btn").forEach(m=>m.classList.remove("active")),document.querySelectorAll(".tab-panel").forEach(m=>m.classList.remove("active")),l.classList.add("active"),this.el(`tab-${p}`).classList.add("active"),p==="play"&&this.romSet?this.enterPlayMode(!0):(this.exitPlayMode(),p==="fighter"&&this.romSet?this.rebuildArena(!1):p==="browse"&&this.romSet&&this.selectObject(this.selectedBank,this.selectedObjIdx,!0))})}),this.el("btn-open-rom-play").addEventListener("click",()=>this.el("file-input").click()),this.el("btn-play-restart").addEventListener("click",()=>{this.audio.unlock().then(l=>{l&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.enterPlayMode(!0)}),this.el("btn-app-reload").addEventListener("click",()=>{"serviceWorker"in navigator?navigator.serviceWorker.getRegistration().then(l=>l==null?void 0:l.update().catch(()=>{})).catch(()=>{}).finally(()=>window.location.reload()):window.location.reload()}),this.el("btn-hud-rematch").addEventListener("click",()=>{this.isPaused&&this.togglePauseState(),this.audio.unlock().then(l=>{l&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.combat.resetMatch()}),this.el("btn-hud-exit-demo").addEventListener("click",()=>{this.isPaused&&this.togglePauseState(),this.arcadeModeActive=!1,this.spectateMode=!1,this.el("chk-spectate-mode").checked=!1,this.startAttractDemo(!1)}),this.el("btn-play-fullscreen").addEventListener("click",()=>{this.audio.unlock().then(l=>{l&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.el("app-layout").classList.add("fullscreen-play"),this.el("sidebar").classList.remove("open"),this.viewer.triggerResize()}),this.el("btn-exit-fs").addEventListener("click",()=>{this.el("app-layout").classList.remove("fullscreen-play"),this.viewer.triggerResize()}),this.el("btn-attract-demo").addEventListener("click",()=>{this.romSet&&(this.attractDemo.active||this.charSelectActive||this.arcadeModeActive?this.enterDebugMode():this.audio.unlock().then(()=>{this.startAttractDemo()}))}),this.el("cs-fg-canvas").addEventListener("pointerdown",l=>{if(l.stopPropagation(),!this.charSelectActive||this.charSelectConfirmed)return;const m=this.el("cs-fg-canvas").getBoundingClientRect(),v=(l.clientX-m.left)/Math.max(1,m.width),g=(l.clientY-m.top)/Math.max(1,m.height),f=G1(v,g);f>=0?f===this.charSelectIdx?this.confirmCharSelect():this.selectCharCursor(f):g<.72&&this.confirmCharSelect()}),this.el("chk-fullscreen-aspect").addEventListener("change",l=>{this.fullScreenAspect=l.target.checked;try{window.localStorage.setItem(Bh,this.fullScreenAspect?"1":"0")}catch{}this.applyViewportAspectLayout()}),window.addEventListener("resize",()=>this.applyViewportAspectLayout()),window.addEventListener("orientationchange",()=>{window.setTimeout(()=>this.applyViewportAspectLayout(),60)}),this.applyViewportAspectLayout();try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}window.addEventListener("popstate",()=>{if(this.allowAppExit)return;if(this.el("sidebar").classList.contains("open")){this.setSidebarOpen(!1);try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}return}const l=this.el("exit-confirm-overlay");if(l.classList.contains("visible")){l.classList.remove("visible");try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}return}l.classList.add("visible");try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}}),this.el("btn-exit-cancel").addEventListener("click",()=>{this.el("exit-confirm-overlay").classList.remove("visible")}),this.el("btn-exit-confirm").addEventListener("click",()=>{this.allowAppExit=!0,this.bgm.stop(),this.el("exit-confirm-overlay").classList.remove("visible"),window.history.go(-2),window.setTimeout(()=>{try{window.close()}catch{}},120)}),window.addEventListener("keydown",l=>{if(!(l.target instanceof HTMLInputElement||l.target instanceof HTMLSelectElement)){if(this.waitingInitialTap&&!l.metaKey&&!l.ctrlKey&&!l.altKey){l.preventDefault(),this.beginOpeningDemoAfterInitialTap();return}if(this.attractDemo.active&&!l.metaKey&&!l.ctrlKey&&!l.altKey){l.preventDefault(),this.audio.unlock().then(()=>this.openCharSelectFromAttract());return}this.charSelectActive&&!this.charSelectConfirmed&&!l.metaKey&&!l.ctrlKey&&!l.altKey&&(l.key==="ArrowRight"||l.key==="d"||l.key==="D"?(l.preventDefault(),this.selectCharCursor((this.charSelectIdx+1)%Vi.length)):l.key==="ArrowLeft"||l.key==="a"||l.key==="A"?(l.preventDefault(),this.selectCharCursor((this.charSelectIdx+Vi.length-1)%Vi.length)):(l.key==="Enter"||l.key===" "||l.key==="j"||l.key==="J"||l.key==="k"||l.key==="K")&&(l.preventDefault(),this.confirmCharSelect()))}}),this.el("tap-to-play-overlay").addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),this.beginOpeningDemoAfterInitialTap()}),this.el("virtual-pad").addEventListener("pointerdown",l=>{var m;if(!(this.vpadEditMode||!((m=l.target)!=null&&m.closest("[data-vbtn]")))){if(this.waitingInitialTap){this.beginOpeningDemoAfterInitialTap();return}if(this.attractDemo.active){this.audio.unlock().then(()=>this.openCharSelectFromAttract());return}this.charSelectActive&&!this.charSelectConfirmed&&this.confirmCharSelect()}}),this.el("game-screen").addEventListener("pointerdown",l=>{var p;if(!((p=l.target)!=null&&p.closest("#char-select-overlay"))){if(this.el("sidebar").classList.contains("open")){this.setSidebarOpen(!1);return}if(!this.vpadEditMode){if(this.waitingInitialTap){this.beginOpeningDemoAfterInitialTap();return}this.attractDemo.active&&this.audio.unlock().then(()=>this.openCharSelectFromAttract())}}}),this.el("play-p1-select").addEventListener("change",l=>{this.p1FighterId=l.target.value,this.el("p1-fighter-select").value=this.p1FighterId,this.enterPlayMode(!0)}),this.el("play-p1-mode-select").addEventListener("change",l=>{this.p1CpuEnabled=l.target.value==="cpu",!this.p1CpuEnabled&&!this.moveTester.isAutoRunning&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1)}),this.el("play-p2-select").addEventListener("change",l=>{this.p2FighterId=l.target.value,this.el("p2-fighter-select").value=this.p2FighterId,this.enterPlayMode(!0)}),this.el("play-diff-select").addEventListener("change",l=>{this.cpuDifficulty=l.target.value,this.combat.setDifficulty(this.cpuDifficulty),this.input.setLocal2P(this.cpuDifficulty==="human")}),this.el("play-timer-select").addEventListener("change",l=>{const p=Number(l.target.value);this.combat.setRoundTimeLimit(Number.isFinite(p)?p:30)}),this.el("play-ring-size-select").addEventListener("change",l=>{const p=l.target.value,m=ii.find(g=>g.id===this.stageRingId);this.combat.setRingSizeMode(p,(m==null?void 0:m.ringIds)!==null);const v=p==="8"?1:p==="12"?1.5:p==="16"?2:2.5;this.viewer.setStageRingScale(v)}),this.el("play-ring-select").addEventListener("change",l=>{this.stageRingId=l.target.value,this.el("stage-ring-select").value=this.stageRingId;const p=ii.find(m=>m.id===this.stageRingId);if(p){this.selectedBgmSlot=p.bgmSlot;const m=this.el("play-bgm-select");Array.from(m.options).some(v=>Number(v.value)===p.bgmSlot)&&(m.value=String(p.bgmSlot))}this.enterPlayMode(!0)});const t=(l,p=!0)=>{this.viewer.setQualityPreset(l),this.el("play-quality-select").value=l,this.el("app-layout").classList.toggle("low-gpu-mode",l==="low"||l==="ultra");const m=l==="high"?2:l==="balanced"?1.5:1,v=this.el("dpr-cap");if(Array.from(v.options).some(g=>Number(g.value)===m)&&(v.value=String(m)),p)try{window.localStorage.setItem(Fh,l)}catch{}};this.el("play-quality-select").addEventListener("change",l=>{const p=l.target.value;t(p,!0)});try{const l=window.localStorage.getItem(Fh);(l==="high"||l==="balanced"||l==="low"||l==="ultra")&&t(l,!1)}catch{}this.el("chk-play-sfx").addEventListener("change",l=>{this.playSfxEnabled=l.target.checked,this.updateAudioPillUi()}),this.el("chk-play-bgm").addEventListener("change",l=>{this.playBgmEnabled=l.target.checked,this.audio.unlock().then(()=>{this.bgm.setEnabled(this.playBgmEnabled&&this.isPlayMode,this.audio.getContext()),this.playBgmEnabled&&this.isPlayMode&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-bgm-select").addEventListener("change",l=>{this.selectedBgmSlot=Number(l.target.value)||10,this.audio.unlock().then(()=>{this.playBgmEnabled&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-vol-slider").addEventListener("input",l=>{const p=Number(l.target.value);this.el("play-vol-val").textContent=`${p}%`,this.audio.setVolume(p/100)}),this.el("play-bgm-vol-slider").addEventListener("input",l=>{const p=Number(l.target.value);this.el("play-bgm-vol-val").textContent=`${p}%`,this.bgm.setVolume(p/100)});const e="vf1_stage_voffset_pct",i=(l,p=!0)=>{const m=Math.max(-30,Math.min(35,Math.round(l)));this.el("viewport-wrap").style.setProperty("--stage-y-pct",String(m));const v=this.el("viewport-wrap").classList.contains("portrait-43");if(this.viewer.setStageVerticalOffset(v&&m<0?0:m),this.el("play-stage-y-slider").value=String(m),this.el("play-stage-y-val").textContent=`${m>0?"+":""}${m}%`,p)try{localStorage.setItem(e,String(m))}catch{}};let n=0;try{const l=localStorage.getItem(e);l!==null&&Number.isFinite(Number(l))&&(n=Number(l))}catch{}i(n,!1),this.el("play-stage-y-slider").addEventListener("input",l=>{i(Number(l.target.value))}),this.el("btn-stage-y-down").addEventListener("click",()=>{const l=Number(this.el("play-stage-y-slider").value)||0;i(l-2)}),this.el("btn-stage-y-up").addEventListener("click",()=>{const l=Number(this.el("play-stage-y-slider").value)||0;i(l+2)}),this.el("btn-stage-y-reset").addEventListener("click",()=>{i(0)}),this.el("btn-test-sfx").addEventListener("click",()=>{this.audio.unlock().then(l=>{l&&(this.playCombatSfx({kind:"victory",fighterId:this.p1FighterId}),this.startPlayBgmIfReady()),this.updateAudioPillUi()})}),this.el("btn-audio-pill").addEventListener("click",l=>{l.stopPropagation(),this.audio.isRunning()&&!this.audioUserMuted&&(this.playSfxEnabled||this.playBgmEnabled)?(this.audioUserMuted=!0,this.playSfxEnabled=!1,this.playBgmEnabled=!1,this.el("chk-play-sfx").checked=!1,this.el("chk-play-bgm").checked=!1,this.bgm.setEnabled(!1,this.audio.getContext()),this.updateAudioPillUi()):(this.audioUserMuted=!1,this.playSfxEnabled=!0,this.playBgmEnabled=!0,this.el("chk-play-sfx").checked=!0,this.el("chk-play-bgm").checked=!0,this.audio.unlock().then(m=>{m&&(this.bgm.setEnabled(!0,this.audio.getContext()),this.startPlayBgmIfReady(),this.playCombatSfx({kind:"roundGo"})),this.updateAudioPillUi()}))}),(d=document.getElementById("btn-hud-pause"))==null||d.addEventListener("click",l=>{l.stopPropagation(),this.togglePauseState()}),this.input.onPauseShortcut(()=>{!this.isPlayMode||this.attractDemo.active||this.combat.phase!=="match_end"&&this.togglePauseState()}),this.input.onGamepadAnyPress(()=>{this.audioUserMuted||this.audio.unlock().then(l=>{l&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.attractDemo.active&&this.openCharSelectFromAttract()}),this.input.onGamepadChange((l,p)=>{this.connectedGamepadCount=l,this.connectedGamepadLabel=p,this.updatePlayBottomHint()}),this.el("chk-touch-pad").addEventListener("change",l=>{this.showTouchPad=l.target.checked;try{window.localStorage.setItem(Oh,this.showTouchPad?"1":"0")}catch{}this.el("virtual-pad").classList.toggle("visible",this.showTouchPad),this.el("btn-vpad-quick-edit").classList.toggle("visible",this.showTouchPad),!this.showTouchPad&&this.vpadEditMode&&this.setVPadEditMode(!1),this.updatePlayBottomHint()}),this.el("chk-play-move-hud").addEventListener("change",l=>{this.showMoveAndInputHud=l.target.checked,this.showInputMonitor=this.showMoveAndInputHud;try{window.localStorage.setItem(Uh,this.showMoveAndInputHud?"1":"0")}catch{}this.el("chk-input-hud").checked=this.showInputMonitor,this.el("viewport-wrap").classList.toggle("hide-move-hud",!this.showMoveAndInputHud),this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor),this.updatePlayBottomHint()}),this.el("chk-play-30fps").addEventListener("change",l=>{const p=l.target.checked?30:0;this.el("fps-cap").value=String(p),this.viewer.updateOptions({fpsCap:p})}),this.el("chk-spectate-mode").addEventListener("change",l=>{const p=l.target.checked;this.spectateMode=p,this.spectateNextTimer=0,p?((this.cpuDifficulty==="human"||this.cpuDifficulty.startsWith("debug_"))&&(this.cpuDifficulty="normal",this.el("play-diff-select").value="normal",this.input.setLocal2P(!1)),this.p1CpuEnabled=!0,this.el("play-p1-mode-select").value="cpu",this.startRandomSpectateBout()):(this.input.resetExternalPadState(),this.wasAutoTesting=!1)}),this.input.onRematchShortcut(()=>{this.isPlayMode&&this.combat.phase==="match_end"&&this.combat.resetMatch()});const a=()=>{if(!this.audioUserMuted){if(this.audio.isRunning()){window.removeEventListener("pointerdown",a,!0),window.removeEventListener("keydown",a,!0),window.removeEventListener("touchstart",a,!0),window.removeEventListener("click",a,!0);return}this.audio.unlock().then(l=>{l&&!this.audioUserMuted&&(this.startPlayBgmIfReady(),window.removeEventListener("pointerdown",a,!0),window.removeEventListener("keydown",a,!0),window.removeEventListener("touchstart",a,!0),window.removeEventListener("click",a,!0)),this.updateAudioPillUi()})}};window.addEventListener("pointerdown",a,!0),window.addEventListener("keydown",a,!0),window.addEventListener("touchstart",a,!0),window.addEventListener("click",a,!0),this.audio.onStatusChange(()=>{this.startPlayBgmIfReady(),this.updateAudioPillUi()}),window.__vf1AudioDebug=()=>({state:this.audio.getState(),running:this.audio.isRunning(),voicesPlayed:this.audio.getVoicesPlayed(),volume:this.audio.getVolume(),sfxEnabled:this.playSfxEnabled,bgmPlaying:this.bgm.isPlaying(),bgmSlot:this.bgm.getCurrentSlotId(),bgmNotes:this.bgm.getNotesTriggered(),bgmTracks:this.bgm.tracks.length}),this.moveTester.onStatusChange=()=>{(window.innerWidth<=820||this.el("app-layout").classList.contains("landscape-43"))&&!this.el("sidebar").classList.contains("open")||this.renderMoveTesterList()},this.el("chk-input-hud").addEventListener("change",l=>{this.showInputMonitor=l.target.checked,this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor)}),this.el("btn-mt-run-all").addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runAll(this.combat))}),this.el("btn-mt-stop").addEventListener("click",()=>{this.moveTester.stopAuto(),this.input.resetExternalPadState(),this.wasAutoTesting=!1}),this.viewer.onCombatStep(()=>{if(!this.isPlayMode)return null;if(this.input.pollGamepadSystem(),this.charSelectActive){if(this.charSelectConfirmed){if(this.charSelectConfirmFrames++,this.charSelectConfirmFrames>=45)return this.finishCharSelectIntoArcade(),null}else{if(this.pollCharSelectGamepad(),!this.vpadEditMode&&this.charSelectPadCooldown===0){const D=this.input.sampleP1(!0);D.forward?(this.charSelectPadCooldown=14,this.selectCharCursor((this.charSelectIdx+1)%Vi.length)):D.back&&(this.charSelectPadCooldown=14,this.selectCharCursor((this.charSelectIdx+Vi.length-1)%Vi.length))}this.charSelectTimerFrames>0?this.charSelectTimerFrames--:this.confirmCharSelect()}const x=Math.ceil(this.charSelectTimerFrames/60);this.drawCharSelectRomCanvas(x),this.syncCharSelectHeadWindowOffset(),this.combat.p1.state=this.charSelectConfirmed?"victory":"char_select",this.combat.p1.stateFrame++;const A=this.viewer.getRigs();let S=0,k=1.46,P=0;A.p1&&(A.p1.root.updateMatrixWorld(!0),A.p1.joints.head.getWorldPosition(this.tmpHeadPos),S=this.tmpHeadPos.x,k=this.tmpHeadPos.y,P=this.tmpHeadPos.z);const b=Ih[this.charSelectIdx]??Ih[0],_=Math.max(1.32,b.z*1.48),R=b.yawOffset*.85;return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!0,customCamera:{pos:[S+Math.sin(R)*_,k+.14,P+Math.cos(R)*_],look:[S,k+.11,P],fov:40,hardCut:!0}}}if(this.attractDemo.active){if(this.waitingInitialTap)return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:{pos:[2,1,9],look:[0,1,0],fov:44,hardCut:!0}};if(this.isPaused)return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:null};const x=this.attractDemo.step();if(!x)return null;this.lastAttractAct=x.act,x.restartOpeningBgm&&(this.openingBgmPlayedThisCycle=!1,this.startOpeningAttractBgm()),x.sceneSwap&&this.romSet&&this.catalog&&this.loadAttractScene(x.sceneSwap),this.renderAttractUi(x.ui);for(const A of x.sfxEvents)this.playCombatSfx(A);if(x.act==="title_logo")return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!0,customCamera:null};if(x.act==="demo_bout"){this.bgm.isPlaying()&&this.bgm.stop();const A=this.viewer.getRigs();this.combat.replayEnabled=!1;const S=this.combat.computeAttractP1Input();this.combat.step(S,null,A.p1,A.p2),this.combat.consumeSparks();for(const k of this.combat.consumeSfx())this.playCombatSfx(k);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.combat.getRenderFrame()}if(x.pairPoses){const A=(S,k)=>{S.fighterId=k.fighterId,S.x=k.x,S.y=k.y,S.z=k.z,S.vx=k.vx,S.vy=k.vy,S.vz=k.vz,S.facingYaw=k.facingYaw,S.state=k.state,S.stateFrame=k.stateFrame,S.moveId=k.moveId,S.moveFrame=k.moveFrame,S.hitstunLow=k.hitstunLow,S.postThrowDown=!!k.postThrowDown,S.airLandBounce=!!k.airLandBounce,S.throwAttackerId=k.throwAttackerId,S.activeThrowSlot=k.activeThrowSlot,S.victoryVariant=k.victoryVariant??0,S.directRomMotion=k.directRomMotion,S.hatKnockedOff=!!k.hatKnockedOff,S.hatKnockImpulse=k.hatKnockImpulse??null};A(this.combat.p1,x.pairPoses.p1),A(this.combat.p2,x.pairPoses.p2)}return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:x.camera}}this.arcadeModeActive&&this.combat.phase==="match_end"?this.combat.p1.wins>=this.combat.p2.wins&&this.arcadeStageIdx<$a.length-1&&(this.arcadeAdvanceTimer++,this.arcadeAdvanceTimer>=200&&(this.arcadeAdvanceTimer=0,this.startArcadeStage(this.arcadeStageIdx+1))):this.arcadeAdvanceTimer=0,this.spectateMode&&this.combat.phase==="match_end"?(this.spectateNextTimer++,this.spectateNextTimer>=210&&(this.spectateNextTimer=0,this.startRandomSpectateBout())):this.spectateNextTimer=0;const l=this.viewer.getRigs(),p=this.combat.p2.x>=this.combat.p1.x,m=this.combat.phase==="fighting",v=m?this.moveTester.produceAutoInput(this.combat):null,g=m&&!v&&(this.p1CpuEnabled||this.spectateMode)?this.combat.computeAttractP1Input():null,f=v||g?null:this.input.sampleP1(p),M=v??g??f,y=m&&this.cpuDifficulty==="human"&&!v?this.input.sampleP2(!p):null;if(v||g?(this.input.renderExternalPadState(M,p),this.wasAutoTesting=!0):this.wasAutoTesting&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1),this.isPaused)return this.combat.getRenderFrame();this.combat.replayEnabled=!this.moveTester.isAutoRunning,this.combat.step(M,y,l.p1,l.p2),this.moveTester.observeAfterStep(this.combat.p1,f,this.combat.p2),this.combat.consumeSparks();for(const x of this.combat.consumeSfx())this.playCombatSfx(x);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.renderInputMonitorHud(M,p),this.combat.getRenderFrame()}),this.el("btn-mobile-menu").addEventListener("click",l=>{l.stopPropagation(),this.setSidebarOpen(!this.el("sidebar").classList.contains("open"))}),this.el("sidebar-backdrop").addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),this.setSidebarOpen(!1)});const r=this.el("file-input");this.el("btn-pick-file").addEventListener("click",()=>r.click()),this.el("btn-open-rom").addEventListener("click",()=>r.click()),this.el("btn-open-rom-2").addEventListener("click",()=>r.click()),this.el("btn-retry-dev").addEventListener("click",()=>this.tryAutoLoadDevRom()),this.el("btn-clear-rom-cache").addEventListener("click",async()=>{await zl(),this.romCachedInBrowser=!1,this.bgm.stop(),this.populateRomInspector(),this.el("load-status").textContent="ブラウザ保存済み ROM キャッシュを削除しました。新しい ROM ZIP をドラッグ＆ドロップまたは選択してください。",this.el("drop-overlay").classList.remove("hidden")}),r.addEventListener("change",async()=>{var p;const l=(p=r.files)==null?void 0:p[0];l&&await this.loadFromBlob(l,l.name),r.value=""});const o=this.el("drop-card");window.addEventListener("dragover",l=>{l.preventDefault(),o.classList.add("dragover")}),window.addEventListener("dragleave",()=>{o.classList.remove("dragover")}),window.addEventListener("drop",async l=>{var m,v;l.preventDefault(),o.classList.remove("dragover");const p=(v=(m=l.dataTransfer)==null?void 0:m.files)==null?void 0:v[0];p&&await this.loadFromBlob(p,p.name)}),this.el("btn-mode-versus").addEventListener("click",()=>{this.arenaVersus=!0,this.el("btn-mode-versus").className="btn active-pose",this.el("btn-mode-solo").className="btn secondary",this.el("p2-fighter-wrap").style.display="flex",this.rebuildArena(!0)}),this.el("btn-mode-solo").addEventListener("click",()=>{this.arenaVersus=!1,this.el("btn-mode-solo").className="btn active-pose",this.el("btn-mode-versus").className="btn secondary",this.el("p2-fighter-wrap").style.display="none",this.rebuildArena(!0)}),this.el("p1-fighter-select").addEventListener("change",l=>{this.p1FighterId=l.target.value,this.el("play-p1-select").value=this.p1FighterId,this.rebuildArena(!1)}),this.el("p2-fighter-select").addEventListener("change",l=>{this.p2FighterId=l.target.value,this.el("play-p2-select").value=this.p2FighterId,this.rebuildArena(!1)}),this.el("stage-ring-select").addEventListener("change",l=>{this.stageRingId=l.target.value,this.el("play-ring-select").value=this.stageRingId,this.rebuildArena(!1)}),document.querySelectorAll("[data-pose]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.pose;if(this.p1Pose=p,this.p2Pose=p==="punch"||p==="kick"?"guard":p,this.viewer.setCustomArenaMotion(null),this.viewer.setPoses(this.p1Pose,this.p2Pose),document.querySelectorAll("[data-pose]").forEach(m=>{m.className=m===l?"btn btn-sm active-pose":"btn btn-sm secondary"}),(p==="punch"||p==="kick")&&this.romSet&&this.pcmCatalog){const m=this.romSet.multiPcmBanks[1],v=this.pcmCatalog.byChip[1];if(m&&v&&v.length>6){const g=p==="punch"?v[3]:v[5];this.audio.unlock().then(f=>{f&&this.audio.triggerOneShot(m.data,g,32e3)})}}})});const c=(l,p)=>{if(!this.motionCatalog)return;const v=(l===1?this.motionCatalog.bank1:this.motionCatalog.bank2).get(p);v&&(this.p1Pose="stance",this.viewer.setCustomArenaMotion(v),this.el("rom-motion-bank").value=String(l),this.el("rom-motion-id").value=String(p))};this.el("rom-motion-preset").addEventListener("change",l=>{const[p,m]=l.target.value.split(":");c(Number(p)===2?2:1,Number(m))});const h=l=>{if(!this.motionCatalog)return;const p=Number(this.el("rom-motion-bank").value)===2?2:1,m=p===1?this.motionCatalog.bank1:this.motionCatalog.bank2,v=Array.from(m.keys()).sort((y,x)=>y-x);if(v.length===0)return;const g=Number(this.el("rom-motion-id").value)||0,f=v.indexOf(g),M=f>=0?(f+l+v.length)%v.length:0;c(p,v[M])};this.el("btn-motion-prev").addEventListener("click",()=>h(-1)),this.el("btn-motion-next").addEventListener("click",()=>h(1)),this.el("rom-motion-id").addEventListener("change",l=>{const p=Number(this.el("rom-motion-bank").value)===2?2:1;c(p,Number(l.target.value)||0)}),this.el("rom-motion-bank").addEventListener("change",()=>{const l=Number(this.el("rom-motion-bank").value)===2?2:1;c(l,l===1?18:1)}),this.el("btn-reset-arena-cam").addEventListener("click",()=>this.viewer.resetCameraView()),this.el("pcm-chip-select").addEventListener("change",l=>{this.selectedPcmChip=Number(l.target.value),this.selectedSampleIdx=0,this.rebuildPcmList(),this.previewSelectedSample(!1)}),this.el("btn-pcm-play").addEventListener("click",()=>this.previewSelectedSample(!0)),this.el("btn-pcm-stop").addEventListener("click",()=>this.audio.stop()),this.el("chk-pcm-loop").addEventListener("change",l=>{this.pcmLoop=l.target.checked}),this.el("pcm-rate").addEventListener("change",l=>{this.pcmSampleRate=Number(l.target.value),this.previewSelectedSample(!0)}),this.el("pcm-pitch").addEventListener("input",l=>{this.pcmPitch=Number(l.target.value),this.el("pcm-pitch-val").textContent=`${this.pcmPitch>0?"+":""}${this.pcmPitch} st`}),this.el("bank-select").addEventListener("change",l=>{this.stopMorph(),this.selectedBank=Number(l.target.value),this.selectedObjIdx=0,this.rebuildObjectList(),this.selectObject(this.selectedBank,0,!0)}),this.el("btn-prev-obj").addEventListener("click",()=>this.stepObject(-1)),this.el("btn-next-obj").addEventListener("click",()=>this.stepObject(1)),this.el("obj-index-input").addEventListener("change",l=>{this.stopMorph();const p=Math.max(0,Number(l.target.value)||0);this.selectObject(this.selectedBank,p,!0)}),this.el("min-polys-slider").addEventListener("input",l=>{this.minPolysFilter=Number(l.target.value),this.el("filter-val").textContent=String(this.minPolysFilter),this.rebuildObjectList()}),this.el("btn-morph-play").addEventListener("click",()=>{this.morphPlaying=!this.morphPlaying,this.updateMorphUi()}),this.el("morph-slider").addEventListener("input",l=>{if(!this.activeMorphSeq)return;this.morphPlaying=!1;const p=Number(l.target.value);this.morphFrameFloat=p,this.selectObject(this.activeMorphSeq.bankIndex,this.activeMorphSeq.startObjectIndex+p,!1),this.updateMorphUi()}),this.el("shading-mode").addEventListener("change",l=>{this.viewer.updateOptions({shadingMode:l.target.value})}),this.el("palette-select").addEventListener("change",l=>{const p=l.target.value,m=ds.find(v=>v.id===p);m&&(this.selectedPalette=m,this.viewer.applyPalette(m,"p1"),this.el("tab-browse").classList.contains("active")&&this.selectObject(this.selectedBank,this.selectedObjIdx,!1))}),this.el("fps-cap").addEventListener("change",l=>{const p=Number(l.target.value)===30?30:0;this.el("chk-play-30fps").checked=p===30,this.viewer.updateOptions({fpsCap:p})}),this.el("axis-orient").addEventListener("change",l=>{this.viewer.updateOptions({orientation:l.target.value}),this.viewer.resetCameraView()}),this.el("dpr-cap").addEventListener("change",l=>{this.viewer.updateOptions({dprCap:Number(l.target.value)})}),this.el("chk-rotate").addEventListener("change",l=>this.viewer.updateOptions({autoRotate:l.target.checked})),this.el("chk-shadow").addEventListener("change",l=>this.viewer.updateOptions({showShadow:l.target.checked})),this.el("chk-wire").addEventListener("change",l=>this.viewer.updateOptions({wireframe:l.target.checked})),this.el("chk-normals").addEventListener("change",l=>this.viewer.updateOptions({showNormals:l.target.checked})),this.el("chk-double").addEventListener("change",l=>this.viewer.updateOptions({doubleSided:l.target.checked})),this.el("chk-grid").addEventListener("change",l=>this.viewer.updateOptions({showGrid:l.target.checked}));const u=()=>{const l=Number(this.el("light-az").value),p=Number(this.el("light-el").value);this.el("light-az-val").textContent=`${l}°`,this.el("light-el-val").textContent=`${p}°`,this.viewer.setLightAngle(l,p)};this.el("light-az").addEventListener("input",u),this.el("light-el").addEventListener("input",u),this.el("btn-reset-cam").addEventListener("click",()=>this.viewer.resetCameraView()),window.addEventListener("keydown",l=>{l.target instanceof HTMLInputElement||l.target instanceof HTMLSelectElement||this.el("tab-browse").classList.contains("active")&&(l.key==="ArrowRight"?this.stepObject(1):l.key==="ArrowLeft"?this.stepObject(-1):l.key===" "&&this.activeMorphSeq&&(l.preventDefault(),this.morphPlaying=!this.morphPlaying,this.updateMorphUi()))}),this.viewer.onTelemetry(l=>{const p=this.el("hud-fps");p.textContent=`${l.fps.toFixed(1)} FPS`,p.classList.toggle("warn",l.fps<28),this.el("hud-framems").textContent=`${l.frameMs.toFixed(1)}ms`,this.el("hud-tris").textContent=`${l.triangles.toLocaleString()} tris`,this.el("hud-dpr").textContent=`${l.dpr.toFixed(1)}x`}),this.viewer.onMorphTick(l=>{if(!this.morphPlaying||!this.activeMorphSeq)return;this.morphFrameFloat=(this.morphFrameFloat+l*this.morphFps)%this.activeMorphSeq.length;const p=Math.floor(this.morphFrameFloat),m=this.activeMorphSeq.startObjectIndex+p;m!==this.selectedObjIdx&&this.selectObject(this.activeMorphSeq.bankIndex,m,!1),this.el("morph-slider").value=String(p),this.el("morph-frame-label").textContent=`${p+1} / ${this.activeMorphSeq.length}`})}async tryAutoLoadDevRom(){const t=this.el("load-status"),e=await su();if(e)try{this.romCachedInBrowser=!0,this.ingestRomBuffer(e.buffer,e.name);return}catch{await zl(),this.romCachedInBrowser=!1}{this.el("drop-overlay").classList.remove("hidden"),t.textContent="初回のみお手持ちの VF1 ROM ZIP をドラッグ＆ドロップまたは選択してください（ブラウザ内に自動保存され、次回から自動起動します）。";return}}async loadFromBlob(t,e){const i=this.el("load-status");this.el("drop-overlay").classList.remove("hidden"),i.textContent=`解凍・解析中: ${e} (${(t.size/1024/1024).toFixed(2)} MB)...`;try{const n=await t.arrayBuffer();this.ingestRomBuffer(n,e);const a=await au(e,n);this.romCachedInBrowser=a,this.populateRomInspector()}catch(n){i.textContent=`読込エラー: ${n instanceof Error?n.message:String(n)}`}}ingestRomBuffer(t,e){const i=eu(t,e),n=gv(i.polyBanks),a=vv(i.multiPcmBanks),r=Ev(i);this.romSet=i,this.catalog=n,this.pcmCatalog=a,this.motionCatalog=r,this.bgm.loadFromRom(i,a);const o=this.el("play-bgm-select");o.innerHTML="";for(const u of this.bgm.tracks){const d=document.createElement("option");d.value=String(u.slotId),d.textContent=u.label,o.appendChild(d)}if(this.bgm.tracks.length>0){const u=ii.find(l=>l.id===this.stageRingId)??ii[0],d=this.bgm.tracks.find(l=>l.slotId===u.bgmSlot);this.selectedBgmSlot=d?d.slotId:this.bgm.tracks[0].slotId,o.value=String(this.selectedBgmSlot)}this.viewer.setTgpSinLut(i.tgpSinLut),this.viewer.setMotionCatalog(r),this.combat.setMotionCatalog(r),this.viewer.setLightAngle(35,52),this.el("drop-overlay").classList.add("hidden"),this.el("rom-badge").textContent=`${n.objects.length.toLocaleString()} MESH · ${r.totalDecoded} MOT`;const c=this.el("bank-select");c.innerHTML="";for(const u of i.polyBanks){const d=document.createElement("option");d.value=String(u.bankIndex),d.textContent=`${u.label} (${n.byBank[u.bankIndex].length})`,c.appendChild(d)}this.romTitleLogoUrl=F1(i);const h=document.getElementById("attract-rom-logo-img");h&&this.romTitleLogoUrl&&(h.src=this.romTitleLogoUrl),this.romFont=Fl.create(i),this.romFont&&(this.romFont.drawToCanvas(this.el("attract-press-start-canvas"),["PRESS START"],"yellow"),this.romFont.drawToCanvas(this.el("attract-demo-canvas"),["DEMO PLAY"],"yellow"),this.romFont.drawToCanvas(this.el("hud-replay-canvas"),["REPLAY"],"yellow")),this.charSelectRenderer=Bl.create(i),this.populateRomInspector(),this.rebuildObjectList(),this.rebuildPcmList(),this.previewSelectedSample(!1),this.applyViewportAspectLayout(),this.startAttractDemo(!0)}shortFighterName(t){const e=t.toLowerCase().replace(/-2p$/,""),i={akira:"AKIRA",pai:"PAI",lau:"LAU",wolf:"WOLF",jeffry:"JEFFRY",kage:"KAGE",sarah:"SARAH",jacky:"JACKY",dural:"DURAL"};return i[e]?i[e]:(t.replace(/^\[[^\]]+\]\s*/,"").replace(/\s*\([^)]*\)/g,"").trim().split(/\s+/)[0]||"AKIRA").toUpperCase()}enterPlayMode(t){var d,l;if(!this.romSet||!this.catalog)return;this.isPlayMode=!0,this.arenaVersus=!0,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("viewport-wrap").classList.add("playing"),this.input.setEnabled(!0),this.input.setLocal2P(this.cpuDifficulty==="human");const e=Ce.find(p=>p.id===this.p1FighterId)??Ce[0];let i=Ce.find(p=>p.id===this.p2FighterId)??Ce[8];if(i.id===e.id){const p=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,m=Ce.find(v=>v.id===p);m&&(i=m)}const n=this.getPalette(e.defaultPaletteId),a=i.id===e.id?this.getPalette("akira-2p"):this.getPalette(i.defaultPaletteId),r=ii.find(p=>p.id===this.stageRingId)??ii[0],o=this.viewer.displayFighterArena(this.romSet,this.catalog,e,n,i,a,r.ringIds,this.getPalette("vf1-arcade"),!1,r.id);this.combat.setRingBounds(r.ringIds!==null);const c=this.el("play-ring-size-select").value||"12",h=c==="8"?1:c==="12"?1.5:c==="16"?2:2.5;this.viewer.setStageRingScale(h),this.combat.setDifficulty(this.cpuDifficulty),t&&this.combat.resetMatch(this.shortFighterName(e.id),this.shortFighterName(i.id),e.id,i.id),this.el("cmd-list-title").textContent=`${this.shortFighterName(e.name)} — Command List`;const u=t1(e.id);this.el("play-cmd-list").innerHTML=u.map(([p,m])=>`<span class="ck">${p}</span><span class="cv">${m}</span>`).join(""),this.moveTester.fighterId!==e.id||this.moveTester.cases.length===0?this.moveTester.setFighter(e.id):this.moveTester.stopAuto(),this.viewer.setPlayMode(!0),this.lastHudKey="",this.renderArcadeHud(this.combat.getHudSnapshot()),this.startPlayBgmIfReady(),this.updateAudioPillUi(),this.el("play-kv").innerHTML=`
      <span class="k">Matchup</span><span class="v">${this.shortFighterName(e.name)} vs ${this.shortFighterName(i.name)}</span>
      <span class="k">ROM Motions</span><span class="v">${((d=this.motionCatalog)==null?void 0:d.totalDecoded)??0} AM2 Clips (43-ch ROM)</span>
      <span class="k">ROM Audio</span><span class="v">${this.bgm.tracks.length} 68k BGM + ${((l=this.pcmCatalog)==null?void 0:l.totalSamples)??0} MultiPCM</span>
      <span class="k">ROM Tris</span><span class="v">${o.totalTriangles.toLocaleString()} tris (${o.partCount} parts)</span>
      <span class="k">Ring Out</span><span class="v">${r.ringIds?"Active (8m×8m Edge)":"Off (No Ring)"}</span>
    `,this.updatePlayBottomHint()}setSidebarOpen(t){this.el("sidebar").classList.toggle("open",t),this.el("sidebar-backdrop").classList.toggle("visible",t),t&&this.renderMoveTesterList()}detectVPadOrientation(){return window.innerWidth>window.innerHeight?"landscape":"portrait"}applyViewportAspectLayout(){const t=window.innerWidth,e=window.innerHeight,i=e>t*1.05,n=t>e*1.1&&e<=600,a=i&&!this.fullScreenAspect,r=n&&!this.fullScreenAspect;this.el("viewport-wrap").classList.toggle("portrait-43",a),this.el("app-layout").classList.toggle("portrait-43",a),this.el("viewport-wrap").classList.toggle("landscape-43",r),this.el("app-layout").classList.toggle("landscape-43",r);const o=this.detectVPadOrientation();o!==this.vpadOrientation&&(this.vpadOrientation=o,this.vpadLayout=this.loadVPadLayout(o),this.applyVPadLayout());const c=Number(this.el("play-stage-y-slider").value)||0;this.el("viewport-wrap").style.setProperty("--stage-y-pct",String(c)),this.viewer.setStageVerticalOffset(a&&c<0?0:c),this.input.invalidatePadRects(),this.viewer.triggerResize(),requestAnimationFrame(()=>{this.viewer.triggerResize(),this.input.invalidatePadRects(),this.charSelectActive&&this.syncCharSelectHeadWindowOffset()})}updateArcadeDebugButtonLabel(){const t=this.attractDemo.active||this.charSelectActive||this.arcadeModeActive;this.el("btn-attract-demo").textContent=t?"🛠 デバッグモード":"🕹 アーケードモード"}startOpeningAttractBgm(){if(!this.playBgmEnabled||this.audioUserMuted)return;const t=this.audio.getContext();if(!t||t.state!=="running")return;const e=this.bgm.tracks.find(i=>i.slotId===19)??this.bgm.tracks.find(i=>i.slotId===6)??this.bgm.tracks[0];e&&(this.openingBgmPlayedThisCycle=!0,this.bgm.playTrack(e.slotId,t,!1))}startPlayBgmIfReady(){if(!this.isPlayMode||!this.playBgmEnabled||this.audioUserMuted)return;const t=this.audio.getContext();if(!(!t||t.state!=="running")){if(this.attractDemo.active){if(this.lastAttractAct==="demo_bout"){this.bgm.isPlaying()&&this.bgm.stop();return}!this.openingBgmPlayedThisCycle&&this.lastAttractAct==="v60_opening"&&this.startOpeningAttractBgm();return}if(this.charSelectActive){const e=this.bgm.tracks.find(i=>i.slotId===1)??this.bgm.tracks[0];e&&(!this.bgm.isPlaying()||this.bgm.getCurrentSlotId()!==e.slotId)&&this.bgm.playTrack(e.slotId,t);return}(!this.bgm.isPlaying()||this.bgm.getCurrentSlotId()!==this.selectedBgmSlot)&&this.bgm.playTrack(this.selectedBgmSlot,t)}}beginOpeningDemoAfterInitialTap(){this.audioUserMuted=!1;const t=this.waitingInitialTap;this.waitingInitialTap=!1,this.audio.unlock().then(e=>{e&&(this.bgm.setEnabled(this.playBgmEnabled,this.audio.getContext()),t&&this.attractDemo.active?(this.attractDemo.start(),this.lastAttractUiKey="",this.lastAttractAct="v60_opening",this.openingBgmPlayedThisCycle=!1,this.startOpeningAttractBgm()):this.attractDemo.active&&this.lastAttractAct!=="demo_bout"&&!this.openingBgmPlayedThisCycle?this.startOpeningAttractBgm():this.startPlayBgmIfReady()),this.updateAudioPillUi()})}startAttractDemo(t=!1){!this.romSet||!this.catalog||(this.isPaused&&this.togglePauseState(),this.charSelectActive=!1,this.charSelectConfirmed=!1,this.arcadeModeActive=!1,this.viewer.setCharSelectView(!1),this.el("char-select-overlay").classList.remove("visible"),(!this.isPlayMode||!this.viewer.getRigs().p1)&&this.enterPlayMode(!1),this.moveTester.stopAuto(),this.input.setEnabled(!1),this.attractSavedBgmSlot=this.selectedBgmSlot,this.attractDemo.start(),this.lastAttractUiKey="",this.lastAttractAct="v60_opening",this.openingBgmPlayedThisCycle=!1,this.waitingInitialTap=t&&!this.audio.isRunning()&&!this.audioUserMuted,this.el("viewport-wrap").classList.add("playing","attract-mode"),this.el("viewport-wrap").classList.remove("char-select-mode"),this.el("attract-overlay").classList.add("visible"),this.setSidebarOpen(!1),this.loadAttractScene({p1Id:"sarah",p2Id:"kage",stageRingId:"jacky",hideP2:!1,startDemoBout:!1}),this.viewer.setPlayMode(!0),this.updateArcadeDebugButtonLabel(),this.waitingInitialTap?this.bgm.stop():this.startOpeningAttractBgm(),this.updateAudioPillUi())}openCharSelectFromAttract(){if(!(!this.romSet||!this.catalog)){if(this.attractDemo.stop(),this.combat.p1.directRomMotion=void 0,this.combat.p2.directRomMotion=void 0,this.charSelectActive=!0,this.charSelectConfirmed=!1,this.charSelectConfirmFrames=0,this.charSelectTimerFrames=1200,this.charSelectLastDrawnKey="",this.arcadeModeActive=!1,this.charSelectPadCooldown=14,this.isPlayMode=!0,this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("viewport-wrap").classList.add("playing","char-select-mode"),this.el("char-select-overlay").classList.add("visible"),this.input.setEnabled(!1),this.updateArcadeDebugButtonLabel(),this.playBgmEnabled&&!this.audioUserMuted){const t=this.audio.getContext();if(t&&t.state==="running"){const e=this.bgm.tracks.find(i=>i.slotId===1)??this.bgm.tracks[0];e&&this.bgm.playTrack(e.slotId,t)}}this.selectCharCursor(this.charSelectIdx,!1),this.drawCharSelectRomCanvas(20),requestAnimationFrame(()=>this.syncCharSelectHeadWindowOffset())}}drawCharSelectRomCanvas(t){if(!this.charSelectRenderer)return;const e=`${this.charSelectIdx}|${t}|${this.charSelectConfirmed?1:0}`;if(e===this.charSelectLastDrawnKey)return;this.charSelectLastDrawnKey=e;const i=document.getElementById("cs-fg-canvas"),n=i==null?void 0:i.getContext("2d");if(!i||!n)return;const a=this.charSelectRenderer.renderForeground(this.charSelectIdx,t,this.charSelectConfirmed);n.putImageData(new ImageData(new Uint8ClampedArray(a),ea,br),0,0)}syncCharSelectHeadWindowOffset(){var d,l,p;if(!this.charSelectActive)return;const t=this.el("viewport"),e=this.el("cs-fg-canvas"),i=t.getBoundingClientRect(),n=e.getBoundingClientRect();if(i.width<10||n.width<10)return;const a=n.left+n.width*((ja.x+ja.w*.5)/ea),r=n.top+n.height*((ja.y+ja.h*.5)/br),o=i.left+i.width*.5,c=i.top+i.height*.5,h=o-a,u=c-r;this.viewer.setCharSelectView(!0,(d=this.charSelectRenderer)==null?void 0:d.skyRgba,((l=this.charSelectRenderer)==null?void 0:l.skyWidth)??512,((p=this.charSelectRenderer)==null?void 0:p.skyHeight)??224,[h,u])}selectCharCursor(t,e=!0){const i=Vi.length;this.charSelectIdx=(t%i+i)%i;const n=Vi[this.charSelectIdx];if(this.charSelectLastDrawnKey="",e&&this.playCombatSfx({kind:"whoosh",fighterId:n,whooshTier:"light"}),this.romSet&&this.catalog){const a=Ce.find(r=>r.id===n)??Ce[0];this.viewer.displayFighterArena(this.romSet,this.catalog,a,this.getPalette(a.defaultPaletteId),null,this.getPalette(a.defaultPaletteId),null,this.getPalette("vf1-arcade"),!1,"none"),this.viewer.setPlayMode(!0),this.combat.p1.fighterId=a.id,this.combat.p1.x=0,this.combat.p1.y=0,this.combat.p1.z=0,this.combat.p1.facingYaw=0,this.combat.p1.state="idle",this.combat.p1.stateFrame=0,this.syncCharSelectHeadWindowOffset()}}pollCharSelectGamepad(){var e,i,n,a,r;if(this.charSelectPadCooldown>0){this.charSelectPadCooldown--;return}if(typeof navigator>"u"||!navigator.getGamepads)return;const t=navigator.getGamepads();for(let o=0;o<t.length;o++){const c=t[o];if(!c||!c.connected)continue;const h=c.axes[0]??0,u=h>.5||((e=c.buttons[15])==null?void 0:e.pressed),d=h<-.5||((i=c.buttons[14])==null?void 0:i.pressed);if(((n=c.buttons[0])==null?void 0:n.pressed)||((a=c.buttons[2])==null?void 0:a.pressed)||((r=c.buttons[9])==null?void 0:r.pressed)){this.charSelectPadCooldown=20,this.confirmCharSelect();return}if(u){this.charSelectPadCooldown=12,this.selectCharCursor(this.charSelectIdx+1);return}if(d){this.charSelectPadCooldown=12,this.selectCharCursor(this.charSelectIdx-1);return}}}confirmCharSelect(){if(this.charSelectConfirmed)return;this.charSelectConfirmed=!0,this.charSelectConfirmFrames=0,this.charSelectLastDrawnKey="";const t=Vi[this.charSelectIdx];this.playCombatSfx({kind:"roundGo",fighterId:t}),this.drawCharSelectRomCanvas(Math.ceil(this.charSelectTimerFrames/60))}finishCharSelectIntoArcade(){const t=Vi[this.charSelectIdx];this.charSelectActive=!1,this.charSelectConfirmed=!1,this.viewer.setCharSelectView(!1),this.el("char-select-overlay").classList.remove("visible"),this.el("viewport-wrap").classList.remove("char-select-mode"),this.startArcadeMode(t)}startArcadeMode(t){this.p1FighterId=t,this.el("play-p1-select").value=t,this.el("p1-fighter-select").value=t,this.p1CpuEnabled=!1,this.el("play-p1-mode-select").value="human",this.spectateMode=!1,this.el("chk-spectate-mode").checked=!1,this.arcadeModeActive=!0,this.arcadeStageIdx=0,this.arcadeAdvanceTimer=0,this.updateArcadeDebugButtonLabel(),this.startArcadeStage(0)}startArcadeStage(t){this.arcadeStageIdx=Math.max(0,Math.min($a.length-1,t));const e=$a[this.arcadeStageIdx],i=e===this.p1FighterId?`${e}-2p`:e;this.p2FighterId=i,this.stageRingId=e;const n=ii.find(r=>r.id===e)??ii[0];this.selectedBgmSlot=n.bgmSlot,this.cpuDifficulty=this.arcadeStageIdx>=6?"hard":"normal",this.el("play-p2-select").value=i,this.el("p2-fighter-select").value=i,this.el("play-ring-select").value=e,this.el("stage-ring-select").value=e,this.el("play-diff-select").value=this.cpuDifficulty;const a=this.el("play-bgm-select");Array.from(a.options).some(r=>Number(r.value)===n.bgmSlot)&&(a.value=String(n.bgmSlot)),this.enterPlayMode(!0),this.startPlayBgmIfReady()}enterDebugMode(){this.attractDemo.stop(),this.charSelectActive=!1,this.charSelectConfirmed=!1,this.arcadeModeActive=!1,this.viewer.setCharSelectView(!1),this.combat.p1.directRomMotion=void 0,this.combat.p2.directRomMotion=void 0,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo","char-select-mode"),this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("char-select-overlay").classList.remove("visible"),this.selectedBgmSlot=this.attractSavedBgmSlot,this.updateArcadeDebugButtonLabel(),this.enterPlayMode(!0)}loadAttractScene(t){if(!this.romSet||!this.catalog)return;const e=Ce.find(o=>o.id===t.p1Id)??Ce[0],i=Ce.find(o=>o.id===t.p2Id)??Ce[7],n=ii.find(o=>o.id===t.stageRingId)??ii[0];this.viewer.displayFighterArena(this.romSet,this.catalog,e,this.getPalette(e.defaultPaletteId),i,this.getPalette(i.defaultPaletteId),n.ringIds,this.getPalette("vf1-arcade"),!1,n.id),this.viewer.setPlayMode(!0);const a=this.el("play-ring-size-select").value||"12",r=a==="8"?1:a==="12"?1.5:a==="16"?2:2.5;this.viewer.setStageRingScale(r),this.combat.setRingBounds(n.ringIds!==null),this.combat.setDifficulty("hard"),t.startDemoBout?(this.bgm.stop(),this.combat.resetMatch(this.shortFighterName(e.id),this.shortFighterName(i.id),e.id,i.id),this.combat.phase="fighting",this.combat.phaseFrame=0,this.combat.bannerTitle="",this.combat.bannerSub="",this.el("viewport-wrap").classList.remove("attract-solo")):this.el("viewport-wrap").classList.add("attract-solo")}renderAttractUi(t){const e=`${t.showTitle?1:0}|${t.showFullTitleLogo?1:0}|${t.profileName}|${t.showDemoBadge?1:0}`;if(e===this.lastAttractUiKey)return;this.lastAttractUiKey=e,this.el("attract-title-box").classList.toggle("visible",t.showTitle&&!t.showFullTitleLogo),this.el("attract-full-logo").classList.toggle("visible",t.showFullTitleLogo),this.el("attract-profile-box").classList.toggle("visible",t.profileName.length>0&&!t.showFullTitleLogo),t.profileName.length>0&&(this.el("attract-prof-name").textContent=t.profileName,this.el("attract-prof-style").textContent=t.profileStyle,this.el("attract-prof-country").textContent=t.profileCountry),this.el("attract-demo-badge").classList.toggle("visible",t.showDemoBadge)}exitPlayMode(){(this.attractDemo.active||this.charSelectActive||this.arcadeModeActive)&&(this.attractDemo.stop(),this.charSelectActive=!1,this.charSelectConfirmed=!1,this.arcadeModeActive=!1,this.viewer.setCharSelectView(!1),this.el("viewport-wrap").classList.remove("attract-mode","attract-solo","char-select-mode"),this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("char-select-overlay").classList.remove("visible"),this.updateArcadeDebugButtonLabel()),this.isPlayMode=!1,this.moveTester.stopAuto(),this.bgm.stop(),this.input.setEnabled(!1),this.el("viewport-wrap").classList.remove("playing"),this.el("app-layout").classList.remove("fullscreen-play"),this.el("hud-bottom").style.display="flex",this.viewer.setPlayMode(!1),this.viewer.triggerResize(),this.updateAudioPillUi()}togglePauseState(){this.isPaused=!this.isPaused,this.isPaused?this.bgm.pause():this.bgm.resume(this.audio.getContext());const t=document.getElementById("btn-hud-pause");t&&(t.textContent=this.isPaused?"▶":"⏸",t.classList.toggle("paused",this.isPaused),t.title=this.isPaused?"再開":"一時停止")}updatePlayBottomHint(){const t=this.el("hud-bottom");if(!this.showMoveAndInputHud||this.showTouchPad&&this.connectedGamepadCount===0){t.style.display="none";return}if(t.style.display="flex",this.connectedGamepadCount>0){const e=this.connectedGamepadCount>=2?`🎮 ${this.connectedGamepadLabel} x${this.connectedGamepadCount}`:`🎮 ${this.connectedGamepadLabel}`;t.textContent=`${e} · Stick/D-Pad: 移動 · X: P · Y/B: K · A/LB: G · RB: 投げ(P+G) · RT: P+K · LT: K+G · Start: ポーズ`;return}t.textContent=this.cpuDifficulty==="human"?"1P: WASD + J(P)/K(K)/L(G) · 投げ: J+L / U · 2P: Arrows + N/M/, · 投げ: N+, / .":"Move: A/D/W/S · P: J · K: K · G: L · 投げ: P+G (J+L / U) · ↖+K: サマーソルト · ダウン攻撃: ↑+P / ↓+P"}renderMoveTesterList(){const t=this.el("mt-list"),e=this.el("mt-summary"),i=this.moveTester.cases;let n=0,a=0,r=0;for(const c of i){const h=this.moveTester.results.get(c.id);(h==null?void 0:h.auto)==="pass"&&n++,(h==null?void 0:h.auto)==="fail"&&a++,h!=null&&h.manual&&r++}const o=a>0?` · NG:${a}`:"";e.textContent=`自動: ${n}/${i.length} PASS${o} · 手動: ${r}/${i.length} OK`,t.innerHTML="";for(const c of i){const h=this.moveTester.results.get(c.id)??{auto:"idle",manual:!1,detail:""},u=document.createElement("div");u.className=`mt-row${h.auto==="running"?" running":""}`;const d=document.createElement("div");d.className="mt-info";const l=document.createElement("div");l.className="mt-name",l.textContent=c.name;const p=document.createElement("div");p.className="mt-cmd",p.textContent=h.detail?`${c.command} · ${h.detail}`:c.command,d.append(l,p);const m=document.createElement("div");m.className="mt-badges";const v=document.createElement("span");v.className=`mt-pill ${h.auto}`,v.textContent=h.auto==="pass"?"自動✓":h.auto==="fail"?"自動NG":h.auto==="running"?"実行中":"自動-";const g=document.createElement("span");g.className=`mt-pill ${h.manual?"pass":"idle"}`,g.textContent=c.expectNoThrow?"仕様":h.manual?"手動✓":"手動-";const f=document.createElement("button");f.type="button",f.className="btn secondary btn-sm mt-run-btn",f.textContent="▶",f.title=`${c.name} を自動入力テスト`,f.addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runSingle(c.id,this.combat))}),m.append(v,g,f),u.append(d,m),t.appendChild(u)}}renderInputMonitorHud(t,e){const i=this.el("input-monitor-hud");if(!this.showInputMonitor){i.classList.add("hidden");return}i.classList.remove("hidden");const{arrow:n}=y1(t,e),a=t.p||t.pPressed,r=t.k||t.kPressed,o=t.g||t.gPressed,c=this.moveTester.isAutoRunning?"AUTO":this.p1CpuEnabled?"1P CPU":"MANUAL",h=this.moveTester.isAutoRunning?this.moveTester.activeAutoLabel:this.combat.p1.lastMoveLabel||this.combat.p1.state.toUpperCase(),u=`${c}|${n}|${a?1:0}${r?1:0}${o?1:0}|${h}`;if(u===this.lastInputHudKey)return;this.lastInputHudKey=u;const d=this.el("im-mode");d.textContent=c,d.className=`im-badge ${this.moveTester.isAutoRunning||this.p1CpuEnabled?"auto":"manual"}`,this.el("im-arrow").textContent=n,this.el("im-btn-p").classList.toggle("lit",a),this.el("im-btn-k").classList.toggle("lit",r),this.el("im-btn-g").classList.toggle("lit",o),this.el("im-move").textContent=h}startRandomSpectateBout(){const t=p=>{const m=p.replace(/-2p$/,"");return m.startsWith("akira")?"akira":m},e=Ce,i=e[Math.floor(Math.random()*e.length)],n=e.filter(p=>t(p.id)!==t(i.id)),a=n.length>0?n:e,r=a[Math.floor(Math.random()*a.length)],o=ii.filter(p=>p.ringIds!==null),c=o.length>0?o:ii,h=c.filter(p=>p.id!==this.stageRingId),u=h.length>0?h:c,d=u[Math.floor(Math.random()*u.length)];this.p1FighterId=i.id,this.p2FighterId=r.id,this.stageRingId=d.id,this.selectedBgmSlot=d.bgmSlot,this.el("play-p1-select").value=i.id,this.el("play-p2-select").value=r.id,this.el("p1-fighter-select").value=i.id,this.el("p2-fighter-select").value=r.id,this.el("play-ring-select").value=d.id,this.el("stage-ring-select").value=d.id;const l=this.el("play-bgm-select");Array.from(l.options).some(p=>Number(p.value)===d.bgmSlot)&&(l.value=String(d.bgmSlot)),this.p1CpuEnabled=!0,this.el("play-p1-mode-select").value="cpu",this.enterPlayMode(!0),this.startPlayBgmIfReady()}renderArcadeHud(t){const e=Math.max(0,Math.min(100,t.p1.hp/t.p1.maxHp*100)),i=Math.max(0,Math.min(100,t.p1.trailHp/t.p1.maxHp*100)),n=Math.max(0,Math.min(100,t.p2.hp/t.p2.maxHp*100)),a=Math.max(0,Math.min(100,t.p2.trailHp/t.p2.maxHp*100)),r=this.moveTester.isAutoRunning||!!t.timerUnlimited,o=[e.toFixed(1),i.toFixed(1),n.toFixed(1),a.toFixed(1),t.p1.wins,t.p2.wins,r?"INF":`${t.timerSec}:${t.timerCentis}`,t.roundNumber,t.bannerTitle,t.bannerSub,t.calloutP1,t.calloutP2,t.p1.lastMove,t.p2.lastMove,t.phase,this.showMoveAndInputHud?1:0,this.arcadeModeActive?1:0].join("|");if(o===this.lastHudKey)return;this.lastHudKey=o,this.el("hud-p1-name").textContent=t.p1.name,this.el("hud-p2-name").textContent=t.p2.name;const c=this.el("hud-p1-fill");c.style.width=`${e}%`,c.classList.toggle("danger",e<25),this.el("hud-p1-trail").style.width=`${i}%`;const h=this.el("hud-p2-fill");h.style.width=`${n}%`,h.classList.toggle("danger",n<25),this.el("hud-p2-trail").style.width=`${a}%`,this.el("hud-p1-pip-0").classList.toggle("won",t.p1.wins>=1),this.el("hud-p1-pip-1").classList.toggle("won",t.p1.wins>=2),this.el("hud-p2-pip-0").classList.toggle("won",t.p2.wins>=1),this.el("hud-p2-pip-1").classList.toggle("won",t.p2.wins>=2);const u=this.el("hud-timer"),d=this.el("hud-timer-sec"),l=this.el("hud-timer-cs-wrap"),p=this.el("hud-timer-cs");r?(d.textContent="∞",l.style.display="none"):(d.textContent=String(t.timerSec).padStart(2,"0"),p.textContent=String(t.timerCentis).padStart(2,"0"),l.style.display=""),u.classList.toggle("low",!r&&t.timerSec<=9),this.el("hud-replay-badge").classList.toggle("visible",t.isReplay),this.el("hud-p1-move").textContent=this.showMoveAndInputHud?t.p1.lastMove:"",this.el("hud-p2-move").textContent=this.showMoveAndInputHud?t.p2.lastMove:"",this.el("hud-p1-callout").textContent=this.showMoveAndInputHud?t.calloutP1:"",this.el("hud-p2-callout").textContent=this.showMoveAndInputHud?t.calloutP2:"";const m=this.arcadeModeActive&&t.phase==="match_end"&&t.p1.wins<t.p2.wins,v=this.arcadeModeActive&&t.phase==="match_end"&&t.p1.wins>=t.p2.wins&&this.arcadeStageIdx<$a.length-1,g=this.el("hud-banner"),f=t.bannerTitle.length>0&&!t.isReplay;if(g.classList.toggle("visible",f),f){const y=m?"GAME OVER":t.bannerTitle,x=t.bannerSub?[y,t.bannerSub]:[y],A=this.el("hud-banner-canvas");this.romFont&&this.romFont.drawToCanvas(A,x,"yellow",8)?(A.style.display="block",this.el("hud-banner-title").style.display="none",this.el("hud-banner-sub").style.display="none"):(A.style.display="none",this.el("hud-banner-title").style.display="block",this.el("hud-banner-title").textContent=y,this.el("hud-banner-sub").style.display=t.bannerSub?"block":"none",this.el("hud-banner-sub").textContent=t.bannerSub)}const M=t.phase==="match_end"&&!v&&!this.spectateMode;this.el("hud-match-end-actions").classList.toggle("visible",M)}updateAudioPillUi(){const t=document.getElementById("btn-audio-pill"),e=this.audio.isRunning()&&!this.audioUserMuted&&(this.playSfxEnabled||this.playBgmEnabled);t&&(e?(t.textContent="🔊",t.title="音声 ON（タップで OFF）",t.className="audio-pill active"):(t.textContent="🔇",t.title=this.audioUserMuted?"音声 OFF（タップで ON）":"タップで音声・BGM を有効化",t.className="audio-pill locked"));const i=document.getElementById("tap-to-play-overlay");if(i){const n=!!this.romSet&&(this.waitingInitialTap||!this.audio.isRunning()&&!this.audioUserMuted);i.classList.toggle("visible",n)}}playCombatSfx(t){if(!this.playSfxEnabled||!this.romSet||!this.pcmCatalog)return;const e=(h,u=32e3,d=.85,l=0)=>{const p=this.romSet.multiPcmBanks[1],m=this.pcmCatalog.byChip[1];if(!p||!m||m.length===0)return;const v=m.find(g=>g.sampleIndex===h)??m[h%m.length];v&&this.audio.triggerOneShot(p.data,v,u,d,l)},i={akira:[213,214,216,212,215,217,216],"akira-2p":[213,214,216,212,215,217,216],lau:[226,225,222,223,224,223,223],jacky:[221,218,221,220,219,220,220],kage:[247,249,255,253,254,252,251],wolf:[210,207,208,209,211,209,209],dural:[null,null,null,null,null,null,null],sarah:[235,233,232,236,234,236,236],pai:[227,230,227,229,231,229,229],jeffry:[246,242,244,245,243,245,245]},n=24e3,a=16500,r=15750,o=(h,u,d=.78)=>{if(!h||u===void 0)return;const l=h.replace(/-2p$/,""),p=i[l];if(!p)return;const m=p[u];m!=null&&e(m,r,d,0)},c=h=>{const u=t.damage??(t.kind==="hitHeavy"?24:12),d=!!t.isKick,l=t.hitSfxIdx??0;if(h)e(23,n,1,0);else if(l===1)e(48,n,.96,0),e(53,n,.78,0);else if(l===2||l===3)e(50,n,.96,0),e(53,n,.78,0);else if(l===9)e(41,n,.94,0),e(43,n,.78,0);else if(l===10||l===6)e(39,n,.94,0);else if(l===4||l===5||l===8)e(20,n,.96,0);else{const p=u>=40?2:u>=20?1:0,m=d?18+p:21+p;e(m,n,p>=1?.96:.88,0)}t.defenderIsDural&&e(d?15:14,n,.82,0)};switch(t.kind){case"whoosh":{const h=t.whooshTier??"medium";e(h==="light"?1:h==="heavy"?3:2,n,h==="light"?.44:h==="heavy"?.76:.62,0),t.voiceRow!==void 0&&o(t.fighterId,t.voiceRow,.78);break}case"hitLight":c(!1);break;case"hitHeavy":c(!1);break;case"hitCounter":c(!0);break;case"guard":e(8,n,.88,0);break;case"throw":t.voiceRow!==void 0&&o(t.fighterId,t.voiceRow,.88),e(32,n,.55,0);break;case"throwSlam":t.fighterId==="dural"?e(29,n,1,0):(e(29,n,.98,0),e(30,n,.65,0));break;case"matLand":t.isOutside?e(7,n,.65,0):t.fighterId==="dural"?e(29,n,.55,0):e(30,n,.42,0);break;case"ko":t.fromThrow||e(30,n,1,0),e(165,n,.96,0),t.isExcellent&&window.setTimeout(()=>e(181,a,.95,0),750);break;case"ringOut":e(178,a,.98,0);break;case"timeOver":e(168,a,.96,0);break;case"roundStart":{const h=Math.max(1,Math.min(9,t.roundNumber??1));e(205,a,.9,0),window.setTimeout(()=>e(184+h,a,.9,0),420),window.setTimeout(()=>e(183,n,.92,0),820);break}case"roundGo":e(206,n,.98,0);break;case"victory":{const h=(t.fighterId??"akira").replace(/-2p$/,""),u=i[h]??i.akira,d=t.victoryVariant===1?3:t.victoryVariant===2?6:5,l=u[d];l!=null?(e(l,r,.98,0),window.setTimeout(()=>e(176,a,.92,0),1550)):e(176,a,.95,0);break}}}getPalette(t){return ds.find(e=>e.id===t)??ds[0]}rebuildArena(t){if(!this.romSet||!this.catalog)return;const e=Ce.find(h=>h.id===this.p1FighterId)??Ce[0];let i=this.arenaVersus?Ce.find(h=>h.id===this.p2FighterId)??Ce[1]:null;if(i&&i.id===e.id){const h=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,u=Ce.find(d=>d.id===h);u&&(i=u)}const n=this.getPalette(e.defaultPaletteId),a=i&&i.id===e.id?this.getPalette("akira-2p"):this.getPalette((i==null?void 0:i.defaultPaletteId)??"dural-chrome"),r=ii.find(h=>h.id===this.stageRingId)??ii[0],o=this.getPalette("vf1-arcade"),c=this.viewer.displayFighterArena(this.romSet,this.catalog,e,n,i,a,r.ringIds,o,t,r.id);this.el("arena-kv").innerHTML=`
      <span class="k">1P Fighter</span><span class="v">${e.name} (${c.p1Triangles.toLocaleString()} tris)</span>
      <span class="k">2P Fighter</span><span class="v">${i?`${i.name} (${c.p2Triangles.toLocaleString()} tris)`:"Solo Mode"}</span>
      <span class="k">Stage Ring</span><span class="v">${r.ringIds?`${c.stageTriangles.toLocaleString()} tris (Bank 0 #${r.ringIds.join("+#")})`:"Disabled"}</span>
      <span class="k">Total Scene</span><span class="v">${c.totalTriangles.toLocaleString()} tris (${c.partCount} ROM parts)</span>
      <span class="k">Hierarchy</span><span class="v">Pelvis → Torso → Head/Arms &amp; Legs</span>
    `,this.el("hud-bottom").textContent=i?`1v1 Arena: ${e.name} vs ${i.name} · ${c.totalTriangles.toLocaleString()} tris (Real ROM Meshes + Stage Ring)`:`Solo Fighter: ${e.name} · ${c.totalTriangles.toLocaleString()} tris (${c.partCount} ROM parts)`}rebuildPcmList(){if(!this.pcmCatalog)return;const t=this.pcmCatalog.byChip[this.selectedPcmChip]??[];this.el("pcm-count-label").textContent=`${t.length} samples`;const e=this.el("pcm-list");e.innerHTML="";for(let i=0;i<t.length;i++){const n=t[i],a=(n.sampleCount/this.pcmSampleRate*1e3).toFixed(0),r=document.createElement("button");r.className="obj-item",i===this.selectedSampleIdx&&r.classList.add("selected"),r.innerHTML=`
        <span>#${n.sampleIndex} ${n.isLooped?"⟳":"♪"}</span>
        <span class="dim">0x${n.startAddr.toString(16)} · ${a}ms (${n.is12Bit?"12b":"8b"})</span>
      `,r.addEventListener("click",()=>{this.selectedSampleIdx=i,e.querySelectorAll(".obj-item").forEach((o,c)=>{o.classList.toggle("selected",c===i)}),this.previewSelectedSample(!0)}),e.appendChild(r)}}previewSelectedSample(t){if(!this.romSet||!this.pcmCatalog)return;const e=this.romSet.multiPcmBanks[this.selectedPcmChip],i=this.pcmCatalog.byChip[this.selectedPcmChip];if(!e||!i||i.length===0)return;const n=i[Math.max(0,Math.min(this.selectedSampleIdx,i.length-1))],a=t?this.audio.playSample(e.data,n,this.pcmSampleRate,this.pcmLoop,this.pcmPitch):mr(e.data,n);this.drawWaveform(a,n);const r=(n.sampleCount/this.pcmSampleRate*1e3).toFixed(1);this.el("pcm-kv").innerHTML=`
      <span class="k">Chip / Slot</span><span class="v">MultiPCM #${n.chipIndex+1} — Sample #${n.sampleIndex}</span>
      <span class="k">ROM Offset</span><span class="v">0x${n.startAddr.toString(16).padStart(6,"0")} (${n.is12Bit?"12-bit":"8-bit signed"})</span>
      <span class="k">Length</span><span class="v">${n.sampleCount.toLocaleString()} samples (${r} ms)</span>
      <span class="k">Loop Point</span><span class="v">${n.loopPoint.toLocaleString()} (${n.isLooped?"Looped":"One-Shot"})</span>
      <span class="k">ADSR Env</span><span class="v">0x${n.envHex}</span>
    `}drawWaveform(t,e){const i=this.el("wave-canvas"),n=i.getContext("2d");if(!n)return;const a=i.width,r=i.height;n.fillStyle="#060a14",n.fillRect(0,0,a,r),n.strokeStyle="rgba(148, 163, 184, 0.25)",n.beginPath(),n.moveTo(0,r/2),n.lineTo(a,r/2),n.stroke();const o=Math.max(1,Math.floor(t.length/a));n.strokeStyle="#38bdf8",n.beginPath();for(let c=0;c<a;c++){const h=Math.floor(c/a*t.length);let u=1,d=-1;for(let m=0;m<o&&h+m<t.length;m++){const v=t[h+m];v<u&&(u=v),v>d&&(d=v)}const l=(.5-d*.45)*r,p=(.5-u*.45)*r;n.moveTo(c+.5,l),n.lineTo(c+.5,Math.max(p,l+1))}if(n.stroke(),e.isLooped&&e.sampleCount>0){const c=e.loopPoint/e.sampleCount*a;n.strokeStyle="#f59e0b",n.beginPath(),n.moveTo(c,0),n.lineTo(c,r),n.stroke()}}populateRomInspector(){if(!this.romSet||!this.catalog||!this.pcmCatalog)return;const t=this.romSet,e=this.catalog;this.el("rom-summary-kv").innerHTML=`
      <span class="k">Archive</span><span class="v">${t.archiveName}</span>
      <span class="k">Browser Cache</span><span class="v">${this.romCachedInBrowser?"IndexedDB 保存済（次回自動起動）":"未保存（Dev/一時読込）"}</span>
      <span class="k">Uncompressed</span><span class="v">${(t.totalUncompressedSize/1024/1024).toFixed(2)} MB (${t.chips.length} chips)</span>
      <span class="k">Decode + Index</span><span class="v">${(t.parseTimeMs+e.indexTimeMs).toFixed(0)} ms</span>
      <span class="k">3D Objects</span><span class="v">${e.objects.length.toLocaleString()} (${Ce.length} full rigs)</span>
      <span class="k">Poly Records</span><span class="v">${e.totalPolyRecords.toLocaleString()} (Q:${e.totalQuads.toLocaleString()} / T:${e.totalTris.toLocaleString()})</span>
      <span class="k">AM2 Motions</span><span class="v">${this.motionCatalog?`${this.motionCatalog.totalDecoded} clips (B1:${this.motionCatalog.bank1.size} B2:${this.motionCatalog.bank2.size})`:"N/A"}</span>
      <span class="k">MultiPCM Audio</span><span class="v">${this.pcmCatalog.totalSamples} samples (8 MB)</span>
      <span class="k">V60 Roster</span><span class="v">${t.detectedRoster.join(", ")||"N/A"}</span>
      <span class="k">68k Sound Vec</span><span class="v">${t.soundCpuVectors?`SSP 0x${t.soundCpuVectors.ssp.toString(16)} / PC 0x${t.soundCpuVectors.pc.toString(16)}`:"N/A"}</span>
    `;const i=Nn(t.tgpSinLut,Math.PI/6),n=Nn(t.tgpSinLut,Math.PI/4),a=Nn(t.tgpSinLut,Math.PI/2),r=Nn(t.tgpSinLut,Math.PI*1.5);this.el("tgp-lut-kv").innerHTML=`
      <span class="k">Quarter-Wave</span><span class="v">${t.tgpSinLut?"16,384 float32 (0..90°)":"Missing"}</span>
      <span class="k">sin(30°)</span><span class="v">${i.toFixed(6)} (err ${Math.abs(i-.5).toExponential(1)})</span>
      <span class="k">sin(45°)</span><span class="v">${n.toFixed(6)} (err ${Math.abs(n-Math.SQRT1_2).toExponential(1)})</span>
      <span class="k">sin(90°)</span><span class="v">${a.toFixed(6)} (err ${Math.abs(a-1).toExponential(1)})</span>
      <span class="k">sin(270°)</span><span class="v">${r.toFixed(6)} (err ${Math.abs(r+1).toExponential(1)})</span>
    `,this.el("chip-total-size").textContent=`${(t.totalUncompressedSize/1024/1024).toFixed(2)} MB`;const o=this.el("chip-list");o.innerHTML="";for(const c of t.chips){const h=document.createElement("div");h.className="chip-row",h.innerHTML=`
        <span>${c.name} <span class="sub-tag">${c.subsystem}</span></span>
        <span style="color:var(--muted)">${(c.size/1024).toFixed(0)} KB</span>
      `,h.title=c.role,o.appendChild(h)}}rebuildObjectList(){if(!this.catalog)return;const t=this.catalog.byBank[this.selectedBank]??[],e=t.filter(a=>a.polyRecords>=this.minPolysFilter);this.el("bank-count").textContent=`${e.length} / ${t.length} objs`;const i=this.el("obj-list");i.innerHTML="";const n=e.slice(0,250);for(const a of n){const r=document.createElement("button");r.className="obj-item",r.dataset.idx=String(a.objectIndex),a.objectIndex===this.selectedObjIdx&&r.classList.add("selected");const o=a.morphGroupId!==null?" ⟳":a.isStageLike?" ◼":"";r.innerHTML=`
        <span>#${a.objectIndex}${o}</span>
        <span class="dim">${a.polyRecords}p · ${a.sizeX.toFixed(2)}×${a.sizeY.toFixed(2)}</span>
      `,r.addEventListener("click",()=>{this.stopMorph(),this.selectObject(a.bankIndex,a.objectIndex,!0)}),i.appendChild(r)}}applyPreset(t){if(this.catalog){if(this.stopMorph(),t.paletteId){const e=ds.find(i=>i.id===t.paletteId);e&&(this.selectedPalette=e,this.el("palette-select").value=e.id,this.viewer.applyPalette(e,"p1"))}t.orientation&&(this.el("axis-orient").value=t.orientation,this.viewer.updateOptions({orientation:t.orientation})),this.selectedBank=t.bank,this.el("bank-select").value=String(t.bank),this.minPolysFilter=0,this.el("min-polys-slider").value="0",this.el("filter-val").textContent="0",this.rebuildObjectList(),this.selectObject(t.bank,t.objectIndex,!0),t.playMorph&&this.activeMorphSeq&&(this.morphPlaying=!0,this.updateMorphUi())}}stepObject(t){if(!this.catalog)return;this.stopMorph();const e=this.catalog.byBank[this.selectedBank];if(!e||e.length===0)return;const i=(this.selectedObjIdx+t+e.length)%e.length;this.selectObject(this.selectedBank,i,!0)}selectObject(t,e,i){if(!this.romSet||!this.catalog)return;const n=this.catalog.byBank[t];if(!n||n.length===0)return;const a=Math.max(0,Math.min(e,n.length-1)),r=n[a];this.selectedBank=t,this.selectedObjIdx=a,this.el("obj-index-input").value=String(a),document.querySelectorAll("#obj-list .obj-item").forEach(h=>{h.classList.toggle("selected",Number(h.dataset.idx)===a)});const o=fr(this.romSet.polyBanks[t],r,this.selectedPalette,{polyColorIndices:this.romSet.polyColorIndices,romPaletteRgb555:this.romSet.romPaletteRgb555,useTrueRomColors:this.selectedPalette.id!=="material-debug"});this.viewer.displayDecodedMesh(o,i),this.el("obj-kv").innerHTML=`
      <span class="k">Bank / ID</span><span class="v">Bank ${t} #${r.objectIndex} (Global #${r.globalId})</span>
      <span class="k">ROM Offset</span><span class="v">dw 0x${r.dwordOffset.toString(16).padStart(6,"0")} (${(r.dwordOffset*4).toLocaleString()} B)</span>
      <span class="k">Records</span><span class="v">${r.polyRecords} (Seeds: ${o.seedRecords})</span>
      <span class="k">Primitives</span><span class="v">${o.drawnQuads} Quads + ${o.drawnTris} Tris = ${o.emittedTriangles} GPU Tris</span>
      <span class="k">ROM Bounds</span><span class="v">${r.sizeX.toFixed(3)} × ${r.sizeY.toFixed(3)} × ${r.sizeZ.toFixed(3)}</span>
      <span class="k">Mat Slots</span><span class="v">[${r.materialSlots.join(", ")}]</span>
      <span class="k">Link Attrs</span><span class="v">${r.rawAttrs.map(h=>"0x"+h.toString(16)).join(", ")}</span>
    `,this.el("hud-bottom").textContent=`Bank ${t} #${r.objectIndex} · @0x${r.dwordOffset.toString(16)} · ${o.drawnQuads}Q + ${o.drawnTris}T (${o.emittedTriangles} tris) · Slots [${r.materialSlots.join(",")}]`;const c=this.el("morph-box");if(r.morphGroupId!==null){const h=this.catalog.morphSequences[r.morphGroupId];this.activeMorphSeq=h;const u=a-h.startObjectIndex;this.morphFrameFloat=u,c.style.display="flex";const d=this.el("morph-slider");d.max=String(h.length-1),d.value=String(u),this.el("morph-frame-label").textContent=`${u+1} / ${h.length}`,this.updateMorphUi()}else this.activeMorphSeq=null,this.morphPlaying=!1,c.style.display="none"}stopMorph(){this.morphPlaying=!1,this.updateMorphUi()}updateMorphUi(){const t=this.el("btn-morph-play");t.textContent=this.morphPlaying?"⏸ Pause Morph":"▶ Play Morph"}getVPadWidgetElement(t){return t==="stick"?this.el("vpad-stick-zone"):this.el(`vpad-btn-${t}`)}loadVPadLayout(t=this.vpadOrientation){const e=Za(t),i=Za(t),n=t==="landscape"?Dh:Lh;try{const a=window.localStorage.getItem(n)??(t==="portrait"?window.localStorage.getItem(z1):null);if(!a)return i;const r=JSON.parse(a),o=(c,h,u,d)=>typeof c=="number"&&Number.isFinite(c)?Math.max(h,Math.min(u,c)):d;for(const c of qa){const h=r[c],u=e[c];h&&(i[c]={x:o(h.x,mo,go,u.x),y:o(h.y,vo,bo,u.y),scale:o(h.scale,xo,_o,u.scale)})}}catch{}return i}saveVPadLayout(){const t=this.vpadOrientation==="landscape"?Dh:Lh;try{window.localStorage.setItem(t,JSON.stringify(this.vpadLayout))}catch{}}applyVPadLayout(){for(const a of qa){const r=this.vpadLayout[a],o=this.getVPadWidgetElement(a);o.style.left=`${r.x.toFixed(1)}%`,o.style.bottom=`${r.y.toFixed(1)}%`,o.style.transform=`translate3d(-50%, 50%, 0) scale(${r.scale.toFixed(2)})`,o.classList.toggle("selected",a===this.vpadEditTarget)}this.input.invalidatePadRects();const t=this.vpadLayout[this.vpadEditTarget],e=`${t.x.toFixed(0)}%`,i=`${t.y.toFixed(0)}%`,n=`${Math.round(t.scale*100)}%`;this.el("vpad-opt-x-val").textContent=e,this.el("vpad-opt-y-val").textContent=i,this.el("vpad-opt-scale-val").textContent=n,this.el("vpad-et-x-val").textContent=e,this.el("vpad-et-y-val").textContent=i,this.el("vpad-et-scale-val").textContent=n,document.querySelectorAll("[data-vpad-select]").forEach(a=>{const r=a.dataset.vpadSelect===this.vpadEditTarget;a.className=r?"btn btn-sm active-pose":"btn btn-sm secondary"})}setVPadEditMode(t){this.vpadEditMode=t,t&&!this.showTouchPad&&(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.input.setEditMode(t),this.el("virtual-pad").classList.toggle("edit-mode",t);const e=this.el("btn-vpad-edit");e.textContent=t?"✓ 配置完了":"⚙ スワイプ配置",e.className=t?"btn btn-sm active-pose":"btn secondary btn-sm";const i=this.el("btn-vpad-quick-edit");i.classList.toggle("active",t),i.textContent=t?"✓ 完了":"⚙ 配置",this.applyVPadLayout()}selectVPadEditTarget(t){this.vpadEditTarget=t,this.applyVPadLayout()}stepVPadProp(t,e){const i=this.vpadLayout[this.vpadEditTarget];t==="x"?i.x=Math.max(mo,Math.min(go,Math.round((i.x+e)*10)/10)):t==="y"?i.y=Math.max(vo,Math.min(bo,Math.round((i.y+e)*10)/10)):t==="scale"&&(i.scale=Math.max(xo,Math.min(_o,Math.round((i.scale+e)*100)/100))),this.applyVPadLayout(),this.saveVPadLayout()}bindVPadLayoutEditor(){this.el("btn-vpad-edit").addEventListener("click",()=>this.setVPadEditMode(!this.vpadEditMode)),this.el("btn-vpad-quick-edit").addEventListener("click",()=>this.setVPadEditMode(!this.vpadEditMode)),this.el("btn-et-done").addEventListener("click",()=>this.setVPadEditMode(!1));let t=!1,e=0;const i=this.el("btn-vpad-reset"),n=this.el("btn-et-reset"),a=()=>{t=!1,e&&(window.clearTimeout(e),e=0),i.textContent="↺ 初期配置に戻す",n.textContent="↺ 初期化"},r=u=>{if(u.preventDefault(),u.stopPropagation(),!t){t=!0,i.textContent="⚠ もう一度押すと初期化",n.textContent="⚠ 再押しで初期化",e&&window.clearTimeout(e),e=window.setTimeout(a,3e3);return}a(),this.vpadLayout=Za(this.vpadOrientation),this.applyVPadLayout(),this.saveVPadLayout()};i.addEventListener("click",r),n.addEventListener("click",r),document.querySelectorAll("[data-vpad-select]").forEach(u=>{u.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation(),a();const l=u.dataset.vpadSelect;qa.includes(l)&&this.selectVPadEditTarget(l)})}),document.querySelectorAll("[data-vpad-step]").forEach(u=>{u.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation(),a();const[l,p]=(u.dataset.vpadStep??"").split(":"),m=Number(p);Number.isFinite(m)&&(l==="x"||l==="y"||l==="scale")&&(this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible")),this.stepVPadProp(l,m))})});const o=this.el("virtual-pad");let c=null;for(const u of qa){const d=this.getVPadWidgetElement(u);d.addEventListener("pointerdown",l=>{var S;if(!this.vpadEditMode)return;l.preventDefault(),l.stopPropagation(),this.selectVPadEditTarget(u);try{d.setPointerCapture(l.pointerId)}catch{}const p=!!((S=l.target)!=null&&S.closest("[data-vpad-resize]")),m=d.getBoundingClientRect(),v=m.left+m.width*.5,g=m.top+m.height*.5,f=this.vpadLayout[u],M=l.clientX-v,y=l.clientY-g,x=Math.max(20,Math.hypot(M,y)),A=Math.hypot(M,y);c={kind:p?"resize":"move",target:u,pointerId:l.pointerId,startClientX:l.clientX,startClientY:l.clientY,startValX:f.x,startValY:f.y,startScale:f.scale,centerClientX:v,centerClientY:g,startRadius:x,dirX:A>1?M/A:Math.SQRT1_2,dirY:A>1?y/A:Math.SQRT1_2}},{passive:!1})}window.addEventListener("pointermove",u=>{if(!c||c.pointerId!==u.pointerId)return;const d=o.getBoundingClientRect(),l=Math.max(1,d.width),p=Math.max(1,d.height),m=this.vpadLayout[c.target];if(c.kind==="move"){const v=(u.clientX-c.startClientX)/l*100,g=-(u.clientY-c.startClientY)/p*100;m.x=Math.max(mo,Math.min(go,Math.round((c.startValX+v)*2)/2)),m.y=Math.max(vo,Math.min(bo,Math.round((c.startValY+g)*2)/2))}else{const g=((u.clientX-c.centerClientX)*c.dirX+(u.clientY-c.centerClientY)*c.dirY)/c.startRadius,f=c.startScale*g;m.scale=Math.max(xo,Math.min(_o,Math.round(f*100)/100))}this.applyVPadLayout()},{passive:!0});const h=u=>{!c||c.pointerId!==u.pointerId||(c=null,this.saveVPadLayout())};window.addEventListener("pointerup",h),window.addEventListener("pointercancel",h)}}new W1;"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
