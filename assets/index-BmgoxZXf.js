var Mh=Object.defineProperty;var yh=(s,t,e)=>t in s?Mh(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var P=(s,t,e)=>yh(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();var xi=Uint8Array,vs=Uint16Array,wh=Int32Array,Rd=new xi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Cd=new xi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),kh=new xi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Id=function(s,t){for(var e=new vs(31),i=0;i<31;++i)e[i]=t+=1<<s[i-1];for(var n=new wh(e[30]),i=1;i<30;++i)for(var a=e[i];a<e[i+1];++a)n[a]=a-e[i]<<5|i;return{b:e,r:n}},Ld=Id(Rd,2),Dd=Ld.b,Sh=Ld.r;Dd[28]=258,Sh[258]=28;var Eh=Id(Cd,0),Th=Eh.b,xo=new vs(32768);for(var be=0;be<32768;++be){var hn=(be&43690)>>1|(be&21845)<<1;hn=(hn&52428)>>2|(hn&13107)<<2,hn=(hn&61680)>>4|(hn&3855)<<4,xo[be]=((hn&65280)>>8|(hn&255)<<8)>>1}var $s=(function(s,t,e){for(var i=s.length,n=0,a=new vs(t);n<i;++n)s[n]&&++a[s[n]-1];var r=new vs(t);for(n=1;n<t;++n)r[n]=r[n-1]+a[n-1]<<1;var o;if(e){o=new vs(1<<t);var l=15-t;for(n=0;n<i;++n)if(s[n])for(var h=n<<4|s[n],u=t-s[n],d=r[s[n]-1]++<<u,p=d|(1<<u)-1;d<=p;++d)o[xo[d]>>l]=h}else for(o=new vs(i),n=0;n<i;++n)s[n]&&(o[n]=xo[r[s[n]-1]++]>>15-s[n]);return o}),ta=new xi(288);for(var be=0;be<144;++be)ta[be]=8;for(var be=144;be<256;++be)ta[be]=9;for(var be=256;be<280;++be)ta[be]=7;for(var be=280;be<288;++be)ta[be]=8;var Fd=new xi(32);for(var be=0;be<32;++be)Fd[be]=5;var Ah=$s(ta,9,1),Ph=$s(Fd,5,1),yr=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Li=function(s,t,e){var i=t/8|0;return(s[i]|s[i+1]<<8)>>(t&7)&e},wr=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},Rh=function(s){return(s+7)/8|0},fl=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new xi(s.subarray(t,e))},Ch=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],vi=function(s,t,e){var i=new Error(t||Ch[s]);if(i.code=s,Error.captureStackTrace&&Error.captureStackTrace(i,vi),!e)throw i;return i},Ih=function(s,t,e,i){var n=s.length,a=i?i.length:0,r=n*8,o=!e,l=t.i,h=o||l!=2,u=t.f||0,d=t.p||0,p=t.b||0,c=t.l,m=t.d,v=t.m,g=t.n;if(!n||u&&!c)return o?new xi(0):e.subarray(0,t.b||0);o&&(e=new xi(n*3));var f=function(Ot){var wt=e.length;if(Ot>wt){var Gt=new xi(Math.max(wt*2,Ot));Gt.set(e),e=Gt}};do{if(!c){u=Li(s,d,1);var y=Li(s,d+1,3);if(d+=3,y)if(y==1)c=Ah,m=Ph,v=9,g=5;else if(y==2){var T=Li(s,d,31)+257,k=Li(s,d+10,15)+4,S=T+Li(s,d+5,31)+1;d+=14;for(var b=new xi(S),_=new xi(19),C=0;C<k;++C)_[kh[C]]=Li(s,d+C*3,7);d+=k*3;for(var F=yr(_),L=(1<<F)-1,z=$s(_,F,1),C=0;C<S;){var Y=z[Li(s,d,L)];d+=Y&15;var M=Y>>4;if(M<16)b[C++]=M;else{var U=0,V=0;for(M==16?(V=3+Li(s,d,3),d+=2,U=b[C-1]):M==17?(V=3+Li(s,d,7),d+=3):M==18&&(V=11+Li(s,d,127),d+=7);V--;)b[C++]=U}}var H=b.subarray(0,T),at=b.subarray(T);v=yr(H),g=yr(at),c=$s(H,v,1),m=$s(at,g,1)}else vi(1);else{var M=Rh(d)+4,x=s[M-4]|s[M-3]<<8,E=M+x;if(E>n){vi(0);break}h&&f(p+x),e.set(s.subarray(M,Math.min(E,M+e.length-p)),p),t.b=p+=x,t.p=d=E*8,t.f=u;continue}if(d>r){vi(0);break}}h&&f(p+131072);for(var q=(1<<v)-1,Q=(1<<g)-1,ct=d;;ct=d){var U=c[wr(s,d)&q],_t=U>>4;if(d+=U&15,d>r){vi(0);break}if(U||vi(2),_t<256)e[p++]=_t;else if(_t==256){ct=d,c=null;break}else{var X=_t-254;if(_t>264){var C=_t-257,K=Rd[C];X=Li(s,d,(1<<K)-1)+Dd[C],d+=K}var et=m[wr(s,d)&Q],nt=et>>4;et||vi(3),d+=et&15;var at=Th[nt];if(nt>3){var K=Cd[nt];at+=wr(s,d)&(1<<K)-1,d+=K}if(d>r){vi(0);break}h&&f(p+131072);var xt=p+X;if(p<at){var At=a-at,It=Math.min(at,xt);for(At+p<0&&vi(3);p<It;++p)e[p]=i[At+p]}for(;p<xt;++p)e[p]=e[p-at]}}t.l=c,t.p=ct,t.b=p,t.f=u,c&&(u=1,t.m=v,t.d=m,t.n=g)}while(!u&&(h||p<e.length));return p!=e.length&&o?fl(e,0,p):e.subarray(0,p)},Lh=new xi(0),Wi=function(s,t){return s[t]|s[t+1]<<8},Ai=function(s,t){return(s[t]|s[t+1]<<8|s[t+2]<<16|s[t+3]<<24)>>>0},Zs=function(s,t){return Ai(s,t)+Ai(s,t+4)*4294967296};function Dh(s,t){return Ih(s,{i:2},t&&t.out,t&&t.dictionary)}var _o=typeof TextDecoder<"u"&&new TextDecoder,Fh=0;try{_o.decode(Lh,{stream:!0}),Fh=1}catch{}var Bh=function(s){for(var t="",e=0;;){var i=s[e++],n=(i>127)+(i>223)+(i>239);if(e+n>s.length)return{s:t,r:fl(s,e-1)};n?n==3?(i=((i&15)<<18|(s[e++]&63)<<12|(s[e++]&63)<<6|s[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):n&1?t+=String.fromCharCode((i&31)<<6|s[e++]&63):t+=String.fromCharCode((i&15)<<12|(s[e++]&63)<<6|s[e++]&63):t+=String.fromCharCode(i)}};function Ll(s,t){if(t){for(var e="",i=0;i<s.length;i+=16384)e+=String.fromCharCode.apply(null,s.subarray(i,i+16384));return e}else{if(_o)return _o.decode(s);var n=Bh(s),a=n.s,e=n.r;return e.length&&vi(8),a}}var Uh=function(s,t){return t+30+Wi(s,t+26)+Wi(s,t+28)},Oh=function(s,t,e){return t?Ll(s):e?e(s):Ll(s,!0)},Nh=function(s){return new Date((s>>25)+1980,(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(s&31)<<1)},Gh=function(s,t,e){var i=Wi(s,t+28),n=Wi(s,t+30),a=Oh(s.subarray(t+46,t+46+i),Wi(s,t+8)&2048,e),r=t+46+i,o=zh(s,r,n,Ai(s,t+20),Ai(s,t+24),Ai(s,t+42)),l=o[0],h=o[1],u=o[2];return[Wi(s,t+10),Nh(Ai(s,t+12)),l,h,a,r+n+Wi(s,t+32),Ai(s,t+38),u]},zh=function(s,t,e,i,n,a){var r=i==4294967295,o=n==4294967295,l=a==4294967295,h=t+e,u=r+o+l;if(u){for(;t+4<h;t+=4+Wi(s,t+2))if(Wi(s,t)==1)return[r?Zs(s,t+4+8*o):i,o?Zs(s,t+4):n,l?Zs(s,t+4+8*(o+r)):a,1]}return[i,n,a,0]};function Hh(s,t){for(var e=Object.create(null),i=s.length,n=i-22;Ai(s,n)!=101010256;--n)(n<0||i-n>65558)&&vi(13);var a=Wi(s,n+8),r=Ai(s,n+16);if(Ai(s,n-20)==117853008){var o=Zs(s,n-12);Ai(s,o)==101075792&&(a=Ai(s,o+32),r=Zs(s,o+48))}if(!a)return e;for(var l=t,h=0;h<a;++h){var u=Gh(s,r,l),d=u[0];u[1];var p=u[2],c=u[3],m=u[4],v=u[5];u[6];var g=u[7],f=Uh(s,g);r=v,(r>i||f+p>i||d==8&&c>p*1032)&&vi(13),d?d==8?e[m]=Dh(s.subarray(f,f+p),{out:new xi(c)}):vi(14,"unknown compression type "+d):e[m]=fl(s,f,f+p)}return e}const Dl=[{lo:"mpr-16096.26",hi:"mpr-16097.27",label:"Bank 0 — Stages, Rings & Large Models"},{lo:"mpr-16098.28",hi:"mpr-16099.29",label:"Bank 1 — Fighter Parts & Joint Morphs A"},{lo:"mpr-16100.30",hi:"mpr-16101.31",label:"Bank 2 — Fighter Parts & Joint Morphs B"},{lo:"mpr-16102.32",hi:"mpr-16103.33",label:"Bank 3 — Fighter Parts, Logos & Props"}];function Vh(s){const t=s.toLowerCase();return t==="epr-16080.4"||t==="epr-16081.5"?{subsystem:"maincpu",role:"NEC V60 Main CPU Program ROM"}:t==="epr-16082.14"||t==="epr-16083.15"?{subsystem:"romboard",role:"ROM Board Motion / Data Tables"}:/^mpr-160(8[4-9]|9[01])\./.test(t)?{subsystem:"romboard",role:"ROM Board 2D Tiles / Fonts / Data"}:/^mpr-16(09[6-9]|10[0-3])\./.test(t)?{subsystem:"poly",role:"Model 1 3D Polygon Geometry ROM (16-bit half)"}:/^opr1474[2-8]\.bin$/.test(t)?{subsystem:"tgp_lut",role:"Fujitsu MB86233 TGP Math / Trig / Shading LUT"}:t==="epr-16120.7"||t==="epr-16121.8"?{subsystem:"soundcpu",role:"Motorola 68000 Sound CPU Program ROM"}:/^mpr-1612[2-5]\./.test(t)?{subsystem:"multipcm",role:"Sega MultiPCM (YMW-258-F) Audio Samples"}:t==="epr-15112.17"?{subsystem:"comm",role:"Z80 Communication / I/O Board ROM"}:{subsystem:"unknown",role:"Auxiliary ROM Chip"}}function Fl(s,t){const e=Math.min(s.length,t.length)&-2,i=new ArrayBuffer(e*2),n=new Uint8Array(i);let a=0;for(let r=0;r<e;r+=2)n[a]=s[r],n[a+1]=s[r+1],n[a+2]=t[r],n[a+3]=t[r+1],a+=4;return i}function ra(s,t){const e=Math.min(s.length,t.length),i=new Uint8Array(e*2);let n=0;for(let a=0;a<e;a++)i[n]=s[a],i[n+1]=t[a],n+=2;return i}function Kh(s){const t=new TextDecoder("latin1").decode(s);return["AKIRA","PAI","LAU","WOLF","JEFFRY","KAGE","SARAH","JACKY","DURAL"].filter(i=>t.includes(i))}function Wh(s,t){const e=performance.now(),i=new Uint8Array(s),n=Hh(i),a=new Map,r=[];let o=0;const l=Object.keys(n).sort();for(const q of l){const Q=n[q];if(!Q||Q.length===0)continue;const ct=q.split("/").pop()??q,_t=ct.toLowerCase();a.set(_t,Q),o+=Q.length;const{subsystem:X,role:K}=Vh(ct);r.push({name:ct,size:Q.length,subsystem:X,role:K})}const h=[];for(let q=0;q<Dl.length;q++){const Q=Dl[q],ct=a.get(Q.lo),_t=a.get(Q.hi);if(!ct||!_t)throw new Error(`Missing polygon ROM pair: ${Q.lo} + ${Q.hi}`);const X=Fl(ct,_t);h.push({bankIndex:q,label:Q.label,loChip:Q.lo,hiChip:Q.hi,buffer:X,u32:new Uint32Array(X),f32:new Float32Array(X)})}let u=null;const d=a.get("opr14742.bin"),p=a.get("opr14743.bin");d&&p&&(u=new Float32Array(Fl(d,p)));let c=null,m=[];const v=a.get("epr-16080.4"),g=a.get("epr-16081.5");v&&g&&(c=new Uint8Array(v.length+g.length),c.set(v,0),c.set(g,v.length),m=Kh(c));let f=null,y=null;const M=a.get("epr-16120.7"),x=a.get("epr-16121.8");if(M&&M.length>=8){const q=M.length+(x?x.length:0),Q=new Uint8Array(q),ct=(X,K)=>{for(let et=0;et+1<X.length;et+=2)Q[K+et]=X[et+1],Q[K+et+1]=X[et]};ct(M,0),x&&ct(x,M.length),y=Q;const _t=new DataView(Q.buffer);f={ssp:_t.getUint32(0,!1),pc:_t.getUint32(4,!1)}}const E=[],T=[{idx:0,r0:"mpr-16122.32",r1:"mpr-16123.33",label:"MultiPCM #1 — SFX / BGM Samples"},{idx:1,r0:"mpr-16124.4",r1:"mpr-16125.5",label:"MultiPCM #2 — Voices / Combat SFX"}];for(const q of T){const Q=a.get(q.r0),ct=a.get(q.r1);if(Q&&ct){const _t=new Uint8Array(Q.length+ct.length);_t.set(Q,0),_t.set(ct,Q.length),E.push({chipIndex:q.idx,label:q.label,rom0:q.r0,rom1:q.r1,data:_t})}}let k=null;const S=a.get("mpr-16090.12"),b=a.get("mpr-16091.13");if(S&&b){const q=ra(S,b);k=new Uint16Array(q.buffer)}let _=null;const C=a.get("mpr-16086.8"),F=a.get("mpr-16087.9");C&&F&&(_=ra(C,F));let L=null;const z=a.get("mpr-16088.10"),Y=a.get("mpr-16089.11");z&&Y&&(L=ra(z,Y));let U=null,V=null;const H=a.get("epr-16082.14"),at=a.get("epr-16083.15");if(H&&at){const q=ra(H,at);U=q;const Q=890428;if(q.byteLength>=Q+2048){const ct=new DataView(q.buffer,Q,2048);V=new Uint16Array(1024);for(let _t=0;_t<1024;_t++)V[_t]=ct.getUint16(_t*2,!0)}}return{archiveName:t,archiveSize:s.byteLength,totalUncompressedSize:o,chips:r,polyBanks:h,multiPcmBanks:E,polyColorIndices:k,romPaletteRgb555:V,motionBank1:L,motionBank2:U,stageBgRom:_,tgpSinLut:u,mainCpuRom:c,detectedRoster:m,soundCpuVectors:f,soundCpuRom:y,parseTimeMs:performance.now()-e}}function Nn(s,t){if(!s||s.length<16384)return Math.sin(t);const e=Math.floor(t/(Math.PI*2)*65536)&65535,i=e>>14,n=e&16383;return i===0?s[n]:i===1?n===0?1:s[16384-n]:i===2?-s[n]:n===0?-1:-s[16384-n]}function Bl(s,t){return Nn(s,t+Math.PI*.5)}const Yh="vf1-model1-rom-cache",Xh=1,kn="rom",ml="active";function gl(){return typeof indexedDB>"u"?Promise.resolve(null):new Promise(s=>{try{const t=indexedDB.open(Yh,Xh);t.onupgradeneeded=()=>{const e=t.result;e.objectStoreNames.contains(kn)||e.createObjectStore(kn)},t.onsuccess=()=>s(t.result),t.onerror=()=>s(null)}catch{s(null)}})}async function jh(){const s=await gl();return s?new Promise(t=>{try{const e=s.transaction(kn,"readonly"),i=e.objectStore(kn).get(ml);i.onsuccess=()=>{const n=i.result;n&&typeof n.name=="string"&&n.buffer instanceof ArrayBuffer&&n.buffer.byteLength>0?t({name:n.name,buffer:n.buffer,savedAt:typeof n.savedAt=="number"?n.savedAt:Date.now()}):t(null)},i.onerror=()=>t(null),e.oncomplete=()=>s.close(),e.onerror=()=>s.close()}catch{s.close(),t(null)}}):null}async function qh(s,t){const e=await gl();return e?new Promise(i=>{try{const n=e.transaction(kn,"readwrite"),a={name:s,buffer:t,savedAt:Date.now()};n.objectStore(kn).put(a,ml),n.oncomplete=()=>{e.close(),i(!0)},n.onerror=()=>{e.close(),i(!1)},n.onabort=()=>{e.close(),i(!1)}}catch{e.close(),i(!1)}}):!1}async function Ul(){const s=await gl();if(s)return new Promise(t=>{try{const e=s.transaction(kn,"readwrite");e.objectStore(kn).delete(ml),e.oncomplete=()=>{s.close(),t()},e.onerror=()=>{s.close(),t()}}catch{s.close(),t()}})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vl="172",_s={ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$h=0,Ol=1,Zh=2,Bd=1,Qh=2,nn=3,Gi=0,$e=1,_i=2,yn=0,Ms=1,Nl=2,Gl=3,zl=4,Jh=5,Un=100,tu=101,eu=102,iu=103,nu=104,su=200,au=201,ru=202,ou=203,Mo=204,yo=205,lu=206,cu=207,du=208,hu=209,uu=210,pu=211,fu=212,mu=213,gu=214,wo=0,ko=1,So=2,ks=3,Eo=4,To=5,Ao=6,Po=7,Ud=0,vu=1,bu=2,wn=0,xu=1,_u=2,Mu=3,yu=4,wu=5,ku=6,Su=7,Od=300,Ss=301,Es=302,Ro=303,Co=304,gr=306,sr=1e3,Mn=1001,Io=1002,Mi=1003,Eu=1004,oa=1005,Pi=1006,kr=1007,Gn=1008,cn=1009,Nd=1010,Gd=1011,Js=1012,bl=1013,Hn=1014,an=1015,ea=1016,xl=1017,_l=1018,Ts=1020,zd=35902,Hd=1021,Vd=1022,Ri=1023,Kd=1024,Wd=1025,ys=1026,As=1027,Yd=1028,Ml=1029,Xd=1030,yl=1031,wl=1033,qa=33776,$a=33777,Za=33778,Qa=33779,Lo=35840,Do=35841,Fo=35842,Bo=35843,Uo=36196,Oo=37492,No=37496,Go=37808,zo=37809,Ho=37810,Vo=37811,Ko=37812,Wo=37813,Yo=37814,Xo=37815,jo=37816,qo=37817,$o=37818,Zo=37819,Qo=37820,Jo=37821,Ja=36492,tl=36494,el=36495,jd=36283,il=36284,nl=36285,sl=36286,Tu=3200,Au=3201,Pu=0,Ru=1,_n="",bi="srgb",Ps="srgb-linear",ar="linear",pe="srgb",Wn=7680,Hl=519,Cu=512,Iu=513,Lu=514,qd=515,Du=516,Fu=517,Bu=518,Uu=519,Vl=35044,Kl="300 es",rn=2e3,rr=2001;class Kn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tr=Math.PI/180,al=180/Math.PI;function ia(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[s&255]+We[s>>8&255]+We[s>>16&255]+We[s>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function Ou(s,t){return(s%t+t)%t}function Sr(s,t,e){return(1-e)*s+e*t}function Ls(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ci(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Nu={DEG2RAD:tr};class jt{constructor(t=0,e=0){jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,i,n,a,r,o,l,h){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,h)}set(t,e,i,n,a,r,o,l,h){const u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],h=i[1],u=i[4],d=i[7],p=i[2],c=i[5],m=i[8],v=n[0],g=n[3],f=n[6],y=n[1],M=n[4],x=n[7],E=n[2],T=n[5],k=n[8];return a[0]=r*v+o*y+l*E,a[3]=r*g+o*M+l*T,a[6]=r*f+o*x+l*k,a[1]=h*v+u*y+d*E,a[4]=h*g+u*M+d*T,a[7]=h*f+u*x+d*k,a[2]=p*v+c*y+m*E,a[5]=p*g+c*M+m*T,a[8]=p*f+c*x+m*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*r*u-e*o*h-i*a*u+i*o*l+n*a*h-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=u*r-o*h,p=o*l-u*a,c=h*a-r*l,m=e*d+i*p+n*c;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(n*h-u*i)*v,t[2]=(o*i-n*r)*v,t[3]=p*v,t[4]=(u*e-n*l)*v,t[5]=(n*a-o*e)*v,t[6]=c*v,t[7]=(i*l-h*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const l=Math.cos(a),h=Math.sin(a);return this.set(i*l,i*h,-i*(l*r+h*o)+r+t,-n*h,n*l,-n*(-h*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Er.makeScale(t,e)),this}rotate(t){return this.premultiply(Er.makeRotation(-t)),this}translate(t,e){return this.premultiply(Er.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Er=new Xt;function $d(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gu(){const s=or("canvas");return s.style.display="block",s}const Wl={};function gs(s){s in Wl||(Wl[s]=!0,console.warn(s))}function zu(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Hu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yl=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ku(){const s={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===pe&&(n.r=ln(n.r),n.g=ln(n.g),n.b=ln(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pe&&(n.r=ws(n.r),n.g=ws(n.g),n.b=ws(n.b))),n},fromWorkingColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},toWorkingColorSpace:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_n?ar:this.spaces[n].transfer},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ps]:{primaries:t,whitePoint:i,transfer:ar,toXYZ:Yl,fromXYZ:Xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bi},outputColorSpaceConfig:{drawingBufferColorSpace:bi}},[bi]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Yl,fromXYZ:Xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bi}}}),s}const he=Ku();function ln(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Yn;class Wu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yn===void 0&&(Yn=or("canvas")),Yn.width=t.width,Yn.height=t.height;const i=Yn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Yn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=or("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=ln(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ln(e[i]/255)*255):e[i]=ln(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yu=0;class Zd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=ia(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(Tr(n[r].image)):a.push(Tr(n[r]))}else a=Tr(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function Tr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xu=0;class ai extends Kn{constructor(t=ai.DEFAULT_IMAGE,e=ai.DEFAULT_MAPPING,i=Mn,n=Mn,a=Pi,r=Gn,o=Ri,l=cn,h=ai.DEFAULT_ANISOTROPY,u=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ia(),this.name="",this.source=new Zd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Od;ai.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,n=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const l=t.elements,h=l[0],u=l[4],d=l[8],p=l[1],c=l[5],m=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(h+c+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(h+1)/2,x=(c+1)/2,E=(f+1)/2,T=(u+p)/4,k=(d+v)/4,S=(m+g)/4;return M>x&&M>E?M<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(M),n=T/i,a=k/i):x>E?x<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(x),i=T/n,a=S/n):E<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(E),i=k/a,n=S/a),this.set(i,n,a,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-v)/y,this.z=(p-u)/y,this.w=Math.acos((h+c+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ju extends Kn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new ai(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Zd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends ju{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Qd extends ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class qu extends ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Re{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let l=i[n+0],h=i[n+1],u=i[n+2],d=i[n+3];const p=a[r+0],c=a[r+1],m=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=c,t[e+2]=m,t[e+3]=v;return}if(d!==v||l!==p||h!==c||u!==m){let g=1-o;const f=l*p+h*c+u*m+d*v,y=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const E=Math.sqrt(M),T=Math.atan2(E,f*y);g=Math.sin(g*T)/E,o=Math.sin(o*T)/E}const x=o*y;if(l=l*g+p*x,h=h*g+c*x,u=u*g+m*x,d=d*g+v*x,g===1-o){const E=1/Math.sqrt(l*l+h*h+u*u+d*d);l*=E,h*=E,u*=E,d*=E}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],l=i[n+1],h=i[n+2],u=i[n+3],d=a[r],p=a[r+1],c=a[r+2],m=a[r+3];return t[e]=o*m+u*d+l*c-h*p,t[e+1]=l*m+u*p+h*d-o*c,t[e+2]=h*m+u*c+o*p-l*d,t[e+3]=u*m-o*d-l*p-h*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(n/2),d=o(a/2),p=l(i/2),c=l(n/2),m=l(a/2);switch(r){case"XYZ":this._x=p*u*d+h*c*m,this._y=h*c*d-p*u*m,this._z=h*u*m+p*c*d,this._w=h*u*d-p*c*m;break;case"YXZ":this._x=p*u*d+h*c*m,this._y=h*c*d-p*u*m,this._z=h*u*m-p*c*d,this._w=h*u*d+p*c*m;break;case"ZXY":this._x=p*u*d-h*c*m,this._y=h*c*d+p*u*m,this._z=h*u*m+p*c*d,this._w=h*u*d-p*c*m;break;case"ZYX":this._x=p*u*d-h*c*m,this._y=h*c*d+p*u*m,this._z=h*u*m-p*c*d,this._w=h*u*d+p*c*m;break;case"YZX":this._x=p*u*d+h*c*m,this._y=h*c*d+p*u*m,this._z=h*u*m-p*c*d,this._w=h*u*d-p*c*m;break;case"XZY":this._x=p*u*d-h*c*m,this._y=h*c*d-p*u*m,this._z=h*u*m+p*c*d,this._w=h*u*d+p*c*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],l=e[9],h=e[2],u=e[6],d=e[10],p=i+o+d;if(p>0){const c=.5/Math.sqrt(p+1);this._w=.25/c,this._x=(u-l)*c,this._y=(a-h)*c,this._z=(r-n)*c}else if(i>o&&i>d){const c=2*Math.sqrt(1+i-o-d);this._w=(u-l)/c,this._x=.25*c,this._y=(n+r)/c,this._z=(a+h)/c}else if(o>d){const c=2*Math.sqrt(1+o-i-d);this._w=(a-h)/c,this._x=(n+r)/c,this._y=.25*c,this._z=(l+u)/c}else{const c=2*Math.sqrt(1+d-i-o);this._w=(r-n)/c,this._x=(a+h)/c,this._y=(l+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+r*o+n*h-a*l,this._y=n*u+r*l+a*o-i*h,this._z=a*u+r*h+i*l-n*o,this._w=r*u-i*o-n*l-a*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const c=1-e;return this._w=c*r+e*this._w,this._x=c*i+e*this._x,this._y=c*n+e*this._y,this._z=c*a+e*this._z,this.normalize(),this}const h=Math.sqrt(l),u=Math.atan2(h,o),d=Math.sin((1-e)*u)/h,p=Math.sin(e*u)/h;return this._w=r*d+this._w*p,this._x=i*d+this._x*p,this._y=n*d+this._y*p,this._z=a*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,l=t.w,h=2*(r*n-o*i),u=2*(o*e-a*n),d=2*(a*i-r*e);return this.x=e+l*h+r*d-o*u,this.y=i+l*u+o*h-a*d,this.z=n+l*d+a*u-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ar.copy(this).projectOnVector(t),this.sub(Ar)}reflect(t){return this.sub(Ar.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ar=new D,jl=new Re;class Sn{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Di):Di.fromBufferAttribute(a,r),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),ca.subVectors(this.max,Ds),Xn.subVectors(t.a,Ds),jn.subVectors(t.b,Ds),qn.subVectors(t.c,Ds),un.subVectors(jn,Xn),pn.subVectors(qn,jn),Tn.subVectors(Xn,qn);let e=[0,-un.z,un.y,0,-pn.z,pn.y,0,-Tn.z,Tn.y,un.z,0,-un.x,pn.z,0,-pn.x,Tn.z,0,-Tn.x,-un.y,un.x,0,-pn.y,pn.x,0,-Tn.y,Tn.x,0];return!Pr(e,Xn,jn,qn,ca)||(e=[1,0,0,0,1,0,0,0,1],!Pr(e,Xn,jn,qn,ca))?!1:(da.crossVectors(un,pn),e=[da.x,da.y,da.z],Pr(e,Xn,jn,qn,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xi=[new D,new D,new D,new D,new D,new D,new D,new D],Di=new D,la=new Sn,Xn=new D,jn=new D,qn=new D,un=new D,pn=new D,Tn=new D,Ds=new D,ca=new D,da=new D,An=new D;function Pr(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){An.fromArray(s,a);const o=n.x*Math.abs(An.x)+n.y*Math.abs(An.y)+n.z*Math.abs(An.z),l=t.dot(An),h=e.dot(An),u=i.dot(An);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}const $u=new Sn,Fs=new D,Rr=new D;class na{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):$u.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);const e=Fs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Fs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Rr)),this.expandByPoint(Fs.copy(t.center).sub(Rr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ji=new D,Cr=new D,ha=new D,fn=new D,Ir=new D,ua=new D,Lr=new D;class kl{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Cr.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),fn.copy(this.origin).sub(Cr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ha),o=fn.dot(this.direction),l=-fn.dot(ha),h=fn.lengthSq(),u=Math.abs(1-r*r);let d,p,c,m;if(u>0)if(d=r*l-o,p=r*o-l,m=a*u,d>=0)if(p>=-m)if(p<=m){const v=1/u;d*=v,p*=v,c=d*(d+r*p+2*o)+p*(r*d+p+2*l)+h}else p=a,d=Math.max(0,-(r*p+o)),c=-d*d+p*(p+2*l)+h;else p=-a,d=Math.max(0,-(r*p+o)),c=-d*d+p*(p+2*l)+h;else p<=-m?(d=Math.max(0,-(-r*a+o)),p=d>0?-a:Math.min(Math.max(-a,-l),a),c=-d*d+p*(p+2*l)+h):p<=m?(d=0,p=Math.min(Math.max(-a,-l),a),c=p*(p+2*l)+h):(d=Math.max(0,-(r*a+o)),p=d>0?a:Math.min(Math.max(-a,-l),a),c=-d*d+p*(p+2*l)+h);else p=r>0?-a:a,d=Math.max(0,-(r*p+o)),c=-d*d+p*(p+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Cr).addScaledVector(ha,p),c}intersectSphere(t,e){ji.subVectors(t.center,this.origin);const i=ji.dot(this.direction),n=ji.dot(ji)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,l;const h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(i=(t.min.x-p.x)*h,n=(t.max.x-p.x)*h):(i=(t.max.x-p.x)*h,n=(t.min.x-p.x)*h),u>=0?(a=(t.min.y-p.y)*u,r=(t.max.y-p.y)*u):(a=(t.max.y-p.y)*u,r=(t.min.y-p.y)*u),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,n,a){Ir.subVectors(e,t),ua.subVectors(i,t),Lr.crossVectors(Ir,ua);let r=this.direction.dot(Lr),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;fn.subVectors(this.origin,t);const l=o*this.direction.dot(ua.crossVectors(fn,ua));if(l<0)return null;const h=o*this.direction.dot(Ir.cross(fn));if(h<0||l+h>r)return null;const u=-o*fn.dot(Lr);return u<0?null:this.at(u/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,i,n,a,r,o,l,h,u,d,p,c,m,v,g){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,h,u,d,p,c,m,v,g)}set(t,e,i,n,a,r,o,l,h,u,d,p,c,m,v,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=h,f[6]=u,f[10]=d,f[14]=p,f[3]=c,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/$n.setFromMatrixColumn(t,0).length(),a=1/$n.setFromMatrixColumn(t,1).length(),r=1/$n.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),u=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const p=r*u,c=r*d,m=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=h,e[1]=c+m*h,e[5]=p-v*h,e[9]=-o*l,e[2]=v-p*h,e[6]=m+c*h,e[10]=r*l}else if(t.order==="YXZ"){const p=l*u,c=l*d,m=h*u,v=h*d;e[0]=p+v*o,e[4]=m*o-c,e[8]=r*h,e[1]=r*d,e[5]=r*u,e[9]=-o,e[2]=c*o-m,e[6]=v+p*o,e[10]=r*l}else if(t.order==="ZXY"){const p=l*u,c=l*d,m=h*u,v=h*d;e[0]=p-v*o,e[4]=-r*d,e[8]=m+c*o,e[1]=c+m*o,e[5]=r*u,e[9]=v-p*o,e[2]=-r*h,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const p=r*u,c=r*d,m=o*u,v=o*d;e[0]=l*u,e[4]=m*h-c,e[8]=p*h+v,e[1]=l*d,e[5]=v*h+p,e[9]=c*h-m,e[2]=-h,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const p=r*l,c=r*h,m=o*l,v=o*h;e[0]=l*u,e[4]=v-p*d,e[8]=m*d+c,e[1]=d,e[5]=r*u,e[9]=-o*u,e[2]=-h*u,e[6]=c*d+m,e[10]=p-v*d}else if(t.order==="XZY"){const p=r*l,c=r*h,m=o*l,v=o*h;e[0]=l*u,e[4]=-d,e[8]=h*u,e[1]=p*d+v,e[5]=r*u,e[9]=c*d-m,e[2]=m*d-c,e[6]=o*u,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zu,t,Qu)}lookAt(t,e,i){const n=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),mn.crossVectors(i,mi),mn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),mn.crossVectors(i,mi)),mn.normalize(),pa.crossVectors(mi,mn),n[0]=mn.x,n[4]=pa.x,n[8]=mi.x,n[1]=mn.y,n[5]=pa.y,n[9]=mi.y,n[2]=mn.z,n[6]=pa.z,n[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],h=i[12],u=i[1],d=i[5],p=i[9],c=i[13],m=i[2],v=i[6],g=i[10],f=i[14],y=i[3],M=i[7],x=i[11],E=i[15],T=n[0],k=n[4],S=n[8],b=n[12],_=n[1],C=n[5],F=n[9],L=n[13],z=n[2],Y=n[6],U=n[10],V=n[14],H=n[3],at=n[7],q=n[11],Q=n[15];return a[0]=r*T+o*_+l*z+h*H,a[4]=r*k+o*C+l*Y+h*at,a[8]=r*S+o*F+l*U+h*q,a[12]=r*b+o*L+l*V+h*Q,a[1]=u*T+d*_+p*z+c*H,a[5]=u*k+d*C+p*Y+c*at,a[9]=u*S+d*F+p*U+c*q,a[13]=u*b+d*L+p*V+c*Q,a[2]=m*T+v*_+g*z+f*H,a[6]=m*k+v*C+g*Y+f*at,a[10]=m*S+v*F+g*U+f*q,a[14]=m*b+v*L+g*V+f*Q,a[3]=y*T+M*_+x*z+E*H,a[7]=y*k+M*C+x*Y+E*at,a[11]=y*S+M*F+x*U+E*q,a[15]=y*b+M*L+x*V+E*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],l=t[9],h=t[13],u=t[2],d=t[6],p=t[10],c=t[14],m=t[3],v=t[7],g=t[11],f=t[15];return m*(+a*l*d-n*h*d-a*o*p+i*h*p+n*o*c-i*l*c)+v*(+e*l*c-e*h*p+a*r*p-n*r*c+n*h*u-a*l*u)+g*(+e*h*d-e*o*c-a*r*d+i*r*c+a*o*u-i*h*u)+f*(-n*o*u-e*l*d+e*o*p+n*r*d-i*r*p+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=t[9],p=t[10],c=t[11],m=t[12],v=t[13],g=t[14],f=t[15],y=d*g*h-v*p*h+v*l*c-o*g*c-d*l*f+o*p*f,M=m*p*h-u*g*h-m*l*c+r*g*c+u*l*f-r*p*f,x=u*v*h-m*d*h+m*o*c-r*v*c-u*o*f+r*d*f,E=m*d*l-u*v*l-m*o*p+r*v*p+u*o*g-r*d*g,T=e*y+i*M+n*x+a*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/T;return t[0]=y*k,t[1]=(v*p*a-d*g*a-v*n*c+i*g*c+d*n*f-i*p*f)*k,t[2]=(o*g*a-v*l*a+v*n*h-i*g*h-o*n*f+i*l*f)*k,t[3]=(d*l*a-o*p*a-d*n*h+i*p*h+o*n*c-i*l*c)*k,t[4]=M*k,t[5]=(u*g*a-m*p*a+m*n*c-e*g*c-u*n*f+e*p*f)*k,t[6]=(m*l*a-r*g*a-m*n*h+e*g*h+r*n*f-e*l*f)*k,t[7]=(r*p*a-u*l*a+u*n*h-e*p*h-r*n*c+e*l*c)*k,t[8]=x*k,t[9]=(m*d*a-u*v*a-m*i*c+e*v*c+u*i*f-e*d*f)*k,t[10]=(r*v*a-m*o*a+m*i*h-e*v*h-r*i*f+e*o*f)*k,t[11]=(u*o*a-r*d*a-u*i*h+e*d*h+r*i*c-e*o*c)*k,t[12]=E*k,t[13]=(u*v*n-m*d*n+m*i*p-e*v*p-u*i*g+e*d*g)*k,t[14]=(m*o*n-r*v*n-m*i*l+e*v*l+r*i*g-e*o*g)*k,t[15]=(r*d*n-u*o*n+u*i*l-e*d*l-r*i*p+e*o*p)*k,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,h=a*r,u=a*o;return this.set(h*r+i,h*o-n*l,h*l+n*o,0,h*o+n*l,u*o+i,u*l-n*r,0,h*l-n*o,u*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,h=a+a,u=r+r,d=o+o,p=a*h,c=a*u,m=a*d,v=r*u,g=r*d,f=o*d,y=l*h,M=l*u,x=l*d,E=i.x,T=i.y,k=i.z;return n[0]=(1-(v+f))*E,n[1]=(c+x)*E,n[2]=(m-M)*E,n[3]=0,n[4]=(c-x)*T,n[5]=(1-(p+f))*T,n[6]=(g+y)*T,n[7]=0,n[8]=(m+M)*k,n[9]=(g-y)*k,n[10]=(1-(p+v))*k,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let a=$n.set(n[0],n[1],n[2]).length();const r=$n.set(n[4],n[5],n[6]).length(),o=$n.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],Fi.copy(this);const h=1/a,u=1/r,d=1/o;return Fi.elements[0]*=h,Fi.elements[1]*=h,Fi.elements[2]*=h,Fi.elements[4]*=u,Fi.elements[5]*=u,Fi.elements[6]*=u,Fi.elements[8]*=d,Fi.elements[9]*=d,Fi.elements[10]*=d,e.setFromRotationMatrix(Fi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,n,a,r,o=rn){const l=this.elements,h=2*a/(e-t),u=2*a/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n);let c,m;if(o===rn)c=-(r+a)/(r-a),m=-2*r*a/(r-a);else if(o===rr)c=-r/(r-a),m=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=c,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=rn){const l=this.elements,h=1/(e-t),u=1/(i-n),d=1/(r-a),p=(e+t)*h,c=(i+n)*u;let m,v;if(o===rn)m=(r+a)*d,v=-2*d;else if(o===rr)m=a*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-c,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const $n=new D,Fi=new ye,Zu=new D(0,0,0),Qu=new D(1,1,1),mn=new D,pa=new D,mi=new D,ql=new ye,$l=new Re;class Ve{constructor(t=0,e=0,i=0,n=Ve.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],l=n[1],h=n[5],u=n[9],d=n[2],p=n[6],c=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,c),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ee(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,c),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,c),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,c));break;case"XZY":this._z=Math.asin(-ee(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,c),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ql,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ve.DEFAULT_ORDER="XYZ";class Jd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ju=0;const Zl=new D,Zn=new Re,qi=new ye,fa=new D,Bs=new D,tp=new D,ep=new Re,Ql=new D(1,0,0),Jl=new D(0,1,0),tc=new D(0,0,1),ec={type:"added"},ip={type:"removed"},Qn={type:"childadded",child:null},Dr={type:"childremoved",child:null};class pi extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pi.DEFAULT_UP.clone();const t=new D,e=new Ve,i=new Re,n=new D(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ye},normalMatrix:{value:new Xt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=pi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zn.setFromAxisAngle(t,e),this.quaternion.multiply(Zn),this}rotateOnWorldAxis(t,e){return Zn.setFromAxisAngle(t,e),this.quaternion.premultiply(Zn),this}rotateX(t){return this.rotateOnAxis(Ql,t)}rotateY(t){return this.rotateOnAxis(Jl,t)}rotateZ(t){return this.rotateOnAxis(tc,t)}translateOnAxis(t,e){return Zl.copy(t).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ql,t)}translateY(t){return this.translateOnAxis(Jl,t)}translateZ(t){return this.translateOnAxis(tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fa.copy(t):fa.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Bs,fa,this.up):qi.lookAt(fa,Bs,this.up),this.quaternion.setFromRotationMatrix(qi),n&&(qi.extractRotation(n.matrixWorld),Zn.setFromRotationMatrix(qi),this.quaternion.premultiply(Zn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ec),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ec),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const d=l[h];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),h=r(t.textures),u=r(t.images),d=r(t.shapes),p=r(t.skeletons),c=r(t.animations),m=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),c.length>0&&(i.animations=c),m.length>0&&(i.nodes=m)}return i.object=n,i;function r(o){const l=[];for(const h in o){const u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}pi.DEFAULT_UP=new D(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new D,$i=new D,Fr=new D,Zi=new D,Jn=new D,ts=new D,ic=new D,Br=new D,Ur=new D,Or=new D,Nr=new Te,Gr=new Te,zr=new Te;class Ni{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Bi.subVectors(t,e),n.cross(Bi);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){Bi.subVectors(n,e),$i.subVectors(i,e),Fr.subVectors(t,e);const r=Bi.dot(Bi),o=Bi.dot($i),l=Bi.dot(Fr),h=$i.dot($i),u=$i.dot(Fr),d=r*h-o*o;if(d===0)return a.set(0,0,0),null;const p=1/d,c=(h*l-o*u)*p,m=(r*u-o*l)*p;return a.set(1-c-m,m,c)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,i,n,a,r,o,l){return this.getBarycoord(t,e,i,n,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Zi.x),l.addScaledVector(r,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(t,e,i,n,a,r){return Nr.setScalar(0),Gr.setScalar(0),zr.setScalar(0),Nr.fromBufferAttribute(t,e),Gr.fromBufferAttribute(t,i),zr.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Nr,a.x),r.addScaledVector(Gr,a.y),r.addScaledVector(zr,a.z),r}static isFrontFacing(t,e,i,n){return Bi.subVectors(i,e),$i.subVectors(t,e),Bi.cross($i).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Bi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return Ni.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return Ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;Jn.subVectors(n,i),ts.subVectors(a,i),Br.subVectors(t,i);const l=Jn.dot(Br),h=ts.dot(Br);if(l<=0&&h<=0)return e.copy(i);Ur.subVectors(t,n);const u=Jn.dot(Ur),d=ts.dot(Ur);if(u>=0&&d<=u)return e.copy(n);const p=l*d-u*h;if(p<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(i).addScaledVector(Jn,r);Or.subVectors(t,a);const c=Jn.dot(Or),m=ts.dot(Or);if(m>=0&&c<=m)return e.copy(a);const v=c*h-l*m;if(v<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(i).addScaledVector(ts,o);const g=u*m-c*d;if(g<=0&&d-u>=0&&c-m>=0)return ic.subVectors(a,n),o=(d-u)/(d-u+(c-m)),e.copy(n).addScaledVector(ic,o);const f=1/(g+v+p);return r=v*f,o=p*f,e.copy(i).addScaledVector(Jn,r).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Hr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=Ou(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=Hr(r,a,t+1/3),this.g=Hr(r,a,t),this.b=Hr(r,a,t-1/3)}return he.toWorkingColorSpace(this,n),this}setStyle(t,e=bi){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bi){const i=th[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ln(t.r),this.g=ln(t.g),this.b=ln(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bi){return he.fromWorkingColorSpace(Ye.copy(this),t),Math.round(ee(Ye.r*255,0,255))*65536+Math.round(ee(Ye.g*255,0,255))*256+Math.round(ee(Ye.b*255,0,255))}getHexString(t=bi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Ye.copy(this),e);const i=Ye.r,n=Ye.g,a=Ye.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,h;const u=(o+r)/2;if(o===r)l=0,h=0;else{const d=r-o;switch(h=u<=.5?d/(r+o):d/(2-r-o),r){case i:l=(n-a)/d+(n<a?6:0);break;case n:l=(a-i)/d+2;break;case a:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=bi){he.fromWorkingColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,n=Ye.b;return t!==bi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(ma);const i=Sr(gn.h,ma.h,e),n=Sr(gn.s,ma.s,e),a=Sr(gn.l,ma.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new ie;ie.NAMES=th;let np=0;class sa extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=Ms,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=yo,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wn,this.stencilZFail=Wn,this.stencilZPass=Wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mo&&(i.blendSrc=this.blendSrc),this.blendDst!==yo&&(i.blendDst=this.blendDst),this.blendEquation!==Un&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class sn extends sa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new D,ga=new jt;class Pe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vl,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ls(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ci(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=ci(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=ci(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ci(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=ci(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ci(e,this.array),i=ci(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ci(e,this.array),i=ci(i,this.array),n=ci(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=ci(e,this.array),i=ci(i,this.array),n=ci(n,this.array),a=ci(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vl&&(t.usage=this.usage),t}}class eh extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ih extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class we extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let sp=0;const wi=new ye,Vr=new pi,es=new D,gi=new Sn,Us=new Sn,Be=new D;class ri extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?ih:eh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Xt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return Vr.lookAt(t),Vr.updateMatrix(),this.applyMatrix4(Vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new we(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];gi.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new na);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(gi.min,Us.min),gi.expandByPoint(Be),Be.addVectors(gi.max,Us.max),gi.expandByPoint(Be)):(gi.expandByPoint(Us.min),gi.expandByPoint(Us.max))}gi.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)Be.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(Be));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Be.fromBufferAttribute(o,h),l&&(es.fromBufferAttribute(t,h),Be.add(es)),n=Math.max(n,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<i.count;S++)o[S]=new D,l[S]=new D;const h=new D,u=new D,d=new D,p=new jt,c=new jt,m=new jt,v=new D,g=new D;function f(S,b,_){h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,_),p.fromBufferAttribute(a,S),c.fromBufferAttribute(a,b),m.fromBufferAttribute(a,_),u.sub(h),d.sub(h),c.sub(p),m.sub(p);const C=1/(c.x*m.y-m.x*c.y);isFinite(C)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(d,-c.y).multiplyScalar(C),g.copy(d).multiplyScalar(c.x).addScaledVector(u,-m.x).multiplyScalar(C),o[S].add(v),o[b].add(v),o[_].add(v),l[S].add(g),l[b].add(g),l[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let S=0,b=y.length;S<b;++S){const _=y[S],C=_.start,F=_.count;for(let L=C,z=C+F;L<z;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new D,x=new D,E=new D,T=new D;function k(S){E.fromBufferAttribute(n,S),T.copy(E);const b=o[S];M.copy(b),M.sub(E.multiplyScalar(E.dot(b))).normalize(),x.crossVectors(T,b);const C=x.dot(l[S])<0?-1:1;r.setXYZW(S,M.x,M.y,M.z,C)}for(let S=0,b=y.length;S<b;++S){const _=y[S],C=_.start,F=_.count;for(let L=C,z=C+F;L<z;L+=3)k(t.getX(L+0)),k(t.getX(L+1)),k(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,c=i.count;p<c;p++)i.setXYZ(p,0,0,0);const n=new D,a=new D,r=new D,o=new D,l=new D,h=new D,u=new D,d=new D;if(t)for(let p=0,c=t.count;p<c;p+=3){const m=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);n.fromBufferAttribute(e,m),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),u.subVectors(r,a),d.subVectors(n,a),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),o.add(u),l.add(u),h.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let p=0,c=e.count;p<c;p+=3)n.fromBufferAttribute(e,p+0),a.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),u.subVectors(r,a),d.subVectors(n,a),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){const h=o.array,u=o.itemSize,d=o.normalized,p=new h.constructor(l.length*u);let c=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?c=l[v]*o.data.stride+o.offset:c=l[v]*u;for(let f=0;f<u;f++)p[m++]=h[c++]}return new Pe(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ri,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],h=t(l,i);e.setAttribute(o,h)}const a=this.morphAttributes;for(const o in a){const l=[],h=a[o];for(let u=0,d=h.length;u<d;u++){const p=h[u],c=t(p,i);l.push(c)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const n={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let d=0,p=h.length;d<p;d++){const c=h[d];u.push(c.toJSON(t.data))}u.length>0&&(n[l]=u,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const h in n){const u=n[h];this.setAttribute(h,u.clone(e))}const a=t.morphAttributes;for(const h in a){const u=[],d=a[h];for(let p=0,c=d.length;p<c;p++)u.push(d[p].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,u=r.length;h<u;h++){const d=r[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nc=new ye,Pn=new kl,va=new na,sc=new D,ba=new D,xa=new D,_a=new D,Kr=new D,Ma=new D,ac=new D,ya=new D;class me extends pi{constructor(t=new ri,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){Ma.set(0,0,0);for(let l=0,h=a.length;l<h;l++){const u=o[l],d=a[l];u!==0&&(Kr.fromBufferAttribute(d,t),r?Ma.addScaledVector(Kr,u):Ma.addScaledVector(Kr.sub(e),u))}e.add(Ma)}return e}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(a),Pn.copy(t.ray).recast(t.near),!(va.containsPoint(Pn.origin)===!1&&(Pn.intersectSphere(va,sc)===null||Pn.origin.distanceToSquared(sc)>(t.far-t.near)**2))&&(nc.copy(a).invert(),Pn.copy(t.ray).applyMatrix4(nc),!(i.boundingBox!==null&&Pn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pn)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,p=a.groups,c=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,v=p.length;m<v;m++){const g=p[m],f=r[g.materialIndex],y=Math.max(g.start,c.start),M=Math.min(o.count,Math.min(g.start+g.count,c.start+c.count));for(let x=y,E=M;x<E;x+=3){const T=o.getX(x),k=o.getX(x+1),S=o.getX(x+2);n=wa(this,f,t,i,h,u,d,T,k,S),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,c.start),v=Math.min(o.count,c.start+c.count);for(let g=m,f=v;g<f;g+=3){const y=o.getX(g),M=o.getX(g+1),x=o.getX(g+2);n=wa(this,r,t,i,h,u,d,y,M,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=p.length;m<v;m++){const g=p[m],f=r[g.materialIndex],y=Math.max(g.start,c.start),M=Math.min(l.count,Math.min(g.start+g.count,c.start+c.count));for(let x=y,E=M;x<E;x+=3){const T=x,k=x+1,S=x+2;n=wa(this,f,t,i,h,u,d,T,k,S),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,c.start),v=Math.min(l.count,c.start+c.count);for(let g=m,f=v;g<f;g+=3){const y=g,M=g+1,x=g+2;n=wa(this,r,t,i,h,u,d,y,M,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function ap(s,t,e,i,n,a,r,o){let l;if(t.side===$e?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,t.side===Gi,o),l===null)return null;ya.copy(o),ya.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(ya);return h<e.near||h>e.far?null:{distance:h,point:ya.clone(),object:s}}function wa(s,t,e,i,n,a,r,o,l,h){s.getVertexPosition(o,ba),s.getVertexPosition(l,xa),s.getVertexPosition(h,_a);const u=ap(s,t,e,i,ba,xa,_a,ac);if(u){const d=new D;Ni.getBarycoord(ac,ba,xa,_a,d),n&&(u.uv=Ni.getInterpolatedAttribute(n,o,l,h,d,new jt)),a&&(u.uv1=Ni.getInterpolatedAttribute(a,o,l,h,d,new jt)),r&&(u.normal=Ni.getInterpolatedAttribute(r,o,l,h,d,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c:h,normal:new D,materialIndex:0};Ni.getNormal(ba,xa,_a,p.normal),u.face=p,u.barycoord=d}return u}class aa extends ri{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],h=[],u=[],d=[];let p=0,c=0;m("z","y","x",-1,-1,i,e,t,r,a,0),m("z","y","x",1,-1,i,e,-t,r,a,1),m("x","z","y",1,1,t,i,e,n,r,2),m("x","z","y",1,-1,t,i,-e,n,r,3),m("x","y","z",1,-1,t,e,i,n,a,4),m("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function m(v,g,f,y,M,x,E,T,k,S,b){const _=x/k,C=E/S,F=x/2,L=E/2,z=T/2,Y=k+1,U=S+1;let V=0,H=0;const at=new D;for(let q=0;q<U;q++){const Q=q*C-L;for(let ct=0;ct<Y;ct++){const _t=ct*_-F;at[v]=_t*y,at[g]=Q*M,at[f]=z,h.push(at.x,at.y,at.z),at[v]=0,at[g]=0,at[f]=T>0?1:-1,u.push(at.x,at.y,at.z),d.push(ct/k),d.push(1-q/S),V+=1}}for(let q=0;q<S;q++)for(let Q=0;Q<k;Q++){const ct=p+Q+Y*q,_t=p+Q+Y*(q+1),X=p+(Q+1)+Y*(q+1),K=p+(Q+1)+Y*q;l.push(ct,_t,K),l.push(_t,X,K),H+=6}o.addGroup(c,H,b),c+=H,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rs(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ii(s){const t={};for(let e=0;e<s.length;e++){const i=Rs(s[e]);for(const n in i)t[n]=i[n]}return t}function rp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const op={clone:Rs,merge:ii};var lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends sa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class sh extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vn=new D,rc=new jt,oc=new jt;class Ti extends sh{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return al*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vn.x,vn.y).multiplyScalar(-t/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vn.x,vn.y).multiplyScalar(-t/vn.z)}getViewSize(t,e){return this.getViewBounds(t,rc,oc),e.subVectors(oc,rc)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(tr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*n/l,e-=r.offsetY*i/h,n*=r.width/l,i*=r.height/h}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const is=-90,ns=1;class dp extends pi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ti(is,ns,t,e);n.layers=this.layers,this.add(n);const a=new Ti(is,ns,t,e);a.layers=this.layers,this.add(a);const r=new Ti(is,ns,t,e);r.layers=this.layers,this.add(r);const o=new Ti(is,ns,t,e);o.layers=this.layers,this.add(o);const l=new Ti(is,ns,t,e);l.layers=this.layers,this.add(l);const h=new Ti(is,ns,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,l]=e;for(const h of e)this.remove(h);if(t===rn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,h,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),c=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,a),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,h),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,u),t.setRenderTarget(d,p,c),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class ah extends ai{constructor(t,e,i,n,a,r,o,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,i,n,a,r,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hp extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ah(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new aa(5,5,5),a=new Yi({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:yn});a.uniforms.tEquirect.value=e;const r=new me(n,a),o=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Pi),new dp(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}class up extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class pp extends ai{constructor(t=null,e=1,i=1,n,a,r,o,l,h=Mi,u=Mi,d,p){super(null,r,o,l,h,u,n,a,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wr=new D,fp=new D,mp=new Xt;class xn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Wr.subVectors(i,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Wr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||mp.getNormalMatrix(t),n=this.coplanarPoint(Wr).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rn=new na,ka=new D;class rh{constructor(t=new xn,e=new xn,i=new xn,n=new xn,a=new xn,r=new xn){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=rn){const i=this.planes,n=t.elements,a=n[0],r=n[1],o=n[2],l=n[3],h=n[4],u=n[5],d=n[6],p=n[7],c=n[8],m=n[9],v=n[10],g=n[11],f=n[12],y=n[13],M=n[14],x=n[15];if(i[0].setComponents(l-a,p-h,g-c,x-f).normalize(),i[1].setComponents(l+a,p+h,g+c,x+f).normalize(),i[2].setComponents(l+r,p+u,g+m,x+y).normalize(),i[3].setComponents(l-r,p-u,g-m,x-y).normalize(),i[4].setComponents(l-o,p-d,g-v,x-M).normalize(),e===rn)i[5].setComponents(l+o,p+d,g+v,x+M).normalize();else if(e===rr)i[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rn)}intersectsSprite(t){return Rn.center.set(0,0,0),Rn.radius=.7071067811865476,Rn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ka.x=n.normal.x>0?t.max.x:t.min.x,ka.y=n.normal.y>0?t.max.y:t.min.y,ka.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Sl extends sa{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const lr=new D,cr=new D,lc=new ye,Os=new kl,Sa=new na,Yr=new D,cc=new D;class gp extends pi{constructor(t=new ri,e=new Sl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)lr.fromBufferAttribute(e,n-1),cr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=lr.distanceTo(cr);t.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(n),Sa.radius+=a,t.ray.intersectsSphere(Sa)===!1)return;lc.copy(n).invert(),Os.copy(t.ray).applyMatrix4(lc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){const c=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let v=c,g=m-1;v<g;v+=h){const f=u.getX(v),y=u.getX(v+1),M=Ea(this,t,Os,l,f,y);M&&e.push(M)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(c),f=Ea(this,t,Os,l,v,g);f&&e.push(f)}}else{const c=Math.max(0,r.start),m=Math.min(p.count,r.start+r.count);for(let v=c,g=m-1;v<g;v+=h){const f=Ea(this,t,Os,l,v,v+1);f&&e.push(f)}if(this.isLineLoop){const v=Ea(this,t,Os,l,m-1,c);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ea(s,t,e,i,n,a){const r=s.geometry.attributes.position;if(lr.fromBufferAttribute(r,n),cr.fromBufferAttribute(r,a),e.distanceSqToSegment(lr,cr,Yr,cc)>i)return;Yr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Yr);if(!(l<t.near||l>t.far))return{distance:l,point:cc.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const dc=new D,hc=new D;class dr extends gp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)dc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+dc.distanceTo(hc);t.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ce extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}}class oh extends ai{constructor(t,e,i,n,a,r,o,l,h,u=ys){if(u!==ys&&u!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ys&&(i=Hn),i===void 0&&u===As&&(i=Ts),super(null,n,a,r,o,l,u,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Mi,this.minFilter=l!==void 0?l:Mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vr extends ri{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const a=[],r=[],o=[],l=[],h=new D,u=new jt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const c=i+d/e*n;h.x=t*Math.cos(c),h.y=t*Math.sin(c),r.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(r[p]/t+1)/2,u.y=(r[p+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class El extends ri{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const h=this;n=Math.floor(n),a=Math.floor(a);const u=[],d=[],p=[],c=[];let m=0;const v=[],g=i/2;let f=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(p,3)),this.setAttribute("uv",new we(c,2));function y(){const x=new D,E=new D;let T=0;const k=(e-t)/i;for(let S=0;S<=a;S++){const b=[],_=S/a,C=_*(e-t)+t;for(let F=0;F<=n;F++){const L=F/n,z=L*l+o,Y=Math.sin(z),U=Math.cos(z);E.x=C*Y,E.y=-_*i+g,E.z=C*U,d.push(E.x,E.y,E.z),x.set(Y,k,U).normalize(),p.push(x.x,x.y,x.z),c.push(L,1-_),b.push(m++)}v.push(b)}for(let S=0;S<n;S++)for(let b=0;b<a;b++){const _=v[b][S],C=v[b+1][S],F=v[b+1][S+1],L=v[b][S+1];(t>0||b!==0)&&(u.push(_,C,L),T+=3),(e>0||b!==a-1)&&(u.push(C,F,L),T+=3)}h.addGroup(f,T,0),f+=T}function M(x){const E=m,T=new jt,k=new D;let S=0;const b=x===!0?t:e,_=x===!0?1:-1;for(let F=1;F<=n;F++)d.push(0,g*_,0),p.push(0,_,0),c.push(.5,.5),m++;const C=m;for(let F=0;F<=n;F++){const z=F/n*l+o,Y=Math.cos(z),U=Math.sin(z);k.x=b*U,k.y=g*_,k.z=b*Y,d.push(k.x,k.y,k.z),p.push(0,_,0),T.x=Y*.5+.5,T.y=U*.5*_+.5,c.push(T.x,T.y),m++}for(let F=0;F<n;F++){const L=E+F,z=C+F;x===!0?u.push(z,z+1,L):u.push(z+1,z,L),S+=3}h.addGroup(f,S,x===!0?1:2),f+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class br extends ri{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,u=l+1,d=t/o,p=e/l,c=[],m=[],v=[],g=[];for(let f=0;f<u;f++){const y=f*p-r;for(let M=0;M<h;M++){const x=M*d-a;m.push(x,-y,0),v.push(0,0,1),g.push(M/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const M=y+h*f,x=y+h*(f+1),E=y+1+h*(f+1),T=y+1+h*f;c.push(M,x,T),c.push(x,E,T)}this.setIndex(c),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.width,t.height,t.widthSegments,t.heightSegments)}}class hr extends ri{constructor(t=.5,e=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],h=[],u=[];let d=t;const p=(e-t)/n,c=new D,m=new jt;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){const f=a+g/i*r;c.x=d*Math.cos(f),c.y=d*Math.sin(f),l.push(c.x,c.y,c.z),h.push(0,0,1),m.x=(c.x/e+1)/2,m.y=(c.y/e+1)/2,u.push(m.x,m.y)}d+=p}for(let v=0;v<n;v++){const g=v*(i+1);for(let f=0;f<i;f++){const y=f+g,M=y,x=y+i+1,E=y+i+2,T=y+1;o.push(M,x,T),o.push(x,E,T)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Tl extends ri{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let h=0;const u=[],d=new D,p=new D,c=[],m=[],v=[],g=[];for(let f=0;f<=i;f++){const y=[],M=f/i;let x=0;f===0&&r===0?x=.5/e:f===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const T=E/e;d.x=-t*Math.cos(n+T*a)*Math.sin(r+M*o),d.y=t*Math.cos(r+M*o),d.z=t*Math.sin(n+T*a)*Math.sin(r+M*o),m.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),g.push(T+x,1-M),y.push(h++)}u.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){const M=u[f][y+1],x=u[f][y],E=u[f+1][y],T=u[f+1][y+1];(f!==0||r>0)&&c.push(M,x,T),(f!==i-1||l<Math.PI)&&c.push(x,E,T)}this.setIndex(c),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vp extends sa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bp extends sa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class xp extends sh{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _p extends Ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class uc{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Mp extends dr{constructor(t=10,e=10,i=4473924,n=8947848){i=new ie(i),n=new ie(n);const a=e/2,r=t/e,o=t/2,l=[],h=[];for(let p=0,c=0,m=-o;p<=e;p++,m+=r){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);const v=p===a?i:n;v.toArray(h,c),c+=3,v.toArray(h,c),c+=3,v.toArray(h,c),c+=3,v.toArray(h,c),c+=3}const u=new ri;u.setAttribute("position",new we(l,3)),u.setAttribute("color",new we(h,3));const d=new Sl({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class yp extends Kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function pc(s,t,e,i){const n=wp(i);switch(e){case Hd:return s*t;case Kd:return s*t;case Wd:return s*t*2;case Yd:return s*t/n.components*n.byteLength;case Ml:return s*t/n.components*n.byteLength;case Xd:return s*t*2/n.components*n.byteLength;case yl:return s*t*2/n.components*n.byteLength;case Vd:return s*t*3/n.components*n.byteLength;case Ri:return s*t*4/n.components*n.byteLength;case wl:return s*t*4/n.components*n.byteLength;case qa:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Za:case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Do:case Bo:return Math.max(s,16)*Math.max(t,8)/4;case Lo:case Fo:return Math.max(s,8)*Math.max(t,8)/2;case Uo:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case jo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ja:case tl:case el:return Math.ceil(s/4)*Math.ceil(t/4)*16;case jd:case il:return Math.ceil(s/4)*Math.ceil(t/4)*8;case nl:case sl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wp(s){switch(s){case cn:case Nd:return{byteLength:1,components:1};case Js:case Gd:case ea:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case Hn:case bl:case an:return{byteLength:4,components:1};case zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lh(){let s=null,t=!1,e=null,i=null;function n(a,r){e(a,r),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function kp(s){const t=new WeakMap;function e(o,l){const h=o.array,u=o.usage,d=h.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,h,u),o.onUploadCallback();let c;if(h instanceof Float32Array)c=s.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?c=s.HALF_FLOAT:c=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)c=s.SHORT;else if(h instanceof Uint32Array)c=s.UNSIGNED_INT;else if(h instanceof Int32Array)c=s.INT;else if(h instanceof Int8Array)c=s.BYTE;else if(h instanceof Uint8Array)c=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)c=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:c,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){const u=l.array,d=l.updateRanges;if(s.bindBuffer(h,o),d.length===0)s.bufferSubData(h,0,u);else{d.sort((c,m)=>c.start-m.start);let p=0;for(let c=1;c<d.length;c++){const m=d[p],v=d[c];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++p,d[p]=v)}d.length=p+1;for(let c=0,m=d.length;c<m;c++){const v=d[c];s.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:a,update:r}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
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
}`,ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wf=`PhysicalMaterial material;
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
#endif`,kf=`struct PhysicalMaterial {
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
}`,Sf=`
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ff=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dm=`float getShadowMask() {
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
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,Hm=`#define LAMBERT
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
}`,Vm=`#define MATCAP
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
}`,Km=`#define MATCAP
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
}`,Wm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,$m=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,Qm=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,i0=`uniform vec3 color;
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
}`,n0=`uniform float rotation;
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
}`,s0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Sp,alphahash_pars_fragment:Ep,alphamap_fragment:Tp,alphamap_pars_fragment:Ap,alphatest_fragment:Pp,alphatest_pars_fragment:Rp,aomap_fragment:Cp,aomap_pars_fragment:Ip,batching_pars_vertex:Lp,batching_vertex:Dp,begin_vertex:Fp,beginnormal_vertex:Bp,bsdfs:Up,iridescence_fragment:Op,bumpmap_pars_fragment:Np,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Vp,color_fragment:Kp,color_pars_fragment:Wp,color_pars_vertex:Yp,color_vertex:Xp,common:jp,cube_uv_reflection_fragment:qp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Zp,displacementmap_vertex:Qp,emissivemap_fragment:Jp,emissivemap_pars_fragment:tf,colorspace_fragment:ef,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:af,envmap_pars_fragment:rf,envmap_pars_vertex:of,envmap_physical_pars_fragment:bf,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:df,fog_fragment:hf,fog_pars_fragment:uf,gradientmap_pars_fragment:pf,lightmap_pars_fragment:ff,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:vf,lights_toon_fragment:xf,lights_toon_pars_fragment:_f,lights_phong_fragment:Mf,lights_phong_pars_fragment:yf,lights_physical_fragment:wf,lights_physical_pars_fragment:kf,lights_fragment_begin:Sf,lights_fragment_maps:Ef,lights_fragment_end:Tf,logdepthbuf_fragment:Af,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:Cf,map_fragment:If,map_pars_fragment:Lf,map_particle_fragment:Df,map_particle_pars_fragment:Ff,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Of,morphcolor_vertex:Nf,morphnormal_vertex:Gf,morphtarget_pars_vertex:zf,morphtarget_vertex:Hf,normal_fragment_begin:Vf,normal_fragment_maps:Kf,normal_pars_fragment:Wf,normal_pars_vertex:Yf,normal_vertex:Xf,normalmap_pars_fragment:jf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:Zf,iridescence_pars_fragment:Qf,opaque_fragment:Jf,packing:tm,premultiplied_alpha_fragment:em,project_vertex:im,dithering_fragment:nm,dithering_pars_fragment:sm,roughnessmap_fragment:am,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:om,shadowmap_pars_vertex:lm,shadowmap_vertex:cm,shadowmask_pars_fragment:dm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:pm,skinnormal_vertex:fm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:vm,tonemapping_pars_fragment:bm,transmission_fragment:xm,transmission_pars_fragment:_m,uv_pars_fragment:Mm,uv_pars_vertex:ym,uv_vertex:wm,worldpos_vertex:km,background_vert:Sm,background_frag:Em,backgroundCube_vert:Tm,backgroundCube_frag:Am,cube_vert:Pm,cube_frag:Rm,depth_vert:Cm,depth_frag:Im,distanceRGBA_vert:Lm,distanceRGBA_frag:Dm,equirect_vert:Fm,equirect_frag:Bm,linedashed_vert:Um,linedashed_frag:Om,meshbasic_vert:Nm,meshbasic_frag:Gm,meshlambert_vert:zm,meshlambert_frag:Hm,meshmatcap_vert:Vm,meshmatcap_frag:Km,meshnormal_vert:Wm,meshnormal_frag:Ym,meshphong_vert:Xm,meshphong_frag:jm,meshphysical_vert:qm,meshphysical_frag:$m,meshtoon_vert:Zm,meshtoon_frag:Qm,points_vert:Jm,points_frag:t0,shadow_vert:e0,shadow_frag:i0,sprite_vert:n0,sprite_frag:s0},Et={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Ki={basic:{uniforms:ii([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ii([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ie(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ii([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ii([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ii([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new ie(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ii([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ii([Et.points,Et.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ii([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ii([Et.common,Et.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ii([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ii([Et.sprite,Et.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:ii([Et.common,Et.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:ii([Et.lights,Et.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ki.physical={uniforms:ii([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Ta={r:0,b:0,g:0},Cn=new Ve,a0=new ye;function r0(s,t,e,i,n,a,r){const o=new ie(0);let l=a===!0?0:1,h,u,d=null,p=0,c=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const E=m(M);E===null?f(o,l):E&&E.isColor&&(f(E,1),x=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,x){const E=m(x);E&&(E.isCubeTexture||E.mapping===gr)?(u===void 0&&(u=new me(new aa(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Rs(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,k,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Cn.copy(x.backgroundRotation),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Cn.y*=-1,Cn.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(Cn)),u.material.toneMapped=he.getTransfer(E.colorSpace)!==pe,(d!==E||p!==E.version||c!==s.toneMapping)&&(u.material.needsUpdate=!0,d=E,p=E.version,c=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new me(new br(2,2),new Yi({name:"BackgroundMaterial",uniforms:Rs(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=he.getTransfer(E.colorSpace)!==pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||p!==E.version||c!==s.toneMapping)&&(h.material.needsUpdate=!0,d=E,p=E.version,c=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function f(M,x){M.getRGB(Ta,nh(s)),i.buffers.color.setClear(Ta.r,Ta.g,Ta.b,x,r)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:v,addToRenderList:g,dispose:y}}function o0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=p(null);let a=n,r=!1;function o(_,C,F,L,z){let Y=!1;const U=d(L,F,C);a!==U&&(a=U,h(a.object)),Y=c(_,L,F,z),Y&&m(_,L,F,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,x(_,C,F,L),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function h(_){return s.bindVertexArray(_)}function u(_){return s.deleteVertexArray(_)}function d(_,C,F){const L=F.wireframe===!0;let z=i[_.id];z===void 0&&(z={},i[_.id]=z);let Y=z[C.id];Y===void 0&&(Y={},z[C.id]=Y);let U=Y[L];return U===void 0&&(U=p(l()),Y[L]=U),U}function p(_){const C=[],F=[],L=[];for(let z=0;z<e;z++)C[z]=0,F[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:L,object:_,attributes:{},index:null}}function c(_,C,F,L){const z=a.attributes,Y=C.attributes;let U=0;const V=F.getAttributes();for(const H in V)if(V[H].location>=0){const q=z[H];let Q=Y[H];if(Q===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;U++}return a.attributesNum!==U||a.index!==L}function m(_,C,F,L){const z={},Y=C.attributes;let U=0;const V=F.getAttributes();for(const H in V)if(V[H].location>=0){let q=Y[H];q===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(q=_.instanceColor));const Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),z[H]=Q,U++}a.attributes=z,a.attributesNum=U,a.index=L}function v(){const _=a.newAttributes;for(let C=0,F=_.length;C<F;C++)_[C]=0}function g(_){f(_,0)}function f(_,C){const F=a.newAttributes,L=a.enabledAttributes,z=a.attributeDivisors;F[_]=1,L[_]===0&&(s.enableVertexAttribArray(_),L[_]=1),z[_]!==C&&(s.vertexAttribDivisor(_,C),z[_]=C)}function y(){const _=a.newAttributes,C=a.enabledAttributes;for(let F=0,L=C.length;F<L;F++)C[F]!==_[F]&&(s.disableVertexAttribArray(F),C[F]=0)}function M(_,C,F,L,z,Y,U){U===!0?s.vertexAttribIPointer(_,C,F,z,Y):s.vertexAttribPointer(_,C,F,L,z,Y)}function x(_,C,F,L){v();const z=L.attributes,Y=F.getAttributes(),U=C.defaultAttributeValues;for(const V in Y){const H=Y[V];if(H.location>=0){let at=z[V];if(at===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),at!==void 0){const q=at.normalized,Q=at.itemSize,ct=t.get(at);if(ct===void 0)continue;const _t=ct.buffer,X=ct.type,K=ct.bytesPerElement,et=X===s.INT||X===s.UNSIGNED_INT||at.gpuType===bl;if(at.isInterleavedBufferAttribute){const nt=at.data,xt=nt.stride,At=at.offset;if(nt.isInstancedInterleavedBuffer){for(let It=0;It<H.locationSize;It++)f(H.location+It,nt.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let It=0;It<H.locationSize;It++)g(H.location+It);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let It=0;It<H.locationSize;It++)M(H.location+It,Q/H.locationSize,X,q,xt*K,(At+Q/H.locationSize*It)*K,et)}else{if(at.isInstancedBufferAttribute){for(let nt=0;nt<H.locationSize;nt++)f(H.location+nt,at.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let nt=0;nt<H.locationSize;nt++)g(H.location+nt);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let nt=0;nt<H.locationSize;nt++)M(H.location+nt,Q/H.locationSize,X,q,Q*K,Q/H.locationSize*nt*K,et)}}else if(U!==void 0){const q=U[V];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(H.location,q);break;case 3:s.vertexAttrib3fv(H.location,q);break;case 4:s.vertexAttrib4fv(H.location,q);break;default:s.vertexAttrib1fv(H.location,q)}}}}y()}function E(){S();for(const _ in i){const C=i[_];for(const F in C){const L=C[F];for(const z in L)u(L[z].object),delete L[z];delete C[F]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;const C=i[_.id];for(const F in C){const L=C[F];for(const z in L)u(L[z].object),delete L[z];delete C[F]}delete i[_.id]}function k(_){for(const C in i){const F=i[C];if(F[_.id]===void 0)continue;const L=F[_.id];for(const z in L)u(L[z].object),delete L[z];delete F[_.id]}}function S(){b(),r=!0,a!==n&&(a=n,h(a.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:S,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function l0(s,t,e){let i;function n(h){i=h}function a(h,u){s.drawArrays(i,h,u),e.update(u,i,1)}function r(h,u,d){d!==0&&(s.drawArraysInstanced(i,h,u,d),e.update(u,i,d))}function o(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,d);let c=0;for(let m=0;m<d;m++)c+=u[m];e.update(c,i,1)}function l(h,u,d,p){if(d===0)return;const c=t.get("WEBGL_multi_draw");if(c===null)for(let m=0;m<h.length;m++)r(h[m],u[m],p[m]);else{c.multiDrawArraysInstancedWEBGL(i,h,0,u,0,p,0,d);let m=0;for(let v=0;v<d;v++)m+=u[v]*p[v];e.update(m,i,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function c0(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const k=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(k){return!(k!==Ri&&i.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(k){const S=k===ea&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==cn&&i.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==an&&!S)}function l(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),c=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:c,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:E,maxSamples:T}}function d0(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new xn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const c=d.length!==0||p||i!==0||n;return n=p,i=d.length,c},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,c){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,f=s.get(d);if(!n||m===null||m.length===0||a&&!g)a?u(null):h();else{const y=a?0:i,M=y*4;let x=f.clippingState||null;l.value=x,x=u(m,p,M,c);for(let E=0;E!==M;++E)x[E]=e[E];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,p,c,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const f=c+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,x=c;M!==v;++M,x+=4)r.copy(d[M]).applyMatrix4(y,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function h0(s){let t=new WeakMap;function e(r,o){return o===Ro?r.mapping=Ss:o===Co&&(r.mapping=Es),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ro||o===Co)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const h=new hp(l.height);return h.fromEquirectangularTexture(s,r),t.set(r,h),r.addEventListener("dispose",n),e(h.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const xs=4,fc=[.125,.215,.35,.446,.526,.582],On=20,Xr=new xp,mc=new ie;let jr=null,qr=0,$r=0,Zr=!1;const Dn=(1+Math.sqrt(5))/2,ss=1/Dn,gc=[new D(-Dn,ss,0),new D(Dn,ss,0),new D(-ss,0,Dn),new D(ss,0,Dn),new D(0,Dn,-ss),new D(0,Dn,ss),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class vc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){jr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jr,qr,$r),this._renderer.xr.enabled=Zr,t.scissorTest=!1,Aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:ea,format:Ri,colorSpace:Ps,depthBuffer:!1},n=bc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bc(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u0(a)),this._blurMaterial=p0(a,t,e)}return n}_compileMaterial(t){const e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Xr)}_sceneToCubeUV(t,e,i,n){const o=new Ti(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(mc),u.toneMapping=wn,u.autoClear=!1;const c=new sn({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),m=new me(new aa,c);let v=!1;const g=t.background;g?g.isColor&&(c.color.copy(g),t.background=null,v=!0):(c.color.copy(mc),v=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(h[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,h[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,h[f]));const M=this._cubeSize;Aa(n,y*M,f>2?M:0,M,M),u.setRenderTarget(n),v&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Ss||t.mapping===Es;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=_c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xc());const a=n?this._cubemapMaterial:this._equirectMaterial,r=new me(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Aa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Xr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let a=1;a<n;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=gc[(n-a-1)%gc.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,n,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",a),this._halfBlur(r,t,i,i,n,"longitudinal",a)}_halfBlur(t,e,i,n,a,r,o){const l=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new me(this._lodPlanes[n],h),p=h.uniforms,c=this._sizeLods[i]-1,m=isFinite(a)?Math.PI/(2*c):2*Math.PI/(2*On-1),v=a/m,g=isFinite(a)?1+Math.floor(u*v):On;g>On&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${On}`);const f=[];let y=0;for(let k=0;k<On;++k){const S=k/v,b=Math.exp(-S*S/2);f.push(b),k===0?y+=b:k<g&&(y+=2*b)}for(let k=0;k<f.length;k++)f[k]=f[k]/y;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=r==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:M}=this;p.dTheta.value=m,p.mipInt.value=M-i;const x=this._sizeLods[n],E=3*x*(n>M-xs?n-M+xs:0),T=4*(this._cubeSize-x);Aa(e,E,T,3*x,2*x),l.setRenderTarget(e),l.render(d,Xr)}}function u0(s){const t=[],e=[],i=[];let n=s;const a=s-xs+1+fc.length;for(let r=0;r<a;r++){const o=Math.pow(2,n);e.push(o);let l=1/o;r>s-xs?l=fc[r-s+xs-1]:r===0&&(l=0),i.push(l);const h=1/(o-2),u=-h,d=1+h,p=[u,u,d,u,d,d,u,u,d,d,u,d],c=6,m=6,v=3,g=2,f=1,y=new Float32Array(v*m*c),M=new Float32Array(g*m*c),x=new Float32Array(f*m*c);for(let T=0;T<c;T++){const k=T%3*2/3-1,S=T>2?0:-1,b=[k,S,0,k+2/3,S,0,k+2/3,S+1,0,k,S,0,k+2/3,S+1,0,k,S+1,0];y.set(b,v*m*T),M.set(p,g*m*T);const _=[T,T,T,T,T,T];x.set(_,f*m*T)}const E=new ri;E.setAttribute("position",new Pe(y,v)),E.setAttribute("uv",new Pe(M,g)),E.setAttribute("faceIndex",new Pe(x,f)),t.push(E),n>xs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function bc(s,t,e){const i=new Vn(s,t,e);return i.texture.mapping=gr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Aa(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function p0(s,t,e){const i=new Float32Array(On),n=new D(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:On,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Al(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function xc(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function _c(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Al(){return`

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
	`}function f0(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,h=l===Ro||l===Co,u=l===Ss||l===Es;if(h||u){let d=t.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new vc(s)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const c=o.image;return h&&c&&c.height>0||u&&c&&n(c)?(e===null&&(e=new vc(s)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function n(o){let l=0;const h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function a(o){const l=o.target;l.removeEventListener("dispose",a);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function m0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&gs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function g0(s,t,e,i){const n={},a=new WeakMap;function r(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",r),delete n[p.id];const c=a.get(p);c&&(t.remove(c),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return n[p.id]===!0||(p.addEventListener("dispose",r),n[p.id]=!0,e.memory.geometries++),p}function l(d){const p=d.attributes;for(const c in p)t.update(p[c],s.ARRAY_BUFFER)}function h(d){const p=[],c=d.index,m=d.attributes.position;let v=0;if(c!==null){const y=c.array;v=c.version;for(let M=0,x=y.length;M<x;M+=3){const E=y[M+0],T=y[M+1],k=y[M+2];p.push(E,T,T,k,k,E)}}else if(m!==void 0){const y=m.array;v=m.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const E=M+0,T=M+1,k=M+2;p.push(E,T,T,k,k,E)}}else return;const g=new($d(p)?ih:eh)(p,1);g.version=v;const f=a.get(d);f&&t.remove(f),a.set(d,g)}function u(d){const p=a.get(d);if(p){const c=d.index;c!==null&&p.version<c.version&&h(d)}else h(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function v0(s,t,e){let i;function n(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,c){s.drawElements(i,c,a,p*r),e.update(c,i,1)}function h(p,c,m){m!==0&&(s.drawElementsInstanced(i,c,a,p*r,m),e.update(c,i,m))}function u(p,c,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,a,p,0,m);let g=0;for(let f=0;f<m;f++)g+=c[f];e.update(g,i,1)}function d(p,c,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)h(p[f]/r,c[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(i,c,0,a,p,0,v,0,m);let f=0;for(let y=0;y<m;y++)f+=c[y]*v[y];e.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function b0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function x0(s,t,e){const i=new WeakMap,n=new Te;function a(r,o,l){const h=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==d){let _=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",_)};var c=_;p!==void 0&&p.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let E=o.attributes.position.count*x,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const k=new Float32Array(E*T*4*d),S=new Qd(k,E,T,d);S.type=an,S.needsUpdate=!0;const b=x*4;for(let C=0;C<d;C++){const F=f[C],L=y[C],z=M[C],Y=E*T*4*C;for(let U=0;U<F.count;U++){const V=U*b;m===!0&&(n.fromBufferAttribute(F,U),k[Y+V+0]=n.x,k[Y+V+1]=n.y,k[Y+V+2]=n.z,k[Y+V+3]=0),v===!0&&(n.fromBufferAttribute(L,U),k[Y+V+4]=n.x,k[Y+V+5]=n.y,k[Y+V+6]=n.z,k[Y+V+7]=0),g===!0&&(n.fromBufferAttribute(z,U),k[Y+V+8]=n.x,k[Y+V+9]=n.y,k[Y+V+10]=n.z,k[Y+V+11]=z.itemSize===4?n.w:1)}}p={count:d,texture:S,size:new jt(E,T)},i.set(o,p),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<h.length;g++)m+=h[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:a}}function _0(s,t,e,i){let n=new WeakMap;function a(l){const h=i.render.frame,u=l.geometry,d=t.get(l,u);if(n.get(d)!==h&&(t.update(d),n.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,h))),l.isSkinnedMesh){const p=l.skeleton;n.get(p)!==h&&(p.update(),n.set(p,h))}return d}function r(){n=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:r}}const ch=new ai,Mc=new oh(1,1),dh=new Qd,hh=new qu,uh=new ah,yc=[],wc=[],kc=new Float32Array(16),Sc=new Float32Array(9),Ec=new Float32Array(4);function Cs(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=yc[n];if(a===void 0&&(a=new Float32Array(n),yc[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function xr(s,t){let e=wc[t];e===void 0&&(e=new Int32Array(t),wc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function M0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function w0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function k0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function S0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Ec.set(i),s.uniformMatrix2fv(this.addr,!1,Ec),De(e,i)}}function E0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Sc.set(i),s.uniformMatrix3fv(this.addr,!1,Sc),De(e,i)}}function T0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;kc.set(i),s.uniformMatrix4fv(this.addr,!1,kc),De(e,i)}}function A0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function P0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function I0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function B0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?(Mc.compareFunction=qd,a=Mc):a=ch,e.setTexture2D(t||a,n)}function U0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||hh,n)}function O0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||uh,n)}function N0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||dh,n)}function G0(s){switch(s){case 5126:return M0;case 35664:return y0;case 35665:return w0;case 35666:return k0;case 35674:return S0;case 35675:return E0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return P0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return I0;case 36294:return L0;case 36295:return D0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return N0}}function z0(s,t){s.uniform1fv(this.addr,t)}function H0(s,t){const e=Cs(t,this.size,2);s.uniform2fv(this.addr,e)}function V0(s,t){const e=Cs(t,this.size,3);s.uniform3fv(this.addr,e)}function K0(s,t){const e=Cs(t,this.size,4);s.uniform4fv(this.addr,e)}function W0(s,t){const e=Cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Y0(s,t){const e=Cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function X0(s,t){const e=Cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function j0(s,t){s.uniform1iv(this.addr,t)}function q0(s,t){s.uniform2iv(this.addr,t)}function $0(s,t){s.uniform3iv(this.addr,t)}function Z0(s,t){s.uniform4iv(this.addr,t)}function Q0(s,t){s.uniform1uiv(this.addr,t)}function J0(s,t){s.uniform2uiv(this.addr,t)}function tg(s,t){s.uniform3uiv(this.addr,t)}function eg(s,t){s.uniform4uiv(this.addr,t)}function ig(s,t,e){const i=this.cache,n=t.length,a=xr(e,n);Le(i,a)||(s.uniform1iv(this.addr,a),De(i,a));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||ch,a[r])}function ng(s,t,e){const i=this.cache,n=t.length,a=xr(e,n);Le(i,a)||(s.uniform1iv(this.addr,a),De(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||hh,a[r])}function sg(s,t,e){const i=this.cache,n=t.length,a=xr(e,n);Le(i,a)||(s.uniform1iv(this.addr,a),De(i,a));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||uh,a[r])}function ag(s,t,e){const i=this.cache,n=t.length,a=xr(e,n);Le(i,a)||(s.uniform1iv(this.addr,a),De(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||dh,a[r])}function rg(s){switch(s){case 5126:return z0;case 35664:return H0;case 35665:return V0;case 35666:return K0;case 35674:return W0;case 35675:return Y0;case 35676:return X0;case 5124:case 35670:return j0;case 35667:case 35671:return q0;case 35668:case 35672:return $0;case 35669:case 35673:return Z0;case 5125:return Q0;case 36294:return J0;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return ag}}class og{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=G0(e.type)}}class lg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}}class cg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const Qr=/(\w+)(\])?(\[|\.)?/g;function Tc(s,t){s.seq.push(t),s.map[t.id]=t}function dg(s,t,e){const i=s.name,n=i.length;for(Qr.lastIndex=0;;){const a=Qr.exec(i),r=Qr.lastIndex;let o=a[1];const l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===n){Tc(e,h===void 0?new og(o,s,t):new lg(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new cg(o),Tc(e,d)),e=d}}}class er{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const a=t.getActiveUniform(e,n),r=t.getUniformLocation(e,a.name);dg(a,r,this)}}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Ac(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const hg=37297;let ug=0;function pg(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Pc=new Xt;function fg(s){he._getMatrix(Pc,he.workingColorSpace,s);const t=`mat3( ${Pc.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case ar:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Rc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+pg(s.getShaderSource(t),r)}else return n}function mg(s,t){const e=fg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gg(s,t){let e;switch(t){case xu:e="Linear";break;case _u:e="Reinhard";break;case Mu:e="Cineon";break;case yu:e="ACESFilmic";break;case ku:e="AgX";break;case Su:e="Neutral";break;case wu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Pa=new D;function vg(){he.getLuminanceCoefficients(Pa);const s=Pa.x.toFixed(4),t=Pa.y.toFixed(4),e=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function xg(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _g(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function js(s){return s!==""}function Cc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ic(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(s){return s.replace(Mg,wg)}const yg=new Map;function wg(s,t){let e=qt[t];if(e===void 0){const i=yg.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}const kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lc(s){return s.replace(kg,Sg)}function Sg(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Dc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Eg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===nn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ss:case Es:t="ENVMAP_TYPE_CUBE";break;case gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ag(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Es:t="ENVMAP_MODE_REFRACTION";break}return t}function Pg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ud:t="ENVMAP_BLENDING_MULTIPLY";break;case vu:t="ENVMAP_BLENDING_MIX";break;case bu:t="ENVMAP_BLENDING_ADD";break}return t}function Rg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Cg(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Eg(e),h=Tg(e),u=Ag(e),d=Pg(e),p=Rg(e),c=bg(e),m=xg(a),v=n.createProgram();let g,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(js).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(js).join(`
`),f.length>0&&(f+=`
`)):(g=[Dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),f=[Dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?qt.tonemapping_pars_fragment:"",e.toneMapping!==wn?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,mg("linearToOutputTexel",e.outputColorSpace),vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),r=rl(r),r=Cc(r,e),r=Ic(r,e),o=rl(o),o=Cc(o,e),o=Ic(o,e),r=Lc(r),o=Lc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=y+g+r,x=y+f+o,E=Ac(n,n.VERTEX_SHADER,M),T=Ac(n,n.FRAGMENT_SHADER,x);n.attachShader(v,E),n.attachShader(v,T),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function k(C){if(s.debug.checkShaderErrors){const F=n.getProgramInfoLog(v).trim(),L=n.getShaderInfoLog(E).trim(),z=n.getShaderInfoLog(T).trim();let Y=!0,U=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,E,T);else{const V=Rc(n,E,"vertex"),H=Rc(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+V+`
`+H)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||z==="")&&(U=!1);U&&(C.diagnostics={runnable:Y,programLog:F,vertexShader:{log:L,prefix:g},fragmentShader:{log:z,prefix:f}})}n.deleteShader(E),n.deleteShader(T),S=new er(n,v),b=_g(n,v)}let S;this.getUniforms=function(){return S===void 0&&k(this),S};let b;this.getAttributes=function(){return b===void 0&&k(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(v,hg)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let Ig=0;class Lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Dg(t),e.set(t,i)),i}}class Dg{constructor(t){this.id=Ig++,this.code=t,this.usedTimes=0}}function Fg(s,t,e,i,n,a,r){const o=new Jd,l=new Lg,h=new Set,u=[],d=n.logarithmicDepthBuffer,p=n.vertexTextures;let c=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function g(b,_,C,F,L){const z=F.fog,Y=L.geometry,U=b.isMeshStandardMaterial?F.environment:null,V=(b.isMeshStandardMaterial?e:t).get(b.envMap||U),H=V&&V.mapping===gr?V.image.height:null,at=m[b.type];b.precision!==null&&(c=n.getMaxPrecision(b.precision),c!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",c,"instead."));const q=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Q=q!==void 0?q.length:0;let ct=0;Y.morphAttributes.position!==void 0&&(ct=1),Y.morphAttributes.normal!==void 0&&(ct=2),Y.morphAttributes.color!==void 0&&(ct=3);let _t,X,K,et;if(at){const de=Ki[at];_t=de.vertexShader,X=de.fragmentShader}else _t=b.vertexShader,X=b.fragmentShader,l.update(b),K=l.getVertexShaderID(b),et=l.getFragmentShaderID(b);const nt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),At=L.isInstancedMesh===!0,It=L.isBatchedMesh===!0,Ot=!!b.map,wt=!!b.matcap,Gt=!!V,I=!!b.aoMap,zt=!!b.lightMap,rt=!!b.bumpMap,ft=!!b.normalMap,lt=!!b.displacementMap,Ut=!!b.emissiveMap,dt=!!b.metalnessMap,R=!!b.roughnessMap,w=b.anisotropy>0,N=b.clearcoat>0,$=b.dispersion>0,tt=b.iridescence>0,Z=b.sheen>0,Mt=b.transmission>0,bt=w&&!!b.anisotropyMap,pt=N&&!!b.clearcoatMap,mt=N&&!!b.clearcoatNormalMap,it=N&&!!b.clearcoatRoughnessMap,gt=tt&&!!b.iridescenceMap,Tt=tt&&!!b.iridescenceThicknessMap,St=Z&&!!b.sheenColorMap,vt=Z&&!!b.sheenRoughnessMap,Ht=!!b.specularMap,Nt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,B=Mt&&!!b.transmissionMap,kt=Mt&&!!b.thicknessMap,J=!!b.gradientMap,st=!!b.alphaMap,Rt=b.alphaTest>0,Pt=!!b.alphaHash,Kt=!!b.extensions;let ge=wn;b.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ge=s.toneMapping);const Ce={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:_t,fragmentShader:X,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:c,batching:It,batchingColor:It&&L._colorsTexture!==null,instancing:At,instancingColor:At&&L.instanceColor!==null,instancingMorph:At&&L.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ps,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:wt,envMap:Gt,envMapMode:Gt&&V.mapping,envMapCubeUVHeight:H,aoMap:I,lightMap:zt,bumpMap:rt,normalMap:ft,displacementMap:p&&lt,emissiveMap:Ut,normalMapObjectSpace:ft&&b.normalMapType===Ru,normalMapTangentSpace:ft&&b.normalMapType===Pu,metalnessMap:dt,roughnessMap:R,anisotropy:w,anisotropyMap:bt,clearcoat:N,clearcoatMap:pt,clearcoatNormalMap:mt,clearcoatRoughnessMap:it,dispersion:$,iridescence:tt,iridescenceMap:gt,iridescenceThicknessMap:Tt,sheen:Z,sheenColorMap:St,sheenRoughnessMap:vt,specularMap:Ht,specularColorMap:Nt,specularIntensityMap:Zt,transmission:Mt,transmissionMap:B,thicknessMap:kt,gradientMap:J,opaque:b.transparent===!1&&b.blending===Ms&&b.alphaToCoverage===!1,alphaMap:st,alphaTest:Rt,alphaHash:Pt,combine:b.combine,mapUv:Ot&&v(b.map.channel),aoMapUv:I&&v(b.aoMap.channel),lightMapUv:zt&&v(b.lightMap.channel),bumpMapUv:rt&&v(b.bumpMap.channel),normalMapUv:ft&&v(b.normalMap.channel),displacementMapUv:lt&&v(b.displacementMap.channel),emissiveMapUv:Ut&&v(b.emissiveMap.channel),metalnessMapUv:dt&&v(b.metalnessMap.channel),roughnessMapUv:R&&v(b.roughnessMap.channel),anisotropyMapUv:bt&&v(b.anisotropyMap.channel),clearcoatMapUv:pt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:St&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(b.sheenRoughnessMap.channel),specularMapUv:Ht&&v(b.specularMap.channel),specularColorMapUv:Nt&&v(b.specularColorMap.channel),specularIntensityMapUv:Zt&&v(b.specularIntensityMap.channel),transmissionMapUv:B&&v(b.transmissionMap.channel),thicknessMapUv:kt&&v(b.thicknessMap.channel),alphaMapUv:st&&v(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ft||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!Y.attributes.uv&&(Ot||st),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ct,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&he.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&he.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_i,flipSided:b.side===$e,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Kt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&b.extensions.multiDraw===!0||It)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ce.vertexUv1s=h.has(1),Ce.vertexUv2s=h.has(2),Ce.vertexUv3s=h.has(3),h.clear(),Ce}function f(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)_.push(C),_.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(_,b),M(_,b),_.push(s.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function y(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const _=m[b.type];let C;if(_){const F=Ki[_];C=op.clone(F.uniforms)}else C=b.uniforms;return C}function E(b,_){let C;for(let F=0,L=u.length;F<L;F++){const z=u[F];if(z.cacheKey===_){C=z,++C.usedTimes;break}}return C===void 0&&(C=new Cg(s,_,b,a),u.push(C)),C}function T(b){if(--b.usedTimes===0){const _=u.indexOf(b);u[_]=u[u.length-1],u.pop(),b.destroy()}}function k(b){l.remove(b)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:E,releaseProgram:T,releaseShaderCache:k,programs:u,dispose:S}}function Bg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function Ug(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Fc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bc(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(d,p,c,m,v,g){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:c,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},s[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=c,f.groupOrder=m,f.renderOrder=d.renderOrder,f.z=v,f.group=g),t++,f}function o(d,p,c,m,v,g){const f=r(d,p,c,m,v,g);c.transmission>0?i.push(f):c.transparent===!0?n.push(f):e.push(f)}function l(d,p,c,m,v,g){const f=r(d,p,c,m,v,g);c.transmission>0?i.unshift(f):c.transparent===!0?n.unshift(f):e.unshift(f)}function h(d,p){e.length>1&&e.sort(d||Ug),i.length>1&&i.sort(p||Fc),n.length>1&&n.sort(p||Fc)}function u(){for(let d=t,p=s.length;d<p;d++){const c=s[d];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:u,sort:h}}function Og(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new Bc,s.set(i,[r])):n>=a.length?(r=new Bc,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ng(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ie};break;case"SpotLight":e={position:new D,direction:new D,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Gg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let zg=0;function Hg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vg(s){const t=new Ng,e=Gg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);const n=new D,a=new ye,r=new ye;function o(h){let u=0,d=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let c=0,m=0,v=0,g=0,f=0,y=0,M=0,x=0,E=0,T=0,k=0;h.sort(Hg);for(let b=0,_=h.length;b<_;b++){const C=h[b],F=C.color,L=C.intensity,z=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=F.r*L,d+=F.g*L,p+=F.b*L;else if(C.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(C.sh.coefficients[U],L);k++}else if(C.isDirectionalLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,H=e.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,i.directionalShadow[c]=H,i.directionalShadowMap[c]=Y,i.directionalShadowMatrix[c]=C.shadow.matrix,y++}i.directional[c]=U,c++}else if(C.isSpotLight){const U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(F).multiplyScalar(L),U.distance=z,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,i.spot[v]=U;const V=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,V.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[v]=V.matrix,C.castShadow){const H=e.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=Y,x++}v++}else if(C.isRectAreaLight){const U=t.get(C);U.color.copy(F).multiplyScalar(L),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=U,g++}else if(C.isPointLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){const V=C.shadow,H=e.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=U,m++}else if(C.isHemisphereLight){const U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(L),U.groundColor.copy(C.groundColor).multiplyScalar(L),i.hemi[f]=U,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;const S=i.hash;(S.directionalLength!==c||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==g||S.hemiLength!==f||S.numDirectionalShadows!==y||S.numPointShadows!==M||S.numSpotShadows!==x||S.numSpotMaps!==E||S.numLightProbes!==k)&&(i.directional.length=c,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=k,S.directionalLength=c,S.pointLength=m,S.spotLength=v,S.rectAreaLength=g,S.hemiLength=f,S.numDirectionalShadows=y,S.numPointShadows=M,S.numSpotShadows=x,S.numSpotMaps=E,S.numLightProbes=k,i.version=zg++)}function l(h,u){let d=0,p=0,c=0,m=0,v=0;const g=u.matrixWorldInverse;for(let f=0,y=h.length;f<y;f++){const M=h[f];if(M.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),d++}else if(M.isSpotLight){const x=i.spot[c];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),c++}else if(M.isRectAreaLight){const x=i.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function Uc(s){const t=new Vg(s),e=[],i=[];function n(u){h.camera=u,e.length=0,i.length=0}function a(u){e.push(u)}function r(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:h,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Kg(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new Uc(s),t.set(n,[o])):a>=r.length?(o=new Uc(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`;function Xg(s,t,e){let i=new rh;const n=new jt,a=new jt,r=new Te,o=new vp({depthPacking:Au}),l=new bp,h={},u=e.maxTextureSize,d={[Gi]:$e,[$e]:Gi,[_i]:_i},p=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Wg,fragmentShader:Yg}),c=p.clone();c.defines.HORIZONTAL_PASS=1;const m=new ri;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new me(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bd;let f=this.type;this.render=function(T,k,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const b=s.getRenderTarget(),_=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),F=s.state;F.setBlending(yn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const L=f!==nn&&this.type===nn,z=f===nn&&this.type!==nn;for(let Y=0,U=T.length;Y<U;Y++){const V=T[Y],H=V.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const at=H.getFrameExtents();if(n.multiply(at),a.copy(H.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(a.x=Math.floor(u/at.x),n.x=a.x*at.x,H.mapSize.x=a.x),n.y>u&&(a.y=Math.floor(u/at.y),n.y=a.y*at.y,H.mapSize.y=a.y)),H.map===null||L===!0||z===!0){const Q=this.type!==nn?{minFilter:Mi,magFilter:Mi}:{};H.map!==null&&H.map.dispose(),H.map=new Vn(n.x,n.y,Q),H.map.texture.name=V.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const q=H.getViewportCount();for(let Q=0;Q<q;Q++){const ct=H.getViewport(Q);r.set(a.x*ct.x,a.y*ct.y,a.x*ct.z,a.y*ct.w),F.viewport(r),H.updateMatrices(V,Q),i=H.getFrustum(),x(k,S,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===nn&&y(H,S),H.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(b,_,C)};function y(T,k){const S=t.update(v);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,c.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,c.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Vn(n.x,n.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(k,null,S,p,v,null),c.uniforms.shadow_pass.value=T.mapPass.texture,c.uniforms.resolution.value=T.mapSize,c.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(k,null,S,c,v,null)}function M(T,k,S,b){let _=null;const C=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)_=C;else if(_=S.isPointLight===!0?l:o,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const F=_.uuid,L=k.uuid;let z=h[F];z===void 0&&(z={},h[F]=z);let Y=z[L];Y===void 0&&(Y=_.clone(),z[L]=Y,k.addEventListener("dispose",E)),_=Y}if(_.visible=k.visible,_.wireframe=k.wireframe,b===nn?_.side=k.shadowSide!==null?k.shadowSide:k.side:_.side=k.shadowSide!==null?k.shadowSide:d[k.side],_.alphaMap=k.alphaMap,_.alphaTest=k.alphaTest,_.map=k.map,_.clipShadows=k.clipShadows,_.clippingPlanes=k.clippingPlanes,_.clipIntersection=k.clipIntersection,_.displacementMap=k.displacementMap,_.displacementScale=k.displacementScale,_.displacementBias=k.displacementBias,_.wireframeLinewidth=k.wireframeLinewidth,_.linewidth=k.linewidth,S.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const F=s.properties.get(_);F.light=S}return _}function x(T,k,S,b,_){if(T.visible===!1)return;if(T.layers.test(k.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===nn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const L=t.update(T),z=T.material;if(Array.isArray(z)){const Y=L.groups;for(let U=0,V=Y.length;U<V;U++){const H=Y[U],at=z[H.materialIndex];if(at&&at.visible){const q=M(T,at,b,_);T.onBeforeShadow(s,T,k,S,L,q,H),s.renderBufferDirect(S,null,L,q,T,H),T.onAfterShadow(s,T,k,S,L,q,H)}}}else if(z.visible){const Y=M(T,z,b,_);T.onBeforeShadow(s,T,k,S,L,Y,null),s.renderBufferDirect(S,null,L,Y,T,null),T.onAfterShadow(s,T,k,S,L,Y,null)}}const F=T.children;for(let L=0,z=F.length;L<z;L++)x(F[L],k,S,b,_)}function E(T){T.target.removeEventListener("dispose",E);for(const S in h){const b=h[S],_=T.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const jg={[wo]:ko,[So]:Ao,[Eo]:Po,[ks]:To,[ko]:wo,[Ao]:So,[Po]:Eo,[To]:ks};function qg(s,t){function e(){let B=!1;const kt=new Te;let J=null;const st=new Te(0,0,0,0);return{setMask:function(Rt){J!==Rt&&!B&&(s.colorMask(Rt,Rt,Rt,Rt),J=Rt)},setLocked:function(Rt){B=Rt},setClear:function(Rt,Pt,Kt,ge,Ce){Ce===!0&&(Rt*=ge,Pt*=ge,Kt*=ge),kt.set(Rt,Pt,Kt,ge),st.equals(kt)===!1&&(s.clearColor(Rt,Pt,Kt,ge),st.copy(kt))},reset:function(){B=!1,J=null,st.set(-1,0,0,0)}}}function i(){let B=!1,kt=!1,J=null,st=null,Rt=null;return{setReversed:function(Pt){if(kt!==Pt){const Kt=t.get("EXT_clip_control");kt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);const ge=Rt;Rt=null,this.setClear(ge)}kt=Pt},getReversed:function(){return kt},setTest:function(Pt){Pt?nt(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(Pt){J!==Pt&&!B&&(s.depthMask(Pt),J=Pt)},setFunc:function(Pt){if(kt&&(Pt=jg[Pt]),st!==Pt){switch(Pt){case wo:s.depthFunc(s.NEVER);break;case ko:s.depthFunc(s.ALWAYS);break;case So:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case Eo:s.depthFunc(s.EQUAL);break;case To:s.depthFunc(s.GEQUAL);break;case Ao:s.depthFunc(s.GREATER);break;case Po:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=Pt}},setLocked:function(Pt){B=Pt},setClear:function(Pt){Rt!==Pt&&(kt&&(Pt=1-Pt),s.clearDepth(Pt),Rt=Pt)},reset:function(){B=!1,J=null,st=null,Rt=null,kt=!1}}}function n(){let B=!1,kt=null,J=null,st=null,Rt=null,Pt=null,Kt=null,ge=null,Ce=null;return{setTest:function(de){B||(de?nt(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(de){kt!==de&&!B&&(s.stencilMask(de),kt=de)},setFunc:function(de,oi,yi){(J!==de||st!==oi||Rt!==yi)&&(s.stencilFunc(de,oi,yi),J=de,st=oi,Rt=yi)},setOp:function(de,oi,yi){(Pt!==de||Kt!==oi||ge!==yi)&&(s.stencilOp(de,oi,yi),Pt=de,Kt=oi,ge=yi)},setLocked:function(de){B=de},setClear:function(de){Ce!==de&&(s.clearStencil(de),Ce=de)},reset:function(){B=!1,kt=null,J=null,st=null,Rt=null,Pt=null,Kt=null,ge=null,Ce=null}}}const a=new e,r=new i,o=new n,l=new WeakMap,h=new WeakMap;let u={},d={},p=new WeakMap,c=[],m=null,v=!1,g=null,f=null,y=null,M=null,x=null,E=null,T=null,k=new ie(0,0,0),S=0,b=!1,_=null,C=null,F=null,L=null,z=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,V=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=V>=2);let at=null,q={};const Q=s.getParameter(s.SCISSOR_BOX),ct=s.getParameter(s.VIEWPORT),_t=new Te().fromArray(Q),X=new Te().fromArray(ct);function K(B,kt,J,st){const Rt=new Uint8Array(4),Pt=s.createTexture();s.bindTexture(B,Pt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<J;Kt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(kt,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(kt+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return Pt}const et={};et[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),et[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),et[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),nt(s.DEPTH_TEST),r.setFunc(ks),rt(!1),ft(Ol),nt(s.CULL_FACE),I(yn);function nt(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function xt(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function At(B,kt){return d[B]!==kt?(s.bindFramebuffer(B,kt),d[B]=kt,B===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=kt),B===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=kt),!0):!1}function It(B,kt){let J=c,st=!1;if(B){J=p.get(kt),J===void 0&&(J=[],p.set(kt,J));const Rt=B.textures;if(J.length!==Rt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let Pt=0,Kt=Rt.length;Pt<Kt;Pt++)J[Pt]=s.COLOR_ATTACHMENT0+Pt;J.length=Rt.length,st=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,st=!0);st&&s.drawBuffers(J)}function Ot(B){return m!==B?(s.useProgram(B),m=B,!0):!1}const wt={[Un]:s.FUNC_ADD,[tu]:s.FUNC_SUBTRACT,[eu]:s.FUNC_REVERSE_SUBTRACT};wt[iu]=s.MIN,wt[nu]=s.MAX;const Gt={[su]:s.ZERO,[au]:s.ONE,[ru]:s.SRC_COLOR,[Mo]:s.SRC_ALPHA,[uu]:s.SRC_ALPHA_SATURATE,[du]:s.DST_COLOR,[lu]:s.DST_ALPHA,[ou]:s.ONE_MINUS_SRC_COLOR,[yo]:s.ONE_MINUS_SRC_ALPHA,[hu]:s.ONE_MINUS_DST_COLOR,[cu]:s.ONE_MINUS_DST_ALPHA,[pu]:s.CONSTANT_COLOR,[fu]:s.ONE_MINUS_CONSTANT_COLOR,[mu]:s.CONSTANT_ALPHA,[gu]:s.ONE_MINUS_CONSTANT_ALPHA};function I(B,kt,J,st,Rt,Pt,Kt,ge,Ce,de){if(B===yn){v===!0&&(xt(s.BLEND),v=!1);return}if(v===!1&&(nt(s.BLEND),v=!0),B!==Jh){if(B!==g||de!==b){if((f!==Un||x!==Un)&&(s.blendEquation(s.FUNC_ADD),f=Un,x=Un),de)switch(B){case Ms:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nl:s.blendFunc(s.ONE,s.ONE);break;case Gl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ms:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Gl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,M=null,E=null,T=null,k.set(0,0,0),S=0,g=B,b=de}return}Rt=Rt||kt,Pt=Pt||J,Kt=Kt||st,(kt!==f||Rt!==x)&&(s.blendEquationSeparate(wt[kt],wt[Rt]),f=kt,x=Rt),(J!==y||st!==M||Pt!==E||Kt!==T)&&(s.blendFuncSeparate(Gt[J],Gt[st],Gt[Pt],Gt[Kt]),y=J,M=st,E=Pt,T=Kt),(ge.equals(k)===!1||Ce!==S)&&(s.blendColor(ge.r,ge.g,ge.b,Ce),k.copy(ge),S=Ce),g=B,b=!1}function zt(B,kt){B.side===_i?xt(s.CULL_FACE):nt(s.CULL_FACE);let J=B.side===$e;kt&&(J=!J),rt(J),B.blending===Ms&&B.transparent===!1?I(yn):I(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),a.setMask(B.colorWrite);const st=B.stencilWrite;o.setTest(st),st&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ut(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function rt(B){_!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),_=B)}function ft(B){B!==$h?(nt(s.CULL_FACE),B!==C&&(B===Ol?s.cullFace(s.BACK):B===Zh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),C=B}function lt(B){B!==F&&(U&&s.lineWidth(B),F=B)}function Ut(B,kt,J){B?(nt(s.POLYGON_OFFSET_FILL),(L!==kt||z!==J)&&(s.polygonOffset(kt,J),L=kt,z=J)):xt(s.POLYGON_OFFSET_FILL)}function dt(B){B?nt(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function R(B){B===void 0&&(B=s.TEXTURE0+Y-1),at!==B&&(s.activeTexture(B),at=B)}function w(B,kt,J){J===void 0&&(at===null?J=s.TEXTURE0+Y-1:J=at);let st=q[J];st===void 0&&(st={type:void 0,texture:void 0},q[J]=st),(st.type!==B||st.texture!==kt)&&(at!==J&&(s.activeTexture(J),at=J),s.bindTexture(B,kt||et[B]),st.type=B,st.texture=kt)}function N(){const B=q[at];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Mt(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function bt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(B){_t.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),_t.copy(B))}function vt(B){X.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),X.copy(B))}function Ht(B,kt){let J=h.get(kt);J===void 0&&(J=new WeakMap,h.set(kt,J));let st=J.get(B);st===void 0&&(st=s.getUniformBlockIndex(kt,B.name),J.set(B,st))}function Nt(B,kt){const st=h.get(kt).get(B);l.get(kt)!==st&&(s.uniformBlockBinding(kt,st,B.__bindingPointIndex),l.set(kt,st))}function Zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},at=null,q={},d={},p=new WeakMap,c=[],m=null,v=!1,g=null,f=null,y=null,M=null,x=null,E=null,T=null,k=new ie(0,0,0),S=0,b=!1,_=null,C=null,F=null,L=null,z=null,_t.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:nt,disable:xt,bindFramebuffer:At,drawBuffers:It,useProgram:Ot,setBlending:I,setMaterial:zt,setFlipSided:rt,setCullFace:ft,setLineWidth:lt,setPolygonOffset:Ut,setScissorTest:dt,activeTexture:R,bindTexture:w,unbindTexture:N,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:gt,texImage3D:Tt,updateUBOMapping:Ht,uniformBlockBinding:Nt,texStorage2D:mt,texStorage3D:it,texSubImage2D:Z,texSubImage3D:Mt,compressedTexSubImage2D:bt,compressedTexSubImage3D:pt,scissor:St,viewport:vt,reset:Zt}}function $g(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new jt,u=new WeakMap;let d;const p=new WeakMap;let c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return c?new OffscreenCanvas(R,w):or("canvas")}function v(R,w,N){let $=1;const tt=dt(R);if((tt.width>N||tt.height>N)&&($=N/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor($*tt.width),Mt=Math.floor($*tt.height);d===void 0&&(d=m(Z,Mt));const bt=w?m(Z,Mt):d;return bt.width=Z,bt.height=Mt,bt.getContext("2d").drawImage(R,0,0,Z,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+Mt+")."),bt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function g(R){return R.generateMipmaps}function f(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,w,N,$,tt=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=w;if(w===s.RED&&(N===s.FLOAT&&(Z=s.R32F),N===s.HALF_FLOAT&&(Z=s.R16F),N===s.UNSIGNED_BYTE&&(Z=s.R8)),w===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(Z=s.R8UI),N===s.UNSIGNED_SHORT&&(Z=s.R16UI),N===s.UNSIGNED_INT&&(Z=s.R32UI),N===s.BYTE&&(Z=s.R8I),N===s.SHORT&&(Z=s.R16I),N===s.INT&&(Z=s.R32I)),w===s.RG&&(N===s.FLOAT&&(Z=s.RG32F),N===s.HALF_FLOAT&&(Z=s.RG16F),N===s.UNSIGNED_BYTE&&(Z=s.RG8)),w===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(Z=s.RG8UI),N===s.UNSIGNED_SHORT&&(Z=s.RG16UI),N===s.UNSIGNED_INT&&(Z=s.RG32UI),N===s.BYTE&&(Z=s.RG8I),N===s.SHORT&&(Z=s.RG16I),N===s.INT&&(Z=s.RG32I)),w===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),N===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),N===s.UNSIGNED_INT&&(Z=s.RGB32UI),N===s.BYTE&&(Z=s.RGB8I),N===s.SHORT&&(Z=s.RGB16I),N===s.INT&&(Z=s.RGB32I)),w===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),N===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),N===s.UNSIGNED_INT&&(Z=s.RGBA32UI),N===s.BYTE&&(Z=s.RGBA8I),N===s.SHORT&&(Z=s.RGBA16I),N===s.INT&&(Z=s.RGBA32I)),w===s.RGB&&N===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),w===s.RGBA){const Mt=tt?ar:he.getTransfer($);N===s.FLOAT&&(Z=s.RGBA32F),N===s.HALF_FLOAT&&(Z=s.RGBA16F),N===s.UNSIGNED_BYTE&&(Z=Mt===pe?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(R,w){let N;return R?w===null||w===Hn||w===Ts?N=s.DEPTH24_STENCIL8:w===an?N=s.DEPTH32F_STENCIL8:w===Js&&(N=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hn||w===Ts?N=s.DEPTH_COMPONENT24:w===an?N=s.DEPTH_COMPONENT32F:w===Js&&(N=s.DEPTH_COMPONENT16),N}function E(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Mi&&R.minFilter!==Pi?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function T(R){const w=R.target;w.removeEventListener("dispose",T),S(w),w.isVideoTexture&&u.delete(w)}function k(R){const w=R.target;w.removeEventListener("dispose",k),_(w)}function S(R){const w=i.get(R);if(w.__webglInit===void 0)return;const N=R.source,$=p.get(N);if($){const tt=$[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(R),Object.keys($).length===0&&p.delete(N)}i.remove(R)}function b(R){const w=i.get(R);s.deleteTexture(w.__webglTexture);const N=R.source,$=p.get(N);delete $[w.__cacheKey],r.memory.textures--}function _(R){const w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let tt=0;tt<w.__webglFramebuffer[$].length;tt++)s.deleteFramebuffer(w.__webglFramebuffer[$][tt]);else s.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)s.deleteFramebuffer(w.__webglFramebuffer[$]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const N=R.textures;for(let $=0,tt=N.length;$<tt;$++){const Z=i.get(N[$]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),r.memory.textures--),i.remove(N[$])}i.remove(R)}let C=0;function F(){C=0}function L(){const R=C;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),C+=1,R}function z(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Y(R,w){const N=i.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){const $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(N,R,w);return}}e.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+w)}function U(R,w){const N=i.get(R);if(R.version>0&&N.__version!==R.version){X(N,R,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+w)}function V(R,w){const N=i.get(R);if(R.version>0&&N.__version!==R.version){X(N,R,w);return}e.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+w)}function H(R,w){const N=i.get(R);if(R.version>0&&N.__version!==R.version){K(N,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+w)}const at={[sr]:s.REPEAT,[Mn]:s.CLAMP_TO_EDGE,[Io]:s.MIRRORED_REPEAT},q={[Mi]:s.NEAREST,[Eu]:s.NEAREST_MIPMAP_NEAREST,[oa]:s.NEAREST_MIPMAP_LINEAR,[Pi]:s.LINEAR,[kr]:s.LINEAR_MIPMAP_NEAREST,[Gn]:s.LINEAR_MIPMAP_LINEAR},Q={[Cu]:s.NEVER,[Uu]:s.ALWAYS,[Iu]:s.LESS,[qd]:s.LEQUAL,[Lu]:s.EQUAL,[Bu]:s.GEQUAL,[Du]:s.GREATER,[Fu]:s.NOTEQUAL};function ct(R,w){if(w.type===an&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Pi||w.magFilter===kr||w.magFilter===oa||w.magFilter===Gn||w.minFilter===Pi||w.minFilter===kr||w.minFilter===oa||w.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,at[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,at[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,at[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,q[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,q[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Q[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mi||w.minFilter!==oa&&w.minFilter!==Gn||w.type===an&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function _t(R,w){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));const $=w.source;let tt=p.get($);tt===void 0&&(tt={},p.set($,tt));const Z=z(w);if(Z!==R.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,N=!0),tt[Z].usedTimes++;const Mt=tt[R.__cacheKey];Mt!==void 0&&(tt[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&b(w)),R.__cacheKey=Z,R.__webglTexture=tt[Z].texture}return N}function X(R,w,N){let $=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=s.TEXTURE_3D);const tt=_t(R,w),Z=w.source;e.bindTexture($,R.__webglTexture,s.TEXTURE0+N);const Mt=i.get(Z);if(Z.version!==Mt.__version||tt===!0){e.activeTexture(s.TEXTURE0+N);const bt=he.getPrimaries(he.workingColorSpace),pt=w.colorSpace===_n?null:he.getPrimaries(w.colorSpace),mt=w.colorSpace===_n||bt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let it=v(w.image,!1,n.maxTextureSize);it=Ut(w,it);const gt=a.convert(w.format,w.colorSpace),Tt=a.convert(w.type);let St=M(w.internalFormat,gt,Tt,w.colorSpace,w.isVideoTexture);ct($,w);let vt;const Ht=w.mipmaps,Nt=w.isVideoTexture!==!0,Zt=Mt.__version===void 0||tt===!0,B=Z.dataReady,kt=E(w,it);if(w.isDepthTexture)St=x(w.format===As,w.type),Zt&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,St,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,St,it.width,it.height,0,gt,Tt,null));else if(w.isDataTexture)if(Ht.length>0){Nt&&Zt&&e.texStorage2D(s.TEXTURE_2D,kt,St,Ht[0].width,Ht[0].height);for(let J=0,st=Ht.length;J<st;J++)vt=Ht[J],Nt?B&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,vt.width,vt.height,gt,Tt,vt.data):e.texImage2D(s.TEXTURE_2D,J,St,vt.width,vt.height,0,gt,Tt,vt.data);w.generateMipmaps=!1}else Nt?(Zt&&e.texStorage2D(s.TEXTURE_2D,kt,St,it.width,it.height),B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,gt,Tt,it.data)):e.texImage2D(s.TEXTURE_2D,0,St,it.width,it.height,0,gt,Tt,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Nt&&Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,St,Ht[0].width,Ht[0].height,it.depth);for(let J=0,st=Ht.length;J<st;J++)if(vt=Ht[J],w.format!==Ri)if(gt!==null)if(Nt){if(B)if(w.layerUpdates.size>0){const Rt=pc(vt.width,vt.height,w.format,w.type);for(const Pt of w.layerUpdates){const Kt=vt.data.subarray(Pt*Rt/vt.data.BYTES_PER_ELEMENT,(Pt+1)*Rt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,Pt,vt.width,vt.height,1,gt,Kt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,vt.width,vt.height,it.depth,gt,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,St,vt.width,vt.height,it.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,vt.width,vt.height,it.depth,gt,Tt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,J,St,vt.width,vt.height,it.depth,0,gt,Tt,vt.data)}else{Nt&&Zt&&e.texStorage2D(s.TEXTURE_2D,kt,St,Ht[0].width,Ht[0].height);for(let J=0,st=Ht.length;J<st;J++)vt=Ht[J],w.format!==Ri?gt!==null?Nt?B&&e.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,J,St,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?B&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,vt.width,vt.height,gt,Tt,vt.data):e.texImage2D(s.TEXTURE_2D,J,St,vt.width,vt.height,0,gt,Tt,vt.data)}else if(w.isDataArrayTexture)if(Nt){if(Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,St,it.width,it.height,it.depth),B)if(w.layerUpdates.size>0){const J=pc(it.width,it.height,w.format,w.type);for(const st of w.layerUpdates){const Rt=it.data.subarray(st*J/it.data.BYTES_PER_ELEMENT,(st+1)*J/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,it.width,it.height,1,gt,Tt,Rt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Tt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,St,it.width,it.height,it.depth,0,gt,Tt,it.data);else if(w.isData3DTexture)Nt?(Zt&&e.texStorage3D(s.TEXTURE_3D,kt,St,it.width,it.height,it.depth),B&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Tt,it.data)):e.texImage3D(s.TEXTURE_3D,0,St,it.width,it.height,it.depth,0,gt,Tt,it.data);else if(w.isFramebufferTexture){if(Zt)if(Nt)e.texStorage2D(s.TEXTURE_2D,kt,St,it.width,it.height);else{let J=it.width,st=it.height;for(let Rt=0;Rt<kt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,St,J,st,0,gt,Tt,null),J>>=1,st>>=1}}else if(Ht.length>0){if(Nt&&Zt){const J=dt(Ht[0]);e.texStorage2D(s.TEXTURE_2D,kt,St,J.width,J.height)}for(let J=0,st=Ht.length;J<st;J++)vt=Ht[J],Nt?B&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,gt,Tt,vt):e.texImage2D(s.TEXTURE_2D,J,St,gt,Tt,vt);w.generateMipmaps=!1}else if(Nt){if(Zt){const J=dt(it);e.texStorage2D(s.TEXTURE_2D,kt,St,J.width,J.height)}B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Tt,it)}else e.texImage2D(s.TEXTURE_2D,0,St,gt,Tt,it);g(w)&&f($),Mt.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function K(R,w,N){if(w.image.length!==6)return;const $=_t(R,w),tt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+N);const Z=i.get(tt);if(tt.version!==Z.__version||$===!0){e.activeTexture(s.TEXTURE0+N);const Mt=he.getPrimaries(he.workingColorSpace),bt=w.colorSpace===_n?null:he.getPrimaries(w.colorSpace),pt=w.colorSpace===_n||Mt===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const mt=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,gt=[];for(let st=0;st<6;st++)!mt&&!it?gt[st]=v(w.image[st],!0,n.maxCubemapSize):gt[st]=it?w.image[st].image:w.image[st],gt[st]=Ut(w,gt[st]);const Tt=gt[0],St=a.convert(w.format,w.colorSpace),vt=a.convert(w.type),Ht=M(w.internalFormat,St,vt,w.colorSpace),Nt=w.isVideoTexture!==!0,Zt=Z.__version===void 0||$===!0,B=tt.dataReady;let kt=E(w,Tt);ct(s.TEXTURE_CUBE_MAP,w);let J;if(mt){Nt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,Ht,Tt.width,Tt.height);for(let st=0;st<6;st++){J=gt[st].mipmaps;for(let Rt=0;Rt<J.length;Rt++){const Pt=J[Rt];w.format!==Ri?St!==null?Nt?B&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,0,0,Pt.width,Pt.height,St,Pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,Ht,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,0,0,Pt.width,Pt.height,St,vt,Pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,Ht,Pt.width,Pt.height,0,St,vt,Pt.data)}}}else{if(J=w.mipmaps,Nt&&Zt){J.length>0&&kt++;const st=dt(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,Ht,st.width,st.height)}for(let st=0;st<6;st++)if(it){Nt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,gt[st].width,gt[st].height,St,vt,gt[st].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ht,gt[st].width,gt[st].height,0,St,vt,gt[st].data);for(let Rt=0;Rt<J.length;Rt++){const Kt=J[Rt].image[st].image;Nt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,0,0,Kt.width,Kt.height,St,vt,Kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,Ht,Kt.width,Kt.height,0,St,vt,Kt.data)}}else{Nt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,St,vt,gt[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ht,St,vt,gt[st]);for(let Rt=0;Rt<J.length;Rt++){const Pt=J[Rt];Nt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,0,0,St,vt,Pt.image[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,Ht,St,vt,Pt.image[st])}}}g(w)&&f(s.TEXTURE_CUBE_MAP),Z.__version=tt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function et(R,w,N,$,tt,Z){const Mt=a.convert(N.format,N.colorSpace),bt=a.convert(N.type),pt=M(N.internalFormat,Mt,bt,N.colorSpace),mt=i.get(w),it=i.get(N);if(it.__renderTarget=w,!mt.__hasExternalTextures){const gt=Math.max(1,w.width>>Z),Tt=Math.max(1,w.height>>Z);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,pt,gt,Tt,w.depth,0,Mt,bt,null):e.texImage2D(tt,Z,pt,gt,Tt,0,Mt,bt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ft(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,tt,it.__webglTexture,0,rt(w)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,tt,it.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(R,w,N){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){const $=w.depthTexture,tt=$&&$.isDepthTexture?$.type:null,Z=x(w.stencilBuffer,tt),Mt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=rt(w);ft(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt,Z,w.width,w.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt,Z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Z,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,R)}else{const $=w.textures;for(let tt=0;tt<$.length;tt++){const Z=$[tt],Mt=a.convert(Z.format,Z.colorSpace),bt=a.convert(Z.type),pt=M(Z.internalFormat,Mt,bt,Z.colorSpace),mt=rt(w);N&&ft(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,pt,w.width,w.height):ft(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,pt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,pt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y(w.depthTexture,0);const tt=$.__webglTexture,Z=rt(w);if(w.depthTexture.format===ys)ft(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(w.depthTexture.format===As)ft(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function At(R){const w=i.get(R),N=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const $=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=$}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");xt(w.__webglFramebuffer,R)}else if(N){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=s.createRenderbuffer(),nt(w.__webglDepthbuffer[$],R,!1);else{const tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),nt(w.__webglDepthbuffer,R,!1);else{const $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(R,w,N){const $=i.get(R);w!==void 0&&et($.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&At(R)}function Ot(R){const w=R.texture,N=i.get(R),$=i.get(w);R.addEventListener("dispose",k);const tt=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Mt=tt.length>1;if(Mt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=w.version,r.memory.textures++),Z){N.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(w.mipmaps&&w.mipmaps.length>0){N.__webglFramebuffer[bt]=[];for(let pt=0;pt<w.mipmaps.length;pt++)N.__webglFramebuffer[bt][pt]=s.createFramebuffer()}else N.__webglFramebuffer[bt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){N.__webglFramebuffer=[];for(let bt=0;bt<w.mipmaps.length;bt++)N.__webglFramebuffer[bt]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let bt=0,pt=tt.length;bt<pt;bt++){const mt=i.get(tt[bt]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&ft(R)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let bt=0;bt<tt.length;bt++){const pt=tt[bt];N.__webglColorRenderbuffer[bt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[bt]);const mt=a.convert(pt.format,pt.colorSpace),it=a.convert(pt.type),gt=M(pt.internalFormat,mt,it,pt.colorSpace,R.isXRRenderTarget===!0),Tt=rt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,gt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,N.__webglColorRenderbuffer[bt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),nt(N.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),ct(s.TEXTURE_CUBE_MAP,w);for(let bt=0;bt<6;bt++)if(w.mipmaps&&w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)et(N.__webglFramebuffer[bt][pt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,pt);else et(N.__webglFramebuffer[bt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(w)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let bt=0,pt=tt.length;bt<pt;bt++){const mt=tt[bt],it=i.get(mt);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),ct(s.TEXTURE_2D,mt),et(N.__webglFramebuffer,R,mt,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,0),g(mt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let bt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(bt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(bt,$.__webglTexture),ct(bt,w),w.mipmaps&&w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)et(N.__webglFramebuffer[pt],R,w,s.COLOR_ATTACHMENT0,bt,pt);else et(N.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,bt,0);g(w)&&f(bt),e.unbindTexture()}R.depthBuffer&&At(R)}function wt(R){const w=R.textures;for(let N=0,$=w.length;N<$;N++){const tt=w[N];if(g(tt)){const Z=y(R),Mt=i.get(tt).__webglTexture;e.bindTexture(Z,Mt),f(Z),e.unbindTexture()}}}const Gt=[],I=[];function zt(R){if(R.samples>0){if(ft(R)===!1){const w=R.textures,N=R.width,$=R.height;let tt=s.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=i.get(R),bt=w.length>1;if(bt)for(let pt=0;pt<w.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<w.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),bt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const mt=i.get(w[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,mt,0)}s.blitFramebuffer(0,0,N,$,0,0,N,$,tt,s.NEAREST),l===!0&&(Gt.length=0,I.length=0,Gt.push(s.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Gt.push(Z),I.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),bt)for(let pt=0;pt<w.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const mt=i.get(w[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function rt(R){return Math.min(n.maxSamples,R.samples)}function ft(R){const w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(R){const w=r.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Ut(R,w){const N=R.colorSpace,$=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==Ps&&N!==_n&&(he.getTransfer(N)===pe?($!==Ri||tt!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),w}function dt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=L,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=H,this.rebindTextures=It,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ft}function Zg(s,t){function e(i,n=_n){let a;const r=he.getTransfer(n);if(i===cn)return s.UNSIGNED_BYTE;if(i===xl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return s.UNSIGNED_SHORT_5_5_5_1;if(i===zd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Nd)return s.BYTE;if(i===Gd)return s.SHORT;if(i===Js)return s.UNSIGNED_SHORT;if(i===bl)return s.INT;if(i===Hn)return s.UNSIGNED_INT;if(i===an)return s.FLOAT;if(i===ea)return s.HALF_FLOAT;if(i===Hd)return s.ALPHA;if(i===Vd)return s.RGB;if(i===Ri)return s.RGBA;if(i===Kd)return s.LUMINANCE;if(i===Wd)return s.LUMINANCE_ALPHA;if(i===ys)return s.DEPTH_COMPONENT;if(i===As)return s.DEPTH_STENCIL;if(i===Yd)return s.RED;if(i===Ml)return s.RED_INTEGER;if(i===Xd)return s.RG;if(i===yl)return s.RG_INTEGER;if(i===wl)return s.RGBA_INTEGER;if(i===qa||i===$a||i===Za||i===Qa)if(r===pe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===qa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===qa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$a)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lo||i===Do||i===Fo||i===Bo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Lo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Do)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uo||i===Oo||i===No)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Uo||i===Oo)return r===pe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===No)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Go||i===zo||i===Ho||i===Vo||i===Ko||i===Wo||i===Yo||i===Xo||i===jo||i===qo||i===$o||i===Zo||i===Qo||i===Jo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Go)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ho)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ko)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$o)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jo)return r===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ja||i===tl||i===el)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Ja)return r===pe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===el)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jd||i===il||i===nl||i===sl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ja)return a.COMPRESSED_RED_RGTC1_EXT;if(i===il)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const Qg={type:"move"};class Jr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),f=this._getHandJoint(h,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=u.position.distanceTo(d.position),c=.02,m=.005;h.inputState.pinching&&p>c+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=c-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`;class ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new ai,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Yi({vertexShader:Jg,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new br(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iv extends Kn{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,h=null,u=null,d=null,p=null,c=null,m=null;const v=new ev,g=e.getContextAttributes();let f=null,y=null;const M=[],x=[],E=new jt;let T=null;const k=new Ti;k.viewport=new Te;const S=new Ti;S.viewport=new Te;const b=[k,S],_=new _p;let C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=M[X];return K===void 0&&(K=new Jr,M[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=M[X];return K===void 0&&(K=new Jr,M[X]=K),K.getGripSpace()},this.getHand=function(X){let K=M[X];return K===void 0&&(K=new Jr,M[X]=K),K.getHandSpace()};function L(X){const K=x.indexOf(X.inputSource);if(K===-1)return;const et=M[K];et!==void 0&&(et.update(X.inputSource,X.frame,h||r),et.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",Y);for(let X=0;X<M.length;X++){const K=x[X];K!==null&&(x[X]=null,M[X].disconnect(K))}C=null,F=null,v.reset(),t.setRenderTarget(f),c=null,p=null,d=null,n=null,y=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return p!==null?p:c},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(f=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",z),n.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let et=null,nt=null,xt=null;g.depth&&(xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?As:ys,nt=g.stencil?Ts:Hn);const At={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:a};d=new XRWebGLBinding(n,e),p=d.createProjectionLayer(At),n.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Vn(p.textureWidth,p.textureHeight,{format:Ri,type:cn,depthTexture:new oh(p.textureWidth,p.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}else{const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};c=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:c}),t.setPixelRatio(1),t.setSize(c.framebufferWidth,c.framebufferHeight,!1),y=new Vn(c.framebufferWidth,c.framebufferHeight,{format:Ri,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await n.requestReferenceSpace(o),_t.setContext(n),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(X){for(let K=0;K<X.removed.length;K++){const et=X.removed[K],nt=x.indexOf(et);nt>=0&&(x[nt]=null,M[nt].disconnect(et))}for(let K=0;K<X.added.length;K++){const et=X.added[K];let nt=x.indexOf(et);if(nt===-1){for(let At=0;At<M.length;At++)if(At>=x.length){x.push(et),nt=At;break}else if(x[At]===null){x[At]=et,nt=At;break}if(nt===-1)break}const xt=M[nt];xt&&xt.connect(et)}}const U=new D,V=new D;function H(X,K,et){U.setFromMatrixPosition(K.matrixWorld),V.setFromMatrixPosition(et.matrixWorld);const nt=U.distanceTo(V),xt=K.projectionMatrix.elements,At=et.projectionMatrix.elements,It=xt[14]/(xt[10]-1),Ot=xt[14]/(xt[10]+1),wt=(xt[9]+1)/xt[5],Gt=(xt[9]-1)/xt[5],I=(xt[8]-1)/xt[0],zt=(At[8]+1)/At[0],rt=It*I,ft=It*zt,lt=nt/(-I+zt),Ut=lt*-I;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ut),X.translateZ(lt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),xt[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const dt=It+lt,R=Ot+lt,w=rt-Ut,N=ft+(nt-Ut),$=wt*Ot/R*dt,tt=Gt*Ot/R*dt;X.projectionMatrix.makePerspective(w,N,$,tt,dt,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function at(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let K=X.near,et=X.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(et=v.depthFar)),_.near=S.near=k.near=K,_.far=S.far=k.far=et,(C!==_.near||F!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,F=_.far),k.layers.mask=X.layers.mask|2,S.layers.mask=X.layers.mask|4,_.layers.mask=k.layers.mask|S.layers.mask;const nt=X.parent,xt=_.cameras;at(_,nt);for(let At=0;At<xt.length;At++)at(xt[At],nt);xt.length===2?H(_,k,S):_.projectionMatrix.copy(k.projectionMatrix),q(X,_,nt)};function q(X,K,et){et===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(et.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=al*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(p===null&&c===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Q=null;function ct(X,K){if(u=K.getViewerPose(h||r),m=K,u!==null){const et=u.views;c!==null&&(t.setRenderTargetFramebuffer(y,c.framebuffer),t.setRenderTarget(y));let nt=!1;et.length!==_.cameras.length&&(_.cameras.length=0,nt=!0);for(let At=0;At<et.length;At++){const It=et[At];let Ot=null;if(c!==null)Ot=c.getViewport(It);else{const Gt=d.getViewSubImage(p,It);Ot=Gt.viewport,At===0&&(t.setRenderTargetTextures(y,Gt.colorTexture,p.ignoreDepthValues?void 0:Gt.depthStencilTexture),t.setRenderTarget(y))}let wt=b[At];wt===void 0&&(wt=new Ti,wt.layers.enable(At),wt.viewport=new Te,b[At]=wt),wt.matrix.fromArray(It.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(It.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),At===0&&(_.matrix.copy(wt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),nt===!0&&_.cameras.push(wt)}const xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")){const At=d.getDepthInformation(et[0]);At&&At.isValid&&At.texture&&v.init(t,At,n.renderState)}}for(let et=0;et<M.length;et++){const nt=x[et],xt=M[et];nt!==null&&xt!==void 0&&xt.update(nt,K,h||r)}Q&&Q(X,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}const _t=new lh;_t.setAnimationLoop(ct),this.setAnimationLoop=function(X){Q=X},this.dispose=function(){}}}const In=new Ve,nv=new ye;function sv(s,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,nh(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function n(g,f,y,M,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(g,f):f.isMeshToonMaterial?(a(g,f),d(g,f)):f.isMeshPhongMaterial?(a(g,f),u(g,f)):f.isMeshStandardMaterial?(a(g,f),p(g,f),f.isMeshPhysicalMaterial&&c(g,f,x)):f.isMeshMatcapMaterial?(a(g,f),m(g,f)):f.isMeshDepthMaterial?a(g,f):f.isMeshDistanceMaterial?(a(g,f),v(g,f)):f.isMeshNormalMaterial?a(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,y,M):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===$e&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===$e&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const y=t.get(f),M=y.envMap,x=y.envMapRotation;M&&(g.envMap.value=M,In.copy(x),In.x*=-1,In.y*=-1,In.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(In.y*=-1,In.z*=-1),g.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(In)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,y,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=M*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function c(g,f,y){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$e&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){const y=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function av(s,t,e,i){let n={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const x=M.program;i.uniformBlockBinding(y,x)}function h(y,M){let x=n[y.id];x===void 0&&(m(y),x=u(y),n[y.id]=x,y.addEventListener("dispose",g));const E=M.program;i.updateUBOMapping(y,E);const T=t.render.frame;a[y.id]!==T&&(p(y),a[y.id]=T)}function u(y){const M=d();y.__bindingPointIndex=M;const x=s.createBuffer(),E=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,E,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,x),x}function d(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const M=n[y.id],x=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,k=x.length;T<k;T++){const S=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,_=S.length;b<_;b++){const C=S[b];if(c(C,T,b,E)===!0){const F=C.__offset,L=Array.isArray(C.value)?C.value:[C.value];let z=0;for(let Y=0;Y<L.length;Y++){const U=L[Y],V=v(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,F+z,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(y,M,x,E){const T=y.value,k=M+"_"+x;if(E[k]===void 0)return typeof T=="number"||typeof T=="boolean"?E[k]=T:E[k]=T.clone(),!0;{const S=E[k];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return E[k]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function m(y){const M=y.uniforms;let x=0;const E=16;for(let k=0,S=M.length;k<S;k++){const b=Array.isArray(M[k])?M[k]:[M[k]];for(let _=0,C=b.length;_<C;_++){const F=b[_],L=Array.isArray(F.value)?F.value:[F.value];for(let z=0,Y=L.length;z<Y;z++){const U=L[z],V=v(U),H=x%E,at=H%V.boundary,q=H+at;x+=at,q!==0&&E-q<V.storage&&(x+=E-q),F.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=V.storage}}}const T=x%E;return T>0&&(x+=E-T),y.__size=x,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete a[M.id]}function f(){for(const y in n)s.deleteBuffer(n[y]);r=[],n={},a={}}return{bind:l,update:h,dispose:f}}class rv{constructor(t={}){const{canvas:e=Gu(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let c;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=i.getContextAttributes().alpha}else c=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,f=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bi,this.toneMapping=wn,this.toneMappingExposure=1;const x=this;let E=!1,T=0,k=0,S=null,b=-1,_=null;const C=new Te,F=new Te;let L=null;const z=new ie(0);let Y=0,U=e.width,V=e.height,H=1,at=null,q=null;const Q=new Te(0,0,U,V),ct=new Te(0,0,U,V);let _t=!1;const X=new rh;let K=!1,et=!1;this.transmissionResolutionScale=1;const nt=new ye,xt=new ye,At=new D,It=new Te,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Gt(){return S===null?H:1}let I=i;function zt(A,O){return e.getContext(A,O)}try{const A={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vl}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),I===null){const O="webgl2";if(I=zt(O,A),I===null)throw zt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let rt,ft,lt,Ut,dt,R,w,N,$,tt,Z,Mt,bt,pt,mt,it,gt,Tt,St,vt,Ht,Nt,Zt,B;function kt(){rt=new m0(I),rt.init(),Nt=new Zg(I,rt),ft=new c0(I,rt,t,Nt),lt=new qg(I,rt),ft.reverseDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),Ut=new b0(I),dt=new Bg,R=new $g(I,rt,lt,dt,ft,Nt,Ut),w=new h0(x),N=new f0(x),$=new kp(I),Zt=new o0(I,$),tt=new g0(I,$,Ut,Zt),Z=new _0(I,tt,$,Ut),St=new x0(I,ft,R),it=new d0(dt),Mt=new Fg(x,w,N,rt,ft,Zt,it),bt=new sv(x,dt),pt=new Og,mt=new Kg(rt),Tt=new r0(x,w,N,lt,Z,c,l),gt=new Xg(x,Z,ft),B=new av(I,Ut,ft,lt),vt=new l0(I,rt,Ut),Ht=new v0(I,rt,Ut),Ut.programs=Mt.programs,x.capabilities=ft,x.extensions=rt,x.properties=dt,x.renderLists=pt,x.shadowMap=gt,x.state=lt,x.info=Ut}kt();const J=new iv(x,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(U,V,!1))},this.getSize=function(A){return A.set(U,V)},this.setSize=function(A,O,W=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,V=O,e.width=Math.floor(A*H),e.height=Math.floor(O*H),W===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(U*H,V*H).floor()},this.setDrawingBufferSize=function(A,O,W){U=A,V=O,H=W,e.width=Math.floor(A*W),e.height=Math.floor(O*W),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(Q)},this.setViewport=function(A,O,W,j){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,O,W,j),lt.viewport(C.copy(Q).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(ct)},this.setScissor=function(A,O,W,j){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,O,W,j),lt.scissor(F.copy(ct).multiplyScalar(H).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){lt.setScissorTest(_t=A)},this.setOpaqueSort=function(A){at=A},this.setTransparentSort=function(A){q=A},this.getClearColor=function(A){return A.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(A=!0,O=!0,W=!0){let j=0;if(A){let G=!1;if(S!==null){const ot=S.texture.format;G=ot===wl||ot===yl||ot===Ml}if(G){const ot=S.texture.type,yt=ot===cn||ot===Hn||ot===Js||ot===Ts||ot===xl||ot===_l,ut=Tt.getClearColor(),ht=Tt.getClearAlpha(),Ct=ut.r,Bt=ut.g,Lt=ut.b;yt?(m[0]=Ct,m[1]=Bt,m[2]=Lt,m[3]=ht,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=Ct,v[1]=Bt,v[2]=Lt,v[3]=ht,I.clearBufferiv(I.COLOR,0,v))}else j|=I.COLOR_BUFFER_BIT}O&&(j|=I.DEPTH_BUFFER_BIT),W&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Tt.dispose(),pt.dispose(),mt.dispose(),dt.dispose(),w.dispose(),N.dispose(),Z.dispose(),Zt.dispose(),B.dispose(),Mt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Is),J.removeEventListener("sessionend",oe),Vt.stop()};function st(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const A=Ut.autoReset,O=gt.enabled,W=gt.autoUpdate,j=gt.needsUpdate,G=gt.type;kt(),Ut.autoReset=A,gt.enabled=O,gt.autoUpdate=W,gt.needsUpdate=j,gt.type=G}function Pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kt(A){const O=A.target;O.removeEventListener("dispose",Kt),ge(O)}function ge(A){Ce(A),dt.remove(A)}function Ce(A){const O=dt.get(A).programs;O!==void 0&&(O.forEach(function(W){Mt.releaseProgram(W)}),A.isShaderMaterial&&Mt.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,W,j,G,ot){O===null&&(O=Ot);const yt=G.isMesh&&G.matrixWorld.determinant()<0,ut=_e(A,O,W,j,G);lt.setMaterial(j,yt);let ht=W.index,Ct=1;if(j.wireframe===!0){if(ht=tt.getWireframeAttribute(W),ht===void 0)return;Ct=2}const Bt=W.drawRange,Lt=W.attributes.position;let Yt=Bt.start*Ct,ne=(Bt.start+Bt.count)*Ct;ot!==null&&(Yt=Math.max(Yt,ot.start*Ct),ne=Math.min(ne,(ot.start+ot.count)*Ct)),ht!==null?(Yt=Math.max(Yt,0),ne=Math.min(ne,ht.count)):Lt!=null&&(Yt=Math.max(Yt,0),ne=Math.min(ne,Lt.count));const se=ne-Yt;if(se<0||se===1/0)return;Zt.setup(G,j,ut,W,ht);let Qt,Wt=vt;if(ht!==null&&(Qt=$.get(ht),Wt=Ht,Wt.setIndex(Qt)),G.isMesh)j.wireframe===!0?(lt.setLineWidth(j.wireframeLinewidth*Gt()),Wt.setMode(I.LINES)):Wt.setMode(I.TRIANGLES);else if(G.isLine){let Ft=j.linewidth;Ft===void 0&&(Ft=1),lt.setLineWidth(Ft*Gt()),G.isLineSegments?Wt.setMode(I.LINES):G.isLineLoop?Wt.setMode(I.LINE_LOOP):Wt.setMode(I.LINE_STRIP)}else G.isPoints?Wt.setMode(I.POINTS):G.isSprite&&Wt.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Wt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Wt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ft=G._multiDrawStarts,ue=G._multiDrawCounts,Jt=G._multiDrawCount,Ke=ht?$.get(ht).bytesPerElement:1,dn=dt.get(j).currentProgram.getUniforms();for(let Qe=0;Qe<Jt;Qe++)dn.setValue(I,"_gl_DrawID",Qe),Wt.render(Ft[Qe]/Ke,ue[Qe])}else if(G.isInstancedMesh)Wt.renderInstances(Yt,se,G.count);else if(W.isInstancedBufferGeometry){const Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ue=Math.min(W.instanceCount,Ft);Wt.renderInstances(Yt,se,ue)}else Wt.render(Yt,se)};function de(A,O,W){A.transparent===!0&&A.side===_i&&A.forceSinglePass===!1?(A.side=$e,A.needsUpdate=!0,Ze(A,O,W),A.side=Gi,A.needsUpdate=!0,Ze(A,O,W),A.side=_i):Ze(A,O,W)}this.compile=function(A,O,W=null){W===null&&(W=A),f=mt.get(W),f.init(O),M.push(f),W.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),A!==W&&A.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();const j=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ot=G.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){const ut=ot[yt];de(ut,W,G),j.add(ut)}else de(ot,W,G),j.add(ot)}),M.pop(),f=null,j},this.compileAsync=function(A,O,W=null){const j=this.compile(A,O,W);return new Promise(G=>{function ot(){if(j.forEach(function(yt){dt.get(yt).currentProgram.isReady()&&j.delete(yt)}),j.size===0){G(A);return}setTimeout(ot,10)}rt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let oi=null;function yi(A){oi&&oi(A)}function Is(){Vt.stop()}function oe(){Vt.start()}const Vt=new lh;Vt.setAnimationLoop(yi),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(A){oi=A,J.setAnimationLoop(A),A===null?Vt.stop():Vt.start()},J.addEventListener("sessionstart",Is),J.addEventListener("sessionend",oe),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,O,S),f=mt.get(A,M.length),f.init(O),M.push(f),xt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X.setFromProjectionMatrix(xt),et=this.localClippingEnabled,K=it.init(this.clippingPlanes,et),g=pt.get(A,y.length),g.init(),y.push(g),J.enabled===!0&&J.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&le(ot,O,-1/0,x.sortObjects)}le(A,O,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(at,q),wt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,wt&&Tt.addToRenderList(g,A),this.info.render.frame++,K===!0&&it.beginShadows();const W=f.state.shadowsArray;gt.render(W,A,O),K===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,G=g.transmissive;if(f.setupLights(),O.isArrayCamera){const ot=O.cameras;if(G.length>0)for(let yt=0,ut=ot.length;yt<ut;yt++){const ht=ot[yt];Ne(j,G,A,ht)}wt&&Tt.render(A);for(let yt=0,ut=ot.length;yt<ut;yt++){const ht=ot[yt];$t(g,A,ht,ht.viewport)}}else G.length>0&&Ne(j,G,A,O),wt&&Tt.render(A),$t(g,A,O);S!==null&&k===0&&(R.updateMultisampleRenderTarget(S),R.updateRenderTargetMipmap(S)),A.isScene===!0&&A.onAfterRender(x,A,O),Zt.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(f=M[M.length-1],K===!0&&it.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function le(A,O,W,j){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||X.intersectsSprite(A)){j&&It.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xt);const yt=Z.update(A),ut=A.material;ut.visible&&g.push(A,yt,ut,W,It.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||X.intersectsObject(A))){const yt=Z.update(A),ut=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),It.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),It.copy(yt.boundingSphere.center)),It.applyMatrix4(A.matrixWorld).applyMatrix4(xt)),Array.isArray(ut)){const ht=yt.groups;for(let Ct=0,Bt=ht.length;Ct<Bt;Ct++){const Lt=ht[Ct],Yt=ut[Lt.materialIndex];Yt&&Yt.visible&&g.push(A,yt,Yt,W,It.z,Lt)}}else ut.visible&&g.push(A,yt,ut,W,It.z,null)}}const ot=A.children;for(let yt=0,ut=ot.length;yt<ut;yt++)le(ot[yt],O,W,j)}function $t(A,O,W,j){const G=A.opaque,ot=A.transmissive,yt=A.transparent;f.setupLightsView(W),K===!0&&it.setGlobalState(x.clippingPlanes,W),j&&lt.viewport(C.copy(j)),G.length>0&&Fe(G,O,W),ot.length>0&&Fe(ot,O,W),yt.length>0&&Fe(yt,O,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ne(A,O,W,j){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new Vn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?ea:cn,minFilter:Gn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const ot=f.state.transmissionRenderTarget[j.id],yt=j.viewport||C;ot.setSize(yt.z*x.transmissionResolutionScale,yt.w*x.transmissionResolutionScale);const ut=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(z),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),wt&&Tt.render(W);const ht=x.toneMapping;x.toneMapping=wn;const Ct=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),K===!0&&it.setGlobalState(x.clippingPlanes,j),Fe(A,W,j),R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Lt=0,Yt=O.length;Lt<Yt;Lt++){const ne=O[Lt],se=ne.object,Qt=ne.geometry,Wt=ne.material,Ft=ne.group;if(Wt.side===_i&&se.layers.test(j.layers)){const ue=Wt.side;Wt.side=$e,Wt.needsUpdate=!0,ve(se,W,j,Qt,Wt,Ft),Wt.side=ue,Wt.needsUpdate=!0,Bt=!0}}Bt===!0&&(R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot))}x.setRenderTarget(ut),x.setClearColor(z,Y),Ct!==void 0&&(j.viewport=Ct),x.toneMapping=ht}function Fe(A,O,W){const j=O.isScene===!0?O.overrideMaterial:null;for(let G=0,ot=A.length;G<ot;G++){const yt=A[G],ut=yt.object,ht=yt.geometry,Ct=j===null?yt.material:j,Bt=yt.group;ut.layers.test(W.layers)&&ve(ut,O,W,ht,Ct,Bt)}}function ve(A,O,W,j,G,ot){A.onBeforeRender(x,O,W,j,G,ot),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(x,O,W,j,A,ot),G.transparent===!0&&G.side===_i&&G.forceSinglePass===!1?(G.side=$e,G.needsUpdate=!0,x.renderBufferDirect(W,O,j,G,A,ot),G.side=Gi,G.needsUpdate=!0,x.renderBufferDirect(W,O,j,G,A,ot),G.side=_i):x.renderBufferDirect(W,O,j,G,A,ot),A.onAfterRender(x,O,W,j,G,ot)}function Ze(A,O,W){O.isScene!==!0&&(O=Ot);const j=dt.get(A),G=f.state.lights,ot=f.state.shadowsArray,yt=G.state.version,ut=Mt.getParameters(A,G.state,ot,O,W),ht=Mt.getProgramCacheKey(ut);let Ct=j.programs;j.environment=A.isMeshStandardMaterial?O.environment:null,j.fog=O.fog,j.envMap=(A.isMeshStandardMaterial?N:w).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ct===void 0&&(A.addEventListener("dispose",Kt),Ct=new Map,j.programs=Ct);let Bt=Ct.get(ht);if(Bt!==void 0){if(j.currentProgram===Bt&&j.lightsStateVersion===yt)return Ge(A,ut),Bt}else ut.uniforms=Mt.getUniforms(A),A.onBeforeCompile(ut,x),Bt=Mt.acquireProgram(ut,ht),Ct.set(ht,Bt),j.uniforms=ut.uniforms;const Lt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=it.uniform),Ge(A,ut),j.needsLights=ke(A),j.lightsStateVersion=yt,j.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.lightProbe.value=G.state.probe,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.directionalShadowMap.value=G.state.directionalShadowMap,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotShadowMap.value=G.state.spotShadowMap,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMap.value=G.state.pointShadowMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=Bt,j.uniformsList=null,Bt}function xe(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=er.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Ge(A,O){const W=dt.get(A);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function _e(A,O,W,j,G){O.isScene!==!0&&(O=Ot),R.resetTextureUnits();const ot=O.fog,yt=j.isMeshStandardMaterial?O.environment:null,ut=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ps,ht=(j.isMeshStandardMaterial?N:w).get(j.envMap||yt),Ct=j.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Bt=!!W.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Lt=!!W.morphAttributes.position,Yt=!!W.morphAttributes.normal,ne=!!W.morphAttributes.color;let se=wn;j.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(se=x.toneMapping);const Qt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Wt=Qt!==void 0?Qt.length:0,Ft=dt.get(j),ue=f.state.lights;if(K===!0&&(et===!0||A!==_)){const Je=A===_&&j.id===b;it.setState(j,A,Je)}let Jt=!1;j.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ue.state.version||Ft.outputColorSpace!==ut||G.isBatchedMesh&&Ft.batching===!1||!G.isBatchedMesh&&Ft.batching===!0||G.isBatchedMesh&&Ft.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ft.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ft.instancing===!1||!G.isInstancedMesh&&Ft.instancing===!0||G.isSkinnedMesh&&Ft.skinning===!1||!G.isSkinnedMesh&&Ft.skinning===!0||G.isInstancedMesh&&Ft.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ft.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ft.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ft.instancingMorph===!1&&G.morphTexture!==null||Ft.envMap!==ht||j.fog===!0&&Ft.fog!==ot||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==it.numPlanes||Ft.numIntersection!==it.numIntersection)||Ft.vertexAlphas!==Ct||Ft.vertexTangents!==Bt||Ft.morphTargets!==Lt||Ft.morphNormals!==Yt||Ft.morphColors!==ne||Ft.toneMapping!==se||Ft.morphTargetsCount!==Wt)&&(Jt=!0):(Jt=!0,Ft.__version=j.version);let Ke=Ft.currentProgram;Jt===!0&&(Ke=Ze(j,O,G));let dn=!1,Qe=!1,Hi=!1;const ae=Ke.getUniforms(),Me=Ft.uniforms;if(lt.useProgram(Ke.program)&&(dn=!0,Qe=!0,Hi=!0),j.id!==b&&(b=j.id,Qe=!0),dn||_!==A){lt.buffers.depth.getReversed()?(nt.copy(A.projectionMatrix),Hu(nt),Vu(nt),ae.setValue(I,"projectionMatrix",nt)):ae.setValue(I,"projectionMatrix",A.projectionMatrix),ae.setValue(I,"viewMatrix",A.matrixWorldInverse);const li=ae.map.cameraPosition;li!==void 0&&li.setValue(I,At.setFromMatrixPosition(A.matrixWorld)),ft.logarithmicDepthBuffer&&ae.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ae.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,Qe=!0,Hi=!0)}if(G.isSkinnedMesh){ae.setOptional(I,G,"bindMatrix"),ae.setOptional(I,G,"bindMatrixInverse");const Je=G.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),ae.setValue(I,"boneTexture",Je.boneTexture,R))}G.isBatchedMesh&&(ae.setOptional(I,G,"batchingTexture"),ae.setValue(I,"batchingTexture",G._matricesTexture,R),ae.setOptional(I,G,"batchingIdTexture"),ae.setValue(I,"batchingIdTexture",G._indirectTexture,R),ae.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&ae.setValue(I,"batchingColorTexture",G._colorsTexture,R));const ze=W.morphAttributes;if((ze.position!==void 0||ze.normal!==void 0||ze.color!==void 0)&&St.update(G,W,Ke),(Qe||Ft.receiveShadow!==G.receiveShadow)&&(Ft.receiveShadow=G.receiveShadow,ae.setValue(I,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Me.envMap.value=ht,Me.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&O.environment!==null&&(Me.envMapIntensity.value=O.environmentIntensity),Qe&&(ae.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&fi(Me,Hi),ot&&j.fog===!0&&bt.refreshFogUniforms(Me,ot),bt.refreshMaterialUniforms(Me,j,H,V,f.state.transmissionRenderTarget[A.id]),er.upload(I,xe(Ft),Me,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(er.upload(I,xe(Ft),Me,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ae.setValue(I,"center",G.center),ae.setValue(I,"modelViewMatrix",G.modelViewMatrix),ae.setValue(I,"normalMatrix",G.normalMatrix),ae.setValue(I,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Je=j.uniformsGroups;for(let li=0,Mr=Je.length;li<Mr;li++){const En=Je[li];B.update(En,Ke),B.bind(En,Ke)}}return Ke}function fi(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function ke(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(A,O,W){dt.get(A.texture).__webglTexture=O,dt.get(A.depthTexture).__webglTexture=W;const j=dt.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=W===void 0,j.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){const W=dt.get(A);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const zi=I.createFramebuffer();this.setRenderTarget=function(A,O=0,W=0){S=A,T=O,k=W;let j=!0,G=null,ot=!1,yt=!1;if(A){const ht=dt.get(A);if(ht.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(ht.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(ht.__hasExternalTextures)R.rebindTextures(A,dt.get(A.texture).__webglTexture,dt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Lt=A.depthTexture;if(ht.__boundDepthTexture!==Lt){if(Lt!==null&&dt.has(Lt)&&(A.width!==Lt.image.width||A.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}const Ct=A.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(yt=!0);const Bt=dt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?G=Bt[O][W]:G=Bt[O],ot=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?G=dt.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?G=Bt[W]:G=Bt,C.copy(A.viewport),F.copy(A.scissor),L=A.scissorTest}else C.copy(Q).multiplyScalar(H).floor(),F.copy(ct).multiplyScalar(H).floor(),L=_t;if(W!==0&&(G=zi),lt.bindFramebuffer(I.FRAMEBUFFER,G)&&j&&lt.drawBuffers(A,G),lt.viewport(C),lt.scissor(F),lt.setScissorTest(L),ot){const ht=dt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,ht.__webglTexture,W)}else if(yt){const ht=dt.get(A.texture),Ct=O;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ht.__webglTexture,W,Ct)}else if(A!==null&&W!==0){const ht=dt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ht.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(A,O,W,j,G,ot,yt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(ut=ut[yt]),ut){lt.bindFramebuffer(I.FRAMEBUFFER,ut);try{const ht=A.texture,Ct=ht.format,Bt=ht.type;if(!ft.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-j&&W>=0&&W<=A.height-G&&I.readPixels(O,W,j,G,Nt.convert(Ct),Nt.convert(Bt),ot)}finally{const ht=S!==null?dt.get(S).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(A,O,W,j,G,ot,yt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(ut=ut[yt]),ut){const ht=A.texture,Ct=ht.format,Bt=ht.type;if(!ft.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-j&&W>=0&&W<=A.height-G){lt.bindFramebuffer(I.FRAMEBUFFER,ut);const Lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.bufferData(I.PIXEL_PACK_BUFFER,ot.byteLength,I.STREAM_READ),I.readPixels(O,W,j,G,Nt.convert(Ct),Nt.convert(Bt),0);const Yt=S!==null?dt.get(S).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,Yt);const ne=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await zu(I,ne,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ot),I.deleteBuffer(Lt),I.deleteSync(ne),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,O=null,W=0){A.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);const j=Math.pow(2,-W),G=Math.floor(A.image.width*j),ot=Math.floor(A.image.height*j),yt=O!==null?O.x:0,ut=O!==null?O.y:0;R.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,yt,ut,G,ot),lt.unbindTexture()};const Ci=I.createFramebuffer(),Ii=I.createFramebuffer();this.copyTextureToTexture=function(A,O,W=null,j=null,G=0,ot=null){A.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],O=arguments[2],ot=arguments[3]||0,W=null),ot===null&&(G!==0?(gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=G,G=0):ot=0);let yt,ut,ht,Ct,Bt,Lt,Yt,ne,se;const Qt=A.isCompressedTexture?A.mipmaps[ot]:A.image;if(W!==null)yt=W.max.x-W.min.x,ut=W.max.y-W.min.y,ht=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Bt=W.min.y,Lt=W.isBox3?W.min.z:0;else{const ze=Math.pow(2,-G);yt=Math.floor(Qt.width*ze),ut=Math.floor(Qt.height*ze),A.isDataArrayTexture?ht=Qt.depth:A.isData3DTexture?ht=Math.floor(Qt.depth*ze):ht=1,Ct=0,Bt=0,Lt=0}j!==null?(Yt=j.x,ne=j.y,se=j.z):(Yt=0,ne=0,se=0);const Wt=Nt.convert(O.format),Ft=Nt.convert(O.type);let ue;O.isData3DTexture?(R.setTexture3D(O,0),ue=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),ue=I.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),ue=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const Jt=I.getParameter(I.UNPACK_ROW_LENGTH),Ke=I.getParameter(I.UNPACK_IMAGE_HEIGHT),dn=I.getParameter(I.UNPACK_SKIP_PIXELS),Qe=I.getParameter(I.UNPACK_SKIP_ROWS),Hi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Qt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Lt);const ae=A.isDataArrayTexture||A.isData3DTexture,Me=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const ze=dt.get(A),Je=dt.get(O),li=dt.get(ze.__renderTarget),Mr=dt.get(Je.__renderTarget);lt.bindFramebuffer(I.READ_FRAMEBUFFER,li.__webglFramebuffer),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Mr.__webglFramebuffer);for(let En=0;En<ht;En++)ae&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(A).__webglTexture,G,Lt+En),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(O).__webglTexture,ot,se+En)),I.blitFramebuffer(Ct,Bt,yt,ut,Yt,ne,yt,ut,I.DEPTH_BUFFER_BIT,I.NEAREST);lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||dt.has(A)){const ze=dt.get(A),Je=dt.get(O);lt.bindFramebuffer(I.READ_FRAMEBUFFER,Ci),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ii);for(let li=0;li<ht;li++)ae?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.__webglTexture,G,Lt+li):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ze.__webglTexture,G),Me?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Je.__webglTexture,ot,se+li):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Je.__webglTexture,ot),G!==0?I.blitFramebuffer(Ct,Bt,yt,ut,Yt,ne,yt,ut,I.COLOR_BUFFER_BIT,I.NEAREST):Me?I.copyTexSubImage3D(ue,ot,Yt,ne,se+li,Ct,Bt,yt,ut):I.copyTexSubImage2D(ue,ot,Yt,ne,Ct,Bt,yt,ut);lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Me?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(ue,ot,Yt,ne,se,yt,ut,ht,Wt,Ft,Qt.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(ue,ot,Yt,ne,se,yt,ut,ht,Wt,Qt.data):I.texSubImage3D(ue,ot,Yt,ne,se,yt,ut,ht,Wt,Ft,Qt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ot,Yt,ne,yt,ut,Wt,Ft,Qt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ot,Yt,ne,Qt.width,Qt.height,Wt,Qt.data):I.texSubImage2D(I.TEXTURE_2D,ot,Yt,ne,yt,ut,Wt,Ft,Qt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ke),I.pixelStorei(I.UNPACK_SKIP_PIXELS,dn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Hi),ot===0&&O.generateMipmaps&&I.generateMipmap(ue),lt.unbindTexture()},this.copyTextureToTexture3D=function(A,O,W=null,j=null,G=0){return A.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,j=arguments[1]||null,A=arguments[2],O=arguments[3],G=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,O,W,j,G)},this.initRenderTarget=function(A){dt.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),lt.unbindTexture()},this.resetState=function(){T=0,k=0,S=null,lt.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}function ov(s){const t=performance.now(),e=[],i=s.map(()=>[]),n=[];let a=0,r=0,o=0,l=0,h=0;for(const u of s){const d=u.u32,p=u.f32,c=d.length,m=i[u.bankIndex];let v=0,g=0;for(;v<c;){const y=d[v];if(y===4294967295||(y&3)===0){v++;continue}const M=v;let x=0,E=0,T=0,k=0,S=1/0,b=1/0,_=1/0,C=-1/0,F=-1/0,L=-1/0;const z=new Set,Y=new Set;for(;v+10<=c;){const U=d[v];if(U===4294967295||(U&3)===0)break;const V=U&3,H=U>>8&3,at=U>>17&15,q=U>>10&8191;z.add(at),Y.add(q),(U&2048)!==0&&k++,H!==0&&(V===1?E++:V===2&&T++);const Q=p[v+4],ct=-p[v+5],_t=-p[v+6],X=p[v+7],K=-p[v+8],et=-p[v+9];Number.isFinite(Q)&&Math.abs(Q)<1e4&&Math.abs(ct)<1e4&&Math.abs(_t)<1e4&&(Q<S&&(S=Q),Q>C&&(C=Q),ct<b&&(b=ct),ct>F&&(F=ct),_t<_&&(_=_t),_t>L&&(L=_t)),Number.isFinite(X)&&Math.abs(X)<1e4&&Math.abs(K)<1e4&&Math.abs(et)<1e4&&(X<S&&(S=X),X>C&&(C=X),K<b&&(b=K),K>F&&(F=K),et<_&&(_=et),et>L&&(L=et)),x++,v+=10}if(x>0&&Number.isFinite(S)){const U={bankIndex:u.bankIndex,objectIndex:g,globalId:a,dwordOffset:M,colorTableOffset:h,polyRecords:x,quadCount:E,triCount:T,minX:S,minY:b,minZ:_,maxX:C,maxY:F,maxZ:L,sizeX:C-S,sizeY:F-b,sizeZ:L-_,materialSlots:Array.from(z).sort((V,H)=>V-H),rawAttrs:Array.from(Y).sort((V,H)=>V-H),isStageLike:k>x*.5,morphGroupId:null};e.push(U),m.push(U),r+=x,o+=E,l+=T,h+=Math.max(0,x-1),g++,a++}}let f=0;for(;f<m.length;){const y=m[f].polyRecords;let M=f+1;if(y>=16)for(;M<m.length&&m[M].polyRecords===y&&Math.abs(m[M].sizeX-m[f].sizeX)<.25;)M++;const x=M-f;if(x>=5){const E=n.length;for(let T=f;T<M;T++)m[T].morphGroupId=E;n.push({id:E,bankIndex:u.bankIndex,startObjectIndex:f,length:x,polyRecords:y,label:`Bank ${u.bankIndex} #${f}–#${M-1} (${x} frames × ${y} polys)`})}f=M}}return{objects:e,byBank:i,morphSequences:n,totalPolyRecords:r,totalQuads:o,totalTris:l,indexTimeMs:performance.now()-t}}function ur(s,t,e,i){const n=s.u32,a=s.f32,r=t.polyRecords*6,o=new Float32Array(r*3),l=new Float32Array(r*3),h=new Float32Array(r*3),u=new Float32Array(r*2),d=new Float32Array(t.polyRecords*6);let p=0,c=0,m=0,v=0,g=0,f=0,y=0,M=0,x=0,E=0,T=0,k=0,S=0;const b=new ie,C=Math.max(t.sizeX,t.sizeY,t.sizeZ,.05)*.045,F=(It,Ot,wt,Gt,I,zt,rt,ft,lt,Ut,dt)=>{o[c]=It,o[c+1]=Ot,o[c+2]=wt,l[c]=Gt,l[c+1]=I,l[c+2]=zt,h[c]=rt,h[c+1]=ft,h[c+2]=lt,c+=3,u[m]=Ut,u[m+1]=dt,m+=2};let L=t.dwordOffset;const z=t.dwordOffset+t.polyRecords*10;let Y=0;const U=!!(i!=null&&i.useTrueRomColors)&&(i==null?void 0:i.polyColorIndices)!=null&&(i==null?void 0:i.romPaletteRgb555)!=null,V=(i==null?void 0:i.polyColorIndices)??null,H=(i==null?void 0:i.romPaletteRgb555)??null,at=t.isStageLike&&t.sizeY<.06&&t.sizeX>2;for(;L<z;){const It=n[L],Ot=It&3,wt=It>>8&3,Gt=a[L+1],I=-a[L+2],zt=-a[L+3],rt=a[L+4],ft=-a[L+5],lt=-a[L+6],Ut=a[L+7],dt=-a[L+8],R=-a[L+9];if(wt===0)M=rt,x=ft,E=lt,T=Ut,k=dt,S=R,f++;else{const w=at?-Y*25e-6:0;let N,$,tt;if(U&&V&&H&&Y>=1){const Tt=t.colorTableOffset+Y-1,St=Tt<V.length?V[Tt]&1023:0,vt=H[St];N=(vt&31)/31,$=(vt>>5&31)/31,tt=(vt>>10&31)/31}else{const Tt=It>>17&15,St=e.colors[Tt%e.colors.length];b.setHex(St),N=b.r,$=b.g,tt=b.b}const Z=It>>13&1?1:0,Mt=It>>18&1?1:0;(It>>11&1?1:0)>.5&&y++;let pt=Gt,mt=I,it=zt;const gt=Math.hypot(pt,mt,it);if(gt>.01)pt/=gt,mt/=gt,it/=gt;else{const Tt=T-M,St=k-x,vt=S-E,Ht=Ut-M,Nt=dt-x,Zt=R-E;pt=St*Zt-vt*Nt,mt=vt*Ht-Tt*Zt,it=Tt*Nt-St*Ht;const B=Math.hypot(pt,mt,it)||1;pt/=B,mt/=B,it/=B}if(Ot===2){F(M,x+w,E,pt,mt,it,N,$,tt,Z,Mt),F(T,k+w,S,pt,mt,it,N,$,tt,Z,Mt),F(rt,ft+w,lt,pt,mt,it,N,$,tt,Z,Mt),g++;const Tt=(M+T+rt)/3,St=(x+k+ft)/3+w,vt=(E+S+lt)/3;d[p++]=Tt,d[p++]=St,d[p++]=vt,d[p++]=Tt+pt*C,d[p++]=St+mt*C,d[p++]=vt+it*C}else{F(M,x+w,E,pt,mt,it,N,$,tt,Z,Mt),F(T,k+w,S,pt,mt,it,N,$,tt,Z,Mt),F(Ut,dt+w,R,pt,mt,it,N,$,tt,Z,Mt),F(M,x+w,E,pt,mt,it,N,$,tt,Z,Mt),F(Ut,dt+w,R,pt,mt,it,N,$,tt,Z,Mt),F(rt,ft+w,lt,pt,mt,it,N,$,tt,Z,Mt),v++;const Tt=(M+T+Ut+rt)*.25,St=(x+k+dt+ft)*.25+w,vt=(E+S+R+lt)*.25;d[p++]=Tt,d[p++]=St,d[p++]=vt,d[p++]=Tt+pt*C,d[p++]=St+mt*C,d[p++]=vt+it*C}wt===1?(T=rt,k=ft,S=lt):wt===2?(M=rt,x=ft,E=lt,T=Ut,k=dt,S=R):wt===3&&(M=Ut,x=dt,E=R)}Y++,L+=10}const q=new ri,Q=o.subarray(0,c),ct=l.subarray(0,c),_t=h.subarray(0,c),X=u.subarray(0,m),K=d.subarray(0,p);if(!t.isStageLike&&c>=9){const It=(t.minX+t.maxX)*.5,Ot=(t.minY+t.maxY)*.5,wt=(t.minZ+t.maxZ)*.5;let Gt=0;for(let I=0;I<c;I+=9){const zt=(Q[I]+Q[I+3]+Q[I+6])/3-It,rt=(Q[I+1]+Q[I+4]+Q[I+7])/3-Ot,ft=(Q[I+2]+Q[I+5]+Q[I+8])/3-wt,lt=zt*ct[I]+rt*ct[I+1]+ft*ct[I+2];Gt+=lt>=0?1:-1}if(Gt<0){for(let I=0;I<c;I+=9){for(let zt=0;zt<3;zt++){const rt=Q[I+3+zt];Q[I+3+zt]=Q[I+6+zt],Q[I+6+zt]=rt;const ft=_t[I+3+zt];_t[I+3+zt]=_t[I+6+zt],_t[I+6+zt]=ft}for(let zt=0;zt<9;zt++)ct[I+zt]=-ct[I+zt]}for(let I=0;I<p;I+=6)K[I+3]=2*K[I]-K[I+3],K[I+4]=2*K[I+1]-K[I+4],K[I+5]=2*K[I+2]-K[I+5]}}q.setAttribute("position",new Pe(Q,3)),q.setAttribute("normal",new Pe(ct,3)),q.setAttribute("color",new Pe(_t,3)),q.setAttribute("aM1Flags",new Pe(X,2)),q.computeBoundingBox(),q.computeBoundingSphere();const et=new ri;et.setAttribute("position",new Pe(K,3));const nt=q.boundingSphere??new na(new D,1),xt=q.boundingBox??new Sn,At=v+g;return{geometry:q,drawnQuads:v,drawnTris:g,emittedTriangles:c/9,seedRecords:f,doubleSidedRatio:At>0?y/At:0,center:nt.center.clone(),radius:Math.max(nt.radius,.01),minY:xt.min.y,normalLines:et}}function lv(s){const t=[];let e=0;for(const i of s){const n=i.data,a=[];for(let r=0;r<512;r++){const o=r*12;if(o+12>n.length)break;let l=!0,h=!0;for(let M=0;M<12;M++){const x=n[o+M];x!==0&&(l=!1),x!==255&&(h=!1)}if(l||h)continue;const u=n[o]<<16|n[o+1]<<8|n[o+2],d=u>>22&3;let p=u&4194303;const c=n[o+3]<<8|n[o+4],m=n[o+5]<<8|n[o+6],v=m!==0?65536-m:0;if(p>=1048576&&n.length>=4194304&&(i.chipIndex===0?r>=190?p+=2097152:r>=128&&(p+=1048576):i.chipIndex===1&&(r>=175?p+=2097152:r>=111&&(p+=1048576))),p<6144||p>=n.length||v<16||v>65536)continue;const g=(d&2)!==0,f=g?Math.ceil(v*3/2):v;if(p+f>n.length)continue;let y="";for(let M=7;M<12;M++)y+=n[o+M].toString(16).padStart(2,"0");a.push({chipIndex:i.chipIndex,sampleIndex:r,startAddr:p,format:d,is12Bit:g,loopPoint:c,sampleCount:v,isLooped:c<v-16,envHex:y})}t.push(a),e+=a.length}return{byChip:t,totalSamples:e}}function pr(s,t){const e=new Float32Array(t.sampleCount),i=t.startAddr;if(t.is12Bit)for(let n=0;n<t.sampleCount;n++){const a=n>>1,r=i+a*3;let o;(n&1)===0?o=s[r]<<4|s[r+1]>>4&15:o=(s[r+1]&15)<<8|s[r+2],o>=2048&&(o-=4096),e[n]=o/2048}else for(let n=0;n<t.sampleCount;n++){const a=s[i+n],r=a>=128?a-256:a;e[n]=r/128}return e}class cv{constructor(){P(this,"ctx",null);P(this,"activeSource",null);P(this,"gainNode",null);P(this,"volume",.85);P(this,"bufferCache",new Map);P(this,"statusListeners",new Set);P(this,"voicesPlayed",0)}notifyStatus(){const t=this.isRunning()?"running":"locked";for(const e of this.statusListeners)e(t)}onStatusChange(t){return this.statusListeners.add(t),t(this.isRunning()?"running":"locked"),()=>this.statusListeners.delete(t)}isRunning(){return this.ctx!==null&&this.ctx.state==="running"}getState(){return this.ctx?this.ctx.state:"uninitialized"}getVoicesPlayed(){return this.voicesPlayed}getContext(){return this.ctx}getVolume(){return this.volume}createContextIfNeeded(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.gainNode=this.ctx.createGain(),this.gainNode.gain.value=this.volume,this.gainNode.connect(this.ctx.destination),this.ctx.onstatechange=()=>this.notifyStatus()}return this.ctx}unlock(){try{const t=this.createContextIfNeeded();if(t.state==="running")return this.notifyStatus(),Promise.resolve(!0);try{const e=t.createBuffer(1,1,22050),i=t.createBufferSource();i.buffer=e,i.connect(t.destination),i.start(0)}catch{}return t.resume().then(()=>(this.notifyStatus(),t.state==="running")).catch(()=>(this.notifyStatus(),!1))}catch{return Promise.resolve(!1)}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.gainNode&&this.ctx&&this.gainNode.gain.setValueAtTime(this.volume,this.ctx.currentTime)}stop(){if(this.activeSource){try{this.activeSource.stop(),this.activeSource.disconnect()}catch{}this.activeSource=null}}clearCache(){this.bufferCache.clear()}getOrDecodeBuffer(t,e,i,n){const a=`${i.chipIndex}:${i.sampleIndex}:${n}`,r=this.bufferCache.get(a);if(r)return{buffer:r};const o=pr(e,i),l=t.createBuffer(1,o.length,n);return l.getChannelData(0).set(o),this.bufferCache.set(a,l),{buffer:l,pcm:o}}playSample(t,e,i=32e3,n=!1,a=0){const r=pr(t,e),o=this.createContextIfNeeded();this.stop();const l=()=>{const h=o.createBuffer(1,r.length,i);h.getChannelData(0).set(r);const u=o.createBufferSource();u.buffer=h,u.playbackRate.value=Math.pow(2,a/12),n&&e.loopPoint<e.sampleCount-2&&(u.loop=!0,u.loopStart=e.loopPoint/i,u.loopEnd=e.sampleCount/i),u.connect(this.gainNode),u.start(),this.voicesPlayed++,this.activeSource=u,u.onended=()=>{this.activeSource===u&&(this.activeSource=null)}};return o.state==="running"?l():o.resume().then(()=>{this.notifyStatus(),o.state==="running"&&l()}),r}triggerOneShot(t,e,i=32e3,n=1,a=0){if(!this.ctx||!this.gainNode)return!1;const r=this.ctx,o=this.gainNode,l=()=>{try{const{buffer:u}=this.getOrDecodeBuffer(r,t,e,i),d=r.createBufferSource();if(d.buffer=u,a!==0&&(d.playbackRate.value=Math.pow(2,a/12)),n!==1){const p=r.createGain();p.gain.value=n,d.connect(p),p.connect(o)}else d.connect(o);d.start(),this.voicesPlayed++}catch{}};if(r.state==="running")return l(),!0;const h=performance.now();return r.resume().then(()=>{this.notifyStatus(),r.state==="running"&&performance.now()-h<180&&l()}).catch(()=>{}),!1}}const dv={15:"BGM #15 — Stage 1: Jacky (Beach)",3:"BGM #03 — Stage 2: Jeffry (Canyon)",16:"BGM #16 — Stage 3: Sarah (City)",10:"BGM #10 — Stage 4: Kage (Wetland)",9:"BGM #09 — Stage 5: Pai (Lake)",14:"BGM #14 — Stage 6: Wolf (Sunset)",5:"BGM #05 — Stage 7: Lau (Desert)",4:"BGM #04 — Stage 8: Akira (Dawn)",13:"BGM #13 — Final: Dural Stage",1:"BGM #01 — Fighter Select (キャラ選択)",6:"BGM #06 — Opening / Advertize Candidate",11:"BGM #11 — Name Entry",19:"BGM #19 — Advertize / Ending"},hv=2304*4/8e6,to=44100;function Oc(s){const t=s>>4&15;return t===0||t===8?0:t<=7?t/7*.85:-((16-t)/7)*.85}function Nc(s){const t=s&127;return t===0?0:Math.min(255,(t<<1)+1)}class uv{constructor(){P(this,"rom",null);P(this,"dv",null);P(this,"pcm0Rom",null);P(this,"pcm0ByIdx",new Map);P(this,"bufferCache",new Map);P(this,"tracks",[]);P(this,"ctx",null);P(this,"bgmGain",null);P(this,"bgmLowShelf",null);P(this,"bgmComp",null);P(this,"volume",.55);P(this,"enabled",!0);P(this,"playing",!1);P(this,"currentTrack",null);P(this,"chunkIndex",0);P(this,"chunkEvents",[]);P(this,"eventCursor",0);P(this,"nextTickTime",0);P(this,"currentTick",0);P(this,"currentPreset",0);P(this,"masterVol255",241);P(this,"timerId",null);P(this,"notesTriggered",0);P(this,"chProg",new Uint8Array(16));P(this,"chVol255",new Uint8Array(16).fill(255));P(this,"chTranspose",new Int8Array(16));P(this,"chPan",new Float32Array(16));P(this,"chPitchBendSemis",new Float32Array(16));P(this,"chPbRangeSemis",new Float32Array(16).fill(2));P(this,"activeVoices",[]);P(this,"chunkCache",new Map)}loadFromRom(t,e){if(this.stop(),this.bufferCache.clear(),this.chunkCache.clear(),this.tracks=[],!t.soundCpuRom||!t.multiPcmBanks[0])return;this.rom=t.soundCpuRom,this.dv=new DataView(this.rom.buffer,this.rom.byteOffset,this.rom.byteLength),this.pcm0Rom=t.multiPcmBanks[0].data,this.pcm0ByIdx.clear();for(const r of e.byChip[0]??[])this.pcm0ByIdx.set(r.sampleIndex,r);const i=new Set,n=[4,15,3,16,10,9,14,5,13,1,6,11,19],a=new Map;for(let r=1;r<21;r++){const o=this.dv.getUint32(7132+r*4,!1);if(o<9216||o>=12288||i.has(o)||this.rom[o]!==16||this.rom[o+1]!==16||this.rom[o+2]!==16||this.rom[o+3]!==16)continue;i.add(o);const l=[];let h=o+4;for(;h+4<=12288;){const c=this.dv.getUint32(h,!1);if(c===4294967295)break;(c>=32768&&c<131072||c>=524288&&c<655360)&&l.push(c),h+=4}if(l.length===0)continue;const u=this.decodeChunk(l[0]);if(!u||u.events.length<15)continue;let d=0;const p=new Set(l);for(const c of p){const m=this.decodeChunk(c);if(m)for(const v of m.events)v.type==="noteOn"&&v.ch!==14&&d++}d<300||a.set(r,{slotId:r,label:dv[r]??`BGM #${String(r).padStart(2,"0")}`,bpm:136,bank:u.initialPreset,chunkAddrs:l,noteCount:d})}for(const r of n){const o=a.get(r);o&&(this.tracks.push(o),a.delete(r))}for(const r of a.values())this.tracks.push(r)}map68kOffset(t){return t<131072?t:t>=524288&&t<655360?131072+(t-524288):-1}decodeChunk(t){const e=this.chunkCache.get(t);if(e)return e;if(!this.rom)return null;const i=this.map68kOffset(t);if(i<0||i>=this.rom.length-4)return null;const n=this.rom;let a=i,r=0,o=0,l=120,h=0,u=!1;const d=[],p=()=>{let v=0;for(let g=0;g<4&&a<n.length;g++){const f=n[a++];if(v=v<<7|f&127,(f&128)===0)break}return v},c=i<131072?131072:n.length;for(;a<c-2;){const v=n[a];if(v===255){if(n[a+1]===47)break;a+=2;continue}let g;(v&128)!==0?(g=v,a++,r=g):g=r;const f=g&240,y=g&15;if(f===192){const M=n[a++];d.push({tick:o,type:"prog",ch:y,d1:M&127,d2:0}),(M&128)===0&&(o+=p())}else if(f===208)(n[a++]&128)===0&&(o+=p());else if(f===128){const M=n[a++];d.push({tick:o,type:"noteOff",ch:y,d1:M&127,d2:0}),(M&128)===0&&(o+=p())}else if(f===144||f===160||f===176||f===224){const M=n[a++],x=n[a++],E=x&127;f===144?d.push({tick:o,type:E>0?"noteOn":"noteOff",ch:y,d1:M&127,d2:E}):f===176?M===16?(u||(l=E,u=!0),d.push({tick:o,type:"masterVol",ch:y,d1:E,d2:0})):M===32?(h=E&7,d.push({tick:o,type:"preset",ch:y,d1:E&7,d2:0})):M===7?d.push({tick:o,type:"vol",ch:y,d1:E,d2:0}):M===10&&d.push({tick:o,type:"pan",ch:y,d1:E,d2:0}):f===224&&d.push({tick:o,type:"pitch",ch:y,d1:M&127,d2:E}),(x&128)===0&&(o+=p())}else a++}const m={events:d,totalTicks:o,initialMasterVol:l,initialPreset:h};return this.chunkCache.set(t,m),m}applyHardwarePreset(t){if(this.currentPreset=t&7,!this.rom||!this.dv)return;this.chProg.fill(0),this.chVol255.fill(255),this.chTranspose.fill(12),this.chPan.fill(0),this.chPitchBendSemis.fill(0),this.chPbRangeSemis.fill(2),this.chProg[15]=240;const e=this.dv.getUint32(17102+(t&127)*4,!1);if(!(e<16896||e+80>this.rom.length))for(let i=0;i<8;i++){const n=e+i*10;if((this.rom[n]&128)===0)continue;const r=this.rom[n+1]&15,o=this.rom[n+2],l=this.rom[n+3],h=this.rom[n+4],u=h>=128?h-256:h,d=this.rom[n+7],p=this.rom[n+9]&15;this.chVol255[r]=o,this.chProg[r]=l,this.chTranspose[r]=u,this.chPan[r]=Oc(d);const c=[1,2,3,4,1,2,3,4,1,2,3,12];this.chPbRangeSemis[r]=c[p]??2}}setEnabled(t,e){this.enabled=t,t?e&&this.currentTrack&&!this.playing&&this.playTrack(this.currentTrack.slotId,e):this.stop()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.bgmGain&&this.ctx&&this.bgmGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.02)}isPlaying(){return this.playing}getCurrentSlotId(){var t,e;return((t=this.currentTrack)==null?void 0:t.slotId)??((e=this.tracks[0])==null?void 0:e.slotId)??10}getCurrentPreset(){return this.currentPreset}getNotesTriggered(){return this.notesTriggered}stop(){var t;this.playing=!1,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null);for(const e of this.activeVoices)try{e.src.stop(),e.src.disconnect(),e.gain.disconnect(),(t=e.panner)==null||t.disconnect()}catch{}this.activeVoices=[]}playTrack(t,e){const i=this.tracks.find(n=>n.slotId===t)??this.tracks[0];if(i){if(this.currentTrack=i,!this.enabled||!e||e.state!=="running"){this.playing=!1;return}if(this.stop(),this.ctx!==e&&(this.bufferCache.clear(),this.bgmGain=null,this.bgmLowShelf=null,this.bgmComp=null),this.ctx=e,this.bgmGain)this.bgmGain.gain.setValueAtTime(this.volume,e.currentTime);else{this.bgmGain=e.createGain(),this.bgmGain.gain.value=this.volume;let n=this.bgmGain;typeof e.createBiquadFilter=="function"&&(this.bgmLowShelf=e.createBiquadFilter(),this.bgmLowShelf.type="lowshelf",this.bgmLowShelf.frequency.value=145,this.bgmLowShelf.gain.value=4.5,n.connect(this.bgmLowShelf),n=this.bgmLowShelf),typeof e.createDynamicsCompressor=="function"?(this.bgmComp=e.createDynamicsCompressor(),this.bgmComp.threshold.value=-4.5,this.bgmComp.knee.value=8,this.bgmComp.ratio.value=2.5,this.bgmComp.attack.value=.012,this.bgmComp.release.value=.09,n.connect(this.bgmComp),this.bgmComp.connect(e.destination)):n.connect(e.destination)}this.masterVol255=241,this.applyHardwarePreset(i.bank),this.chunkIndex=0,this.loadCurrentChunk(e.currentTime+.04),this.playing=!0,this.timerId=window.setInterval(()=>this.schedulerTick(),25),this.schedulerTick()}}loadCurrentChunk(t){if(!this.currentTrack)return;const e=this.currentTrack.chunkAddrs[this.chunkIndex],i=this.decodeChunk(e);this.chunkEvents=i?i.events:[],this.eventCursor=0,this.currentTick=0,this.nextTickTime=t}schedulerTick(){if(!this.playing||!this.ctx||!this.currentTrack)return;if(this.ctx.state==="suspended"){this.ctx.resume();return}if(this.ctx.state!=="running")return;const t=this.ctx.currentTime;this.nextTickTime<t-.25&&(this.nextTickTime=t+.02);const e=t+.14;let i=0;for(;this.nextTickTime<=e&&i<256&&(i++,!(this.eventCursor>=this.chunkEvents.length&&(this.chunkIndex++,this.chunkIndex>=this.currentTrack.chunkAddrs.length&&(this.chunkIndex=this.currentTrack.chunkAddrs.length>2?1:0),this.loadCurrentChunk(Math.max(this.nextTickTime,t+.01)),this.chunkEvents.length===0)));){const n=this.chunkEvents[this.eventCursor],a=Math.max(0,n.tick-this.currentTick),r=Math.min(a,1536);if(r>0&&(this.nextTickTime+=r*hv,this.currentTick=n.tick,this.nextTickTime>e))break;this.eventCursor++;try{this.dispatchEvent(n,Math.max(this.nextTickTime,t))}catch{}}}getSampleBuffer(t){if(!this.ctx||!this.pcm0Rom)return null;const e=this.pcm0ByIdx.get(t);if(!e)return null;let i=this.bufferCache.get(t);if(!i){const n=pr(this.pcm0Rom,e);i=this.ctx.createBuffer(1,n.length,to),i.getChannelData(0).set(n),this.bufferCache.set(t,i)}return{buffer:i,meta:e}}resolveInstrumentZone(t,e,i){if(!this.rom||!this.dv)return null;const n=this.dv.getUint32(20476+(e&127)*4,!1);if(n<20480||n>=24576)return null;const a=i+this.chTranspose[t]&127;let r=n+1;for(let o=0;o<24&&r+4<=this.rom.length;o++){const l=this.rom[r],h=this.rom[r+1],u=this.rom[r+2]>=128?this.rom[r+2]-256:this.rom[r+2],d=this.rom[r+3]>=128?this.rom[r+3]-256:this.rom[r+3];if(a<l||l>=127){const p=a+d&127,c=this.rom[20040+p],m=c>>4&15,v=m>=8?m-16:m,g=c&15,f=Math.max(.04,Math.min(16,Math.pow(2,v+(g+u/16)/12)));return{sampleIdx:h,rate:f}}r+=4}return null}resolveDrumNote(t,e){if(!this.rom||!this.dv)return null;const i=this.chProg[t],n=i>=240?i-240&3:0,a=this.dv.getUint32(21932+n*4,!1);if(a<21760||a>=28672)return null;const r=a+(e&127)*4;if(r+4>this.rom.length)return null;const o=this.rom[r],l=this.rom[r+1],h=this.rom[r+2],u=this.rom[r+3];if(o===255||u===0||u===255)return null;const d=l>>4&15,p=d>=8?d-16:d,c=l&15,m=Math.max(.15,Math.min(8,Math.pow(2,p)*(1+c/16))),v=o===128?this.chPan[t]:Oc(o),g=Math.max(.14,h*.068);return{sampleIdx:u,rate:m,pan:v,gateSec:g}}computeHardwareGain(t,e,i){const n=this.chVol255[t]*this.masterVol255>>8,r=(~(e*n>>8)&255)>>1,o=Math.pow(10,-.375*r/20),l=!i&&(t===0||this.chTranspose[t]>=36);return i?o*.92:l?o*.74:o*.37}dispatchEvent(t,e){switch(t.type){case"masterVol":{this.masterVol255=Nc(t.d1);break}case"preset":{this.applyHardwarePreset(t.d1);break}case"prog":{t.ch!==14&&(this.chProg[t.ch]=t.d1);break}case"vol":{this.chVol255[t.ch]=Nc(t.d1);for(const i of this.activeVoices)if(i.ch===t.ch&&!i.isDrum){const n=this.computeHardwareGain(i.ch,i.velLut,!1);try{i.gain.gain.setTargetAtTime(Math.max(1e-4,n),e,.015)}catch{}}break}case"pan":{const i=Math.max(-.88,Math.min(.88,(t.d1-64)/64));this.chPan[t.ch]=i;for(const n of this.activeVoices)if(n.ch===t.ch&&n.panner)try{n.panner.pan.setTargetAtTime(i,e,.015)}catch{}break}case"pitch":{const n=((t.d2<<7|t.d1)-8192)/8192*this.chPbRangeSemis[t.ch];this.chPitchBendSemis[t.ch]=n;const a=Math.pow(2,n/12);for(const r of this.activeVoices)if(r.ch===t.ch&&!r.isDrum)try{r.src.playbackRate.setTargetAtTime(Math.max(.04,Math.min(16,r.baseRate*a)),e,.006)}catch{}break}case"noteOff":t.ch!==14&&this.releaseVoice(t.ch,t.d1,e);break;case"noteOn":t.ch!==14&&this.triggerVoice(t.ch,t.d1,t.d2,e);break}}releaseVoice(t,e,i){if(this.ctx)for(let n=this.activeVoices.length-1;n>=0;n--){const a=this.activeVoices[n];if(a.ch===t&&a.note===e){try{a.gain.gain.cancelScheduledValues(i),a.gain.gain.setTargetAtTime(1e-4,i,.032),a.src.stop(i+.14)}catch{}this.activeVoices.splice(n,1)}}}triggerVoice(t,e,i,n){if(!this.ctx||!this.bgmGain||!this.rom)return;const a=t===15||this.chProg[t]>=240;let r=0,o=1,l=this.chPan[t],h=0;if(a){const y=this.resolveDrumNote(t,e);if(!y)return;r=y.sampleIdx,o=y.rate,l=y.pan,h=y.gateSec}else{const y=this.resolveInstrumentZone(t,this.chProg[t],e);if(!y)return;r=y.sampleIdx,o=y.rate}const u=this.getSampleBuffer(r);if(!u)return;if(this.activeVoices.length>=32){const y=this.activeVoices.findIndex(x=>x.isDrum),M=this.activeVoices.splice(y>=0?y:0,1)[0];if(M)try{M.src.stop(n)}catch{}}const d=this.ctx.createBufferSource();d.buffer=u.buffer;const p=a?1:Math.pow(2,this.chPitchBendSemis[t]/12);d.playbackRate.setValueAtTime(Math.max(.04,Math.min(16,o*p)),n),!a&&u.meta.isLooped&&u.meta.loopPoint<u.meta.sampleCount-8&&(d.loop=!0,d.loopStart=u.meta.loopPoint/to,d.loopEnd=u.meta.sampleCount/to);const c=this.rom[20220+(i&127)],m=this.computeHardwareGain(t,c,a),v=this.ctx.createGain();v.gain.setValueAtTime(Math.max(1e-4,m),n);let g=null;typeof this.ctx.createStereoPanner=="function"?(g=this.ctx.createStereoPanner(),g.pan.setValueAtTime(Math.max(-.88,Math.min(.88,l)),n),d.connect(v),v.connect(g),g.connect(this.bgmGain)):(d.connect(v),v.connect(this.bgmGain)),d.start(n),d.loop?(v.gain.setTargetAtTime(1e-4,n+8,.4),d.stop(n+10)):a&&h>0&&u.buffer.duration/Math.max(.15,o)>h+.08&&(v.gain.setTargetAtTime(1e-4,n+h,.045),d.stop(n+h+.18)),this.notesTriggered++;const f={src:d,gain:v,panner:g,ch:t,note:e,baseRate:o,velLut:c,isDrum:a,startedAt:n};this.activeVoices.push(f),d.onended=()=>{const y=this.activeVoices.indexOf(f);y!==-1&&this.activeVoices.splice(y,1)}}}const si=43,Ns=Math.PI*2/65536;function pv(s){return s=s-(s>>>1&1431655765),s=(s&858993459)+(s>>>2&858993459),(s+(s>>>4)&252645135)*16843009>>>24}function fv(s,t,e){let i=0,n=-1;for(let a=0;a<e;a++){const r=s[t+a];if(r!==0){i+=pv(r);const o=31-Math.clz32(r);n=a*8+o}}return{pop:i,maxBit:n}}function mv(s,t,e){return(s[t+(e>>3)]>>(e&7)&1)!==0}function gv(s,t,e,i,n){const a=n-i;if(a<si)return null;const r=s===1?4:2;let o=0,l=0,h=0,u=0,d=0,p=0;for(let b=0;b<si;b++){const _=e[i+b];_>o&&(o=_),_>1&&l++,b<3?_===0?h++:d+=_:_===0?u++:p+=_}if(o===0&&h+u===si)return null;let c=-1,m=0;const v=Math.min(255,Math.max(o+1,200));for(let b=Math.max(1,o);b<=v;b++){const _=b+7>>3,C=si+l*_+(d+h*b)*r+(p+u*b)*2;if(C===a||C+1===a){let F=!0,L=i+si;for(let z=0;z<si;z++){const Y=e[i+z];if(Y>1){const U=fv(e,L,_);if(U.pop!==Y||U.maxBit>=b){F=!1;break}L+=_}}if(F){c=b,m=_;break}}}if(c<=0)return null;const g=new Int32Array(si).fill(-1);let f=i+si;for(let b=0;b<si;b++)e[i+b]>1&&(g[b]=f,f+=m);const y=new DataView(e.buffer,e.byteOffset,e.byteLength),M=new Float32Array(si*c),x=new Float32Array(c),E=new Int32Array(c);for(let b=0;b<si;b++){const _=e[i+b],C=b<3&&s===1,F=b<3&&s===2,L=C?4:2,z=b*c,Y=U=>{if(C)return y.getFloat32(U,!0);const V=y.getInt16(U,!0);return F?V/5e3:V};if(_===0){for(let U=0;U<c;U++){const V=Y(f+U*L);M[z+U]=b>=3?V*Ns:V}f+=c*L}else if(_===1){const U=Y(f),V=b>=3?U*Ns:U;for(let H=0;H<c;H++)M[z+H]=V;f+=L}else{const U=g[b];let V=0;for(let q=0;q<c;q++)mv(e,U,q)&&(E[V]=q,x[V]=Y(f+V*L),V++);if(f+=_*L,V===0)continue;const H=x[0];for(let q=0;q<=E[0];q++)M[z+q]=b>=3?H*Ns:H;for(let q=0;q<V-1;q++){const Q=E[q],ct=E[q+1],_t=x[q];let K=x[q+1]-_t;b>=3&&(K>32768?K-=65536:K<-32768&&(K+=65536));const et=ct-Q;for(let nt=Q;nt<=ct;nt++){const xt=_t+K*((nt-Q)/et);M[z+nt]=b>=3?xt*Ns:xt}}const at=x[V-1];for(let q=E[V-1];q<c;q++)M[z+q]=b>=3?at*Ns:at}}let T=1/0,k=-1/0;for(let b=0;b<c;b++){const _=M[c+b];_<T&&(T=_),_>k&&(k=_)}const S=M[2*c+(c-1)]-M[2*c];return{bank:s,id:t,frameCount:c,channels:M,rootYMin:T,rootYMax:k,rootZDelta:S}}function Gc(s,t,e){const i=new Map;if(!t||t.byteLength<64)return i;const n=new DataView(t.buffer,t.byteOffset,t.byteLength),a=n.getUint32(0,!0);if(a<=e||a>=e+t.byteLength)return i;const r=a-e>>>2,o=new Uint32Array(r),l=new Set;for(let d=0;d<r;d++){const p=n.getUint32(d*4,!0);o[d]=p,p>=e&&p<e+t.byteLength&&l.add(p)}const h=Array.from(l).sort((d,p)=>d-p),u=new Map;for(let d=0;d<h.length-1;d++)u.set(h[d],h[d+1]);for(let d=0;d<r;d++){const p=o[d],c=u.get(p);if(c===void 0||c<=p)continue;const m=gv(s,d,t,p-e,c-e);m&&i.set(d,m)}return i}function vv(s){const t=performance.now(),e=Gc(1,s.motionBank1,1048576),i=Gc(2,s.motionBank2,2097152),n=s.motionBank1,a=s.motionBank2;if(n&&a&&n.byteLength>=64&&a.byteLength>=64){const r=new DataView(n.buffer,n.byteOffset,n.byteLength),o=new DataView(a.buffer,a.byteOffset,a.byteLength),l=r.getUint32(0,!0),h=o.getUint32(0,!0);if(l>1048576&&l<1048576+n.byteLength&&h>2097152&&h<2097152+a.byteLength){const u=l-1048576>>>2,d=h-2097152>>>2,p=new Map;for(let c=0;c<u;c++){const m=e.get(c);m&&p.set(r.getUint32(c*4,!0),m)}for(let c=0;c<d;c++){if(i.has(c))continue;const m=o.getUint32(c*4,!0);if(m>=1048576&&m<2097152){const v=p.get(m);v&&i.set(c,{...v,bank:2,id:c})}}}}return{bank1:e,bank2:i,totalDecoded:e.size+i.size,decodeTimeMs:performance.now()-t}}const Ue=new Ve,as=new Ve,Qi=new Re,rs=new Re;function ki(s,t,e,i,n,a,r,o){const l=s[e*t+i],h=s[(e+1)*t+i],u=s[(e+2)*t+i];if(a<=1e-4||i===n){o[e]=l,o[e+1]=h,o[e+2]=u;return}const d=s[e*t+n],p=s[(e+1)*t+n],c=s[(e+2)*t+n];r==="YXZ"?(Ue.set(l,h,u,"YXZ"),as.set(d,p,c,"YXZ"),Qi.setFromEuler(Ue),rs.setFromEuler(as),Qi.slerp(rs,a),Ue.setFromQuaternion(Qi,"YXZ"),o[e]=Ue.x,o[e+1]=Ue.y,o[e+2]=Ue.z):r==="XZY"?(Ue.set(l,h,-u,"XZY"),as.set(d,p,-c,"XZY"),Qi.setFromEuler(Ue),rs.setFromEuler(as),Qi.slerp(rs,a),Ue.setFromQuaternion(Qi,"XZY"),o[e]=Ue.x,o[e+1]=Ue.y,o[e+2]=-Ue.z):(Ue.set(l,-u,h,"XYZ"),as.set(d,-c,p,"XYZ"),Qi.setFromEuler(Ue),rs.setFromEuler(as),Qi.slerp(rs,a),Ue.setFromQuaternion(Qi,"XYZ"),o[e]=Ue.x,o[e+1]=Ue.z,o[e+2]=-Ue.y)}function Ra(s,t,e){let i=t-s;return i>Math.PI?i-=Math.PI*2:i<-Math.PI&&(i+=Math.PI*2),s+i*e}function ph(s,t,e,i){const n=s.frameCount,a=s.channels;if(n<=1){for(let u=0;u<si;u++)i[u]=a[u*n];return}let r=t;e?r=(r%n+n)%n:r=Math.max(0,Math.min(n-1.0001,r));const o=Math.floor(r),l=e?(o+1)%n:Math.min(n-1,o+1),h=r-o;for(let u=0;u<3;u++){const d=u*n;i[u]=a[d+o]+(a[d+l]-a[d+o])*h}ki(a,n,3,o,l,h,"YXZ",i),ki(a,n,6,o,l,h,"XZY",i),ki(a,n,9,o,l,h,"XZY",i),ki(a,n,12,o,l,h,"XZY",i),i[15]=Ra(a[15*n+o],a[15*n+l],h),ki(a,n,16,o,l,h,"XZY",i),ki(a,n,19,o,l,h,"XZY",i),i[22]=Ra(a[22*n+o],a[22*n+l],h),ki(a,n,23,o,l,h,"XZY",i),ki(a,n,26,o,l,h,"XZY",i),ki(a,n,29,o,l,h,"XZY",i),i[32]=Ra(a[32*n+o],a[32*n+l],h),ki(a,n,33,o,l,h,"XZY",i),ki(a,n,36,o,l,h,"XZY",i),i[39]=Ra(a[39*n+o],a[39*n+l],h),ki(a,n,40,o,l,h,"XZY",i)}const te={idle:18,walkFwd:30,walkBack:32,dashFwd:129,backstep:130,crouch:19,guardHigh:21,guardLow:24,jump:11,p1:0,p3:22,k:1,jp:123,jk:12,hitHigh:54,hitLow:56,juggle:26,knockdown:117,getup:27,ringout:72},bv=[{bank:1,id:18,label:"B1 #18 — Idle Fighting Stance (30f)"},{bank:1,id:0,label:"B1 #0 — Standing Jab P (12f)"},{bank:1,id:1,label:"B1 #1 — High Side Kick K (25f)"},{bank:1,id:2,label:"B1 #2 — Forward Stepping Punch (16f)"},{bank:1,id:3,label:"B1 #3 — Forward Stepping Kick (25f)"},{bank:1,id:5,label:"B1 #5 — Spinning / Back Kick (25f)"},{bank:1,id:6,label:"B1 #6 — Crouching Low Punch (14f)"},{bank:1,id:7,label:"B1 #7 — Crouching Low Sweep (25f)"},{bank:1,id:8,label:"B1 #8 — Heavy Rising Strike (33f)"},{bank:1,id:10,label:"B1 #10 — Forward Dash (25f)"},{bank:1,id:11,label:"B1 #11 — VF1 High Jump 2.11m (40f)"},{bank:1,id:19,label:"B1 #19 — Crouching Stance (30f)"},{bank:1,id:26,label:"B1 #26 — Knockdown Launch Back (30f)"},{bank:1,id:27,label:"B1 #27 — Knockdown Get-Up (30f)"},{bank:1,id:30,label:"B1 #30 — Walk Forward (16f)"},{bank:1,id:32,label:"B1 #32 — Walk Backward (16f)"},{bank:1,id:36,label:"B1 #36 — Shoulder Throw (40f)"},{bank:1,id:21,label:"B1 #21 — Standing High Guard (5f)"},{bank:1,id:72,label:"B1 #72 — Ring-Out Fall Tumble (25f)"},{bank:1,id:106,label:"B1 #106 — Upright Victory Pose (90f)"},{bank:1,id:179,label:"B1 #179 — Victory Martial Arts Kata (90f)"}],Ji=16515072,os=2097152,xv=16592527,_v={lau:0,jacky:1,kage:2,"siba-unused":3,wolf:4,sarah:6,pai:7,jeffry:8,akira:11,"lau-2p":12,"jacky-2p":13,"kage-2p":14,"wolf-2p":16,"sarah-2p":17,"pai-2p":18,"jeffry-2p":19,"akira-2p":22};function Mv(s,t,e){const i=_v[e];if(i===void 0)return null;const n=s.mainCpuRom,a=s.motionBank2;if(!n||!a)return null;const r=new DataView(n.buffer,n.byteOffset,n.byteLength),o=new DataView(a.buffer,a.byteOffset,a.byteLength),l=Ji+n.byteLength,h=os+a.byteLength,u=y=>y>=Ji&&y+4<=l?r.getUint32(y-Ji,!0):y>=os&&y+4<=h?o.getUint32(y-os,!0):0,d=y=>y>=Ji&&y<l?n[y-Ji]:y>=os&&y<h?a[y-os]:0,p=u(xv+i*4);if(p<Ji||p>=l)return null;const c=u(p+114);if(c<Ji||c>=l)return null;const m=y=>{const M=y>>>20&3,x=y&1048575,E=t.byBank[M];if(!E)return null;let T=0,k=E.length-1;for(;T<=k;){const S=T+k>>>1,b=E[S].dwordOffset-x;if(Math.abs(b)<=6)return{bankIdx:M,meta:E[S]};b<0?T=S+1:k=S-1}return null},v=[];let g=0;for(let y=0;y<9;y++){const M=u(c+y*4);if(!M||M<Ji||M>=l){v.push(null);continue}const x=y<4?1:y<8?17:49,E=[];for(let T=0;T<x;T++){const k=u(M+T*4);if(k<os||k+12>h)break;const S=u(k+8),b=m(S);if(!b)break;E.push(b)}E.length>0?(v.push(E),g++):v.push(null)}if(g<4)return null;const f=new Map;for(let y=1;y<=7;y++){const M=u(c+32+y*4);if(M<Ji||M+2>=l)continue;const x=d(M);if(x===0||x>64)continue;const E=[];let T=M+1;for(let k=0;k<12&&T<l;k++){const S=d(T);if(S>=128||S>=9)break;const b=new Uint8Array(x);for(let _=0;_<x&&T+1+_<l;_++)b[_]=d(T+1+_);E.push({partIdx:S,frames:b}),T+=1+x}E.length>0&&f.set(y,{id:y,length:x,tracks:E})}return{fighterId:e,slot:i,parts:v,scripts:f}}function yv(s,t,e,i){const n=new ce;n.name="v60-face-rig",n.visible=!0,t&&(t.visible=!1),e.add(n);const a={def:s,staticHead:t,faceRoot:n,buildMesh:i,partHolders:Array.from({length:9},()=>new Map),activeVariants:new Int16Array(9).fill(-1),partFrameIdx:new Uint8Array(9),exprCmd:0,exprFrame30:0,stepAccum30:0,lastModeKey:"",victoryHoldSec:0,isFaceActive:!0};return fh(a),a}function wv(s,t){const e=s.replace(/-2p$/,""),i=t===0;return e==="akira"&&i?{triggerFrame60:80,exprId:1}:(e==="pai"||e==="jeffry")&&i?{triggerFrame60:50,exprId:1}:{triggerFrame60:50,exprId:5}}function kv(s,t,e){const i=s.def.parts[t];if(!i||i.length===0)return;const n=Math.max(0,Math.min(i.length-1,e)),a=s.activeVariants[t];if(a===n)return;const r=s.partHolders[t];if(a>=0){const l=r.get(a);l&&(l.visible=!1)}let o=r.get(n);if(!o){const l=i[n];o=s.buildMesh(l.bankIdx,l.meta),s.faceRoot.add(o),r.set(n,o)}o.visible=!0,s.activeVariants[t]=n}function zc(s,t){s.isFaceActive!==t&&(s.isFaceActive=t,s.faceRoot.visible=t,s.staticHead&&(s.staticHead.visible=!t))}function fh(s){for(let t=0;t<9;t++)s.def.parts[t]&&kv(s,t,s.partFrameIdx[t])}function Pl(s,t,e,i,n,a=!1){if(a){zc(s,!1);return}if(t==="victory"){const l=wv(s.def.fighterId,i),h=`vic:${i}`;if(s.lastModeKey!==h&&e<l.triggerFrame60&&(s.lastModeKey=h,s.exprCmd=0,s.exprFrame30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0)),e>=l.triggerFrame60&&s.lastModeKey!==`${h}:fired`&&(s.lastModeKey=`${h}:fired`,s.exprCmd=l.exprId,s.exprFrame30=0,s.stepAccum30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0)),(s.exprCmd&128)!==0){const u=s.exprCmd&127;u>0&&(u&1)===1&&(s.victoryHoldSec+=n,s.victoryHoldSec>=1.25&&s.def.scripts.has(u+1)&&(s.exprCmd=u+1,s.exprFrame30=0,s.victoryHoldSec=0))}}else if(t==="hitstun"||t==="juggle"||t==="ko")s.lastModeKey!=="pain"&&(s.lastModeKey="pain",s.exprCmd=3,s.exprFrame30=0,s.stepAccum30=0,s.victoryHoldSec=0,s.partFrameIdx.fill(0));else if(s.lastModeKey!=="neutral"){s.lastModeKey="neutral";const l=s.exprCmd&127;l>0&&(l&1)===1&&s.def.scripts.has(l+1)?(s.exprCmd=l+1,s.exprFrame30=0,s.stepAccum30=0):l===0&&s.partFrameIdx.fill(0)}const r=s.exprCmd&127,o=(s.exprCmd&128)!==0;if(r>0){const l=s.def.scripts.get(r);if(!l)s.exprCmd=0,s.partFrameIdx.fill(0);else if(o)(r&1)===0&&(s.exprCmd=0,s.partFrameIdx.fill(0));else{s.stepAccum30+=Math.max(0,Math.min(.1,n));const h=1/30;for(s.exprFrame30===0&&(s.stepAccum30=Math.max(s.stepAccum30,h));s.stepAccum30>=h&&(s.exprCmd&128)===0;){s.stepAccum30-=h;let u=s.exprFrame30+1;u>=l.length&&(s.exprCmd|=128,u=l.length),s.exprFrame30=u;const d=Math.max(0,Math.min(l.length-1,u-1));for(const p of l.tracks)s.partFrameIdx[p.partIdx]=p.frames[d]}}}zc(s,!0),fh(s)}const Ee=[{id:"akira",name:"Akira Yuki (結城 晶)",bankIndex:0,baseObjectIndex:449,defaultPaletteId:"vf1-arcade",description:"Bank 0 #449–#464 + 白鉢巻(#465)・黒帯(#466–#467) — 八極拳",neckYScale:.99,hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"head",anchor:[-.016,.138,-.106],basePitchX:.3,baseYawY:-.24,objectIds:[465,465,465],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[-.03,-.018,.116],basePitchX:-.1,baseYawY:-.18,objectIds:[466,467],stiffness:15,damping:1.9,inertia:5}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.75,.75]},{id:"pai",name:"Pai Chan (パイ・チェン)",bankIndex:0,baseObjectIndex:194,defaultPaletteId:"vf1-arcade",description:"Bank 0 #194–#209 + 帽子(#210) + 髪飾り房(#212–#221) — 燕青拳",partFallback:{12:{bank:0,obj:133},13:{bank:0,obj:134}},headProp:{objectId:210,pos:[0,.18,-.005],rot:[Math.PI,0,0],scale:10},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau",name:"Lau Chan (ラウ・チェン)",bankIndex:0,baseObjectIndex:51,defaultPaletteId:"vf1-arcade",description:"Bank 0 #51–#66 + 辮髪チェーン(#67×5+#72) — 虎燕拳",partFallback:{6:{bank:0,obj:58},7:{bank:0,obj:57}},headZOffset:.02,hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf",name:"Wolf Hawkfield (ウルフ)",bankIndex:0,baseObjectIndex:158,defaultPaletteId:"vf1-arcade",description:"Bank 0 #158–#173 + 後ろ髪(#176×2+#177) — プロレス",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry",name:"Jeffry McWild (ジェフリー)",bankIndex:0,baseObjectIndex:73,defaultPaletteId:"vf1-arcade",description:"Bank 0 #73–#88 + ドレッド房(#89×3) — 褐色肌・髭・パンクラチオン",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage",name:"Kage-Maru (影丸)",bankIndex:0,baseObjectIndex:90,defaultPaletteId:"vf1-arcade",description:"Bank 0 #90–#105 + 素顔頭部(#108) + 着脱額当て(#107) + 垂れ(#110–#120) — 葉隠流柔術",partFallback:{5:{bank:0,obj:108}},headProp:{objectId:107,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:.85},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[110,111,112,113,114],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[116,117,118,119,120],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah",name:"Sarah Bryant (サラ)",bankIndex:0,baseObjectIndex:121,defaultPaletteId:"vf1-arcade",description:"Bank 0 #121–#136 + ポニーテール(#137–#141×6節 V60 ROM準拠) — マーシャルアーツ",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky",name:"Jacky Bryant (ジャッキー)",bankIndex:0,baseObjectIndex:142,defaultPaletteId:"vf1-arcade",description:"Bank 0 #142–#157 — 逆立て金髪・黒タンクトップ・截拳道",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"dural",name:"Dural (デュラル)",bankIndex:0,baseObjectIndex:222,defaultPaletteId:"dural-chrome",description:"Bank 0 #222–#237 — 全身クローム金属シェーディング（bit 18 / 0x105）",headZOffset:.012,handMorphBank1:{rightStart:598,leftStart:614,frameCount:16,forceChrome:!0},stanceHandOpen:[.85,.85]},{id:"akira-2p",name:"Akira Yuki 2P (結城 晶 2P)",bankIndex:0,baseObjectIndex:468,defaultPaletteId:"vf1-arcade",description:"Bank 0 #468–#483 + 白鉢巻(B3#202)・赤黒リストバンド — 2P カラー衣装",hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"head",anchor:[-.016,.138,-.106],basePitchX:.3,baseYawY:-.24,objectIds:[465,465,465],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[-.03,-.018,.116],basePitchX:-.1,baseYawY:-.18,objectIds:[466,467],stiffness:15,damping:1.9,inertia:5}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.75,.75]},{id:"pai-2p",name:"Pai Chan 2P (パイ・チェン 2P)",bankIndex:0,baseObjectIndex:365,defaultPaletteId:"vf1-arcade",description:"Bank 0 #365–#382 — 2P ピンク＆イエロー衣装 + 2P帽子(B3#182 / #368) + 髪飾り房",partFallback:{3:{bank:0,obj:369},4:{bank:0,obj:370},5:{bank:0,obj:378},6:{bank:0,obj:372},7:{bank:0,obj:373},8:{bank:0,obj:374},9:{bank:0,obj:375},10:{bank:0,obj:376},11:{bank:0,obj:377},12:{bank:0,obj:379},13:{bank:0,obj:380},14:{bank:0,obj:381},15:{bank:0,obj:382}},headProp:{objectId:368,pos:[0,.18,-.005],rot:[Math.PI,0,0],scale:1},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau-2p",name:"Lau Chan 2P (ラウ・チェン 2P)",bankIndex:0,baseObjectIndex:383,defaultPaletteId:"vf1-arcade",description:"Bank 0 #383–#398 — 2P ゴールド＆ブラック衣装 + 辮髪チェーン",partFallback:{6:{bank:0,obj:390},7:{bank:0,obj:389}},headZOffset:.02,hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf-2p",name:"Wolf Hawkfield 2P (ウルフ 2P)",bankIndex:0,baseObjectIndex:270,defaultPaletteId:"vf1-arcade",description:"Bank 0 #270–#285 — 2P ブラック＆シルバー衣装 + 後ろ髪",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry-2p",name:"Jeffry McWild 2P (ジェフリー 2P)",bankIndex:0,baseObjectIndex:302,defaultPaletteId:"vf1-arcade",description:"Bank 0 #302–#317 — 2P ダークグリーンパンツ衣装 + ドレッド房",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage-2p",name:"Kage-Maru 2P (影丸 2P)",bankIndex:0,baseObjectIndex:334,defaultPaletteId:"vf1-arcade",description:"Bank 0 #334–#364 + 黒頭巾(B3#125)・漆黒忍装束 + 着脱額当て(#337) + 黒垂れ(#353–#363)",partFallback:{3:{bank:0,obj:338},4:{bank:0,obj:339},5:{bank:0,obj:347},6:{bank:0,obj:341},7:{bank:0,obj:342},8:{bank:0,obj:343},9:{bank:0,obj:344},10:{bank:0,obj:345},11:{bank:0,obj:346},12:{bank:0,obj:348},13:{bank:0,obj:349},14:{bank:0,obj:350},15:{bank:0,obj:351}},headProp:{objectId:337,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:8.5},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[353,354,355,356,357],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[359,360,361,362,363],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah-2p",name:"Sarah Bryant 2P (サラ 2P)",bankIndex:0,baseObjectIndex:318,defaultPaletteId:"vf1-arcade",description:"Bank 0 #318–#333 — 2P ダークネイビー＆ブラック衣装 + ポニーテール(6節 V60 ROM準拠)",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky-2p",name:"Jacky Bryant 2P (ジャッキー 2P)",bankIndex:0,baseObjectIndex:286,defaultPaletteId:"vf1-arcade",description:"Bank 0 #286–#301 — 2P ダーククリムゾン衣装",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"siba-unused",name:"[未実装] Siba (シバ・アラビア拳法)",bankIndex:0,baseObjectIndex:178,defaultPaletteId:"vf1-arcade",description:"Bank 0 #178–#193 — 開発終盤でアキラと差し替えられた幻のボツキャラ",handMorphBank1:{rightStart:310,leftStart:342,frameCount:32},stanceHandOpen:[.55,.45]},{id:"beta-b1-278",name:"[試作] Beta Fighter A (Bank 1 #278)",bankIndex:1,baseObjectIndex:278,defaultPaletteId:"vf1-arcade",description:"Bank 1 #278–#293 — ROM内に残存する試作モデルA",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]},{id:"beta-b1-294",name:"[試作] Beta Fighter B (Bank 1 #294)",bankIndex:1,baseObjectIndex:294,defaultPaletteId:"vf1-arcade",description:"Bank 1 #294–#309 — 胸傷のある試作モデルB",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]}],Hc=8;function Vc(s,t,e,i,n,a,r,o,l,h,u){var st,Rt,Pt,Kt,ge,Ce,de,oi,yi,Is;const d=t.byBank[e.bankIndex],p=e.baseObjectIndex,c=[],m=[],v=[],g=[];let f=0,y=0;const M=oe=>{var Ne,Fe;const Vt=(Ne=e.partFallback)==null?void 0:Ne[oe];if(Vt){const ve=(Fe=t.byBank[Vt.bank])==null?void 0:Fe[Vt.obj];if(ve)return{bankIdx:Vt.bank,meta:ve}}const le=p+oe,$t=le>=0&&le<d.length?d[le]:null;return $t?{bankIdx:e.bankIndex,meta:$t}:null},x={polyColorIndices:s.polyColorIndices,romPaletteRgb555:s.romPaletteRgb555,useTrueRomColors:i.id!=="material-debug"},E=(oe,Vt,le,$t,Ne,Fe=0,ve=0,Ze=0,xe=!0,Ge=!1,_e=1)=>{const fi=s.polyBanks[oe],ke=ur(fi,Vt,i,x);if(_e!==1){const ut=ke.geometry.getAttribute("position");if(ut){for(let Ct=0;Ct<ut.count;Ct++)ut.setXYZ(Ct,ut.getX(Ct)*_e,ut.getY(Ct)*_e,ut.getZ(Ct)*_e);ut.needsUpdate=!0,ke.geometry.computeBoundingBox(),ke.geometry.computeBoundingSphere()}const ht=ke.normalLines.getAttribute("position");if(ht){for(let Ct=0;Ct<ht.count;Ct++)ht.setXYZ(Ct,ht.getX(Ct)*_e,ht.getY(Ct)*_e,ht.getZ(Ct)*_e);ht.needsUpdate=!0}}if(Ge){const ut=ke.geometry.getAttribute("aM1Flags"),ht=ke.geometry.getAttribute("color");if(ut&&ht){for(let Ct=0;Ct<ut.count;Ct++)ut.setY(Ct,1),ht.setXYZ(Ct,.96,.98,1);ut.needsUpdate=!0,ht.needsUpdate=!0}}const zi=e.id==="sarah"&&oe===0&&Vt.objectIndex===126||e.id==="sarah-2p"&&oe===0&&Vt.objectIndex===323,Ci=e.id==="lau"&&oe===0&&Vt.objectIndex===56||e.id==="lau-2p"&&oe===0&&Vt.objectIndex===388,Ii=e.id==="wolf"&&oe===0&&Vt.objectIndex===163||e.id==="wolf-2p"&&oe===0&&Vt.objectIndex===275,A=e.id==="jeffry"&&oe===0&&Vt.objectIndex===78,O=e.id==="pai-2p"&&oe===0&&Vt.objectIndex===378;if(zi||Ci||Ii||A||O){const ut=ke.geometry,ht=ut.getAttribute("position"),Ct=ut.getAttribute("normal"),Bt=ut.getAttribute("color"),Lt=ut.getAttribute("aM1Flags");if(ht&&Bt){const Yt=Math.floor(ht.count/3),ne=[];for(let se=0;se<Yt;se++){const Qt=se*3,Wt=(ht.getX(Qt)+ht.getX(Qt+1)+ht.getX(Qt+2))/3;if(zi){let Ft=!1;for(let ue=0;ue<3;ue++){const Jt=Qt+ue;Bt.getZ(Jt)>.7&&Bt.getX(Jt)<.65&&(Ft=!0)}if(Wt<-.115&&!Ft)continue}else if(Ci){if(Wt<-.108)continue}else if(Ii){if(Wt<-.112)continue}else if(A){if(se>=380&&se<=727||se>=1099)continue}else if(O&&se>=740&&se<=1146){const Ft=(ht.getY(Qt)+ht.getY(Qt+1)+ht.getY(Qt+2))/3,ue=(ht.getZ(Qt)+ht.getZ(Qt+1)+ht.getZ(Qt+2))/3;if(Math.abs(Ft)>.095||ue<.095||Wt<-.085)continue}ne.push(se)}if(ne.length<Yt){const se=ne.length*3,Qt=new Float32Array(se*3),Wt=Ct?new Float32Array(se*3):null,Ft=new Float32Array(se*3),ue=Lt?new Float32Array(se*Lt.itemSize):null,Jt=Lt?Lt.itemSize:0;for(let Ke=0;Ke<ne.length;Ke++){const dn=ne[Ke]*3,Qe=Ke*3;for(let Hi=0;Hi<3;Hi++){const ae=dn+Hi,Me=Qe+Hi;if(Qt[Me*3]=ht.getX(ae),Qt[Me*3+1]=ht.getY(ae),Qt[Me*3+2]=ht.getZ(ae),Wt&&Ct&&(Wt[Me*3]=Ct.getX(ae),Wt[Me*3+1]=Ct.getY(ae),Wt[Me*3+2]=Ct.getZ(ae)),Ft[Me*3]=Bt.getX(ae),Ft[Me*3+1]=Bt.getY(ae),Ft[Me*3+2]=Bt.getZ(ae),ue&&Lt)for(let ze=0;ze<Jt;ze++)ue[Me*Jt+ze]=Lt.array[ae*Jt+ze]}}ut.setAttribute("position",new Pe(Qt,3)),Wt&&ut.setAttribute("normal",new Pe(Wt,3)),ut.setAttribute("color",new Pe(Ft,3)),ue&&ut.setAttribute("aM1Flags",new Pe(ue,Jt)),ut.computeBoundingSphere()}}}c.push(ke.geometry,ke.normalLines),xe&&(f+=ke.emittedTriangles,y++);const W=new ce;W.position.set(Fe,ve,Ze),W.rotation.set(le,$t,Ne);const j=new me(ke.geometry,n);j.frustumCulled=!1,W.add(j);const G=new me(ke.geometry,r);G.visible=l,G.frustumCulled=!1,G.matrixAutoUpdate=!1,W.add(G),m.push(G);const ot=new me(ke.geometry,a);ot.visible=h,ot.frustumCulled=!1,W.add(ot),v.push(ot);const yt=new dr(ke.normalLines,o);return yt.visible=u,yt.frustumCulled=!1,yt.matrixAutoUpdate=!1,W.add(yt),g.push(yt),W},T=(oe,Vt,le,$t,Ne,Fe=0,ve=0,Ze=0)=>{var ke;const xe=M(Vt);if(!xe)return null;if(Vt===5&&e.id==="jacky-2p"&&((ke=t.byBank[0])!=null&&ke[147])){const zi=t.byBank[0][147],Ci=E(0,zi,le,$t,Ne,Fe,ve,Ze,!0,!1,1);return oe.add(Ci),zi}const Ge=Math.max(xe.meta.sizeX,xe.meta.sizeY,xe.meta.sizeZ),_e=Vt===5&&Ge>0&&Ge<.08?10:1,fi=E(xe.bankIdx,xe.meta,le,$t,Ne,Fe,ve,Ze,!0,!1,_e);return oe.add(fi),xe.meta},k=(oe,Vt,le)=>{const $t=e.handMorphBank1,Ne=t.byBank[1];if($t&&Ne){const Fe=le==="L"?$t.leftStart:$t.rightStart,ve=$t.frameCount-1,Ze=[];for(let xe=0;xe<Hc;xe++){const Ge=Math.round(xe/(Hc-1)*ve),_e=Ne[Fe+Ge];if(!_e)continue;const fi=E(1,_e,Math.PI,0,0,0,0,0,xe===0,$t.forceChrome??!1);fi.visible=xe===0,oe.add(fi),Ze.push(fi)}if(Ze.length>=2)return{holders:Ze,activeIdx:0,currentOpen:0}}return T(oe,Vt,Math.PI,0,0),null},S=((st=M(8))==null?void 0:st.meta)??null,b=((Rt=M(11))==null?void 0:Rt.meta)??null,_=((Pt=M(9))==null?void 0:Pt.meta)??null,C=((Kt=M(3))==null?void 0:Kt.meta)??null,F=((ge=M(0))==null?void 0:ge.meta)??null,L=((Ce=M(6))==null?void 0:Ce.meta)??null,z=((de=M(14))==null?void 0:de.meta)??null,Y=S?Math.max(.11,S.maxX*.56):.14,U=b?b.maxX:.4,V=b?Math.max(.32,b.maxX*.94):.39,H=L&&L.minX<0&&L.minX>-.15?L.minX:-.075,at=b?Math.max(U*.66,Math.min(U*.78,U*.92+H)):.28,q=b?Math.max(.14,b.sizeZ*.44):.185,Q=S?Math.max(.085,S.sizeZ*.29):.105,ct=_?Math.max(.35,_.maxX*.9):.4,_t=C?Math.max(.38,C.maxX*.9):.41,X=F?Math.max(.08,F.maxY+.015):.115,K=z&&z.minX<0&&z.minX>-.1?z.minX:-.032,et=L?Math.max(.22,Math.min(.3,L.maxX+K)):.25,nt=z?Math.max(.18,z.maxX*.88):.2,xt=Y+ct+_t+X,At=new ce,It=new ce;It.rotation.y=Math.PI,At.add(It);const Ot=new ce;Ot.rotation.order="YXZ",Ot.position.set(0,xt*.88,0),It.add(Ot);const wt=Math.PI,Gt=new ye().makeBasis(new D(0,1,0),new D(0,0,1),new D(1,0,0)),I=new Ve().setFromRotationMatrix(Gt),zt=new ye().makeBasis(new D(0,0,-1),new D(-1,0,0),new D(0,1,0)),rt=new Ve().setFromRotationMatrix(zt),ft=new ce;ft.rotation.order="XZY",Ot.add(ft),T(ft,11,Math.PI,0,0,0,0,0);const lt=new ce;lt.rotation.order="XZY";const Ut=e.neckYScale?V*e.neckYScale:U-.008;lt.position.set(Ut,-(e.headZOffset??.012),0),ft.add(lt),T(lt,5,0,0,0,0,0,0);const dt=lt.children[lt.children.length-1]??null;e.id==="kage-2p"&&dt&&dt.traverse(oe=>{if(oe instanceof me&&oe.geometry){const Vt=oe.geometry.getAttribute("color");if(Vt){for(let le=0;le<Vt.count;le++)Vt.getX(le)>.65&&Vt.getY(le)<.15&&Vt.getZ(le)<.15&&Vt.setXYZ(le,.1,.1,.1);Vt.needsUpdate=!0}}});const R=Mv(s,t,e.id),w=R?yv(R,dt,lt,(oe,Vt)=>E(oe,Vt,0,0,0,0,0,0,!1,!1,1)):null,N=[],$=new ce;$.rotation.copy(I),lt.add($);let tt=null;if(e.headProp){const oe=(oi=t.byBank[0])==null?void 0:oi[e.headProp.objectId];if(oe){const Vt=E(0,oe,e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2],e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2],!0,!1),le=e.headProp.scaleVec??[e.headProp.scale,e.headProp.scale,e.headProp.scale];Vt.scale.set(le[0],le[1],le[2]),w&&(Vt.visible=!1),$.add(Vt),tt={mesh:Vt,restParent:$,restPos:new D(e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2]),restRot:new Ve(e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2]),restScale:e.headProp.scale,restScaleVec:new D(le[0],le[1],le[2]),detached:!1,worldPos:new D,worldVel:new D,angVel:new D,settled:!1}}}const Z=new ce;Z.rotation.order="XZY",Z.position.set(at,0,-q),ft.add(Z),T(Z,7,Math.PI,0,0);const Mt=new ce;Mt.position.set(et,0,0),Z.add(Mt),T(Mt,15,Math.PI,0,0);const bt=new ce;bt.rotation.order="XZY",bt.position.set(nt,0,0),Mt.add(bt);const pt=k(bt,13,"L"),mt=new ce;mt.rotation.order="XZY",mt.position.set(at,0,+q),ft.add(mt),T(mt,6,Math.PI,0,0);const it=new ce;it.position.set(et,0,0),mt.add(it),T(it,14,Math.PI,0,0);const gt=new ce;gt.rotation.order="XZY",gt.position.set(nt,0,0),it.add(gt);const Tt=k(gt,12,"R"),St=new ce;St.rotation.order="XZY",Ot.add(St),T(St,8,Math.PI,0,0,0,0,0);const vt=new ce;if(vt.rotation.copy(rt),St.add(vt),e.hairChains){const oe=s.polyBanks[0],Vt=t.byBank[0];for(let le=0;le<e.hairChains.length;le++){const $t=e.hairChains[le],Ne=$t.attachTo??"head";let Fe=Ne==="pelvis"?vt:$;for(let ve=0;ve<$t.objectIds.length;ve++){const Ze=$t.objectIds[ve],xe=Vt[Ze];if(!xe)continue;const Ge=ur(oe,xe,i,x);c.push(Ge.geometry,Ge.normalLines),f+=Ge.emittedTriangles,y++;const _e=new ce;_e.rotation.order="YXZ";const fi=ve===0?$t.basePitchX:.04,ke=ve===0?$t.baseYawY??0:0,zi=$t.segSpacingScale??.88,Ci=$t.meshScale??1;if(ve===0)_e.position.set($t.anchor[0],$t.anchor[1],$t.anchor[2]),_e.rotation.set(fi,ke,0);else{const Bt=Vt[$t.objectIds[ve-1]],Lt=(yi=$t.stepLengths)==null?void 0:yi[ve-1],Yt=Lt!==void 0?Lt:Bt?Math.max(.036,Bt.maxY*zi*Ci):.065;_e.position.set(0,-Yt,0)}Fe.add(_e);const Ii=new ce;if(Ii.rotation.set(Math.PI,0,0),Ci!==1&&Ii.scale.setScalar(Ci),$t.colorOverride!==void 0){const Bt=Ge.geometry.getAttribute("color");if(Bt){const Lt=new ie($t.colorOverride);for(let Yt=0;Yt<Bt.count;Yt++)Bt.setXYZ(Yt,Lt.r,Lt.g,Lt.b);Bt.needsUpdate=!0}}const A=new me(Ge.geometry,n);A.frustumCulled=!1,Ii.add(A);const O=new me(Ge.geometry,r);O.visible=l,O.frustumCulled=!1,O.matrixAutoUpdate=!1,Ii.add(O),m.push(O);const W=new dr(Ge.normalLines,o);W.visible=u,W.frustumCulled=!1,W.matrixAutoUpdate=!1,Ii.add(W),g.push(W),_e.add(Ii);const j=Ne==="pelvis"?vt:$,G=(Is=$t.stepLengths)==null?void 0:Is[ve],ot=G!==void 0?G:Math.max(.036,(xe.maxY>.005?xe.maxY:.075)*zi*Ci),yt=new D(0,-1,0).applyEuler(new Ve($t.basePitchX*(ve===0?1:Math.pow(.7,ve)),$t.baseYawY??0,0,"YXZ")).normalize(),ut=$t.stiffness??12,ht=$t.damping??.89,Ct=$t.inertia??1;N.push({node:_e,parentNode:Fe,anchorNode:j,attachTo:Ne,detachWithHeadProp:$t.detachWithHeadProp??!1,basePitchX:fi,baseYawY:ke,linkIndex:ve,chainId:le,segLen:ot,restDirLocal:yt,tipWorld:new D,prevTipWorld:new D,hasVerletInit:!1,angleX:fi,angleZ:0,velX:0,velZ:0,stiffness:ut,damping:ht,inertia:Ct,springUp:$t.springUp??!1}),Fe=_e}}}const Ht=new ce;Ht.rotation.order="XZY",Ht.position.set(Y,0,-Q),St.add(Ht),T(Ht,10,Math.PI,0,0);const Nt=new ce;Nt.position.set(ct,0,0),Ht.add(Nt),T(Nt,4,Math.PI,0,0);const Zt=new ce;Zt.rotation.order="XZY",Zt.position.set(_t,0,0),Nt.add(Zt),T(Zt,1,0,0,wt);const B=new ce;B.rotation.order="XZY",B.position.set(Y,0,+Q),St.add(B),T(B,9,Math.PI,0,0);const kt=new ce;kt.position.set(ct,0,0),B.add(kt),T(kt,3,Math.PI,0,0);const J=new ce;return J.rotation.order="XZY",J.position.set(_t,0,0),kt.add(J),T(J,0,0,0,wt),{def:e,root:At,motionRoot:It,rootPose:Ot,joints:{pelvis:St,torso:ft,head:lt,shoulderL:Z,elbowL:Mt,wristL:bt,shoulderR:mt,elbowR:it,wristR:gt,hipL:Ht,kneeL:Nt,ankleL:Zt,hipR:B,kneeR:kt,ankleR:J},headProp:tt,hairLinks:N,hairPhysics:{prevHeadPos:new D,prevHeadVel:new D,prevHeadForward:new D(0,0,1),prevPelvisPos:new D,prevPelvisVel:new D,prevPelvisForward:new D(0,0,1),initialized:!1},handMorphL:pt,handMorphR:Tt,faceRig:w,basePelvisY:xt,footSoleDepth:X,blendChannels:new Float32Array(si),blendQuats:Array.from({length:12},()=>new Re),hasBlendInit:!1,totalTriangles:f,partCount:y,geometries:c,wireMeshes:m,shadowMeshes:v,normalLines:g,dispose:()=>{for(const oe of c)oe.dispose()}}}function Kc(s,t,e){if(!s||s.holders.length<2)return;const i=Math.max(0,Math.min(1,t));s.currentOpen+=(i-s.currentOpen)*e;const n=Math.round(s.currentOpen*(s.holders.length-1));n!==s.activeIdx&&(s.holders[s.activeIdx].visible=!1,s.holders[n].visible=!0,s.activeIdx=n)}function Fn(s,t,e,i=.28){Kc(s.handMorphL,t,i),Kc(s.handMorphR,e,i)}function Sv(s,t,e,i,n){var a;s.faceRig&&Pl(s.faceRig,t,e,i,n,!!((a=s.headProp)!=null&&a.detached))}const Wc=new Re,bn=new Re,Yc=new D,Xc=new D,jc=new Re,qc=new D,$c=new Re,Zc=new Ve;function Ev(s,t,e,i,n){const a=s.headProp;if(!(!a||a.detached)){s.root.updateMatrixWorld(!0),a.mesh.getWorldPosition(a.worldPos),a.mesh.getWorldQuaternion(jc),a.mesh.getWorldScale(qc),a.mesh.visible=!0,t.add(a.mesh),a.mesh.position.copy(a.worldPos),a.mesh.quaternion.copy(jc),a.mesh.scale.copy(qc),a.worldVel.set(e,i,n),a.angVel.set((Math.random()>.5?1:-1)*(8.5+Math.random()*5),(Math.random()-.5)*9,(Math.random()>.5?1:-1)*(6.5+Math.random()*4.5)),a.detached=!0,a.settled=!1,s.faceRig&&Pl(s.faceRig,"knockdown",0,0,0,!0);for(const r of s.hairLinks)r.detachWithHeadProp&&r.linkIndex===0&&(r.node.visible=!1)}}function Tv(s){const t=s.headProp;if(t){t.mesh.parent!==t.restParent&&t.restParent.add(t.mesh),t.mesh.position.copy(t.restPos),t.mesh.rotation.copy(t.restRot),t.mesh.scale.copy(t.restScaleVec),t.mesh.visible=!s.faceRig,t.detached=!1,t.settled=!1,t.worldVel.set(0,0,0),t.angVel.set(0,0,0),s.faceRig&&Pl(s.faceRig,"idle",0,0,0,!1);for(const e of s.hairLinks)e.detachWithHeadProp&&e.linkIndex===0&&(e.node.visible=!0)}}function Av(s,t,e=4.05){const i=s.headProp;if(!i||!i.detached||i.settled)return;const n=Math.min(Math.max(t,1/240),1/30);i.worldVel.y-=14.8*n,i.worldPos.addScaledVector(i.worldVel,n),Zc.set(i.angVel.x*n,i.angVel.y*n,i.angVel.z*n),$c.setFromEuler(Zc),i.mesh.quaternion.premultiply($c).normalize();const r=Math.abs(i.worldPos.x)<e&&Math.abs(i.worldPos.z)<e?.05:-.5;i.worldPos.y<=r&&(i.worldPos.y=r,Math.abs(i.worldVel.y)>.55?(i.worldVel.y=-i.worldVel.y*.44,i.worldVel.x*=.68,i.worldVel.z*=.68,i.angVel.multiplyScalar(.55)):(i.worldVel.y=0,i.worldVel.x*=.78,i.worldVel.z*=.78,i.angVel.multiplyScalar(.7),i.worldVel.lengthSq()<.008&&i.angVel.lengthSq()<.04&&(i.settled=!0))),i.mesh.position.copy(i.worldPos)}const Pv=new D(0,-1,0),Rv=new D(0,1,0),tn=new D,ls=new D,Ca=new D,Xe=new D,ti=new D,Gs=new D,zs=new D,eo=new D,io=new D,Ia=new D,Ei=new D,cs=new Re,no=new Re,Qc=new Re;function ds(s,t,e){Ei.subVectors(s,t);const i=Ei.lengthSq();i<e*e&&(i<1e-6?s.set(t.x,t.y,t.z-e):(Ei.multiplyScalar(e/Math.sqrt(i)),s.copy(t).add(Ei)))}function ir(s,t){if(s.hairLinks.length===0)return;const e=Math.min(Math.max(t,1/240),1/30);s.root.updateMatrixWorld(!0),s.joints.head.getWorldPosition(Gs),s.joints.head.getWorldQuaternion(Wc),Ei.set(0,0,.095).applyQuaternion(Wc),Gs.add(Ei),s.joints.torso.getWorldPosition(zs),s.joints.torso.getWorldQuaternion(bn),eo.copy(zs),io.copy(zs),Ei.set(.26,0,0).applyQuaternion(bn),zs.add(Ei),Ei.set(.15,0,0).applyQuaternion(bn),eo.add(Ei),Ei.set(.04,0,0).applyQuaternion(bn),io.add(Ei),s.joints.pelvis.getWorldPosition(Ia);const n=Ia.y<0||Gs.y<.05?-.49:s.root.position.y+.02,a=Gs.y-n<.42,r=Math.pow(.76,e*60),o=e*e,l=.065*(e*60),h=l*l;for(let u=0;u<s.hairLinks.length;u++){const d=s.hairLinks[u],p=d.linkIndex===0,c=d.attachTo==="pelvis";if(tn.copy(d.node.position).applyMatrix4(d.parentNode.matrixWorld),d.anchorNode.getWorldQuaternion(cs),ls.copy(d.restDirLocal).applyQuaternion(cs).normalize(),!d.hasVerletInit||tn.distanceToSquared(d.tipWorld)>2.25)d.tipWorld.copy(tn).addScaledVector(ls,d.segLen),d.prevTipWorld.copy(d.tipWorld),d.hasVerletInit=!0;else{Ca.subVectors(d.tipWorld,d.prevTipWorld).multiplyScalar(r);const v=Ca.lengthSq();if(v>h&&Ca.multiplyScalar(l/Math.sqrt(v)),d.prevTipWorld.copy(d.tipWorld),d.tipWorld.add(Ca),d.springUp)d.tipWorld.y-=2.2*o,d.tipWorld.addScaledVector(ls,48*o);else{const g=c?15:13.5;d.tipWorld.y-=g*o;const y=(p?5.5:3.2)*(a?.15:1);d.tipWorld.addScaledVector(ls,y*o)}}Xe.subVectors(d.tipWorld,tn);const m=Xe.length();if(m>1e-5?Xe.multiplyScalar(1/m):Xe.copy(ls),d.tipWorld.copy(tn).addScaledVector(Xe,d.segLen),d.parentNode.getWorldQuaternion(bn),bn.invert(),ti.copy(Xe).applyQuaternion(bn).normalize(),d.springUp){const v=Math.max(-1,Math.min(1,ti.dot(d.restDirLocal))),g=Math.acos(v),f=.48;if(g>f){const y=f/g;ti.lerpVectors(d.restDirLocal,ti,y).normalize(),d.parentNode.getWorldQuaternion(cs),Xe.copy(ti).applyQuaternion(cs).normalize(),d.tipWorld.copy(tn).addScaledVector(Xe,d.segLen)}}else{const v=p?a?2.35:1.48:a?1.15:.78,g=Math.max(-1,Math.min(1,-ti.y));if(Math.acos(g)>v){const y=Math.sin(v),M=Math.cos(v),x=Math.hypot(ti.x,ti.z);x>1e-5?ti.set(ti.x/x*y,-M,ti.z/x*y):ti.set(0,-M,-y),d.parentNode.getWorldQuaternion(cs),Xe.copy(ti).applyQuaternion(cs).normalize(),d.tipWorld.copy(tn).addScaledVector(Xe,d.segLen)}}if(!d.springUp)for(let v=0;v<3;v++){c?ds(d.tipWorld,Ia,.105):(ds(d.tipWorld,Ia,.122),ds(d.tipWorld,io,.128),ds(d.tipWorld,eo,.132),ds(d.tipWorld,zs,.124),ds(d.tipWorld,Gs,.12)),d.tipWorld.y<n&&(d.tipWorld.y=n),Xe.subVectors(d.tipWorld,tn);const g=Xe.length();g>1e-5?Xe.multiplyScalar(1/g):Xe.copy(ls),d.tipWorld.copy(tn).addScaledVector(Xe,d.segLen)}ti.copy(Xe).applyQuaternion(bn).normalize(),no.setFromUnitVectors(Pv,ti),d.baseYawY!==0?(Qc.setFromAxisAngle(Rv,d.baseYawY),d.node.quaternion.copy(no).multiply(Qc)):d.node.quaternion.copy(no),d.node.updateMatrixWorld(!1)}}const Jc=new Float32Array(si),td=new Ve,so=new Re,La=new Re,zn=new Re;function ol(s,t,e,i,n,a,r){td.set(t,e,i,n),so.setFromEuler(td),r&&a<.999?s.slerp(so,a):s.copy(so)}function Vi(s,t,e,i,n,a,r,o){ol(t,e,i,n,a,r,o),s.quaternion.copy(t)}function mh(s,t,e,i,n){const a=(n==null?void 0:n.applyRootXZ)??!1,r=(n==null?void 0:n.applyRootY)??!0,o=(n==null?void 0:n.allowNegativeRootY)??!1,l=(n==null?void 0:n.blendAlpha)??1,h=s.hasBlendInit,u=s.blendChannels;if(h&&l<.999){for(let y=0;y<3;y++)u[y]+=(t[y]-u[y])*l;for(const y of[15,22,32,39]){let M=t[y]-u[y];M>Math.PI?M-=Math.PI*2:M<-Math.PI&&(M+=Math.PI*2),u[y]+=M*l}}else u.set(t);const d=s.basePelvisY/1.15,p=a?u[0]:0,c=r?o?u[1]*d:Math.max(.08,u[1]*d):s.basePelvisY*.84,m=a?-u[2]:0;s.rootPose.position.set(p,c,m);const v=s.blendQuats,g=s.joints;if(Vi(s.rootPose,v[0],t[3],t[4],-t[5],"YXZ",l,h),Vi(g.torso,v[1],t[6],t[7],-t[8],"XZY",l,h),Vi(g.head,v[2],t[9],t[10],-t[11],"XZY",l,h),Vi(g.shoulderR,v[3],t[12],t[13],-t[14],"XZY",l,h),g.elbowR.rotation.set(0,0,-u[15]),Vi(g.wristR,v[4],t[16],t[17],-t[18],"XZY",l,h),Vi(g.shoulderL,v[5],t[19],t[20],-t[21],"XZY",l,h),g.elbowL.rotation.set(0,0,-u[22]),Vi(g.wristL,v[6],t[23],t[24],-t[25],"XZY",l,h),Vi(g.pelvis,v[7],t[26],t[27],-t[28],"XZY",l,h),Vi(g.hipR,v[8],t[29],t[30],-t[31],"XZY",l,h),g.kneeR.rotation.set(0,0,-u[32]),Vi(g.hipL,v[10],t[36],t[37],-t[38],"XZY",l,h),g.kneeL.rotation.set(0,0,-u[39]),ol(v[9],t[33],t[34],-t[35],"XZY",l,h),La.copy(s.rootPose.quaternion).multiply(g.pelvis.quaternion).multiply(g.hipR.quaternion).multiply(g.kneeR.quaternion),zn.copy(La).invert(),g.ankleR.quaternion.copy(zn).multiply(v[9]),ol(v[11],t[40],t[41],-t[42],"XZY",l,h),La.copy(s.rootPose.quaternion).multiply(g.pelvis.quaternion).multiply(g.hipL.quaternion).multiply(g.kneeL.quaternion),zn.copy(La).invert(),g.ankleL.quaternion.copy(zn).multiply(v[11]),s.hasBlendInit=!0,((n==null?void 0:n.groundFeet)??!0)&&r&&u[1]>.52&&u[1]<1.35){s.root.updateMatrixWorld(!0),g.ankleL.getWorldPosition(Yc),g.ankleR.getWorldPosition(Xc);const y=Math.min(Yc.y,Xc.y)-s.footSoleDepth-s.root.position.y;Math.abs(y)<.35&&(s.rootPose.position.y-=y)}}function ed(s,t,e,i,n=!0,a=!1,r=1){const o=e*30;ph(t,o,n,Jc),mh(s,Jc,e,i,{applyRootXZ:a,applyRootY:!0,blendAlpha:r,groundFeet:!0})}function Da(s,t,e,i,n,a,r=1/60){const[o]=s.def.stanceHandOpen??[.6,.6];if(t==="tpose"){const l=s.joints;s.rootPose.position.set(0,s.basePelvisY*.92,0),s.rootPose.rotation.set(0,0,0),l.torso.rotation.set(Math.PI*.5,Math.PI*.5,0,"XZY"),l.head.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),l.pelvis.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),l.shoulderL.rotation.set(0,-Math.PI*.5,0,"XZY"),l.elbowL.rotation.set(0,0,0),l.wristL.rotation.set(0,0,0),l.shoulderR.rotation.set(0,Math.PI*.5,0,"XZY"),l.elbowR.rotation.set(0,0,0),l.wristR.rotation.set(0,0,0),l.hipL.rotation.set(0,0,0),l.kneeL.rotation.set(0,0,0),zn.copy(l.pelvis.quaternion).invert(),l.ankleL.quaternion.copy(zn),l.hipR.rotation.set(0,0,0),l.kneeR.rotation.set(0,0,0),l.ankleR.quaternion.copy(zn);const h=.5+.5*Math.sin(e*2.6);Fn(s,h,h,.35),ir(s,r);return}if(a){ed(s,a,e,i,!0,!1,1);const l=.5+.5*Math.sin(e*3);Fn(s,l,l,.28),ir(s,r);return}if(n&&n.bank1.size>0){const l={akira:[2,138],"akira-2p":[2,138],pai:[2,128],lau:[1,217],wolf:[1,211],jeffry:[1,227],kage:[1,232],sarah:[1,212],jacky:[1,212],dural:[1,18]};let h;if(t==="stance"){const u=l[s.def.id];u&&(h=u[0]===2?n.bank2.get(u[1]):n.bank1.get(u[1]))}if(!h){const u=t==="punch"?te.p1:t==="kick"?te.k:t==="guard"?te.guardHigh:te.idle;h=n.bank1.get(u)??n.bank1.get(te.idle)}if(h){ed(s,h,e,i,!0,!1,1);const u=.5+.5*Math.sin(e*3.2);if(t==="punch"){const d=e*30%h.frameCount/h.frameCount,p=d>.12&&d<.72?0:o;Fn(s,p,p,.45)}else if(t==="kick")Fn(s,.95,.95,.35);else if(t==="guard")Fn(s,.15,.15,.3);else{const d=Math.max(.05,Math.min(1,o+(u-.5)*.35));Fn(s,d,d,.24)}ir(s,r);return}}}const hs=[{id:"vf1-arcade",name:"VF1 Classic Arcade",description:"Model 1 風クラシック配色（肌・道着・帯・リング識別）",colors:[14205854,15251606,15921909,3107012,2369588,13187122,14198330,3967832,8162464,12099706,7243161,13088924,10729417,9402978,5139338,16777215],ambient:.28,diffuse:.82,specularBoost:.25},{id:"akira-1p",name:"Akira 1P (白道着)",description:"結城晶 1P カラー（白道着・黒帯・赤鉢巻）",colors:[14075816,15711894,16053752,2839976,1908260,13904940,15055170,3826841,15790322,12956307,9082278,14470064,10794440,8942684,3426654,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"akira-2p",name:"Akira 2P (青道着)",description:"2P ミラー対戦カラー（青道着・白帯）",colors:[13028822,15711894,2775224,1718650,2040362,15050026,15921909,4029020,3171272,10070200,7109776,12109010,9083824,6846086,2507896,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"dural-chrome",name:"Dural (金属鏡面)",description:"デュラル風シルバー・高コントラスト金属シェーディング",colors:[12109008,13161696,14476524,10135736,8161946,15002868,11057352,8951976,13688040,9741492,7899288,11583696,10267320,8425116,6846600,16777215],ambient:.22,diffuse:.9,specularBoost:.65},{id:"material-debug",name:"Material Slot ID Debug",description:"link[20:17] マテリアルスロット番号をビビッド色で可視化",colors:[9741240,3718648,16020150,4906624,16498468,16281969,10980346,3003583,16486972,15235577,8490232,3462041,16436245,16478597,6333946,16777215],ambient:.32,diffuse:.78,specularBoost:.15}],id={type:"change"},Rl={type:"start"},gh={type:"end"},Fa=new kl,nd=new xn,Cv=Math.cos(70*Nu.DEG2RAD),Ie=new D,di=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ao=1e-6;class Iv extends yp{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Re,this._lastTargetPosition=new D,this._quat=new Re().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new uc,this._sphericalDelta=new uc,this._scale=1,this._panOffset=new D,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new D,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dv.bind(this),this._onPointerDown=Lv.bind(this),this._onPointerUp=Fv.bind(this),this._onContextMenu=Hv.bind(this),this._onMouseWheel=Ov.bind(this),this._onKeyDown=Nv.bind(this),this._onTouchStart=Gv.bind(this),this._onTouchMove=zv.bind(this),this._onMouseDown=Bv.bind(this),this._onMouseMove=Uv.bind(this),this._interceptControlDown=Vv.bind(this),this._interceptControlUp=Kv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(id),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=di:i>Math.PI&&(i-=di),n<-Math.PI?n+=di:n>Math.PI&&(n-=di),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Ie.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const h=new D(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),r=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Fa.origin.copy(this.object.position),Fa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fa.direction))<Cv?this.object.lookAt(this.target):(nd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fa.intersectPlane(nd,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>ao||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ao||this._lastTargetPosition.distanceToSquared(this.target)>ao?(this.dispatchEvent(id),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?di/60*this.autoRotateSpeed*t:di/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;Ie.copy(n).sub(this.target);let a=Ie.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=t-i.left,a=e-i.top,r=i.width,o=i.height;this._mouse.x=n/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(di*this._rotateDelta.x/e.clientHeight),this._rotateUp(di*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(n,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(di*this._rotateDelta.x/e.clientHeight),this._rotateUp(di*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Lv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Dv(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Fv(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gh),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Bv(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=fe.DOLLY;break;case _s.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=fe.ROTATE}break;case _s.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Rl)}function Uv(s){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Ov(s){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(s.preventDefault(),this.dispatchEvent(Rl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(gh))}function Nv(s){this.enabled!==!1&&this._handleKeyDown(s)}function Gv(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=fe.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=fe.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Rl)}function zv(s){switch(this._trackPointer(s),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=fe.NONE}}function Hv(s){this.enabled!==!1&&s.preventDefault()}function Vv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Kv(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ro(){return new Yi({uniforms:{uLightDir:{value:new D(.45,.78,.43).normalize()},uAmbient:{value:.28},uDiffuse:{value:.82},uSpecularBoost:{value:.25},uMode:{value:0}},vertexShader:`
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
    `,side:Gi})}function sd(){return new Yi({uniforms:{uLightDir:{value:new D(.45,.78,.43).normalize()},uPlaneY:{value:.014},uOuterPlaneY:{value:-.501},uShadowAlpha:{value:.38},uRingHalf:{value:999},uDualPlane:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:_i})}const qe={p1:{id:"p1",label:"Jab (P)",startup:7,active:4,recovery:11,damage:10,hitLevel:"high",knockback:.85,blockPush:.9,launchY:0,hitstun:20,blockstun:11,hitstop:2,activeLimb:"wristL",reachOffset:.12,hitRadius:.17,lungeSpeed:.65,chainWindowStart:4,nextChainP:"p2",nextChainK:"pk"},p2:{id:"p2",label:"Straight (P-P)",startup:7,active:5,recovery:13,damage:12,hitLevel:"high",knockback:1,blockPush:1.1,launchY:0,hitstun:22,blockstun:12,hitstop:2,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:2.8,chainWindowStart:4,nextChainP:"p3",nextChainK:"ppk"},p3:{id:"p3",label:"Palm Finisher (P-P-P)",startup:9,active:5,recovery:18,damage:17,hitLevel:"mid",knockback:2.6,blockPush:1.8,launchY:2.6,hitstun:22,blockstun:13,hitstop:6,activeLimb:"wristL",reachOffset:.15,hitRadius:.2,lungeSpeed:3.8,chainWindowStart:5,nextChainK:"pppk",sfxHeavy:!0},pppk:{id:"pppk",label:"4-Hit Combo Kick (P-P-P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleL",reachOffset:.18,hitRadius:.25,lungeSpeed:1.8,sfxHeavy:!0},pppkLow:{id:"pppkLow",label:"4-Hit Low Sweep (P-P-P-↓+K)",startup:11,active:6,recovery:22,damage:22,hitLevel:"low",knockback:2.1,blockPush:1.8,launchY:2.6,hitstun:28,blockstun:15,hitstop:7,activeLimb:"ankleR",reachOffset:.17,hitRadius:.18,lungeSpeed:2.2,isSweep:!0,sfxHeavy:!0},ppbp:{id:"ppbp",label:"Beat Backfist (P-P-←+P)",startup:9,active:5,recovery:16,damage:16,hitLevel:"high",knockback:1.5,blockPush:1.4,launchY:0,hitstun:24,blockstun:13,hitstop:4,activeLimb:"wristR",reachOffset:.13,hitRadius:.16,lungeSpeed:2.6,chainWindowStart:4,nextChainK:"ppbpK",sfxHeavy:!0},ppbpK:{id:"ppbpK",label:"Beat Spin Kick (P-P-←+P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"high",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},pk:{id:"pk",label:"Snap Kick (P-K)",startup:9,active:5,recovery:16,damage:17,hitLevel:"high",knockback:3.4,blockPush:2,launchY:0,hitstun:21,blockstun:13,hitstop:5,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:2.2,chainWindowStart:6,nextChainK:"kk",sfxHeavy:!0},ppk:{id:"ppk",label:"Roundhouse (P-P-K)",startup:10,active:5,recovery:19,damage:22,hitLevel:"high",knockback:3.4,blockPush:2.2,launchY:3.5,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.15,hitRadius:.18,lungeSpeed:2.5,sfxHeavy:!0},fp:{id:"fp",label:"Mid Elbow (→+P)",startup:10,active:5,recovery:16,damage:20,hitLevel:"mid",knockback:2.8,blockPush:1.9,launchY:2.4,hitstun:22,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.4,sfxHeavy:!0},bp:{id:"bp",label:"Signature Strike (←+P)",startup:11,active:5,recovery:18,damage:25,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.6,hitstun:26,blockstun:15,hitstop:8,activeLimb:"torso",reachOffset:.16,hitRadius:.2,lungeSpeed:3.8,sfxHeavy:!0},dashP:{id:"dashP",label:"Lunge Special (→→+P)",startup:10,active:6,recovery:18,damage:26,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.9,hitstun:26,blockstun:14,hitstop:8,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:4.2,sfxHeavy:!0},dfP:{id:"dfP",label:"Diagonal Strike (↘+P)",startup:10,active:5,recovery:16,damage:21,hitLevel:"mid",knockback:3.1,blockPush:2,launchY:3.4,hitstun:24,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.2,sfxHeavy:!0},dfK:{id:"dfK",label:"Diagonal Kick (↘+K)",startup:10,active:6,recovery:19,damage:20,hitLevel:"low",knockback:2.4,blockPush:1.8,launchY:2.8,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,isSweep:!0,sfxHeavy:!0},dashK:{id:"dashK",label:"Dash Special Kick (→→+K)",startup:11,active:6,recovery:21,damage:26,hitLevel:"mid",knockback:4.2,blockPush:2.4,launchY:4.4,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:4,sfxHeavy:!0},cp:{id:"cp",label:"Low Punch (↓+P)",startup:8,active:4,recovery:11,damage:9,hitLevel:"low",knockback:1.4,blockPush:1,launchY:0,hitstun:14,blockstun:9,hitstop:4,activeLimb:"wristL",reachOffset:.11,hitRadius:.15,lungeSpeed:.45},k:{id:"k",label:"High Side Kick (K)",startup:10,active:5,recovery:17,damage:19,hitLevel:"high",knockback:3.6,blockPush:2.1,launchY:0,hitstun:21,blockstun:13,hitstop:6,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:.9,chainWindowStart:5,nextChainK:"kk",sfxHeavy:!0},kk:{id:"kk",label:"Double Kick (K-K)",startup:10,active:5,recovery:19,damage:23,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:25,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,sfxHeavy:!0},fk:{id:"fk",label:"Launching Knee (→+K)",startup:11,active:5,recovery:19,damage:21,hitLevel:"mid",knockback:1.9,blockPush:1.8,launchY:6.6,hitstun:30,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.14,hitRadius:.18,lungeSpeed:3,sfxHeavy:!0},bk:{id:"bk",label:"Signature Kick (←+K)",startup:11,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:4.1,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},ck:{id:"ck",label:"Low Sweep (↓+K)",startup:11,active:5,recovery:21,damage:18,hitLevel:"low",knockback:1.9,blockPush:1.6,launchY:2.6,hitstun:28,blockstun:15,hitstop:6,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2,isSweep:!0,sfxHeavy:!0},sigPK:{id:"sigPK",label:"Special Strike (P+K)",startup:11,active:6,recovery:20,damage:28,hitLevel:"mid",knockback:4.4,blockPush:2.6,launchY:4.3,hitstun:30,blockstun:15,hitstop:9,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:3.4,sfxHeavy:!0},sigKG:{id:"sigKG",label:"Special Kick (K+G)",startup:12,active:6,recovery:21,damage:27,hitLevel:"high",knockback:4.5,blockPush:2.5,launchY:4.6,hitstun:30,blockstun:15,hitstop:9,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:3,sfxHeavy:!0},jp:{id:"jp",label:"Jump Punch",startup:6,active:12,recovery:10,damage:15,hitLevel:"mid",knockback:2.4,blockPush:1.6,launchY:0,hitstun:18,blockstun:12,hitstop:5,activeLimb:"wristR",reachOffset:.12,hitRadius:.17,lungeSpeed:0,isAir:!0},jk:{id:"jk",label:"Flying Kick",startup:20,active:6,recovery:44,damage:30,hitLevel:"mid",knockback:3.4,blockPush:2.8,launchY:3,hitstun:24,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:0,isAir:!0,sfxHeavy:!0},throw:{id:"throw",label:"Shoulder Throw (P+G)",startup:4,active:5,recovery:15,damage:34,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.14,hitRadius:.25,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwF:{id:"throwF",label:"Forward Command Throw (→+P+G)",startup:4,active:5,recovery:15,damage:40,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwB:{id:"throwB",label:"Back Command Throw (←+P+G)",startup:4,active:5,recovery:15,damage:42,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwBF:{id:"throwBF",label:"Special Command Throw (←→+P+G)",startup:4,active:6,recovery:16,damage:52,hitLevel:"throw",knockback:9,blockPush:0,launchY:5.8,hitstun:40,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.16,hitRadius:.27,lungeSpeed:.7,isThrow:!0,sfxHeavy:!0},pounce:{id:"pounce",label:"Pouncing Down Attack (↑+P)",startup:34,active:28,recovery:14,damage:24,hitLevel:"down",knockback:1.5,blockPush:0,launchY:0,hitstun:18,blockstun:0,hitstop:8,activeLimb:"wristR",reachOffset:.22,hitRadius:.65,lungeSpeed:0,hitsDowned:!0,isPounce:!0,sfxHeavy:!0},lowDown:{id:"lowDown",label:"Ground Down Strike (↓+P)",startup:8,active:6,recovery:14,damage:15,hitLevel:"down",knockback:1,blockPush:0,launchY:0,hitstun:14,blockstun:0,hitstop:6,activeLimb:"wristL",reachOffset:.28,hitRadius:.62,lungeSpeed:2,hitsDowned:!0,sfxHeavy:!0},lowKG:{id:"lowKG",label:"レッグスライサー Leg Slicer (↓+K+G)",startup:18,active:6,recovery:36,damage:26,hitLevel:"low",knockback:2.2,blockPush:1.8,launchY:2,hitstun:26,blockstun:16,hitstop:7,activeLimb:"ankleR",reachOffset:.22,hitRadius:.22,lungeSpeed:2.4,isSweep:!0,sfxHeavy:!0},somersault:{id:"somersault",label:"サマーソルトキック Somersault (↖+K)",startup:10,active:8,recovery:22,damage:26,hitLevel:"mid",knockback:3.4,blockPush:2.2,launchY:4.5,hitstun:30,blockstun:14,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.2,lungeSpeed:1.4,sfxHeavy:!0}},fr={akira:{bp:"鉄山靠 Tetsuzanko (←+P / ←→→+P+K)",bk:"連環腿 Renkantai (←+K)",dfP:"猛虎硬爬山 Mouko Kouhazan (↘+P / ↓→+P)",dfK:"側腿 Sokutai (↘+K)",dashP:"上歩頂肘 / 裡門頂肘 (→→+P)",dashK:"躍歩飛び蹴り Yakuho Kick (→→+K)",sigPK:"崩撃雲身双虎掌 Soukosho (P+K)",sigKG:"提膝弾腿 Teishitsu Dantai (K+G)",pppk:"八極連撃 (P-P-P-K)",throwLabel:"倒身捜腿 Toushin Soutai (→+P+G)",pounce:"震脚2連追い討ち (↑+P)"},pai:{bp:"燕青裏掌 Ensei Back Palm (←+P)",bk:"高蹴腿 High Crescent Kick (←+K)",dfP:"燕青崩拳 Ensei Upper (↘+P)",dfK:"旋裁腿 Low Spin Sweep (↘+K)",dashP:"翻身掌 Hanshinsho (→→+P)",dashK:"旋風脚 Senpukyaku (→→+K)",sigPK:"燕青連脚 Ensei Spin Kick (P+K)",sigKG:"燕青脚 Ensei Rising Kick (K+G)",lowKG:"旋裁腿 Low Spin Sweep (↓+K+G)",pppk:"燕青拳四連撃 (P-P-P-K)",throwLabel:"背負い投げ (P+G)",pounce:"燕青追い討ち (↑+P)"},lau:{bp:"斜上掌 Shajousho (←+P)",bk:"虎燕旋風脚 Spin Kick (←+K)",dfP:"虎砲 Kohou Upper Palm (↘+P)",dfK:"地掃腿 Low Spin Sweep (↘+K)",dashP:"虎燕突き Koen Thrust (→→+P)",dashK:"虎燕飛び蹴り Koen Jump Kick (→→+K)",sigPK:"虎燕連脚 Koen Spin Kick (P+K)",sigKG:"虎燕脚 Koen Crescent (K+G)",lowKG:"地掃腿 Low Spin Sweep (↓+K+G)",pppk:"虎燕四連撃 (P-P-P-K)",throwLabel:"虎燕投げ (P+G)",pounce:"虎燕追い討ち (↑+P)"},wolf:{bp:"ショートラリアット Lariat (←+P)",bk:"ローリングソバット Sobat (←+K)",dfP:"ボディブロー / アッパー (↘+P)",dfK:"ローニー / ミドルキック (↘+K)",dashP:"ボディプレス Body Press (→→+P)",dashK:"ドロップキック Dropkick (→→+K)",sigPK:"トマホークチョップ Chop (P+K)",sigKG:"フライングニールキック (K+G)",pppk:"パワーコンビネーション (P-P-P-K)",throwLabel:"ボディスラム / スープレックス (P+G)",pounce:"エルボードロップ追い討ち (↑+P)"},jeffry:{bp:"ハンマーパンチ Hammer (←+P)",bk:"ヒールキック Heel Kick (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"トーキック Toe Kick (↘+K)",dashP:"ヘッドバット Headbutt (→→+P)",dashK:"ヒップアタック / 飛び蹴り (→→+K)",sigPK:"ダブルハンマー Double (P+K)",sigKG:"ケンカキック Power Kick (K+G)",pppk:"パンクラチオン連撃 (P-P-P-K)",throwLabel:"バックドロップ / スープレックス (P+G)",pounce:"ボディスタンプ追い討ち (↑+P)"},kage:{bp:"霞掌打 / 裏拳 Uraken (←+P)",bk:"弧月蹴り Kogetsu Kick (←+K)",dfP:"水月掌 Suigetsu Palm (↘+P)",dfK:"影すくい Low Spin Sweep (↘+K)",dashP:"影滑り・前転突進 Roll (→→+P)",dashK:"龍尾閃 Dragon Roll Kick (→→+K)",sigPK:"葉隠疾風連撃 Shippu (P+K)",sigKG:"踵落とし Heel Drop (K+G)",lowKG:"弧月蹴り Kogetsu Kick (↓+K+G)",pppk:"葉隠四連撃 (P-P-P-K)",throwLabel:"肩車 / 葉隠投げ (P+G)",pounce:"忍法追い討ち (↑+P)"},sarah:{bp:"スピンバックナックル Backfist (←+P)",bk:"スピンハイキック Spin High Kick (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"ジャックナイフキック Jackknife (↘+K)",dashP:"ライジングエルボー Elbow (→→+P)",dashK:"ダッシュニー / フライングキック (→→+K)",sigPK:"ハイステップキック Step High Kick (P+K)",sigKG:"スピンサイドキック Spin Side (K+G)",lowKG:"レッグスライサー Leg Slicer (↓+K+G)",pppk:"マーシャル四連撃 (P-P-P-K)",throwLabel:"ネックブリーカー (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},jacky:{bp:"スピンバックナックル (←+P)",bk:"スピンヒールキック Spin (←+K)",dfP:"ライトニングアッパー (↘+P)",dfK:"サイドキック Side Kick (↘+K)",dashP:"ビートバックナックル Backfist (→→+P)",dashK:"ハイスピンキック Spin (→→+K)",sigPK:"ライトニングキック (P+K)",sigKG:"スピンサイドキック (K+G)",lowKG:"レッグスライサー Leg Slicer (↓+K+G)",pppk:"截拳道四連撃 (P-P-P-K)",throwLabel:"ブレーンバスター (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},dural:{bp:"クローム斜上掌 Chrome Bash (←+P)",bk:"クローム連環腿 Spin Kick (←+K)",dfP:"クローム猛虎硬爬山 (↘+P)",dfK:"クローム影すくい Sweep (↘+K)",dashP:"クロームボディプレス (→→+P)",dashK:"クローム旋風脚 High Spin (→→+K)",sigPK:"クローム鉄山靠 Tetsuzanko (P+K)",sigKG:"クロームスピンキック (K+G)",pppk:"デュラル四連撃 (P-P-P-K)",throwLabel:"クロームスープレックス (P+G)",pounce:"クローム追い討ち (↑+P)"}},_r={akira:{throwB:{label:"伏虎・獅撲 Fukuho (←+P+G)",cmd:"← + P+G"},throwBF:{label:"龍尾推・大纏投げ Ryuubi (←→+P+G)",cmd:"← → + P+G"}},pai:{throwF:{label:"旋風投げ Senpu Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"燕青返し Ensei Return (←+P+G)",cmd:"← + P+G"},throwBF:{label:"燕青大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},lau:{throwB:{label:"虎燕巴投げ Koen Tomoe (←+P+G)",cmd:"← + P+G"},throwBF:{label:"虎燕大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},wolf:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"ダブルアームスープレックス (←+P+G)",cmd:"← + P+G"},throwBF:{label:"ジャイアントスイング Giant Swing (←→+P+G / ←↙↓↘→+P)",cmd:"←→+P+G / ←↙↓↘→+P"}},jeffry:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"バックブリーカー Backbreaker (←+P+G)",cmd:"← + P+G"},throwBF:{label:"スプラッシュマウンテン Splash Mountain (←→+P+G)",cmd:"← → + P+G"}},kage:{throwF:{label:"巴投げ Tomoe Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"十尺投げ Tenfoot Toss (←+P+G)",cmd:"← + P+G"},throwBF:{label:"葉隠返し Hagakure Throw (←→+P+G)",cmd:"← → + P+G"}},sarah:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},jacky:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},dural:{throwF:{label:"クロームスプラッシュマウンテン (→+P+G)",cmd:"→ + P+G"},throwB:{label:"クローム巴投げ (←+P+G)",cmd:"← + P+G"},throwBF:{label:"クロームジャイアントスイング (←→+P+G)",cmd:"← → + P+G"}}};function Hs(s,t){var i;const e=s.replace(/-2p$/,"").startsWith("akira")?"akira":s.replace(/-2p$/,"");return!!((i=_r[e])!=null&&i[t])}function vh(s,t){var a;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e;if(t==="throwF"||t==="throwB"||t==="throwBF"){const r=(a=_r[i])==null?void 0:a[t];if(r)return r.label}const n=fr[i];if(n){if(t==="bp")return n.bp;if(t==="bk")return n.bk;if(t==="dfP")return n.dfP;if(t==="dfK")return n.dfK;if(t==="dashP")return n.dashP;if(t==="dashK")return n.dashK;if(t==="sigPK")return n.sigPK;if(t==="sigKG")return n.sigKG;if(t==="lowKG"&&n.lowKG)return n.lowKG;if(t==="pppk")return n.pppk;if(t==="throw")return n.throwLabel;if(t==="pounce")return n.pounce}return qe[t].label}function us(s,t,e,i){const n=s.replace(/-2p$/,""),a=n.startsWith("akira")?"akira":n;if(t==="p1")return e==="p"?"p2":"pk";if(t==="p2")return a==="akira"?null:e==="p"?a==="jacky"&&i.back?"ppbp":"p3":a==="wolf"||a==="jeffry"?null:"ppk";if(t==="p3"){if(e==="k"){if(a==="sarah"&&(i.up||i.back))return"somersault";if(a==="pai"||a==="lau"||a==="sarah"||a==="dural")return i.down?"pppkLow":"pppk";if(a==="kage")return"pppk"}return null}return t==="ppbp"?e==="k"&&a==="jacky"?"ppbpK":null:t==="k"?a==="sarah"?e==="p"?"kk":null:e==="k"&&a==="jacky"?"kk":null:t==="fp"&&e==="k"&&a==="sarah"?"pk":null}const ad={akira:"P-P (八門開打) · P-K",pai:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",lau:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",jacky:"P-P-P · P-P-K · P-P-←+P-K · P-K · K-K",sarah:"P-P-P-K · P-P-P-←+K (コンボサマー) · P-P-P-↓+K · P-P-K · P-K · K-P · →+P-K",kage:"P-P-P-K · P-P-K · P-K",wolf:"P-P-P (3連打) · P-K",jeffry:"P-P-P (3連打) · P-K",dural:"P-P-P-K · P-P-K · P-K"};function ll(s){var i;const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return!!((i=fr[e])!=null&&i.lowKG)}function Cl(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return e==="akira"||e==="pai"||e==="dural"}function mr(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return e==="sarah"||e==="pai"||e==="jacky"||e==="kage"||e==="dural"}function Wv(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t,i=fr[e]??fr.akira,n=ad[e]??ad.akira,a=[["Move / Jump","A D W S (or ← → ↑ ↓) · Double-tap Dash"],["ROM Combos",n],["↘ + P",i.dfP],["↘ + K",i.dfK],["← + P",i.bp],["← + K",i.bk],["→→ + P",i.dashP],["→→ + K",i.dashK],["P + K (or I)",i.sigPK],["K + G (or O)",i.sigKG]];i.lowKG&&a.push(["↓ + K + G",i.lowKG]),mr(e)&&a.push(["↖ + K (後上+K)","サマーソルトキック Somersault Kick"]),a.push([Cl(e)?"↑+P / ↓+P":"↑ + P",`ダウン攻撃: ${i.pounce} (相手ダウン中)`],e==="akira"?["→ + P+G","倒身捜腿 (コマンド投げ・P+G単体投げなし)"]:["P + G (or U)",i.throwLabel]);const r=_r[e];if(r)for(const o of["throwF","throwB","throwBF"]){const l=r[o];l&&a.push([l.cmd,l.label])}return a}function bh(s){return s.startup+s.active+s.recovery}const Yv={akira:{p1:[12,4,6,6],p2:[15,4,7,0],pk:[23,7,10,0],k:[25,7,11,0],fk:[25,7,11,0],bp:[30,8,16,0],bk:[43,5,13,0],dfP:[21,5,10,0],dfK:[28,5,10,0],dashP:[18,5,11,0],dashK:[35,5,14,0],sigPK:[16,3,8,0],sigKG:[28,6,12,0],lowDown:[25,8,17,0],pounce:[36,22,23,0]},pai:{p1:[15,3,6,6],p2:[18,3,6,7],p3:[15,4,7,7],pk:[30,7,11,0],ppk:[28,7,11,0],pppk:[37,8,14,0],pppkLow:[38,8,12,0],bp:[20,4,9,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[34,9,14,0],dashP:[40,14,23,0],dashK:[35,9,14,0],sigPK:[33,8,13,0],sigKG:[30,6,11,0],k:[24,7,10,0],fk:[24,7,10,0],lowDown:[25,9,13,0],pounce:[41,19,21,0],somersault:[30,4,12,0]},lau:{p1:[16,4,6,6],p2:[19,3,7,7],p3:[20,5,8,8],pk:[30,7,11,0],ppk:[30,7,11,0],pppk:[38,9,15,0],pppkLow:[38,8,12,0],bp:[25,6,11,0],bk:[36,10,15,0],dfP:[25,5,10,0],dfK:[36,10,15,0],dashP:[24,5,11,0],dashK:[25,9,15,0],sigPK:[40,14,23,0],sigKG:[30,6,11,0],k:[25,7,11,0],fk:[25,7,11,0],pounce:[35,19,25,0]},jacky:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,3,7,0],ppbp:[20,5,8,8],ppbpK:[30,7,11,0],pk:[28,7,10,0],ppk:[28,7,11,0],bp:[24,6,11,0],bk:[25,8,13,0],dfP:[24,5,11,0],dfK:[30,7,11,0],dashP:[20,5,10,0],dashK:[36,10,15,0],sigPK:[28,6,11,0],sigKG:[27,8,13,0],k:[24,7,10,9],fk:[35,8,11,0],kk:[32,9,14,0],pounce:[43,19,20,0],somersault:[30,4,12,0]},sarah:{p1:[11,3,5,5],p2:[15,4,6,6],p3:[16,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[40,5,12,0],pppkLow:[38,11,18,0],bp:[24,6,11,0],bk:[28,6,9,0],dfP:[24,6,10,0],dfK:[25,6,10,0],lowKG:[30,9,12,0],dashP:[20,6,9,0],dashK:[34,7,11,0],sigPK:[24,7,10,0],sigKG:[27,10,13,0],k:[24,6,9,8],fp:[20,6,8,7],fk:[35,8,11,0],kk:[21,2,11,0],pounce:[43,19,20,0],somersault:[30,4,12,0]},kage:{p1:[11,3,5,5],p2:[14,3,6,6],p3:[15,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],bp:[40,12,20,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[39,11,17,0],dashP:[23,4,11,0],dashK:[60,10,18,0],sigPK:[58,9,18,0],sigKG:[40,5,13,0],k:[24,6,10,0],fk:[24,6,10,0],pounce:[45,25,26,0],somersault:[30,6,13,0]},wolf:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[35,6,14,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[44,12,22,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[29,7,12,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[37,18,19,0]},jeffry:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[25,6,11,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[23,4,11,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[27,8,13,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[56,15,16,0]},dural:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,4,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],pppkLow:[35,9,14,0],bp:[25,6,11,0],bk:[43,5,13,0],dfP:[21,5,10,0],dfK:[39,11,17,0],dashP:[44,12,22,0],dashK:[35,9,14,0],sigPK:[30,8,16,0],sigKG:[27,8,13,0],k:[25,7,11,0],fk:[35,8,11,0],lowDown:[25,9,13,0],pounce:[65,25,26,0],somersault:[30,4,12,0]}};function Bn(s,t){var r;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e,n=(r=Yv[i])==null?void 0:r[t];if(n){const[o,l,h,u]=n,d=Math.max(4,l*2),p=Math.max(d+4,(h+1)*2),c=Math.max(p+6,o*2),m=u>0?Math.max(d+2,u*2):p;return{startup60:d,activeEnd60:p,total60:c,chain60:m}}const a=qe[t];return{startup60:a.startup,activeEnd60:a.startup+a.active,total60:bh(a),chain60:a.startup+a.active}}const hi=new Float32Array(si),rd={akira:{idle:{bank:2,id:138},walkFwd:{bank:2,id:546},walkBack:{bank:1,id:32},p1:{bank:2,id:166},p1Far:{bank:2,id:167},p2:{bank:2,id:169},p3:{bank:2,id:168},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:2,id:206},ppk:{bank:1,id:5},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:4},bk:{bank:2,id:454},dfP:{bank:2,id:1},dfK:{bank:1,id:52},dashP:{bank:1,id:240},dashK:{bank:1,id:57},sigPK:{bank:2,id:168},sigKG:{bank:1,id:86},pppk:{bank:1,id:57},kk:{bank:1,id:3},throwAtk:{bank:2,id:572},throwDef:{bank:2,id:573},throwMeta:{total30:32,slam30:16,atkEnd:[.21,-.02],defEnd:[-.25,.85],defEndKdYawOffset:-1.222,atkEndsGrounded:!1,damage:50},cmdThrows:{throwB:{atk:{bank:2,id:243},def:{bank:2,id:244},meta:{total30:47,slam30:33,atkEnd:[.1,.33],defEnd:[-1.48,1.62],defEndKdYawOffset:-2.279,atkEndsGrounded:!1,damage:30}},throwBF:{atk:{bank:2,id:178},def:{bank:2,id:179},meta:{total30:55,slam30:33,atkEnd:[0,.21],defEnd:[0,-2.54],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:50}}},pounce:{bank:2,id:196},lowDown:{bank:2,id:503},victoryA:{bank:1,id:90},victoryB:{bank:2,id:56}},pai:{idle:{bank:2,id:128},walkFwd:{bank:2,id:473},walkBack:{bank:1,id:32},p1:{bank:2,id:329},p1Far:{bank:2,id:330},p2:{bank:2,id:332},p3:{bank:2,id:336},pk:{bank:2,id:64},k:{bank:2,id:375},fk:{bank:2,id:378},fp:{bank:2,id:331},ppk:{bank:2,id:132},cp:{bank:2,id:355},ck:{bank:2,id:374},bp:{bank:2,id:331},bk:{bank:1,id:198},dfP:{bank:2,id:317},dfK:{bank:2,id:524},lowKG:{bank:2,id:524},dashP:{bank:2,id:601},dashK:{bank:2,id:523},sigPK:{bank:1,id:8},sigKG:{bank:1,id:193},somersault:{bank:2,id:538},pppk:{bank:2,id:525},pppkLow:{bank:2,id:131},kk:{bank:2,id:376},throwAtk:{bank:2,id:6},throwDef:{bank:2,id:7},throwMeta:{total30:60,slam30:37,atkEnd:[.1,0],defEnd:[-1,.2],defEndKdYawOffset:-.782,atkEndsGrounded:!1,damage:50},cmdThrows:{throwF:{atk:{bank:2,id:42},def:{bank:2,id:43},meta:{total30:47,slam30:34,atkEnd:[-.34,.07],defEnd:[0,1.5],defEndKdYawOffset:-.007,atkEndsGrounded:!0,damage:60}},throwB:{atk:{bank:2,id:570},def:{bank:2,id:571},meta:{total30:39,slam30:20,atkEnd:[-.45,1.21],defEnd:[-.75,1.74],defEndKdYawOffset:-1.939,atkEndsGrounded:!1,damage:50}},throwBF:{atk:{bank:2,id:496},def:{bank:2,id:497},meta:{total30:60,slam30:21,atkEnd:[-.38,4.45],defEnd:[-.38,2.53],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:60}}},pounce:{bank:2,id:246},lowDown:{bank:2,id:595},victoryA:{bank:2,id:60},victoryB:{bank:2,id:109}},lau:{idle:{bank:1,id:217},walkFwd:{bank:2,id:471},walkBack:{bank:1,id:32},p1:{bank:2,id:61},p1Far:{bank:2,id:62},p2:{bank:2,id:80},p3:{bank:2,id:81},pk:{bank:2,id:64},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:2,id:205},ppk:{bank:2,id:391},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:582},dfP:{bank:2,id:230},dfK:{bank:2,id:180},lowKG:{bank:2,id:180},dashP:{bank:2,id:601},dashK:{bank:2,id:587},sigPK:{bank:1,id:8},sigKG:{bank:1,id:193},pppk:{bank:2,id:98},pppkLow:{bank:2,id:131},kk:{bank:1,id:86},throwAtk:{bank:2,id:247},throwDef:{bank:2,id:248},throwMeta:{total30:64,slam30:45,atkEnd:[-.08,.86],defEnd:[-.16,-.41],defEndKdYawOffset:2.586,atkEndsGrounded:!1,damage:40},cmdThrows:{throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:60}},throwBF:{atk:{bank:2,id:19},def:{bank:2,id:20},meta:{total30:83,slam30:50,atkEnd:[1.2,.7],defEnd:[0,.1],defEndKdYawOffset:2.606,atkEndsGrounded:!1,damage:80}}},pounce:{bank:2,id:139},victoryA:{bank:2,id:59},victoryB:{bank:2,id:58}},wolf:{idle:{bank:1,id:211},walkFwd:{bank:2,id:469},walkBack:{bank:1,id:32},p1:{bank:2,id:340},p1Far:{bank:2,id:341},p2:{bank:2,id:343},p3:{bank:2,id:164},pk:{bank:1,id:99},k:{bank:2,id:385},fk:{bank:1,id:57},fp:{bank:2,id:341},ppk:{bank:1,id:103},cp:{bank:2,id:357},ck:{bank:2,id:384},bp:{bank:2,id:446},bk:{bank:2,id:519},dfP:{bank:2,id:164},dfK:{bank:2,id:517},dashP:{bank:2,id:31},dashK:{bank:2,id:144},sigPK:{bank:2,id:342},sigKG:{bank:2,id:386},pppk:{bank:1,id:57},kk:{bank:2,id:388},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:70},cmdThrows:{throwF:{atk:{bank:2,id:145},def:{bank:2,id:146},meta:{total30:90,slam30:57,atkEnd:[0,.26],defEnd:[-.11,1.6],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:50},def:{bank:2,id:51},meta:{total30:92,slam30:58,atkEnd:[0,1.35],defEnd:[0,-.08],defEndKdYawOffset:-3.129,atkEndsGrounded:!1,damage:60}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:227},victoryA:{bank:2,id:54},victoryB:{bank:2,id:53}},jeffry:{idle:{bank:1,id:227},walkFwd:{bank:2,id:489},walkBack:{bank:1,id:229},p1:{bank:2,id:347},p1Far:{bank:2,id:348},p2:{bank:2,id:350},p3:{bank:2,id:418},pk:{bank:1,id:99},k:{bank:2,id:380},fk:{bank:1,id:57},fp:{bank:2,id:348},ppk:{bank:1,id:103},cp:{bank:2,id:358},ck:{bank:2,id:379},bp:{bank:2,id:161},bk:{bank:2,id:519},dfP:{bank:2,id:160},dfK:{bank:2,id:517},dashP:{bank:2,id:433},dashK:{bank:2,id:144},sigPK:{bank:2,id:349},sigKG:{bank:2,id:541},pppk:{bank:1,id:57},kk:{bank:2,id:383},throwAtk:{bank:2,id:48},throwDef:{bank:2,id:49},throwMeta:{total30:89,slam30:58,atkEnd:[0,1.19],defEnd:[0,0],defEndKdYawOffset:1.585,atkEndsGrounded:!0,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:526},def:{bank:2,id:527},meta:{total30:127,slam30:114,atkEnd:[0,.71],defEnd:[2.96,.87],defEndKdYawOffset:-1.562,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:46},def:{bank:2,id:47},meta:{total30:80,slam30:36,atkEnd:[-.72,1.29],defEnd:[.11,.11],defEndKdYawOffset:2.639,atkEndsGrounded:!1,damage:50}},throwBF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:504},victoryA:{bank:2,id:105},victoryB:{bank:2,id:55}},kage:{idle:{bank:1,id:232},walkFwd:{bank:2,id:491},walkBack:{bank:1,id:32},p1:{bank:2,id:318},p1Far:{bank:2,id:319},p2:{bank:2,id:321},p3:{bank:2,id:325},pk:{bank:1,id:99},k:{bank:2,id:365},fk:{bank:2,id:368},fp:{bank:2,id:203},ppk:{bank:1,id:103},cp:{bank:2,id:356},ck:{bank:2,id:364},bp:{bank:2,id:320},bk:{bank:2,id:580},dfP:{bank:2,id:317},dfK:{bank:2,id:276},lowKG:{bank:2,id:580},dashP:{bank:2,id:393},dashK:{bank:2,id:270},sigPK:{bank:2,id:506},sigKG:{bank:2,id:258},somersault:{bank:2,id:528},pppk:{bank:1,id:101},kk:{bank:2,id:276},throwAtk:{bank:1,id:36},throwDef:{bank:1,id:37},throwMeta:{total30:40,slam30:29,atkEnd:[-.11,.96],defEnd:[.55,.49],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:186},def:{bank:2,id:187},meta:{total30:50,slam30:28,atkEnd:[.01,1.23],defEnd:[-.12,2.42],defEndKdYawOffset:-1.016,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:78},def:{bank:2,id:79},meta:{total30:70,slam30:59,atkEnd:[0,1.51],defEnd:[0,-.58],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:40}},throwBF:{atk:{bank:2,id:92},def:{bank:2,id:93},meta:{total30:46,slam30:29,atkEnd:[0,.76],defEnd:[.2,1.83],defEndKdYawOffset:-.776,atkEndsGrounded:!1,damage:50}}},pounce:{bank:2,id:508},victoryA:{bank:2,id:112},victoryB:{bank:2,id:110}},sarah:{idle:{bank:1,id:212},walkFwd:{bank:2,id:485},walkBack:{bank:1,id:214},p1:{bank:2,id:307},p1Far:{bank:2,id:308},p2:{bank:2,id:261},p3:{bank:2,id:262},pk:{bank:1,id:95},k:{bank:2,id:370},fk:{bank:2,id:215},fp:{bank:1,id:56},ppk:{bank:1,id:103},cp:{bank:2,id:354},ck:{bank:2,id:369},bp:{bank:2,id:226},bk:{bank:2,id:39},dfP:{bank:2,id:317},dfK:{bank:2,id:625},lowKG:{bank:2,id:272},dashP:{bank:2,id:309},dashK:{bank:2,id:463},sigPK:{bank:2,id:373},sigKG:{bank:2,id:529},somersault:{bank:2,id:538},pppk:{bank:2,id:266},pppkLow:{bank:2,id:630},kk:{bank:2,id:632},throwAtk:{bank:1,id:237},throwDef:{bank:1,id:238},throwMeta:{total30:57,slam30:26,atkEnd:[-.1,.9],defEnd:[.75,.39],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:50},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:50}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:108},victoryB:{bank:2,id:107}},jacky:{idle:{bank:1,id:212},walkFwd:{bank:2,id:453},walkBack:{bank:1,id:214},p1:{bank:2,id:147},p1Far:{bank:2,id:148},p2:{bank:2,id:150},p3:{bank:2,id:154},pk:{bank:2,id:274},k:{bank:2,id:416},fk:{bank:2,id:213},fp:{bank:2,id:199},ppk:{bank:1,id:103},ppbp:{bank:2,id:199},ppbpK:{bank:2,id:64},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:226},bk:{bank:2,id:628},dfP:{bank:2,id:317},dfK:{bank:2,id:272},lowKG:{bank:2,id:272},dashP:{bank:2,id:199},dashK:{bank:2,id:177},sigPK:{bank:2,id:411},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:2,id:64},kk:{bank:2,id:225},throwAtk:{bank:2,id:33},throwDef:{bank:2,id:34},throwMeta:{total30:80,slam30:61,atkEnd:[-.45,.92],defEnd:[-.63,2],defEndKdYawOffset:.207,atkEndsGrounded:!0,damage:60},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:50}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:57},victoryB:{bank:2,id:111}},dural:{idle:{bank:1,id:18},walkFwd:{bank:1,id:30},walkBack:{bank:1,id:32},p1:{bank:1,id:0},p1Far:{bank:1,id:132},p2:{bank:1,id:59},p3:{bank:1,id:60},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:57},fp:{bank:1,id:56},ppk:{bank:1,id:103},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:454},dfP:{bank:2,id:1},dfK:{bank:2,id:276},dashP:{bank:2,id:31},dashK:{bank:2,id:523},sigPK:{bank:2,id:4},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:1,id:101},pppkLow:{bank:1,id:9},kk:{bank:1,id:3},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:70},cmdThrows:{throwF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:100}},throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:60}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:100}}},pounce:{bank:2,id:197},lowDown:{bank:2,id:595},victoryA:{bank:1,id:90},victoryB:{bank:1,id:90}}};function Dt(s,t){return t.bank===2?s.bank2.get(t.id)??s.bank1.get(te.p3):s.bank1.get(t.id)}function cl(s){if(!s)return"akira";const t=s.replace(/-2p$/,"");return t.startsWith("akira")?"akira":t}function Il(s){const t=cl(s);return rd[t]??rd.akira}function dl(s,t="throw"){var i;const e=Il(s);return t!=="throw"&&((i=e.cmdThrows)!=null&&i[t])?e.cmdThrows[t]:{atk:e.throwAtk,def:e.throwDef,meta:e.throwMeta}}function od(s,t,e,i=!1){const n=Il(t);if(e==="p1")return Dt(s,i?n.p1Far:n.p1);if(e==="p2")return Dt(s,n.p2);if(e==="p3")return Dt(s,n.p3);if(e==="k")return Dt(s,n.k);if(e==="pk")return Dt(s,n.pk);if(e==="fk")return Dt(s,n.fk);if(e==="fp")return Dt(s,n.fp);if(e==="ppk")return Dt(s,n.ppk);if(e==="cp")return Dt(s,n.cp);if(e==="ck")return Dt(s,n.ck);if(e==="bp")return Dt(s,n.bp);if(e==="bk")return Dt(s,n.bk);if(e==="dfP")return Dt(s,n.dfP);if(e==="dfK")return Dt(s,n.dfK);if(e==="dashP")return Dt(s,n.dashP);if(e==="dashK")return Dt(s,n.dashK);if(e==="sigPK")return Dt(s,n.sigPK);if(e==="sigKG")return Dt(s,n.sigKG);if(e==="lowKG")return Dt(s,n.lowKG??n.ck);if(e==="somersault")return Dt(s,n.somersault??n.sigKG);if(e==="pppk")return Dt(s,n.pppk);if(e==="pppkLow")return Dt(s,n.pppkLow??n.pppk);if(e==="ppbp")return Dt(s,n.ppbp??n.p3);if(e==="ppbpK")return Dt(s,n.ppbpK??n.ppk);if(e==="kk")return Dt(s,n.kk);if(e==="lowDown")return Dt(s,n.lowDown??n.cp)}function Xv(s,t){const e=t.bank1,i=Il(s.fighterId);if(s.directRomMotion){const n=s.directRomMotion,a=Dt(t,{bank:n.bank,id:n.id});if(a)return{clip:a,frameFloat:n.loop?n.frameFloat:Math.min(a.frameCount-1,Math.max(0,n.frameFloat)),loop:!!n.loop,useRomY:n.useRomY!==!1}}switch(s.state){case"idle":return{clip:Dt(t,i.idle)??e.get(te.idle),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"walk_fwd":return{clip:Dt(t,i.walkFwd)??e.get(te.walkFwd),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"walk_back":return{clip:Dt(t,i.walkBack)??e.get(te.walkBack),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"dash_fwd":return{clip:e.get(te.dashFwd),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"backstep":{const n=e.get(te.backstep);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"crouch":return{clip:e.get(te.crouch),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"guard_high":{if(s.guardBlockFrames&&s.guardBlockFrames>0&&s.guardBlockClipId){const n=e.get(s.guardBlockClipId)??e.get(te.guardHigh),a=Math.max(1,s.guardBlockTotal??20),r=Math.max(0,a-s.guardBlockFrames);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,r*.5):0,loop:!1,useRomY:!0}}return{clip:e.get(te.guardHigh),frameFloat:0,loop:!1,useRomY:!0}}case"guard_low":{if(s.guardBlockFrames&&s.guardBlockFrames>0&&s.guardBlockClipId){const n=e.get(s.guardBlockClipId)??e.get(te.guardLow),a=Math.max(1,s.guardBlockTotal??20),r=Math.max(0,a-s.guardBlockFrames);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,r*.5):0,loop:!1,useRomY:!0}}return{clip:e.get(te.guardLow),frameFloat:0,loop:!1,useRomY:!0}}case"jump":{const n=e.get(te.jump),a=Math.max(.12,Math.min(.88,.5-s.vy/17.5));return{clip:n,frameFloat:n?a*(n.frameCount-1):0,loop:!1,useRomY:!1}}case"attack":{const n=s.moveId??"p1",a=qe[n];let r;if(n==="p1")r=Dt(t,s.p1IsFar?i.p1Far:i.p1);else if(n==="p2")r=Dt(t,i.p2);else if(n==="p3")r=Dt(t,i.p3);else if(n==="k")r=Dt(t,i.k);else if(n==="pk")r=Dt(t,i.pk);else if(n==="fk")r=Dt(t,i.fk);else if(n==="fp")r=Dt(t,i.fp);else if(n==="ppk")r=Dt(t,i.ppk);else if(n==="cp")r=Dt(t,i.cp);else if(n==="ck")r=Dt(t,i.ck);else if(n==="bp")r=Dt(t,i.bp);else if(n==="bk")r=Dt(t,i.bk);else if(n==="dfP")r=Dt(t,i.dfP);else if(n==="dfK")r=Dt(t,i.dfK);else if(n==="dashP")r=Dt(t,i.dashP);else if(n==="dashK")r=Dt(t,i.dashK);else if(n==="sigPK")r=Dt(t,i.sigPK);else if(n==="sigKG")r=Dt(t,i.sigKG);else if(n==="lowKG")r=Dt(t,i.lowKG??i.ck);else if(n==="somersault")r=Dt(t,i.somersault??i.sigKG);else if(n==="pppk")r=Dt(t,i.pppk);else if(n==="pppkLow")r=Dt(t,i.pppkLow??i.pppk);else if(n==="ppbp")r=Dt(t,i.ppbp??i.p3);else if(n==="ppbpK")r=Dt(t,i.ppbpK??i.ppk);else if(n==="kk")r=Dt(t,i.kk);else if(n==="throw"||n==="throwF"||n==="throwB"||n==="throwBF")r=Dt(t,i.p1)??e.get(te.p1);else if(n==="pounce"){const h=(s.fighterId??"").replace(/-2p$/,"");s.pounceIsHigh&&h==="jeffry"?r=t.bank2.get(85)??Dt(t,i.pounce)??e.get(15):s.pounceIsHigh&&h==="kage"?r=t.bank2.get(197)??Dt(t,i.pounce)??e.get(15):r=Dt(t,i.pounce)??e.get(15)}else if(n==="lowDown")r=Dt(t,i.lowDown??i.cp);else if(n==="jp"){const h=cl(s.fighterId);h==="lau"||h==="pai"?r=t.bank2.get(449)??e.get(123):h==="jacky"||h==="sarah"?r=t.bank2.get(278)??e.get(123):h==="kage"?r=t.bank2.get(268)??e.get(123):r=e.get(123)??e.get(te.jp)}else if(n==="jk"){const h=cl(s.fighterId);s.jumpAttackKind==="short"?h==="lau"?r=t.bank2.get(587):h==="pai"||h==="sarah"||h==="kage"?r=t.bank2.get(516):h==="wolf"||h==="jeffry"?r=t.bank2.get(517):r=e.get(51):s.jumpAttackKind==="shortBack"?h==="sarah"?r=t.bank2.get(612):h==="jacky"?r=t.bank2.get(614):h==="kage"?r=t.bank2.get(617):r=e.get(51):s.jumpAttackKind==="highFwd"?h==="akira"||h==="lau"||h==="jacky"||h==="kage"?r=t.bank2.get(599):h==="wolf"||h==="jeffry"?r=t.bank2.get(144):h==="sarah"?r=t.bank2.get(254):h==="pai"?r=t.bank2.get(125):r=e.get(12):s.jumpAttackKind==="highBack"?r=h==="wolf"||h==="jeffry"?t.bank2.get(521):e.get(15):s.jumpAttackKind==="highMid"?r=e.get(13):s.jumpAttackKind==="highLow"?r=e.get(14):h==="kage"?r=t.bank2.get(481):h==="wolf"||h==="jeffry"?r=t.bank2.get(520):r=e.get(12),r=r??e.get(12)??e.get(te.jk)}r=r??Dt(t,i.p1)??e.get(te.p1);const o=n==="jk"&&s.jumpAttackKind==="highBack"&&s.y<=.05,l=r?Math.min(r.frameCount-1,s.moveFrame*.5):0;return{clip:r,frameFloat:l,loop:!1,useRomY:!a.isAir||o}}case"throw_exec":{const n=s.stateFrame*.5,a=dl(s.fighterId,s.activeThrowSlot??"throw"),r=a.meta.followUpClip;if(r&&n>=r.start30){const l=Dt(t,r.ref),h=Math.min(((l==null?void 0:l.frameCount)??r.dur30)-1,Math.max(0,n-r.start30));return{clip:l,frameFloat:h,loop:!1,useRomY:!0,addRootXZ:r.addOffsetXZ}}return{clip:Dt(t,a.atk),frameFloat:n,loop:!1,useRomY:!0}}case"thrown":{const n=dl(s.throwAttackerId,s.activeThrowSlot??"throw");return{clip:Dt(t,n.def)??e.get(te.knockdown),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}case"hitstun":return{clip:e.get(s.hitstunLow?te.hitLow:te.hitHigh),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0};case"juggle":{const n=e.get(te.juggle),a=Math.min(19,4+s.stateFrame*.55);return{clip:n,frameFloat:n?Math.min(n.frameCount-1,a):0,loop:!1,useRomY:!0}}case"knockdown":case"ko":{if(s.downHitReactFrames&&s.downHitReactFrames>0){const a=26-s.downHitReactFrames;if(a<6){const o=e.get(26)??e.get(te.knockdown);return{clip:o,frameFloat:o?Math.min(o.frameCount-1,27+a*.35):0,loop:!1,useRomY:!0}}const r=e.get(116)??e.get(te.knockdown);return{clip:r,frameFloat:r?Math.min(r.frameCount-1,(a-6)*.25):0,loop:!1,useRomY:!0}}if(s.postThrowDown)return{clip:e.get(116)??e.get(te.knockdown),frameFloat:0,loop:!1,useRomY:!0};const n=e.get(26)??e.get(te.knockdown);return s.airLandBounce?{clip:n,frameFloat:n?Math.min(n.frameCount-1,19+s.stateFrame*.5):0,loop:!1,useRomY:!0}:{clip:n,frameFloat:n?Math.min(n.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"getup":{const n=s.getupKind??"normal",a=n==="midKick"?119:n==="lowKick"?115:n==="rollFwd"?136:n==="rollBack"?128:n==="rollLeft"?93:n==="rollRight"?92:te.getup,r=e.get(a)??e.get(te.getup),o=n==="midKick"||n==="lowKick"?72:n==="rollFwd"?80:n==="rollLeft"||n==="rollRight"?70:60,l=Math.min(1,s.stateFrame/o);return{clip:r,frameFloat:r?l*(r.frameCount-1):0,loop:!1,useRomY:!0}}case"ringout":{if(s.ringoutKind==="fwd"){const a=t.bank2.get(590)??e.get(te.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="back"){const a=e.get(te.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="downFwd"){const a=e.get(83)??e.get(te.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="downBack"){const a=e.get(73)??e.get(te.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.y<=-.46||s.airLandBounce||s.postThrowDown)return{clip:e.get(116)??e.get(te.knockdown),frameFloat:0,loop:!1,useRomY:!0};const n=e.get(26)??e.get(te.juggle);return{clip:n,frameFloat:n?Math.min(18,10+s.stateFrame*.45):0,loop:!1,useRomY:!0}}case"victory":{const n=s.victoryVariant===1?i.victoryB:i.victoryA;return{clip:Dt(t,n)??e.get(90),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}}}function jv(s,t,e){const[i]=s.def.stanceHandOpen??[.6,.6],n=.5+.5*Math.sin(e*3.2);switch(t.state){case"idle":case"walk_fwd":case"walk_back":{const a=Math.max(.05,Math.min(1,i+(n-.5)*.3));return[a,a,.24]}case"dash_fwd":case"backstep":return[.75,.75,.32];case"crouch":return[.35,.35,.25];case"guard_high":case"guard_low":return[.15,.15,.4];case"jump":return[.9,.9,.3];case"attack":{const a=t.moveId??"p1",r=qe[a],o=Math.max(1,bh(r)),l=Math.min(1,t.moveFrame/o),h=l>=.12&&l<=.72;return a==="p3"||a==="fp"||a==="bp"||a==="sigPK"?h?[1,1,.55]:[.15,.15,.35]:a==="p1"||a==="p2"||a==="cp"||a==="jp"||a==="dashP"||a==="pounce"||a==="lowDown"?h?[0,0,.55]:[i,i,.3]:a==="throw"||a==="throwF"||a==="throwB"||a==="throwBF"?l<.65?[1,1,.7]:[.85,.85,.4]:[.95,.95,.4]}case"throw_exec":return[.05,.05,.55];case"thrown":case"hitstun":case"juggle":case"knockdown":case"ringout":case"ko":return[1,1,.5];case"getup":return[.85,.85,.3];case"victory":return[.05,.05,.25]}}function ld(s,t,e,i,n,a=1/60){var y;if(!n||n.bank1.size===0)return;const r=Xv(t,n),o=r.clip??n.bank1.get(te.idle);if(!o)return;ph(o,r.frameFloat,r.loop,hi),r.addRootXZ&&(hi[0]+=r.addRootXZ[0],hi[2]+=r.addRootXZ[1]);const l=t.state==="getup"&&(t.getupKind==="rollFwd"||t.getupKind==="rollBack"||t.getupKind==="rollLeft"||t.getupKind==="rollRight");if(l&&o){const M=o.frameCount;hi[0]-=o.channels[0],hi[2]-=o.channels[2*M]}if(t.state==="juggle"){const M=Math.min(1,t.stateFrame/16);let x=.86*(1-M)+.1*M;if(t.vy<=0&&t.y<.55){const E=Math.max(0,Math.min(1,t.y/.55));x=Math.min(x,.1+E*.24)}hi[1]=x}t.state==="attack"&&t.moveId==="pounce"&&(hi[0]=0,hi[1]=t.y>.05?Math.max(.08,Math.min(1,hi[1])):Math.max(.08,hi[1]),hi[2]=0);const h=t.state==="throw_exec"||t.state==="thrown"||!!((y=t.directRomMotion)!=null&&y.useRomXZ),u=t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"),d=(t.state==="knockdown"||t.state==="ko")&&(!!t.postThrowDown||!!t.airLandBounce)&&t.stateFrame<=2,p=t.state==="attack"&&(t.moveId==="pppkLow"||t.moveId==="dfK"||t.moveId==="pppk"),c=t.state==="knockdown"||t.state==="ko",m=h?t.stateFrame<=1?1:r.addRootXZ?.62:.88:d||p||r.allowNegativeRootY||l&&t.stateFrame<=1?1:c?t.stateFrame<=1?.72:1:t.state==="juggle"?.85:t.state==="attack"?t.moveFrame<=1?.82:.95:t.state==="hitstun"?.65:.36;mh(s,hi,e,i,{applyRootXZ:h||u,applyRootY:r.useRomY,allowNegativeRootY:!!r.allowNegativeRootY,blendAlpha:m,groundFeet:!h&&!u&&!r.allowNegativeRootY&&r.useRomY&&t.state!=="knockdown"&&t.state!=="ko"&&t.state!=="juggle"&&hi[1]>=.35&&(t.state!=="victory"||hi[1]<1.15)});const[v,g,f]=jv(s,t,e);Fn(s,v,g,f),Sv(s,t.state,t.stateFrame,t.victoryVariant??0,a>0?a:1/60),a>0&&ir(s,a)}new D;const en=1048576,qv=8126464,$v=9437184;function Zv(s){const t=Math.round((s&31)/31*255),e=Math.round((s>>5&31)/31*255),i=Math.round((s>>10&31)/31*255);return[t,e,i]}function cd(s,t,e){let i=0,n=0,a=0,r=0;const o=e*t*4;for(let d=0;d<t;d+=4){const p=o+d*4;i+=s[p],n+=s[p+1],a+=s[p+2],r++}if(r===0)return 725538;const l=Math.round(i/r)&255,h=Math.round(n/r)&255,u=Math.round(a/r)&255;return l<<16|h<<8|u}function Qv(s,t){if(!s||s.byteLength<256)return null;const e=new DataView(s.buffer,s.byteOffset,s.byteLength),i=e.getUint32(0,!0);if(i<en+4||i>en+256)return null;const n=Math.floor((i-en)/4);if(t<0||t>=n)return null;const a=e.getUint32(t*4,!0)-en;if(a<0||a+40>s.byteLength)return null;const r=new Uint8Array(262144),o=new Uint16Array(4096);let l=e.getUint32(a,!0)-en,h=0;for(;l>=0&&l+8<=s.byteLength&&h<64;){h++;const x=e.getUint32(l,!0),E=e.getUint32(l+4,!0);if(x===0)break;const T=x-en;if(T>=0&&T+4<=s.byteLength){const S=e.getUint32(T,!0)*32,b=E-qv;b>=0&&b+S<=r.length&&T+4+S<=s.byteLength&&r.set(s.subarray(T+4,T+4+S),b)}l+=8}const u=e.getUint32(a+4,!0)-en;if(u>=0&&u+8<=s.byteLength){const x=e.getUint32(u,!0),E=e.getUint32(u+4,!0),T=x-$v>>1;for(let k=0;k<E;k++){const S=u+8+k*2;if(S+2>s.byteLength)break;const b=T+k;b>=0&&b<o.length&&(o[b]=e.getUint16(S,!0))}}const d=[],p=[];for(let x=0;x<4;x++)d.push(e.getUint32(a+(2+x)*4,!0)-en),p.push(e.getUint32(a+(6+x)*4,!0)-en);const c=d[0]!==p[0],m=c?[...d,...p]:d,v=e.getUint32(m[0]+4,!0),g=e.getUint32(m[0]+8,!0);if(g===0||v===0||g>64||v>64)return null;const f=g*m.length*8,y=v*8,M=new Uint8Array(f*y*4);for(let x=0;x<m.length;x++){const E=m[x];if(E<0||E+12>s.byteLength)continue;const T=e.getUint32(E+4,!0),k=e.getUint32(E+8,!0);for(let S=0;S<T;S++)for(let b=0;b<k;b++){const _=E+12+(S*k+b)*2;if(_+2>s.byteLength)continue;const C=e.getUint16(_,!0),F=C&8191,L=C>>7&255,z=F*32,Y=L*16,U=(x*k+b)*8,V=S*8;for(let H=0;H<8;H++){const at=z+H*4,q=(V+H)*f;for(let Q=0;Q<8;Q++){const ct=r[at+(Q>>1)],_t=(Q&1)===0?ct>>4&15:ct&15,[X,K,et]=Zv(o[Y+_t]),nt=(q+U+Q)*4;M[nt]=X,M[nt+1]=K,M[nt+2]=et,M[nt+3]=255}}}}return{packIndex:t,width:f,height:y,rgba:M,topSkyColor:cd(M,f,1),bottomGroundColor:cd(M,f,y-2),twoLayers:c}}const xh=[{id:"akira",label:"Stage 8: Akira — Dawn (夜明け・チェッカー)",ringIds:[9,10],bgPack:7,bgmSlot:4},{id:"jacky",label:"Stage 1: Jacky — Beach (海岸・石畳)",ringIds:[0,1],bgPack:0,bgmSlot:15},{id:"jeffry",label:"Stage 2: Jeffry — Canyon (峡谷・ヘリポート)",ringIds:[14,15,16],bgPack:1,bgmSlot:3},{id:"sarah",label:"Stage 3: Sarah — City (夜景シティ・ネオン)",ringIds:[11,12,13],bgPack:3,bgmSlot:16},{id:"kage",label:"Stage 4: Kage — Mt. Fuji (富士山・丸石)",ringIds:[6,7,8],bgPack:4,bgmSlot:10},{id:"pai",label:"Stage 5: Pai — Lake (霧の湖畔・木板)",ringIds:[2,3],bgPack:6,bgmSlot:9},{id:"wolf",label:"Stage 6: Wolf — Sunset (夕陽・レンガ)",ringIds:[4,5],bgPack:2,bgmSlot:14},{id:"lau",label:"Stage 7: Lau — Desert (砂漠・石板)",ringIds:[17,18,19],bgPack:5,bgmSlot:5},{id:"dural",label:"Final: Dural — Cyber Dawn (夜明け・ヘリポート)",ringIds:[14,15,16],bgPack:7,bgmSlot:13},{id:"none",label:"No Ring (Grid Only)",ringIds:null,bgPack:-1,bgmSlot:4}],dd=new WeakMap;function Jv(s,t){let e=dd.get(s);return e||(e=new Map,dd.set(s,e)),e.has(t)||e.set(t,Qv(s,t)),e.get(t)??null}function t1(s,t){const e=new ce,i=[],n=[],a=[];if(s==="none")return{group:e,geometries:i,materials:n,textures:a,fogColor:725538};const r=xh.find(p=>p.id===s),o=(r==null?void 0:r.bgPack)??7,l=t!=null&&t.stageBgRom&&o>=0?Jv(t.stageBgRom,o):null;if(l){const{width:p,height:c,rgba:m,topSkyColor:v,bottomGroundColor:g}=l,f=new Uint8Array(m.length),y=p*4;for(let wt=0;wt<c;wt++){const Gt=wt*y,I=(c-1-wt)*y;f.set(m.subarray(Gt,Gt+y),I)}const M=new pp(f,p,c,Ri);M.colorSpace=bi,M.wrapS=sr,M.wrapT=Mn,M.magFilter=Pi,M.minFilter=Pi,M.generateMipmaps=!1,M.needsUpdate=!0,a.push(M);const x=92,T={0:.38,1:.08,2:.08,3:.35,4:.06,5:.05,6:.06,7:.07}[o]??.08,k=c>=320?22:23,S=(k- -.55)/Math.max(.25,1-T),b=k-S,_=(k+b)*.5,C=new El(x,x,S,48,1,!0),F=C.getAttribute("uv");for(let wt=0;wt<F.count;wt++)F.setX(wt,1-F.getX(wt));F.needsUpdate=!0;const L=new sn({map:M,side:$e,depthWrite:!1,fog:!1}),z=new me(C,L);z.position.y=_;const Y={jacky:2.42,jeffry:-1.76,sarah:2.1,kage:.47,pai:-.75,wolf:1.38,lau:1.76,akira:2.45,dural:2.45};z.rotation.y=Y[s]??0,z.frustumCulled=!1,z.renderOrder=-10,z.matrixAutoUpdate=!1,z.updateMatrix(),e.add(z),i.push(C),n.push(L);const U=new vr(x+1,32);U.rotateX(Math.PI*.5);const V=new sn({color:v,side:_i,depthWrite:!1,fog:!1}),H=new me(U,V);H.position.y=k-.1,H.frustumCulled=!1,H.renderOrder=-11,H.matrixAutoUpdate=!1,H.updateMatrix(),e.add(H),i.push(U),n.push(V);const at=-.506,q=new hr(.1,x+.5,48,4);q.rotateX(-Math.PI*.5);const Q=q.getAttribute("position"),ct=new Float32Array(Q.count*3),_t=new ie(g),X=_t.clone().lerp(new ie(2634308),_t.r+_t.g+_t.b<.25?.35:.14),K=X.clone().multiplyScalar(.55),et=new ie;for(let wt=0;wt<Q.count;wt++){const Gt=Q.getX(wt),I=Q.getZ(wt),zt=Math.hypot(Gt,I);if(zt<4.5)et.copy(K);else{const rt=Math.min(1,(zt-4.5)/(x-4.5));et.copy(X).lerp(_t,Math.pow(rt,.7))}ct[wt*3]=et.r,ct[wt*3+1]=et.g,ct[wt*3+2]=et.b}q.setAttribute("color",new Pe(ct,3));const nt=new sn({vertexColors:!0,side:_i,fog:!1}),xt=new me(q,nt);xt.position.y=at,xt.frustumCulled=!1,xt.renderOrder=-6,xt.matrixAutoUpdate=!1,xt.updateMatrix(),e.add(xt),i.push(q),n.push(nt);const At=new hr(4.02,6.2,4,1);At.rotateX(-Math.PI*.5),At.rotateY(Math.PI*.25);const It=new sn({color:X.clone().multiplyScalar(.84),transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),Ot=new me(At,It);return Ot.position.y=at+.002,Ot.frustumCulled=!1,Ot.renderOrder=-5,Ot.matrixAutoUpdate=!1,Ot.updateMatrix(),e.add(Ot),i.push(At),n.push(It),{group:e,geometries:i,materials:n,textures:a,fogColor:g}}const h=new Tl(92,16,10),u=new sn({color:725538,side:$e,depthWrite:!1,fog:!1}),d=new me(h,u);return d.frustumCulled=!1,d.renderOrder=-10,e.add(d),i.push(h),n.push(u),{group:e,geometries:i,materials:n,textures:a,fogColor:725538}}const hd={jacky:{mode:1,pos:[0,3.239,20.363],look:[0,1.239,0]},jeffry:{mode:2,pos:[-4.98,3.239,0],look:[0,1.239,0]},sarah:{mode:1,pos:[0,.139,2.363],look:[0,1.239,0]},kage:{mode:2,pos:[3.73,.239,3.73],look:[0,1.239,0]},pai:{mode:1,pos:[0,19.239,5.363],look:[0,1.239,0]},wolf:{mode:2,pos:[-3.73,.239,3.73],look:[0,1.239,0]},lau:{mode:1,pos:[0,.239,5.363],look:[0,1.239,0]},akira:{mode:2,pos:[4.45,4.239,0],look:[0,1.239,0]},dural:{mode:1,pos:[0,3.239,16.5],look:[0,1.239,0]},none:{mode:1,pos:[0,3.239,14],look:[0,1.239,0]}};class e1{constructor(t){P(this,"container");P(this,"renderer");P(this,"scene");P(this,"camera");P(this,"controls");P(this,"modelGroup");P(this,"orientGroup");P(this,"arenaGroup");P(this,"mainMaterial");P(this,"p2Material");P(this,"stageMaterial");P(this,"shadowMaterial");P(this,"ringOutShadowMaterial");P(this,"wireframeMaterial");P(this,"normalLineMaterial");P(this,"gridHelper");P(this,"activeMesh",null);P(this,"activeWire",null);P(this,"activeShadow",null);P(this,"activeNormals",null);P(this,"currentDecoded",null);P(this,"sceneMode","single");P(this,"p1Rig",null);P(this,"p2Rig",null);P(this,"stageGeometries",[]);P(this,"stageRingHolder",null);P(this,"stageBackdropMaterials",[]);P(this,"stageBackdropTextures",[]);P(this,"stageWireMeshes",[]);P(this,"p1Pose","stance");P(this,"p2Pose","stance");P(this,"animTimeSec",0);P(this,"motionCatalog",null);P(this,"customArenaMotion",null);P(this,"simAccumSec",0);P(this,"combatStepCallback",null);P(this,"latestPlayFrame",null);P(this,"camCurrentPos",new D(.25,1.55,4.55));P(this,"camCurrentLook",new D(0,.92,0));P(this,"camDesiredPos",new D(.25,1.55,4.55));P(this,"camDesiredLook",new D(0,.92,0));P(this,"camAxisSide",1);P(this,"stageVerticalOffsetPct",0);P(this,"currentStageThemeId","akira");P(this,"wasIntroCam",!1);P(this,"wasReplay",!1);P(this,"wasVictoryCam",!1);P(this,"victoryCamTime",0);P(this,"replayBaseYaw",0);P(this,"replayOrbitDir",1);P(this,"_camWp1",new D);P(this,"_camWp2",new D);P(this,"p1DiscShadow");P(this,"p2DiscShadow");P(this,"tmpVecA",new D);P(this,"tmpVecB",new D);P(this,"renderFrameParity",0);P(this,"tgpSinLut",null);P(this,"rotAngle",0);P(this,"options",{shadingMode:"model1-rgb555",wireframe:!1,showNormals:!1,showShadow:!0,showGrid:!0,doubleSided:!0,autoRotate:!1,orientation:"model1-ydown",fpsCap:0,dprCap:1.5,qualityPreset:"balanced"});P(this,"rafId",0);P(this,"lastTick",performance.now());P(this,"lastRender",performance.now());P(this,"frameCounter",0);P(this,"fpsAccum",0);P(this,"telemetryCallback",null);P(this,"morphTickCallback",null);P(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.applyCameraViewOffset(),this.renderer.setSize(t,e)});this.container=t,this.renderer=new rv({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(725538,1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.options.dprCap)),this.renderer.setSize(t.clientWidth,t.clientHeight),t.appendChild(this.renderer.domElement),this.scene=new up,this.scene.background=new ie(725538),this.camera=new Ti(42,Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight),.12,240),this.camera.position.set(2.4,1.8,3.6),this.controls=new Iv(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=.05,this.controls.maxDistance=60,this.modelGroup=new ce,this.orientGroup=new ce,this.arenaGroup=new ce,this.modelGroup.add(this.orientGroup),this.modelGroup.add(this.arenaGroup),this.scene.add(this.modelGroup),this.mainMaterial=ro(),this.p2Material=ro(),this.stageMaterial=ro(),this.syncMaterialSide(),this.shadowMaterial=sd(),this.shadowMaterial.uniforms.uPlaneY.value=.014,this.shadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.shadowMaterial.uniforms.uRingHalf.value=4.02,this.shadowMaterial.uniforms.uDualPlane.value=1,this.ringOutShadowMaterial=sd(),this.ringOutShadowMaterial.uniforms.uPlaneY.value=-.501,this.ringOutShadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.ringOutShadowMaterial.uniforms.uRingHalf.value=999,this.ringOutShadowMaterial.uniforms.uDualPlane.value=0,this.wireframeMaterial=new sn({color:3718648,wireframe:!0,transparent:!0,opacity:.42,depthTest:!0}),this.normalLineMaterial=new Sl({color:16096779,transparent:!0,opacity:.85}),this.gridHelper=new Mp(12,24,3718648,1976635),this.gridHelper.position.y=-.002,this.scene.add(this.gridHelper);const e=new vr(.56,16);e.rotateX(-Math.PI*.5);const i=new sn({color:263950,transparent:!0,opacity:.42,depthWrite:!1});this.p1DiscShadow=new me(e,i),this.p2DiscShadow=new me(e,i),this.p1DiscShadow.position.y=.019,this.p2DiscShadow.position.y=.019,this.p1DiscShadow.visible=!1,this.p2DiscShadow.visible=!1,this.p1DiscShadow.frustumCulled=!1,this.p2DiscShadow.frustumCulled=!1,this.scene.add(this.p1DiscShadow,this.p2DiscShadow),window.addEventListener("resize",this.handleResize),this.startLoop()}syncMaterialSide(){const t=this.options.doubleSided?_i:Gi;this.mainMaterial.side=t,this.mainMaterial.needsUpdate=!0,this.p2Material.side=t,this.p2Material.needsUpdate=!0,this.stageMaterial.side=this.options.qualityPreset==="low"?Gi:t,this.stageMaterial.needsUpdate=!0}setQualityPreset(t){t==="high"?this.updateOptions({qualityPreset:"high",dprCap:2,showShadow:!0,doubleSided:!0}):t==="balanced"?this.updateOptions({qualityPreset:"balanced",dprCap:1.5,showShadow:!0,doubleSided:!0}):this.updateOptions({qualityPreset:"low",dprCap:1,showShadow:!0,doubleSided:!0})}setTgpSinLut(t){this.tgpSinLut=t}setMotionCatalog(t){this.motionCatalog=t}setCustomArenaMotion(t){this.customArenaMotion=t,this.animTimeSec=0}onTelemetry(t){this.telemetryCallback=t}onMorphTick(t){this.morphTickCallback=t}onCombatStep(t){this.combatStepCallback=t}getRigs(){return{p1:this.p1Rig,p2:this.p2Rig}}setPlayMode(t){t?(this.sceneMode="play",this.controls.enabled=!1,this.rotAngle=0,this.modelGroup.rotation.y=0,this.simAccumSec=0,this.camCurrentPos.set(.25,1.34,4.6),this.camCurrentLook.set(0,1.03,0),this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)):(this.controls.enabled=!0,this.sceneMode==="play"&&(this.sceneMode="arena",this.controls.target.copy(this.camCurrentLook),this.controls.update()))}triggerResize(){this.handleResize()}getOptions(){return{...this.options}}applyPalette(t,e="p1"){const i=e==="p1"?this.mainMaterial:e==="p2"?this.p2Material:this.stageMaterial;i.uniforms.uAmbient.value=t.ambient,i.uniforms.uDiffuse.value=t.diffuse,i.uniforms.uSpecularBoost.value=t.specularBoost}setPoses(t,e){this.p1Pose=t,this.p2Pose=e}updateOptions(t){Object.assign(this.options,t);const e=this.options.shadingMode==="model1-rgb555"?0:this.options.shadingMode==="flat-24bit"?1:2;for(const r of[this.mainMaterial,this.p2Material,this.stageMaterial])r.uniforms.uMode.value=e;this.syncMaterialSide(),this.activeWire&&(this.activeWire.visible=this.options.wireframe),this.activeNormals&&(this.activeNormals.visible=this.options.showNormals),this.activeShadow&&(this.activeShadow.visible=this.options.showShadow);const i=this.options.showShadow&&this.options.qualityPreset!=="low",n=this.options.showShadow&&this.options.qualityPreset==="low";for(const r of[this.p1Rig,this.p2Rig])if(r){for(const o of r.wireMeshes)o.visible=this.options.wireframe;for(const o of r.shadowMeshes)o.visible=i;for(const o of r.normalLines)o.visible=this.options.showNormals}this.p1DiscShadow.visible=n&&!!this.p1Rig&&this.sceneMode!=="single",this.p2DiscShadow.visible=n&&!!this.p2Rig&&this.sceneMode!=="single";for(const r of this.stageWireMeshes)r.visible=this.options.wireframe;this.gridHelper.visible=this.options.showGrid,this.sceneMode==="single"&&this.applyOrientationTransform();const a=this.options.dprCap<=0?window.devicePixelRatio||1:Math.min(window.devicePixelRatio||1,this.options.dprCap);this.renderer.setPixelRatio(a),this.handleResize()}setLightAngle(t,e){const i=t*Math.PI/180,n=e*Math.PI/180,a=Bl(this.tgpSinLut,n),r=a*Nn(this.tgpSinLut,i),o=Nn(this.tgpSinLut,n),l=a*Bl(this.tgpSinLut,i);for(const h of[this.mainMaterial,this.p2Material,this.stageMaterial,this.shadowMaterial,this.ringOutShadowMaterial])h.uniforms.uLightDir.value.set(r,o,l).normalize()}displayFighterArena(t,e,i,n,a,r,o,l,h=!0,u="akira"){if(this.clearSingleMesh(),this.clearArena(),this.sceneMode="arena",this.controls.enabled=!0,this.currentStageThemeId=u,u!=="none"){const g=t1(u,t);this.arenaGroup.add(g.group),this.stageGeometries.push(...g.geometries),this.stageBackdropMaterials.push(...g.materials),this.stageBackdropTextures.push(...g.textures),this.scene.fog=null}else this.scene.fog=null;this.applyPalette(n,"p1"),this.applyPalette(r,"p2"),this.applyPalette(l,"stage");let d=0;if(o&&o.length>0){const g=t.polyBanks[0],f=e.byBank[0],y=new ce;this.stageRingHolder=y,y.rotation.x=Math.PI;const M={polyColorIndices:t.polyColorIndices,romPaletteRgb555:t.romPaletteRgb555,useTrueRomColors:!0};let x=0;for(let E=0;E<o.length;E++){const T=o[E],k=f[T];if(!k)continue;const S=ur(g,k,l,M);this.stageGeometries.push(S.geometry,S.normalLines),d+=S.emittedTriangles;const b=new me(S.geometry,this.stageMaterial);k.maxY>.25?(b.position.y=.006,b.renderOrder=0):(b.position.y=-.004+x*.0025,b.renderOrder=2-Math.min(x,1),x++),b.matrixAutoUpdate=!1,b.updateMatrix(),y.add(b);const C=new me(S.geometry,this.wireframeMaterial);C.visible=this.options.wireframe,C.position.y=b.position.y,C.matrixAutoUpdate=!1,C.updateMatrix(),y.add(C),this.stageWireMeshes.push(C)}y.position.y=0,y.matrixAutoUpdate=!1,y.updateMatrix(),this.arenaGroup.add(y)}this.shadowMaterial.uniforms.uPlaneY.value=.014,this.shadowMaterial.uniforms.uOuterPlaneY.value=-.501,this.shadowMaterial.uniforms.uDualPlane.value=o&&o.length>0?1:0,this.gridHelper.position.y=o?-.508:-.004,this.gridHelper.visible=this.options.showGrid&&u==="none";const p=this.options.showShadow&&this.options.qualityPreset!=="low";this.p1Rig=Vc(t,e,i,n,this.mainMaterial,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,p,this.options.showNormals),a?(this.p1Rig.root.position.set(-.95,0,0),this.p1Rig.root.rotation.y=Math.PI*.5,this.arenaGroup.add(this.p1Rig.root),this.p2Rig=Vc(t,e,a,r,this.p2Material,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,p,this.options.showNormals),this.p2Rig.root.position.set(.95,0,0),this.p2Rig.root.rotation.y=-Math.PI*.5,this.arenaGroup.add(this.p2Rig.root)):(this.p1Rig.root.position.set(0,0,0),this.p1Rig.root.rotation.y=0,this.arenaGroup.add(this.p1Rig.root));const c=this.options.showShadow&&this.options.qualityPreset==="low";this.p1DiscShadow.visible=c,this.p2DiscShadow.visible=c&&!!this.p2Rig,Da(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion),this.p2Rig&&Da(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null),h&&(this.rotAngle=0,this.modelGroup.rotation.y=0,a?(this.controls.target.set(0,.92,0),this.camera.position.set(.25,1.55,4.55)):(this.controls.target.set(0,.95,0),this.camera.position.set(1.35,1.45,2.55)),this.controls.update());const m=this.p1Rig.totalTriangles,v=this.p2Rig?this.p2Rig.totalTriangles:0;return{p1Triangles:m,p2Triangles:v,stageTriangles:d,totalTriangles:m+v+d,partCount:this.p1Rig.partCount+(this.p2Rig?this.p2Rig.partCount:0)}}displayDecodedMesh(t,e=!0){this.clearArena(),this.clearSingleMesh(),this.sceneMode="single",this.controls.enabled=!0,this.currentDecoded=t;const i=t.radius>0?1/t.radius:1;this.activeMesh=new me(t.geometry,this.mainMaterial),this.activeWire=new me(t.geometry,this.wireframeMaterial),this.activeWire.visible=this.options.wireframe,this.activeNormals=new dr(t.normalLines,this.normalLineMaterial),this.activeNormals.visible=this.options.showNormals,this.activeShadow=new me(t.geometry,this.shadowMaterial),this.activeShadow.visible=this.options.showShadow;for(const n of[this.activeMesh,this.activeWire,this.activeNormals,this.activeShadow])n.position.set(-t.center.x*i,-t.center.y*i,-t.center.z*i),n.scale.setScalar(i),this.orientGroup.add(n);this.applyOrientationTransform(),this.shadowMaterial.uniforms.uPlaneY.value=0,this.shadowMaterial.uniforms.uDualPlane.value=0,this.gridHelper.position.y=-.001,e&&(this.rotAngle=0,this.modelGroup.rotation.y=0,this.resetCameraView())}applyOrientationTransform(){if(this.orientGroup.rotation.set(0,0,0),this.options.orientation==="raw-yup"?this.orientGroup.rotation.x=Math.PI:this.options.orientation==="bone-xup"?this.orientGroup.rotation.z=Math.PI/2:this.options.orientation==="bone-zup"&&(this.orientGroup.rotation.x=-Math.PI/2),this.orientGroup.position.set(0,0,0),this.activeMesh){this.orientGroup.updateMatrixWorld(!0);const t=new Sn().setFromObject(this.activeMesh);Number.isFinite(t.min.y)&&(this.orientGroup.position.y=-t.min.y)}}resetCameraView(){if(this.rotAngle=0,this.modelGroup.rotation.y=0,this.sceneMode==="arena"){this.controls.target.set(0,.92,0),this.p2Rig?this.camera.position.set(.25,1.55,4.55):this.camera.position.set(1.35,1.45,2.55),this.controls.update();return}if(!this.activeMesh)return;this.orientGroup.updateMatrixWorld(!0);const t=new Sn().setFromObject(this.activeMesh),i=Math.max(.2,t.max.y-t.min.y)*.5;this.controls.target.set(0,i,0),this.camera.position.set(2.1,i+1.05,2.5),this.controls.update()}clearArena(){for(this.p1Rig&&(this.arenaGroup.remove(this.p1Rig.root),this.p1Rig.dispose(),this.p1Rig=null),this.p2Rig&&(this.arenaGroup.remove(this.p2Rig.root),this.p2Rig.dispose(),this.p2Rig=null);this.arenaGroup.children.length>0;)this.arenaGroup.remove(this.arenaGroup.children[0]);for(const t of this.stageGeometries)t.dispose();this.stageGeometries=[],this.stageRingHolder=null;for(const t of this.stageBackdropMaterials)t.dispose();this.stageBackdropMaterials=[];for(const t of this.stageBackdropTextures)t.dispose();this.stageBackdropTextures=[],this.stageWireMeshes=[],this.scene.fog=null}clearSingleMesh(){this.activeMesh&&(this.orientGroup.remove(this.activeMesh),this.activeMesh=null),this.activeWire&&(this.orientGroup.remove(this.activeWire),this.activeWire=null),this.activeShadow&&(this.orientGroup.remove(this.activeShadow),this.activeShadow=null),this.activeNormals&&(this.orientGroup.remove(this.activeNormals),this.activeNormals=null),this.currentDecoded&&(this.currentDecoded.geometry.dispose(),this.currentDecoded.normalLines.dispose(),this.currentDecoded=null)}setStageRingScale(t){this.stageRingHolder&&(this.stageRingHolder.scale.set(t,1,t),this.stageRingHolder.updateMatrix(),this.stageRingHolder.updateMatrixWorld(!0));const e=t>0?4.02*t:999;this.shadowMaterial.uniforms.uRingHalf.value=e,this.shadowMaterial.uniforms.uDualPlane.value=t>0?1:0}setStageVerticalOffset(t){const e=Math.max(-30,Math.min(35,Math.round(t)));this.stageVerticalOffsetPct=e,this.applyCameraViewOffset()}getStageVerticalOffset(){return this.stageVerticalOffsetPct}applyCameraViewOffset(){const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);if(Math.abs(this.stageVerticalOffsetPct)<.25)this.camera.clearViewOffset();else{const i=Math.round(this.stageVerticalOffsetPct/100*e);this.camera.setViewOffset(t,e,0,i,t,e)}this.camera.updateProjectionMatrix()}startLoop(){const t=e=>{var l,h;this.rafId=requestAnimationFrame(t);const i=e-this.lastTick;if(this.lastTick=e,this.options.fpsCap===30&&e-this.lastRender<32.5)return;const n=e-this.lastRender;this.lastRender=e;const a=Math.min(n/1e3,.1);if(this.animTimeSec+=a,this.sceneMode==="play"){const u=.016666666666666666;for(this.simAccumSec=Math.min(this.simAccumSec+a,u*3);this.simAccumSec>=u;)if(this.simAccumSec-=u,this.combatStepCallback){const d=this.combatStepCallback();d&&(this.latestPlayFrame=d)}if(this.latestPlayFrame){const{p1:d,p2:p,phase:c,cameraShake:m,replayProgress:v=0,replayWinnerSlot:g=-1,introProgress:f=1,hideP2:y=!1,customCamera:M=null}=this.latestPlayFrame;this.renderFrameParity^=1;const x=this.options.qualityPreset==="low"?this.renderFrameParity===0?a*2:0:a;this.p1Rig&&(this.p1Rig.root.position.set(d.x,d.y,d.z),this.p1Rig.root.rotation.y=d.facingYaw,ld(this.p1Rig,d,this.animTimeSec,this.tgpSinLut,this.motionCatalog,x),this.syncHeadProp(this.p1Rig,d,a)),this.p2Rig&&(this.p2Rig.root.visible=!y,y||(this.p2Rig.root.position.set(p.x,p.y,p.z),this.p2Rig.root.rotation.y=p.facingYaw,ld(this.p2Rig,p,this.animTimeSec+.7,this.tgpSinLut,this.motionCatalog,x),this.syncHeadProp(this.p2Rig,p,a)));const E=this.options.showShadow&&this.options.qualityPreset!=="low",T=this.options.showShadow&&this.options.qualityPreset==="low";if(this.p1Rig){for(const k of this.p1Rig.shadowMeshes)k.visible=E,E&&k.material!==this.shadowMaterial&&(k.material=this.shadowMaterial);if(T){const k=((l=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:l.value)||4.02;this.p1Rig.root.updateMatrixWorld(!0),this.p1Rig.joints.pelvis.getWorldPosition(this.tmpVecA);const b=Math.abs(this.tmpVecA.x)>k||Math.abs(this.tmpVecA.z)>k||this.tmpVecA.y<-.02?-.501:.014,_=Math.max(.45,1-Math.max(0,this.tmpVecA.y-.85-b)*.22);this.p1DiscShadow.position.set(this.tmpVecA.x,b,this.tmpVecA.z),this.p1DiscShadow.scale.setScalar(_),this.p1DiscShadow.visible=!0}else this.p1DiscShadow.visible=!1}else this.p1DiscShadow.visible=!1;if(this.p2Rig){for(const k of this.p2Rig.shadowMeshes)k.visible=E&&!y,E&&k.material!==this.shadowMaterial&&(k.material=this.shadowMaterial);if(T&&!y){const k=((h=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:h.value)||4.02;this.p2Rig.root.updateMatrixWorld(!0),this.p2Rig.joints.pelvis.getWorldPosition(this.tmpVecB);const b=Math.abs(this.tmpVecB.x)>k||Math.abs(this.tmpVecB.z)>k||this.tmpVecB.y<-.02?-.501:.014,_=Math.max(.45,1-Math.max(0,this.tmpVecB.y-.85-b)*.22);this.p2DiscShadow.position.set(this.tmpVecB.x,b,this.tmpVecB.z),this.p2DiscShadow.scale.setScalar(_),this.p2DiscShadow.visible=!0}else this.p2DiscShadow.visible=!1}else this.p2DiscShadow.visible=!1;if(M){this.camDesiredPos.set(M.pos[0],M.pos[1],M.pos[2]),this.camDesiredLook.set(M.look[0],M.look[1],M.look[2]);const k=M.fov??42;Math.abs(this.camera.fov-k)>.05&&(this.camera.fov=k,this.camera.updateProjectionMatrix()),M.hardCut?(this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook)):(this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook)),this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)}else Math.abs(this.camera.fov-42)>.05&&(this.camera.fov=42,this.camera.updateProjectionMatrix()),this.updatePlayCamera(d,p,c,m,a,v,g,f)}}else this.options.autoRotate&&(this.rotAngle+=a*.45,this.modelGroup.rotation.y=this.rotAngle),this.sceneMode==="arena"?(this.p1Rig&&Da(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion,a),this.p2Rig&&Da(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null,a)):this.morphTickCallback&&this.morphTickCallback(a),this.controls.update();const r=performance.now();this.renderer.render(this.scene,this.camera);const o=performance.now()-r;if(this.frameCounter++,this.fpsAccum+=i,this.fpsAccum>=350){const u=this.frameCounter*1e3/this.fpsAccum;this.frameCounter=0,this.fpsAccum=0,this.telemetryCallback&&this.telemetryCallback({fps:u,frameMs:o,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,dpr:this.renderer.getPixelRatio(),targetFpsCap:this.options.fpsCap})}};this.rafId=requestAnimationFrame(t)}updatePlayCamera(t,e,i,n,a,r=0,o=-1,l=1){let h=t.x,u=t.z,d=e.x,p=e.z;const c=t.state==="throw_exec"||t.state==="thrown"||t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"),m=e.state==="throw_exec"||e.state==="thrown"||e.state==="ringout"&&(e.ringoutKind==="fwd"||e.ringoutKind==="back"||e.ringoutKind==="downFwd"||e.ringoutKind==="downBack");(c||m)&&this.p1Rig&&this.p2Rig&&(c&&(this.p1Rig.root.updateMatrixWorld(!0),this.p1Rig.joints.pelvis.getWorldPosition(this._camWp1),h=this._camWp1.x,u=this._camWp1.z),m&&(this.p2Rig.root.updateMatrixWorld(!0),this.p2Rig.joints.pelvis.getWorldPosition(this._camWp2),d=this._camWp2.x,p=this._camWp2.z));const v=(h+d)*.5,g=(u+p)*.5,f=Math.max(Math.max(0,t.y),Math.max(0,e.y)),y=Math.max(-2.2,Math.min(t.y,e.y)),M=1.12+f*.42+(y<0?y*.35:0),x=d-h,E=p-u,T=Math.hypot(x,E);let k=0,S=1;T>.12&&(k=-E/T,S=x/T,S<0&&(k=-k,S=-S));const b=Math.max(.35,this.camera.aspect),_=this.camera.fov*Math.PI/360,C=Math.tan(_),F=C*b,L=b>=1.2&&b<=1.48,z=L?.9:b>1.48?1.15:.95,Y=(T*.5+z)/Math.max(.12,F),U=(1.6+f*.65)/Math.max(.18,C),V=Math.max(4.95,3.46354+T*.77419+f*.55),H=b>1.48?Math.max(.84,Math.min(1,1.38/b)):1,at=L?V:Math.max(4.45,V*H),q=Math.min(22,Math.max(at,Y,U)),Q=1.239+f*.36+(T>3.8?.16:0)+Math.max(0,q-6.8)*.075;let ct=!1;if(i==="intro"&&l<1){const K=hd[this.currentStageThemeId]??hd.jacky,et=Math.max(0,Math.min(1,l)),nt=v+k*q,xt=Q,At=g+S*q,It=v,Ot=M,wt=g;if(K.mode===2){const Gt=K.look[0],I=K.look[1],zt=K.look[2],rt=Math.hypot(K.pos[0]-Gt,K.pos[1]-I,K.pos[2]-zt),ft=Math.hypot(nt-It,xt-Ot,At-wt),lt=rt+(ft-rt)*et,Ut=K.pos[0]+(nt-K.pos[0])*et,dt=K.pos[1]+(xt-K.pos[1])*et,R=K.pos[2]+(At-K.pos[2])*et,w=Gt+(It-Gt)*et,N=I+(Ot-I)*et,$=zt+(wt-zt)*et,tt=Math.max(.001,Math.hypot(Ut-w,dt-N,R-$)),Z=lt/tt;this.camDesiredPos.set(w+(Ut-w)*Z,N+(dt-N)*Z,$+(R-$)*Z),this.camDesiredLook.set(w,N,$)}else this.camDesiredPos.set(K.pos[0]+(nt-K.pos[0])*et,K.pos[1]+(xt-K.pos[1])*et,K.pos[2]+(At-K.pos[2])*et),this.camDesiredLook.set(K.look[0]+(It-K.look[0])*et,K.look[1]+(Ot-K.look[1])*et,K.look[2]+(wt-K.look[2])*et);this.wasIntroCam||(this.wasIntroCam=!0,this.wasReplay=!1,this.wasVictoryCam=!1),ct=!0}else if(i==="replay"){if(this.wasIntroCam=!1,!this.wasReplay){this.wasReplay=!0,this.wasVictoryCam=!1,this.replayOrbitDir=-this.replayOrbitDir;const rt=Math.atan2(k,S);this.replayBaseYaw=rt+this.replayOrbitDir*2.35,ct=!0}const K=Math.max(0,Math.min(1,r)),et=o===0?e:o===1?t:e,nt=et===t?h:d,xt=et===t?u:p,At=.25+.35*K,It=v+(nt-v)*At,Ot=g+(xt-g)*At,wt=.92+f*.32+(et.state==="ringout"?-.22*K:y<0?y*.45:0),Gt=this.replayBaseYaw+this.replayOrbitDir*.92*K,I=Math.min(14,Math.max(2.85,Math.max(2.6+T*.68,(T*.5+.8)/Math.max(.12,F)))),zt=Math.max(.55,.86+K*.52+f*.34);this.camDesiredLook.set(It,wt,Ot),this.camDesiredPos.set(It+Math.sin(Gt)*I,zt,Ot+Math.cos(Gt)*I)}else{this.wasIntroCam=!1,this.wasReplay&&(this.wasReplay=!1,ct=!0);const K=i==="match_end"?t.wins>=e.wins?t:e:i==="round_end"&&(t.state==="victory"||e.state==="victory")?t.state==="victory"?t:e:null;if(K){this.wasVictoryCam?this.victoryCamTime+=a:(this.wasVictoryCam=!0,this.victoryCamTime=0,ct=!0);const et=Math.min(1,this.victoryCamTime/3.4),nt=et*et*(3-2*et),xt=K.facingYaw-.34+nt*.68,At=(1.38+nt*.24)*Math.max(1,1.18/Math.max(.65,this.camera.aspect)),It=1.32+nt*.1;this.camDesiredLook.set(K.x,1.34,K.z),this.camDesiredPos.set(K.x+Math.sin(xt)*At,It,K.z+Math.cos(xt)*At)}else{this.wasVictoryCam&&(this.wasVictoryCam=!1,ct=!0);const et=.14*this.camAxisSide;this.camDesiredLook.set(v,M,g),this.camDesiredPos.set(v+k*q+x/Math.max(.5,T)*et,Q,g+S*q)}}if(ct)this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook);else{const K=this.camCurrentPos.distanceTo(this.camCurrentLook),et=this.camDesiredPos.distanceTo(this.camDesiredLook),nt=i==="replay"?6:et>K+.15?11.5:7.5,xt=1-Math.exp(-nt*a);this.camCurrentPos.lerp(this.camDesiredPos,xt),this.camCurrentLook.lerp(this.camDesiredLook,xt)}const _t=n>0?(Math.random()-.5)*n*2.2:0,X=n>0?(Math.random()-.5)*n*1.8:0;this.camera.position.set(this.camCurrentPos.x+_t,this.camCurrentPos.y+X,this.camCurrentPos.z),this.camera.lookAt(this.camCurrentLook)}syncHeadProp(t,e,i){var a;if(!t.headProp)return;if(e.hatKnockImpulse){const[r,o,l]=e.hatKnockImpulse;e.hatKnockImpulse=null,Ev(t,this.arenaGroup,r,o,l)}else!e.hatKnockedOff&&t.headProp.detached&&Tv(t);const n=((a=this.shadowMaterial.uniforms.uRingHalf)==null?void 0:a.value)||4.05;Av(t,i,n)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.clearArena(),this.clearSingleMesh(),this.renderer.dispose()}}const i1={akira:{p1:{vid:408,bank:2,id:166,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:411,bank:2,id:169,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:410,bank:2,id:168,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:448,bank:2,id:206,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:6,bank:1,id:5,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:1.2,limb:9,kbIdx:0,kdE:!1,reactIdx:3},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:246,bank:2,id:4,dur30:30,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:80,endsGrounded:!1,romReachM:1.5,limb:16,kbIdx:0,kdE:!0,reactIdx:16},bk:{vid:696,bank:2,id:454,dur30:43,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:20},dfP:{vid:243,bank:2,id:1,dur30:21,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:65,endsGrounded:!1,romReachM:1.5,limb:26,kbIdx:2,kdE:!0,reactIdx:0},dfK:{vid:53,bank:1,id:52,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:18,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dashP:{vid:241,bank:1,id:240,dur30:18,hitA30:5,hitB30:6,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:3,kbIdx:3,kdE:!0,reactIdx:7},dashK:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},sigPK:{vid:410,bank:2,id:168,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:87,bank:1,id:86,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:814,bank:2,id:572,dur30:32,hitA30:10,hitB30:32,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:438,bank:2,id:196,dur30:36,hitA30:22,hitB30:23,hitLevel:"down",romDamage:20,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:745,bank:2,id:503,dur30:25,hitA30:9,hitB30:10,hitLevel:"low",romDamage:15,endsGrounded:!1,romReachM:1,limb:6,kbIdx:0,kdE:!0,reactIdx:18}},pai:{p1:{vid:571,bank:2,id:329,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:574,bank:2,id:332,dur30:18,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:578,bank:2,id:336,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},k:{vid:617,bank:2,id:375,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:691,bank:2,id:449,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:620,bank:2,id:378,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:573,bank:2,id:331,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:374,bank:2,id:132,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:597,bank:2,id:355,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:616,bank:2,id:374,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:573,bank:2,id:331,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},bk:{vid:199,bank:1,id:198,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:766,bank:2,id:524,dur30:34,hitA30:11,hitB30:13,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},lowKG:{vid:766,bank:2,id:524,dur30:34,hitA30:11,hitB30:13,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashP:{vid:843,bank:2,id:601,dur30:24,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1.5,limb:4,kbIdx:1,kdE:!1,reactIdx:7},dashK:{vid:765,bank:2,id:523,dur30:35,hitA30:12,hitB30:14,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:9,bank:1,id:8,dur30:33,hitA30:9,hitB30:11,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigKG:{vid:194,bank:1,id:193,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:767,bank:2,id:525,dur30:37,hitA30:9,hitB30:12,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:10},pppkLow:{vid:373,bank:2,id:131,dur30:38,hitA30:8,hitB30:11,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:618,bank:2,id:376,dur30:27,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},throw:{vid:248,bank:2,id:6,dur30:60,hitA30:10,hitB30:60,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:488,bank:2,id:246,dur30:41,hitA30:19,hitB30:21,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:7,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:837,bank:2,id:595,dur30:25,hitA30:9,hitB30:12,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1,limb:5,kbIdx:0,kdE:!0,reactIdx:18}},lau:{p1:{vid:303,bank:2,id:61,dur30:16,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:322,bank:2,id:80,dur30:19,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:323,bank:2,id:81,dur30:20,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},pk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:691,bank:2,id:449,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:447,bank:2,id:205,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:633,bank:2,id:391,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:471,bank:2,id:229,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:824,bank:2,id:582,dur30:36,hitA30:13,hitB30:15,hitLevel:"high",romDamage:45,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},dfP:{vid:472,bank:2,id:230,dur30:25,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:15,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:422,bank:2,id:180,dur30:36,hitA30:13,hitB30:15,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},lowKG:{vid:422,bank:2,id:180,dur30:36,hitA30:13,hitB30:15,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashP:{vid:843,bank:2,id:601,dur30:24,hitA30:7,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1.5,limb:4,kbIdx:1,kdE:!1,reactIdx:7},dashK:{vid:829,bank:2,id:587,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:18,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},sigPK:{vid:9,bank:1,id:8,dur30:33,hitA30:9,hitB30:11,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigKG:{vid:194,bank:1,id:193,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},pppk:{vid:340,bank:2,id:98,dur30:38,hitA30:10,hitB30:13,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:10},pppkLow:{vid:373,bank:2,id:131,dur30:38,hitA30:8,hitB30:11,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:87,bank:1,id:86,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},throw:{vid:489,bank:2,id:247,dur30:58,hitA30:10,hitB30:58,hitLevel:"throw",romDamage:40,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:381,bank:2,id:139,dur30:35,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:11,kbIdx:0,kdE:!0,reactIdx:18}},wolf:{p1:{vid:582,bank:2,id:340,dur30:13,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:585,bank:2,id:343,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:406,bank:2,id:164,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:627,bank:2,id:385,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:762,bank:2,id:520,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:36,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:583,bank:2,id:341,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:599,bank:2,id:357,dur30:15,hitA30:6,hitB30:7,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:626,bank:2,id:384,dur30:26,hitA30:9,hitB30:10,hitLevel:"low",romDamage:12,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:688,bank:2,id:446,dur30:35,hitA30:10,hitB30:14,hitLevel:"mid",romDamage:70,endsGrounded:!1,romReachM:.7,limb:1,kbIdx:0,kdE:!0,reactIdx:15},bk:{vid:761,bank:2,id:519,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dfP:{vid:406,bank:2,id:164,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:759,bank:2,id:517,dur30:18,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},dashK:{vid:386,bank:2,id:144,dur30:30,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:50,endsGrounded:!0,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:584,bank:2,id:342,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:628,bank:2,id:386,dur30:29,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:28,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:630,bank:2,id:388,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:449,bank:2,id:207,dur30:70,hitA30:10,hitB30:70,hitLevel:"throw",romDamage:70,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:469,bank:2,id:227,dur30:37,hitA30:18,hitB30:19,hitLevel:"down",romDamage:30,endsGrounded:!0,romReachM:1.1,limb:24,kbIdx:0,kdE:!0,reactIdx:18}},jeffry:{p1:{vid:589,bank:2,id:347,dur30:13,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:592,bank:2,id:350,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:660,bank:2,id:418,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:622,bank:2,id:380,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:762,bank:2,id:520,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:36,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:590,bank:2,id:348,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:600,bank:2,id:358,dur30:15,hitA30:6,hitB30:7,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:621,bank:2,id:379,dur30:26,hitA30:9,hitB30:10,hitLevel:"low",romDamage:12,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:403,bank:2,id:161,dur30:25,hitA30:7,hitB30:9,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:761,bank:2,id:519,dur30:28,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:11},dfP:{vid:402,bank:2,id:160,dur30:25,hitA30:9,hitB30:11,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:759,bank:2,id:517,dur30:18,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:22,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:12},dashP:{vid:675,bank:2,id:433,dur30:23,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:3,kbIdx:1,kdE:!1,reactIdx:6},dashK:{vid:386,bank:2,id:144,dur30:30,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:50,endsGrounded:!0,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:591,bank:2,id:349,dur30:17,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:783,bank:2,id:541,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:6},pppk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},kk:{vid:625,bank:2,id:383,dur30:26,hitA30:9,hitB30:10,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:290,bank:2,id:48,dur30:89,hitA30:10,hitB30:89,hitLevel:"throw",romDamage:60,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:746,bank:2,id:504,dur30:56,hitA30:15,hitB30:16,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:20,kbIdx:0,kdE:!0,reactIdx:18}},kage:{p1:{vid:560,bank:2,id:318,dur30:11,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:563,bank:2,id:321,dur30:14,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:567,bank:2,id:325,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:607,bank:2,id:365,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:510,bank:2,id:268,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:6,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:723,bank:2,id:481,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:610,bank:2,id:368,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},fp:{vid:445,bank:2,id:203,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:598,bank:2,id:356,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:606,bank:2,id:364,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:562,bank:2,id:320,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},bk:{vid:822,bank:2,id:580,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:35,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},lowKG:{vid:822,bank:2,id:580,dur30:30,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:35,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},dashK:{vid:512,bank:2,id:270,dur30:60,hitA30:11,hitB30:20,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigPK:{vid:748,bank:2,id:506,dur30:58,hitA30:11,hitB30:18,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},sigKG:{vid:500,bank:2,id:258,dur30:40,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:770,bank:2,id:528,dur30:30,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:0},pppk:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},kk:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},throw:{vid:37,bank:1,id:36,dur30:40,hitA30:10,hitB30:40,hitLevel:"throw",romDamage:60,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:750,bank:2,id:508,dur30:45,hitA30:25,hitB30:26,hitLevel:"down",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:21,kbIdx:0,kdE:!0,reactIdx:18}},sarah:{p1:{vid:549,bank:2,id:307,dur30:11,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:503,bank:2,id:261,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:504,bank:2,id:262,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:96,bank:1,id:95,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:612,bank:2,id:370,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:520,bank:2,id:278,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:3,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:457,bank:2,id:215,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:57,bank:1,id:56,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:12,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:596,bank:2,id:354,dur30:13,hitA30:4,hitB30:5,hitLevel:"low",romDamage:7,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:611,bank:2,id:369,dur30:24,hitA30:7,hitB30:8,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:468,bank:2,id:226,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:22,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:3},bk:{vid:281,bank:2,id:39,dur30:28,hitA30:6,hitB30:7,hitLevel:"high",romDamage:36,endsGrounded:!1,romReachM:1.2,limb:9,kbIdx:0,kdE:!1,reactIdx:3},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:867,bank:2,id:625,dur30:25,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:7},lowKG:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},dashP:{vid:551,bank:2,id:309,dur30:15,hitA30:4,hitB30:5,hitLevel:"high",romDamage:10,endsGrounded:!1,romReachM:1.5,limb:5,kbIdx:0,kdE:!1,reactIdx:1},dashK:{vid:705,bank:2,id:463,dur30:34,hitA30:7,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:.9,limb:8,kbIdx:0,kdE:!1,reactIdx:3},sigPK:{vid:615,bank:2,id:373,dur30:24,hitA30:7,hitB30:8,hitLevel:"high",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},sigKG:{vid:771,bank:2,id:529,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:508,bank:2,id:266,dur30:40,hitA30:8,hitB30:10,hitLevel:"mid",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},pppkLow:{vid:872,bank:2,id:630,dur30:38,hitA30:15,hitB30:16,hitLevel:"low",romDamage:35,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:874,bank:2,id:632,dur30:21,hitA30:11,hitB30:12,hitLevel:"high",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},throw:{vid:238,bank:1,id:237,dur30:57,hitA30:7,hitB30:57,hitLevel:"throw",romDamage:50,endsGrounded:!1,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:470,bank:2,id:228,dur30:43,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:28,kbIdx:0,kdE:!0,reactIdx:18}},jacky:{p1:{vid:389,bank:2,id:147,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:392,bank:2,id:150,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:396,bank:2,id:154,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:14,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:516,bank:2,id:274,dur30:28,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:658,bank:2,id:416,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:520,bank:2,id:278,dur30:40,hitA30:17,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:3,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:455,bank:2,id:213,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},ppbp:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppbpK:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:468,bank:2,id:226,dur30:24,hitA30:8,hitB30:9,hitLevel:"high",romDamage:22,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:3},bk:{vid:870,bank:2,id:628,dur30:25,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:7},dfP:{vid:559,bank:2,id:317,dur30:24,hitA30:6,hitB30:8,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},dfK:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},lowKG:{vid:514,bank:2,id:272,dur30:30,hitA30:9,hitB30:10,hitLevel:"low",romDamage:26,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:1},dashP:{vid:441,bank:2,id:199,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},dashK:{vid:419,bank:2,id:177,dur30:36,hitA30:13,hitB30:15,hitLevel:"high",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:653,bank:2,id:411,dur30:28,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:5},sigKG:{vid:312,bank:2,id:70,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:306,bank:2,id:64,dur30:30,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:467,bank:2,id:225,dur30:32,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.5,limb:9,kbIdx:0,kdE:!1,reactIdx:14},throw:{vid:275,bank:2,id:33,dur30:78,hitA30:10,hitB30:78,hitLevel:"throw",romDamage:60,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:470,bank:2,id:228,dur30:43,hitA30:19,hitB30:20,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:28,kbIdx:0,kdE:!0,reactIdx:18}},dural:{p1:{vid:1,bank:1,id:0,dur30:12,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:1},p2:{vid:60,bank:1,id:59,dur30:15,hitA30:5,hitB30:6,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:6,kbIdx:0,kdE:!1,reactIdx:1},p3:{vid:61,bank:1,id:60,dur30:16,hitA30:6,hitB30:7,hitLevel:"high",romDamage:12,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:8},pk:{vid:100,bank:1,id:99,dur30:23,hitA30:7,hitB30:8,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},k:{vid:2,bank:1,id:1,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},jp:{vid:124,bank:1,id:123,dur30:40,hitA30:19,hitB30:20,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:5,kbIdx:0,kdE:!1,reactIdx:9},jk:{vid:13,bank:1,id:12,dur30:35,hitA30:3,hitB30:5,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:0},fk:{vid:58,bank:1,id:57,dur30:35,hitA30:8,hitB30:9,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:8,kbIdx:1,kdE:!1,reactIdx:7},fp:{vid:57,bank:1,id:56,dur30:20,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:12,endsGrounded:!1,romReachM:.7,limb:3,kbIdx:0,kdE:!1,reactIdx:6},ppk:{vid:104,bank:1,id:103,dur30:28,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:9,kbIdx:0,kdE:!1,reactIdx:14},cp:{vid:7,bank:1,id:6,dur30:14,hitA30:5,hitB30:6,hitLevel:"low",romDamage:8,endsGrounded:!1,romReachM:.7,limb:5,kbIdx:0,kdE:!1,reactIdx:2},ck:{vid:8,bank:1,id:7,dur30:25,hitA30:8,hitB30:9,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:4},bp:{vid:471,bank:2,id:229,dur30:25,hitA30:9,hitB30:10,hitLevel:"mid",romDamage:20,endsGrounded:!1,romReachM:1,limb:5,kbIdx:1,kdE:!1,reactIdx:7},bk:{vid:696,bank:2,id:454,dur30:43,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!1,reactIdx:20},dfP:{vid:243,bank:2,id:1,dur30:21,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:65,endsGrounded:!1,romReachM:1.5,limb:26,kbIdx:2,kdE:!0,reactIdx:0},dfK:{vid:518,bank:2,id:276,dur30:39,hitA30:14,hitB30:18,hitLevel:"low",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:14,kbIdx:0,kdE:!1,reactIdx:0},dashK:{vid:765,bank:2,id:523,dur30:35,hitA30:12,hitB30:14,hitLevel:"high",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:10},sigPK:{vid:246,bank:2,id:4,dur30:30,hitA30:6,hitB30:7,hitLevel:"mid",romDamage:80,endsGrounded:!1,romReachM:1.5,limb:16,kbIdx:0,kdE:!0,reactIdx:16},sigKG:{vid:312,bank:2,id:70,dur30:27,hitA30:10,hitB30:11,hitLevel:"mid",romDamage:24,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:1,kdE:!1,reactIdx:7},somersault:{vid:780,bank:2,id:538,dur30:30,hitA30:5,hitB30:7,hitLevel:"mid",romDamage:50,endsGrounded:!1,romReachM:1.1,limb:9,kbIdx:0,kdE:!1,reactIdx:21},pppk:{vid:102,bank:1,id:101,dur30:33,hitA30:9,hitB30:10,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:13},pppkLow:{vid:10,bank:1,id:9,dur30:35,hitA30:11,hitB30:13,hitLevel:"low",romDamage:40,endsGrounded:!1,romReachM:1.1,limb:10,kbIdx:0,kdE:!0,reactIdx:0},kk:{vid:4,bank:1,id:3,dur30:25,hitA30:8,hitB30:9,hitLevel:"high",romDamage:30,endsGrounded:!1,romReachM:.9,limb:10,kbIdx:0,kdE:!1,reactIdx:3},throw:{vid:449,bank:2,id:207,dur30:70,hitA30:10,hitB30:70,hitLevel:"throw",romDamage:70,endsGrounded:!0,romReachM:1.2,limb:0,kbIdx:0,kdE:!1,reactIdx:0},pounce:{vid:439,bank:2,id:197,dur30:65,hitA30:25,hitB30:26,hitLevel:"down",romDamage:30,endsGrounded:!1,romReachM:1.1,limb:7,kbIdx:0,kdE:!0,reactIdx:18},lowDown:{vid:837,bank:2,id:595,dur30:25,hitA30:9,hitB30:12,hitLevel:"low",romDamage:10,endsGrounded:!1,romReachM:1,limb:5,kbIdx:0,kdE:!0,reactIdx:18}}};function oo(s,t){var n;const e=s.replace(/-2p$/,""),i=e.startsWith("akira")?"akira":e;return(n=i1[i])==null?void 0:n[t]}const ud={akira:{guardMult:1.15,aggroMult:.95,comboMult:.95,throwWeight:.34,guardBreakThrowWeight:.56,lowWeight:.08,jabWeight:.24,sigStrikeWeight:.44,specialWeight:.16,highKickWeight:.08,pounceMult:1,idleTimeoutScale:1,preferRange:1.55,commandThrowOnly:!0,v60Note:"slot 1 (mid=1, close=2, poke=7, FD0EE0 active, command throw only)"},pai:{guardMult:1.08,aggroMult:1.08,comboMult:1.12,throwWeight:.3,guardBreakThrowWeight:.5,lowWeight:.16,jabWeight:.34,sigStrikeWeight:.22,specialWeight:.16,highKickWeight:.12,pounceMult:.95,idleTimeoutScale:.9,preferRange:1.48,commandThrowOnly:!1,v60Note:"slot 5 (mid=6, close=5, poke=7 — highest variety)"},lau:{guardMult:1.12,aggroMult:1.1,comboMult:1.16,throwWeight:.26,guardBreakThrowWeight:.44,lowWeight:.14,jabWeight:.38,sigStrikeWeight:.24,specialWeight:.14,highKickWeight:.1,pounceMult:.95,idleTimeoutScale:.88,preferRange:1.45,commandThrowOnly:!1,v60Note:"slot 4 (FD105C=0xfe6720 special Lau defense, combo rush)"},wolf:{guardMult:.96,aggroMult:1.02,comboMult:.85,throwWeight:.58,guardBreakThrowWeight:.78,lowWeight:.1,jabWeight:.16,sigStrikeWeight:.38,specialWeight:.24,highKickWeight:.12,pounceMult:1.25,idleTimeoutScale:.95,preferRange:1.2,commandThrowOnly:!1,v60Note:"slot 6 (FD0FA0=0xfe7bb1 unique Wolf grappler handler)"},jeffry:{guardMult:.92,aggroMult:.98,comboMult:.82,throwWeight:.52,guardBreakThrowWeight:.74,lowWeight:.12,jabWeight:.18,sigStrikeWeight:.4,specialWeight:.2,highKickWeight:.1,pounceMult:1.22,idleTimeoutScale:1.02,preferRange:1.32,commandThrowOnly:!1,v60Note:"slot 7 (mid=3, close=2, poke=4 — power grappler)"},kage:{guardMult:1.06,aggroMult:1.12,comboMult:1.02,throwWeight:.36,guardBreakThrowWeight:.56,lowWeight:.18,jabWeight:.24,sigStrikeWeight:.26,specialWeight:.18,highKickWeight:.14,pounceMult:1.18,idleTimeoutScale:.85,preferRange:1.62,commandThrowOnly:!1,v60Note:"slot 2 (FD105C=0xfe67d1, FD0FA0=0xfe7be3 — agile ninja poke/low)"},sarah:{guardMult:1.02,aggroMult:1.1,comboMult:1.1,throwWeight:.28,guardBreakThrowWeight:.48,lowWeight:.15,jabWeight:.28,sigStrikeWeight:.24,specialWeight:.17,highKickWeight:.16,pounceMult:1,idleTimeoutScale:.88,preferRange:1.56,commandThrowOnly:!1,v60Note:"slot 8 (mid=5, close=3, poke=6 — kick-heavy pressure)"},jacky:{guardMult:1.02,aggroMult:1.06,comboMult:1.08,throwWeight:.3,guardBreakThrowWeight:.5,lowWeight:.12,jabWeight:.3,sigStrikeWeight:.3,specialWeight:.16,highKickWeight:.12,pounceMult:1,idleTimeoutScale:.92,preferRange:1.52,commandThrowOnly:!1,v60Note:"slot 0 (mid=3, close=2, poke=6 — rushdown striker)"},dural:{guardMult:1.28,aggroMult:1.25,comboMult:1.2,throwWeight:.48,guardBreakThrowWeight:.72,lowWeight:.14,jabWeight:.24,sigStrikeWeight:.28,specialWeight:.22,highKickWeight:.12,pounceMult:1.3,idleTimeoutScale:.7,preferRange:1.48,commandThrowOnly:!1,v60Note:"slot 11 (FD105C=0xfe6850, FD0FA0=0xfe7bd4 — boss AI)"}};function n1(s){const t=s.replace(/_2p$/,"").toLowerCase();return ud[t]??ud.jacky}function on(){return{forward:!1,back:!1,up:!1,down:!1,p:!1,k:!1,g:!1,pPressed:!1,kPressed:!1,gPressed:!1,throwPressed:!1,pkPressed:!1,kgPressed:!1,dashFwdPressed:!1,backstepPressed:!1}}const re=1/60,Ba=-14.8,s1=-9.80001,a1=7.5,Oe=1,pd={akira:[1.18*Oe,.5*Oe],pai:[1.37*Oe,.55*Oe],lau:[1.18*Oe,.5*Oe],wolf:[.85*Oe,.45*Oe],jeffry:[.89*Oe,.45*Oe],kage:[1.3*Oe,.52*Oe],sarah:[1.37*Oe,.84*Oe],jacky:[1.26*Oe,.84*Oe],dural:[.78*Oe,.45*Oe]},fd=4.2,md=3.1,gd=3.6;function vd(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return pd[e]??pd.akira}const r1={pai:50,sarah:55,lau:65,kage:65,jacky:70,akira:75,wolf:95,dural:100,jeffry:110},o1=9.80001/60*re;function nr(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return r1[e]??75}function Ua(s){const t=Math.hypot(s.vx,s.vz);if(t<=1e-6){s.vx=0,s.vz=0;return}const e=nr(s.fighterId)*o1;if(t<=e)s.vx=0,s.vz=0;else{const i=1-e/t;s.vx*=i,s.vz*=i}}const bd={akira:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},pai:{shortDmg:14,shortBackDmg:14,hasShortBack:!1,highDmg:30,highFwdDmg:30,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},lau:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},wolf:{shortDmg:22,shortBackDmg:22,hasShortBack:!1,highDmg:36,highFwdDmg:50,highBackDmg:48,highFwdEndsGrounded:!0,hasHighFwd:!0,hasUpKCmd36:!1},jeffry:{shortDmg:22,shortBackDmg:22,hasShortBack:!1,highDmg:36,highFwdDmg:50,highBackDmg:48,highFwdEndsGrounded:!0,hasHighFwd:!0,hasUpKCmd36:!0},kage:{shortDmg:14,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!1},sarah:{shortDmg:14,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!0},jacky:{shortDmg:18,shortBackDmg:50,hasShortBack:!0,highDmg:30,highFwdDmg:40,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!0,hasUpKCmd36:!0},dural:{shortDmg:18,shortBackDmg:18,hasShortBack:!1,highDmg:30,highFwdDmg:30,highBackDmg:40,highFwdEndsGrounded:!1,hasHighFwd:!1,hasUpKCmd36:!0}};function Oa(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return bd[e]??bd.akira}const xd=1.05,l1=1.1,ps=[["torso",.24,-.01,-.13,.124,"core"],["torso",.24,-.01,.13,.124,"core"],["pelvis",.03,0,-.15,.128,"core"],["shoulderR",0,.01,-.01,.08,"arm"],["shoulderR",.19,.01,-.01,.06,"arm"],["elbowR",.02,-.01,.01,.08,"arm"],["elbowR",.16,-.01,.01,.06,"arm"],["wristR",.09,-.01,0,.07,"arm"],["shoulderL",0,.01,.01,.08,"arm"],["shoulderL",.19,.01,.01,.06,"arm"],["elbowL",.02,-.01,-.01,.08,"arm"],["elbowL",.16,-.01,-.01,.06,"arm"],["wristL",.09,-.01,0,.07,"arm"],["head",.03,.01,0,.13,"core"],["hipR",.04,-.01,0,.124,"leg"],["hipR",.23,-.03,-.01,.117,"leg"],["hipR",.41,-.03,-.01,.105,"leg"],["kneeR",.06,-.01,-.01,.115,"leg"],["kneeR",.24,-.01,0,.095,"leg"],["kneeR",.38,-.01,0,.085,"leg"],["ankleR",0,-.06,.03,.08,"leg"],["ankleR",0,-.08,.19,.069,"leg"],["hipL",.04,-.01,0,.124,"leg"],["hipL",.23,-.03,.01,.117,"leg"],["hipL",.41,-.03,.01,.105,"leg"],["kneeL",.06,-.01,.01,.115,"leg"],["kneeL",.24,-.01,0,.095,"leg"],["kneeL",.38,-.01,0,.085,"leg"],["ankleL",0,-.06,.03,.08,"leg"],["ankleL",0,-.08,.19,.069,"leg"]],Ln={0:[],1:[3,4],2:[8,9],3:[5,6],4:[10,11],5:[7,5,6],6:[12,10,11],7:[17,18,19],8:[25,26,27],9:[17,18,19,20,21],10:[25,26,27,28,29],11:[20,21],12:[28,29],13:[7,12],14:[14,15,16,17,18,19,20,21],15:[22,23,24,25,26,27,28,29],16:[0,1],17:[2],18:[13],19:[0,1,2],20:[0,1,13],21:[20,21,28,29],22:[3,4,5,6],23:[8,9,10,11],24:[0,1,3,4,5,6],25:[0,1,8,9,10,11],26:[3,4,5,6,7],27:[8,9,10,11,12],28:[20,21,28,29,17,18,19,25,26,27]},_d=[[8192,1],[12288,1.5],[8192,.6],[9216,.8]],c1={1:170,3:166,5:176,6:173,7:170,8:172,9:188,10:168,13:174,14:175,15:173,16:173,17:173,20:173,21:173,22:173},je=new D,fs=new Float32Array(90),Si=new Float32Array(90),Md=new Uint8Array(30),yd=new Uint8Array(30),d1={normal:60,rollFwd:80,rollBack:60,rollLeft:70,rollRight:70,midKick:72,lowKick:72},Na=-.5,Qs=160,wd=1800,Ga=2,Ui=new D,Vs=new D,Ks=new D,Ws=new D,ms=new D,ei=new D;function za(s,t,e){return{slot:s,fighterId:e,name:t,x:s===0?-1.22:1.22,y:0,z:0,vx:0,vy:0,vz:0,facingYaw:s===0?Math.PI*.5:-Math.PI*.5,hp:Qs,maxHp:Qs,trailHp:Qs,wins:0,state:"idle",stateFrame:0,moveId:null,moveFrame:0,moveHasHit:!1,moveWhooshPlayed:!1,moveHitCount:0,guardBlockClipId:0,guardBlockFrames:0,guardBlockTotal:0,bufferedChain:null,stunFrames:0,hitstunLow:!1,juggleCount:0,comboCount:0,comboTimer:0,invulnFrames:0,downHitTaken:!1,pounceStepX:0,pounceStepZ:0,pounceHitFrame60:0,pounceIsHigh:!1,pounceGravity:0,pounceLandedAtFrame:0,jumpDur60:0,downHitReactFrames:0,postThrowDown:!1,airLandBounce:!1,hatKnockedOff:!1,hatKnockImpulse:null,getupKind:"normal",getupHasHit:!1,queuedGetup:null,getupMashCount:0,victoryVariant:0,lastMoveLabel:""}}const ni=class ni{constructor(t="AKIRA",e="DURAL"){P(this,"p1");P(this,"p2");P(this,"phase","intro");P(this,"phaseFrame",0);P(this,"roundNumber",1);P(this,"timerFrames",wd);P(this,"roundTimeLimitFrames",wd);P(this,"ringHalfOverride",null);P(this,"ringOutDisabledByUser",!1);P(this,"hitstopFrames",0);P(this,"slowMoCounter",0);P(this,"ringHalfExtent",5.72);P(this,"ringOutEnabled",!0);P(this,"difficulty","normal");P(this,"autoTestLongDown",!1);P(this,"bannerTitle","ROUND 1");P(this,"bannerSub","READY...");P(this,"calloutP1","");P(this,"calloutP2","");P(this,"calloutTimerP1",0);P(this,"calloutTimerP2",0);P(this,"winnerSlot",-1);P(this,"activeThrow",null);P(this,"motionCatalog",null);P(this,"cameraShake",0);P(this,"recentBackFrames",[0,0]);P(this,"recentDownFrames",[0,0]);P(this,"frameSfxStartIdx",0);P(this,"pendingLandingBackKick",[!1,!1]);P(this,"tickContactKind","none");P(this,"sfxQueue",[]);P(this,"sparkQueue",[]);P(this,"aiDecisionCooldown",0);P(this,"aiAction","idle");P(this,"aiActionTimer",0);P(this,"aiInput",on());P(this,"dummyInput",on());P(this,"roundWinnerSlot",-1);P(this,"roundVictoryTriggered",!1);P(this,"roundEndCause","ko");P(this,"replayEnabled",!0);P(this,"replayRing",[]);P(this,"replayClip",[]);P(this,"replaySubTick",0);P(this,"replayDone",!1);P(this,"replayP1");P(this,"replayP2");this.p1=za(0,t,"akira"),this.p2=za(1,e,"dural"),this.replayP1=za(0,t,"akira"),this.replayP2=za(1,e,"dural"),this.resetMatch(t,e,"akira","dural")}setRingBounds(t){this.ringOutDisabledByUser?(this.ringOutEnabled=!1,this.ringHalfExtent=8):this.ringHalfOverride!==null?(this.ringOutEnabled=t,this.ringHalfExtent=this.ringHalfOverride):(this.ringOutEnabled=t,this.ringHalfExtent=t?5.72:6.5)}setRoundTimeLimit(t){this.roundTimeLimitFrames=t<=0?0:Math.round(t*60),(this.phase==="fighting"||this.phase==="intro")&&(this.timerFrames=this.roundTimeLimitFrames)}setRingSizeMode(t,e=!0){if(t==="inf")this.ringOutDisabledByUser=!0,this.ringHalfOverride=8,this.ringOutEnabled=!1,this.ringHalfExtent=8;else{this.ringOutDisabledByUser=!1;const i=t==="8"?3.72:t==="12"?5.72:7.72;this.ringHalfOverride=i,this.ringOutEnabled=e,this.ringHalfExtent=i}}setDifficulty(t){this.difficulty=t}setMotionCatalog(t){this.motionCatalog=t}abortActiveThrow(){this.activeThrow=null,this.p1.activeThrowSlot=void 0,this.p2.activeThrowSlot=void 0,this.recentBackFrames=[0,0],this.recentDownFrames=[0,0]}resetMatch(t,e,i,n){t&&(this.p1.name=t),e&&(this.p2.name=e),i&&(this.p1.fighterId=i),n&&(this.p2.fighterId=n),this.p1.wins=0,this.p2.wins=0,this.roundNumber=1,this.winnerSlot=-1,this.startRound()}startRound(){const t=(e,i)=>{e.x=i===0?-1.23:1.23,e.y=0,e.z=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=i===0?Math.PI*.5:-Math.PI*.5,e.hp=Qs,e.trailHp=Qs,e.state="idle",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.moveHasHit=!1,e.moveHitCount=0,e.guardBlockClipId=0,e.guardBlockFrames=0,e.guardBlockTotal=0,e.bufferedChain=null,e.stunFrames=0,e.hitstunLow=!1,e.juggleCount=0,e.comboCount=0,e.comboTimer=0,e.invulnFrames=0,e.downHitTaken=!1,e.downHitReactFrames=0,e.postThrowDown=!1,e.airLandBounce=!1,e.hatKnockedOff=!1,e.hatKnockImpulse=null,e.getupKind="normal",e.getupHasHit=!1,e.queuedGetup=null,e.getupMashCount=0,e.directRomMotion=void 0,e.lastMoveLabel=""};t(this.p1,0),t(this.p2,1),this.phase="intro",this.phaseFrame=0,this.roundWinnerSlot=-1,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayRing.length=0,this.replayClip.length=0,this.replaySubTick=0,this.replayDone=!1,this.timerFrames=this.roundTimeLimitFrames,this.hitstopFrames=0,this.slowMoCounter=0,this.activeThrow=null,this.p1.throwAttackerId=void 0,this.p2.throwAttackerId=void 0,this.bannerTitle=`ROUND ${this.roundNumber}`,this.bannerSub="READY...",this.calloutP1="",this.calloutP2="",this.calloutTimerP1=0,this.calloutTimerP2=0,this.cameraShake=0,this.sfxQueue.push({kind:"roundStart",roundNumber:this.roundNumber})}consumeSfx(){if(this.sfxQueue.length===0)return[];const t=this.sfxQueue.slice();return this.sfxQueue.length=0,t}consumeSparks(){if(this.sparkQueue.length===0)return[];const t=this.sparkQueue.slice();return this.sparkQueue.length=0,t}step(t,e,i,n){this.frameSfxStartIdx=this.sfxQueue.length,this.cameraShake*=.84,this.cameraShake<.002&&(this.cameraShake=0);for(const l of[this.p1,this.p2])l.trailHp>l.hp?l.trailHp=Math.max(l.hp,l.trailHp-1.15):l.trailHp=l.hp,l.comboTimer>0&&(l.comboTimer--,l.comboTimer===0&&(l.comboCount=0)),l.invulnFrames>0&&l.invulnFrames--;if(this.calloutTimerP1>0&&--this.calloutTimerP1===0&&(this.calloutP1=""),this.calloutTimerP2>0&&--this.calloutTimerP2===0&&(this.calloutP2=""),this.phase==="fighting"&&this.hitstopFrames>0){const l=(h,u)=>{if(!(!u||h.state!=="attack"||!h.moveId)){if(u.pPressed){const d=us(h.fighterId,h.moveId,"p",{down:u.down,back:u.back,up:u.up});d&&(h.bufferedChain=d)}else if(u.kPressed){const d=us(h.fighterId,h.moveId,"k",{down:u.down,back:u.back,up:u.up});d&&(h.bufferedChain=d)}}};l(this.p1,t),this.difficulty==="human"&&l(this.p2,e),this.hitstopFrames--;return}if(this.phaseFrame++,this.phase==="intro"){this.phaseFrame===56?(this.bannerTitle="GO!",this.bannerSub="FIGHT!",this.sfxQueue.push({kind:"roundGo"})):this.phaseFrame>=76&&(this.phase="fighting",this.phaseFrame=0,this.bannerTitle="",this.bannerSub=""),this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1);return}if(this.phase==="replay"){const l=this.phaseFrame>=18&&(t.pPressed||t.kPressed||t.gPressed||t.throwPressed||e!==null&&(e.pPressed||e.kPressed||e.gPressed||e.throwPressed)),h=Math.max(0,this.replayClip.length-1)+16;if(l||this.replaySubTick>=h){this.replayDone=!0,this.phase="round_end",this.phaseFrame=86,this.bannerTitle="",this.bannerSub="";return}if(this.replaySubTick<this.replayClip.length){const u=this.replayClip[this.replaySubTick].sfx;if(u&&u.length>0)for(let d=0;d<u.length;d++)this.sfxQueue.push(u[d])}this.replaySubTick++;return}if(this.phase==="round_end"){if(this.activeThrow)this.stepActiveThrow();else if(this.roundEndCause==="ko"&&!this.roundVictoryTriggered&&!this.replayDone&&this.roundWinnerSlot!==-1){const d=this.roundWinnerSlot===0?this.p1:this.p2,p=this.roundWinnerSlot===0?this.p2:this.p1,c=this.roundWinnerSlot===0?i:n,m=this.roundWinnerSlot===0?n:i,v=this.roundWinnerSlot===0?t:this.difficulty==="human"&&e?e:on();this.updateFacing(d,p),this.stepFighter(d,p,v),this.stepFighterPhysicsOnly(p),this.resolveBodyCollision(),this.checkAttackHit(d,p,c,m)}else this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2);!this.replayDone&&this.roundEndCause!=="timeover"&&this.phaseFrame<=80&&this.recordReplayFrame();const h=this.roundEndCause==="ko"&&this.roundWinnerSlot!==-1&&((this.roundWinnerSlot===0?this.p1:this.p2).state==="attack"||(this.roundWinnerSlot===0?this.p1:this.p2).state==="jump")?128:90;if(!this.replayDone&&this.replayEnabled&&!this.autoTestLongDown&&this.roundEndCause!=="timeover"&&this.phaseFrame>=h){const d=Math.min(130,this.replayRing.length);if(d>=16){this.replayClip=this.replayRing.slice(this.replayRing.length-d),this.replaySubTick=0,this.phase="replay",this.phaseFrame=0,this.bannerTitle="",this.bannerSub="";return}this.replayDone=!0}const u=this.replayDone||!this.replayEnabled||this.autoTestLongDown||this.roundEndCause==="timeover";if(u&&!this.roundVictoryTriggered&&this.roundWinnerSlot!==-1){const d=this.roundWinnerSlot===0?this.p1:this.p2,p=d.state!=="attack"&&d.state!=="throw_exec"&&d.y<=.01;(this.phaseFrame>=44&&p||this.phaseFrame>=84)&&(this.roundVictoryTriggered=!0,d.state="victory",d.stateFrame=0,d.moveId=null,d.victoryVariant=(d.victoryVariant+1)%3,d.vx=0,d.vz=0,this.sfxQueue.push({kind:"victory",fighterId:d.fighterId,victoryVariant:d.victoryVariant}))}if(u&&this.phaseFrame>=188)if(this.p1.wins>=Ga||this.p2.wins>=Ga){this.phase="match_end",this.phaseFrame=0;const d=this.p1.wins>=Ga?this.p1:this.p2;this.winnerSlot=d.slot,this.bannerTitle=`${d.name} WINS!`,this.bannerSub="PRESS ENTER OR REMATCH",d.state!=="victory"&&(d.state="victory",d.stateFrame=0,this.sfxQueue.push({kind:"victory",fighterId:d.fighterId,victoryVariant:d.victoryVariant}))}else this.roundNumber++,this.startRound();return}if(this.phase==="match_end"){this.p1.stateFrame++,this.p2.stateFrame++,this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2);return}if(this.roundTimeLimitFrames>0&&this.timerFrames>0&&(this.timerFrames--,this.timerFrames===0)){this.resolveTimeOver();return}if(this.activeThrow){this.stepActiveThrow(),this.recordReplayFrame();return}const a=this.difficulty==="dummy"||this.difficulty.startsWith("debug_");let r;if(a)if(this.p2.hp<50&&(this.p2.hp=100),this.difficulty==="debug_down")this.p2.state!=="knockdown"&&this.p2.state!=="ko"?(this.p2.state="knockdown",this.p2.stateFrame=25,this.p2.y=0,this.p2.vy=0,this.p2.vx=0,this.p2.vz=0,this.p2.postThrowDown=!0,this.p2.downHitTaken=!1,this.p2.downHitReactFrames=0):this.p2.downHitReactFrames===0&&this.p2.stateFrame>=68&&(this.p2.stateFrame=25,this.p2.downHitTaken=!1),r=this.dummyInput;else if(this.difficulty==="debug_guard_high")r={...this.dummyInput,g:!0};else if(this.difficulty==="debug_crouch")r={...this.dummyInput,down:!0};else if(this.difficulty==="debug_guard_low")r={...this.dummyInput,down:!0,g:!0};else if(this.difficulty==="debug_punch"){const l=this.timerFrames%45===1;r={...this.dummyInput,p:l,pPressed:l}}else if(this.difficulty==="debug_kick"){const l=this.timerFrames%55===1;r={...this.dummyInput,k:l,kPressed:l}}else r=this.dummyInput;else this.difficulty==="human"&&e?r=e:r=this.computeCpuInput(this.p2,this.p1);if(this.stepFighter(this.p1,this.p2,t),this.activeThrow){this.recordReplayFrame();return}if(this.stepFighter(this.p2,this.p1,r),this.activeThrow){this.recordReplayFrame();return}this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1);const o=()=>{i&&(i.root.position.set(this.p1.x,this.p1.y,this.p1.z),i.root.rotation.y=this.p1.facingYaw,i.root.updateMatrixWorld(!0)),n&&(n.root.position.set(this.p2.x,this.p2.y,this.p2.z),n.root.rotation.y=this.p2.facingYaw,n.root.updateMatrixWorld(!0))};if(this.tickContactKind="none",o(),this.checkAttackHit(this.p1,this.p2,i,n),this.phase==="fighting"&&this.checkAttackHit(this.p2,this.p1,n,i),this.phase!=="fighting"){this.recordReplayFrame();return}this.resolveBodyCollision(i,n),this.checkRingOut(),this.recordReplayFrame()}updateFacing(t,e){const i=t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch"||t.state==="guard_high"||t.state==="guard_low",n=t.state==="attack"&&t.moveFrame<=10;if(!i&&!n)return;const a=e.x-t.x,r=e.z-t.z;if(a*a+r*r<=1e-4)return;let l=Math.atan2(a,r)-t.facingYaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;if(n){if(Math.abs(l)>ni.V60_TRACK_CONE_RAD)return;const h=ni.V60_TURN_TRACK_60HZ;t.facingYaw+=Math.abs(l)>h?Math.sign(l)*h:l}else{const h=ni.V60_TURN_NORMAL_60HZ;t.facingYaw+=Math.abs(l)>h?Math.sign(l)*h:l}}isOpponentDownTargetable(t,e=.45){if(t.state==="knockdown"||t.state==="ko")return!0;if(t.state==="getup"){const i=t.getupKind??"normal";return i==="normal"?t.stateFrame<40:i==="midKick"||i==="lowKick"?t.stateFrame<24:t.stateFrame<12}return t.state==="juggle"&&t.y<e&&t.vy<=0}stepFighter(t,e,i){var u;if(t.state==="throw_exec"||t.state==="thrown")return;t.stateFrame++;const n=t.slot;i.back?this.recentBackFrames[n]=20:this.recentBackFrames[n]>0&&this.recentBackFrames[n]--,i.down?this.recentDownFrames[n]=20:this.recentDownFrames[n]>0&&this.recentDownFrames[n]--;const a=Math.sin(t.facingYaw),r=Math.cos(t.facingYaw);if(t.state!=="knockdown"&&(t.y>0||t.vy>0||t.state==="jump"||t.state==="juggle")){if(t.state==="jump"){if(t.stateFrame<=6&&i.back&&i.kPressed&&mr(t.fighterId)){t.y=0,t.vy=0,t.vx=0,t.vz=0,this.startAttack(t,"somersault");return}if(i.up&&t.stateFrame>=3&&(t.jumpDur60=t.fighterId==="kage"?44:36),t.stateFrame<=22&&i.pPressed&&this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken&&Math.hypot(e.x-t.x,e.z-t.z)<4.8){const v=t.jumpDur60>=36?Math.max(t.y,.72):0;this.startPounceAttack(t,e,v);return}if(t.jumpDur60>=36&&t.vy<=0&&i.back&&i.k&&(this.pendingLandingBackKick[n]=!0),i.kPressed||t.jumpDur60>=36&&t.vy<=0&&i.back&&i.k&&t.y<=.72){const m=Oa(t.fighterId),v=t.vx*a+t.vz*r,g=Math.hypot(e.x-t.x,e.z-t.z);t.jumpDur60<36?t.jumpAttackKind=v<-.5&&m.hasShortBack?"shortBack":"short":t.vy>0?t.jumpAttackKind=v>.5&&g>=3&&m.hasHighFwd?"highFwd":"highRise":i.back?(t.jumpAttackKind="highBack",this.pendingLandingBackKick[n]=!1):i.forward&&m.hasHighFwd?t.jumpAttackKind="highFwd":t.jumpAttackKind=t.y>.65?"highMid":"highLow",this.startAttack(t,"jk")}else i.pPressed&&(t.jumpAttackKind=t.jumpDur60<36?"short":"highRise",this.startAttack(t,"jp"))}else if(t.state==="attack"&&t.moveId){t.moveFrame++;const m=Bn(t.fighterId,t.moveId);this.emitMoveWhooshIfDue(t,m),t.moveId!=="pounce"&&t.moveId!=="jk"&&t.moveFrame>=m.total60&&(t.state="jump",t.moveId=null,t.stateFrame=0),t.moveId==="pounce"&&(t.moveFrame<=t.pounceHitFrame60?(t.x+=t.pounceStepX,t.z+=t.pounceStepZ):(t.pounceStepX=0,t.pounceStepZ=0),t.vx=0,t.vz=0)}const d=t.state==="attack"&&t.moveId==="pounce"&&t.pounceGravity<0?t.pounceGravity:t.state==="juggle"?s1:Ba;t.vy+=d*re,t.x+=t.vx*re,t.y+=t.vy*re,t.z+=t.vz*re;const p=this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent),c=p?Na:0;if(t.y<=c&&t.vy<=0)if(t.y=c,t.vy=0,t.state==="juggle")t.state="knockdown",t.stateFrame=0,t.downHitTaken=!1,t.postThrowDown=!1,t.airLandBounce=!0,this.dropHeadgearOnKnockdown(t,t.vx*.45,3.4,t.vz*.45),t.vx*=.58,t.vz*=.58,t.juggleCount=0,p?this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!0}):(this.cameraShake=Math.max(this.cameraShake,.045),this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!1}));else if(t.state==="attack"&&t.moveId==="pounce")t.pounceIsHigh&&t.pounceLandedAtFrame===0&&(t.pounceLandedAtFrame=Math.max(1,t.moveFrame)),t.pounceGravity=0,t.vx=0,t.vz=0;else if(t.state==="jump"&&this.pendingLandingBackKick[n])this.pendingLandingBackKick[n]=!1,t.jumpAttackKind="highBack",t.vx=0,t.vz=0,this.startAttack(t,"jk");else if(t.state==="attack"&&t.moveId==="jk"&&t.jumpAttackKind==="highBack"&&t.moveFrame<44)t.vx=0,t.vz=0;else{this.pendingLandingBackKick[n]=!1;const m=t.state==="attack"&&t.moveId==="jk"&&t.jumpAttackKind==="highFwd"&&Oa(t.fighterId).highFwdEndsGrounded;t.state=m?"getup":"idle",m&&(t.getupKind="normal"),t.moveId=null,t.jumpAttackKind=void 0,t.stateFrame=0,t.vx=0,t.vz=0}return}if((t.state==="guard_high"||t.state==="guard_low")&&t.stunFrames>0){t.x+=t.vx*re,t.z+=t.vz*re,Ua(t),t.stunFrames--,t.guardBlockFrames>0&&t.guardBlockFrames--,t.stunFrames<=0&&(t.vx=0,t.vz=0,i.g||(t.state="idle",t.stateFrame=0,t.guardBlockFrames=0));return}if(t.guardBlockFrames>0&&t.guardBlockFrames--,t.state==="hitstun"){t.x+=t.vx*re,t.z+=t.vz*re,Ua(t),t.stunFrames--,t.stunFrames<=0&&(t.state="idle",t.stateFrame=0,t.vx=0,t.vz=0);return}if(t.state==="knockdown"){t.x+=t.vx*re,t.z+=t.vz*re,Ua(t),(t.y>0||t.vy>0)&&(t.vy+=Ba*re,t.y+=t.vy*re,t.y<=0&&t.vy<=0&&(t.y=0,t.vy=0,this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)?this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!0}):this.sfxQueue.push({kind:"matLand",fighterId:t.fighterId,isOutside:!1}))),t.downHitReactFrames>0&&t.downHitReactFrames--;const d=this.autoTestLongDown&&t.slot===1,p=!d&&(i.pPressed||i.kPressed||i.gPressed);d||(i.kPressed?(t.getupMashCount++,t.getupMashCount>=3&&(t.queuedGetup=i.down?"lowKick":"midKick")):i.gPressed||i.up?t.queuedGetup||(t.queuedGetup=t.z>=0?"rollLeft":"rollRight"):i.dashFwdPressed||i.forward?t.queuedGetup||(t.queuedGetup="rollFwd"):(i.backstepPressed||i.back)&&(t.queuedGetup||(t.queuedGetup="rollBack")),p&&(t.stateFrame+=2));const c=t.postThrowDown||t.airLandBounce,m=d?240:c?76:96,v=c?44:60,g=!d&&(t.queuedGetup==="rollFwd"||t.queuedGetup==="rollBack"||t.queuedGetup==="rollLeft"||t.queuedGetup==="rollRight")&&t.stateFrame>=v&&(i.gPressed||i.dashFwdPressed||i.backstepPressed),f=!d&&(t.queuedGetup==="midKick"||t.queuedGetup==="lowKick")&&t.getupMashCount>=3&&t.stateFrame>=v&&(i.kPressed||i.pPressed);if(t.downHitReactFrames===0&&(g||f||t.stateFrame>=m)){const y=t.queuedGetup??"normal";t.state="getup",t.stateFrame=0,t.getupKind=y,t.getupHasHit=!1,t.queuedGetup=null,t.getupMashCount=0,t.postThrowDown=!1,t.airLandBounce=!1,t.downHitReactFrames=0,t.y=0,t.vy=0,t.vx=0,t.vz=0,t.invulnFrames=0,y==="rollFwd"?(t.lastMoveLabel="Wake-Up Forward Roll (B1#136)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):y==="rollBack"?(t.lastMoveLabel="Wake-Up Back Roll (B1#128)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):y==="rollLeft"||y==="rollRight"?(t.lastMoveLabel=y==="rollLeft"?"Wake-Up Left Roll (B1#93)":"Wake-Up Right Roll (B1#92)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):y==="midKick"?t.lastMoveLabel="Wake-Up Mid Kick (B1#119)":y==="lowKick"&&(t.lastMoveLabel="Wake-Up Low Sweep (B1#115)")}return}if(t.state==="getup"){const d=t.getupKind??"normal",p=d1[d];if((d==="midKick"||d==="lowKick")&&(t.stateFrame===26&&this.sfxQueue.push({kind:"whoosh",whooshTier:"heavy"}),!t.getupHasHit&&t.stateFrame>=36&&t.stateFrame<=(d==="midKick"?42:40))){const m=e.x-t.x,v=e.z-t.z,g=Math.hypot(m,v),f=g>.01?(m*Math.sin(t.facingYaw)+v*Math.cos(t.facingYaw))/g:1;if(e.invulnFrames<=0&&e.state!=="knockdown"&&e.state!=="ko"&&e.state!=="ringout"&&e.y<(d==="lowKick"?.35:1)&&g<=1.25&&f>=.1){t.getupHasHit=!0;const M=Math.sin(t.facingYaw),x=Math.cos(t.facingYaw);if(e.y<=.05&&(d==="midKick"&&e.state==="guard_high"||d==="lowKick"&&e.state==="guard_low")){const T=Math.sqrt(.5333328)*.3,S=1+.6*(nr(e.fighterId)*.0166667-1),b=Math.sqrt(2*T/(60*S))*30;e.vx=M*b,e.vz=x*b,e.stunFrames=(Math.floor(16/3)+3)*2,e.guardBlockClipId=d==="lowKick"?175:173,e.guardBlockTotal=20,e.guardBlockFrames=20,this.tickContactKind="guard",this.sfxQueue.push({kind:"guard"})}else{const T=e.state==="attack",k=T?22:16;e.hp=Math.max(0,e.hp-k),this.cameraShake=Math.max(this.cameraShake,.065),e.hp<=0?(e.state="juggle",e.stateFrame=0,e.vx=M*2.8,e.vz=x*2.8,e.vy=3.8,T&&this.sfxQueue.push({kind:"hitCounter"}),this.triggerKo(t,e)):(this.sfxQueue.push({kind:T?"hitCounter":"hitHeavy"}),d==="lowKick"||T?(e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.vx=M*1.9,e.vz=x*1.9):(e.state="hitstun",e.stateFrame=0,e.stunFrames=18,e.hitstunLow=!1,e.vx=M*2.4,e.vz=x*2.4))}}}if(d==="rollFwd"||d==="rollBack"||d==="rollLeft"||d==="rollRight"){const m=Math.cos(t.facingYaw),v=Math.sin(t.facingYaw),g=d==="rollLeft"?1.18:d==="rollRight"?-1.19:0,f=d==="rollFwd"?2.05:d==="rollBack"?-1.08:.38,y=g/p,M=f/p;let x=-y*m+M*v,E=y*v+M*m;if(d==="rollFwd"&&Math.abs(e.y-t.y)<.95){const T=t.x+x,k=t.z+E,S=Math.hypot(e.x-t.x,e.z-t.z),b=Math.hypot(e.x-T,e.z-k);b<xd&&b<S&&(x=0,E=0)}if(t.x+=x,t.z+=E,!this.ringOutEnabled){const T=this.ringHalfExtent-.12;t.x=Math.max(-T,Math.min(T,t.x)),t.z=Math.max(-T,Math.min(T,t.z))}}t.stateFrame>=p&&(t.state="idle",t.stateFrame=0,t.getupKind="normal",t.getupHasHit=!1,t.vx=0,t.vz=0);return}if(t.state==="dash_fwd"){const d=e.x-t.x,p=e.z-t.z,c=Math.hypot(d,p),m=Math.sin(t.facingYaw),v=Math.cos(t.facingYaw);if(i.forward&&c>1.22&&t.stateFrame>=10?(t.vx=m*md,t.vz=v*md):(t.vx*=.92,t.vz*=.92),t.x+=t.vx*re,t.z+=t.vz*re,i.g){t.state=i.down?"guard_low":"guard_high",t.stateFrame=0,t.vx=0,t.vz=0;return}if(i.throwPressed){const g=this.resolveThrowMove(t.fighterId,t.slot,i,!1);if(g&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,g);return}}if(i.pkPressed){this.startAttack(t,"sigPK");return}if(i.kgPressed){this.startAttack(t,"sigKG");return}if(i.pPressed){this.startAttack(t,"dashP");return}if(i.kPressed){this.startAttack(t,"dashK");return}t.stateFrame>=14&&(!i.forward||c<=1.22)&&(t.state="idle",t.stateFrame=0);return}if(t.state==="backstep"){t.x+=t.vx*re,t.z+=t.vz*re,t.vx*=.9,t.vz*=.9,t.stateFrame>=20&&(t.state="idle",t.stateFrame=0);return}if(t.state==="attack"&&t.moveId){t.moveFrame++;const d=qe[t.moveId],p=Bn(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,p),t.moveId==="p1"||t.moveId==="fp"||t.moveId==="bp"||t.moveId==="cp"||t.moveId==="dfP"||t.moveId==="k"||t.moveId==="fk"||t.moveId==="bk"||t.moveId==="ck"||t.moveId==="dfK"){const f=t.moveFrame<=6?this.resolveThrowMove(t.fighterId,t.slot,i,!0):null;if(f&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,f);return}if(t.moveFrame<=4&&(i.pkPressed||i.p&&i.k)){this.startAttack(t,"sigPK");return}if(t.moveFrame<=4&&(i.kgPressed||i.k&&i.g)){this.startAttack(t,i.down&&ll(t.fighterId)?"lowKG":"sigKG");return}}const m=Math.max(1,p.chain60-6),v=Math.min(p.total60-2,p.chain60+8);if(t.moveFrame>=m&&t.moveFrame<=v){if(i.pPressed){const f=us(t.fighterId,t.moveId,"p",{down:i.down,back:i.back,up:i.up});f&&(t.bufferedChain=f)}else if(i.kPressed){const f=us(t.fighterId,t.moveId,"k",{down:i.down,back:i.back,up:i.up});f&&(t.bufferedChain=f)}}if(t.bufferedChain&&t.moveFrame>=p.chain60){const f=t.bufferedChain;this.startAttack(t,f);return}t.moveId==="pounce"?(t.moveFrame<=t.pounceHitFrame60?(t.x+=t.pounceStepX,t.z+=t.pounceStepZ):(t.pounceStepX=0,t.pounceStepZ=0),t.vx=0,t.vz=0):this.applyAttackRootAdvance(t,d,p,a,r,1);const g=t.moveId==="pounce"&&t.pounceIsHigh&&t.pounceLandedAtFrame>0?Math.max(0,t.pounceLandedAtFrame-p.startup60):0;if(t.moveFrame>=p.total60+g){const f=t.moveId;(u=oo(t.fighterId,f))!=null&&u.endsGrounded?(t.state="getup",t.getupKind="normal",t.moveId=null,t.stateFrame=0,t.vx=0,t.vz=0):(t.state="idle",t.moveId=null,t.stateFrame=0)}return}const o=i.throwPressed||i.pPressed&&i.g||i.gPressed&&i.p,l=this.resolveThrowMove(t.fighterId,t.slot,i,!1);if(l){if(this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,l);return}t.vx=0,t.vz=0,t.state=i.g?i.down?"guard_low":"guard_high":"idle";return}if(o){t.vx=0,t.vz=0,t.state=i.g?i.down?"guard_low":"guard_high":"idle";return}if(this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken){const d=Math.hypot(e.x-t.x,e.z-t.z);if(i.pPressed&&i.up&&d<4.8){this.startPounceAttack(t,e,0);return}if(Cl(t.fighterId)&&(e.state==="knockdown"||e.state==="getup"&&(e.getupKind??"normal")==="normal"&&e.stateFrame<40)&&i.pPressed&&!i.g&&(i.down||d<1.38)){this.startAttack(t,"lowDown");return}}if(i.pkPressed||i.pPressed&&i.k||i.kPressed&&i.p){const d=t.fighterId.replace(/-2p$/,"");if((d.startsWith("akira")?"akira":d)==="akira"&&i.forward&&this.recentBackFrames[t.slot]>0){this.recentBackFrames[t.slot]=0,this.startAttack(t,"bp");return}this.startAttack(t,"sigPK");return}if(i.kgPressed||i.kPressed&&i.g||i.gPressed&&i.k){this.startAttack(t,i.down&&ll(t.fighterId)?"lowKG":"sigKG");return}if(i.pPressed){const d=t.fighterId.replace(/-2p$/,""),p=d.startsWith("akira")?"akira":d;i.down&&i.forward?this.startAttack(t,"dfP"):p==="akira"&&i.forward&&this.recentDownFrames[t.slot]>0?(this.recentDownFrames[t.slot]=0,this.startAttack(t,"dfP")):i.down?this.startAttack(t,"cp"):i.forward?this.startAttack(t,"fp"):i.back?this.startAttack(t,"bp"):this.startAttack(t,"p1");return}if(i.kPressed){i.up&&i.back&&mr(t.fighterId)?this.startAttack(t,"somersault"):i.up&&!i.forward&&!i.back&&Oa(t.fighterId).hasUpKCmd36?this.startAttack(t,"sigKG"):i.down&&i.forward?this.startAttack(t,"dfK"):i.down?this.startAttack(t,"ck"):i.forward?this.startAttack(t,"fk"):i.back?this.startAttack(t,"bk"):this.startAttack(t,"k");return}if(i.g){t.vx=0,t.vz=0,t.state=i.down?"guard_low":"guard_high";return}if(i.up){t.state="jump",t.stateFrame=0,t.jumpDur60=0,t.vy=a1;const d=i.forward?2.85:i.back?-2.25:0;t.vx=a*d,t.vz=r*d,this.sfxQueue.push({kind:"whoosh"});return}if(i.dashFwdPressed){t.state="dash_fwd",t.stateFrame=0,t.vx=a*fd,t.vz=r*fd;return}if(i.backstepPressed){t.state="backstep",t.stateFrame=0,t.vx=-a*gd,t.vz=-r*gd;return}if(i.down){t.vx=0,t.vz=0,t.state="crouch";return}if(i.forward){const[d]=vd(t.fighterId);t.state="walk_fwd",t.vx=a*d,t.vz=r*d,t.x+=t.vx*re,t.z+=t.vz*re;return}if(i.back){const[,d]=vd(t.fighterId);t.state="walk_back",t.vx=-a*d,t.vz=-r*d,t.x+=t.vx*re,t.z+=t.vz*re;return}t.vx=0,t.vz=0,t.state!=="idle"&&(t.state="idle",t.stateFrame=0)}stepFighterPhysicsOnly(t){if(t.stateFrame++,t.state==="attack"&&t.moveId){t.moveFrame++;const e=qe[t.moveId],i=Bn(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,i),t.moveId!=="pounce"&&t.y<=.01){const a=Math.sin(t.facingYaw),r=Math.cos(t.facingYaw);if(this.applyAttackRootAdvance(t,e,i,a,r,.45),!this.ringOutEnabled){const o=this.ringHalfExtent-.16;t.x=Math.max(-o,Math.min(o,t.x)),t.z=Math.max(-o,Math.min(o,t.z))}}const n=t.moveId==="pounce"&&t.pounceIsHigh&&t.pounceLandedAtFrame>0?Math.max(0,t.pounceLandedAtFrame-i.startup60):0;t.moveFrame>=i.total60+n&&(t.state=t.y>.01?"jump":"idle",t.moveId=null,t.stateFrame=0)}else(t.state==="dash_fwd"&&t.stateFrame>=14||t.state==="backstep"&&t.stateFrame>=15||t.state==="getup"&&t.stateFrame>=22)&&(t.state="idle",t.stateFrame=0);if(t.state==="ringout"){if(t.ringoutKind==="fwd"||t.ringoutKind==="back"||t.ringoutKind==="downFwd"||t.ringoutKind==="downBack"){t.vx=0,t.vz=0,t.y=0,t.vy=0;return}t.vy+=Ba*1.15*re,t.vx*=.985,t.vz*=.985,t.x+=t.vx*re,t.y+=t.vy*re,t.z+=t.vz*re;const e=this.ringHalfExtent+.95;if(Math.abs(t.x)>=Math.abs(t.z)){const i=Math.sign(t.x)||1;Math.abs(t.x)<e&&t.y<.05&&(t.x+=i*4.2*re,Math.abs(t.x)>e&&(t.x=i*e))}else{const i=Math.sign(t.z)||1;Math.abs(t.z)<e&&t.y<.05&&(t.z+=i*4.2*re,Math.abs(t.z)>e&&(t.z=i*e))}t.y<=Na&&(t.y=Na,Math.abs(t.vy)>1.8?(t.vy=-t.vy*.34,t.vx*=.48,t.vz*=.48,this.cameraShake=Math.max(this.cameraShake,.055),this.sfxQueue.push({kind:"matLand"})):(t.vy=0,t.vx*=.72,t.vz*=.72));return}if(t.y>0||t.vy!==0){t.vy+=Ba*re,t.x+=t.vx*re,t.y+=t.vy*re,t.z+=t.vz*re;const i=this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)?Na:0;t.y<=i&&(t.y=i,t.vy=0,t.vx*=.58,t.vz*=.58,t.hp<=0?(t.state="ko",t.stateFrame=0,t.postThrowDown=!1,t.airLandBounce=!0):t.state==="jump"&&(t.state="idle",t.stateFrame=0))}else t.x+=t.vx*re,t.z+=t.vz*re,Ua(t)}canThrowOpponent(t,e){return this.activeThrow||e.y>.25||e.state==="knockdown"||e.state==="ko"||e.state==="ringout"||e.state==="thrown"||e.state==="throw_exec"||e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck")?!1:Math.hypot(e.x-t.x,e.z-t.z)<=1.24}resolveThrowMove(t,e,i,n){const a=t.replace(/-2p$/,""),r=a.startsWith("akira")?"akira":a,o=this.recentBackFrames[e]>0,l=this.recentDownFrames[e]>0;return!n&&(r==="wolf"||r==="dural")&&i.pPressed&&i.forward&&o&&l&&Hs(r,"throwBF")?(this.recentBackFrames[e]=0,this.recentDownFrames[e]=0,"throwBF"):!n&&(r==="jeffry"||r==="dural")&&i.down&&i.forward&&(i.pkPressed||i.pPressed&&i.k||i.kPressed&&i.p)&&Hs(r,"throwBF")?"throwBF":(n?i.throwPressed||i.p&&i.g:i.throwPressed||i.pPressed&&i.g||i.gPressed&&i.p)?i.forward&&o&&Hs(r,"throwBF")?(this.recentBackFrames[e]=0,"throwBF"):i.forward?Hs(r,"throwF")?"throwF":"throw":i.back?Hs(r,"throwB")?"throwB":"throw":r==="akira"?null:"throw":null}getMoveWhooshTier(t){switch(t){case"p1":case"p2":case"cp":case"jp":return"light";case"pppk":case"pppkLow":case"ppbpK":case"ppk":case"kk":case"bk":case"bp":case"dfP":case"dfK":case"dashP":case"dashK":case"sigPK":case"sigKG":case"somersault":case"pounce":return"heavy";default:return"medium"}}getV60MoveVoiceRow(t,e){var a;const i=t.replace(/-2p$/,""),n=i.startsWith("akira")?"akira":i;return(a=ni.V60_MOVE_VOICE_ROW[n])==null?void 0:a[e]}getV60HitSfxIdx(t,e){var a;const i=t.replace(/-2p$/,""),n=i.startsWith("akira")?"akira":i;return((a=ni.V60_MOVE_HIT_SFX_IDX[n])==null?void 0:a[e])??0}emitMoveWhooshIfDue(t,e){if(t.moveWhooshPlayed||!t.moveId)return;if(t.moveId==="throw"||t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"){if(t.moveFrame<4)return}else{const n=Math.max(1,e.startup60-5);if(t.moveFrame<n)return}t.moveWhooshPlayed=!0;const i=this.getV60MoveVoiceRow(t.fighterId,t.moveId);this.sfxQueue.push({kind:"whoosh",whooshTier:this.getMoveWhooshTier(t.moveId),fighterId:i!==void 0?t.fighterId:void 0,voiceRow:i})}sampleClipRootXZ(t,e){const i=t.frameCount;if(i<=1)return[t.channels[0]??0,t.channels[2*i]??0];const n=Math.max(0,Math.min(i-1.0001,e)),a=Math.floor(n),r=Math.min(i-1,a+1),o=n-a,l=t.channels[a]+(t.channels[r]-t.channels[a])*o,h=2*i,u=t.channels[h+a]+(t.channels[h+r]-t.channels[h+a])*o;return[l,u]}sampleClipRootXYZ(t,e){const i=t.frameCount;if(i<=1)return[t.channels[0]??0,t.channels[i]??0,t.channels[2*i]??0];const n=Math.max(0,Math.min(i-1.0001,e)),a=Math.floor(n),r=Math.min(i-1,a+1),o=n-a,l=t.channels[a]+(t.channels[r]-t.channels[a])*o,h=t.channels[i+a]+(t.channels[i+r]-t.channels[i+a])*o,u=2*i,d=t.channels[u+a]+(t.channels[u+r]-t.channels[u+a])*o;return[l,h,d]}applyAttackRootAdvance(t,e,i,n,a,r){if(t.attackUseRomRoot&&this.motionCatalog&&t.moveId){const o=od(this.motionCatalog,t.fighterId,t.moveId,!!t.p1IsFar);if(o){const[l,h]=this.sampleClipRootXZ(o,t.moveFrame*.5),u=l-(t.attackPrevRootX??l),d=h-(t.attackPrevRootZ??h);t.attackPrevRootX=l,t.attackPrevRootZ=h;const p=Math.cos(t.facingYaw),c=Math.sin(t.facingYaw);t.x+=-u*p+d*c,t.z+=u*c+d*p;return}}if(t.moveFrame<=i.activeEnd60&&e.lungeSpeed>0){const o=e.lungeSpeed*r*(1-t.moveFrame/(i.activeEnd60+4));t.x+=n*o*re,t.z+=a*o*re}}startAttack(t,e){const i=t.state==="attack"?t.moveId:null,n=!!t.p1IsFar,a=t.attackPrevRootX??0,r=t.attackPrevRootZ??0;t.state="attack",t.stateFrame=0,t.moveId=e,t.moveFrame=0,t.moveHasHit=!1,t.moveWhooshPlayed=!1,t.moveHitCount=0,t.guardBlockFrames=0,t.bufferedChain=null,t.lastMoveLabel=vh(t.fighterId,e);const o=t.slot===0?this.p2:this.p1;if(t.p1IsFar=e==="p1"&&Math.hypot(o.x-t.x,o.z-t.z)>1.5,t.attackUseRomRoot=!1,t.attackPrevRootX=0,t.attackPrevRootZ=0,this.motionCatalog&&e!=="pounce"&&e!=="jp"&&e!=="jk"){const l=od(this.motionCatalog,t.fighterId,e,t.p1IsFar);if(l&&l.frameCount>1){const h=l.frameCount,u=2*h,d=l.channels[u];let p=d;for(let c=1;c<h;c++){const m=l.channels[u+c];m>p&&(p=m)}(p-d>=.025||e==="somersault")&&(t.attackUseRomRoot=!0,(e==="p2"&&i==="p1"&&!n||e==="p3"&&i==="p2")&&d>r?(t.attackPrevRootX=a,t.attackPrevRootZ=r):(t.attackPrevRootX=l.channels[0],t.attackPrevRootZ=d))}}}startPounceAttack(t,e,i=0){this.startAttack(t,"pounce");const n=Bn(t.fighterId,"pounce"),a=i>.04;t.pounceIsHigh=a,t.pounceLandedAtFrame=0;const r=e.x-t.x,o=e.z-t.z,l=Math.hypot(r,o),h=l>.001?r/l:Math.sin(t.facingYaw),u=l>.001?o/l:Math.cos(t.facingYaw),d=e.x-h*.45,p=e.z-u*.45,c=d-t.x,m=p-t.z,v=ni.V60_POUNCE_208_278[t.fighterId];if(a&&v){const f=v.highG669*9.80001,y=v.high170A+2,M=y/30,x=y*2;t.y=i,t.vy=.5*f*M+(0-i)/M,t.pounceGravity=-f,t.pounceHitFrame60=x,t.pounceStepX=c/x,t.pounceStepZ=m/x}else{const g=v?v.shortHit30*2:n.startup60,f=Math.max(1,Math.max(n.startup60,g)-t.moveFrame+1);t.pounceHitFrame60=Math.max(n.startup60,g),t.pounceStepX=c/f,t.pounceStepZ=m/f,t.y=0,t.vy=0,t.pounceGravity=0}t.vx=0,t.vz=0,t.lastMoveLabel=a?"大ジャンプダウン攻撃 (↑+P)":"ダウン攻撃 (↑+P)",l>.15&&(t.facingYaw=Math.atan2(r,o))}resolveBodyCollision(t=null,e=null){if(this.activeThrow||this.p1.state==="ringout"||this.p2.state==="ringout"||this.p1.state==="throw_exec"||this.p2.state==="throw_exec"||this.p1.state==="thrown"||this.p2.state==="thrown"||this.p1.state==="attack"&&this.p1.moveId==="pounce"||this.p2.state==="attack"&&this.p2.moveId==="pounce"||Math.abs(this.p1.y-this.p2.y)>.65)return;const i=this.p2.x-this.p1.x,n=this.p2.z-this.p1.z,a=Math.hypot(i,n),r=a>.001?i/a:Math.sin(this.p1.facingYaw),o=a>.001?n/a:Math.cos(this.p1.facingYaw),l=this.p1.state==="knockdown"||this.p1.state==="getup"||this.p1.state==="ko",h=this.p2.state==="knockdown"||this.p2.state==="getup"||this.p2.state==="ko",u=this.p1.state==="attack",d=this.p2.state==="attack",p=this.p1.state==="crouch"||this.p2.state==="crouch"||this.p1.state==="guard_low"||this.p2.state==="guard_low";let c=0;if(t&&e&&!l&&!h&&a<1.8){const m=u&&this.tickContactKind!=="guard"&&this.p1.moveId!==null&&(qe[this.p1.moveId].activeLimb==="wristL"||qe[this.p1.moveId].activeLimb==="wristR"),v=u&&this.tickContactKind!=="guard"&&this.p1.moveId!==null&&(qe[this.p1.moveId].activeLimb==="ankleL"||qe[this.p1.moveId].activeLimb==="ankleR"),g=d&&this.tickContactKind!=="guard"&&this.p2.moveId!==null&&(qe[this.p2.moveId].activeLimb==="wristL"||qe[this.p2.moveId].activeLimb==="wristR"),f=d&&this.tickContactKind!=="guard"&&this.p2.moveId!==null&&(qe[this.p2.moveId].activeLimb==="ankleL"||qe[this.p2.moveId].activeLimb==="ankleR");for(let x=0;x<30;x++){const[E,T,k,S,,b]=ps[x],_=b==="arm"&&m||b==="leg"&&v;Md[x]=_?1:0,_||(je.set(T,k,S).applyMatrix4(t.joints[E].matrixWorld),fs[x*3]=je.x,fs[x*3+1]=je.y,fs[x*3+2]=je.z);const C=b==="arm"&&g||b==="leg"&&f;yd[x]=C?1:0,C||(je.set(T,k,S).applyMatrix4(e.joints[E].matrixWorld),Si[x*3]=je.x,Si[x*3+1]=je.y,Si[x*3+2]=je.z)}let y=0;for(let x=0;x<30;x++){if(Md[x])continue;const E=fs[x*3],T=fs[x*3+1],k=fs[x*3+2],S=ps[x][4];for(let b=0;b<30;b++){if(yd[b])continue;const _=Si[b*3],C=Si[b*3+1],F=Si[b*3+2],L=S+ps[b][4],z=E-_,Y=T-C,U=k-F,V=z*z+Y*Y+U*U;if(V<L*L){const H=L-Math.sqrt(V);H>y&&(y=H)}}}const M=this.tickContactKind==="hit"?.5:1;c=Math.max(Math.max(0,.2-a),y*M)}else c=Math.max(0,(l||h?.62:p?l1:xd)-a);if(!(c<=5e-4))if(h&&!l)this.p1.x-=r*c,this.p1.z-=o*c;else if(l&&!h)this.p2.x+=r*c,this.p2.z+=o*c;else if(u!==d)u?(this.p2.x+=r*c,this.p2.z+=o*c):(this.p1.x-=r*c,this.p1.z-=o*c);else{const m=c*.5;this.p1.x-=r*m,this.p1.z-=o*m,this.p2.x+=r*m,this.p2.z+=o*m}}checkRingOut(){const t=this.ringHalfExtent;if(!this.ringOutEnabled){for(const e of[this.p1,this.p2])e.x=Math.max(-t,Math.min(t,e.x)),e.z=Math.max(-t,Math.min(t,e.z));return}for(const[e,i]of[[this.p1,this.p2],[this.p2,this.p1]]){const n=e.state==="knockdown"||e.state==="ko",a=n?t-.14:t;if(Math.abs(e.x)>a||Math.abs(e.z)>a){const r=!n&&(e.y>.08||e.vy>.5||e.state==="attack"||e.state==="juggle"||e.state==="jump"||e.state==="getup"||e.state==="throw_exec"||e.state==="thrown"),o=Math.max(Math.abs(e.x),Math.abs(e.z))>t+.22;e.state="ringout",e.stateFrame=0;const l=Math.abs(e.x)>=Math.abs(e.z)?Math.sign(e.x):0,h=Math.abs(e.z)>Math.abs(e.x)?Math.sign(e.z):0,u=Math.abs(e.x)>a?Math.sign(e.x):Math.sign(e.vx),d=Math.abs(e.z)>a?Math.sign(e.z):Math.sign(e.vz),p=u*Math.sin(e.facingYaw)+d*Math.cos(e.facingYaw);if(r||o){e.ringoutKind="air";const c=l,m=h;c!==0&&Math.abs(e.x)<t+.45&&(e.x=c*(t+.45)),m!==0&&Math.abs(e.z)<t+.45&&(e.z=m*(t+.45)),e.vx=c!==0?c*Math.max(2.6,Math.abs(e.vx)):e.vx*.7,e.vz=m!==0?m*Math.max(2.6,Math.abs(e.vz)):e.vz*.7,e.y>=-.02&&e.vy>=0&&(e.vy=Math.min(e.vy,.4))}else if(n){e.ringoutKind=p>=0?"downFwd":"downBack";const c=Math.atan2(l,h);e.facingYaw=e.ringoutKind==="downFwd"?c:c+Math.PI,l!==0&&(e.x=l*(t-.02)),h!==0&&(e.z=h*(t-.02)),e.vx=0,e.vz=0,e.y=0,e.vy=0}else{e.ringoutKind=p>=0?"fwd":"back";const c=Math.atan2(l,h);e.facingYaw=e.ringoutKind==="fwd"?c:c+Math.PI,e.vx=0,e.vz=0,e.y=0,e.vy=0}i.wins++,this.roundWinnerSlot=i.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ringout",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.bannerTitle="RING OUT!",this.bannerSub=`${i.name} TAKES ROUND ${this.roundNumber}`,this.cameraShake=0,this.sfxQueue.push({kind:"ringOut"});return}}}checkAttackHit(t,e,i,n){var zt;if(t.state!=="attack"||!t.moveId||t.moveHasHit)return;const a=this.phase==="round_end"&&this.roundEndCause==="ko"&&e.state==="ko";if(e.invulnFrames>0||e.state==="ringout"||e.state==="ko"&&!a)return;const r=qe[t.moveId],o=Bn(t.fighterId,t.moveId),l=r.isPounce&&t.pounceIsHigh?t.pounceLandedAtFrame>0?t.pounceLandedAtFrame:t.pounceHitFrame60:0,h=l>0?Math.max(8,l-3):o.startup60,u=l>0?Math.max(o.activeEnd60,l+18):r.isPounce?Math.max(o.activeEnd60,o.startup60+14):o.activeEnd60;if(t.moveFrame<h||t.moveFrame>=u)return;if(r.hitsDowned&&(e.state==="knockdown"||a||r.isPounce&&e.state==="getup"||e.state==="getup"&&(e.getupKind??"normal")==="normal"&&e.stateFrame<40||e.state==="juggle"&&e.y<.35)){if(!r.hitsDowned||r.isPounce&&t.pounceIsHigh&&t.y>.45)return;const rt=t.fighterId.startsWith("akira")&&(t.moveId==="lowDown"||t.moveId==="pounce"),ft=rt?2:1;if(t.moveHitCount>=ft||!a&&(!rt&&e.downHitTaken||rt&&t.moveHitCount===0&&e.downHitTaken))return;if(rt){const mt=t.moveId==="lowDown"?17:l>0?l:40,it=t.moveId==="lowDown"?29:l>0?l+10:50;if(t.moveHitCount===0&&t.moveFrame<mt||t.moveHitCount===1&&t.moveFrame<it)return}let lt=!1;if(i&&n){n.joints.torso.getWorldPosition(Ks),n.joints.pelvis.getWorldPosition(Ws),n.joints.head.getWorldPosition(Vs);const mt=r.isPounce?["ankleL","ankleR","wristL","wristR","pelvis"]:["wristR","wristL","ankleR","ankleL"],it=r.isPounce?.78:.72;let gt=1/0;for(const Tt of mt){i.joints[Tt].getWorldPosition(ei);const St=Math.min(ei.distanceTo(Ks),ei.distanceTo(Ws),ei.distanceTo(Vs));if(St<gt&&(gt=St,Ui.copy(ei)),St<=it){lt=!0;break}}if(!lt&&r.isPounce){n.joints.kneeL.getWorldPosition(ms);for(const Tt of["ankleL","ankleR","wristR"])if(i.joints[Tt].getWorldPosition(ei),ei.distanceTo(ms)<=.68){lt=!0,Ui.copy(ei);break}}}else{const mt=e.x-t.x,it=e.z-t.z,gt=Math.hypot(mt,it),Tt=gt>.01?(mt*Math.sin(t.facingYaw)+it*Math.cos(t.facingYaw))/gt:1,St=r.isPounce?1.05:.96;gt<=St&&(gt<.5||Tt>=.15)&&(lt=!0,Ui.set(e.x,.25,e.z))}if(!lt)return;if(!a&&(e.state==="juggle"||e.state==="getup")&&(e.state="knockdown",e.stateFrame=18,e.getupKind="normal",e.getupHasHit=!1,e.queuedGetup=null,e.getupMashCount=0,e.invulnFrames=0,e.y=0,e.vy=0,e.juggleCount=0),t.moveHitCount++,t.moveHitCount>=ft)t.moveHasHit=!0;else if(rt&&!a){const mt=this.autoTestLongDown&&e.slot===1?240:e.postThrowDown?42:56;e.stateFrame=Math.min(e.stateFrame,mt-22)}if(!a){e.downHitTaken=!0;const mt=this.autoTestLongDown&&e.slot===1?182:18;e.stateFrame=Math.min(e.stateFrame,mt)}const Ut=e.x-t.x,dt=e.z-t.z,R=Math.hypot(Ut,dt),w=R>.001?Ut/R:Math.sin(t.facingYaw),N=R>.001?dt/R:Math.cos(t.facingYaw);e.vy=0,e.y=0,e.vx=w*(r.isPounce?1.1:.7),e.vz=N*(r.isPounce?1.1:.7),e.downHitReactFrames=26,e.airLandBounce=!0,e.postThrowDown=!1,this.sparkQueue.push({x:e.x,y:.25,z:e.z,kind:"heavy"});const $=r.isPounce?ni.V60_POUNCE_208_278[t.fighterId]:void 0,tt=oo(t.fighterId,t.moveId),Z=$?t.pounceIsHigh?$.highDmg:$.shortDmg:tt?tt.romDamage:null,Mt=Z!==null?Math.max(1,Math.round(Z*(e.maxHp/160))):r.damage,bt=rt?t.moveHitCount===1?Math.round(Mt*.55):Math.max(6,Mt-Math.round(Mt*.55)+4):Mt;a||(e.hp=Math.max(0,e.hp-bt)),t.comboCount++,t.comboTimer=55;const pt=rt&&t.moveHitCount===2?"2 HIT DOWN ATTACK!":"DOWN ATTACK!";t.slot===0?(this.calloutP1=pt,this.calloutTimerP1=55):(this.calloutP2=pt,this.calloutTimerP2=55),this.hitstopFrames=0,this.cameraShake=.12,!a&&e.hp<=0?this.triggerKo(t,e):this.sfxQueue.push({kind:"hitHeavy"});return}if(!(r.hitsDowned&&!r.isPounce)){if(r.isPounce)return}if(r.isThrow){if(this.activeThrow||e.y>.25||e.state==="thrown"||e.state==="throw_exec"||Math.hypot(e.x-t.x,e.z-t.z)>1.24)return;const ft=t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"?t.moveId:"throw";t.moveHasHit=!0,this.startSynchronizedThrow(t,e,ft);return}const p=oo(t.fighterId,t.moveId),c=p&&p.hitLevel!=="throw"&&p.hitLevel!=="down"?p.hitLevel:r.hitLevel;let m=p?p.romDamage:null;if(t.moveId==="jk"){const rt=Oa(t.fighterId);m=t.jumpAttackKind==="short"?rt.shortDmg:t.jumpAttackKind==="shortBack"?rt.shortBackDmg:t.jumpAttackKind==="highFwd"?rt.highFwdDmg:t.jumpAttackKind==="highBack"?rt.highBackDmg:t.jumpAttackKind==="highMid"||t.jumpAttackKind==="highLow"?30:rt.highDmg}const v=m!==null?Math.max(1,Math.round(m*(e.maxHp/160))):r.damage,g=e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck");if(c==="high"&&g&&e.y<=.05)return;if(!(t.moveId==="bk"||t.moveId==="pppk"||t.moveId==="pppkLow"||t.moveId==="dfK"||t.moveId==="lowKG"||t.moveId==="somersault")){const rt=e.x-t.x,ft=e.z-t.z,lt=Math.hypot(rt,ft);if(lt>.25&&(rt*Math.sin(t.facingYaw)+ft*Math.cos(t.facingYaw))/lt<-.15)return}if(n)n.joints.head.getWorldPosition(Vs),n.joints.torso.getWorldPosition(Ks),n.joints.pelvis.getWorldPosition(Ws);else{const rt=g?-.42:0;Vs.set(e.x,e.y+1.55+rt,e.z),Ks.set(e.x,e.y+1.15+rt,e.z),Ws.set(e.x,e.y+.78+rt*.6,e.z)}const y=(rt,ft,lt)=>{const Ut=lt.x-ft.x,dt=lt.y-ft.y,R=lt.z-ft.z,w=Ut*Ut+dt*dt+R*R;if(w<1e-6)return rt.distanceTo(ft);const N=Math.max(0,Math.min(1,((rt.x-ft.x)*Ut+(rt.y-ft.y)*dt+(rt.z-ft.z)*R)/w)),$=ft.x+Ut*N,tt=ft.y+dt*N,Z=ft.z+R*N;return Math.hypot(rt.x-$,rt.y-tt,rt.z-Z)},M=Math.min(.11,r.hitRadius*.62),x=p&&p.romReachM>0?Math.min(.16,Math.max(.04,(p.romReachM-.6)*.14+.04)):Math.min(.07,r.reachOffset*.45),E=e.state==="guard_high",T=E?.23:.13,k=E?.27:.17,S=E?.23:.15;let b=!1;if(i&&n){const rt=p&&p.limb>0&&((zt=Ln[p.limb])!=null&&zt.length)?Ln[p.limb]:r.activeLimb==="wristR"?Ln[5]:r.activeLimb==="wristL"?Ln[6]:r.activeLimb==="ankleR"?Ln[9]:r.activeLimb==="ankleL"?Ln[10]:Ln[16];for(let dt=0;dt<30;dt++){const[R,w,N,$]=ps[dt];je.set(w,N,$).applyMatrix4(n.joints[R].matrixWorld),Si[dt*3]=je.x,Si[dt*3+1]=je.y,Si[dt*3+2]=je.z}const ft=e.state==="guard_high"||e.state==="guard_low",lt=ft?.035:0;let Ut=1/0;for(let dt=0;dt<rt.length;dt++){const R=rt[dt],[w,N,$,tt,Z]=ps[R];je.set(N,$,tt).applyMatrix4(i.joints[w].matrixWorld);const Mt=je.x,bt=je.y,pt=je.z;for(let mt=0;mt<30;mt++){if(!ft&&(mt===5||mt===6||mt===7||mt===10||mt===11||mt===12)||!ft&&c==="high"&&mt>=14||!ft&&c==="mid"&&(mt>=17&&mt<=21||mt>=25))continue;const it=Si[mt*3],gt=Si[mt*3+1],Tt=Si[mt*3+2],St=Z+ps[mt][4]+lt,vt=Mt-it,Ht=bt-gt,Nt=pt-Tt,Zt=vt*vt+Ht*Ht+Nt*Nt;if(Zt<St*St){const B=Math.sqrt(Zt)-St;B<Ut&&(Ut=B,Ui.set((Mt+it)*.5,(bt+gt)*.5,(pt+Tt)*.5)),b=!0}}if(b)break}}else{const rt=Math.sin(t.facingYaw),ft=Math.cos(t.facingYaw),lt=r.activeLimb==="ankleL"||r.activeLimb==="ankleR",Ut=p&&p.romReachM>0?p.romReachM:(lt?.88:.74)+x,dt=c==="low"?.35:c==="high"?1.38:1.05;ms.set(t.x+rt*.15,t.y+dt,t.z+ft*.15),ei.set(t.x+rt*Ut,t.y+dt,t.z+ft*Ut),Ui.copy(ei);const R=y(Vs,ms,ei)<M+T,w=y(Ks,ms,ei)<M+k,N=y(Ws,ms,ei)<M+S,$=Math.hypot(ei.x-e.x,ei.z-e.z),tt=c==="low"&&e.y<.25&&$<M+.15;b=R||w||N||tt}if(!b)return;t.moveHasHit=!0;const _=e.y<=.05&&(e.state==="guard_high"&&(c==="high"||c==="mid")||e.state==="guard_low"&&c==="low"),C=Math.sin(t.facingYaw),F=Math.cos(t.facingYaw);if(_){const rt=p?p.limb!==5&&p.limb!==6:r.activeLimb==="ankleL"||r.activeLimb==="ankleR",ft=p&&p.reactIdx>0?c1[p.reactIdx]:void 0,lt=e.state==="guard_low"?rt?175:176:v>=35?188:ft??(c==="high"?rt?166:170:173),Ut=lt===188?40:20;e.guardBlockClipId=lt,e.guardBlockTotal=Ut,e.guardBlockFrames=Ut;const dt=Math.sqrt(Math.max(1,v)*.0333333)*.3,w=1+.6*(nr(e.fighterId)*.0166667-1),N=Math.sqrt(2*dt/(60*w))*30;e.vx=C*N,e.vz=F*N,e.stunFrames=(Math.floor(v/3)+3)*2,this.tickContactKind="guard",this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,v>=25?.045:.025),this.sparkQueue.push({x:Ui.x,y:Ui.y,z:Ui.z,kind:"guard"}),this.sfxQueue.push({kind:"guard"});return}this.tickContactKind="hit";const L=e.state==="attack"||e.state==="getup"&&(e.getupKind==="midKick"||e.getupKind==="lowKick"),z=e.state==="juggle",Y=!z&&(e.y>.12||e.state==="jump");let U=v;(L||Y)&&(U=Math.floor(U*3/2)),e.hp=Math.max(0,e.hp-U),t.comboCount++,t.comboTimer=55;const V=t.comboCount>=2?`${t.comboCount} HIT COMBO!`:L?"COUNTER HIT!":"";V&&(t.slot===0?(this.calloutP1=V,this.calloutTimerP1=54):(this.calloutP2=V,this.calloutTimerP2=54));const H=p?p.limb===5||p.limb===6:r.activeLimb==="wristL"||r.activeLimb==="wristR",at=e.fighterId.startsWith("dural"),q=this.getV60HitSfxIdx(t.fighterId,t.moveId),Q=r.sfxHeavy||L||U>=20;this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,Q?.085:.035),this.sparkQueue.push({x:Ui.x,y:Ui.y,z:Ui.z,kind:Q?"heavy":"hit"});const ct={damage:U,isKick:!H,defenderIsDural:at,hitSfxIdx:q},X=1+.6*(nr(e.fighterId)*.0166667-1);let K=Math.sqrt(Math.max(1,U)*.0333333)*.3;const et=_d[(p==null?void 0:p.kbIdx)??0]??_d[0];let nt=et[0],xt=K*et[1];t.fighterId.startsWith("akira")&&(nt+=1536,xt*=1.2),L&&(nt+=3584,xt*=1.2),nt>13824&&(nt=13824);const At=Math.sqrt(2*xt/(60*X))*30,It=nt/65536*Math.PI*2,Ot=At*Math.sin(It),wt=At*Math.cos(It);if(a){e.state="juggle",e.stateFrame=0,e.vx=C*Math.min(2.2,wt),e.vz=F*Math.min(2.2,wt),e.vy=Math.max(2.2,Ot),this.sfxQueue.push({kind:Q?"hitHeavy":"hitLight",...ct});return}if(e.hp<=0){this.hitstopFrames=0,e.state="juggle",e.stateFrame=0,e.vx=C*wt,e.vz=F*wt,e.vy=Math.max(2.4,Ot),this.dropHeadgearOnKnockdown(e,C*2,3.6,F*2),L&&this.sfxQueue.push({kind:"hitCounter",...ct}),this.triggerKo(t,e);return}this.sfxQueue.push({kind:L?"hitCounter":Q?"hitHeavy":"hitLight",...ct});const Gt=z||Y||((p==null?void 0:p.kdE)??!1)||U>=30;if(Gt&&c==="low"&&!z&&!Y)e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.y=0,e.vy=0,e.vx=C*(At*.55),e.vz=F*(At*.55),this.dropHeadgearOnKnockdown(e,C*1.4,3.2,F*1.4);else if(Gt)e.state="juggle",e.stateFrame=0,e.juggleCount=z?e.juggleCount+1:1,e.vy=Math.max(1.8,Ot),e.vx=C*wt,e.vz=F*wt,e.y<.08&&(e.y=.08);else{const rt=Math.sqrt(2*K/(60*X))*30;e.state="hitstun",e.stateFrame=0,e.stunFrames=(Math.floor(U*4/10)+2)*2,e.hitstunLow=c==="low",e.vx=C*rt,e.vz=F*rt}}startSynchronizedThrow(t,e,i="throw"){const n=dl(t.fighterId,i),a=n.meta,r=e.x-t.x,o=e.z-t.z,l=r*r+o*o>4e-4?Math.atan2(r,o):t.facingYaw;t.state="throw_exec",t.stateFrame=0,t.moveId=null,t.moveFrame=0,t.bufferedChain=null,t.activeThrowSlot=i,t.y=0,t.vx=0,t.vy=0,t.vz=0,t.facingYaw=l,t.comboCount=1,t.comboTimer=a.total30*2+20,e.state="thrown",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.bufferedChain=null,e.throwAttackerId=t.fighterId,e.activeThrowSlot=i,e.x=t.x,e.z=t.z,e.y=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=l,e.juggleCount=0;const h=t.fighterId.replace(/-2p$/,""),u=i==="throwBF"&&(h==="wolf"||h==="dural")?"GIANT SWING!":i==="throwBF"&&h==="jeffry"?"SPLASH MOUNTAIN!":i==="throwB"&&h==="kage"?"TENFOOT TOSS!":"THROW!";t.slot===0?(this.calloutP1=u,this.calloutTimerP1=72):(this.calloutP2=u,this.calloutTimerP2=72);const d=this.motionCatalog?n.atk.bank===1?this.motionCatalog.bank1.get(n.atk.id):this.motionCatalog.bank2.get(n.atk.id):void 0,p=this.motionCatalog?n.def.bank===1?this.motionCatalog.bank1.get(n.def.id):this.motionCatalog.bank2.get(n.def.id):void 0;this.activeThrow={attackerSlot:t.slot,defenderSlot:e.slot,attackerId:t.fighterId,throwSlot:i,originX:t.x,originZ:t.z,yaw:l,frame:0,duration60:Math.max(30,a.total30*2),slam60:Math.max(10,Math.min(a.total30*2-4,a.slam30*2)),slamDone:!1,extraHit60:a.extraHit30?a.extraHit30*2:-1,extraHitDone:!1,atkEnd:a.atkEnd,defEnd:a.defEnd,defEndKdYawOffset:a.defEndKdYawOffset,atkEndsGrounded:a.atkEndsGrounded,damage:a.damage,atkClip:d,defClip:p,firstOutSlot:-1};const c=this.getV60MoveVoiceRow(t.fighterId,i);this.sfxQueue.push({kind:"throw",fighterId:c!==void 0?t.fighterId:void 0,voiceRow:c})}stepActiveThrow(){const t=this.activeThrow;if(!t)return;const e=t.attackerSlot===0?this.p1:this.p2,i=t.defenderSlot===0?this.p1:this.p2;t.frame++,e.stateFrame=t.frame,i.stateFrame=t.frame,e.x=t.originX,e.z=t.originZ,e.facingYaw=t.yaw,i.x=t.originX,i.z=t.originZ,i.facingYaw=t.yaw;const n=Math.cos(t.yaw),a=Math.sin(t.yaw),r=(b,_)=>[t.originX+-b*n+_*a,t.originZ+b*a+_*n],o=this.ringHalfExtent,l=(b,_)=>this.ringOutEnabled&&(Math.abs(b)>o||Math.abs(_)>o);let h=t.originX,u=1,d=t.originZ,p=t.originX,c=1,m=t.originZ,v=!1;if(t.atkClip&&t.defClip){v=!0;const b=t.frame*.5,[_,C,F]=this.sampleClipRootXYZ(t.atkClip,b),[L,z,Y]=this.sampleClipRootXYZ(t.defClip,b);if([h,d]=r(_,F),[p,m]=r(L,Y),u=C,c=z,t.firstOutSlot===-1&&this.ringOutEnabled&&t.frame>=t.slam60-4){const U=l(h,d)&&u<=.55,V=l(p,m)&&c<=.55;if(U&&!V)t.firstOutSlot=e.slot;else if(V&&!U)t.firstOutSlot=i.slot;else if(U&&V){const H=Math.max(Math.abs(h),Math.abs(d)),at=Math.max(Math.abs(p),Math.abs(m));t.firstOutSlot=H>=at?e.slot:i.slot}}}if(!t.slamDone&&t.frame>=t.slam60){t.slamDone=!0;const[b,_]=v?[p,m]:r(t.defEnd[0],t.defEnd[1]),[C,F]=v?[h,d]:r(t.atkEnd[0],t.atkEnd[1]),L=l(b,_),z=t.atkEndsGrounded&&l(C,F);if(!L&&!z){const V=t.extraHit60>0?Math.round(t.damage*.55):t.damage;i.hp=Math.max(0,i.hp-V),this.cameraShake=.14,this.sfxQueue.push({kind:"throwSlam",fighterId:i.fighterId})}else if(!L){const V=t.extraHit60>0?Math.round(t.damage*.55):t.damage;i.hp=Math.max(0,i.hp-V)}const Y=Math.sin(t.yaw),U=Math.cos(t.yaw);this.dropHeadgearOnKnockdown(i,Y*2.4,4.4,U*2.4)}if(t.extraHit60>0&&!t.extraHitDone&&t.frame>=t.extraHit60&&(t.extraHitDone=!0,i.hp>0)){const b=t.damage-Math.round(t.damage*.55);i.hp=Math.max(0,i.hp-b),this.cameraShake=.12,this.sfxQueue.push({kind:"hitHeavy",damage:b,isKick:!1,defenderIsDural:i.fighterId.startsWith("dural")})}const g=this.ringOutEnabled&&t.slamDone&&t.frame>=t.slam60+2&&v&&(l(h,d)&&u<=.45||l(p,m)&&c<=.45);if(t.frame<t.duration60&&!g)return;const[f,y]=g?[h,d]:r(t.atkEnd[0],t.atkEnd[1]),[M,x]=g?[p,m]:r(t.defEnd[0],t.defEnd[1]);if(this.ringOutEnabled)e.x=f,e.z=y;else{const b=this.ringHalfExtent-.18;e.x=Math.max(-b,Math.min(b,f)),e.z=Math.max(-b,Math.min(b,y))}i.x=M,i.z=x;const E=i.x-e.x,T=i.z-e.z;E*E+T*T>.002&&(e.facingYaw=Math.atan2(E,T)),i.facingYaw=t.yaw+t.defEndKdYawOffset,this.activeThrow=null,e.activeThrowSlot=void 0,i.throwAttackerId=void 0,i.activeThrowSlot=void 0;const k=l(e.x,e.z),S=l(i.x,i.z);if(k||S){let b,_;if(k&&!S)b=e,_=i;else if(S&&!k)b=i,_=e;else if(t.firstOutSlot===e.slot)b=e,_=i;else if(t.firstOutSlot===i.slot)b=i,_=e;else{const L=Math.max(Math.abs(e.x),Math.abs(e.z)),z=Math.max(Math.abs(i.x),Math.abs(i.z));b=L>=z?e:i,_=b===e?i:e}const C=Math.abs(b.x)>=Math.abs(b.z)?Math.sign(b.x):0,F=Math.abs(b.z)>Math.abs(b.x)?Math.sign(b.z):0;if(b.state="ringout",b.stateFrame=0,b.ringoutKind="air",b.postThrowDown=!0,b.airLandBounce=!1,C!==0&&Math.abs(b.x)<o+.45&&(b.x=C*(o+.45)),F!==0&&Math.abs(b.z)<o+.45&&(b.z=F*(o+.45)),b.y=Math.max(.02,g?Math.max(.02,(b===e?u:c)-.12):.02),b.vx=C*2.2,b.vz=F*2.2,b.vy=-1.2,_.state=_===i?"knockdown":t.atkEndsGrounded?"getup":"idle",_.stateFrame=0,_.postThrowDown=_===i,l(_.x,_.z)){const L=Math.abs(_.x)>=Math.abs(_.z)?Math.sign(_.x):0,z=Math.abs(_.z)>Math.abs(_.x)?Math.sign(_.z):0;_.y=.04,_.vy=-1,_.vx=L*1.4,_.vz=z*1.4}else _.y=0,_.vy=0,_.vx=0,_.vz=0;_.wins++,this.roundWinnerSlot=_.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ringout",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.bannerTitle="RING OUT!",this.bannerSub=`${_.name} TAKES ROUND ${this.roundNumber}`,this.cameraShake=0,this.sfxQueue.push({kind:"ringOut"});return}if(e.state=t.atkEndsGrounded?"getup":"idle",e.stateFrame=0,i.hp<=0){i.state="ko",i.stateFrame=0,i.postThrowDown=!0,this.triggerKo(e,i,!0);return}i.state="knockdown",i.stateFrame=0,i.postThrowDown=!0,i.downHitTaken=!1}dropHeadgearOnKnockdown(t,e,i,n){if(t.hatKnockedOff)return;t.hatKnockedOff=!0;const a=Math.random()>.5?1:-1;t.hatKnockImpulse=[e+a*(.9+Math.random()*.7),i+Math.random()*1.1,n-a*(.8+Math.random()*.7)]}triggerKo(t,e,i=!1){t.wins++,this.roundWinnerSlot=t.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.hitstopFrames=0,this.cameraShake=i?.04:.12;const n=t.hp===t.maxHp;this.bannerTitle=n?"EXCELLENT!":"K.O.!",this.bannerSub=`${t.name} TAKES ROUND ${this.roundNumber}`,this.sfxQueue.push({kind:"ko",isExcellent:n,fromThrow:i})}resolveTimeOver(){this.phase="round_end",this.phaseFrame=0,this.roundVictoryTriggered=!1,this.roundEndCause="timeover",this.replayDone=!0;const t=this.p1.hp>=this.p2.hp?this.p1:this.p2;t.wins++,this.roundWinnerSlot=t.slot,t.state="victory",t.stateFrame=0,this.roundVictoryTriggered=!0,this.bannerTitle="TIME OVER",this.bannerSub=`${t.name} WINS ON LIFE`,this.sfxQueue.push({kind:"timeOver"}),this.sfxQueue.push({kind:"victory",fighterId:t.fighterId,victoryVariant:t.victoryVariant})}computeAttractP1Input(){return{...this.computeCpuInput(this.p1,this.p2)}}computeCpuInput(t,e){const i=this.aiInput;i.forward=!1,i.back=!1,i.up=!1,i.down=!1,i.p=!1,i.k=!1,i.g=!1,i.pPressed=!1,i.kPressed=!1,i.gPressed=!1,i.throwPressed=!1,i.pkPressed=!1,i.kgPressed=!1,i.dashFwdPressed=!1,i.backstepPressed=!1;const n=e.x-t.x,a=e.z-t.z,r=Math.hypot(n,a),o=n1(t.fighterId),l=this.difficulty==="easy"?.2:this.difficulty==="normal"?.52:.78,h=this.difficulty==="easy"?.04:this.difficulty==="normal"?.09:.14,u=this.difficulty==="easy"?.4:this.difficulty==="normal"?.78:.94,d=Math.min(.95,l*o.guardMult),p=Math.min(.32,h*o.aggroMult),c=Math.min(.98,u*o.comboMult);if(t.state==="attack"&&t.moveId&&(t.moveId==="p1"||t.moveId==="p2"||t.moveId==="p3"||t.moveId==="k"||t.moveId==="ppbp")){const v=Bn(t.fighterId,t.moveId);if(t.moveFrame>=v.chain60-4&&t.moveFrame<=v.chain60+2&&r<2.1&&Math.random()<c){const g=us(t.fighterId,t.moveId,"p",{down:!1,back:!1}),f=us(t.fighterId,t.moveId,"k",{down:!1,back:!1});if(g&&f)return Math.random()<.56?i.pPressed=!0:i.kPressed=!0,i;if(g)return i.pPressed=!0,i;if(f)return i.kPressed=!0,t.moveId==="p3"&&Math.random()<.45&&(i.down=!0),i}}if(t.state!=="jump"&&e.state==="juggle"&&r<2&&e.y>.2&&e.y<1.75&&Math.random()<c*.28)return i.pPressed=!0,i;if(this.isOpponentDownTargetable(e,.45)&&!e.downHitTaken&&t.state!=="attack"&&t.state!=="knockdown"&&t.state!=="getup"&&r<4.6){if(t.state==="jump"&&t.stateFrame>=6&&t.stateFrame<=18)return i.up=!0,i.p=!0,i.pPressed=!0,i;const v=Math.min(.92,(this.difficulty==="easy"?.16:this.difficulty==="normal"?.36:.58)*o.pounceMult);if(t.state!=="jump"&&Math.random()<v)return Math.random()<.85?i.up=!0:(i.up=!0,i.p=!0,i.pPressed=!0),i}if(e.state==="attack"&&e.moveId&&r<2.15){const v=qe[e.moveId];this.aiActionTimer<=0&&Math.random()<d&&(this.aiAction=v.hitLevel==="low"?"crouch_guard":"guard",this.aiActionTimer=14+Math.floor(Math.random()*10))}if(this.aiActionTimer>0){if(this.aiActionTimer--,this.aiAction==="guard")return i.g=!0,i;if(this.aiAction==="crouch_guard")return i.g=!0,i.down=!0,i}const m=Math.abs(t.x)>this.ringHalfExtent-.85||Math.abs(t.z)>this.ringHalfExtent-.85;if(this.aiDecisionCooldown>0&&this.aiDecisionCooldown--,this.aiDecisionCooldown===0&&r<2.25&&Math.random()<p){const v=Math.random(),g=e.state==="idle"||e.state==="walk_fwd"||e.state==="walk_back"||e.state==="guard_high"||e.state==="guard_low",f=e.state==="guard_high"||e.state==="guard_low"?o.guardBreakThrowWeight:o.throwWeight;if(r<1.18&&g&&v<f){const M=Math.random();o.commandThrowOnly?M<.5?i.forward=!0:i.back=!0:M<.4?i.forward=!0:M<.72&&(i.back=!0),i.throwPressed=!0}else{const M=Math.random(),x=o.jabWeight,E=x+o.sigStrikeWeight,T=E+o.specialWeight,k=T+o.lowWeight;if(M<x)i.pPressed=!0;else if(M<E){const S=Math.random();S<.34?(i.back=!0,i.pPressed=!0):S<.67?(i.forward=!0,i.pPressed=!0):(i.forward=!0,i.kPressed=!0)}else M<T?Math.random()<.55?i.pkPressed=!0:i.kgPressed=!0:M<k?(i.down=!0,i.kPressed=!0):(i.back=!0,i.kPressed=!0)}const y=this.difficulty==="easy"?22:this.difficulty==="normal"?12:7;return this.aiDecisionCooldown=Math.max(4,Math.round(y*o.idleTimeoutScale)),i}return this.aiActionTimer<=0&&(r>o.preferRange+.25?(this.aiAction="approach",this.aiActionTimer=18+Math.floor(Math.random()*16)):r<o.preferRange-.5&&!m&&Math.random()<.35?(this.aiAction="retreat",this.aiActionTimer=12+Math.floor(Math.random()*10)):(this.aiAction=Math.random()<.5?"approach":"idle",this.aiActionTimer=10+Math.floor(Math.random()*14))),this.aiAction==="approach"?(i.forward=!0,r>2.8&&Math.random()<.04&&(i.dashFwdPressed=!0)):this.aiAction==="retreat"&&!m&&(i.back=!0),i}snapFighterForReplay(t){return{x:t.x,y:t.y,z:t.z,facingYaw:t.facingYaw,state:t.state,stateFrame:t.stateFrame,moveId:t.moveId,moveFrame:t.moveFrame,hitstunLow:t.hitstunLow,postThrowDown:t.postThrowDown,airLandBounce:t.airLandBounce,getupKind:t.getupKind,ringoutKind:t.ringoutKind,jumpAttackKind:t.jumpAttackKind,p1IsFar:t.p1IsFar,guardBlockClipId:t.guardBlockClipId,guardBlockFrames:t.guardBlockFrames,guardBlockTotal:t.guardBlockTotal,throwAttackerId:t.throwAttackerId,activeThrowSlot:t.activeThrowSlot,victoryVariant:t.victoryVariant,hatKnockedOff:t.hatKnockedOff}}recordReplayFrame(){if(!this.replayEnabled||this.autoTestLongDown)return;const t=[];for(let e=this.frameSfxStartIdx;e<this.sfxQueue.length;e++){const i=this.sfxQueue[e];i.kind!=="roundStart"&&i.kind!=="roundGo"&&i.kind!=="victory"&&t.push({...i})}this.replayRing.push({p1:this.snapFighterForReplay(this.p1),p2:this.snapFighterForReplay(this.p2),cameraShake:this.cameraShake,sfx:t}),this.replayRing.length>180&&this.replayRing.shift()}applyReplaySnap(t,e,i,n,a){t.fighterId=e.fighterId,t.name=e.name,t.x=i.x+(n.x-i.x)*a,t.y=i.y+(n.y-i.y)*a,t.z=i.z+(n.z-i.z)*a;let r=n.facingYaw-i.facingYaw;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;t.facingYaw=i.facingYaw+r*a,t.state=i.state,t.stateFrame=i.stateFrame,t.moveId=i.moveId,t.moveFrame=i.moveFrame,t.hitstunLow=i.hitstunLow,t.postThrowDown=i.postThrowDown,t.airLandBounce=i.airLandBounce,t.getupKind=i.getupKind??"normal",t.ringoutKind=i.ringoutKind,t.jumpAttackKind=i.jumpAttackKind,t.p1IsFar=i.p1IsFar,t.guardBlockClipId=i.guardBlockClipId??0,t.guardBlockFrames=i.guardBlockFrames??0,t.guardBlockTotal=i.guardBlockTotal??0,t.throwAttackerId=i.throwAttackerId,t.activeThrowSlot=i.activeThrowSlot,t.victoryVariant=i.victoryVariant;const o=t.hatKnockedOff;t.hatKnockedOff=i.hatKnockedOff,t.hatKnockImpulse=!o&&i.hatKnockedOff?[.8,2.2,.7]:null}getRenderFrame(){if(this.phase==="replay"&&this.replayClip.length>0){const t=this.replayClip.length-1,e=Math.min(t,this.replaySubTick),i=this.replayClip[e];return this.applyReplaySnap(this.replayP1,this.p1,i.p1,i.p1,0),this.applyReplaySnap(this.replayP2,this.p2,i.p2,i.p2,0),{p1:this.replayP1,p2:this.replayP2,phase:"replay",cameraShake:i.cameraShake*.5,replayProgress:t>0?Math.min(1,e/t):1,replayWinnerSlot:this.roundWinnerSlot}}return{p1:this.p1,p2:this.p2,phase:this.phase,cameraShake:this.cameraShake,replayProgress:0,replayWinnerSlot:this.roundWinnerSlot,introProgress:this.phase==="intro"?Math.min(1,this.phaseFrame/60):1}}getHudSnapshot(){const t=Math.floor(this.timerFrames/60),e=Math.floor(this.timerFrames%60/60*100);return{phase:this.phase,roundNumber:this.roundNumber,roundsToWin:Ga,timerSec:t,timerCentis:e,timerUnlimited:this.roundTimeLimitFrames===0,isReplay:this.phase==="replay",bannerTitle:this.bannerTitle,bannerSub:this.bannerSub,calloutP1:this.calloutP1,calloutP2:this.calloutP2,p1:{name:this.p1.name,hp:this.p1.hp,trailHp:this.p1.trailHp,maxHp:this.p1.maxHp,wins:this.p1.wins,combo:this.p1.comboCount,state:this.p1.state,lastMove:this.p1.lastMoveLabel},p2:{name:this.p2.name,hp:this.p2.hp,trailHp:this.p2.trailHp,maxHp:this.p2.maxHp,wins:this.p2.wins,combo:this.p2.comboCount,state:this.p2.state,lastMove:this.p2.lastMoveLabel},winnerSlot:this.winnerSlot}}};P(ni,"V60_TURN_NORMAL_60HZ",1820/65536*Math.PI*2*.5),P(ni,"V60_TURN_TRACK_60HZ",364/65536*Math.PI*2*.5),P(ni,"V60_TRACK_CONE_RAD",10920/65536*Math.PI*2),P(ni,"V60_MOVE_VOICE_ROW",{akira:{bp:4,dfP:1,dashP:1,throw:0,throwB:0,throwBF:0,pounce:1},pai:{pppk:4,throw:0,throwF:0,throwB:0,throwBF:0,pounce:1},lau:{pppk:4,throw:0,throwB:0,throwBF:0,pounce:1},wolf:{bp:4,throw:2,throwF:0,throwB:2,throwBF:0,pounce:1},jeffry:{throwF:0,throwB:0,throwBF:0,pounce:4},kage:{throw:0,throwF:0,throwB:2,throwBF:0,pounce:4},sarah:{p1:1,dashP:1,throw:0,throwF:0,pounce:1},jacky:{throw:0,throwF:0,pounce:1},dural:{}}),P(ni,"V60_MOVE_HIT_SFX_IDX",{akira:{bp:2,dfP:1,dashP:3,jk:5},pai:{somersault:9,pppk:4,jk:5},lau:{pppk:4,jk:5},wolf:{jk:5},jeffry:{jk:5},kage:{jk:5},sarah:{bp:10,somersault:9,jk:5},jacky:{bp:10,somersault:9,jk:5},dural:{dfP:1,sigPK:2,somersault:9,jk:5}}),P(ni,"V60_POUNCE_208_278",{akira:{shortDmg:20,highDmg:20,shortHit30:5,highHit30:5,shortDur30:36,highDur30:36,highG669:1,high170A:20,highOffX1702:0,highOffZ1706:.6},pai:{shortDmg:30,highDmg:40,shortHit30:7,highHit30:7,shortDur30:41,highDur30:41,highG669:2,high170A:18,highOffX1702:0,highOffZ1706:.14},lau:{shortDmg:30,highDmg:25,shortHit30:11,highHit30:11,shortDur30:35,highDur30:35,highG669:1,high170A:22,highOffX1702:0,highOffZ1706:.15},wolf:{shortDmg:30,highDmg:40,shortHit30:24,highHit30:24,shortDur30:37,highDur30:37,highG669:3,high170A:20,highOffX1702:.5,highOffZ1706:.26},jeffry:{shortDmg:30,highDmg:40,shortHit30:20,highHit30:18,shortDur30:56,highDur30:50,highG669:1,high170A:25,highOffX1702:0,highOffZ1706:.32},kage:{shortDmg:40,highDmg:30,shortHit30:21,highHit30:7,shortDur30:45,highDur30:65,highG669:1,high170A:26,highOffX1702:0,highOffZ1706:0},sarah:{shortDmg:30,highDmg:40,shortHit30:28,highHit30:28,shortDur30:43,highDur30:43,highG669:2,high170A:20,highOffX1702:.26,highOffZ1706:.25},jacky:{shortDmg:30,highDmg:40,shortHit30:28,highHit30:28,shortDur30:43,highDur30:43,highG669:2,high170A:20,highOffX1702:.26,highOffZ1706:.25},dural:{shortDmg:30,highDmg:30,shortHit30:7,highHit30:7,shortDur30:65,highDur30:65,highG669:1,high170A:26,highOffX1702:0,highOffZ1706:0}});let hl=ni;const Ha=350,Va=.28,ul=.35;function ui(s,t,e=ul){const i=s[t];return i?!!i.pressed||typeof i.value=="number"&&i.value>=e:!1}function lo(s){if(!s||!s.connected)return{left:!1,right:!1,up:!1,down:!1,p:!1,k:!1,g:!1,thr:!1,pk:!1,kg:!1,start:!1,select:!1,anyButton:!1};const t=s.buttons??[],e=s.axes??[],i=e[0]??0,n=e[1]??0;let a=i<-Va||ui(t,14,.5),r=i>Va||ui(t,15,.5),o=n<-Va||ui(t,12,.5),l=n>Va||ui(t,13,.5);if(s.mapping!=="standard"){if(e.length>=8){const _=e[6]??0,C=e[7]??0;_<-.5&&(a=!0),_>.5&&(r=!0),C<-.5&&(o=!0),C>.5&&(l=!0)}if(e.length>=10){const _=e[9];typeof _=="number"&&_>=-1.05&&_<=1.05&&((_<-.57||_>.86)&&(o=!0),_>-.86&&_<0&&(r=!0),_>-.28&&_<.57&&(l=!0),_>.28&&_<=1.05&&(a=!0))}}const h=ui(t,0,.5),u=ui(t,1,.5),d=ui(t,2,.5),p=ui(t,3,.5),c=ui(t,4,.5),m=ui(t,5,.5),v=ui(t,6,ul),g=ui(t,7,ul),f=ui(t,8,.5),y=ui(t,9,.5),M=d,x=u||p,E=h||c;return{left:a,right:r,up:o,down:l,p:M,k:x,g:E,thr:m||M&&E,pk:g||M&&x,kg:v||x&&E,start:y,select:f,anyButton:h||u||d||p||c||m||v||g||y||f}}class h1{constructor(){P(this,"keys",new Set);P(this,"stickPointerId",null);P(this,"stickDirs",{left:!1,right:!1,up:!1,down:!1});P(this,"stickBallEl",null);P(this,"stickShaftEl",null);P(this,"stickGateEl",null);P(this,"stickDirDots",null);P(this,"actionPointers",new Map);P(this,"actionButtonsEl",[]);P(this,"activeActions",{p:!1,k:!1,g:!1,throw:!1});P(this,"extBtnHold",{p:0,k:0,g:0,throw:0});P(this,"extDirHoldFrames",0);P(this,"extLastDir",{dx:0,dy:0,tag:""});P(this,"editMode",!1);P(this,"p1Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});P(this,"p2Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});P(this,"p1LastFwdTap",0);P(this,"p1LastBackTap",0);P(this,"p2LastFwdTap",0);P(this,"p2LastBackTap",0);P(this,"p1Out",on());P(this,"p2Out",on());P(this,"enabled",!1);P(this,"local2p",!1);P(this,"rematchCallback",null);P(this,"pauseCallback",null);P(this,"gamepadChangeCallback",null);P(this,"gamepadAnyPressCallback",null);P(this,"prevGpStart",!1);P(this,"prevGpAny",!1);P(this,"lastGpCount",-1);P(this,"lastGpLabel","");P(this,"onGamepadStatusChanged",()=>{this.refreshGamepadStatus()});P(this,"onKeyDown",t=>{if(!this.enabled||t.target instanceof HTMLInputElement||t.target instanceof HTMLSelectElement)return;const e=t.code;if((e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Space")&&t.preventDefault(),e==="Enter"&&this.rematchCallback){this.rematchCallback();return}this.keys.add(e)});P(this,"onKeyUp",t=>{this.keys.delete(t.code)});P(this,"onBlur",()=>{this.keys.clear(),this.clearTouchState()});P(this,"onGlobalPointerMove",t=>{if(!this.editMode){if(this.stickPointerId===t.pointerId){t.preventDefault(),this.updateStickFromPoint(t.clientX,t.clientY);return}this.actionPointers.has(t.pointerId)&&(t.preventDefault(),this.actionPointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.recomputeActionButtons())}});P(this,"onGlobalPointerEnd",t=>{this.stickPointerId===t.pointerId&&(this.stickPointerId=null,this.resetStickVisual()),this.actionPointers.delete(t.pointerId)&&this.recomputeActionButtons()});window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),window.addEventListener("pointermove",this.onGlobalPointerMove,{passive:!1}),window.addEventListener("pointerup",this.onGlobalPointerEnd),window.addEventListener("pointercancel",this.onGlobalPointerEnd),window.addEventListener("gamepadconnected",this.onGamepadStatusChanged),window.addEventListener("gamepaddisconnected",this.onGamepadStatusChanged)}onPauseShortcut(t){this.pauseCallback=t}onGamepadChange(t){this.gamepadChangeCallback=t,this.refreshGamepadStatus()}onGamepadAnyPress(t){this.gamepadAnyPressCallback=t}getConnectedGamepads(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return[];const t=navigator.getGamepads(),e=[];if(!t)return e;for(let i=0;i<t.length;i++){const n=t[i];n&&n.connected&&e.push(n)}return e}formatGamepadLabel(t){if(!t)return"";const e=(t.id||"").toLowerCase();return e.includes("xbox")||e.includes("xinput")||e.includes("045e")?"Xbox":e.includes("dualsense")||e.includes("dualshock")||e.includes("054c")||e.includes("playstation")?"PS":e.includes("nintendo")||e.includes("pro controller")||e.includes("joy-con")||e.includes("057e")?"Switch":e.includes("8bitdo")?"8BitDo":"Gamepad"}refreshGamepadStatus(){var n;const t=this.getConnectedGamepads(),e=t.length,i=this.formatGamepadLabel(t[0]);(e!==this.lastGpCount||i!==this.lastGpLabel)&&(this.lastGpCount=e,this.lastGpLabel=i,(n=this.gamepadChangeCallback)==null||n.call(this,e,i))}pollGamepadSystem(){const t=this.getConnectedGamepads(),e=t.length;e!==this.lastGpCount&&this.refreshGamepadStatus();let i=!1,n=!1;for(const o of t){const l=lo(o);l.start&&(i=!0),l.anyButton&&(n=!0)}const a=i&&!this.prevGpStart,r=n&&!this.prevGpAny;return this.prevGpStart=i,this.prevGpAny=n,r&&this.gamepadAnyPressCallback&&this.gamepadAnyPressCallback(),a&&this.enabled&&(this.rematchCallback&&this.rematchCallback(),this.pauseCallback&&this.pauseCallback()),{startPressed:a,anyPressed:r,count:e}}setEnabled(t){this.enabled=t,t||(this.keys.clear(),this.clearTouchState())}setEditMode(t){this.editMode=t,t&&this.clearTouchState()}setLocal2P(t){this.local2p=t}onRematchShortcut(t){this.rematchCallback=t}bindVirtualPad(t){const e=t.querySelector("#vpad-stick-zone");this.stickGateEl=t.querySelector("#vpad-stick-gate"),this.stickBallEl=t.querySelector("#vpad-stick-ball"),this.stickShaftEl=t.querySelector("#vpad-stick-shaft"),this.stickDirDots=t.querySelectorAll("[data-stick-dir]");const i=t.querySelectorAll("[data-vpad-btn-zone]");this.actionButtonsEl=Array.from(t.querySelectorAll("[data-vbtn]")),e&&e.addEventListener("pointerdown",n=>{var a;this.editMode||(a=n.target)!=null&&a.closest(".vpad-resize-handle")||(n.preventDefault(),this.stickPointerId===null&&(this.stickPointerId=n.pointerId,this.updateStickFromPoint(n.clientX,n.clientY)))},{passive:!1}),i.forEach(n=>{n.addEventListener("pointerdown",a=>{var r;this.editMode||(r=a.target)!=null&&r.closest(".vpad-resize-handle")||(a.preventDefault(),this.actionPointers.set(a.pointerId,{x:a.clientX,y:a.clientY}),this.recomputeActionButtons())},{passive:!1})})}updateStickFromPoint(t,e){const i=this.stickGateEl;if(!i)return;const n=i.getBoundingClientRect(),a=n.left+n.width*.5,r=n.top+n.height*.5,o=Math.max(24,n.width*.5),l=n.width/Math.max(1,i.offsetWidth),h=o*.72,u=t-a,d=e-r,p=Math.hypot(u,d),c=Math.min(p,h),m=p>.001?u/p:0,v=p>.001?d/p:0,g=m*c/Math.max(.25,l),f=v*c/Math.max(.25,l);if(this.stickBallEl&&(this.stickBallEl.classList.add("active"),this.stickBallEl.style.transform=`translate(calc(-50% + ${g.toFixed(1)}px), calc(-50% + ${f.toFixed(1)}px))`),this.stickShaftEl){const S=Math.hypot(g,f),b=Math.atan2(f,g)*180/Math.PI;this.stickShaftEl.style.width=`${S.toFixed(1)}px`,this.stickShaftEl.style.transform=`translateY(-50%) rotate(${b.toFixed(1)}deg)`,this.stickShaftEl.style.opacity=S>2?"1":"0"}const y=h*.19;let M=!1,x=!1,E=!1,T=!1,k="";if(p>=y){const S=Math.atan2(d,u)*180/Math.PI;S>=-22.5&&S<22.5?(x=!0,k="e"):S>=22.5&&S<67.5?(x=!0,T=!0,k="se"):S>=67.5&&S<112.5?(T=!0,k="s"):S>=112.5&&S<157.5?(M=!0,T=!0,k="sw"):S>=157.5||S<-157.5?(M=!0,k="w"):S>=-157.5&&S<-112.5?(M=!0,E=!0,k="nw"):S>=-112.5&&S<-67.5?(E=!0,k="n"):(x=!0,E=!0,k="ne")}this.stickDirs.left=M,this.stickDirs.right=x,this.stickDirs.up=E,this.stickDirs.down=T,this.stickDirDots&&this.stickDirDots.forEach(S=>{S.classList.toggle("lit",S.dataset.stickDir===k)})}resetStickVisual(){this.stickDirs.left=!1,this.stickDirs.right=!1,this.stickDirs.up=!1,this.stickDirs.down=!1,this.stickBallEl&&(this.stickBallEl.classList.remove("active"),this.stickBallEl.style.transform="translate(-50%, -50%)"),this.stickShaftEl&&(this.stickShaftEl.style.width="0px",this.stickShaftEl.style.opacity="0"),this.stickDirDots&&this.stickDirDots.forEach(t=>t.classList.remove("lit"))}recomputeActionButtons(){const t={p:!1,k:!1,g:!1,throw:!1};if(this.actionPointers.size>0){const e=this.actionButtonsEl.map(i=>({el:i,name:i.dataset.vbtn,rect:i.getBoundingClientRect(),isRound:i.classList.contains("round")}));for(const i of this.actionPointers.values())for(const n of e)if(n.isRound){const a=n.rect.left+n.rect.width*.5,r=n.rect.top+n.rect.height*.5,o=Math.max(n.rect.width,n.rect.height)*.5+8;(i.x-a)*(i.x-a)+(i.y-r)*(i.y-r)<=o*o&&(t[n.name]=!0)}else i.x>=n.rect.left-4&&i.x<=n.rect.right+4&&i.y>=n.rect.top-4&&i.y<=n.rect.bottom+4&&(t[n.name]=!0)}this.activeActions=t;for(const e of this.actionButtonsEl){const i=e.dataset.vbtn;e.classList.toggle("pressed",!!t[i])}}clearTouchState(){this.stickPointerId=null,this.resetStickVisual(),this.actionPointers.clear(),this.recomputeActionButtons()}renderExternalPadState(t,e){const i=e?t.back:t.forward,n=e?t.forward:t.back,a=t.up,r=t.down;let o=(n?1:0)-(i?1:0),l=(r?1:0)-(a?1:0),h="";a&&i?h="nw":a&&n?h="ne":r&&i?h="sw":r&&n?h="se":a?h="n":r?h="s":i?h="w":n&&(h="e"),h?(this.extLastDir={dx:o,dy:l,tag:h},this.extDirHoldFrames=6):this.extDirHoldFrames>0&&(this.extDirHoldFrames--,o=this.extLastDir.dx,l=this.extLastDir.dy,h=this.extLastDir.tag);const u=this.stickGateEl;if(u){const f=Math.max(24,(u.offsetWidth||120)*.5)*.68,y=Math.hypot(o,l),M=y>0?o/y*f:0,x=y>0?l/y*f:0;if(this.stickBallEl&&(this.stickBallEl.classList.toggle("active",y>0),this.stickBallEl.style.transform=y>0?`translate(calc(-50% + ${M.toFixed(1)}px), calc(-50% + ${x.toFixed(1)}px))`:"translate(-50%, -50%)"),this.stickShaftEl){const E=Math.hypot(M,x),T=Math.atan2(x,M)*180/Math.PI;this.stickShaftEl.style.width=`${E.toFixed(1)}px`,this.stickShaftEl.style.transform=`translateY(-50%) rotate(${T.toFixed(1)}deg)`,this.stickShaftEl.style.opacity=E>2?"1":"0"}this.stickDirDots&&this.stickDirDots.forEach(E=>{E.classList.toggle("lit",h!==""&&E.dataset.stickDir===h)})}const d=t.p||t.pPressed,p=t.k||t.kPressed,c=t.g||t.gPressed,m=t.throwPressed||d&&c,v=6;this.extBtnHold.p=d?v:Math.max(0,this.extBtnHold.p-1),this.extBtnHold.k=p?v:Math.max(0,this.extBtnHold.k-1),this.extBtnHold.g=c?v:Math.max(0,this.extBtnHold.g-1),this.extBtnHold.throw=m?v:Math.max(0,this.extBtnHold.throw-1);for(const g of this.actionButtonsEl){const f=g.dataset.vbtn;g.classList.toggle("pressed",this.extBtnHold[f]>0)}}resetExternalPadState(){this.extBtnHold={p:0,k:0,g:0,throw:0},this.extDirHoldFrames=0,this.resetStickVisual();for(const t of this.actionButtonsEl){const e=t.dataset.vbtn;t.classList.toggle("pressed",!!this.activeActions[e])}}sampleP1(t){const e=this.keys,i=this.stickDirs,n=this.activeActions,a=!this.local2p,r=this.getConnectedGamepads(),o=lo(r[0]),l=e.has("KeyA")||a&&e.has("ArrowLeft")||i.left||o.left,h=e.has("KeyD")||a&&e.has("ArrowRight")||i.right||o.right,u=e.has("KeyW")||a&&e.has("ArrowUp")||i.up||o.up,d=e.has("KeyS")||a&&e.has("ArrowDown")||i.down||o.down,p=e.has("KeyJ")||e.has("KeyX")||n.p||o.p,c=e.has("KeyK")||e.has("KeyC")||n.k||o.k,m=e.has("KeyL")||e.has("KeyZ")||n.g||o.g,v=e.has("KeyU")||e.has("Space")||n.throw||o.thr||p&&m,g=e.has("KeyI")||o.pk||p&&c,f=e.has("KeyO")||o.kg||c&&m,y=t?h:l,M=t?l:h,x=performance.now(),E=y&&!this.p1Prev.fwd,T=M&&!this.p1Prev.back;let k=!1;E&&(x-this.p1LastFwdTap<Ha&&(k=!0),this.p1LastFwdTap=x);let S=!1;T&&(x-this.p1LastBackTap<Ha&&(S=!0),this.p1LastBackTap=x);const b=this.p1Out;return b.forward=y,b.back=M,b.up=u,b.down=d,b.p=p,b.k=c,b.g=m,b.pPressed=p&&!this.p1Prev.p,b.kPressed=c&&!this.p1Prev.k,b.gPressed=m&&!this.p1Prev.g,b.throwPressed=v&&!this.p1Prev.throw,b.pkPressed=g&&!this.p1Prev.pk,b.kgPressed=f&&!this.p1Prev.kg,b.dashFwdPressed=k,b.backstepPressed=S,this.p1Prev.p=p,this.p1Prev.k=c,this.p1Prev.g=m,this.p1Prev.throw=v,this.p1Prev.pk=g,this.p1Prev.kg=f,this.p1Prev.fwd=y,this.p1Prev.back=M,this.stickPointerId===null&&this.actionPointers.size===0&&!this.editMode&&this.renderKeyboardPadState(l,h,u,d,p,c,m,v),b}renderKeyboardPadState(t,e,i,n,a,r,o,l){const h=(e?1:0)-(t?1:0),u=(n?1:0)-(i?1:0);let d="";i&&t?d="nw":i&&e?d="ne":n&&t?d="sw":n&&e?d="se":i?d="n":n?d="s":t?d="w":e&&(d="e");const p=this.stickGateEl;if(p){const v=Math.max(24,(p.offsetWidth||120)*.5)*.68,g=Math.hypot(h,u),f=g>0?h/g*v:0,y=g>0?u/g*v:0;if(this.stickBallEl&&(this.stickBallEl.classList.toggle("active",g>0),this.stickBallEl.style.transform=g>0?`translate(calc(-50% + ${f.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px))`:"translate(-50%, -50%)"),this.stickShaftEl){const M=Math.hypot(f,y),x=Math.atan2(y,f)*180/Math.PI;this.stickShaftEl.style.width=`${M.toFixed(1)}px`,this.stickShaftEl.style.transform=`translateY(-50%) rotate(${x.toFixed(1)}deg)`,this.stickShaftEl.style.opacity=M>2?"1":"0"}this.stickDirDots&&this.stickDirDots.forEach(M=>{M.classList.toggle("lit",d!==""&&M.dataset.stickDir===d)})}const c={p:a,k:r,g:o,throw:l};for(const m of this.actionButtonsEl){const v=m.dataset.vbtn;m.classList.toggle("pressed",!!c[v])}}sampleP2(t){const e=this.keys,i=this.getConnectedGamepads(),n=lo(i[1]),a=e.has("ArrowLeft")||n.left,r=e.has("ArrowRight")||n.right,o=e.has("ArrowUp")||n.up,l=e.has("ArrowDown")||n.down,h=e.has("Numpad1")||e.has("KeyN")||n.p,u=e.has("Numpad2")||e.has("KeyM")||n.k,d=e.has("Numpad3")||e.has("Comma")||n.g,p=e.has("Numpad0")||e.has("Period")||n.thr||h&&d,c=e.has("Numpad4")||n.pk||h&&u,m=e.has("Numpad5")||n.kg||u&&d,v=t?r:a,g=t?a:r,f=performance.now();let y=!1;v&&!this.p2Prev.fwd&&(f-this.p2LastFwdTap<Ha&&(y=!0),this.p2LastFwdTap=f);let M=!1;g&&!this.p2Prev.back&&(f-this.p2LastBackTap<Ha&&(M=!0),this.p2LastBackTap=f);const x=this.p2Out;return x.forward=v,x.back=g,x.up=o,x.down=l,x.p=h,x.k=u,x.g=d,x.pPressed=h&&!this.p2Prev.p,x.kPressed=u&&!this.p2Prev.k,x.gPressed=d&&!this.p2Prev.g,x.throwPressed=p&&!this.p2Prev.throw,x.pkPressed=c&&!this.p2Prev.pk,x.kgPressed=m&&!this.p2Prev.kg,x.dashFwdPressed=y,x.backstepPressed=M,this.p2Prev.p=h,this.p2Prev.k=u,this.p2Prev.g=d,this.p2Prev.throw=p,this.p2Prev.pk=c,this.p2Prev.kg=m,this.p2Prev.fwd=v,this.p2Prev.back=g,x}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),window.removeEventListener("pointermove",this.onGlobalPointerMove),window.removeEventListener("pointerup",this.onGlobalPointerEnd),window.removeEventListener("pointercancel",this.onGlobalPointerEnd),window.removeEventListener("gamepadconnected",this.onGamepadStatusChanged),window.removeEventListener("gamepaddisconnected",this.onGamepadStatusChanged)}}function u1(s,t){const e=t?s.back:s.forward,i=t?s.forward:s.back;let n="●";s.up&&e?n="↖":s.up&&i?n="↗":s.down&&e?n="↙":s.down&&i?n="↘":s.up?n="↑":s.down?n="↓":e?n="←":i&&(n="→");const a=[];return(s.p||s.pPressed)&&a.push("P"),(s.k||s.kPressed)&&a.push("K"),(s.g||s.gPressed)&&a.push("G"),s.throwPressed&&!(s.p&&s.g)&&a.push("P+G"),{arrow:n,buttons:a}}function p1(s,t){s.forward=t==="F"||t==="UF"||t==="DF",s.back=t==="B"||t==="UB"||t==="DB",s.up=t==="U"||t==="UF"||t==="UB",s.down=t==="D"||t==="DF"||t==="DB"}function f1(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t,i=o=>Bn(e,o).chain60,n=o=>vh(e,o),a=[];a.push({id:"pp",name:"2連パンチ (P-P)",command:"P → P",expectedSeq:["p1","p2"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:26,dir:"N"}]}),a.push({id:"pk",name:"ワンツーキック (P-K)",command:"P → K",expectedSeq:["p1","pk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&a.push({id:"ppp",name:"3連パンチ (P-P-P)",command:"P → P → P",expectedSeq:["p1","p2","p3"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&e!=="wolf"&&e!=="jeffry"&&a.push({id:"ppk",name:"3連コンビネーション (P-P-K)",command:"P → P → K",expectedSeq:["p1","p2","ppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:38,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="kage"||e==="dural")&&a.push({id:"pppk",name:"4連コンボ (P-P-P-K)",command:"P → P → P → K",expectedSeq:["p1","p2","p3","pppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:48,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="dural")&&a.push({id:"pppkLow",name:"4連下段派生 (P-P-P-↓+K)",command:"P → P → P → ↓+K",expectedSeq:["p1","p2","p3","pppkLow"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"D"},{frames:1,dir:"D",k:!0,kTap:!0},{frames:45,dir:"N"}]}),e==="jacky"&&a.push({id:"ppbpK",name:"ビート&スピン (P-P-←+P-K)",command:"P → P → ←+P → K",expectedSeq:["p1","p2","ppbp","ppbpK"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"B"},{frames:1,dir:"B",p:!0,pTap:!0},{frames:Math.max(4,i("ppbp")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:42,dir:"N"}]}),e==="jacky"&&a.push({id:"kk",name:"2連キック (K-K)",command:"K → K",expectedSeq:["k","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",k:!0,kTap:!0},{frames:Math.max(5,i("k")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:36,dir:"N"}]}),e==="sarah"&&a.push({id:"combo-somersault",name:"コンボサマーソルト (P-P-P-←+K)",command:"P → P → P → ←+K",expectedSeq:["p1","p2","p3","somersault"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,i("p3")-3),dir:"B"},{frames:1,dir:"B",k:!0,kTap:!0},{frames:48,dir:"N"}]},{id:"kp",name:"ハイキックストレート (K-P)",command:"K → P",expectedSeq:["k","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",k:!0,kTap:!0},{frames:Math.max(5,i("k")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:34,dir:"N"}]},{id:"fp-k",name:"ダブルジョイントバット (→+P-K)",command:"→+P → K",expectedSeq:["fp","pk"],setup:"close",buildSteps:()=>[{frames:1,dir:"F",p:!0,pTap:!0},{frames:Math.max(5,i("fp")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:38,dir:"N"}]}),ll(e)&&a.push({id:"lowKG",name:n("lowKG"),command:"↓ + K+G",expectedSeq:["lowKG"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,g:!0,kTap:!0,gTap:!0},{frames:48,dir:"N"}]}),mr(e)&&a.push({id:"somersault",name:"サマーソルトキック (↖+K)",command:"↖(後上) + K",expectedSeq:["somersault"],setup:"mid",buildSteps:()=>[{frames:2,dir:"UB",k:!0,kTap:!0},{frames:48,dir:"N"}]}),a.push({id:"fp",name:n("fp"),command:"→ + P",expectedSeq:["fp"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,pTap:!0},{frames:32,dir:"N"}]},{id:"fk",name:n("fk"),command:"→ + K",expectedSeq:["fk"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"cp",name:n("cp"),command:"↓ + P",expectedSeq:["cp"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:28,dir:"N"}]},{id:"ck",name:n("ck"),command:"↓ + K",expectedSeq:["ck"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"dfP",name:n("dfP"),command:e==="akira"?"↘ + P (or ↓→+P)":"↘ + P",expectedSeq:["dfP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",p:!0,pTap:!0},{frames:34,dir:"N"}]},{id:"dfK",name:n("dfK"),command:"↘ + K",expectedSeq:["dfK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",k:!0,kTap:!0},{frames:42,dir:"N"}]},{id:"bp",name:n("bp"),command:e==="akira"?"← + P (or ←→+P+K)":"← + P",expectedSeq:["bp"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",p:!0,pTap:!0},{frames:36,dir:"N"}]},{id:"bk",name:n("bk"),command:"← + K",expectedSeq:["bk"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",k:!0,kTap:!0},{frames:38,dir:"N"}]},{id:"dashP",name:n("dashP"),command:"→→ + P",expectedSeq:["dashP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",p:!0,pTap:!0},{frames:42,dir:"N"}]},{id:"dashK",name:n("dashK"),command:"→→ + K",expectedSeq:["dashK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",k:!0,kTap:!0},{frames:48,dir:"N"}]},{id:"sigPK",name:n("sigPK"),command:"P + K",expectedSeq:["sigPK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",p:!0,k:!0,pTap:!0,kTap:!0},{frames:40,dir:"N"}]},{id:"sigKG",name:n("sigKG"),command:"K + G",expectedSeq:["sigKG"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",k:!0,g:!0,kTap:!0,gTap:!0},{frames:40,dir:"N"}]}),e==="akira"?a.push({id:"akira-no-pg",name:"P+G単体投げなし確認 (原作仕様)",command:"N + P+G (投げ不発)",expectedSeq:[],expectNoThrow:!0,setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]},{id:"akira-cmd-throw",name:"倒身捜腿 Toushin Soutai (→+P+G)",command:"→ + P+G",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}):a.push({id:"throw",name:"通常投げ (P+G)",command:"P + G",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]});const r=_r[e];if(r&&(r.throwF&&a.push({id:"cmd-throw-f",name:r.throwF.label,command:r.throwF.cmd,expectedSeq:["throwF"],expectThrowExec:!0,expectThrowSlot:"throwF",setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwB&&a.push({id:"cmd-throw-b",name:r.throwB.label,command:r.throwB.cmd,expectedSeq:["throwB"],expectThrowExec:!0,expectThrowSlot:"throwB",setup:"close",buildSteps:()=>[{frames:2,dir:"B",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwBF)){const o=e==="wolf";a.push({id:"cmd-throw-bf",name:r.throwBF.label,command:r.throwBF.cmd,expectedSeq:["throwBF"],expectThrowExec:!0,expectThrowSlot:"throwBF",setup:"close",buildSteps:()=>o?[{frames:3,dir:"B"},{frames:3,dir:"DB"},{frames:3,dir:"D"},{frames:3,dir:"DF"},{frames:2,dir:"F",p:!0,pTap:!0},{frames:20,dir:"N"}]:[{frames:4,dir:"B"},{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]})}return Cl(e)&&a.push({id:"lowDown",name:e==="akira"?"2連ダウン攻撃 (↓+P)":"ダウン攻撃 (↓+P)",command:"↓ + P (相手ダウン中)",expectedSeq:["lowDown"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:62,dir:"N"}]}),a.push({id:"pounce",name:e==="akira"?"2連飛び込みダウン (↑+P)":"飛び込みダウン (↑+P)",command:"↑ + P (相手ダウン中)",expectedSeq:["pounce"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:"U",p:!0,pTap:!0},{frames:84,dir:"N"}]}),a}class m1{constructor(){P(this,"fighterId","akira");P(this,"cases",[]);P(this,"results",new Map);P(this,"queue",[]);P(this,"activeCase",null);P(this,"steps",[]);P(this,"stepIdx",0);P(this,"stepFrame",0);P(this,"activeEngine",null);P(this,"observedSeq",[]);P(this,"observedThrowExec",!1);P(this,"observedThrowSlot",null);P(this,"observedDownHit",!1);P(this,"lastTrackedMove",null);P(this,"lastTrackedState","");P(this,"settleFrames",0);P(this,"waitFinishFrames",0);P(this,"postMovePauseFrames",0);P(this,"manualSeq",[]);P(this,"manualLastMove",null);P(this,"manualLastState","");P(this,"manualIdleFrames",0);P(this,"lastFrameInput",on());P(this,"isAutoRunning",!1);P(this,"loopAll",!1);P(this,"loopCount",0);P(this,"activeAutoLabel","");P(this,"onStatusChange",null)}setFighter(t){var e;this.stopAuto(),this.fighterId=t,this.cases=f1(t),this.results.clear();for(const i of this.cases)this.results.set(i.id,{auto:"idle",manual:!1,detail:""});this.manualSeq=[],this.manualLastMove=null,(e=this.onStatusChange)==null||e.call(this)}stopAuto(){var t;this.activeEngine&&(this.activeEngine.autoTestLongDown=!1,this.activeEngine=null),this.queue=[],this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.loopCount=0,this.activeAutoLabel="",this.lastFrameInput=on(),(t=this.onStatusChange)==null||t.call(this)}runSingle(t,e){const i=this.cases.find(n=>n.id===t);i&&(this.stopAuto(),this.activeEngine=e,e.autoTestLongDown=!0,this.loopAll=!1,this.queue=[i],this.startNextCase(e))}runAll(t){this.stopAuto();for(const e of this.cases){const i=this.results.get(e.id);i&&(i.auto="idle",i.detail="")}this.activeEngine=t,t.autoTestLongDown=!0,this.loopAll=!0,this.loopCount=1,this.queue=[...this.cases],this.startNextCase(t)}startNextCase(t){var o,l;let e=this.queue.shift()??null;if(!e&&this.loopAll&&this.cases.length>0&&(this.loopCount++,this.queue=[...this.cases],e=this.queue.shift()??null),!e){t.autoTestLongDown=!1,this.activeEngine=null,this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.activeAutoLabel="",this.lastFrameInput=on(),(o=this.onStatusChange)==null||o.call(this);return}this.activeCase=e,this.isAutoRunning=!0,t.autoTestLongDown=!0,this.activeAutoLabel=this.loopAll?`[∞ #${this.loopCount}] ${e.name} [${e.command}]`:`${e.name} [${e.command}]`,this.steps=e.buildSteps(this.fighterId),this.stepIdx=0,this.stepFrame=0,this.observedSeq=[],this.observedThrowExec=!1,this.observedThrowSlot=null,this.observedDownHit=!1,this.lastTrackedMove=null,this.lastTrackedState="",this.settleFrames=14,this.waitFinishFrames=0,this.postMovePauseFrames=0;const i=this.results.get(e.id);i&&(i.auto="running",i.detail="実行中..."),t.abortActiveThrow(),t.phase="fighting",t.phaseFrame=60,t.timerFrames=1800,t.hitstopFrames=0,t.bannerTitle="",t.bannerSub="";const n=t.p1,a=t.p2;n.hp=n.maxHp,n.trailHp=n.maxHp,a.hp=a.maxHp,a.trailHp=a.maxHp,n.state="idle",n.stateFrame=0,n.moveId=null,n.moveFrame=0,n.bufferedChain=null,n.y=0,n.vx=0,n.vy=0,n.vz=0,n.comboCount=0,a.y=0,a.vx=0,a.vy=0,a.vz=0,a.invulnFrames=0,a.downHitTaken=!1,a.moveId=null,a.moveFrame=0,a.bufferedChain=null;const r=e.setup==="close"?.43:e.setup==="downed"?.5:.54;n.x=-r,n.z=0,n.facingYaw=Math.PI*.5,a.x=r,a.z=0,a.facingYaw=-Math.PI*.5,e.setup==="downed"?(a.state="knockdown",a.stateFrame=2,a.postThrowDown=!1):(a.state="idle",a.stateFrame=0),(l=this.onStatusChange)==null||l.call(this)}produceAutoInput(t){if(!this.activeCase)return null;const e=on();if(this.settleFrames>0)return this.settleFrames--,this.lastFrameInput=e,e;if(t.timerFrames=1800,t.p1.hp<50&&(t.p1.hp=t.p1.maxHp,t.p1.trailHp=t.p1.maxHp),t.p2.hp<50&&(t.p2.hp=t.p2.maxHp,t.p2.trailHp=t.p2.maxHp),this.stepIdx<this.steps.length){const n=this.steps[this.stepIdx];return p1(e,n.dir),e.p=!!n.p,e.k=!!n.k,e.g=!!n.g,this.stepFrame===0&&(e.pPressed=!!n.pTap,e.kPressed=!!n.kTap,e.gPressed=!!n.gTap,e.dashFwdPressed=!!n.dashFwd,e.throwPressed=!!(e.p&&e.g&&(e.pPressed||e.gPressed)),e.pkPressed=!!(e.p&&e.k&&(e.pPressed||e.kPressed)),e.kgPressed=!!(e.k&&e.g&&(e.kPressed||e.gPressed))),this.stepFrame++,this.stepFrame>=n.frames&&(this.stepIdx++,this.stepFrame=0),this.lastFrameInput=e,e}return(t.p1.state==="attack"||t.p1.state==="throw_exec"||t.p1.state==="jump"||t.p1.state==="getup"||t.p1.y>.02)&&this.waitFinishFrames<360?(this.waitFinishFrames++,this.lastFrameInput=e,e):this.postMovePauseFrames<42?(this.postMovePauseFrames++,this.lastFrameInput=e,e):(this.finishActiveCase(t),this.lastFrameInput=e,e)}observeAfterStep(t,e,i){if(this.activeCase){if(t.state==="attack"&&t.moveId&&(t.moveId!==this.lastTrackedMove||t.moveFrame<=1&&this.lastTrackedState!=="attack")&&this.observedSeq[this.observedSeq.length-1]!==t.moveId&&this.observedSeq.push(t.moveId),t.state==="throw_exec"){const n=t.activeThrowSlot??"throw";this.observedThrowExec=!0,this.observedThrowSlot=n,this.observedSeq[this.observedSeq.length-1]!==n&&this.observedSeq.push(n)}(i!=null&&i.downHitTaken||this.activeCase.expectDownHit&&t.moveHitCount>0)&&(this.observedDownHit=!0),this.lastTrackedMove=t.moveId,this.lastTrackedState=t.state;return}e&&(this.lastFrameInput=e),t.state==="attack"&&t.moveId?(this.manualIdleFrames=0,(t.moveId!==this.manualLastMove||t.moveFrame<=1&&this.manualLastState!=="attack")&&(this.manualSeq.push(t.moveId),this.manualSeq.length>8&&this.manualSeq.shift(),this.checkManualMatches(!1,null))):t.state==="throw_exec"&&this.manualLastState!=="throw_exec"?(this.manualIdleFrames=0,this.checkManualMatches(!0,t.activeThrowSlot??"throw")):(t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch")&&(this.manualIdleFrames++,this.manualIdleFrames===24&&(this.manualSeq=[])),this.manualLastMove=t.moveId,this.manualLastState=t.state}checkManualMatches(t,e){var n;let i=!1;for(const a of this.cases){const r=this.results.get(a.id);if(!(!r||r.manual||a.expectNoThrow)){if(a.expectThrowExec){t&&(!a.expectThrowSlot||a.expectThrowSlot===e)&&(r.manual=!0,i=!0);continue}a.expectedSeq.length>0&&this.seqContainsSubsequence(this.manualSeq,a.expectedSeq)&&(r.manual=!0,i=!0)}}i&&((n=this.onStatusChange)==null||n.call(this))}seqContainsSubsequence(t,e){if(e.length===0||t.length<e.length)return!1;for(let i=0;i<=t.length-e.length;i++){let n=!0;for(let a=0;a<e.length;a++)if(t[i+a]!==e[a]){n=!1;break}if(n)return!0}return!1}finishActiveCase(t){const e=this.activeCase;if(!e)return;const i=this.results.get(e.id);if(i){let n=!1;e.expectNoThrow?(n=!this.observedThrowExec&&!this.observedSeq.includes("throw"),i.detail=n?"不発OK (原作準拠)":`誤発動: ${this.observedSeq.join("→")}`):e.expectThrowExec?(n=this.observedThrowExec&&(!e.expectThrowSlot||this.observedThrowSlot===e.expectThrowSlot),i.detail=n?`投げ成立 OK (${this.observedThrowSlot??"throw"})`:`未成立 (期待:${e.expectThrowSlot??"throw"} / 実測:${this.observedThrowSlot??this.observedSeq.join("→")??"なし"})`):e.expectDownHit?(n=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq)&&this.observedDownHit,i.detail=n?`ダウン命中 OK (${this.observedSeq.join("→")})`:`NG (技:${this.observedSeq.join("→")||"なし"} / 命中:${this.observedDownHit?"済":"未"})`):(n=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq),i.detail=n?`OK (${this.observedSeq.join("→")})`:`NG (期待:${e.expectedSeq.join("→")} / 実測:${this.observedSeq.join("→")||"なし"})`),i.auto=n?"pass":"fail"}this.startNextCase(t)}}const g1=149.625,v1=Math.tan(42*Math.PI/360);function b1(s){const t=Math.max(40,s),e=Math.atan(g1/t*v1);return Math.max(10,Math.min(75,e*360/Math.PI))}const Ys=[{frame30:0,mode:1,focalScale:232,pos:[2,1,9],look:[0,1,0]},{frame30:1,mode:1,focalScale:232,pos:[2,1,9],look:[0,1,0]},{frame30:90,mode:0,focalScale:232,pos:[-2,1,9],look:[0,1,0]},{frame30:91,mode:0,focalScale:232,pos:[-1.61,.54,4.05],look:[-.3,.65,1.1]},{frame30:103,mode:2,focalScale:170,pos:[-8.1,.24,1.84],look:[.15,.65,1.1]},{frame30:194,mode:0,focalScale:150,pos:[-3,.24,5.1],look:[.15,.65,1.1]},{frame30:195,mode:1,focalScale:400,pos:[-5,.3,10],look:[0,.5,0]},{frame30:223,mode:0,focalScale:400,pos:[-5,.3,10],look:[3,.5,0]},{frame30:224,mode:1,focalScale:150,pos:[3.1,.5,5.4],look:[1.95,.8,0]},{frame30:270,mode:0,focalScale:150,pos:[-.27,.5,6.46],look:[2.5,.8,0]},{frame30:271,mode:1,focalScale:150,pos:[8,1,5],look:[0,1,0]},{frame30:331,mode:1,focalScale:150,pos:[3.7,.15,1.5],look:[.85,.45,0]},{frame30:360,mode:0,focalScale:150,pos:[3,.15,1.2],look:[.85,.45,0]},{frame30:361,mode:0,focalScale:450,pos:[-10,1,-8],look:[0,1,0]},{frame30:411,mode:1,focalScale:300,pos:[-.1,1.21,2.55],look:[.55,.9,0]},{frame30:500,mode:0,focalScale:300,pos:[-10,.5,12],look:[0,.5,0]},{frame30:501,mode:1,focalScale:500,pos:[0,1,15],look:[0,1,0]},{frame30:523,mode:0,focalScale:500,pos:[0,1,15],look:[2.4,1,0]},{frame30:524,mode:0,focalScale:250,pos:[0,1,3],look:[2.4,1,0]},{frame30:538,mode:0,focalScale:250,pos:[2.55,.25,6.35],look:[1.65,.6,0]},{frame30:591,mode:1,focalScale:250,pos:[1,1.5,2.35],look:[-.95,1.3,0]},{frame30:680,mode:0,focalScale:250,pos:[-.45,1.5,2.35],look:[-.95,1.3,0]},{frame30:681,mode:1,focalScale:150,pos:[-5,1.19,.89],look:[0,1,0]},{frame30:741,mode:1,focalScale:150,pos:[5,1.19,.89],look:[0,1,0]},{frame30:850,mode:0,focalScale:150,pos:[12.3,1.19,.89],look:[0,1,0]}];function x1(s){let t=0;for(let c=0;c<Ys.length&&s>=Ys[c].frame30;c++)t=c;const e=Ys[t],i=Ys[Math.min(Ys.length-1,t+1)],n=b1(e.focalScale);if(e.mode===0||e===i||i.frame30<=e.frame30)return{pos:[e.pos[0],e.pos[1],e.pos[2]],look:[e.look[0],e.look[1],e.look[2]],fov:n,keyIndex:t};const a=i.frame30-e.frame30,r=Math.max(0,Math.min(1,(s-e.frame30)/a));if(e.mode===1)return{pos:[e.pos[0]+(i.pos[0]-e.pos[0])*r,e.pos[1]+(i.pos[1]-e.pos[1])*r,e.pos[2]+(i.pos[2]-e.pos[2])*r],look:[e.look[0]+(i.look[0]-e.look[0])*r,e.look[1]+(i.look[1]-e.look[1])*r,e.look[2]+(i.look[2]-e.look[2])*r],fov:n,keyIndex:t};const o=Math.hypot(e.pos[0]-e.look[0],e.pos[1]-e.look[1],e.pos[2]-e.look[2]),l=e.pos[0]+(i.pos[0]-e.pos[0])*r,h=e.pos[1]+(i.pos[1]-e.pos[1])*r,u=e.pos[2]+(i.pos[2]-e.pos[2])*r,d=Math.max(.001,Math.hypot(l-e.look[0],h-e.look[1],u-e.look[2])),p=o/d;return{pos:[e.look[0]+(l-e.look[0])*p,e.look[1]+(h-e.look[1])*p,e.look[2]+(u-e.look[2])*p],look:[e.look[0],e.look[1],e.look[2]],fov:n,keyIndex:t}}const Ka=[{id:"cut1_sarah_vs_kage",start30:0,end30:194,p1Id:"sarah",p2Id:"kage",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"SARAH BRYANT",p2Name:"KAGE-MARU"},{id:"cut2_pai_vs_jacky",start30:194,end30:270,p1Id:"pai",p2Id:"jacky-2p",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.5,0],p1Name:"PAI CHAN",p2Name:"JACKY BRYANT"},{id:"cut3_jeffry_vs_wolf",start30:270,end30:360,p1Id:"jeffry",p2Id:"wolf",stageRingId:"jacky",p1Start:[-.6,0],p2Start:[.6,0],p1Name:"JEFFRY McWILD",p2Name:"WOLF HAWKFIELD"},{id:"cut4_sarah_vs_lau",start30:360,end30:410,p1Id:"sarah",p2Id:"lau",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"SARAH BRYANT",p2Name:"LAU CHAN"},{id:"cut5_kage_vs_sarah",start30:410,end30:500,p1Id:"kage",p2Id:"sarah",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"KAGE-MARU",p2Name:"SARAH BRYANT"},{id:"cut6_jacky_vs_jeffry",start30:500,end30:590,p1Id:"jacky-2p",p2Id:"jeffry",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"JACKY BRYANT",p2Name:"JEFFRY McWILD"},{id:"cut7_akira_vs_lau",start30:590,end30:900,p1Id:"akira-2p",p2Id:"lau",stageRingId:"jacky",p1Start:[-1.3,0],p2Start:[.3,.5],p1Name:"AKIRA YUKI",p2Name:"LAU CHAN"}];function _1(s){return s<242?{bank:1,id:Math.max(0,s-1)}:{bank:2,id:s-242}}function Se(s,t,e,i=0){const{bank:n,id:a}=_1(e);return{frame30:s,actor:t,vid:e,bank:n,id:a,flags:i}}const kd=[Se(90,0,1,0),Se(100,0,9,0),Se(194,0,133,0),Se(200,0,60,0),Se(206,0,61,0),Se(213,0,340,0),Se(270,0,57,0),Se(282,0,113,15),Se(360,0,238,15),Se(420,0,320,15),Se(505,0,133,0),Se(511,0,60,0),Se(517,0,61,0),Se(529,0,9,0),Se(692,0,4,0),Se(707,0,130,0),Se(712,0,99,0),Se(726,0,130,0),Se(728,0,243,0),Se(92,1,60,0),Se(272,1,60,0),Se(694,1,4,0)],co={1:{dur30:12,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.32,advanceM:.22,whooshTier:"light"},4:{dur30:25,hit30:8,dmg:30,isKick:!0,knockdown:!1,launchVy:0,knockbackVx:.45,advanceM:.35,whooshTier:"medium"},9:{dur30:33,hit30:9,dmg:40,isKick:!0,knockdown:!0,spinKnockdown:!0,launchVy:3.1,knockbackVx:2.85,advanceM:.45,whooshTier:"heavy",voiceRow:4},57:{dur30:20,hit30:6,dmg:12,isKick:!0,knockdown:!1,launchVy:0,knockbackVx:.28,advanceM:.26,whooshTier:"medium"},60:{dur30:15,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.22,advanceM:.24,whooshTier:"light"},61:{dur30:16,hit30:6,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.24,advanceM:.24,whooshTier:"medium"},99:{dur30:25,hit30:9,dmg:20,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.36,advanceM:.38,whooshTier:"medium"},130:{dur30:20,hit30:0,dmg:0,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:0,advanceM:.46,whooshTier:"light"},133:{dur30:16,hit30:5,dmg:12,isKick:!1,knockdown:!1,launchVy:0,knockbackVx:.24,advanceM:.42,whooshTier:"light"},243:{dur30:21,hit30:6,dmg:65,isKick:!1,knockdown:!0,launchVy:4.9,knockbackVx:4.1,advanceM:.56,whooshTier:"heavy",voiceRow:1,hitSfxIdx:1},340:{dur30:38,hit30:10,dmg:50,isKick:!0,knockdown:!0,spinKnockdown:!0,launchVy:3.6,knockbackVx:3.3,advanceM:.48,whooshTier:"heavy",voiceRow:4}},Wa={113:{atkBank:1,atkId:112,defBank:1,defId:113,atkDur30:80,defDur30:80,slam30:46,voiceRow:0},238:{atkBank:1,atkId:237,defBank:1,defId:238,atkDur30:57,defDur30:37,slam30:26,voiceRow:0},320:{atkBank:2,atkId:78,defBank:2,defId:79,atkDur30:45,defDur30:70,slam30:59,voiceRow:2}},pl=900*2,_h=300,M1=1200,y1=pl+_h+M1,ho=9.80001;function Sd(s,t,e,i){return{fighterId:s,x:t,y:0,z:e,vx:0,vy:0,vz:0,facingYaw:i,state:"idle",stateFrame:0,moveId:null,moveFrame:0,hitstunLow:!1,postThrowDown:!1,airLandBounce:!1,victoryVariant:0}}class w1{constructor(){P(this,"active",!1);P(this,"tick",0);P(this,"lastSceneKey","");P(this,"lastCamKeyIdx",-1);P(this,"emittedSfxKeys",new Set)}start(){this.active=!0,this.tick=0,this.lastSceneKey="",this.lastCamKeyIdx=-1,this.emittedSfxKeys.clear()}stop(){this.active=!1,this.tick=0,this.lastSceneKey="",this.lastCamKeyIdx=-1,this.emittedSfxKeys.clear()}emitOnce(t,e,i){this.emittedSfxKeys.has(t)||(this.emittedSfxKeys.add(t),i.push(e))}step(){if(!this.active)return null;const t=this.tick%y1,e=t===0;if(e&&this.tick>0&&(this.emittedSfxKeys.clear(),this.lastCamKeyIdx=-1),this.tick++,t<pl){const a=t*.5,r=Math.max(0,Ka.findIndex(k=>a>=k.start30&&a<k.end30)),o=Ka[r]??Ka[Ka.length-1],l=`v60:${o.id}`,h=l!==this.lastSceneKey;this.lastSceneKey=l;const u=x1(a),d=h||u.keyIndex!==this.lastCamKeyIdx;this.lastCamKeyIdx=u.keyIndex;const p=[],c=Sd(o.p1Id,o.p1Start[0],o.p1Start[1],Math.PI*.5),m=Sd(o.p2Id,o.p2Start[0],o.p2Start[1],-Math.PI*.5),v=kd.filter(k=>k.actor===0&&k.frame30>=o.start30&&k.frame30<=a),g=kd.filter(k=>k.actor===1&&k.frame30>=o.start30&&k.frame30<=a);let f=0,y=0,M=null;for(let k=0;k<v.length;k++){const S=v[k],b=Math.max(0,a-S.frame30);if(S.flags===15&&Wa[S.vid]){const z=Wa[S.vid];this.emitOnce(`thr:${S.frame30}`,{kind:"throw",fighterId:o.p1Id,voiceRow:z.voiceRow},p),b>=z.slam30&&this.emitOnce(`slam:${S.frame30}`,{kind:"throwSlam",fighterId:o.p2Id},p);continue}const _=co[S.vid];if(!_)continue;this.emitOnce(`w:${S.frame30}`,{kind:"whoosh",fighterId:o.p1Id,whooshTier:_.whooshTier,voiceRow:_.voiceRow},p);const C=k+1<v.length?v[k+1].frame30:S.frame30+_.dur30,F=Math.max(1,Math.min(_.dur30,C-S.frame30)),L=Math.min(1,b/F);if(f+=_.advanceM*L,_.hit30>0&&b>=_.hit30){const z=S.frame30+_.hit30;if(M={ev:S,meta:_,hitAt30:z},this.emitOnce(`hit:${S.frame30}`,{kind:_.knockdown||_.dmg>=30?"hitHeavy":"hitLight",fighterId:o.p1Id,damage:_.dmg,isKick:_.isKick,hitSfxIdx:_.hitSfxIdx},p),!_.knockdown){const Y=Math.min(10,a-z);y+=_.knockbackVx*Math.min(1,Y/4)}}}const x=v.length>0?v[v.length-1]:null,E=g.length>0?g[g.length-1]:null;if(x&&x.flags===15&&Wa[x.vid]){const k=Wa[x.vid],S=Math.max(0,a-x.frame30);c.x=o.p1Start[0],c.z=o.p1Start[1],m.x=o.p1Start[0],m.z=o.p1Start[1],m.facingYaw=c.facingYaw,c.directRomMotion={bank:k.atkBank,id:k.atkId,frameFloat:Math.min(k.atkDur30-1,S),loop:!1,useRomY:!0,useRomXZ:!0},m.directRomMotion={bank:k.defBank,id:k.defId,frameFloat:Math.min(k.defDur30-1,S),loop:!1,useRomY:!0,useRomXZ:!0}}else{const k=o.p2Start[0]-o.p1Start[0],S=o.p2Start[1]-o.p1Start[1],b=Math.max(.001,Math.hypot(k,S)),_=k/b,C=S/b;if(Math.abs(S)>.05&&(c.facingYaw=Math.atan2(k,S),m.facingYaw=Math.atan2(-k,-S)),c.x=o.p1Start[0]+_*f,c.z=o.p1Start[1]+C*f,x){const F=Math.max(0,a-x.frame30),L=co[x.vid];!L||F<L.dur30?c.directRomMotion={bank:x.bank,id:x.id,frameFloat:F,loop:!1,useRomY:!0}:(c.state="idle",c.stateFrame=Math.floor((F-L.dur30)*2))}else c.state="idle",c.stateFrame=Math.floor((a-o.start30)*2);if(M){const{ev:F,meta:L,hitAt30:z}=M,Y=Math.max(0,(a-z)/30),U=Math.floor((a-z)*2);if(L.knockdown){const V=2*L.launchVy/ho,H=Math.min(Y,V),at=Math.max(0,L.launchVy*H-.5*ho*H*H),q=Y<=V?Y:V+(1-Math.exp(-(Y-V)*4.5))*.35;if(m.x=o.p2Start[0]+_*(y+L.knockbackVx*q),m.z=o.p2Start[1]+C*(y+L.knockbackVx*q),m.y=at,o.p2Id.startsWith("kage")){m.hatKnockedOff=!0;const Q=`hat:${F.frame30}`;this.emittedSfxKeys.has(Q)||(this.emittedSfxKeys.add(Q),m.hatKnockImpulse=[_*2.6,3.4,C*1.2+.9])}if(L.spinKnockdown){const Q=Math.max(0,a-z);m.directRomMotion={bank:1,id:87,frameFloat:Math.min(29,Q),loop:!1,useRomY:!0},Y>=V&&(m.y=0,this.emitOnce(`mat:${F.frame30}`,{kind:"matLand",fighterId:o.p2Id},p))}else if(Y<V)m.state="juggle",m.stateFrame=U,m.vy=L.launchVy-ho*Y;else{const Q=Math.floor((Y-V)*60);m.state="knockdown",m.airLandBounce=!0,m.stateFrame=Q,this.emitOnce(`mat:${F.frame30}`,{kind:"matLand",fighterId:o.p2Id},p)}}else m.x=o.p2Start[0]+_*y,m.z=o.p2Start[1]+C*y,U<24?(m.state="hitstun",m.stateFrame=U):(m.state="idle",m.stateFrame=U-24)}else if(E){const F=Math.max(0,a-E.frame30),L=co[E.vid];this.emitOnce(`w1:${E.frame30}`,{kind:"whoosh",fighterId:o.p2Id,whooshTier:(L==null?void 0:L.whooshTier)??"light"},p),!L||F<L.dur30?m.directRomMotion={bank:E.bank,id:E.id,frameFloat:F,loop:!1,useRomY:!0}:(m.state="idle",m.stateFrame=Math.floor((F-L.dur30)*2))}else m.state="idle",m.stateFrame=Math.floor((a-o.start30)*2)}const T=r===6&&a>=682;return{act:"v60_opening",restartOpeningBgm:e,sceneSwap:h?{p1Id:o.p1Id,p2Id:o.p2Id,stageRingId:o.stageRingId,hideP2:!1,startDemoBout:!1}:null,pairPoses:{p1:c,p2:m},camera:{pos:u.pos,look:u.look,fov:u.fov,hardCut:d},sfxEvents:p,ui:{showTitle:T,showFullTitleLogo:!1,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!1}}}if(t<pl+_h){const a="act1b:title_logo";return this.lastSceneKey=a,{act:"title_logo",restartOpeningBgm:!1,sceneSwap:null,pairPoses:null,camera:null,sfxEvents:[],ui:{showTitle:!1,showFullTitleLogo:!0,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!1}}}const i="act2:demo_bout",n=i!==this.lastSceneKey;return this.lastSceneKey=i,{act:"demo_bout",restartOpeningBgm:!1,sceneSwap:n?{p1Id:"akira",p2Id:"jacky",stageRingId:"jacky",hideP2:!1,startDemoBout:!0}:null,pairPoses:null,camera:null,sfxEvents:[],ui:{showTitle:!1,showFullTitleLogo:!1,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!0}}}}const k1=954236,Xs=18,Ed=954816,Ya=1027876;function S1(s){const t=s.motionBank2;if(!t||t.byteLength<Ya+12+2976*2)return null;const e=new DataView(t.buffer,t.byteOffset,t.byteLength),i=e.getUint32(Ed,!0);if(i<100||i>8192)return null;const n=e.getUint32(Ya+4,!0),a=e.getUint32(Ya+8,!0);if(n!==48||a!==62)return null;const r=new Uint8Array(Xs*16),o=new Uint8Array(Xs*16),l=new Uint8Array(Xs*16);for(let m=0;m<Xs*16;m++){const v=e.getUint16(k1+m*2,!0);r[m]=(v&31)*255/31,o[m]=(v>>5&31)*255/31,l[m]=(v>>10&31)*255/31}const h=a*8,u=n*8,d=new Uint8ClampedArray(h*u*4),p=Ed+4,c=Ya+12;for(let m=0;m<n;m++)for(let v=0;v<a;v++){const g=e.getUint16(c+(m*a+v)*2,!0),f=g&8191,y=(g>>7&255)-64;if(f>=i||y<0||y>=Xs)continue;const M=p+f*32,x=y*16;for(let E=0;E<8;E++){const T=M+E*4,S=((m*8+E)*h+v*8)*4;for(let b=0;b<4;b++){const _=t[T+b],C=_>>4&15,F=_&15;if(C!==0){const L=S+b*8;d[L]=r[x+C],d[L+1]=o[x+C],d[L+2]=l[x+C],d[L+3]=255}if(F!==0){const L=S+b*8+4;d[L]=r[x+F],d[L+1]=o[x+F],d[L+2]=l[x+F],d[L+3]=255}}}}return{width:h,height:u,rgba:d}}function E1(s){const t=S1(s);if(!t||typeof document>"u")return null;const e=document.createElement("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");if(!i)return null;const n=new ImageData(new Uint8ClampedArray(t.rgba),t.width,t.height);return i.putImageData(n,0,0),e.toDataURL("image/png")}const Xa=["stick","g","p","k"],Td="vf1_vpad_layout_v2",Ad="vf1_graphics_quality_v1",Pd="vf1_fullscreen_aspect_v1",Oi=[{id:"akira",name:"AKIRA",fullName:"AKIRA YUKI",style:"BAJIQUAN / 八極拳",country:"JAPAN"},{id:"pai",name:"PAI",fullName:"PAI CHAN",style:"ENSHOUKEN / 燕青拳",country:"HONG KONG"},{id:"lau",name:"LAU",fullName:"LAU CHAN",style:"KOENKEN / 虎燕拳",country:"CHINA"},{id:"wolf",name:"WOLF",fullName:"WOLF HAWKFIELD",style:"PRO WRESTLING",country:"CANADA"},{id:"jeffry",name:"JEFFRY",fullName:"JEFFRY McWILD",style:"PANKRATION",country:"AUSTRALIA"},{id:"kage",name:"KAGE",fullName:"KAGE-MARU",style:"HAGAKURE NINJUTSU",country:"JAPAN"},{id:"sarah",name:"SARAH",fullName:"SARAH BRYANT",style:"MARTIAL ARTS",country:"U.S.A."},{id:"jacky",name:"JACKY",fullName:"JACKY BRYANT",style:"JEET KUNE DO",country:"U.S.A."}],ja=["jacky","jeffry","sarah","kage","pai","wolf","lau","akira","dural"],uo=2,po=98,fo=2,mo=95,go=.35,vo=3,qs={stick:{x:15,y:20,scale:1},g:{x:71,y:15,scale:1},p:{x:81,y:21,scale:1},k:{x:91,y:17,scale:1}};function bo(){return{stick:{...qs.stick},g:{...qs.g},p:{...qs.p},k:{...qs.k}}}const T1=[{title:"Stage Ring Floor",meta:"Bank 0 #0 (True ROM Color)",bank:0,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Stage Ring Platform",meta:"Bank 0 #1 (8m×8m)",bank:0,objectIndex:1,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Akira Head (499p)",meta:"Bank 0 #454 (白鉢巻・本番)",bank:0,objectIndex:454,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Akira Gi Torso (431p)",meta:"Bank 0 #460 (白道着・黒帯)",bank:0,objectIndex:460,paletteId:"vf1-arcade",orientation:"bone-xup"},{title:"Kage-Maru Head (433p)",meta:"Bank 0 #95 (甲額当て)",bank:0,objectIndex:95,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Fist/Hand Morph 64f",meta:"Bank 1 #0 (143p×64)",bank:1,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown",playMorph:!0},{title:"AM2 Palm Logo",meta:"Bank 3 #789 (3098p)",bank:3,objectIndex:789,paletteId:"vf1-arcade",orientation:"raw-yup"},{title:"3D Emblem / Logo B",meta:"Bank 3 #790 (2801p)",bank:3,objectIndex:790,paletteId:"vf1-arcade",orientation:"raw-yup"}],He=xh;class A1{constructor(){P(this,"romSet",null);P(this,"catalog",null);P(this,"pcmCatalog",null);P(this,"motionCatalog",null);P(this,"audio",new cv);P(this,"bgm",new uv);P(this,"viewer");P(this,"combat",new hl("AKIRA","DURAL"));P(this,"input",new h1);P(this,"moveTester",new m1);P(this,"attractDemo",new w1);P(this,"attractSavedBgmSlot",4);P(this,"lastAttractUiKey","");P(this,"lastAttractAct","");P(this,"romTitleLogoUrl",null);P(this,"charSelectActive",!1);P(this,"charSelectIdx",0);P(this,"charSelectPadCooldown",0);P(this,"arcadeModeActive",!1);P(this,"arcadeStageIdx",0);P(this,"arcadeAdvanceTimer",0);P(this,"fullScreenAspect",!1);P(this,"showInputMonitor",!0);P(this,"lastInputHudKey","");P(this,"wasAutoTesting",!1);P(this,"isPlayMode",!0);P(this,"romCachedInBrowser",!1);P(this,"cpuDifficulty","normal");P(this,"p1CpuEnabled",!1);P(this,"spectateMode",!1);P(this,"spectateNextTimer",0);P(this,"playSfxEnabled",!0);P(this,"playBgmEnabled",!0);P(this,"audioUserMuted",!1);P(this,"isPaused",!1);P(this,"connectedGamepadCount",0);P(this,"connectedGamepadLabel","");P(this,"selectedBgmSlot",4);P(this,"showTouchPad",!1);P(this,"vpadEditMode",!1);P(this,"vpadEditTarget","stick");P(this,"vpadLayout",bo());P(this,"lastHudKey","");P(this,"arenaVersus",!0);P(this,"p1FighterId","akira");P(this,"p2FighterId","dural");P(this,"stageRingId","akira");P(this,"p1Pose","stance");P(this,"p2Pose","stance");P(this,"selectedBank",0);P(this,"selectedObjIdx",1);P(this,"selectedPalette",hs[0]);P(this,"minPolysFilter",0);P(this,"morphPlaying",!1);P(this,"activeMorphSeq",null);P(this,"morphFrameFloat",0);P(this,"morphFps",12);P(this,"selectedPcmChip",1);P(this,"selectedSampleIdx",0);P(this,"pcmSampleRate",32e3);P(this,"pcmPitch",0);P(this,"pcmLoop",!1);this.renderShell(),this.bgm.setVolume(.48),this.viewer=new e1(this.el("viewport")),this.bindEvents(),this.tryAutoLoadDevRom()}el(t){const e=document.getElementById(t);if(!e)throw new Error(`Missing element #${t}`);return e}renderShell(){const t=document.getElementById("app");t.innerHTML=`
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
                  <option value="low">軽量・60FPS優先 (Low — 低スペック向け)</option>
                </select>
              </label>

              <div class="toggle-grid">
                <label class="toggle"><input id="chk-play-sfx" type="checkbox" checked /> MultiPCM SFX</label>
                <label class="toggle"><input id="chk-play-bgm" type="checkbox" checked /> ROM BGM</label>
                <label class="toggle"><input id="chk-touch-pad" type="checkbox" /> Touch Pad</label>
                <label class="toggle"><input id="chk-play-30fps" type="checkbox" /> 30 FPS VF1</label>
                <label class="toggle" style="grid-column: span 2;"><input id="chk-fullscreen-aspect" type="checkbox" /> 全画面比率表示 (OFF時は縦長画面で4:3上部表示)</label>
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
                <div id="attract-demo-badge" class="attract-demo-badge">DEMO PLAY</div>
                <div class="attract-footer">
                  <span class="attract-press-start">PRESS START / TAP TO PLAY</span>
                </div>
              </div>
              <!-- 1993 VF1 Arcade Character Select Overlay -->
              <div id="char-select-overlay" class="char-select-overlay">
                <div class="cs-header">
                  <div class="cs-title">SELECT YOUR FIGHTER</div>
                  <div class="cs-sub">ARCADE MODE · STAGE 1–8 + FINAL BOSS DURAL</div>
                </div>
                <div id="cs-bio" class="cs-bio">
                  <div id="cs-bio-name" class="cs-bio-name">AKIRA YUKI</div>
                  <div id="cs-bio-meta" class="cs-bio-meta">BAJIQUAN / 八極拳 · JAPAN</div>
                </div>
                <div id="cs-grid" class="cs-grid"></div>
                <div class="cs-actions">
                  <button type="button" id="btn-cs-start" class="btn amber cs-start-btn">▶ FIGHT! (START)</button>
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

          <button id="btn-exit-fs" class="btn btn-sm btn-exit-fs">☰ Setup / Exit</button>
          <button id="btn-audio-pill" class="audio-pill active" title="音声 ON / OFF 切替">🔊</button>
          <button id="btn-hud-pause" class="hud-pause-pill" title="一時停止 / 再開">⏸</button>
          <button id="btn-vpad-quick-edit" class="vpad-quick-edit-pill" title="仮想パッドの位置・サイズをスワイプ＆−/＋で調整">⚙ 配置</button>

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
            <div class="hud-build-ts" id="hud-build-ts">v125 · 2026-12-28 08:06 JST</div>
            <div class="hud-fps" id="hud-fps">-- FPS</div>
            <div id="hud-framems">CPU render: -- ms</div>
            <div id="hud-tris">Tris: -- | Calls: --</div>
            <div id="hud-dpr">DPR: -- | Cap: --</div>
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
        </main>
      </div>
    `;const e=this.el("p1-fighter-select"),i=this.el("p2-fighter-select"),n=this.el("play-p1-select"),a=this.el("play-p2-select");for(const p of Ee)for(const c of[e,i,n,a]){const m=document.createElement("option");m.value=p.id,m.textContent=p.name,c.appendChild(m)}e.value=this.p1FighterId,i.value=this.p2FighterId,n.value=this.p1FighterId,a.value=this.p2FighterId;const r=this.el("stage-ring-select"),o=this.el("play-ring-select");for(const p of He)for(const c of[r,o]){const m=document.createElement("option");m.value=p.id,m.textContent=p.label,c.appendChild(m)}this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.vpadLayout=this.loadVPadLayout(),this.applyVPadLayout(),this.input.bindVirtualPad(this.el("virtual-pad")),this.bindVPadLayoutEditor();const l=this.el("palette-select");for(const p of hs){const c=document.createElement("option");c.value=p.id,c.textContent=p.name,l.appendChild(c)}const h=this.el("preset-grid");for(const p of T1){const c=document.createElement("button");c.className="preset-btn",c.innerHTML=`<span class="p-title">${p.title}</span><span class="p-meta">${p.meta}</span>`,c.addEventListener("click",()=>this.applyPreset(p)),h.appendChild(c)}const u=this.el("cs-grid");Oi.forEach((p,c)=>{const m=document.createElement("button");m.type="button",m.className="cs-card",m.dataset.csIdx=String(c),m.innerHTML=`<span class="cs-card-num">${c+1}</span><span class="cs-card-name">${p.name}</span><span class="cs-card-country">${p.country}</span>`,m.addEventListener("click",v=>{v.stopPropagation(),this.charSelectActive&&(this.charSelectIdx===c?this.confirmCharSelect():this.selectCharCursor(c))}),u.appendChild(m)});try{this.fullScreenAspect=window.localStorage.getItem(Pd)==="1"}catch{this.fullScreenAspect=!1}this.el("chk-fullscreen-aspect").checked=this.fullScreenAspect;const d=this.el("rom-motion-preset");for(const p of bv){const c=document.createElement("option");c.value=`${p.bank}:${p.id}`,c.textContent=p.label,d.appendChild(c)}}bindEvents(){var d,p;document.querySelectorAll(".tab-btn").forEach(c=>{c.addEventListener("click",()=>{const m=c.dataset.tab;document.querySelectorAll(".tab-btn").forEach(v=>v.classList.remove("active")),document.querySelectorAll(".tab-panel").forEach(v=>v.classList.remove("active")),c.classList.add("active"),this.el(`tab-${m}`).classList.add("active"),m==="play"&&this.romSet?this.enterPlayMode(!0):(this.exitPlayMode(),m==="fighter"&&this.romSet?this.rebuildArena(!1):m==="browse"&&this.romSet&&this.selectObject(this.selectedBank,this.selectedObjIdx,!0))})}),this.el("btn-open-rom-play").addEventListener("click",()=>this.el("file-input").click()),this.el("btn-play-restart").addEventListener("click",()=>{this.audio.unlock().then(c=>{c&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.enterPlayMode(!0)}),this.el("btn-app-reload").addEventListener("click",()=>{"serviceWorker"in navigator?navigator.serviceWorker.getRegistration().then(c=>c==null?void 0:c.update().catch(()=>{})).catch(()=>{}).finally(()=>window.location.reload()):window.location.reload()}),this.el("btn-hud-rematch").addEventListener("click",()=>{this.audio.unlock().then(c=>{c&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.combat.resetMatch()}),this.el("btn-play-fullscreen").addEventListener("click",()=>{this.audio.unlock().then(c=>{c&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.el("app-layout").classList.add("fullscreen-play"),this.el("sidebar").classList.remove("open"),this.viewer.triggerResize()}),this.el("btn-exit-fs").addEventListener("click",()=>{this.el("app-layout").classList.remove("fullscreen-play"),this.viewer.triggerResize()}),this.el("btn-attract-demo").addEventListener("click",()=>{this.romSet&&(this.attractDemo.active||this.charSelectActive||this.arcadeModeActive?this.enterDebugMode():this.audio.unlock().then(()=>{this.startAttractDemo()}))}),this.el("btn-cs-start").addEventListener("click",c=>{c.stopPropagation(),this.charSelectActive&&this.confirmCharSelect()}),this.el("chk-fullscreen-aspect").addEventListener("change",c=>{this.fullScreenAspect=c.target.checked;try{window.localStorage.setItem(Pd,this.fullScreenAspect?"1":"0")}catch{}this.applyViewportAspectLayout()}),window.addEventListener("resize",()=>this.applyViewportAspectLayout()),this.applyViewportAspectLayout(),window.addEventListener("keydown",c=>{if(!(c.target instanceof HTMLInputElement||c.target instanceof HTMLSelectElement)){if(this.attractDemo.active&&!c.metaKey&&!c.ctrlKey&&!c.altKey){c.preventDefault(),this.audio.unlock().then(()=>this.openCharSelectFromAttract());return}this.charSelectActive&&!c.metaKey&&!c.ctrlKey&&!c.altKey&&(c.key==="ArrowRight"||c.key==="d"||c.key==="D"?(c.preventDefault(),this.selectCharCursor((this.charSelectIdx+1)%Oi.length)):c.key==="ArrowLeft"||c.key==="a"||c.key==="A"?(c.preventDefault(),this.selectCharCursor((this.charSelectIdx+Oi.length-1)%Oi.length)):c.key==="ArrowDown"||c.key==="s"||c.key==="S"?(c.preventDefault(),this.selectCharCursor((this.charSelectIdx+4)%Oi.length)):c.key==="ArrowUp"||c.key==="w"||c.key==="W"?(c.preventDefault(),this.selectCharCursor((this.charSelectIdx+4)%Oi.length)):(c.key==="Enter"||c.key===" "||c.key==="j"||c.key==="J"||c.key==="k"||c.key==="K")&&(c.preventDefault(),this.confirmCharSelect()))}}),this.el("game-screen").addEventListener("pointerdown",c=>{var m;(m=c.target)!=null&&m.closest("#char-select-overlay")||this.attractDemo.active&&this.audio.unlock().then(()=>this.openCharSelectFromAttract())}),this.el("play-p1-select").addEventListener("change",c=>{this.p1FighterId=c.target.value,this.el("p1-fighter-select").value=this.p1FighterId,this.enterPlayMode(!0)}),this.el("play-p1-mode-select").addEventListener("change",c=>{this.p1CpuEnabled=c.target.value==="cpu",!this.p1CpuEnabled&&!this.moveTester.isAutoRunning&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1)}),this.el("play-p2-select").addEventListener("change",c=>{this.p2FighterId=c.target.value,this.el("p2-fighter-select").value=this.p2FighterId,this.enterPlayMode(!0)}),this.el("play-diff-select").addEventListener("change",c=>{this.cpuDifficulty=c.target.value,this.combat.setDifficulty(this.cpuDifficulty),this.input.setLocal2P(this.cpuDifficulty==="human")}),this.el("play-timer-select").addEventListener("change",c=>{const m=Number(c.target.value);this.combat.setRoundTimeLimit(Number.isFinite(m)?m:30)}),this.el("play-ring-size-select").addEventListener("change",c=>{const m=c.target.value,v=He.find(f=>f.id===this.stageRingId);this.combat.setRingSizeMode(m,(v==null?void 0:v.ringIds)!==null);const g=m==="8"?1:m==="12"?1.5:m==="16"?2:2.5;this.viewer.setStageRingScale(g)}),this.el("play-ring-select").addEventListener("change",c=>{this.stageRingId=c.target.value,this.el("stage-ring-select").value=this.stageRingId;const m=He.find(v=>v.id===this.stageRingId);if(m){this.selectedBgmSlot=m.bgmSlot;const v=this.el("play-bgm-select");Array.from(v.options).some(g=>Number(g.value)===m.bgmSlot)&&(v.value=String(m.bgmSlot))}this.enterPlayMode(!0)});const t=(c,m=!0)=>{this.viewer.setQualityPreset(c),this.el("play-quality-select").value=c;const v=c==="high"?2:c==="balanced"?1.5:1,g=this.el("dpr-cap");if(Array.from(g.options).some(f=>Number(f.value)===v)&&(g.value=String(v)),m)try{window.localStorage.setItem(Ad,c)}catch{}};this.el("play-quality-select").addEventListener("change",c=>{const m=c.target.value;t(m,!0)});try{const c=window.localStorage.getItem(Ad);(c==="high"||c==="balanced"||c==="low")&&t(c,!1)}catch{}this.el("chk-play-sfx").addEventListener("change",c=>{this.playSfxEnabled=c.target.checked,this.updateAudioPillUi()}),this.el("chk-play-bgm").addEventListener("change",c=>{this.playBgmEnabled=c.target.checked,this.audio.unlock().then(()=>{this.bgm.setEnabled(this.playBgmEnabled&&this.isPlayMode,this.audio.getContext()),this.playBgmEnabled&&this.isPlayMode&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-bgm-select").addEventListener("change",c=>{this.selectedBgmSlot=Number(c.target.value)||10,this.audio.unlock().then(()=>{this.playBgmEnabled&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-vol-slider").addEventListener("input",c=>{const m=Number(c.target.value);this.el("play-vol-val").textContent=`${m}%`,this.audio.setVolume(m/100)}),this.el("play-bgm-vol-slider").addEventListener("input",c=>{const m=Number(c.target.value);this.el("play-bgm-vol-val").textContent=`${m}%`,this.bgm.setVolume(m/100)});const e="vf1_stage_voffset_pct",i=(c,m=!0)=>{const v=Math.max(-30,Math.min(35,Math.round(c)));if(this.viewer.setStageVerticalOffset(v),this.el("play-stage-y-slider").value=String(v),this.el("play-stage-y-val").textContent=`${v>0?"+":""}${v}%`,m)try{localStorage.setItem(e,String(v))}catch{}};let n=0;try{const c=localStorage.getItem(e);c!==null&&Number.isFinite(Number(c))?n=Number(c):(d=window.matchMedia)!=null&&d.call(window,"(pointer: coarse)").matches&&window.innerHeight>window.innerWidth&&(n=14)}catch{}i(n,!1),this.el("play-stage-y-slider").addEventListener("input",c=>{i(Number(c.target.value))}),this.el("btn-stage-y-down").addEventListener("click",()=>{i(this.viewer.getStageVerticalOffset()-2)}),this.el("btn-stage-y-up").addEventListener("click",()=>{i(this.viewer.getStageVerticalOffset()+2)}),this.el("btn-stage-y-reset").addEventListener("click",()=>{i(0)}),this.el("btn-test-sfx").addEventListener("click",()=>{this.audio.unlock().then(c=>{c&&(this.playCombatSfx({kind:"victory",fighterId:this.p1FighterId}),this.startPlayBgmIfReady()),this.updateAudioPillUi()})}),this.el("btn-audio-pill").addEventListener("click",c=>{c.stopPropagation(),this.audio.isRunning()&&!this.audioUserMuted&&(this.playSfxEnabled||this.playBgmEnabled)?(this.audioUserMuted=!0,this.playSfxEnabled=!1,this.playBgmEnabled=!1,this.el("chk-play-sfx").checked=!1,this.el("chk-play-bgm").checked=!1,this.bgm.setEnabled(!1,this.audio.getContext()),this.updateAudioPillUi()):(this.audioUserMuted=!1,this.playSfxEnabled=!0,this.playBgmEnabled=!0,this.el("chk-play-sfx").checked=!0,this.el("chk-play-bgm").checked=!0,this.audio.unlock().then(v=>{v&&(this.bgm.setEnabled(!0,this.audio.getContext()),this.startPlayBgmIfReady(),this.playCombatSfx({kind:"roundGo"})),this.updateAudioPillUi()}))}),(p=document.getElementById("btn-hud-pause"))==null||p.addEventListener("click",c=>{c.stopPropagation(),this.togglePauseState()}),this.input.onPauseShortcut(()=>{!this.isPlayMode||this.attractDemo.active||this.combat.phase!=="match_end"&&this.togglePauseState()}),this.input.onGamepadAnyPress(()=>{this.audioUserMuted||this.audio.unlock().then(c=>{c&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.attractDemo.active&&this.openCharSelectFromAttract()}),this.input.onGamepadChange((c,m)=>{this.connectedGamepadCount=c,this.connectedGamepadLabel=m,this.updatePlayBottomHint()}),this.el("chk-touch-pad").addEventListener("change",c=>{this.showTouchPad=c.target.checked,this.el("virtual-pad").classList.toggle("visible",this.showTouchPad),this.el("btn-vpad-quick-edit").classList.toggle("visible",this.showTouchPad),!this.showTouchPad&&this.vpadEditMode&&this.setVPadEditMode(!1),this.updatePlayBottomHint()}),this.el("chk-play-30fps").addEventListener("change",c=>{const m=c.target.checked?30:0;this.el("fps-cap").value=String(m),this.viewer.updateOptions({fpsCap:m})}),this.el("chk-spectate-mode").addEventListener("change",c=>{const m=c.target.checked;this.spectateMode=m,this.spectateNextTimer=0,m?((this.cpuDifficulty==="human"||this.cpuDifficulty.startsWith("debug_"))&&(this.cpuDifficulty="normal",this.el("play-diff-select").value="normal",this.input.setLocal2P(!1)),this.p1CpuEnabled=!0,this.el("play-p1-mode-select").value="cpu",this.startRandomSpectateBout()):(this.input.resetExternalPadState(),this.wasAutoTesting=!1)}),this.input.onRematchShortcut(()=>{this.isPlayMode&&this.combat.phase==="match_end"&&this.combat.resetMatch()});const a=()=>{if(!this.audioUserMuted){if(this.audio.isRunning()){window.removeEventListener("pointerdown",a,!0),window.removeEventListener("keydown",a,!0),window.removeEventListener("touchstart",a,!0),window.removeEventListener("click",a,!0);return}this.audio.unlock().then(c=>{c&&!this.audioUserMuted&&(this.startPlayBgmIfReady(),window.removeEventListener("pointerdown",a,!0),window.removeEventListener("keydown",a,!0),window.removeEventListener("touchstart",a,!0),window.removeEventListener("click",a,!0)),this.updateAudioPillUi()})}};window.addEventListener("pointerdown",a,!0),window.addEventListener("keydown",a,!0),window.addEventListener("touchstart",a,!0),window.addEventListener("click",a,!0),this.audio.onStatusChange(()=>{this.startPlayBgmIfReady(),this.updateAudioPillUi()}),window.__vf1AudioDebug=()=>({state:this.audio.getState(),running:this.audio.isRunning(),voicesPlayed:this.audio.getVoicesPlayed(),volume:this.audio.getVolume(),sfxEnabled:this.playSfxEnabled,bgmPlaying:this.bgm.isPlaying(),bgmSlot:this.bgm.getCurrentSlotId(),bgmNotes:this.bgm.getNotesTriggered(),bgmTracks:this.bgm.tracks.length}),this.moveTester.onStatusChange=()=>this.renderMoveTesterList(),this.el("chk-input-hud").addEventListener("change",c=>{this.showInputMonitor=c.target.checked,this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor)}),this.el("btn-mt-run-all").addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runAll(this.combat))}),this.el("btn-mt-stop").addEventListener("click",()=>{this.moveTester.stopAuto(),this.input.resetExternalPadState(),this.wasAutoTesting=!1}),this.viewer.onCombatStep(()=>{if(!this.isPlayMode)return null;if(this.input.pollGamepadSystem(),this.charSelectActive)return this.pollCharSelectGamepad(),this.combat.p1.state="idle",this.combat.p1.stateFrame++,{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!0,customCamera:{pos:[.35,1.32,2.75],look:[0,1.02,0],fov:40,hardCut:!1}};if(this.attractDemo.active){const E=this.attractDemo.step();if(!E)return null;this.lastAttractAct=E.act,E.restartOpeningBgm&&this.startOpeningAttractBgm(),E.sceneSwap&&this.romSet&&this.catalog&&this.loadAttractScene(E.sceneSwap),this.renderAttractUi(E.ui);for(const T of E.sfxEvents)this.playCombatSfx(T);if(E.act==="title_logo")return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!0,customCamera:null};if(E.act==="demo_bout"){this.bgm.isPlaying()&&this.bgm.stop();const T=this.viewer.getRigs();this.combat.replayEnabled=!1;const k=this.combat.computeAttractP1Input();this.combat.step(k,null,T.p1,T.p2),this.combat.consumeSparks();for(const S of this.combat.consumeSfx())this.playCombatSfx(S);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.combat.getRenderFrame()}if(E.pairPoses){const T=(k,S)=>{k.fighterId=S.fighterId,k.x=S.x,k.y=S.y,k.z=S.z,k.vx=S.vx,k.vy=S.vy,k.vz=S.vz,k.facingYaw=S.facingYaw,k.state=S.state,k.stateFrame=S.stateFrame,k.moveId=S.moveId,k.moveFrame=S.moveFrame,k.hitstunLow=S.hitstunLow,k.postThrowDown=!!S.postThrowDown,k.airLandBounce=!!S.airLandBounce,k.throwAttackerId=S.throwAttackerId,k.activeThrowSlot=S.activeThrowSlot,k.victoryVariant=S.victoryVariant??0,k.directRomMotion=S.directRomMotion,k.hatKnockedOff=!!S.hatKnockedOff,k.hatKnockImpulse=S.hatKnockImpulse??null};T(this.combat.p1,E.pairPoses.p1),T(this.combat.p2,E.pairPoses.p2)}return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:E.camera}}if(this.arcadeModeActive&&this.combat.phase==="match_end"){if(this.combat.p1.wins>=this.combat.p2.wins){this.arcadeAdvanceTimer++;const E=this.arcadeStageIdx>=ja.length-1?280:200;this.arcadeAdvanceTimer>=E&&(this.arcadeAdvanceTimer=0,this.arcadeStageIdx<ja.length-1?this.startArcadeStage(this.arcadeStageIdx+1):(this.arcadeModeActive=!1,this.startAttractDemo()))}}else this.arcadeAdvanceTimer=0;this.spectateMode&&this.combat.phase==="match_end"?(this.spectateNextTimer++,this.spectateNextTimer>=210&&(this.spectateNextTimer=0,this.startRandomSpectateBout())):this.spectateNextTimer=0;const c=this.viewer.getRigs(),m=this.combat.p2.x>=this.combat.p1.x,v=this.combat.phase==="fighting",g=v?this.moveTester.produceAutoInput(this.combat):null,f=v&&!g&&(this.p1CpuEnabled||this.spectateMode)?this.combat.computeAttractP1Input():null,y=g||f?null:this.input.sampleP1(m),M=g??f??y,x=v&&this.cpuDifficulty==="human"&&!g?this.input.sampleP2(!m):null;if(g||f?(this.input.renderExternalPadState(M,m),this.wasAutoTesting=!0):(this.wasAutoTesting||!v)&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1),this.isPaused)return this.combat.getRenderFrame();this.combat.replayEnabled=!this.moveTester.isAutoRunning,this.combat.step(M,x,c.p1,c.p2),this.moveTester.observeAfterStep(this.combat.p1,y,this.combat.p2),this.combat.consumeSparks();for(const E of this.combat.consumeSfx())this.playCombatSfx(E);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.renderInputMonitorHud(M,m),this.combat.getRenderFrame()}),this.el("btn-mobile-menu").addEventListener("click",()=>{this.el("sidebar").classList.toggle("open")});const r=this.el("file-input");this.el("btn-pick-file").addEventListener("click",()=>r.click()),this.el("btn-open-rom").addEventListener("click",()=>r.click()),this.el("btn-open-rom-2").addEventListener("click",()=>r.click()),this.el("btn-retry-dev").addEventListener("click",()=>this.tryAutoLoadDevRom()),this.el("btn-clear-rom-cache").addEventListener("click",async()=>{await Ul(),this.romCachedInBrowser=!1,this.bgm.stop(),this.populateRomInspector(),this.el("load-status").textContent="ブラウザ保存済み ROM キャッシュを削除しました。新しい ROM ZIP をドラッグ＆ドロップまたは選択してください。",this.el("drop-overlay").classList.remove("hidden")}),r.addEventListener("change",async()=>{var m;const c=(m=r.files)==null?void 0:m[0];c&&await this.loadFromBlob(c,c.name),r.value=""});const o=this.el("drop-card");window.addEventListener("dragover",c=>{c.preventDefault(),o.classList.add("dragover")}),window.addEventListener("dragleave",()=>{o.classList.remove("dragover")}),window.addEventListener("drop",async c=>{var v,g;c.preventDefault(),o.classList.remove("dragover");const m=(g=(v=c.dataTransfer)==null?void 0:v.files)==null?void 0:g[0];m&&await this.loadFromBlob(m,m.name)}),this.el("btn-mode-versus").addEventListener("click",()=>{this.arenaVersus=!0,this.el("btn-mode-versus").className="btn active-pose",this.el("btn-mode-solo").className="btn secondary",this.el("p2-fighter-wrap").style.display="flex",this.rebuildArena(!0)}),this.el("btn-mode-solo").addEventListener("click",()=>{this.arenaVersus=!1,this.el("btn-mode-solo").className="btn active-pose",this.el("btn-mode-versus").className="btn secondary",this.el("p2-fighter-wrap").style.display="none",this.rebuildArena(!0)}),this.el("p1-fighter-select").addEventListener("change",c=>{this.p1FighterId=c.target.value,this.el("play-p1-select").value=this.p1FighterId,this.rebuildArena(!1)}),this.el("p2-fighter-select").addEventListener("change",c=>{this.p2FighterId=c.target.value,this.el("play-p2-select").value=this.p2FighterId,this.rebuildArena(!1)}),this.el("stage-ring-select").addEventListener("change",c=>{this.stageRingId=c.target.value,this.el("play-ring-select").value=this.stageRingId,this.rebuildArena(!1)}),document.querySelectorAll("[data-pose]").forEach(c=>{c.addEventListener("click",()=>{const m=c.dataset.pose;if(this.p1Pose=m,this.p2Pose=m==="punch"||m==="kick"?"guard":m,this.viewer.setCustomArenaMotion(null),this.viewer.setPoses(this.p1Pose,this.p2Pose),document.querySelectorAll("[data-pose]").forEach(v=>{v.className=v===c?"btn btn-sm active-pose":"btn btn-sm secondary"}),(m==="punch"||m==="kick")&&this.romSet&&this.pcmCatalog){const v=this.romSet.multiPcmBanks[1],g=this.pcmCatalog.byChip[1];if(v&&g&&g.length>6){const f=m==="punch"?g[3]:g[5];this.audio.unlock().then(y=>{y&&this.audio.triggerOneShot(v.data,f,32e3)})}}})});const l=(c,m)=>{if(!this.motionCatalog)return;const g=(c===1?this.motionCatalog.bank1:this.motionCatalog.bank2).get(m);g&&(this.p1Pose="stance",this.viewer.setCustomArenaMotion(g),this.el("rom-motion-bank").value=String(c),this.el("rom-motion-id").value=String(m))};this.el("rom-motion-preset").addEventListener("change",c=>{const[m,v]=c.target.value.split(":");l(Number(m)===2?2:1,Number(v))});const h=c=>{if(!this.motionCatalog)return;const m=Number(this.el("rom-motion-bank").value)===2?2:1,v=m===1?this.motionCatalog.bank1:this.motionCatalog.bank2,g=Array.from(v.keys()).sort((x,E)=>x-E);if(g.length===0)return;const f=Number(this.el("rom-motion-id").value)||0,y=g.indexOf(f),M=y>=0?(y+c+g.length)%g.length:0;l(m,g[M])};this.el("btn-motion-prev").addEventListener("click",()=>h(-1)),this.el("btn-motion-next").addEventListener("click",()=>h(1)),this.el("rom-motion-id").addEventListener("change",c=>{const m=Number(this.el("rom-motion-bank").value)===2?2:1;l(m,Number(c.target.value)||0)}),this.el("rom-motion-bank").addEventListener("change",()=>{const c=Number(this.el("rom-motion-bank").value)===2?2:1;l(c,c===1?18:1)}),this.el("btn-reset-arena-cam").addEventListener("click",()=>this.viewer.resetCameraView()),this.el("pcm-chip-select").addEventListener("change",c=>{this.selectedPcmChip=Number(c.target.value),this.selectedSampleIdx=0,this.rebuildPcmList(),this.previewSelectedSample(!1)}),this.el("btn-pcm-play").addEventListener("click",()=>this.previewSelectedSample(!0)),this.el("btn-pcm-stop").addEventListener("click",()=>this.audio.stop()),this.el("chk-pcm-loop").addEventListener("change",c=>{this.pcmLoop=c.target.checked}),this.el("pcm-rate").addEventListener("change",c=>{this.pcmSampleRate=Number(c.target.value),this.previewSelectedSample(!0)}),this.el("pcm-pitch").addEventListener("input",c=>{this.pcmPitch=Number(c.target.value),this.el("pcm-pitch-val").textContent=`${this.pcmPitch>0?"+":""}${this.pcmPitch} st`}),this.el("bank-select").addEventListener("change",c=>{this.stopMorph(),this.selectedBank=Number(c.target.value),this.selectedObjIdx=0,this.rebuildObjectList(),this.selectObject(this.selectedBank,0,!0)}),this.el("btn-prev-obj").addEventListener("click",()=>this.stepObject(-1)),this.el("btn-next-obj").addEventListener("click",()=>this.stepObject(1)),this.el("obj-index-input").addEventListener("change",c=>{this.stopMorph();const m=Math.max(0,Number(c.target.value)||0);this.selectObject(this.selectedBank,m,!0)}),this.el("min-polys-slider").addEventListener("input",c=>{this.minPolysFilter=Number(c.target.value),this.el("filter-val").textContent=String(this.minPolysFilter),this.rebuildObjectList()}),this.el("btn-morph-play").addEventListener("click",()=>{this.morphPlaying=!this.morphPlaying,this.updateMorphUi()}),this.el("morph-slider").addEventListener("input",c=>{if(!this.activeMorphSeq)return;this.morphPlaying=!1;const m=Number(c.target.value);this.morphFrameFloat=m,this.selectObject(this.activeMorphSeq.bankIndex,this.activeMorphSeq.startObjectIndex+m,!1),this.updateMorphUi()}),this.el("shading-mode").addEventListener("change",c=>{this.viewer.updateOptions({shadingMode:c.target.value})}),this.el("palette-select").addEventListener("change",c=>{const m=c.target.value,v=hs.find(g=>g.id===m);v&&(this.selectedPalette=v,this.viewer.applyPalette(v,"p1"),this.el("tab-browse").classList.contains("active")&&this.selectObject(this.selectedBank,this.selectedObjIdx,!1))}),this.el("fps-cap").addEventListener("change",c=>{const m=Number(c.target.value)===30?30:0;this.el("chk-play-30fps").checked=m===30,this.viewer.updateOptions({fpsCap:m})}),this.el("axis-orient").addEventListener("change",c=>{this.viewer.updateOptions({orientation:c.target.value}),this.viewer.resetCameraView()}),this.el("dpr-cap").addEventListener("change",c=>{this.viewer.updateOptions({dprCap:Number(c.target.value)})}),this.el("chk-rotate").addEventListener("change",c=>this.viewer.updateOptions({autoRotate:c.target.checked})),this.el("chk-shadow").addEventListener("change",c=>this.viewer.updateOptions({showShadow:c.target.checked})),this.el("chk-wire").addEventListener("change",c=>this.viewer.updateOptions({wireframe:c.target.checked})),this.el("chk-normals").addEventListener("change",c=>this.viewer.updateOptions({showNormals:c.target.checked})),this.el("chk-double").addEventListener("change",c=>this.viewer.updateOptions({doubleSided:c.target.checked})),this.el("chk-grid").addEventListener("change",c=>this.viewer.updateOptions({showGrid:c.target.checked}));const u=()=>{const c=Number(this.el("light-az").value),m=Number(this.el("light-el").value);this.el("light-az-val").textContent=`${c}°`,this.el("light-el-val").textContent=`${m}°`,this.viewer.setLightAngle(c,m)};this.el("light-az").addEventListener("input",u),this.el("light-el").addEventListener("input",u),this.el("btn-reset-cam").addEventListener("click",()=>this.viewer.resetCameraView()),window.addEventListener("keydown",c=>{c.target instanceof HTMLInputElement||c.target instanceof HTMLSelectElement||this.el("tab-browse").classList.contains("active")&&(c.key==="ArrowRight"?this.stepObject(1):c.key==="ArrowLeft"?this.stepObject(-1):c.key===" "&&this.activeMorphSeq&&(c.preventDefault(),this.morphPlaying=!this.morphPlaying,this.updateMorphUi()))}),this.viewer.onTelemetry(c=>{const m=this.el("hud-fps");m.textContent=`${c.fps.toFixed(1)} FPS`,m.classList.toggle("warn",c.fps<28),this.el("hud-framems").textContent=`CPU render: ${c.frameMs.toFixed(2)} ms`,this.el("hud-tris").textContent=`Tris: ${c.triangles.toLocaleString()} | Calls: ${c.drawCalls}`,this.el("hud-dpr").textContent=`DPR: ${c.dpr.toFixed(2)}x | Cap: ${c.targetFpsCap===30?"30Hz VF1":"Native"}`}),this.viewer.onMorphTick(c=>{if(!this.morphPlaying||!this.activeMorphSeq)return;this.morphFrameFloat=(this.morphFrameFloat+c*this.morphFps)%this.activeMorphSeq.length;const m=Math.floor(this.morphFrameFloat),v=this.activeMorphSeq.startObjectIndex+m;v!==this.selectedObjIdx&&this.selectObject(this.activeMorphSeq.bankIndex,v,!1),this.el("morph-slider").value=String(m),this.el("morph-frame-label").textContent=`${m+1} / ${this.activeMorphSeq.length}`})}async tryAutoLoadDevRom(){const t=this.el("load-status"),e=await jh();if(e)try{this.romCachedInBrowser=!0,this.ingestRomBuffer(e.buffer,e.name);return}catch{await Ul(),this.romCachedInBrowser=!1}{this.el("drop-overlay").classList.remove("hidden"),t.textContent="初回のみお手持ちの VF1 ROM ZIP をドラッグ＆ドロップまたは選択してください（ブラウザ内に自動保存され、次回から自動起動します）。";return}}async loadFromBlob(t,e){const i=this.el("load-status");this.el("drop-overlay").classList.remove("hidden"),i.textContent=`解凍・解析中: ${e} (${(t.size/1024/1024).toFixed(2)} MB)...`;try{const n=await t.arrayBuffer();this.ingestRomBuffer(n,e);const a=await qh(e,n);this.romCachedInBrowser=a,this.populateRomInspector()}catch(n){i.textContent=`読込エラー: ${n instanceof Error?n.message:String(n)}`}}ingestRomBuffer(t,e){const i=Wh(t,e),n=ov(i.polyBanks),a=lv(i.multiPcmBanks),r=vv(i);this.romSet=i,this.catalog=n,this.pcmCatalog=a,this.motionCatalog=r,this.bgm.loadFromRom(i,a);const o=this.el("play-bgm-select");o.innerHTML="";for(const u of this.bgm.tracks){const d=document.createElement("option");d.value=String(u.slotId),d.textContent=u.label,o.appendChild(d)}if(this.bgm.tracks.length>0){const u=He.find(p=>p.id===this.stageRingId)??He[0],d=this.bgm.tracks.find(p=>p.slotId===u.bgmSlot);this.selectedBgmSlot=d?d.slotId:this.bgm.tracks[0].slotId,o.value=String(this.selectedBgmSlot)}this.viewer.setTgpSinLut(i.tgpSinLut),this.viewer.setMotionCatalog(r),this.combat.setMotionCatalog(r),this.viewer.setLightAngle(35,52),this.el("drop-overlay").classList.add("hidden"),this.el("rom-badge").textContent=`${n.objects.length.toLocaleString()} MESH · ${r.totalDecoded} MOT`;const l=this.el("bank-select");l.innerHTML="";for(const u of i.polyBanks){const d=document.createElement("option");d.value=String(u.bankIndex),d.textContent=`${u.label} (${n.byBank[u.bankIndex].length})`,l.appendChild(d)}this.romTitleLogoUrl=E1(i);const h=document.getElementById("attract-rom-logo-img");h&&this.romTitleLogoUrl&&(h.src=this.romTitleLogoUrl),this.populateRomInspector(),this.rebuildObjectList(),this.rebuildPcmList(),this.previewSelectedSample(!1),this.applyViewportAspectLayout(),this.startAttractDemo()}shortFighterName(t){return t.replace(/^\[[^\]]+\]\s*/,"").replace(/\s*\([^)]*\)/g,"").trim().toUpperCase()}enterPlayMode(t){var d,p;if(!this.romSet||!this.catalog)return;this.isPlayMode=!0,this.arenaVersus=!0,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("viewport-wrap").classList.add("playing"),this.input.setEnabled(!0),this.input.setLocal2P(this.cpuDifficulty==="human");const e=Ee.find(c=>c.id===this.p1FighterId)??Ee[0];let i=Ee.find(c=>c.id===this.p2FighterId)??Ee[8];if(i.id===e.id){const c=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,m=Ee.find(v=>v.id===c);m&&(i=m)}const n=this.getPalette(e.defaultPaletteId),a=i.id===e.id?this.getPalette("akira-2p"):this.getPalette(i.defaultPaletteId),r=He.find(c=>c.id===this.stageRingId)??He[0],o=this.viewer.displayFighterArena(this.romSet,this.catalog,e,n,i,a,r.ringIds,this.getPalette("vf1-arcade"),!1,r.id);this.combat.setRingBounds(r.ringIds!==null);const l=this.el("play-ring-size-select").value||"12",h=l==="8"?1:l==="12"?1.5:l==="16"?2:2.5;this.viewer.setStageRingScale(h),this.combat.setDifficulty(this.cpuDifficulty),t&&this.combat.resetMatch(this.shortFighterName(e.name),this.shortFighterName(i.name),e.id,i.id),this.el("cmd-list-title").textContent=`${this.shortFighterName(e.name)} — Command List`;const u=Wv(e.id);this.el("play-cmd-list").innerHTML=u.map(([c,m])=>`<span class="ck">${c}</span><span class="cv">${m}</span>`).join(""),this.moveTester.fighterId!==e.id||this.moveTester.cases.length===0?this.moveTester.setFighter(e.id):this.moveTester.stopAuto(),this.viewer.setPlayMode(!0),this.lastHudKey="",this.renderArcadeHud(this.combat.getHudSnapshot()),this.startPlayBgmIfReady(),this.updateAudioPillUi(),this.el("play-kv").innerHTML=`
      <span class="k">Matchup</span><span class="v">${this.shortFighterName(e.name)} vs ${this.shortFighterName(i.name)}</span>
      <span class="k">ROM Motions</span><span class="v">${((d=this.motionCatalog)==null?void 0:d.totalDecoded)??0} AM2 Clips (43-ch ROM)</span>
      <span class="k">ROM Audio</span><span class="v">${this.bgm.tracks.length} 68k BGM + ${((p=this.pcmCatalog)==null?void 0:p.totalSamples)??0} MultiPCM</span>
      <span class="k">ROM Tris</span><span class="v">${o.totalTriangles.toLocaleString()} tris (${o.partCount} parts)</span>
      <span class="k">Ring Out</span><span class="v">${r.ringIds?"Active (8m×8m Edge)":"Off (No Ring)"}</span>
    `,this.updatePlayBottomHint()}applyViewportAspectLayout(){const e=window.innerHeight>window.innerWidth*1.05&&!this.fullScreenAspect;this.el("viewport-wrap").classList.toggle("portrait-43",e),this.el("app-layout").classList.toggle("portrait-43",e),this.viewer.triggerResize(),requestAnimationFrame(()=>this.viewer.triggerResize())}updateArcadeDebugButtonLabel(){const t=this.attractDemo.active||this.charSelectActive||this.arcadeModeActive;this.el("btn-attract-demo").textContent=t?"🛠 デバッグモード":"🕹 アーケードモード"}startOpeningAttractBgm(){if(!this.playBgmEnabled||this.audioUserMuted)return;const t=this.audio.getContext();if(!t||t.state!=="running")return;const e=this.bgm.tracks.find(i=>i.slotId===19)??this.bgm.tracks.find(i=>i.slotId===6)??this.bgm.tracks[0];e&&this.bgm.playTrack(e.slotId,t)}startPlayBgmIfReady(){if(!this.isPlayMode||!this.playBgmEnabled||this.audioUserMuted)return;const t=this.audio.getContext();if(!(!t||t.state!=="running")){if(this.attractDemo.active){if(this.lastAttractAct==="demo_bout"){this.bgm.isPlaying()&&this.bgm.stop();return}(!this.bgm.isPlaying()||this.bgm.getCurrentSlotId()!==19)&&this.startOpeningAttractBgm();return}if(this.charSelectActive){const e=this.bgm.tracks.find(i=>i.slotId===1)??this.bgm.tracks[0];e&&(!this.bgm.isPlaying()||this.bgm.getCurrentSlotId()!==e.slotId)&&this.bgm.playTrack(e.slotId,t);return}(!this.bgm.isPlaying()||this.bgm.getCurrentSlotId()!==this.selectedBgmSlot)&&this.bgm.playTrack(this.selectedBgmSlot,t)}}startAttractDemo(){!this.romSet||!this.catalog||(this.charSelectActive=!1,this.arcadeModeActive=!1,this.el("char-select-overlay").classList.remove("visible"),this.isPlayMode||this.enterPlayMode(!1),this.moveTester.stopAuto(),this.input.setEnabled(!1),this.attractSavedBgmSlot=this.selectedBgmSlot,this.attractDemo.start(),this.lastAttractUiKey="",this.lastAttractAct="v60_opening",this.el("viewport-wrap").classList.add("attract-mode"),this.el("viewport-wrap").classList.remove("char-select-mode"),this.el("attract-overlay").classList.add("visible"),this.el("sidebar").classList.remove("open"),this.updateArcadeDebugButtonLabel(),this.startOpeningAttractBgm(),this.updateAudioPillUi())}openCharSelectFromAttract(){if(!(!this.romSet||!this.catalog)){if(this.attractDemo.stop(),this.combat.p1.directRomMotion=void 0,this.combat.p2.directRomMotion=void 0,this.charSelectActive=!0,this.arcadeModeActive=!1,this.charSelectPadCooldown=14,this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("viewport-wrap").classList.add("playing","char-select-mode"),this.el("char-select-overlay").classList.add("visible"),this.input.setEnabled(!1),this.updateArcadeDebugButtonLabel(),this.playBgmEnabled&&!this.audioUserMuted){const t=this.audio.getContext();if(t&&t.state==="running"){const e=this.bgm.tracks.find(i=>i.slotId===1)??this.bgm.tracks[0];e&&this.bgm.playTrack(e.slotId,t)}}this.selectCharCursor(this.charSelectIdx)}}selectCharCursor(t){this.charSelectIdx=(t%Oi.length+Oi.length)%Oi.length;const e=Oi[this.charSelectIdx];if(this.el("cs-bio-name").textContent=e.fullName,this.el("cs-bio-meta").textContent=`${e.style} · ${e.country}`,document.querySelectorAll("#cs-grid .cs-card").forEach((i,n)=>{i.classList.toggle("selected",n===this.charSelectIdx)}),this.romSet&&this.catalog){const i=Ee.find(r=>r.id===e.id)??Ee[0],n=Ee.find(r=>r.id==="dural")??Ee[8],a=He.find(r=>r.id===e.id)??He[0];this.viewer.displayFighterArena(this.romSet,this.catalog,i,this.getPalette(i.defaultPaletteId),n,this.getPalette(n.defaultPaletteId),a.ringIds,this.getPalette("vf1-arcade"),!1,a.id),this.viewer.setPlayMode(!0),this.combat.p1.fighterId=i.id,this.combat.p1.x=0,this.combat.p1.y=0,this.combat.p1.z=0,this.combat.p1.facingYaw=0,this.combat.p1.state="idle",this.combat.p1.stateFrame=0}}pollCharSelectGamepad(){var e,i,n,a,r,o,l;if(this.charSelectPadCooldown>0){this.charSelectPadCooldown--;return}if(typeof navigator>"u"||!navigator.getGamepads)return;const t=navigator.getGamepads();for(let h=0;h<t.length;h++){const u=t[h];if(!u||!u.connected)continue;const d=u.axes[0]??0,p=u.axes[1]??0,c=d>.5||((e=u.buttons[15])==null?void 0:e.pressed),m=d<-.5||((i=u.buttons[14])==null?void 0:i.pressed),v=p>.5||((n=u.buttons[13])==null?void 0:n.pressed),g=p<-.5||((a=u.buttons[12])==null?void 0:a.pressed);if(((r=u.buttons[0])==null?void 0:r.pressed)||((o=u.buttons[2])==null?void 0:o.pressed)||((l=u.buttons[9])==null?void 0:l.pressed)){this.charSelectPadCooldown=20,this.confirmCharSelect();return}if(c){this.charSelectPadCooldown=12,this.selectCharCursor(this.charSelectIdx+1);return}if(m){this.charSelectPadCooldown=12,this.selectCharCursor(this.charSelectIdx-1);return}if(v||g){this.charSelectPadCooldown=12,this.selectCharCursor(this.charSelectIdx+4);return}}}confirmCharSelect(){const t=Oi[this.charSelectIdx];this.charSelectActive=!1,this.el("char-select-overlay").classList.remove("visible"),this.el("viewport-wrap").classList.remove("char-select-mode"),this.startArcadeMode(t.id)}startArcadeMode(t){this.p1FighterId=t,this.el("play-p1-select").value=t,this.el("p1-fighter-select").value=t,this.p1CpuEnabled=!1,this.el("play-p1-mode-select").value="human",this.spectateMode=!1,this.el("chk-spectate-mode").checked=!1,this.arcadeModeActive=!0,this.arcadeStageIdx=0,this.arcadeAdvanceTimer=0,this.updateArcadeDebugButtonLabel(),this.startArcadeStage(0)}startArcadeStage(t){this.arcadeStageIdx=Math.max(0,Math.min(ja.length-1,t));const e=ja[this.arcadeStageIdx],i=e===this.p1FighterId?`${e}-2p`:e;this.p2FighterId=i,this.stageRingId=e;const n=He.find(r=>r.id===e)??He[0];this.selectedBgmSlot=n.bgmSlot,this.cpuDifficulty=this.arcadeStageIdx>=6?"hard":"normal",this.el("play-p2-select").value=i,this.el("p2-fighter-select").value=i,this.el("play-ring-select").value=e,this.el("stage-ring-select").value=e,this.el("play-diff-select").value=this.cpuDifficulty;const a=this.el("play-bgm-select");Array.from(a.options).some(r=>Number(r.value)===n.bgmSlot)&&(a.value=String(n.bgmSlot)),this.enterPlayMode(!0),this.startPlayBgmIfReady()}enterDebugMode(){this.attractDemo.stop(),this.charSelectActive=!1,this.arcadeModeActive=!1,this.combat.p1.directRomMotion=void 0,this.combat.p2.directRomMotion=void 0,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo","char-select-mode"),this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("char-select-overlay").classList.remove("visible"),this.selectedBgmSlot=this.attractSavedBgmSlot,this.updateArcadeDebugButtonLabel(),this.enterPlayMode(!0)}loadAttractScene(t){if(!this.romSet||!this.catalog)return;const e=Ee.find(o=>o.id===t.p1Id)??Ee[0],i=Ee.find(o=>o.id===t.p2Id)??Ee[7],n=He.find(o=>o.id===t.stageRingId)??He[0];this.viewer.displayFighterArena(this.romSet,this.catalog,e,this.getPalette(e.defaultPaletteId),i,this.getPalette(i.defaultPaletteId),n.ringIds,this.getPalette("vf1-arcade"),!1,n.id),this.viewer.setPlayMode(!0);const a=this.el("play-ring-size-select").value||"12",r=a==="8"?1:a==="12"?1.5:a==="16"?2:2.5;this.viewer.setStageRingScale(r),this.combat.setRingBounds(n.ringIds!==null),this.combat.setDifficulty("hard"),t.startDemoBout?(this.bgm.stop(),this.combat.resetMatch(this.shortFighterName(e.name),this.shortFighterName(i.name),e.id,i.id),this.combat.phase="fighting",this.combat.phaseFrame=0,this.combat.bannerTitle="",this.combat.bannerSub="",this.el("viewport-wrap").classList.remove("attract-solo")):this.el("viewport-wrap").classList.add("attract-solo")}renderAttractUi(t){const e=`${t.showTitle?1:0}|${t.showFullTitleLogo?1:0}|${t.profileName}|${t.showDemoBadge?1:0}`;if(e===this.lastAttractUiKey)return;this.lastAttractUiKey=e,this.el("attract-title-box").classList.toggle("visible",t.showTitle&&!t.showFullTitleLogo),this.el("attract-full-logo").classList.toggle("visible",t.showFullTitleLogo),this.el("attract-profile-box").classList.toggle("visible",t.profileName.length>0&&!t.showFullTitleLogo),t.profileName.length>0&&(this.el("attract-prof-name").textContent=t.profileName,this.el("attract-prof-style").textContent=t.profileStyle,this.el("attract-prof-country").textContent=t.profileCountry),this.el("attract-demo-badge").classList.toggle("visible",t.showDemoBadge)}exitPlayMode(){(this.attractDemo.active||this.charSelectActive||this.arcadeModeActive)&&(this.attractDemo.stop(),this.charSelectActive=!1,this.arcadeModeActive=!1,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo","char-select-mode"),this.el("attract-overlay").classList.remove("visible"),this.el("attract-full-logo").classList.remove("visible"),this.el("char-select-overlay").classList.remove("visible"),this.updateArcadeDebugButtonLabel()),this.isPlayMode=!1,this.moveTester.stopAuto(),this.bgm.stop(),this.input.setEnabled(!1),this.el("viewport-wrap").classList.remove("playing"),this.el("app-layout").classList.remove("fullscreen-play"),this.el("hud-bottom").style.display="flex",this.viewer.setPlayMode(!1),this.viewer.triggerResize(),this.updateAudioPillUi()}togglePauseState(){this.isPaused=!this.isPaused;const t=document.getElementById("btn-hud-pause");t&&(t.textContent=this.isPaused?"▶":"⏸",t.classList.toggle("paused",this.isPaused),t.title=this.isPaused?"再開":"一時停止")}updatePlayBottomHint(){const t=this.el("hud-bottom");if(this.showTouchPad&&this.connectedGamepadCount===0){t.style.display="none";return}if(t.style.display="flex",this.connectedGamepadCount>0){const e=this.connectedGamepadCount>=2?`🎮 ${this.connectedGamepadLabel} x${this.connectedGamepadCount}`:`🎮 ${this.connectedGamepadLabel}`;t.textContent=`${e} · Stick/D-Pad: 移動 · X: P · Y/B: K · A/LB: G · RB: 投げ(P+G) · RT: P+K · LT: K+G · Start: ポーズ`;return}t.textContent=this.cpuDifficulty==="human"?"1P: WASD + J(P)/K(K)/L(G) · 投げ: J+L / U · 2P: Arrows + N/M/, · 投げ: N+, / .":"Move: A/D/W/S · P: J · K: K · G: L · 投げ: P+G (J+L / U) · ↖+K: サマーソルト · ダウン攻撃: ↑+P / ↓+P"}renderMoveTesterList(){const t=this.el("mt-list"),e=this.el("mt-summary"),i=this.moveTester.cases;let n=0,a=0,r=0;for(const l of i){const h=this.moveTester.results.get(l.id);(h==null?void 0:h.auto)==="pass"&&n++,(h==null?void 0:h.auto)==="fail"&&a++,h!=null&&h.manual&&r++}const o=a>0?` · NG:${a}`:"";e.textContent=`自動: ${n}/${i.length} PASS${o} · 手動: ${r}/${i.length} OK`,t.innerHTML="";for(const l of i){const h=this.moveTester.results.get(l.id)??{auto:"idle",manual:!1,detail:""},u=document.createElement("div");u.className=`mt-row${h.auto==="running"?" running":""}`;const d=document.createElement("div");d.className="mt-info";const p=document.createElement("div");p.className="mt-name",p.textContent=l.name;const c=document.createElement("div");c.className="mt-cmd",c.textContent=h.detail?`${l.command} · ${h.detail}`:l.command,d.append(p,c);const m=document.createElement("div");m.className="mt-badges";const v=document.createElement("span");v.className=`mt-pill ${h.auto}`,v.textContent=h.auto==="pass"?"自動✓":h.auto==="fail"?"自動NG":h.auto==="running"?"実行中":"自動-";const g=document.createElement("span");g.className=`mt-pill ${h.manual?"pass":"idle"}`,g.textContent=l.expectNoThrow?"仕様":h.manual?"手動✓":"手動-";const f=document.createElement("button");f.type="button",f.className="btn secondary btn-sm mt-run-btn",f.textContent="▶",f.title=`${l.name} を自動入力テスト`,f.addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runSingle(l.id,this.combat))}),m.append(v,g,f),u.append(d,m),t.appendChild(u)}}renderInputMonitorHud(t,e){const i=this.el("input-monitor-hud");if(!this.showInputMonitor){i.classList.add("hidden");return}i.classList.remove("hidden");const{arrow:n}=u1(t,e),a=t.p||t.pPressed,r=t.k||t.kPressed,o=t.g||t.gPressed,l=this.moveTester.isAutoRunning?"AUTO":this.p1CpuEnabled?"1P CPU":"MANUAL",h=this.moveTester.isAutoRunning?this.moveTester.activeAutoLabel:this.combat.p1.lastMoveLabel||this.combat.p1.state.toUpperCase(),u=`${l}|${n}|${a?1:0}${r?1:0}${o?1:0}|${h}`;if(u===this.lastInputHudKey)return;this.lastInputHudKey=u;const d=this.el("im-mode");d.textContent=l,d.className=`im-badge ${this.moveTester.isAutoRunning||this.p1CpuEnabled?"auto":"manual"}`,this.el("im-arrow").textContent=n,this.el("im-btn-p").classList.toggle("lit",a),this.el("im-btn-k").classList.toggle("lit",r),this.el("im-btn-g").classList.toggle("lit",o),this.el("im-move").textContent=h}startRandomSpectateBout(){const t=c=>{const m=c.replace(/-2p$/,"");return m.startsWith("akira")?"akira":m},e=Ee,i=e[Math.floor(Math.random()*e.length)],n=e.filter(c=>t(c.id)!==t(i.id)),a=n.length>0?n:e,r=a[Math.floor(Math.random()*a.length)],o=He.filter(c=>c.ringIds!==null),l=o.length>0?o:He,h=l.filter(c=>c.id!==this.stageRingId),u=h.length>0?h:l,d=u[Math.floor(Math.random()*u.length)];this.p1FighterId=i.id,this.p2FighterId=r.id,this.stageRingId=d.id,this.selectedBgmSlot=d.bgmSlot,this.el("play-p1-select").value=i.id,this.el("play-p2-select").value=r.id,this.el("p1-fighter-select").value=i.id,this.el("p2-fighter-select").value=r.id,this.el("play-ring-select").value=d.id,this.el("stage-ring-select").value=d.id;const p=this.el("play-bgm-select");Array.from(p.options).some(c=>Number(c.value)===d.bgmSlot)&&(p.value=String(d.bgmSlot)),this.p1CpuEnabled=!0,this.el("play-p1-mode-select").value="cpu",this.enterPlayMode(!0),this.startPlayBgmIfReady()}renderArcadeHud(t){const e=Math.max(0,Math.min(100,t.p1.hp/t.p1.maxHp*100)),i=Math.max(0,Math.min(100,t.p1.trailHp/t.p1.maxHp*100)),n=Math.max(0,Math.min(100,t.p2.hp/t.p2.maxHp*100)),a=Math.max(0,Math.min(100,t.p2.trailHp/t.p2.maxHp*100)),r=this.moveTester.isAutoRunning||!!t.timerUnlimited,o=[e.toFixed(1),i.toFixed(1),n.toFixed(1),a.toFixed(1),t.p1.wins,t.p2.wins,r?"INF":`${t.timerSec}:${t.timerCentis}`,t.roundNumber,t.bannerTitle,t.bannerSub,t.calloutP1,t.calloutP2,t.p1.lastMove,t.p2.lastMove,t.phase].join("|");if(o===this.lastHudKey)return;this.lastHudKey=o,this.el("hud-p1-name").textContent=t.p1.name,this.el("hud-p2-name").textContent=t.p2.name;const l=this.el("hud-p1-fill");l.style.width=`${e}%`,l.classList.toggle("danger",e<25),this.el("hud-p1-trail").style.width=`${i}%`;const h=this.el("hud-p2-fill");h.style.width=`${n}%`,h.classList.toggle("danger",n<25),this.el("hud-p2-trail").style.width=`${a}%`,this.el("hud-p1-pip-0").classList.toggle("won",t.p1.wins>=1),this.el("hud-p1-pip-1").classList.toggle("won",t.p1.wins>=2),this.el("hud-p2-pip-0").classList.toggle("won",t.p2.wins>=1),this.el("hud-p2-pip-1").classList.toggle("won",t.p2.wins>=2),this.el("hud-round-label").textContent=this.arcadeModeActive?`STAGE ${this.arcadeStageIdx+1} · R${t.roundNumber}`:`ROUND ${t.roundNumber}`;const u=this.el("hud-timer"),d=this.el("hud-timer-sec"),p=this.el("hud-timer-cs-wrap"),c=this.el("hud-timer-cs");r?(d.textContent="∞",p.style.display="none"):(d.textContent=String(t.timerSec).padStart(2,"0"),c.textContent=String(t.timerCentis).padStart(2,"0"),p.style.display=""),u.classList.toggle("low",!r&&t.timerSec<=9),this.el("hud-replay-badge").classList.toggle("visible",t.isReplay),this.el("hud-p1-move").textContent=t.p1.lastMove,this.el("hud-p2-move").textContent=t.p2.lastMove,this.el("hud-p1-callout").textContent=t.calloutP1,this.el("hud-p2-callout").textContent=t.calloutP2;const m=this.el("hud-banner"),v=t.bannerTitle.length>0&&!t.isReplay;m.classList.toggle("visible",v),v&&(this.el("hud-banner-title").textContent=t.bannerTitle,this.el("hud-banner-sub").textContent=t.bannerSub),this.el("btn-hud-rematch").classList.toggle("visible",t.phase==="match_end")}updateAudioPillUi(){const t=document.getElementById("btn-audio-pill");if(!t)return;this.audio.isRunning()&&!this.audioUserMuted&&(this.playSfxEnabled||this.playBgmEnabled)?(t.textContent="🔊",t.title="音声 ON（タップで OFF）",t.className="audio-pill active"):(t.textContent="🔇",t.title=this.audioUserMuted?"音声 OFF（タップで ON）":"タップで音声・BGM を有効化",t.className="audio-pill locked")}playCombatSfx(t){if(!this.playSfxEnabled||!this.romSet||!this.pcmCatalog)return;const e=(h,u=32e3,d=.85,p=0)=>{const c=this.romSet.multiPcmBanks[1],m=this.pcmCatalog.byChip[1];if(!c||!m||m.length===0)return;const v=m.find(g=>g.sampleIndex===h)??m[h%m.length];v&&this.audio.triggerOneShot(c.data,v,u,d,p)},i={akira:[213,214,216,212,215,217,216],"akira-2p":[213,214,216,212,215,217,216],lau:[226,225,222,223,224,223,223],jacky:[221,218,221,220,219,220,220],kage:[247,249,255,253,254,252,251],wolf:[210,207,208,209,211,209,209],dural:[null,null,null,null,null,null,null],sarah:[235,233,232,236,234,236,236],pai:[227,230,227,229,231,229,229],jeffry:[246,242,244,245,243,245,245]},n=24e3,a=16500,r=15750,o=(h,u,d=.78)=>{if(!h||u===void 0)return;const p=h.replace(/-2p$/,""),c=i[p];if(!c)return;const m=c[u];m!=null&&e(m,r,d,0)},l=h=>{const u=t.damage??(t.kind==="hitHeavy"?24:12),d=!!t.isKick,p=t.hitSfxIdx??0;if(h)e(23,n,1,0);else if(p===1)e(48,n,.96,0),e(53,n,.78,0);else if(p===2||p===3)e(50,n,.96,0),e(53,n,.78,0);else if(p===9)e(41,n,.94,0),e(43,n,.78,0);else if(p===10||p===6)e(39,n,.94,0);else if(p===4||p===5||p===8)e(20,n,.96,0);else{const c=u>=40?2:u>=20?1:0,m=d?18+c:21+c;e(m,n,c>=1?.96:.88,0)}t.defenderIsDural&&e(d?15:14,n,.82,0)};switch(t.kind){case"whoosh":{const h=t.whooshTier??"medium";e(h==="light"?1:h==="heavy"?3:2,n,h==="light"?.44:h==="heavy"?.76:.62,0),t.voiceRow!==void 0&&o(t.fighterId,t.voiceRow,.78);break}case"hitLight":l(!1);break;case"hitHeavy":l(!1);break;case"hitCounter":l(!0);break;case"guard":e(8,n,.88,0);break;case"throw":t.voiceRow!==void 0&&o(t.fighterId,t.voiceRow,.88),e(32,n,.55,0);break;case"throwSlam":t.fighterId==="dural"?e(29,n,1,0):(e(29,n,.98,0),e(30,n,.65,0));break;case"matLand":t.isOutside?e(7,n,.65,0):t.fighterId==="dural"?e(29,n,.55,0):e(30,n,.42,0);break;case"ko":t.fromThrow||e(30,n,1,0),e(165,n,.96,0),t.isExcellent&&window.setTimeout(()=>e(181,a,.95,0),750);break;case"ringOut":e(178,a,.98,0);break;case"timeOver":e(168,a,.96,0);break;case"roundStart":{const h=Math.max(1,Math.min(9,t.roundNumber??1));e(205,a,.9,0),window.setTimeout(()=>e(184+h,a,.9,0),420),window.setTimeout(()=>e(183,n,.92,0),820);break}case"roundGo":e(206,n,.98,0);break;case"victory":{const h=(t.fighterId??"akira").replace(/-2p$/,""),u=i[h]??i.akira,d=t.victoryVariant===1?3:t.victoryVariant===2?6:5,p=u[d];p!=null?(e(p,r,.98,0),window.setTimeout(()=>e(176,a,.92,0),1550)):e(176,a,.95,0);break}}}getPalette(t){return hs.find(e=>e.id===t)??hs[0]}rebuildArena(t){if(!this.romSet||!this.catalog)return;const e=Ee.find(h=>h.id===this.p1FighterId)??Ee[0];let i=this.arenaVersus?Ee.find(h=>h.id===this.p2FighterId)??Ee[1]:null;if(i&&i.id===e.id){const h=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,u=Ee.find(d=>d.id===h);u&&(i=u)}const n=this.getPalette(e.defaultPaletteId),a=i&&i.id===e.id?this.getPalette("akira-2p"):this.getPalette((i==null?void 0:i.defaultPaletteId)??"dural-chrome"),r=He.find(h=>h.id===this.stageRingId)??He[0],o=this.getPalette("vf1-arcade"),l=this.viewer.displayFighterArena(this.romSet,this.catalog,e,n,i,a,r.ringIds,o,t,r.id);this.el("arena-kv").innerHTML=`
      <span class="k">1P Fighter</span><span class="v">${e.name} (${l.p1Triangles.toLocaleString()} tris)</span>
      <span class="k">2P Fighter</span><span class="v">${i?`${i.name} (${l.p2Triangles.toLocaleString()} tris)`:"Solo Mode"}</span>
      <span class="k">Stage Ring</span><span class="v">${r.ringIds?`${l.stageTriangles.toLocaleString()} tris (Bank 0 #${r.ringIds.join("+#")})`:"Disabled"}</span>
      <span class="k">Total Scene</span><span class="v">${l.totalTriangles.toLocaleString()} tris (${l.partCount} ROM parts)</span>
      <span class="k">Hierarchy</span><span class="v">Pelvis → Torso → Head/Arms &amp; Legs</span>
    `,this.el("hud-bottom").textContent=i?`1v1 Arena: ${e.name} vs ${i.name} · ${l.totalTriangles.toLocaleString()} tris (Real ROM Meshes + Stage Ring)`:`Solo Fighter: ${e.name} · ${l.totalTriangles.toLocaleString()} tris (${l.partCount} ROM parts)`}rebuildPcmList(){if(!this.pcmCatalog)return;const t=this.pcmCatalog.byChip[this.selectedPcmChip]??[];this.el("pcm-count-label").textContent=`${t.length} samples`;const e=this.el("pcm-list");e.innerHTML="";for(let i=0;i<t.length;i++){const n=t[i],a=(n.sampleCount/this.pcmSampleRate*1e3).toFixed(0),r=document.createElement("button");r.className="obj-item",i===this.selectedSampleIdx&&r.classList.add("selected"),r.innerHTML=`
        <span>#${n.sampleIndex} ${n.isLooped?"⟳":"♪"}</span>
        <span class="dim">0x${n.startAddr.toString(16)} · ${a}ms (${n.is12Bit?"12b":"8b"})</span>
      `,r.addEventListener("click",()=>{this.selectedSampleIdx=i,e.querySelectorAll(".obj-item").forEach((o,l)=>{o.classList.toggle("selected",l===i)}),this.previewSelectedSample(!0)}),e.appendChild(r)}}previewSelectedSample(t){if(!this.romSet||!this.pcmCatalog)return;const e=this.romSet.multiPcmBanks[this.selectedPcmChip],i=this.pcmCatalog.byChip[this.selectedPcmChip];if(!e||!i||i.length===0)return;const n=i[Math.max(0,Math.min(this.selectedSampleIdx,i.length-1))],a=t?this.audio.playSample(e.data,n,this.pcmSampleRate,this.pcmLoop,this.pcmPitch):pr(e.data,n);this.drawWaveform(a,n);const r=(n.sampleCount/this.pcmSampleRate*1e3).toFixed(1);this.el("pcm-kv").innerHTML=`
      <span class="k">Chip / Slot</span><span class="v">MultiPCM #${n.chipIndex+1} — Sample #${n.sampleIndex}</span>
      <span class="k">ROM Offset</span><span class="v">0x${n.startAddr.toString(16).padStart(6,"0")} (${n.is12Bit?"12-bit":"8-bit signed"})</span>
      <span class="k">Length</span><span class="v">${n.sampleCount.toLocaleString()} samples (${r} ms)</span>
      <span class="k">Loop Point</span><span class="v">${n.loopPoint.toLocaleString()} (${n.isLooped?"Looped":"One-Shot"})</span>
      <span class="k">ADSR Env</span><span class="v">0x${n.envHex}</span>
    `}drawWaveform(t,e){const i=this.el("wave-canvas"),n=i.getContext("2d");if(!n)return;const a=i.width,r=i.height;n.fillStyle="#060a14",n.fillRect(0,0,a,r),n.strokeStyle="rgba(148, 163, 184, 0.25)",n.beginPath(),n.moveTo(0,r/2),n.lineTo(a,r/2),n.stroke();const o=Math.max(1,Math.floor(t.length/a));n.strokeStyle="#38bdf8",n.beginPath();for(let l=0;l<a;l++){const h=Math.floor(l/a*t.length);let u=1,d=-1;for(let m=0;m<o&&h+m<t.length;m++){const v=t[h+m];v<u&&(u=v),v>d&&(d=v)}const p=(.5-d*.45)*r,c=(.5-u*.45)*r;n.moveTo(l+.5,p),n.lineTo(l+.5,Math.max(c,p+1))}if(n.stroke(),e.isLooped&&e.sampleCount>0){const l=e.loopPoint/e.sampleCount*a;n.strokeStyle="#f59e0b",n.beginPath(),n.moveTo(l,0),n.lineTo(l,r),n.stroke()}}populateRomInspector(){if(!this.romSet||!this.catalog||!this.pcmCatalog)return;const t=this.romSet,e=this.catalog;this.el("rom-summary-kv").innerHTML=`
      <span class="k">Archive</span><span class="v">${t.archiveName}</span>
      <span class="k">Browser Cache</span><span class="v">${this.romCachedInBrowser?"IndexedDB 保存済（次回自動起動）":"未保存（Dev/一時読込）"}</span>
      <span class="k">Uncompressed</span><span class="v">${(t.totalUncompressedSize/1024/1024).toFixed(2)} MB (${t.chips.length} chips)</span>
      <span class="k">Decode + Index</span><span class="v">${(t.parseTimeMs+e.indexTimeMs).toFixed(0)} ms</span>
      <span class="k">3D Objects</span><span class="v">${e.objects.length.toLocaleString()} (${Ee.length} full rigs)</span>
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
    `,this.el("chip-total-size").textContent=`${(t.totalUncompressedSize/1024/1024).toFixed(2)} MB`;const o=this.el("chip-list");o.innerHTML="";for(const l of t.chips){const h=document.createElement("div");h.className="chip-row",h.innerHTML=`
        <span>${l.name} <span class="sub-tag">${l.subsystem}</span></span>
        <span style="color:var(--muted)">${(l.size/1024).toFixed(0)} KB</span>
      `,h.title=l.role,o.appendChild(h)}}rebuildObjectList(){if(!this.catalog)return;const t=this.catalog.byBank[this.selectedBank]??[],e=t.filter(a=>a.polyRecords>=this.minPolysFilter);this.el("bank-count").textContent=`${e.length} / ${t.length} objs`;const i=this.el("obj-list");i.innerHTML="";const n=e.slice(0,250);for(const a of n){const r=document.createElement("button");r.className="obj-item",r.dataset.idx=String(a.objectIndex),a.objectIndex===this.selectedObjIdx&&r.classList.add("selected");const o=a.morphGroupId!==null?" ⟳":a.isStageLike?" ◼":"";r.innerHTML=`
        <span>#${a.objectIndex}${o}</span>
        <span class="dim">${a.polyRecords}p · ${a.sizeX.toFixed(2)}×${a.sizeY.toFixed(2)}</span>
      `,r.addEventListener("click",()=>{this.stopMorph(),this.selectObject(a.bankIndex,a.objectIndex,!0)}),i.appendChild(r)}}applyPreset(t){if(this.catalog){if(this.stopMorph(),t.paletteId){const e=hs.find(i=>i.id===t.paletteId);e&&(this.selectedPalette=e,this.el("palette-select").value=e.id,this.viewer.applyPalette(e,"p1"))}t.orientation&&(this.el("axis-orient").value=t.orientation,this.viewer.updateOptions({orientation:t.orientation})),this.selectedBank=t.bank,this.el("bank-select").value=String(t.bank),this.minPolysFilter=0,this.el("min-polys-slider").value="0",this.el("filter-val").textContent="0",this.rebuildObjectList(),this.selectObject(t.bank,t.objectIndex,!0),t.playMorph&&this.activeMorphSeq&&(this.morphPlaying=!0,this.updateMorphUi())}}stepObject(t){if(!this.catalog)return;this.stopMorph();const e=this.catalog.byBank[this.selectedBank];if(!e||e.length===0)return;const i=(this.selectedObjIdx+t+e.length)%e.length;this.selectObject(this.selectedBank,i,!0)}selectObject(t,e,i){if(!this.romSet||!this.catalog)return;const n=this.catalog.byBank[t];if(!n||n.length===0)return;const a=Math.max(0,Math.min(e,n.length-1)),r=n[a];this.selectedBank=t,this.selectedObjIdx=a,this.el("obj-index-input").value=String(a),document.querySelectorAll("#obj-list .obj-item").forEach(h=>{h.classList.toggle("selected",Number(h.dataset.idx)===a)});const o=ur(this.romSet.polyBanks[t],r,this.selectedPalette,{polyColorIndices:this.romSet.polyColorIndices,romPaletteRgb555:this.romSet.romPaletteRgb555,useTrueRomColors:this.selectedPalette.id!=="material-debug"});this.viewer.displayDecodedMesh(o,i),this.el("obj-kv").innerHTML=`
      <span class="k">Bank / ID</span><span class="v">Bank ${t} #${r.objectIndex} (Global #${r.globalId})</span>
      <span class="k">ROM Offset</span><span class="v">dw 0x${r.dwordOffset.toString(16).padStart(6,"0")} (${(r.dwordOffset*4).toLocaleString()} B)</span>
      <span class="k">Records</span><span class="v">${r.polyRecords} (Seeds: ${o.seedRecords})</span>
      <span class="k">Primitives</span><span class="v">${o.drawnQuads} Quads + ${o.drawnTris} Tris = ${o.emittedTriangles} GPU Tris</span>
      <span class="k">ROM Bounds</span><span class="v">${r.sizeX.toFixed(3)} × ${r.sizeY.toFixed(3)} × ${r.sizeZ.toFixed(3)}</span>
      <span class="k">Mat Slots</span><span class="v">[${r.materialSlots.join(", ")}]</span>
      <span class="k">Link Attrs</span><span class="v">${r.rawAttrs.map(h=>"0x"+h.toString(16)).join(", ")}</span>
    `,this.el("hud-bottom").textContent=`Bank ${t} #${r.objectIndex} · @0x${r.dwordOffset.toString(16)} · ${o.drawnQuads}Q + ${o.drawnTris}T (${o.emittedTriangles} tris) · Slots [${r.materialSlots.join(",")}]`;const l=this.el("morph-box");if(r.morphGroupId!==null){const h=this.catalog.morphSequences[r.morphGroupId];this.activeMorphSeq=h;const u=a-h.startObjectIndex;this.morphFrameFloat=u,l.style.display="flex";const d=this.el("morph-slider");d.max=String(h.length-1),d.value=String(u),this.el("morph-frame-label").textContent=`${u+1} / ${h.length}`,this.updateMorphUi()}else this.activeMorphSeq=null,this.morphPlaying=!1,l.style.display="none"}stopMorph(){this.morphPlaying=!1,this.updateMorphUi()}updateMorphUi(){const t=this.el("btn-morph-play");t.textContent=this.morphPlaying?"⏸ Pause Morph":"▶ Play Morph"}getVPadWidgetElement(t){return t==="stick"?this.el("vpad-stick-zone"):this.el(`vpad-btn-${t}`)}loadVPadLayout(){const t=bo();try{const e=window.localStorage.getItem(Td);if(!e)return t;const i=JSON.parse(e),n=(a,r,o,l)=>typeof a=="number"&&Number.isFinite(a)?Math.max(r,Math.min(o,a)):l;for(const a of Xa){const r=i[a],o=qs[a];r&&(t[a]={x:n(r.x,uo,po,o.x),y:n(r.y,fo,mo,o.y),scale:n(r.scale,go,vo,o.scale)})}}catch{}return t}saveVPadLayout(){try{window.localStorage.setItem(Td,JSON.stringify(this.vpadLayout))}catch{}}applyVPadLayout(){for(const a of Xa){const r=this.vpadLayout[a],o=this.getVPadWidgetElement(a);o.style.left=`${r.x.toFixed(1)}%`,o.style.bottom=`${r.y.toFixed(1)}%`,o.style.transform=`translate(-50%, 50%) scale(${r.scale.toFixed(2)})`,o.classList.toggle("selected",a===this.vpadEditTarget)}const t=this.vpadLayout[this.vpadEditTarget],e=`${t.x.toFixed(0)}%`,i=`${t.y.toFixed(0)}%`,n=`${Math.round(t.scale*100)}%`;this.el("vpad-opt-x-val").textContent=e,this.el("vpad-opt-y-val").textContent=i,this.el("vpad-opt-scale-val").textContent=n,this.el("vpad-et-x-val").textContent=e,this.el("vpad-et-y-val").textContent=i,this.el("vpad-et-scale-val").textContent=n,document.querySelectorAll("[data-vpad-select]").forEach(a=>{const r=a.dataset.vpadSelect===this.vpadEditTarget;a.className=r?"btn btn-sm active-pose":"btn btn-sm secondary"})}setVPadEditMode(t){this.vpadEditMode=t,t&&!this.showTouchPad&&(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.input.setEditMode(t),this.el("virtual-pad").classList.toggle("edit-mode",t);const e=this.el("btn-vpad-edit");e.textContent=t?"✓ 配置完了":"⚙ スワイプ配置",e.className=t?"btn btn-sm active-pose":"btn secondary btn-sm";const i=this.el("btn-vpad-quick-edit");i.classList.toggle("active",t),i.textContent=t?"✓ 完了":"⚙ 配置",this.applyVPadLayout()}selectVPadEditTarget(t){this.vpadEditTarget=t,this.applyVPadLayout()}stepVPadProp(t,e){const i=this.vpadLayout[this.vpadEditTarget];t==="x"?i.x=Math.max(uo,Math.min(po,Math.round((i.x+e)*10)/10)):t==="y"?i.y=Math.max(fo,Math.min(mo,Math.round((i.y+e)*10)/10)):t==="scale"&&(i.scale=Math.max(go,Math.min(vo,Math.round((i.scale+e)*100)/100))),this.applyVPadLayout(),this.saveVPadLayout()}bindVPadLayoutEditor(){this.el("btn-vpad-edit").addEventListener("click",()=>this.setVPadEditMode(!this.vpadEditMode)),this.el("btn-vpad-quick-edit").addEventListener("click",()=>this.setVPadEditMode(!this.vpadEditMode)),this.el("btn-et-done").addEventListener("click",()=>this.setVPadEditMode(!1));let t=!1,e=0;const i=this.el("btn-vpad-reset"),n=this.el("btn-et-reset"),a=()=>{t=!1,e&&(window.clearTimeout(e),e=0),i.textContent="↺ 初期配置に戻す",n.textContent="↺ 初期化"},r=u=>{if(u.preventDefault(),u.stopPropagation(),!t){t=!0,i.textContent="⚠ もう一度押すと初期化",n.textContent="⚠ 再押しで初期化",e&&window.clearTimeout(e),e=window.setTimeout(a,3e3);return}a(),this.vpadLayout=bo(),this.applyVPadLayout(),this.saveVPadLayout()};i.addEventListener("click",r),n.addEventListener("click",r),document.querySelectorAll("[data-vpad-select]").forEach(u=>{u.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation(),a();const p=u.dataset.vpadSelect;Xa.includes(p)&&this.selectVPadEditTarget(p)})}),document.querySelectorAll("[data-vpad-step]").forEach(u=>{u.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation(),a();const[p,c]=(u.dataset.vpadStep??"").split(":"),m=Number(c);Number.isFinite(m)&&(p==="x"||p==="y"||p==="scale")&&(this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible")),this.stepVPadProp(p,m))})});const o=this.el("virtual-pad");let l=null;for(const u of Xa){const d=this.getVPadWidgetElement(u);d.addEventListener("pointerdown",p=>{var T;if(!this.vpadEditMode)return;p.preventDefault(),p.stopPropagation(),this.selectVPadEditTarget(u);try{d.setPointerCapture(p.pointerId)}catch{}const c=!!((T=p.target)!=null&&T.closest("[data-vpad-resize]")),m=d.getBoundingClientRect(),v=m.left+m.width*.5,g=m.top+m.height*.5,f=this.vpadLayout[u],y=p.clientX-v,M=p.clientY-g,x=Math.max(20,Math.hypot(y,M)),E=Math.hypot(y,M);l={kind:c?"resize":"move",target:u,pointerId:p.pointerId,startClientX:p.clientX,startClientY:p.clientY,startValX:f.x,startValY:f.y,startScale:f.scale,centerClientX:v,centerClientY:g,startRadius:x,dirX:E>1?y/E:Math.SQRT1_2,dirY:E>1?M/E:Math.SQRT1_2}},{passive:!1})}window.addEventListener("pointermove",u=>{if(!l||l.pointerId!==u.pointerId)return;u.preventDefault();const d=o.getBoundingClientRect(),p=Math.max(1,d.width),c=Math.max(1,d.height),m=this.vpadLayout[l.target];if(l.kind==="move"){const v=(u.clientX-l.startClientX)/p*100,g=-(u.clientY-l.startClientY)/c*100;m.x=Math.max(uo,Math.min(po,Math.round((l.startValX+v)*2)/2)),m.y=Math.max(fo,Math.min(mo,Math.round((l.startValY+g)*2)/2))}else{const g=((u.clientX-l.centerClientX)*l.dirX+(u.clientY-l.centerClientY)*l.dirY)/l.startRadius,f=l.startScale*g;m.scale=Math.max(go,Math.min(vo,Math.round(f*100)/100))}this.applyVPadLayout()},{passive:!1});const h=u=>{!l||l.pointerId!==u.pointerId||(l=null,this.saveVPadLayout())};window.addEventListener("pointerup",h),window.addEventListener("pointercancel",h)}}new A1;"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
