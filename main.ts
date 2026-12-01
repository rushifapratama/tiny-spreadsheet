import f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',E=c=>({e:c}),e=v=>v?.e,F=Number.isFinite,M=Math.min,G=Math.max,V='#VALUE!',W='#NUM!',X='#N/A',Y='#REF!',Z='#DIV/0!',tn=v=>typeof v==='number',ts=v=>typeof v==='string',tb=v=>typeof v==='boolean',NR=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?$/i,D0=Date.UTC(1899,11,30),DY=864e5;
function N(v){if(tn(v))return v;if(tb(v))return v?1:0;if(v==null)return 0;if(e(v))return v;let s=v.trim();if(!NR.test(s))return E(V);return Number(s.replace('%',''))/100**s.endsWith('%')}
function T(v){if(ts(v))return v;if(v==null)return'';if(tb(v))return v?'TRUE':'FALSE';if(e(v))return v;return''+Number(v.toPrecision(15))}
function B(v){if(tb(v))return v;if(tn(v))return v!==0;if(v==null)return false;if(e(v))return v;v=v.toLowerCase();return{true:1,false:0}[v]??E(V)}
function C(a,b){if(e(a))return a;if(e(b))return b;a=a??(tn(b)?0:ts(b)?'':false);b=b??(tn(a)?0:ts(a)?'':false);let x=ts(a)+2*tb(a),y=ts(b)+2*tb(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
function P(s,rs){let i=0;const sp=()=>{while(s[i]===' ')i++};
function rf(){let m=/^\$?([A-Za-z])\$?(\d+)/.exec(s.slice(i));if(!m)return null;i+=m[0].length;let c=m[1].charCodeAt(0);return[c>90?c-97:c-65,m[2]-1]}
function ex(m){sp();let c=s[i],l;if(c==='-'||c==='+'){i++;l=['u'+c,ex(6)]}else l=pr();
for(;;){sp();c=s[i];let o,b=0,k;
if((k='&+-*/^'.indexOf(c))>=0){o=c;b='122334'[k]}
else if(c==='%'){if(5<m)break;i++;l=['%',l];continue}
else if('<>='.includes(c)){let d=s[i+1];o=c+((d==='='&&c!=='=')||(c==='<'&&d==='>')?d:'')}
else break;
if(b<m)break;i+=o.length;l=[o,l,ex(+b+1)]}return l}
function pr(){let c=s[i],m;
if(/\d/.test(s[i])){m=/^\d+\.?\d*/.exec(s.slice(i));i+=m[0].length;return+m[0]}
if(c==='"'){m=/^"((?:[^"]|"")*)"/.exec(s.slice(i));i+=m[0].length;return m[1].replace(/""/g,'"')}
if(c==='('){i++;let v=ex(0);sp();if(s[i]===')')i++;return v}
let a=rf();if(a){rs.add(a[1]*26+a[0]);sp();if(s[i]===':'){i++;sp();let b=rf();if(b){let c1=M(a[0],b[0]),r1=M(a[1],b[1]),c2=G(a[0],b[0]),r2=G(a[1],b[1]);for(let r=r1;r<=r2;r++)for(let q=c1;q<=c2;q++)rs.add(r*26+q);return['R',c1,r1,c2,r2]}}return['r',a[0],a[1]]}
if(/[A-Za-z]/.test(s[i])){m=/^[A-Za-z]+/.exec(s.slice(i));i+=m[0].length;let w=m[0].toUpperCase();sp();if(s[i]==='('){i++;let A=[];sp();if(s[i]!==')'){do{A.push(ex(0));sp()}while(s[i]===','&&i++);}sp();if(s[i]===')')i++;return['f',w,A]}if(w==='TRUE'||w==='FALSE')return w==='TRUE';while(/\d/.test(s[i]))i++;return['?']}
i++;return['?']}
return ex(0)}
function solve(txt){const cells={},L=[];
for(let ln of txt.split('\n')){if(!ln)continue;let[ref,ct]=ln.split('\t'),c=ref.charCodeAt(0)-65,r=ref.slice(1)-1,id=r*26+c;
if(ct[0]==='='){let rs=new Set(),a=P(ct.slice(1),rs);cells[id]=a;L.push([ref,id,rs])}
else cells[id]=ct[0]==="'"?ct.slice(1):({'TRUE':true,'FALSE':false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?Number(ct):ct))}
const og={};for(let f of L)og[f[1]]=f[2];
let ix=[],lo=[],st=[],n=0,cyc=new Set();function tj(x){ix[x]=lo[x]=n++;st.push(x);for(let y of og[x]){if(!(cells[y]||{}).pop)continue;if(ix[y]===undefined){tj(y);lo[x]=M(lo[x],lo[y])}else if(st.includes(y))lo[x]=M(lo[x],ix[y])}if(lo[x]===ix[x]){let s=st.splice(st.indexOf(x));if(s.length>1||og[x].has(x))for(let z of s)cyc.add(z)}}
for(let f of L)if(ix[f[1]]===undefined)tj(f[1]);let memo={};function cw(id){let cell=cells[id];if(cell==null)return null;if(cell.pop){if(cyc.has(id))return E('#CIRC!');return memo[id]??(memo[id]=ev(cell))}return cell}
function rr(n){return typeof n==='object'&&(n[0]==='r'||n[0]==='R')}function dm(n){return n[0]==='r'?[n[1],n[2],n[1],n[2]]:n.slice(1)}function cs(n){let d=dm(n),o=[];for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++)o.push(cw(r*26+c));return o}function lk(v,a,ty){let b=-1;for(let i=0;i<a.length;i++){let c=a[i];if(c==null||e(c)||typeof c!==typeof v)continue;let k=C(c,v);if(ty===0){if(k===0)return i}else{if(ty===1?k>0:k<0)break;b=i}}return b}function an(n){let v=N(ev(n));return e(v)?v:Math.trunc(v)}function it(A,cb){let r;for(let a of A){if(rr(a)){for(let v of cs(a)){r=cb(v);if(e(r))return r}}else{r=cb(ev(a),1);if(e(r))return r}}}
function fn(nm,A){switch(nm){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{if(!A.length)return E(V);let s=0,c=0,mn=Infinity,mx=-Infinity;let r=it(A,(v,k)=>{if(e(v))return v;if(k){v=N(v);if(e(v))return v;if(!F(v))return E(W)}if(tn(v)){s+=v;c++;mn=M(mn,v);mx=G(mx,v)}});
if(e(r))return r;if(!F(s))return E(W);return nm==='SUM'?s:nm==='AVERAGE'?c?s/c:E(Z):nm==='MIN'?c?mn:0:c?mx:0}
case'COUNT':{if(!A.length)return E(V);let c=0;it(A,(v,k)=>{if(tn(v))c++;else if(k&&(tb(v)||ts(v)&&!e(N(v))))c++});return c}
case'CONCAT':{if(!A.length)return E(V);let o='';let r=it(A,v=>{if(e(v))return v;o+=T(v)});if(e(r))return r;return o}
case'IF':{if(A.length<2||A.length>3)return E(V);let c=B(ev(A[0]));if(e(c))return c;return c?ev(A[1]):A.length>2?ev(A[2]):false}
case'VLOOKUP':case'MATCH':{let ok=nm==='VLOOKUP'?A.length>=3&&A.length<=4:A.length>=2&&A.length<=3;if(!ok)return E(V);let v=ev(A[0]);if(e(v))return v;if(v==null)return E(X);let t=A[1];if(!rr(t))return E(V);let d=dm(t);
if(nm==='VLOOKUP'){let col=an(A[2]);if(e(col))return col;let ap=A.length>3?B(ev(A[3])):true;if(e(ap))return ap;if(col<1)return E(V);if(col>d[2]-d[0]+1)return E(Y);let p=lk(v,cs(['R',d[0],d[1],d[0],d[3]]),ap?1:0);if(p<0)return E(X);return cw((d[1]+p)*26+d[0]+col-1)}
let ty=1;if(A.length>2){ty=an(A[2]);if(e(ty))return ty;ty=Math.sign(ty)}if(d[3]-d[1]>0&&d[2]-d[0]>0)return E(X);let p=lk(v,cs(t),ty);if(p<0)return E(X);return p+1}
case'INDEX':{if(A.length<2||A.length>3)return E(V);let t=A[0];if(!rr(t))return E(V);let d=dm(t),h=d[3]-d[1]+1,w=d[2]-d[0]+1,a=A.slice(1).map(an),r=a.find(e);if(r)return r;let[row,col]=A.length===2?h===1&&w>1?[1,a[0]]:[a[0],1]:a;if(row<1||col<1)return E(V);if(row>h||col>w)return E(Y);return cw((d[1]+row-1)*26+d[0]+col-1)}
case'LEFT':case'RIGHT':case'LEN':{if(!A.length||A.length>2||nm==='LEN'&&A.length!==1)return E(V);let t=T(ev(A[0]));if(e(t))return t;if(nm==='LEN')return t.length;let n=1;if(A.length>1){n=an(A[1]);if(e(n))return n}if(n<0)return E(V);return nm==='LEFT'?t.slice(0,n):n>=t.length?t:t.slice(t.length-n)}
case'DATE':{if(A.length!==3)return E(V);let a=A.map(an),r=a.find(e);if(r)return r;let[y,m,d]=a;if(y<1900||y>9999)return E(W);let s=(Date.UTC(y,m-1,d)-D0)/DY;if(!F(s)||s<61||s>2958465)return E(W);return s}
case'YEAR':case'MONTH':case'DAY':{if(A.length!==1)return E(V);let s=N(ev(A[0]));if(e(s))return s;s=Math.floor(s);if(s<61||s>2958465)return E(W);let dt=new Date(D0+s*DY);return nm==='YEAR'?dt.getUTCFullYear():nm==='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
default:return E('#NAME?')}}
function ev(n){if(typeof n!=='object')return n;let t=n[0];
if(t==='r')return cw(n[2]*26+n[1]);if(t==='R'||t==='?')return E(t==='R'?V:'#NAME?');
if(t==='f')return fn(n[1],n[2]);if(t[0]==='u'||t==='%'){let v=N(ev(n[1]));if(e(v))return v;let r=t==='u-'?-v:t==='%'?v/100:v;return F(r)?r||0:E(W)}
let a=ev(n[1]);if(e(a))return a;let b=ev(n[2]);if(e(b))return b;
if(t==='&')return T(a)+T(b);
if('+-*/^'.includes(t)){a=N(a);if(e(a))return a;b=N(b);if(e(b))return b;if(t==='/'&&b===0)return E(Z);if(t==='^'&&a===0&&b<=0)return b===0?E(W):E(Z);let r=t==='+'?a+b:t==='-'?a-b:t==='*'?a*b:t==='/'?a/b:Math.pow(a,b);return F(r)?r:E(W)}
let c=C(a,b);return[c===0,c!==0,c<0,c>0,c<=0,c>=0][['=','<>','<','>','<=','>='].indexOf(t)]}
let o='';for(let f of L){let v=cw(f[1]);o+=f[0]+'\t'+(v==null?'0':tn(v)?F(v)?''+v:W:tb(v)?v?'TRUE':'FALSE':ts(v)?JSON.stringify(v):v.e)+'\n'}return o}
for(let id of f.readdirSync(I)){let p=O+'/'+id;f.mkdirSync(p,{recursive:true});f.writeFileSync(p+'/values.txt',solve(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')),{mode:420})}
