import fs from'node:fs'
let{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OUT='/output'}=process.env
let e=c=>({e:c}),X=v=>v?.e!=undefined,A='#VALUE!',D='#NUM!',G='#DIV/0!',H='#N/A',J='#REF!',L='#NAME?',M='#CIRC!',P=v=>typeof v=='number',Q=v=>typeof v=='string',U=v=>typeof v=='boolean'
let N=v=>{
if(v==null)return 0
if(P(v))return v
if(U(v))return v?1:0
if(X(v))return v
if(Q(v)){
let t=v.trim()
if(!/^[+-]?(\d+\.\d+|\d+|\.\d+)([eE][+-]?\d+)?%?$/.test(t))return e(A)
let p=t.endsWith('%'),n=+(p?t.slice(0,-1):t)
return p?n/100:n
}
}
let T=v=>{
if(v==null)return ''
if(Q(v))return v
if(U(v))return v?'TRUE':'FALSE'
if(P(v))return ''+ +v.toPrecision(15)
if(X(v))return v
}
let B=v=>{
if(v==null)return false
if(U(v))return v
if(P(v))return v!=0
if(X(v))return v
if(Q(v)){
let t=v.toLowerCase()
return t=='true'?true:t=='false'?false:e(A)
}
}
let Y=v=>v==null?null:P(v)?0:Q(v)?1:2
function K(a,b){
if(X(a))return a
if(X(b))return b
let x=Y(a),y=Y(b)
if(x==null&&y==null)return 0
if(x==null){a=[0,'',false][y];x=y}
if(y==null){b=[0,'',false][x];y=x}
if(x!=y)return x<y?-1:1
if(x==1)a=a.toLowerCase(),b=b.toLowerCase()
return a<b?-1:a>b?1:0
}
let S='',I=0
function sk(){while(S[I]==' ')I++}
let pr=d=>{
let l=d<5?pr(d+1):pP()
if(d==5)return l
for(;;){
sk()
let o=''
for(let q of[['<=','>=','<>','=','<','>'],['&'],['+','-'],['*','/'],['^']][d])if(S.startsWith(q,I)){o=q;break}
if(!o)return l
I+=o.length
l=['o',o,l,pr(d+1)]
}
}
function pP(){
let l=pS()
for(;;){sk();if(S[I]=='%'){I++;l=['p',l]}else return l}
}
function pS(){
sk()
if(S[I]=='-'||S[I]=='+'){let u=S[I++];return['u',u,pS()]}
return pR()
}
function pR(){
sk()
let c=S[I]
if(c=='"'){let m=/^"((?:""|[^"])*)"/.exec(S.slice(I));I+=m[0].length;return['s',m[1].replace(/""/g,'"')]}
if(c>='0'&&c<='9'){let m=/^\d+(\.\d+)?/.exec(S.slice(I));I+=m[0].length;return['n',+m[0]]}
if(c=='('){I++;let x=pr(0);sk();if(S[I]==')')I++;return x}
let m=/^\$?([A-Za-z]+)\$?(\d*)/.exec(S.slice(I))
if(!m)return['e',L]
let w=m[1].toUpperCase(),dg=m[2]
let j=I+m[0].length
while(S[j]==' ')j++
if(S[j]=='('&&!dg){
I=j+1
let a=[]
sk()
if(S[I]!=')'){for(;;){a.push(pr(0));sk();if(S[I]!=',')break;I++}}
sk();if(S[I]==')')I++
return['f',w,...a]
}
if(dg&&m[1].length==1){
I=j
let rf=[w.charCodeAt(0)-65,+dg]
sk()
if(S[I]==':'){
I++;sk()
let m2=/^\$?([A-Za-z])\$?(\d+)/.exec(S.slice(I))
if(m2){I+=m2[0].length;return['g',rf[0],rf[1],m2[1].toUpperCase().charCodeAt(0)-65,+m2[2]]}
}
return['r',rf[0],rf[1]]
}
I=j
if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE']
return['e',L]
}
let cells={},memo={}
function C(c,r){
let k=c+','+r,cl=cells[k]
if(!cl)return null
if('v' in cl)return cl.v
if(k in memo)return memo[k]
if(cl.b)return e(M)
cl.b=1
let v=V(cl.f)
delete cl.b
return memo[k]=v
}
function R(n){
if(n[0]=='r')return[n[1],n[2],n[1],n[2]]
if(n[0]=='g'){let a=n[1],b=n[2],c=n[3],d=n[4];return[a<c?a:c,b<d?b:d,a>c?a:c,b>d?b:d]}
return null
}
function O(o,l,r){
if(o=='&'){
let a=T(l);if(X(a))return a
let b=T(r);if(X(b))return b
return a+b
}
if('<=>'.includes(o[0])){
let c=K(l,r)
return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]
}
let a=N(l);if(X(a))return a
let b=N(r);if(X(b))return b
let x
if(o=='^'){
if(!a&&!b)return e(D)
if(!a&&b<0)return e(G)
x=a**b
if(x!=x)return e(D)
}
else if(o=='/'){if(!b)return e(G);x=a/b}
else x=o=='+'?a+b:o=='-'?a-b:a*b
return isFinite(x)?x:e(D)
}
let NV=n=>{let v=V(n);if(X(v))return v;return N(v)}
let V=n=>{
let t=n[0]
if('nsb'.includes(t))return n[1]
if(t=='e')return e(n[1])
if(t=='r')return C(n[1],n[2])
if(t=='g')return e(A)
if(t=='p'){let x=NV(n[1]);return X(x)?x:x/100}
if(t=='u'){let x=NV(n[2]);return X(x)?x:n[1]=='-'?(-x||0):x}
if(t=='o'){let l=V(n[2]);if(X(l))return l;let r=V(n[3]);if(X(r))return r;return O(n[1],l,r)}
return F(n[1],n.slice(2))
}
function W(a,f){
for(let n of a){
let t=R(n)
if(t)for(let r=t[1];r<=t[3];r++)for(let c=t[0];c<=t[2];c++){let z=f(C(c,r),1);if(z!=undefined)return z}
else{let z=f(V(n),0);if(z!=undefined)return z}
}
}
function agg(f,a){
let vs=[]
let r=W(a,(v,g)=>{
if(X(v))return v
if(g){if(P(v))vs.push(v)}
else{let t=N(v);if(X(t))return t;vs.push(t)}
})
if(r!=undefined)return r
if(f=='SUM'||f=='AVERAGE'){
let s=0
for(let v of vs)s+=v
if(!isFinite(s))return e(D)
if(f=='SUM')return s
if(!vs.length)return e(G)
return s/vs.length
}
let m=f=='MIN'?1/0:-1/0
for(let v of vs)if(f=='MIN'?v<m:v>m)m=v
return vs.length?m:0
}
function cnt(a){
let n=0
W(a,(v,g)=>{
if(X(v))return
if(g){if(P(v))n++}
else if(v!=null&&(Y(v)!=1||!X(N(v))))n++
})
return n
}
function cnc(a){
let s=''
let r=W(a,(v,g)=>{
if(X(v))return v
let t=T(v);if(X(t))return t
s+=t
})
return r==undefined?s:r
}
let AN=x=>{let n=NV(x);return X(n)?n:n|0}
function LK(L,v,ty){
let t2=Y(v)
let last=null
for(let i=0;i<L.length;i++){
let x=L[i]
if(x==null||X(x))continue
if(Y(x)!=t2)continue
let c=K(x,v)
if(ty==0){if(c==0)return i+1}
else{if(ty>0?c>0:c<0)break;last=i+1}
}
return last
}
function F(f,a){
let l=a.length
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(f)){if(!l)return e(A);return agg(f,a)}
if(f=='COUNT'||f=='CONCAT'){if(!l)return e(A);return f=='COUNT'?cnt(a):cnc(a)}
if(f=='IF'){
if(l<2||l>3)return e(A)
let c=V(a[0]);if(X(c))return c
let b=B(c);if(X(b))return b
return b?V(a[1]):l>2?V(a[2]):false
}
if(f=='LEFT'||f=='RIGHT'||f=='LEN'){
if(l<1||l>2||(f=='LEN'&&l!=1))return e(A)
let s=V(a[0]);if(X(s))return s
let t=T(s);if(X(t))return t
if(f=='LEN')return t.length
let n=1
if(l>1){n=AN(a[1]);if(X(n))return n}
if(n<0)return e(A)
return f=='LEFT'?t.slice(0,n):n?t.slice(-n):''
}
if(f=='DATE'||f=='YEAR'||f=='MONTH'||f=='DAY'){
if(f=='DATE'){
if(l!=3)return e(A)
let y=AN(a[0]),m=AN(a[1]),d=AN(a[2])
if(X(y))return y
if(X(m))return m
if(X(d))return d
if(y<1900||y>9999)return e(D)
let s=(Date.UTC(y,m-1,d)/864e5|0)+25569
return s<61||s>2958465?e(D):s
}
if(l!=1)return e(A)
let s=AN(a[0]);if(X(s))return s
if(s<61||s>2958465)return e(D)
let d=new Date((s-25569)*864e5)
return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()
}
if(f=='VLOOKUP'||f=='MATCH'){
if(f=='VLOOKUP'?(l<3||l>4):(l<2||l>3))return e(A)
let v=V(a[0]);if(X(v))return v
if(v==null)return e(H)
let t=R(a[1]);if(!t)return e(A)
if(f=='MATCH'){
let ty=l>2?AN(a[2]):1;if(X(ty))return ty
if(t[3]>t[1]&&t[2]>t[0])return e(H)
let list=[]
W([a[1]],v=>{list.push(v)})
let p=LK(list,v,ty)
return p==null?e(H):p
}
let ci=AN(a[2]);if(X(ci))return ci
let ap=true
if(l>3){let z=V(a[3]);if(X(z))return z;ap=B(z);if(X(ap))return ap}
if(ci<1)return e(A)
if(ci>t[2]-t[0]+1)return e(J)
let col=[]
for(let r=t[1];r<=t[3];r++)col.push(C(t[0],r))
let p=LK(col,v,ap)
return p==null?e(H):C(t[0]+ci-1,t[1]+p-1)
}
if(f=='INDEX'){
if(l<2||l>3)return e(A)
let t=R(a[0]);if(!t)return e(A)
let rows=t[3]-t[1]+1,cols=t[2]-t[0]+1
let rr=AN(a[1]);if(X(rr))return rr
let cc=1
if(l==3){cc=AN(a[2]);if(X(cc))return cc}
else if(rows==1&&cols>1){cc=rr;rr=1}
if(rr<1||cc<1)return e(A)
if(rr>rows||cc>cols)return e(J)
return C(t[0]+cc-1,t[1]+rr-1)
}
return e(L)
}
for(let i=1;i<11;i++){
let id='i'+('00'+i).slice(-3),I2=IN+'/'+id,O2=OUT+'/'+id
let wb=fs.readFileSync(I2+'/workbook.txt','utf8')
cells={};memo={}
let fl=[]
for(let line of wb.split('\n')){
if(!line)continue
let c=line.charCodeAt(0)-65
let j=1
while(/\d/.test(line[j]))j++
let r=+line.slice(1,j),ct=line.slice(j+1),k=c+','+r
if(ct[0]=='='){
S=ct.slice(1);I=0
cells[k]={f:pr(0)}
fl.push([c,r])
}else cells[k]={v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}
}
let out=[]
for(let[c,r]of fl){
let v=C(c,r)
out.push(String.fromCharCode(65+c)+r+'\t'+(v==null?'0':P(v)?(isFinite(v)?''+v:D):Q(v)?JSON.stringify(v):U(v)?(v?'TRUE':'FALSE'):v.e))
}
fs.mkdirSync(O2,{recursive:true})
fs.writeFileSync(O2+'/values.txt',out.join('\n')+'\n')
}
