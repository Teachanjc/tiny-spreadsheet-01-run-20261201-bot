import*as S from"fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const K=c=>({e:c}),J=v=>typeof v=="object"&&v,Z=e=>{throw e};
const[A,B,C,D,F,G,H]=["#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"].map(K);
function tk(s){const P=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;const o=[];while(P.lastIndex<s.length){const m=P.exec(s);if(!m)break;const k=m.slice(1).findIndex(x=>x!==undefined)+1,v=k==1?+m[1]:k==2?m[2].slice(1,-1).replaceAll('""','"'):k==3?m[3].replaceAll("$",""):k==4?m[4].toUpperCase():m[5];o.push([k<3?0:k-2,v])}return o}
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=tk(s);let i=0;const is=v=>t[i]&&t[i][0]==3&&t[i][1]==v;const OP="=<> <= >=,&,+ -,* /,^".split(",");
function e(d){let a;if(d==5){if(is("-")||is("+")){const o=t[i++][1];a=[4,o,e(5)]}else{const x=t[i++];if(!x)Z(0);if(x[0]==0)a=[0,x[1]];else if(x[0]==1){const p=x[1].split(":");const q=rc(p[0]),b=rc(p[1]||p[0]);a=p.length==1?[1,q[0],q[1]]:[2,Math.min(q[0],b[0]),Math.min(q[1],b[1]),Math.max(q[0],b[0]),Math.max(q[1],b[1])]}else if(x[0]==2){if(is("(")){i++;const y=[];do{if(is(")"))break;y.push(e(0))}while(is(",")&&i++);if(!is(")"))Z(0);i++;a=[6,x[1],y]}else if(x[1]=="TRUE"||x[1]=="FALSE")a=[0,x[1]=="TRUE"];else a=[7,x[1]]}else if(x[0]==3&&x[1]=="("){a=e(0);if(!is(")"))Z(0);i++}else Z(0)}while(is("%")){i++;a=[5,a]}return a}a=e(d+1);while(t[i]&&t[i][0]==3&&OP[d].includes(t[i][1])){const o=t[i++][1];a=[3,o,a,e(d+1)]}return a}
const T=e(0);return i<t.length?Z(0):T}
const NTR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function Y(v){if(typeof v=="number")return v;if(v==null)return 0;if(J(v))Z(v);if(typeof v=="boolean")return+v;const m=NTR.exec(v);if(!m)Z(B);return+m[1]/(m[2]?100:1)}
function X(v){if(typeof v=="string")return v;if(v==null)return"";if(J(v))Z(v);if(typeof v=="boolean")return v?"TRUE":"FALSE";return""+ +v.toPrecision(15)}
function L(v){if(typeof v=="boolean")return v;if(J(v))Z(v);if(v==null)return false;if(typeof v=="number")return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??Z(B)}
const Q={number:0,string:1,boolean:2};
const bl=(v,t)=>v==null?(typeof t=="number"?0:typeof t=="string"?"":false):v;
function ord(a,b){a=bl(a,b);b=bl(b,a);const x=Q[typeof a],y=Q[typeof b];if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const f=x=>Number.isFinite(x)?x:Z(G);
const wi=a=>Math.trunc(Y(ev(a)));
const rect=n=>n[0]&&n[0]<3?(n[0]==1?[n[1],n[2],n[1],n[2]]:[n[1],n[2],n[3],n[4]]):null;
function gt(a,l,h,k){if(a.length<l||a.length>h)Z(B);const v=k?ev(a[0]):0;if(k&&v==null)Z(F);const q=rect(a[k]);if(!q)Z(B);return[v,q]}
function cof(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(vl(c,r));return o}
function lk(v,ls,t){let g=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x==null||v==null||J(x)||J(v)||typeof x!=typeof v)continue;const o=ord(x,v),m=t==0?o==0:t==1?o<=0:o>=0;if(m){if(t==0)return k;g=k}else if(t)break}return g}
function nm(a){const o=[];for(const n of a){const q=rect(n);if(q){for(const v of cof(q)){if(J(v))Z(v);if(typeof v=="number")o.push(v)}}else o.push(Y(ev(n)))}return o}
function sd(a,l){if(a.length<1||a.length>2)Z(B);const t=X(ev(a[0])),n=a.length==2?wi(a[1]):1;if(n<0)Z(B);return l?t.slice(0,n):n==0?"":t.slice(-n)}
function pt(a,k){if(a.length!=1)Z(B);const n=Math.floor(Y(ev(a[0])));if(n<61||n>2958465)Z(G);return+new Date((n-25569)*864e5).toISOString().slice(0,10).split("-")[k]}
const FN={
SUM(a){return f(nm(a).reduce((s,v)=>s+v,0))},
AVERAGE(a){const x=nm(a);return x.length?f(x.reduce((s,v)=>s+v,0)/x.length):Z(A)},
MIN(a){const x=nm(a);return x.length?x.reduce((m,v)=>v<m?v:m):0},
MAX(a){const x=nm(a);return x.length?x.reduce((m,v)=>v>m?v:m):0},
COUNT(a){let n=0;for(const x of a){const q=rect(x);if(q){for(const v of cof(q))n+=typeof v=="number";continue}const v=ev(x);n+=typeof v=="number"||typeof v=="boolean"||typeof v=="string"&&NTR.test(v)}return n},
IF(a){if(a.length<2||a.length>3)Z(B);return L(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP(a){const[v,q]=gt(a,3,4,1);const c=wi(a[2]),p=a.length==4?L(ev(a[3])):true;if(c<1)Z(B);if(c>q[2]-q[0]+1)Z(C);const k=lk(v,cof([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)Z(F);return vl(q[0]+c-1,q[1]+k)},
INDEX(a){const[,q]=gt(a,2,3,0);let r=wi(a[1]),c=a.length==3?wi(a[2]):1;if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)Z(B);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)Z(C);return vl(q[0]+c-1,q[1]+r-1)},
MATCH(a){const[v,q]=gt(a,2,3,1);let t=a.length==3?wi(a[2]):1;if(q[1]!=q[3]&&q[0]!=q[2])Z(F);const k=lk(v,cof(q),Math.sign(t));return k<0?Z(F):k+1},
CONCAT(a){let s="";for(const x of a){const q=rect(x);for(const v of q?cof(q):[ev(x)])s+=X(v)}return s},
LEFT(a){return sd(a,1)},
RIGHT(a){return sd(a,0)},
LEN(a){if(a.length!=1)Z(B);return X(ev(a[0])).length},
DATE(a){if(a.length!=3)Z(B);const p=a.map(wi);if(p[0]<1900||p[0]>9999)Z(G);const s=Math.round(Date.UTC(p[0]+400,p[1]-1,p[2])/864e5)-120528;if(s<61||s>2958465)Z(G);return s},
YEAR(a){return pt(a,0)},
MONTH(a){return pt(a,1)},
DAY(a){return pt(a,2)}
};
function ev(n){switch(n[0]){case 0:return n[1];case 1:{const v=vl(n[1],n[2]);return J(v)?Z(v):v}case 2:Z(B);case 7:Z(D);case 4:return n[1]=="+"?ev(n[2]):-Y(ev(n[2]));case 5:return Y(ev(n[1]))/100;case 6:{const g=Object.hasOwn(FN,n[1])?FN[n[1]]:0;if(!g)Z(D);const v=g(n[2]);return J(v)?Z(v):v}case 3:{const o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=="&")return X(a)+X(b);if("=<> <= >=".includes(o)){const r=ord(a,b);return eval("r"+({ "=":"==","<>":"!=" }[o]||o)+"0")}const x=Y(a),y=Y(b);return o=="+"?f(x+y):o=="-"?f(x-y):o=="*"?f(x*y):o=="/"?y==0?Z(A):f(x/y):x==0&&y==0?Z(G):x==0&&y<0?Z(A):f(Math.pow(x,y))}}}
let CL={};
function vl(c,r){const x=CL[r*32+c];if(!x)return null;if(!x[2])return x[4];if(x[5])return x[5]==2?x[4]:H;x[5]=1;try{x[4]=ev(x[3])}catch(e){x[4]=e}if(x[4]==null)x[4]=0;x[5]=2;return x[4]}
const cf=s=>s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+\.?\d*$/.test(s)?+s:s;
const fmt=v=>J(v)?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):""+v;
function evW(text){CL={};const fm=[];for(const ln of text.split("\n")){if(!ln)continue;const[rf,ct]=ln.split("\t"),[c,r]=rc(rf),g=ct[0]=="=",o=[c,r,g,0,0,0,rf];if(g){o[3]=ps(ct.slice(1));fm.push(o)}else o[4]=cf(ct);CL[r*32+c]=o}return fm.map(o=>o[6]+"\t"+fmt(vl(o[0],o[1]))+"\n").join("")}
for(const id of S.readdirSync(I)){S.mkdirSync(O+"/"+id,{recursive:true});S.writeFileSync(O+"/"+id+"/values.txt",evW(S.readFileSync(I+"/"+id+"/workbook.txt","utf8")))}
