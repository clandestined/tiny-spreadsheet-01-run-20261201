import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const _0={e:'#VALUE!'},_1={e:'#DIV/0!'},_2={e:'#REF!'},_3={e:'#NAME?'},_4={e:'#N/A'},_5={e:'#NUM!'},_6={e:'#CIRC!'};
const e=v=>v?.e,T1='TRUE',F1='FALSE';
const N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function W(x){x+='';const c=new Map,d=[];
const V=(a,b)=>{const h=c.get(b*32+a);if(!h)return null;if(!h.f||h.v!==undefined)return h.v;if(h.s)return _6;h.s=1;const w=[S,I,K,Y];S=h.x;I=0;nx();const v=C();[S,I,K,Y]=w;h.s=0;return h.v=R(v)??0};
const R=x=>Array.isArray(x)?x[0]==x[2]&&x[1]==x[3]?V(x[0],x[1]):_0:x;
const n=v=>(v=R(v),typeof v=='number'?v:v==null||typeof v=='boolean'?+v:e(v)?v:(m=>m?+m[1]/(m[2]?100:1):_0)(N.exec(v)));
const u=v=>(v=R(v),typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?T1:F1):+v.toPrecision(15)+'');
const y=v=>(v=R(v),typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?!!v:(q=>q==T1||q==F1?q==T1:_0)(v.toUpperCase()));
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const o=(a,b)=>{a=R(a);b=R(b);a??=[0,'',false][k(b)];b??=[0,'',false][k(a)];const x=k(a),z=k(b);return x-z||(x==1?(a=a.toLowerCase(),b=b.toLowerCase(),0):0)||(a>b)-(a<b)};
const F=x=>isFinite(x)?x:_5,g=(a,l,h)=>a.length>=l&&a.length<=h,m1=Math.min,m2=Math.max;
const A=s=>[s.charCodeAt()-64,+s.slice(1)];
const T=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let a=q[0];a<=q[2];a++)o.push(V(a,r));return o};
const Z=(v,l,t)=>{let p=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x==null||e(x)||k(x)-k(v))continue;const q=o(x,v);if(t==0){if(q==0)return i}else if(t==1?q<=0:q>=0)p=i;else break}return p};
const J=v=>{v=n(v);return e(v)?v:v-v%1};
const J2=(a,l,h)=>{if(!g(a,l,h))return _0;let v=R(a[0]);if(e(v))return v;if(v==null)return _4;const q=a[1];return Array.isArray(q)?[v,q]:_0};
const Q2=(a,r)=>{let o=[],f;for(const x of a){for(const v of Array.isArray(x)?T(x):[n(x)]){if(e(v)){if(v==_6)return v;f??=v}else v===+v&&o.push(v)}}return f||r(o)},S2=x=>x.reduce((s,v)=>s+v,0);
const $=(a,l)=>{if(!g(a,1,2))return _0;const s=u(a[0]);if(e(s))return s;const q=J(a.length>1?a[1]:1);if(e(q))return q;if(q<0)return _0;return l?s.slice(0,q):q?s.slice(-q):''};
const D2=(a,j)=>{if(!g(a,1,1))return _0;let v=n(a[0]);if(e(v))return v;v-=v%1;if(v<61||v>2958465)return _5;return+new Date((v-25569)*864e5).toISOString().slice(0,10).split('-')[j]};
const H={SUM:a=>Q2(a,x=>F(S2(x))),AVERAGE:a=>Q2(a,x=>x.length?F(S2(x)/x.length):_1),MIN:a=>Q2(a,x=>x.length?m1(...x):0),MAX:a=>Q2(a,x=>x.length?m2(...x):0),COUNT:a=>{let s=0;for(const x of a){if(Array.isArray(x))for(const v of T(x))s+=v===+v;else s+=x!==null&&!e(n(x))}return s},IF:a=>{if(!g(a,2,3))return _0;const v=y(a[0]);return e(v)?v:v?a[1]:a.length>2?a[2]:false},VLOOKUP:a=>{const r=J2(a,3,4);if(e(r))return r;const[v,q]=r;const m=a.length>3?y(a[3]):true;if(e(m))return m;const k=Z(v,T([q[0],q[1],q[0],q[3]]),m?1:0);if(k<0)return _4;const c=J(a[2]);if(e(c))return c;if(c<1)return _0;if(c>q[2]-q[0]+1)return _2;return V(q[0]+c-1,q[1]+k)},INDEX:a=>{if(!g(a,2,3))return _0;const q=a[0];if(!Array.isArray(q))return _0;let r=J(a[1]);if(e(r))return r;let s=1;if(a.length>2){s=J(a[2]);if(e(s))return s}else if(q[1]==q[3]&&q[2]>q[0]){s=r;r=1}if(r<1||s<1)return _0;if(r>q[3]-q[1]+1||s>q[2]-q[0]+1)return _2;return V(q[0]+s-1,q[1]+r-1)},MATCH:a=>{const r=J2(a,2,3);if(e(r))return r;const[v,q]=r;let s=1;if(a.length>2){s=J(a[2]);if(e(s))return s;s=(s>0)-(s<0)}if(q[3]-q[1]&&q[2]-q[0])return _4;const k=Z(v,T(q),s);return k<0?_4:k+1},CONCAT:a=>{let s='';for(const x of a){for(const v of Array.isArray(x)?T(x):[x]){const t=u(v);if(e(t))return t;s+=t}}return s},LEFT:a=>$(a,1),RIGHT:a=>$(a,0),LEN:a=>{if(!g(a,1,1))return _0;const v=u(a[0]);return e(v)?v:v.length},DATE:a=>{if(!g(a,3,3))return _0;const[y,m,d]=a.map(J);for(const v of[y,m,d])if(e(v))return v;if(y<1900||y>9999)return _5;const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)return _5;return s},YEAR:a=>D2(a,0),MONTH:a=>D2(a,1),DAY:a=>D2(a,2)};
let S,I,K,Y;
const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function nx(){X.lastIndex=I;const m=X.exec(S);if(!m){K=0;return}I=X.lastIndex;K=m.findIndex((v,j)=>j&&v);Y=K==1?+m[1]:K==2?m[2].slice(1,-1).replaceAll('""','"'):K==4?m[4].toUpperCase():m[K]}
const G=s=>{const p=s.replaceAll('$','').split(':'),a=A(p[0]),b=A(p[1]||p[0]);return[m1(a[0],b[0]),m1(a[1],b[1]),m2(a[0],b[0]),m2(a[1],b[1])]};
function B(p,a,b){a=R(a);b=R(b);if(p=='&'){const s=u(a),v=u(b);return e(s)?s:e(v)?v:s+v}if(!'+-*/^'.includes(p)){if(e(a))return a;if(e(b))return b;const q=o(a,b);return({'=':q==0,'<>':q!=0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0})[p]}const m=n(a),q=n(b);if(e(m))return m;if(e(q))return q;const r={'+':m+q,'-':m-q,'*':m*q,'/':q==0?_1:m/q,'^':m==0?(q==0?_5:q<0?_1:0):m**q}[p];return r.e?r:F(r)}
function Q(){if(K<4){const v=K==3?G(Y):Y;nx();return v}if(K==4){const s=Y;nx();if(K==5&&Y=='('){nx();const a=[];while(K!=5||Y!=')'){a.push(C());if(Y==',')nx()}nx();return H[s]?H[s](a):_3}return s==T1||s==F1?s==T1:_3}if(K==5&&Y=='('){nx();const v=C();nx();return v}return _3}
function U(){let a,x;if(K==5&&'+-'.includes(Y)){const p=Y;nx();a=U();return p=='+'?a:(x=n(a),e(x)?x:-x||0)}a=Q();while(K==5&&Y=='%'){nx();a=(x=n(a),e(x)?x:x/100)}return a}
const L=(o,p)=>()=>{let a=p();while(K==5&&o.includes(Y)){const q=Y;nx();a=B(q,a,p())}return a};
const P=L('^',U),M=L('*/',P),E=L('+-',M),D=L('&',E),C=L('=<><><=>=',D);
const j=v=>v?.e??(typeof v=='boolean'?(v?T1:F1):typeof v=='string'?JSON.stringify(v):''+v);
for(const l of x.split('\n'))if(l){const[r,s]=l.split('\t'),[a,b]=A(r),h={c:a,r:b,ref:r,f:s[0]=='='};if(h.f){h.x=s.slice(1);d.push(h)}else h.v=s[0]=="'"?s.slice(1):s==T1?true:s==F1?false:/^-?[\d.]+$/.test(s)?+s:s;c.set(b*32+a,h)}
return d.map(h=>h.ref+'\t'+j(V(h.c,h.r))+'\n').join('')}
fs.readdirSync(I).map(i=>(fs.mkdirSync(O+'/'+i,{recursive:true}),fs.writeFileSync(O+'/'+i+'/values.txt',W(fs.readFileSync(I+'/'+i+'/workbook.txt')))))
