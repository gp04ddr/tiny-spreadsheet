import*as F from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const V0='#VALUE!',NA='#N/A',RF='#REF!',DV='#DIV/0!',NU='#NUM!',CI='#CIRC!',NM='#NAME?';
const E=c=>({e:c}),X=v=>v&&v.e,K=x=>isFinite(x)?x:E(NU),th=e=>{throw e};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const N=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(X(v))throw v;if(typeof v==='boolean')return +v;const m=R.exec(v),u=m?+m[1]:NaN;if(!isFinite(u))throw E(V0);return m[2]?u/100:u};
const t=v=>X(v)?th(v):typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):`${+v.toPrecision(15)}`;
const b=v=>typeof v==='boolean'?v:X(v)?th(v):v===null?false:typeof v==='number'?(v!==0):(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:th(E(V0));
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const z0=(v,w)=>v===null?(typeof w==='number'?0:typeof w==='string'?'':false):v;
const Z=(a,c)=>{a=z0(a,c);c=z0(c,a);const x=rk(a),y=rk(c);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();c=c.toLowerCase()}return a<c?-1:a>c?1:0};
const g=v=>X(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':''+v;
function p(s){
const q=[];let m,i=0;T.lastIndex=0;
while(T.lastIndex<s.length&&(m=T.exec(s)))q.push([...m]);
const Q=v=>q[i]&&q[i][5]===v;
const B=(N,A)=>()=>{let a=N();while(q[i]&&A.includes(q[i][5]))a=['b',q[i++][5],a,N()];return a};
const A=()=>{
const x=q[i++];
if(x[1]!==undefined)return['l',+x[1]];
if(x[2]!==undefined)return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]!==undefined){const v=x[3].replaceAll('$','').split(':'),a=at(v[0]),c=v[1]?at(v[1]):a;return['g',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]}
if(x[4]!==undefined){const w=x[4].toUpperCase();if(Q('(')){i++;const a=[];for(;!Q(')');Q(',')&&i++)a.push(M());i++;return['f',w,a]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['w',w]}
if(x[5]==='('){const e=M();if(!Q(')'))throw 0;i++;return e}
throw 0};
const U=()=>Q('-')||Q('+')?['u',q[i++][5],U()]:A();
const Y=()=>{let a=U();while(Q('%')){i++;a=['p',a]}return a};
const M=B(B(B(B(B(Y,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
return M()}
function h(z){
const j=new Map();
for(const l of z.split('\n')){
if(!l)continue;
const d=l.indexOf('\t'),rf=l.slice(0,d),s=l.slice(d+1),[c,r]=at(rf),e=s[0]==='=';
j.set(r*32+c,{c,r,f:e,t:rf,v:e?undefined:N(s),a:e?p(s.slice(1)):null})}
const m=[...j.values()].filter(x=>x.f);
const dp=f=>{const o=[];const W=n=>{if(!Array.isArray(n))return;if(n[0]==='g'){for(const x of m)if(x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4])o.push(x)}else for(const x of n)W(x)};W(f.a);return o};
const y=new Set();
for(const f of m){const s=new Set(),q=dp(f);while(q.length){const g=q.pop();if(g===f){y.add(f);break}if(s.has(g))continue;s.add(g);q.push(...dp(g))}}
const ar=(a,l,u)=>{if(a.length<l||a.length>u)throw E(V0)};
const Rq=x=>{const q=H(x);if(q===null)throw E(V0);return q};
const wv=x=>Math.trunc(n(V(x)));
const G=(c,e)=>{const x=j.get(e*32+c);if(!x)return null;if(!x.f)return x.v;if(y.has(x))return E(CI);if(x.v===undefined){try{x.v=V(x.a)??0}catch(er){x.v=er}}return x.v};
const H=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:null;
const A=q=>{const o=[];for(let e=q[1];e<=q[3];e++)for(let c=q[0];c<=q[2];c++)o.push(G(c,e));return o};
const U=a=>a.flatMap(x=>{const q=H(x);return q?A(q).filter(v=>{if(X(v))throw v;return v===+v}):[n(V(x))]});
const J=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x==null||v==null||X(x)||X(v)||rk(x)!==rk(v))continue;const o=Z(x,v);if(t===0){if(o===0)return i}else if(t===1?o<=0:o>=0)f=i;else break}return f};
const em=(a,hi)=>{const x=U(a);return x.reduce((m,v)=>hi?v>m?v:m:v<m?v:m,x[0]||0)};
const sd=(a,left)=>{ar(a,1,2);const t2=t(V(a[0])),q=a.length===2?wv(a[1]):1;if(q<0)throw E(V0);return left?t2.slice(0,q):q===0?'':t2.slice(-q)};
const pt=(a,k)=>{ar(a,1,1);const v=Math.floor(n(V(a[0])));if(v<61||v>2958465)throw E(NU);const d3=new Date((v-25569)*864e5);return[d3.getUTCFullYear(),d3.getUTCMonth()+1,d3.getUTCDate()][k]};
const fn={
SUM:a=>K(U(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=U(a);return x.length?K(x.reduce((s,v)=>s+v,0)/x.length):E(DV)},
MIN:a=>em(a,0),
MAX:a=>em(a,1),
COUNT:a=>{let n2=0;for(const x of a){const q=H(x);if(q!==null){for(const v of A(q))if(v===+v)n2++}else{let v;try{v=V(x)}catch(e){continue}if(v===+v||typeof v==='boolean')n2++;else if(typeof v==='string')try{n(v);n2++}catch(e){}}}return n2},
IF:a=>{ar(a,2,3);const c=b(V(a[0]));return c?V(a[1]):a.length===3?V(a[2]):false},
VLOOKUP:a=>{ar(a,3,4);const v=V(a[0]);if(X(v))throw v;if(v===null)throw E(NA);const q=Rq(a[1]);const c=wv(a[2]);const ap=a.length===4?b(V(a[3])):true;if(c<1)throw E(V0);if(c>q[2]-q[0]+1)throw E(RF);const k=J(v,A([q[0],q[1],q[0],q[3]]),+ap);if(k<0)throw E(NA);return G(q[0]+c-1,q[1]+k)},
INDEX:a=>{ar(a,2,3);const q=Rq(a[0]);let e=wv(a[1]);let c=1;if(a.length===3)c=wv(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=e;e=1}if(e<1||c<1)throw E(V0);if(e>q[3]-q[1]+1||c>q[2]-q[0]+1)throw E(RF);return G(q[0]+c-1,q[1]+e-1)},
MATCH:a=>{ar(a,2,3);const v=V(a[0]);if(X(v))throw v;if(v===null)throw E(NA);const q=Rq(a[1]);let t2=1;if(a.length===3)t2=Math.sign(wv(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])throw E(NA);const k=J(v,A(q),t2);return k<0?E(NA):k+1},
CONCAT:a=>a.map(x=>{const q=H(x);return q!==null?A(q).map(t).join(''):t(V(x))}).join(''),
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{ar(a,1,1);return t(V(a[0])).length},
DATE:a=>{ar(a,3,3);const y=wv(a[0]),mo=wv(a[1]),d2=wv(a[2]);const e=Date.UTC(y,mo-1,d2)/864e5+25569;if(y<1900||y>9999||e<61||e>2958465||e!==e)throw E(NU);return e},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function V(n2){
const[k,a,b,c,d]=n2;
if(k==='l')return a;
if(k==='g')return a===c&&b===d?G(a,b):E(V0);
if(k==='w')return E(NM);
if(k==='u'){const v=V(b);return a==='+'?v:-n(v)}
if(k==='p')return n(V(a))/100;
if(k==='f'){const f=fn[a];return f===undefined?E(NM):f(b)}
return bn(a,V(b),V(c))}
function bn(op,a,c){
if(op==='&')return t(a)+t(c);
if('+-*/^'.includes(op)){
const x=n(a),y=n(c);
if(op==='+')return K(x+y);
if(op==='-')return K(x-y);
if(op==='*')return K(x*y);
if(op==='/'){if(y===0)throw E(DV);return K(x/y)}
if(x===0&&y<=0)throw y===0?E(NU):E(DV);
return K(Math.pow(x,y))}
if(X(a))throw a;
if(X(c))throw c;
const o=Z(a,c);
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
return m.map(x=>x.t+'\t'+g(G(x.c,x.r))+'\n').join('')}
for(const id of F.readdirSync(I).sort()){
F.mkdirSync(O+'/'+id,{recursive:true});
F.writeFileSync(O+'/'+id+'/values.txt',h(F.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
