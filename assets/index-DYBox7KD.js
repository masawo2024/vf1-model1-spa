var Rh=Object.defineProperty;var Ch=(s,t,e)=>t in s?Rh(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var R=(s,t,e)=>Ch(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();var ln=Uint8Array,as=Uint16Array,Lh=Int32Array,zc=new ln([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Hc=new ln([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ih=new ln([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Gc=function(s,t){for(var e=new as(31),n=0;n<31;++n)e[n]=t+=1<<s[n-1];for(var i=new Lh(e[30]),n=1;n<30;++n)for(var a=e[n];a<e[n+1];++a)i[a]=a-e[n]<<5|n;return{b:e,r:i}},Vc=Gc(zc,2),Wc=Vc.b,Dh=Vc.r;Wc[28]=258,Dh[258]=28;var Fh=Gc(Hc,0),Uh=Fh.b,Kr=new as(32768);for(var ge=0;ge<32768;++ge){var ti=(ge&43690)>>1|(ge&21845)<<1;ti=(ti&52428)>>2|(ti&13107)<<2,ti=(ti&61680)>>4|(ti&3855)<<4,Kr[ge]=((ti&65280)>>8|(ti&255)<<8)>>1}var Ds=(function(s,t,e){for(var n=s.length,i=0,a=new as(t);i<n;++i)s[i]&&++a[s[i]-1];var r=new as(t);for(i=1;i<t;++i)r[i]=r[i-1]+a[i-1]<<1;var o;if(e){o=new as(1<<t);var c=15-t;for(i=0;i<n;++i)if(s[i])for(var l=i<<4|s[i],u=t-s[i],d=r[s[i]-1]++<<u,h=d|(1<<u)-1;d<=h;++d)o[Kr[d]>>c]=l}else for(o=new as(n),i=0;i<n;++i)s[i]&&(o[i]=Kr[r[s[i]-1]++]>>15-s[i]);return o}),Os=new ln(288);for(var ge=0;ge<144;++ge)Os[ge]=8;for(var ge=144;ge<256;++ge)Os[ge]=9;for(var ge=256;ge<280;++ge)Os[ge]=7;for(var ge=280;ge<288;++ge)Os[ge]=8;var Kc=new ln(32);for(var ge=0;ge<32;++ge)Kc[ge]=5;var Nh=Ds(Os,9,1),Oh=Ds(Kc,5,1),Ja=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Sn=function(s,t,e){var n=t/8|0;return(s[n]|s[n+1]<<8)>>(t&7)&e},tr=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},Bh=function(s){return(s+7)/8|0},No=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new ln(s.subarray(t,e))},zh=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],rn=function(s,t,e){var n=new Error(t||zh[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,rn),!e)throw n;return n},Hh=function(s,t,e,n){var i=s.length,a=n?n.length:0,r=i*8,o=!e,c=t.i,l=o||c!=2,u=t.f||0,d=t.p||0,h=t.b||0,p=t.l,v=t.d,g=t.m,m=t.n;if(!i||u&&!p)return o?new ln(0):e.subarray(0,t.b||0);o&&(e=new ln(i*3));var f=function(Wt){var Tt=e.length;if(Wt>Tt){var Zt=new ln(Math.max(Tt*2,Wt));Zt.set(e),e=Zt}};do{if(!p){u=Sn(s,d,1);var S=Sn(s,d+1,3);if(d+=3,S)if(S==1)p=Nh,v=Oh,g=9,m=5;else if(S==2){var T=Sn(s,d,31)+257,P=Sn(s,d+10,15)+4,C=T+Sn(s,d+5,31)+1;d+=14;for(var _=new ln(C),x=new ln(19),k=0;k<P;++k)x[Ih[k]]=Sn(s,d+k*3,7);d+=P*3;for(var F=Ja(x),D=(1<<F)-1,V=Ds(x,F,1),k=0;k<C;){var K=V[Sn(s,d,D)];d+=K&15;var y=K>>4;if(y<16)_[k++]=y;else{var B=0,Y=0;for(y==16?(Y=3+Sn(s,d,3),d+=2,B=_[k-1]):y==17?(Y=3+Sn(s,d,7),d+=3):y==18&&(Y=11+Sn(s,d,127),d+=7);Y--;)_[k++]=B}}var z=_.subarray(0,T),et=_.subarray(T);g=Ja(z),m=Ja(et),p=Ds(z,g,1),v=Ds(et,m,1)}else rn(1);else{var y=Bh(d)+4,b=s[y-4]|s[y-3]<<8,M=y+b;if(M>i){rn(0);break}l&&f(h+b),e.set(s.subarray(y,Math.min(M,y+e.length-h)),h),t.b=h+=b,t.p=d=M*8,t.f=u;continue}if(d>r){rn(0);break}}l&&f(h+131072);for(var j=(1<<g)-1,q=(1<<m)-1,at=d;;at=d){var B=p[tr(s,d)&j],lt=B>>4;if(d+=B&15,d>r){rn(0);break}if(B||rn(2),lt<256)e[h++]=lt;else if(lt==256){at=d,p=null;break}else{var X=lt-254;if(lt>264){var k=lt-257,Q=zc[k];X=Sn(s,d,(1<<Q)-1)+Wc[k],d+=Q}var rt=v[tr(s,d)&q],ot=rt>>4;rt||rn(3),d+=rt&15;var et=Uh[ot];if(ot>3){var Q=Hc[ot];et+=tr(s,d)&(1<<Q)-1,d+=Q}if(d>r){rn(0);break}l&&f(h+131072);var _t=h+X;if(h<et){var wt=a-et,Lt=Math.min(et,_t);for(wt+h<0&&rn(3);h<Lt;++h)e[h]=n[wt+h]}for(;h<_t;++h)e[h]=e[h-et]}}t.l=p,t.p=at,t.b=h,t.f=u,p&&(u=1,t.m=g,t.d=v,t.n=m)}while(!u&&(l||h<e.length));return h!=e.length&&o?No(e,0,h):e.subarray(0,h)},Gh=new ln(0),Un=function(s,t){return s[t]|s[t+1]<<8},bn=function(s,t){return(s[t]|s[t+1]<<8|s[t+2]<<16|s[t+3]<<24)>>>0},Fs=function(s,t){return bn(s,t)+bn(s,t+4)*4294967296};function Vh(s,t){return Hh(s,{i:2},t&&t.out,t&&t.dictionary)}var Yr=typeof TextDecoder<"u"&&new TextDecoder,Wh=0;try{Yr.decode(Gh,{stream:!0}),Wh=1}catch{}var Kh=function(s){for(var t="",e=0;;){var n=s[e++],i=(n>127)+(n>223)+(n>239);if(e+i>s.length)return{s:t,r:No(s,e-1)};i?i==3?(n=((n&15)<<18|(s[e++]&63)<<12|(s[e++]&63)<<6|s[e++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|s[e++]&63):t+=String.fromCharCode((n&15)<<12|(s[e++]&63)<<6|s[e++]&63):t+=String.fromCharCode(n)}};function tl(s,t){if(t){for(var e="",n=0;n<s.length;n+=16384)e+=String.fromCharCode.apply(null,s.subarray(n,n+16384));return e}else{if(Yr)return Yr.decode(s);var i=Kh(s),a=i.s,e=i.r;return e.length&&rn(8),a}}var Yh=function(s,t){return t+30+Un(s,t+26)+Un(s,t+28)},Xh=function(s,t,e){return t?tl(s):e?e(s):tl(s,!0)},jh=function(s){return new Date((s>>25)+1980,(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(s&31)<<1)},qh=function(s,t,e){var n=Un(s,t+28),i=Un(s,t+30),a=Xh(s.subarray(t+46,t+46+n),Un(s,t+8)&2048,e),r=t+46+n,o=$h(s,r,i,bn(s,t+20),bn(s,t+24),bn(s,t+42)),c=o[0],l=o[1],u=o[2];return[Un(s,t+10),jh(bn(s,t+12)),c,l,a,r+i+Un(s,t+32),bn(s,t+38),u]},$h=function(s,t,e,n,i,a){var r=n==4294967295,o=i==4294967295,c=a==4294967295,l=t+e,u=r+o+c;if(u){for(;t+4<l;t+=4+Un(s,t+2))if(Un(s,t)==1)return[r?Fs(s,t+4+8*o):n,o?Fs(s,t+4):i,c?Fs(s,t+4+8*(o+r)):a,1]}return[n,i,a,0]};function Zh(s,t){for(var e=Object.create(null),n=s.length,i=n-22;bn(s,i)!=101010256;--i)(i<0||n-i>65558)&&rn(13);var a=Un(s,i+8),r=bn(s,i+16);if(bn(s,i-20)==117853008){var o=Fs(s,i-12);bn(s,o)==101075792&&(a=bn(s,o+32),r=Fs(s,o+48))}if(!a)return e;for(var c=t,l=0;l<a;++l){var u=qh(s,r,c),d=u[0];u[1];var h=u[2],p=u[3],v=u[4],g=u[5];u[6];var m=u[7],f=Yh(s,m);r=g,(r>n||f+h>n||d==8&&p>h*1032)&&rn(13),d?d==8?e[v]=Vh(s.subarray(f,f+h),{out:new ln(p)}):rn(14,"unknown compression type "+d):e[v]=No(s,f,f+h)}return e}const el=[{lo:"mpr-16096.26",hi:"mpr-16097.27",label:"Bank 0 — Stages, Rings & Large Models"},{lo:"mpr-16098.28",hi:"mpr-16099.29",label:"Bank 1 — Fighter Parts & Joint Morphs A"},{lo:"mpr-16100.30",hi:"mpr-16101.31",label:"Bank 2 — Fighter Parts & Joint Morphs B"},{lo:"mpr-16102.32",hi:"mpr-16103.33",label:"Bank 3 — Fighter Parts, Logos & Props"}];function Qh(s){const t=s.toLowerCase();return t==="epr-16080.4"||t==="epr-16081.5"?{subsystem:"maincpu",role:"NEC V60 Main CPU Program ROM"}:t==="epr-16082.14"||t==="epr-16083.15"?{subsystem:"romboard",role:"ROM Board Motion / Data Tables"}:/^mpr-160(8[4-9]|9[01])\./.test(t)?{subsystem:"romboard",role:"ROM Board 2D Tiles / Fonts / Data"}:/^mpr-16(09[6-9]|10[0-3])\./.test(t)?{subsystem:"poly",role:"Model 1 3D Polygon Geometry ROM (16-bit half)"}:/^opr1474[2-8]\.bin$/.test(t)?{subsystem:"tgp_lut",role:"Fujitsu MB86233 TGP Math / Trig / Shading LUT"}:t==="epr-16120.7"||t==="epr-16121.8"?{subsystem:"soundcpu",role:"Motorola 68000 Sound CPU Program ROM"}:/^mpr-1612[2-5]\./.test(t)?{subsystem:"multipcm",role:"Sega MultiPCM (YMW-258-F) Audio Samples"}:t==="epr-15112.17"?{subsystem:"comm",role:"Z80 Communication / I/O Board ROM"}:{subsystem:"unknown",role:"Auxiliary ROM Chip"}}function nl(s,t){const e=Math.min(s.length,t.length)&-2,n=new ArrayBuffer(e*2),i=new Uint8Array(n);let a=0;for(let r=0;r<e;r+=2)i[a]=s[r],i[a+1]=s[r+1],i[a+2]=t[r],i[a+3]=t[r+1],a+=4;return n}function Ws(s,t){const e=Math.min(s.length,t.length),n=new Uint8Array(e*2);let i=0;for(let a=0;a<e;a++)n[i]=s[a],n[i+1]=t[a],i+=2;return n}function Jh(s){const t=new TextDecoder("latin1").decode(s);return["AKIRA","PAI","LAU","WOLF","JEFFRY","KAGE","SARAH","JACKY","DURAL"].filter(n=>t.includes(n))}function td(s,t){const e=performance.now(),n=new Uint8Array(s),i=Zh(n),a=new Map,r=[];let o=0;const c=Object.keys(i).sort();for(const j of c){const q=i[j];if(!q||q.length===0)continue;const at=j.split("/").pop()??j,lt=at.toLowerCase();a.set(lt,q),o+=q.length;const{subsystem:X,role:Q}=Qh(at);r.push({name:at,size:q.length,subsystem:X,role:Q})}const l=[];for(let j=0;j<el.length;j++){const q=el[j],at=a.get(q.lo),lt=a.get(q.hi);if(!at||!lt)throw new Error(`Missing polygon ROM pair: ${q.lo} + ${q.hi}`);const X=nl(at,lt);l.push({bankIndex:j,label:q.label,loChip:q.lo,hiChip:q.hi,buffer:X,u32:new Uint32Array(X),f32:new Float32Array(X)})}let u=null;const d=a.get("opr14742.bin"),h=a.get("opr14743.bin");d&&h&&(u=new Float32Array(nl(d,h)));let p=null,v=[];const g=a.get("epr-16080.4"),m=a.get("epr-16081.5");g&&m&&(p=new Uint8Array(g.length+m.length),p.set(g,0),p.set(m,g.length),v=Jh(p));let f=null,S=null;const y=a.get("epr-16120.7"),b=a.get("epr-16121.8");if(y&&y.length>=8){const j=y.length+(b?b.length:0),q=new Uint8Array(j),at=(X,Q)=>{for(let rt=0;rt+1<X.length;rt+=2)q[Q+rt]=X[rt+1],q[Q+rt+1]=X[rt]};at(y,0),b&&at(b,y.length),S=q;const lt=new DataView(q.buffer);f={ssp:lt.getUint32(0,!1),pc:lt.getUint32(4,!1)}}const M=[],T=[{idx:0,r0:"mpr-16122.32",r1:"mpr-16123.33",label:"MultiPCM #1 — SFX / BGM Samples"},{idx:1,r0:"mpr-16124.4",r1:"mpr-16125.5",label:"MultiPCM #2 — Voices / Combat SFX"}];for(const j of T){const q=a.get(j.r0),at=a.get(j.r1);if(q&&at){const lt=new Uint8Array(q.length+at.length);lt.set(q,0),lt.set(at,q.length),M.push({chipIndex:j.idx,label:j.label,rom0:j.r0,rom1:j.r1,data:lt})}}let P=null;const C=a.get("mpr-16090.12"),_=a.get("mpr-16091.13");if(C&&_){const j=Ws(C,_);P=new Uint16Array(j.buffer)}let x=null;const k=a.get("mpr-16086.8"),F=a.get("mpr-16087.9");k&&F&&(x=Ws(k,F));let D=null;const V=a.get("mpr-16088.10"),K=a.get("mpr-16089.11");V&&K&&(D=Ws(V,K));let B=null,Y=null;const z=a.get("epr-16082.14"),et=a.get("epr-16083.15");if(z&&et){const j=Ws(z,et);B=j;const q=890428;if(j.byteLength>=q+2048){const at=new DataView(j.buffer,q,2048);Y=new Uint16Array(1024);for(let lt=0;lt<1024;lt++)Y[lt]=at.getUint16(lt*2,!0)}}return{archiveName:t,archiveSize:s.byteLength,totalUncompressedSize:o,chips:r,polyBanks:l,multiPcmBanks:M,polyColorIndices:P,romPaletteRgb555:Y,motionBank1:D,motionBank2:B,stageBgRom:x,tgpSinLut:u,mainCpuRom:p,detectedRoster:v,soundCpuVectors:f,soundCpuRom:S,parseTimeMs:performance.now()-e}}function Ri(s,t){if(!s||s.length<16384)return Math.sin(t);const e=Math.floor(t/(Math.PI*2)*65536)&65535,n=e>>14,i=e&16383;return n===0?s[i]:n===1?i===0?1:s[16384-i]:n===2?-s[i]:i===0?-1:-s[16384-i]}function il(s,t){return Ri(s,t+Math.PI*.5)}const ed="vf1-model1-rom-cache",nd=1,mi="rom",Oo="active";function Bo(){return typeof indexedDB>"u"?Promise.resolve(null):new Promise(s=>{try{const t=indexedDB.open(ed,nd);t.onupgradeneeded=()=>{const e=t.result;e.objectStoreNames.contains(mi)||e.createObjectStore(mi)},t.onsuccess=()=>s(t.result),t.onerror=()=>s(null)}catch{s(null)}})}async function id(){const s=await Bo();return s?new Promise(t=>{try{const e=s.transaction(mi,"readonly"),n=e.objectStore(mi).get(Oo);n.onsuccess=()=>{const i=n.result;i&&typeof i.name=="string"&&i.buffer instanceof ArrayBuffer&&i.buffer.byteLength>0?t({name:i.name,buffer:i.buffer,savedAt:typeof i.savedAt=="number"?i.savedAt:Date.now()}):t(null)},n.onerror=()=>t(null),e.oncomplete=()=>s.close(),e.onerror=()=>s.close()}catch{s.close(),t(null)}}):null}async function sd(s,t){const e=await Bo();return e?new Promise(n=>{try{const i=e.transaction(mi,"readwrite"),a={name:s,buffer:t,savedAt:Date.now()};i.objectStore(mi).put(a,Oo),i.oncomplete=()=>{e.close(),n(!0)},i.onerror=()=>{e.close(),n(!1)},i.onabort=()=>{e.close(),n(!1)}}catch{e.close(),n(!1)}}):!1}async function sl(){const s=await Bo();if(s)return new Promise(t=>{try{const e=s.transaction(mi,"readwrite");e.objectStore(mi).delete(Oo),e.oncomplete=()=>{s.close(),t()},e.onerror=()=>{s.close(),t()}}catch{s.close(),t()}})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zo="172",ls={ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ad=0,al=1,rd=2,Yc=1,od=2,Yn=3,An=0,ze=1,cn=2,pi=0,cs=1,rl=2,ol=3,ll=4,ld=5,ki=100,cd=101,hd=102,dd=103,ud=104,pd=200,fd=201,md=202,gd=203,Xr=204,jr=205,vd=206,bd=207,_d=208,xd=209,yd=210,Md=211,Sd=212,wd=213,Ed=214,qr=0,$r=1,Zr=2,us=3,Qr=4,Jr=5,to=6,eo=7,Xc=0,Td=1,Pd=2,fi=0,kd=1,Ad=2,Rd=3,Cd=4,Ld=5,Id=6,Dd=7,jc=300,ps=301,fs=302,no=303,io=304,Xa=306,Ua=1e3,di=1001,so=1002,hn=1003,Fd=1004,Ks=1005,_n=1006,er=1007,Ci=1008,Qn=1009,qc=1010,$c=1011,Ns=1012,Ho=1013,Ii=1014,qn=1015,Bs=1016,Go=1017,Vo=1018,ms=1020,Zc=35902,Qc=1021,Jc=1022,xn=1023,th=1024,eh=1025,hs=1026,gs=1027,nh=1028,Wo=1029,ih=1030,Ko=1031,Yo=1033,ka=33776,Aa=33777,Ra=33778,Ca=33779,ao=35840,ro=35841,oo=35842,lo=35843,co=36196,ho=37492,uo=37496,po=37808,fo=37809,mo=37810,go=37811,vo=37812,bo=37813,_o=37814,xo=37815,yo=37816,Mo=37817,So=37818,wo=37819,Eo=37820,To=37821,La=36492,Po=36494,ko=36495,sh=36283,Ao=36284,Ro=36285,Co=36286,Ud=3200,Nd=3201,Od=0,Bd=1,hi="",on="srgb",vs="srgb-linear",Na="linear",he="srgb",Ni=7680,cl=519,zd=512,Hd=513,Gd=514,ah=515,Vd=516,Wd=517,Kd=518,Yd=519,hl=35044,dl="300 es",$n=2e3,Oa=2001;class Fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ia=Math.PI/180,Lo=180/Math.PI;function zs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[s&255]+Ue[s>>8&255]+Ue[s>>16&255]+Ue[s>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function Xd(s,t){return(s%t+t)%t}function nr(s,t,e){return(1-e)*s+e*t}function ys(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const jd={DEG2RAD:Ia};class qt{constructor(t=0,e=0){qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,i,a,r,o,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,c,l)}set(t,e,n,i,a,r,o,c,l){const u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=a,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],p=n[5],v=n[8],g=i[0],m=i[3],f=i[6],S=i[1],y=i[4],b=i[7],M=i[2],T=i[5],P=i[8];return a[0]=r*g+o*S+c*M,a[3]=r*m+o*y+c*T,a[6]=r*f+o*b+c*P,a[1]=l*g+u*S+d*M,a[4]=l*m+u*y+d*T,a[7]=l*f+u*b+d*P,a[2]=h*g+p*S+v*M,a[5]=h*m+p*y+v*T,a[8]=h*f+p*b+v*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*o*l-n*a*u+n*o*c+i*a*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*r-o*l,h=o*c-u*a,p=l*a-r*c,v=e*d+n*h+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=d*g,t[1]=(i*l-u*n)*g,t[2]=(o*n-i*r)*g,t[3]=h*g,t[4]=(u*e-i*c)*g,t[5]=(i*a-o*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(r*e-n*a)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-i*l,i*c,-i*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ir.makeScale(t,e)),this}rotate(t){return this.premultiply(ir.makeRotation(-t)),this}translate(t,e){return this.premultiply(ir.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ir=new jt;function rh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ba(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qd(){const s=Ba("canvas");return s.style.display="block",s}const ul={};function is(s){s in ul||(ul[s]=!0,console.warn(s))}function $d(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function Zd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const pl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){const s={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===he&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===he&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b))),i},fromWorkingColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},toWorkingColorSpace:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?Na:this.spaces[i].transfer},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[vs]:{primaries:t,whitePoint:n,transfer:Na,toXYZ:pl,fromXYZ:fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:he,toXYZ:pl,fromXYZ:fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),s}const oe=Jd();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Oi;class tu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Oi===void 0&&(Oi=Ba("canvas")),Oi.width=t.width,Oi.height=t.height;const n=Oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ba("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Zn(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let eu=0;class oh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(sr(i[r].image)):a.push(sr(i[r]))}else a=sr(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function sr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?tu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nu=0;class Xe extends Fi{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=di,i=di,a=_n,r=Ci,o=xn,c=Qn,l=Xe.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=zs(),this.name="",this.source=new oh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ua:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case so:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ua:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case so:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=jc;Xe.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,i=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],v=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,b=(p+1)/2,M=(f+1)/2,T=(u+h)/4,P=(d+g)/4,C=(v+m)/4;return y>b&&y>M?y<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(y),i=T/n,a=P/n):b>M?b<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(b),n=T/i,a=C/i):M<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(M),n=P/a,i=C/a),this.set(n,i,a,e),this}let S=Math.sqrt((m-v)*(m-v)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-v)/S,this.y=(d-g)/S,this.z=(h-u)/S,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iu extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Xe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new oh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class lh extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class su extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3];const h=a[r+0],p=a[r+1],v=a[r+2],g=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=p,t[e+2]=v,t[e+3]=g;return}if(d!==g||c!==h||l!==p||u!==v){let m=1-o;const f=c*h+l*p+u*v+d*g,S=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const M=Math.sqrt(y),T=Math.atan2(M,f*S);m=Math.sin(m*T)/M,o=Math.sin(o*T)/M}const b=o*S;if(c=c*m+h*b,l=l*m+p*b,u=u*m+v*b,d=d*m+g*b,m===1-o){const M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=a[r],h=a[r+1],p=a[r+2],v=a[r+3];return t[e]=o*v+u*d+c*p-l*h,t[e+1]=c*v+u*h+l*d-o*p,t[e+2]=l*v+u*p+o*h-c*d,t[e+3]=u*v-o*d-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),d=o(a/2),h=c(n/2),p=c(i/2),v=c(a/2);switch(r){case"XYZ":this._x=h*u*d+l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d-h*p*v;break;case"YXZ":this._x=h*u*d+l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d+h*p*v;break;case"ZXY":this._x=h*u*d-l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d-h*p*v;break;case"ZYX":this._x=h*u*d-l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d+h*p*v;break;case"YZX":this._x=h*u*d+l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d-h*p*v;break;case"XZY":this._x=h*u*d-l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d+h*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(a-l)*p,this._z=(r-i)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+l)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(a-l)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(r-i)/p,this._x=(a+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*o+i*l-a*c,this._y=i*u+r*c+a*o-n*l,this._z=a*u+r*l+n*c-i*o,this._w=r*u-n*o-i*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=r*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=a*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*i-o*n),u=2*(o*e-a*i),d=2*(a*n-r*e);return this.x=e+c*l+r*d-o*u,this.y=n+c*u+o*l-a*d,this.z=i+c*d+a*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=i*c-a*o,this.y=a*r-n*c,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ar.copy(this).projectOnVector(t),this.sub(ar)}reflect(t){return this.sub(ar.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ar=new I,ml=new Pe;class gi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,wn):wn.fromBufferAttribute(a,r),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),Xs.subVectors(this.max,Ms),Bi.subVectors(t.a,Ms),zi.subVectors(t.b,Ms),Hi.subVectors(t.c,Ms),ei.subVectors(zi,Bi),ni.subVectors(Hi,zi),_i.subVectors(Bi,Hi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-_i.z,_i.y,ei.z,0,-ei.x,ni.z,0,-ni.x,_i.z,0,-_i.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-_i.y,_i.x,0];return!rr(e,Bi,zi,Hi,Xs)||(e=[1,0,0,0,1,0,0,0,1],!rr(e,Bi,zi,Hi,Xs))?!1:(js.crossVectors(ei,ni),e=[js.x,js.y,js.z],rr(e,Bi,zi,Hi,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new I,new I,new I,new I,new I,new I,new I,new I],wn=new I,Ys=new gi,Bi=new I,zi=new I,Hi=new I,ei=new I,ni=new I,_i=new I,Ms=new I,Xs=new I,js=new I,xi=new I;function rr(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){xi.fromArray(s,a);const o=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),c=t.dot(xi),l=e.dot(xi),u=n.dot(xi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const au=new gi,Ss=new I,or=new I;class Hs{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):au.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);const e=Ss.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ss,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(or)),this.expandByPoint(Ss.copy(t.center).sub(or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new I,lr=new I,qs=new I,ii=new I,cr=new I,$s=new I,hr=new I;class Xo{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){lr.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(lr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(qs),o=ii.dot(this.direction),c=-ii.dot(qs),l=ii.lengthSq(),u=Math.abs(1-r*r);let d,h,p,v;if(u>0)if(d=r*c-o,h=r*o-c,v=a*u,d>=0)if(h>=-v)if(h<=v){const g=1/u;d*=g,h*=g,p=d*(d+r*h+2*o)+h*(r*d+h+2*c)+l}else h=a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*c)+l;else h=-a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*c)+l;else h<=-v?(d=Math.max(0,-(-r*a+o)),h=d>0?-a:Math.min(Math.max(-a,-c),a),p=-d*d+h*(h+2*c)+l):h<=v?(d=0,h=Math.min(Math.max(-a,-c),a),p=h*(h+2*c)+l):(d=Math.max(0,-(r*a+o)),h=d>0?a:Math.min(Math.max(-a,-c),a),p=-d*d+h*(h+2*c)+l);else h=r>0?-a:a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(lr).addScaledVector(qs,h),p}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),u>=0?(a=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(a=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,a){cr.subVectors(e,t),$s.subVectors(n,t),hr.crossVectors(cr,$s);let r=this.direction.dot(hr),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ii.subVectors(this.origin,t);const c=o*this.direction.dot($s.crossVectors(ii,$s));if(c<0)return null;const l=o*this.direction.dot(cr.cross(ii));if(l<0||c+l>r)return null;const u=-o*ii.dot(hr);return u<0?null:this.at(u/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,i,a,r,o,c,l,u,d,h,p,v,g,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,c,l,u,d,h,p,v,g,m)}set(t,e,n,i,a,r,o,c,l,u,d,h,p,v,g,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=a,f[5]=r,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=v,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Gi.setFromMatrixColumn(t,0).length(),a=1/Gi.setFromMatrixColumn(t,1).length(),r=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const h=r*u,p=r*d,v=o*u,g=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+v*l,e[5]=h-g*l,e[9]=-o*c,e[2]=g-h*l,e[6]=v+p*l,e[10]=r*c}else if(t.order==="YXZ"){const h=c*u,p=c*d,v=l*u,g=l*d;e[0]=h+g*o,e[4]=v*o-p,e[8]=r*l,e[1]=r*d,e[5]=r*u,e[9]=-o,e[2]=p*o-v,e[6]=g+h*o,e[10]=r*c}else if(t.order==="ZXY"){const h=c*u,p=c*d,v=l*u,g=l*d;e[0]=h-g*o,e[4]=-r*d,e[8]=v+p*o,e[1]=p+v*o,e[5]=r*u,e[9]=g-h*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const h=r*u,p=r*d,v=o*u,g=o*d;e[0]=c*u,e[4]=v*l-p,e[8]=h*l+g,e[1]=c*d,e[5]=g*l+h,e[9]=p*l-v,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,p=r*l,v=o*c,g=o*l;e[0]=c*u,e[4]=g-h*d,e[8]=v*d+p,e[1]=d,e[5]=r*u,e[9]=-o*u,e[2]=-l*u,e[6]=p*d+v,e[10]=h-g*d}else if(t.order==="XZY"){const h=r*c,p=r*l,v=o*c,g=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+g,e[5]=r*u,e[9]=p*d-v,e[2]=v*d-p,e[6]=o*u,e[10]=g*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ru,t,ou)}lookAt(t,e,n){const i=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),si.crossVectors(n,sn),si.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),si.crossVectors(n,sn)),si.normalize(),Zs.crossVectors(sn,si),i[0]=si.x,i[4]=Zs.x,i[8]=sn.x,i[1]=si.y,i[5]=Zs.y,i[9]=sn.y,i[2]=si.z,i[6]=Zs.z,i[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],p=n[13],v=n[2],g=n[6],m=n[10],f=n[14],S=n[3],y=n[7],b=n[11],M=n[15],T=i[0],P=i[4],C=i[8],_=i[12],x=i[1],k=i[5],F=i[9],D=i[13],V=i[2],K=i[6],B=i[10],Y=i[14],z=i[3],et=i[7],j=i[11],q=i[15];return a[0]=r*T+o*x+c*V+l*z,a[4]=r*P+o*k+c*K+l*et,a[8]=r*C+o*F+c*B+l*j,a[12]=r*_+o*D+c*Y+l*q,a[1]=u*T+d*x+h*V+p*z,a[5]=u*P+d*k+h*K+p*et,a[9]=u*C+d*F+h*B+p*j,a[13]=u*_+d*D+h*Y+p*q,a[2]=v*T+g*x+m*V+f*z,a[6]=v*P+g*k+m*K+f*et,a[10]=v*C+g*F+m*B+f*j,a[14]=v*_+g*D+m*Y+f*q,a[3]=S*T+y*x+b*V+M*z,a[7]=S*P+y*k+b*K+M*et,a[11]=S*C+y*F+b*B+M*j,a[15]=S*_+y*D+b*Y+M*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],p=t[14],v=t[3],g=t[7],m=t[11],f=t[15];return v*(+a*c*d-i*l*d-a*o*h+n*l*h+i*o*p-n*c*p)+g*(+e*c*p-e*l*h+a*r*h-i*r*p+i*l*u-a*c*u)+m*(+e*l*d-e*o*p-a*r*d+n*r*p+a*o*u-n*l*u)+f*(-i*o*u-e*c*d+e*o*h+i*r*d-n*r*h+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],p=t[11],v=t[12],g=t[13],m=t[14],f=t[15],S=d*m*l-g*h*l+g*c*p-o*m*p-d*c*f+o*h*f,y=v*h*l-u*m*l-v*c*p+r*m*p+u*c*f-r*h*f,b=u*g*l-v*d*l+v*o*p-r*g*p-u*o*f+r*d*f,M=v*d*c-u*g*c-v*o*h+r*g*h+u*o*m-r*d*m,T=e*S+n*y+i*b+a*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=S*P,t[1]=(g*h*a-d*m*a-g*i*p+n*m*p+d*i*f-n*h*f)*P,t[2]=(o*m*a-g*c*a+g*i*l-n*m*l-o*i*f+n*c*f)*P,t[3]=(d*c*a-o*h*a-d*i*l+n*h*l+o*i*p-n*c*p)*P,t[4]=y*P,t[5]=(u*m*a-v*h*a+v*i*p-e*m*p-u*i*f+e*h*f)*P,t[6]=(v*c*a-r*m*a-v*i*l+e*m*l+r*i*f-e*c*f)*P,t[7]=(r*h*a-u*c*a+u*i*l-e*h*l-r*i*p+e*c*p)*P,t[8]=b*P,t[9]=(v*d*a-u*g*a-v*n*p+e*g*p+u*n*f-e*d*f)*P,t[10]=(r*g*a-v*o*a+v*n*l-e*g*l-r*n*f+e*o*f)*P,t[11]=(u*o*a-r*d*a-u*n*l+e*d*l+r*n*p-e*o*p)*P,t[12]=M*P,t[13]=(u*g*i-v*d*i+v*n*h-e*g*h-u*n*m+e*d*m)*P,t[14]=(v*o*i-r*g*i-v*n*c+e*g*c+r*n*m-e*o*m)*P,t[15]=(r*d*i-u*o*i+u*n*c-e*d*c-r*n*h+e*o*h)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,u=a*o;return this.set(l*r+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*r,0,l*c-i*o,u*c+i*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,u=r+r,d=o+o,h=a*l,p=a*u,v=a*d,g=r*u,m=r*d,f=o*d,S=c*l,y=c*u,b=c*d,M=n.x,T=n.y,P=n.z;return i[0]=(1-(g+f))*M,i[1]=(p+b)*M,i[2]=(v-y)*M,i[3]=0,i[4]=(p-b)*T,i[5]=(1-(h+f))*T,i[6]=(m+S)*T,i[7]=0,i[8]=(v+y)*P,i[9]=(m-S)*P,i[10]=(1-(h+g))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=Gi.set(i[0],i[1],i[2]).length();const r=Gi.set(i[4],i[5],i[6]).length(),o=Gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],En.copy(this);const l=1/a,u=1/r,d=1/o;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,e.setFromRotationMatrix(En),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=$n){const c=this.elements,l=2*a/(e-t),u=2*a/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i);let p,v;if(o===$n)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Oa)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=$n){const c=this.elements,l=1/(e-t),u=1/(n-i),d=1/(r-a),h=(e+t)*l,p=(n+i)*u;let v,g;if(o===$n)v=(r+a)*d,g=-2*d;else if(o===Oa)v=a*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new I,En=new _e,ru=new I(0,0,0),ou=new I(1,1,1),si=new I,Zs=new I,sn=new I,gl=new _e,vl=new Pe;class Ie{constructor(t=0,e=0,n=0,i=Ie.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],c=i[1],l=i[5],u=i[9],d=i[2],h=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Jt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vl.setFromEuler(this),this.setFromQuaternion(vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ie.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lu=0;const bl=new I,Vi=new Pe,zn=new _e,Qs=new I,ws=new I,cu=new I,hu=new Pe,_l=new I(1,0,0),xl=new I(0,1,0),yl=new I(0,0,1),Ml={type:"added"},du={type:"removed"},Wi={type:"childadded",child:null},dr={type:"childremoved",child:null};class tn extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const t=new I,e=new Ie,n=new Pe,i=new I(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new jt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(_l,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_l,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(ws,Qs,this.up):zn.lookAt(Qs,ws,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),Vi.setFromRotationMatrix(zn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ml),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(du),dr.child=t,this.dispatchEvent(dr),dr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ml),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,cu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];a(t.shapes,d)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),d=r(t.shapes),h=r(t.skeletons),p=r(t.animations),v=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=i,n;function r(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}tn.DEFAULT_UP=new I(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new I,Hn=new I,ur=new I,Gn=new I,Ki=new I,Yi=new I,Sl=new I,pr=new I,fr=new I,mr=new I,gr=new we,vr=new we,br=new we;class kn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Tn.subVectors(t,e),i.cross(Tn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){Tn.subVectors(i,e),Hn.subVectors(n,e),ur.subVectors(t,e);const r=Tn.dot(Tn),o=Tn.dot(Hn),c=Tn.dot(ur),l=Hn.dot(Hn),u=Hn.dot(ur),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;const h=1/d,p=(l*c-o*u)*h,v=(r*u-o*c)*h;return a.set(1-p-v,v,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,i,a,r,o,c){return this.getBarycoord(t,e,n,i,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Gn.x),c.addScaledVector(r,Gn.y),c.addScaledVector(o,Gn.z),c)}static getInterpolatedAttribute(t,e,n,i,a,r){return gr.setScalar(0),vr.setScalar(0),br.setScalar(0),gr.fromBufferAttribute(t,e),vr.fromBufferAttribute(t,n),br.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(gr,a.x),r.addScaledVector(vr,a.y),r.addScaledVector(br,a.z),r}static isFrontFacing(t,e,n,i){return Tn.subVectors(n,e),Hn.subVectors(t,e),Tn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Tn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return kn.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Ki.subVectors(i,n),Yi.subVectors(a,n),pr.subVectors(t,n);const c=Ki.dot(pr),l=Yi.dot(pr);if(c<=0&&l<=0)return e.copy(n);fr.subVectors(t,i);const u=Ki.dot(fr),d=Yi.dot(fr);if(u>=0&&d<=u)return e.copy(i);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(Ki,r);mr.subVectors(t,a);const p=Ki.dot(mr),v=Yi.dot(mr);if(v>=0&&p<=v)return e.copy(a);const g=p*l-c*v;if(g<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(Yi,o);const m=u*v-p*d;if(m<=0&&d-u>=0&&p-v>=0)return Sl.subVectors(a,i),o=(d-u)/(d-u+(p-v)),e.copy(i).addScaledVector(Sl,o);const f=1/(m+g+h);return r=g*f,o=h*f,e.copy(n).addScaledVector(Ki,r).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Js={h:0,s:0,l:0};function _r(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Xd(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=_r(r,a,t+1/3),this.g=_r(r,a,t),this.b=_r(r,a,t-1/3)}return oe.toWorkingColorSpace(this,i),this}setStyle(t,e=on){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return oe.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Jt(Ne.r*255,0,255))*65536+Math.round(Jt(Ne.g*255,0,255))*256+Math.round(Jt(Ne.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,i=Ne.g,a=Ne.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let c,l;const u=(o+r)/2;if(o===r)c=0,l=0;else{const d=r-o;switch(l=u<=.5?d/(r+o):d/(2-r-o),r){case n:c=(i-a)/d+(i<a?6:0);break;case i:c=(a-n)/d+2;break;case a:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=on){oe.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,i=Ne.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Js);const n=nr(ai.h,Js.h,e),i=nr(ai.s,Js.s,e),a=nr(ai.l,Js.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new te;te.NAMES=hh;let uu=0;class Gs extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=cs,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xr,this.blendDst=jr,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xn extends Gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ie,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new I,ta=new qt;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array),a=Ze(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hl&&(t.usage=this.usage),t}}class dh extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class uh extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pu=0;const pn=new _e,xr=new tn,Xi=new I,an=new gi,Es=new gi,Ce=new I;class je extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?uh:dh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return xr.lookAt(t),xr.updateMatrix(),this.applyMatrix4(xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];an.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(an.min,Es.min),an.expandByPoint(Ce),Ce.addVectors(an.max,Es.max),an.expandByPoint(Ce)):(an.expandByPoint(Es.min),an.expandByPoint(Es.max))}an.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)Ce.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Ce));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ce.fromBufferAttribute(o,l),c&&(Xi.fromBufferAttribute(t,l),Ce.add(Xi)),i=Math.max(i,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new I,c[C]=new I;const l=new I,u=new I,d=new I,h=new qt,p=new qt,v=new qt,g=new I,m=new I;function f(C,_,x){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,_),d.fromBufferAttribute(n,x),h.fromBufferAttribute(a,C),p.fromBufferAttribute(a,_),v.fromBufferAttribute(a,x),u.sub(l),d.sub(l),p.sub(h),v.sub(h);const k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(k),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(k),o[C].add(g),o[_].add(g),o[x].add(g),c[C].add(m),c[_].add(m),c[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,_=S.length;C<_;++C){const x=S[C],k=x.start,F=x.count;for(let D=k,V=k+F;D<V;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new I,b=new I,M=new I,T=new I;function P(C){M.fromBufferAttribute(i,C),T.copy(M);const _=o[C];y.copy(_),y.sub(M.multiplyScalar(M.dot(_))).normalize(),b.crossVectors(T,_);const k=b.dot(c[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,k)}for(let C=0,_=S.length;C<_;++C){const x=S[C],k=x.start,F=x.count;for(let D=k,V=k+F;D<V;D+=3)P(t.getX(D+0)),P(t.getX(D+1)),P(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const i=new I,a=new I,r=new I,o=new I,c=new I,l=new I,u=new I,d=new I;if(t)for(let h=0,p=t.count;h<p;h+=3){const v=t.getX(h+0),g=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),u.subVectors(r,a),d.subVectors(i,a),u.cross(d),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)i.fromBufferAttribute(e,h+0),a.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),u.subVectors(r,a),d.subVectors(i,a),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let p=0,v=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*u;for(let f=0;f<u;f++)h[v++]=l[p++]}return new Te(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new je,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],p=t(h,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(i[c]=u,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(e))}const a=t.morphAttributes;for(const l in a){const u=[],d=a[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wl=new _e,yi=new Xo,ea=new Hs,El=new I,na=new I,ia=new I,sa=new I,yr=new I,aa=new I,Tl=new I,ra=new I;class fe extends tn{constructor(t=new je,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){aa.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const u=o[c],d=a[c];u!==0&&(yr.fromBufferAttribute(d,t),r?aa.addScaledVector(yr,u):aa.addScaledVector(yr.sub(e),u))}e.add(aa)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(a),yi.copy(t.ray).recast(t.near),!(ea.containsPoint(yi.origin)===!1&&(yi.intersectSphere(ea,El)===null||yi.origin.distanceToSquared(El)>(t.far-t.near)**2))&&(wl.copy(a).invert(),yi.copy(t.ray).applyMatrix4(wl),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,g=h.length;v<g;v++){const m=h[v],f=r[m.materialIndex],S=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,M=y;b<M;b+=3){const T=o.getX(b),P=o.getX(b+1),C=o.getX(b+2);i=oa(this,f,t,n,l,u,d,T,P,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=v,f=g;m<f;m+=3){const S=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);i=oa(this,r,t,n,l,u,d,S,y,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,g=h.length;v<g;v++){const m=h[v],f=r[m.materialIndex],S=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,M=y;b<M;b+=3){const T=b,P=b+1,C=b+2;i=oa(this,f,t,n,l,u,d,T,P,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=v,f=g;m<f;m+=3){const S=m,y=m+1,b=m+2;i=oa(this,r,t,n,l,u,d,S,y,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function fu(s,t,e,n,i,a,r,o){let c;if(t.side===ze?c=n.intersectTriangle(r,a,i,!0,o):c=n.intersectTriangle(i,a,r,t.side===An,o),c===null)return null;ra.copy(o),ra.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ra);return l<e.near||l>e.far?null:{distance:l,point:ra.clone(),object:s}}function oa(s,t,e,n,i,a,r,o,c,l){s.getVertexPosition(o,na),s.getVertexPosition(c,ia),s.getVertexPosition(l,sa);const u=fu(s,t,e,n,na,ia,sa,Tl);if(u){const d=new I;kn.getBarycoord(Tl,na,ia,sa,d),i&&(u.uv=kn.getInterpolatedAttribute(i,o,c,l,d,new qt)),a&&(u.uv1=kn.getInterpolatedAttribute(a,o,c,l,d,new qt)),r&&(u.normal=kn.getInterpolatedAttribute(r,o,c,l,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new I,materialIndex:0};kn.getNormal(na,ia,sa,h.normal),u.face=h,u.barycoord=d}return u}class Vs extends je{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],u=[],d=[];let h=0,p=0;v("z","y","x",-1,-1,n,e,t,r,a,0),v("z","y","x",1,-1,n,e,-t,r,a,1),v("x","z","y",1,1,t,n,e,i,r,2),v("x","z","y",1,-1,t,n,-e,i,r,3),v("x","y","z",1,-1,t,e,n,i,a,4),v("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2));function v(g,m,f,S,y,b,M,T,P,C,_){const x=b/P,k=M/C,F=b/2,D=M/2,V=T/2,K=P+1,B=C+1;let Y=0,z=0;const et=new I;for(let j=0;j<B;j++){const q=j*k-D;for(let at=0;at<K;at++){const lt=at*x-F;et[g]=lt*S,et[m]=q*y,et[f]=V,l.push(et.x,et.y,et.z),et[g]=0,et[m]=0,et[f]=T>0?1:-1,u.push(et.x,et.y,et.z),d.push(at/P),d.push(1-j/C),Y+=1}}for(let j=0;j<C;j++)for(let q=0;q<P;q++){const at=h+q+K*j,lt=h+q+K*(j+1),X=h+(q+1)+K*(j+1),Q=h+(q+1)+K*j;c.push(at,lt,Q),c.push(lt,X,Q),z+=6}o.addGroup(p,z,_),p+=z,h+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(s){const t={};for(let e=0;e<s.length;e++){const n=bs(s[e]);for(const i in n)t[i]=n[i]}return t}function mu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ph(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const gu={clone:bs,merge:Ke};var vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends Gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vu,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=mu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class fh extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new I,Pl=new qt,kl=new qt;class vn extends fh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Pl,kl),e.subVectors(kl,Pl)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ji=-90,qi=1;class _u extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new vn(ji,qi,t,e);i.layers=this.layers,this.add(i);const a=new vn(ji,qi,t,e);a.layers=this.layers,this.add(a);const r=new vn(ji,qi,t,e);r.layers=this.layers,this.add(r);const o=new vn(ji,qi,t,e);o.layers=this.layers,this.add(o);const c=new vn(ji,qi,t,e);c.layers=this.layers,this.add(c);const l=new vn(ji,qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class mh extends Xe{constructor(t,e,n,i,a,r,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:ps,super(t,e,n,i,a,r,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xu extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new mh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vs(5,5,5),a=new Nn({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:pi});a.uniforms.tEquirect.value=e;const r=new fe(i,a),o=e.minFilter;return e.minFilter===Ci&&(e.minFilter=_n),new _u(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}class yu extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ie,this.environmentIntensity=1,this.environmentRotation=new Ie,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Mu extends Xe{constructor(t=null,e=1,n=1,i,a,r,o,c,l=hn,u=hn,d,h){super(null,r,o,c,l,u,i,a,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Mr=new I,Su=new I,wu=new jt;class ci{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Mr.subVectors(n,e).cross(Su.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Mr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||wu.getNormalMatrix(t),i=this.coplanarPoint(Mr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Hs,la=new I;class gh{constructor(t=new ci,e=new ci,n=new ci,i=new ci,a=new ci,r=new ci){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){const n=this.planes,i=t.elements,a=i[0],r=i[1],o=i[2],c=i[3],l=i[4],u=i[5],d=i[6],h=i[7],p=i[8],v=i[9],g=i[10],m=i[11],f=i[12],S=i[13],y=i[14],b=i[15];if(n[0].setComponents(c-a,h-l,m-p,b-f).normalize(),n[1].setComponents(c+a,h+l,m+p,b+f).normalize(),n[2].setComponents(c+r,h+u,m+v,b+S).normalize(),n[3].setComponents(c-r,h-u,m-v,b-S).normalize(),n[4].setComponents(c-o,h-d,m-g,b-y).normalize(),e===$n)n[5].setComponents(c+o,h+d,m+g,b+y).normalize();else if(e===Oa)n[5].setComponents(o,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(la.x=i.normal.x>0?t.max.x:t.min.x,la.y=i.normal.y>0?t.max.y:t.min.y,la.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class jo extends Gs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const za=new I,Ha=new I,Al=new _e,Ts=new Xo,ca=new Hs,Sr=new I,Rl=new I;class Eu extends tn{constructor(t=new je,e=new jo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,a=e.count;i<a;i++)za.fromBufferAttribute(e,i-1),Ha.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=za.distanceTo(Ha);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(i),ca.radius+=a,t.ray.intersectsSphere(ca)===!1)return;Al.copy(i).invert(),Ts.copy(t.ray).applyMatrix4(Al);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let g=p,m=v-1;g<m;g+=l){const f=u.getX(g),S=u.getX(g+1),y=ha(this,t,Ts,c,f,S);y&&e.push(y)}if(this.isLineLoop){const g=u.getX(v-1),m=u.getX(p),f=ha(this,t,Ts,c,g,m);f&&e.push(f)}}else{const p=Math.max(0,r.start),v=Math.min(h.count,r.start+r.count);for(let g=p,m=v-1;g<m;g+=l){const f=ha(this,t,Ts,c,g,g+1);f&&e.push(f)}if(this.isLineLoop){const g=ha(this,t,Ts,c,v-1,p);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ha(s,t,e,n,i,a){const r=s.geometry.attributes.position;if(za.fromBufferAttribute(r,i),Ha.fromBufferAttribute(r,a),e.distanceSqToSegment(za,Ha,Sr,Rl)>n)return;Sr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Sr);if(!(c<t.near||c>t.far))return{distance:c,point:Rl.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Cl=new I,Ll=new I;class Ga extends Eu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,a=e.count;i<a;i+=2)Cl.fromBufferAttribute(e,i),Ll.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cl.distanceTo(Ll);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class re extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class vh extends Xe{constructor(t,e,n,i,a,r,o,c,l,u=hs){if(u!==hs&&u!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===hs&&(n=Ii),n===void 0&&u===gs&&(n=ms),super(null,i,a,r,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ja extends je{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new I,u=new qt;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){const p=n+d/e*i;l.x=t*Math.cos(p),l.y=t*Math.sin(p),r.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(r[h]/t+1)/2,u.y=(r[h+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ja(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qo extends je{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),a=Math.floor(a);const u=[],d=[],h=[],p=[];let v=0;const g=[],m=n/2;let f=0;S(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(p,2));function S(){const b=new I,M=new I;let T=0;const P=(e-t)/n;for(let C=0;C<=a;C++){const _=[],x=C/a,k=x*(e-t)+t;for(let F=0;F<=i;F++){const D=F/i,V=D*c+o,K=Math.sin(V),B=Math.cos(V);M.x=k*K,M.y=-x*n+m,M.z=k*B,d.push(M.x,M.y,M.z),b.set(K,P,B).normalize(),h.push(b.x,b.y,b.z),p.push(D,1-x),_.push(v++)}g.push(_)}for(let C=0;C<i;C++)for(let _=0;_<a;_++){const x=g[_][C],k=g[_+1][C],F=g[_+1][C+1],D=g[_][C+1];(t>0||_!==0)&&(u.push(x,k,D),T+=3),(e>0||_!==a-1)&&(u.push(k,F,D),T+=3)}l.addGroup(f,T,0),f+=T}function y(b){const M=v,T=new qt,P=new I;let C=0;const _=b===!0?t:e,x=b===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,m*x,0),h.push(0,x,0),p.push(.5,.5),v++;const k=v;for(let F=0;F<=i;F++){const V=F/i*c+o,K=Math.cos(V),B=Math.sin(V);P.x=_*B,P.y=m*x,P.z=_*K,d.push(P.x,P.y,P.z),h.push(0,x,0),T.x=K*.5+.5,T.y=B*.5*x+.5,p.push(T.x,T.y),v++}for(let F=0;F<i;F++){const D=M+F,V=k+F;b===!0?u.push(V,V+1,D):u.push(V+1,V,D),C+=3}l.addGroup(f,C,b===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qa extends je{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,d=t/o,h=e/c,p=[],v=[],g=[],m=[];for(let f=0;f<u;f++){const S=f*h-r;for(let y=0;y<l;y++){const b=y*d-a;v.push(b,-S,0),g.push(0,0,1),m.push(y/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<o;S++){const y=S+l*f,b=S+l*(f+1),M=S+1+l*(f+1),T=S+1+l*f;p.push(y,b,T),p.push(b,M,T)}this.setIndex(p),this.setAttribute("position",new xe(v,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.width,t.height,t.widthSegments,t.heightSegments)}}class Va extends je{constructor(t=.5,e=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],u=[];let d=t;const h=(e-t)/i,p=new I,v=new qt;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const f=a+m/n*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/e+1)/2,v.y=(p.y/e+1)/2,u.push(v.x,v.y)}d+=h}for(let g=0;g<i;g++){const m=g*(n+1);for(let f=0;f<n;f++){const S=f+m,y=S,b=S+n+1,M=S+n+2,T=S+1;o.push(y,b,T),o.push(b,M,T)}}this.setIndex(o),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class $o extends je{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const u=[],d=new I,h=new I,p=[],v=[],g=[],m=[];for(let f=0;f<=n;f++){const S=[],y=f/n;let b=0;f===0&&r===0?b=.5/e:f===n&&c===Math.PI&&(b=-.5/e);for(let M=0;M<=e;M++){const T=M/e;d.x=-t*Math.cos(i+T*a)*Math.sin(r+y*o),d.y=t*Math.cos(r+y*o),d.z=t*Math.sin(i+T*a)*Math.sin(r+y*o),v.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),m.push(T+b,1-y),S.push(l++)}u.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){const y=u[f][S+1],b=u[f][S],M=u[f+1][S],T=u[f+1][S+1];(f!==0||r>0)&&p.push(y,b,T),(f!==n-1||c<Math.PI)&&p.push(b,M,T)}this.setIndex(p),this.setAttribute("position",new xe(v,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tu extends Gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pu extends Gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ku extends fh{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Au extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Il{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ru extends Ga{constructor(t=10,e=10,n=4473924,i=8947848){n=new te(n),i=new te(i);const a=e/2,r=t/e,o=t/2,c=[],l=[];for(let h=0,p=0,v=-o;h<=e;h++,v+=r){c.push(-o,0,v,o,0,v),c.push(v,0,-o,v,0,o);const g=h===a?n:i;g.toArray(l,p),p+=3,g.toArray(l,p),p+=3,g.toArray(l,p),p+=3,g.toArray(l,p),p+=3}const u=new je;u.setAttribute("position",new xe(c,3)),u.setAttribute("color",new xe(l,3));const d=new jo({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Cu extends Fi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Dl(s,t,e,n){const i=Lu(n);switch(e){case Qc:return s*t;case th:return s*t;case eh:return s*t*2;case nh:return s*t/i.components*i.byteLength;case Wo:return s*t/i.components*i.byteLength;case ih:return s*t*2/i.components*i.byteLength;case Ko:return s*t*2/i.components*i.byteLength;case Jc:return s*t*3/i.components*i.byteLength;case xn:return s*t*4/i.components*i.byteLength;case Yo:return s*t*4/i.components*i.byteLength;case ka:case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ro:case lo:return Math.max(s,16)*Math.max(t,8)/4;case ao:case oo:return Math.max(s,8)*Math.max(t,8)/2;case co:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case go:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case yo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case La:case Po:case ko:return Math.ceil(s/4)*Math.ceil(t/4)*16;case sh:case Ao:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ro:case Co:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lu(s){switch(s){case Qn:case qc:return{byteLength:1,components:1};case Ns:case $c:case Bs:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case Ii:case Ho:case qn:return{byteLength:4,components:1};case Zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bh(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Iu(s){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const u=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,u);else{d.sort((p,v)=>p.start-v.start);let h=0;for(let p=1;p<d.length;p++){const v=d[h],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++h,d[h]=g)}d.length=h+1;for(let p=0,v=d.length;p<v;p++){const g=d[p];s.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:a,update:r}}var Du=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fu=`#ifdef USE_ALPHAHASH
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
#endif`,Uu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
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
#endif`,Hu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gu=`#ifdef USE_BATCHING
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
#endif`,Vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xu=`#ifdef USE_IRIDESCENCE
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
#endif`,ju=`#ifdef USE_BUMPMAP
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,up=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yp=`#ifdef USE_GRADIENTMAP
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
}`,Mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Lp=`struct PhysicalMaterial {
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
}`,Ip=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ef=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nf=`#ifdef USE_NORMALMAP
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
#endif`,sf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,of=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_f=`float getShadowMask() {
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
}`,xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yf=`#ifdef USE_SKINNING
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
#endif`,Mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sf=`#ifdef USE_SKINNING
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
#endif`,wf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ef=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kf=`#ifdef USE_TRANSMISSION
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
#endif`,Af=`#ifdef USE_TRANSMISSION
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Df=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ff=`uniform sampler2D t2D;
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`#include <common>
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
}`,Hf=`#if DEPTH_PACKING == 3200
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
}`,Gf=`#define DISTANCE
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
}`,Vf=`#define DISTANCE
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yf=`uniform float scale;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,jf=`#include <common>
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
}`,qf=`uniform vec3 diffuse;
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
}`,$f=`#define LAMBERT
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
}`,Zf=`#define LAMBERT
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
}`,Qf=`#define MATCAP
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
}`,Jf=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,em=`#define NORMAL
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
}`,nm=`#define PHONG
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
}`,im=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,am=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,om=`#define TOON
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
}`,lm=`uniform float size;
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,um=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Du,alphahash_pars_fragment:Fu,alphamap_fragment:Uu,alphamap_pars_fragment:Nu,alphatest_fragment:Ou,alphatest_pars_fragment:Bu,aomap_fragment:zu,aomap_pars_fragment:Hu,batching_pars_vertex:Gu,batching_vertex:Vu,begin_vertex:Wu,beginnormal_vertex:Ku,bsdfs:Yu,iridescence_fragment:Xu,bumpmap_pars_fragment:ju,clipping_planes_fragment:qu,clipping_planes_pars_fragment:$u,clipping_planes_pars_vertex:Zu,clipping_planes_vertex:Qu,color_fragment:Ju,color_pars_fragment:tp,color_pars_vertex:ep,color_vertex:np,common:ip,cube_uv_reflection_fragment:sp,defaultnormal_vertex:ap,displacementmap_pars_vertex:rp,displacementmap_vertex:op,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:dp,envmap_fragment:up,envmap_common_pars_fragment:pp,envmap_pars_fragment:fp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Tp,envmap_vertex:gp,fog_vertex:vp,fog_pars_vertex:bp,fog_fragment:_p,fog_pars_fragment:xp,gradientmap_pars_fragment:yp,lightmap_pars_fragment:Mp,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:wp,lights_pars_begin:Ep,lights_toon_fragment:Pp,lights_toon_pars_fragment:kp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Rp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Ip,lights_fragment_maps:Dp,lights_fragment_end:Fp,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:Bp,map_fragment:zp,map_pars_fragment:Hp,map_particle_fragment:Gp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Wp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:Yp,morphcolor_vertex:Xp,morphnormal_vertex:jp,morphtarget_pars_vertex:qp,morphtarget_vertex:$p,normal_fragment_begin:Zp,normal_fragment_maps:Qp,normal_pars_fragment:Jp,normal_pars_vertex:tf,normal_vertex:ef,normalmap_pars_fragment:nf,clearcoat_normal_fragment_begin:sf,clearcoat_normal_fragment_maps:af,clearcoat_pars_fragment:rf,iridescence_pars_fragment:of,opaque_fragment:lf,packing:cf,premultiplied_alpha_fragment:hf,project_vertex:df,dithering_fragment:uf,dithering_pars_fragment:pf,roughnessmap_fragment:ff,roughnessmap_pars_fragment:mf,shadowmap_pars_fragment:gf,shadowmap_pars_vertex:vf,shadowmap_vertex:bf,shadowmask_pars_fragment:_f,skinbase_vertex:xf,skinning_pars_vertex:yf,skinning_vertex:Mf,skinnormal_vertex:Sf,specularmap_fragment:wf,specularmap_pars_fragment:Ef,tonemapping_fragment:Tf,tonemapping_pars_fragment:Pf,transmission_fragment:kf,transmission_pars_fragment:Af,uv_pars_fragment:Rf,uv_pars_vertex:Cf,uv_vertex:Lf,worldpos_vertex:If,background_vert:Df,background_frag:Ff,backgroundCube_vert:Uf,backgroundCube_frag:Nf,cube_vert:Of,cube_frag:Bf,depth_vert:zf,depth_frag:Hf,distanceRGBA_vert:Gf,distanceRGBA_frag:Vf,equirect_vert:Wf,equirect_frag:Kf,linedashed_vert:Yf,linedashed_frag:Xf,meshbasic_vert:jf,meshbasic_frag:qf,meshlambert_vert:$f,meshlambert_frag:Zf,meshmatcap_vert:Qf,meshmatcap_frag:Jf,meshnormal_vert:tm,meshnormal_frag:em,meshphong_vert:nm,meshphong_frag:im,meshphysical_vert:sm,meshphysical_frag:am,meshtoon_vert:rm,meshtoon_frag:om,points_vert:lm,points_frag:cm,shadow_vert:hm,shadow_frag:dm,sprite_vert:um,sprite_frag:pm},pt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new te(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ke([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ke([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new te(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ke([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ke([pt.points,pt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ke([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ke([pt.common,pt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ke([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ke([pt.sprite,pt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ke([pt.common,pt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ke([pt.lights,pt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Fn.physical={uniforms:Ke([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const da={r:0,b:0,g:0},Si=new Ie,fm=new _e;function mm(s,t,e,n,i,a,r){const o=new te(0);let c=a===!0?0:1,l,u,d=null,h=0,p=null;function v(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?e:t).get(b)),b}function g(y){let b=!1;const M=v(y);M===null?f(o,c):M&&M.isColor&&(f(M,1),b=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,b){const M=v(b);M&&(M.isCubeTexture||M.mapping===Xa)?(u===void 0&&(u=new fe(new Vs(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:bs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Si.copy(b.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(Si)),u.material.toneMapped=oe.getTransfer(M.colorSpace)!==he,(d!==M||h!==M.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,d=M,h=M.version,p=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new fe(new qa(2,2),new Nn({name:"BackgroundMaterial",uniforms:bs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=oe.getTransfer(M.colorSpace)!==he,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,d=M,h=M.version,p=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,b){y.getRGB(da,ph(s)),n.buffers.color.setClear(da.r,da.g,da.b,b,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),c=b,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(o,c)},render:g,addToRenderList:m,dispose:S}}function gm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let a=i,r=!1;function o(x,k,F,D,V){let K=!1;const B=d(D,F,k);a!==B&&(a=B,l(a.object)),K=p(x,D,F,V),K&&v(x,D,F,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,b(x,k,F,D),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function u(x){return s.deleteVertexArray(x)}function d(x,k,F){const D=F.wireframe===!0;let V=n[x.id];V===void 0&&(V={},n[x.id]=V);let K=V[k.id];K===void 0&&(K={},V[k.id]=K);let B=K[D];return B===void 0&&(B=h(c()),K[D]=B),B}function h(x){const k=[],F=[],D=[];for(let V=0;V<e;V++)k[V]=0,F[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:D,object:x,attributes:{},index:null}}function p(x,k,F,D){const V=a.attributes,K=k.attributes;let B=0;const Y=F.getAttributes();for(const z in Y)if(Y[z].location>=0){const j=V[z];let q=K[z];if(q===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(q=x.instanceColor)),j===void 0||j.attribute!==q||q&&j.data!==q.data)return!0;B++}return a.attributesNum!==B||a.index!==D}function v(x,k,F,D){const V={},K=k.attributes;let B=0;const Y=F.getAttributes();for(const z in Y)if(Y[z].location>=0){let j=K[z];j===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(j=x.instanceColor));const q={};q.attribute=j,j&&j.data&&(q.data=j.data),V[z]=q,B++}a.attributes=V,a.attributesNum=B,a.index=D}function g(){const x=a.newAttributes;for(let k=0,F=x.length;k<F;k++)x[k]=0}function m(x){f(x,0)}function f(x,k){const F=a.newAttributes,D=a.enabledAttributes,V=a.attributeDivisors;F[x]=1,D[x]===0&&(s.enableVertexAttribArray(x),D[x]=1),V[x]!==k&&(s.vertexAttribDivisor(x,k),V[x]=k)}function S(){const x=a.newAttributes,k=a.enabledAttributes;for(let F=0,D=k.length;F<D;F++)k[F]!==x[F]&&(s.disableVertexAttribArray(F),k[F]=0)}function y(x,k,F,D,V,K,B){B===!0?s.vertexAttribIPointer(x,k,F,V,K):s.vertexAttribPointer(x,k,F,D,V,K)}function b(x,k,F,D){g();const V=D.attributes,K=F.getAttributes(),B=k.defaultAttributeValues;for(const Y in K){const z=K[Y];if(z.location>=0){let et=V[Y];if(et===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(et=x.instanceColor)),et!==void 0){const j=et.normalized,q=et.itemSize,at=t.get(et);if(at===void 0)continue;const lt=at.buffer,X=at.type,Q=at.bytesPerElement,rt=X===s.INT||X===s.UNSIGNED_INT||et.gpuType===Ho;if(et.isInterleavedBufferAttribute){const ot=et.data,_t=ot.stride,wt=et.offset;if(ot.isInstancedInterleavedBuffer){for(let Lt=0;Lt<z.locationSize;Lt++)f(z.location+Lt,ot.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Lt=0;Lt<z.locationSize;Lt++)m(z.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let Lt=0;Lt<z.locationSize;Lt++)y(z.location+Lt,q/z.locationSize,X,j,_t*Q,(wt+q/z.locationSize*Lt)*Q,rt)}else{if(et.isInstancedBufferAttribute){for(let ot=0;ot<z.locationSize;ot++)f(z.location+ot,et.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ot=0;ot<z.locationSize;ot++)m(z.location+ot);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let ot=0;ot<z.locationSize;ot++)y(z.location+ot,q/z.locationSize,X,j,q*Q,q/z.locationSize*ot*Q,rt)}}else if(B!==void 0){const j=B[Y];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(z.location,j);break;case 3:s.vertexAttrib3fv(z.location,j);break;case 4:s.vertexAttrib4fv(z.location,j);break;default:s.vertexAttrib1fv(z.location,j)}}}}S()}function M(){C();for(const x in n){const k=n[x];for(const F in k){const D=k[F];for(const V in D)u(D[V].object),delete D[V];delete k[F]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const k=n[x.id];for(const F in k){const D=k[F];for(const V in D)u(D[V].object),delete D[V];delete k[F]}delete n[x.id]}function P(x){for(const k in n){const F=n[k];if(F[x.id]===void 0)continue;const D=F[x.id];for(const V in D)u(D[V].object),delete D[V];delete F[x.id]}}function C(){_(),r=!0,a!==i&&(a=i,l(a.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:_,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function vm(s,t,e){let n;function i(l){n=l}function a(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,d){d!==0&&(s.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let v=0;v<d;v++)p+=u[v];e.update(p,n,1)}function c(l,u,d,h){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<l.length;v++)r(l[v],u[v],h[v]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g]*h[g];e.update(v,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function bm(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){return!(P!==xn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const C=P===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Qn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==qn&&!C)}function c(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:M,maxSamples:T}}function _m(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new ci,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||n!==0||i;return i=h,n=d.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){const v=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,f=s.get(d);if(!i||v===null||v.length===0||a&&!m)a?u(null):l();else{const S=a?0:n,y=S*4;let b=f.clippingState||null;c.value=b,b=u(v,h,y,p);for(let M=0;M!==y;++M)b[M]=e[M];f.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,p,v){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=c.value,v!==!0||m===null){const f=p+g*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,b=p;y!==g;++y,b+=4)r.copy(d[y]).applyMatrix4(S,o),r.normal.toArray(m,b),m[b+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function xm(s){let t=new WeakMap;function e(r,o){return o===no?r.mapping=ps:o===io&&(r.mapping=fs),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===no||o===io)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new xu(c.height);return l.fromEquirectangularTexture(s,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}const os=4,Fl=[.125,.215,.35,.446,.526,.582],Ai=20,wr=new ku,Ul=new te;let Er=null,Tr=0,Pr=0,kr=!1;const Ti=(1+Math.sqrt(5))/2,$i=1/Ti,Nl=[new I(-Ti,$i,0),new I(Ti,$i,0),new I(-$i,0,Ti),new I($i,0,Ti),new I(0,Ti,-$i),new I(0,Ti,$i),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Ol{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Er=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel(),kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Er,Tr,Pr),this._renderer.xr.enabled=kr,t.scissorTest=!1,ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Er=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel(),kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Bs,format:xn,colorSpace:vs,depthBuffer:!1},i=Bl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ym(a)),this._blurMaterial=Mm(a,t,e)}return i}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,wr)}_sceneToCubeUV(t,e,n,i){const o=new vn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Ul),u.toneMapping=fi,u.autoClear=!1;const p=new Xn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),v=new fe(new Vs,p);let g=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(Ul),g=!0);for(let f=0;f<6;f++){const S=f%3;S===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):S===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));const y=this._cubeSize;ua(i,S*y,f>2?y:0,y,y),u.setRenderTarget(i),g&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ps||t.mapping===fs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zl());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new fe(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;ua(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,wr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Nl[(i-a-1)%Nl.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new fe(this._lodPlanes[i],l),h=l.uniforms,p=this._sizeLods[n]-1,v=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ai-1),g=a/v,m=isFinite(a)?1+Math.floor(u*g):Ai;m>Ai&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);const f=[];let S=0;for(let P=0;P<Ai;++P){const C=P/g,_=Math.exp(-C*C/2);f.push(_),P===0?S+=_:P<m&&(S+=2*_)}for(let P=0;P<f.length;P++)f[P]=f[P]/S;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:y}=this;h.dTheta.value=v,h.mipInt.value=y-n;const b=this._sizeLods[i],M=3*b*(i>y-os?i-y+os:0),T=4*(this._cubeSize-b);ua(e,M,T,3*b,2*b),c.setRenderTarget(e),c.render(d,wr)}}function ym(s){const t=[],e=[],n=[];let i=s;const a=s-os+1+Fl.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let c=1/o;r>s-os?c=Fl[r-s+os-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,v=6,g=3,m=2,f=1,S=new Float32Array(g*v*p),y=new Float32Array(m*v*p),b=new Float32Array(f*v*p);for(let T=0;T<p;T++){const P=T%3*2/3-1,C=T>2?0:-1,_=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];S.set(_,g*v*T),y.set(h,m*v*T);const x=[T,T,T,T,T,T];b.set(x,f*v*T)}const M=new je;M.setAttribute("position",new Te(S,g)),M.setAttribute("uv",new Te(y,m)),M.setAttribute("faceIndex",new Te(b,f)),t.push(M),i>os&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bl(s,t,e){const n=new Di(s,t,e);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ua(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Mm(s,t,e){const n=new Float32Array(Ai),i=new I(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function zl(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Hl(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Zo(){return`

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
	`}function Sm(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===no||c===io,u=c===ps||c===fs;if(l||u){let d=t.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Ol(s)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return l&&p&&p.height>0||u&&p&&i(p)?(e===null&&(e=new Ol(s)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function i(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function wm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&is("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Em(s,t,e,n){const i={},a=new WeakMap;function r(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const v in h.attributes)t.remove(h.attributes[v]);h.removeEventListener("dispose",r),delete i[h.id];const p=a.get(h);p&&(t.remove(p),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return i[h.id]===!0||(h.addEventListener("dispose",r),i[h.id]=!0,e.memory.geometries++),h}function c(d){const h=d.attributes;for(const p in h)t.update(h[p],s.ARRAY_BUFFER)}function l(d){const h=[],p=d.index,v=d.attributes.position;let g=0;if(p!==null){const S=p.array;g=p.version;for(let y=0,b=S.length;y<b;y+=3){const M=S[y+0],T=S[y+1],P=S[y+2];h.push(M,T,T,P,P,M)}}else if(v!==void 0){const S=v.array;g=v.version;for(let y=0,b=S.length/3-1;y<b;y+=3){const M=y+0,T=y+1,P=y+2;h.push(M,T,T,P,P,M)}}else return;const m=new(rh(h)?uh:dh)(h,1);m.version=g;const f=a.get(d);f&&t.remove(f),a.set(d,m)}function u(d){const h=a.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return a.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Tm(s,t,e){let n;function i(h){n=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function c(h,p){s.drawElements(n,p,a,h*r),e.update(p,n,1)}function l(h,p,v){v!==0&&(s.drawElementsInstanced(n,p,a,h*r,v),e.update(p,n,v))}function u(h,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,h,0,v);let m=0;for(let f=0;f<v;f++)m+=p[f];e.update(m,n,1)}function d(h,p,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)l(h[f]/r,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,a,h,0,g,0,v);let f=0;for(let S=0;S<v;S++)f+=p[S]*g[S];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Pm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function km(s,t,e){const n=new WeakMap,i=new we;function a(r,o,c){const l=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let x=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var p=x;h!==void 0&&h.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;v===!0&&(b=1),g===!0&&(b=2),m===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const P=new Float32Array(M*T*4*d),C=new lh(P,M,T,d);C.type=qn,C.needsUpdate=!0;const _=b*4;for(let k=0;k<d;k++){const F=f[k],D=S[k],V=y[k],K=M*T*4*k;for(let B=0;B<F.count;B++){const Y=B*_;v===!0&&(i.fromBufferAttribute(F,B),P[K+Y+0]=i.x,P[K+Y+1]=i.y,P[K+Y+2]=i.z,P[K+Y+3]=0),g===!0&&(i.fromBufferAttribute(D,B),P[K+Y+4]=i.x,P[K+Y+5]=i.y,P[K+Y+6]=i.z,P[K+Y+7]=0),m===!0&&(i.fromBufferAttribute(V,B),P[K+Y+8]=i.x,P[K+Y+9]=i.y,P[K+Y+10]=i.z,P[K+Y+11]=V.itemSize===4?i.w:1)}}h={count:d,texture:C,size:new qt(M,T)},n.set(o,h),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let v=0;for(let m=0;m<l.length;m++)v+=l[m];const g=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:a}}function Am(s,t,e,n){let i=new WeakMap;function a(c){const l=n.render.frame,u=c.geometry,d=t.get(c,u);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return d}function r(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}const _h=new Xe,Gl=new vh(1,1),xh=new lh,yh=new su,Mh=new mh,Vl=[],Wl=[],Kl=new Float32Array(16),Yl=new Float32Array(9),Xl=new Float32Array(4);function _s(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Vl[i];if(a===void 0&&(a=new Float32Array(i),Vl[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function $a(s,t){let e=Wl[t];e===void 0&&(e=new Int32Array(t),Wl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Rm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function Lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function Im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function Dm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Xl.set(n),s.uniformMatrix2fv(this.addr,!1,Xl),Re(e,n)}}function Fm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Yl.set(n),s.uniformMatrix3fv(this.addr,!1,Yl),Re(e,n)}}function Um(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Kl.set(n),s.uniformMatrix4fv(this.addr,!1,Kl),Re(e,n)}}function Nm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function Bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function Hm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function Vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function Wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function Km(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Gl.compareFunction=ah,a=Gl):a=_h,e.setTexture2D(t||a,i)}function Ym(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||yh,i)}function Xm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Mh,i)}function jm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xh,i)}function qm(s){switch(s){case 5126:return Rm;case 35664:return Cm;case 35665:return Lm;case 35666:return Im;case 35674:return Dm;case 35675:return Fm;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return Hm;case 36294:return Gm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return jm}}function $m(s,t){s.uniform1fv(this.addr,t)}function Zm(s,t){const e=_s(t,this.size,2);s.uniform2fv(this.addr,e)}function Qm(s,t){const e=_s(t,this.size,3);s.uniform3fv(this.addr,e)}function Jm(s,t){const e=_s(t,this.size,4);s.uniform4fv(this.addr,e)}function t0(s,t){const e=_s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function e0(s,t){const e=_s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function n0(s,t){const e=_s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function i0(s,t){s.uniform1iv(this.addr,t)}function s0(s,t){s.uniform2iv(this.addr,t)}function a0(s,t){s.uniform3iv(this.addr,t)}function r0(s,t){s.uniform4iv(this.addr,t)}function o0(s,t){s.uniform1uiv(this.addr,t)}function l0(s,t){s.uniform2uiv(this.addr,t)}function c0(s,t){s.uniform3uiv(this.addr,t)}function h0(s,t){s.uniform4uiv(this.addr,t)}function d0(s,t,e){const n=this.cache,i=t.length,a=$a(e,i);Ae(n,a)||(s.uniform1iv(this.addr,a),Re(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||_h,a[r])}function u0(s,t,e){const n=this.cache,i=t.length,a=$a(e,i);Ae(n,a)||(s.uniform1iv(this.addr,a),Re(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||yh,a[r])}function p0(s,t,e){const n=this.cache,i=t.length,a=$a(e,i);Ae(n,a)||(s.uniform1iv(this.addr,a),Re(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Mh,a[r])}function f0(s,t,e){const n=this.cache,i=t.length,a=$a(e,i);Ae(n,a)||(s.uniform1iv(this.addr,a),Re(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||xh,a[r])}function m0(s){switch(s){case 5126:return $m;case 35664:return Zm;case 35665:return Qm;case 35666:return Jm;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return a0;case 35669:case 35673:return r0;case 5125:return o0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return f0}}class g0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qm(e.type)}}class v0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m0(e.type)}}class b0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const Ar=/(\w+)(\])?(\[|\.)?/g;function jl(s,t){s.seq.push(t),s.map[t.id]=t}function _0(s,t,e){const n=s.name,i=n.length;for(Ar.lastIndex=0;;){const a=Ar.exec(n),r=Ar.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===i){jl(e,l===void 0?new g0(o,s,t):new v0(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new b0(o),jl(e,d)),e=d}}}class Da{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);_0(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function ql(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const x0=37297;let y0=0;function M0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const $l=new jt;function S0(s){oe._getMatrix($l,oe.workingColorSpace,s);const t=`mat3( ${$l.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case Na:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Zl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+M0(s.getShaderSource(t),r)}else return i}function w0(s,t){const e=S0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function E0(s,t){let e;switch(t){case kd:e="Linear";break;case Ad:e="Reinhard";break;case Rd:e="Cineon";break;case Cd:e="ACESFilmic";break;case Id:e="AgX";break;case Dd:e="Neutral";break;case Ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pa=new I;function T0(){oe.getLuminanceCoefficients(pa);const s=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function k0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function A0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Is(s){return s!==""}function Ql(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const R0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Io(s){return s.replace(R0,L0)}const C0=new Map;function L0(s,t){let e=$t[t];if(e===void 0){const n=C0.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Io(e)}const I0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tc(s){return s.replace(I0,D0)}function D0(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function ec(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function F0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===od?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function U0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ps:case fs:t="ENVMAP_TYPE_CUBE";break;case Xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case fs:t="ENVMAP_MODE_REFRACTION";break}return t}function O0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Xc:t="ENVMAP_BLENDING_MULTIPLY";break;case Td:t="ENVMAP_BLENDING_MIX";break;case Pd:t="ENVMAP_BLENDING_ADD";break}return t}function B0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function z0(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=F0(e),l=U0(e),u=N0(e),d=O0(e),h=B0(e),p=P0(e),v=k0(a),g=i.createProgram();let m,f,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Is).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Is).join(`
`),f.length>0&&(f+=`
`)):(m=[ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),f=[ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?$t.tonemapping_pars_fragment:"",e.toneMapping!==fi?E0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,w0("linearToOutputTexel",e.outputColorSpace),T0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),r=Io(r),r=Ql(r,e),r=Jl(r,e),o=Io(o),o=Ql(o,e),o=Jl(o,e),r=tc(r),o=tc(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=S+m+r,b=S+f+o,M=ql(i,i.VERTEX_SHADER,y),T=ql(i,i.FRAGMENT_SHADER,b);i.attachShader(g,M),i.attachShader(g,T),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function P(k){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(g).trim(),D=i.getShaderInfoLog(M).trim(),V=i.getShaderInfoLog(T).trim();let K=!0,B=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,T);else{const Y=Zl(i,M,"vertex"),z=Zl(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+F+`
`+Y+`
`+z)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||V==="")&&(B=!1);B&&(k.diagnostics={runnable:K,programLog:F,vertexShader:{log:D,prefix:m},fragmentShader:{log:V,prefix:f}})}i.deleteShader(M),i.deleteShader(T),C=new Da(i,g),_=A0(i,g)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let _;this.getAttributes=function(){return _===void 0&&P(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(g,x0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}let H0=0;class G0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new V0(t),e.set(t,n)),n}}class V0{constructor(t){this.id=H0++,this.code=t,this.usedTimes=0}}function W0(s,t,e,n,i,a,r){const o=new ch,c=new G0,l=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures;let p=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,x,k,F,D){const V=F.fog,K=D.geometry,B=_.isMeshStandardMaterial?F.environment:null,Y=(_.isMeshStandardMaterial?e:t).get(_.envMap||B),z=Y&&Y.mapping===Xa?Y.image.height:null,et=v[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const j=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,q=j!==void 0?j.length:0;let at=0;K.morphAttributes.position!==void 0&&(at=1),K.morphAttributes.normal!==void 0&&(at=2),K.morphAttributes.color!==void 0&&(at=3);let lt,X,Q,rt;if(et){const It=Fn[et];lt=It.vertexShader,X=It.fragmentShader}else lt=_.vertexShader,X=_.fragmentShader,c.update(_),Q=c.getVertexShaderID(_),rt=c.getFragmentShaderID(_);const ot=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),wt=D.isInstancedMesh===!0,Lt=D.isBatchedMesh===!0,Wt=!!_.map,Tt=!!_.matcap,Zt=!!Y,L=!!_.aoMap,Ot=!!_.lightMap,Ct=!!_.bumpMap,Ut=!!_.normalMap,St=!!_.displacementMap,Vt=!!_.emissiveMap,Et=!!_.metalnessMap,A=!!_.roughnessMap,w=_.anisotropy>0,W=_.clearcoat>0,J=_.dispersion>0,tt=_.iridescence>0,Z=_.sheen>0,vt=_.transmission>0,ft=w&&!!_.anisotropyMap,ct=W&&!!_.clearcoatMap,Dt=W&&!!_.clearcoatNormalMap,nt=W&&!!_.clearcoatRoughnessMap,mt=tt&&!!_.iridescenceMap,yt=tt&&!!_.iridescenceThicknessMap,Pt=Z&&!!_.sheenColorMap,ht=Z&&!!_.sheenRoughnessMap,zt=!!_.specularMap,Nt=!!_.specularColorMap,ae=!!_.specularIntensityMap,N=vt&&!!_.transmissionMap,ut=vt&&!!_.thicknessMap,$=!!_.gradientMap,it=!!_.alphaMap,bt=_.alphaTest>0,gt=!!_.alphaHash,Bt=!!_.extensions;let me=fi;_.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(me=s.toneMapping);const Kt={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:lt,fragmentShader:X,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&D._colorsTexture!==null,instancing:wt,instancingColor:wt&&D.instanceColor!==null,instancingMorph:wt&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:vs,alphaToCoverage:!!_.alphaToCoverage,map:Wt,matcap:Tt,envMap:Zt,envMapMode:Zt&&Y.mapping,envMapCubeUVHeight:z,aoMap:L,lightMap:Ot,bumpMap:Ct,normalMap:Ut,displacementMap:h&&St,emissiveMap:Vt,normalMapObjectSpace:Ut&&_.normalMapType===Bd,normalMapTangentSpace:Ut&&_.normalMapType===Od,metalnessMap:Et,roughnessMap:A,anisotropy:w,anisotropyMap:ft,clearcoat:W,clearcoatMap:ct,clearcoatNormalMap:Dt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:tt,iridescenceMap:mt,iridescenceThicknessMap:yt,sheen:Z,sheenColorMap:Pt,sheenRoughnessMap:ht,specularMap:zt,specularColorMap:Nt,specularIntensityMap:ae,transmission:vt,transmissionMap:N,thicknessMap:ut,gradientMap:$,opaque:_.transparent===!1&&_.blending===cs&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:bt,alphaHash:gt,combine:_.combine,mapUv:Wt&&g(_.map.channel),aoMapUv:L&&g(_.aoMap.channel),lightMapUv:Ot&&g(_.lightMap.channel),bumpMapUv:Ct&&g(_.bumpMap.channel),normalMapUv:Ut&&g(_.normalMap.channel),displacementMapUv:St&&g(_.displacementMap.channel),emissiveMapUv:Vt&&g(_.emissiveMap.channel),metalnessMapUv:Et&&g(_.metalnessMap.channel),roughnessMapUv:A&&g(_.roughnessMap.channel),anisotropyMapUv:ft&&g(_.anisotropyMap.channel),clearcoatMapUv:ct&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ht&&g(_.sheenRoughnessMap.channel),specularMapUv:zt&&g(_.specularMap.channel),specularColorMapUv:Nt&&g(_.specularColorMap.channel),specularIntensityMapUv:ae&&g(_.specularIntensityMap.channel),transmissionMapUv:N&&g(_.transmissionMap.channel),thicknessMapUv:ut&&g(_.thicknessMap.channel),alphaMapUv:it&&g(_.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ut||w),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!K.attributes.uv&&(Wt||it),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:at,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:me,decodeVideoTexture:Wt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===he,decodeVideoTextureEmissive:Vt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===he,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Bt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&_.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function f(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const k in _.defines)x.push(k),x.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(S(x,_),y(x,_),x.push(s.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function S(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function y(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)}function b(_){const x=v[_.type];let k;if(x){const F=Fn[x];k=gu.clone(F.uniforms)}else k=_.uniforms;return k}function M(_,x){let k;for(let F=0,D=u.length;F<D;F++){const V=u[F];if(V.cacheKey===x){k=V,++k.usedTimes;break}}return k===void 0&&(k=new z0(s,x,_,a),u.push(k)),k}function T(_){if(--_.usedTimes===0){const x=u.indexOf(_);u[x]=u[u.length-1],u.pop(),_.destroy()}}function P(_){c.remove(_)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:M,releaseProgram:T,releaseShaderCache:P,programs:u,dispose:C}}function K0(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function Y0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function nc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ic(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(d,h,p,v,g,m){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},s[t]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=v,f.renderOrder=d.renderOrder,f.z=g,f.group=m),t++,f}function o(d,h,p,v,g,m){const f=r(d,h,p,v,g,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function c(d,h,p,v,g,m){const f=r(d,h,p,v,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function l(d,h){e.length>1&&e.sort(d||Y0),n.length>1&&n.sort(h||nc),i.length>1&&i.sort(h||nc)}function u(){for(let d=t,h=s.length;d<h;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:c,finish:u,sort:l}}function X0(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new ic,s.set(n,[r])):i>=a.length?(r=new ic,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function j0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new te};break;case"SpotLight":e={position:new I,direction:new I,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function q0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let $0=0;function Z0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Q0(s){const t=new j0,e=q0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,a=new _e,r=new _e;function o(l){let u=0,d=0,h=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,v=0,g=0,m=0,f=0,S=0,y=0,b=0,M=0,T=0,P=0;l.sort(Z0);for(let _=0,x=l.length;_<x;_++){const k=l[_],F=k.color,D=k.intensity,V=k.distance,K=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=F.r*D,d+=F.g*D,h+=F.b*D;else if(k.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(k.sh.coefficients[B],D);P++}else if(k.isDirectionalLight){const B=t.get(k);if(B.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Y=k.shadow,z=e.get(k);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=k.shadow.matrix,S++}n.directional[p]=B,p++}else if(k.isSpotLight){const B=t.get(k);B.position.setFromMatrixPosition(k.matrixWorld),B.color.copy(F).multiplyScalar(D),B.distance=V,B.coneCos=Math.cos(k.angle),B.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),B.decay=k.decay,n.spot[g]=B;const Y=k.shadow;if(k.map&&(n.spotLightMap[M]=k.map,M++,Y.updateMatrices(k),k.castShadow&&T++),n.spotLightMatrix[g]=Y.matrix,k.castShadow){const z=e.get(k);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=K,b++}g++}else if(k.isRectAreaLight){const B=t.get(k);B.color.copy(F).multiplyScalar(D),B.halfWidth.set(k.width*.5,0,0),B.halfHeight.set(0,k.height*.5,0),n.rectArea[m]=B,m++}else if(k.isPointLight){const B=t.get(k);if(B.color.copy(k.color).multiplyScalar(k.intensity),B.distance=k.distance,B.decay=k.decay,k.castShadow){const Y=k.shadow,z=e.get(k);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,n.pointShadow[v]=z,n.pointShadowMap[v]=K,n.pointShadowMatrix[v]=k.shadow.matrix,y++}n.point[v]=B,v++}else if(k.isHemisphereLight){const B=t.get(k);B.skyColor.copy(k.color).multiplyScalar(D),B.groundColor.copy(k.groundColor).multiplyScalar(D),n.hemi[f]=B,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==p||C.pointLength!==v||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==S||C.numPointShadows!==y||C.numSpotShadows!==b||C.numSpotMaps!==M||C.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,C.directionalLength=p,C.pointLength=v,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=S,C.numPointShadows=y,C.numSpotShadows=b,C.numSpotMaps=M,C.numLightProbes=P,n.version=$0++)}function c(l,u){let d=0,h=0,p=0,v=0,g=0;const m=u.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){const y=l[f];if(y.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),d++}else if(y.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),r.identity(),a.copy(y.matrixWorld),a.premultiply(m),r.extractRotation(a),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),v++}else if(y.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){const b=n.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function sc(s){const t=new Q0(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function a(u){e.push(u)}function r(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function J0(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new sc(s),t.set(i,[o])):a>=r.length?(o=new sc(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`;function ng(s,t,e){let n=new gh;const i=new qt,a=new qt,r=new we,o=new Tu({depthPacking:Nd}),c=new Pu,l={},u=e.maxTextureSize,d={[An]:ze,[ze]:An,[cn]:cn},h=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:tg,fragmentShader:eg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const v=new je;v.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new fe(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yc;let f=this.type;this.render=function(T,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const _=s.getRenderTarget(),x=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),F=s.state;F.setBlending(pi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=f!==Yn&&this.type===Yn,V=f===Yn&&this.type!==Yn;for(let K=0,B=T.length;K<B;K++){const Y=T[K],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const et=z.getFrameExtents();if(i.multiply(et),a.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/et.x),i.x=a.x*et.x,z.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/et.y),i.y=a.y*et.y,z.mapSize.y=a.y)),z.map===null||D===!0||V===!0){const q=this.type!==Yn?{minFilter:hn,magFilter:hn}:{};z.map!==null&&z.map.dispose(),z.map=new Di(i.x,i.y,q),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const j=z.getViewportCount();for(let q=0;q<j;q++){const at=z.getViewport(q);r.set(a.x*at.x,a.y*at.y,a.x*at.z,a.y*at.w),F.viewport(r),z.updateMatrices(Y,q),n=z.getFrustum(),b(P,C,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===Yn&&S(z,C),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(_,x,k)};function S(T,P){const C=t.update(g);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Di(i.x,i.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(P,null,C,h,g,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(P,null,C,p,g,null)}function y(T,P,C,_){let x=null;const k=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)x=k;else if(x=C.isPointLight===!0?c:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const F=x.uuid,D=P.uuid;let V=l[F];V===void 0&&(V={},l[F]=V);let K=V[D];K===void 0&&(K=x.clone(),V[D]=K,P.addEventListener("dispose",M)),x=K}if(x.visible=P.visible,x.wireframe=P.wireframe,_===Yn?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:d[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=s.properties.get(x);F.light=C}return x}function b(T,P,C,_,x){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Yn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const D=t.update(T),V=T.material;if(Array.isArray(V)){const K=D.groups;for(let B=0,Y=K.length;B<Y;B++){const z=K[B],et=V[z.materialIndex];if(et&&et.visible){const j=y(T,et,_,x);T.onBeforeShadow(s,T,P,C,D,j,z),s.renderBufferDirect(C,null,D,j,T,z),T.onAfterShadow(s,T,P,C,D,j,z)}}}else if(V.visible){const K=y(T,V,_,x);T.onBeforeShadow(s,T,P,C,D,K,null),s.renderBufferDirect(C,null,D,K,T,null),T.onAfterShadow(s,T,P,C,D,K,null)}}const F=T.children;for(let D=0,V=F.length;D<V;D++)b(F[D],P,C,_,x)}function M(T){T.target.removeEventListener("dispose",M);for(const C in l){const _=l[C],x=T.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}const ig={[qr]:$r,[Zr]:to,[Qr]:eo,[us]:Jr,[$r]:qr,[to]:Zr,[eo]:Qr,[Jr]:us};function sg(s,t){function e(){let N=!1;const ut=new we;let $=null;const it=new we(0,0,0,0);return{setMask:function(bt){$!==bt&&!N&&(s.colorMask(bt,bt,bt,bt),$=bt)},setLocked:function(bt){N=bt},setClear:function(bt,gt,Bt,me,Kt){Kt===!0&&(bt*=me,gt*=me,Bt*=me),ut.set(bt,gt,Bt,me),it.equals(ut)===!1&&(s.clearColor(bt,gt,Bt,me),it.copy(ut))},reset:function(){N=!1,$=null,it.set(-1,0,0,0)}}}function n(){let N=!1,ut=!1,$=null,it=null,bt=null;return{setReversed:function(gt){if(ut!==gt){const Bt=t.get("EXT_clip_control");ut?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const me=bt;bt=null,this.setClear(me)}ut=gt},getReversed:function(){return ut},setTest:function(gt){gt?ot(s.DEPTH_TEST):_t(s.DEPTH_TEST)},setMask:function(gt){$!==gt&&!N&&(s.depthMask(gt),$=gt)},setFunc:function(gt){if(ut&&(gt=ig[gt]),it!==gt){switch(gt){case qr:s.depthFunc(s.NEVER);break;case $r:s.depthFunc(s.ALWAYS);break;case Zr:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case Qr:s.depthFunc(s.EQUAL);break;case Jr:s.depthFunc(s.GEQUAL);break;case to:s.depthFunc(s.GREATER);break;case eo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=gt}},setLocked:function(gt){N=gt},setClear:function(gt){bt!==gt&&(ut&&(gt=1-gt),s.clearDepth(gt),bt=gt)},reset:function(){N=!1,$=null,it=null,bt=null,ut=!1}}}function i(){let N=!1,ut=null,$=null,it=null,bt=null,gt=null,Bt=null,me=null,Kt=null;return{setTest:function(It){N||(It?ot(s.STENCIL_TEST):_t(s.STENCIL_TEST))},setMask:function(It){ut!==It&&!N&&(s.stencilMask(It),ut=It)},setFunc:function(It,se,Ht){($!==It||it!==se||bt!==Ht)&&(s.stencilFunc(It,se,Ht),$=It,it=se,bt=Ht)},setOp:function(It,se,Ht){(gt!==It||Bt!==se||me!==Ht)&&(s.stencilOp(It,se,Ht),gt=It,Bt=se,me=Ht)},setLocked:function(It){N=It},setClear:function(It){Kt!==It&&(s.clearStencil(It),Kt=It)},reset:function(){N=!1,ut=null,$=null,it=null,bt=null,gt=null,Bt=null,me=null,Kt=null}}}const a=new e,r=new n,o=new i,c=new WeakMap,l=new WeakMap;let u={},d={},h=new WeakMap,p=[],v=null,g=!1,m=null,f=null,S=null,y=null,b=null,M=null,T=null,P=new te(0,0,0),C=0,_=!1,x=null,k=null,F=null,D=null,V=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Y=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=Y>=2);let et=null,j={};const q=s.getParameter(s.SCISSOR_BOX),at=s.getParameter(s.VIEWPORT),lt=new we().fromArray(q),X=new we().fromArray(at);function Q(N,ut,$,it){const bt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(N,gt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<$;Bt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(ut+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return gt}const rt={};rt[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),r.setFunc(us),Ct(!1),Ut(al),ot(s.CULL_FACE),L(pi);function ot(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function _t(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function wt(N,ut){return d[N]!==ut?(s.bindFramebuffer(N,ut),d[N]=ut,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ut),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Lt(N,ut){let $=p,it=!1;if(N){$=h.get(ut),$===void 0&&($=[],h.set(ut,$));const bt=N.textures;if($.length!==bt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Bt=bt.length;gt<Bt;gt++)$[gt]=s.COLOR_ATTACHMENT0+gt;$.length=bt.length,it=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,it=!0);it&&s.drawBuffers($)}function Wt(N){return v!==N?(s.useProgram(N),v=N,!0):!1}const Tt={[ki]:s.FUNC_ADD,[cd]:s.FUNC_SUBTRACT,[hd]:s.FUNC_REVERSE_SUBTRACT};Tt[dd]=s.MIN,Tt[ud]=s.MAX;const Zt={[pd]:s.ZERO,[fd]:s.ONE,[md]:s.SRC_COLOR,[Xr]:s.SRC_ALPHA,[yd]:s.SRC_ALPHA_SATURATE,[_d]:s.DST_COLOR,[vd]:s.DST_ALPHA,[gd]:s.ONE_MINUS_SRC_COLOR,[jr]:s.ONE_MINUS_SRC_ALPHA,[xd]:s.ONE_MINUS_DST_COLOR,[bd]:s.ONE_MINUS_DST_ALPHA,[Md]:s.CONSTANT_COLOR,[Sd]:s.ONE_MINUS_CONSTANT_COLOR,[wd]:s.CONSTANT_ALPHA,[Ed]:s.ONE_MINUS_CONSTANT_ALPHA};function L(N,ut,$,it,bt,gt,Bt,me,Kt,It){if(N===pi){g===!0&&(_t(s.BLEND),g=!1);return}if(g===!1&&(ot(s.BLEND),g=!0),N!==ld){if(N!==m||It!==_){if((f!==ki||b!==ki)&&(s.blendEquation(s.FUNC_ADD),f=ki,b=ki),It)switch(N){case cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rl:s.blendFunc(s.ONE,s.ONE);break;case ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ll:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ll:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,y=null,M=null,T=null,P.set(0,0,0),C=0,m=N,_=It}return}bt=bt||ut,gt=gt||$,Bt=Bt||it,(ut!==f||bt!==b)&&(s.blendEquationSeparate(Tt[ut],Tt[bt]),f=ut,b=bt),($!==S||it!==y||gt!==M||Bt!==T)&&(s.blendFuncSeparate(Zt[$],Zt[it],Zt[gt],Zt[Bt]),S=$,y=it,M=gt,T=Bt),(me.equals(P)===!1||Kt!==C)&&(s.blendColor(me.r,me.g,me.b,Kt),P.copy(me),C=Kt),m=N,_=!1}function Ot(N,ut){N.side===cn?_t(s.CULL_FACE):ot(s.CULL_FACE);let $=N.side===ze;ut&&($=!$),Ct($),N.blending===cs&&N.transparent===!1?L(pi):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const it=N.stencilWrite;o.setTest(it),it&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):_t(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(N){x!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),x=N)}function Ut(N){N!==ad?(ot(s.CULL_FACE),N!==k&&(N===al?s.cullFace(s.BACK):N===rd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_t(s.CULL_FACE),k=N}function St(N){N!==F&&(B&&s.lineWidth(N),F=N)}function Vt(N,ut,$){N?(ot(s.POLYGON_OFFSET_FILL),(D!==ut||V!==$)&&(s.polygonOffset(ut,$),D=ut,V=$)):_t(s.POLYGON_OFFSET_FILL)}function Et(N){N?ot(s.SCISSOR_TEST):_t(s.SCISSOR_TEST)}function A(N){N===void 0&&(N=s.TEXTURE0+K-1),et!==N&&(s.activeTexture(N),et=N)}function w(N,ut,$){$===void 0&&(et===null?$=s.TEXTURE0+K-1:$=et);let it=j[$];it===void 0&&(it={type:void 0,texture:void 0},j[$]=it),(it.type!==N||it.texture!==ut)&&(et!==$&&(s.activeTexture($),et=$),s.bindTexture(N,ut||rt[N]),it.type=N,it.texture=ut)}function W(){const N=j[et];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(N){lt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),lt.copy(N))}function ht(N){X.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),X.copy(N))}function zt(N,ut){let $=l.get(ut);$===void 0&&($=new WeakMap,l.set(ut,$));let it=$.get(N);it===void 0&&(it=s.getUniformBlockIndex(ut,N.name),$.set(N,it))}function Nt(N,ut){const it=l.get(ut).get(N);c.get(ut)!==it&&(s.uniformBlockBinding(ut,it,N.__bindingPointIndex),c.set(ut,it))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},et=null,j={},d={},h=new WeakMap,p=[],v=null,g=!1,m=null,f=null,S=null,y=null,b=null,M=null,T=null,P=new te(0,0,0),C=0,_=!1,x=null,k=null,F=null,D=null,V=null,lt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ot,disable:_t,bindFramebuffer:wt,drawBuffers:Lt,useProgram:Wt,setBlending:L,setMaterial:Ot,setFlipSided:Ct,setCullFace:Ut,setLineWidth:St,setPolygonOffset:Vt,setScissorTest:Et,activeTexture:A,bindTexture:w,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:mt,texImage3D:yt,updateUBOMapping:zt,uniformBlockBinding:Nt,texStorage2D:Dt,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:vt,compressedTexSubImage2D:ft,compressedTexSubImage3D:ct,scissor:Pt,viewport:ht,reset:ae}}function ag(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,u=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,w){return p?new OffscreenCanvas(A,w):Ba("canvas")}function g(A,w,W){let J=1;const tt=Et(A);if((tt.width>W||tt.height>W)&&(J=W/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Z=Math.floor(J*tt.width),vt=Math.floor(J*tt.height);d===void 0&&(d=v(Z,vt));const ft=w?v(Z,vt):d;return ft.width=Z,ft.height=vt,ft.getContext("2d").drawImage(A,0,0,Z,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+vt+")."),ft}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){s.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(A,w,W,J,tt=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=w;if(w===s.RED&&(W===s.FLOAT&&(Z=s.R32F),W===s.HALF_FLOAT&&(Z=s.R16F),W===s.UNSIGNED_BYTE&&(Z=s.R8)),w===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.R8UI),W===s.UNSIGNED_SHORT&&(Z=s.R16UI),W===s.UNSIGNED_INT&&(Z=s.R32UI),W===s.BYTE&&(Z=s.R8I),W===s.SHORT&&(Z=s.R16I),W===s.INT&&(Z=s.R32I)),w===s.RG&&(W===s.FLOAT&&(Z=s.RG32F),W===s.HALF_FLOAT&&(Z=s.RG16F),W===s.UNSIGNED_BYTE&&(Z=s.RG8)),w===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RG8UI),W===s.UNSIGNED_SHORT&&(Z=s.RG16UI),W===s.UNSIGNED_INT&&(Z=s.RG32UI),W===s.BYTE&&(Z=s.RG8I),W===s.SHORT&&(Z=s.RG16I),W===s.INT&&(Z=s.RG32I)),w===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),W===s.UNSIGNED_INT&&(Z=s.RGB32UI),W===s.BYTE&&(Z=s.RGB8I),W===s.SHORT&&(Z=s.RGB16I),W===s.INT&&(Z=s.RGB32I)),w===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),W===s.UNSIGNED_INT&&(Z=s.RGBA32UI),W===s.BYTE&&(Z=s.RGBA8I),W===s.SHORT&&(Z=s.RGBA16I),W===s.INT&&(Z=s.RGBA32I)),w===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),w===s.RGBA){const vt=tt?Na:oe.getTransfer(J);W===s.FLOAT&&(Z=s.RGBA32F),W===s.HALF_FLOAT&&(Z=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Z=vt===he?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function b(A,w){let W;return A?w===null||w===Ii||w===ms?W=s.DEPTH24_STENCIL8:w===qn?W=s.DEPTH32F_STENCIL8:w===Ns&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ii||w===ms?W=s.DEPTH_COMPONENT24:w===qn?W=s.DEPTH_COMPONENT32F:w===Ns&&(W=s.DEPTH_COMPONENT16),W}function M(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==hn&&A.minFilter!==_n?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function T(A){const w=A.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&u.delete(w)}function P(A){const w=A.target;w.removeEventListener("dispose",P),x(w)}function C(A){const w=n.get(A);if(w.__webglInit===void 0)return;const W=A.source,J=h.get(W);if(J){const tt=J[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&_(A),Object.keys(J).length===0&&h.delete(W)}n.remove(A)}function _(A){const w=n.get(A);s.deleteTexture(w.__webglTexture);const W=A.source,J=h.get(W);delete J[w.__cacheKey],r.memory.textures--}function x(A){const w=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let tt=0;tt<w.__webglFramebuffer[J].length;tt++)s.deleteFramebuffer(w.__webglFramebuffer[J][tt]);else s.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)s.deleteFramebuffer(w.__webglFramebuffer[J]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const W=A.textures;for(let J=0,tt=W.length;J<tt;J++){const Z=n.get(W[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),r.memory.textures--),n.remove(W[J])}n.remove(A)}let k=0;function F(){k=0}function D(){const A=k;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),k+=1,A}function V(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function K(A,w){const W=n.get(A);if(A.isVideoTexture&&St(A),A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){const J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,A,w);return}}e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+w)}function B(A,w){const W=n.get(A);if(A.version>0&&W.__version!==A.version){X(W,A,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+w)}function Y(A,w){const W=n.get(A);if(A.version>0&&W.__version!==A.version){X(W,A,w);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+w)}function z(A,w){const W=n.get(A);if(A.version>0&&W.__version!==A.version){Q(W,A,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+w)}const et={[Ua]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[so]:s.MIRRORED_REPEAT},j={[hn]:s.NEAREST,[Fd]:s.NEAREST_MIPMAP_NEAREST,[Ks]:s.NEAREST_MIPMAP_LINEAR,[_n]:s.LINEAR,[er]:s.LINEAR_MIPMAP_NEAREST,[Ci]:s.LINEAR_MIPMAP_LINEAR},q={[zd]:s.NEVER,[Yd]:s.ALWAYS,[Hd]:s.LESS,[ah]:s.LEQUAL,[Gd]:s.EQUAL,[Kd]:s.GEQUAL,[Vd]:s.GREATER,[Wd]:s.NOTEQUAL};function at(A,w){if(w.type===qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===_n||w.magFilter===er||w.magFilter===Ks||w.magFilter===Ci||w.minFilter===_n||w.minFilter===er||w.minFilter===Ks||w.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,et[w.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,et[w.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,et[w.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,j[w.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,q[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===hn||w.minFilter!==Ks&&w.minFilter!==Ci||w.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function lt(A,w){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",T));const J=w.source;let tt=h.get(J);tt===void 0&&(tt={},h.set(J,tt));const Z=V(w);if(Z!==A.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,W=!0),tt[Z].usedTimes++;const vt=tt[A.__cacheKey];vt!==void 0&&(tt[A.__cacheKey].usedTimes--,vt.usedTimes===0&&_(w)),A.__cacheKey=Z,A.__webglTexture=tt[Z].texture}return W}function X(A,w,W){let J=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=s.TEXTURE_3D);const tt=lt(A,w),Z=w.source;e.bindTexture(J,A.__webglTexture,s.TEXTURE0+W);const vt=n.get(Z);if(Z.version!==vt.__version||tt===!0){e.activeTexture(s.TEXTURE0+W);const ft=oe.getPrimaries(oe.workingColorSpace),ct=w.colorSpace===hi?null:oe.getPrimaries(w.colorSpace),Dt=w.colorSpace===hi||ft===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let nt=g(w.image,!1,i.maxTextureSize);nt=Vt(w,nt);const mt=a.convert(w.format,w.colorSpace),yt=a.convert(w.type);let Pt=y(w.internalFormat,mt,yt,w.colorSpace,w.isVideoTexture);at(J,w);let ht;const zt=w.mipmaps,Nt=w.isVideoTexture!==!0,ae=vt.__version===void 0||tt===!0,N=Z.dataReady,ut=M(w,nt);if(w.isDepthTexture)Pt=b(w.format===gs,w.type),ae&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,Pt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,Pt,nt.width,nt.height,0,mt,yt,null));else if(w.isDataTexture)if(zt.length>0){Nt&&ae&&e.texStorage2D(s.TEXTURE_2D,ut,Pt,zt[0].width,zt[0].height);for(let $=0,it=zt.length;$<it;$++)ht=zt[$],Nt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,ht.width,ht.height,mt,yt,ht.data):e.texImage2D(s.TEXTURE_2D,$,Pt,ht.width,ht.height,0,mt,yt,ht.data);w.generateMipmaps=!1}else Nt?(ae&&e.texStorage2D(s.TEXTURE_2D,ut,Pt,nt.width,nt.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,mt,yt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,Pt,nt.width,nt.height,0,mt,yt,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Nt&&ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Pt,zt[0].width,zt[0].height,nt.depth);for(let $=0,it=zt.length;$<it;$++)if(ht=zt[$],w.format!==xn)if(mt!==null)if(Nt){if(N)if(w.layerUpdates.size>0){const bt=Dl(ht.width,ht.height,w.format,w.type);for(const gt of w.layerUpdates){const Bt=ht.data.subarray(gt*bt/ht.data.BYTES_PER_ELEMENT,(gt+1)*bt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,gt,ht.width,ht.height,1,mt,Bt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,ht.width,ht.height,nt.depth,mt,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Pt,ht.width,ht.height,nt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,ht.width,ht.height,nt.depth,mt,yt,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Pt,ht.width,ht.height,nt.depth,0,mt,yt,ht.data)}else{Nt&&ae&&e.texStorage2D(s.TEXTURE_2D,ut,Pt,zt[0].width,zt[0].height);for(let $=0,it=zt.length;$<it;$++)ht=zt[$],w.format!==xn?mt!==null?Nt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,ht.width,ht.height,mt,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Pt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,ht.width,ht.height,mt,yt,ht.data):e.texImage2D(s.TEXTURE_2D,$,Pt,ht.width,ht.height,0,mt,yt,ht.data)}else if(w.isDataArrayTexture)if(Nt){if(ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Pt,nt.width,nt.height,nt.depth),N)if(w.layerUpdates.size>0){const $=Dl(nt.width,nt.height,w.format,w.type);for(const it of w.layerUpdates){const bt=nt.data.subarray(it*$/nt.data.BYTES_PER_ELEMENT,(it+1)*$/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,nt.width,nt.height,1,mt,yt,bt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,yt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,nt.width,nt.height,nt.depth,0,mt,yt,nt.data);else if(w.isData3DTexture)Nt?(ae&&e.texStorage3D(s.TEXTURE_3D,ut,Pt,nt.width,nt.height,nt.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,yt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,Pt,nt.width,nt.height,nt.depth,0,mt,yt,nt.data);else if(w.isFramebufferTexture){if(ae)if(Nt)e.texStorage2D(s.TEXTURE_2D,ut,Pt,nt.width,nt.height);else{let $=nt.width,it=nt.height;for(let bt=0;bt<ut;bt++)e.texImage2D(s.TEXTURE_2D,bt,Pt,$,it,0,mt,yt,null),$>>=1,it>>=1}}else if(zt.length>0){if(Nt&&ae){const $=Et(zt[0]);e.texStorage2D(s.TEXTURE_2D,ut,Pt,$.width,$.height)}for(let $=0,it=zt.length;$<it;$++)ht=zt[$],Nt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,mt,yt,ht):e.texImage2D(s.TEXTURE_2D,$,Pt,mt,yt,ht);w.generateMipmaps=!1}else if(Nt){if(ae){const $=Et(nt);e.texStorage2D(s.TEXTURE_2D,ut,Pt,$.width,$.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,yt,nt)}else e.texImage2D(s.TEXTURE_2D,0,Pt,mt,yt,nt);m(w)&&f(J),vt.__version=Z.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Q(A,w,W){if(w.image.length!==6)return;const J=lt(A,w),tt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+W);const Z=n.get(tt);if(tt.version!==Z.__version||J===!0){e.activeTexture(s.TEXTURE0+W);const vt=oe.getPrimaries(oe.workingColorSpace),ft=w.colorSpace===hi?null:oe.getPrimaries(w.colorSpace),ct=w.colorSpace===hi||vt===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const Dt=w.isCompressedTexture||w.image[0].isCompressedTexture,nt=w.image[0]&&w.image[0].isDataTexture,mt=[];for(let it=0;it<6;it++)!Dt&&!nt?mt[it]=g(w.image[it],!0,i.maxCubemapSize):mt[it]=nt?w.image[it].image:w.image[it],mt[it]=Vt(w,mt[it]);const yt=mt[0],Pt=a.convert(w.format,w.colorSpace),ht=a.convert(w.type),zt=y(w.internalFormat,Pt,ht,w.colorSpace),Nt=w.isVideoTexture!==!0,ae=Z.__version===void 0||J===!0,N=tt.dataReady;let ut=M(w,yt);at(s.TEXTURE_CUBE_MAP,w);let $;if(Dt){Nt&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,zt,yt.width,yt.height);for(let it=0;it<6;it++){$=mt[it].mipmaps;for(let bt=0;bt<$.length;bt++){const gt=$[bt];w.format!==xn?Pt!==null?Nt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,gt.width,gt.height,Pt,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,zt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,gt.width,gt.height,Pt,ht,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,zt,gt.width,gt.height,0,Pt,ht,gt.data)}}}else{if($=w.mipmaps,Nt&&ae){$.length>0&&ut++;const it=Et(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,zt,it.width,it.height)}for(let it=0;it<6;it++)if(nt){Nt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,mt[it].width,mt[it].height,Pt,ht,mt[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,zt,mt[it].width,mt[it].height,0,Pt,ht,mt[it].data);for(let bt=0;bt<$.length;bt++){const Bt=$[bt].image[it].image;Nt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,Bt.width,Bt.height,Pt,ht,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,zt,Bt.width,Bt.height,0,Pt,ht,Bt.data)}}else{Nt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Pt,ht,mt[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,zt,Pt,ht,mt[it]);for(let bt=0;bt<$.length;bt++){const gt=$[bt];Nt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,Pt,ht,gt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,zt,Pt,ht,gt.image[it])}}}m(w)&&f(s.TEXTURE_CUBE_MAP),Z.__version=tt.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function rt(A,w,W,J,tt,Z){const vt=a.convert(W.format,W.colorSpace),ft=a.convert(W.type),ct=y(W.internalFormat,vt,ft,W.colorSpace),Dt=n.get(w),nt=n.get(W);if(nt.__renderTarget=w,!Dt.__hasExternalTextures){const mt=Math.max(1,w.width>>Z),yt=Math.max(1,w.height>>Z);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,ct,mt,yt,w.depth,0,vt,ft,null):e.texImage2D(tt,Z,ct,mt,yt,0,vt,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),Ut(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,tt,nt.__webglTexture,0,Ct(w)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,tt,nt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(A,w,W){if(s.bindRenderbuffer(s.RENDERBUFFER,A),w.depthBuffer){const J=w.depthTexture,tt=J&&J.isDepthTexture?J.type:null,Z=b(w.stencilBuffer,tt),vt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=Ct(w);Ut(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,Z,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,Z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Z,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,A)}else{const J=w.textures;for(let tt=0;tt<J.length;tt++){const Z=J[tt],vt=a.convert(Z.format,Z.colorSpace),ft=a.convert(Z.type),ct=y(Z.internalFormat,vt,ft,Z.colorSpace),Dt=Ct(w);W&&Ut(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,ct,w.width,w.height):Ut(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt,ct,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ct,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _t(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),K(w.depthTexture,0);const tt=J.__webglTexture,Z=Ct(w);if(w.depthTexture.format===hs)Ut(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(w.depthTexture.format===gs)Ut(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function wt(A){const w=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){const J=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=J}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");_t(w.__webglFramebuffer,A)}else if(W){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=s.createRenderbuffer(),ot(w.__webglDepthbuffer[J],A,!1);else{const tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ot(w.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(A,w,W){const J=n.get(A);w!==void 0&&rt(J.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&wt(A)}function Wt(A){const w=A.texture,W=n.get(A),J=n.get(w);A.addEventListener("dispose",P);const tt=A.textures,Z=A.isWebGLCubeRenderTarget===!0,vt=tt.length>1;if(vt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=w.version,r.memory.textures++),Z){W.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[ft]=[];for(let ct=0;ct<w.mipmaps.length;ct++)W.__webglFramebuffer[ft][ct]=s.createFramebuffer()}else W.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)W.__webglFramebuffer[ft]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(vt)for(let ft=0,ct=tt.length;ft<ct;ft++){const Dt=n.get(tt[ft]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=s.createTexture(),r.memory.textures++)}if(A.samples>0&&Ut(A)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){const ct=tt[ft];W.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[ft]);const Dt=a.convert(ct.format,ct.colorSpace),nt=a.convert(ct.type),mt=y(ct.internalFormat,Dt,nt,ct.colorSpace,A.isXRRenderTarget===!0),yt=Ct(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,mt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,W.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),at(s.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let ct=0;ct<w.mipmaps.length;ct++)rt(W.__webglFramebuffer[ft][ct],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ct);else rt(W.__webglFramebuffer[ft],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(w)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ft=0,ct=tt.length;ft<ct;ft++){const Dt=tt[ft],nt=n.get(Dt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),at(s.TEXTURE_2D,Dt),rt(W.__webglFramebuffer,A,Dt,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,0),m(Dt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,J.__webglTexture),at(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let ct=0;ct<w.mipmaps.length;ct++)rt(W.__webglFramebuffer[ct],A,w,s.COLOR_ATTACHMENT0,ft,ct);else rt(W.__webglFramebuffer,A,w,s.COLOR_ATTACHMENT0,ft,0);m(w)&&f(ft),e.unbindTexture()}A.depthBuffer&&wt(A)}function Tt(A){const w=A.textures;for(let W=0,J=w.length;W<J;W++){const tt=w[W];if(m(tt)){const Z=S(A),vt=n.get(tt).__webglTexture;e.bindTexture(Z,vt),f(Z),e.unbindTexture()}}}const Zt=[],L=[];function Ot(A){if(A.samples>0){if(Ut(A)===!1){const w=A.textures,W=A.width,J=A.height;let tt=s.COLOR_BUFFER_BIT;const Z=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(A),ft=w.length>1;if(ft)for(let ct=0;ct<w.length;ct++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let ct=0;ct<w.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ct]);const Dt=n.get(w[ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Dt,0)}s.blitFramebuffer(0,0,W,J,0,0,W,J,tt,s.NEAREST),c===!0&&(Zt.length=0,L.length=0,Zt.push(s.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Zt.push(Z),L.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let ct=0;ct<w.length;ct++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ct]);const Dt=n.get(w[ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,Dt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const w=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ct(A){return Math.min(i.maxSamples,A.samples)}function Ut(A){const w=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function St(A){const w=r.render.frame;u.get(A)!==w&&(u.set(A,w),A.update())}function Vt(A,w){const W=A.colorSpace,J=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==vs&&W!==hi&&(oe.getTransfer(W)===he?(J!==xn||tt!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Et(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=Lt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Ut}function rg(s,t){function e(n,i=hi){let a;const r=oe.getTransfer(i);if(n===Qn)return s.UNSIGNED_BYTE;if(n===Go)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return s.BYTE;if(n===$c)return s.SHORT;if(n===Ns)return s.UNSIGNED_SHORT;if(n===Ho)return s.INT;if(n===Ii)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===Bs)return s.HALF_FLOAT;if(n===Qc)return s.ALPHA;if(n===Jc)return s.RGB;if(n===xn)return s.RGBA;if(n===th)return s.LUMINANCE;if(n===eh)return s.LUMINANCE_ALPHA;if(n===hs)return s.DEPTH_COMPONENT;if(n===gs)return s.DEPTH_STENCIL;if(n===nh)return s.RED;if(n===Wo)return s.RED_INTEGER;if(n===ih)return s.RG;if(n===Ko)return s.RG_INTEGER;if(n===Yo)return s.RGBA_INTEGER;if(n===ka||n===Aa||n===Ra||n===Ca)if(r===he)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ka)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ka)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===ro||n===oo||n===lo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ao)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===ho||n===uo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===co||n===ho)return r===he?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===uo)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===po||n===fo||n===mo||n===go||n===vo||n===bo||n===_o||n===xo||n===yo||n===Mo||n===So||n===wo||n===Eo||n===To)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===po)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mo)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===go)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vo)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===La||n===Po||n===ko)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===La)return r===he?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ko)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===Ao||n===Ro||n===Co)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===La)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const og={type:"move"};class Rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,v=.005;l.inputState.pinching&&h>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(og)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cg=`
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

}`;class hg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Xe,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Nn({vertexShader:lg,fragmentShader:cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new qa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dg extends Fi{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,v=null;const g=new hg,m=e.getContextAttributes();let f=null,S=null;const y=[],b=[],M=new qt;let T=null;const P=new vn;P.viewport=new we;const C=new vn;C.viewport=new we;const _=[P,C],x=new Au;let k=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=y[X];return Q===void 0&&(Q=new Rr,y[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=y[X];return Q===void 0&&(Q=new Rr,y[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=y[X];return Q===void 0&&(Q=new Rr,y[X]=Q),Q.getHandSpace()};function D(X){const Q=b.indexOf(X.inputSource);if(Q===-1)return;const rt=y[Q];rt!==void 0&&(rt.update(X.inputSource,X.frame,l||r),rt.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",K);for(let X=0;X<y.length;X++){const Q=b[X];Q!==null&&(b[X]=null,y[X].disconnect(Q))}k=null,F=null,g.reset(),t.setRenderTarget(f),p=null,h=null,d=null,i=null,S=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",V),i.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(M),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let rt=null,ot=null,_t=null;m.depth&&(_t=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?gs:hs,ot=m.stencil?ms:Ii);const wt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:a};d=new XRWebGLBinding(i,e),h=d.createProjectionLayer(wt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Di(h.textureWidth,h.textureHeight,{format:xn,type:Qn,depthTexture:new vh(h.textureWidth,h.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Di(p.framebufferWidth,p.framebufferHeight,{format:xn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(o),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(X){for(let Q=0;Q<X.removed.length;Q++){const rt=X.removed[Q],ot=b.indexOf(rt);ot>=0&&(b[ot]=null,y[ot].disconnect(rt))}for(let Q=0;Q<X.added.length;Q++){const rt=X.added[Q];let ot=b.indexOf(rt);if(ot===-1){for(let wt=0;wt<y.length;wt++)if(wt>=b.length){b.push(rt),ot=wt;break}else if(b[wt]===null){b[wt]=rt,ot=wt;break}if(ot===-1)break}const _t=y[ot];_t&&_t.connect(rt)}}const B=new I,Y=new I;function z(X,Q,rt){B.setFromMatrixPosition(Q.matrixWorld),Y.setFromMatrixPosition(rt.matrixWorld);const ot=B.distanceTo(Y),_t=Q.projectionMatrix.elements,wt=rt.projectionMatrix.elements,Lt=_t[14]/(_t[10]-1),Wt=_t[14]/(_t[10]+1),Tt=(_t[9]+1)/_t[5],Zt=(_t[9]-1)/_t[5],L=(_t[8]-1)/_t[0],Ot=(wt[8]+1)/wt[0],Ct=Lt*L,Ut=Lt*Ot,St=ot/(-L+Ot),Vt=St*-L;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Vt),X.translateZ(St),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),_t[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Et=Lt+St,A=Wt+St,w=Ct-Vt,W=Ut+(ot-Vt),J=Tt*Wt/A*Et,tt=Zt*Wt/A*Et;X.projectionMatrix.makePerspective(w,W,J,tt,Et,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function et(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let Q=X.near,rt=X.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(rt=g.depthFar)),x.near=C.near=P.near=Q,x.far=C.far=P.far=rt,(k!==x.near||F!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),k=x.near,F=x.far),P.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,x.layers.mask=P.layers.mask|C.layers.mask;const ot=X.parent,_t=x.cameras;et(x,ot);for(let wt=0;wt<_t.length;wt++)et(_t[wt],ot);_t.length===2?z(x,P,C):x.projectionMatrix.copy(P.projectionMatrix),j(X,x,ot)};function j(X,Q,rt){rt===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(rt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Lo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let q=null;function at(X,Q){if(u=Q.getViewerPose(l||r),v=Q,u!==null){const rt=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let ot=!1;rt.length!==x.cameras.length&&(x.cameras.length=0,ot=!0);for(let wt=0;wt<rt.length;wt++){const Lt=rt[wt];let Wt=null;if(p!==null)Wt=p.getViewport(Lt);else{const Zt=d.getViewSubImage(h,Lt);Wt=Zt.viewport,wt===0&&(t.setRenderTargetTextures(S,Zt.colorTexture,h.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(S))}let Tt=_[wt];Tt===void 0&&(Tt=new vn,Tt.layers.enable(wt),Tt.viewport=new we,_[wt]=Tt),Tt.matrix.fromArray(Lt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Lt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),wt===0&&(x.matrix.copy(Tt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ot===!0&&x.cameras.push(Tt)}const _t=i.enabledFeatures;if(_t&&_t.includes("depth-sensing")){const wt=d.getDepthInformation(rt[0]);wt&&wt.isValid&&wt.texture&&g.init(t,wt,i.renderState)}}for(let rt=0;rt<y.length;rt++){const ot=b[rt],_t=y[rt];ot!==null&&_t!==void 0&&_t.update(ot,Q,l||r)}q&&q(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),v=null}const lt=new bh;lt.setAnimationLoop(at),this.setAnimationLoop=function(X){q=X},this.dispose=function(){}}}const wi=new Ie,ug=new _e;function pg(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ph(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,S,y,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),d(m,f)):f.isMeshPhongMaterial?(a(m,f),u(m,f)):f.isMeshStandardMaterial?(a(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(a(m,f),v(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),g(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,S,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ze&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ze&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const S=t.get(f),y=S.envMap,b=S.envMapRotation;y&&(m.envMap.value=y,wi.copy(b),wi.x*=-1,wi.y*=-1,wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(wi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,S,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ze&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const S=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fg(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const b=y.program;n.uniformBlockBinding(S,b)}function l(S,y){let b=i[S.id];b===void 0&&(v(S),b=u(S),i[S.id]=b,S.addEventListener("dispose",m));const M=y.program;n.updateUBOMapping(S,M);const T=t.render.frame;a[S.id]!==T&&(h(S),a[S.id]=T)}function u(S){const y=d();S.__bindingPointIndex=y;const b=s.createBuffer(),M=S.__size,T=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,b),b}function d(){for(let S=0;S<o;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const y=i[S.id],b=S.uniforms,M=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,P=b.length;T<P;T++){const C=Array.isArray(b[T])?b[T]:[b[T]];for(let _=0,x=C.length;_<x;_++){const k=C[_];if(p(k,T,_,M)===!0){const F=k.__offset,D=Array.isArray(k.value)?k.value:[k.value];let V=0;for(let K=0;K<D.length;K++){const B=D[K],Y=g(B);typeof B=="number"||typeof B=="boolean"?(k.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,F+V,k.__data)):B.isMatrix3?(k.__data[0]=B.elements[0],k.__data[1]=B.elements[1],k.__data[2]=B.elements[2],k.__data[3]=0,k.__data[4]=B.elements[3],k.__data[5]=B.elements[4],k.__data[6]=B.elements[5],k.__data[7]=0,k.__data[8]=B.elements[6],k.__data[9]=B.elements[7],k.__data[10]=B.elements[8],k.__data[11]=0):(B.toArray(k.__data,V),V+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(S,y,b,M){const T=S.value,P=y+"_"+b;if(M[P]===void 0)return typeof T=="number"||typeof T=="boolean"?M[P]=T:M[P]=T.clone(),!0;{const C=M[P];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return M[P]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function v(S){const y=S.uniforms;let b=0;const M=16;for(let P=0,C=y.length;P<C;P++){const _=Array.isArray(y[P])?y[P]:[y[P]];for(let x=0,k=_.length;x<k;x++){const F=_[x],D=Array.isArray(F.value)?F.value:[F.value];for(let V=0,K=D.length;V<K;V++){const B=D[V],Y=g(B),z=b%M,et=z%Y.boundary,j=z+et;b+=et,j!==0&&M-j<Y.storage&&(b+=M-j),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=Y.storage}}}const T=b%M;return T>0&&(b+=M-T),S.__size=b,S.__cache={},this}function g(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const b=r.indexOf(y.__bindingPointIndex);r.splice(b,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete a[y.id]}function f(){for(const S in i)s.deleteBuffer(i[S]);r=[],i={},a={}}return{bind:c,update:l,dispose:f}}class mg{constructor(t={}){const{canvas:e=qd(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=fi,this.toneMappingExposure=1;const b=this;let M=!1,T=0,P=0,C=null,_=-1,x=null;const k=new we,F=new we;let D=null;const V=new te(0);let K=0,B=e.width,Y=e.height,z=1,et=null,j=null;const q=new we(0,0,B,Y),at=new we(0,0,B,Y);let lt=!1;const X=new gh;let Q=!1,rt=!1;this.transmissionResolutionScale=1;const ot=new _e,_t=new _e,wt=new I,Lt=new we,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function Zt(){return C===null?z:1}let L=n;function Ot(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zo}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),L===null){const O="webgl2";if(L=Ot(O,E),L===null)throw Ot(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ct,Ut,St,Vt,Et,A,w,W,J,tt,Z,vt,ft,ct,Dt,nt,mt,yt,Pt,ht,zt,Nt,ae,N;function ut(){Ct=new wm(L),Ct.init(),Nt=new rg(L,Ct),Ut=new bm(L,Ct,t,Nt),St=new sg(L,Ct),Ut.reverseDepthBuffer&&h&&St.buffers.depth.setReversed(!0),Vt=new Pm(L),Et=new K0,A=new ag(L,Ct,St,Et,Ut,Nt,Vt),w=new xm(b),W=new Sm(b),J=new Iu(L),ae=new gm(L,J),tt=new Em(L,J,Vt,ae),Z=new Am(L,tt,J,Vt),Pt=new km(L,Ut,A),nt=new _m(Et),vt=new W0(b,w,W,Ct,Ut,ae,nt),ft=new pg(b,Et),ct=new X0,Dt=new J0(Ct),yt=new mm(b,w,W,St,Z,p,c),mt=new ng(b,Z,Ut),N=new fg(L,Vt,Ut,St),ht=new vm(L,Ct,Vt),zt=new Tm(L,Ct,Vt),Vt.programs=vt.programs,b.capabilities=Ut,b.extensions=Ct,b.properties=Et,b.renderLists=ct,b.shadowMap=mt,b.state=St,b.info=Vt}ut();const $=new dg(b,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=Ct.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ct.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(B,Y,!1))},this.getSize=function(E){return E.set(B,Y)},this.setSize=function(E,O,H=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,Y=O,e.width=Math.floor(E*z),e.height=Math.floor(O*z),H===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(B*z,Y*z).floor()},this.setDrawingBufferSize=function(E,O,H){B=E,Y=O,z=H,e.width=Math.floor(E*H),e.height=Math.floor(O*H),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(q)},this.setViewport=function(E,O,H,G){E.isVector4?q.set(E.x,E.y,E.z,E.w):q.set(E,O,H,G),St.viewport(k.copy(q).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(at)},this.setScissor=function(E,O,H,G){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,O,H,G),St.scissor(F.copy(at).multiplyScalar(z).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(E){St.setScissorTest(lt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){j=E},this.getClearColor=function(E){return E.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(E=!0,O=!0,H=!0){let G=0;if(E){let U=!1;if(C!==null){const st=C.texture.format;U=st===Yo||st===Ko||st===Wo}if(U){const st=C.texture.type,dt=st===Qn||st===Ii||st===Ns||st===ms||st===Go||st===Vo,xt=yt.getClearColor(),Mt=yt.getClearAlpha(),At=xt.r,Rt=xt.g,kt=xt.b;dt?(v[0]=At,v[1]=Rt,v[2]=kt,v[3]=Mt,L.clearBufferuiv(L.COLOR,0,v)):(g[0]=At,g[1]=Rt,g[2]=kt,g[3]=Mt,L.clearBufferiv(L.COLOR,0,g))}else G|=L.COLOR_BUFFER_BIT}O&&(G|=L.DEPTH_BUFFER_BIT),H&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),yt.dispose(),ct.dispose(),Dt.dispose(),Et.dispose(),w.dispose(),W.dispose(),Z.dispose(),ae.dispose(),N.dispose(),vt.dispose(),$.dispose(),$.removeEventListener("sessionstart",De),$.removeEventListener("sessionend",He),le.stop()};function it(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const E=Vt.autoReset,O=mt.enabled,H=mt.autoUpdate,G=mt.needsUpdate,U=mt.type;ut(),Vt.autoReset=E,mt.enabled=O,mt.autoUpdate=H,mt.needsUpdate=G,mt.type=U}function gt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Bt(E){const O=E.target;O.removeEventListener("dispose",Bt),me(O)}function me(E){Kt(E),Et.remove(E)}function Kt(E){const O=Et.get(E).programs;O!==void 0&&(O.forEach(function(H){vt.releaseProgram(H)}),E.isShaderMaterial&&vt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,H,G,U,st){O===null&&(O=Wt);const dt=U.isMesh&&U.matrixWorld.determinant()<0,xt=yn(E,O,H,G,U);St.setMaterial(G,dt);let Mt=H.index,At=1;if(G.wireframe===!0){if(Mt=tt.getWireframeAttribute(H),Mt===void 0)return;At=2}const Rt=H.drawRange,kt=H.attributes.position;let Gt=Rt.start*At,Yt=(Rt.start+Rt.count)*At;st!==null&&(Gt=Math.max(Gt,st.start*At),Yt=Math.min(Yt,(st.start+st.count)*At)),Mt!==null?(Gt=Math.max(Gt,0),Yt=Math.min(Yt,Mt.count)):kt!=null&&(Gt=Math.max(Gt,0),Yt=Math.min(Yt,kt.count));const ce=Yt-Gt;if(ce<0||ce===1/0)return;ae.setup(U,G,xt,H,Mt);let ue,ne=ht;if(Mt!==null&&(ue=J.get(Mt),ne=zt,ne.setIndex(ue)),U.isMesh)G.wireframe===!0?(St.setLineWidth(G.wireframeLinewidth*Zt()),ne.setMode(L.LINES)):ne.setMode(L.TRIANGLES);else if(U.isLine){let Ft=G.linewidth;Ft===void 0&&(Ft=1),St.setLineWidth(Ft*Zt()),U.isLineSegments?ne.setMode(L.LINES):U.isLineLoop?ne.setMode(L.LINE_LOOP):ne.setMode(L.LINE_STRIP)}else U.isPoints?ne.setMode(L.POINTS):U.isSprite&&ne.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ne.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))ne.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ft=U._multiDrawStarts,Me=U._multiDrawCounts,Xt=U._multiDrawCount,Se=Mt?J.get(Mt).bytesPerElement:1,Mn=Et.get(G).currentProgram.getUniforms();for(let nn=0;nn<Xt;nn++)Mn.setValue(L,"_gl_DrawID",nn),ne.render(Ft[nn]/Se,Me[nn])}else if(U.isInstancedMesh)ne.renderInstances(Gt,ce,U.count);else if(H.isInstancedBufferGeometry){const Ft=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Me=Math.min(H.instanceCount,Ft);ne.renderInstances(Gt,ce,Me)}else ne.render(Gt,ce)};function It(E,O,H){E.transparent===!0&&E.side===cn&&E.forceSinglePass===!1?(E.side=ze,E.needsUpdate=!0,ye(E,O,H),E.side=An,E.needsUpdate=!0,ye(E,O,H),E.side=cn):ye(E,O,H)}this.compile=function(E,O,H=null){H===null&&(H=E),f=Dt.get(H),f.init(O),y.push(f),H.traverseVisible(function(U){U.isLight&&U.layers.test(O.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),E!==H&&E.traverseVisible(function(U){U.isLight&&U.layers.test(O.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const G=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const st=U.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){const xt=st[dt];It(xt,H,U),G.add(xt)}else It(st,H,U),G.add(st)}),y.pop(),f=null,G},this.compileAsync=function(E,O,H=null){const G=this.compile(E,O,H);return new Promise(U=>{function st(){if(G.forEach(function(dt){Et.get(dt).currentProgram.isReady()&&G.delete(dt)}),G.size===0){U(E);return}setTimeout(st,10)}Ct.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let se=null;function Ht(E){se&&se(E)}function De(){le.stop()}function He(){le.start()}const le=new bh;le.setAnimationLoop(Ht),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(E){se=E,$.setAnimationLoop(E),E===null?le.stop():le.start()},$.addEventListener("sessionstart",De),$.addEventListener("sessionend",He),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,O,C),f=Dt.get(E,y.length),f.init(O),y.push(f),_t.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X.setFromProjectionMatrix(_t),rt=this.localClippingEnabled,Q=nt.init(this.clippingPlanes,rt),m=ct.get(E,S.length),m.init(),S.push(m),$.enabled===!0&&$.isPresenting===!0){const st=b.xr.getDepthSensingMesh();st!==null&&en(st,O,-1/0,b.sortObjects)}en(E,O,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(et,j),Tt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Tt&&yt.addToRenderList(m,E),this.info.render.frame++,Q===!0&&nt.beginShadows();const H=f.state.shadowsArray;mt.render(H,E,O),Q===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,U=m.transmissive;if(f.setupLights(),O.isArrayCamera){const st=O.cameras;if(U.length>0)for(let dt=0,xt=st.length;dt<xt;dt++){const Mt=st[dt];Fe(G,U,E,Mt)}Tt&&yt.render(E);for(let dt=0,xt=st.length;dt<xt;dt++){const Mt=st[dt];be(m,E,Mt,Mt.viewport)}}else U.length>0&&Fe(G,U,E,O),Tt&&yt.render(E),be(m,E,O);C!==null&&P===0&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(b,E,O),ae.resetDefaultState(),_=-1,x=null,y.pop(),y.length>0?(f=y[y.length-1],Q===!0&&nt.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function en(E,O,H,G){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){G&&Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_t);const dt=Z.update(E),xt=E.material;xt.visible&&m.push(E,dt,xt,H,Lt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){const dt=Z.update(E),xt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Lt.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Lt.copy(dt.boundingSphere.center)),Lt.applyMatrix4(E.matrixWorld).applyMatrix4(_t)),Array.isArray(xt)){const Mt=dt.groups;for(let At=0,Rt=Mt.length;At<Rt;At++){const kt=Mt[At],Gt=xt[kt.materialIndex];Gt&&Gt.visible&&m.push(E,dt,Gt,H,Lt.z,kt)}}else xt.visible&&m.push(E,dt,xt,H,Lt.z,null)}}const st=E.children;for(let dt=0,xt=st.length;dt<xt;dt++)en(st[dt],O,H,G)}function be(E,O,H,G){const U=E.opaque,st=E.transmissive,dt=E.transparent;f.setupLightsView(H),Q===!0&&nt.setGlobalState(b.clippingPlanes,H),G&&St.viewport(k.copy(G)),U.length>0&&pe(U,O,H),st.length>0&&pe(st,O,H),dt.length>0&&pe(dt,O,H),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Fe(E,O,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new Di(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?Bs:Qn,minFilter:Ci,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const st=f.state.transmissionRenderTarget[G.id],dt=G.viewport||k;st.setSize(dt.z*b.transmissionResolutionScale,dt.w*b.transmissionResolutionScale);const xt=b.getRenderTarget();b.setRenderTarget(st),b.getClearColor(V),K=b.getClearAlpha(),K<1&&b.setClearColor(16777215,.5),b.clear(),Tt&&yt.render(H);const Mt=b.toneMapping;b.toneMapping=fi;const At=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),Q===!0&&nt.setGlobalState(b.clippingPlanes,G),pe(E,H,G),A.updateMultisampleRenderTarget(st),A.updateRenderTargetMipmap(st),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let kt=0,Gt=O.length;kt<Gt;kt++){const Yt=O[kt],ce=Yt.object,ue=Yt.geometry,ne=Yt.material,Ft=Yt.group;if(ne.side===cn&&ce.layers.test(G.layers)){const Me=ne.side;ne.side=ze,ne.needsUpdate=!0,qe(ce,H,G,ue,ne,Ft),ne.side=Me,ne.needsUpdate=!0,Rt=!0}}Rt===!0&&(A.updateMultisampleRenderTarget(st),A.updateRenderTargetMipmap(st))}b.setRenderTarget(xt),b.setClearColor(V,K),At!==void 0&&(G.viewport=At),b.toneMapping=Mt}function pe(E,O,H){const G=O.isScene===!0?O.overrideMaterial:null;for(let U=0,st=E.length;U<st;U++){const dt=E[U],xt=dt.object,Mt=dt.geometry,At=G===null?dt.material:G,Rt=dt.group;xt.layers.test(H.layers)&&qe(xt,O,H,Mt,At,Rt)}}function qe(E,O,H,G,U,st){E.onBeforeRender(b,O,H,G,U,st),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(b,O,H,G,E,st),U.transparent===!0&&U.side===cn&&U.forceSinglePass===!1?(U.side=ze,U.needsUpdate=!0,b.renderBufferDirect(H,O,G,U,E,st),U.side=An,U.needsUpdate=!0,b.renderBufferDirect(H,O,G,U,E,st),U.side=cn):b.renderBufferDirect(H,O,G,U,E,st),E.onAfterRender(b,O,H,G,U,st)}function ye(E,O,H){O.isScene!==!0&&(O=Wt);const G=Et.get(E),U=f.state.lights,st=f.state.shadowsArray,dt=U.state.version,xt=vt.getParameters(E,U.state,st,O,H),Mt=vt.getProgramCacheKey(xt);let At=G.programs;G.environment=E.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(E.isMeshStandardMaterial?W:w).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,At===void 0&&(E.addEventListener("dispose",Bt),At=new Map,G.programs=At);let Rt=At.get(Mt);if(Rt!==void 0){if(G.currentProgram===Rt&&G.lightsStateVersion===dt)return Rn(E,xt),Rt}else xt.uniforms=vt.getUniforms(E),E.onBeforeCompile(xt,b),Rt=vt.acquireProgram(xt,Mt),At.set(Mt,Rt),G.uniforms=xt.uniforms;const kt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=nt.uniform),Rn(E,xt),G.needsLights=Cn(E),G.lightsStateVersion=dt,G.needsLights&&(kt.ambientLightColor.value=U.state.ambient,kt.lightProbe.value=U.state.probe,kt.directionalLights.value=U.state.directional,kt.directionalLightShadows.value=U.state.directionalShadow,kt.spotLights.value=U.state.spot,kt.spotLightShadows.value=U.state.spotShadow,kt.rectAreaLights.value=U.state.rectArea,kt.ltc_1.value=U.state.rectAreaLTC1,kt.ltc_2.value=U.state.rectAreaLTC2,kt.pointLights.value=U.state.point,kt.pointLightShadows.value=U.state.pointShadow,kt.hemisphereLights.value=U.state.hemi,kt.directionalShadowMap.value=U.state.directionalShadowMap,kt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,kt.spotShadowMap.value=U.state.spotShadowMap,kt.spotLightMatrix.value=U.state.spotLightMatrix,kt.spotLightMap.value=U.state.spotLightMap,kt.pointShadowMap.value=U.state.pointShadowMap,kt.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=Rt,G.uniformsList=null,Rt}function Jn(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Da.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Rn(E,O){const H=Et.get(E);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function yn(E,O,H,G,U){O.isScene!==!0&&(O=Wt),A.resetTextureUnits();const st=O.fog,dt=G.isMeshStandardMaterial?O.environment:null,xt=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:vs,Mt=(G.isMeshStandardMaterial?W:w).get(G.envMap||dt),At=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Rt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),kt=!!H.morphAttributes.position,Gt=!!H.morphAttributes.normal,Yt=!!H.morphAttributes.color;let ce=fi;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ce=b.toneMapping);const ue=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ne=ue!==void 0?ue.length:0,Ft=Et.get(G),Me=f.state.lights;if(Q===!0&&(rt===!0||E!==x)){const Ve=E===x&&G.id===_;nt.setState(G,E,Ve)}let Xt=!1;G.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Me.state.version||Ft.outputColorSpace!==xt||U.isBatchedMesh&&Ft.batching===!1||!U.isBatchedMesh&&Ft.batching===!0||U.isBatchedMesh&&Ft.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ft.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ft.instancing===!1||!U.isInstancedMesh&&Ft.instancing===!0||U.isSkinnedMesh&&Ft.skinning===!1||!U.isSkinnedMesh&&Ft.skinning===!0||U.isInstancedMesh&&Ft.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ft.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ft.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ft.instancingMorph===!1&&U.morphTexture!==null||Ft.envMap!==Mt||G.fog===!0&&Ft.fog!==st||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==nt.numPlanes||Ft.numIntersection!==nt.numIntersection)||Ft.vertexAlphas!==At||Ft.vertexTangents!==Rt||Ft.morphTargets!==kt||Ft.morphNormals!==Gt||Ft.morphColors!==Yt||Ft.toneMapping!==ce||Ft.morphTargetsCount!==ne)&&(Xt=!0):(Xt=!0,Ft.__version=G.version);let Se=Ft.currentProgram;Xt===!0&&(Se=ye(G,O,U));let Mn=!1,nn=!1,xs=!1;const ve=Se.getUniforms(),dn=Ft.uniforms;if(St.useProgram(Se.program)&&(Mn=!0,nn=!0,xs=!0),G.id!==_&&(_=G.id,nn=!0),Mn||x!==E){St.buffers.depth.getReversed()?(ot.copy(E.projectionMatrix),Zd(ot),Qd(ot),ve.setValue(L,"projectionMatrix",ot)):ve.setValue(L,"projectionMatrix",E.projectionMatrix),ve.setValue(L,"viewMatrix",E.matrixWorldInverse);const $e=ve.map.cameraPosition;$e!==void 0&&$e.setValue(L,wt.setFromMatrixPosition(E.matrixWorld)),Ut.logarithmicDepthBuffer&&ve.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ve.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,nn=!0,xs=!0)}if(U.isSkinnedMesh){ve.setOptional(L,U,"bindMatrix"),ve.setOptional(L,U,"bindMatrixInverse");const Ve=U.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ve.setValue(L,"boneTexture",Ve.boneTexture,A))}U.isBatchedMesh&&(ve.setOptional(L,U,"batchingTexture"),ve.setValue(L,"batchingTexture",U._matricesTexture,A),ve.setOptional(L,U,"batchingIdTexture"),ve.setValue(L,"batchingIdTexture",U._indirectTexture,A),ve.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&ve.setValue(L,"batchingColorTexture",U._colorsTexture,A));const un=H.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Pt.update(U,H,Se),(nn||Ft.receiveShadow!==U.receiveShadow)&&(Ft.receiveShadow=U.receiveShadow,ve.setValue(L,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(dn.envMap.value=Mt,dn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(dn.envMapIntensity.value=O.environmentIntensity),nn&&(ve.setValue(L,"toneMappingExposure",b.toneMappingExposure),Ft.needsLights&&vi(dn,xs),st&&G.fog===!0&&ft.refreshFogUniforms(dn,st),ft.refreshMaterialUniforms(dn,G,z,Y,f.state.transmissionRenderTarget[E.id]),Da.upload(L,Jn(Ft),dn,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Da.upload(L,Jn(Ft),dn,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ve.setValue(L,"center",U.center),ve.setValue(L,"modelViewMatrix",U.modelViewMatrix),ve.setValue(L,"normalMatrix",U.normalMatrix),ve.setValue(L,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ve=G.uniformsGroups;for(let $e=0,Qa=Ve.length;$e<Qa;$e++){const bi=Ve[$e];N.update(bi,Se),N.bind(bi,Se)}}return Se}function vi(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Cn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,O,H){Et.get(E.texture).__webglTexture=O,Et.get(E.depthTexture).__webglTexture=H;const G=Et.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const H=Et.get(E);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0};const Ge=L.createFramebuffer();this.setRenderTarget=function(E,O=0,H=0){C=E,T=O,P=H;let G=!0,U=null,st=!1,dt=!1;if(E){const Mt=Et.get(E);if(Mt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(Mt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Mt.__hasExternalTextures)A.rebindTextures(E,Et.get(E.texture).__webglTexture,Et.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const kt=E.depthTexture;if(Mt.__boundDepthTexture!==kt){if(kt!==null&&Et.has(kt)&&(E.width!==kt.image.width||E.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(dt=!0);const Rt=Et.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Rt[O])?U=Rt[O][H]:U=Rt[O],st=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?U=Et.get(E).__webglMultisampledFramebuffer:Array.isArray(Rt)?U=Rt[H]:U=Rt,k.copy(E.viewport),F.copy(E.scissor),D=E.scissorTest}else k.copy(q).multiplyScalar(z).floor(),F.copy(at).multiplyScalar(z).floor(),D=lt;if(H!==0&&(U=Ge),St.bindFramebuffer(L.FRAMEBUFFER,U)&&G&&St.drawBuffers(E,U),St.viewport(k),St.scissor(F),St.setScissorTest(D),st){const Mt=Et.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,H)}else if(dt){const Mt=Et.get(E.texture),At=O;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.__webglTexture,H,At)}else if(E!==null&&H!==0){const Mt=Et.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mt.__webglTexture,H)}_=-1},this.readRenderTargetPixels=function(E,O,H,G,U,st,dt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(xt=xt[dt]),xt){St.bindFramebuffer(L.FRAMEBUFFER,xt);try{const Mt=E.texture,At=Mt.format,Rt=Mt.type;if(!Ut.textureFormatReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-G&&H>=0&&H<=E.height-U&&L.readPixels(O,H,G,U,Nt.convert(At),Nt.convert(Rt),st)}finally{const Mt=C!==null?Et.get(C).__webglFramebuffer:null;St.bindFramebuffer(L.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(E,O,H,G,U,st,dt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(xt=xt[dt]),xt){const Mt=E.texture,At=Mt.format,Rt=Mt.type;if(!Ut.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-G&&H>=0&&H<=E.height-U){St.bindFramebuffer(L.FRAMEBUFFER,xt);const kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,kt),L.bufferData(L.PIXEL_PACK_BUFFER,st.byteLength,L.STREAM_READ),L.readPixels(O,H,G,U,Nt.convert(At),Nt.convert(Rt),0);const Gt=C!==null?Et.get(C).__webglFramebuffer:null;St.bindFramebuffer(L.FRAMEBUFFER,Gt);const Yt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await $d(L,Yt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,st),L.deleteBuffer(kt),L.deleteSync(Yt),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,H=0){E.isTexture!==!0&&(is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const G=Math.pow(2,-H),U=Math.floor(E.image.width*G),st=Math.floor(E.image.height*G),dt=O!==null?O.x:0,xt=O!==null?O.y:0;A.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,dt,xt,U,st),St.unbindTexture()};const Ui=L.createFramebuffer(),Ln=L.createFramebuffer();this.copyTextureToTexture=function(E,O,H=null,G=null,U=0,st=null){E.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],O=arguments[2],st=arguments[3]||0,H=null),st===null&&(U!==0?(is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=U,U=0):st=0);let dt,xt,Mt,At,Rt,kt,Gt,Yt,ce;const ue=E.isCompressedTexture?E.mipmaps[st]:E.image;if(H!==null)dt=H.max.x-H.min.x,xt=H.max.y-H.min.y,Mt=H.isBox3?H.max.z-H.min.z:1,At=H.min.x,Rt=H.min.y,kt=H.isBox3?H.min.z:0;else{const un=Math.pow(2,-U);dt=Math.floor(ue.width*un),xt=Math.floor(ue.height*un),E.isDataArrayTexture?Mt=ue.depth:E.isData3DTexture?Mt=Math.floor(ue.depth*un):Mt=1,At=0,Rt=0,kt=0}G!==null?(Gt=G.x,Yt=G.y,ce=G.z):(Gt=0,Yt=0,ce=0);const ne=Nt.convert(O.format),Ft=Nt.convert(O.type);let Me;O.isData3DTexture?(A.setTexture3D(O,0),Me=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(A.setTexture2DArray(O,0),Me=L.TEXTURE_2D_ARRAY):(A.setTexture2D(O,0),Me=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const Xt=L.getParameter(L.UNPACK_ROW_LENGTH),Se=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Mn=L.getParameter(L.UNPACK_SKIP_PIXELS),nn=L.getParameter(L.UNPACK_SKIP_ROWS),xs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ue.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,At),L.pixelStorei(L.UNPACK_SKIP_ROWS,Rt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,kt);const ve=E.isDataArrayTexture||E.isData3DTexture,dn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const un=Et.get(E),Ve=Et.get(O),$e=Et.get(un.__renderTarget),Qa=Et.get(Ve.__renderTarget);St.bindFramebuffer(L.READ_FRAMEBUFFER,$e.__webglFramebuffer),St.bindFramebuffer(L.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let bi=0;bi<Mt;bi++)ve&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(E).__webglTexture,U,kt+bi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(O).__webglTexture,st,ce+bi)),L.blitFramebuffer(At,Rt,dt,xt,Gt,Yt,dt,xt,L.DEPTH_BUFFER_BIT,L.NEAREST);St.bindFramebuffer(L.READ_FRAMEBUFFER,null),St.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(U!==0||E.isRenderTargetTexture||Et.has(E)){const un=Et.get(E),Ve=Et.get(O);St.bindFramebuffer(L.READ_FRAMEBUFFER,Ui),St.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ln);for(let $e=0;$e<Mt;$e++)ve?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,un.__webglTexture,U,kt+$e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,un.__webglTexture,U),dn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ve.__webglTexture,st,ce+$e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ve.__webglTexture,st),U!==0?L.blitFramebuffer(At,Rt,dt,xt,Gt,Yt,dt,xt,L.COLOR_BUFFER_BIT,L.NEAREST):dn?L.copyTexSubImage3D(Me,st,Gt,Yt,ce+$e,At,Rt,dt,xt):L.copyTexSubImage2D(Me,st,Gt,Yt,At,Rt,dt,xt);St.bindFramebuffer(L.READ_FRAMEBUFFER,null),St.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else dn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Me,st,Gt,Yt,ce,dt,xt,Mt,ne,Ft,ue.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Me,st,Gt,Yt,ce,dt,xt,Mt,ne,ue.data):L.texSubImage3D(Me,st,Gt,Yt,ce,dt,xt,Mt,ne,Ft,ue):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,st,Gt,Yt,dt,xt,ne,Ft,ue.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,st,Gt,Yt,ue.width,ue.height,ne,ue.data):L.texSubImage2D(L.TEXTURE_2D,st,Gt,Yt,dt,xt,ne,Ft,ue);L.pixelStorei(L.UNPACK_ROW_LENGTH,Xt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Mn),L.pixelStorei(L.UNPACK_SKIP_ROWS,nn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,xs),st===0&&O.generateMipmaps&&L.generateMipmap(Me),St.unbindTexture()},this.copyTextureToTexture3D=function(E,O,H=null,G=null,U=0){return E.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,E=arguments[2],O=arguments[3],U=arguments[4]||0),is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,H,G,U)},this.initRenderTarget=function(E){Et.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),St.unbindTexture()},this.resetState=function(){T=0,P=0,C=null,St.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}function gg(s){const t=performance.now(),e=[],n=s.map(()=>[]),i=[];let a=0,r=0,o=0,c=0,l=0;for(const u of s){const d=u.u32,h=u.f32,p=d.length,v=n[u.bankIndex];let g=0,m=0;for(;g<p;){const S=d[g];if(S===4294967295||(S&3)===0){g++;continue}const y=g;let b=0,M=0,T=0,P=0,C=1/0,_=1/0,x=1/0,k=-1/0,F=-1/0,D=-1/0;const V=new Set,K=new Set;for(;g+10<=p;){const B=d[g];if(B===4294967295||(B&3)===0)break;const Y=B&3,z=B>>8&3,et=B>>17&15,j=B>>10&8191;V.add(et),K.add(j),(B&2048)!==0&&P++,z!==0&&(Y===1?M++:Y===2&&T++);const q=h[g+4],at=-h[g+5],lt=-h[g+6],X=h[g+7],Q=-h[g+8],rt=-h[g+9];Number.isFinite(q)&&Math.abs(q)<1e4&&Math.abs(at)<1e4&&Math.abs(lt)<1e4&&(q<C&&(C=q),q>k&&(k=q),at<_&&(_=at),at>F&&(F=at),lt<x&&(x=lt),lt>D&&(D=lt)),Number.isFinite(X)&&Math.abs(X)<1e4&&Math.abs(Q)<1e4&&Math.abs(rt)<1e4&&(X<C&&(C=X),X>k&&(k=X),Q<_&&(_=Q),Q>F&&(F=Q),rt<x&&(x=rt),rt>D&&(D=rt)),b++,g+=10}if(b>0&&Number.isFinite(C)){const B={bankIndex:u.bankIndex,objectIndex:m,globalId:a,dwordOffset:y,colorTableOffset:l,polyRecords:b,quadCount:M,triCount:T,minX:C,minY:_,minZ:x,maxX:k,maxY:F,maxZ:D,sizeX:k-C,sizeY:F-_,sizeZ:D-x,materialSlots:Array.from(V).sort((Y,z)=>Y-z),rawAttrs:Array.from(K).sort((Y,z)=>Y-z),isStageLike:P>b*.5,morphGroupId:null};e.push(B),v.push(B),r+=b,o+=M,c+=T,l+=Math.max(0,b-1),m++,a++}}let f=0;for(;f<v.length;){const S=v[f].polyRecords;let y=f+1;if(S>=16)for(;y<v.length&&v[y].polyRecords===S&&Math.abs(v[y].sizeX-v[f].sizeX)<.25;)y++;const b=y-f;if(b>=5){const M=i.length;for(let T=f;T<y;T++)v[T].morphGroupId=M;i.push({id:M,bankIndex:u.bankIndex,startObjectIndex:f,length:b,polyRecords:S,label:`Bank ${u.bankIndex} #${f}–#${y-1} (${b} frames × ${S} polys)`})}f=y}}return{objects:e,byBank:n,morphSequences:i,totalPolyRecords:r,totalQuads:o,totalTris:c,indexTimeMs:performance.now()-t}}function Wa(s,t,e,n){const i=s.u32,a=s.f32,r=t.polyRecords*6,o=new Float32Array(r*3),c=new Float32Array(r*3),l=new Float32Array(r*3),u=new Float32Array(r*2),d=new Float32Array(t.polyRecords*6);let h=0,p=0,v=0,g=0,m=0,f=0,S=0,y=0,b=0,M=0,T=0,P=0,C=0;const _=new te,k=Math.max(t.sizeX,t.sizeY,t.sizeZ,.05)*.045,F=(Lt,Wt,Tt,Zt,L,Ot,Ct,Ut,St,Vt,Et)=>{o[p]=Lt,o[p+1]=Wt,o[p+2]=Tt,c[p]=Zt,c[p+1]=L,c[p+2]=Ot,l[p]=Ct,l[p+1]=Ut,l[p+2]=St,p+=3,u[v]=Vt,u[v+1]=Et,v+=2};let D=t.dwordOffset;const V=t.dwordOffset+t.polyRecords*10;let K=0;const B=!!(n!=null&&n.useTrueRomColors)&&(n==null?void 0:n.polyColorIndices)!=null&&(n==null?void 0:n.romPaletteRgb555)!=null,Y=(n==null?void 0:n.polyColorIndices)??null,z=(n==null?void 0:n.romPaletteRgb555)??null,et=t.isStageLike&&t.sizeY<.06&&t.sizeX>2;for(;D<V;){const Lt=i[D],Wt=Lt&3,Tt=Lt>>8&3,Zt=a[D+1],L=-a[D+2],Ot=-a[D+3],Ct=a[D+4],Ut=-a[D+5],St=-a[D+6],Vt=a[D+7],Et=-a[D+8],A=-a[D+9];if(Tt===0)y=Ct,b=Ut,M=St,T=Vt,P=Et,C=A,f++;else{const w=et?-K*25e-6:0;let W,J,tt;if(B&&Y&&z&&K>=1){const yt=t.colorTableOffset+K-1,Pt=yt<Y.length?Y[yt]&1023:0,ht=z[Pt];W=(ht&31)/31,J=(ht>>5&31)/31,tt=(ht>>10&31)/31}else{const yt=Lt>>17&15,Pt=e.colors[yt%e.colors.length];_.setHex(Pt),W=_.r,J=_.g,tt=_.b}const Z=Lt>>13&1?1:0,vt=Lt>>18&1?1:0;(Lt>>11&1?1:0)>.5&&S++;let ct=Zt,Dt=L,nt=Ot;const mt=Math.hypot(ct,Dt,nt);if(mt>.01)ct/=mt,Dt/=mt,nt/=mt;else{const yt=T-y,Pt=P-b,ht=C-M,zt=Vt-y,Nt=Et-b,ae=A-M;ct=Pt*ae-ht*Nt,Dt=ht*zt-yt*ae,nt=yt*Nt-Pt*zt;const N=Math.hypot(ct,Dt,nt)||1;ct/=N,Dt/=N,nt/=N}if(Wt===2){F(y,b+w,M,ct,Dt,nt,W,J,tt,Z,vt),F(T,P+w,C,ct,Dt,nt,W,J,tt,Z,vt),F(Ct,Ut+w,St,ct,Dt,nt,W,J,tt,Z,vt),m++;const yt=(y+T+Ct)/3,Pt=(b+P+Ut)/3+w,ht=(M+C+St)/3;d[h++]=yt,d[h++]=Pt,d[h++]=ht,d[h++]=yt+ct*k,d[h++]=Pt+Dt*k,d[h++]=ht+nt*k}else{F(y,b+w,M,ct,Dt,nt,W,J,tt,Z,vt),F(T,P+w,C,ct,Dt,nt,W,J,tt,Z,vt),F(Vt,Et+w,A,ct,Dt,nt,W,J,tt,Z,vt),F(y,b+w,M,ct,Dt,nt,W,J,tt,Z,vt),F(Vt,Et+w,A,ct,Dt,nt,W,J,tt,Z,vt),F(Ct,Ut+w,St,ct,Dt,nt,W,J,tt,Z,vt),g++;const yt=(y+T+Vt+Ct)*.25,Pt=(b+P+Et+Ut)*.25+w,ht=(M+C+A+St)*.25;d[h++]=yt,d[h++]=Pt,d[h++]=ht,d[h++]=yt+ct*k,d[h++]=Pt+Dt*k,d[h++]=ht+nt*k}Tt===1?(T=Ct,P=Ut,C=St):Tt===2?(y=Ct,b=Ut,M=St,T=Vt,P=Et,C=A):Tt===3&&(y=Vt,b=Et,M=A)}K++,D+=10}const j=new je,q=o.subarray(0,p),at=c.subarray(0,p),lt=l.subarray(0,p),X=u.subarray(0,v),Q=d.subarray(0,h);if(!t.isStageLike&&p>=9){const Lt=(t.minX+t.maxX)*.5,Wt=(t.minY+t.maxY)*.5,Tt=(t.minZ+t.maxZ)*.5;let Zt=0;for(let L=0;L<p;L+=9){const Ot=(q[L]+q[L+3]+q[L+6])/3-Lt,Ct=(q[L+1]+q[L+4]+q[L+7])/3-Wt,Ut=(q[L+2]+q[L+5]+q[L+8])/3-Tt,St=Ot*at[L]+Ct*at[L+1]+Ut*at[L+2];Zt+=St>=0?1:-1}if(Zt<0){for(let L=0;L<p;L+=9){for(let Ot=0;Ot<3;Ot++){const Ct=q[L+3+Ot];q[L+3+Ot]=q[L+6+Ot],q[L+6+Ot]=Ct;const Ut=lt[L+3+Ot];lt[L+3+Ot]=lt[L+6+Ot],lt[L+6+Ot]=Ut}for(let Ot=0;Ot<9;Ot++)at[L+Ot]=-at[L+Ot]}for(let L=0;L<h;L+=6)Q[L+3]=2*Q[L]-Q[L+3],Q[L+4]=2*Q[L+1]-Q[L+4],Q[L+5]=2*Q[L+2]-Q[L+5]}}j.setAttribute("position",new Te(q,3)),j.setAttribute("normal",new Te(at,3)),j.setAttribute("color",new Te(lt,3)),j.setAttribute("aM1Flags",new Te(X,2)),j.computeBoundingBox(),j.computeBoundingSphere();const rt=new je;rt.setAttribute("position",new Te(Q,3));const ot=j.boundingSphere??new Hs(new I,1),_t=j.boundingBox??new gi,wt=g+m;return{geometry:j,drawnQuads:g,drawnTris:m,emittedTriangles:p/9,seedRecords:f,doubleSidedRatio:wt>0?S/wt:0,center:ot.center.clone(),radius:Math.max(ot.radius,.01),minY:_t.min.y,normalLines:rt}}function vg(s){const t=[];let e=0;for(const n of s){const i=n.data,a=[];for(let r=0;r<512;r++){const o=r*12;if(o+12>i.length)break;let c=!0,l=!0;for(let y=0;y<12;y++){const b=i[o+y];b!==0&&(c=!1),b!==255&&(l=!1)}if(c||l)continue;const u=i[o]<<16|i[o+1]<<8|i[o+2],d=u>>22&3;let h=u&4194303;const p=i[o+3]<<8|i[o+4],v=i[o+5]<<8|i[o+6],g=v!==0?65536-v:0;if(h>=1048576&&i.length>=4194304&&(n.chipIndex===0?r>=190?h+=2097152:r>=128&&(h+=1048576):n.chipIndex===1&&(r>=175?h+=2097152:r>=111&&(h+=1048576))),h<6144||h>=i.length||g<16||g>65536)continue;const m=(d&2)!==0,f=m?Math.ceil(g*3/2):g;if(h+f>i.length)continue;let S="";for(let y=7;y<12;y++)S+=i[o+y].toString(16).padStart(2,"0");a.push({chipIndex:n.chipIndex,sampleIndex:r,startAddr:h,format:d,is12Bit:m,loopPoint:p,sampleCount:g,isLooped:p<g-16,envHex:S})}t.push(a),e+=a.length}return{byChip:t,totalSamples:e}}function Ka(s,t){const e=new Float32Array(t.sampleCount),n=t.startAddr;if(t.is12Bit)for(let i=0;i<t.sampleCount;i++){const a=i>>1,r=n+a*3;let o;(i&1)===0?o=s[r]<<4|s[r+1]>>4&15:o=(s[r+1]&15)<<8|s[r+2],o>=2048&&(o-=4096),e[i]=o/2048}else for(let i=0;i<t.sampleCount;i++){const a=s[n+i],r=a>=128?a-256:a;e[i]=r/128}return e}class bg{constructor(){R(this,"ctx",null);R(this,"activeSource",null);R(this,"gainNode",null);R(this,"volume",.85);R(this,"bufferCache",new Map);R(this,"statusListeners",new Set);R(this,"voicesPlayed",0)}notifyStatus(){const t=this.isRunning()?"running":"locked";for(const e of this.statusListeners)e(t)}onStatusChange(t){return this.statusListeners.add(t),t(this.isRunning()?"running":"locked"),()=>this.statusListeners.delete(t)}isRunning(){return this.ctx!==null&&this.ctx.state==="running"}getState(){return this.ctx?this.ctx.state:"uninitialized"}getVoicesPlayed(){return this.voicesPlayed}getContext(){return this.ctx}getVolume(){return this.volume}createContextIfNeeded(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.gainNode=this.ctx.createGain(),this.gainNode.gain.value=this.volume,this.gainNode.connect(this.ctx.destination),this.ctx.onstatechange=()=>this.notifyStatus()}return this.ctx}unlock(){try{const t=this.createContextIfNeeded();if(t.state==="running")return this.notifyStatus(),Promise.resolve(!0);try{const e=t.createBuffer(1,1,22050),n=t.createBufferSource();n.buffer=e,n.connect(t.destination),n.start(0)}catch{}return t.resume().then(()=>(this.notifyStatus(),t.state==="running")).catch(()=>(this.notifyStatus(),!1))}catch{return Promise.resolve(!1)}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.gainNode&&this.ctx&&this.gainNode.gain.setValueAtTime(this.volume,this.ctx.currentTime)}stop(){if(this.activeSource){try{this.activeSource.stop(),this.activeSource.disconnect()}catch{}this.activeSource=null}}clearCache(){this.bufferCache.clear()}getOrDecodeBuffer(t,e,n,i){const a=`${n.chipIndex}:${n.sampleIndex}:${i}`,r=this.bufferCache.get(a);if(r)return{buffer:r};const o=Ka(e,n),c=t.createBuffer(1,o.length,i);return c.getChannelData(0).set(o),this.bufferCache.set(a,c),{buffer:c,pcm:o}}playSample(t,e,n=32e3,i=!1,a=0){const r=Ka(t,e),o=this.createContextIfNeeded();this.stop();const c=()=>{const l=o.createBuffer(1,r.length,n);l.getChannelData(0).set(r);const u=o.createBufferSource();u.buffer=l,u.playbackRate.value=Math.pow(2,a/12),i&&e.loopPoint<e.sampleCount-2&&(u.loop=!0,u.loopStart=e.loopPoint/n,u.loopEnd=e.sampleCount/n),u.connect(this.gainNode),u.start(),this.voicesPlayed++,this.activeSource=u,u.onended=()=>{this.activeSource===u&&(this.activeSource=null)}};return o.state==="running"?c():o.resume().then(()=>{this.notifyStatus(),o.state==="running"&&c()}),r}triggerOneShot(t,e,n=32e3,i=1,a=0){if(!this.ctx||!this.gainNode)return!1;const r=this.ctx,o=this.gainNode,c=()=>{try{const{buffer:u}=this.getOrDecodeBuffer(r,t,e,n),d=r.createBufferSource();if(d.buffer=u,a!==0&&(d.playbackRate.value=Math.pow(2,a/12)),i!==1){const h=r.createGain();h.gain.value=i,d.connect(h),h.connect(o)}else d.connect(o);d.start(),this.voicesPlayed++}catch{}};if(r.state==="running")return c(),!0;const l=performance.now();return r.resume().then(()=>{this.notifyStatus(),r.state==="running"&&performance.now()-l<180&&c()}).catch(()=>{}),!1}}const _g={15:"BGM #15 — Stage 1: Jacky (Beach)",3:"BGM #03 — Stage 2: Jeffry (Canyon)",16:"BGM #16 — Stage 3: Sarah (City)",10:"BGM #10 — Stage 4: Kage (Wetland)",9:"BGM #09 — Stage 5: Pai (Lake)",14:"BGM #14 — Stage 6: Wolf (Sunset)",5:"BGM #05 — Stage 7: Lau (Desert)",4:"BGM #04 — Stage 8: Akira (Dawn)",13:"BGM #13 — Final: Dural Stage",1:"BGM #01 — Advertize / Attract Theme",6:"BGM #06 — Fighter Select",11:"BGM #11 — Name Entry",19:"BGM #19 — Ending / Credits"},xg=2304*4/8e6,Cr=44100;function ac(s){const t=s>>4&15;return t===0||t===8?0:t<=7?t/7*.85:-((16-t)/7)*.85}function rc(s){const t=s&127;return t===0?0:Math.min(255,(t<<1)+1)}class yg{constructor(){R(this,"rom",null);R(this,"dv",null);R(this,"pcm0Rom",null);R(this,"pcm0ByIdx",new Map);R(this,"bufferCache",new Map);R(this,"tracks",[]);R(this,"ctx",null);R(this,"bgmGain",null);R(this,"bgmLowShelf",null);R(this,"bgmComp",null);R(this,"volume",.55);R(this,"enabled",!0);R(this,"playing",!1);R(this,"currentTrack",null);R(this,"chunkIndex",0);R(this,"chunkEvents",[]);R(this,"eventCursor",0);R(this,"nextTickTime",0);R(this,"currentTick",0);R(this,"currentPreset",0);R(this,"masterVol255",241);R(this,"timerId",null);R(this,"notesTriggered",0);R(this,"chProg",new Uint8Array(16));R(this,"chVol255",new Uint8Array(16).fill(255));R(this,"chTranspose",new Int8Array(16));R(this,"chPan",new Float32Array(16));R(this,"chPitchBendSemis",new Float32Array(16));R(this,"chPbRangeSemis",new Float32Array(16).fill(2));R(this,"activeVoices",[]);R(this,"chunkCache",new Map)}loadFromRom(t,e){if(this.stop(),this.bufferCache.clear(),this.chunkCache.clear(),this.tracks=[],!t.soundCpuRom||!t.multiPcmBanks[0])return;this.rom=t.soundCpuRom,this.dv=new DataView(this.rom.buffer,this.rom.byteOffset,this.rom.byteLength),this.pcm0Rom=t.multiPcmBanks[0].data,this.pcm0ByIdx.clear();for(const r of e.byChip[0]??[])this.pcm0ByIdx.set(r.sampleIndex,r);const n=new Set,i=[4,15,3,16,10,9,14,5,13,1,6,11,19],a=new Map;for(let r=1;r<21;r++){const o=this.dv.getUint32(7132+r*4,!1);if(o<9216||o>=12288||n.has(o)||this.rom[o]!==16||this.rom[o+1]!==16||this.rom[o+2]!==16||this.rom[o+3]!==16)continue;n.add(o);const c=[];let l=o+4;for(;l+4<=12288;){const p=this.dv.getUint32(l,!1);if(p===4294967295)break;(p>=32768&&p<131072||p>=524288&&p<655360)&&c.push(p),l+=4}if(c.length===0)continue;const u=this.decodeChunk(c[0]);if(!u||u.events.length<15)continue;let d=0;const h=new Set(c);for(const p of h){const v=this.decodeChunk(p);if(v)for(const g of v.events)g.type==="noteOn"&&g.ch!==14&&d++}d<300||a.set(r,{slotId:r,label:_g[r]??`BGM #${String(r).padStart(2,"0")}`,bpm:136,bank:u.initialPreset,chunkAddrs:c,noteCount:d})}for(const r of i){const o=a.get(r);o&&(this.tracks.push(o),a.delete(r))}for(const r of a.values())this.tracks.push(r)}map68kOffset(t){return t<131072?t:t>=524288&&t<655360?131072+(t-524288):-1}decodeChunk(t){const e=this.chunkCache.get(t);if(e)return e;if(!this.rom)return null;const n=this.map68kOffset(t);if(n<0||n>=this.rom.length-4)return null;const i=this.rom;let a=n,r=0,o=0,c=120,l=0,u=!1;const d=[],h=()=>{let g=0;for(let m=0;m<4&&a<i.length;m++){const f=i[a++];if(g=g<<7|f&127,(f&128)===0)break}return g},p=n<131072?131072:i.length;for(;a<p-2;){const g=i[a];if(g===255){if(i[a+1]===47)break;a+=2;continue}let m;(g&128)!==0?(m=g,a++,r=m):m=r;const f=m&240,S=m&15;if(f===192){const y=i[a++];d.push({tick:o,type:"prog",ch:S,d1:y&127,d2:0}),(y&128)===0&&(o+=h())}else if(f===208)(i[a++]&128)===0&&(o+=h());else if(f===128){const y=i[a++];d.push({tick:o,type:"noteOff",ch:S,d1:y&127,d2:0}),(y&128)===0&&(o+=h())}else if(f===144||f===160||f===176||f===224){const y=i[a++],b=i[a++],M=b&127;f===144?d.push({tick:o,type:M>0?"noteOn":"noteOff",ch:S,d1:y&127,d2:M}):f===176?y===16?(u||(c=M,u=!0),d.push({tick:o,type:"masterVol",ch:S,d1:M,d2:0})):y===32?(l=M&7,d.push({tick:o,type:"preset",ch:S,d1:M&7,d2:0})):y===7?d.push({tick:o,type:"vol",ch:S,d1:M,d2:0}):y===10&&d.push({tick:o,type:"pan",ch:S,d1:M,d2:0}):f===224&&d.push({tick:o,type:"pitch",ch:S,d1:y&127,d2:M}),(b&128)===0&&(o+=h())}else a++}const v={events:d,totalTicks:o,initialMasterVol:c,initialPreset:l};return this.chunkCache.set(t,v),v}applyHardwarePreset(t){if(this.currentPreset=t&7,!this.rom||!this.dv)return;this.chProg.fill(0),this.chVol255.fill(255),this.chTranspose.fill(12),this.chPan.fill(0),this.chPitchBendSemis.fill(0),this.chPbRangeSemis.fill(2),this.chProg[15]=240;const e=this.dv.getUint32(17102+(t&127)*4,!1);if(!(e<16896||e+80>this.rom.length))for(let n=0;n<8;n++){const i=e+n*10;if((this.rom[i]&128)===0)continue;const r=this.rom[i+1]&15,o=this.rom[i+2],c=this.rom[i+3],l=this.rom[i+4],u=l>=128?l-256:l,d=this.rom[i+7],h=this.rom[i+9]&15;this.chVol255[r]=o,this.chProg[r]=c,this.chTranspose[r]=u,this.chPan[r]=ac(d);const p=[1,2,3,4,1,2,3,4,1,2,3,12];this.chPbRangeSemis[r]=p[h]??2}}setEnabled(t,e){this.enabled=t,t?e&&this.currentTrack&&!this.playing&&this.playTrack(this.currentTrack.slotId,e):this.stop()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.bgmGain&&this.ctx&&this.bgmGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.02)}isPlaying(){return this.playing}getCurrentSlotId(){var t,e;return((t=this.currentTrack)==null?void 0:t.slotId)??((e=this.tracks[0])==null?void 0:e.slotId)??10}getCurrentPreset(){return this.currentPreset}getNotesTriggered(){return this.notesTriggered}stop(){var t;this.playing=!1,this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null);for(const e of this.activeVoices)try{e.src.stop(),e.src.disconnect(),e.gain.disconnect(),(t=e.panner)==null||t.disconnect()}catch{}this.activeVoices=[]}playTrack(t,e){const n=this.tracks.find(i=>i.slotId===t)??this.tracks[0];if(n){if(this.currentTrack=n,!this.enabled||!e||e.state!=="running"){this.playing=!1;return}if(this.stop(),this.ctx!==e&&(this.bufferCache.clear(),this.bgmGain=null,this.bgmLowShelf=null,this.bgmComp=null),this.ctx=e,this.bgmGain)this.bgmGain.gain.setValueAtTime(this.volume,e.currentTime);else{this.bgmGain=e.createGain(),this.bgmGain.gain.value=this.volume;let i=this.bgmGain;typeof e.createBiquadFilter=="function"&&(this.bgmLowShelf=e.createBiquadFilter(),this.bgmLowShelf.type="lowshelf",this.bgmLowShelf.frequency.value=145,this.bgmLowShelf.gain.value=4.5,i.connect(this.bgmLowShelf),i=this.bgmLowShelf),typeof e.createDynamicsCompressor=="function"?(this.bgmComp=e.createDynamicsCompressor(),this.bgmComp.threshold.value=-4.5,this.bgmComp.knee.value=8,this.bgmComp.ratio.value=2.5,this.bgmComp.attack.value=.012,this.bgmComp.release.value=.09,i.connect(this.bgmComp),this.bgmComp.connect(e.destination)):i.connect(e.destination)}this.masterVol255=241,this.applyHardwarePreset(n.bank),this.chunkIndex=0,this.loadCurrentChunk(e.currentTime+.04),this.playing=!0,this.timerId=window.setInterval(()=>this.schedulerTick(),25),this.schedulerTick()}}loadCurrentChunk(t){if(!this.currentTrack)return;const e=this.currentTrack.chunkAddrs[this.chunkIndex],n=this.decodeChunk(e);this.chunkEvents=n?n.events:[],this.eventCursor=0,this.currentTick=0,this.nextTickTime=t}schedulerTick(){if(!this.playing||!this.ctx||!this.currentTrack)return;if(this.ctx.state==="suspended"){this.ctx.resume();return}if(this.ctx.state!=="running")return;const t=this.ctx.currentTime;this.nextTickTime<t-.25&&(this.nextTickTime=t+.02);const e=t+.14;let n=0;for(;this.nextTickTime<=e&&n<256&&(n++,!(this.eventCursor>=this.chunkEvents.length&&(this.chunkIndex++,this.chunkIndex>=this.currentTrack.chunkAddrs.length&&(this.chunkIndex=this.currentTrack.chunkAddrs.length>2?1:0),this.loadCurrentChunk(Math.max(this.nextTickTime,t+.01)),this.chunkEvents.length===0)));){const i=this.chunkEvents[this.eventCursor],a=Math.max(0,i.tick-this.currentTick),r=Math.min(a,1536);if(r>0&&(this.nextTickTime+=r*xg,this.currentTick=i.tick,this.nextTickTime>e))break;this.eventCursor++;try{this.dispatchEvent(i,Math.max(this.nextTickTime,t))}catch{}}}getSampleBuffer(t){if(!this.ctx||!this.pcm0Rom)return null;const e=this.pcm0ByIdx.get(t);if(!e)return null;let n=this.bufferCache.get(t);if(!n){const i=Ka(this.pcm0Rom,e);n=this.ctx.createBuffer(1,i.length,Cr),n.getChannelData(0).set(i),this.bufferCache.set(t,n)}return{buffer:n,meta:e}}resolveInstrumentZone(t,e,n){if(!this.rom||!this.dv)return null;const i=this.dv.getUint32(20476+(e&127)*4,!1);if(i<20480||i>=24576)return null;const a=n+this.chTranspose[t]&127;let r=i+1;for(let o=0;o<24&&r+4<=this.rom.length;o++){const c=this.rom[r],l=this.rom[r+1],u=this.rom[r+2]>=128?this.rom[r+2]-256:this.rom[r+2],d=this.rom[r+3]>=128?this.rom[r+3]-256:this.rom[r+3];if(a<c||c>=127){const h=a+d&127,p=this.rom[20040+h],v=p>>4&15,g=v>=8?v-16:v,m=p&15,f=Math.max(.04,Math.min(16,Math.pow(2,g+(m+u/16)/12)));return{sampleIdx:l,rate:f}}r+=4}return null}resolveDrumNote(t,e){if(!this.rom||!this.dv)return null;const n=this.chProg[t],i=n>=240?n-240&3:0,a=this.dv.getUint32(21932+i*4,!1);if(a<21760||a>=28672)return null;const r=a+(e&127)*4;if(r+4>this.rom.length)return null;const o=this.rom[r],c=this.rom[r+1],l=this.rom[r+2],u=this.rom[r+3];if(o===255||u===0||u===255)return null;const d=c>>4&15,h=d>=8?d-16:d,p=c&15,v=Math.max(.15,Math.min(8,Math.pow(2,h)*(1+p/16))),g=o===128?this.chPan[t]:ac(o),m=Math.max(.14,l*.068);return{sampleIdx:u,rate:v,pan:g,gateSec:m}}computeHardwareGain(t,e,n){const i=this.chVol255[t]*this.masterVol255>>8,r=(~(e*i>>8)&255)>>1,o=Math.pow(10,-.375*r/20),c=!n&&(t===0||this.chTranspose[t]>=36);return n?o*.92:c?o*.74:o*.37}dispatchEvent(t,e){switch(t.type){case"masterVol":{this.masterVol255=rc(t.d1);break}case"preset":{this.applyHardwarePreset(t.d1);break}case"prog":{t.ch!==14&&(this.chProg[t.ch]=t.d1);break}case"vol":{this.chVol255[t.ch]=rc(t.d1);for(const n of this.activeVoices)if(n.ch===t.ch&&!n.isDrum){const i=this.computeHardwareGain(n.ch,n.velLut,!1);try{n.gain.gain.setTargetAtTime(Math.max(1e-4,i),e,.015)}catch{}}break}case"pan":{const n=Math.max(-.88,Math.min(.88,(t.d1-64)/64));this.chPan[t.ch]=n;for(const i of this.activeVoices)if(i.ch===t.ch&&i.panner)try{i.panner.pan.setTargetAtTime(n,e,.015)}catch{}break}case"pitch":{const i=((t.d2<<7|t.d1)-8192)/8192*this.chPbRangeSemis[t.ch];this.chPitchBendSemis[t.ch]=i;const a=Math.pow(2,i/12);for(const r of this.activeVoices)if(r.ch===t.ch&&!r.isDrum)try{r.src.playbackRate.setTargetAtTime(Math.max(.04,Math.min(16,r.baseRate*a)),e,.006)}catch{}break}case"noteOff":t.ch!==14&&this.releaseVoice(t.ch,t.d1,e);break;case"noteOn":t.ch!==14&&this.triggerVoice(t.ch,t.d1,t.d2,e);break}}releaseVoice(t,e,n){if(this.ctx)for(let i=this.activeVoices.length-1;i>=0;i--){const a=this.activeVoices[i];if(a.ch===t&&a.note===e){try{a.gain.gain.cancelScheduledValues(n),a.gain.gain.setTargetAtTime(1e-4,n,.032),a.src.stop(n+.14)}catch{}this.activeVoices.splice(i,1)}}}triggerVoice(t,e,n,i){if(!this.ctx||!this.bgmGain||!this.rom)return;const a=t===15||this.chProg[t]>=240;let r=0,o=1,c=this.chPan[t],l=0;if(a){const S=this.resolveDrumNote(t,e);if(!S)return;r=S.sampleIdx,o=S.rate,c=S.pan,l=S.gateSec}else{const S=this.resolveInstrumentZone(t,this.chProg[t],e);if(!S)return;r=S.sampleIdx,o=S.rate}const u=this.getSampleBuffer(r);if(!u)return;if(this.activeVoices.length>=32){const S=this.activeVoices.findIndex(b=>b.isDrum),y=this.activeVoices.splice(S>=0?S:0,1)[0];if(y)try{y.src.stop(i)}catch{}}const d=this.ctx.createBufferSource();d.buffer=u.buffer;const h=a?1:Math.pow(2,this.chPitchBendSemis[t]/12);d.playbackRate.setValueAtTime(Math.max(.04,Math.min(16,o*h)),i),!a&&u.meta.isLooped&&u.meta.loopPoint<u.meta.sampleCount-8&&(d.loop=!0,d.loopStart=u.meta.loopPoint/Cr,d.loopEnd=u.meta.sampleCount/Cr);const p=this.rom[20220+(n&127)],v=this.computeHardwareGain(t,p,a),g=this.ctx.createGain();g.gain.setValueAtTime(Math.max(1e-4,v),i);let m=null;typeof this.ctx.createStereoPanner=="function"?(m=this.ctx.createStereoPanner(),m.pan.setValueAtTime(Math.max(-.88,Math.min(.88,c)),i),d.connect(g),g.connect(m),m.connect(this.bgmGain)):(d.connect(g),g.connect(this.bgmGain)),d.start(i),d.loop?(g.gain.setTargetAtTime(1e-4,i+8,.4),d.stop(i+10)):a&&l>0&&u.buffer.duration/Math.max(.15,o)>l+.08&&(g.gain.setTargetAtTime(1e-4,i+l,.045),d.stop(i+l+.18)),this.notesTriggered++;const f={src:d,gain:g,panner:m,ch:t,note:e,baseRate:o,velLut:p,isDrum:a,startedAt:i};this.activeVoices.push(f),d.onended=()=>{const S=this.activeVoices.indexOf(f);S!==-1&&this.activeVoices.splice(S,1)}}}const Ye=43,Ps=Math.PI*2/65536;function Mg(s){return s=s-(s>>>1&1431655765),s=(s&858993459)+(s>>>2&858993459),(s+(s>>>4)&252645135)*16843009>>>24}function Sg(s,t,e){let n=0,i=-1;for(let a=0;a<e;a++){const r=s[t+a];if(r!==0){n+=Mg(r);const o=31-Math.clz32(r);i=a*8+o}}return{pop:n,maxBit:i}}function wg(s,t,e){return(s[t+(e>>3)]>>(e&7)&1)!==0}function Eg(s,t,e,n,i){const a=i-n;if(a<Ye)return null;const r=s===1?4:2;let o=0,c=0,l=0,u=0,d=0,h=0;for(let _=0;_<Ye;_++){const x=e[n+_];x>o&&(o=x),x>1&&c++,_<3?x===0?l++:d+=x:x===0?u++:h+=x}if(o===0&&l+u===Ye)return null;let p=-1,v=0;const g=Math.min(255,Math.max(o+1,200));for(let _=Math.max(1,o);_<=g;_++){const x=_+7>>3,k=Ye+c*x+(d+l*_)*r+(h+u*_)*2;if(k===a||k+1===a){let F=!0,D=n+Ye;for(let V=0;V<Ye;V++){const K=e[n+V];if(K>1){const B=Sg(e,D,x);if(B.pop!==K||B.maxBit>=_){F=!1;break}D+=x}}if(F){p=_,v=x;break}}}if(p<=0)return null;const m=new Int32Array(Ye).fill(-1);let f=n+Ye;for(let _=0;_<Ye;_++)e[n+_]>1&&(m[_]=f,f+=v);const S=new DataView(e.buffer,e.byteOffset,e.byteLength),y=new Float32Array(Ye*p),b=new Float32Array(p),M=new Int32Array(p);for(let _=0;_<Ye;_++){const x=e[n+_],k=_<3&&s===1,F=_<3&&s===2,D=k?4:2,V=_*p,K=B=>{if(k)return S.getFloat32(B,!0);const Y=S.getInt16(B,!0);return F?Y/5e3:Y};if(x===0){for(let B=0;B<p;B++){const Y=K(f+B*D);y[V+B]=_>=3?Y*Ps:Y}f+=p*D}else if(x===1){const B=K(f),Y=_>=3?B*Ps:B;for(let z=0;z<p;z++)y[V+z]=Y;f+=D}else{const B=m[_];let Y=0;for(let j=0;j<p;j++)wg(e,B,j)&&(M[Y]=j,b[Y]=K(f+Y*D),Y++);if(f+=x*D,Y===0)continue;const z=b[0];for(let j=0;j<=M[0];j++)y[V+j]=_>=3?z*Ps:z;for(let j=0;j<Y-1;j++){const q=M[j],at=M[j+1],lt=b[j];let Q=b[j+1]-lt;_>=3&&(Q>32768?Q-=65536:Q<-32768&&(Q+=65536));const rt=at-q;for(let ot=q;ot<=at;ot++){const _t=lt+Q*((ot-q)/rt);y[V+ot]=_>=3?_t*Ps:_t}}const et=b[Y-1];for(let j=M[Y-1];j<p;j++)y[V+j]=_>=3?et*Ps:et}}let T=1/0,P=-1/0;for(let _=0;_<p;_++){const x=y[p+_];x<T&&(T=x),x>P&&(P=x)}const C=y[2*p+(p-1)]-y[2*p];return{bank:s,id:t,frameCount:p,channels:y,rootYMin:T,rootYMax:P,rootZDelta:C}}function oc(s,t,e){const n=new Map;if(!t||t.byteLength<64)return n;const i=new DataView(t.buffer,t.byteOffset,t.byteLength),a=i.getUint32(0,!0);if(a<=e||a>=e+t.byteLength)return n;const r=a-e>>>2,o=new Uint32Array(r),c=new Set;for(let d=0;d<r;d++){const h=i.getUint32(d*4,!0);o[d]=h,h>=e&&h<e+t.byteLength&&c.add(h)}const l=Array.from(c).sort((d,h)=>d-h),u=new Map;for(let d=0;d<l.length-1;d++)u.set(l[d],l[d+1]);for(let d=0;d<r;d++){const h=o[d],p=u.get(h);if(p===void 0||p<=h)continue;const v=Eg(s,d,t,h-e,p-e);v&&n.set(d,v)}return n}function Tg(s){const t=performance.now(),e=oc(1,s.motionBank1,1048576),n=oc(2,s.motionBank2,2097152),i=s.motionBank1,a=s.motionBank2;if(i&&a&&i.byteLength>=64&&a.byteLength>=64){const r=new DataView(i.buffer,i.byteOffset,i.byteLength),o=new DataView(a.buffer,a.byteOffset,a.byteLength),c=r.getUint32(0,!0),l=o.getUint32(0,!0);if(c>1048576&&c<1048576+i.byteLength&&l>2097152&&l<2097152+a.byteLength){const u=c-1048576>>>2,d=l-2097152>>>2,h=new Map;for(let p=0;p<u;p++){const v=e.get(p);v&&h.set(r.getUint32(p*4,!0),v)}for(let p=0;p<d;p++){if(n.has(p))continue;const v=o.getUint32(p*4,!0);if(v>=1048576&&v<2097152){const g=h.get(v);g&&n.set(p,{...g,bank:2,id:p})}}}}return{bank1:e,bank2:n,totalDecoded:e.size+n.size,decodeTimeMs:performance.now()-t}}const Le=new Ie,Zi=new Ie,Vn=new Pe,Qi=new Pe;function fn(s,t,e,n,i,a,r,o){const c=s[e*t+n],l=s[(e+1)*t+n],u=s[(e+2)*t+n];if(a<=1e-4||n===i){o[e]=c,o[e+1]=l,o[e+2]=u;return}const d=s[e*t+i],h=s[(e+1)*t+i],p=s[(e+2)*t+i];r==="YXZ"?(Le.set(c,l,u,"YXZ"),Zi.set(d,h,p,"YXZ"),Vn.setFromEuler(Le),Qi.setFromEuler(Zi),Vn.slerp(Qi,a),Le.setFromQuaternion(Vn,"YXZ"),o[e]=Le.x,o[e+1]=Le.y,o[e+2]=Le.z):r==="XZY"?(Le.set(c,l,-u,"XZY"),Zi.set(d,h,-p,"XZY"),Vn.setFromEuler(Le),Qi.setFromEuler(Zi),Vn.slerp(Qi,a),Le.setFromQuaternion(Vn,"XZY"),o[e]=Le.x,o[e+1]=Le.y,o[e+2]=-Le.z):(Le.set(c,-u,l,"XYZ"),Zi.set(d,-p,h,"XYZ"),Vn.setFromEuler(Le),Qi.setFromEuler(Zi),Vn.slerp(Qi,a),Le.setFromQuaternion(Vn,"XYZ"),o[e]=Le.x,o[e+1]=Le.z,o[e+2]=-Le.y)}function fa(s,t,e){let n=t-s;return n>Math.PI?n-=Math.PI*2:n<-Math.PI&&(n+=Math.PI*2),s+n*e}function Sh(s,t,e,n){const i=s.frameCount,a=s.channels;if(i<=1){for(let u=0;u<Ye;u++)n[u]=a[u*i];return}let r=t;e?r=(r%i+i)%i:r=Math.max(0,Math.min(i-1.0001,r));const o=Math.floor(r),c=e?(o+1)%i:Math.min(i-1,o+1),l=r-o;for(let u=0;u<3;u++){const d=u*i;n[u]=a[d+o]+(a[d+c]-a[d+o])*l}fn(a,i,3,o,c,l,"YXZ",n),fn(a,i,6,o,c,l,"XZY",n),fn(a,i,9,o,c,l,"XZY",n),fn(a,i,12,o,c,l,"XZY",n),n[15]=fa(a[15*i+o],a[15*i+c],l),fn(a,i,16,o,c,l,"XZY",n),fn(a,i,19,o,c,l,"XZY",n),n[22]=fa(a[22*i+o],a[22*i+c],l),fn(a,i,23,o,c,l,"XZY",n),fn(a,i,26,o,c,l,"XZY",n),fn(a,i,29,o,c,l,"XZY",n),n[32]=fa(a[32*i+o],a[32*i+c],l),fn(a,i,33,o,c,l,"XZY",n),fn(a,i,36,o,c,l,"XZY",n),n[39]=fa(a[39*i+o],a[39*i+c],l),fn(a,i,40,o,c,l,"XZY",n)}const ie={idle:18,walkFwd:30,walkBack:32,dashFwd:129,backstep:130,crouch:19,guardHigh:21,guardLow:24,jump:11,p1:0,p3:22,k:1,jp:13,jk:14,hitHigh:54,hitLow:56,juggle:26,knockdown:117,getup:27,ringout:72},Pg=[{bank:1,id:18,label:"B1 #18 — Idle Fighting Stance (30f)"},{bank:1,id:0,label:"B1 #0 — Standing Jab P (12f)"},{bank:1,id:1,label:"B1 #1 — High Side Kick K (25f)"},{bank:1,id:2,label:"B1 #2 — Forward Stepping Punch (16f)"},{bank:1,id:3,label:"B1 #3 — Forward Stepping Kick (25f)"},{bank:1,id:5,label:"B1 #5 — Spinning / Back Kick (25f)"},{bank:1,id:6,label:"B1 #6 — Crouching Low Punch (14f)"},{bank:1,id:7,label:"B1 #7 — Crouching Low Sweep (25f)"},{bank:1,id:8,label:"B1 #8 — Heavy Rising Strike (33f)"},{bank:1,id:10,label:"B1 #10 — Forward Dash (25f)"},{bank:1,id:11,label:"B1 #11 — VF1 High Jump 2.11m (40f)"},{bank:1,id:19,label:"B1 #19 — Crouching Stance (30f)"},{bank:1,id:26,label:"B1 #26 — Knockdown Launch Back (30f)"},{bank:1,id:27,label:"B1 #27 — Knockdown Get-Up (30f)"},{bank:1,id:30,label:"B1 #30 — Walk Forward (16f)"},{bank:1,id:32,label:"B1 #32 — Walk Backward (16f)"},{bank:1,id:36,label:"B1 #36 — Shoulder Throw (40f)"},{bank:1,id:21,label:"B1 #21 — Standing High Guard (5f)"},{bank:1,id:72,label:"B1 #72 — Ring-Out Fall Tumble (25f)"},{bank:1,id:106,label:"B1 #106 — Upright Victory Pose (90f)"},{bank:1,id:179,label:"B1 #179 — Victory Martial Arts Kata (90f)"}],Oe=[{id:"akira",name:"Akira Yuki (結城 晶)",bankIndex:0,baseObjectIndex:449,defaultPaletteId:"vf1-arcade",description:"Bank 0 #449–#464 + 白鉢巻(#465)・黒帯(#466–#467) — 八極拳",neckYScale:.99,hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"head",anchor:[-.016,.138,-.106],basePitchX:.3,baseYawY:-.24,objectIds:[465,465,465],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2},{attachTo:"pelvis",anchor:[-.03,-.018,.116],basePitchX:-.1,baseYawY:-.18,objectIds:[466,467],stiffness:15,damping:1.9,inertia:5}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.75,.75]},{id:"pai",name:"Pai Chan (パイ・チェン)",bankIndex:0,baseObjectIndex:194,defaultPaletteId:"vf1-arcade",description:"Bank 0 #194–#209 + 帽子(#210) + 髪飾り房(#212–#221) — 燕青拳",partFallback:{12:{bank:0,obj:133},13:{bank:0,obj:134}},headProp:{objectId:210,pos:[0,.179,-.01],rot:[Math.PI-.04,0,0],scale:8.6,scaleVec:[8.6,12.2,12.4]},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau",name:"Lau Chan (ラウ・チェン)",bankIndex:0,baseObjectIndex:51,defaultPaletteId:"vf1-arcade",description:"Bank 0 #51–#66 + 辮髪チェーン(#67×5+#72) — 虎燕拳",partFallback:{6:{bank:0,obj:58},7:{bank:0,obj:57}},headZOffset:.02,hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf",name:"Wolf Hawkfield (ウルフ)",bankIndex:0,baseObjectIndex:158,defaultPaletteId:"vf1-arcade",description:"Bank 0 #158–#173 + 後ろ髪(#176×2+#177) — プロレス",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry",name:"Jeffry McWild (ジェフリー)",bankIndex:0,baseObjectIndex:73,defaultPaletteId:"vf1-arcade",description:"Bank 0 #73–#88 + ドレッド房(#89×3) — 褐色肌・髭・パンクラチオン",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage",name:"Kage-Maru (影丸)",bankIndex:0,baseObjectIndex:90,defaultPaletteId:"vf1-arcade",description:"Bank 0 #90–#105 + 素顔頭部(#108) + 着脱額当て(#107) + 垂れ(#110–#120) — 葉隠流柔術",partFallback:{5:{bank:0,obj:108}},headProp:{objectId:107,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:.85},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[110,111,112,113,114],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[116,117,118,119,120],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah",name:"Sarah Bryant (サラ)",bankIndex:0,baseObjectIndex:121,defaultPaletteId:"vf1-arcade",description:"Bank 0 #121–#136 + ポニーテール(#137–#141×6節 V60 ROM準拠) — マーシャルアーツ",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky",name:"Jacky Bryant (ジャッキー)",bankIndex:0,baseObjectIndex:142,defaultPaletteId:"vf1-arcade",description:"Bank 0 #142–#157 — 逆立て金髪・黒タンクトップ・截拳道",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"dural",name:"Dural (デュラル)",bankIndex:0,baseObjectIndex:222,defaultPaletteId:"dural-chrome",description:"Bank 0 #222–#237 — 全身クローム金属シェーディング（bit 18 / 0x105）",headZOffset:.012,handMorphBank1:{rightStart:598,leftStart:614,frameCount:16,forceChrome:!0},stanceHandOpen:[.85,.85]},{id:"akira-2p",name:"Akira Yuki 2P (結城 晶 2P)",bankIndex:0,baseObjectIndex:468,defaultPaletteId:"vf1-arcade",description:"Bank 0 #468–#483 — 2P カラー衣装バリエーション",hairChains:[{attachTo:"head",anchor:[.016,.138,-.106],basePitchX:.38,baseYawY:.24,objectIds:[465,465,465],stiffness:13,damping:1.75,inertia:5.4},{attachTo:"pelvis",anchor:[.03,-.018,.116],basePitchX:-.14,baseYawY:.18,objectIds:[466,466,466],stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.75,.75]},{id:"pai-2p",name:"Pai Chan 2P (パイ・チェン 2P)",bankIndex:0,baseObjectIndex:365,defaultPaletteId:"vf1-arcade",description:"Bank 0 #365–#382 — 2P ピンク＆イエロー衣装 + 2P帽子(#368) + 髪飾り房",partFallback:{3:{bank:0,obj:369},4:{bank:0,obj:370},5:{bank:0,obj:378},6:{bank:0,obj:372},7:{bank:0,obj:373},8:{bank:0,obj:374},9:{bank:0,obj:375},10:{bank:0,obj:376},11:{bank:0,obj:377},12:{bank:0,obj:379},13:{bank:0,obj:380},14:{bank:0,obj:381},15:{bank:0,obj:382}},headProp:{objectId:368,pos:[0,.162,.018],rot:[Math.PI-.08,0,0],scale:1.15},hairChains:[{attachTo:"head",anchor:[.082,.115,-.048],basePitchX:.22,baseYawY:.28,objectIds:[212,214,216,218,220],stiffness:13,damping:1.8,inertia:5.2},{attachTo:"head",anchor:[-.082,.115,-.048],basePitchX:.22,baseYawY:-.28,objectIds:[213,215,217,219,221],stiffness:13,damping:1.8,inertia:5.2}],handMorphBank1:{rightStart:598,leftStart:614,frameCount:16},stanceHandOpen:[.85,.85]},{id:"lau-2p",name:"Lau Chan 2P (ラウ・チェン 2P)",bankIndex:0,baseObjectIndex:383,defaultPaletteId:"vf1-arcade",description:"Bank 0 #383–#398 — 2P ゴールド＆ブラック衣装 + 辮髪チェーン",partFallback:{6:{bank:0,obj:390},7:{bank:0,obj:389}},headZOffset:.02,hairChains:[{attachTo:"head",anchor:[0,.145,-.105],basePitchX:.34,objectIds:[67,67,67,67,67,72],segSpacingScale:.86,stiffness:14,damping:1.85,inertia:5.2}],handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.9,.9]},{id:"wolf-2p",name:"Wolf Hawkfield 2P (ウルフ 2P)",bankIndex:0,baseObjectIndex:270,defaultPaletteId:"vf1-arcade",description:"Bank 0 #270–#285 — 2P ブラック＆シルバー衣装 + 後ろ髪",hairChains:[{attachTo:"head",anchor:[0,.148,-.106],basePitchX:.36,objectIds:[176,176,177],segSpacingScale:.92,meshScale:1.05,stiffness:16,damping:2,inertia:4.8}],handMorphBank1:{rightStart:374,leftStart:406,frameCount:32},stanceHandOpen:[.75,.75]},{id:"jeffry-2p",name:"Jeffry McWild 2P (ジェフリー 2P)",bankIndex:0,baseObjectIndex:302,defaultPaletteId:"vf1-arcade",description:"Bank 0 #302–#317 — 2P ダークグリーンパンツ衣装 + ドレッド房",hairChains:[{attachTo:"head",anchor:[0,.152,-.075],basePitchX:2.05,objectIds:[89],meshScale:.8,springUp:!0,stiffness:42,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.207,-.04],basePitchX:2.48,objectIds:[89],meshScale:.8,springUp:!0,stiffness:44,damping:.84,inertia:.4},{attachTo:"head",anchor:[0,.242,-.005],basePitchX:2.86,objectIds:[89],meshScale:.8,springUp:!0,stiffness:46,damping:.84,inertia:.4}],handMorphBank1:{rightStart:502,leftStart:534,frameCount:32},stanceHandOpen:[.2,.2]},{id:"kage-2p",name:"Kage-Maru 2P (影丸 2P)",bankIndex:0,baseObjectIndex:334,defaultPaletteId:"vf1-arcade",description:"Bank 0 #334–#364 — 2P 漆黒忍装束 + 素顔頭部(#347) + 着脱額当て(#337) + 垂れ(#352–#362)",partFallback:{3:{bank:0,obj:338},4:{bank:0,obj:339},5:{bank:0,obj:347},6:{bank:0,obj:341},7:{bank:0,obj:342},8:{bank:0,obj:343},9:{bank:0,obj:344},10:{bank:0,obj:345},11:{bank:0,obj:346},12:{bank:0,obj:348},13:{bank:0,obj:349},14:{bank:0,obj:350},15:{bank:0,obj:351}},headProp:{objectId:337,pos:[0,.16,.108],rot:[Math.PI,0,0],scale:8.5},hairChains:[{attachTo:"head",anchor:[.022,.165,-.118],basePitchX:.42,baseYawY:.22,objectIds:[352,353,354,355,356],detachWithHeadProp:!0,stiffness:11,damping:1.55,inertia:6.2},{attachTo:"head",anchor:[-.022,.165,-.118],basePitchX:.32,baseYawY:-.22,objectIds:[358,359,360,361,362],detachWithHeadProp:!0,stiffness:12,damping:1.65,inertia:6}],handMorphBank1:{rightStart:64,leftStart:96,frameCount:32},stanceHandOpen:[.8,.8]},{id:"sarah-2p",name:"Sarah Bryant 2P (サラ 2P)",bankIndex:0,baseObjectIndex:318,defaultPaletteId:"vf1-arcade",description:"Bank 0 #318–#333 — 2P ダークネイビー＆ブラック衣装 + ポニーテール(6節 V60 ROM準拠)",hairChains:[{attachTo:"head",anchor:[0,.194,-.112],basePitchX:.62,objectIds:[137,138,139,140,140,141],stepLengths:[.05,.064,.074,.076,.076,.076],meshScale:.96,stiffness:11,damping:.89,inertia:1}],handMorphBank1:{rightStart:566,leftStart:582,frameCount:16},stanceHandOpen:[.55,.55]},{id:"jacky-2p",name:"Jacky Bryant 2P (ジャッキー 2P)",bankIndex:0,baseObjectIndex:286,defaultPaletteId:"vf1-arcade",description:"Bank 0 #286–#301 — 2P ダーククリムゾン衣装",handMorphBank1:{rightStart:438,leftStart:470,frameCount:32},stanceHandOpen:[.35,.35]},{id:"siba-unused",name:"[未実装] Siba (シバ・アラビア拳法)",bankIndex:0,baseObjectIndex:178,defaultPaletteId:"vf1-arcade",description:"Bank 0 #178–#193 — 開発終盤でアキラと差し替えられた幻のボツキャラ",handMorphBank1:{rightStart:310,leftStart:342,frameCount:32},stanceHandOpen:[.55,.45]},{id:"beta-b1-278",name:"[試作] Beta Fighter A (Bank 1 #278)",bankIndex:1,baseObjectIndex:278,defaultPaletteId:"vf1-arcade",description:"Bank 1 #278–#293 — ROM内に残存する試作モデルA",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]},{id:"beta-b1-294",name:"[試作] Beta Fighter B (Bank 1 #294)",bankIndex:1,baseObjectIndex:294,defaultPaletteId:"vf1-arcade",description:"Bank 1 #294–#309 — 胸傷のある試作モデルB",handMorphBank1:{rightStart:0,leftStart:32,frameCount:32},stanceHandOpen:[.5,.5]}],lc=8;function cc(s,t,e,n,i,a,r,o,c,l,u){var Nt,ae,N,ut,$,it,bt,gt,Bt,me;const d=t.byBank[e.bankIndex],h=e.baseObjectIndex,p=[],v=[],g=[],m=[];let f=0,S=0;const y=Kt=>{var De,He;const It=(De=e.partFallback)==null?void 0:De[Kt];if(It){const le=(He=t.byBank[It.bank])==null?void 0:He[It.obj];if(le)return{bankIdx:It.bank,meta:le}}const se=h+Kt,Ht=se>=0&&se<d.length?d[se]:null;return Ht?{bankIdx:e.bankIndex,meta:Ht}:null},b={polyColorIndices:s.polyColorIndices,romPaletteRgb555:s.romPaletteRgb555,useTrueRomColors:n.id!=="material-debug"},M=(Kt,It,se,Ht,De,He=0,le=0,en=0,be=!0,Fe=!1,pe=1)=>{const qe=s.polyBanks[Kt],ye=Wa(qe,It,n,b);if(pe!==1){const H=ye.geometry.getAttribute("position");if(H){for(let U=0;U<H.count;U++)H.setXYZ(U,H.getX(U)*pe,H.getY(U)*pe,H.getZ(U)*pe);H.needsUpdate=!0,ye.geometry.computeBoundingBox(),ye.geometry.computeBoundingSphere()}const G=ye.normalLines.getAttribute("position");if(G){for(let U=0;U<G.count;U++)G.setXYZ(U,G.getX(U)*pe,G.getY(U)*pe,G.getZ(U)*pe);G.needsUpdate=!0}}if(Fe){const H=ye.geometry.getAttribute("aM1Flags"),G=ye.geometry.getAttribute("color");if(H&&G){for(let U=0;U<H.count;U++)H.setY(U,1),G.setXYZ(U,.96,.98,1);H.needsUpdate=!0,G.needsUpdate=!0}}const Jn=e.id==="sarah"&&Kt===0&&It.objectIndex===126||e.id==="sarah-2p"&&Kt===0&&It.objectIndex===323,Rn=e.id==="lau"&&Kt===0&&It.objectIndex===56||e.id==="lau-2p"&&Kt===0&&It.objectIndex===388,yn=e.id==="wolf"&&Kt===0&&It.objectIndex===163||e.id==="wolf-2p"&&Kt===0&&It.objectIndex===275,vi=e.id==="jeffry"&&Kt===0&&It.objectIndex===78,Cn=e.id==="pai-2p"&&Kt===0&&It.objectIndex===378;if(Jn||Rn||yn||vi||Cn){const H=ye.geometry,G=H.getAttribute("position"),U=H.getAttribute("normal"),st=H.getAttribute("color"),dt=H.getAttribute("aM1Flags");if(G&&st){const xt=Math.floor(G.count/3),Mt=[];for(let At=0;At<xt;At++){const Rt=At*3,kt=(G.getX(Rt)+G.getX(Rt+1)+G.getX(Rt+2))/3;if(Jn){let Gt=!1;for(let Yt=0;Yt<3;Yt++){const ce=Rt+Yt;st.getZ(ce)>.7&&st.getX(ce)<.65&&(Gt=!0)}if(kt<-.115&&!Gt)continue}else if(Rn){if(kt<-.108)continue}else if(yn){if(kt<-.112)continue}else if(vi){if(At>=380&&At<=727||At>=1099)continue}else if(Cn&&At>=740&&At<=1146){const Gt=(G.getY(Rt)+G.getY(Rt+1)+G.getY(Rt+2))/3,Yt=(G.getZ(Rt)+G.getZ(Rt+1)+G.getZ(Rt+2))/3;if(Math.abs(Gt)>.095||Yt<.095||kt<-.085)continue}Mt.push(At)}if(Mt.length<xt){const At=Mt.length*3,Rt=new Float32Array(At*3),kt=U?new Float32Array(At*3):null,Gt=new Float32Array(At*3),Yt=dt?new Float32Array(At*dt.itemSize):null,ce=dt?dt.itemSize:0;for(let ue=0;ue<Mt.length;ue++){const ne=Mt[ue]*3,Ft=ue*3;for(let Me=0;Me<3;Me++){const Xt=ne+Me,Se=Ft+Me;if(Rt[Se*3]=G.getX(Xt),Rt[Se*3+1]=G.getY(Xt),Rt[Se*3+2]=G.getZ(Xt),kt&&U&&(kt[Se*3]=U.getX(Xt),kt[Se*3+1]=U.getY(Xt),kt[Se*3+2]=U.getZ(Xt)),Gt[Se*3]=st.getX(Xt),Gt[Se*3+1]=st.getY(Xt),Gt[Se*3+2]=st.getZ(Xt),Yt&&dt)for(let Mn=0;Mn<ce;Mn++)Yt[Se*ce+Mn]=dt.array[Xt*ce+Mn]}}H.setAttribute("position",new Te(Rt,3)),kt&&H.setAttribute("normal",new Te(kt,3)),H.setAttribute("color",new Te(Gt,3)),Yt&&H.setAttribute("aM1Flags",new Te(Yt,ce)),H.computeBoundingSphere()}}}p.push(ye.geometry,ye.normalLines),be&&(f+=ye.emittedTriangles,S++);const Ge=new re;Ge.position.set(He,le,en),Ge.rotation.set(se,Ht,De);const Ui=new fe(ye.geometry,i);Ui.frustumCulled=!1,Ge.add(Ui);const Ln=new fe(ye.geometry,r);Ln.visible=c,Ln.frustumCulled=!1,Ln.matrixAutoUpdate=!1,Ge.add(Ln),v.push(Ln);const E=new fe(ye.geometry,a);E.visible=l,E.frustumCulled=!1,Ge.add(E),g.push(E);const O=new Ga(ye.normalLines,o);return O.visible=u,O.frustumCulled=!1,O.matrixAutoUpdate=!1,Ge.add(O),m.push(O),Ge},T=(Kt,It,se,Ht,De,He=0,le=0,en=0)=>{const be=y(It);if(!be)return null;const Fe=Math.max(be.meta.sizeX,be.meta.sizeY,be.meta.sizeZ),pe=It===5&&Fe>0&&Fe<.08?10:1,qe=M(be.bankIdx,be.meta,se,Ht,De,He,le,en,!0,!1,pe);return Kt.add(qe),be.meta},P=(Kt,It,se)=>{const Ht=e.handMorphBank1,De=t.byBank[1];if(Ht&&De){const He=se==="L"?Ht.leftStart:Ht.rightStart,le=Ht.frameCount-1,en=[];for(let be=0;be<lc;be++){const Fe=Math.round(be/(lc-1)*le),pe=De[He+Fe];if(!pe)continue;const qe=M(1,pe,Math.PI,0,0,0,0,0,be===0,Ht.forceChrome??!1);qe.visible=be===0,Kt.add(qe),en.push(qe)}if(en.length>=2)return{holders:en,activeIdx:0,currentOpen:0}}return T(Kt,It,Math.PI,0,0),null},C=((Nt=y(8))==null?void 0:Nt.meta)??null,_=((ae=y(11))==null?void 0:ae.meta)??null,x=((N=y(9))==null?void 0:N.meta)??null,k=((ut=y(3))==null?void 0:ut.meta)??null,F=(($=y(0))==null?void 0:$.meta)??null,D=((it=y(6))==null?void 0:it.meta)??null,V=((bt=y(14))==null?void 0:bt.meta)??null,K=C?Math.max(.11,C.maxX*.56):.14,B=_?_.maxX:.4,Y=_?Math.max(.32,_.maxX*.94):.39,z=B*.85,et=_?Math.max(.14,_.sizeZ*.44):.185,j=C?Math.max(.085,C.sizeZ*.29):.105,q=x?Math.max(.35,x.maxX*.9):.4,at=k?Math.max(.38,k.maxX*.9):.41,lt=F?Math.max(.06,F.maxY*.92):.1,X=D?Math.max(.24,D.maxX*.88):.26,Q=V?Math.max(.18,V.maxX*.88):.2,rt=K+q+at+lt,ot=new re,_t=new re;_t.rotation.y=Math.PI,ot.add(_t);const wt=new re;wt.rotation.order="YXZ",wt.position.set(0,rt*.88,0),_t.add(wt);const Lt=Math.PI,Wt=new _e().makeBasis(new I(0,1,0),new I(0,0,1),new I(1,0,0)),Tt=new Ie().setFromRotationMatrix(Wt),Zt=new _e().makeBasis(new I(0,0,-1),new I(-1,0,0),new I(0,1,0)),L=new Ie().setFromRotationMatrix(Zt),Ot=new re;Ot.rotation.order="XZY",wt.add(Ot),T(Ot,11,Math.PI,0,0,0,0,0);const Ct=new re;Ct.rotation.order="XZY";const Ut=e.neckYScale?Y*e.neckYScale:B-.008;Ct.position.set(Ut,-(e.headZOffset??.012),0),Ot.add(Ct),T(Ct,5,0,0,0,0,0,0);const St=[],Vt=new re;Vt.rotation.copy(Tt),Ct.add(Vt);let Et=null;if(e.headProp){const Kt=(gt=t.byBank[0])==null?void 0:gt[e.headProp.objectId];if(Kt){const It=M(0,Kt,e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2],e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2],!0,!1),se=e.headProp.scaleVec??[e.headProp.scale,e.headProp.scale,e.headProp.scale];It.scale.set(se[0],se[1],se[2]),Vt.add(It),Et={mesh:It,restParent:Vt,restPos:new I(e.headProp.pos[0],e.headProp.pos[1],e.headProp.pos[2]),restRot:new Ie(e.headProp.rot[0],e.headProp.rot[1],e.headProp.rot[2]),restScale:e.headProp.scale,restScaleVec:new I(se[0],se[1],se[2]),detached:!1,worldPos:new I,worldVel:new I,angVel:new I,settled:!1}}}const A=new re;A.rotation.order="XZY",A.position.set(z,0,-et),Ot.add(A),T(A,7,Math.PI,0,0);const w=new re;w.position.set(X,0,0),A.add(w),T(w,15,Math.PI,0,0);const W=new re;W.rotation.order="XZY",W.position.set(Q,0,0),w.add(W);const J=P(W,13,"L"),tt=new re;tt.rotation.order="XZY",tt.position.set(z,0,+et),Ot.add(tt),T(tt,6,Math.PI,0,0);const Z=new re;Z.position.set(X,0,0),tt.add(Z),T(Z,14,Math.PI,0,0);const vt=new re;vt.rotation.order="XZY",vt.position.set(Q,0,0),Z.add(vt);const ft=P(vt,12,"R"),ct=new re;ct.rotation.order="XZY",wt.add(ct),T(ct,8,Math.PI,0,0,0,0,0);const Dt=new re;if(Dt.rotation.copy(L),ct.add(Dt),e.hairChains){const Kt=s.polyBanks[0],It=t.byBank[0];for(let se=0;se<e.hairChains.length;se++){const Ht=e.hairChains[se],De=Ht.attachTo??"head";let He=De==="pelvis"?Dt:Vt;for(let le=0;le<Ht.objectIds.length;le++){const en=Ht.objectIds[le],be=It[en];if(!be)continue;const Fe=Wa(Kt,be,n,b);p.push(Fe.geometry,Fe.normalLines),f+=Fe.emittedTriangles,S++;const pe=new re;pe.rotation.order="YXZ";const qe=le===0?Ht.basePitchX:.04,ye=le===0?Ht.baseYawY??0:0,Jn=Ht.segSpacingScale??.88,Rn=Ht.meshScale??1;if(le===0)pe.position.set(Ht.anchor[0],Ht.anchor[1],Ht.anchor[2]),pe.rotation.set(qe,ye,0);else{const st=It[Ht.objectIds[le-1]],dt=(Bt=Ht.stepLengths)==null?void 0:Bt[le-1],xt=dt!==void 0?dt:st?Math.max(.036,st.maxY*Jn*Rn):.065;pe.position.set(0,-xt,0)}He.add(pe);const yn=new re;yn.rotation.set(Math.PI,0,0),Rn!==1&&yn.scale.setScalar(Rn);const vi=new fe(Fe.geometry,i);vi.frustumCulled=!1,yn.add(vi);const Cn=new fe(Fe.geometry,r);Cn.visible=c,Cn.frustumCulled=!1,Cn.matrixAutoUpdate=!1,yn.add(Cn),v.push(Cn);const Ge=new Ga(Fe.normalLines,o);Ge.visible=u,Ge.frustumCulled=!1,Ge.matrixAutoUpdate=!1,yn.add(Ge),m.push(Ge),pe.add(yn);const Ui=De==="pelvis"?Dt:Vt,Ln=(me=Ht.stepLengths)==null?void 0:me[le],E=Ln!==void 0?Ln:Math.max(.036,(be.maxY>.005?be.maxY:.075)*Jn*Rn),O=new I(0,-1,0).applyEuler(new Ie(Ht.basePitchX*(le===0?1:Math.pow(.7,le)),Ht.baseYawY??0,0,"YXZ")).normalize(),H=Ht.stiffness??12,G=Ht.damping??.89,U=Ht.inertia??1;St.push({node:pe,parentNode:He,anchorNode:Ui,attachTo:De,detachWithHeadProp:Ht.detachWithHeadProp??!1,basePitchX:qe,baseYawY:ye,linkIndex:le,chainId:se,segLen:E,restDirLocal:O,tipWorld:new I,prevTipWorld:new I,hasVerletInit:!1,angleX:qe,angleZ:0,velX:0,velZ:0,stiffness:H,damping:G,inertia:U,springUp:Ht.springUp??!1}),He=pe}}}const nt=new re;nt.rotation.order="XZY",nt.position.set(K,0,-j),ct.add(nt),T(nt,10,Math.PI,0,0);const mt=new re;mt.position.set(q,0,0),nt.add(mt),T(mt,4,Math.PI,0,0);const yt=new re;yt.rotation.order="XZY",yt.position.set(at,0,0),mt.add(yt),T(yt,1,0,0,Lt);const Pt=new re;Pt.rotation.order="XZY",Pt.position.set(K,0,+j),ct.add(Pt),T(Pt,9,Math.PI,0,0);const ht=new re;ht.position.set(q,0,0),Pt.add(ht),T(ht,3,Math.PI,0,0);const zt=new re;return zt.rotation.order="XZY",zt.position.set(at,0,0),ht.add(zt),T(zt,0,0,0,Lt),{def:e,root:ot,motionRoot:_t,rootPose:wt,joints:{pelvis:ct,torso:Ot,head:Ct,shoulderL:A,elbowL:w,wristL:W,shoulderR:tt,elbowR:Z,wristR:vt,hipL:nt,kneeL:mt,ankleL:yt,hipR:Pt,kneeR:ht,ankleR:zt},headProp:Et,hairLinks:St,hairPhysics:{prevHeadPos:new I,prevHeadVel:new I,prevHeadForward:new I(0,0,1),prevPelvisPos:new I,prevPelvisVel:new I,prevPelvisForward:new I(0,0,1),initialized:!1},handMorphL:J,handMorphR:ft,basePelvisY:rt,footSoleDepth:lt,blendChannels:new Float32Array(Ye),blendQuats:Array.from({length:12},()=>new Pe),hasBlendInit:!1,totalTriangles:f,partCount:S,geometries:p,wireMeshes:v,shadowMeshes:g,normalLines:m,dispose:()=>{for(const Kt of p)Kt.dispose()}}}function hc(s,t,e){if(!s||s.holders.length<2)return;const n=Math.max(0,Math.min(1,t));s.currentOpen+=(n-s.currentOpen)*e;const i=Math.round(s.currentOpen*(s.holders.length-1));i!==s.activeIdx&&(s.holders[s.activeIdx].visible=!1,s.holders[i].visible=!0,s.activeIdx=i)}function Pi(s,t,e,n=.28){hc(s.handMorphL,t,n),hc(s.handMorphR,e,n)}const dc=new Pe,oi=new Pe,uc=new I,pc=new I,fc=new Pe,mc=new I,gc=new Pe,vc=new Ie;function kg(s,t,e,n,i){const a=s.headProp;if(!(!a||a.detached)){s.root.updateMatrixWorld(!0),a.mesh.getWorldPosition(a.worldPos),a.mesh.getWorldQuaternion(fc),a.mesh.getWorldScale(mc),t.add(a.mesh),a.mesh.position.copy(a.worldPos),a.mesh.quaternion.copy(fc),a.mesh.scale.copy(mc),a.worldVel.set(e,n,i),a.angVel.set((Math.random()>.5?1:-1)*(8.5+Math.random()*5),(Math.random()-.5)*9,(Math.random()>.5?1:-1)*(6.5+Math.random()*4.5)),a.detached=!0,a.settled=!1;for(const r of s.hairLinks)r.detachWithHeadProp&&r.linkIndex===0&&(r.node.visible=!1)}}function Ag(s){const t=s.headProp;if(t){t.mesh.parent!==t.restParent&&t.restParent.add(t.mesh),t.mesh.position.copy(t.restPos),t.mesh.rotation.copy(t.restRot),t.mesh.scale.copy(t.restScaleVec),t.detached=!1,t.settled=!1,t.worldVel.set(0,0,0),t.angVel.set(0,0,0);for(const e of s.hairLinks)e.detachWithHeadProp&&e.linkIndex===0&&(e.node.visible=!0)}}function Rg(s,t){const e=s.headProp;if(!e||!e.detached||e.settled)return;const n=Math.min(Math.max(t,1/240),1/30);e.worldVel.y-=14.8*n,e.worldPos.addScaledVector(e.worldVel,n),vc.set(e.angVel.x*n,e.angVel.y*n,e.angVel.z*n),gc.setFromEuler(vc),e.mesh.quaternion.premultiply(gc).normalize();const a=Math.abs(e.worldPos.x)<4.05&&Math.abs(e.worldPos.z)<4.05?.05:-.48;e.worldPos.y<=a&&(e.worldPos.y=a,Math.abs(e.worldVel.y)>.55?(e.worldVel.y=-e.worldVel.y*.44,e.worldVel.x*=.68,e.worldVel.z*=.68,e.angVel.multiplyScalar(.55)):(e.worldVel.y=0,e.worldVel.x*=.78,e.worldVel.z*=.78,e.angVel.multiplyScalar(.7),e.worldVel.lengthSq()<.008&&e.angVel.lengthSq()<.04&&(e.settled=!0))),e.mesh.position.copy(e.worldPos)}const Cg=new I(0,-1,0),Lg=new I(0,1,0),Wn=new I,Ji=new I,ma=new I,Be=new I,We=new I,ks=new I,As=new I,Lr=new I,Ir=new I,ga=new I,gn=new I,ts=new Pe,Dr=new Pe,bc=new Pe;function es(s,t,e){gn.subVectors(s,t);const n=gn.lengthSq();n<e*e&&(n<1e-6?s.set(t.x,t.y,t.z-e):(gn.multiplyScalar(e/Math.sqrt(n)),s.copy(t).add(gn)))}function Fa(s,t){if(s.hairLinks.length===0)return;const e=Math.min(Math.max(t,1/240),1/30);s.root.updateMatrixWorld(!0),s.joints.head.getWorldPosition(ks),s.joints.head.getWorldQuaternion(dc),gn.set(0,0,.095).applyQuaternion(dc),ks.add(gn),s.joints.torso.getWorldPosition(As),s.joints.torso.getWorldQuaternion(oi),Lr.copy(As),Ir.copy(As),gn.set(.26,0,0).applyQuaternion(oi),As.add(gn),gn.set(.15,0,0).applyQuaternion(oi),Lr.add(gn),gn.set(.04,0,0).applyQuaternion(oi),Ir.add(gn),s.joints.pelvis.getWorldPosition(ga);const i=ga.y<0||ks.y<.05?-.49:s.root.position.y+.02,a=ks.y-i<.42,r=Math.pow(.88,e*60),o=e*e,c=.14*(e*60),l=c*c;for(let u=0;u<s.hairLinks.length;u++){const d=s.hairLinks[u],h=d.linkIndex===0,p=d.attachTo==="pelvis";if(Wn.copy(d.node.position).applyMatrix4(d.parentNode.matrixWorld),d.anchorNode.getWorldQuaternion(ts),Ji.copy(d.restDirLocal).applyQuaternion(ts).normalize(),!d.hasVerletInit||Wn.distanceToSquared(d.tipWorld)>2.25)d.tipWorld.copy(Wn).addScaledVector(Ji,d.segLen),d.prevTipWorld.copy(d.tipWorld),d.hasVerletInit=!0;else{ma.subVectors(d.tipWorld,d.prevTipWorld).multiplyScalar(r);const g=ma.lengthSq();if(g>l&&ma.multiplyScalar(c/Math.sqrt(g)),d.prevTipWorld.copy(d.tipWorld),d.tipWorld.add(ma),d.springUp)d.tipWorld.y-=2.2*o,d.tipWorld.addScaledVector(Ji,48*o);else{const m=p?13.5:10.2;d.tipWorld.y-=m*o;const S=(h?7.2:2.6)*(a?.15:1);d.tipWorld.addScaledVector(Ji,S*o)}}Be.subVectors(d.tipWorld,Wn);const v=Be.length();if(v>1e-5?Be.multiplyScalar(1/v):Be.copy(Ji),d.tipWorld.copy(Wn).addScaledVector(Be,d.segLen),d.parentNode.getWorldQuaternion(oi),oi.invert(),We.copy(Be).applyQuaternion(oi).normalize(),d.springUp){const g=Math.max(-1,Math.min(1,We.dot(d.restDirLocal))),m=Math.acos(g),f=.48;if(m>f){const S=f/m;We.lerpVectors(d.restDirLocal,We,S).normalize(),d.parentNode.getWorldQuaternion(ts),Be.copy(We).applyQuaternion(ts).normalize(),d.tipWorld.copy(Wn).addScaledVector(Be,d.segLen)}}else{const g=h?a?2.35:1.48:a?1.15:.78,m=Math.max(-1,Math.min(1,-We.y));if(Math.acos(m)>g){const S=Math.sin(g),y=Math.cos(g),b=Math.hypot(We.x,We.z);b>1e-5?We.set(We.x/b*S,-y,We.z/b*S):We.set(0,-y,-S),d.parentNode.getWorldQuaternion(ts),Be.copy(We).applyQuaternion(ts).normalize(),d.tipWorld.copy(Wn).addScaledVector(Be,d.segLen)}}if(!d.springUp)for(let g=0;g<3;g++){p?es(d.tipWorld,ga,.105):(es(d.tipWorld,ga,.122),es(d.tipWorld,Ir,.128),es(d.tipWorld,Lr,.132),es(d.tipWorld,As,.124),es(d.tipWorld,ks,.12)),d.tipWorld.y<i&&(d.tipWorld.y=i),Be.subVectors(d.tipWorld,Wn);const m=Be.length();m>1e-5?Be.multiplyScalar(1/m):Be.copy(Ji),d.tipWorld.copy(Wn).addScaledVector(Be,d.segLen)}We.copy(Be).applyQuaternion(oi).normalize(),Dr.setFromUnitVectors(Cg,We),d.baseYawY!==0?(bc.setFromAxisAngle(Lg,d.baseYawY),d.node.quaternion.copy(Dr).multiply(bc)):d.node.quaternion.copy(Dr),d.node.updateMatrixWorld(!1)}}const _c=new Float32Array(Ye),xc=new Ie,Fr=new Pe,va=new Pe,Li=new Pe;function Do(s,t,e,n,i,a,r){xc.set(t,e,n,i),Fr.setFromEuler(xc),r&&a<.999?s.slerp(Fr,a):s.copy(Fr)}function In(s,t,e,n,i,a,r,o){Do(t,e,n,i,a,r,o),s.quaternion.copy(t)}function wh(s,t,e,n,i){const a=(i==null?void 0:i.applyRootXZ)??!1,r=(i==null?void 0:i.applyRootY)??!0,o=(i==null?void 0:i.allowNegativeRootY)??!1,c=(i==null?void 0:i.blendAlpha)??1,l=s.hasBlendInit,u=s.blendChannels;if(l&&c<.999){for(let S=0;S<3;S++)u[S]+=(t[S]-u[S])*c;for(const S of[15,22,32,39]){let y=t[S]-u[S];y>Math.PI?y-=Math.PI*2:y<-Math.PI&&(y+=Math.PI*2),u[S]+=y*c}}else u.set(t);const d=s.basePelvisY/1.15,h=a?u[0]:0,p=r?o?u[1]*d:Math.max(.08,u[1]*d):s.basePelvisY*.84,v=a?-u[2]:0;s.rootPose.position.set(h,p,v);const g=s.blendQuats,m=s.joints;if(In(s.rootPose,g[0],t[3],t[4],-t[5],"YXZ",c,l),In(m.torso,g[1],t[6],t[7],-t[8],"XZY",c,l),In(m.head,g[2],t[9],t[10],-t[11],"XZY",c,l),In(m.shoulderR,g[3],t[12],t[13],-t[14],"XZY",c,l),m.elbowR.rotation.set(0,0,-u[15]),In(m.wristR,g[4],t[16],t[17],-t[18],"XZY",c,l),In(m.shoulderL,g[5],t[19],t[20],-t[21],"XZY",c,l),m.elbowL.rotation.set(0,0,-u[22]),In(m.wristL,g[6],t[23],t[24],-t[25],"XZY",c,l),In(m.pelvis,g[7],t[26],t[27],-t[28],"XZY",c,l),In(m.hipR,g[8],t[29],t[30],-t[31],"XZY",c,l),m.kneeR.rotation.set(0,0,-u[32]),In(m.hipL,g[10],t[36],t[37],-t[38],"XZY",c,l),m.kneeL.rotation.set(0,0,-u[39]),Do(g[9],t[33],t[34],-t[35],"XZY",c,l),va.copy(s.rootPose.quaternion).multiply(m.pelvis.quaternion).multiply(m.hipR.quaternion).multiply(m.kneeR.quaternion),Li.copy(va).invert(),m.ankleR.quaternion.copy(Li).multiply(g[9]),Do(g[11],t[40],t[41],-t[42],"XZY",c,l),va.copy(s.rootPose.quaternion).multiply(m.pelvis.quaternion).multiply(m.hipL.quaternion).multiply(m.kneeL.quaternion),Li.copy(va).invert(),m.ankleL.quaternion.copy(Li).multiply(g[11]),s.hasBlendInit=!0,((i==null?void 0:i.groundFeet)??!0)&&r&&u[1]>.52&&u[1]<1.35){s.root.updateMatrixWorld(!0),m.ankleL.getWorldPosition(uc),m.ankleR.getWorldPosition(pc);const S=Math.min(uc.y,pc.y)-s.footSoleDepth-s.root.position.y;Math.abs(S)<.35&&(s.rootPose.position.y-=S)}}function yc(s,t,e,n,i=!0,a=!1,r=1){const o=e*30;Sh(t,o,i,_c),wh(s,_c,e,n,{applyRootXZ:a,applyRootY:!0,blendAlpha:r,groundFeet:!0})}function ba(s,t,e,n,i,a,r=1/60){const[o]=s.def.stanceHandOpen??[.6,.6];if(t==="tpose"){const c=s.joints;s.rootPose.position.set(0,s.basePelvisY*.92,0),s.rootPose.rotation.set(0,0,0),c.torso.rotation.set(Math.PI*.5,Math.PI*.5,0,"XZY"),c.head.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),c.pelvis.rotation.set(-Math.PI*.5,Math.PI*.5,0,"XZY"),c.shoulderL.rotation.set(0,-Math.PI*.5,0,"XZY"),c.elbowL.rotation.set(0,0,0),c.wristL.rotation.set(0,0,0),c.shoulderR.rotation.set(0,Math.PI*.5,0,"XZY"),c.elbowR.rotation.set(0,0,0),c.wristR.rotation.set(0,0,0),c.hipL.rotation.set(0,0,0),c.kneeL.rotation.set(0,0,0),Li.copy(c.pelvis.quaternion).invert(),c.ankleL.quaternion.copy(Li),c.hipR.rotation.set(0,0,0),c.kneeR.rotation.set(0,0,0),c.ankleR.quaternion.copy(Li);const l=.5+.5*Math.sin(e*2.6);Pi(s,l,l,.35),Fa(s,r);return}if(a){yc(s,a,e,n,!0,!1,1);const c=.5+.5*Math.sin(e*3);Pi(s,c,c,.28),Fa(s,r);return}if(i&&i.bank1.size>0){const c={akira:[2,138],"akira-2p":[2,138],pai:[2,128],lau:[1,217],wolf:[1,211],jeffry:[1,227],kage:[1,232],sarah:[1,212],jacky:[1,212],dural:[1,18]};let l;if(t==="stance"){const u=c[s.def.id];u&&(l=u[0]===2?i.bank2.get(u[1]):i.bank1.get(u[1]))}if(!l){const u=t==="punch"?ie.p1:t==="kick"?ie.k:t==="guard"?ie.guardHigh:ie.idle;l=i.bank1.get(u)??i.bank1.get(ie.idle)}if(l){yc(s,l,e,n,!0,!1,1);const u=.5+.5*Math.sin(e*3.2);if(t==="punch"){const d=e*30%l.frameCount/l.frameCount,h=d>.12&&d<.72?0:o;Pi(s,h,h,.45)}else if(t==="kick")Pi(s,.95,.95,.35);else if(t==="guard")Pi(s,.15,.15,.3);else{const d=Math.max(.05,Math.min(1,o+(u-.5)*.35));Pi(s,d,d,.24)}Fa(s,r);return}}}const ns=[{id:"vf1-arcade",name:"VF1 Classic Arcade",description:"Model 1 風クラシック配色（肌・道着・帯・リング識別）",colors:[14205854,15251606,15921909,3107012,2369588,13187122,14198330,3967832,8162464,12099706,7243161,13088924,10729417,9402978,5139338,16777215],ambient:.28,diffuse:.82,specularBoost:.25},{id:"akira-1p",name:"Akira 1P (白道着)",description:"結城晶 1P カラー（白道着・黒帯・赤鉢巻）",colors:[14075816,15711894,16053752,2839976,1908260,13904940,15055170,3826841,15790322,12956307,9082278,14470064,10794440,8942684,3426654,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"akira-2p",name:"Akira 2P (青道着)",description:"2P ミラー対戦カラー（青道着・白帯）",colors:[13028822,15711894,2775224,1718650,2040362,15050026,15921909,4029020,3171272,10070200,7109776,12109010,9083824,6846086,2507896,16777215],ambient:.3,diffuse:.8,specularBoost:.2},{id:"dural-chrome",name:"Dural (金属鏡面)",description:"デュラル風シルバー・高コントラスト金属シェーディング",colors:[12109008,13161696,14476524,10135736,8161946,15002868,11057352,8951976,13688040,9741492,7899288,11583696,10267320,8425116,6846600,16777215],ambient:.22,diffuse:.9,specularBoost:.65},{id:"material-debug",name:"Material Slot ID Debug",description:"link[20:17] マテリアルスロット番号をビビッド色で可視化",colors:[9741240,3718648,16020150,4906624,16498468,16281969,10980346,3003583,16486972,15235577,8490232,3462041,16436245,16478597,6333946,16777215],ambient:.32,diffuse:.78,specularBoost:.15}],Mc={type:"change"},Qo={type:"start"},Eh={type:"end"},_a=new Xo,Sc=new ci,Ig=Math.cos(70*jd.DEG2RAD),ke=new I,Qe=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ur=1e-6;class Dg extends Cu{constructor(t,e=null){super(t,e),this.state=de.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Pe,this._lastTargetPosition=new I,this._quat=new Pe().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Il,this._sphericalDelta=new Il,this._scale=1,this._panOffset=new I,this._rotateStart=new qt,this._rotateEnd=new qt,this._rotateDelta=new qt,this._panStart=new qt,this._panEnd=new qt,this._panDelta=new qt,this._dollyStart=new qt,this._dollyEnd=new qt,this._dollyDelta=new qt,this._dollyDirection=new I,this._mouse=new qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ug.bind(this),this._onPointerDown=Fg.bind(this),this._onPointerUp=Ng.bind(this),this._onContextMenu=Wg.bind(this),this._onMouseWheel=zg.bind(this),this._onKeyDown=Hg.bind(this),this._onTouchStart=Gg.bind(this),this._onTouchMove=Vg.bind(this),this._onMouseDown=Og.bind(this),this._onMouseMove=Bg.bind(this),this._interceptControlDown=Kg.bind(this),this._interceptControlUp=Yg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Mc),this.update(),this.state=de.NONE}update(t=null){const e=this.object.position;ke.copy(e).sub(this.target),ke.applyQuaternion(this._quat),this._spherical.setFromVector3(ke),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Qe:n>Math.PI&&(n-=Qe),i<-Math.PI?i+=Qe:i>Math.PI&&(i-=Qe),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(ke.setFromSpherical(this._spherical),ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=ke.length();r=this._clampDistance(o*this._scale);const c=o-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){const o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;const l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(_a.origin.copy(this.object.position),_a.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_a.direction))<Ig?this.object.lookAt(this.target):(Sc.setFromNormalAndCoplanarPoint(this.object.up,this.target),_a.intersectPlane(Sc,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Ur||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ur||this._lastTargetPosition.distanceToSquared(this.target)>Ur?(this.dispatchEvent(Mc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Qe/60*this.autoRotateSpeed*t:Qe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ke.setFromMatrixColumn(e,0),ke.multiplyScalar(-t),this._panOffset.add(ke)}_panUp(t,e){this.screenSpacePanning===!0?ke.setFromMatrixColumn(e,1):(ke.setFromMatrixColumn(e,0),ke.crossVectors(this.object.up,ke)),ke.multiplyScalar(t),this._panOffset.add(ke)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;ke.copy(i).sub(this.target);let a=ke.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,a=e-n.top,r=n.width,o=n.height;this._mouse.x=i/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,a=Math.sqrt(n*n+i*i);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(i,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,a=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Fg(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Ug(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Ng(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Eh),this.state=de.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Og(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=de.DOLLY;break;case ls.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=de.ROTATE}break;case ls.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Qo)}function Bg(s){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function zg(s){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(s.preventDefault(),this.dispatchEvent(Qo),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Eh))}function Hg(s){this.enabled!==!1&&this._handleKeyDown(s)}function Gg(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=de.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=de.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Qo)}function Vg(s){switch(this._trackPointer(s),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=de.NONE}}function Wg(s){this.enabled!==!1&&s.preventDefault()}function Kg(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yg(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Nr(){return new Nn({uniforms:{uLightDir:{value:new I(.45,.78,.43).normalize()},uAmbient:{value:.28},uDiffuse:{value:.82},uSpecularBoost:{value:.25},uMode:{value:0}},vertexShader:`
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
    `,side:An})}function wc(){return new Nn({uniforms:{uLightDir:{value:new I(.45,.78,.43).normalize()},uPlaneY:{value:0},uShadowAlpha:{value:.38},uRingHalf:{value:999}},vertexShader:`
      uniform vec3 uLightDir;
      uniform float uPlaneY;
      varying vec2 vProjXZ;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vec3 l = normalize(uLightDir);
        float denom = max(l.y, 0.22);
        float t = max(0.0, (worldPos.y - uPlaneY) / denom);
        vec3 projected = vec3(
          worldPos.x - l.x * t,
          uPlaneY + 0.0005,
          worldPos.z - l.z * t
        );
        vProjXZ = projected.xz;
        gl_Position = projectionMatrix * viewMatrix * vec4(projected, 1.0);
      }
    `,fragmentShader:`
      uniform float uShadowAlpha;
      uniform float uRingHalf;
      varying vec2 vProjXZ;
      void main() {
        if (abs(vProjXZ.x) > uRingHalf || abs(vProjXZ.y) > uRingHalf) discard;
        gl_FragColor = vec4(0.03, 0.04, 0.07, uShadowAlpha);
      }
    `,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:cn})}const jn={p1:{id:"p1",label:"Jab (P)",startup:7,active:4,recovery:11,damage:10,hitLevel:"high",knockback:.85,blockPush:.9,launchY:0,hitstun:20,blockstun:11,hitstop:2,activeLimb:"wristL",reachOffset:.12,hitRadius:.17,lungeSpeed:.65,chainWindowStart:4,nextChainP:"p2",nextChainK:"pk"},p2:{id:"p2",label:"Straight (P-P)",startup:7,active:5,recovery:13,damage:12,hitLevel:"high",knockback:1,blockPush:1.1,launchY:0,hitstun:22,blockstun:12,hitstop:2,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:1.1,chainWindowStart:4,nextChainP:"p3",nextChainK:"ppk"},p3:{id:"p3",label:"Palm Finisher (P-P-P)",startup:9,active:5,recovery:18,damage:17,hitLevel:"mid",knockback:2.6,blockPush:1.8,launchY:2.6,hitstun:22,blockstun:13,hitstop:6,activeLimb:"wristL",reachOffset:.15,hitRadius:.2,lungeSpeed:2.2,chainWindowStart:5,nextChainK:"pppk",sfxHeavy:!0},pppk:{id:"pppk",label:"4-Hit Combo Kick (P-P-P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleL",reachOffset:.18,hitRadius:.25,lungeSpeed:1.8,sfxHeavy:!0},pppkLow:{id:"pppkLow",label:"4-Hit Low Sweep (P-P-P-↓+K)",startup:11,active:6,recovery:22,damage:22,hitLevel:"low",knockback:2.1,blockPush:1.8,launchY:2.6,hitstun:28,blockstun:15,hitstop:7,activeLimb:"ankleR",reachOffset:.17,hitRadius:.18,lungeSpeed:2.2,isSweep:!0,sfxHeavy:!0},ppbp:{id:"ppbp",label:"Beat Backfist (P-P-←+P)",startup:9,active:5,recovery:16,damage:16,hitLevel:"high",knockback:1.5,blockPush:1.4,launchY:0,hitstun:24,blockstun:13,hitstop:4,activeLimb:"wristR",reachOffset:.13,hitRadius:.16,lungeSpeed:2.6,chainWindowStart:4,nextChainK:"ppbpK",sfxHeavy:!0},ppbpK:{id:"ppbpK",label:"Beat Spin Kick (P-P-←+P-K)",startup:10,active:6,recovery:20,damage:24,hitLevel:"high",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},pk:{id:"pk",label:"Snap Kick (P-K)",startup:9,active:5,recovery:16,damage:17,hitLevel:"high",knockback:3.4,blockPush:2,launchY:0,hitstun:21,blockstun:13,hitstop:5,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:2.2,chainWindowStart:6,nextChainK:"kk",sfxHeavy:!0},ppk:{id:"ppk",label:"Roundhouse (P-P-K)",startup:10,active:5,recovery:19,damage:22,hitLevel:"high",knockback:3.4,blockPush:2.2,launchY:3.5,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.15,hitRadius:.18,lungeSpeed:2.5,sfxHeavy:!0},fp:{id:"fp",label:"Mid Elbow (→+P)",startup:10,active:5,recovery:16,damage:20,hitLevel:"mid",knockback:2.8,blockPush:1.9,launchY:2.4,hitstun:22,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.4,sfxHeavy:!0},bp:{id:"bp",label:"Signature Strike (←+P)",startup:11,active:5,recovery:18,damage:25,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.6,hitstun:26,blockstun:15,hitstop:8,activeLimb:"torso",reachOffset:.16,hitRadius:.2,lungeSpeed:3.8,sfxHeavy:!0},dashP:{id:"dashP",label:"Lunge Special (→→+P)",startup:10,active:6,recovery:18,damage:26,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:3.9,hitstun:26,blockstun:14,hitstop:8,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:4.2,sfxHeavy:!0},dfP:{id:"dfP",label:"Diagonal Strike (↘+P)",startup:10,active:5,recovery:16,damage:21,hitLevel:"mid",knockback:3.1,blockPush:2,launchY:3.4,hitstun:24,blockstun:13,hitstop:7,activeLimb:"wristR",reachOffset:.14,hitRadius:.18,lungeSpeed:3.2,sfxHeavy:!0},dfK:{id:"dfK",label:"Diagonal Kick (↘+K)",startup:10,active:6,recovery:19,damage:20,hitLevel:"low",knockback:2.4,blockPush:1.8,launchY:2.8,hitstun:26,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,isSweep:!0,sfxHeavy:!0},dashK:{id:"dashK",label:"Dash Special Kick (→→+K)",startup:11,active:6,recovery:21,damage:26,hitLevel:"mid",knockback:4.2,blockPush:2.4,launchY:4.4,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:4,sfxHeavy:!0},cp:{id:"cp",label:"Low Punch (↓+P)",startup:8,active:4,recovery:11,damage:9,hitLevel:"low",knockback:1.4,blockPush:1,launchY:0,hitstun:14,blockstun:9,hitstop:4,activeLimb:"wristL",reachOffset:.11,hitRadius:.15,lungeSpeed:.45},k:{id:"k",label:"High Side Kick (K)",startup:10,active:5,recovery:17,damage:19,hitLevel:"high",knockback:3.6,blockPush:2.1,launchY:0,hitstun:21,blockstun:13,hitstop:6,activeLimb:"ankleR",reachOffset:.15,hitRadius:.17,lungeSpeed:.9,chainWindowStart:5,nextChainK:"kk",sfxHeavy:!0},kk:{id:"kk",label:"Double Kick (K-K)",startup:10,active:5,recovery:19,damage:23,hitLevel:"mid",knockback:3.6,blockPush:2.2,launchY:3.8,hitstun:25,blockstun:14,hitstop:7,activeLimb:"ankleL",reachOffset:.16,hitRadius:.18,lungeSpeed:2.4,sfxHeavy:!0},fk:{id:"fk",label:"Launching Knee (→+K)",startup:11,active:5,recovery:19,damage:21,hitLevel:"mid",knockback:1.9,blockPush:1.8,launchY:6.6,hitstun:30,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.14,hitRadius:.18,lungeSpeed:3,sfxHeavy:!0},bk:{id:"bk",label:"Signature Kick (←+K)",startup:11,active:6,recovery:20,damage:24,hitLevel:"mid",knockback:4,blockPush:2.4,launchY:4.1,hitstun:28,blockstun:15,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2.6,sfxHeavy:!0},ck:{id:"ck",label:"Low Sweep (↓+K)",startup:11,active:5,recovery:21,damage:18,hitLevel:"low",knockback:1.9,blockPush:1.6,launchY:2.6,hitstun:28,blockstun:15,hitstop:6,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:2,isSweep:!0,sfxHeavy:!0},sigPK:{id:"sigPK",label:"Special Strike (P+K)",startup:11,active:6,recovery:20,damage:28,hitLevel:"mid",knockback:4.4,blockPush:2.6,launchY:4.3,hitstun:30,blockstun:15,hitstop:9,activeLimb:"wristR",reachOffset:.15,hitRadius:.19,lungeSpeed:3.4,sfxHeavy:!0},sigKG:{id:"sigKG",label:"Special Kick (K+G)",startup:12,active:6,recovery:21,damage:27,hitLevel:"high",knockback:4.5,blockPush:2.5,launchY:4.6,hitstun:30,blockstun:15,hitstop:9,activeLimb:"ankleR",reachOffset:.17,hitRadius:.19,lungeSpeed:3,sfxHeavy:!0},jp:{id:"jp",label:"Jump Punch",startup:6,active:12,recovery:10,damage:15,hitLevel:"mid",knockback:2.4,blockPush:1.6,launchY:0,hitstun:18,blockstun:12,hitstop:5,activeLimb:"wristR",reachOffset:.12,hitRadius:.17,lungeSpeed:0,isAir:!0},jk:{id:"jk",label:"Flying Kick",startup:7,active:14,recovery:12,damage:22,hitLevel:"mid",knockback:3.4,blockPush:2.8,launchY:3,hitstun:24,blockstun:14,hitstop:7,activeLimb:"ankleR",reachOffset:.16,hitRadius:.18,lungeSpeed:0,isAir:!0,sfxHeavy:!0},throw:{id:"throw",label:"Shoulder Throw (P+G)",startup:4,active:5,recovery:15,damage:34,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.14,hitRadius:.25,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwF:{id:"throwF",label:"Forward Command Throw (→+P+G)",startup:4,active:5,recovery:15,damage:40,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwB:{id:"throwB",label:"Back Command Throw (←+P+G)",startup:4,active:5,recovery:15,damage:42,hitLevel:"throw",knockback:8.2,blockPush:0,launchY:5.4,hitstun:36,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.15,hitRadius:.26,lungeSpeed:.65,isThrow:!0,sfxHeavy:!0},throwBF:{id:"throwBF",label:"Special Command Throw (←→+P+G)",startup:4,active:6,recovery:16,damage:52,hitLevel:"throw",knockback:9,blockPush:0,launchY:5.8,hitstun:40,blockstun:0,hitstop:8,activeLimb:"wristL",reachOffset:.16,hitRadius:.27,lungeSpeed:.7,isThrow:!0,sfxHeavy:!0},pounce:{id:"pounce",label:"Pouncing Down Attack (↑+P)",startup:34,active:28,recovery:14,damage:24,hitLevel:"down",knockback:1.5,blockPush:0,launchY:0,hitstun:18,blockstun:0,hitstop:8,activeLimb:"wristR",reachOffset:.22,hitRadius:.65,lungeSpeed:0,hitsDowned:!0,isPounce:!0,sfxHeavy:!0},lowDown:{id:"lowDown",label:"Ground Down Strike (↓+P)",startup:8,active:6,recovery:14,damage:15,hitLevel:"down",knockback:1,blockPush:0,launchY:0,hitstun:14,blockstun:0,hitstop:6,activeLimb:"wristL",reachOffset:.28,hitRadius:.62,lungeSpeed:2,hitsDowned:!0,sfxHeavy:!0},somersault:{id:"somersault",label:"サマーソルトキック Somersault (↖+K)",startup:10,active:8,recovery:22,damage:26,hitLevel:"mid",knockback:3.4,blockPush:2.2,launchY:4.5,hitstun:30,blockstun:14,hitstop:8,activeLimb:"ankleR",reachOffset:.16,hitRadius:.2,lungeSpeed:1.4,sfxHeavy:!0}},Fo={akira:{bp:"鉄山靠 Tetsuzanko (←+P / ←→+P+K)",bk:"連環腿 Renkantai (←+K)",dfP:"猛虎硬爬山 Mouko Kouhazan (↘+P / ↓→+P)",dfK:"側腿 Sokutai (↘+K)",dashP:"裡門頂肘 Rimon Chochu (→→+P)",dashK:"躍歩飛び蹴り Yakuho Kick (→→+K)",sigPK:"崩撃雲身双虎掌 Soukosho (P+K)",sigKG:"提膝弾腿 Teishitsu Dantai (K+G)",pppk:"八極連撃 (P-P-P-K)",throwLabel:"倒身捜腿 Toushin Soutai (→+P+G)",pounce:"震脚2連追い討ち (↑+P)"},pai:{bp:"燕青裏掌 Ensei Back Palm (←+P)",bk:"高蹴腿 High Crescent Kick (←+K)",dfP:"燕青崩拳 Ensei Upper (↘+P)",dfK:"旋裁腿 Low Spin Sweep (↘+K)",dashP:"翻身掌 Hanshinsho (→→+P)",dashK:"旋風脚 Senpukyaku (→→+K)",sigPK:"燕青連脚 Ensei Spin Kick (P+K)",sigKG:"燕青脚 Ensei Rising Kick (K+G)",pppk:"燕青拳四連撃 (P-P-P-K)",throwLabel:"背負い投げ (P+G)",pounce:"燕青追い討ち (↑+P)"},lau:{bp:"斜上掌 Shajousho (←+P)",bk:"虎燕旋風脚 Spin Kick (←+K)",dfP:"虎砲 Kohou Upper Palm (↘+P)",dfK:"地掃腿 Low Spin Sweep (↘+K)",dashP:"虎燕突き Koen Thrust (→→+P)",dashK:"虎燕飛び蹴り Koen Jump Kick (→→+K)",sigPK:"虎燕双掌 Koen Twin Palm (P+K)",sigKG:"虎燕脚 Koen Crescent (K+G)",pppk:"虎燕四連撃 (P-P-P-K)",throwLabel:"虎燕投げ (P+G)",pounce:"虎燕追い討ち (↑+P)"},wolf:{bp:"ショートラリアット Lariat (←+P)",bk:"ローリングソバット Sobat (←+K)",dfP:"ボディブロー / アッパー (↘+P)",dfK:"ローニー / ミドルキック (↘+K)",dashP:"ボディプレス Body Press (→→+P)",dashK:"ドロップキック Dropkick (→→+K)",sigPK:"トマホークチョップ Chop (P+K)",sigKG:"フライングニールキック (K+G)",pppk:"パワーコンビネーション (P-P-P-K)",throwLabel:"ボディスラム / スープレックス (P+G)",pounce:"エルボードロップ追い討ち (↑+P)"},jeffry:{bp:"ハンマーパンチ Hammer (←+P)",bk:"ヒールキック Heel Kick (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"トーキック Toe Kick (↘+K)",dashP:"ヘッドバット Headbutt (→→+P)",dashK:"ヒップアタック / 飛び蹴り (→→+K)",sigPK:"ダブルハンマー Double (P+K)",sigKG:"ケンカキック Power Kick (K+G)",pppk:"パンクラチオン連撃 (P-P-P-K)",throwLabel:"バックドロップ / スープレックス (P+G)",pounce:"ボディスタンプ追い討ち (↑+P)"},kage:{bp:"霞掌打 / 裏拳 Uraken (←+P)",bk:"弧月蹴り Kogetsu Kick (←+K)",dfP:"水月掌 Suigetsu Palm (↘+P)",dfK:"影すくい Low Spin Sweep (↘+K)",dashP:"影滑り・前転突進 Roll (→→+P)",dashK:"龍尾閃 Dragon Roll Kick (→→+K)",sigPK:"葉隠疾風連撃 Shippu (P+K)",sigKG:"踵落とし Heel Drop (K+G)",pppk:"葉隠四連撃 (P-P-P-K)",throwLabel:"肩車 / 葉隠投げ (P+G)",pounce:"忍法追い討ち (↑+P)"},sarah:{bp:"スピンバックナックル Backfist (←+P)",bk:"フラミンゴソバット Sobat (←+K)",dfP:"アッパーカット Uppercut (↘+P)",dfK:"サイドキック Side Kick (↘+K)",dashP:"ライジングエルボー Elbow (→→+P)",dashK:"ミラージュ飛び蹴り Mirage (→→+K)",sigPK:"トルネードキック Tornado (P+K)",sigKG:"スピンサイドキック Spin (K+G)",pppk:"マーシャル四連撃 (P-P-P-K)",throwLabel:"ネックブリーカー (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},jacky:{bp:"スピンバックナックル (←+P)",bk:"スピンヒールキック Spin (←+K)",dfP:"ライトニングアッパー (↘+P)",dfK:"サイドキック Side Kick (↘+K)",dashP:"フラッシュピストン (→→+P)",dashK:"ハイスピンキック Spin (→→+K)",sigPK:"ライトニングキック (P+K)",sigKG:"スピンサイドキック (K+G)",pppk:"截拳道四連撃 (P-P-P-K)",throwLabel:"ブレーンバスター (P+G)",pounce:"ジャンピングスタンプ (↑+P)"},dural:{bp:"クローム斜上掌 Chrome Bash (←+P)",bk:"クローム連環腿 Spin Kick (←+K)",dfP:"クローム猛虎硬爬山 (↘+P)",dfK:"クローム影すくい Sweep (↘+K)",dashP:"クロームボディプレス (→→+P)",dashK:"クローム旋風脚 High Spin (→→+K)",sigPK:"クローム鉄山靠 Tetsuzanko (P+K)",sigKG:"クロームスピンキック (K+G)",pppk:"デュラル四連撃 (P-P-P-K)",throwLabel:"クロームスープレックス (P+G)",pounce:"クローム追い討ち (↑+P)"}},Za={akira:{throwB:{label:"伏虎・獅撲 Fukuho (←+P+G)",cmd:"← + P+G"},throwBF:{label:"龍尾推・大纏投げ Ryuubi (←→+P+G)",cmd:"← → + P+G"}},pai:{throwF:{label:"旋風投げ Senpu Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"燕青返し Ensei Return (←+P+G)",cmd:"← + P+G"},throwBF:{label:"燕青大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},lau:{throwB:{label:"虎燕巴投げ Koen Tomoe (←+P+G)",cmd:"← + P+G"},throwBF:{label:"虎燕大車輪 Daisharin (←→+P+G)",cmd:"← → + P+G"}},wolf:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"ダブルアームスープレックス (←+P+G)",cmd:"← + P+G"},throwBF:{label:"ジャイアントスイング Giant Swing (←→+P+G / ←↙↓↘→+P)",cmd:"←→+P+G / ←↙↓↘→+P"}},jeffry:{throwF:{label:"パワーボム Powerbomb (→+P+G)",cmd:"→ + P+G"},throwB:{label:"バックブリーカー Backbreaker (←+P+G)",cmd:"← + P+G"},throwBF:{label:"スプラッシュマウンテン Splash Mountain (←→+P+G)",cmd:"← → + P+G"}},kage:{throwF:{label:"巴投げ Tomoe Throw (→+P+G)",cmd:"→ + P+G"},throwB:{label:"十尺投げ Tenfoot Toss (←+P+G)",cmd:"← + P+G"},throwBF:{label:"葉隠返し Hagakure Throw (←→+P+G)",cmd:"← → + P+G"}},sarah:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},jacky:{throwF:{label:"ニーストライク投げ Knee Throw (→+P+G)",cmd:"→ + P+G"}},dural:{throwF:{label:"クロームスプラッシュマウンテン (→+P+G)",cmd:"→ + P+G"},throwB:{label:"クローム巴投げ (←+P+G)",cmd:"← + P+G"},throwBF:{label:"クロームジャイアントスイング (←→+P+G)",cmd:"← → + P+G"}}};function Rs(s,t){var n;const e=s.replace(/-2p$/,"").startsWith("akira")?"akira":s.replace(/-2p$/,"");return!!((n=Za[e])!=null&&n[t])}function Th(s,t){var a;const e=s.replace(/-2p$/,""),n=e.startsWith("akira")?"akira":e;if(t==="throwF"||t==="throwB"||t==="throwBF"){const r=(a=Za[n])==null?void 0:a[t];if(r)return r.label}const i=Fo[n];if(i){if(t==="bp")return i.bp;if(t==="bk")return i.bk;if(t==="dfP")return i.dfP;if(t==="dfK")return i.dfK;if(t==="dashP")return i.dashP;if(t==="dashK")return i.dashK;if(t==="sigPK")return i.sigPK;if(t==="sigKG")return i.sigKG;if(t==="pppk")return i.pppk;if(t==="throw")return i.throwLabel;if(t==="pounce")return i.pounce}return jn[t].label}function Ei(s,t,e,n){const i=s.replace(/-2p$/,""),a=i.startsWith("akira")?"akira":i;if(t==="p1")return e==="p"?"p2":"pk";if(t==="p2")return a==="akira"?null:e==="p"?a==="jacky"&&n.back?"ppbp":"p3":a==="wolf"||a==="jeffry"?null:"ppk";if(t==="p3"){if(e==="k"){if(a==="pai"||a==="lau"||a==="sarah"||a==="dural")return n.down?"pppkLow":"pppk";if(a==="kage")return"pppk"}return null}return t==="ppbp"?e==="k"&&a==="jacky"?"ppbpK":null:t==="k"?e==="k"&&(a==="jacky"||a==="sarah")?"kk":null:t==="fk"&&e==="k"&&a==="sarah"?"kk":null}const Ec={akira:"P-P (八門開打) · P-K",pai:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",lau:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K",jacky:"P-P-P · P-P-K · P-P-←+P-K · P-K · K-K",sarah:"P-P-P-K · P-P-P-↓+K · P-P-K · P-K · K-K · →+K-K",kage:"P-P-P-K · P-P-K · P-K",wolf:"P-P-P (3連打) · P-K",jeffry:"P-P-P (3連打) · P-K",dural:"P-P-P-K · P-P-K · P-K"};function Ya(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t;return e==="sarah"||e==="pai"||e==="jacky"||e==="kage"||e==="dural"}function Xg(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t,n=Fo[e]??Fo.akira,i=Ec[e]??Ec.akira,a=[["Move / Jump","A D W S (or ← → ↑ ↓) · Double-tap Dash"],["ROM Combos",i],["↘ + P",n.dfP],["↘ + K",n.dfK],["← + P",n.bp],["← + K",n.bk],["→→ + P",n.dashP],["→→ + K",n.dashK],["P + K (or I)",n.sigPK],["K + G (or O)",n.sigKG]];Ya(e)&&a.push(["↖ + K (後上+K)","サマーソルトキック Somersault Kick"]),a.push(["↑+P / ↓+P",`ダウン攻撃: ${n.pounce} (相手ダウン中)`],e==="akira"?["→ + P+G","倒身捜腿 (コマンド投げ・P+G単体投げなし)"]:["P + G (or U)",n.throwLabel]);const r=Za[e];if(r)for(const o of["throwF","throwB","throwBF"]){const c=r[o];c&&a.push([c.cmd,c.label])}return a}function Jo(s){return s.startup+s.active+s.recovery}const jg={akira:{p1:[12,4,6,6],p2:[15,4,7,0],pk:[23,7,10,0],k:[25,7,11,0],fk:[25,7,11,0],bp:[30,8,16,0],bk:[43,5,13,0],dfP:[21,5,10,0],dfK:[28,5,10,0],dashP:[18,5,11,0],dashK:[35,5,14,0],sigPK:[16,3,8,0],sigKG:[28,6,12,0],lowDown:[25,8,17,0],pounce:[36,20,26,0]},pai:{p1:[15,3,6,6],p2:[18,3,6,7],p3:[15,4,7,7],pk:[30,7,11,0],ppk:[28,7,11,0],pppk:[37,8,14,0],pppkLow:[38,8,15,0],bp:[20,4,9,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[34,9,14,0],dashP:[40,14,23,0],dashK:[35,9,14,0],sigPK:[33,8,13,0],sigKG:[30,6,11,0],k:[24,7,10,0],fk:[24,7,10,0],lowDown:[25,9,13,0],pounce:[46,23,29,0],somersault:[30,4,12,0]},lau:{p1:[16,4,6,6],p2:[19,3,7,7],p3:[20,5,8,8],pk:[30,7,11,0],ppk:[30,7,11,0],pppk:[38,9,15,0],pppkLow:[35,9,14,0],bp:[25,6,11,0],bk:[36,10,15,0],dfP:[25,5,10,0],dfK:[36,10,15,0],dashP:[24,5,11,0],dashK:[25,9,15,0],sigPK:[40,14,23,0],sigKG:[30,6,11,0],k:[25,7,11,0],fk:[25,7,11,0],pounce:[35,19,25,0]},jacky:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,3,7,0],ppbp:[20,5,8,8],ppbpK:[30,7,11,0],pk:[28,7,10,0],ppk:[28,7,11,0],bp:[24,6,11,0],bk:[25,8,13,0],dfP:[24,5,11,0],dfK:[30,7,11,0],dashP:[20,5,10,0],dashK:[36,10,15,0],sigPK:[28,6,11,0],sigKG:[27,8,13,0],k:[24,7,10,9],fk:[25,7,11,0],kk:[32,9,14,0],pounce:[43,20,27,0],somersault:[30,4,12,0]},sarah:{p1:[11,3,5,5],p2:[15,4,6,6],p3:[16,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[40,5,12,0],pppkLow:[38,11,18,0],bp:[24,6,11,0],bk:[25,5,10,0],dfP:[24,5,11,0],dfK:[30,7,11,0],dashP:[20,4,9,0],dashK:[34,5,13,0],sigPK:[40,12,20,0],sigKG:[27,8,13,0],k:[24,6,9,8],fk:[24,6,9,8],kk:[21,2,11,0],pounce:[43,20,27,0],somersault:[30,4,12,0]},kage:{p1:[11,3,5,5],p2:[14,3,6,6],p3:[15,2,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],bp:[40,12,20,0],bk:[30,6,11,0],dfP:[24,5,11,0],dfK:[39,11,17,0],dashP:[23,4,11,0],dashK:[60,10,18,0],sigPK:[58,9,18,0],sigKG:[40,5,13,0],k:[24,6,10,0],fk:[24,6,10,0],pounce:[45,30,36,0],somersault:[30,6,13,0]},wolf:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[35,6,14,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[44,12,22,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[29,7,12,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[37,15,22,0]},jeffry:{p1:[13,5,7,8],p2:[16,5,8,8],p3:[25,4,11,0],pk:[23,6,10,0],bp:[25,6,11,0],bk:[28,5,11,0],dfP:[25,4,10,0],dfK:[18,5,10,0],dashP:[23,4,11,0],dashK:[30,6,13,0],sigPK:[40,16,25,0],sigKG:[27,8,13,0],k:[26,7,11,0],fk:[26,7,11,0],pounce:[56,13,22,0]},dural:{p1:[12,4,6,6],p2:[15,4,7,7],p3:[16,4,7,7],pk:[23,6,10,0],ppk:[28,7,11,0],pppk:[33,8,13,0],pppkLow:[35,9,14,0],bp:[25,6,11,0],bk:[43,5,13,0],dfP:[21,5,10,0],dfK:[39,11,17,0],dashP:[44,12,22,0],dashK:[35,9,14,0],sigPK:[30,8,16,0],sigKG:[27,8,13,0],k:[25,7,11,0],fk:[25,7,11,0],lowDown:[25,9,13,0],pounce:[65,22,28,0],somersault:[30,4,12,0]}};function li(s,t){var r;const e=s.replace(/-2p$/,""),n=e.startsWith("akira")?"akira":e,i=(r=jg[n])==null?void 0:r[t];if(i){const[o,c,l,u]=i,d=Math.max(4,c*2),h=Math.max(d+4,(l+1)*2),p=Math.max(h+6,o*2),v=u>0?Math.max(d+2,u*2):h;return{startup60:d,activeEnd60:h,total60:p,chain60:v}}const a=jn[t];return{startup60:a.startup,activeEnd60:a.startup+a.active,total60:Jo(a),chain60:a.startup+a.active}}const Pn=new Float32Array(Ye),Tc={akira:{idle:{bank:2,id:138},walkFwd:{bank:2,id:543},walkBack:{bank:2,id:544},p1:{bank:2,id:166},p2:{bank:2,id:169},p3:{bank:2,id:168},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:2,id:35},ppk:{bank:1,id:5},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:4},bk:{bank:2,id:454},dfP:{bank:2,id:1},dfK:{bank:1,id:52},dashP:{bank:1,id:240},dashK:{bank:1,id:57},sigPK:{bank:2,id:168},sigKG:{bank:1,id:86},pppk:{bank:1,id:57},kk:{bank:1,id:3},throwAtk:{bank:2,id:572},throwDef:{bank:2,id:573},throwMeta:{total30:43,slam30:16,extraHit30:27,followUpClip:{ref:{bank:2,id:503},start30:18,dur30:25,addOffsetXZ:[.14,.29]},atkEnd:[.14,.29],defEnd:[-.25,.85],defEndKdYawOffset:-1.222,atkEndsGrounded:!1,damage:38},cmdThrows:{throwB:{atk:{bank:2,id:243},def:{bank:2,id:244},meta:{total30:47,slam30:33,atkEnd:[.1,.33],defEnd:[-1.48,1.62],defEndKdYawOffset:-2.279,atkEndsGrounded:!1,damage:36}},throwBF:{atk:{bank:2,id:178},def:{bank:2,id:179},meta:{total30:55,slam30:33,atkEnd:[0,.21],defEnd:[0,-2.54],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:46}}},pounce:{bank:2,id:196},lowDown:{bank:2,id:503},victoryA:{bank:1,id:90},victoryB:{bank:2,id:56}},pai:{idle:{bank:2,id:128},walkFwd:{bank:2,id:482},walkBack:{bank:2,id:483},p1:{bank:2,id:329},p2:{bank:2,id:332},p3:{bank:2,id:336},pk:{bank:2,id:64},k:{bank:2,id:375},fk:{bank:2,id:378},fp:{bank:1,id:4},ppk:{bank:2,id:132},cp:{bank:2,id:355},ck:{bank:2,id:374},bp:{bank:1,id:4},bk:{bank:1,id:198},dfP:{bank:2,id:317},dfK:{bank:2,id:524},dashP:{bank:2,id:449},dashK:{bank:2,id:523},sigPK:{bank:1,id:8},sigKG:{bank:1,id:193},somersault:{bank:2,id:538},pppk:{bank:2,id:525},pppkLow:{bank:1,id:9},kk:{bank:2,id:449},throwAtk:{bank:2,id:6},throwDef:{bank:2,id:7},throwMeta:{total30:60,slam30:37,atkEnd:[.1,0],defEnd:[-1,.2],defEndKdYawOffset:-.782,atkEndsGrounded:!1,damage:34},cmdThrows:{throwF:{atk:{bank:2,id:42},def:{bank:2,id:43},meta:{total30:47,slam30:34,atkEnd:[-.34,.07],defEnd:[0,1.5],defEndKdYawOffset:-.007,atkEndsGrounded:!0,damage:38}},throwB:{atk:{bank:2,id:570},def:{bank:2,id:571},meta:{total30:39,slam30:20,atkEnd:[-.45,1.21],defEnd:[-.75,1.74],defEndKdYawOffset:-1.939,atkEndsGrounded:!1,damage:36}},throwBF:{atk:{bank:2,id:496},def:{bank:2,id:497},meta:{total30:60,slam30:21,atkEnd:[-.38,4.45],defEnd:[-.38,2.53],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:44}}},pounce:{bank:2,id:246},lowDown:{bank:2,id:595},victoryA:{bank:2,id:60},victoryB:{bank:2,id:109}},lau:{idle:{bank:1,id:217},walkFwd:{bank:1,id:220},walkBack:{bank:1,id:221},p1:{bank:2,id:61},p2:{bank:2,id:80},p3:{bank:2,id:81},pk:{bank:2,id:64},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:1,id:4},ppk:{bank:2,id:391},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:582},dfP:{bank:2,id:230},dfK:{bank:2,id:180},dashP:{bank:2,id:601},dashK:{bank:2,id:587},sigPK:{bank:2,id:449},sigKG:{bank:1,id:193},pppk:{bank:2,id:98},pppkLow:{bank:1,id:9},kk:{bank:2,id:449},throwAtk:{bank:2,id:247},throwDef:{bank:2,id:248},throwMeta:{total30:64,slam30:45,atkEnd:[-.08,.86],defEnd:[-.16,-.41],defEndKdYawOffset:2.586,atkEndsGrounded:!1,damage:32},cmdThrows:{throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:38}},throwBF:{atk:{bank:2,id:19},def:{bank:2,id:20},meta:{total30:83,slam30:50,atkEnd:[1.2,.7],defEnd:[0,.1],defEndKdYawOffset:2.606,atkEndsGrounded:!1,damage:46}}},pounce:{bank:2,id:139},victoryA:{bank:2,id:59},victoryB:{bank:2,id:58}},wolf:{idle:{bank:1,id:211},walkFwd:{bank:1,id:235},walkBack:{bank:1,id:236},p1:{bank:2,id:340},p2:{bank:2,id:343},p3:{bank:2,id:164},pk:{bank:1,id:99},k:{bank:2,id:385},fk:{bank:2,id:388},fp:{bank:2,id:35},ppk:{bank:1,id:103},cp:{bank:2,id:357},ck:{bank:2,id:384},bp:{bank:2,id:446},bk:{bank:2,id:519},dfP:{bank:2,id:164},dfK:{bank:2,id:517},dashP:{bank:2,id:31},dashK:{bank:2,id:144},sigPK:{bank:1,id:123},sigKG:{bank:2,id:386},pppk:{bank:1,id:57},kk:{bank:2,id:388},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:42},cmdThrows:{throwF:{atk:{bank:2,id:145},def:{bank:2,id:146},meta:{total30:90,slam30:57,atkEnd:[0,.26],defEnd:[-.11,1.6],defEndKdYawOffset:0,atkEndsGrounded:!1,damage:48}},throwB:{atk:{bank:2,id:50},def:{bank:2,id:51},meta:{total30:92,slam30:58,atkEnd:[0,1.35],defEnd:[0,-.08],defEndKdYawOffset:-3.129,atkEndsGrounded:!1,damage:46}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:60}}},pounce:{bank:2,id:227},victoryA:{bank:2,id:54},victoryB:{bank:2,id:53}},jeffry:{idle:{bank:1,id:227},walkFwd:{bank:1,id:230},walkBack:{bank:1,id:231},p1:{bank:2,id:347},p2:{bank:2,id:350},p3:{bank:2,id:418},pk:{bank:1,id:99},k:{bank:2,id:380},fk:{bank:2,id:383},fp:{bank:2,id:35},ppk:{bank:1,id:103},cp:{bank:2,id:358},ck:{bank:2,id:379},bp:{bank:2,id:161},bk:{bank:2,id:519},dfP:{bank:2,id:160},dfK:{bank:2,id:517},dashP:{bank:2,id:433},dashK:{bank:2,id:144},sigPK:{bank:1,id:123},sigKG:{bank:2,id:541},pppk:{bank:1,id:57},kk:{bank:2,id:383},throwAtk:{bank:2,id:48},throwDef:{bank:2,id:49},throwMeta:{total30:89,slam30:58,atkEnd:[0,1.19],defEnd:[0,0],defEndKdYawOffset:1.585,atkEndsGrounded:!0,damage:40},cmdThrows:{throwF:{atk:{bank:2,id:526},def:{bank:2,id:527},meta:{total30:127,slam30:114,atkEnd:[0,.71],defEnd:[2.96,.87],defEndKdYawOffset:-1.562,atkEndsGrounded:!1,damage:50}},throwB:{atk:{bank:2,id:46},def:{bank:2,id:47},meta:{total30:80,slam30:36,atkEnd:[-.72,1.29],defEnd:[.11,.11],defEndKdYawOffset:2.639,atkEndsGrounded:!1,damage:46}},throwBF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:56}}},pounce:{bank:2,id:504},victoryA:{bank:2,id:105},victoryB:{bank:2,id:55}},kage:{idle:{bank:1,id:232},walkFwd:{bank:2,id:490},walkBack:{bank:2,id:491},p1:{bank:2,id:318},p2:{bank:2,id:321},p3:{bank:2,id:325},pk:{bank:1,id:99},k:{bank:2,id:365},fk:{bank:2,id:368},fp:{bank:2,id:36},ppk:{bank:1,id:103},cp:{bank:2,id:356},ck:{bank:2,id:364},bp:{bank:2,id:268},bk:{bank:2,id:580},dfP:{bank:2,id:317},dfK:{bank:2,id:276},dashP:{bank:2,id:393},dashK:{bank:2,id:270},sigPK:{bank:2,id:506},sigKG:{bank:2,id:258},somersault:{bank:2,id:528},pppk:{bank:1,id:101},kk:{bank:2,id:276},throwAtk:{bank:1,id:36},throwDef:{bank:1,id:37},throwMeta:{total30:40,slam30:29,atkEnd:[-.11,.96],defEnd:[.55,.49],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:38},cmdThrows:{throwF:{atk:{bank:2,id:186},def:{bank:2,id:187},meta:{total30:50,slam30:28,atkEnd:[.01,1.23],defEnd:[-.12,2.42],defEndKdYawOffset:-1.016,atkEndsGrounded:!1,damage:40}},throwB:{atk:{bank:2,id:78},def:{bank:2,id:79},meta:{total30:70,slam30:59,atkEnd:[0,1.51],defEnd:[0,-.58],defEndKdYawOffset:3.14,atkEndsGrounded:!1,damage:46}},throwBF:{atk:{bank:2,id:92},def:{bank:2,id:93},meta:{total30:46,slam30:29,atkEnd:[0,.76],defEnd:[.2,1.83],defEndKdYawOffset:-.776,atkEndsGrounded:!1,damage:42}}},pounce:{bank:2,id:508},victoryA:{bank:2,id:112},victoryB:{bank:2,id:110}},sarah:{idle:{bank:1,id:212},walkFwd:{bank:2,id:486},walkBack:{bank:2,id:487},p1:{bank:2,id:307},p2:{bank:2,id:261},p3:{bank:2,id:262},pk:{bank:1,id:95},k:{bank:2,id:370},fk:{bank:2,id:373},fp:{bank:2,id:35},ppk:{bank:1,id:103},cp:{bank:2,id:354},ck:{bank:2,id:369},bp:{bank:2,id:226},bk:{bank:2,id:625},dfP:{bank:2,id:317},dfK:{bank:2,id:272},dashP:{bank:2,id:35},dashK:{bank:2,id:463},sigPK:{bank:2,id:278},sigKG:{bank:2,id:529},somersault:{bank:2,id:538},pppk:{bank:2,id:266},pppkLow:{bank:2,id:630},kk:{bank:2,id:632},throwAtk:{bank:1,id:237},throwDef:{bank:1,id:238},throwMeta:{total30:57,slam30:26,atkEnd:[-.1,.9],defEnd:[.75,.39],defEndKdYawOffset:-2.354,atkEndsGrounded:!1,damage:34},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:40}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:108},victoryB:{bank:2,id:107}},jacky:{idle:{bank:1,id:212},walkFwd:{bank:1,id:215},walkBack:{bank:1,id:216},p1:{bank:2,id:147},p2:{bank:2,id:150},p3:{bank:2,id:154},pk:{bank:2,id:274},k:{bank:2,id:416},fk:{bank:1,id:3},fp:{bank:2,id:35},ppk:{bank:1,id:103},ppbp:{bank:2,id:199},ppbpK:{bank:2,id:64},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:226},bk:{bank:2,id:628},dfP:{bank:2,id:317},dfK:{bank:2,id:272},dashP:{bank:2,id:199},dashK:{bank:2,id:177},sigPK:{bank:2,id:411},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:2,id:64},kk:{bank:2,id:225},throwAtk:{bank:2,id:33},throwDef:{bank:2,id:34},throwMeta:{total30:80,slam30:61,atkEnd:[-.45,.92],defEnd:[-.63,2],defEndKdYawOffset:.207,atkEndsGrounded:!0,damage:38},cmdThrows:{throwF:{atk:{bank:2,id:13},def:{bank:2,id:14},meta:{total30:47,slam30:31,atkEnd:[.29,2.91],defEnd:[-.03,1.92],defEndKdYawOffset:-3.037,atkEndsGrounded:!0,damage:40}}},pounce:{bank:2,id:228},victoryA:{bank:2,id:57},victoryB:{bank:2,id:111}},dural:{idle:{bank:1,id:18},walkFwd:{bank:1,id:30},walkBack:{bank:1,id:31},p1:{bank:1,id:0},p2:{bank:1,id:59},p3:{bank:1,id:60},pk:{bank:1,id:99},k:{bank:1,id:1},fk:{bank:1,id:3},fp:{bank:1,id:4},ppk:{bank:1,id:103},cp:{bank:1,id:6},ck:{bank:1,id:7},bp:{bank:2,id:229},bk:{bank:2,id:454},dfP:{bank:2,id:1},dfK:{bank:2,id:276},dashP:{bank:2,id:31},dashK:{bank:2,id:523},sigPK:{bank:2,id:4},sigKG:{bank:2,id:70},somersault:{bank:2,id:538},pppk:{bank:1,id:101},pppkLow:{bank:1,id:9},kk:{bank:1,id:3},throwAtk:{bank:2,id:207},throwDef:{bank:2,id:208},throwMeta:{total30:70,slam30:57,atkEnd:[.25,1],defEnd:[0,-.2],defEndKdYawOffset:-3.142,atkEndsGrounded:!0,damage:42},cmdThrows:{throwF:{atk:{bank:2,id:25},def:{bank:2,id:26},meta:{total30:125,slam30:78,atkEnd:[.06,-.04],defEnd:[-.25,.98],defEndKdYawOffset:2.513,atkEndsGrounded:!1,damage:56}},throwB:{atk:{bank:2,id:94},def:{bank:2,id:95},meta:{total30:50,slam30:37,atkEnd:[0,.46],defEnd:[0,-1.16],defEndKdYawOffset:-3.14,atkEndsGrounded:!0,damage:42}},throwBF:{atk:{bank:2,id:237},def:{bank:2,id:238},meta:{total30:130,slam30:104,atkEnd:[0,1.88],defEnd:[0,-3.77],defEndKdYawOffset:.011,atkEndsGrounded:!1,damage:60}}},pounce:{bank:2,id:197},lowDown:{bank:2,id:595},victoryA:{bank:1,id:90},victoryB:{bank:1,id:90}}};function ee(s,t){return t.bank===2?s.bank2.get(t.id)??s.bank1.get(ie.p3):s.bank1.get(t.id)}function qg(s){if(!s)return"akira";const t=s.replace(/-2p$/,"");return t.startsWith("akira")?"akira":t}function Ph(s){const t=qg(s);return Tc[t]??Tc.akira}function Uo(s,t="throw"){var n;const e=Ph(s);return t!=="throw"&&((n=e.cmdThrows)!=null&&n[t])?e.cmdThrows[t]:{atk:e.throwAtk,def:e.throwDef,meta:e.throwMeta}}function $g(s,t){const e=t.bank1,n=Ph(s.fighterId);switch(s.state){case"idle":return{clip:ee(t,n.idle)??e.get(ie.idle),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"walk_fwd":return{clip:ee(t,n.walkFwd)??e.get(ie.walkFwd),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"walk_back":return{clip:ee(t,n.walkBack)??e.get(ie.walkBack),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"dash_fwd":{const i=e.get(ie.dashFwd);return{clip:i,frameFloat:i?Math.min(i.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"backstep":{const i=e.get(ie.backstep);return{clip:i,frameFloat:i?Math.min(i.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"crouch":return{clip:e.get(ie.crouch),frameFloat:s.stateFrame*.5,loop:!0,useRomY:!0};case"guard_high":return{clip:e.get(ie.guardHigh),frameFloat:0,loop:!1,useRomY:!0};case"guard_low":return{clip:e.get(ie.guardLow),frameFloat:0,loop:!1,useRomY:!0};case"jump":{const i=e.get(ie.jump),a=Math.max(.12,Math.min(.88,.5-s.vy/17.5));return{clip:i,frameFloat:i?a*(i.frameCount-1):0,loop:!1,useRomY:!1}}case"attack":{const i=s.moveId??"p1",a=jn[i],r=Math.max(1,Jo(a));let o;i==="p1"?o=ee(t,n.p1):i==="p2"?o=ee(t,n.p2):i==="p3"?o=ee(t,n.p3):i==="k"?o=ee(t,n.k):i==="pk"?o=ee(t,n.pk):i==="fk"?o=ee(t,n.fk):i==="fp"?o=ee(t,n.fp):i==="ppk"?o=ee(t,n.ppk):i==="cp"?o=ee(t,n.cp):i==="ck"?o=ee(t,n.ck):i==="bp"?o=ee(t,n.bp):i==="bk"?o=ee(t,n.bk):i==="dfP"?o=ee(t,n.dfP):i==="dfK"?o=ee(t,n.dfK):i==="dashP"?o=ee(t,n.dashP):i==="dashK"?o=ee(t,n.dashK):i==="sigPK"?o=ee(t,n.sigPK):i==="sigKG"?o=ee(t,n.sigKG):i==="somersault"?o=ee(t,n.somersault??n.sigKG):i==="pppk"?o=ee(t,n.pppk):i==="pppkLow"?o=ee(t,n.pppkLow??n.pppk):i==="ppbp"?o=ee(t,n.ppbp??n.p3):i==="ppbpK"?o=ee(t,n.ppbpK??n.ppk):i==="kk"?o=ee(t,n.kk):i==="throw"||i==="throwF"||i==="throwB"||i==="throwBF"?o=ee(t,n.p1)??e.get(ie.p1):i==="pounce"?o=ee(t,n.pounce)??e.get(15):i==="lowDown"?o=ee(t,n.lowDown??n.cp):i==="jp"?o=e.get(ie.jp):i==="jk"&&(o=e.get(ie.jk)),o=o??ee(t,n.p1)??e.get(ie.p1);const c=o?a.isAir?Math.min(1,s.moveFrame/r)*(o.frameCount-1):Math.min(o.frameCount-1,s.moveFrame*.5):0;return{clip:o,frameFloat:c,loop:!1,useRomY:!a.isAir}}case"throw_exec":{const i=s.stateFrame*.5,a=Uo(s.fighterId,s.activeThrowSlot??"throw"),r=a.meta.followUpClip;if(r&&i>=r.start30){const c=ee(t,r.ref),l=Math.min(((c==null?void 0:c.frameCount)??r.dur30)-1,Math.max(0,i-r.start30));return{clip:c,frameFloat:l,loop:!1,useRomY:!0,addRootXZ:r.addOffsetXZ}}return{clip:ee(t,a.atk),frameFloat:i,loop:!1,useRomY:!0}}case"thrown":{const i=Uo(s.throwAttackerId,s.activeThrowSlot??"throw");return{clip:ee(t,i.def)??e.get(ie.knockdown),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}case"hitstun":return{clip:e.get(s.hitstunLow?ie.hitLow:ie.hitHigh),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0};case"juggle":{const i=e.get(ie.juggle),a=Math.min(19,4+s.stateFrame*.55);return{clip:i,frameFloat:i?Math.min(i.frameCount-1,a):0,loop:!1,useRomY:!0}}case"knockdown":case"ko":{if(s.downHitReactFrames&&s.downHitReactFrames>0){const a=24-s.downHitReactFrames;if(a<6){const o=e.get(26)??e.get(ie.knockdown);return{clip:o,frameFloat:o?Math.min(o.frameCount-1,27+a*.35):0,loop:!1,useRomY:!0}}const r=e.get(116)??e.get(ie.knockdown);return{clip:r,frameFloat:r?Math.min(r.frameCount-1,(a-6)*.25):0,loop:!1,useRomY:!0}}if(s.postThrowDown)return{clip:e.get(116)??e.get(ie.knockdown),frameFloat:0,loop:!1,useRomY:!0};const i=e.get(26)??e.get(ie.knockdown);return s.airLandBounce?{clip:i,frameFloat:i?Math.min(i.frameCount-1,19+s.stateFrame*.5):0,loop:!1,useRomY:!0}:{clip:i,frameFloat:i?Math.min(i.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0}}case"getup":{const i=s.getupKind??"normal",a=i==="midKick"?119:i==="lowKick"?115:i==="rollFwd"?136:i==="rollBack"?128:i==="rollLeft"?93:i==="rollRight"?92:ie.getup,r=e.get(a)??e.get(ie.getup),o=i==="midKick"||i==="lowKick"?72:i==="rollFwd"?80:i==="rollLeft"||i==="rollRight"?70:60,c=Math.min(1,s.stateFrame/o);return{clip:r,frameFloat:r?c*(r.frameCount-1):0,loop:!1,useRomY:!0}}case"ringout":{if(s.ringoutKind==="fwd"){const a=t.bank2.get(590)??e.get(ie.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.ringoutKind==="back"){const a=e.get(ie.ringout);return{clip:a,frameFloat:a?Math.min(a.frameCount-1,s.stateFrame*.5):0,loop:!1,useRomY:!0,allowNegativeRootY:!0}}if(s.y<=-.46)return{clip:e.get(116)??e.get(ie.knockdown),frameFloat:0,loop:!1,useRomY:!0};const i=e.get(ie.juggle);return{clip:i,frameFloat:i?Math.min(i.frameCount-1,4+s.stateFrame*.35):0,loop:!1,useRomY:!1}}case"victory":{const i=s.victoryVariant===1?n.victoryB:n.victoryA;return{clip:ee(t,i)??e.get(90),frameFloat:s.stateFrame*.5,loop:!1,useRomY:!0}}}}function Zg(s,t,e){const[n]=s.def.stanceHandOpen??[.6,.6],i=.5+.5*Math.sin(e*3.2);switch(t.state){case"idle":case"walk_fwd":case"walk_back":{const a=Math.max(.05,Math.min(1,n+(i-.5)*.3));return[a,a,.24]}case"dash_fwd":case"backstep":return[.75,.75,.32];case"crouch":return[.35,.35,.25];case"guard_high":case"guard_low":return[.15,.15,.4];case"jump":return[.9,.9,.3];case"attack":{const a=t.moveId??"p1",r=jn[a],o=Math.max(1,Jo(r)),c=Math.min(1,t.moveFrame/o),l=c>=.12&&c<=.72;return a==="p3"||a==="fp"||a==="bp"||a==="sigPK"?l?[1,1,.55]:[.15,.15,.35]:a==="p1"||a==="p2"||a==="cp"||a==="jp"||a==="dashP"||a==="pounce"||a==="lowDown"?l?[0,0,.55]:[n,n,.3]:a==="throw"||a==="throwF"||a==="throwB"||a==="throwBF"?c<.65?[1,1,.7]:[.85,.85,.4]:[.95,.95,.4]}case"throw_exec":return[.05,.05,.55];case"thrown":case"hitstun":case"juggle":case"knockdown":case"ringout":case"ko":return[1,1,.5];case"getup":return[.85,.85,.3];case"victory":return[.05,.05,.25]}}function Pc(s,t,e,n,i,a=1/60){if(!i||i.bank1.size===0)return;const r=$g(t,i),o=r.clip??i.bank1.get(ie.idle);if(!o)return;Sh(o,r.frameFloat,r.loop,Pn),r.addRootXZ&&(Pn[0]+=r.addRootXZ[0],Pn[2]+=r.addRootXZ[1]);const c=t.state==="getup"&&(t.getupKind==="rollFwd"||t.getupKind==="rollBack"||t.getupKind==="rollLeft"||t.getupKind==="rollRight");if(c&&o){const S=o.frameCount;Pn[0]-=o.channels[0],Pn[2]-=o.channels[2*S]}if(t.state==="juggle"){const S=Math.min(1,t.stateFrame/16);let y=.86*(1-S)+.1*S;if(t.vy<=0&&t.y<.55){const b=Math.max(0,Math.min(1,t.y/.55));y=Math.min(y,.1+b*.24)}Pn[1]=y}t.state==="attack"&&t.moveId==="pounce"&&(Pn[1]=Math.max(.58,Pn[1]));const l=t.state==="throw_exec"||t.state==="thrown",u=t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"),d=(t.state==="knockdown"||t.state==="ko")&&(!!t.postThrowDown||!!t.airLandBounce)&&t.stateFrame<=2,h=t.state==="attack"&&(t.moveId==="pppkLow"||t.moveId==="dfK"||t.moveId==="pppk"),p=t.state==="knockdown"||t.state==="ko",v=l?t.stateFrame<=1?1:r.addRootXZ?.62:.88:d||h||r.allowNegativeRootY||c&&t.stateFrame<=1?1:p?t.stateFrame<=1?.72:1:t.state==="juggle"?.85:t.state==="attack"?t.moveFrame<=1?.82:.95:t.state==="hitstun"?.65:.36;wh(s,Pn,e,n,{applyRootXZ:l||u||c,applyRootY:r.useRomY,allowNegativeRootY:!!r.allowNegativeRootY,blendAlpha:v,groundFeet:!l&&!u&&!c&&!r.allowNegativeRootY&&r.useRomY&&t.state!=="knockdown"&&t.state!=="ko"&&t.state!=="juggle"&&Pn[1]>=.35&&(t.state!=="victory"||Pn[1]<1.15)});const[g,m,f]=Zg(s,t,e);Pi(s,g,m,f),a>0&&Fa(s,a)}const kc=new I;function Qg(s,t,e,n,i){return s.joints[t].getWorldPosition(i),e!==0&&(kc.set(Math.sin(n),0,Math.cos(n)),i.addScaledVector(kc,e)),i}const Kn=1048576,Jg=8126464,tv=9437184;function ev(s){const t=Math.round((s&31)/31*255),e=Math.round((s>>5&31)/31*255),n=Math.round((s>>10&31)/31*255);return[t,e,n]}function Ac(s,t,e){let n=0,i=0,a=0,r=0;const o=e*t*4;for(let d=0;d<t;d+=4){const h=o+d*4;n+=s[h],i+=s[h+1],a+=s[h+2],r++}if(r===0)return 725538;const c=Math.round(n/r)&255,l=Math.round(i/r)&255,u=Math.round(a/r)&255;return c<<16|l<<8|u}function nv(s,t){if(!s||s.byteLength<256)return null;const e=new DataView(s.buffer,s.byteOffset,s.byteLength),n=e.getUint32(0,!0);if(n<Kn+4||n>Kn+256)return null;const i=Math.floor((n-Kn)/4);if(t<0||t>=i)return null;const a=e.getUint32(t*4,!0)-Kn;if(a<0||a+40>s.byteLength)return null;const r=new Uint8Array(262144),o=new Uint16Array(4096);let c=e.getUint32(a,!0)-Kn,l=0;for(;c>=0&&c+8<=s.byteLength&&l<64;){l++;const b=e.getUint32(c,!0),M=e.getUint32(c+4,!0);if(b===0)break;const T=b-Kn;if(T>=0&&T+4<=s.byteLength){const C=e.getUint32(T,!0)*32,_=M-Jg;_>=0&&_+C<=r.length&&T+4+C<=s.byteLength&&r.set(s.subarray(T+4,T+4+C),_)}c+=8}const u=e.getUint32(a+4,!0)-Kn;if(u>=0&&u+8<=s.byteLength){const b=e.getUint32(u,!0),M=e.getUint32(u+4,!0),T=b-tv>>1;for(let P=0;P<M;P++){const C=u+8+P*2;if(C+2>s.byteLength)break;const _=T+P;_>=0&&_<o.length&&(o[_]=e.getUint16(C,!0))}}const d=[],h=[];for(let b=0;b<4;b++)d.push(e.getUint32(a+(2+b)*4,!0)-Kn),h.push(e.getUint32(a+(6+b)*4,!0)-Kn);const p=d[0]!==h[0],v=e.getUint32(d[0]+4,!0),g=e.getUint32(d[0]+8,!0);if(g===0||v===0||g>64||v>64)return null;const m=g*4*8,f=v*8,S=new Uint8Array(m*f*4),y=(b,M)=>{for(let T=0;T<4;T++){const P=b[T];if(P<0||P+12>s.byteLength)continue;const C=e.getUint32(P+4,!0),_=e.getUint32(P+8,!0);for(let x=0;x<C;x++)for(let k=0;k<_;k++){const F=P+12+(x*_+k)*2;if(F+2>s.byteLength)continue;const D=e.getUint16(F,!0),V=D&8191,K=D>>7&255,B=V*32,Y=K*16,z=(T*_+k)*8,et=x*8;for(let j=0;j<8;j++){const q=B+j*4,at=(et+j)*m;for(let lt=0;lt<8;lt++){const X=r[q+(lt>>1)],Q=(lt&1)===0?X>>4&15:X&15;if(M&&Q===0)continue;const[rt,ot,_t]=ev(o[Y+Q]),wt=(at+z+lt)*4;S[wt]=rt,S[wt+1]=ot,S[wt+2]=_t,S[wt+3]=255}}}}};return p?(y(h,!1),y(d,!0)):y(d,!1),{packIndex:t,width:m,height:f,rgba:S,topSkyColor:Ac(S,m,1),bottomGroundColor:Ac(S,m,f-2),twoLayers:p}}const kh=[{id:"akira",label:"Stage 8: Akira — Dawn (夜明け・チェッカー)",ringIds:[9,10],bgPack:7,bgmSlot:4},{id:"jacky",label:"Stage 1: Jacky — Beach (海岸・石畳)",ringIds:[0,1],bgPack:0,bgmSlot:15},{id:"jeffry",label:"Stage 2: Jeffry — Canyon (峡谷・ヘリポート)",ringIds:[14,15,16],bgPack:1,bgmSlot:3},{id:"sarah",label:"Stage 3: Sarah — City (夜景シティ・ネオン)",ringIds:[11,12,13],bgPack:3,bgmSlot:16},{id:"kage",label:"Stage 4: Kage — Mt. Fuji (富士山・丸石)",ringIds:[6,7,8],bgPack:4,bgmSlot:10},{id:"pai",label:"Stage 5: Pai — Lake (霧の湖畔・木板)",ringIds:[2,3],bgPack:6,bgmSlot:9},{id:"wolf",label:"Stage 6: Wolf — Sunset (夕陽・レンガ)",ringIds:[4,5],bgPack:2,bgmSlot:14},{id:"lau",label:"Stage 7: Lau — Desert (砂漠・石板)",ringIds:[17,18,19],bgPack:5,bgmSlot:5},{id:"dural",label:"Final: Dural — Cyber Dawn (夜明け・ヘリポート)",ringIds:[14,15,16],bgPack:7,bgmSlot:13},{id:"none",label:"No Ring (Grid Only)",ringIds:null,bgPack:-1,bgmSlot:4}],Rc=new WeakMap;function iv(s,t){let e=Rc.get(s);return e||(e=new Map,Rc.set(s,e)),e.has(t)||e.set(t,nv(s,t)),e.get(t)??null}function sv(s,t){const e=new re,n=[],i=[],a=[];if(s==="none")return{group:e,geometries:n,materials:i,textures:a,fogColor:725538};const r=kh.find(h=>h.id===s),o=(r==null?void 0:r.bgPack)??7,c=t!=null&&t.stageBgRom&&o>=0?iv(t.stageBgRom,o):null;if(c){const{width:h,height:p,rgba:v,topSkyColor:g,bottomGroundColor:m}=c,f=new Uint8Array(v.length),S=h*4;for(let Tt=0;Tt<p;Tt++){const Zt=Tt*S,L=(p-1-Tt)*S;f.set(v.subarray(Zt,Zt+S),L)}const y=new Mu(f,h,p,xn);y.colorSpace=on,y.wrapS=Ua,y.wrapT=di,y.magFilter=_n,y.minFilter=_n,y.generateMipmaps=!1,y.needsUpdate=!0,a.push(y);const b=92,T={0:.38,1:.08,2:.08,3:.35,4:.06,5:.05,6:.06,7:.07}[o]??.08,P=p>=320?22:23,C=(P- -.55)/Math.max(.25,1-T),_=P-C,x=(P+_)*.5,k=new qo(b,b,C,48,1,!0),F=k.getAttribute("uv");for(let Tt=0;Tt<F.count;Tt++)F.setX(Tt,1-F.getX(Tt));F.needsUpdate=!0;const D=new Xn({map:y,side:ze,depthWrite:!1,fog:!1}),V=new fe(k,D);V.position.y=x;const K={jacky:1.7,jeffry:-1.76,sarah:1.07,kage:-2.2,pai:-.75,wolf:1.38,lau:1.76,akira:1.76,dural:1.76};V.rotation.y=K[s]??0,V.frustumCulled=!1,V.renderOrder=-10,V.matrixAutoUpdate=!1,V.updateMatrix(),e.add(V),n.push(k),i.push(D);const B=new ja(b+1,32);B.rotateX(Math.PI*.5);const Y=new Xn({color:g,side:cn,depthWrite:!1,fog:!1}),z=new fe(B,Y);z.position.y=P-.1,z.frustumCulled=!1,z.renderOrder=-11,z.matrixAutoUpdate=!1,z.updateMatrix(),e.add(z),n.push(B),i.push(Y);const et=-.52,j=new Va(.1,b+.5,48,4);j.rotateX(-Math.PI*.5);const q=j.getAttribute("position"),at=new Float32Array(q.count*3),lt=new te(m),X=lt.clone().lerp(new te(2634308),lt.r+lt.g+lt.b<.25?.35:.14),Q=X.clone().multiplyScalar(.55),rt=new te;for(let Tt=0;Tt<q.count;Tt++){const Zt=q.getX(Tt),L=q.getZ(Tt),Ot=Math.hypot(Zt,L);if(Ot<4.5)rt.copy(Q);else{const Ct=Math.min(1,(Ot-4.5)/(b-4.5));rt.copy(X).lerp(lt,Math.pow(Ct,.7))}at[Tt*3]=rt.r,at[Tt*3+1]=rt.g,at[Tt*3+2]=rt.b}j.setAttribute("color",new Te(at,3));const ot=new Xn({vertexColors:!0,side:cn,fog:!1}),_t=new fe(j,ot);_t.position.y=et,_t.frustumCulled=!1,_t.renderOrder=-6,_t.matrixAutoUpdate=!1,_t.updateMatrix(),e.add(_t),n.push(j),i.push(ot);const wt=new Va(4.02,6.2,4,1);wt.rotateX(-Math.PI*.5),wt.rotateY(Math.PI*.25);const Lt=new Xn({color:X.clone().multiplyScalar(.84),transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),Wt=new fe(wt,Lt);return Wt.position.y=et+.008,Wt.frustumCulled=!1,Wt.renderOrder=-5,Wt.matrixAutoUpdate=!1,Wt.updateMatrix(),e.add(Wt),n.push(wt),i.push(Lt),{group:e,geometries:n,materials:i,textures:a,fogColor:m}}const l=new $o(92,16,10),u=new Xn({color:725538,side:ze,depthWrite:!1,fog:!1}),d=new fe(l,u);return d.frustumCulled=!1,d.renderOrder=-10,e.add(d),n.push(l),i.push(u),{group:e,geometries:n,materials:i,textures:a,fogColor:725538}}class av{constructor(t){R(this,"container");R(this,"renderer");R(this,"scene");R(this,"camera");R(this,"controls");R(this,"modelGroup");R(this,"orientGroup");R(this,"arenaGroup");R(this,"mainMaterial");R(this,"p2Material");R(this,"stageMaterial");R(this,"shadowMaterial");R(this,"ringOutShadowMaterial");R(this,"wireframeMaterial");R(this,"normalLineMaterial");R(this,"gridHelper");R(this,"activeMesh",null);R(this,"activeWire",null);R(this,"activeShadow",null);R(this,"activeNormals",null);R(this,"currentDecoded",null);R(this,"sceneMode","single");R(this,"p1Rig",null);R(this,"p2Rig",null);R(this,"stageGeometries",[]);R(this,"stageBackdropMaterials",[]);R(this,"stageBackdropTextures",[]);R(this,"stageWireMeshes",[]);R(this,"p1Pose","stance");R(this,"p2Pose","stance");R(this,"animTimeSec",0);R(this,"motionCatalog",null);R(this,"customArenaMotion",null);R(this,"simAccumSec",0);R(this,"combatStepCallback",null);R(this,"latestPlayFrame",null);R(this,"camCurrentPos",new I(.25,1.55,4.55));R(this,"camCurrentLook",new I(0,.92,0));R(this,"camDesiredPos",new I(.25,1.55,4.55));R(this,"camDesiredLook",new I(0,.92,0));R(this,"camAxisSide",1);R(this,"stageVerticalOffsetPct",0);R(this,"wasReplay",!1);R(this,"wasVictoryCam",!1);R(this,"victoryCamTime",0);R(this,"replayBaseYaw",0);R(this,"replayOrbitDir",1);R(this,"_camWp1",new I);R(this,"_camWp2",new I);R(this,"p1DiscShadow");R(this,"p2DiscShadow");R(this,"renderFrameParity",0);R(this,"tgpSinLut",null);R(this,"rotAngle",0);R(this,"options",{shadingMode:"model1-rgb555",wireframe:!1,showNormals:!1,showShadow:!0,showGrid:!0,doubleSided:!0,autoRotate:!1,orientation:"model1-ydown",fpsCap:0,dprCap:1.5,qualityPreset:"balanced"});R(this,"rafId",0);R(this,"lastTick",performance.now());R(this,"lastRender",performance.now());R(this,"frameCounter",0);R(this,"fpsAccum",0);R(this,"telemetryCallback",null);R(this,"morphTickCallback",null);R(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.applyCameraViewOffset(),this.renderer.setSize(t,e)});this.container=t,this.renderer=new mg({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(725538,1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.options.dprCap)),this.renderer.setSize(t.clientWidth,t.clientHeight),t.appendChild(this.renderer.domElement),this.scene=new yu,this.scene.background=new te(725538),this.camera=new vn(42,Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight),.12,240),this.camera.position.set(2.4,1.8,3.6),this.controls=new Dg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=.05,this.controls.maxDistance=60,this.modelGroup=new re,this.orientGroup=new re,this.arenaGroup=new re,this.modelGroup.add(this.orientGroup),this.modelGroup.add(this.arenaGroup),this.scene.add(this.modelGroup),this.mainMaterial=Nr(),this.p2Material=Nr(),this.stageMaterial=Nr(),this.syncMaterialSide(),this.shadowMaterial=wc(),this.shadowMaterial.uniforms.uRingHalf.value=4.02,this.ringOutShadowMaterial=wc(),this.ringOutShadowMaterial.uniforms.uPlaneY.value=-.505,this.ringOutShadowMaterial.uniforms.uRingHalf.value=999,this.wireframeMaterial=new Xn({color:3718648,wireframe:!0,transparent:!0,opacity:.42,depthTest:!0}),this.normalLineMaterial=new jo({color:16096779,transparent:!0,opacity:.85}),this.gridHelper=new Ru(12,24,3718648,1976635),this.gridHelper.position.y=-.002,this.scene.add(this.gridHelper);const e=new ja(.56,16);e.rotateX(-Math.PI*.5);const n=new Xn({color:263950,transparent:!0,opacity:.42,depthWrite:!1});this.p1DiscShadow=new fe(e,n),this.p2DiscShadow=new fe(e,n),this.p1DiscShadow.position.y=.019,this.p2DiscShadow.position.y=.019,this.p1DiscShadow.visible=!1,this.p2DiscShadow.visible=!1,this.p1DiscShadow.frustumCulled=!1,this.p2DiscShadow.frustumCulled=!1,this.scene.add(this.p1DiscShadow,this.p2DiscShadow),window.addEventListener("resize",this.handleResize),this.startLoop()}syncMaterialSide(){const t=this.options.doubleSided?cn:An;this.mainMaterial.side=t,this.mainMaterial.needsUpdate=!0,this.p2Material.side=t,this.p2Material.needsUpdate=!0,this.stageMaterial.side=this.options.qualityPreset==="low"?An:t,this.stageMaterial.needsUpdate=!0}setQualityPreset(t){t==="high"?this.updateOptions({qualityPreset:"high",dprCap:2,showShadow:!0,doubleSided:!0}):t==="balanced"?this.updateOptions({qualityPreset:"balanced",dprCap:1.5,showShadow:!0,doubleSided:!0}):this.updateOptions({qualityPreset:"low",dprCap:1,showShadow:!0,doubleSided:!0})}setTgpSinLut(t){this.tgpSinLut=t}setMotionCatalog(t){this.motionCatalog=t}setCustomArenaMotion(t){this.customArenaMotion=t,this.animTimeSec=0}onTelemetry(t){this.telemetryCallback=t}onMorphTick(t){this.morphTickCallback=t}onCombatStep(t){this.combatStepCallback=t}getRigs(){return{p1:this.p1Rig,p2:this.p2Rig}}setPlayMode(t){t?(this.sceneMode="play",this.controls.enabled=!1,this.rotAngle=0,this.modelGroup.rotation.y=0,this.simAccumSec=0,this.camCurrentPos.set(.25,1.34,4.6),this.camCurrentLook.set(0,1.03,0),this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)):(this.controls.enabled=!0,this.sceneMode==="play"&&(this.sceneMode="arena",this.controls.target.copy(this.camCurrentLook),this.controls.update()))}triggerResize(){this.handleResize()}getOptions(){return{...this.options}}applyPalette(t,e="p1"){const n=e==="p1"?this.mainMaterial:e==="p2"?this.p2Material:this.stageMaterial;n.uniforms.uAmbient.value=t.ambient,n.uniforms.uDiffuse.value=t.diffuse,n.uniforms.uSpecularBoost.value=t.specularBoost}setPoses(t,e){this.p1Pose=t,this.p2Pose=e}updateOptions(t){Object.assign(this.options,t);const e=this.options.shadingMode==="model1-rgb555"?0:this.options.shadingMode==="flat-24bit"?1:2;for(const r of[this.mainMaterial,this.p2Material,this.stageMaterial])r.uniforms.uMode.value=e;this.syncMaterialSide(),this.activeWire&&(this.activeWire.visible=this.options.wireframe),this.activeNormals&&(this.activeNormals.visible=this.options.showNormals),this.activeShadow&&(this.activeShadow.visible=this.options.showShadow);const n=this.options.showShadow&&this.options.qualityPreset!=="low",i=this.options.showShadow&&this.options.qualityPreset==="low";for(const r of[this.p1Rig,this.p2Rig])if(r){for(const o of r.wireMeshes)o.visible=this.options.wireframe;for(const o of r.shadowMeshes)o.visible=n;for(const o of r.normalLines)o.visible=this.options.showNormals}this.p1DiscShadow.visible=i&&!!this.p1Rig&&this.sceneMode!=="single",this.p2DiscShadow.visible=i&&!!this.p2Rig&&this.sceneMode!=="single";for(const r of this.stageWireMeshes)r.visible=this.options.wireframe;this.gridHelper.visible=this.options.showGrid,this.sceneMode==="single"&&this.applyOrientationTransform();const a=this.options.dprCap<=0?window.devicePixelRatio||1:Math.min(window.devicePixelRatio||1,this.options.dprCap);this.renderer.setPixelRatio(a),this.handleResize()}setLightAngle(t,e){const n=t*Math.PI/180,i=e*Math.PI/180,a=il(this.tgpSinLut,i),r=a*Ri(this.tgpSinLut,n),o=Ri(this.tgpSinLut,i),c=a*il(this.tgpSinLut,n);for(const l of[this.mainMaterial,this.p2Material,this.stageMaterial,this.shadowMaterial,this.ringOutShadowMaterial])l.uniforms.uLightDir.value.set(r,o,c).normalize()}displayFighterArena(t,e,n,i,a,r,o,c,l=!0,u="akira"){if(this.clearSingleMesh(),this.clearArena(),this.sceneMode="arena",this.controls.enabled=!0,u!=="none"){const m=sv(u,t);this.arenaGroup.add(m.group),this.stageGeometries.push(...m.geometries),this.stageBackdropMaterials.push(...m.materials),this.stageBackdropTextures.push(...m.textures),this.scene.fog=null}else this.scene.fog=null;this.applyPalette(i,"p1"),this.applyPalette(r,"p2"),this.applyPalette(c,"stage");let d=0;if(o&&o.length>0){const m=t.polyBanks[0],f=e.byBank[0],S=new re;S.rotation.x=Math.PI;const y={polyColorIndices:t.polyColorIndices,romPaletteRgb555:t.romPaletteRgb555,useTrueRomColors:!0};let b=0;for(let M=0;M<o.length;M++){const T=o[M],P=f[T];if(!P)continue;const C=Wa(m,P,c,y);this.stageGeometries.push(C.geometry,C.normalLines),d+=C.emittedTriangles;const _=new fe(C.geometry,this.stageMaterial);P.maxY>.25?(_.position.y=.006,_.renderOrder=0):(_.position.y=-.004+b*.0025,_.renderOrder=2-Math.min(b,1),b++),_.matrixAutoUpdate=!1,_.updateMatrix(),S.add(_);const k=new fe(C.geometry,this.wireframeMaterial);k.visible=this.options.wireframe,k.position.y=_.position.y,k.matrixAutoUpdate=!1,k.updateMatrix(),S.add(k),this.stageWireMeshes.push(k)}S.position.y=0,S.matrixAutoUpdate=!1,S.updateMatrix(),this.arenaGroup.add(S)}this.shadowMaterial.uniforms.uPlaneY.value=.018,this.gridHelper.position.y=o?-.52:-.004,this.gridHelper.visible=this.options.showGrid&&u==="none";const h=this.options.showShadow&&this.options.qualityPreset!=="low";this.p1Rig=cc(t,e,n,i,this.mainMaterial,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,h,this.options.showNormals),a?(this.p1Rig.root.position.set(-.95,0,0),this.p1Rig.root.rotation.y=Math.PI*.5,this.arenaGroup.add(this.p1Rig.root),this.p2Rig=cc(t,e,a,r,this.p2Material,this.shadowMaterial,this.wireframeMaterial,this.normalLineMaterial,this.options.wireframe,h,this.options.showNormals),this.p2Rig.root.position.set(.95,0,0),this.p2Rig.root.rotation.y=-Math.PI*.5,this.arenaGroup.add(this.p2Rig.root)):(this.p1Rig.root.position.set(0,0,0),this.p1Rig.root.rotation.y=0,this.arenaGroup.add(this.p1Rig.root));const p=this.options.showShadow&&this.options.qualityPreset==="low";this.p1DiscShadow.visible=p,this.p2DiscShadow.visible=p&&!!this.p2Rig,ba(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion),this.p2Rig&&ba(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null),l&&(this.rotAngle=0,this.modelGroup.rotation.y=0,a?(this.controls.target.set(0,.92,0),this.camera.position.set(.25,1.55,4.55)):(this.controls.target.set(0,.95,0),this.camera.position.set(1.35,1.45,2.55)),this.controls.update());const v=this.p1Rig.totalTriangles,g=this.p2Rig?this.p2Rig.totalTriangles:0;return{p1Triangles:v,p2Triangles:g,stageTriangles:d,totalTriangles:v+g+d,partCount:this.p1Rig.partCount+(this.p2Rig?this.p2Rig.partCount:0)}}displayDecodedMesh(t,e=!0){this.clearArena(),this.clearSingleMesh(),this.sceneMode="single",this.controls.enabled=!0,this.currentDecoded=t;const n=t.radius>0?1/t.radius:1;this.activeMesh=new fe(t.geometry,this.mainMaterial),this.activeWire=new fe(t.geometry,this.wireframeMaterial),this.activeWire.visible=this.options.wireframe,this.activeNormals=new Ga(t.normalLines,this.normalLineMaterial),this.activeNormals.visible=this.options.showNormals,this.activeShadow=new fe(t.geometry,this.shadowMaterial),this.activeShadow.visible=this.options.showShadow;for(const i of[this.activeMesh,this.activeWire,this.activeNormals,this.activeShadow])i.position.set(-t.center.x*n,-t.center.y*n,-t.center.z*n),i.scale.setScalar(n),this.orientGroup.add(i);this.applyOrientationTransform(),this.shadowMaterial.uniforms.uPlaneY.value=0,this.gridHelper.position.y=-.001,e&&(this.rotAngle=0,this.modelGroup.rotation.y=0,this.resetCameraView())}applyOrientationTransform(){if(this.orientGroup.rotation.set(0,0,0),this.options.orientation==="raw-yup"?this.orientGroup.rotation.x=Math.PI:this.options.orientation==="bone-xup"?this.orientGroup.rotation.z=Math.PI/2:this.options.orientation==="bone-zup"&&(this.orientGroup.rotation.x=-Math.PI/2),this.orientGroup.position.set(0,0,0),this.activeMesh){this.orientGroup.updateMatrixWorld(!0);const t=new gi().setFromObject(this.activeMesh);Number.isFinite(t.min.y)&&(this.orientGroup.position.y=-t.min.y)}}resetCameraView(){if(this.rotAngle=0,this.modelGroup.rotation.y=0,this.sceneMode==="arena"){this.controls.target.set(0,.92,0),this.p2Rig?this.camera.position.set(.25,1.55,4.55):this.camera.position.set(1.35,1.45,2.55),this.controls.update();return}if(!this.activeMesh)return;this.orientGroup.updateMatrixWorld(!0);const t=new gi().setFromObject(this.activeMesh),n=Math.max(.2,t.max.y-t.min.y)*.5;this.controls.target.set(0,n,0),this.camera.position.set(2.1,n+1.05,2.5),this.controls.update()}clearArena(){for(this.p1Rig&&(this.arenaGroup.remove(this.p1Rig.root),this.p1Rig.dispose(),this.p1Rig=null),this.p2Rig&&(this.arenaGroup.remove(this.p2Rig.root),this.p2Rig.dispose(),this.p2Rig=null);this.arenaGroup.children.length>0;)this.arenaGroup.remove(this.arenaGroup.children[0]);for(const t of this.stageGeometries)t.dispose();this.stageGeometries=[];for(const t of this.stageBackdropMaterials)t.dispose();this.stageBackdropMaterials=[];for(const t of this.stageBackdropTextures)t.dispose();this.stageBackdropTextures=[],this.stageWireMeshes=[],this.scene.fog=null}clearSingleMesh(){this.activeMesh&&(this.orientGroup.remove(this.activeMesh),this.activeMesh=null),this.activeWire&&(this.orientGroup.remove(this.activeWire),this.activeWire=null),this.activeShadow&&(this.orientGroup.remove(this.activeShadow),this.activeShadow=null),this.activeNormals&&(this.orientGroup.remove(this.activeNormals),this.activeNormals=null),this.currentDecoded&&(this.currentDecoded.geometry.dispose(),this.currentDecoded.normalLines.dispose(),this.currentDecoded=null)}setStageVerticalOffset(t){const e=Math.max(-30,Math.min(35,Math.round(t)));this.stageVerticalOffsetPct=e,this.applyCameraViewOffset()}getStageVerticalOffset(){return this.stageVerticalOffsetPct}applyCameraViewOffset(){const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);if(Math.abs(this.stageVerticalOffsetPct)<.25)this.camera.clearViewOffset();else{const n=Math.round(this.stageVerticalOffsetPct/100*e);this.camera.setViewOffset(t,e,0,n,t,e)}this.camera.updateProjectionMatrix()}startLoop(){const t=e=>{this.rafId=requestAnimationFrame(t);const n=e-this.lastTick;if(this.lastTick=e,this.options.fpsCap===30&&e-this.lastRender<32.5)return;const i=e-this.lastRender;this.lastRender=e;const a=Math.min(i/1e3,.1);if(this.animTimeSec+=a,this.sceneMode==="play"){const c=.016666666666666666;for(this.simAccumSec=Math.min(this.simAccumSec+a,c*3);this.simAccumSec>=c;)if(this.simAccumSec-=c,this.combatStepCallback){const l=this.combatStepCallback();l&&(this.latestPlayFrame=l)}if(this.latestPlayFrame){const{p1:l,p2:u,phase:d,cameraShake:h,replayProgress:p=0,replayWinnerSlot:v=-1,hideP2:g=!1,customCamera:m=null}=this.latestPlayFrame;this.renderFrameParity^=1;const f=this.options.qualityPreset==="low"?this.renderFrameParity===0?a*2:0:a;this.p1Rig&&(this.p1Rig.root.position.set(l.x,l.y,l.z),this.p1Rig.root.rotation.y=l.facingYaw,Pc(this.p1Rig,l,this.animTimeSec,this.tgpSinLut,this.motionCatalog,f),this.syncHeadProp(this.p1Rig,l,a)),this.p2Rig&&(this.p2Rig.root.visible=!g,g||(this.p2Rig.root.position.set(u.x,u.y,u.z),this.p2Rig.root.rotation.y=u.facingYaw,Pc(this.p2Rig,u,this.animTimeSec+.7,this.tgpSinLut,this.motionCatalog,f),this.syncHeadProp(this.p2Rig,u,a)));const S=this.options.showShadow&&this.options.qualityPreset!=="low",y=this.options.showShadow&&this.options.qualityPreset==="low";if(this.p1Rig){const b=l.state==="ringout"||Math.abs(l.x)>4.02||Math.abs(l.z)>4.02,M=b?this.ringOutShadowMaterial:this.shadowMaterial;for(const T of this.p1Rig.shadowMeshes)T.visible=S,S&&T.material!==M&&(T.material=M);if(y){const T=b?-.505:.019,P=Math.max(.45,1-Math.max(0,l.y-T)*.22);this.p1DiscShadow.position.set(l.x,T,l.z),this.p1DiscShadow.scale.setScalar(P),this.p1DiscShadow.visible=!0}else this.p1DiscShadow.visible=!1}else this.p1DiscShadow.visible=!1;if(this.p2Rig){const b=u.state==="ringout"||Math.abs(u.x)>4.02||Math.abs(u.z)>4.02,M=b?this.ringOutShadowMaterial:this.shadowMaterial;for(const T of this.p2Rig.shadowMeshes)T.visible=S&&!g,S&&T.material!==M&&(T.material=M);if(y&&!g){const T=b?-.505:.019,P=Math.max(.45,1-Math.max(0,u.y-T)*.22);this.p2DiscShadow.position.set(u.x,T,u.z),this.p2DiscShadow.scale.setScalar(P),this.p2DiscShadow.visible=!0}else this.p2DiscShadow.visible=!1}else this.p2DiscShadow.visible=!1;if(m){if(this.camDesiredPos.set(m.pos[0],m.pos[1],m.pos[2]),this.camDesiredLook.set(m.look[0],m.look[1],m.look[2]),m.hardCut)this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook);else{const b=1-Math.exp(-8.5*a);this.camCurrentPos.lerp(this.camDesiredPos,b),this.camCurrentLook.lerp(this.camDesiredLook,b)}this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camCurrentLook)}else this.updatePlayCamera(l,u,d,h,a,p,v)}}else this.options.autoRotate&&(this.rotAngle+=a*.45,this.modelGroup.rotation.y=this.rotAngle),this.sceneMode==="arena"?(this.p1Rig&&ba(this.p1Rig,this.p1Pose,this.animTimeSec,this.tgpSinLut,this.motionCatalog,this.customArenaMotion,a),this.p2Rig&&ba(this.p2Rig,this.p2Pose,this.animTimeSec+.9,this.tgpSinLut,this.motionCatalog,null,a)):this.morphTickCallback&&this.morphTickCallback(a),this.controls.update();const r=performance.now();this.renderer.render(this.scene,this.camera);const o=performance.now()-r;if(this.frameCounter++,this.fpsAccum+=n,this.fpsAccum>=350){const c=this.frameCounter*1e3/this.fpsAccum;this.frameCounter=0,this.fpsAccum=0,this.telemetryCallback&&this.telemetryCallback({fps:c,frameMs:o,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,dpr:this.renderer.getPixelRatio(),targetFpsCap:this.options.fpsCap})}};this.rafId=requestAnimationFrame(t)}updatePlayCamera(t,e,n,i,a,r=0,o=-1){let c=t.x,l=t.z,u=e.x,d=e.z;const h=t.state==="throw_exec"||t.state==="thrown"||t.state==="ringout"&&(t.ringoutKind==="fwd"||t.ringoutKind==="back"),p=e.state==="throw_exec"||e.state==="thrown"||e.state==="ringout"&&(e.ringoutKind==="fwd"||e.ringoutKind==="back");(h||p)&&this.p1Rig&&this.p2Rig&&(h&&(this.p1Rig.root.updateMatrixWorld(!0),this.p1Rig.joints.pelvis.getWorldPosition(this._camWp1),c=this._camWp1.x,l=this._camWp1.z),p&&(this.p2Rig.root.updateMatrixWorld(!0),this.p2Rig.joints.pelvis.getWorldPosition(this._camWp2),u=this._camWp2.x,d=this._camWp2.z));const v=(c+u)*.5,g=(l+d)*.5,m=Math.max(Math.max(0,t.y),Math.max(0,e.y)),f=Math.max(-2.2,Math.min(t.y,e.y)),S=1.03+m*.42+(f<0?f*.35:0),y=u-c,b=d-l,M=Math.hypot(y,b);let T=0,P=1;M>.12&&(T=-b/M,P=y/M,P<0&&(T=-T,P=-P));const C=Math.max(1,1.48/Math.max(.65,this.camera.aspect)),_=Math.min(9.2,Math.max(4.1,(3.45+M*.85+m*.6)*C)),x=1.32+m*.36+(M>3.5?.2:0);let k=!1;if(n==="replay"){if(!this.wasReplay){this.wasReplay=!0,this.wasVictoryCam=!1,this.replayOrbitDir=-this.replayOrbitDir;const Q=Math.atan2(T,P);this.replayBaseYaw=Q+this.replayOrbitDir*2.35,k=!0}const V=Math.max(0,Math.min(1,r)),K=o===0?e:o===1?t:e,B=K===t?c:u,Y=K===t?l:d,z=.25+.35*V,et=v+(B-v)*z,j=g+(Y-g)*z,q=.92+m*.32+(K.state==="ringout"?-.22*V:f<0?f*.45:0),at=this.replayBaseYaw+this.replayOrbitDir*.92*V,lt=Math.min(6.4,Math.max(2.85,(2.6+M*.68)*C)),X=Math.max(.55,.86+V*.52+m*.34);this.camDesiredLook.set(et,q,j),this.camDesiredPos.set(et+Math.sin(at)*lt,X,j+Math.cos(at)*lt)}else{this.wasReplay&&(this.wasReplay=!1,k=!0);const V=n==="match_end"?t.wins>=e.wins?t:e:n==="round_end"&&(t.state==="victory"||e.state==="victory")?t.state==="victory"?t:e:null;if(V){this.wasVictoryCam?this.victoryCamTime+=a:(this.wasVictoryCam=!0,this.victoryCamTime=0,k=!0);const K=Math.min(1,this.victoryCamTime/3.4),B=K*K*(3-2*K),Y=V.facingYaw-.42+B*.88,z=(1.78+B*.24)*Math.max(1,1.25/Math.max(.65,this.camera.aspect)),et=1.16+B*.14;this.camDesiredLook.set(V.x,1.18,V.z),this.camDesiredPos.set(V.x+Math.sin(Y)*z,et,V.z+Math.cos(Y)*z)}else{this.wasVictoryCam&&(this.wasVictoryCam=!1,k=!0);const K=.14*this.camAxisSide;this.camDesiredLook.set(v,S,g),this.camDesiredPos.set(v+T*_+y/Math.max(.5,M)*K,x,g+P*_)}}if(k)this.camCurrentPos.copy(this.camDesiredPos),this.camCurrentLook.copy(this.camDesiredLook);else{const V=1-Math.exp(-(n==="replay"?6:7.5)*a);this.camCurrentPos.lerp(this.camDesiredPos,V),this.camCurrentLook.lerp(this.camDesiredLook,V)}const F=i>0?(Math.random()-.5)*i*2.2:0,D=i>0?(Math.random()-.5)*i*1.8:0;this.camera.position.set(this.camCurrentPos.x+F,this.camCurrentPos.y+D,this.camCurrentPos.z),this.camera.lookAt(this.camCurrentLook)}syncHeadProp(t,e,n){if(t.headProp){if(e.hatKnockImpulse){const[i,a,r]=e.hatKnockImpulse;e.hatKnockImpulse=null,kg(t,this.arenaGroup,i,a,r)}else!e.hatKnockedOff&&t.headProp.detached&&Ag(t);Rg(t,n)}}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.clearArena(),this.clearSingleMesh(),this.renderer.dispose()}}function ui(){return{forward:!1,back:!1,up:!1,down:!1,p:!1,k:!1,g:!1,pPressed:!1,kPressed:!1,gPressed:!1,throwPressed:!1,pkPressed:!1,kgPressed:!1,dashFwdPressed:!1,backstepPressed:!1}}const Qt=1/60,Cs=-14.8,rv=7.5,Cc=2.65,Lc=2.05,Ic=5.4,Dc=4.6,Ls=.62,Fc=-.52,Us=160,Uc=1800,xa=2,Je=new I,ya=new I,Ma=new I,Sa=new I,wa=new I,mn=new I;function Ea(s,t,e){return{slot:s,fighterId:e,name:t,x:s===0?-1.15:1.15,y:0,z:0,vx:0,vy:0,vz:0,facingYaw:s===0?Math.PI*.5:-Math.PI*.5,hp:Us,maxHp:Us,trailHp:Us,wins:0,state:"idle",stateFrame:0,moveId:null,moveFrame:0,moveHasHit:!1,moveWhooshPlayed:!1,moveHitCount:0,bufferedChain:null,stunFrames:0,hitstunLow:!1,juggleCount:0,comboCount:0,comboTimer:0,invulnFrames:0,downHitTaken:!1,downHitReactFrames:0,postThrowDown:!1,airLandBounce:!1,hatKnockedOff:!1,hatKnockImpulse:null,getupKind:"normal",getupHasHit:!1,queuedGetup:null,getupMashCount:0,victoryVariant:0,lastMoveLabel:""}}class ov{constructor(t="AKIRA",e="DURAL"){R(this,"p1");R(this,"p2");R(this,"phase","intro");R(this,"phaseFrame",0);R(this,"roundNumber",1);R(this,"timerFrames",Uc);R(this,"hitstopFrames",0);R(this,"slowMoCounter",0);R(this,"ringHalfExtent",3.72);R(this,"ringOutEnabled",!0);R(this,"difficulty","normal");R(this,"autoTestLongDown",!1);R(this,"bannerTitle","ROUND 1");R(this,"bannerSub","READY...");R(this,"calloutP1","");R(this,"calloutP2","");R(this,"calloutTimerP1",0);R(this,"calloutTimerP2",0);R(this,"winnerSlot",-1);R(this,"activeThrow",null);R(this,"cameraShake",0);R(this,"recentBackFrames",[0,0]);R(this,"recentDownFrames",[0,0]);R(this,"sfxQueue",[]);R(this,"sparkQueue",[]);R(this,"aiDecisionCooldown",0);R(this,"aiAction","idle");R(this,"aiActionTimer",0);R(this,"aiInput",ui());R(this,"dummyInput",ui());R(this,"roundWinnerSlot",-1);R(this,"roundVictoryTriggered",!1);R(this,"roundEndCause","ko");R(this,"replayEnabled",!0);R(this,"replayRing",[]);R(this,"replayClip",[]);R(this,"replaySubTick",0);R(this,"replayDone",!1);R(this,"replayP1");R(this,"replayP2");this.p1=Ea(0,t,"akira"),this.p2=Ea(1,e,"dural"),this.replayP1=Ea(0,t,"akira"),this.replayP2=Ea(1,e,"dural"),this.resetMatch(t,e,"akira","dural")}setRingBounds(t){this.ringOutEnabled=t,this.ringHalfExtent=t?3.72:4.5}setDifficulty(t){this.difficulty=t}abortActiveThrow(){this.activeThrow=null,this.p1.activeThrowSlot=void 0,this.p2.activeThrowSlot=void 0,this.recentBackFrames=[0,0],this.recentDownFrames=[0,0]}resetMatch(t,e,n,i){t&&(this.p1.name=t),e&&(this.p2.name=e),n&&(this.p1.fighterId=n),i&&(this.p2.fighterId=i),this.p1.wins=0,this.p2.wins=0,this.roundNumber=1,this.winnerSlot=-1,this.startRound()}startRound(){const t=(e,n)=>{e.x=n===0?-1.15:1.15,e.y=0,e.z=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=n===0?Math.PI*.5:-Math.PI*.5,e.hp=Us,e.trailHp=Us,e.state="idle",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.moveHasHit=!1,e.moveHitCount=0,e.bufferedChain=null,e.stunFrames=0,e.hitstunLow=!1,e.juggleCount=0,e.comboCount=0,e.comboTimer=0,e.invulnFrames=0,e.downHitTaken=!1,e.downHitReactFrames=0,e.postThrowDown=!1,e.airLandBounce=!1,e.hatKnockedOff=!1,e.hatKnockImpulse=null,e.getupKind="normal",e.getupHasHit=!1,e.queuedGetup=null,e.getupMashCount=0,e.lastMoveLabel=""};t(this.p1,0),t(this.p2,1),this.phase="intro",this.phaseFrame=0,this.roundWinnerSlot=-1,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayRing.length=0,this.replayClip.length=0,this.replaySubTick=0,this.replayDone=!1,this.timerFrames=Uc,this.hitstopFrames=0,this.slowMoCounter=0,this.activeThrow=null,this.p1.throwAttackerId=void 0,this.p2.throwAttackerId=void 0,this.bannerTitle=`ROUND ${this.roundNumber}`,this.bannerSub="READY...",this.calloutP1="",this.calloutP2="",this.calloutTimerP1=0,this.calloutTimerP2=0,this.cameraShake=0,this.sfxQueue.push({kind:"roundStart",roundNumber:this.roundNumber})}consumeSfx(){if(this.sfxQueue.length===0)return[];const t=this.sfxQueue.slice();return this.sfxQueue.length=0,t}consumeSparks(){if(this.sparkQueue.length===0)return[];const t=this.sparkQueue.slice();return this.sparkQueue.length=0,t}step(t,e,n,i){this.cameraShake*=.84,this.cameraShake<.002&&(this.cameraShake=0);for(const r of[this.p1,this.p2])r.trailHp>r.hp?r.trailHp=Math.max(r.hp,r.trailHp-1.15):r.trailHp=r.hp,r.comboTimer>0&&(r.comboTimer--,r.comboTimer===0&&(r.comboCount=0)),r.invulnFrames>0&&r.invulnFrames--;if(this.calloutTimerP1>0&&--this.calloutTimerP1===0&&(this.calloutP1=""),this.calloutTimerP2>0&&--this.calloutTimerP2===0&&(this.calloutP2=""),this.phase==="fighting"&&this.hitstopFrames>0){const r=(o,c)=>{if(!(!c||o.state!=="attack"||!o.moveId)){if(c.pPressed){const l=Ei(o.fighterId,o.moveId,"p",{down:c.down,back:c.back});l&&(o.bufferedChain=l)}else if(c.kPressed){const l=Ei(o.fighterId,o.moveId,"k",{down:c.down,back:c.back});l&&(o.bufferedChain=l)}}};r(this.p1,t),this.difficulty==="human"&&r(this.p2,e),this.hitstopFrames--;return}if(this.phaseFrame++,this.phase==="intro"){this.phaseFrame===42?(this.bannerTitle="GO!",this.bannerSub="FIGHT!",this.sfxQueue.push({kind:"roundGo"})):this.phaseFrame>=66&&(this.phase="fighting",this.phaseFrame=0,this.bannerTitle="",this.bannerSub=""),this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1);return}if(this.phase==="replay"){const r=this.phaseFrame>=18&&(t.pPressed||t.kPressed||t.gPressed||t.throwPressed||e!==null&&(e.pPressed||e.kPressed||e.gPressed||e.throwPressed)),o=Math.max(0,this.replayClip.length-1)+16;if(r||this.replaySubTick>=o){this.replayDone=!0,this.phase="round_end",this.phaseFrame=86,this.bannerTitle="",this.bannerSub="";return}this.replaySubTick++;return}if(this.phase==="round_end"){if(this.activeThrow?this.stepActiveThrow():(this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2)),!this.replayDone&&this.roundEndCause!=="timeover"&&this.phaseFrame<=52&&this.recordReplayFrame(),!this.replayDone&&this.replayEnabled&&!this.autoTestLongDown&&this.roundEndCause!=="timeover"&&this.phaseFrame>=76){const o=Math.min(114,this.replayRing.length);if(o>=16){this.replayClip=this.replayRing.slice(this.replayRing.length-o),this.replaySubTick=0,this.phase="replay",this.phaseFrame=0,this.bannerTitle="",this.bannerSub="";return}this.replayDone=!0}const r=this.replayDone||!this.replayEnabled||this.autoTestLongDown||this.roundEndCause==="timeover";if(r&&!this.roundVictoryTriggered&&this.roundWinnerSlot!==-1){const o=this.roundWinnerSlot===0?this.p1:this.p2,c=o.state!=="attack"&&o.state!=="throw_exec"&&o.y<=.01;(this.phaseFrame>=44&&c||this.phaseFrame>=84)&&(this.roundVictoryTriggered=!0,o.state="victory",o.stateFrame=0,o.moveId=null,o.victoryVariant=(o.victoryVariant+1)%3,o.vx=0,o.vz=0,this.sfxQueue.push({kind:"victory",fighterId:o.fighterId,victoryVariant:o.victoryVariant}))}if(r&&this.phaseFrame>=188)if(this.p1.wins>=xa||this.p2.wins>=xa){this.phase="match_end",this.phaseFrame=0;const o=this.p1.wins>=xa?this.p1:this.p2;this.winnerSlot=o.slot,this.bannerTitle=`${o.name} WINS!`,this.bannerSub="PRESS ENTER OR REMATCH",o.state!=="victory"&&(o.state="victory",o.stateFrame=0,this.sfxQueue.push({kind:"victory",fighterId:o.fighterId,victoryVariant:o.victoryVariant}))}else this.roundNumber++,this.startRound();return}if(this.phase==="match_end"){this.p1.stateFrame++,this.p2.stateFrame++,this.stepFighterPhysicsOnly(this.p1),this.stepFighterPhysicsOnly(this.p2);return}if(this.timerFrames>0&&(this.timerFrames--,this.timerFrames===0)){this.resolveTimeOver();return}if(this.activeThrow){this.stepActiveThrow(),this.recordReplayFrame();return}const a=this.difficulty==="dummy"?this.dummyInput:this.difficulty==="human"&&e?e:this.computeCpuInput(this.p2,this.p1);if(this.stepFighter(this.p1,this.p2,t),this.activeThrow){this.recordReplayFrame();return}if(this.stepFighter(this.p2,this.p1,a),this.activeThrow){this.recordReplayFrame();return}if(this.resolveBodyCollision(),this.checkRingOut(),this.phase!=="fighting"){this.recordReplayFrame();return}this.updateFacing(this.p1,this.p2),this.updateFacing(this.p2,this.p1),n&&(n.root.position.set(this.p1.x,this.p1.y,this.p1.z),n.root.rotation.y=this.p1.facingYaw,n.root.updateMatrixWorld(!0)),i&&(i.root.position.set(this.p2.x,this.p2.y,this.p2.z),i.root.rotation.y=this.p2.facingYaw,i.root.updateMatrixWorld(!0)),this.checkAttackHit(this.p1,this.p2,n,i),this.phase==="fighting"&&this.checkAttackHit(this.p2,this.p1,i,n),this.recordReplayFrame()}updateFacing(t,e){if(t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch"||t.state==="guard_high"||t.state==="guard_low"){const n=e.x-t.x,i=e.z-t.z;n*n+i*i>.002&&(t.facingYaw=Math.atan2(n,i))}}stepFighter(t,e,n){if(t.state==="throw_exec"||t.state==="thrown")return;t.stateFrame++;const i=t.slot;n.back?this.recentBackFrames[i]=20:this.recentBackFrames[i]>0&&this.recentBackFrames[i]--,n.down?this.recentDownFrames[i]=20:this.recentDownFrames[i]>0&&this.recentDownFrames[i]--;const a=Math.sin(t.facingYaw),r=Math.cos(t.facingYaw);if(t.state!=="knockdown"&&(t.y>0||t.vy>0||t.state==="jump"||t.state==="juggle")){if(t.state==="jump"){if(t.stateFrame<=6&&n.back&&n.kPressed&&Ya(t.fighterId)){t.y=0,t.vy=0,t.vx=0,t.vz=0,this.startAttack(t,"somersault");return}const l=e.state==="knockdown"||e.state==="juggle"&&e.y<.45&&e.vy<=0;if(t.stateFrame<=28&&n.pPressed&&l&&!e.downHitTaken&&Math.hypot(e.x-t.x,e.z-t.z)<4.5){const d=t.stateFrame>=4&&t.y>.06?Math.max(t.y,.45):0;this.startPounceAttack(t,e,d);return}n.kPressed?this.startAttack(t,"jk"):n.pPressed&&this.startAttack(t,"jp")}else if(t.state==="attack"&&t.moveId){t.moveFrame++;const l=li(t.fighterId,t.moveId);this.emitMoveWhooshIfDue(t,l),t.moveFrame>=l.total60&&(t.state="jump",t.moveId=null,t.stateFrame=0)}t.vy+=Cs*Qt,t.state==="juggle"&&(t.vx*=.968,t.vz*=.968),t.x+=t.vx*Qt,t.y+=t.vy*Qt,t.z+=t.vz*Qt,t.y<=0&&t.vy<=0&&(t.y=0,t.vy=0,t.state==="juggle"?(t.state="knockdown",t.stateFrame=0,t.downHitTaken=!1,t.postThrowDown=!1,t.airLandBounce=!0,this.dropHeadgearOnKnockdown(t,t.vx*.45,3.4,t.vz*.45),t.vx*=.35,t.vz*=.35,t.juggleCount=0,this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)||(this.cameraShake=Math.max(this.cameraShake,.045),this.sfxQueue.push({kind:"matLand"}))):t.state==="attack"&&t.moveId==="pounce"?(t.vx=0,t.vz=0):(t.state="idle",t.moveId=null,t.stateFrame=0,t.vx=0,t.vz=0));return}if(t.state==="hitstun"){t.x+=t.vx*Qt,t.z+=t.vz*Qt,t.vx*=.82,t.vz*=.82,t.stunFrames--,t.stunFrames<=0&&(t.state="idle",t.stateFrame=0,t.vx=0,t.vz=0);return}if(t.state==="knockdown"){t.x+=t.vx*Qt,t.z+=t.vz*Qt,t.vx*=.82,t.vz*=.82,(t.y>0||t.vy>0)&&(t.vy+=Cs*Qt,t.y+=t.vy*Qt,t.y<=0&&t.vy<=0&&(t.y=0,t.vy=0,this.ringOutEnabled&&(Math.abs(t.x)>this.ringHalfExtent||Math.abs(t.z)>this.ringHalfExtent)||this.sfxQueue.push({kind:"matLand"}))),t.downHitReactFrames>0&&t.downHitReactFrames--;const l=this.autoTestLongDown&&t.slot===1,u=!l&&(n.pPressed||n.kPressed||n.gPressed);l||(n.kPressed?(t.getupMashCount++,t.getupMashCount>=3&&(t.queuedGetup=n.down?"lowKick":"midKick")):n.pPressed?(t.getupMashCount++,t.getupMashCount>=3&&t.queuedGetup!=="midKick"&&t.queuedGetup!=="lowKick"&&(t.queuedGetup=n.down?"lowKick":"midKick")):n.gPressed||n.up?t.queuedGetup||(t.queuedGetup=t.z>=0?"rollLeft":"rollRight"):n.dashFwdPressed||n.forward?t.queuedGetup||(t.queuedGetup="rollFwd"):(n.backstepPressed||n.back)&&(t.queuedGetup||(t.queuedGetup="rollBack")),u&&(t.stateFrame+=2));const d=t.postThrowDown||t.airLandBounce,h=l?240:d?76:96,p=d?44:60,v=!l&&(t.queuedGetup==="rollFwd"||t.queuedGetup==="rollBack"||t.queuedGetup==="rollLeft"||t.queuedGetup==="rollRight")&&t.stateFrame>=p&&(n.gPressed||n.dashFwdPressed||n.backstepPressed),g=!l&&(t.queuedGetup==="midKick"||t.queuedGetup==="lowKick")&&t.getupMashCount>=3&&t.stateFrame>=p&&(n.kPressed||n.pPressed);if(t.downHitReactFrames===0&&(v||g||t.stateFrame>=h)){const m=t.queuedGetup??"normal";t.state="getup",t.stateFrame=0,t.getupKind=m,t.getupHasHit=!1,t.queuedGetup=null,t.getupMashCount=0,t.postThrowDown=!1,t.airLandBounce=!1,t.downHitReactFrames=0,t.y=0,t.vy=0,t.vx=0,t.vz=0,t.invulnFrames=m==="rollLeft"||m==="rollRight"?34:m==="rollFwd"||m==="rollBack"?28:m==="midKick"||m==="lowKick"?22:18,m==="rollFwd"?(t.lastMoveLabel="Wake-Up Forward Roll (B1#136)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):m==="rollBack"?(t.lastMoveLabel="Wake-Up Back Roll (B1#128)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):m==="rollLeft"||m==="rollRight"?(t.lastMoveLabel=m==="rollLeft"?"Wake-Up Left Roll (B1#93)":"Wake-Up Right Roll (B1#92)",this.sfxQueue.push({kind:"whoosh",whooshTier:"light"})):m==="midKick"?t.lastMoveLabel="Wake-Up Mid Kick (B1#119)":m==="lowKick"&&(t.lastMoveLabel="Wake-Up Low Sweep (B1#115)")}return}if(t.state==="getup"){const l=t.getupKind??"normal",u=l==="midKick"||l==="lowKick"?72:l==="rollFwd"?80:l==="rollLeft"||l==="rollRight"?70:60;if((l==="midKick"||l==="lowKick")&&(t.stateFrame===26&&this.sfxQueue.push({kind:"whoosh",whooshTier:"heavy",fighterId:t.fighterId}),!t.getupHasHit&&t.stateFrame>=28&&t.stateFrame<=48)){const d=Math.hypot(e.x-t.x,e.z-t.z);if(e.invulnFrames<=0&&e.state!=="knockdown"&&e.state!=="ko"&&e.state!=="ringout"&&e.y<(l==="lowKick"?.35:1)&&d<=1.3){t.getupHasHit=!0;const p=Math.sin(t.facingYaw),v=Math.cos(t.facingYaw);if(e.y<=.05&&(l==="midKick"&&e.state==="guard_high"||l==="lowKick"&&e.state==="guard_low"))e.vx=p*2.2,e.vz=v*2.2,e.stunFrames=14,this.sfxQueue.push({kind:"guard"});else{const m=e.state==="attack",f=m?22:16;e.hp=Math.max(0,e.hp-f),this.cameraShake=Math.max(this.cameraShake,.065),e.hp<=0?(e.state="juggle",e.stateFrame=0,e.vx=p*2.8,e.vz=v*2.8,e.vy=3.8,m&&this.sfxQueue.push({kind:"hitCounter"}),this.triggerKo(t,e)):(this.sfxQueue.push({kind:m?"hitCounter":"hitHeavy"}),l==="lowKick"||m?(e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.vx=p*1.9,e.vz=v*1.9):(e.state="hitstun",e.stateFrame=0,e.stunFrames=18,e.hitstunLow=!1,e.vx=p*2.4,e.vz=v*2.4))}}}if(t.stateFrame>=u){const d=Math.cos(t.facingYaw),h=Math.sin(t.facingYaw);let p=0,v=0;if(l==="rollFwd"?(p=0,v=2.05):l==="rollBack"?(p=0,v=-1.08):l==="rollLeft"?(p=1.18,v=.38):l==="rollRight"&&(p=-1.19,v=.38),p!==0||v!==0){const g=-p*d+v*h,m=p*h+v*d;if(t.x+=g,t.z+=m,l==="rollFwd"){const f=t.x-e.x,S=t.z-e.z,y=Math.hypot(f,S);if(y<Ls){const b=y>.001?f/y:-h,M=y>.001?S/y:-d;t.x=e.x+b*Ls,t.z=e.z+M*Ls}}if(!this.ringOutEnabled){const f=this.ringHalfExtent-.12;t.x=Math.max(-f,Math.min(f,t.x)),t.z=Math.max(-f,Math.min(f,t.z))}}t.state="idle",t.stateFrame=0,t.getupKind="normal",t.getupHasHit=!1,t.vx=0,t.vz=0}return}if(t.state==="dash_fwd"){if(t.x+=t.vx*Qt,t.z+=t.vz*Qt,t.vx*=.92,t.vz*=.92,n.throwPressed){const l=this.resolveThrowMove(t.fighterId,t.slot,n,!1);if(l&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,l);return}}if(n.pkPressed){this.startAttack(t,"sigPK");return}if(n.kgPressed){this.startAttack(t,"sigKG");return}if(n.pPressed){this.startAttack(t,"dashP");return}if(n.kPressed){this.startAttack(t,"dashK");return}t.stateFrame>=14&&(t.state="idle",t.stateFrame=0);return}if(t.state==="backstep"){t.x+=t.vx*Qt,t.z+=t.vz*Qt,t.vx*=.9,t.vz*=.9,t.stateFrame>=20&&(t.state="idle",t.stateFrame=0);return}if(t.state==="attack"&&t.moveId){t.moveFrame++;const l=jn[t.moveId],u=li(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,u),t.moveId==="p1"||t.moveId==="fp"||t.moveId==="bp"||t.moveId==="cp"||t.moveId==="dfP"||t.moveId==="k"||t.moveId==="fk"||t.moveId==="bk"||t.moveId==="ck"||t.moveId==="dfK"){const p=t.moveFrame<=6?this.resolveThrowMove(t.fighterId,t.slot,n,!0):null;if(p&&this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,p);return}if(t.moveFrame<=4&&(n.pkPressed||n.p&&n.k)){this.startAttack(t,"sigPK");return}if(t.moveFrame<=4&&(n.kgPressed||n.k&&n.g)){this.startAttack(t,"sigKG");return}}const h=Math.min(u.total60-2,u.chain60+16);if(t.moveFrame>=1&&t.moveFrame<=h){if(n.pPressed){const p=Ei(t.fighterId,t.moveId,"p",{down:n.down,back:n.back});p&&(t.bufferedChain=p)}else if(n.kPressed){const p=Ei(t.fighterId,t.moveId,"k",{down:n.down,back:n.back});p&&(t.bufferedChain=p)}}if(t.bufferedChain&&t.moveFrame>=u.chain60){const p=t.bufferedChain;this.startAttack(t,p);return}if(t.moveId==="pounce")t.moveFrame<=u.startup60?(t.x+=t.vx*Qt,t.z+=t.vz*Qt):(t.vx=0,t.vz=0);else if(t.moveFrame<=u.activeEnd60&&l.lungeSpeed>0){const p=l.lungeSpeed*(1-t.moveFrame/(u.activeEnd60+4));t.x+=a*p*Qt,t.z+=r*p*Qt}t.moveFrame>=u.total60&&(t.state="idle",t.moveId=null,t.stateFrame=0);return}const o=this.resolveThrowMove(t.fighterId,t.slot,n,!1);if(o){if(this.canThrowOpponent(t,e)){this.startSynchronizedThrow(t,e,o);return}n.forward?this.startAttack(t,"fp"):n.back?this.startAttack(t,"bp"):this.startAttack(t,"p1");return}if((e.state==="knockdown"||e.state==="juggle"&&e.y<.45&&e.vy<=0)&&!e.downHitTaken){const l=Math.hypot(e.x-t.x,e.z-t.z);if(n.pPressed&&n.up&&l<4.5){this.startPounceAttack(t,e,0);return}if(e.state==="knockdown"&&n.pPressed&&!n.g&&(n.down||l<1.38)){this.startAttack(t,"lowDown");return}}if(n.pkPressed||n.pPressed&&n.k||n.kPressed&&n.p){const l=t.fighterId.replace(/-2p$/,"");if((l.startsWith("akira")?"akira":l)==="akira"&&n.forward&&this.recentBackFrames[t.slot]>0){this.recentBackFrames[t.slot]=0,this.startAttack(t,"bp");return}this.startAttack(t,"sigPK");return}if(n.kgPressed||n.kPressed&&n.g||n.gPressed&&n.k){this.startAttack(t,"sigKG");return}if(n.pPressed){const l=t.fighterId.replace(/-2p$/,""),u=l.startsWith("akira")?"akira":l;n.down&&n.forward?this.startAttack(t,"dfP"):u==="akira"&&n.forward&&this.recentDownFrames[t.slot]>0?(this.recentDownFrames[t.slot]=0,this.startAttack(t,"dfP")):n.down?this.startAttack(t,"cp"):n.forward?this.startAttack(t,"fp"):n.back?this.startAttack(t,"bp"):this.startAttack(t,"p1");return}if(n.kPressed){n.up&&n.back&&Ya(t.fighterId)?this.startAttack(t,"somersault"):n.down&&n.forward?this.startAttack(t,"dfK"):n.down?this.startAttack(t,"ck"):n.forward?this.startAttack(t,"fk"):n.back?this.startAttack(t,"bk"):this.startAttack(t,"k");return}if(n.g){t.vx=0,t.vz=0,t.state=n.down?"guard_low":"guard_high";return}if(n.up){t.state="jump",t.stateFrame=0,t.vy=rv;const l=n.forward?2.85:n.back?-2.25:0;t.vx=a*l,t.vz=r*l,this.sfxQueue.push({kind:"whoosh"});return}if(n.dashFwdPressed){t.state="dash_fwd",t.stateFrame=0,t.vx=a*Ic,t.vz=r*Ic;return}if(n.backstepPressed){t.state="backstep",t.stateFrame=0,t.vx=-a*Dc,t.vz=-r*Dc;return}if(n.down){t.vx=0,t.vz=0,t.state="crouch";return}if(n.forward){t.state="walk_fwd",t.vx=a*Cc,t.vz=r*Cc,t.x+=t.vx*Qt,t.z+=t.vz*Qt;return}if(n.back){t.state="walk_back",t.vx=-a*Lc,t.vz=-r*Lc,t.x+=t.vx*Qt,t.z+=t.vz*Qt;return}t.vx=0,t.vz=0,t.state!=="idle"&&(t.state="idle",t.stateFrame=0)}stepFighterPhysicsOnly(t){if(t.stateFrame++,t.state==="attack"&&t.moveId){t.moveFrame++;const e=jn[t.moveId],n=li(t.fighterId,t.moveId);if(this.emitMoveWhooshIfDue(t,n),t.moveFrame<=n.activeEnd60&&e.lungeSpeed>0&&t.y<=.01){const i=Math.sin(t.facingYaw),a=Math.cos(t.facingYaw),r=e.lungeSpeed*.45*(1-t.moveFrame/(n.activeEnd60+4)),o=this.ringHalfExtent-.16;t.x=Math.max(-o,Math.min(o,t.x+i*r*Qt)),t.z=Math.max(-o,Math.min(o,t.z+a*r*Qt))}t.moveFrame>=n.total60&&(t.state=t.y>.01?"jump":"idle",t.moveId=null,t.stateFrame=0)}else(t.state==="dash_fwd"&&t.stateFrame>=14||t.state==="backstep"&&t.stateFrame>=15||t.state==="getup"&&t.stateFrame>=22)&&(t.state="idle",t.stateFrame=0);if(t.state==="ringout"){if(t.ringoutKind==="fwd"||t.ringoutKind==="back"){t.vx=0,t.vz=0,t.y=0,t.vy=0;return}t.vy+=Cs*1.15*Qt,t.vx*=.985,t.vz*=.985,t.x+=t.vx*Qt,t.y+=t.vy*Qt,t.z+=t.vz*Qt;const e=4.95;if(Math.abs(t.x)>=Math.abs(t.z)){const n=Math.sign(t.x)||1;Math.abs(t.x)<e&&t.y<.05&&(t.x+=n*4.2*Qt,Math.abs(t.x)>e&&(t.x=n*e))}else{const n=Math.sign(t.z)||1;Math.abs(t.z)<e&&t.y<.05&&(t.z+=n*4.2*Qt,Math.abs(t.z)>e&&(t.z=n*e))}t.y<=Fc&&(t.y=Fc,t.vy=0,t.vx*=.72,t.vz*=.72);return}t.y>0||t.vy!==0?(t.vy+=Cs*Qt,t.state==="juggle"&&(t.vx*=.968,t.vz*=.968),t.x+=t.vx*Qt,t.y+=t.vy*Qt,t.z+=t.vz*Qt,t.y<=0&&(t.y=0,t.vy=0,t.vx*=.25,t.vz*=.25,t.hp<=0?(t.state="ko",t.stateFrame=0,t.postThrowDown=!1,t.airLandBounce=!0):t.state==="jump"&&(t.state="idle",t.stateFrame=0))):(t.x+=t.vx*Qt,t.z+=t.vz*Qt,t.vx*=.82,t.vz*=.82)}canThrowOpponent(t,e){return this.activeThrow||e.y>.25||e.state==="knockdown"||e.state==="ko"||e.state==="ringout"||e.state==="thrown"||e.state==="throw_exec"||e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck")?!1:Math.hypot(e.x-t.x,e.z-t.z)<=1.24}resolveThrowMove(t,e,n,i){const a=t.replace(/-2p$/,""),r=a.startsWith("akira")?"akira":a,o=this.recentBackFrames[e]>0,c=this.recentDownFrames[e]>0;return!i&&(r==="wolf"||r==="dural")&&n.pPressed&&n.forward&&o&&c&&Rs(r,"throwBF")?(this.recentBackFrames[e]=0,this.recentDownFrames[e]=0,"throwBF"):!i&&(r==="jeffry"||r==="dural")&&n.down&&n.forward&&(n.pkPressed||n.pPressed&&n.k||n.kPressed&&n.p)&&Rs(r,"throwBF")?"throwBF":(i?n.throwPressed||n.p&&n.g:n.throwPressed||n.pPressed&&n.g||n.gPressed&&n.p)?n.forward&&o&&Rs(r,"throwBF")?(this.recentBackFrames[e]=0,"throwBF"):n.forward?Rs(r,"throwF")?"throwF":"throw":n.back?Rs(r,"throwB")?"throwB":"throw":r==="akira"?null:"throw":null}getMoveWhooshTier(t){switch(t){case"p1":case"p2":case"cp":case"jp":return"light";case"pppk":case"pppkLow":case"ppbpK":case"ppk":case"kk":case"bk":case"bp":case"dfP":case"dfK":case"dashP":case"dashK":case"sigPK":case"sigKG":case"somersault":case"pounce":return"heavy";default:return"medium"}}emitMoveWhooshIfDue(t,e){if(t.moveWhooshPlayed||!t.moveId)return;if(t.moveId==="throw"||t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"){if(t.moveFrame<4)return}else{const i=Math.max(1,e.startup60-5);if(t.moveFrame<i)return}t.moveWhooshPlayed=!0;const n=jn[t.moveId];this.sfxQueue.push({kind:"whoosh",whooshTier:this.getMoveWhooshTier(t.moveId),fighterId:n.sfxHeavy?t.fighterId:void 0})}startAttack(t,e){t.state="attack",t.stateFrame=0,t.moveId=e,t.moveFrame=0,t.moveHasHit=!1,t.moveWhooshPlayed=!1,t.moveHitCount=0,t.bufferedChain=null,t.lastMoveLabel=Th(t.fighterId,e)}startPounceAttack(t,e,n=0){this.startAttack(t,"pounce");const i=li(t.fighterId,"pounce"),a=e.x-t.x,r=e.z-t.z,o=Math.hypot(a,r),c=o>.001?a/o:Math.sin(t.facingYaw),l=o>.001?r/o:Math.cos(t.facingYaw),u=e.x-c*.36,d=e.z-l*.36,h=u-t.x,p=d-t.z,v=Math.max(.2,i.startup60*Qt);n>.06?(t.y=n,t.vy=Math.max(1.2,(0-n-.5*Cs*v*v)/v)):(t.y=0,t.vy=0),t.vx=Math.max(-5.8,Math.min(5.8,h/v)),t.vz=Math.max(-5.8,Math.min(5.8,p/v)),t.facingYaw=Math.atan2(a,r)}resolveBodyCollision(){if(this.activeThrow||this.p1.moveId==="pounce"||this.p2.moveId==="pounce"||Math.abs(this.p1.y-this.p2.y)>.95)return;const t=this.p2.x-this.p1.x,e=this.p2.z-this.p1.z,n=Math.hypot(t,e);if(n<Ls){const i=n>.001?t/n:1,a=n>.001?e/n:0,r=(Ls-n)*.52;this.p1.x-=i*r,this.p1.z-=a*r,this.p2.x+=i*r,this.p2.z+=a*r}}checkRingOut(){const t=this.ringHalfExtent;if(!this.ringOutEnabled){for(const e of[this.p1,this.p2])e.x=Math.max(-t,Math.min(t,e.x)),e.z=Math.max(-t,Math.min(t,e.z));return}for(const[e,n]of[[this.p1,this.p2],[this.p2,this.p1]])if(Math.abs(e.x)>t||Math.abs(e.z)>t){const i=e.y>.08||e.vy>.5;e.state="ringout",e.stateFrame=0;const a=Math.abs(e.x)>t?Math.sign(e.x):Math.sign(e.vx),r=Math.abs(e.z)>t?Math.sign(e.z):Math.sign(e.vz),o=a*Math.sin(e.facingYaw)+r*Math.cos(e.facingYaw);if(i){e.ringoutKind="air";const c=Math.abs(e.x)>t?Math.sign(e.x):0,l=Math.abs(e.z)>t?Math.sign(e.z):0;e.vx=c!==0?c*Math.max(3.6,Math.abs(e.vx)):e.vx*.7,e.vz=l!==0?l*Math.max(3.6,Math.abs(e.vz)):e.vz*.7}else{e.ringoutKind=o>=0?"fwd":"back";const c=Math.abs(e.x)>=Math.abs(e.z)?Math.sign(e.x):0,l=Math.abs(e.z)>Math.abs(e.x)?Math.sign(e.z):0,u=Math.atan2(c,l);e.facingYaw=e.ringoutKind==="fwd"?u:u+Math.PI,e.vx=0,e.vz=0,e.y=0,e.vy=0}n.wins++,this.roundWinnerSlot=n.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ringout",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.bannerTitle="RING OUT!",this.bannerSub=`${n.name} TAKES ROUND ${this.roundNumber}`,this.cameraShake=0,this.sfxQueue.push({kind:"ringOut"});return}}checkAttackHit(t,e,n,i){if(t.state!=="attack"||!t.moveId||t.moveHasHit||e.invulnFrames>0||e.state==="ko"||e.state==="ringout")return;const a=jn[t.moveId],r=li(t.fighterId,t.moveId);if(t.moveFrame<r.startup60||t.moveFrame>=r.activeEnd60)return;if(e.state==="knockdown"||a.hitsDowned&&e.state==="juggle"&&e.y<.35){if(!a.hitsDowned)return;const F=t.fighterId.startsWith("akira")&&(t.moveId==="lowDown"||t.moveId==="pounce"),D=F?2:1;if(t.moveHitCount>=D||!F&&e.downHitTaken||F&&t.moveHitCount===0&&e.downHitTaken)return;if(F){const lt=t.moveId==="lowDown"?17:40,X=t.moveId==="lowDown"?29:50;if(t.moveHitCount===0&&t.moveFrame<lt||t.moveHitCount===1&&t.moveFrame<X)return}const V=Math.hypot(e.x-t.x,e.z-t.z),K=a.isPounce?1.6:1.5;if(V>K)return;if(e.state==="juggle"&&(e.state="knockdown",e.stateFrame=30,e.y=0,e.vy=0,e.juggleCount=0),t.moveHitCount++,t.moveHitCount>=D)t.moveHasHit=!0;else if(F){const lt=this.autoTestLongDown&&e.slot===1?240:e.postThrowDown?42:56;e.stateFrame=Math.min(e.stateFrame,lt-22)}e.downHitTaken=!0;const B=e.x-t.x,Y=e.z-t.z,z=Math.hypot(B,Y),et=z>.001?B/z:Math.sin(t.facingYaw),j=z>.001?Y/z:Math.cos(t.facingYaw);e.vy=0,e.y=0,e.vx=et*(a.isPounce?.55:.35),e.vz=j*(a.isPounce?.55:.35),e.downHitReactFrames=24,e.airLandBounce=!0,e.postThrowDown=!1;const q=F?t.moveHitCount===1?Math.round(a.damage*.55):Math.max(6,a.damage-Math.round(a.damage*.55)+4):a.damage;e.hp=Math.max(0,e.hp-q),t.comboCount++,t.comboTimer=55;const at=F&&t.moveHitCount===2?"2 HIT DOWN ATTACK!":"DOWN ATTACK!";t.slot===0?(this.calloutP1=at,this.calloutTimerP1=55):(this.calloutP2=at,this.calloutTimerP2=55),this.hitstopFrames=0,this.cameraShake=.12,e.hp<=0?this.triggerKo(t,e):this.sfxQueue.push({kind:"hitHeavy"});return}if(!(a.hitsDowned&&!a.isPounce)){if(a.isPounce)return}if(a.isThrow){if(this.activeThrow||e.y>.25||e.state==="thrown"||e.state==="throw_exec"||Math.hypot(e.x-t.x,e.z-t.z)>1.24)return;const D=t.moveId==="throwF"||t.moveId==="throwB"||t.moveId==="throwBF"?t.moveId:"throw";t.moveHasHit=!0,this.startSynchronizedThrow(t,e,D);return}const o=e.state==="crouch"||e.state==="guard_low"||e.state==="attack"&&(e.moveId==="cp"||e.moveId==="ck");if(a.hitLevel==="high"&&o&&e.y<=.05)return;if(i)i.joints.head.getWorldPosition(ya),i.joints.torso.getWorldPosition(Ma),i.joints.pelvis.getWorldPosition(Sa);else{const F=o?-.42:0;ya.set(e.x,e.y+1.55+F,e.z),Ma.set(e.x,e.y+1.15+F,e.z),Sa.set(e.x,e.y+.78+F*.6,e.z)}const c=(F,D,V)=>{const K=V.x-D.x,B=V.y-D.y,Y=V.z-D.z,z=K*K+B*B+Y*Y;if(z<1e-6)return F.distanceTo(D);const et=Math.max(0,Math.min(1,((F.x-D.x)*K+(F.y-D.y)*B+(F.z-D.z)*Y)/z)),j=D.x+K*et,q=D.y+B*et,at=D.z+Y*et;return Math.hypot(F.x-j,F.y-q,F.z-at)},l=Math.min(.11,a.hitRadius*.62),u=Math.min(.07,a.reachOffset*.45),d=.12,h=.16,p=.15;let v=!1;if(n){const F=t.moveId==="sigPK"||t.moveId==="dashP"?[["elbowL","wristL"],["elbowR","wristR"],["shoulderL","elbowL"],["shoulderR","elbowR"],["kneeL","ankleL"],["kneeR","ankleR"],["pelvis","torso"]]:t.moveId==="bp"||t.moveId==="fp"||t.moveId==="dfP"?[["elbowL","wristL"],["elbowR","wristR"],["shoulderL","elbowL"],["shoulderR","elbowR"],["pelvis","torso"]]:t.moveId==="fk"||t.moveId==="pppk"||t.moveId==="pppkLow"||t.moveId==="kk"||t.moveId==="bk"||t.moveId==="dfK"||t.moveId==="dashK"||t.moveId==="somersault"?[["kneeL","ankleL"],["kneeR","ankleR"],["hipL","kneeL"],["hipR","kneeR"]]:a.activeLimb==="wristL"||a.activeLimb==="wristR"?[["elbowL","wristL"],["elbowR","wristR"],["shoulderL","elbowL"],["shoulderR","elbowR"]]:a.activeLimb==="ankleL"||a.activeLimb==="ankleR"?[["kneeL","ankleL"],["kneeR","ankleR"]]:[["pelvis","torso"]];let D=1/0;for(const[V,K]of F){n.joints[V].getWorldPosition(wa);const B=K==="wristL"||K==="wristR"||K==="ankleL"||K==="ankleR"||K==="torso"?K:"torso";B===K?Qg(n,B,u,t.facingYaw,mn):(n.joints[K].getWorldPosition(mn),mn.x+=Math.sin(t.facingYaw)*(u*.65),mn.z+=Math.cos(t.facingYaw)*(u*.65));const Y=c(ya,wa,mn),z=c(Ma,wa,mn),et=c(Sa,wa,mn),j=Math.min(Y,z,et);j<D&&(D=j,Je.copy(mn));const q=Y<l+d,at=z<l+h,lt=et<l+p,X=Math.hypot(mn.x-e.x,mn.z-e.z),Q=a.hitLevel==="low"&&e.y<.25&&mn.y<.58&&X<l+.15;if(q||at||lt||Q){v=!0,Je.copy(mn);break}}}else{const F=Math.sin(t.facingYaw),D=Math.cos(t.facingYaw),K=(a.activeLimb==="ankleL"||a.activeLimb==="ankleR"?.88:.74)+u,B=a.hitLevel==="low"?.35:a.hitLevel==="high"?1.38:1.05;Je.set(t.x+F*K,t.y+B,t.z+D*K);const Y=Je.distanceTo(ya)<l+d,z=Je.distanceTo(Ma)<l+h,et=Je.distanceTo(Sa)<l+p,j=Math.hypot(Je.x-e.x,Je.z-e.z),q=a.hitLevel==="low"&&e.y<.25&&j<l+.15;v=Y||z||et||q}if(!v)return;t.moveHasHit=!0;const g=e.y<=.05&&(e.state==="guard_high"&&(a.hitLevel==="high"||a.hitLevel==="mid")||e.state==="guard_low"&&a.hitLevel==="low"),m=Math.sin(t.facingYaw),f=Math.cos(t.facingYaw);if(g){e.vx=m*a.blockPush,e.vz=f*a.blockPush,e.stunFrames=a.blockstun,this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,.025),this.sparkQueue.push({x:Je.x,y:Je.y,z:Je.z,kind:"guard"}),this.sfxQueue.push({kind:"guard"});return}const S=e.state==="attack"&&e.moveId?Math.max(14,li(e.fighterId,e.moveId).activeEnd60):0,y=e.state==="attack"&&e.moveFrame<S,b=e.y>.12||e.state==="juggle";let M=a.damage;y&&(M=Math.round(M*1.25)),b&&(M=Math.max(5,Math.round(M*Math.pow(.82,e.juggleCount)))),e.hp=Math.max(0,e.hp-M),t.comboCount++,t.comboTimer=55;const T=t.comboCount>=2?`${t.comboCount} HIT COMBO!`:y?"COUNTER HIT!":"";if(T&&(t.slot===0?(this.calloutP1=T,this.calloutTimerP1=54):(this.calloutP2=T,this.calloutTimerP2=54)),this.hitstopFrames=0,this.cameraShake=Math.max(this.cameraShake,a.sfxHeavy||y?.085:.035),this.sparkQueue.push({x:Je.x,y:Je.y,z:Je.z,kind:a.sfxHeavy||y?"heavy":"hit"}),e.hp<=0){this.hitstopFrames=0,e.state="juggle",e.stateFrame=0;const F=Math.min(4.2,Math.max(2.2,a.knockback*.95));e.vx=m*F,e.vz=f*F,e.vy=Math.min(5.2,Math.max(3.6,a.launchY)),this.dropHeadgearOnKnockdown(e,m*2.4,4.4,f*2.4),y&&this.sfxQueue.push({kind:"hitCounter"}),this.triggerKo(t,e);return}this.sfxQueue.push({kind:y?"hitCounter":a.sfxHeavy?"hitHeavy":"hitLight"});const P=t.moveId==="p3"&&Ei(t.fighterId,"p3","k",{down:!1,back:!1})!==null,C=t.moveId==="fk"&&t.bufferedChain==="kk",_=P||C?0:a.launchY,x=P||C?1.5:a.knockback,k=_>0||b;if(a.isSweep&&!b)e.state="knockdown",e.stateFrame=0,e.postThrowDown=!1,e.airLandBounce=!1,e.downHitTaken=!1,e.y=0,e.vy=0,e.vx=m*Math.min(2,x),e.vz=f*Math.min(2,x),this.dropHeadgearOnKnockdown(e,m*1.4,3.2,f*1.4);else if(k){e.state="juggle",e.stateFrame=0,e.juggleCount=b?e.juggleCount+1:1;const F=b?Math.max(.55,1-e.juggleCount*.14):1;e.vy=Math.max(2.6,_>0?_:4.2)*F;const D=b?Math.min(2.2,x*.65):x;e.vx=m*D,e.vz=f*D,e.y<.08&&(e.y=.08)}else e.state="hitstun",e.stateFrame=0,e.stunFrames=a.hitstun+(y?4:0),e.hitstunLow=a.hitLevel==="low",e.vx=m*x,e.vz=f*x}startSynchronizedThrow(t,e,n="throw"){const a=Uo(t.fighterId,n).meta,r=e.x-t.x,o=e.z-t.z,c=r*r+o*o>4e-4?Math.atan2(r,o):t.facingYaw;t.state="throw_exec",t.stateFrame=0,t.moveId=null,t.moveFrame=0,t.bufferedChain=null,t.activeThrowSlot=n,t.y=0,t.vx=0,t.vy=0,t.vz=0,t.facingYaw=c,t.comboCount=1,t.comboTimer=a.total30*2+20,e.state="thrown",e.stateFrame=0,e.moveId=null,e.moveFrame=0,e.bufferedChain=null,e.throwAttackerId=t.fighterId,e.activeThrowSlot=n,e.x=t.x,e.z=t.z,e.y=0,e.vx=0,e.vy=0,e.vz=0,e.facingYaw=c,e.juggleCount=0;const l=n==="throwBF"&&(t.fighterId==="wolf"||t.fighterId==="dural")?"GIANT SWING!":n==="throwBF"&&t.fighterId==="jeffry"?"SPLASH MOUNTAIN!":n==="throwB"&&t.fighterId==="kage"?"TENFOOT TOSS!":"THROW!";t.slot===0?(this.calloutP1=l,this.calloutTimerP1=72):(this.calloutP2=l,this.calloutTimerP2=72),this.activeThrow={attackerSlot:t.slot,defenderSlot:e.slot,attackerId:t.fighterId,throwSlot:n,originX:t.x,originZ:t.z,yaw:c,frame:0,duration60:Math.max(30,a.total30*2),slam60:Math.max(10,Math.min(a.total30*2-4,a.slam30*2)),slamDone:!1,extraHit60:a.extraHit30?a.extraHit30*2:-1,extraHitDone:!1,atkEnd:a.atkEnd,defEnd:a.defEnd,defEndKdYawOffset:a.defEndKdYawOffset,atkEndsGrounded:a.atkEndsGrounded,damage:a.damage},this.sfxQueue.push({kind:"throw",fighterId:t.fighterId})}stepActiveThrow(){const t=this.activeThrow;if(!t)return;const e=t.attackerSlot===0?this.p1:this.p2,n=t.defenderSlot===0?this.p1:this.p2;if(t.frame++,e.stateFrame=t.frame,n.stateFrame=t.frame,e.x=t.originX,e.z=t.originZ,e.facingYaw=t.yaw,n.x=t.originX,n.z=t.originZ,n.facingYaw=t.yaw,!t.slamDone&&t.frame>=t.slam60){t.slamDone=!0;const v=Math.cos(t.yaw),g=Math.sin(t.yaw),m=t.originX+-t.defEnd[0]*v+t.defEnd[1]*g,f=t.originZ+t.defEnd[0]*g+t.defEnd[1]*v;if(!(this.ringOutEnabled&&(Math.abs(m)>this.ringHalfExtent||Math.abs(f)>this.ringHalfExtent))){const M=t.extraHit60>0?Math.round(t.damage*.55):t.damage;n.hp=Math.max(0,n.hp-M),this.cameraShake=.14,this.sfxQueue.push({kind:"throwSlam"})}const y=Math.sin(t.yaw),b=Math.cos(t.yaw);this.dropHeadgearOnKnockdown(n,y*2.4,4.4,b*2.4)}if(t.extraHit60>0&&!t.extraHitDone&&t.frame>=t.extraHit60){t.extraHitDone=!0;const v=t.damage-Math.round(t.damage*.55);n.hp=Math.max(0,n.hp-v),this.cameraShake=.12,this.sfxQueue.push({kind:"hitHeavy"})}if(t.frame<t.duration60)return;const i=Math.cos(t.yaw),a=Math.sin(t.yaw),r=(v,g)=>[t.originX+-v*i+g*a,t.originZ+v*a+g*i],[o,c]=r(t.atkEnd[0],t.atkEnd[1]),[l,u]=r(t.defEnd[0],t.defEnd[1]),d=this.ringHalfExtent-.18;e.x=Math.max(-d,Math.min(d,o)),e.z=Math.max(-d,Math.min(d,c)),n.x=l,n.z=u;const h=n.x-e.x,p=n.z-e.z;if(h*h+p*p>.002&&(e.facingYaw=Math.atan2(h,p)),n.facingYaw=t.yaw+t.defEndKdYawOffset,this.activeThrow=null,e.activeThrowSlot=void 0,n.throwAttackerId=void 0,n.activeThrowSlot=void 0,e.state=t.atkEndsGrounded?"getup":"idle",e.stateFrame=0,n.hp<=0){n.state="ko",n.stateFrame=0,n.postThrowDown=!0,this.triggerKo(e,n);return}this.checkRingOut(),this.phase==="fighting"&&(n.state="knockdown",n.stateFrame=0,n.postThrowDown=!0,n.downHitTaken=!1)}dropHeadgearOnKnockdown(t,e,n,i){if(t.hatKnockedOff)return;t.hatKnockedOff=!0;const a=Math.random()>.5?1:-1;t.hatKnockImpulse=[e+a*(.9+Math.random()*.7),n+Math.random()*1.1,i-a*(.8+Math.random()*.7)]}triggerKo(t,e){t.wins++,this.roundWinnerSlot=t.slot,this.roundVictoryTriggered=!1,this.roundEndCause="ko",this.replayDone=!1,this.phase="round_end",this.phaseFrame=0,this.hitstopFrames=0,this.cameraShake=.12;const n=t.hp===t.maxHp;this.bannerTitle=n?"EXCELLENT!":"K.O.!",this.bannerSub=`${t.name} TAKES ROUND ${this.roundNumber}`,this.sfxQueue.push({kind:"ko",isExcellent:n})}resolveTimeOver(){this.phase="round_end",this.phaseFrame=0,this.roundVictoryTriggered=!1,this.roundEndCause="timeover",this.replayDone=!0;const t=this.p1.hp>=this.p2.hp?this.p1:this.p2;t.wins++,this.roundWinnerSlot=t.slot,t.state="victory",t.stateFrame=0,this.roundVictoryTriggered=!0,this.bannerTitle="TIME OVER",this.bannerSub=`${t.name} WINS ON LIFE`,this.sfxQueue.push({kind:"timeOver"}),this.sfxQueue.push({kind:"victory",fighterId:t.fighterId,victoryVariant:t.victoryVariant})}computeAttractP1Input(){return{...this.computeCpuInput(this.p1,this.p2)}}computeCpuInput(t,e){const n=this.aiInput;n.forward=!1,n.back=!1,n.up=!1,n.down=!1,n.p=!1,n.k=!1,n.g=!1,n.pPressed=!1,n.kPressed=!1,n.gPressed=!1,n.throwPressed=!1,n.pkPressed=!1,n.kgPressed=!1,n.dashFwdPressed=!1,n.backstepPressed=!1;const i=e.x-t.x,a=e.z-t.z,r=Math.hypot(i,a),o=this.difficulty==="easy"?.2:this.difficulty==="normal"?.52:.78,c=this.difficulty==="easy"?.04:this.difficulty==="normal"?.09:.14,l=this.difficulty==="easy"?.4:this.difficulty==="normal"?.78:.94;if(t.state==="attack"&&t.moveId&&(t.moveId==="p1"||t.moveId==="p2"||t.moveId==="p3"||t.moveId==="k"||t.moveId==="ppbp")){const d=li(t.fighterId,t.moveId);if(t.moveFrame>=d.chain60-4&&t.moveFrame<=d.chain60+2&&r<2.1&&Math.random()<l){const h=Ei(t.fighterId,t.moveId,"p",{down:!1,back:!1}),p=Ei(t.fighterId,t.moveId,"k",{down:!1,back:!1});if(h&&p)return Math.random()<.56?n.pPressed=!0:n.kPressed=!0,n;if(h)return n.pPressed=!0,n;if(p)return n.kPressed=!0,t.moveId==="p3"&&Math.random()<.45&&(n.down=!0),n}}if(e.state==="juggle"&&r<2&&e.y>.2&&e.y<1.75&&Math.random()<l*.28)return n.pPressed=!0,n;if((e.state==="knockdown"||e.state==="juggle"&&e.y<.35&&e.vy<=0)&&!e.downHitTaken&&t.state!=="attack"&&t.state!=="knockdown"&&t.state!=="getup"&&r<4){if(t.state==="jump"&&t.stateFrame>=6&&t.stateFrame<=14)return n.up=!0,n.p=!0,n.pPressed=!0,n;const d=this.difficulty==="easy"?.12:this.difficulty==="normal"?.3:.52;if(t.state!=="jump"&&Math.random()<d)return Math.random()<.55?n.up=!0:(n.up=!0,n.p=!0,n.pPressed=!0),n}if(e.state==="attack"&&e.moveId&&r<2.15){const d=jn[e.moveId];this.aiActionTimer<=0&&Math.random()<o&&(this.aiAction=d.hitLevel==="low"?"crouch_guard":"guard",this.aiActionTimer=14+Math.floor(Math.random()*10))}if(this.aiActionTimer>0){if(this.aiActionTimer--,this.aiAction==="guard")return n.g=!0,n;if(this.aiAction==="crouch_guard")return n.g=!0,n.down=!0,n}const u=Math.abs(t.x)>this.ringHalfExtent-.85||Math.abs(t.z)>this.ringHalfExtent-.85;if(this.aiDecisionCooldown>0&&this.aiDecisionCooldown--,this.aiDecisionCooldown===0&&r<2.25&&Math.random()<c){const d=Math.random(),h=e.state==="idle"||e.state==="walk_fwd"||e.state==="walk_back"||e.state==="guard_high"||e.state==="guard_low",p=e.state==="guard_high"||e.state==="guard_low"?.58:.36;if(r<1.18&&h&&d<p){const v=Math.random();t.fighterId.startsWith("akira")?v<.5?n.forward=!0:n.back=!0:v<.4?n.forward=!0:v<.72&&(n.back=!0),n.throwPressed=!0}else d<.26?n.pPressed=!0:d<.4?(n.back=!0,n.pPressed=!0):d<.54?(n.forward=!0,n.pPressed=!0):d<.67?(n.forward=!0,n.kPressed=!0):d<.78?n.pkPressed=!0:d<.88?n.kgPressed=!0:d<.95?(n.down=!0,n.kPressed=!0):(n.back=!0,n.kPressed=!0);return this.aiDecisionCooldown=this.difficulty==="easy"?22:this.difficulty==="normal"?12:7,n}return this.aiActionTimer<=0&&(r>1.75?(this.aiAction="approach",this.aiActionTimer=18+Math.floor(Math.random()*16)):r<1.05&&!u&&Math.random()<.35?(this.aiAction="retreat",this.aiActionTimer=12+Math.floor(Math.random()*10)):(this.aiAction=Math.random()<.5?"approach":"idle",this.aiActionTimer=10+Math.floor(Math.random()*14))),this.aiAction==="approach"?(n.forward=!0,r>2.8&&Math.random()<.04&&(n.dashFwdPressed=!0)):this.aiAction==="retreat"&&!u&&(n.back=!0),n}snapFighterForReplay(t){return{x:t.x,y:t.y,z:t.z,facingYaw:t.facingYaw,state:t.state,stateFrame:t.stateFrame,moveId:t.moveId,moveFrame:t.moveFrame,hitstunLow:t.hitstunLow,postThrowDown:t.postThrowDown,airLandBounce:t.airLandBounce,getupKind:t.getupKind,ringoutKind:t.ringoutKind,throwAttackerId:t.throwAttackerId,activeThrowSlot:t.activeThrowSlot,victoryVariant:t.victoryVariant,hatKnockedOff:t.hatKnockedOff}}recordReplayFrame(){!this.replayEnabled||this.autoTestLongDown||(this.replayRing.push({p1:this.snapFighterForReplay(this.p1),p2:this.snapFighterForReplay(this.p2),cameraShake:this.cameraShake}),this.replayRing.length>180&&this.replayRing.shift())}applyReplaySnap(t,e,n,i,a){t.fighterId=e.fighterId,t.name=e.name,t.x=n.x+(i.x-n.x)*a,t.y=n.y+(i.y-n.y)*a,t.z=n.z+(i.z-n.z)*a;let r=i.facingYaw-n.facingYaw;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;t.facingYaw=n.facingYaw+r*a,t.state=n.state,t.stateFrame=n.stateFrame,t.moveId=n.moveId,t.moveFrame=n.moveFrame,t.hitstunLow=n.hitstunLow,t.postThrowDown=n.postThrowDown,t.airLandBounce=n.airLandBounce,t.getupKind=n.getupKind??"normal",t.ringoutKind=n.ringoutKind,t.throwAttackerId=n.throwAttackerId,t.activeThrowSlot=n.activeThrowSlot,t.victoryVariant=n.victoryVariant;const o=t.hatKnockedOff;t.hatKnockedOff=n.hatKnockedOff,t.hatKnockImpulse=!o&&n.hatKnockedOff?[.8,2.2,.7]:null}getRenderFrame(){if(this.phase==="replay"&&this.replayClip.length>0){const t=this.replayClip.length-1,e=Math.min(t,this.replaySubTick),n=this.replayClip[e];return this.applyReplaySnap(this.replayP1,this.p1,n.p1,n.p1,0),this.applyReplaySnap(this.replayP2,this.p2,n.p2,n.p2,0),{p1:this.replayP1,p2:this.replayP2,phase:"replay",cameraShake:n.cameraShake*.5,replayProgress:t>0?Math.min(1,e/t):1,replayWinnerSlot:this.roundWinnerSlot}}return{p1:this.p1,p2:this.p2,phase:this.phase,cameraShake:this.cameraShake,replayProgress:0,replayWinnerSlot:this.roundWinnerSlot}}getHudSnapshot(){const t=Math.floor(this.timerFrames/60),e=Math.floor(this.timerFrames%60/60*100);return{phase:this.phase,roundNumber:this.roundNumber,roundsToWin:xa,timerSec:t,timerCentis:e,isReplay:this.phase==="replay",bannerTitle:this.bannerTitle,bannerSub:this.bannerSub,calloutP1:this.calloutP1,calloutP2:this.calloutP2,p1:{name:this.p1.name,hp:this.p1.hp,trailHp:this.p1.trailHp,maxHp:this.p1.maxHp,wins:this.p1.wins,combo:this.p1.comboCount,state:this.p1.state,lastMove:this.p1.lastMoveLabel},p2:{name:this.p2.name,hp:this.p2.hp,trailHp:this.p2.trailHp,maxHp:this.p2.maxHp,wins:this.p2.wins,combo:this.p2.comboCount,state:this.p2.state,lastMove:this.p2.lastMoveLabel},winnerSlot:this.winnerSlot}}}class lv{constructor(){R(this,"keys",new Set);R(this,"stickPointerId",null);R(this,"stickDirs",{left:!1,right:!1,up:!1,down:!1});R(this,"stickBallEl",null);R(this,"stickShaftEl",null);R(this,"stickGateEl",null);R(this,"stickDirDots",null);R(this,"actionPointers",new Map);R(this,"actionButtonsEl",[]);R(this,"activeActions",{p:!1,k:!1,g:!1,throw:!1});R(this,"extBtnHold",{p:0,k:0,g:0,throw:0});R(this,"extDirHoldFrames",0);R(this,"extLastDir",{dx:0,dy:0,tag:""});R(this,"editMode",!1);R(this,"p1Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});R(this,"p2Prev",{p:!1,k:!1,g:!1,throw:!1,pk:!1,kg:!1,fwd:!1,back:!1});R(this,"p1LastFwdTap",0);R(this,"p1LastBackTap",0);R(this,"p2LastFwdTap",0);R(this,"p2LastBackTap",0);R(this,"p1Out",ui());R(this,"p2Out",ui());R(this,"enabled",!1);R(this,"local2p",!1);R(this,"rematchCallback",null);R(this,"onKeyDown",t=>{if(!this.enabled||t.target instanceof HTMLInputElement||t.target instanceof HTMLSelectElement)return;const e=t.code;if((e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Space")&&t.preventDefault(),e==="Enter"&&this.rematchCallback){this.rematchCallback();return}this.keys.add(e)});R(this,"onKeyUp",t=>{this.keys.delete(t.code)});R(this,"onBlur",()=>{this.keys.clear(),this.clearTouchState()});R(this,"onGlobalPointerMove",t=>{if(!this.editMode){if(this.stickPointerId===t.pointerId){t.preventDefault(),this.updateStickFromPoint(t.clientX,t.clientY);return}this.actionPointers.has(t.pointerId)&&(t.preventDefault(),this.actionPointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.recomputeActionButtons())}});R(this,"onGlobalPointerEnd",t=>{this.stickPointerId===t.pointerId&&(this.stickPointerId=null,this.resetStickVisual()),this.actionPointers.delete(t.pointerId)&&this.recomputeActionButtons()});window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),window.addEventListener("pointermove",this.onGlobalPointerMove,{passive:!1}),window.addEventListener("pointerup",this.onGlobalPointerEnd),window.addEventListener("pointercancel",this.onGlobalPointerEnd)}setEnabled(t){this.enabled=t,t||(this.keys.clear(),this.clearTouchState())}setEditMode(t){this.editMode=t,t&&this.clearTouchState()}setLocal2P(t){this.local2p=t}onRematchShortcut(t){this.rematchCallback=t}bindVirtualPad(t){const e=t.querySelector("#vpad-stick-zone");this.stickGateEl=t.querySelector("#vpad-stick-gate"),this.stickBallEl=t.querySelector("#vpad-stick-ball"),this.stickShaftEl=t.querySelector("#vpad-stick-shaft"),this.stickDirDots=t.querySelectorAll("[data-stick-dir]");const n=t.querySelectorAll("[data-vpad-btn-zone]");this.actionButtonsEl=Array.from(t.querySelectorAll("[data-vbtn]")),e&&e.addEventListener("pointerdown",i=>{var a;this.editMode||(a=i.target)!=null&&a.closest(".vpad-resize-handle")||(i.preventDefault(),this.stickPointerId===null&&(this.stickPointerId=i.pointerId,this.updateStickFromPoint(i.clientX,i.clientY)))},{passive:!1}),n.forEach(i=>{i.addEventListener("pointerdown",a=>{var r;this.editMode||(r=a.target)!=null&&r.closest(".vpad-resize-handle")||(a.preventDefault(),this.actionPointers.set(a.pointerId,{x:a.clientX,y:a.clientY}),this.recomputeActionButtons())},{passive:!1})})}updateStickFromPoint(t,e){const n=this.stickGateEl;if(!n)return;const i=n.getBoundingClientRect(),a=i.left+i.width*.5,r=i.top+i.height*.5,o=Math.max(24,i.width*.5),c=i.width/Math.max(1,n.offsetWidth),l=o*.72,u=t-a,d=e-r,h=Math.hypot(u,d),p=Math.min(h,l),v=h>.001?u/h:0,g=h>.001?d/h:0,m=v*p/Math.max(.25,c),f=g*p/Math.max(.25,c);if(this.stickBallEl&&(this.stickBallEl.classList.add("active"),this.stickBallEl.style.transform=`translate(calc(-50% + ${m.toFixed(1)}px), calc(-50% + ${f.toFixed(1)}px))`),this.stickShaftEl){const C=Math.hypot(m,f),_=Math.atan2(f,m)*180/Math.PI;this.stickShaftEl.style.width=`${C.toFixed(1)}px`,this.stickShaftEl.style.transform=`translateY(-50%) rotate(${_.toFixed(1)}deg)`,this.stickShaftEl.style.opacity=C>2?"1":"0"}const S=l*.19;let y=!1,b=!1,M=!1,T=!1,P="";if(h>=S){const C=Math.atan2(d,u)*180/Math.PI;C>=-22.5&&C<22.5?(b=!0,P="e"):C>=22.5&&C<67.5?(b=!0,T=!0,P="se"):C>=67.5&&C<112.5?(T=!0,P="s"):C>=112.5&&C<157.5?(y=!0,T=!0,P="sw"):C>=157.5||C<-157.5?(y=!0,P="w"):C>=-157.5&&C<-112.5?(y=!0,M=!0,P="nw"):C>=-112.5&&C<-67.5?(M=!0,P="n"):(b=!0,M=!0,P="ne")}this.stickDirs.left=y,this.stickDirs.right=b,this.stickDirs.up=M,this.stickDirs.down=T,this.stickDirDots&&this.stickDirDots.forEach(C=>{C.classList.toggle("lit",C.dataset.stickDir===P)})}resetStickVisual(){this.stickDirs.left=!1,this.stickDirs.right=!1,this.stickDirs.up=!1,this.stickDirs.down=!1,this.stickBallEl&&(this.stickBallEl.classList.remove("active"),this.stickBallEl.style.transform="translate(-50%, -50%)"),this.stickShaftEl&&(this.stickShaftEl.style.width="0px",this.stickShaftEl.style.opacity="0"),this.stickDirDots&&this.stickDirDots.forEach(t=>t.classList.remove("lit"))}recomputeActionButtons(){const t={p:!1,k:!1,g:!1,throw:!1};if(this.actionPointers.size>0){const e=this.actionButtonsEl.map(n=>({el:n,name:n.dataset.vbtn,rect:n.getBoundingClientRect(),isRound:n.classList.contains("round")}));for(const n of this.actionPointers.values())for(const i of e)if(i.isRound){const a=i.rect.left+i.rect.width*.5,r=i.rect.top+i.rect.height*.5,o=Math.max(i.rect.width,i.rect.height)*.5+8;(n.x-a)*(n.x-a)+(n.y-r)*(n.y-r)<=o*o&&(t[i.name]=!0)}else n.x>=i.rect.left-4&&n.x<=i.rect.right+4&&n.y>=i.rect.top-4&&n.y<=i.rect.bottom+4&&(t[i.name]=!0)}this.activeActions=t;for(const e of this.actionButtonsEl){const n=e.dataset.vbtn;e.classList.toggle("pressed",!!t[n])}}clearTouchState(){this.stickPointerId=null,this.resetStickVisual(),this.actionPointers.clear(),this.recomputeActionButtons()}renderExternalPadState(t,e){const n=e?t.back:t.forward,i=e?t.forward:t.back,a=t.up,r=t.down;let o=(i?1:0)-(n?1:0),c=(r?1:0)-(a?1:0),l="";a&&n?l="nw":a&&i?l="ne":r&&n?l="sw":r&&i?l="se":a?l="n":r?l="s":n?l="w":i&&(l="e"),l?(this.extLastDir={dx:o,dy:c,tag:l},this.extDirHoldFrames=6):this.extDirHoldFrames>0&&(this.extDirHoldFrames--,o=this.extLastDir.dx,c=this.extLastDir.dy,l=this.extLastDir.tag);const u=this.stickGateEl;if(u){const f=Math.max(24,(u.offsetWidth||120)*.5)*.68,S=Math.hypot(o,c),y=S>0?o/S*f:0,b=S>0?c/S*f:0;if(this.stickBallEl&&(this.stickBallEl.classList.toggle("active",S>0),this.stickBallEl.style.transform=S>0?`translate(calc(-50% + ${y.toFixed(1)}px), calc(-50% + ${b.toFixed(1)}px))`:"translate(-50%, -50%)"),this.stickShaftEl){const M=Math.hypot(y,b),T=Math.atan2(b,y)*180/Math.PI;this.stickShaftEl.style.width=`${M.toFixed(1)}px`,this.stickShaftEl.style.transform=`translateY(-50%) rotate(${T.toFixed(1)}deg)`,this.stickShaftEl.style.opacity=M>2?"1":"0"}this.stickDirDots&&this.stickDirDots.forEach(M=>{M.classList.toggle("lit",l!==""&&M.dataset.stickDir===l)})}const d=t.p||t.pPressed,h=t.k||t.kPressed,p=t.g||t.gPressed,v=t.throwPressed||d&&p,g=6;this.extBtnHold.p=d?g:Math.max(0,this.extBtnHold.p-1),this.extBtnHold.k=h?g:Math.max(0,this.extBtnHold.k-1),this.extBtnHold.g=p?g:Math.max(0,this.extBtnHold.g-1),this.extBtnHold.throw=v?g:Math.max(0,this.extBtnHold.throw-1);for(const m of this.actionButtonsEl){const f=m.dataset.vbtn;m.classList.toggle("pressed",this.extBtnHold[f]>0)}}resetExternalPadState(){this.extBtnHold={p:0,k:0,g:0,throw:0},this.extDirHoldFrames=0,this.resetStickVisual();for(const t of this.actionButtonsEl){const e=t.dataset.vbtn;t.classList.toggle("pressed",!!this.activeActions[e])}}sampleP1(t){const e=this.keys,n=this.stickDirs,i=this.activeActions,a=!this.local2p,r=e.has("KeyA")||a&&e.has("ArrowLeft")||n.left,o=e.has("KeyD")||a&&e.has("ArrowRight")||n.right,c=e.has("KeyW")||a&&e.has("ArrowUp")||n.up,l=e.has("KeyS")||a&&e.has("ArrowDown")||n.down,u=e.has("KeyJ")||e.has("KeyX")||i.p,d=e.has("KeyK")||e.has("KeyC")||i.k,h=e.has("KeyL")||e.has("KeyZ")||i.g,p=e.has("KeyU")||e.has("Space")||i.throw||u&&h,v=e.has("KeyI")||u&&d,g=e.has("KeyO")||d&&h,m=t?o:r,f=t?r:o,S=performance.now(),y=m&&!this.p1Prev.fwd,b=f&&!this.p1Prev.back;let M=!1;y&&(S-this.p1LastFwdTap<250&&(M=!0),this.p1LastFwdTap=S);let T=!1;b&&(S-this.p1LastBackTap<250&&(T=!0),this.p1LastBackTap=S);const P=this.p1Out;return P.forward=m,P.back=f,P.up=c,P.down=l,P.p=u,P.k=d,P.g=h,P.pPressed=u&&!this.p1Prev.p,P.kPressed=d&&!this.p1Prev.k,P.gPressed=h&&!this.p1Prev.g,P.throwPressed=p&&!this.p1Prev.throw,P.pkPressed=v&&!this.p1Prev.pk,P.kgPressed=g&&!this.p1Prev.kg,P.dashFwdPressed=M,P.backstepPressed=T,this.p1Prev.p=u,this.p1Prev.k=d,this.p1Prev.g=h,this.p1Prev.throw=p,this.p1Prev.pk=v,this.p1Prev.kg=g,this.p1Prev.fwd=m,this.p1Prev.back=f,this.stickPointerId===null&&this.actionPointers.size===0&&!this.editMode&&this.renderKeyboardPadState(r,o,c,l,u,d,h,p),P}renderKeyboardPadState(t,e,n,i,a,r,o,c){const l=(e?1:0)-(t?1:0),u=(i?1:0)-(n?1:0);let d="";n&&t?d="nw":n&&e?d="ne":i&&t?d="sw":i&&e?d="se":n?d="n":i?d="s":t?d="w":e&&(d="e");const h=this.stickGateEl;if(h){const g=Math.max(24,(h.offsetWidth||120)*.5)*.68,m=Math.hypot(l,u),f=m>0?l/m*g:0,S=m>0?u/m*g:0;if(this.stickBallEl&&(this.stickBallEl.classList.toggle("active",m>0),this.stickBallEl.style.transform=m>0?`translate(calc(-50% + ${f.toFixed(1)}px), calc(-50% + ${S.toFixed(1)}px))`:"translate(-50%, -50%)"),this.stickShaftEl){const y=Math.hypot(f,S),b=Math.atan2(S,f)*180/Math.PI;this.stickShaftEl.style.width=`${y.toFixed(1)}px`,this.stickShaftEl.style.transform=`translateY(-50%) rotate(${b.toFixed(1)}deg)`,this.stickShaftEl.style.opacity=y>2?"1":"0"}this.stickDirDots&&this.stickDirDots.forEach(y=>{y.classList.toggle("lit",d!==""&&y.dataset.stickDir===d)})}const p={p:a,k:r,g:o,throw:c};for(const v of this.actionButtonsEl){const g=v.dataset.vbtn;v.classList.toggle("pressed",!!p[g])}}sampleP2(t){const e=this.keys,n=e.has("ArrowLeft"),i=e.has("ArrowRight"),a=e.has("ArrowUp"),r=e.has("ArrowDown"),o=e.has("Numpad1")||e.has("KeyN"),c=e.has("Numpad2")||e.has("KeyM"),l=e.has("Numpad3")||e.has("Comma"),u=e.has("Numpad0")||e.has("Period")||o&&l,d=e.has("Numpad4")||o&&c,h=e.has("Numpad5")||c&&l,p=t?i:n,v=t?n:i,g=performance.now();let m=!1;p&&!this.p2Prev.fwd&&(g-this.p2LastFwdTap<250&&(m=!0),this.p2LastFwdTap=g);let f=!1;v&&!this.p2Prev.back&&(g-this.p2LastBackTap<250&&(f=!0),this.p2LastBackTap=g);const S=this.p2Out;return S.forward=p,S.back=v,S.up=a,S.down=r,S.p=o,S.k=c,S.g=l,S.pPressed=o&&!this.p2Prev.p,S.kPressed=c&&!this.p2Prev.k,S.gPressed=l&&!this.p2Prev.g,S.throwPressed=u&&!this.p2Prev.throw,S.pkPressed=d&&!this.p2Prev.pk,S.kgPressed=h&&!this.p2Prev.kg,S.dashFwdPressed=m,S.backstepPressed=f,this.p2Prev.p=o,this.p2Prev.k=c,this.p2Prev.g=l,this.p2Prev.throw=u,this.p2Prev.pk=d,this.p2Prev.kg=h,this.p2Prev.fwd=p,this.p2Prev.back=v,S}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),window.removeEventListener("pointermove",this.onGlobalPointerMove),window.removeEventListener("pointerup",this.onGlobalPointerEnd),window.removeEventListener("pointercancel",this.onGlobalPointerEnd)}}function cv(s,t){const e=t?s.back:s.forward,n=t?s.forward:s.back;let i="●";s.up&&e?i="↖":s.up&&n?i="↗":s.down&&e?i="↙":s.down&&n?i="↘":s.up?i="↑":s.down?i="↓":e?i="←":n&&(i="→");const a=[];return(s.p||s.pPressed)&&a.push("P"),(s.k||s.kPressed)&&a.push("K"),(s.g||s.gPressed)&&a.push("G"),s.throwPressed&&!(s.p&&s.g)&&a.push("P+G"),{arrow:i,buttons:a}}function hv(s,t){s.forward=t==="F"||t==="UF"||t==="DF",s.back=t==="B"||t==="UB"||t==="DB",s.up=t==="U"||t==="UF"||t==="UB",s.down=t==="D"||t==="DF"||t==="DB"}function dv(s){const t=s.replace(/-2p$/,""),e=t.startsWith("akira")?"akira":t,n=o=>li(e,o).chain60,i=o=>Th(e,o),a=[];a.push({id:"pp",name:"2連パンチ (P-P)",command:"P → P",expectedSeq:["p1","p2"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:26,dir:"N"}]}),a.push({id:"pk",name:"ワンツーキック (P-K)",command:"P → K",expectedSeq:["p1","pk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p1")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&a.push({id:"ppp",name:"3連パンチ (P-P-P)",command:"P → P → P",expectedSeq:["p1","p2","p3"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:32,dir:"N"}]}),e!=="akira"&&e!=="wolf"&&e!=="jeffry"&&a.push({id:"ppk",name:"3連コンビネーション (P-P-K)",command:"P → P → K",expectedSeq:["p1","p2","ppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p2")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:38,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="kage"||e==="dural")&&a.push({id:"pppk",name:"4連コンボ (P-P-P-K)",command:"P → P → P → K",expectedSeq:["p1","p2","p3","pppk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p3")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:48,dir:"N"}]}),(e==="pai"||e==="lau"||e==="sarah"||e==="dural")&&a.push({id:"pppkLow",name:"4連下段派生 (P-P-P-↓+K)",command:"P → P → P → ↓+K",expectedSeq:["p1","p2","p3","pppkLow"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p2")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p3")-3),dir:"D"},{frames:1,dir:"D",k:!0,kTap:!0},{frames:45,dir:"N"}]}),e==="jacky"&&a.push({id:"ppbpK",name:"ビート&スピン (P-P-←+P-K)",command:"P → P → ←+P → K",expectedSeq:["p1","p2","ppbp","ppbpK"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p1")-3),dir:"N"},{frames:1,dir:"N",p:!0,pTap:!0},{frames:Math.max(4,n("p2")-3),dir:"B"},{frames:1,dir:"B",p:!0,pTap:!0},{frames:Math.max(4,n("ppbp")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:42,dir:"N"}]}),(e==="jacky"||e==="sarah")&&a.push({id:"kk",name:"2連キック (K-K)",command:"K → K",expectedSeq:["k","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"N",k:!0,kTap:!0},{frames:Math.max(5,n("k")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:36,dir:"N"}]}),e==="sarah"&&a.push({id:"fk-kk",name:"ニー&キック (→+K-K)",command:"→+K → K",expectedSeq:["fk","kk"],setup:"close",buildSteps:()=>[{frames:1,dir:"F",k:!0,kTap:!0},{frames:Math.max(5,n("fk")-3),dir:"N"},{frames:1,dir:"N",k:!0,kTap:!0},{frames:36,dir:"N"}]}),Ya(e)&&a.push({id:"somersault",name:"サマーソルトキック (↖+K)",command:"↖(後上) + K",expectedSeq:["somersault"],setup:"mid",buildSteps:()=>[{frames:2,dir:"UB",k:!0,kTap:!0},{frames:48,dir:"N"}]}),a.push({id:"fp",name:i("fp"),command:"→ + P",expectedSeq:["fp"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,pTap:!0},{frames:32,dir:"N"}]},{id:"fk",name:i("fk"),command:"→ + K",expectedSeq:["fk"],setup:"close",buildSteps:()=>[{frames:2,dir:"F",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"cp",name:i("cp"),command:"↓ + P",expectedSeq:["cp"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:28,dir:"N"}]},{id:"ck",name:i("ck"),command:"↓ + K",expectedSeq:["ck"],setup:"close",buildSteps:()=>[{frames:2,dir:"D",k:!0,kTap:!0},{frames:36,dir:"N"}]},{id:"dfP",name:i("dfP"),command:e==="akira"?"↘ + P (or ↓→+P)":"↘ + P",expectedSeq:["dfP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",p:!0,pTap:!0},{frames:34,dir:"N"}]},{id:"dfK",name:i("dfK"),command:"↘ + K",expectedSeq:["dfK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"DF",k:!0,kTap:!0},{frames:42,dir:"N"}]},{id:"bp",name:i("bp"),command:e==="akira"?"← + P (or ←→+P+K)":"← + P",expectedSeq:["bp"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",p:!0,pTap:!0},{frames:36,dir:"N"}]},{id:"bk",name:i("bk"),command:"← + K",expectedSeq:["bk"],setup:"mid",buildSteps:()=>[{frames:2,dir:"B",k:!0,kTap:!0},{frames:38,dir:"N"}]},{id:"dashP",name:i("dashP"),command:"→→ + P",expectedSeq:["dashP"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",p:!0,pTap:!0},{frames:42,dir:"N"}]},{id:"dashK",name:i("dashK"),command:"→→ + K",expectedSeq:["dashK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"F",dashFwd:!0},{frames:2,dir:"F",k:!0,kTap:!0},{frames:48,dir:"N"}]},{id:"sigPK",name:i("sigPK"),command:"P + K",expectedSeq:["sigPK"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",p:!0,k:!0,pTap:!0,kTap:!0},{frames:40,dir:"N"}]},{id:"sigKG",name:i("sigKG"),command:"K + G",expectedSeq:["sigKG"],setup:"mid",buildSteps:()=>[{frames:2,dir:"N",k:!0,g:!0,kTap:!0,gTap:!0},{frames:40,dir:"N"}]}),e==="akira"?a.push({id:"akira-no-pg",name:"P+G単体投げなし確認 (原作仕様)",command:"N + P+G (投げ不発)",expectedSeq:[],expectNoThrow:!0,setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]},{id:"akira-cmd-throw",name:"倒身捜腿 Toushin Soutai (→+P+G)",command:"→ + P+G",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}):a.push({id:"throw",name:"通常投げ (P+G)",command:"P + G",expectedSeq:["throw"],expectThrowExec:!0,expectThrowSlot:"throw",setup:"close",buildSteps:()=>[{frames:2,dir:"N",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]});const r=Za[e];if(r&&(r.throwF&&a.push({id:"cmd-throw-f",name:r.throwF.label,command:r.throwF.cmd,expectedSeq:["throwF"],expectThrowExec:!0,expectThrowSlot:"throwF",setup:"close",buildSteps:()=>[{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwB&&a.push({id:"cmd-throw-b",name:r.throwB.label,command:r.throwB.cmd,expectedSeq:["throwB"],expectThrowExec:!0,expectThrowSlot:"throwB",setup:"close",buildSteps:()=>[{frames:2,dir:"B",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]}),r.throwBF)){const o=e==="wolf";a.push({id:"cmd-throw-bf",name:r.throwBF.label,command:r.throwBF.cmd,expectedSeq:["throwBF"],expectThrowExec:!0,expectThrowSlot:"throwBF",setup:"close",buildSteps:()=>o?[{frames:3,dir:"B"},{frames:3,dir:"DB"},{frames:3,dir:"D"},{frames:3,dir:"DF"},{frames:2,dir:"F",p:!0,pTap:!0},{frames:20,dir:"N"}]:[{frames:4,dir:"B"},{frames:2,dir:"F",p:!0,g:!0,pTap:!0,gTap:!0},{frames:20,dir:"N"}]})}return a.push({id:"lowDown",name:e==="akira"?"2連ダウン攻撃 (↓+P)":"ダウン攻撃 (↓+P)",command:"↓ + P (相手ダウン中)",expectedSeq:["lowDown"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:"D",p:!0,pTap:!0},{frames:62,dir:"N"}]},{id:"pounce",name:e==="akira"?"2連飛び込みダウン (↑+P)":"飛び込みダウン (↑+P)",command:"↑ + P (相手ダウン中)",expectedSeq:["pounce"],expectDownHit:!0,setup:"downed",buildSteps:()=>[{frames:2,dir:"U",p:!0,pTap:!0},{frames:84,dir:"N"}]}),a}class uv{constructor(){R(this,"fighterId","akira");R(this,"cases",[]);R(this,"results",new Map);R(this,"queue",[]);R(this,"activeCase",null);R(this,"steps",[]);R(this,"stepIdx",0);R(this,"stepFrame",0);R(this,"activeEngine",null);R(this,"observedSeq",[]);R(this,"observedThrowExec",!1);R(this,"observedThrowSlot",null);R(this,"observedDownHit",!1);R(this,"lastTrackedMove",null);R(this,"lastTrackedState","");R(this,"settleFrames",0);R(this,"waitFinishFrames",0);R(this,"postMovePauseFrames",0);R(this,"manualSeq",[]);R(this,"manualLastMove",null);R(this,"manualLastState","");R(this,"manualIdleFrames",0);R(this,"lastFrameInput",ui());R(this,"isAutoRunning",!1);R(this,"loopAll",!1);R(this,"loopCount",0);R(this,"activeAutoLabel","");R(this,"onStatusChange",null)}setFighter(t){var e;this.stopAuto(),this.fighterId=t,this.cases=dv(t),this.results.clear();for(const n of this.cases)this.results.set(n.id,{auto:"idle",manual:!1,detail:""});this.manualSeq=[],this.manualLastMove=null,(e=this.onStatusChange)==null||e.call(this)}stopAuto(){var t;this.activeEngine&&(this.activeEngine.autoTestLongDown=!1,this.activeEngine=null),this.queue=[],this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.loopCount=0,this.activeAutoLabel="",this.lastFrameInput=ui(),(t=this.onStatusChange)==null||t.call(this)}runSingle(t,e){const n=this.cases.find(i=>i.id===t);n&&(this.stopAuto(),this.activeEngine=e,e.autoTestLongDown=!0,this.loopAll=!1,this.queue=[n],this.startNextCase(e))}runAll(t){this.stopAuto();for(const e of this.cases){const n=this.results.get(e.id);n&&(n.auto="idle",n.detail="")}this.activeEngine=t,t.autoTestLongDown=!0,this.loopAll=!0,this.loopCount=1,this.queue=[...this.cases],this.startNextCase(t)}startNextCase(t){var o,c;let e=this.queue.shift()??null;if(!e&&this.loopAll&&this.cases.length>0&&(this.loopCount++,this.queue=[...this.cases],e=this.queue.shift()??null),!e){t.autoTestLongDown=!1,this.activeEngine=null,this.activeCase=null,this.isAutoRunning=!1,this.loopAll=!1,this.activeAutoLabel="",this.lastFrameInput=ui(),(o=this.onStatusChange)==null||o.call(this);return}this.activeCase=e,this.isAutoRunning=!0,t.autoTestLongDown=!0,this.activeAutoLabel=this.loopAll?`[∞ #${this.loopCount}] ${e.name} [${e.command}]`:`${e.name} [${e.command}]`,this.steps=e.buildSteps(this.fighterId),this.stepIdx=0,this.stepFrame=0,this.observedSeq=[],this.observedThrowExec=!1,this.observedThrowSlot=null,this.observedDownHit=!1,this.lastTrackedMove=null,this.lastTrackedState="",this.settleFrames=14,this.waitFinishFrames=0,this.postMovePauseFrames=0;const n=this.results.get(e.id);n&&(n.auto="running",n.detail="実行中..."),t.abortActiveThrow(),t.phase="fighting",t.phaseFrame=60,t.timerFrames=1800,t.hitstopFrames=0,t.bannerTitle="",t.bannerSub="";const i=t.p1,a=t.p2;i.hp=i.maxHp,i.trailHp=i.maxHp,a.hp=a.maxHp,a.trailHp=a.maxHp,i.state="idle",i.stateFrame=0,i.moveId=null,i.moveFrame=0,i.bufferedChain=null,i.y=0,i.vx=0,i.vy=0,i.vz=0,i.comboCount=0,a.y=0,a.vx=0,a.vy=0,a.vz=0,a.invulnFrames=0,a.downHitTaken=!1,a.moveId=null,a.moveFrame=0,a.bufferedChain=null;const r=e.setup==="close"?.43:e.setup==="downed"?.5:.54;i.x=-r,i.z=0,i.facingYaw=Math.PI*.5,a.x=r,a.z=0,a.facingYaw=-Math.PI*.5,e.setup==="downed"?(a.state="knockdown",a.stateFrame=2,a.postThrowDown=!1):(a.state="idle",a.stateFrame=0),(c=this.onStatusChange)==null||c.call(this)}produceAutoInput(t){if(!this.activeCase)return null;const e=ui();if(this.settleFrames>0)return this.settleFrames--,this.lastFrameInput=e,e;if(t.timerFrames=1800,t.p1.hp<50&&(t.p1.hp=t.p1.maxHp,t.p1.trailHp=t.p1.maxHp),t.p2.hp<50&&(t.p2.hp=t.p2.maxHp,t.p2.trailHp=t.p2.maxHp),this.stepIdx<this.steps.length){const i=this.steps[this.stepIdx];return hv(e,i.dir),e.p=!!i.p,e.k=!!i.k,e.g=!!i.g,this.stepFrame===0&&(e.pPressed=!!i.pTap,e.kPressed=!!i.kTap,e.gPressed=!!i.gTap,e.dashFwdPressed=!!i.dashFwd,e.throwPressed=!!(e.p&&e.g&&(e.pPressed||e.gPressed)),e.pkPressed=!!(e.p&&e.k&&(e.pPressed||e.kPressed)),e.kgPressed=!!(e.k&&e.g&&(e.kPressed||e.gPressed))),this.stepFrame++,this.stepFrame>=i.frames&&(this.stepIdx++,this.stepFrame=0),this.lastFrameInput=e,e}return(t.p1.state==="attack"||t.p1.state==="throw_exec"||t.p1.state==="jump"||t.p1.state==="getup"||t.p1.y>.02)&&this.waitFinishFrames<360?(this.waitFinishFrames++,this.lastFrameInput=e,e):this.postMovePauseFrames<42?(this.postMovePauseFrames++,this.lastFrameInput=e,e):(this.finishActiveCase(t),this.lastFrameInput=e,e)}observeAfterStep(t,e,n){if(this.activeCase){if(t.state==="attack"&&t.moveId&&(t.moveId!==this.lastTrackedMove||t.moveFrame<=1&&this.lastTrackedState!=="attack")&&this.observedSeq[this.observedSeq.length-1]!==t.moveId&&this.observedSeq.push(t.moveId),t.state==="throw_exec"){const i=t.activeThrowSlot??"throw";this.observedThrowExec=!0,this.observedThrowSlot=i,this.observedSeq[this.observedSeq.length-1]!==i&&this.observedSeq.push(i)}(n!=null&&n.downHitTaken||this.activeCase.expectDownHit&&t.moveHitCount>0)&&(this.observedDownHit=!0),this.lastTrackedMove=t.moveId,this.lastTrackedState=t.state;return}e&&(this.lastFrameInput=e),t.state==="attack"&&t.moveId?(this.manualIdleFrames=0,(t.moveId!==this.manualLastMove||t.moveFrame<=1&&this.manualLastState!=="attack")&&(this.manualSeq.push(t.moveId),this.manualSeq.length>8&&this.manualSeq.shift(),this.checkManualMatches(!1,null))):t.state==="throw_exec"&&this.manualLastState!=="throw_exec"?(this.manualIdleFrames=0,this.checkManualMatches(!0,t.activeThrowSlot??"throw")):(t.state==="idle"||t.state==="walk_fwd"||t.state==="walk_back"||t.state==="crouch")&&(this.manualIdleFrames++,this.manualIdleFrames===24&&(this.manualSeq=[])),this.manualLastMove=t.moveId,this.manualLastState=t.state}checkManualMatches(t,e){var i;let n=!1;for(const a of this.cases){const r=this.results.get(a.id);if(!(!r||r.manual||a.expectNoThrow)){if(a.expectThrowExec){t&&(!a.expectThrowSlot||a.expectThrowSlot===e)&&(r.manual=!0,n=!0);continue}a.expectedSeq.length>0&&this.seqContainsSubsequence(this.manualSeq,a.expectedSeq)&&(r.manual=!0,n=!0)}}n&&((i=this.onStatusChange)==null||i.call(this))}seqContainsSubsequence(t,e){if(e.length===0||t.length<e.length)return!1;for(let n=0;n<=t.length-e.length;n++){let i=!0;for(let a=0;a<e.length;a++)if(t[n+a]!==e[a]){i=!1;break}if(i)return!0}return!1}finishActiveCase(t){const e=this.activeCase;if(!e)return;const n=this.results.get(e.id);if(n){let i=!1;e.expectNoThrow?(i=!this.observedThrowExec&&!this.observedSeq.includes("throw"),n.detail=i?"不発OK (原作準拠)":`誤発動: ${this.observedSeq.join("→")}`):e.expectThrowExec?(i=this.observedThrowExec&&(!e.expectThrowSlot||this.observedThrowSlot===e.expectThrowSlot),n.detail=i?`投げ成立 OK (${this.observedThrowSlot??"throw"})`:`未成立 (期待:${e.expectThrowSlot??"throw"} / 実測:${this.observedThrowSlot??this.observedSeq.join("→")??"なし"})`):e.expectDownHit?(i=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq)&&this.observedDownHit,n.detail=i?`ダウン命中 OK (${this.observedSeq.join("→")})`:`NG (技:${this.observedSeq.join("→")||"なし"} / 命中:${this.observedDownHit?"済":"未"})`):(i=this.seqContainsSubsequence(this.observedSeq,e.expectedSeq),n.detail=i?`OK (${this.observedSeq.join("→")})`:`NG (期待:${e.expectedSeq.join("→")} / 実測:${this.observedSeq.join("→")||"なし"})`),n.auto=i?"pass":"fail"}this.startNextCase(t)}}const Ta=[{id:"cut1_sarah_vs_kage",start30:0,end30:194,camCue30:100,p1Id:"sarah",p2Id:"kage",stageRingId:"sarah",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"SARAH BRYANT",p2Name:"KAGE-MARU",subtitle:"MARTIAL ARTS vs HAGAKURE-RYU"},{id:"cut2_pai_vs_jacky",start30:194,end30:270,camCue30:228,p1Id:"pai",p2Id:"jacky-2p",stageRingId:"pai",p1Start:[-.7,0],p2Start:[.5,0],p1Name:"PAI CHAN",p2Name:"JACKY BRYANT",subtitle:"MIZONGQUAN vs JEET KUNE DO"},{id:"cut3_jeffry_vs_wolf",start30:270,end30:360,camCue30:281,p1Id:"jeffry",p2Id:"wolf",stageRingId:"wolf",p1Start:[-.6,0],p2Start:[.6,0],p1Name:"JEFFRY McWILD",p2Name:"WOLF HAWKFIELD",subtitle:"PANKRATION vs PRO WRESTLING"},{id:"cut4_sarah_vs_lau",start30:360,end30:410,camCue30:382,p1Id:"sarah",p2Id:"lau",stageRingId:"lau",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"SARAH BRYANT",p2Name:"LAU CHAN",subtitle:"MARTIAL ARTS vs KOEN-KEN"},{id:"cut5_kage_vs_sarah",start30:410,end30:500,camCue30:439,p1Id:"kage",p2Id:"sarah",stageRingId:"kage",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"KAGE-MARU",p2Name:"SARAH BRYANT",subtitle:"TENFOOT TOSS — HAGAKURE-RYU"},{id:"cut6_jacky_vs_jeffry",start30:500,end30:590,camCue30:528,p1Id:"jacky",p2Id:"jeffry",stageRingId:"jacky",p1Start:[-.7,0],p2Start:[.7,0],p1Name:"JACKY BRYANT",p2Name:"JEFFRY McWILD",subtitle:"LIGHTNING KICKS — STAGE 1 BEACH"},{id:"cut7_akira_vs_lau",start30:590,end30:780,camCue30:681,p1Id:"akira",p2Id:"lau",stageRingId:"akira",p1Start:[-1.3,0],p2Start:[.3,.35],p1Name:"AKIRA YUKI",p2Name:"LAU CHAN",subtitle:"BAJIQUAN — VIRTUA FIGHTER (1993)"}],Ah=780*2,pv=1200,fv=Ah+pv;function Nc(s,t,e,n,i="idle",a=0,r=null,o=0){return{fighterId:s,x:t,y:0,z:e,vx:0,vy:0,vz:0,facingYaw:n,state:i,stateFrame:a,moveId:r,moveFrame:o,hitstunLow:!1,postThrowDown:!1,airLandBounce:!1,victoryVariant:0}}class mv{constructor(){R(this,"active",!1);R(this,"tick",0);R(this,"lastSceneKey","");R(this,"lastCamCueKey","")}start(){this.active=!0,this.tick=0,this.lastSceneKey="",this.lastCamCueKey=""}stop(){this.active=!1,this.tick=0,this.lastSceneKey="",this.lastCamCueKey=""}step(){if(!this.active)return null;const t=this.tick%fv;if(this.tick++,t<Ah){const i=t*.5,a=Math.max(0,Ta.findIndex(_=>i>=_.start30&&i<_.end30)),r=Ta[a]??Ta[Ta.length-1],o=t-r.start30*2,c=(r.end30-r.start30)*2,l=Math.min(1,o/Math.max(1,c)),u=`v60:${r.id}`,d=u!==this.lastSceneKey;this.lastSceneKey=u;const h=i>=r.camCue30,p=`${u}:${h?1:0}`,v=d||p!==this.lastCamCueKey;this.lastCamCueKey=p;const g=[],m=r.p2Start[0]-r.p1Start[0],f=r.p2Start[1]-r.p1Start[1],S=Math.atan2(m,f),y=S+Math.PI,b=Nc(r.p1Id,r.p1Start[0],r.p1Start[1],S),M=Nc(r.p2Id,r.p2Start[0],r.p2Start[1],y);let T=[0,1.45,3.6],P=[0,1.05,0];if(a===0){if(o<54){const k=o/54;b.x=-1.15+k*.45,M.x=1.15-k*.45,b.state="walk_fwd",b.stateFrame=o,M.state="walk_fwd",M.stateFrame=o}else if(o<120){const k=o-54;b.state="attack",b.moveId=k<24?"p1":"pk",b.moveFrame=k<24?k:k-24,M.state=k<40?"guard_high":"hitstun",M.stateFrame=k<40?k:k-40,k===10&&g.push({kind:"whoosh",whooshTier:"light",fighterId:"sarah"}),k===14&&g.push({kind:"guard"}),k===36&&g.push({kind:"whoosh",whooshTier:"medium",fighterId:"sarah"}),k===40&&g.push({kind:"hitHeavy"})}else if(o<200){const k=o-120;k<54?(M.state="attack",M.moveId="somersault",M.moveFrame=k,b.state=k<22?"guard_high":"crouch",b.stateFrame=k,k===8&&g.push({kind:"whoosh",whooshTier:"heavy",fighterId:"kage"})):(b.state="attack",b.moveId="k",b.moveFrame=k-54,M.state=k>66?"hitstun":"idle",M.stateFrame=Math.max(0,k-66),k===62&&g.push({kind:"whoosh",whooshTier:"heavy",fighterId:"sarah"}),k===66&&g.push({kind:"hitCounter"}))}else{const k=o-200;if(k<78)b.state="attack",b.moveId="dfK",b.moveFrame=k,M.state=k<24?"hitstun":"knockdown",M.stateFrame=Math.max(0,k-24),M.x=.7+Math.min(.6,Math.max(0,k-24)*.02),k===16&&g.push({kind:"whoosh",whooshTier:"heavy",fighterId:"sarah"}),k===24&&g.push({kind:"hitHeavy"});else{const F=k-78;b.state="attack",b.moveId="somersault",b.moveFrame=Math.min(60,F),M.state=F<40?"getup":"guard_high",M.stateFrame=F<40?F:F-40,M.x=1.1,F===10&&g.push({kind:"whoosh",whooshTier:"heavy",fighterId:"sarah"})}}const _=h?.55+(l-.5)*1.45:-.95+l*1.6,x=h?2.65:3.9-l*.6;T=[Math.sin(_)*x,h?1.12:1.55,Math.cos(_)*x],P=[0,1.05,0]}else if(a===1){if(o<26)b.state="attack",b.moveId="p1",b.moveFrame=o,M.state=o>10?"hitstun":"idle",M.stateFrame=Math.max(0,o-10),o===10&&g.push({kind:"hitLight"});else if(o<54){const x=o-26;b.state="attack",b.moveId="p2",b.moveFrame=x,M.state=(x>10,"hitstun"),M.stateFrame=x,M.x=.58,x===10&&g.push({kind:"hitLight"})}else if(o<82){const x=o-54;b.state="attack",b.moveId="p3",b.moveFrame=x,M.state="hitstun",M.stateFrame=x,M.x=.68,x===10&&g.push({kind:"hitHeavy"})}else{const x=o-82;if(b.state="attack",b.moveId="pppk",b.moveFrame=x,b.x=-.55,x<26)M.state="hitstun",M.stateFrame=x,M.x=.72;else{M.state="juggle",M.stateFrame=x-26;const k=(x-26)/60;M.x=.72+k*2.2,M.y=Math.max(0,3.6*k-7.4*k*k)}x===18&&g.push({kind:"whoosh",whooshTier:"heavy",fighterId:"pai"}),x===26&&g.push({kind:"hitCounter"})}const _=-.45+l*1.15;T=[Math.sin(_)*2.85,1.25+l*.25,Math.cos(_)*2.85],P=[.05,1.08,0]}else if(a===2){if(o<24)b.state="attack",b.moveId="fp",b.moveFrame=o,M.state="guard_high",M.stateFrame=o,o===12&&g.push({kind:"guard"});else{const x=o-24,k="throwBF";b.x=-.4,b.z=0,M.x=-.4,M.z=0,b.facingYaw=Math.PI*.5,M.facingYaw=Math.PI*.5,b.state="throw_exec",b.stateFrame=x,b.activeThrowSlot=k,M.state="thrown",M.stateFrame=x,M.throwAttackerId="jeffry",M.activeThrowSlot=k,x===1&&g.push({kind:"throw",fighterId:"jeffry"}),x===92&&g.push({kind:"throwSlam"})}const _=h?.85-l*1.55:-.75+l*.8;T=[Math.sin(_)*3.15,h?1.58:1.15,Math.cos(_)*3.15],P=[.1,1.22,0]}else if(a===3){if(b.state="attack",b.moveId="somersault",b.moveFrame=o,o<22)M.state="attack",M.moveId="bp",M.moveFrame=o,o===10&&g.push({kind:"whoosh",whooshTier:"heavy",fighterId:"sarah"});else{M.state="juggle",M.stateFrame=o-22;const x=(o-22)/60;M.x=.7+x*2.1,M.y=Math.max(0,4.1*x-7.4*x*x),o===22&&g.push({kind:"hitCounter"})}const _=.45-l*1.2;T=[Math.sin(_)*2.95,1.18,Math.cos(_)*2.95],P=[.2,1.15,0]}else if(a===4){if(o<20)b.state="dash_fwd",b.stateFrame=o,b.x=-.9+o/20*.45,M.state="idle",M.stateFrame=o;else{const x=o-20,k="throwB";b.x=-.35,b.z=0,M.x=-.35,M.z=0,b.facingYaw=Math.PI*.5,M.facingYaw=Math.PI*.5,b.state="throw_exec",b.stateFrame=x,b.activeThrowSlot=k,M.state="thrown",M.stateFrame=x,M.throwAttackerId="kage",M.activeThrowSlot=k,x===1&&g.push({kind:"throw",fighterId:"kage"}),x===78&&g.push({kind:"throwSlam"})}const _=h?-.95+l*1.85:.65-l*.9;T=[Math.sin(_)*3.1,h?1.45:1.08,Math.cos(_)*3.1],P=[-.1,1.12,0]}else if(a===5){if(o<48)b.state="attack",b.moveId="p1",b.moveFrame=o%24,M.state=o<24?"guard_high":"hitstun",M.stateFrame=o%24,o===10&&g.push({kind:"guard"}),o===34&&g.push({kind:"hitLight"});else if(o<104){const x=o-48;b.state="attack",b.moveId="bk",b.moveFrame=x,M.state=x<16?"attack":"hitstun",M.moveId=x<16?"fp":null,M.moveFrame=x,M.stateFrame=Math.max(0,x-16),x===12&&g.push({kind:"whoosh",whooshTier:"heavy",fighterId:"jacky"}),x===16&&g.push({kind:"hitCounter"})}else{const x=o-104;if(b.state="attack",b.moveId="somersault",b.moveFrame=x,M.state=x<16?"hitstun":"juggle",M.stateFrame=Math.max(0,x-16),x>=16){const k=(x-16)/60;M.x=.7+k*2.4,M.y=Math.max(0,4.2*k-7.4*k*k)}x===10&&g.push({kind:"whoosh",whooshTier:"heavy",fighterId:"jacky"}),x===16&&g.push({kind:"hitHeavy"})}const _=h?.75-(l-.3)*1.6:-.6+l*1.1;T=[Math.sin(_)*3.1,1.24,Math.cos(_)*3.1],P=[.2,1.08,0]}else{if(o<56){const _=o/56;b.x=-1.3+_*.75,b.state="dash_fwd",b.stateFrame=o,M.x=.35,M.z=.35*(1-_),M.state="idle",M.stateFrame=o}else if(o<126){const _=o-56;b.x=-.55,M.x=.35,M.z=0,b.state="attack",b.moveId=_<36?"fp":"pk",b.moveFrame=_<36?_:_-36,M.state=_<16?"guard_high":"hitstun",M.stateFrame=Math.max(0,_-16),_===12&&g.push({kind:"whoosh",whooshTier:"medium",fighterId:"akira"}),_===16&&g.push({kind:"guard"}),_===48&&g.push({kind:"hitHeavy"})}else if(o<236){const _=o-126;if(b.x=-.45+Math.min(.4,_*.008),b.state="attack",b.moveId="bp",b.moveFrame=Math.min(60,_),_<24)M.x=.45,M.z=0,M.state="attack",M.moveId="p3",M.moveFrame=_;else{const x=(_-24)/60;M.x=.45+x*3.1,M.z=0,M.y=Math.max(0,4.3*x-7.4*x*x),M.state=M.y>.01?"juggle":"knockdown",M.stateFrame=_-24,M.airLandBounce=M.y<=.01}_===16&&g.push({kind:"whoosh",whooshTier:"heavy",fighterId:"akira"}),_===24&&g.push({kind:"hitCounter"})}else{const _=o-236;b.x=0,b.z=0,b.facingYaw=0,b.state="victory",b.stateFrame=_,b.victoryVariant=0,M.x=2.6,M.z=-1.2,M.state="knockdown",M.stateFrame=30,M.postThrowDown=!0}if(o>=236){const _=(o-236)/Math.max(1,c-236),x=-.65+_*1.35,k=2.45-_*.3;T=[Math.sin(x)*k,1.05+_*.28,Math.cos(x)*k],P=[0,1.12,0]}else{const _=h?.55-l*1.1:-.85+l*1.35;T=[Math.sin(_)*3.05,h?1.16:1.48,Math.cos(_)*3.05],P=[0,1.08,0]}}const C=a===6&&o>=220;return{act:"v60_opening",sceneSwap:d?{p1Id:r.p1Id,p2Id:r.p2Id,stageRingId:r.stageRingId,hideP2:!1,startDemoBout:!1}:null,pairPoses:{p1:b,p2:M},camera:{pos:T,look:P,hardCut:v},sfxEvents:g,ui:{showTitle:C,profileName:C?"":`${r.p1Name} vs ${r.p2Name}`,profileStyle:C?"":r.subtitle,profileCountry:C?"":`V60 OPENING CUT ${a+1}/7 · ALL 8 FIGHTERS`,showDemoBadge:!1}}}const e="act2:demo_bout",n=e!==this.lastSceneKey;return this.lastSceneKey=e,{act:"demo_bout",sceneSwap:n?{p1Id:"akira",p2Id:"jacky",stageRingId:"jacky",hideP2:!1,startDemoBout:!0}:null,pairPoses:null,camera:null,sfxEvents:[],ui:{showTitle:!1,profileName:"",profileStyle:"",profileCountry:"",showDemoBadge:!0}}}}const Pa=["stick","g","p","k","throw"],Oc="vf1_vpad_layout_v2",Bc="vf1_graphics_quality_v1",Or=2,Br=98,zr=2,Hr=95,Gr=.35,Vr=3,ss={stick:{x:15,y:20,scale:1},g:{x:71,y:15,scale:1},p:{x:81,y:21,scale:1},k:{x:91,y:17,scale:1},throw:{x:81,y:34,scale:1}};function Wr(){return{stick:{...ss.stick},g:{...ss.g},p:{...ss.p},k:{...ss.k},throw:{...ss.throw}}}const gv=[{title:"Stage Ring Floor",meta:"Bank 0 #0 (True ROM Color)",bank:0,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Stage Ring Platform",meta:"Bank 0 #1 (8m×8m)",bank:0,objectIndex:1,paletteId:"vf1-arcade",orientation:"model1-ydown"},{title:"Akira Head (499p)",meta:"Bank 0 #454 (白鉢巻・本番)",bank:0,objectIndex:454,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Akira Gi Torso (431p)",meta:"Bank 0 #460 (白道着・黒帯)",bank:0,objectIndex:460,paletteId:"vf1-arcade",orientation:"bone-xup"},{title:"Kage-Maru Head (433p)",meta:"Bank 0 #95 (甲額当て)",bank:0,objectIndex:95,paletteId:"vf1-arcade",orientation:"bone-zup"},{title:"Fist/Hand Morph 64f",meta:"Bank 1 #0 (143p×64)",bank:1,objectIndex:0,paletteId:"vf1-arcade",orientation:"model1-ydown",playMorph:!0},{title:"AM2 Palm Logo",meta:"Bank 3 #789 (3098p)",bank:3,objectIndex:789,paletteId:"vf1-arcade",orientation:"raw-yup"},{title:"3D Emblem / Logo B",meta:"Bank 3 #790 (2801p)",bank:3,objectIndex:790,paletteId:"vf1-arcade",orientation:"raw-yup"}],Dn=kh;class vv{constructor(){R(this,"romSet",null);R(this,"catalog",null);R(this,"pcmCatalog",null);R(this,"motionCatalog",null);R(this,"audio",new bg);R(this,"bgm",new yg);R(this,"viewer");R(this,"combat",new ov("AKIRA","DURAL"));R(this,"input",new lv);R(this,"moveTester",new uv);R(this,"attractDemo",new mv);R(this,"attractSavedBgmSlot",4);R(this,"lastAttractUiKey","");R(this,"showInputMonitor",!0);R(this,"lastInputHudKey","");R(this,"wasAutoTesting",!1);R(this,"isPlayMode",!0);R(this,"romCachedInBrowser",!1);R(this,"cpuDifficulty","normal");R(this,"p1CpuEnabled",!1);R(this,"playSfxEnabled",!0);R(this,"playBgmEnabled",!0);R(this,"selectedBgmSlot",4);R(this,"showTouchPad",!1);R(this,"vpadEditMode",!1);R(this,"vpadEditTarget","stick");R(this,"vpadLayout",Wr());R(this,"lastHudKey","");R(this,"arenaVersus",!0);R(this,"p1FighterId","akira");R(this,"p2FighterId","dural");R(this,"stageRingId","akira");R(this,"p1Pose","stance");R(this,"p2Pose","stance");R(this,"selectedBank",0);R(this,"selectedObjIdx",1);R(this,"selectedPalette",ns[0]);R(this,"minPolysFilter",0);R(this,"morphPlaying",!1);R(this,"activeMorphSeq",null);R(this,"morphFrameFloat",0);R(this,"morphFps",12);R(this,"selectedPcmChip",1);R(this,"selectedSampleIdx",0);R(this,"pcmSampleRate",32e3);R(this,"pcmPitch",0);R(this,"pcmLoop",!1);this.renderShell(),this.bgm.setVolume(.48),this.viewer=new av(this.el("viewport")),this.bindEvents(),this.tryAutoLoadDevRom()}el(t){const e=document.getElementById(t);if(!e)throw new Error(`Missing element #${t}`);return e}renderShell(){const t=document.getElementById("app");t.innerHTML=`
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
                <button id="btn-attract-demo" class="btn secondary" style="flex:1">🎬 オープニングデモ (Attract Demo)</button>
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
                  <option value="human">2P Local Keyboard (Versus)</option>
                </select>
              </label>

              <label class="field">
                Stage Ring (8m×8m Ring Out)
                <select id="play-ring-select"></select>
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
                <button type="button" class="btn btn-sm secondary" data-vpad-select="throw">P+G</button>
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
          <button id="btn-audio-pill" class="audio-pill locked" title="クリックまたはキー入力で MultiPCM 音声を有効化">🔇 Click / Key for MultiPCM Audio</button>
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
                  <button type="button" class="btn btn-sm secondary" data-vpad-select="throw">P+G</button>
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

            <div id="vpad-btn-throw" class="vpad-widget vpad-btn-widget" data-vpad-widget="throw" data-vpad-btn-zone="throw">
              <div class="vpad-edit-tag">P+G</div>
              <div class="vpad-resize-handle" data-vpad-resize="throw" title="スワイプでサイズ変更">⤢</div>
              <button type="button" class="vbtn btn-throw" data-vbtn="throw">P+G</button>
            </div>
          </div>

          <div class="hud-top-right">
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
    `;const e=this.el("p1-fighter-select"),n=this.el("p2-fighter-select"),i=this.el("play-p1-select"),a=this.el("play-p2-select");for(const d of Oe)for(const h of[e,n,i,a]){const p=document.createElement("option");p.value=d.id,p.textContent=d.name,h.appendChild(p)}e.value=this.p1FighterId,n.value=this.p2FighterId,i.value=this.p1FighterId,a.value=this.p2FighterId;const r=this.el("stage-ring-select"),o=this.el("play-ring-select");for(const d of Dn)for(const h of[r,o]){const p=document.createElement("option");p.value=d.id,p.textContent=d.label,h.appendChild(p)}this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.vpadLayout=this.loadVPadLayout(),this.applyVPadLayout(),this.input.bindVirtualPad(this.el("virtual-pad")),this.bindVPadLayoutEditor();const c=this.el("palette-select");for(const d of ns){const h=document.createElement("option");h.value=d.id,h.textContent=d.name,c.appendChild(h)}const l=this.el("preset-grid");for(const d of gv){const h=document.createElement("button");h.className="preset-btn",h.innerHTML=`<span class="p-title">${d.title}</span><span class="p-meta">${d.meta}</span>`,h.addEventListener("click",()=>this.applyPreset(d)),l.appendChild(h)}const u=this.el("rom-motion-preset");for(const d of Pg){const h=document.createElement("option");h.value=`${d.bank}:${d.id}`,h.textContent=d.label,u.appendChild(h)}}bindEvents(){var d;document.querySelectorAll(".tab-btn").forEach(h=>{h.addEventListener("click",()=>{const p=h.dataset.tab;document.querySelectorAll(".tab-btn").forEach(v=>v.classList.remove("active")),document.querySelectorAll(".tab-panel").forEach(v=>v.classList.remove("active")),h.classList.add("active"),this.el(`tab-${p}`).classList.add("active"),p==="play"&&this.romSet?this.enterPlayMode(!0):(this.exitPlayMode(),p==="fighter"&&this.romSet?this.rebuildArena(!1):p==="browse"&&this.romSet&&this.selectObject(this.selectedBank,this.selectedObjIdx,!0))})}),this.el("btn-open-rom-play").addEventListener("click",()=>this.el("file-input").click()),this.el("btn-play-restart").addEventListener("click",()=>{this.audio.unlock().then(h=>{h&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.enterPlayMode(!0)}),this.el("btn-hud-rematch").addEventListener("click",()=>{this.audio.unlock().then(h=>{h&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.combat.resetMatch()}),this.el("btn-play-fullscreen").addEventListener("click",()=>{this.audio.unlock().then(h=>{h&&this.startPlayBgmIfReady(),this.updateAudioPillUi()}),this.el("app-layout").classList.add("fullscreen-play"),this.el("sidebar").classList.remove("open"),this.viewer.triggerResize()}),this.el("btn-exit-fs").addEventListener("click",()=>{this.el("app-layout").classList.remove("fullscreen-play"),this.viewer.triggerResize()}),this.el("btn-attract-demo").addEventListener("click",()=>{this.romSet&&(this.attractDemo.active?this.stopAttractDemo():this.audio.unlock().then(()=>{this.startAttractDemo()}))}),this.el("btn-exit-attract").addEventListener("click",h=>{h.stopPropagation(),this.stopAttractDemo()}),window.addEventListener("keydown",h=>{this.attractDemo.active&&!h.metaKey&&!h.ctrlKey&&!h.altKey&&(h.preventDefault(),this.stopAttractDemo())}),this.el("viewport").addEventListener("pointerdown",()=>{this.attractDemo.active&&this.stopAttractDemo()}),this.el("play-p1-select").addEventListener("change",h=>{this.p1FighterId=h.target.value,this.el("p1-fighter-select").value=this.p1FighterId,this.enterPlayMode(!0)}),this.el("play-p1-mode-select").addEventListener("change",h=>{this.p1CpuEnabled=h.target.value==="cpu",!this.p1CpuEnabled&&!this.moveTester.isAutoRunning&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1)}),this.el("play-p2-select").addEventListener("change",h=>{this.p2FighterId=h.target.value,this.el("p2-fighter-select").value=this.p2FighterId,this.enterPlayMode(!0)}),this.el("play-diff-select").addEventListener("change",h=>{this.cpuDifficulty=h.target.value,this.combat.setDifficulty(this.cpuDifficulty),this.input.setLocal2P(this.cpuDifficulty==="human")}),this.el("play-ring-select").addEventListener("change",h=>{this.stageRingId=h.target.value,this.el("stage-ring-select").value=this.stageRingId;const p=Dn.find(v=>v.id===this.stageRingId);if(p){this.selectedBgmSlot=p.bgmSlot;const v=this.el("play-bgm-select");Array.from(v.options).some(g=>Number(g.value)===p.bgmSlot)&&(v.value=String(p.bgmSlot))}this.enterPlayMode(!0)});const t=(h,p=!0)=>{this.viewer.setQualityPreset(h),this.el("play-quality-select").value=h;const v=h==="high"?2:h==="balanced"?1.5:1,g=this.el("dpr-cap");if(Array.from(g.options).some(m=>Number(m.value)===v)&&(g.value=String(v)),p)try{window.localStorage.setItem(Bc,h)}catch{}};this.el("play-quality-select").addEventListener("change",h=>{const p=h.target.value;t(p,!0)});try{const h=window.localStorage.getItem(Bc);(h==="high"||h==="balanced"||h==="low")&&t(h,!1)}catch{}this.el("chk-play-sfx").addEventListener("change",h=>{this.playSfxEnabled=h.target.checked,this.updateAudioPillUi()}),this.el("chk-play-bgm").addEventListener("change",h=>{this.playBgmEnabled=h.target.checked,this.audio.unlock().then(()=>{this.bgm.setEnabled(this.playBgmEnabled&&this.isPlayMode,this.audio.getContext()),this.playBgmEnabled&&this.isPlayMode&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-bgm-select").addEventListener("change",h=>{this.selectedBgmSlot=Number(h.target.value)||10,this.audio.unlock().then(()=>{this.playBgmEnabled&&this.bgm.playTrack(this.selectedBgmSlot,this.audio.getContext()),this.updateAudioPillUi()})}),this.el("play-vol-slider").addEventListener("input",h=>{const p=Number(h.target.value);this.el("play-vol-val").textContent=`${p}%`,this.audio.setVolume(p/100)}),this.el("play-bgm-vol-slider").addEventListener("input",h=>{const p=Number(h.target.value);this.el("play-bgm-vol-val").textContent=`${p}%`,this.bgm.setVolume(p/100)});const e="vf1_stage_voffset_pct",n=(h,p=!0)=>{const v=Math.max(-30,Math.min(35,Math.round(h)));if(this.viewer.setStageVerticalOffset(v),this.el("play-stage-y-slider").value=String(v),this.el("play-stage-y-val").textContent=`${v>0?"+":""}${v}%`,p)try{localStorage.setItem(e,String(v))}catch{}};let i=0;try{const h=localStorage.getItem(e);h!==null&&Number.isFinite(Number(h))?i=Number(h):(d=window.matchMedia)!=null&&d.call(window,"(pointer: coarse)").matches&&window.innerHeight>window.innerWidth&&(i=14)}catch{}n(i,!1),this.el("play-stage-y-slider").addEventListener("input",h=>{n(Number(h.target.value))}),this.el("btn-stage-y-down").addEventListener("click",()=>{n(this.viewer.getStageVerticalOffset()-2)}),this.el("btn-stage-y-up").addEventListener("click",()=>{n(this.viewer.getStageVerticalOffset()+2)}),this.el("btn-stage-y-reset").addEventListener("click",()=>{n(0)}),this.el("btn-test-sfx").addEventListener("click",()=>{this.audio.unlock().then(h=>{h&&(this.playCombatSfx({kind:"victory",fighterId:this.p1FighterId}),this.startPlayBgmIfReady()),this.updateAudioPillUi()})}),this.el("btn-audio-pill").addEventListener("click",()=>{this.audio.unlock().then(h=>{h&&(this.playSfxEnabled=!0,this.el("chk-play-sfx").checked=!0,this.playCombatSfx({kind:"roundGo"}),this.startPlayBgmIfReady()),this.updateAudioPillUi()})}),this.el("chk-touch-pad").addEventListener("change",h=>{this.showTouchPad=h.target.checked,this.el("virtual-pad").classList.toggle("visible",this.showTouchPad),this.el("btn-vpad-quick-edit").classList.toggle("visible",this.showTouchPad),!this.showTouchPad&&this.vpadEditMode&&this.setVPadEditMode(!1),this.updatePlayBottomHint()}),this.el("chk-play-30fps").addEventListener("change",h=>{const p=h.target.checked?30:0;this.el("fps-cap").value=String(p),this.viewer.updateOptions({fpsCap:p})}),this.input.onRematchShortcut(()=>{this.isPlayMode&&this.combat.phase==="match_end"&&this.combat.resetMatch()});const a=()=>{if(this.audio.isRunning()){window.removeEventListener("pointerdown",a,!0),window.removeEventListener("keydown",a,!0),window.removeEventListener("touchstart",a,!0),window.removeEventListener("click",a,!0);return}this.audio.unlock().then(h=>{h&&(this.startPlayBgmIfReady(),window.removeEventListener("pointerdown",a,!0),window.removeEventListener("keydown",a,!0),window.removeEventListener("touchstart",a,!0),window.removeEventListener("click",a,!0)),this.updateAudioPillUi()})};window.addEventListener("pointerdown",a,!0),window.addEventListener("keydown",a,!0),window.addEventListener("touchstart",a,!0),window.addEventListener("click",a,!0),this.audio.onStatusChange(()=>{this.startPlayBgmIfReady(),this.updateAudioPillUi()}),window.__vf1AudioDebug=()=>({state:this.audio.getState(),running:this.audio.isRunning(),voicesPlayed:this.audio.getVoicesPlayed(),volume:this.audio.getVolume(),sfxEnabled:this.playSfxEnabled,bgmPlaying:this.bgm.isPlaying(),bgmSlot:this.bgm.getCurrentSlotId(),bgmNotes:this.bgm.getNotesTriggered(),bgmTracks:this.bgm.tracks.length}),this.moveTester.onStatusChange=()=>this.renderMoveTesterList(),this.el("chk-input-hud").addEventListener("change",h=>{this.showInputMonitor=h.target.checked,this.el("input-monitor-hud").classList.toggle("hidden",!this.showInputMonitor)}),this.el("btn-mt-run-all").addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runAll(this.combat))}),this.el("btn-mt-stop").addEventListener("click",()=>{this.moveTester.stopAuto(),this.input.resetExternalPadState(),this.wasAutoTesting=!1}),this.viewer.onCombatStep(()=>{if(!this.isPlayMode)return null;if(this.attractDemo.active){const b=this.attractDemo.step();if(!b)return null;b.sceneSwap&&this.romSet&&this.catalog&&this.loadAttractScene(b.sceneSwap),this.renderAttractUi(b.ui);for(const M of b.sfxEvents)this.playCombatSfx(M);if(b.act==="demo_bout"){const M=this.viewer.getRigs();this.combat.replayEnabled=!1;const T=this.combat.computeAttractP1Input();this.combat.step(T,null,M.p1,M.p2),this.combat.consumeSparks();for(const P of this.combat.consumeSfx())this.playCombatSfx(P);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.combat.getRenderFrame()}if(b.pairPoses){const M=(T,P)=>{T.fighterId=P.fighterId,T.x=P.x,T.y=P.y,T.z=P.z,T.vx=P.vx,T.vy=P.vy,T.vz=P.vz,T.facingYaw=P.facingYaw,T.state=P.state,T.stateFrame=P.stateFrame,T.moveId=P.moveId,T.moveFrame=P.moveFrame,T.hitstunLow=P.hitstunLow,T.postThrowDown=!!P.postThrowDown,T.airLandBounce=!!P.airLandBounce,T.throwAttackerId=P.throwAttackerId,T.activeThrowSlot=P.activeThrowSlot,T.victoryVariant=P.victoryVariant??0,T.hatKnockedOff=!1,T.hatKnockImpulse=null};M(this.combat.p1,b.pairPoses.p1),M(this.combat.p2,b.pairPoses.p2)}return{p1:this.combat.p1,p2:this.combat.p2,phase:"fighting",cameraShake:0,hideP2:!1,customCamera:b.camera}}const h=this.viewer.getRigs(),p=this.combat.p2.x>=this.combat.p1.x,v=this.combat.phase==="fighting",g=v?this.moveTester.produceAutoInput(this.combat):null,m=v&&!g&&this.p1CpuEnabled?this.combat.computeAttractP1Input():null,f=g||m?null:this.input.sampleP1(p),S=g??m??f,y=v&&this.cpuDifficulty==="human"&&!g?this.input.sampleP2(!p):null;g||m?(this.input.renderExternalPadState(S,p),this.wasAutoTesting=!0):(this.wasAutoTesting||!v)&&(this.input.resetExternalPadState(),this.wasAutoTesting=!1),this.combat.replayEnabled=!this.moveTester.isAutoRunning,this.combat.step(S,y,h.p1,h.p2),this.moveTester.observeAfterStep(this.combat.p1,f,this.combat.p2),this.combat.consumeSparks();for(const b of this.combat.consumeSfx())this.playCombatSfx(b);return this.renderArcadeHud(this.combat.getHudSnapshot()),this.renderInputMonitorHud(S,p),this.combat.getRenderFrame()}),this.el("btn-mobile-menu").addEventListener("click",()=>{this.el("sidebar").classList.toggle("open")});const r=this.el("file-input");this.el("btn-pick-file").addEventListener("click",()=>r.click()),this.el("btn-open-rom").addEventListener("click",()=>r.click()),this.el("btn-open-rom-2").addEventListener("click",()=>r.click()),this.el("btn-retry-dev").addEventListener("click",()=>this.tryAutoLoadDevRom()),this.el("btn-clear-rom-cache").addEventListener("click",async()=>{await sl(),this.romCachedInBrowser=!1,this.bgm.stop(),this.populateRomInspector(),this.el("load-status").textContent="ブラウザ保存済み ROM キャッシュを削除しました。新しい ROM ZIP をドラッグ＆ドロップまたは選択してください。",this.el("drop-overlay").classList.remove("hidden")}),r.addEventListener("change",async()=>{var p;const h=(p=r.files)==null?void 0:p[0];h&&await this.loadFromBlob(h,h.name),r.value=""});const o=this.el("drop-card");window.addEventListener("dragover",h=>{h.preventDefault(),o.classList.add("dragover")}),window.addEventListener("dragleave",()=>{o.classList.remove("dragover")}),window.addEventListener("drop",async h=>{var v,g;h.preventDefault(),o.classList.remove("dragover");const p=(g=(v=h.dataTransfer)==null?void 0:v.files)==null?void 0:g[0];p&&await this.loadFromBlob(p,p.name)}),this.el("btn-mode-versus").addEventListener("click",()=>{this.arenaVersus=!0,this.el("btn-mode-versus").className="btn active-pose",this.el("btn-mode-solo").className="btn secondary",this.el("p2-fighter-wrap").style.display="flex",this.rebuildArena(!0)}),this.el("btn-mode-solo").addEventListener("click",()=>{this.arenaVersus=!1,this.el("btn-mode-solo").className="btn active-pose",this.el("btn-mode-versus").className="btn secondary",this.el("p2-fighter-wrap").style.display="none",this.rebuildArena(!0)}),this.el("p1-fighter-select").addEventListener("change",h=>{this.p1FighterId=h.target.value,this.el("play-p1-select").value=this.p1FighterId,this.rebuildArena(!1)}),this.el("p2-fighter-select").addEventListener("change",h=>{this.p2FighterId=h.target.value,this.el("play-p2-select").value=this.p2FighterId,this.rebuildArena(!1)}),this.el("stage-ring-select").addEventListener("change",h=>{this.stageRingId=h.target.value,this.el("play-ring-select").value=this.stageRingId,this.rebuildArena(!1)}),document.querySelectorAll("[data-pose]").forEach(h=>{h.addEventListener("click",()=>{const p=h.dataset.pose;if(this.p1Pose=p,this.p2Pose=p==="punch"||p==="kick"?"guard":p,this.viewer.setCustomArenaMotion(null),this.viewer.setPoses(this.p1Pose,this.p2Pose),document.querySelectorAll("[data-pose]").forEach(v=>{v.className=v===h?"btn btn-sm active-pose":"btn btn-sm secondary"}),(p==="punch"||p==="kick")&&this.romSet&&this.pcmCatalog){const v=this.romSet.multiPcmBanks[1],g=this.pcmCatalog.byChip[1];if(v&&g&&g.length>6){const m=p==="punch"?g[3]:g[5];this.audio.unlock().then(f=>{f&&this.audio.triggerOneShot(v.data,m,32e3)})}}})});const c=(h,p)=>{if(!this.motionCatalog)return;const g=(h===1?this.motionCatalog.bank1:this.motionCatalog.bank2).get(p);g&&(this.p1Pose="stance",this.viewer.setCustomArenaMotion(g),this.el("rom-motion-bank").value=String(h),this.el("rom-motion-id").value=String(p))};this.el("rom-motion-preset").addEventListener("change",h=>{const[p,v]=h.target.value.split(":");c(Number(p)===2?2:1,Number(v))});const l=h=>{if(!this.motionCatalog)return;const p=Number(this.el("rom-motion-bank").value)===2?2:1,v=p===1?this.motionCatalog.bank1:this.motionCatalog.bank2,g=Array.from(v.keys()).sort((y,b)=>y-b);if(g.length===0)return;const m=Number(this.el("rom-motion-id").value)||0,f=g.indexOf(m),S=f>=0?(f+h+g.length)%g.length:0;c(p,g[S])};this.el("btn-motion-prev").addEventListener("click",()=>l(-1)),this.el("btn-motion-next").addEventListener("click",()=>l(1)),this.el("rom-motion-id").addEventListener("change",h=>{const p=Number(this.el("rom-motion-bank").value)===2?2:1;c(p,Number(h.target.value)||0)}),this.el("rom-motion-bank").addEventListener("change",()=>{const h=Number(this.el("rom-motion-bank").value)===2?2:1;c(h,h===1?18:1)}),this.el("btn-reset-arena-cam").addEventListener("click",()=>this.viewer.resetCameraView()),this.el("pcm-chip-select").addEventListener("change",h=>{this.selectedPcmChip=Number(h.target.value),this.selectedSampleIdx=0,this.rebuildPcmList(),this.previewSelectedSample(!1)}),this.el("btn-pcm-play").addEventListener("click",()=>this.previewSelectedSample(!0)),this.el("btn-pcm-stop").addEventListener("click",()=>this.audio.stop()),this.el("chk-pcm-loop").addEventListener("change",h=>{this.pcmLoop=h.target.checked}),this.el("pcm-rate").addEventListener("change",h=>{this.pcmSampleRate=Number(h.target.value),this.previewSelectedSample(!0)}),this.el("pcm-pitch").addEventListener("input",h=>{this.pcmPitch=Number(h.target.value),this.el("pcm-pitch-val").textContent=`${this.pcmPitch>0?"+":""}${this.pcmPitch} st`}),this.el("bank-select").addEventListener("change",h=>{this.stopMorph(),this.selectedBank=Number(h.target.value),this.selectedObjIdx=0,this.rebuildObjectList(),this.selectObject(this.selectedBank,0,!0)}),this.el("btn-prev-obj").addEventListener("click",()=>this.stepObject(-1)),this.el("btn-next-obj").addEventListener("click",()=>this.stepObject(1)),this.el("obj-index-input").addEventListener("change",h=>{this.stopMorph();const p=Math.max(0,Number(h.target.value)||0);this.selectObject(this.selectedBank,p,!0)}),this.el("min-polys-slider").addEventListener("input",h=>{this.minPolysFilter=Number(h.target.value),this.el("filter-val").textContent=String(this.minPolysFilter),this.rebuildObjectList()}),this.el("btn-morph-play").addEventListener("click",()=>{this.morphPlaying=!this.morphPlaying,this.updateMorphUi()}),this.el("morph-slider").addEventListener("input",h=>{if(!this.activeMorphSeq)return;this.morphPlaying=!1;const p=Number(h.target.value);this.morphFrameFloat=p,this.selectObject(this.activeMorphSeq.bankIndex,this.activeMorphSeq.startObjectIndex+p,!1),this.updateMorphUi()}),this.el("shading-mode").addEventListener("change",h=>{this.viewer.updateOptions({shadingMode:h.target.value})}),this.el("palette-select").addEventListener("change",h=>{const p=h.target.value,v=ns.find(g=>g.id===p);v&&(this.selectedPalette=v,this.viewer.applyPalette(v,"p1"),this.el("tab-browse").classList.contains("active")&&this.selectObject(this.selectedBank,this.selectedObjIdx,!1))}),this.el("fps-cap").addEventListener("change",h=>{const p=Number(h.target.value)===30?30:0;this.el("chk-play-30fps").checked=p===30,this.viewer.updateOptions({fpsCap:p})}),this.el("axis-orient").addEventListener("change",h=>{this.viewer.updateOptions({orientation:h.target.value}),this.viewer.resetCameraView()}),this.el("dpr-cap").addEventListener("change",h=>{this.viewer.updateOptions({dprCap:Number(h.target.value)})}),this.el("chk-rotate").addEventListener("change",h=>this.viewer.updateOptions({autoRotate:h.target.checked})),this.el("chk-shadow").addEventListener("change",h=>this.viewer.updateOptions({showShadow:h.target.checked})),this.el("chk-wire").addEventListener("change",h=>this.viewer.updateOptions({wireframe:h.target.checked})),this.el("chk-normals").addEventListener("change",h=>this.viewer.updateOptions({showNormals:h.target.checked})),this.el("chk-double").addEventListener("change",h=>this.viewer.updateOptions({doubleSided:h.target.checked})),this.el("chk-grid").addEventListener("change",h=>this.viewer.updateOptions({showGrid:h.target.checked}));const u=()=>{const h=Number(this.el("light-az").value),p=Number(this.el("light-el").value);this.el("light-az-val").textContent=`${h}°`,this.el("light-el-val").textContent=`${p}°`,this.viewer.setLightAngle(h,p)};this.el("light-az").addEventListener("input",u),this.el("light-el").addEventListener("input",u),this.el("btn-reset-cam").addEventListener("click",()=>this.viewer.resetCameraView()),window.addEventListener("keydown",h=>{h.target instanceof HTMLInputElement||h.target instanceof HTMLSelectElement||this.el("tab-browse").classList.contains("active")&&(h.key==="ArrowRight"?this.stepObject(1):h.key==="ArrowLeft"?this.stepObject(-1):h.key===" "&&this.activeMorphSeq&&(h.preventDefault(),this.morphPlaying=!this.morphPlaying,this.updateMorphUi()))}),this.viewer.onTelemetry(h=>{const p=this.el("hud-fps");p.textContent=`${h.fps.toFixed(1)} FPS`,p.classList.toggle("warn",h.fps<28),this.el("hud-framems").textContent=`CPU render: ${h.frameMs.toFixed(2)} ms`,this.el("hud-tris").textContent=`Tris: ${h.triangles.toLocaleString()} | Calls: ${h.drawCalls}`,this.el("hud-dpr").textContent=`DPR: ${h.dpr.toFixed(2)}x | Cap: ${h.targetFpsCap===30?"30Hz VF1":"Native"}`}),this.viewer.onMorphTick(h=>{if(!this.morphPlaying||!this.activeMorphSeq)return;this.morphFrameFloat=(this.morphFrameFloat+h*this.morphFps)%this.activeMorphSeq.length;const p=Math.floor(this.morphFrameFloat),v=this.activeMorphSeq.startObjectIndex+p;v!==this.selectedObjIdx&&this.selectObject(this.activeMorphSeq.bankIndex,v,!1),this.el("morph-slider").value=String(p),this.el("morph-frame-label").textContent=`${p+1} / ${this.activeMorphSeq.length}`})}async tryAutoLoadDevRom(){const t=this.el("load-status");t.textContent="ブラウザ内キャッシュ（IndexedDB）を確認中...";const e=await id();if(e)try{t.textContent=`保存済みROMを自動起動中: ${e.name} ...`,this.romCachedInBrowser=!0,this.ingestRomBuffer(e.buffer,e.name);return}catch{await sl(),this.romCachedInBrowser=!1}{t.textContent="初回のみお手持ちの VF1 ROM ZIP をドラッグ＆ドロップまたは選択してください（ブラウザ内に自動保存され、次回から自動起動します）。";return}}async loadFromBlob(t,e){const n=this.el("load-status");this.el("drop-overlay").classList.remove("hidden"),n.textContent=`解凍・解析中: ${e} (${(t.size/1024/1024).toFixed(2)} MB)...`;try{const i=await t.arrayBuffer();this.ingestRomBuffer(i,e);const a=await sd(e,i);this.romCachedInBrowser=a,this.populateRomInspector()}catch(i){n.textContent=`読込エラー: ${i instanceof Error?i.message:String(i)}`}}ingestRomBuffer(t,e){const n=td(t,e),i=gg(n.polyBanks),a=vg(n.multiPcmBanks),r=Tg(n);this.romSet=n,this.catalog=i,this.pcmCatalog=a,this.motionCatalog=r,this.bgm.loadFromRom(n,a);const o=this.el("play-bgm-select");o.innerHTML="";for(const l of this.bgm.tracks){const u=document.createElement("option");u.value=String(l.slotId),u.textContent=l.label,o.appendChild(u)}if(this.bgm.tracks.length>0){const l=Dn.find(d=>d.id===this.stageRingId)??Dn[0],u=this.bgm.tracks.find(d=>d.slotId===l.bgmSlot);this.selectedBgmSlot=u?u.slotId:this.bgm.tracks[0].slotId,o.value=String(this.selectedBgmSlot)}this.viewer.setTgpSinLut(n.tgpSinLut),this.viewer.setMotionCatalog(r),this.viewer.setLightAngle(35,52),this.el("drop-overlay").classList.add("hidden"),this.el("rom-badge").textContent=`${i.objects.length.toLocaleString()} MESH · ${r.totalDecoded} MOT`;const c=this.el("bank-select");c.innerHTML="";for(const l of n.polyBanks){const u=document.createElement("option");u.value=String(l.bankIndex),u.textContent=`${l.label} (${i.byBank[l.bankIndex].length})`,c.appendChild(u)}this.populateRomInspector(),this.rebuildObjectList(),this.rebuildPcmList(),this.previewSelectedSample(!1),this.enterPlayMode(!0)}shortFighterName(t){return t.replace(/^\[[^\]]+\]\s*/,"").replace(/\s*\([^)]*\)/g,"").trim().toUpperCase()}enterPlayMode(t){var l,u;if(!this.romSet||!this.catalog)return;this.isPlayMode=!0,this.arenaVersus=!0,this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("viewport-wrap").classList.add("playing"),this.input.setEnabled(!0),this.input.setLocal2P(this.cpuDifficulty==="human");const e=Oe.find(d=>d.id===this.p1FighterId)??Oe[0];let n=Oe.find(d=>d.id===this.p2FighterId)??Oe[8];if(n.id===e.id){const d=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,h=Oe.find(p=>p.id===d);h&&(n=h)}const i=this.getPalette(e.defaultPaletteId),a=n.id===e.id?this.getPalette("akira-2p"):this.getPalette(n.defaultPaletteId),r=Dn.find(d=>d.id===this.stageRingId)??Dn[0],o=this.viewer.displayFighterArena(this.romSet,this.catalog,e,i,n,a,r.ringIds,this.getPalette("vf1-arcade"),!1,r.id);this.combat.setRingBounds(r.ringIds!==null),this.combat.setDifficulty(this.cpuDifficulty),t&&this.combat.resetMatch(this.shortFighterName(e.name),this.shortFighterName(n.name),e.id,n.id),this.el("cmd-list-title").textContent=`${this.shortFighterName(e.name)} — Command List`;const c=Xg(e.id);this.el("play-cmd-list").innerHTML=c.map(([d,h])=>`<span class="ck">${d}</span><span class="cv">${h}</span>`).join(""),this.moveTester.fighterId!==e.id||this.moveTester.cases.length===0?this.moveTester.setFighter(e.id):this.moveTester.stopAuto(),this.viewer.setPlayMode(!0),this.lastHudKey="",this.renderArcadeHud(this.combat.getHudSnapshot()),this.startPlayBgmIfReady(),this.updateAudioPillUi(),this.el("play-kv").innerHTML=`
      <span class="k">Matchup</span><span class="v">${this.shortFighterName(e.name)} vs ${this.shortFighterName(n.name)}</span>
      <span class="k">ROM Motions</span><span class="v">${((l=this.motionCatalog)==null?void 0:l.totalDecoded)??0} AM2 Clips (43-ch ROM)</span>
      <span class="k">ROM Audio</span><span class="v">${this.bgm.tracks.length} 68k BGM + ${((u=this.pcmCatalog)==null?void 0:u.totalSamples)??0} MultiPCM</span>
      <span class="k">ROM Tris</span><span class="v">${o.totalTriangles.toLocaleString()} tris (${o.partCount} parts)</span>
      <span class="k">Ring Out</span><span class="v">${r.ringIds?"Active (8m×8m Edge)":"Off (No Ring)"}</span>
    `,this.updatePlayBottomHint()}startPlayBgmIfReady(){if(!this.isPlayMode||!this.playBgmEnabled)return;const t=this.audio.getContext();!t||t.state!=="running"||(!this.bgm.isPlaying()||this.bgm.getCurrentSlotId()!==this.selectedBgmSlot)&&this.bgm.playTrack(this.selectedBgmSlot,t)}startAttractDemo(){if(!(!this.romSet||!this.catalog)){if(this.isPlayMode||this.enterPlayMode(!1),this.moveTester.stopAuto(),this.input.setEnabled(!1),this.attractSavedBgmSlot=this.selectedBgmSlot,this.attractDemo.start(),this.lastAttractUiKey="",this.el("viewport-wrap").classList.add("attract-mode"),this.el("attract-overlay").classList.add("visible"),this.el("btn-attract-demo").textContent="■ オープニングデモ終了",this.el("sidebar").classList.remove("open"),this.playBgmEnabled){const t=this.audio.getContext();if(t&&t.state==="running"){const e=this.bgm.tracks.find(n=>n.slotId===1)??this.bgm.tracks[0];e&&this.bgm.playTrack(e.slotId,t)}}this.updateAudioPillUi()}}stopAttractDemo(){this.attractDemo.active&&(this.attractDemo.stop(),this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("attract-overlay").classList.remove("visible"),this.el("btn-attract-demo").textContent="🎬 オープニングデモ (Attract Demo)",this.selectedBgmSlot=this.attractSavedBgmSlot,this.enterPlayMode(!0))}loadAttractScene(t){if(!this.romSet||!this.catalog)return;const e=Oe.find(a=>a.id===t.p1Id)??Oe[0],n=Oe.find(a=>a.id===t.p2Id)??Oe[7],i=Dn.find(a=>a.id===t.stageRingId)??Dn[0];this.viewer.displayFighterArena(this.romSet,this.catalog,e,this.getPalette(e.defaultPaletteId),n,this.getPalette(n.defaultPaletteId),i.ringIds,this.getPalette("vf1-arcade"),!1,i.id),this.combat.setRingBounds(i.ringIds!==null),this.combat.setDifficulty("hard"),t.startDemoBout?(this.combat.resetMatch(this.shortFighterName(e.name),this.shortFighterName(n.name),e.id,n.id),this.combat.phase="fighting",this.combat.phaseFrame=0,this.combat.bannerTitle="",this.combat.bannerSub="",this.el("viewport-wrap").classList.remove("attract-solo")):this.el("viewport-wrap").classList.add("attract-solo")}renderAttractUi(t){const e=`${t.showTitle?1:0}|${t.profileName}|${t.showDemoBadge?1:0}`;if(e===this.lastAttractUiKey)return;this.lastAttractUiKey=e,this.el("attract-title-box").classList.toggle("visible",t.showTitle),this.el("attract-profile-box").classList.toggle("visible",t.profileName.length>0),t.profileName.length>0&&(this.el("attract-prof-name").textContent=t.profileName,this.el("attract-prof-style").textContent=t.profileStyle,this.el("attract-prof-country").textContent=t.profileCountry),this.el("attract-demo-badge").classList.toggle("visible",t.showDemoBadge)}exitPlayMode(){this.attractDemo.active&&(this.attractDemo.stop(),this.el("viewport-wrap").classList.remove("attract-mode","attract-solo"),this.el("attract-overlay").classList.remove("visible"),this.el("btn-attract-demo").textContent="🎬 オープニングデモ (Attract Demo)"),this.isPlayMode=!1,this.moveTester.stopAuto(),this.bgm.stop(),this.input.setEnabled(!1),this.el("viewport-wrap").classList.remove("playing"),this.el("app-layout").classList.remove("fullscreen-play"),this.el("hud-bottom").style.display="flex",this.viewer.setPlayMode(!1),this.viewer.triggerResize(),this.updateAudioPillUi()}updatePlayBottomHint(){const t=this.el("hud-bottom");if(this.showTouchPad){t.style.display="none";return}t.style.display="flex",t.textContent=this.cpuDifficulty==="human"?"1P: WASD + J(P)/K(K)/L(G) · 投げ: J+L / U · 2P: Arrows + N/M/, · 投げ: N+, / .":"Move: A/D/W/S · P: J · K: K · G: L · 投げ: P+G (J+L / U) · ↖+K: サマーソルト · ダウン攻撃: ↑+P / ↓+P"}renderMoveTesterList(){const t=this.el("mt-list"),e=this.el("mt-summary"),n=this.moveTester.cases;let i=0,a=0,r=0;for(const c of n){const l=this.moveTester.results.get(c.id);(l==null?void 0:l.auto)==="pass"&&i++,(l==null?void 0:l.auto)==="fail"&&a++,l!=null&&l.manual&&r++}const o=a>0?` · NG:${a}`:"";e.textContent=`自動: ${i}/${n.length} PASS${o} · 手動: ${r}/${n.length} OK`,t.innerHTML="";for(const c of n){const l=this.moveTester.results.get(c.id)??{auto:"idle",manual:!1,detail:""},u=document.createElement("div");u.className=`mt-row${l.auto==="running"?" running":""}`;const d=document.createElement("div");d.className="mt-info";const h=document.createElement("div");h.className="mt-name",h.textContent=c.name;const p=document.createElement("div");p.className="mt-cmd",p.textContent=l.detail?`${c.command} · ${l.detail}`:c.command,d.append(h,p);const v=document.createElement("div");v.className="mt-badges";const g=document.createElement("span");g.className=`mt-pill ${l.auto}`,g.textContent=l.auto==="pass"?"自動✓":l.auto==="fail"?"自動NG":l.auto==="running"?"実行中":"自動-";const m=document.createElement("span");m.className=`mt-pill ${l.manual?"pass":"idle"}`,m.textContent=c.expectNoThrow?"仕様":l.manual?"手動✓":"手動-";const f=document.createElement("button");f.type="button",f.className="btn secondary btn-sm mt-run-btn",f.textContent="▶",f.title=`${c.name} を自動入力テスト`,f.addEventListener("click",()=>{this.isPlayMode&&(this.cpuDifficulty="dummy",this.el("play-diff-select").value="dummy",this.combat.setDifficulty("dummy"),this.input.setLocal2P(!1),this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.moveTester.runSingle(c.id,this.combat))}),v.append(g,m,f),u.append(d,v),t.appendChild(u)}}renderInputMonitorHud(t,e){const n=this.el("input-monitor-hud");if(!this.showInputMonitor){n.classList.add("hidden");return}n.classList.remove("hidden");const{arrow:i}=cv(t,e),a=t.p||t.pPressed,r=t.k||t.kPressed,o=t.g||t.gPressed,c=this.moveTester.isAutoRunning?"AUTO":this.p1CpuEnabled?"1P CPU":"MANUAL",l=this.moveTester.isAutoRunning?this.moveTester.activeAutoLabel:this.combat.p1.lastMoveLabel||this.combat.p1.state.toUpperCase(),u=`${c}|${i}|${a?1:0}${r?1:0}${o?1:0}|${l}`;if(u===this.lastInputHudKey)return;this.lastInputHudKey=u;const d=this.el("im-mode");d.textContent=c,d.className=`im-badge ${this.moveTester.isAutoRunning||this.p1CpuEnabled?"auto":"manual"}`,this.el("im-arrow").textContent=i,this.el("im-btn-p").classList.toggle("lit",a),this.el("im-btn-k").classList.toggle("lit",r),this.el("im-btn-g").classList.toggle("lit",o),this.el("im-move").textContent=l}renderArcadeHud(t){const e=Math.max(0,Math.min(100,t.p1.hp/t.p1.maxHp*100)),n=Math.max(0,Math.min(100,t.p1.trailHp/t.p1.maxHp*100)),i=Math.max(0,Math.min(100,t.p2.hp/t.p2.maxHp*100)),a=Math.max(0,Math.min(100,t.p2.trailHp/t.p2.maxHp*100)),r=this.moveTester.isAutoRunning,o=[e.toFixed(1),n.toFixed(1),i.toFixed(1),a.toFixed(1),t.p1.wins,t.p2.wins,r?"INF":`${t.timerSec}:${t.timerCentis}`,t.roundNumber,t.bannerTitle,t.bannerSub,t.calloutP1,t.calloutP2,t.p1.lastMove,t.p2.lastMove,t.phase].join("|");if(o===this.lastHudKey)return;this.lastHudKey=o,this.el("hud-p1-name").textContent=t.p1.name,this.el("hud-p2-name").textContent=t.p2.name;const c=this.el("hud-p1-fill");c.style.width=`${e}%`,c.classList.toggle("danger",e<25),this.el("hud-p1-trail").style.width=`${n}%`;const l=this.el("hud-p2-fill");l.style.width=`${i}%`,l.classList.toggle("danger",i<25),this.el("hud-p2-trail").style.width=`${a}%`,this.el("hud-p1-pip-0").classList.toggle("won",t.p1.wins>=1),this.el("hud-p1-pip-1").classList.toggle("won",t.p1.wins>=2),this.el("hud-p2-pip-0").classList.toggle("won",t.p2.wins>=1),this.el("hud-p2-pip-1").classList.toggle("won",t.p2.wins>=2),this.el("hud-round-label").textContent=`ROUND ${t.roundNumber}`;const u=this.el("hud-timer"),d=this.el("hud-timer-sec"),h=this.el("hud-timer-cs-wrap"),p=this.el("hud-timer-cs");r?(d.textContent="∞",h.style.display="none"):(d.textContent=String(t.timerSec).padStart(2,"0"),p.textContent=String(t.timerCentis).padStart(2,"0"),h.style.display=""),u.classList.toggle("low",!r&&t.timerSec<=9),this.el("hud-replay-badge").classList.toggle("visible",t.isReplay),this.el("hud-p1-move").textContent=t.p1.lastMove,this.el("hud-p2-move").textContent=t.p2.lastMove,this.el("hud-p1-callout").textContent=t.calloutP1,this.el("hud-p2-callout").textContent=t.calloutP2;const v=this.el("hud-banner"),g=t.bannerTitle.length>0&&!t.isReplay;v.classList.toggle("visible",g),g&&(this.el("hud-banner-title").textContent=t.bannerTitle,this.el("hud-banner-sub").textContent=t.bannerSub),this.el("btn-hud-rematch").classList.toggle("visible",t.phase==="match_end")}updateAudioPillUi(){const t=document.getElementById("btn-audio-pill");if(t)if(!this.playSfxEnabled&&!this.playBgmEnabled)t.textContent="🔇 MultiPCM Muted",t.className="audio-pill locked";else if(this.audio.isRunning()){const e=this.bgm.getCurrentSlotId();t.textContent=this.bgm.isPlaying()?`🔊 MultiPCM + BGM #${String(e).padStart(2,"0")} ON`:"🔊 MultiPCM ON",t.className="audio-pill active"}else t.textContent="🔇 Click / Key for MultiPCM + BGM",t.className="audio-pill locked"}playCombatSfx(t){if(!this.playSfxEnabled||!this.romSet||!this.pcmCatalog)return;const e=(l,u=32e3,d=.85,h=0)=>{const p=this.romSet.multiPcmBanks[1],v=this.pcmCatalog.byChip[1];if(!p||!v||v.length===0)return;const g=v.find(m=>m.sampleIndex===l)??v[l%v.length];g&&this.audio.triggerOneShot(p.data,g,u,d,h)},n={akira:[217,212,216],"akira-2p":[217,212,216],lau:[223,223,223],jacky:[220,220,220],kage:[252,253,251],wolf:[209,209,209],dural:[null,null,null],sarah:[236,236,236],pai:[229,229,229],jeffry:[245,245,245]},i={akira:[213,214,216,215],"akira-2p":[213,214,216,215],lau:[226,225,222,224],jacky:[221,218,221,219],kage:[247,249,255,254],wolf:[210,207,208,211],dural:[],sarah:[235,233,232,234],pai:[227,230,227,231],jeffry:[246,242,244,243]},a=24e3,r=16500,o=15750,c=(l,u=.72,d="medium")=>{if(!l)return;const h=l.replace(/-2p$/,""),p=i[h];if(!p||p.length===0)return;const v=d==="light"?p[1]:d==="heavy"?Math.random()<.55?p[2]:p[3]:Math.random()<.5?p[0]:p[2];e(v,o,u,0)};switch(t.kind){case"whoosh":{const l=t.whooshTier??"medium";e(l==="light"?1:l==="heavy"?3:2,a,l==="light"?.44:l==="heavy"?.76:.62,0),t.fighterId&&Math.random()<(l==="heavy"?.65:l==="medium"?.4:.18)&&c(t.fighterId,l==="heavy"?.74:.6,l);break}case"hitLight":e(21,a,.96,0),e(8,a,.58,0);break;case"hitHeavy":e(6,a,.96,0),e(19,a,.78,0);break;case"hitCounter":e(23,a,1,0),e(19,a,.74,0),e(55,a,.48,0);break;case"guard":e(32,32e3,.88,0);break;case"throw":c(t.fighterId??"akira",.88),e(32,32e3,.55,0);break;case"throwSlam":e(29,32e3,.98,0),e(30,32e3,.65,0);break;case"matLand":e(29,24e3,.34,0);break;case"ko":e(30,32e3,1,0),e(165,a,.96,0),t.isExcellent&&window.setTimeout(()=>e(181,r,.95,0),750);break;case"ringOut":e(178,r,.98,0);break;case"timeOver":e(168,r,.96,0);break;case"roundStart":{const l=Math.max(1,Math.min(9,t.roundNumber??1));e(205,r,.9,0),window.setTimeout(()=>e(184+l,r,.9,0),420),window.setTimeout(()=>e(183,a,.92,0),820);break}case"roundGo":e(206,a,.98,0);break;case"victory":{const l=(t.fighterId??"akira").replace(/-2p$/,""),u=n[l]??[217,212,216],d=t.victoryVariant===1?1:t.victoryVariant===2?2:0,h=u[d];h!==null?(e(h,o,.98,0),window.setTimeout(()=>e(176,r,.92,0),1550)):e(176,r,.95,0);break}}}getPalette(t){return ns.find(e=>e.id===t)??ns[0]}rebuildArena(t){if(!this.romSet||!this.catalog)return;const e=Oe.find(l=>l.id===this.p1FighterId)??Oe[0];let n=this.arenaVersus?Oe.find(l=>l.id===this.p2FighterId)??Oe[1]:null;if(n&&n.id===e.id){const l=e.id.endsWith("-2p")?e.id.replace(/-2p$/,""):`${e.id}-2p`,u=Oe.find(d=>d.id===l);u&&(n=u)}const i=this.getPalette(e.defaultPaletteId),a=n&&n.id===e.id?this.getPalette("akira-2p"):this.getPalette((n==null?void 0:n.defaultPaletteId)??"dural-chrome"),r=Dn.find(l=>l.id===this.stageRingId)??Dn[0],o=this.getPalette("vf1-arcade"),c=this.viewer.displayFighterArena(this.romSet,this.catalog,e,i,n,a,r.ringIds,o,t,r.id);this.el("arena-kv").innerHTML=`
      <span class="k">1P Fighter</span><span class="v">${e.name} (${c.p1Triangles.toLocaleString()} tris)</span>
      <span class="k">2P Fighter</span><span class="v">${n?`${n.name} (${c.p2Triangles.toLocaleString()} tris)`:"Solo Mode"}</span>
      <span class="k">Stage Ring</span><span class="v">${r.ringIds?`${c.stageTriangles.toLocaleString()} tris (Bank 0 #${r.ringIds.join("+#")})`:"Disabled"}</span>
      <span class="k">Total Scene</span><span class="v">${c.totalTriangles.toLocaleString()} tris (${c.partCount} ROM parts)</span>
      <span class="k">Hierarchy</span><span class="v">Pelvis → Torso → Head/Arms &amp; Legs</span>
    `,this.el("hud-bottom").textContent=n?`1v1 Arena: ${e.name} vs ${n.name} · ${c.totalTriangles.toLocaleString()} tris (Real ROM Meshes + Stage Ring)`:`Solo Fighter: ${e.name} · ${c.totalTriangles.toLocaleString()} tris (${c.partCount} ROM parts)`}rebuildPcmList(){if(!this.pcmCatalog)return;const t=this.pcmCatalog.byChip[this.selectedPcmChip]??[];this.el("pcm-count-label").textContent=`${t.length} samples`;const e=this.el("pcm-list");e.innerHTML="";for(let n=0;n<t.length;n++){const i=t[n],a=(i.sampleCount/this.pcmSampleRate*1e3).toFixed(0),r=document.createElement("button");r.className="obj-item",n===this.selectedSampleIdx&&r.classList.add("selected"),r.innerHTML=`
        <span>#${i.sampleIndex} ${i.isLooped?"⟳":"♪"}</span>
        <span class="dim">0x${i.startAddr.toString(16)} · ${a}ms (${i.is12Bit?"12b":"8b"})</span>
      `,r.addEventListener("click",()=>{this.selectedSampleIdx=n,e.querySelectorAll(".obj-item").forEach((o,c)=>{o.classList.toggle("selected",c===n)}),this.previewSelectedSample(!0)}),e.appendChild(r)}}previewSelectedSample(t){if(!this.romSet||!this.pcmCatalog)return;const e=this.romSet.multiPcmBanks[this.selectedPcmChip],n=this.pcmCatalog.byChip[this.selectedPcmChip];if(!e||!n||n.length===0)return;const i=n[Math.max(0,Math.min(this.selectedSampleIdx,n.length-1))],a=t?this.audio.playSample(e.data,i,this.pcmSampleRate,this.pcmLoop,this.pcmPitch):Ka(e.data,i);this.drawWaveform(a,i);const r=(i.sampleCount/this.pcmSampleRate*1e3).toFixed(1);this.el("pcm-kv").innerHTML=`
      <span class="k">Chip / Slot</span><span class="v">MultiPCM #${i.chipIndex+1} — Sample #${i.sampleIndex}</span>
      <span class="k">ROM Offset</span><span class="v">0x${i.startAddr.toString(16).padStart(6,"0")} (${i.is12Bit?"12-bit":"8-bit signed"})</span>
      <span class="k">Length</span><span class="v">${i.sampleCount.toLocaleString()} samples (${r} ms)</span>
      <span class="k">Loop Point</span><span class="v">${i.loopPoint.toLocaleString()} (${i.isLooped?"Looped":"One-Shot"})</span>
      <span class="k">ADSR Env</span><span class="v">0x${i.envHex}</span>
    `}drawWaveform(t,e){const n=this.el("wave-canvas"),i=n.getContext("2d");if(!i)return;const a=n.width,r=n.height;i.fillStyle="#060a14",i.fillRect(0,0,a,r),i.strokeStyle="rgba(148, 163, 184, 0.25)",i.beginPath(),i.moveTo(0,r/2),i.lineTo(a,r/2),i.stroke();const o=Math.max(1,Math.floor(t.length/a));i.strokeStyle="#38bdf8",i.beginPath();for(let c=0;c<a;c++){const l=Math.floor(c/a*t.length);let u=1,d=-1;for(let v=0;v<o&&l+v<t.length;v++){const g=t[l+v];g<u&&(u=g),g>d&&(d=g)}const h=(.5-d*.45)*r,p=(.5-u*.45)*r;i.moveTo(c+.5,h),i.lineTo(c+.5,Math.max(p,h+1))}if(i.stroke(),e.isLooped&&e.sampleCount>0){const c=e.loopPoint/e.sampleCount*a;i.strokeStyle="#f59e0b",i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke()}}populateRomInspector(){if(!this.romSet||!this.catalog||!this.pcmCatalog)return;const t=this.romSet,e=this.catalog;this.el("rom-summary-kv").innerHTML=`
      <span class="k">Archive</span><span class="v">${t.archiveName}</span>
      <span class="k">Browser Cache</span><span class="v">${this.romCachedInBrowser?"IndexedDB 保存済（次回自動起動）":"未保存（Dev/一時読込）"}</span>
      <span class="k">Uncompressed</span><span class="v">${(t.totalUncompressedSize/1024/1024).toFixed(2)} MB (${t.chips.length} chips)</span>
      <span class="k">Decode + Index</span><span class="v">${(t.parseTimeMs+e.indexTimeMs).toFixed(0)} ms</span>
      <span class="k">3D Objects</span><span class="v">${e.objects.length.toLocaleString()} (${Oe.length} full rigs)</span>
      <span class="k">Poly Records</span><span class="v">${e.totalPolyRecords.toLocaleString()} (Q:${e.totalQuads.toLocaleString()} / T:${e.totalTris.toLocaleString()})</span>
      <span class="k">AM2 Motions</span><span class="v">${this.motionCatalog?`${this.motionCatalog.totalDecoded} clips (B1:${this.motionCatalog.bank1.size} B2:${this.motionCatalog.bank2.size})`:"N/A"}</span>
      <span class="k">MultiPCM Audio</span><span class="v">${this.pcmCatalog.totalSamples} samples (8 MB)</span>
      <span class="k">V60 Roster</span><span class="v">${t.detectedRoster.join(", ")||"N/A"}</span>
      <span class="k">68k Sound Vec</span><span class="v">${t.soundCpuVectors?`SSP 0x${t.soundCpuVectors.ssp.toString(16)} / PC 0x${t.soundCpuVectors.pc.toString(16)}`:"N/A"}</span>
    `;const n=Ri(t.tgpSinLut,Math.PI/6),i=Ri(t.tgpSinLut,Math.PI/4),a=Ri(t.tgpSinLut,Math.PI/2),r=Ri(t.tgpSinLut,Math.PI*1.5);this.el("tgp-lut-kv").innerHTML=`
      <span class="k">Quarter-Wave</span><span class="v">${t.tgpSinLut?"16,384 float32 (0..90°)":"Missing"}</span>
      <span class="k">sin(30°)</span><span class="v">${n.toFixed(6)} (err ${Math.abs(n-.5).toExponential(1)})</span>
      <span class="k">sin(45°)</span><span class="v">${i.toFixed(6)} (err ${Math.abs(i-Math.SQRT1_2).toExponential(1)})</span>
      <span class="k">sin(90°)</span><span class="v">${a.toFixed(6)} (err ${Math.abs(a-1).toExponential(1)})</span>
      <span class="k">sin(270°)</span><span class="v">${r.toFixed(6)} (err ${Math.abs(r+1).toExponential(1)})</span>
    `,this.el("chip-total-size").textContent=`${(t.totalUncompressedSize/1024/1024).toFixed(2)} MB`;const o=this.el("chip-list");o.innerHTML="";for(const c of t.chips){const l=document.createElement("div");l.className="chip-row",l.innerHTML=`
        <span>${c.name} <span class="sub-tag">${c.subsystem}</span></span>
        <span style="color:var(--muted)">${(c.size/1024).toFixed(0)} KB</span>
      `,l.title=c.role,o.appendChild(l)}}rebuildObjectList(){if(!this.catalog)return;const t=this.catalog.byBank[this.selectedBank]??[],e=t.filter(a=>a.polyRecords>=this.minPolysFilter);this.el("bank-count").textContent=`${e.length} / ${t.length} objs`;const n=this.el("obj-list");n.innerHTML="";const i=e.slice(0,250);for(const a of i){const r=document.createElement("button");r.className="obj-item",r.dataset.idx=String(a.objectIndex),a.objectIndex===this.selectedObjIdx&&r.classList.add("selected");const o=a.morphGroupId!==null?" ⟳":a.isStageLike?" ◼":"";r.innerHTML=`
        <span>#${a.objectIndex}${o}</span>
        <span class="dim">${a.polyRecords}p · ${a.sizeX.toFixed(2)}×${a.sizeY.toFixed(2)}</span>
      `,r.addEventListener("click",()=>{this.stopMorph(),this.selectObject(a.bankIndex,a.objectIndex,!0)}),n.appendChild(r)}}applyPreset(t){if(this.catalog){if(this.stopMorph(),t.paletteId){const e=ns.find(n=>n.id===t.paletteId);e&&(this.selectedPalette=e,this.el("palette-select").value=e.id,this.viewer.applyPalette(e,"p1"))}t.orientation&&(this.el("axis-orient").value=t.orientation,this.viewer.updateOptions({orientation:t.orientation})),this.selectedBank=t.bank,this.el("bank-select").value=String(t.bank),this.minPolysFilter=0,this.el("min-polys-slider").value="0",this.el("filter-val").textContent="0",this.rebuildObjectList(),this.selectObject(t.bank,t.objectIndex,!0),t.playMorph&&this.activeMorphSeq&&(this.morphPlaying=!0,this.updateMorphUi())}}stepObject(t){if(!this.catalog)return;this.stopMorph();const e=this.catalog.byBank[this.selectedBank];if(!e||e.length===0)return;const n=(this.selectedObjIdx+t+e.length)%e.length;this.selectObject(this.selectedBank,n,!0)}selectObject(t,e,n){if(!this.romSet||!this.catalog)return;const i=this.catalog.byBank[t];if(!i||i.length===0)return;const a=Math.max(0,Math.min(e,i.length-1)),r=i[a];this.selectedBank=t,this.selectedObjIdx=a,this.el("obj-index-input").value=String(a),document.querySelectorAll("#obj-list .obj-item").forEach(l=>{l.classList.toggle("selected",Number(l.dataset.idx)===a)});const o=Wa(this.romSet.polyBanks[t],r,this.selectedPalette,{polyColorIndices:this.romSet.polyColorIndices,romPaletteRgb555:this.romSet.romPaletteRgb555,useTrueRomColors:this.selectedPalette.id!=="material-debug"});this.viewer.displayDecodedMesh(o,n),this.el("obj-kv").innerHTML=`
      <span class="k">Bank / ID</span><span class="v">Bank ${t} #${r.objectIndex} (Global #${r.globalId})</span>
      <span class="k">ROM Offset</span><span class="v">dw 0x${r.dwordOffset.toString(16).padStart(6,"0")} (${(r.dwordOffset*4).toLocaleString()} B)</span>
      <span class="k">Records</span><span class="v">${r.polyRecords} (Seeds: ${o.seedRecords})</span>
      <span class="k">Primitives</span><span class="v">${o.drawnQuads} Quads + ${o.drawnTris} Tris = ${o.emittedTriangles} GPU Tris</span>
      <span class="k">ROM Bounds</span><span class="v">${r.sizeX.toFixed(3)} × ${r.sizeY.toFixed(3)} × ${r.sizeZ.toFixed(3)}</span>
      <span class="k">Mat Slots</span><span class="v">[${r.materialSlots.join(", ")}]</span>
      <span class="k">Link Attrs</span><span class="v">${r.rawAttrs.map(l=>"0x"+l.toString(16)).join(", ")}</span>
    `,this.el("hud-bottom").textContent=`Bank ${t} #${r.objectIndex} · @0x${r.dwordOffset.toString(16)} · ${o.drawnQuads}Q + ${o.drawnTris}T (${o.emittedTriangles} tris) · Slots [${r.materialSlots.join(",")}]`;const c=this.el("morph-box");if(r.morphGroupId!==null){const l=this.catalog.morphSequences[r.morphGroupId];this.activeMorphSeq=l;const u=a-l.startObjectIndex;this.morphFrameFloat=u,c.style.display="flex";const d=this.el("morph-slider");d.max=String(l.length-1),d.value=String(u),this.el("morph-frame-label").textContent=`${u+1} / ${l.length}`,this.updateMorphUi()}else this.activeMorphSeq=null,this.morphPlaying=!1,c.style.display="none"}stopMorph(){this.morphPlaying=!1,this.updateMorphUi()}updateMorphUi(){const t=this.el("btn-morph-play");t.textContent=this.morphPlaying?"⏸ Pause Morph":"▶ Play Morph"}getVPadWidgetElement(t){return t==="stick"?this.el("vpad-stick-zone"):this.el(`vpad-btn-${t}`)}loadVPadLayout(){const t=Wr();try{const e=window.localStorage.getItem(Oc);if(!e)return t;const n=JSON.parse(e),i=(a,r,o,c)=>typeof a=="number"&&Number.isFinite(a)?Math.max(r,Math.min(o,a)):c;for(const a of Pa){const r=n[a],o=ss[a];r&&(t[a]={x:i(r.x,Or,Br,o.x),y:i(r.y,zr,Hr,o.y),scale:i(r.scale,Gr,Vr,o.scale)})}}catch{}return t}saveVPadLayout(){try{window.localStorage.setItem(Oc,JSON.stringify(this.vpadLayout))}catch{}}applyVPadLayout(){for(const a of Pa){const r=this.vpadLayout[a],o=this.getVPadWidgetElement(a);o.style.left=`${r.x.toFixed(1)}%`,o.style.bottom=`${r.y.toFixed(1)}%`,o.style.transform=`translate(-50%, 50%) scale(${r.scale.toFixed(2)})`,o.classList.toggle("selected",a===this.vpadEditTarget)}const t=this.vpadLayout[this.vpadEditTarget],e=`${t.x.toFixed(0)}%`,n=`${t.y.toFixed(0)}%`,i=`${Math.round(t.scale*100)}%`;this.el("vpad-opt-x-val").textContent=e,this.el("vpad-opt-y-val").textContent=n,this.el("vpad-opt-scale-val").textContent=i,this.el("vpad-et-x-val").textContent=e,this.el("vpad-et-y-val").textContent=n,this.el("vpad-et-scale-val").textContent=i,document.querySelectorAll("[data-vpad-select]").forEach(a=>{const r=a.dataset.vpadSelect===this.vpadEditTarget;a.className=r?"btn btn-sm active-pose":"btn btn-sm secondary"})}setVPadEditMode(t){this.vpadEditMode=t,t&&!this.showTouchPad&&(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible"),this.updatePlayBottomHint()),this.input.setEditMode(t),this.el("virtual-pad").classList.toggle("edit-mode",t);const e=this.el("btn-vpad-edit");e.textContent=t?"✓ 配置完了":"⚙ スワイプ配置",e.className=t?"btn btn-sm active-pose":"btn secondary btn-sm";const n=this.el("btn-vpad-quick-edit");n.classList.toggle("active",t),n.textContent=t?"✓ 完了":"⚙ 配置",this.applyVPadLayout()}selectVPadEditTarget(t){this.vpadEditTarget=t,this.applyVPadLayout()}stepVPadProp(t,e){const n=this.vpadLayout[this.vpadEditTarget];t==="x"?n.x=Math.max(Or,Math.min(Br,Math.round((n.x+e)*10)/10)):t==="y"?n.y=Math.max(zr,Math.min(Hr,Math.round((n.y+e)*10)/10)):t==="scale"&&(n.scale=Math.max(Gr,Math.min(Vr,Math.round((n.scale+e)*100)/100))),this.applyVPadLayout(),this.saveVPadLayout()}bindVPadLayoutEditor(){this.el("btn-vpad-edit").addEventListener("click",()=>this.setVPadEditMode(!this.vpadEditMode)),this.el("btn-vpad-quick-edit").addEventListener("click",()=>this.setVPadEditMode(!this.vpadEditMode)),this.el("btn-et-done").addEventListener("click",()=>this.setVPadEditMode(!1));let t=!1,e=0;const n=this.el("btn-vpad-reset"),i=this.el("btn-et-reset"),a=()=>{t=!1,e&&(window.clearTimeout(e),e=0),n.textContent="↺ 初期配置に戻す",i.textContent="↺ 初期化"},r=u=>{if(u.preventDefault(),u.stopPropagation(),!t){t=!0,n.textContent="⚠ もう一度押すと初期化",i.textContent="⚠ 再押しで初期化",e&&window.clearTimeout(e),e=window.setTimeout(a,3e3);return}a(),this.vpadLayout=Wr(),this.applyVPadLayout(),this.saveVPadLayout()};n.addEventListener("click",r),i.addEventListener("click",r),document.querySelectorAll("[data-vpad-select]").forEach(u=>{u.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation(),a();const h=u.dataset.vpadSelect;Pa.includes(h)&&this.selectVPadEditTarget(h)})}),document.querySelectorAll("[data-vpad-step]").forEach(u=>{u.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation(),a();const[h,p]=(u.dataset.vpadStep??"").split(":"),v=Number(p);Number.isFinite(v)&&(h==="x"||h==="y"||h==="scale")&&(this.showTouchPad||(this.showTouchPad=!0,this.el("chk-touch-pad").checked=!0,this.el("virtual-pad").classList.add("visible"),this.el("btn-vpad-quick-edit").classList.add("visible")),this.stepVPadProp(h,v))})});const o=this.el("virtual-pad");let c=null;for(const u of Pa){const d=this.getVPadWidgetElement(u);d.addEventListener("pointerdown",h=>{var T;if(!this.vpadEditMode)return;h.preventDefault(),h.stopPropagation(),this.selectVPadEditTarget(u);try{d.setPointerCapture(h.pointerId)}catch{}const p=!!((T=h.target)!=null&&T.closest("[data-vpad-resize]")),v=d.getBoundingClientRect(),g=v.left+v.width*.5,m=v.top+v.height*.5,f=this.vpadLayout[u],S=h.clientX-g,y=h.clientY-m,b=Math.max(20,Math.hypot(S,y)),M=Math.hypot(S,y);c={kind:p?"resize":"move",target:u,pointerId:h.pointerId,startClientX:h.clientX,startClientY:h.clientY,startValX:f.x,startValY:f.y,startScale:f.scale,centerClientX:g,centerClientY:m,startRadius:b,dirX:M>1?S/M:Math.SQRT1_2,dirY:M>1?y/M:Math.SQRT1_2}},{passive:!1})}window.addEventListener("pointermove",u=>{if(!c||c.pointerId!==u.pointerId)return;u.preventDefault();const d=o.getBoundingClientRect(),h=Math.max(1,d.width),p=Math.max(1,d.height),v=this.vpadLayout[c.target];if(c.kind==="move"){const g=(u.clientX-c.startClientX)/h*100,m=-(u.clientY-c.startClientY)/p*100;v.x=Math.max(Or,Math.min(Br,Math.round((c.startValX+g)*2)/2)),v.y=Math.max(zr,Math.min(Hr,Math.round((c.startValY+m)*2)/2))}else{const m=((u.clientX-c.centerClientX)*c.dirX+(u.clientY-c.centerClientY)*c.dirY)/c.startRadius,f=c.startScale*m;v.scale=Math.max(Gr,Math.min(Vr,Math.round(f*100)/100))}this.applyVPadLayout()},{passive:!1});const l=u=>{!c||c.pointerId!==u.pointerId||(c=null,this.saveVPadLayout())};window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l)}}new vv;
