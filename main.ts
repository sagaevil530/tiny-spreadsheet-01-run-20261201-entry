import{mkdirSync as A,readdirSync as B,readFileSync as G,writeFileSync as W}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output',E0=-2209161600000;
const V={e:'#VALUE!'},Z={e:'#DIV/0!'},R2={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const X=v=>v&&typeof v=='object'&&typeof v.e=='string',TH=v=>{throw v};
let m,u;
const RE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function T(s){const o=[];s=s.trim();RE.lastIndex=0;while(RE.lastIndex<s.length){const q=RE.exec(s);if(!q)throw 0;let k=1;while(!q[k])k++;o.push([k,q[k]])}return o}
function P(s){const t=T(s);let i=0;const O=v=>t[i]&&t[i][0]==5&&t[i][1]==v,G=v=>{if(!O(v))throw 0;i++},B=(n,q)=>()=>{let a=n();while(t[i]&&t[i][0]==5&&q.includes(t[i][1])){const z=t[i++][1];a=['b',z,a,n()]}return a},Y=()=>{const x=t[i++];if(!x)throw 0;if(x[0]<3)return['l',x[0]==1?+x[1]:x[1].slice(1,-1).replaceAll('""','"')];if(x[0]==3){const[a,b]=x[1].replaceAll('$','').split(':').map(q=>[q.charCodeAt(0)-64,+q.slice(1)]);return b?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['c',a[0],a[1]]}if(x[0]==4){const w=x[1].toUpperCase();if(O('(')){i++;const a=[];if(!O(')')){a.push(J());while(O(',')){i++;a.push(J())}}G(')');return['f',w,a]}return w=='TRUE'?['l',!0]:w=='FALSE'?['l',!1]:['x',w]}if(x[1]=='('){const z=J();G(')');return z}throw 0},U=()=>O('-')||O('+')?['u',t[i++][1],U()]:Y(),Q=()=>{let a=U();while(O('%')){i++;a=['p',a]}return a};let J=Q;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])J=B(J,o);const r=J();if(i<t.length)throw 0;return r}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:X(v)?TH(v):typeof v=='boolean'?v?1:0:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:TH(V);
const S=v=>X(v)?TH(v):typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const L=v=>typeof v=='boolean'?v:X(v)?TH(v):v===null?!1:typeof v=='number'?v!==0:(u=v.toUpperCase())=='TRUE'?!0:u=='FALSE'?!1:TH(V);
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2,OK=v=>NT.exec(v)!==null;
function H(a,b){if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':!1;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':!1;const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return+a<+b?-1:+a>+b?1:0}
const WH=Math.trunc,FN2=x=>Number.isFinite(x)?x:NU;
function E(text){const at=new Map(),fs=[];for(const l of text.split('\n')){if(!l)continue;const[k,s]=l.split('\t'),c=k.charCodeAt(0)-64,r=+k.slice(1),f=s[0]=='=',q={ref:k,c,r,f};if(f)q.a=P(s.slice(1));else q.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;at.set(r*32+c,q);if(f)fs.push(q)}
const dp=new Map();for(const f of fs){const o=new Set(),w=n=>{if(!Array.isArray(n))return;if(n[0]=='c'){const g=at.get(n[2]*32+n[1]);if(g&&g.f)o.add(g)}else if(n[0]=='g'){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}else for(const a of n)w(a)};w(f.a);dp.set(f,[...o])}
const ci=new Set();for(const f of fs){const s=new Set([f]),st=[...dp.get(f)];while(st.length){const x=st.pop();if(x===f){ci.add(f);break}if(s.has(x))continue;s.add(x);st.push(...dp.get(x))}}
const vl=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return CI;if(x.v===void 0){try{x.v=ev(x.a)??0}catch(z){x.v=z}}return x.v};
const rc=n=>n[0]=='g'?n:n[0]=='c'?['g',n[1],n[2],n[1],n[2]]:null,cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q)){if(X(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(N(ev(x)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||X(x)||X(v)||K(x)!=K(v))continue;const o=H(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const AC=(a,l,h)=>a.length<l||a.length>h;
const sd=(a,l)=>{if(AC(a,1,2))return V;const t=S(ev(a[0]));const n=a.length==2?WH(N(ev(a[1]))):1;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(AC(a,1,1))return V;let n=N(ev(a[0]));n=Math.floor(n);if(n<61||n>2958465)return NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sm=a=>{const x=ns(a);let s=0;for(const v of x)s+=v;return[s,x.length]};
const mm=(a,g)=>{const x=ns(a);let y=x.length?x[0]:0;for(const v of x)if(g?v>y:v<y)y=v;return y};
const FN=Object.assign(Object.create(null),{
SUM(a){const x=sm(a);return FN2(x[0])},
AVERAGE(a){const x=sm(a);return x[1]?FN2(x[0]/x[1]):Z},
MIN(a){return mm(a,0)},
MAX(a){return mm(a,1)},
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v=='number')n++;continue}let v;try{v=ev(x)}catch{continue}if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&OK(v))n++}return n},
IF(a){if(AC(a,2,3))return V;const c=L(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP(a){if(AC(a,3,4))return V;const v=ev(a[0]);if(X(v))throw v;if(v===null)return NA;const q=rc(a[1]);if(!q)return V;const c=WH(N(ev(a[2])));const p=a.length==4?L(ev(a[3])):!0;if(c<1)return V;if(c>q[3]-q[1]+1)return R2;const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?NA:vl(q[1]+c-1,q[2]+k)},
INDEX(a){if(AC(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=WH(N(ev(a[1])));let c=1;if(a.length==3)c=WH(N(ev(a[2])));else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R2;return vl(q[1]+c-1,q[2]+r-1)},
MATCH(a){if(AC(a,2,3))return V;const v=ev(a[0]);if(X(v))throw v;if(v===null)return NA;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=WH(N(ev(a[2])));t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)])s+=S(v)}return s},
LEFT(a){return sd(a,1)},RIGHT(a){return sd(a,0)},
LEN(a){if(AC(a,1,1))return V;return S(ev(a[0])).length},
DATE(a){if(AC(a,3,3))return V;const p=[];for(const x of a)p.push(WH(N(ev(x))));const[y,m2,d]=p;if(y<1900||y>9999)return NU;const s=(Date.UTC(y,m2-1,d)-E0)/864e5;if(!(s>=61&&s<=2958465))return NU;return s},
YEAR(a){return pt(a,0)},MONTH(a){return pt(a,1)},DAY(a){return pt(a,2)}});
function ev(n){switch(n[0]){case'l':return n[1];case'c':return vl(n[1],n[2]);case'g':throw V;case'x':throw NM;case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return x==0?0:-x}case'p':return N(ev(n[1]))/100;case'f':{const f=FN[n[1]];return f?f(n[2]):NM}case'b':{const a=ev(n[2]);if(X(a))throw a;return bn(n[1],a,ev(n[3]))}}}
function bn(o,a,b){if(o=='&')return S(a)+S(b);if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){if(X(b))throw b;const r=H(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}const x=N(a),y=N(b);if(o!='^')return o=='/'?(y==0?Z:FN2(x/y)):FN2(o=='+'?x+y:o=='-'?x-y:x*y);if(x==0&&y==0)return NU;if(x==0&&y<0)return Z;const p=Math.pow(x,y);return Number.isNaN(p)?NU:FN2(p)}
const fm=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v==0?0:v);
return fs.map(f=>f.ref+'\t'+fm(vl(f.c,f.r))+'\n').join('')}
for(const d of B(I).sort()){A(O+'/'+d,{recursive:!0});W(O+'/'+d+'/values.txt',E(G(I+'/'+d+'/workbook.txt','utf8')))}
