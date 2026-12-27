var nh=Object.defineProperty;var sh=(s,t,e)=>t in s?nh(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var C=(s,t,e)=>sh(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();var vi=Uint8Array,fs=Uint16Array,ah=Int32Array,ud=new vi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),pd=new vi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),rh=new vi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),fd=function(s,t){for(var e=new fs(31),i=0;i<31;++i)e[i]=t+=1<<s[i-1];for(var n=new ah(e[30]),i=1;i<30;++i)for(var a=e[i];a<e[i+1];++a)n[a]=a-e[i]<<5|i;return{b:e,r:n}},md=fd(ud,2),gd=md.b,oh=md.r;gd[28]=258,oh[258]=28;var lh=fd(pd,0),ch=lh.b,ro=new fs(32768);for(var be=0;be<32768;++be){var ln=(be&43690)>>1|(be&21845)<<1;ln=(ln&52428)>>2|(ln&13107)<<2,ln=(ln&61680)>>4|(ln&3855)<<4,ro[be]=((ln&65280)>>8|(ln&255)<<8)>>1}var Ks=(function(s,t,e){for(var i=s.length,n=0,a=new fs(t);n<i;++n)s[n]&&++a[s[n]-1];var r=new fs(t);for(n=1;n<t;++n)r[n]=r[n-1]+a[n-1]<<1;var o;if(e){o=new fs(1<<t);var l=15-t;for(n=0;n<i;++n)if(s[n])for(var d=n<<4|s[n],u=t-s[n],c=r[s[n]-1]++<<u,p=c|(1<<u)-1;c<=p;++c)o[ro[c]>>l]=d}else for(o=new fs(i),n=0;n<i;++n)s[n]&&(o[n]=ro[r[s[n]-1]++]>>15-s[n]);return o}),qs=new vi(288);for(var be=0;be<144;++be)qs[be]=8;for(var be=144;be<256;++be)qs[be]=9;for(var be=256;be<280;++be)qs[be]=7;for(var be=280;be<288;++be)qs[be]=8;var vd=new vi(32);for(var be=0;be<32;++be)vd[be]=5;var dh=Ks(qs,9,1),hh=Ks(vd,5,1),pr=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Ci=function(s,t,e){var i=t/8|0;return(s[i]|s[i+1]<<8)>>(t&7)&e},fr=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},uh=function(s){return(s+7)/8|0},tl=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new vi(s.subarray(t,e))},ph=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],mi=function(s,t,e){var i=new Error(t||ph[s]);if(i.code=s,Error.captureStackTrace&&Error.captureStackTrace(i,mi),!e)throw i;return i},fh=function(s,t,e,i){var n=s.length,a=i?i.length:0,r=n*8,o=!e,l=t.i,d=o||l!=2,u=t.f||0,c=t.p||0,p=t.b||0,h=t.l,g=t.d,v=t.m,m=t.n;if(!n||u&&!h)return o?new vi(0):e.subarray(0,t.b||0);o&&(e=new vi(n*3));var f=function(Ot){var Tt=e.length;if(Ot>Tt){var Yt=new vi(Math.max(Tt*2,Ot));Yt.set(e),e=Yt}};do{if(!h){u=Ci(s,c,1);var x=Ci(s,c+1,3);if(c+=3,x)if(x==1)h=dh,g=hh,v=9,m=5;else if(x==2){var S=Ci(s,c,31)+257,k=Ci(s,c+10,15)+4,P=S+Ci(s,c+5,31)+1;c+=14;for(var b=new vi(P),y=new vi(19),R=0;R<k;++R)y[rh[R]]=Ci(s,c+R*3,7);c+=k*3;for(var B=pr(y),D=(1<<B)-1,H=Ks(y,B,1),R=0;R<P;){var Y=H[Ci(s,c,D)];c+=Y&15;var M=Y>>4;if(M<16)b[R++]=M;else{var O=0,V=0;for(M==16?(V=3+Ci(s,c,3),c+=2,O=b[R-1]):M==17?(V=3+Ci(s,c,7),c+=3):M==18&&(V=11+Ci(s,c,127),c+=7);V--;)b[R++]=O}}var z=b.subarray(0,S),nt=b.subarray(S);v=pr(z),m=pr(nt),h=Ks(z,v,1),g=Ks(nt,m,1)}else mi(1);else{var M=uh(c)+4,_=s[M-4]|s[M-3]<<8,T=M+_;if(T>n){mi(0);break}d&&f(p+_),e.set(s.subarray(M,Math.min(T,M+e.length-p)),p),t.b=p+=_,t.p=c=T*8,t.f=u;continue}if(c>r){mi(0);break}}d&&f(p+131072);for(var X=(1<<v)-1,q=(1<<m)-1,ot=c;;ot=c){var O=h[fr(s,c)&X],ft=O>>4;if(c+=O&15,c>r){mi(0);break}if(O||mi(2),ft<256)e[p++]=ft;else if(ft==256){ot=c,h=null;break}else{var K=ft-254;if(ft>264){var R=ft-257,J=ud[R];K=Ci(s,c,(1<<J)-1)+gd[R],c+=J}var at=g[fr(s,c)&q],st=at>>4;at||mi(3),c+=at&15;var nt=ch[st];if(st>3){var J=pd[st];nt+=fr(s,c)&(1<<J)-1,c+=J}if(c>r){mi(0);break}d&&f(p+131072);var Et=p+K;if(p<nt){var Ct=a-nt,Dt=Math.min(nt,Et);for(Ct+p<0&&mi(3);p<Dt;++p)e[p]=i[Ct+p]}for(;p<Et;++p)e[p]=e[p-nt]}}t.l=h,t.p=ot,t.b=p,t.f=u,h&&(u=1,t.m=v,t.d=g,t.n=m)}while(!u&&(d||p<e.length));return p!=e.length&&o?tl(e,0,p):e.subarray(0,p)},mh=new vi(0),Hi=function(s,t){return s[t]|s[t+1]<<8},Ei=function(s,t){return(s[t]|s[t+1]<<8|s[t+2]<<16|s[t+3]<<24)>>>0},Ys=function(s,t){return Ei(s,t)+Ei(s,t+4)*4294967296};function gh(s,t){return fh(s,{i:2},t&&t.out,t&&t.dictionary)}var oo=typeof TextDecoder<"u"&&new TextDecoder,vh=0;try{oo.decode(mh,{stream:!0}),vh=1}catch{}var bh=function(s){for(var t="",e=0;;){var i=s[e++],n=(i>127)+(i>223)+(i>239);if(e+n>s.length)return{s:t,r:tl(s,e-1)};n?n==3?(i=((i&15)<<18|(s[e++]&63)<<12|(s[e++]&63)<<6|s[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):n&1?t+=String.fromCharCode((i&31)<<6|s[e++]&63):t+=String.fromCharCode((i&15)<<12|(s[e++]&63)<<6|s[e++]&63):t+=String.fromCharCode(i)}};function xl(s,t){if(t){for(var e="",i=0;i<s.length;i+=16384)e+=String.fromCharCode.apply(null,s.subarray(i,i+16384));return e}else{if(oo)return oo.decode(s);var n=bh(s),a=n.s,e=n.r;return e.length&&mi(8),a}}var xh=function(s,t){return t+30+Hi(s,t+26)+Hi(s,t+28)},_h=function(s,t,e){return t?xl(s):e?e(s):xl(s,!0)},Mh=function(s){return new Date((s>>25)+1980,(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(s&31)<<1)},yh=function(s,t,e){var i=Hi(s,t+28),n=Hi(s,t+30),a=_h(s.subarray(t+46,t+46+i),Hi(s,t+8)&2048,e),r=t+46+i,o=wh(s,r,n,Ei(s,t+20),Ei(s,t+24),Ei(s,t+42)),l=o[0],d=o[1],u=o[2];return[Hi(s,t+10),Mh(Ei(s,t+12)),l,d,a,r+n+Hi(s,t+32),Ei(s,t+38),u]},wh=function(s,t,e,i,n,a){var r=i==4294967295,o=n==4294967295,l=a==4294967295,d=t+e,u=r+o+l;if(u){for(;t+4<d;t+=4+Hi(s,t+2))if(Hi(s,t)==1)return[r?Ys(s,t+4+8*o):i,o?Ys(s,t+4):n,l?Ys(s,t+4+8*(o+r)):a,1]}return[i,n,a,0]};function Sh(s,t){for(var e=Object.create(null),i=s.length,n=i-22;Ei(s,n)!=101010256;--n)(n<0||i-n>65558)&&mi(13);var a=Hi(s,n+8),r=Ei(s,n+16);if(Ei(s,n-20)==117853008){var o=Ys(s,n-12);Ei(s,o)==101075792&&(a=Ei(s,o+32),r=Ys(s,o+48))}if(!a)return e;for(var l=t,d=0;d<a;++d){var u=yh(s,r,l),c=u[0];u[1];var p=u[2],h=u[3],g=u[4],v=u[5];u[6];var m=u[7],f=xh(s,m);r=v,(r>i||f+p>i||c==8&&h>p*1032)&&mi(13),c?c==8?e[g]=gh(s.subarray(f,f+p),{out:new vi(h)}):mi(14,"unknown compression type "+c):e[g]=tl(s,f,f+p)}return e}const _l=[{lo:"mpr-16096.26",hi:"mpr-16097.27",label:"Bank 0 — Stages, Rings & Large Models"},{lo:"mpr-16098.28",hi:"mpr-16099.29",label:"Bank 1 — Fighter Parts & Joint Morphs A"},{lo:"mpr-16100.30",hi:"mpr-16101.31",label:"Bank 2 — Fighter Parts & Joint Morphs B"},{lo:"mpr-16102.32",hi:"mpr-16103.33",label:"Bank 3 — Fighter Parts, Logos & Props"}];function kh(s){const t=s.toLowerCase();return t==="epr-16080.4"||t==="epr-16081.5"?{subsystem:"maincpu",role:"NEC V60 Main CPU Program ROM"}:t==="epr-16082.14"||t==="epr-16083.15"?{subsystem:"romboard",role:"ROM Board Motion / Data Tables"}:/^mpr-160(8[4-9]|9[01])\./.test(t)?{subsystem:"romboard",role:"ROM Board 2D Tiles / Fonts / Data"}:/^mpr-16(09[6-9]|10[0-3])\./.test(t)?{subsystem:"poly",role:"Model 1 3D Polygon Geometry ROM (16-bit half)"}:/^opr1474[2-8]\.bin$/.test(t)?{subsystem:"tgp_lut",role:"Fujitsu MB86233 TGP Math / Trig / Shading LUT"}:t==="epr-16120.7"||t==="epr-16121.8"?{subsystem:"soundcpu",role:"Motorola 68000 Sound CPU Program ROM"}:/^mpr-1612[2-5]\./.test(t)?{subsystem:"multipcm",role:"Sega MultiPCM (YMW-258-F) Audio Samples"}:t==="epr-15112.17"?{subsystem:"comm",role:"Z80 Communication / I/O Board ROM"}:{subsystem:"unknown",role:"Auxiliary ROM Chip"}}function Ml(s,t){const e=Math.min(s.length,t.length)&-2,i=new ArrayBuffer(e*2),n=new Uint8Array(i);let a=0;for(let r=0;r<e;r+=2)n[a]=s[r],n[a+1]=s[r+1],n[a+2]=t[r],n[a+3]=t[r+1],a+=4;return i}function ea(s,t){const e=Math.min(s.length,t.length),i=new Uint8Array(e*2);let n=0;for(let a=0;a<e;a++)i[n]=s[a],i[n+1]=t[a],n+=2;return i}function Eh(s){const t=new TextDecoder("latin1").decode(s);return["AKIRA","PAI","LAU","WOLF","JEFFRY","KAGE","SARAH","JACKY","DURAL"].filter(i=>t.includes(i))}function Th(s,t){const e=performance.now(),i=new Uint8Array(s),n=Sh(i),a=new Map,r=[];let o=0;const l=Object.keys(n).sort();for(const X of l){const q=n[X];if(!q||q.length===0)continue;const ot=X.split("/").pop()??X,ft=ot.toLowerCase();a.set(ft,q),o+=q.length;const{subsystem:K,role:J}=kh(ot);r.push({name:ot,size:q.length,subsystem:K,role:J})}const d=[];for(let X=0;X<_l.length;X++){const q=_l[X],ot=a.get(q.lo),ft=a.get(q.hi);if(!ot||!ft)throw new Error(`Missing polygon ROM pair: ${q.lo} + ${q.hi}`);const K=Ml(ot,ft);d.push({bankIndex:X,label:q.label,loChip:q.lo,hiChip:q.hi,buffer:K,u32:new Uint32Array(K),f32:new Float32Array(K)})}let u=null;const c=a.get("opr14742.bin"),p=a.get("opr14743.bin");c&&p&&(u=new Float32Array(Ml(c,p)));let h=null,g=[];const v=a.get("epr-16080.4"),m=a.get("epr-16081.5");v&&m&&(h=new Uint8Array(v.length+m.length),h.set(v,0),h.set(m,v.length),g=Eh(h));let f=null,x=null;const M=a.get("epr-16120.7"),_=a.get("epr-16121.8");if(M&&M.length>=8){const X=M.length+(_?_.length:0),q=new Uint8Array(X),ot=(K,J)=>{for(let at=0;at+1<K.length;at+=2)q[J+at]=K[at+1],q[J+at+1]=K[at]};ot(M,0),_&&ot(_,M.length),x=q;const ft=new DataView(q.buffer);f={ssp:ft.getUint32(0,!1),pc:ft.getUint32(4,!1)}}const T=[],S=[{idx:0,r0:"mpr-16122.32",r1:"mpr-16123.33",label:"MultiPCM #1 — SFX / BGM Samples"},{idx:1,r0:"mpr-16124.4",r1:"mpr-16125.5",label:"MultiPCM #2 — Voices / Combat SFX"}];for(const X of S){const q=a.get(X.r0),ot=a.get(X.r1);if(q&&ot){const ft=new Uint8Array(q.length+ot.length);ft.set(q,0),ft.set(ot,q.length),T.push({chipIndex:X.idx,label:X.label,rom0:X.r0,rom1:X.r1,data:ft})}}let k=null;const P=a.get("mpr-16090.12"),b=a.get("mpr-16091.13");if(P&&b){const X=ea(P,b);k=new Uint16Array(X.buffer)}let y=null;const R=a.get("mpr-16086.8"),B=a.get("mpr-16087.9");R&&B&&(y=ea(R,B));let D=null;const H=a.get("mpr-16088.10"),Y=a.get("mpr-16089.11");H&&Y&&(D=ea(H,Y));let O=null,V=null;const z=a.get("epr-16082.14"),nt=a.get("epr-16083.15");if(z&&nt){const X=ea(z,nt);O=X;const q=890428;if(X.byteLength>=q+2048){const ot=new DataView(X.buffer,q,2048);V=new Uint16Array(1024);for(let ft=0;ft<1024;ft++)V[ft]=ot.getUint16(ft*2,!0)}}return{archiveName:t,archiveSize:s.byteLength,totalUncompressedSize:o,chips:r,polyBanks:d,multiPcmBanks:T,polyColorIndices:k,romPaletteRgb555:V,motionBank1:D,motionBank2:O,stageBgRom:y,tgpSinLut:u,mainCpuRom:h,detectedRoster:g,soundCpuVectors:f,soundCpuRom:x,parseTimeMs:performance.now()-e}}function Bn(s,t){if(!s||s.length<16384)return Math.sin(t);const e=Math.floor(t/(Math.PI*2)*65536)&65535,i=e>>14,n=e&16383;return i===0?s[n]:i===1?n===0?1:s[16384-n]:i===2?-s[n]:n===0?-1:-s[16384-n]}function yl(s,t){return Bn(s,t+Math.PI*.5)}const Ph="vf1-model1-rom-cache",Ah=1,Mn="rom",el="active";function il(){return typeof indexedDB>"u"?Promise.resolve(null):new Promise(s=>{try{const t=indexedDB.open(Ph,Ah);t.onupgradeneeded=()=>{const e=t.result;e.objectStoreNames.contains(Mn)||e.createObjectStore(Mn)},t.onsuccess=()=>s(t.result),t.onerror=()=>s(null)}catch{s(null)}})}async function Rh(){const s=await il();return s?new Promise(t=>{try{const e=s.transaction(Mn,"readonly"),i=e.objectStore(Mn).get(el);i.onsuccess=()=>{const n=i.result;n&&typeof n.name=="string"&&n.buffer instanceof ArrayBuffer&&n.buffer.byteLength>0?t({name:n.name,buffer:n.buffer,savedAt:typeof n.savedAt=="number"?n.savedAt:Date.now()}):t(null)},i.onerror=()=>t(null),e.oncomplete=()=>s.close(),e.onerror=()=>s.close()}catch{s.close(),t(null)}}):null}async function Ch(s,t){const e=await il();return e?new Promise(i=>{try{const n=e.transaction(Mn,"readwrite"),a={name:s,buffer:t,savedAt:Date.now()};n.objectStore(Mn).put(a,el),n.oncomplete=()=>{e.close(),i(!0)},n.onerror=()=>{e.close(),i(!1)},n.onabort=()=>{e.close(),i(!1)}}catch{e.close(),i(!1)}}):!1}async function wl(){const s=await il();if(s)return new Promise(t=>{try{const e=s.transaction(Mn,"readwrite");e.objectStore(Mn).delete(el),e.oncomplete=()=>{s.close(),t()},e.onerror=()=>{s.close(),t()}}catch{s.close(),t()}})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nl="172",vs={ROTATE:0,DOLLY:1,PAN:2},ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ih=0,Sl=1,Lh=2,bd=1,Dh=2,Ji=3,Ui=0,je=1,bi=2,xn=0,bs=1,kl=2,El=3,Tl=4,Fh=5,Dn=100,Bh=101,Uh=102,Oh=103,Nh=104,Gh=200,zh=201,Hh=202,Vh=203,lo=204,co=205,Wh=206,Kh=207,Yh=208,Xh=209,jh=210,qh=211,$h=212,Zh=213,Qh=214,ho=0,uo=1,po=2,Ms=3,fo=4,mo=5,go=6,vo=7,xd=0,Jh=1,tu=2,_n=0,eu=1,iu=2,nu=3,su=4,au=5,ru=6,ou=7,_d=300,ys=301,ws=302,bo=303,xo=304,or=306,qa=1e3,bn=1001,_o=1002,xi=1003,lu=1004,ia=1005,Ti=1006,mr=1007,Un=1008,rn=1009,Md=1010,yd=1011,js=1012,sl=1013,Nn=1014,en=1015,$s=1016,al=1017,rl=1018,Ss=1020,wd=35902,Sd=1021,kd=1022,Pi=1023,Ed=1024,Td=1025,xs=1026,ks=1027,Pd=1028,ol=1029,Ad=1030,ll=1031,cl=1033,Ga=33776,za=33777,Ha=33778,Va=33779,Mo=35840,yo=35841,wo=35842,So=35843,ko=36196,Eo=37492,To=37496,Po=37808,Ao=37809,Ro=37810,Co=37811,Io=37812,Lo=37813,Do=37814,Fo=37815,Bo=37816,Uo=37817,Oo=37818,No=37819,Go=37820,zo=37821,Wa=36492,Ho=36494,Vo=36495,Rd=36283,Wo=36284,Ko=36285,Yo=36286,cu=3200,du=3201,hu=0,uu=1,vn="",gi="srgb",Es="srgb-linear",$a="linear",pe="srgb",Hn=7680,Pl=519,pu=512,fu=513,mu=514,Cd=515,gu=516,vu=517,bu=518,xu=519,Al=35044,Rl="300 es",nn=2e3,Za=2001;class zn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ka=Math.PI/180,Xo=180/Math.PI;function Zs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function _u(s,t){return(s%t+t)%t}function gr(s,t,e){return(1-e)*s+e*t}function Rs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function oi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Mu={DEG2RAD:Ka};class jt{constructor(t=0,e=0){jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,i,n,a,r,o,l,d){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,d)}set(t,e,i,n,a,r,o,l,d){const u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],d=i[1],u=i[4],c=i[7],p=i[2],h=i[5],g=i[8],v=n[0],m=n[3],f=n[6],x=n[1],M=n[4],_=n[7],T=n[2],S=n[5],k=n[8];return a[0]=r*v+o*x+l*T,a[3]=r*m+o*M+l*S,a[6]=r*f+o*_+l*k,a[1]=d*v+u*x+c*T,a[4]=d*m+u*M+c*S,a[7]=d*f+u*_+c*k,a[2]=p*v+h*x+g*T,a[5]=p*m+h*M+g*S,a[8]=p*f+h*_+g*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],d=t[7],u=t[8];return e*r*u-e*o*d-i*a*u+i*o*l+n*a*d-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],d=t[7],u=t[8],c=u*r-o*d,p=o*l-u*a,h=d*a-r*l,g=e*c+i*p+n*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=c*v,t[1]=(n*d-u*i)*v,t[2]=(o*i-n*r)*v,t[3]=p*v,t[4]=(u*e-n*l)*v,t[5]=(n*a-o*e)*v,t[6]=h*v,t[7]=(i*l-d*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const l=Math.cos(a),d=Math.sin(a);return this.set(i*l,i*d,-i*(l*r+d*o)+r+t,-n*d,n*l,-n*(-d*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(vr.makeScale(t,e)),this}rotate(t){return this.premultiply(vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vr=new Xt;function Id(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Qa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yu(){const s=Qa("canvas");return s.style.display="block",s}const Cl={};function ps(s){s in Cl||(Cl[s]=!0,console.warn(s))}function wu(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Su(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ku(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Il=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eu(){const s={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===pe&&(n.r=an(n.r),n.g=an(n.g),n.b=an(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pe&&(n.r=_s(n.r),n.g=_s(n.g),n.b=_s(n.b))),n},fromWorkingColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},toWorkingColorSpace:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===vn?$a:this.spaces[n].transfer},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Es]:{primaries:t,whitePoint:i,transfer:$a,toXYZ:Il,fromXYZ:Ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Il,fromXYZ:Ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),s}const he=Eu();function an(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Vn;class Tu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vn===void 0&&(Vn=Qa("canvas")),Vn.width=t.width,Vn.height=t.height;const i=Vn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Vn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=an(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(an(e[i]/255)*255):e[i]=an(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pu=0;class Ld{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(br(n[r].image)):a.push(br(n[r]))}else a=br(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function br(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Tu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Au=0;class ni extends zn{constructor(t=ni.DEFAULT_IMAGE,e=ni.DEFAULT_MAPPING,i=bn,n=bn,a=Ti,r=Un,o=Pi,l=rn,d=ni.DEFAULT_ANISOTROPY,u=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Zs(),this.name="",this.source=new Ld(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_d)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qa:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qa:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=_d;ni.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,i=0,n=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const l=t.elements,d=l[0],u=l[4],c=l[8],p=l[1],h=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(c-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(c+v)<.1&&Math.abs(g+m)<.1&&Math.abs(d+h+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(d+1)/2,_=(h+1)/2,T=(f+1)/2,S=(u+p)/4,k=(c+v)/4,P=(g+m)/4;return M>_&&M>T?M<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(M),n=S/i,a=k/i):_>T?_<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(_),i=S/n,a=P/n):T<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(T),i=k/a,n=P/a),this.set(i,n,a,e),this}let x=Math.sqrt((m-g)*(m-g)+(c-v)*(c-v)+(p-u)*(p-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(c-v)/x,this.z=(p-u)/x,this.w=Math.acos((d+h+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ru extends zn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new ni(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Ld(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends Ru{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Dd extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=xi,this.minFilter=xi,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cu extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=xi,this.minFilter=xi,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pe{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let l=i[n+0],d=i[n+1],u=i[n+2],c=i[n+3];const p=a[r+0],h=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=d,t[e+2]=u,t[e+3]=c;return}if(o===1){t[e+0]=p,t[e+1]=h,t[e+2]=g,t[e+3]=v;return}if(c!==v||l!==p||d!==h||u!==g){let m=1-o;const f=l*p+d*h+u*g+c*v,x=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const T=Math.sqrt(M),S=Math.atan2(T,f*x);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T}const _=o*x;if(l=l*m+p*_,d=d*m+h*_,u=u*m+g*_,c=c*m+v*_,m===1-o){const T=1/Math.sqrt(l*l+d*d+u*u+c*c);l*=T,d*=T,u*=T,c*=T}}t[e]=l,t[e+1]=d,t[e+2]=u,t[e+3]=c}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],l=i[n+1],d=i[n+2],u=i[n+3],c=a[r],p=a[r+1],h=a[r+2],g=a[r+3];return t[e]=o*g+u*c+l*h-d*p,t[e+1]=l*g+u*p+d*c-o*h,t[e+2]=d*g+u*h+o*p-l*c,t[e+3]=u*g-o*c-l*p-d*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,d=o(i/2),u=o(n/2),c=o(a/2),p=l(i/2),h=l(n/2),g=l(a/2);switch(r){case"XYZ":this._x=p*u*c+d*h*g,this._y=d*h*c-p*u*g,this._z=d*u*g+p*h*c,this._w=d*u*c-p*h*g;break;case"YXZ":this._x=p*u*c+d*h*g,this._y=d*h*c-p*u*g,this._z=d*u*g-p*h*c,this._w=d*u*c+p*h*g;break;case"ZXY":this._x=p*u*c-d*h*g,this._y=d*h*c+p*u*g,this._z=d*u*g+p*h*c,this._w=d*u*c-p*h*g;break;case"ZYX":this._x=p*u*c-d*h*g,this._y=d*h*c+p*u*g,this._z=d*u*g-p*h*c,this._w=d*u*c+p*h*g;break;case"YZX":this._x=p*u*c+d*h*g,this._y=d*h*c+p*u*g,this._z=d*u*g-p*h*c,this._w=d*u*c-p*h*g;break;case"XZY":this._x=p*u*c-d*h*g,this._y=d*h*c-p*u*g,this._z=d*u*g+p*h*c,this._w=d*u*c+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],l=e[9],d=e[2],u=e[6],c=e[10],p=i+o+c;if(p>0){const h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(a-d)*h,this._z=(r-n)*h}else if(i>o&&i>c){const h=2*Math.sqrt(1+i-o-c);this._w=(u-l)/h,this._x=.25*h,this._y=(n+r)/h,this._z=(a+d)/h}else if(o>c){const h=2*Math.sqrt(1+o-i-c);this._w=(a-d)/h,this._x=(n+r)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+c-i-o);this._w=(r-n)/h,this._x=(a+d)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,l=e._y,d=e._z,u=e._w;return this._x=i*u+r*o+n*d-a*l,this._y=n*u+r*l+a*o-i*d,this._z=a*u+r*d+i*l-n*o,this._w=r*u-i*o-n*l-a*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const h=1-e;return this._w=h*r+e*this._w,this._x=h*i+e*this._x,this._y=h*n+e*this._y,this._z=h*a+e*this._z,this.normalize(),this}const d=Math.sqrt(l),u=Math.atan2(d,o),c=Math.sin((1-e)*u)/d,p=Math.sin(e*u)/d;return this._w=r*c+this._w*p,this._x=i*c+this._x*p,this._y=n*c+this._y*p,this._z=a*c+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,l=t.w,d=2*(r*n-o*i),u=2*(o*e-a*n),c=2*(a*i-r*e);return this.x=e+l*d+r*c-o*u,this.y=i+l*u+o*d-a*c,this.z=n+l*c+a*u-r*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xr.copy(this).projectOnVector(t),this.sub(xr)}reflect(t){return this.sub(xr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xr=new L,Dl=new Pe;class yn{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ii):Ii.fromBufferAttribute(a,r),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),na.copy(i.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),sa.subVectors(this.max,Cs),Wn.subVectors(t.a,Cs),Kn.subVectors(t.b,Cs),Yn.subVectors(t.c,Cs),cn.subVectors(Kn,Wn),dn.subVectors(Yn,Kn),Sn.subVectors(Wn,Yn);let e=[0,-cn.z,cn.y,0,-dn.z,dn.y,0,-Sn.z,Sn.y,cn.z,0,-cn.x,dn.z,0,-dn.x,Sn.z,0,-Sn.x,-cn.y,cn.x,0,-dn.y,dn.x,0,-Sn.y,Sn.x,0];return!_r(e,Wn,Kn,Yn,sa)||(e=[1,0,0,0,1,0,0,0,1],!_r(e,Wn,Kn,Yn,sa))?!1:(aa.crossVectors(cn,dn),e=[aa.x,aa.y,aa.z],_r(e,Wn,Kn,Yn,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wi=[new L,new L,new L,new L,new L,new L,new L,new L],Ii=new L,na=new yn,Wn=new L,Kn=new L,Yn=new L,cn=new L,dn=new L,Sn=new L,Cs=new L,sa=new L,aa=new L,kn=new L;function _r(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){kn.fromArray(s,a);const o=n.x*Math.abs(kn.x)+n.y*Math.abs(kn.y)+n.z*Math.abs(kn.z),l=t.dot(kn),d=e.dot(kn),u=i.dot(kn);if(Math.max(-Math.max(l,d,u),Math.min(l,d,u))>o)return!1}return!0}const Iu=new yn,Is=new L,Mr=new L;class Qs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Iu.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);const e=Is.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Is,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(Mr)),this.expandByPoint(Is.copy(t.center).sub(Mr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ki=new L,yr=new L,ra=new L,hn=new L,wr=new L,oa=new L,Sr=new L;class dl{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){yr.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),hn.copy(this.origin).sub(yr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ra),o=hn.dot(this.direction),l=-hn.dot(ra),d=hn.lengthSq(),u=Math.abs(1-r*r);let c,p,h,g;if(u>0)if(c=r*l-o,p=r*o-l,g=a*u,c>=0)if(p>=-g)if(p<=g){const v=1/u;c*=v,p*=v,h=c*(c+r*p+2*o)+p*(r*c+p+2*l)+d}else p=a,c=Math.max(0,-(r*p+o)),h=-c*c+p*(p+2*l)+d;else p=-a,c=Math.max(0,-(r*p+o)),h=-c*c+p*(p+2*l)+d;else p<=-g?(c=Math.max(0,-(-r*a+o)),p=c>0?-a:Math.min(Math.max(-a,-l),a),h=-c*c+p*(p+2*l)+d):p<=g?(c=0,p=Math.min(Math.max(-a,-l),a),h=p*(p+2*l)+d):(c=Math.max(0,-(r*a+o)),p=c>0?a:Math.min(Math.max(-a,-l),a),h=-c*c+p*(p+2*l)+d);else p=r>0?-a:a,c=Math.max(0,-(r*p+o)),h=-c*c+p*(p+2*l)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,c),n&&n.copy(yr).addScaledVector(ra,p),h}intersectSphere(t,e){Ki.subVectors(t.center,this.origin);const i=Ki.dot(this.direction),n=Ki.dot(Ki)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,l;const d=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,p=this.origin;return d>=0?(i=(t.min.x-p.x)*d,n=(t.max.x-p.x)*d):(i=(t.max.x-p.x)*d,n=(t.min.x-p.x)*d),u>=0?(a=(t.min.y-p.y)*u,r=(t.max.y-p.y)*u):(a=(t.max.y-p.y)*u,r=(t.min.y-p.y)*u),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),c>=0?(o=(t.min.z-p.z)*c,l=(t.max.z-p.z)*c):(o=(t.max.z-p.z)*c,l=(t.min.z-p.z)*c),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,n,a){wr.subVectors(e,t),oa.subVectors(i,t),Sr.crossVectors(wr,oa);let r=this.direction.dot(Sr),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;hn.subVectors(this.origin,t);const l=o*this.direction.dot(oa.crossVectors(hn,oa));if(l<0)return null;const d=o*this.direction.dot(wr.cross(hn));if(d<0||l+d>r)return null;const u=-o*hn.dot(Sr);return u<0?null:this.at(u/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,i,n,a,r,o,l,d,u,c,p,h,g,v,m){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,d,u,c,p,h,g,v,m)}set(t,e,i,n,a,r,o,l,d,u,c,p,h,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=d,f[6]=u,f[10]=c,f[14]=p,f[3]=h,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Xn.setFromMatrixColumn(t,0).length(),a=1/Xn.setFromMatrixColumn(t,1).length(),r=1/Xn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),d=Math.sin(n),u=Math.cos(a),c=Math.sin(a);if(t.order==="XYZ"){const p=r*u,h=r*c,g=o*u,v=o*c;e[0]=l*u,e[4]=-l*c,e[8]=d,e[1]=h+g*d,e[5]=p-v*d,e[9]=-o*l,e[2]=v-p*d,e[6]=g+h*d,e[10]=r*l}else if(t.order==="YXZ"){const p=l*u,h=l*c,g=d*u,v=d*c;e[0]=p+v*o,e[4]=g*o-h,e[8]=r*d,e[1]=r*c,e[5]=r*u,e[9]=-o,e[2]=h*o-g,e[6]=v+p*o,e[10]=r*l}else if(t.order==="ZXY"){const p=l*u,h=l*c,g=d*u,v=d*c;e[0]=p-v*o,e[4]=-r*c,e[8]=g+h*o,e[1]=h+g*o,e[5]=r*u,e[9]=v-p*o,e[2]=-r*d,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const p=r*u,h=r*c,g=o*u,v=o*c;e[0]=l*u,e[4]=g*d-h,e[8]=p*d+v,e[1]=l*c,e[5]=v*d+p,e[9]=h*d-g,e[2]=-d,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const p=r*l,h=r*d,g=o*l,v=o*d;e[0]=l*u,e[4]=v-p*c,e[8]=g*c+h,e[1]=c,e[5]=r*u,e[9]=-o*u,e[2]=-d*u,e[6]=h*c+g,e[10]=p-v*c}else if(t.order==="XZY"){const p=r*l,h=r*d,g=o*l,v=o*d;e[0]=l*u,e[4]=-c,e[8]=d*u,e[1]=p*c+v,e[5]=r*u,e[9]=h*c-g,e[2]=g*c-h,e[6]=o*u,e[10]=v*c+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lu,t,Du)}lookAt(t,e,i){const n=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),un.crossVectors(i,ui),un.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),un.crossVectors(i,ui)),un.normalize(),la.crossVectors(ui,un),n[0]=un.x,n[4]=la.x,n[8]=ui.x,n[1]=un.y,n[5]=la.y,n[9]=ui.y,n[2]=un.z,n[6]=la.z,n[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],d=i[12],u=i[1],c=i[5],p=i[9],h=i[13],g=i[2],v=i[6],m=i[10],f=i[14],x=i[3],M=i[7],_=i[11],T=i[15],S=n[0],k=n[4],P=n[8],b=n[12],y=n[1],R=n[5],B=n[9],D=n[13],H=n[2],Y=n[6],O=n[10],V=n[14],z=n[3],nt=n[7],X=n[11],q=n[15];return a[0]=r*S+o*y+l*H+d*z,a[4]=r*k+o*R+l*Y+d*nt,a[8]=r*P+o*B+l*O+d*X,a[12]=r*b+o*D+l*V+d*q,a[1]=u*S+c*y+p*H+h*z,a[5]=u*k+c*R+p*Y+h*nt,a[9]=u*P+c*B+p*O+h*X,a[13]=u*b+c*D+p*V+h*q,a[2]=g*S+v*y+m*H+f*z,a[6]=g*k+v*R+m*Y+f*nt,a[10]=g*P+v*B+m*O+f*X,a[14]=g*b+v*D+m*V+f*q,a[3]=x*S+M*y+_*H+T*z,a[7]=x*k+M*R+_*Y+T*nt,a[11]=x*P+M*B+_*O+T*X,a[15]=x*b+M*D+_*V+T*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],l=t[9],d=t[13],u=t[2],c=t[6],p=t[10],h=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+a*l*c-n*d*c-a*o*p+i*d*p+n*o*h-i*l*h)+v*(+e*l*h-e*d*p+a*r*p-n*r*h+n*d*u-a*l*u)+m*(+e*d*c-e*o*h-a*r*c+i*r*h+a*o*u-i*d*u)+f*(-n*o*u-e*l*c+e*o*p+n*r*c-i*r*p+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],d=t[7],u=t[8],c=t[9],p=t[10],h=t[11],g=t[12],v=t[13],m=t[14],f=t[15],x=c*m*d-v*p*d+v*l*h-o*m*h-c*l*f+o*p*f,M=g*p*d-u*m*d-g*l*h+r*m*h+u*l*f-r*p*f,_=u*v*d-g*c*d+g*o*h-r*v*h-u*o*f+r*c*f,T=g*c*l-u*v*l-g*o*p+r*v*p+u*o*m-r*c*m,S=e*x+i*M+n*_+a*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/S;return t[0]=x*k,t[1]=(v*p*a-c*m*a-v*n*h+i*m*h+c*n*f-i*p*f)*k,t[2]=(o*m*a-v*l*a+v*n*d-i*m*d-o*n*f+i*l*f)*k,t[3]=(c*l*a-o*p*a-c*n*d+i*p*d+o*n*h-i*l*h)*k,t[4]=M*k,t[5]=(u*m*a-g*p*a+g*n*h-e*m*h-u*n*f+e*p*f)*k,t[6]=(g*l*a-r*m*a-g*n*d+e*m*d+r*n*f-e*l*f)*k,t[7]=(r*p*a-u*l*a+u*n*d-e*p*d-r*n*h+e*l*h)*k,t[8]=_*k,t[9]=(g*c*a-u*v*a-g*i*h+e*v*h+u*i*f-e*c*f)*k,t[10]=(r*v*a-g*o*a+g*i*d-e*v*d-r*i*f+e*o*f)*k,t[11]=(u*o*a-r*c*a-u*i*d+e*c*d+r*i*h-e*o*h)*k,t[12]=T*k,t[13]=(u*v*n-g*c*n+g*i*p-e*v*p-u*i*m+e*c*m)*k,t[14]=(g*o*n-r*v*n-g*i*l+e*v*l+r*i*m-e*o*m)*k,t[15]=(r*c*n-u*o*n+u*i*l-e*c*l-r*i*p+e*o*p)*k,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,d=a*r,u=a*o;return this.set(d*r+i,d*o-n*l,d*l+n*o,0,d*o+n*l,u*o+i,u*l-n*r,0,d*l-n*o,u*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,d=a+a,u=r+r,c=o+o,p=a*d,h=a*u,g=a*c,v=r*u,m=r*c,f=o*c,x=l*d,M=l*u,_=l*c,T=i.x,S=i.y,k=i.z;return n[0]=(1-(v+f))*T,n[1]=(h+_)*T,n[2]=(g-M)*T,n[3]=0,n[4]=(h-_)*S,n[5]=(1-(p+f))*S,n[6]=(m+x)*S,n[7]=0,n[8]=(g+M)*k,n[9]=(m-x)*k,n[10]=(1-(p+v))*k,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let a=Xn.set(n[0],n[1],n[2]).length();const r=Xn.set(n[4],n[5],n[6]).length(),o=Xn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],Li.copy(this);const d=1/a,u=1/r,c=1/o;return Li.elements[0]*=d,Li.elements[1]*=d,Li.elements[2]*=d,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=c,Li.elements[9]*=c,Li.elements[10]*=c,e.setFromRotationMatrix(Li),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,n,a,r,o=nn){const l=this.elements,d=2*a/(e-t),u=2*a/(i-n),c=(e+t)/(e-t),p=(i+n)/(i-n);let h,g;if(o===nn)h=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Za)h=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=nn){const l=this.elements,d=1/(e-t),u=1/(i-n),c=1/(r-a),p=(e+t)*d,h=(i+n)*u;let g,v;if(o===nn)g=(r+a)*c,v=-2*c;else if(o===Za)g=a*c,v=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*d,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Xn=new L,Li=new ye,Lu=new L(0,0,0),Du=new L(1,1,1),un=new L,la=new L,ui=new L,Fl=new ye,Bl=new Pe;class ze{constructor(t=0,e=0,i=0,n=ze.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],l=n[1],d=n[5],u=n[9],c=n[2],p=n[6],h=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(p,d),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-c,a),this._z=0);break;case"ZXY":this._x=Math.asin(ee(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-c,h),this._z=Math.atan2(-r,d)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,d));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-c,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ee(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,d),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ze.DEFAULT_ORDER="XYZ";class Fd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fu=0;const Ul=new L,jn=new Pe,Yi=new ye,ca=new L,Ls=new L,Bu=new L,Uu=new Pe,Ol=new L(1,0,0),Nl=new L(0,1,0),Gl=new L(0,0,1),zl={type:"added"},Ou={type:"removed"},qn={type:"childadded",child:null},kr={type:"childremoved",child:null};class di extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=di.DEFAULT_UP.clone();const t=new L,e=new ze,i=new Pe,n=new L(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ye},normalMatrix:{value:new Xt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=di.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jn.setFromAxisAngle(t,e),this.quaternion.multiply(jn),this}rotateOnWorldAxis(t,e){return jn.setFromAxisAngle(t,e),this.quaternion.premultiply(jn),this}rotateX(t){return this.rotateOnAxis(Ol,t)}rotateY(t){return this.rotateOnAxis(Nl,t)}rotateZ(t){return this.rotateOnAxis(Gl,t)}translateOnAxis(t,e){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ol,t)}translateY(t){return this.translateOnAxis(Nl,t)}translateZ(t){return this.translateOnAxis(Gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ca.copy(t):ca.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Ls,ca,this.up):Yi.lookAt(ca,Ls,this.up),this.quaternion.setFromRotationMatrix(Yi),n&&(Yi.extractRotation(n.matrixWorld),jn.setFromRotationMatrix(Yi),this.quaternion.premultiply(jn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zl),qn.child=t,this.dispatchEvent(qn),qn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ou),kr.child=t,this.dispatchEvent(kr),kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zl),qn.child=t,this.dispatchEvent(qn),qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Uu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let d=0,u=l.length;d<u;d++){const c=l[d];a(t.shapes,c)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,d=this.material.length;l<d;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),d=r(t.textures),u=r(t.images),c=r(t.shapes),p=r(t.skeletons),h=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){const l=[];for(const d in o){const u=o[d];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}di.DEFAULT_UP=new L(0,1,0);di.DEFAULT_MATRIX_AUTO_UPDATE=!0;di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Di=new L,Xi=new L,Er=new L,ji=new L,$n=new L,Zn=new L,Hl=new L,Tr=new L,Pr=new L,Ar=new L,Rr=new ke,Cr=new ke,Ir=new ke;class Bi{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Di.subVectors(t,e),n.cross(Di);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){Di.subVectors(n,e),Xi.subVectors(i,e),Er.subVectors(t,e);const r=Di.dot(Di),o=Di.dot(Xi),l=Di.dot(Er),d=Xi.dot(Xi),u=Xi.dot(Er),c=r*d-o*o;if(c===0)return a.set(0,0,0),null;const p=1/c,h=(d*l-o*u)*p,g=(r*u-o*l)*p;return a.set(1-h-g,g,h)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,n,a,r,o,l){return this.getBarycoord(t,e,i,n,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ji.x),l.addScaledVector(r,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(t,e,i,n,a,r){return Rr.setScalar(0),Cr.setScalar(0),Ir.setScalar(0),Rr.fromBufferAttribute(t,e),Cr.fromBufferAttribute(t,i),Ir.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Rr,a.x),r.addScaledVector(Cr,a.y),r.addScaledVector(Ir,a.z),r}static isFrontFacing(t,e,i,n){return Di.subVectors(i,e),Xi.subVectors(t,e),Di.cross(Xi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Di.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return Bi.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return Bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;$n.subVectors(n,i),Zn.subVectors(a,i),Tr.subVectors(t,i);const l=$n.dot(Tr),d=Zn.dot(Tr);if(l<=0&&d<=0)return e.copy(i);Pr.subVectors(t,n);const u=$n.dot(Pr),c=Zn.dot(Pr);if(u>=0&&c<=u)return e.copy(n);const p=l*c-u*d;if(p<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(i).addScaledVector($n,r);Ar.subVectors(t,a);const h=$n.dot(Ar),g=Zn.dot(Ar);if(g>=0&&h<=g)return e.copy(a);const v=h*d-l*g;if(v<=0&&d>=0&&g<=0)return o=d/(d-g),e.copy(i).addScaledVector(Zn,o);const m=u*g-h*c;if(m<=0&&c-u>=0&&h-g>=0)return Hl.subVectors(a,n),o=(c-u)/(c-u+(h-g)),e.copy(n).addScaledVector(Hl,o);const f=1/(m+v+p);return r=v*f,o=p*f,e.copy(i).addScaledVector($n,r).addScaledVector(Zn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},da={h:0,s:0,l:0};function Lr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=_u(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=Lr(r,a,t+1/3),this.g=Lr(r,a,t),this.b=Lr(r,a,t-1/3)}return he.toWorkingColorSpace(this,n),this}setStyle(t,e=gi){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gi){const i=Bd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gi){return he.fromWorkingColorSpace(We.copy(this),t),Math.round(ee(We.r*255,0,255))*65536+Math.round(ee(We.g*255,0,255))*256+Math.round(ee(We.b*255,0,255))}getHexString(t=gi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(We.copy(this),e);const i=We.r,n=We.g,a=We.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,d;const u=(o+r)/2;if(o===r)l=0,d=0;else{const c=r-o;switch(d=u<=.5?c/(r+o):c/(2-r-o),r){case i:l=(n-a)/c+(n<a?6:0);break;case n:l=(a-i)/c+2;break;case a:l=(i-n)/c+4;break}l/=6}return t.h=l,t.s=d,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=gi){he.fromWorkingColorSpace(We.copy(this),t);const e=We.r,i=We.g,n=We.b;return t!==gi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(pn),this.setHSL(pn.h+t,pn.s+e,pn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pn),t.getHSL(da);const i=gr(pn.h,da.h,e),n=gr(pn.s,da.s,e),a=gr(pn.l,da.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new ie;ie.NAMES=Bd;let Nu=0;class Js extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=bs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=co,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hn,this.stencilZFail=Hn,this.stencilZPass=Hn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lo&&(i.blendSrc=this.blendSrc),this.blendDst!==co&&(i.blendDst=this.blendDst),this.blendEquation!==Dn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends Js{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.combine=xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new L,ha=new jt;class Te{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Al,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Rs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=oi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=oi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=oi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=oi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=oi(e,this.array),i=oi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=oi(e,this.array),i=oi(i,this.array),n=oi(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=oi(e,this.array),i=oi(i,this.array),n=oi(n,this.array),a=oi(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}}class Ud extends Te{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Od extends Te{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class we extends Te{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Gu=0;const Mi=new ye,Dr=new di,Qn=new L,pi=new yn,Ds=new yn,De=new L;class si extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Id(t)?Od:Ud)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Xt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return Dr.lookAt(t),Dr.updateMatrix(),this.applyMatrix4(Dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qn).negate(),this.translate(Qn.x,Qn.y,Qn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new we(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];pi.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(pi.min,Ds.min),pi.expandByPoint(De),De.addVectors(pi.max,Ds.max),pi.expandByPoint(De)):(pi.expandByPoint(Ds.min),pi.expandByPoint(Ds.max))}pi.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)De.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(De));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let d=0,u=o.count;d<u;d++)De.fromBufferAttribute(o,d),l&&(Qn.fromBufferAttribute(t,d),De.add(Qn)),n=Math.max(n,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;const d=new L,u=new L,c=new L,p=new jt,h=new jt,g=new jt,v=new L,m=new L;function f(P,b,y){d.fromBufferAttribute(i,P),u.fromBufferAttribute(i,b),c.fromBufferAttribute(i,y),p.fromBufferAttribute(a,P),h.fromBufferAttribute(a,b),g.fromBufferAttribute(a,y),u.sub(d),c.sub(d),h.sub(p),g.sub(p);const R=1/(h.x*g.y-g.x*h.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(c,-h.y).multiplyScalar(R),m.copy(c).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(R),o[P].add(v),o[b].add(v),o[y].add(v),l[P].add(m),l[b].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,b=x.length;P<b;++P){const y=x[P],R=y.start,B=y.count;for(let D=R,H=R+B;D<H;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new L,_=new L,T=new L,S=new L;function k(P){T.fromBufferAttribute(n,P),S.copy(T);const b=o[P];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(S,b);const R=_.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,R)}for(let P=0,b=x.length;P<b;++P){const y=x[P],R=y.start,B=y.count;for(let D=R,H=R+B;D<H;D+=3)k(t.getX(D+0)),k(t.getX(D+1)),k(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);const n=new L,a=new L,r=new L,o=new L,l=new L,d=new L,u=new L,c=new L;if(t)for(let p=0,h=t.count;p<h;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);n.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),u.subVectors(r,a),c.subVectors(n,a),u.cross(c),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),d.fromBufferAttribute(i,m),o.add(u),l.add(u),d.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,d.x,d.y,d.z)}else for(let p=0,h=e.count;p<h;p+=3)n.fromBufferAttribute(e,p+0),a.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),u.subVectors(r,a),c.subVectors(n,a),u.cross(c),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){const d=o.array,u=o.itemSize,c=o.normalized,p=new d.constructor(l.length*u);let h=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*u;for(let f=0;f<u;f++)p[g++]=d[h++]}return new Te(p,u,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new si,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],d=t(l,i);e.setAttribute(o,d)}const a=this.morphAttributes;for(const o in a){const l=[],d=a[o];for(let u=0,c=d.length;u<c;u++){const p=d[u],h=t(p,i);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const d=r[o];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(t[d]=l[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const d=i[l];t.data.attributes[l]=d.toJSON(t.data)}const n={};let a=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],u=[];for(let c=0,p=d.length;c<p;c++){const h=d[c];u.push(h.toJSON(t.data))}u.length>0&&(n[l]=u,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const d in n){const u=n[d];this.setAttribute(d,u.clone(e))}const a=t.morphAttributes;for(const d in a){const u=[],c=a[d];for(let p=0,h=c.length;p<h;p++)u.push(c[p].clone(e));this.morphAttributes[d]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let d=0,u=r.length;d<u;d++){const c=r[d];this.addGroup(c.start,c.count,c.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vl=new ye,En=new dl,ua=new Qs,Wl=new L,pa=new L,fa=new L,ma=new L,Fr=new L,ga=new L,Kl=new L,va=new L;class me extends di{constructor(t=new si,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){ga.set(0,0,0);for(let l=0,d=a.length;l<d;l++){const u=o[l],c=a[l];u!==0&&(Fr.fromBufferAttribute(c,t),r?ga.addScaledVector(Fr,u):ga.addScaledVector(Fr.sub(e),u))}e.add(ga)}return e}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(a),En.copy(t.ray).recast(t.near),!(ua.containsPoint(En.origin)===!1&&(En.intersectSphere(ua,Wl)===null||En.origin.distanceToSquared(Wl)>(t.far-t.near)**2))&&(Vl.copy(a).invert(),En.copy(t.ray).applyMatrix4(Vl),!(i.boundingBox!==null&&En.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,En)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,d=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,p=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],f=r[m.materialIndex],x=Math.max(m.start,h.start),M=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let _=x,T=M;_<T;_+=3){const S=o.getX(_),k=o.getX(_+1),P=o.getX(_+2);n=ba(this,f,t,i,d,u,c,S,k,P),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=g,f=v;m<f;m+=3){const x=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);n=ba(this,r,t,i,d,u,c,x,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],f=r[m.materialIndex],x=Math.max(m.start,h.start),M=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let _=x,T=M;_<T;_+=3){const S=_,k=_+1,P=_+2;n=ba(this,f,t,i,d,u,c,S,k,P),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=g,f=v;m<f;m+=3){const x=m,M=m+1,_=m+2;n=ba(this,r,t,i,d,u,c,x,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function zu(s,t,e,i,n,a,r,o){let l;if(t.side===je?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,t.side===Ui,o),l===null)return null;va.copy(o),va.applyMatrix4(s.matrixWorld);const d=e.ray.origin.distanceTo(va);return d<e.near||d>e.far?null:{distance:d,point:va.clone(),object:s}}function ba(s,t,e,i,n,a,r,o,l,d){s.getVertexPosition(o,pa),s.getVertexPosition(l,fa),s.getVertexPosition(d,ma);const u=zu(s,t,e,i,pa,fa,ma,Kl);if(u){const c=new L;Bi.getBarycoord(Kl,pa,fa,ma,c),n&&(u.uv=Bi.getInterpolatedAttribute(n,o,l,d,c,new jt)),a&&(u.uv1=Bi.getInterpolatedAttribute(a,o,l,d,c,new jt)),r&&(u.normal=Bi.getInterpolatedAttribute(r,o,l,d,c,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c:d,normal:new L,materialIndex:0};Bi.getNormal(pa,fa,ma,p.normal),u.face=p,u.barycoord=c}return u}class ta extends si{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],d=[],u=[],c=[];let p=0,h=0;g("z","y","x",-1,-1,i,e,t,r,a,0),g("z","y","x",1,-1,i,e,-t,r,a,1),g("x","z","y",1,1,t,i,e,n,r,2),g("x","z","y",1,-1,t,i,-e,n,r,3),g("x","y","z",1,-1,t,e,i,n,a,4),g("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(c,2));function g(v,m,f,x,M,_,T,S,k,P,b){const y=_/k,R=T/P,B=_/2,D=T/2,H=S/2,Y=k+1,O=P+1;let V=0,z=0;const nt=new L;for(let X=0;X<O;X++){const q=X*R-D;for(let ot=0;ot<Y;ot++){const ft=ot*y-B;nt[v]=ft*x,nt[m]=q*M,nt[f]=H,d.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[f]=S>0?1:-1,u.push(nt.x,nt.y,nt.z),c.push(ot/k),c.push(1-X/P),V+=1}}for(let X=0;X<P;X++)for(let q=0;q<k;q++){const ot=p+q+Y*X,ft=p+q+Y*(X+1),K=p+(q+1)+Y*(X+1),J=p+(q+1)+Y*X;l.push(ot,ft,J),l.push(ft,K,J),z+=6}o.addGroup(h,z,b),h+=z,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ts(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ti(s){const t={};for(let e=0;e<s.length;e++){const i=Ts(s[e]);for(const n in i)t[n]=i[n]}return t}function Hu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Nd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Vu={clone:Ts,merge:ti};var Wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vi extends Js{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wu,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Hu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Gd extends di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fn=new L,Yl=new jt,Xl=new jt;class ki extends Gd{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fn.x,fn.y).multiplyScalar(-t/fn.z),fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fn.x,fn.y).multiplyScalar(-t/fn.z)}getViewSize(t,e){return this.getViewBounds(t,Yl,Xl),e.subVectors(Xl,Yl)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ka*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,d=r.fullHeight;a+=r.offsetX*n/l,e-=r.offsetY*i/d,n*=r.width/l,i*=r.height/d}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Jn=-90,ts=1;class Yu extends di{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ki(Jn,ts,t,e);n.layers=this.layers,this.add(n);const a=new ki(Jn,ts,t,e);a.layers=this.layers,this.add(a);const r=new ki(Jn,ts,t,e);r.layers=this.layers,this.add(r);const o=new ki(Jn,ts,t,e);o.layers=this.layers,this.add(o);const l=new ki(Jn,ts,t,e);l.layers=this.layers,this.add(l);const d=new ki(Jn,ts,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,l]=e;for(const d of e)this.remove(d);if(t===nn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,d,u]=this.children,c=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,a),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,d),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,u),t.setRenderTarget(c,p,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class zd extends ni{constructor(t,e,i,n,a,r,o,l,d,u){t=t!==void 0?t:[],e=e!==void 0?e:ys,super(t,e,i,n,a,r,o,l,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xu extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new zd(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ta(5,5,5),a=new Vi({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:xn});a.uniforms.tEquirect.value=e;const r=new me(n,a),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=Ti),new Yu(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}class ju extends di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ze,this.environmentIntensity=1,this.environmentRotation=new ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class qu extends ni{constructor(t=null,e=1,i=1,n,a,r,o,l,d=xi,u=xi,c,p){super(null,r,o,l,d,u,n,a,c,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Br=new L,$u=new L,Zu=new Xt;class gn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Br.subVectors(i,e).cross($u.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Br),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Zu.getNormalMatrix(t),n=this.coplanarPoint(Br).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tn=new Qs,xa=new L;class Hd{constructor(t=new gn,e=new gn,i=new gn,n=new gn,a=new gn,r=new gn){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=nn){const i=this.planes,n=t.elements,a=n[0],r=n[1],o=n[2],l=n[3],d=n[4],u=n[5],c=n[6],p=n[7],h=n[8],g=n[9],v=n[10],m=n[11],f=n[12],x=n[13],M=n[14],_=n[15];if(i[0].setComponents(l-a,p-d,m-h,_-f).normalize(),i[1].setComponents(l+a,p+d,m+h,_+f).normalize(),i[2].setComponents(l+r,p+u,m+g,_+x).normalize(),i[3].setComponents(l-r,p-u,m-g,_-x).normalize(),i[4].setComponents(l-o,p-c,m-v,_-M).normalize(),e===nn)i[5].setComponents(l+o,p+c,m+v,_+M).normalize();else if(e===Za)i[5].setComponents(o,c,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(t){return Tn.center.set(0,0,0),Tn.radius=.7071067811865476,Tn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(xa.x=n.normal.x>0?t.max.x:t.min.x,xa.y=n.normal.y>0?t.max.y:t.min.y,xa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hl extends Js{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ja=new L,tr=new L,jl=new ye,Fs=new dl,_a=new Qs,Ur=new L,ql=new L;class Qu extends di{constructor(t=new si,e=new hl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)Ja.fromBufferAttribute(e,n-1),tr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ja.distanceTo(tr);t.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(n),_a.radius+=a,t.ray.intersectsSphere(_a)===!1)return;jl.copy(n).invert(),Fs.copy(t.ray).applyMatrix4(jl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,d=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){const h=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=d){const f=u.getX(v),x=u.getX(v+1),M=Ma(this,t,Fs,l,f,x);M&&e.push(M)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(h),f=Ma(this,t,Fs,l,v,m);f&&e.push(f)}}else{const h=Math.max(0,r.start),g=Math.min(p.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=d){const f=Ma(this,t,Fs,l,v,v+1);f&&e.push(f)}if(this.isLineLoop){const v=Ma(this,t,Fs,l,g-1,h);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ma(s,t,e,i,n,a){const r=s.geometry.attributes.position;if(Ja.fromBufferAttribute(r,n),tr.fromBufferAttribute(r,a),e.distanceSqToSegment(Ja,tr,Ur,ql)>i)return;Ur.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Ur);if(!(l<t.near||l>t.far))return{distance:l,point:ql.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const $l=new L,Zl=new L;class er extends Qu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)$l.fromBufferAttribute(e,n),Zl.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+$l.distanceTo(Zl);t.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ce extends di{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Vd extends ni{constructor(t,e,i,n,a,r,o,l,d,u=xs){if(u!==xs&&u!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===xs&&(i=Nn),i===void 0&&u===ks&&(i=Ss),super(null,n,a,r,o,l,u,i,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:xi,this.minFilter=l!==void 0?l:xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class lr extends si{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const a=[],r=[],o=[],l=[],d=new L,u=new jt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,p=3;c<=e;c++,p+=3){const h=i+c/e*n;d.x=t*Math.cos(h),d.y=t*Math.sin(h),r.push(d.x,d.y,d.z),o.push(0,0,1),u.x=(r[p]/t+1)/2,u.y=(r[p+1]/t+1)/2,l.push(u.x,u.y)}for(let c=1;c<=e;c++)a.push(c,c+1,0);this.setIndex(a),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ul extends si{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const d=this;n=Math.floor(n),a=Math.floor(a);const u=[],c=[],p=[],h=[];let g=0;const v=[],m=i/2;let f=0;x(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(p,3)),this.setAttribute("uv",new we(h,2));function x(){const _=new L,T=new L;let S=0;const k=(e-t)/i;for(let P=0;P<=a;P++){const b=[],y=P/a,R=y*(e-t)+t;for(let B=0;B<=n;B++){const D=B/n,H=D*l+o,Y=Math.sin(H),O=Math.cos(H);T.x=R*Y,T.y=-y*i+m,T.z=R*O,c.push(T.x,T.y,T.z),_.set(Y,k,O).normalize(),p.push(_.x,_.y,_.z),h.push(D,1-y),b.push(g++)}v.push(b)}for(let P=0;P<n;P++)for(let b=0;b<a;b++){const y=v[b][P],R=v[b+1][P],B=v[b+1][P+1],D=v[b][P+1];(t>0||b!==0)&&(u.push(y,R,D),S+=3),(e>0||b!==a-1)&&(u.push(R,B,D),S+=3)}d.addGroup(f,S,0),f+=S}function M(_){const T=g,S=new jt,k=new L;let P=0;const b=_===!0?t:e,y=_===!0?1:-1;for(let B=1;B<=n;B++)c.push(0,m*y,0),p.push(0,y,0),h.push(.5,.5),g++;const R=g;for(let B=0;B<=n;B++){const H=B/n*l+o,Y=Math.cos(H),O=Math.sin(H);k.x=b*O,k.y=m*y,k.z=b*Y,c.push(k.x,k.y,k.z),p.push(0,y,0),S.x=Y*.5+.5,S.y=O*.5*y+.5,h.push(S.x,S.y),g++}for(let B=0;B<n;B++){const D=T+B,H=R+B;_===!0?u.push(H,H+1,D):u.push(H+1,H,D),P+=3}d.addGroup(f,P,_===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cr extends si{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),d=o+1,u=l+1,c=t/o,p=e/l,h=[],g=[],v=[],m=[];for(let f=0;f<u;f++){const x=f*p-r;for(let M=0;M<d;M++){const _=M*c-a;g.push(_,-x,0),v.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const M=x+d*f,_=x+d*(f+1),T=x+1+d*(f+1),S=x+1+d*f;h.push(M,_,S),h.push(_,T,S)}this.setIndex(h),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.width,t.height,t.widthSegments,t.heightSegments)}}class ir extends si{constructor(t=.5,e=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],d=[],u=[];let c=t;const p=(e-t)/n,h=new L,g=new jt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const f=a+m/i*r;h.x=c*Math.cos(f),h.y=c*Math.sin(f),l.push(h.x,h.y,h.z),d.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,u.push(g.x,g.y)}c+=p}for(let v=0;v<n;v++){const m=v*(i+1);for(let f=0;f<i;f++){const x=f+m,M=x,_=x+i+1,T=x+i+2,S=x+1;o.push(M,_,S),o.push(_,T,S)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ir(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pl extends si{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let d=0;const u=[],c=new L,p=new L,h=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){const x=[],M=f/i;let _=0;f===0&&r===0?_=.5/e:f===i&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const S=T/e;c.x=-t*Math.cos(n+S*a)*Math.sin(r+M*o),c.y=t*Math.cos(r+M*o),c.z=t*Math.sin(n+S*a)*Math.sin(r+M*o),g.push(c.x,c.y,c.z),p.copy(c).normalize(),v.push(p.x,p.y,p.z),m.push(S+_,1-M),x.push(d++)}u.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){const M=u[f][x+1],_=u[f][x],T=u[f+1][x],S=u[f+1][x+1];(f!==0||r>0)&&h.push(M,_,S),(f!==i-1||l<Math.PI)&&h.push(_,T,S)}this.setIndex(h),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ju extends Js{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tp extends Js{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ep extends Gd{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,r=a+d*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ip extends ki{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ql{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class np extends er{constructor(t=10,e=10,i=4473924,n=8947848){i=new ie(i),n=new ie(n);const a=e/2,r=t/e,o=t/2,l=[],d=[];for(let p=0,h=0,g=-o;p<=e;p++,g+=r){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const v=p===a?i:n;v.toArray(d,h),h+=3,v.toArray(d,h),h+=3,v.toArray(d,h),h+=3,v.toArray(d,h),h+=3}const u=new si;u.setAttribute("position",new we(l,3)),u.setAttribute("color",new we(d,3));const c=new hl({vertexColors:!0,toneMapped:!1});super(u,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class sp extends zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Jl(s,t,e,i){const n=ap(i);switch(e){case Sd:return s*t;case Ed:return s*t;case Td:return s*t*2;case Pd:return s*t/n.components*n.byteLength;case ol:return s*t/n.components*n.byteLength;case Ad:return s*t*2/n.components*n.byteLength;case ll:return s*t*2/n.components*n.byteLength;case kd:return s*t*3/n.components*n.byteLength;case Pi:return s*t*4/n.components*n.byteLength;case cl:return s*t*4/n.components*n.byteLength;case Ga:case za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yo:case So:return Math.max(s,16)*Math.max(t,8)/4;case Mo:case wo:return Math.max(s,8)*Math.max(t,8)/2;case ko:case Eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case To:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Co:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case zo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Wa:case Ho:case Vo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Rd:case Wo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ko:case Yo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ap(s){switch(s){case rn:case Md:return{byteLength:1,components:1};case js:case yd:case $s:return{byteLength:2,components:1};case al:case rl:return{byteLength:2,components:4};case Nn:case sl:case en:return{byteLength:4,components:1};case wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wd(){let s=null,t=!1,e=null,i=null;function n(a,r){e(a,r),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function rp(s){const t=new WeakMap;function e(o,l){const d=o.array,u=o.usage,c=d.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,d,u),o.onUploadCallback();let h;if(d instanceof Float32Array)h=s.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)h=s.SHORT;else if(d instanceof Uint32Array)h=s.UNSIGNED_INT;else if(d instanceof Int32Array)h=s.INT;else if(d instanceof Int8Array)h=s.BYTE;else if(d instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:h,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:c}}function i(o,l,d){const u=l.array,c=l.updateRanges;if(s.bindBuffer(d,o),c.length===0)s.bufferSubData(d,0,u);else{c.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<c.length;h++){const g=c[p],v=c[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,c[p]=v)}c.length=p+1;for(let h=0,g=c.length;h<g;h++){const v=c[h];s.bufferSubData(d,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const d=t.get(o);if(d===void 0)t.set(o,e(o,l));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,o,l),d.version=o.version}}return{get:n,remove:a,update:r}}var op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ip=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Up="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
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
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,rf=`struct PhysicalMaterial {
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
}`,of=`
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
#endif`,lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vf=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rf=`#ifdef USE_NORMALMAP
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
#endif`,Cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,If=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yf=`float getShadowMask() {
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
}`,Xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,Zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Pm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define STANDARD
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
}`,Im=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Dm=`#define TOON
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
}`,Fm=`uniform float size;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:op,alphahash_pars_fragment:lp,alphamap_fragment:cp,alphamap_pars_fragment:dp,alphatest_fragment:hp,alphatest_pars_fragment:up,aomap_fragment:pp,aomap_pars_fragment:fp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:vp,beginnormal_vertex:bp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:Mp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:kp,color_fragment:Ep,color_pars_fragment:Tp,color_pars_vertex:Pp,color_vertex:Ap,common:Rp,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Lp,displacementmap_vertex:Dp,emissivemap_fragment:Fp,emissivemap_pars_fragment:Bp,colorspace_fragment:Up,colorspace_pars_fragment:Op,envmap_fragment:Np,envmap_common_pars_fragment:Gp,envmap_pars_fragment:zp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:Jp,envmap_vertex:Vp,fog_vertex:Wp,fog_pars_vertex:Kp,fog_fragment:Yp,fog_pars_fragment:Xp,gradientmap_pars_fragment:jp,lightmap_pars_fragment:qp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Zp,lights_pars_begin:Qp,lights_toon_fragment:tf,lights_toon_pars_fragment:ef,lights_phong_fragment:nf,lights_phong_pars_fragment:sf,lights_physical_fragment:af,lights_physical_pars_fragment:rf,lights_fragment_begin:of,lights_fragment_maps:lf,lights_fragment_end:cf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:hf,logdepthbuf_pars_vertex:uf,logdepthbuf_vertex:pf,map_fragment:ff,map_pars_fragment:mf,map_particle_fragment:gf,map_particle_pars_fragment:vf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:xf,morphinstance_vertex:_f,morphcolor_vertex:Mf,morphnormal_vertex:yf,morphtarget_pars_vertex:wf,morphtarget_vertex:Sf,normal_fragment_begin:kf,normal_fragment_maps:Ef,normal_pars_fragment:Tf,normal_pars_vertex:Pf,normal_vertex:Af,normalmap_pars_fragment:Rf,clearcoat_normal_fragment_begin:Cf,clearcoat_normal_fragment_maps:If,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:Df,opaque_fragment:Ff,packing:Bf,premultiplied_alpha_fragment:Uf,project_vertex:Of,dithering_fragment:Nf,dithering_pars_fragment:Gf,roughnessmap_fragment:zf,roughnessmap_pars_fragment:Hf,shadowmap_pars_fragment:Vf,shadowmap_pars_vertex:Wf,shadowmap_vertex:Kf,shadowmask_pars_fragment:Yf,skinbase_vertex:Xf,skinning_pars_vertex:jf,skinning_vertex:qf,skinnormal_vertex:$f,specularmap_fragment:Zf,specularmap_pars_fragment:Qf,tonemapping_fragment:Jf,tonemapping_pars_fragment:tm,transmission_fragment:em,transmission_pars_fragment:im,uv_pars_fragment:nm,uv_pars_vertex:sm,uv_vertex:am,worldpos_vertex:rm,background_vert:om,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:dm,cube_vert:hm,cube_frag:um,depth_vert:pm,depth_frag:fm,distanceRGBA_vert:mm,distanceRGBA_frag:gm,equirect_vert:vm,equirect_frag:bm,linedashed_vert:xm,linedashed_frag:_m,meshbasic_vert:Mm,meshbasic_frag:ym,meshlambert_vert:wm,meshlambert_frag:Sm,meshmatcap_vert:km,meshmatcap_frag:Em,meshnormal_vert:Tm,meshnormal_frag:Pm,meshphong_vert:Am,meshphong_frag:Rm,meshphysical_vert:Cm,meshphysical_frag:Im,meshtoon_vert:Lm,meshtoon_frag:Dm,points_vert:Fm,points_frag:Bm,shadow_vert:Um,shadow_frag:Om,sprite_vert:Nm,sprite_frag:Gm},St={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},zi={basic:{uniforms:ti([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ti([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ie(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ti([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ti([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ti([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ie(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ti([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ti([St.points,St.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ti([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ti([St.common,St.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ti([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ti([St.sprite,St.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:ti([St.common,St.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:ti([St.lights,St.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};zi.physical={uniforms:ti([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const ya={r:0,b:0,g:0},Pn=new ze,zm=new ye;function Hm(s,t,e,i,n,a,r){const o=new ie(0);let l=a===!0?0:1,d,u,c=null,p=0,h=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const T=g(M);T===null?f(o,l):T&&T.isColor&&(f(T,1),_=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,_){const T=g(_);T&&(T.isCubeTexture||T.mapping===or)?(u===void 0&&(u=new me(new ta(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Ts(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,k,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Pn.copy(_.backgroundRotation),Pn.x*=-1,Pn.y*=-1,Pn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Pn.y*=-1,Pn.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(Pn)),u.material.toneMapped=he.getTransfer(T.colorSpace)!==pe,(c!==T||p!==T.version||h!==s.toneMapping)&&(u.material.needsUpdate=!0,c=T,p=T.version,h=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(d===void 0&&(d=new me(new cr(2,2),new Vi({name:"BackgroundMaterial",uniforms:Ts(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=T,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.toneMapped=he.getTransfer(T.colorSpace)!==pe,T.matrixAutoUpdate===!0&&T.updateMatrix(),d.material.uniforms.uvTransform.value.copy(T.matrix),(c!==T||p!==T.version||h!==s.toneMapping)&&(d.material.needsUpdate=!0,c=T,p=T.version,h=s.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null))}function f(M,_){M.getRGB(ya,Nd(s)),i.buffers.color.setClear(ya.r,ya.g,ya.b,_,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),d!==void 0&&(d.geometry.dispose(),d.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:v,addToRenderList:m,dispose:x}}function Vm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=p(null);let a=n,r=!1;function o(y,R,B,D,H){let Y=!1;const O=c(D,B,R);a!==O&&(a=O,d(a.object)),Y=h(y,D,B,H),Y&&g(y,D,B,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,_(y,R,B,D),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function d(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function c(y,R,B){const D=B.wireframe===!0;let H=i[y.id];H===void 0&&(H={},i[y.id]=H);let Y=H[R.id];Y===void 0&&(Y={},H[R.id]=Y);let O=Y[D];return O===void 0&&(O=p(l()),Y[D]=O),O}function p(y){const R=[],B=[],D=[];for(let H=0;H<e;H++)R[H]=0,B[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:D,object:y,attributes:{},index:null}}function h(y,R,B,D){const H=a.attributes,Y=R.attributes;let O=0;const V=B.getAttributes();for(const z in V)if(V[z].location>=0){const X=H[z];let q=Y[z];if(q===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),X===void 0||X.attribute!==q||q&&X.data!==q.data)return!0;O++}return a.attributesNum!==O||a.index!==D}function g(y,R,B,D){const H={},Y=R.attributes;let O=0;const V=B.getAttributes();for(const z in V)if(V[z].location>=0){let X=Y[z];X===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(X=y.instanceColor));const q={};q.attribute=X,X&&X.data&&(q.data=X.data),H[z]=q,O++}a.attributes=H,a.attributesNum=O,a.index=D}function v(){const y=a.newAttributes;for(let R=0,B=y.length;R<B;R++)y[R]=0}function m(y){f(y,0)}function f(y,R){const B=a.newAttributes,D=a.enabledAttributes,H=a.attributeDivisors;B[y]=1,D[y]===0&&(s.enableVertexAttribArray(y),D[y]=1),H[y]!==R&&(s.vertexAttribDivisor(y,R),H[y]=R)}function x(){const y=a.newAttributes,R=a.enabledAttributes;for(let B=0,D=R.length;B<D;B++)R[B]!==y[B]&&(s.disableVertexAttribArray(B),R[B]=0)}function M(y,R,B,D,H,Y,O){O===!0?s.vertexAttribIPointer(y,R,B,H,Y):s.vertexAttribPointer(y,R,B,D,H,Y)}function _(y,R,B,D){v();const H=D.attributes,Y=B.getAttributes(),O=R.defaultAttributeValues;for(const V in Y){const z=Y[V];if(z.location>=0){let nt=H[V];if(nt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){const X=nt.normalized,q=nt.itemSize,ot=t.get(nt);if(ot===void 0)continue;const ft=ot.buffer,K=ot.type,J=ot.bytesPerElement,at=K===s.INT||K===s.UNSIGNED_INT||nt.gpuType===sl;if(nt.isInterleavedBufferAttribute){const st=nt.data,Et=st.stride,Ct=nt.offset;if(st.isInstancedInterleavedBuffer){for(let Dt=0;Dt<z.locationSize;Dt++)f(z.location+Dt,st.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Dt=0;Dt<z.locationSize;Dt++)m(z.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,ft);for(let Dt=0;Dt<z.locationSize;Dt++)M(z.location+Dt,q/z.locationSize,K,X,Et*J,(Ct+q/z.locationSize*Dt)*J,at)}else{if(nt.isInstancedBufferAttribute){for(let st=0;st<z.locationSize;st++)f(z.location+st,nt.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let st=0;st<z.locationSize;st++)m(z.location+st);s.bindBuffer(s.ARRAY_BUFFER,ft);for(let st=0;st<z.locationSize;st++)M(z.location+st,q/z.locationSize,K,X,q*J,q/z.locationSize*st*J,at)}}else if(O!==void 0){const X=O[V];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(z.location,X);break;case 3:s.vertexAttrib3fv(z.location,X);break;case 4:s.vertexAttrib4fv(z.location,X);break;default:s.vertexAttrib1fv(z.location,X)}}}}x()}function T(){P();for(const y in i){const R=i[y];for(const B in R){const D=R[B];for(const H in D)u(D[H].object),delete D[H];delete R[B]}delete i[y]}}function S(y){if(i[y.id]===void 0)return;const R=i[y.id];for(const B in R){const D=R[B];for(const H in D)u(D[H].object),delete D[H];delete R[B]}delete i[y.id]}function k(y){for(const R in i){const B=i[R];if(B[y.id]===void 0)continue;const D=B[y.id];for(const H in D)u(D[H].object),delete D[H];delete B[y.id]}}function P(){b(),r=!0,a!==n&&(a=n,d(a.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Wm(s,t,e){let i;function n(d){i=d}function a(d,u){s.drawArrays(i,d,u),e.update(u,i,1)}function r(d,u,c){c!==0&&(s.drawArraysInstanced(i,d,u,c),e.update(u,i,c))}function o(d,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,u,0,c);let h=0;for(let g=0;g<c;g++)h+=u[g];e.update(h,i,1)}function l(d,u,c,p){if(c===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<d.length;g++)r(d[g],u[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(i,d,0,u,0,p,0,c);let g=0;for(let v=0;v<c;v++)g+=u[v]*p[v];e.update(g,i,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Km(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const k=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(k){return!(k!==Pi&&i.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(k){const P=k===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==rn&&i.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==en&&!P)}function l(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const u=l(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const c=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:c,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:S}}function Ym(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new gn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,p){const h=c.length!==0||p||i!==0||n;return n=p,i=c.length,h},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(c,p){e=u(c,p,0)},this.setState=function(c,p,h){const g=c.clippingPlanes,v=c.clipIntersection,m=c.clipShadows,f=s.get(c);if(!n||g===null||g.length===0||a&&!m)a?u(null):d();else{const x=a?0:i,M=x*4;let _=f.clippingState||null;l.value=_,_=u(g,p,M,h);for(let T=0;T!==M;++T)_[T]=e[T];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function d(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(c,p,h,g){const v=c!==null?c.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=h+v*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,_=h;M!==v;++M,_+=4)r.copy(c[M]).applyMatrix4(x,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Xm(s){let t=new WeakMap;function e(r,o){return o===bo?r.mapping=ys:o===xo&&(r.mapping=ws),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===bo||o===xo)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const d=new Xu(l.height);return d.fromEquirectangularTexture(s,r),t.set(r,d),r.addEventListener("dispose",n),e(d.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const gs=4,tc=[.125,.215,.35,.446,.526,.582],Fn=20,Or=new ep,ec=new ie;let Nr=null,Gr=0,zr=0,Hr=!1;const Cn=(1+Math.sqrt(5))/2,es=1/Cn,ic=[new L(-Cn,es,0),new L(Cn,es,0),new L(-es,0,Cn),new L(es,0,Cn),new L(0,Cn,-es),new L(0,Cn,es),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class nc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Nr=this._renderer.getRenderTarget(),Gr=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nr,Gr,zr),this._renderer.xr.enabled=Hr,t.scissorTest=!1,wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nr=this._renderer.getRenderTarget(),Gr=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:$s,format:Pi,colorSpace:Es,depthBuffer:!1},n=sc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sc(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(a)),this._blurMaterial=qm(a,t,e)}return n}_compileMaterial(t){const e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Or)}_sceneToCubeUV(t,e,i,n){const o=new ki(90,1,e,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,c=u.autoClear,p=u.toneMapping;u.getClearColor(ec),u.toneMapping=_n,u.autoClear=!1;const h=new tn({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new me(new ta,h);let v=!1;const m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,v=!0):(h.color.copy(ec),v=!0);for(let f=0;f<6;f++){const x=f%3;x===0?(o.up.set(0,l[f],0),o.lookAt(d[f],0,0)):x===1?(o.up.set(0,0,l[f]),o.lookAt(0,d[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,d[f]));const M=this._cubeSize;wa(n,x*M,f>2?M:0,M,M),u.setRenderTarget(n),v&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=c,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===ys||t.mapping===ws;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ac());const a=n?this._cubemapMaterial:this._equirectMaterial,r=new me(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;wa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Or)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let a=1;a<n;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=ic[(n-a-1)%ic.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,n,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",a),this._halfBlur(r,t,i,i,n,"longitudinal",a)}_halfBlur(t,e,i,n,a,r,o){const l=this._renderer,d=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,c=new me(this._lodPlanes[n],d),p=d.uniforms,h=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*h):2*Math.PI/(2*Fn-1),v=a/g,m=isFinite(a)?1+Math.floor(u*v):Fn;m>Fn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fn}`);const f=[];let x=0;for(let k=0;k<Fn;++k){const P=k/v,b=Math.exp(-P*P/2);f.push(b),k===0?x+=b:k<m&&(x+=2*b)}for(let k=0;k<f.length;k++)f[k]=f[k]/x;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=r==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-i;const _=this._sizeLods[n],T=3*_*(n>M-gs?n-M+gs:0),S=4*(this._cubeSize-_);wa(e,T,S,3*_,2*_),l.setRenderTarget(e),l.render(c,Or)}}function jm(s){const t=[],e=[],i=[];let n=s;const a=s-gs+1+tc.length;for(let r=0;r<a;r++){const o=Math.pow(2,n);e.push(o);let l=1/o;r>s-gs?l=tc[r-s+gs-1]:r===0&&(l=0),i.push(l);const d=1/(o-2),u=-d,c=1+d,p=[u,u,c,u,c,c,u,u,c,c,u,c],h=6,g=6,v=3,m=2,f=1,x=new Float32Array(v*g*h),M=new Float32Array(m*g*h),_=new Float32Array(f*g*h);for(let S=0;S<h;S++){const k=S%3*2/3-1,P=S>2?0:-1,b=[k,P,0,k+2/3,P,0,k+2/3,P+1,0,k,P,0,k+2/3,P+1,0,k,P+1,0];x.set(b,v*g*S),M.set(p,m*g*S);const y=[S,S,S,S,S,S];_.set(y,f*g*S)}const T=new si;T.setAttribute("position",new Te(x,v)),T.setAttribute("uv",new Te(M,m)),T.setAttribute("faceIndex",new Te(_,f)),t.push(T),n>gs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function sc(s,t,e){const i=new Gn(s,t,e);return i.texture.mapping=or,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wa(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function qm(s,t,e){const i=new Float32Array(Fn),n=new L(0,1,0);return new Vi({name:"SphericalGaussianBlur",defines:{n:Fn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:fl(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function ac(){return new Vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function rc(){return new Vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function fl(){return`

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
	`}function $m(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,d=l===bo||l===xo,u=l===ys||l===ws;if(d||u){let c=t.get(o);const p=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new nc(s)),c=d?e.fromEquirectangular(o,c):e.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),c.texture;if(c!==void 0)return c.texture;{const h=o.image;return d&&h&&h.height>0||u&&h&&n(h)?(e===null&&(e=new nc(s)),c=d?e.fromEquirectangular(o):e.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),o.addEventListener("dispose",a),c.texture):null}}}return o}function n(o){let l=0;const d=6;for(let u=0;u<d;u++)o[u]!==void 0&&l++;return l===d}function a(o){const l=o.target;l.removeEventListener("dispose",a);const d=t.get(l);d!==void 0&&(t.delete(l),d.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Zm(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&ps("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Qm(s,t,e,i){const n={},a=new WeakMap;function r(c){const p=c.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",r),delete n[p.id];const h=a.get(p);h&&(t.remove(h),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(c,p){return n[p.id]===!0||(p.addEventListener("dispose",r),n[p.id]=!0,e.memory.geometries++),p}function l(c){const p=c.attributes;for(const h in p)t.update(p[h],s.ARRAY_BUFFER)}function d(c){const p=[],h=c.index,g=c.attributes.position;let v=0;if(h!==null){const x=h.array;v=h.version;for(let M=0,_=x.length;M<_;M+=3){const T=x[M+0],S=x[M+1],k=x[M+2];p.push(T,S,S,k,k,T)}}else if(g!==void 0){const x=g.array;v=g.version;for(let M=0,_=x.length/3-1;M<_;M+=3){const T=M+0,S=M+1,k=M+2;p.push(T,S,S,k,k,T)}}else return;const m=new(Id(p)?Od:Ud)(p,1);m.version=v;const f=a.get(c);f&&t.remove(f),a.set(c,m)}function u(c){const p=a.get(c);if(p){const h=c.index;h!==null&&p.version<h.version&&d(c)}else d(c);return a.get(c)}return{get:o,update:l,getWireframeAttribute:u}}function Jm(s,t,e){let i;function n(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,h){s.drawElements(i,h,a,p*r),e.update(h,i,1)}function d(p,h,g){g!==0&&(s.drawElementsInstanced(i,h,a,p*r,g),e.update(h,i,g))}function u(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,p,0,g);let m=0;for(let f=0;f<g;f++)m+=h[f];e.update(m,i,1)}function c(p,h,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)d(p[f]/r,h[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,a,p,0,v,0,g);let f=0;for(let x=0;x<g;x++)f+=h[x]*v[x];e.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=c}function t0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function e0(s,t,e){const i=new WeakMap,n=new ke;function a(r,o,l){const d=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==c){let y=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var h=y;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let T=o.attributes.position.count*_,S=1;T>t.maxTextureSize&&(S=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const k=new Float32Array(T*S*4*c),P=new Dd(k,T,S,c);P.type=en,P.needsUpdate=!0;const b=_*4;for(let R=0;R<c;R++){const B=f[R],D=x[R],H=M[R],Y=T*S*4*R;for(let O=0;O<B.count;O++){const V=O*b;g===!0&&(n.fromBufferAttribute(B,O),k[Y+V+0]=n.x,k[Y+V+1]=n.y,k[Y+V+2]=n.z,k[Y+V+3]=0),v===!0&&(n.fromBufferAttribute(D,O),k[Y+V+4]=n.x,k[Y+V+5]=n.y,k[Y+V+6]=n.z,k[Y+V+7]=0),m===!0&&(n.fromBufferAttribute(H,O),k[Y+V+8]=n.x,k[Y+V+9]=n.y,k[Y+V+10]=n.z,k[Y+V+11]=H.itemSize===4?n.w:1)}}p={count:c,texture:P,size:new jt(T,S)},i.set(o,p),o.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<d.length;m++)g+=d[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",d)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:a}}function i0(s,t,e,i){let n=new WeakMap;function a(l){const d=i.render.frame,u=l.geometry,c=t.get(l,u);if(n.get(c)!==d&&(t.update(c),n.set(c,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==d&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;n.get(p)!==d&&(p.update(),n.set(p,d))}return c}function r(){n=new WeakMap}function o(l){const d=l.target;d.removeEventListener("dispose",o),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:r}}const Kd=new ni,oc=new Vd(1,1),Yd=new Dd,Xd=new Cu,jd=new zd,lc=[],cc=[],dc=new Float32Array(16),hc=new Float32Array(9),uc=new Float32Array(4);function Ps(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=lc[n];if(a===void 0&&(a=new Float32Array(n),lc[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ie(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function dr(s,t){let e=cc[t];e===void 0&&(e=new Int32Array(t),cc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function n0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function s0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Ie(e,t)}}function a0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Ie(e,t)}}function r0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Ie(e,t)}}function o0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;uc.set(i),s.uniformMatrix2fv(this.addr,!1,uc),Ie(e,i)}}function l0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;hc.set(i),s.uniformMatrix3fv(this.addr,!1,hc),Ie(e,i)}}function c0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;dc.set(i),s.uniformMatrix4fv(this.addr,!1,dc),Ie(e,i)}}function d0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function h0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Ie(e,t)}}function u0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Ie(e,t)}}function p0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Ie(e,t)}}function f0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function m0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Ie(e,t)}}function g0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Ie(e,t)}}function v0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Ie(e,t)}}function b0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?(oc.compareFunction=Cd,a=oc):a=Kd,e.setTexture2D(t||a,n)}function x0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Xd,n)}function _0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||jd,n)}function M0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Yd,n)}function y0(s){switch(s){case 5126:return n0;case 35664:return s0;case 35665:return a0;case 35666:return r0;case 35674:return o0;case 35675:return l0;case 35676:return c0;case 5124:case 35670:return d0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return p0;case 5125:return f0;case 36294:return m0;case 36295:return g0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return M0}}function w0(s,t){s.uniform1fv(this.addr,t)}function S0(s,t){const e=Ps(t,this.size,2);s.uniform2fv(this.addr,e)}function k0(s,t){const e=Ps(t,this.size,3);s.uniform3fv(this.addr,e)}function E0(s,t){const e=Ps(t,this.size,4);s.uniform4fv(this.addr,e)}function T0(s,t){const e=Ps(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function P0(s,t){const e=Ps(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function A0(s,t){const e=Ps(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function R0(s,t){s.uniform1iv(this.addr,t)}function C0(s,t){s.uniform2iv(this.addr,t)}function I0(s,t){s.uniform3iv(this.addr,t)}function L0(s,t){s.uniform4iv(this.addr,t)}function D0(s,t){s.uniform1uiv(this.addr,t)}function F0(s,t){s.uniform2uiv(this.addr,t)}function B0(s,t){s.uniform3uiv(this.addr,t)}function U0(s,t){s.uniform4uiv(this.addr,t)}function O0(s,t,e){const i=this.cache,n=t.length,a=dr(e,n);Ce(i,a)||(s.uniform1iv(this.addr,a),Ie(i,a));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||Kd,a[r])}function N0(s,t,e){const i=this.cache,n=t.length,a=dr(e,n);Ce(i,a)||(s.uniform1iv(this.addr,a),Ie(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Xd,a[r])}function G0(s,t,e){const i=this.cache,n=t.length,a=dr(e,n);Ce(i,a)||(s.uniform1iv(this.addr,a),Ie(i,a));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||jd,a[r])}function z0(s,t,e){const i=this.cache,n=t.length,a=dr(e,n);Ce(i,a)||(s.uniform1iv(this.addr,a),Ie(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Yd,a[r])}function H0(s){switch(s){case 5126:return w0;case 35664:return S0;case 35665:return k0;case 35666:return E0;case 35674:return T0;case 35675:return P0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return I0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return F0;case 36295:return B0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return z0}}class V0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=y0(e.type)}}class W0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H0(e.type)}}class K0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const Vr=/(\w+)(\])?(\[|\.)?/g;function pc(s,t){s.seq.push(t),s.map[t.id]=t}function Y0(s,t,e){const i=s.name,n=i.length;for(Vr.lastIndex=0;;){const a=Vr.exec(i),r=Vr.lastIndex;let o=a[1];const l=a[2]==="]",d=a[3];if(l&&(o=o|0),d===void 0||d==="["&&r+2===n){pc(e,d===void 0?new V0(o,s,t):new W0(o,s,t));break}else{let c=e.map[o];c===void 0&&(c=new K0(o),pc(e,c)),e=c}}}class Ya{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const a=t.getActiveUniform(e,n),r=t.getUniformLocation(e,a.name);Y0(a,r,this)}}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function fc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const X0=37297;let j0=0;function q0(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const mc=new Xt;function $0(s){he._getMatrix(mc,he.workingColorSpace,s);const t=`mat3( ${mc.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case $a:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function gc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+q0(s.getShaderSource(t),r)}else return n}function Z0(s,t){const e=$0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q0(s,t){let e;switch(t){case eu:e="Linear";break;case iu:e="Reinhard";break;case nu:e="Cineon";break;case su:e="ACESFilmic";break;case ru:e="AgX";break;case ou:e="Neutral";break;case au:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Sa=new L;function J0(){he.getLuminanceCoefficients(Sa);const s=Sa.x.toFixed(4),t=Sa.y.toFixed(4),e=Sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function eg(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ig(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Vs(s){return s!==""}function vc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(s){return s.replace(ng,ag)}const sg=new Map;function ag(s,t){let e=qt[t];if(e===void 0){const i=sg.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return jo(e)}const rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xc(s){return s.replace(rg,og)}function og(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function _c(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function lg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===bd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Dh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function cg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ys:case ws:t="ENVMAP_TYPE_CUBE";break;case or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ws:t="ENVMAP_MODE_REFRACTION";break}return t}function hg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xd:t="ENVMAP_BLENDING_MULTIPLY";break;case Jh:t="ENVMAP_BLENDING_MIX";break;case tu:t="ENVMAP_BLENDING_ADD";break}return t}function ug(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function pg(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=lg(e),d=cg(e),u=dg(e),c=hg(e),p=ug(e),h=tg(e),g=eg(a),v=n.createProgram();let m,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),f.length>0&&(f+=`
`)):(m=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),f=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?qt.tonemapping_pars_fragment:"",e.toneMapping!==_n?Q0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Z0("linearToOutputTexel",e.outputColorSpace),J0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),r=jo(r),r=vc(r,e),r=bc(r,e),o=jo(o),o=vc(o,e),o=bc(o,e),r=xc(r),o=xc(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=x+m+r,_=x+f+o,T=fc(n,n.VERTEX_SHADER,M),S=fc(n,n.FRAGMENT_SHADER,_);n.attachShader(v,T),n.attachShader(v,S),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function k(R){if(s.debug.checkShaderErrors){const B=n.getProgramInfoLog(v).trim(),D=n.getShaderInfoLog(T).trim(),H=n.getShaderInfoLog(S).trim();let Y=!0,O=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,T,S);else{const V=gc(n,T,"vertex"),z=gc(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+V+`
`+z)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(D===""||H==="")&&(O=!1);O&&(R.diagnostics={runnable:Y,programLog:B,vertexShader:{log:D,prefix:m},fragmentShader:{log:H,prefix:f}})}n.deleteShader(T),n.deleteShader(S),P=new Ya(n,v),b=ig(n,v)}let P;this.getUniforms=function(){return P===void 0&&k(this),P};let b;this.getAttributes=function(){return b===void 0&&k(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(v,X0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=S,this}let fg=0;class mg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new gg(t),e.set(t,i)),i}}class gg{constructor(t){this.id=fg++,this.code=t,this.usedTimes=0}}function vg(s,t,e,i,n,a,r){const o=new Fd,l=new mg,d=new Set,u=[],c=n.logarithmicDepthBuffer,p=n.vertexTextures;let h=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return d.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,B,D){const H=B.fog,Y=D.geometry,O=b.isMeshStandardMaterial?B.environment:null,V=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),z=V&&V.mapping===or?V.image.height:null,nt=g[b.type];b.precision!==null&&(h=n.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const X=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,q=X!==void 0?X.length:0;let ot=0;Y.morphAttributes.position!==void 0&&(ot=1),Y.morphAttributes.normal!==void 0&&(ot=2),Y.morphAttributes.color!==void 0&&(ot=3);let ft,K,J,at;if(nt){const de=zi[nt];ft=de.vertexShader,K=de.fragmentShader}else ft=b.vertexShader,K=b.fragmentShader,l.update(b),J=l.getVertexShaderID(b),at=l.getFragmentShaderID(b);const st=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Ct=D.isInstancedMesh===!0,Dt=D.isBatchedMesh===!0,Ot=!!b.map,Tt=!!b.matcap,Yt=!!V,I=!!b.aoMap,Wt=!!b.lightMap,ct=!!b.bumpMap,mt=!!b.normalMap,lt=!!b.displacementMap,Ut=!!b.emissiveMap,dt=!!b.metalnessMap,A=!!b.roughnessMap,w=b.anisotropy>0,G=b.clearcoat>0,$=b.dispersion>0,tt=b.iridescence>0,Z=b.sheen>0,_t=b.transmission>0,xt=w&&!!b.anisotropyMap,pt=G&&!!b.clearcoatMap,gt=G&&!!b.clearcoatNormalMap,et=G&&!!b.clearcoatRoughnessMap,vt=tt&&!!b.iridescenceMap,kt=tt&&!!b.iridescenceThicknessMap,wt=Z&&!!b.sheenColorMap,bt=Z&&!!b.sheenRoughnessMap,Gt=!!b.specularMap,Nt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,F=_t&&!!b.transmissionMap,yt=_t&&!!b.thicknessMap,Q=!!b.gradientMap,it=!!b.alphaMap,At=b.alphaTest>0,Pt=!!b.alphaHash,Ht=!!b.extensions;let ge=_n;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ge=s.toneMapping);const Ae={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:ft,fragmentShader:K,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:at,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:Dt,batchingColor:Dt&&D._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&D.instanceColor!==null,instancingMorph:Ct&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Es,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:Tt,envMap:Yt,envMapMode:Yt&&V.mapping,envMapCubeUVHeight:z,aoMap:I,lightMap:Wt,bumpMap:ct,normalMap:mt,displacementMap:p&&lt,emissiveMap:Ut,normalMapObjectSpace:mt&&b.normalMapType===uu,normalMapTangentSpace:mt&&b.normalMapType===hu,metalnessMap:dt,roughnessMap:A,anisotropy:w,anisotropyMap:xt,clearcoat:G,clearcoatMap:pt,clearcoatNormalMap:gt,clearcoatRoughnessMap:et,dispersion:$,iridescence:tt,iridescenceMap:vt,iridescenceThicknessMap:kt,sheen:Z,sheenColorMap:wt,sheenRoughnessMap:bt,specularMap:Gt,specularColorMap:Nt,specularIntensityMap:Zt,transmission:_t,transmissionMap:F,thicknessMap:yt,gradientMap:Q,opaque:b.transparent===!1&&b.blending===bs&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:At,alphaHash:Pt,combine:b.combine,mapUv:Ot&&v(b.map.channel),aoMapUv:I&&v(b.aoMap.channel),lightMapUv:Wt&&v(b.lightMap.channel),bumpMapUv:ct&&v(b.bumpMap.channel),normalMapUv:mt&&v(b.normalMap.channel),displacementMapUv:lt&&v(b.displacementMap.channel),emissiveMapUv:Ut&&v(b.emissiveMap.channel),metalnessMapUv:dt&&v(b.metalnessMap.channel),roughnessMapUv:A&&v(b.roughnessMap.channel),anisotropyMapUv:xt&&v(b.anisotropyMap.channel),clearcoatMapUv:pt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(b.sheenRoughnessMap.channel),specularMapUv:Gt&&v(b.specularMap.channel),specularColorMapUv:Nt&&v(b.specularColorMap.channel),specularIntensityMapUv:Zt&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:yt&&v(b.thicknessMap.channel),alphaMapUv:it&&v(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(mt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Y.attributes.uv&&(Ot||it),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:Et,skinning:D.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ot,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&he.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&he.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===bi,flipSided:b.side===je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ht&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&b.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ae.vertexUv1s=d.has(1),Ae.vertexUv2s=d.has(2),Ae.vertexUv3s=d.has(3),d.clear(),Ae}function f(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(x(y,b),M(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function x(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const y=g[b.type];let R;if(y){const B=zi[y];R=Vu.clone(B.uniforms)}else R=b.uniforms;return R}function T(b,y){let R;for(let B=0,D=u.length;B<D;B++){const H=u[B];if(H.cacheKey===y){R=H,++R.usedTimes;break}}return R===void 0&&(R=new pg(s,y,b,a),u.push(R)),R}function S(b){if(--b.usedTimes===0){const y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function k(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:k,programs:u,dispose:P}}function bg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function xg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Mc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yc(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(c,p,h,g,v,m){let f=s[t];return f===void 0?(f={id:c.id,object:c,geometry:p,material:h,groupOrder:g,renderOrder:c.renderOrder,z:v,group:m},s[t]=f):(f.id=c.id,f.object=c,f.geometry=p,f.material=h,f.groupOrder=g,f.renderOrder=c.renderOrder,f.z=v,f.group=m),t++,f}function o(c,p,h,g,v,m){const f=r(c,p,h,g,v,m);h.transmission>0?i.push(f):h.transparent===!0?n.push(f):e.push(f)}function l(c,p,h,g,v,m){const f=r(c,p,h,g,v,m);h.transmission>0?i.unshift(f):h.transparent===!0?n.unshift(f):e.unshift(f)}function d(c,p){e.length>1&&e.sort(c||xg),i.length>1&&i.sort(p||Mc),n.length>1&&n.sort(p||Mc)}function u(){for(let c=t,p=s.length;c<p;c++){const h=s[c];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:u,sort:d}}function _g(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new yc,s.set(i,[r])):n>=a.length?(r=new yc,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Mg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ie};break;case"SpotLight":e={position:new L,direction:new L,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function yg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let wg=0;function Sg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function kg(s){const t=new Mg,e=yg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new L);const n=new L,a=new ye,r=new ye;function o(d){let u=0,c=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,g=0,v=0,m=0,f=0,x=0,M=0,_=0,T=0,S=0,k=0;d.sort(Sg);for(let b=0,y=d.length;b<y;b++){const R=d[b],B=R.color,D=R.intensity,H=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=B.r*D,c+=B.g*D,p+=B.b*D;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],D);k++}else if(R.isDirectionalLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const V=R.shadow,z=e.get(R);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.directionalShadow[h]=z,i.directionalShadowMap[h]=Y,i.directionalShadowMatrix[h]=R.shadow.matrix,x++}i.directional[h]=O,h++}else if(R.isSpotLight){const O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(B).multiplyScalar(D),O.distance=H,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[v]=O;const V=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,V.updateMatrices(R),R.castShadow&&S++),i.spotLightMatrix[v]=V.matrix,R.castShadow){const z=e.get(R);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=Y,_++}v++}else if(R.isRectAreaLight){const O=t.get(R);O.color.copy(B).multiplyScalar(D),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=O,m++}else if(R.isPointLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const V=R.shadow,z=e.get(R);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=O,g++}else if(R.isHemisphereLight){const O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(D),O.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[f]=O,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=p;const P=i.hash;(P.directionalLength!==h||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==x||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==T||P.numLightProbes!==k)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=k,P.directionalLength=h,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=x,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=T,P.numLightProbes=k,i.version=wg++)}function l(d,u){let c=0,p=0,h=0,g=0,v=0;const m=u.matrixWorldInverse;for(let f=0,x=d.length;f<x;f++){const M=d[f];if(M.isDirectionalLight){const _=i.directional[c];_.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),c++}else if(M.isSpotLight){const _=i.spot[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),h++}else if(M.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=i.point[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function wc(s){const t=new kg(s),e=[],i=[];function n(u){d.camera=u,e.length=0,i.length=0}function a(u){e.push(u)}function r(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const d={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:d,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Eg(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new wc(s),t.set(n,[o])):a>=r.length?(o=new wc(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pg=`uniform sampler2D shadow_pass;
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
}`;function Ag(s,t,e){let i=new Hd;const n=new jt,a=new jt,r=new ke,o=new Ju({depthPacking:du}),l=new tp,d={},u=e.maxTextureSize,c={[Ui]:je,[je]:Ui,[bi]:bi},p=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Tg,fragmentShader:Pg}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const g=new si;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new me(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bd;let f=this.type;this.render=function(S,k,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const b=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),B=s.state;B.setBlending(xn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const D=f!==Ji&&this.type===Ji,H=f===Ji&&this.type!==Ji;for(let Y=0,O=S.length;Y<O;Y++){const V=S[Y],z=V.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);const nt=z.getFrameExtents();if(n.multiply(nt),a.copy(z.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(a.x=Math.floor(u/nt.x),n.x=a.x*nt.x,z.mapSize.x=a.x),n.y>u&&(a.y=Math.floor(u/nt.y),n.y=a.y*nt.y,z.mapSize.y=a.y)),z.map===null||D===!0||H===!0){const q=this.type!==Ji?{minFilter:xi,magFilter:xi}:{};z.map!==null&&z.map.dispose(),z.map=new Gn(n.x,n.y,q),z.map.texture.name=V.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const X=z.getViewportCount();for(let q=0;q<X;q++){const ot=z.getViewport(q);r.set(a.x*ot.x,a.y*ot.y,a.x*ot.z,a.y*ot.w),B.viewport(r),z.updateMatrices(V,q),i=z.getFrustum(),_(k,P,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===Ji&&x(z,P),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(b,y,R)};function x(S,k){const P=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Gn(n.x,n.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(k,null,P,p,v,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(k,null,P,h,v,null)}function M(S,k,P,b){let y=null;const R=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)y=R;else if(y=P.isPointLight===!0?l:o,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const B=y.uuid,D=k.uuid;let H=d[B];H===void 0&&(H={},d[B]=H);let Y=H[D];Y===void 0&&(Y=y.clone(),H[D]=Y,k.addEventListener("dispose",T)),y=Y}if(y.visible=k.visible,y.wireframe=k.wireframe,b===Ji?y.side=k.shadowSide!==null?k.shadowSide:k.side:y.side=k.shadowSide!==null?k.shadowSide:c[k.side],y.alphaMap=k.alphaMap,y.alphaTest=k.alphaTest,y.map=k.map,y.clipShadows=k.clipShadows,y.clippingPlanes=k.clippingPlanes,y.clipIntersection=k.clipIntersection,y.displacementMap=k.displacementMap,y.displacementScale=k.displacementScale,y.displacementBias=k.displacementBias,y.wireframeLinewidth=k.wireframeLinewidth,y.linewidth=k.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=s.properties.get(y);B.light=P}return y}function _(S,k,P,b,y){if(S.visible===!1)return;if(S.layers.test(k.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Ji)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);const D=t.update(S),H=S.material;if(Array.isArray(H)){const Y=D.groups;for(let O=0,V=Y.length;O<V;O++){const z=Y[O],nt=H[z.materialIndex];if(nt&&nt.visible){const X=M(S,nt,b,y);S.onBeforeShadow(s,S,k,P,D,X,z),s.renderBufferDirect(P,null,D,X,S,z),S.onAfterShadow(s,S,k,P,D,X,z)}}}else if(H.visible){const Y=M(S,H,b,y);S.onBeforeShadow(s,S,k,P,D,Y,null),s.renderBufferDirect(P,null,D,Y,S,null),S.onAfterShadow(s,S,k,P,D,Y,null)}}const B=S.children;for(let D=0,H=B.length;D<H;D++)_(B[D],k,P,b,y)}function T(S){S.target.removeEventListener("dispose",T);for(const P in d){const b=d[P],y=S.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const Rg={[ho]:uo,[po]:go,[fo]:vo,[Ms]:mo,[uo]:ho,[go]:po,[vo]:fo,[mo]:Ms};function Cg(s,t){function e(){let F=!1;const yt=new ke;let Q=null;const it=new ke(0,0,0,0);return{setMask:function(At){Q!==At&&!F&&(s.colorMask(At,At,At,At),Q=At)},setLocked:function(At){F=At},setClear:function(At,Pt,Ht,ge,Ae){Ae===!0&&(At*=ge,Pt*=ge,Ht*=ge),yt.set(At,Pt,Ht,ge),it.equals(yt)===!1&&(s.clearColor(At,Pt,Ht,ge),it.copy(yt))},reset:function(){F=!1,Q=null,it.set(-1,0,0,0)}}}function i(){let F=!1,yt=!1,Q=null,it=null,At=null;return{setReversed:function(Pt){if(yt!==Pt){const Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const ge=At;At=null,this.setClear(ge)}yt=Pt},getReversed:function(){return yt},setTest:function(Pt){Pt?st(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(Pt){Q!==Pt&&!F&&(s.depthMask(Pt),Q=Pt)},setFunc:function(Pt){if(yt&&(Pt=Rg[Pt]),it!==Pt){switch(Pt){case ho:s.depthFunc(s.NEVER);break;case uo:s.depthFunc(s.ALWAYS);break;case po:s.depthFunc(s.LESS);break;case Ms:s.depthFunc(s.LEQUAL);break;case fo:s.depthFunc(s.EQUAL);break;case mo:s.depthFunc(s.GEQUAL);break;case go:s.depthFunc(s.GREATER);break;case vo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=Pt}},setLocked:function(Pt){F=Pt},setClear:function(Pt){At!==Pt&&(yt&&(Pt=1-Pt),s.clearDepth(Pt),At=Pt)},reset:function(){F=!1,Q=null,it=null,At=null,yt=!1}}}function n(){let F=!1,yt=null,Q=null,it=null,At=null,Pt=null,Ht=null,ge=null,Ae=null;return{setTest:function(de){F||(de?st(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(de){yt!==de&&!F&&(s.stencilMask(de),yt=de)},setFunc:function(de,ai,_i){(Q!==de||it!==ai||At!==_i)&&(s.stencilFunc(de,ai,_i),Q=de,it=ai,At=_i)},setOp:function(de,ai,_i){(Pt!==de||Ht!==ai||ge!==_i)&&(s.stencilOp(de,ai,_i),Pt=de,Ht=ai,ge=_i)},setLocked:function(de){F=de},setClear:function(de){Ae!==de&&(s.clearStencil(de),Ae=de)},reset:function(){F=!1,yt=null,Q=null,it=null,At=null,Pt=null,Ht=null,ge=null,Ae=null}}}const a=new e,r=new i,o=new n,l=new WeakMap,d=new WeakMap;let u={},c={},p=new WeakMap,h=[],g=null,v=!1,m=null,f=null,x=null,M=null,_=null,T=null,S=null,k=new ie(0,0,0),P=0,b=!1,y=null,R=null,B=null,D=null,H=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,V=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=V>=2);let nt=null,X={};const q=s.getParameter(s.SCISSOR_BOX),ot=s.getParameter(s.VIEWPORT),ft=new ke().fromArray(q),K=new ke().fromArray(ot);function J(F,yt,Q,it){const At=new Uint8Array(4),Pt=s.createTexture();s.bindTexture(F,Pt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<Q;Ht++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(yt+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return Pt}const at={};at[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),st(s.DEPTH_TEST),r.setFunc(Ms),ct(!1),mt(Sl),st(s.CULL_FACE),I(xn);function st(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function Et(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function Ct(F,yt){return c[F]!==yt?(s.bindFramebuffer(F,yt),c[F]=yt,F===s.DRAW_FRAMEBUFFER&&(c[s.FRAMEBUFFER]=yt),F===s.FRAMEBUFFER&&(c[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function Dt(F,yt){let Q=h,it=!1;if(F){Q=p.get(yt),Q===void 0&&(Q=[],p.set(yt,Q));const At=F.textures;if(Q.length!==At.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let Pt=0,Ht=At.length;Pt<Ht;Pt++)Q[Pt]=s.COLOR_ATTACHMENT0+Pt;Q.length=At.length,it=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,it=!0);it&&s.drawBuffers(Q)}function Ot(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const Tt={[Dn]:s.FUNC_ADD,[Bh]:s.FUNC_SUBTRACT,[Uh]:s.FUNC_REVERSE_SUBTRACT};Tt[Oh]=s.MIN,Tt[Nh]=s.MAX;const Yt={[Gh]:s.ZERO,[zh]:s.ONE,[Hh]:s.SRC_COLOR,[lo]:s.SRC_ALPHA,[jh]:s.SRC_ALPHA_SATURATE,[Yh]:s.DST_COLOR,[Wh]:s.DST_ALPHA,[Vh]:s.ONE_MINUS_SRC_COLOR,[co]:s.ONE_MINUS_SRC_ALPHA,[Xh]:s.ONE_MINUS_DST_COLOR,[Kh]:s.ONE_MINUS_DST_ALPHA,[qh]:s.CONSTANT_COLOR,[$h]:s.ONE_MINUS_CONSTANT_COLOR,[Zh]:s.CONSTANT_ALPHA,[Qh]:s.ONE_MINUS_CONSTANT_ALPHA};function I(F,yt,Q,it,At,Pt,Ht,ge,Ae,de){if(F===xn){v===!0&&(Et(s.BLEND),v=!1);return}if(v===!1&&(st(s.BLEND),v=!0),F!==Fh){if(F!==m||de!==b){if((f!==Dn||_!==Dn)&&(s.blendEquation(s.FUNC_ADD),f=Dn,_=Dn),de)switch(F){case bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kl:s.blendFunc(s.ONE,s.ONE);break;case El:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case El:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,M=null,T=null,S=null,k.set(0,0,0),P=0,m=F,b=de}return}At=At||yt,Pt=Pt||Q,Ht=Ht||it,(yt!==f||At!==_)&&(s.blendEquationSeparate(Tt[yt],Tt[At]),f=yt,_=At),(Q!==x||it!==M||Pt!==T||Ht!==S)&&(s.blendFuncSeparate(Yt[Q],Yt[it],Yt[Pt],Yt[Ht]),x=Q,M=it,T=Pt,S=Ht),(ge.equals(k)===!1||Ae!==P)&&(s.blendColor(ge.r,ge.g,ge.b,Ae),k.copy(ge),P=Ae),m=F,b=!1}function Wt(F,yt){F.side===bi?Et(s.CULL_FACE):st(s.CULL_FACE);let Q=F.side===je;yt&&(Q=!Q),ct(Q),F.blending===bs&&F.transparent===!1?I(xn):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),a.setMask(F.colorWrite);const it=F.stencilWrite;o.setTest(it),it&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ut(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(F){y!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),y=F)}function mt(F){F!==Ih?(st(s.CULL_FACE),F!==R&&(F===Sl?s.cullFace(s.BACK):F===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),R=F}function lt(F){F!==B&&(O&&s.lineWidth(F),B=F)}function Ut(F,yt,Q){F?(st(s.POLYGON_OFFSET_FILL),(D!==yt||H!==Q)&&(s.polygonOffset(yt,Q),D=yt,H=Q)):Et(s.POLYGON_OFFSET_FILL)}function dt(F){F?st(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function A(F){F===void 0&&(F=s.TEXTURE0+Y-1),nt!==F&&(s.activeTexture(F),nt=F)}function w(F,yt,Q){Q===void 0&&(nt===null?Q=s.TEXTURE0+Y-1:Q=nt);let it=X[Q];it===void 0&&(it={type:void 0,texture:void 0},X[Q]=it),(it.type!==F||it.texture!==yt)&&(nt!==Q&&(s.activeTexture(Q),nt=Q),s.bindTexture(F,yt||at[F]),it.type=F,it.texture=yt)}function G(){const F=X[nt];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(F){ft.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),ft.copy(F))}function bt(F){K.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function Gt(F,yt){let Q=d.get(yt);Q===void 0&&(Q=new WeakMap,d.set(yt,Q));let it=Q.get(F);it===void 0&&(it=s.getUniformBlockIndex(yt,F.name),Q.set(F,it))}function Nt(F,yt){const it=d.get(yt).get(F);l.get(yt)!==it&&(s.uniformBlockBinding(yt,it,F.__bindingPointIndex),l.set(yt,it))}function Zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},nt=null,X={},c={},p=new WeakMap,h=[],g=null,v=!1,m=null,f=null,x=null,M=null,_=null,T=null,S=null,k=new ie(0,0,0),P=0,b=!1,y=null,R=null,B=null,D=null,H=null,ft.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:st,disable:Et,bindFramebuffer:Ct,drawBuffers:Dt,useProgram:Ot,setBlending:I,setMaterial:Wt,setFlipSided:ct,setCullFace:mt,setLineWidth:lt,setPolygonOffset:Ut,setScissorTest:dt,activeTexture:A,bindTexture:w,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:vt,texImage3D:kt,updateUBOMapping:Gt,uniformBlockBinding:Nt,texStorage2D:gt,texStorage3D:et,texSubImage2D:Z,texSubImage3D:_t,compressedTexSubImage2D:xt,compressedTexSubImage3D:pt,scissor:wt,viewport:bt,reset:Zt}}function Ig(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new jt,u=new WeakMap;let c;const p=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return h?new OffscreenCanvas(A,w):Qa("canvas")}function v(A,w,G){let $=1;const tt=dt(A);if((tt.width>G||tt.height>G)&&($=G/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Z=Math.floor($*tt.width),_t=Math.floor($*tt.height);c===void 0&&(c=g(Z,_t));const xt=w?g(Z,_t):c;return xt.width=Z,xt.height=_t,xt.getContext("2d").drawImage(A,0,0,Z,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+_t+")."),xt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){s.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(A,w,G,$,tt=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=w;if(w===s.RED&&(G===s.FLOAT&&(Z=s.R32F),G===s.HALF_FLOAT&&(Z=s.R16F),G===s.UNSIGNED_BYTE&&(Z=s.R8)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.R8UI),G===s.UNSIGNED_SHORT&&(Z=s.R16UI),G===s.UNSIGNED_INT&&(Z=s.R32UI),G===s.BYTE&&(Z=s.R8I),G===s.SHORT&&(Z=s.R16I),G===s.INT&&(Z=s.R32I)),w===s.RG&&(G===s.FLOAT&&(Z=s.RG32F),G===s.HALF_FLOAT&&(Z=s.RG16F),G===s.UNSIGNED_BYTE&&(Z=s.RG8)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RG8UI),G===s.UNSIGNED_SHORT&&(Z=s.RG16UI),G===s.UNSIGNED_INT&&(Z=s.RG32UI),G===s.BYTE&&(Z=s.RG8I),G===s.SHORT&&(Z=s.RG16I),G===s.INT&&(Z=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),G===s.UNSIGNED_INT&&(Z=s.RGB32UI),G===s.BYTE&&(Z=s.RGB8I),G===s.SHORT&&(Z=s.RGB16I),G===s.INT&&(Z=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),G===s.UNSIGNED_INT&&(Z=s.RGBA32UI),G===s.BYTE&&(Z=s.RGBA8I),G===s.SHORT&&(Z=s.RGBA16I),G===s.INT&&(Z=s.RGBA32I)),w===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),w===s.RGBA){const _t=tt?$a:he.getTransfer($);G===s.FLOAT&&(Z=s.RGBA32F),G===s.HALF_FLOAT&&(Z=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Z=_t===pe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(A,w){let G;return A?w===null||w===Nn||w===Ss?G=s.DEPTH24_STENCIL8:w===en?G=s.DEPTH32F_STENCIL8:w===js&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Nn||w===Ss?G=s.DEPTH_COMPONENT24:w===en?G=s.DEPTH_COMPONENT32F:w===js&&(G=s.DEPTH_COMPONENT16),G}function T(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==xi&&A.minFilter!==Ti?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function S(A){const w=A.target;w.removeEventListener("dispose",S),P(w),w.isVideoTexture&&u.delete(w)}function k(A){const w=A.target;w.removeEventListener("dispose",k),y(w)}function P(A){const w=i.get(A);if(w.__webglInit===void 0)return;const G=A.source,$=p.get(G);if($){const tt=$[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(A),Object.keys($).length===0&&p.delete(G)}i.remove(A)}function b(A){const w=i.get(A);s.deleteTexture(w.__webglTexture);const G=A.source,$=p.get(G);delete $[w.__cacheKey],r.memory.textures--}function y(A){const w=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let tt=0;tt<w.__webglFramebuffer[$].length;tt++)s.deleteFramebuffer(w.__webglFramebuffer[$][tt]);else s.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)s.deleteFramebuffer(w.__webglFramebuffer[$]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=A.textures;for(let $=0,tt=G.length;$<tt;$++){const Z=i.get(G[$]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),r.memory.textures--),i.remove(G[$])}i.remove(A)}let R=0;function B(){R=0}function D(){const A=R;return A>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),R+=1,A}function H(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function Y(A,w){const G=i.get(A);if(A.isVideoTexture&&lt(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,A,w);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function O(A,w){const G=i.get(A);if(A.version>0&&G.__version!==A.version){K(G,A,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function V(A,w){const G=i.get(A);if(A.version>0&&G.__version!==A.version){K(G,A,w);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function z(A,w){const G=i.get(A);if(A.version>0&&G.__version!==A.version){J(G,A,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}const nt={[qa]:s.REPEAT,[bn]:s.CLAMP_TO_EDGE,[_o]:s.MIRRORED_REPEAT},X={[xi]:s.NEAREST,[lu]:s.NEAREST_MIPMAP_NEAREST,[ia]:s.NEAREST_MIPMAP_LINEAR,[Ti]:s.LINEAR,[mr]:s.LINEAR_MIPMAP_NEAREST,[Un]:s.LINEAR_MIPMAP_LINEAR},q={[pu]:s.NEVER,[xu]:s.ALWAYS,[fu]:s.LESS,[Cd]:s.LEQUAL,[mu]:s.EQUAL,[bu]:s.GEQUAL,[gu]:s.GREATER,[vu]:s.NOTEQUAL};function ot(A,w){if(w.type===en&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ti||w.magFilter===mr||w.magFilter===ia||w.magFilter===Un||w.minFilter===Ti||w.minFilter===mr||w.minFilter===ia||w.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,nt[w.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,nt[w.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,nt[w.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,X[w.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,X[w.minFilter]),w.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,q[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xi||w.minFilter!==ia&&w.minFilter!==Un||w.type===en&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ft(A,w){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",S));const $=w.source;let tt=p.get($);tt===void 0&&(tt={},p.set($,tt));const Z=H(w);if(Z!==A.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,G=!0),tt[Z].usedTimes++;const _t=tt[A.__cacheKey];_t!==void 0&&(tt[A.__cacheKey].usedTimes--,_t.usedTimes===0&&b(w)),A.__cacheKey=Z,A.__webglTexture=tt[Z].texture}return G}function K(A,w,G){let $=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=s.TEXTURE_3D);const tt=ft(A,w),Z=w.source;e.bindTexture($,A.__webglTexture,s.TEXTURE0+G);const _t=i.get(Z);if(Z.version!==_t.__version||tt===!0){e.activeTexture(s.TEXTURE0+G);const xt=he.getPrimaries(he.workingColorSpace),pt=w.colorSpace===vn?null:he.getPrimaries(w.colorSpace),gt=w.colorSpace===vn||xt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let et=v(w.image,!1,n.maxTextureSize);et=Ut(w,et);const vt=a.convert(w.format,w.colorSpace),kt=a.convert(w.type);let wt=M(w.internalFormat,vt,kt,w.colorSpace,w.isVideoTexture);ot($,w);let bt;const Gt=w.mipmaps,Nt=w.isVideoTexture!==!0,Zt=_t.__version===void 0||tt===!0,F=Z.dataReady,yt=T(w,et);if(w.isDepthTexture)wt=_(w.format===ks,w.type),Zt&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,wt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,wt,et.width,et.height,0,vt,kt,null));else if(w.isDataTexture)if(Gt.length>0){Nt&&Zt&&e.texStorage2D(s.TEXTURE_2D,yt,wt,Gt[0].width,Gt[0].height);for(let Q=0,it=Gt.length;Q<it;Q++)bt=Gt[Q],Nt?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,bt.width,bt.height,vt,kt,bt.data):e.texImage2D(s.TEXTURE_2D,Q,wt,bt.width,bt.height,0,vt,kt,bt.data);w.generateMipmaps=!1}else Nt?(Zt&&e.texStorage2D(s.TEXTURE_2D,yt,wt,et.width,et.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,vt,kt,et.data)):e.texImage2D(s.TEXTURE_2D,0,wt,et.width,et.height,0,vt,kt,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Nt&&Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,wt,Gt[0].width,Gt[0].height,et.depth);for(let Q=0,it=Gt.length;Q<it;Q++)if(bt=Gt[Q],w.format!==Pi)if(vt!==null)if(Nt){if(F)if(w.layerUpdates.size>0){const At=Jl(bt.width,bt.height,w.format,w.type);for(const Pt of w.layerUpdates){const Ht=bt.data.subarray(Pt*At/bt.data.BYTES_PER_ELEMENT,(Pt+1)*At/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Pt,bt.width,bt.height,1,vt,Ht)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,bt.width,bt.height,et.depth,vt,bt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,wt,bt.width,bt.height,et.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,bt.width,bt.height,et.depth,vt,kt,bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,wt,bt.width,bt.height,et.depth,0,vt,kt,bt.data)}else{Nt&&Zt&&e.texStorage2D(s.TEXTURE_2D,yt,wt,Gt[0].width,Gt[0].height);for(let Q=0,it=Gt.length;Q<it;Q++)bt=Gt[Q],w.format!==Pi?vt!==null?Nt?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,bt.width,bt.height,vt,bt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,wt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,bt.width,bt.height,vt,kt,bt.data):e.texImage2D(s.TEXTURE_2D,Q,wt,bt.width,bt.height,0,vt,kt,bt.data)}else if(w.isDataArrayTexture)if(Nt){if(Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,wt,et.width,et.height,et.depth),F)if(w.layerUpdates.size>0){const Q=Jl(et.width,et.height,w.format,w.type);for(const it of w.layerUpdates){const At=et.data.subarray(it*Q/et.data.BYTES_PER_ELEMENT,(it+1)*Q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,et.width,et.height,1,vt,kt,At)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,kt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,wt,et.width,et.height,et.depth,0,vt,kt,et.data);else if(w.isData3DTexture)Nt?(Zt&&e.texStorage3D(s.TEXTURE_3D,yt,wt,et.width,et.height,et.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,kt,et.data)):e.texImage3D(s.TEXTURE_3D,0,wt,et.width,et.height,et.depth,0,vt,kt,et.data);else if(w.isFramebufferTexture){if(Zt)if(Nt)e.texStorage2D(s.TEXTURE_2D,yt,wt,et.width,et.height);else{let Q=et.width,it=et.height;for(let At=0;At<yt;At++)e.texImage2D(s.TEXTURE_2D,At,wt,Q,it,0,vt,kt,null),Q>>=1,it>>=1}}else if(Gt.length>0){if(Nt&&Zt){const Q=dt(Gt[0]);e.texStorage2D(s.TEXTURE_2D,yt,wt,Q.width,Q.height)}for(let Q=0,it=Gt.length;Q<it;Q++)bt=Gt[Q],Nt?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,vt,kt,bt):e.texImage2D(s.TEXTURE_2D,Q,wt,vt,kt,bt);w.generateMipmaps=!1}else if(Nt){if(Zt){const Q=dt(et);e.texStorage2D(s.TEXTURE_2D,yt,wt,Q.width,Q.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,kt,et)}else e.texImage2D(s.TEXTURE_2D,0,wt,vt,kt,et);m(w)&&f($),_t.__version=Z.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function J(A,w,G){if(w.image.length!==6)return;const $=ft(A,w),tt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);const Z=i.get(tt);if(tt.version!==Z.__version||$===!0){e.activeTexture(s.TEXTURE0+G);const _t=he.getPrimaries(he.workingColorSpace),xt=w.colorSpace===vn?null:he.getPrimaries(w.colorSpace),pt=w.colorSpace===vn||_t===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const gt=w.isCompressedTexture||w.image[0].isCompressedTexture,et=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let it=0;it<6;it++)!gt&&!et?vt[it]=v(w.image[it],!0,n.maxCubemapSize):vt[it]=et?w.image[it].image:w.image[it],vt[it]=Ut(w,vt[it]);const kt=vt[0],wt=a.convert(w.format,w.colorSpace),bt=a.convert(w.type),Gt=M(w.internalFormat,wt,bt,w.colorSpace),Nt=w.isVideoTexture!==!0,Zt=Z.__version===void 0||$===!0,F=tt.dataReady;let yt=T(w,kt);ot(s.TEXTURE_CUBE_MAP,w);let Q;if(gt){Nt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Gt,kt.width,kt.height);for(let it=0;it<6;it++){Q=vt[it].mipmaps;for(let At=0;At<Q.length;At++){const Pt=Q[At];w.format!==Pi?wt!==null?Nt?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,0,0,Pt.width,Pt.height,wt,Pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,Gt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,0,0,Pt.width,Pt.height,wt,bt,Pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,Gt,Pt.width,Pt.height,0,wt,bt,Pt.data)}}}else{if(Q=w.mipmaps,Nt&&Zt){Q.length>0&&yt++;const it=dt(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Gt,it.width,it.height)}for(let it=0;it<6;it++)if(et){Nt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,vt[it].width,vt[it].height,wt,bt,vt[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Gt,vt[it].width,vt[it].height,0,wt,bt,vt[it].data);for(let At=0;At<Q.length;At++){const Ht=Q[At].image[it].image;Nt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,0,0,Ht.width,Ht.height,wt,bt,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,Gt,Ht.width,Ht.height,0,wt,bt,Ht.data)}}else{Nt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,wt,bt,vt[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Gt,wt,bt,vt[it]);for(let At=0;At<Q.length;At++){const Pt=Q[At];Nt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,0,0,wt,bt,Pt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,Gt,wt,bt,Pt.image[it])}}}m(w)&&f(s.TEXTURE_CUBE_MAP),Z.__version=tt.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function at(A,w,G,$,tt,Z){const _t=a.convert(G.format,G.colorSpace),xt=a.convert(G.type),pt=M(G.internalFormat,_t,xt,G.colorSpace),gt=i.get(w),et=i.get(G);if(et.__renderTarget=w,!gt.__hasExternalTextures){const vt=Math.max(1,w.width>>Z),kt=Math.max(1,w.height>>Z);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,pt,vt,kt,w.depth,0,_t,xt,null):e.texImage2D(tt,Z,pt,vt,kt,0,_t,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,tt,et.__webglTexture,0,ct(w)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,tt,et.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(A,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),w.depthBuffer){const $=w.depthTexture,tt=$&&$.isDepthTexture?$.type:null,Z=_(w.stencilBuffer,tt),_t=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=ct(w);mt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,Z,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,Z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Z,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,A)}else{const $=w.textures;for(let tt=0;tt<$.length;tt++){const Z=$[tt],_t=a.convert(Z.format,Z.colorSpace),xt=a.convert(Z.type),pt=M(Z.internalFormat,_t,xt,Z.colorSpace),gt=ct(w);G&&mt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,pt,w.width,w.height):mt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,pt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,pt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y(w.depthTexture,0);const tt=$.__webglTexture,Z=ct(w);if(w.depthTexture.format===xs)mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(w.depthTexture.format===ks)mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ct(A){const w=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){const $=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=$}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Et(w.__webglFramebuffer,A)}else if(G){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=s.createRenderbuffer(),st(w.__webglDepthbuffer[$],A,!1);else{const tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),st(w.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(A,w,G){const $=i.get(A);w!==void 0&&at($.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ct(A)}function Ot(A){const w=A.texture,G=i.get(A),$=i.get(w);A.addEventListener("dispose",k);const tt=A.textures,Z=A.isWebGLCubeRenderTarget===!0,_t=tt.length>1;if(_t||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=w.version,r.memory.textures++),Z){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let pt=0;pt<w.mipmaps.length;pt++)G.__webglFramebuffer[xt][pt]=s.createFramebuffer()}else G.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<w.mipmaps.length;xt++)G.__webglFramebuffer[xt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(_t)for(let xt=0,pt=tt.length;xt<pt;xt++){const gt=i.get(tt[xt]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),r.memory.textures++)}if(A.samples>0&&mt(A)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<tt.length;xt++){const pt=tt[xt];G.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);const gt=a.convert(pt.format,pt.colorSpace),et=a.convert(pt.type),vt=M(pt.internalFormat,gt,et,pt.colorSpace,A.isXRRenderTarget===!0),kt=ct(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,vt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),st(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),ot(s.TEXTURE_CUBE_MAP,w);for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)at(G.__webglFramebuffer[xt][pt],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,pt);else at(G.__webglFramebuffer[xt],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(w)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let xt=0,pt=tt.length;xt<pt;xt++){const gt=tt[xt],et=i.get(gt);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),ot(s.TEXTURE_2D,gt),at(G.__webglFramebuffer,A,gt,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,0),m(gt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,$.__webglTexture),ot(xt,w),w.mipmaps&&w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)at(G.__webglFramebuffer[pt],A,w,s.COLOR_ATTACHMENT0,xt,pt);else at(G.__webglFramebuffer,A,w,s.COLOR_ATTACHMENT0,xt,0);m(w)&&f(xt),e.unbindTexture()}A.depthBuffer&&Ct(A)}function Tt(A){const w=A.textures;for(let G=0,$=w.length;G<$;G++){const tt=w[G];if(m(tt)){const Z=x(A),_t=i.get(tt).__webglTexture;e.bindTexture(Z,_t),f(Z),e.unbindTexture()}}}const Yt=[],I=[];function Wt(A){if(A.samples>0){if(mt(A)===!1){const w=A.textures,G=A.width,$=A.height;let tt=s.COLOR_BUFFER_BIT;const Z=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=i.get(A),xt=w.length>1;if(xt)for(let pt=0;pt<w.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let pt=0;pt<w.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),xt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);const gt=i.get(w[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,gt,0)}s.blitFramebuffer(0,0,G,$,0,0,G,$,tt,s.NEAREST),l===!0&&(Yt.length=0,I.length=0,Yt.push(s.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Yt.push(Z),I.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let pt=0;pt<w.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);const gt=i.get(w[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,gt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const w=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ct(A){return Math.min(n.maxSamples,A.samples)}function mt(A){const w=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(A){const w=r.render.frame;u.get(A)!==w&&(u.set(A,w),A.update())}function Ut(A,w){const G=A.colorSpace,$=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Es&&G!==vn&&(he.getTransfer(G)===pe?($!==Pi||tt!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function dt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(d.width=A.naturalWidth||A.width,d.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(d.width=A.displayWidth,d.height=A.displayHeight):(d.width=A.width,d.height=A.height),d}this.allocateTextureUnit=D,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=Dt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=at,this.useMultisampledRTT=mt}function Lg(s,t){function e(i,n=vn){let a;const r=he.getTransfer(n);if(i===rn)return s.UNSIGNED_BYTE;if(i===al)return s.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===wd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Md)return s.BYTE;if(i===yd)return s.SHORT;if(i===js)return s.UNSIGNED_SHORT;if(i===sl)return s.INT;if(i===Nn)return s.UNSIGNED_INT;if(i===en)return s.FLOAT;if(i===$s)return s.HALF_FLOAT;if(i===Sd)return s.ALPHA;if(i===kd)return s.RGB;if(i===Pi)return s.RGBA;if(i===Ed)return s.LUMINANCE;if(i===Td)return s.LUMINANCE_ALPHA;if(i===xs)return s.DEPTH_COMPONENT;if(i===ks)return s.DEPTH_STENCIL;if(i===Pd)return s.RED;if(i===ol)return s.RED_INTEGER;if(i===Ad)return s.RG;if(i===ll)return s.RG_INTEGER;if(i===cl)return s.RGBA_INTEGER;if(i===Ga||i===za||i===Ha||i===Va)if(r===pe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ga)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ga)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===za)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mo||i===yo||i===wo||i===So)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Mo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===So)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ko||i===Eo||i===To)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ko||i===Eo)return r===pe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===To)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Po||i===Ao||i===Ro||i===Co||i===Io||i===Lo||i===Do||i===Fo||i===Bo||i===Uo||i===Oo||i===No||i===Go||i===zo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Po)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ao)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ro)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Co)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Io)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Do)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===No)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Go)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wa||i===Ho||i===Vo)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Wa)return r===pe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ho)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rd||i===Wo||i===Ko||i===Yo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Wa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Wo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ko)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const Dg={type:"move"};class Wr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),f=this._getHandJoint(d,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=d.joints["index-finger-tip"],c=d.joints["thumb-tip"],p=u.position.distanceTo(c.position),h=.02,g=.005;d.inputState.pinching&&p>h+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&p<=h-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),d!==null&&(d.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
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

}`;class Ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new ni,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Vi({vertexShader:Fg,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Og extends zn{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,d=null,u=null,c=null,p=null,h=null,g=null;const v=new Ug,m=e.getContextAttributes();let f=null,x=null;const M=[],_=[],T=new jt;let S=null;const k=new ki;k.viewport=new ke;const P=new ki;P.viewport=new ke;const b=[k,P],y=new ip;let R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=M[K];return J===void 0&&(J=new Wr,M[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=M[K];return J===void 0&&(J=new Wr,M[K]=J),J.getGripSpace()},this.getHand=function(K){let J=M[K];return J===void 0&&(J=new Wr,M[K]=J),J.getHandSpace()};function D(K){const J=_.indexOf(K.inputSource);if(J===-1)return;const at=M[J];at!==void 0&&(at.update(K.inputSource,K.frame,d||r),at.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){n.removeEventListener("select",D),n.removeEventListener("selectstart",D),n.removeEventListener("selectend",D),n.removeEventListener("squeeze",D),n.removeEventListener("squeezestart",D),n.removeEventListener("squeezeend",D),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",Y);for(let K=0;K<M.length;K++){const J=_[K];J!==null&&(_[K]=null,M[K].disconnect(J))}R=null,B=null,v.reset(),t.setRenderTarget(f),h=null,p=null,c=null,n=null,x=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||r},this.setReferenceSpace=function(K){d=K},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return c},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(f=t.getRenderTarget(),n.addEventListener("select",D),n.addEventListener("selectstart",D),n.addEventListener("selectend",D),n.addEventListener("squeeze",D),n.addEventListener("squeezestart",D),n.addEventListener("squeezeend",D),n.addEventListener("end",H),n.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let at=null,st=null,Et=null;m.depth&&(Et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?ks:xs,st=m.stencil?Ss:Nn);const Ct={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:a};c=new XRWebGLBinding(n,e),p=c.createProjectionLayer(Ct),n.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new Gn(p.textureWidth,p.textureHeight,{format:Pi,type:rn,depthTexture:new Vd(p.textureWidth,p.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}else{const at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(n,e,at),n.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new Gn(h.framebufferWidth,h.framebufferHeight,{format:Pi,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),d=null,r=await n.requestReferenceSpace(o),ft.setContext(n),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(K){for(let J=0;J<K.removed.length;J++){const at=K.removed[J],st=_.indexOf(at);st>=0&&(_[st]=null,M[st].disconnect(at))}for(let J=0;J<K.added.length;J++){const at=K.added[J];let st=_.indexOf(at);if(st===-1){for(let Ct=0;Ct<M.length;Ct++)if(Ct>=_.length){_.push(at),st=Ct;break}else if(_[Ct]===null){_[Ct]=at,st=Ct;break}if(st===-1)break}const Et=M[st];Et&&Et.connect(at)}}const O=new L,V=new L;function z(K,J,at){O.setFromMatrixPosition(J.matrixWorld),V.setFromMatrixPosition(at.matrixWorld);const st=O.distanceTo(V),Et=J.projectionMatrix.elements,Ct=at.projectionMatrix.elements,Dt=Et[14]/(Et[10]-1),Ot=Et[14]/(Et[10]+1),Tt=(Et[9]+1)/Et[5],Yt=(Et[9]-1)/Et[5],I=(Et[8]-1)/Et[0],Wt=(Ct[8]+1)/Ct[0],ct=Dt*I,mt=Dt*Wt,lt=st/(-I+Wt),Ut=lt*-I;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ut),K.translateZ(lt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Et[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const dt=Dt+lt,A=Ot+lt,w=ct-Ut,G=mt+(st-Ut),$=Tt*Ot/A*dt,tt=Yt*Ot/A*dt;K.projectionMatrix.makePerspective(w,G,$,tt,dt,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function nt(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let J=K.near,at=K.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(at=v.depthFar)),y.near=P.near=k.near=J,y.far=P.far=k.far=at,(R!==y.near||B!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,B=y.far),k.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,y.layers.mask=k.layers.mask|P.layers.mask;const st=K.parent,Et=y.cameras;nt(y,st);for(let Ct=0;Ct<Et.length;Ct++)nt(Et[Ct],st);Et.length===2?z(y,k,P):y.projectionMatrix.copy(k.projectionMatrix),X(K,y,st)};function X(K,J,at){at===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(at.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Xo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let q=null;function ot(K,J){if(u=J.getViewerPose(d||r),g=J,u!==null){const at=u.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let st=!1;at.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Ct=0;Ct<at.length;Ct++){const Dt=at[Ct];let Ot=null;if(h!==null)Ot=h.getViewport(Dt);else{const Yt=c.getViewSubImage(p,Dt);Ot=Yt.viewport,Ct===0&&(t.setRenderTargetTextures(x,Yt.colorTexture,p.ignoreDepthValues?void 0:Yt.depthStencilTexture),t.setRenderTarget(x))}let Tt=b[Ct];Tt===void 0&&(Tt=new ki,Tt.layers.enable(Ct),Tt.viewport=new ke,b[Ct]=Tt),Tt.matrix.fromArray(Dt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Dt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Ct===0&&(y.matrix.copy(Tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Tt)}const Et=n.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const Ct=c.getDepthInformation(at[0]);Ct&&Ct.isValid&&Ct.texture&&v.init(t,Ct,n.renderState)}}for(let at=0;at<M.length;at++){const st=_[at],Et=M[at];st!==null&&Et!==void 0&&Et.update(st,J,d||r)}q&&q(K,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const ft=new Wd;ft.setAnimationLoop(ot),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}}const An=new ze,Ng=new ye;function Gg(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Nd(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,x,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),c(m,f)):f.isMeshPhongMaterial?(a(m,f),u(m,f)):f.isMeshStandardMaterial?(a(m,f),p(m,f),f.isMeshPhysicalMaterial&&h(m,f,_)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),v(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,M):f.isSpriteMaterial?d(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===je&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===je&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=t.get(f),M=x.envMap,_=x.envMapRotation;M&&(m.envMap.value=M,An.copy(_),An.x*=-1,An.y*=-1,An.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(An)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function c(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function h(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===je&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function zg(s,t,e,i){let n={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const _=M.program;i.uniformBlockBinding(x,_)}function d(x,M){let _=n[x.id];_===void 0&&(g(x),_=u(x),n[x.id]=_,x.addEventListener("dispose",m));const T=M.program;i.updateUBOMapping(x,T);const S=t.render.frame;a[x.id]!==S&&(p(x),a[x.id]=S)}function u(x){const M=c();x.__bindingPointIndex=M;const _=s.createBuffer(),T=x.__size,S=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,T,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function c(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){const M=n[x.id],_=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,k=_.length;S<k;S++){const P=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,y=P.length;b<y;b++){const R=P[b];if(h(R,S,b,T)===!0){const B=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let Y=0;Y<D.length;Y++){const O=D[Y],V=v(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,B+H,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,H),H+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,M,_,T){const S=x.value,k=M+"_"+_;if(T[k]===void 0)return typeof S=="number"||typeof S=="boolean"?T[k]=S:T[k]=S.clone(),!0;{const P=T[k];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return T[k]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function g(x){const M=x.uniforms;let _=0;const T=16;for(let k=0,P=M.length;k<P;k++){const b=Array.isArray(M[k])?M[k]:[M[k]];for(let y=0,R=b.length;y<R;y++){const B=b[y],D=Array.isArray(B.value)?B.value:[B.value];for(let H=0,Y=D.length;H<Y;H++){const O=D[H],V=v(O),z=_%T,nt=z%V.boundary,X=z+nt;_+=nt,X!==0&&T-X<V.storage&&(_+=T-X),B.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=V.storage}}}const S=_%T;return S>0&&(_+=T-S),x.__size=_,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete a[M.id]}function f(){for(const x in n)s.deleteBuffer(n[x]);r=[],n={},a={}}return{bind:l,update:d,dispose:f}}class Hg{constructor(t={}){const{canvas:e=yu(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gi,this.toneMapping=_n,this.toneMappingExposure=1;const _=this;let T=!1,S=0,k=0,P=null,b=-1,y=null;const R=new ke,B=new ke;let D=null;const H=new ie(0);let Y=0,O=e.width,V=e.height,z=1,nt=null,X=null;const q=new ke(0,0,O,V),ot=new ke(0,0,O,V);let ft=!1;const K=new Hd;let J=!1,at=!1;this.transmissionResolutionScale=1;const st=new ye,Et=new ye,Ct=new L,Dt=new ke,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function Yt(){return P===null?z:1}let I=i;function Wt(E,U){return e.getContext(E,U)}try{const E={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nl}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),I===null){const U="webgl2";if(I=Wt(U,E),I===null)throw Wt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ct,mt,lt,Ut,dt,A,w,G,$,tt,Z,_t,xt,pt,gt,et,vt,kt,wt,bt,Gt,Nt,Zt,F;function yt(){ct=new Zm(I),ct.init(),Nt=new Lg(I,ct),mt=new Km(I,ct,t,Nt),lt=new Cg(I,ct),mt.reverseDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),Ut=new t0(I),dt=new bg,A=new Ig(I,ct,lt,dt,mt,Nt,Ut),w=new Xm(_),G=new $m(_),$=new rp(I),Zt=new Vm(I,$),tt=new Qm(I,$,Ut,Zt),Z=new i0(I,tt,$,Ut),wt=new e0(I,mt,A),et=new Ym(dt),_t=new vg(_,w,G,ct,mt,Zt,et),xt=new Gg(_,dt),pt=new _g,gt=new Eg(ct),kt=new Hm(_,w,G,lt,Z,h,l),vt=new Ag(_,Z,mt),F=new zg(I,Ut,mt,lt),bt=new Wm(I,ct,Ut),Gt=new Jm(I,ct,Ut),Ut.programs=_t.programs,_.capabilities=mt,_.extensions=ct,_.properties=dt,_.renderLists=pt,_.shadowMap=vt,_.state=lt,_.info=Ut}yt();const Q=new Og(_,I);this.xr=Q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=ct.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ct.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(O,V,!1))},this.getSize=function(E){return E.set(O,V)},this.setSize=function(E,U,W=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,V=U,e.width=Math.floor(E*z),e.height=Math.floor(U*z),W===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(O*z,V*z).floor()},this.setDrawingBufferSize=function(E,U,W){O=E,V=U,z=W,e.width=Math.floor(E*W),e.height=Math.floor(U*W),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(q)},this.setViewport=function(E,U,W,j){E.isVector4?q.set(E.x,E.y,E.z,E.w):q.set(E,U,W,j),lt.viewport(R.copy(q).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(ot)},this.setScissor=function(E,U,W,j){E.isVector4?ot.set(E.x,E.y,E.z,E.w):ot.set(E,U,W,j),lt.scissor(B.copy(ot).multiplyScalar(z).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){lt.setScissorTest(ft=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){X=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(E=!0,U=!0,W=!0){let j=0;if(E){let N=!1;if(P!==null){const rt=P.texture.format;N=rt===cl||rt===ll||rt===ol}if(N){const rt=P.texture.type,Mt=rt===rn||rt===Nn||rt===js||rt===Ss||rt===al||rt===rl,ut=kt.getClearColor(),ht=kt.getClearAlpha(),Rt=ut.r,Bt=ut.g,It=ut.b;Mt?(g[0]=Rt,g[1]=Bt,g[2]=It,g[3]=ht,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Rt,v[1]=Bt,v[2]=It,v[3]=ht,I.clearBufferiv(I.COLOR,0,v))}else j|=I.COLOR_BUFFER_BIT}U&&(j|=I.DEPTH_BUFFER_BIT),W&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),kt.dispose(),pt.dispose(),gt.dispose(),dt.dispose(),w.dispose(),G.dispose(),Z.dispose(),Zt.dispose(),F.dispose(),_t.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",As),Q.removeEventListener("sessionend",oe),zt.stop()};function it(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=Ut.autoReset,U=vt.enabled,W=vt.autoUpdate,j=vt.needsUpdate,N=vt.type;yt(),Ut.autoReset=E,vt.enabled=U,vt.autoUpdate=W,vt.needsUpdate=j,vt.type=N}function Pt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ht(E){const U=E.target;U.removeEventListener("dispose",Ht),ge(U)}function ge(E){Ae(E),dt.remove(E)}function Ae(E){const U=dt.get(E).programs;U!==void 0&&(U.forEach(function(W){_t.releaseProgram(W)}),E.isShaderMaterial&&_t.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,W,j,N,rt){U===null&&(U=Ot);const Mt=N.isMesh&&N.matrixWorld.determinant()<0,ut=_e(E,U,W,j,N);lt.setMaterial(j,Mt);let ht=W.index,Rt=1;if(j.wireframe===!0){if(ht=tt.getWireframeAttribute(W),ht===void 0)return;Rt=2}const Bt=W.drawRange,It=W.attributes.position;let Kt=Bt.start*Rt,ne=(Bt.start+Bt.count)*Rt;rt!==null&&(Kt=Math.max(Kt,rt.start*Rt),ne=Math.min(ne,(rt.start+rt.count)*Rt)),ht!==null?(Kt=Math.max(Kt,0),ne=Math.min(ne,ht.count)):It!=null&&(Kt=Math.max(Kt,0),ne=Math.min(ne,It.count));const se=ne-Kt;if(se<0||se===1/0)return;Zt.setup(N,j,ut,W,ht);let Qt,Vt=bt;if(ht!==null&&(Qt=$.get(ht),Vt=Gt,Vt.setIndex(Qt)),N.isMesh)j.wireframe===!0?(lt.setLineWidth(j.wireframeLinewidth*Yt()),Vt.setMode(I.LINES)):Vt.setMode(I.TRIANGLES);else if(N.isLine){let Ft=j.linewidth;Ft===void 0&&(Ft=1),lt.setLineWidth(Ft*Yt()),N.isLineSegments?Vt.setMode(I.LINES):N.isLineLoop?Vt.setMode(I.LINE_LOOP):Vt.setMode(I.LINE_STRIP)}else N.isPoints?Vt.setMode(I.POINTS):N.isSprite&&Vt.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Vt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Vt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ft=N._multiDrawStarts,ue=N._multiDrawCounts,Jt=N._multiDrawCount,He=ht?$.get(ht).bytesPerElement:1,on=dt.get(j).currentProgram.getUniforms();for(let $e=0;$e<Jt;$e++)on.setValue(I,"_gl_DrawID",$e),Vt.render(Ft[$e]/He,ue[$e])}else if(N.isInstancedMesh)Vt.renderInstances(Kt,se,N.count);else if(W.isInstancedBufferGeometry){const Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ue=Math.min(W.instanceCount,Ft);Vt.renderInstances(Kt,se,ue)}else Vt.render(Kt,se)};function de(E,U,W){E.transparent===!0&&E.side===bi&&E.forceSinglePass===!1?(E.side=je,E.needsUpdate=!0,qe(E,U,W),E.side=Ui,E.needsUpdate=!0,qe(E,U,W),E.side=bi):qe(E,U,W)}this.compile=function(E,U,W=null){W===null&&(W=E),f=gt.get(W),f.init(U),M.push(f),W.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),E!==W&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();const j=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const rt=N.material;if(rt)if(Array.isArray(rt))for(let Mt=0;Mt<rt.length;Mt++){const ut=rt[Mt];de(ut,W,N),j.add(ut)}else de(rt,W,N),j.add(rt)}),M.pop(),f=null,j},this.compileAsync=function(E,U,W=null){const j=this.compile(E,U,W);return new Promise(N=>{function rt(){if(j.forEach(function(Mt){dt.get(Mt).currentProgram.isReady()&&j.delete(Mt)}),j.size===0){N(E);return}setTimeout(rt,10)}ct.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ai=null;function _i(E){ai&&ai(E)}function As(){zt.stop()}function oe(){zt.start()}const zt=new Wd;zt.setAnimationLoop(_i),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(E){ai=E,Q.setAnimationLoop(E),E===null?zt.stop():zt.start()},Q.addEventListener("sessionstart",As),Q.addEventListener("sessionend",oe),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(U),U=Q.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,U,P),f=gt.get(E,M.length),f.init(U),M.push(f),Et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K.setFromProjectionMatrix(Et),at=this.localClippingEnabled,J=et.init(this.clippingPlanes,at),m=pt.get(E,x.length),m.init(),x.push(m),Q.enabled===!0&&Q.isPresenting===!0){const rt=_.xr.getDepthSensingMesh();rt!==null&&le(rt,U,-1/0,_.sortObjects)}le(E,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(nt,X),Tt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Tt&&kt.addToRenderList(m,E),this.info.render.frame++,J===!0&&et.beginShadows();const W=f.state.shadowsArray;vt.render(W,E,U),J===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,N=m.transmissive;if(f.setupLights(),U.isArrayCamera){const rt=U.cameras;if(N.length>0)for(let Mt=0,ut=rt.length;Mt<ut;Mt++){const ht=rt[Mt];Ue(j,N,E,ht)}Tt&&kt.render(E);for(let Mt=0,ut=rt.length;Mt<ut;Mt++){const ht=rt[Mt];$t(m,E,ht,ht.viewport)}}else N.length>0&&Ue(j,N,E,U),Tt&&kt.render(E),$t(m,E,U);P!==null&&k===0&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,U),Zt.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(f=M[M.length-1],J===!0&&et.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function le(E,U,W,j){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){j&&Dt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Et);const Mt=Z.update(E),ut=E.material;ut.visible&&m.push(E,Mt,ut,W,Dt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){const Mt=Z.update(E),ut=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Dt.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Dt.copy(Mt.boundingSphere.center)),Dt.applyMatrix4(E.matrixWorld).applyMatrix4(Et)),Array.isArray(ut)){const ht=Mt.groups;for(let Rt=0,Bt=ht.length;Rt<Bt;Rt++){const It=ht[Rt],Kt=ut[It.materialIndex];Kt&&Kt.visible&&m.push(E,Mt,Kt,W,Dt.z,It)}}else ut.visible&&m.push(E,Mt,ut,W,Dt.z,null)}}const rt=E.children;for(let Mt=0,ut=rt.length;Mt<ut;Mt++)le(rt[Mt],U,W,j)}function $t(E,U,W,j){const N=E.opaque,rt=E.transmissive,Mt=E.transparent;f.setupLightsView(W),J===!0&&et.setGlobalState(_.clippingPlanes,W),j&&lt.viewport(R.copy(j)),N.length>0&&Le(N,U,W),rt.length>0&&Le(rt,U,W),Mt.length>0&&Le(Mt,U,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ue(E,U,W,j){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new Gn(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?$s:rn,minFilter:Un,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const rt=f.state.transmissionRenderTarget[j.id],Mt=j.viewport||R;rt.setSize(Mt.z*_.transmissionResolutionScale,Mt.w*_.transmissionResolutionScale);const ut=_.getRenderTarget();_.setRenderTarget(rt),_.getClearColor(H),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),Tt&&kt.render(W);const ht=_.toneMapping;_.toneMapping=_n;const Rt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),J===!0&&et.setGlobalState(_.clippingPlanes,j),Le(E,W,j),A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let It=0,Kt=U.length;It<Kt;It++){const ne=U[It],se=ne.object,Qt=ne.geometry,Vt=ne.material,Ft=ne.group;if(Vt.side===bi&&se.layers.test(j.layers)){const ue=Vt.side;Vt.side=je,Vt.needsUpdate=!0,ve(se,W,j,Qt,Vt,Ft),Vt.side=ue,Vt.needsUpdate=!0,Bt=!0}}Bt===!0&&(A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt))}_.setRenderTarget(ut),_.setClearColor(H,Y),Rt!==void 0&&(j.viewport=Rt),_.toneMapping=ht}function Le(E,U,W){const j=U.isScene===!0?U.overrideMaterial:null;for(let N=0,rt=E.length;N<rt;N++){const Mt=E[N],ut=Mt.object,ht=Mt.geometry,Rt=j===null?Mt.material:j,Bt=Mt.group;ut.layers.test(W.layers)&&ve(ut,U,W,ht,Rt,Bt)}}function ve(E,U,W,j,N,rt){E.onBeforeRender(_,U,W,j,N,rt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(_,U,W,j,E,rt),N.transparent===!0&&N.side===bi&&N.forceSinglePass===!1?(N.side=je,N.needsUpdate=!0,_.renderBufferDirect(W,U,j,N,E,rt),N.side=Ui,N.needsUpdate=!0,_.renderBufferDirect(W,U,j,N,E,rt),N.side=bi):_.renderBufferDirect(W,U,j,N,E,rt),E.onAfterRender(_,U,W,j,N,rt)}function qe(E,U,W){U.isScene!==!0&&(U=Ot);const j=dt.get(E),N=f.state.lights,rt=f.state.shadowsArray,Mt=N.state.version,ut=_t.getParameters(E,N.state,rt,U,W),ht=_t.getProgramCacheKey(ut);let Rt=j.programs;j.environment=E.isMeshStandardMaterial?U.environment:null,j.fog=U.fog,j.envMap=(E.isMeshStandardMaterial?G:w).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Rt===void 0&&(E.addEventListener("dispose",Ht),Rt=new Map,j.programs=Rt);let Bt=Rt.get(ht);if(Bt!==void 0){if(j.currentProgram===Bt&&j.lightsStateVersion===Mt)return Oe(E,ut),Bt}else ut.uniforms=_t.getUniforms(E),E.onBeforeCompile(ut,_),Bt=_t.acquireProgram(ut,ht),Rt.set(ht,Bt),j.uniforms=ut.uniforms;const It=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=et.uniform),Oe(E,ut),j.needsLights=Se(E),j.lightsStateVersion=Mt,j.needsLights&&(It.ambientLightColor.value=N.state.ambient,It.lightProbe.value=N.state.probe,It.directionalLights.value=N.state.directional,It.directionalLightShadows.value=N.state.directionalShadow,It.spotLights.value=N.state.spot,It.spotLightShadows.value=N.state.spotShadow,It.rectAreaLights.value=N.state.rectArea,It.ltc_1.value=N.state.rectAreaLTC1,It.ltc_2.value=N.state.rectAreaLTC2,It.pointLights.value=N.state.point,It.pointLightShadows.value=N.state.pointShadow,It.hemisphereLights.value=N.state.hemi,It.directionalShadowMap.value=N.state.directionalShadowMap,It.directionalShadowMatrix.value=N.state.directionalShadowMatrix,It.spotShadowMap.value=N.state.spotShadowMap,It.spotLightMatrix.value=N.state.spotLightMatrix,It.spotLightMap.value=N.state.spotLightMap,It.pointShadowMap.value=N.state.pointShadowMap,It.pointShadowMatrix.value=N.state.pointShadowMatrix),j.currentProgram=Bt,j.uniformsList=null,Bt}function xe(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Ya.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Oe(E,U){const W=dt.get(E);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function _e(E,U,W,j,N){U.isScene!==!0&&(U=Ot),A.resetTextureUnits();const rt=U.fog,Mt=j.isMeshStandardMaterial?U.environment:null,ut=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Es,ht=(j.isMeshStandardMaterial?G:w).get(j.envMap||Mt),Rt=j.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Bt=!!W.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),It=!!W.morphAttributes.position,Kt=!!W.morphAttributes.normal,ne=!!W.morphAttributes.color;let se=_n;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(se=_.toneMapping);const Qt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Vt=Qt!==void 0?Qt.length:0,Ft=dt.get(j),ue=f.state.lights;if(J===!0&&(at===!0||E!==y)){const Ze=E===y&&j.id===b;et.setState(j,E,Ze)}let Jt=!1;j.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ue.state.version||Ft.outputColorSpace!==ut||N.isBatchedMesh&&Ft.batching===!1||!N.isBatchedMesh&&Ft.batching===!0||N.isBatchedMesh&&Ft.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ft.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ft.instancing===!1||!N.isInstancedMesh&&Ft.instancing===!0||N.isSkinnedMesh&&Ft.skinning===!1||!N.isSkinnedMesh&&Ft.skinning===!0||N.isInstancedMesh&&Ft.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ft.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ft.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ft.instancingMorph===!1&&N.morphTexture!==null||Ft.envMap!==ht||j.fog===!0&&Ft.fog!==rt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==et.numPlanes||Ft.numIntersection!==et.numIntersection)||Ft.vertexAlphas!==Rt||Ft.vertexTangents!==Bt||Ft.morphTargets!==It||Ft.morphNormals!==Kt||Ft.morphColors!==ne||Ft.toneMapping!==se||Ft.morphTargetsCount!==Vt)&&(Jt=!0):(Jt=!0,Ft.__version=j.version);let He=Ft.currentProgram;Jt===!0&&(He=qe(j,U,N));let on=!1,$e=!1,Ni=!1;const ae=He.getUniforms(),Me=Ft.uniforms;if(lt.useProgram(He.program)&&(on=!0,$e=!0,Ni=!0),j.id!==b&&(b=j.id,$e=!0),on||y!==E){lt.buffers.depth.getReversed()?(st.copy(E.projectionMatrix),Su(st),ku(st),ae.setValue(I,"projectionMatrix",st)):ae.setValue(I,"projectionMatrix",E.projectionMatrix),ae.setValue(I,"viewMatrix",E.matrixWorldInverse);const ri=ae.map.cameraPosition;ri!==void 0&&ri.setValue(I,Ct.setFromMatrixPosition(E.matrixWorld)),mt.logarithmicDepthBuffer&&ae.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ae.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,$e=!0,Ni=!0)}if(N.isSkinnedMesh){ae.setOptional(I,N,"bindMatrix"),ae.setOptional(I,N,"bindMatrixInverse");const Ze=N.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),ae.setValue(I,"boneTexture",Ze.boneTexture,A))}N.isBatchedMesh&&(ae.setOptional(I,N,"batchingTexture"),ae.setValue(I,"batchingTexture",N._matricesTexture,A),ae.setOptional(I,N,"batchingIdTexture"),ae.setValue(I,"batchingIdTexture",N._indirectTexture,A),ae.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&ae.setValue(I,"batchingColorTexture",N._colorsTexture,A));const Ne=W.morphAttributes;if((Ne.position!==void 0||Ne.normal!==void 0||Ne.color!==void 0)&&wt.update(N,W,He),($e||Ft.receiveShadow!==N.receiveShadow)&&(Ft.receiveShadow=N.receiveShadow,ae.setValue(I,"receiveShadow",N.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Me.envMap.value=ht,Me.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&U.environment!==null&&(Me.envMapIntensity.value=U.environmentIntensity),$e&&(ae.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&hi(Me,Ni),rt&&j.fog===!0&&xt.refreshFogUniforms(Me,rt),xt.refreshMaterialUniforms(Me,j,z,V,f.state.transmissionRenderTarget[E.id]),Ya.upload(I,xe(Ft),Me,A)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ya.upload(I,xe(Ft),Me,A),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ae.setValue(I,"center",N.center),ae.setValue(I,"modelViewMatrix",N.modelViewMatrix),ae.setValue(I,"normalMatrix",N.normalMatrix),ae.setValue(I,"modelMatrix",N.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Ze=j.uniformsGroups;for(let ri=0,ur=Ze.length;ri<ur;ri++){const wn=Ze[ri];F.update(wn,He),F.bind(wn,He)}}return He}function hi(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Se(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,U,W){dt.get(E.texture).__webglTexture=U,dt.get(E.depthTexture).__webglTexture=W;const j=dt.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=W===void 0,j.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const W=dt.get(E);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};const Oi=I.createFramebuffer();this.setRenderTarget=function(E,U=0,W=0){P=E,S=U,k=W;let j=!0,N=null,rt=!1,Mt=!1;if(E){const ht=dt.get(E);if(ht.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(ht.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(ht.__hasExternalTextures)A.rebindTextures(E,dt.get(E.texture).__webglTexture,dt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const It=E.depthTexture;if(ht.__boundDepthTexture!==It){if(It!==null&&dt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const Rt=E.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Mt=!0);const Bt=dt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[U])?N=Bt[U][W]:N=Bt[U],rt=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?N=dt.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?N=Bt[W]:N=Bt,R.copy(E.viewport),B.copy(E.scissor),D=E.scissorTest}else R.copy(q).multiplyScalar(z).floor(),B.copy(ot).multiplyScalar(z).floor(),D=ft;if(W!==0&&(N=Oi),lt.bindFramebuffer(I.FRAMEBUFFER,N)&&j&&lt.drawBuffers(E,N),lt.viewport(R),lt.scissor(B),lt.setScissorTest(D),rt){const ht=dt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,ht.__webglTexture,W)}else if(Mt){const ht=dt.get(E.texture),Rt=U;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ht.__webglTexture,W,Rt)}else if(E!==null&&W!==0){const ht=dt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ht.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(E,U,W,j,N,rt,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(ut=ut[Mt]),ut){lt.bindFramebuffer(I.FRAMEBUFFER,ut);try{const ht=E.texture,Rt=ht.format,Bt=ht.type;if(!mt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-j&&W>=0&&W<=E.height-N&&I.readPixels(U,W,j,N,Nt.convert(Rt),Nt.convert(Bt),rt)}finally{const ht=P!==null?dt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(E,U,W,j,N,rt,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(ut=ut[Mt]),ut){const ht=E.texture,Rt=ht.format,Bt=ht.type;if(!mt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-j&&W>=0&&W<=E.height-N){lt.bindFramebuffer(I.FRAMEBUFFER,ut);const It=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.bufferData(I.PIXEL_PACK_BUFFER,rt.byteLength,I.STREAM_READ),I.readPixels(U,W,j,N,Nt.convert(Rt),Nt.convert(Bt),0);const Kt=P!==null?dt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,Kt);const ne=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await wu(I,ne,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,rt),I.deleteBuffer(It),I.deleteSync(ne),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,W=0){E.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const j=Math.pow(2,-W),N=Math.floor(E.image.width*j),rt=Math.floor(E.image.height*j),Mt=U!==null?U.x:0,ut=U!==null?U.y:0;A.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Mt,ut,N,rt),lt.unbindTexture()};const Ai=I.createFramebuffer(),Ri=I.createFramebuffer();this.copyTextureToTexture=function(E,U,W=null,j=null,N=0,rt=null){E.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],U=arguments[2],rt=arguments[3]||0,W=null),rt===null&&(N!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=N,N=0):rt=0);let Mt,ut,ht,Rt,Bt,It,Kt,ne,se;const Qt=E.isCompressedTexture?E.mipmaps[rt]:E.image;if(W!==null)Mt=W.max.x-W.min.x,ut=W.max.y-W.min.y,ht=W.isBox3?W.max.z-W.min.z:1,Rt=W.min.x,Bt=W.min.y,It=W.isBox3?W.min.z:0;else{const Ne=Math.pow(2,-N);Mt=Math.floor(Qt.width*Ne),ut=Math.floor(Qt.height*Ne),E.isDataArrayTexture?ht=Qt.depth:E.isData3DTexture?ht=Math.floor(Qt.depth*Ne):ht=1,Rt=0,Bt=0,It=0}j!==null?(Kt=j.x,ne=j.y,se=j.z):(Kt=0,ne=0,se=0);const Vt=Nt.convert(U.format),Ft=Nt.convert(U.type);let ue;U.isData3DTexture?(A.setTexture3D(U,0),ue=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),ue=I.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),ue=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const Jt=I.getParameter(I.UNPACK_ROW_LENGTH),He=I.getParameter(I.UNPACK_IMAGE_HEIGHT),on=I.getParameter(I.UNPACK_SKIP_PIXELS),$e=I.getParameter(I.UNPACK_SKIP_ROWS),Ni=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Qt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Rt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,It);const ae=E.isDataArrayTexture||E.isData3DTexture,Me=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const Ne=dt.get(E),Ze=dt.get(U),ri=dt.get(Ne.__renderTarget),ur=dt.get(Ze.__renderTarget);lt.bindFramebuffer(I.READ_FRAMEBUFFER,ri.__webglFramebuffer),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ur.__webglFramebuffer);for(let wn=0;wn<ht;wn++)ae&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(E).__webglTexture,N,It+wn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(U).__webglTexture,rt,se+wn)),I.blitFramebuffer(Rt,Bt,Mt,ut,Kt,ne,Mt,ut,I.DEPTH_BUFFER_BIT,I.NEAREST);lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(N!==0||E.isRenderTargetTexture||dt.has(E)){const Ne=dt.get(E),Ze=dt.get(U);lt.bindFramebuffer(I.READ_FRAMEBUFFER,Ai),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ri);for(let ri=0;ri<ht;ri++)ae?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.__webglTexture,N,It+ri):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ne.__webglTexture,N),Me?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ze.__webglTexture,rt,se+ri):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ze.__webglTexture,rt),N!==0?I.blitFramebuffer(Rt,Bt,Mt,ut,Kt,ne,Mt,ut,I.COLOR_BUFFER_BIT,I.NEAREST):Me?I.copyTexSubImage3D(ue,rt,Kt,ne,se+ri,Rt,Bt,Mt,ut):I.copyTexSubImage2D(ue,rt,Kt,ne,Rt,Bt,Mt,ut);lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Me?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(ue,rt,Kt,ne,se,Mt,ut,ht,Vt,Ft,Qt.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(ue,rt,Kt,ne,se,Mt,ut,ht,Vt,Qt.data):I.texSubImage3D(ue,rt,Kt,ne,se,Mt,ut,ht,Vt,Ft,Qt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,rt,Kt,ne,Mt,ut,Vt,Ft,Qt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,rt,Kt,ne,Qt.width,Qt.height,Vt,Qt.data):I.texSubImage2D(I.TEXTURE_2D,rt,Kt,ne,Mt,ut,Vt,Ft,Qt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,He),I.pixelStorei(I.UNPACK_SKIP_PIXELS,on),I.pixelStorei(I.UNPACK_SKIP_ROWS,$e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ni),rt===0&&U.generateMipmaps&&I.generateMipmap(ue),lt.unbindTexture()},this.copyTextureToTexture3D=function(E,U,W=null,j=null,N=0){return E.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,j=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,W,j,N)},this.initRenderTarget=function(E){dt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){S=0,k=0,P=null,lt.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}function Vg(s){const t=performance.now(),e=[],i=s.map(()=>[]),n=[];let a=0,r=0,o=0,l=0,d=0;for(const u of s){const c=u.u32,p=u.f32,h=c.length,g=i[u.bankIndex];let v=0,m=0;for(;v<h;){const x=c[v];if(x===4294967295||(x&3)===0){v++;continue}const M=v;let _=0,T=0,S=0,k=0,P=1/0,b=1/0,y=1/0,R=-1/0,B=-1/0,D=-1/0;const H=new Set,Y=new Set;for(;v+10<=h;){const O=c[v];if(O===4294967295||(O&3)===0)break;const V=O&3,z=O>>8&3,nt=O>>17&15,X=O>>10&8191;H.add(nt),Y.add(X),(O&2048)!==0&&k++,z!==0&&(V===1?T++:V===2&&S++);const q=p[v+4],ot=-p[v+5],ft=-p[v+6],K=p[v+7],J=-p[v+8],at=-p[v+9];Number.isFinite(q)&&Math.abs(q)<1e4&&Math.abs(ot)<1e4&&Math.abs(ft)<1e4&&(q<P&&(P=q),q>R&&(R=q),ot<b&&(b=ot),ot>B&&(B=ot),ft<y&&(y=ft),ft>D&&(D=ft)),Number.isFinite(K)&&Math.abs(K)<1e4&&Math.abs(J)<1e4&&Math.abs(at)<1e4&&(K<P&&(P=K),K>R&&(R=K),J<b&&(b=J),J>B&&(B=J),at<y&&(y=at),at>D&&(D=at)),_++,v+=10}if(_>0&&Number.isFinite(P)){const O={bankIndex:u.bankIndex,objectIndex:m,globalId:a,dwordOffset:M,colorTableOffset:d,polyRecords:_,quadCount:T,triCount:S,minX:P,minY:b,minZ:y,maxX:R,maxY:B,maxZ:D,sizeX:R-P,sizeY:B-b,sizeZ:D-y,materialSlots:Array.from(H).sort((V,z)=>V-z),rawAttrs:Array.from(Y).sort((V,z)=>V-z),isStageLike:k>_*.5,morphGroupId:null};e.push(O),g.push(O),r+=_,o+=T,l+=S,d+=Math.max(0,_-1),m++,a++}}let f=0;for(;f<g.length;){const x=g[f].polyRecords;let M=f+1;if(x>=16)for(;M<g.length&&g[M].polyRecords===x&&Math.abs(g[M].sizeX-g[f].sizeX)<.25;)M++;const _=M-f;if(_>=5){const T=n.length;for(let S=f;S<M;S++)g[S].morphGroupId=T;n.push({id:T,bankIndex:u.bankIndex,startObjectIndex:f,length:_,polyRecords:x,label:`Bank ${u.bankIndex} #${f}–#${M-1} (${_} frames × ${x} polys)`})}f=M}}return{objects:e,byBank:i,morphSequences:n,totalPolyRecords:r,totalQuads:o,totalTris:l,indexTimeMs:performance.now()-t}}function nr(s,t,e,i){const n=s.u32,a=s.f32,r=t.polyRecords*6,o=new Float32Array(r*3),l=new Float32Array(r*3),d=new Float32Array(r*3),u=new Float32Array(r*2),c=new Float32Array(t.polyRecords*6);let p=0,h=0,g=0,v=0,m=0,f=0,x=0,M=0,_=0,T=0,S=0,k=0,P=0;const b=new ie,R=Math.max(t.sizeX,t.sizeY,t.sizeZ,.05)*.045,B=(Dt,Ot,Tt,Yt,I,Wt,ct,mt,lt,Ut,dt)=>{o[h]=Dt,o[h+1]=Ot,o[h+2]=Tt,l[h]=Yt,l[h+1]=I,l[h+2]=Wt,d[h]=ct,d[h+1]=mt,d[h+2]=lt,h+=3,u[g]=Ut,u[g+1]=dt,g+=2};let D=t.dwordOffset;const H=t.dwordOffset+t.polyRecords*10;let Y=0;const O=!!(i!=null&&i.useTrueRomColors)&&(i==null?void 0:i.polyColorIndices)!=null&&(i==null?void 0:i.romPaletteRgb555)!=null,V=(i==null?void 0:i.polyColorIndices)??null,z=(i==null?void 0:i.romPaletteRgb555)??null,nt=t.isStageLike&&t.sizeY<.06&&t.sizeX>2;for(;D<H;){const Dt=n[D],Ot=Dt&3,Tt=Dt>>8&3,Yt=a[D+1],I=-a[D+2],Wt=-a[D+3],ct=a[D+4],mt=-a[D+5],lt=-a[D+6],Ut=a[D+7],dt=-a[D+8],A=-a[D+9];if(Tt===0)M=ct,_=mt,T=lt,S=Ut,k=dt,P=A,f++;else{const w=nt?-Y*25e-6:0;let G,$,tt;if(O&&V&&z&&Y>=1){const kt=t.colorTableOffset+Y-1,wt=kt<V.length?V[kt]&1023:0,bt=z[wt];G=(bt&31)/31,$=(bt>>5&31)/31,tt=(bt>>10&31)/31}else{const kt=Dt>>17&15,wt=e.colors[kt%e.colors.length];b.setHex(wt),G=b.r,$=b.g,tt=b.b}const Z=Dt>>13&1?1:0,_t=Dt>>18&1?1:0;(Dt>>11&1?1:0)>.5&&x++;let pt=Yt,gt=I,et=Wt;const vt=Math.hypot(pt,gt,et);if(vt>.01)pt/=vt,gt/=vt,et/=vt;else{const kt=S-M,wt=k-_,bt=P-T,Gt=Ut-M,Nt=dt-_,Zt=A-T;pt=wt*Zt-bt*Nt,gt=bt*Gt-kt*Zt,et=kt*Nt-wt*Gt;const F=Math.hypot(pt,gt,et)||1;pt/=F,gt/=F,et/=F}if(Ot===2){B(M,_+w,T,pt,gt,et,G,$,tt,Z,_t),B(S,k+w,P,pt,gt,et,G,$,tt,Z,_t),B(ct,mt+w,lt,pt,gt,et,G,$,tt,Z,_t),m++;const kt=(M+S+ct)/3,wt=(_+k+mt)/3+w,bt=(T+P+lt)/3;c[p++]=kt,c[p++]=wt,c[p++]=bt,c[p++]=kt+pt*R,c[p++]=wt+gt*R,c[p++]=bt+et*R}else{B(M,_+w,T,pt,gt,et,G,$,tt,Z,_t),B(S,k+w,P,pt,gt,et,G,$,tt,Z,_t),B(Ut,dt+w,A,pt,gt,et,G,$,tt,Z,_t),B(M,_+w,T,pt,gt,et,G,$,tt,Z,_t),B(Ut,dt+w,A,pt,gt,et,G,$,tt,Z,_t),B(ct,mt+w,lt,pt,gt,et,G,$,tt,Z,_t),v++;const kt=(M+S+Ut+ct)*.25,wt=(_+k+dt+mt)*.25+w,bt=(T+P+A+lt)*.25;c[p++]=kt,c[p++]=wt,c[p++]=bt,c[p++]=kt+pt*R,c[p++]=wt+gt*R,c[p++]=bt+et*R}Tt===1?(S=ct,k=mt,P=lt):Tt===2?(M=ct,_=mt,T=lt,S=Ut,k=dt,P=A):Tt===3&&(M=Ut,_=dt,T=A)}Y++,D+=10}const X=new si,q=o.subarray(0,h),ot=l.subarray(0,h),ft=d.subarray(0,h),K=u.subarray(0,g),J=c.subarray(0,p);if(!t.isStageLike&&h>=9){const Dt=(t.minX+t.maxX)*.5,Ot=(t.minY+t.maxY)*.5,Tt=(t.minZ+t.maxZ)*.5;let Yt=0;for(let I=0;I<h;I+=9){const Wt=(q[I]+q[I+3]+q[I+6])/3-Dt,ct=(q[I+1]+q[I+4]+q[I+7])/3-Ot,mt=(q[I+2]+q[I+5]+q[I+8])/3-Tt,lt=Wt*ot[I]+ct*ot[I+1]+mt*ot[I+2];Yt+=lt>=0?1:-1}if(Yt<0){for(let I=0;I<h;I+=9){for(let Wt=0;Wt<3;Wt++){const ct=q[I+3+Wt];q[I+3+Wt]=q[I+6+Wt],q[I+6+Wt]=ct;const mt=ft[I+3+Wt];ft[I+3+Wt]=ft[I+6+Wt],ft[I+6+Wt]=mt}for(let Wt=0;Wt<9;Wt++)ot[I+Wt]=-ot[I+Wt]}for(let I=0;I<p;I+=6)J[I+3]=2*J[I]-J[I+3],J[I+4]=2*J[I+1]-J[I+4],J[I+5]=2*J[I+2]-J[I+5]}}X.setAttribute("position",new Te(q,3)),X.setAttribute("normal",new Te(ot,3)),X.setAttribute("color",new Te(ft,3)),X.setAttribute("aM1Flags",new Te(K,2)),X.computeBoundingBox(),X.computeBoundingSphere();const at=new si;at.setAttribute("position",new Te(J,3));const st=X.boundingSphere??new Qs(new L,1),Et=X.boundingBox??new yn,Ct=v+m;return{geometry:X,drawnQuads:v,drawnTris:m,emittedTriangles:h/9,seedRecords:f,doubleSidedRatio:Ct>0?x/Ct:0,center:st.center.clone(),radius:Math.max(st.radius,.01),minY:Et.min.y,normalLines:at}}function Wg(s){const t=[];let e=0;for(const i of s){const n=i.data,a=[];for(let r=0;r<512;r++){const o=r*12;if(o+12>n.length)break;let l=!0,d=!0;for(let M=0;M<12;M++){const _=n[o+M];_!==0&&(l=!1),_!==255&&(d=!1)}if(l||d)continue;const u=n[o]<<16|n[o+1]<<8|n[o+2],c=u>>22&3;let p=u&4194303;const h=n[o+3]<<8|n[o+4],g=n[o+5]<<8|n[o+6],v=g!==0?65536-g:0;if(p>=1048576&&n.length>=4194304&&(i.chipIndex===0?r>=190?p+=2097152:r>=128&&(p+=1048576):i.chipIndex===1&&(r>=175?p+=2097152:r>=111&&(p+=1048576))),p<6144||p>=n.length||v<16||v>65536)continue;const m=(c&2)!==0,f=m?Math.ceil(v*3/2):v;if(p+f>n.length)continue;let x="";for(let M=7;M<12;M++)x+=n[o+M].toString(16).padStart(2,"0");a.push({chipIndex:i.chipIndex,sampleIndex:r,startAddr:p,format:c,is12Bit:m,loopPoint:h,sampleCount:v,isLooped:h<v-16,envHex:x})}t.push(a),e+=a.length}return{byChip:t,totalSamples:e}}function sr(s,t){const e=new Float32Array(t.sampleCount),i=t.startAddr;if(t.is12Bit)for(let n=0;n<t.sampleCount;n++){const a=n>>1,r=i+a*3;let o;(n&1)===0?o=s[r]<<4|s[r+1]>>4&15:o=(s[r+1]&15)<<8|s[r+2],o>=2048&&(o-=4096),e[n]=o/2048}else for(let n=0;n<t.sampleCount;n++){const a=s[i+n],r=a>=128?a-256:a;e[n]=r/128}return e}class Kg{constructor(){C(this,"ctx",null);C(this,"activeSource",null);C(this,"gainNode",null);C(this,"volume",.85);C(this,"bufferCache",new Map);C(this,"statusListeners",new Set);C(this,"voicesPlayed",0)}notifyStatus(){const t=this.isRunning()?"running":"locked";for(const e of this.statusListeners)e(t)}onStatusChange(t){return this.statusListeners.add(t),t(this.isRunning()?"running":"locked"),()=>this.statusListeners.delete(t)}isRunning(){return this.ctx!==null&&this.ctx.state==="running"}getState(){return this.ctx?this.ctx.state:"uninitialized"}getVoicesPlayed(){return this.voicesPlayed}getContext(){return this.ctx}getVolume(){return this.volume}createContextIfNeeded(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.gainNode=this.ctx.createGain(),this.gainNode.gain.value=this.volume,this.gainNode.connect(this.ctx.destination),this.ctx.onstatechange=()=>this.notifyStatus()}return this.ctx}unlock(){try{const t=this.createContextIfNeeded();if(t.state==="running")return this.notifyStatus(),Promise.resolve(!0);try{const e=t.createBuffer(1,1,22050),i=t.createBufferSource();i.buffer=e,i.connect(t.destination),i.start(0)}catch{}return t.resume().then(()=>(this.notifyStatus(),t.state==="running")).catch(()=>(this.notifyStatus(),!1))}catch{return Promise.resolve(!1)}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.gainNode&&this.ctx&&this.gainNode.gain.setValueAtTime(this.volume,this.ctx.currentTime)}stop(){if(this.activeSource){try{this.activeSource.stop(),this.activeSource.disconnect()}catch{}this.activeSource=null}}clearCache(){this.bufferCache.clear()}getOrDecodeBuffer(t,e,i,n){const a=`${i.chipIndex}:${i.sampleIndex}:${n}`,r=this.bufferCache.get(a);if(r)return{buffer:r};const o=sr(e,i),l=t.createBuffer(1,o.length,n);return l.getChannelData(0).set(o),this.bufferCache.set(a,l),{buffer:l,pcm:o}}playSample(t,e,i=32e3,n=!1,a=0){const r=sr(t,e),o=this.createContextIfNeeded();this.stop();const l=()=>{const d=o.createBuffer(1,r.length,i);d.getChannelData(0).set(r);const u=o.createBufferSource();u.buffer=d,u.playbackRate.value=Math.pow(2,a/12),n&&e.loopPoint<e.sampleCount-2&&(u.loop=!0,u.loopStart=e.loopPoint/i,u.loopEnd=e.sampleCount/i),u.connect(this.gainNode),u.start(),this.voicesPlayed++,this.activeSource=u,u.onended=()=>{this.activeSource===u&&(this.activeSource=null)}};return o.state==="running"?l():o.resume().then(()=>{this.notifyStatus(),o.state==="running"&&l()}),r}triggerOneShot(t,e,i=32e3,n=1,a=0){if(!this.ctx||!this.gainNode)return!1;const r=this.ctx,o=this.gainNode,l=()=>{try{const{buffer:u}=this.getOrDecodeBuffer(r,t,e,i),c=r.createBufferSource();if(c.buffer=u,a!==0&&(c.playbackRate.value=Math.pow(2,a/12)),n!==1){const p=r.createGain();p.gain.value=n,c.connect(p),p.connect(o)}else c.connect(o);c.start(),this.voicesPlayed++}catch{}};if(r.state==="running")return l(),!0;const d=performance.now();return r.resume().then(()=>{this.notifyStatus(),r.state==="running"&&performance.now()-d<180&&l()}).catch(()=>{}),!1}}const Yg={15:"BGM #15 — Stage 1: Jacky (Beach)",3:"BGM #03 — Stage 2: Jeffry (Canyon)",16:"BGM #16 — Stage 3: Sarah (City)",10:"BGM #10 — Stage 4: Kage (Wetland)",9:"BGM #09 — Stage 5: Pai (Lake)",14:"BGM #14 — Stage 6: Wolf (Sunset)",5:"BGM #05 — Stage 7: Lau (Desert)",4:"BGM #04 — Stage 8: Akira (Dawn)",13:"BGM #13 — Final: Dural Stage",1:"BGM #01 — Fighter Select (キャラ選択)",6:"BGM #06 — Opening / Advertize Candidate",11:"BGM #11 — Name Entry",19:"BGM #19 — Advertize / Ending"},Xg=2304*4/8e6,Kr=44100;function Sc(s){const t=s>>4&15;return t===0||t===8?0:t<=7?t/7*.85:-((16-t)/7)*.85}function kc(s){const t=s&127;return t===0?0:Math.min(255,(t<<1)+1)}class jg{constructor(){C(this,"rom",null);C(this,"dv",null);C(this,"pcm0Rom",null);C(this,"pcm0ByIdx",new Map);C(this,"bufferCache",new Map);C(this,"tracks",[]);C(this,"ctx",null);C(this,"bgmGain",null);C(this,"bgmLowShelf",null);C(this,"bgmComp",null);C(this,"volume",.55);C(this,"enabled",!0);C(this,"playing",!1);C(this,"currentTrack",null);C(this,"chunkIndex",0);C(this,"chunkEvents",[]);C(this,"eventCursor",0);C(this,"nextTickTime",0);C(this,"currentTick",0);C(this,"currentPreset",0);C(this,"masterVol255",241);C(this,"timerId",null);C(this,"notesTriggered",0);C(this,"chProg",new Uint8Array(16));C(this,"chVol255",new Uint8Array(16).fill(255));C(this,"chTranspose",new Int8Array(16));C(this,"chPan",new Float32Array(16));C(this,"chPitchBendSemis",new Float32Array(16));C(this,"chPbRangeSemis",new Float32Array(16).fill(2));C(this,"activeVoices",[]);C(this,"chunkCache",new Map)}loadFromRom(t,e){if(this.stop(),this.bufferCache.clear(),this.chunkCache.clear(),this.tracks=[],!t.soundCpuRom||!t.multiPcmBanks[0])return;this.rom=t.soundCpuRom,this.dv=new DataView(this.rom.buffer,this.rom.byteOffset,this.rom.byteLength),this.pcm0Rom=t.multiPcmBanks[0].data,this.pcm0ByIdx.clear();for(const r of e.byChip[0]??[])this.pcm0ByIdx.set(r.sampleIndex,r);const i=new Set,n=[4,15,3,16,10,9,14,5,13,1,6,11,19],a=new Map;for(let r=1;r<21;r++){const o=this.dv.getUint32(7132+r*4,!1);if(o<9216||o>=12288||i.has(o)||this.rom[o]!==16||this.rom[o+1]!==16||this.rom[o+2]!==16||this.rom[o+3]!==16)continue;i.add(o);const l=[];let d=o+4;for(;d+4<=12288;){const h=this.dv.getUint32(d,!1);if(h===4294967295)break;(h>=32768&&h<131072||h>=524288&&h<655360)&&l.push(h),d+=4}if(l.length===0)continue;const u=this.decodeChunk(l[0]);if(!u||u.events.length<15)continue;let c=0;const p=new Set(l);for(const h of p){const g=this.decodeChunk(h);if(g)for(const v of g.events)v.type==="noteOn"&&v.ch!==14&&c++}c<300||a.set(r,{slotId:r,label:Yg[r]??`BGM #${String(r).padStart(2,"0")}`,bpm:136,bank:u.initialPreset,chunkAddrs:l,noteCount:c})}for(const r of n){const o=a.get(r);o&&(this.tracks.push(o),a.delete(r))}for(const r of a.values())this.tracks.push(r)}map68kOffset(t){return t<131072?t:t>=524288&&t<655360?131072+(t-524288):-1}decodeChunk(t){const e=this.chunkCache.get(t);if(e)return e;if(!this.rom)return null;const i=this.map68kOffset(t);if(i<0||i>=this.rom.length-4)return null;const n=this.rom;let a=i,r=0,o=0,l=120,d=0,u=!1;const c=[],p=()=>{let v=0;for(let m=0;m<4&&a<n.length;m++){const f=n[a++];if(v=v<<7|f&127,(f&128)===0)break}return v},h=i<131072?131072:n.length;for(;a<h-2;){const v=n[a];if(v===255){if(n[a+1]===47)break;a+=2;continue}let m;(v&128)!==0?(m=v,a++,r=m):m=r;const f=m&240,x=m&15;if(f===192){const M=n[a++];c.push({tick:o,type:"prog",ch:x,d1:M&127,d2:0}),(M&128)===0&&(o+=p())}else if(f===208)(n[a++]&128)===0&&(o+=p());else if(f===128){const M=n[a++];c.push({tick:o,type:"noteOff",ch:x,d1:M&127,d2:0}),(M&128)===0&&(o+=p())}else if(f===144||f===160||f===176||f===224){const M=n[a++],_=n[a++],T=_&127;f===144?c.push({tick:o,type:T>0?"noteOn":"noteOff",ch:x,d1:M&127,d2:T}):f===176?M===16?(u||(l=T,u=!0),c.push({tick:o,type:"masterVol",ch:x,d1:T,d2:0})):M===32?(d=T&7,c.push({tick:o,type:"preset",ch:x,d1:T&7,d2:0})):M===7?c.push({tick:o,type:"vol",ch:x,d1:T,d2:0}):M===10&&c.push({tick:o,type:"pan",ch:x,d1:T,d2:0}):f===224&&c.push({tick:o,type:"pitch",ch:x,d1:M&127,d2:T}),(_&128)===0&&(o+=p())}else a++}const g={events:c,totalTicks:o,initialMasterVol:l,initialPreset:d};return this.chunkCache.set(t,g),g}applyHardwarePreset(t){if(this.currentPreset=t&7,!this.rom||!this.dv)return;this.chProg.fill(0),this.chVol255.fill(255),this.chTranspose.fill(12),this.chPan.fill(0),this.chPitchBendSemis.fill(0),this.chPbRangeSemis.fill(2),this.chProg[15]=240;const e=this.dv.getUint32(17102+(t&127)*4,!1);if(!(e<16896||e+80>this.rom.length))for(let i=0;i<8;i++){const n=e+i*10;if((this.rom[n]&128)===0)continue;const r=this.rom[n+1]&15,o=this.rom[n+2],l=this.rom[n+3],d=this.rom[n+4],u=d>=128?d-256:d,c=this.rom[n+7],p=this.rom[n+9]&15;this.chVol255[r]=o,this.chProg[r]=l,this.chTranspose[r]=u,this.chPan[r]=Sc(c);const h=[1,2,3,4,1,2,3,4,1,2,3,12];this.chPbRangeSemis[r]=h[p]??2}}setEnabled(t,e){this.enabled=t,t?e&&this.currentTrack&&!this.playing&&this.playTrack(this.currentTrack.slotId,e):this.stop()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.bgmGain&&this.ctx&&this.bgmGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.02)}isPlaying(){return this.playing}getCurrentSlotId(){var t,e;return((t=this.currentTrack)==null?void 0:t.slotId)??((e=this.tracks[0])==null?void 0:e.slotId)??10}getCurrentPreset(){return this.currentPreset}getNotesTriggered(){return this.notesTriggered}stop(){var t;this.playing=!1,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null);for(const e of this.activeVoices)try{e.src.stop(),e.src.disconnect(),e.gain.disconnect(),(t=e.panner)==null||t.disconnect()}catch{}this.activeVoices=[]}playTrack(t,e){const i=this.tracks.find(n=>n.slotId===t)??this.tracks[0];if(i){if(this.currentTrack=i,!this.enabled||!e||e.state!=="running"){this.playing=!1;return}if(this.stop(),this.ctx!==e&&(this.bufferCache.clear(),this.bgmGain=null,this.bgmLowShelf=null,this.bgmComp=null),this.ctx=e,this.bgmGain)this.bgmGain.gain.setValueAtTime(this.volume,e.currentTime);else{this.bgmGain=e.createGain(),this.bgmGain.gain.value=this.volume;let n=this.bgmGain;typeof e.createBiquadFilter=="function"&&(this.bgmLowShelf=e.createBiquadFilter(),this.bgmLowShelf.type="lowshelf",this.bgmLowShelf.frequency.value=145,this.bgmLowShelf.gain.value=4.5,n.connect(this.bgmLowShelf),n=this.bgmLowShelf),typeof e.createDynamicsCompressor=="function"?(this.bgmComp=e.createDynamicsCompressor(),this.bgmComp.threshold.value=-4.5,this.bgmComp.knee.value=8,this.bgmComp.ratio.value=2.5,this.bgmComp.attack.value=.012,this.bgmComp.release.value=.09,n.connect(this.bgmComp),this.bgmComp.connect(e.destination)):n.connect(e.destination)}this.masterVol255=241,this.applyHardwarePreset(i.bank),this.chunkIndex=0,this.loadCurrentChunk(e.currentTime+.04),this.playing=!0,this.timerId=window.setInterval(()=>this.schedulerTick(),25),this.schedulerTick()}}loadCurrentChunk(t){if(!this.currentTrack)return;const e=this.currentTrack.chunkAddrs[this.chunkIndex],i=this.decodeChunk(e);this.chunkEvents=i?i.events:[],this.eventCursor=0,this.currentTick=0,this.nextTickTime=t}schedulerTick(){if(!this.playing||!this.ctx||!this.currentTrack)return;if(this.ctx.state==="suspended"){this.ctx.resume();return}if(this.ctx.state!=="running")return;const t=this.ctx.currentTime;this.nextTickTime<t-.25&&(this.nextTickTime=t+.02);const e=t+.14;let i=0;for(;this.nextTickTime<=e&&i<256&&(i++,!(this.eventCursor>=this.chunkEvents.length&&(this.chunkIndex++,this.chunkIndex>=this.currentTrack.chunkAddrs.length&&(this.chunkIndex=this.currentTrack.chunkAddrs.length>2?1:0),this.loadCurrentChunk(Math.max(this.nextTickTime,t+.01)),this.chunkEvents.length===0)));){const n=this.chunkEvents[this.eventCursor],a=Math.max(0,n.tick-this.currentTick),r=Math.min(a,1536);if(r>0&&(this.nextTickTime+=r*Xg,this.currentTick=n.tick,this.nextTickTime>e))break;this.eventCursor++;try{this.dispatchEvent(n,Math.max(this.nextTickTime,t))}catch{}}}getSampleBuffer(t){if(!this.ctx||!this.pcm0Rom)return null;const e=this.pcm0ByIdx.get(t);if(!e)return null;let i=this.bufferCache.get(t);if(!i){const n=sr(this.pcm0Rom,e);i=this.ctx.createBuffer(1,n.length,Kr),i.getChannelData(0).set(n),this.bufferCache.set(t,i)}return{buffer:i,meta:e}}resolveInstrumentZone(t,e,i){if(!this.rom||!this.dv)return null;const n=this.dv.getUint32(20476+(e&127)*4,!1);if(n<20480||n>=24576)return null;const a=i+this.chTranspose[t]&127;let r=n+1;for(let o=0;o<24&&r+4<=this.rom.length;o++){const l=this.rom[r],d=this.rom[r+1],u=this.rom[r+2]>=128?this.rom[r+2]-256:this.rom[r+2],c=this.rom[r+3]>=128?this.rom[r+3]-256:this.rom[r+3];if(a<l||l>=127){const p=a+c&127,h=this.rom[20040+p],g=h>>4&15,v=g>=8?g-16:g,m=h&15,f=Math.max(.04,Math.min(16,Math.pow(2,v+(m+u/16)/12)));return{sampleIdx:d,rate:f}}r+=4}return null}resolveDrumNote(t,e){if(!this.rom||!this.dv)return null;const i=this.chProg[t],n=i>=240?i-240&3:0,a=this.dv.getUint32(21932+n*4,!1);if(a<21760||a>=28672)return null;const r=a+(e&127)*4;if(r+4>this.rom.length)return null;const o=this.rom[r],l=this.rom[r+1],d=this.rom[r+2],u=this.rom[r+3];if(o===255||u===0||u===255)return null;const c=l>>4&15,p=c>=8?c-16:c,h=l&15,g=Math.max(.15,Math.min(8,Math.pow(2,p)*(1+h/16))),v=o===128?this.chPan[t]:Sc(o),m=Math.max(.14,d*.068);return{sampleIdx:u,rate:g,pan:v,gateSec:m}}computeHardwareGain(t,e,i){const n=this.chVol255[t]*this.masterVol255>>8,r=(~(e*n>>8)&255)>>1,o=Math.pow(10,-.375*r/20),l=!i&&(t===0||this.chTranspose[t]>=36);return i?o*.92:l?o*.74:o*.37}dispatchEvent(t,e){switch(t.type){case"masterVol":{this.masterVol255=kc(t.d1);break}case"preset":{this.applyHardwarePreset(t.d1);break}case"prog":{t.ch!==14&&(this.chProg[t.ch]=t.d1);break}case"vol":{this.chVol255[t.ch]=kc(t.d1);for(const i of this.activeVoices)if(i.ch===t.ch&&!i.isDrum){const n=this.computeHardwareGain(i.ch,i.velLut,!1);try{i.gain.gain.setTargetAtTime(Math.max(1e-4,n),e,.015)}catch{}}break}case"pan":{const i=Math.max(-.88,Math.min(.88,(t.d1-64)/64));this.chPan[t.ch]=i;for(const n of this.activeVoices)if(n.ch===t.ch&&n.panner)try{n.panner.pan.setTargetAtTime(i,e,.015)}catch{}break}case"pitch":{const n=((t.d2<<7|t.d1)-8192)/8192*this.chPbRangeSemis[t.ch];this.chPitchBendSemis[t.ch]=n;const a=Math.pow(2,n/12);for(const r of this.activeVoices)if(r.ch===t.ch&&!r.isDrum)try{r.src.playbackRate.setTargetAtTime(Math.max(.04,Math.min(16,r.baseRate*a)),e,.006)}catch{}break}case"noteOff":t.ch!==14&&this.releaseVoice(t.ch,t.d1,e);break;case"noteOn":t.ch!==14&&this.triggerVoice(t.ch,t.d1,t.d2,e);break}}releaseVoice(t,e,i){if(this.ctx)for(let n=this.activeVoices.length-1;n>=0;n--){const a=this.activeVoices[n];if(a.ch===t&&a.note===e){try{a.gain.gain.cancelScheduledValues(i),a.gain.gain.setTargetAtTime(1e-4,i,.032),a.src.stop(i+.14)}catch{}this.activeVoices.splice(n,1)}}}triggerVoice(t,e,i,n){if(!this.ctx||!this.bgmGain||!this.rom)return;const a=t===15||this.chProg[t]>=240;let r=0,o=1,l=this.chPan[t],d=0;if(a){const x=this.resolveDrumNote(t,e);if(!x)return;r=x.sampleIdx,o=x.rate,l=x.pan,d=x.gateSec}else{const x=this.resolveInstrumentZone(t,this.chProg[t],e);if(!x)return;r=x.sampleIdx,o=x.rate}const u=this.getSampleBuffer(r);if(!u)return;if(this.activeVoices.length>=32){const x=this.activeVoices.findIndex(_=>_.isDrum),M=this.activeVoices.splice(x>=0?x:0,1)[0];if(M)try{M.src.stop(n)}catch{}}const c=this.ctx.createBufferSource();c.buffer=u.buffer;const p=a?1:Math.pow(2,this.chPitchBendSemis[t]/12);c.playbackRate.setValueAtTime(Math.max(.04,Math.min(16,o*p)),n),!a&&u.meta.isLooped&&u.meta.loopPoint<u.meta.sampleCount-8&&(c.loop=!0,c.loopStart=u.meta.loopPoint/Kr,c.loopEnd=u.meta.sampleCount/Kr);const h=this.rom[20220+(i&127)],g=this.computeHardwareGain(t,h,a),v=this.ctx.createGain();v.gain.setValueAtTime(Math.max(1e-4,g),n);let m=null;typeof this.ctx.createStereoPanner=="function"?(m=this.ctx.createStereoPanner(),m.pan.setValueAtTime(Math.max(-.88,Math.min(.88,l)),n),c.connect(v),v.connect(m),m.connect(this.bgmGain)):(c.connect(v),v.connect(this.bgmGain)),c.start(n),c.loop?(v.gain.setTargetAtTime(1e-4,n+8,.4),c.stop(n+10)):a&&d>0&&u.buffer.duration/Math.max(.15,o)>d+.08&&(v.gain.setTargetAtTime(1e-4,n+d,.045),c.stop(n+d+.18)),this.notesTriggered++;const f={src:c,gain:v,panner:m,ch:t,note:e,baseRate:o,velLut:h,isDrum:a,startedAt:n};this.activeVoices.push(f),c.onended=()=>{const x=this.activeVoices.indexOf(f);x!==-1&&this.activeVoices.splice(x,1)}}}const ii=43,Bs=Math.PI*2/65536;function qg(s){return s=s-(s>>>1&1431655765),s=(s&858993459)+(s>>>2&858993459),(s+(s>>>4)&252645135)*16843009>>>24}function $g(s,t,e){let i=0,n=-1;for(let a=0;a<e;a++){const r=s[t+a];if(r!==0){i+=qg(r);const o=31-Math.clz32(r);n=a*8+o}}return{pop:i,maxBit:n}}function Zg(s,t,e){return(s[t+(e>>3)]>>(e&7)&1)!==0}function Qg(s,t,e,i,n){const a=n-i;if(a<ii)return null;const r=s===1?4:2;let o=0,l=0,d=0,u=0,c=0,p=0;for(let b=0;b<ii;b++){const y=e[i+b];y>o&&(o=y),y>1&&l++,b<3?y===0?d++:c+=y:y===0?u++:p+=y}if(o===0&&d+u===ii)return null;let h=-1,g=0;const v=Math.min(255,Math.max(o+1,200));for(let b=Math.max(1,o);b<=v;b++){const y=b+7>>3,R=ii+l*y+(c+d*b)*r+(p+u*b)*2;if(R===a||R+1===a){let B=!0,D=i+ii;for(let H=0;H<ii;H++){const Y=e[i+H];if(Y>1){const O=$g(e,D,y);if(O.pop!==Y||O.maxBit>=b){B=!1;break}D+=y}}if(B){h=b,g=y;break}}}if(h<=0)return null;const m=new Int32Array(ii).fill(-1);let f=i+ii;for(let b=0;b<ii;b++)e[i+b]>1&&(m[b]=f,f+=g);const x=new DataView(e.buffer,e.byteOffset,e.byteLength),M=new Float32Array(ii*h),_=new Float32Array(h),T=new Int32Array(h);for(let b=0;b<ii;b++){const y=e[i+b],R=b<3&&s===1,B=b<3&&s===2,D=R?4:2,H=b*h,Y=O=>{if(R)return x.getFloat32(O,!0);const V=x.getInt16(O,!0);return B?V/5e3:V};if(y===0){for(let O=0;O<h;O++){const V=Y(f+O*D);M[H+O]=b>=3?V*Bs:V}f+=h*D}else if(y===1){const O=Y(f),V=b>=3?O*Bs:O;for(let z=0;z<h;z++)M[H+z]=V;f+=D}else{const O=m[b];let V=0;for(let X=0;X<h;X++)Zg(e,O,X)&&(T[V]=X,_[V]=Y(f+V*D),V++);if(f+=y*D,V===0)continue;const z=_[0];for(let X=0;X<=T[0];X++)M[H+X]=b>=3?z*Bs:z;for(let X=0;X<V-1;X++){const q=T[X],ot=T[X+1],ft=_[X];let J=_[X+1]-ft;b>=3&&(J>32768?J-=65536:J<-32768&&(J+=65536));const at=ot-q;for(let st=q;st<=ot;st++){const Et=ft+J*((st-q)/at);M[H+st]=b>=3?Et*Bs:Et}}const nt=_[V-1];for(let X=T[V-1];X<h;X++)M[H+X]=b>=3?nt*Bs:nt}}let S=1/0,k=-1/0;for(let b=0;b<h;b++){const y=M[h+b];y<S&&(S=y),y>k&&(k=y)}const P=M[2*h+(h-1)]-M[2*h];return{bank:s,id:t,frameCount:h,channels:M,rootYMin:S,rootYMax:k,rootZDelta:P}}function Ec(s,t,e){const i=new Map;if(!t||t.byteLength<64)return i;const n=new DataView(t.buffer,t.byteOffset,t.byteLength),a=n.getUint32(0,!0);if(a<=e||a>=e+t.byteLength)return i;const r=a-e>>>2,o=new Uint32Array(r),l=new Set;for(let c=0;c<r;c++){const p=n.getUint32(c*4,!0);o[c]=p,p>=e&&p<e+t.byteLength&&l.add(p)}const d=Array.from(l).sort((c,p)=>c-p),u=new Map;for(let c=0;c<d.length-1;c++)u.set(d[c],d[c+1]);for(let c=0;c<r;c++){const p=o[c],h=u.get(p);if(h===void 0||h<=p)continue;const g=Qg(s,c,t,p-e,h-e);g&&i.set(c,g)}return i}function Jg(s){const t=performance.now(),e=Ec(1,s.motionBank1,1048576),i=Ec(2,s.motionBank2,2097152),n=s.motionBank1,a=s.motionBank2;if(n&&a&&n.byteLength>=64&&a.byteLength>=64){const r=new DataView(n.buffer,n.byteOffset,n.byteLength),o=new DataView(a.buffer,a.byteOffset,a.byteLength),l=r.getUint32(0,!0),d=o.getUint32(0,!0);if(l>1048576&&l<1048576+n.byteLength&&d>2097152&&d<2097152+a.byteLength){const u=l-1048576>>>2,c=d-2097152>>>2,p=new Map;for(let h=0;h<u;h++){const g=e.get(h);g&&p.set(r.getUint32(h*4,!0),g)}for(let h=0;h<c;h++){if(i.has(h))continue;const g=o.getUint32(h*4,!0);if(g>=1048576&&g<2097152){const v=p.get(g);v&&i.set(h,{...v,bank:2,id:h})}}}}return{bank1:e,bank2:i,totalDecoded:e.size+i.size,decodeTimeMs:performance.now()-t}}const Fe=new ze,is=new ze,qi=new Pe,ns=new Pe;function yi(s,t,e,i,n,a,r,o){const l=s[e*t+i],d=s[(e+1)*t+i],u=s[(e+2)*t+i];if(a<=1e-4||i===n){o[e]=l,o[e+1]=d,o[e+2]=u;return}const c=s[e*t+n],p=s[(e+1)*t+n],h=s[(e+2)*t+n];r==="YXZ"?(Fe.set(l,d,u,"YXZ"),is.set(c,p,h,"YXZ"),qi.setFromEuler(Fe),ns.setFromEuler(is),qi.slerp(ns,a),Fe.setFromQuaternion(qi,"YXZ"),o[e]=Fe.x,o[e+1]=Fe.y,o[e+2]=Fe.z):r==="XZY"?(Fe.set(l,d,-u,"XZY"),is.set(c,p,-h,"XZY"),qi.setFromEuler(Fe),ns.setFromEuler(is),qi.slerp(ns,a),Fe.setFromQuaternion(qi,"XZY"),o[e]=Fe.x,o[e+1]=Fe.y,o[e+2]=-Fe.z):(Fe.set(l,-u,d,"XYZ"),is.set(c,-h,p,"XYZ"),qi.setFromEuler(Fe),ns.setFromEuler(is),qi.slerp(ns,a),Fe.setFromQuaternion(qi,"XYZ"),o[e]=Fe.x,o[e+1]=Fe.z,o[e+2]=-Fe.y)}function ka(s,t,e){let i=t-s;return i>Math.PI?i-=Math.PI*2:i<-Math.PI&&(i+=Math.PI*2),s+i*e}function qd(s,t,e,i){const n=s.frameCount,a=s.channels;if(n<=1){for(let u=0;u<ii;u++)i[u]=a[u*n];return}let r=t;e?r=(r%n+n)%n:r=Math.max(0,Math.min(n-1.0001,r));const o=Math.floor(r),l=e?(o+1)%n:Math.min(n-1,o+1),d=r-o;for(let u=0;u<3;u++){const c=u*n;i[u]=a[c+o]+(a[c+l]-a[c+o])*d}yi(a,n,3,o,l,d,"YXZ",i),yi(a,n,6,o,l,d,"XZY",i),yi(a,n,9,o,l,d,"XZY",i),yi(a,n,12,o,l,d,"XZY",i),i[15]=ka(a[15*n+o],a[15*n+l],d),yi(a,n,16,o,l,d,"XZY",i),yi(a,n,19,o,l,d,"XZY",i),i[22]=ka(a[22*n+o],a[22*n+l],d),yi(a,n,23,o,l,d,"XZY",i),yi(a,n,26,o,l,d,"XZY",i),yi(a,n,29,o,l,d,"XZY",i),i[32]=ka(a[32*n+o],a[32*n+l],d),yi(a,n,33,o,l,d,"XZY",i),yi(a,n,36,o,l,d,"XZY",i),i[39]=ka(a[39*n+o],a[39*n+l],d),yi(a,n,40,o,l,d,"XZY",i)}const te={idle:18,walkFwd:30,walkBack:32,dashFwd:129,backstep:130,crouch:19,guardHigh:21,guardLow:24,jump:11,p1:0,p3:22,k:1,jp:123,jk:12,hitHigh:54,hitLow:56,juggle:26,knockdown:117,getup:27,ringout:72},tv=[{bank:1,id:18,label:"B1 #18 — Idle Fighting Stance (30f)"},{bank:1,id:0,label:"B1 #0 — Standing Jab P (12f)"},{bank:1,id:1,label:"B1 #1 — High Side Kick K (25f)"},{bank:1,id:2,label:"B1 #2 — Forward Stepping Punch (16f)"},{bank:1,id:3,label:"B1 #3 — Forward Stepping Kick (25f)"},{bank:1,id:5,label:"B1 #5 — Spinning / Back Kick (25f)"},{bank:1,id:6,label:"B1 #6 — Crouching Low Punch (14f)"},{bank:1,id:7,label:"B1 #7 — Crouching Low Sweep (25f)"},{bank:1,id:8,label:"B1 #8 — Heavy Rising Strike (33f)"},{bank:1,id:10,label:"B1 #10 — Forward Dash (25f)"},{bank:1,id:11,label:"B1 #11 — VF1 High Jump 2.11m (40f)"},{bank:1,id:19,label:"B1 #19 — Crouching Stance (30f)"},{bank:1,id:26,label:"B1 #26 — Knockdown Launch Back (30f)"},{bank:1,id:27,label:"B1 #27 — Knockdown Get-Up (30f)"},{bank:1,id:30,label:"B1 #30 — Walk Forward (16f)"},{bank:1,id:32,label:"B1 #32 — Walk Backward (16f)"},{bank:1,id:36,label:"B1 #36 — Shoulder Throw (40f)"},{bank:1,id:21,label:"B1 #21 — Standing High Guard (5f)"},{bank:1,id:72,label:"B1 #72 — Ring-Out Fall Tumble (25f)"},{bank:1,id:106,label:"B1 #106 — Upright Victory Pose (90f)"},{bank:1,id:179,label:"B1 #179 — Victory Martial Arts Kata (90f)"}],$i=16515072,ss=2097152,ev=16592527,iv={lau:0,jacky:1,kage:2,"siba-unused":3,wolf:4,sarah:6,pai:7,jeffry:8,akira:11,"lau-2p":12,"jacky-2p":13,"kage-2p":14,"wolf-2p":16,"sarah-2p":17,"pai-2p":18,"jeffry-2p":19,"akira-2p":22};function nv(s,t,e){const i=iv[e];if(i===void 0)return null;const n=s.mainCpuRom,a=s.motionBank2;if(!n||!a)return null;const r=new DataView(n.buffer,n.byteOffset,n.byteLength),o=new DataView(a.buffer,a.byteOffset,a.byteLength),l=$i+n.byteLength,d=ss+a.byteLength,u=x=>x>=$i&&x+4<=l?r.getUint32(x-$i,!0):x>=ss&&x+4<=d?o.getUint32(x-ss,!0):0,c=x=>x>=$i&&x<l?n[x-$i]:x>=ss&&x<d?a[x-ss]:0,p=u(ev+i*4);if(p<$i||p>=l)return null;const h=u(p+114);if(h<$i||h>=l)return null;const g=x=>{const M=x>>>20&3,_=x&1048575,T=t.byBank[M];if(!T)return null;let S=0,k=T.length-1;for(;S<=k;){const P=S+k>>>1,b=T[P].dwordOffset-_;if(Math.abs(b)<=6)return{bankIdx:M,meta:T[P]};b<0?S=P+1:k=P-1}return null},v=[];let m=0;for(let x=0;x<9;x++){const M=u(h+x*4);if(!M||M<$i||M>=l){v.push(null);continue}const _=x<4?1:x<8?17:49,T=[];for(let S=0;S<_;S++){const k=u(M+S*4);if(k<ss||k+12>d)break;const P=u(k+8),b=g(P);if(!b)break;T.push(b)}T.length>0?(v.push(T),m++):v.push(null)}if(m<4)return null;const f=new Map;for(let x=1;x<=7;x++){const M=u(h+32+x*4);if(M<$i||M+2>=l)continue;const _=c(M);if(_===0||_>64)continue;const T=[];let S=M+1;for(let k=0;k<12&&S<l;k++){const P=c(S);if(P>=128||P>=9)break;const b=new Uint8Array(_);for(let y=0;y<_&&S+1+y<l;y++)b[y]=c(S+1+y);T.push({partIdx:P,frames:b}),S+=1+_}T.length>0&&f.set(x,{id:x,length:_,tracks:T})}return{fighterId:e,slot:i,parts:v,scripts:f}}function sv(s,t,e,i){const n=new ce;n.name="v60-face-rig",n.visible=!0,t&&(t.visible=!1),e.add(n);const a={def:s,staticHead:t,faceRoot:n,buildMesh:i,partHolders:Array.from({length:9},()=>new Map),activeVariants:new Int16Array(9).fill(-1),partFrameIdx:new Uint8Array(9),exprCmd:0,exprFrame30:0,stepAccum30:0,lastModeKey:"",victoryHoldSec:0,isFaceActive:!0};return $d(a),a}function av(s,t){const e=s.replace(/-2p$/,""),i=t===0;return e==="akira"&&i?{triggerFrame60:80,exprId:1}:(e==="pai"||e==="jeffry")&&i?{triggerFrame60:50,exprId:1}:{triggerFrame60:50,exprId:5}}function rv(s,t,e){const i=s.def.parts[t];if(!i||i.length===0)return;const n=Math.max(0,Math.min(i.length-1,e)),a=s.activeVariants[t];if(a===n)return;const r=s.partHolders[t];if(a>=0){const l=r.get(a);l&&(l.visible=!1)}let o=r.get(n);if(!o){const l=i[n];o=s.buildMesh(l.bankIdx,l.meta),s.faceRoot.add(o),r.set(n,o)}o.visible=!0,s.activeVariants[t]=n}function Tc(s,t){s.isFaceActive!==t&&(s.isFaceActive=t,s.faceRoot.visible=t,s.staticHead&&(s.staticHead.visible=!t))}function $d(s){for(let t=0;t<9;t++)s.def.parts[t]&&rv(s,t,s.partFrameIdx[t])}function ml(s,t,e,i,n,a=!1){if(a){Tc(s,!1);return}if(t==="victory"){const l=av(s.def.fighterId,i),d=`vic:${i}`;if(s.lastModeKey!==d&&e<l.triggerFrame60&&(s.lastModeKey=d,s.exprCmd=0,s.exprFrame30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0)),e>=l.triggerFrame60&&s.lastModeKey!==`${d}:fired`&&(s.lastModeKey=`${d}:fired`,s.exprCmd=l.exprId,s.exprFrame30=0,s.stepAccum30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0)),(s.exprCmd&128)!==0){const u=s.exprCmd&127;u>0&&(u&1)===1&&(s.victoryHoldSec+=n,s.victoryHoldSec>=1.25&&s.def.scripts.has(u+1)&&(s.exprCmd=u+1,s.exprFrame30=0,s.victoryHoldSec=0))}}else if(t==="hitstun"||t==="juggle"||t==="ko")s.lastModeKey!=="pain"&&(s.lastModeKey="pain",s.exprCmd=3,s.exprFrame30=0,s.stepAccum30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0));else if(s.lastModeKey!=="neutral"){s.lastModeKey="neutral";const l=s.exprCmd&127;l>0&&(l&1)===1&&s.def.scripts.has(l+1)?(s.exprCmd=l+1,s.exprFrame30=0,s.stepAccum30=0):l===0&&s.partFrameIdx.fill(0)}const r=s.exprCmd&127,o=(s.exprCmd&128)!==0;if(r>0){const l=s.def.scripts.get(r);if(!l)s.exprCmd=0,s.partFrameIdx.fill(0);else if(o)(r&1)===0&&(s.exprCmd=0,s.partFrameIdx.fill(0));else{s.stepAccum30+=Math.max(0,Math.min(.1,n));const d=1/30;for(s.exprFrame30===0&&(s.stepAccum30=Math.max(s.stepAccum30,d));s.stepAccum30>=d&&(s.exprCmd&128)===0;){s.stepAccum30-=d;let u=s.exprFrame30+1;u>=l.length&&(s.exprCmd|=128,u=l.length),s.exprFrame30=u;const c=Math.max(0,Math.min(l.length-1,u-1));for(const p of l.tracks)s.partFrameIdx[p.partIdx]=p.frames[c]}}}Tc(s,!0),$d(s)}const Ge=[{id:"akira",name:"Akira Yuki (結城 晶)",bankIndex:0,baseObjectIndex:449,defaultPaletteId:"vf1-arcade",description:"Bank 0 #449–#464 + 白鉢巻(#465)・黒帯(#466–#467) — 八極拳",neckYScale:.99,hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"head",anchor:[-.016,.138,-.106],basePitchX:.3,baseYawY:-.24,objectIds:[465,465,465],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[-.03,-.018,.116],basePitchX:-.1,baseYawY:-.18,objectIds:[466,467],stiffness:15,damping:1.9,inertia:5}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.75,.75]},{id:"pai",name:"Pai Chan (パイ・チェン)",bankIndex:0,baseObjectIndex:194,defaultPaletteId:"vf1-arcade",description:"Bank 0 #194–#209 + 帽子(#210) + 髪飾り房(#212–#221) — 燕青拳",partFallback:{12:{bank:0,obj:133},13:{bank:0,obj:134}},headProp:{objectId:210,pos:[0,.18,-.005],rot:[Math.PI,0,0],scale:10},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau",name:"Lau Chan (ラウ・チェン)",bankIndex:0,baseObjectIndex:51,defaultPaletteId:"vf1-arcade",description:"Bank 0 #51–#66 + 辮髪チェーン(#67×5+#72) — 虎燕拳",partFallback:{6:{bank:0,obj:58},7:{bank:0,obj:57}},headZOffset:.02,hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf",name:"Wolf Hawkfield (ウルフ)",bankIndex:0,baseObjectIndex:158,defaultPaletteId:"vf1-arcade",description:"Bank 0 #158–#173 + 後ろ髪(#176×2+#177) — プロレス",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry",name:"Jeffry McWild (ジェフリー)",bankIndex:0,baseObjectIndex:73,defaultPaletteId:"vf1-arcade",description:"Bank 0 #73–#88 + ドレッド房(#89×3) — 褐色肌・髭・パンクラチオン",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage",name:"Kage-Maru (影丸)",bankIndex:0,baseObjectIndex:90,defaultPaletteId:"vf1-arcade",description:"Bank 0 #90–#105 + 素顔頭部(#108) + 着脱額当て(#107) + 垂れ(#110–#120) — 葉隠流柔術",partFallback:{5:{bank:0,obj:108}},headProp:{objectId:107,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:.85},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[110,111,112,113,114],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[116,117,118,119,120],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah",name:"Sarah Bryant (サラ)",bankIndex:0,baseObjectIndex:121,defaultPaletteId:"vf1-arcade",description:"Bank 0 #121–#136 + ポニーテール(#137–#141×6節 V60 ROM準拠) — マーシャルアーツ",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky",name:"Jacky Bryant (ジャッキー)",bankIndex:0,baseObjectIndex:142,defaultPaletteId:"vf1-arcade",description:"Bank 0 #142–#157 — 逆立て金髪・黒タンクトップ・截拳道",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"dural",name:"Dural (デュラル)",bankIndex:0,baseObjectIndex:222,defaultPaletteId:"dural-chrome",description:"Bank 0 #222–#237 — 全身クローム金属シェーディング（bit 18 / 0x105）",headZOffset:.012,handMorphBank1:{rightStart:598,leftStart:614,frameCount:16,forceChrome:!0},stanceHandOpen:[.85,.85]},{id:"akira-2p",name:"Akira Yuki 2P (結城 晶 2P)",bankIndex:0,baseObjectIndex:468,defaultPaletteId:"vf1-arcade",description:"Bank 0 #468–#483 + 白鉢巻(B3#202)・赤黒リストバンド — 2P カラー衣装",hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"head",anchor:[-.016,.138,-.106],basePitchX:.3,baseYawY:-.24,objectIds:[465,465,465],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[-.03,-.018,.116],basePitchX:-.1,baseYawY:-.18,objectIds:[466,467],stiffness:15,damping:1.9,inertia:5}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.75,.75]},{id:"pai-2p",name:"Pai Chan 2P (パイ・チェン 2P)",bankIndex:0,baseObjectIndex:365,defaultPaletteId:"vf1-arcade",description:"Bank 0 #365–#382 — 2P ピンク＆イエロー衣装 + 2P帽子(B3#182 / #368) + 髪飾り房",partFallback:{3:{bank:0,obj:369},4:{bank:0,obj:370},5:{bank:0,obj:378},6:{bank:0,obj:372},7:{bank:0,obj:373},8:{bank:0,obj:374},9:{bank:0,obj:375},10:{bank:0,obj:376},11:{bank:0,obj:377},12:{bank:0,obj:379},13:{bank:0,obj:380},14:{bank:0,obj:381},15:{bank:0,obj:382}},headProp:{objectId:368,pos:[0,.18,-.005],rot:[Math.PI,0,0],scale:1},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau-2p",name:"Lau Chan 2P (ラウ・チェン 2P)",bankIndex:0,baseObjectIndex:383,defaultPaletteId:"vf1-arcade",description:"Bank 0 #383–#398 — 2P ゴールド＆ブラック衣装 + 辮髪チェーン",partFallback:{6:{bank:0,obj:390},7:{bank:0,obj:389}},headZOffset:.02,hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf-2p",name:"Wolf Hawkfield 2P (ウルフ 2P)",bankIndex:0,baseObjectIndex:270,defaultPaletteId:"vf1-arcade",description:"Bank 0 #270–#285 — 2P ブラック＆シルバー衣装 + 後ろ髪",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry-2p",name:"Jeffry McWild 2P (ジェフリー 2P)",bankIndex:0,baseObjectIndex:302,defaultPaletteId:"vf1-arcade",description:"Bank 0 #302–#317 — 2P ダークグリーンパンツ衣装 + ドレッド房",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage-2p",name:"Kage-Maru 2P (影丸 2P)",bankIndex:0,baseObjectIndex:334,defaultPaletteId:"vf1-arcade",description:"Bank 0 #334–#364 + 黒頭巾(B3#125)・漆黒忍装束 + 着脱額当て(#337) + 黒垂れ(#353–#363)",partFallback:{3:{bank:0,obj:338},4:{bank:0,obj:339},5:{bank:0,obj:347},6:{bank:0,obj:341},7:{bank:0,obj:342},8:{bank:0,obj:343},9:{bank:0,obj:344},10:{bank:0,obj:345},11:{bank:0,obj:346},12:{bank:0,obj:348},13:{bank:0,obj:349},14:{bank:0,obj:350},15:{bank:0,obj:351}},headProp:{objectId:337,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:8.5},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[353,354,355,356,357],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[359,360,361,362,363],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah-2p",name:"Sarah Bryant 2P (サラ 2P)",bankIndex:0,baseObjectIndex:318,defaultPaletteId:"vf1-arcade",description:"Bank 0 #318–#333 — 2P ダークネイビー＆ブラック衣装 + ポニーテール(6節 V60 ROM準拠)",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky-2p",name:"Jacky Bryant 2P (ジャッキー 2P)",bankIndex:0,baseObjectIndex:286,defaultPaletteId:"vf1-arcade",description:"Bank 0 #286–#301 — 2P ダーククリムゾン衣装",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"siba-unused",name:"[未実装] Siba (シバ・アラビア拳法)",bankIndex:0,baseObjectIndex:178,defaultPaletteId:"vf1-arcade",description:"Bank 0 #178–#193 — 開発終盤でアキラと差し替えられた幻のボツキャラ",handMorphBank1:{rightStart:310,leftStart:342,frameCount:32},stanceHandOpen:[.55,.45]},{id:"beta-b1-278",name:"[試作] Beta Fighter A (Bank 1 #278)",bankIndex:1,baseObjectIndex:278,defaultPaletteId:"vf1-arcade",description:"Bank 1 #278–#293 — ROM内に残存する試作モデルA",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]},{id:"beta-b1-294",name:"[試作] Beta Fighter B (Bank 1 #294)",bankIndex:1,baseObjectIndex:294,defaultPaletteId:"vf1-arcade",description:"Bank 1 #294–#309 — 胸傷のある試作モデルB",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]}],Pc=8;function Ac(s,t,e,i,n,a,r,o,l,d,u){var it,At,Pt,Ht,ge,Ae,de,ai,_i,As;const c=t.byBank[e.bankIndex],p=e.baseObjectIndex,h=[],g=[],v=[],m=[];let f=0,x=0;const M=oe=>{var Ue,Le;const zt=(Ue=e.partFallback)==null?void 0:Ue[oe];if(zt){const ve=(Le=t.byBank[zt.bank])==null?void 0:Le[zt.obj];if(ve)return{bankIdx:zt.bank,meta:ve}}const le=p+oe,$t=le>=0&&le<c.length?c[le]:null;return $t?{bankIdx:e.bankIndex,meta:$t}:null},_={polyColorIndices:s.polyColorIndices,romPaletteRgb555:s.romPaletteRgb555,useTrueRomColors:i.id!=="material-debug"},T=(oe,zt,le,$t,Ue,Le=0,ve=0,qe=0,xe=!0,Oe=!1,_e=1)=>{const hi=s.polyBanks[oe],Se=nr(hi,zt,i,_);if(_e!==1){const ut=Se.geometry.getAttribute("position");if(ut){for(let Rt=0;Rt<ut.count;Rt++)ut.setXYZ(Rt,ut.getX(Rt)*_e,ut.getY(Rt)*_e,ut.getZ(Rt)*_e);ut.needsUpdate=!0,Se.geometry.computeBoundingBox(),Se.geometry.computeBoundingSphere()}const ht=Se.normalLines.getAttribute("position");if(ht){for(let Rt=0;Rt<ht.count;Rt++)ht.setXYZ(Rt,ht.getX(Rt)*_e,ht.getY(Rt)*_e,ht.getZ(Rt)*_e);ht.needsUpdate=!0}}if(Oe){const ut=Se.geometry.getAttribute("aM1Flags"),ht=Se.geometry.getAttribute("color");if(ut&&ht){for(let Rt=0;Rt<ut.count;Rt++)ut.setY(Rt,1),ht.setXYZ(Rt,.96,.98,1);ut.needsUpdate=!0,ht.needsUpdate=!0}}const Oi=e.id==="sarah"&&oe===0&&zt.objectIndex===126||e.id==="sarah-2p"&&oe===0&&zt.objectIndex===323,Ai=e.id==="lau"&&oe===0&&zt.objectIndex===56||e.id==="lau-2p"&&oe===0&&zt.objectIndex===388,Ri=e.id==="wolf"&&oe===0&&zt.objectIndex===163||e.id==="wolf-2p"&&oe===0&&zt.objectIndex===275,E=e.id==="jeffry"&&oe===0&&zt.objectIndex===78,U=e.id==="pai-2p"&&oe===0&&zt.objectIndex===378;if(Oi||Ai||Ri||E||U){const ut=Se.geometry,ht=ut.getAttribute("position"),Rt=ut.getAttribute("normal"),Bt=ut.getAttribute("color"),It=ut.getAttribute("aM1Flags");if(ht&&Bt){const Kt=Math.floor(ht.count/3),ne=[];for(let se=0;se<Kt;se++){const Qt=se*3,Vt=(ht.getX(Qt)+ht.getX(Qt+1)+ht.getX(Qt+2))/3;if(Oi){let Ft=!1;for(let ue=0;ue<3;ue++){const Jt=Qt+ue;Bt.getZ(Jt)>.7&&Bt.getX(Jt)<.65&&(Ft=!0)}if(Vt<-.115&&!Ft)continue}else if(Ai){if(Vt<-.108)continue}else if(Ri){if(Vt<-.112)continue}else if(E){if(se>=380&&se<=727||se>=1099)continue}else if(U&&se>=740&&se<=1146){const Ft=(ht.getY(Qt)+ht.getY(Qt+1)+ht.getY(Qt+2))/3,ue=(ht.getZ(Qt)+ht.getZ(Qt+1)+ht.getZ(Qt+2))/3;if(Math.abs(Ft)>.095||ue<.095||Vt<-.085)continue}ne.push(se)}if(ne.length<Kt){const se=ne.length*3,Qt=new Float32Array(se*3),Vt=Rt?new Float32Array(se*3):null,Ft=new Float32Array(se*3),ue=It?new Float32Array(se*It.itemSize):null,Jt=It?It.itemSize:0;for(let He=0;He<ne.length;He++){const on=ne[He]*3,$e=He*3;for(let Ni=0;Ni<3;Ni++){const ae=on+Ni,Me=$e+Ni;if(Qt[Me*3]=ht.getX(ae),Qt[Me*3+1]=ht.getY(ae),Qt[Me*3+2]=ht.getZ(ae),Vt&&Rt&&(Vt[Me*3]=Rt.getX(ae),Vt[Me*3+1]=Rt.getY(ae),Vt[Me*3+2]=Rt.getZ(ae)),Ft[Me*3]=Bt.getX(ae),Ft[Me*3+1]=Bt.getY(ae),Ft[Me*3+2]=Bt.getZ(ae),ue&&It)for(let Ne=0;Ne<Jt;Ne++)ue[Me*Jt+Ne]=It.array[ae*Jt+Ne]}}ut.setAttribute("position",new Te(Qt,3)),Vt&&ut.setAttribute("normal",new Te(Vt,3)),ut.setAttribute("color",new Te(Ft,3)),ue&&ut.setAttribute("aM1Flags",new Te(ue,Jt)),ut.computeBoundingSphere()}}}h.push(Se.geometry,Se.normalLines),xe&&(f+=Se.emittedTriangles,x++);const W=new ce;W.position.set(Le,ve,qe),W.rotation.set(le,$t,Ue);const j=new me(Se.geometry,n);j.frustumCulled=!1,W.add(j);const N=new me(Se.geometry,r);N.visible=l,N.frustumCulled=!1,N.matrixAutoUpdate=!1,W.add(N),g.push(N);const rt=new me(Se.geometry,a);rt.visible=d,rt.frustumCulled=!1,W.add(rt),v.push(rt);const Mt=new er(Se.normalLines,o);return Mt.visible=u,Mt.frustumCulled=!1,Mt.matrixAutoUpdate=!1,W.add(Mt),m.push(Mt),W},S=(oe,zt,le,$t,Ue,Le=0,ve=0,qe=0)=>{var Se;const xe=M(zt);if(!xe)return null;if(zt===5&&e.id==="jacky-2p"&&((Se=t.byBank[0])!=null&&Se[147])){const Oi=t.byBank[0][147],Ai=T(0,Oi,le,$t,Ue,Le,ve,qe,!0,!1,1);return oe.add(Ai),Oi}const Oe=Math.max(xe.meta.sizeX,xe.meta.sizeY,xe.meta.sizeZ),_e=zt===5&&Oe>0&&Oe<.08?10:1,hi=T(xe.bankIdx,xe.meta,le,$t,Ue,Le,ve,qe,!0,!1,_e);return oe.add(hi),xe.meta},k=(oe,zt,le)=>{const $t=e.handMorphBank1,Ue=t.byBank[1];if($t&&Ue){const Le=le==="L"?$t.leftStart:$t.rightStart,ve=$t.frameCount-1,qe=[];for(let xe=0;xe<Pc;xe++){const Oe=Math.round(xe/(Pc-1)*ve),_e=Ue[Le+Oe];if(!_e)continue;const hi=T(1,_e,Math.PI,0,0,0,0,0,xe===0,$t.forceChrome??!1);hi.visible=xe===0,oe.add(hi),qe.push(hi)}if(qe.length>=2)return{holders:qe,activeIdx:0,currentOpen:0}}return S(oe,zt,Math.PI,0,0),null},P=((it=M(8))==null?void 0:it.meta)??null,b=((At=M(11))==null?void 0:At.meta)??null,y=((Pt=M(9))==null?void 0:Pt.meta)??null,R=((Ht=M(3))==null?void 0:Ht.meta)??null,B=((ge=M(0))==null?void 0:ge.meta)??null,D=((Ae=M(6))==null?void 0:Ae.meta)??null,H=((de=M(14))==null?void 0:de.meta)??null,Y=P?Math.max(.11,P.maxX*.56):.14,O=b?b.maxX:.4,V=b?Math.max(.32,b.maxX*.94):.39,z=D&&D.minX<0&&D.minX>-.15?D.minX:-.075,nt=b?Math.max(O*.66,Math.min(O*.78,O*.92+z)):.28,X=b?Math.max(.14,b.sizeZ*.44):.185,q=P?Math.max(.085,P.sizeZ*.29):.105,ot=y?Math.max(.35,y.maxX*.9):.4,ft=R?Math.max(.38,R.maxX*.9):.41,K=B?Math.max(.06,B.maxY*.92):.1,J=H&&H.minX<0&&H.minX>-.1?H.minX:-.032,at=D?Math.max(.22,Math.min(.3,D.maxX+J)):.25,st=H?Math.max(.18,H.maxX*.88):.2,Et=Y+ot+ft+K,Ct=new ce,Dt=new ce;Dt.rotation.y=Math.PI,Ct.add(Dt);const Ot=new ce;Ot.rotation.order="YXZ",Ot.position.set(0,Et*.88,0),Dt.add(Ot);const Tt=Math.PI,Yt=new ye().makeBasis(new L(0,1,0),new L(0,0,1),new L(1,0,0)),I=new ze().setFromRotationMatrix(Yt),Wt=new ye().makeBasis(new L(0,0,-1),new L(-1,0,0),new L(0,1,0)),ct=new ze().setFromRotationMatrix(Wt),mt=new ce;mt.rotation.order="XZY",Ot.add(mt),S(mt,11,Math.PI,0,0,0,0,0);const lt=new ce;lt.rotation.order="XZY";const Ut=e.neckYScale?V*e.neckYScale:O-.008;lt.position.set(Ut,-(e.headZOffset??.012),0),mt.add(lt),S(lt,5,0,0,0,0,0,0);const dt=lt.children[lt.children.length-1]??null;e.id==="kage-2p"&&dt&&dt.traverse(oe=>{if(oe instanceof me&&oe.geometry){const zt=oe.geometry.getAttribute("color");if(zt){for(let le=0;le<zt.count;le++)zt.getX(le)>.65&&zt.getY(le)<.15&&zt.getZ(le)<.15&&zt.setXYZ(le,.1,.1,.1);zt.needsUpdate=!0}}});const A=nv(s,t,e.id),w=A?sv(A,dt,lt,(oe,zt)=>T(oe,zt,0,0,0,0,0,0,!1,!1,1)):null,G=[],$=new ce;$.rotation.copy(I),lt.add($);let tt=null;if(e.headProp){const oe=(ai=t.byBank[0])==null?void 0:ai[e.headProp.objectId];if(oe){const zt=T(0,oe,e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2],e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2],!0,!1),le=e.headProp.scaleVec??[e.headProp.scale,e.headProp.scale,e.headProp.scale];zt.scale.set(le[0],le[1],le[2]),w&&(zt.visible=!1),$.add(zt),tt={mesh:zt,restParent:$,restPos:new L(e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2]),restRot:new ze(e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2]),restScale:e.headProp.scale,restScaleVec:new L(le[0],le[1],le[2]),detached:!1,worldPos:new L,worldVel:new L,angVel:new L,settled:!1}}}const Z=new ce;Z.rotation.order="XZY",Z.position.set(nt,0,-X),mt.add(Z),S(Z,7,Math.PI,0,0);const _t=new ce;_t.position.set(at,0,0),Z.add(_t),S(_t,15,Math.PI,0,0);const xt=new ce;xt.rotation.order="XZY",xt.position.set(st,0,0),_t.add(xt);const pt=k(xt,13,"L"),gt=new ce;gt.rotation.order="XZY",gt.position.set(nt,0,+X),mt.add(gt),S(gt,6,Math.PI,0,0);const et=new ce;et.position.set(at,0,0),gt.add(et),S(et,14,Math.PI,0,0);const vt=new ce;vt.rotation.order="XZY",vt.position.set(st,0,0),et.add(vt);const kt=k(vt,12,"R"),wt=new ce;wt.rotation.order="XZY",Ot.add(wt),S(wt,8,Math.PI,0,0,0,0,0);const bt=new ce;if(bt.rotation.copy(ct),wt.add(bt),e.hairChains){const oe=s.polyBanks[0],zt=t.byBank[0];for(let le=0;le<e.hairChains.length;le++){const $t=e.hairChains[le],Ue=$t.attachTo??"head";let Le=Ue==="pelvis"?bt:$;for(let ve=0;ve<$t.objectIds.length;ve++){const qe=$t.objectIds[ve],xe=zt[qe];if(!xe)continue;const Oe=nr(oe,xe,i,_);h.push(Oe.geometry,Oe.normalLines),f+=Oe.emittedTriangles,x++;const _e=new ce;_e.rotation.order="YXZ";const hi=ve===0?$t.basePitchX:.04,Se=ve===0?$t.baseYawY??0:0,Oi=$t.segSpacingScale??.88,Ai=$t.meshScale??1;if(ve===0)_e.position.set($t.anchor[0],$t.anchor[1],$t.anchor[2]),_e.rotation.set(hi,Se,0);else{const Bt=zt[$t.objectIds[ve-1]],It=(_i=$t.stepLengths)==null?void 0:_i[ve-1],Kt=It!==void 0?It:Bt?Math.max(.036,Bt.maxY*Oi*Ai):.065;_e.position.set(0,-Kt,0)}Le.add(_e);const Ri=new ce;if(Ri.rotation.set(Math.PI,0,0),Ai!==1&&Ri.scale.setScalar(Ai),$t.colorOverride!==void 0){const Bt=Oe.geometry.getAttribute("color");if(Bt){const It=new ie($t.colorOverride);for(let Kt=0;Kt<Bt.count;Kt++)Bt.setXYZ(Kt,It.r,It.g,It.b);Bt.needsUpdate=!0}}const E=new me(Oe.geometry,n);E.frustumCulled=!1,Ri.add(E);const U=new me(Oe.geometry,r);U.visible=l,U.frustumCulled=!1,U.matrixAutoUpdate=!1,Ri.add(U),g.push(U);const W=new er(Oe.normalLines,o);W.visible=u,W.frustumCulled=!1,W.matrixAutoUpdate=!1,Ri.add(W),m.push(W),_e.add(Ri);const j=Ue==="pelvis"?bt:$,N=(As=$t.stepLengths)==null?void 0:As[ve],rt=N!==void 0?N:Math.max(.036,(xe.maxY>.005?xe.maxY:.075)*Oi*Ai),Mt=new L(0,-1,0).applyEuler(new ze($t.basePitchX*(ve===0?1:Math.pow(.7,ve)),$t.baseYawY??0,0,"YXZ")).normalize(),ut=$t.stiffness??12,ht=$t.damping??.89,Rt=$t.inertia??1;G.push({node:_e,parentNode:Le,anchorNode:j,attachTo:Ue,detachWithHeadProp:$t.detachWithHeadProp??!1,basePitchX:hi,baseYawY:Se,linkIndex:ve,chainId:le,segLen:rt,restDirLocal:Mt,tipWorld:new L,prevTipWorld:new L,hasVerletInit:!1,angleX:hi,angleZ:0,velX:0,velZ:0,stiffness:ut,damping:ht,inertia:Rt,springUp:$t.springUp??!1}),Le=_e}}}const Gt=new ce;Gt.rotation.order="XZY",Gt.position.set(Y,0,-q),wt.add(Gt),S(Gt,10,Math.PI,0,0);const Nt=new ce;Nt.position.set(ot,0,0),Gt.add(Nt),S(Nt,4,Math.PI,0,0);const Zt=new ce;Zt.rotation.order="XZY",Zt.position.set(ft,0,0),Nt.add(Zt),S(Zt,1,0,0,Tt);const F=new ce;F.rotation.order="XZY",F.position.set(Y,0,+q),wt.add(F),S(F,9,Math.PI,0,0);const yt=new ce;yt.position.set(ot,0,0),F.add(yt),S(yt,3,Math.PI,0,0);const Q=new ce;return Q.rotation.order="XZY",Q.position.set(ft,0,0),yt.add(Q),S(Q,0,0,0,Tt),{def:e,root:Ct,motionRoot:Dt,rootPose:Ot,joints:{pelvis:wt,torso:mt,head:lt,shoulderL:Z,elbowL:_t,wristL:xt,shoulderR:gt,elbowR:et,wristR:vt,hipL:Gt,kneeL:Nt,ankleL:Zt,hipR:F,kneeR:yt,ankleR:Q},headProp:tt,hairLinks:G,hairPhysics:{prevHeadPos:new L,prevHeadVel:new L,prevHeadForward:new L(0,0,1),prevPelvisPos:new L,prevPelvisVel:new L,prevPelvisForward:new L(0,0,1),initialized:!1},handMorphL:pt,handMorphR:kt,faceRig:w,basePelvisY:Et,footSoleDepth:K,blendChannels:new Float32Array(ii),blendQuats:Array.from({length:12},()=>new Pe),hasBlendInit:!1,totalTriangles:f,partCount:x,geometries:h,wireMeshes:g,shadowMeshes:v,normalLines:m,dispose:()=>{for(const oe of h)oe.dispose()}}}function Rc(s,t,e){if(!s||s.holders.length<2)return;const i=Math.max(0,Math.min(1,t));s.currentOpen+=(i-s.currentOpen)*e;const n=Math.round(s.currentOpen*(s.holders.length-1));n!==s.activeIdx&&(s.holders[s.activeIdx].visible=!1,s.holders[n].visible=!0,s.activeIdx=n)}function In(s,t,e,i=.28){Rc(s.handMorphL,t,i),Rc(s.handMorphR,e,i)}function ov(s,t,e,i,n){var a;s.faceRig&&ml(s.faceRig,t,e,i,n,!!((a=s.headProp)!=null&&a.detached))}const Cc=new Pe,mn=new Pe,Ic=new L,Lc=new L,Dc=new Pe,Fc=new L,Bc=new Pe,Uc=new ze;function lv(s,t,e,i,n){const a=s.headProp;if(!(!a||a.detached)){s.root.updateMatrixWorld(!0),a.mesh.getWorldPosition(a.worldPos),a.mesh.getWorldQuaternion(Dc),a.mesh.getWorldScale(Fc),a.mesh.visible=!0,t.add(a.mesh),a.mesh.position.copy(a.worldPos),a.mesh.quaternion.copy(Dc),a.mesh.scale.copy(Fc),a.worldVel.set(e,i,n),a.angVel.set((Math.random()>.5?1:-1)*(8.5+Math.random()*5),(Math.random()-.5)*9,(Math.random()>.5?1:-1)*(6.5+Math.random()*4.5)),a.detached=!0,a.settled=!1,s.faceRig&&ml(s.faceRig,"knockdown",0,0,0,!0);for(const r of s.hairLinks)r.detachWithHeadProp&&r.linkIndex===0&&(r.node.visible=!1)}}function cv(s){const t=s.headProp;if(t){t.mesh.parent!==t.restParent&&t.restParent.add(t.mesh),t.mesh.position.copy(t.restPos),t.mesh.rotation.copy(t.restRot),t.mesh.scale.copy(t.restScaleVec),t.mesh.visible=!s.faceRig,t.detached=!1,t.settled=!1,t.worldVel.set(0,0,0),t.angVel.set(0,0,0),s.faceRig&&ml(s.faceRig,"idle",0,0,0,!1);for(const e of s.hairLinks)e.detachWithHeadProp&&e.linkIndex===0&&(e.node.visible=!0)}}function dv(s,t,e=4.05){const i=s.headProp;if(!i||!i.detached||i.settled)return;const n=Math.min(Math.max(t,1/240),1/30);i.worldVel.y-=14.8*n,i.worldPos.addScaledVector(i.worldVel,n),Uc.set(i.angVel.x*n,i.angVel.y*n,i.angVel.z*n),Bc.setFromEuler(Uc),i.mesh.quaternion.premultiply(Bc).normalize();const r=Math.abs(i.worldPos.x)<e&&Math.abs(i.worldPos.z)<e?.05:-.5;i.worldPos.y<=r&&(i.worldPos.y=r,Math.abs(i.worldVel.y)>.55?(i.worldVel.y=-i.worldVel.y*.44,i.worldVel.x*=.68,i.worldVel.z*=.68,i.angVel.multiplyScalar(.55)):(i.worldVel.y=0,i.worldVel.x*=.78,i.worldVel.z*=.78,i.angVel.multiplyScalar(.7),i.worldVel.lengthSq()<.008&&i.angVel.lengthSq()<.04&&(i.settled=!0))),i.mesh.position.copy(i.worldPos)}const hv=new L(0,-1,0),uv=new L(0,1,0),Zi=new L,as=new L,Ea=new L,Ke=new L,Qe=new L,Us=new L,Os=new L,Yr=new L,Xr=new L,Ta=new L,Si=new L,rs=new Pe,jr=new Pe,Oc=new Pe;function os(s,t,e){Si.subVectors(s,t);const i=Si.lengthSq();i<e*e&&(i<1e-6?s.set(t.x,t.y,t.z-e):(Si.multiplyScalar(e/Math.sqrt(i)),s.copy(t).add(Si)))}function Xa(s,t){if(s.hairLinks.length===0)return;const e=Math.min(Math.max(t,1/240),1/30);s.root.updateMatrixWorld(!0),s.joints.head.getWorldPosition(Us),s.joints.head.getWorldQuaternion(Cc),Si.set(0,0,.095).applyQuaternion(Cc),Us.add(Si),s.joints.torso.getWorldPosition(Os),s.joints.torso.getWorldQuaternion(mn),Yr.copy(Os),Xr.copy(Os),Si.set(.26,0,0).applyQuaternion(mn),Os.add(Si),Si.set(.15,0,0).applyQuaternion(mn),Yr.add(Si),Si.set(.04,0,0).applyQuaternion(mn),Xr.add(Si),s.joints.pelvis.getWorldPosition(Ta);const n=Ta.y<0||Us.y<.05?-.49:s.root.position.y+.02,a=Us.y-n<.42,r=Math.pow(.76,e*60),o=e*e,l=.065*(e*60),d=l*l;for(let u=0;u<s.hairLinks.length;u++){const c=s.hairLinks[u],p=c.linkIndex===0,h=c.attachTo==="pelvis";if(Zi.copy(c.node.position).applyMatrix4(c.parentNode.matrixWorld),c.anchorNode.getWorldQuaternion(rs),as.copy(c.restDirLocal).applyQuaternion(rs).normalize(),!c.hasVerletInit||Zi.distanceToSquared(c.tipWorld)>2.25)c.tipWorld.copy(Zi).addScaledVector(as,c.segLen),c.prevTipWorld.copy(c.tipWorld),c.hasVerletInit=!0;else{Ea.subVectors(c.tipWorld,c.prevTipWorld).multiplyScalar(r);const v=Ea.lengthSq();if(v>d&&Ea.multiplyScalar(l/Math.sqrt(v)),c.prevTipWorld.copy(c.tipWorld),c.tipWorld.add(Ea),c.springUp)c.tipWorld.y-=2.2*o,c.tipWorld.addScaledVector(as,48*o);else{const m=h?15:13.5;c.tipWorld.y-=m*o;const x=(p?5.5:3.2)*(a?.15:1);c.tipWorld.addScaledVector(as,x*o)}}Ke.subVectors(c.tipWorld,Zi);const g=Ke.length();if(g>1e-5?Ke.multiplyScalar(1/g):Ke.copy(as),c.tipWorld.copy(Zi).addScaledVector(Ke,c.segLen),c.parentNode.getWorldQuaternion(mn),mn.invert(),Qe.copy(Ke).applyQuaternion(mn).normalize(),c.springUp){const v=Math.max(-1,Math.min(1,Qe.dot(c.restDirLocal))),m=Math.acos(v),f=.48;if(m>f){const x=f/m;Qe.lerpVectors(c.restDirLocal,Qe,x).normalize(),c.parentNode.getWorldQuaternion(rs),Ke.copy(Qe).applyQuaternion(rs).normalize(),c.tipWorld.copy(Zi).addScaledVector(Ke,c.segLen)}}else{const v=p?a?2.35:1.48:a?1.15:.78,m=Math.max(-1,Math.min(1,-Qe.y));if(Math.acos(m)>v){const x=Math.sin(v),M=Math.cos(v),_=Math.hypot(Qe.x,Qe.z);_>1e-5?Qe.set(Qe.x/_*x,-M,Qe.z/_*x):Qe.set(0,-M,-x),c.parentNode.getWorldQuaternion(rs),Ke.copy(Qe).applyQuaternion(rs).normalize(),c.tipWorld.copy(Zi).addScaledVector(Ke,c.segLen)}}if(!c.springUp)for(let v=0;v<3;v++){h?os(c.tipWorld,Ta,.105):(os(c.tipWorld,Ta,.122),os(c.tipWorld,Xr,.128),os(c.tipWorld,Yr,.132),os(c.tipWorld,Os,.124),os(c.tipWorld,Us,.12)),c.tipWorld.y<n&&(c.tipWorld.y=n),Ke.subVectors(c.tipWorld,Zi);const m=Ke.length();m>1e-5?Ke.multiplyScalar(1/m):Ke.copy(as),c.tipWorld.copy(Zi).addScaledVector(Ke,c.segLen)}Qe.copy(Ke).applyQuaternion(mn).normalize(),jr.setFromUnitVectors(hv,Qe),c.baseYawY!==0?(Oc.setFromAxisAngle(uv,c.baseYawY),c.node.quaternion.copy(jr).multiply(Oc)):c.node.quaternion.copy(jr),c.node.updateMatrixWorld(!1)}}const Nc=new Float32Array(ii),Gc=new ze,qr=new Pe,Pa=new Pe,On=new Pe;function qo(s,t,e,i,n,a,r){Gc.set(t,e,i,n),qr.setFromEuler(Gc),r&&a<.999?s.slerp(qr,a):s.copy(qr)}function Gi(s,t,e,i,n,a,r,o){qo(t,e,i,n,a,r,o),s.quaternion.copy(t)}function Zd(s,t,e,i,n){const a=(n==null?void 0:n.applyRootXZ)??!1,r=(n==null?void 0:n.applyRootY)??!0,o=(n==null?void 0:n.allowNegativeRootY)??!1,l=(n==null?void 0:n.blendAlpha)??1,d=s.hasBlendInit,u=s.blendChannels;if(d&&l<.999){for(let x=0;x<3;x++)u[x]+=(t[x]-u[x])*l;for(const x of[15,22,32,39]){let M=t[x]-u[x];M>Math.PI?M-=Math.PI*2:M<-Math.PI&&(M+=Math.PI*2),u[x]+=M*l}}else u.set(t);const c=s.basePelvisY/1.15,p=a?u[0]:0,h=r?o?u[1]*c:Math.max(.08,u[1]*c):s.basePelvisY*.84,g=a?-u[2]:0;s.rootPose.position.set(p,h,g);const v=s.blendQuats,m=s.joints;if(Gi(s.rootPose,v[0],t[3],t[4],-t[5],"YXZ",l,d),Gi(m.torso,v[1],t[6],t[7],-t[8],"XZY",l,d),Gi(m.head,v[2],t[9],t[10],-t[11],"XZY",l,d),Gi(m.shoulderR,v[3],t[12],t[13],-t[14],"XZY",l,d),m.elbowR.rotation.set(0,0,-u[15]),Gi(m.wristR,v[4],t[16],t[17],-t[18],"XZY",l,d),Gi(m.shoulderL,v[5],t[19],t[20],-t[21],"XZY",l,d),m.elbowL.rotation.set(0,0,-u[22]),Gi(m.wristL,v[6],t[23],t[24],-t[25],"XZY",l,d),Gi(m.pelvis,v[7],t[26],t[27],-t[28],"XZY",l,d),Gi(m.hipR,v[8],t[29],t[30],-t[31],"XZY",l,d),m.kneeR.rotation.set(0,0,-u[32]),Gi(m.hipL,v[10],t[36],t[37],-t[38],"XZY",l,d),m.kneeL.rotation.set(0,0,-u[39]),qo(v[9],t[33],t[34],-t[35],"XZY",l,d),Pa.copy(s.rootPose.quaternion).multiply(m.pelvis.quaternion).multiply(m.hipR.quaternion).multiply(m.kneeR.quaternion),On.copy(Pa).invert(),m.ankleR.quaternion.copy(On).multiply(v[9]),qo(v[11],t[40],t[41],-t[42],"XZY",l,d),Pa.copy(s.rootPose.quaternion).multiply(m.pelvis.quaternion).multiply(m.hipL.quaternion).multiply(m.kneeL.quaternion),On.copy(Pa).invert(),m.ankleL.quaternion.copy(On).multiply(v[11]),s.hasBlendInit=!0,((n==null?void 0:n.groundFeet)??!0)&&r&&u[1]>.52&&u[1]<1.35){s.root.updateMatrixWorld(!0),m.ankleL.getWorldPosition(Ic),m.ankleR.getWorldPosition(Lc);const x=Math.min(Ic.y,Lc.y)-s.footSoleDepth-s.root.position.y;Math.abs(x)<.35&&(s.rootPose.position.y-=x)}}function zc(s,t,e,i,n=!0,a=!1,r=1){const o=e*30;qd(t,o,n,Nc),Zd(s,Nc,e,i,{applyRootXZ:a,applyRootY:!0,blendAlpha:r,groundFeet:!0})}function Aa(s,t,e,i,n,a,r=1/60){const[o]=s.def.stanceHandOpen??[.6,.6];if(t==="tpose"){const l=s.joints;s.rootPose.position.set(0,s.basePelvisY*.92,0),s.rootPose.rotation.set(0,0,0),l.torso.rotation.set(Math.PI*.5,Math.PI*.5,0,"XZY"),l.head.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),l.pelvis.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),l.shoulderL.rotation.set(0,-Math.PI*.5,0,"XZY"),l.elbowL.rotation.set(0,0,0),l.wristL.rotation.set(0,0,0),l.shoulderR.rotation.set(0,Math.PI*.5,0,"XZY"),l.elbowR.rotation.set(0,0,0),l.wristR.rotation.set(0,0,0),l.hipL.rotation.set(0,0,0),l.kneeL.rotation.set(0,0,0),On.copy(l.pelvis.quaternion).invert(),l.ankleL.quaternion.copy(On),l.hipR.rotation.set(0,0,0),l.kneeR.rotation.set(0,0,0),l.ankleR.quaternion.copy(On);const d=.5+.5*Math.sin(e*2.6);In(s,d,d,.35),Xa(s,r);return}if(a){zc(s,a,e,i,!0,!1,1);const l=.5+.5*Math.sin(e*3);In(s,l,l,.28),Xa(s,r);return}if(n&&n.bank1.size>0){const l={akira:[2,138],"akira-2p":[2,138],pai:[2,128],lau:[1,217],wolf:[1,211],jeffry:[1,227],kage:[1,232],sarah:[1,212],jacky:[1,212],dural:[1,18]};let d;if(t==="stance"){const u=l[s.def.id];u&&(d=u[0]===2?n.bank2.get(u[1]):n.bank1.get(u[1]))}if(!d){const u=t==="punch"?te.p1:t==="kick"?te.k:t==="guard"?te.guardHigh:te.idle;d=n.bank1.get(u)??n.bank1.get(te.idle)}if(d){zc(s,d,e,i,!0,!1,1);const u=.5+.5*Math.sin(e*3.2);if(t==="punch"){const c=e*30%d.frameCount/d.frameCount,p=c>.12&&c<.72?0:o;In(s,p,p,.45)}else if(t==="kick")In(s,.95,.95,.35);else if(t==="guard")In(s,.15,.15,.3);else{const c=Math.max(.05,Math.min(1,o+(u-.5)*.35));In(s,c,c,.24)}Xa(s,r);return}}}const ls=[{id:"vf1-arcade",name:"VF1 Classic Arcade",description:"Model 1 風クラシック配色（肌・道着・帯・リング識別）",colors:[14205854,15251606,15921909,3107012,2369588,13187122,14198330,3967832,8162464,12099706,7243161,13088924,10729417,9402978,5139338,16777215],ambient:.28,diffuse:.82,specularBoost:.25},{id:"akira-1p",name:"Akira 1P (白道着)",description:"結城晶 1P カラー（白道着・黒帯・赤鉢巻）",colors:[14075816,15711894,16053752,2839976,1908260,13904940,15055170,3826841,15790322,12956307,9082278,14470064,10794440,8942684,3426654,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"akira-2p",name:"Akira 2P (青道着)",description:"2P ミラー対戦カラー（青道着・白帯）",colors:[13028822,15711894,2775224,1718650,2040362,15050026,15921909,4029020,3171272,10070200,7109776,12109010,9083824,6846086,2507896,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"dural-chrome",name:"Dural (金属鏡面)",description:"デュラル風シルバー・高コントラスト金属シェーディング",colors:[12109008,13161696,14476524,10135736,8161946,15002868,11057352,8951976,13688040,9741492,7899288,11583696,10267320,8425116,6846600,16777215],ambient:.22,diffuse:.9,specularBoost:.65},{id:"material-debug",name:"Material Slot ID Debug",description:"link[20:17] マテリアルスロット番号をビビッド色で可視化",colors:[9741240,3718648,16020150,4906624,16498468,16281969,10980346,3003583,16486972,15235577,8490232,3462041,16436245,16478597,6333946,16777215],ambient:.32,diffuse:.78,specularBoost:.15}],Hc={type:"change"},gl={type:"start"},Qd={type:"end"},Ra=new dl,Vc=new gn,pv=Math.cos(70*Mu.DEG2RAD),Re=new L,li=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$r=1e-6;class fv extends sp{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:ms.ROTATE,TWO:ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Pe,this._lastTargetPosition=new L,this._quat=new Pe().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ql,this._sphericalDelta=new Ql,this._scale=1,this._panOffset=new L,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new L,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gv.bind(this),this._onPointerDown=mv.bind(this),this._onPointerUp=vv.bind(this),this._onContextMenu=Sv.bind(this),this._onMouseWheel=_v.bind(this),this._onKeyDown=Mv.bind(this),this._onTouchStart=yv.bind(this),this._onTouchMove=wv.bind(this),this._onMouseDown=bv.bind(this),this._onMouseMove=xv.bind(this),this._interceptControlDown=kv.bind(this),this._interceptControlUp=Ev.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hc),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;Re.copy(e).sub(this.target),Re.applyQuaternion(this._quat),this._spherical.setFromVector3(Re),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=li:i>Math.PI&&(i-=li),n<-Math.PI?n+=li:n>Math.PI&&(n-=li),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Re.setFromSpherical(this._spherical),Re.applyQuaternion(this._quatInverse),e.copy(this.target).add(Re),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Re.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const d=new L(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(o),this.object.updateMatrixWorld(),r=Re.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ra.origin.copy(this.object.position),Ra.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ra.direction))<pv?this.object.lookAt(this.target):(Vc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ra.intersectPlane(Vc,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>$r||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$r||this._lastTargetPosition.distanceToSquared(this.target)>$r?(this.dispatchEvent(Hc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?li/60*this.autoRotateSpeed*t:li/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Re.setFromMatrixColumn(e,0),Re.multiplyScalar(-t),this._panOffset.add(Re)}_panUp(t,e){this.screenSpacePanning===!0?Re.setFromMatrixColumn(e,1):(Re.setFromMatrixColumn(e,0),Re.crossVectors(this.object.up,Re)),Re.multiplyScalar(t),this._panOffset.add(Re)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;Re.copy(n).sub(this.target);let a=Re.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=t-i.left,a=e-i.top,r=i.width,o=i.height;this._mouse.x=n/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(li*this._rotateDelta.x/e.clientHeight),this._rotateUp(li*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(n,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(li*this._rotateDelta.x/e.clientHeight),this._rotateUp(li*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function mv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function gv(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function vv(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qd),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function bv(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=fe.DOLLY;break;case vs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=fe.ROTATE}break;case vs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(gl)}function xv(s){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function _v(s){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(s.preventDefault(),this.dispatchEvent(gl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Qd))}function Mv(s){this.enabled!==!1&&this._handleKeyDown(s)}function yv(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case ms.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=fe.TOUCH_ROTATE;break;case ms.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case ms.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=fe.TOUCH_DOLLY_PAN;break;case ms.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(gl)}function wv(s){switch(this._trackPointer(s),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=fe.NONE}}function Sv(s){this.enabled!==!1&&s.preventDefault()}function kv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ev(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zr(){return new Vi({uniforms:{uLightDir:{value:new L(.45,.78,.43).normalize()},uAmbient:{value:.28},uDiffuse:{value:.82},uSpecularBoost:{value:.25},uMode:{value:0}},vertexShader:`
      attribute vec3 color;
      attribute vec2 aM1Flags;

      uniform vec3 uLightDir;
      uniform float uAmbient;
      uniform float uDiffuse;
      uniform float uSpecularBoost;
      uniform int uMode;

      varying vec3 vLitColor;
      varying vec3 vBackLitColor;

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
        vec3 vd = normalize(cameraPosition - worldPos.xyz);
        vec3 ld = normalize(uLightDir);

        vLitColor = shadeModel1(wn, ld, vd, color, aM1Flags);
        vBackLitColor = shadeModel1(-wn, ld, vd, color, aM1Flags);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      varying vec3 vLitColor;
      varying vec3 vBackLitColor;

      void main() {
        gl_FragColor = vec4(gl_FrontFacing ? vLitColor : vBackLitColor, 1.0);
      }
    `,side:Ui})}function Wc(){return new Vi({uniforms:{uLightDir:{value:new L(.45,.78,.43).normalize()},uPlaneY:{value:.014},uOuterPlaneY:{value:-.501},uShadowAlpha:{value:.38},uRingHalf:{value:999},uDualPlane:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:bi})}const Xe={p1:{id:"p1",label:"Jab (P)",startup:7,active:4,recovery:11,damage:10,hitLevel:"high",knockback:.85,blockPush:.9,launchY:0,hitstun:20,blockstun:11,hitstop:2,activeLimb:"wristL",reachOffset:.12,hitRadius:.17,lungeSpeed:.65,chainWindowStart:4,nextChainP:"p2",nextChainK:"pk"},p2:{id:"p2",label:"Straight (P-P)",startup:7,active:5,recovery:13,damage:12,hitLevel:"high",knockback:1,blockPush:1.1,launchY:0,hitstun:22,blockstun:12,hitstop:2,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:2.8,chainWindowStart:4,nextChainP:"p3",nextChainK:"ppk"},p3:{id:"p3",label:"Palm Finisher (P-P-P)",startup:9,active:5,recovery:18,damage:17,hitLevel:"mid",knockback:2.6,blockPush:1.8,launchY:2.6,hitstun:22,blockstun:13,hitstop:6,activeLimb:"wristL",reachOffset:.15,hitRadius:.2,lungeSpeed:3.8,chainWindowStart:5,nextChainK:"pppk",sfxHeavy:!0},pppk:{id:"pppk",label:"4-Hit Combo Kick (P-P-P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleL",reachOffset:.18,hitRadius:.25,lungeSpeed:1.8,sfxHeavy:!0},pppkLow:{id:"pppkLow",label:"4-Hit Low Sweep (P-P-P-↓+K)",startup:11,active:6,recovery:22,damage:22,hitLevel:"low",knockback:2.1,blockPush:1.8,launchY:2.6,hitstun:28,blockstun:15,hitstop:7,activeLimb:"ankleR",reachOffset:.17,hitRadius:.18,lungeSpeed:2.2,isSweep:!0,sfxHeavy:!0},ppbp:{id:"ppbp",label:"Beat Backfist (P-P-←+P)",startup:9,active:5,recovery:16,damage:16,hitLevel:"high",knockback:1.5,blockPush:1.4,launchY:0,hitstun:24,blockstun:13,hitstop:4,activeLimb:"wristR",reachOffset:.13,hitRadius:.16,lungeSpeed:2.6,chainWindowStart:4,nextChainK:"ppbpK",sfxHeavy:!0},ppbpK:{id:"ppbpK",label:"Beat Spin Kick (P-P-←+P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"high",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},pk:{id:"pk",label:"Snap Kick (P-K)",startup:9,active:5,recovery:16,damage:17,hitLevel:"high",knockback:3.4,blockPush:2,launchY:0,hitstun:21,blockstun:13,hitstop:5,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:2.2,chainWindowStart:6,nextChainK:"kk",sfxHeavy:!0},ppk:{id:"ppk",label:"Roundhouse (P-P-K)",startup:10,active:5,recovery:19,damage:22,hitLevel:"high",knockback:3.4,blockPush:2.2,launchY:3.5,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.15,hitRadius:.18,lungeSpeed:2.5,sfxHeavy:!0},fp:{id:"fp",label:"Mid Elbow (→+P)",startup:10,active:5,recovery:16,damage:20,hitLevel:"mid",knockback:2.8,blockPush:1.9,launchY:2.4,hitstun:22,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.4,sfxHeavy:!0},bp:{id:"bp",label:"Signature Strike (←+P)",startup:11,active:5,recovery:18,damage:25,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.6,hitstun:26,blockstun:15,hitstop:8,activeLimb:"torso",reachOffset:.16,hitRadius:.2,lungeSpeed:3.8,sfxHeavy:!0},dashP:{id:"dashP",label:"Lunge Special (→→+P)",startup:10,active:6,recovery:18,damage:26,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.9,hitstun:26,blockstun:14,hitstop:8,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:4.2,sfxHeavy:!0},dfP:{id:"dfP",label:"Diagonal Strike (↘+P)",startup:10,active:5,recovery:16,damage:21,hitLevel:"mid",knockback:3.1,blockPush:2,launchY:3.4,hitstun:24,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.2,sfxHeavy:!0},dfK:{id:"dfK",label:"Diagonal Kick (↘+K)",startup:10,active:6,recovery:19,damage:20,hitLevel:"low",knockback:2.4,blockPush:1.8,launchY:2.8,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,isSweep:!0,sfxHeavy:!0},dashK:{id:"dashK",label:"Dash Special Kick (→→+K)",startup:11,active:6,recovery:21,damage:26,hitLevel:"mid",knockback:4.2,blockPush:2.4,launchY:4.4,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:4,sfxHeavy:!0},cp:{id:"cp",label:"Low Punch (↓+P)",startup:8,active:4,recovery:11,damage:9,hitLevel:"low",knockback:1.4,blockPush:1,launchY:0,hitstun:14,blockstun:9,hitstop:4,activeLimb:"wristL",reachOffset:.11,hitRadius:.15,lungeSpeed:.45},k:{id:"k",label:"High Side Kick (K)",startup:10,active:5,recovery:17,damage:19,hitLevel:"high",knockback:3.6,blockPush:2.1,launchY:0,hitstun:21,blockstun:13,hitstop:6,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:.9,chainWindowStart:5,nextChainK:"kk",sfxHeavy:!0},kk:{id:"kk",label:"Double Kick (K-K)",startup:10,active:5,recovery:19,damage:23,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:25,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,sfxHeavy:!0},fk:{id:"fk",label:"Launching Knee (→+K)",startup:11,active:5,recovery:19,damage:21,hitLevel:"mid",knockback:1.9,blockPush:1.8,launchY:6.6,hitstun:30,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.14,hitRadius:.18,lungeSpeed:3,sfxHeavy:!0},bk:{id:"bk",label:"Signature Kick (←+K)",startup:11,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:4.1,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},ck:{id:"ck",label:"Low Sweep (↓+K)",startup:11,active:5,recovery:21,damage:18,hitLevel:"low",knockback:1.9,blockPush:1.6,launchY:2.6,hitstun:28,blockstun:15,hitstop:6,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2,isSweep:!0,sfxHeavy:!0},sigPK:{id:"sigPK",label:"Special Strike (P+K)",startup:11,active:6,recovery:20,damage:28,hitLevel:"mid",knockback:4.4,blockPush:2.6,launchY:4.3,hitstun:30,blockstun:15,hitstop:9,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:3.4,sfxHeavy:!0},sigKG:{id:"sigKG",label:"Special Kick (K+G)",startup:12,active:6,recovery:21,damage:27,hitLevel:"high",knockback:4.5,blockPush:2.5,launchY:4.6,hitstun:30,blockstun:15,hitstop:9,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:3,sfxHeavy:!0},jp:{id:"jp",label:"Jump Punch",startup:6,active:12,recovery:10,damage:15,hitLevel:"mid",knockback:2.4,blockPush:1.6,launchY:0,hitstun:18,blockstun:12,hitstop:5,activeLimb:"wristR",reachOffset:.12,hitRadius:.17,lungeSpeed:0,isAir:!0},jk:{id:"jk",label:"Flying Kick",startup:20,active:6,recovery:44,damage:30,hitLevel:"mid",knockback:3.4,blockPush:2.8,launchY:3,hitstun:24,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:0,isAir:!0,sfxHeavy:!0},throw:{id:"throw",label:"Shoulder Throw (P+G)",startup:4,active:5,recovery:15,damage:34,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.14,hitRadius:.25,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwF:{id:"throwF",label:"Forward Command Throw (→+P+G)",startup:4,active:5,recovery:15,damage:40,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwB:{id:"throwB",label:"Back Command Throw (←+P+G)",startup:4,active:5,recovery:15,damage:42,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwBF:{id:"throwBF",label:"Special Command Throw (←→+P+G)",startup:4,active:6,recovery:16,damage:52,hitLevel:"throw",knockback:9,blockPush:0,launchY:5.8,hitstun:40,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.16,hitRadius:.27,lungeSpeed:.7,isThrow:!0,sfxHeavy:!0},pounce:{id:"pounce",label:"Pouncing Down Attack (↑+P)",startup:34,active:28,recovery:14,damage:24,hitLevel:"down",knockback:1.5,blockPush:0,launchY:0,hitstun:18,blockstun:0,hitstop:8,activeLimb:"wristR",reachOffset:.22,hitRadius:.65,lungeSpeed:0,hitsDowned:!0,isPounce:!0,sfxHeavy:!0},lowDown:{id:"lowDown",label:"Ground Down Strike (↓+P)",startup:8,active:6,recovery:14,damage:15,hitLevel:"down",knockback:1,blockPush:0,launchY:0,hitstun:14,blockstun:0,hitstop:6,activeLimb:"wristL",reachOffset:.28,hitRadius:.62,lungeSpeed:2,hitsDowned:!0,sfxHeavy:!0},lowKG:{id:"lowKG",label:"レッグスライサー Leg Slicer (↓+K+G)",startup:18,active:6,recovery:36,damage:26,hitLevel:"low",knockback:2.2,blockPush:1.8,launchY:2,hitstun:26,blockstun:16,hitstop:7,activeLimb:"ankleR",reachOffset:.22,hitRadius:.22,lungeSpeed:2.4,isSweep:!0,sfxHeavy:!0},somersault:{id:"somersault",label:"サマーソルトキック Somersault (↖+K)",startup:10,active:8,recovery:22,damage:26,hitLevel:"mid",knockback:3.4,blockPush:2.2,launchY:4.5,hitstun:30,blockstun:14,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.2,lungeSpeed:1.4,sfxHeavy:!0}},ar={akira:{bp:"鉄山靠 Tetsuzanko (←+P / ←→→+P+K)",bk:"連環腿 Renkantai (←+K)",dfP:"猛虎硬爬山 Mouko Kouhazan (↘+P / ↓→+P)",dfK:"側腿 Sokutai (↘+K)",dashP:"上歩頂肘 / 裡門頂肘 (→→+P)",dashK:"躍歩飛び蹴り Yakuho Kick (→→+K)",sigPK:"崩撃雲身双虎掌 Soukosho (P+K)",sigKG:"提膝弾腿 Teishitsu Dantai (K+G)",pppk:"八極連撃 (P-P-P-K)",throwLabel:"倒身捜腿 Toushin Soutai (→+P+G)",pounce:"震脚2連追い討ち (↑+P)"},pai:{bp:"燕青裏掌 Ensei Back Palm (←+P)",bk:"高蹴腿 High Crescent Kick (←+K)",dfP:"燕青崩拳 Ensei Upper (↘+P)",dfK:"旋裁腿 Low Spin Sweep (↘+K)",dashP:"翻身掌 Hanshinsho (→→+P)",dashK:"旋風脚 Senpukyaku (→→+K)",sigPK:"燕青連脚 Ensei Spin Kick (P+K)",sigKG:"燕青脚 Ensei Rising Kick (K+G)",lowKG:"旋裁腿 Low Spin Sweep (↓+K+G)",pppk:"燕青拳四連撃 (P-P-P-K)",throwLabel:"背負い投げ (P+G)",pounce:"燕青追い討ち (↑+P)"},lau:{bp:"斜上掌 Shajousho (←+P)",bk:"虎燕旋風脚 Spin Kick (←+K)",dfP:"虎砲 Kohou Upper Palm (↘+P)",dfK:"地掃腿 Low Spin Sweep (↘+K)",dashP:"虎燕突き Koen Thrust (→→+P)",dashK:"虎燕飛び蹴り Koen Jump Kick (→→+K)",sigPK:"虎燕連脚 Koen Spin Kick (P+K)",sigKG:"虎燕脚 Koen Crescent (K+G)",lowKG:"地掃腿 Low Spin Sweep (↓+K+G)",pppk:"虎燕四連撃 (P-P-P-K)",throwLabel:"虎燕投げ (P+G)",pounce:"虎燕追い討ち (↑+P)"},wolf:{bp:"ショートラリアット Lariat (←+P)",bk:"ローリングソバット Sobat (←+K)",dfP:"ボディブロー / アッパー (↘+P)",dfK:"ローニー / ミドルキック (↘+K)",dashP:"ボディプレス Body Press (→→+P)",dashK:"ドロップキック Dropkick (→→+K)",sigPK:"トマホークチョップ Chop (P+K)",sigKG:"フライングニールキック (K+G)",pppk:"パワーコンビネーション (P-P-P-K)",throwLabel:"ボディスラム / スープレックス (P+G)",pounce:"エルボードロップ追い討ち (↑+P)"},jeffry:{bp:"ハンマーパンチ Hammer (←+P)",bk:"ヒールキック Heel Kick (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"トーキック Toe Kick (↘+K)",dashP:"ヘッドバット Headbutt (→→+P)",dashK:"ヒップアタック / 飛び蹴り (→→+K)",sigPK:"ダブルハンマー Double (P+K)",sigKG:"ケンカキック Power Kick (K+G)",pppk:"パンクラチオン連撃 (P-P-P-K)",throwLabel:"バックドロップ / スープレックス (P+G)",pounce:"ボディスタンプ追い討ち (↑+P)"},kage:{bp:"霞掌打 / 裏拳 Uraken (←+P)",bk:"弧月蹴り Kogetsu Kick (←+K)",dfP:"水月掌 Suigetsu Palm (↘+P)",dfK:"影すくい Low Spin Sweep (↘+K)",dashP:"影滑り・前転突進 Roll (→→+P)",dashK:"龍尾閃 Dragon Roll Kick (→→+K)",sigPK:"葉隠疾風連撃 Shippu (P+K)",sigKG:"踵落とし Heel Drop (K+G)",lowKG:"弧月蹴り Kogetsu Kick (↓+K+G)",pppk:"葉隠四連撃 (P-P-P-K)",throwLabel:"肩車 / 葉隠投げ (P+G)",pounce:"忍法追い討ち (↑+P)"},sarah:{bp:"スピンバックナックル Backfist (←+P)",bk:"スピンハイキック Spin High Kick (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"ジャックナイフキック Jackknife (↘+K)",dashP:"ライジングエルボー Elbow (→→+P)",dashK:"ダッシュニー / フライングキック (→→+K)",sigPK:"ハイステップキック Step High Kick (P+K)",sigKG:"スピンサイドキック Spin Side (K+G)",lowKG:"レッグスライサー Leg Slicer (↓+K+G)",pppk:"マーシャル四連撃 (P-P-P-K)",throwLabel:"ネックブリーカー (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},jacky:{bp:"スピンバックナックル (←+P)",bk:"スピンヒールキック Spin (←+K)",dfP:"ライトニングアッパー (↘+P)",dfK:"サイドキック Side Kick (↘+K)",dashP:"ビートバックナックル Backfist (→→+P)",dashK:"ハイスピンキック Spin (→→+K)",sigPK:"ライトニングキック (P+K)",sigKG:"スピンサイドキック (K+G)",lowKG:"レッグスライサー Leg Slicer (↓+K+G)",pppk:"截拳道四連撃 (P-P-P-K)",throwLabel:"ブレーンバスター (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},dural:{bp:"クローム斜上掌 Chrome Bash (←+P)",bk:"クローム連環腿 Spin Kick (←+K)",dfP:"クローム猛虎硬爬山 (↘+P)",dfK:"クローム影すくい Sweep (↘+K)",dashP:"クロームボディプレス (→→+P)",dashK:"クローム旋風脚 High Spin (→→+K)",sigPK:"クローム鉄山靠 Tetsuzanko (P+K)",sigKG:"クロームスピンキック (K+G)",pppk:"デュラル四連撃 (P-P-P-K)",throwLabel:"クロームスープレックス (P+G)",pounce:"クローム追い討ち (↑+P)"}},hr={akira:{throwB:{label:"伏虎・獅撲 Fukuho (←+P+G)",cmd:"← + P+G"},throwBF:{label:"龍尾推・大纏投げ Ryuubi (←→+P+G)",cmd:"← → + P+G"}},pai:{throwF:{label:"旋風投げ Senpu Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"燕青返し Ensei Return (←+P+G)",cmd:"← + P+G"},throwBF:{label:"燕青大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},lau:{throwB:{label:"虎燕巴投げ Koen Tomoe (←+P+G)",cmd:"← + P+G"},throwBF:{label:"虎燕大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},wolf:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"ダブルアームスープレックス (←+P+G)",cmd:"← + P+G"},throwBF:{label:"ジャイアントスイング Giant Swing (←→+P+G / ←↙↓↘→+P)",cmd:"←→+P+G / ←↙↓↘→+P"}},jeffry:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"バックブリーカー Backbreaker (←+P+G)",cmd:"← + P+G"},throwBF:{label:"スプラッシュマウンテン Splash Mountain (←→+P+G)",cmd:"← → + P+G"}},kage:{throwF:{label:"巴投げ Tomoe Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"十尺投げ Tenfoot Toss (←+P+G)",cmd:"← + P+G"},throwBF:{label:"葉隠返し Hagakure Throw (←→+P+G)",cmd:"← → + P+G"}},sarah:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},jacky:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},dural:{throwF:{label:"クロームスプラッシュマウンテン (→+P+G)",cmd:"→ + P+G"},throwB:{label:"クローム巴投げ (←+P+G)",cmd:"← + P+G"},throwBF:{label:"クロームジャイアントスイング (←→+P+G)",cmd:"← → + P+G"}}};function Ns(s,t){var i;const e=s.replace(/-2p$/,"").startsWith("akira")?"akira":s.replace(/-2p$/,"");return!!((i=hr[e])!=null&&i[t])}function Jd(s,t){var a;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e;if(t==="throwF"||t==="throwB"||t==="throwBF"){const r=(a=hr[i])==null?void 0:a[t];if(r)return r.label}const n=ar[i];if(n){if(t==="bp")return n.bp;if(t==="bk")return n.bk;if(t==="dfP")return n.dfP;if(t==="dfK")return n.dfK;if(t==="dashP")return n.dashP;if(t==="dashK")return n.dashK;if(t==="sigPK")return n.sigPK;if(t==="sigKG")return n.sigKG;if(t==="lowKG"&&n.lowKG)return n.lowKG;if(t==="pppk")return n.pppk;if(t==="throw")return n.throwLabel;if(t==="pounce")return n.pounce}return Xe[t].label}function cs(s,t,e,i){const n=s.replace(/-2p$/,""),a=n.startsWith("akira")?"akira":n;if(t==="p1")return e==="p"?"p2":"pk";if(t==="p2")return a==="akira"?null:e==="p"?a==="jacky"&&i.back?"ppbp":"p3":a==="wolf"||a==="jeffry"?null:"ppk";if(t==="p3"){if(e==="k"){if(a==="sarah"&&i.up)return"somersault";if(a==="pai"||a==="lau"||a==="sarah"||a==="dural")return i.down?"pppkLow":"pppk";if(a==="kage")return"pppk"}return null}return t==="ppbp"?e==="k"&&a==="jacky"?"ppbpK":null:t==="k"?e==="k"&&(a==="jacky"||a==="sarah")?"kk":null:t==="fk"&&e==="k"&&a==="sarah"?"kk":null}const Kc={akira:"P-P (八門開打) · P-K",pai:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",lau:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",jacky:"P-P-P · P-P-K · P-P-←+P-K · P-K · K-K",sarah:"P-P-P-K · P-P-P-↓+K · P-P-P-↖+K · P-P-K · P-K · K-K · →+K-K",kage:"P-P-P-K · P-P-K · P-K",wolf:"P-P-P (3連打) · P-K",jeffry:"P-P-P (3連打) · P-K",dural:"P-P-P-K · P-P-K · P-K"};function $o(s){var i;const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return!!((i=ar[e])!=null&&i.lowKG)}function vl(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return e==="akira"||e==="pai"||e==="dural"}function rr(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return e==="sarah"||e==="pai"||e==="jacky"||e==="kage"||e==="dural"}function Tv(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t,i=ar[e]??ar.akira,n=Kc[e]??Kc.akira,a=[["Move / Jump","A D W S (or ← → ↑ ↓) · Double-tap Dash"],["ROM Combos",n],["↘ + P",i.dfP],["↘ + K",i.dfK],["← + P",i.bp],["← + K",i.bk],["→→ + P",i.dashP],["→→ + K",i.dashK],["P + K (or I)",i.sigPK],["K + G (or O)",i.sigKG]];i.lowKG&&a.push(["↓ + K + G",i.lowKG]),rr(e)&&a.push(["↖ + K (後上+K)","サマーソルトキック Somersault Kick"]),a.push([vl(e)?"↑+P / ↓+P":"↑ + P",`ダウン攻撃: ${i.pounce} (相手ダウン中)`],e==="akira"?["→ + P+G","倒身捜腿 (コマンド投げ・P+G単体投げなし)"]:["P + G (or U)",i.throwLabel]);const r=hr[e];if(r)for(const o of["throwF","throwB","throwBF"]){const l=r[o];l&&a.push([l.cmd,l.label])}return a}function th(s){return s.startup+s.active+s.recovery}const Pv={akira:{p1:[12,4,6,6],p2:[15,4,7,0],pk:[23,7,10,0],k:[25,7,11,0],fk:[25,7,11,0],bp:[30,8,16,0],bk:[43,5,13,0],dfP:[21,5,10,0],dfK:[28,5,10,0],dashP:[18,5,11,0],dashK:[35,5,14,0],sigPK:[16,3,8,0],sigKG:[28,6,12,0],lowDown:[25,8,17,0],pounce:[36,22,23,0]},pai:{p1:[15,3,6,6],p2:[18,3,6,7],p3:[15,4,7,7],pk:[30,7,11,0],ppk:[28,7,11,0],pppk:[37,8,14,0],pppkLow:[38,8,15,0],bp:[20,4,9,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[34,9,14,0],dashP:[40,14,23,0],dashK:[35,9,14,0],sigPK:[33,8,13,0],sigKG:[30,6,11,0],k:[24,7,10,0],fk:[24,7,10,0],lowDown:[25,9,13,0],pounce:[41,19,21,0],somersault:[30,4,12,0]},lau:{p1:[16,4,6,6],p2:[19,3,7,7],p3:[20,5,8,8],pk:[30,7,11,0],ppk:[30,7,11,0],pppk:[38,9,15,0],pppkLow:[35,9,14,0],bp:[25,6,11,0],bk:[36,10,15,0],dfP:[25,5,10,0],dfK:[36,10,15,0],dashP:[24,5,11,0],dashK:[25,9,15,0],sigPK:[40,14,23,0],sigKG:[30,6,11,0],k:[25,7,11,0],fk:[25,7,11,0],pounce:[35,19,25,0]},jacky:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,3,7,0],ppbp:[20,5,8,8],ppbpK:[30,7,11,0],pk:[28,7,10,0],ppk:[28,7,11,0],bp:[24,6,11,0],bk:[25,8,13,0],dfP:[24,5,11,0],dfK:[30,7,11,0],dashP:[20,5,10,0],dashK:[36,10,15,0],sigPK:[28,6,11,0],sigKG:[27,8,13,0],k:[24,7,10,9],fk:[25,7,11,0],kk:[32,9,14,0],pounce:[43,19,20,0],somersault:[30,4,12,0]},sarah:{p1:[11,3,5,5],p2:[15,4,6,6],p3:[16,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[40,5,12,0],pppkLow:[38,11,18,0],bp:[24,6,11,0],bk:[28,6,9,0],dfP:[24,6,10,0],dfK:[25,6,10,0],lowKG:[30,9,12,0],dashP:[20,6,9,0],dashK:[34,7,11,0],sigPK:[24,7,10,0],sigKG:[27,10,13,0],k:[24,6,9,8],fk:[27,7,10,8],kk:[21,2,11,0],pounce:[43,19,20,0],somersault:[30,4,12,0]},kage:{p1:[11,3,5,5],p2:[14,3,6,6],p3:[15,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],bp:[40,12,20,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[39,11,17,0],dashP:[23,4,11,0],dashK:[60,10,18,0],sigPK:[58,9,18,0],sigKG:[40,5,13,0],k:[24,6,10,0],fk:[24,6,10,0],pounce:[45,25,26,0],somersault:[30,6,13,0]},wolf:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[35,6,14,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[44,12,22,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[29,7,12,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[37,18,19,0]},jeffry:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[25,6,11,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[23,4,11,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[27,8,13,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[56,15,16,0]},dural:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,4,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],pppkLow:[35,9,14,0],bp:[25,6,11,0],bk:[43,5,13,0],dfP:[21,5,10,0],dfK:[39,11,17,0],dashP:[44,12,22,0],dashK:[35,9,14,0],sigPK:[30,8,16,0],sigKG:[27,8,13,0],k:[25,7,11,0],fk:[25,7,11,0],lowDown:[25,9,13,0],pounce:[65,25,26,0],somersault:[30,4,12,0]}};function Ln(s,t){var r;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e,n=(r=Pv[i])==null?void 0:r[t];if(n){const[o,l,d,u]=n,c=Math.max(4,l*2),p=Math.max(c+4,(d+1)*2),h=Math.max(p+6,o*2),g=u>0?Math.max(c+2,u*2):p;return{startup60:c,activeEnd60:p,total60:h,chain60:g}}const a=Xe[t];return{startup60:a.startup,activeEnd60:a.startup+a.active,total60:th(a),chain60:a.startup+a.active}}const ci=new Float32Array(ii),Yc={akira:{idle:{bank:2,id:138},walkFwd:{bank:2,id:546},walkBack:{bank:1,id:182},p1:{bank:2,id:166},p1Far:{bank:2,id:167},p2:{bank:2,id:169},p3:{bank:2,id:168},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:2,id:35},ppk:{bank:1,id:5},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:4},bk:{bank:2,id:454},dfP:{bank:2,id:1},dfK:{bank:1,id:52},dashP:{bank:1,id:240},dashK:{bank:1,id:57},sigPK:{bank:2,id:168},sigKG:{bank:1,id:86},pppk:{bank:1,id:57},kk:{bank:1,id:3},throwAtk:{bank:2,id:572},throwDef:{bank:2,id:573},throwMeta:{total30:32,slam30:16,atkEnd:[.21,-.02],defEnd:[-.25,.85],defEndKdYawOffset:-1.222,atkEndsGrounded:!1,damage:50},cmdThrows:{throwB:{atk:{bank:2,id:243},def:{bank:2,id:244},meta:{total30:47,slam30:33,atkEnd:[.1,.33],defEnd:[-1.48,1.62],defEndKdYawOffset:-2.279,atkEndsGrounded:!1,damage:30}},throwBF:{atk:{bank:2,id:178},def:{bank:2,id:179},meta:{total30:55,slam30:33,atkEnd:[0,.21],defEnd:[0,-2.54],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:50}}},pounce:{bank:2,id:196},lowDown:{bank:2,id:503},victoryA:{bank:1,id:90},victoryB:{bank:2,id:56}},pai:{idle:{bank:2,id:128},walkFwd:{bank:2,id:473},walkBack:{bank:1,id:182},p1:{bank:2,id:329},p1Far:{bank:2,id:330},p2:{bank:2,id:332},p3:{bank:2,id:336},pk:{bank:2,id:64},k:{bank:2,id:375},fk:{bank:2,id:378},fp:{bank:1,id:4},ppk:{bank:2,id:132},cp:{bank:2,id:355},ck:{bank:2,id:374},bp:{bank:2,id:331},bk:{bank:1,id:198},dfP:{bank:2,id:317},dfK:{bank:2,id:524},lowKG:{bank:2,id:524},dashP:{bank:2,id:601},dashK:{bank:2,id:523},sigPK:{bank:1,id:8},sigKG:{bank:1,id:193},somersault:{bank:2,id:538},pppk:{bank:2,id:525},pppkLow:{bank:1,id:9},kk:{bank:2,id:376},throwAtk:{bank:2,id:6},throwDef:{bank:2,id:7},throwMeta:{total30:60,slam30:37,atkEnd:[.1,0],defEnd:[-1,.2],defEndKdYawOffset:-.782,atkEndsGrounded:!1,damage:50},cmdThrows:{throwF:{atk:{bank:2,id:42},def:{bank:2,id:43},meta:{total30:47,slam30:34,atkEnd:[-.34,.07],defEnd:[0,1.5],defEndKdYawOffset:-.007,atkEndsGrounded:!0,damage:60}},throwB:{atk:{bank:2,id:570},def:{bank:2,id:571},meta:{total30:39,slam30:20,atkEnd:[-.45,1.21],defEnd:[-.75,1.74],defEndKdYawOffset:-1.939,atkEndsGrounded:!1,damage:50}},throwBF:{atk:{bank:2,id:496},def:{bank:2,id:497},meta:{total30:60,slam30:21,atkEnd:[-.38,4.45],defEnd:[-.38,2.53],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:60}}},pounce:{bank:2,id:246},lowDown:{bank:2,id:595},victoryA:{bank:2,id:60},victoryB:{bank:2,id:109}},lau:{idle:{bank:1,id:217},walkFwd:{bank:2,id:471},walkBack:{bank:1,id:182},p1:{bank:2,id:61},p1Far:{bank:2,id:62},p2:{bank:2,id:80},p3:{bank:2,id:81},pk:{bank:2,id:64},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:1,id:4},ppk:{bank:2,id:391},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:582},dfP:{bank:2,id:230},dfK:{bank:2,id:180},lowKG:{bank:2,id:180},dashP:{bank:2,id:601},dashK:{bank:2,id:587},sigPK:{bank:1,id:8},sigKG:{bank:1,id:193},pppk:{bank:2,id:98},pppkLow:{bank:1,id:9},kk:{bank:1,id:86},throwAtk:{bank:2,id:247},throwDef:{bank:2,id:248},throwMeta:{total30:64,slam30:45,atkEnd:[-.08,.86],defEnd:[-.16,-.41],defEndKdYawOffset:2.586,atkEndsGrounded:!1,damage:40},cmdThrows:{throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:60}},throwBF:{atk:{bank:2,id:19},def:{bank:2,id:20},meta:{total30:83,slam30:50,atkEnd:[1.2,.7],defEnd:[0,.1],defEndKdYawOffset:2.606,atkEndsGrounded:!1,damage:80}}},pounce:{bank:2,id:139},victoryA:{bank:2,id:59},victoryB:{bank:2,id:58}},wolf:{idle:{bank:1,id:211},walkFwd:{bank:2,id:469},walkBack:{bank:1,id:182},p1:{bank:2,id:340},p1Far:{bank:2,id:341},p2:{bank:2,id:343},p3:{bank:2,id:164},pk:{bank:1,id:99},k:{bank:2,id:385},fk:{bank:2,id:388},fp:{bank:2,id:35},ppk:{bank:1,id:103},cp:{bank:2,id:357},ck:{bank:2,id:384},bp:{bank:2,id:446},bk:{bank:2,id:519},dfP:{bank:2,id:164},dfK:{bank:2,id:517},dashP:{bank:2,id:31},dashK:{bank:2,id:144},sigPK:{bank:2,id:342},sigKG:{bank:2,id:386},pppk:{bank:1,id:57},kk:{bank:2,id:388},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:70},cmdThrows:{throwF:{atk:{bank:2,id:145},def:{bank:2,id:146},meta:{total30:90,slam30:57,atkEnd:[0,.26],defEnd:[-.11,1.6],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:50},def:{bank:2,id:51},meta:{total30:92,slam30:58,atkEnd:[0,1.35],defEnd:[0,-.08],defEndKdYawOffset:-3.129,atkEndsGrounded:!1,damage:60}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:227},victoryA:{bank:2,id:54},victoryB:{bank:2,id:53}},jeffry:{idle:{bank:1,id:227},walkFwd:{bank:2,id:489},walkBack:{bank:1,id:229},p1:{bank:2,id:347},p1Far:{bank:2,id:348},p2:{bank:2,id:350},p3:{bank:2,id:418},pk:{bank:1,id:99},k:{bank:2,id:380},fk:{bank:2,id:383},fp:{bank:2,id:35},ppk:{bank:1,id:103},cp:{bank:2,id:358},ck:{bank:2,id:379},bp:{bank:2,id:161},bk:{bank:2,id:519},dfP:{bank:2,id:160},dfK:{bank:2,id:517},dashP:{bank:2,id:433},dashK:{bank:2,id:144},sigPK:{bank:2,id:349},sigKG:{bank:2,id:541},pppk:{bank:1,id:57},kk:{bank:2,id:383},throwAtk:{bank:2,id:48},throwDef:{bank:2,id:49},throwMeta:{total30:89,slam30:58,atkEnd:[0,1.19],defEnd:[0,0],defEndKdYawOffset:1.585,atkEndsGrounded:!0,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:526},def:{bank:2,id:527},meta:{total30:127,slam30:114,atkEnd:[0,.71],defEnd:[2.96,.87],defEndKdYawOffset:-1.562,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:46},def:{bank:2,id:47},meta:{total30:80,slam30:36,atkEnd:[-.72,1.29],defEnd:[.11,.11],defEndKdYawOffset:2.639,atkEndsGrounded:!1,damage:50}},throwBF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:504},victoryA:{bank:2,id:105},victoryB:{bank:2,id:55}},kage:{idle:{bank:1,id:232},walkFwd:{bank:2,id:490},walkBack:{bank:1,id:182},p1:{bank:2,id:318},p1Far:{bank:2,id:319},p2:{bank:2,id:321},p3:{bank:2,id:325},pk:{bank:1,id:99},k:{bank:2,id:365},fk:{bank:2,id:368},fp:{bank:2,id:36},ppk:{bank:1,id:103},cp:{bank:2,id:356},ck:{bank:2,id:364},bp:{bank:2,id:320},bk:{bank:2,id:580},dfP:{bank:2,id:317},dfK:{bank:2,id:276},lowKG:{bank:2,id:580},dashP:{bank:2,id:393},dashK:{bank:2,id:270},sigPK:{bank:2,id:506},sigKG:{bank:2,id:258},somersault:{bank:2,id:528},pppk:{bank:1,id:101},kk:{bank:2,id:276},throwAtk:{bank:1,id:36},throwDef:{bank:1,id:37},throwMeta:{total30:40,slam30:29,atkEnd:[-.11,.96],defEnd:[.55,.49],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:186},def:{bank:2,id:187},meta:{total30:50,slam30:28,atkEnd:[.01,1.23],defEnd:[-.12,2.42],defEndKdYawOffset:-1.016,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:78},def:{bank:2,id:79},meta:{total30:70,slam30:59,atkEnd:[0,1.51],defEnd:[0,-.58],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:40}},throwBF:{atk:{bank:2,id:92},def:{bank:2,id:93},meta:{total30:46,slam30:29,atkEnd:[0,.76],defEnd:[.2,1.83],defEndKdYawOffset:-.776,atkEndsGrounded:!1,damage:50}}},pounce:{bank:2,id:508},victoryA:{bank:2,id:112},victoryB:{bank:2,id:110}},sarah:{idle:{bank:1,id:212},walkFwd:{bank:2,id:485},walkBack:{bank:1,id:214},p1:{bank:2,id:307},p1Far:{bank:2,id:308},p2:{bank:2,id:261},p3:{bank:2,id:262},pk:{bank:1,id:95},k:{bank:2,id:370},fk:{bank:2,id:371},fp:{bank:2,id:35},ppk:{bank:1,id:103},cp:{bank:2,id:354},ck:{bank:2,id:369},bp:{bank:2,id:226},bk:{bank:2,id:39},dfP:{bank:2,id:317},dfK:{bank:2,id:625},lowKG:{bank:2,id:272},dashP:{bank:2,id:309},dashK:{bank:2,id:463},sigPK:{bank:2,id:373},sigKG:{bank:2,id:529},somersault:{bank:2,id:538},pppk:{bank:2,id:266},pppkLow:{bank:2,id:630},kk:{bank:2,id:632},throwAtk:{bank:1,id:237},throwDef:{bank:1,id:238},throwMeta:{total30:57,slam30:26,atkEnd:[-.1,.9],defEnd:[.75,.39],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:50},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:50}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:108},victoryB:{bank:2,id:107}},jacky:{idle:{bank:1,id:212},walkFwd:{bank:2,id:453},walkBack:{bank:1,id:214},p1:{bank:2,id:147},p1Far:{bank:2,id:148},p2:{bank:2,id:150},p3:{bank:2,id:154},pk:{bank:2,id:274},k:{bank:2,id:416},fk:{bank:1,id:3},fp:{bank:2,id:35},ppk:{bank:1,id:103},ppbp:{bank:2,id:199},ppbpK:{bank:2,id:64},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:226},bk:{bank:2,id:628},dfP:{bank:2,id:317},dfK:{bank:2,id:272},lowKG:{bank:2,id:272},dashP:{bank:2,id:199},dashK:{bank:2,id:177},sigPK:{bank:2,id:411},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:2,id:64},kk:{bank:2,id:225},throwAtk:{bank:2,id:33},throwDef:{bank:2,id:34},throwMeta:{total30:80,slam30:61,atkEnd:[-.45,.92],defEnd:[-.63,2],defEndKdYawOffset:.207,atkEndsGrounded:!0,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:50}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:57},victoryB:{bank:2,id:111}},dural:{idle:{bank:1,id:18},walkFwd:{bank:1,id:30},walkBack:{bank:1,id:32},p1:{bank:1,id:0},p1Far:{bank:1,id:132},p2:{bank:1,id:59},p3:{bank:1,id:60},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:1,id:4},ppk:{bank:1,id:103},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:454},dfP:{bank:2,id:1},dfK:{bank:2,id:276},dashP:{bank:2,id:31},dashK:{bank:2,id:523},sigPK:{bank:2,id:4},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:1,id:101},pppkLow:{bank:1,id:9},kk:{bank:1,id:3},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:70},cmdThrows:{throwF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:100}},throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:60}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:197},lowDown:{bank:2,id:595},victoryA:{bank:1,id:90},victoryB:{bank:1,id:90}}};function Lt(s,t){return t.bank===2?s.bank2.get(t.id)??s.bank1.get(te.p3):s.bank1.get(t.id)}function Zo(s){if(!s)return"akira";const t=s.replace(/-2p$/,"");return t.startsWith("akira")?"akira":t}function bl(s){const t=Zo(s);return Yc[t]??Yc.akira}function Qo(s,t="throw"){var i;const e=bl(s);return t!=="throw"&&((i=e.cmdThrows)!=null&&i[t])?e.cmdThrows[t]:{atk:e.throwAtk,def:e.throwDef,meta:e.throwMeta}}function Xc(s,t,e,i=!1){const n=bl(t);if(e==="p1")return Lt(s,i?n.p1Far:n.p1);if(e==="p2")return Lt(s,n.p2);if(e==="p3")return Lt(s,n.p3);if(e==="k")return Lt(s,n.k);if(e==="pk")return Lt(s,n.pk);if(e==="fk")return Lt(s,n.fk);if(e==="fp")return Lt(s,n.fp);if(e==="ppk")return Lt(s,n.ppk);if(e==="cp")return Lt(s,n.cp);if(e==="ck")return Lt(s,n.ck);if(e==="bp")return Lt(s,n.bp);if(e==="bk")return Lt(s,n.bk);if(e==="dfP")return Lt(s,n.dfP);if(e==="dfK")return Lt(s,n.dfK);if(e==="dashP")return Lt(s,n.dashP);if(e==="dashK")return Lt(s,n.dashK);if(e==="sigPK")return Lt(s,n.sigPK);if(e==="sigKG")return Lt(s,n.sigKG);if(e==="lowKG")return Lt(s,n.lowKG??n.ck);if(e==="somersault")return Lt(s,n.somersault??n.sigKG);if(e==="pppk")return Lt(s,n.pppk);if(e==="pppkLow")return Lt(s,n.pppkLow??n.pppk);if(e==="ppbp")return Lt(s,n.ppbp??n.p3);if(e==="ppbpK")return Lt(s,n.ppbpK??n.ppk);if(e==="kk")return Lt(s,n.kk);if(e==="lowDown")return Lt(s,n.lowDown??n.cp)}function Av(s,t){const e=t.bank1,i=bl(s.fighterId);if(s.directRomMotion){const n=s.directRomMotion,a=Lt(t,{bank:n.bank,id:n.id});if(a)return{clip:a,frameFloat:n.loop?n.frameFloat:Math.min(a.frameCount-1,Math.max(0,n.frameFloat)),loop:!!n.loop,useRomY:n.useRomY!==!1}}switch(s.state){case"idle":return{clip:Lt(t,i.idle)??e.get(te.idle),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"walk_fwd":return{clip:Lt(t,i.walkFwd)??e.get(te.walkFwd),frameFloat:s.stateFrame*.5*1.28,loop:!0,useRomY:!0};case"walk_back":return{clip:Lt(t,i.walkBack)??e.get(te.walkBack),frameFloat:s.stateFrame*.5*1.15,loop:!0,useRomY:!0};case"dash_fwd":{const n=e.get(te.dashFwd);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"backstep":{const n=e.get(te.backstep);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"crouch":return{clip:e.get(te.crouch),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"guard_high":{if(s.guardBlockFrames&&s.guardBlockFrames>0&&s.guardBlockClipId){const n=e.get(s.guardBlockClipId)??e.get(te.guardHigh),a=Math.max(1,s.guardBlockTotal??20),r=Math.max(0,a-s.guardBlockFrames);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,r*.5):0,loop:!1,useRomY:!0}}return{clip:e.get(te.guardHigh),frameFloat:0,loop:!1,useRomY:!0}}case"guard_low":{if(s.guardBlockFrames&&s.guardBlockFrames>0&&s.guardBlockClipId){const n=e.get(s.guardBlockClipId)??e.get(te.guardLow),a=Math.max(1,s.guardBlockTotal??20),r=Math.max(0,a-s.guardBlockFrames);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,r*.5):0,loop:!1,useRomY:!0}}return{clip:e.get(te.guardLow),frameFloat:0,loop:!1,useRomY:!0}}case"jump":{const n=e.get(te.jump),a=Math.max(.12,Math.min(.88,.5-s.vy/17.5));return{clip:n,frameFloat:n?a*(n.frameCount-1):0,loop:!1,useRomY:!1}}case"attack":{const n=s.moveId??"p1",a=Xe[n];let r;if(n==="p1")r=Lt(t,s.p1IsFar?i.p1Far:i.p1);else if(n==="p2")r=Lt(t,i.p2);else if(n==="p3")r=Lt(t,i.p3);else if(n==="k")r=Lt(t,i.k);else if(n==="pk")r=Lt(t,i.pk);else if(n==="fk")r=Lt(t,i.fk);else if(n==="fp")r=Lt(t,i.fp);else if(n==="ppk")r=Lt(t,i.ppk);else if(n==="cp")r=Lt(t,i.cp);else if(n==="ck")r=Lt(t,i.ck);else if(n==="bp")r=Lt(t,i.bp);else if(n==="bk")r=Lt(t,i.bk);else if(n==="dfP")r=Lt(t,i.dfP);else if(n==="dfK")r=Lt(t,i.dfK);else if(n==="dashP")r=Lt(t,i.dashP);else if(n==="dashK")r=Lt(t,i.dashK);else if(n==="sigPK")r=Lt(t,i.sigPK);else if(n==="sigKG")r=Lt(t,i.sigKG);else if(n==="lowKG")r=Lt(t,i.lowKG??i.ck);else if(n==="somersault")r=Lt(t,i.somersault??i.sigKG);else if(n==="pppk")r=Lt(t,i.pppk);else if(n==="pppkLow")r=Lt(t,i.pppkLow??i.pppk);else if(n==="ppbp")r=Lt(t,i.ppbp??i.p3);else if(n==="ppbpK")r=Lt(t,i.ppbpK??i.ppk);else if(n==="kk")r=Lt(t,i.kk);else if(n==="throw"||n==="throwF"||n==="throwB"||n==="throwBF")r=Lt(t,i.p1)??e.get(te.p1);else if(n==="pounce"){const d=(s.fighterId??"").replace(/-2p$/,"");s.pounceIsHigh&&d==="jeffry"?r=t.bank2.get(85)??Lt(t,i.pounce)??e.get(15):s.pounceIsHigh&&d==="kage"?r=t.bank2.get(197)??Lt(t,i.pounce)??e.get(15):r=Lt(t,i.pounce)??e.get(15)}else if(n==="lowDown")r=Lt(t,i.lowDown??i.cp);else if(n==="jp"){const d=Zo(s.fighterId);d==="lau"||d==="pai"?r=t.bank2.get(449)??e.get(123):d==="jacky"||d==="sarah"?r=t.bank2.get(278)??e.get(123):d==="kage"?r=t.bank2.get(268)??e.get(123):r=e.get(123)??e.get(te.jp)}else if(n==="jk"){const d=Zo(s.fighterId);s.jumpAttackKind==="short"?d==="lau"?r=t.bank2.get(587):d==="pai"||d==="sarah"||d==="kage"?r=t.bank2.get(516):d==="wolf"||d==="jeffry"?r=t.bank2.get(517):r=e.get(51):s.jumpAttackKind==="shortBack"?d==="sarah"?r=t.bank2.get(612):d==="jacky"?r=t.bank2.get(614):d==="kage"?r=t.bank2.get(617):r=e.get(51):s.jumpAttackKind==="highFwd"?d==="akira"||d==="lau"||d==="jacky"||d==="kage"?r=t.bank2.get(599):d==="wolf"||d==="jeffry"?r=t.bank2.get(144):d==="sarah"?r=t.bank2.get(254):d==="pai"?r=t.bank2.get(125):r=e.get(12):s.jumpAttackKind==="highBack"?r=d==="wolf"||d==="jeffry"?t.bank2.get(521):e.get(15):s.jumpAttackKind==="highMid"?r=e.get(13):s.jumpAttackKind==="highLow"?r=e.get(14):d==="kage"?r=t.bank2.get(481):d==="wolf"||d==="jeffry"?r=t.bank2.get(520):r=e.get(12),r=r??e.get(12)??e.get(te.jk)}r=r??Lt(t,i.p1)??e.get(te.p1);const o=n==="jk"&&s.jumpAttackKind==="highBack"&&s.y<=.05,l=r?Math.min(r.frameCount-1,s.moveFrame*.5):0;return{clip:r,frameFloat:l,loop:!1,useRomY:!a.isAir||o}}case"throw_exec":{const n=s.stateFrame*.5,a=Qo(s.fighterId,s.activeThrowSlot??"throw"),r=a.meta.followUpClip;if(r&&n>=r.start30){const l=Lt(t,r.ref),d=Math.min(((l==null?void 0:l.frameCount)??r.dur30)-1,Math.max(0,n-r.start30));return{clip:l,frameFloat:d,loop:!1,useRomY:!0,addRootXZ:r.addOffsetXZ}}return{clip:Lt(t,a.atk),frameFloat:n,loop:!1,useRomY:!0}}case"thrown":{const n=Qo(s.throwAttackerId,s.activeThrowSlot??"throw");return{clip:Lt(t,n.def)??e.get(te.knockdown),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}case"hitstun":return{clip:e.get(s.hitstunLow?te.hitLow:te.hitHigh),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0};case"juggle":{const n=e.get(te.juggle),a=Math.min(19,4+s.stateFrame*.55);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,a):0,loop:!1,useRomY:!0}}case"knockdown":case"ko":{if(s.downHitReactFrames&&s.downHitReactFrames>0){const a=26-s.downHitReactFrames;if(a<6){const o=e.get(26)??e.get(te.knockdown);return{clip:o,frameFloat:o?Math.min(o.frameCount-1,27+a*.35):0,loop:!1,useRomY:!0}}const r=e.get(116)??e.get(te.knockdown);return{clip:r,frameFloat:r?Math.min(r.frameCount-1,(a-6)*.25):0,loop:!1,useRomY:!0}}if(s.postThrowDown)return{clip:e.get(116)??e.get(te.knockdown),frameFloat:0,loop:!1,useRomY:!0};const n=e.get(26)??e.get(te.knockdown);return s.airLandBounce?{clip:n,frameFloat:n?Math.min(n.frameCount-1,19+s.stateFrame*.5):0,loop:!1,useRomY:!0}:{clip:n,frameFloat:n?Math.min(n.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"getup":{const n=s.getupKind??"normal",a=n==="midKick"?119:n==="lowKick"?115:n==="rollFwd"?136:n==="rollBack"?128:n==="rollLeft"?93:n==="rollRight"?92:te.getup,r=e.get(a)??e.get(te.getup),o=n==="midKick"||n==="lowKick"?72:n==="rollFwd"?80:n==="rollLeft"||n==="rollRight"?70:60,l=Math.min(1,s.stateFrame/o);return{clip:r,frameFloat:r?l*(r.frameCount-1):0,loop:!1,useRomY:!0}}case"ringout":{if(s.ringoutKind==="fwd"){const a=t.bank2.get(590)??e.get(te.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="back"){const a=e.get(te.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="downFwd"){const a=e.get(83)??e.get(te.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="downBack"){const a=e.get(73)??e.get(te.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.y<=-.46||s.airLandBounce||s.postThrowDown)return{clip:e.get(116)??e.get(te.knockdown),frameFloat:0,loop:!1,useRomY:!0};const n=e.get(26)??e.get(te.juggle);return{clip:n,frameFloat:n?Math.min(18,10+s.stateFrame*.45):0,loop:!1,useRomY:!0}}case"victory":{const n=s.victoryVariant===1?i.victoryB:i.victoryA;return{clip:Lt(t,n)??e.get(90),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}}}function Rv(s,t,e){const[i]=s.def.stanceHandOpen??[.6,.6],n=.5+.5*Math.sin(e*3.2);switch(t.state){case"idle":case"walk_fwd":case"walk_back":{const a=Math.max(.05,Math.min(1,i+(n-.5)*.3));return[a,a,.24]}case"dash_fwd":case"backstep":return[.75,.75,.32];case"crouch":return[.35,.35,.25];case"guard_high":case"guard_low":return[.15,.15,.4];case"jump":return[.9,.9,.3];case"attack":{const a=t.moveId??"p1",r=Xe[a],o=Math.max(1,th(r)),l=Math.min(1,t.moveFrame/o),d=l>=.12&&l<=.72;return a==="p3"||a==="fp"||a==="bp"||a==="sigPK"?d?[1,1,.55]:[.15,.15,.35]:a==="p1"||a==="p2"||a==="cp"||a==="jp"||a==="dashP"||a==="pounce"||a==="lowDown"?d?[0,0,.55]:[i,i,.3]:a==="throw"||a==="throwF"||a==="throwB"||a==="throwBF"?l<.65?[1,1,.7]:[.85,.85,.4]:[.95,.95,.4]}case"throw_exec":return[.05,.05,.55];case"thrown":case"hitstun":case"juggle":case"knockdown":case"ringout":case"ko":return[1,1,.5];case"getup":return[.85,.85,.3];case"victory":return[.05,.05,.25]}}function jc(s,t,e,i,n,a=1/60){if(!n||n.bank1.size===0)return;const r=Av(t,n),o=r.clip??n.bank1.get(te.idle);if(!o)return;qd(o,r.frameFloat,r.loop,ci),r.addRootXZ&&(ci[0]+=r.addRootXZ[0],ci[2]+=r.addRootXZ[1]);const l=t.state==="getup"&&(t.getupKind==="rollFwd"||t.getupKind==="rollBack"||t.getupKind==="rollLeft"||t.getupKind==="rollRight");if(l&&o){const x=o.frameCount;ci[0]-=o.channels[0],ci[2]-=o.channels[2*x]}if(t.state==="juggle"){const x=Math.min(1,t.stateFrame/16);let M=.86*(1-x)+.1*x;if(t.vy<=0&&t.y<.55){const _=Math.max(0,Math.min(1,t.y/.55));M=Math.min(M,.1+_*.24)}ci[1]=M}t.state==="attack"&&t.moveId==="pounce"&&(ci[0]=0,ci[1]=t.y>.05?Math.max(.08,Math.min(1,ci[1])):Math.max(.08,ci[1]),ci[2]=0);const d=t.state==="throw_exec"||t.state==="thrown",u=t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"),c=(t.state==="knockdown"||t.state==="ko")&&(!!t.postThrowDown||!!t.airLandBounce)&&t.stateFrame<=2,p=t.state==="attack"&&(t.moveId==="pppkLow"||t.moveId==="dfK"||t.moveId==="pppk"),h=t.state==="knockdown"||t.state==="ko",g=d?t.stateFrame<=1?1:r.addRootXZ?.62:.88:c||p||r.allowNegativeRootY||l&&t.stateFrame<=1?1:h?t.stateFrame<=1?.72:1:t.state==="juggle"?.85:t.state==="attack"?t.moveFrame<=1?.82:.95:t.state==="hitstun"?.65:.36;Zd(s,ci,e,i,{applyRootXZ:d||u,applyRootY:r.useRomY,allowNegativeRootY:!!r.allowNegativeRootY,blendAlpha:g,groundFeet:!d&&!u&&!r.allowNegativeRootY&&r.useRomY&&t.state!=="knockdown"&&t.state!=="ko"&&t.state!=="juggle"&&ci[1]>=.35&&(t.state!=="victory"||ci[1]<1.15)});const[v,m,f]=Rv(s,t,e);In(s,v,m,f),ov(s,t.state,t.stateFrame,t.victoryVariant??0,a>0?a:1/60),a>0&&Xa(s,a)}new L;const Qi=1048576,Cv=8126464,Iv=9437184;function Lv(s){const t=Math.round((s&31)/31*255),e=Math.round((s>>5&31)/31*255),i=Math.round((s>>10&31)/31*255);return[t,e,i]}function qc(s,t,e){let i=0,n=0,a=0,r=0;const o=e*t*4;for(let c=0;c<t;c+=4){const p=o+c*4;i+=s[p],n+=s[p+1],a+=s[p+2],r++}if(r===0)return 725538;const l=Math.round(i/r)&255,d=Math.round(n/r)&255,u=Math.round(a/r)&255;return l<<16|d<<8|u}function Dv(s,t){if(!s||s.byteLength<256)return null;const e=new DataView(s.buffer,s.byteOffset,s.byteLength),i=e.getUint32(0,!0);if(i<Qi+4||i>Qi+256)return null;const n=Math.floor((i-Qi)/4);if(t<0||t>=n)return null;const a=e.getUint32(t*4,!0)-Qi;if(a<0||a+40>s.byteLength)return null;const r=new Uint8Array(262144),o=new Uint16Array(4096);let l=e.getUint32(a,!0)-Qi,d=0;for(;l>=0&&l+8<=s.byteLength&&d<64;){d++;const _=e.getUint32(l,!0),T=e.getUint32(l+4,!0);if(_===0)break;const S=_-Qi;if(S>=0&&S+4<=s.byteLength){const P=e.getUint32(S,!0)*32,b=T-Cv;b>=0&&b+P<=r.length&&S+4+P<=s.byteLength&&r.set(s.subarray(S+4,S+4+P),b)}l+=8}const u=e.getUint32(a+4,!0)-Qi;if(u>=0&&u+8<=s.byteLength){const _=e.getUint32(u,!0),T=e.getUint32(u+4,!0),S=_-Iv>>1;for(let k=0;k<T;k++){const P=u+8+k*2;if(P+2>s.byteLength)break;const b=S+k;b>=0&&b<o.length&&(o[b]=e.getUint16(P,!0))}}const c=[],p=[];for(let _=0;_<4;_++)c.push(e.getUint32(a+(2+_)*4,!0)-Qi),p.push(e.getUint32(a+(6+_)*4,!0)-Qi);const h=c[0]!==p[0],g=h?[...c,...p]:c,v=e.getUint32(g[0]+4,!0),m=e.getUint32(g[0]+8,!0);if(m===0||v===0||m>64||v>64)return null;const f=m*g.length*8,x=v*8,M=new Uint8Array(f*x*4);for(let _=0;_<g.length;_++){const T=g[_];if(T<0||T+12>s.byteLength)continue;const S=e.getUint32(T+4,!0),k=e.getUint32(T+8,!0);for(let P=0;P<S;P++)for(let b=0;b<k;b++){const y=T+12+(P*k+b)*2;if(y+2>s.byteLength)continue;const R=e.getUint16(y,!0),B=R&8191,D=R>>7&255,H=B*32,Y=D*16,O=(_*k+b)*8,V=P*8;for(let z=0;z<8;z++){const nt=H+z*4,X=(V+z)*f;for(let q=0;q<8;q++){const ot=r[nt+(q>>1)],ft=(q&1)===0?ot>>4&15:ot&15,[K,J,at]=Lv(o[Y+ft]),st=(X+O+q)*4;M[st]=K,M[st+1]=J,M[st+2]=at,M[st+3]=255}}}}return{packIndex:t,width:f,height:x,rgba:M,topSkyColor:qc(M,f,1),bottomGroundColor:qc(M,f,x-2),twoLayers:h}}const eh=[{id:"akira",label:"Stage 8: Akira — Dawn (夜明け・チェッカー)",ringIds:[9,10],bgPack:7,bgmSlot:4},{id:"jacky",label:"Stage 1: Jacky — Beach (海岸・石畳)",ringIds:[0,1],bgPack:0,bgmSlot:15},{id:"jeffry",label:"Stage 2: Jeffry — Canyon (峡谷・ヘリポート)",ringIds:[14,15,16],bgPack:1,bgmSlot:3},{id:"sarah",label:"Stage 3: Sarah — City (夜景シティ・ネオン)",ringIds:[11,12,13],bgPack:3,bgmSlot:16},{id:"kage",label:"Stage 4: Kage — Mt. Fuji (富士山・丸石)",ringIds:[6,7,8],bgPack:4,bgmSlot:10},{id:"pai",label:"Stage 5: Pai — Lake (霧の湖畔・木板)",ringIds:[2,3],bgPack:6,bgmSlot:9},{id:"wolf",label:"Stage 6: Wolf — Sunset (夕陽・レンガ)",ringIds:[4,5],bgPack:2,bgmSlot:14},{id:"lau",label:"Stage 7: Lau — Desert (砂漠・石板)",ringIds:[17,18,19],bgPack:5,bgmSlot:5},{id:"dural",label:"Final: Dural — Cyber Dawn (夜明け・ヘリポート)",ringIds:[14,15,16],bgPack:7,bgmSlot:13},{id:"none",label:"No Ring (Grid Only)",ringIds:null,bgPack:-1,bgmSlot:4}],$c=new WeakMap;function Fv(s,t){let e=$c.get(s);return e||(e=new Map,$c.set(s,e)),e.has(t)||e.set(t,Dv(s,t)),e.get(t)??null}function Bv(s,t){const e=new ce,i=[],n=[],a=[];if(s==="none")return{group:e,geometries:i,materials:n,textures:a,fogColor:725538};const r=eh.find(p=>p.id===s),o=(r==null?void 0:r.bgPack)??7,l=t!=null&&t.stageBgRom&&o>=0?Fv(t.stageBgRom,o):null;if(l){const{width:p,height:h,rgba:g,topSkyColor:v,bottomGroundColor:m}=l,f=new Uint8Array(g.length),x=p*4;for(let Tt=0;Tt<h;Tt++){const Yt=Tt*x,I=(h-1-Tt)*x;f.set(g.subarray(Yt,Yt+x),I)}const M=new qu(f,p,h,Pi);M.colorSpace=gi,M.wrapS=qa,M.wrapT=bn,M.magFilter=Ti,M.minFilter=Ti,M.generateMipmaps=!1,M.needsUpdate=!0,a.push(M);const _=92,S={0:.38,1:.08,2:.08,3:.35,4:.06,5:.05,6:.06,7:.07}[o]??.08,k=h>=320?22:23,P=(k- -.55)/Math.max(.25,1-S),b=k-P,y=(k+b)*.5,R=new ul(_,_,P,48,1,!0),B=R.getAttribute("uv");for(let Tt=0;Tt<B.count;Tt++)B.setX(Tt,1-B.getX(Tt));B.needsUpdate=!0;const D=new tn({map:M,side:je,depthWrite:!1,fog:!1}),H=new me(R,D);H.position.y=y;const Y={jacky:2.42,jeffry:-1.76,sarah:2.1,kage:.47,pai:-.75,wolf:1.38,lau:1.76,akira:2.45,dural:2.45};H.rotation.y=Y[s]??0,H.frustumCulled=!1,H.renderOrder=-10,H.matrixAutoUpdate=!1,H.updateMatrix(),e.add(H),i.push(R),n.push(D);const O=new lr(_+1,32);O.rotateX(Math.PI*.5);const V=new tn({color:v,side:bi,depthWrite:!1,fog:!1}),z=new me(O,V);z.position.y=k-.1,z.frustumCulled=!1,z.renderOrder=-11,z.matrixAutoUpdate=!1,z.updateMatrix(),e.add(z),i.push(O),n.push(V);const nt=-.506,X=new ir(.1,_+.5,48,4);X.rotateX(-Math.PI*.5);const q=X.getAttribute("position"),ot=new Float32Array(q.count*3),ft=new ie(m),K=ft.clone().lerp(new ie(2634308),ft.r+ft.g+ft.b<.25?.35:.14),J=K.clone().multiplyScalar(.55),at=new ie;for(let Tt=0;Tt<q.count;Tt++){const Yt=q.getX(Tt),I=q.getZ(Tt),Wt=Math.hypot(Yt,I);if(Wt<4.5)at.copy(J);else{const ct=Math.min(1,(Wt-4.5)/(_-4.5));at.copy(K).lerp(ft,Math.pow(ct,.7))}ot[Tt*3]=at.r,ot[Tt*3+1]=at.g,ot[Tt*3+2]=at.b}X.setAttribute("color",new Te(ot,3));const st=new tn({vertexColors:!0,side:bi,fog:!1}),Et=new me(X,st);Et.position.y=nt,Et.frustumCulled=!1,Et.renderOrder=-6,Et.matrixAutoUpdate=!1,Et.updateMatrix(),e.add(Et),i.push(X),n.push(st);const Ct=new ir(4.02,6.2,4,1);Ct.rotateX(-Math.PI*.5),Ct.rotateY(Math.PI*.25);const Dt=new tn({color:K.clone().multiplyScalar(.84),transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),Ot=new me(Ct,Dt);return Ot.position.y=nt+.002,Ot.frustumCulled=!1,Ot.renderOrder=-5,Ot.matrixAutoUpdate=!1,Ot.updateMatrix(),e.add(Ot),i.push(Ct),n.push(Dt),{group:e,geometries:i,materials:n,textures:a,fogColor:m}}const d=new pl(92,16,10),u=new tn({color:725538,side:je,depthWrite:!1,fog:!1}),c=new me(d,u);return c.frustumCulled=!1,c.renderOrder=-10,e.add(c),i.push(d),n.push(u),{group:e,geometries:i,materials:n,textures:a,fogColor:725538}}class Uv{constructor(t){C(this,"container");C(this,"renderer");C(this,"scene");C(this,"camera");C(this,"controls");C(this,"modelGroup");C(this,"orientGroup");C(this,"arenaGroup");C(this,"mainMaterial");C(this,"p2Material");C(this,"stageMaterial");C(this,"shadowMaterial");C(this,"ringOutShadowMaterial");C(this,"wireframeMaterial");C(this,"normalLineMaterial");C(this,"gridHelper");C(this,"activeMesh",null);C(this,"activeWire",null);C(this,"activeShadow",null);C(this,"activeNormals",null);C(this,"currentDecoded",null);C(this,"sceneMode","single");C(this,"p1Rig",null);C(this,"p2Rig",null);C(this,"stageGeometries",[]);C(this,"stageRingHolder",null);C(this,"stageBackdropMaterials",[]);C(this,"stageBackdropTextures",[]);C(this,"stageWireMeshes",[]);C(this,"p1Pose","stance");C(this,"p2Pose","stance");C(this,"animTimeSec",0);C(this,"motionCatalog",null);C(this,"customArenaMotion",null);C(this,"simAccumSec",0);C(this,"combatStepCallback",null);C(this,"latestPlayFrame",null);C(this,"camCurrentPos",new L(.25,1.55,4.55));C(this,"camCurrentLook",new L(0,.92,0));C(this,"camDesiredPos",new L(.25,1.55,4.55));C(this,"camDesiredLook",new L(0,.92,0));C(this,"camAxisSide",1);C(this,"stageVerticalOffsetPct",0);C(this,"wasReplay",!1);C(this,"wasVictoryCam",!1);C(this,"victoryCamTime",0);C(this,"replayBaseYaw",0);C(this,"replayOrbitDir",1);C(this,"_camWp1",new L);C(this,"_camWp2",new L);C(this,"p1DiscShadow");C(this,"p2DiscShadow");C(this,"tmpVecA",new L);C(this,"tmpVecB",new L);C(this,"renderFrameParity",0);C(this,"tgpSinLut",null);C(this,"rotAngle",0);C(this,"options",{shadingMode:"model1-rgb555",wireframe:!1,showNormals:!1,showShadow:!0,showGrid:!0,doubleSided:!0,autoRotate:!1,orientation:"model1-ydown",fpsCap:0,dprCap:1.5,qualityPreset:"balanced"});C(this,"rafId",0);C(this,"lastTick",performance.now());C(this,"lastRender",performance.now());C(this,"frameCounter",0);C(this,"fpsAccum",0);C(this,"telemetryCallback",null);C(this,"morphTickCallback",null);C(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.applyCameraViewOffset(),this.renderer.setSize(t,e)});this.container=t,this.renderer=new Hg({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(725538,1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.options.dprCap)),this.renderer.setSize(t.clientWidth,t.clientHeight),t.appendChild(this.renderer.domElement),this.scene=new ju,this.scene.background=new ie(725538),this.camera=new ki(42,Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight),.12,240),this.camera.position.set(2.4,1.8,3.6),this.controls=new fv(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=.05,this.controls.maxDistance=60,this.modelGroup=new ce,this.orientGroup=new ce,this.arenaGroup=new ce,this.modelGroup.add(this.orientGroup),this.modelGroup.add(this.arenaGroup),this.scene.add(this.modelGroup),this.mainMaterial=Zr(),this.p2Material=Zr(),this.stageMaterial=Zr(),this.syncMaterialSide(),this.shadowMaterial=Wc(),this.shadowMaterial.uniforms.uPlaneY.value=.014,this.shadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.shadowMaterial.uniforms.uRingHalf.value=4.02,this.shadowMaterial.uniforms.uDualPlane.value=1,this.ringOutShadowMaterial=Wc(),this.ringOutShadowMaterial.uniforms.uPlaneY.value=-.501,this.ringOutShadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.ringOutShadowMaterial.uniforms.uRingHalf.value=999,this.ringOutShadowMaterial.uniforms.uDualPlane.value=0,this.wireframeMaterial=new tn({color:3718648,wireframe:!0,transparent:!0,opacity:.42,depthTest:!0}),this.normalLineMaterial=new hl({color:16096779,transparent:!0,opacity:.85}),this.gridHelper=new np(12,24,3718648,1976635),this.gridHelper.position.y=-.002,this.scene.add(this.gridHelper);const e=new lr(.56,16);e.rotateX(-Math.PI*.5);const i=new tn({color:263950,transparent:!0,opacity:.42,depthWrite:!1});this.p1DiscShadow=new me(e,i),this.p2DiscShadow=new me(e,i),this.p1DiscShadow.position.y=.019,this.p2DiscShadow.position.y=.019,this.p1DiscShadow.visible=!1,this.p2DiscShadow.visible=!1,this.p1DiscShadow.frustumCulled=!1,this.p2DiscShadow.frustumCulled=!1,this.scene.add(this.p1DiscShadow,this.p2DiscShadow),window.addEventListener("resize",this.handleResize),this.startLoop()}syncMaterialSide(){const t=this.options.doubleSided?bi:Ui;this.mainMaterial.side=t,this.mainMaterial.needsUpdate=!0,this.p2Material.side=t,this.p2Material.needsUpdate=!0,this.stageMaterial.side=this.options.qualityPreset==="low"?Ui:t,this.stageMaterial.needsUpdate=!0}setQualityPreset(t){t==="high"?this.updateOptions({qualityPreset:"high",dprCap:2,showShadow:!0,doubleSided:!0}):t==="balanced"?this.updateOptions({qualityPreset:"balanced",dprCap:1.5,showShadow:!0,doubleSided:!0}):this.updateOptions({qualityPreset:"low",dprCap:1,showShadow:!0,doubleSided:!0})}setTgpSinLut(t){this.tgpSinLut=t}setMotionCatalog(t){this.motionCatalog=t}setCustomArenaMotion(t){this.customArenaMotion=t,this.animTimeSec=0}onTelemetry(t){this.telemetryCallback=t}onMorphTick(t){this.morphTickCallback=t}onCombatStep(t){this.combatStepCallback=t}getRigs(){return{p1:this.p1Rig,p2:this.p2Rig}}setPlayMode(t){t?(this.sceneMode="play",this.controls.enabled=!1,this.rotAngle=0,this.modelGroup.rotation.y=0,this.simAccumSec=0,this.camCurrentPos.set(.25,1.34,4.6),this.camCurrentLook.set(0,1.03,0),this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)):(this.controls.enabled=!0,this.sceneMode==="play"&&(this.sceneMode="arena",this.controls.target.copy(this.camCurrentLook),this.controls.update()))}triggerResize(){this.handleResize()}getOptions(){return{...this.options}}applyPalette(t,e="p1"){const i=e==="p1"?this.mainMaterial:e==="p2"?this.p2Material:this.stageMaterial;i.uniforms.uAmbient.value=t.ambient,i.uniforms.uDiffuse.value=t.diffuse,i.uniforms.uSpecularBoost.value=t.specularBoost}setPoses(t,e){this.p1Pose=t,this.p2Pose=e}updateOptions(t){Object.assign(this.options,t);const e=this.options.shadingMode==="model1-rgb555"?0:this.options.shadingMode==="flat-24bit"?1:2;for(const r of[this.mainMaterial,this.p2Material,this.stageMaterial])r.uniforms.uMode.value=e;this.syncMaterialSide(),this.activeWire&&(this.activeWire.visible=this.options.wireframe),this.activeNormals&&(this.activeNormals.visible=this.options.showNormals),this.activeShadow&&(this.activeShadow.visible=this.options.showShadow);const i=this.options.showShadow&&this.options.qualityPreset!=="low",n=this.options.showShadow&&this.options.qualityPreset==="low";for(const r of[this.p1Rig,this.p2Rig])if(r){for(const o of r.wireMeshes)o.visible=this.options.wireframe;for(const o of r.shadowMeshes)o.visible=i;for(const o of r.normalLines)o.visible=this.options.showNormals}this.p1DiscShadow.visible=n&&!!this.p1Rig&&this.sceneMode!=="single",this.p2DiscShadow.visible=n&&!!this.p2Rig&&this.sceneMode!=="single";for(const r of this.stageWireMeshes)r.visible=this.options.wireframe;this.gridHelper.visible=this.options.showGrid,this.sceneMode==="single"&&this.applyOrientationTransform();const a=this.options.dprCap<=0?window.devicePixelRatio||1:Math.min(window.devicePixelRatio||1,this.options.dprCap);this.renderer.setPixelRatio(a),this.handleResize()}setLightAngle(t,e){const i=t*Math.PI/180,n=e*Math.PI/180,a=yl(this.tgpSinLut,n),r=a*Bn(this.tgpSinLut,i),o=Bn(this.tgpSinLut,n),l=a*yl(this.tgpSinLut,i);for(const d of[this.mainMaterial,this.p2Material,this.stageMaterial,this.shadowMaterial,this.ringOutShadowMaterial])d.uniforms.uLightDir.value.set(r,o,l).normalize()}displayFighterArena(t,e,i,n,a,r,o,l,d=!0,u="akira"){if(this.clearSingleMesh(),this.clearArena(),this.sceneMode="arena",this.controls.enabled=!0,u!=="none"){const m=Bv(u,t);this.arenaGroup.add(m.group),this.stageGeometries.push(...m.geometries),this.stageBackdropMaterials.push(...m.materials),this.stageBackdropTextures.push(...m.textures),this.scene.fog=null}else this.scene.fog=null;this.applyPalette(n,"p1"),this.applyPalette(r,"p2"),this.applyPalette(l,"stage");let c=0;if(o&&o.length>0){const m=t.polyBanks[0],f=e.byBank[0],x=new ce;this.stageRingHolder=x,x.rotation.x=Math.PI;const M={polyColorIndices:t.polyColorIndices,romPaletteRgb555:t.romPaletteRgb555,useTrueRomColors:!0};let _=0;for(let T=0;T<o.length;T++){const S=o[T],k=f[S];if(!k)continue;const P=nr(m,k,l,M);this.stageGeometries.push(P.geometry,P.normalLines),c+=P.emittedTriangles;const b=new me(P.geometry,this.stageMaterial);k.maxY>.25?(b.position.y=.006,b.renderOrder=0):(b.position.y=-.004+_*.0025,b.renderOrder=2-Math.min(_,1),_++),b.matrixAutoUpdate=!1,b.updateMatrix(),x.add(b);const R=new me(P.geometry,this.wireframeMaterial);R.visible=this.options.wireframe,R.position.y=b.position.y,R.matrixAutoUpdate=!1,R.updateMatrix(),x.add(R),this.stageWireMeshes.push(R)}x.position.y=0,x.matrixAutoUpdate=!1,x.updateMatrix(),this.arenaGroup.add(x)}this.shadowMaterial.uniforms.uPlaneY.value=.014,this.shadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.shadowMaterial.uniforms.uDualPlane.value=o&&o.length>0?1:0,this.gridHelper.position.y=o?-.508:-.004,this.gridHelper.visible=this.options.showGrid&&u==="none";const p=this.options.showShadow&&this.options.qualityPreset!=="low";this.p1Rig=Ac(t,e,i,n,this.mainMaterial,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,p,this.options.showNormals),a?(this.p1Rig.root.position.set(-.95,0,0),this.p1Rig.root.rotation.y=Math.PI*.5,this.arenaGroup.add(this.p1Rig.root),this.p2Rig=Ac(t,e,a,r,this.p2Material,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,p,this.options.showNormals),this.p2Rig.root.position.set(.95,0,0),this.p2Rig.root.rotation.y=-Math.PI*.5,this.arenaGroup.add(this.p2Rig.root)):(this.p1Rig.root.position.set(0,0,0),this.p1Rig.root.rotation.y=0,this.arenaGroup.add(this.p1Rig.root));const h=this.options.showShadow&&this.options.qualityPreset==="low";this.p1DiscShadow.visible=h,this.p2DiscShadow.visible=h&&!!this.p2Rig,Aa(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion),this.p2Rig&&Aa(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null),d&&(this.rotAngle=0,this.modelGroup.rotation.y=0,a?(this.controls.target.set(0,.92,0),this.camera.position.set(.25,1.55,4.55)):(this.controls.target.set(0,.95,0),this.camera.position.set(1.35,1.45,2.55)),this.controls.update());const g=this.p1Rig.totalTriangles,v=this.p2Rig?this.p2Rig.totalTriangles:0;return{p1Triangles:g,p2Triangles:v,stageTriangles:c,totalTriangles:g+v+c,partCount:this.p1Rig.partCount+(this.p2Rig?this.p2Rig.partCount:0)}}displayDecodedMesh(t,e=!0){this.clearArena(),this.clearSingleMesh(),this.sceneMode="single",this.controls.enabled=!0,this.currentDecoded=t;const i=t.radius>0?1/t.radius:1;this.activeMesh=new me(t.geometry,this.mainMaterial),this.activeWire=new me(t.geometry,this.wireframeMaterial),this.activeWire.visible=this.options.wireframe,this.activeNormals=new er(t.normalLines,this.normalLineMaterial),this.activeNormals.visible=this.options.showNormals,this.activeShadow=new me(t.geometry,this.shadowMaterial),this.activeShadow.visible=this.options.showShadow;for(const n of[this.activeMesh,this.activeWire,this.activeNormals,this.activeShadow])n.position.set(-t.center.x*i,-t.center.y*i,-t.center.z*i),n.scale.setScalar(i),this.orientGroup.add(n);this.applyOrientationTransform(),this.shadowMaterial.uniforms.uPlaneY.value=0,this.shadowMaterial.uniforms.uDualPlane.value=0,this.gridHelper.position.y=-.001,e&&(this.rotAngle=0,this.modelGroup.rotation.y=0,this.resetCameraView())}applyOrientationTransform(){if(this.orientGroup.rotation.set(0,0,0),this.options.orientation==="raw-yup"?this.orientGroup.rotation.x=Math.PI:this.options.orientation==="bone-xup"?this.orientGroup.rotation.z=Math.PI/2:this.options.orientation==="bone-zup"&&(this.orientGroup.rotation.x=-Math.PI/2),this.orientGroup.position.set(0,0,0),this.activeMesh){this.orientGroup.updateMatrixWorld(!0);const t=new yn().setFromObject(this.activeMesh);Number.isFinite(t.min.y)&&(this.orientGroup.position.y=-t.min.y)}}resetCameraView(){if(this.rotAngle=0,this.modelGroup.rotation.y=0,this.sceneMode==="arena"){this.controls.target.set(0,.92,0),this.p2Rig?this.camera.position.set(.25,1.55,4.55):this.camera.position.set(1.35,1.45,2.55),this.controls.update();return}if(!this.activeMesh)return;this.orientGroup.updateMatrixWorld(!0);const t=new yn().setFromObject(this.activeMesh),i=Math.max(.2,t.max.y-t.min.y)*.5;this.controls.target.set(0,i,0),this.camera.position.set(2.1,i+1.05,2.5),this.controls.update()}clearArena(){for(this.p1Rig&&(this.arenaGroup.remove(this.p1Rig.root),this.p1Rig.dispose(),this.p1Rig=null),this.p2Rig&&(this.arenaGroup.remove(this.p2Rig.root),this.p2Rig.dispose(),this.p2Rig=null);this.arenaGroup.children.length>0;)this.arenaGroup.remove(this.arenaGroup.children[0]);for(const t of this.stageGeometries)t.dispose();this.stageGeometries=[],this.stageRingHolder=null;for(const t of this.stageBackdropMaterials)t.dispose();this.stageBackdropMaterials=[];for(const t of this.stageBackdropTextures)t.dispose();this.stageBackdropTextures=[],this.stageWireMeshes=[],this.scene.fog=null}clearSingleMesh(){this.activeMesh&&(this.orientGroup.remove(this.activeMesh),this.activeMesh=null),this.activeWire&&(this.orientGroup.remove(this.activeWire),this.activeWire=null),this.activeShadow&&(this.orientGroup.remove(this.activeShadow),this.activeShadow=null),this.activeNormals&&(this.orientGroup.remove(this.activeNormals),this.activeNormals=null),this.currentDecoded&&(this.currentDecoded.geometry.dispose(),this.currentDecoded.normalLines.dispose(),this.currentDecoded=null)}setStageRingScale(t){this.stageRingHolder&&(this.stageRingHolder.scale.set(t,1,t),this.stageRingHolder.updateMatrix(),this.stageRingHolder.updateMatrixWorld(!0));const e=t>0?4.02*t:999;this.shadowMaterial.uniforms.uRingHalf.value=e,this.shadowMaterial.uniforms.uDualPlane.value=t>0?1:0}setStageVerticalOffset(t){const e=Math.max(-30,Math.min(35,Math.round(t)));this.stageVerticalOffsetPct=e,this.applyCameraViewOffset()}getStageVerticalOffset(){return this.stageVerticalOffsetPct}applyCameraViewOffset(){const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);if(Math.abs(this.stageVerticalOffsetPct)<.25)this.camera.clearViewOffset();else{const i=Math.round(this.stageVerticalOffsetPct/100*e);this.camera.setViewOffset(t,e,0,i,t,e)}this.camera.updateProjectionMatrix()}startLoop(){const t=e=>{var l,d;this.rafId=requestAnimationFrame(t);const i=e-this.lastTick;if(this.lastTick=e,this.options.fpsCap===30&&e-this.lastRender<32.5)return;const n=e-this.lastRender;this.lastRender=e;const a=Math.min(n/1e3,.1);if(this.animTimeSec+=a,this.sceneMode==="play"){const u=.016666666666666666;for(this.simAccumSec=Math.min(this.simAccumSec+a,u*3);this.simAccumSec>=u;)if(this.simAccumSec-=u,this.combatStepCallback){const c=this.combatStepCallback();c&&(this.latestPlayFrame=c)}if(this.latestPlayFrame){const{p1:c,p2:p,phase:h,cameraShake:g,replayProgress:v=0,replayWinnerSlot:m=-1,hideP2:f=!1,customCamera:x=null}=this.latestPlayFrame;this.renderFrameParity^=1;const M=this.options.qualityPreset==="low"?this.renderFrameParity===0?a*2:0:a;this.p1Rig&&(this.p1Rig.root.position.set(c.x,c.y,c.z),this.p1Rig.root.rotation.y=c.facingYaw,jc(this.p1Rig,c,this.animTimeSec,this.tgpSinLut,this.motionCatalog,M),this.syncHeadProp(this.p1Rig,c,a)),this.p2Rig&&(this.p2Rig.root.visible=!f,f||(this.p2Rig.root.position.set(p.x,p.y,p.z),this.p2Rig.root.rotation.y=p.facingYaw,jc(this.p2Rig,p,this.animTimeSec+.7,this.tgpSinLut,this.motionCatalog,M),this.syncHeadProp(this.p2Rig,p,a)));const _=this.options.showShadow&&this.options.qualityPreset!=="low",T=this.options.showShadow&&this.options.qualityPreset==="low";if(this.p1Rig){for(const S of this.p1Rig.shadowMeshes)S.visible=_,_&&S.material!==this.shadowMaterial&&(S.material=this.shadowMaterial);if(T){const S=((l=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:l.value)||4.02;this.p1Rig.root.updateMatrixWorld(!0),this.p1Rig.joints.pelvis.getWorldPosition(this.tmpVecA);const P=Math.abs(this.tmpVecA.x)>S||Math.abs(this.tmpVecA.z)>S||this.tmpVecA.y<-.02?-.501:.014,b=Math.max(.45,1-Math.max(0,this.tmpVecA.y-.85-P)*.22);this.p1DiscShadow.position.set(this.tmpVecA.x,P,this.tmpVecA.z),this.p1DiscShadow.scale.setScalar(b),this.p1DiscShadow.visible=!0}else this.p1DiscShadow.visible=!1}else this.p1DiscShadow.visible=!1;if(this.p2Rig){for(const S of this.p2Rig.shadowMeshes)S.visible=_&&!f,_&&S.material!==this.shadowMaterial&&(S.material=this.shadowMaterial);if(T&&!f){const S=((d=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:d.value)||4.02;this.p2Rig.root.updateMatrixWorld(!0),this.p2Rig.joints.pelvis.getWorldPosition(this.tmpVecB);const P=Math.abs(this.tmpVecB.x)>S||Math.abs(this.tmpVecB.z)>S||this.tmpVecB.y<-.02?-.501:.014,b=Math.max(.45,1-Math.max(0,this.tmpVecB.y-.85-P)*.22);this.p2DiscShadow.position.set(this.tmpVecB.x,P,this.tmpVecB.z),this.p2DiscShadow.scale.setScalar(b),this.p2DiscShadow.visible=!0}else this.p2DiscShadow.visible=!1}else this.p2DiscShadow.visible=!1;if(x){if(this.camDesiredPos.set(x.pos[0],x.pos[1],x.pos[2]),this.camDesiredLook.set(x.look[0],x.look[1],x.look[2]),x.hardCut)this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook);else{const S=1-Math.exp(-8.5*a);this.camCurrentPos.lerp(this.camDesiredPos,S),this.camCurrentLook.lerp(this.camDesiredLook,S)}this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)}else this.updatePlayCamera(c,p,h,g,a,v,m)}}else this.options.autoRotate&&(this.rotAngle+=a*.45,this.modelGroup.rotation.y=this.rotAngle),this.sceneMode==="arena"?(this.p1Rig&&Aa(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion,a),this.p2Rig&&Aa(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null,a)):this.morphTickCallback&&this.morphTickCallback(a),this.controls.update();const r=performance.now();this.renderer.render(this.scene,this.camera);const o=performance.now()-r;if(this.frameCounter++,this.fpsAccum+=i,this.fpsAccum>=350){const u=this.frameCounter*1e3/this.fpsAccum;this.frameCounter=0,this.fpsAccum=0,this.telemetryCallback&&this.telemetryCallback({fps:u,frameMs:o,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,dpr:this.renderer.getPixelRatio(),targetFpsCap:this.options.fpsCap})}};this.rafId=requestAnimationFrame(t)}updatePlayCamera(t,e,i,n,a,r=0,o=-1){let l=t.x,d=t.z,u=e.x,c=e.z;const p=t.state==="throw_exec"||t.state==="thrown"||t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"),h=e.state==="throw_exec"||e.state==="thrown"||e.state==="ringout"&&(e.ringoutKind==="fwd"||e.ringoutKind==="back"||e.ringoutKind==="downFwd"||e.ringoutKind==="downBack");(p||h)&&this.p1Rig&&this.p2Rig&&(p&&(this.p1Rig.root.updateMatrixWorld(!0),this.p1Rig.joints.pelvis.getWorldPosition(this._camWp1),l=this._camWp1.x,d=this._camWp1.z),h&&(this.p2Rig.root.updateMatrixWorld(!0),this.p2Rig.joints.pelvis.getWorldPosition(this._camWp2),u=this._camWp2.x,c=this._camWp2.z));const g=(l+u)*.5,v=(d+c)*.5,m=Math.max(Math.max(0,t.y),Math.max(0,e.y)),f=Math.max(-2.2,Math.min(t.y,e.y)),x=1.03+m*.42+(f<0?f*.35:0),M=u-l,_=c-d,T=Math.hypot(M,_);let S=0,k=1;T>.12&&(S=-_/T,k=M/T,k<0&&(S=-S,k=-k));const P=Math.max(.35,this.camera.aspect),b=this.camera.fov*Math.PI/360,y=Math.tan(b),R=y*P,B=(T*.5+.95)/Math.max(.12,R),D=(1.55+m*.65)/Math.max(.18,y),H=3.45+T*.85+m*.6,Y=Math.min(22,Math.max(4.1,Math.max(H,B,D))),O=1.32+m*.36+(T>3.5?.2:0)+Math.max(0,Y-7.5)*.08;let V=!1;if(i==="replay"){if(!this.wasReplay){this.wasReplay=!0,this.wasVictoryCam=!1,this.replayOrbitDir=-this.replayOrbitDir;const Ot=Math.atan2(S,k);this.replayBaseYaw=Ot+this.replayOrbitDir*2.35,V=!0}const X=Math.max(0,Math.min(1,r)),q=o===0?e:o===1?t:e,ot=q===t?l:u,ft=q===t?d:c,K=.25+.35*X,J=g+(ot-g)*K,at=v+(ft-v)*K,st=.92+m*.32+(q.state==="ringout"?-.22*X:f<0?f*.45:0),Et=this.replayBaseYaw+this.replayOrbitDir*.92*X,Ct=Math.min(14,Math.max(2.85,Math.max(2.6+T*.68,(T*.5+.8)/Math.max(.12,R)))),Dt=Math.max(.55,.86+X*.52+m*.34);this.camDesiredLook.set(J,st,at),this.camDesiredPos.set(J+Math.sin(Et)*Ct,Dt,at+Math.cos(Et)*Ct)}else{this.wasReplay&&(this.wasReplay=!1,V=!0);const X=i==="match_end"?t.wins>=e.wins?t:e:i==="round_end"&&(t.state==="victory"||e.state==="victory")?t.state==="victory"?t:e:null;if(X){this.wasVictoryCam?this.victoryCamTime+=a:(this.wasVictoryCam=!0,this.victoryCamTime=0,V=!0);const q=Math.min(1,this.victoryCamTime/3.4),ot=q*q*(3-2*q),ft=X.facingYaw-.34+ot*.68,K=(1.38+ot*.24)*Math.max(1,1.18/Math.max(.65,this.camera.aspect)),J=1.32+ot*.1;this.camDesiredLook.set(X.x,1.34,X.z),this.camDesiredPos.set(X.x+Math.sin(ft)*K,J,X.z+Math.cos(ft)*K)}else{this.wasVictoryCam&&(this.wasVictoryCam=!1,V=!0);const q=.14*this.camAxisSide;this.camDesiredLook.set(g,x,v),this.camDesiredPos.set(g+S*Y+M/Math.max(.5,T)*q,O,v+k*Y)}}if(V)this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook);else{const X=this.camCurrentPos.distanceTo(this.camCurrentLook),q=this.camDesiredPos.distanceTo(this.camDesiredLook),ot=i==="replay"?6:q>X+.15?11.5:7.5,ft=1-Math.exp(-ot*a);this.camCurrentPos.lerp(this.camDesiredPos,ft),this.camCurrentLook.lerp(this.camDesiredLook,ft)}const z=n>0?(Math.random()-.5)*n*2.2:0,nt=n>0?(Math.random()-.5)*n*1.8:0;this.camera.position.set(this.camCurrentPos.x+z,this.camCurrentPos.y+nt,this.camCurrentPos.z),this.camera.lookAt(this.camCurrentLook)}syncHeadProp(t,e,i){var a;if(!t.headProp)return;if(e.hatKnockImpulse){const[r,o,l]=e.hatKnockImpulse;e.hatKnockImpulse=null,lv(t,this.arenaGroup,r,o,l)}else!e.hatKnockedOff&&t.headProp.detached&&cv(t);const n=((a=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:a.value)||4.05;dv(t,i,n)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.clearArena(),this.clearSingleMesh(),this.renderer.dispose()}}const Ov={akira:{p1:{vid:408,bank:2,id:166,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:411,bank:2,id:169,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:410,bank:2,id:168,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:277,bank:2,id:35,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.9,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:6,bank:1,id:5,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:1.2,limb:9,kbIdx:0,kdE:!1,reactIdx:3},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:246,bank:2,id:4,dur30:30,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:80,endsGrounded:!1,romReachM:1.5,limb:16,kbIdx:0,kdE:!0,reactIdx:16},bk:{vid:696,bank:2,id:454,dur30:43,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:20},dfP:{vid:243,bank:2,id:1,dur30:21,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:65,endsGrounded:!1,romReachM:1.5,limb:26,kbIdx:2,kdE:!0,reactIdx:0},dfK:{vid:53,bank:1,id:52,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:18,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dashP:{vid:241,bank:1,id:240,dur30:18,hitA30:5,hitB30:6,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:3,kbIdx:3,kdE:!0,reactIdx:7},dashK:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},sigPK:{vid:410,bank:2,id:168,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:87,bank:1,id:86,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:814,bank:2,id:572,dur30:32,hitA30:10,hitB30:32,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:438,bank:2,id:196,dur30:36,hitA30:22,hitB30:23,hitLevel:"down",romDamage:20,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:745,bank:2,id:503,dur30:25,hitA30:9,hitB30:10,hitLevel:"low",romDamage:15,endsGrounded:!1,romReachM:1,limb:6,kbIdx:0,kdE:!0,reactIdx:18}},pai:{p1:{vid:571,bank:2,id:329,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:574,bank:2,id:332,dur30:18,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:578,bank:2,id:336,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},k:{vid:617,bank:2,id:375,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:691,bank:2,id:449,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:620,bank:2,id:378,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:5,bank:1,id:4,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.9,limb:5,kbIdx:0,kdE:!1,reactIdx:3},ppk:{vid:374,bank:2,id:132,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:597,bank:2,id:355,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:616,bank:2,id:374,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:573,bank:2,id:331,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},bk:{vid:199,bank:1,id:198,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:766,bank:2,id:524,dur30:34,hitA30:11,hitB30:13,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},lowKG:{vid:766,bank:2,id:524,dur30:34,hitA30:11,hitB30:13,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashP:{vid:843,bank:2,id:601,dur30:24,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1.5,limb:4,kbIdx:1,kdE:!1,reactIdx:7},dashK:{vid:765,bank:2,id:523,dur30:35,hitA30:12,hitB30:14,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:9,bank:1,id:8,dur30:33,hitA30:9,hitB30:11,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigKG:{vid:194,bank:1,id:193,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:767,bank:2,id:525,dur30:37,hitA30:9,hitB30:12,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:10},pppkLow:{vid:10,bank:1,id:9,dur30:35,hitA30:11,hitB30:13,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:618,bank:2,id:376,dur30:27,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},throw:{vid:248,bank:2,id:6,dur30:60,hitA30:10,hitB30:60,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:488,bank:2,id:246,dur30:41,hitA30:19,hitB30:21,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:7,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:837,bank:2,id:595,dur30:25,hitA30:9,hitB30:12,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1,limb:5,kbIdx:0,kdE:!0,reactIdx:18}},lau:{p1:{vid:303,bank:2,id:61,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:322,bank:2,id:80,dur30:19,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:323,bank:2,id:81,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:691,bank:2,id:449,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:5,bank:1,id:4,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.9,limb:5,kbIdx:0,kdE:!1,reactIdx:3},ppk:{vid:633,bank:2,id:391,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:471,bank:2,id:229,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:824,bank:2,id:582,dur30:36,hitA30:13,hitB30:15,hitLevel:"high",romDamage:45,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},dfP:{vid:472,bank:2,id:230,dur30:25,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:15,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:422,bank:2,id:180,dur30:36,hitA30:13,hitB30:15,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},lowKG:{vid:422,bank:2,id:180,dur30:36,hitA30:13,hitB30:15,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashP:{vid:843,bank:2,id:601,dur30:24,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1.5,limb:4,kbIdx:1,kdE:!1,reactIdx:7},dashK:{vid:829,bank:2,id:587,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:18,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},sigPK:{vid:9,bank:1,id:8,dur30:33,hitA30:9,hitB30:11,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigKG:{vid:194,bank:1,id:193,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},pppk:{vid:340,bank:2,id:98,dur30:38,hitA30:10,hitB30:13,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:10},pppkLow:{vid:10,bank:1,id:9,dur30:35,hitA30:11,hitB30:13,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:87,bank:1,id:86,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},throw:{vid:489,bank:2,id:247,dur30:58,hitA30:10,hitB30:58,hitLevel:"throw",romDamage:40,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:381,bank:2,id:139,dur30:35,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:11,kbIdx:0,kdE:!0,reactIdx:18}},wolf:{p1:{vid:582,bank:2,id:340,dur30:13,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:585,bank:2,id:343,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:406,bank:2,id:164,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:627,bank:2,id:385,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:762,bank:2,id:520,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:36,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:630,bank:2,id:388,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:277,bank:2,id:35,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.9,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:599,bank:2,id:357,dur30:15,hitA30:6,hitB30:7,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:626,bank:2,id:384,dur30:26,hitA30:9,hitB30:10,hitLevel:"low",romDamage:12,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:688,bank:2,id:446,dur30:35,hitA30:10,hitB30:14,hitLevel:"mid",romDamage:70,endsGrounded:!1,romReachM:.7,limb:1,kbIdx:0,kdE:!0,reactIdx:15},bk:{vid:761,bank:2,id:519,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dfP:{vid:406,bank:2,id:164,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:759,bank:2,id:517,dur30:18,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},dashK:{vid:386,bank:2,id:144,dur30:30,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:50,endsGrounded:!0,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:584,bank:2,id:342,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:628,bank:2,id:386,dur30:29,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:28,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:630,bank:2,id:388,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:449,bank:2,id:207,dur30:70,hitA30:10,hitB30:70,hitLevel:"throw",romDamage:70,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:469,bank:2,id:227,dur30:37,hitA30:18,hitB30:19,hitLevel:"down",romDamage:30,endsGrounded:!0,romReachM:1.1,limb:24,kbIdx:0,kdE:!0,reactIdx:18}},jeffry:{p1:{vid:589,bank:2,id:347,dur30:13,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:592,bank:2,id:350,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:660,bank:2,id:418,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:622,bank:2,id:380,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:762,bank:2,id:520,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:36,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:625,bank:2,id:383,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:277,bank:2,id:35,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.9,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:600,bank:2,id:358,dur30:15,hitA30:6,hitB30:7,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:621,bank:2,id:379,dur30:26,hitA30:9,hitB30:10,hitLevel:"low",romDamage:12,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:403,bank:2,id:161,dur30:25,hitA30:7,hitB30:9,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:761,bank:2,id:519,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dfP:{vid:402,bank:2,id:160,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:759,bank:2,id:517,dur30:18,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},dashP:{vid:675,bank:2,id:433,dur30:23,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:3,kbIdx:1,kdE:!1,reactIdx:6},dashK:{vid:386,bank:2,id:144,dur30:30,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:50,endsGrounded:!0,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:591,bank:2,id:349,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:783,bank:2,id:541,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:6},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:625,bank:2,id:383,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:290,bank:2,id:48,dur30:89,hitA30:10,hitB30:89,hitLevel:"throw",romDamage:60,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:746,bank:2,id:504,dur30:56,hitA30:15,hitB30:16,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:20,kbIdx:0,kdE:!0,reactIdx:18}},kage:{p1:{vid:560,bank:2,id:318,dur30:11,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:563,bank:2,id:321,dur30:14,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:567,bank:2,id:325,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:607,bank:2,id:365,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:510,bank:2,id:268,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:6,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:723,bank:2,id:481,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:610,bank:2,id:368,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:278,bank:2,id:36,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.9,limb:5,kbIdx:0,kdE:!1,reactIdx:3},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:598,bank:2,id:356,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:606,bank:2,id:364,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:562,bank:2,id:320,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},bk:{vid:822,bank:2,id:580,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:35,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},lowKG:{vid:822,bank:2,id:580,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:35,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashK:{vid:512,bank:2,id:270,dur30:60,hitA30:11,hitB30:20,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:748,bank:2,id:506,dur30:58,hitA30:11,hitB30:18,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:500,bank:2,id:258,dur30:40,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:770,bank:2,id:528,dur30:30,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:0},pppk:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},kk:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},throw:{vid:37,bank:1,id:36,dur30:40,hitA30:10,hitB30:40,hitLevel:"throw",romDamage:60,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:750,bank:2,id:508,dur30:45,hitA30:25,hitB30:26,hitLevel:"down",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:21,kbIdx:0,kdE:!0,reactIdx:18}},sarah:{p1:{vid:549,bank:2,id:307,dur30:11,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:503,bank:2,id:261,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:504,bank:2,id:262,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:96,bank:1,id:95,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:612,bank:2,id:370,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:520,bank:2,id:278,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:3,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:613,bank:2,id:371,dur30:27,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:10,endsGrounded:!1,romReachM:.6,limb:9,kbIdx:0,kdE:!1,reactIdx:5},fp:{vid:277,bank:2,id:35,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.9,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:596,bank:2,id:354,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:611,bank:2,id:369,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:468,bank:2,id:226,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:22,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:3},bk:{vid:281,bank:2,id:39,dur30:28,hitA30:6,hitB30:7,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:1.2,limb:9,kbIdx:0,kdE:!1,reactIdx:3},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:867,bank:2,id:625,dur30:25,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:7},lowKG:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},dashP:{vid:551,bank:2,id:309,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},dashK:{vid:705,bank:2,id:463,dur30:34,hitA30:7,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:.9,limb:8,kbIdx:0,kdE:!1,reactIdx:3},sigPK:{vid:615,bank:2,id:373,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},sigKG:{vid:771,bank:2,id:529,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:508,bank:2,id:266,dur30:40,hitA30:8,hitB30:10,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},pppkLow:{vid:872,bank:2,id:630,dur30:38,hitA30:15,hitB30:16,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:874,bank:2,id:632,dur30:21,hitA30:11,hitB30:12,hitLevel:"high",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},throw:{vid:238,bank:1,id:237,dur30:57,hitA30:7,hitB30:57,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:470,bank:2,id:228,dur30:43,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:28,kbIdx:0,kdE:!0,reactIdx:18}},jacky:{p1:{vid:389,bank:2,id:147,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:392,bank:2,id:150,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:396,bank:2,id:154,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:516,bank:2,id:274,dur30:28,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:658,bank:2,id:416,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:520,bank:2,id:278,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:3,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:277,bank:2,id:35,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.9,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},ppbp:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppbpK:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:468,bank:2,id:226,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:22,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:3},bk:{vid:870,bank:2,id:628,dur30:25,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:7},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},lowKG:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},dashP:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},dashK:{vid:419,bank:2,id:177,dur30:36,hitA30:13,hitB30:15,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:653,bank:2,id:411,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},sigKG:{vid:312,bank:2,id:70,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:467,bank:2,id:225,dur30:32,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:9,kbIdx:0,kdE:!1,reactIdx:14},throw:{vid:275,bank:2,id:33,dur30:78,hitA30:10,hitB30:78,hitLevel:"throw",romDamage:60,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:470,bank:2,id:228,dur30:43,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:28,kbIdx:0,kdE:!0,reactIdx:18}},dural:{p1:{vid:1,bank:1,id:0,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:60,bank:1,id:59,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:61,bank:1,id:60,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:5,bank:1,id:4,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.9,limb:5,kbIdx:0,kdE:!1,reactIdx:3},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:471,bank:2,id:229,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:696,bank:2,id:454,dur30:43,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:20},dfP:{vid:243,bank:2,id:1,dur30:21,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:65,endsGrounded:!1,romReachM:1.5,limb:26,kbIdx:2,kdE:!0,reactIdx:0},dfK:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},dashK:{vid:765,bank:2,id:523,dur30:35,hitA30:12,hitB30:14,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:246,bank:2,id:4,dur30:30,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:80,endsGrounded:!1,romReachM:1.5,limb:16,kbIdx:0,kdE:!0,reactIdx:16},sigKG:{vid:312,bank:2,id:70,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},pppkLow:{vid:10,bank:1,id:9,dur30:35,hitA30:11,hitB30:13,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:449,bank:2,id:207,dur30:70,hitA30:10,hitB30:70,hitLevel:"throw",romDamage:70,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:439,bank:2,id:197,dur30:65,hitA30:25,hitB30:26,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:7,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:837,bank:2,id:595,dur30:25,hitA30:9,hitB30:12,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1,limb:5,kbIdx:0,kdE:!0,reactIdx:18}}};function Qr(s,t){var n;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e;return(n=Ov[i])==null?void 0:n[t]}const Zc={akira:{guardMult:1.15,aggroMult:.95,comboMult:.95,throwWeight:.34,guardBreakThrowWeight:.56,lowWeight:.08,jabWeight:.24,sigStrikeWeight:.44,specialWeight:.16,highKickWeight:.08,pounceMult:1,idleTimeoutScale:1,preferRange:1.55,commandThrowOnly:!0,v60Note:"slot 1 (mid=1, close=2, poke=7, FD0EE0 active, command throw only)"},pai:{guardMult:1.08,aggroMult:1.08,comboMult:1.12,throwWeight:.3,guardBreakThrowWeight:.5,lowWeight:.16,jabWeight:.34,sigStrikeWeight:.22,specialWeight:.16,highKickWeight:.12,pounceMult:.95,idleTimeoutScale:.9,preferRange:1.48,commandThrowOnly:!1,v60Note:"slot 5 (mid=6, close=5, poke=7 — highest variety)"},lau:{guardMult:1.12,aggroMult:1.1,comboMult:1.16,throwWeight:.26,guardBreakThrowWeight:.44,lowWeight:.14,jabWeight:.38,sigStrikeWeight:.24,specialWeight:.14,highKickWeight:.1,pounceMult:.95,idleTimeoutScale:.88,preferRange:1.45,commandThrowOnly:!1,v60Note:"slot 4 (FD105C=0xfe6720 special Lau defense, combo rush)"},wolf:{guardMult:.96,aggroMult:1.02,comboMult:.85,throwWeight:.58,guardBreakThrowWeight:.78,lowWeight:.1,jabWeight:.16,sigStrikeWeight:.38,specialWeight:.24,highKickWeight:.12,pounceMult:1.25,idleTimeoutScale:.95,preferRange:1.2,commandThrowOnly:!1,v60Note:"slot 6 (FD0FA0=0xfe7bb1 unique Wolf grappler handler)"},jeffry:{guardMult:.92,aggroMult:.98,comboMult:.82,throwWeight:.52,guardBreakThrowWeight:.74,lowWeight:.12,jabWeight:.18,sigStrikeWeight:.4,specialWeight:.2,highKickWeight:.1,pounceMult:1.22,idleTimeoutScale:1.02,preferRange:1.32,commandThrowOnly:!1,v60Note:"slot 7 (mid=3, close=2, poke=4 — power grappler)"},kage:{guardMult:1.06,aggroMult:1.12,comboMult:1.02,throwWeight:.36,guardBreakThrowWeight:.56,lowWeight:.18,jabWeight:.24,sigStrikeWeight:.26,specialWeight:.18,highKickWeight:.14,pounceMult:1.18,idleTimeoutScale:.85,preferRange:1.62,commandThrowOnly:!1,v60Note:"slot 2 (FD105C=0xfe67d1, FD0FA0=0xfe7be3 — agile ninja poke/low)"},sarah:{guardMult:1.02,aggroMult:1.1,comboMult:1.1,throwWeight:.28,guardBreakThrowWeight:.48,lowWeight:.15,jabWeight:.28,sigStrikeWeight:.24,specialWeight:.17,highKickWeight:.16,pounceMult:1,idleTimeoutScale:.88,preferRange:1.56,commandThrowOnly:!1,v60Note:"slot 8 (mid=5, close=3, poke=6 — kick-heavy pressure)"},jacky:{guardMult:1.02,aggroMult:1.06,comboMult:1.08,throwWeight:.3,guardBreakThrowWeight:.5,lowWeight:.12,jabWeight:.3,sigStrikeWeight:.3,specialWeight:.16,highKickWeight:.12,pounceMult:1,idleTimeoutScale:.92,preferRange:1.52,commandThrowOnly:!1,v60Note:"slot 0 (mid=3, close=2, poke=6 — rushdown striker)"},dural:{guardMult:1.28,aggroMult:1.25,comboMult:1.2,throwWeight:.48,guardBreakThrowWeight:.72,lowWeight:.14,jabWeight:.24,sigStrikeWeight:.28,specialWeight:.22,highKickWeight:.12,pounceMult:1.3,idleTimeoutScale:.7,preferRange:1.48,commandThrowOnly:!1,v60Note:"slot 11 (FD105C=0xfe6850, FD0FA0=0xfe7bd4 — boss AI)"}};function Nv(s){const t=s.replace(/_2p$/,"").toLowerCase();return Zc[t]??Zc.jacky}function sn(){return{forward:!1,back:!1,up:!1,down:!1,p:!1,k:!1,g:!1,pPressed:!1,kPressed:!1,gPressed:!1,throwPressed:!1,pkPressed:!1,kgPressed:!1,dashFwdPressed:!1,backstepPressed:!1}}const re=1/60,Ca=-14.8,Gv=-9.80001,zv=7.5,Be=1.28,Qc={akira:[1.18*Be,.96*Be],pai:[1.37*Be,1.12*Be],lau:[1.18*Be,.96*Be],wolf:[.85*Be,.78*Be],jeffry:[.89*Be,.8*Be],kage:[1.3*Be,1.1*Be],sarah:[1.37*Be,1.1*Be],jacky:[1.26*Be,1.02*Be],dural:[.78*Be,.76*Be]},Jc=4.2,td=3.6;function ed(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return Qc[e]??Qc.akira}const Hv={pai:50,sarah:55,lau:65,kage:65,jacky:70,akira:75,wolf:95,dural:100,jeffry:110},Vv=9.80001/60*re;function ja(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return Hv[e]??75}function Ia(s){const t=Math.hypot(s.vx,s.vz);if(t<=1e-6){s.vx=0,s.vz=0;return}const e=ja(s.fighterId)*Vv;if(t<=e)s.vx=0,s.vz=0;else{const i=1-e/t;s.vx*=i,s.vz*=i}}const id={akira:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},pai:{shortDmg:14,shortBackDmg:14,hasShortBack:!1,highDmg:30,highFwdDmg:30,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},lau:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},wolf:{shortDmg:22,shortBackDmg:22,hasShortBack:!1,highDmg:36,highFwdDmg:50,highBackDmg:48,highFwdEndsGrounded:!0,hasHighFwd:!0,hasUpKCmd36:!1},jeffry:{shortDmg:22,shortBackDmg:22,hasShortBack:!1,highDmg:36,highFwdDmg:50,highBackDmg:48,highFwdEndsGrounded:!0,hasHighFwd:!0,hasUpKCmd36:!0},kage:{shortDmg:14,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},sarah:{shortDmg:14,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!0},jacky:{shortDmg:18,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!0},dural:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:30,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!1,hasUpKCmd36:!0}};function La(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return id[e]??id.akira}const nd=1.05,Wv=1.1,ds=[["torso",.24,-.01,-.13,.124,"core"],["torso",.24,-.01,.13,.124,"core"],["pelvis",.03,0,-.15,.128,"core"],["shoulderR",0,.01,-.01,.08,"arm"],["shoulderR",.19,.01,-.01,.06,"arm"],["elbowR",.02,-.01,.01,.08,"arm"],["elbowR",.16,-.01,.01,.06,"arm"],["wristR",.09,-.01,0,.07,"arm"],["shoulderL",0,.01,.01,.08,"arm"],["shoulderL",.19,.01,.01,.06,"arm"],["elbowL",.02,-.01,-.01,.08,"arm"],["elbowL",.16,-.01,-.01,.06,"arm"],["wristL",.09,-.01,0,.07,"arm"],["head",.03,.01,0,.13,"core"],["hipR",.04,-.01,0,.124,"leg"],["hipR",.23,-.03,-.01,.117,"leg"],["hipR",.41,-.03,-.01,.105,"leg"],["kneeR",.06,-.01,-.01,.115,"leg"],["kneeR",.24,-.01,0,.095,"leg"],["kneeR",.38,-.01,0,.085,"leg"],["ankleR",0,-.06,.03,.08,"leg"],["ankleR",0,-.08,.19,.069,"leg"],["hipL",.04,-.01,0,.124,"leg"],["hipL",.23,-.03,.01,.117,"leg"],["hipL",.41,-.03,.01,.105,"leg"],["kneeL",.06,-.01,.01,.115,"leg"],["kneeL",.24,-.01,0,.095,"leg"],["kneeL",.38,-.01,0,.085,"leg"],["ankleL",0,-.06,.03,.08,"leg"],["ankleL",0,-.08,.19,.069,"leg"]],Rn={0:[],1:[3,4],2:[8,9],3:[5,6],4:[10,11],5:[7,5,6],6:[12,10,11],7:[17,18,19],8:[25,26,27],9:[17,18,19,20,21],10:[25,26,27,28,29],11:[20,21],12:[28,29],13:[7,12],14:[14,15,16,17,18,19,20,21],15:[22,23,24,25,26,27,28,29],16:[0,1],17:[2],18:[13],19:[0,1,2],20:[0,1,13],21:[20,21,28,29],22:[3,4,5,6],23:[8,9,10,11],24:[0,1,3,4,5,6],25:[0,1,8,9,10,11],26:[3,4,5,6,7],27:[8,9,10,11,12],28:[20,21,28,29,17,18,19,25,26,27]},sd=[[8192,1],[12288,1.5],[8192,.6],[9216,.8]],Kv={1:170,3:166,5:176,6:173,7:170,8:172,9:188,10:168,13:174,14:175,15:173,16:173,17:173,20:173,21:173,22:173},Ye=new L,hs=new Float32Array(90),wi=new Float32Array(90),ad=new Uint8Array(30),rd=new Uint8Array(30),Yv={normal:60,rollFwd:80,rollBack:60,rollLeft:70,rollRight:70,midKick:72,lowKick:72},Da=-.5,Xs=160,od=1800,Fa=2,Fi=new L,Gs=new L,zs=new L,Hs=new L,us=new L,Je=new L;function Ba(s,t,e){return{slot:s,fighterId:e,name:t,x:s===0?-1.15:1.15,y:0,z:0,vx:0,vy:0,vz:0,facingYaw:s===0?Math.PI*.5:-Math.PI*.5,hp:Xs,maxHp:Xs,trailHp:Xs,wins:0,state:"idle",stateFrame:0,moveId:null,moveFrame:0,moveHasHit:!1,moveWhooshPlayed:!1,moveHitCount:0,guardBlockClipId:0,guardBlockFrames:0,guardBlockTotal:0,bufferedChain:null,stunFrames:0,hitstunLow:!1,juggleCount:0,comboCount:0,comboTimer:0,invulnFrames:0,downHitTaken:!1,pounceStepX:0,pounceStepZ:0,pounceHitFrame60:0,pounceIsHigh:!1,pounceGravity:0,pounceLandedAtFrame:0,jumpDur60:0,downHitReactFrames:0,postThrowDown:!1,airLandBounce:!1,hatKnockedOff:!1,hatKnockImpulse:null,getupKind:"normal",getupHasHit:!1,queuedGetup:null,getupMashCount:0,victoryVariant:0,lastMoveLabel:""}}const ei=class ei{constructor(t="AKIRA",e="DURAL"){C(this,"p1");C(this,"p2");C(this,"phase","intro");C(this,"phaseFrame",0);C(this,"roundNumber",1);C(this,"timerFrames",od);C(this,"roundTimeLimitFrames",od);C(this,"ringHalfOverride",null);C(this,"ringOutDisabledByUser",!1);C(this,"hitstopFrames",0);C(this,"slowMoCounter",0);C(this,"ringHalfExtent",5.72);C(this,"ringOutEnabled",!0);C(this,"difficulty","normal");C(this,"autoTestLongDown",!1);C(this,"bannerTitle","ROUND 1");C(this,"bannerSub","READY...");C(this,"calloutP1","");C(this,"calloutP2","");C(this,"calloutTimerP1",0);C(this,"calloutTimerP2",0);C(this,"winnerSlot",-1);C(this,"activeThrow",null);C(this,"motionCatalog",null);C(this,"cameraShake",0);C(this,"recentBackFrames",[0,0]);C(this,"recentDownFrames",[0,0]);C(this,"frameSfxStartIdx",0);C(this,"pendingLandingBackKick",[!1,!1]);C(this,"tickContactKind","none");C(this,"sfxQueue",[]);C(this,"sparkQueue",[]);C(this,"aiDecisionCooldown",0);C(this,"aiAction","idle");C(this,"aiActionTimer",0);C(this,"aiInput",sn());C(this,"dummyInput",sn());C(this,"roundWinnerSlot",-1);C(this,"roundVictoryTriggered",!1);C(this,"roundEndCause","ko");C(this,"replayEnabled",!0);C(this,"replayRing",[]);C(this,"replayClip",[]);C(this,"replaySubTick",0);C(this,"replayDone",!1);C(this,"replayP1");C(this,"replayP2");this.p1=Ba(0,t,"akira"),this.p2=Ba(1,e,"dural"),this.replayP1=Ba(0,t,"akira"),this.replayP2=Ba(1,e,"dural"),this.resetMatch(t,e,"akira","dural")}setRingBounds(t){this.ringOutDisabledByUser?(this.ringOutEnabled=!1,this.ringHalfExtent=8):this.ringHalfOverride!==null?(this.ringOutEnabled=t,this.ringHalfExtent=this.ringHalfOverride):(this.ringOutEnabled=t,this.ringHalfExtent=t?5.72:6.5)}setRoundTimeLimit(t){this.roundTimeLimitFrames=t<=0?0:Math.round(t*60),(this.phase==="fighting"||this.phase==="intro")&&(this.timerFrames=this.roundTimeLimitFrames)}setRingSizeMode(t,e=!0){if(t==="inf")this.ringOutDisabledByUser=!0,this.ringHalfOverride=8,this.ringOutEnabled=!1,this.ringHalfExtent=8;else{this.ringOutDisabledByUser=!1;const i=t==="8"?3.72:t==="12"?5.72:7.72;this.ringHalfOverride=i,this.ringOutEnabled=e,this.ringHalfExtent=i}}setDifficulty(t){this.difficulty=t}setMotionCatalog(t){this.motionCatalog=t}abortActiveThrow(){this.activeThrow=null,this.p1.activeThrowSlot=void 0,this.p2.activeThrowSlot=void 0,this.recentBackFrames=[0,0],this.recentDownFrames=[0,0]}resetMatch(t,e,i,n){t&&(this.p1.name=t),e&&(this.p2.name=e),i&&(this.p1.fighterId=i),n&&(this.p2.fighterId=n),this.p1.wins=0,this.p2.wins=0,this.roundNumber=1,this.winnerSlot=-1,this.startRound()}startRound(){const t=(e,i)=>{e.x=i===0?-1.15:1.15,e.y=0,e.z=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=i===0?Math.PI*.5:-Math.PI*.5,e.hp=Xs,e.trailHp=Xs,e.state="idle",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.moveHasHit=!1,e.moveHitCount=0,e.guardBlockClipId=0,e.guardBlockFrames=0,e.guardBlockTotal=0,e.bufferedChain=null,e.stunFrames=0,e.hitstunLow=!1,e.juggleCount=0,e.comboCount=0,e.comboTimer=0,e.invulnFrames=0,e.downHitTaken=!1,e.downHitReactFrames=0,e.postThrowDown=!1,e.airLandBounce=!1,e.hatKnockedOff=!1,e.hatKnockImpulse=null,e.getupKind="normal",e.getupHasHit=!1,e.queuedGetup=null,e.getupMashCount=0,e.directRomMotion=void 0,e.lastMoveLabel=""};t(this.p1,0),t(this.p2,1),this.phase="intro",this.phaseFrame=0,this.roundWinnerSlot=-1,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayRing.length=0,this.replayClip.length=0,this.replaySubTick=0,this.replayDone=!1,this.timerFrames=this.roundTimeLimitFrames,this.hitstopFrames=0,this.slowMoCounter=0,this.activeThrow=null,this.p1.throwAttackerId=void 0,this.p2.throwAttackerId=void 0,this.bannerTitle=`ROUND ${this.roundNumber}`,this.bannerSub="READY...",this.calloutP1="",this.calloutP2="",this.calloutTimerP1=0,this.calloutTimerP2=0,this.cameraShake=0,this.sfxQueue.push({kind:"roundStart",roundNumber:this.roundNumber})}consumeSfx(){if(this.sfxQueue.length===0)return[];const t=this.sfxQueue.slice();return this.sfxQueue.length=0,t}consumeSparks(){if(this.sparkQueue.length===0)return[];const t=this.sparkQueue.slice();return this.sparkQueue.length=0,t}step(t,e,i,n){this.frameSfxStartIdx=this.sfxQueue.length,this.cameraShake*=.84,this.cameraShake<.002&&(this.cameraShake=0);for(const l of[this.p1,this.p2])l.trailHp>l.hp?l.trailHp=Math.max(l.hp,l.trailHp-1.15):l.trailHp=l.hp,l.comboTimer>0&&(l.comboTimer--,l.comboTimer===0&&(l.comboCount=0)),l.invulnFrames>0&&l.invulnFrames--;if(this.calloutTimerP1>0&&--this.calloutTimerP1===0&&(this.calloutP1=""),this.calloutTimerP2>0&&--this.calloutTimerP2===0&&(this.calloutP2=""),this.phase==="fighting"&&this.hitstopFrames>0){const l=(d,u)=>{if(!(!u||d.state!=="attack"||!d.moveId)){if(u.pPressed){const c=cs(d.fighterId,d.moveId,"p",{down:u.down,back:u.back,up:u.up});c&&(d.bufferedChain=c)}else if(u.kPressed){const c=cs(d.fighterId,d.moveId,"k",{down:u.down,back:u.back,up:u.up});c&&(d.bufferedChain=c)}}};l(this.p1,t),this.difficulty==="human"&&l(this.p2,e),this.hitstopFrames--;return}if(this.phaseFrame++,this.phase==="intro"){this.phaseFrame===42?(this.bannerTitle="GO!",this.bannerSub="FIGHT!",this.sfxQueue.push({kind:"roundGo"})):this.phaseFrame>=66&&(this.phase="fighting",this.phaseFrame=0,this.bannerTitle="",this.bannerSub=""),this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1);return}if(this.phase==="replay"){const l=this.phaseFrame>=18&&(t.pPressed||t.kPressed||t.gPressed||t.throwPressed||e!==null&&(e.pPressed||e.kPressed||e.gPressed||e.throwPressed)),d=Math.max(0,this.replayClip.length-1)+16;if(l||this.replaySubTick>=d){this.replayDone=!0,this.phase="round_end",this.phaseFrame=86,this.bannerTitle="",this.bannerSub="";return}if(this.replaySubTick<this.replayClip.length){const u=this.replayClip[this.replaySubTick].sfx;if(u&&u.length>0)for(let c=0;c<u.length;c++)this.sfxQueue.push(u[c])}this.replaySubTick++;return}if(this.phase==="round_end"){if(this.activeThrow)this.stepActiveThrow();else if(this.roundEndCause==="ko"&&!this.roundVictoryTriggered&&!this.replayDone&&this.roundWinnerSlot!==-1){const c=this.roundWinnerSlot===0?this.p1:this.p2,p=this.roundWinnerSlot===0?this.p2:this.p1,h=this.roundWinnerSlot===0?i:n,g=this.roundWinnerSlot===0?n:i,v=this.roundWinnerSlot===0?t:this.difficulty==="human"&&e?e:sn();this.updateFacing(c,p),this.stepFighter(c,p,v),this.stepFighterPhysicsOnly(p),this.resolveBodyCollision(),this.checkAttackHit(c,p,h,g)}else this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2);!this.replayDone&&this.roundEndCause!=="timeover"&&this.phaseFrame<=80&&this.recordReplayFrame();const d=this.roundEndCause==="ko"&&this.roundWinnerSlot!==-1&&((this.roundWinnerSlot===0?this.p1:this.p2).state==="attack"||(this.roundWinnerSlot===0?this.p1:this.p2).state==="jump")?128:90;if(!this.replayDone&&this.replayEnabled&&!this.autoTestLongDown&&this.roundEndCause!=="timeover"&&this.phaseFrame>=d){const c=Math.min(130,this.replayRing.length);if(c>=16){this.replayClip=this.replayRing.slice(this.replayRing.length-c),this.replaySubTick=0,this.phase="replay",this.phaseFrame=0,this.bannerTitle="",this.bannerSub="";return}this.replayDone=!0}const u=this.replayDone||!this.replayEnabled||this.autoTestLongDown||this.roundEndCause==="timeover";if(u&&!this.roundVictoryTriggered&&this.roundWinnerSlot!==-1){const c=this.roundWinnerSlot===0?this.p1:this.p2,p=c.state!=="attack"&&c.state!=="throw_exec"&&c.y<=.01;(this.phaseFrame>=44&&p||this.phaseFrame>=84)&&(this.roundVictoryTriggered=!0,c.state="victory",c.stateFrame=0,c.moveId=null,c.victoryVariant=(c.victoryVariant+1)%3,c.vx=0,c.vz=0,this.sfxQueue.push({kind:"victory",fighterId:c.fighterId,victoryVariant:c.victoryVariant}))}if(u&&this.phaseFrame>=188)if(this.p1.wins>=Fa||this.p2.wins>=Fa){this.phase="match_end",this.phaseFrame=0;const c=this.p1.wins>=Fa?this.p1:this.p2;this.winnerSlot=c.slot,this.bannerTitle=`${c.name} WINS!`,this.bannerSub="PRESS ENTER OR REMATCH",c.state!=="victory"&&(c.state="victory",c.stateFrame=0,this.sfxQueue.push({kind:"victory",fighterId:c.fighterId,victoryVariant:c.victoryVariant}))}else this.roundNumber++,this.startRound();return}if(this.phase==="match_end"){this.p1.stateFrame++,this.p2.stateFrame++,this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2);return}if(this.roundTimeLimitFrames>0&&this.timerFrames>0&&(this.timerFrames--,this.timerFrames===0)){this.resolveTimeOver();return}if(this.activeThrow){this.stepActiveThrow(),this.recordReplayFrame();return}const a=this.difficulty==="dummy"||this.difficulty.startsWith("debug_");let r;if(a)if(this.p2.hp<50&&(this.p2.hp=100),this.difficulty==="debug_down")this.p2.state!=="knockdown"&&this.p2.state!=="ko"?(this.p2.state="knockdown",this.p2.stateFrame=25,this.p2.y=0,this.p2.vy=0,this.p2.vx=0,this.p2.vz=0,this.p2.postThrowDown=!0,this.p2.downHitTaken=!1,this.p2.downHitReactFrames=0):this.p2.downHitReactFrames===0&&this.p2.stateFrame>=68&&(this.p2.stateFrame=25,this.p2.downHitTaken=!1),r=this.dummyInput;else if(this.difficulty==="debug_guard_high")r={...this.dummyInput,g:!0};else if(this.difficulty==="debug_crouch")r={...this.dummyInput,down:!0};else if(this.difficulty==="debug_guard_low")r={...this.dummyInput,down:!0,g:!0};else if(this.difficulty==="debug_punch"){const l=this.timerFrames%45===1;r={...this.dummyInput,p:l,pPressed:l}}else if(this.difficulty==="debug_kick"){const l=this.timerFrames%55===1;r={...this.dummyInput,k:l,kPressed:l}}else r=this.dummyInput;else this.difficulty==="human"&&e?r=e:r=this.computeCpuInput(this.p2,this.p1);if(this.stepFighter(this.p1,this.p2,t),this.activeThrow){this.recordReplayFrame();return}if(this.stepFighter(this.p2,this.p1,r),this.activeThrow){this.recordReplayFrame();return}this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1);const o=()=>{i&&(i.root.position.set(this.p1.x,this.p1.y,this.p1.z),i.root.rotation.y=this.p1.facingYaw,i.root.updateMatrixWorld(!0)),n&&(n.root.position.set(this.p2.x,this.p2.y,this.p2.z),n.root.rotation.y=this.p2.facingYaw,n.root.updateMatrixWorld(!0))};if(this.tickContactKind="none",o(),this.checkAttackHit(this.p1,this.p2,i,n),this.phase==="fighting"&&this.checkAttackHit(this.p2,this.p1,n,i),this.phase!=="fighting"){this.recordReplayFrame();return}this.resolveBodyCollision(i,n),this.checkRingOut(),this.recordReplayFrame()}updateFacing(t,e){const i=t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch"||t.state==="guard_high"||t.state==="guard_low",n=t.state==="attack"&&t.moveFrame<=10;if(!i&&!n)return;const a=e.x-t.x,r=e.z-t.z;if(a*a+r*r<=1e-4)return;let l=Math.atan2(a,r)-t.facingYaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;if(n){if(Math.abs(l)>ei.V60_TRACK_CONE_RAD)return;const d=ei.V60_TURN_TRACK_60HZ;t.facingYaw+=Math.abs(l)>d?Math.sign(l)*d:l}else{const d=ei.V60_TURN_NORMAL_60HZ;t.facingYaw+=Math.abs(l)>d?Math.sign(l)*d:l}}isOpponentDownTargetable(t,e=.45){if(t.state==="knockdown"||t.state==="ko")return!0;if(t.state==="getup"){const i=t.getupKind??"normal";return i==="normal"?t.stateFrame<40:i==="midKick"||i==="lowKick"?t.stateFrame<24:t.stateFrame<12}return t.state==="juggle"&&t.y<e&&t.vy<=0}stepFighter(t,e,i){var u;if(t.state==="throw_exec"||t.state==="thrown")return;t.stateFrame++;const n=t.slot;i.back?this.recentBackFrames[n]=20:this.recentBackFrames[n]>0&&this.recentBackFrames[n]--,i.down?this.recentDownFrames[n]=20:this.recentDownFrames[n]>0&&this.recentDownFrames[n]--;const a=Math.sin(t.facingYaw),r=Math.cos(t.facingYaw);if(t.state!=="knockdown"&&(t.y>0||t.vy>0||t.state==="jump"||t.state==="juggle")){if(t.state==="jump"){if(t.stateFrame<=6&&i.back&&i.kPressed&&rr(t.fighterId)){t.y=0,t.vy=0,t.vx=0,t.vz=0,this.startAttack(t,"somersault");return}if(i.up&&t.stateFrame>=3&&(t.jumpDur60=t.fighterId==="kage"?44:36),t.stateFrame<=22&&i.pPressed&&this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken&&Math.hypot(e.x-t.x,e.z-t.z)<4.8){const v=t.jumpDur60>=36?Math.max(t.y,.72):0;this.startPounceAttack(t,e,v);return}if(t.jumpDur60>=36&&t.vy<=0&&i.back&&i.k&&(this.pendingLandingBackKick[n]=!0),i.kPressed||t.jumpDur60>=36&&t.vy<=0&&i.back&&i.k&&t.y<=.72){const g=La(t.fighterId),v=t.vx*a+t.vz*r,m=Math.hypot(e.x-t.x,e.z-t.z);t.jumpDur60<36?t.jumpAttackKind=v<-.5&&g.hasShortBack?"shortBack":"short":t.vy>0?t.jumpAttackKind=v>.5&&m>=3&&g.hasHighFwd?"highFwd":"highRise":i.back?(t.jumpAttackKind="highBack",this.pendingLandingBackKick[n]=!1):i.forward&&g.hasHighFwd?t.jumpAttackKind="highFwd":t.jumpAttackKind=t.y>.65?"highMid":"highLow",this.startAttack(t,"jk")}else i.pPressed&&(t.jumpAttackKind=t.jumpDur60<36?"short":"highRise",this.startAttack(t,"jp"))}else if(t.state==="attack"&&t.moveId){t.moveFrame++;const g=Ln(t.fighterId,t.moveId);this.emitMoveWhooshIfDue(t,g),t.moveId!=="pounce"&&t.moveId!=="jk"&&t.moveFrame>=g.total60&&(t.state="jump",t.moveId=null,t.stateFrame=0),t.moveId==="pounce"&&(t.moveFrame<=t.pounceHitFrame60?(t.x+=t.pounceStepX,t.z+=t.pounceStepZ):(t.pounceStepX=0,t.pounceStepZ=0),t.vx=0,t.vz=0)}const c=t.state==="attack"&&t.moveId==="pounce"&&t.pounceGravity<0?t.pounceGravity:t.state==="juggle"?Gv:Ca;t.vy+=c*re,t.x+=t.vx*re,t.y+=t.vy*re,t.z+=t.vz*re;const p=this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent),h=p?Da:0;if(t.y<=h&&t.vy<=0)if(t.y=h,t.vy=0,t.state==="juggle")t.state="knockdown",t.stateFrame=0,t.downHitTaken=!1,t.postThrowDown=!1,t.airLandBounce=!0,this.dropHeadgearOnKnockdown(t,t.vx*.45,3.4,t.vz*.45),t.vx*=.58,t.vz*=.58,t.juggleCount=0,p?this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!0}):(this.cameraShake=Math.max(this.cameraShake,.045),this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!1}));else if(t.state==="attack"&&t.moveId==="pounce")t.pounceIsHigh&&t.pounceLandedAtFrame===0&&(t.pounceLandedAtFrame=Math.max(1,t.moveFrame)),t.pounceGravity=0,t.vx=0,t.vz=0;else if(t.state==="jump"&&this.pendingLandingBackKick[n])this.pendingLandingBackKick[n]=!1,t.jumpAttackKind="highBack",t.vx=0,t.vz=0,this.startAttack(t,"jk");else if(t.state==="attack"&&t.moveId==="jk"&&t.jumpAttackKind==="highBack"&&t.moveFrame<44)t.vx=0,t.vz=0;else{this.pendingLandingBackKick[n]=!1;const g=t.state==="attack"&&t.moveId==="jk"&&t.jumpAttackKind==="highFwd"&&La(t.fighterId).highFwdEndsGrounded;t.state=g?"getup":"idle",g&&(t.getupKind="normal"),t.moveId=null,t.jumpAttackKind=void 0,t.stateFrame=0,t.vx=0,t.vz=0}return}if((t.state==="guard_high"||t.state==="guard_low")&&t.stunFrames>0){t.x+=t.vx*re,t.z+=t.vz*re,Ia(t),t.stunFrames--,t.guardBlockFrames>0&&t.guardBlockFrames--,t.stunFrames<=0&&(t.vx=0,t.vz=0,i.g||(t.state="idle",t.stateFrame=0,t.guardBlockFrames=0));return}if(t.guardBlockFrames>0&&t.guardBlockFrames--,t.state==="hitstun"){t.x+=t.vx*re,t.z+=t.vz*re,Ia(t),t.stunFrames--,t.stunFrames<=0&&(t.state="idle",t.stateFrame=0,t.vx=0,t.vz=0);return}if(t.state==="knockdown"){t.x+=t.vx*re,t.z+=t.vz*re,Ia(t),(t.y>0||t.vy>0)&&(t.vy+=Ca*re,t.y+=t.vy*re,t.y<=0&&t.vy<=0&&(t.y=0,t.vy=0,this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)?this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!0}):this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!1}))),t.downHitReactFrames>0&&t.downHitReactFrames--;const c=this.autoTestLongDown&&t.slot===1,p=!c&&(i.pPressed||i.kPressed||i.gPressed);c||(i.kPressed?(t.getupMashCount++,t.getupMashCount>=3&&(t.queuedGetup=i.down?"lowKick":"midKick")):i.gPressed||i.up?t.queuedGetup||(t.queuedGetup=t.z>=0?"rollLeft":"rollRight"):i.dashFwdPressed||i.forward?t.queuedGetup||(t.queuedGetup="rollFwd"):(i.backstepPressed||i.back)&&(t.queuedGetup||(t.queuedGetup="rollBack")),p&&(t.stateFrame+=2));const h=t.postThrowDown||t.airLandBounce,g=c?240:h?76:96,v=h?44:60,m=!c&&(t.queuedGetup==="rollFwd"||t.queuedGetup==="rollBack"||t.queuedGetup==="rollLeft"||t.queuedGetup==="rollRight")&&t.stateFrame>=v&&(i.gPressed||i.dashFwdPressed||i.backstepPressed),f=!c&&(t.queuedGetup==="midKick"||t.queuedGetup==="lowKick")&&t.getupMashCount>=3&&t.stateFrame>=v&&(i.kPressed||i.pPressed);if(t.downHitReactFrames===0&&(m||f||t.stateFrame>=g)){const x=t.queuedGetup??"normal";t.state="getup",t.stateFrame=0,t.getupKind=x,t.getupHasHit=!1,t.queuedGetup=null,t.getupMashCount=0,t.postThrowDown=!1,t.airLandBounce=!1,t.downHitReactFrames=0,t.y=0,t.vy=0,t.vx=0,t.vz=0,t.invulnFrames=0,x==="rollFwd"?(t.lastMoveLabel="Wake-Up Forward Roll (B1#136)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):x==="rollBack"?(t.lastMoveLabel="Wake-Up Back Roll (B1#128)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):x==="rollLeft"||x==="rollRight"?(t.lastMoveLabel=x==="rollLeft"?"Wake-Up Left Roll (B1#93)":"Wake-Up Right Roll (B1#92)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):x==="midKick"?t.lastMoveLabel="Wake-Up Mid Kick (B1#119)":x==="lowKick"&&(t.lastMoveLabel="Wake-Up Low Sweep (B1#115)")}return}if(t.state==="getup"){const c=t.getupKind??"normal",p=Yv[c];if((c==="midKick"||c==="lowKick")&&(t.stateFrame===26&&this.sfxQueue.push({kind:"whoosh",whooshTier:"heavy"}),!t.getupHasHit&&t.stateFrame>=36&&t.stateFrame<=(c==="midKick"?42:40))){const g=e.x-t.x,v=e.z-t.z,m=Math.hypot(g,v),f=m>.01?(g*Math.sin(t.facingYaw)+v*Math.cos(t.facingYaw))/m:1;if(e.invulnFrames<=0&&e.state!=="knockdown"&&e.state!=="ko"&&e.state!=="ringout"&&e.y<(c==="lowKick"?.35:1)&&m<=1.25&&f>=.1){t.getupHasHit=!0;const M=Math.sin(t.facingYaw),_=Math.cos(t.facingYaw);if(e.y<=.05&&(c==="midKick"&&e.state==="guard_high"||c==="lowKick"&&e.state==="guard_low")){const S=Math.sqrt(.5333328)*.3,P=1+.6*(ja(e.fighterId)*.0166667-1),b=Math.sqrt(2*S/(60*P))*30;e.vx=M*b,e.vz=_*b,e.stunFrames=(Math.floor(16/3)+3)*2,e.guardBlockClipId=c==="lowKick"?175:173,e.guardBlockTotal=20,e.guardBlockFrames=20,this.tickContactKind="guard",this.sfxQueue.push({kind:"guard"})}else{const S=e.state==="attack",k=S?22:16;e.hp=Math.max(0,e.hp-k),this.cameraShake=Math.max(this.cameraShake,.065),e.hp<=0?(e.state="juggle",e.stateFrame=0,e.vx=M*2.8,e.vz=_*2.8,e.vy=3.8,S&&this.sfxQueue.push({kind:"hitCounter"}),this.triggerKo(t,e)):(this.sfxQueue.push({kind:S?"hitCounter":"hitHeavy"}),c==="lowKick"||S?(e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.vx=M*1.9,e.vz=_*1.9):(e.state="hitstun",e.stateFrame=0,e.stunFrames=18,e.hitstunLow=!1,e.vx=M*2.4,e.vz=_*2.4))}}}if(c==="rollFwd"||c==="rollBack"||c==="rollLeft"||c==="rollRight"){const g=Math.cos(t.facingYaw),v=Math.sin(t.facingYaw),m=c==="rollLeft"?1.18:c==="rollRight"?-1.19:0,f=c==="rollFwd"?2.05:c==="rollBack"?-1.08:.38,x=m/p,M=f/p;let _=-x*g+M*v,T=x*v+M*g;if(c==="rollFwd"&&Math.abs(e.y-t.y)<.95){const S=t.x+_,k=t.z+T,P=Math.hypot(e.x-t.x,e.z-t.z),b=Math.hypot(e.x-S,e.z-k);b<nd&&b<P&&(_=0,T=0)}if(t.x+=_,t.z+=T,!this.ringOutEnabled){const S=this.ringHalfExtent-.12;t.x=Math.max(-S,Math.min(S,t.x)),t.z=Math.max(-S,Math.min(S,t.z))}}t.stateFrame>=p&&(t.state="idle",t.stateFrame=0,t.getupKind="normal",t.getupHasHit=!1,t.vx=0,t.vz=0);return}if(t.state==="dash_fwd"){if(t.x+=t.vx*re,t.z+=t.vz*re,t.vx*=.92,t.vz*=.92,i.throwPressed){const c=this.resolveThrowMove(t.fighterId,t.slot,i,!1);if(c&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,c);return}}if(i.pkPressed){this.startAttack(t,"sigPK");return}if(i.kgPressed){this.startAttack(t,"sigKG");return}if(i.pPressed){this.startAttack(t,"dashP");return}if(i.kPressed){this.startAttack(t,"dashK");return}t.stateFrame>=14&&(t.state="idle",t.stateFrame=0);return}if(t.state==="backstep"){t.x+=t.vx*re,t.z+=t.vz*re,t.vx*=.9,t.vz*=.9,t.stateFrame>=20&&(t.state="idle",t.stateFrame=0);return}if(t.state==="attack"&&t.moveId){t.moveFrame++;const c=Xe[t.moveId],p=Ln(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,p),t.moveId==="p1"||t.moveId==="fp"||t.moveId==="bp"||t.moveId==="cp"||t.moveId==="dfP"||t.moveId==="k"||t.moveId==="fk"||t.moveId==="bk"||t.moveId==="ck"||t.moveId==="dfK"){const f=t.moveFrame<=6?this.resolveThrowMove(t.fighterId,t.slot,i,!0):null;if(f&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,f);return}if(t.moveFrame<=4&&(i.pkPressed||i.p&&i.k)){this.startAttack(t,"sigPK");return}if(t.moveFrame<=4&&(i.kgPressed||i.k&&i.g)){this.startAttack(t,i.down&&$o(t.fighterId)?"lowKG":"sigKG");return}}const g=Math.max(1,p.chain60-6),v=Math.min(p.total60-2,p.chain60+8);if(t.moveFrame>=g&&t.moveFrame<=v){if(i.pPressed){const f=cs(t.fighterId,t.moveId,"p",{down:i.down,back:i.back,up:i.up});f&&(t.bufferedChain=f)}else if(i.kPressed){const f=cs(t.fighterId,t.moveId,"k",{down:i.down,back:i.back,up:i.up});f&&(t.bufferedChain=f)}}if(t.bufferedChain&&t.moveFrame>=p.chain60){const f=t.bufferedChain;this.startAttack(t,f);return}t.moveId==="pounce"?(t.moveFrame<=t.pounceHitFrame60?(t.x+=t.pounceStepX,t.z+=t.pounceStepZ):(t.pounceStepX=0,t.pounceStepZ=0),t.vx=0,t.vz=0):this.applyAttackRootAdvance(t,c,p,a,r,1);const m=t.moveId==="pounce"&&t.pounceIsHigh&&t.pounceLandedAtFrame>0?Math.max(0,t.pounceLandedAtFrame-p.startup60):0;if(t.moveFrame>=p.total60+m){const f=t.moveId;(u=Qr(t.fighterId,f))!=null&&u.endsGrounded?(t.state="getup",t.getupKind="normal",t.moveId=null,t.stateFrame=0,t.vx=0,t.vz=0):(t.state="idle",t.moveId=null,t.stateFrame=0)}return}const o=i.throwPressed||i.pPressed&&i.g||i.gPressed&&i.p,l=this.resolveThrowMove(t.fighterId,t.slot,i,!1);if(l){if(this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,l);return}t.vx=0,t.vz=0,t.state=i.g?i.down?"guard_low":"guard_high":"idle";return}if(o){t.vx=0,t.vz=0,t.state=i.g?i.down?"guard_low":"guard_high":"idle";return}if(this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken){const c=Math.hypot(e.x-t.x,e.z-t.z);if(i.pPressed&&i.up&&c<4.8){this.startPounceAttack(t,e,0);return}if(vl(t.fighterId)&&(e.state==="knockdown"||e.state==="getup"&&(e.getupKind??"normal")==="normal"&&e.stateFrame<40)&&i.pPressed&&!i.g&&(i.down||c<1.38)){this.startAttack(t,"lowDown");return}}if(i.pkPressed||i.pPressed&&i.k||i.kPressed&&i.p){const c=t.fighterId.replace(/-2p$/,"");if((c.startsWith("akira")?"akira":c)==="akira"&&i.forward&&this.recentBackFrames[t.slot]>0){this.recentBackFrames[t.slot]=0,this.startAttack(t,"bp");return}this.startAttack(t,"sigPK");return}if(i.kgPressed||i.kPressed&&i.g||i.gPressed&&i.k){this.startAttack(t,i.down&&$o(t.fighterId)?"lowKG":"sigKG");return}if(i.pPressed){const c=t.fighterId.replace(/-2p$/,""),p=c.startsWith("akira")?"akira":c;i.down&&i.forward?this.startAttack(t,"dfP"):p==="akira"&&i.forward&&this.recentDownFrames[t.slot]>0?(this.recentDownFrames[t.slot]=0,this.startAttack(t,"dfP")):i.down?this.startAttack(t,"cp"):i.forward?this.startAttack(t,"fp"):i.back?this.startAttack(t,"bp"):this.startAttack(t,"p1");return}if(i.kPressed){i.up&&i.back&&rr(t.fighterId)?this.startAttack(t,"somersault"):i.up&&!i.forward&&!i.back&&La(t.fighterId).hasUpKCmd36?this.startAttack(t,"sigKG"):i.down&&i.forward?this.startAttack(t,"dfK"):i.down?this.startAttack(t,"ck"):i.forward?this.startAttack(t,"fk"):i.back?this.startAttack(t,"bk"):this.startAttack(t,"k");return}if(i.g){t.vx=0,t.vz=0,t.state=i.down?"guard_low":"guard_high";return}if(i.up){t.state="jump",t.stateFrame=0,t.jumpDur60=0,t.vy=zv;const c=i.forward?2.85:i.back?-2.25:0;t.vx=a*c,t.vz=r*c,this.sfxQueue.push({kind:"whoosh"});return}if(i.dashFwdPressed){t.state="dash_fwd",t.stateFrame=0,t.vx=a*Jc,t.vz=r*Jc;return}if(i.backstepPressed){t.state="backstep",t.stateFrame=0,t.vx=-a*td,t.vz=-r*td;return}if(i.down){t.vx=0,t.vz=0,t.state="crouch";return}if(i.forward){const[c]=ed(t.fighterId);t.state="walk_fwd",t.vx=a*c,t.vz=r*c,t.x+=t.vx*re,t.z+=t.vz*re;return}if(i.back){const[,c]=ed(t.fighterId);t.state="walk_back",t.vx=-a*c,t.vz=-r*c,t.x+=t.vx*re,t.z+=t.vz*re;return}t.vx=0,t.vz=0,t.state!=="idle"&&(t.state="idle",t.stateFrame=0)}stepFighterPhysicsOnly(t){if(t.stateFrame++,t.state==="attack"&&t.moveId){t.moveFrame++;const e=Xe[t.moveId],i=Ln(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,i),t.moveId!=="pounce"&&t.y<=.01){const a=Math.sin(t.facingYaw),r=Math.cos(t.facingYaw);if(this.applyAttackRootAdvance(t,e,i,a,r,.45),!this.ringOutEnabled){const o=this.ringHalfExtent-.16;t.x=Math.max(-o,Math.min(o,t.x)),t.z=Math.max(-o,Math.min(o,t.z))}}const n=t.moveId==="pounce"&&t.pounceIsHigh&&t.pounceLandedAtFrame>0?Math.max(0,t.pounceLandedAtFrame-i.startup60):0;t.moveFrame>=i.total60+n&&(t.state=t.y>.01?"jump":"idle",t.moveId=null,t.stateFrame=0)}else(t.state==="dash_fwd"&&t.stateFrame>=14||t.state==="backstep"&&t.stateFrame>=15||t.state==="getup"&&t.stateFrame>=22)&&(t.state="idle",t.stateFrame=0);if(t.state==="ringout"){if(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"){t.vx=0,t.vz=0,t.y=0,t.vy=0;return}t.vy+=Ca*1.15*re,t.vx*=.985,t.vz*=.985,t.x+=t.vx*re,t.y+=t.vy*re,t.z+=t.vz*re;const e=this.ringHalfExtent+.95;if(Math.abs(t.x)>=Math.abs(t.z)){const i=Math.sign(t.x)||1;Math.abs(t.x)<e&&t.y<.05&&(t.x+=i*4.2*re,Math.abs(t.x)>e&&(t.x=i*e))}else{const i=Math.sign(t.z)||1;Math.abs(t.z)<e&&t.y<.05&&(t.z+=i*4.2*re,Math.abs(t.z)>e&&(t.z=i*e))}t.y<=Da&&(t.y=Da,Math.abs(t.vy)>1.8?(t.vy=-t.vy*.34,t.vx*=.48,t.vz*=.48,this.cameraShake=Math.max(this.cameraShake,.055),this.sfxQueue.push({kind:"matLand"})):(t.vy=0,t.vx*=.72,t.vz*=.72));return}if(t.y>0||t.vy!==0){t.vy+=Ca*re,t.x+=t.vx*re,t.y+=t.vy*re,t.z+=t.vz*re;const i=this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)?Da:0;t.y<=i&&(t.y=i,t.vy=0,t.vx*=.58,t.vz*=.58,t.hp<=0?(t.state="ko",t.stateFrame=0,t.postThrowDown=!1,t.airLandBounce=!0):t.state==="jump"&&(t.state="idle",t.stateFrame=0))}else t.x+=t.vx*re,t.z+=t.vz*re,Ia(t)}canThrowOpponent(t,e){return this.activeThrow||e.y>.25||e.state==="knockdown"||e.state==="ko"||e.state==="ringout"||e.state==="thrown"||e.state==="throw_exec"||e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck")?!1:Math.hypot(e.x-t.x,e.z-t.z)<=1.24}resolveThrowMove(t,e,i,n){const a=t.replace(/-2p$/,""),r=a.startsWith("akira")?"akira":a,o=this.recentBackFrames[e]>0,l=this.recentDownFrames[e]>0;return!n&&(r==="wolf"||r==="dural")&&i.pPressed&&i.forward&&o&&l&&Ns(r,"throwBF")?(this.recentBackFrames[e]=0,this.recentDownFrames[e]=0,"throwBF"):!n&&(r==="jeffry"||r==="dural")&&i.down&&i.forward&&(i.pkPressed||i.pPressed&&i.k||i.kPressed&&i.p)&&Ns(r,"throwBF")?"throwBF":(n?i.throwPressed||i.p&&i.g:i.throwPressed||i.pPressed&&i.g||i.gPressed&&i.p)?i.forward&&o&&Ns(r,"throwBF")?(this.recentBackFrames[e]=0,"throwBF"):i.forward?Ns(r,"throwF")?"throwF":"throw":i.back?Ns(r,"throwB")?"throwB":"throw":r==="akira"?null:"throw":null}getMoveWhooshTier(t){switch(t){case"p1":case"p2":case"cp":case"jp":return"light";case"pppk":case"pppkLow":case"ppbpK":case"ppk":case"kk":case"bk":case"bp":case"dfP":case"dfK":case"dashP":case"dashK":case"sigPK":case"sigKG":case"somersault":case"pounce":return"heavy";default:return"medium"}}getV60MoveVoiceRow(t,e){var a;const i=t.replace(/-2p$/,""),n=i.startsWith("akira")?"akira":i;return(a=ei.V60_MOVE_VOICE_ROW[n])==null?void 0:a[e]}getV60HitSfxIdx(t,e){var a;const i=t.replace(/-2p$/,""),n=i.startsWith("akira")?"akira":i;return((a=ei.V60_MOVE_HIT_SFX_IDX[n])==null?void 0:a[e])??0}emitMoveWhooshIfDue(t,e){if(t.moveWhooshPlayed||!t.moveId)return;if(t.moveId==="throw"||t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"){if(t.moveFrame<4)return}else{const n=Math.max(1,e.startup60-5);if(t.moveFrame<n)return}t.moveWhooshPlayed=!0;const i=this.getV60MoveVoiceRow(t.fighterId,t.moveId);this.sfxQueue.push({kind:"whoosh",whooshTier:this.getMoveWhooshTier(t.moveId),fighterId:i!==void 0?t.fighterId:void 0,voiceRow:i})}sampleClipRootXZ(t,e){const i=t.frameCount;if(i<=1)return[t.channels[0]??0,t.channels[2*i]??0];const n=Math.max(0,Math.min(i-1.0001,e)),a=Math.floor(n),r=Math.min(i-1,a+1),o=n-a,l=t.channels[a]+(t.channels[r]-t.channels[a])*o,d=2*i,u=t.channels[d+a]+(t.channels[d+r]-t.channels[d+a])*o;return[l,u]}sampleClipRootXYZ(t,e){const i=t.frameCount;if(i<=1)return[t.channels[0]??0,t.channels[i]??0,t.channels[2*i]??0];const n=Math.max(0,Math.min(i-1.0001,e)),a=Math.floor(n),r=Math.min(i-1,a+1),o=n-a,l=t.channels[a]+(t.channels[r]-t.channels[a])*o,d=t.channels[i+a]+(t.channels[i+r]-t.channels[i+a])*o,u=2*i,c=t.channels[u+a]+(t.channels[u+r]-t.channels[u+a])*o;return[l,d,c]}applyAttackRootAdvance(t,e,i,n,a,r){if(t.attackUseRomRoot&&this.motionCatalog&&t.moveId){const o=Xc(this.motionCatalog,t.fighterId,t.moveId,!!t.p1IsFar);if(o){const[l,d]=this.sampleClipRootXZ(o,t.moveFrame*.5),u=l-(t.attackPrevRootX??l),c=d-(t.attackPrevRootZ??d);t.attackPrevRootX=l,t.attackPrevRootZ=d;const p=Math.cos(t.facingYaw),h=Math.sin(t.facingYaw);t.x+=-u*p+c*h,t.z+=u*h+c*p;return}}if(t.moveFrame<=i.activeEnd60&&e.lungeSpeed>0){const o=e.lungeSpeed*r*(1-t.moveFrame/(i.activeEnd60+4));t.x+=n*o*re,t.z+=a*o*re}}startAttack(t,e){const i=t.state==="attack"?t.moveId:null,n=!!t.p1IsFar,a=t.attackPrevRootX??0,r=t.attackPrevRootZ??0;t.state="attack",t.stateFrame=0,t.moveId=e,t.moveFrame=0,t.moveHasHit=!1,t.moveWhooshPlayed=!1,t.moveHitCount=0,t.guardBlockFrames=0,t.bufferedChain=null,t.lastMoveLabel=Jd(t.fighterId,e);const o=t.slot===0?this.p2:this.p1;if(t.p1IsFar=e==="p1"&&Math.hypot(o.x-t.x,o.z-t.z)>1.5,t.attackUseRomRoot=!1,t.attackPrevRootX=0,t.attackPrevRootZ=0,this.motionCatalog&&e!=="pounce"&&e!=="jp"&&e!=="jk"){const l=Xc(this.motionCatalog,t.fighterId,e,t.p1IsFar);if(l&&l.frameCount>1){const d=l.frameCount,u=2*d,c=l.channels[u];let p=c;for(let h=1;h<d;h++){const g=l.channels[u+h];g>p&&(p=g)}(p-c>=.025||e==="somersault")&&(t.attackUseRomRoot=!0,(e==="p2"&&i==="p1"&&!n||e==="p3"&&i==="p2")&&c>r?(t.attackPrevRootX=a,t.attackPrevRootZ=r):(t.attackPrevRootX=l.channels[0],t.attackPrevRootZ=c))}}}startPounceAttack(t,e,i=0){this.startAttack(t,"pounce");const n=Ln(t.fighterId,"pounce"),a=i>.04;t.pounceIsHigh=a,t.pounceLandedAtFrame=0;const r=e.x-t.x,o=e.z-t.z,l=Math.hypot(r,o),d=l>.001?r/l:Math.sin(t.facingYaw),u=l>.001?o/l:Math.cos(t.facingYaw),c=e.x-d*.45,p=e.z-u*.45,h=c-t.x,g=p-t.z,v=ei.V60_POUNCE_208_278[t.fighterId];if(a&&v){const f=v.highG669*9.80001,x=v.high170A+2,M=x/30,_=x*2;t.y=i,t.vy=.5*f*M+(0-i)/M,t.pounceGravity=-f,t.pounceHitFrame60=_,t.pounceStepX=h/_,t.pounceStepZ=g/_}else{const m=v?v.shortHit30*2:n.startup60,f=Math.max(1,Math.max(n.startup60,m)-t.moveFrame+1);t.pounceHitFrame60=Math.max(n.startup60,m),t.pounceStepX=h/f,t.pounceStepZ=g/f,t.y=0,t.vy=0,t.pounceGravity=0}t.vx=0,t.vz=0,t.lastMoveLabel=a?"大ジャンプダウン攻撃 (↑+P)":"ダウン攻撃 (↑+P)",l>.15&&(t.facingYaw=Math.atan2(r,o))}resolveBodyCollision(t=null,e=null){if(this.activeThrow||this.p1.state==="ringout"||this.p2.state==="ringout"||this.p1.state==="throw_exec"||this.p2.state==="throw_exec"||this.p1.state==="thrown"||this.p2.state==="thrown"||this.p1.state==="attack"&&this.p1.moveId==="pounce"||this.p2.state==="attack"&&this.p2.moveId==="pounce"||Math.abs(this.p1.y-this.p2.y)>.65)return;const i=this.p2.x-this.p1.x,n=this.p2.z-this.p1.z,a=Math.hypot(i,n),r=a>.001?i/a:Math.sin(this.p1.facingYaw),o=a>.001?n/a:Math.cos(this.p1.facingYaw),l=this.p1.state==="knockdown"||this.p1.state==="getup"||this.p1.state==="ko",d=this.p2.state==="knockdown"||this.p2.state==="getup"||this.p2.state==="ko",u=this.p1.state==="attack",c=this.p2.state==="attack",p=this.p1.state==="crouch"||this.p2.state==="crouch"||this.p1.state==="guard_low"||this.p2.state==="guard_low";let h=0;if(t&&e&&!l&&!d&&a<1.8){const g=u&&this.tickContactKind!=="guard"&&this.p1.moveId!==null&&(Xe[this.p1.moveId].activeLimb==="wristL"||Xe[this.p1.moveId].activeLimb==="wristR"),v=u&&this.tickContactKind!=="guard"&&this.p1.moveId!==null&&(Xe[this.p1.moveId].activeLimb==="ankleL"||Xe[this.p1.moveId].activeLimb==="ankleR"),m=c&&this.tickContactKind!=="guard"&&this.p2.moveId!==null&&(Xe[this.p2.moveId].activeLimb==="wristL"||Xe[this.p2.moveId].activeLimb==="wristR"),f=c&&this.tickContactKind!=="guard"&&this.p2.moveId!==null&&(Xe[this.p2.moveId].activeLimb==="ankleL"||Xe[this.p2.moveId].activeLimb==="ankleR");for(let _=0;_<30;_++){const[T,S,k,P,,b]=ds[_],y=b==="arm"&&g||b==="leg"&&v;ad[_]=y?1:0,y||(Ye.set(S,k,P).applyMatrix4(t.joints[T].matrixWorld),hs[_*3]=Ye.x,hs[_*3+1]=Ye.y,hs[_*3+2]=Ye.z);const R=b==="arm"&&m||b==="leg"&&f;rd[_]=R?1:0,R||(Ye.set(S,k,P).applyMatrix4(e.joints[T].matrixWorld),wi[_*3]=Ye.x,wi[_*3+1]=Ye.y,wi[_*3+2]=Ye.z)}let x=0;for(let _=0;_<30;_++){if(ad[_])continue;const T=hs[_*3],S=hs[_*3+1],k=hs[_*3+2],P=ds[_][4];for(let b=0;b<30;b++){if(rd[b])continue;const y=wi[b*3],R=wi[b*3+1],B=wi[b*3+2],D=P+ds[b][4],H=T-y,Y=S-R,O=k-B,V=H*H+Y*Y+O*O;if(V<D*D){const z=D-Math.sqrt(V);z>x&&(x=z)}}}const M=this.tickContactKind==="hit"?.5:1;h=Math.max(Math.max(0,.2-a),x*M)}else h=Math.max(0,(l||d?.62:p?Wv:nd)-a);if(!(h<=5e-4))if(d&&!l)this.p1.x-=r*h,this.p1.z-=o*h;else if(l&&!d)this.p2.x+=r*h,this.p2.z+=o*h;else if(u!==c)u?(this.p2.x+=r*h,this.p2.z+=o*h):(this.p1.x-=r*h,this.p1.z-=o*h);else{const g=h*.5;this.p1.x-=r*g,this.p1.z-=o*g,this.p2.x+=r*g,this.p2.z+=o*g}}checkRingOut(){const t=this.ringHalfExtent;if(!this.ringOutEnabled){for(const e of[this.p1,this.p2])e.x=Math.max(-t,Math.min(t,e.x)),e.z=Math.max(-t,Math.min(t,e.z));return}for(const[e,i]of[[this.p1,this.p2],[this.p2,this.p1]]){const n=e.state==="knockdown"||e.state==="ko",a=n?t-.14:t;if(Math.abs(e.x)>a||Math.abs(e.z)>a){const r=!n&&(e.y>.08||e.vy>.5||e.state==="attack"||e.state==="juggle"||e.state==="jump"||e.state==="getup"||e.state==="throw_exec"||e.state==="thrown"),o=Math.max(Math.abs(e.x),Math.abs(e.z))>t+.22;e.state="ringout",e.stateFrame=0;const l=Math.abs(e.x)>=Math.abs(e.z)?Math.sign(e.x):0,d=Math.abs(e.z)>Math.abs(e.x)?Math.sign(e.z):0,u=Math.abs(e.x)>a?Math.sign(e.x):Math.sign(e.vx),c=Math.abs(e.z)>a?Math.sign(e.z):Math.sign(e.vz),p=u*Math.sin(e.facingYaw)+c*Math.cos(e.facingYaw);if(r||o){e.ringoutKind="air";const h=l,g=d;h!==0&&Math.abs(e.x)<t+.45&&(e.x=h*(t+.45)),g!==0&&Math.abs(e.z)<t+.45&&(e.z=g*(t+.45)),e.vx=h!==0?h*Math.max(2.6,Math.abs(e.vx)):e.vx*.7,e.vz=g!==0?g*Math.max(2.6,Math.abs(e.vz)):e.vz*.7,e.y>=-.02&&e.vy>=0&&(e.vy=Math.min(e.vy,.4))}else if(n){e.ringoutKind=p>=0?"downFwd":"downBack";const h=Math.atan2(l,d);e.facingYaw=e.ringoutKind==="downFwd"?h:h+Math.PI,l!==0&&(e.x=l*(t-.02)),d!==0&&(e.z=d*(t-.02)),e.vx=0,e.vz=0,e.y=0,e.vy=0}else{e.ringoutKind=p>=0?"fwd":"back";const h=Math.atan2(l,d);e.facingYaw=e.ringoutKind==="fwd"?h:h+Math.PI,e.vx=0,e.vz=0,e.y=0,e.vy=0}i.wins++,this.roundWinnerSlot=i.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ringout",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.bannerTitle="RING OUT!",this.bannerSub=`${i.name} TAKES ROUND ${this.roundNumber}`,this.cameraShake=0,this.sfxQueue.push({kind:"ringOut"});return}}}checkAttackHit(t,e,i,n){var Wt;if(t.state!=="attack"||!t.moveId||t.moveHasHit)return;const a=this.phase==="round_end"&&this.roundEndCause==="ko"&&e.state==="ko";if(e.invulnFrames>0||e.state==="ringout"||e.state==="ko"&&!a)return;const r=Xe[t.moveId],o=Ln(t.fighterId,t.moveId),l=r.isPounce&&t.pounceIsHigh?t.pounceLandedAtFrame>0?t.pounceLandedAtFrame:t.pounceHitFrame60:0,d=l>0?Math.max(8,l-3):o.startup60,u=l>0?Math.max(o.activeEnd60,l+18):r.isPounce?Math.max(o.activeEnd60,o.startup60+14):o.activeEnd60;if(t.moveFrame<d||t.moveFrame>=u)return;if(r.hitsDowned&&(e.state==="knockdown"||a||r.isPounce&&e.state==="getup"||e.state==="getup"&&(e.getupKind??"normal")==="normal"&&e.stateFrame<40||e.state==="juggle"&&e.y<.35)){if(!r.hitsDowned||r.isPounce&&t.pounceIsHigh&&t.y>.45)return;const ct=t.fighterId.startsWith("akira")&&(t.moveId==="lowDown"||t.moveId==="pounce"),mt=ct?2:1;if(t.moveHitCount>=mt||!a&&(!ct&&e.downHitTaken||ct&&t.moveHitCount===0&&e.downHitTaken))return;if(ct){const gt=t.moveId==="lowDown"?17:l>0?l:40,et=t.moveId==="lowDown"?29:l>0?l+10:50;if(t.moveHitCount===0&&t.moveFrame<gt||t.moveHitCount===1&&t.moveFrame<et)return}let lt=!1;if(i&&n){n.joints.torso.getWorldPosition(zs),n.joints.pelvis.getWorldPosition(Hs),n.joints.head.getWorldPosition(Gs);const gt=r.isPounce?["ankleL","ankleR","wristL","wristR","pelvis"]:["wristR","wristL","ankleR","ankleL"],et=r.isPounce?.78:.72;let vt=1/0;for(const kt of gt){i.joints[kt].getWorldPosition(Je);const wt=Math.min(Je.distanceTo(zs),Je.distanceTo(Hs),Je.distanceTo(Gs));if(wt<vt&&(vt=wt,Fi.copy(Je)),wt<=et){lt=!0;break}}if(!lt&&r.isPounce){n.joints.kneeL.getWorldPosition(us);for(const kt of["ankleL","ankleR","wristR"])if(i.joints[kt].getWorldPosition(Je),Je.distanceTo(us)<=.68){lt=!0,Fi.copy(Je);break}}}else{const gt=e.x-t.x,et=e.z-t.z,vt=Math.hypot(gt,et),kt=vt>.01?(gt*Math.sin(t.facingYaw)+et*Math.cos(t.facingYaw))/vt:1,wt=r.isPounce?1.05:.96;vt<=wt&&(vt<.5||kt>=.15)&&(lt=!0,Fi.set(e.x,.25,e.z))}if(!lt)return;if(!a&&(e.state==="juggle"||e.state==="getup")&&(e.state="knockdown",e.stateFrame=18,e.getupKind="normal",e.getupHasHit=!1,e.queuedGetup=null,e.getupMashCount=0,e.invulnFrames=0,e.y=0,e.vy=0,e.juggleCount=0),t.moveHitCount++,t.moveHitCount>=mt)t.moveHasHit=!0;else if(ct&&!a){const gt=this.autoTestLongDown&&e.slot===1?240:e.postThrowDown?42:56;e.stateFrame=Math.min(e.stateFrame,gt-22)}if(!a){e.downHitTaken=!0;const gt=this.autoTestLongDown&&e.slot===1?182:18;e.stateFrame=Math.min(e.stateFrame,gt)}const Ut=e.x-t.x,dt=e.z-t.z,A=Math.hypot(Ut,dt),w=A>.001?Ut/A:Math.sin(t.facingYaw),G=A>.001?dt/A:Math.cos(t.facingYaw);e.vy=0,e.y=0,e.vx=w*(r.isPounce?1.1:.7),e.vz=G*(r.isPounce?1.1:.7),e.downHitReactFrames=26,e.airLandBounce=!0,e.postThrowDown=!1,this.sparkQueue.push({x:e.x,y:.25,z:e.z,kind:"heavy"});const $=r.isPounce?ei.V60_POUNCE_208_278[t.fighterId]:void 0,tt=Qr(t.fighterId,t.moveId),Z=$?t.pounceIsHigh?$.highDmg:$.shortDmg:tt?tt.romDamage:null,_t=Z!==null?Math.max(1,Math.round(Z*(e.maxHp/160))):r.damage,xt=ct?t.moveHitCount===1?Math.round(_t*.55):Math.max(6,_t-Math.round(_t*.55)+4):_t;a||(e.hp=Math.max(0,e.hp-xt)),t.comboCount++,t.comboTimer=55;const pt=ct&&t.moveHitCount===2?"2 HIT DOWN ATTACK!":"DOWN ATTACK!";t.slot===0?(this.calloutP1=pt,this.calloutTimerP1=55):(this.calloutP2=pt,this.calloutTimerP2=55),this.hitstopFrames=0,this.cameraShake=.12,!a&&e.hp<=0?this.triggerKo(t,e):this.sfxQueue.push({kind:"hitHeavy"});return}if(!(r.hitsDowned&&!r.isPounce)){if(r.isPounce)return}if(r.isThrow){if(this.activeThrow||e.y>.25||e.state==="thrown"||e.state==="throw_exec"||Math.hypot(e.x-t.x,e.z-t.z)>1.24)return;const mt=t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"?t.moveId:"throw";t.moveHasHit=!0,this.startSynchronizedThrow(t,e,mt);return}const p=Qr(t.fighterId,t.moveId),h=p&&p.hitLevel!=="throw"&&p.hitLevel!=="down"?p.hitLevel:r.hitLevel;let g=p?p.romDamage:null;if(t.moveId==="jk"){const ct=La(t.fighterId);g=t.jumpAttackKind==="short"?ct.shortDmg:t.jumpAttackKind==="shortBack"?ct.shortBackDmg:t.jumpAttackKind==="highFwd"?ct.highFwdDmg:t.jumpAttackKind==="highBack"?ct.highBackDmg:t.jumpAttackKind==="highMid"||t.jumpAttackKind==="highLow"?30:ct.highDmg}const v=g!==null?Math.max(1,Math.round(g*(e.maxHp/160))):r.damage,m=e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck");if(h==="high"&&m&&e.y<=.05)return;if(!(t.moveId==="bk"||t.moveId==="pppk"||t.moveId==="pppkLow"||t.moveId==="dfK"||t.moveId==="lowKG"||t.moveId==="somersault")){const ct=e.x-t.x,mt=e.z-t.z,lt=Math.hypot(ct,mt);if(lt>.25&&(ct*Math.sin(t.facingYaw)+mt*Math.cos(t.facingYaw))/lt<-.15)return}if(n)n.joints.head.getWorldPosition(Gs),n.joints.torso.getWorldPosition(zs),n.joints.pelvis.getWorldPosition(Hs);else{const ct=m?-.42:0;Gs.set(e.x,e.y+1.55+ct,e.z),zs.set(e.x,e.y+1.15+ct,e.z),Hs.set(e.x,e.y+.78+ct*.6,e.z)}const x=(ct,mt,lt)=>{const Ut=lt.x-mt.x,dt=lt.y-mt.y,A=lt.z-mt.z,w=Ut*Ut+dt*dt+A*A;if(w<1e-6)return ct.distanceTo(mt);const G=Math.max(0,Math.min(1,((ct.x-mt.x)*Ut+(ct.y-mt.y)*dt+(ct.z-mt.z)*A)/w)),$=mt.x+Ut*G,tt=mt.y+dt*G,Z=mt.z+A*G;return Math.hypot(ct.x-$,ct.y-tt,ct.z-Z)},M=Math.min(.11,r.hitRadius*.62),_=p&&p.romReachM>0?Math.min(.16,Math.max(.04,(p.romReachM-.6)*.14+.04)):Math.min(.07,r.reachOffset*.45),T=e.state==="guard_high",S=T?.23:.13,k=T?.27:.17,P=T?.23:.15;let b=!1;if(i&&n){const ct=p&&p.limb>0&&((Wt=Rn[p.limb])!=null&&Wt.length)?Rn[p.limb]:r.activeLimb==="wristR"?Rn[5]:r.activeLimb==="wristL"?Rn[6]:r.activeLimb==="ankleR"?Rn[9]:r.activeLimb==="ankleL"?Rn[10]:Rn[16];for(let dt=0;dt<30;dt++){const[A,w,G,$]=ds[dt];Ye.set(w,G,$).applyMatrix4(n.joints[A].matrixWorld),wi[dt*3]=Ye.x,wi[dt*3+1]=Ye.y,wi[dt*3+2]=Ye.z}const mt=e.state==="guard_high"||e.state==="guard_low",lt=mt?.035:0;let Ut=1/0;for(let dt=0;dt<ct.length;dt++){const A=ct[dt],[w,G,$,tt,Z]=ds[A];Ye.set(G,$,tt).applyMatrix4(i.joints[w].matrixWorld);const _t=Ye.x,xt=Ye.y,pt=Ye.z;for(let gt=0;gt<30;gt++){if(!mt&&(gt===5||gt===6||gt===7||gt===10||gt===11||gt===12)||!mt&&h==="high"&&gt>=14||!mt&&h==="mid"&&(gt>=17&&gt<=21||gt>=25))continue;const et=wi[gt*3],vt=wi[gt*3+1],kt=wi[gt*3+2],wt=Z+ds[gt][4]+lt,bt=_t-et,Gt=xt-vt,Nt=pt-kt,Zt=bt*bt+Gt*Gt+Nt*Nt;if(Zt<wt*wt){const F=Math.sqrt(Zt)-wt;F<Ut&&(Ut=F,Fi.set((_t+et)*.5,(xt+vt)*.5,(pt+kt)*.5)),b=!0}}if(b)break}}else{const ct=Math.sin(t.facingYaw),mt=Math.cos(t.facingYaw),lt=r.activeLimb==="ankleL"||r.activeLimb==="ankleR",Ut=p&&p.romReachM>0?p.romReachM:(lt?.88:.74)+_,dt=h==="low"?.35:h==="high"?1.38:1.05;us.set(t.x+ct*.15,t.y+dt,t.z+mt*.15),Je.set(t.x+ct*Ut,t.y+dt,t.z+mt*Ut),Fi.copy(Je);const A=x(Gs,us,Je)<M+S,w=x(zs,us,Je)<M+k,G=x(Hs,us,Je)<M+P,$=Math.hypot(Je.x-e.x,Je.z-e.z),tt=h==="low"&&e.y<.25&&$<M+.15;b=A||w||G||tt}if(!b)return;t.moveHasHit=!0;const y=e.y<=.05&&(e.state==="guard_high"&&(h==="high"||h==="mid")||e.state==="guard_low"&&h==="low"),R=Math.sin(t.facingYaw),B=Math.cos(t.facingYaw);if(y){const ct=p?p.limb!==5&&p.limb!==6:r.activeLimb==="ankleL"||r.activeLimb==="ankleR",mt=p&&p.reactIdx>0?Kv[p.reactIdx]:void 0,lt=e.state==="guard_low"?ct?175:176:v>=35?188:mt??(h==="high"?ct?166:170:173),Ut=lt===188?40:20;e.guardBlockClipId=lt,e.guardBlockTotal=Ut,e.guardBlockFrames=Ut;const dt=Math.sqrt(Math.max(1,v)*.0333333)*.3,w=1+.6*(ja(e.fighterId)*.0166667-1),G=Math.sqrt(2*dt/(60*w))*30;e.vx=R*G,e.vz=B*G,e.stunFrames=(Math.floor(v/3)+3)*2,this.tickContactKind="guard",this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,v>=25?.045:.025),this.sparkQueue.push({x:Fi.x,y:Fi.y,z:Fi.z,kind:"guard"}),this.sfxQueue.push({kind:"guard"});return}this.tickContactKind="hit";const D=e.state==="attack"||e.state==="getup"&&(e.getupKind==="midKick"||e.getupKind==="lowKick"),H=e.state==="juggle",Y=!H&&(e.y>.12||e.state==="jump");let O=v;(D||Y)&&(O=Math.floor(O*3/2)),e.hp=Math.max(0,e.hp-O),t.comboCount++,t.comboTimer=55;const V=t.comboCount>=2?`${t.comboCount} HIT COMBO!`:D?"COUNTER HIT!":"";V&&(t.slot===0?(this.calloutP1=V,this.calloutTimerP1=54):(this.calloutP2=V,this.calloutTimerP2=54));const z=p?p.limb===5||p.limb===6:r.activeLimb==="wristL"||r.activeLimb==="wristR",nt=e.fighterId.startsWith("dural"),X=this.getV60HitSfxIdx(t.fighterId,t.moveId),q=r.sfxHeavy||D||O>=20;this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,q?.085:.035),this.sparkQueue.push({x:Fi.x,y:Fi.y,z:Fi.z,kind:q?"heavy":"hit"});const ot={damage:O,isKick:!z,defenderIsDural:nt,hitSfxIdx:X},K=1+.6*(ja(e.fighterId)*.0166667-1);let J=Math.sqrt(Math.max(1,O)*.0333333)*.3;const at=sd[(p==null?void 0:p.kbIdx)??0]??sd[0];let st=at[0],Et=J*at[1];t.fighterId.startsWith("akira")&&(st+=1536,Et*=1.2),D&&(st+=3584,Et*=1.2),st>13824&&(st=13824);const Ct=Math.sqrt(2*Et/(60*K))*30,Dt=st/65536*Math.PI*2,Ot=Ct*Math.sin(Dt),Tt=Ct*Math.cos(Dt);if(a){e.state="juggle",e.stateFrame=0,e.vx=R*Math.min(2.2,Tt),e.vz=B*Math.min(2.2,Tt),e.vy=Math.max(2.2,Ot),this.sfxQueue.push({kind:q?"hitHeavy":"hitLight",...ot});return}if(e.hp<=0){this.hitstopFrames=0,e.state="juggle",e.stateFrame=0,e.vx=R*Tt,e.vz=B*Tt,e.vy=Math.max(2.4,Ot),this.dropHeadgearOnKnockdown(e,R*2,3.6,B*2),D&&this.sfxQueue.push({kind:"hitCounter",...ot}),this.triggerKo(t,e);return}this.sfxQueue.push({kind:D?"hitCounter":q?"hitHeavy":"hitLight",...ot});const Yt=H||Y||((p==null?void 0:p.kdE)??!1)||O>=30;if(Yt&&h==="low"&&!H&&!Y)e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.y=0,e.vy=0,e.vx=R*(Ct*.55),e.vz=B*(Ct*.55),this.dropHeadgearOnKnockdown(e,R*1.4,3.2,B*1.4);else if(Yt)e.state="juggle",e.stateFrame=0,e.juggleCount=H?e.juggleCount+1:1,e.vy=Math.max(1.8,Ot),e.vx=R*Tt,e.vz=B*Tt,e.y<.08&&(e.y=.08);else{const ct=Math.sqrt(2*J/(60*K))*30;e.state="hitstun",e.stateFrame=0,e.stunFrames=(Math.floor(O*4/10)+2)*2,e.hitstunLow=h==="low",e.vx=R*ct,e.vz=B*ct}}startSynchronizedThrow(t,e,i="throw"){const n=Qo(t.fighterId,i),a=n.meta,r=e.x-t.x,o=e.z-t.z,l=r*r+o*o>4e-4?Math.atan2(r,o):t.facingYaw;t.state="throw_exec",t.stateFrame=0,t.moveId=null,t.moveFrame=0,t.bufferedChain=null,t.activeThrowSlot=i,t.y=0,t.vx=0,t.vy=0,t.vz=0,t.facingYaw=l,t.comboCount=1,t.comboTimer=a.total30*2+20,e.state="thrown",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.bufferedChain=null,e.throwAttackerId=t.fighterId,e.activeThrowSlot=i,e.x=t.x,e.z=t.z,e.y=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=l,e.juggleCount=0;const d=t.fighterId.replace(/-2p$/,""),u=i==="throwBF"&&(d==="wolf"||d==="dural")?"GIANT SWING!":i==="throwBF"&&d==="jeffry"?"SPLASH MOUNTAIN!":i==="throwB"&&d==="kage"?"TENFOOT TOSS!":"THROW!";t.slot===0?(this.calloutP1=u,this.calloutTimerP1=72):(this.calloutP2=u,this.calloutTimerP2=72);const c=this.motionCatalog?n.atk.bank===1?this.motionCatalog.bank1.get(n.atk.id):this.motionCatalog.bank2.get(n.atk.id):void 0,p=this.motionCatalog?n.def.bank===1?this.motionCatalog.bank1.get(n.def.id):this.motionCatalog.bank2.get(n.def.id):void 0;this.activeThrow={attackerSlot:t.slot,defenderSlot:e.slot,attackerId:t.fighterId,throwSlot:i,originX:t.x,originZ:t.z,yaw:l,frame:0,duration60:Math.max(30,a.total30*2),slam60:Math.max(10,Math.min(a.total30*2-4,a.slam30*2)),slamDone:!1,extraHit60:a.extraHit30?a.extraHit30*2:-1,extraHitDone:!1,atkEnd:a.atkEnd,defEnd:a.defEnd,defEndKdYawOffset:a.defEndKdYawOffset,atkEndsGrounded:a.atkEndsGrounded,damage:a.damage,atkClip:c,defClip:p,firstOutSlot:-1};const h=this.getV60MoveVoiceRow(t.fighterId,i);this.sfxQueue.push({kind:"throw",fighterId:h!==void 0?t.fighterId:void 0,voiceRow:h})}stepActiveThrow(){const t=this.activeThrow;if(!t)return;const e=t.attackerSlot===0?this.p1:this.p2,i=t.defenderSlot===0?this.p1:this.p2;t.frame++,e.stateFrame=t.frame,i.stateFrame=t.frame,e.x=t.originX,e.z=t.originZ,e.facingYaw=t.yaw,i.x=t.originX,i.z=t.originZ,i.facingYaw=t.yaw;const n=Math.cos(t.yaw),a=Math.sin(t.yaw),r=(b,y)=>[t.originX+-b*n+y*a,t.originZ+b*a+y*n],o=this.ringHalfExtent,l=(b,y)=>this.ringOutEnabled&&(Math.abs(b)>o||Math.abs(y)>o);let d=t.originX,u=1,c=t.originZ,p=t.originX,h=1,g=t.originZ,v=!1;if(t.atkClip&&t.defClip){v=!0;const b=t.frame*.5,[y,R,B]=this.sampleClipRootXYZ(t.atkClip,b),[D,H,Y]=this.sampleClipRootXYZ(t.defClip,b);if([d,c]=r(y,B),[p,g]=r(D,Y),u=R,h=H,t.firstOutSlot===-1&&this.ringOutEnabled&&t.frame>=t.slam60-4){const O=l(d,c)&&u<=.55,V=l(p,g)&&h<=.55;if(O&&!V)t.firstOutSlot=e.slot;else if(V&&!O)t.firstOutSlot=i.slot;else if(O&&V){const z=Math.max(Math.abs(d),Math.abs(c)),nt=Math.max(Math.abs(p),Math.abs(g));t.firstOutSlot=z>=nt?e.slot:i.slot}}}if(!t.slamDone&&t.frame>=t.slam60){t.slamDone=!0;const[b,y]=v?[p,g]:r(t.defEnd[0],t.defEnd[1]),[R,B]=v?[d,c]:r(t.atkEnd[0],t.atkEnd[1]),D=l(b,y),H=t.atkEndsGrounded&&l(R,B);if(!D&&!H){const V=t.extraHit60>0?Math.round(t.damage*.55):t.damage;i.hp=Math.max(0,i.hp-V),this.cameraShake=.14,this.sfxQueue.push({kind:"throwSlam",fighterId:i.fighterId})}else if(!D){const V=t.extraHit60>0?Math.round(t.damage*.55):t.damage;i.hp=Math.max(0,i.hp-V)}const Y=Math.sin(t.yaw),O=Math.cos(t.yaw);this.dropHeadgearOnKnockdown(i,Y*2.4,4.4,O*2.4)}if(t.extraHit60>0&&!t.extraHitDone&&t.frame>=t.extraHit60&&(t.extraHitDone=!0,i.hp>0)){const b=t.damage-Math.round(t.damage*.55);i.hp=Math.max(0,i.hp-b),this.cameraShake=.12,this.sfxQueue.push({kind:"hitHeavy",damage:b,isKick:!1,defenderIsDural:i.fighterId.startsWith("dural")})}const m=this.ringOutEnabled&&t.slamDone&&t.frame>=t.slam60+2&&v&&(l(d,c)&&u<=.45||l(p,g)&&h<=.45);if(t.frame<t.duration60&&!m)return;const[f,x]=m?[d,c]:r(t.atkEnd[0],t.atkEnd[1]),[M,_]=m?[p,g]:r(t.defEnd[0],t.defEnd[1]);if(this.ringOutEnabled)e.x=f,e.z=x;else{const b=this.ringHalfExtent-.18;e.x=Math.max(-b,Math.min(b,f)),e.z=Math.max(-b,Math.min(b,x))}i.x=M,i.z=_;const T=i.x-e.x,S=i.z-e.z;T*T+S*S>.002&&(e.facingYaw=Math.atan2(T,S)),i.facingYaw=t.yaw+t.defEndKdYawOffset,this.activeThrow=null,e.activeThrowSlot=void 0,i.throwAttackerId=void 0,i.activeThrowSlot=void 0;const k=l(e.x,e.z),P=l(i.x,i.z);if(k||P){let b,y;if(k&&!P)b=e,y=i;else if(P&&!k)b=i,y=e;else if(t.firstOutSlot===e.slot)b=e,y=i;else if(t.firstOutSlot===i.slot)b=i,y=e;else{const D=Math.max(Math.abs(e.x),Math.abs(e.z)),H=Math.max(Math.abs(i.x),Math.abs(i.z));b=D>=H?e:i,y=b===e?i:e}const R=Math.abs(b.x)>=Math.abs(b.z)?Math.sign(b.x):0,B=Math.abs(b.z)>Math.abs(b.x)?Math.sign(b.z):0;if(b.state="ringout",b.stateFrame=0,b.ringoutKind="air",b.postThrowDown=!0,b.airLandBounce=!1,R!==0&&Math.abs(b.x)<o+.45&&(b.x=R*(o+.45)),B!==0&&Math.abs(b.z)<o+.45&&(b.z=B*(o+.45)),b.y=Math.max(.02,m?Math.max(.02,(b===e?u:h)-.12):.02),b.vx=R*2.2,b.vz=B*2.2,b.vy=-1.2,y.state=y===i?"knockdown":t.atkEndsGrounded?"getup":"idle",y.stateFrame=0,y.postThrowDown=y===i,l(y.x,y.z)){const D=Math.abs(y.x)>=Math.abs(y.z)?Math.sign(y.x):0,H=Math.abs(y.z)>Math.abs(y.x)?Math.sign(y.z):0;y.y=.04,y.vy=-1,y.vx=D*1.4,y.vz=H*1.4}else y.y=0,y.vy=0,y.vx=0,y.vz=0;y.wins++,this.roundWinnerSlot=y.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ringout",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.bannerTitle="RING OUT!",this.bannerSub=`${y.name} TAKES ROUND ${this.roundNumber}`,this.cameraShake=0,this.sfxQueue.push({kind:"ringOut"});return}if(e.state=t.atkEndsGrounded?"getup":"idle",e.stateFrame=0,i.hp<=0){i.state="ko",i.stateFrame=0,i.postThrowDown=!0,this.triggerKo(e,i,!0);return}i.state="knockdown",i.stateFrame=0,i.postThrowDown=!0,i.downHitTaken=!1}dropHeadgearOnKnockdown(t,e,i,n){if(t.hatKnockedOff)return;t.hatKnockedOff=!0;const a=Math.random()>.5?1:-1;t.hatKnockImpulse=[e+a*(.9+Math.random()*.7),i+Math.random()*1.1,n-a*(.8+Math.random()*.7)]}triggerKo(t,e,i=!1){t.wins++,this.roundWinnerSlot=t.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.hitstopFrames=0,this.cameraShake=i?.04:.12;const n=t.hp===t.maxHp;this.bannerTitle=n?"EXCELLENT!":"K.O.!",this.bannerSub=`${t.name} TAKES ROUND ${this.roundNumber}`,this.sfxQueue.push({kind:"ko",isExcellent:n,fromThrow:i})}resolveTimeOver(){this.phase="round_end",this.phaseFrame=0,this.roundVictoryTriggered=!1,this.roundEndCause="timeover",this.replayDone=!0;const t=this.p1.hp>=this.p2.hp?this.p1:this.p2;t.wins++,this.roundWinnerSlot=t.slot,t.state="victory",t.stateFrame=0,this.roundVictoryTriggered=!0,this.bannerTitle="TIME OVER",this.bannerSub=`${t.name} WINS ON LIFE`,this.sfxQueue.push({kind:"timeOver"}),this.sfxQueue.push({kind:"victory",fighterId:t.fighterId,victoryVariant:t.victoryVariant})}computeAttractP1Input(){return{...this.computeCpuInput(this.p1,this.p2)}}computeCpuInput(t,e){const i=this.aiInput;i.forward=!1,i.back=!1,i.up=!1,i.down=!1,i.p=!1,i.k=!1,i.g=!1,i.pPressed=!1,i.kPressed=!1,i.gPressed=!1,i.throwPressed=!1,i.pkPressed=!1,i.kgPressed=!1,i.dashFwdPressed=!1,i.backstepPressed=!1;const n=e.x-t.x,a=e.z-t.z,r=Math.hypot(n,a),o=Nv(t.fighterId),l=this.difficulty==="easy"?.2:this.difficulty==="normal"?.52:.78,d=this.difficulty==="easy"?.04:this.difficulty==="normal"?.09:.14,u=this.difficulty==="easy"?.4:this.difficulty==="normal"?.78:.94,c=Math.min(.95,l*o.guardMult),p=Math.min(.32,d*o.aggroMult),h=Math.min(.98,u*o.comboMult);if(t.state==="attack"&&t.moveId&&(t.moveId==="p1"||t.moveId==="p2"||t.moveId==="p3"||t.moveId==="k"||t.moveId==="ppbp")){const v=Ln(t.fighterId,t.moveId);if(t.moveFrame>=v.chain60-4&&t.moveFrame<=v.chain60+2&&r<2.1&&Math.random()<h){const m=cs(t.fighterId,t.moveId,"p",{down:!1,back:!1}),f=cs(t.fighterId,t.moveId,"k",{down:!1,back:!1});if(m&&f)return Math.random()<.56?i.pPressed=!0:i.kPressed=!0,i;if(m)return i.pPressed=!0,i;if(f)return i.kPressed=!0,t.moveId==="p3"&&Math.random()<.45&&(i.down=!0),i}}if(t.state!=="jump"&&e.state==="juggle"&&r<2&&e.y>.2&&e.y<1.75&&Math.random()<h*.28)return i.pPressed=!0,i;if(this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken&&t.state!=="attack"&&t.state!=="knockdown"&&t.state!=="getup"&&r<4.6){if(t.state==="jump"&&t.stateFrame>=6&&t.stateFrame<=18)return i.up=!0,i.p=!0,i.pPressed=!0,i;const v=Math.min(.92,(this.difficulty==="easy"?.16:this.difficulty==="normal"?.36:.58)*o.pounceMult);if(t.state!=="jump"&&Math.random()<v)return Math.random()<.85?i.up=!0:(i.up=!0,i.p=!0,i.pPressed=!0),i}if(e.state==="attack"&&e.moveId&&r<2.15){const v=Xe[e.moveId];this.aiActionTimer<=0&&Math.random()<c&&(this.aiAction=v.hitLevel==="low"?"crouch_guard":"guard",this.aiActionTimer=14+Math.floor(Math.random()*10))}if(this.aiActionTimer>0){if(this.aiActionTimer--,this.aiAction==="guard")return i.g=!0,i;if(this.aiAction==="crouch_guard")return i.g=!0,i.down=!0,i}const g=Math.abs(t.x)>this.ringHalfExtent-.85||Math.abs(t.z)>this.ringHalfExtent-.85;if(this.aiDecisionCooldown>0&&this.aiDecisionCooldown--,this.aiDecisionCooldown===0&&r<2.25&&Math.random()<p){const v=Math.random(),m=e.state==="idle"||e.state==="walk_fwd"||e.state==="walk_back"||e.state==="guard_high"||e.state==="guard_low",f=e.state==="guard_high"||e.state==="guard_low"?o.guardBreakThrowWeight:o.throwWeight;if(r<1.18&&m&&v<f){const M=Math.random();o.commandThrowOnly?M<.5?i.forward=!0:i.back=!0:M<.4?i.forward=!0:M<.72&&(i.back=!0),i.throwPressed=!0}else{const M=Math.random(),_=o.jabWeight,T=_+o.sigStrikeWeight,S=T+o.specialWeight,k=S+o.lowWeight;if(M<_)i.pPressed=!0;else if(M<T){const P=Math.random();P<.34?(i.back=!0,i.pPressed=!0):P<.67?(i.forward=!0,i.pPressed=!0):(i.forward=!0,i.kPressed=!0)}else M<S?Math.random()<.55?i.pkPressed=!0:i.kgPressed=!0:M<k?(i.down=!0,i.kPressed=!0):(i.back=!0,i.kPressed=!0)}const x=this.difficulty==="easy"?22:this.difficulty==="normal"?12:7;return this.aiDecisionCooldown=Math.max(4,Math.round(x*o.idleTimeoutScale)),i}return this.aiActionTimer<=0&&(r>o.preferRange+.25?(this.aiAction="approach",this.aiActionTimer=18+Math.floor(Math.random()*16)):r<o.preferRange-.5&&!g&&Math.random()<.35?(this.aiAction="retreat",this.aiActionTimer=12+Math.floor(Math.random()*10)):(this.aiAction=Math.random()<.5?"approach":"idle",this.aiActionTimer=10+Math.floor(Math.random()*14))),this.aiAction==="approach"?(i.forward=!0,r>2.8&&Math.random()<.04&&(i.dashFwdPressed=!0)):this.aiAction==="retreat"&&!g&&(i.back=!0),i}snapFighterForReplay(t){return{x:t.x,y:t.y,z:t.z,facingYaw:t.facingYaw,state:t.state,stateFrame:t.stateFrame,moveId:t.moveId,moveFrame:t.moveFrame,hitstunLow:t.hitstunLow,postThrowDown:t.postThrowDown,airLandBounce:t.airLandBounce,getupKind:t.getupKind,ringoutKind:t.ringoutKind,jumpAttackKind:t.jumpAttackKind,p1IsFar:t.p1IsFar,guardBlockClipId:t.guardBlockClipId,guardBlockFrames:t.guardBlockFrames,guardBlockTotal:t.guardBlockTotal,throwAttackerId:t.throwAttackerId,activeThrowSlot:t.activeThrowSlot,victoryVariant:t.victoryVariant,hatKnockedOff:t.hatKnockedOff}}recordReplayFrame(){if(!this.replayEnabled||this.autoTestLongDown)return;const t=[];for(let e=this.frameSfxStartIdx;e<this.sfxQueue.length;e++){const i=this.sfxQueue[e];i.kind!=="roundStart"&&i.kind!=="roundGo"&&i.kind!=="victory"&&t.push({...i})}this.replayRing.push({p1:this.snapFighterForReplay(this.p1),p2:this.snapFighterForReplay(this.p2),cameraShake:this.cameraShake,sfx:t}),this.replayRing.length>180&&this.replayRing.shift()}applyReplaySnap(t,e,i,n,a){t.fighterId=e.fighterId,t.name=e.name,t.x=i.x+(n.x-i.x)*a,t.y=i.y+(n.y-i.y)*a,t.z=i.z+(n.z-i.z)*a;let r=n.facingYaw-i.facingYaw;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;t.facingYaw=i.facingYaw+r*a,t.state=i.state,t.stateFrame=i.stateFrame,t.moveId=i.moveId,t.moveFrame=i.moveFrame,t.hitstunLow=i.hitstunLow,t.postThrowDown=i.postThrowDown,t.airLandBounce=i.airLandBounce,t.getupKind=i.getupKind??"normal",t.ringoutKind=i.ringoutKind,t.jumpAttackKind=i.jumpAttackKind,t.p1IsFar=i.p1IsFar,t.guardBlockClipId=i.guardBlockClipId??0,t.guardBlockFrames=i.guardBlockFrames??0,t.guardBlockTotal=i.guardBlockTotal??0,t.throwAttackerId=i.throwAttackerId,t.activeThrowSlot=i.activeThrowSlot,t.victoryVariant=i.victoryVariant;const o=t.hatKnockedOff;t.hatKnockedOff=i.hatKnockedOff,t.hatKnockImpulse=!o&&i.hatKnockedOff?[.8,2.2,.7]:null}getRenderFrame(){if(this.phase==="replay"&&this.replayClip.length>0){const t=this.replayClip.length-1,e=Math.min(t,this.replaySubTick),i=this.replayClip[e];return this.applyReplaySnap(this.replayP1,this.p1,i.p1,i.p1,0),this.applyReplaySnap(this.replayP2,this.p2,i.p2,i.p2,0),{p1:this.replayP1,p2:this.replayP2,phase:"replay",cameraShake:i.cameraShake*.5,replayProgress:t>0?Math.min(1,e/t):1,replayWinnerSlot:this.roundWinnerSlot}}return{p1:this.p1,p2:this.p2,phase:this.phase,cameraShake:this.cameraShake,replayProgress:0,replayWinnerSlot:this.roundWinnerSlot}}getHudSnapshot(){const t=Math.floor(this.timerFrames/60),e=Math.floor(this.timerFrames%60/60*100);return{phase:this.phase,roundNumber:this.roundNumber,roundsToWin:Fa,timerSec:t,timerCentis:e,timerUnlimited:this.roundTimeLimitFrames===0,isReplay:this.phase==="replay",bannerTitle:this.bannerTitle,bannerSub:this.bannerSub,calloutP1:this.calloutP1,calloutP2:this.calloutP2,p1:{name:this.p1.name,hp:this.p1.hp,trailHp:this.p1.trailHp,maxHp:this.p1.maxHp,wins:this.p1.wins,combo:this.p1.comboCount,state:this.p1.state,lastMove:this.p1.lastMoveLabel},p2:{name:this.p2.name,hp:this.p2.hp,trailHp:this.p2.trailHp,maxHp:this.p2.maxHp,wins:this.p2.wins,combo:this.p2.comboCount,state:this.p2.state,lastMove:this.p2.lastMoveLabel},winnerSlot:this.winnerSlot}}};C(ei,"V60_TURN_NORMAL_60HZ",1820/65536*Math.PI*2*.5),C(ei,"V60_TURN_TRACK_60HZ",364/65536*Math.PI*2*.5),C(ei,"V60_TRACK_CONE_RAD",10920/65536*Math.PI*2),C(ei,"V60_MOVE_VOICE_ROW",{akira:{bp:4,dfP:1,dashP:1,throw:0,throwB:0,throwBF:0,pounce:1},pai:{pppk:4,throw:0,throwF:0,throwB:0,throwBF:0,pounce:1},lau:{pppk:4,throw:0,throwB:0,throwBF:0,pounce:1},wolf:{bp:4,throw:2,throwF:0,throwB:2,throwBF:0,pounce:1},jeffry:{throwF:0,throwB:0,throwBF:0,pounce:4},kage:{throw:0,throwF:0,throwB:2,throwBF:0,pounce:4},sarah:{p1:1,dashP:1,throw:0,throwF:0,pounce:1},jacky:{throw:0,throwF:0,pounce:1},dural:{}}),C(ei,"V60_MOVE_HIT_SFX_IDX",{akira:{bp:2,dfP:1,dashP:3,jk:5},pai:{somersault:9,pppk:4,jk:5},lau:{pppk:4,jk:5},wolf:{jk:5},jeffry:{jk:5},kage:{jk:5},sarah:{bp:10,somersault:9,jk:5},jacky:{bp:10,somersault:9,jk:5},dural:{dfP:1,sigPK:2,somersault:9,jk:5}}),C(ei,"V60_POUNCE_208_278",{akira:{shortDmg:20,highDmg:20,shortHit30:5,highHit30:5,shortDur30:36,highDur30:36,highG669:1,high170A:20,highOffX1702:0,highOffZ1706:.6},pai:{shortDmg:30,highDmg:40,shortHit30:7,highHit30:7,shortDur30:41,highDur30:41,highG669:2,high170A:18,highOffX1702:0,highOffZ1706:.14},lau:{shortDmg:30,highDmg:25,shortHit30:11,highHit30:11,shortDur30:35,highDur30:35,highG669:1,high170A:22,highOffX1702:0,highOffZ1706:.15},wolf:{shortDmg:30,highDmg:40,shortHit30:24,highHit30:24,shortDur30:37,highDur30:37,highG669:3,high170A:20,highOffX1702:.5,highOffZ1706:.26},jeffry:{shortDmg:30,highDmg:40,shortHit30:20,highHit30:18,shortDur30:56,highDur30:50,highG669:1,high170A:25,highOffX1702:0,highOffZ1706:.32},kage:{shortDmg:40,highDmg:30,shortHit30:21,highHit30:7,shortDur30:45,highDur30:65,highG669:1,high170A:26,highOffX1702:0,highOffZ1706:0},sarah:{shortDmg:30,highDmg:40,shortHit30:28,highHit30:28,shortDur30:43,highDur30:43,highG669:2,high170A:20,highOffX1702:.26,highOffZ1706:.25},jacky:{shortDmg:30,highDmg:40,shortHit30:28,highHit30:28,shortDur30:43,highDur30:43,highG669:2,high170A:20,highOffX1702:.26,highOffZ1706:.25},dural:{shortDmg:30,highDmg:30,shortHit30:7,highHit30:7,shortDur30:65,highDur30:65,highG669:1,high170A:26,highOffX1702:0,highOffZ1706:0}});let Jo=ei;const Ua=233;class Xv{constructor(){C(this,"keys",new Set);C(this,"stickPointerId",null);C(this,"stickDirs",{left:!1,right:!1,up:!1,down:!1});C(this,"stickBallEl",null);C(this,"stickShaftEl",null);C(this,"stickGateEl",null);C(this,"stickDirDots",null);C(this,"actionPointers",new Map);C(this,"actionButtonsEl",[]);C(this,"activeActions",{p:!1,k:!1,g:!1,throw:!1});C(this,"extBtnHold",{p:0,k:0,g:0,throw:0});C(this,"extDirHoldFrames",0);C(this,"extLastDir",{dx:0,dy:0,tag:""});C(this,"editMode",!1);C(this,"p1Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});C(this,"p2Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});C(this,"p1LastFwdTap",0);C(this,"p1LastBackTap",0);C(this,"p2LastFwdTap",0);C(this,"p2LastBackTap",0);C(this,"p1Out",sn());C(this,"p2Out",sn());C(this,"enabled",!1);C(this,"local2p",!1);C(this,"rematchCallback",null);C(this,"onKeyDown",t=>{if(!this.enabled||t.target instanceof HTMLInputElement||t.target instanceof HTMLSelectElement)return;const e=t.code;if((e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Space")&&t.preventDefault(),e==="Enter"&&this.rematchCallback){this.rematchCallback();return}this.keys.add(e)});C(this,"onKeyUp",t=>{this.keys.delete(t.code)});C(this,"onBlur",()=>{this.keys.clear(),this.clearTouchState()});C(this,"onGlobalPointerMove",t=>{if(!this.editMode){if(this.stickPointerId===t.pointerId){t.preventDefault(),this.updateStickFromPoint(t.clientX,t.clientY);return}this.actionPointers.has(t.pointerId)&&(t.preventDefault(),this.actionPointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.recomputeActionButtons())}});C(this,"onGlobalPointerEnd",t=>{this.stickPointerId===t.pointerId&&(this.stickPointerId=null,this.resetStickVisual()),this.actionPointers.delete(t.pointerId)&&this.recomputeActionButtons()});window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),window.addEventListener("pointermove",this.onGlobalPointerMove,{passive:!1}),window.addEventListener("pointerup",this.onGlobalPointerEnd),window.addEventListener("pointercancel",this.onGlobalPointerEnd)}setEnabled(t){this.enabled=t,t||(this.keys.clear(),this.clearTouchState())}setEditMode(t){this.editMode=t,t&&this.clearTouchState()}setLocal2P(t){this.local2p=t}onRematchShortcut(t){this.rematchCallback=t}bindVirtualPad(t){const e=t.querySelector("#vpad-stick-zone");this.stickGateEl=t.querySelector("#vpad-stick-gate"),this.stickBallEl=t.querySelector("#vpad-stick-ball"),this.stickShaftEl=t.querySelector("#vpad-stick-shaft"),this.stickDirDots=t.querySelectorAll("[data-stick-dir]");const i=t.querySelectorAll("[data-vpad-btn-zone]");this.actionButtonsEl=Array.from(t.querySelectorAll("[data-vbtn]")),e&&e.addEventListener("pointerdown",n=>{var a;this.editMode||(a=n.target)!=null&&a.closest(".vpad-resize-handle")||(n.preventDefault(),this.stickPointerId===null&&(this.stickPointerId=n.pointerId,this.updateStickFromPoint(n.clientX,n.clientY)))},{passive:!1}),i.forEach(n=>{n.addEventListener("pointerdown",a=>{var r;this.editMode||(r=a.target)!=null&&r.closest(".vpad-resize-handle")||(a.preventDefault(),this.actionPointers.set(a.pointerId,{x:a.clientX,y:a.clientY}),this.recomputeActionButtons())},{passive:!1})})}updateStickFromPoint(t,e){const i=this.stickGateEl;if(!i)return;const n=i.getBoundingClientRect(),a=n.left+n.width*.5,r=n.top+n.height*.5,o=Math.max(24,n.width*.5),l=n.width/Math.max(1,i.offsetWidth),d=o*.72,u=t-a,c=e-r,p=Math.hypot(u,c),h=Math.min(p,d),g=p>.001?u/p:0,v=p>.001?c/p:0,m=g*h/Math.max(.25,l),f=v*h/Math.max(.25,l);if(this.stickBallEl&&(this.stickBallEl.classList.add("active"),this.stickBallEl.style.transform=`translate(calc(-50% + ${m.toFixed(1)}px), calc(-50% + ${f.toFixed(1)}px))`),this.stickShaftEl){const P=Math.hypot(m,f),b=Math.atan2(f,m)*180/Math.PI;this.stickShaftEl.style.width=`${P.toFixed(1)}px`,this.stickShaftEl.style.transform=`translateY(-50%) rotate(${b.toFixed(1)}deg)`,this.stickShaftEl.style.opacity=P>2?"1":"0"}const x=d*.19;let M=!1,_=!1,T=!1,S=!1,k="";if(p>=x){const P=Math.atan2(c,u)*180/Math.PI;P>=-22.5&&P<22.5?(_=!0,k="e"):P>=22.5&&P<67.5?(_=!0,S=!0,k="se"):P>=67.5&&P<112.5?(S=!0,k="s"):P>=112.5&&P<157.5?(M=!0,S=!0,k="sw"):P>=157.5||P<-157.5?(M=!0,k="w"):P>=-157.5&&P<-112.5?(M=!0,T=!0,k="nw"):P>=-112.5&&P<-67.5?(T=!0,k="n"):(_=!0,T=!0,k="ne")}this.stickDirs.left=M,this.stickDirs.right=_,this.stickDirs.up=T,this.stickDirs.down=S,this.stickDirDots&&this.stickDirDots.forEach(P=>{P.classList.toggle("lit",P.dataset.stickDir===k)})}resetStickVisual(){this.stickDirs.left=!1,this.stickDirs.right=!1,this.stickDirs.up=!1,this.stickDirs.down=!1,this.stickBallEl&&(this.stickBallEl.classList.remove("active"),this.stickBallEl.style.transform="translate(-50%, -50%)"),this.stickShaftEl&&(this.stickShaftEl.style.width="0px",this.stickShaftEl.style.opacity="0"),this.stickDirDots&&this.stickDirDots.forEach(t=>t.classList.remove("lit"))}recomputeActionButtons(){const t={p:!1,k:!1,g:!1,throw:!1};if(this.actionPointers.size>0){const e=this.actionButtonsEl.map(i=>({el:i,name:i.dataset.vbtn,rect:i.getBoundingClientRect(),isRound:i.classList.contains("round")}));for(const i of this.actionPointers.values())for(const n of e)if(n.isRound){const a=n.rect.left+n.rect.width*.5,r=n.rect.top+n.rect.height*.5,o=Math.max(n.rect.width,n.rect.height)*.5+8;(i.x-a)*(i.x-a)+(i.y-r)*(i.y-r)<=o*o&&(t[n.name]=!0)}else i.x>=n.rect.left-4&&i.x<=n.rect.right+4&&i.y>=n.rect.top-4&&i.y<=n.rect.bottom+4&&(t[n.name]=!0)}this.activeActions=t;for(const e of this.actionButtonsEl){const i=e.dataset.vbtn;e.classList.toggle("pressed",!!t[i])}}clearTouchState(){this.stickPointerId=null,this.resetStickVisual(),this.actionPointers.clear(),this.recomputeActionButtons()}renderExternalPadState(t,e){const i=e?t.back:t.forward,n=e?t.forward:t.back,a=t.up,r=t.down;let o=(n?1:0)-(i?1:0),l=(r?1:0)-(a?1:0),d="";a&&i?d="nw":a&&n?d="ne":r&&i?d="sw":r&&n?d="se":a?d="n":r?d="s":i?d="w":n&&(d="e"),d?(this.extLastDir={dx:o,dy:l,tag:d},this.extDirHoldFrames=6):this.extDirHoldFrames>0&&(this.extDirHoldFrames--,o=this.extLastDir.dx,l=this.extLastDir.dy,d=this.extLastDir.tag);const u=this.stickGateEl;if(u){const f=Math.max(24,(u.offsetWidth||120)*.5)*.68,x=Math.hypot(o,l),M=x>0?o/x*f:0,_=x>0?l/x*f:0;if(this.stickBallEl&&(this.stickBallEl.classList.toggle("active",x>0),this.stickBallEl.style.transform=x>0?`translate(calc(-50% + ${M.toFixed(1)}px), calc(-50% + ${_.toFixed(1)}px))`:"translate(-50%, -50%)"),this.stickShaftEl){const T=Math.hypot(M,_),S=Math.atan2(_,M)*180/Math.PI;this.stickShaftEl.style.width=`${T.toFixed(1)}px`,this.stickShaftEl.style.transform=`translateY(-50%) rotate(${S.toFixed(1)}deg)`,this.stickShaftEl.style.opacity=T>2?"1":"0"}this.stickDirDots&&this.stickDirDots.forEach(T=>{T.classList.toggle("lit",d!==""&&T.dataset.stickDir===d)})}const c=t.p||t.pPressed,p=t.k||t.kPressed,h=t.g||t.gPressed,g=t.throwPressed||c&&h,v=6;this.extBtnHold.p=c?v:Math.max(0,this.extBtnHold.p-1),this.extBtnHold.k=p?v:Math.max(0,this.extBtnHold.k-1),this.extBtnHold.g=h?v:Math.max(0,this.extBtnHold.g-1),this.extBtnHold.throw=g?v:Math.max(0,this.extBtnHold.throw-1);for(const m of this.actionButtonsEl){const f=m.dataset.vbtn;m.classList.toggle("pressed",this.extBtnHold[f]>0)}}resetExternalPadState(){this.extBtnHold={p:0,k:0,g:0,throw:0},this.extDirHoldFrames=0,this.resetStickVisual();for(const t of this.actionButtonsEl){const e=t.dataset.vbtn;t.classList.toggle("pressed",!!this.activeActions[e])}}sampleP1(t){const e=this.keys,i=this.stickDirs,n=this.activeActions,a=!this.local2p,r=e.has("KeyA")||a&&e.has("ArrowLeft")||i.left,o=e.has("KeyD")||a&&e.has("ArrowRight")||i.right,l=e.has("KeyW")||a&&e.has("ArrowUp")||i.up,d=e.has("KeyS")||a&&e.has("ArrowDown")||i.down,u=e.has("KeyJ")||e.has("KeyX")||n.p,c=e.has("KeyK")||e.has("KeyC")||n.k,p=e.has("KeyL")||e.has("KeyZ")||n.g,h=e.has("KeyU")||e.has("Space")||n.throw||u&&p,g=e.has("KeyI")||u&&c,v=e.has("KeyO")||c&&p,m=t?o:r,f=t?r:o,x=performance.now(),M=m&&!this.p1Prev.fwd,_=f&&!this.p1Prev.back;let T=!1;M&&(x-this.p1LastFwdTap<Ua&&(T=!0),this.p1LastFwdTap=x);let S=!1;_&&(x-this.p1LastBackTap<Ua&&(S=!0),this.p1LastBackTap=x);const k=this.p1Out;return k.forward=m,k.back=f,k.up=l,k.down=d,k.p=u,k.k=c,k.g=p,k.pPressed=u&&!this.p1Prev.p,k.kPressed=c&&!this.p1Prev.k,k.gPressed=p&&!this.p1Prev.g,k.throwPressed=h&&!this.p1Prev.throw,k.pkPressed=g&&!this.p1Prev.pk,k.kgPressed=v&&!this.p1Prev.kg,k.dashFwdPressed=T,k.backstepPressed=S,this.p1Prev.p=u,this.p1Prev.k=c,this.p1Prev.g=p,this.p1Prev.throw=h,this.p1Prev.pk=g,this.p1Prev.kg=v,this.p1Prev.fwd=m,this.p1Prev.back=f,this.stickPointerId===null&&this.actionPointers.size===0&&!this.editMode&&this.renderKeyboardPadState(r,o,l,d,u,c,p,h),k}renderKeyboardPadState(t,e,i,n,a,r,o,l){const d=(e?1:0)-(t?1:0),u=(n?1:0)-(i?1:0);let c="";i&&t?c="nw":i&&e?c="ne":n&&t?c="sw":n&&e?c="se":i?c="n":n?c="s":t?c="w":e&&(c="e");const p=this.stickGateEl;if(p){const v=Math.max(24,(p.offsetWidth||120)*.5)*.68,m=Math.hypot(d,u),f=m>0?d/m*v:0,x=m>0?u/m*v:0;if(this.stickBallEl&&(this.stickBallEl.classList.toggle("active",m>0),this.stickBallEl.style.transform=m>0?`translate(calc(-50% + ${f.toFixed(1)}px), calc(-50% + ${x.toFixed(1)}px))`:"translate(-50%, -50%)"),this.stickShaftEl){const M=Math.hypot(f,x),_=Math.atan2(x,f)*180/Math.PI;this.stickShaftEl.style.width=`${M.toFixed(1)}px`,this.stickShaftEl.style.transform=`translateY(-50%) rotate(${_.toFixed(1)}deg)`,this.stickShaftEl.style.opacity=M>2?"1":"0"}this.stickDirDots&&this.stickDirDots.forEach(M=>{M.classList.toggle("lit",c!==""&&M.dataset.stickDir===c)})}const h={p:a,k:r,g:o,throw:l};for(const g of this.actionButtonsEl){const v=g.dataset.vbtn;g.classList.toggle("pressed",!!h[v])}}sampleP2(t){const e=this.keys,i=e.has("ArrowLeft"),n=e.has("ArrowRight"),a=e.has("ArrowUp"),r=e.has("ArrowDown"),o=e.has("Numpad1")||e.has("KeyN"),l=e.has("Numpad2")||e.has("KeyM"),d=e.has("Numpad3")||e.has("Comma"),u=e.has("Numpad0")||e.has("Period")||o&&d,c=e.has("Numpad4")||o&&l,p=e.has("Numpad5")||l&&d,h=t?n:i,g=t?i:n,v=performance.now();let m=!1;h&&!this.p2Prev.fwd&&(v-this.p2LastFwdTap<Ua&&(m=!0),this.p2LastFwdTap=v);let f=!1;g&&!this.p2Prev.back&&(v-this.p2LastBackTap<Ua&&(f=!0),this.p2LastBackTap=v);const x=this.p2Out;return x.forward=h,x.back=g,x.up=a,x.down=r,x.p=o,x.k=l,x.g=d,x.pPressed=o&&!this.p2Prev.p,x.kPressed=l&&!this.p2Prev.k,x.gPressed=d&&!this.p2Prev.g,x.throwPressed=u&&!this.p2Prev.throw,x.pkPressed=c&&!this.p2Prev.pk,x.kgPressed=p&&!this.p2Prev.kg,x.dashFwdPressed=m,x.backstepPressed=f,this.p2Prev.p=o,this.p2Prev.k=l,this.p2Prev.g=d,this.p2Prev.throw=u,this.p2Prev.pk=c,this.p2Prev.kg=p,this.p2Prev.fwd=h,this.p2Prev.back=g,x}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),window.removeEventListener("pointermove",this.onGlobalPointerMove),window.removeEventListener("pointerup",this.onGlobalPointerEnd),window.removeEventListener("pointercancel",this.onGlobalPointerEnd)}}function jv(s,t){const e=t?s.back:s.forward,i=t?s.forward:s.back;let n="●";s.up&&e?n="↖":s.up&&i?n="↗":s.down&&e?n="↙":s.down&&i?n="↘":s.up?n="↑":s.down?n="↓":e?n="←":i&&(n="→");const a=[];return(s.p||s.pPressed)&&a.push("P"),(s.k||s.kPressed)&&a.push("K"),(s.g||s.gPressed)&&a.push("G"),s.throwPressed&&!(s.p&&s.g)&&a.push("P+G"),{arrow:n,buttons:a}}function qv(s,t){s.forward=t==="F"||t==="UF"||t==="DF",s.back=t==="B"||t==="UB"||t==="DB",s.up=t==="U"||t==="UF"||t==="UB",s.down=t==="D"||t==="DF"||t==="DB"}function $v(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t,i=o=>Ln(e,o).chain60,n=o=>Jd(e,o),a=[];a.push({id:"pp",name:"2連パンチ (P-P)",command:"P → P",expectedSeq:["p1","p2"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:26,dir:"N"}]}),a.push({id:"pk",name:"ワンツーキック (P-K)",command:"P → K",expectedSeq:["p1","pk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&a.push({id:"ppp",name:"3連パンチ (P-P-P)",command:"P → P → P",expectedSeq:["p1","p2","p3"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&e!=="wolf"&&e!=="jeffry"&&a.push({id:"ppk",name:"3連コンビネーション (P-P-K)",command:"P → P → K",expectedSeq:["p1","p2","ppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:38,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="kage"||e==="dural")&&a.push({id:"pppk",name:"4連コンボ (P-P-P-K)",command:"P → P → P → K",expectedSeq:["p1","p2","p3","pppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:48,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="dural")&&a.push({id:"pppkLow",name:"4連下段派生 (P-P-P-↓+K)",command:"P → P → P → ↓+K",expectedSeq:["p1","p2","p3","pppkLow"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"D"},{frames:1,dir:"D",k:!0,kTap:!0},{frames:45,dir:"N"}]}),e==="jacky"&&a.push({id:"ppbpK",name:"ビート&スピン (P-P-←+P-K)",command:"P → P → ←+P → K",expectedSeq:["p1","p2","ppbp","ppbpK"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"B"},{frames:1,dir:"B",p:!0,pTap:!0},{frames:Math.max(4,i("ppbp")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:42,dir:"N"}]}),(e==="jacky"||e==="sarah")&&a.push({id:"kk",name:"2連キック (K-K)",command:"K → K",expectedSeq:["k","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",k:!0,kTap:!0},{frames:Math.max(5,i("k")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:36,dir:"N"}]}),e==="sarah"&&a.push({id:"fk-kk",name:"ニー&キック (→+K-K)",command:"→+K → K",expectedSeq:["fk","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"F",k:!0,kTap:!0},{frames:Math.max(5,i("fk")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:36,dir:"N"}]}),$o(e)&&a.push({id:"lowKG",name:n("lowKG"),command:"↓ + K+G",expectedSeq:["lowKG"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,g:!0,kTap:!0,gTap:!0},{frames:48,dir:"N"}]}),rr(e)&&a.push({id:"somersault",name:"サマーソルトキック (↖+K)",command:"↖(後上) + K",expectedSeq:["somersault"],setup:"mid",buildSteps:()=>[{frames:2,dir:"UB",k:!0,kTap:!0},{frames:48,dir:"N"}]}),a.push({id:"fp",name:n("fp"),command:"→ + P",expectedSeq:["fp"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,pTap:!0},{frames:32,dir:"N"}]},{id:"fk",name:n("fk"),command:"→ + K",expectedSeq:["fk"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"cp",name:n("cp"),command:"↓ + P",expectedSeq:["cp"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:28,dir:"N"}]},{id:"ck",name:n("ck"),command:"↓ + K",expectedSeq:["ck"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"dfP",name:n("dfP"),command:e==="akira"?"↘ + P (or ↓→+P)":"↘ + P",expectedSeq:["dfP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",p:!0,pTap:!0},{frames:34,dir:"N"}]},{id:"dfK",name:n("dfK"),command:"↘ + K",expectedSeq:["dfK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",k:!0,kTap:!0},{frames:42,dir:"N"}]},{id:"bp",name:n("bp"),command:e==="akira"?"← + P (or ←→+P+K)":"← + P",expectedSeq:["bp"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",p:!0,pTap:!0},{frames:36,dir:"N"}]},{id:"bk",name:n("bk"),command:"← + K",expectedSeq:["bk"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",k:!0,kTap:!0},{frames:38,dir:"N"}]},{id:"dashP",name:n("dashP"),command:"→→ + P",expectedSeq:["dashP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",p:!0,pTap:!0},{frames:42,dir:"N"}]},{id:"dashK",name:n("dashK"),command:"→→ + K",expectedSeq:["dashK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",k:!0,kTap:!0},{frames:48,dir:"N"}]},{id:"sigPK",name:n("sigPK"),command:"P + K",expectedSeq:["sigPK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",p:!0,k:!0,pTap:!0,kTap:!0},{frames:40,dir:"N"}]},{id:"sigKG",name:n("sigKG"),command:"K + G",expectedSeq:["sigKG"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",k:!0,g:!0,kTap:!0,gTap:!0},{frames:40,dir:"N"}]}),e==="akira"?a.push({id:"akira-no-pg",name:"P+G単体投げなし確認 (原作仕様)",command:"N + P+G (投げ不発)",expectedSeq:[],expectNoThrow:!0,setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]},{id:"akira-cmd-throw",name:"倒身捜腿 Toushin Soutai (→+P+G)",command:"→ + P+G",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}):a.push({id:"throw",name:"通常投げ (P+G)",command:"P + G",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]});const r=hr[e];if(r&&(r.throwF&&a.push({id:"cmd-throw-f",name:r.throwF.label,command:r.throwF.cmd,expectedSeq:["throwF"],expectThrowExec:!0,expectThrowSlot:"throwF",setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwB&&a.push({id:"cmd-throw-b",name:r.throwB.label,command:r.throwB.cmd,expectedSeq:["throwB"],expectThrowExec:!0,expectThrowSlot:"throwB",setup:"close",buildSteps:()=>[{frames:2,dir:"B",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwBF)){const o=e==="wolf";a.push({id:"cmd-throw-bf",name:r.throwBF.label,command:r.throwBF.cmd,expectedSeq:["throwBF"],expectThrowExec:!0,expectThrowSlot:"throwBF",setup:"close",buildSteps:()=>o?[{frames:3,dir:"B"},{frames:3,dir:"DB"},{frames:3,dir:"D"},{frames:3,dir:"DF"},{frames:2,dir:"F",p:!0,pTap:!0},{frames:20,dir:"N"}]:[{frames:4,dir:"B"},{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]})}return vl(e)&&a.push({id:"lowDown",name:e==="akira"?"2連ダウン攻撃 (↓+P)":"ダウン攻撃 (↓+P)",command:"↓ + P (相手ダウン中)",expectedSeq:["lowDown"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:62,dir:"N"}]}),a.push({id:"pounce",name:e==="akira"?"2連飛び込みダウン (↑+P)":"飛び込みダウン (↑+P)",command:"↑ + P (相手ダウン中)",expectedSeq:["pounce"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:"U",p:!0,pTap:!0},{frames:84,dir:"N"}]}),a}class Zv{constructor(){C(this,"fighterId","akira");C(this,"cases",[]);C(this,"results",new Map);C(this,"queue",[]);C(this,"activeCase",null);C(this,"steps",[]);C(this,"stepIdx",0);C(this,"stepFrame",0);C(this,"activeEngine",null);C(this,"observedSeq",[]);C(this,"observedThrowExec",!1);C(this,"observedThrowSlot",null);C(this,"observedDownHit",!1);C(this,"lastTrackedMove",null);C(this,"lastTrackedState","");C(this,"settleFrames",0);C(this,"waitFinishFrames",0);C(this,"postMovePauseFrames",0);C(this,"manualSeq",[]);C(this,"manualLastMove",null);C(this,"manualLastState","");C(this,"manualIdleFrames",0);C(this,"lastFrameInput",sn());C(this,"isAutoRunning",!1);C(this,"loopAll",!1);C(this,"loopCount",0);C(this,"activeAutoLabel","");C(this,"onStatusChange",null)}setFighter(t){var e;this.stopAuto(),this.fighterId=t,this.cases=$v(t),this.results.clear();for(const i of this.cases)this.results.set(i.id,{auto:"idle",manual:!1,detail:""});this.manualSeq=[],this.manualLastMove=null,(e=this.onStatusChange)==null||e.call(this)}stopAuto(){var t;this.activeEngine&&(this.activeEngine.autoTestLongDown=!1,this.activeEngine=null),this.queue=[],this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.loopCount=0,this.activeAutoLabel="",this.lastFrameInput=sn(),(t=this.onStatusChange)==null||t.call(this)}runSingle(t,e){const i=this.cases.find(n=>n.id===t);i&&(this.stopAuto(),this.activeEngine=e,e.autoTestLongDown=!0,this.loopAll=!1,this.queue=[i],this.startNextCase(e))}runAll(t){this.stopAuto();for(const e of this.cases){const i=this.results.get(e.id);i&&(i.auto="idle",i.detail="")}this.activeEngine=t,t.autoTestLongDown=!0,this.loopAll=!0,this.loopCount=1,this.queue=[...this.cases],this.startNextCase(t)}startNextCase(t){var o,l;let e=this.queue.shift()??null;if(!e&&this.loopAll&&this.cases.length>0&&(this.loopCount++,this.queue=[...this.cases],e=this.queue.shift()??null),!e){t.autoTestLongDown=!1,this.activeEngine=null,this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.activeAutoLabel="",this.lastFrameInput=sn(),(o=this.onStatusChange)==null||o.call(this);return}this.activeCase=e,this.isAutoRunning=!0,t.autoTestLongDown=!0,this.activeAutoLabel=this.loopAll?`[∞ #${this.loopCount}] ${e.name} [${e.command}]`:`${e.name} [${e.command}]`,this.steps=e.buildSteps(this.fighterId),this.stepIdx=0,this.stepFrame=0,this.observedSeq=[],this.observedThrowExec=!1,this.observedThrowSlot=null,this.observedDownHit=!1,this.lastTrackedMove=null,this.lastTrackedState="",this.settleFrames=14,this.waitFinishFrames=0,this.postMovePauseFrames=0;const i=this.results.get(e.id);i&&(i.auto="running",i.detail="実行中..."),t.abortActiveThrow(),t.phase="fighting",t.phaseFrame=60,t.timerFrames=1800,t.hitstopFrames=0,t.bannerTitle="",t.bannerSub="";const n=t.p1,a=t.p2;n.hp=n.maxHp,n.trailHp=n.maxHp,a.hp=a.maxHp,a.trailHp=a.maxHp,n.state="idle",n.stateFrame=0,n.moveId=null,n.moveFrame=0,n.bufferedChain=null,n.y=0,n.vx=0,n.vy=0,n.vz=0,n.comboCount=0,a.y=0,a.vx=0,a.vy=0,a.vz=0,a.invulnFrames=0,a.downHitTaken=!1,a.moveId=null,a.moveFrame=0,a.bufferedChain=null;const r=e.setup==="close"?.43:e.setup==="downed"?.5:.54;n.x=-r,n.z=0,n.facingYaw=Math.PI*.5,a.x=r,a.z=0,a.facingYaw=-Math.PI*.5,e.setup==="downed"?(a.state="knockdown",a.stateFrame=2,a.postThrowDown=!1):(a.state="idle",a.stateFrame=0),(l=this.onStatusChange)==null||l.call(this)}produceAutoInput(t){if(!this.activeCase)return null;const e=sn();if(this.settleFrames>0)return this.settleFrames--,this.lastFrameInput=e,e;if(t.timerFrames=1800,t.p1.hp<50&&(t.p1.hp=t.p1.maxHp,t.p1.trailHp=t.p1.maxHp),t.p2.hp<50&&(t.p2.hp=t.p2.maxHp,t.p2.trailHp=t.p2.maxHp),this.stepIdx<this.steps.length){const n=this.steps[this.stepIdx];return qv(e,n.dir),e.p=!!n.p,e.k=!!n.k,e.g=!!n.g,this.stepFrame===0&&(e.pPressed=!!n.pTap,e.kPressed=!!n.kTap,e.gPressed=!!n.gTap,e.dashFwdPressed=!!n.dashFwd,e.throwPressed=!!(e.p&&e.g&&(e.pPressed||e.gPressed)),e.pkPressed=!!(e.p&&e.k&&(e.pPressed||e.kPressed)),e.kgPressed=!!(e.k&&e.g&&(e.kPressed||e.gPressed))),this.stepFrame++,this.stepFrame>=n.frames&&(this.stepIdx++,this.stepFrame=0),this.lastFrameInput=e,e}return(t.p1.state==="attack"||t.p1.state==="throw_exec"||t.p1.state==="jump"||t.p1.state==="getup"||t.p1.y>.02)&&this.waitFinishFrames<360?(this.waitFinishFrames++,this.lastFrameInput=e,e):this.postMovePauseFrames<42?(this.postMovePauseFrames++,this.lastFrameInput=e,e):(this.finishActiveCase(t),this.lastFrameInput=e,e)}observeAfterStep(t,e,i){if(this.activeCase){if(t.state==="attack"&&t.moveId&&(t.moveId!==this.lastTrackedMove||t.moveFrame<=1&&this.lastTrackedState!=="attack")&&this.observedSeq[this.observedSeq.length-1]!==t.moveId&&this.observedSeq.push(t.moveId),t.state==="throw_exec"){const n=t.activeThrowSlot??"throw";this.observedThrowExec=!0,this.observedThrowSlot=n,this.observedSeq[this.observedSeq.length-1]!==n&&this.observedSeq.push(n)}(i!=null&&i.downHitTaken||this.activeCase.expectDownHit&&t.moveHitCount>0)&&(this.observedDownHit=!0),this.lastTrackedMove=t.moveId,this.lastTrackedState=t.state;return}e&&(this.lastFrameInput=e),t.state==="attack"&&t.moveId?(this.manualIdleFrames=0,(t.moveId!==this.manualLastMove||t.moveFrame<=1&&this.manualLastState!=="attack")&&(this.manualSeq.push(t.moveId),this.manualSeq.length>8&&this.manualSeq.shift(),this.checkManualMatches(!1,null))):t.state==="throw_exec"&&this.manualLastState!=="throw_exec"?(this.manualIdleFrames=0,this.checkManualMatches(!0,t.activeThrowSlot??"throw")):(t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch")&&(this.manualIdleFrames++,this.manualIdleFrames===24&&(this.manualSeq=[])),this.manualLastMove=t.moveId,this.manualLastState=t.state}checkManualMatches(t,e){var n;let i=!1;for(const a of this.cases){const r=this.results.get(a.id);if(!(!r||r.manual||a.expectNoThrow)){if(a.expectThrowExec){t&&(!a.expectThrowSlot||a.expectThrowSlot===e)&&(r.manual=!0,i=!0);continue}a.expectedSeq.length>0&&this.seqContainsSubsequence(this.manualSeq,a.expectedSeq)&&(r.manual=!0,i=!0)}}i&&((n=this.onStatusChange)==null||n.call(this))}seqContainsSubsequence(t,e){if(e.length===0||t.length<e.length)return!1;for(let i=0;i<=t.length-e.length;i++){let n=!0;for(let a=0;a<e.length;a++)if(t[i+a]!==e[a]){n=!1;break}if(n)return!0}return!1}finishActiveCase(t){const e=this.activeCase;if(!e)return;const i=this.results.get(e.id);if(i){let n=!1;e.expectNoThrow?(n=!this.observedThrowExec&&!this.observedSeq.includes("throw"),i.detail=n?"不発OK (原作準拠)":`誤発動: ${this.observedSeq.join("→")}`):e.expectThrowExec?(n=this.observedThrowExec&&(!e.expectThrowSlot||this.observedThrowSlot===e.expectThrowSlot),i.detail=n?`投げ成立 OK (${this.observedThrowSlot??"throw"})`:`未成立 (期待:${e.expectThrowSlot??"throw"} / 実測:${this.observedThrowSlot??this.observedSeq.join("→")??"なし"})`):e.expectDownHit?(n=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq)&&this.observedDownHit,i.detail=n?`ダウン命中 OK (${this.observedSeq.join("→")})`:`NG (技:${this.observedSeq.join("→")||"なし"} / 命中:${this.observedDownHit?"済":"未"})`):(n=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq),i.detail=n?`OK (${this.observedSeq.join("→")})`:`NG (期待:${e.expectedSeq.join("→")} / 実測:${this.observedSeq.join("→")||"なし"})`),i.auto=n?"pass":"fail"}this.startNextCase(t)}}const Qv=[100,193,281,359,439,528,590,681],Oa=[{id:"cut1_sarah_vs_kage",start30:0,end30:194,p1Id:"kage",p2Id:"sarah",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"KAGE-MARU",p2Name:"SARAH BRYANT"},{id:"cut2_pai_vs_jacky",start30:194,end30:270,p1Id:"pai",p2Id:"jacky-2p",stageRingId:"pai",p1Start:[-.7,0],p2Start:[.5,0],p1Name:"PAI CHAN",p2Name:"JACKY BRYANT"},{id:"cut3_jeffry_vs_wolf",start30:270,end30:360,p1Id:"jeffry",p2Id:"wolf",stageRingId:"jacky",p1Start:[-.6,0],p2Start:[.6,0],p1Name:"JEFFRY McWILD",p2Name:"WOLF HAWKFIELD"},{id:"cut4_sarah_vs_lau",start30:360,end30:410,p1Id:"sarah",p2Id:"lau",stageRingId:"lau",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"SARAH BRYANT",p2Name:"LAU CHAN"},{id:"cut5_kage_vs_sarah",start30:410,end30:500,p1Id:"kage",p2Id:"sarah",stageRingId:"kage",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"KAGE-MARU",p2Name:"SARAH BRYANT"},{id:"cut6_jacky_vs_jeffry",start30:500,end30:590,p1Id:"jacky",p2Id:"jeffry",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"JACKY BRYANT",p2Name:"JEFFRY McWILD"},{id:"cut7_akira_vs_lau",start30:590,end30:780,p1Id:"akira",p2Id:"lau",stageRingId:"akira",p1Start:[-1.3,0],p2Start:[.3,.5],p1Name:"AKIRA YUKI",p2Name:"LAU CHAN"}],Jv=[{frame30:90,actor:0,bank:1,id:1,flags:0},{frame30:100,actor:0,bank:1,id:9,flags:0},{frame30:194,actor:0,bank:1,id:133,flags:0},{frame30:200,actor:0,bank:1,id:60,flags:0},{frame30:206,actor:0,bank:1,id:61,flags:0},{frame30:213,actor:0,bank:2,id:98,flags:0},{frame30:270,actor:0,bank:1,id:57,flags:0},{frame30:282,actor:0,bank:1,id:113,flags:15},{frame30:360,actor:0,bank:1,id:238,flags:15},{frame30:420,actor:0,bank:2,id:78,flags:15},{frame30:505,actor:0,bank:1,id:133,flags:0},{frame30:511,actor:0,bank:1,id:60,flags:0},{frame30:517,actor:0,bank:1,id:61,flags:0},{frame30:529,actor:0,bank:1,id:9,flags:0},{frame30:692,actor:0,bank:1,id:4,flags:0},{frame30:707,actor:0,bank:1,id:130,flags:0},{frame30:712,actor:0,bank:1,id:99,flags:0},{frame30:726,actor:0,bank:1,id:130,flags:0},{frame30:728,actor:0,bank:2,id:1,flags:0},{frame30:92,actor:1,bank:1,id:60,flags:0},{frame30:272,actor:1,bank:1,id:60,flags:0},{frame30:694,actor:1,bank:1,id:4,flags:0}],ih=780*2,t1=1200,e1=ih+t1;function ld(s,t,e,i){return{fighterId:s,x:t,y:0,z:e,vx:0,vy:0,vz:0,facingYaw:i,state:"idle",stateFrame:0,moveId:null,moveFrame:0,hitstunLow:!1,postThrowDown:!1,airLandBounce:!1,victoryVariant:0}}function cd(s,t,e){let i=null;for(const n of Jv)n.actor===s&&n.frame30>=t&&n.frame30<=e&&(!i||n.frame30>=i.frame30)&&(i=n);return i}class i1{constructor(){C(this,"active",!1);C(this,"tick",0);C(this,"lastSceneKey","");C(this,"lastCamCueCount",-1)}start(){this.active=!0,this.tick=0,this.lastSceneKey="",this.lastCamCueCount=-1}stop(){this.active=!1,this.tick=0,this.lastSceneKey="",this.lastCamCueCount=-1}step(){if(!this.active)return null;const t=this.tick%e1;if(this.tick++,t<ih){const n=t*.5,a=Math.max(0,Oa.findIndex(P=>n>=P.start30&&n<P.end30)),r=Oa[a]??Oa[Oa.length-1],o=`v60:${r.id}`,l=o!==this.lastSceneKey;this.lastSceneKey=o;const d=Qv.filter(P=>P<=n).length,u=l||d!==this.lastCamCueCount;this.lastCamCueCount=d;const c=a===0,p=ld(r.p1Id,r.p1Start[0],r.p1Start[1],Math.PI*.5),h=ld(r.p2Id,r.p2Start[0],r.p2Start[1],-Math.PI*.5),g=cd(0,r.start30,n),v=cd(1,r.start30,n),m=c?h:p,f=c?p:h,x=c?-1:1;if(g){const P=Math.max(0,n-g.frame30);if(g.bank===1&&g.id===113)m.x=0,m.z=0,f.x=0,f.z=0,f.facingYaw=m.facingYaw,m.directRomMotion={bank:1,id:112,frameFloat:P,loop:!1,useRomY:!0},f.directRomMotion={bank:1,id:113,frameFloat:P,loop:!1,useRomY:!0};else if(g.bank===1&&g.id===238)m.x=0,m.z=0,f.x=0,f.z=0,f.facingYaw=m.facingYaw,m.directRomMotion={bank:1,id:237,frameFloat:P,loop:!1,useRomY:!0},f.directRomMotion={bank:1,id:238,frameFloat:P,loop:!1,useRomY:!0};else if(g.bank===2&&g.id===78)m.x=0,m.z=0,f.x=0,f.z=0,f.facingYaw=m.facingYaw,m.directRomMotion={bank:2,id:92,frameFloat:P,loop:!1,useRomY:!0},f.directRomMotion={bank:2,id:93,frameFloat:P,loop:!1,useRomY:!0};else if(m.x+=x*.24,m.directRomMotion={bank:g.bank,id:g.id,frameFloat:P,loop:!1,useRomY:!0},P>=7){const b=Math.floor((P-7)*2);f.state=a===1?"hitstun":"knockdown",f.stateFrame=b,f.x+=x*Math.min(a===1?.32:.72,(1-Math.exp(-b/10))*.72)}}else m.state="idle",m.stateFrame=Math.floor((n-r.start30)*2);v&&!f.directRomMotion&&(!g||n-g.frame30<7)?f.directRomMotion={bank:v.bank,id:v.id,frameFloat:Math.max(0,n-v.frame30),loop:!1,useRomY:!0}:!f.directRomMotion&&f.state==="idle"&&(f.state="idle",f.stateFrame=Math.floor((n-r.start30)*2));const M=(r.p1Start[0]+r.p2Start[0])*.5,_=(r.p1Start[1]+r.p2Start[1])*.5,T=a===6&&n>=681,S=[M,1.05,_+3.45],k=[M,1.05,_];return{act:"v60_opening",sceneSwap:l?{p1Id:r.p1Id,p2Id:r.p2Id,stageRingId:r.stageRingId,hideP2:!1,startDemoBout:!1}:null,pairPoses:{p1:p,p2:h},camera:{pos:S,look:k,hardCut:u},sfxEvents:[],ui:{showTitle:T,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!1}}}const e="act2:demo_bout",i=e!==this.lastSceneKey;return this.lastSceneKey=e,{act:"demo_bout",sceneSwap:i?{p1Id:"akira",p2Id:"jacky",stageRingId:"jacky",hideP2:!1,startDemoBout:!0}:null,pairPoses:null,camera:null,sfxEvents:[],ui:{showTitle:!1,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!0}}}}const Na=["stick","g","p","k"],dd="vf1_vpad_layout_v2",hd="vf1_graphics_quality_v1",Jr=2,to=98,eo=2,io=95,no=.35,so=3,Ws={stick:{x:15,y:20,scale:1},g:{x:71,y:15,scale:1},p:{x:81,y:21,scale:1},k:{x:91,y:17,scale:1}};function ao(){return{stick:{...Ws.stick},g:{...Ws.g},p:{...Ws.p},k:{...Ws.k}}}const n1=[{title:"Stage Ring Floor",meta:"Bank 0 #0 (True ROM Color)",bank:0,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Stage Ring Platform",meta:"Bank 0 #1 (8m×8m)",bank:0,objectIndex:1,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Akira Head (499p)",meta:"Bank 0 #454 (白鉢巻・本番)",bank:0,objectIndex:454,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Akira Gi Torso (431p)",meta:"Bank 0 #460 (白道着・黒帯)",bank:0,objectIndex:460,paletteId:"vf1-arcade",orientation:"bone-xup"},{title:"Kage-Maru Head (433p)",meta:"Bank 0 #95 (甲額当て)",bank:0,objectIndex:95,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Fist/Hand Morph 64f",meta:"Bank 1 #0 (143p×64)",bank:1,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown",playMorph:!0},{title:"AM2 Palm Logo",meta:"Bank 3 #789 (3098p)",bank:3,objectIndex:789,paletteId:"vf1-arcade",orientation:"raw-yup"},{title:"3D Emblem / Logo B",meta:"Bank 3 #790 (2801p)",bank:3,objectIndex:790,paletteId:"vf1-arcade",orientation:"raw-yup"}],fi=eh;class s1{constructor(){C(this,"romSet",null);C(this,"catalog",null);C(this,"pcmCatalog",null);C(this,"motionCatalog",null);C(this,"audio",new Kg);C(this,"bgm",new jg);C(this,"viewer");C(this,"combat",new Jo("AKIRA","DURAL"));C(this,"input",new Xv);C(this,"moveTester",new Zv);C(this,"attractDemo",new i1);C(this,"attractSavedBgmSlot",4);C(this,"lastAttractUiKey","");C(this,"showInputMonitor",!0);C(this,"lastInputHudKey","");C(this,"wasAutoTesting",!1);C(this,"isPlayMode",!0);C(this,"romCachedInBrowser",!1);C(this,"cpuDifficulty","normal");C(this,"p1CpuEnabled",!1);C(this,"spectateMode",!1);C(this,"spectateNextTimer",0);C(this,"playSfxEnabled",!0);C(this,"playBgmEnabled",!0);C(this,"audioUserMuted",!1);C(this,"isPaused",!1);C(this,"selectedBgmSlot",4);C(this,"showTouchPad",!1);C(this,"vpadEditMode",!1);C(this,"vpadEditTarget","stick");C(this,"vpadLayout",ao());C(this,"lastHudKey","");C(this,"arenaVersus",!0);C(this,"p1FighterId","akira");C(this,"p2FighterId","dural");C(this,"stageRingId","akira");C(this,"p1Pose","stance");C(this,"p2Pose","stance");C(this,"selectedBank",0);C(this,"selectedObjIdx",1);C(this,"selectedPalette",ls[0]);C(this,"minPolysFilter",0);C(this,"morphPlaying",!1);C(this,"activeMorphSeq",null);C(this,"morphFrameFloat",0);C(this,"morphFps",12);C(this,"selectedPcmChip",1);C(this,"selectedSampleIdx",0);C(this,"pcmSampleRate",32e3);C(this,"pcmPitch",0);C(this,"pcmLoop",!1);this.renderShell(),this.bgm.setVolume(.48),this.viewer=new Uv(this.el("viewport")),this.bindEvents(),this.tryAutoLoadDevRom()}el(t){const e=document.getElementById(t);if(!e)throw new Error(`Missing element #${t}`);return e}renderShell(){const t=document.getElementById("app");t.innerHTML=`
      <div id="app-layout" class="layout">
        <button id="btn-mobile-menu" class="btn mobile-toggle">☰ Controls</button>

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
                <button id="btn-attract-demo" class="btn secondary" style="flex:1">🎬 オープニングデモ</button>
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
                  <option value="low">軽量・60FPS優先 (Low — 低スペック向け)</option>
                </select>
              </label>

              <div class="toggle-grid">
                <label class="toggle"><input id="chk-play-sfx" type="checkbox" checked /> MultiPCM SFX</label>
                <label class="toggle"><input id="chk-play-bgm" type="checkbox" checked /> ROM BGM</label>
                <label class="toggle"><input id="chk-touch-pad" type="checkbox" /> Touch Pad</label>
                <label class="toggle"><input id="chk-play-30fps" type="checkbox" /> 30 FPS VF1</label>
                <label class="toggle" style="grid-column: span 2;"><input id="chk-spectate-mode" type="checkbox" /> 観戦モード (ランダムCPU連続バトル)</label>
              </div>

              <label class="field">
                ROM Stage BGM (68k epr-16120+21 → MultiPCM)
                <select id="play-bgm-select"></select>
              </label>

              <div class="row" style="align-items:center;margin-top:4px;">
                <label class="field" style="flex:1;margin:0;">
                  SFX Vol: <span id="play-vol-val">85%</span>
                  <input id="play-vol-slider" type="range" min="0" max="100" value="85" />
                </label>
                <label class="field" style="flex:1;margin:0;">
                  BGM Vol: <span id="play-bgm-vol-val">48%</span>
                  <input id="play-bgm-vol-slider" type="range" min="0" max="100" value="48" />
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
                <label class="toggle"><input id="chk-grid" type="checkbox" checked /> Floor Grid</label>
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
          <div id="viewport" style="width:100%;height:100%;"></div>

          <button id="btn-exit-fs" class="btn btn-sm btn-exit-fs">☰ Setup / Exit</button>
          <button id="btn-audio-pill" class="audio-pill active" title="音声 ON / OFF 切替">🔊</button>
          <button id="btn-hud-pause" class="hud-pause-pill" title="一時停止 / 再開">⏸</button>
          <button id="btn-vpad-quick-edit" class="vpad-quick-edit-pill" title="仮想パッドの位置・サイズをスワイプ＆−/＋で調整">⚙ 配置</button>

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
                <span id="hud-round-label" class="vf-round-label">ROUND 1</span>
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
              <span class="vf-replay-dot">●</span> REPLAY <span class="vf-replay-hint">P/K/G SKIP</span>
            </div>

            <div id="hud-banner" class="vf-banner">
              <div id="hud-banner-title" class="vf-banner-title">ROUND 1</div>
              <div id="hud-banner-sub" class="vf-banner-sub">READY...</div>
              <button id="btn-hud-rematch" class="vf-rematch-btn">▶ REMATCH</button>
            </div>
            <!-- 1993 VF1 Opening Attract Demo Overlay -->
            <div id="attract-overlay" class="attract-overlay">
              <div id="attract-title-box" class="attract-title-box">
                <div class="attract-title-main">VIRTUA FIGHTER</div>
                <div class="attract-title-sub">SEGA AM2 · MODEL 1 (1993) · OPENING ATTRACT DEMO</div>
              </div>
              <div id="attract-profile-box" class="attract-profile-box">
                <div id="attract-prof-name" class="attract-prof-name">AKIRA YUKI</div>
                <div id="attract-prof-style" class="attract-prof-style">BAJIQUAN / 八極拳</div>
                <div id="attract-prof-country" class="attract-prof-country">JAPAN</div>
              </div>
              <div id="attract-demo-badge" class="attract-demo-badge">DEMO PLAY</div>
              <div class="attract-footer">
                <span class="attract-press-start">PRESS ANY KEY OR CLICK TO PLAY</span>
                <button type="button" id="btn-exit-attract" class="btn btn-sm amber">■ デモ終了</button>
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

          <div class="hud-top-right">
            <div class="hud-build-ts" id="hud-build-ts">v123 · 2026-12-28 00:38 JST</div>
            <div class="hud-fps" id="hud-fps">-- FPS</div>
            <div id="hud-framems">CPU render: -- ms</div>
            <div id="hud-tris">Tris: -- | Calls: --</div>
            <div id="hud-dpr">DPR: -- | Cap: --</div>
          </div>

          <div class="hud-bottom-bar" id="hud-bottom">
            Move: A/D/W/S · P: J/X · K: K/C · G: L/Z · Throw: U/Space
          </div>

          <div id="drop-overlay" class="drop-overlay">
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
        </main>
      </div>
    `;const e=this.el("p1-fighter-select"),i=this.el("p2-fighter-select"),n=this.el("play-p1-select"),a=this.el("play-p2-select");for(const c of Ge)for(const p of[e,i,n,a]){const h=document.createElement("option");h.value=c.id,h.textContent=c.name,p.appendChild(h)}e.value=this.p1FighterId,i.value=this.p2FighterId,n.value=this.p1FighterId,a.value=this.p2FighterId;const r=this.el("stage-ring-select"),o=this.el("play-ring-select");for(const c of fi)for(const p of[r,o]){const h=document.createElement("option");h.value=c.id,h.textContent=c.label,p.appendChild(h)}this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.vpadLayout=this.loadVPadLayout(),this.applyVPadLayout(),this.input.bindVirtualPad(this.el("virtual-pad")),this.bindVPadLayoutEditor();const l=this.el("palette-select");for(const c of ls){const p=document.createElement("option");p.value=c.id,p.textContent=c.name,l.appendChild(p)}const d=this.el("preset-grid");for(const c of n1){const p=document.createElement("button");p.className="preset-btn",p.innerHTML=`<span class="p-title">${c.title}</span><span class="p-meta">${c.meta}</span>`,p.addEventListener("click",()=>this.applyPreset(c)),d.appendChild(p)}const u=this.el("rom-motion-preset");for(const c of tv){const p=document.createElement("option");p.value=`${c.bank}:${c.id}`,p.textContent=c.label,u.appendChild(p)}}bindEvents(){var c,p;document.querySelectorAll(".tab-btn").forEach(h=>{h.addEventListener("click",()=>{const g=h.dataset.tab;document.querySelectorAll(".tab-btn").forEach(v=>v.classList.remove("active")),document.querySelectorAll(".tab-panel").forEach(v=>v.classList.remove("active")),h.classList.add("active"),this.el(`tab-${g}`).classList.add("active"),g==="play"&&this.romSet?this.enterPlayMode(!0):(this.exitPlayMode(),g==="fighter"&&this.romSet?this.rebuildArena(!1):g==="browse"&&this.romSet&&this.selectObject(this.selectedBank,this.selectedObjIdx,!0))})}),this.el("btn-open-rom-play").addEventListener("click",()=>this.el("file-input").click()),this.el("btn-play-restart").addEventListener("click",()=>{this.audio.unlock().then(h=>{h&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.enterPlayMode(!0)}),this.el("btn-app-reload").addEventListener("click",()=>{"serviceWorker"in navigator?navigator.serviceWorker.getRegistration().then(h=>h==null?void 0:h.update().catch(()=>{})).catch(()=>{}).finally(()=>window.location.reload()):window.location.reload()}),this.el("btn-hud-rematch").addEventListener("click",()=>{this.audio.unlock().then(h=>{h&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.combat.resetMatch()}),this.el("btn-play-fullscreen").addEventListener("click",()=>{this.audio.unlock().then(h=>{h&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.el("app-layout").classList.add("fullscreen-play"),this.el("sidebar").classList.remove("open"),this.viewer.triggerResize()}),this.el("btn-exit-fs").addEventListener("click",()=>{this.el("app-layout").classList.remove("fullscreen-play"),this.viewer.triggerResize()}),this.el("btn-attract-demo").addEventListener("click",()=>{this.romSet&&(this.attractDemo.active?this.stopAttractDemo():this.audio.unlock().then(()=>{this.startAttractDemo()}))}),this.el("btn-exit-attract").addEventListener("click",h=>{h.stopPropagation(),this.stopAttractDemo()}),window.addEventListener("keydown",h=>{this.attractDemo.active&&!h.metaKey&&!h.ctrlKey&&!h.altKey&&(h.preventDefault(),this.stopAttractDemo())}),this.el("viewport").addEventListener("pointerdown",()=>{this.attractDemo.active&&this.stopAttractDemo()}),this.el("play-p1-select").addEventListener("change",h=>{this.p1FighterId=h.target.value,this.el("p1-fighter-select").value=this.p1FighterId,this.enterPlayMode(!0)}),this.el("play-p1-mode-select").addEventListener("change",h=>{this.p1CpuEnabled=h.target.value==="cpu",!this.p1CpuEnabled&&!this.moveTester.isAutoRunning&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1)}),this.el("play-p2-select").addEventListener("change",h=>{this.p2FighterId=h.target.value,this.el("p2-fighter-select").value=this.p2FighterId,this.enterPlayMode(!0)}),this.el("play-diff-select").addEventListener("change",h=>{this.cpuDifficulty=h.target.value,this.combat.setDifficulty(this.cpuDifficulty),this.input.setLocal2P(this.cpuDifficulty==="human")}),this.el("play-timer-select").addEventListener("change",h=>{const g=Number(h.target.value);this.combat.setRoundTimeLimit(Number.isFinite(g)?g:30)}),this.el("play-ring-size-select").addEventListener("change",h=>{const g=h.target.value,v=fi.find(f=>f.id===this.stageRingId);this.combat.setRingSizeMode(g,(v==null?void 0:v.ringIds)!==null);const m=g==="8"?1:g==="12"?1.5:g==="16"?2:2.5;this.viewer.setStageRingScale(m)}),this.el("play-ring-select").addEventListener("change",h=>{this.stageRingId=h.target.value,this.el("stage-ring-select").value=this.stageRingId;const g=fi.find(v=>v.id===this.stageRingId);if(g){this.selectedBgmSlot=g.bgmSlot;const v=this.el("play-bgm-select");Array.from(v.options).some(m=>Number(m.value)===g.bgmSlot)&&(v.value=String(g.bgmSlot))}this.enterPlayMode(!0)});const t=(h,g=!0)=>{this.viewer.setQualityPreset(h),this.el("play-quality-select").value=h;const v=h==="high"?2:h==="balanced"?1.5:1,m=this.el("dpr-cap");if(Array.from(m.options).some(f=>Number(f.value)===v)&&(m.value=String(v)),g)try{window.localStorage.setItem(hd,h)}catch{}};this.el("play-quality-select").addEventListener("change",h=>{const g=h.target.value;t(g,!0)});try{const h=window.localStorage.getItem(hd);(h==="high"||h==="balanced"||h==="low")&&t(h,!1)}catch{}this.el("chk-play-sfx").addEventListener("change",h=>{this.playSfxEnabled=h.target.checked,this.updateAudioPillUi()}),this.el("chk-play-bgm").addEventListener("change",h=>{this.playBgmEnabled=h.target.checked,this.audio.unlock().then(()=>{this.bgm.setEnabled(this.playBgmEnabled&&this.isPlayMode,this.audio.getContext()),this.playBgmEnabled&&this.isPlayMode&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-bgm-select").addEventListener("change",h=>{this.selectedBgmSlot=Number(h.target.value)||10,this.audio.unlock().then(()=>{this.playBgmEnabled&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-vol-slider").addEventListener("input",h=>{const g=Number(h.target.value);this.el("play-vol-val").textContent=`${g}%`,this.audio.setVolume(g/100)}),this.el("play-bgm-vol-slider").addEventListener("input",h=>{const g=Number(h.target.value);this.el("play-bgm-vol-val").textContent=`${g}%`,this.bgm.setVolume(g/100)});const e="vf1_stage_voffset_pct",i=(h,g=!0)=>{const v=Math.max(-30,Math.min(35,Math.round(h)));if(this.viewer.setStageVerticalOffset(v),this.el("play-stage-y-slider").value=String(v),this.el("play-stage-y-val").textContent=`${v>0?"+":""}${v}%`,g)try{localStorage.setItem(e,String(v))}catch{}};let n=0;try{const h=localStorage.getItem(e);h!==null&&Number.isFinite(Number(h))?n=Number(h):(c=window.matchMedia)!=null&&c.call(window,"(pointer: coarse)").matches&&window.innerHeight>window.innerWidth&&(n=14)}catch{}i(n,!1),this.el("play-stage-y-slider").addEventListener("input",h=>{i(Number(h.target.value))}),this.el("btn-stage-y-down").addEventListener("click",()=>{i(this.viewer.getStageVerticalOffset()-2)}),this.el("btn-stage-y-up").addEventListener("click",()=>{i(this.viewer.getStageVerticalOffset()+2)}),this.el("btn-stage-y-reset").addEventListener("click",()=>{i(0)}),this.el("btn-test-sfx").addEventListener("click",()=>{this.audio.unlock().then(h=>{h&&(this.playCombatSfx({kind:"victory",fighterId:this.p1FighterId}),this.startPlayBgmIfReady()),this.updateAudioPillUi()})}),this.el("btn-audio-pill").addEventListener("click",h=>{h.stopPropagation(),this.audio.isRunning()&&!this.audioUserMuted&&(this.playSfxEnabled||this.playBgmEnabled)?(this.audioUserMuted=!0,this.playSfxEnabled=!1,this.playBgmEnabled=!1,this.el("chk-play-sfx").checked=!1,this.el("chk-play-bgm").checked=!1,this.bgm.setEnabled(!1,this.audio.getContext()),this.updateAudioPillUi()):(this.audioUserMuted=!1,this.playSfxEnabled=!0,this.playBgmEnabled=!0,this.el("chk-play-sfx").checked=!0,this.el("chk-play-bgm").checked=!0,this.audio.unlock().then(v=>{v&&(this.bgm.setEnabled(!0,this.audio.getContext()),this.startPlayBgmIfReady(),this.playCombatSfx({kind:"roundGo"})),this.updateAudioPillUi()}))}),(p=document.getElementById("btn-hud-pause"))==null||p.addEventListener("click",h=>{h.stopPropagation(),this.isPaused=!this.isPaused;const g=document.getElementById("btn-hud-pause");g&&(g.textContent=this.isPaused?"▶":"⏸",g.classList.toggle("paused",this.isPaused),g.title=this.isPaused?"再開":"一時停止")}),this.el("chk-touch-pad").addEventListener("change",h=>{this.showTouchPad=h.target.checked,this.el("virtual-pad").classList.toggle("visible",this.showTouchPad),this.el("btn-vpad-quick-edit").classList.toggle("visible",this.showTouchPad),!this.showTouchPad&&this.vpadEditMode&&this.setVPadEditMode(!1),this.updatePlayBottomHint()}),this.el("chk-play-30fps").addEventListener("change",h=>{const g=h.target.checked?30:0;this.el("fps-cap").value=String(g),this.viewer.updateOptions({fpsCap:g})}),this.el("chk-spectate-mode").addEventListener("change",h=>{const g=h.target.checked;this.spectateMode=g,this.spectateNextTimer=0,g?((this.cpuDifficulty==="human"||this.cpuDifficulty.startsWith("debug_"))&&(this.cpuDifficulty="normal",this.el("play-diff-select").value="normal",this.input.setLocal2P(!1)),this.p1CpuEnabled=!0,this.el("play-p1-mode-select").value="cpu",this.startRandomSpectateBout()):(this.input.resetExternalPadState(),this.wasAutoTesting=!1)}),this.input.onRematchShortcut(()=>{this.isPlayMode&&this.combat.phase==="match_end"&&this.combat.resetMatch()});const a=()=>{if(!this.audioUserMuted){if(this.audio.isRunning()){window.removeEventListener("pointerdown",a,!0),window.removeEventListener("keydown",a,!0),window.removeEventListener("touchstart",a,!0),window.removeEventListener("click",a,!0);return}this.audio.unlock().then(h=>{h&&!this.audioUserMuted&&(this.startPlayBgmIfReady(),window.removeEventListener("pointerdown",a,!0),window.removeEventListener("keydown",a,!0),window.removeEventListener("touchstart",a,!0),window.removeEventListener("click",a,!0)),this.updateAudioPillUi()})}};window.addEventListener("pointerdown",a,!0),window.addEventListener("keydown",a,!0),window.addEventListener("touchstart",a,!0),window.addEventListener("click",a,!0),this.audio.onStatusChange(()=>{this.startPlayBgmIfReady(),this.updateAudioPillUi()}),window.__vf1AudioDebug=()=>({state:this.audio.getState(),running:this.audio.isRunning(),voicesPlayed:this.audio.getVoicesPlayed(),volume:this.audio.getVolume(),sfxEnabled:this.playSfxEnabled,bgmPlaying:this.bgm.isPlaying(),bgmSlot:this.bgm.getCurrentSlotId(),bgmNotes:this.bgm.getNotesTriggered(),bgmTracks:this.bgm.tracks.length}),this.moveTester.onStatusChange=()=>this.renderMoveTesterList(),this.el("chk-input-hud").addEventListener("change",h=>{this.showInputMonitor=h.target.checked,this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor)}),this.el("btn-mt-run-all").addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runAll(this.combat))}),this.el("btn-mt-stop").addEventListener("click",()=>{this.moveTester.stopAuto(),this.input.resetExternalPadState(),this.wasAutoTesting=!1}),this.viewer.onCombatStep(()=>{if(!this.isPlayMode)return null;if(this.attractDemo.active){const T=this.attractDemo.step();if(!T)return null;T.sceneSwap&&this.romSet&&this.catalog&&this.loadAttractScene(T.sceneSwap),this.renderAttractUi(T.ui);for(const S of T.sfxEvents)this.playCombatSfx(S);if(T.act==="demo_bout"){const S=this.viewer.getRigs();this.combat.replayEnabled=!1;const k=this.combat.computeAttractP1Input();this.combat.step(k,null,S.p1,S.p2),this.combat.consumeSparks();for(const P of this.combat.consumeSfx())this.playCombatSfx(P);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.combat.getRenderFrame()}if(T.pairPoses){const S=(k,P)=>{k.fighterId=P.fighterId,k.x=P.x,k.y=P.y,k.z=P.z,k.vx=P.vx,k.vy=P.vy,k.vz=P.vz,k.facingYaw=P.facingYaw,k.state=P.state,k.stateFrame=P.stateFrame,k.moveId=P.moveId,k.moveFrame=P.moveFrame,k.hitstunLow=P.hitstunLow,k.postThrowDown=!!P.postThrowDown,k.airLandBounce=!!P.airLandBounce,k.throwAttackerId=P.throwAttackerId,k.activeThrowSlot=P.activeThrowSlot,k.victoryVariant=P.victoryVariant??0,k.directRomMotion=P.directRomMotion,k.hatKnockedOff=!1,k.hatKnockImpulse=null};S(this.combat.p1,T.pairPoses.p1),S(this.combat.p2,T.pairPoses.p2)}return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:T.camera}}this.spectateMode&&this.combat.phase==="match_end"?(this.spectateNextTimer++,this.spectateNextTimer>=210&&(this.spectateNextTimer=0,this.startRandomSpectateBout())):this.spectateNextTimer=0;const h=this.viewer.getRigs(),g=this.combat.p2.x>=this.combat.p1.x,v=this.combat.phase==="fighting",m=v?this.moveTester.produceAutoInput(this.combat):null,f=v&&!m&&(this.p1CpuEnabled||this.spectateMode)?this.combat.computeAttractP1Input():null,x=m||f?null:this.input.sampleP1(g),M=m??f??x,_=v&&this.cpuDifficulty==="human"&&!m?this.input.sampleP2(!g):null;if(m||f?(this.input.renderExternalPadState(M,g),this.wasAutoTesting=!0):(this.wasAutoTesting||!v)&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1),this.isPaused)return this.combat.getRenderFrame();this.combat.replayEnabled=!this.moveTester.isAutoRunning,this.combat.step(M,_,h.p1,h.p2),this.moveTester.observeAfterStep(this.combat.p1,x,this.combat.p2),this.combat.consumeSparks();for(const T of this.combat.consumeSfx())this.playCombatSfx(T);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.renderInputMonitorHud(M,g),this.combat.getRenderFrame()}),this.el("btn-mobile-menu").addEventListener("click",()=>{this.el("sidebar").classList.toggle("open")});const r=this.el("file-input");this.el("btn-pick-file").addEventListener("click",()=>r.click()),this.el("btn-open-rom").addEventListener("click",()=>r.click()),this.el("btn-open-rom-2").addEventListener("click",()=>r.click()),this.el("btn-retry-dev").addEventListener("click",()=>this.tryAutoLoadDevRom()),this.el("btn-clear-rom-cache").addEventListener("click",async()=>{await wl(),this.romCachedInBrowser=!1,this.bgm.stop(),this.populateRomInspector(),this.el("load-status").textContent="ブラウザ保存済み ROM キャッシュを削除しました。新しい ROM ZIP をドラッグ＆ドロップまたは選択してください。",this.el("drop-overlay").classList.remove("hidden")}),r.addEventListener("change",async()=>{var g;const h=(g=r.files)==null?void 0:g[0];h&&await this.loadFromBlob(h,h.name),r.value=""});const o=this.el("drop-card");window.addEventListener("dragover",h=>{h.preventDefault(),o.classList.add("dragover")}),window.addEventListener("dragleave",()=>{o.classList.remove("dragover")}),window.addEventListener("drop",async h=>{var v,m;h.preventDefault(),o.classList.remove("dragover");const g=(m=(v=h.dataTransfer)==null?void 0:v.files)==null?void 0:m[0];g&&await this.loadFromBlob(g,g.name)}),this.el("btn-mode-versus").addEventListener("click",()=>{this.arenaVersus=!0,this.el("btn-mode-versus").className="btn active-pose",this.el("btn-mode-solo").className="btn secondary",this.el("p2-fighter-wrap").style.display="flex",this.rebuildArena(!0)}),this.el("btn-mode-solo").addEventListener("click",()=>{this.arenaVersus=!1,this.el("btn-mode-solo").className="btn active-pose",this.el("btn-mode-versus").className="btn secondary",this.el("p2-fighter-wrap").style.display="none",this.rebuildArena(!0)}),this.el("p1-fighter-select").addEventListener("change",h=>{this.p1FighterId=h.target.value,this.el("play-p1-select").value=this.p1FighterId,this.rebuildArena(!1)}),this.el("p2-fighter-select").addEventListener("change",h=>{this.p2FighterId=h.target.value,this.el("play-p2-select").value=this.p2FighterId,this.rebuildArena(!1)}),this.el("stage-ring-select").addEventListener("change",h=>{this.stageRingId=h.target.value,this.el("play-ring-select").value=this.stageRingId,this.rebuildArena(!1)}),document.querySelectorAll("[data-pose]").forEach(h=>{h.addEventListener("click",()=>{const g=h.dataset.pose;if(this.p1Pose=g,this.p2Pose=g==="punch"||g==="kick"?"guard":g,this.viewer.setCustomArenaMotion(null),this.viewer.setPoses(this.p1Pose,this.p2Pose),document.querySelectorAll("[data-pose]").forEach(v=>{v.className=v===h?"btn btn-sm active-pose":"btn btn-sm secondary"}),(g==="punch"||g==="kick")&&this.romSet&&this.pcmCatalog){const v=this.romSet.multiPcmBanks[1],m=this.pcmCatalog.byChip[1];if(v&&m&&m.length>6){const f=g==="punch"?m[3]:m[5];this.audio.unlock().then(x=>{x&&this.audio.triggerOneShot(v.data,f,32e3)})}}})});const l=(h,g)=>{if(!this.motionCatalog)return;const m=(h===1?this.motionCatalog.bank1:this.motionCatalog.bank2).get(g);m&&(this.p1Pose="stance",this.viewer.setCustomArenaMotion(m),this.el("rom-motion-bank").value=String(h),this.el("rom-motion-id").value=String(g))};this.el("rom-motion-preset").addEventListener("change",h=>{const[g,v]=h.target.value.split(":");l(Number(g)===2?2:1,Number(v))});const d=h=>{if(!this.motionCatalog)return;const g=Number(this.el("rom-motion-bank").value)===2?2:1,v=g===1?this.motionCatalog.bank1:this.motionCatalog.bank2,m=Array.from(v.keys()).sort((_,T)=>_-T);if(m.length===0)return;const f=Number(this.el("rom-motion-id").value)||0,x=m.indexOf(f),M=x>=0?(x+h+m.length)%m.length:0;l(g,m[M])};this.el("btn-motion-prev").addEventListener("click",()=>d(-1)),this.el("btn-motion-next").addEventListener("click",()=>d(1)),this.el("rom-motion-id").addEventListener("change",h=>{const g=Number(this.el("rom-motion-bank").value)===2?2:1;l(g,Number(h.target.value)||0)}),this.el("rom-motion-bank").addEventListener("change",()=>{const h=Number(this.el("rom-motion-bank").value)===2?2:1;l(h,h===1?18:1)}),this.el("btn-reset-arena-cam").addEventListener("click",()=>this.viewer.resetCameraView()),this.el("pcm-chip-select").addEventListener("change",h=>{this.selectedPcmChip=Number(h.target.value),this.selectedSampleIdx=0,this.rebuildPcmList(),this.previewSelectedSample(!1)}),this.el("btn-pcm-play").addEventListener("click",()=>this.previewSelectedSample(!0)),this.el("btn-pcm-stop").addEventListener("click",()=>this.audio.stop()),this.el("chk-pcm-loop").addEventListener("change",h=>{this.pcmLoop=h.target.checked}),this.el("pcm-rate").addEventListener("change",h=>{this.pcmSampleRate=Number(h.target.value),this.previewSelectedSample(!0)}),this.el("pcm-pitch").addEventListener("input",h=>{this.pcmPitch=Number(h.target.value),this.el("pcm-pitch-val").textContent=`${this.pcmPitch>0?"+":""}${this.pcmPitch} st`}),this.el("bank-select").addEventListener("change",h=>{this.stopMorph(),this.selectedBank=Number(h.target.value),this.selectedObjIdx=0,this.rebuildObjectList(),this.selectObject(this.selectedBank,0,!0)}),this.el("btn-prev-obj").addEventListener("click",()=>this.stepObject(-1)),this.el("btn-next-obj").addEventListener("click",()=>this.stepObject(1)),this.el("obj-index-input").addEventListener("change",h=>{this.stopMorph();const g=Math.max(0,Number(h.target.value)||0);this.selectObject(this.selectedBank,g,!0)}),this.el("min-polys-slider").addEventListener("input",h=>{this.minPolysFilter=Number(h.target.value),this.el("filter-val").textContent=String(this.minPolysFilter),this.rebuildObjectList()}),this.el("btn-morph-play").addEventListener("click",()=>{this.morphPlaying=!this.morphPlaying,this.updateMorphUi()}),this.el("morph-slider").addEventListener("input",h=>{if(!this.activeMorphSeq)return;this.morphPlaying=!1;const g=Number(h.target.value);this.morphFrameFloat=g,this.selectObject(this.activeMorphSeq.bankIndex,this.activeMorphSeq.startObjectIndex+g,!1),this.updateMorphUi()}),this.el("shading-mode").addEventListener("change",h=>{this.viewer.updateOptions({shadingMode:h.target.value})}),this.el("palette-select").addEventListener("change",h=>{const g=h.target.value,v=ls.find(m=>m.id===g);v&&(this.selectedPalette=v,this.viewer.applyPalette(v,"p1"),this.el("tab-browse").classList.contains("active")&&this.selectObject(this.selectedBank,this.selectedObjIdx,!1))}),this.el("fps-cap").addEventListener("change",h=>{const g=Number(h.target.value)===30?30:0;this.el("chk-play-30fps").checked=g===30,this.viewer.updateOptions({fpsCap:g})}),this.el("axis-orient").addEventListener("change",h=>{this.viewer.updateOptions({orientation:h.target.value}),this.viewer.resetCameraView()}),this.el("dpr-cap").addEventListener("change",h=>{this.viewer.updateOptions({dprCap:Number(h.target.value)})}),this.el("chk-rotate").addEventListener("change",h=>this.viewer.updateOptions({autoRotate:h.target.checked})),this.el("chk-shadow").addEventListener("change",h=>this.viewer.updateOptions({showShadow:h.target.checked})),this.el("chk-wire").addEventListener("change",h=>this.viewer.updateOptions({wireframe:h.target.checked})),this.el("chk-normals").addEventListener("change",h=>this.viewer.updateOptions({showNormals:h.target.checked})),this.el("chk-double").addEventListener("change",h=>this.viewer.updateOptions({doubleSided:h.target.checked})),this.el("chk-grid").addEventListener("change",h=>this.viewer.updateOptions({showGrid:h.target.checked}));const u=()=>{const h=Number(this.el("light-az").value),g=Number(this.el("light-el").value);this.el("light-az-val").textContent=`${h}°`,this.el("light-el-val").textContent=`${g}°`,this.viewer.setLightAngle(h,g)};this.el("light-az").addEventListener("input",u),this.el("light-el").addEventListener("input",u),this.el("btn-reset-cam").addEventListener("click",()=>this.viewer.resetCameraView()),window.addEventListener("keydown",h=>{h.target instanceof HTMLInputElement||h.target instanceof HTMLSelectElement||this.el("tab-browse").classList.contains("active")&&(h.key==="ArrowRight"?this.stepObject(1):h.key==="ArrowLeft"?this.stepObject(-1):h.key===" "&&this.activeMorphSeq&&(h.preventDefault(),this.morphPlaying=!this.morphPlaying,this.updateMorphUi()))}),this.viewer.onTelemetry(h=>{const g=this.el("hud-fps");g.textContent=`${h.fps.toFixed(1)} FPS`,g.classList.toggle("warn",h.fps<28),this.el("hud-framems").textContent=`CPU render: ${h.frameMs.toFixed(2)} ms`,this.el("hud-tris").textContent=`Tris: ${h.triangles.toLocaleString()} | Calls: ${h.drawCalls}`,this.el("hud-dpr").textContent=`DPR: ${h.dpr.toFixed(2)}x | Cap: ${h.targetFpsCap===30?"30Hz VF1":"Native"}`}),this.viewer.onMorphTick(h=>{if(!this.morphPlaying||!this.activeMorphSeq)return;this.morphFrameFloat=(this.morphFrameFloat+h*this.morphFps)%this.activeMorphSeq.length;const g=Math.floor(this.morphFrameFloat),v=this.activeMorphSeq.startObjectIndex+g;v!==this.selectedObjIdx&&this.selectObject(this.activeMorphSeq.bankIndex,v,!1),this.el("morph-slider").value=String(g),this.el("morph-frame-label").textContent=`${g+1} / ${this.activeMorphSeq.length}`})}async tryAutoLoadDevRom(){const t=this.el("load-status");t.textContent="ブラウザ内キャッシュ（IndexedDB）を確認中...";const e=await Rh();if(e)try{t.textContent=`保存済みROMを自動起動中: ${e.name} ...`,this.romCachedInBrowser=!0,this.ingestRomBuffer(e.buffer,e.name);return}catch{await wl(),this.romCachedInBrowser=!1}{t.textContent="初回のみお手持ちの VF1 ROM ZIP をドラッグ＆ドロップまたは選択してください（ブラウザ内に自動保存され、次回から自動起動します）。";return}}async loadFromBlob(t,e){const i=this.el("load-status");this.el("drop-overlay").classList.remove("hidden"),i.textContent=`解凍・解析中: ${e} (${(t.size/1024/1024).toFixed(2)} MB)...`;try{const n=await t.arrayBuffer();this.ingestRomBuffer(n,e);const a=await Ch(e,n);this.romCachedInBrowser=a,this.populateRomInspector()}catch(n){i.textContent=`読込エラー: ${n instanceof Error?n.message:String(n)}`}}ingestRomBuffer(t,e){const i=Th(t,e),n=Vg(i.polyBanks),a=Wg(i.multiPcmBanks),r=Jg(i);this.romSet=i,this.catalog=n,this.pcmCatalog=a,this.motionCatalog=r,this.bgm.loadFromRom(i,a);const o=this.el("play-bgm-select");o.innerHTML="";for(const d of this.bgm.tracks){const u=document.createElement("option");u.value=String(d.slotId),u.textContent=d.label,o.appendChild(u)}if(this.bgm.tracks.length>0){const d=fi.find(c=>c.id===this.stageRingId)??fi[0],u=this.bgm.tracks.find(c=>c.slotId===d.bgmSlot);this.selectedBgmSlot=u?u.slotId:this.bgm.tracks[0].slotId,o.value=String(this.selectedBgmSlot)}this.viewer.setTgpSinLut(i.tgpSinLut),this.viewer.setMotionCatalog(r),this.combat.setMotionCatalog(r),this.viewer.setLightAngle(35,52),this.el("drop-overlay").classList.add("hidden"),this.el("rom-badge").textContent=`${n.objects.length.toLocaleString()} MESH · ${r.totalDecoded} MOT`;const l=this.el("bank-select");l.innerHTML="";for(const d of i.polyBanks){const u=document.createElement("option");u.value=String(d.bankIndex),u.textContent=`${d.label} (${n.byBank[d.bankIndex].length})`,l.appendChild(u)}this.populateRomInspector(),this.rebuildObjectList(),this.rebuildPcmList(),this.previewSelectedSample(!1),this.enterPlayMode(!0)}shortFighterName(t){return t.replace(/^\[[^\]]+\]\s*/,"").replace(/\s*\([^)]*\)/g,"").trim().toUpperCase()}enterPlayMode(t){var c,p;if(!this.romSet||!this.catalog)return;this.isPlayMode=!0,this.arenaVersus=!0,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("viewport-wrap").classList.add("playing"),this.input.setEnabled(!0),this.input.setLocal2P(this.cpuDifficulty==="human");const e=Ge.find(h=>h.id===this.p1FighterId)??Ge[0];let i=Ge.find(h=>h.id===this.p2FighterId)??Ge[8];if(i.id===e.id){const h=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,g=Ge.find(v=>v.id===h);g&&(i=g)}const n=this.getPalette(e.defaultPaletteId),a=i.id===e.id?this.getPalette("akira-2p"):this.getPalette(i.defaultPaletteId),r=fi.find(h=>h.id===this.stageRingId)??fi[0],o=this.viewer.displayFighterArena(this.romSet,this.catalog,e,n,i,a,r.ringIds,this.getPalette("vf1-arcade"),!1,r.id);this.combat.setRingBounds(r.ringIds!==null);const l=this.el("play-ring-size-select").value||"12",d=l==="8"?1:l==="12"?1.5:l==="16"?2:2.5;this.viewer.setStageRingScale(d),this.combat.setDifficulty(this.cpuDifficulty),t&&this.combat.resetMatch(this.shortFighterName(e.name),this.shortFighterName(i.name),e.id,i.id),this.el("cmd-list-title").textContent=`${this.shortFighterName(e.name)} — Command List`;const u=Tv(e.id);this.el("play-cmd-list").innerHTML=u.map(([h,g])=>`<span class="ck">${h}</span><span class="cv">${g}</span>`).join(""),this.moveTester.fighterId!==e.id||this.moveTester.cases.length===0?this.moveTester.setFighter(e.id):this.moveTester.stopAuto(),this.viewer.setPlayMode(!0),this.lastHudKey="",this.renderArcadeHud(this.combat.getHudSnapshot()),this.startPlayBgmIfReady(),this.updateAudioPillUi(),this.el("play-kv").innerHTML=`
      <span class="k">Matchup</span><span class="v">${this.shortFighterName(e.name)} vs ${this.shortFighterName(i.name)}</span>
      <span class="k">ROM Motions</span><span class="v">${((c=this.motionCatalog)==null?void 0:c.totalDecoded)??0} AM2 Clips (43-ch ROM)</span>
      <span class="k">ROM Audio</span><span class="v">${this.bgm.tracks.length} 68k BGM + ${((p=this.pcmCatalog)==null?void 0:p.totalSamples)??0} MultiPCM</span>
      <span class="k">ROM Tris</span><span class="v">${o.totalTriangles.toLocaleString()} tris (${o.partCount} parts)</span>
      <span class="k">Ring Out</span><span class="v">${r.ringIds?"Active (8m×8m Edge)":"Off (No Ring)"}</span>
    `,this.updatePlayBottomHint()}startPlayBgmIfReady(){if(!this.isPlayMode||!this.playBgmEnabled)return;const t=this.audio.getContext();!t||t.state!=="running"||(!this.bgm.isPlaying()||this.bgm.getCurrentSlotId()!==this.selectedBgmSlot)&&this.bgm.playTrack(this.selectedBgmSlot,t)}startAttractDemo(){if(!(!this.romSet||!this.catalog)){if(this.isPlayMode||this.enterPlayMode(!1),this.moveTester.stopAuto(),this.input.setEnabled(!1),this.attractSavedBgmSlot=this.selectedBgmSlot,this.attractDemo.start(),this.lastAttractUiKey="",this.el("viewport-wrap").classList.add("attract-mode"),this.el("attract-overlay").classList.add("visible"),this.el("btn-attract-demo").textContent="■ オープニングデモ終了",this.el("sidebar").classList.remove("open"),this.playBgmEnabled){const t=this.audio.getContext();if(t&&t.state==="running"){const e=this.bgm.tracks.find(i=>i.slotId===19)??this.bgm.tracks.find(i=>i.slotId===20)??this.bgm.tracks.find(i=>i.slotId===6)??this.bgm.tracks.find(i=>i.slotId===1)??this.bgm.tracks[0];e&&this.bgm.playTrack(e.slotId,t)}}this.updateAudioPillUi()}}stopAttractDemo(){this.attractDemo.active&&(this.attractDemo.stop(),this.combat.p1.directRomMotion=void 0,this.combat.p2.directRomMotion=void 0,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("attract-overlay").classList.remove("visible"),this.el("btn-attract-demo").textContent="🎬 オープニングデモ (Attract Demo)",this.selectedBgmSlot=this.attractSavedBgmSlot,this.enterPlayMode(!0))}loadAttractScene(t){if(!this.romSet||!this.catalog)return;const e=Ge.find(o=>o.id===t.p1Id)??Ge[0],i=Ge.find(o=>o.id===t.p2Id)??Ge[7],n=fi.find(o=>o.id===t.stageRingId)??fi[0];this.viewer.displayFighterArena(this.romSet,this.catalog,e,this.getPalette(e.defaultPaletteId),i,this.getPalette(i.defaultPaletteId),n.ringIds,this.getPalette("vf1-arcade"),!1,n.id),this.viewer.setPlayMode(!0);const a=this.el("play-ring-size-select").value||"12",r=a==="8"?1:a==="12"?1.5:a==="16"?2:2.5;this.viewer.setStageRingScale(r),this.combat.setRingBounds(n.ringIds!==null),this.combat.setDifficulty("hard"),t.startDemoBout?(this.combat.resetMatch(this.shortFighterName(e.name),this.shortFighterName(i.name),e.id,i.id),this.combat.phase="fighting",this.combat.phaseFrame=0,this.combat.bannerTitle="",this.combat.bannerSub="",this.el("viewport-wrap").classList.remove("attract-solo")):this.el("viewport-wrap").classList.add("attract-solo")}renderAttractUi(t){const e=`${t.showTitle?1:0}|${t.profileName}|${t.showDemoBadge?1:0}`;if(e===this.lastAttractUiKey)return;this.lastAttractUiKey=e,this.el("attract-title-box").classList.toggle("visible",t.showTitle),this.el("attract-profile-box").classList.toggle("visible",t.profileName.length>0),t.profileName.length>0&&(this.el("attract-prof-name").textContent=t.profileName,this.el("attract-prof-style").textContent=t.profileStyle,this.el("attract-prof-country").textContent=t.profileCountry),this.el("attract-demo-badge").classList.toggle("visible",t.showDemoBadge)}exitPlayMode(){this.attractDemo.active&&(this.attractDemo.stop(),this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("attract-overlay").classList.remove("visible"),this.el("btn-attract-demo").textContent="🎬 オープニングデモ (Attract Demo)"),this.isPlayMode=!1,this.moveTester.stopAuto(),this.bgm.stop(),this.input.setEnabled(!1),this.el("viewport-wrap").classList.remove("playing"),this.el("app-layout").classList.remove("fullscreen-play"),this.el("hud-bottom").style.display="flex",this.viewer.setPlayMode(!1),this.viewer.triggerResize(),this.updateAudioPillUi()}updatePlayBottomHint(){const t=this.el("hud-bottom");if(this.showTouchPad){t.style.display="none";return}t.style.display="flex",t.textContent=this.cpuDifficulty==="human"?"1P: WASD + J(P)/K(K)/L(G) · 投げ: J+L / U · 2P: Arrows + N/M/, · 投げ: N+, / .":"Move: A/D/W/S · P: J · K: K · G: L · 投げ: P+G (J+L / U) · ↖+K: サマーソルト · ダウン攻撃: ↑+P / ↓+P"}renderMoveTesterList(){const t=this.el("mt-list"),e=this.el("mt-summary"),i=this.moveTester.cases;let n=0,a=0,r=0;for(const l of i){const d=this.moveTester.results.get(l.id);(d==null?void 0:d.auto)==="pass"&&n++,(d==null?void 0:d.auto)==="fail"&&a++,d!=null&&d.manual&&r++}const o=a>0?` · NG:${a}`:"";e.textContent=`自動: ${n}/${i.length} PASS${o} · 手動: ${r}/${i.length} OK`,t.innerHTML="";for(const l of i){const d=this.moveTester.results.get(l.id)??{auto:"idle",manual:!1,detail:""},u=document.createElement("div");u.className=`mt-row${d.auto==="running"?" running":""}`;const c=document.createElement("div");c.className="mt-info";const p=document.createElement("div");p.className="mt-name",p.textContent=l.name;const h=document.createElement("div");h.className="mt-cmd",h.textContent=d.detail?`${l.command} · ${d.detail}`:l.command,c.append(p,h);const g=document.createElement("div");g.className="mt-badges";const v=document.createElement("span");v.className=`mt-pill ${d.auto}`,v.textContent=d.auto==="pass"?"自動✓":d.auto==="fail"?"自動NG":d.auto==="running"?"実行中":"自動-";const m=document.createElement("span");m.className=`mt-pill ${d.manual?"pass":"idle"}`,m.textContent=l.expectNoThrow?"仕様":d.manual?"手動✓":"手動-";const f=document.createElement("button");f.type="button",f.className="btn secondary btn-sm mt-run-btn",f.textContent="▶",f.title=`${l.name} を自動入力テスト`,f.addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runSingle(l.id,this.combat))}),g.append(v,m,f),u.append(c,g),t.appendChild(u)}}renderInputMonitorHud(t,e){const i=this.el("input-monitor-hud");if(!this.showInputMonitor){i.classList.add("hidden");return}i.classList.remove("hidden");const{arrow:n}=jv(t,e),a=t.p||t.pPressed,r=t.k||t.kPressed,o=t.g||t.gPressed,l=this.moveTester.isAutoRunning?"AUTO":this.p1CpuEnabled?"1P CPU":"MANUAL",d=this.moveTester.isAutoRunning?this.moveTester.activeAutoLabel:this.combat.p1.lastMoveLabel||this.combat.p1.state.toUpperCase(),u=`${l}|${n}|${a?1:0}${r?1:0}${o?1:0}|${d}`;if(u===this.lastInputHudKey)return;this.lastInputHudKey=u;const c=this.el("im-mode");c.textContent=l,c.className=`im-badge ${this.moveTester.isAutoRunning||this.p1CpuEnabled?"auto":"manual"}`,this.el("im-arrow").textContent=n,this.el("im-btn-p").classList.toggle("lit",a),this.el("im-btn-k").classList.toggle("lit",r),this.el("im-btn-g").classList.toggle("lit",o),this.el("im-move").textContent=d}startRandomSpectateBout(){const t=h=>{const g=h.replace(/-2p$/,"");return g.startsWith("akira")?"akira":g},e=Ge,i=e[Math.floor(Math.random()*e.length)],n=e.filter(h=>t(h.id)!==t(i.id)),a=n.length>0?n:e,r=a[Math.floor(Math.random()*a.length)],o=fi.filter(h=>h.ringIds!==null),l=o.length>0?o:fi,d=l.filter(h=>h.id!==this.stageRingId),u=d.length>0?d:l,c=u[Math.floor(Math.random()*u.length)];this.p1FighterId=i.id,this.p2FighterId=r.id,this.stageRingId=c.id,this.selectedBgmSlot=c.bgmSlot,this.el("play-p1-select").value=i.id,this.el("play-p2-select").value=r.id,this.el("p1-fighter-select").value=i.id,this.el("p2-fighter-select").value=r.id,this.el("play-ring-select").value=c.id,this.el("stage-ring-select").value=c.id;const p=this.el("play-bgm-select");Array.from(p.options).some(h=>Number(h.value)===c.bgmSlot)&&(p.value=String(c.bgmSlot)),this.p1CpuEnabled=!0,this.el("play-p1-mode-select").value="cpu",this.enterPlayMode(!0),this.startPlayBgmIfReady()}renderArcadeHud(t){const e=Math.max(0,Math.min(100,t.p1.hp/t.p1.maxHp*100)),i=Math.max(0,Math.min(100,t.p1.trailHp/t.p1.maxHp*100)),n=Math.max(0,Math.min(100,t.p2.hp/t.p2.maxHp*100)),a=Math.max(0,Math.min(100,t.p2.trailHp/t.p2.maxHp*100)),r=this.moveTester.isAutoRunning||!!t.timerUnlimited,o=[e.toFixed(1),i.toFixed(1),n.toFixed(1),a.toFixed(1),t.p1.wins,t.p2.wins,r?"INF":`${t.timerSec}:${t.timerCentis}`,t.roundNumber,t.bannerTitle,t.bannerSub,t.calloutP1,t.calloutP2,t.p1.lastMove,t.p2.lastMove,t.phase].join("|");if(o===this.lastHudKey)return;this.lastHudKey=o,this.el("hud-p1-name").textContent=t.p1.name,this.el("hud-p2-name").textContent=t.p2.name;const l=this.el("hud-p1-fill");l.style.width=`${e}%`,l.classList.toggle("danger",e<25),this.el("hud-p1-trail").style.width=`${i}%`;const d=this.el("hud-p2-fill");d.style.width=`${n}%`,d.classList.toggle("danger",n<25),this.el("hud-p2-trail").style.width=`${a}%`,this.el("hud-p1-pip-0").classList.toggle("won",t.p1.wins>=1),this.el("hud-p1-pip-1").classList.toggle("won",t.p1.wins>=2),this.el("hud-p2-pip-0").classList.toggle("won",t.p2.wins>=1),this.el("hud-p2-pip-1").classList.toggle("won",t.p2.wins>=2),this.el("hud-round-label").textContent=`ROUND ${t.roundNumber}`;const u=this.el("hud-timer"),c=this.el("hud-timer-sec"),p=this.el("hud-timer-cs-wrap"),h=this.el("hud-timer-cs");r?(c.textContent="∞",p.style.display="none"):(c.textContent=String(t.timerSec).padStart(2,"0"),h.textContent=String(t.timerCentis).padStart(2,"0"),p.style.display=""),u.classList.toggle("low",!r&&t.timerSec<=9),this.el("hud-replay-badge").classList.toggle("visible",t.isReplay),this.el("hud-p1-move").textContent=t.p1.lastMove,this.el("hud-p2-move").textContent=t.p2.lastMove,this.el("hud-p1-callout").textContent=t.calloutP1,this.el("hud-p2-callout").textContent=t.calloutP2;const g=this.el("hud-banner"),v=t.bannerTitle.length>0&&!t.isReplay;g.classList.toggle("visible",v),v&&(this.el("hud-banner-title").textContent=t.bannerTitle,this.el("hud-banner-sub").textContent=t.bannerSub),this.el("btn-hud-rematch").classList.toggle("visible",t.phase==="match_end")}updateAudioPillUi(){const t=document.getElementById("btn-audio-pill");if(!t)return;this.audio.isRunning()&&!this.audioUserMuted&&(this.playSfxEnabled||this.playBgmEnabled)?(t.textContent="🔊",t.title="音声 ON（タップで OFF）",t.className="audio-pill active"):(t.textContent="🔇",t.title=this.audioUserMuted?"音声 OFF（タップで ON）":"タップで音声・BGM を有効化",t.className="audio-pill locked")}playCombatSfx(t){if(!this.playSfxEnabled||!this.romSet||!this.pcmCatalog)return;const e=(d,u=32e3,c=.85,p=0)=>{const h=this.romSet.multiPcmBanks[1],g=this.pcmCatalog.byChip[1];if(!h||!g||g.length===0)return;const v=g.find(m=>m.sampleIndex===d)??g[d%g.length];v&&this.audio.triggerOneShot(h.data,v,u,c,p)},i={akira:[213,214,216,212,215,217,216],"akira-2p":[213,214,216,212,215,217,216],lau:[226,225,222,223,224,223,223],jacky:[221,218,221,220,219,220,220],kage:[247,249,255,253,254,252,251],wolf:[210,207,208,209,211,209,209],dural:[null,null,null,null,null,null,null],sarah:[235,233,232,236,234,236,236],pai:[227,230,227,229,231,229,229],jeffry:[246,242,244,245,243,245,245]},n=24e3,a=16500,r=15750,o=(d,u,c=.78)=>{if(!d||u===void 0)return;const p=d.replace(/-2p$/,""),h=i[p];if(!h)return;const g=h[u];g!=null&&e(g,r,c,0)},l=d=>{const u=t.damage??(t.kind==="hitHeavy"?24:12),c=!!t.isKick,p=t.hitSfxIdx??0;if(d)e(23,n,1,0);else if(p===1)e(48,n,.96,0),e(53,n,.78,0);else if(p===2||p===3)e(50,n,.96,0),e(53,n,.78,0);else if(p===9)e(41,n,.94,0),e(43,n,.78,0);else if(p===10||p===6)e(39,n,.94,0);else if(p===4||p===5||p===8)e(20,n,.96,0);else{const h=u>=40?2:u>=20?1:0,g=c?18+h:21+h;e(g,n,h>=1?.96:.88,0)}t.defenderIsDural&&e(c?15:14,n,.82,0)};switch(t.kind){case"whoosh":{const d=t.whooshTier??"medium";e(d==="light"?1:d==="heavy"?3:2,n,d==="light"?.44:d==="heavy"?.76:.62,0),t.voiceRow!==void 0&&o(t.fighterId,t.voiceRow,.78);break}case"hitLight":l(!1);break;case"hitHeavy":l(!1);break;case"hitCounter":l(!0);break;case"guard":e(8,n,.88,0);break;case"throw":t.voiceRow!==void 0&&o(t.fighterId,t.voiceRow,.88),e(32,n,.55,0);break;case"throwSlam":t.fighterId==="dural"?e(29,n,1,0):(e(29,n,.98,0),e(30,n,.65,0));break;case"matLand":t.isOutside?e(7,n,.65,0):t.fighterId==="dural"?e(29,n,.55,0):e(30,n,.42,0);break;case"ko":t.fromThrow||e(30,n,1,0),e(165,n,.96,0),t.isExcellent&&window.setTimeout(()=>e(181,a,.95,0),750);break;case"ringOut":e(178,a,.98,0);break;case"timeOver":e(168,a,.96,0);break;case"roundStart":{const d=Math.max(1,Math.min(9,t.roundNumber??1));e(205,a,.9,0),window.setTimeout(()=>e(184+d,a,.9,0),420),window.setTimeout(()=>e(183,n,.92,0),820);break}case"roundGo":e(206,n,.98,0);break;case"victory":{const d=(t.fighterId??"akira").replace(/-2p$/,""),u=i[d]??i.akira,c=t.victoryVariant===1?3:t.victoryVariant===2?6:5,p=u[c];p!=null?(e(p,r,.98,0),window.setTimeout(()=>e(176,a,.92,0),1550)):e(176,a,.95,0);break}}}getPalette(t){return ls.find(e=>e.id===t)??ls[0]}rebuildArena(t){if(!this.romSet||!this.catalog)return;const e=Ge.find(d=>d.id===this.p1FighterId)??Ge[0];let i=this.arenaVersus?Ge.find(d=>d.id===this.p2FighterId)??Ge[1]:null;if(i&&i.id===e.id){const d=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,u=Ge.find(c=>c.id===d);u&&(i=u)}const n=this.getPalette(e.defaultPaletteId),a=i&&i.id===e.id?this.getPalette("akira-2p"):this.getPalette((i==null?void 0:i.defaultPaletteId)??"dural-chrome"),r=fi.find(d=>d.id===this.stageRingId)??fi[0],o=this.getPalette("vf1-arcade"),l=this.viewer.displayFighterArena(this.romSet,this.catalog,e,n,i,a,r.ringIds,o,t,r.id);this.el("arena-kv").innerHTML=`
      <span class="k">1P Fighter</span><span class="v">${e.name} (${l.p1Triangles.toLocaleString()} tris)</span>
      <span class="k">2P Fighter</span><span class="v">${i?`${i.name} (${l.p2Triangles.toLocaleString()} tris)`:"Solo Mode"}</span>
      <span class="k">Stage Ring</span><span class="v">${r.ringIds?`${l.stageTriangles.toLocaleString()} tris (Bank 0 #${r.ringIds.join("+#")})`:"Disabled"}</span>
      <span class="k">Total Scene</span><span class="v">${l.totalTriangles.toLocaleString()} tris (${l.partCount} ROM parts)</span>
      <span class="k">Hierarchy</span><span class="v">Pelvis → Torso → Head/Arms &amp; Legs</span>
    `,this.el("hud-bottom").textContent=i?`1v1 Arena: ${e.name} vs ${i.name} · ${l.totalTriangles.toLocaleString()} tris (Real ROM Meshes + Stage Ring)`:`Solo Fighter: ${e.name} · ${l.totalTriangles.toLocaleString()} tris (${l.partCount} ROM parts)`}rebuildPcmList(){if(!this.pcmCatalog)return;const t=this.pcmCatalog.byChip[this.selectedPcmChip]??[];this.el("pcm-count-label").textContent=`${t.length} samples`;const e=this.el("pcm-list");e.innerHTML="";for(let i=0;i<t.length;i++){const n=t[i],a=(n.sampleCount/this.pcmSampleRate*1e3).toFixed(0),r=document.createElement("button");r.className="obj-item",i===this.selectedSampleIdx&&r.classList.add("selected"),r.innerHTML=`
        <span>#${n.sampleIndex} ${n.isLooped?"⟳":"♪"}</span>
        <span class="dim">0x${n.startAddr.toString(16)} · ${a}ms (${n.is12Bit?"12b":"8b"})</span>
      `,r.addEventListener("click",()=>{this.selectedSampleIdx=i,e.querySelectorAll(".obj-item").forEach((o,l)=>{o.classList.toggle("selected",l===i)}),this.previewSelectedSample(!0)}),e.appendChild(r)}}previewSelectedSample(t){if(!this.romSet||!this.pcmCatalog)return;const e=this.romSet.multiPcmBanks[this.selectedPcmChip],i=this.pcmCatalog.byChip[this.selectedPcmChip];if(!e||!i||i.length===0)return;const n=i[Math.max(0,Math.min(this.selectedSampleIdx,i.length-1))],a=t?this.audio.playSample(e.data,n,this.pcmSampleRate,this.pcmLoop,this.pcmPitch):sr(e.data,n);this.drawWaveform(a,n);const r=(n.sampleCount/this.pcmSampleRate*1e3).toFixed(1);this.el("pcm-kv").innerHTML=`
      <span class="k">Chip / Slot</span><span class="v">MultiPCM #${n.chipIndex+1} — Sample #${n.sampleIndex}</span>
      <span class="k">ROM Offset</span><span class="v">0x${n.startAddr.toString(16).padStart(6,"0")} (${n.is12Bit?"12-bit":"8-bit signed"})</span>
      <span class="k">Length</span><span class="v">${n.sampleCount.toLocaleString()} samples (${r} ms)</span>
      <span class="k">Loop Point</span><span class="v">${n.loopPoint.toLocaleString()} (${n.isLooped?"Looped":"One-Shot"})</span>
      <span class="k">ADSR Env</span><span class="v">0x${n.envHex}</span>
    `}drawWaveform(t,e){const i=this.el("wave-canvas"),n=i.getContext("2d");if(!n)return;const a=i.width,r=i.height;n.fillStyle="#060a14",n.fillRect(0,0,a,r),n.strokeStyle="rgba(148, 163, 184, 0.25)",n.beginPath(),n.moveTo(0,r/2),n.lineTo(a,r/2),n.stroke();const o=Math.max(1,Math.floor(t.length/a));n.strokeStyle="#38bdf8",n.beginPath();for(let l=0;l<a;l++){const d=Math.floor(l/a*t.length);let u=1,c=-1;for(let g=0;g<o&&d+g<t.length;g++){const v=t[d+g];v<u&&(u=v),v>c&&(c=v)}const p=(.5-c*.45)*r,h=(.5-u*.45)*r;n.moveTo(l+.5,p),n.lineTo(l+.5,Math.max(h,p+1))}if(n.stroke(),e.isLooped&&e.sampleCount>0){const l=e.loopPoint/e.sampleCount*a;n.strokeStyle="#f59e0b",n.beginPath(),n.moveTo(l,0),n.lineTo(l,r),n.stroke()}}populateRomInspector(){if(!this.romSet||!this.catalog||!this.pcmCatalog)return;const t=this.romSet,e=this.catalog;this.el("rom-summary-kv").innerHTML=`
      <span class="k">Archive</span><span class="v">${t.archiveName}</span>
      <span class="k">Browser Cache</span><span class="v">${this.romCachedInBrowser?"IndexedDB 保存済（次回自動起動）":"未保存（Dev/一時読込）"}</span>
      <span class="k">Uncompressed</span><span class="v">${(t.totalUncompressedSize/1024/1024).toFixed(2)} MB (${t.chips.length} chips)</span>
      <span class="k">Decode + Index</span><span class="v">${(t.parseTimeMs+e.indexTimeMs).toFixed(0)} ms</span>
      <span class="k">3D Objects</span><span class="v">${e.objects.length.toLocaleString()} (${Ge.length} full rigs)</span>
      <span class="k">Poly Records</span><span class="v">${e.totalPolyRecords.toLocaleString()} (Q:${e.totalQuads.toLocaleString()} / T:${e.totalTris.toLocaleString()})</span>
      <span class="k">AM2 Motions</span><span class="v">${this.motionCatalog?`${this.motionCatalog.totalDecoded} clips (B1:${this.motionCatalog.bank1.size} B2:${this.motionCatalog.bank2.size})`:"N/A"}</span>
      <span class="k">MultiPCM Audio</span><span class="v">${this.pcmCatalog.totalSamples} samples (8 MB)</span>
      <span class="k">V60 Roster</span><span class="v">${t.detectedRoster.join(", ")||"N/A"}</span>
      <span class="k">68k Sound Vec</span><span class="v">${t.soundCpuVectors?`SSP 0x${t.soundCpuVectors.ssp.toString(16)} / PC 0x${t.soundCpuVectors.pc.toString(16)}`:"N/A"}</span>
    `;const i=Bn(t.tgpSinLut,Math.PI/6),n=Bn(t.tgpSinLut,Math.PI/4),a=Bn(t.tgpSinLut,Math.PI/2),r=Bn(t.tgpSinLut,Math.PI*1.5);this.el("tgp-lut-kv").innerHTML=`
      <span class="k">Quarter-Wave</span><span class="v">${t.tgpSinLut?"16,384 float32 (0..90°)":"Missing"}</span>
      <span class="k">sin(30°)</span><span class="v">${i.toFixed(6)} (err ${Math.abs(i-.5).toExponential(1)})</span>
      <span class="k">sin(45°)</span><span class="v">${n.toFixed(6)} (err ${Math.abs(n-Math.SQRT1_2).toExponential(1)})</span>
      <span class="k">sin(90°)</span><span class="v">${a.toFixed(6)} (err ${Math.abs(a-1).toExponential(1)})</span>
      <span class="k">sin(270°)</span><span class="v">${r.toFixed(6)} (err ${Math.abs(r+1).toExponential(1)})</span>
    `,this.el("chip-total-size").textContent=`${(t.totalUncompressedSize/1024/1024).toFixed(2)} MB`;const o=this.el("chip-list");o.innerHTML="";for(const l of t.chips){const d=document.createElement("div");d.className="chip-row",d.innerHTML=`
        <span>${l.name} <span class="sub-tag">${l.subsystem}</span></span>
        <span style="color:var(--muted)">${(l.size/1024).toFixed(0)} KB</span>
      `,d.title=l.role,o.appendChild(d)}}rebuildObjectList(){if(!this.catalog)return;const t=this.catalog.byBank[this.selectedBank]??[],e=t.filter(a=>a.polyRecords>=this.minPolysFilter);this.el("bank-count").textContent=`${e.length} / ${t.length} objs`;const i=this.el("obj-list");i.innerHTML="";const n=e.slice(0,250);for(const a of n){const r=document.createElement("button");r.className="obj-item",r.dataset.idx=String(a.objectIndex),a.objectIndex===this.selectedObjIdx&&r.classList.add("selected");const o=a.morphGroupId!==null?" ⟳":a.isStageLike?" ◼":"";r.innerHTML=`
        <span>#${a.objectIndex}${o}</span>
        <span class="dim">${a.polyRecords}p · ${a.sizeX.toFixed(2)}×${a.sizeY.toFixed(2)}</span>
      `,r.addEventListener("click",()=>{this.stopMorph(),this.selectObject(a.bankIndex,a.objectIndex,!0)}),i.appendChild(r)}}applyPreset(t){if(this.catalog){if(this.stopMorph(),t.paletteId){const e=ls.find(i=>i.id===t.paletteId);e&&(this.selectedPalette=e,this.el("palette-select").value=e.id,this.viewer.applyPalette(e,"p1"))}t.orientation&&(this.el("axis-orient").value=t.orientation,this.viewer.updateOptions({orientation:t.orientation})),this.selectedBank=t.bank,this.el("bank-select").value=String(t.bank),this.minPolysFilter=0,this.el("min-polys-slider").value="0",this.el("filter-val").textContent="0",this.rebuildObjectList(),this.selectObject(t.bank,t.objectIndex,!0),t.playMorph&&this.activeMorphSeq&&(this.morphPlaying=!0,this.updateMorphUi())}}stepObject(t){if(!this.catalog)return;this.stopMorph();const e=this.catalog.byBank[this.selectedBank];if(!e||e.length===0)return;const i=(this.selectedObjIdx+t+e.length)%e.length;this.selectObject(this.selectedBank,i,!0)}selectObject(t,e,i){if(!this.romSet||!this.catalog)return;const n=this.catalog.byBank[t];if(!n||n.length===0)return;const a=Math.max(0,Math.min(e,n.length-1)),r=n[a];this.selectedBank=t,this.selectedObjIdx=a,this.el("obj-index-input").value=String(a),document.querySelectorAll("#obj-list .obj-item").forEach(d=>{d.classList.toggle("selected",Number(d.dataset.idx)===a)});const o=nr(this.romSet.polyBanks[t],r,this.selectedPalette,{polyColorIndices:this.romSet.polyColorIndices,romPaletteRgb555:this.romSet.romPaletteRgb555,useTrueRomColors:this.selectedPalette.id!=="material-debug"});this.viewer.displayDecodedMesh(o,i),this.el("obj-kv").innerHTML=`
      <span class="k">Bank / ID</span><span class="v">Bank ${t} #${r.objectIndex} (Global #${r.globalId})</span>
      <span class="k">ROM Offset</span><span class="v">dw 0x${r.dwordOffset.toString(16).padStart(6,"0")} (${(r.dwordOffset*4).toLocaleString()} B)</span>
      <span class="k">Records</span><span class="v">${r.polyRecords} (Seeds: ${o.seedRecords})</span>
      <span class="k">Primitives</span><span class="v">${o.drawnQuads} Quads + ${o.drawnTris} Tris = ${o.emittedTriangles} GPU Tris</span>
      <span class="k">ROM Bounds</span><span class="v">${r.sizeX.toFixed(3)} × ${r.sizeY.toFixed(3)} × ${r.sizeZ.toFixed(3)}</span>
      <span class="k">Mat Slots</span><span class="v">[${r.materialSlots.join(", ")}]</span>
      <span class="k">Link Attrs</span><span class="v">${r.rawAttrs.map(d=>"0x"+d.toString(16)).join(", ")}</span>
    `,this.el("hud-bottom").textContent=`Bank ${t} #${r.objectIndex} · @0x${r.dwordOffset.toString(16)} · ${o.drawnQuads}Q + ${o.drawnTris}T (${o.emittedTriangles} tris) · Slots [${r.materialSlots.join(",")}]`;const l=this.el("morph-box");if(r.morphGroupId!==null){const d=this.catalog.morphSequences[r.morphGroupId];this.activeMorphSeq=d;const u=a-d.startObjectIndex;this.morphFrameFloat=u,l.style.display="flex";const c=this.el("morph-slider");c.max=String(d.length-1),c.value=String(u),this.el("morph-frame-label").textContent=`${u+1} / ${d.length}`,this.updateMorphUi()}else this.activeMorphSeq=null,this.morphPlaying=!1,l.style.display="none"}stopMorph(){this.morphPlaying=!1,this.updateMorphUi()}updateMorphUi(){const t=this.el("btn-morph-play");t.textContent=this.morphPlaying?"⏸ Pause Morph":"▶ Play Morph"}getVPadWidgetElement(t){return t==="stick"?this.el("vpad-stick-zone"):this.el(`vpad-btn-${t}`)}loadVPadLayout(){const t=ao();try{const e=window.localStorage.getItem(dd);if(!e)return t;const i=JSON.parse(e),n=(a,r,o,l)=>typeof a=="number"&&Number.isFinite(a)?Math.max(r,Math.min(o,a)):l;for(const a of Na){const r=i[a],o=Ws[a];r&&(t[a]={x:n(r.x,Jr,to,o.x),y:n(r.y,eo,io,o.y),scale:n(r.scale,no,so,o.scale)})}}catch{}return t}saveVPadLayout(){try{window.localStorage.setItem(dd,JSON.stringify(this.vpadLayout))}catch{}}applyVPadLayout(){for(const a of Na){const r=this.vpadLayout[a],o=this.getVPadWidgetElement(a);o.style.left=`${r.x.toFixed(1)}%`,o.style.bottom=`${r.y.toFixed(1)}%`,o.style.transform=`translate(-50%, 50%) scale(${r.scale.toFixed(2)})`,o.classList.toggle("selected",a===this.vpadEditTarget)}const t=this.vpadLayout[this.vpadEditTarget],e=`${t.x.toFixed(0)}%`,i=`${t.y.toFixed(0)}%`,n=`${Math.round(t.scale*100)}%`;this.el("vpad-opt-x-val").textContent=e,this.el("vpad-opt-y-val").textContent=i,this.el("vpad-opt-scale-val").textContent=n,this.el("vpad-et-x-val").textContent=e,this.el("vpad-et-y-val").textContent=i,this.el("vpad-et-scale-val").textContent=n,document.querySelectorAll("[data-vpad-select]").forEach(a=>{const r=a.dataset.vpadSelect===this.vpadEditTarget;a.className=r?"btn btn-sm active-pose":"btn btn-sm secondary"})}setVPadEditMode(t){this.vpadEditMode=t,t&&!this.showTouchPad&&(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.input.setEditMode(t),this.el("virtual-pad").classList.toggle("edit-mode",t);const e=this.el("btn-vpad-edit");e.textContent=t?"✓ 配置完了":"⚙ スワイプ配置",e.className=t?"btn btn-sm active-pose":"btn secondary btn-sm";const i=this.el("btn-vpad-quick-edit");i.classList.toggle("active",t),i.textContent=t?"✓ 完了":"⚙ 配置",this.applyVPadLayout()}selectVPadEditTarget(t){this.vpadEditTarget=t,this.applyVPadLayout()}stepVPadProp(t,e){const i=this.vpadLayout[this.vpadEditTarget];t==="x"?i.x=Math.max(Jr,Math.min(to,Math.round((i.x+e)*10)/10)):t==="y"?i.y=Math.max(eo,Math.min(io,Math.round((i.y+e)*10)/10)):t==="scale"&&(i.scale=Math.max(no,Math.min(so,Math.round((i.scale+e)*100)/100))),this.applyVPadLayout(),this.saveVPadLayout()}bindVPadLayoutEditor(){this.el("btn-vpad-edit").addEventListener("click",()=>this.setVPadEditMode(!this.vpadEditMode)),this.el("btn-vpad-quick-edit").addEventListener("click",()=>this.setVPadEditMode(!this.vpadEditMode)),this.el("btn-et-done").addEventListener("click",()=>this.setVPadEditMode(!1));let t=!1,e=0;const i=this.el("btn-vpad-reset"),n=this.el("btn-et-reset"),a=()=>{t=!1,e&&(window.clearTimeout(e),e=0),i.textContent="↺ 初期配置に戻す",n.textContent="↺ 初期化"},r=u=>{if(u.preventDefault(),u.stopPropagation(),!t){t=!0,i.textContent="⚠ もう一度押すと初期化",n.textContent="⚠ 再押しで初期化",e&&window.clearTimeout(e),e=window.setTimeout(a,3e3);return}a(),this.vpadLayout=ao(),this.applyVPadLayout(),this.saveVPadLayout()};i.addEventListener("click",r),n.addEventListener("click",r),document.querySelectorAll("[data-vpad-select]").forEach(u=>{u.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation(),a();const p=u.dataset.vpadSelect;Na.includes(p)&&this.selectVPadEditTarget(p)})}),document.querySelectorAll("[data-vpad-step]").forEach(u=>{u.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation(),a();const[p,h]=(u.dataset.vpadStep??"").split(":"),g=Number(h);Number.isFinite(g)&&(p==="x"||p==="y"||p==="scale")&&(this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible")),this.stepVPadProp(p,g))})});const o=this.el("virtual-pad");let l=null;for(const u of Na){const c=this.getVPadWidgetElement(u);c.addEventListener("pointerdown",p=>{var S;if(!this.vpadEditMode)return;p.preventDefault(),p.stopPropagation(),this.selectVPadEditTarget(u);try{c.setPointerCapture(p.pointerId)}catch{}const h=!!((S=p.target)!=null&&S.closest("[data-vpad-resize]")),g=c.getBoundingClientRect(),v=g.left+g.width*.5,m=g.top+g.height*.5,f=this.vpadLayout[u],x=p.clientX-v,M=p.clientY-m,_=Math.max(20,Math.hypot(x,M)),T=Math.hypot(x,M);l={kind:h?"resize":"move",target:u,pointerId:p.pointerId,startClientX:p.clientX,startClientY:p.clientY,startValX:f.x,startValY:f.y,startScale:f.scale,centerClientX:v,centerClientY:m,startRadius:_,dirX:T>1?x/T:Math.SQRT1_2,dirY:T>1?M/T:Math.SQRT1_2}},{passive:!1})}window.addEventListener("pointermove",u=>{if(!l||l.pointerId!==u.pointerId)return;u.preventDefault();const c=o.getBoundingClientRect(),p=Math.max(1,c.width),h=Math.max(1,c.height),g=this.vpadLayout[l.target];if(l.kind==="move"){const v=(u.clientX-l.startClientX)/p*100,m=-(u.clientY-l.startClientY)/h*100;g.x=Math.max(Jr,Math.min(to,Math.round((l.startValX+v)*2)/2)),g.y=Math.max(eo,Math.min(io,Math.round((l.startValY+m)*2)/2))}else{const m=((u.clientX-l.centerClientX)*l.dirX+(u.clientY-l.centerClientY)*l.dirY)/l.startRadius,f=l.startScale*m;g.scale=Math.max(no,Math.min(so,Math.round(f*100)/100))}this.applyVPadLayout()},{passive:!1});const d=u=>{!l||l.pointerId!==u.pointerId||(l=null,this.saveVPadLayout())};window.addEventListener("pointerup",d),window.addEventListener("pointercancel",d)}}new s1;"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
