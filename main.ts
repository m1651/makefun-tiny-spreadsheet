import{readFileSync as F,readdirSync as J,mkdirSync as H,writeFileSync as S}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:U='/output'}=process.env
let C='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '),E=n=>({e:C[n]}),e=v=>v?.e,G=x=>x-x?E(5):x,Q=Math.floor,m,z
let N=v=>typeof v!='string'?e(v)?v:+v:(m=/^\s*([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?+m[1]/(m[3]=='%'?100:1):E(1)
let T=v=>v==null?'':typeof v=='string'?v:e(v)?v:v===true?'TRUE':v===false?'FALSE':''+ +v.toPrecision(15)
let B=v=>e(v)?v:typeof v=='number'?v!==0:typeof v=='string'?(v=v.toLowerCase())=='true'?true:v=='false'?false:E(1):v===true
let K=v=>v==null?-1:typeof v=='number'?0:typeof v=='string'?1:2
let O=(a,b)=>{a??=[0,'',false][K(b)];b??=[0,'',false][K(a)];let x=K(a)-K(b);return x?x<0?-1:1:K(a)==1?(a=a.toLowerCase(),b=b.toLowerCase(),(a>b)-(a<b)):Math.sign(a-b)}
let Y=s=>{let T=[];for(let w of s.match(/\d+\.?\d*|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?|[A-Za-z_][\w.]*|<>|<=|>=|[-+*/^&=<>%(),]/g)||[]){if(+w[0]==w[0])T.push(['n',+w]);else if(w[0]=='"')T.push(['s',w.slice(1,-1).replace(/""/g,'"')]);else{let q=w.replaceAll('$','');if(/^[A-Z]\d/.test(q)){let p=q.split(':').map(z=>[z.charCodeAt(0)&31,+z.slice(1)]),a=p[0],b=p[1]||a;T.push(['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])])}else if(w[0]>='A'&&w[0]!='^')T.push(['w',w.toUpperCase()]);else T.push(['o',w])}}return T}
let P=s=>{let t=Y(s),p=0,j=v=>t[p]?.[0]=='o'&&t[p][1]==v,L=['<><=>=','&','+-','*/','^'];
let m=()=>{let w=t[p++];if(!w)throw 0;if(w[0]<'o'||w[0]=='s')return w[0]=='g'?w:['l',w[1]];if(w[0]=='o'){let z=k(0);return p++,z}if(w[1]=='TRUE'||w[1]=='FALSE')return['l',w[1]=='TRUE'];if(j('(')){p++;let a=[];for(;!j(')');j(',')&&p++)a.push(k(0));p++;return['f',w[1],a]}return['m',w[1]]}
let u=()=>j('-')||j('+')?['u',t[p++][1],u()]:m()
let c=()=>{let a=u();for(;j('%');p++)a=['p',0,a];return a}
let k=i=>{let a=i>4?c():k(i+1);while(L[i]?.includes(t[p]?.[1])){let o=t[p++][1];a=['b',o,a,k(i+1)]}return a}
return[k(0),t]}
let V=s=>s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s
let Z=t=>{let a=[],o=[];for(let l of t.split('\n')){if(!l)continue;let[r,s]=l.split('\t'),c=r.charCodeAt(0)&31,n=+r.slice(1),d={c,r:n,t:r,f:s[0]=='='&&P(s.slice(1)),w:V(s)};a[n*32+c]=d;o.push(d)}
let F=o.filter(x=>x.f);
let v=(c,r)=>{let x=a[r*32+c];if(!x||!x.f)return x?x.w:null;if(x.z)return E(6);return x.v??(x.v=X(x.f[0])??0)}
let r=z=>z[0]=='g'?z:null;
let L=q=>{let o=[];for(let s=q[2];s<=q[4];s++)for(let c=q[1];c<=q[3];c++)o.push(v(c,s));return o}
let l=(u,L,t)=>{let f=-1,q=K(u);for(let k=0;k<L.length;k++){let x=L[k];if(e(x)||K(x)!=q)continue;let o=O(x,u);if(!t){if(!o)return k}else if(o*t<=0)f=k;else break}return f}
let w2=(A,k)=>{for(let a of A){let q=r(a);for(let u of q?L(q):[X(a)])if(e(z=k(u,!q)))return z}}
let W=k=>e(k)?k:Math.trunc(k);
let f=(k,A)=>{let n=A.length,g=i=>W(N(X(A[i]))),R=i=>r(A[i])||E(1),q={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,DATE:33,LEFT:12,RIGHT:12,LEN:11,YEAR:11,MONTH:11,DAY:11}[k];if(q&&(n<(q/10|0)||n>q%10))return E(1);switch(k){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{let x=[],s=0;if(e(w2(A,(u,w)=>{let v=w?N(u):u;if(e(v))return v;if(typeof v=='number')x.push(v),s+=v})))return z;return k=='SUM'?G(s):k=='AVERAGE'?x.length?G(s/x.length):E(0):x.length?Math[k=='MIN'?'min':'max'](...x):0}
case'COUNT':{let c=0;w2(A,(u,w)=>{if(typeof u=='number'||w&&u!=null&&!e(N(u)))c++});return c}
case'IF':{let c=B(X(A[0]));if(e(c))return c;return c?X(A[1]):n==3?X(A[2]):false}
case'VLOOKUP':{let u=X(A[0]);if(e(u))return u;if(u==null)return E(4);let q=R(1);if(e(q))return q;let c=g(2),p=n==4?B(X(A[3])):true;if(e(c))return c;if(e(p))return p;return c<1?E(1):c>q[3]-q[1]+1?E(2):(z=l(u,L((q[3]=q[1],q)),p?1:0))<0?E(4):v(q[1]+c-1,q[2]+z)}
case'INDEX':{let q=R(0);if(e(q))return q;let s=g(1);if(e(s))return s;let c=1;if(n==3){c=g(2);if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=s;s=1}return s<1||c<1?E(1):s>q[4]-q[2]+1||c>q[3]-q[1]+1?E(2):v(q[1]+c-1,q[2]+s-1)}
case'MATCH':{let u=X(A[0]);if(e(u))return u;if(u==null)return E(4);let q=R(1);if(e(q))return q;let t=1;if(n==3){t=g(2);if(e(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return E(4);return(z=l(u,L(q),t))<0?E(4):z+1}
case'CONCAT':{let s='';if(e(w2(A,u=>{let t=T(u);return e(t)?t:s+=t})))return z;return s}
case'LEFT':case'RIGHT':{let t=T(X(A[0]));if(e(t))return t;let c=n==2?g(1):1;if(e(c))return c;return c<0?E(1):k=='LEFT'?t.slice(0,c):c?t.slice(-c):''}
case'LEN':{let t=T(X(A[0]));return e(t)?t:t.length}
case'DATE':{let y=g(0),m=g(1),j=g(2);if(e(y)||e(m)||e(j))return e(y)?y:e(m)?m:j;if(y<1900||y>9999)return E(5);let o=y*12+(m-1),s=Q(o/12),t=new Date(0).setUTCFullYear(s,o-s*12,j)/864e5+25569;return t>=61&&t<=2958465?t:E(5)}
case'YEAR':case'MONTH':case'DAY':{let n=N(X(A[0]));if(e(n))return n;n=Q(n);if(n<61||n>2958465)return E(5);let t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]['YMD'.indexOf(k[0])]}
default:return E(3)}}
let X=n=>{let k=n[0];if(k=='l')return n[1];if(k=='g')return n[1]==n[3]&&n[2]==n[4]?v(n[1],n[2]):E(1);if(k=='m')return E(3);if(k=='u'||k=='p'){let a=X(n[2]);if(k=='u'&&n[1]=='+')return a;let z=N(a);return e(z)?z:k=='p'?z/100:-z||0}if(k=='f')return f(n[1],n[2]);let o=n[1],a=X(n[2]),b=X(n[3]);if(o=='&'){let s=T(a),t;if(e(s))return s;return e(t=T(b))?t:s+t}if(o>'/'&&o!='^'){if(e(a))return a;if(e(b))return b;let r=O(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}let x=N(a),z=N(b);if(e(x))return x;if(e(z))return z;if(o=='/')return z==0?E(0):G(x/z);if(o=='^'){if(!x)return z?z<0?E(0):0:E(5);return G(x**z)}return G(o=='+'?x+z:o=='-'?x-z:x*z)}
F.forEach(x=>{let s=new Set();for(let n of x.f[1])if(n[0]=='g')for(let k of F)if(!(k.c<n[1]||k.c>n[3]||k.r<n[2]||k.r>n[4]))s.add(k);x.d=s});
F.forEach(x=>{let s=new Set([x]),t=[...x.d];while(t.length){let k=t.pop();if(k==x){x.z=1;break}s.has(k)||(s.add(k),t.push(...k.d))}});
let s='';F.forEach(x=>{let u=v(x.c,x.r);s+=`${x.t}\t${e(u)?u.e:u===true?'TRUE':u===false?'FALSE':typeof u=='string'?`"${u}"`:u||0}\n`});return s}
J(I).sort().map(id=>{let o=U+'/'+id;H(o,{recursive:true});S(o+'/values.txt',Z(F(I+'/'+id+'/workbook.txt','utf8')))});
