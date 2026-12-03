import f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=e=>{throw e},V='#VALUE!',K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),])|(.))/g;
const N=v=>{if(typeof v=='number'||typeof v=='boolean')return+v;if(v===null)return 0;if(typeof v=='string'){let m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)E(V);let n=+m[1];return m[2]?n/100:n}};
const S=v=>{if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='number')return''+Number(v.toPrecision(15))};
const B=v=>{if(typeof v=='string'){let s=v.toUpperCase();return s=='TRUE'?true:s=='FALSE'?false:E(V)}return v===null?false:!!v};
const C=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='boolean'?false:'';if(b===null)b=typeof a=='number'?0:typeof a=='boolean'?false:'';let r='nsb'.indexOf((typeof a)[0]),t='nsb'.indexOf((typeof b)[0]);if(r!=t)return r-t;if(r==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
let T,j;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const KN='IF SUM AVERAGE MIN MAX COUNT VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' ');
const P=s=>{
T=[...s.matchAll(K)];
j=0;
const e=()=>{throw 0},k=v=>T[j]?.[5]===v;
const r=()=>{
let t=T[j++];
if(!t)e();
if(t[5]=='-')return['~',r()];
if(t[5]=='+')return r();
if(t[1]!==undefined)return+t[1];
if(t[2]!==undefined)return t[2].slice(1,-1).replaceAll('""','"');
if(t[3]!==undefined){let s=t[3].replaceAll('$',''),p=s.split(':');if(p.length==1)return['r',s];let A=at(p[0]),B=at(p[1]),a=Math.min(A[0],B[0]),b=Math.min(A[1],B[1]),c=Math.max(A[0],B[0]),d=Math.max(A[1],B[1]),g=[];for(let y=b;y<=d;y++)for(let q=a;q<=c;q++)g.push(String.fromCharCode(64+q)+y);return['R',g,c-a+1,d-b+1]}
if(t[4]!==undefined){let w=t[4].toUpperCase();if(k('(')){j++;let A=[];if(!k(')'))do{A.push(z(0))}while(k(',')&&j++);if(!k(')'))e();j++;return KN.includes(w)?['F',w,A]:{e:'#NAME?'}}return w=='TRUE'||w=='FALSE'?w=='TRUE':{e:'#NAME?'}}
if(t[5]=='('){let a=z(0);if(!k(')'))e();j++;return a}
e()};
const O=[['=','<>','<','>','<=','>='],'&','+-','*/','^'];
const z=p=>{let a=p>4?r():z(p+1);if(p>4)while(k('%')){j++;a=['%',a]}else while(T[j]?.[5]&&O[p].includes(T[j][5]))a=[T[j++][5],a,z(p+1)];return a};
let x=z(0);
if(j<T.length)e();
return x};
const D=a=>Array.isArray(a)&&(a[0]=='r'?[[a[1]],1,1]:a[0]=='R'?[a[1],a[2],a[3]]:null);
const U=(w,s,t)=>{let f=-1,i=-1;for(let c of s){i++;if(c===null||c&&c.e||typeof c!=typeof w)continue;let q=C(c,w);if(t==0){if(q==0)return i}else{if(t==1?q>0:q<0)break;f=i}}return f};
let L,H;
const W=r=>{let v=H.get(r);if(v===undefined)return L.get(r)??null;if(Array.isArray(v)){try{v=X(v)}catch(e){v={e:typeof e=='string'?e:V}}if(v===null)v=0;H.set(r,v)}return v};const Y=r=>{let v=W(r);if(v&&v.e)throw v.e;return v};
const X=n=>{
if(typeof n!='object'||n===null)return n;
if(n.e)throw n.e;
let t=n[0];
if(t=='r')return Y(n[1]);
if(t=='R')E(V);
if(t=='~'||t=='%'){let a=N(X(n[1]));return t=='~'?-a:a/100}
if(t=='F'){let v=F(n[1],n[2]);if(v&&v.e)throw v.e;return v}
let a=X(n[1]),b=X(n[2]);
if(t=='&')return S(a)+S(b)
if('+-*/^'.indexOf(t)<0){let c=C(a,b);return t=='='?c==0:t=='<>'?c!=0:t=='<'?c<0:t=='>'?c>0:t=='<='?c<=0:c>=0}
let s=N(a);
let u=N(b);
let z=t=='+'?s+u:t=='-'?s-u:t=='*'?s*u:t=='/'?u===0?E('#DIV/0!'):s/u:s===0&&u===0?E('#NUM!'):s===0&&u<0?E('#DIV/0!'):Math.pow(s,u);
return isNaN(z)?E('#NUM!'):isFinite(z)?z:E('#NUM!')};
const Q=(n,s)=>{
if(!Array.isArray(n))return;
let t=n[0];
if(t=='r'){s.add(n[1]);return}
if(t=='R'){for(let q of n[1])s.add(q);return}
if(t=='F'){for(let a of n[2])Q(a,s);return}
for(let k=1;k<n.length;k++)Q(n[k],s)};
const it=(A,cb,G)=>{for(let a of A){let d=D(a);if(d){for(let q of d[0]){let z=cb(G(q),1);if(z!==undefined)return z}}else{let z=cb(X(a));if(z!==undefined)return z}}};
const F=(f,A)=>{
let n=A.length;
const v=i=>X(A[i]),g=i=>Math.trunc(N(v(i)));
if(f=='IF'){
let c=n<2||n>3?E(V):B(v(0));return c?v(1):n>2?v(2):false}
if('SUM AVERAGE MIN MAX COUNT'.includes(f)){
let s=[],k=0,e=it(A,(w,r)=>{
if(w&&w.e){if(f!='COUNT')return w}
else if(typeof w=='number'){s.push(w);k++}
else if(!r){if(f=='COUNT'){if(typeof w=='boolean')k++;else if(typeof w=='string'){try{if(typeof N(w)=='number')k++}catch(e){}}}else s.push(N(w))}},W);
if(e)return e;
if(f=='COUNT')return k;
if(f=='MIN'||f=='MAX')return s.length?Math[f=='MIN'?'min':'max'](...s):0;
let t=s.reduce((a,b)=>a+b,0);
if(!isFinite(t))E('#NUM!');
if(f=='SUM')return t;
return s.length?t/s.length:E('#DIV/0!')}
if(f=='CONCAT'){
let s='';it(A,w=>{s+=S(w)},Y);return s}
if(f=='VLOOKUP'){
if(n<3||n>4)E(V);
let w=v(0);if(w===null)E('#N/A');
let d=D(A[1]);if(!d)E(V);
let c=g(2);
let p=n>3?B(v(3)):true;
let s=d[0].filter((_,i)=>i%d[1]==0).map(W),q=U(w,s,p?1:0);
return c<1?E(V):c>d[1]?E('#REF!'):q<0?E('#N/A'):W(d[0][q*d[1]+c-1])}
if(f=='INDEX'){
if(n<2||n>3)E(V);
let d=D(A[0]);if(!d)E(V);
let r=g(1);
let c=n>2?g(2):1;
if(n<3&&d[2]==1&&d[1]>1){c=r;r=1}
if(r<1||c<1)E(V);
return r>d[2]||c>d[1]?E('#REF!'):W(d[0][(r-1)*d[1]+c-1])}
if(f=='MATCH'){
if(n<2||n>3)E(V);
let w=v(0);if(w===null)E('#N/A');
let d=D(A[1]);if(!d)E(V);
let t=n>2?g(2):1;
t=Math.sign(t);
if(d[2]>1&&d[1]>1)return E('#N/A');
let q=U(w,d[0].map(W),t);
return q<0?E('#N/A'):q+1}
if(f=='LEFT'||f=='RIGHT'){
if(n<1||n>2)E(V);
let s=S(v(0)),k=n>1?g(1):1;
if(k<0)E(V);
return f=='LEFT'?s.slice(0,k):s.slice(-k||s.length)}
if(f=='LEN'){
let s=n!=1?E(V):S(v(0));return s.length}
if(f=='DATE'){
if(n!=3)E(V);
let p=[0,1,2].map(g);
if(p[0]<1900||p[0]>9999)E('#NUM!');
let s=Math.round((Date.UTC(p[0],p[1]-1,p[2])-Date.UTC(1899,11,30))/864e5);s=s<=60?s-1:s;
return s<61||s>2958465?E('#NUM!'):s}
let s=n!=1?E(V):N(v(0));s=Math.floor(s);
if(s<61||s>2958465)E('#NUM!');
let d=new Date(Date.UTC(1899,11,30)+s*864e5);
return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()};
for(let id of f.readdirSync(I)){
L=new Map();H=new Map();
for(let ln of f.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!ln)continue;
let[r,c]=ln.split('\t');
if(c[0]=='='){try{H.set(r,P(c.slice(1)))}catch(e){H.set(r,{e:V})}}
else L.set(r,c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c)}
let d=new Map();
for(let x of H.keys()){let s=new Set();Q(H.get(x),s);d.set(x,s)}
for(let x of H.keys()){let s=[...d.get(x)],n=new Set(s);while(s.length){let q=s.pop();if(q==x){H.set(x,{e:'#CIRC!'});break}for(let z of d.get(q)||[])if(!n.has(z)){n.add(z);s.push(z)}}}
let u='';
for(let r of H.keys()){let v;try{v=W(r)}catch(e){v={e:V}}u+=r+'\t'+(v.e||(typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v)))+'\n'}
f.mkdirSync(O+'/'+id,{recursive:true});
f.writeFileSync(O+'/'+id+'/values.txt',u)}
