var zd=Object.defineProperty;var Hd=(s,t,e)=>t in s?zd(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var E=(s,t,e)=>Hd(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();var gi=Uint8Array,ms=Uint16Array,Vd=Int32Array,Xh=new gi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jh=new gi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Kd=new gi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),qh=function(s,t){for(var e=new ms(31),i=0;i<31;++i)e[i]=t+=1<<s[i-1];for(var n=new Vd(e[30]),i=1;i<30;++i)for(var a=e[i];a<e[i+1];++a)n[a]=a-e[i]<<5|i;return{b:e,r:n}},$h=qh(Xh,2),Zh=$h.b,Wd=$h.r;Zh[28]=258,Wd[258]=28;var Yd=qh(jh,0),Xd=Yd.b,Po=new ms(32768);for(var xe=0;xe<32768;++xe){var ln=(xe&43690)>>1|(xe&21845)<<1;ln=(ln&52428)>>2|(ln&13107)<<2,ln=(ln&61680)>>4|(ln&3855)<<4,Po[xe]=((ln&65280)>>8|(ln&255)<<8)>>1}var Qs=(function(s,t,e){for(var i=s.length,n=0,a=new ms(t);n<i;++n)s[n]&&++a[s[n]-1];var r=new ms(t);for(n=1;n<t;++n)r[n]=r[n-1]+a[n-1]<<1;var o;if(e){o=new ms(1<<t);var l=15-t;for(n=0;n<i;++n)if(s[n])for(var c=n<<4|s[n],u=t-s[n],h=r[s[n]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)o[Po[h]>>l]=c}else for(o=new ms(i),n=0;n<i;++n)s[n]&&(o[n]=Po[r[s[n]-1]++]>>15-s[n]);return o}),sa=new gi(288);for(var xe=0;xe<144;++xe)sa[xe]=8;for(var xe=144;xe<256;++xe)sa[xe]=9;for(var xe=256;xe<280;++xe)sa[xe]=7;for(var xe=280;xe<288;++xe)sa[xe]=8;var Qh=new gi(32);for(var xe=0;xe<32;++xe)Qh[xe]=5;var jd=Qs(sa,9,1),qd=Qs(Qh,5,1),Ir=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Ti=function(s,t,e){var i=t/8|0;return(s[i]|s[i+1]<<8)>>(t&7)&e},Lr=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},$d=function(s){return(s+7)/8|0},kl=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new gi(s.subarray(t,e))},Zd=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],fi=function(s,t,e){var i=new Error(t||Zd[s]);if(i.code=s,Error.captureStackTrace&&Error.captureStackTrace(i,fi),!e)throw i;return i},Qd=function(s,t,e,i){var n=s.length,a=i?i.length:0,r=n*8,o=!e,l=t.i,c=o||l!=2,u=t.f||0,h=t.p||0,d=t.b||0,m=t.l,v=t.d,p=t.m,g=t.n;if(!n||u&&!m)return o?new gi(0):e.subarray(0,t.b||0);o&&(e=new gi(n*3));var f=function(Ot){var bt=e.length;if(Ot>bt){var zt=new gi(Math.max(bt*2,Ot));zt.set(e),e=zt}};do{if(!m){u=Ti(s,h,1);var M=Ti(s,h+1,3);if(h+=3,M)if(M==1)m=jd,v=qd,p=9,g=5;else if(M==2){var A=Ti(s,h,31)+257,S=Ti(s,h+10,15)+4,T=A+Ti(s,h+5,31)+1;h+=14;for(var b=new gi(T),x=new gi(19),R=0;R<S;++R)x[Kd[R]]=Ti(s,h+R*3,7);h+=S*3;for(var D=Ir(x),L=(1<<D)-1,H=Qs(x,D,1),R=0;R<T;){var W=H[Ti(s,h,L)];h+=W&15;var y=W>>4;if(y<16)b[R++]=y;else{var O=0,K=0;for(y==16?(K=3+Ti(s,h,3),h+=2,O=b[R-1]):y==17?(K=3+Ti(s,h,7),h+=3):y==18&&(K=11+Ti(s,h,127),h+=7);K--;)b[R++]=O}}var V=b.subarray(0,A),rt=b.subarray(A);p=Ir(V),g=Ir(rt),m=Qs(V,p,1),v=Qs(rt,g,1)}else fi(1);else{var y=$d(h)+4,_=s[y-4]|s[y-3]<<8,P=y+_;if(P>n){fi(0);break}c&&f(d+_),e.set(s.subarray(y,Math.min(P,y+e.length-d)),d),t.b=d+=_,t.p=h=P*8,t.f=u;continue}if(h>r){fi(0);break}}c&&f(d+131072);for(var et=(1<<p)-1,nt=(1<<g)-1,gt=h;;gt=h){var O=m[Lr(s,h)&et],Ct=O>>4;if(h+=O&15,h>r){fi(0);break}if(O||fi(2),Ct<256)e[d++]=Ct;else if(Ct==256){gt=h,m=null;break}else{var X=Ct-254;if(Ct>264){var R=Ct-257,N=Xh[R];X=Ti(s,h,(1<<N)-1)+Zh[R],h+=N}var Q=v[Lr(s,h)&nt],J=Q>>4;Q||fi(3),h+=Q&15;var rt=Xd[J];if(J>3){var N=jh[J];rt+=Lr(s,h)&(1<<N)-1,h+=N}if(h>r){fi(0);break}c&&f(d+131072);var ct=d+X;if(d<rt){var _t=a-rt,wt=Math.min(rt,ct);for(_t+d<0&&fi(3);d<wt;++d)e[d]=i[_t+d]}for(;d<ct;++d)e[d]=e[d-rt]}}t.l=m,t.p=gt,t.b=d,t.f=u,m&&(u=1,t.m=p,t.d=v,t.n=g)}while(!u&&(c||d<e.length));return d!=e.length&&o?kl(e,0,d):e.subarray(0,d)},Jd=new gi(0),Ni=function(s,t){return s[t]|s[t+1]<<8},Si=function(s,t){return(s[t]|s[t+1]<<8|s[t+2]<<16|s[t+3]<<24)>>>0},Js=function(s,t){return Si(s,t)+Si(s,t+4)*4294967296};function tu(s,t){return Qd(s,{i:2},t&&t.out,t&&t.dictionary)}var Ro=typeof TextDecoder<"u"&&new TextDecoder,eu=0;try{Ro.decode(Jd,{stream:!0}),eu=1}catch{}var iu=function(s){for(var t="",e=0;;){var i=s[e++],n=(i>127)+(i>223)+(i>239);if(e+n>s.length)return{s:t,r:kl(s,e-1)};n?n==3?(i=((i&15)<<18|(s[e++]&63)<<12|(s[e++]&63)<<6|s[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):n&1?t+=String.fromCharCode((i&31)<<6|s[e++]&63):t+=String.fromCharCode((i&15)<<12|(s[e++]&63)<<6|s[e++]&63):t+=String.fromCharCode(i)}};function Wl(s,t){if(t){for(var e="",i=0;i<s.length;i+=16384)e+=String.fromCharCode.apply(null,s.subarray(i,i+16384));return e}else{if(Ro)return Ro.decode(s);var n=iu(s),a=n.s,e=n.r;return e.length&&fi(8),a}}var nu=function(s,t){return t+30+Ni(s,t+26)+Ni(s,t+28)},su=function(s,t,e){return t?Wl(s):e?e(s):Wl(s,!0)},au=function(s){return new Date((s>>25)+1980,(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(s&31)<<1)},ru=function(s,t,e){var i=Ni(s,t+28),n=Ni(s,t+30),a=su(s.subarray(t+46,t+46+i),Ni(s,t+8)&2048,e),r=t+46+i,o=ou(s,r,n,Si(s,t+20),Si(s,t+24),Si(s,t+42)),l=o[0],c=o[1],u=o[2];return[Ni(s,t+10),au(Si(s,t+12)),l,c,a,r+n+Ni(s,t+32),Si(s,t+38),u]},ou=function(s,t,e,i,n,a){var r=i==4294967295,o=n==4294967295,l=a==4294967295,c=t+e,u=r+o+l;if(u){for(;t+4<c;t+=4+Ni(s,t+2))if(Ni(s,t)==1)return[r?Js(s,t+4+8*o):i,o?Js(s,t+4):n,l?Js(s,t+4+8*(o+r)):a,1]}return[i,n,a,0]};function lu(s,t){for(var e=Object.create(null),i=s.length,n=i-22;Si(s,n)!=101010256;--n)(n<0||i-n>65558)&&fi(13);var a=Ni(s,n+8),r=Si(s,n+16);if(Si(s,n-20)==117853008){var o=Js(s,n-12);Si(s,o)==101075792&&(a=Si(s,o+32),r=Js(s,o+48))}if(!a)return e;for(var l=t,c=0;c<a;++c){var u=ru(s,r,l),h=u[0];u[1];var d=u[2],m=u[3],v=u[4],p=u[5];u[6];var g=u[7],f=nu(s,g);r=p,(r>i||f+d>i||h==8&&m>d*1032)&&fi(13),h?h==8?e[v]=tu(s.subarray(f,f+d),{out:new gi(m)}):fi(14,"unknown compression type "+h):e[v]=kl(s,f,f+d)}return e}const Yl=[{lo:"mpr-16096.26",hi:"mpr-16097.27",label:"Bank 0 — Stages, Rings & Large Models"},{lo:"mpr-16098.28",hi:"mpr-16099.29",label:"Bank 1 — Fighter Parts & Joint Morphs A"},{lo:"mpr-16100.30",hi:"mpr-16101.31",label:"Bank 2 — Fighter Parts & Joint Morphs B"},{lo:"mpr-16102.32",hi:"mpr-16103.33",label:"Bank 3 — Fighter Parts, Logos & Props"}];function cu(s){const t=s.toLowerCase();return t==="epr-16080.4"||t==="epr-16081.5"?{subsystem:"maincpu",role:"NEC V60 Main CPU Program ROM"}:t==="epr-16082.14"||t==="epr-16083.15"?{subsystem:"romboard",role:"ROM Board Motion / Data Tables"}:/^mpr-160(8[4-9]|9[01])\./.test(t)?{subsystem:"romboard",role:"ROM Board 2D Tiles / Fonts / Data"}:/^mpr-16(09[6-9]|10[0-3])\./.test(t)?{subsystem:"poly",role:"Model 1 3D Polygon Geometry ROM (16-bit half)"}:/^opr1474[2-8]\.bin$/.test(t)?{subsystem:"tgp_lut",role:"Fujitsu MB86233 TGP Math / Trig / Shading LUT"}:t==="epr-16120.7"||t==="epr-16121.8"?{subsystem:"soundcpu",role:"Motorola 68000 Sound CPU Program ROM"}:/^mpr-1612[2-5]\./.test(t)?{subsystem:"multipcm",role:"Sega MultiPCM (YMW-258-F) Audio Samples"}:t==="epr-15112.17"?{subsystem:"comm",role:"Z80 Communication / I/O Board ROM"}:{subsystem:"unknown",role:"Auxiliary ROM Chip"}}function Xl(s,t){const e=Math.min(s.length,t.length)&-2,i=new ArrayBuffer(e*2),n=new Uint8Array(i);let a=0;for(let r=0;r<e;r+=2)n[a]=s[r],n[a+1]=s[r+1],n[a+2]=t[r],n[a+3]=t[r+1],a+=4;return i}function Fs(s,t){const e=Math.min(s.length,t.length),i=new Uint8Array(e*2);let n=0;for(let a=0;a<e;a++)i[n]=s[a],i[n+1]=t[a],n+=2;return i}function hu(s){const t=new TextDecoder("latin1").decode(s);return["AKIRA","PAI","LAU","WOLF","JEFFRY","KAGE","SARAH","JACKY","DURAL"].filter(i=>t.includes(i))}function du(s,t){const e=performance.now(),i=new Uint8Array(s),n=lu(i),a=new Map,r=[];let o=0;const l=Object.keys(n).sort();for(const X of l){const N=n[X];if(!N||N.length===0)continue;const Q=X.split("/").pop()??X,J=Q.toLowerCase();a.set(J,N),o+=N.length;const{subsystem:ct,role:_t}=cu(Q);r.push({name:Q,size:N.length,subsystem:ct,role:_t})}const c=[];for(let X=0;X<Yl.length;X++){const N=Yl[X],Q=a.get(N.lo),J=a.get(N.hi);if(!Q||!J)throw new Error(`Missing polygon ROM pair: ${N.lo} + ${N.hi}`);const ct=Xl(Q,J);c.push({bankIndex:X,label:N.label,loChip:N.lo,hiChip:N.hi,buffer:ct,u32:new Uint32Array(ct),f32:new Float32Array(ct)})}let u=null;const h=a.get("opr14742.bin"),d=a.get("opr14743.bin");h&&d&&(u=new Float32Array(Xl(h,d)));let m=null,v=[];const p=a.get("epr-16080.4"),g=a.get("epr-16081.5");p&&g&&(m=new Uint8Array(p.length+g.length),m.set(p,0),m.set(g,p.length),v=hu(m));let f=null,M=null;const y=a.get("epr-16120.7"),_=a.get("epr-16121.8");if(y&&y.length>=8){const X=y.length+(_?_.length:0),N=new Uint8Array(X),Q=(ct,_t)=>{for(let wt=0;wt+1<ct.length;wt+=2)N[_t+wt]=ct[wt+1],N[_t+wt+1]=ct[wt]};Q(y,0),_&&Q(_,y.length),M=N;const J=new DataView(N.buffer);f={ssp:J.getUint32(0,!1),pc:J.getUint32(4,!1)}}const P=[],A=[{idx:0,r0:"mpr-16122.32",r1:"mpr-16123.33",label:"MultiPCM #1 — SFX / BGM Samples"},{idx:1,r0:"mpr-16124.4",r1:"mpr-16125.5",label:"MultiPCM #2 — Voices / Combat SFX"}];for(const X of A){const N=a.get(X.r0),Q=a.get(X.r1);if(N&&Q){const J=new Uint8Array(N.length+Q.length);J.set(N,0),J.set(Q,N.length),P.push({chipIndex:X.idx,label:X.label,rom0:X.r0,rom1:X.r1,data:J})}}let S=null,T=null;const b=a.get("mpr-16090.12"),x=a.get("mpr-16091.13");if(b&&x){const X=Fs(b,x);T=X,S=new Uint16Array(X.buffer)}let R=null;const D=a.get("mpr-16084.6"),L=a.get("mpr-16085.7");D&&L&&(R=Fs(D,L));let H=null;const W=a.get("mpr-16086.8"),O=a.get("mpr-16087.9");W&&O&&(H=Fs(W,O));let K=null;const V=a.get("mpr-16088.10"),rt=a.get("mpr-16089.11");V&&rt&&(K=Fs(V,rt));let et=null,nt=null;const gt=a.get("epr-16082.14"),Ct=a.get("epr-16083.15");if(gt&&Ct){const X=Fs(gt,Ct);et=X;const N=890428;if(X.byteLength>=N+2048){const Q=new DataView(X.buffer,N,2048);nt=new Uint16Array(1024);for(let J=0;J<1024;J++)nt[J]=Q.getUint16(J*2,!0)}}return{archiveName:t,archiveSize:s.byteLength,totalUncompressedSize:o,chips:r,polyBanks:c,multiPcmBanks:P,polyColorIndices:S,romPaletteRgb555:nt,motionBank1:K,motionBank2:et,stageBgRom:H,uiTilesRom:R,tilemapRom:T,tgpSinLut:u,mainCpuRom:m,detectedRoster:v,soundCpuVectors:f,soundCpuRom:M,parseTimeMs:performance.now()-e}}function On(s,t){if(!s||s.length<16384)return Math.sin(t);const e=Math.floor(t/(Math.PI*2)*65536)&65535,i=e>>14,n=e&16383;return i===0?s[n]:i===1?n===0?1:s[16384-n]:i===2?-s[n]:n===0?-1:-s[16384-n]}function jl(s,t){return On(s,t+Math.PI*.5)}const uu="vf1-model1-rom-cache",pu=1,_n="rom",Sl="active";function El(){return typeof indexedDB>"u"?Promise.resolve(null):new Promise(s=>{try{const t=indexedDB.open(uu,pu);t.onupgradeneeded=()=>{const e=t.result;e.objectStoreNames.contains(_n)||e.createObjectStore(_n)},t.onsuccess=()=>s(t.result),t.onerror=()=>s(null)}catch{s(null)}})}async function fu(){const s=await El();return s?new Promise(t=>{try{const e=s.transaction(_n,"readonly"),i=e.objectStore(_n).get(Sl);i.onsuccess=()=>{const n=i.result;n&&typeof n.name=="string"&&n.buffer instanceof ArrayBuffer&&n.buffer.byteLength>0?t({name:n.name,buffer:n.buffer,savedAt:typeof n.savedAt=="number"?n.savedAt:Date.now()}):t(null)},i.onerror=()=>t(null),e.oncomplete=()=>s.close(),e.onerror=()=>s.close()}catch{s.close(),t(null)}}):null}async function mu(s,t){const e=await El();return e?new Promise(i=>{try{const n=e.transaction(_n,"readwrite"),a={name:s,buffer:t,savedAt:Date.now()};n.objectStore(_n).put(a,Sl),n.oncomplete=()=>{e.close(),i(!0)},n.onerror=()=>{e.close(),i(!1)},n.onabort=()=>{e.close(),i(!1)}}catch{e.close(),i(!1)}}):!1}async function ql(){const s=await El();if(s)return new Promise(t=>{try{const e=s.transaction(_n,"readwrite");e.objectStore(_n).delete(Sl),e.oncomplete=()=>{s.close(),t()},e.onerror=()=>{s.close(),t()}}catch{s.close(),t()}})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tl="172",bs={ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gu=0,$l=1,vu=2,Jh=1,bu=2,Qi=3,Ei=0,qe=1,vi=2,bn=0,xs=1,Zl=2,Ql=3,Jl=4,xu=5,Fn=100,_u=101,yu=102,Mu=103,wu=104,ku=200,Su=201,Eu=202,Tu=203,Co=204,Io=205,Au=206,Pu=207,Ru=208,Cu=209,Iu=210,Lu=211,Du=212,Fu=213,Bu=214,Lo=0,Do=1,Fo=2,Ms=3,Bo=4,Oo=5,Uo=6,No=7,td=0,Ou=1,Uu=2,xn=0,Nu=1,Gu=2,zu=3,Hu=4,Vu=5,Ku=6,Wu=7,ed=300,ws=301,ks=302,Go=303,zo=304,Tr=306,ea=1e3,tn=1001,Ho=1002,ci=1003,Yu=1004,ga=1005,bi=1006,Dr=1007,Un=1008,rn=1009,id=1010,nd=1011,ia=1012,Al=1013,Gn=1014,en=1015,aa=1016,Pl=1017,Rl=1018,Ss=1020,sd=35902,ad=1021,rd=1022,xi=1023,od=1024,ld=1025,_s=1026,Es=1027,cd=1028,Cl=1029,hd=1030,Il=1031,Ll=1033,rr=33776,or=33777,lr=33778,cr=33779,Vo=35840,Ko=35841,Wo=35842,Yo=35843,Xo=36196,jo=37492,qo=37496,$o=37808,Zo=37809,Qo=37810,Jo=37811,tl=37812,el=37813,il=37814,nl=37815,sl=37816,al=37817,rl=37818,ol=37819,ll=37820,cl=37821,hr=36492,hl=36494,dl=36495,dd=36283,ul=36284,pl=36285,fl=36286,Xu=3200,ju=3201,qu=0,$u=1,vn="",mi="srgb",Ts="srgb-linear",mr="linear",ge="srgb",Vn=7680,tc=519,Zu=512,Qu=513,Ju=514,ud=515,tp=516,ep=517,ip=518,np=519,ec=35044,ic="300 es",nn=2e3,gr=2001;class Hn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dr=Math.PI/180,ml=180/Math.PI;function ra(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function sp(s,t){return(s%t+t)%t}function Fr(s,t,e){return(1-e)*s+e*t}function Bs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ri(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ap={DEG2RAD:dr};class Yt{constructor(t=0,e=0){Yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,i,n,a,r,o,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c)}set(t,e,i,n,a,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],m=i[5],v=i[8],p=n[0],g=n[3],f=n[6],M=n[1],y=n[4],_=n[7],P=n[2],A=n[5],S=n[8];return a[0]=r*p+o*M+l*P,a[3]=r*g+o*y+l*A,a[6]=r*f+o*_+l*S,a[1]=c*p+u*M+h*P,a[4]=c*g+u*y+h*A,a[7]=c*f+u*_+h*S,a[2]=d*p+m*M+v*P,a[5]=d*g+m*y+v*A,a[8]=d*f+m*_+v*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-i*a*u+i*o*l+n*a*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,d=o*l-u*a,m=c*a-r*l,v=e*h+i*d+n*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/v;return t[0]=h*p,t[1]=(n*c-u*i)*p,t[2]=(o*i-n*r)*p,t[3]=d*p,t[4]=(u*e-n*l)*p,t[5]=(n*a-o*e)*p,t[6]=m*p,t[7]=(i*l-c*e)*p,t[8]=(r*e-i*a)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-n*c,n*l,-n*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Br.makeScale(t,e)),this}rotate(t){return this.premultiply(Br.makeRotation(-t)),this}translate(t,e){return this.premultiply(Br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Br=new Wt;function pd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rp(){const s=vr("canvas");return s.style.display="block",s}const nc={};function fs(s){s in nc||(nc[s]=!0,console.warn(s))}function op(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function lp(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cp(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const sc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){const s={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ge&&(n.r=an(n.r),n.g=an(n.g),n.b=an(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ge&&(n.r=ys(n.r),n.g=ys(n.g),n.b=ys(n.b))),n},fromWorkingColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},toWorkingColorSpace:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===vn?mr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ts]:{primaries:t,whitePoint:i,transfer:mr,toXYZ:sc,fromXYZ:ac,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:sc,fromXYZ:ac,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),s}const de=hp();function an(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Kn;class dp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Kn===void 0&&(Kn=vr("canvas")),Kn.width=t.width,Kn.height=t.height;const i=Kn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Kn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=an(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(an(e[i]/255)*255):e[i]=an(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let up=0;class fd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ra(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(Or(n[r].image)):a.push(Or(n[r]))}else a=Or(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function Or(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pp=0;class si extends Hn{constructor(t=si.DEFAULT_IMAGE,e=si.DEFAULT_MAPPING,i=tn,n=tn,a=bi,r=Un,o=xi,l=rn,c=si.DEFAULT_ANISOTROPY,u=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ra(),this.name="",this.source=new fd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ea:t.x=t.x-Math.floor(t.x);break;case tn:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ea:t.y=t.y-Math.floor(t.y);break;case tn:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=ed;si.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,n=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],v=l[9],p=l[2],g=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-p)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+p)<.1&&Math.abs(v+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(m+1)/2,P=(f+1)/2,A=(u+d)/4,S=(h+p)/4,T=(v+g)/4;return y>_&&y>P?y<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(y),n=A/i,a=S/i):_>P?_<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(_),i=A/n,a=T/n):P<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(P),i=S/a,n=T/a),this.set(i,n,a,e),this}let M=Math.sqrt((g-v)*(g-v)+(h-p)*(h-p)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(g-v)/M,this.y=(h-p)/M,this.z=(d-u)/M,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fp extends Hn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new si(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new fd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends fp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class md extends si{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ci,this.minFilter=ci,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mp extends si{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ci,this.minFilter=ci,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ce{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let l=i[n+0],c=i[n+1],u=i[n+2],h=i[n+3];const d=a[r+0],m=a[r+1],v=a[r+2],p=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=v,t[e+3]=p;return}if(h!==p||l!==d||c!==m||u!==v){let g=1-o;const f=l*d+c*m+u*v+h*p,M=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const P=Math.sqrt(y),A=Math.atan2(P,f*M);g=Math.sin(g*A)/P,o=Math.sin(o*A)/P}const _=o*M;if(l=l*g+d*_,c=c*g+m*_,u=u*g+v*_,h=h*g+p*_,g===1-o){const P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],h=a[r],d=a[r+1],m=a[r+2],v=a[r+3];return t[e]=o*v+u*h+l*m-c*d,t[e+1]=l*v+u*d+c*h-o*m,t[e+2]=c*v+u*m+o*d-l*h,t[e+3]=u*v-o*h-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),h=o(a/2),d=l(i/2),m=l(n/2),v=l(a/2);switch(r){case"XYZ":this._x=d*u*h+c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h-d*m*v;break;case"YXZ":this._x=d*u*h+c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h+d*m*v;break;case"ZXY":this._x=d*u*h-c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h-d*m*v;break;case"ZYX":this._x=d*u*h-c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h+d*m*v;break;case"YZX":this._x=d*u*h+c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h-d*m*v;break;case"XZY":this._x=d*u*h-c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h+d*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+o+h;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-c)*m,this._z=(r-n)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(n+r)/m,this._z=(a+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(a-c)/m,this._x=(n+r)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(r-n)/m,this._x=(a+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+r*o+n*c-a*l,this._y=n*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-n*o,this._w=r*u-i*o-n*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*i+e*this._x,this._y=m*n+e*this._y,this._z=m*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=r*h+this._w*d,this._x=i*h+this._x*d,this._y=n*h+this._y*d,this._z=a*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*n-o*i),u=2*(o*e-a*n),h=2*(a*i-r*e);return this.x=e+l*c+r*h-o*u,this.y=i+l*u+o*c-a*h,this.z=n+l*h+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ur.copy(this).projectOnVector(t),this.sub(Ur)}reflect(t){return this.sub(Ur.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ur=new F,rc=new Ce;class yn{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ai):Ai.fromBufferAttribute(a,r),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),ba.subVectors(this.max,Os),Wn.subVectors(t.a,Os),Yn.subVectors(t.b,Os),Xn.subVectors(t.c,Os),cn.subVectors(Yn,Wn),hn.subVectors(Xn,Yn),Sn.subVectors(Wn,Xn);let e=[0,-cn.z,cn.y,0,-hn.z,hn.y,0,-Sn.z,Sn.y,cn.z,0,-cn.x,hn.z,0,-hn.x,Sn.z,0,-Sn.x,-cn.y,cn.x,0,-hn.y,hn.x,0,-Sn.y,Sn.x,0];return!Nr(e,Wn,Yn,Xn,ba)||(e=[1,0,0,0,1,0,0,0,1],!Nr(e,Wn,Yn,Xn,ba))?!1:(xa.crossVectors(cn,hn),e=[xa.x,xa.y,xa.z],Nr(e,Wn,Yn,Xn,ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Vi=[new F,new F,new F,new F,new F,new F,new F,new F],Ai=new F,va=new yn,Wn=new F,Yn=new F,Xn=new F,cn=new F,hn=new F,Sn=new F,Os=new F,ba=new F,xa=new F,En=new F;function Nr(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){En.fromArray(s,a);const o=n.x*Math.abs(En.x)+n.y*Math.abs(En.y)+n.z*Math.abs(En.z),l=t.dot(En),c=e.dot(En),u=i.dot(En);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const gp=new yn,Us=new F,Gr=new F;class oa{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):gp.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Us,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Gr)),this.expandByPoint(Us.copy(t.center).sub(Gr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ki=new F,zr=new F,_a=new F,dn=new F,Hr=new F,ya=new F,Vr=new F;class Dl{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){zr.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),dn.copy(this.origin).sub(zr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(_a),o=dn.dot(this.direction),l=-dn.dot(_a),c=dn.lengthSq(),u=Math.abs(1-r*r);let h,d,m,v;if(u>0)if(h=r*l-o,d=r*o-l,v=a*u,h>=0)if(d>=-v)if(d<=v){const p=1/u;h*=p,d*=p,m=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=a,h=Math.max(0,-(r*d+o)),m=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(r*d+o)),m=-h*h+d*(d+2*l)+c;else d<=-v?(h=Math.max(0,-(-r*a+o)),d=h>0?-a:Math.min(Math.max(-a,-l),a),m=-h*h+d*(d+2*l)+c):d<=v?(h=0,d=Math.min(Math.max(-a,-l),a),m=d*(d+2*l)+c):(h=Math.max(0,-(r*a+o)),d=h>0?a:Math.min(Math.max(-a,-l),a),m=-h*h+d*(d+2*l)+c);else d=r>0?-a:a,h=Math.max(0,-(r*d+o)),m=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(zr).addScaledVector(_a,d),m}intersectSphere(t,e){Ki.subVectors(t.center,this.origin);const i=Ki.dot(this.direction),n=Ki.dot(Ki)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),u>=0?(a=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(a=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,n,a){Hr.subVectors(e,t),ya.subVectors(i,t),Vr.crossVectors(Hr,ya);let r=this.direction.dot(Vr),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;dn.subVectors(this.origin,t);const l=o*this.direction.dot(ya.crossVectors(dn,ya));if(l<0)return null;const c=o*this.direction.dot(Hr.cross(dn));if(c<0||l+c>r)return null;const u=-o*dn.dot(Vr);return u<0?null:this.at(u/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,i,n,a,r,o,l,c,u,h,d,m,v,p,g){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c,u,h,d,m,v,p,g)}set(t,e,i,n,a,r,o,l,c,u,h,d,m,v,p,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=v,f[11]=p,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/jn.setFromMatrixColumn(t,0).length(),a=1/jn.setFromMatrixColumn(t,1).length(),r=1/jn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const d=r*u,m=r*h,v=o*u,p=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+v*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=v+m*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*u,m=l*h,v=c*u,p=c*h;e[0]=d+p*o,e[4]=v*o-m,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=m*o-v,e[6]=p+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*u,m=l*h,v=c*u,p=c*h;e[0]=d-p*o,e[4]=-r*h,e[8]=v+m*o,e[1]=m+v*o,e[5]=r*u,e[9]=p-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*u,m=r*h,v=o*u,p=o*h;e[0]=l*u,e[4]=v*c-m,e[8]=d*c+p,e[1]=l*h,e[5]=p*c+d,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,m=r*c,v=o*l,p=o*c;e[0]=l*u,e[4]=p-d*h,e[8]=v*h+m,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*h+v,e[10]=d-p*h}else if(t.order==="XZY"){const d=r*l,m=r*c,v=o*l,p=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+p,e[5]=r*u,e[9]=m*h-v,e[2]=v*h-m,e[6]=o*u,e[10]=p*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vp,t,bp)}lookAt(t,e,i){const n=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),un.crossVectors(i,ui),un.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),un.crossVectors(i,ui)),un.normalize(),Ma.crossVectors(ui,un),n[0]=un.x,n[4]=Ma.x,n[8]=ui.x,n[1]=un.y,n[5]=Ma.y,n[9]=ui.y,n[2]=un.z,n[6]=Ma.z,n[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],m=i[13],v=i[2],p=i[6],g=i[10],f=i[14],M=i[3],y=i[7],_=i[11],P=i[15],A=n[0],S=n[4],T=n[8],b=n[12],x=n[1],R=n[5],D=n[9],L=n[13],H=n[2],W=n[6],O=n[10],K=n[14],V=n[3],rt=n[7],et=n[11],nt=n[15];return a[0]=r*A+o*x+l*H+c*V,a[4]=r*S+o*R+l*W+c*rt,a[8]=r*T+o*D+l*O+c*et,a[12]=r*b+o*L+l*K+c*nt,a[1]=u*A+h*x+d*H+m*V,a[5]=u*S+h*R+d*W+m*rt,a[9]=u*T+h*D+d*O+m*et,a[13]=u*b+h*L+d*K+m*nt,a[2]=v*A+p*x+g*H+f*V,a[6]=v*S+p*R+g*W+f*rt,a[10]=v*T+p*D+g*O+f*et,a[14]=v*b+p*L+g*K+f*nt,a[3]=M*A+y*x+_*H+P*V,a[7]=M*S+y*R+_*W+P*rt,a[11]=M*T+y*D+_*O+P*et,a[15]=M*b+y*L+_*K+P*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],m=t[14],v=t[3],p=t[7],g=t[11],f=t[15];return v*(+a*l*h-n*c*h-a*o*d+i*c*d+n*o*m-i*l*m)+p*(+e*l*m-e*c*d+a*r*d-n*r*m+n*c*u-a*l*u)+g*(+e*c*h-e*o*m-a*r*h+i*r*m+a*o*u-i*c*u)+f*(-n*o*u-e*l*h+e*o*d+n*r*h-i*r*d+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],m=t[11],v=t[12],p=t[13],g=t[14],f=t[15],M=h*g*c-p*d*c+p*l*m-o*g*m-h*l*f+o*d*f,y=v*d*c-u*g*c-v*l*m+r*g*m+u*l*f-r*d*f,_=u*p*c-v*h*c+v*o*m-r*p*m-u*o*f+r*h*f,P=v*h*l-u*p*l-v*o*d+r*p*d+u*o*g-r*h*g,A=e*M+i*y+n*_+a*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/A;return t[0]=M*S,t[1]=(p*d*a-h*g*a-p*n*m+i*g*m+h*n*f-i*d*f)*S,t[2]=(o*g*a-p*l*a+p*n*c-i*g*c-o*n*f+i*l*f)*S,t[3]=(h*l*a-o*d*a-h*n*c+i*d*c+o*n*m-i*l*m)*S,t[4]=y*S,t[5]=(u*g*a-v*d*a+v*n*m-e*g*m-u*n*f+e*d*f)*S,t[6]=(v*l*a-r*g*a-v*n*c+e*g*c+r*n*f-e*l*f)*S,t[7]=(r*d*a-u*l*a+u*n*c-e*d*c-r*n*m+e*l*m)*S,t[8]=_*S,t[9]=(v*h*a-u*p*a-v*i*m+e*p*m+u*i*f-e*h*f)*S,t[10]=(r*p*a-v*o*a+v*i*c-e*p*c-r*i*f+e*o*f)*S,t[11]=(u*o*a-r*h*a-u*i*c+e*h*c+r*i*m-e*o*m)*S,t[12]=P*S,t[13]=(u*p*n-v*h*n+v*i*d-e*p*d-u*i*g+e*h*g)*S,t[14]=(v*o*n-r*p*n-v*i*l+e*p*l+r*i*g-e*o*g)*S,t[15]=(r*h*n-u*o*n+u*i*l-e*h*l-r*i*d+e*o*d)*S,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*r,0,c*l-n*o,u*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,u=r+r,h=o+o,d=a*c,m=a*u,v=a*h,p=r*u,g=r*h,f=o*h,M=l*c,y=l*u,_=l*h,P=i.x,A=i.y,S=i.z;return n[0]=(1-(p+f))*P,n[1]=(m+_)*P,n[2]=(v-y)*P,n[3]=0,n[4]=(m-_)*A,n[5]=(1-(d+f))*A,n[6]=(g+M)*A,n[7]=0,n[8]=(v+y)*S,n[9]=(g-M)*S,n[10]=(1-(d+p))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let a=jn.set(n[0],n[1],n[2]).length();const r=jn.set(n[4],n[5],n[6]).length(),o=jn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],Pi.copy(this);const c=1/a,u=1/r,h=1/o;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=h,Pi.elements[9]*=h,Pi.elements[10]*=h,e.setFromRotationMatrix(Pi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,n,a,r,o=nn){const l=this.elements,c=2*a/(e-t),u=2*a/(i-n),h=(e+t)/(e-t),d=(i+n)/(i-n);let m,v;if(o===nn)m=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===gr)m=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=nn){const l=this.elements,c=1/(e-t),u=1/(i-n),h=1/(r-a),d=(e+t)*c,m=(i+n)*u;let v,p;if(o===nn)v=(r+a)*h,p=-2*h;else if(o===gr)v=a*h,p=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=p,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const jn=new F,Pi=new we,vp=new F(0,0,0),bp=new F(1,1,1),un=new F,Ma=new F,ui=new F,oc=new we,lc=new Ce;class Ve{constructor(t=0,e=0,i=0,n=Ve.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],l=n[1],c=n[5],u=n[9],h=n[2],d=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-te(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lc.setFromEuler(this),this.setFromQuaternion(lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ve.DEFAULT_ORDER="XYZ";class gd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xp=0;const cc=new F,qn=new Ce,Wi=new we,wa=new F,Ns=new F,_p=new F,yp=new Ce,hc=new F(1,0,0),dc=new F(0,1,0),uc=new F(0,0,1),pc={type:"added"},Mp={type:"removed"},$n={type:"childadded",child:null},Kr={type:"childremoved",child:null};class hi extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hi.DEFAULT_UP.clone();const t=new F,e=new Ve,i=new Ce,n=new F(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new we},normalMatrix:{value:new Wt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=hi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qn.setFromAxisAngle(t,e),this.quaternion.multiply(qn),this}rotateOnWorldAxis(t,e){return qn.setFromAxisAngle(t,e),this.quaternion.premultiply(qn),this}rotateX(t){return this.rotateOnAxis(hc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(uc,t)}translateOnAxis(t,e){return cc.copy(t).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wa.copy(t):wa.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Ns,wa,this.up):Wi.lookAt(wa,Ns,this.up),this.quaternion.setFromRotationMatrix(Wi),n&&(Wi.extractRotation(n.matrixWorld),qn.setFromRotationMatrix(Wi),this.quaternion.premultiply(qn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),$n.child=t,this.dispatchEvent($n),$n.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mp),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),$n.child=t,this.dispatchEvent($n),$n.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,_p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),m=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=n,i;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}hi.DEFAULT_UP=new F(0,1,0);hi.DEFAULT_MATRIX_AUTO_UPDATE=!0;hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ri=new F,Yi=new F,Wr=new F,Xi=new F,Zn=new F,Qn=new F,fc=new F,Yr=new F,Xr=new F,jr=new F,qr=new Te,$r=new Te,Zr=new Te;class Ii{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ri.subVectors(t,e),n.cross(Ri);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){Ri.subVectors(n,e),Yi.subVectors(i,e),Wr.subVectors(t,e);const r=Ri.dot(Ri),o=Ri.dot(Yi),l=Ri.dot(Wr),c=Yi.dot(Yi),u=Yi.dot(Wr),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const d=1/h,m=(c*l-o*u)*d,v=(r*u-o*l)*d;return a.set(1-m-v,v,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,i,n,a,r,o,l){return this.getBarycoord(t,e,i,n,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Xi.x),l.addScaledVector(r,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(t,e,i,n,a,r){return qr.setScalar(0),$r.setScalar(0),Zr.setScalar(0),qr.fromBufferAttribute(t,e),$r.fromBufferAttribute(t,i),Zr.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(qr,a.x),r.addScaledVector($r,a.y),r.addScaledVector(Zr,a.z),r}static isFrontFacing(t,e,i,n){return Ri.subVectors(i,e),Yi.subVectors(t,e),Ri.cross(Yi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Ri.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return Ii.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return Ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;Zn.subVectors(n,i),Qn.subVectors(a,i),Yr.subVectors(t,i);const l=Zn.dot(Yr),c=Qn.dot(Yr);if(l<=0&&c<=0)return e.copy(i);Xr.subVectors(t,n);const u=Zn.dot(Xr),h=Qn.dot(Xr);if(u>=0&&h<=u)return e.copy(n);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(i).addScaledVector(Zn,r);jr.subVectors(t,a);const m=Zn.dot(jr),v=Qn.dot(jr);if(v>=0&&m<=v)return e.copy(a);const p=m*c-l*v;if(p<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(Qn,o);const g=u*v-m*h;if(g<=0&&h-u>=0&&m-v>=0)return fc.subVectors(a,n),o=(h-u)/(h-u+(m-v)),e.copy(n).addScaledVector(fc,o);const f=1/(g+p+d);return r=p*f,o=d*f,e.copy(i).addScaledVector(Zn,r).addScaledVector(Qn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Qr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ee{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=de.workingColorSpace){if(t=sp(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=Qr(r,a,t+1/3),this.g=Qr(r,a,t),this.b=Qr(r,a,t-1/3)}return de.toWorkingColorSpace(this,n),this}setStyle(t,e=mi){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mi){const i=vd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mi){return de.fromWorkingColorSpace(We.copy(this),t),Math.round(te(We.r*255,0,255))*65536+Math.round(te(We.g*255,0,255))*256+Math.round(te(We.b*255,0,255))}getHexString(t=mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(We.copy(this),e);const i=We.r,n=We.g,a=We.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case i:l=(n-a)/h+(n<a?6:0);break;case n:l=(a-i)/h+2;break;case a:l=(i-n)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=mi){de.fromWorkingColorSpace(We.copy(this),t);const e=We.r,i=We.g,n=We.b;return t!==mi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(pn),this.setHSL(pn.h+t,pn.s+e,pn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pn),t.getHSL(ka);const i=Fr(pn.h,ka.h,e),n=Fr(pn.s,ka.s,e),a=Fr(pn.l,ka.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new ee;ee.NAMES=vd;let wp=0;class la extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=xs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Io,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vn,this.stencilZFail=Vn,this.stencilZPass=Vn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Co&&(i.blendSrc=this.blendSrc),this.blendDst!==Io&&(i.blendDst=this.blendDst),this.blendEquation!==Fn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ji extends la{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new F,Sa=new Yt;class Re{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ec,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Bs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ri(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),i=ri(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),i=ri(i,this.array),n=ri(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),i=ri(i,this.array),n=ri(n,this.array),a=ri(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}}class bd extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class xd extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ke extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}}let kp=0;const _i=new we,Jr=new hi,Jn=new F,pi=new yn,Gs=new yn,Ue=new F;class ai extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?xd:bd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Wt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,i){return _i.makeTranslation(t,e,i),this.applyMatrix4(_i),this}scale(t,e,i){return _i.makeScale(t,e,i),this.applyMatrix4(_i),this}lookAt(t){return Jr.lookAt(t),Jr.updateMatrix(),this.applyMatrix4(Jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jn).negate(),this.translate(Jn.x,Jn.y,Jn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ke(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];pi.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(pi.min,Gs.min),pi.expandByPoint(Ue),Ue.addVectors(pi.max,Gs.max),pi.expandByPoint(Ue)):(pi.expandByPoint(Gs.min),pi.expandByPoint(Gs.max))}pi.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)Ue.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(Ue));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ue.fromBufferAttribute(o,c),l&&(Jn.fromBufferAttribute(t,c),Ue.add(Jn)),n=Math.max(n,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new F,l[T]=new F;const c=new F,u=new F,h=new F,d=new Yt,m=new Yt,v=new Yt,p=new F,g=new F;function f(T,b,x){c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,x),d.fromBufferAttribute(a,T),m.fromBufferAttribute(a,b),v.fromBufferAttribute(a,x),u.sub(c),h.sub(c),m.sub(d),v.sub(d);const R=1/(m.x*v.y-v.x*m.y);isFinite(R)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(R),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(R),o[T].add(p),o[b].add(p),o[x].add(p),l[T].add(g),l[b].add(g),l[x].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,b=M.length;T<b;++T){const x=M[T],R=x.start,D=x.count;for(let L=R,H=R+D;L<H;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new F,_=new F,P=new F,A=new F;function S(T){P.fromBufferAttribute(n,T),A.copy(P);const b=o[T];y.copy(b),y.sub(P.multiplyScalar(P.dot(b))).normalize(),_.crossVectors(A,b);const R=_.dot(l[T])<0?-1:1;r.setXYZW(T,y.x,y.y,y.z,R)}for(let T=0,b=M.length;T<b;++T){const x=M[T],R=x.start,D=x.count;for(let L=R,H=R+D;L<H;L+=3)S(t.getX(L+0)),S(t.getX(L+1)),S(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const n=new F,a=new F,r=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(t)for(let d=0,m=t.count;d<m;d+=3){const v=t.getX(d+0),p=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),u.subVectors(r,a),h.subVectors(n,a),u.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)n.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,a),h.subVectors(n,a),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let m=0,v=0;for(let p=0,g=l.length;p<g;p++){o.isInterleavedBufferAttribute?m=l[p]*o.data.stride+o.offset:m=l[p]*u;for(let f=0;f<u;f++)d[v++]=c[m++]}return new Re(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ai,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],m=t(d,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(n[l]=u,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const u=n[c];this.setAttribute(c,u.clone(e))}const a=t.morphAttributes;for(const c in a){const u=[],h=a[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mc=new we,Tn=new Dl,Ea=new oa,gc=new F,Ta=new F,Aa=new F,Pa=new F,to=new F,Ra=new F,vc=new F,Ca=new F;class be extends hi{constructor(t=new ai,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){Ra.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(to.fromBufferAttribute(h,t),r?Ra.addScaledVector(to,u):Ra.addScaledVector(to.sub(e),u))}e.add(Ra)}return e}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(a),Tn.copy(t.ray).recast(t.near),!(Ea.containsPoint(Tn.origin)===!1&&(Tn.intersectSphere(Ea,gc)===null||Tn.origin.distanceToSquared(gc)>(t.far-t.near)**2))&&(mc.copy(a).invert(),Tn.copy(t.ray).applyMatrix4(mc),!(i.boundingBox!==null&&Tn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Tn)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,p=d.length;v<p;v++){const g=d[v],f=r[g.materialIndex],M=Math.max(g.start,m.start),y=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let _=M,P=y;_<P;_+=3){const A=o.getX(_),S=o.getX(_+1),T=o.getX(_+2);n=Ia(this,f,t,i,c,u,h,A,S,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const v=Math.max(0,m.start),p=Math.min(o.count,m.start+m.count);for(let g=v,f=p;g<f;g+=3){const M=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);n=Ia(this,r,t,i,c,u,h,M,y,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,p=d.length;v<p;v++){const g=d[v],f=r[g.materialIndex],M=Math.max(g.start,m.start),y=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let _=M,P=y;_<P;_+=3){const A=_,S=_+1,T=_+2;n=Ia(this,f,t,i,c,u,h,A,S,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const v=Math.max(0,m.start),p=Math.min(l.count,m.start+m.count);for(let g=v,f=p;g<f;g+=3){const M=g,y=g+1,_=g+2;n=Ia(this,r,t,i,c,u,h,M,y,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Sp(s,t,e,i,n,a,r,o){let l;if(t.side===qe?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,t.side===Ei,o),l===null)return null;Ca.copy(o),Ca.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:s}}function Ia(s,t,e,i,n,a,r,o,l,c){s.getVertexPosition(o,Ta),s.getVertexPosition(l,Aa),s.getVertexPosition(c,Pa);const u=Sp(s,t,e,i,Ta,Aa,Pa,vc);if(u){const h=new F;Ii.getBarycoord(vc,Ta,Aa,Pa,h),n&&(u.uv=Ii.getInterpolatedAttribute(n,o,l,c,h,new Yt)),a&&(u.uv1=Ii.getInterpolatedAttribute(a,o,l,c,h,new Yt)),r&&(u.normal=Ii.getInterpolatedAttribute(r,o,l,c,h,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};Ii.getNormal(Ta,Aa,Pa,d.normal),u.face=d,u.barycoord=h}return u}class ca extends ai{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,m=0;v("z","y","x",-1,-1,i,e,t,r,a,0),v("z","y","x",1,-1,i,e,-t,r,a,1),v("x","z","y",1,1,t,i,e,n,r,2),v("x","z","y",1,-1,t,i,-e,n,r,3),v("x","y","z",1,-1,t,e,i,n,a,4),v("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(h,2));function v(p,g,f,M,y,_,P,A,S,T,b){const x=_/S,R=P/T,D=_/2,L=P/2,H=A/2,W=S+1,O=T+1;let K=0,V=0;const rt=new F;for(let et=0;et<O;et++){const nt=et*R-L;for(let gt=0;gt<W;gt++){const Ct=gt*x-D;rt[p]=Ct*M,rt[g]=nt*y,rt[f]=H,c.push(rt.x,rt.y,rt.z),rt[p]=0,rt[g]=0,rt[f]=A>0?1:-1,u.push(rt.x,rt.y,rt.z),h.push(gt/S),h.push(1-et/T),K+=1}}for(let et=0;et<T;et++)for(let nt=0;nt<S;nt++){const gt=d+nt+W*et,Ct=d+nt+W*(et+1),X=d+(nt+1)+W*(et+1),N=d+(nt+1)+W*et;l.push(gt,Ct,N),l.push(Ct,X,N),V+=6}o.addGroup(m,V,b),m+=V,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ca(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function As(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ei(s){const t={};for(let e=0;e<s.length;e++){const i=As(s[e]);for(const n in i)t[n]=i[n]}return t}function Ep(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function _d(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Tp={clone:As,merge:ei};var Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends la{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class yd extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fn=new F,bc=new Yt,xc=new Yt;class ki extends yd{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fn.x,fn.y).multiplyScalar(-t/fn.z),fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fn.x,fn.y).multiplyScalar(-t/fn.z)}getViewSize(t,e){return this.getViewBounds(t,bc,xc),e.subVectors(xc,bc)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(dr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ts=-90,es=1;class Rp extends hi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ki(ts,es,t,e);n.layers=this.layers,this.add(n);const a=new ki(ts,es,t,e);a.layers=this.layers,this.add(a);const r=new ki(ts,es,t,e);r.layers=this.layers,this.add(r);const o=new ki(ts,es,t,e);o.layers=this.layers,this.add(o);const l=new ki(ts,es,t,e);l.layers=this.layers,this.add(l);const c=new ki(ts,es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===nn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const p=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,a),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=p,t.setRenderTarget(i,5,n),t.render(e,u),t.setRenderTarget(h,d,m),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Md extends si{constructor(t,e,i,n,a,r,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ws,super(t,e,i,n,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cp extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Md(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ca(5,5,5),a=new Gi({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:bn});a.uniforms.tEquirect.value=e;const r=new be(n,a),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=bi),new Rp(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}class Ip extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wd extends si{constructor(t=null,e=1,i=1,n,a,r,o,l,c=ci,u=ci,h,d){super(null,r,o,l,c,u,n,a,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const eo=new F,Lp=new F,Dp=new Wt;class gn{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=eo.subVectors(i,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(eo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Dp.getNormalMatrix(t),n=this.coplanarPoint(eo).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const An=new oa,La=new F;class kd{constructor(t=new gn,e=new gn,i=new gn,n=new gn,a=new gn,r=new gn){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=nn){const i=this.planes,n=t.elements,a=n[0],r=n[1],o=n[2],l=n[3],c=n[4],u=n[5],h=n[6],d=n[7],m=n[8],v=n[9],p=n[10],g=n[11],f=n[12],M=n[13],y=n[14],_=n[15];if(i[0].setComponents(l-a,d-c,g-m,_-f).normalize(),i[1].setComponents(l+a,d+c,g+m,_+f).normalize(),i[2].setComponents(l+r,d+u,g+v,_+M).normalize(),i[3].setComponents(l-r,d-u,g-v,_-M).normalize(),i[4].setComponents(l-o,d-h,g-p,_-y).normalize(),e===nn)i[5].setComponents(l+o,d+h,g+p,_+y).normalize();else if(e===gr)i[5].setComponents(o,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),An.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),An.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(An)}intersectsSprite(t){return An.center.set(0,0,0),An.radius=.7071067811865476,An.applyMatrix4(t.matrixWorld),this.intersectsSphere(An)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(La.x=n.normal.x>0?t.max.x:t.min.x,La.y=n.normal.y>0?t.max.y:t.min.y,La.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fl extends la{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const br=new F,xr=new F,_c=new we,zs=new Dl,Da=new oa,io=new F,yc=new F;class Fp extends hi{constructor(t=new ai,e=new Fl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)br.fromBufferAttribute(e,n-1),xr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=br.distanceTo(xr);t.setAttribute("lineDistance",new ke(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(n),Da.radius+=a,t.ray.intersectsSphere(Da)===!1)return;_c.copy(n).invert(),zs.copy(t.ray).applyMatrix4(_c);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const m=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let p=m,g=v-1;p<g;p+=c){const f=u.getX(p),M=u.getX(p+1),y=Fa(this,t,zs,l,f,M);y&&e.push(y)}if(this.isLineLoop){const p=u.getX(v-1),g=u.getX(m),f=Fa(this,t,zs,l,p,g);f&&e.push(f)}}else{const m=Math.max(0,r.start),v=Math.min(d.count,r.start+r.count);for(let p=m,g=v-1;p<g;p+=c){const f=Fa(this,t,zs,l,p,p+1);f&&e.push(f)}if(this.isLineLoop){const p=Fa(this,t,zs,l,v-1,m);p&&e.push(p)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Fa(s,t,e,i,n,a){const r=s.geometry.attributes.position;if(br.fromBufferAttribute(r,n),xr.fromBufferAttribute(r,a),e.distanceSqToSegment(br,xr,io,yc)>i)return;io.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(io);if(!(l<t.near||l>t.far))return{distance:l,point:yc.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const Mc=new F,wc=new F;class _r extends Fp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)Mc.fromBufferAttribute(e,n),wc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Mc.distanceTo(wc);t.setAttribute("lineDistance",new ke(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class he extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Sd extends si{constructor(t,e,i,n,a,r,o,l,c,u=_s){if(u!==_s&&u!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===_s&&(i=Gn),i===void 0&&u===Es&&(i=Ss),super(null,n,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ci,this.minFilter=l!==void 0?l:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ar extends ai{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new F,u=new Yt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const m=i+h/e*n;c.x=t*Math.cos(m),c.y=t*Math.sin(m),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[d]/t+1)/2,u.y=(r[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Bl extends ai{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),a=Math.floor(a);const u=[],h=[],d=[],m=[];let v=0;const p=[],g=i/2;let f=0;M(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(m,2));function M(){const _=new F,P=new F;let A=0;const S=(e-t)/i;for(let T=0;T<=a;T++){const b=[],x=T/a,R=x*(e-t)+t;for(let D=0;D<=n;D++){const L=D/n,H=L*l+o,W=Math.sin(H),O=Math.cos(H);P.x=R*W,P.y=-x*i+g,P.z=R*O,h.push(P.x,P.y,P.z),_.set(W,S,O).normalize(),d.push(_.x,_.y,_.z),m.push(L,1-x),b.push(v++)}p.push(b)}for(let T=0;T<n;T++)for(let b=0;b<a;b++){const x=p[b][T],R=p[b+1][T],D=p[b+1][T+1],L=p[b][T+1];(t>0||b!==0)&&(u.push(x,R,L),A+=3),(e>0||b!==a-1)&&(u.push(R,D,L),A+=3)}c.addGroup(f,A,0),f+=A}function y(_){const P=v,A=new Yt,S=new F;let T=0;const b=_===!0?t:e,x=_===!0?1:-1;for(let D=1;D<=n;D++)h.push(0,g*x,0),d.push(0,x,0),m.push(.5,.5),v++;const R=v;for(let D=0;D<=n;D++){const H=D/n*l+o,W=Math.cos(H),O=Math.sin(H);S.x=b*O,S.y=g*x,S.z=b*W,h.push(S.x,S.y,S.z),d.push(0,x,0),A.x=W*.5+.5,A.y=O*.5*x+.5,m.push(A.x,A.y),v++}for(let D=0;D<n;D++){const L=P+D,H=R+D;_===!0?u.push(H,H+1,L):u.push(H+1,H,L),T+=3}c.addGroup(f,T,_===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pr extends ai{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,h=t/o,d=e/l,m=[],v=[],p=[],g=[];for(let f=0;f<u;f++){const M=f*d-r;for(let y=0;y<c;y++){const _=y*h-a;v.push(_,-M,0),p.push(0,0,1),g.push(y/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const y=M+c*f,_=M+c*(f+1),P=M+1+c*(f+1),A=M+1+c*f;m.push(y,_,A),m.push(_,P,A)}this.setIndex(m),this.setAttribute("position",new ke(v,3)),this.setAttribute("normal",new ke(p,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.width,t.height,t.widthSegments,t.heightSegments)}}class yr extends ai{constructor(t=.5,e=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],u=[];let h=t;const d=(e-t)/n,m=new F,v=new Yt;for(let p=0;p<=n;p++){for(let g=0;g<=i;g++){const f=a+g/i*r;m.x=h*Math.cos(f),m.y=h*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/e+1)/2,v.y=(m.y/e+1)/2,u.push(v.x,v.y)}h+=d}for(let p=0;p<n;p++){const g=p*(i+1);for(let f=0;f<i;f++){const M=f+g,y=M,_=M+i+1,P=M+i+2,A=M+1;o.push(y,_,A),o.push(_,P,A)}}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ol extends ai{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new F,d=new F,m=[],v=[],p=[],g=[];for(let f=0;f<=i;f++){const M=[],y=f/i;let _=0;f===0&&r===0?_=.5/e:f===i&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const A=P/e;h.x=-t*Math.cos(n+A*a)*Math.sin(r+y*o),h.y=t*Math.cos(r+y*o),h.z=t*Math.sin(n+A*a)*Math.sin(r+y*o),v.push(h.x,h.y,h.z),d.copy(h).normalize(),p.push(d.x,d.y,d.z),g.push(A+_,1-y),M.push(c++)}u.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){const y=u[f][M+1],_=u[f][M],P=u[f+1][M],A=u[f+1][M+1];(f!==0||r>0)&&m.push(y,_,A),(f!==i-1||l<Math.PI)&&m.push(_,P,A)}this.setIndex(m),this.setAttribute("position",new ke(v,3)),this.setAttribute("normal",new ke(p,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Bp extends la{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Op extends la{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Up extends yd{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Np extends ki{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class kc{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Gp extends _r{constructor(t=10,e=10,i=4473924,n=8947848){i=new ee(i),n=new ee(n);const a=e/2,r=t/e,o=t/2,l=[],c=[];for(let d=0,m=0,v=-o;d<=e;d++,v+=r){l.push(-o,0,v,o,0,v),l.push(v,0,-o,v,0,o);const p=d===a?i:n;p.toArray(c,m),m+=3,p.toArray(c,m),m+=3,p.toArray(c,m),m+=3,p.toArray(c,m),m+=3}const u=new ai;u.setAttribute("position",new ke(l,3)),u.setAttribute("color",new ke(c,3));const h=new Fl({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class zp extends Hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Sc(s,t,e,i){const n=Hp(i);switch(e){case ad:return s*t;case od:return s*t;case ld:return s*t*2;case cd:return s*t/n.components*n.byteLength;case Cl:return s*t/n.components*n.byteLength;case hd:return s*t*2/n.components*n.byteLength;case Il:return s*t*2/n.components*n.byteLength;case rd:return s*t*3/n.components*n.byteLength;case xi:return s*t*4/n.components*n.byteLength;case Ll:return s*t*4/n.components*n.byteLength;case rr:case or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case lr:case cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ko:case Yo:return Math.max(s,16)*Math.max(t,8)/4;case Vo:case Wo:return Math.max(s,8)*Math.max(t,8)/2;case Xo:case jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case hr:case hl:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case dd:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case pl:case fl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hp(s){switch(s){case rn:case id:return{byteLength:1,components:1};case ia:case nd:case aa:return{byteLength:2,components:1};case Pl:case Rl:return{byteLength:2,components:4};case Gn:case Al:case en:return{byteLength:4,components:1};case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ed(){let s=null,t=!1,e=null,i=null;function n(a,r){e(a,r),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Vp(s){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,u);else{h.sort((m,v)=>m.start-v.start);let d=0;for(let m=1;m<h.length;m++){const v=h[d],p=h[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,h[d]=p)}h.length=d+1;for(let m=0,v=h.length;m<v;m++){const p=h[m];s.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:r}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sf=`#ifdef USE_IRIDESCENCE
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
#endif`,af=`#ifdef USE_BUMPMAP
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ff=`#define PI 3.141592653589793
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
} // validated`,mf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gf=`vec3 transformedNormal = objectNormal;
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
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,If=`#ifdef USE_GRADIENTMAP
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
}`,Lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bf=`uniform bool receiveShadow;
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
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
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
#endif`,Vf=`struct PhysicalMaterial {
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
}`,Kf=`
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pm=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,Qm=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,a0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,d0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,p0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,v0=`#define TOON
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
}`,b0=`uniform float size;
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Kp,alphahash_pars_fragment:Wp,alphamap_fragment:Yp,alphamap_pars_fragment:Xp,alphatest_fragment:jp,alphatest_pars_fragment:qp,aomap_fragment:$p,aomap_pars_fragment:Zp,batching_pars_vertex:Qp,batching_vertex:Jp,begin_vertex:tf,beginnormal_vertex:ef,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:af,clipping_planes_fragment:rf,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:lf,clipping_planes_vertex:cf,color_fragment:hf,color_pars_fragment:df,color_pars_vertex:uf,color_vertex:pf,common:ff,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:vf,displacementmap_vertex:bf,emissivemap_fragment:xf,emissivemap_pars_fragment:_f,colorspace_fragment:yf,colorspace_pars_fragment:Mf,envmap_fragment:wf,envmap_common_pars_fragment:kf,envmap_pars_fragment:Sf,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Of,envmap_vertex:Tf,fog_vertex:Af,fog_pars_vertex:Pf,fog_fragment:Rf,fog_pars_fragment:Cf,gradientmap_pars_fragment:If,lightmap_pars_fragment:Lf,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Ff,lights_pars_begin:Bf,lights_toon_fragment:Uf,lights_toon_pars_fragment:Nf,lights_phong_fragment:Gf,lights_phong_pars_fragment:zf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Kf,lights_fragment_maps:Wf,lights_fragment_end:Yf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:$f,map_fragment:Zf,map_pars_fragment:Qf,map_particle_fragment:Jf,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:im,morphinstance_vertex:nm,morphcolor_vertex:sm,morphnormal_vertex:am,morphtarget_pars_vertex:rm,morphtarget_vertex:om,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:hm,normal_pars_vertex:dm,normal_vertex:um,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:vm,opaque_fragment:bm,packing:xm,premultiplied_alpha_fragment:_m,project_vertex:ym,dithering_fragment:Mm,dithering_pars_fragment:wm,roughnessmap_fragment:km,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Tm,shadowmap_vertex:Am,shadowmask_pars_fragment:Pm,skinbase_vertex:Rm,skinning_pars_vertex:Cm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Fm,tonemapping_fragment:Bm,tonemapping_pars_fragment:Om,transmission_fragment:Um,transmission_pars_fragment:Nm,uv_pars_fragment:Gm,uv_pars_vertex:zm,uv_vertex:Hm,worldpos_vertex:Vm,background_vert:Km,background_frag:Wm,backgroundCube_vert:Ym,backgroundCube_frag:Xm,cube_vert:jm,cube_frag:qm,depth_vert:$m,depth_frag:Zm,distanceRGBA_vert:Qm,distanceRGBA_frag:Jm,equirect_vert:t0,equirect_frag:e0,linedashed_vert:i0,linedashed_frag:n0,meshbasic_vert:s0,meshbasic_frag:a0,meshlambert_vert:r0,meshlambert_frag:o0,meshmatcap_vert:l0,meshmatcap_frag:c0,meshnormal_vert:h0,meshnormal_frag:d0,meshphong_vert:u0,meshphong_frag:p0,meshphysical_vert:f0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:v0,points_vert:b0,points_frag:x0,shadow_vert:_0,shadow_frag:y0,sprite_vert:M0,sprite_frag:w0},Pt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ui={basic:{uniforms:ei([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ei([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ei([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ei([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ei([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ei([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ei([Pt.points,Pt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ei([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ei([Pt.common,Pt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ei([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ei([Pt.sprite,Pt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:ei([Pt.common,Pt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:ei([Pt.lights,Pt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ui.physical={uniforms:ei([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Ba={r:0,b:0,g:0},Pn=new Ve,k0=new we;function S0(s,t,e,i,n,a,r){const o=new ee(0);let l=a===!0?0:1,c,u,h=null,d=0,m=null;function v(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function p(y){let _=!1;const P=v(y);P===null?f(o,l):P&&P.isColor&&(f(P,1),_=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,_){const P=v(_);P&&(P.isCubeTexture||P.mapping===Tr)?(u===void 0&&(u=new be(new ca(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:As(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Pn.copy(_.backgroundRotation),Pn.x*=-1,Pn.y*=-1,Pn.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Pn.y*=-1,Pn.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(Pn)),u.material.toneMapped=de.getTransfer(P.colorSpace)!==ge,(h!==P||d!==P.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,h=P,d=P.version,m=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new be(new Pr(2,2),new Gi({name:"BackgroundMaterial",uniforms:As(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=de.getTransfer(P.colorSpace)!==ge,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||d!==P.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,h=P,d=P.version,m=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,_){y.getRGB(Ba,_d(s)),i.buffers.color.setClear(Ba.r,Ba.g,Ba.b,_,r)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:p,addToRenderList:g,dispose:M}}function E0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let a=n,r=!1;function o(x,R,D,L,H){let W=!1;const O=h(L,D,R);a!==O&&(a=O,c(a.object)),W=m(x,L,D,H),W&&v(x,L,D,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,_(x,R,D,L),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function u(x){return s.deleteVertexArray(x)}function h(x,R,D){const L=D.wireframe===!0;let H=i[x.id];H===void 0&&(H={},i[x.id]=H);let W=H[R.id];W===void 0&&(W={},H[R.id]=W);let O=W[L];return O===void 0&&(O=d(l()),W[L]=O),O}function d(x){const R=[],D=[],L=[];for(let H=0;H<e;H++)R[H]=0,D[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:L,object:x,attributes:{},index:null}}function m(x,R,D,L){const H=a.attributes,W=R.attributes;let O=0;const K=D.getAttributes();for(const V in K)if(K[V].location>=0){const et=H[V];let nt=W[V];if(nt===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor)),et===void 0||et.attribute!==nt||nt&&et.data!==nt.data)return!0;O++}return a.attributesNum!==O||a.index!==L}function v(x,R,D,L){const H={},W=R.attributes;let O=0;const K=D.getAttributes();for(const V in K)if(K[V].location>=0){let et=W[V];et===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(et=x.instanceColor));const nt={};nt.attribute=et,et&&et.data&&(nt.data=et.data),H[V]=nt,O++}a.attributes=H,a.attributesNum=O,a.index=L}function p(){const x=a.newAttributes;for(let R=0,D=x.length;R<D;R++)x[R]=0}function g(x){f(x,0)}function f(x,R){const D=a.newAttributes,L=a.enabledAttributes,H=a.attributeDivisors;D[x]=1,L[x]===0&&(s.enableVertexAttribArray(x),L[x]=1),H[x]!==R&&(s.vertexAttribDivisor(x,R),H[x]=R)}function M(){const x=a.newAttributes,R=a.enabledAttributes;for(let D=0,L=R.length;D<L;D++)R[D]!==x[D]&&(s.disableVertexAttribArray(D),R[D]=0)}function y(x,R,D,L,H,W,O){O===!0?s.vertexAttribIPointer(x,R,D,H,W):s.vertexAttribPointer(x,R,D,L,H,W)}function _(x,R,D,L){p();const H=L.attributes,W=D.getAttributes(),O=R.defaultAttributeValues;for(const K in W){const V=W[K];if(V.location>=0){let rt=H[K];if(rt===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),rt!==void 0){const et=rt.normalized,nt=rt.itemSize,gt=t.get(rt);if(gt===void 0)continue;const Ct=gt.buffer,X=gt.type,N=gt.bytesPerElement,Q=X===s.INT||X===s.UNSIGNED_INT||rt.gpuType===Al;if(rt.isInterleavedBufferAttribute){const J=rt.data,ct=J.stride,_t=rt.offset;if(J.isInstancedInterleavedBuffer){for(let wt=0;wt<V.locationSize;wt++)f(V.location+wt,J.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let wt=0;wt<V.locationSize;wt++)g(V.location+wt);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let wt=0;wt<V.locationSize;wt++)y(V.location+wt,nt/V.locationSize,X,et,ct*N,(_t+nt/V.locationSize*wt)*N,Q)}else{if(rt.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)f(V.location+J,rt.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let J=0;J<V.locationSize;J++)g(V.location+J);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let J=0;J<V.locationSize;J++)y(V.location+J,nt/V.locationSize,X,et,nt*N,nt/V.locationSize*J*N,Q)}}else if(O!==void 0){const et=O[K];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(V.location,et);break;case 3:s.vertexAttrib3fv(V.location,et);break;case 4:s.vertexAttrib4fv(V.location,et);break;default:s.vertexAttrib1fv(V.location,et)}}}}M()}function P(){T();for(const x in i){const R=i[x];for(const D in R){const L=R[D];for(const H in L)u(L[H].object),delete L[H];delete R[D]}delete i[x]}}function A(x){if(i[x.id]===void 0)return;const R=i[x.id];for(const D in R){const L=R[D];for(const H in L)u(L[H].object),delete L[H];delete R[D]}delete i[x.id]}function S(x){for(const R in i){const D=i[R];if(D[x.id]===void 0)continue;const L=D[x.id];for(const H in L)u(L[H].object),delete L[H];delete D[x.id]}}function T(){b(),r=!0,a!==n&&(a=n,c(a.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:T,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:p,enableAttribute:g,disableUnusedAttributes:M}}function T0(s,t,e){let i;function n(c){i=c}function a(c,u){s.drawArrays(i,c,u),e.update(u,i,1)}function r(c,u,h){h!==0&&(s.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v];e.update(m,i,1)}function l(c,u,h,d){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)r(c[v],u[v],d[v]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let v=0;for(let p=0;p<h;p++)v+=u[p]*d[p];e.update(v,i,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function A0(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){return!(S!==xi&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const T=S===aa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==rn&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==en&&!T)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:p,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:P,maxSamples:A}}function P0(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new gn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const m=h.length!==0||d||i!==0||n;return n=d,i=h.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,m){const v=h.clippingPlanes,p=h.clipIntersection,g=h.clipShadows,f=s.get(h);if(!n||v===null||v.length===0||a&&!g)a?u(null):c();else{const M=a?0:i,y=M*4;let _=f.clippingState||null;l.value=_,_=u(v,d,y,m);for(let P=0;P!==y;++P)_[P]=e[P];f.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,m,v){const p=h!==null?h.length:0;let g=null;if(p!==0){if(g=l.value,v!==!0||g===null){const f=m+p*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,_=m;y!==p;++y,_+=4)r.copy(h[y]).applyMatrix4(M,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}function R0(s){let t=new WeakMap;function e(r,o){return o===Go?r.mapping=ws:o===zo&&(r.mapping=ks),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Go||o===zo)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Cp(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",n),e(c.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const vs=4,Ec=[.125,.215,.35,.446,.526,.582],Bn=20,no=new Up,Tc=new ee;let so=null,ao=0,ro=0,oo=!1;const In=(1+Math.sqrt(5))/2,is=1/In,Ac=[new F(-In,is,0),new F(In,is,0),new F(-is,0,In),new F(is,0,In),new F(0,In,-is),new F(0,In,is),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Pc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){so=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(so,ao,ro),this._renderer.xr.enabled=oo,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),so=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:aa,format:xi,colorSpace:Ts,depthBuffer:!1},n=Rc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C0(a)),this._blurMaterial=I0(a,t,e)}return n}_compileMaterial(t){const e=new be(this._lodPlanes[0],t);this._renderer.compile(e,no)}_sceneToCubeUV(t,e,i,n){const o=new ki(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Tc),u.toneMapping=xn,u.autoClear=!1;const m=new Ji({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),v=new be(new ca,m);let p=!1;const g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,p=!0):(m.color.copy(Tc),p=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const y=this._cubeSize;Oa(n,M*y,f>2?y:0,y,y),u.setRenderTarget(n),p&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===ws||t.mapping===ks;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());const a=n?this._cubemapMaterial:this._equirectMaterial,r=new be(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Oa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,no)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let a=1;a<n;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Ac[(n-a-1)%Ac.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,n,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",a),this._halfBlur(r,t,i,i,n,"longitudinal",a)}_halfBlur(t,e,i,n,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new be(this._lodPlanes[n],c),d=c.uniforms,m=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Bn-1),p=a/v,g=isFinite(a)?1+Math.floor(u*p):Bn;g>Bn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bn}`);const f=[];let M=0;for(let S=0;S<Bn;++S){const T=S/p,b=Math.exp(-T*T/2);f.push(b),S===0?M+=b:S<g&&(M+=2*b)}for(let S=0;S<f.length;S++)f[S]=f[S]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=v,d.mipInt.value=y-i;const _=this._sizeLods[n],P=3*_*(n>y-vs?n-y+vs:0),A=4*(this._cubeSize-_);Oa(e,P,A,3*_,2*_),l.setRenderTarget(e),l.render(h,no)}}function C0(s){const t=[],e=[],i=[];let n=s;const a=s-vs+1+Ec.length;for(let r=0;r<a;r++){const o=Math.pow(2,n);e.push(o);let l=1/o;r>s-vs?l=Ec[r-s+vs-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,v=6,p=3,g=2,f=1,M=new Float32Array(p*v*m),y=new Float32Array(g*v*m),_=new Float32Array(f*v*m);for(let A=0;A<m;A++){const S=A%3*2/3-1,T=A>2?0:-1,b=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];M.set(b,p*v*A),y.set(d,g*v*A);const x=[A,A,A,A,A,A];_.set(x,f*v*A)}const P=new ai;P.setAttribute("position",new Re(M,p)),P.setAttribute("uv",new Re(y,g)),P.setAttribute("faceIndex",new Re(_,f)),t.push(P),n>vs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Rc(s,t,e){const i=new zn(s,t,e);return i.texture.mapping=Tr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oa(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function I0(s,t,e){const i=new Float32Array(Bn),n=new F(0,1,0);return new Gi({name:"SphericalGaussianBlur",defines:{n:Bn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Cc(){return new Gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Ic(){return new Gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}function L0(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Go||l===zo,u=l===ws||l===ks;if(c||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Pc(s)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&n(m)?(e===null&&(e=new Pc(s)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function n(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function D0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&fs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function F0(s,t,e,i){const n={},a=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",r),delete n[d.id];const m=a.get(d);m&&(t.remove(m),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return n[d.id]===!0||(d.addEventListener("dispose",r),n[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const m in d)t.update(d[m],s.ARRAY_BUFFER)}function c(h){const d=[],m=h.index,v=h.attributes.position;let p=0;if(m!==null){const M=m.array;p=m.version;for(let y=0,_=M.length;y<_;y+=3){const P=M[y+0],A=M[y+1],S=M[y+2];d.push(P,A,A,S,S,P)}}else if(v!==void 0){const M=v.array;p=v.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const P=y+0,A=y+1,S=y+2;d.push(P,A,A,S,S,P)}}else return;const g=new(pd(d)?xd:bd)(d,1);g.version=p;const f=a.get(h);f&&t.remove(f),a.set(h,g)}function u(h){const d=a.get(h);if(d){const m=h.index;m!==null&&d.version<m.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function B0(s,t,e){let i;function n(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,m){s.drawElements(i,m,a,d*r),e.update(m,i,1)}function c(d,m,v){v!==0&&(s.drawElementsInstanced(i,m,a,d*r,v),e.update(m,i,v))}function u(d,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,d,0,v);let g=0;for(let f=0;f<v;f++)g+=m[f];e.update(g,i,1)}function h(d,m,v,p){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/r,m[f],p[f]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,a,d,0,p,0,v);let f=0;for(let M=0;M<v;M++)f+=m[M]*p[M];e.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function O0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function U0(s,t,e){const i=new WeakMap,n=new Te;function a(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let x=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var m=x;d!==void 0&&d.texture.dispose();const v=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;v===!0&&(_=1),p===!0&&(_=2),g===!0&&(_=3);let P=o.attributes.position.count*_,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const S=new Float32Array(P*A*4*h),T=new md(S,P,A,h);T.type=en,T.needsUpdate=!0;const b=_*4;for(let R=0;R<h;R++){const D=f[R],L=M[R],H=y[R],W=P*A*4*R;for(let O=0;O<D.count;O++){const K=O*b;v===!0&&(n.fromBufferAttribute(D,O),S[W+K+0]=n.x,S[W+K+1]=n.y,S[W+K+2]=n.z,S[W+K+3]=0),p===!0&&(n.fromBufferAttribute(L,O),S[W+K+4]=n.x,S[W+K+5]=n.y,S[W+K+6]=n.z,S[W+K+7]=0),g===!0&&(n.fromBufferAttribute(H,O),S[W+K+8]=n.x,S[W+K+9]=n.y,S[W+K+10]=n.z,S[W+K+11]=H.itemSize===4?n.w:1)}}d={count:h,texture:T,size:new Yt(P,A)},i.set(o,d),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const p=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function N0(s,t,e,i){let n=new WeakMap;function a(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(n.get(h)!==c&&(t.update(h),n.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return h}function r(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}const Td=new si,Lc=new Sd(1,1),Ad=new md,Pd=new mp,Rd=new Md,Dc=[],Fc=[],Bc=new Float32Array(16),Oc=new Float32Array(9),Uc=new Float32Array(4);function Ps(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=Dc[n];if(a===void 0&&(a=new Float32Array(n),Dc[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Rr(s,t){let e=Fc[t];e===void 0&&(e=new Int32Array(t),Fc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function G0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function H0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function V0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function K0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(De(e,i))return;Uc.set(i),s.uniformMatrix2fv(this.addr,!1,Uc),Fe(e,i)}}function W0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(De(e,i))return;Oc.set(i),s.uniformMatrix3fv(this.addr,!1,Oc),Fe(e,i)}}function Y0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(De(e,i))return;Bc.set(i),s.uniformMatrix4fv(this.addr,!1,Bc),Fe(e,i)}}function X0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function j0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function $0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function Z0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function J0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function tg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function eg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?(Lc.compareFunction=ud,a=Lc):a=Td,e.setTexture2D(t||a,n)}function ig(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Pd,n)}function ng(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Rd,n)}function sg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ad,n)}function ag(s){switch(s){case 5126:return G0;case 35664:return z0;case 35665:return H0;case 35666:return V0;case 35674:return K0;case 35675:return W0;case 35676:return Y0;case 5124:case 35670:return X0;case 35667:case 35671:return j0;case 35668:case 35672:return q0;case 35669:case 35673:return $0;case 5125:return Z0;case 36294:return Q0;case 36295:return J0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return sg}}function rg(s,t){s.uniform1fv(this.addr,t)}function og(s,t){const e=Ps(t,this.size,2);s.uniform2fv(this.addr,e)}function lg(s,t){const e=Ps(t,this.size,3);s.uniform3fv(this.addr,e)}function cg(s,t){const e=Ps(t,this.size,4);s.uniform4fv(this.addr,e)}function hg(s,t){const e=Ps(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function dg(s,t){const e=Ps(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ug(s,t){const e=Ps(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function pg(s,t){s.uniform1iv(this.addr,t)}function fg(s,t){s.uniform2iv(this.addr,t)}function mg(s,t){s.uniform3iv(this.addr,t)}function gg(s,t){s.uniform4iv(this.addr,t)}function vg(s,t){s.uniform1uiv(this.addr,t)}function bg(s,t){s.uniform2uiv(this.addr,t)}function xg(s,t){s.uniform3uiv(this.addr,t)}function _g(s,t){s.uniform4uiv(this.addr,t)}function yg(s,t,e){const i=this.cache,n=t.length,a=Rr(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Fe(i,a));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||Td,a[r])}function Mg(s,t,e){const i=this.cache,n=t.length,a=Rr(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Fe(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Pd,a[r])}function wg(s,t,e){const i=this.cache,n=t.length,a=Rr(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Fe(i,a));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||Rd,a[r])}function kg(s,t,e){const i=this.cache,n=t.length,a=Rr(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Fe(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Ad,a[r])}function Sg(s){switch(s){case 5126:return rg;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return dg;case 35676:return ug;case 5124:case 35670:return pg;case 35667:case 35671:return fg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return bg;case 36295:return xg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return kg}}class Eg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}}class Tg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}}class Ag{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function Nc(s,t){s.seq.push(t),s.map[t.id]=t}function Pg(s,t,e){const i=s.name,n=i.length;for(lo.lastIndex=0;;){const a=lo.exec(i),r=lo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){Nc(e,c===void 0?new Eg(o,s,t):new Tg(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new Ag(o),Nc(e,h)),e=h}}}class ur{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const a=t.getActiveUniform(e,n),r=t.getUniformLocation(e,a.name);Pg(a,r,this)}}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Gc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Rg=37297;let Cg=0;function Ig(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const zc=new Wt;function Lg(s){de._getMatrix(zc,de.workingColorSpace,s);const t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(s)){case mr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Hc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+Ig(s.getShaderSource(t),r)}else return n}function Dg(s,t){const e=Lg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fg(s,t){let e;switch(t){case Nu:e="Linear";break;case Gu:e="Reinhard";break;case zu:e="Cineon";break;case Hu:e="ACESFilmic";break;case Ku:e="AgX";break;case Wu:e="Neutral";break;case Vu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ua=new F;function Bg(){de.getLuminanceCoefficients(Ua);const s=Ua.x.toFixed(4),t=Ua.y.toFixed(4),e=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Ug(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ng(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Zs(s){return s!==""}function Vc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(s){return s.replace(Gg,Hg)}const zg=new Map;function Hg(s,t){let e=qt[t];if(e===void 0){const i=zg.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gl(e)}const Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(s){return s.replace(Vg,Kg)}function Kg(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Yc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Wg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Yg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ws:case ks:t="ENVMAP_TYPE_CUBE";break;case Tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ks:t="ENVMAP_MODE_REFRACTION";break}return t}function jg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case td:t="ENVMAP_BLENDING_MULTIPLY";break;case Ou:t="ENVMAP_BLENDING_MIX";break;case Uu:t="ENVMAP_BLENDING_ADD";break}return t}function qg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function $g(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Wg(e),c=Yg(e),u=Xg(e),h=jg(e),d=qg(e),m=Og(e),v=Ug(a),p=n.createProgram();let g,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zs).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zs).join(`
`),f.length>0&&(f+=`
`)):(g=[Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),f=[Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xn?"#define TONE_MAPPING":"",e.toneMapping!==xn?qt.tonemapping_pars_fragment:"",e.toneMapping!==xn?Fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Dg("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),r=gl(r),r=Vc(r,e),r=Kc(r,e),o=gl(o),o=Vc(o,e),o=Kc(o,e),r=Wc(r),o=Wc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=M+g+r,_=M+f+o,P=Gc(n,n.VERTEX_SHADER,y),A=Gc(n,n.FRAGMENT_SHADER,_);n.attachShader(p,P),n.attachShader(p,A),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(R){if(s.debug.checkShaderErrors){const D=n.getProgramInfoLog(p).trim(),L=n.getShaderInfoLog(P).trim(),H=n.getShaderInfoLog(A).trim();let W=!0,O=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,P,A);else{const K=Hc(n,P,"vertex"),V=Hc(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+K+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||H==="")&&(O=!1);O&&(R.diagnostics={runnable:W,programLog:D,vertexShader:{log:L,prefix:g},fragmentShader:{log:H,prefix:f}})}n.deleteShader(P),n.deleteShader(A),T=new ur(n,p),b=Ng(n,p)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=n.getProgramParameter(p,Rg)),x},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=P,this.fragmentShader=A,this}let Zg=0;class Qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Jg(t),e.set(t,i)),i}}class Jg{constructor(t){this.id=Zg++,this.code=t,this.usedTimes=0}}function tv(s,t,e,i,n,a,r){const o=new gd,l=new Qg,c=new Set,u=[],h=n.logarithmicDepthBuffer,d=n.vertexTextures;let m=n.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,x,R,D,L){const H=D.fog,W=L.geometry,O=b.isMeshStandardMaterial?D.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),V=K&&K.mapping===Tr?K.image.height:null,rt=v[b.type];b.precision!==null&&(m=n.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,nt=et!==void 0?et.length:0;let gt=0;W.morphAttributes.position!==void 0&&(gt=1),W.morphAttributes.normal!==void 0&&(gt=2),W.morphAttributes.color!==void 0&&(gt=3);let Ct,X,N,Q;if(rt){const le=Ui[rt];Ct=le.vertexShader,X=le.fragmentShader}else Ct=b.vertexShader,X=b.fragmentShader,l.update(b),N=l.getVertexShaderID(b),Q=l.getFragmentShaderID(b);const J=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),_t=L.isInstancedMesh===!0,wt=L.isBatchedMesh===!0,Ot=!!b.map,bt=!!b.matcap,zt=!!K,I=!!b.aoMap,Gt=!!b.lightMap,ot=!!b.bumpMap,mt=!!b.normalMap,ht=!!b.displacementMap,Ft=!!b.emissiveMap,lt=!!b.metalnessMap,C=!!b.roughnessMap,w=b.anisotropy>0,G=b.clearcoat>0,q=b.dispersion>0,tt=b.iridescence>0,$=b.sheen>0,kt=b.transmission>0,yt=w&&!!b.anisotropyMap,dt=G&&!!b.clearcoatMap,xt=G&&!!b.clearcoatNormalMap,it=G&&!!b.clearcoatRoughnessMap,ut=tt&&!!b.iridescenceMap,St=tt&&!!b.iridescenceThicknessMap,Rt=$&&!!b.sheenColorMap,vt=$&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Ut=!!b.specularColorMap,ae=!!b.specularIntensityMap,B=kt&&!!b.transmissionMap,Mt=kt&&!!b.thicknessMap,Z=!!b.gradientMap,at=!!b.alphaMap,Et=b.alphaTest>0,Tt=!!b.alphaHash,Ht=!!b.extensions;let _e=xn;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_e=s.toneMapping);const ye={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:Ct,fragmentShader:X,defines:b.defines,customVertexShaderID:N,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:wt,batchingColor:wt&&L._colorsTexture!==null,instancing:_t,instancingColor:_t&&L.instanceColor!==null,instancingMorph:_t&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ts,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:bt,envMap:zt,envMapMode:zt&&K.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:Gt,bumpMap:ot,normalMap:mt,displacementMap:d&&ht,emissiveMap:Ft,normalMapObjectSpace:mt&&b.normalMapType===$u,normalMapTangentSpace:mt&&b.normalMapType===qu,metalnessMap:lt,roughnessMap:C,anisotropy:w,anisotropyMap:yt,clearcoat:G,clearcoatMap:dt,clearcoatNormalMap:xt,clearcoatRoughnessMap:it,dispersion:q,iridescence:tt,iridescenceMap:ut,iridescenceThicknessMap:St,sheen:$,sheenColorMap:Rt,sheenRoughnessMap:vt,specularMap:Vt,specularColorMap:Ut,specularIntensityMap:ae,transmission:kt,transmissionMap:B,thicknessMap:Mt,gradientMap:Z,opaque:b.transparent===!1&&b.blending===xs&&b.alphaToCoverage===!1,alphaMap:at,alphaTest:Et,alphaHash:Tt,combine:b.combine,mapUv:Ot&&p(b.map.channel),aoMapUv:I&&p(b.aoMap.channel),lightMapUv:Gt&&p(b.lightMap.channel),bumpMapUv:ot&&p(b.bumpMap.channel),normalMapUv:mt&&p(b.normalMap.channel),displacementMapUv:ht&&p(b.displacementMap.channel),emissiveMapUv:Ft&&p(b.emissiveMap.channel),metalnessMapUv:lt&&p(b.metalnessMap.channel),roughnessMapUv:C&&p(b.roughnessMap.channel),anisotropyMapUv:yt&&p(b.anisotropyMap.channel),clearcoatMapUv:dt&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:xt&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:St&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&p(b.sheenRoughnessMap.channel),specularMapUv:Vt&&p(b.specularMap.channel),specularColorMapUv:Ut&&p(b.specularColorMap.channel),specularIntensityMapUv:ae&&p(b.specularIntensityMap.channel),transmissionMapUv:B&&p(b.transmissionMap.channel),thicknessMapUv:Mt&&p(b.thicknessMap.channel),alphaMapUv:at&&p(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(mt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!W.attributes.uv&&(Ot||at),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ct,skinning:L.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:gt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&de.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:Ft&&b.emissiveMap.isVideoTexture===!0&&de.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===vi,flipSided:b.side===qe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ht&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&b.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function f(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)x.push(R),x.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(x,b),y(x,b),x.push(s.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function M(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function y(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const x=v[b.type];let R;if(x){const D=Ui[x];R=Tp.clone(D.uniforms)}else R=b.uniforms;return R}function P(b,x){let R;for(let D=0,L=u.length;D<L;D++){const H=u[D];if(H.cacheKey===x){R=H,++R.usedTimes;break}}return R===void 0&&(R=new $g(s,x,b,a),u.push(R)),R}function A(b){if(--b.usedTimes===0){const x=u.indexOf(b);u[x]=u[u.length-1],u.pop(),b.destroy()}}function S(b){l.remove(b)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:_,acquireProgram:P,releaseProgram:A,releaseShaderCache:S,programs:u,dispose:T}}function ev(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function iv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Xc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function jc(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(h,d,m,v,p,g){let f=s[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:m,groupOrder:v,renderOrder:h.renderOrder,z:p,group:g},s[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=m,f.groupOrder=v,f.renderOrder=h.renderOrder,f.z=p,f.group=g),t++,f}function o(h,d,m,v,p,g){const f=r(h,d,m,v,p,g);m.transmission>0?i.push(f):m.transparent===!0?n.push(f):e.push(f)}function l(h,d,m,v,p,g){const f=r(h,d,m,v,p,g);m.transmission>0?i.unshift(f):m.transparent===!0?n.unshift(f):e.unshift(f)}function c(h,d){e.length>1&&e.sort(h||iv),i.length>1&&i.sort(d||Xc),n.length>1&&n.sort(d||Xc)}function u(){for(let h=t,d=s.length;h<d;h++){const m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:u,sort:c}}function nv(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new jc,s.set(i,[r])):n>=a.length?(r=new jc,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function sv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ee};break;case"SpotLight":e={position:new F,direction:new F,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function av(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let rv=0;function ov(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function lv(s){const t=new sv,e=av(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const n=new F,a=new we,r=new we;function o(c){let u=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,v=0,p=0,g=0,f=0,M=0,y=0,_=0,P=0,A=0,S=0;c.sort(ov);for(let b=0,x=c.length;b<x;b++){const R=c[b],D=R.color,L=R.intensity,H=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*L,h+=D.g*L,d+=D.b*L;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],L);S++}else if(R.isDirectionalLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=R.shadow.matrix,M++}i.directional[m]=O,m++}else if(R.isSpotLight){const O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(D).multiplyScalar(L),O.distance=H,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[p]=O;const K=R.shadow;if(R.map&&(i.spotLightMap[P]=R.map,P++,K.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[p]=K.matrix,R.castShadow){const V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.spotShadow[p]=V,i.spotShadowMap[p]=W,_++}p++}else if(R.isRectAreaLight){const O=t.get(R);O.color.copy(D).multiplyScalar(L),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=O,g++}else if(R.isPointLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const K=R.shadow,V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,i.pointShadow[v]=V,i.pointShadowMap[v]=W,i.pointShadowMatrix[v]=R.shadow.matrix,y++}i.point[v]=O,v++}else if(R.isHemisphereLight){const O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(L),O.groundColor.copy(R.groundColor).multiplyScalar(L),i.hemi[f]=O,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const T=i.hash;(T.directionalLength!==m||T.pointLength!==v||T.spotLength!==p||T.rectAreaLength!==g||T.hemiLength!==f||T.numDirectionalShadows!==M||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==P||T.numLightProbes!==S)&&(i.directional.length=m,i.spot.length=p,i.rectArea.length=g,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=S,T.directionalLength=m,T.pointLength=v,T.spotLength=p,T.rectAreaLength=g,T.hemiLength=f,T.numDirectionalShadows=M,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=P,T.numLightProbes=S,i.version=rv++)}function l(c,u){let h=0,d=0,m=0,v=0,p=0;const g=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const y=c[f];if(y.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),h++}else if(y.isSpotLight){const _=i.spot[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),m++}else if(y.isRectAreaLight){const _=i.rectArea[v];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),r.identity(),a.copy(y.matrixWorld),a.premultiply(g),r.extractRotation(a),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),v++}else if(y.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const _=i.hemi[p];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function qc(s){const t=new lv(s),e=[],i=[];function n(u){c.camera=u,e.length=0,i.length=0}function a(u){e.push(u)}function r(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function cv(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new qc(s),t.set(n,[o])):a>=r.length?(o=new qc(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`;function uv(s,t,e){let i=new kd;const n=new Yt,a=new Yt,r=new Te,o=new Bp({depthPacking:ju}),l=new Op,c={},u=e.maxTextureSize,h={[Ei]:qe,[qe]:Ei,[vi]:vi},d=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:hv,fragmentShader:dv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const v=new ai;v.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new be(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let f=this.type;this.render=function(A,S,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const b=s.getRenderTarget(),x=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),D=s.state;D.setBlending(bn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=f!==Qi&&this.type===Qi,H=f===Qi&&this.type!==Qi;for(let W=0,O=A.length;W<O;W++){const K=A[W],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);const rt=V.getFrameExtents();if(n.multiply(rt),a.copy(V.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(a.x=Math.floor(u/rt.x),n.x=a.x*rt.x,V.mapSize.x=a.x),n.y>u&&(a.y=Math.floor(u/rt.y),n.y=a.y*rt.y,V.mapSize.y=a.y)),V.map===null||L===!0||H===!0){const nt=this.type!==Qi?{minFilter:ci,magFilter:ci}:{};V.map!==null&&V.map.dispose(),V.map=new zn(n.x,n.y,nt),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const et=V.getViewportCount();for(let nt=0;nt<et;nt++){const gt=V.getViewport(nt);r.set(a.x*gt.x,a.y*gt.y,a.x*gt.z,a.y*gt.w),D.viewport(r),V.updateMatrices(K,nt),i=V.getFrustum(),_(S,T,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Qi&&M(V,T),V.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(b,x,R)};function M(A,S){const T=t.update(p);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zn(n.x,n.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(S,null,T,d,p,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(S,null,T,m,p,null)}function y(A,S,T,b){let x=null;const R=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)x=R;else if(x=T.isPointLight===!0?l:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const D=x.uuid,L=S.uuid;let H=c[D];H===void 0&&(H={},c[D]=H);let W=H[L];W===void 0&&(W=x.clone(),H[L]=W,S.addEventListener("dispose",P)),x=W}if(x.visible=S.visible,x.wireframe=S.wireframe,b===Qi?x.side=S.shadowSide!==null?S.shadowSide:S.side:x.side=S.shadowSide!==null?S.shadowSide:h[S.side],x.alphaMap=S.alphaMap,x.alphaTest=S.alphaTest,x.map=S.map,x.clipShadows=S.clipShadows,x.clippingPlanes=S.clippingPlanes,x.clipIntersection=S.clipIntersection,x.displacementMap=S.displacementMap,x.displacementScale=S.displacementScale,x.displacementBias=S.displacementBias,x.wireframeLinewidth=S.wireframeLinewidth,x.linewidth=S.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const D=s.properties.get(x);D.light=T}return x}function _(A,S,T,b,x){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Qi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);const L=t.update(A),H=A.material;if(Array.isArray(H)){const W=L.groups;for(let O=0,K=W.length;O<K;O++){const V=W[O],rt=H[V.materialIndex];if(rt&&rt.visible){const et=y(A,rt,b,x);A.onBeforeShadow(s,A,S,T,L,et,V),s.renderBufferDirect(T,null,L,et,A,V),A.onAfterShadow(s,A,S,T,L,et,V)}}}else if(H.visible){const W=y(A,H,b,x);A.onBeforeShadow(s,A,S,T,L,W,null),s.renderBufferDirect(T,null,L,W,A,null),A.onAfterShadow(s,A,S,T,L,W,null)}}const D=A.children;for(let L=0,H=D.length;L<H;L++)_(D[L],S,T,b,x)}function P(A){A.target.removeEventListener("dispose",P);for(const T in c){const b=c[T],x=A.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}const pv={[Lo]:Do,[Fo]:Uo,[Bo]:No,[Ms]:Oo,[Do]:Lo,[Uo]:Fo,[No]:Bo,[Oo]:Ms};function fv(s,t){function e(){let B=!1;const Mt=new Te;let Z=null;const at=new Te(0,0,0,0);return{setMask:function(Et){Z!==Et&&!B&&(s.colorMask(Et,Et,Et,Et),Z=Et)},setLocked:function(Et){B=Et},setClear:function(Et,Tt,Ht,_e,ye){ye===!0&&(Et*=_e,Tt*=_e,Ht*=_e),Mt.set(Et,Tt,Ht,_e),at.equals(Mt)===!1&&(s.clearColor(Et,Tt,Ht,_e),at.copy(Mt))},reset:function(){B=!1,Z=null,at.set(-1,0,0,0)}}}function i(){let B=!1,Mt=!1,Z=null,at=null,Et=null;return{setReversed:function(Tt){if(Mt!==Tt){const Ht=t.get("EXT_clip_control");Mt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const _e=Et;Et=null,this.setClear(_e)}Mt=Tt},getReversed:function(){return Mt},setTest:function(Tt){Tt?J(s.DEPTH_TEST):ct(s.DEPTH_TEST)},setMask:function(Tt){Z!==Tt&&!B&&(s.depthMask(Tt),Z=Tt)},setFunc:function(Tt){if(Mt&&(Tt=pv[Tt]),at!==Tt){switch(Tt){case Lo:s.depthFunc(s.NEVER);break;case Do:s.depthFunc(s.ALWAYS);break;case Fo:s.depthFunc(s.LESS);break;case Ms:s.depthFunc(s.LEQUAL);break;case Bo:s.depthFunc(s.EQUAL);break;case Oo:s.depthFunc(s.GEQUAL);break;case Uo:s.depthFunc(s.GREATER);break;case No:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=Tt}},setLocked:function(Tt){B=Tt},setClear:function(Tt){Et!==Tt&&(Mt&&(Tt=1-Tt),s.clearDepth(Tt),Et=Tt)},reset:function(){B=!1,Z=null,at=null,Et=null,Mt=!1}}}function n(){let B=!1,Mt=null,Z=null,at=null,Et=null,Tt=null,Ht=null,_e=null,ye=null;return{setTest:function(le){B||(le?J(s.STENCIL_TEST):ct(s.STENCIL_TEST))},setMask:function(le){Mt!==le&&!B&&(s.stencilMask(le),Mt=le)},setFunc:function(le,Be,$e){(Z!==le||at!==Be||Et!==$e)&&(s.stencilFunc(le,Be,$e),Z=le,at=Be,Et=$e)},setOp:function(le,Be,$e){(Tt!==le||Ht!==Be||_e!==$e)&&(s.stencilOp(le,Be,$e),Tt=le,Ht=Be,_e=$e)},setLocked:function(le){B=le},setClear:function(le){ye!==le&&(s.clearStencil(le),ye=le)},reset:function(){B=!1,Mt=null,Z=null,at=null,Et=null,Tt=null,Ht=null,_e=null,ye=null}}}const a=new e,r=new i,o=new n,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,m=[],v=null,p=!1,g=null,f=null,M=null,y=null,_=null,P=null,A=null,S=new ee(0,0,0),T=0,b=!1,x=null,R=null,D=null,L=null,H=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,K=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=K>=2);let rt=null,et={};const nt=s.getParameter(s.SCISSOR_BOX),gt=s.getParameter(s.VIEWPORT),Ct=new Te().fromArray(nt),X=new Te().fromArray(gt);function N(B,Mt,Z,at){const Et=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(B,Tt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<Z;Ht++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(Mt,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,Et):s.texImage2D(Mt+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Et);return Tt}const Q={};Q[s.TEXTURE_2D]=N(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=N(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=N(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=N(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),J(s.DEPTH_TEST),r.setFunc(Ms),ot(!1),mt($l),J(s.CULL_FACE),I(bn);function J(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function ct(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function _t(B,Mt){return h[B]!==Mt?(s.bindFramebuffer(B,Mt),h[B]=Mt,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Mt),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Mt),!0):!1}function wt(B,Mt){let Z=m,at=!1;if(B){Z=d.get(Mt),Z===void 0&&(Z=[],d.set(Mt,Z));const Et=B.textures;if(Z.length!==Et.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,Ht=Et.length;Tt<Ht;Tt++)Z[Tt]=s.COLOR_ATTACHMENT0+Tt;Z.length=Et.length,at=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,at=!0);at&&s.drawBuffers(Z)}function Ot(B){return v!==B?(s.useProgram(B),v=B,!0):!1}const bt={[Fn]:s.FUNC_ADD,[_u]:s.FUNC_SUBTRACT,[yu]:s.FUNC_REVERSE_SUBTRACT};bt[Mu]=s.MIN,bt[wu]=s.MAX;const zt={[ku]:s.ZERO,[Su]:s.ONE,[Eu]:s.SRC_COLOR,[Co]:s.SRC_ALPHA,[Iu]:s.SRC_ALPHA_SATURATE,[Ru]:s.DST_COLOR,[Au]:s.DST_ALPHA,[Tu]:s.ONE_MINUS_SRC_COLOR,[Io]:s.ONE_MINUS_SRC_ALPHA,[Cu]:s.ONE_MINUS_DST_COLOR,[Pu]:s.ONE_MINUS_DST_ALPHA,[Lu]:s.CONSTANT_COLOR,[Du]:s.ONE_MINUS_CONSTANT_COLOR,[Fu]:s.CONSTANT_ALPHA,[Bu]:s.ONE_MINUS_CONSTANT_ALPHA};function I(B,Mt,Z,at,Et,Tt,Ht,_e,ye,le){if(B===bn){p===!0&&(ct(s.BLEND),p=!1);return}if(p===!1&&(J(s.BLEND),p=!0),B!==xu){if(B!==g||le!==b){if((f!==Fn||_!==Fn)&&(s.blendEquation(s.FUNC_ADD),f=Fn,_=Fn),le)switch(B){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zl:s.blendFunc(s.ONE,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,y=null,P=null,A=null,S.set(0,0,0),T=0,g=B,b=le}return}Et=Et||Mt,Tt=Tt||Z,Ht=Ht||at,(Mt!==f||Et!==_)&&(s.blendEquationSeparate(bt[Mt],bt[Et]),f=Mt,_=Et),(Z!==M||at!==y||Tt!==P||Ht!==A)&&(s.blendFuncSeparate(zt[Z],zt[at],zt[Tt],zt[Ht]),M=Z,y=at,P=Tt,A=Ht),(_e.equals(S)===!1||ye!==T)&&(s.blendColor(_e.r,_e.g,_e.b,ye),S.copy(_e),T=ye),g=B,b=!1}function Gt(B,Mt){B.side===vi?ct(s.CULL_FACE):J(s.CULL_FACE);let Z=B.side===qe;Mt&&(Z=!Z),ot(Z),B.blending===xs&&B.transparent===!1?I(bn):I(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),a.setMask(B.colorWrite);const at=B.stencilWrite;o.setTest(at),at&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ft(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(B){x!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),x=B)}function mt(B){B!==gu?(J(s.CULL_FACE),B!==R&&(B===$l?s.cullFace(s.BACK):B===vu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ct(s.CULL_FACE),R=B}function ht(B){B!==D&&(O&&s.lineWidth(B),D=B)}function Ft(B,Mt,Z){B?(J(s.POLYGON_OFFSET_FILL),(L!==Mt||H!==Z)&&(s.polygonOffset(Mt,Z),L=Mt,H=Z)):ct(s.POLYGON_OFFSET_FILL)}function lt(B){B?J(s.SCISSOR_TEST):ct(s.SCISSOR_TEST)}function C(B){B===void 0&&(B=s.TEXTURE0+W-1),rt!==B&&(s.activeTexture(B),rt=B)}function w(B,Mt,Z){Z===void 0&&(rt===null?Z=s.TEXTURE0+W-1:Z=rt);let at=et[Z];at===void 0&&(at={type:void 0,texture:void 0},et[Z]=at),(at.type!==B||at.texture!==Mt)&&(rt!==Z&&(s.activeTexture(Z),rt=Z),s.bindTexture(B,Mt||Q[B]),at.type=B,at.texture=Mt)}function G(){const B=et[rt];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ut(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(B){Ct.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Ct.copy(B))}function vt(B){X.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),X.copy(B))}function Vt(B,Mt){let Z=c.get(Mt);Z===void 0&&(Z=new WeakMap,c.set(Mt,Z));let at=Z.get(B);at===void 0&&(at=s.getUniformBlockIndex(Mt,B.name),Z.set(B,at))}function Ut(B,Mt){const at=c.get(Mt).get(B);l.get(Mt)!==at&&(s.uniformBlockBinding(Mt,at,B.__bindingPointIndex),l.set(Mt,at))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},rt=null,et={},h={},d=new WeakMap,m=[],v=null,p=!1,g=null,f=null,M=null,y=null,_=null,P=null,A=null,S=new ee(0,0,0),T=0,b=!1,x=null,R=null,D=null,L=null,H=null,Ct.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:J,disable:ct,bindFramebuffer:_t,drawBuffers:wt,useProgram:Ot,setBlending:I,setMaterial:Gt,setFlipSided:ot,setCullFace:mt,setLineWidth:ht,setPolygonOffset:Ft,setScissorTest:lt,activeTexture:C,bindTexture:w,unbindTexture:G,compressedTexImage2D:q,compressedTexImage3D:tt,texImage2D:ut,texImage3D:St,updateUBOMapping:Vt,uniformBlockBinding:Ut,texStorage2D:xt,texStorage3D:it,texSubImage2D:$,texSubImage3D:kt,compressedTexSubImage2D:yt,compressedTexSubImage3D:dt,scissor:Rt,viewport:vt,reset:ae}}function mv(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,u=new WeakMap;let h;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,w){return m?new OffscreenCanvas(C,w):vr("canvas")}function p(C,w,G){let q=1;const tt=lt(C);if((tt.width>G||tt.height>G)&&(q=G/Math.max(tt.width,tt.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(q*tt.width),kt=Math.floor(q*tt.height);h===void 0&&(h=v($,kt));const yt=w?v($,kt):h;return yt.width=$,yt.height=kt,yt.getContext("2d").drawImage(C,0,0,$,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+kt+")."),yt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function g(C){return C.generateMipmaps}function f(C){s.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,w,G,q,tt=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=w;if(w===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),w===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),w===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),w===s.RGBA){const kt=tt?mr:de.getTransfer(q);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=kt===ge?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(C,w){let G;return C?w===null||w===Gn||w===Ss?G=s.DEPTH24_STENCIL8:w===en?G=s.DEPTH32F_STENCIL8:w===ia&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gn||w===Ss?G=s.DEPTH_COMPONENT24:w===en?G=s.DEPTH_COMPONENT32F:w===ia&&(G=s.DEPTH_COMPONENT16),G}function P(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==ci&&C.minFilter!==bi?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function A(C){const w=C.target;w.removeEventListener("dispose",A),T(w),w.isVideoTexture&&u.delete(w)}function S(C){const w=C.target;w.removeEventListener("dispose",S),x(w)}function T(C){const w=i.get(C);if(w.__webglInit===void 0)return;const G=C.source,q=d.get(G);if(q){const tt=q[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(C),Object.keys(q).length===0&&d.delete(G)}i.remove(C)}function b(C){const w=i.get(C);s.deleteTexture(w.__webglTexture);const G=C.source,q=d.get(G);delete q[w.__cacheKey],r.memory.textures--}function x(C){const w=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let tt=0;tt<w.__webglFramebuffer[q].length;tt++)s.deleteFramebuffer(w.__webglFramebuffer[q][tt]);else s.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)s.deleteFramebuffer(w.__webglFramebuffer[q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=C.textures;for(let q=0,tt=G.length;q<tt;q++){const $=i.get(G[q]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),r.memory.textures--),i.remove(G[q])}i.remove(C)}let R=0;function D(){R=0}function L(){const C=R;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),R+=1,C}function H(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function W(C,w){const G=i.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,C,w);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function O(C,w){const G=i.get(C);if(C.version>0&&G.__version!==C.version){X(G,C,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function K(C,w){const G=i.get(C);if(C.version>0&&G.__version!==C.version){X(G,C,w);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function V(C,w){const G=i.get(C);if(C.version>0&&G.__version!==C.version){N(G,C,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}const rt={[ea]:s.REPEAT,[tn]:s.CLAMP_TO_EDGE,[Ho]:s.MIRRORED_REPEAT},et={[ci]:s.NEAREST,[Yu]:s.NEAREST_MIPMAP_NEAREST,[ga]:s.NEAREST_MIPMAP_LINEAR,[bi]:s.LINEAR,[Dr]:s.LINEAR_MIPMAP_NEAREST,[Un]:s.LINEAR_MIPMAP_LINEAR},nt={[Zu]:s.NEVER,[np]:s.ALWAYS,[Qu]:s.LESS,[ud]:s.LEQUAL,[Ju]:s.EQUAL,[ip]:s.GEQUAL,[tp]:s.GREATER,[ep]:s.NOTEQUAL};function gt(C,w){if(w.type===en&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===bi||w.magFilter===Dr||w.magFilter===ga||w.magFilter===Un||w.minFilter===bi||w.minFilter===Dr||w.minFilter===ga||w.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,rt[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,rt[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,rt[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,et[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,et[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ci||w.minFilter!==ga&&w.minFilter!==Un||w.type===en&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ct(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",A));const q=w.source;let tt=d.get(q);tt===void 0&&(tt={},d.set(q,tt));const $=H(w);if($!==C.__cacheKey){tt[$]===void 0&&(tt[$]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,G=!0),tt[$].usedTimes++;const kt=tt[C.__cacheKey];kt!==void 0&&(tt[C.__cacheKey].usedTimes--,kt.usedTimes===0&&b(w)),C.__cacheKey=$,C.__webglTexture=tt[$].texture}return G}function X(C,w,G){let q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=s.TEXTURE_3D);const tt=Ct(C,w),$=w.source;e.bindTexture(q,C.__webglTexture,s.TEXTURE0+G);const kt=i.get($);if($.version!==kt.__version||tt===!0){e.activeTexture(s.TEXTURE0+G);const yt=de.getPrimaries(de.workingColorSpace),dt=w.colorSpace===vn?null:de.getPrimaries(w.colorSpace),xt=w.colorSpace===vn||yt===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let it=p(w.image,!1,n.maxTextureSize);it=Ft(w,it);const ut=a.convert(w.format,w.colorSpace),St=a.convert(w.type);let Rt=y(w.internalFormat,ut,St,w.colorSpace,w.isVideoTexture);gt(q,w);let vt;const Vt=w.mipmaps,Ut=w.isVideoTexture!==!0,ae=kt.__version===void 0||tt===!0,B=$.dataReady,Mt=P(w,it);if(w.isDepthTexture)Rt=_(w.format===Es,w.type),ae&&(Ut?e.texStorage2D(s.TEXTURE_2D,1,Rt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Rt,it.width,it.height,0,ut,St,null));else if(w.isDataTexture)if(Vt.length>0){Ut&&ae&&e.texStorage2D(s.TEXTURE_2D,Mt,Rt,Vt[0].width,Vt[0].height);for(let Z=0,at=Vt.length;Z<at;Z++)vt=Vt[Z],Ut?B&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,vt.width,vt.height,ut,St,vt.data):e.texImage2D(s.TEXTURE_2D,Z,Rt,vt.width,vt.height,0,ut,St,vt.data);w.generateMipmaps=!1}else Ut?(ae&&e.texStorage2D(s.TEXTURE_2D,Mt,Rt,it.width,it.height),B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,ut,St,it.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,it.width,it.height,0,ut,St,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ut&&ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Rt,Vt[0].width,Vt[0].height,it.depth);for(let Z=0,at=Vt.length;Z<at;Z++)if(vt=Vt[Z],w.format!==xi)if(ut!==null)if(Ut){if(B)if(w.layerUpdates.size>0){const Et=Sc(vt.width,vt.height,w.format,w.type);for(const Tt of w.layerUpdates){const Ht=vt.data.subarray(Tt*Et/vt.data.BYTES_PER_ELEMENT,(Tt+1)*Et/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,Tt,vt.width,vt.height,1,ut,Ht)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,it.depth,ut,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Rt,vt.width,vt.height,it.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,it.depth,ut,St,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,Rt,vt.width,vt.height,it.depth,0,ut,St,vt.data)}else{Ut&&ae&&e.texStorage2D(s.TEXTURE_2D,Mt,Rt,Vt[0].width,Vt[0].height);for(let Z=0,at=Vt.length;Z<at;Z++)vt=Vt[Z],w.format!==xi?ut!==null?Ut?B&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,vt.width,vt.height,ut,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,Rt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?B&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,vt.width,vt.height,ut,St,vt.data):e.texImage2D(s.TEXTURE_2D,Z,Rt,vt.width,vt.height,0,ut,St,vt.data)}else if(w.isDataArrayTexture)if(Ut){if(ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Rt,it.width,it.height,it.depth),B)if(w.layerUpdates.size>0){const Z=Sc(it.width,it.height,w.format,w.type);for(const at of w.layerUpdates){const Et=it.data.subarray(at*Z/it.data.BYTES_PER_ELEMENT,(at+1)*Z/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,it.width,it.height,1,ut,St,Et)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ut,St,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,it.width,it.height,it.depth,0,ut,St,it.data);else if(w.isData3DTexture)Ut?(ae&&e.texStorage3D(s.TEXTURE_3D,Mt,Rt,it.width,it.height,it.depth),B&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ut,St,it.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,it.width,it.height,it.depth,0,ut,St,it.data);else if(w.isFramebufferTexture){if(ae)if(Ut)e.texStorage2D(s.TEXTURE_2D,Mt,Rt,it.width,it.height);else{let Z=it.width,at=it.height;for(let Et=0;Et<Mt;Et++)e.texImage2D(s.TEXTURE_2D,Et,Rt,Z,at,0,ut,St,null),Z>>=1,at>>=1}}else if(Vt.length>0){if(Ut&&ae){const Z=lt(Vt[0]);e.texStorage2D(s.TEXTURE_2D,Mt,Rt,Z.width,Z.height)}for(let Z=0,at=Vt.length;Z<at;Z++)vt=Vt[Z],Ut?B&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,ut,St,vt):e.texImage2D(s.TEXTURE_2D,Z,Rt,ut,St,vt);w.generateMipmaps=!1}else if(Ut){if(ae){const Z=lt(it);e.texStorage2D(s.TEXTURE_2D,Mt,Rt,Z.width,Z.height)}B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,St,it)}else e.texImage2D(s.TEXTURE_2D,0,Rt,ut,St,it);g(w)&&f(q),kt.__version=$.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function N(C,w,G){if(w.image.length!==6)return;const q=Ct(C,w),tt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);const $=i.get(tt);if(tt.version!==$.__version||q===!0){e.activeTexture(s.TEXTURE0+G);const kt=de.getPrimaries(de.workingColorSpace),yt=w.colorSpace===vn?null:de.getPrimaries(w.colorSpace),dt=w.colorSpace===vn||kt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const xt=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,ut=[];for(let at=0;at<6;at++)!xt&&!it?ut[at]=p(w.image[at],!0,n.maxCubemapSize):ut[at]=it?w.image[at].image:w.image[at],ut[at]=Ft(w,ut[at]);const St=ut[0],Rt=a.convert(w.format,w.colorSpace),vt=a.convert(w.type),Vt=y(w.internalFormat,Rt,vt,w.colorSpace),Ut=w.isVideoTexture!==!0,ae=$.__version===void 0||q===!0,B=tt.dataReady;let Mt=P(w,St);gt(s.TEXTURE_CUBE_MAP,w);let Z;if(xt){Ut&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,Vt,St.width,St.height);for(let at=0;at<6;at++){Z=ut[at].mipmaps;for(let Et=0;Et<Z.length;Et++){const Tt=Z[Et];w.format!==xi?Rt!==null?Ut?B&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,0,0,Tt.width,Tt.height,Rt,Tt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,Vt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,0,0,Tt.width,Tt.height,Rt,vt,Tt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,Vt,Tt.width,Tt.height,0,Rt,vt,Tt.data)}}}else{if(Z=w.mipmaps,Ut&&ae){Z.length>0&&Mt++;const at=lt(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,Vt,at.width,at.height)}for(let at=0;at<6;at++)if(it){Ut?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,ut[at].width,ut[at].height,Rt,vt,ut[at].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Vt,ut[at].width,ut[at].height,0,Rt,vt,ut[at].data);for(let Et=0;Et<Z.length;Et++){const Ht=Z[Et].image[at].image;Ut?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,0,0,Ht.width,Ht.height,Rt,vt,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,Vt,Ht.width,Ht.height,0,Rt,vt,Ht.data)}}else{Ut?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Rt,vt,ut[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Vt,Rt,vt,ut[at]);for(let Et=0;Et<Z.length;Et++){const Tt=Z[Et];Ut?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,0,0,Rt,vt,Tt.image[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,Vt,Rt,vt,Tt.image[at])}}}g(w)&&f(s.TEXTURE_CUBE_MAP),$.__version=tt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Q(C,w,G,q,tt,$){const kt=a.convert(G.format,G.colorSpace),yt=a.convert(G.type),dt=y(G.internalFormat,kt,yt,G.colorSpace),xt=i.get(w),it=i.get(G);if(it.__renderTarget=w,!xt.__hasExternalTextures){const ut=Math.max(1,w.width>>$),St=Math.max(1,w.height>>$);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,dt,ut,St,w.depth,0,kt,yt,null):e.texImage2D(tt,$,dt,ut,St,0,kt,yt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,tt,it.__webglTexture,0,ot(w)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,tt,it.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function J(C,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){const q=w.depthTexture,tt=q&&q.isDepthTexture?q.type:null,$=_(w.stencilBuffer,tt),kt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=ot(w);mt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,$,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,$,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,$,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,kt,s.RENDERBUFFER,C)}else{const q=w.textures;for(let tt=0;tt<q.length;tt++){const $=q[tt],kt=a.convert($.format,$.colorSpace),yt=a.convert($.type),dt=y($.internalFormat,kt,yt,$.colorSpace),xt=ot(w);G&&mt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,dt,w.width,w.height):mt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,dt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,dt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ct(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);const tt=q.__webglTexture,$=ot(w);if(w.depthTexture.format===_s)mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(w.depthTexture.format===Es)mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function _t(C){const w=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",tt)};q.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=q}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ct(w.__webglFramebuffer,C)}else if(G){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=s.createRenderbuffer(),J(w.__webglDepthbuffer[q],C,!1);else{const tt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),J(w.__webglDepthbuffer,C,!1);else{const q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(C,w,G){const q=i.get(C);w!==void 0&&Q(q.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&_t(C)}function Ot(C){const w=C.texture,G=i.get(C),q=i.get(w);C.addEventListener("dispose",S);const tt=C.textures,$=C.isWebGLCubeRenderTarget===!0,kt=tt.length>1;if(kt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=w.version,r.memory.textures++),$){G.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[yt]=[];for(let dt=0;dt<w.mipmaps.length;dt++)G.__webglFramebuffer[yt][dt]=s.createFramebuffer()}else G.__webglFramebuffer[yt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let yt=0;yt<w.mipmaps.length;yt++)G.__webglFramebuffer[yt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(kt)for(let yt=0,dt=tt.length;yt<dt;yt++){const xt=i.get(tt[yt]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),r.memory.textures++)}if(C.samples>0&&mt(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let yt=0;yt<tt.length;yt++){const dt=tt[yt];G.__webglColorRenderbuffer[yt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[yt]);const xt=a.convert(dt.format,dt.colorSpace),it=a.convert(dt.type),ut=y(dt.internalFormat,xt,it,dt.colorSpace,C.isXRRenderTarget===!0),St=ot(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,St,ut,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,G.__webglColorRenderbuffer[yt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),J(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),gt(s.TEXTURE_CUBE_MAP,w);for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)Q(G.__webglFramebuffer[yt][dt],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,dt);else Q(G.__webglFramebuffer[yt],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(w)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let yt=0,dt=tt.length;yt<dt;yt++){const xt=tt[yt],it=i.get(xt);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),gt(s.TEXTURE_2D,xt),Q(G.__webglFramebuffer,C,xt,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,0),g(xt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let yt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(yt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,q.__webglTexture),gt(yt,w),w.mipmaps&&w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)Q(G.__webglFramebuffer[dt],C,w,s.COLOR_ATTACHMENT0,yt,dt);else Q(G.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,yt,0);g(w)&&f(yt),e.unbindTexture()}C.depthBuffer&&_t(C)}function bt(C){const w=C.textures;for(let G=0,q=w.length;G<q;G++){const tt=w[G];if(g(tt)){const $=M(C),kt=i.get(tt).__webglTexture;e.bindTexture($,kt),f($),e.unbindTexture()}}}const zt=[],I=[];function Gt(C){if(C.samples>0){if(mt(C)===!1){const w=C.textures,G=C.width,q=C.height;let tt=s.COLOR_BUFFER_BIT;const $=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,kt=i.get(C),yt=w.length>1;if(yt)for(let dt=0;dt<w.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let dt=0;dt<w.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),yt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,kt.__webglColorRenderbuffer[dt]);const xt=i.get(w[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xt,0)}s.blitFramebuffer(0,0,G,q,0,0,G,q,tt,s.NEAREST),l===!0&&(zt.length=0,I.length=0,zt.push(s.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(zt.push($),I.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),yt)for(let dt=0;dt<w.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,kt.__webglColorRenderbuffer[dt]);const xt=i.get(w[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ot(C){return Math.min(n.maxSamples,C.samples)}function mt(C){const w=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ht(C){const w=r.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Ft(C,w){const G=C.colorSpace,q=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Ts&&G!==vn&&(de.getTransfer(G)===ge?(q!==xi||tt!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=O,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=wt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=mt}function gv(s,t){function e(i,n=vn){let a;const r=de.getTransfer(n);if(i===rn)return s.UNSIGNED_BYTE;if(i===Pl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===sd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===id)return s.BYTE;if(i===nd)return s.SHORT;if(i===ia)return s.UNSIGNED_SHORT;if(i===Al)return s.INT;if(i===Gn)return s.UNSIGNED_INT;if(i===en)return s.FLOAT;if(i===aa)return s.HALF_FLOAT;if(i===ad)return s.ALPHA;if(i===rd)return s.RGB;if(i===xi)return s.RGBA;if(i===od)return s.LUMINANCE;if(i===ld)return s.LUMINANCE_ALPHA;if(i===_s)return s.DEPTH_COMPONENT;if(i===Es)return s.DEPTH_STENCIL;if(i===cd)return s.RED;if(i===Cl)return s.RED_INTEGER;if(i===hd)return s.RG;if(i===Il)return s.RG_INTEGER;if(i===Ll)return s.RGBA_INTEGER;if(i===rr||i===or||i===lr||i===cr)if(r===ge)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===rr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===rr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===or)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vo||i===Ko||i===Wo||i===Yo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Vo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ko)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===jo||i===qo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Xo||i===jo)return r===ge?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===qo)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$o||i===Zo||i===Qo||i===Jo||i===tl||i===el||i===il||i===nl||i===sl||i===al||i===rl||i===ol||i===ll||i===cl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===$o)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zo)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qo)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jo)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===il)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===al)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ll)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hr||i===hl||i===dl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===hr)return r===ge?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dd||i===ul||i===pl||i===fl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===hr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const vv={type:"move"};class co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const p of t.hand.values()){const g=e.getJointPose(p,i),f=this._getHandJoint(c,p);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&d>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vv)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new he;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`;class _v{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new si,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Gi({vertexShader:bv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yv extends Hn{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,v=null;const p=new _v,g=e.getContextAttributes();let f=null,M=null;const y=[],_=[],P=new Yt;let A=null;const S=new ki;S.viewport=new Te;const T=new ki;T.viewport=new Te;const b=[S,T],x=new Np;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let N=y[X];return N===void 0&&(N=new co,y[X]=N),N.getTargetRaySpace()},this.getControllerGrip=function(X){let N=y[X];return N===void 0&&(N=new co,y[X]=N),N.getGripSpace()},this.getHand=function(X){let N=y[X];return N===void 0&&(N=new co,y[X]=N),N.getHandSpace()};function L(X){const N=_.indexOf(X.inputSource);if(N===-1)return;const Q=y[N];Q!==void 0&&(Q.update(X.inputSource,X.frame,c||r),Q.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",W);for(let X=0;X<y.length;X++){const N=_[X];N!==null&&(_[X]=null,y[X].disconnect(N))}R=null,D=null,p.reset(),t.setRenderTarget(f),m=null,d=null,h=null,n=null,M=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(f=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",H),n.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let Q=null,J=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?Es:_s,J=g.stencil?Ss:Gn);const _t={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};h=new XRWebGLBinding(n,e),d=h.createProjectionLayer(_t),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new zn(d.textureWidth,d.textureHeight,{format:xi,type:rn,depthTexture:new Sd(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(n,e,Q),n.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new zn(m.framebufferWidth,m.framebufferHeight,{format:xi,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),Ct.setContext(n),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(X){for(let N=0;N<X.removed.length;N++){const Q=X.removed[N],J=_.indexOf(Q);J>=0&&(_[J]=null,y[J].disconnect(Q))}for(let N=0;N<X.added.length;N++){const Q=X.added[N];let J=_.indexOf(Q);if(J===-1){for(let _t=0;_t<y.length;_t++)if(_t>=_.length){_.push(Q),J=_t;break}else if(_[_t]===null){_[_t]=Q,J=_t;break}if(J===-1)break}const ct=y[J];ct&&ct.connect(Q)}}const O=new F,K=new F;function V(X,N,Q){O.setFromMatrixPosition(N.matrixWorld),K.setFromMatrixPosition(Q.matrixWorld);const J=O.distanceTo(K),ct=N.projectionMatrix.elements,_t=Q.projectionMatrix.elements,wt=ct[14]/(ct[10]-1),Ot=ct[14]/(ct[10]+1),bt=(ct[9]+1)/ct[5],zt=(ct[9]-1)/ct[5],I=(ct[8]-1)/ct[0],Gt=(_t[8]+1)/_t[0],ot=wt*I,mt=wt*Gt,ht=J/(-I+Gt),Ft=ht*-I;if(N.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ft),X.translateZ(ht),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ct[10]===-1)X.projectionMatrix.copy(N.projectionMatrix),X.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{const lt=wt+ht,C=Ot+ht,w=ot-Ft,G=mt+(J-Ft),q=bt*Ot/C*lt,tt=zt*Ot/C*lt;X.projectionMatrix.makePerspective(w,G,q,tt,lt,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function rt(X,N){N===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(N.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let N=X.near,Q=X.far;p.texture!==null&&(p.depthNear>0&&(N=p.depthNear),p.depthFar>0&&(Q=p.depthFar)),x.near=T.near=S.near=N,x.far=T.far=S.far=Q,(R!==x.near||D!==x.far)&&(n.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,D=x.far),S.layers.mask=X.layers.mask|2,T.layers.mask=X.layers.mask|4,x.layers.mask=S.layers.mask|T.layers.mask;const J=X.parent,ct=x.cameras;rt(x,J);for(let _t=0;_t<ct.length;_t++)rt(ct[_t],J);ct.length===2?V(x,S,T):x.projectionMatrix.copy(S.projectionMatrix),et(X,x,J)};function et(X,N,Q){Q===null?X.matrix.copy(N.matrixWorld):(X.matrix.copy(Q.matrixWorld),X.matrix.invert(),X.matrix.multiply(N.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(N.projectionMatrix),X.projectionMatrixInverse.copy(N.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ml*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(x)};let nt=null;function gt(X,N){if(u=N.getViewerPose(c||r),v=N,u!==null){const Q=u.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let J=!1;Q.length!==x.cameras.length&&(x.cameras.length=0,J=!0);for(let _t=0;_t<Q.length;_t++){const wt=Q[_t];let Ot=null;if(m!==null)Ot=m.getViewport(wt);else{const zt=h.getViewSubImage(d,wt);Ot=zt.viewport,_t===0&&(t.setRenderTargetTextures(M,zt.colorTexture,d.ignoreDepthValues?void 0:zt.depthStencilTexture),t.setRenderTarget(M))}let bt=b[_t];bt===void 0&&(bt=new ki,bt.layers.enable(_t),bt.viewport=new Te,b[_t]=bt),bt.matrix.fromArray(wt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(wt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),_t===0&&(x.matrix.copy(bt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),J===!0&&x.cameras.push(bt)}const ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")){const _t=h.getDepthInformation(Q[0]);_t&&_t.isValid&&_t.texture&&p.init(t,_t,n.renderState)}}for(let Q=0;Q<y.length;Q++){const J=_[Q],ct=y[Q];J!==null&&ct!==void 0&&ct.update(J,N,c||r)}nt&&nt(X,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),v=null}const Ct=new Ed;Ct.setAnimationLoop(gt),this.setAnimationLoop=function(X){nt=X},this.dispose=function(){}}}const Rn=new Ve,Mv=new we;function wv(s,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,_d(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function n(g,f,M,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(g,f):f.isMeshToonMaterial?(a(g,f),h(g,f)):f.isMeshPhongMaterial?(a(g,f),u(g,f)):f.isMeshStandardMaterial?(a(g,f),d(g,f),f.isMeshPhysicalMaterial&&m(g,f,_)):f.isMeshMatcapMaterial?(a(g,f),v(g,f)):f.isMeshDepthMaterial?a(g,f):f.isMeshDistanceMaterial?(a(g,f),p(g,f)):f.isMeshNormalMaterial?a(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,M,y):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===qe&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===qe&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const M=t.get(f),y=M.envMap,_=M.envMapRotation;y&&(g.envMap.value=y,Rn.copy(_),Rn.x*=-1,Rn.y*=-1,Rn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Rn.y*=-1,Rn.z*=-1),g.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(Rn)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,M,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=y*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,M){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function p(g,f){const M=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function kv(s,t,e,i){let n={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const _=y.program;i.uniformBlockBinding(M,_)}function c(M,y){let _=n[M.id];_===void 0&&(v(M),_=u(M),n[M.id]=_,M.addEventListener("dispose",g));const P=y.program;i.updateUBOMapping(M,P);const A=t.render.frame;a[M.id]!==A&&(d(M),a[M.id]=A)}function u(M){const y=h();M.__bindingPointIndex=y;const _=s.createBuffer(),P=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,P,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function h(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=n[M.id],_=M.uniforms,P=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,S=_.length;A<S;A++){const T=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,x=T.length;b<x;b++){const R=T[b];if(m(R,A,b,P)===!0){const D=R.__offset,L=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let W=0;W<L.length;W++){const O=L[W],K=p(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,D+H,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(M,y,_,P){const A=M.value,S=y+"_"+_;if(P[S]===void 0)return typeof A=="number"||typeof A=="boolean"?P[S]=A:P[S]=A.clone(),!0;{const T=P[S];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return P[S]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function v(M){const y=M.uniforms;let _=0;const P=16;for(let S=0,T=y.length;S<T;S++){const b=Array.isArray(y[S])?y[S]:[y[S]];for(let x=0,R=b.length;x<R;x++){const D=b[x],L=Array.isArray(D.value)?D.value:[D.value];for(let H=0,W=L.length;H<W;H++){const O=L[H],K=p(O),V=_%P,rt=V%K.boundary,et=V+rt;_+=rt,et!==0&&P-et<K.storage&&(_+=P-et),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=K.storage}}}const A=_%P;return A>0&&(_+=P-A),M.__size=_,M.__cache={},this}function p(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function f(){for(const M in n)s.deleteBuffer(n[M]);r=[],n={},a={}}return{bind:l,update:c,dispose:f}}class Sv{constructor(t={}){const{canvas:e=rp(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const v=new Uint32Array(4),p=new Int32Array(4);let g=null,f=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mi,this.toneMapping=xn,this.toneMappingExposure=1;const _=this;let P=!1,A=0,S=0,T=null,b=-1,x=null;const R=new Te,D=new Te;let L=null;const H=new ee(0);let W=0,O=e.width,K=e.height,V=1,rt=null,et=null;const nt=new Te(0,0,O,K),gt=new Te(0,0,O,K);let Ct=!1;const X=new kd;let N=!1,Q=!1;this.transmissionResolutionScale=1;const J=new we,ct=new we,_t=new F,wt=new Te,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function zt(){return T===null?V:1}let I=i;function Gt(k,U){return e.getContext(k,U)}try{const k={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tl}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),I===null){const U="webgl2";if(I=Gt(U,k),I===null)throw Gt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let ot,mt,ht,Ft,lt,C,w,G,q,tt,$,kt,yt,dt,xt,it,ut,St,Rt,vt,Vt,Ut,ae,B;function Mt(){ot=new D0(I),ot.init(),Ut=new gv(I,ot),mt=new A0(I,ot,t,Ut),ht=new fv(I,ot),mt.reverseDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),Ft=new O0(I),lt=new ev,C=new mv(I,ot,ht,lt,mt,Ut,Ft),w=new R0(_),G=new L0(_),q=new Vp(I),ae=new E0(I,q),tt=new F0(I,q,Ft,ae),$=new N0(I,tt,q,Ft),Rt=new U0(I,mt,C),it=new P0(lt),kt=new tv(_,w,G,ot,mt,ae,it),yt=new wv(_,lt),dt=new nv,xt=new cv(ot),St=new S0(_,w,G,ht,$,m,l),ut=new uv(_,$,mt),B=new kv(I,Ft,mt,ht),vt=new T0(I,ot,Ft),Vt=new B0(I,ot,Ft),Ft.programs=kt.programs,_.capabilities=mt,_.extensions=ot,_.properties=lt,_.renderLists=dt,_.shadowMap=ut,_.state=ht,_.info=Ft}Mt();const Z=new yv(_,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const k=ot.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){const k=ot.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(k){k!==void 0&&(V=k,this.setSize(O,K,!1))},this.getSize=function(k){return k.set(O,K)},this.setSize=function(k,U,j=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=k,K=U,e.width=Math.floor(k*V),e.height=Math.floor(U*V),j===!0&&(e.style.width=k+"px",e.style.height=U+"px"),this.setViewport(0,0,k,U)},this.getDrawingBufferSize=function(k){return k.set(O*V,K*V).floor()},this.setDrawingBufferSize=function(k,U,j){O=k,K=U,V=j,e.width=Math.floor(k*j),e.height=Math.floor(U*j),this.setViewport(0,0,k,U)},this.getCurrentViewport=function(k){return k.copy(R)},this.getViewport=function(k){return k.copy(nt)},this.setViewport=function(k,U,j,Y){k.isVector4?nt.set(k.x,k.y,k.z,k.w):nt.set(k,U,j,Y),ht.viewport(R.copy(nt).multiplyScalar(V).round())},this.getScissor=function(k){return k.copy(gt)},this.setScissor=function(k,U,j,Y){k.isVector4?gt.set(k.x,k.y,k.z,k.w):gt.set(k,U,j,Y),ht.scissor(D.copy(gt).multiplyScalar(V).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(k){ht.setScissorTest(Ct=k)},this.setOpaqueSort=function(k){rt=k},this.setTransparentSort=function(k){et=k},this.getClearColor=function(k){return k.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(k=!0,U=!0,j=!0){let Y=0;if(k){let z=!1;if(T!==null){const st=T.texture.format;z=st===Ll||st===Il||st===Cl}if(z){const st=T.texture.type,pt=st===rn||st===Gn||st===ia||st===Ss||st===Pl||st===Rl,ft=St.getClearColor(),At=St.getClearAlpha(),It=ft.r,Nt=ft.g,Dt=ft.b;pt?(v[0]=It,v[1]=Nt,v[2]=Dt,v[3]=At,I.clearBufferuiv(I.COLOR,0,v)):(p[0]=It,p[1]=Nt,p[2]=Dt,p[3]=At,I.clearBufferiv(I.COLOR,0,p))}else Y|=I.COLOR_BUFFER_BIT}U&&(Y|=I.DEPTH_BUFFER_BIT),j&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),St.dispose(),dt.dispose(),xt.dispose(),lt.dispose(),w.dispose(),G.dispose(),$.dispose(),ae.dispose(),B.dispose(),kt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",on),Z.removeEventListener("sessionend",zi),di.stop()};function at(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const k=Ft.autoReset,U=ut.enabled,j=ut.autoUpdate,Y=ut.needsUpdate,z=ut.type;Mt(),Ft.autoReset=k,ut.enabled=U,ut.autoUpdate=j,ut.needsUpdate=Y,ut.type=z}function Tt(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Ht(k){const U=k.target;U.removeEventListener("dispose",Ht),_e(U)}function _e(k){ye(k),lt.remove(k)}function ye(k){const U=lt.get(k).programs;U!==void 0&&(U.forEach(function(j){kt.releaseProgram(j)}),k.isShaderMaterial&&kt.releaseShaderCache(k))}this.renderBufferDirect=function(k,U,j,Y,z,st){U===null&&(U=Ot);const pt=z.isMesh&&z.matrixWorld.determinant()<0,ft=ha(k,U,j,Y,z);ht.setMaterial(Y,pt);let At=j.index,It=1;if(Y.wireframe===!0){if(At=tt.getWireframeAttribute(j),At===void 0)return;It=2}const Nt=j.drawRange,Dt=j.attributes.position;let Kt=Nt.start*It,ie=(Nt.start+Nt.count)*It;st!==null&&(Kt=Math.max(Kt,st.start*It),ie=Math.min(ie,(st.start+st.count)*It)),At!==null?(Kt=Math.max(Kt,0),ie=Math.min(ie,At.count)):Dt!=null&&(Kt=Math.max(Kt,0),ie=Math.min(ie,Dt.count));const me=ie-Kt;if(me<0||me===1/0)return;ae.setup(z,Y,ft,j,At);let ne,Jt=vt;if(At!==null&&(ne=q.get(At),Jt=Vt,Jt.setIndex(ne)),z.isMesh)Y.wireframe===!0?(ht.setLineWidth(Y.wireframeLinewidth*zt()),Jt.setMode(I.LINES)):Jt.setMode(I.TRIANGLES);else if(z.isLine){let Bt=Y.linewidth;Bt===void 0&&(Bt=1),ht.setLineWidth(Bt*zt()),z.isLineSegments?Jt.setMode(I.LINES):z.isLineLoop?Jt.setMode(I.LINE_LOOP):Jt.setMode(I.LINE_STRIP)}else z.isPoints?Jt.setMode(I.POINTS):z.isSprite&&Jt.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Jt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Jt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Bt=z._multiDrawStarts,Me=z._multiDrawCounts,Zt=z._multiDrawCount,se=At?q.get(At).bytesPerElement:1,re=lt.get(Y).currentProgram.getUniforms();for(let jt=0;jt<Zt;jt++)re.setValue(I,"_gl_DrawID",jt),Jt.render(Bt[jt]/se,Me[jt])}else if(z.isInstancedMesh)Jt.renderInstances(Kt,me,z.count);else if(j.isInstancedBufferGeometry){const Bt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Me=Math.min(j.instanceCount,Bt);Jt.renderInstances(Kt,me,Me)}else Jt.render(Kt,me)};function le(k,U,j){k.transparent===!0&&k.side===vi&&k.forceSinglePass===!1?(k.side=qe,k.needsUpdate=!0,wn(k,U,j),k.side=Ei,k.needsUpdate=!0,wn(k,U,j),k.side=vi):wn(k,U,j)}this.compile=function(k,U,j=null){j===null&&(j=k),f=xt.get(j),f.init(U),y.push(f),j.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),k!==j&&k.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const Y=new Set;return k.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const st=z.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){const ft=st[pt];le(ft,j,z),Y.add(ft)}else le(st,j,z),Y.add(st)}),y.pop(),f=null,Y},this.compileAsync=function(k,U,j=null){const Y=this.compile(k,U,j);return new Promise(z=>{function st(){if(Y.forEach(function(pt){lt.get(pt).currentProgram.isReady()&&Y.delete(pt)}),Y.size===0){z(k);return}setTimeout(st,10)}ot.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Be=null;function $e(k){Be&&Be(k)}function on(){di.stop()}function zi(){di.start()}const di=new Ed;di.setAnimationLoop($e),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(k){Be=k,Z.setAnimationLoop(k),k===null?di.stop():di.start()},Z.addEventListener("sessionstart",on),Z.addEventListener("sessionend",zi),this.render=function(k,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(U),U=Z.getCamera()),k.isScene===!0&&k.onBeforeRender(_,k,U,T),f=xt.get(k,y.length),f.init(U),y.push(f),ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X.setFromProjectionMatrix(ct),Q=this.localClippingEnabled,N=it.init(this.clippingPlanes,Q),g=dt.get(k,M.length),g.init(),M.push(g),Z.enabled===!0&&Z.isPresenting===!0){const st=_.xr.getDepthSensingMesh();st!==null&&Hi(st,U,-1/0,_.sortObjects)}Hi(k,U,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(rt,et),bt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,bt&&St.addToRenderList(g,k),this.info.render.frame++,N===!0&&it.beginShadows();const j=f.state.shadowsArray;ut.render(j,k,U),N===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,z=g.transmissive;if(f.setupLights(),U.isArrayCamera){const st=U.cameras;if(z.length>0)for(let pt=0,ft=st.length;pt<ft;pt++){const At=st[pt];Cs(Y,z,k,At)}bt&&St.render(k);for(let pt=0,ft=st.length;pt<ft;pt++){const At=st[pt];Rs(g,k,At,At.viewport)}}else z.length>0&&Cs(Y,z,k,U),bt&&St.render(k),Rs(g,k,U);T!==null&&S===0&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),k.isScene===!0&&k.onAfterRender(_,k,U),ae.resetDefaultState(),b=-1,x=null,y.pop(),y.length>0?(f=y[y.length-1],N===!0&&it.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Hi(k,U,j,Y){if(k.visible===!1)return;if(k.layers.test(U.layers)){if(k.isGroup)j=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(U);else if(k.isLight)f.pushLight(k),k.castShadow&&f.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||X.intersectsSprite(k)){Y&&wt.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ct);const pt=$.update(k),ft=k.material;ft.visible&&g.push(k,pt,ft,j,wt.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||X.intersectsObject(k))){const pt=$.update(k),ft=k.material;if(Y&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),wt.copy(k.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),wt.copy(pt.boundingSphere.center)),wt.applyMatrix4(k.matrixWorld).applyMatrix4(ct)),Array.isArray(ft)){const At=pt.groups;for(let It=0,Nt=At.length;It<Nt;It++){const Dt=At[It],Kt=ft[Dt.materialIndex];Kt&&Kt.visible&&g.push(k,pt,Kt,j,wt.z,Dt)}}else ft.visible&&g.push(k,pt,ft,j,wt.z,null)}}const st=k.children;for(let pt=0,ft=st.length;pt<ft;pt++)Hi(st[pt],U,j,Y)}function Rs(k,U,j,Y){const z=k.opaque,st=k.transmissive,pt=k.transparent;f.setupLightsView(j),N===!0&&it.setGlobalState(_.clippingPlanes,j),Y&&ht.viewport(R.copy(Y)),z.length>0&&Mn(z,U,j),st.length>0&&Mn(st,U,j),pt.length>0&&Mn(pt,U,j),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Cs(k,U,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new zn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?aa:rn,minFilter:Un,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const st=f.state.transmissionRenderTarget[Y.id],pt=Y.viewport||R;st.setSize(pt.z*_.transmissionResolutionScale,pt.w*_.transmissionResolutionScale);const ft=_.getRenderTarget();_.setRenderTarget(st),_.getClearColor(H),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),bt&&St.render(j);const At=_.toneMapping;_.toneMapping=xn;const It=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),N===!0&&it.setGlobalState(_.clippingPlanes,Y),Mn(k,j,Y),C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Dt=0,Kt=U.length;Dt<Kt;Dt++){const ie=U[Dt],me=ie.object,ne=ie.geometry,Jt=ie.material,Bt=ie.group;if(Jt.side===vi&&me.layers.test(Y.layers)){const Me=Jt.side;Jt.side=qe,Jt.needsUpdate=!0,Is(me,j,Y,ne,Jt,Bt),Jt.side=Me,Jt.needsUpdate=!0,Nt=!0}}Nt===!0&&(C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st))}_.setRenderTarget(ft),_.setClearColor(H,W),It!==void 0&&(Y.viewport=It),_.toneMapping=At}function Mn(k,U,j){const Y=U.isScene===!0?U.overrideMaterial:null;for(let z=0,st=k.length;z<st;z++){const pt=k[z],ft=pt.object,At=pt.geometry,It=Y===null?pt.material:Y,Nt=pt.group;ft.layers.test(j.layers)&&Is(ft,U,j,At,It,Nt)}}function Is(k,U,j,Y,z,st){k.onBeforeRender(_,U,j,Y,z,st),k.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),z.onBeforeRender(_,U,j,Y,k,st),z.transparent===!0&&z.side===vi&&z.forceSinglePass===!1?(z.side=qe,z.needsUpdate=!0,_.renderBufferDirect(j,U,Y,z,k,st),z.side=Ei,z.needsUpdate=!0,_.renderBufferDirect(j,U,Y,z,k,st),z.side=vi):_.renderBufferDirect(j,U,Y,z,k,st),k.onAfterRender(_,U,j,Y,z,st)}function wn(k,U,j){U.isScene!==!0&&(U=Ot);const Y=lt.get(k),z=f.state.lights,st=f.state.shadowsArray,pt=z.state.version,ft=kt.getParameters(k,z.state,st,U,j),At=kt.getProgramCacheKey(ft);let It=Y.programs;Y.environment=k.isMeshStandardMaterial?U.environment:null,Y.fog=U.fog,Y.envMap=(k.isMeshStandardMaterial?G:w).get(k.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&k.envMap===null?U.environmentRotation:k.envMapRotation,It===void 0&&(k.addEventListener("dispose",Ht),It=new Map,Y.programs=It);let Nt=It.get(At);if(Nt!==void 0){if(Y.currentProgram===Nt&&Y.lightsStateVersion===pt)return Ds(k,ft),Nt}else ft.uniforms=kt.getUniforms(k),k.onBeforeCompile(ft,_),Nt=kt.acquireProgram(ft,At),It.set(At,Nt),Y.uniforms=ft.uniforms;const Dt=Y.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Dt.clippingPlanes=it.uniform),Ds(k,ft),Y.needsLights=ua(k),Y.lightsStateVersion=pt,Y.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Nt,Y.uniformsList=null,Nt}function Ls(k){if(k.uniformsList===null){const U=k.currentProgram.getUniforms();k.uniformsList=ur.seqWithValue(U.seq,k.uniforms)}return k.uniformsList}function Ds(k,U){const j=lt.get(k);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function ha(k,U,j,Y,z){U.isScene!==!0&&(U=Ot),C.resetTextureUnits();const st=U.fog,pt=Y.isMeshStandardMaterial?U.environment:null,ft=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ts,At=(Y.isMeshStandardMaterial?G:w).get(Y.envMap||pt),It=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Nt=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Dt=!!j.morphAttributes.position,Kt=!!j.morphAttributes.normal,ie=!!j.morphAttributes.color;let me=xn;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(me=_.toneMapping);const ne=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Jt=ne!==void 0?ne.length:0,Bt=lt.get(Y),Me=f.state.lights;if(N===!0&&(Q===!0||k!==x)){const pe=k===x&&Y.id===b;it.setState(Y,k,pe)}let Zt=!1;Y.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Me.state.version||Bt.outputColorSpace!==ft||z.isBatchedMesh&&Bt.batching===!1||!z.isBatchedMesh&&Bt.batching===!0||z.isBatchedMesh&&Bt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Bt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Bt.instancing===!1||!z.isInstancedMesh&&Bt.instancing===!0||z.isSkinnedMesh&&Bt.skinning===!1||!z.isSkinnedMesh&&Bt.skinning===!0||z.isInstancedMesh&&Bt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Bt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Bt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Bt.instancingMorph===!1&&z.morphTexture!==null||Bt.envMap!==At||Y.fog===!0&&Bt.fog!==st||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==it.numPlanes||Bt.numIntersection!==it.numIntersection)||Bt.vertexAlphas!==It||Bt.vertexTangents!==Nt||Bt.morphTargets!==Dt||Bt.morphNormals!==Kt||Bt.morphColors!==ie||Bt.toneMapping!==me||Bt.morphTargetsCount!==Jt)&&(Zt=!0):(Zt=!0,Bt.__version=Y.version);let se=Bt.currentProgram;Zt===!0&&(se=wn(Y,U,z));let re=!1,jt=!1,Ae=!1;const Qt=se.getUniforms(),Ee=Bt.uniforms;if(ht.useProgram(se.program)&&(re=!0,jt=!0,Ae=!0),Y.id!==b&&(b=Y.id,jt=!0),re||x!==k){ht.buffers.depth.getReversed()?(J.copy(k.projectionMatrix),lp(J),cp(J),Qt.setValue(I,"projectionMatrix",J)):Qt.setValue(I,"projectionMatrix",k.projectionMatrix),Qt.setValue(I,"viewMatrix",k.matrixWorldInverse);const fe=Qt.map.cameraPosition;fe!==void 0&&fe.setValue(I,_t.setFromMatrixPosition(k.matrixWorld)),mt.logarithmicDepthBuffer&&Qt.setValue(I,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Qt.setValue(I,"isOrthographic",k.isOrthographicCamera===!0),x!==k&&(x=k,jt=!0,Ae=!0)}if(z.isSkinnedMesh){Qt.setOptional(I,z,"bindMatrix"),Qt.setOptional(I,z,"bindMatrixInverse");const pe=z.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),Qt.setValue(I,"boneTexture",pe.boneTexture,C))}z.isBatchedMesh&&(Qt.setOptional(I,z,"batchingTexture"),Qt.setValue(I,"batchingTexture",z._matricesTexture,C),Qt.setOptional(I,z,"batchingIdTexture"),Qt.setValue(I,"batchingIdTexture",z._indirectTexture,C),Qt.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&Qt.setValue(I,"batchingColorTexture",z._colorsTexture,C));const Oe=j.morphAttributes;if((Oe.position!==void 0||Oe.normal!==void 0||Oe.color!==void 0)&&Rt.update(z,j,se),(jt||Bt.receiveShadow!==z.receiveShadow)&&(Bt.receiveShadow=z.receiveShadow,Qt.setValue(I,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Ee.envMap.value=At,Ee.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&U.environment!==null&&(Ee.envMapIntensity.value=U.environmentIntensity),jt&&(Qt.setValue(I,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&da(Ee,Ae),st&&Y.fog===!0&&yt.refreshFogUniforms(Ee,st),yt.refreshMaterialUniforms(Ee,Y,V,K,f.state.transmissionRenderTarget[k.id]),ur.upload(I,Ls(Bt),Ee,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ur.upload(I,Ls(Bt),Ee,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Qt.setValue(I,"center",z.center),Qt.setValue(I,"modelViewMatrix",z.modelViewMatrix),Qt.setValue(I,"normalMatrix",z.normalMatrix),Qt.setValue(I,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const pe=Y.uniformsGroups;for(let fe=0,Ze=pe.length;fe<Ze;fe++){const ze=pe[fe];B.update(ze,se),B.bind(ze,se)}}return se}function da(k,U){k.ambientLightColor.needsUpdate=U,k.lightProbe.needsUpdate=U,k.directionalLights.needsUpdate=U,k.directionalLightShadows.needsUpdate=U,k.pointLights.needsUpdate=U,k.pointLightShadows.needsUpdate=U,k.spotLights.needsUpdate=U,k.spotLightShadows.needsUpdate=U,k.rectAreaLights.needsUpdate=U,k.hemisphereLights.needsUpdate=U}function ua(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(k,U,j){lt.get(k.texture).__webglTexture=U,lt.get(k.depthTexture).__webglTexture=j;const Y=lt.get(k);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=j===void 0,Y.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,U){const j=lt.get(k);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0};const ce=I.createFramebuffer();this.setRenderTarget=function(k,U=0,j=0){T=k,A=U,S=j;let Y=!0,z=null,st=!1,pt=!1;if(k){const At=lt.get(k);if(At.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(At.__webglFramebuffer===void 0)C.setupRenderTarget(k);else if(At.__hasExternalTextures)C.rebindTextures(k,lt.get(k.texture).__webglTexture,lt.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){const Dt=k.depthTexture;if(At.__boundDepthTexture!==Dt){if(Dt!==null&&lt.has(Dt)&&(k.width!==Dt.image.width||k.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(k)}}const It=k.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(pt=!0);const Nt=lt.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?z=Nt[U][j]:z=Nt[U],st=!0):k.samples>0&&C.useMultisampledRTT(k)===!1?z=lt.get(k).__webglMultisampledFramebuffer:Array.isArray(Nt)?z=Nt[j]:z=Nt,R.copy(k.viewport),D.copy(k.scissor),L=k.scissorTest}else R.copy(nt).multiplyScalar(V).floor(),D.copy(gt).multiplyScalar(V).floor(),L=Ct;if(j!==0&&(z=ce),ht.bindFramebuffer(I.FRAMEBUFFER,z)&&Y&&ht.drawBuffers(k,z),ht.viewport(R),ht.scissor(D),ht.setScissorTest(L),st){const At=lt.get(k.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,At.__webglTexture,j)}else if(pt){const At=lt.get(k.texture),It=U;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.__webglTexture,j,It)}else if(k!==null&&j!==0){const At=lt.get(k.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,At.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(k,U,j,Y,z,st,pt){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=lt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&pt!==void 0&&(ft=ft[pt]),ft){ht.bindFramebuffer(I.FRAMEBUFFER,ft);try{const At=k.texture,It=At.format,Nt=At.type;if(!mt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=k.width-Y&&j>=0&&j<=k.height-z&&I.readPixels(U,j,Y,z,Ut.convert(It),Ut.convert(Nt),st)}finally{const At=T!==null?lt.get(T).__webglFramebuffer:null;ht.bindFramebuffer(I.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(k,U,j,Y,z,st,pt){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=lt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&pt!==void 0&&(ft=ft[pt]),ft){const At=k.texture,It=At.format,Nt=At.type;if(!mt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=k.width-Y&&j>=0&&j<=k.height-z){ht.bindFramebuffer(I.FRAMEBUFFER,ft);const Dt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Dt),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),I.readPixels(U,j,Y,z,Ut.convert(It),Ut.convert(Nt),0);const Kt=T!==null?lt.get(T).__webglFramebuffer:null;ht.bindFramebuffer(I.FRAMEBUFFER,Kt);const ie=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await op(I,ie,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Dt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(Dt),I.deleteSync(ie),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,U=null,j=0){k.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,k=arguments[1]);const Y=Math.pow(2,-j),z=Math.floor(k.image.width*Y),st=Math.floor(k.image.height*Y),pt=U!==null?U.x:0,ft=U!==null?U.y:0;C.setTexture2D(k,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,pt,ft,z,st),ht.unbindTexture()};const Xt=I.createFramebuffer(),ue=I.createFramebuffer();this.copyTextureToTexture=function(k,U,j=null,Y=null,z=0,st=null){k.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,k=arguments[1],U=arguments[2],st=arguments[3]||0,j=null),st===null&&(z!==0?(fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=z,z=0):st=0);let pt,ft,At,It,Nt,Dt,Kt,ie,me;const ne=k.isCompressedTexture?k.mipmaps[st]:k.image;if(j!==null)pt=j.max.x-j.min.x,ft=j.max.y-j.min.y,At=j.isBox3?j.max.z-j.min.z:1,It=j.min.x,Nt=j.min.y,Dt=j.isBox3?j.min.z:0;else{const Oe=Math.pow(2,-z);pt=Math.floor(ne.width*Oe),ft=Math.floor(ne.height*Oe),k.isDataArrayTexture?At=ne.depth:k.isData3DTexture?At=Math.floor(ne.depth*Oe):At=1,It=0,Nt=0,Dt=0}Y!==null?(Kt=Y.x,ie=Y.y,me=Y.z):(Kt=0,ie=0,me=0);const Jt=Ut.convert(U.format),Bt=Ut.convert(U.type);let Me;U.isData3DTexture?(C.setTexture3D(U,0),Me=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),Me=I.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),Me=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const Zt=I.getParameter(I.UNPACK_ROW_LENGTH),se=I.getParameter(I.UNPACK_IMAGE_HEIGHT),re=I.getParameter(I.UNPACK_SKIP_PIXELS),jt=I.getParameter(I.UNPACK_SKIP_ROWS),Ae=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ne.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ne.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,It),I.pixelStorei(I.UNPACK_SKIP_ROWS,Nt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Dt);const Qt=k.isDataArrayTexture||k.isData3DTexture,Ee=U.isDataArrayTexture||U.isData3DTexture;if(k.isDepthTexture){const Oe=lt.get(k),pe=lt.get(U),fe=lt.get(Oe.__renderTarget),Ze=lt.get(pe.__renderTarget);ht.bindFramebuffer(I.READ_FRAMEBUFFER,fe.__webglFramebuffer),ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let ze=0;ze<At;ze++)Qt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(k).__webglTexture,z,Dt+ze),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(U).__webglTexture,st,me+ze)),I.blitFramebuffer(It,Nt,pt,ft,Kt,ie,pt,ft,I.DEPTH_BUFFER_BIT,I.NEAREST);ht.bindFramebuffer(I.READ_FRAMEBUFFER,null),ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||k.isRenderTargetTexture||lt.has(k)){const Oe=lt.get(k),pe=lt.get(U);ht.bindFramebuffer(I.READ_FRAMEBUFFER,Xt),ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,ue);for(let fe=0;fe<At;fe++)Qt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.__webglTexture,z,Dt+fe):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Oe.__webglTexture,z),Ee?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pe.__webglTexture,st,me+fe):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pe.__webglTexture,st),z!==0?I.blitFramebuffer(It,Nt,pt,ft,Kt,ie,pt,ft,I.COLOR_BUFFER_BIT,I.NEAREST):Ee?I.copyTexSubImage3D(Me,st,Kt,ie,me+fe,It,Nt,pt,ft):I.copyTexSubImage2D(Me,st,Kt,ie,It,Nt,pt,ft);ht.bindFramebuffer(I.READ_FRAMEBUFFER,null),ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ee?k.isDataTexture||k.isData3DTexture?I.texSubImage3D(Me,st,Kt,ie,me,pt,ft,At,Jt,Bt,ne.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Me,st,Kt,ie,me,pt,ft,At,Jt,ne.data):I.texSubImage3D(Me,st,Kt,ie,me,pt,ft,At,Jt,Bt,ne):k.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,st,Kt,ie,pt,ft,Jt,Bt,ne.data):k.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,st,Kt,ie,ne.width,ne.height,Jt,ne.data):I.texSubImage2D(I.TEXTURE_2D,st,Kt,ie,pt,ft,Jt,Bt,ne);I.pixelStorei(I.UNPACK_ROW_LENGTH,Zt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,se),I.pixelStorei(I.UNPACK_SKIP_PIXELS,re),I.pixelStorei(I.UNPACK_SKIP_ROWS,jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ae),st===0&&U.generateMipmaps&&I.generateMipmap(Me),ht.unbindTexture()},this.copyTextureToTexture3D=function(k,U,j=null,Y=null,z=0){return k.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Y=arguments[1]||null,k=arguments[2],U=arguments[3],z=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,U,j,Y,z)},this.initRenderTarget=function(k){lt.get(k).__webglFramebuffer===void 0&&C.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?C.setTextureCube(k,0):k.isData3DTexture?C.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?C.setTexture2DArray(k,0):C.setTexture2D(k,0),ht.unbindTexture()},this.resetState=function(){A=0,S=0,T=null,ht.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}function Ev(s){const t=performance.now(),e=[],i=s.map(()=>[]),n=[];let a=0,r=0,o=0,l=0,c=0;for(const u of s){const h=u.u32,d=u.f32,m=h.length,v=i[u.bankIndex];let p=0,g=0;for(;p<m;){const M=h[p];if(M===4294967295||(M&3)===0){p++;continue}const y=p;let _=0,P=0,A=0,S=0,T=1/0,b=1/0,x=1/0,R=-1/0,D=-1/0,L=-1/0;const H=new Set,W=new Set;for(;p+10<=m;){const O=h[p];if(O===4294967295||(O&3)===0)break;const K=O&3,V=O>>8&3,rt=O>>17&15,et=O>>10&8191;H.add(rt),W.add(et),(O&2048)!==0&&S++,V!==0&&(K===1?P++:K===2&&A++);const nt=d[p+4],gt=-d[p+5],Ct=-d[p+6],X=d[p+7],N=-d[p+8],Q=-d[p+9];Number.isFinite(nt)&&Math.abs(nt)<1e4&&Math.abs(gt)<1e4&&Math.abs(Ct)<1e4&&(nt<T&&(T=nt),nt>R&&(R=nt),gt<b&&(b=gt),gt>D&&(D=gt),Ct<x&&(x=Ct),Ct>L&&(L=Ct)),Number.isFinite(X)&&Math.abs(X)<1e4&&Math.abs(N)<1e4&&Math.abs(Q)<1e4&&(X<T&&(T=X),X>R&&(R=X),N<b&&(b=N),N>D&&(D=N),Q<x&&(x=Q),Q>L&&(L=Q)),_++,p+=10}if(_>0&&Number.isFinite(T)){const O={bankIndex:u.bankIndex,objectIndex:g,globalId:a,dwordOffset:y,colorTableOffset:c,polyRecords:_,quadCount:P,triCount:A,minX:T,minY:b,minZ:x,maxX:R,maxY:D,maxZ:L,sizeX:R-T,sizeY:D-b,sizeZ:L-x,materialSlots:Array.from(H).sort((K,V)=>K-V),rawAttrs:Array.from(W).sort((K,V)=>K-V),isStageLike:S>_*.5,morphGroupId:null};e.push(O),v.push(O),r+=_,o+=P,l+=A,c+=Math.max(0,_-1),g++,a++}}let f=0;for(;f<v.length;){const M=v[f].polyRecords;let y=f+1;if(M>=16)for(;y<v.length&&v[y].polyRecords===M&&Math.abs(v[y].sizeX-v[f].sizeX)<.25;)y++;const _=y-f;if(_>=5){const P=n.length;for(let A=f;A<y;A++)v[A].morphGroupId=P;n.push({id:P,bankIndex:u.bankIndex,startObjectIndex:f,length:_,polyRecords:M,label:`Bank ${u.bankIndex} #${f}–#${y-1} (${_} frames × ${M} polys)`})}f=y}}return{objects:e,byBank:i,morphSequences:n,totalPolyRecords:r,totalQuads:o,totalTris:l,indexTimeMs:performance.now()-t}}function Mr(s,t,e,i){const n=s.u32,a=s.f32,r=t.polyRecords*6,o=new Float32Array(r*3),l=new Float32Array(r*3),c=new Float32Array(r*3),u=new Float32Array(r*2),h=new Float32Array(t.polyRecords*6);let d=0,m=0,v=0,p=0,g=0,f=0,M=0,y=0,_=0,P=0,A=0,S=0,T=0;const b=new ee,R=Math.max(t.sizeX,t.sizeY,t.sizeZ,.05)*.045,D=(wt,Ot,bt,zt,I,Gt,ot,mt,ht,Ft,lt)=>{o[m]=wt,o[m+1]=Ot,o[m+2]=bt,l[m]=zt,l[m+1]=I,l[m+2]=Gt,c[m]=ot,c[m+1]=mt,c[m+2]=ht,m+=3,u[v]=Ft,u[v+1]=lt,v+=2};let L=t.dwordOffset;const H=t.dwordOffset+t.polyRecords*10;let W=0;const O=!!(i!=null&&i.useTrueRomColors)&&(i==null?void 0:i.polyColorIndices)!=null&&(i==null?void 0:i.romPaletteRgb555)!=null,K=(i==null?void 0:i.polyColorIndices)??null,V=(i==null?void 0:i.romPaletteRgb555)??null,rt=t.isStageLike&&t.sizeY<.06&&t.sizeX>2;for(;L<H;){const wt=n[L],Ot=wt&3,bt=wt>>8&3,zt=a[L+1],I=-a[L+2],Gt=-a[L+3],ot=a[L+4],mt=-a[L+5],ht=-a[L+6],Ft=a[L+7],lt=-a[L+8],C=-a[L+9];if(bt===0)y=ot,_=mt,P=ht,A=Ft,S=lt,T=C,f++;else{const w=rt?-W*25e-6:0;let G,q,tt;if(O&&K&&V&&W>=1){const St=t.colorTableOffset+W-1,Rt=St<K.length?K[St]&1023:0,vt=V[Rt];G=(vt&31)/31,q=(vt>>5&31)/31,tt=(vt>>10&31)/31}else{const St=wt>>17&15,Rt=e.colors[St%e.colors.length];b.setHex(Rt),G=b.r,q=b.g,tt=b.b}const $=wt>>13&1?1:0,kt=wt>>18&1?1:0;(wt>>11&1?1:0)>.5&&M++;let dt=zt,xt=I,it=Gt;const ut=Math.hypot(dt,xt,it);if(ut>.01)dt/=ut,xt/=ut,it/=ut;else{const St=A-y,Rt=S-_,vt=T-P,Vt=Ft-y,Ut=lt-_,ae=C-P;dt=Rt*ae-vt*Ut,xt=vt*Vt-St*ae,it=St*Ut-Rt*Vt;const B=Math.hypot(dt,xt,it)||1;dt/=B,xt/=B,it/=B}if(Ot===2){D(y,_+w,P,dt,xt,it,G,q,tt,$,kt),D(A,S+w,T,dt,xt,it,G,q,tt,$,kt),D(ot,mt+w,ht,dt,xt,it,G,q,tt,$,kt),g++;const St=(y+A+ot)/3,Rt=(_+S+mt)/3+w,vt=(P+T+ht)/3;h[d++]=St,h[d++]=Rt,h[d++]=vt,h[d++]=St+dt*R,h[d++]=Rt+xt*R,h[d++]=vt+it*R}else{D(y,_+w,P,dt,xt,it,G,q,tt,$,kt),D(A,S+w,T,dt,xt,it,G,q,tt,$,kt),D(Ft,lt+w,C,dt,xt,it,G,q,tt,$,kt),D(y,_+w,P,dt,xt,it,G,q,tt,$,kt),D(Ft,lt+w,C,dt,xt,it,G,q,tt,$,kt),D(ot,mt+w,ht,dt,xt,it,G,q,tt,$,kt),p++;const St=(y+A+Ft+ot)*.25,Rt=(_+S+lt+mt)*.25+w,vt=(P+T+C+ht)*.25;h[d++]=St,h[d++]=Rt,h[d++]=vt,h[d++]=St+dt*R,h[d++]=Rt+xt*R,h[d++]=vt+it*R}bt===1?(A=ot,S=mt,T=ht):bt===2?(y=ot,_=mt,P=ht,A=Ft,S=lt,T=C):bt===3&&(y=Ft,_=lt,P=C)}W++,L+=10}const et=new ai,nt=o.subarray(0,m),gt=l.subarray(0,m),Ct=c.subarray(0,m),X=u.subarray(0,v),N=h.subarray(0,d);if(!t.isStageLike&&m>=9){const wt=(t.minX+t.maxX)*.5,Ot=(t.minY+t.maxY)*.5,bt=(t.minZ+t.maxZ)*.5;let zt=0;for(let I=0;I<m;I+=9){const Gt=(nt[I]+nt[I+3]+nt[I+6])/3-wt,ot=(nt[I+1]+nt[I+4]+nt[I+7])/3-Ot,mt=(nt[I+2]+nt[I+5]+nt[I+8])/3-bt,ht=Gt*gt[I]+ot*gt[I+1]+mt*gt[I+2];zt+=ht>=0?1:-1}if(zt<0){for(let I=0;I<m;I+=9){for(let Gt=0;Gt<3;Gt++){const ot=nt[I+3+Gt];nt[I+3+Gt]=nt[I+6+Gt],nt[I+6+Gt]=ot;const mt=Ct[I+3+Gt];Ct[I+3+Gt]=Ct[I+6+Gt],Ct[I+6+Gt]=mt}for(let Gt=0;Gt<9;Gt++)gt[I+Gt]=-gt[I+Gt]}for(let I=0;I<d;I+=6)N[I+3]=2*N[I]-N[I+3],N[I+4]=2*N[I+1]-N[I+4],N[I+5]=2*N[I+2]-N[I+5]}}et.setAttribute("position",new Re(nt,3)),et.setAttribute("normal",new Re(gt,3)),et.setAttribute("color",new Re(Ct,3)),et.setAttribute("aM1Flags",new Re(X,2)),et.computeBoundingBox(),et.computeBoundingSphere();const Q=new ai;Q.setAttribute("position",new Re(N,3));const J=et.boundingSphere??new oa(new F,1),ct=et.boundingBox??new yn,_t=p+g;return{geometry:et,drawnQuads:p,drawnTris:g,emittedTriangles:m/9,seedRecords:f,doubleSidedRatio:_t>0?M/_t:0,center:J.center.clone(),radius:Math.max(J.radius,.01),minY:ct.min.y,normalLines:Q}}function Tv(s){const t=[];let e=0;for(const i of s){const n=i.data,a=[];for(let r=0;r<512;r++){const o=r*12;if(o+12>n.length)break;let l=!0,c=!0;for(let y=0;y<12;y++){const _=n[o+y];_!==0&&(l=!1),_!==255&&(c=!1)}if(l||c)continue;const u=n[o]<<16|n[o+1]<<8|n[o+2],h=u>>22&3;let d=u&4194303;const m=n[o+3]<<8|n[o+4],v=n[o+5]<<8|n[o+6],p=v!==0?65536-v:0;if(d>=1048576&&n.length>=4194304&&(i.chipIndex===0?r>=190?d+=2097152:r>=128&&(d+=1048576):i.chipIndex===1&&(r>=175?d+=2097152:r>=111&&(d+=1048576))),d<6144||d>=n.length||p<16||p>65536)continue;const g=(h&2)!==0,f=g?Math.ceil(p*3/2):p;if(d+f>n.length)continue;let M="";for(let y=7;y<12;y++)M+=n[o+y].toString(16).padStart(2,"0");a.push({chipIndex:i.chipIndex,sampleIndex:r,startAddr:d,format:h,is12Bit:g,loopPoint:m,sampleCount:p,isLooped:m<p-16,envHex:M})}t.push(a),e+=a.length}return{byChip:t,totalSamples:e}}function wr(s,t){const e=new Float32Array(t.sampleCount),i=t.startAddr;if(t.is12Bit)for(let n=0;n<t.sampleCount;n++){const a=n>>1,r=i+a*3;let o;(n&1)===0?o=s[r]<<4|s[r+1]>>4&15:o=(s[r+1]&15)<<8|s[r+2],o>=2048&&(o-=4096),e[n]=o/2048}else for(let n=0;n<t.sampleCount;n++){const a=s[i+n],r=a>=128?a-256:a;e[n]=r/128}return e}class Av{constructor(){E(this,"ctx",null);E(this,"activeSource",null);E(this,"gainNode",null);E(this,"volume",.85);E(this,"bufferCache",new Map);E(this,"statusListeners",new Set);E(this,"voicesPlayed",0)}notifyStatus(){const t=this.isRunning()?"running":"locked";for(const e of this.statusListeners)e(t)}onStatusChange(t){return this.statusListeners.add(t),t(this.isRunning()?"running":"locked"),()=>this.statusListeners.delete(t)}isRunning(){return this.ctx!==null&&this.ctx.state==="running"}getState(){return this.ctx?this.ctx.state:"uninitialized"}getVoicesPlayed(){return this.voicesPlayed}getContext(){return this.ctx}getVolume(){return this.volume}createContextIfNeeded(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.gainNode=this.ctx.createGain(),this.gainNode.gain.value=this.volume,this.gainNode.connect(this.ctx.destination),this.ctx.onstatechange=()=>this.notifyStatus()}return this.ctx}unlock(){try{const t=this.createContextIfNeeded();if(t.state==="running")return this.notifyStatus(),Promise.resolve(!0);try{const e=t.createBuffer(1,1,22050),i=t.createBufferSource();i.buffer=e,i.connect(t.destination),i.start(0)}catch{}return t.resume().then(()=>(this.notifyStatus(),t.state==="running")).catch(()=>(this.notifyStatus(),!1))}catch{return Promise.resolve(!1)}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.gainNode&&this.ctx&&this.gainNode.gain.setValueAtTime(this.volume,this.ctx.currentTime)}stop(){if(this.activeSource){try{this.activeSource.stop(),this.activeSource.disconnect()}catch{}this.activeSource=null}}clearCache(){this.bufferCache.clear()}getOrDecodeBuffer(t,e,i,n){const a=`${i.chipIndex}:${i.sampleIndex}:${n}`,r=this.bufferCache.get(a);if(r)return{buffer:r};const o=wr(e,i),l=t.createBuffer(1,o.length,n);return l.getChannelData(0).set(o),this.bufferCache.set(a,l),{buffer:l,pcm:o}}playSample(t,e,i=32e3,n=!1,a=0){const r=wr(t,e),o=this.createContextIfNeeded();this.stop();const l=()=>{const c=o.createBuffer(1,r.length,i);c.getChannelData(0).set(r);const u=o.createBufferSource();u.buffer=c,u.playbackRate.value=Math.pow(2,a/12),n&&e.loopPoint<e.sampleCount-2&&(u.loop=!0,u.loopStart=e.loopPoint/i,u.loopEnd=e.sampleCount/i),u.connect(this.gainNode),u.start(),this.voicesPlayed++,this.activeSource=u,u.onended=()=>{this.activeSource===u&&(this.activeSource=null)}};return o.state==="running"?l():o.resume().then(()=>{this.notifyStatus(),o.state==="running"&&l()}),r}triggerOneShot(t,e,i=32e3,n=1,a=0){if(!this.ctx||!this.gainNode)return!1;const r=this.ctx,o=this.gainNode,l=()=>{try{const{buffer:u}=this.getOrDecodeBuffer(r,t,e,i),h=r.createBufferSource();if(h.buffer=u,a!==0&&(h.playbackRate.value=Math.pow(2,a/12)),n!==1){const d=r.createGain();d.gain.value=n,h.connect(d),d.connect(o)}else h.connect(o);h.start(),this.voicesPlayed++}catch{}};if(r.state==="running")return l(),!0;const c=performance.now();return r.resume().then(()=>{this.notifyStatus(),r.state==="running"&&performance.now()-c<180&&l()}).catch(()=>{}),!1}}const Pv={15:"BGM #15 — Stage 1: Jacky (Beach)",3:"BGM #03 — Stage 2: Jeffry (Canyon)",16:"BGM #16 — Stage 3: Sarah (City)",10:"BGM #10 — Stage 4: Kage (Wetland)",9:"BGM #09 — Stage 5: Pai (Lake)",14:"BGM #14 — Stage 6: Wolf (Sunset)",5:"BGM #05 — Stage 7: Lau (Desert)",4:"BGM #04 — Stage 8: Akira (Dawn)",13:"BGM #13 — Final: Dural Stage",1:"BGM #01 — Fighter Select (キャラ選択)",6:"BGM #06 — Opening / Advertize Candidate",11:"BGM #11 — Name Entry",19:"BGM #19 — Advertize / Ending"},Rv=2304*4/8e6,ho=44100;function $c(s){const t=s>>4&15;return t===0||t===8?0:t<=7?t/7*.85:-((16-t)/7)*.85}function Zc(s){const t=s&127;return t===0?0:Math.min(255,(t<<1)+1)}class Cv{constructor(){E(this,"rom",null);E(this,"dv",null);E(this,"pcm0Rom",null);E(this,"pcm0ByIdx",new Map);E(this,"bufferCache",new Map);E(this,"tracks",[]);E(this,"ctx",null);E(this,"bgmGain",null);E(this,"bgmLowShelf",null);E(this,"bgmComp",null);E(this,"volume",1);E(this,"enabled",!0);E(this,"playing",!1);E(this,"paused",!1);E(this,"loopTrack",!0);E(this,"currentTrack",null);E(this,"chunkIndex",0);E(this,"chunkEvents",[]);E(this,"eventCursor",0);E(this,"nextTickTime",0);E(this,"currentTick",0);E(this,"currentPreset",0);E(this,"masterVol255",241);E(this,"timerId",null);E(this,"notesTriggered",0);E(this,"chProg",new Uint8Array(16));E(this,"chVol255",new Uint8Array(16).fill(255));E(this,"chTranspose",new Int8Array(16));E(this,"chPan",new Float32Array(16));E(this,"chPitchBendSemis",new Float32Array(16));E(this,"chPbRangeSemis",new Float32Array(16).fill(2));E(this,"activeVoices",[]);E(this,"chunkCache",new Map)}loadFromRom(t,e){if(this.stop(),this.bufferCache.clear(),this.chunkCache.clear(),this.tracks=[],!t.soundCpuRom||!t.multiPcmBanks[0])return;this.rom=t.soundCpuRom,this.dv=new DataView(this.rom.buffer,this.rom.byteOffset,this.rom.byteLength),this.pcm0Rom=t.multiPcmBanks[0].data,this.pcm0ByIdx.clear();for(const r of e.byChip[0]??[])this.pcm0ByIdx.set(r.sampleIndex,r);const i=new Set,n=[4,15,3,16,10,9,14,5,13,1,6,11,19],a=new Map;for(let r=1;r<21;r++){const o=this.dv.getUint32(7132+r*4,!1);if(o<9216||o>=12288||i.has(o)||this.rom[o]!==16||this.rom[o+1]!==16||this.rom[o+2]!==16||this.rom[o+3]!==16)continue;i.add(o);const l=[];let c=o+4;for(;c+4<=12288;){const m=this.dv.getUint32(c,!1);if(m===4294967295)break;(m>=32768&&m<131072||m>=524288&&m<655360)&&l.push(m),c+=4}if(l.length===0)continue;const u=this.decodeChunk(l[0]);if(!u||u.events.length<15)continue;let h=0;const d=new Set(l);for(const m of d){const v=this.decodeChunk(m);if(v)for(const p of v.events)p.type==="noteOn"&&p.ch!==14&&h++}h<300||a.set(r,{slotId:r,label:Pv[r]??`BGM #${String(r).padStart(2,"0")}`,bpm:136,bank:u.initialPreset,chunkAddrs:l,noteCount:h})}for(const r of n){const o=a.get(r);o&&(this.tracks.push(o),a.delete(r))}for(const r of a.values())this.tracks.push(r)}map68kOffset(t){return t<131072?t:t>=524288&&t<655360?131072+(t-524288):-1}decodeChunk(t){const e=this.chunkCache.get(t);if(e)return e;if(!this.rom)return null;const i=this.map68kOffset(t);if(i<0||i>=this.rom.length-4)return null;const n=this.rom;let a=i,r=0,o=0,l=120,c=0,u=!1;const h=[],d=()=>{let p=0;for(let g=0;g<4&&a<n.length;g++){const f=n[a++];if(p=p<<7|f&127,(f&128)===0)break}return p},m=i<131072?131072:n.length;for(;a<m-2;){const p=n[a];if(p===255){if(n[a+1]===47)break;a+=2;continue}let g;(p&128)!==0?(g=p,a++,r=g):g=r;const f=g&240,M=g&15;if(f===192){const y=n[a++];h.push({tick:o,type:"prog",ch:M,d1:y&127,d2:0}),(y&128)===0&&(o+=d())}else if(f===208)(n[a++]&128)===0&&(o+=d());else if(f===128){const y=n[a++];h.push({tick:o,type:"noteOff",ch:M,d1:y&127,d2:0}),(y&128)===0&&(o+=d())}else if(f===144||f===160||f===176||f===224){const y=n[a++],_=n[a++],P=_&127;f===144?h.push({tick:o,type:P>0?"noteOn":"noteOff",ch:M,d1:y&127,d2:P}):f===176?y===16?(u||(l=P,u=!0),h.push({tick:o,type:"masterVol",ch:M,d1:P,d2:0})):y===32?(c=P&7,h.push({tick:o,type:"preset",ch:M,d1:P&7,d2:0})):y===7?h.push({tick:o,type:"vol",ch:M,d1:P,d2:0}):y===10&&h.push({tick:o,type:"pan",ch:M,d1:P,d2:0}):f===224&&h.push({tick:o,type:"pitch",ch:M,d1:y&127,d2:P}),(_&128)===0&&(o+=d())}else a++}const v={events:h,totalTicks:o,initialMasterVol:l,initialPreset:c};return this.chunkCache.set(t,v),v}applyHardwarePreset(t){if(this.currentPreset=t&7,!this.rom||!this.dv)return;this.chProg.fill(0),this.chVol255.fill(255),this.chTranspose.fill(12),this.chPan.fill(0),this.chPitchBendSemis.fill(0),this.chPbRangeSemis.fill(2),this.chProg[15]=240;const e=this.dv.getUint32(17102+(t&127)*4,!1);if(!(e<16896||e+80>this.rom.length))for(let i=0;i<8;i++){const n=e+i*10;if((this.rom[n]&128)===0)continue;const r=this.rom[n+1]&15,o=this.rom[n+2],l=this.rom[n+3],c=this.rom[n+4],u=c>=128?c-256:c,h=this.rom[n+7],d=this.rom[n+9]&15;this.chVol255[r]=o,this.chProg[r]=l,this.chTranspose[r]=u,this.chPan[r]=$c(h);const m=[1,2,3,4,1,2,3,4,1,2,3,12];this.chPbRangeSemis[r]=m[d]??2}}setEnabled(t,e){this.enabled=t,t?e&&this.currentTrack&&!this.playing&&this.playTrack(this.currentTrack.slotId,e):this.stop()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.bgmGain&&this.ctx&&this.bgmGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.02)}isPlaying(){return this.playing&&!this.paused}isPaused(){return this.paused}pause(){!this.playing||this.paused||(this.paused=!0,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null),this.ctx&&this.ctx.state==="running"&&this.ctx.suspend())}resume(t){if(!this.paused)return;this.paused=!1;const e=t??this.ctx;e&&(this.ctx=e,e.state==="suspended"&&e.resume()),this.playing&&this.currentTrack&&this.timerId===null&&(this.timerId=window.setInterval(()=>this.schedulerTick(),25),this.schedulerTick())}getCurrentSlotId(){var t,e;return((t=this.currentTrack)==null?void 0:t.slotId)??((e=this.tracks[0])==null?void 0:e.slotId)??10}getCurrentPreset(){return this.currentPreset}getNotesTriggered(){return this.notesTriggered}stop(){var t;this.playing=!1,this.paused=!1,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null);for(const e of this.activeVoices)try{e.src.stop(),e.src.disconnect(),e.gain.disconnect(),(t=e.panner)==null||t.disconnect()}catch{}this.activeVoices=[]}playTrack(t,e,i=!0){const n=this.tracks.find(a=>a.slotId===t)??this.tracks[0];if(n){if(this.currentTrack=n,this.loopTrack=i,!this.enabled||!e||e.state!=="running"){this.playing=!1;return}if(this.stop(),this.ctx!==e&&(this.bufferCache.clear(),this.bgmGain=null,this.bgmLowShelf=null,this.bgmComp=null),this.ctx=e,this.bgmGain)this.bgmGain.gain.setValueAtTime(this.volume,e.currentTime);else{this.bgmGain=e.createGain(),this.bgmGain.gain.value=this.volume;let a=this.bgmGain;typeof e.createBiquadFilter=="function"&&(this.bgmLowShelf=e.createBiquadFilter(),this.bgmLowShelf.type="lowshelf",this.bgmLowShelf.frequency.value=145,this.bgmLowShelf.gain.value=4.5,a.connect(this.bgmLowShelf),a=this.bgmLowShelf),typeof e.createDynamicsCompressor=="function"?(this.bgmComp=e.createDynamicsCompressor(),this.bgmComp.threshold.value=-4.5,this.bgmComp.knee.value=8,this.bgmComp.ratio.value=2.5,this.bgmComp.attack.value=.012,this.bgmComp.release.value=.09,a.connect(this.bgmComp),this.bgmComp.connect(e.destination)):a.connect(e.destination)}this.masterVol255=241,this.applyHardwarePreset(n.bank),this.chunkIndex=0,this.paused=!1,this.loadCurrentChunk(e.currentTime+.04),this.playing=!0,this.timerId=window.setInterval(()=>this.schedulerTick(),25),this.schedulerTick()}}loadCurrentChunk(t){if(!this.currentTrack)return;const e=this.currentTrack.chunkAddrs[this.chunkIndex],i=this.decodeChunk(e);this.chunkEvents=i?i.events:[],this.eventCursor=0,this.currentTick=0,this.nextTickTime=t}schedulerTick(){if(!this.playing||this.paused||!this.ctx||!this.currentTrack)return;if(this.ctx.state==="suspended"){this.ctx.resume();return}if(this.ctx.state!=="running")return;const t=this.ctx.currentTime;this.nextTickTime<t-.25&&(this.nextTickTime=t+.02);const e=t+.14;let i=0;for(;this.nextTickTime<=e&&i<256;){if(i++,this.eventCursor>=this.chunkEvents.length){if(this.chunkIndex++,this.chunkIndex>=this.currentTrack.chunkAddrs.length){if(!this.loopTrack){this.playing=!1,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null);return}this.chunkIndex=this.currentTrack.chunkAddrs.length>2?1:0}if(this.loadCurrentChunk(Math.max(this.nextTickTime,t+.01)),this.chunkEvents.length===0)break}const n=this.chunkEvents[this.eventCursor],a=Math.max(0,n.tick-this.currentTick),r=Math.min(a,1536);if(r>0&&(this.nextTickTime+=r*Rv,this.currentTick=n.tick,this.nextTickTime>e))break;this.eventCursor++;try{this.dispatchEvent(n,Math.max(this.nextTickTime,t))}catch{}}}getSampleBuffer(t){if(!this.ctx||!this.pcm0Rom)return null;const e=this.pcm0ByIdx.get(t);if(!e)return null;let i=this.bufferCache.get(t);if(!i){const n=wr(this.pcm0Rom,e);i=this.ctx.createBuffer(1,n.length,ho),i.getChannelData(0).set(n),this.bufferCache.set(t,i)}return{buffer:i,meta:e}}resolveInstrumentZone(t,e,i){if(!this.rom||!this.dv)return null;const n=this.dv.getUint32(20476+(e&127)*4,!1);if(n<20480||n>=24576)return null;const a=i+this.chTranspose[t]&127;let r=n+1;for(let o=0;o<24&&r+4<=this.rom.length;o++){const l=this.rom[r],c=this.rom[r+1],u=this.rom[r+2]>=128?this.rom[r+2]-256:this.rom[r+2],h=this.rom[r+3]>=128?this.rom[r+3]-256:this.rom[r+3];if(a<l||l>=127){const d=a+h&127,m=this.rom[20040+d],v=m>>4&15,p=v>=8?v-16:v,g=m&15,f=Math.max(.04,Math.min(16,Math.pow(2,p+(g+u/16)/12)));return{sampleIdx:c,rate:f}}r+=4}return null}resolveDrumNote(t,e){if(!this.rom||!this.dv)return null;const i=this.chProg[t],n=i>=240?i-240&3:0,a=this.dv.getUint32(21932+n*4,!1);if(a<21760||a>=28672)return null;const r=a+(e&127)*4;if(r+4>this.rom.length)return null;const o=this.rom[r],l=this.rom[r+1],c=this.rom[r+2],u=this.rom[r+3];if(o===255||u===0||u===255)return null;const h=l>>4&15,d=h>=8?h-16:h,m=l&15,v=Math.max(.15,Math.min(8,Math.pow(2,d)*(1+m/16))),p=o===128?this.chPan[t]:$c(o),g=Math.max(.14,c*.068);return{sampleIdx:u,rate:v,pan:p,gateSec:g}}computeHardwareGain(t,e,i){const n=this.chVol255[t]*this.masterVol255>>8,r=(~(e*n>>8)&255)>>1,o=Math.pow(10,-.375*r/20),l=!i&&(t===0||this.chTranspose[t]>=36);return i?o*.92:l?o*.74:o*.37}dispatchEvent(t,e){switch(t.type){case"masterVol":{this.masterVol255=Zc(t.d1);break}case"preset":{this.applyHardwarePreset(t.d1);break}case"prog":{t.ch!==14&&(this.chProg[t.ch]=t.d1);break}case"vol":{this.chVol255[t.ch]=Zc(t.d1);for(const i of this.activeVoices)if(i.ch===t.ch&&!i.isDrum){const n=this.computeHardwareGain(i.ch,i.velLut,!1);try{i.gain.gain.setTargetAtTime(Math.max(1e-4,n),e,.015)}catch{}}break}case"pan":{const i=Math.max(-.88,Math.min(.88,(t.d1-64)/64));this.chPan[t.ch]=i;for(const n of this.activeVoices)if(n.ch===t.ch&&n.panner)try{n.panner.pan.setTargetAtTime(i,e,.015)}catch{}break}case"pitch":{const n=((t.d2<<7|t.d1)-8192)/8192*this.chPbRangeSemis[t.ch];this.chPitchBendSemis[t.ch]=n;const a=Math.pow(2,n/12);for(const r of this.activeVoices)if(r.ch===t.ch&&!r.isDrum)try{r.src.playbackRate.setTargetAtTime(Math.max(.04,Math.min(16,r.baseRate*a)),e,.006)}catch{}break}case"noteOff":t.ch!==14&&this.releaseVoice(t.ch,t.d1,e);break;case"noteOn":t.ch!==14&&this.triggerVoice(t.ch,t.d1,t.d2,e);break}}releaseVoice(t,e,i){if(this.ctx)for(let n=this.activeVoices.length-1;n>=0;n--){const a=this.activeVoices[n];if(a.ch===t&&a.note===e){try{a.gain.gain.cancelScheduledValues(i),a.gain.gain.setTargetAtTime(1e-4,i,.032),a.src.stop(i+.14)}catch{}this.activeVoices.splice(n,1)}}}triggerVoice(t,e,i,n){if(!this.ctx||!this.bgmGain||!this.rom)return;const a=t===15||this.chProg[t]>=240;let r=0,o=1,l=this.chPan[t],c=0;if(a){const M=this.resolveDrumNote(t,e);if(!M)return;r=M.sampleIdx,o=M.rate,l=M.pan,c=M.gateSec}else{const M=this.resolveInstrumentZone(t,this.chProg[t],e);if(!M)return;r=M.sampleIdx,o=M.rate}const u=this.getSampleBuffer(r);if(!u)return;if(this.activeVoices.length>=32){const M=this.activeVoices.findIndex(_=>_.isDrum),y=this.activeVoices.splice(M>=0?M:0,1)[0];if(y)try{y.src.stop(n)}catch{}}const h=this.ctx.createBufferSource();h.buffer=u.buffer;const d=a?1:Math.pow(2,this.chPitchBendSemis[t]/12);h.playbackRate.setValueAtTime(Math.max(.04,Math.min(16,o*d)),n),!a&&u.meta.isLooped&&u.meta.loopPoint<u.meta.sampleCount-8&&(h.loop=!0,h.loopStart=u.meta.loopPoint/ho,h.loopEnd=u.meta.sampleCount/ho);const m=this.rom[20220+(i&127)],v=this.computeHardwareGain(t,m,a),p=this.ctx.createGain();p.gain.setValueAtTime(Math.max(1e-4,v),n);let g=null;typeof this.ctx.createStereoPanner=="function"?(g=this.ctx.createStereoPanner(),g.pan.setValueAtTime(Math.max(-.88,Math.min(.88,l)),n),h.connect(p),p.connect(g),g.connect(this.bgmGain)):(h.connect(p),p.connect(this.bgmGain)),h.start(n),h.loop?(p.gain.setTargetAtTime(1e-4,n+8,.4),h.stop(n+10)):a&&c>0&&u.buffer.duration/Math.max(.15,o)>c+.08&&(p.gain.setTargetAtTime(1e-4,n+c,.045),h.stop(n+c+.18)),this.notesTriggered++;const f={src:h,gain:p,panner:g,ch:t,note:e,baseRate:o,velLut:m,isDrum:a,startedAt:n};this.activeVoices.push(f),h.onended=()=>{const M=this.activeVoices.indexOf(f);M!==-1&&this.activeVoices.splice(M,1)}}}const ni=43,Hs=Math.PI*2/65536;function Iv(s){return s=s-(s>>>1&1431655765),s=(s&858993459)+(s>>>2&858993459),(s+(s>>>4)&252645135)*16843009>>>24}function Lv(s,t,e){let i=0,n=-1;for(let a=0;a<e;a++){const r=s[t+a];if(r!==0){i+=Iv(r);const o=31-Math.clz32(r);n=a*8+o}}return{pop:i,maxBit:n}}function Dv(s,t,e){return(s[t+(e>>3)]>>(e&7)&1)!==0}function Fv(s,t,e,i,n){const a=n-i;if(a<ni)return null;const r=s===1?4:2;let o=0,l=0,c=0,u=0,h=0,d=0;for(let b=0;b<ni;b++){const x=e[i+b];x>o&&(o=x),x>1&&l++,b<3?x===0?c++:h+=x:x===0?u++:d+=x}if(o===0&&c+u===ni)return null;let m=-1,v=0;const p=Math.min(255,Math.max(o+1,200));for(let b=Math.max(1,o);b<=p;b++){const x=b+7>>3,R=ni+l*x+(h+c*b)*r+(d+u*b)*2;if(R===a||R+1===a){let D=!0,L=i+ni;for(let H=0;H<ni;H++){const W=e[i+H];if(W>1){const O=Lv(e,L,x);if(O.pop!==W||O.maxBit>=b){D=!1;break}L+=x}}if(D){m=b,v=x;break}}}if(m<=0)return null;const g=new Int32Array(ni).fill(-1);let f=i+ni;for(let b=0;b<ni;b++)e[i+b]>1&&(g[b]=f,f+=v);const M=new DataView(e.buffer,e.byteOffset,e.byteLength),y=new Float32Array(ni*m),_=new Float32Array(m),P=new Int32Array(m);for(let b=0;b<ni;b++){const x=e[i+b],R=b<3&&s===1,D=b<3&&s===2,L=R?4:2,H=b*m,W=O=>{if(R)return M.getFloat32(O,!0);const K=M.getInt16(O,!0);return D?K/5e3:K};if(x===0){for(let O=0;O<m;O++){const K=W(f+O*L);y[H+O]=b>=3?K*Hs:K}f+=m*L}else if(x===1){const O=W(f),K=b>=3?O*Hs:O;for(let V=0;V<m;V++)y[H+V]=K;f+=L}else{const O=g[b];let K=0;for(let et=0;et<m;et++)Dv(e,O,et)&&(P[K]=et,_[K]=W(f+K*L),K++);if(f+=x*L,K===0)continue;const V=_[0];for(let et=0;et<=P[0];et++)y[H+et]=b>=3?V*Hs:V;for(let et=0;et<K-1;et++){const nt=P[et],gt=P[et+1],Ct=_[et];let N=_[et+1]-Ct;b>=3&&(N>32768?N-=65536:N<-32768&&(N+=65536));const Q=gt-nt;for(let J=nt;J<=gt;J++){const ct=Ct+N*((J-nt)/Q);y[H+J]=b>=3?ct*Hs:ct}}const rt=_[K-1];for(let et=P[K-1];et<m;et++)y[H+et]=b>=3?rt*Hs:rt}}let A=1/0,S=-1/0;for(let b=0;b<m;b++){const x=y[m+b];x<A&&(A=x),x>S&&(S=x)}const T=y[2*m+(m-1)]-y[2*m];return{bank:s,id:t,frameCount:m,channels:y,rootYMin:A,rootYMax:S,rootZDelta:T}}function Qc(s,t,e){const i=new Map;if(!t||t.byteLength<64)return i;const n=new DataView(t.buffer,t.byteOffset,t.byteLength),a=n.getUint32(0,!0);if(a<=e||a>=e+t.byteLength)return i;const r=a-e>>>2,o=new Uint32Array(r),l=new Set;for(let h=0;h<r;h++){const d=n.getUint32(h*4,!0);o[h]=d,d>=e&&d<e+t.byteLength&&l.add(d)}const c=Array.from(l).sort((h,d)=>h-d),u=new Map;for(let h=0;h<c.length-1;h++)u.set(c[h],c[h+1]);for(let h=0;h<r;h++){const d=o[h],m=u.get(d);if(m===void 0||m<=d)continue;const v=Fv(s,h,t,d-e,m-e);v&&i.set(h,v)}return i}function Bv(s){const t=performance.now(),e=Qc(1,s.motionBank1,1048576),i=Qc(2,s.motionBank2,2097152),n=s.motionBank1,a=s.motionBank2;if(n&&a&&n.byteLength>=64&&a.byteLength>=64){const r=new DataView(n.buffer,n.byteOffset,n.byteLength),o=new DataView(a.buffer,a.byteOffset,a.byteLength),l=r.getUint32(0,!0),c=o.getUint32(0,!0);if(l>1048576&&l<1048576+n.byteLength&&c>2097152&&c<2097152+a.byteLength){const u=l-1048576>>>2,h=c-2097152>>>2,d=new Map;for(let m=0;m<u;m++){const v=e.get(m);v&&d.set(r.getUint32(m*4,!0),v)}for(let m=0;m<h;m++){if(i.has(m))continue;const v=o.getUint32(m*4,!0);if(v>=1048576&&v<2097152){const p=d.get(v);p&&i.set(m,{...p,bank:2,id:m})}}}}return{bank1:e,bank2:i,totalDecoded:e.size+i.size,decodeTimeMs:performance.now()-t}}const Ne=new Ve,ns=new Ve,ji=new Ce,ss=new Ce;function yi(s,t,e,i,n,a,r,o){const l=s[e*t+i],c=s[(e+1)*t+i],u=s[(e+2)*t+i];if(a<=1e-4||i===n){o[e]=l,o[e+1]=c,o[e+2]=u;return}const h=s[e*t+n],d=s[(e+1)*t+n],m=s[(e+2)*t+n];r==="YXZ"?(Ne.set(l,c,u,"YXZ"),ns.set(h,d,m,"YXZ"),ji.setFromEuler(Ne),ss.setFromEuler(ns),ji.slerp(ss,a),Ne.setFromQuaternion(ji,"YXZ"),o[e]=Ne.x,o[e+1]=Ne.y,o[e+2]=Ne.z):r==="XZY"?(Ne.set(l,c,-u,"XZY"),ns.set(h,d,-m,"XZY"),ji.setFromEuler(Ne),ss.setFromEuler(ns),ji.slerp(ss,a),Ne.setFromQuaternion(ji,"XZY"),o[e]=Ne.x,o[e+1]=Ne.y,o[e+2]=-Ne.z):(Ne.set(l,-u,c,"XYZ"),ns.set(h,-m,d,"XYZ"),ji.setFromEuler(Ne),ss.setFromEuler(ns),ji.slerp(ss,a),Ne.setFromQuaternion(ji,"XYZ"),o[e]=Ne.x,o[e+1]=Ne.z,o[e+2]=-Ne.y)}function Na(s,t,e){let i=t-s;return i>Math.PI?i-=Math.PI*2:i<-Math.PI&&(i+=Math.PI*2),s+i*e}function Cd(s,t,e,i){const n=s.frameCount,a=s.channels;if(n<=1){for(let u=0;u<ni;u++)i[u]=a[u*n];return}let r=t;e?r=(r%n+n)%n:r=Math.max(0,Math.min(n-1.0001,r));const o=Math.floor(r),l=e?(o+1)%n:Math.min(n-1,o+1),c=r-o;for(let u=0;u<3;u++){const h=u*n;i[u]=a[h+o]+(a[h+l]-a[h+o])*c}yi(a,n,3,o,l,c,"YXZ",i),yi(a,n,6,o,l,c,"XZY",i),yi(a,n,9,o,l,c,"XZY",i),yi(a,n,12,o,l,c,"XZY",i),i[15]=Na(a[15*n+o],a[15*n+l],c),yi(a,n,16,o,l,c,"XZY",i),yi(a,n,19,o,l,c,"XZY",i),i[22]=Na(a[22*n+o],a[22*n+l],c),yi(a,n,23,o,l,c,"XZY",i),yi(a,n,26,o,l,c,"XZY",i),yi(a,n,29,o,l,c,"XZY",i),i[32]=Na(a[32*n+o],a[32*n+l],c),yi(a,n,33,o,l,c,"XZY",i),yi(a,n,36,o,l,c,"XZY",i),i[39]=Na(a[39*n+o],a[39*n+l],c),yi(a,n,40,o,l,c,"XZY",i)}const $t={idle:18,walkFwd:30,walkBack:32,dashFwd:129,backstep:130,crouch:19,guardHigh:21,guardLow:24,jump:11,p1:0,p3:22,k:1,jp:123,jk:12,hitHigh:54,hitLow:56,juggle:26,knockdown:117,getup:27,ringout:72},Ov=[{bank:1,id:18,label:"B1 #18 — Idle Fighting Stance (30f)"},{bank:1,id:0,label:"B1 #0 — Standing Jab P (12f)"},{bank:1,id:1,label:"B1 #1 — High Side Kick K (25f)"},{bank:1,id:2,label:"B1 #2 — Forward Stepping Punch (16f)"},{bank:1,id:3,label:"B1 #3 — Forward Stepping Kick (25f)"},{bank:1,id:5,label:"B1 #5 — Spinning / Back Kick (25f)"},{bank:1,id:6,label:"B1 #6 — Crouching Low Punch (14f)"},{bank:1,id:7,label:"B1 #7 — Crouching Low Sweep (25f)"},{bank:1,id:8,label:"B1 #8 — Heavy Rising Strike (33f)"},{bank:1,id:10,label:"B1 #10 — Forward Dash (25f)"},{bank:1,id:11,label:"B1 #11 — VF1 High Jump 2.11m (40f)"},{bank:1,id:19,label:"B1 #19 — Crouching Stance (30f)"},{bank:1,id:26,label:"B1 #26 — Knockdown Launch Back (30f)"},{bank:1,id:27,label:"B1 #27 — Knockdown Get-Up (30f)"},{bank:1,id:30,label:"B1 #30 — Walk Forward (16f)"},{bank:1,id:32,label:"B1 #32 — Walk Backward (16f)"},{bank:1,id:36,label:"B1 #36 — Shoulder Throw (40f)"},{bank:1,id:21,label:"B1 #21 — Standing High Guard (5f)"},{bank:1,id:72,label:"B1 #72 — Ring-Out Fall Tumble (25f)"},{bank:1,id:106,label:"B1 #106 — Upright Victory Pose (90f)"},{bank:1,id:179,label:"B1 #179 — Victory Martial Arts Kata (90f)"}],qi=16515072,as=2097152,Uv=16592527,Nv={lau:0,jacky:1,kage:2,"siba-unused":3,wolf:4,sarah:6,pai:7,jeffry:8,akira:11,"lau-2p":12,"jacky-2p":13,"kage-2p":14,"wolf-2p":16,"sarah-2p":17,"pai-2p":18,"jeffry-2p":19,"akira-2p":22};function Gv(s,t,e){const i=Nv[e];if(i===void 0)return null;const n=s.mainCpuRom,a=s.motionBank2;if(!n||!a)return null;const r=new DataView(n.buffer,n.byteOffset,n.byteLength),o=new DataView(a.buffer,a.byteOffset,a.byteLength),l=qi+n.byteLength,c=as+a.byteLength,u=M=>M>=qi&&M+4<=l?r.getUint32(M-qi,!0):M>=as&&M+4<=c?o.getUint32(M-as,!0):0,h=M=>M>=qi&&M<l?n[M-qi]:M>=as&&M<c?a[M-as]:0,d=u(Uv+i*4);if(d<qi||d>=l)return null;const m=u(d+114);if(m<qi||m>=l)return null;const v=M=>{const y=M>>>20&3,_=M&1048575,P=t.byBank[y];if(!P)return null;let A=0,S=P.length-1;for(;A<=S;){const T=A+S>>>1,b=P[T].dwordOffset-_;if(Math.abs(b)<=6)return{bankIdx:y,meta:P[T]};b<0?A=T+1:S=T-1}return null},p=[];let g=0;for(let M=0;M<9;M++){const y=u(m+M*4);if(!y||y<qi||y>=l){p.push(null);continue}const _=M<4?1:M<8?17:49,P=[];for(let A=0;A<_;A++){const S=u(y+A*4);if(S<as||S+12>c)break;const T=u(S+8),b=v(T);if(!b)break;P.push(b)}P.length>0?(p.push(P),g++):p.push(null)}if(g<4)return null;const f=new Map;for(let M=1;M<=7;M++){const y=u(m+32+M*4);if(y<qi||y+2>=l)continue;const _=h(y);if(_===0||_>64)continue;const P=[];let A=y+1;for(let S=0;S<12&&A<l;S++){const T=h(A);if(T>=128||T>=9)break;const b=new Uint8Array(_);for(let x=0;x<_&&A+1+x<l;x++)b[x]=h(A+1+x);P.push({partIdx:T,frames:b}),A+=1+_}P.length>0&&f.set(M,{id:M,length:_,tracks:P})}return{fighterId:e,slot:i,parts:p,scripts:f}}function zv(s,t,e,i){const n=new he;n.name="v60-face-rig",n.visible=!0,t&&(t.visible=!1),e.add(n);const a={def:s,staticHead:t,faceRoot:n,buildMesh:i,partHolders:Array.from({length:9},()=>new Map),activeVariants:new Int16Array(9).fill(-1),partFrameIdx:new Uint8Array(9),exprCmd:0,exprFrame30:0,stepAccum30:0,lastModeKey:"",victoryHoldSec:0,isFaceActive:!0};return Id(a),a}function Hv(s,t){const e=s.replace(/-2p$/,""),i=t===0;return e==="akira"&&i?{triggerFrame60:80,exprId:1}:(e==="pai"||e==="jeffry")&&i?{triggerFrame60:50,exprId:1}:{triggerFrame60:50,exprId:5}}function Vv(s,t,e){const i=s.def.parts[t];if(!i||i.length===0)return;const n=Math.max(0,Math.min(i.length-1,e)),a=s.activeVariants[t];if(a===n)return;const r=s.partHolders[t];if(a>=0){const l=r.get(a);l&&(l.visible=!1)}let o=r.get(n);if(!o){const l=i[n];o=s.buildMesh(l.bankIdx,l.meta),s.faceRoot.add(o),r.set(n,o)}o.visible=!0,s.activeVariants[t]=n}function Jc(s,t){s.isFaceActive!==t&&(s.isFaceActive=t,s.faceRoot.visible=t,s.staticHead&&(s.staticHead.visible=!t))}function Id(s){for(let t=0;t<9;t++)s.def.parts[t]&&Vv(s,t,s.partFrameIdx[t])}function Nl(s,t,e,i,n,a=!1){if(a){Jc(s,!1);return}if(t==="victory"){const l=Hv(s.def.fighterId,i),c=`vic:${i}`;if(s.lastModeKey!==c&&e<l.triggerFrame60&&(s.lastModeKey=c,s.exprCmd=0,s.exprFrame30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0)),e>=l.triggerFrame60&&s.lastModeKey!==`${c}:fired`&&(s.lastModeKey=`${c}:fired`,s.exprCmd=l.exprId,s.exprFrame30=0,s.stepAccum30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0)),(s.exprCmd&128)!==0){const u=s.exprCmd&127;u>0&&(u&1)===1&&(s.victoryHoldSec+=n,s.victoryHoldSec>=1.25&&s.def.scripts.has(u+1)&&(s.exprCmd=u+1,s.exprFrame30=0,s.victoryHoldSec=0))}}else if(t==="hitstun"||t==="juggle"||t==="ko")s.lastModeKey!=="pain"&&(s.lastModeKey="pain",s.exprCmd=3,s.exprFrame30=0,s.stepAccum30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0));else if(s.lastModeKey!=="neutral"){s.lastModeKey="neutral";const l=s.exprCmd&127;l>0&&(l&1)===1&&s.def.scripts.has(l+1)?(s.exprCmd=l+1,s.exprFrame30=0,s.stepAccum30=0):l===0&&s.partFrameIdx.fill(0)}const r=s.exprCmd&127,o=(s.exprCmd&128)!==0;if(r>0){const l=s.def.scripts.get(r);if(!l)s.exprCmd=0,s.partFrameIdx.fill(0);else if(o)(r&1)===0&&(s.exprCmd=0,s.partFrameIdx.fill(0));else{s.stepAccum30+=Math.max(0,Math.min(.1,n));const c=1/30;for(s.exprFrame30===0&&(s.stepAccum30=Math.max(s.stepAccum30,c));s.stepAccum30>=c&&(s.exprCmd&128)===0;){s.stepAccum30-=c;let u=s.exprFrame30+1;u>=l.length&&(s.exprCmd|=128,u=l.length),s.exprFrame30=u;const h=Math.max(0,Math.min(l.length-1,u-1));for(const d of l.tracks)s.partFrameIdx[d.partIdx]=d.frames[h]}}}Jc(s,!0),Id(s)}const Ie=[{id:"akira",name:"Akira Yuki (結城 晶)",bankIndex:0,baseObjectIndex:449,defaultPaletteId:"vf1-arcade",description:"Bank 0 #449–#464 + 白鉢巻(#465)・黒帯(#466–#467) — 八極拳",hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"head",anchor:[-.016,.138,-.106],basePitchX:.3,baseYawY:-.24,objectIds:[465,465,465],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[-.03,-.018,.116],basePitchX:-.1,baseYawY:-.18,objectIds:[466,467],stiffness:15,damping:1.9,inertia:5}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.75,.75]},{id:"pai",name:"Pai Chan (パイ・チェン)",bankIndex:0,baseObjectIndex:194,defaultPaletteId:"vf1-arcade",description:"Bank 0 #194–#209 + 帽子(#210) + 髪飾り房(#212–#221) — 燕青拳",partFallback:{12:{bank:0,obj:133},13:{bank:0,obj:134}},headProp:{objectId:210,pos:[0,.18,-.005],rot:[Math.PI,0,0],scale:10},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau",name:"Lau Chan (ラウ・チェン)",bankIndex:0,baseObjectIndex:51,defaultPaletteId:"vf1-arcade",description:"Bank 0 #51–#66 + 辮髪チェーン(#67×5+#72) — 虎燕拳",hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf",name:"Wolf Hawkfield (ウルフ)",bankIndex:0,baseObjectIndex:158,defaultPaletteId:"vf1-arcade",description:"Bank 0 #158–#173 + 後ろ髪(#176×2+#177) — プロレス",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry",name:"Jeffry McWild (ジェフリー)",bankIndex:0,baseObjectIndex:73,defaultPaletteId:"vf1-arcade",description:"Bank 0 #73–#88 + ドレッド房(#89×3) — 褐色肌・髭・パンクラチオン",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage",name:"Kage-Maru (影丸)",bankIndex:0,baseObjectIndex:90,defaultPaletteId:"vf1-arcade",description:"Bank 0 #90–#105 + 素顔頭部(#108) + 着脱額当て(#107) + 垂れ(#110–#120) — 葉隠流柔術",partFallback:{5:{bank:0,obj:108}},headProp:{objectId:107,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:.85},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[110,111,112,113,114],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[116,117,118,119,120],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah",name:"Sarah Bryant (サラ)",bankIndex:0,baseObjectIndex:121,defaultPaletteId:"vf1-arcade",description:"Bank 0 #121–#136 + ポニーテール(#137–#141×6節 V60 ROM準拠) — マーシャルアーツ",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky",name:"Jacky Bryant (ジャッキー)",bankIndex:0,baseObjectIndex:142,defaultPaletteId:"vf1-arcade",description:"Bank 0 #142–#157 — 逆立て金髪・黒タンクトップ・截拳道",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"dural",name:"Dural (デュラル)",bankIndex:0,baseObjectIndex:222,defaultPaletteId:"dural-chrome",description:"Bank 0 #222–#237 — 全身クローム金属シェーディング（bit 18 / 0x105）",handMorphBank1:{rightStart:598,leftStart:614,frameCount:16,forceChrome:!0},stanceHandOpen:[.85,.85]},{id:"akira-2p",name:"Akira Yuki 2P (結城 晶 2P)",bankIndex:0,baseObjectIndex:468,defaultPaletteId:"vf1-arcade",description:"Bank 0 #468–#483 + 白鉢巻(B3#202)・赤黒リストバンド — 2P カラー衣装",hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"head",anchor:[-.016,.138,-.106],basePitchX:.3,baseYawY:-.24,objectIds:[465,465,465],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[-.03,-.018,.116],basePitchX:-.1,baseYawY:-.18,objectIds:[466,467],stiffness:15,damping:1.9,inertia:5}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.75,.75]},{id:"pai-2p",name:"Pai Chan 2P (パイ・チェン 2P)",bankIndex:0,baseObjectIndex:365,defaultPaletteId:"vf1-arcade",description:"Bank 0 #365–#382 — 2P ピンク＆イエロー衣装 + 2P帽子(B3#182 / #368) + 髪飾り房",partFallback:{3:{bank:0,obj:369},4:{bank:0,obj:370},5:{bank:0,obj:378},6:{bank:0,obj:372},7:{bank:0,obj:373},8:{bank:0,obj:374},9:{bank:0,obj:375},10:{bank:0,obj:376},11:{bank:0,obj:377},12:{bank:0,obj:379},13:{bank:0,obj:380},14:{bank:0,obj:381},15:{bank:0,obj:382}},headProp:{objectId:368,pos:[0,.18,-.005],rot:[Math.PI,0,0],scale:1},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau-2p",name:"Lau Chan 2P (ラウ・チェン 2P)",bankIndex:0,baseObjectIndex:383,defaultPaletteId:"vf1-arcade",description:"Bank 0 #383–#398 — 2P ゴールド＆ブラック衣装 + 辮髪チェーン",hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf-2p",name:"Wolf Hawkfield 2P (ウルフ 2P)",bankIndex:0,baseObjectIndex:270,defaultPaletteId:"vf1-arcade",description:"Bank 0 #270–#285 — 2P ブラック＆シルバー衣装 + 後ろ髪",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry-2p",name:"Jeffry McWild 2P (ジェフリー 2P)",bankIndex:0,baseObjectIndex:302,defaultPaletteId:"vf1-arcade",description:"Bank 0 #302–#317 — 2P ダークグリーンパンツ衣装 + ドレッド房",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage-2p",name:"Kage-Maru 2P (影丸 2P)",bankIndex:0,baseObjectIndex:334,defaultPaletteId:"vf1-arcade",description:"Bank 0 #334–#364 + 黒頭巾(B3#125)・漆黒忍装束 + 着脱額当て(#337) + 黒垂れ(#353–#363)",partFallback:{3:{bank:0,obj:338},4:{bank:0,obj:339},5:{bank:0,obj:347},6:{bank:0,obj:341},7:{bank:0,obj:342},8:{bank:0,obj:343},9:{bank:0,obj:344},10:{bank:0,obj:345},11:{bank:0,obj:346},12:{bank:0,obj:348},13:{bank:0,obj:349},14:{bank:0,obj:350},15:{bank:0,obj:351}},headProp:{objectId:337,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:8.5},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[353,354,355,356,357],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[359,360,361,362,363],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah-2p",name:"Sarah Bryant 2P (サラ 2P)",bankIndex:0,baseObjectIndex:318,defaultPaletteId:"vf1-arcade",description:"Bank 0 #318–#333 — 2P ダークネイビー＆ブラック衣装 + ポニーテール(6節 V60 ROM準拠)",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky-2p",name:"Jacky Bryant 2P (ジャッキー 2P)",bankIndex:0,baseObjectIndex:286,defaultPaletteId:"vf1-arcade",description:"Bank 0 #286–#301 — 2P ダーククリムゾン衣装",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"siba-unused",name:"[未実装] Siba (シバ・アラビア拳法)",bankIndex:0,baseObjectIndex:178,defaultPaletteId:"vf1-arcade",description:"Bank 0 #178–#193 — 開発終盤でアキラと差し替えられた幻のボツキャラ",handMorphBank1:{rightStart:310,leftStart:342,frameCount:32},stanceHandOpen:[.55,.45]},{id:"beta-b1-278",name:"[試作] Beta Fighter A (Bank 1 #278)",bankIndex:1,baseObjectIndex:278,defaultPaletteId:"vf1-arcade",description:"Bank 1 #278–#293 — ROM内に残存する試作モデルA",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]},{id:"beta-b1-294",name:"[試作] Beta Fighter B (Bank 1 #294)",bankIndex:1,baseObjectIndex:294,defaultPaletteId:"vf1-arcade",description:"Bank 1 #294–#309 — 胸傷のある試作モデルB",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]}],th=8,Kv={lau:0,jacky:1,kage:2,"siba-unused":3,wolf:4,dural:5,sarah:6,pai:7,jeffry:8,akira:11,"lau-2p":12,"jacky-2p":13,"kage-2p":14,"wolf-2p":16,"sarah-2p":17,"pai-2p":18,"jeffry-2p":19,"akira-2p":22},uo=16515072,Wv=16592527;function Yv(s,t){const e=Kv[t];if(e===void 0)return null;const i=s.mainCpuRom;if(!i||i.byteLength<262144)return null;const n=new DataView(i.buffer,i.byteOffset,i.byteLength),a=u=>{const h=u-uo;return h<0||h+4>i.byteLength?0:n.getUint32(h,!0)},r=a(Wv+e*4);if(r<uo)return null;const l=a(r)-uo;if(l<0||l+180>i.byteLength)return null;const c=[];for(let u=0;u<15;u++){const h=l+u*12,d=n.getFloat32(h,!0),m=n.getFloat32(h+4,!0),v=n.getFloat32(h+8,!0);if(!Number.isFinite(d)||!Number.isFinite(m)||!Number.isFinite(v)||Math.abs(d)>2||Math.abs(m)>2||Math.abs(v)>2)return null;c.push([d,m,v])}return c}function eh(s,t,e,i,n,a,r,o,l,c,u){var Rs,Cs,Mn,Is,wn,Ls,Ds,ha,da,ua;const h=t.byBank[e.bankIndex],d=e.baseObjectIndex,m=[],v=[],p=[],g=[];let f=0,M=0;const y=ce=>{var U,j;const Xt=(U=e.partFallback)==null?void 0:U[ce];if(Xt){const Y=(j=t.byBank[Xt.bank])==null?void 0:j[Xt.obj];if(Y)return{bankIdx:Xt.bank,meta:Y}}const ue=d+ce,k=ue>=0&&ue<h.length?h[ue]:null;return k?{bankIdx:e.bankIndex,meta:k}:null},_={polyColorIndices:s.polyColorIndices,romPaletteRgb555:s.romPaletteRgb555,useTrueRomColors:i.id!=="material-debug"},P=(ce,Xt,ue,k,U,j=0,Y=0,z=0,st=!0,pt=!1,ft=1)=>{const At=s.polyBanks[ce],It=Mr(At,Xt,i,_);if(ft!==1){const se=It.geometry.getAttribute("position");if(se){for(let jt=0;jt<se.count;jt++)se.setXYZ(jt,se.getX(jt)*ft,se.getY(jt)*ft,se.getZ(jt)*ft);se.needsUpdate=!0,It.geometry.computeBoundingBox(),It.geometry.computeBoundingSphere()}const re=It.normalLines.getAttribute("position");if(re){for(let jt=0;jt<re.count;jt++)re.setXYZ(jt,re.getX(jt)*ft,re.getY(jt)*ft,re.getZ(jt)*ft);re.needsUpdate=!0}}if(pt){const se=It.geometry.getAttribute("aM1Flags"),re=It.geometry.getAttribute("color");if(se&&re){for(let jt=0;jt<se.count;jt++)se.setY(jt,1),re.setXYZ(jt,.96,.98,1);se.needsUpdate=!0,re.needsUpdate=!0}}const Nt=e.id==="sarah"&&ce===0&&Xt.objectIndex===126||e.id==="sarah-2p"&&ce===0&&Xt.objectIndex===323,Dt=e.id==="lau"&&ce===0&&Xt.objectIndex===56||e.id==="lau-2p"&&ce===0&&Xt.objectIndex===388,Kt=e.id==="wolf"&&ce===0&&Xt.objectIndex===163||e.id==="wolf-2p"&&ce===0&&Xt.objectIndex===275,ie=e.id==="jeffry"&&ce===0&&Xt.objectIndex===78,me=e.id==="pai-2p"&&ce===0&&Xt.objectIndex===378;if(Nt||Dt||Kt||ie||me){const se=It.geometry,re=se.getAttribute("position"),jt=se.getAttribute("normal"),Ae=se.getAttribute("color"),Qt=se.getAttribute("aM1Flags");if(re&&Ae){const Ee=Math.floor(re.count/3),Oe=[];for(let pe=0;pe<Ee;pe++){const fe=pe*3,Ze=(re.getX(fe)+re.getX(fe+1)+re.getX(fe+2))/3;if(Nt){let ze=!1;for(let Li=0;Li<3;Li++){const kn=fe+Li;Ae.getZ(kn)>.7&&Ae.getX(kn)<.65&&(ze=!0)}if(Ze<-.115&&!ze)continue}else if(Dt){if(Ze<-.108)continue}else if(Kt){if(Ze<-.112)continue}else if(ie){if(pe>=380&&pe<=727||pe>=1099)continue}else if(me&&pe>=740&&pe<=1146){const ze=(re.getY(fe)+re.getY(fe+1)+re.getY(fe+2))/3,Li=(re.getZ(fe)+re.getZ(fe+1)+re.getZ(fe+2))/3;if(Math.abs(ze)>.095||Li<.095||Ze<-.085)continue}Oe.push(pe)}if(Oe.length<Ee){const pe=Oe.length*3,fe=new Float32Array(pe*3),Ze=jt?new Float32Array(pe*3):null,ze=new Float32Array(pe*3),Li=Qt?new Float32Array(pe*Qt.itemSize):null,kn=Qt?Qt.itemSize:0;for(let pa=0;pa<Oe.length;pa++){const Nd=Oe[pa]*3,Gd=pa*3;for(let fa=0;fa<3;fa++){const Di=Nd+fa,Fi=Gd+fa;if(fe[Fi*3]=re.getX(Di),fe[Fi*3+1]=re.getY(Di),fe[Fi*3+2]=re.getZ(Di),Ze&&jt&&(Ze[Fi*3]=jt.getX(Di),Ze[Fi*3+1]=jt.getY(Di),Ze[Fi*3+2]=jt.getZ(Di)),ze[Fi*3]=Ae.getX(Di),ze[Fi*3+1]=Ae.getY(Di),ze[Fi*3+2]=Ae.getZ(Di),Li&&Qt)for(let ma=0;ma<kn;ma++)Li[Fi*kn+ma]=Qt.array[Di*kn+ma]}}se.setAttribute("position",new Re(fe,3)),Ze&&se.setAttribute("normal",new Re(Ze,3)),se.setAttribute("color",new Re(ze,3)),Li&&se.setAttribute("aM1Flags",new Re(Li,kn)),se.computeBoundingSphere()}}}m.push(It.geometry,It.normalLines),st&&(f+=It.emittedTriangles,M++);const ne=new he;ne.position.set(j,Y,z),ne.rotation.set(ue,k,U);const Jt=new be(It.geometry,n);Jt.frustumCulled=!1,ne.add(Jt);const Bt=new be(It.geometry,r);Bt.visible=l,Bt.frustumCulled=!1,Bt.matrixAutoUpdate=!1,ne.add(Bt),v.push(Bt);const Me=new be(It.geometry,a);Me.visible=c,Me.frustumCulled=!1,ne.add(Me),p.push(Me);const Zt=new _r(It.normalLines,o);return Zt.visible=u,Zt.frustumCulled=!1,Zt.matrixAutoUpdate=!1,ne.add(Zt),g.push(Zt),ne},A=(ce,Xt,ue,k,U,j=0,Y=0,z=0)=>{var It;const st=y(Xt);if(!st)return null;if(Xt===5&&e.id==="jacky-2p"&&((It=t.byBank[0])!=null&&It[147])){const Nt=t.byBank[0][147],Dt=P(0,Nt,ue,k,U,j,Y,z,!0,!1,1);return ce.add(Dt),Nt}const pt=Math.max(st.meta.sizeX,st.meta.sizeY,st.meta.sizeZ),ft=Xt===5&&pt>0&&pt<.08?10:1,At=P(st.bankIdx,st.meta,ue,k,U,j,Y,z,!0,!1,ft);return ce.add(At),st.meta},S=(ce,Xt,ue)=>{const k=e.handMorphBank1,U=t.byBank[1];if(k&&U){const j=ue==="L"?k.leftStart:k.rightStart,Y=k.frameCount-1,z=[];for(let st=0;st<th;st++){const pt=Math.round(st/(th-1)*Y),ft=U[j+pt];if(!ft)continue;const At=P(1,ft,Math.PI,0,0,0,0,0,st===0,k.forceChrome??!1);At.visible=st===0,ce.add(At),z.push(At)}if(z.length>=2)return{holders:z,activeIdx:0,currentOpen:0}}return A(ce,Xt,Math.PI,0,0),null},T=Yv(s,e.id),b=T!==null,x=((Rs=y(8))==null?void 0:Rs.meta)??null,R=((Cs=y(11))==null?void 0:Cs.meta)??null,D=((Mn=y(9))==null?void 0:Mn.meta)??null,L=((Is=y(3))==null?void 0:Is.meta)??null,H=((wn=y(0))==null?void 0:wn.meta)??null,W=((Ls=y(6))==null?void 0:Ls.meta)??null,O=((Ds=y(14))==null?void 0:Ds.meta)??null,K=x?Math.max(.11,x.maxX*.56):.19,V=R?R.maxX:.39,rt=W&&W.minX<0&&W.minX>-.15?W.minX:-.075,et=R?Math.max(V*.66,Math.min(V*.78,V*.92+rt)):.28,nt=R?Math.max(.14,R.sizeZ*.44):.185,gt=x?Math.max(.085,x.sizeZ*.29):.09,Ct=D?Math.max(.35,D.maxX*.9):.39,X=L?Math.max(.38,L.maxX*.9):.44,N=O&&O.minX<0&&O.minX>-.1?O.minX:-.032,Q=W?Math.max(.22,Math.min(.3,W.maxX+N)):.26,J=O?Math.max(.18,O.maxX*.88):.21,ct=T?T[1]:[V-.008,0,0],_t=T?T[2]:[et,0,-nt],wt=T?T[3]:[Q,0,0],Ot=T?T[4]:[J,0,0],bt=T?T[5]:[et,0,+nt],zt=T?T[6]:[Q,0,0],I=T?T[7]:[J,0,0],Gt=T?T[9]:[K,0,-gt],ot=T?T[10]:[Ct,0,0],mt=T?T[11]:[X,0,0],ht=T?T[12]:[K,0,+gt],Ft=T?T[13]:[Ct,0,0],lt=T?T[14]:[X,0,0],C=H?Math.max(.08,H.maxY+.015):.115,w=Gt[0]+ot[0]+mt[0]+C,G=new he,q=new he;q.rotation.y=Math.PI,G.add(q);const tt=new he;tt.rotation.order="YXZ",tt.position.set(0,w*.88,0),q.add(tt);const $=Math.PI,kt=new we().makeBasis(new F(0,1,0),new F(0,0,1),new F(1,0,0)),yt=new Ve().setFromRotationMatrix(kt),dt=new we().makeBasis(new F(0,0,-1),new F(-1,0,0),new F(0,1,0)),xt=new Ve().setFromRotationMatrix(dt),it=new he;it.rotation.order="XZY",tt.add(it),A(it,11,Math.PI,0,0,0,0,0);const ut=new he;ut.rotation.order="XZY",ut.position.set(ct[0],ct[1],ct[2]),it.add(ut),A(ut,5,0,0,0,0,0,0);const St=ut.children[ut.children.length-1]??null;e.id==="kage-2p"&&St&&St.traverse(ce=>{if(ce instanceof be&&ce.geometry){const Xt=ce.geometry.getAttribute("color");if(Xt){for(let ue=0;ue<Xt.count;ue++)Xt.getX(ue)>.65&&Xt.getY(ue)<.15&&Xt.getZ(ue)<.15&&Xt.setXYZ(ue,.1,.1,.1);Xt.needsUpdate=!0}}});const Rt=Gv(s,t,e.id),vt=Rt?zv(Rt,St,ut,(ce,Xt)=>P(ce,Xt,0,0,0,0,0,0,!1,!1,1)):null,Vt=[],Ut=new he;Ut.rotation.copy(yt),ut.add(Ut);let ae=null;if(e.headProp){const ce=(ha=t.byBank[0])==null?void 0:ha[e.headProp.objectId];if(ce){const Xt=P(0,ce,e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2],e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2],!0,!1),ue=e.headProp.scaleVec??[e.headProp.scale,e.headProp.scale,e.headProp.scale];Xt.scale.set(ue[0],ue[1],ue[2]),vt&&(Xt.visible=!1),Ut.add(Xt),ae={mesh:Xt,restParent:Ut,restPos:new F(e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2]),restRot:new Ve(e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2]),restScale:e.headProp.scale,restScaleVec:new F(ue[0],ue[1],ue[2]),detached:!1,worldPos:new F,worldVel:new F,angVel:new F,settled:!1}}}const B=new he;B.rotation.order="XZY",B.position.set(_t[0],_t[1],_t[2]),it.add(B),A(B,7,Math.PI,0,0);const Mt=new he;Mt.position.set(wt[0],wt[1],wt[2]),B.add(Mt),A(Mt,15,Math.PI,0,0);const Z=new he;Z.rotation.order="XZY",Z.position.set(Ot[0],Ot[1],Ot[2]),Mt.add(Z);const at=S(Z,13,"L"),Et=new he;Et.rotation.order="XZY",Et.position.set(bt[0],bt[1],bt[2]),it.add(Et),A(Et,6,Math.PI,0,0);const Tt=new he;Tt.position.set(zt[0],zt[1],zt[2]),Et.add(Tt),A(Tt,14,Math.PI,0,0);const Ht=new he;Ht.rotation.order="XZY",Ht.position.set(I[0],I[1],I[2]),Tt.add(Ht);const _e=S(Ht,12,"R"),ye=new he;ye.rotation.order="XZY",tt.add(ye),A(ye,8,Math.PI,0,0,0,0,0);const le=new he;if(le.rotation.copy(xt),ye.add(le),e.hairChains){const ce=s.polyBanks[0],Xt=t.byBank[0];for(let ue=0;ue<e.hairChains.length;ue++){const k=e.hairChains[ue],U=k.attachTo??"head";let j=U==="pelvis"?le:Ut;for(let Y=0;Y<k.objectIds.length;Y++){const z=k.objectIds[Y],st=Xt[z];if(!st)continue;const pt=Mr(ce,st,i,_);m.push(pt.geometry,pt.normalLines),f+=pt.emittedTriangles,M++;const ft=new he;ft.rotation.order="YXZ";const At=Y===0?k.basePitchX:.04,It=Y===0?k.baseYawY??0:0,Nt=k.segSpacingScale??.88,Dt=k.meshScale??1;if(Y===0)ft.position.set(k.anchor[0],k.anchor[1],k.anchor[2]),ft.rotation.set(At,It,0);else{const Ae=Xt[k.objectIds[Y-1]],Qt=(da=k.stepLengths)==null?void 0:da[Y-1],Ee=Qt!==void 0?Qt:Ae?Math.max(.036,Ae.maxY*Nt*Dt):.065;ft.position.set(0,-Ee,0)}j.add(ft);const Kt=new he;if(Kt.rotation.set(Math.PI,0,0),Dt!==1&&Kt.scale.setScalar(Dt),k.colorOverride!==void 0){const Ae=pt.geometry.getAttribute("color");if(Ae){const Qt=new ee(k.colorOverride);for(let Ee=0;Ee<Ae.count;Ee++)Ae.setXYZ(Ee,Qt.r,Qt.g,Qt.b);Ae.needsUpdate=!0}}const ie=new be(pt.geometry,n);ie.frustumCulled=!1,Kt.add(ie);const me=new be(pt.geometry,r);me.visible=l,me.frustumCulled=!1,me.matrixAutoUpdate=!1,Kt.add(me),v.push(me);const ne=new _r(pt.normalLines,o);ne.visible=u,ne.frustumCulled=!1,ne.matrixAutoUpdate=!1,Kt.add(ne),g.push(ne),ft.add(Kt);const Jt=U==="pelvis"?le:Ut,Bt=(ua=k.stepLengths)==null?void 0:ua[Y],Me=Bt!==void 0?Bt:Math.max(.036,(st.maxY>.005?st.maxY:.075)*Nt*Dt),Zt=new F(0,-1,0).applyEuler(new Ve(k.basePitchX*(Y===0?1:Math.pow(.7,Y)),k.baseYawY??0,0,"YXZ")).normalize(),se=k.stiffness??12,re=k.damping??.89,jt=k.inertia??1;Vt.push({node:ft,parentNode:j,anchorNode:Jt,attachTo:U,detachWithHeadProp:k.detachWithHeadProp??!1,basePitchX:At,baseYawY:It,linkIndex:Y,chainId:ue,segLen:Me,restDirLocal:Zt,tipWorld:new F,prevTipWorld:new F,hasVerletInit:!1,angleX:At,angleZ:0,velX:0,velZ:0,stiffness:se,damping:re,inertia:jt,springUp:k.springUp??!1}),j=ft}}}const Be=new he;Be.rotation.order="XZY",Be.position.set(Gt[0],Gt[1],Gt[2]),ye.add(Be),A(Be,10,Math.PI,0,0);const $e=new he;$e.position.set(ot[0],ot[1],ot[2]),Be.add($e),A($e,4,Math.PI,0,0);const on=new he;on.rotation.order="XZY",on.position.set(mt[0],mt[1],mt[2]),$e.add(on),A(on,1,0,0,$);const zi=new he;zi.rotation.order="XZY",zi.position.set(ht[0],ht[1],ht[2]),ye.add(zi),A(zi,9,Math.PI,0,0);const di=new he;di.position.set(Ft[0],Ft[1],Ft[2]),zi.add(di),A(di,3,Math.PI,0,0);const Hi=new he;return Hi.rotation.order="XZY",Hi.position.set(lt[0],lt[1],lt[2]),di.add(Hi),A(Hi,0,0,0,$),{def:e,root:G,motionRoot:q,rootPose:tt,joints:{pelvis:ye,torso:it,head:ut,shoulderL:B,elbowL:Mt,wristL:Z,shoulderR:Et,elbowR:Tt,wristR:Ht,hipL:Be,kneeL:$e,ankleL:on,hipR:zi,kneeR:di,ankleR:Hi},headProp:ae,hairLinks:Vt,hairPhysics:{prevHeadPos:new F,prevHeadVel:new F,prevHeadForward:new F(0,0,1),prevPelvisPos:new F,prevPelvisVel:new F,prevPelvisForward:new F(0,0,1),initialized:!1},handMorphL:at,handMorphR:_e,faceRig:vt,basePelvisY:w,useRomSkeleton:b,footSoleDepth:C,blendChannels:new Float32Array(ni),blendQuats:Array.from({length:12},()=>new Ce),hasBlendInit:!1,totalTriangles:f,partCount:M,geometries:m,wireMeshes:v,shadowMeshes:p,normalLines:g,dispose:()=>{for(const ce of m)ce.dispose()}}}function ih(s,t,e){if(!s||s.holders.length<2)return;const i=Math.max(0,Math.min(1,t));s.currentOpen+=(i-s.currentOpen)*e;const n=Math.round(s.currentOpen*(s.holders.length-1));n!==s.activeIdx&&(s.holders[s.activeIdx].visible=!1,s.holders[n].visible=!0,s.activeIdx=n)}function Ln(s,t,e,i=.28){ih(s.handMorphL,t,i),ih(s.handMorphR,e,i)}function Xv(s,t,e,i,n){var a;s.faceRig&&Nl(s.faceRig,t,e,i,n,!!((a=s.headProp)!=null&&a.detached))}const nh=new Ce,mn=new Ce,sh=new F,ah=new F,rh=new Ce,oh=new F,lh=new Ce,ch=new Ve;function jv(s,t,e,i,n){const a=s.headProp;if(!(!a||a.detached)){s.root.updateMatrixWorld(!0),a.mesh.getWorldPosition(a.worldPos),a.mesh.getWorldQuaternion(rh),a.mesh.getWorldScale(oh),a.mesh.visible=!0,t.add(a.mesh),a.mesh.position.copy(a.worldPos),a.mesh.quaternion.copy(rh),a.mesh.scale.copy(oh),a.worldVel.set(e,i,n),a.angVel.set((Math.random()>.5?1:-1)*(8.5+Math.random()*5),(Math.random()-.5)*9,(Math.random()>.5?1:-1)*(6.5+Math.random()*4.5)),a.detached=!0,a.settled=!1,s.faceRig&&Nl(s.faceRig,"knockdown",0,0,0,!0);for(const r of s.hairLinks)r.detachWithHeadProp&&r.linkIndex===0&&(r.node.visible=!1)}}function qv(s){const t=s.headProp;if(t){t.mesh.parent!==t.restParent&&t.restParent.add(t.mesh),t.mesh.position.copy(t.restPos),t.mesh.rotation.copy(t.restRot),t.mesh.scale.copy(t.restScaleVec),t.mesh.visible=!s.faceRig,t.detached=!1,t.settled=!1,t.worldVel.set(0,0,0),t.angVel.set(0,0,0),s.faceRig&&Nl(s.faceRig,"idle",0,0,0,!1);for(const e of s.hairLinks)e.detachWithHeadProp&&e.linkIndex===0&&(e.node.visible=!0)}}function $v(s,t,e=4.05){const i=s.headProp;if(!i||!i.detached||i.settled)return;const n=Math.min(Math.max(t,1/240),1/30);i.worldVel.y-=14.8*n,i.worldPos.addScaledVector(i.worldVel,n),ch.set(i.angVel.x*n,i.angVel.y*n,i.angVel.z*n),lh.setFromEuler(ch),i.mesh.quaternion.premultiply(lh).normalize();const r=Math.abs(i.worldPos.x)<e&&Math.abs(i.worldPos.z)<e?.05:-.5;i.worldPos.y<=r&&(i.worldPos.y=r,Math.abs(i.worldVel.y)>.55?(i.worldVel.y=-i.worldVel.y*.44,i.worldVel.x*=.68,i.worldVel.z*=.68,i.angVel.multiplyScalar(.55)):(i.worldVel.y=0,i.worldVel.x*=.78,i.worldVel.z*=.78,i.angVel.multiplyScalar(.7),i.worldVel.lengthSq()<.008&&i.angVel.lengthSq()<.04&&(i.settled=!0))),i.mesh.position.copy(i.worldPos)}const Zv=new F(0,-1,0),Qv=new F(0,1,0),$i=new F,rs=new F,Ga=new F,Ye=new F,Qe=new F,Vs=new F,Ks=new F,po=new F,fo=new F,za=new F,wi=new F,os=new Ce,mo=new Ce,hh=new Ce;function ls(s,t,e){wi.subVectors(s,t);const i=wi.lengthSq();i<e*e&&(i<1e-6?s.set(t.x,t.y,t.z-e):(wi.multiplyScalar(e/Math.sqrt(i)),s.copy(t).add(wi)))}function pr(s,t,e=!1){if(s.hairLinks.length===0)return;const i=Math.min(Math.max(t,1/240),1/30);e||s.root.updateMatrixWorld(!0),s.joints.head.getWorldPosition(Vs),s.joints.head.getWorldQuaternion(nh),wi.set(0,0,.095).applyQuaternion(nh),Vs.add(wi),s.joints.torso.getWorldPosition(Ks),s.joints.torso.getWorldQuaternion(mn),po.copy(Ks),fo.copy(Ks),wi.set(.26,0,0).applyQuaternion(mn),Ks.add(wi),wi.set(.15,0,0).applyQuaternion(mn),po.add(wi),wi.set(.04,0,0).applyQuaternion(mn),fo.add(wi),s.joints.pelvis.getWorldPosition(za);const a=za.y<0||Vs.y<.05?-.49:s.root.position.y+.02,r=Vs.y-a<.42,o=Math.pow(.76,i*60),l=i*i,c=.065*(i*60),u=c*c;for(let h=0;h<s.hairLinks.length;h++){const d=s.hairLinks[h],m=d.linkIndex===0,v=d.attachTo==="pelvis";if($i.copy(d.node.position).applyMatrix4(d.parentNode.matrixWorld),d.anchorNode.getWorldQuaternion(os),rs.copy(d.restDirLocal).applyQuaternion(os).normalize(),!d.hasVerletInit||$i.distanceToSquared(d.tipWorld)>2.25)d.tipWorld.copy($i).addScaledVector(rs,d.segLen),d.prevTipWorld.copy(d.tipWorld),d.hasVerletInit=!0;else{Ga.subVectors(d.tipWorld,d.prevTipWorld).multiplyScalar(o);const g=Ga.lengthSq();if(g>u&&Ga.multiplyScalar(c/Math.sqrt(g)),d.prevTipWorld.copy(d.tipWorld),d.tipWorld.add(Ga),d.springUp)d.tipWorld.y-=2.2*l,d.tipWorld.addScaledVector(rs,48*l);else{const f=v?15:13.5;d.tipWorld.y-=f*l;const y=(m?5.5:3.2)*(r?.15:1);d.tipWorld.addScaledVector(rs,y*l)}}Ye.subVectors(d.tipWorld,$i);const p=Ye.length();if(p>1e-5?Ye.multiplyScalar(1/p):Ye.copy(rs),d.tipWorld.copy($i).addScaledVector(Ye,d.segLen),d.parentNode.getWorldQuaternion(mn),mn.invert(),Qe.copy(Ye).applyQuaternion(mn).normalize(),d.springUp){const g=Math.max(-1,Math.min(1,Qe.dot(d.restDirLocal))),f=Math.acos(g),M=.48;if(f>M){const y=M/f;Qe.lerpVectors(d.restDirLocal,Qe,y).normalize(),d.parentNode.getWorldQuaternion(os),Ye.copy(Qe).applyQuaternion(os).normalize(),d.tipWorld.copy($i).addScaledVector(Ye,d.segLen)}}else{const g=m?r?2.35:1.48:r?1.15:.78,f=Math.max(-1,Math.min(1,-Qe.y));if(Math.acos(f)>g){const y=Math.sin(g),_=Math.cos(g),P=Math.hypot(Qe.x,Qe.z);P>1e-5?Qe.set(Qe.x/P*y,-_,Qe.z/P*y):Qe.set(0,-_,-y),d.parentNode.getWorldQuaternion(os),Ye.copy(Qe).applyQuaternion(os).normalize(),d.tipWorld.copy($i).addScaledVector(Ye,d.segLen)}}if(!d.springUp)for(let g=0;g<3;g++){v?ls(d.tipWorld,za,.105):(ls(d.tipWorld,za,.122),ls(d.tipWorld,fo,.128),ls(d.tipWorld,po,.132),ls(d.tipWorld,Ks,.124),ls(d.tipWorld,Vs,.12)),d.tipWorld.y<a&&(d.tipWorld.y=a),Ye.subVectors(d.tipWorld,$i);const f=Ye.length();f>1e-5?Ye.multiplyScalar(1/f):Ye.copy(rs),d.tipWorld.copy($i).addScaledVector(Ye,d.segLen)}Qe.copy(Ye).applyQuaternion(mn).normalize(),mo.setFromUnitVectors(Zv,Qe),d.baseYawY!==0?(hh.setFromAxisAngle(Qv,d.baseYawY),d.node.quaternion.copy(mo).multiply(hh)):d.node.quaternion.copy(mo),d.node.updateMatrixWorld(!1)}}const dh=new Float32Array(ni),uh=new Ve,go=new Ce,Ha=new Ce,Nn=new Ce;function vl(s,t,e,i,n,a,r){uh.set(t,e,i,n),go.setFromEuler(uh),r&&a<.999?s.slerp(go,a):s.copy(go)}function Bi(s,t,e,i,n,a,r,o){vl(t,e,i,n,a,r,o),s.quaternion.copy(t)}function Ld(s,t,e,i,n){const a=(n==null?void 0:n.applyRootXZ)??!1,r=(n==null?void 0:n.applyRootY)??!0,o=(n==null?void 0:n.allowNegativeRootY)??!1,l=(n==null?void 0:n.blendAlpha)??1,c=s.hasBlendInit,u=s.blendChannels;if(c&&l<.999){for(let M=0;M<3;M++)u[M]+=(t[M]-u[M])*l;for(const M of[15,22,32,39]){let y=t[M]-u[M];y>Math.PI?y-=Math.PI*2:y<-Math.PI&&(y+=Math.PI*2),u[M]+=y*l}}else u.set(t);const h=s.useRomSkeleton?1:s.basePelvisY/1.15,d=a?u[0]:0,m=r?o?u[1]*h:Math.max(.08,u[1]*h):s.basePelvisY*.84,v=a?-u[2]:0;s.rootPose.position.set(d,m,v);const p=s.blendQuats,g=s.joints;if(Bi(s.rootPose,p[0],t[3],t[4],-t[5],"YXZ",l,c),Bi(g.torso,p[1],t[6],t[7],-t[8],"XZY",l,c),Bi(g.head,p[2],t[9],t[10],-t[11],"XZY",l,c),Bi(g.shoulderR,p[3],t[12],t[13],-t[14],"XZY",l,c),g.elbowR.rotation.set(0,0,-u[15]),Bi(g.wristR,p[4],t[16],t[17],-t[18],"XZY",l,c),Bi(g.shoulderL,p[5],t[19],t[20],-t[21],"XZY",l,c),g.elbowL.rotation.set(0,0,-u[22]),Bi(g.wristL,p[6],t[23],t[24],-t[25],"XZY",l,c),Bi(g.pelvis,p[7],t[26],t[27],-t[28],"XZY",l,c),Bi(g.hipR,p[8],t[29],t[30],-t[31],"XZY",l,c),g.kneeR.rotation.set(0,0,-u[32]),Bi(g.hipL,p[10],t[36],t[37],-t[38],"XZY",l,c),g.kneeL.rotation.set(0,0,-u[39]),vl(p[9],t[33],t[34],-t[35],"XZY",l,c),Ha.copy(s.rootPose.quaternion).multiply(g.pelvis.quaternion).multiply(g.hipR.quaternion).multiply(g.kneeR.quaternion),Nn.copy(Ha).invert(),g.ankleR.quaternion.copy(Nn).multiply(p[9]),vl(p[11],t[40],t[41],-t[42],"XZY",l,c),Ha.copy(s.rootPose.quaternion).multiply(g.pelvis.quaternion).multiply(g.hipL.quaternion).multiply(g.kneeL.quaternion),Nn.copy(Ha).invert(),g.ankleL.quaternion.copy(Nn).multiply(p[11]),s.hasBlendInit=!0,((n==null?void 0:n.groundFeet)??!0)&&r&&u[1]>.52&&u[1]<1.35){s.root.updateMatrixWorld(!0),g.ankleL.getWorldPosition(sh),g.ankleR.getWorldPosition(ah);const M=Math.min(sh.y,ah.y)-s.footSoleDepth-s.root.position.y;Math.abs(M)<.35&&(s.rootPose.position.y-=M)}}function ph(s,t,e,i,n=!0,a=!1,r=1){const o=e*30;Cd(t,o,n,dh),Ld(s,dh,e,i,{applyRootXZ:a,applyRootY:!0,blendAlpha:r,groundFeet:!0})}function Va(s,t,e,i,n,a,r=1/60){const[o]=s.def.stanceHandOpen??[.6,.6];if(t==="tpose"){const l=s.joints;s.rootPose.position.set(0,s.basePelvisY*.92,0),s.rootPose.rotation.set(0,0,0),l.torso.rotation.set(Math.PI*.5,Math.PI*.5,0,"XZY"),l.head.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),l.pelvis.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),l.shoulderL.rotation.set(0,-Math.PI*.5,0,"XZY"),l.elbowL.rotation.set(0,0,0),l.wristL.rotation.set(0,0,0),l.shoulderR.rotation.set(0,Math.PI*.5,0,"XZY"),l.elbowR.rotation.set(0,0,0),l.wristR.rotation.set(0,0,0),l.hipL.rotation.set(0,0,0),l.kneeL.rotation.set(0,0,0),Nn.copy(l.pelvis.quaternion).invert(),l.ankleL.quaternion.copy(Nn),l.hipR.rotation.set(0,0,0),l.kneeR.rotation.set(0,0,0),l.ankleR.quaternion.copy(Nn);const c=.5+.5*Math.sin(e*2.6);Ln(s,c,c,.35),pr(s,r);return}if(a){ph(s,a,e,i,!0,!1,1);const l=.5+.5*Math.sin(e*3);Ln(s,l,l,.28),pr(s,r);return}if(n&&n.bank1.size>0){const l={akira:[2,138],"akira-2p":[2,138],pai:[2,128],lau:[1,217],wolf:[1,211],jeffry:[1,227],kage:[1,232],sarah:[1,212],jacky:[1,212],dural:[1,18]};let c;if(t==="stance"){const u=l[s.def.id];u&&(c=u[0]===2?n.bank2.get(u[1]):n.bank1.get(u[1]))}if(!c){const u=t==="punch"?$t.p1:t==="kick"?$t.k:t==="guard"?$t.guardHigh:$t.idle;c=n.bank1.get(u)??n.bank1.get($t.idle)}if(c){ph(s,c,e,i,!0,!1,1);const u=.5+.5*Math.sin(e*3.2);if(t==="punch"){const h=e*30%c.frameCount/c.frameCount,d=h>.12&&h<.72?0:o;Ln(s,d,d,.45)}else if(t==="kick")Ln(s,.95,.95,.35);else if(t==="guard")Ln(s,.15,.15,.3);else{const h=Math.max(.05,Math.min(1,o+(u-.5)*.35));Ln(s,h,h,.24)}pr(s,r);return}}}const cs=[{id:"vf1-arcade",name:"VF1 Classic Arcade",description:"Model 1 風クラシック配色（肌・道着・帯・リング識別）",colors:[14205854,15251606,15921909,3107012,2369588,13187122,14198330,3967832,8162464,12099706,7243161,13088924,10729417,9402978,5139338,16777215],ambient:.28,diffuse:.82,specularBoost:.25},{id:"akira-1p",name:"Akira 1P (白道着)",description:"結城晶 1P カラー（白道着・黒帯・赤鉢巻）",colors:[14075816,15711894,16053752,2839976,1908260,13904940,15055170,3826841,15790322,12956307,9082278,14470064,10794440,8942684,3426654,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"akira-2p",name:"Akira 2P (青道着)",description:"2P ミラー対戦カラー（青道着・白帯）",colors:[13028822,15711894,2775224,1718650,2040362,15050026,15921909,4029020,3171272,10070200,7109776,12109010,9083824,6846086,2507896,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"dural-chrome",name:"Dural (金属鏡面)",description:"デュラル風シルバー・高コントラスト金属シェーディング",colors:[12109008,13161696,14476524,10135736,8161946,15002868,11057352,8951976,13688040,9741492,7899288,11583696,10267320,8425116,6846600,16777215],ambient:.22,diffuse:.9,specularBoost:.65},{id:"material-debug",name:"Material Slot ID Debug",description:"link[20:17] マテリアルスロット番号をビビッド色で可視化",colors:[9741240,3718648,16020150,4906624,16498468,16281969,10980346,3003583,16486972,15235577,8490232,3462041,16436245,16478597,6333946,16777215],ambient:.32,diffuse:.78,specularBoost:.15}],fh={type:"change"},Gl={type:"start"},Dd={type:"end"},Ka=new Dl,mh=new gn,Jv=Math.cos(70*ap.DEG2RAD),Le=new F,oi=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vo=1e-6;class t1 extends zp{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bs.ROTATE,MIDDLE:bs.DOLLY,RIGHT:bs.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Ce,this._lastTargetPosition=new F,this._quat=new Ce().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kc,this._sphericalDelta=new kc,this._scale=1,this._panOffset=new F,this._rotateStart=new Yt,this._rotateEnd=new Yt,this._rotateDelta=new Yt,this._panStart=new Yt,this._panEnd=new Yt,this._panDelta=new Yt,this._dollyStart=new Yt,this._dollyEnd=new Yt,this._dollyDelta=new Yt,this._dollyDirection=new F,this._mouse=new Yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=i1.bind(this),this._onPointerDown=e1.bind(this),this._onPointerUp=n1.bind(this),this._onContextMenu=h1.bind(this),this._onMouseWheel=r1.bind(this),this._onKeyDown=o1.bind(this),this._onTouchStart=l1.bind(this),this._onTouchMove=c1.bind(this),this._onMouseDown=s1.bind(this),this._onMouseMove=a1.bind(this),this._interceptControlDown=d1.bind(this),this._interceptControlUp=u1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fh),this.update(),this.state=ve.NONE}update(t=null){const e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=oi:i>Math.PI&&(i-=oi),n<-Math.PI?n+=oi:n>Math.PI&&(n-=oi),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Le.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ka.origin.copy(this.object.position),Ka.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ka.direction))<Jv?this.object.lookAt(this.target):(mh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ka.intersectPlane(mh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>vo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vo||this._lastTargetPosition.distanceToSquared(this.target)>vo?(this.dispatchEvent(fh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?oi/60*this.autoRotateSpeed*t:oi/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;Le.copy(n).sub(this.target);let a=Le.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=t-i.left,a=e-i.top,r=i.width,o=i.height;this._mouse.x=n/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(n,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function e1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function i1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function n1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dd),this.state=ve.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function s1(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ve.DOLLY;break;case bs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ve.ROTATE}break;case bs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Gl)}function a1(s){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function r1(s){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(s.preventDefault(),this.dispatchEvent(Gl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Dd))}function o1(s){this.enabled!==!1&&this._handleKeyDown(s)}function l1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ve.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ve.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Gl)}function c1(s){switch(this._trackPointer(s),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ve.NONE}}function h1(s){this.enabled!==!1&&s.preventDefault()}function d1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function u1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bo(){return new Gi({uniforms:{uLightDir:{value:new F(.45,.78,.43).normalize()},uAmbient:{value:.28},uDiffuse:{value:.82},uSpecularBoost:{value:.25},uMode:{value:0},uFastMode:{value:0}},vertexShader:`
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
    `,side:Ei})}function gh(){return new Gi({uniforms:{uLightDir:{value:new F(.45,.78,.43).normalize()},uPlaneY:{value:.014},uOuterPlaneY:{value:-.501},uShadowAlpha:{value:.38},uRingHalf:{value:999},uDualPlane:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:vi})}const je={p1:{id:"p1",label:"Jab (P)",startup:7,active:4,recovery:11,damage:10,hitLevel:"high",knockback:.85,blockPush:.9,launchY:0,hitstun:20,blockstun:11,hitstop:2,activeLimb:"wristL",reachOffset:.12,hitRadius:.17,lungeSpeed:.65,chainWindowStart:4,nextChainP:"p2",nextChainK:"pk"},p2:{id:"p2",label:"Straight (P-P)",startup:7,active:5,recovery:13,damage:12,hitLevel:"high",knockback:1,blockPush:1.1,launchY:0,hitstun:22,blockstun:12,hitstop:2,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:2.8,chainWindowStart:4,nextChainP:"p3",nextChainK:"ppk"},p3:{id:"p3",label:"Palm Finisher (P-P-P)",startup:9,active:5,recovery:18,damage:17,hitLevel:"mid",knockback:2.6,blockPush:1.8,launchY:2.6,hitstun:22,blockstun:13,hitstop:6,activeLimb:"wristL",reachOffset:.15,hitRadius:.2,lungeSpeed:3.8,chainWindowStart:5,nextChainK:"pppk",sfxHeavy:!0},pppk:{id:"pppk",label:"4-Hit Combo Kick (P-P-P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleL",reachOffset:.18,hitRadius:.25,lungeSpeed:1.8,sfxHeavy:!0},pppkLow:{id:"pppkLow",label:"4-Hit Low Sweep (P-P-P-↓+K)",startup:11,active:6,recovery:22,damage:22,hitLevel:"low",knockback:2.1,blockPush:1.8,launchY:2.6,hitstun:28,blockstun:15,hitstop:7,activeLimb:"ankleR",reachOffset:.17,hitRadius:.18,lungeSpeed:2.2,isSweep:!0,sfxHeavy:!0},ppbp:{id:"ppbp",label:"Beat Backfist (P-P-←+P)",startup:9,active:5,recovery:16,damage:16,hitLevel:"high",knockback:1.5,blockPush:1.4,launchY:0,hitstun:24,blockstun:13,hitstop:4,activeLimb:"wristR",reachOffset:.13,hitRadius:.16,lungeSpeed:2.6,chainWindowStart:4,nextChainK:"ppbpK",sfxHeavy:!0},ppbpK:{id:"ppbpK",label:"Beat Spin Kick (P-P-←+P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"high",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},pk:{id:"pk",label:"Snap Kick (P-K)",startup:9,active:5,recovery:16,damage:17,hitLevel:"high",knockback:3.4,blockPush:2,launchY:0,hitstun:21,blockstun:13,hitstop:5,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:2.2,chainWindowStart:6,nextChainK:"kk",sfxHeavy:!0},ppk:{id:"ppk",label:"Roundhouse (P-P-K)",startup:10,active:5,recovery:19,damage:22,hitLevel:"high",knockback:3.4,blockPush:2.2,launchY:3.5,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.15,hitRadius:.18,lungeSpeed:2.5,sfxHeavy:!0},fp:{id:"fp",label:"Mid Elbow (→+P)",startup:10,active:5,recovery:16,damage:20,hitLevel:"mid",knockback:2.8,blockPush:1.9,launchY:2.4,hitstun:22,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.4,sfxHeavy:!0},bp:{id:"bp",label:"Signature Strike (←+P)",startup:11,active:5,recovery:18,damage:25,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.6,hitstun:26,blockstun:15,hitstop:8,activeLimb:"torso",reachOffset:.16,hitRadius:.2,lungeSpeed:3.8,sfxHeavy:!0},dashP:{id:"dashP",label:"Lunge Special (→→+P)",startup:10,active:6,recovery:18,damage:26,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.9,hitstun:26,blockstun:14,hitstop:8,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:4.2,sfxHeavy:!0},dfP:{id:"dfP",label:"Diagonal Strike (↘+P)",startup:10,active:5,recovery:16,damage:21,hitLevel:"mid",knockback:3.1,blockPush:2,launchY:3.4,hitstun:24,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.2,sfxHeavy:!0},dfK:{id:"dfK",label:"Diagonal Kick (↘+K)",startup:10,active:6,recovery:19,damage:20,hitLevel:"low",knockback:2.4,blockPush:1.8,launchY:2.8,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,isSweep:!0,sfxHeavy:!0},dashK:{id:"dashK",label:"Dash Special Kick (→→+K)",startup:11,active:6,recovery:21,damage:26,hitLevel:"mid",knockback:4.2,blockPush:2.4,launchY:4.4,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:4,sfxHeavy:!0},cp:{id:"cp",label:"Low Punch (↓+P)",startup:8,active:4,recovery:11,damage:9,hitLevel:"low",knockback:1.4,blockPush:1,launchY:0,hitstun:14,blockstun:9,hitstop:4,activeLimb:"wristL",reachOffset:.11,hitRadius:.15,lungeSpeed:.45},k:{id:"k",label:"High Side Kick (K)",startup:10,active:5,recovery:17,damage:19,hitLevel:"high",knockback:3.6,blockPush:2.1,launchY:0,hitstun:21,blockstun:13,hitstop:6,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:.9,chainWindowStart:5,nextChainK:"kk",sfxHeavy:!0},kk:{id:"kk",label:"Double Kick (K-K)",startup:10,active:5,recovery:19,damage:23,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:25,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,sfxHeavy:!0},fk:{id:"fk",label:"Launching Knee (→+K)",startup:11,active:5,recovery:19,damage:21,hitLevel:"mid",knockback:1.9,blockPush:1.8,launchY:6.6,hitstun:30,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.14,hitRadius:.18,lungeSpeed:3,sfxHeavy:!0},bk:{id:"bk",label:"Signature Kick (←+K)",startup:11,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:4.1,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},ck:{id:"ck",label:"Low Sweep (↓+K)",startup:11,active:5,recovery:21,damage:18,hitLevel:"low",knockback:1.9,blockPush:1.6,launchY:2.6,hitstun:28,blockstun:15,hitstop:6,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2,isSweep:!0,sfxHeavy:!0},sigPK:{id:"sigPK",label:"Special Strike (P+K)",startup:11,active:6,recovery:20,damage:28,hitLevel:"mid",knockback:4.4,blockPush:2.6,launchY:4.3,hitstun:30,blockstun:15,hitstop:9,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:3.4,sfxHeavy:!0},sigKG:{id:"sigKG",label:"Special Kick (K+G)",startup:12,active:6,recovery:21,damage:27,hitLevel:"high",knockback:4.5,blockPush:2.5,launchY:4.6,hitstun:30,blockstun:15,hitstop:9,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:3,sfxHeavy:!0},jp:{id:"jp",label:"Jump Punch",startup:6,active:12,recovery:10,damage:15,hitLevel:"mid",knockback:2.4,blockPush:1.6,launchY:0,hitstun:18,blockstun:12,hitstop:5,activeLimb:"wristR",reachOffset:.12,hitRadius:.17,lungeSpeed:0,isAir:!0},jk:{id:"jk",label:"Flying Kick",startup:20,active:6,recovery:44,damage:30,hitLevel:"mid",knockback:3.4,blockPush:2.8,launchY:3,hitstun:24,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:0,isAir:!0,sfxHeavy:!0},throw:{id:"throw",label:"Shoulder Throw (P+G)",startup:4,active:5,recovery:15,damage:34,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.14,hitRadius:.25,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwF:{id:"throwF",label:"Forward Command Throw (→+P+G)",startup:4,active:5,recovery:15,damage:40,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwB:{id:"throwB",label:"Back Command Throw (←+P+G)",startup:4,active:5,recovery:15,damage:42,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwBF:{id:"throwBF",label:"Special Command Throw (←→+P+G)",startup:4,active:6,recovery:16,damage:52,hitLevel:"throw",knockback:9,blockPush:0,launchY:5.8,hitstun:40,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.16,hitRadius:.27,lungeSpeed:.7,isThrow:!0,sfxHeavy:!0},pounce:{id:"pounce",label:"Pouncing Down Attack (↑+P)",startup:34,active:28,recovery:14,damage:24,hitLevel:"down",knockback:1.5,blockPush:0,launchY:0,hitstun:18,blockstun:0,hitstop:8,activeLimb:"wristR",reachOffset:.22,hitRadius:.65,lungeSpeed:0,hitsDowned:!0,isPounce:!0,sfxHeavy:!0},lowDown:{id:"lowDown",label:"Ground Down Strike (↓+P)",startup:8,active:6,recovery:14,damage:15,hitLevel:"down",knockback:1,blockPush:0,launchY:0,hitstun:14,blockstun:0,hitstop:6,activeLimb:"wristL",reachOffset:.28,hitRadius:.62,lungeSpeed:2,hitsDowned:!0,sfxHeavy:!0},lowKG:{id:"lowKG",label:"レッグスライサー Leg Slicer (↓+K+G)",startup:18,active:6,recovery:36,damage:26,hitLevel:"low",knockback:2.2,blockPush:1.8,launchY:2,hitstun:26,blockstun:16,hitstop:7,activeLimb:"ankleR",reachOffset:.22,hitRadius:.22,lungeSpeed:2.4,isSweep:!0,sfxHeavy:!0},somersault:{id:"somersault",label:"サマーソルトキック Somersault (↖+K)",startup:10,active:8,recovery:22,damage:26,hitLevel:"mid",knockback:3.4,blockPush:2.2,launchY:4.5,hitstun:30,blockstun:14,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.2,lungeSpeed:1.4,sfxHeavy:!0}},kr={akira:{bp:"鉄山靠 Tetsuzanko (←+P / ←→→+P+K)",bk:"連環腿 Renkantai (←+K)",dfP:"猛虎硬爬山 Mouko Kouhazan (↘+P / ↓→+P)",dfK:"側腿 Sokutai (↘+K)",dashP:"上歩頂肘 / 裡門頂肘 (→→+P)",dashK:"躍歩飛び蹴り Yakuho Kick (→→+K)",sigPK:"崩撃雲身双虎掌 Soukosho (P+K)",sigKG:"提膝弾腿 Teishitsu Dantai (K+G)",pppk:"八極連撃 (P-P-P-K)",throwLabel:"倒身捜腿 Toushin Soutai (→+P+G)",pounce:"震脚2連追い討ち (↑+P)"},pai:{bp:"燕青裏掌 Ensei Back Palm (←+P)",bk:"高蹴腿 High Crescent Kick (←+K)",dfP:"燕青崩拳 Ensei Upper (↘+P)",dfK:"旋裁腿 Low Spin Sweep (↘+K)",dashP:"翻身掌 Hanshinsho (→→+P)",dashK:"旋風脚 Senpukyaku (→→+K)",sigPK:"燕青連脚 Ensei Spin Kick (P+K)",sigKG:"燕青脚 Ensei Rising Kick (K+G)",lowKG:"旋裁腿 Low Spin Sweep (↓+K+G)",pppk:"燕青拳四連撃 (P-P-P-K)",throwLabel:"背負い投げ (P+G)",pounce:"燕青追い討ち (↑+P)"},lau:{bp:"斜上掌 Shajousho (←+P)",bk:"虎燕旋風脚 Spin Kick (←+K)",dfP:"虎砲 Kohou Upper Palm (↘+P)",dfK:"地掃腿 Low Spin Sweep (↘+K)",dashP:"虎燕突き Koen Thrust (→→+P)",dashK:"虎燕飛び蹴り Koen Jump Kick (→→+K)",sigPK:"虎燕連脚 Koen Spin Kick (P+K)",sigKG:"虎燕脚 Koen Crescent (K+G)",lowKG:"地掃腿 Low Spin Sweep (↓+K+G)",pppk:"虎燕四連撃 (P-P-P-K)",throwLabel:"虎燕投げ (P+G)",pounce:"虎燕追い討ち (↑+P)"},wolf:{bp:"ショートラリアット Lariat (←+P)",bk:"ローリングソバット Sobat (←+K)",dfP:"ボディブロー / アッパー (↘+P)",dfK:"ローニー / ミドルキック (↘+K)",dashP:"ボディプレス Body Press (→→+P)",dashK:"ドロップキック Dropkick (→→+K)",sigPK:"トマホークチョップ Chop (P+K)",sigKG:"フライングニールキック (K+G)",pppk:"パワーコンビネーション (P-P-P-K)",throwLabel:"ボディスラム / スープレックス (P+G)",pounce:"エルボードロップ追い討ち (↑+P)"},jeffry:{bp:"ハンマーパンチ Hammer (←+P)",bk:"ヒールキック Heel Kick (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"トーキック Toe Kick (↘+K)",dashP:"ヘッドバット Headbutt (→→+P)",dashK:"ヒップアタック / 飛び蹴り (→→+K)",sigPK:"ダブルハンマー Double (P+K)",sigKG:"ケンカキック Power Kick (K+G)",pppk:"パンクラチオン連撃 (P-P-P-K)",throwLabel:"バックドロップ / スープレックス (P+G)",pounce:"ボディスタンプ追い討ち (↑+P)"},kage:{bp:"霞掌打 / 裏拳 Uraken (←+P)",bk:"弧月蹴り Kogetsu Kick (←+K)",dfP:"水月掌 Suigetsu Palm (↘+P)",dfK:"影すくい Low Spin Sweep (↘+K)",dashP:"影滑り・前転突進 Roll (→→+P)",dashK:"龍尾閃 Dragon Roll Kick (→→+K)",sigPK:"葉隠疾風連撃 Shippu (P+K)",sigKG:"踵落とし Heel Drop (K+G)",lowKG:"弧月蹴り Kogetsu Kick (↓+K+G)",pppk:"葉隠四連撃 (P-P-P-K)",throwLabel:"肩車 / 葉隠投げ (P+G)",pounce:"忍法追い討ち (↑+P)"},sarah:{bp:"スピンバックナックル Backfist (←+P)",bk:"スピンハイキック Spin High Kick (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"ジャックナイフキック Jackknife (↘+K)",dashP:"ライジングエルボー Elbow (→→+P)",dashK:"ダッシュニー / フライングキック (→→+K)",sigPK:"ハイステップキック Step High Kick (P+K)",sigKG:"スピンサイドキック Spin Side (K+G)",lowKG:"レッグスライサー Leg Slicer (↓+K+G)",pppk:"マーシャル四連撃 (P-P-P-K)",throwLabel:"ネックブリーカー (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},jacky:{bp:"スピンバックナックル (←+P)",bk:"スピンヒールキック Spin (←+K)",dfP:"ライトニングアッパー (↘+P)",dfK:"サイドキック Side Kick (↘+K)",dashP:"ビートバックナックル Backfist (→→+P)",dashK:"ハイスピンキック Spin (→→+K)",sigPK:"ライトニングキック (P+K)",sigKG:"スピンサイドキック (K+G)",lowKG:"レッグスライサー Leg Slicer (↓+K+G)",pppk:"截拳道四連撃 (P-P-P-K)",throwLabel:"ブレーンバスター (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},dural:{bp:"クローム斜上掌 Chrome Bash (←+P)",bk:"クローム連環腿 Spin Kick (←+K)",dfP:"クローム猛虎硬爬山 (↘+P)",dfK:"クローム影すくい Sweep (↘+K)",dashP:"クロームボディプレス (→→+P)",dashK:"クローム旋風脚 High Spin (→→+K)",sigPK:"クローム鉄山靠 Tetsuzanko (P+K)",sigKG:"クロームスピンキック (K+G)",pppk:"デュラル四連撃 (P-P-P-K)",throwLabel:"クロームスープレックス (P+G)",pounce:"クローム追い討ち (↑+P)"}},Cr={akira:{throwB:{label:"伏虎・獅撲 Fukuho (←+P+G)",cmd:"← + P+G"},throwBF:{label:"龍尾推・大纏投げ Ryuubi (←→+P+G)",cmd:"← → + P+G"}},pai:{throwF:{label:"旋風投げ Senpu Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"燕青返し Ensei Return (←+P+G)",cmd:"← + P+G"},throwBF:{label:"燕青大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},lau:{throwB:{label:"虎燕巴投げ Koen Tomoe (←+P+G)",cmd:"← + P+G"},throwBF:{label:"虎燕大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},wolf:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"ダブルアームスープレックス (←+P+G)",cmd:"← + P+G"},throwBF:{label:"ジャイアントスイング Giant Swing (←→+P+G / ←↙↓↘→+P)",cmd:"←→+P+G / ←↙↓↘→+P"}},jeffry:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"バックブリーカー Backbreaker (←+P+G)",cmd:"← + P+G"},throwBF:{label:"スプラッシュマウンテン Splash Mountain (←→+P+G)",cmd:"← → + P+G"}},kage:{throwF:{label:"巴投げ Tomoe Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"十尺投げ Tenfoot Toss (←+P+G)",cmd:"← + P+G"},throwBF:{label:"葉隠返し Hagakure Throw (←→+P+G)",cmd:"← → + P+G"}},sarah:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},jacky:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},dural:{throwF:{label:"クロームスプラッシュマウンテン (→+P+G)",cmd:"→ + P+G"},throwB:{label:"クローム巴投げ (←+P+G)",cmd:"← + P+G"},throwBF:{label:"クロームジャイアントスイング (←→+P+G)",cmd:"← → + P+G"}}};function Ws(s,t){var i;const e=s.replace(/-2p$/,"").startsWith("akira")?"akira":s.replace(/-2p$/,"");return!!((i=Cr[e])!=null&&i[t])}function Fd(s,t){var a;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e;if(t==="throwF"||t==="throwB"||t==="throwBF"){const r=(a=Cr[i])==null?void 0:a[t];if(r)return r.label}const n=kr[i];if(n){if(t==="bp")return n.bp;if(t==="bk")return n.bk;if(t==="dfP")return n.dfP;if(t==="dfK")return n.dfK;if(t==="dashP")return n.dashP;if(t==="dashK")return n.dashK;if(t==="sigPK")return n.sigPK;if(t==="sigKG")return n.sigKG;if(t==="lowKG"&&n.lowKG)return n.lowKG;if(t==="pppk")return n.pppk;if(t==="throw")return n.throwLabel;if(t==="pounce")return n.pounce}return je[t].label}function hs(s,t,e,i){const n=s.replace(/-2p$/,""),a=n.startsWith("akira")?"akira":n;if(t==="p1")return e==="p"?"p2":"pk";if(t==="p2")return a==="akira"?null:e==="p"?a==="jacky"&&i.back?"ppbp":"p3":a==="wolf"||a==="jeffry"?null:"ppk";if(t==="p3"){if(e==="k"){if(a==="sarah"&&(i.up||i.back))return"somersault";if(a==="pai"||a==="lau"||a==="sarah"||a==="dural")return i.down?"pppkLow":"pppk";if(a==="kage")return"pppk"}return null}return t==="ppbp"?e==="k"&&a==="jacky"?"ppbpK":null:t==="k"?a==="sarah"?e==="p"?"kk":null:e==="k"&&a==="jacky"?"kk":null:t==="fp"&&e==="k"&&a==="sarah"?"pk":null}const vh={akira:"P-P (八門開打) · P-K",pai:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",lau:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",jacky:"P-P-P · P-P-K · P-P-←+P-K · P-K · K-K",sarah:"P-P-P-K · P-P-P-←+K (コンボサマー) · P-P-P-↓+K · P-P-K · P-K · K-P · →+P-K",kage:"P-P-P-K · P-P-K · P-K",wolf:"P-P-P (3連打) · P-K",jeffry:"P-P-P (3連打) · P-K",dural:"P-P-P-K · P-P-K · P-K"};function bl(s){var i;const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return!!((i=kr[e])!=null&&i.lowKG)}function zl(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return e==="akira"||e==="pai"||e==="dural"}function Sr(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return e==="sarah"||e==="pai"||e==="jacky"||e==="kage"||e==="dural"}function p1(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t,i=kr[e]??kr.akira,n=vh[e]??vh.akira,a=[["Move / Jump","A D W S (or ← → ↑ ↓) · Double-tap Dash"],["ROM Combos",n],["↘ + P",i.dfP],["↘ + K",i.dfK],["← + P",i.bp],["← + K",i.bk],["→→ + P",i.dashP],["→→ + K",i.dashK],["P + K (or I)",i.sigPK],["K + G (or O)",i.sigKG]];i.lowKG&&a.push(["↓ + K + G",i.lowKG]),Sr(e)&&a.push(["↖ + K (後上+K)","サマーソルトキック Somersault Kick"]),a.push([zl(e)?"↑+P / ↓+P":"↑ + P",`ダウン攻撃: ${i.pounce} (相手ダウン中)`],e==="akira"?["→ + P+G","倒身捜腿 (コマンド投げ・P+G単体投げなし)"]:["P + G (or U)",i.throwLabel]);const r=Cr[e];if(r)for(const o of["throwF","throwB","throwBF"]){const l=r[o];l&&a.push([l.cmd,l.label])}return a}function Bd(s){return s.startup+s.active+s.recovery}const f1={akira:{p1:[12,4,6,6],p2:[15,4,7,0],pk:[23,7,10,0],k:[25,7,11,0],fk:[25,7,11,0],bp:[30,8,16,0],bk:[43,5,13,0],dfP:[21,5,10,0],dfK:[28,5,10,0],dashP:[18,5,11,0],dashK:[35,5,14,0],sigPK:[16,3,8,0],sigKG:[28,6,12,0],lowDown:[25,8,17,0],pounce:[36,22,23,0]},pai:{p1:[15,3,6,6],p2:[18,3,6,7],p3:[15,4,7,7],pk:[30,7,11,0],ppk:[28,7,11,0],pppk:[37,8,14,0],pppkLow:[38,8,12,0],bp:[20,4,9,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[34,9,14,0],dashP:[40,14,23,0],dashK:[35,9,14,0],sigPK:[33,8,13,0],sigKG:[30,6,11,0],k:[24,7,10,0],fk:[24,7,10,0],lowDown:[25,9,13,0],pounce:[41,19,21,0],somersault:[30,4,12,0]},lau:{p1:[16,4,6,6],p2:[19,3,7,7],p3:[20,5,8,8],pk:[30,7,11,0],ppk:[30,7,11,0],pppk:[38,9,15,0],pppkLow:[38,8,12,0],bp:[25,6,11,0],bk:[36,10,15,0],dfP:[25,5,10,0],dfK:[36,10,15,0],dashP:[24,5,11,0],dashK:[25,9,15,0],sigPK:[40,14,23,0],sigKG:[30,6,11,0],k:[25,7,11,0],fk:[25,7,11,0],pounce:[35,19,25,0]},jacky:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,3,7,0],ppbp:[20,5,8,8],ppbpK:[30,7,11,0],pk:[28,7,10,0],ppk:[28,7,11,0],bp:[24,6,11,0],bk:[25,8,13,0],dfP:[24,5,11,0],dfK:[30,7,11,0],dashP:[20,5,10,0],dashK:[36,10,15,0],sigPK:[28,6,11,0],sigKG:[27,8,13,0],k:[24,7,10,9],fk:[35,8,11,0],kk:[32,9,14,0],pounce:[43,19,20,0],somersault:[30,4,12,0]},sarah:{p1:[11,3,5,5],p2:[15,4,6,6],p3:[16,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[40,5,12,0],pppkLow:[38,11,18,0],bp:[24,6,11,0],bk:[28,6,9,0],dfP:[24,6,10,0],dfK:[25,6,10,0],lowKG:[30,9,12,0],dashP:[20,6,9,0],dashK:[34,7,11,0],sigPK:[24,7,10,0],sigKG:[27,10,13,0],k:[24,6,9,8],fp:[20,6,8,7],fk:[35,8,11,0],kk:[21,2,11,0],pounce:[43,19,20,0],somersault:[30,4,12,0]},kage:{p1:[11,3,5,5],p2:[14,3,6,6],p3:[15,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],bp:[40,12,20,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[39,11,17,0],dashP:[23,4,11,0],dashK:[60,10,18,0],sigPK:[58,9,18,0],sigKG:[40,5,13,0],k:[24,6,10,0],fk:[24,6,10,0],pounce:[45,25,26,0],somersault:[30,6,13,0]},wolf:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[35,6,14,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[44,12,22,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[29,7,12,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[37,18,19,0]},jeffry:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[25,6,11,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[23,4,11,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[27,8,13,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[56,15,16,0]},dural:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,4,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],pppkLow:[35,9,14,0],bp:[25,6,11,0],bk:[43,5,13,0],dfP:[21,5,10,0],dfK:[39,11,17,0],dashP:[44,12,22,0],dashK:[35,9,14,0],sigPK:[30,8,16,0],sigKG:[27,8,13,0],k:[25,7,11,0],fk:[35,8,11,0],lowDown:[25,9,13,0],pounce:[65,25,26,0],somersault:[30,4,12,0]}};function Dn(s,t){var r;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e,n=(r=f1[i])==null?void 0:r[t];if(n){const[o,l,c,u]=n,h=Math.max(4,l*2),d=Math.max(h+4,(c+1)*2),m=Math.max(d+6,o*2),v=u>0?Math.max(h+2,u*2):d;return{startup60:h,activeEnd60:d,total60:m,chain60:v}}const a=je[t];return{startup60:a.startup,activeEnd60:a.startup+a.active,total60:Bd(a),chain60:a.startup+a.active}}const He=new Float32Array(ni),bh={akira:{idle:{bank:2,id:138},walkFwd:{bank:2,id:546},walkBack:{bank:1,id:32},p1:{bank:2,id:166},p1Far:{bank:2,id:167},p2:{bank:2,id:169},p3:{bank:2,id:168},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:2,id:206},ppk:{bank:1,id:5},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:4},bk:{bank:2,id:454},dfP:{bank:2,id:1},dfK:{bank:1,id:52},dashP:{bank:1,id:240},dashK:{bank:1,id:57},sigPK:{bank:2,id:168},sigKG:{bank:1,id:86},pppk:{bank:1,id:57},kk:{bank:1,id:3},throwAtk:{bank:2,id:572},throwDef:{bank:2,id:573},throwMeta:{total30:32,slam30:16,atkEnd:[.21,-.02],defEnd:[-.25,.85],defEndKdYawOffset:-1.222,atkEndsGrounded:!1,damage:50},cmdThrows:{throwB:{atk:{bank:2,id:243},def:{bank:2,id:244},meta:{total30:47,slam30:33,atkEnd:[.1,.33],defEnd:[-1.48,1.62],defEndKdYawOffset:-2.279,atkEndsGrounded:!1,damage:30}},throwBF:{atk:{bank:2,id:178},def:{bank:2,id:179},meta:{total30:55,slam30:33,atkEnd:[0,.21],defEnd:[0,-2.54],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:50}}},pounce:{bank:2,id:196},lowDown:{bank:2,id:503},victoryA:{bank:1,id:90},victoryB:{bank:2,id:56}},pai:{idle:{bank:2,id:128},walkFwd:{bank:2,id:473},walkBack:{bank:1,id:32},p1:{bank:2,id:329},p1Far:{bank:2,id:330},p2:{bank:2,id:332},p3:{bank:2,id:336},pk:{bank:2,id:64},k:{bank:2,id:375},fk:{bank:2,id:378},fp:{bank:2,id:331},ppk:{bank:2,id:132},cp:{bank:2,id:355},ck:{bank:2,id:374},bp:{bank:2,id:331},bk:{bank:1,id:198},dfP:{bank:2,id:317},dfK:{bank:2,id:524},lowKG:{bank:2,id:524},dashP:{bank:2,id:601},dashK:{bank:2,id:523},sigPK:{bank:1,id:8},sigKG:{bank:1,id:193},somersault:{bank:2,id:538},pppk:{bank:2,id:525},pppkLow:{bank:2,id:131},kk:{bank:2,id:376},throwAtk:{bank:2,id:6},throwDef:{bank:2,id:7},throwMeta:{total30:60,slam30:37,atkEnd:[.1,0],defEnd:[-1,.2],defEndKdYawOffset:-.782,atkEndsGrounded:!1,damage:50},cmdThrows:{throwF:{atk:{bank:2,id:42},def:{bank:2,id:43},meta:{total30:47,slam30:34,atkEnd:[-.34,.07],defEnd:[0,1.5],defEndKdYawOffset:-.007,atkEndsGrounded:!0,damage:60}},throwB:{atk:{bank:2,id:570},def:{bank:2,id:571},meta:{total30:39,slam30:20,atkEnd:[-.45,1.21],defEnd:[-.75,1.74],defEndKdYawOffset:-1.939,atkEndsGrounded:!1,damage:50}},throwBF:{atk:{bank:2,id:496},def:{bank:2,id:497},meta:{total30:60,slam30:21,atkEnd:[-.38,4.45],defEnd:[-.38,2.53],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:60}}},pounce:{bank:2,id:246},lowDown:{bank:2,id:595},victoryA:{bank:2,id:60},victoryB:{bank:2,id:109}},lau:{idle:{bank:1,id:217},walkFwd:{bank:2,id:471},walkBack:{bank:1,id:32},p1:{bank:2,id:61},p1Far:{bank:2,id:62},p2:{bank:2,id:80},p3:{bank:2,id:81},pk:{bank:2,id:64},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:2,id:205},ppk:{bank:2,id:391},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:582},dfP:{bank:2,id:230},dfK:{bank:2,id:180},lowKG:{bank:2,id:180},dashP:{bank:2,id:601},dashK:{bank:2,id:587},sigPK:{bank:1,id:8},sigKG:{bank:1,id:193},pppk:{bank:2,id:98},pppkLow:{bank:2,id:131},kk:{bank:1,id:86},throwAtk:{bank:2,id:247},throwDef:{bank:2,id:248},throwMeta:{total30:64,slam30:45,atkEnd:[-.08,.86],defEnd:[-.16,-.41],defEndKdYawOffset:2.586,atkEndsGrounded:!1,damage:40},cmdThrows:{throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:60}},throwBF:{atk:{bank:2,id:19},def:{bank:2,id:20},meta:{total30:83,slam30:50,atkEnd:[1.2,.7],defEnd:[0,.1],defEndKdYawOffset:2.606,atkEndsGrounded:!1,damage:80}}},pounce:{bank:2,id:139},victoryA:{bank:2,id:59},victoryB:{bank:2,id:58}},wolf:{idle:{bank:1,id:211},walkFwd:{bank:2,id:469},walkBack:{bank:1,id:32},p1:{bank:2,id:340},p1Far:{bank:2,id:341},p2:{bank:2,id:343},p3:{bank:2,id:164},pk:{bank:1,id:99},k:{bank:2,id:385},fk:{bank:1,id:57},fp:{bank:2,id:341},ppk:{bank:1,id:103},cp:{bank:2,id:357},ck:{bank:2,id:384},bp:{bank:2,id:446},bk:{bank:2,id:519},dfP:{bank:2,id:164},dfK:{bank:2,id:517},dashP:{bank:2,id:31},dashK:{bank:2,id:144},sigPK:{bank:2,id:342},sigKG:{bank:2,id:386},pppk:{bank:1,id:57},kk:{bank:2,id:388},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:70},cmdThrows:{throwF:{atk:{bank:2,id:145},def:{bank:2,id:146},meta:{total30:90,slam30:57,atkEnd:[0,.26],defEnd:[-.11,1.6],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:50},def:{bank:2,id:51},meta:{total30:92,slam30:58,atkEnd:[0,1.35],defEnd:[0,-.08],defEndKdYawOffset:-3.129,atkEndsGrounded:!1,damage:60}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:227},victoryA:{bank:2,id:54},victoryB:{bank:2,id:53}},jeffry:{idle:{bank:1,id:227},walkFwd:{bank:2,id:489},walkBack:{bank:1,id:229},p1:{bank:2,id:347},p1Far:{bank:2,id:348},p2:{bank:2,id:350},p3:{bank:2,id:418},pk:{bank:1,id:99},k:{bank:2,id:380},fk:{bank:1,id:57},fp:{bank:2,id:348},ppk:{bank:1,id:103},cp:{bank:2,id:358},ck:{bank:2,id:379},bp:{bank:2,id:161},bk:{bank:2,id:519},dfP:{bank:2,id:160},dfK:{bank:2,id:517},dashP:{bank:2,id:433},dashK:{bank:2,id:144},sigPK:{bank:2,id:349},sigKG:{bank:2,id:541},pppk:{bank:1,id:57},kk:{bank:2,id:383},throwAtk:{bank:2,id:48},throwDef:{bank:2,id:49},throwMeta:{total30:89,slam30:58,atkEnd:[0,1.19],defEnd:[0,0],defEndKdYawOffset:1.585,atkEndsGrounded:!0,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:526},def:{bank:2,id:527},meta:{total30:127,slam30:114,atkEnd:[0,.71],defEnd:[2.96,.87],defEndKdYawOffset:-1.562,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:46},def:{bank:2,id:47},meta:{total30:80,slam30:36,atkEnd:[-.72,1.29],defEnd:[.11,.11],defEndKdYawOffset:2.639,atkEndsGrounded:!1,damage:50}},throwBF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:504},victoryA:{bank:2,id:105},victoryB:{bank:2,id:55}},kage:{idle:{bank:1,id:232},walkFwd:{bank:2,id:491},walkBack:{bank:1,id:32},p1:{bank:2,id:318},p1Far:{bank:2,id:319},p2:{bank:2,id:321},p3:{bank:2,id:325},pk:{bank:1,id:99},k:{bank:2,id:365},fk:{bank:2,id:368},fp:{bank:2,id:203},ppk:{bank:1,id:103},cp:{bank:2,id:356},ck:{bank:2,id:364},bp:{bank:2,id:320},bk:{bank:2,id:580},dfP:{bank:2,id:317},dfK:{bank:2,id:276},lowKG:{bank:2,id:580},dashP:{bank:2,id:393},dashK:{bank:2,id:270},sigPK:{bank:2,id:506},sigKG:{bank:2,id:258},somersault:{bank:2,id:528},pppk:{bank:1,id:101},kk:{bank:2,id:276},throwAtk:{bank:1,id:36},throwDef:{bank:1,id:37},throwMeta:{total30:40,slam30:29,atkEnd:[-.11,.96],defEnd:[.55,.49],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:186},def:{bank:2,id:187},meta:{total30:50,slam30:28,atkEnd:[.01,1.23],defEnd:[-.12,2.42],defEndKdYawOffset:-1.016,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:78},def:{bank:2,id:79},meta:{total30:70,slam30:59,atkEnd:[0,1.51],defEnd:[0,-.58],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:40}},throwBF:{atk:{bank:2,id:92},def:{bank:2,id:93},meta:{total30:46,slam30:29,atkEnd:[0,.76],defEnd:[.2,1.83],defEndKdYawOffset:-.776,atkEndsGrounded:!1,damage:50}}},pounce:{bank:2,id:508},victoryA:{bank:2,id:112},victoryB:{bank:2,id:110}},sarah:{idle:{bank:1,id:212},walkFwd:{bank:2,id:485},walkBack:{bank:1,id:214},p1:{bank:2,id:307},p1Far:{bank:2,id:308},p2:{bank:2,id:261},p3:{bank:2,id:262},pk:{bank:1,id:95},k:{bank:2,id:370},fk:{bank:2,id:215},fp:{bank:1,id:56},ppk:{bank:1,id:103},cp:{bank:2,id:354},ck:{bank:2,id:369},bp:{bank:2,id:226},bk:{bank:2,id:39},dfP:{bank:2,id:317},dfK:{bank:2,id:625},lowKG:{bank:2,id:272},dashP:{bank:2,id:309},dashK:{bank:2,id:463},sigPK:{bank:2,id:373},sigKG:{bank:2,id:529},somersault:{bank:2,id:538},pppk:{bank:2,id:266},pppkLow:{bank:2,id:630},kk:{bank:2,id:632},throwAtk:{bank:1,id:237},throwDef:{bank:1,id:238},throwMeta:{total30:57,slam30:26,atkEnd:[-.1,.9],defEnd:[.75,.39],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:50},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:50}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:108},victoryB:{bank:2,id:107}},jacky:{idle:{bank:1,id:212},walkFwd:{bank:2,id:453},walkBack:{bank:1,id:214},p1:{bank:2,id:147},p1Far:{bank:2,id:148},p2:{bank:2,id:150},p3:{bank:2,id:154},pk:{bank:2,id:274},k:{bank:2,id:416},fk:{bank:2,id:213},fp:{bank:2,id:199},ppk:{bank:1,id:103},ppbp:{bank:2,id:199},ppbpK:{bank:2,id:64},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:226},bk:{bank:2,id:628},dfP:{bank:2,id:317},dfK:{bank:2,id:272},lowKG:{bank:2,id:272},dashP:{bank:2,id:199},dashK:{bank:2,id:177},sigPK:{bank:2,id:411},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:2,id:64},kk:{bank:2,id:225},throwAtk:{bank:2,id:33},throwDef:{bank:2,id:34},throwMeta:{total30:80,slam30:61,atkEnd:[-.45,.92],defEnd:[-.63,2],defEndKdYawOffset:.207,atkEndsGrounded:!0,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:50}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:57},victoryB:{bank:2,id:111}},dural:{idle:{bank:1,id:18},walkFwd:{bank:1,id:30},walkBack:{bank:1,id:32},p1:{bank:1,id:0},p1Far:{bank:1,id:132},p2:{bank:1,id:59},p3:{bank:1,id:60},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:57},fp:{bank:1,id:56},ppk:{bank:1,id:103},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:454},dfP:{bank:2,id:1},dfK:{bank:2,id:276},dashP:{bank:2,id:31},dashK:{bank:2,id:523},sigPK:{bank:2,id:4},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:1,id:101},pppkLow:{bank:1,id:9},kk:{bank:1,id:3},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:70},cmdThrows:{throwF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:100}},throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:60}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:197},lowDown:{bank:2,id:595},victoryA:{bank:1,id:90},victoryB:{bank:1,id:90}}};function Lt(s,t){return t.bank===2?s.bank2.get(t.id)??s.bank1.get($t.p3):s.bank1.get(t.id)}function xl(s){if(!s)return"akira";const t=s.replace(/-2p$/,"");return t.startsWith("akira")?"akira":t}function Hl(s){const t=xl(s);return bh[t]??bh.akira}function _l(s,t="throw"){var i;const e=Hl(s);return t!=="throw"&&((i=e.cmdThrows)!=null&&i[t])?e.cmdThrows[t]:{atk:e.throwAtk,def:e.throwDef,meta:e.throwMeta}}function xh(s,t,e,i=!1){const n=Hl(t);if(e==="p1")return Lt(s,i?n.p1Far:n.p1);if(e==="p2")return Lt(s,n.p2);if(e==="p3")return Lt(s,n.p3);if(e==="k")return Lt(s,n.k);if(e==="pk")return Lt(s,n.pk);if(e==="fk")return Lt(s,n.fk);if(e==="fp")return Lt(s,n.fp);if(e==="ppk")return Lt(s,n.ppk);if(e==="cp")return Lt(s,n.cp);if(e==="ck")return Lt(s,n.ck);if(e==="bp")return Lt(s,n.bp);if(e==="bk")return Lt(s,n.bk);if(e==="dfP")return Lt(s,n.dfP);if(e==="dfK")return Lt(s,n.dfK);if(e==="dashP")return Lt(s,n.dashP);if(e==="dashK")return Lt(s,n.dashK);if(e==="sigPK")return Lt(s,n.sigPK);if(e==="sigKG")return Lt(s,n.sigKG);if(e==="lowKG")return Lt(s,n.lowKG??n.ck);if(e==="somersault")return Lt(s,n.somersault??n.sigKG);if(e==="pppk")return Lt(s,n.pppk);if(e==="pppkLow")return Lt(s,n.pppkLow??n.pppk);if(e==="ppbp")return Lt(s,n.ppbp??n.p3);if(e==="ppbpK")return Lt(s,n.ppbpK??n.ppk);if(e==="kk")return Lt(s,n.kk);if(e==="lowDown")return Lt(s,n.lowDown??n.cp)}function m1(s,t){const e=t.bank1,i=Hl(s.fighterId);if(s.directRomMotion){const n=s.directRomMotion,a=Lt(t,{bank:n.bank,id:n.id});if(a)return{clip:a,frameFloat:n.loop?n.frameFloat:Math.min(a.frameCount-1,Math.max(0,n.frameFloat)),loop:!!n.loop,useRomY:n.useRomY!==!1}}switch(s.state){case"idle":case"char_select":return{clip:Lt(t,i.idle)??e.get($t.idle),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"walk_fwd":return{clip:Lt(t,i.walkFwd)??e.get($t.walkFwd),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"walk_back":return{clip:Lt(t,i.walkBack)??e.get($t.walkBack),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"dash_fwd":{const n=s.stateFrame*.5;if(n<13){const o=t.bank2.get(558)??e.get($t.dashFwd);return{clip:o,frameFloat:o?Math.min(o.frameCount-1,n):0,loop:!1,useRomY:!0}}const a=(n-13)%12;return{clip:a<6?t.bank2.get(559)??t.bank2.get(561)??e.get($t.dashFwd):t.bank2.get(561)??t.bank2.get(559)??e.get($t.dashFwd),frameFloat:a<6?a:a-6,loop:!1,useRomY:!0}}case"backstep":{const n=e.get($t.backstep);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"crouch":return{clip:e.get($t.crouch),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"guard_high":{if(s.guardBlockFrames&&s.guardBlockFrames>0&&s.guardBlockClipId){const n=e.get(s.guardBlockClipId)??e.get($t.guardHigh),a=Math.max(1,s.guardBlockTotal??20),r=Math.max(0,a-s.guardBlockFrames);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,r*.5):0,loop:!1,useRomY:!0}}return{clip:e.get($t.guardHigh),frameFloat:0,loop:!1,useRomY:!0}}case"guard_low":{if(s.guardBlockFrames&&s.guardBlockFrames>0&&s.guardBlockClipId){const n=e.get(s.guardBlockClipId)??e.get($t.guardLow),a=Math.max(1,s.guardBlockTotal??20),r=Math.max(0,a-s.guardBlockFrames);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,r*.5):0,loop:!1,useRomY:!0}}return{clip:e.get($t.guardLow),frameFloat:0,loop:!1,useRomY:!0}}case"jump":{const n=e.get($t.jump),a=Math.max(.12,Math.min(.88,.5-s.vy/17.5));return{clip:n,frameFloat:n?a*(n.frameCount-1):0,loop:!1,useRomY:!1}}case"attack":{const n=s.moveId??"p1",a=je[n];let r;if(n==="p1")r=Lt(t,s.p1IsFar?i.p1Far:i.p1);else if(n==="p2")r=Lt(t,i.p2);else if(n==="p3")r=Lt(t,i.p3);else if(n==="k")r=Lt(t,i.k);else if(n==="pk")r=Lt(t,i.pk);else if(n==="fk")r=Lt(t,i.fk);else if(n==="fp")r=Lt(t,i.fp);else if(n==="ppk")r=Lt(t,i.ppk);else if(n==="cp")r=Lt(t,i.cp);else if(n==="ck")r=Lt(t,i.ck);else if(n==="bp")r=Lt(t,i.bp);else if(n==="bk")r=Lt(t,i.bk);else if(n==="dfP")r=Lt(t,i.dfP);else if(n==="dfK")r=Lt(t,i.dfK);else if(n==="dashP")r=Lt(t,i.dashP);else if(n==="dashK")r=Lt(t,i.dashK);else if(n==="sigPK")r=Lt(t,i.sigPK);else if(n==="sigKG")r=Lt(t,i.sigKG);else if(n==="lowKG")r=Lt(t,i.lowKG??i.ck);else if(n==="somersault")r=Lt(t,i.somersault??i.sigKG);else if(n==="pppk")r=Lt(t,i.pppk);else if(n==="pppkLow")r=Lt(t,i.pppkLow??i.pppk);else if(n==="ppbp")r=Lt(t,i.ppbp??i.p3);else if(n==="ppbpK")r=Lt(t,i.ppbpK??i.ppk);else if(n==="kk")r=Lt(t,i.kk);else if(n==="throw"||n==="throwF"||n==="throwB"||n==="throwBF")r=Lt(t,i.p1)??e.get($t.p1);else if(n==="pounce"){const c=(s.fighterId??"").replace(/-2p$/,"");s.pounceIsHigh&&c==="jeffry"?r=t.bank2.get(85)??Lt(t,i.pounce)??e.get(15):s.pounceIsHigh&&c==="kage"?r=t.bank2.get(197)??Lt(t,i.pounce)??e.get(15):r=Lt(t,i.pounce)??e.get(15)}else if(n==="lowDown")r=Lt(t,i.lowDown??i.cp);else if(n==="jp"){const c=xl(s.fighterId);c==="lau"||c==="pai"?r=t.bank2.get(449)??e.get(123):c==="jacky"||c==="sarah"?r=t.bank2.get(278)??e.get(123):c==="kage"?r=t.bank2.get(268)??e.get(123):r=e.get(123)??e.get($t.jp)}else if(n==="jk"){const c=xl(s.fighterId);s.jumpAttackKind==="short"?c==="lau"?r=t.bank2.get(587):c==="pai"||c==="sarah"||c==="kage"?r=t.bank2.get(516):c==="wolf"||c==="jeffry"?r=t.bank2.get(517):r=e.get(51):s.jumpAttackKind==="shortBack"?c==="sarah"?r=t.bank2.get(612):c==="jacky"?r=t.bank2.get(614):c==="kage"?r=t.bank2.get(617):r=e.get(51):s.jumpAttackKind==="highFwd"?c==="akira"||c==="lau"||c==="jacky"||c==="kage"?r=t.bank2.get(599):c==="wolf"||c==="jeffry"?r=t.bank2.get(144):c==="sarah"?r=t.bank2.get(254):c==="pai"?r=t.bank2.get(125):r=e.get(12):s.jumpAttackKind==="highBack"?r=c==="wolf"||c==="jeffry"?t.bank2.get(521):e.get(15):s.jumpAttackKind==="highMid"?r=e.get(13):s.jumpAttackKind==="highLow"?r=e.get(14):c==="kage"?r=t.bank2.get(481):c==="wolf"||c==="jeffry"?r=t.bank2.get(520):r=e.get(12),r=r??e.get(12)??e.get($t.jk)}r=r??Lt(t,i.p1)??e.get($t.p1);const o=n==="jk"&&s.jumpAttackKind==="highBack"&&s.y<=.05,l=r?Math.min(r.frameCount-1,s.moveFrame*.5):0;return{clip:r,frameFloat:l,loop:!1,useRomY:!a.isAir||o}}case"throw_exec":{const n=s.stateFrame*.5,a=_l(s.fighterId,s.activeThrowSlot??"throw"),r=a.meta.followUpClip;if(r&&n>=r.start30){const l=Lt(t,r.ref),c=Math.min(((l==null?void 0:l.frameCount)??r.dur30)-1,Math.max(0,n-r.start30));return{clip:l,frameFloat:c,loop:!1,useRomY:!0,addRootXZ:r.addOffsetXZ}}return{clip:Lt(t,a.atk),frameFloat:n,loop:!1,useRomY:!0}}case"thrown":{const n=_l(s.throwAttackerId,s.activeThrowSlot??"throw");return{clip:Lt(t,n.def)??e.get($t.knockdown),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}case"hitstun":return{clip:e.get(s.hitstunLow?$t.hitLow:$t.hitHigh),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0};case"juggle":{const n=e.get($t.juggle),a=Math.min(19,4+s.stateFrame*.55);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,a):0,loop:!1,useRomY:!0}}case"knockdown":case"ko":{if(s.downHitReactFrames&&s.downHitReactFrames>0){const a=26-s.downHitReactFrames;if(a<6){const o=e.get(26)??e.get($t.knockdown);return{clip:o,frameFloat:o?Math.min(o.frameCount-1,27+a*.35):0,loop:!1,useRomY:!0}}const r=e.get(116)??e.get($t.knockdown);return{clip:r,frameFloat:r?Math.min(r.frameCount-1,(a-6)*.25):0,loop:!1,useRomY:!0}}if(s.postThrowDown)return{clip:e.get(116)??e.get($t.knockdown),frameFloat:0,loop:!1,useRomY:!0};const n=e.get(26)??e.get($t.knockdown);return s.airLandBounce?{clip:n,frameFloat:n?Math.min(n.frameCount-1,19+s.stateFrame*.5):0,loop:!1,useRomY:!0}:{clip:n,frameFloat:n?Math.min(n.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"getup":{const n=s.getupKind??"normal",a=n==="midKick"?119:n==="lowKick"?115:n==="rollFwd"?136:n==="rollBack"?128:n==="rollLeft"?93:n==="rollRight"?92:$t.getup,r=e.get(a)??e.get($t.getup),o=n==="midKick"||n==="lowKick"?72:n==="rollFwd"?80:n==="rollLeft"||n==="rollRight"?70:60,l=Math.min(1,s.stateFrame/o);return{clip:r,frameFloat:r?l*(r.frameCount-1):0,loop:!1,useRomY:!0}}case"ringout":{if(s.ringoutKind==="fwd"){const a=t.bank2.get(590)??e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="back"){const a=e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="downFwd"){const a=e.get(83)??e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="downBack"){const a=e.get(73)??e.get($t.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.y<=-.46||s.airLandBounce||s.postThrowDown)return{clip:e.get(116)??e.get($t.knockdown),frameFloat:0,loop:!1,useRomY:!0};const n=e.get(26)??e.get($t.juggle);return{clip:n,frameFloat:n?Math.min(18,10+s.stateFrame*.45):0,loop:!1,useRomY:!0}}case"victory":{const n=s.victoryVariant===1?i.victoryB:i.victoryA;return{clip:Lt(t,n)??e.get(90),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}}}function g1(s,t,e){const[i]=s.def.stanceHandOpen??[.6,.6],n=.5+.5*Math.sin(e*3.2);switch(t.state){case"idle":case"char_select":case"walk_fwd":case"walk_back":{const a=Math.max(.05,Math.min(1,i+(n-.5)*.3));return[a,a,.24]}case"dash_fwd":case"backstep":return[.75,.75,.32];case"crouch":return[.35,.35,.25];case"guard_high":case"guard_low":return[.15,.15,.4];case"jump":return[.9,.9,.3];case"attack":{const a=t.moveId??"p1",r=je[a],o=Math.max(1,Bd(r)),l=Math.min(1,t.moveFrame/o),c=l>=.12&&l<=.72;return a==="p3"||a==="fp"||a==="bp"||a==="sigPK"?c?[1,1,.55]:[.15,.15,.35]:a==="p1"||a==="p2"||a==="cp"||a==="jp"||a==="dashP"||a==="pounce"||a==="lowDown"?c?[0,0,.55]:[i,i,.3]:a==="throw"||a==="throwF"||a==="throwB"||a==="throwBF"?l<.65?[1,1,.7]:[.85,.85,.4]:[.95,.95,.4]}case"throw_exec":return[.05,.05,.55];case"thrown":case"hitstun":case"juggle":case"knockdown":case"ringout":case"ko":return[1,1,.5];case"getup":return[.85,.85,.3];case"victory":return[.05,.05,.25]}}function _h(s,t,e,i,n,a=1/60){var y;if(!n||n.bank1.size===0)return;const r=m1(t,n),o=r.clip??n.bank1.get($t.idle);if(!o)return;Cd(o,r.frameFloat,r.loop,He),t.state==="char_select"&&(t.fighterId==="jeffry"||t.fighterId==="jeffry-2p")&&(He[14]+=.58,He[15]+=.28,He[21]-=.3),r.addRootXZ&&(He[0]+=r.addRootXZ[0],He[2]+=r.addRootXZ[1]);const l=t.state==="getup"&&(t.getupKind==="rollFwd"||t.getupKind==="rollBack"||t.getupKind==="rollLeft"||t.getupKind==="rollRight");if(l&&o){const _=o.frameCount;He[0]-=o.channels[0],He[2]-=o.channels[2*_]}if(t.state==="juggle"){const _=Math.min(1,t.stateFrame/16);let P=.86*(1-_)+.1*_;if(t.vy<=0&&t.y<.55){const A=Math.max(0,Math.min(1,t.y/.55));P=Math.min(P,.1+A*.24)}He[1]=P}t.state==="attack"&&t.moveId==="pounce"&&(He[0]=0,He[1]=t.y>.05?Math.max(.08,Math.min(1,He[1])):Math.max(.08,He[1]),He[2]=0);const c=t.state==="throw_exec"||t.state==="thrown"||!!((y=t.directRomMotion)!=null&&y.useRomXZ),u=t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"),h=(t.state==="knockdown"||t.state==="ko")&&(!!t.postThrowDown||!!t.airLandBounce)&&t.stateFrame<=2,d=t.state==="attack"&&(t.moveId==="pppkLow"||t.moveId==="dfK"||t.moveId==="pppk"),m=t.state==="knockdown"||t.state==="ko",v=c?t.stateFrame<=1?1:r.addRootXZ?.62:.88:h||d||r.allowNegativeRootY||l&&t.stateFrame<=1?1:m?t.stateFrame<=1?.72:1:t.state==="juggle"?.85:t.state==="attack"?t.moveFrame<=1?.82:.95:t.state==="hitstun"?.65:.36,p=!c&&!u&&!r.allowNegativeRootY&&r.useRomY&&t.state!=="knockdown"&&t.state!=="ko"&&t.state!=="juggle"&&He[1]>=.35&&(t.state!=="victory"||He[1]<1.15);Ld(s,He,e,i,{applyRootXZ:c||u,applyRootY:r.useRomY,allowNegativeRootY:!!r.allowNegativeRootY,blendAlpha:v,groundFeet:p});const[g,f,M]=g1(s,t,e);Ln(s,g,f,M),Xv(s,t.state,t.stateFrame,t.victoryVariant??0,a>0?a:1/60),a>0&&pr(s,a,p&&Math.abs(s.rootPose.position.y)>0)}new F;const Zi=1048576,v1=8126464,b1=9437184;function x1(s){const t=Math.round((s&31)/31*255),e=Math.round((s>>5&31)/31*255),i=Math.round((s>>10&31)/31*255);return[t,e,i]}function yh(s,t,e){let i=0,n=0,a=0,r=0;const o=e*t*4;for(let h=0;h<t;h+=4){const d=o+h*4;i+=s[d],n+=s[d+1],a+=s[d+2],r++}if(r===0)return 725538;const l=Math.round(i/r)&255,c=Math.round(n/r)&255,u=Math.round(a/r)&255;return l<<16|c<<8|u}function _1(s,t){if(!s||s.byteLength<256)return null;const e=new DataView(s.buffer,s.byteOffset,s.byteLength),i=e.getUint32(0,!0);if(i<Zi+4||i>Zi+256)return null;const n=Math.floor((i-Zi)/4);if(t<0||t>=n)return null;const a=e.getUint32(t*4,!0)-Zi;if(a<0||a+40>s.byteLength)return null;const r=new Uint8Array(262144),o=new Uint16Array(4096);let l=e.getUint32(a,!0)-Zi,c=0;for(;l>=0&&l+8<=s.byteLength&&c<64;){c++;const _=e.getUint32(l,!0),P=e.getUint32(l+4,!0);if(_===0)break;const A=_-Zi;if(A>=0&&A+4<=s.byteLength){const T=e.getUint32(A,!0)*32,b=P-v1;b>=0&&b+T<=r.length&&A+4+T<=s.byteLength&&r.set(s.subarray(A+4,A+4+T),b)}l+=8}const u=e.getUint32(a+4,!0)-Zi;if(u>=0&&u+8<=s.byteLength){const _=e.getUint32(u,!0),P=e.getUint32(u+4,!0),A=_-b1>>1;for(let S=0;S<P;S++){const T=u+8+S*2;if(T+2>s.byteLength)break;const b=A+S;b>=0&&b<o.length&&(o[b]=e.getUint16(T,!0))}}const h=[],d=[];for(let _=0;_<4;_++)h.push(e.getUint32(a+(2+_)*4,!0)-Zi),d.push(e.getUint32(a+(6+_)*4,!0)-Zi);const m=h[0]!==d[0],v=m?[...h,...d]:h,p=e.getUint32(v[0]+4,!0),g=e.getUint32(v[0]+8,!0);if(g===0||p===0||g>64||p>64)return null;const f=g*v.length*8,M=p*8,y=new Uint8Array(f*M*4);for(let _=0;_<v.length;_++){const P=v[_];if(P<0||P+12>s.byteLength)continue;const A=e.getUint32(P+4,!0),S=e.getUint32(P+8,!0);for(let T=0;T<A;T++)for(let b=0;b<S;b++){const x=P+12+(T*S+b)*2;if(x+2>s.byteLength)continue;const R=e.getUint16(x,!0),D=R&8191,L=R>>7&255,H=D*32,W=L*16,O=(_*S+b)*8,K=T*8;for(let V=0;V<8;V++){const rt=H+V*4,et=(K+V)*f;for(let nt=0;nt<8;nt++){const gt=r[rt+(nt>>1)],Ct=(nt&1)===0?gt>>4&15:gt&15,[X,N,Q]=x1(o[W+Ct]),J=(et+O+nt)*4;y[J]=X,y[J+1]=N,y[J+2]=Q,y[J+3]=255}}}}return{packIndex:t,width:f,height:M,rgba:y,topSkyColor:yh(y,f,1),bottomGroundColor:yh(y,f,M-2),twoLayers:m}}const Od=[{id:"akira",label:"Stage 8: Akira — Dawn (夜明け・チェッカー)",ringIds:[9,10],bgPack:7,bgmSlot:4},{id:"jacky",label:"Stage 1: Jacky — Beach (海岸・石畳)",ringIds:[0,1],bgPack:0,bgmSlot:15},{id:"jeffry",label:"Stage 2: Jeffry — Canyon (峡谷・ヘリポート)",ringIds:[14,15,16],bgPack:1,bgmSlot:3},{id:"sarah",label:"Stage 3: Sarah — City (夜景シティ・ネオン)",ringIds:[11,12,13],bgPack:3,bgmSlot:16},{id:"kage",label:"Stage 4: Kage — Mt. Fuji (富士山・丸石)",ringIds:[6,7,8],bgPack:4,bgmSlot:10},{id:"pai",label:"Stage 5: Pai — Lake (霧の湖畔・木板)",ringIds:[2,3],bgPack:6,bgmSlot:9},{id:"wolf",label:"Stage 6: Wolf — Sunset (夕陽・レンガ)",ringIds:[4,5],bgPack:2,bgmSlot:14},{id:"lau",label:"Stage 7: Lau — Desert (砂漠・石板)",ringIds:[17,18,19],bgPack:5,bgmSlot:5},{id:"dural",label:"Final: Dural — Cyber Dawn (夜明け・ヘリポート)",ringIds:[14,15,16],bgPack:7,bgmSlot:13},{id:"none",label:"No Ring (Grid Only)",ringIds:null,bgPack:-1,bgmSlot:4}],Mh=new WeakMap;function y1(s,t){let e=Mh.get(s);return e||(e=new Map,Mh.set(s,e)),e.has(t)||e.set(t,_1(s,t)),e.get(t)??null}function M1(s,t){const e=new he,i=[],n=[],a=[];if(s==="none")return{group:e,geometries:i,materials:n,textures:a,fogColor:725538};const r=Od.find(d=>d.id===s),o=(r==null?void 0:r.bgPack)??7,l=t!=null&&t.stageBgRom&&o>=0?y1(t.stageBgRom,o):null;if(l){const{width:d,height:m,rgba:v,topSkyColor:p,bottomGroundColor:g}=l,f=new Uint8Array(v.length),M=d*4;for(let bt=0;bt<m;bt++){const zt=bt*M,I=(m-1-bt)*M;f.set(v.subarray(zt,zt+M),I)}const y=new wd(f,d,m,xi);y.colorSpace=mi,y.wrapS=ea,y.wrapT=tn,y.magFilter=bi,y.minFilter=bi,y.generateMipmaps=!1,y.needsUpdate=!0,a.push(y);const _=92,A={0:.38,1:.08,2:.08,3:.35,4:.06,5:.05,6:.06,7:.07}[o]??.08,S=m>=320?22:23,T=(S- -.55)/Math.max(.25,1-A),b=S-T,x=(S+b)*.5,R=new Bl(_,_,T,48,1,!0),D=R.getAttribute("uv");for(let bt=0;bt<D.count;bt++)D.setX(bt,1-D.getX(bt));D.needsUpdate=!0;const L=new Ji({map:y,side:qe,depthWrite:!1,fog:!1}),H=new be(R,L);H.position.y=x;const W={jacky:2.42,jeffry:-1.76,sarah:2.1,kage:.47,pai:-.75,wolf:1.38,lau:1.76,akira:2.45,dural:2.45};H.rotation.y=W[s]??0,H.frustumCulled=!1,H.renderOrder=-10,H.matrixAutoUpdate=!1,H.updateMatrix(),e.add(H),i.push(R),n.push(L);const O=new Ar(_+1,32);O.rotateX(Math.PI*.5);const K=new Ji({color:p,side:vi,depthWrite:!1,fog:!1}),V=new be(O,K);V.position.y=S-.1,V.frustumCulled=!1,V.renderOrder=-11,V.matrixAutoUpdate=!1,V.updateMatrix(),e.add(V),i.push(O),n.push(K);const rt=-.506,et=new yr(.1,_+.5,48,4);et.rotateX(-Math.PI*.5);const nt=et.getAttribute("position"),gt=new Float32Array(nt.count*3),Ct=new ee(g),X=Ct.clone().lerp(new ee(2634308),Ct.r+Ct.g+Ct.b<.25?.35:.14),N=X.clone().multiplyScalar(.55),Q=new ee;for(let bt=0;bt<nt.count;bt++){const zt=nt.getX(bt),I=nt.getZ(bt),Gt=Math.hypot(zt,I);if(Gt<4.5)Q.copy(N);else{const ot=Math.min(1,(Gt-4.5)/(_-4.5));Q.copy(X).lerp(Ct,Math.pow(ot,.7))}gt[bt*3]=Q.r,gt[bt*3+1]=Q.g,gt[bt*3+2]=Q.b}et.setAttribute("color",new Re(gt,3));const J=new Ji({vertexColors:!0,side:vi,fog:!1}),ct=new be(et,J);ct.position.y=rt,ct.frustumCulled=!1,ct.renderOrder=-6,ct.matrixAutoUpdate=!1,ct.updateMatrix(),e.add(ct),i.push(et),n.push(J);const _t=new yr(4.02,6.2,4,1);_t.rotateX(-Math.PI*.5),_t.rotateY(Math.PI*.25);const wt=new Ji({color:X.clone().multiplyScalar(.84),transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),Ot=new be(_t,wt);return Ot.position.y=rt+.002,Ot.frustumCulled=!1,Ot.renderOrder=-5,Ot.matrixAutoUpdate=!1,Ot.updateMatrix(),e.add(Ot),i.push(_t),n.push(wt),{group:e,geometries:i,materials:n,textures:a,fogColor:g}}const c=new Ol(92,16,10),u=new Ji({color:725538,side:qe,depthWrite:!1,fog:!1}),h=new be(c,u);return h.frustumCulled=!1,h.renderOrder=-10,e.add(h),i.push(c),n.push(u),{group:e,geometries:i,materials:n,textures:a,fogColor:725538}}const wh={jacky:{mode:1,pos:[0,3.239,20.363],look:[0,1.239,0]},jeffry:{mode:2,pos:[-4.98,3.239,0],look:[0,1.239,0]},sarah:{mode:1,pos:[0,.139,2.363],look:[0,1.239,0]},kage:{mode:2,pos:[3.73,.239,3.73],look:[0,1.239,0]},pai:{mode:1,pos:[0,19.239,5.363],look:[0,1.239,0]},wolf:{mode:2,pos:[-3.73,.239,3.73],look:[0,1.239,0]},lau:{mode:1,pos:[0,.239,5.363],look:[0,1.239,0]},akira:{mode:2,pos:[4.45,4.239,0],look:[0,1.239,0]},dural:{mode:1,pos:[0,3.239,16.5],look:[0,1.239,0]},none:{mode:1,pos:[0,3.239,14],look:[0,1.239,0]}};class w1{constructor(t){E(this,"container");E(this,"renderer");E(this,"scene");E(this,"camera");E(this,"controls");E(this,"modelGroup");E(this,"orientGroup");E(this,"arenaGroup");E(this,"mainMaterial");E(this,"p2Material");E(this,"stageMaterial");E(this,"shadowMaterial");E(this,"ringOutShadowMaterial");E(this,"wireframeMaterial");E(this,"normalLineMaterial");E(this,"gridHelper");E(this,"activeMesh",null);E(this,"activeWire",null);E(this,"activeShadow",null);E(this,"activeNormals",null);E(this,"currentDecoded",null);E(this,"sceneMode","single");E(this,"p1Rig",null);E(this,"p2Rig",null);E(this,"stageGeometries",[]);E(this,"stageRingHolder",null);E(this,"stageBackdropMaterials",[]);E(this,"stageBackdropTextures",[]);E(this,"stageWireMeshes",[]);E(this,"p1Pose","stance");E(this,"p2Pose","stance");E(this,"animTimeSec",0);E(this,"motionCatalog",null);E(this,"customArenaMotion",null);E(this,"simAccumSec",0);E(this,"combatStepCallback",null);E(this,"latestPlayFrame",null);E(this,"camCurrentPos",new F(.25,1.55,4.55));E(this,"camCurrentLook",new F(0,.92,0));E(this,"camDesiredPos",new F(.25,1.55,4.55));E(this,"camDesiredLook",new F(0,.92,0));E(this,"camAxisSide",1);E(this,"stageVerticalOffsetPct",0);E(this,"currentStageThemeId","akira");E(this,"charSelectMode",!1);E(this,"charSelectOffsetPx",[0,0]);E(this,"charSelectSkyTex",null);E(this,"wasIntroCam",!1);E(this,"wasReplay",!1);E(this,"wasVictoryCam",!1);E(this,"victoryCamTime",0);E(this,"replayBaseYaw",0);E(this,"replayOrbitDir",1);E(this,"_camWp1",new F);E(this,"_camWp2",new F);E(this,"p1DiscShadow");E(this,"p2DiscShadow");E(this,"tmpVecA",new F);E(this,"tmpVecB",new F);E(this,"renderFrameParity",0);E(this,"dynamicDprCeiling",1.5);E(this,"dynLowFpsStreak",0);E(this,"dynHighFpsStreak",0);E(this,"tgpSinLut",null);E(this,"rotAngle",0);E(this,"options",{shadingMode:"model1-rgb555",wireframe:!1,showNormals:!1,showShadow:!0,showGrid:!1,doubleSided:!0,autoRotate:!1,orientation:"model1-ydown",fpsCap:0,dprCap:1.5,qualityPreset:"balanced"});E(this,"rafId",0);E(this,"lastTick",performance.now());E(this,"lastRender",performance.now());E(this,"frameCounter",0);E(this,"fpsAccum",0);E(this,"telemetryCallback",null);E(this,"morphTickCallback",null);E(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.applyCameraViewOffset(),this.renderer.setSize(t,e)});this.container=t;let e=null;try{e=window.localStorage.getItem("vf1_graphics_quality_v1")}catch{e=null}const i=e==="low"||e==="ultra";this.renderer=new Sv({antialias:!i,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(263951,1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.options.dprCap)),this.renderer.setSize(t.clientWidth,t.clientHeight),t.appendChild(this.renderer.domElement),this.scene=new Ip,this.scene.background=new ee(263951),this.camera=new ki(42,Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight),.12,240),this.camera.position.set(2.4,1.8,3.6),this.controls=new t1(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=.05,this.controls.maxDistance=60,this.modelGroup=new he,this.orientGroup=new he,this.arenaGroup=new he,this.modelGroup.add(this.orientGroup),this.modelGroup.add(this.arenaGroup),this.scene.add(this.modelGroup),this.mainMaterial=bo(),this.p2Material=bo(),this.stageMaterial=bo(),this.syncMaterialSide(),this.shadowMaterial=gh(),this.shadowMaterial.uniforms.uPlaneY.value=.014,this.shadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.shadowMaterial.uniforms.uRingHalf.value=4.02,this.shadowMaterial.uniforms.uDualPlane.value=1,this.ringOutShadowMaterial=gh(),this.ringOutShadowMaterial.uniforms.uPlaneY.value=-.501,this.ringOutShadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.ringOutShadowMaterial.uniforms.uRingHalf.value=999,this.ringOutShadowMaterial.uniforms.uDualPlane.value=0,this.wireframeMaterial=new Ji({color:3718648,wireframe:!0,transparent:!0,opacity:.42,depthTest:!0}),this.normalLineMaterial=new Fl({color:16096779,transparent:!0,opacity:.85}),this.gridHelper=new Gp(12,24,3718648,1976635),this.gridHelper.position.y=-.002,this.gridHelper.visible=!1,this.scene.add(this.gridHelper);const n=new Ar(.56,16);n.rotateX(-Math.PI*.5);const a=new Ji({color:263950,transparent:!0,opacity:.42,depthWrite:!1});this.p1DiscShadow=new be(n,a),this.p2DiscShadow=new be(n,a),this.p1DiscShadow.position.y=.019,this.p2DiscShadow.position.y=.019,this.p1DiscShadow.visible=!1,this.p2DiscShadow.visible=!1,this.p1DiscShadow.frustumCulled=!1,this.p2DiscShadow.frustumCulled=!1,this.scene.add(this.p1DiscShadow,this.p2DiscShadow),window.addEventListener("resize",this.handleResize),this.startLoop()}isLowGpuPreset(){return this.options.qualityPreset==="low"||this.options.qualityPreset==="ultra"}syncMaterialSide(){const t=this.options.qualityPreset==="ultra",e=this.isLowGpuPreset(),i=t?Ei:this.options.doubleSided?vi:Ei;this.mainMaterial.side=i,this.mainMaterial.uniforms.uFastMode.value=e?1:0,this.mainMaterial.needsUpdate=!0,this.p2Material.side=i,this.p2Material.uniforms.uFastMode.value=e?1:0,this.p2Material.needsUpdate=!0,this.stageMaterial.side=e?Ei:i,this.stageMaterial.uniforms.uFastMode.value=e?1:0,this.stageMaterial.needsUpdate=!0}setQualityPreset(t){this.dynLowFpsStreak=0,this.dynHighFpsStreak=0,t==="high"?(this.dynamicDprCeiling=2,this.updateOptions({qualityPreset:"high",dprCap:2,showShadow:!0,doubleSided:!0})):t==="balanced"?(this.dynamicDprCeiling=1.5,this.updateOptions({qualityPreset:"balanced",dprCap:1.5,showShadow:!0,doubleSided:!0})):t==="ultra"?(this.dynamicDprCeiling=.75,this.updateOptions({qualityPreset:"ultra",dprCap:.75,showShadow:!0,doubleSided:!1})):(this.dynamicDprCeiling=1,this.updateOptions({qualityPreset:"low",dprCap:1,showShadow:!0,doubleSided:!0}))}setTgpSinLut(t){this.tgpSinLut=t}setMotionCatalog(t){this.motionCatalog=t}setCustomArenaMotion(t){this.customArenaMotion=t,this.animTimeSec=0}onTelemetry(t){this.telemetryCallback=t}onMorphTick(t){this.morphTickCallback=t}onCombatStep(t){this.combatStepCallback=t}getRigs(){return{p1:this.p1Rig,p2:this.p2Rig}}setPlayMode(t){t?(this.sceneMode="play",this.controls.enabled=!1,this.rotAngle=0,this.modelGroup.rotation.y=0,this.simAccumSec=0,this.camCurrentPos.set(.25,1.34,4.6),this.camCurrentLook.set(0,1.03,0),this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)):(this.controls.enabled=!0,this.sceneMode==="play"&&(this.sceneMode="arena",this.controls.target.copy(this.camCurrentLook),this.controls.update()))}triggerResize(){this.handleResize()}getOptions(){return{...this.options}}applyPalette(t,e="p1"){const i=e==="p1"?this.mainMaterial:e==="p2"?this.p2Material:this.stageMaterial;i.uniforms.uAmbient.value=t.ambient,i.uniforms.uDiffuse.value=t.diffuse,i.uniforms.uSpecularBoost.value=t.specularBoost}setPoses(t,e){this.p1Pose=t,this.p2Pose=e}updateOptions(t){Object.assign(this.options,t);const e=this.options.shadingMode==="model1-rgb555"?0:this.options.shadingMode==="flat-24bit"?1:2;for(const r of[this.mainMaterial,this.p2Material,this.stageMaterial])r.uniforms.uMode.value=e;this.syncMaterialSide(),this.activeWire&&(this.activeWire.visible=this.options.wireframe),this.activeNormals&&(this.activeNormals.visible=this.options.showNormals),this.activeShadow&&(this.activeShadow.visible=this.options.showShadow);const i=this.options.showShadow&&!this.isLowGpuPreset(),n=this.options.showShadow&&this.isLowGpuPreset();for(const r of[this.p1Rig,this.p2Rig])if(r){for(const o of r.wireMeshes)o.visible=this.options.wireframe;for(const o of r.shadowMeshes)o.visible=i;for(const o of r.normalLines)o.visible=this.options.showNormals}this.p1DiscShadow.visible=n&&!!this.p1Rig&&this.sceneMode!=="single",this.p2DiscShadow.visible=n&&!!this.p2Rig&&this.sceneMode!=="single";for(const r of this.stageWireMeshes)r.visible=this.options.wireframe;this.gridHelper.visible=this.options.showGrid,this.sceneMode==="single"&&this.applyOrientationTransform();const a=this.options.dprCap<=0?window.devicePixelRatio||1:Math.min(window.devicePixelRatio||1,this.options.dprCap);this.renderer.setPixelRatio(a),this.handleResize()}setLightAngle(t,e){const i=t*Math.PI/180,n=e*Math.PI/180,a=jl(this.tgpSinLut,n),r=a*On(this.tgpSinLut,i),o=On(this.tgpSinLut,n),l=a*jl(this.tgpSinLut,i);for(const c of[this.mainMaterial,this.p2Material,this.stageMaterial,this.shadowMaterial,this.ringOutShadowMaterial])c.uniforms.uLightDir.value.set(r,o,l).normalize()}displayFighterArena(t,e,i,n,a,r,o,l,c=!0,u="akira"){if(this.clearSingleMesh(),this.clearArena(),this.sceneMode="arena",this.controls.enabled=!0,this.currentStageThemeId=u,u!=="none"){const g=M1(u,t);this.arenaGroup.add(g.group),this.stageGeometries.push(...g.geometries),this.stageBackdropMaterials.push(...g.materials),this.stageBackdropTextures.push(...g.textures),this.scene.fog=null}else this.scene.fog=null;this.applyPalette(n,"p1"),this.applyPalette(r,"p2"),this.applyPalette(l,"stage");let h=0;if(o&&o.length>0){const g=t.polyBanks[0],f=e.byBank[0],M=new he;this.stageRingHolder=M,M.rotation.x=Math.PI;const y={polyColorIndices:t.polyColorIndices,romPaletteRgb555:t.romPaletteRgb555,useTrueRomColors:!0};let _=0;for(let P=0;P<o.length;P++){const A=o[P],S=f[A];if(!S)continue;const T=Mr(g,S,l,y);this.stageGeometries.push(T.geometry,T.normalLines),h+=T.emittedTriangles;const b=new be(T.geometry,this.stageMaterial);S.maxY>.25?(b.position.y=.006,b.renderOrder=0):(b.position.y=-.004+_*.0025,b.renderOrder=2-Math.min(_,1),_++),b.matrixAutoUpdate=!1,b.updateMatrix(),M.add(b);const R=new be(T.geometry,this.wireframeMaterial);R.visible=this.options.wireframe,R.position.y=b.position.y,R.matrixAutoUpdate=!1,R.updateMatrix(),M.add(R),this.stageWireMeshes.push(R)}M.position.y=0,M.matrixAutoUpdate=!1,M.updateMatrix(),this.arenaGroup.add(M)}this.shadowMaterial.uniforms.uPlaneY.value=.014,this.shadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.shadowMaterial.uniforms.uDualPlane.value=o&&o.length>0?1:0,this.gridHelper.position.y=o?-.508:-.004,this.gridHelper.visible=this.options.showGrid&&u==="none";const d=this.options.showShadow&&!this.isLowGpuPreset();this.p1Rig=eh(t,e,i,n,this.mainMaterial,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,d,this.options.showNormals),a?(this.p1Rig.root.position.set(-.95,0,0),this.p1Rig.root.rotation.y=Math.PI*.5,this.arenaGroup.add(this.p1Rig.root),this.p2Rig=eh(t,e,a,r,this.p2Material,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,d,this.options.showNormals),this.p2Rig.root.position.set(.95,0,0),this.p2Rig.root.rotation.y=-Math.PI*.5,this.arenaGroup.add(this.p2Rig.root)):(this.p1Rig.root.position.set(0,0,0),this.p1Rig.root.rotation.y=0,this.arenaGroup.add(this.p1Rig.root));const m=this.options.showShadow&&this.options.qualityPreset==="low";this.p1DiscShadow.visible=m,this.p2DiscShadow.visible=m&&!!this.p2Rig,Va(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion),this.p2Rig&&Va(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null),c&&(this.rotAngle=0,this.modelGroup.rotation.y=0,a?(this.controls.target.set(0,.92,0),this.camera.position.set(.25,1.55,4.55)):(this.controls.target.set(0,.95,0),this.camera.position.set(1.35,1.45,2.55)),this.controls.update());const v=this.p1Rig.totalTriangles,p=this.p2Rig?this.p2Rig.totalTriangles:0;return{p1Triangles:v,p2Triangles:p,stageTriangles:h,totalTriangles:v+p+h,partCount:this.p1Rig.partCount+(this.p2Rig?this.p2Rig.partCount:0)}}displayDecodedMesh(t,e=!0){this.clearArena(),this.clearSingleMesh(),this.sceneMode="single",this.controls.enabled=!0,this.currentDecoded=t;const i=t.radius>0?1/t.radius:1;this.activeMesh=new be(t.geometry,this.mainMaterial),this.activeWire=new be(t.geometry,this.wireframeMaterial),this.activeWire.visible=this.options.wireframe,this.activeNormals=new _r(t.normalLines,this.normalLineMaterial),this.activeNormals.visible=this.options.showNormals,this.activeShadow=new be(t.geometry,this.shadowMaterial),this.activeShadow.visible=this.options.showShadow;for(const n of[this.activeMesh,this.activeWire,this.activeNormals,this.activeShadow])n.position.set(-t.center.x*i,-t.center.y*i,-t.center.z*i),n.scale.setScalar(i),this.orientGroup.add(n);this.applyOrientationTransform(),this.shadowMaterial.uniforms.uPlaneY.value=0,this.shadowMaterial.uniforms.uDualPlane.value=0,this.gridHelper.position.y=-.001,e&&(this.rotAngle=0,this.modelGroup.rotation.y=0,this.resetCameraView())}applyOrientationTransform(){if(this.orientGroup.rotation.set(0,0,0),this.options.orientation==="raw-yup"?this.orientGroup.rotation.x=Math.PI:this.options.orientation==="bone-xup"?this.orientGroup.rotation.z=Math.PI/2:this.options.orientation==="bone-zup"&&(this.orientGroup.rotation.x=-Math.PI/2),this.orientGroup.position.set(0,0,0),this.activeMesh){this.orientGroup.updateMatrixWorld(!0);const t=new yn().setFromObject(this.activeMesh);Number.isFinite(t.min.y)&&(this.orientGroup.position.y=-t.min.y)}}resetCameraView(){if(this.rotAngle=0,this.modelGroup.rotation.y=0,this.sceneMode==="arena"){this.controls.target.set(0,.92,0),this.p2Rig?this.camera.position.set(.25,1.55,4.55):this.camera.position.set(1.35,1.45,2.55),this.controls.update();return}if(!this.activeMesh)return;this.orientGroup.updateMatrixWorld(!0);const t=new yn().setFromObject(this.activeMesh),i=Math.max(.2,t.max.y-t.min.y)*.5;this.controls.target.set(0,i,0),this.camera.position.set(2.1,i+1.05,2.5),this.controls.update()}clearArena(){for(this.p1Rig&&(this.arenaGroup.remove(this.p1Rig.root),this.p1Rig.dispose(),this.p1Rig=null),this.p2Rig&&(this.arenaGroup.remove(this.p2Rig.root),this.p2Rig.dispose(),this.p2Rig=null);this.arenaGroup.children.length>0;)this.arenaGroup.remove(this.arenaGroup.children[0]);for(const t of this.stageGeometries)t.dispose();this.stageGeometries=[],this.stageRingHolder=null;for(const t of this.stageBackdropMaterials)t.dispose();this.stageBackdropMaterials=[];for(const t of this.stageBackdropTextures)t.dispose();this.stageBackdropTextures=[],this.stageWireMeshes=[],this.scene.fog=null}clearSingleMesh(){this.activeMesh&&(this.orientGroup.remove(this.activeMesh),this.activeMesh=null),this.activeWire&&(this.orientGroup.remove(this.activeWire),this.activeWire=null),this.activeShadow&&(this.orientGroup.remove(this.activeShadow),this.activeShadow=null),this.activeNormals&&(this.orientGroup.remove(this.activeNormals),this.activeNormals=null),this.currentDecoded&&(this.currentDecoded.geometry.dispose(),this.currentDecoded.normalLines.dispose(),this.currentDecoded=null)}setStageRingScale(t){this.stageRingHolder&&(this.stageRingHolder.scale.set(t,1,t),this.stageRingHolder.updateMatrix(),this.stageRingHolder.updateMatrixWorld(!0));const e=t>0?4.02*t:999;this.shadowMaterial.uniforms.uRingHalf.value=e,this.shadowMaterial.uniforms.uDualPlane.value=t>0?1:0}setCharSelectView(t,e,i=512,n=224,a=[0,0]){if(this.charSelectMode=t,this.charSelectOffsetPx=[a[0],a[1]],t){if(e&&!this.charSelectSkyTex){const r=new wd(e,i,n,xi);r.flipY=!0,r.wrapS=ea,r.wrapT=tn,r.magFilter=ci,r.minFilter=bi,r.repeat.set(192/i,1),r.needsUpdate=!0,this.charSelectSkyTex=r}this.charSelectSkyTex&&(this.scene.background=this.charSelectSkyTex),this.gridHelper.visible=!1,this.stageRingHolder&&(this.stageRingHolder.visible=!1)}else this.scene.background=null,this.stageRingHolder&&(this.stageRingHolder.visible=!0);this.applyCameraViewOffset()}updateCharSelectOffset(t){this.charSelectOffsetPx=[t[0],t[1]],this.charSelectMode&&this.applyCameraViewOffset()}setStageVerticalOffset(t){const e=Math.max(-30,Math.min(35,Math.round(t)));this.stageVerticalOffsetPct=e,this.applyCameraViewOffset()}getStageVerticalOffset(){return this.stageVerticalOffsetPct}applyCameraViewOffset(){const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);if(this.charSelectMode){const[i,n]=this.charSelectOffsetPx;this.camera.setViewOffset(t,e,Math.round(i),Math.round(n),t,e)}else if(Math.abs(this.stageVerticalOffsetPct)<.25)this.camera.clearViewOffset();else{const i=Math.round(this.stageVerticalOffsetPct/100*e);this.camera.setViewOffset(t,e,0,i,t,e)}this.camera.updateProjectionMatrix()}startLoop(){const t=e=>{var l,c;this.rafId=requestAnimationFrame(t);const i=e-this.lastTick;if(this.lastTick=e,this.options.fpsCap===30&&e-this.lastRender<32.5)return;const n=e-this.lastRender;this.lastRender=e;const a=Math.min(n/1e3,.1);if(this.animTimeSec+=a,this.sceneMode==="play"){const u=.016666666666666666;for(this.simAccumSec=Math.min(this.simAccumSec+a,u*3);this.simAccumSec>=u;)if(this.simAccumSec-=u,this.combatStepCallback){const h=this.combatStepCallback();h&&(this.latestPlayFrame=h)}if(this.latestPlayFrame){const{p1:h,p2:d,phase:m,cameraShake:v,replayProgress:p=0,replayWinnerSlot:g=-1,introProgress:f=1,hideP2:M=!1,customCamera:y=null}=this.latestPlayFrame;this.renderFrameParity=(this.renderFrameParity+1)%6;const _=this.options.qualityPreset==="ultra"?this.renderFrameParity%3===0?a*3:0:this.options.qualityPreset==="low"?this.renderFrameParity%2===0?a*2:0:a;this.p1Rig&&(this.p1Rig.root.position.set(h.x,h.y,h.z),this.p1Rig.root.rotation.y=h.facingYaw,_h(this.p1Rig,h,this.animTimeSec,this.tgpSinLut,this.motionCatalog,_),this.syncHeadProp(this.p1Rig,h,a)),this.p2Rig&&(this.p2Rig.root.visible=!M,M||(this.p2Rig.root.position.set(d.x,d.y,d.z),this.p2Rig.root.rotation.y=d.facingYaw,_h(this.p2Rig,d,this.animTimeSec+.7,this.tgpSinLut,this.motionCatalog,_),this.syncHeadProp(this.p2Rig,d,a)));const P=!this.charSelectMode&&this.options.showShadow&&!this.isLowGpuPreset(),A=!this.charSelectMode&&this.options.showShadow&&this.isLowGpuPreset();if(this.charSelectMode&&this.charSelectSkyTex&&(this.charSelectSkyTex.offset.x=(this.charSelectSkyTex.offset.x+a*.1171875)%1),this.p1Rig){for(const S of this.p1Rig.shadowMeshes)S.visible=P,P&&S.material!==this.shadowMaterial&&(S.material=this.shadowMaterial);if(A){const S=((l=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:l.value)||4.02;this.p1Rig.joints.pelvis.getWorldPosition(this.tmpVecA);const b=Math.abs(this.tmpVecA.x)>S||Math.abs(this.tmpVecA.z)>S||this.tmpVecA.y<-.02?-.501:.014,x=Math.max(.45,1-Math.max(0,this.tmpVecA.y-.85-b)*.22);this.p1DiscShadow.position.set(this.tmpVecA.x,b,this.tmpVecA.z),this.p1DiscShadow.scale.setScalar(x),this.p1DiscShadow.visible=!0}else this.p1DiscShadow.visible=!1}else this.p1DiscShadow.visible=!1;if(this.p2Rig){for(const S of this.p2Rig.shadowMeshes)S.visible=P&&!M,P&&S.material!==this.shadowMaterial&&(S.material=this.shadowMaterial);if(A&&!M){const S=((c=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:c.value)||4.02;this.p2Rig.joints.pelvis.getWorldPosition(this.tmpVecB);const b=Math.abs(this.tmpVecB.x)>S||Math.abs(this.tmpVecB.z)>S||this.tmpVecB.y<-.02?-.501:.014,x=Math.max(.45,1-Math.max(0,this.tmpVecB.y-.85-b)*.22);this.p2DiscShadow.position.set(this.tmpVecB.x,b,this.tmpVecB.z),this.p2DiscShadow.scale.setScalar(x),this.p2DiscShadow.visible=!0}else this.p2DiscShadow.visible=!1}else this.p2DiscShadow.visible=!1;if(y){this.camDesiredPos.set(y.pos[0],y.pos[1],y.pos[2]),this.camDesiredLook.set(y.look[0],y.look[1],y.look[2]);const S=y.fov??42;Math.abs(this.camera.fov-S)>.05&&(this.camera.fov=S,this.camera.updateProjectionMatrix()),y.hardCut?(this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook)):(this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook)),this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)}else Math.abs(this.camera.fov-42)>.05&&(this.camera.fov=42,this.camera.updateProjectionMatrix()),this.updatePlayCamera(h,d,m,v,a,p,g,f)}}else this.options.autoRotate&&(this.rotAngle+=a*.45,this.modelGroup.rotation.y=this.rotAngle),this.sceneMode==="arena"?(this.p1Rig&&Va(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion,a),this.p2Rig&&Va(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null,a)):this.morphTickCallback&&this.morphTickCallback(a),this.controls.update();const r=performance.now();this.renderer.render(this.scene,this.camera);const o=performance.now()-r;if(this.frameCounter++,this.fpsAccum+=i,this.fpsAccum>=350){const u=this.frameCounter*1e3/this.fpsAccum;if(this.frameCounter=0,this.fpsAccum=0,this.sceneMode==="play"&&this.options.fpsCap===0&&this.isLowGpuPreset()){const h=this.options.qualityPreset==="ultra"?.55:.72,d=Math.min(window.devicePixelRatio||1,this.dynamicDprCeiling),m=this.renderer.getPixelRatio();if(u<53){if(this.dynHighFpsStreak=0,this.dynLowFpsStreak++,this.dynLowFpsStreak>=2&&m>h+.02){this.dynLowFpsStreak=0;const v=Math.max(h,Math.round((m-.1)*20)/20);this.renderer.setPixelRatio(v),this.handleResize()}}else if(u>=58.5){if(this.dynLowFpsStreak=0,this.dynHighFpsStreak++,this.dynHighFpsStreak>=6&&m<d-.02){this.dynHighFpsStreak=0;const v=Math.min(d,Math.round((m+.05)*20)/20);this.renderer.setPixelRatio(v),this.handleResize()}}else this.dynLowFpsStreak=0,this.dynHighFpsStreak=0}this.telemetryCallback&&this.telemetryCallback({fps:u,frameMs:o,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,dpr:this.renderer.getPixelRatio(),targetFpsCap:this.options.fpsCap})}};this.rafId=requestAnimationFrame(t)}updatePlayCamera(t,e,i,n,a,r=0,o=-1,l=1){let c=t.x,u=t.z,h=e.x,d=e.z;const m=t.state==="throw_exec"||t.state==="thrown"||t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"),v=e.state==="throw_exec"||e.state==="thrown"||e.state==="ringout"&&(e.ringoutKind==="fwd"||e.ringoutKind==="back"||e.ringoutKind==="downFwd"||e.ringoutKind==="downBack");(m||v)&&this.p1Rig&&this.p2Rig&&(m&&(this.p1Rig.root.updateMatrixWorld(!0),this.p1Rig.joints.pelvis.getWorldPosition(this._camWp1),c=this._camWp1.x,u=this._camWp1.z),v&&(this.p2Rig.root.updateMatrixWorld(!0),this.p2Rig.joints.pelvis.getWorldPosition(this._camWp2),h=this._camWp2.x,d=this._camWp2.z));const p=(c+h)*.5,g=(u+d)*.5,f=Math.max(Math.max(0,t.y),Math.max(0,e.y)),M=Math.max(-2.2,Math.min(t.y,e.y)),y=1.12+f*.42+(M<0?M*.35:0),_=h-c,P=d-u,A=Math.hypot(_,P);let S=0,T=1;A>.12&&(S=-P/A,T=_/A,T<0&&(S=-S,T=-T));const b=Math.max(.35,this.camera.aspect),x=this.camera.fov*Math.PI/360,R=Math.tan(x),D=R*b,L=b>=1.2&&b<=1.48,H=L?.9:b>1.48?1.15:.95,W=(A*.5+H)/Math.max(.12,D),O=(1.6+f*.65)/Math.max(.18,R),K=Math.max(4.95,3.46354+A*.77419+f*.55),V=b>1.48?Math.max(.84,Math.min(1,1.38/b)):1,rt=L?K:Math.max(4.45,K*V),et=Math.min(22,Math.max(rt,W,O)),nt=1.239+f*.36+(A>3.8?.16:0)+Math.max(0,et-6.8)*.075;let gt=!1;if(i==="intro"&&l<1){const N=wh[this.currentStageThemeId]??wh.jacky,Q=Math.max(0,Math.min(1,l)),J=p+S*et,ct=nt,_t=g+T*et,wt=p,Ot=y,bt=g;if(N.mode===2){const zt=N.look[0],I=N.look[1],Gt=N.look[2],ot=Math.hypot(N.pos[0]-zt,N.pos[1]-I,N.pos[2]-Gt),mt=Math.hypot(J-wt,ct-Ot,_t-bt),ht=ot+(mt-ot)*Q,Ft=N.pos[0]+(J-N.pos[0])*Q,lt=N.pos[1]+(ct-N.pos[1])*Q,C=N.pos[2]+(_t-N.pos[2])*Q,w=zt+(wt-zt)*Q,G=I+(Ot-I)*Q,q=Gt+(bt-Gt)*Q,tt=Math.max(.001,Math.hypot(Ft-w,lt-G,C-q)),$=ht/tt;this.camDesiredPos.set(w+(Ft-w)*$,G+(lt-G)*$,q+(C-q)*$),this.camDesiredLook.set(w,G,q)}else this.camDesiredPos.set(N.pos[0]+(J-N.pos[0])*Q,N.pos[1]+(ct-N.pos[1])*Q,N.pos[2]+(_t-N.pos[2])*Q),this.camDesiredLook.set(N.look[0]+(wt-N.look[0])*Q,N.look[1]+(Ot-N.look[1])*Q,N.look[2]+(bt-N.look[2])*Q);this.wasIntroCam||(this.wasIntroCam=!0,this.wasReplay=!1,this.wasVictoryCam=!1),gt=!0}else if(i==="replay"){if(this.wasIntroCam=!1,!this.wasReplay){this.wasReplay=!0,this.wasVictoryCam=!1,this.replayOrbitDir=-this.replayOrbitDir;const ot=Math.atan2(S,T);this.replayBaseYaw=ot+this.replayOrbitDir*2.35,gt=!0}const N=Math.max(0,Math.min(1,r)),Q=o===0?e:o===1?t:e,J=Q===t?c:h,ct=Q===t?u:d,_t=.25+.35*N,wt=p+(J-p)*_t,Ot=g+(ct-g)*_t,bt=.92+f*.32+(Q.state==="ringout"?-.22*N:M<0?M*.45:0),zt=this.replayBaseYaw+this.replayOrbitDir*.92*N,I=Math.min(14,Math.max(2.85,Math.max(2.6+A*.68,(A*.5+.8)/Math.max(.12,D)))),Gt=Math.max(.55,.86+N*.52+f*.34);this.camDesiredLook.set(wt,bt,Ot),this.camDesiredPos.set(wt+Math.sin(zt)*I,Gt,Ot+Math.cos(zt)*I)}else{this.wasIntroCam=!1,this.wasReplay&&(this.wasReplay=!1,gt=!0);const N=i==="match_end"?t.wins>=e.wins?t:e:i==="round_end"&&(t.state==="victory"||e.state==="victory")?t.state==="victory"?t:e:null;if(N){this.wasVictoryCam?this.victoryCamTime+=a:(this.wasVictoryCam=!0,this.victoryCamTime=0,gt=!0);const Q=Math.min(1,this.victoryCamTime/3.4),J=Q*Q*(3-2*Q),ct=N.facingYaw-.34+J*.68,_t=(1.38+J*.24)*Math.max(1,1.18/Math.max(.65,this.camera.aspect)),wt=1.32+J*.1;this.camDesiredLook.set(N.x,1.34,N.z),this.camDesiredPos.set(N.x+Math.sin(ct)*_t,wt,N.z+Math.cos(ct)*_t)}else{this.wasVictoryCam&&(this.wasVictoryCam=!1,gt=!0);const Q=.14*this.camAxisSide;this.camDesiredLook.set(p,y,g),this.camDesiredPos.set(p+S*et+_/Math.max(.5,A)*Q,nt,g+T*et)}}if(gt)this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook);else{const N=this.camCurrentPos.distanceTo(this.camCurrentLook),Q=this.camDesiredPos.distanceTo(this.camDesiredLook),J=i==="replay"?6:Q>N+.15?11.5:7.5,ct=1-Math.exp(-J*a);this.camCurrentPos.lerp(this.camDesiredPos,ct),this.camCurrentLook.lerp(this.camDesiredLook,ct)}const Ct=n>0?(Math.random()-.5)*n*2.2:0,X=n>0?(Math.random()-.5)*n*1.8:0;this.camera.position.set(this.camCurrentPos.x+Ct,this.camCurrentPos.y+X,this.camCurrentPos.z),this.camera.lookAt(this.camCurrentLook)}syncHeadProp(t,e,i){var a;if(!t.headProp)return;if(e.hatKnockImpulse){const[r,o,l]=e.hatKnockImpulse;e.hatKnockImpulse=null,jv(t,this.arenaGroup,r,o,l)}else!e.hatKnockedOff&&t.headProp.detached&&qv(t);const n=((a=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:a.value)||4.05;$v(t,i,n)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.clearArena(),this.clearSingleMesh(),this.renderer.dispose()}}const k1={akira:{p1:{vid:408,bank:2,id:166,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:411,bank:2,id:169,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:410,bank:2,id:168,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:448,bank:2,id:206,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:6,bank:1,id:5,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:1.2,limb:9,kbIdx:0,kdE:!1,reactIdx:3},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:246,bank:2,id:4,dur30:30,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:80,endsGrounded:!1,romReachM:1.5,limb:16,kbIdx:0,kdE:!0,reactIdx:16},bk:{vid:696,bank:2,id:454,dur30:43,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:20},dfP:{vid:243,bank:2,id:1,dur30:21,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:65,endsGrounded:!1,romReachM:1.5,limb:26,kbIdx:2,kdE:!0,reactIdx:0},dfK:{vid:53,bank:1,id:52,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:18,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dashP:{vid:241,bank:1,id:240,dur30:18,hitA30:5,hitB30:6,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:3,kbIdx:3,kdE:!0,reactIdx:7},dashK:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},sigPK:{vid:410,bank:2,id:168,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:87,bank:1,id:86,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:814,bank:2,id:572,dur30:32,hitA30:10,hitB30:32,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:438,bank:2,id:196,dur30:36,hitA30:22,hitB30:23,hitLevel:"down",romDamage:20,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:745,bank:2,id:503,dur30:25,hitA30:9,hitB30:10,hitLevel:"low",romDamage:15,endsGrounded:!1,romReachM:1,limb:6,kbIdx:0,kdE:!0,reactIdx:18}},pai:{p1:{vid:571,bank:2,id:329,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:574,bank:2,id:332,dur30:18,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:578,bank:2,id:336,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},k:{vid:617,bank:2,id:375,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:691,bank:2,id:449,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:620,bank:2,id:378,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:573,bank:2,id:331,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:374,bank:2,id:132,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:597,bank:2,id:355,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:616,bank:2,id:374,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:573,bank:2,id:331,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},bk:{vid:199,bank:1,id:198,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:766,bank:2,id:524,dur30:34,hitA30:11,hitB30:13,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},lowKG:{vid:766,bank:2,id:524,dur30:34,hitA30:11,hitB30:13,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashP:{vid:843,bank:2,id:601,dur30:24,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1.5,limb:4,kbIdx:1,kdE:!1,reactIdx:7},dashK:{vid:765,bank:2,id:523,dur30:35,hitA30:12,hitB30:14,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:9,bank:1,id:8,dur30:33,hitA30:9,hitB30:11,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigKG:{vid:194,bank:1,id:193,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:767,bank:2,id:525,dur30:37,hitA30:9,hitB30:12,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:10},pppkLow:{vid:373,bank:2,id:131,dur30:38,hitA30:8,hitB30:11,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:618,bank:2,id:376,dur30:27,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},throw:{vid:248,bank:2,id:6,dur30:60,hitA30:10,hitB30:60,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:488,bank:2,id:246,dur30:41,hitA30:19,hitB30:21,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:7,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:837,bank:2,id:595,dur30:25,hitA30:9,hitB30:12,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1,limb:5,kbIdx:0,kdE:!0,reactIdx:18}},lau:{p1:{vid:303,bank:2,id:61,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:322,bank:2,id:80,dur30:19,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:323,bank:2,id:81,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:691,bank:2,id:449,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:447,bank:2,id:205,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:633,bank:2,id:391,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:471,bank:2,id:229,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:824,bank:2,id:582,dur30:36,hitA30:13,hitB30:15,hitLevel:"high",romDamage:45,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},dfP:{vid:472,bank:2,id:230,dur30:25,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:15,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:422,bank:2,id:180,dur30:36,hitA30:13,hitB30:15,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},lowKG:{vid:422,bank:2,id:180,dur30:36,hitA30:13,hitB30:15,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashP:{vid:843,bank:2,id:601,dur30:24,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1.5,limb:4,kbIdx:1,kdE:!1,reactIdx:7},dashK:{vid:829,bank:2,id:587,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:18,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},sigPK:{vid:9,bank:1,id:8,dur30:33,hitA30:9,hitB30:11,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigKG:{vid:194,bank:1,id:193,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},pppk:{vid:340,bank:2,id:98,dur30:38,hitA30:10,hitB30:13,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:10},pppkLow:{vid:373,bank:2,id:131,dur30:38,hitA30:8,hitB30:11,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:87,bank:1,id:86,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},throw:{vid:489,bank:2,id:247,dur30:58,hitA30:10,hitB30:58,hitLevel:"throw",romDamage:40,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:381,bank:2,id:139,dur30:35,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:11,kbIdx:0,kdE:!0,reactIdx:18}},wolf:{p1:{vid:582,bank:2,id:340,dur30:13,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:585,bank:2,id:343,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:406,bank:2,id:164,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:627,bank:2,id:385,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:762,bank:2,id:520,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:36,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:583,bank:2,id:341,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:599,bank:2,id:357,dur30:15,hitA30:6,hitB30:7,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:626,bank:2,id:384,dur30:26,hitA30:9,hitB30:10,hitLevel:"low",romDamage:12,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:688,bank:2,id:446,dur30:35,hitA30:10,hitB30:14,hitLevel:"mid",romDamage:70,endsGrounded:!1,romReachM:.7,limb:1,kbIdx:0,kdE:!0,reactIdx:15},bk:{vid:761,bank:2,id:519,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dfP:{vid:406,bank:2,id:164,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:759,bank:2,id:517,dur30:18,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},dashK:{vid:386,bank:2,id:144,dur30:30,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:50,endsGrounded:!0,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:584,bank:2,id:342,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:628,bank:2,id:386,dur30:29,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:28,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:630,bank:2,id:388,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:449,bank:2,id:207,dur30:70,hitA30:10,hitB30:70,hitLevel:"throw",romDamage:70,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:469,bank:2,id:227,dur30:37,hitA30:18,hitB30:19,hitLevel:"down",romDamage:30,endsGrounded:!0,romReachM:1.1,limb:24,kbIdx:0,kdE:!0,reactIdx:18}},jeffry:{p1:{vid:589,bank:2,id:347,dur30:13,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:592,bank:2,id:350,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:660,bank:2,id:418,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:622,bank:2,id:380,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:762,bank:2,id:520,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:36,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:590,bank:2,id:348,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:600,bank:2,id:358,dur30:15,hitA30:6,hitB30:7,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:621,bank:2,id:379,dur30:26,hitA30:9,hitB30:10,hitLevel:"low",romDamage:12,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:403,bank:2,id:161,dur30:25,hitA30:7,hitB30:9,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:761,bank:2,id:519,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dfP:{vid:402,bank:2,id:160,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:759,bank:2,id:517,dur30:18,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},dashP:{vid:675,bank:2,id:433,dur30:23,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:3,kbIdx:1,kdE:!1,reactIdx:6},dashK:{vid:386,bank:2,id:144,dur30:30,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:50,endsGrounded:!0,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:591,bank:2,id:349,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:783,bank:2,id:541,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:6},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:625,bank:2,id:383,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:290,bank:2,id:48,dur30:89,hitA30:10,hitB30:89,hitLevel:"throw",romDamage:60,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:746,bank:2,id:504,dur30:56,hitA30:15,hitB30:16,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:20,kbIdx:0,kdE:!0,reactIdx:18}},kage:{p1:{vid:560,bank:2,id:318,dur30:11,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:563,bank:2,id:321,dur30:14,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:567,bank:2,id:325,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:607,bank:2,id:365,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:510,bank:2,id:268,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:6,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:723,bank:2,id:481,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:610,bank:2,id:368,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:445,bank:2,id:203,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:598,bank:2,id:356,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:606,bank:2,id:364,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:562,bank:2,id:320,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},bk:{vid:822,bank:2,id:580,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:35,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},lowKG:{vid:822,bank:2,id:580,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:35,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashK:{vid:512,bank:2,id:270,dur30:60,hitA30:11,hitB30:20,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:748,bank:2,id:506,dur30:58,hitA30:11,hitB30:18,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:500,bank:2,id:258,dur30:40,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:770,bank:2,id:528,dur30:30,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:0},pppk:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},kk:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},throw:{vid:37,bank:1,id:36,dur30:40,hitA30:10,hitB30:40,hitLevel:"throw",romDamage:60,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:750,bank:2,id:508,dur30:45,hitA30:25,hitB30:26,hitLevel:"down",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:21,kbIdx:0,kdE:!0,reactIdx:18}},sarah:{p1:{vid:549,bank:2,id:307,dur30:11,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:503,bank:2,id:261,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:504,bank:2,id:262,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:96,bank:1,id:95,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:612,bank:2,id:370,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:520,bank:2,id:278,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:3,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:457,bank:2,id:215,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:57,bank:1,id:56,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:12,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:596,bank:2,id:354,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:611,bank:2,id:369,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:468,bank:2,id:226,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:22,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:3},bk:{vid:281,bank:2,id:39,dur30:28,hitA30:6,hitB30:7,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:1.2,limb:9,kbIdx:0,kdE:!1,reactIdx:3},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:867,bank:2,id:625,dur30:25,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:7},lowKG:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},dashP:{vid:551,bank:2,id:309,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},dashK:{vid:705,bank:2,id:463,dur30:34,hitA30:7,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:.9,limb:8,kbIdx:0,kdE:!1,reactIdx:3},sigPK:{vid:615,bank:2,id:373,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},sigKG:{vid:771,bank:2,id:529,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:508,bank:2,id:266,dur30:40,hitA30:8,hitB30:10,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},pppkLow:{vid:872,bank:2,id:630,dur30:38,hitA30:15,hitB30:16,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:874,bank:2,id:632,dur30:21,hitA30:11,hitB30:12,hitLevel:"high",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},throw:{vid:238,bank:1,id:237,dur30:57,hitA30:7,hitB30:57,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:470,bank:2,id:228,dur30:43,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:28,kbIdx:0,kdE:!0,reactIdx:18}},jacky:{p1:{vid:389,bank:2,id:147,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:392,bank:2,id:150,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:396,bank:2,id:154,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:516,bank:2,id:274,dur30:28,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:658,bank:2,id:416,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:520,bank:2,id:278,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:3,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:455,bank:2,id:213,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},ppbp:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppbpK:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:468,bank:2,id:226,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:22,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:3},bk:{vid:870,bank:2,id:628,dur30:25,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:7},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},lowKG:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},dashP:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},dashK:{vid:419,bank:2,id:177,dur30:36,hitA30:13,hitB30:15,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:653,bank:2,id:411,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},sigKG:{vid:312,bank:2,id:70,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:467,bank:2,id:225,dur30:32,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:9,kbIdx:0,kdE:!1,reactIdx:14},throw:{vid:275,bank:2,id:33,dur30:78,hitA30:10,hitB30:78,hitLevel:"throw",romDamage:60,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:470,bank:2,id:228,dur30:43,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:28,kbIdx:0,kdE:!0,reactIdx:18}},dural:{p1:{vid:1,bank:1,id:0,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:60,bank:1,id:59,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:61,bank:1,id:60,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:57,bank:1,id:56,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:12,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:471,bank:2,id:229,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:696,bank:2,id:454,dur30:43,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:20},dfP:{vid:243,bank:2,id:1,dur30:21,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:65,endsGrounded:!1,romReachM:1.5,limb:26,kbIdx:2,kdE:!0,reactIdx:0},dfK:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},dashK:{vid:765,bank:2,id:523,dur30:35,hitA30:12,hitB30:14,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:246,bank:2,id:4,dur30:30,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:80,endsGrounded:!1,romReachM:1.5,limb:16,kbIdx:0,kdE:!0,reactIdx:16},sigKG:{vid:312,bank:2,id:70,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},pppkLow:{vid:10,bank:1,id:9,dur30:35,hitA30:11,hitB30:13,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:449,bank:2,id:207,dur30:70,hitA30:10,hitB30:70,hitLevel:"throw",romDamage:70,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:439,bank:2,id:197,dur30:65,hitA30:25,hitB30:26,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:7,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:837,bank:2,id:595,dur30:25,hitA30:9,hitB30:12,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1,limb:5,kbIdx:0,kdE:!0,reactIdx:18}}};function xo(s,t){var n;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e;return(n=k1[i])==null?void 0:n[t]}const kh={akira:{guardMult:1.15,aggroMult:.95,comboMult:.95,throwWeight:.34,guardBreakThrowWeight:.56,lowWeight:.08,jabWeight:.24,sigStrikeWeight:.44,specialWeight:.16,highKickWeight:.08,pounceMult:1,idleTimeoutScale:1,preferRange:1.55,commandThrowOnly:!0,v60Note:"slot 1 (mid=1, close=2, poke=7, FD0EE0 active, command throw only)"},pai:{guardMult:1.08,aggroMult:1.08,comboMult:1.12,throwWeight:.3,guardBreakThrowWeight:.5,lowWeight:.16,jabWeight:.34,sigStrikeWeight:.22,specialWeight:.16,highKickWeight:.12,pounceMult:.95,idleTimeoutScale:.9,preferRange:1.48,commandThrowOnly:!1,v60Note:"slot 5 (mid=6, close=5, poke=7 — highest variety)"},lau:{guardMult:1.12,aggroMult:1.1,comboMult:1.16,throwWeight:.26,guardBreakThrowWeight:.44,lowWeight:.14,jabWeight:.38,sigStrikeWeight:.24,specialWeight:.14,highKickWeight:.1,pounceMult:.95,idleTimeoutScale:.88,preferRange:1.45,commandThrowOnly:!1,v60Note:"slot 4 (FD105C=0xfe6720 special Lau defense, combo rush)"},wolf:{guardMult:.96,aggroMult:1.02,comboMult:.85,throwWeight:.58,guardBreakThrowWeight:.78,lowWeight:.1,jabWeight:.16,sigStrikeWeight:.38,specialWeight:.24,highKickWeight:.12,pounceMult:1.25,idleTimeoutScale:.95,preferRange:1.2,commandThrowOnly:!1,v60Note:"slot 6 (FD0FA0=0xfe7bb1 unique Wolf grappler handler)"},jeffry:{guardMult:.92,aggroMult:.98,comboMult:.82,throwWeight:.52,guardBreakThrowWeight:.74,lowWeight:.12,jabWeight:.18,sigStrikeWeight:.4,specialWeight:.2,highKickWeight:.1,pounceMult:1.22,idleTimeoutScale:1.02,preferRange:1.32,commandThrowOnly:!1,v60Note:"slot 7 (mid=3, close=2, poke=4 — power grappler)"},kage:{guardMult:1.06,aggroMult:1.12,comboMult:1.02,throwWeight:.36,guardBreakThrowWeight:.56,lowWeight:.18,jabWeight:.24,sigStrikeWeight:.26,specialWeight:.18,highKickWeight:.14,pounceMult:1.18,idleTimeoutScale:.85,preferRange:1.62,commandThrowOnly:!1,v60Note:"slot 2 (FD105C=0xfe67d1, FD0FA0=0xfe7be3 — agile ninja poke/low)"},sarah:{guardMult:1.02,aggroMult:1.1,comboMult:1.1,throwWeight:.28,guardBreakThrowWeight:.48,lowWeight:.15,jabWeight:.28,sigStrikeWeight:.24,specialWeight:.17,highKickWeight:.16,pounceMult:1,idleTimeoutScale:.88,preferRange:1.56,commandThrowOnly:!1,v60Note:"slot 8 (mid=5, close=3, poke=6 — kick-heavy pressure)"},jacky:{guardMult:1.02,aggroMult:1.06,comboMult:1.08,throwWeight:.3,guardBreakThrowWeight:.5,lowWeight:.12,jabWeight:.3,sigStrikeWeight:.3,specialWeight:.16,highKickWeight:.12,pounceMult:1,idleTimeoutScale:.92,preferRange:1.52,commandThrowOnly:!1,v60Note:"slot 0 (mid=3, close=2, poke=6 — rushdown striker)"},dural:{guardMult:1.28,aggroMult:1.25,comboMult:1.2,throwWeight:.48,guardBreakThrowWeight:.72,lowWeight:.14,jabWeight:.24,sigStrikeWeight:.28,specialWeight:.22,highKickWeight:.12,pounceMult:1.3,idleTimeoutScale:.7,preferRange:1.48,commandThrowOnly:!1,v60Note:"slot 11 (FD105C=0xfe6850, FD0FA0=0xfe7bd4 — boss AI)"}};function S1(s){const t=s.replace(/_2p$/,"").toLowerCase();return kh[t]??kh.jacky}function sn(){return{forward:!1,back:!1,up:!1,down:!1,p:!1,k:!1,g:!1,pPressed:!1,kPressed:!1,gPressed:!1,throwPressed:!1,pkPressed:!1,kgPressed:!1,dashFwdPressed:!1,backstepPressed:!1}}const oe=1/60,Wa=-14.8,E1=-9.80001,T1=7.5,Ge=1,Sh={akira:[1.18*Ge,.5*Ge],pai:[1.37*Ge,.55*Ge],lau:[1.18*Ge,.5*Ge],wolf:[.85*Ge,.45*Ge],jeffry:[.89*Ge,.45*Ge],kage:[1.3*Ge,.52*Ge],sarah:[1.37*Ge,.84*Ge],jacky:[1.26*Ge,.84*Ge],dural:[.78*Ge,.45*Ge]},Eh=5.4,Th=5.6,Ah=3.6;function Ph(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return Sh[e]??Sh.akira}const A1={pai:50,sarah:55,lau:65,kage:65,jacky:70,akira:75,wolf:95,dural:100,jeffry:110},P1=9.80001/60*oe;function fr(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return A1[e]??75}function Ya(s){const t=Math.hypot(s.vx,s.vz);if(t<=1e-6){s.vx=0,s.vz=0;return}const e=fr(s.fighterId)*P1;if(t<=e)s.vx=0,s.vz=0;else{const i=1-e/t;s.vx*=i,s.vz*=i}}const Rh={akira:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},pai:{shortDmg:14,shortBackDmg:14,hasShortBack:!1,highDmg:30,highFwdDmg:30,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},lau:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},wolf:{shortDmg:22,shortBackDmg:22,hasShortBack:!1,highDmg:36,highFwdDmg:50,highBackDmg:48,highFwdEndsGrounded:!0,hasHighFwd:!0,hasUpKCmd36:!1},jeffry:{shortDmg:22,shortBackDmg:22,hasShortBack:!1,highDmg:36,highFwdDmg:50,highBackDmg:48,highFwdEndsGrounded:!0,hasHighFwd:!0,hasUpKCmd36:!0},kage:{shortDmg:14,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},sarah:{shortDmg:14,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!0},jacky:{shortDmg:18,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!0},dural:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:30,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!1,hasUpKCmd36:!0}};function Xa(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return Rh[e]??Rh.akira}const Ch=1.05,R1=1.1,ds=[["torso",.24,-.01,-.13,.124,"core"],["torso",.24,-.01,.13,.124,"core"],["pelvis",.03,0,-.15,.128,"core"],["shoulderR",0,.01,-.01,.08,"arm"],["shoulderR",.19,.01,-.01,.06,"arm"],["elbowR",.02,-.01,.01,.08,"arm"],["elbowR",.16,-.01,.01,.06,"arm"],["wristR",.09,-.01,0,.07,"arm"],["shoulderL",0,.01,.01,.08,"arm"],["shoulderL",.19,.01,.01,.06,"arm"],["elbowL",.02,-.01,-.01,.08,"arm"],["elbowL",.16,-.01,-.01,.06,"arm"],["wristL",.09,-.01,0,.07,"arm"],["head",.03,.01,0,.13,"core"],["hipR",.04,-.01,0,.124,"leg"],["hipR",.23,-.03,-.01,.117,"leg"],["hipR",.41,-.03,-.01,.105,"leg"],["kneeR",.06,-.01,-.01,.115,"leg"],["kneeR",.24,-.01,0,.095,"leg"],["kneeR",.38,-.01,0,.085,"leg"],["ankleR",0,-.06,.03,.08,"leg"],["ankleR",0,-.08,.19,.069,"leg"],["hipL",.04,-.01,0,.124,"leg"],["hipL",.23,-.03,.01,.117,"leg"],["hipL",.41,-.03,.01,.105,"leg"],["kneeL",.06,-.01,.01,.115,"leg"],["kneeL",.24,-.01,0,.095,"leg"],["kneeL",.38,-.01,0,.085,"leg"],["ankleL",0,-.06,.03,.08,"leg"],["ankleL",0,-.08,.19,.069,"leg"]],Cn={0:[],1:[3,4],2:[8,9],3:[5,6],4:[10,11],5:[7,5,6],6:[12,10,11],7:[17,18,19],8:[25,26,27],9:[17,18,19,20,21],10:[25,26,27,28,29],11:[20,21],12:[28,29],13:[7,12],14:[14,15,16,17,18,19,20,21],15:[22,23,24,25,26,27,28,29],16:[0,1],17:[2],18:[13],19:[0,1,2],20:[0,1,13],21:[20,21,28,29],22:[3,4,5,6],23:[8,9,10,11],24:[0,1,3,4,5,6],25:[0,1,8,9,10,11],26:[3,4,5,6,7],27:[8,9,10,11,12],28:[20,21,28,29,17,18,19,25,26,27]},Ih=[[8192,1],[12288,1.5],[8192,.6],[9216,.8]],C1={1:170,3:166,5:176,6:173,7:170,8:172,9:188,10:168,13:174,14:175,15:173,16:173,17:173,20:173,21:173,22:173},Xe=new F,us=new Float32Array(90),Mi=new Float32Array(90),Lh=new Uint8Array(30),Dh=new Uint8Array(30),I1={normal:60,rollFwd:80,rollBack:60,rollLeft:70,rollRight:70,midKick:72,lowKick:72},ja=-.5,ta=160,Fh=1800,qa=2,Ci=new F,Ys=new F,Xs=new F,js=new F,ps=new F,Je=new F;function $a(s,t,e){return{slot:s,fighterId:e,name:t,x:s===0?-1.22:1.22,y:0,z:0,vx:0,vy:0,vz:0,facingYaw:s===0?Math.PI*.5:-Math.PI*.5,hp:ta,maxHp:ta,trailHp:ta,wins:0,state:"idle",stateFrame:0,moveId:null,moveFrame:0,moveHasHit:!1,moveWhooshPlayed:!1,moveHitCount:0,guardBlockClipId:0,guardBlockFrames:0,guardBlockTotal:0,bufferedChain:null,stunFrames:0,hitstunLow:!1,juggleCount:0,comboCount:0,comboTimer:0,invulnFrames:0,downHitTaken:!1,pounceStepX:0,pounceStepZ:0,pounceHitFrame60:0,pounceIsHigh:!1,pounceGravity:0,pounceLandedAtFrame:0,jumpDur60:0,downHitReactFrames:0,postThrowDown:!1,airLandBounce:!1,hatKnockedOff:!1,hatKnockImpulse:null,getupKind:"normal",getupHasHit:!1,queuedGetup:null,getupMashCount:0,victoryVariant:0,lastMoveLabel:""}}const ii=class ii{constructor(t="AKIRA",e="DURAL"){E(this,"p1");E(this,"p2");E(this,"phase","intro");E(this,"phaseFrame",0);E(this,"roundNumber",1);E(this,"timerFrames",Fh);E(this,"roundTimeLimitFrames",Fh);E(this,"ringHalfOverride",null);E(this,"ringOutDisabledByUser",!1);E(this,"hitstopFrames",0);E(this,"slowMoCounter",0);E(this,"ringHalfExtent",5.72);E(this,"ringOutEnabled",!0);E(this,"difficulty","normal");E(this,"autoTestLongDown",!1);E(this,"bannerTitle","ROUND 1");E(this,"bannerSub","READY");E(this,"calloutP1","");E(this,"calloutP2","");E(this,"calloutTimerP1",0);E(this,"calloutTimerP2",0);E(this,"winnerSlot",-1);E(this,"activeThrow",null);E(this,"motionCatalog",null);E(this,"cameraShake",0);E(this,"recentBackFrames",[0,0]);E(this,"recentDownFrames",[0,0]);E(this,"frameSfxStartIdx",0);E(this,"pendingLandingBackKick",[!1,!1]);E(this,"tickContactKind","none");E(this,"sfxQueue",[]);E(this,"sparkQueue",[]);E(this,"aiDecisionCooldown",0);E(this,"aiAction","idle");E(this,"aiActionTimer",0);E(this,"aiInput",sn());E(this,"dummyInput",sn());E(this,"roundWinnerSlot",-1);E(this,"roundVictoryTriggered",!1);E(this,"roundEndCause","ko");E(this,"replayEnabled",!0);E(this,"replayRing",[]);E(this,"replayClip",[]);E(this,"replaySubTick",0);E(this,"replayDone",!1);E(this,"replayP1");E(this,"replayP2");this.p1=$a(0,t,"akira"),this.p2=$a(1,e,"dural"),this.replayP1=$a(0,t,"akira"),this.replayP2=$a(1,e,"dural"),this.resetMatch(t,e,"akira","dural")}setRingBounds(t){this.ringOutDisabledByUser?(this.ringOutEnabled=!1,this.ringHalfExtent=8):this.ringHalfOverride!==null?(this.ringOutEnabled=t,this.ringHalfExtent=this.ringHalfOverride):(this.ringOutEnabled=t,this.ringHalfExtent=t?5.72:6.5)}setRoundTimeLimit(t){this.roundTimeLimitFrames=t<=0?0:Math.round(t*60),(this.phase==="fighting"||this.phase==="intro")&&(this.timerFrames=this.roundTimeLimitFrames)}setRingSizeMode(t,e=!0){if(t==="inf")this.ringOutDisabledByUser=!0,this.ringHalfOverride=8,this.ringOutEnabled=!1,this.ringHalfExtent=8;else{this.ringOutDisabledByUser=!1;const i=t==="8"?3.72:t==="12"?5.72:7.72;this.ringHalfOverride=i,this.ringOutEnabled=e,this.ringHalfExtent=i}}setDifficulty(t){this.difficulty=t}setMotionCatalog(t){this.motionCatalog=t}abortActiveThrow(){this.activeThrow=null,this.p1.activeThrowSlot=void 0,this.p2.activeThrowSlot=void 0,this.recentBackFrames=[0,0],this.recentDownFrames=[0,0]}resetMatch(t,e,i,n){t&&(this.p1.name=t),e&&(this.p2.name=e),i&&(this.p1.fighterId=i),n&&(this.p2.fighterId=n),this.p1.wins=0,this.p2.wins=0,this.roundNumber=1,this.winnerSlot=-1,this.startRound()}startRound(){const t=(e,i)=>{e.x=i===0?-1.23:1.23,e.y=0,e.z=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=i===0?Math.PI*.5:-Math.PI*.5,e.hp=ta,e.trailHp=ta,e.state="idle",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.moveHasHit=!1,e.moveHitCount=0,e.guardBlockClipId=0,e.guardBlockFrames=0,e.guardBlockTotal=0,e.bufferedChain=null,e.stunFrames=0,e.hitstunLow=!1,e.juggleCount=0,e.comboCount=0,e.comboTimer=0,e.invulnFrames=0,e.downHitTaken=!1,e.downHitReactFrames=0,e.postThrowDown=!1,e.airLandBounce=!1,e.hatKnockedOff=!1,e.hatKnockImpulse=null,e.getupKind="normal",e.getupHasHit=!1,e.queuedGetup=null,e.getupMashCount=0,e.directRomMotion=void 0,e.lastMoveLabel=""};t(this.p1,0),t(this.p2,1),this.phase="intro",this.phaseFrame=0,this.roundWinnerSlot=-1,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayRing.length=0,this.replayClip.length=0,this.replaySubTick=0,this.replayDone=!1,this.timerFrames=this.roundTimeLimitFrames,this.hitstopFrames=0,this.slowMoCounter=0,this.activeThrow=null,this.p1.throwAttackerId=void 0,this.p2.throwAttackerId=void 0,this.bannerTitle=`ROUND ${this.roundNumber}`,this.bannerSub="READY",this.calloutP1="",this.calloutP2="",this.calloutTimerP1=0,this.calloutTimerP2=0,this.cameraShake=0,this.sfxQueue.push({kind:"roundStart",roundNumber:this.roundNumber})}consumeSfx(){if(this.sfxQueue.length===0)return[];const t=this.sfxQueue.slice();return this.sfxQueue.length=0,t}consumeSparks(){if(this.sparkQueue.length===0)return[];const t=this.sparkQueue.slice();return this.sparkQueue.length=0,t}step(t,e,i,n){this.frameSfxStartIdx=this.sfxQueue.length,this.cameraShake*=.84,this.cameraShake<.002&&(this.cameraShake=0);for(const l of[this.p1,this.p2])l.trailHp>l.hp?l.trailHp=Math.max(l.hp,l.trailHp-1.15):l.trailHp=l.hp,l.comboTimer>0&&(l.comboTimer--,l.comboTimer===0&&(l.comboCount=0)),l.invulnFrames>0&&l.invulnFrames--;if(this.calloutTimerP1>0&&--this.calloutTimerP1===0&&(this.calloutP1=""),this.calloutTimerP2>0&&--this.calloutTimerP2===0&&(this.calloutP2=""),this.phase==="fighting"&&this.hitstopFrames>0){const l=(c,u)=>{if(!(!u||c.state!=="attack"||!c.moveId)){if(u.pPressed){const h=hs(c.fighterId,c.moveId,"p",{down:u.down,back:u.back,up:u.up});h&&(c.bufferedChain=h)}else if(u.kPressed){const h=hs(c.fighterId,c.moveId,"k",{down:u.down,back:u.back,up:u.up});h&&(c.bufferedChain=h)}}};l(this.p1,t),this.difficulty==="human"&&l(this.p2,e),this.hitstopFrames--;return}if(this.phaseFrame++,this.phase==="intro"){this.phaseFrame===56?(this.bannerTitle="GO!",this.bannerSub="",this.sfxQueue.push({kind:"roundGo"})):this.phaseFrame>=76&&(this.phase="fighting",this.phaseFrame=0,this.bannerTitle="",this.bannerSub=""),this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1);return}if(this.phase==="replay"){if(this.replayClip.length===0){this.replayDone=!0,this.phase="round_end",this.phaseFrame=86,this.bannerTitle="",this.bannerSub="";return}const l=this.phaseFrame>=18&&(t.pPressed||t.kPressed||t.gPressed||t.throwPressed||e!==null&&(e.pPressed||e.kPressed||e.gPressed||e.throwPressed)),c=Math.max(0,this.replayClip.length-1)+16;if(l||this.replaySubTick>=c){this.replayDone=!0,this.phase="round_end",this.phaseFrame=86,this.bannerTitle="",this.bannerSub="";return}if(this.replaySubTick<this.replayClip.length){const u=this.replayClip[this.replaySubTick].sfx;if(u&&u.length>0)for(let h=0;h<u.length;h++)this.sfxQueue.push(u[h])}this.replaySubTick++;return}if(this.phase==="round_end"){if(this.activeThrow)this.stepActiveThrow();else if(this.roundEndCause==="ko"&&!this.roundVictoryTriggered&&!this.replayDone&&this.roundWinnerSlot!==-1){const h=this.roundWinnerSlot===0?this.p1:this.p2,d=this.roundWinnerSlot===0?this.p2:this.p1,m=this.roundWinnerSlot===0?i:n,v=this.roundWinnerSlot===0?n:i,p=this.roundWinnerSlot===0?t:this.difficulty==="human"&&e?e:sn();this.updateFacing(h,d),this.stepFighter(h,d,p),this.stepFighterPhysicsOnly(d),this.resolveBodyCollision(),this.checkAttackHit(h,d,m,v)}else this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2);!this.replayDone&&this.roundEndCause!=="timeover"&&this.phaseFrame<=80&&this.recordReplayFrame();const c=this.roundEndCause==="ko"&&this.roundWinnerSlot!==-1&&((this.roundWinnerSlot===0?this.p1:this.p2).state==="attack"||(this.roundWinnerSlot===0?this.p1:this.p2).state==="jump")?128:90;if(!this.replayDone&&this.replayEnabled&&!this.autoTestLongDown&&this.roundEndCause!=="timeover"&&this.phaseFrame>=c){const h=Math.min(130,this.replayRing.length);if(h>=16){this.replayClip=this.replayRing.slice(this.replayRing.length-h),this.replaySubTick=0,this.phase="replay",this.phaseFrame=0,this.bannerTitle="",this.bannerSub="";return}this.replayDone=!0}const u=this.replayDone||!this.replayEnabled||this.autoTestLongDown||this.roundEndCause==="timeover";if(u&&!this.roundVictoryTriggered&&this.roundWinnerSlot!==-1){const h=this.roundWinnerSlot===0?this.p1:this.p2,d=h.state!=="attack"&&h.state!=="throw_exec"&&h.y<=.01;(this.phaseFrame>=44&&d||this.phaseFrame>=84)&&(this.roundVictoryTriggered=!0,h.state="victory",h.stateFrame=0,h.moveId=null,h.victoryVariant=(h.victoryVariant+1)%3,h.vx=0,h.vz=0,this.sfxQueue.push({kind:"victory",fighterId:h.fighterId,victoryVariant:h.victoryVariant}))}if(u&&this.phaseFrame>=188)if(this.p1.wins>=qa||this.p2.wins>=qa){this.phase="match_end",this.phaseFrame=0;const h=this.p1.wins>=qa?this.p1:this.p2;this.winnerSlot=h.slot,this.bannerTitle=`${h.name} WINS`,this.bannerSub="",h.state!=="victory"&&(h.state="victory",h.stateFrame=0,this.sfxQueue.push({kind:"victory",fighterId:h.fighterId,victoryVariant:h.victoryVariant}))}else this.roundNumber++,this.startRound();return}if(this.phase==="match_end"){if(!this.bannerTitle){const l=this.winnerSlot===0?this.p1:this.winnerSlot===1?this.p2:this.p1.wins>=this.p2.wins?this.p1:this.p2;this.bannerTitle=`${l.name} WINS`}this.p1.stateFrame++,this.p2.stateFrame++,this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2);return}if(this.roundTimeLimitFrames>0&&this.timerFrames>0&&(this.timerFrames--,this.timerFrames===0)){this.resolveTimeOver();return}if(this.activeThrow){this.stepActiveThrow(),this.recordReplayFrame();return}const a=this.difficulty==="dummy"||this.difficulty.startsWith("debug_");let r;if(a)if(this.p2.hp<50&&(this.p2.hp=100),this.difficulty==="debug_down")this.p2.state!=="knockdown"&&this.p2.state!=="ko"?(this.p2.state="knockdown",this.p2.stateFrame=25,this.p2.y=0,this.p2.vy=0,this.p2.vx=0,this.p2.vz=0,this.p2.postThrowDown=!0,this.p2.downHitTaken=!1,this.p2.downHitReactFrames=0):this.p2.downHitReactFrames===0&&this.p2.stateFrame>=68&&(this.p2.stateFrame=25,this.p2.downHitTaken=!1),r=this.dummyInput;else if(this.difficulty==="debug_guard_high")r={...this.dummyInput,g:!0};else if(this.difficulty==="debug_crouch")r={...this.dummyInput,down:!0};else if(this.difficulty==="debug_guard_low")r={...this.dummyInput,down:!0,g:!0};else if(this.difficulty==="debug_punch"){const l=this.timerFrames%45===1;r={...this.dummyInput,p:l,pPressed:l}}else if(this.difficulty==="debug_kick"){const l=this.timerFrames%55===1;r={...this.dummyInput,k:l,kPressed:l}}else r=this.dummyInput;else this.difficulty==="human"&&e?r=e:r=this.computeCpuInput(this.p2,this.p1);if(this.stepFighter(this.p1,this.p2,t),this.activeThrow){this.recordReplayFrame();return}if(this.stepFighter(this.p2,this.p1,r),this.activeThrow){this.recordReplayFrame();return}this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1);const o=()=>{i&&(i.root.position.set(this.p1.x,this.p1.y,this.p1.z),i.root.rotation.y=this.p1.facingYaw,i.root.updateMatrixWorld(!0)),n&&(n.root.position.set(this.p2.x,this.p2.y,this.p2.z),n.root.rotation.y=this.p2.facingYaw,n.root.updateMatrixWorld(!0))};if(this.tickContactKind="none",o(),this.checkAttackHit(this.p1,this.p2,i,n),this.phase==="fighting"&&this.checkAttackHit(this.p2,this.p1,n,i),this.phase!=="fighting"){this.recordReplayFrame();return}this.resolveBodyCollision(i,n),this.checkRingOut(),this.recordReplayFrame()}updateFacing(t,e){const i=t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch"||t.state==="guard_high"||t.state==="guard_low",n=t.state==="attack"&&t.moveFrame<=10;if(!i&&!n)return;const a=e.x-t.x,r=e.z-t.z;if(a*a+r*r<=1e-4)return;let l=Math.atan2(a,r)-t.facingYaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;if(n){if(Math.abs(l)>ii.V60_TRACK_CONE_RAD)return;const c=ii.V60_TURN_TRACK_60HZ;t.facingYaw+=Math.abs(l)>c?Math.sign(l)*c:l}else{const c=ii.V60_TURN_NORMAL_60HZ;t.facingYaw+=Math.abs(l)>c?Math.sign(l)*c:l}}isOpponentDownTargetable(t,e=.45){if(t.state==="knockdown"||t.state==="ko")return!0;if(t.state==="getup"){const i=t.getupKind??"normal";return i==="normal"?t.stateFrame<40:i==="midKick"||i==="lowKick"?t.stateFrame<24:t.stateFrame<12}return t.state==="juggle"&&t.y<e&&t.vy<=0}stepFighter(t,e,i){var u;if(t.state==="throw_exec"||t.state==="thrown")return;t.stateFrame++;const n=t.slot;i.back?this.recentBackFrames[n]=20:this.recentBackFrames[n]>0&&this.recentBackFrames[n]--,i.down?this.recentDownFrames[n]=20:this.recentDownFrames[n]>0&&this.recentDownFrames[n]--;const a=Math.sin(t.facingYaw),r=Math.cos(t.facingYaw);if(t.state!=="knockdown"&&(t.y>0||t.vy>0||t.state==="jump"||t.state==="juggle")){if(t.state==="jump"){if(t.stateFrame<=6&&i.back&&i.kPressed&&Sr(t.fighterId)){t.y=0,t.vy=0,t.vx=0,t.vz=0,this.startAttack(t,"somersault");return}if(i.up&&t.stateFrame>=3&&(t.jumpDur60=t.fighterId==="kage"?44:36),t.stateFrame<=22&&i.pPressed&&this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken&&Math.hypot(e.x-t.x,e.z-t.z)<4.8){const p=t.jumpDur60>=36?Math.max(t.y,.72):0;this.startPounceAttack(t,e,p);return}if(t.jumpDur60>=36&&t.vy<=0&&i.back&&i.k&&(this.pendingLandingBackKick[n]=!0),i.kPressed||t.jumpDur60>=36&&t.vy<=0&&i.back&&i.k&&t.y<=.72){const v=Xa(t.fighterId),p=t.vx*a+t.vz*r,g=Math.hypot(e.x-t.x,e.z-t.z);t.jumpDur60<36?t.jumpAttackKind=p<-.5&&v.hasShortBack?"shortBack":"short":t.vy>0?t.jumpAttackKind=p>.5&&g>=3&&v.hasHighFwd?"highFwd":"highRise":i.back?(t.jumpAttackKind="highBack",this.pendingLandingBackKick[n]=!1):i.forward&&v.hasHighFwd?t.jumpAttackKind="highFwd":t.jumpAttackKind=t.y>.65?"highMid":"highLow",this.startAttack(t,"jk")}else i.pPressed&&(t.jumpAttackKind=t.jumpDur60<36?"short":"highRise",this.startAttack(t,"jp"))}else if(t.state==="attack"&&t.moveId){t.moveFrame++;const v=Dn(t.fighterId,t.moveId);this.emitMoveWhooshIfDue(t,v),t.moveId!=="pounce"&&t.moveId!=="jk"&&t.moveFrame>=v.total60&&(t.state="jump",t.moveId=null,t.stateFrame=0),t.moveId==="pounce"&&(t.moveFrame<=t.pounceHitFrame60?(t.x+=t.pounceStepX,t.z+=t.pounceStepZ):(t.pounceStepX=0,t.pounceStepZ=0),t.vx=0,t.vz=0)}const h=t.state==="attack"&&t.moveId==="pounce"&&t.pounceGravity<0?t.pounceGravity:t.state==="juggle"?E1:Wa;t.vy+=h*oe,t.x+=t.vx*oe,t.y+=t.vy*oe,t.z+=t.vz*oe;const d=this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent),m=d?ja:0;if(t.y<=m&&t.vy<=0)if(t.y=m,t.vy=0,t.state==="juggle")t.state="knockdown",t.stateFrame=0,t.downHitTaken=!1,t.postThrowDown=!1,t.airLandBounce=!0,this.dropHeadgearOnKnockdown(t,t.vx*.45,3.4,t.vz*.45),t.vx*=.58,t.vz*=.58,t.juggleCount=0,d?this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!0}):(this.cameraShake=Math.max(this.cameraShake,.045),this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!1}));else if(t.state==="attack"&&t.moveId==="pounce")t.pounceIsHigh&&t.pounceLandedAtFrame===0&&(t.pounceLandedAtFrame=Math.max(1,t.moveFrame)),t.pounceGravity=0,t.vx=0,t.vz=0;else if(t.state==="jump"&&this.pendingLandingBackKick[n])this.pendingLandingBackKick[n]=!1,t.jumpAttackKind="highBack",t.vx=0,t.vz=0,this.startAttack(t,"jk");else if(t.state==="attack"&&t.moveId==="jk"&&t.jumpAttackKind==="highBack"&&t.moveFrame<44)t.vx=0,t.vz=0;else{this.pendingLandingBackKick[n]=!1;const v=t.state==="attack"&&t.moveId==="jk"&&t.jumpAttackKind==="highFwd"&&Xa(t.fighterId).highFwdEndsGrounded;t.state=v?"getup":"idle",v&&(t.getupKind="normal"),t.moveId=null,t.jumpAttackKind=void 0,t.stateFrame=0,t.vx=0,t.vz=0}return}if((t.state==="guard_high"||t.state==="guard_low")&&t.stunFrames>0){t.x+=t.vx*oe,t.z+=t.vz*oe,Ya(t),t.stunFrames--,t.guardBlockFrames>0&&t.guardBlockFrames--,t.stunFrames<=0&&(t.vx=0,t.vz=0,i.g||(t.state="idle",t.stateFrame=0,t.guardBlockFrames=0));return}if(t.guardBlockFrames>0&&t.guardBlockFrames--,t.state==="hitstun"){t.x+=t.vx*oe,t.z+=t.vz*oe,Ya(t),t.stunFrames--,t.stunFrames<=0&&(t.state="idle",t.stateFrame=0,t.vx=0,t.vz=0);return}if(t.state==="knockdown"){t.x+=t.vx*oe,t.z+=t.vz*oe,Ya(t),(t.y>0||t.vy>0)&&(t.vy+=Wa*oe,t.y+=t.vy*oe,t.y<=0&&t.vy<=0&&(t.y=0,t.vy=0,this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)?this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!0}):this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!1}))),t.downHitReactFrames>0&&t.downHitReactFrames--;const h=this.autoTestLongDown&&t.slot===1,d=!h&&(i.pPressed||i.kPressed||i.gPressed);h||(i.kPressed?(t.getupMashCount++,t.getupMashCount>=3&&(t.queuedGetup=i.down?"lowKick":"midKick")):i.gPressed||i.up?t.queuedGetup||(t.queuedGetup=t.z>=0?"rollLeft":"rollRight"):i.dashFwdPressed||i.forward?t.queuedGetup||(t.queuedGetup="rollFwd"):(i.backstepPressed||i.back)&&(t.queuedGetup||(t.queuedGetup="rollBack")),d&&(t.stateFrame+=2));const m=t.postThrowDown||t.airLandBounce,v=h?240:m?76:96,p=m?44:60,g=!h&&(t.queuedGetup==="rollFwd"||t.queuedGetup==="rollBack"||t.queuedGetup==="rollLeft"||t.queuedGetup==="rollRight")&&t.stateFrame>=p&&(i.gPressed||i.dashFwdPressed||i.backstepPressed),f=!h&&(t.queuedGetup==="midKick"||t.queuedGetup==="lowKick")&&t.getupMashCount>=3&&t.stateFrame>=p&&(i.kPressed||i.pPressed);if(t.downHitReactFrames===0&&(g||f||t.stateFrame>=v)){const M=t.queuedGetup??"normal";t.state="getup",t.stateFrame=0,t.getupKind=M,t.getupHasHit=!1,t.queuedGetup=null,t.getupMashCount=0,t.postThrowDown=!1,t.airLandBounce=!1,t.downHitReactFrames=0,t.y=0,t.vy=0,t.vx=0,t.vz=0,t.invulnFrames=0,M==="rollFwd"?(t.lastMoveLabel="Wake-Up Forward Roll (B1#136)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):M==="rollBack"?(t.lastMoveLabel="Wake-Up Back Roll (B1#128)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):M==="rollLeft"||M==="rollRight"?(t.lastMoveLabel=M==="rollLeft"?"Wake-Up Left Roll (B1#93)":"Wake-Up Right Roll (B1#92)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):M==="midKick"?t.lastMoveLabel="Wake-Up Mid Kick (B1#119)":M==="lowKick"&&(t.lastMoveLabel="Wake-Up Low Sweep (B1#115)")}return}if(t.state==="getup"){const h=t.getupKind??"normal",d=I1[h];if((h==="midKick"||h==="lowKick")&&(t.stateFrame===26&&this.sfxQueue.push({kind:"whoosh",whooshTier:"heavy"}),!t.getupHasHit&&t.stateFrame>=36&&t.stateFrame<=(h==="midKick"?42:40))){const v=e.x-t.x,p=e.z-t.z,g=Math.hypot(v,p),f=g>.01?(v*Math.sin(t.facingYaw)+p*Math.cos(t.facingYaw))/g:1;if(e.invulnFrames<=0&&e.state!=="knockdown"&&e.state!=="ko"&&e.state!=="ringout"&&e.y<(h==="lowKick"?.35:1)&&g<=1.25&&f>=.1){t.getupHasHit=!0;const y=Math.sin(t.facingYaw),_=Math.cos(t.facingYaw);if(e.y<=.05&&(h==="midKick"&&e.state==="guard_high"||h==="lowKick"&&e.state==="guard_low")){const A=Math.sqrt(.5333328)*.3,T=1+.6*(fr(e.fighterId)*.0166667-1),b=Math.sqrt(2*A/(60*T))*30;e.vx=y*b,e.vz=_*b,e.stunFrames=(Math.floor(16/3)+3)*2,e.guardBlockClipId=h==="lowKick"?175:173,e.guardBlockTotal=20,e.guardBlockFrames=20,this.tickContactKind="guard",this.sfxQueue.push({kind:"guard"})}else{const A=e.state==="attack",S=A?22:16;e.hp=Math.max(0,e.hp-S),this.cameraShake=Math.max(this.cameraShake,.065),e.hp<=0?(e.state="juggle",e.stateFrame=0,e.vx=y*2.8,e.vz=_*2.8,e.vy=3.8,A&&this.sfxQueue.push({kind:"hitCounter"}),this.triggerKo(t,e)):(this.sfxQueue.push({kind:A?"hitCounter":"hitHeavy"}),h==="lowKick"||A?(e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.vx=y*1.9,e.vz=_*1.9):(e.state="hitstun",e.stateFrame=0,e.stunFrames=18,e.hitstunLow=!1,e.vx=y*2.4,e.vz=_*2.4))}}}if(h==="rollFwd"||h==="rollBack"||h==="rollLeft"||h==="rollRight"){const v=Math.cos(t.facingYaw),p=Math.sin(t.facingYaw),g=h==="rollLeft"?1.18:h==="rollRight"?-1.19:0,f=h==="rollFwd"?2.05:h==="rollBack"?-1.08:.38,M=g/d,y=f/d;let _=-M*v+y*p,P=M*p+y*v;if(h==="rollFwd"&&Math.abs(e.y-t.y)<.95){const A=t.x+_,S=t.z+P,T=Math.hypot(e.x-t.x,e.z-t.z),b=Math.hypot(e.x-A,e.z-S);b<Ch&&b<T&&(_=0,P=0)}if(t.x+=_,t.z+=P,!this.ringOutEnabled){const A=this.ringHalfExtent-.12;t.x=Math.max(-A,Math.min(A,t.x)),t.z=Math.max(-A,Math.min(A,t.z))}}t.stateFrame>=d&&(t.state="idle",t.stateFrame=0,t.getupKind="normal",t.getupHasHit=!1,t.vx=0,t.vz=0);return}if(t.state==="dash_fwd"){const h=e.x-t.x,d=e.z-t.z,m=Math.hypot(h,d),v=Math.sin(t.facingYaw),p=Math.cos(t.facingYaw);if(i.forward&&m>1.22&&t.stateFrame>=10?(t.vx=v*Th,t.vz=p*Th):(t.vx*=.92,t.vz*=.92),t.x+=t.vx*oe,t.z+=t.vz*oe,i.g){t.state=i.down?"guard_low":"guard_high",t.stateFrame=0,t.vx=0,t.vz=0;return}if(i.throwPressed){const g=this.resolveThrowMove(t.fighterId,t.slot,i,!1);if(g&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,g);return}}if(i.pkPressed){this.startAttack(t,"sigPK");return}if(i.kgPressed){this.startAttack(t,"sigKG");return}if(i.pPressed){this.startAttack(t,"dashP");return}if(i.kPressed){this.startAttack(t,"dashK");return}t.stateFrame>=14&&(!i.forward||m<=1.22)&&(t.state="idle",t.stateFrame=0);return}if(t.state==="backstep"){t.x+=t.vx*oe,t.z+=t.vz*oe,t.vx*=.9,t.vz*=.9,t.stateFrame>=20&&(t.state="idle",t.stateFrame=0);return}if(t.state==="attack"&&t.moveId){t.moveFrame++;const h=je[t.moveId],d=Dn(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,d),t.moveId==="p1"||t.moveId==="fp"||t.moveId==="bp"||t.moveId==="cp"||t.moveId==="dfP"||t.moveId==="k"||t.moveId==="fk"||t.moveId==="bk"||t.moveId==="ck"||t.moveId==="dfK"){const f=t.moveFrame<=6?this.resolveThrowMove(t.fighterId,t.slot,i,!0):null;if(f&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,f);return}if(t.moveFrame<=4&&(i.pkPressed||i.p&&i.k)){this.startAttack(t,"sigPK");return}if(t.moveFrame<=4&&(i.kgPressed||i.k&&i.g)){this.startAttack(t,i.down&&bl(t.fighterId)?"lowKG":"sigKG");return}}const v=Math.max(1,d.chain60-6),p=Math.min(d.total60-2,d.chain60+8);if(t.moveFrame>=v&&t.moveFrame<=p){if(i.pPressed){const f=hs(t.fighterId,t.moveId,"p",{down:i.down,back:i.back,up:i.up});f&&(t.bufferedChain=f)}else if(i.kPressed){const f=hs(t.fighterId,t.moveId,"k",{down:i.down,back:i.back,up:i.up});f&&(t.bufferedChain=f)}}if(t.bufferedChain&&t.moveFrame>=d.chain60){const f=t.bufferedChain;this.startAttack(t,f);return}t.moveId==="pounce"?(t.moveFrame<=t.pounceHitFrame60?(t.x+=t.pounceStepX,t.z+=t.pounceStepZ):(t.pounceStepX=0,t.pounceStepZ=0),t.vx=0,t.vz=0):this.applyAttackRootAdvance(t,h,d,a,r,1);const g=t.moveId==="pounce"&&t.pounceIsHigh&&t.pounceLandedAtFrame>0?Math.max(0,t.pounceLandedAtFrame-d.startup60):0;if(t.moveFrame>=d.total60+g){const f=t.moveId;(u=xo(t.fighterId,f))!=null&&u.endsGrounded?(t.state="getup",t.getupKind="normal",t.moveId=null,t.stateFrame=0,t.vx=0,t.vz=0):(t.state="idle",t.moveId=null,t.stateFrame=0)}return}const o=i.throwPressed||i.pPressed&&i.g||i.gPressed&&i.p,l=this.resolveThrowMove(t.fighterId,t.slot,i,!1);if(l){if(this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,l);return}t.vx=0,t.vz=0,t.state=i.g?i.down?"guard_low":"guard_high":"idle";return}if(o){t.vx=0,t.vz=0,t.state=i.g?i.down?"guard_low":"guard_high":"idle";return}if(this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken){const h=Math.hypot(e.x-t.x,e.z-t.z);if(i.pPressed&&i.up&&h<4.8){this.startPounceAttack(t,e,0);return}if(zl(t.fighterId)&&(e.state==="knockdown"||e.state==="getup"&&(e.getupKind??"normal")==="normal"&&e.stateFrame<40)&&i.pPressed&&!i.g&&(i.down||h<1.38)){this.startAttack(t,"lowDown");return}}if(i.pkPressed||i.pPressed&&i.k||i.kPressed&&i.p){const h=t.fighterId.replace(/-2p$/,"");if((h.startsWith("akira")?"akira":h)==="akira"&&i.forward&&this.recentBackFrames[t.slot]>0){this.recentBackFrames[t.slot]=0,this.startAttack(t,"bp");return}this.startAttack(t,"sigPK");return}if(i.kgPressed||i.kPressed&&i.g||i.gPressed&&i.k){this.startAttack(t,i.down&&bl(t.fighterId)?"lowKG":"sigKG");return}if(i.pPressed){const h=t.fighterId.replace(/-2p$/,""),d=h.startsWith("akira")?"akira":h;i.down&&i.forward?this.startAttack(t,"dfP"):d==="akira"&&i.forward&&this.recentDownFrames[t.slot]>0?(this.recentDownFrames[t.slot]=0,this.startAttack(t,"dfP")):i.down?this.startAttack(t,"cp"):i.forward?this.startAttack(t,"fp"):i.back?this.startAttack(t,"bp"):this.startAttack(t,"p1");return}if(i.kPressed){i.up&&i.back&&Sr(t.fighterId)?this.startAttack(t,"somersault"):i.up&&!i.forward&&!i.back&&Xa(t.fighterId).hasUpKCmd36?this.startAttack(t,"sigKG"):i.down&&i.forward?this.startAttack(t,"dfK"):i.down?this.startAttack(t,"ck"):i.forward?this.startAttack(t,"fk"):i.back?this.startAttack(t,"bk"):this.startAttack(t,"k");return}if(i.g){t.vx=0,t.vz=0,t.state=i.down?"guard_low":"guard_high";return}if(i.up){t.state="jump",t.stateFrame=0,t.jumpDur60=0,t.vy=T1;const h=i.forward?2.85:i.back?-2.25:0;t.vx=a*h,t.vz=r*h,this.sfxQueue.push({kind:"whoosh"});return}if(i.dashFwdPressed){t.state="dash_fwd",t.stateFrame=0,t.vx=a*Eh,t.vz=r*Eh;return}if(i.backstepPressed){t.state="backstep",t.stateFrame=0,t.vx=-a*Ah,t.vz=-r*Ah;return}if(i.down){t.vx=0,t.vz=0,t.state="crouch";return}if(i.forward){const[h]=Ph(t.fighterId);t.state="walk_fwd",t.vx=a*h,t.vz=r*h,t.x+=t.vx*oe,t.z+=t.vz*oe;return}if(i.back){const[,h]=Ph(t.fighterId);t.state="walk_back",t.vx=-a*h,t.vz=-r*h,t.x+=t.vx*oe,t.z+=t.vz*oe;return}t.vx=0,t.vz=0,t.state!=="idle"&&(t.state="idle",t.stateFrame=0)}stepFighterPhysicsOnly(t){if(t.stateFrame++,t.state==="attack"&&t.moveId){t.moveFrame++;const e=je[t.moveId],i=Dn(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,i),t.moveId!=="pounce"&&t.y<=.01){const a=Math.sin(t.facingYaw),r=Math.cos(t.facingYaw);if(this.applyAttackRootAdvance(t,e,i,a,r,.45),!this.ringOutEnabled){const o=this.ringHalfExtent-.16;t.x=Math.max(-o,Math.min(o,t.x)),t.z=Math.max(-o,Math.min(o,t.z))}}const n=t.moveId==="pounce"&&t.pounceIsHigh&&t.pounceLandedAtFrame>0?Math.max(0,t.pounceLandedAtFrame-i.startup60):0;t.moveFrame>=i.total60+n&&(t.state=t.y>.01?"jump":"idle",t.moveId=null,t.stateFrame=0)}else(t.state==="dash_fwd"&&t.stateFrame>=14||t.state==="backstep"&&t.stateFrame>=15||t.state==="getup"&&t.stateFrame>=22)&&(t.state="idle",t.stateFrame=0);if(t.state==="ringout"){if(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"){t.vx=0,t.vz=0,t.y=0,t.vy=0;return}t.vy+=Wa*1.15*oe,t.vx*=.985,t.vz*=.985,t.x+=t.vx*oe,t.y+=t.vy*oe,t.z+=t.vz*oe;const e=this.ringHalfExtent+.95;if(Math.abs(t.x)>=Math.abs(t.z)){const i=Math.sign(t.x)||1;Math.abs(t.x)<e&&t.y<.05&&(t.x+=i*4.2*oe,Math.abs(t.x)>e&&(t.x=i*e))}else{const i=Math.sign(t.z)||1;Math.abs(t.z)<e&&t.y<.05&&(t.z+=i*4.2*oe,Math.abs(t.z)>e&&(t.z=i*e))}t.y<=ja&&(t.y=ja,Math.abs(t.vy)>1.8?(t.vy=-t.vy*.34,t.vx*=.48,t.vz*=.48,this.cameraShake=Math.max(this.cameraShake,.055),this.sfxQueue.push({kind:"matLand"})):(t.vy=0,t.vx*=.72,t.vz*=.72));return}if(t.y>0||t.vy!==0){t.vy+=Wa*oe,t.x+=t.vx*oe,t.y+=t.vy*oe,t.z+=t.vz*oe;const i=this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)?ja:0;t.y<=i&&(t.y=i,t.vy=0,t.vx*=.58,t.vz*=.58,t.hp<=0?(t.state="ko",t.stateFrame=0,t.postThrowDown=!1,t.airLandBounce=!0):t.state==="jump"&&(t.state="idle",t.stateFrame=0))}else t.x+=t.vx*oe,t.z+=t.vz*oe,Ya(t)}canThrowOpponent(t,e){return this.activeThrow||e.y>.25||e.state==="knockdown"||e.state==="ko"||e.state==="ringout"||e.state==="thrown"||e.state==="throw_exec"||e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck")?!1:Math.hypot(e.x-t.x,e.z-t.z)<=1.24}resolveThrowMove(t,e,i,n){const a=t.replace(/-2p$/,""),r=a.startsWith("akira")?"akira":a,o=this.recentBackFrames[e]>0,l=this.recentDownFrames[e]>0;return!n&&(r==="wolf"||r==="dural")&&i.pPressed&&i.forward&&o&&l&&Ws(r,"throwBF")?(this.recentBackFrames[e]=0,this.recentDownFrames[e]=0,"throwBF"):!n&&(r==="jeffry"||r==="dural")&&i.down&&i.forward&&(i.pkPressed||i.pPressed&&i.k||i.kPressed&&i.p)&&Ws(r,"throwBF")?"throwBF":(n?i.throwPressed||i.p&&i.g:i.throwPressed||i.pPressed&&i.g||i.gPressed&&i.p)?i.forward&&o&&Ws(r,"throwBF")?(this.recentBackFrames[e]=0,"throwBF"):i.forward?Ws(r,"throwF")?"throwF":"throw":i.back?Ws(r,"throwB")?"throwB":"throw":r==="akira"?null:"throw":null}getMoveWhooshTier(t){switch(t){case"p1":case"p2":case"cp":case"jp":return"light";case"pppk":case"pppkLow":case"ppbpK":case"ppk":case"kk":case"bk":case"bp":case"dfP":case"dfK":case"dashP":case"dashK":case"sigPK":case"sigKG":case"somersault":case"pounce":return"heavy";default:return"medium"}}getV60MoveVoiceRow(t,e){var a;const i=t.replace(/-2p$/,""),n=i.startsWith("akira")?"akira":i;return(a=ii.V60_MOVE_VOICE_ROW[n])==null?void 0:a[e]}getV60HitSfxIdx(t,e){var a;const i=t.replace(/-2p$/,""),n=i.startsWith("akira")?"akira":i;return((a=ii.V60_MOVE_HIT_SFX_IDX[n])==null?void 0:a[e])??0}emitMoveWhooshIfDue(t,e){if(t.moveWhooshPlayed||!t.moveId)return;if(t.moveId==="throw"||t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"){if(t.moveFrame<4)return}else{const n=Math.max(1,e.startup60-5);if(t.moveFrame<n)return}t.moveWhooshPlayed=!0;const i=this.getV60MoveVoiceRow(t.fighterId,t.moveId);this.sfxQueue.push({kind:"whoosh",whooshTier:this.getMoveWhooshTier(t.moveId),fighterId:i!==void 0?t.fighterId:void 0,voiceRow:i})}sampleClipRootXZ(t,e){const i=t.frameCount;if(i<=1)return[t.channels[0]??0,t.channels[2*i]??0];const n=Math.max(0,Math.min(i-1.0001,e)),a=Math.floor(n),r=Math.min(i-1,a+1),o=n-a,l=t.channels[a]+(t.channels[r]-t.channels[a])*o,c=2*i,u=t.channels[c+a]+(t.channels[c+r]-t.channels[c+a])*o;return[l,u]}sampleClipRootXYZ(t,e){const i=t.frameCount;if(i<=1)return[t.channels[0]??0,t.channels[i]??0,t.channels[2*i]??0];const n=Math.max(0,Math.min(i-1.0001,e)),a=Math.floor(n),r=Math.min(i-1,a+1),o=n-a,l=t.channels[a]+(t.channels[r]-t.channels[a])*o,c=t.channels[i+a]+(t.channels[i+r]-t.channels[i+a])*o,u=2*i,h=t.channels[u+a]+(t.channels[u+r]-t.channels[u+a])*o;return[l,c,h]}applyAttackRootAdvance(t,e,i,n,a,r){if(t.attackUseRomRoot&&this.motionCatalog&&t.moveId){const o=xh(this.motionCatalog,t.fighterId,t.moveId,!!t.p1IsFar);if(o){const[l,c]=this.sampleClipRootXZ(o,t.moveFrame*.5),u=l-(t.attackPrevRootX??l),h=c-(t.attackPrevRootZ??c);t.attackPrevRootX=l,t.attackPrevRootZ=c;const d=Math.cos(t.facingYaw),m=Math.sin(t.facingYaw);t.x+=-u*d+h*m,t.z+=u*m+h*d;return}}if(t.moveFrame<=i.activeEnd60&&e.lungeSpeed>0){const o=e.lungeSpeed*r*(1-t.moveFrame/(i.activeEnd60+4));t.x+=n*o*oe,t.z+=a*o*oe}}startAttack(t,e){const i=t.state==="attack"?t.moveId:null,n=!!t.p1IsFar,a=t.attackPrevRootX??0,r=t.attackPrevRootZ??0;t.state="attack",t.stateFrame=0,t.moveId=e,t.moveFrame=0,t.moveHasHit=!1,t.moveWhooshPlayed=!1,t.moveHitCount=0,t.guardBlockFrames=0,t.bufferedChain=null,t.lastMoveLabel=Fd(t.fighterId,e);const o=t.slot===0?this.p2:this.p1;if(t.p1IsFar=e==="p1"&&Math.hypot(o.x-t.x,o.z-t.z)>1.5,t.attackUseRomRoot=!1,t.attackPrevRootX=0,t.attackPrevRootZ=0,this.motionCatalog&&e!=="pounce"&&e!=="jp"&&e!=="jk"){const l=xh(this.motionCatalog,t.fighterId,e,t.p1IsFar);if(l&&l.frameCount>1){const c=l.frameCount,u=2*c,h=l.channels[u];let d=h;for(let m=1;m<c;m++){const v=l.channels[u+m];v>d&&(d=v)}(d-h>=.025||e==="somersault")&&(t.attackUseRomRoot=!0,(e==="p2"&&i==="p1"&&!n||e==="p3"&&i==="p2")&&h>r?(t.attackPrevRootX=a,t.attackPrevRootZ=r):(t.attackPrevRootX=l.channels[0],t.attackPrevRootZ=h))}}}startPounceAttack(t,e,i=0){this.startAttack(t,"pounce");const n=Dn(t.fighterId,"pounce"),a=i>.04;t.pounceIsHigh=a,t.pounceLandedAtFrame=0;const r=e.x-t.x,o=e.z-t.z,l=Math.hypot(r,o),c=l>.001?r/l:Math.sin(t.facingYaw),u=l>.001?o/l:Math.cos(t.facingYaw),h=e.x-c*.45,d=e.z-u*.45,m=h-t.x,v=d-t.z,p=ii.V60_POUNCE_208_278[t.fighterId];if(a&&p){const f=p.highG669*9.80001,M=p.high170A+2,y=M/30,_=M*2;t.y=i,t.vy=.5*f*y+(0-i)/y,t.pounceGravity=-f,t.pounceHitFrame60=_,t.pounceStepX=m/_,t.pounceStepZ=v/_}else{const g=p?p.shortHit30*2:n.startup60,f=Math.max(1,Math.max(n.startup60,g)-t.moveFrame+1);t.pounceHitFrame60=Math.max(n.startup60,g),t.pounceStepX=m/f,t.pounceStepZ=v/f,t.y=0,t.vy=0,t.pounceGravity=0}t.vx=0,t.vz=0,t.lastMoveLabel=a?"大ジャンプダウン攻撃 (↑+P)":"ダウン攻撃 (↑+P)",l>.15&&(t.facingYaw=Math.atan2(r,o))}resolveBodyCollision(t=null,e=null){if(this.activeThrow||this.p1.state==="ringout"||this.p2.state==="ringout"||this.p1.state==="throw_exec"||this.p2.state==="throw_exec"||this.p1.state==="thrown"||this.p2.state==="thrown"||this.p1.state==="attack"&&this.p1.moveId==="pounce"||this.p2.state==="attack"&&this.p2.moveId==="pounce"||Math.abs(this.p1.y-this.p2.y)>.65)return;const i=this.p2.x-this.p1.x,n=this.p2.z-this.p1.z,a=Math.hypot(i,n),r=a>.001?i/a:Math.sin(this.p1.facingYaw),o=a>.001?n/a:Math.cos(this.p1.facingYaw),l=this.p1.state==="knockdown"||this.p1.state==="getup"||this.p1.state==="ko",c=this.p2.state==="knockdown"||this.p2.state==="getup"||this.p2.state==="ko",u=this.p1.state==="attack",h=this.p2.state==="attack",d=this.p1.state==="crouch"||this.p2.state==="crouch"||this.p1.state==="guard_low"||this.p2.state==="guard_low";let m=0;if(t&&e&&!l&&!c&&a<1.8){const v=u&&this.tickContactKind!=="guard"&&this.p1.moveId!==null&&(je[this.p1.moveId].activeLimb==="wristL"||je[this.p1.moveId].activeLimb==="wristR"),p=u&&this.tickContactKind!=="guard"&&this.p1.moveId!==null&&(je[this.p1.moveId].activeLimb==="ankleL"||je[this.p1.moveId].activeLimb==="ankleR"),g=h&&this.tickContactKind!=="guard"&&this.p2.moveId!==null&&(je[this.p2.moveId].activeLimb==="wristL"||je[this.p2.moveId].activeLimb==="wristR"),f=h&&this.tickContactKind!=="guard"&&this.p2.moveId!==null&&(je[this.p2.moveId].activeLimb==="ankleL"||je[this.p2.moveId].activeLimb==="ankleR");for(let _=0;_<30;_++){const[P,A,S,T,,b]=ds[_],x=b==="arm"&&v||b==="leg"&&p;Lh[_]=x?1:0,x||(Xe.set(A,S,T).applyMatrix4(t.joints[P].matrixWorld),us[_*3]=Xe.x,us[_*3+1]=Xe.y,us[_*3+2]=Xe.z);const R=b==="arm"&&g||b==="leg"&&f;Dh[_]=R?1:0,R||(Xe.set(A,S,T).applyMatrix4(e.joints[P].matrixWorld),Mi[_*3]=Xe.x,Mi[_*3+1]=Xe.y,Mi[_*3+2]=Xe.z)}let M=0;for(let _=0;_<30;_++){if(Lh[_])continue;const P=us[_*3],A=us[_*3+1],S=us[_*3+2],T=ds[_][4];for(let b=0;b<30;b++){if(Dh[b])continue;const x=Mi[b*3],R=Mi[b*3+1],D=Mi[b*3+2],L=T+ds[b][4],H=P-x,W=A-R,O=S-D,K=H*H+W*W+O*O;if(K<L*L){const V=L-Math.sqrt(K);V>M&&(M=V)}}}const y=this.tickContactKind==="hit"?.5:1;m=Math.max(Math.max(0,.2-a),M*y)}else m=Math.max(0,(l||c?.62:d?R1:Ch)-a);if(!(m<=5e-4))if(c&&!l)this.p1.x-=r*m,this.p1.z-=o*m;else if(l&&!c)this.p2.x+=r*m,this.p2.z+=o*m;else if(u!==h)u?(this.p2.x+=r*m,this.p2.z+=o*m):(this.p1.x-=r*m,this.p1.z-=o*m);else{const v=m*.5;this.p1.x-=r*v,this.p1.z-=o*v,this.p2.x+=r*v,this.p2.z+=o*v}}checkRingOut(){if(this.phase!=="fighting")return;const t=this.ringHalfExtent;if(!this.ringOutEnabled){for(const e of[this.p1,this.p2])e.x=Math.max(-t,Math.min(t,e.x)),e.z=Math.max(-t,Math.min(t,e.z));return}for(const[e,i]of[[this.p1,this.p2],[this.p2,this.p1]]){const n=e.state==="knockdown"||e.state==="ko",a=n?t-.14:t;if(Math.abs(e.x)>a||Math.abs(e.z)>a){const r=!n&&(e.y>.08||e.vy>.5||e.state==="attack"||e.state==="juggle"||e.state==="jump"||e.state==="getup"||e.state==="throw_exec"||e.state==="thrown"),o=Math.max(Math.abs(e.x),Math.abs(e.z))>t+.22;e.state="ringout",e.stateFrame=0;const l=Math.abs(e.x)>=Math.abs(e.z)?Math.sign(e.x):0,c=Math.abs(e.z)>Math.abs(e.x)?Math.sign(e.z):0,u=Math.abs(e.x)>a?Math.sign(e.x):Math.sign(e.vx),h=Math.abs(e.z)>a?Math.sign(e.z):Math.sign(e.vz),d=u*Math.sin(e.facingYaw)+h*Math.cos(e.facingYaw);if(r||o){e.ringoutKind="air";const m=l,v=c;m!==0&&Math.abs(e.x)<t+.45&&(e.x=m*(t+.45)),v!==0&&Math.abs(e.z)<t+.45&&(e.z=v*(t+.45)),e.vx=m!==0?m*Math.max(2.6,Math.abs(e.vx)):e.vx*.7,e.vz=v!==0?v*Math.max(2.6,Math.abs(e.vz)):e.vz*.7,e.y>=-.02&&e.vy>=0&&(e.vy=Math.min(e.vy,.4))}else if(n){e.ringoutKind=d>=0?"downFwd":"downBack";const m=Math.atan2(l,c);e.facingYaw=e.ringoutKind==="downFwd"?m:m+Math.PI,l!==0&&(e.x=l*(t-.02)),c!==0&&(e.z=c*(t-.02)),e.vx=0,e.vz=0,e.y=0,e.vy=0}else{e.ringoutKind=d>=0?"fwd":"back";const m=Math.atan2(l,c);e.facingYaw=e.ringoutKind==="fwd"?m:m+Math.PI,e.vx=0,e.vz=0,e.y=0,e.vy=0}i.wins++,this.roundWinnerSlot=i.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ringout",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.bannerTitle="RING OUT",this.bannerSub="",this.cameraShake=0,this.sfxQueue.push({kind:"ringOut"});return}}}checkAttackHit(t,e,i,n){var Gt;if(t.state!=="attack"||!t.moveId||t.moveHasHit)return;const a=this.phase==="round_end"&&this.roundEndCause==="ko";if(e.invulnFrames>0||e.state==="ringout"||e.state==="ko"&&!a)return;const r=je[t.moveId],o=Dn(t.fighterId,t.moveId),l=r.isPounce&&t.pounceIsHigh?t.pounceLandedAtFrame>0?t.pounceLandedAtFrame:t.pounceHitFrame60:0,c=l>0?Math.max(8,l-3):o.startup60,u=l>0?Math.max(o.activeEnd60,l+18):r.isPounce?Math.max(o.activeEnd60,o.startup60+14):o.activeEnd60;if(t.moveFrame<c||t.moveFrame>=u)return;if(r.hitsDowned&&(e.state==="knockdown"||a||r.isPounce&&e.state==="getup"||e.state==="getup"&&(e.getupKind??"normal")==="normal"&&e.stateFrame<40||e.state==="juggle"&&e.y<.35)){if(!r.hitsDowned||r.isPounce&&t.pounceIsHigh&&t.y>.45)return;const ot=t.fighterId.startsWith("akira")&&(t.moveId==="lowDown"||t.moveId==="pounce"),mt=ot?2:1;if(t.moveHitCount>=mt||!a&&(!ot&&e.downHitTaken||ot&&t.moveHitCount===0&&e.downHitTaken))return;if(ot){const xt=t.moveId==="lowDown"?17:l>0?l:40,it=t.moveId==="lowDown"?29:l>0?l+10:50;if(t.moveHitCount===0&&t.moveFrame<xt||t.moveHitCount===1&&t.moveFrame<it)return}let ht=!1;if(i&&n){n.joints.torso.getWorldPosition(Xs),n.joints.pelvis.getWorldPosition(js),n.joints.head.getWorldPosition(Ys);const xt=r.isPounce?["ankleL","ankleR","wristL","wristR","pelvis"]:["wristR","wristL","ankleR","ankleL"],it=r.isPounce?.78:.72;let ut=1/0;for(const St of xt){i.joints[St].getWorldPosition(Je);const Rt=Math.min(Je.distanceTo(Xs),Je.distanceTo(js),Je.distanceTo(Ys));if(Rt<ut&&(ut=Rt,Ci.copy(Je)),Rt<=it){ht=!0;break}}if(!ht&&r.isPounce){n.joints.kneeL.getWorldPosition(ps);for(const St of["ankleL","ankleR","wristR"])if(i.joints[St].getWorldPosition(Je),Je.distanceTo(ps)<=.68){ht=!0,Ci.copy(Je);break}}}else{const xt=e.x-t.x,it=e.z-t.z,ut=Math.hypot(xt,it),St=ut>.01?(xt*Math.sin(t.facingYaw)+it*Math.cos(t.facingYaw))/ut:1,Rt=r.isPounce?1.05:.96;ut<=Rt&&(ut<.5||St>=.15)&&(ht=!0,Ci.set(e.x,.25,e.z))}if(!ht)return;if(!a&&(e.state==="juggle"||e.state==="getup")&&(e.state="knockdown",e.stateFrame=18,e.getupKind="normal",e.getupHasHit=!1,e.queuedGetup=null,e.getupMashCount=0,e.invulnFrames=0,e.y=0,e.vy=0,e.juggleCount=0),t.moveHitCount++,t.moveHitCount>=mt)t.moveHasHit=!0;else if(ot&&!a){const xt=this.autoTestLongDown&&e.slot===1?240:e.postThrowDown?42:56;e.stateFrame=Math.min(e.stateFrame,xt-22)}if(!a){e.downHitTaken=!0;const xt=this.autoTestLongDown&&e.slot===1?182:18;e.stateFrame=Math.min(e.stateFrame,xt)}const Ft=e.x-t.x,lt=e.z-t.z,C=Math.hypot(Ft,lt),w=C>.001?Ft/C:Math.sin(t.facingYaw),G=C>.001?lt/C:Math.cos(t.facingYaw);e.vy=0,e.y=0,e.vx=w*(r.isPounce?1.1:.7),e.vz=G*(r.isPounce?1.1:.7),e.downHitReactFrames=26,e.airLandBounce=!0,e.postThrowDown=!1,this.sparkQueue.push({x:e.x,y:.25,z:e.z,kind:"heavy"});const q=r.isPounce?ii.V60_POUNCE_208_278[t.fighterId]:void 0,tt=xo(t.fighterId,t.moveId),$=q?t.pounceIsHigh?q.highDmg:q.shortDmg:tt?tt.romDamage:null,kt=$!==null?Math.max(1,Math.round($*(e.maxHp/160))):r.damage,yt=ot?t.moveHitCount===1?Math.round(kt*.55):Math.max(6,kt-Math.round(kt*.55)+4):kt;a||(e.hp=Math.max(0,e.hp-yt)),t.comboCount++,t.comboTimer=55;const dt=ot&&t.moveHitCount===2?"2 HIT DOWN ATTACK!":"DOWN ATTACK!";t.slot===0?(this.calloutP1=dt,this.calloutTimerP1=55):(this.calloutP2=dt,this.calloutTimerP2=55),this.hitstopFrames=0,this.cameraShake=.12,!a&&e.hp<=0?this.triggerKo(t,e):this.sfxQueue.push({kind:"hitHeavy"});return}if(!(r.hitsDowned&&!r.isPounce)){if(r.isPounce)return}if(r.isThrow){if(this.activeThrow||e.y>.25||e.state==="thrown"||e.state==="throw_exec"||Math.hypot(e.x-t.x,e.z-t.z)>1.24)return;const mt=t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"?t.moveId:"throw";t.moveHasHit=!0,this.startSynchronizedThrow(t,e,mt);return}const d=xo(t.fighterId,t.moveId),m=d&&d.hitLevel!=="throw"&&d.hitLevel!=="down"?d.hitLevel:r.hitLevel;let v=d?d.romDamage:null;if(t.moveId==="jk"){const ot=Xa(t.fighterId);v=t.jumpAttackKind==="short"?ot.shortDmg:t.jumpAttackKind==="shortBack"?ot.shortBackDmg:t.jumpAttackKind==="highFwd"?ot.highFwdDmg:t.jumpAttackKind==="highBack"?ot.highBackDmg:t.jumpAttackKind==="highMid"||t.jumpAttackKind==="highLow"?30:ot.highDmg}const p=v!==null?Math.max(1,Math.round(v*(e.maxHp/160))):r.damage,g=e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck");if(m==="high"&&g&&e.y<=.05)return;if(!(t.moveId==="bk"||t.moveId==="pppk"||t.moveId==="pppkLow"||t.moveId==="dfK"||t.moveId==="lowKG"||t.moveId==="somersault")){const ot=e.x-t.x,mt=e.z-t.z,ht=Math.hypot(ot,mt);if(ht>.25&&(ot*Math.sin(t.facingYaw)+mt*Math.cos(t.facingYaw))/ht<-.15)return}if(n)n.joints.head.getWorldPosition(Ys),n.joints.torso.getWorldPosition(Xs),n.joints.pelvis.getWorldPosition(js);else{const ot=g?-.42:0;Ys.set(e.x,e.y+1.55+ot,e.z),Xs.set(e.x,e.y+1.15+ot,e.z),js.set(e.x,e.y+.78+ot*.6,e.z)}const M=(ot,mt,ht)=>{const Ft=ht.x-mt.x,lt=ht.y-mt.y,C=ht.z-mt.z,w=Ft*Ft+lt*lt+C*C;if(w<1e-6)return ot.distanceTo(mt);const G=Math.max(0,Math.min(1,((ot.x-mt.x)*Ft+(ot.y-mt.y)*lt+(ot.z-mt.z)*C)/w)),q=mt.x+Ft*G,tt=mt.y+lt*G,$=mt.z+C*G;return Math.hypot(ot.x-q,ot.y-tt,ot.z-$)},y=Math.min(.11,r.hitRadius*.62),_=d&&d.romReachM>0?Math.min(.16,Math.max(.04,(d.romReachM-.6)*.14+.04)):Math.min(.07,r.reachOffset*.45),P=e.state==="guard_high",A=P?.23:.13,S=P?.27:.17,T=P?.23:.15;let b=!1;if(i&&n){const ot=d&&d.limb>0&&((Gt=Cn[d.limb])!=null&&Gt.length)?Cn[d.limb]:r.activeLimb==="wristR"?Cn[5]:r.activeLimb==="wristL"?Cn[6]:r.activeLimb==="ankleR"?Cn[9]:r.activeLimb==="ankleL"?Cn[10]:Cn[16];for(let lt=0;lt<30;lt++){const[C,w,G,q]=ds[lt];Xe.set(w,G,q).applyMatrix4(n.joints[C].matrixWorld),Mi[lt*3]=Xe.x,Mi[lt*3+1]=Xe.y,Mi[lt*3+2]=Xe.z}const mt=e.state==="guard_high"||e.state==="guard_low",ht=mt?.035:0;let Ft=1/0;for(let lt=0;lt<ot.length;lt++){const C=ot[lt],[w,G,q,tt,$]=ds[C];Xe.set(G,q,tt).applyMatrix4(i.joints[w].matrixWorld);const kt=Xe.x,yt=Xe.y,dt=Xe.z;for(let xt=0;xt<30;xt++){if(!mt&&(xt===5||xt===6||xt===7||xt===10||xt===11||xt===12)||!mt&&m==="high"&&xt>=14||!mt&&m==="mid"&&(xt>=17&&xt<=21||xt>=25))continue;const it=Mi[xt*3],ut=Mi[xt*3+1],St=Mi[xt*3+2],Rt=$+ds[xt][4]+ht,vt=kt-it,Vt=yt-ut,Ut=dt-St,ae=vt*vt+Vt*Vt+Ut*Ut;if(ae<Rt*Rt){const B=Math.sqrt(ae)-Rt;B<Ft&&(Ft=B,Ci.set((kt+it)*.5,(yt+ut)*.5,(dt+St)*.5)),b=!0}}if(b)break}}else{const ot=Math.sin(t.facingYaw),mt=Math.cos(t.facingYaw),ht=r.activeLimb==="ankleL"||r.activeLimb==="ankleR",Ft=d&&d.romReachM>0?d.romReachM:(ht?.88:.74)+_,lt=m==="low"?.35:m==="high"?1.38:1.05;ps.set(t.x+ot*.15,t.y+lt,t.z+mt*.15),Je.set(t.x+ot*Ft,t.y+lt,t.z+mt*Ft),Ci.copy(Je);const C=M(Ys,ps,Je)<y+A,w=M(Xs,ps,Je)<y+S,G=M(js,ps,Je)<y+T,q=Math.hypot(Je.x-e.x,Je.z-e.z),tt=m==="low"&&e.y<.25&&q<y+.15;b=C||w||G||tt}if(!b)return;t.moveHasHit=!0;const x=e.y<=.05&&(e.state==="guard_high"&&(m==="high"||m==="mid")||e.state==="guard_low"&&m==="low"),R=Math.sin(t.facingYaw),D=Math.cos(t.facingYaw);if(x){const ot=d?d.limb!==5&&d.limb!==6:r.activeLimb==="ankleL"||r.activeLimb==="ankleR",mt=d&&d.reactIdx>0?C1[d.reactIdx]:void 0,ht=e.state==="guard_low"?ot?175:176:p>=35?188:mt??(m==="high"?ot?166:170:173),Ft=ht===188?40:20;e.guardBlockClipId=ht,e.guardBlockTotal=Ft,e.guardBlockFrames=Ft;const lt=Math.sqrt(Math.max(1,p)*.0333333)*.3,w=1+.6*(fr(e.fighterId)*.0166667-1),G=Math.sqrt(2*lt/(60*w))*30;e.vx=R*G,e.vz=D*G,e.stunFrames=(Math.floor(p/3)+3)*2,this.tickContactKind="guard",this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,p>=25?.045:.025),this.sparkQueue.push({x:Ci.x,y:Ci.y,z:Ci.z,kind:"guard"}),this.sfxQueue.push({kind:"guard"});return}this.tickContactKind="hit";const L=e.state==="attack"||e.state==="getup"&&(e.getupKind==="midKick"||e.getupKind==="lowKick"),H=e.state==="juggle",W=!H&&(e.y>.12||e.state==="jump");let O=p;(L||W)&&(O=Math.floor(O*3/2)),e.hp=Math.max(0,e.hp-O),t.comboCount++,t.comboTimer=55;const K=t.comboCount>=2?`${t.comboCount} HIT COMBO!`:L?"COUNTER HIT!":"";K&&(t.slot===0?(this.calloutP1=K,this.calloutTimerP1=54):(this.calloutP2=K,this.calloutTimerP2=54));const V=d?d.limb===5||d.limb===6:r.activeLimb==="wristL"||r.activeLimb==="wristR",rt=e.fighterId.startsWith("dural"),et=this.getV60HitSfxIdx(t.fighterId,t.moveId),nt=r.sfxHeavy||L||O>=20;this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,nt?.085:.035),this.sparkQueue.push({x:Ci.x,y:Ci.y,z:Ci.z,kind:nt?"heavy":"hit"});const gt={damage:O,isKick:!V,defenderIsDural:rt,hitSfxIdx:et},X=1+.6*(fr(e.fighterId)*.0166667-1);let N=Math.sqrt(Math.max(1,O)*.0333333)*.3;const Q=Ih[(d==null?void 0:d.kbIdx)??0]??Ih[0];let J=Q[0],ct=N*Q[1];t.fighterId.startsWith("akira")&&(J+=1536,ct*=1.2),L&&(J+=3584,ct*=1.2),J>13824&&(J=13824);const _t=Math.sqrt(2*ct/(60*X))*30,wt=J/65536*Math.PI*2,Ot=_t*Math.sin(wt),bt=_t*Math.cos(wt);if(a){e.state="juggle",e.stateFrame=0,e.vx=R*Math.min(2.2,bt),e.vz=D*Math.min(2.2,bt),e.vy=Math.max(2.2,Ot),this.sfxQueue.push({kind:nt?"hitHeavy":"hitLight",...gt});return}if(e.hp<=0){this.hitstopFrames=0,e.state="juggle",e.stateFrame=0,e.vx=R*bt,e.vz=D*bt,e.vy=Math.max(2.4,Ot),this.dropHeadgearOnKnockdown(e,R*2,3.6,D*2),L&&this.sfxQueue.push({kind:"hitCounter",...gt}),this.triggerKo(t,e);return}this.sfxQueue.push({kind:L?"hitCounter":nt?"hitHeavy":"hitLight",...gt});const zt=H||W||((d==null?void 0:d.kdE)??!1)||O>=30;if(zt&&m==="low"&&!H&&!W)e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.y=0,e.vy=0,e.vx=R*(_t*.55),e.vz=D*(_t*.55),this.dropHeadgearOnKnockdown(e,R*1.4,3.2,D*1.4);else if(zt)e.state="juggle",e.stateFrame=0,e.juggleCount=H?e.juggleCount+1:1,e.vy=Math.max(1.8,Ot),e.vx=R*bt,e.vz=D*bt,e.y<.08&&(e.y=.08);else{const ot=Math.sqrt(2*N/(60*X))*30;e.state="hitstun",e.stateFrame=0,e.stunFrames=(Math.floor(O*4/10)+2)*2,e.hitstunLow=m==="low",e.vx=R*ot,e.vz=D*ot}}startSynchronizedThrow(t,e,i="throw"){const n=_l(t.fighterId,i),a=n.meta,r=e.x-t.x,o=e.z-t.z,l=r*r+o*o>4e-4?Math.atan2(r,o):t.facingYaw;t.state="throw_exec",t.stateFrame=0,t.moveId=null,t.moveFrame=0,t.bufferedChain=null,t.activeThrowSlot=i,t.y=0,t.vx=0,t.vy=0,t.vz=0,t.facingYaw=l,t.comboCount=1,t.comboTimer=a.total30*2+20,e.state="thrown",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.bufferedChain=null,e.throwAttackerId=t.fighterId,e.activeThrowSlot=i,e.x=t.x,e.z=t.z,e.y=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=l,e.juggleCount=0;const c=t.fighterId.replace(/-2p$/,""),u=i==="throwBF"&&(c==="wolf"||c==="dural")?"GIANT SWING!":i==="throwBF"&&c==="jeffry"?"SPLASH MOUNTAIN!":i==="throwB"&&c==="kage"?"TENFOOT TOSS!":"THROW!";t.slot===0?(this.calloutP1=u,this.calloutTimerP1=72):(this.calloutP2=u,this.calloutTimerP2=72);const h=this.motionCatalog?n.atk.bank===1?this.motionCatalog.bank1.get(n.atk.id):this.motionCatalog.bank2.get(n.atk.id):void 0,d=this.motionCatalog?n.def.bank===1?this.motionCatalog.bank1.get(n.def.id):this.motionCatalog.bank2.get(n.def.id):void 0;this.activeThrow={attackerSlot:t.slot,defenderSlot:e.slot,attackerId:t.fighterId,throwSlot:i,originX:t.x,originZ:t.z,yaw:l,frame:0,duration60:Math.max(30,a.total30*2),slam60:Math.max(10,Math.min(a.total30*2-4,a.slam30*2)),slamDone:!1,extraHit60:a.extraHit30?a.extraHit30*2:-1,extraHitDone:!1,atkEnd:a.atkEnd,defEnd:a.defEnd,defEndKdYawOffset:a.defEndKdYawOffset,atkEndsGrounded:a.atkEndsGrounded,damage:a.damage,atkClip:h,defClip:d,firstOutSlot:-1};const m=this.getV60MoveVoiceRow(t.fighterId,i);this.sfxQueue.push({kind:"throw",fighterId:m!==void 0?t.fighterId:void 0,voiceRow:m})}stepActiveThrow(){const t=this.activeThrow;if(!t)return;const e=t.attackerSlot===0?this.p1:this.p2,i=t.defenderSlot===0?this.p1:this.p2;t.frame++,e.stateFrame=t.frame,i.stateFrame=t.frame,e.x=t.originX,e.z=t.originZ,e.facingYaw=t.yaw,i.x=t.originX,i.z=t.originZ,i.facingYaw=t.yaw;const n=Math.cos(t.yaw),a=Math.sin(t.yaw),r=(b,x)=>[t.originX+-b*n+x*a,t.originZ+b*a+x*n],o=this.ringHalfExtent,l=(b,x)=>this.ringOutEnabled&&(Math.abs(b)>o||Math.abs(x)>o);let c=t.originX,u=1,h=t.originZ,d=t.originX,m=1,v=t.originZ,p=!1;if(t.atkClip&&t.defClip){p=!0;const b=t.frame*.5,[x,R,D]=this.sampleClipRootXYZ(t.atkClip,b),[L,H,W]=this.sampleClipRootXYZ(t.defClip,b);if([c,h]=r(x,D),[d,v]=r(L,W),u=R,m=H,t.firstOutSlot===-1&&this.ringOutEnabled&&t.frame>=t.slam60-4){const O=l(c,h)&&u<=.55,K=l(d,v)&&m<=.55;if(O&&!K)t.firstOutSlot=e.slot;else if(K&&!O)t.firstOutSlot=i.slot;else if(O&&K){const V=Math.max(Math.abs(c),Math.abs(h)),rt=Math.max(Math.abs(d),Math.abs(v));t.firstOutSlot=V>=rt?e.slot:i.slot}}}if(!t.slamDone&&t.frame>=t.slam60){t.slamDone=!0;const[b,x]=p?[d,v]:r(t.defEnd[0],t.defEnd[1]),[R,D]=p?[c,h]:r(t.atkEnd[0],t.atkEnd[1]),L=l(b,x),H=t.atkEndsGrounded&&l(R,D);if(!L&&!H){const K=t.extraHit60>0?Math.round(t.damage*.55):t.damage;i.hp=Math.max(0,i.hp-K),this.cameraShake=.14,this.sfxQueue.push({kind:"throwSlam",fighterId:i.fighterId})}else if(!L){const K=t.extraHit60>0?Math.round(t.damage*.55):t.damage;i.hp=Math.max(0,i.hp-K)}const W=Math.sin(t.yaw),O=Math.cos(t.yaw);this.dropHeadgearOnKnockdown(i,W*2.4,4.4,O*2.4)}if(t.extraHit60>0&&!t.extraHitDone&&t.frame>=t.extraHit60&&(t.extraHitDone=!0,i.hp>0)){const b=t.damage-Math.round(t.damage*.55);i.hp=Math.max(0,i.hp-b),this.cameraShake=.12,this.sfxQueue.push({kind:"hitHeavy",damage:b,isKick:!1,defenderIsDural:i.fighterId.startsWith("dural")})}const g=this.ringOutEnabled&&t.slamDone&&t.frame>=t.slam60+2&&p&&(l(c,h)&&u<=.45||l(d,v)&&m<=.45);if(t.frame<t.duration60&&!g)return;const[f,M]=g?[c,h]:r(t.atkEnd[0],t.atkEnd[1]),[y,_]=g?[d,v]:r(t.defEnd[0],t.defEnd[1]);if(this.ringOutEnabled)e.x=f,e.z=M;else{const b=this.ringHalfExtent-.18;e.x=Math.max(-b,Math.min(b,f)),e.z=Math.max(-b,Math.min(b,M))}i.x=y,i.z=_;const P=i.x-e.x,A=i.z-e.z;P*P+A*A>.002&&(e.facingYaw=Math.atan2(P,A)),i.facingYaw=t.yaw+t.defEndKdYawOffset,this.activeThrow=null,e.activeThrowSlot=void 0,i.throwAttackerId=void 0,i.activeThrowSlot=void 0;const S=l(e.x,e.z),T=l(i.x,i.z);if(S||T){let b,x;if(S&&!T)b=e,x=i;else if(T&&!S)b=i,x=e;else if(t.firstOutSlot===e.slot)b=e,x=i;else if(t.firstOutSlot===i.slot)b=i,x=e;else{const L=Math.max(Math.abs(e.x),Math.abs(e.z)),H=Math.max(Math.abs(i.x),Math.abs(i.z));b=L>=H?e:i,x=b===e?i:e}const R=Math.abs(b.x)>=Math.abs(b.z)?Math.sign(b.x):0,D=Math.abs(b.z)>Math.abs(b.x)?Math.sign(b.z):0;if(b.state="ringout",b.stateFrame=0,b.ringoutKind="air",b.postThrowDown=!0,b.airLandBounce=!1,R!==0&&Math.abs(b.x)<o+.45&&(b.x=R*(o+.45)),D!==0&&Math.abs(b.z)<o+.45&&(b.z=D*(o+.45)),b.y=Math.max(.02,g?Math.max(.02,(b===e?u:m)-.12):.02),b.vx=R*2.2,b.vz=D*2.2,b.vy=-1.2,x.state=x===i?"knockdown":t.atkEndsGrounded?"getup":"idle",x.stateFrame=0,x.postThrowDown=x===i,l(x.x,x.z)){const L=Math.abs(x.x)>=Math.abs(x.z)?Math.sign(x.x):0,H=Math.abs(x.z)>Math.abs(x.x)?Math.sign(x.z):0;x.y=.04,x.vy=-1,x.vx=L*1.4,x.vz=H*1.4}else x.y=0,x.vy=0,x.vx=0,x.vz=0;x.wins++,this.roundWinnerSlot=x.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ringout",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.bannerTitle="RING OUT",this.bannerSub="",this.cameraShake=0,this.sfxQueue.push({kind:"ringOut"});return}if(e.state=t.atkEndsGrounded?"getup":"idle",e.stateFrame=0,i.hp<=0){i.state="ko",i.stateFrame=0,i.postThrowDown=!0,this.triggerKo(e,i,!0);return}i.state="knockdown",i.stateFrame=0,i.postThrowDown=!0,i.downHitTaken=!1}dropHeadgearOnKnockdown(t,e,i,n){if(t.hatKnockedOff)return;t.hatKnockedOff=!0;const a=Math.random()>.5?1:-1;t.hatKnockImpulse=[e+a*(.9+Math.random()*.7),i+Math.random()*1.1,n-a*(.8+Math.random()*.7)]}triggerKo(t,e,i=!1){if(this.phase!=="fighting")return;t.wins++,this.roundWinnerSlot=t.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.hitstopFrames=0,this.cameraShake=i?.04:.12;const n=t.hp===t.maxHp;this.bannerTitle=n?"EXCELLENT":"K.O.",this.bannerSub="",this.sfxQueue.push({kind:"ko",isExcellent:n,fromThrow:i})}resolveTimeOver(){this.phase="round_end",this.phaseFrame=0,this.roundVictoryTriggered=!1,this.roundEndCause="timeover",this.replayDone=!0;const t=this.p1.hp>=this.p2.hp?this.p1:this.p2;t.wins++,this.roundWinnerSlot=t.slot,t.state="victory",t.stateFrame=0,this.roundVictoryTriggered=!0,this.bannerTitle="TIME OVER",this.bannerSub="",this.sfxQueue.push({kind:"timeOver"}),this.sfxQueue.push({kind:"victory",fighterId:t.fighterId,victoryVariant:t.victoryVariant})}computeAttractP1Input(){return{...this.computeCpuInput(this.p1,this.p2)}}computeCpuInput(t,e){const i=this.aiInput;i.forward=!1,i.back=!1,i.up=!1,i.down=!1,i.p=!1,i.k=!1,i.g=!1,i.pPressed=!1,i.kPressed=!1,i.gPressed=!1,i.throwPressed=!1,i.pkPressed=!1,i.kgPressed=!1,i.dashFwdPressed=!1,i.backstepPressed=!1;const n=e.x-t.x,a=e.z-t.z,r=Math.hypot(n,a),o=S1(t.fighterId),l=this.difficulty==="easy"?.2:this.difficulty==="normal"?.52:.78,c=this.difficulty==="easy"?.04:this.difficulty==="normal"?.09:.14,u=this.difficulty==="easy"?.4:this.difficulty==="normal"?.78:.94,h=Math.min(.95,l*o.guardMult),d=Math.min(.32,c*o.aggroMult),m=Math.min(.98,u*o.comboMult);if(t.state==="attack"&&t.moveId&&(t.moveId==="p1"||t.moveId==="p2"||t.moveId==="p3"||t.moveId==="k"||t.moveId==="ppbp")){const p=Dn(t.fighterId,t.moveId);if(t.moveFrame>=p.chain60-4&&t.moveFrame<=p.chain60+2&&r<2.1&&Math.random()<m){const g=hs(t.fighterId,t.moveId,"p",{down:!1,back:!1}),f=hs(t.fighterId,t.moveId,"k",{down:!1,back:!1});if(g&&f)return Math.random()<.56?i.pPressed=!0:i.kPressed=!0,i;if(g)return i.pPressed=!0,i;if(f)return i.kPressed=!0,t.moveId==="p3"&&Math.random()<.45&&(i.down=!0),i}}if(t.state!=="jump"&&e.state==="juggle"&&r<2&&e.y>.2&&e.y<1.75&&Math.random()<m*.28)return i.pPressed=!0,i;if(this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken&&t.state!=="attack"&&t.state!=="knockdown"&&t.state!=="getup"&&r<4.6){if(t.state==="jump"&&t.stateFrame>=6&&t.stateFrame<=18)return i.up=!0,i.p=!0,i.pPressed=!0,i;const p=Math.min(.92,(this.difficulty==="easy"?.16:this.difficulty==="normal"?.36:.58)*o.pounceMult);if(t.state!=="jump"&&Math.random()<p)return Math.random()<.85?i.up=!0:(i.up=!0,i.p=!0,i.pPressed=!0),i}if(e.state==="attack"&&e.moveId&&r<2.15){const p=je[e.moveId];this.aiActionTimer<=0&&Math.random()<h&&(this.aiAction=p.hitLevel==="low"?"crouch_guard":"guard",this.aiActionTimer=14+Math.floor(Math.random()*10))}if(this.aiActionTimer>0){if(this.aiActionTimer--,this.aiAction==="guard")return i.g=!0,i;if(this.aiAction==="crouch_guard")return i.g=!0,i.down=!0,i}const v=Math.abs(t.x)>this.ringHalfExtent-.85||Math.abs(t.z)>this.ringHalfExtent-.85;if(this.aiDecisionCooldown>0&&this.aiDecisionCooldown--,this.aiDecisionCooldown===0&&r<2.25&&Math.random()<d){const p=Math.random(),g=e.state==="idle"||e.state==="walk_fwd"||e.state==="walk_back"||e.state==="guard_high"||e.state==="guard_low",f=e.state==="guard_high"||e.state==="guard_low"?o.guardBreakThrowWeight:o.throwWeight;if(r<1.18&&g&&p<f){const y=Math.random();o.commandThrowOnly?y<.5?i.forward=!0:i.back=!0:y<.4?i.forward=!0:y<.72&&(i.back=!0),i.throwPressed=!0}else{const y=Math.random(),_=o.jabWeight,P=_+o.sigStrikeWeight,A=P+o.specialWeight,S=A+o.lowWeight;if(y<_)i.pPressed=!0;else if(y<P){const T=Math.random();T<.34?(i.back=!0,i.pPressed=!0):T<.67?(i.forward=!0,i.pPressed=!0):(i.forward=!0,i.kPressed=!0)}else y<A?Math.random()<.55?i.pkPressed=!0:i.kgPressed=!0:y<S?(i.down=!0,i.kPressed=!0):(i.back=!0,i.kPressed=!0)}const M=this.difficulty==="easy"?22:this.difficulty==="normal"?12:7;return this.aiDecisionCooldown=Math.max(4,Math.round(M*o.idleTimeoutScale)),i}return this.aiActionTimer<=0&&(r>o.preferRange+.25?(this.aiAction="approach",this.aiActionTimer=18+Math.floor(Math.random()*16)):r<o.preferRange-.5&&!v&&Math.random()<.35?(this.aiAction="retreat",this.aiActionTimer=12+Math.floor(Math.random()*10)):(this.aiAction=Math.random()<.5?"approach":"idle",this.aiActionTimer=10+Math.floor(Math.random()*14))),this.aiAction==="approach"?(i.forward=!0,r>2.8&&Math.random()<.04&&(i.dashFwdPressed=!0)):this.aiAction==="retreat"&&!v&&(i.back=!0),i}snapFighterForReplay(t){return{x:t.x,y:t.y,z:t.z,facingYaw:t.facingYaw,state:t.state,stateFrame:t.stateFrame,moveId:t.moveId,moveFrame:t.moveFrame,hitstunLow:t.hitstunLow,postThrowDown:t.postThrowDown,airLandBounce:t.airLandBounce,getupKind:t.getupKind,ringoutKind:t.ringoutKind,jumpAttackKind:t.jumpAttackKind,p1IsFar:t.p1IsFar,guardBlockClipId:t.guardBlockClipId,guardBlockFrames:t.guardBlockFrames,guardBlockTotal:t.guardBlockTotal,throwAttackerId:t.throwAttackerId,activeThrowSlot:t.activeThrowSlot,victoryVariant:t.victoryVariant,hatKnockedOff:t.hatKnockedOff}}recordReplayFrame(){if(!this.replayEnabled||this.autoTestLongDown)return;const t=[];for(let e=this.frameSfxStartIdx;e<this.sfxQueue.length;e++){const i=this.sfxQueue[e];i.kind!=="roundStart"&&i.kind!=="roundGo"&&i.kind!=="victory"&&t.push({...i})}this.replayRing.push({p1:this.snapFighterForReplay(this.p1),p2:this.snapFighterForReplay(this.p2),cameraShake:this.cameraShake,sfx:t}),this.replayRing.length>180&&this.replayRing.shift()}applyReplaySnap(t,e,i,n,a){t.fighterId=e.fighterId,t.name=e.name,t.x=i.x+(n.x-i.x)*a,t.y=i.y+(n.y-i.y)*a,t.z=i.z+(n.z-i.z)*a;let r=n.facingYaw-i.facingYaw;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;t.facingYaw=i.facingYaw+r*a,t.state=i.state,t.stateFrame=i.stateFrame,t.moveId=i.moveId,t.moveFrame=i.moveFrame,t.hitstunLow=i.hitstunLow,t.postThrowDown=i.postThrowDown,t.airLandBounce=i.airLandBounce,t.getupKind=i.getupKind??"normal",t.ringoutKind=i.ringoutKind,t.jumpAttackKind=i.jumpAttackKind,t.p1IsFar=i.p1IsFar,t.guardBlockClipId=i.guardBlockClipId??0,t.guardBlockFrames=i.guardBlockFrames??0,t.guardBlockTotal=i.guardBlockTotal??0,t.throwAttackerId=i.throwAttackerId,t.activeThrowSlot=i.activeThrowSlot,t.victoryVariant=i.victoryVariant;const o=t.hatKnockedOff;t.hatKnockedOff=i.hatKnockedOff,t.hatKnockImpulse=!o&&i.hatKnockedOff?[.8,2.2,.7]:null}getRenderFrame(){if(this.phase==="replay"&&this.replayClip.length>0){const t=this.replayClip.length-1,e=Math.min(t,this.replaySubTick),i=this.replayClip[e];return this.applyReplaySnap(this.replayP1,this.p1,i.p1,i.p1,0),this.applyReplaySnap(this.replayP2,this.p2,i.p2,i.p2,0),{p1:this.replayP1,p2:this.replayP2,phase:"replay",cameraShake:i.cameraShake*.5,replayProgress:t>0?Math.min(1,e/t):1,replayWinnerSlot:this.roundWinnerSlot}}return{p1:this.p1,p2:this.p2,phase:this.phase,cameraShake:this.cameraShake,replayProgress:0,replayWinnerSlot:this.roundWinnerSlot,introProgress:this.phase==="intro"?Math.min(1,this.phaseFrame/60):1}}getHudSnapshot(){const t=Math.floor(this.timerFrames/60),e=Math.floor(this.timerFrames%60/60*100);return{phase:this.phase,roundNumber:this.roundNumber,roundsToWin:qa,timerSec:t,timerCentis:e,timerUnlimited:this.roundTimeLimitFrames===0,isReplay:this.phase==="replay",bannerTitle:this.bannerTitle,bannerSub:this.bannerSub,calloutP1:this.calloutP1,calloutP2:this.calloutP2,p1:{name:this.p1.name,hp:this.p1.hp,trailHp:this.p1.trailHp,maxHp:this.p1.maxHp,wins:this.p1.wins,combo:this.p1.comboCount,state:this.p1.state,lastMove:this.p1.lastMoveLabel},p2:{name:this.p2.name,hp:this.p2.hp,trailHp:this.p2.trailHp,maxHp:this.p2.maxHp,wins:this.p2.wins,combo:this.p2.comboCount,state:this.p2.state,lastMove:this.p2.lastMoveLabel},winnerSlot:this.winnerSlot}}};E(ii,"V60_TURN_NORMAL_60HZ",1820/65536*Math.PI*2*.5),E(ii,"V60_TURN_TRACK_60HZ",364/65536*Math.PI*2*.5),E(ii,"V60_TRACK_CONE_RAD",10920/65536*Math.PI*2),E(ii,"V60_MOVE_VOICE_ROW",{akira:{bp:4,dfP:1,dashP:1,throw:0,throwB:0,throwBF:0,pounce:1},pai:{pppk:4,throw:0,throwF:0,throwB:0,throwBF:0,pounce:1},lau:{pppk:4,throw:0,throwB:0,throwBF:0,pounce:1},wolf:{bp:4,throw:2,throwF:0,throwB:2,throwBF:0,pounce:1},jeffry:{throwF:0,throwB:0,throwBF:0,pounce:4},kage:{throw:0,throwF:0,throwB:2,throwBF:0,pounce:4},sarah:{p1:1,dashP:1,throw:0,throwF:0,pounce:1},jacky:{throw:0,throwF:0,pounce:1},dural:{}}),E(ii,"V60_MOVE_HIT_SFX_IDX",{akira:{bp:2,dfP:1,dashP:3,jk:5},pai:{somersault:9,pppk:4,jk:5},lau:{pppk:4,jk:5},wolf:{jk:5},jeffry:{jk:5},kage:{jk:5},sarah:{bp:10,somersault:9,jk:5},jacky:{bp:10,somersault:9,jk:5},dural:{dfP:1,sigPK:2,somersault:9,jk:5}}),E(ii,"V60_POUNCE_208_278",{akira:{shortDmg:20,highDmg:20,shortHit30:5,highHit30:5,shortDur30:36,highDur30:36,highG669:1,high170A:20,highOffX1702:0,highOffZ1706:.6},pai:{shortDmg:30,highDmg:40,shortHit30:7,highHit30:7,shortDur30:41,highDur30:41,highG669:2,high170A:18,highOffX1702:0,highOffZ1706:.14},lau:{shortDmg:30,highDmg:25,shortHit30:11,highHit30:11,shortDur30:35,highDur30:35,highG669:1,high170A:22,highOffX1702:0,highOffZ1706:.15},wolf:{shortDmg:30,highDmg:40,shortHit30:24,highHit30:24,shortDur30:37,highDur30:37,highG669:3,high170A:20,highOffX1702:.5,highOffZ1706:.26},jeffry:{shortDmg:30,highDmg:40,shortHit30:20,highHit30:18,shortDur30:56,highDur30:50,highG669:1,high170A:25,highOffX1702:0,highOffZ1706:.32},kage:{shortDmg:40,highDmg:30,shortHit30:21,highHit30:7,shortDur30:45,highDur30:65,highG669:1,high170A:26,highOffX1702:0,highOffZ1706:0},sarah:{shortDmg:30,highDmg:40,shortHit30:28,highHit30:28,shortDur30:43,highDur30:43,highG669:2,high170A:20,highOffX1702:.26,highOffZ1706:.25},jacky:{shortDmg:30,highDmg:40,shortHit30:28,highHit30:28,shortDur30:43,highDur30:43,highG669:2,high170A:20,highOffX1702:.26,highOffZ1706:.25},dural:{shortDmg:30,highDmg:30,shortHit30:7,highHit30:7,shortDur30:65,highDur30:65,highG669:1,high170A:26,highOffX1702:0,highOffZ1706:0}});let yl=ii;const Za=350,Qa=.28,Ml=.35;function li(s,t,e=Ml){const i=s[t];return i?!!i.pressed||typeof i.value=="number"&&i.value>=e:!1}function _o(s){if(!s||!s.connected)return{left:!1,right:!1,up:!1,down:!1,p:!1,k:!1,g:!1,thr:!1,pk:!1,kg:!1,start:!1,select:!1,anyButton:!1};const t=s.buttons??[],e=s.axes??[],i=e[0]??0,n=e[1]??0;let a=i<-Qa||li(t,14,.5),r=i>Qa||li(t,15,.5),o=n<-Qa||li(t,12,.5),l=n>Qa||li(t,13,.5);if(s.mapping!=="standard"){if(e.length>=8){const x=e[6]??0,R=e[7]??0;x<-.5&&(a=!0),x>.5&&(r=!0),R<-.5&&(o=!0),R>.5&&(l=!0)}if(e.length>=10){const x=e[9];typeof x=="number"&&x>=-1.05&&x<=1.05&&((x<-.57||x>.86)&&(o=!0),x>-.86&&x<0&&(r=!0),x>-.28&&x<.57&&(l=!0),x>.28&&x<=1.05&&(a=!0))}}const c=li(t,0,.5),u=li(t,1,.5),h=li(t,2,.5),d=li(t,3,.5),m=li(t,4,.5),v=li(t,5,.5),p=li(t,6,Ml),g=li(t,7,Ml),f=li(t,8,.5),M=li(t,9,.5),y=h,_=u||d,P=c||m;return{left:a,right:r,up:o,down:l,p:y,k:_,g:P,thr:v||y&&P,pk:g||y&&_,kg:p||_&&P,start:M,select:f,anyButton:c||u||h||d||m||v||p||g||M||f}}class L1{constructor(){E(this,"keys",new Set);E(this,"stickPointerId",null);E(this,"stickDirs",{left:!1,right:!1,up:!1,down:!1});E(this,"stickBallEl",null);E(this,"stickShaftEl",null);E(this,"stickGateEl",null);E(this,"stickDirDotMap",new Map);E(this,"padRectsDirty",!0);E(this,"cachedStickRect",null);E(this,"cachedActionRects",[]);E(this,"stickVisualDirty",!1);E(this,"pendingStickActive",!1);E(this,"pendingStickDx",0);E(this,"pendingStickDy",0);E(this,"pendingStickDirTag","");E(this,"lastStickActive",!1);E(this,"lastStickDx",9999);E(this,"lastStickDy",9999);E(this,"lastStickDirTag","");E(this,"lastRenderedBtn",{p:!1,k:!1,g:!1,throw:!1});E(this,"visualRafId",0);E(this,"actionPointers",new Map);E(this,"actionButtonsEl",[]);E(this,"activeActions",{p:!1,k:!1,g:!1,throw:!1});E(this,"extBtnHold",{p:0,k:0,g:0,throw:0});E(this,"extDirHoldFrames",0);E(this,"extLastDir",{dx:0,dy:0,tag:""});E(this,"editMode",!1);E(this,"p1Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});E(this,"p2Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});E(this,"p1LastFwdTap",0);E(this,"p1LastBackTap",0);E(this,"p2LastFwdTap",0);E(this,"p2LastBackTap",0);E(this,"p1Out",sn());E(this,"p2Out",sn());E(this,"enabled",!1);E(this,"local2p",!1);E(this,"rematchCallback",null);E(this,"pauseCallback",null);E(this,"gamepadChangeCallback",null);E(this,"gamepadAnyPressCallback",null);E(this,"prevGpStart",!1);E(this,"prevGpAny",!1);E(this,"lastGpCount",-1);E(this,"lastGpLabel","");E(this,"gpIdleProbeTick",0);E(this,"onWindowLayoutChanged",()=>{this.padRectsDirty=!0});E(this,"onGamepadStatusChanged",()=>{this.refreshGamepadStatus()});E(this,"onKeyDown",t=>{if(!this.enabled||t.target instanceof HTMLInputElement||t.target instanceof HTMLSelectElement)return;const e=t.code;if((e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Space")&&t.preventDefault(),e==="Enter"&&this.rematchCallback){this.rematchCallback();return}this.keys.add(e)});E(this,"onKeyUp",t=>{this.keys.delete(t.code)});E(this,"onBlur",()=>{this.keys.clear(),this.clearTouchState()});E(this,"onGlobalPointerMove",t=>{if(this.editMode)return;if(this.stickPointerId===t.pointerId){this.updateStickFromPoint(t.clientX,t.clientY);return}const e=this.actionPointers.get(t.pointerId);e&&(e.x=t.clientX,e.y=t.clientY,this.recomputeActionButtons())});E(this,"onGlobalPointerEnd",t=>{this.stickPointerId===t.pointerId&&(this.stickPointerId=null,this.resetStickVisual()),this.actionPointers.delete(t.pointerId)&&this.recomputeActionButtons()});window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),window.addEventListener("pointermove",this.onGlobalPointerMove,{passive:!0}),window.addEventListener("pointerup",this.onGlobalPointerEnd,{passive:!0}),window.addEventListener("pointercancel",this.onGlobalPointerEnd,{passive:!0}),window.addEventListener("resize",this.onWindowLayoutChanged,{passive:!0}),window.addEventListener("gamepadconnected",this.onGamepadStatusChanged),window.addEventListener("gamepaddisconnected",this.onGamepadStatusChanged)}invalidatePadRects(){this.padRectsDirty=!0}ensurePadRects(){if(!this.padRectsDirty)return;this.padRectsDirty=!1;const t=this.stickGateEl;if(t){const e=t.getBoundingClientRect(),i=t.offsetWidth||146;e.width>4&&(this.cachedStickRect={cx:e.left+e.width*.5,cy:e.top+e.height*.5,radius:Math.max(24,e.width*.5),scaleX:Math.max(.25,e.width/Math.max(1,i)),localRadius:Math.max(24,i*.5)})}this.cachedActionRects=[];for(let e=0;e<this.actionButtonsEl.length;e++){const i=this.actionButtonsEl[e],n=i.getBoundingClientRect();if(n.width<=0||n.height<=0)continue;const a=i.classList.contains("round"),r=n.left+n.width*.5,o=n.top+n.height*.5,l=Math.max(n.width,n.height)*.5+8;this.cachedActionRects.push({el:i,name:i.dataset.vbtn,isRound:a,cx:r,cy:o,r2:l*l,left:n.left-4,right:n.right+4,top:n.top-4,bottom:n.bottom+4})}}onPauseShortcut(t){this.pauseCallback=t}onGamepadChange(t){this.gamepadChangeCallback=t,this.refreshGamepadStatus()}onGamepadAnyPress(t){this.gamepadAnyPressCallback=t}getConnectedGamepads(t=!1){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return[];if(!t&&this.lastGpCount===0&&(this.gpIdleProbeTick=(this.gpIdleProbeTick+1)%60,this.gpIdleProbeTick!==0))return[];const e=navigator.getGamepads(),i=[];if(!e)return i;for(let n=0;n<e.length;n++){const a=e[n];a&&a.connected&&i.push(a)}return i}formatGamepadLabel(t){if(!t)return"";const e=(t.id||"").toLowerCase();return e.includes("xbox")||e.includes("xinput")||e.includes("045e")?"Xbox":e.includes("dualsense")||e.includes("dualshock")||e.includes("054c")||e.includes("playstation")?"PS":e.includes("nintendo")||e.includes("pro controller")||e.includes("joy-con")||e.includes("057e")?"Switch":e.includes("8bitdo")?"8BitDo":"Gamepad"}refreshGamepadStatus(){var n;const t=this.getConnectedGamepads(!0),e=t.length,i=this.formatGamepadLabel(t[0]);(e!==this.lastGpCount||i!==this.lastGpLabel)&&(this.lastGpCount=e,this.lastGpLabel=i,(n=this.gamepadChangeCallback)==null||n.call(this,e,i))}pollGamepadSystem(){const t=this.getConnectedGamepads(),e=t.length;e!==this.lastGpCount&&this.refreshGamepadStatus();let i=!1,n=!1;for(const o of t){const l=_o(o);l.start&&(i=!0),l.anyButton&&(n=!0)}const a=i&&!this.prevGpStart,r=n&&!this.prevGpAny;return this.prevGpStart=i,this.prevGpAny=n,r&&this.gamepadAnyPressCallback&&this.gamepadAnyPressCallback(),a&&this.enabled&&(this.rematchCallback&&this.rematchCallback(),this.pauseCallback&&this.pauseCallback()),{startPressed:a,anyPressed:r,count:e}}setEnabled(t){this.enabled=t,t||(this.keys.clear(),this.clearTouchState())}setEditMode(t){this.editMode=t,t&&this.clearTouchState()}setLocal2P(t){this.local2p=t}onRematchShortcut(t){this.rematchCallback=t}bindVirtualPad(t){const e=t.querySelector("#vpad-stick-zone");this.stickGateEl=t.querySelector("#vpad-stick-gate"),this.stickBallEl=t.querySelector("#vpad-stick-ball"),this.stickShaftEl=t.querySelector("#vpad-stick-shaft"),this.stickDirDotMap.clear(),t.querySelectorAll("[data-stick-dir]").forEach(n=>{const a=n.dataset.stickDir;a&&this.stickDirDotMap.set(a,n)});const i=t.querySelectorAll("[data-vpad-btn-zone]");this.actionButtonsEl=Array.from(t.querySelectorAll("[data-vbtn]")),this.padRectsDirty=!0,e&&e.addEventListener("pointerdown",n=>{var a;this.editMode||(a=n.target)!=null&&a.closest(".vpad-resize-handle")||this.stickPointerId===null&&(this.ensurePadRects(),this.stickPointerId=n.pointerId,this.updateStickFromPoint(n.clientX,n.clientY))},{passive:!0}),i.forEach(n=>{n.addEventListener("pointerdown",a=>{var r;this.editMode||(r=a.target)!=null&&r.closest(".vpad-resize-handle")||(this.ensurePadRects(),this.actionPointers.set(a.pointerId,{x:a.clientX,y:a.clientY}),this.recomputeActionButtons())},{passive:!0})})}scheduleStickVisualFlush(){this.visualRafId===0&&(this.visualRafId=window.requestAnimationFrame(()=>{this.visualRafId=0,this.flushStickVisual()}))}flushStickVisual(){var a,r;if(!this.stickVisualDirty)return;this.stickVisualDirty=!1;const t=this.pendingStickActive,e=Math.round(this.pendingStickDx*2)*.5,i=Math.round(this.pendingStickDy*2)*.5,n=this.pendingStickDirTag;if(this.stickBallEl&&(t!==this.lastStickActive&&(this.stickBallEl.classList.toggle("active",t),this.lastStickActive=t),(e!==this.lastStickDx||i!==this.lastStickDy)&&(this.stickBallEl.style.transform=e===0&&i===0?"translate3d(-50%, -50%, 0)":`translate3d(calc(-50% + ${e}px), calc(-50% + ${i}px), 0)`)),this.stickShaftEl&&(e!==this.lastStickDx||i!==this.lastStickDy)){const o=Math.hypot(e,i);if(o>2){const l=Math.atan2(i,e)*180/Math.PI;this.stickShaftEl.style.transform=`translate3d(0, -50%, 0) rotate(${l.toFixed(1)}deg) scaleX(${o.toFixed(1)})`,this.stickShaftEl.style.opacity="1"}else this.stickShaftEl.style.opacity="0"}this.lastStickDx=e,this.lastStickDy=i,n!==this.lastStickDirTag&&(this.lastStickDirTag&&((a=this.stickDirDotMap.get(this.lastStickDirTag))==null||a.classList.remove("lit")),n&&((r=this.stickDirDotMap.get(n))==null||r.classList.add("lit")),this.lastStickDirTag=n)}setButtonVisuals(t,e,i,n){const a=this.lastRenderedBtn;if(!(a.p===t&&a.k===e&&a.g===i&&a.throw===n)){a.p=t,a.k=e,a.g=i,a.throw=n;for(let r=0;r<this.actionButtonsEl.length;r++){const o=this.actionButtonsEl[r],l=o.dataset.vbtn,c=l==="p"?t:l==="k"?e:l==="g"?i:n;o.classList.toggle("pressed",c)}}}updateStickFromPoint(t,e){this.ensurePadRects();const i=this.cachedStickRect;if(!i)return;const n=i.radius*.72,a=t-i.cx,r=e-i.cy,o=Math.hypot(a,r),l=Math.min(o,n),c=o>.001?a/o:0,u=o>.001?r/o:0,h=n*.19;let d=!1,m=!1,v=!1,p=!1,g="";if(o>=h){const f=Math.atan2(r,a)*180/Math.PI;f>=-22.5&&f<22.5?(m=!0,g="e"):f>=22.5&&f<67.5?(m=!0,p=!0,g="se"):f>=67.5&&f<112.5?(p=!0,g="s"):f>=112.5&&f<157.5?(d=!0,p=!0,g="sw"):f>=157.5||f<-157.5?(d=!0,g="w"):f>=-157.5&&f<-112.5?(d=!0,v=!0,g="nw"):f>=-112.5&&f<-67.5?(v=!0,g="n"):(m=!0,v=!0,g="ne")}this.stickDirs.left=d,this.stickDirs.right=m,this.stickDirs.up=v,this.stickDirs.down=p,this.pendingStickActive=!0,this.pendingStickDx=c*l/i.scaleX,this.pendingStickDy=u*l/i.scaleX,this.pendingStickDirTag=g,this.stickVisualDirty=!0,this.scheduleStickVisualFlush()}resetStickVisual(){this.stickDirs.left=!1,this.stickDirs.right=!1,this.stickDirs.up=!1,this.stickDirs.down=!1,this.pendingStickActive=!1,this.pendingStickDx=0,this.pendingStickDy=0,this.pendingStickDirTag="",this.stickVisualDirty=!0,this.scheduleStickVisualFlush()}recomputeActionButtons(){let t=!1,e=!1,i=!1,n=!1;if(this.actionPointers.size>0){this.ensurePadRects();const a=this.cachedActionRects;for(const r of this.actionPointers.values())for(let o=0;o<a.length;o++){const l=a[o];let c=!1;if(l.isRound){const u=r.x-l.cx,h=r.y-l.cy;c=u*u+h*h<=l.r2}else c=r.x>=l.left&&r.x<=l.right&&r.y>=l.top&&r.y<=l.bottom;c&&(l.name==="p"?t=!0:l.name==="k"?e=!0:l.name==="g"?i=!0:l.name==="throw"&&(n=!0))}}this.activeActions.p=t,this.activeActions.k=e,this.activeActions.g=i,this.activeActions.throw=n,this.setButtonVisuals(t,e,i,n)}clearTouchState(){this.stickPointerId=null,this.resetStickVisual(),this.actionPointers.clear(),this.recomputeActionButtons()}renderExternalPadState(t,e){var M;const i=e?t.back:t.forward,n=e?t.forward:t.back,a=t.up,r=t.down;let o=(n?1:0)-(i?1:0),l=(r?1:0)-(a?1:0),c="";a&&i?c="nw":a&&n?c="ne":r&&i?c="sw":r&&n?c="se":a?c="n":r?c="s":i?c="w":n&&(c="e"),c?(this.extLastDir={dx:o,dy:l,tag:c},this.extDirHoldFrames=6):this.extDirHoldFrames>0&&(this.extDirHoldFrames--,o=this.extLastDir.dx,l=this.extLastDir.dy,c=this.extLastDir.tag);const h=(((M=this.cachedStickRect)==null?void 0:M.localRadius)??73)*.68,d=Math.hypot(o,l);this.pendingStickActive=d>0,this.pendingStickDx=d>0?o/d*h:0,this.pendingStickDy=d>0?l/d*h:0,this.pendingStickDirTag=c,this.stickVisualDirty=!0,this.flushStickVisual();const m=t.p||t.pPressed,v=t.k||t.kPressed,p=t.g||t.gPressed,g=t.throwPressed||m&&p,f=6;this.extBtnHold.p=m?f:Math.max(0,this.extBtnHold.p-1),this.extBtnHold.k=v?f:Math.max(0,this.extBtnHold.k-1),this.extBtnHold.g=p?f:Math.max(0,this.extBtnHold.g-1),this.extBtnHold.throw=g?f:Math.max(0,this.extBtnHold.throw-1),this.setButtonVisuals(this.extBtnHold.p>0,this.extBtnHold.k>0,this.extBtnHold.g>0,this.extBtnHold.throw>0)}resetExternalPadState(){this.extBtnHold={p:0,k:0,g:0,throw:0},this.extDirHoldFrames=0,this.resetStickVisual(),this.setButtonVisuals(this.activeActions.p,this.activeActions.k,this.activeActions.g,this.activeActions.throw)}sampleP1(t){const e=this.keys,i=this.stickDirs,n=this.activeActions,a=!this.local2p,r=this.getConnectedGamepads(),o=_o(r[0]),l=e.has("KeyA")||a&&e.has("ArrowLeft")||i.left||o.left,c=e.has("KeyD")||a&&e.has("ArrowRight")||i.right||o.right,u=e.has("KeyW")||a&&e.has("ArrowUp")||i.up||o.up,h=e.has("KeyS")||a&&e.has("ArrowDown")||i.down||o.down,d=e.has("KeyJ")||e.has("KeyX")||n.p||o.p,m=e.has("KeyK")||e.has("KeyC")||n.k||o.k,v=e.has("KeyL")||e.has("KeyZ")||n.g||o.g,p=e.has("KeyU")||e.has("Space")||n.throw||o.thr||d&&v,g=e.has("KeyI")||o.pk||d&&m,f=e.has("KeyO")||o.kg||m&&v,M=t?c:l,y=t?l:c,_=performance.now(),P=M&&!this.p1Prev.fwd,A=y&&!this.p1Prev.back;let S=!1;P&&(_-this.p1LastFwdTap<Za&&(S=!0),this.p1LastFwdTap=_);let T=!1;A&&(_-this.p1LastBackTap<Za&&(T=!0),this.p1LastBackTap=_);const b=this.p1Out;return b.forward=M,b.back=y,b.up=u,b.down=h,b.p=d,b.k=m,b.g=v,b.pPressed=d&&!this.p1Prev.p,b.kPressed=m&&!this.p1Prev.k,b.gPressed=v&&!this.p1Prev.g,b.throwPressed=p&&!this.p1Prev.throw,b.pkPressed=g&&!this.p1Prev.pk,b.kgPressed=f&&!this.p1Prev.kg,b.dashFwdPressed=S,b.backstepPressed=T,this.p1Prev.p=d,this.p1Prev.k=m,this.p1Prev.g=v,this.p1Prev.throw=p,this.p1Prev.pk=g,this.p1Prev.kg=f,this.p1Prev.fwd=M,this.p1Prev.back=y,this.stickPointerId===null&&this.actionPointers.size===0&&!this.editMode&&this.renderKeyboardPadState(l,c,u,h,d,m,v,p),b}renderKeyboardPadState(t,e,i,n,a,r,o,l){var M;const c=(e?1:0)-(t?1:0),u=(n?1:0)-(i?1:0);let h="";i&&t?h="nw":i&&e?h="ne":n&&t?h="sw":n&&e?h="se":i?h="n":n?h="s":t?h="w":e&&(h="e");const m=(((M=this.cachedStickRect)==null?void 0:M.localRadius)??73)*.68,v=Math.hypot(c,u),p=v>0?c/v*m:0,g=v>0?u/v*m:0,f=v>0;(f!==this.lastStickActive||Math.round(p*2)*.5!==this.lastStickDx||Math.round(g*2)*.5!==this.lastStickDy||h!==this.lastStickDirTag)&&(this.pendingStickActive=f,this.pendingStickDx=p,this.pendingStickDy=g,this.pendingStickDirTag=h,this.stickVisualDirty=!0,this.flushStickVisual()),this.setButtonVisuals(a,r,o,l)}sampleP2(t){const e=this.keys,i=this.getConnectedGamepads(),n=_o(i[1]),a=e.has("ArrowLeft")||n.left,r=e.has("ArrowRight")||n.right,o=e.has("ArrowUp")||n.up,l=e.has("ArrowDown")||n.down,c=e.has("Numpad1")||e.has("KeyN")||n.p,u=e.has("Numpad2")||e.has("KeyM")||n.k,h=e.has("Numpad3")||e.has("Comma")||n.g,d=e.has("Numpad0")||e.has("Period")||n.thr||c&&h,m=e.has("Numpad4")||n.pk||c&&u,v=e.has("Numpad5")||n.kg||u&&h,p=t?r:a,g=t?a:r,f=performance.now();let M=!1;p&&!this.p2Prev.fwd&&(f-this.p2LastFwdTap<Za&&(M=!0),this.p2LastFwdTap=f);let y=!1;g&&!this.p2Prev.back&&(f-this.p2LastBackTap<Za&&(y=!0),this.p2LastBackTap=f);const _=this.p2Out;return _.forward=p,_.back=g,_.up=o,_.down=l,_.p=c,_.k=u,_.g=h,_.pPressed=c&&!this.p2Prev.p,_.kPressed=u&&!this.p2Prev.k,_.gPressed=h&&!this.p2Prev.g,_.throwPressed=d&&!this.p2Prev.throw,_.pkPressed=m&&!this.p2Prev.pk,_.kgPressed=v&&!this.p2Prev.kg,_.dashFwdPressed=M,_.backstepPressed=y,this.p2Prev.p=c,this.p2Prev.k=u,this.p2Prev.g=h,this.p2Prev.throw=d,this.p2Prev.pk=m,this.p2Prev.kg=v,this.p2Prev.fwd=p,this.p2Prev.back=g,_}dispose(){this.visualRafId!==0&&(window.cancelAnimationFrame(this.visualRafId),this.visualRafId=0),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),window.removeEventListener("pointermove",this.onGlobalPointerMove),window.removeEventListener("pointerup",this.onGlobalPointerEnd),window.removeEventListener("pointercancel",this.onGlobalPointerEnd),window.removeEventListener("resize",this.onWindowLayoutChanged),window.removeEventListener("gamepadconnected",this.onGamepadStatusChanged),window.removeEventListener("gamepaddisconnected",this.onGamepadStatusChanged)}}function D1(s,t){const e=t?s.back:s.forward,i=t?s.forward:s.back;let n="●";s.up&&e?n="↖":s.up&&i?n="↗":s.down&&e?n="↙":s.down&&i?n="↘":s.up?n="↑":s.down?n="↓":e?n="←":i&&(n="→");const a=[];return(s.p||s.pPressed)&&a.push("P"),(s.k||s.kPressed)&&a.push("K"),(s.g||s.gPressed)&&a.push("G"),s.throwPressed&&!(s.p&&s.g)&&a.push("P+G"),{arrow:n,buttons:a}}function F1(s,t){s.forward=t==="F"||t==="UF"||t==="DF",s.back=t==="B"||t==="UB"||t==="DB",s.up=t==="U"||t==="UF"||t==="UB",s.down=t==="D"||t==="DF"||t==="DB"}function B1(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t,i=o=>Dn(e,o).chain60,n=o=>Fd(e,o),a=[];a.push({id:"pp",name:"2連パンチ (P-P)",command:"P → P",expectedSeq:["p1","p2"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:26,dir:"N"}]}),a.push({id:"pk",name:"ワンツーキック (P-K)",command:"P → K",expectedSeq:["p1","pk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&a.push({id:"ppp",name:"3連パンチ (P-P-P)",command:"P → P → P",expectedSeq:["p1","p2","p3"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&e!=="wolf"&&e!=="jeffry"&&a.push({id:"ppk",name:"3連コンビネーション (P-P-K)",command:"P → P → K",expectedSeq:["p1","p2","ppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:38,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="kage"||e==="dural")&&a.push({id:"pppk",name:"4連コンボ (P-P-P-K)",command:"P → P → P → K",expectedSeq:["p1","p2","p3","pppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:48,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="dural")&&a.push({id:"pppkLow",name:"4連下段派生 (P-P-P-↓+K)",command:"P → P → P → ↓+K",expectedSeq:["p1","p2","p3","pppkLow"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"D"},{frames:1,dir:"D",k:!0,kTap:!0},{frames:45,dir:"N"}]}),e==="jacky"&&a.push({id:"ppbpK",name:"ビート&スピン (P-P-←+P-K)",command:"P → P → ←+P → K",expectedSeq:["p1","p2","ppbp","ppbpK"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"B"},{frames:1,dir:"B",p:!0,pTap:!0},{frames:Math.max(4,i("ppbp")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:42,dir:"N"}]}),e==="jacky"&&a.push({id:"kk",name:"2連キック (K-K)",command:"K → K",expectedSeq:["k","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",k:!0,kTap:!0},{frames:Math.max(5,i("k")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:36,dir:"N"}]}),e==="sarah"&&a.push({id:"combo-somersault",name:"コンボサマーソルト (P-P-P-←+K)",command:"P → P → P → ←+K",expectedSeq:["p1","p2","p3","somersault"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"B"},{frames:1,dir:"B",k:!0,kTap:!0},{frames:48,dir:"N"}]},{id:"kp",name:"ハイキックストレート (K-P)",command:"K → P",expectedSeq:["k","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",k:!0,kTap:!0},{frames:Math.max(5,i("k")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:34,dir:"N"}]},{id:"fp-k",name:"ダブルジョイントバット (→+P-K)",command:"→+P → K",expectedSeq:["fp","pk"],setup:"close",buildSteps:()=>[{frames:1,dir:"F",p:!0,pTap:!0},{frames:Math.max(5,i("fp")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:38,dir:"N"}]}),bl(e)&&a.push({id:"lowKG",name:n("lowKG"),command:"↓ + K+G",expectedSeq:["lowKG"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,g:!0,kTap:!0,gTap:!0},{frames:48,dir:"N"}]}),Sr(e)&&a.push({id:"somersault",name:"サマーソルトキック (↖+K)",command:"↖(後上) + K",expectedSeq:["somersault"],setup:"mid",buildSteps:()=>[{frames:2,dir:"UB",k:!0,kTap:!0},{frames:48,dir:"N"}]}),a.push({id:"fp",name:n("fp"),command:"→ + P",expectedSeq:["fp"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,pTap:!0},{frames:32,dir:"N"}]},{id:"fk",name:n("fk"),command:"→ + K",expectedSeq:["fk"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"cp",name:n("cp"),command:"↓ + P",expectedSeq:["cp"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:28,dir:"N"}]},{id:"ck",name:n("ck"),command:"↓ + K",expectedSeq:["ck"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"dfP",name:n("dfP"),command:e==="akira"?"↘ + P (or ↓→+P)":"↘ + P",expectedSeq:["dfP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",p:!0,pTap:!0},{frames:34,dir:"N"}]},{id:"dfK",name:n("dfK"),command:"↘ + K",expectedSeq:["dfK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",k:!0,kTap:!0},{frames:42,dir:"N"}]},{id:"bp",name:n("bp"),command:e==="akira"?"← + P (or ←→+P+K)":"← + P",expectedSeq:["bp"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",p:!0,pTap:!0},{frames:36,dir:"N"}]},{id:"bk",name:n("bk"),command:"← + K",expectedSeq:["bk"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",k:!0,kTap:!0},{frames:38,dir:"N"}]},{id:"dashP",name:n("dashP"),command:"→→ + P",expectedSeq:["dashP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",p:!0,pTap:!0},{frames:42,dir:"N"}]},{id:"dashK",name:n("dashK"),command:"→→ + K",expectedSeq:["dashK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",k:!0,kTap:!0},{frames:48,dir:"N"}]},{id:"sigPK",name:n("sigPK"),command:"P + K",expectedSeq:["sigPK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",p:!0,k:!0,pTap:!0,kTap:!0},{frames:40,dir:"N"}]},{id:"sigKG",name:n("sigKG"),command:"K + G",expectedSeq:["sigKG"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",k:!0,g:!0,kTap:!0,gTap:!0},{frames:40,dir:"N"}]}),e==="akira"?a.push({id:"akira-no-pg",name:"P+G単体投げなし確認 (原作仕様)",command:"N + P+G (投げ不発)",expectedSeq:[],expectNoThrow:!0,setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]},{id:"akira-cmd-throw",name:"倒身捜腿 Toushin Soutai (→+P+G)",command:"→ + P+G",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}):a.push({id:"throw",name:"通常投げ (P+G)",command:"P + G",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]});const r=Cr[e];if(r&&(r.throwF&&a.push({id:"cmd-throw-f",name:r.throwF.label,command:r.throwF.cmd,expectedSeq:["throwF"],expectThrowExec:!0,expectThrowSlot:"throwF",setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwB&&a.push({id:"cmd-throw-b",name:r.throwB.label,command:r.throwB.cmd,expectedSeq:["throwB"],expectThrowExec:!0,expectThrowSlot:"throwB",setup:"close",buildSteps:()=>[{frames:2,dir:"B",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwBF)){const o=e==="wolf";a.push({id:"cmd-throw-bf",name:r.throwBF.label,command:r.throwBF.cmd,expectedSeq:["throwBF"],expectThrowExec:!0,expectThrowSlot:"throwBF",setup:"close",buildSteps:()=>o?[{frames:3,dir:"B"},{frames:3,dir:"DB"},{frames:3,dir:"D"},{frames:3,dir:"DF"},{frames:2,dir:"F",p:!0,pTap:!0},{frames:20,dir:"N"}]:[{frames:4,dir:"B"},{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]})}return zl(e)&&a.push({id:"lowDown",name:e==="akira"?"2連ダウン攻撃 (↓+P)":"ダウン攻撃 (↓+P)",command:"↓ + P (相手ダウン中)",expectedSeq:["lowDown"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:62,dir:"N"}]}),a.push({id:"pounce",name:e==="akira"?"2連飛び込みダウン (↑+P)":"飛び込みダウン (↑+P)",command:"↑ + P (相手ダウン中)",expectedSeq:["pounce"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:"U",p:!0,pTap:!0},{frames:84,dir:"N"}]}),a}class O1{constructor(){E(this,"fighterId","akira");E(this,"cases",[]);E(this,"results",new Map);E(this,"queue",[]);E(this,"activeCase",null);E(this,"steps",[]);E(this,"stepIdx",0);E(this,"stepFrame",0);E(this,"activeEngine",null);E(this,"observedSeq",[]);E(this,"observedThrowExec",!1);E(this,"observedThrowSlot",null);E(this,"observedDownHit",!1);E(this,"lastTrackedMove",null);E(this,"lastTrackedState","");E(this,"settleFrames",0);E(this,"waitFinishFrames",0);E(this,"postMovePauseFrames",0);E(this,"manualSeq",[]);E(this,"manualLastMove",null);E(this,"manualLastState","");E(this,"manualIdleFrames",0);E(this,"lastFrameInput",sn());E(this,"isAutoRunning",!1);E(this,"loopAll",!1);E(this,"loopCount",0);E(this,"activeAutoLabel","");E(this,"onStatusChange",null)}setFighter(t){var e;this.stopAuto(),this.fighterId=t,this.cases=B1(t),this.results.clear();for(const i of this.cases)this.results.set(i.id,{auto:"idle",manual:!1,detail:""});this.manualSeq=[],this.manualLastMove=null,(e=this.onStatusChange)==null||e.call(this)}stopAuto(){var t;this.activeEngine&&(this.activeEngine.autoTestLongDown=!1,this.activeEngine=null),this.queue=[],this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.loopCount=0,this.activeAutoLabel="",this.lastFrameInput=sn(),(t=this.onStatusChange)==null||t.call(this)}runSingle(t,e){const i=this.cases.find(n=>n.id===t);i&&(this.stopAuto(),this.activeEngine=e,e.autoTestLongDown=!0,this.loopAll=!1,this.queue=[i],this.startNextCase(e))}runAll(t){this.stopAuto();for(const e of this.cases){const i=this.results.get(e.id);i&&(i.auto="idle",i.detail="")}this.activeEngine=t,t.autoTestLongDown=!0,this.loopAll=!0,this.loopCount=1,this.queue=[...this.cases],this.startNextCase(t)}startNextCase(t){var o,l;let e=this.queue.shift()??null;if(!e&&this.loopAll&&this.cases.length>0&&(this.loopCount++,this.queue=[...this.cases],e=this.queue.shift()??null),!e){t.autoTestLongDown=!1,this.activeEngine=null,this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.activeAutoLabel="",this.lastFrameInput=sn(),(o=this.onStatusChange)==null||o.call(this);return}this.activeCase=e,this.isAutoRunning=!0,t.autoTestLongDown=!0,this.activeAutoLabel=this.loopAll?`[∞ #${this.loopCount}] ${e.name} [${e.command}]`:`${e.name} [${e.command}]`,this.steps=e.buildSteps(this.fighterId),this.stepIdx=0,this.stepFrame=0,this.observedSeq=[],this.observedThrowExec=!1,this.observedThrowSlot=null,this.observedDownHit=!1,this.lastTrackedMove=null,this.lastTrackedState="",this.settleFrames=14,this.waitFinishFrames=0,this.postMovePauseFrames=0;const i=this.results.get(e.id);i&&(i.auto="running",i.detail="実行中..."),t.abortActiveThrow(),t.phase="fighting",t.phaseFrame=60,t.timerFrames=1800,t.hitstopFrames=0,t.bannerTitle="",t.bannerSub="";const n=t.p1,a=t.p2;n.hp=n.maxHp,n.trailHp=n.maxHp,a.hp=a.maxHp,a.trailHp=a.maxHp,n.state="idle",n.stateFrame=0,n.moveId=null,n.moveFrame=0,n.bufferedChain=null,n.y=0,n.vx=0,n.vy=0,n.vz=0,n.comboCount=0,a.y=0,a.vx=0,a.vy=0,a.vz=0,a.invulnFrames=0,a.downHitTaken=!1,a.moveId=null,a.moveFrame=0,a.bufferedChain=null;const r=e.setup==="close"?.43:e.setup==="downed"?.5:.54;n.x=-r,n.z=0,n.facingYaw=Math.PI*.5,a.x=r,a.z=0,a.facingYaw=-Math.PI*.5,e.setup==="downed"?(a.state="knockdown",a.stateFrame=2,a.postThrowDown=!1):(a.state="idle",a.stateFrame=0),(l=this.onStatusChange)==null||l.call(this)}produceAutoInput(t){if(!this.activeCase)return null;const e=sn();if(this.settleFrames>0)return this.settleFrames--,this.lastFrameInput=e,e;if(t.timerFrames=1800,t.p1.hp<50&&(t.p1.hp=t.p1.maxHp,t.p1.trailHp=t.p1.maxHp),t.p2.hp<50&&(t.p2.hp=t.p2.maxHp,t.p2.trailHp=t.p2.maxHp),this.stepIdx<this.steps.length){const n=this.steps[this.stepIdx];return F1(e,n.dir),e.p=!!n.p,e.k=!!n.k,e.g=!!n.g,this.stepFrame===0&&(e.pPressed=!!n.pTap,e.kPressed=!!n.kTap,e.gPressed=!!n.gTap,e.dashFwdPressed=!!n.dashFwd,e.throwPressed=!!(e.p&&e.g&&(e.pPressed||e.gPressed)),e.pkPressed=!!(e.p&&e.k&&(e.pPressed||e.kPressed)),e.kgPressed=!!(e.k&&e.g&&(e.kPressed||e.gPressed))),this.stepFrame++,this.stepFrame>=n.frames&&(this.stepIdx++,this.stepFrame=0),this.lastFrameInput=e,e}return(t.p1.state==="attack"||t.p1.state==="throw_exec"||t.p1.state==="jump"||t.p1.state==="getup"||t.p1.y>.02)&&this.waitFinishFrames<360?(this.waitFinishFrames++,this.lastFrameInput=e,e):this.postMovePauseFrames<42?(this.postMovePauseFrames++,this.lastFrameInput=e,e):(this.finishActiveCase(t),this.lastFrameInput=e,e)}observeAfterStep(t,e,i){if(this.activeCase){if(t.state==="attack"&&t.moveId&&(t.moveId!==this.lastTrackedMove||t.moveFrame<=1&&this.lastTrackedState!=="attack")&&this.observedSeq[this.observedSeq.length-1]!==t.moveId&&this.observedSeq.push(t.moveId),t.state==="throw_exec"){const n=t.activeThrowSlot??"throw";this.observedThrowExec=!0,this.observedThrowSlot=n,this.observedSeq[this.observedSeq.length-1]!==n&&this.observedSeq.push(n)}(i!=null&&i.downHitTaken||this.activeCase.expectDownHit&&t.moveHitCount>0)&&(this.observedDownHit=!0),this.lastTrackedMove=t.moveId,this.lastTrackedState=t.state;return}e&&(this.lastFrameInput=e),t.state==="attack"&&t.moveId?(this.manualIdleFrames=0,(t.moveId!==this.manualLastMove||t.moveFrame<=1&&this.manualLastState!=="attack")&&(this.manualSeq.push(t.moveId),this.manualSeq.length>8&&this.manualSeq.shift(),this.checkManualMatches(!1,null))):t.state==="throw_exec"&&this.manualLastState!=="throw_exec"?(this.manualIdleFrames=0,this.checkManualMatches(!0,t.activeThrowSlot??"throw")):(t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch")&&(this.manualIdleFrames++,this.manualIdleFrames===24&&(this.manualSeq=[])),this.manualLastMove=t.moveId,this.manualLastState=t.state}checkManualMatches(t,e){var n;let i=!1;for(const a of this.cases){const r=this.results.get(a.id);if(!(!r||r.manual||a.expectNoThrow)){if(a.expectThrowExec){t&&(!a.expectThrowSlot||a.expectThrowSlot===e)&&(r.manual=!0,i=!0);continue}a.expectedSeq.length>0&&this.seqContainsSubsequence(this.manualSeq,a.expectedSeq)&&(r.manual=!0,i=!0)}}i&&((n=this.onStatusChange)==null||n.call(this))}seqContainsSubsequence(t,e){if(e.length===0||t.length<e.length)return!1;for(let i=0;i<=t.length-e.length;i++){let n=!0;for(let a=0;a<e.length;a++)if(t[i+a]!==e[a]){n=!1;break}if(n)return!0}return!1}finishActiveCase(t){const e=this.activeCase;if(!e)return;const i=this.results.get(e.id);if(i){let n=!1;e.expectNoThrow?(n=!this.observedThrowExec&&!this.observedSeq.includes("throw"),i.detail=n?"不発OK (原作準拠)":`誤発動: ${this.observedSeq.join("→")}`):e.expectThrowExec?(n=this.observedThrowExec&&(!e.expectThrowSlot||this.observedThrowSlot===e.expectThrowSlot),i.detail=n?`投げ成立 OK (${this.observedThrowSlot??"throw"})`:`未成立 (期待:${e.expectThrowSlot??"throw"} / 実測:${this.observedThrowSlot??this.observedSeq.join("→")??"なし"})`):e.expectDownHit?(n=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq)&&this.observedDownHit,i.detail=n?`ダウン命中 OK (${this.observedSeq.join("→")})`:`NG (技:${this.observedSeq.join("→")||"なし"} / 命中:${this.observedDownHit?"済":"未"})`):(n=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq),i.detail=n?`OK (${this.observedSeq.join("→")})`:`NG (期待:${e.expectedSeq.join("→")} / 実測:${this.observedSeq.join("→")||"なし"})`),i.auto=n?"pass":"fail"}this.startNextCase(t)}}const U1=149.625,N1=Math.tan(42*Math.PI/360);function G1(s){const t=Math.max(40,s),e=Math.atan(U1/t*N1);return Math.max(10,Math.min(75,e*360/Math.PI))}const qs=[{frame30:0,mode:1,focalScale:232,pos:[2,1,9],look:[0,1,0]},{frame30:1,mode:1,focalScale:232,pos:[2,1,9],look:[0,1,0]},{frame30:90,mode:0,focalScale:232,pos:[-2,1,9],look:[0,1,0]},{frame30:91,mode:0,focalScale:232,pos:[-1.61,.54,4.05],look:[-.3,.65,1.1]},{frame30:103,mode:2,focalScale:170,pos:[-8.1,.24,1.84],look:[.15,.65,1.1]},{frame30:194,mode:0,focalScale:150,pos:[-3,.24,5.1],look:[.15,.65,1.1]},{frame30:195,mode:1,focalScale:400,pos:[-5,.3,10],look:[0,.5,0]},{frame30:223,mode:0,focalScale:400,pos:[-5,.3,10],look:[3,.5,0]},{frame30:224,mode:1,focalScale:150,pos:[3.1,.5,5.4],look:[1.95,.8,0]},{frame30:270,mode:0,focalScale:150,pos:[-.27,.5,6.46],look:[2.5,.8,0]},{frame30:271,mode:1,focalScale:150,pos:[8,1,5],look:[0,1,0]},{frame30:331,mode:1,focalScale:150,pos:[3.7,.15,1.5],look:[.85,.45,0]},{frame30:360,mode:0,focalScale:150,pos:[3,.15,1.2],look:[.85,.45,0]},{frame30:361,mode:0,focalScale:450,pos:[-10,1,-8],look:[0,1,0]},{frame30:411,mode:1,focalScale:300,pos:[-.1,1.21,2.55],look:[.55,.9,0]},{frame30:500,mode:0,focalScale:300,pos:[-10,.5,12],look:[0,.5,0]},{frame30:501,mode:1,focalScale:500,pos:[0,1,15],look:[0,1,0]},{frame30:523,mode:0,focalScale:500,pos:[0,1,15],look:[2.4,1,0]},{frame30:524,mode:0,focalScale:250,pos:[0,1,3],look:[2.4,1,0]},{frame30:538,mode:0,focalScale:250,pos:[2.55,.25,6.35],look:[1.65,.6,0]},{frame30:591,mode:1,focalScale:250,pos:[1,1.5,2.35],look:[-.95,1.3,0]},{frame30:680,mode:0,focalScale:250,pos:[-.45,1.5,2.35],look:[-.95,1.3,0]},{frame30:681,mode:1,focalScale:150,pos:[-5,1.19,.89],look:[0,1,0]},{frame30:741,mode:1,focalScale:150,pos:[5,1.19,.89],look:[0,1,0]},{frame30:850,mode:0,focalScale:150,pos:[12.3,1.19,.89],look:[0,1,0]}];function z1(s){let t=0;for(let m=0;m<qs.length&&s>=qs[m].frame30;m++)t=m;const e=qs[t],i=qs[Math.min(qs.length-1,t+1)],n=G1(e.focalScale);if(e.mode===0||e===i||i.frame30<=e.frame30)return{pos:[e.pos[0],e.pos[1],e.pos[2]],look:[e.look[0],e.look[1],e.look[2]],fov:n,keyIndex:t};const a=i.frame30-e.frame30,r=Math.max(0,Math.min(1,(s-e.frame30)/a));if(e.mode===1)return{pos:[e.pos[0]+(i.pos[0]-e.pos[0])*r,e.pos[1]+(i.pos[1]-e.pos[1])*r,e.pos[2]+(i.pos[2]-e.pos[2])*r],look:[e.look[0]+(i.look[0]-e.look[0])*r,e.look[1]+(i.look[1]-e.look[1])*r,e.look[2]+(i.look[2]-e.look[2])*r],fov:n,keyIndex:t};const o=Math.hypot(e.pos[0]-e.look[0],e.pos[1]-e.look[1],e.pos[2]-e.look[2]),l=e.pos[0]+(i.pos[0]-e.pos[0])*r,c=e.pos[1]+(i.pos[1]-e.pos[1])*r,u=e.pos[2]+(i.pos[2]-e.pos[2])*r,h=Math.max(.001,Math.hypot(l-e.look[0],c-e.look[1],u-e.look[2])),d=o/h;return{pos:[e.look[0]+(l-e.look[0])*d,e.look[1]+(c-e.look[1])*d,e.look[2]+(u-e.look[2])*d],look:[e.look[0],e.look[1],e.look[2]],fov:n,keyIndex:t}}const Ja=[{id:"cut1_sarah_vs_kage",start30:0,end30:194,p1Id:"sarah",p2Id:"kage",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"SARAH BRYANT",p2Name:"KAGE-MARU"},{id:"cut2_pai_vs_jacky",start30:194,end30:270,p1Id:"pai",p2Id:"jacky-2p",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.5,0],p1Name:"PAI CHAN",p2Name:"JACKY BRYANT"},{id:"cut3_jeffry_vs_wolf",start30:270,end30:360,p1Id:"jeffry",p2Id:"wolf",stageRingId:"jacky",p1Start:[-.6,0],p2Start:[.6,0],p1Name:"JEFFRY McWILD",p2Name:"WOLF HAWKFIELD"},{id:"cut4_sarah_vs_lau",start30:360,end30:410,p1Id:"sarah",p2Id:"lau",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"SARAH BRYANT",p2Name:"LAU CHAN"},{id:"cut5_kage_vs_sarah",start30:410,end30:500,p1Id:"kage",p2Id:"sarah",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"KAGE-MARU",p2Name:"SARAH BRYANT"},{id:"cut6_jacky_vs_jeffry",start30:500,end30:590,p1Id:"jacky-2p",p2Id:"jeffry",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"JACKY BRYANT",p2Name:"JEFFRY McWILD"},{id:"cut7_akira_vs_lau",start30:590,end30:900,p1Id:"akira-2p",p2Id:"lau",stageRingId:"jacky",p1Start:[-1.3,0],p2Start:[.3,.5],p1Name:"AKIRA YUKI",p2Name:"LAU CHAN"}];function H1(s){return s<242?{bank:1,id:Math.max(0,s-1)}:{bank:2,id:s-242}}function Se(s,t,e,i=0){const{bank:n,id:a}=H1(e);return{frame30:s,actor:t,vid:e,bank:n,id:a,flags:i}}const Bh=[Se(90,0,1,0),Se(100,0,9,0),Se(194,0,133,0),Se(200,0,60,0),Se(206,0,61,0),Se(213,0,340,0),Se(270,0,57,0),Se(282,0,113,15),Se(360,0,238,15),Se(420,0,320,15),Se(505,0,133,0),Se(511,0,60,0),Se(517,0,61,0),Se(529,0,9,0),Se(692,0,4,0),Se(707,0,130,0),Se(712,0,99,0),Se(726,0,130,0),Se(728,0,243,0),Se(92,1,60,0),Se(272,1,60,0),Se(694,1,4,0)],yo={1:{dur30:12,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.32,advanceM:.22,whooshTier:"light"},4:{dur30:25,hit30:8,dmg:30,isKick:!0,knockdown:!1,launchVy:0,knockbackVx:.45,advanceM:.35,whooshTier:"medium"},9:{dur30:33,hit30:9,dmg:40,isKick:!0,knockdown:!0,spinKnockdown:!0,launchVy:3.1,knockbackVx:2.85,advanceM:.45,whooshTier:"heavy",voiceRow:4},57:{dur30:20,hit30:6,dmg:12,isKick:!0,knockdown:!1,launchVy:0,knockbackVx:.28,advanceM:.26,whooshTier:"medium"},60:{dur30:15,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.22,advanceM:.24,whooshTier:"light"},61:{dur30:16,hit30:6,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.24,advanceM:.24,whooshTier:"medium"},99:{dur30:25,hit30:9,dmg:20,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.36,advanceM:.38,whooshTier:"medium"},130:{dur30:20,hit30:0,dmg:0,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:0,advanceM:.46,whooshTier:"light"},133:{dur30:16,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.24,advanceM:.42,whooshTier:"light"},243:{dur30:21,hit30:6,dmg:65,isKick:!1,knockdown:!0,launchVy:4.9,knockbackVx:4.1,advanceM:.56,whooshTier:"heavy",voiceRow:1,hitSfxIdx:1},340:{dur30:38,hit30:10,dmg:50,isKick:!0,knockdown:!0,spinKnockdown:!0,launchVy:3.6,knockbackVx:3.3,advanceM:.48,whooshTier:"heavy",voiceRow:4}},tr={113:{atkBank:1,atkId:112,defBank:1,defId:113,atkDur30:80,defDur30:80,slam30:46,voiceRow:0},238:{atkBank:1,atkId:237,defBank:1,defId:238,atkDur30:57,defDur30:37,slam30:26,voiceRow:0},320:{atkBank:2,atkId:78,defBank:2,defId:79,atkDur30:45,defDur30:70,slam30:59,voiceRow:2}},wl=900*2,Ud=300,V1=1200,K1=wl+Ud+V1,Mo=9.80001;function Oh(s,t,e,i){return{fighterId:s,x:t,y:0,z:e,vx:0,vy:0,vz:0,facingYaw:i,state:"idle",stateFrame:0,moveId:null,moveFrame:0,hitstunLow:!1,postThrowDown:!1,airLandBounce:!1,victoryVariant:0}}class W1{constructor(){E(this,"active",!1);E(this,"tick",0);E(this,"lastSceneKey","");E(this,"lastCamKeyIdx",-1);E(this,"emittedSfxKeys",new Set)}start(){this.active=!0,this.tick=0,this.lastSceneKey="",this.lastCamKeyIdx=-1,this.emittedSfxKeys.clear()}stop(){this.active=!1,this.tick=0,this.lastSceneKey="",this.lastCamKeyIdx=-1,this.emittedSfxKeys.clear()}emitOnce(t,e,i){this.emittedSfxKeys.has(t)||(this.emittedSfxKeys.add(t),i.push(e))}step(){if(!this.active)return null;const t=this.tick%K1,e=t===0;if(e&&this.tick>0&&(this.emittedSfxKeys.clear(),this.lastCamKeyIdx=-1),this.tick++,t<wl){const a=t*.5,r=Math.max(0,Ja.findIndex(S=>a>=S.start30&&a<S.end30)),o=Ja[r]??Ja[Ja.length-1],l=`v60:${o.id}`,c=l!==this.lastSceneKey;this.lastSceneKey=l;const u=z1(a),h=c||u.keyIndex!==this.lastCamKeyIdx;this.lastCamKeyIdx=u.keyIndex;const d=[],m=Oh(o.p1Id,o.p1Start[0],o.p1Start[1],Math.PI*.5),v=Oh(o.p2Id,o.p2Start[0],o.p2Start[1],-Math.PI*.5),p=Bh.filter(S=>S.actor===0&&S.frame30>=o.start30&&S.frame30<=a),g=Bh.filter(S=>S.actor===1&&S.frame30>=o.start30&&S.frame30<=a);let f=0,M=0,y=null;for(let S=0;S<p.length;S++){const T=p[S],b=Math.max(0,a-T.frame30);if(T.flags===15&&tr[T.vid]){const H=tr[T.vid];this.emitOnce(`thr:${T.frame30}`,{kind:"throw",fighterId:o.p1Id,voiceRow:H.voiceRow},d),b>=H.slam30&&this.emitOnce(`slam:${T.frame30}`,{kind:"throwSlam",fighterId:o.p2Id},d);continue}const x=yo[T.vid];if(!x)continue;this.emitOnce(`w:${T.frame30}`,{kind:"whoosh",fighterId:o.p1Id,whooshTier:x.whooshTier,voiceRow:x.voiceRow},d);const R=S+1<p.length?p[S+1].frame30:T.frame30+x.dur30,D=Math.max(1,Math.min(x.dur30,R-T.frame30)),L=Math.min(1,b/D);if(f+=x.advanceM*L,x.hit30>0&&b>=x.hit30){const H=T.frame30+x.hit30;if(y={ev:T,meta:x,hitAt30:H},this.emitOnce(`hit:${T.frame30}`,{kind:x.knockdown||x.dmg>=30?"hitHeavy":"hitLight",fighterId:o.p1Id,damage:x.dmg,isKick:x.isKick,hitSfxIdx:x.hitSfxIdx},d),!x.knockdown){const W=Math.min(10,a-H);M+=x.knockbackVx*Math.min(1,W/4)}}}const _=p.length>0?p[p.length-1]:null,P=g.length>0?g[g.length-1]:null;if(_&&_.flags===15&&tr[_.vid]){const S=tr[_.vid],T=Math.max(0,a-_.frame30);m.x=o.p1Start[0],m.z=o.p1Start[1],v.x=o.p1Start[0],v.z=o.p1Start[1],v.facingYaw=m.facingYaw,m.directRomMotion={bank:S.atkBank,id:S.atkId,frameFloat:Math.min(S.atkDur30-1,T),loop:!1,useRomY:!0,useRomXZ:!0},v.directRomMotion={bank:S.defBank,id:S.defId,frameFloat:Math.min(S.defDur30-1,T),loop:!1,useRomY:!0,useRomXZ:!0}}else{const S=o.p2Start[0]-o.p1Start[0],T=o.p2Start[1]-o.p1Start[1],b=Math.max(.001,Math.hypot(S,T)),x=S/b,R=T/b;if(Math.abs(T)>.05&&(m.facingYaw=Math.atan2(S,T),v.facingYaw=Math.atan2(-S,-T)),m.x=o.p1Start[0]+x*f,m.z=o.p1Start[1]+R*f,_){const D=Math.max(0,a-_.frame30),L=yo[_.vid];!L||D<L.dur30?m.directRomMotion={bank:_.bank,id:_.id,frameFloat:D,loop:!1,useRomY:!0}:(m.state="idle",m.stateFrame=Math.floor((D-L.dur30)*2))}else m.state="idle",m.stateFrame=Math.floor((a-o.start30)*2);if(y){const{ev:D,meta:L,hitAt30:H}=y,W=Math.max(0,(a-H)/30),O=Math.floor((a-H)*2);if(L.knockdown){const K=2*L.launchVy/Mo,V=Math.min(W,K),rt=Math.max(0,L.launchVy*V-.5*Mo*V*V),et=W<=K?W:K+(1-Math.exp(-(W-K)*4.5))*.35;if(v.x=o.p2Start[0]+x*(M+L.knockbackVx*et),v.z=o.p2Start[1]+R*(M+L.knockbackVx*et),v.y=rt,o.p2Id.startsWith("kage")){v.hatKnockedOff=!0;const nt=`hat:${D.frame30}`;this.emittedSfxKeys.has(nt)||(this.emittedSfxKeys.add(nt),v.hatKnockImpulse=[x*2.6,3.4,R*1.2+.9])}if(L.spinKnockdown){const nt=Math.max(0,a-H);v.directRomMotion={bank:1,id:87,frameFloat:Math.min(29,nt),loop:!1,useRomY:!0},W>=K&&(v.y=0,this.emitOnce(`mat:${D.frame30}`,{kind:"matLand",fighterId:o.p2Id},d))}else if(W<K)v.state="juggle",v.stateFrame=O,v.vy=L.launchVy-Mo*W;else{const nt=Math.floor((W-K)*60);v.state="knockdown",v.airLandBounce=!0,v.stateFrame=nt,this.emitOnce(`mat:${D.frame30}`,{kind:"matLand",fighterId:o.p2Id},d)}}else v.x=o.p2Start[0]+x*M,v.z=o.p2Start[1]+R*M,O<24?(v.state="hitstun",v.stateFrame=O):(v.state="idle",v.stateFrame=O-24)}else if(P){const D=Math.max(0,a-P.frame30),L=yo[P.vid];this.emitOnce(`w1:${P.frame30}`,{kind:"whoosh",fighterId:o.p2Id,whooshTier:(L==null?void 0:L.whooshTier)??"light"},d),!L||D<L.dur30?v.directRomMotion={bank:P.bank,id:P.id,frameFloat:D,loop:!1,useRomY:!0}:(v.state="idle",v.stateFrame=Math.floor((D-L.dur30)*2))}else v.state="idle",v.stateFrame=Math.floor((a-o.start30)*2)}return{act:"v60_opening",restartOpeningBgm:e,sceneSwap:c?{p1Id:o.p1Id,p2Id:o.p2Id,stageRingId:o.stageRingId,hideP2:!1,startDemoBout:!1}:null,pairPoses:{p1:m,p2:v},camera:{pos:u.pos,look:u.look,fov:u.fov,hardCut:h},sfxEvents:d,ui:{showTitle:!1,showFullTitleLogo:!1,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!1}}}if(t<wl+Ud){const a="act1b:title_logo";return this.lastSceneKey=a,{act:"title_logo",restartOpeningBgm:!1,sceneSwap:null,pairPoses:null,camera:null,sfxEvents:[],ui:{showTitle:!1,showFullTitleLogo:!0,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!1}}}const i="act2:demo_bout",n=i!==this.lastSceneKey;return this.lastSceneKey=i,{act:"demo_bout",restartOpeningBgm:!1,sceneSwap:n?{p1Id:"akira",p2Id:"jacky",stageRingId:"jacky",hideP2:!1,startDemoBout:!0}:null,pairPoses:null,camera:null,sfxEvents:[],ui:{showTitle:!1,showFullTitleLogo:!1,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!0}}}}const Y1=954236,$s=18,Uh=954816,er=1027876;function X1(s){const t=s.motionBank2;if(!t||t.byteLength<er+12+2976*2)return null;const e=new DataView(t.buffer,t.byteOffset,t.byteLength),i=e.getUint32(Uh,!0);if(i<100||i>8192)return null;const n=e.getUint32(er+4,!0),a=e.getUint32(er+8,!0);if(n!==48||a!==62)return null;const r=new Uint8Array($s*16),o=new Uint8Array($s*16),l=new Uint8Array($s*16);for(let v=0;v<$s*16;v++){const p=e.getUint16(Y1+v*2,!0);r[v]=(p&31)*255/31,o[v]=(p>>5&31)*255/31,l[v]=(p>>10&31)*255/31}const c=a*8,u=n*8,h=new Uint8ClampedArray(c*u*4),d=Uh+4,m=er+12;for(let v=0;v<n;v++)for(let p=0;p<a;p++){const g=e.getUint16(m+(v*a+p)*2,!0),f=g&8191,M=(g>>7&255)-64;if(f>=i||M<0||M>=$s)continue;const y=d+f*32,_=M*16;for(let P=0;P<8;P++){const A=y+P*4,T=((v*8+P)*c+p*8)*4;for(let b=0;b<4;b++){const x=t[A+(b^1)],R=x>>4&15,D=x&15;if(R!==0){const L=T+b*8;h[L]=r[_+R],h[L+1]=o[_+R],h[L+2]=l[_+R],h[L+3]=255}if(D!==0){const L=T+b*8+4;h[L]=r[_+D],h[L+1]=o[_+D],h[L+2]=l[_+D],h[L+3]=255}}}}return{width:c,height:u,rgba:h}}function j1(s){const t=X1(s);if(!t||typeof document>"u")return null;const e=document.createElement("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");if(!i)return null;const n=new ImageData(new Uint8ClampedArray(t.rgba),t.width,t.height);return i.putImageData(n,0,0),e.toDataURL("image/png")}class Vl{constructor(t){E(this,"vramTiles",new Uint8Array(131072));E(this,"palR",new Uint8Array(4096));E(this,"palG",new Uint8Array(4096));E(this,"palB",new Uint8Array(4096));this.loadPack0(t)}static create(t){if(!t.uiTilesRom||t.uiTilesRom.byteLength<1048576)return null;try{return new Vl(t.uiTilesRom)}catch{return null}}u32(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0}u16(t,e){return(t[e]|t[e+1]<<8)&65535}loadPack0(t){const i=this.u32(t,0)-1048576,n=this.u32(t,i),a=this.u32(t,i+4);let r=n-1048576;for(;r+8<=t.byteLength;){const o=this.u32(t,r),l=this.u32(t,r+4);if(r+=8,o===0)break;const c=o-1048576,h=this.u32(t,c)*32,d=l-7864320;d>=0&&d+h<=this.vramTiles.byteLength&&this.vramTiles.set(t.subarray(c+4,c+4+h),d)}for(r=a-1048576;r+4<=t.byteLength;){const o=this.u32(t,r);if(r+=4,o===0)break;const l=this.u32(t,r);r+=4;const c=o-9437184>>1;for(let u=0;u<l;u++){const h=c+u;if(h>=0&&h<4096){const d=this.u16(t,r+u*2);this.palR[h]=Math.round((d&31)*255/31),this.palG[h]=Math.round((d>>5&31)*255/31),this.palB[h]=Math.round((d>>10&31)*255/31)}}r+=l*2}}renderLines(t,e="yellow",i=6){const n=t.map(d=>d.toUpperCase().trim()).filter(d=>d.length>0);if(n.length===0)return{width:1,height:1,rgba:new Uint8ClampedArray(4)};const a=e==="silver"?256:1152,o=(e==="silver"?2:9)*16,l=Math.max(...n.map(d=>d.length)),c=Math.max(16,l*16),u=n.length*24+Math.max(0,n.length-1)*i,h=new Uint8ClampedArray(c*u*4);for(let d=0;d<n.length;d++){const m=n[d],v=Math.floor((c-m.length*16)*.5),p=d*(24+i);for(let g=0;g<m.length;g++){const f=m.charCodeAt(g)-32;if(f<=0||f>=96)continue;const M=a+f*6;for(let y=0;y<3;y++)for(let _=0;_<2;_++){const P=(M+y*2+_)*32,A=v+g*16+_*8,S=p+y*8;for(let T=0;T<8;T++){const b=P+T*4,x=S+T;if(x<0||x>=u)continue;const R=x*c;for(let D=0;D<8;D++){const L=A+D;if(L<0||L>=c)continue;const H=this.vramTiles[b+(D>>1^1)],W=(D&1)===0?H>>4&15:H&15;if(W===0)continue;const O=o+W,K=(R+L)*4;h[K]=this.palR[O],h[K+1]=this.palG[O],h[K+2]=this.palB[O],h[K+3]=255}}}}}return{width:c,height:u,rgba:h}}drawToCanvas(t,e,i="yellow",n=6){const a=this.renderLines(e,i,n);t.width=a.width,t.height=a.height;const r=t.getContext("2d");if(!r)return!1;r.clearRect(0,0,a.width,a.height);const o=new ImageData(new Uint8ClampedArray(a.rgba),a.width,a.height);return r.putImageData(o,0,0),!0}}const na=496,Er=384,Oi=["akira","pai","lau","wolf","jeffry","kage","sarah","jacky"],q1=[3143148,1907095,1906971,1907591,1907467,1907715,1907219,1906847],$1=[1902791,1903571,3140188,1904507,3140272,1903259,1903727,1902947],Z1=[1882947,1891967,1897379,1900987,1899183,1888359,1893771,1884751],Nh=[0,0,3140578,0,3140524,0,0,0],Q1=[3140168,3140168,3140148,3140168,3140108,3140148,3140128,3140108],Gh=[{x:0,y:-.1,z:.9,yawOffset:.22},{x:.01,y:-.12,z:.8,yawOffset:.18},{x:0,y:-.08,z:.84,yawOffset:.18},{x:-.02,y:-.09,z:.89,yawOffset:.2},{x:0,y:-.1,z:.78,yawOffset:.18},{x:0,y:-.1,z:.92,yawOffset:.2},{x:0,y:-.1,z:.86,yawOffset:.2},{x:0,y:-.1,z:.82,yawOffset:.22}],ir={x:24,y:48,w:192,h:200};function J1(s,t){const e=s*na,i=t*Er;if(i<288||i>368)return-1;for(let n=0;n<8;n++){const a=(3+n*7)*8,r=a+56;if(e>=a&&e<=r)return n}return-1}class Kl{constructor(t,e,i){E(this,"bank01");E(this,"bank31");E(this,"bank20");E(this,"vramTiles",new Uint8Array(524288));E(this,"vramPal",new Uint8Array(8192));E(this,"palR",new Uint8Array(4096));E(this,"palG",new Uint8Array(4096));E(this,"palB",new Uint8Array(4096));E(this,"layerA",new Uint16Array(4096));E(this,"layerB",new Uint16Array(4096));E(this,"layerC",new Uint16Array(4096));E(this,"skyWidth",512);E(this,"skyHeight",224);E(this,"skyRgba",new Uint8ClampedArray(512*224*4));E(this,"fgRgba",new Uint8ClampedArray(na*Er*4));this.bank01=t,this.bank31=e,this.bank20=i,this.initializeVram()}static create(t){if(!t.uiTilesRom||!t.tilemapRom||!t.motionBank2||t.uiTilesRom.byteLength<1048576||t.tilemapRom.byteLength<1048576)return null;try{return new Kl(t.uiTilesRom,t.tilemapRom,t.motionBank2)}catch{return null}}resolveRom(t,e=1){if(t>=2097152&&t<3145728)return{buf:this.bank20,off:t-2097152};if(t>=1048576&&t<2097152)return{buf:e===49?this.bank31:this.bank01,off:t-1048576};throw new Error(`Invalid V60 ROM address 0x${t.toString(16)}`)}u32(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0}u16(t,e){return(t[e]|t[e+1]<<8)&65535}loadPack(t){const{buf:e,off:i}=this.resolveRom(t,1),n=this.u32(e,i),a=this.u32(e,i+4);let r=n-1048576;for(;r+8<=e.byteLength;){const o=this.u32(e,r),l=this.u32(e,r+4);if(r+=8,o===0)break;const c=this.resolveRom(o,1),h=this.u32(c.buf,c.off)*32,d=l-7864320;d>=0&&d+h<=this.vramTiles.byteLength&&this.vramTiles.set(c.buf.subarray(c.off+4,c.off+4+h),d)}for(r=a-1048576;r+4<=e.byteLength;){const o=this.u32(e,r);if(r+=4,o===0)break;const l=this.u32(e,r);r+=4;const c=l*2,u=o-9437184;u>=0&&u+c<=this.vramPal.byteLength&&this.vramPal.set(e.subarray(r,r+c),u),r+=c}}loadPatchTiles(t,e){const i=this.resolveRom(t,1),n=this.u32(i.buf,i.off),a=this.resolveRom(n,1),o=this.u32(a.buf,a.off)*32,l=e*4096;l>=0&&l+o<=this.vramTiles.byteLength&&this.vramTiles.set(a.buf.subarray(a.off+4,a.off+4+o),l)}loadPatchPal(t,e,i){const n=this.resolveRom(t,1),a=e*32,r=i*32;r>=0&&r+a<=this.vramPal.byteLength&&this.vramPal.set(n.buf.subarray(n.off,n.off+a),r)}drawMap(t,e,i,n){if(!n)return;const{buf:a,off:r}=this.resolveRom(n,49),o=this.u16(a,r),l=this.u16(a,r+2),c=this.u32(a,r+4),u=this.u32(a,r+8);let h=r+12;const d=i-e>>1,m=d>>6,v=d&63;for(let p=0;p<c;p++){const g=m+p&63;for(let f=0;f<u;f++){let M;l?(M=this.u16(a,h)+o&65535,h+=2):(M=a[h]+o&65535,h+=1),t[g*64+(v+f&63)]=M}}}drawTimerDigit(t,e){const{buf:i,off:n}=this.resolveRom(1907839,49),a=this.u16(i,n+6),r=this.u16(i,n+8),o=Math.max(0,Math.min(9,e|0));let l=n+10+o*a*r;const c=42880,u=t-7340032>>1,h=u>>6,d=u&63;for(let m=0;m<a;m++){const v=h+m&63;for(let p=0;p<r;p++){const g=i[l++]+c&65535;this.layerA[v*64+(d+p&63)]=g}}}initializeVram(){this.loadPack(this.u32(this.bank01,0)),this.loadPack(this.u32(this.bank01,12)),this.loadPatchTiles(3015616,88),this.loadPatchPal(3041816,1,88),this.loadPatchTiles(3015624,89),this.loadPatchPal(3041848,7,89),this.loadPatchTiles(3130992,96),this.loadPatchPal(3131008,1,96),this.loadPatchTiles(3130996,97),this.loadPatchPal(3143116,1,97),this.loadPatchTiles(3131e3,98),this.loadPatchPal(3131040,2,98),this.loadPatchTiles(3131004,100),this.loadPatchPal(3131104,1,100);for(let e=0;e<4096;e++){const i=this.u16(this.vramPal,e*2);this.palR[e]=(i&31)*255/31,this.palG[e]=(i>>5&31)*255/31,this.palB[e]=(i>>10&31)*255/31}this.layerC.fill(0),this.drawMap(this.layerC,7364608,7365376,3042076),this.drawMap(this.layerC,7364608,7365440,3043880);const t=this.skyWidth;for(let e=0;e<28;e++){const i=e+6&63;for(let n=0;n<64;n++){const a=this.layerC[i*64+n],r=a&16383,o=(a>>7&127)*16,l=r*32;for(let c=0;c<8;c++){const u=((e*8+c)*t+n*8)*4;for(let h=0;h<4;h++){const d=this.vramTiles[l+c*4+(h^1)],m=d>>4&15,v=d&15,p=u+h*8;this.skyRgba[p]=this.palR[o+m],this.skyRgba[p+1]=this.palG[o+m],this.skyRgba[p+2]=this.palB[o+m],this.skyRgba[p+3]=255;const g=p+4;this.skyRgba[g]=this.palR[o+v],this.skyRgba[g+1]=this.palG[o+v],this.skyRgba[g+2]=this.palB[o+v],this.skyRgba[g+3]=255}}}}}blitLayer(t,e){const i=na;for(let n=0;n<48;n++)for(let a=0;a<62;a++){const r=t[n*64+a];if(r===0)continue;const o=r&16383,l=(r>>7&127)*16,c=o*32;for(let u=0;u<8;u++){const h=((n*8+u)*i+a*8)*4;for(let d=0;d<4;d++){const m=this.vramTiles[c+u*4+(d^1)],v=m>>4&15,p=m&15;if(v!==0){const g=h+d*8;e[g]=this.palR[l+v],e[g+1]=this.palG[l+v],e[g+2]=this.palB[l+v],e[g+3]=255}if(p!==0){const g=h+d*8+4;e[g]=this.palR[l+p],e[g+1]=this.palG[l+p],e[g+2]=this.palB[l+p],e[g+3]=255}}}}}renderForeground(t,e,i=!1){const n=(t%8+8)%8;this.layerA.fill(0),this.layerB.fill(0),this.drawMap(this.layerB,7356416,7356416,1870491),this.drawMap(this.layerA,7340032,7340032,1870491);for(let r=0;r<8;r++)this.drawMap(this.layerB,7356416,7356416+(2371+r*7)*2,q1[r]);this.drawMap(this.layerA,7340032,7340806,1868067),this.drawMap(this.layerA,7340032,7340032+(2371+n*7)*2,i?1881019:1880523),this.drawMap(this.layerA,7340032,7340032+1987*2,$1[n]),this.drawMap(this.layerB,7356416,7357238,1876915),this.drawMap(this.layerA,7340032,7340854,Z1[n]),Nh[n]&&this.drawMap(this.layerA,7340032,7341778,Nh[n]),this.drawMap(this.layerA,7340032,7343184,Q1[n]);const a=Math.max(0,Math.min(99,Math.floor(e)));return this.drawTimerDigit(7340524,Math.floor(a/10)),this.drawTimerDigit(7340530,a%10),this.fgRgba.fill(0),this.blitLayer(this.layerB,this.fgRgba),this.blitLayer(this.layerA,this.fgRgba),this.fgRgba}}const nr=["stick","g","p","k"],tb="vf1_vpad_layout_v2",zh="vf1_vpad_layout_portrait_v2",Hh="vf1_vpad_layout_landscape_v2",Vh="vf1_graphics_quality_v1",Kh="vf1_fullscreen_aspect_v1",Wh="vf1_show_touch_pad_v1",Yh="vf1_show_move_input_hud_v1",sr=["jacky","jeffry","sarah","kage","pai","wolf","lau","akira","dural"],wo=2,ko=98,So=2,Eo=95,To=.35,Ao=3,eb={stick:{x:15,y:20,scale:1},g:{x:71,y:15,scale:1},p:{x:81,y:21,scale:1},k:{x:91,y:17,scale:1}},ib={stick:{x:10,y:28,scale:.9},g:{x:85,y:18,scale:.9},p:{x:90,y:38,scale:.9},k:{x:95,y:22,scale:.9}};function ar(s="portrait"){const t=s==="landscape"?ib:eb;return{stick:{...t.stick},g:{...t.g},p:{...t.p},k:{...t.k}}}const nb=[{title:"Stage Ring Floor",meta:"Bank 0 #0 (True ROM Color)",bank:0,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Stage Ring Platform",meta:"Bank 0 #1 (8m×8m)",bank:0,objectIndex:1,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Akira Head (499p)",meta:"Bank 0 #454 (白鉢巻・本番)",bank:0,objectIndex:454,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Akira Gi Torso (431p)",meta:"Bank 0 #460 (白道着・黒帯)",bank:0,objectIndex:460,paletteId:"vf1-arcade",orientation:"bone-xup"},{title:"Kage-Maru Head (433p)",meta:"Bank 0 #95 (甲額当て)",bank:0,objectIndex:95,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Fist/Hand Morph 64f",meta:"Bank 1 #0 (143p×64)",bank:1,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown",playMorph:!0},{title:"AM2 Palm Logo",meta:"Bank 3 #789 (3098p)",bank:3,objectIndex:789,paletteId:"vf1-arcade",orientation:"raw-yup"},{title:"3D Emblem / Logo B",meta:"Bank 3 #790 (2801p)",bank:3,objectIndex:790,paletteId:"vf1-arcade",orientation:"raw-yup"}],ti=Od;class sb{constructor(){E(this,"romSet",null);E(this,"catalog",null);E(this,"pcmCatalog",null);E(this,"motionCatalog",null);E(this,"audio",new Av);E(this,"bgm",new Cv);E(this,"viewer");E(this,"combat",new yl("AKIRA","DURAL"));E(this,"input",new L1);E(this,"moveTester",new O1);E(this,"attractDemo",new W1);E(this,"attractSavedBgmSlot",4);E(this,"lastAttractUiKey","");E(this,"lastAttractAct","");E(this,"openingBgmPlayedThisCycle",!1);E(this,"waitingInitialTap",!1);E(this,"romTitleLogoUrl",null);E(this,"romFont",null);E(this,"charSelectRenderer",null);E(this,"charSelectActive",!1);E(this,"charSelectIdx",0);E(this,"charSelectTimerFrames",1200);E(this,"charSelectConfirmed",!1);E(this,"charSelectConfirmFrames",0);E(this,"charSelectLastDrawnKey","");E(this,"charSelectPadCooldown",0);E(this,"tmpHeadPos",new F);E(this,"arcadeModeActive",!1);E(this,"arcadeStageIdx",0);E(this,"arcadeAdvanceTimer",0);E(this,"fullScreenAspect",!1);E(this,"showMoveAndInputHud",!0);E(this,"showInputMonitor",!0);E(this,"lastInputHudKey","");E(this,"wasAutoTesting",!1);E(this,"isPlayMode",!1);E(this,"romCachedInBrowser",!1);E(this,"cpuDifficulty","normal");E(this,"p1CpuEnabled",!1);E(this,"spectateMode",!1);E(this,"spectateNextTimer",0);E(this,"playSfxEnabled",!0);E(this,"playBgmEnabled",!0);E(this,"audioUserMuted",!1);E(this,"isPaused",!1);E(this,"connectedGamepadCount",0);E(this,"connectedGamepadLabel","");E(this,"selectedBgmSlot",4);E(this,"showTouchPad",!1);E(this,"vpadEditMode",!1);E(this,"vpadEditTarget","stick");E(this,"vpadOrientation",typeof window<"u"&&window.innerWidth>window.innerHeight?"landscape":"portrait");E(this,"vpadLayout",ar(typeof window<"u"&&window.innerWidth>window.innerHeight?"landscape":"portrait"));E(this,"allowAppExit",!1);E(this,"lastHudKey","");E(this,"arenaVersus",!0);E(this,"p1FighterId","akira");E(this,"p2FighterId","dural");E(this,"stageRingId","akira");E(this,"p1Pose","stance");E(this,"p2Pose","stance");E(this,"selectedBank",0);E(this,"selectedObjIdx",1);E(this,"selectedPalette",cs[0]);E(this,"minPolysFilter",0);E(this,"morphPlaying",!1);E(this,"activeMorphSeq",null);E(this,"morphFrameFloat",0);E(this,"morphFps",12);E(this,"selectedPcmChip",1);E(this,"selectedSampleIdx",0);E(this,"pcmSampleRate",32e3);E(this,"pcmPitch",0);E(this,"pcmLoop",!1);this.renderShell(),this.audio.setVolume(.5),this.bgm.setVolume(1),this.viewer=new w1(this.el("viewport")),this.bindEvents(),this.tryAutoLoadDevRom()}el(t){const e=document.getElementById(t);if(!e)throw new Error(`Missing element #${t}`);return e}renderShell(){const t=document.getElementById("app");t.innerHTML=`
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
                <div class="hud-build-ts" id="hud-build-ts">v131 · 2026-12-28 16:34 JST</div>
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
    `;const e=this.el("p1-fighter-select"),i=this.el("p2-fighter-select"),n=this.el("play-p1-select"),a=this.el("play-p2-select");for(const h of Ie)for(const d of[e,i,n,a]){const m=document.createElement("option");m.value=h.id,m.textContent=h.name,d.appendChild(m)}e.value=this.p1FighterId,i.value=this.p2FighterId,n.value=this.p1FighterId,a.value=this.p2FighterId;const r=this.el("stage-ring-select"),o=this.el("play-ring-select");for(const h of ti)for(const d of[r,o]){const m=document.createElement("option");m.value=h.id,m.textContent=h.label,d.appendChild(m)}try{const h=window.localStorage.getItem(Wh);this.showTouchPad=h===null?!0:h==="1"}catch{this.showTouchPad=!0}this.el("chk-touch-pad").checked=this.showTouchPad,this.el("virtual-pad").classList.toggle("visible",this.showTouchPad),this.el("btn-vpad-quick-edit").classList.toggle("visible",this.showTouchPad),this.vpadOrientation=this.detectVPadOrientation(),this.vpadLayout=this.loadVPadLayout(this.vpadOrientation),this.applyVPadLayout(),this.input.bindVirtualPad(this.el("virtual-pad")),this.bindVPadLayoutEditor();try{const h=window.localStorage.getItem(Yh);this.showMoveAndInputHud=h===null?!0:h==="1"}catch{this.showMoveAndInputHud=!0}this.showInputMonitor=this.showMoveAndInputHud,this.el("chk-play-move-hud").checked=this.showMoveAndInputHud,this.el("chk-input-hud").checked=this.showInputMonitor,this.el("viewport-wrap").classList.toggle("hide-move-hud",!this.showMoveAndInputHud),this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor);const l=this.el("palette-select");for(const h of cs){const d=document.createElement("option");d.value=h.id,d.textContent=h.name,l.appendChild(d)}const c=this.el("preset-grid");for(const h of nb){const d=document.createElement("button");d.className="preset-btn",d.innerHTML=`<span class="p-title">${h.title}</span><span class="p-meta">${h.meta}</span>`,d.addEventListener("click",()=>this.applyPreset(h)),c.appendChild(d)}try{this.fullScreenAspect=window.localStorage.getItem(Kh)==="1"}catch{this.fullScreenAspect=!1}this.el("chk-fullscreen-aspect").checked=this.fullScreenAspect;const u=this.el("rom-motion-preset");for(const h of Ov){const d=document.createElement("option");d.value=`${h.bank}:${h.id}`,d.textContent=h.label,u.appendChild(d)}}bindEvents(){var v;document.querySelectorAll(".tab-btn").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.tab;document.querySelectorAll(".tab-btn").forEach(f=>f.classList.remove("active")),document.querySelectorAll(".tab-panel").forEach(f=>f.classList.remove("active")),p.classList.add("active"),this.el(`tab-${g}`).classList.add("active"),g==="play"&&this.romSet?this.enterPlayMode(!0):(this.exitPlayMode(),g==="fighter"&&this.romSet?this.rebuildArena(!1):g==="browse"&&this.romSet&&this.selectObject(this.selectedBank,this.selectedObjIdx,!0))})}),this.el("btn-open-rom-play").addEventListener("click",()=>this.el("file-input").click()),this.el("btn-play-restart").addEventListener("click",()=>{this.audio.unlock().then(p=>{p&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.enterPlayMode(!0)}),this.el("btn-app-reload").addEventListener("click",()=>{"serviceWorker"in navigator?navigator.serviceWorker.getRegistration().then(p=>p==null?void 0:p.update().catch(()=>{})).catch(()=>{}).finally(()=>window.location.reload()):window.location.reload()});let t=0;const e=()=>{const p=performance.now();p-t<300||(t=p,this.el("hud-match-end-actions").classList.remove("visible"),this.isPaused&&this.togglePauseState(),this.audio.unlock().then(g=>{g&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.lastHudKey="",this.combat.resetMatch())},i=()=>{const p=performance.now();p-t<300||(t=p,this.el("hud-match-end-actions").classList.remove("visible"),this.isPaused&&this.togglePauseState(),this.arcadeModeActive=!1,this.spectateMode=!1,this.el("chk-spectate-mode").checked=!1,this.startAttractDemo(!1))};this.el("btn-hud-rematch").addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),e()}),this.el("btn-hud-rematch").addEventListener("click",p=>{p.stopPropagation(),e()}),this.el("btn-hud-exit-demo").addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),i()}),this.el("btn-hud-exit-demo").addEventListener("click",p=>{p.stopPropagation(),i()}),this.el("btn-play-fullscreen").addEventListener("click",()=>{this.audio.unlock().then(p=>{p&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.el("app-layout").classList.add("fullscreen-play"),this.el("sidebar").classList.remove("open"),this.viewer.triggerResize()}),this.el("btn-exit-fs").addEventListener("click",()=>{this.el("app-layout").classList.remove("fullscreen-play"),this.viewer.triggerResize()}),this.el("btn-attract-demo").addEventListener("click",()=>{this.romSet&&(this.attractDemo.active||this.charSelectActive||this.arcadeModeActive?this.enterDebugMode():this.audio.unlock().then(()=>{this.startAttractDemo()}))}),this.el("cs-fg-canvas").addEventListener("pointerdown",p=>{if(p.stopPropagation(),!this.charSelectActive||this.charSelectConfirmed)return;const f=this.el("cs-fg-canvas").getBoundingClientRect(),M=(p.clientX-f.left)/Math.max(1,f.width),y=(p.clientY-f.top)/Math.max(1,f.height),_=J1(M,y);_>=0?_===this.charSelectIdx?this.confirmCharSelect():this.selectCharCursor(_):y<.72&&this.confirmCharSelect()}),this.el("chk-fullscreen-aspect").addEventListener("change",p=>{this.fullScreenAspect=p.target.checked;try{window.localStorage.setItem(Kh,this.fullScreenAspect?"1":"0")}catch{}this.applyViewportAspectLayout()}),window.addEventListener("resize",()=>this.applyViewportAspectLayout()),window.addEventListener("orientationchange",()=>{window.setTimeout(()=>this.applyViewportAspectLayout(),60)}),this.applyViewportAspectLayout();try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}window.addEventListener("popstate",()=>{if(this.allowAppExit)return;if(this.el("sidebar").classList.contains("open")){this.setSidebarOpen(!1);try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}return}const p=this.el("exit-confirm-overlay");if(p.classList.contains("visible")){p.classList.remove("visible");try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}return}p.classList.add("visible");try{window.history.pushState({vf1ExitGuard:!0},"")}catch{}}),this.el("btn-exit-cancel").addEventListener("click",()=>{this.el("exit-confirm-overlay").classList.remove("visible")}),this.el("btn-exit-confirm").addEventListener("click",()=>{this.allowAppExit=!0,this.bgm.stop(),this.el("exit-confirm-overlay").classList.remove("visible"),window.history.go(-2),window.setTimeout(()=>{try{window.close()}catch{}},120)}),window.addEventListener("keydown",p=>{if(!(p.target instanceof HTMLInputElement||p.target instanceof HTMLSelectElement)){if(this.waitingInitialTap&&!p.metaKey&&!p.ctrlKey&&!p.altKey){p.preventDefault(),this.beginOpeningDemoAfterInitialTap();return}if(this.attractDemo.active&&!p.metaKey&&!p.ctrlKey&&!p.altKey){p.preventDefault(),this.audio.unlock().then(()=>this.openCharSelectFromAttract());return}this.charSelectActive&&!this.charSelectConfirmed&&!p.metaKey&&!p.ctrlKey&&!p.altKey&&(p.key==="ArrowRight"||p.key==="d"||p.key==="D"?(p.preventDefault(),this.selectCharCursor((this.charSelectIdx+1)%Oi.length)):p.key==="ArrowLeft"||p.key==="a"||p.key==="A"?(p.preventDefault(),this.selectCharCursor((this.charSelectIdx+Oi.length-1)%Oi.length)):(p.key==="Enter"||p.key===" "||p.key==="j"||p.key==="J"||p.key==="k"||p.key==="K")&&(p.preventDefault(),this.confirmCharSelect()))}}),this.el("tap-to-play-overlay").addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.beginOpeningDemoAfterInitialTap()}),this.el("virtual-pad").addEventListener("pointerdown",p=>{var f;if(!(this.vpadEditMode||!((f=p.target)!=null&&f.closest("[data-vbtn]")))){if(this.waitingInitialTap){this.beginOpeningDemoAfterInitialTap();return}if(this.attractDemo.active){this.audio.unlock().then(()=>this.openCharSelectFromAttract());return}this.charSelectActive&&!this.charSelectConfirmed&&this.confirmCharSelect()}}),this.el("game-screen").addEventListener("pointerdown",p=>{var g;if(!((g=p.target)!=null&&g.closest("#char-select-overlay"))){if(this.el("sidebar").classList.contains("open")){this.setSidebarOpen(!1);return}if(!this.vpadEditMode){if(this.waitingInitialTap){this.beginOpeningDemoAfterInitialTap();return}this.attractDemo.active&&this.audio.unlock().then(()=>this.openCharSelectFromAttract())}}}),this.el("play-p1-select").addEventListener("change",p=>{this.p1FighterId=p.target.value,this.el("p1-fighter-select").value=this.p1FighterId,this.enterPlayMode(!0)}),this.el("play-p1-mode-select").addEventListener("change",p=>{this.p1CpuEnabled=p.target.value==="cpu",!this.p1CpuEnabled&&!this.moveTester.isAutoRunning&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1)}),this.el("play-p2-select").addEventListener("change",p=>{this.p2FighterId=p.target.value,this.el("p2-fighter-select").value=this.p2FighterId,this.enterPlayMode(!0)}),this.el("play-diff-select").addEventListener("change",p=>{this.cpuDifficulty=p.target.value,this.combat.setDifficulty(this.cpuDifficulty),this.input.setLocal2P(this.cpuDifficulty==="human")}),this.el("play-timer-select").addEventListener("change",p=>{const g=Number(p.target.value);this.combat.setRoundTimeLimit(Number.isFinite(g)?g:30)}),this.el("play-ring-size-select").addEventListener("change",p=>{const g=p.target.value,f=ti.find(y=>y.id===this.stageRingId);this.combat.setRingSizeMode(g,(f==null?void 0:f.ringIds)!==null);const M=g==="8"?1:g==="12"?1.5:g==="16"?2:2.5;this.viewer.setStageRingScale(M)}),this.el("play-ring-select").addEventListener("change",p=>{this.stageRingId=p.target.value,this.el("stage-ring-select").value=this.stageRingId;const g=ti.find(f=>f.id===this.stageRingId);if(g){this.selectedBgmSlot=g.bgmSlot;const f=this.el("play-bgm-select");Array.from(f.options).some(M=>Number(M.value)===g.bgmSlot)&&(f.value=String(g.bgmSlot))}this.enterPlayMode(!0)});const n=(p,g=!0)=>{this.viewer.setQualityPreset(p),this.el("play-quality-select").value=p,this.el("app-layout").classList.toggle("low-gpu-mode",p==="low"||p==="ultra");const f=p==="high"?2:p==="balanced"?1.5:1,M=this.el("dpr-cap");if(Array.from(M.options).some(y=>Number(y.value)===f)&&(M.value=String(f)),g)try{window.localStorage.setItem(Vh,p)}catch{}};this.el("play-quality-select").addEventListener("change",p=>{const g=p.target.value;n(g,!0)});try{const p=window.localStorage.getItem(Vh);(p==="high"||p==="balanced"||p==="low"||p==="ultra")&&n(p,!1)}catch{}this.el("chk-play-sfx").addEventListener("change",p=>{this.playSfxEnabled=p.target.checked,this.updateAudioPillUi()}),this.el("chk-play-bgm").addEventListener("change",p=>{this.playBgmEnabled=p.target.checked,this.audio.unlock().then(()=>{this.bgm.setEnabled(this.playBgmEnabled&&this.isPlayMode,this.audio.getContext()),this.playBgmEnabled&&this.isPlayMode&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-bgm-select").addEventListener("change",p=>{this.selectedBgmSlot=Number(p.target.value)||10,this.audio.unlock().then(()=>{this.playBgmEnabled&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-vol-slider").addEventListener("input",p=>{const g=Number(p.target.value);this.el("play-vol-val").textContent=`${g}%`,this.audio.setVolume(g/100)}),this.el("play-bgm-vol-slider").addEventListener("input",p=>{const g=Number(p.target.value);this.el("play-bgm-vol-val").textContent=`${g}%`,this.bgm.setVolume(g/100)});const a="vf1_stage_voffset_pct",r=(p,g=!0)=>{const f=Math.max(-30,Math.min(35,Math.round(p)));this.el("viewport-wrap").style.setProperty("--stage-y-pct",String(f));const M=this.el("viewport-wrap").classList.contains("portrait-43");if(this.viewer.setStageVerticalOffset(M&&f<0?0:f),this.el("play-stage-y-slider").value=String(f),this.el("play-stage-y-val").textContent=`${f>0?"+":""}${f}%`,g)try{localStorage.setItem(a,String(f))}catch{}};let o=0;try{const p=localStorage.getItem(a);p!==null&&Number.isFinite(Number(p))&&(o=Number(p))}catch{}r(o,!1),this.el("play-stage-y-slider").addEventListener("input",p=>{r(Number(p.target.value))}),this.el("btn-stage-y-down").addEventListener("click",()=>{const p=Number(this.el("play-stage-y-slider").value)||0;r(p-2)}),this.el("btn-stage-y-up").addEventListener("click",()=>{const p=Number(this.el("play-stage-y-slider").value)||0;r(p+2)}),this.el("btn-stage-y-reset").addEventListener("click",()=>{r(0)}),this.el("btn-test-sfx").addEventListener("click",()=>{this.audio.unlock().then(p=>{p&&(this.playCombatSfx({kind:"victory",fighterId:this.p1FighterId}),this.startPlayBgmIfReady()),this.updateAudioPillUi()})}),this.el("btn-audio-pill").addEventListener("click",p=>{p.stopPropagation(),this.audio.isRunning()&&!this.audioUserMuted&&(this.playSfxEnabled||this.playBgmEnabled)?(this.audioUserMuted=!0,this.playSfxEnabled=!1,this.playBgmEnabled=!1,this.el("chk-play-sfx").checked=!1,this.el("chk-play-bgm").checked=!1,this.bgm.setEnabled(!1,this.audio.getContext()),this.updateAudioPillUi()):(this.audioUserMuted=!1,this.playSfxEnabled=!0,this.playBgmEnabled=!0,this.el("chk-play-sfx").checked=!0,this.el("chk-play-bgm").checked=!0,this.audio.unlock().then(f=>{f&&(this.bgm.setEnabled(!0,this.audio.getContext()),this.startPlayBgmIfReady(),this.playCombatSfx({kind:"roundGo"})),this.updateAudioPillUi()}))}),(v=document.getElementById("btn-hud-pause"))==null||v.addEventListener("click",p=>{p.stopPropagation(),this.togglePauseState()}),this.input.onPauseShortcut(()=>{!this.isPlayMode||this.attractDemo.active||this.combat.phase!=="match_end"&&this.togglePauseState()}),this.input.onGamepadAnyPress(()=>{this.audioUserMuted||this.audio.unlock().then(p=>{p&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.attractDemo.active&&this.openCharSelectFromAttract()}),this.input.onGamepadChange((p,g)=>{this.connectedGamepadCount=p,this.connectedGamepadLabel=g,this.updatePlayBottomHint()}),this.el("chk-touch-pad").addEventListener("change",p=>{this.showTouchPad=p.target.checked;try{window.localStorage.setItem(Wh,this.showTouchPad?"1":"0")}catch{}this.el("virtual-pad").classList.toggle("visible",this.showTouchPad),this.el("btn-vpad-quick-edit").classList.toggle("visible",this.showTouchPad),!this.showTouchPad&&this.vpadEditMode&&this.setVPadEditMode(!1),this.updatePlayBottomHint()}),this.el("chk-play-move-hud").addEventListener("change",p=>{this.showMoveAndInputHud=p.target.checked,this.showInputMonitor=this.showMoveAndInputHud;try{window.localStorage.setItem(Yh,this.showMoveAndInputHud?"1":"0")}catch{}this.el("chk-input-hud").checked=this.showInputMonitor,this.el("viewport-wrap").classList.toggle("hide-move-hud",!this.showMoveAndInputHud),this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor),this.updatePlayBottomHint()}),this.el("chk-play-30fps").addEventListener("change",p=>{const g=p.target.checked?30:0;this.el("fps-cap").value=String(g),this.viewer.updateOptions({fpsCap:g})}),this.el("chk-spectate-mode").addEventListener("change",p=>{const g=p.target.checked;this.spectateMode=g,this.spectateNextTimer=0,g?((this.cpuDifficulty==="human"||this.cpuDifficulty.startsWith("debug_"))&&(this.cpuDifficulty="normal",this.el("play-diff-select").value="normal",this.input.setLocal2P(!1)),this.p1CpuEnabled=!0,this.el("play-p1-mode-select").value="cpu",this.startRandomSpectateBout()):(this.input.resetExternalPadState(),this.wasAutoTesting=!1)}),this.input.onRematchShortcut(()=>{this.isPlayMode&&this.combat.phase==="match_end"&&this.combat.resetMatch()});const l=()=>{if(!this.audioUserMuted){if(this.audio.isRunning()){window.removeEventListener("pointerdown",l,!0),window.removeEventListener("keydown",l,!0),window.removeEventListener("touchstart",l,!0),window.removeEventListener("click",l,!0);return}this.audio.unlock().then(p=>{p&&!this.audioUserMuted&&(this.startPlayBgmIfReady(),window.removeEventListener("pointerdown",l,!0),window.removeEventListener("keydown",l,!0),window.removeEventListener("touchstart",l,!0),window.removeEventListener("click",l,!0)),this.updateAudioPillUi()})}};window.addEventListener("pointerdown",l,!0),window.addEventListener("keydown",l,!0),window.addEventListener("touchstart",l,!0),window.addEventListener("click",l,!0),this.audio.onStatusChange(()=>{this.startPlayBgmIfReady(),this.updateAudioPillUi()}),window.__vf1AudioDebug=()=>({state:this.audio.getState(),running:this.audio.isRunning(),voicesPlayed:this.audio.getVoicesPlayed(),volume:this.audio.getVolume(),sfxEnabled:this.playSfxEnabled,bgmPlaying:this.bgm.isPlaying(),bgmSlot:this.bgm.getCurrentSlotId(),bgmNotes:this.bgm.getNotesTriggered(),bgmTracks:this.bgm.tracks.length}),this.moveTester.onStatusChange=()=>{(window.innerWidth<=820||this.el("app-layout").classList.contains("landscape-43"))&&!this.el("sidebar").classList.contains("open")||this.renderMoveTesterList()},this.el("chk-input-hud").addEventListener("change",p=>{this.showInputMonitor=p.target.checked,this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor)}),this.el("btn-mt-run-all").addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runAll(this.combat))}),this.el("btn-mt-stop").addEventListener("click",()=>{this.moveTester.stopAuto(),this.input.resetExternalPadState(),this.wasAutoTesting=!1}),this.viewer.onCombatStep(()=>{if(!this.isPlayMode)return null;if(this.input.pollGamepadSystem(),this.charSelectActive){if(this.charSelectConfirmed){if(this.charSelectConfirmFrames++,this.charSelectConfirmFrames>=45)return this.finishCharSelectIntoArcade(),null}else{if(this.pollCharSelectGamepad(),!this.vpadEditMode&&this.charSelectPadCooldown===0){const W=this.input.sampleP1(!0);W.forward?(this.charSelectPadCooldown=14,this.selectCharCursor((this.charSelectIdx+1)%Oi.length)):W.back&&(this.charSelectPadCooldown=14,this.selectCharCursor((this.charSelectIdx+Oi.length-1)%Oi.length))}this.charSelectTimerFrames>0?this.charSelectTimerFrames--:this.confirmCharSelect()}const S=Math.ceil(this.charSelectTimerFrames/60);this.drawCharSelectRomCanvas(S),this.syncCharSelectHeadWindowOffset(),this.combat.p1.state=this.charSelectConfirmed?"victory":"char_select",this.combat.p1.stateFrame++;const T=this.viewer.getRigs();let b=0,x=1.46,R=0;T.p1&&(T.p1.root.updateMatrixWorld(!0),T.p1.joints.head.getWorldPosition(this.tmpHeadPos),b=this.tmpHeadPos.x,x=this.tmpHeadPos.y,R=this.tmpHeadPos.z);const D=Gh[this.charSelectIdx]??Gh[0],L=Math.max(1.32,D.z*1.48),H=D.yawOffset*.85;return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!0,customCamera:{pos:[b+Math.sin(H)*L,x+.14,R+Math.cos(H)*L],look:[b,x+.11,R],fov:40,hardCut:!0}}}if(this.attractDemo.active){if(this.waitingInitialTap)return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:{pos:[2,1,9],look:[0,1,0],fov:44,hardCut:!0}};if(this.isPaused)return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:null};const S=this.attractDemo.step();if(!S)return null;this.lastAttractAct=S.act,S.restartOpeningBgm&&(this.openingBgmPlayedThisCycle=!1,this.startOpeningAttractBgm()),S.sceneSwap&&this.romSet&&this.catalog&&this.loadAttractScene(S.sceneSwap),this.renderAttractUi(S.ui);for(const T of S.sfxEvents)this.playCombatSfx(T);if(S.act==="title_logo")return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!0,customCamera:null};if(S.act==="demo_bout"){this.bgm.isPlaying()&&this.bgm.stop();const T=this.viewer.getRigs();this.combat.replayEnabled=!1;const b=this.combat.computeAttractP1Input();this.combat.step(b,null,T.p1,T.p2),this.combat.consumeSparks();for(const x of this.combat.consumeSfx())this.playCombatSfx(x);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.combat.getRenderFrame()}if(S.pairPoses){const T=(b,x)=>{b.fighterId=x.fighterId,b.x=x.x,b.y=x.y,b.z=x.z,b.vx=x.vx,b.vy=x.vy,b.vz=x.vz,b.facingYaw=x.facingYaw,b.state=x.state,b.stateFrame=x.stateFrame,b.moveId=x.moveId,b.moveFrame=x.moveFrame,b.hitstunLow=x.hitstunLow,b.postThrowDown=!!x.postThrowDown,b.airLandBounce=!!x.airLandBounce,b.throwAttackerId=x.throwAttackerId,b.activeThrowSlot=x.activeThrowSlot,b.victoryVariant=x.victoryVariant??0,b.directRomMotion=x.directRomMotion,b.hatKnockedOff=!!x.hatKnockedOff,b.hatKnockImpulse=x.hatKnockImpulse??null};T(this.combat.p1,S.pairPoses.p1),T(this.combat.p2,S.pairPoses.p2)}return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:S.camera}}this.arcadeModeActive&&this.combat.phase==="match_end"?this.combat.p1.wins>=this.combat.p2.wins&&this.arcadeStageIdx<sr.length-1&&(this.arcadeAdvanceTimer++,this.arcadeAdvanceTimer>=200&&(this.arcadeAdvanceTimer=0,this.startArcadeStage(this.arcadeStageIdx+1))):this.arcadeAdvanceTimer=0,this.spectateMode&&this.combat.phase==="match_end"?(this.spectateNextTimer++,this.spectateNextTimer>=210&&(this.spectateNextTimer=0,this.startRandomSpectateBout())):this.spectateNextTimer=0;const p=this.viewer.getRigs(),g=this.combat.p2.x>=this.combat.p1.x,f=this.combat.phase==="fighting",M=f?this.moveTester.produceAutoInput(this.combat):null,y=f&&!M&&(this.p1CpuEnabled||this.spectateMode)?this.combat.computeAttractP1Input():null,_=M||y?null:this.input.sampleP1(g),P=M??y??_,A=f&&this.cpuDifficulty==="human"&&!M?this.input.sampleP2(!g):null;if(M||y?(this.input.renderExternalPadState(P,g),this.wasAutoTesting=!0):this.wasAutoTesting&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1),this.isPaused)return this.combat.getRenderFrame();this.combat.replayEnabled=!this.moveTester.isAutoRunning,this.combat.step(P,A,p.p1,p.p2),this.moveTester.observeAfterStep(this.combat.p1,_,this.combat.p2),this.combat.consumeSparks();for(const S of this.combat.consumeSfx())this.playCombatSfx(S);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.renderInputMonitorHud(P,g),this.combat.getRenderFrame()}),this.el("btn-mobile-menu").addEventListener("click",p=>{p.stopPropagation(),this.setSidebarOpen(!this.el("sidebar").classList.contains("open"))}),this.el("sidebar-backdrop").addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.setSidebarOpen(!1)});const c=this.el("file-input");this.el("btn-pick-file").addEventListener("click",()=>c.click()),this.el("btn-open-rom").addEventListener("click",()=>c.click()),this.el("btn-open-rom-2").addEventListener("click",()=>c.click()),this.el("btn-retry-dev").addEventListener("click",()=>this.tryAutoLoadDevRom()),this.el("btn-clear-rom-cache").addEventListener("click",async()=>{await ql(),this.romCachedInBrowser=!1,this.bgm.stop(),this.populateRomInspector(),this.el("load-status").textContent="ブラウザ保存済み ROM キャッシュを削除しました。新しい ROM ZIP をドラッグ＆ドロップまたは選択してください。",this.el("drop-overlay").classList.remove("hidden")}),c.addEventListener("change",async()=>{var g;const p=(g=c.files)==null?void 0:g[0];p&&await this.loadFromBlob(p,p.name),c.value=""});const u=this.el("drop-card");window.addEventListener("dragover",p=>{p.preventDefault(),u.classList.add("dragover")}),window.addEventListener("dragleave",()=>{u.classList.remove("dragover")}),window.addEventListener("drop",async p=>{var f,M;p.preventDefault(),u.classList.remove("dragover");const g=(M=(f=p.dataTransfer)==null?void 0:f.files)==null?void 0:M[0];g&&await this.loadFromBlob(g,g.name)}),this.el("btn-mode-versus").addEventListener("click",()=>{this.arenaVersus=!0,this.el("btn-mode-versus").className="btn active-pose",this.el("btn-mode-solo").className="btn secondary",this.el("p2-fighter-wrap").style.display="flex",this.rebuildArena(!0)}),this.el("btn-mode-solo").addEventListener("click",()=>{this.arenaVersus=!1,this.el("btn-mode-solo").className="btn active-pose",this.el("btn-mode-versus").className="btn secondary",this.el("p2-fighter-wrap").style.display="none",this.rebuildArena(!0)}),this.el("p1-fighter-select").addEventListener("change",p=>{this.p1FighterId=p.target.value,this.el("play-p1-select").value=this.p1FighterId,this.rebuildArena(!1)}),this.el("p2-fighter-select").addEventListener("change",p=>{this.p2FighterId=p.target.value,this.el("play-p2-select").value=this.p2FighterId,this.rebuildArena(!1)}),this.el("stage-ring-select").addEventListener("change",p=>{this.stageRingId=p.target.value,this.el("play-ring-select").value=this.stageRingId,this.rebuildArena(!1)}),document.querySelectorAll("[data-pose]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.pose;if(this.p1Pose=g,this.p2Pose=g==="punch"||g==="kick"?"guard":g,this.viewer.setCustomArenaMotion(null),this.viewer.setPoses(this.p1Pose,this.p2Pose),document.querySelectorAll("[data-pose]").forEach(f=>{f.className=f===p?"btn btn-sm active-pose":"btn btn-sm secondary"}),(g==="punch"||g==="kick")&&this.romSet&&this.pcmCatalog){const f=this.romSet.multiPcmBanks[1],M=this.pcmCatalog.byChip[1];if(f&&M&&M.length>6){const y=g==="punch"?M[3]:M[5];this.audio.unlock().then(_=>{_&&this.audio.triggerOneShot(f.data,y,32e3)})}}})});const h=(p,g)=>{if(!this.motionCatalog)return;const M=(p===1?this.motionCatalog.bank1:this.motionCatalog.bank2).get(g);M&&(this.p1Pose="stance",this.viewer.setCustomArenaMotion(M),this.el("rom-motion-bank").value=String(p),this.el("rom-motion-id").value=String(g))};this.el("rom-motion-preset").addEventListener("change",p=>{const[g,f]=p.target.value.split(":");h(Number(g)===2?2:1,Number(f))});const d=p=>{if(!this.motionCatalog)return;const g=Number(this.el("rom-motion-bank").value)===2?2:1,f=g===1?this.motionCatalog.bank1:this.motionCatalog.bank2,M=Array.from(f.keys()).sort((A,S)=>A-S);if(M.length===0)return;const y=Number(this.el("rom-motion-id").value)||0,_=M.indexOf(y),P=_>=0?(_+p+M.length)%M.length:0;h(g,M[P])};this.el("btn-motion-prev").addEventListener("click",()=>d(-1)),this.el("btn-motion-next").addEventListener("click",()=>d(1)),this.el("rom-motion-id").addEventListener("change",p=>{const g=Number(this.el("rom-motion-bank").value)===2?2:1;h(g,Number(p.target.value)||0)}),this.el("rom-motion-bank").addEventListener("change",()=>{const p=Number(this.el("rom-motion-bank").value)===2?2:1;h(p,p===1?18:1)}),this.el("btn-reset-arena-cam").addEventListener("click",()=>this.viewer.resetCameraView()),this.el("pcm-chip-select").addEventListener("change",p=>{this.selectedPcmChip=Number(p.target.value),this.selectedSampleIdx=0,this.rebuildPcmList(),this.previewSelectedSample(!1)}),this.el("btn-pcm-play").addEventListener("click",()=>this.previewSelectedSample(!0)),this.el("btn-pcm-stop").addEventListener("click",()=>this.audio.stop()),this.el("chk-pcm-loop").addEventListener("change",p=>{this.pcmLoop=p.target.checked}),this.el("pcm-rate").addEventListener("change",p=>{this.pcmSampleRate=Number(p.target.value),this.previewSelectedSample(!0)}),this.el("pcm-pitch").addEventListener("input",p=>{this.pcmPitch=Number(p.target.value),this.el("pcm-pitch-val").textContent=`${this.pcmPitch>0?"+":""}${this.pcmPitch} st`}),this.el("bank-select").addEventListener("change",p=>{this.stopMorph(),this.selectedBank=Number(p.target.value),this.selectedObjIdx=0,this.rebuildObjectList(),this.selectObject(this.selectedBank,0,!0)}),this.el("btn-prev-obj").addEventListener("click",()=>this.stepObject(-1)),this.el("btn-next-obj").addEventListener("click",()=>this.stepObject(1)),this.el("obj-index-input").addEventListener("change",p=>{this.stopMorph();const g=Math.max(0,Number(p.target.value)||0);this.selectObject(this.selectedBank,g,!0)}),this.el("min-polys-slider").addEventListener("input",p=>{this.minPolysFilter=Number(p.target.value),this.el("filter-val").textContent=String(this.minPolysFilter),this.rebuildObjectList()}),this.el("btn-morph-play").addEventListener("click",()=>{this.morphPlaying=!this.morphPlaying,this.updateMorphUi()}),this.el("morph-slider").addEventListener("input",p=>{if(!this.activeMorphSeq)return;this.morphPlaying=!1;const g=Number(p.target.value);this.morphFrameFloat=g,this.selectObject(this.activeMorphSeq.bankIndex,this.activeMorphSeq.startObjectIndex+g,!1),this.updateMorphUi()}),this.el("shading-mode").addEventListener("change",p=>{this.viewer.updateOptions({shadingMode:p.target.value})}),this.el("palette-select").addEventListener("change",p=>{const g=p.target.value,f=cs.find(M=>M.id===g);f&&(this.selectedPalette=f,this.viewer.applyPalette(f,"p1"),this.el("tab-browse").classList.contains("active")&&this.selectObject(this.selectedBank,this.selectedObjIdx,!1))}),this.el("fps-cap").addEventListener("change",p=>{const g=Number(p.target.value)===30?30:0;this.el("chk-play-30fps").checked=g===30,this.viewer.updateOptions({fpsCap:g})}),this.el("axis-orient").addEventListener("change",p=>{this.viewer.updateOptions({orientation:p.target.value}),this.viewer.resetCameraView()}),this.el("dpr-cap").addEventListener("change",p=>{this.viewer.updateOptions({dprCap:Number(p.target.value)})}),this.el("chk-rotate").addEventListener("change",p=>this.viewer.updateOptions({autoRotate:p.target.checked})),this.el("chk-shadow").addEventListener("change",p=>this.viewer.updateOptions({showShadow:p.target.checked})),this.el("chk-wire").addEventListener("change",p=>this.viewer.updateOptions({wireframe:p.target.checked})),this.el("chk-normals").addEventListener("change",p=>this.viewer.updateOptions({showNormals:p.target.checked})),this.el("chk-double").addEventListener("change",p=>this.viewer.updateOptions({doubleSided:p.target.checked})),this.el("chk-grid").addEventListener("change",p=>this.viewer.updateOptions({showGrid:p.target.checked}));const m=()=>{const p=Number(this.el("light-az").value),g=Number(this.el("light-el").value);this.el("light-az-val").textContent=`${p}°`,this.el("light-el-val").textContent=`${g}°`,this.viewer.setLightAngle(p,g)};this.el("light-az").addEventListener("input",m),this.el("light-el").addEventListener("input",m),this.el("btn-reset-cam").addEventListener("click",()=>this.viewer.resetCameraView()),window.addEventListener("keydown",p=>{p.target instanceof HTMLInputElement||p.target instanceof HTMLSelectElement||this.el("tab-browse").classList.contains("active")&&(p.key==="ArrowRight"?this.stepObject(1):p.key==="ArrowLeft"?this.stepObject(-1):p.key===" "&&this.activeMorphSeq&&(p.preventDefault(),this.morphPlaying=!this.morphPlaying,this.updateMorphUi()))}),this.viewer.onTelemetry(p=>{const g=this.el("hud-fps");g.textContent=`${p.fps.toFixed(1)} FPS`,g.classList.toggle("warn",p.fps<28),this.el("hud-framems").textContent=`${p.frameMs.toFixed(1)}ms`,this.el("hud-tris").textContent=`${p.triangles.toLocaleString()} tris`,this.el("hud-dpr").textContent=`${p.dpr.toFixed(1)}x`}),this.viewer.onMorphTick(p=>{if(!this.morphPlaying||!this.activeMorphSeq)return;this.morphFrameFloat=(this.morphFrameFloat+p*this.morphFps)%this.activeMorphSeq.length;const g=Math.floor(this.morphFrameFloat),f=this.activeMorphSeq.startObjectIndex+g;f!==this.selectedObjIdx&&this.selectObject(this.activeMorphSeq.bankIndex,f,!1),this.el("morph-slider").value=String(g),this.el("morph-frame-label").textContent=`${g+1} / ${this.activeMorphSeq.length}`})}async tryAutoLoadDevRom(){const t=this.el("load-status"),e=await fu();if(e)try{this.romCachedInBrowser=!0,this.ingestRomBuffer(e.buffer,e.name);return}catch{await ql(),this.romCachedInBrowser=!1}{this.el("drop-overlay").classList.remove("hidden"),t.textContent="初回のみお手持ちの VF1 ROM ZIP をドラッグ＆ドロップまたは選択してください（ブラウザ内に自動保存され、次回から自動起動します）。";return}}async loadFromBlob(t,e){const i=this.el("load-status");this.el("drop-overlay").classList.remove("hidden"),i.textContent=`解凍・解析中: ${e} (${(t.size/1024/1024).toFixed(2)} MB)...`;try{const n=await t.arrayBuffer();this.ingestRomBuffer(n,e);const a=await mu(e,n);this.romCachedInBrowser=a,this.populateRomInspector()}catch(n){i.textContent=`読込エラー: ${n instanceof Error?n.message:String(n)}`}}ingestRomBuffer(t,e){const i=du(t,e),n=Ev(i.polyBanks),a=Tv(i.multiPcmBanks),r=Bv(i);this.romSet=i,this.catalog=n,this.pcmCatalog=a,this.motionCatalog=r,this.bgm.loadFromRom(i,a);const o=this.el("play-bgm-select");o.innerHTML="";for(const u of this.bgm.tracks){const h=document.createElement("option");h.value=String(u.slotId),h.textContent=u.label,o.appendChild(h)}if(this.bgm.tracks.length>0){const u=ti.find(d=>d.id===this.stageRingId)??ti[0],h=this.bgm.tracks.find(d=>d.slotId===u.bgmSlot);this.selectedBgmSlot=h?h.slotId:this.bgm.tracks[0].slotId,o.value=String(this.selectedBgmSlot)}this.viewer.setTgpSinLut(i.tgpSinLut),this.viewer.setMotionCatalog(r),this.combat.setMotionCatalog(r),this.viewer.setLightAngle(35,52),this.el("drop-overlay").classList.add("hidden"),this.el("rom-badge").textContent=`${n.objects.length.toLocaleString()} MESH · ${r.totalDecoded} MOT`;const l=this.el("bank-select");l.innerHTML="";for(const u of i.polyBanks){const h=document.createElement("option");h.value=String(u.bankIndex),h.textContent=`${u.label} (${n.byBank[u.bankIndex].length})`,l.appendChild(h)}this.romTitleLogoUrl=j1(i);const c=document.getElementById("attract-rom-logo-img");c&&this.romTitleLogoUrl&&(c.src=this.romTitleLogoUrl),this.romFont=Vl.create(i),this.romFont&&(this.romFont.drawToCanvas(this.el("attract-press-start-canvas"),["PRESS START"],"yellow"),this.romFont.drawToCanvas(this.el("attract-demo-canvas"),["DEMO PLAY"],"yellow"),this.romFont.drawToCanvas(this.el("hud-replay-canvas"),["REPLAY"],"yellow")),this.charSelectRenderer=Kl.create(i),this.populateRomInspector(),this.rebuildObjectList(),this.rebuildPcmList(),this.previewSelectedSample(!1),this.applyViewportAspectLayout(),this.startAttractDemo(!0)}shortFighterName(t){const e=t.toLowerCase().replace(/-2p$/,""),i={akira:"AKIRA",pai:"PAI",lau:"LAU",wolf:"WOLF",jeffry:"JEFFRY",kage:"KAGE",sarah:"SARAH",jacky:"JACKY",dural:"DURAL"};return i[e]?i[e]:(t.replace(/^\[[^\]]+\]\s*/,"").replace(/\s*\([^)]*\)/g,"").trim().split(/\s+/)[0]||"AKIRA").toUpperCase()}enterPlayMode(t){var h,d;if(!this.romSet||!this.catalog)return;this.isPlayMode=!0,this.arenaVersus=!0,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("viewport-wrap").classList.add("playing"),this.input.setEnabled(!0),this.input.setLocal2P(this.cpuDifficulty==="human");const e=Ie.find(m=>m.id===this.p1FighterId)??Ie[0];let i=Ie.find(m=>m.id===this.p2FighterId)??Ie[8];if(i.id===e.id){const m=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,v=Ie.find(p=>p.id===m);v&&(i=v)}const n=this.getPalette(e.defaultPaletteId),a=i.id===e.id?this.getPalette("akira-2p"):this.getPalette(i.defaultPaletteId),r=ti.find(m=>m.id===this.stageRingId)??ti[0],o=this.viewer.displayFighterArena(this.romSet,this.catalog,e,n,i,a,r.ringIds,this.getPalette("vf1-arcade"),!1,r.id);this.combat.setRingBounds(r.ringIds!==null);const l=this.el("play-ring-size-select").value||"12",c=l==="8"?1:l==="12"?1.5:l==="16"?2:2.5;this.viewer.setStageRingScale(c),this.combat.setDifficulty(this.cpuDifficulty),t&&this.combat.resetMatch(this.shortFighterName(e.id),this.shortFighterName(i.id),e.id,i.id),this.el("cmd-list-title").textContent=`${this.shortFighterName(e.name)} — Command List`;const u=p1(e.id);this.el("play-cmd-list").innerHTML=u.map(([m,v])=>`<span class="ck">${m}</span><span class="cv">${v}</span>`).join(""),this.moveTester.fighterId!==e.id||this.moveTester.cases.length===0?this.moveTester.setFighter(e.id):this.moveTester.stopAuto(),this.viewer.setPlayMode(!0),this.el("hud-match-end-actions").classList.remove("visible"),this.lastHudKey="",this.renderArcadeHud(this.combat.getHudSnapshot()),this.startPlayBgmIfReady(),this.updateAudioPillUi(),this.el("play-kv").innerHTML=`
      <span class="k">Matchup</span><span class="v">${this.shortFighterName(e.name)} vs ${this.shortFighterName(i.name)}</span>
      <span class="k">ROM Motions</span><span class="v">${((h=this.motionCatalog)==null?void 0:h.totalDecoded)??0} AM2 Clips (43-ch ROM)</span>
      <span class="k">ROM Audio</span><span class="v">${this.bgm.tracks.length} 68k BGM + ${((d=this.pcmCatalog)==null?void 0:d.totalSamples)??0} MultiPCM</span>
      <span class="k">ROM Tris</span><span class="v">${o.totalTriangles.toLocaleString()} tris (${o.partCount} parts)</span>
      <span class="k">Ring Out</span><span class="v">${r.ringIds?"Active (8m×8m Edge)":"Off (No Ring)"}</span>
    `,this.updatePlayBottomHint()}setSidebarOpen(t){this.el("sidebar").classList.toggle("open",t),this.el("sidebar-backdrop").classList.toggle("visible",t),t&&this.renderMoveTesterList()}detectVPadOrientation(){return window.innerWidth>window.innerHeight?"landscape":"portrait"}applyViewportAspectLayout(){const t=window.innerWidth,e=window.innerHeight,i=e>t*1.05,n=t>e*1.1&&e<=600,a=i&&!this.fullScreenAspect,r=n&&!this.fullScreenAspect;this.el("viewport-wrap").classList.toggle("portrait-43",a),this.el("app-layout").classList.toggle("portrait-43",a),this.el("viewport-wrap").classList.toggle("landscape-43",r),this.el("app-layout").classList.toggle("landscape-43",r);const o=this.detectVPadOrientation();o!==this.vpadOrientation&&(this.vpadOrientation=o,this.vpadLayout=this.loadVPadLayout(o),this.applyVPadLayout());const l=Number(this.el("play-stage-y-slider").value)||0;this.el("viewport-wrap").style.setProperty("--stage-y-pct",String(l)),this.viewer.setStageVerticalOffset(a&&l<0?0:l),this.input.invalidatePadRects(),this.viewer.triggerResize(),requestAnimationFrame(()=>{this.viewer.triggerResize(),this.input.invalidatePadRects(),this.charSelectActive&&this.syncCharSelectHeadWindowOffset()})}updateArcadeDebugButtonLabel(){const t=this.attractDemo.active||this.charSelectActive||this.arcadeModeActive;this.el("btn-attract-demo").textContent=t?"🛠 デバッグモード":"🕹 アーケードモード"}startOpeningAttractBgm(){if(!this.playBgmEnabled||this.audioUserMuted)return;const t=this.audio.getContext();if(!t||t.state!=="running")return;const e=this.bgm.tracks.find(i=>i.slotId===19)??this.bgm.tracks.find(i=>i.slotId===6)??this.bgm.tracks[0];e&&(this.openingBgmPlayedThisCycle=!0,this.bgm.playTrack(e.slotId,t,!1))}startPlayBgmIfReady(){if(!this.isPlayMode||!this.playBgmEnabled||this.audioUserMuted)return;const t=this.audio.getContext();if(!(!t||t.state!=="running")){if(this.attractDemo.active){if(this.lastAttractAct==="demo_bout"){this.bgm.isPlaying()&&this.bgm.stop();return}!this.openingBgmPlayedThisCycle&&this.lastAttractAct==="v60_opening"&&this.startOpeningAttractBgm();return}if(this.charSelectActive){const e=this.bgm.tracks.find(i=>i.slotId===1)??this.bgm.tracks[0];e&&(!this.bgm.isPlaying()||this.bgm.getCurrentSlotId()!==e.slotId)&&this.bgm.playTrack(e.slotId,t);return}(!this.bgm.isPlaying()||this.bgm.getCurrentSlotId()!==this.selectedBgmSlot)&&this.bgm.playTrack(this.selectedBgmSlot,t)}}beginOpeningDemoAfterInitialTap(){this.audioUserMuted=!1;const t=this.waitingInitialTap;this.waitingInitialTap=!1,this.audio.unlock().then(e=>{e&&(this.bgm.setEnabled(this.playBgmEnabled,this.audio.getContext()),t&&this.attractDemo.active?(this.attractDemo.start(),this.lastAttractUiKey="",this.lastAttractAct="v60_opening",this.openingBgmPlayedThisCycle=!1,this.startOpeningAttractBgm()):this.attractDemo.active&&this.lastAttractAct!=="demo_bout"&&!this.openingBgmPlayedThisCycle?this.startOpeningAttractBgm():this.startPlayBgmIfReady()),this.updateAudioPillUi()})}startAttractDemo(t=!1){!this.romSet||!this.catalog||(this.isPaused&&this.togglePauseState(),this.charSelectActive=!1,this.charSelectConfirmed=!1,this.arcadeModeActive=!1,this.viewer.setCharSelectView(!1),this.el("char-select-overlay").classList.remove("visible"),this.el("hud-match-end-actions").classList.remove("visible"),(!this.isPlayMode||!this.viewer.getRigs().p1)&&this.enterPlayMode(!1),this.moveTester.stopAuto(),this.input.setEnabled(!1),this.attractSavedBgmSlot=this.selectedBgmSlot,this.attractDemo.start(),this.lastAttractUiKey="",this.lastAttractAct="v60_opening",this.openingBgmPlayedThisCycle=!1,this.waitingInitialTap=t&&!this.audio.isRunning()&&!this.audioUserMuted,this.el("viewport-wrap").classList.add("playing","attract-mode"),this.el("viewport-wrap").classList.remove("char-select-mode"),this.el("attract-overlay").classList.add("visible"),this.setSidebarOpen(!1),this.loadAttractScene({p1Id:"sarah",p2Id:"kage",stageRingId:"jacky",hideP2:!1,startDemoBout:!1}),this.viewer.setPlayMode(!0),this.updateArcadeDebugButtonLabel(),this.waitingInitialTap?this.bgm.stop():this.startOpeningAttractBgm(),this.updateAudioPillUi())}openCharSelectFromAttract(){if(!(!this.romSet||!this.catalog)){if(this.attractDemo.stop(),this.combat.p1.directRomMotion=void 0,this.combat.p2.directRomMotion=void 0,this.charSelectActive=!0,this.charSelectConfirmed=!1,this.charSelectConfirmFrames=0,this.charSelectTimerFrames=1200,this.charSelectLastDrawnKey="",this.arcadeModeActive=!1,this.charSelectPadCooldown=14,this.isPlayMode=!0,this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("hud-match-end-actions").classList.remove("visible"),this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("viewport-wrap").classList.add("playing","char-select-mode"),this.el("char-select-overlay").classList.add("visible"),this.input.setEnabled(!1),this.updateArcadeDebugButtonLabel(),this.playBgmEnabled&&!this.audioUserMuted){const t=this.audio.getContext();if(t&&t.state==="running"){const e=this.bgm.tracks.find(i=>i.slotId===1)??this.bgm.tracks[0];e&&this.bgm.playTrack(e.slotId,t)}}this.selectCharCursor(this.charSelectIdx,!1),this.drawCharSelectRomCanvas(20),requestAnimationFrame(()=>this.syncCharSelectHeadWindowOffset())}}drawCharSelectRomCanvas(t){if(!this.charSelectRenderer)return;const e=`${this.charSelectIdx}|${t}|${this.charSelectConfirmed?1:0}`;if(e===this.charSelectLastDrawnKey)return;this.charSelectLastDrawnKey=e;const i=document.getElementById("cs-fg-canvas"),n=i==null?void 0:i.getContext("2d");if(!i||!n)return;const a=this.charSelectRenderer.renderForeground(this.charSelectIdx,t,this.charSelectConfirmed);n.putImageData(new ImageData(new Uint8ClampedArray(a),na,Er),0,0)}syncCharSelectHeadWindowOffset(){var h,d,m;if(!this.charSelectActive)return;const t=this.el("viewport"),e=this.el("cs-fg-canvas"),i=t.getBoundingClientRect(),n=e.getBoundingClientRect();if(i.width<10||n.width<10)return;const a=n.left+n.width*((ir.x+ir.w*.5)/na),r=n.top+n.height*((ir.y+ir.h*.5)/Er),o=i.left+i.width*.5,l=i.top+i.height*.5,c=o-a,u=l-r;this.viewer.setCharSelectView(!0,(h=this.charSelectRenderer)==null?void 0:h.skyRgba,((d=this.charSelectRenderer)==null?void 0:d.skyWidth)??512,((m=this.charSelectRenderer)==null?void 0:m.skyHeight)??224,[c,u])}selectCharCursor(t,e=!0){const i=Oi.length;this.charSelectIdx=(t%i+i)%i;const n=Oi[this.charSelectIdx];if(this.charSelectLastDrawnKey="",e&&this.playCombatSfx({kind:"whoosh",fighterId:n,whooshTier:"light"}),this.romSet&&this.catalog){const a=Ie.find(r=>r.id===n)??Ie[0];this.viewer.displayFighterArena(this.romSet,this.catalog,a,this.getPalette(a.defaultPaletteId),null,this.getPalette(a.defaultPaletteId),null,this.getPalette("vf1-arcade"),!1,"none"),this.viewer.setPlayMode(!0),this.combat.p1.fighterId=a.id,this.combat.p1.x=0,this.combat.p1.y=0,this.combat.p1.z=0,this.combat.p1.facingYaw=0,this.combat.p1.state="idle",this.combat.p1.stateFrame=0,this.syncCharSelectHeadWindowOffset()}}pollCharSelectGamepad(){var e,i,n,a,r;if(this.charSelectPadCooldown>0){this.charSelectPadCooldown--;return}if(typeof navigator>"u"||!navigator.getGamepads)return;const t=navigator.getGamepads();for(let o=0;o<t.length;o++){const l=t[o];if(!l||!l.connected)continue;const c=l.axes[0]??0,u=c>.5||((e=l.buttons[15])==null?void 0:e.pressed),h=c<-.5||((i=l.buttons[14])==null?void 0:i.pressed);if(((n=l.buttons[0])==null?void 0:n.pressed)||((a=l.buttons[2])==null?void 0:a.pressed)||((r=l.buttons[9])==null?void 0:r.pressed)){this.charSelectPadCooldown=20,this.confirmCharSelect();return}if(u){this.charSelectPadCooldown=12,this.selectCharCursor(this.charSelectIdx+1);return}if(h){this.charSelectPadCooldown=12,this.selectCharCursor(this.charSelectIdx-1);return}}}confirmCharSelect(){if(this.charSelectConfirmed)return;this.charSelectConfirmed=!0,this.charSelectConfirmFrames=0,this.charSelectLastDrawnKey="";const t=Oi[this.charSelectIdx];this.playCombatSfx({kind:"roundGo",fighterId:t}),this.drawCharSelectRomCanvas(Math.ceil(this.charSelectTimerFrames/60))}finishCharSelectIntoArcade(){const t=Oi[this.charSelectIdx];this.charSelectActive=!1,this.charSelectConfirmed=!1,this.viewer.setCharSelectView(!1),this.el("char-select-overlay").classList.remove("visible"),this.el("viewport-wrap").classList.remove("char-select-mode"),this.startArcadeMode(t)}startArcadeMode(t){this.p1FighterId=t,this.el("play-p1-select").value=t,this.el("p1-fighter-select").value=t,this.p1CpuEnabled=!1,this.el("play-p1-mode-select").value="human",this.spectateMode=!1,this.el("chk-spectate-mode").checked=!1,this.arcadeModeActive=!0,this.arcadeStageIdx=0,this.arcadeAdvanceTimer=0,this.updateArcadeDebugButtonLabel(),this.startArcadeStage(0)}startArcadeStage(t){this.arcadeStageIdx=Math.max(0,Math.min(sr.length-1,t));const e=sr[this.arcadeStageIdx],i=e===this.p1FighterId?`${e}-2p`:e;this.p2FighterId=i,this.stageRingId=e;const n=ti.find(r=>r.id===e)??ti[0];this.selectedBgmSlot=n.bgmSlot,this.cpuDifficulty=this.arcadeStageIdx>=6?"hard":"normal",this.el("play-p2-select").value=i,this.el("p2-fighter-select").value=i,this.el("play-ring-select").value=e,this.el("stage-ring-select").value=e,this.el("play-diff-select").value=this.cpuDifficulty;const a=this.el("play-bgm-select");Array.from(a.options).some(r=>Number(r.value)===n.bgmSlot)&&(a.value=String(n.bgmSlot)),this.enterPlayMode(!0),this.startPlayBgmIfReady()}enterDebugMode(){this.attractDemo.stop(),this.charSelectActive=!1,this.charSelectConfirmed=!1,this.arcadeModeActive=!1,this.viewer.setCharSelectView(!1),this.combat.p1.directRomMotion=void 0,this.combat.p2.directRomMotion=void 0,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo","char-select-mode"),this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("char-select-overlay").classList.remove("visible"),this.selectedBgmSlot=this.attractSavedBgmSlot,this.updateArcadeDebugButtonLabel(),this.enterPlayMode(!0)}loadAttractScene(t){if(!this.romSet||!this.catalog)return;const e=Ie.find(o=>o.id===t.p1Id)??Ie[0],i=Ie.find(o=>o.id===t.p2Id)??Ie[7],n=ti.find(o=>o.id===t.stageRingId)??ti[0];this.viewer.displayFighterArena(this.romSet,this.catalog,e,this.getPalette(e.defaultPaletteId),i,this.getPalette(i.defaultPaletteId),n.ringIds,this.getPalette("vf1-arcade"),!1,n.id),this.viewer.setPlayMode(!0);const a=this.el("play-ring-size-select").value||"12",r=a==="8"?1:a==="12"?1.5:a==="16"?2:2.5;this.viewer.setStageRingScale(r),this.combat.setRingBounds(n.ringIds!==null),this.combat.setDifficulty("hard"),t.startDemoBout?(this.bgm.stop(),this.combat.resetMatch(this.shortFighterName(e.id),this.shortFighterName(i.id),e.id,i.id),this.combat.phase="fighting",this.combat.phaseFrame=0,this.combat.bannerTitle="",this.combat.bannerSub="",this.el("viewport-wrap").classList.remove("attract-solo")):this.el("viewport-wrap").classList.add("attract-solo")}renderAttractUi(t){const e=`${t.showTitle?1:0}|${t.showFullTitleLogo?1:0}|${t.profileName}|${t.showDemoBadge?1:0}`;if(e===this.lastAttractUiKey)return;this.lastAttractUiKey=e,this.el("attract-title-box").classList.toggle("visible",t.showTitle&&!t.showFullTitleLogo),this.el("attract-full-logo").classList.toggle("visible",t.showFullTitleLogo),this.el("attract-profile-box").classList.toggle("visible",t.profileName.length>0&&!t.showFullTitleLogo),t.profileName.length>0&&(this.el("attract-prof-name").textContent=t.profileName,this.el("attract-prof-style").textContent=t.profileStyle,this.el("attract-prof-country").textContent=t.profileCountry),this.el("attract-demo-badge").classList.toggle("visible",t.showDemoBadge)}exitPlayMode(){(this.attractDemo.active||this.charSelectActive||this.arcadeModeActive)&&(this.attractDemo.stop(),this.charSelectActive=!1,this.charSelectConfirmed=!1,this.arcadeModeActive=!1,this.viewer.setCharSelectView(!1),this.el("viewport-wrap").classList.remove("attract-mode","attract-solo","char-select-mode"),this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("char-select-overlay").classList.remove("visible"),this.updateArcadeDebugButtonLabel()),this.isPlayMode=!1,this.el("hud-match-end-actions").classList.remove("visible"),this.moveTester.stopAuto(),this.bgm.stop(),this.input.setEnabled(!1),this.el("viewport-wrap").classList.remove("playing"),this.el("app-layout").classList.remove("fullscreen-play"),this.el("hud-bottom").style.display="flex",this.viewer.setPlayMode(!1),this.viewer.triggerResize(),this.updateAudioPillUi()}togglePauseState(){this.isPaused=!this.isPaused,this.isPaused?this.bgm.pause():this.bgm.resume(this.audio.getContext());const t=document.getElementById("btn-hud-pause");t&&(t.textContent=this.isPaused?"▶":"⏸",t.classList.toggle("paused",this.isPaused),t.title=this.isPaused?"再開":"一時停止")}updatePlayBottomHint(){const t=this.el("hud-bottom");if(!this.showMoveAndInputHud||this.showTouchPad&&this.connectedGamepadCount===0){t.style.display="none";return}if(t.style.display="flex",this.connectedGamepadCount>0){const e=this.connectedGamepadCount>=2?`🎮 ${this.connectedGamepadLabel} x${this.connectedGamepadCount}`:`🎮 ${this.connectedGamepadLabel}`;t.textContent=`${e} · Stick/D-Pad: 移動 · X: P · Y/B: K · A/LB: G · RB: 投げ(P+G) · RT: P+K · LT: K+G · Start: ポーズ`;return}t.textContent=this.cpuDifficulty==="human"?"1P: WASD + J(P)/K(K)/L(G) · 投げ: J+L / U · 2P: Arrows + N/M/, · 投げ: N+, / .":"Move: A/D/W/S · P: J · K: K · G: L · 投げ: P+G (J+L / U) · ↖+K: サマーソルト · ダウン攻撃: ↑+P / ↓+P"}renderMoveTesterList(){const t=this.el("mt-list"),e=this.el("mt-summary"),i=this.moveTester.cases;let n=0,a=0,r=0;for(const l of i){const c=this.moveTester.results.get(l.id);(c==null?void 0:c.auto)==="pass"&&n++,(c==null?void 0:c.auto)==="fail"&&a++,c!=null&&c.manual&&r++}const o=a>0?` · NG:${a}`:"";e.textContent=`自動: ${n}/${i.length} PASS${o} · 手動: ${r}/${i.length} OK`,t.innerHTML="";for(const l of i){const c=this.moveTester.results.get(l.id)??{auto:"idle",manual:!1,detail:""},u=document.createElement("div");u.className=`mt-row${c.auto==="running"?" running":""}`;const h=document.createElement("div");h.className="mt-info";const d=document.createElement("div");d.className="mt-name",d.textContent=l.name;const m=document.createElement("div");m.className="mt-cmd",m.textContent=c.detail?`${l.command} · ${c.detail}`:l.command,h.append(d,m);const v=document.createElement("div");v.className="mt-badges";const p=document.createElement("span");p.className=`mt-pill ${c.auto}`,p.textContent=c.auto==="pass"?"自動✓":c.auto==="fail"?"自動NG":c.auto==="running"?"実行中":"自動-";const g=document.createElement("span");g.className=`mt-pill ${c.manual?"pass":"idle"}`,g.textContent=l.expectNoThrow?"仕様":c.manual?"手動✓":"手動-";const f=document.createElement("button");f.type="button",f.className="btn secondary btn-sm mt-run-btn",f.textContent="▶",f.title=`${l.name} を自動入力テスト`,f.addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runSingle(l.id,this.combat))}),v.append(p,g,f),u.append(h,v),t.appendChild(u)}}renderInputMonitorHud(t,e){const i=this.el("input-monitor-hud");if(!this.showInputMonitor){i.classList.add("hidden");return}i.classList.remove("hidden");const{arrow:n}=D1(t,e),a=t.p||t.pPressed,r=t.k||t.kPressed,o=t.g||t.gPressed,l=this.moveTester.isAutoRunning?"AUTO":this.p1CpuEnabled?"1P CPU":"MANUAL",c=this.moveTester.isAutoRunning?this.moveTester.activeAutoLabel:this.combat.p1.lastMoveLabel||this.combat.p1.state.toUpperCase(),u=`${l}|${n}|${a?1:0}${r?1:0}${o?1:0}|${c}`;if(u===this.lastInputHudKey)return;this.lastInputHudKey=u;const h=this.el("im-mode");h.textContent=l,h.className=`im-badge ${this.moveTester.isAutoRunning||this.p1CpuEnabled?"auto":"manual"}`,this.el("im-arrow").textContent=n,this.el("im-btn-p").classList.toggle("lit",a),this.el("im-btn-k").classList.toggle("lit",r),this.el("im-btn-g").classList.toggle("lit",o),this.el("im-move").textContent=c}startRandomSpectateBout(){const t=m=>{const v=m.replace(/-2p$/,"");return v.startsWith("akira")?"akira":v},e=Ie,i=e[Math.floor(Math.random()*e.length)],n=e.filter(m=>t(m.id)!==t(i.id)),a=n.length>0?n:e,r=a[Math.floor(Math.random()*a.length)],o=ti.filter(m=>m.ringIds!==null),l=o.length>0?o:ti,c=l.filter(m=>m.id!==this.stageRingId),u=c.length>0?c:l,h=u[Math.floor(Math.random()*u.length)];this.p1FighterId=i.id,this.p2FighterId=r.id,this.stageRingId=h.id,this.selectedBgmSlot=h.bgmSlot,this.el("play-p1-select").value=i.id,this.el("play-p2-select").value=r.id,this.el("p1-fighter-select").value=i.id,this.el("p2-fighter-select").value=r.id,this.el("play-ring-select").value=h.id,this.el("stage-ring-select").value=h.id;const d=this.el("play-bgm-select");Array.from(d.options).some(m=>Number(m.value)===h.bgmSlot)&&(d.value=String(h.bgmSlot)),this.p1CpuEnabled=!0,this.el("play-p1-mode-select").value="cpu",this.enterPlayMode(!0),this.startPlayBgmIfReady()}renderArcadeHud(t){const e=this.arcadeModeActive&&t.phase==="match_end"&&t.p1.wins<t.p2.wins,i=this.arcadeModeActive&&t.phase==="match_end"&&t.p1.wins>=t.p2.wins&&this.arcadeStageIdx<sr.length-1,n=t.phase==="match_end"&&!i&&!this.spectateMode&&!this.attractDemo.active&&!this.charSelectActive;this.el("hud-match-end-actions").classList.toggle("visible",n);const a=Math.max(0,Math.min(100,t.p1.hp/t.p1.maxHp*100)),r=Math.max(0,Math.min(100,t.p1.trailHp/t.p1.maxHp*100)),o=Math.max(0,Math.min(100,t.p2.hp/t.p2.maxHp*100)),l=Math.max(0,Math.min(100,t.p2.trailHp/t.p2.maxHp*100)),c=this.moveTester.isAutoRunning||!!t.timerUnlimited,u=[a.toFixed(1),r.toFixed(1),o.toFixed(1),l.toFixed(1),t.p1.wins,t.p2.wins,c?"INF":`${t.timerSec}:${t.timerCentis}`,t.roundNumber,t.bannerTitle,t.bannerSub,t.calloutP1,t.calloutP2,t.p1.lastMove,t.p2.lastMove,t.phase,t.isReplay?1:0,this.showMoveAndInputHud?1:0,this.arcadeModeActive?1:0,this.arcadeStageIdx,this.spectateMode?1:0].join("|");if(u===this.lastHudKey)return;this.lastHudKey=u,this.el("hud-p1-name").textContent=t.p1.name,this.el("hud-p2-name").textContent=t.p2.name;const h=this.el("hud-p1-fill");h.style.width=`${a}%`,h.classList.toggle("danger",a<25),this.el("hud-p1-trail").style.width=`${r}%`;const d=this.el("hud-p2-fill");d.style.width=`${o}%`,d.classList.toggle("danger",o<25),this.el("hud-p2-trail").style.width=`${l}%`,this.el("hud-p1-pip-0").classList.toggle("won",t.p1.wins>=1),this.el("hud-p1-pip-1").classList.toggle("won",t.p1.wins>=2),this.el("hud-p2-pip-0").classList.toggle("won",t.p2.wins>=1),this.el("hud-p2-pip-1").classList.toggle("won",t.p2.wins>=2);const m=this.el("hud-timer"),v=this.el("hud-timer-sec"),p=this.el("hud-timer-cs-wrap"),g=this.el("hud-timer-cs");c?(v.textContent="∞",p.style.display="none"):(v.textContent=String(t.timerSec).padStart(2,"0"),g.textContent=String(t.timerCentis).padStart(2,"0"),p.style.display=""),m.classList.toggle("low",!c&&t.timerSec<=9),this.el("hud-replay-badge").classList.toggle("visible",t.isReplay),this.el("hud-p1-move").textContent=this.showMoveAndInputHud?t.p1.lastMove:"",this.el("hud-p2-move").textContent=this.showMoveAndInputHud?t.p2.lastMove:"",this.el("hud-p1-callout").textContent=this.showMoveAndInputHud?t.calloutP1:"",this.el("hud-p2-callout").textContent=this.showMoveAndInputHud?t.calloutP2:"";const f=this.el("hud-banner"),M=e?"GAME OVER":t.bannerTitle||(t.phase==="match_end"?`${t.p1.wins>=t.p2.wins?t.p1.name:t.p2.name} WINS`:""),y=M.length>0&&!t.isReplay;if(f.classList.toggle("visible",y),y){const _=M,P=t.bannerSub?[_,t.bannerSub]:[_],A=this.el("hud-banner-canvas");this.romFont&&this.romFont.drawToCanvas(A,P,"yellow",8)?(A.style.display="block",this.el("hud-banner-title").style.display="none",this.el("hud-banner-sub").style.display="none"):(A.style.display="none",this.el("hud-banner-title").style.display="block",this.el("hud-banner-title").textContent=_,this.el("hud-banner-sub").style.display=t.bannerSub?"block":"none",this.el("hud-banner-sub").textContent=t.bannerSub)}}updateAudioPillUi(){const t=document.getElementById("btn-audio-pill"),e=this.audio.isRunning()&&!this.audioUserMuted&&(this.playSfxEnabled||this.playBgmEnabled);t&&(e?(t.textContent="🔊",t.title="音声 ON（タップで OFF）",t.className="audio-pill active"):(t.textContent="🔇",t.title=this.audioUserMuted?"音声 OFF（タップで ON）":"タップで音声・BGM を有効化",t.className="audio-pill locked"));const i=document.getElementById("tap-to-play-overlay");if(i){const n=!!this.romSet&&(this.waitingInitialTap||!this.audio.isRunning()&&!this.audioUserMuted);i.classList.toggle("visible",n)}}playCombatSfx(t){if(!this.playSfxEnabled||!this.romSet||!this.pcmCatalog)return;const e=(c,u=32e3,h=.85,d=0)=>{const m=this.romSet.multiPcmBanks[1],v=this.pcmCatalog.byChip[1];if(!m||!v||v.length===0)return;const p=v.find(g=>g.sampleIndex===c)??v[c%v.length];p&&this.audio.triggerOneShot(m.data,p,u,h,d)},i={akira:[213,214,216,212,215,217,216],"akira-2p":[213,214,216,212,215,217,216],lau:[226,225,222,223,224,223,223],jacky:[221,218,221,220,219,220,220],kage:[247,249,255,253,254,252,251],wolf:[210,207,208,209,211,209,209],dural:[null,null,null,null,null,null,null],sarah:[235,233,232,236,234,236,236],pai:[227,230,227,229,231,229,229],jeffry:[246,242,244,245,243,245,245]},n=24e3,a=16500,r=15750,o=(c,u,h=.78)=>{if(!c||u===void 0)return;const d=c.replace(/-2p$/,""),m=i[d];if(!m)return;const v=m[u];v!=null&&e(v,r,h,0)},l=c=>{const u=t.damage??(t.kind==="hitHeavy"?24:12),h=!!t.isKick,d=t.hitSfxIdx??0;if(c)e(23,n,1,0);else if(d===1)e(48,n,.96,0),e(53,n,.78,0);else if(d===2||d===3)e(50,n,.96,0),e(53,n,.78,0);else if(d===9)e(41,n,.94,0),e(43,n,.78,0);else if(d===10||d===6)e(39,n,.94,0);else if(d===4||d===5||d===8)e(20,n,.96,0);else{const m=u>=40?2:u>=20?1:0,v=h?18+m:21+m;e(v,n,m>=1?.96:.88,0)}t.defenderIsDural&&e(h?15:14,n,.82,0)};switch(t.kind){case"whoosh":{const c=t.whooshTier??"medium";e(c==="light"?1:c==="heavy"?3:2,n,c==="light"?.44:c==="heavy"?.76:.62,0),t.voiceRow!==void 0&&o(t.fighterId,t.voiceRow,.78);break}case"hitLight":l(!1);break;case"hitHeavy":l(!1);break;case"hitCounter":l(!0);break;case"guard":e(8,n,.88,0);break;case"throw":t.voiceRow!==void 0&&o(t.fighterId,t.voiceRow,.88),e(32,n,.55,0);break;case"throwSlam":t.fighterId==="dural"?e(29,n,1,0):(e(29,n,.98,0),e(30,n,.65,0));break;case"matLand":t.isOutside?e(7,n,.65,0):t.fighterId==="dural"?e(29,n,.55,0):e(30,n,.42,0);break;case"ko":t.fromThrow||e(30,n,1,0),e(165,n,.96,0),t.isExcellent&&window.setTimeout(()=>e(181,a,.95,0),750);break;case"ringOut":e(178,a,.98,0);break;case"timeOver":e(168,a,.96,0);break;case"roundStart":{const c=Math.max(1,Math.min(9,t.roundNumber??1));e(205,a,.9,0),window.setTimeout(()=>e(184+c,a,.9,0),420),window.setTimeout(()=>e(183,n,.92,0),820);break}case"roundGo":e(206,n,.98,0);break;case"victory":{const c=(t.fighterId??"akira").replace(/-2p$/,""),u=i[c]??i.akira,h=t.victoryVariant===1?3:t.victoryVariant===2?6:5,d=u[h];d!=null?(e(d,r,.98,0),window.setTimeout(()=>e(176,a,.92,0),1550)):e(176,a,.95,0);break}}}getPalette(t){return cs.find(e=>e.id===t)??cs[0]}rebuildArena(t){if(!this.romSet||!this.catalog)return;const e=Ie.find(c=>c.id===this.p1FighterId)??Ie[0];let i=this.arenaVersus?Ie.find(c=>c.id===this.p2FighterId)??Ie[1]:null;if(i&&i.id===e.id){const c=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,u=Ie.find(h=>h.id===c);u&&(i=u)}const n=this.getPalette(e.defaultPaletteId),a=i&&i.id===e.id?this.getPalette("akira-2p"):this.getPalette((i==null?void 0:i.defaultPaletteId)??"dural-chrome"),r=ti.find(c=>c.id===this.stageRingId)??ti[0],o=this.getPalette("vf1-arcade"),l=this.viewer.displayFighterArena(this.romSet,this.catalog,e,n,i,a,r.ringIds,o,t,r.id);this.el("arena-kv").innerHTML=`
      <span class="k">1P Fighter</span><span class="v">${e.name} (${l.p1Triangles.toLocaleString()} tris)</span>
      <span class="k">2P Fighter</span><span class="v">${i?`${i.name} (${l.p2Triangles.toLocaleString()} tris)`:"Solo Mode"}</span>
      <span class="k">Stage Ring</span><span class="v">${r.ringIds?`${l.stageTriangles.toLocaleString()} tris (Bank 0 #${r.ringIds.join("+#")})`:"Disabled"}</span>
      <span class="k">Total Scene</span><span class="v">${l.totalTriangles.toLocaleString()} tris (${l.partCount} ROM parts)</span>
      <span class="k">Hierarchy</span><span class="v">Pelvis → Torso → Head/Arms &amp; Legs</span>
    `,this.el("hud-bottom").textContent=i?`1v1 Arena: ${e.name} vs ${i.name} · ${l.totalTriangles.toLocaleString()} tris (Real ROM Meshes + Stage Ring)`:`Solo Fighter: ${e.name} · ${l.totalTriangles.toLocaleString()} tris (${l.partCount} ROM parts)`}rebuildPcmList(){if(!this.pcmCatalog)return;const t=this.pcmCatalog.byChip[this.selectedPcmChip]??[];this.el("pcm-count-label").textContent=`${t.length} samples`;const e=this.el("pcm-list");e.innerHTML="";for(let i=0;i<t.length;i++){const n=t[i],a=(n.sampleCount/this.pcmSampleRate*1e3).toFixed(0),r=document.createElement("button");r.className="obj-item",i===this.selectedSampleIdx&&r.classList.add("selected"),r.innerHTML=`
        <span>#${n.sampleIndex} ${n.isLooped?"⟳":"♪"}</span>
        <span class="dim">0x${n.startAddr.toString(16)} · ${a}ms (${n.is12Bit?"12b":"8b"})</span>
      `,r.addEventListener("click",()=>{this.selectedSampleIdx=i,e.querySelectorAll(".obj-item").forEach((o,l)=>{o.classList.toggle("selected",l===i)}),this.previewSelectedSample(!0)}),e.appendChild(r)}}previewSelectedSample(t){if(!this.romSet||!this.pcmCatalog)return;const e=this.romSet.multiPcmBanks[this.selectedPcmChip],i=this.pcmCatalog.byChip[this.selectedPcmChip];if(!e||!i||i.length===0)return;const n=i[Math.max(0,Math.min(this.selectedSampleIdx,i.length-1))],a=t?this.audio.playSample(e.data,n,this.pcmSampleRate,this.pcmLoop,this.pcmPitch):wr(e.data,n);this.drawWaveform(a,n);const r=(n.sampleCount/this.pcmSampleRate*1e3).toFixed(1);this.el("pcm-kv").innerHTML=`
      <span class="k">Chip / Slot</span><span class="v">MultiPCM #${n.chipIndex+1} — Sample #${n.sampleIndex}</span>
      <span class="k">ROM Offset</span><span class="v">0x${n.startAddr.toString(16).padStart(6,"0")} (${n.is12Bit?"12-bit":"8-bit signed"})</span>
      <span class="k">Length</span><span class="v">${n.sampleCount.toLocaleString()} samples (${r} ms)</span>
      <span class="k">Loop Point</span><span class="v">${n.loopPoint.toLocaleString()} (${n.isLooped?"Looped":"One-Shot"})</span>
      <span class="k">ADSR Env</span><span class="v">0x${n.envHex}</span>
    `}drawWaveform(t,e){const i=this.el("wave-canvas"),n=i.getContext("2d");if(!n)return;const a=i.width,r=i.height;n.fillStyle="#060a14",n.fillRect(0,0,a,r),n.strokeStyle="rgba(148, 163, 184, 0.25)",n.beginPath(),n.moveTo(0,r/2),n.lineTo(a,r/2),n.stroke();const o=Math.max(1,Math.floor(t.length/a));n.strokeStyle="#38bdf8",n.beginPath();for(let l=0;l<a;l++){const c=Math.floor(l/a*t.length);let u=1,h=-1;for(let v=0;v<o&&c+v<t.length;v++){const p=t[c+v];p<u&&(u=p),p>h&&(h=p)}const d=(.5-h*.45)*r,m=(.5-u*.45)*r;n.moveTo(l+.5,d),n.lineTo(l+.5,Math.max(m,d+1))}if(n.stroke(),e.isLooped&&e.sampleCount>0){const l=e.loopPoint/e.sampleCount*a;n.strokeStyle="#f59e0b",n.beginPath(),n.moveTo(l,0),n.lineTo(l,r),n.stroke()}}populateRomInspector(){if(!this.romSet||!this.catalog||!this.pcmCatalog)return;const t=this.romSet,e=this.catalog;this.el("rom-summary-kv").innerHTML=`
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
    `;const i=On(t.tgpSinLut,Math.PI/6),n=On(t.tgpSinLut,Math.PI/4),a=On(t.tgpSinLut,Math.PI/2),r=On(t.tgpSinLut,Math.PI*1.5);this.el("tgp-lut-kv").innerHTML=`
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
      `,r.addEventListener("click",()=>{this.stopMorph(),this.selectObject(a.bankIndex,a.objectIndex,!0)}),i.appendChild(r)}}applyPreset(t){if(this.catalog){if(this.stopMorph(),t.paletteId){const e=cs.find(i=>i.id===t.paletteId);e&&(this.selectedPalette=e,this.el("palette-select").value=e.id,this.viewer.applyPalette(e,"p1"))}t.orientation&&(this.el("axis-orient").value=t.orientation,this.viewer.updateOptions({orientation:t.orientation})),this.selectedBank=t.bank,this.el("bank-select").value=String(t.bank),this.minPolysFilter=0,this.el("min-polys-slider").value="0",this.el("filter-val").textContent="0",this.rebuildObjectList(),this.selectObject(t.bank,t.objectIndex,!0),t.playMorph&&this.activeMorphSeq&&(this.morphPlaying=!0,this.updateMorphUi())}}stepObject(t){if(!this.catalog)return;this.stopMorph();const e=this.catalog.byBank[this.selectedBank];if(!e||e.length===0)return;const i=(this.selectedObjIdx+t+e.length)%e.length;this.selectObject(this.selectedBank,i,!0)}selectObject(t,e,i){if(!this.romSet||!this.catalog)return;const n=this.catalog.byBank[t];if(!n||n.length===0)return;const a=Math.max(0,Math.min(e,n.length-1)),r=n[a];this.selectedBank=t,this.selectedObjIdx=a,this.el("obj-index-input").value=String(a),document.querySelectorAll("#obj-list .obj-item").forEach(c=>{c.classList.toggle("selected",Number(c.dataset.idx)===a)});const o=Mr(this.romSet.polyBanks[t],r,this.selectedPalette,{polyColorIndices:this.romSet.polyColorIndices,romPaletteRgb555:this.romSet.romPaletteRgb555,useTrueRomColors:this.selectedPalette.id!=="material-debug"});this.viewer.displayDecodedMesh(o,i),this.el("obj-kv").innerHTML=`
      <span class="k">Bank / ID</span><span class="v">Bank ${t} #${r.objectIndex} (Global #${r.globalId})</span>
      <span class="k">ROM Offset</span><span class="v">dw 0x${r.dwordOffset.toString(16).padStart(6,"0")} (${(r.dwordOffset*4).toLocaleString()} B)</span>
      <span class="k">Records</span><span class="v">${r.polyRecords} (Seeds: ${o.seedRecords})</span>
      <span class="k">Primitives</span><span class="v">${o.drawnQuads} Quads + ${o.drawnTris} Tris = ${o.emittedTriangles} GPU Tris</span>
      <span class="k">ROM Bounds</span><span class="v">${r.sizeX.toFixed(3)} × ${r.sizeY.toFixed(3)} × ${r.sizeZ.toFixed(3)}</span>
      <span class="k">Mat Slots</span><span class="v">[${r.materialSlots.join(", ")}]</span>
      <span class="k">Link Attrs</span><span class="v">${r.rawAttrs.map(c=>"0x"+c.toString(16)).join(", ")}</span>
    `,this.el("hud-bottom").textContent=`Bank ${t} #${r.objectIndex} · @0x${r.dwordOffset.toString(16)} · ${o.drawnQuads}Q + ${o.drawnTris}T (${o.emittedTriangles} tris) · Slots [${r.materialSlots.join(",")}]`;const l=this.el("morph-box");if(r.morphGroupId!==null){const c=this.catalog.morphSequences[r.morphGroupId];this.activeMorphSeq=c;const u=a-c.startObjectIndex;this.morphFrameFloat=u,l.style.display="flex";const h=this.el("morph-slider");h.max=String(c.length-1),h.value=String(u),this.el("morph-frame-label").textContent=`${u+1} / ${c.length}`,this.updateMorphUi()}else this.activeMorphSeq=null,this.morphPlaying=!1,l.style.display="none"}stopMorph(){this.morphPlaying=!1,this.updateMorphUi()}updateMorphUi(){const t=this.el("btn-morph-play");t.textContent=this.morphPlaying?"⏸ Pause Morph":"▶ Play Morph"}getVPadWidgetElement(t){return t==="stick"?this.el("vpad-stick-zone"):this.el(`vpad-btn-${t}`)}loadVPadLayout(t=this.vpadOrientation){const e=ar(t),i=ar(t),n=t==="landscape"?Hh:zh;try{const a=window.localStorage.getItem(n)??(t==="portrait"?window.localStorage.getItem(tb):null);if(!a)return i;const r=JSON.parse(a),o=(l,c,u,h)=>typeof l=="number"&&Number.isFinite(l)?Math.max(c,Math.min(u,l)):h;for(const l of nr){const c=r[l],u=e[l];c&&(i[l]={x:o(c.x,wo,ko,u.x),y:o(c.y,So,Eo,u.y),scale:o(c.scale,To,Ao,u.scale)})}}catch{}return i}saveVPadLayout(){const t=this.vpadOrientation==="landscape"?Hh:zh;try{window.localStorage.setItem(t,JSON.stringify(this.vpadLayout))}catch{}}applyVPadLayout(){for(const a of nr){const r=this.vpadLayout[a],o=this.getVPadWidgetElement(a);o.style.left=`${r.x.toFixed(1)}%`,o.style.bottom=`${r.y.toFixed(1)}%`,o.style.transform=`translate3d(-50%, 50%, 0) scale(${r.scale.toFixed(2)})`,o.classList.toggle("selected",a===this.vpadEditTarget)}this.input.invalidatePadRects();const t=this.vpadLayout[this.vpadEditTarget],e=`${t.x.toFixed(0)}%`,i=`${t.y.toFixed(0)}%`,n=`${Math.round(t.scale*100)}%`;this.el("vpad-opt-x-val").textContent=e,this.el("vpad-opt-y-val").textContent=i,this.el("vpad-opt-scale-val").textContent=n,this.el("vpad-et-x-val").textContent=e,this.el("vpad-et-y-val").textContent=i,this.el("vpad-et-scale-val").textContent=n,document.querySelectorAll("[data-vpad-select]").forEach(a=>{const r=a.dataset.vpadSelect===this.vpadEditTarget;a.className=r?"btn btn-sm active-pose":"btn btn-sm secondary"})}setVPadEditMode(t){this.vpadEditMode=t,t&&!this.showTouchPad&&(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.input.setEditMode(t),this.el("virtual-pad").classList.toggle("edit-mode",t);const e=this.el("btn-vpad-edit");e.textContent=t?"✓ 配置完了":"⚙ スワイプ配置",e.className=t?"btn btn-sm active-pose":"btn secondary btn-sm";const i=this.el("btn-vpad-quick-edit");i.classList.toggle("active",t),i.textContent=t?"✓ 完了":"⚙ 配置",this.applyVPadLayout()}selectVPadEditTarget(t){this.vpadEditTarget=t,this.applyVPadLayout()}stepVPadProp(t,e){const i=this.vpadLayout[this.vpadEditTarget];t==="x"?i.x=Math.max(wo,Math.min(ko,Math.round((i.x+e)*10)/10)):t==="y"?i.y=Math.max(So,Math.min(Eo,Math.round((i.y+e)*10)/10)):t==="scale"&&(i.scale=Math.max(To,Math.min(Ao,Math.round((i.scale+e)*100)/100))),this.applyVPadLayout(),this.saveVPadLayout()}bindVPadLayoutEditor(){this.el("btn-vpad-edit").addEventListener("click",()=>this.setVPadEditMode(!this.vpadEditMode)),this.el("btn-vpad-quick-edit").addEventListener("click",()=>this.setVPadEditMode(!this.vpadEditMode)),this.el("btn-et-done").addEventListener("click",()=>this.setVPadEditMode(!1));let t=!1,e=0;const i=this.el("btn-vpad-reset"),n=this.el("btn-et-reset"),a=()=>{t=!1,e&&(window.clearTimeout(e),e=0),i.textContent="↺ 初期配置に戻す",n.textContent="↺ 初期化"},r=u=>{if(u.preventDefault(),u.stopPropagation(),!t){t=!0,i.textContent="⚠ もう一度押すと初期化",n.textContent="⚠ 再押しで初期化",e&&window.clearTimeout(e),e=window.setTimeout(a,3e3);return}a(),this.vpadLayout=ar(this.vpadOrientation),this.applyVPadLayout(),this.saveVPadLayout()};i.addEventListener("click",r),n.addEventListener("click",r),document.querySelectorAll("[data-vpad-select]").forEach(u=>{u.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation(),a();const d=u.dataset.vpadSelect;nr.includes(d)&&this.selectVPadEditTarget(d)})}),document.querySelectorAll("[data-vpad-step]").forEach(u=>{u.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation(),a();const[d,m]=(u.dataset.vpadStep??"").split(":"),v=Number(m);Number.isFinite(v)&&(d==="x"||d==="y"||d==="scale")&&(this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible")),this.stepVPadProp(d,v))})});const o=this.el("virtual-pad");let l=null;for(const u of nr){const h=this.getVPadWidgetElement(u);h.addEventListener("pointerdown",d=>{var A;if(!this.vpadEditMode)return;d.preventDefault(),d.stopPropagation(),this.selectVPadEditTarget(u);try{h.setPointerCapture(d.pointerId)}catch{}const m=!!((A=d.target)!=null&&A.closest("[data-vpad-resize]")),v=h.getBoundingClientRect(),p=v.left+v.width*.5,g=v.top+v.height*.5,f=this.vpadLayout[u],M=d.clientX-p,y=d.clientY-g,_=Math.max(20,Math.hypot(M,y)),P=Math.hypot(M,y);l={kind:m?"resize":"move",target:u,pointerId:d.pointerId,startClientX:d.clientX,startClientY:d.clientY,startValX:f.x,startValY:f.y,startScale:f.scale,centerClientX:p,centerClientY:g,startRadius:_,dirX:P>1?M/P:Math.SQRT1_2,dirY:P>1?y/P:Math.SQRT1_2}},{passive:!1})}window.addEventListener("pointermove",u=>{if(!l||l.pointerId!==u.pointerId)return;const h=o.getBoundingClientRect(),d=Math.max(1,h.width),m=Math.max(1,h.height),v=this.vpadLayout[l.target];if(l.kind==="move"){const p=(u.clientX-l.startClientX)/d*100,g=-(u.clientY-l.startClientY)/m*100;v.x=Math.max(wo,Math.min(ko,Math.round((l.startValX+p)*2)/2)),v.y=Math.max(So,Math.min(Eo,Math.round((l.startValY+g)*2)/2))}else{const g=((u.clientX-l.centerClientX)*l.dirX+(u.clientY-l.centerClientY)*l.dirY)/l.startRadius,f=l.startScale*g;v.scale=Math.max(To,Math.min(Ao,Math.round(f*100)/100))}this.applyVPadLayout()},{passive:!0});const c=u=>{!l||l.pointerId!==u.pointerId||(l=null,this.saveVPadLayout())};window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c)}}new sb;"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
