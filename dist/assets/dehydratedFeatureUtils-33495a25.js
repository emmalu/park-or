import{pf as Yt,pg as Wt,n7 as Xt,ph as Kt,pi as Zt,pj as yt,aV as Qt,dm as Jt,pk as eo,pl as to,pm as oo,co as $t,aT as no,av as io,hs as so,pn as ao,po as ro,pp as lo,aA as Pt,ey as co,io as zt,jD as uo,pq as po,jv as be,pr as fo,gb as Pe,e0 as X,b2 as oe,b4 as L,eZ as ne,f2 as le,au as T,ax as tt,aw as St,e7 as G,e9 as q,b1 as Ke,b7 as k,ps as ho,c7 as go,h_ as vo,kP as mo,_ as xo,j7 as ot,aa as U,it as nt,hU as At,az as Ot,e1 as ye,e_ as Ct,d0 as wo,fv as bo,hV as yo,iH as $o,b8 as Po,jK as Te,b5 as Dt,kO as Mt,eY as it}from"./index-e26187ea.js";import{u as zo}from"./meshVertexSpaceUtils-a75c7dfa.js";import{t as Ze}from"./projectVectorToVector-363fec2c.js";import{o as So,x as Ao}from"./hydratedFeatures-bbb53066.js";import{r as B,n as K,t as st}from"./vec3f32-5edf24fc.js";import{m as Y,n as N,i as Oo,a as at,s as Vt,f as Co,d as Do,e as Qe,r as qe,b as Ve,c as Mo,p as Vo,w as Ft,g as jt,h as Fo,j as jo,k as Tt,l as To,o as Ro,u as _o,q as Eo,v as Uo,x as rt,y as Ee,z as lt,A as Io,B as te,C as Ho,D as Bo,E as Go,F as Rt,G as Lo,H as qo,I as ko,J as I,K as No,L as Yo,M as Ue,t as Wo,N as Xo,O as Ko,P as Zo,Q as Qo,R as Jo,T as en,U as ct,V as tn,W as ut,X as pt,Y as on,Z as nn,_ as sn}from"./OutputColorHighlightOID.glsl-af0be5ed.js";import{U as Je,A as an}from"./Indices-32b4f5c3.js";import{j as rn,U as ln,K as cn}from"./plane-5c7d6010.js";import{k as un}from"./sphere-4fc809b1.js";import{t as pn,s as _t,g as fn}from"./BufferView-16c15c3d.js";import{t as O}from"./orientedBoundingBox-b0266713.js";import{t as P,n as H}from"./glsl-b445156e.js";import{s as dn}from"./ShaderBuilder-c0df35ce.js";import{Q as Et,t as hn}from"./InterleavedLayout-119001ed.js";import{T as gn,c as vn,d as mn}from"./renderState-7afaba56.js";import{t as xn}from"./VertexAttributeLocations-5351167d.js";function _i(o,e){if(o.type==="point")return ee(o,e,!1);if(So(o))switch(o.type){case"extent":return ee(o.center,e,!1);case"polygon":return ee(dt(o),e,!1);case"polyline":return ee(ft(o),e,!0);case"mesh":return ee(zo(o.vertexSpace,o.spatialReference)??o.extent.center,e,!1);case"multipoint":return}else switch(o.type){case"extent":return ee(wn(o),e,!0);case"polygon":return ee(dt(o),e,!0);case"polyline":return ee(ft(o),e,!0);case"multipoint":return}}function ft(o){const e=o.paths[0];if(!e||e.length===0)return null;const n=Yt(e,Wt(e)/2);return Ze(n[0],n[1],n[2],o.spatialReference)}function wn(o){return Ze(.5*(o.xmax+o.xmin),.5*(o.ymax+o.ymin),o.zmin!=null&&o.zmax!=null&&isFinite(o.zmin)&&isFinite(o.zmax)?.5*(o.zmax+o.zmin):void 0,o.spatialReference)}function dt(o){const e=o.rings[0];if(!e||e.length===0)return null;const n=Xt(o.rings,!!o.hasZ);return Ze(n[0],n[1],n[2],o.spatialReference)}function ee(o,e,n){const t=n?o:Ao(o);return e&&o?Kt(o,t,e)?t:null:t}function Ei(o,e,n,t=0){if(o){e||(e=$t());const i=o;let s=.5*i.width*(n-1),a=.5*i.height*(n-1);return i.width<1e-7*i.height?s+=a/20:i.height<1e-7*i.width&&(a+=s/20),no(e,i.xmin-s-t,i.ymin-a-t,i.xmax+s+t,i.ymax+a+t),e}return null}function Ui(o,e,n=null){const t=Zt(yt);return o!=null&&(t[0]=o[0],t[1]=o[1],t[2]=o[2],o.length>3&&(t[3]=o[3])),e!=null&&(t[3]=e),n&&Qt(t,t,n),t}function Ii(o=so,e,n,t=1){const i=new Array(3);if(e==null||n==null)i[0]=1,i[1]=1,i[2]=1;else{let s,a=0;for(let l=2;l>=0;l--){const p=o[l],r=p!=null,u=l===0&&!s&&!r,c=n[l];let f;p==="symbol-value"||u?f=c!==0?e[l]/c:1:r&&p!=="proportional"&&isFinite(p)&&(f=c!==0?p/c:1),f!=null&&(i[l]=f,s=f,a=Math.max(a,Math.abs(f)))}for(let l=2;l>=0;l--)i[l]==null?i[l]=s:i[l]===0&&(i[l]=.001*a)}for(let s=2;s>=0;s--)i[s]/=t;return io(i)}function bn(o){return o.isPrimitive!=null}function Hi(o){return yn(bn(o)?[o.width,o.depth,o.height]:o)?null:"Symbol sizes may not be negative values"}function yn(o){const e=n=>n==null||n>=0;return Array.isArray(o)?o.every(e):e(o)}function Bi(o,e,n,t=Pt()){return o&&ao(t,t,-o/180*Math.PI),e&&ro(t,t,e/180*Math.PI),n&&lo(t,t,n/180*Math.PI),t}function Gi(o,e,n){if(n.minDemResolution!=null)return n.minDemResolution;const t=Jt(e),i=eo(o)*t,s=to(o)*t,a=oo(o)*(e.isGeographic?1:t);return i===0&&s===0&&a===0?n.minDemResolutionForPoints:.01*Math.max(i,s,a)}function $n(o,e=!1){return o<=co?e?new Array(o).fill(0):new Array(o):pn(o)}function Li(o,e,n=null){const t=[],i=e.mapPositions,s=Pn(e,t),a=s.data,l=s.indices.length,p=Je(l);return zn(e,t,p),On(e,t,p),Sn(e,t,p),An(e,t,s.indices,p),Cn(e,t,s.indices,p),Dn(e,t),Mn(e,t,s.indices,p),Vn(e,t,a),new Y(o,t,i,2,n)}function Pn(o,e){const{attributeData:{position:n},removeDuplicateStartEnd:t}=o,i=Fn(n)&&t,s=n.length/3-(i?1:0),a=new Array(2*(s-1)),l=i?n.slice(0,-3):n;let p=0;for(let u=0;u<s-1;u++)a[p++]=u,a[p++]=u+1;const r=new O(l,a,3,i);return e.push(["position",r]),r}function zn(o,e,n){if(o.attributeData.colorFeature!=null)return;const t=o.attributeData.color;e.push(["color",new O(t??yt,n,4)])}function Sn(o,e,n){o.attributeData.normal&&e.push(["normal",new O(o.attributeData.normal,n,3)])}function An(o,e,n,t){const i=o.attributeData.colorFeature;i!=null&&(typeof i=="number"?e.push(["colorFeatureAttribute",new O([i],t,1,!0)]):e.push(["colorFeatureAttribute",new O(i,n,1,!0)]))}function On(o,e,n){o.attributeData.sizeFeature==null&&e.push(["size",new O([o.attributeData.size??1],n,1,!0)])}function Cn(o,e,n,t){const i=o.attributeData.sizeFeature;i!=null&&(typeof i=="number"?e.push(["sizeFeatureAttribute",new O([i],t,1,!0)]):e.push(["sizeFeatureAttribute",new O(i,n,1,!0)]))}function Dn(o,e){const{attributeData:{position:n,timeStamps:t}}=o;if(!t)return;const i=n.length/3,s=new Array(2*(i-1));let a=0;for(let l=0;l<i-1;l++)s[a++]=l,s[a++]=l+1;e.push(["timeStamps",new O(t,s,ae,!0)])}function Mn(o,e,n,t){const i=o.attributeData.opacityFeature;i!=null&&(typeof i=="number"?e.push(["opacityFeatureAttribute",new O([i],t,1,!0)]):e.push(["opacityFeatureAttribute",new O(i,n,1,!0)]))}function Vn(o,e,n){if(o.overlayInfo==null||o.overlayInfo.renderCoordsHelper.viewingMode!==1||!o.overlayInfo.spatialReference.isGeographic)return;const t=zt(n.length),i=uo(o.overlayInfo.spatialReference);for(let c=0;c<t.length;c+=3)po(n,c,t,c,i);const s=n.length/3,a=N(s+1);let l=jn,p=Tn,r=0,u=0;be(l,t[u++],t[u++]),u++,a[0]=0;for(let c=1;c<s+1;++c)c===s&&(u=0),be(p,t[u++],t[u++]),u++,r+=fo(l,p),a[c]=r,[l,p]=[p,l];e.push(["distanceToStart",new O(a,e[0][1].indices,1,!0)])}function Fn(o){const e=o.length;return o[0]===o[e-3]&&o[1]===o[e-2]&&o[2]===o[e-1]}const jn=Pe(),Tn=Pe(),ae=4;function Rn(o,e){const n=$n(o.length*ae),t=o[0],i=o[o.length-1];for(let s=0;s<o.length;s++)n[s*ae]=o[s],n[s*ae+1]=t,n[s*ae+2]=i,n[s*ae+3]=e+.5;return n}function ht(o,e){const n=o[e],t=o[e+1],i=o[e+2];return Math.sqrt(n*n+t*t+i*i)}function _n(o,e){const n=o[e],t=o[e+1],i=o[e+2],s=1/Math.sqrt(n*n+t*t+i*i);o[e]*=s,o[e+1]*=s,o[e+2]*=s}function gt(o,e,n){o[e]*=n,o[e+1]*=n,o[e+2]*=n}function En(o,e,n,t,i,s=e){(i=i||o)[s]=o[e]+n[t],i[s+1]=o[e+1]+n[t+1],i[s+2]=o[e+2]+n[t+2]}function Un(){return vt??(vt=In()),vt}function In(){const n=new O([0,0,0,255,255,0,255,255],[0,1,2,3],2,!0);return new Oo([["uv0",n]])}let vt=null;const Ie=[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5],[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5]],Hn=[0,0,1,-1,0,0,1,0,0,0,-1,0,0,1,0,0,0,-1],Bn=[0,0,1,0,1,1,0,1],Gn=[0,1,2,2,3,0,4,0,3,3,7,4,1,5,6,6,2,1,1,0,4,4,5,1,3,2,6,6,7,3,5,4,7,7,6,5],Ut=new Array(36);for(let o=0;o<6;o++)for(let e=0;e<6;e++)Ut[6*o+e]=o;const se=new Array(36);for(let o=0;o<6;o++)se[6*o]=0,se[6*o+1]=1,se[6*o+2]=2,se[6*o+3]=2,se[6*o+4]=3,se[6*o+5]=0;function qi(o,e){Array.isArray(e)||(e=[e,e,e]);const n=new Array(24);for(let t=0;t<8;t++)n[3*t]=Ie[t][0]*e[0],n[3*t+1]=Ie[t][1]*e[1],n[3*t+2]=Ie[t][2]*e[2];return new Y(o,[["position",new O(n,Gn,3,!0)],["normal",new O(Hn,Ut,3)],["uv0",new O(Bn,se,2)]])}const He=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,-.5,0],[0,.5,0]],Ln=[0,1,-1,1,1,0,0,1,1,-1,1,0,0,-1,-1,1,-1,0,0,-1,1,-1,-1,0],qn=[5,1,0,5,2,1,5,3,2,5,0,3,4,0,1,4,1,2,4,2,3,4,3,0],kn=[0,0,0,1,1,1,2,2,2,3,3,3,4,4,4,5,5,5,6,6,6,7,7,7];function ki(o,e){Array.isArray(e)||(e=[e,e,e]);const n=new Array(18);for(let t=0;t<6;t++)n[3*t]=He[t][0]*e[0],n[3*t+1]=He[t][1]*e[1],n[3*t+2]=He[t][2]*e[2];return new Y(o,[["position",new O(n,qn,3,!0)],["normal",new O(Ln,kn,3)]])}const Se=B(-.5,0,-.5),Ae=B(.5,0,-.5),Oe=B(0,0,.5),Ce=B(0,.5,0),ue=K(),pe=K(),de=K(),he=K(),ge=K();X(ue,Se,Ce),X(pe,Se,Ae),oe(de,ue,pe),L(de,de),X(ue,Ae,Ce),X(pe,Ae,Oe),oe(he,ue,pe),L(he,he),X(ue,Oe,Ce),X(pe,Oe,Se),oe(ge,ue,pe),L(ge,ge);const Be=[Se,Ae,Oe,Ce],Nn=[0,-1,0,de[0],de[1],de[2],he[0],he[1],he[2],ge[0],ge[1],ge[2]],Yn=[0,1,2,3,1,0,3,2,1,3,0,2],Wn=[0,0,0,1,1,1,2,2,2,3,3,3];function Ni(o,e){Array.isArray(e)||(e=[e,e,e]);const n=new Array(12);for(let t=0;t<4;t++)n[3*t]=Be[t][0]*e[0],n[3*t+1]=Be[t][1]*e[1],n[3*t+2]=Be[t][2]*e[2];return new Y(o,[["position",new O(n,Yn,3,!0)],["normal",new O(Nn,Wn,3)]])}function Yi(o,e,n,t,i={uv:!0}){const s=-Math.PI,a=2*Math.PI,l=-Math.PI/2,p=Math.PI,r=Math.max(3,Math.floor(n)),u=Math.max(2,Math.floor(t)),c=(r+1)*(u+1),f=N(3*c),b=N(3*c),$=N(2*c),m=[];let h=0;for(let v=0;v<=u;v++){const C=[],d=v/u,A=l+d*p,S=Math.cos(A);for(let y=0;y<=r;y++){const R=y/r,w=s+R*a,F=Math.cos(w)*S,V=Math.sin(A),Z=-Math.sin(w)*S;f[3*h]=F*e,f[3*h+1]=V*e,f[3*h+2]=Z*e,b[3*h]=F,b[3*h+1]=V,b[3*h+2]=Z,$[2*h]=R,$[2*h+1]=d,C.push(h),++h}m.push(C)}const g=new Array;for(let v=0;v<u;v++)for(let C=0;C<r;C++){const d=m[v][C],A=m[v][C+1],S=m[v+1][C+1],y=m[v+1][C];v===0?(g.push(d),g.push(S),g.push(y)):v===u-1?(g.push(d),g.push(A),g.push(S)):(g.push(d),g.push(A),g.push(S),g.push(S),g.push(y),g.push(d))}const x=[["position",new O(f,g,3,!0)],["normal",new O(b,g,3,!0)]];return i.uv&&x.push(["uv0",new O($,g,2,!0)]),i.offset&&(x[0][0]="offset",x.push(["position",new O(Float64Array.from(i.offset),Je(g.length),3,!0)])),new Y(o,x)}function Wi(o,e,n,t){const i=Xn(e,n,t);return new Y(o,i)}function Xn(o,e,n){const t=o;let i,s;if(n)i=[0,-1,0,1,0,0,0,0,1,-1,0,0,0,0,-1,0,1,0],s=[0,1,2,0,2,3,0,3,4,0,4,1,1,5,2,2,5,3,3,5,4,4,5,1];else{const r=t*(1+Math.sqrt(5))/2;i=[-t,r,0,t,r,0,-t,-r,0,t,-r,0,0,-t,r,0,t,r,0,-t,-r,0,t,-r,r,0,-t,r,0,t,-r,0,-t,-r,0,t],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1]}for(let r=0;r<i.length;r+=3)gt(i,r,o/ht(i,r));let a={};function l(r,u){r>u&&([r,u]=[u,r]);const c=r.toString()+"."+u.toString();if(a[c])return a[c];let f=i.length;return i.length+=3,En(i,3*r,i,3*u,i,f),gt(i,f,o/ht(i,f)),f/=3,a[c]=f,f}for(let r=0;r<e;r++){const u=s.length,c=new Array(4*u);for(let f=0;f<u;f+=3){const b=s[f],$=s[f+1],m=s[f+2],h=l(b,$),g=l($,m),x=l(m,b),v=4*f;c[v]=b,c[v+1]=h,c[v+2]=x,c[v+3]=$,c[v+4]=g,c[v+5]=h,c[v+6]=m,c[v+7]=x,c[v+8]=g,c[v+9]=h,c[v+10]=g,c[v+11]=x}s=c,a={}}const p=at(i);for(let r=0;r<p.length;r+=3)_n(p,r);return[["position",new O(at(i),s,3,!0)],["normal",new O(p,s,3,!0)]]}function Xi(o,{normal:e,position:n,color:t,rotation:i,size:s,centerOffsetAndDistance:a,uvi:l,featureAttribute:p,olidColor:r=null}={}){const u=n?tt(n):T(),c=e?tt(e):St(0,0,1),f=t?[t[0],t[1],t[2],t.length>3?t[3]:255]:[255,255,255,255],b=s!=null&&s.length===2?s:[1,1],$=i!=null?[i]:[0],m=Je(1),h=[["position",new O(u,m,3,!0)],["normal",new O(c,m,3,!0)],["color",new O(f,m,4,!0)],["size",new O(b,m,2)],["rotation",new O($,m,1,!0)]];if(l&&h.push(["uvi",new O(l,m,l.length)]),a!=null){const g=[a[0],a[1],a[2],a[3]];h.push(["centerOffsetAndDistance",new O(g,m,4)])}if(p){const g=[p[0],p[1],p[2],p[3]];h.push(["featureAttribute",new O(g,m,4)])}return new Y(o,h,null,1,r,void 0,Un())}function Kn(o,e,n,t,i=!0,s=!0){let a=0;const l=e,p=o;let r=B(0,a,0),u=B(0,a+p,0),c=B(0,-1,0),f=B(0,1,0);t&&(a=p,u=B(0,0,0),r=B(0,a,0),c=B(0,1,0),f=B(0,-1,0));const b=[u,r],$=[c,f],m=n+2,h=Math.sqrt(p*p+l*l);if(t)for(let d=n-1;d>=0;d--){const A=d*(2*Math.PI/n),S=B(Math.cos(A)*l,a,Math.sin(A)*l);b.push(S);const y=B(p*Math.cos(A)/h,-l/h,p*Math.sin(A)/h);$.push(y)}else for(let d=0;d<n;d++){const A=d*(2*Math.PI/n),S=B(Math.cos(A)*l,a,Math.sin(A)*l);b.push(S);const y=B(p*Math.cos(A)/h,l/h,p*Math.sin(A)/h);$.push(y)}const g=new Array,x=new Array;if(i){for(let d=3;d<b.length;d++)g.push(1),g.push(d-1),g.push(d),x.push(0),x.push(0),x.push(0);g.push(b.length-1),g.push(2),g.push(1),x.push(0),x.push(0),x.push(0)}if(s){for(let d=3;d<b.length;d++)g.push(d),g.push(d-1),g.push(0),x.push(d),x.push(d-1),x.push(1);g.push(0),g.push(2),g.push(b.length-1),x.push(1),x.push(2),x.push($.length-1)}const v=N(3*m);for(let d=0;d<m;d++)v[3*d]=b[d][0],v[3*d+1]=b[d][1],v[3*d+2]=b[d][2];const C=N(3*m);for(let d=0;d<m;d++)C[3*d]=$[d][0],C[3*d+1]=$[d][1],C[3*d+2]=$[d][2];return[["position",new O(v,g,3,!0)],["normal",new O(C,x,3,!0)]]}function Ki(o,e,n,t,i,s=!0,a=!0){return new Y(o,Kn(e,n,t,i,s,a))}function Zi(o,e,n,t,i,s,a){const l=i?st(i):B(1,0,0),p=s?st(s):B(0,0,0);a??(a=!0);const r=K();L(r,l);const u=K();G(u,r,Math.abs(e));const c=K();G(c,u,-.5),q(c,c,p);const f=B(0,1,0);Math.abs(1-Ke(r,f))<.2&&ne(f,0,0,1);const b=K();oe(b,r,f),L(b,b),oe(f,b,r);const $=2*t+(a?2:0),m=t+(a?2:0),h=N(3*$),g=N(3*m),x=N(2*$),v=new Array(3*t*(a?4:2)),C=new Array(3*t*(a?4:2));a&&(h[3*($-2)]=c[0],h[3*($-2)+1]=c[1],h[3*($-2)+2]=c[2],x[2*($-2)]=0,x[2*($-2)+1]=0,h[3*($-1)]=h[3*($-2)]+u[0],h[3*($-1)+1]=h[3*($-2)+1]+u[1],h[3*($-1)+2]=h[3*($-2)+2]+u[2],x[2*($-1)]=1,x[2*($-1)+1]=1,g[3*(m-2)]=-r[0],g[3*(m-2)+1]=-r[1],g[3*(m-2)+2]=-r[2],g[3*(m-1)]=r[0],g[3*(m-1)+1]=r[1],g[3*(m-1)+2]=r[2]);const d=(w,F,V)=>{v[w]=F,C[w]=V};let A=0;const S=K(),y=K();for(let w=0;w<t;w++){const F=w*(2*Math.PI/t);G(S,f,Math.sin(F)),G(y,b,Math.cos(F)),q(S,S,y),g[3*w]=S[0],g[3*w+1]=S[1],g[3*w+2]=S[2],G(S,S,n),q(S,S,c),h[3*w]=S[0],h[3*w+1]=S[1],h[3*w+2]=S[2],x[2*w]=w/t,x[2*w+1]=0,h[3*(w+t)]=h[3*w]+u[0],h[3*(w+t)+1]=h[3*w+1]+u[1],h[3*(w+t)+2]=h[3*w+2]+u[2],x[2*(w+t)]=w/t,x[2*w+1]=1;const V=(w+1)%t;d(A++,w,w),d(A++,w+t,w),d(A++,V,V),d(A++,V,V),d(A++,w+t,w),d(A++,V+t,V)}if(a){for(let w=0;w<t;w++){const F=(w+1)%t;d(A++,$-2,m-2),d(A++,w,m-2),d(A++,F,m-2)}for(let w=0;w<t;w++){const F=(w+1)%t;d(A++,w+t,m-1),d(A++,$-1,m-1),d(A++,F+t,m-1)}}const R=[["position",new O(h,v,3,!0)],["normal",new O(g,C,3,!0)],["uv0",new O(x,v,2,!0)]];return new Y(o,R)}function Qi(o,e,n,t,i,s){t=t||10,i=i==null||i,_t(e.length>1);const a=[[0,0,0]],l=[],p=[];for(let r=0;r<t;r++){l.push([0,-r-1,-(r+1)%t-1]);const u=r/t*2*Math.PI;p.push([Math.cos(u)*n,Math.sin(u)*n])}return Zn(o,p,e,a,l,i,s)}function Zn(o,e,n,t,i,s,a=B(0,0,0)){const l=e.length,p=N(n.length*l*3+(6*t.length||0)),r=N(n.length*l*3+(t?6:0)),u=new Array,c=new Array;let f=0,b=0;const $=T(),m=T(),h=T(),g=T(),x=T(),v=T(),C=T(),d=T(),A=T(),S=T(),y=T(),R=T(),w=T(),F=rn();ne(A,0,1,0),X(m,n[1],n[0]),L(m,m),s?(q(d,n[0],a),L(h,d)):ne(h,0,0,1),mt(m,h,A,A,x,h,xt),k(g,h),k(R,x);for(let z=0;z<t.length;z++)G(v,x,t[z][0]),G(d,h,t[z][2]),q(v,v,d),q(v,v,n[0]),p[f++]=v[0],p[f++]=v[1],p[f++]=v[2];r[b++]=-m[0],r[b++]=-m[1],r[b++]=-m[2];for(let z=0;z<i.length;z++)u.push(i[z][0]>0?i[z][0]:-i[z][0]-1+t.length),u.push(i[z][1]>0?i[z][1]:-i[z][1]-1+t.length),u.push(i[z][2]>0?i[z][2]:-i[z][2]-1+t.length),c.push(0),c.push(0),c.push(0);let V=t.length;const Z=t.length-1;for(let z=0;z<n.length;z++){let me=!1;z>0&&(k($,m),z<n.length-1?(X(m,n[z+1],n[z]),L(m,m)):me=!0,q(S,$,m),L(S,S),q(y,n[z-1],g),ln(n[z],S,F),cn(F,un(y,$),d)?(X(d,d,n[z]),L(h,d),oe(x,S,h),L(x,x)):mt(S,g,R,A,x,h,xt),k(g,h),k(R,x)),s&&(q(d,n[z],a),L(w,d));for(let J=0;J<l;J++)if(G(v,x,e[J][0]),G(d,h,e[J][1]),q(v,v,d),L(C,v),r[b++]=C[0],r[b++]=C[1],r[b++]=C[2],q(v,v,n[z]),p[f++]=v[0],p[f++]=v[1],p[f++]=v[2],!me){const Re=(J+1)%l;u.push(V+J),u.push(V+l+J),u.push(V+Re),u.push(V+Re),u.push(V+l+J),u.push(V+l+Re);for(let _e=0;_e<6;_e++){const Nt=u.length-6;c.push(u[Nt+_e]-Z)}}V+=l}const ce=n[n.length-1];for(let z=0;z<t.length;z++)G(v,x,t[z][0]),G(d,h,t[z][1]),q(v,v,d),q(v,v,ce),p[f++]=v[0],p[f++]=v[1],p[f++]=v[2];const Q=b/3;r[b++]=m[0],r[b++]=m[1],r[b++]=m[2];const W=V-l;for(let z=0;z<i.length;z++)u.push(i[z][0]>=0?V+i[z][0]:-i[z][0]-1+W),u.push(i[z][2]>=0?V+i[z][2]:-i[z][2]-1+W),u.push(i[z][1]>=0?V+i[z][1]:-i[z][1]-1+W),c.push(Q),c.push(Q),c.push(Q);const ie=[["position",new O(p,u,3,!0)],["normal",new O(r,c,3,!0)]];return new Y(o,ie)}function Ji(o,e,n,t,i){const s=zt(3*e.length),a=new Array(2*(e.length-1));let l=0,p=0;for(let u=0;u<e.length;u++){for(let c=0;c<3;c++)s[l++]=e[u][c];u>0&&(a[p++]=u-1,a[p++]=u)}const r=[["position",new O(s,a,3,!0)]];if(n&&n.length===e.length&&n[0].length===3){const u=N(3*n.length);let c=0;for(let f=0;f<e.length;f++)for(let b=0;b<3;b++)u[c++]=n[f][b];r.push(["normal",new O(u,a,3,!0)])}if(t&&r.push(["color",new O(t,an(t.length/4),4)]),i&&i.length===e.length){const u=Rn(i,1);r.push(["timeStamps",new O(u,a,ae,!0)])}return new Y(o,r,null,2)}function es(o,e,n,t,i,s=0){const a=new Array(18),l=[[-n,s,i/2],[t,s,i/2],[0,e+s,i/2],[-n,s,-i/2],[t,s,-i/2],[0,e+s,-i/2]],p=[0,1,2,3,0,2,2,5,3,1,4,5,5,2,1,1,0,3,3,4,1,4,3,5];for(let r=0;r<6;r++)a[3*r]=l[r][0],a[3*r+1]=l[r][1],a[3*r+2]=l[r][2];return new Y(o,[["position",new O(a,p,3,!0)]])}function ts(o,e){const n=o.getMutableAttribute("position").data;for(let t=0;t<n.length;t+=3){const i=n[t],s=n[t+1],a=n[t+2];ne(fe,i,s,a),le(fe,fe,e),n[t]=fe[0],n[t+1]=fe[1],n[t+2]=fe[2]}}function os(o,e=o){const n=o.attributes,t=n.get("position").data,i=n.get("normal").data;if(i){const s=e.getMutableAttribute("normal").data;for(let a=0;a<i.length;a+=3){const l=i[a+1];s[a+1]=-i[a+2],s[a+2]=l}}if(t){const s=e.getMutableAttribute("position").data;for(let a=0;a<t.length;a+=3){const l=t[a+1];s[a+1]=-t[a+2],s[a+2]=l}}}function Ge(o,e,n,t,i){return!(Math.abs(Ke(e,o))>i)&&(oe(n,o,e),L(n,n),oe(t,n,o),L(t,t),!0)}function mt(o,e,n,t,i,s,a){return Ge(o,e,i,s,a)||Ge(o,n,i,s,a)||Ge(o,t,i,s,a)}const xt=.99619469809,fe=T();function Qn(o){return o instanceof Float32Array&&o.length>=16}function Jn(o){return Array.isArray(o)&&o.length>=16}function ei(o){return Qn(o)||Jn(o)}const It=.5;function ti(o,e){o.include(Vt),o.attributes.add("position","vec3"),o.attributes.add("normal","vec3"),o.attributes.add("centerOffsetAndDistance","vec4");const n=o.vertex;Co(n,e),Do(n,e),n.uniforms.add(new Qe("viewport",t=>t.camera.fullViewport),new qe("polygonOffset",t=>t.shaderPolygonOffset),new Ve("cameraGroundRelative",t=>t.camera.aboveGround?1:-1)),e.hasVerticalOffset&&Mo(n),n.code.add(P`struct ProjectHUDAux {
vec3 posModel;
vec3 posView;
vec3 vnormal;
float distanceToCamera;
float absCosAngle;
};`),n.code.add(P`
    float applyHUDViewDependentPolygonOffset(float pointGroundDistance, float absCosAngle, inout vec3 posView) {
      float pointGroundSign = ${e.terrainDepthTest?P.float(0):P`sign(pointGroundDistance)`};
      if (pointGroundSign == 0.0) {
        pointGroundSign = cameraGroundRelative;
      }

      // cameraGroundRelative is -1 if camera is below ground, 1 if above ground
      // groundRelative is 1 if both camera and symbol are on the same side of the ground, -1 otherwise
      float groundRelative = cameraGroundRelative * pointGroundSign;

      // view angle dependent part of polygon offset emulation: we take the absolute value because the sign that is
      // dropped is instead introduced using the ground-relative position of the symbol and the camera
      if (polygonOffset > .0) {
        float cosAlpha = clamp(absCosAngle, 0.01, 1.0);
        float tanAlpha = sqrt(1.0 - cosAlpha * cosAlpha) / cosAlpha;
        float factor = (1.0 - tanAlpha / viewport[2]);

        // same side of the terrain
        if (groundRelative > 0.0) {
          posView *= factor;
        }
        // opposite sides of the terrain
        else {
          posView /= factor;
        }
      }

      return groundRelative;
    }
  `),e.draped&&!e.hasVerticalOffset||Vo(n),e.draped||(n.uniforms.add(new Ve("perDistancePixelRatio",t=>Math.tan(t.camera.fovY/2)/(t.camera.fullViewport[2]/2))),n.code.add(P`
    void applyHUDVerticalGroundOffset(vec3 normalModel, inout vec3 posModel, inout vec3 posView) {
      float distanceToCamera = length(posView);

      // Compute offset in world units for a half pixel shift
      float pixelOffset = distanceToCamera * perDistancePixelRatio * ${P.float(It)};

      // Apply offset along normal in the direction away from the ground surface
      vec3 modelOffset = normalModel * cameraGroundRelative * pixelOffset;

      // Apply the same offset also on the view space position
      vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;

      posModel += modelOffset;
      posView += viewOffset;
    }
  `)),e.screenCenterOffsetUnitsEnabled&&Ft(n),e.hasScreenSizePerspective&&jt(n),n.code.add(P`
    vec4 projectPositionHUD(out ProjectHUDAux aux) {
      vec3 centerOffset = centerOffsetAndDistance.xyz;
      float pointGroundDistance = centerOffsetAndDistance.w;

      aux.posModel = position;
      aux.posView = (view * vec4(aux.posModel, 1.0)).xyz;
      aux.vnormal = normal;
      ${e.draped?"":"applyHUDVerticalGroundOffset(aux.vnormal, aux.posModel, aux.posView);"}

      // Screen sized offset in world space, used for example for line callouts
      // Note: keep this implementation in sync with the CPU implementation, see
      //   - MaterialUtil.verticalOffsetAtDistance
      //   - HUDMaterial.applyVerticalOffsetTransformation

      aux.distanceToCamera = length(aux.posView);

      vec3 viewDirObjSpace = normalize(cameraPosition - aux.posModel);
      float cosAngle = dot(aux.vnormal, viewDirObjSpace);

      aux.absCosAngle = abs(cosAngle);

      ${e.hasScreenSizePerspective&&(e.hasVerticalOffset||e.screenCenterOffsetUnitsEnabled)?"vec3 perspectiveFactor = screenSizePerspectiveScaleFactor(aux.absCosAngle, aux.distanceToCamera, screenSizePerspectiveAlignment);":""}

      ${e.hasVerticalOffset?e.hasScreenSizePerspective?"float verticalOffsetScreenHeight = applyScreenSizePerspectiveScaleFactorFloat(verticalOffset.x, perspectiveFactor);":"float verticalOffsetScreenHeight = verticalOffset.x;":""}

      ${e.hasVerticalOffset?P`
            float worldOffset = clamp(verticalOffsetScreenHeight * verticalOffset.y * aux.distanceToCamera, verticalOffset.z, verticalOffset.w);
            vec3 modelOffset = aux.vnormal * worldOffset;
            aux.posModel += modelOffset;
            vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;
            aux.posView += viewOffset;
            // Since we elevate the object, we need to take that into account
            // in the distance to ground
            pointGroundDistance += worldOffset;`:""}

      float groundRelative = applyHUDViewDependentPolygonOffset(pointGroundDistance, aux.absCosAngle, aux.posView);

      ${e.screenCenterOffsetUnitsEnabled?"":P`
            // Apply x/y in view space, but z in screen space (i.e. along posView direction)
            aux.posView += vec3(centerOffset.x, centerOffset.y, 0.0);

            // Same material all have same z != 0.0 condition so should not lead to
            // branch fragmentation and will save a normalization if it's not needed
            if (centerOffset.z != 0.0) {
              aux.posView -= normalize(aux.posView) * centerOffset.z;
            }
          `}

      vec4 posProj = proj * vec4(aux.posView, 1.0);

      ${e.screenCenterOffsetUnitsEnabled?e.hasScreenSizePerspective?"float centerOffsetY = applyScreenSizePerspectiveScaleFactorFloat(centerOffset.y, perspectiveFactor);":"float centerOffsetY = centerOffset.y;":""}

      ${e.screenCenterOffsetUnitsEnabled?"posProj.xy += vec2(centerOffset.x, centerOffsetY) * pixelRatio * 2.0 / viewport.zw * posProj.w;":""}

      // constant part of polygon offset emulation
      posProj.z -= groundRelative * polygonOffset * posProj.w;
      return posProj;
    }
  `)}function et(o){o.uniforms.add(new Fo("alignPixelEnabled",e=>e.alignPixelEnabled)),o.code.add(P`vec4 alignToPixelCenter(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.500123) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = (floor(xy * widthHeight) + vec2(0.5)) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`),o.code.add(P`vec4 alignToPixelOrigin(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.5) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = floor((xy + 0.5 * pixelSz) * widthHeight) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`)}function oi(o,e){const{vertex:n,fragment:t}=o;o.include(jo,e),n.include(et),n.main.add(P`vec4 posProjCenter;
if (dot(position, position) > 0.0) {
ProjectHUDAux projectAux;
vec4 posProj = projectPositionHUD(projectAux);
posProjCenter = alignToPixelCenter(posProj, viewport.zw);
forwardViewPosDepth(projectAux.posView);
vec3 vpos = projectAux.posModel;
if (rejectBySlice(vpos)) {
posProjCenter = vec4(1e038, 1e038, 1e038, 1.0);
}
} else {
posProjCenter = vec4(1e038, 1e038, 1e038, 1.0);
}
gl_Position = posProjCenter;
gl_PointSize = 1.0;`),t.main.add(P`fragColor = vec4(1);
if(discardByTerrainDepth()) {
fragColor.g = 0.5;
}`)}function ni(o){o.vertex.uniforms.add(new Ve("renderTransparentlyOccludedHUD",e=>e.hudRenderStyle===0?1:e.hudRenderStyle===1?0:.75),new Qe("viewport",e=>e.camera.fullViewport),new Tt("hudVisibilityTexture",e=>{var n;return(n=e.hudVisibility)==null?void 0:n.getTexture()})),o.vertex.include(et),o.vertex.code.add(P`bool testHUDVisibility(vec4 posProj) {
vec4 posProjCenter = alignToPixelCenter(posProj, viewport.zw);
vec4 occlusionPixel = texture(hudVisibilityTexture, .5 + .5 * posProjCenter.xy / posProjCenter.w);
if (renderTransparentlyOccludedHUD > 0.5) {
return occlusionPixel.r * occlusionPixel.g > 0.0 && occlusionPixel.g * renderTransparentlyOccludedHUD < 1.0;
}
return occlusionPixel.r * occlusionPixel.g > 0.0 && occlusionPixel.g == 1.0;
}`)}class ii extends To{constructor(e,n,t){super(e,"vec4",2,(i,s,a)=>i.setUniform4fv(e,n(s,a),t))}}function si(o){const e=new dn,{signedDistanceFieldEnabled:n,occlusionTestEnabled:t,horizonCullingEnabled:i,pixelSnappingEnabled:s,hasScreenSizePerspective:a,debugDrawLabelBorder:l,hasVVSize:p,hasVVColor:r,hasRotation:u,occludedFragmentFade:c,sampleSignedDistanceFieldTexelCenter:f}=o;e.include(ti,o),e.vertex.include(Ro,o);const{occlusionPass:b,output:$,oitPass:m}=o;if(b)return e.include(oi,o),e;const{vertex:h,fragment:g}=e;e.include(Vt),e.include(_o,o),e.include(Eo,o),t&&e.include(ni),g.include(Uo),e.varyings.add("vcolor","vec4"),e.varyings.add("vtc","vec2"),e.varyings.add("vsize","vec2");const x=$===9,v=x&&t;v&&e.varyings.add("voccluded","float"),h.uniforms.add(new Qe("viewport",y=>y.camera.fullViewport),new rt("screenOffset",(y,R)=>be(De,2*y.screenOffset[0]*R.camera.pixelRatio,2*y.screenOffset[1]*R.camera.pixelRatio)),new rt("anchorPosition",y=>$e(y)),new Ee("materialColor",y=>y.color),new qe("materialRotation",y=>y.rotation),new lt("tex",y=>y.texture)),Ft(h),n&&(h.uniforms.add(new Ee("outlineColor",y=>y.outlineColor)),g.uniforms.add(new Ee("outlineColor",y=>wt(y)?y.outlineColor:ho),new qe("outlineSize",y=>wt(y)?y.outlineSize:0))),i&&h.uniforms.add(new ii("pointDistanceSphere",(y,R)=>{const w=R.camera.eye,F=y.origin;return go(F[0]-w[0],F[1]-w[1],F[2]-w[2],vo.radius)})),s&&h.include(et),a&&(Io(h),jt(h)),l&&e.varyings.add("debugBorderCoords","vec4"),e.attributes.add("uv0","vec2"),e.attributes.add("uvi","vec4"),e.attributes.add("color","vec4"),e.attributes.add("size","vec2"),e.attributes.add("rotation","float"),(p||r)&&e.attributes.add("featureAttribute","vec4"),h.code.add(i?P`bool behindHorizon(vec3 posModel) {
vec3 camToEarthCenter = pointDistanceSphere.xyz - localOrigin;
vec3 camToPos = pointDistanceSphere.xyz + posModel;
float earthRadius = pointDistanceSphere.w;
float a = dot(camToPos, camToPos);
float b = dot(camToPos, camToEarthCenter);
float c = dot(camToEarthCenter, camToEarthCenter) - earthRadius * earthRadius;
return b > 0.0 && b < a && b * b  > a * c;
}`:P`bool behindHorizon(vec3 posModel) { return false; }`),h.main.add(P`
    ProjectHUDAux projectAux;
    vec4 posProj = projectPositionHUD(projectAux);
    forwardObjectAndLayerIdColor();

    if (rejectBySlice(projectAux.posModel)) {
      // Project outside of clip plane
      gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
      return;
    }

    if (behindHorizon(projectAux.posModel)) {
      // Project outside of clip plane
      gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
      return;
    }

    vec2 inputSize;
    ${H(a,P`
        inputSize = screenSizePerspectiveScaleVec2(size, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspective);
        vec2 screenOffsetScaled = screenSizePerspectiveScaleVec2(screenOffset, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspectiveAlignment);`,P`
        inputSize = size;
        vec2 screenOffsetScaled = screenOffset;`)}
    ${H(p,P`inputSize *= vvScale(featureAttribute).xx;`)}

    vec2 combinedSize = inputSize * pixelRatio;
    vec4 quadOffset = vec4(0.0);

    ${H(t,P`
    bool visible = testHUDVisibility(posProj);
    if (!visible) {
      vtc = vec2(0.0);
      ${H(l,"debugBorderCoords = vec4(0.5, 0.5, 1.5 / combinedSize);")}
      return;
    }`)}
    ${H(v,P`voccluded = visible ? 0.0 : 1.0;`)}
  `);const C=P`
      vec2 uv = mix(uvi.xy, uvi.zw, bvec2(uv0));
      vec2 texSize = vec2(textureSize(tex, 0));
      uv = mix(vec2(1.0), uv / texSize, lessThan(uv, vec2(${ri})));
      quadOffset.xy = (uv0 - anchorPosition) * 2.0 * combinedSize;

      ${H(u,P`
          float angle = radians(materialRotation + rotation);
          float cosAngle = cos(angle);
          float sinAngle = sin(angle);
          mat2 rotate = mat2(cosAngle, -sinAngle, sinAngle,  cosAngle);

          quadOffset.xy = rotate * quadOffset.xy;
        `)}

      quadOffset.xy = (quadOffset.xy + screenOffsetScaled) / viewport.zw * posProj.w;
  `,d=s?n?P`posProj = alignToPixelOrigin(posProj, viewport.zw) + quadOffset;`:P`posProj += quadOffset;
if (inputSize.x == size.x) {
posProj = alignToPixelOrigin(posProj, viewport.zw);
}`:P`posProj += quadOffset;`;h.main.add(P`
    ${C}
    ${r?"vcolor = interpolateVVColor(featureAttribute.y) * materialColor;":"vcolor = color / 255.0 * materialColor;"}

    ${H($===10,P`vcolor.a = 1.0;`)}

    bool alphaDiscard = vcolor.a < ${P.float(te)};
    ${H(n,`alphaDiscard = alphaDiscard && outlineColor.a < ${P.float(te)};`)}
    if (alphaDiscard) {
      // "early discard" if both symbol color (= fill) and outline color (if applicable) are transparent
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
      return;
    } else {
      ${d}
      gl_Position = posProj;
    }

    vtc = uv;

    ${H(l,P`debugBorderCoords = vec4(uv01, 1.5 / combinedSize);`)}
    vsize = inputSize;
  `),g.uniforms.add(new lt("tex",y=>y.texture)),c&&!x&&g.uniforms.add(new Tt("depthMap",y=>y.mainDepth),new Ve("occludedOpacity",y=>y.hudOccludedFragmentOpacity));const A=l?P`(isBorder > 0.0 ? 0.0 : ${P.float(te)})`:P.float(te),S=P`
    ${H(l,P`float isBorder = float(any(lessThan(debugBorderCoords.xy, debugBorderCoords.zw)) || any(greaterThan(debugBorderCoords.xy, 1.0 - debugBorderCoords.zw)));`)}

    vec2 samplePos = vtc;

    ${H(f,P`
      float txSize = float(textureSize(tex, 0).x);
      float texelSize = 1.0 / txSize;

      // Calculate how much we have to add/subtract to/from each texel to reach the size of an onscreen pixel
      vec2 scaleFactor = (vsize - txSize) * texelSize;
      samplePos += (vec2(1.0, -1.0) * texelSize) * scaleFactor;`)}

    ${n?P`
      vec4 fillPixelColor = vcolor;

      // Get distance in output units (i.e. pixels)

      float sdf = texture(tex, samplePos).r;
      float pixelDistance = sdf * vsize.x;

      // Create smooth transition from the icon into its outline
      float fillAlphaFactor = clamp(0.5 - pixelDistance, 0.0, 1.0);
      fillPixelColor.a *= fillAlphaFactor;

      if (outlineSize > 0.25) {
        vec4 outlinePixelColor = outlineColor;
        float clampedOutlineSize = min(outlineSize, 0.5*vsize.x);

        // Create smooth transition around outline
        float outlineAlphaFactor = clamp(0.5 - (abs(pixelDistance) - 0.5*clampedOutlineSize), 0.0, 1.0);
        outlinePixelColor.a *= outlineAlphaFactor;

        if (
          outlineAlphaFactor + fillAlphaFactor < ${A} ||
          fillPixelColor.a + outlinePixelColor.a < ${P.float(te)}
        ) {
          discard;
        }

        // perform un-premultiplied over operator (see https://en.wikipedia.org/wiki/Alpha_compositing#Description)
        float compositeAlpha = outlinePixelColor.a + fillPixelColor.a * (1.0 - outlinePixelColor.a);
        vec3 compositeColor = vec3(outlinePixelColor) * outlinePixelColor.a +
          vec3(fillPixelColor) * fillPixelColor.a * (1.0 - outlinePixelColor.a);

        ${H(!x,P`fragColor = vec4(compositeColor, compositeAlpha);`)}
      } else {
        if (fillAlphaFactor < ${A}) {
          discard;
        }

        ${H(!x,P`fragColor = premultiplyAlpha(fillPixelColor);`)}
      }

      // visualize SDF:
      // fragColor = vec4(clamp(-pixelDistance/vsize.x*2.0, 0.0, 1.0), clamp(pixelDistance/vsize.x*2.0, 0.0, 1.0), 0.0, 1.0);
      `:P`
          vec4 texColor = texture(tex, samplePos, -0.5);
          if (texColor.a < ${A}) {
            discard;
          }
          ${H(!x,P`fragColor = texColor * premultiplyAlpha(vcolor);`)}
          `}

    ${H(c&&!x,P`
        float zSample = texelFetch(depthMap, ivec2(gl_FragCoord.xy), 0).x;
        if (zSample < gl_FragCoord.z) {
          fragColor *= occludedOpacity;
        }
        `)}

    ${H(!x&&l,P`fragColor = mix(fragColor, vec4(1.0, 0.0, 1.0, 1.0), isBorder * 0.5);`)}
  `;switch($){case 0:case 1:e.outputs.add("fragColor","vec4",0),$===1&&e.outputs.add("fragEmission","vec4",1),m===1&&e.outputs.add("fragAlpha","float",$===1?2:1),g.main.add(P`
        ${S}
        ${H(m===2,P`fragColor.rgb /= fragColor.a;`)}
        ${H($===1,P`fragEmission = vec4(0.0);`)}
        ${H(m===1,P`fragAlpha = fragColor.a;`)}`);break;case 10:g.main.add(P`
        ${S}
        outputObjectAndLayerIdColor();`);break;case 9:e.include(Ho,o),g.main.add(P`
        ${S}
        outputHighlight(${H(v,P`voccluded == 1.0`,P`false`)});`)}return e}function wt(o){return o.outlineColor[3]>0&&o.outlineSize>0}function $e(o){return o.textureIsSignedDistanceField?ai(o.anchorPosition,o.distanceFieldBoundingBox,De):mo(De,o.anchorPosition),De}function ai(o,e,n){be(n,o[0]*(e[2]-e[0])+e[0],o[1]*(e[3]-e[1])+e[1])}const De=Pe(),Fe=32e3,ri=P.float(Fe),li=Object.freeze(Object.defineProperty({__proto__:null,build:si,calculateAnchorPosition:$e,fullUV:Fe},Symbol.toStringTag,{value:"Module"}));class ci extends Bo{constructor(e,n){super(e,n,new Go(li,()=>xo(()=>import("./HUDMaterial.glsl-17cbdd6e.js"),["assets/HUDMaterial.glsl-17cbdd6e.js","assets/index-e26187ea.js","assets/index-55395e24.css","assets/OutputColorHighlightOID.glsl-af0be5ed.js","assets/Indices-32b4f5c3.js","assets/BufferView-16c15c3d.js","assets/triangle-e56fe4c8.js","assets/sphere-4fc809b1.js","assets/vectorStacks-25a05f19.js","assets/quatf64-216ddd5a.js","assets/lineSegment-2943abf5.js","assets/renderState-7afaba56.js","assets/glsl-b445156e.js","assets/projectVectorToVector-363fec2c.js","assets/projectPointToVector-7df56699.js","assets/frustum-644af329.js","assets/plane-5c7d6010.js","assets/orientedBoundingBox-b0266713.js","assets/quat-6233dae0.js","assets/spatialReferenceEllipsoidUtils-d53cf879.js","assets/computeTranslationToOriginAndRotation-1e14f9d5.js","assets/VertexAttributeLocations-5351167d.js","assets/VertexElementDescriptor-2925c6af.js","assets/ShaderBuilder-c0df35ce.js","assets/meshVertexSpaceUtils-a75c7dfa.js","assets/MeshLocalVertexSpace-5bf21acd.js","assets/hydratedFeatures-bbb53066.js","assets/vec3f32-5edf24fc.js","assets/InterleavedLayout-119001ed.js","assets/types-d99602e0.js"])),xn([Ht,Gt()].map(hn))),this.primitiveType=n.occlusionPass?ot.POINTS:ot.TRIANGLE_STRIP}initializePipeline(e){const{oitPass:n,hasPolygonOffset:t,draped:i,output:s,depthTestEnabled:a,occlusionPass:l}=e,p=a&&!i&&n!==1&&!l&&s!==9;return gn({blending:Rt(s)?Lo(n,!0):null,depthTest:a&&!i?{func:515}:null,depthWrite:p?vn:null,drawBuffers:qo(n,s),colorWrite:mn,polygonOffset:t?ui:null})}}const ui={factor:0,units:-4},Ht=Et().vec2u8("uv0",{glNormalized:!0}),Bt=Et().vec3f("position").vec3f("normal").vec4i16("uvi").vec4u8("color").vec2f("size").f32("rotation").vec4f("centerOffsetAndDistance").vec4f("featureAttribute"),pi=Bt.clone().vec4u8("olidColor");function Gt(){return ko()?pi:Bt}class _ extends No{constructor(e){super(),this.spherical=e,this.screenCenterOffsetUnitsEnabled=!1,this.occlusionTestEnabled=!0,this.signedDistanceFieldEnabled=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.hasVerticalOffset=!1,this.hasScreenSizePerspective=!1,this.hasRotation=!1,this.debugDrawLabelBorder=!1,this.hasPolygonOffset=!1,this.depthTestEnabled=!0,this.pixelSnappingEnabled=!0,this.draped=!1,this.terrainDepthTest=!1,this.cullAboveTerrain=!1,this.occlusionPass=!1,this.occludedFragmentFade=!1,this.horizonCullingEnabled=!0,this.isFocused=!0,this.olidColorInstanced=!1,this.textureCoordinateType=0,this.emissionSource=0,this.discardInvisibleFragments=!0,this.hasVVInstancing=!1,this.snowCover=!1}}U([I()],_.prototype,"screenCenterOffsetUnitsEnabled",void 0),U([I()],_.prototype,"occlusionTestEnabled",void 0),U([I()],_.prototype,"signedDistanceFieldEnabled",void 0),U([I()],_.prototype,"sampleSignedDistanceFieldTexelCenter",void 0),U([I()],_.prototype,"hasVVSize",void 0),U([I()],_.prototype,"hasVVColor",void 0),U([I()],_.prototype,"hasVerticalOffset",void 0),U([I()],_.prototype,"hasScreenSizePerspective",void 0),U([I()],_.prototype,"hasRotation",void 0),U([I()],_.prototype,"debugDrawLabelBorder",void 0),U([I()],_.prototype,"hasPolygonOffset",void 0),U([I()],_.prototype,"depthTestEnabled",void 0),U([I()],_.prototype,"pixelSnappingEnabled",void 0),U([I()],_.prototype,"draped",void 0),U([I()],_.prototype,"terrainDepthTest",void 0),U([I()],_.prototype,"cullAboveTerrain",void 0),U([I()],_.prototype,"occlusionPass",void 0),U([I()],_.prototype,"occludedFragmentFade",void 0),U([I()],_.prototype,"horizonCullingEnabled",void 0),U([I()],_.prototype,"isFocused",void 0);class ns extends Yo{constructor(e,n){super(e,xi),this.produces=new Map([[13,t=>Ue(t)&&!this.parameters.drawAsLabel],[14,t=>Ue(t)&&this.parameters.drawAsLabel],[12,()=>this.parameters.occlusionTest],[18,t=>this.parameters.draped&&Ue(t)]]),this._visible=!0,this._configuration=new _(n)}getConfiguration(e,n){const t=this.parameters.draped;return super.getConfiguration(e,n,this._configuration),this._configuration.hasSlicePlane=this.parameters.hasSlicePlane,this._configuration.hasVerticalOffset=!!this.parameters.verticalOffset,this._configuration.hasScreenSizePerspective=!!this.parameters.screenSizePerspective,this._configuration.screenCenterOffsetUnitsEnabled=this.parameters.centerOffsetUnits==="screen",this._configuration.hasPolygonOffset=this.parameters.polygonOffset,this._configuration.draped=t,this._configuration.occlusionTestEnabled=this.parameters.occlusionTest,this._configuration.pixelSnappingEnabled=this.parameters.pixelSnappingEnabled,this._configuration.signedDistanceFieldEnabled=this.parameters.textureIsSignedDistanceField,this._configuration.sampleSignedDistanceFieldTexelCenter=this.parameters.sampleSignedDistanceFieldTexelCenter,this._configuration.hasRotation=this.parameters.hasRotation,this._configuration.hasVVSize=!!this.parameters.vvSize,this._configuration.hasVVColor=!!this.parameters.vvColor,this._configuration.occlusionPass=n.slot===12,this._configuration.occludedFragmentFade=!t&&this.parameters.occludedFragmentFade,this._configuration.horizonCullingEnabled=this.parameters.horizonCullingEnabled,this._configuration.isFocused=this.parameters.isFocused,this._configuration.depthTestEnabled=this.parameters.depthEnabled||n.slot===12,Rt(e)&&(this._configuration.debugDrawLabelBorder=!!Wo.LABELS_SHOW_BORDER),this._configuration.oitPass=n.oitPass,this._configuration.terrainDepthTest=n.terrainDepthTest,this._configuration.cullAboveTerrain=n.cullAboveTerrain,this._configuration}intersect(e,n,t,i,s,a){const{options:{selectionMode:l,hud:p,excludeLabels:r},point:u,camera:c}=t,{parameters:f}=this;if(!l||!p||r&&f.isLabel||!e.visible||!u||!c)return;const b=e.attributes.get("featureAttribute"),$=b==null?null:nt(b.data,Ye),{scaleX:m,scaleY:h}=We($,f,c.pixelRatio);At(Me,n),e.attributes.has("featureAttribute")&&hi(Me);const g=e.attributes.get("position"),x=e.attributes.get("size"),v=e.attributes.get("normal"),C=e.attributes.get("rotation"),d=e.attributes.get("centerOffsetAndDistance");_t(g.size>=3);const A=$e(f),S=this.parameters.centerOffsetUnits==="screen";for(let y=0;y<g.data.length/g.size;y++){const R=y*g.size;ne(D,g.data[R],g.data[R+1],g.data[R+2]),le(D,D,n),le(D,D,c.viewMatrix);const w=y*d.size;if(ne(j,d.data[w],d.data[w+1],d.data[w+2]),!S&&(D[0]+=j[0],D[1]+=j[1],j[2]!==0)){const V=j[2];L(j,D),X(D,D,G(j,j,V))}const F=y*v.size;if(ne(re,v.data[F],v.data[F+1],v.data[F+2]),ke(re,Me,c,we),Xe(this.parameters,D,we,c,ve),c.applyProjection(D,M),M[0]>-1){S&&(j[0]||j[1])&&(M[0]+=j[0]*c.pixelRatio,j[1]!==0&&(M[1]+=ve.alignmentEvaluator.apply(j[1])*c.pixelRatio),c.unapplyProjection(M,D)),M[0]+=this.parameters.screenOffset[0]*c.pixelRatio,M[1]+=this.parameters.screenOffset[1]*c.pixelRatio,M[0]=Math.floor(M[0]),M[1]=Math.floor(M[1]);const V=y*x.size;E[0]=x.data[V],E[1]=x.data[V+1],ve.evaluator.applyVec2(E,E);const Z=kt*c.pixelRatio;let ce=0;f.textureIsSignedDistanceField&&(ce=Math.min(f.outlineSize,.5*E[0])*c.pixelRatio/2),E[0]*=m,E[1]*=h;const Q=y*C.size,W=f.rotation+C.data[Q];if(Ne(u,M[0],M[1],E,Z,ce,W,f,A)){const ie=t.ray;if(le(je,D,Ot(qt,c.viewMatrix)),M[0]=u[0],M[1]=u[1],c.unprojectFromRenderScreen(M,D)){const z=T();k(z,ie.direction);const me=1/ye(z);G(z,z,me),a(Ct(ie.origin,D)*me,z,-1,je)}}}}}intersectDraped(e,n,t,i,s){const a=e.attributes.get("position"),l=e.attributes.get("size"),p=e.attributes.get("rotation"),r=this.parameters,u=$e(r),c=e.attributes.get("featureAttribute"),f=c==null?null:nt(c.data,Ye),{scaleX:b,scaleY:$}=We(f,r,e.screenToWorldRatio),m=vi*e.screenToWorldRatio;for(let h=0;h<a.data.length/a.size;h++){const g=h*a.size,x=a.data[g],v=a.data[g+1],C=h*l.size;E[0]=l.data[C],E[1]=l.data[C+1];let d=0;r.textureIsSignedDistanceField&&(d=Math.min(r.outlineSize,.5*E[0])*e.screenToWorldRatio/2),E[0]*=b,E[1]*=$;const A=h*p.size,S=r.rotation+p.data[A];Ne(t,x,v,E,m,d,S,r,u)&&i(s.distance,s.normal,-1)}}createBufferWriter(){return new wi}applyShaderOffsetsView(e,n,t,i,s,a,l){const p=ke(n,t,s,we);return this._applyVerticalGroundOffsetView(e,p,s,l),Xe(this.parameters,l,p,s,a),this._applyPolygonOffsetView(l,p,i[3],s,l),this._applyCenterOffsetView(l,i,l),l}applyShaderOffsetsNDC(e,n,t,i,s){return this._applyCenterOffsetNDC(e,n,t,i),s!=null&&k(s,i),this._applyPolygonOffsetNDC(i,n,t,i),i}_applyPolygonOffsetView(e,n,t,i,s){const a=i.aboveGround?1:-1;let l=Math.sign(t);l===0&&(l=a);const p=a*l;if(this.parameters.shaderPolygonOffset<=0)return k(s,e);const r=wo(Math.abs(n.cosAngle),.01,1),u=1-Math.sqrt(1-r*r)/r/i.viewport[2];return G(s,e,p>0?u:1/u),s}_applyVerticalGroundOffsetView(e,n,t,i){const s=ye(e),a=t.aboveGround?1:-1,l=t.computeRenderPixelSizeAtDist(s)*It,p=G(D,n.normal,a*l);return q(i,e,p),i}_applyCenterOffsetView(e,n,t){const i=this.parameters.centerOffsetUnits!=="screen";return t!==e&&k(t,e),i&&(t[0]+=n[0],t[1]+=n[1],n[2]&&(L(re,t),bo(t,t,G(re,re,n[2])))),t}_applyCenterOffsetNDC(e,n,t,i){const s=this.parameters.centerOffsetUnits!=="screen";return i!==e&&k(i,e),s||(i[0]+=n[0]/t.fullWidth*2,i[1]+=n[1]/t.fullHeight*2),i}_applyPolygonOffsetNDC(e,n,t,i){const s=this.parameters.shaderPolygonOffset;if(e!==i&&k(i,e),s){const a=t.aboveGround?1:-1,l=a*Math.sign(n[3]);i[2]-=(l||a)*s}return i}set visible(e){this._visible=e}get visible(){const{color:e,outlineSize:n,outlineColor:t}=this.parameters,i=e[3]>=te||n>=te&&t[3]>=te;return this._visible&&i}createGLMaterial(e){return new fi(e)}calculateRelativeScreenBounds(e,n,t=$t()){return di(this.parameters,e,n,t),t[2]=t[0]+e[0],t[3]=t[1]+e[1],t}}class fi extends Xo{constructor(e){super({...e,...e.material.parameters})}beginSlot(e){return this.updateTexture(this._material.parameters.textureId),this._material.setParameters(this.textureBindParameters),this.getTechnique(ci,e)}}function di(o,e,n,t){t[0]=o.anchorPosition[0]*-e[0]+o.screenOffset[0]*n,t[1]=o.anchorPosition[1]*-e[1]+o.screenOffset[1]*n}function ke(o,e,n,t){return ei(e)&&(e=At(gi,e)),yo(t.normal,o,e),le(t.normal,t.normal,n.viewInverseTransposeMatrix),t.cosAngle=Ke(Lt,mi),t}function hi(o){const e=o[0],n=o[1],t=o[2],i=o[3],s=o[4],a=o[5],l=o[6],p=o[7],r=o[8],u=1/Math.sqrt(e*e+n*n+t*t),c=1/Math.sqrt(i*i+s*s+a*a),f=1/Math.sqrt(l*l+p*p+r*r);return o[0]=e*u,o[1]=n*u,o[2]=t*u,o[3]=i*c,o[4]=s*c,o[5]=a*c,o[6]=l*f,o[7]=p*f,o[8]=r*f,o}function Ne(o,e,n,t,i,s,a,l,p){let r=e-i-t[0]*p[0],u=r+t[0]+2*i,c=n-i-t[1]*p[1],f=c+t[1]+2*i;const b=l.distanceFieldBoundingBox;return l.textureIsSignedDistanceField&&b!=null&&(r+=t[0]*b[0],c+=t[1]*b[1],u-=t[0]*(1-b[2]),f-=t[1]*(1-b[3]),r-=s,u+=s,c-=s,f+=s),be(bt,e,n),$o(xe,o,bt,Po(a)),xe[0]>r&&xe[0]<u&&xe[1]>c&&xe[1]<f}const ve=new Ko,D=T(),re=T(),M=Te(),Lt=T(),je=T(),xe=Pe(),bt=Pe(),Me=Dt(),gi=Dt(),qt=Pt(),ze=Te(),j=T(),Le=T(),Ye=Te(),we={normal:Lt,cosAngle:0},kt=1,vi=2,E=Mt(0,0),mi=St(0,0,1);class xi extends Zo{constructor(){super(...arguments),this.renderOccluded=1,this.isDecoration=!1,this.color=it(1,1,1,1),this.polygonOffset=!1,this.anchorPosition=Mt(.5,.5),this.screenOffset=[0,0],this.shaderPolygonOffset=1e-5,this.textureIsSignedDistanceField=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.outlineColor=it(1,1,1,1),this.outlineSize=0,this.distanceFieldBoundingBox=Te(),this.rotation=0,this.hasRotation=!1,this.vvSizeEnabled=!1,this.vvSize=null,this.vvColor=null,this.vvOpacity=null,this.vvSymbolAnchor=null,this.vvSymbolRotationMatrix=null,this.hasSlicePlane=!1,this.pixelSnappingEnabled=!0,this.occlusionTest=!0,this.occludedFragmentFade=!1,this.horizonCullingEnabled=!1,this.centerOffsetUnits="world",this.drawAsLabel=!1,this.depthEnabled=!0,this.isFocused=!0,this.focusStyle="bright",this.draped=!1,this.isLabel=!1}get hasVVSize(){return!!this.vvSize}get hasVVColor(){return!!this.vvColor}get hasVVOpacity(){return!!this.vvOpacity}}class wi{constructor(){this.layout=Ht,this.instanceLayout=Gt()}elementCount(e){return e.get("position").indices.length}elementCountBaseInstance(e){return e.get("uv0").indices.length}write(e,n,t,i,s,a){var d,A;const{position:l,normal:p,color:r,size:u,rotation:c,centerOffsetAndDistance:f,featureAttribute:b,uvi:$}=s;Qo(t.get("position"),e,l,a),Jo(t.get("normal"),n,p,a);const m=t.get("position").indices.length;let h=0,g=0,x=Fe,v=Fe;const C=(d=t.get("uvi"))==null?void 0:d.data;C&&C.length>=4&&(h=C[0],g=C[1],x=C[2],v=C[3]);for(let S=0;S<m;++S){const y=a+S;$.setValues(y,h,g,x,v)}if(en(t.get("color"),4,r,a),ct(t.get("size"),u,a),tn(t.get("rotation"),c,a),t.get("centerOffsetAndDistance")?ut(t.get("centerOffsetAndDistance"),f,a):pt(f,a,m),t.get("featureAttribute")?ut(t.get("featureAttribute"),b,a):pt(b,a,m),i!=null){const S=(A=t.get("position"))==null?void 0:A.indices;if(S){const y=S.length,R=s.getField("olidColor",fn);on(i,R,y,a)}}return{numVerticesPerItem:1,numItems:m}}writeBaseInstance(e,n){const{uv0:t}=n;ct(e.get("uv0"),t,0)}intersect(e,n,t,i,s,a,l){const{options:{selectionMode:p,hud:r,excludeLabels:u},point:c,camera:f}=i;if(!p||!r||u&&n.isLabel||!c)return;const b=this.instanceLayout.createView(e),{position:$,normal:m,rotation:h,size:g,featureAttribute:x,centerOffsetAndDistance:v}=b,C=n.centerOffsetUnits==="screen",d=$e(n);if($==null||m==null||h==null||g==null||v==null||f==null)return;const A=x==null?null:x.getVec(0,Ye),{scaleX:S,scaleY:y}=We(A,n,f.pixelRatio),R=$.count;for(let w=0;w<R;w++){if($.getVec(w,D),t!=null&&q(D,D,t),le(D,D,f.viewMatrix),v.getVec(w,ze),ne(j,ze[0],ze[1],ze[2]),!C&&(D[0]+=j[0],D[1]+=j[1],j[2]!==0)){const F=j[2];L(j,D),X(D,D,G(j,j,F))}if(m.getVec(w,re),ke(re,Me,f,we),Xe(n,D,we,f,ve),f.applyProjection(D,M),M[0]>-1){C&&(j[0]||j[1])&&(M[0]+=j[0]*f.pixelRatio,j[1]!==0&&(M[1]+=ve.alignmentEvaluator.apply(j[1])*f.pixelRatio),f.unapplyProjection(M,D)),M[0]+=n.screenOffset[0]*f.pixelRatio,M[1]+=n.screenOffset[1]*f.pixelRatio,M[0]=Math.floor(M[0]),M[1]=Math.floor(M[1]),g.getVec(w,E),ve.evaluator.applyVec2(E,E);const F=kt*f.pixelRatio;let V=0;n.textureIsSignedDistanceField&&(V=Math.min(n.outlineSize,.5*E[0])*f.pixelRatio/2),E[0]*=S,E[1]*=y;const Z=h.get(w),ce=n.rotation+Z;if(Ne(c,M[0],M[1],E,F,V,ce,n,d)){const Q=i.ray;if(le(je,D,Ot(qt,f.viewMatrix)),M[0]=c[0],M[1]=c[1],f.unprojectFromRenderScreen(M,D)){const W=T();k(W,Q.direction);const ie=1/ye(W);G(W,W,ie),l(Ct(Q.origin,D)*ie,W,w,je)}}}}}}function We(o,e,n){return o==null||e.vvSize==null?{scaleX:n,scaleY:n}:(nn(Le,e,o),{scaleX:Le[0]*n,scaleY:Le[1]*n})}function Xe(o,e,n,t,i){var p;if(!((p=o.verticalOffset)!=null&&p.screenLength)){const r=ye(e);return i.update(n.cosAngle,r,o.screenSizePerspective,o.screenSizePerspectiveMinPixelReferenceSize,o.screenSizePerspectiveAlignment,null),e}const s=ye(e),a=o.screenSizePerspectiveAlignment??o.screenSizePerspective,l=sn(t,s,o.verticalOffset,n.cosAngle,a,o.screenSizePerspectiveMinPixelReferenceSize);return i.update(n.cosAngle,s,o.screenSizePerspective,o.screenSizePerspectiveMinPixelReferenceSize,o.screenSizePerspectiveAlignment,null),G(n.normal,n.normal,l),q(e,e,n.normal)}function is(o){return o.type==="point"}export{Ui as A,$e as B,Ii as D,qi as E,si as F,Gi as G,Ji as M,ki as Q,Fe as U,Hi as Z,_i as a,os as b,Ei as c,ti as d,Xi as e,Ki as f,Li as g,Wi as h,ns as i,Bi as j,$n as k,et as l,mt as m,ni as n,yn as o,Kn as p,Yi as q,Ni as r,es as s,is as t,Xn as u,Qi as v,Zi as w,Zn as x,ts as y};
