import F from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,NA,NM,RF,NQ,DZ,CI]=['#VALUE!','#N/A','#NUM!','#REF!','#NAME?','#DIV/0!','#CIRC!'].map(e=>({e}));
const isE=v=>v?.e!=undefined,U0=-2209161600000;
const TRE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){
const ts=[],rc=[];let m;
while(m=TRE.exec(src))ts.push(m);
let i=0;const op=v=>ts[i]?.[5]==v;
const prim=()=>{
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const[p,q]=t[3].replace(/\$/g,'').split(':').map(at),s=q??p,g=['g',[Math.min(p[0],s[0]),Math.min(p[1],s[1]),Math.max(p[0],s[0]),Math.max(p[1],s[1])],q?0:1];rc.push(g[1]);return g;}
if(t[4]){const w=t[4].toUpperCase();
if(op('(')){const as=[];i++;while(!op(')')){as.push(cmp());if(!op(','))break;i++;}i++;return['f',w,as];}
return['l',w=='TRUE'?true:w=='FALSE'?false:NQ];}
const e=cmp();i++;return e;};
const un=()=>{let a=op('-')||op('+')?['u',ts[i++][5],un()]:prim();while(op('%')){i++;a=['u','%',a];}return a;};
const cmp=['^','*/','+-','&','<>=<='].reduce((nx,os)=>()=>{let a=nx();while(ts[i]&&os.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a;},un);
return[cmp(),rc];}
function sheet(cells){
const M=new Map(),F2=[];
for(const cl of cells){const s=cl.x;cl.f=s[0]=='=';
if(cl.f){[cl.a,cl.rc]=parse(s.slice(1));F2.push(cl);}
else cl.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(cl.r*32+cl.c,cl);}
for(const f of F2){const seen=new Set(),go=g=>g.rc.some(q=>F2.some(h=>h.c>=q[0]&&h.c<=q[2]&&h.r>=q[1]&&h.r<=q[3]&&(h===f||(!seen.has(h)&&seen.add(h)&&go(h)))));if(go(f))f.circ=1;}
const fin=x=>isFinite(x)?x:NM;
function cv(c,r){const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.circ)return CI;if(x.v!=undefined)return x.v;const v=ev(x.a);return x.v=v==null?0:v;}
const NTRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function toNum(v){if(isE(v))return v;if(v===null)return 0;if(v!==''+v)return v===!!v?v?1:0:v;const m=NTRE.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:V;}
function toText(v){if(v==='' + v||isE(v))return v;if(v===null)return'';return v===!!v?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);}
function toBool(v){if(v==='' + v){const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V;}return isE(v)?v:v==null?false:v===+v?v!==0:v;}
const rank=v=>v===+v?0:v==='' + v?1:2;
function order(a,b){
const G=o=>o===+o?0:o==='' + o?'':false;
a??=b===null?0:G(b);
b??=G(a);
if(rank(a)!=rank(b))return rank(a)<rank(b)?-1:1;
if(rank(a)==1){a=a.toLowerCase();b=b.toLowerCase();}
return a<b?-1:a>b?1:0;}
function cellsOf(q,cc){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(cc??q[2]);c++)o.push(cv(c,r));return o;}
function walk(a,f){for(const g of a){const rf=g[0]=='g';for(const v of rf?cellsOf(g[1]):[ev(g)]){const r=f(v,rf);if(r!==undefined)return r;}}}
function lookup(v,list,t){let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x==null||isE(x)||rank(x)!=rank(v))continue;const o=order(x,v);if(t==0){if(o==0)return k;continue;}if(t==1?o>0:o<0)break;f=k;}return f;}
const iw=v=>isE(v)?v:Math.trunc(v),ia=(a,i)=>iw(toNum(ev(a[i])));
function side(a,left){const t=toText(ev(a[0]));if(isE(t))return t;const n=a.length===2?ia(a,1):1;if(isE(n))return n;if(n<0)return V;return left?t.slice(0,n):n==0?'':t.slice(-n);}
function part(a,k){const n=ia(a,0);if(isE(n))return n;if(n<61||n>2958465)return NM;const d=new Date(U0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const ag=(a,m)=>{const xs=[],e=walk(a,(v,rf)=>{if(!rf)v=toNum(v);if(isE(v))return v;if(typeof v==='number')xs.push(v);});if(e!=undefined)return e;let s=0,z=xs.length?xs[0]:0;for(const x of xs){s+=x;z=m==2?z<x?z:x:z>x?z:x;}return m>1?z:m==0?fin(s):xs.length?fin(s/xs.length):DZ;};
const lk=a=>{const v=ev(a[0]);return isE(v)?v:v===null?NA:a[1][0]=='g'?[v,a[1][1]]:V;};
const FD={
COUNT:a=>{let n=0;walk(a,(v,rf)=>{if(typeof v==='number'||(!rf&&(typeof v==='boolean'||(typeof v==='string'&&!isE(toNum(v))))))n++;});return n;},
IF:[2,3,a=>{const c=toBool(ev(a[0]));return isE(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false;}],
VLOOKUP:[3,4,a=>{const r=lk(a);if(isE(r))return r;const[v,q]=r,col=ia(a,2);if(isE(col))return col;const ap=a.length===4?toBool(ev(a[3])):true;if(isE(ap))return ap;if(col<1||col>q[2]-q[0]+1)return col<1?V:RF;const k=lookup(v,cellsOf(q,q[0]),ap?1:0);return k<0?NA:cv(q[0]+col-1,q[1]+k);}],
INDEX:[2,3,a=>{const q=a[0][0]=='g'?a[0][1]:null;if(!q)return V;let row=ia(a,1);if(isE(row))return row;let col=1;if(a.length===3){col=ia(a,2);if(isE(col))return col;}else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1;}return row<1||col<1?V:row>q[3]-q[1]+1||col>q[2]-q[0]+1?RF:cv(q[0]+col-1,q[1]+row-1);}],
MATCH:[2,3,a=>{const r=lk(a);if(isE(r))return r;const[v,q]=r;let t=a.length===3?ia(a,2):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return NA;const k=lookup(v,cellsOf(q),t);return k<0?NA:k+1;}],
CONCAT:a=>{let s='';const r=walk(a,v=>{const t=toText(v);if(isE(t))return t;s+=t;});return r??s;},
LEFT:[1,2,a=>side(a,1)],RIGHT:[1,2,a=>side(a,0)],
LEN:[1,1,a=>{const t=toText(ev(a[0]));return isE(t)?t:t.length;}],
DATE:[3,3,a=>{const p=a.map(g=>iw(toNum(ev(g)))),b=p.find(isE);if(b)return b;if(p[0]<1900||p[0]>9999)return NM;const s=(Date.UTC(p[0],p[1]-1,p[2])-U0)/864e5;return s<61||s>2958465?NM:s;}],
YEAR:[1,1,a=>part(a,0)],MONTH:[1,1,a=>part(a,1)],DAY:[1,1,a=>part(a,2)]};
for(const[n,m]of[['SUM',0],['AVERAGE',1],['MIN',2],['MAX',3]])FD[n]=a=>ag(a,m);
const AO={'+':(x,y)=>x+y,'-':(x,y)=>x-y,'*':(x,y)=>x*y};
function ev(t){
switch(t[0]){
case'l':return t[1];
case'g':return t[2]?cv(t[1][0],t[1][1]):V;
case'u':{const v=ev(t[2]),x=t[1]=='+'?v:toNum(v);return isE(x)?x:t[1]=='+'?x:t[1]=='-'?-x||0:x/100;}
case'f':{const d=FD[t[1]],a=t[2];return d==undefined?NQ:d[0]==undefined?d(a):a.length<d[0]||a.length>d[1]?V:d[2](a);}
case'b':{const op=t[1],a=ev(t[2]),b=ev(t[3]);
if(op=='&'){const s=toText(a),u=isE(s)?s:toText(b);return isE(u)?u:s+u;}
if('=<>'.includes(op[0])){if(isE(a)||isE(b))return isE(a)?a:b;const o=order(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=toNum(a),y=isE(x)?x:toNum(b);if(isE(y))return y;
if(AO[op])return fin(AO[op](x,y));
if(op=='/')return y==0?DZ:fin(x/y);
if(x==0)return y==0?NM:y<0?DZ:0;
const p=Math.pow(x,y);return p!==p?NM:fin(p);}}}
return cv;}
for(const id of F.readdirSync(I)){
const cells=[];
for(const line of F.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){const tb=line.indexOf('\t'),ref=line.slice(0,tb),[c,r]=at(ref);cells.push({ref,c,r,x:line.slice(tb+1)});}
const vo=sheet(cells),out=[];
for(const cl of cells)if(cl.f){const v=vo(cl.c,cl.r);out.push(cl.ref+'\t'+(isE(v)?v.e:v===!!v?(v?'TRUE':'FALSE'):v==='' + v?JSON.stringify(v):''+v));}
F.mkdirSync(O+'/'+id,{recursive:true});
F.writeFileSync(O+'/'+id+'/values.txt',out.length?out.join('\n')+'\n':'');}
