(()=>{function ur(){let t,e=0,n,o=r=>Math.min(r,2)/n;return(r,c)=>{for(let s of c)if(!(s.t>r||s.t<=t)){if(t!=null){let i=s.t-t,a=i/s.beats;n&&a>1.4?e+=o(i):(e+=n&&Math.abs(a-n)>.02?o(i):s.beats,n=a)}t=s.t}return e+(n?o(Math.max(0,r-t)):0)}}var{sin:$s,cos:Zs,PI:Js,min:hr,max:dr,floor:Qs,sqrt:ti}=Math,ei=2*Js,an=t=>hr(1,dr(0,t)),fn=t=>t*t*(3-2*t),ni=(t,e)=>ti(t*t+e*e),pr=t=>t-Qs(t);var oi=["bass","melody","chord","pluck","drum"],mo=[3.2,2.6,4,1.4,1.1];function Sn(t,e,n){let o,r,c,s,i,a,u,l,f,p,h,d,x,b,y,m,g,v,w,k;return({t:A,reset:F,resetAt:z,pulses:S,values:E})=>{let R=E?.direction==="in"?-1:1,T=hr(1.5,dr(0,E?.drift??1));(F||r==null||A<r)&&(o=z??A,m=null,c=ur(),s=[],a=u=i=0,l=o,f=T,p=h=x=b=0,d=R),r=A;let M=E?.pattern,I=M?.from&&M.to?M:null,C=I?I.to:M,W=Array.isArray(C)?C.join(","):C;(!m||y!==W||F)&&(y=W,m=Array.isArray(C)?C.map(O=>t.indexOf(O)+1):t.includes(C)?[t.indexOf(C)+1]:e,v=F?o:A,w=c(v,[]),g=0,k=0);let L=O=>u+(a-u)*fn(an((O-l)/1.8));for(let O of S){if(O.t>A)continue;if(O.name==="clock"){let N=c(O.t,[]);b+=N-c(O.t,[O]);continue}let B=oi.indexOf(O.name);if(B<0||!(O.amount>0))continue;let V=c(O.t,[]),kt=O.t-v;!n&&m.length>1&&kt>=6&&(B===2&&(V-w>=7||kt>=8)||B===0&&(V-w>=12||kt>=11)||kt>=15)&&(k=m[g],g=(g+1)%m.length,v=O.t,w=V),i++;let Et=Number.isFinite(O.pitch)?pr(O.pitch/1200):pr(i*.381966+.25);B===2&&(u=L(O.t),l=O.t,a=(Et-.5)*2*O.amount),s.push({part:B,t:O.t,pitch:Et,amount:O.amount,direction:R})}let tt=c(A,[]),$=A-o,Q=new Float64Array(5),st=new Float64Array(5),ut=[],At=[];s=s.filter(O=>A-O.t<mo[O.part]);for(let O of s){let B=O.part,V=A-O.t,kt=fn(an(V/(B>2?.145:.28))),Et=O.amount*kt*(1-fn(V/mo[B]));n||At.push({part:B,pitch:O.pitch,age:V,power:Et});let N=O.pitch*ei+V*(B>2?3.4:1.4);!n&&B===0&&ut.push({at:O.direction>0?V*.195:.62-V*.195,power:O.amount*kt*fn(an((mo[B]-V)/.55))}),Q[B]+=Et*Zs(N),st[B]+=Et*$s(N)}let xt=$*.11+(tt+b)*.075,nt=n?0:h+f*(xt-p);T!==f&&(h=nt,p=xt,f=T);let X=x+d*nt;d!==R&&(d=R,x=X-d*nt);let pt=Q.reduce((O,B,V)=>O+ni(B,st[V]),0);n&&(Q.fill(0),st.fill(0));let wt=m[g],_=I?t.indexOf(I.from)+1:k,Z=_===wt?1:I?I.mix:_?fn(an((A-v)/4.8)):1;return{id:wt,from:Z<1&&_!==wt?_:0,progress:Z,travel:nt,flow:X,waves:ut,currents:At,force:Q,phase:st,accent:an(pt)*(n?.07:.1),harmony:n?0:L(A)}}}function re(t){if(t.layers)return t.layers;let{id:e,from:n,progress:o}=t;return n?o?[{id:n,weight:1-o},{id:e,weight:o}]:[{id:n,weight:1}]:[{id:e,weight:1}]}function mr(t,e,n,o){return o&&t&&t!==e&&n>0&&n<1&&(o.blend=[{pattern:t,weight:1-n},{pattern:e,weight:n}]),n<.5?t:e}function zn(t,e,n,o,r,c){let s=t.createImageData(e,n),i=new Uint32Array(s.data.buffer),a;return(u,l)=>{let f=r(u);if(!u.reset&&o&&f.id===a?.id&&f.from===a.from&&f.progress===a.progress&&f.variation===a.variation&&f.movingCenter===a.movingCenter&&f.zoom===a.zoom&&f.accent===a.accent)return;a=f;let p=c(f,i,o,l);return t.putImageData(s,0,0),p}}function ot(t){let e=parseInt(t.slice(1),16);return new Uint32Array(Uint8Array.of(e>>16,e>>8,e,255).buffer)[0]}function U(t,e,n){let o=256-n;return((t&16711935)*o+(e&16711935)*n&4278255360)>>>8|(t>>>8&16711935)*o+(e>>>8&16711935)*n&4278255360}var{PI:br,abs:bo,min:yo,max:ri,cos:Ce,sin:Jt,sqrt:go,round:yr}=Math,ln=(t,e,n)=>t+(e-t)*n;function si(t,e){let n=Ce(e),o=Jt(e)/go(3),r=t&255,c=t>>8&255,s=t>>16&255,i=(1-n)*(r+c+s)/3,a=(u,l)=>yo(255,ri(0,yr(i+n*u+o*l)));return(4278190080|a(r,s-c)|a(c,r-s)<<8|a(s,c-r)<<16)>>>0}function gr(t,e){let n=new Map,o=t.reduce((c,s)=>c+s.weight,0)/4,r=yo(1,1.35*o);return(c,s)=>{if(n.has(c))return n.get(c);let i=e.indexOf(c),a=t[i%4],u=t[(i+1)%4],l=t[(i+2)%4],f=t[(i+3)%4],p=r*(.6*a.tilt+.56*u.curl+.4*f.y),h=Ce(p),d=Jt(p),x={},b=r*r,y=t.map((g,v)=>{let w=g.tilt+v*br/2;return{x:.31*g.x+.12*Ce(w),y:.23*g.y+.12*Jt(w),ca:Ce(w),sa:Jt(w),shear:.72*g.curl,bias:.075*g.pitch,frequency:7+15*g.reach}}),m={amount:r,fronts:y,ca:h,sa:d,a,b:u,c:l,d:f,palette:s.map((g,v)=>(c===6&&v===1&&(g=U(g,s[2],yr(124*b))),si(g,r*(1.7*a.curl+1.15*u.pitch+.5*l.y+.17*(v-1)*f.tilt)))),axes:c===7?null:(g,v)=>{let w=g*h-v*d,k=v*h+g*d;return x.x=w+r*(.14*a.x+.34*u.curl*k)+b*.058*Jt(k*(6+12*l.reach)+f.tilt+5*w),x.y=k+r*(.09*u.y+.32*l.pitch*w)+b*.052*Ce(w*(9+9*f.reach)+a.tilt-4*k),x},bloom(g,v,w){let k=2;for(let A of y){let F=g-A.x,z=v-A.y,S=F*A.ca-z*A.sa,E=F*A.sa+z*A.ca,R=S+A.shear*E+.045*Jt(A.frequency*E);k=yo(k,go(R*R+.48*E*E)+A.bias)}return ln(w,k,.91*b)},split(g,v,w){let k=g-.24*u.x,A=v-.2*f.y;return ln(w,5+(16+9*l.reach)*go(k*k+A*A)+2.7*a.curl*Jt(10*g+6*v+u.tilt),.9*b)},discs(g){return g.map(({x:v,y:w,r:k},A)=>{let F=2*br*A/g.length;return{x:ln(v,.35*Ce(F)+.13*u.pitch*Jt(3*F),b),y:ln(w,.17*Jt(2*F+a.tilt)+.06*l.y,b),r:k*(1+r*.56*Jt(3*F+f.tilt))}})},fold(g,v){let w=bo(g+.25*a.curl*v)-.14-.075*Ce(v*(9+7*f.reach)+l.tilt);return ln(bo(g),bo(w)*1.5,b)}};return n.set(c,m),m}}var vr=t=>(Math.round(t/100)%12+12)%12;function ii(t,e,n){let o=new Float64Array(12);for(let{pitch:s,amount:i}of[...e,...n])o[s]=Math.max(o[s],i);let r=t.map(({tones:s})=>{let i=s.map(a=>o[a]).filter(Boolean);return{support:i.length/s.length,strength:i.length?Math.min(...i):0,weight:0}}),c=0;for(let s=0;s<12;s++){if(!o[s])continue;let i=0,a=[];if(t.forEach(({tones:l},f)=>{!l.includes(s)||r[f].support<i||(r[f].support>i&&(i=r[f].support,a.length=0),a.push(f))}),!a.length)continue;let u=a.reduce((l,f)=>l+r[f].strength,0);for(let l of a)r[l].weight+=o[s]*(r[l].strength/u);c+=o[s]}return c?r.map(({weight:s})=>s/c):null}function vo(t){let e,n,o,r,c,s,i;return({t:a,pulses:u,reset:l,values:f},p,h)=>{let d=f?.pattern?.chords;if(!d){e=void 0;return}let x=JSON.stringify(d);if((l||e!==x||a<i)&&(e=x,n=Object.entries(d).map(([E,R])=>({id:t.indexOf(E)+1,tones:R.map(vr)})),o=[],r=[],c=void 0,s=[{at:-1/0,weights:n.map((E,R)=>+(R===0))}]),i=a,p)return[{id:n[0].id,weight:1}];function b(E){let R=ii(n,o,r);R&&(s.at(-1).at===E&&s.pop(),s.push({at:E,weights:R}))}function y(E){for(;r.length&&r[0].end<=E;){let R=r[0].end;do r.shift();while(r[0]?.end===R);b(R)}}for(let E of u){if(E.t>a||!Number.isFinite(E.pitch)||!(E.amount>0)||E.name==="drum")continue;y(E.t);let R={pitch:vr(E.pitch),amount:E.amount};E.name==="chord"?(E.t!==c&&(o=[]),c=E.t,o.push(R)):(r.push({...R,end:E.t+Math.max(.38,E.duration??1.1)}),r.sort((T,M)=>T.end-M.end)),b(E.t)}y(a);let m=1.8;for(;s.length>1&&a-s[1].at>=m;)s.shift();let{to:g,mix:v=0}=f.pattern,w=t.indexOf(g)+1;if(v===1)return[{id:w,weight:1}];let k=new Float64Array(n.length),A=0;for(let E=s.length-1;E>=0;E--){let R=s[E],T=Math.min(1,(a-R.at)/m),M=T*T*(3-2*T);if(h&&A>0)for(let I=0;I<k.length;I++)for(let C=I+1;C<k.length;C++){let W=R.weights[I]*k[C]-R.weights[C]*k[I];W&&h.push({from:n[I].id,to:n[C].id,strength:4*W*(M-A)*(1-v)**2})}for(let I=0;I<k.length;I++)k[I]+=(M-A)*R.weights[I];A=M}let F=n.map(({id:E},R)=>({id:E,weight:k[R]*(1-v)}));if(v){if(h)for(let{id:R,weight:T}of F)T&&R!==w&&h.push({from:R,to:w,strength:4*T*v});let E=F.find(R=>R.id===w);E?E.weight+=v:F.push({id:w,weight:v})}let z=F.filter(({weight:E})=>E>1e-5),S=z.reduce((E,R)=>E+R.weight,0);for(let E of z)E.weight/=S;return z}}function _n(t,e,n){let o=Sn(t,e,n),r=vo(t);return(c,s)=>{let i=r(c,n,s),a=o(i?{...c,values:{...c.values,pattern:t[0]}}:c);return i&&(a.layers=i,a.id=i.reduce((u,l)=>u.weight>=l.weight?u:l).id),a}}var{sin:j,cos:J,PI:ci,sqrt:jn,abs:ct,min:bt,max:Kt,floor:Qt,atan2:Cn,exp:Ar}=Math,ko=2*ci,Ve=t=>bt(1,Kt(0,t)),Dn=t=>t*t*(3-2*t),Oe=(t,e)=>jn(t*t+e*e),Fr=t=>t-Qt(t),se=Object.freeze(["Accretion","Stains","Mitosis","Halo","Separation","Butterfly","Bloom","Friction","Echoes","Bubblegum"]),Ao=[7,3,9,6,4,8,10,2,5,1],Er=Object.freeze(Ao.map(t=>se[t-1]));function Fo(t=!1){let e=_n(se,Ao,t),n=ai();return function o(r){if(r.before)for(let l of r.before)o(l);let c=e(r),s=r.values?.response??1,i=s*(.52+.27*s);for(let l=0;l<5;l++){let f=i/jn(1+c.force[l]**2+c.phase[l]**2);c.force[l]*=f,c.phase[l]*=f}c.accent*=s,c.harmony*=s;for(let l of c.waves)l.power*=i;let{currents:a,...u}=c;return u.shape=ui(a,i),u.bows=t?[]:n(r,i*(r.values?.melodyDepth??1)),r.variation&&(u.variation=r.variation),u}}function ai(){let t,e,n;return({t:o,reset:r,pulses:c},s)=>{(r||t==null||o<t)&&(e=void 0,n=[]),t=o;for(let i of c){if(i.name!=="melody"||i.t>o||!(i.amount>0))continue;Number.isFinite(i.pitch)&&(e??=i.pitch);let a=i.pitch??e??0;n.push({at:i.t,duration:.68+bt(.72,i.duration??.28),amount:i.amount,height:-.29*Math.tanh((a-(e??0))/1370),angle:ko*Fr(a/1200)})}return n=n.filter(i=>o-i.at<i.duration),s?n.map(i=>{let a=o-i.at,u=a/i.duration,l=s*i.amount*Dn(Ve(a/.105))*(1-Dn(u));return{height:i.height,angle:i.angle,progress:u,power:l}}):[]}}var fi=[.92,.84,1.35,.58,.43],li=[.82,1.28,.54,2.1,2.6];function ui(t,e){let n=new Float64Array(15);for(let{part:o,pitch:r,age:c,power:s}of t){let i=3*o,a=s*Dn(Ve(c/fi[o])),u=r*ko+c*li[o];n[i]+=a*J(u),n[i+1]+=a*j(u),n[i+2]+=a}for(let o=0;o<n.length;o+=3){let r=e/jn(.55+n[o+2]**2);n[o]*=r,n[o+1]*=r,n[o+2]*=r}return n}function Eo(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var On=Float32Array.from({length:4096},Eo(121));function It(t){let e=Qt(t);return On[e&4095]+(On[e+1&4095]-On[e&4095])*Dn(t-e)}var Un=t=>.5*It(t)+.25*It(2*t)+.15*It(4*t)+.1*It(8*t),Rr=[null,["100812","a71949","ed2551","ffbf2c"],["143959","1a4f75","33768b","ec3555"],["04020c","5b0fbb","38ddb0","fc2485"],["674589","936db6","798ad7","abbaea"],["193f65","26537e","6fae81","a5d695"],["122c46","214769","ef8b27","e93754"],["170709","6b0d25","db1249","ff9c25"],["0b1522","203d63","426298","e79752"],["09291e","105038","22aa67","70eb9a"],["901b3d","be3659","e994a1","ffd6d7"]].map(t=>t?.map(e=>ot("#"+e))),xo=new WeakMap;function pi(t,e=Rr[t]){if(xo.has(e))return xo.get(e);let n=new Uint32Array(2048);for(let s=0;s<n.length;s++){let i=s/64,a=Un(i*1.7+t*69),u=ct(Fr(i+.58*Un(i*.65))-.5),l=1.3*a+.29*It(i*9)+(.19-u)*.95;t===3&&(l=(a-.5)*3.6+.45),t===8&&(l-=.15),t===6&&(l-=.07),t===7&&(l+=.035);let f=Ve((l-.47)*1.4)*2.999,p=Qt(f);n[s]=U(e[p],e[p+1],Qt(256*(f-p)))}let o=new Uint32Array(n.length);for(let s=0;s<o.length;s++){let i=U(n[s-5&2047],n[s+5&2047],128),a=U(n[s-15&2047],n[s+15&2047],128);o[s]=U(i,a,96)}let r=new Uint32Array(n.length);for(let s=0;s<r.length;s++){let i=U(o[s-46&2047],o[s-22&2047],128),a=U(o[s+46&2047],o[s+22&2047],128);r[s]=U(o[s],U(i,a,128),184)}let c={table:n,soft:o,haze:r};return xo.set(e,c),c}function hi(){let t=Eo(10),e=[];for(let n=0;n<25;n++){let o={r:0},r=.052+t()*.066;for(let c=0;c<150;c++){let s=t()*.56-.28,i=t()*.56-.28,a=bt(r,.3-ct(s),.3-ct(i));for(let u of e)a=bt(a,Oe(u.x-s,u.y-i)-u.r);if(a>o.r&&(o={x:s,y:i,r:a}),o.r>=r*.94)break}o.r>.017&&e.push(o)}return e}var di=hi(),Y=960,St=720,K=4,dt=Y/K+1,te=St/K+1;function mi(){return{line:new Float32Array(dt*te),tint:new Float32Array(dt*te)}}function Mr(t){let e=new Float32Array(768);for(let{at:n,power:o}of t){let r=n*1024;for(let c=Kt(0,Qt(r-96));c<bt(e.length,r+96);c++){let s=(c-r)/34;e[c]+=o*s*Ar(-s*s)}}return e}var bi;function yi(){let t=new Float64Array(dt*te*10);for(let e=0,n=0;e<te;e++){let o=(e*K-St/2)/Y;for(let r=0;r<dt;r++,n+=10){let c=(r*K-Y/2)/Y,s=Oe(c,o),i=Cn(o,c),a=3*i+9*(s+1e-6),u=c*59+o*20;t[n]=s,t[n+1]=i,t[n+2]=j(a),t[n+3]=J(a),t[n+4]=j(u),t[n+5]=J(u),t[n+6]=j(75*s),t[n+7]=J(75*s),t[n+8]=J(19*s),t[n+9]=j(19*s)}}return t}function gi(t,e){if(!e.length)return null;t.fill(0);for(let{height:n,angle:o,progress:r,power:c}of e){let s=.61*r*(2-r),i=.125+.085*r;for(let a=0;a<dt;a++){let u=(a*K-Y/2)/Y,l=(ct(u)-s)/(.24+.19*r);if(ct(l)>=1)continue;let f=n+.068*j(o+13*ct(u)-4*r)+.085*u*J(o),p=c*(1-l*l)**2,h=Kt(0,Qt(((f-i)*Y+St/2)/K)),d=bt(te,((f+i)*Y+St/2)/K);for(let x=h;x<d;x++){let b=((x*K-St/2)/Y-f)/i,y=1-b*b;y>0&&(t[x*dt+a]+=p*b*(y*y*y))}}}for(let n=0;n<t.length;n++){let o=t[n]*3.7;t[n]=405*o/jn(1+o*o)}return t}function Tr(t,e){let[n,o,,r,c,,s,i,,a,,u,,,l]=t,f=.16*r+.11*i+.04*a;return di.map((p,h)=>({x:p.x*(1+.18*n)+p.y*f+.024*(r*J(h)+c*j(h)),y:p.y*(1-.14*n)-p.x*f+.022*(r*j(h)-c*J(h)),r:p.r*(.89+.1*J(h+e)+.23*o+.15*l+.32*(s*J(h*1.7)+i*j(h*1.7))+.19*u*j(h*3))}))}function vi({line:t,tint:e},n,{travel:o,flow:r,waves:c,harmony:s,force:i,phase:a,shape:u},l){let[f,p,h,d,x,b,y,m,g,v,w,k,,,A]=u,F=bi??=yi(),z=n===7?Mr(c):null,S=j(o*.63),E=j(o*.46),R=.18*S+.09*s,T=Kt(-1,bt(1,.14*j(o*.42)+.4*s+.38*m)),M=.08+.048*h+.028*y+.018*d,I=.04+.055*g+.038*f+.023*x,C=.16*d+.11*m+.04*v,W=.23*f-.19*g+.11*x,L=n===7?0:[1,3,5,6,8,10].includes(n)?.16:.65,tt=L*(.018*j(o*.61)+.0025*i[1]+.002*a[2]),$=L*(.014*j(o*.84)+.002*a[1]),Q=L*(.035*j(o*.53)+.026*s),st=J(Q),ut=j(Q),At=n===9?Tr(u,o):null;At&&l&&(At=l.discs(At));for(let xt=0,nt=0;xt<te;xt++){let X=(xt*K-St/2)/Y,pt=(It(X*170)-.5)*.51,wt=L*(j(X*15+o)*.003+a[3]*j(X*61-o)*65e-5),_=(d*j(X*10)+x*J(X*10))*.048+.022*(v*j(X*24)+w*J(X*24))+.017*A*j(X*39);for(let Z=0;Z<dt;Z++,nt++){let O=(Z*K-Y/2)/Y,B=10*nt,V=F[B],kt=O-tt,Et=X-$,N=kt*st-Et*ut+wt,P=Et*st+kt*ut;if(l?.axes){let D=l.axes(N,P);N=D.x,P=D.y}let $t=(n===7?V:Oe(N,P))+1e-6,Ke=(n===7?0:.58*(i[0]*F[B+8]+a[0]*F[B+9]))+(i[1]*F[B+2]+a[1]*F[B+3])*.46+(i[2]*N+a[2]*P)*1.3+.24*(i[3]*F[B+4]+a[3]*F[B+5])+.19*(i[4]*F[B+6]+a[4]*F[B+7]),Tt,Wt=0;switch(n){case 1:{let D=ct(N+.27*_)-M,H=Cn(P,D)+j(P*(3+R+.48*p+.22*x))*(2+.24*g+.085*A),it=J(H);Tt=89*D*it/(it*it+5e-4)-1.65*It(P*13)-.5*j(P*65),Wt=-.66*V;break}case 2:{let D=N+.01*j(P*5+o)+.01*s*j(N*13)+_+.042*g*j(N*8+P*4)+.04*f*J(P*9),H=P+.008*J(N*10+o)+.048*p*j(N*12)+N*C;Tt=239*D+2*It(D*55),Wt=H*130+It(N*9+P*5)*.7;break}case 3:{let D=P+.31+.009*E-.085*h-.047*y,H=(P+.31+.009*E)*(20+.34*s)+.1*S+2.9*W*P+.34*p+.82*(d*J(N*9)+x*j(N*9))+.31*v*J(N*24)+.19*A*j(N*16);l&&(H=l.split(N,P,H));let it=J(H);Tt=70*Oe(N+C*P,D)-4*Un(ct(N)*8)-2.4*j(H)*it/(it*it+.004);break}case 4:{let D=P-.16+.098*h-.044*x+.014*A,H=N+C*.57+.2*_,it=Oe(H*(1+W*.55),D)+1e-5;Tt=71*(2*it+(D+H*(.09*d+.07*y))/it*(1+R*.27+.11*p+.033*k))-.57*It(D*37),Wt=V;break}case 5:{let D=Cn(P,N),it=($t-.238-.014*S-.051*f-.005*J(3*D+o)*s-.042*(d*J(3*D)+x*j(3*D))-.021*v*j(7*D+o)-.033*(m*J(2*D)+y*j(2*D)))/(1+.36*p+.22*A);Tt=(ct(it)<.06?N:P)*140+10*Un(N*37+3*It(P*49))+4*j(P*88+N*19),Wt=it;break}case 6:{let D=(l?l.fold(N+.18*_,P):ct(N+.18*_))-I,H=P+.1+.054*p-.025*A+.03*y,it=Cn(H,D)+1/J(D*(3+R+.27*d+.2*m)),jt=J(it);Tt=56*(D+.4)*jt/(jt*jt+8e-4)-.9*It(H*13)-.44*j(H*65),Wt=-.67*V;break}case 7:{let D=F[B+1],H=$t/($t+.1),it=8*D+o*.34+.12*j(3*D-o)+(2.3*d+1.7*m)*H+1.38*x*j($t*13)+.55*w*j(4*D),jt=j(it)*(1-ct(T))+Kt(T,0)*j(11*D-o)+Kt(-T,0)*j(5*D+o),Zt=$t-H*((.067+.029*f+.018*b+.012*A)*jt+.019*v*j(16*D+o)+.028*p*J(3*D-$t*12));l&&(Zt=l.bloom(N,P,Zt));let Ye=Zt*1024,ve=Qt(Ye),xe=ve>=0&&ve+1<z.length?z[ve]+(z[ve+1]-z[ve])*(Ye-ve):0;Tt=(Zt-r*.155)*96+H*(pt*.48-.22*J(P*107)-1.55*xe),Wt=-.69*V+.21*ct(xe);break}case 8:{let D=N*10,H=P*10,it=Oe(D-2-E*.34+1.15*d+.88*g,H+1+1.1*x)-2.4-.14*s-.78*f-.29*A,jt=D-H*H*H*(.05+.036*m)+.8+p,Zt=H+Ar(bt(5,D+3+y))*.1-j(D*2)*(.2+.46*k)-.5,Ye=H-D*D*(.1+.06*y)+.4*v;Tt=(it<0?it:jt<0?jt:Zt<0?Zt:Ye)*17,Wt=-.54*Ve(1-ct(bt(ct(jt),ct(Zt),ct(it)))*2.6);break}case 9:{let D=2;for(let H of At)D=bt(D,Oe(N-H.x,P-H.y)-H.r);Tt=D*137,Wt=D;break}case 10:{let D=j((15+R+3.9*p)*N+o*.27+1.1*d+_*9)*j((15+4.2*y)*P+x+N*1.9*v)-J((31.25+2*s+14*m)*N*P+o*.22+1.4*f+.43*A);Tt=($t*.25-D)*12+.2*It(N*37+P*96);break}}let po=n===7?Ke*bt(1,$t*13):Ke+o*.82;t[nt]=(Tt+po)*64,e[nt]=Wt}}}var xi=ot("#000000"),xr=ot("#286987"),wr=ot("#e93652"),wo=ot("#233f61"),wi=ot("#a34c32"),ki=ot("#d4b1e2"),kr=Y*St;function Ai(){return{level:new Float32Array(Y),light:new Float32Array(Y),filter:new Float32Array(Y/K),rgb:new Int32Array(Y)}}function Fi(t,{id:e,weight:n,grid:{line:o,tint:r},wash:c},s){let i=s%K/K,a=Qt(s/K)*dt,u=o[a]+(o[a+dt]-o[a])*i,l=r[a]+(r[a+dt]-r[a])*i,{level:f,filter:p,light:h}=t;for(let d=0;d<Y;d+=K){a++;let x=u,b=l;u=o[a]+(o[a+dt]-o[a])*i,l=r[a]+(r[a+dt]-r[a])*i;let y=(u-x)/K,m=(l-b)/K,g=Kt(ct(y),ct(o[a+dt]-o[a])/K);p[d/K]+=(bt(255,g*5)|0)*n;for(let v=0;v<K;v++)f[d+v]+=ct((x+v*y+32768&2047)-1024)*n;if(c){for(let v=0;v<K;v++)c[d+v]=b+v*m;if(e===5)for(let v=0;v<K;v++)h[d+v]-=.36*Ve(1-ct(ct(c[d+v])-.06)*15)*n}else if(e!==3&&e!==10)for(let v=0;v<K;v++)h[d+v]+=Math.fround(b+v*m)*n}}function Ei(t,e,n){if(t.length===1)return t[0].ink;let o=1-t.reduce((c,s)=>c+s.weight**2,0),r=new Float64Array(t.length);for(let c=0;c<2048;c++){let s=c*ko/600+.6*n,i=0;for(let a=0;a<t.length;a++){let{id:u,weight:l}=t[a],f=1.1+J(s-2.4*u);r[a]=l*(.3+f*f),i+=r[a]}for(let a of["table","soft","haze"]){let u=0,l=0,f=0;for(let x=0;x<t.length;x++){let b=t[x].ink[a][c],y=r[x]/i;u+=(b&255)*y,l+=(b>>8&255)*y,f+=(b>>16&255)*y}let p=(u+l+f)/3,h=o*(p*.43+28),d=1+o*.85;e[a][c]=4278190080|bt(255,Kt(0,u*d-h))|bt(255,Kt(0,l*d-h))<<8|bt(255,Kt(0,f*d-h))<<16}}return e}function Ri({id:t,wash:e,ink:n,alpha:o},r,c,s){if(o){if(t===2)for(let i=0;i<Y;i++){let a=n.soft[(e[i]*64|0)&2047],u=U(xr,U(r[i],a,125),110);r[i]=U(r[i],(a&255)>85&&c[s+i]>195?U(u,wr,76):u,o)}else if(t===4)for(let i=0;i<Y;i++)r[i]=U(r[i],ki,Ve(e[i]*1.25)*o*.515625|0);else if(t===5)for(let i=0;i<Y;i++){let a=e[i];ct(a)<.06?r[i]=U(r[i],U(wo,xr,c[s+i]>>2),o):a<0&&(r[i]=U(r[i],U(wo,wr,bt(256,(r[i]&255)*2)),o))}else if(t===9)for(let i=0;i<Y;i++)e[i]>0?r[i]=U(r[i],wo,o>>2):e[i]<0&&(r[i]&255)>32&&c[s+i]>210&&(r[i]=U(r[i],wi,o*.40625|0))}}function Mi(t,e,n){let o=n%K/K,r=Qt(n/K)*dt,c=e[r]+(e[r+dt]-e[r])*o;for(let s=0;s<Y;){r++;let i=c;c=e[r]+(e[r+dt]-e[r])*o;let a=(c-i)/K;for(let u=0;u<K;u++,s++,i+=a)t.level[s]=ct(t.level[s]+i),t.light[s]+=i*.0012}}function Ti(t,{active:e,palette:n,roughness:o,baseLight:r,bow:c},s,i){let{table:a,soft:u,haze:l}=n,f=e.filter(p=>p.wash);for(let p=0,h=0;p<St;p++){s.filter.fill(0),s.level.fill(0),s.light.fill(0);for(let d=0;d<e.length;d++)Fi(s,e[d],p);c&&Mi(s,c,p);for(let d=0;d<Y;d++){let x=s.level[d],b=s.filter[Qt(d/K)],y=i[h+d]-128,m=x+128+y*o|0,g=b>115?l[m]:b>30?u[m]:a[m];b>140&&(g=U(g,l[m+65],b-140|0)),s.rgb[d]=g}for(let d of f)Ri(d,s.rgb,i,h);for(let d=0;d<Y;d++,h++){let x=s.light[d],b=i[h]-128,y=bt(256,Kt(0,r+x*235+b*.28|0));t[h]=U(xi,s.rgb[d],y)}}}function Ir(){let t=new Float32Array(dt*te),e={table:new Uint32Array(2048),soft:new Uint32Array(2048),haze:new Uint32Array(2048)},n=new Uint8Array(kr),o=Eo(90210);for(let i=0;i<kr;i++)n[i]=o()*256;let r,c;function s(i,a){i.variation!==r&&(r=i.variation,c=r&&gr(r,Ao));let u=gi(t,i.bows),l=re(i).map(({id:x,weight:b})=>{let y=c?.(x,Rr[x]);return{id:x,weight:b,alpha:Math.round(b*256),ink:pi(x,y?.palette),cut:y}});a&&l.length>1&&(a.blend=l.map(({id:x,weight:b})=>({pattern:se[x-1],weight:b})));let f=se[(i.progress<.5?i.from:i.id)-1],p=.049+.171*(l.find(x=>x.id===5)?.weight??0),h=235+i.accent*117,d=Ei(l,e,i.travel);return{pattern:f,active:l,palette:d,roughness:p,baseLight:h,bow:u}}return{prepare:s,grain:n,samples:On,pressure:Mr,movingDiscs:Tr}}function Sr(){let t=[],e=Ai(),{prepare:n,grain:o}=Ir();return(r,c,s,i)=>{let a=n(r,i);return a.active.forEach((u,l)=>{let f=t[l]??={grid:mi(),tint:new Float32Array(Y)};vi(f.grid,u.id,r,u.cut),u.grid=f.grid,u.wash=[2,4,5,9].includes(u.id)?f.tint:null}),Ti(c,a,e,o),a.pattern}}var zr=`#version 300 es
precision highp float;
precision highp int;
const int rows = ${te};
const int spacing = ${K};
const int height = ${St};
const int width = ${Y};
const int capacity = ${se.length};
uniform int ids[capacity];
`,Ii=zr+`
uniform highp sampler2D noiseTable, pressure;
uniform float u, flow, h;
uniform vec2 modes[5];
uniform vec3 shape[5];
uniform vec3 discs[25];
uniform int discCount;
uniform float change;
uniform vec4 axes[capacity], bends[capacity], folds[capacity], fronts[4];
uniform vec3 split, shapes[4];
out uvec2 field;

float grain(int k) {
  return texelFetch(noiseTable, ivec2(k & 255, (k >> 8) & 15), 0).r;
}
float jitter(float x) {
  int i = int(floor(x));
  return mix(grain(i), grain(i+1), smoothstep(0., 1., fract(x)));
}
float fibre(float x) {
  return .5*jitter(x) + .25*jitter(2.*x) + .15*jitter(4.*x) + .1*jitter(8.*x);
}
float angle(float y, float x) {
  if (x == 0.) return sign(y) * 1.57079632679;
  return atan(y, x);
}
float wave(float d) {
  float p = d * 1024.;
  int i = int(floor(p));
  if (i < 0 || i+1 >= textureSize(pressure, 0).x) return 0.;
  return mix(texelFetch(pressure, ivec2(i,0), 0).r,
             texelFetch(pressure, ivec2(i+1,0), 0).r, fract(p));
}

void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  int id = ids[at.y / rows];
  vec2 point = (vec2(at.x, at.y % rows)*float(spacing) - .5*vec2(width,height))/float(width);
  float X = point.x, Y = point.y;
  float radius = length(point), theta = angle(Y,X);
  float bass = shape[0].x, roll = shape[0].y, depth = shape[0].z;
  float lead = shape[1].x, lift = shape[1].y, song = shape[1].z;
  float chord = shape[2].x, tilt = shape[2].y, span = shape[2].z;
  float pluck = shape[3].x, flick = shape[3].y, tug = shape[3].z, beat = shape[4].z;
  float w = sin(u*.63), sway = sin(u*.46), bend = .18*w + .09*h;
  float slant = .16*lead + .11*tilt + .04*pluck;
  float stretch = .23*bass - .19*span + .11*lift;
  float axis = id == 7 ? 0. : (id == 2 || id == 4 || id == 9 ? .65 : .16);
  float turn = axis * (.035*sin(u*.53) + .026*h);
  vec2 delta = point - axis*vec2(.018*sin(u*.61) + .0025*modes[1].x + .002*modes[2].y,
                                  .014*sin(u*.84) + .002*modes[1].y);
  float strand = axis*(.003*sin(Y*15.+u) + modes[3].y*sin(Y*61.-u)*.00065);
  float weave = (lead*sin(Y*10.) + lift*cos(Y*10.))*.048 +
    .022*(pluck*sin(Y*24.) + flick*cos(Y*24.)) + .017*beat*sin(Y*39.);
  float x = delta.x*cos(turn) - delta.y*sin(turn) + strand;
  float y = delta.y*cos(turn) + delta.x*sin(turn);
  int layer = at.y / rows;
  float extent = change*change;
  if (change > 0. && id != 7) {
    vec4 a = axes[layer], b = bends[layer], f = folds[layer];
    float px = x*a.x-y*a.y, py = y*a.x+x*a.y;
    x = px + change*(.14*a.z+.34*b.x*py) + extent*.058*sin(py*(6.+12.*b.y)+b.z+5.*px);
    y = py + change*(.09*a.w+.32*b.w*px) + extent*.052*cos(px*(9.+9.*f.x)+f.y-4.*py);
  }
  float r = (id == 7 ? radius : length(vec2(x,y))) + 1e-6;
  float knot = 3.*theta + 9.*(radius+1e-6), comb = X*59.+Y*20.;
  float motion = (id == 7 ? 0. : .58*dot(modes[0], vec2(cos(19.*radius),sin(19.*radius)))) +
    .46*dot(modes[1], vec2(sin(knot),cos(knot))) + 1.3*dot(modes[2], vec2(x,y)) +
    .24*dot(modes[3], vec2(sin(comb),cos(comb))) +
    .19*dot(modes[4], vec2(sin(75.*radius),cos(75.*radius)));

  float s = 0., shade = 0.;
  switch (id) {
    case 1: { // Accretion
      float fold = .08 + .048*depth + .028*chord + .018*lead;
      float px = abs(x + .27*weave) - fold;
      float a = angle(y,px) + sin(y*(3.+bend+.48*roll+.22*lift))*(2.+.24*span+.085*beat);
      float den = cos(a);
      s = 89.*px*den/(den*den+.0005) - 1.65*jitter(y*13.) - .5*sin(y*65.);
      shade = -.66*radius;
      break;
    }
    case 2: { // Stains
      float warp = x + .01*sin(y*5.+u) + .01*h*sin(x*13.) + weave +
        .042*span*sin(x*8.+y*4.) + .04*bass*cos(y*9.);
      float weft = y + .008*cos(x*10.+u) + .048*roll*sin(x*12.) + x*slant;
      s = 239.*warp + 2.*jitter(warp*55.);
      shade = weft*130. + jitter(x*9.+y*5.)*.7;
      break;
    }
    case 3: { // Mitosis
      float py = y+.31+.009*sway;
      float f = py*(20.+.34*h) + .1*w + 2.9*stretch*y + .34*roll +
        .82*(lead*cos(x*9.)+lift*sin(x*9.)) + .31*pluck*cos(x*24.) + .19*beat*sin(x*16.);
      if (change > 0.) {
        vec2 offset = vec2(x,y)-vec2(.24,.2)*split.xy;
        f = mix(f, 5.+(16.+9.*bends[layer].y)*length(offset) +
          2.7*folds[layer].z*sin(10.*x+6.*y+split.z),.9*extent);
      }
      float den = cos(f);
      s = 70.*length(vec2(x+slant*y, py-.085*depth-.047*chord)) - 4.*fibre(abs(x)*8.) -
        2.4*sin(f)*den/(den*den+.004);
      break;
    }
    case 4: { // Halo
      float py = y-.16+.098*depth-.044*lift+.014*beat, px = x+slant*.57+.2*weave;
      float d = length(vec2(px*(1.+stretch*.55),py))+1e-5;
      s = 71.*(2.*d + (py+px*(.09*lead+.07*chord))/d *
        (1.+bend*.27+.11*roll+.033*tug)) - .57*jitter(py*37.);
      shade = radius;
      break;
    }
    case 5: { // Separation
      float th = angle(y,x);
      float ring = r-.238-.014*w-.051*bass-.005*cos(3.*th+u)*h -
        .042*(lead*cos(3.*th)+lift*sin(3.*th)) - .021*pluck*sin(7.*th+u) -
        .033*(tilt*cos(2.*th)+chord*sin(2.*th));
      shade = ring/(1.+.36*roll+.22*beat);
      float v = abs(shade) < .06 ? x : y;
      s = v*140. + 10.*fibre(x*37.+3.*jitter(y*49.)) + 4.*sin(y*88.+x*19.);
      break;
    }
    case 6: { // Butterfly
      float wing = .04+.055*span+.038*bass+.023*lift;
      float fx = x+.18*weave, px = abs(fx);
      if (change > 0.) {
        vec4 f = folds[layer];
        float crease = abs(fx+.25*f.z*y)-.14-.075*cos(y*(9.+7.*f.x)+f.w);
        px = mix(px,abs(crease)*1.5,extent);
      }
      px -= wing;
      float py = y+.1+.054*roll-.025*beat+.03*chord;
      float a = angle(py,px) + 1./cos(px*(3.+bend+.27*lead+.2*tilt));
      float den = cos(a);
      s = 56.*(px+.4)*den/(den*den+.0008) - .9*jitter(py*13.) - .44*sin(py*65.);
      shade = -.67*radius;
      break;
    }
    case 7: { // Bloom
      float lobes = clamp(.14*sin(u*.42)+.4*h+.38*tilt,-1.,1.);
      float open = r/(r+.1);
      float a = 8.*theta + u*.34 + .12*sin(3.*theta-u) + (2.3*lead+1.7*tilt)*open +
        1.38*lift*sin(r*13.) + .55*flick*sin(4.*theta);
      float petals = sin(a)*(1.-abs(lobes)) + max(lobes,0.)*sin(11.*theta-u) +
        max(-lobes,0.)*sin(5.*theta+u);
      float d = r-open*((.067+.029*bass+.018*song+.012*beat)*petals +
        .019*pluck*sin(16.*theta+u) + .028*roll*cos(3.*theta-r*12.));
      if (change > 0.) {
        float earliest = 2.;
        for (int j=0; j<4; j++) {
          vec4 p = fronts[j];
          vec3 s = shapes[j];
          vec2 v = vec2(x,y)-p.xy;
          float dx = v.x*p.z-v.y*p.w, dy = v.x*p.w+v.y*p.z;
          float q = dx + s.x*dy + .045*sin(s.z*dy);
          earliest = min(earliest,sqrt(q*q+.48*dy*dy)+s.y);
        }
        d = mix(d,earliest,.91*extent);
      }
      float push = wave(d);
      s = (d-flow*.155)*96. + open*((jitter(Y*170.)-.5)*.51*.48-.22*cos(y*107.)-1.55*push);
      shade = -.69*radius + .21*abs(push);
      break;
    }
    case 8: { // Friction
      float px = x*10., py = y*10.;
      float d = length(vec2(px-2.-sway*.34+1.15*lead+.88*span,py+1.+1.1*lift))
        -2.4-.14*h-.78*bass-.29*beat;
      float l = px-py*py*py*(.05+.036*tilt)+.8+roll;
      float m = py+exp(min(5.,px+3.+chord))*.1-sin(px*2.)*(.2+.46*tug)-.5;
      float n = py-px*px*(.1+.06*chord)+.4*pluck;
      s = (d < 0. ? d : l < 0. ? l : m < 0. ? m : n)*17.;
      shade = -.54*clamp(1.-min(abs(l),min(abs(m),abs(d)))*2.6,0.,1.);
      break;
    }
    case 9: { // Echoes
      float d = 2.;
      for (int i = 0; i < discCount; i++)
        d = min(d, length(vec2(x,y)-discs[i].xy)-discs[i].z);
      s = d*137.;
      shade = d;
      break;
    }
    case 10: { // Bubblegum
      float grid = sin((15.+bend+3.9*roll)*x+u*.27+1.1*lead+weave*9.) *
        sin((15.+4.2*chord)*y+lift+x*1.9*pluck) -
        cos((31.25+2.*h+14.*tilt)*x*y+u*.22+1.4*bass+.43*beat);
      s = (r*.25-grid)*12.+.2*jitter(x*37.+y*96.);
      break;
    }
  }
  float shift = id == 7 ? motion*min(1.,r*13.) : motion+u*.82;
  field = floatBitsToUint(vec2((s+shift)*64.,shade));
}`,Si=zr+`
uniform highp usampler2D grid, inks, paper;
uniform highp sampler2D bows;
uniform bool hasBow;
uniform int count;
uniform float weights[capacity];
uniform int alphas[capacity];
uniform float roughness, baseLight, zoom;
out vec4 colour;

ivec3 dye(ivec3 a, ivec3 b, int amount) {
  return (a*(256-amount)+b*amount) >> 8;
}
ivec3 ink(int index, int row) {
  return ivec3(texelFetch(inks, ivec2(index,row), 0).rgb);
}
vec2 field(ivec2 at) {
  return uintBitsToFloat(texelFetch(grid, at, 0).rg);
}
float bow(ivec2 at) {
  return texelFetch(bows, at, 0).r;
}
ivec3 wash(ivec3 rgb, int id, float tint, int alpha, int grain) {
  const ivec3 cloth = ivec3(40,105,135), scarlet = ivec3(233,54,82);
  const ivec3 stone = ivec3(35,63,97);
  if (id == 2) {
    ivec3 weft = ink(int(tint*64.) & 2047, 3);
    ivec3 dyeColour = dye(cloth, dye(rgb,weft,125),110);
    if (weft.r > 85 && grain > 195) dyeColour = dye(dyeColour,scarlet,76);
    return dye(rgb,dyeColour,alpha);
  }
  if (id == 4)
    return dye(rgb,ivec3(212,177,226),int(clamp(tint*1.25,0.,1.)*float(alpha)*.515625));
  if (id == 5) {
    if (abs(tint) < .06) return dye(rgb,dye(stone,cloth,grain >> 2),alpha);
    if (tint < 0.) return dye(rgb,dye(stone,scarlet,min(256,rgb.r*2)),alpha);
  }
  if (id == 9) {
    if (tint > 0.) return dye(rgb,stone,alpha >> 2);
    if (tint < 0. && rgb.r > 32 && grain > 210)
      return dye(rgb,ivec3(163,76,50),int(float(alpha)*.40625));
  }
  return rgb;
}
void main() {
  vec2 at = vec2(gl_FragCoord.x, float(height)*zoom-gl_FragCoord.y);
  vec2 address = max(vec2(0.),at/zoom - .5);
  ivec2 pixel = ivec2(at) % ivec2(width,height);
  ivec2 cell = ivec2(address) / spacing;
  vec2 f = address / float(spacing) - vec2(cell);
  float level = 0., light = 0., rate = 0.;
  vec4 tints = vec4(0.);
  for (int i=0; i<count; i++) {
    int id = ids[i];
    float weight = weights[i];
    ivec2 a = cell + ivec2(0,i*rows), b = a + ivec2(1,0);
    vec2 left = mix(field(a),field(a+ivec2(0,1)),f.y);
    vec2 top = field(b), bottom = field(b+ivec2(0,1));
    vec2 right = mix(top,bottom,f.y);
    vec2 value = left + f.x*(right-left);
    float slope = max(abs(right.x-left.x),abs(bottom.x-top.x))/(zoom*float(spacing));
    rate += floor(min(255.,slope*5.))*weight;
    level += float(abs((int(value.x+32768.) & 2047)-1024))*weight;
    if (id == 2) tints.x = value.y;
    else if (id == 4) tints.y = value.y;
    else if (id == 5) {
      tints.z = value.y;
      light -= .36*clamp(1.-abs(abs(value.y)-.06)*15.,0.,1.)*weight;
    } else if (id == 9) tints.w = value.y;
    else light += value.y*weight;
  }
  if (hasBow) {
    float v = mix(mix(bow(cell),bow(cell+ivec2(0,1)),f.y),
                  mix(bow(cell+ivec2(1,0)),bow(cell+ivec2(1,1)),f.y), f.x);
    level = abs(level+v);
    light += v*.0012;
  }
  int grain = int(texelFetch(paper,pixel,0).r);
  float fleck = float(grain-128);
  int n = int(level+128.+fleck*roughness);
  ivec3 rgb = ink(n,rate>115. ? 2 : rate>30. ? 1 : 0);
  if (rate > 140.) rgb = dye(rgb,ink(n+65,2),int(rate-140.));
  for (int i=0; i<count; i++) {
    int id = ids[i];
    if (id==2 || id==4 || id==5 || id==9) {
      float tint = id==2 ? tints.x : id==4 ? tints.y : id==5 ? tints.z : tints.w;
      rgb = wash(rgb,id,tint,alphas[i],grain);
    }
  }
  int exposure = int(clamp(baseLight+light*235.+fleck*.28,0.,256.));
  colour = vec4(vec3(dye(ivec3(0),rgb,exposure))/255., 1.);
}`;var{PI:$e,sin:q,cos:yt,sqrt:Nn,atan2:un,min:Ro,max:Ur,tanh:zi,floor:jr}=Math,pn=2*$e,ie=(t,e,n)=>t+(e-t)*n,hn=(t,e,n)=>U(t,e,Math.round(256*n)),Dr=t=>t-jr(t),_i=ot("#d44430"),Ci=ot("#75c955"),Oi=ot("#164538"),Bn=t=>t.split(" ").map(e=>ot("#"+e)),Di=[null,["071c28 2bc8ad 1d6bac f7df91","20152e c24e62 9452ba edd4fb"],["ede8ce 186469 0a2545 b58e4a","f3d7ba 9d262c 472142 1f938d"],["071828 3cecbf 1a72ca fdeca9","260d23 ff536f e28b38 ffefa1"],["102538 189697 80afe9 fff5ca","3c1432 ff8665 c566ab ffedb4"],["0a1526 84e6f1 5b6be1 fde7ae","210d1b f58348 b93668 fff1ba"],["a2c3d0 095479 1c7572 fce270","f9c9a1 4f3269 b4445d ffe986"],["091725 34bbc6 1e45bd c7f494","240c1b ff3662 8e43dd ffc449"],["071115 af4cc8 3479cc f7e5ac","1a0a15 f74139 ca1c6f ffbe54"],["071115 124638 203355 329453","1a0a15 363618 561828 838d41"]].map(t=>t?.map(Bn)),Ui=Bn("100c28 ff906e 7350e6 f9dce9"),ji=Bn("e4ebc9 14765e 3d2774 e69514"),Ni=Bn("110b1a f90074 9c62df ffc790");function Bi(t,[e,n,o,r],c){let[,s,i,a]=c,u=n.tilt+1.4*o.curl,l=yt(u),f=q(u),p=.29*e.x,h=.135*e.y,d=.21+.1*o.pitch,x=.21+.18*r.reach;switch(t){case 1:{let b=[e,n,o,r].map((y,m)=>{let g=m*$e/2+u;return{x:.49*y.x+.26*yt(g),y:.25*y.y+.16*q(g),spin:(m%2?-1:1)*(1+.38*y.curl),pull:.48*y.pitch,size:.65+.6*y.reach}});return{angle(y,m){let g=0,v=0;for(let w of b){let k=y-w.x,A=m-w.y,F=w.size/(.004+k*k+A*A);g+=(-A*w.spin-k*w.pull)*F,v+=(k*w.spin-A*w.pull)*F}return un(v,g)+.24*q(13*(l*y+f*m)+o.tilt)},launch(y,m,g,v){let w=b[m%4],k=pn*g,A=(.06+.55*v)*w.size;y.x=w.x+A*yt(k),y.y=w.y+A*q(k),y.a=m%2?i:s,y.b=m%7?a:s,y.width=.75+.85*(1-v)}}}case 2:{let b=4+4*n.reach,y=6+6*r.reach;return{angle(m,g){let v=l*m+f*g,w=l*g-f*m;return u+1.35*q(b*v+o.tilt)+1.1*yt(y*w+3*n.curl*q(5*v))+.45*e.pitch},launch(m,g,v,w){let k=(g%5-2)*.19;m.x=1.8*(v-.5),m.y=k+.16*q(b*m.x+o.tilt)+.14*(w-.5),m.a=m.b=g%7===0?a:g%3===0?i:s,m.width=.65+.75*w}}}case 3:{let b=1.6+2.4*r.reach;return{angle(y,m){y-=p,m-=h;let g=y*l+m*f,v=m*l-y*f;return u+1.35*q(b*$e*v+1.75*q(4*g+o.tilt))+1.42*yt(4*g-3*v+r.tilt)+2.3*e.curl},launch(y,m,g,v){let w=(g-.5)*(3.2+2.7*e.reach)+o.tilt,k=(.19+.7*x)*(1+.46*yt(3*w+n.tilt))+.12*(v-.5),A=m%2?1:-1;y.x=.45*p+A*(1.26*k*yt(w)+.26*l),y.y=.45*h+A*(.84*k*q(w)+.18*f),y.a=A>0?s:i,y.b=m%6<2?a:A>0?s:i,y.width=.45+v*.51,y.length=.76+.74*v}}}case 4:return{angle(b,y,m,g){let v=b-p,w=y-h,k=un(w,v),A=Nn(v*v+w*w);return k+u+.94*q(3*k+9*A*o.curl)+.6*q(7*k+r.tilt)+.45*(m*f+g*l)},launch(b,y,m,g){let v=m*pn,w=(d+.15*g)*(1+.34*q(v*5+o.tilt)+.26*yt(v*3+r.tilt));b.x=p+1.48*w*yt(v),b.y=h+w*q(v),b.a=y%2?s:i,b.b=y%5?i:a,b.width=.55+.53*g,b.length=.4+1.2*g}};case 5:{let b=4+10*o.reach;return{angle(y,m){let g=y-p,v=m-h,w=Nn(g*g+v*v),k=un(v,g);return k+$e/2+1.1*r.curl+.78*q(k*3+n.tilt+b*w)+.35*q(5*k-u)},launch(y,m,g,v){let w=m/1150,k=u+pn*(m%5)/5+b*w*(.4+e.curl)+.6*q(pn*(m%3)/3)*r.pitch,A=(.055+.63*w)*(1+.28*yt(4*k+r.tilt))+.014*(g-.5);y.x=p+A*yt(k),y.y=h+A*q(k),y.a=m%5===0?a:m%2?s:i,y.b=m%5===0?s:a,y.width=1.1+1.7*v,y.length=.6+.95*v}}}case 6:{let b=.54*e.x,y=-.215+.086*e.y,m=4+4*o.reach,g=v=>.11+.12*q(m*v+n.tilt)+.12*r.x*v;return{angle(v,w){let k=v-b,A=w-y,F=Nn(k*k+A*A),z=.6*yt(m*v+n.tilt+1.7*w)+.2*q(11*v+r.tilt),S=Ur(0,Ro(1,.5+10*(g(v)-w))),E=S*Ro(1,(.065+.18*e.reach)/(F*F+.028)),R=ie(z,.45*q(5*v+o.tilt)+.32*r.curl,S);return un(ie(q(R),k/(F+.01),E),ie(yt(R),-A/(F+.01),E))},launch(v,w,k,A){let F=w<319;F?(v.x=b+(k-.5)*.39,v.y=y+(A-.5)*.31):(v.x=1.8*(k-.5),v.y=g(v.x)+.4*A),v.a=F?a:s,v.b=F?_i:i,v.width=.64+.4*A}}}case 7:{let b=5+10*o.reach;return{angle(y,m){let g=y*l+m*f,v=m*l-y*f;return u+$e*q(b*g+2.5*q(v*7+r.tilt))+1.54*yt(6*v+4*g+n.tilt)},launch(y,m,g,v){y.x=(g-.5)*1.68,y.y=.27*q(5*y.x+u)+(v-.5)*.55,y.a=m%2?s:i,y.b=a,y.length=.64+.78*v}}}case 8:{let b=.64*n.x;return{angle(y,m){let g=y-p,v=m-h,w=un(v,g),k=Nn(g*g+v*v);return w+.86*q(5*w+u+8*k*o.curl)+.55*q(3*w+r.tilt)+.77*n.pitch},launch(y,m,g,v){if(m<240)y.x=p+b*v*.24+.05*q(v*5)+(g-.5)*.03,y.y=h+.44*v,y.a=Ci,y.b=Oi;else{let w=pn*(m%8)/8+u+(.17+.64*r.reach)*(v-.5),k=(.015+g*.19)*(1+.44*q(3*w+r.tilt));y.x=p+k*yt(w),y.y=h+k*q(w),y.a=m%7===0?a:m%2?s:i,y.b=m%4?s:a}y.width=.8+.67*g,y.length=m<240?.46:.62+.58*v}}}case 9:return{angle(b,y){return $e/2+.8*q(8*b+u+q(5*y))+.55*yt(11*y+o.tilt)},launch(b,y){b.a=y%11?s:i,b.b=c[0]}}}}function Nr(t,e,n,o){let r=new Map;return(c,s)=>{let{id:i,points:a,grid:u}=c,l=r.get(i);if(l?.rules===s)return l;let[f,p,h,d]=s,x=(f.weight+p.weight+h.weight+d.weight)/4;if(!x)return c;let b=1-Ur(0,1-x)**1.7,y=.5+.5*zi(1.55*q(f.tilt+p.curl+2*h.pitch-d.x+Ro(8,i)*.72)),[m,g]=Di[i],v=i===2||i===6?ji:i===8?Ni:i===9?g:Ui,w=m.map((E,R)=>y<.5?hn(E,v[R],y*2):hn(v[R],g[R],y*2-1)),{angle:k,launch:A}=Bi(i,s,w),F=l?.grid??new Float32Array(u.length);for(let E=0;E<u.length;E+=2){let R=(E/2%t+.5-t/2)/e,T=(jr(E/(2*t))+.5)/e-.5,M=u[E],I=u[E+1],C=k(R,T,M,I);F[E]=ie(M,yt(C),b),F[E+1]=ie(I,q(C),b)}let z=l?.points??[],S={};for(let E=0;E<a.length;E++){let R=a[E],T=z[E]??={};S.x=(R.x-n/2)/o,S.y=R.y/o-.5,S.width=S.length=1,S.a=R.a,S.b=R.b,A(S,E,Dr((E+1)*.61803399),Dr((E+1)*.75487767)),T.x=ie(R.x,n/2+o*S.x,b),T.y=ie(R.y,o*(S.y+.5),b),T.limit=R.limit*ie(1,S.length,b),T.width=R.width*ie(1,S.width,b),T.a=hn(R.a,S.a,b),T.b=hn(R.b,S.b,b)}return l={id:i,grid:F,points:z,paper:hn(c.paper,w[0],b),rules:s},r.set(i,l),l}}var en=Object.freeze(["Turbulence","Journey","Prominence","Spill","Spiral","Windblown","Echoes","Fl\u014Dra"]),Io=[3,5,1,2,6,4,8,7],Hr=Object.freeze(Io.map(t=>en[t-1]));function So(t=!1){let e=Sn(en,Io,t);return n=>{if(n.before)for(let r of n.before)e(r);let o=e(n);return n.variation&&(o.variation=n.variation),o}}var Nt=1152,ae=648,fe=3840,ee=2160,ce=Nt/fe,_t=192,Ee=108,{floor:lt,ceil:tn,min:gt,max:Ct,sin:zt,cos:Ae,abs:le,sqrt:Ue,atan2:Ze,hypot:dn,PI:we}=Math,ke=2*we,Bt=t=>Ct(0,gt(1,t)),et=(t,e,n)=>t+n*(e-t),Br=t=>(t=Bt(t),t*t*(3-2*t)),Re=t=>t-lt(t),Lr=new Uint8Array([151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180]);function mn(t,e,n,o){let r=Lr[t+Lr[e&255]&255]&7,c=r<4?n:o,s=r<4?o:n;return(r&1?-c:c)+(r&2?-2*s:2*s)}var Mo=t=>t*t*t*(10+t*(6*t-15));function Pr(t,e){let n=lt(t),o=lt(e);t-=n,e-=o;let r=et(mn(n,o,t,e),mn(n+1,o,t-1,e),Mo(t)),c=et(mn(n,o+1,t,e-1),mn(n+1,o+1,t-1,e-1),Mo(t));return .5+.2535*et(r,c,Mo(e))}var Li=(Ue(3)-1)/2,Je=(3-Ue(3))/6;function To(t,e,n,o){let r=Ct(0,.5-n*n-o*o);return r*r*r*r*mn(t,e,n,o)}function Qe(t,e){let n=(t+e)*Li,o=lt(t+n),r=lt(e+n);t-=o-(o+r)*Je,e-=r-(o+r)*Je;let c=t>e?1:0,s=1-c;return .5+22.615325*(To(o,r,t,e)+To(o+c,r+s,t-c+Je,e-s+Je)+To(o+1,r+1,t-1+2*Je,e-1+2*Je))}function Pi(t,e,n){let o=e/_t,r=n/Ee,c=96-e,s=54-n;switch(t){case 1:{let i=Ze(86.4-n,38.4-e)+we/2,a=Ze(21.6-n,153.6-e)+we/2,u=dn(38.4-e,86.4-n)-dn(153.6-e,21.6-n),l=dn(c,s)-dn(134.4-e,86.4-n);return et(et(i,a,Br((u+70)/70)),a,Br((l+30)/40))}case 2:return ke*Qe(.5*o,.5*r);case 3:return ke*Qe((e+2100)/_t,r);case 4:return Ze(s,c)+Ze(s+zt(n),c+zt(n))*Qe(e*8,n*8);case 5:return Ze(s,c)+1.9*Pr(o*5,r*5);case 6:{if(dn(e-142,n-20)<20)return Ze(n-20,e-142)+we/2;let i=Pr((o+1)*2,(r+1)*2);return r>.6?(i-.5)*we*.5:ke*i}case 7:return ke*Qe(o*2,r*2);case 8:{let i=(Qe(le(o-.5)*5,(r-.5)*5)-.5)*we;return o<=.5?we-i:i}case 9:return ke*Qe(o*8,r*8)}}function*qi(t){let e=new Float32Array(_t*Ee*2);for(let n=0;n<_t*Ee;n++){n&&n%1024===0&&(yield);let o=Pi(t,1+n%_t,1+lt(n/_t));e[2*n]=Ae(o),e[2*n+1]=zt(o)}return e}var Yt=[0,1200,1e3,2e3,3800,1150,1200,300,1600,2400],Ln=[0,700,500,700,800,800,3600,800,500,360],Wr=["#000000","#242b36","#e6e3e0","#141f29","#856b91","#1c1c14","#cce6f2","#30293d","#130a05","#130a05"].map(ot),Gi=["000000","a366cc 8ac7e0","de292b 00599c 29171f e8d16b","e34252 ccad4f","6bb5b8 7d819d","e6cc80 80cc4d","ccb333 db3357 33b3cc 4780bd","33b3cc 4780bd c22942 e0b33d","9c1926 ad6206 751536 410c07 28a129 83dbbf 0b2614","092004 6a2c20"].map(t=>t.split(" ").map(e=>ot("#"+e))),Hi=t=>t===2||t===6;function Wi(t,e,n,o){let r=fe*n,c=ee*o,s=Gi[t],i=e%2,a=s[i],u=a,l=1;if(t===1&&(a=s[0],u=s[1]),t===2&&(a=u=s[e%4],l=[28,16,8,20][e%4]),t===5&&(r=fe/2+2*e*Ae(e*.1),c=ee/2+2*e*zt(e*.1)),t===6){let f=e<320;f?(r=e<270?2600+480*n:2400+200*n,c=160+480*o):c=ee*(.66+.34*o),a=s[f?0:2],u=s[f?1:3],l=28}if(t===7&&(a=s[2*i],u=s[2*i+1]),t===8){let f=e<=Yt[t]*.1,p=!f&&e<=Yt[t]*.15;r=fe*(.5+(n-.5)*(p?.02:.3)),c=ee*((f?.6:p?.68:.48)+(o-.5)*(f?.05:p?.4:.2)),a=f||p?s[f&&e%11===0?5:4]:s[e%13===0?2:e%8===0?1:0],u=s[f||p?6:3]}return t===9&&(a=s[e%13===0?1:0],u=Wr[t]),{x:r,y:c,a,b:u,width:l,limit:1}}function*Xi(t,e){let n=131,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[];for(let c=0;c<e;c++)c%512===0&&(yield),r.push(Wi(t,c+1,o(),o()));return r}function zo(t,e,n,o,r,c,s,i,a){let u=n,l=o,f=r/(e.length/2-1);for(let p=0;p<e.length&&(e[p]=u*ce,e[p+1]=l*ce,p+2!==e.length);p+=2)for(let h=f;h>0;h-=12){let d=gt(h,12),x=Ct(0,gt(_t-1.001,u/20-.5)),b=Ct(0,gt(Ee-1.001,l/20-.5)),y=2*(lt(x)+_t*lt(b)),m=y+2*_t,g=Re(x),v=Re(b);i+=s*d*et(et(t[y],t[y+2],g),et(t[m],t[m+2],g),v),a+=s*d*et(et(t[y+1],t[y+3],g),et(t[m+1],t[m+3],g),v);let w=i*i+a*a;if(w>c*c){let k=c/Ue(w);i*=k,a*=k}u+=i*d,l+=a*d}}function*Ki(t,e,n){let r=fe/6,c=new Uint8Array(r*ee/6),s=new Float32Array((Ln[t]/5+1)*2);for(let i=0;i<Yt[t];i++){i%8===0&&(yield);let a=e[i];zo(n,s,a.x,a.y,Ln[t],1,.06,0,0);let u=(a.width+(t===2?10:6))/6,l=tn(u),f=0;t:for(;f<s.length;f+=2){let p=lt(s[f]/(6*ce)),h=lt(s[f+1]/(6*ce));if(p<0||p>=r||h<0||h>=ee/6)break;for(let d=-l;d<=l;d++)for(let x=Ct(-p,-l);x<=gt(r-1-p,l);x++)if(x*x+d*d<u*u&&c[p+x+(h+d)*r])break t}a.limit=Bt((f-2)/(s.length-2));for(let p=0;p<f;p+=2)c[lt(s[p]/(6*ce))+r*lt(s[p+1]/(6*ce))]=1}}function*Yi(t){let e=yield*qi(t),n=yield*Xi(t,Ct(...Yt));return Hi(t)&&(yield*Ki(t,n,e)),{id:t,grid:e,points:n,paper:Wr[t]}}var nn=(t,e,n)=>U(t,e,Math.round(n*256)),Xr=ot("#fff8dc"),Pn=48;function qr(t){let e,n,o,r,c=[],s=new Float32Array(_t*Ee*2),i={grid:s,strands:c};return(a,u,l,f)=>{let p=[a.id,u.id,l].join("/");if(p===e&&f===n&&a===o&&u===r)return i;o=a,r=u,n=f,e=p;for(let g=0;g<s.length;g++)s[g]=et(a.grid[g],u.grid[g],l);f&&f.steer(s,_t,Ee);let h=g=>(a.id===g?1-l:0)+(u.id===g?l:0),d=h(2)+h(6),x=1.9+h(3)*5.6+h(4)*.6+h(8)*1.7+h(9)*3.4,b=1+h(3),y=.06+.04*h(3),m=Ct(Yt[a.id],Yt[u.id]);i.speed=b,i.force=y,c.length=m;for(let g=0;g<m;g++){let v=a.points[g],w=u.points[g],k=c[g]??={},A=Ln[a.id]*v.limit,F=Ln[u.id]*w.limit,z=et(A,F,l),S=et(v.x,w.x,l),E=et(v.y,w.y,l),R=Re((g+1)*.61803399);k.strength=et(+(g<Yt[a.id]),+(g<Yt[u.id]),l)*Bt(z*.04),k.strength*=Bt(1+gt(S,fe-S,E,ee-E)/60),k.strength*=k.strength,g>=Yt[7]&&h(7)&&(k.strength*=1-h(7)),k.phase=R,k.a=nn(v.a,w.a,l),k.b=nn(v.b,w.b,l),k.width=(et(v.width,w.width,l)+(1-d)*(x-1))*ce,k.x=S,k.y=E,k.length=z,k.vx=h(9)*R,k.vy=(h(8)+h(9))*Re(R*71),f&&f.launch(k,g,fe,ee),t&&k.strength>0&&(k.path??=new Float32Array(2*Pn+2),zo(s,k.path,k.x,k.y,k.length,b,y,k.vx,k.vy))}return i}}var Fe=18,De=Nt/Fe+1;function Vi(){let t=new Float32Array(De*(ae/Fe+1)*2);return({travel:e,harmony:n,currents:o})=>{for(let r=0;r<t.length;r+=2){let c=r/2%De*Fe,s=lt(r/2/De)*Fe,i=8*zt(s*.012+e*1.6)+5*Ae(c*.007-e*.9)+n*54*zt(s*.008),a=9*Ae(c*.009+e*1.2)+4*zt(s*.01-e*1.3)+n*34*Ae(c*.006);for(let{part:u,pitch:l,age:f,power:p}of o){let h=c-(.14+.72*l)*Nt,d=s-(.5+.27*zt(ke*l))*ae,x=Ue(h*h+d*d);if(u===0||u===4){let b=(x-f*(u===0?180:480))/(u===0?130:65),y=p*(u===0?17:12)/((1+b*b)*(x+20));i+=h*y,a+=d*y}else if(u===1){let b=p*.36*Bt(1-x/340)**2;i-=d*b,a+=h*b}else if(u===3){let b=(h+.38*d-90*f)/85;a+=p*13*zt(2*b)/(1+b*b)}}t[r]=i,t[r+1]=a}return t}}function Gr(t,e,n){for(let o=0;o<t.length;o+=2){let r=t[o],c=t[o+1],s=Ct(0,gt(De-1.001,r/Fe)),i=Ct(0,gt(ae/Fe-.001,c/Fe)),a=2*(lt(s)+lt(i)*De),u=a+De*2,l=Re(s),f=Re(i);e[o]=r+et(et(n[a],n[a+2],l),et(n[u],n[u+2],l),f),e[o+1]=c+et(et(n[a+1],n[a+3],l),et(n[u+1],n[u+3],l),f)}}function $i(){let t;function e(o,r,c,s,i){for(let a=Ct(0,tn(r-c));a<=gt(ae-1,r+c);a++)for(let u=Ct(0,tn(o-c));u<=gt(Nt-1,o+c);u++){let l=Bt(c-Ue((o-u)**2+(r-a)**2)),f=a*Nt+u;t[f]=U(t[f],s,lt(i*l))}}function n(o,r,c,s,i,a,u){let l=le(c-o)<le(s-r),f=l?r:o,p=l?o:r,h=l?s:c,d=l?c:s;if(f>h){let v=f;f=h,h=v;let w=p;p=d,d=w}if(h-f<.001||u<1)return;let x=(d-p)/(h-f),b=.5*i*Ue(1+x*x),y=l?Nt:ae,m=l?1:Nt,g=gt(l?ae:Nt,tn(h));for(let v=Ct(0,tn(f));v<g;v++){let w=p+x*(v-f),k=l?v*Nt:v;if(b<.5){let A=lt(w);if(A<0||A+1>=y)continue;k+=A*m;let F=u*2*b;t[k]=U(t[k],a,lt(F*(1-w+A))),t[k+m]=U(t[k+m],a,lt(F*(w-A)))}else{let A=Ct(0,tn(w-b-.5)),F=gt(y-1,w+b+.5);k+=A*m;for(let z=A;z<=F;z++,k+=m)t[k]=U(t[k],a,lt(u*gt(1,b+.5-le(z-w))))}}}return{line:n,dot:e,target(o){t=o}}}var qn={cols:_t,rows:Ee,segments:Pn,scale:ce,mesh:Fe,stride:De,echoes:Yt[7]};function Kr(t=!0){let e=Vi(),n=new Map,o=qr(t),r=qr(t),c=new Map([...Io,9].map(f=>[f,Yi(f)]));function s(f){let p=c.get(f).next();p.done&&(n.set(f,p.value),c.delete(f))}let i=Nr(_t,Ee,fe,ee);function a(f,p){for(;c.has(f);)s(f);let h=n.get(f);return p?i(h,p):h}function u(){if(!c.size)return;let f=performance.now()+.7,p=c.keys().next().value;do s(p);while(c.has(p)&&performance.now()<f)}function l(f,p,h,d,x,b,y,m){let g=M=>(M===d?1-b:0)+(M===x?b:0),v=g(5),w=g(3),k=g(7),A=g(2)+g(6),F=g(6)+k,z=1.3+.32*w+.34*v+.62*k+.6*g(8),S=h.currents.filter(M=>M.part===0),E=h.currents.filter(M=>M.part===4),R=h.accent*(m?1:.29),{strands:T}=f;for(let M=0;M<T.length;M++){let I=T[M];if(!I.strength)continue;I.t=Re(I.phase+h.travel*.32),I.alpha=256*y*I.strength;let C=0,W=0,L=0;for(let tt of S){let $=le(I.phase-tt.pitch),Q=tt.power*Bt(1-gt($,1-$)*7);Q>C&&(C=Q,W=tt.age*.44)}for(let tt of E){let $=le(I.phase-tt.pitch);L+=tt.power*Bt(1-12*gt($,1-$))}I.burst=C,I.front=W,I.split=gt(1,L)}return{...f,map:p,spiral:v,silk:w,echo:k,thick:A,midColour:F,saturation:z,light:R,weight:g,bass:d===9?[]:S}}return(f,p,h)=>{let d=f.from||f.id,x=f.progress===0?d:f.id,b=f.progress,y=e(f),m=a(d,f.variation),g=d===x?m:a(x,f.variation),v=nn(m.paper,g.paper,b),w=[];if(d===8||x===8){let A=a(9,f.variation);w.push(l(r(A,A,1),y,f,9,9,1,(d===8?1-b:0)+(x===8?b:0),p))}w.push(l(o(m,g,b,f.field),y,f,d,x,b,1,p));let k=mr(en[d-1],en[x-1],b,h);return!t&&!p&&u(),{title:k,paperColour:v,layers:w}}}function Yr({bass:t,strands:e,weight:n},o){for(let{age:r,power:c,pitch:s}of t){let i=.14+.72*s,a=.5+.27*zt(ke*s),u=fe*et(i,.5+.3*(i-.5),n(8)),l=ee*(a+n(8)*(.48-.8*a)+n(6)*(.78-.7*a));for(let f=0;f<18;f++){let p=f*2.4,h=nn(e[f].a,Xr,.25);o(u+Ae(p)*f*6,l+zt(p)*f*6,Ae(p),zt(p),h,r*(.42+.005*f),c)}}}function Vr(){let t=Kr(),{line:e,dot:n,target:o}=$i(),r=new Float32Array(2*Pn+2),c=new Float32Array(r.length);function s(i){let{grid:a,strands:u,map:l,spiral:f,silk:p,echo:h,thick:d,midColour:x,saturation:b}=i;for(let y=0;y<u.length;y++){let m=u[y];if(!m.strength)continue;let{t:g,alpha:v,burst:w,front:k,split:A}=m,F=m.path.length-2;Gr(m.path,r,l);let z=r[0],S=r[1];f&&n(z,S,1.8,m.a,v*f*(.85+.15*Ae(g*ke)));let E=0,R=0,T=z,M=S;for(let I=2;I<=F;I+=2){let C=r[I],W=r[I+1],L=(I-1)/F,tt=1-le(2*L-1),$=Bt(1-le(L-k)*4)*w,Q=Bt(1.25-le(Re(g-L*.68+.5)-.5)*2.5),st=i.light+.4*$,ut=nn(nn(m.a,m.b,et(L,tt,x)),Xr,Bt(st)),At=tt*(1-f-d-h)+f*(1-L)*.65+d+h*.85,xt=v*gt(1,At*b*(.2+Q+$+d*.36));if(e(z,S,C,W,m.width,ut,xt),A>0){let nt=zt(L*we)*A*(y%2?1:-1),X=C+nt*10,pt=W-nt*7;e(T,M,X,pt,.84,ut,xt*A*.7),T=X,M=pt}if(h&&y<Yt[7]){let nt=Ue((C-z)**2+(W-S)**2)||1,X=(C-z)/nt,pt=(W-S)/nt;if(I>2)for(let wt=1;wt<=10;wt++){let _=.13*(wt*4.7)**2*ce;e(z+E*_,S+R*_,C+X*_,W+pt*_,.86,ut,xt*h*(1-wt/11)*.93)}E=X,R=pt}z=C,S=W}}Yr(i,(y,m,g,v,w,k,A)=>{zo(a,c,y,m,820,1+p,.06,g,v),Gr(c,r,l);for(let F=2;F<r.length;F+=2){let z=k-(F-1)/(2*Pn);if(z<0||z>.55)continue;let S=A*Bt(z*60)*(1-z/.55);e(r[F-2],r[F-1],r[F],r[F+1],1.1,w,256*S)}})}return(i,a,u=!1,l)=>{o(a);let{title:f,paperColour:p,layers:h}=t(i,u,l);a.fill(p);for(let d of h)s(d);return f}}var{scale:Zi,mesh:Ji,segments:_o}=qn,Co=32,Oo=_o+4,$r=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D launches;
const int perRow = ${Co};
const int steps = ${_o};
const int halfSteps = steps / 2;
const float scale = ${Zi};
vec4 recordAt(int strand, int slot) {
  return texelFetch(launches, ivec2((strand % perRow) * 4 + slot, strand / perRow), 0);
}
float unit(float v) { return clamp(v, 0., 1.); }
`,Gn=Array.from({length:_o/4+1},(t,e)=>"route"+e),Qi=$r+`
uniform highp sampler2D field;
uniform highp sampler2D currentMap;
${Gn.map(t=>"out vec4 "+t+";").join(`
`)}

vec2 sampleGrid(highp sampler2D grid, vec2 uv) {
  vec2 loc = clamp(uv, vec2(0.), vec2(textureSize(grid, 0)) - 1.001);
  ivec2 p = ivec2(loc);
  vec2 f = fract(loc);
  vec2 lo = mix(texelFetch(grid, p, 0).xy, texelFetch(grid, p + ivec2(1,0), 0).xy, f.x);
  vec2 hi = mix(texelFetch(grid, p + ivec2(0,1), 0).xy, texelFetch(grid, p + ivec2(1), 0).xy, f.x);
  return mix(lo, hi, f.y);
}

void main() {
  int strand = gl_VertexID / 2;
  int start = (gl_VertexID % 2) * halfSteps;
  vec4 seed = recordAt(strand, 0);
  vec4 style = recordAt(strand, 1);
  vec2 limits = recordAt(strand, 3).zw;
  vec2 position = seed.xy, velocity = seed.zw;
  gl_Position = vec4(0., 0., 0., 1.);
  gl_PointSize = 1.;
  vec2 prev = vec2(0.);
  for (int k = 0; k <= start + halfSteps; ++k) {
    if (k >= start) {
      vec2 p = position * scale;
      p += sampleGrid(currentMap, p / ${Ji}.0);
      int i = k - start;
      if (i == halfSteps) ${Gn.at(-1)} = vec4(p, 0., 0.);
      else if ((i % 2) == 0) prev = p;
      ${Gn.slice(0,-1).map((t,e)=>`else if (i == ${e*2+1}) ${t} = vec4(prev, p);`).join(`
      `)}
    }
    if (k == start + halfSteps) break;
    for (float left = style.x; left > 0.; left -= 12.) {
      float dt = min(12., left);
      velocity += limits.y * dt * sampleGrid(field, position / 20. - .5);
      float m = dot(velocity, velocity);
      if (m > limits.x * limits.x) velocity *= limits.x / sqrt(m);
      position += velocity * dt;
    }
  }
}
`;var tc=$r+`
uniform highp sampler2D paths;
uniform vec2 size;
uniform float zoom;
uniform vec4 weights;  // spiral, thick, echo, mid-colour
uniform vec2 light;    // saturation, accent
uniform int first, copies, branches, dots;
flat out vec4 edge;
flat out vec4 ink;
flat out int axis;

vec2 pointAt(int strand, int k) {
  // Transform feedback packs each half into 13 vec4s viewed as 26 RG texels.
  int index = k < halfSteps ? k : k + 2;
  return texelFetch(paths, ivec2((strand % perRow) * ${Oo} + index, strand / perRow), 0).xy;
}
vec2 tangent(vec2 v) { float d = length(v); return d > 0. ? v / d : vec2(0.); }
vec3 unpackInk(float rgb) {
  return vec3((ivec3(int(rgb)) >> ivec3(0, 8, 16)) & 255);
}
vec3 blend(vec3 a, vec3 b, float f) {
  return floor(mix(a, b, floor(unit(f) * 256. + .5) / 256.));
}
void place(vec2 p) {
  gl_Position = vec4((p / size * 2. - 1.) * vec2(1., -1.), 0., 1.);
}
void main() {
  int strand = first + gl_InstanceID;
  vec4 style = recordAt(strand, 1); // step length, width, alpha, phase
  vec4 hits = recordAt(strand, 2);  // burst, front, fork, jet front or -1
  vec2 pigment = recordAt(strand, 3).xy;
  int q = gl_VertexID / 4 - dots;
  vec2 side = vec2(gl_VertexID & 1, (gl_VertexID >> 1) & 1);
  gl_Position = vec4(-2., -2., 0., 1.);
  if (style.z < 1.) return;
  if (q < 0) {
    vec2 p = pointAt(strand, 0);
    ink = vec4(unpackInk(pigment.x), style.z * weights.x * (.85 + .15 * cos(style.w * 6.2831853)));
    axis = 2;
    p *= zoom;
    float reach = 1.3 * zoom + .5;
    edge = vec4(p, reach, 0.);
    place(p + .5 + (side * 2. - 1.) * (reach + .01));
    return;
  }
  int k = q / copies, kind = q % copies;
  bool branch = kind == 1 && branches == 1;
  if ((branch && hits.z == 0.) || (kind > branches && k == 0)) return;
  float u = (float(k) + .5) / float(steps);
  float width = style.y;
  if (hits.w >= 0.) {
    float d = hits.w - u;
    ink = vec4(unpackInk(pigment.x), style.z * unit(d * 60.) * (1. - d / .55));
  } else {
    float mid = 1. - abs(2. * u - 1.);
    float crest = unit(1. - abs(u - hits.y) * 4.) * hits.x;
    float wave = unit(1.25 - abs(fract(style.w - u * .68 + .5) - .5) * 2.5);
    vec3 colour = blend(unpackInk(pigment.x), unpackInk(pigment.y), mix(u, mid, weights.w));
    float taper = mid * (1. - weights.x - weights.y - weights.z)
                + weights.x * (1. - u) * .65 + weights.y + weights.z * .85;
    ink = vec4(blend(colour, vec3(255, 248, 220), light.y + .4 * crest),
               style.z * min(1., taper * light.x * (.2 + wave + crest + weights.y * .36)));
  }
  if (ink.a < 1.) return;
  vec2 p = pointAt(strand, k), end = pointAt(strand, k + 1);
  if (branch) {
    vec2 offset = vec2(10., -7.) * hits.z * (strand % 2 == 0 ? -1. : 1.);
    if (k > 0) p += sin((u - 1. / float(steps)) * 3.14159265) * offset;
    end += sin(u * 3.14159265) * offset;
    width = .84;
    ink.a *= hits.z * .7;
  } else if (kind > branches) {
    float h = float(kind - branches);
    float d = .13 * (h * 4.7) * (h * 4.7) * scale;
    end += tangent(end - p) * d;
    p += tangent(p - pointAt(strand, k - 1)) * d;
    width = .86;
    ink.a *= weights.z * (1. - h / 11.) * .93;
  }
  if (ink.a < 1.) return;
  // Integration and collision limits stay in the original coordinates.
  // Rasterize each segment, fork and fan directly on the display grid.
  p *= zoom;
  end *= zoom;
  width *= zoom;
  // The major axis covers the half-open interval [ceil(start), ceil(end)).
  // Put integer brush samples at pixel centres, including on steep lines.
  axis = abs(end.x - p.x) < abs(end.y - p.y) ? 1 : 0;
  if (axis == 1) { p = p.yx; end = end.yx; }
  if (p.x > end.x) { vec2 tmp = p; p = end; end = tmp; }
  if (end.x - p.x < .001 || ceil(p.x) == ceil(end.x)) return;
  float slope = (end.y - p.y) / (end.x - p.x);
  float radius = .5 * width * sqrt(1. + slope * slope);
  edge = vec4(p, slope, radius);
  float j = ceil(side.x == 0. ? p.x : end.x);
  float centre = p.y + .5 + slope * (j - .5 - p.x);
  vec2 pos = vec2(j, centre + (side.y * 2. - 1.) * max(1.01, radius + .51));
  place(axis == 1 ? pos.yx : pos);
}
`;var{cols:t0,rows:e0,segments:n0,stride:o0,mesh:r0,echoes:s0}=qn;var i0=Oo*Co;var{sin:je,cos:Do,PI:Ne,sqrt:ec,min:Jr}=Math,bn=[null,[3,3],[8,3],[16,3],[6,4],[7,3],[8,3]],Qr=(t,e,n)=>t+(e-t)*n,Zr=t=>t*t*(3-2*t);function ts(t){let e=t.find(({id:c,weight:s})=>s>.5&&bn[c][0]%2),n=new Map;function o(c,s){s>0&&n.set(c,(n.get(c)??0)+s)}let r=1;if(e){let c=bn[e.id][0];if(e.weight>=.75){let i=(1-Jr(1,Math.abs(Ne/e.shape.angle-c)/c))*Zr(4*e.weight-3);return o(c,i),o(2*c,1-i),Array.from(n).flat()}r=Zr(3-4*e.weight),o(2*c,1-r)}for(let{id:c,shape:s,weight:i}of t){let a=bn[c][0];if(a%2){o(2*a,r*i);continue}let u=a%4===0?4:2,l=Math.max(u,Ne/s.angle),f=u*Math.floor(l/u),p=(l-f)/u;o(f,r*i*(1-p)),o(f+u,r*i*p)}return Array.from(n).flat()}function nc(t,e,n,o){let[r,c]=bn[t],s=Do(Ne/c);return{angle:Ne/r,centre:t===1?1:s/ec(s*s-je(Ne/r)**2),tilt:t===1?-Ne/6:0,scale:o&&t===1?1/e:(o&&t===4?1:1.2)/Jr(e,n),offset:0,dx:0,dy:0,twist:0}}var oc=[null,[2,3,0,1],[1,2,3,0],[0,1,2,3],[3,1,0,2],[2,0,1,3],[1,3,2,0]];function es(t,e,n,{variation:o,phrases:r,movingCenter:c,zoom:s=!0}){let i=nc(t,e,n,s);if(!o)return{shape:i};let[a,u,l,f]=oc[t].map(b=>o[b]),[p]=bn[t],h=[0,9+5*a.pitch,6+3*a.pitch,6-2.7*a.pitch,11+5*a.pitch,8-4*a.pitch,5+2*a.pitch][t],d=t%2?1:-1;i.angle=Ne/(p+a.weight*(h-p)),i.centre=Qr(i.centre,1.35+.27*u.x,u.weight),i.offset=.23*u.weight*je(u.tilt),s&&(i.scale*=1-.24*u.weight*u.reach),i.tilt+=.22*a.tilt*(r?1:a.weight),i.twist=d*(2+2.5*je(f.tilt))*f.weight**2,c&&(i.dx=f.weight*.42*f.x,i.dy=f.weight*.36*f.y);let x={colour:l.weight*f.weight,balance:.5+.5*je(l.tilt+f.pitch),harmonic:3+2.6*l.weight*je(l.tilt),curl:1.45*l.weight*l.curl,weft:l.weight*(l.pitch+l.reach),spread:l.weight,phase:f.tilt,lean:l.weight*l.x,lift:l.weight*l.y};return{shape:i,ink:x}}function ns(t,{turn:e,force:n,phase:o}){if(t.length===1)return t[0].shape;let r={...t[0].shape},c=t[0].weight,s=0;for(let{shape:i,weight:a}of t.slice(1)){s+=c*a,c+=a;for(let u in r)r[u]=Qr(r[u],i[u],a/c)}if(r.offset+=.24*s,e){let i=.35*Math.tanh(n[1]+.5*o[0]),a=e.x*Do(i)-e.y*je(i),u=e.x*je(i)+e.y*Do(i);r.tilt+=.14*a,r.twist+=.25*u,r.angle*=1+.08*u,r.offset+=.045*a}return r}var Uo=Math.sqrt(3)/2,rc=[[0,0],[0,2*Uo],[2,0],[.5,-Uo],[.5,Uo],[-1,0]],os=t=>[...new Set(t.map(e=>(Math.round(e/100)%12+12)%12))];function sc(t,e){let n=os(t),o=os(e),r=n.filter(u=>!o.includes(u)),c=o.filter(u=>!n.includes(u));if(!r.length&&!c.length)return[0,0];let s=0,i=0;for(let u of r.length?r:n)for(let l of c.length?c:o){let f=(l-u+12)%12;if(f===6)continue;let[p,h]=rc[Math.min(f,12-f)];s+=f<6?p:-p,i+=f<6?h:-h}if(Math.hypot(s,i)<1e-8)for(let u of[...r,...c]){let l=c.includes(u)?1:-1;s+=l*Math.cos(u*7*Math.PI/6),i+=l*Math.sin(u*7*Math.PI/6)}let a=Math.max(1,Math.hypot(s,i));return[s/a,i/a]}function Hn(t,e,n){let o=0,r=0;for(let{from:c,to:s,strength:i}of e){let a=n(c),u=n(s);if(a&&u){let[l,f]=sc(a,u);o+=i*l,r+=i*f}else{let{force:l,phase:f,harmony:p}=t,h=Math.hypot(p,...l.slice(0,4),...f.slice(0,4)),d=Math.sign(s-c)*i*Math.tanh(3*h);o+=d*Math.cos(p*2),r+=d*Math.sin(p*2)}}(o||r)&&(t.turn={x:o,y:r})}var{abs:Lt,floor:Dt,sin:at,cos:Vt,exp:ic,min:ue,max:Le,sqrt:Bo,PI:gn,fround:ne}=Math,sn=t=>t-Dt(t),rn=t=>t*t*(3-2*t),cc=t=>ue(1,Le(0,t)),Rt=(t,e,n)=>rn(cc((n-t)/(e-t))),Ot=(t,e,n)=>U(t,e,Math.round(n*256)),jo=t=>t.split(" ").map(e=>ot("#"+e));function Lo(t,e,n,o,r){let c=U(t[n],t[n+1],o),s=U(t[n+e],t[n+e+1],o);return U(c,s,r)}var ac=12.9898,fc=78.233,lc=43758.5453123;function Wn(t,e){return sn(at(t*ac+e*fc)*lc)}function Kn(t,e){let n=0;for(let o=0;o<5;o++,t*=2,e*=2){let r=Dt(t),c=Dt(e),s=rn(t-r),i=rn(e-c),a=Wn(r,c)*(1-s)+Wn(r+1,c)*s,u=Wn(r,c+1)*(1-s)+Wn(r+1,c+1)*s;n+=(a*(1-i)+u*i)/(2<<o)}return n}function on(t,e,n,o=!1){let r=jo(t),c=jo(e),s=jo(n);return i=>{if(!i)return r;let a=o?i.colour:1-(1-i.colour)**2;return r.map((u,l)=>Ot(u,Ot(c[l],s[l],i.balance),a))}}var Pe=[null,on("21262b 1c2e33 0f4747 0e4040 4d263b 462336","060c2b 10204a 38baac 175d86 f3cd96 a06f56","210925 412057 f0704a bd315c f7c0b8 9a93c9"),on("dbad66 c99633 c97038 145c94 148f61","e4fdcf 70f0df 3aadc2 201149 784cb3","ffe6b8 f3a35b d23942 351334 9e346d"),on("000000 c99633 c97038 875991 61c9ab","050919 95f2ce 2454ad b02366 ffc972","200d26 ffafa3 f4464d 6644ba 6ee6f2",!0),on("000000 6b269e 3805c7 265e8f faab0d fa590d bf2e00","030c20 a5ff89 3fcf8f 2b91db f7f5c8 7ddaf5 156391","10031c e7aaea bd6fea f633a2 ffe074 ff855a b22241"),on("ede6d1 b3b5b0 d6ab82","edffef 123863 058489","ffe7c2 501348 e23542"),on("f5e6db e65978 120308","caf9ea 1693ac 061338","ffe4a7 d81e50 281333")],Be=Uint16Array.from({length:578},(t,e)=>(34*e+1)*e%289),Me=Float32Array.from(Be,t=>t%41/41);function No(t,e,n){let o=Dt(t),r=Dt(e),c=Dt(n),s=rn(t-o),i=rn(e-r),a=rn(n-c),u=Be[(o+289)%289]+r,l=Be[(o+290)%289]+r,f=(c%289+289)%289,p=Be[(u+289)%289]+f,h=Be[(l+289)%289]+f,d=Be[(u+290)%289]+f,x=Be[(l+290)%289]+f,b=(Me[p]*(1-a)+Me[p+1]*a)*(1-s)+(Me[h]*(1-a)+Me[h+1]*a)*s,y=(Me[d]*(1-a)+Me[d+1]*a)*(1-s)+(Me[x]*(1-a)+Me[x+1]*a)*s;return b*(1-i)+y*i}function yn(t,e,n,o=!1){let r=No(t,e,n)/2+No(t*2+100,e*2+100,n*2+100)/4;return o?r+No(t*4+300,e*4+300,n*4+300)/8:r}function Xn(t,e,n){let o=Kn(t/n,e/n);return Kn(t*o,e*o)}function rs({id:t,size:e,stride:n,density:o}){let r=t===1,c=new Float32Array(e),s=new Float32Array(e),i=r&&new Float32Array(e);function a(l){if(c[l])return;let f=ne(l%n/o),p=ne(Dt(l/n)/o);c[l]=r?Xn(f*60+100,p*60+100,5):Xn(f*68,p*68,202),s[l]=r?Xn(f*40+11,p*40+11,5):Kn((f*40+gn)/100,(p*40+gn)/100),r&&(i[l]=Xn(f*20,p*20,5))}if(r){let l=Pe[1];return(f,p)=>{let[h,d,x,b,y,m]=l(p),g=f/2.2,v=2.5-Lt(f%20-10)/4;return(w,k,A)=>{a(A),p&&(w+=.09*p.spread*at(17*k+p.phase+p.curl*i[A]),k+=.06*p.weft*Vt(27*w+3*s[A]));let F=yn(w*20+i[A],k*20+i[A],g,!0);if(p&&Lt(F-.39-.07*p.lean)<.029*p.spread)return y;if(F<.3)return F<.25?m:y;let z=yn(w*40+11+s[A],k*40+11+s[A],g+1.1,!0);if(z<.34)return z<.24?b:x;let S=(w-.2)*20,E=(k-.2)*20;return at(S*S)-at(E*E)<Vt(v*S*E)*at(E)||yn(w*60+100+c[A],k*60+100+c[A],g,!0)<.3?d:h}}}let u=Pe[2];return(l,f)=>{let[p,h,d,x,b]=u(f),y=40-30*(f?.spread??0);return(m,g,v)=>{a(v);let w=yn(m*y+gn+s[v],g*y+gn+s[v],l/2),k=yn(m*68+c[v],g*68+c[v],l/2),A=Ot(Ot(d,h,Rt(.29,.35,k)),p,Rt(.59,.65,k)),F=Ot(b,x,Rt(.23,.27,w)),z=f?.26*f.spread*at(38*w+f.phase+12*(m*f.curl+g*f.weft)):0;return Ot(F,A,Rt(.38,.42,w+z))}}}function uc({size:t,stride:e,density:n}){let o=Pe[3],r=new Float32Array(t);return(c,s)=>{let i=s?.colour??0,[a,u,l,f,p]=o(s);return(h,d,x)=>{if(!r[x]){let F=ne(x%e/n),z=ne(Dt(x/e)/n);r[x]=1/Le(.05,Kn(16*F,16*z))}let b=c/2,y=h*16,m=d*16;s&&(y+=s.curl*at(m+b*.35),m+=s.weft*at(.5*y-b*.27));let g=s?.harmonic??3,v=1-Rt(0,.76,Bo(h*h+d*d)),w=Lt(at(y*y)-at(m*m)-at(b-10+y*m*r[x])),k=Lt(at(y-1.57)-Vt(m-b)-at(g*(y-1.57))+Vt(g*m*r[x]));k+=i*1.6*(1-Rt(0,.46,w));let A=Ot(a,f,v*(1-Rt(-.3,1,w)));return A=Ot(A,p,v*(1-Rt(-.2,.4,w))),A=Ot(A,l,1-Rt(-1.6,2.4,k)),Ot(A,u,1-Rt(-.2,.4,k))}}}var ss=16;function is(){let t=1,e=()=>(t=ne(t+ne(11.19)),sn(ne(ne(ne(at(t))*ne(43758.5453))+t)));return Array.from({length:160*ss},(n,o)=>{let r=o%160,c=e(),s=e(),i=e()*.5,a=e()*.5,u=e()*.03,l=e()*.1,f=e(),p=e(),h=r%17<2;return{a:c,b:s,x:i,y:a,r:r<=20?l:u,sx:h?f:1,sy:h?p:1,color:r%4}})}function pc(){let t=Pe[4],e=is(),n=192,o=300,r=new Uint32Array(n*n),c=new Uint32Array(r.length);return(s,i)=>{let[a,u,l,f,p,h,d]=t(i),x=[p,u,h,l],y=[h,l,d,f].map((m,g)=>Uint32Array.from({length:32},(v,w)=>Ot(m,x[g],Rt(-6,3,-w/10))));for(let m=0;m<ss;++m){c.fill(a);for(let v=160*m;v<160*(m+1);++v){let w=e[v],k=(w.x+.2*at(w.a*s*.3))*o,A=(w.y+.2*Vt(w.b*s*.3))*o;if(i){let T=2*gn*w.a+i.phase+s*.12,M=23+w.color*14+15*i.curl*Vt(3*T),I=1-(1-i.spread)**3;k+=I*(75+M*Vt(T)-k),A+=I*(50+.57*M*at(T*i.harmonic+w.color)-A)}let F=w.r*o*(1-(i?.spread??0)*.66),z=F/Le(.001,w.sy),S=Le(0,Dt(A-z)),E=ue(n,A+z+1),R=y[w.color];for(let T=S;T<E;T++){let M=(T-A)*w.sy;if(M*M>=F*F)continue;let I=Bo(F*F-M*M)/Le(.001,w.sx),C=Le(0,Math.ceil(k-I)),W=ue(n,k+I);for(let L=C;L<W;L++){let tt=(L-k)*w.sx,$=F-Bo(tt*tt+M*M);c[T*n+L]=R[ue(31,$*10|0)]}}}let g=Math.round(256/(m+1));for(let v=0;v<r.length;v++)r[v]=U(r[v],c[v],g)}return(m,g)=>{let v=ue(n-2,Lt(m+.1)*o),w=ue(n-2,Lt(g+.1)*o);return Lo(r,n,Dt(w)*n+Dt(v),256*sn(v)|0,256*sn(w)|0)}}}function hc(){let t=Pe[5];return(e,n)=>{let[o,r,c]=t(n),s=.08*(at(e/4)-1);return(i,a)=>{if(n){let f=i*(19+n.harmonic*5)+n.phase,p=a-.1+n.spread*.057*at(f),h=(Lt(p)-s)*50,d=n.spread*1.8*Vt(f+13*p*n.curl),x=Lt(h-d-2*Math.round((h-d)/2)),b=Lt(h+d-1-2*Math.round((h+d-1)/2)),y=ue(x,b),m=(1-Rt(.05,.15+.16*n.spread,y))*(1-Rt(9.2,9.5,h));return Ot(o,x<b?c:r,m)}let u=(Lt(a-.1)-s)*50,l=Math.round(u);return l>9?o:Ot(l%2?r:c,o,Rt(.05,.15,Lt(u-l)))}}}function dc(){let t=Pe[6];function e(s,i){let a=1/(3*(s*s+i*i)),u=s*a,l=-i*a,f=0,p=0;for(let h=1;h<=90;++h){let d=at(f),x=Vt(f),b=ic(p),y=(b-1/b)/2,m=(b+1/b)/2,g=x*x+y*y,v=x*m+d*x/g+u,w=-d*y+y*m/g+l;if((v-f)**2+(w-p)**2>2500)return h<=6?h===4?2:1:h<=30?3:2;f=v,p=w}return 1}let n=800,o=2*n,r=new Uint8Array(o*n);function c(s,i){s=Le(0,ue(o-1,s)),i=ue(n-1,i);let a=s+o*i;return r[a]||(r[a]=e(s/n-1.8,i/n))}return(s,i)=>{let a=[0,...t(i)],u=1.7+1.1*at(s*.125-.96),l=Vt(u),f=at(u);return(p,h)=>{i&&(p+=.08*i.spread*Vt(17*h+i.phase)+.07*i.lean,h+=.08*i.curl*at(p*3*i.harmonic)-.06*i.lift);let d=(1+(p+.4)*l-h*f)*n,x=Lt((p+.4)*f+h*l)*n,b=Dt(d),y=Dt(x),m=256*sn(d)|0;return U(U(a[c(b,y)],a[c(b+1,y)],m),U(a[c(b,y+1)],a[c(b+1,y+1)],m),256*sn(x)|0)}}}var cs=[null,rs,rs,uc,pc,hc,dc];var{sin:cn,cos:vn,PI:mc,sqrt:fs,abs:Yn,floor:pe,max:as,min:xn,tanh:qe}=Math,Po=960,qo=720,Ge=["p1","p2","p3","p4","p5","p6"],ls=[3,2,6,1,4,5],us=[0,410,820,820,510,960,670];function bc(t,e,n,o,{angle:r,centre:c,tilt:s,scale:i,offset:a,dx:u,dy:l,twist:f},p){let h=-cn(r),d=vn(r),x=c*c-1,b=s||l||f?n:Math.ceil(n/2);for(let y=0,m=0;y<b;++y){let g=(y+.5-n/2)*i-l;for(let v=0;v<o;v++){let w=(v+.5-e/2)*i-u,k=w*w+g*g,A=(Math.atan2(g,w)+s+f*k)/(2*mc),F=0,z=0;for(let M=0;M<p.length;M+=2){let I=A*p[M],C=2*Yn(I-Math.round(I));F+=C*p[M+1],z+=C*C*p[M+1]}let S=r*(F+.85*(z-F*F)),E=fs(k),R=E*vn(S),T=E*cn(S);for(let M=0;M<16;++M){T=Yn(T);let I=R*h+T*d;I>0&&(R-=2*I*h,T-=2*I*d);let C=(R-c)*(R-c)+(T-a)*(T-a);if(C<x&&C>1e-12)R=c+(R-c)*x/C,T=a+(T-a)*x/C;else if(I<=0)break}t[m++]=xn(1,Yn(R)),t[m++]=xn(1,Yn(T))}}return b}function yc(t){let e=us[t],n=e+2,o=new Uint32Array(n*n),r=cs[t]({id:t,size:o.length,stride:n,density:e}),c=ot("#ffce8d");return(s,i,a)=>{o.fill(0);let u=r(s.flow*3.8,a),l=gc(s,t),f=Math.round(180*s.accent);function p(h){if(o[h])return;let d=Math.fround(h%n/e),x=Math.fround(pe(h/n)/e),b=l(u,d,x,h);o[h]=i?U(b,c,f):b}return(h,d)=>{let x=h*e,b=d*e,y=pe(x)+pe(b)*n;return p(y),p(y+1),p(y+n),p(y+n+1),Lo(o,n,y,(x-pe(x))*256|0,(b-pe(b))*256|0)}}}function ps({waves:t,currents:e,force:n,phase:o,harmony:r},c){let s=new Float32Array(1024),i=new Float32Array(1024);for(let{at:d,power:x}of t){let b=d*1024;for(let y=as(0,pe(b-96));y<xn(1024,b+96);y++){let m=(y-b)/44;s[y]+=x*m*Math.exp(-m*m)}}for(let d of e){if(d.part!==3)continue;let x=[0,.42,.26,.53,.32,.18,.26][c],b=(.06+d.pitch*x)*1024;for(let y=as(0,pe(b-80));y<b+80;++y){let m=(y-b)/35;i[y]+=d.power*vn(5*m-10*d.age)*Math.exp(-m*m)}}let a=qe(n[1]),u=qe(o[1]),l=qe(Math.hypot(n[4],o[4])),f=.054*r+.023*qe(o[2]),p=.014*qe(n[2]);return{bass:s,plucks:i,a,b:u,kick:l,tilt:f,twist:p,bend:c===3?.55:1}}function gc(t,e){if(!t.currents.length&&!t.harmony)return(l,f,p,h)=>l(f,p,h);let{bass:n,plucks:o,a:r,b:c,kick:s,tilt:i,twist:a,bend:u}=ps(t,e);return(l,f,p,h)=>{let d=fs(f*f+p*p),x=.034*qe(n[xn(1023,pe(d*1024))]),b=.012*(r*cn(20*f)+c*vn(20*f)),y=.006*qe(o[xn(1023,pe(f*1024))]),m=x+b*cn(p*26)-p*i+s*.006*cn(76*d),g=.5*x+b+y+(f-.09)*i+a*cn(12*f)+.006*s*vn(69*f);return l(f+u*m,p+u*g,h)}}function Vn(t=!1){let e=_n(Ge,ls,t);return n=>{if(n.before)for(let c of n.before)e(c);let o=[],r=e(n,o);if(!t){let{from:c,id:s,progress:i}=r;c&&i&&o.push({from:c,to:s,strength:4*i*(1-i)}),o.length&&Hn(r,o,a=>n.values?.pattern?.chords?.[Ge[a-1]])}return n.variation&&(r.variation=n.variation),r.movingCenter=n.values?.movingCenter===!0,r.zoom=n.values?.zoom!==!1,r}}function vc(t,e=!1){let{width:n=Po,height:o=qo}=t.canvas??{};return zn(t,n,o,e,Vn(e),Go(n,o))}function hs(t,e,n,o){let r=re(t);o&&r.length>1&&(o.blend=r.map(({id:u,weight:l})=>({pattern:Ge[u-1],weight:l})));let c=0,s=r.map(({id:u,weight:l})=>{c+=l;let f=Math.round(256*l/c);return{id:u,weight:l,alpha:f,...es(u,e,n,t)}}),i=Ge[(t.progress<.5?t.from:t.id)-1],a=ns(s,t);return{inks:s,shape:a,folds:ts(s),title:i}}function Go(t=Po,e=qo){let n=[],o=new Float32Array(2*t*e),r,c,s,i;return(a,u,l,f)=>{let{inks:p,shape:h,folds:d,title:x}=hs(a,t,e,f);for(let m of p){let g=n[m.id]??=yc(m.id);m.colour=g(a,l,m.ink)}let b=!a.variation&&p.length===1&&p[0].id!==5?Math.ceil(t/2):t;(c!==b||Object.keys(h).some(m=>h[m]!==s[m])||d.length!==i.length||d.some((m,g)=>m!==i[g]))&&(c=b,r=bc(o,t,e,c,h,d),s=h,i=d);let y=p[0].colour;for(let m=0,g=0;m<r;++m){let v=m*t;for(let w=0;w<c;++w){let k=o[g++],A=o[g++],F=y(k,A);for(let z=1;z<p.length;z++){let S=p[z];F=U(F,S.colour(k,A),S.alpha)}u[v+w]=F,c<t&&(u[v+t-1-w]=F)}}if(r<e)for(let m=0;m<e-r;++m)u.copyWithin((e-m-1)*t,m*t,(m+1)*t);return x}}var ds="https://git.ediblemonad.dev/art-playground-love/tree/art/kaleidoscope",ms="?id=0b30f1d0e66e3019f94b929cf1a2f54d788e108f",xc=["Three scales of noise stain a dark ground. The two straight mirrors meet at sixty degrees, repeating each pool of green or wine six times.","A coarse layer of blue and green covers a finer layer of ochre. An eighth of a turn takes each pair of mirrored wedges to the next pair. Circle inversion shrinks them towards the corners.","Sixteen spokes carry two nets of light. Sines of squared coordinates draw the pale net, while a third harmonic pulls the amber lines into loops. Noise bends both.","Each of 160 spots follows its own pair of sine and cosine tracks. The shader lays sixteen exposures over one another, then the sixfold pattern fills with moving embers.","Ten nested rectangles change height together. Only their long edges reach the mirrored cell. The straight lines return as curved triangles around seven-pointed stars.","The reciprocal of a moving point sets the constant in a complex iteration of cosine and tangent. How long the orbit takes to escape divides the paper into rose, black and cream."],wc=Object.fromEntries(Ge.map((t,e)=>[t,{description:xc[e],source:ds+"/"+t+".glsl"+ms,code:[90,45,46,50,37,54][e]+" lines of GLSL and "+(e===3?34:35)+" of Fennel",date:e<2?"2026-12-04":"2026-12-05"}])),bs=[{name:"Kaleidoblot",artist:"Akshay Nair",href:"https://ediblemonad.dev/creative-coding/kaleidoblot",source:ds+ms,code:"414 lines of GLSL and 209 of Fennel",license:"MIT",date:"2026-12-04",description:"Two straight mirrors fold the drawing into a wedge. In five of these six studies a third, circular mirror fits smaller and smaller copies around the rim of a disc.",response:"Bass sends a crease across the mirrors. Melody curls the ink and chords leave the cell tilted. Plucks catch a narrow band chosen by pitch. Drums ruffle every edge. At a phrase change the mirrors turn. A chord map can fold several inks together in one wedge. With a written melody, each new take changes how the mirrors and inks are made.",width:Po,height:qo,paint:vc,patterns:Ge,rotation:ls.map(t=>Ge[t-1]),patternPlacards:wc}];var wn=`#version 300 es
precision highp float;
precision highp int;
out vec4 colour;
`,kc=wn+`
void main() {
  vec2 z = floor(gl_FragCoord.xy)/800. - vec2(1.8,0.);
  vec2 add = vec2(z.x,-z.y)/(3.*dot(z,z));
  vec2 p = vec2(0.);
  float key = 0.;
  for(int i=1;i<=90;i++){
    float s=sin(p.x), c=cos(p.x), h=exp(p.y);
    float sh=(h-1./h)*.5, ch=(h+1./h)*.5;
    vec2 q=vec2(c*ch,-s*sh)+vec2(s*c, sh*ch)/(c*c+sh*sh)+add;
    if(dot(q-p,q-p)>2500.){
      key=i<=6 ? (i==4?1.:0.) : i<=30?2.:1.;
      break;
    }
    p=q;
  }
  colour=vec4(key/255.,0.,0.,1.);
}`,Ac=wn+`
uniform int id;
uniform bool changed;
uniform float density, time, accent;
uniform vec4 voice; // melody curl in quadrature, kick, chord tilt
uniform vec4 detail; // harmonic, curl, weft, crossed
uniform vec4 print; // spread, phase, lean, lift
uniform float twist;
uniform vec3 palette[6];
uniform highp sampler2D randomTable, currents, lights, escape;
const float pi=3.14159265359;
float grain(ivec2 at){
  return texelFetch(randomTable,at % textureSize(randomTable,0),0).r;
}
float fbm(vec2 p){
  float sum=0., weight=.5;
  for(int i=0;i<5;i++){
    ivec2 a=ivec2(p);
    vec2 u=smoothstep(0.,1.,fract(p));
    sum+=weight*mix(mix(grain(a),grain(a+ivec2(1,0)),u.x),
                    mix(grain(a+ivec2(0,1)),grain(a+ivec2(1)),u.x),u.y);
    p*=2.;
    weight*=.5;
  }
  return sum;
}
float crease(vec2 p,float scale) {return fbm(p*fbm(p/scale));}
ivec4 perm(ivec4 i) { i=(i+289)%289; return ((34*i+1)*i)%289; }
float noise3(vec2 p,float t) {
  ivec2 q=ivec2(floor(p));
  vec3 f=smoothstep(0.,1.,fract(vec3(p,t)));
  ivec4 xy=perm(perm(q.xxxx+ivec4(0,1,0,1))+q.yyyy+ivec4(0,0,1,1));
  ivec4 k=xy+int(floor(t));
  vec4 a=mix(vec4(perm(k)%41),vec4(perm(k+1)%41),f.z)/41.;
  return mix(mix(a.x,a.y,f.x),mix(a.z,a.w,f.x),f.y);
}
float cloud(vec2 p, float t) {
  float n=noise3(p,t)*.5+noise3(p*2.+100.,t*2.+100.)*.25;
  if(id==1) n+=noise3(p*4.+300.,t*4.+300.)*.125;
  return n;
}
vec3 dye(vec3 a, vec3 b, float t) {
  return floor(mix(a,b,floor(t*256.+.5)/256.));
}
vec3 stains(vec2 p,vec2 at){
  if(id==1){
    float t=time/2.2;
    float b=crease(at*40.+11.,5.), c=crease(at*20.,5.);
    p.x+=.09*print.x*sin(17.*p.y+print.y+detail.y*c);
    p.y+=.06*detail.z*cos(27.*p.x+3.*b);
    float red=cloud(p*20.+c,t);
    if(abs(red-.39-.07*print.z)<.029*print.x) return palette[4];
    if(red<.3) return red<.25?palette[5]:palette[4];
    float green=cloud(p*40.+11.+b,t+1.1);
    if(green<.34) return green<.24?palette[3]:palette[2];
    vec2 q=(p-.2)*20.;
    float spread=2.5-abs(mod(time,20.)-10.)*.25;
    if(sin(q.x*q.x)-sin(q.y*q.y)<cos(spread*q.x*q.y)*sin(q.y)) return palette[1];
    return cloud(p*60.+100.+crease(at*60.+100.,5.),t)<.3?palette[1]:palette[0];
  }
  float cool=cloud(p*(40.-30.*print.x)+pi+fbm((at*40.+pi)/100.),time*.5);
  float warm=cloud(p*68.+crease(at*68.,202.),time*.5);
  vec3 ochre=dye(dye(palette[2],palette[1],smoothstep(.29,.35,warm)),palette[0],smoothstep(.59,.65,warm));
  vec3 blue=dye(palette[4],palette[3],smoothstep(.23,.27,cool));
  float band=.26*print.x*sin(38.*cool+print.y+12.*dot(p,detail.yz));
  return dye(blue,ochre,smoothstep(.38,.42,cool+band));
}
vec3 lace(vec2 p,vec2 at){
  float rough=1./max(.05,fbm(16.*at));
  float t=time*.5;
  float u=p.x*16., v=p.y*16.;
  u+=detail.y*sin(v+t*.35);
  v+=detail.z*sin(.5*u-t*.27);
  float r=1.-smoothstep(0.,.76,length(p));
  float net=abs(sin(u*u)-sin(v*v)-sin(t-10.+u*v*rough));
  float rays=abs(sin(u-1.57)-cos(v-t)-sin(detail.x*(u-1.57))+cos(detail.x*v*rough));
  rays+=detail.w*1.6*(1.-smoothstep(0.,.46,net));
  vec3 c=dye(palette[0],palette[3],r*(1.-smoothstep(-.3,1.,net)));
  c=dye(c,palette[4],r*(1.-smoothstep(-.2,.4,net)));
  c=dye(c,palette[2],1.-smoothstep(-1.6,2.4,rays));
  return dye(c,palette[1],1.-smoothstep(-.2,.4,rays));
}
vec3 boxes(vec2 p){
  float offset=.08*(sin(time*.25)-1.);
  float phase=p.x*(19.+detail.x*5.)+print.y;
  float centre=p.y-.1+print.x*.057*sin(phase);
  float line=(abs(centre)-offset)*50.;
  if(!changed){
    int i=int(floor(line+.5));
    return i>9?palette[0]:dye(palette[2-i%2],palette[0],smoothstep(.05,.15,abs(line-float(i))));
  }
  float bow=print.x*1.8*cos(phase+13.*centre*detail.y);
  vec2 d=vec2(line-bow,line+bow-1.);
  d=abs(d-2.*round(d*.5));
  float t=(1.-smoothstep(.05,.15+.16*print.x,min(d.x,d.y)))*(1.-smoothstep(9.2,9.5,line));
  return dye(palette[0],d.x<d.y?palette[2]:palette[1],t);
}
vec3 point(ivec2 p){
  int k=int(texelFetch(escape,clamp(p,ivec2(0),ivec2(1599,799)),0).r*255.+.5);
  return palette[k];
}
vec3 fractal(vec2 p){
  float angle=1.7+1.1*sin(time*.125-.96);
  p.x+=.08*print.x*cos(17.*p.y+print.y)+.07*print.z;
  p.y+=.08*detail.y*sin(p.x*3.*detail.x)-.06*print.w;
  vec2 a=vec2(cos(angle),sin(angle));
  vec2 q=mat2(a,vec2(-a.y,a.x))*(p+vec2(.4,0.));
  q=vec2(1.+q.x,abs(q.y))*800.;
  ivec2 i=ivec2(floor(q));
  vec2 f=fract(q);
  return mix(mix(point(i),point(i+ivec2(1,0)),f.x),
             mix(point(i+ivec2(0,1)),point(i+ivec2(1)),f.x),f.y);
}
void main() {
  vec2 at=floor(gl_FragCoord.xy)/density;
  float r=length(at);
  float bow=.034*tanh(texelFetch(currents,ivec2(min(1023,int(r*1024.)),0),0).r);
  float ripple=.006*tanh(texelFetch(currents,ivec2(min(1023,int(at.x*1024.)),1),0).r);
  float curl=.012*dot(voice.xy,vec2(sin(20.*at.x),cos(20.*at.x)));
  vec2 displacement=vec2(bow+curl*sin(at.y*26.)-at.y*voice.w+voice.z*.006*sin(76.*r),
     .5*bow+curl+ripple+(at.x-.09)*voice.w+twist*sin(12.*at.x)+.006*voice.z*cos(69.*at.x));
  vec2 p=at+displacement*(id==3?.55:1.);
  vec3 c;
  if(id<3) c=stains(p,at);
  else if(id==3) c=lace(p,at);
  else if(id==4) c=texture(lights,(min(vec2(190.),abs(p+.1)*300.)+.5)/192.).rgb*255.;
  else if(id==5) c=boxes(p);
  else c=fractal(p);
  colour=vec4(dye(c,vec3(255,206,141),accent)/255.,1.);
}`,Fc=wn+`
uniform highp sampler2DArray cells;
uniform vec2 size, shift, centre, normal;
uniform float scale, twist, tilt, angle;
uniform int count, foldCount;
uniform vec2 layers[6];
uniform vec2 spokes[12];
void main(){
  vec2 p=(vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)-size*.5)*scale-shift;
  float radius=length(p);
  float theta=radius==0. ? 0. : (atan(p.y,p.x)+tilt+twist*dot(p,p))/6.28318530718;
  float mean=0., square=0.;
  for(int i=0;i<12;i++){
    if(i>=foldCount) break;
    float sector=theta*spokes[i].x;
    float d=2.*abs(sector-round(sector));
    mean+=d*spokes[i].y;
    square+=d*d*spokes[i].y;
  }
  float phi=angle*(mean+.85*(square-mean*mean));
  p=radius*vec2(cos(phi),sin(phi));
  float radius2=centre.x*centre.x-1.;
  for(int i=0;i<16;i++){
    p.y=abs(p.y);
    float d=dot(p,normal);
    if(d>0.) p-=2.*d*normal;
    vec2 v=p-centre;
    float r2=dot(v,v);
    if(r2<radius2 && r2>1.e-12) p=centre+v*(radius2/r2);
    else if(d<=0.) break;
  }
  p=min(vec2(1.),abs(p));
  vec3 c=vec3(0.);
  for(int k=0;k<6;k++){
    if(k>=count) break;
    vec2 uv=(p*layers[k].x+.5)/vec2(textureSize(cells,0).xy);
    c=mix(c,texture(cells,vec3(uv,float(k))).rgb,layers[k].y);
    // The packed Canvas blend drops the fractional channel after
    // adding each new ink. Keep the original single-print sampling.
    if(k>0) c=floor(c*255.)/255.;
  }
  colour=vec4(c,1.);
}`;var Ec=wn+`
flat in vec2 centre, axis;
flat in float radius;
flat in int ink;
uniform vec3 palette[7];
void main(){
  float d=radius-length((gl_FragCoord.xy-centre)*axis);
  if(d<=0.) discard;
  const ivec4 edges=ivec4(4,1,5,2);
  const ivec4 cores=ivec4(5,2,6,3);
  float t=smoothstep(-6.,3.,-.1*min(31.,floor(d*10.)));
  vec3 c=mix(palette[cores[ink]],palette[edges[ink]],floor(t*256.+.5)/256.);
  colour=vec4(floor(c)/255.,1.);
}`,Rc=wn+`
uniform highp sampler2D spots;
void main(){
  vec3 c=vec3(0.);
  for(int k=0;k<16;k++){
    ivec2 at=ivec2(gl_FragCoord.xy)+ivec2(k%4,k/4)*192;
    vec3 next=floor(texelFetch(spots,at,0).rgb*255.+.5);
    c=floor(mix(c,next,floor(256./float(k+1)+.5)/256.));
  }
  colour=vec4(c/255.,1.);
}`;var[$n]=bs,vt={Kaleidoblot:{patterns:$n.patterns,rotation:$n.rotation,width:$n.width,height:$n.height,score:Vn,paint:Go},Entropy:{patterns:se,rotation:Er,width:Y,height:St,score:Fo,paint:Sr},Flow:{patterns:en,rotation:Hr,width:Nt,height:ae,score:So,paint:Vr}};function ys(t,e){let{width:n,height:o,rotation:r,score:c,paint:s}=vt[t],i=e.createImageData(n,o),a=new Uint32Array(i.data.buffer),u=s(),l=new Map(r.map(f=>[f,c(!0)({t:0,reset:!0,pulses:[],values:{pattern:f}})]));return(f,p,h,{movingCenter:d,zoom:x}={})=>(u({...l.get(f),variation:p,phrases:h,movingCenter:d,zoom:x},a,!0),i)}var{min:Zn,max:gs}=Math,vs="C D\u266D D E\u266D E F F\u266F G A\u266D A B\u266D B".split(" "),Tc={"0,4,7":"","0,3,7":"m","0,3,6":"dim","0,5,7":"sus4","0,4,7,10":"7","0,4,7,11":"maj7","0,3,7,10":"m7","0,2,3,7,10":"m9","0,2,4,7,10":"9"};function Ic(t){let e=t[0],n=t.map(o=>((o-e)/100+12)%12).sort((o,r)=>o-r);return vs[e/100]+(Tc[n.join()]??"\u2026")}var Te=([t,...e])=>[t,...e.sort((n,o)=>n-o)].join();function xs(t,e="Entropy"){let{patterns:n,rotation:o}=vt[e],r=new Map;for(let c of t?.chords??[]){if(r.has(Te(c)))continue;let s=o[r.size%o.length];r.set(Te(c),{name:s,id:n.indexOf(s)+1,chord:Ic(c),tones:c})}return r}function Sc(t){let e=[...t.values()],n=vt.Kaleidoblot.rotation.slice(e.length);if(!n.length||!e.length)return[];let o=new Set(e.flatMap(s=>s.tones)),r=Array.from({length:12},(s,i)=>(e[0].tones[0]+100*i)%1200).filter(s=>!o.has(s)),c=n.slice(0,Math.floor(r.length/2));return c.map((s,i)=>{let a=r.filter((u,l)=>l%c.length===i);return{name:s,tones:a,chord:a.map(u=>vs[u/100]).join(" ")}})}function ws(t,e=!1,n="Entropy",o){let{patterns:r,rotation:c,score:s}=vt[n],i=s(e);if(o==="cycle"||r.includes(o)){let d=o==="cycle"?void 0:o;return x=>i({...x,values:{...x.values,pattern:d,drift:.36}})}let a=xs(t,n),u=n==="Kaleidoblot"?Sc(a):[],l=vo(r),f,p,h;return d=>{d.reset&&(f=void 0);let x=[],b=0;for(let m of d.pulses){let g=m.tones&&a.get(Te(m.tones));if(!g){x.push(m);continue}if(!f||Te(f.tones)!==Te(m.tones)){b=x.length,p={[g.name]:g.tones};for(let{name:v,tones:w}of[...a.values(),...u])!p[v]&&!w.every(k=>m.tones.includes(k))&&(p[v]=w)}f=m,h=m.next&&a.get(Te(m.next))?.name,h===g.name&&(h=void 0);for(let v of[...m.tones].reverse())x.push({...m,pitch:v})}let y=i({...d,pulses:x,values:{...d.values,pattern:c[0],drift:.36}});if(f&&!e){let m=Zn(2.4,f.duration/2),g=h?Zn(1,gs(0,1-(f.t+f.duration-d.t)/m)):0,v={chords:p,to:h,mix:g*g*(3-2*g)},w=n==="Kaleidoblot"?[]:void 0;y.layers=l({...d,reset:d.reset||b>0,pulses:x.slice(b),values:{pattern:v}},e,w),w?.length&&Hn(y,w,k=>r[k-1]===h?f.next:p[r[k-1]]),y.id=y.layers.reduce((k,A)=>k.weight>=A.weight?k:A).id}return y}}function ks(t,e=!1,n){let o=xs(t,"Flow"),r=vt.Flow.score(e),c;return s=>{s.reset&&(c=void 0);for(let l of s.pulses)l.tones&&(c=l);let i=vt.Flow.rotation[0],a=i;if(vt.Flow.patterns.includes(n))a=n;else if(!e&&n==="cycle")a=void 0;else if(!e&&c){let l=o.get(Te(c.tones))?.name??i,f=c.next&&o.get(Te(c.next))?.name,p=Zn(4.8,c.duration*.75),h=p?Zn(1,gs(0,1-(c.t+c.duration-s.t)/p)):0;a=f&&l!==f?{from:l,to:f,mix:h*h*(3-2*h)}:l}let u=r({...s,values:{pattern:a,drift:.36}});return u.layers=re(u),u}}var{abs:An,atan2:qt,cos:mt,floor:Ut,min:He,max:Ho,PI:Se,sin:G,sqrt:Fn}=Math,Qn=Se/2,zc=Se*2,he=t=>t-Ut(t),Ie=(t,e,n)=>t+(e-t)*n;function Pt(t){return t=He(1,Ho(0,t)),t*t*(3-2*t)}function kn(t,e,n){if(n===0)return t;if(n===1)return e;let o=2*(e-t);return t+.5*qt(n*G(o),1-n+n*mt(o))}function _c(t,e,n){let o=t<0,r=t+(o?.237:-.22),c=e+(o?.16:-.17)*(1+.5*n.pitch),s=Fn(r*r+c*c)/(o?.235:.177+n.reach*.04),i=qt(c,r),a=.6*G(17*t+3*G(8*e))+.4*G(28*e-13*t);return[kn(i+Qn,a,Pt(12*(s-.96))),s<1?.42*s:.52+.33*G(s*3)]}function Cc(t,e,n){let o=(6+n.reach*3)*t+n.pitch,r=.148+n.curl*.08;return[qt(r*(6+n.reach*3)*mt(o),1),(e-r*G(o))*1.63]}function Oc(t,e,n){let o=3.2+4*n.reach,r=o*t+.22*G(8*e+n.pitch),c=o*e+.2*mt(7*t),s=he(r)-.5,i=he(c)-.5,a=((Ut(r)+Ut(c))%2?-1:1)*(.28+.24*n.curl);return[qt(s**3,-(i**3))+a,1.65*Ho(An(s),An(i))+.16*G(r+c)]}function Dc(t,e,n){let o=.128+.145*n.reach,r=qt(e,t+o),c=qt(e,t-o);return[r+c+Qn+.18*n.curl,(r-c)/Se+.15*n.pitch]}function Uc(t,e,n){let o=10*t+2.2*G(6*e+n.curl),r=13*e+1.9*mt(9*t),c=32*(t+e)+3*G(17*(t-e)),s=10*mt(o)-17.1*G(9*t)*mt(r),i=13.2*mt(6*e+n.curl)*mt(o)+13*mt(r),a=.22*mt(c),u=51*mt(17*(t-e));return[qt(s+a*(32+u),-i-a*(32-u)),.36*(G(o)+G(r)+.22*G(c))]}function jc(t,e,n){let o=2.7+2.8*n.reach,r=(he(e*o)-.5)/o,c=.144*G(Ut(e*o)*5+n.pitch),s=t-c,i=.22+n.curl*.1,a=s-Ho(-i,He(i,s));return[qt(a,-r),o*Fn(r*r+a*a)+.13*Ut(e*o)]}function Nc(t,e,n){let o=qt(e,t),r=Fn(t*t+e*e),c=.36+n.curl*.21;return[o+Qn-c,(o-Math.log(r+.001)/Math.tan(c))/Se]}function Bc(t,e,n){let o=4+n.reach*6,r=Ut(e*o),c=he(t*o+r*.5)-.5,s=he(e*o)-.5,i=Fn(c*c+s*s);return[qt(s,c)+Qn+n.curl*i,i*1.37+.28*G(r*2.4)]}function Lc(t,e,n){let o=t+e,r=e-t,c=G(14*o+n.pitch)+G(16*r+2.6*G(8*o)),s=Ut(c*1.7);return[s*Se/6+.13*G(27*t),.064*s+.94*r]}var Pc=[_c,Cc,Oc,Dc,Uc,jc,Nc,Bc,Lc],qc=[["163940","397178","8bb5ad","e3dac1","da583d","ffb862"],["192944","455b7c","95a8b5","f4e8ca","ba815c","ffe1a0"],["2b2e34","53423e","bd8059","f9ca8d","549c92","cee4b1"],["222b44","434d76","9b99ab","efdebf","df6e54","ffd497"],["123341","266b82","60bdb1","b8d5b3","e69630","ffdc7a"],["261c33","754457","cc6a55","fdd397","749998","e8e1ca"],["163241","28606a","62ada8","e1e4be","d77d36","ffdb76"]];function As(t,e,n){let o=Ut(e),r=(o%t.length+t.length)%t.length,c=Pt((he(e)-.22)/.56);return n(t[r],t[(r+1)%t.length],c)}function Gc(t){return As(qc,t,(e,n,o)=>e.map((r,c)=>{let s="#";for(let i=0;i<6;i+=2){let a=parseInt(r.slice(i,i+2),16),u=parseInt(n[c].slice(i,i+2),16);s+=Math.round(Ie(a,u,o)).toString(16).padStart(2,"0")}return s}))}function Hc(t,e,n,o,r){let c=t("sample"),s=xe=>He(1,t(xe)/c),i=s("climb"),a=s("strides"),u=s("thirds"),l=Pt((s("leaps")-.38)/.35),f=Pt((i-.56)/.19)*(1-Pt((u-.15)/.34)),p=Pt((a-.29)/.2)*(1-Pt((u-.3)/.18)),h=s("sustain"),d=s("bassRate"),x=s("chordRate"),b=s("backbeat"),y=Pt(t("heard")),m=s("chordOff"),g=s("chordSplit"),v=s("bassSplit"),w=s("bassOff"),k=Pt((h-.39)/.56),A=k*Pt(b/.25),F=y*(1-f*A),z=t("arc"),S=1.8*n+.5*e+o,E=.39*z+2*(u-a)+.72*o,R=G(E+S),T=F*(.59+.41*R),M=F*(.59-.41*R),I=2.5*T*g*v*(1-d),C=1.8*M*g*(1-v)*w,W=T*(1-m)*b*(1-k),L=1.7*M*m*(1-x),tt=1.4*T*m*x*(1-h),$=1.4*M*m*(1-g)*(h+x),Q=1.6*M*d*(1-x)*w,st=T*d*x*(.6+.4*mt(S-E)),ut=F*k*(1-A),At=F*(1.8*u+2.15*l+1.35*a+2*(d-x)+z*(.34+1.86*ut-.18*b)+.48*G(S)),xt=F*(.75*(u-i)+.31*G(S))+.87*W+1.2*L+.6*$,nt=[f,p*(1-f),(1-p)*(1-f),l],X=.94*W+.82*C+.58*st,pt=(.44+.13*n)*(1+.24*o),wt=F*Pt((r-.36*T-.35)/.54)*(1-k),_=1+.12*F*(p-l)-.34*ut-.14*I-.36*wt,Z=1+.51*W+.22*L+.43*F*p,O=1+.68*Q+.43*C-.43*ut+.54*$,B=zc/(5+Math.round(4*u)),V=F*l,kt=F*(1-l)*(1-f)*(1-p),Et=.22*z+.54*n+.38*o,N=G(Et),P=.34+.06*N,$t=.11*i+.12*u,Ke=F*p*(1-l)*(1-f);function Tt(xe,ho){let ft=xe*_*Z,ht=ho*_/Z,Xt=0;if(V>0||tt>0||Q>0||I>0){let Ft=qt(ht,ft),_e=Fn(ft*ft+ht*ht);Xt=V*B*Ut(Ft/B+.5)+(I*.58+Q*.72)*G((7+6*r)*_e+S);let ar=mt(Xt),fr=G(Xt),lr=1+Q*.18*mt(7*Ft+n)+tt*.1*G(5*Ft);[ft,ht]=[lr*(ar*ft+fr*ht),lr*(ar*ht-fr*ft)]}if(L>0&&(ft+=.15*L*G(ht*9+S)),kt>0){let Ft=1.4*kt*(.7+.3*mt(S));ht-=Ft*(ft*ft-.12),Xt+=qt(2*Ft*ft,1)}if(Ke>0){let Ft=Ut(ft/P+.5),_e=ft-P*Ft;ft=Ie(ft,(Ft%2?-1:1)*_e+$t,Ke),Ft%2&&(Xt+=Se*.5*Ke)}if(W>0&&(ht+=.08*W*An(G(7*ft+S))),$>0&&(ht+=.17*$*G(ft*11+S)),C>0||st>0){let Ft=Ut(ht/pt),_e=Ut(ft/pt);ft+=(Ft%2?-1:1)*(.12*C+.2*st),ht+=(_e%2?1:-1)*.16*st}return[ft,ht,Xt]}let Wt=mt(E-.35*e+1.9*n),po=F*He(.3,.09+.17*(v+m)+.11*b+.09*x),D=.65+.54*a+.52*d+.28*N,H=.31*Et+.28*n+.4*w,it=4+8*g+3*x,jt=1.45*(b-w)+.62*R,Zt=2.8*(m-v)+2*o,Ye=1.45*g+1.2*r;function ve(xe,ho,ft,ht,Xt){let Ft=.28+.75*Wt+.44*G(it*ht+4*Xt+S);if(Ft<=0)return!1;let _e=xe(ho,ft)*D+jt*ht+Zt*Xt+Ye*(ht*ht+Xt*Xt)+H;return An(he(_e)-.5)<po*He(1,Ft)}return{open:F,travel:At,direction:xt,ink:nt,map:Tt,band:O,fold:X,margin:ve,echoes:I,drift:ut}}var Jn=[["163940","397178","8bb5ad","e3dac1","da583d","ffb862"],["192449","354cad","7382f7","b5e8ff","df4386","ffd9cc"],["213725","58812a","bed444","f7e391","ed6831","fffadd"],["302040","7c3363","df6d85","f6c2ba","89ceca","fff2d9"]].map(t=>t.map(e=>parseInt(e,16)));function Wc(t,e,n){let{open:o,ink:[r,c,s,i]}=e;if(!o)return t;let a=o*(.69+.19*G(n));return t.map((u,l)=>{let f=parseInt(u.slice(1),16),p="#";for(let h of[16,8,0]){let d=b=>b[l]>>h&255,x=Ie(r*d(Jn[0])+c*d(Jn[1])+s*d(Jn[2]),d(Jn[3]),i);p+=Math.round(Ie(f>>h&255,x,a)).toString(16).padStart(2,"0")}return p})}function Fs(t,e){return(n,o,r)=>{let c=t(o.t);if(!c)return;let s=T=>(c[0][T]+c[1][T]+c[2][T]+c[3][T])/4,i=s("weight");if(!i)return;let a=Pt(i*5),u=s("tilt"),l=s("pitch"),f=s("curl"),p=s("x"),h=s("y"),d=s("reach"),x={pitch:l,reach:d,curl:f},b=s("sample")?Hc(s,u,l,f,d):void 0,y=(b?.travel??0)+.6*u+.95*l+.5*f+.65*(p-h),m=(b?.direction??0)+.73*u+.55*h,g=mt(m),v=G(m),w=c[r%4],k=(.5+.15*p)*e,A=(.5+.15*h)*e,F=As(Pc,y,(T,M,I)=>(C,W,L)=>{let tt=(C-k)/e,$=(W-A)/e,Q=g*tt+v*$,st=g*$-v*tt;if(b?.open){let[X,pt,wt]=b.map(Q,st),[_,Z]=(I===1?M:T)(X,pt,x),[O,B]=I>0&&I<1?M(X,pt,x):[_,Z];if(L)return Ie(Z,B,I)*b.band+.35*b.echoes*G(24*X+f);let kt=kn(_,O,I)+wt,Et=Se/4*Math.round(kt*4/Se),N=He(1,b.fold);return kn(kt,Et,N)}if(!I)return T(Q,st,x)[L?1:0];if(I===1)return M(Q,st,x)[L?1:0];let[ut,At]=T(Q,st,x),[xt,nt]=M(Q,st,x);return L?Ie(At,nt,I):kn(ut,xt,I)}),z=(T,M)=>F(T,M,!0),S=.49*u-1.5*f+1.35*l,E=Gc(S),R=b?Wc(E,b,S):E;return{amount:a,drift:b?.drift??0,field:{cx:Ie(n.cx,k+.21*e*w.x,a),cy:Ie(n.cy,A+.21*e*w.y,a),radius:n.radius*(1+.5*w.weight*w.pitch),margin:b?.open?(T,M)=>b.margin(z,T,M,(T-k)/e,(M-A)/e):void 0,angle(T,M){let I=F(T,M,!1)+m;return a===1?I:kn(n.angle(T,M),I,a)}},colour(T,M,I){if(a<he(M*.618+.1))return I;let C=he(z(T.x,T.y)+.28*h);return C<.048||o.name==="melody"&&M===0?R[5]:C<.21?R[4]:R[Ut(3.99*(.5-.5*mt(6.8*(C-.15))))]},forget(T,M){if(T.root!==r||T.name!==o.name||o.t-T.t<1.5)return!1;let I=An(T.fraction-M);return w.weight>.35&&He(I,1-I)<.048*w.weight**2}}}}var{PI:Xc,sin:Wo,cos:Kc,min:Yc,max:Yo,tanh:Xo,abs:Vc}=Math,Ko=2*Xc,$c=t=>Yc(1,Yo(0,t)),We=(t,e,n)=>t+(e-t)*n,Es=()=>({x:0,y:0,tilt:0,pitch:0,reach:0,curl:0,weight:0});function Zc(t,e){let n=e.filter(g=>g.name==="melody"),o=n.length>=2?n:e,r=o.filter(g=>Number.isFinite(g.pitch)).map(g=>g.pitch/100),c=r.at(-1)??0,i=(e.findLast(g=>g.name==="bass"&&Number.isFinite(g.pitch))?.pitch??e.findLast(g=>g.name==="chord")?.pitch??0)/100,a=0,u=0,l=0;for(let g=1;g<o.length;g++){let v=o[g].t-o[g-1].t;a+=v*v}for(let g=1;g<r.length;g++){let v=r[g]-r[g-1];u+=Vc(v),l+=(g%2?1:-1)*v}let f=Math.sqrt(a/Yo(1,o.length-1)),p=u/Yo(1,r.length-1),h=e.reduce((g,v)=>g+(v.amount??1),0)/e.length,d=e.filter(g=>g.name==="drum"||g.name==="pluck").length,x=Xo((c-(r[0]??0))/7+.08*l),b=Ko*(c-i)/12+2*f+.09*d,y=Xo(.13*p+.5*f),m=(.16+.28*h)*(.8+.2*y);return{x:We(t.x,Kc(b)*(.45+.55*y),.68),y:We(t.y,Wo(b)*(.45+.55*y),.68),tilt:t.tilt+.68*x+.18*Wo(i*Ko/12)+.1*d,pitch:We(t.pitch,Wo(c*Ko/12),.65),reach:We(t.reach,y,.72),curl:We(t.curl,Xo(l*.13+f-.4),.56),weight:We(t.weight,1,m)}}function to(t=[],e=1,n){let o=Array.from({length:4},()=>n?{...Es(),...Object.fromEntries(Jc.map(h=>[h,0])),arc:0}:Es()),r=[],c=o,s=[],i=0,a=-1/0;function u(h){for(let d of h){if(d.name!=="clock"&&d.amount<=0||(n?.hear(d),d.name==="clock")||(s.push(d),i+=(d.amount??1)*(d.name==="melody"?1.5:1),i<(r.length?14:28)*e||d.t-a<3*e))continue;let x=r.length%o.length,b=c.slice();b[x]=Zc(c[x],s),n&&Object.assign(b[x],n.read(c[x],b[x])),r.push({t:d.t,i:x,from:c[x],rules:b}),a=d.t,c=b,s=[],i=0}}u(t);function l(h){let d=0,x=r.length;for(;d<x;){let b=d+x>>1;r[b].t<=h?d=b+1:x=b}return d}function f(h){let d=r[l(h)-1];if(!d)return o;let{rules:x,i:b,from:y}=d,m=$c((h-d.t)/(3*e));if(m===1)return x;let g=x.slice();g[b]={};for(let v in y)g[b][v]=We(y[v],x[b][v],m*m*(3-2*m));return g}function p(){r.length>o.length&&r.splice(0,Math.floor((r.length-1)/o.length)*o.length)}return{changes:r,count:l,at:f,home:o,hear:u,discardPast:p}}var Jc=["sample","climb","leaps","strides","thirds","sustain","bassRate","chordRate","bassOff","chordOff","bassSplit","chordSplit","backbeat","heard"];var{abs:me,min:oo,max:de,round:Rs,sin:eo,PI:no}=Math,Gt=t=>oo(1,de(0,t)),Ms=(t,e)=>me(t-e-12*Rs((t-e)/12));function Qc(t){if(t.length<16)return t;let e=[0,0];for(let o=2;o<16;o++)Ms(t[o],t[o-2])<.5&&e[o%2]++;let n=e[0]>e[1]?0:1;return e[n]<5||e[1-n]>2?t:t.filter((o,r)=>r%2!==n)}function ta(t){let e=Qc(t).slice(0,40),n=0,o=0,r=0,c=0,s=0;for(let p=1;p<e.length;p++){let h=e[p]-e[p-1],d=Ms(e[p],e[p-1]);n+=Math.sign(h)*oo(1,me(h)),r+=Gt(1-me(d-2)),c+=Gt(1-me(d-3)),s+=Gt(1-me(d-4)),o+=Gt(d-2)}let i=Array(12).fill(0);for(let p of e)i[(Rs(p)%12+12)%12]+=1/e.length;let a=i.reduce((p,h,d)=>p+h*(h+i[(d+7)%12])*(i[(d+4)%12]-i[(d+3)%12]),0),u=i.reduce((p,h,d)=>p+h*i[(d+4)%12]*i[(d+5)%12],0),l=de(1,e.length-1),f=Gt((e.length-1)/25);return{climb:f*Gt(.5+n/l),leaps:f*o/l,strides:f*r/l,thirds:f*Gt(.5+(s-c)/l+20*a+42*(u-.004))}}function ea(){let t=[],e,n,o=.5,r=0,c,s=0,i=0,a=0,u=0,l=0,f=0,p=0,h=0,d=0,x=0;function b(m){if(m.name==="clock"){if(x>=64)return;e!=null&&m.t>e&&(r+=m.beats??1,o=de(.15,oo(2,(m.t-e)/(m.beats??1)))),e=m.t;return}if(m.name==="melody"&&Number.isFinite(m.pitch)&&t.length<80&&(t.push(m.pitch/100),c=void 0),x>=64)return;n??=m.t;let g=e==null?(m.t-n)/o:r+(m.t-e)/o;x=oo(64,de(x,g)),!(g>=64)&&(m.name==="bass"?(s++,f+=eo(no*g)**2,h+=eo(2*no*g)**2,Number.isFinite(m.duration)&&(u++,a+=Gt(m.duration/(3*o)))):m.name==="chord"?(i++,l+=eo(no*g)**2,p+=eo(2*no*g)**2):m.name==="drum"&&d++)}function y(m,g){let v=de(12,x);return{...c??=ta(t),sample:1,arc:m?.weight?m.arc+.44*me(g.pitch-m.pitch)+.64*me(g.curl-m.curl)+.52*me(g.tilt-m.tilt)+.28*me(g.y-m.y)+.22*g.reach:0,sustain:u?a/u:.5,bassRate:Gt(s/(3*v)),chordRate:Gt(i/(3*v)),bassOff:f/de(1,s),chordOff:l/de(1,i),bassSplit:h/de(1,s),chordSplit:p/de(1,i),backbeat:Gt(d/v),heard:Gt(x/32)}}return{hear:b,read:y}}function ro(t,e){return to(t,e,ea())}var{abs:_s,atan2:na,cos:ye,floor:oe,max:co,min:ze,PI:$o,round:Mn,sin:Ht}=Math,rt=1280,Zo=t=>Fs(t,rt),Tn=2*$o,Ts="#09131c",Mt=4.85,Rn=2.1,so=3,Is=(t,e,n)=>ze(n,co(e,t)),Ss=t=>(t%1200+1200)%1200,be=t=>t-oe(t),En=.61803398875;function oa(t){let e=Tn*t/12,n=.5+.19*ye(e+.58),o=.5+.21*Ht(e+.58),r=.298+.044*ye(3*e+.82),c=112,s=(c+1)*2,i=new Float32Array(s*(c+1));for(let u=0;u<=c;u++)for(let l=0;l<=c;l++){let f=l/c,p=u/c,h=f-n,d=p-o,x=h*h+d*d+1e-7,b=.31*Ht(9*p+4*f+2*e)+.17*ye(15*f-7*p+e)+.064*Ht(35*p+19*f-e),y=2*(e*.5-.41+b),m=1/(1+(x/(r*r))**3),g=u*s+l*2;i[g]=(1-m)*ye(y)+m*(d*d-h*h)/x,i[g+1]=(1-m)*Ht(y)-m*2*h*d/x}function a(u,l){let f=u*c/rt,p=l*c/rt,h=oe(f),d=oe(p),x=f-h,b=p-d,y=d*s+2*h,m=y+s,g=(1-x)*(1-b),v=x*(1-b),w=(1-x)*b,k=x*b;return .5*na(g*i[y+1]+v*i[y+3]+w*i[m+1]+k*i[m+3],g*i[y]+v*i[y+2]+w*i[m]+k*i[m+2])}return{cx:n*rt,cy:o*rt,radius:r*rt,angle:a}}function ra(){let t=Math.ceil(rt/Mt)+2,e=Array(t*t),n=(i,a)=>(oe(a/Mt)+1)*t+oe(i/Mt)+1,o=0;function r(i,a,u,l){if(i<so||a<so||i>=rt-so||a>=rt-so)return!1;let f=n(i,a);for(let p=f-t;p<=f+t;p+=t)for(let h=p-1;h<=p+1;h++){let d=e[h];if(d)for(let x of d){if(u===x.id&&_s(x.index-l)<=3)continue;let b=x.x-i,y=x.y-a;if(b*b+y*y<Mt*Mt)return!1}}return!0}function c(i){let a=n(i.x,i.y);return(e[a]??=[]).push(i),o++,i}function s(i){for(let a of i){let u=e[n(a.x,a.y)];u.splice(u.indexOf(a),1)}o-=i.length}return{clear:r,add:c,remove:s,get coverage(){return o*Mt*Rn/(rt*rt)}}}function zs(t,e,n,o,r,c){if(!t.clear(n,o)||e.margin?.(n,o))return;let s=r?$o/2:0,i=e.angle(n,o)+s,a=t.add({x:n,y:o,id:c,index:0,dx:ye(i),dy:Ht(i)});function u(h){let d=a,x=[];for(let b=1;;b++){let y=d.dx,m=d.dy,g=d.x+.5*Rn*h*y,v=d.y+.5*Rn*h*m,w=e.angle(g,v)+s,k=ye(w),A=Ht(w),F=k*y+A*m;if(_s(F)<.78)break;F<0&&(k=-k,A=-A);let z=d.x+Rn*h*k,S=d.y+Rn*h*A;if((z-e.cx)**2+(S-e.cy)**2<Mt*Mt*2||!t.clear(z,S,c,h*b)||e.margin?.(z,S))break;d=t.add({x:z,y:S,id:c,index:h*b,dx:k,dy:A}),x.push(d)}return x}let l=u(1),f=u(-1),p=f.reverse().concat(a,l);if(p.length<10){t.remove(p);return}return{points:p,seed:f.length}}var Cs={bass:["#315968","#417780","#68a2a1","#91bfb3","#d2d8c4","#9ebbb9","#688a93","#48667b"],melody:["#aa553b","#df713e","#f49c50","#ffd47a","#ffc677","#f0884d","#c56242"],pluck:["#254658","#356175","#49798a","#699598","#92afa8","#739aa4","#477885"]};function sa(t,e,n,o,r,c){let s=c?.amount??0,i=t.points,a=i.length,u=e==="bass"?1:e==="melody"?.85:.84,l=Mt*.46*u*(.46+.54*Math.sqrt(ze(1,a/220)))*(.82+.18*r),f=l+s*(Mt*(e==="bass"?.497:.46)-l),p=Cs[e],h=be(n*.3819+o*.066),d=.5-.49*ye(Tn*h);t.ink=p[Mn(d*(p.length-1))],t.chunk=c?16:6,c&&(t.ink=c.colour(i[oe(a/2)],o,t.ink));for(let x=0;x<a;x++){let b=i[x],y=f*Ht($o*x/(a-1))**(.62-.29*s);b.nx=-b.dy*y,b.ny=b.dx*y}}function io(t,e,n){let o=t.points,r=o[Mn(e*(o.length-1))];return[r.x-r.dy*n,r.y+r.dx*n]}function ia(t){let e=ra(),n=[],o=[],r=0,c=!1,s=0,i=0,a,u=.53,l,f=0;function p(d=0){let[x]=n.splice(d,1);a===x&&(a=null);for(let b of x.lines)e.remove(b.points);return x}function h(d,x=1){let{name:b,t:y,pitch:m,amount:g=1}=d;if(b==="clock"){l!=null&&y>l&&(u=Is((y-l)/(d.beats||1),.22,1.1)),l=y;return}if(!(g>0))return;if(b==="chord"){r=Number.isFinite(m)?Mn(Ss(m)/100)%12:(r+5)%12;return}if(b==="drum"){c=!0;return}if(!Object.hasOwn(Cs,b))return;let v=o[r]??=oa(r),w=t?.(v,d,r),k=w?.field??v,A=c;c=!1;let F=Number.isFinite(m)?Ss(m)/1200:be(++f*En),z=b==="bass",S=b==="melody",E=s++,R=[],T={index:E,root:r,turn:A,name:b,t:y,lines:[],beat:u,fraction:F};if(w?.forget){for(let _=n.length-1;_>=0;--_)if(w.forget(n[_],F)){R.push(p(_));break}}let{lines:M}=T,I=w?.amount??0,C=240+(27-15*(w?.drift??0)-240)*I;for(;n.length&&(e.coverage>.695+I*.09||n.length>=C);)R.push(p());let W=Is(g,0,1),L=1+Mn((z?34:S?A?17:10:20)*x*(.6+.4*W)),tt=I?ze(.8,e.coverage+(.04+.028*W+.05*(w?.drift??0))*x):1/0,$=L+Mn((L-1)*I*6),Q=Tn*(F+.11+r/12),st=k.radius*(.59+.19*Ht(Tn*F)),ut=[k.cx+ye(Q)*st,k.cy+Ht(Q)*st],At=a?.root===r?a.spine:null,xt=n.at(-1)?.spine,nt=z?132:S?34:59;function X(_,Z,O=!1){if(O){let V=zs(e,k,_,Z,!A,++i);if(!V||(e.remove(V.points),V.points.length<nt))return!1}let B=zs(e,k,_,Z,A,++i);return B?!M.length&&B.points.length<nt?(e.remove(B.points),!1):(sa(B,b,E,M.length,W,w),M.push(B),!0):!1}let pt=S?At:z?null:xt;if(pt)for(let _=0;_<75&&!M.length;_++){let Z=.06+.88*F+.009*Ht(_*4)*oe(_/17),O=(_%2?1:-1)*Mt*(1.16+oe(_/2)*(S?1.04:1.88));X(...io(pt,Z,O),S)}if(!M.length&&(z||S))for(let _=0;_<42&&!M.length;_++){let Z=Tn*En*_,O=Mt*_*.69;X(ut[0]+ye(Z)*O,ut[1]+Ht(Z)*O)}for(;!M.length;){for(let _=0;_<100&&!M.length;_++){_===32&&(nt=30),_===64&&(nt=10);let Z=E*101+_+1;X(rt*be(.37+.754877666*Z+F*.31),rt*be(.81+.569840291*Z))}if(M.length)break;if(!n.length)throw Error("No clear seed on a blank sheet");R.push(p())}T.spine=M[0];let wt=I?$:$*8;for(let _=0;_<wt&&M.length<$&&e.coverage<tt;_++){let Z=M.length-1,O=M[_%4===3?oe(be(_*En)*M.length):Z],B=.14+.72*be(.39+_*En),V=Mt*(1.068+.04*Ht(_*3.2));X(...io(O,B,V))||X(...io(O,B,-V))}if(I&&M.length<$&&e.coverage<.76)for(let _=0;_<$*3&&M.length<$&&e.coverage<tt;_++){let Z=989*E+_;if(_%10===0)X(rt*be(Z*.754877666),rt*be(Z*.569840291+F));else{let O=.16+.68*be(En*Z);X(...io(M.at(-1),O,(_%2?1:-1)*Mt*1.05))}}return z&&(a=T),n.push(T),{group:T,retired:R}}return{strike:h,get coverage(){return e.coverage},get count(){return n.length}}}function Vo(t,e,n,o){let r=e[n];t.beginPath(),t.moveTo(r.x+r.nx,r.y+r.ny);for(let c=n+1;c<=o;c++){let s=e[c];t.lineTo(s.x+s.nx,s.y+s.ny)}for(let c=o;c>=n;c--){let s=e[c];t.lineTo(s.x-s.nx,s.y-s.ny)}t.fill()}function ca(t,e,n){let{points:o,seed:r,ink:c}=e,s=o.length-1,i=co(r,s-r),a=e.chunk,u=ze(i,a+oe(n*i/a)*a),l=e.drawn??0;for(u>l&&(t.fillStyle=c);l<u;){let f=ze(i,l+a);l?(r>l&&Vo(t,o,co(0,r-f),r-l+1),s-r>l&&Vo(t,o,r+l-1,ze(s,r+f))):Vo(t,o,co(0,r-f),ze(s,r+f)),l=f}return e.drawn=l,l===i}function Os(t,e=!1,n){let o,r,c,s;return({t:i,pulses:a=[],reset:u,values:l={}})=>{(u||!o)&&(n||(s=ro()),o=ia(n??Zo(s.at)),r=new Set,c=new Set,t.fillStyle=Ts,t.fillRect(0,0,rt,rt)),s?.hear(a);let f=!1;for(let p of a){let h=o.strike(p,l.breadth);if(h){for(let d of h.retired)r.delete(d),c.delete(d),d.spine.drawn&&(f=!0);r.add(h.group),c.add(h.group)}}if(s?.discardPast(),f){t.fillStyle=Ts,t.fillRect(0,0,rt,rt),r=new Set(c);for(let p of r)for(let h of p.lines)h.drawn=0}for(let p of r){let h=!0,{lines:d,beat:x}=p,b=i-p.t;for(let y=0;y<d.length;y++){let m=d[y],g=x*.54*y/d.length,v=x*(.47+ze(1,m.points.length/450)*1.32),w=e?1:(b-g)/v;(w<0||!ca(t,m,w))&&(h=!1)}h&&r.delete(p)}}}var{PI:Jo,sin:ao,cos:Ds,sqrt:aa}=Math,Z0=2*Jo,Us=(t,e,n)=>t+(e-t)*n,fa={Kaleidoblot:[768,576],Entropy:[vt.Entropy.width,vt.Entropy.height],Flow:[vt.Flow.width,vt.Flow.height],Harmonium:[rt,rt]},la=["#031720","#114f58","#26aeae","#fee8bd"].map(ot),ua=["#1a0c27","#593996","#f25d83","#fff3cf"].map(ot);function js(t,e){return U(la[e],ua[e],Math.round(128+128*ao(t.tilt+t.curl)))}function pa(t){let e=t.map((n,o)=>({x:.5+.3*n.x+.14*Ds(o*Jo/2),y:.5+.3*n.y+.14*ao(o*Jo/2),ink:js(n,2),tip:js(n,3),turn:n.tilt,pull:.6*n.curl,weight:n.weight,spin:(o%2?-1:1)*(.7+n.reach),radius:.15+.1*n.pitch}));return{steer(n,o,r){for(let c=0;c<o*r;c++){let s=c%o/o,i=Math.floor(c/o)/r,a=n[c*2],u=n[c*2+1];for(let l of e){let f=(s-l.x)*o/r,p=i-l.y,h=f*f+p*p,d=l.weight*.17/(.18+h),x=d/aa(h+.001);a=(1-d)*a-x*(p*l.spin+f*l.pull),u=(1-d)*u+x*(f*l.spin-p*l.pull)}n[c*2]=a,n[c*2+1]=u}},launch(n,o,r,c){let s=e[o%4],i=s.turn+4.5*n.phase,a=s.radius*(1+.4*ao(3*i+s.turn)),u=s.weight*.96;n.x=Us(n.x,r*(s.x+a*Ds(i)),u),n.y=Us(n.y,c*(s.y+a*ao(i)),u),n.a=U(n.a,s.ink,Math.round(256*u)),n.b=U(n.b,s.tip,Math.round(232*u)),n.length*=1-.45*u,n.width*=1-.6*u}}}var Ns=14;function ha(t,e){let{width:n,height:o}=vt[t],r=Math.ceil(Math.sqrt(e)),c=Math.ceil(e/r);return{cols:r,rows:c,w:n+Ns,h:o+Ns}}function da(t,e,n,o,r){let{cols:c,w:s,h:i}=ha(e,o.length),a=ys(e,t),u,l;return f=>{let p=n(f.t),{values:h}=f;!f.reset&&p===u&&l?.movingCenter===h?.movingCenter&&l?.zoom===h?.zoom||(u=p,l=h,o.forEach((d,x)=>{let b=Math.floor(x/c),y=Math.max(0,c*(b+1)-o.length)*s/2;t.putImageData(a(d,p,r,h),y+x%c*s,b*i)}))}}function Bs(t,e,n,o,r,c){let s=t==="Flow"&&(!o||r==="eddies"),i=vt[t],a=s?i.score(n):t==="Flow"?ks(o,n,r):ws(o,n,t,r),u,l;return f=>{let p=e(f.t),h=a(s?{...f,values:{pattern:"Prominence",drift:.36}}:f);return s?(u!==p&&(u=p,l=p&&pa(p)),h.field=l):(h.variation=p,t==="Kaleidoblot"&&(h.phrases=c||!o)),h}}function Ls(t,e,n,o=!1,r,c,s,i){if(e==="Harmonium"){let y=(t.canvas?.width??rt)/rt;return y!==1&&t.scale(y,y),Os(t,o,Zo(n))}if(c?.length)return da(t,e,n,c,i);let a=vt[e],u=Bs(e,n,o,r,s,i),[l,f]=fa[e],p=t.canvas?.width??l,h=t.canvas?.height??f,d=a.paint(p,h),x=t.createImageData(p,h),b=new Uint32Array(x.data.buffer);return y=>{let m=u(y);return d(m,b,o),t.putImageData(x,0,0),re(m)}}var ge=t=>Math.round(960*t),Ps=(t,e)=>({length:Math.max(1,ge(t)),pitch:e}),tr=(t,e)=>t?.pitch===e?.pitch&&t?.length===e?.length;function Qo(t){if(!Number.isFinite(t?.beats)||!Number.isSafeInteger(ge(t.beats))||ge(t.beats)<1||!Array.isArray(t.notes))throw TypeError("Expected a melody with a positive beat count and notes.");let e=t.notes.map(n=>{if(!Array.isArray(n))throw TypeError("Expected [beat, length, cents].");let[o,r,c]=n;if(![o,r,c].every(Number.isFinite)||o<0||o>=t.beats||r<=0)throw RangeError("Expected a note in the repeating melody with positive length and finite pitch.");return Object.freeze([o,r,c])}).sort((n,o)=>n[0]-o[0]);return Object.freeze({beats:t.beats,notes:Object.freeze(e)})}function fo(t,e=t.beats){let n=e/t.beats;return new Map(t.notes.map(([o,r,c])=>[Math.min(ge(e)-1,ge(n*o)),Ps(n*r,c)]))}function qs({written:t,binding:e,played:n,secondsPerBeat:o}){let r=Qo(t),c=e&&e!==t?Qo(e):r,s=n?Qo(n):r;if(s.beats!==r.beats)throw RangeError("The played melody must have the written beat count.");if(o!=null&&!(Number.isFinite(o)&&o>0))throw RangeError("Expected positive seconds per beat.");let i=ge(r.beats),a,u,l,f,p;function h(){a=fo(s),u=[...a.keys()],l=f=0,p=void 0}h();function d(){if(!p){let b=[...a].sort(([y],[m])=>y-m).map(([y,m])=>Object.freeze([y/960,m.length/960,m.pitch]));p=Object.freeze({written:r,binding:c,played:Object.freeze({beats:r.beats,notes:Object.freeze(b)})})}return p}function x(b,y){function m(v,w,k){tr(a.get(w),k)||(k?a.set(w,k):a.delete(w),p=void 0,y?.(v,a))}function g(v,w){for(;l<u.length&&f+u[l]<w;)m(v,u[l++])}for(let v of b){if(v.name!=="clock"&&v.name!=="melody")continue;let w=ge(v.position??(o?v.t/o:NaN));if(!Number.isSafeInteger(w)||w<f||(g(v.t,w),w>=f+i&&(u=[...a.keys()].sort((F,z)=>F-z),l=0,f=Math.floor(w/i)*i,g(v.t,w)),v.name!=="melody"||!(v.amount>0)||!Number.isFinite(v.pitch)))continue;let k=w-f;u[l]===k&&l++;let A=o&&v.duration>0?v.duration/o:(a.get(k)?.length??960)/960;m(v.t,k,Ps(v.length??A,v.pitch))}}return{written:r,binding:c,initial:s,hear:x,reset:h,read:d}}var{sin:er,cos:nr,tanh:Xe,PI:Xs,sqrt:Gs,abs:Hs,min:uo,max:rr,floor:ma}=Math,lo=2*Xs;function Ws(t,e){let n=Hs(t.pitch-e.pitch)/100,o=Hs(t.length-e.length)/rr(t.length,e.length);return uo(1,.35*o+.85*Xe(n/3))}function or(t,e,n){let o=Array.from({length:4},()=>({x:0,y:0,tilt:0,pitch:0,reach:0,curl:0,weight:0,count:0})),r=[...new Set([...t.keys(),...e.keys()])].sort((s,i)=>s-i),c;for(let s of r){let f=function(p,h){if(!p)return;let d=p.pitch/100,x=p.length/960,b=lo*(i+d/12),y=h*Gs(uo(3,x)+.35);a.x+=y*nr(b),a.y+=y*er(b),a.tilt+=y*er(2*b+.21*d),a.pitch+=y*nr(.26*d-lo*i),a.reach+=h*(.65+nr(b+lo*s/960)-.6*x),a.curl+=y*er(3*b-.7*x+lo*s/960)},i=s*4/n,a=o[ma(i)],u=t.get(s),l=e.get(s);if(a.count+=+!!u+ +!!l,u&&l){if(c=void 0,tr(u,l))continue;a.weight+=2*Ws(u,l)}else if(c&&!!c.a!=!!u&&s-c.pos<960/4){let p=(s-c.pos)*4/960,h=p+(1-p)*Ws(c.note,u??l);c.part.weight+=h-1,a.weight+=h,c=void 0}else a.weight++,c={pos:s,part:a,a:u,note:u??l};f(u,-1),f(l,1)}return o.map(s=>{let i=1/Gs(rr(1,s.count*.45));return{x:Xe(s.x*i),y:Xe(s.y*i),tilt:Xs*Xe(s.tilt*i),pitch:Xe(s.pitch*i),reach:.5+.5*Xe(s.reach*i),curl:Xe(s.curl*i),weight:s.count?uo(1,rr(0,s.weight/s.count)):0}})}function sr(t,e=1,n=t){let o=qs({written:t,binding:n,secondsPerBeat:t.seconds});return ba(o,.7*e)}function ba(t,e){let{beats:n}=t.written,o=ge(n),r=fo(t.binding,n),c=or(r,r,o),s=t.binding===t.initial?c:or(r,fo(t.initial),o),i=[];function a(p,h){let d=or(r,h,o);i.push({t:p,rules:d.some(x=>x.weight)?d:c})}function u(p){t.hear(p,a)}function l(p){let h=0,d=i.length;for(;h<d;){let x=h+d>>1;i[x].t<=p?h=x+1:d=x}return h}function f(p){let h=l(p)-1;if(h<0)return s;if(p-i[h].t>=e)return i[h].rules;let d=c.map(()=>({})),x=0;for(;h>=-1;h--){let b=h<0?1:uo(1,(p-i[h].t)/e),y=b*b*(3-2*b),m=h<0?s:i[h].rules;for(let g=0;g<4;g++)for(let v in m[g])d[g][v]=(d[g][v]??0)+(y-x)*m[g][v];if(b===1)break;x=y}return d}return{home:c,hear:u,at:f,count:l,changes:i,changed:a}}function Ks(t,e,n,o,r,c){let s=e[0]?.score;if(t==="Harmonium")return ro(e,n);if(!s||r==="eddies"||c)return to(e,n);let i=sr(s,n,o);return i.hear(e),i}function ya({name:t,pulses:e,span:n,binding:o,mode:r,phrases:c},s){let i=Ks(t,e,n,o,r,c),a,u,l,f=0,h=s(d=>{let x=l??i.at(d);return x.some(b=>b.weight>0)?x:void 0},e[0]?.score);return({t:d,pin:x,rules:b,values:y})=>{let m=a==null||a>d||x!==u;m&&(f=0,u=x,l=x===0?i.home:b);let g=f;for(;f<e.length&&e[f].t<=d;)++f;let v=h({t:d,reset:m,resetAt:0,values:y,pulses:e.slice(g,f)});return a=d,v}}function Ys(t,e){let{name:n,reduced:o,plates:r,mode:c,phrases:s}=e,i=t.getContext("2d",{alpha:!1});return ya(e,(a,u)=>Ls(i,n,a,o,u,r,c,s))}var ir,cr;onmessage=async({data:{file:t,t:e}})=>{try{if(!ir){let n=await fetch(t);if(!n.ok)throw Error("Performance unavailable");let o=await n.arrayBuffer(),r=new Blob([o]).stream(),c=new Uint8Array(o)[0]===31?r.pipeThrough(new DecompressionStream("gzip")):r,{name:s,size:i,pulses:a}=await new Response(c).json();cr=new OffscreenCanvas(i,i),ir=Ys(cr,{name:s,pulses:a,span:1,...s==="Kaleidoblot"?{mode:"cycle",phrases:!0}:{}})}ir({t:e}),postMessage({png:await cr.convertToBlob()})}catch(n){postMessage({error:n.message})}};})();
