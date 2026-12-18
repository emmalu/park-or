import"./index-e26187ea.js";import{s as p}from"./ProgramTemplate-1d375923.js";class a{constructor(e){this._rctx=e,this._store=new Map}dispose(){this._store.forEach(e=>e.dispose()),this._store.clear()}acquire(e,n,t,s){const i=e+n+JSON.stringify(Array.from(t.entries())),o=this._store.get(i);if(o!=null)return o.ref(),o;const r=new p(this._rctx,e,n,t,s);return r.ref(),this._store.set(i,r),r}get test(){}}function u(f){const{options:e,value:n}=f;return typeof e[n]=="number"}function d(f){let e="";for(const n in f){const t=f[n];if(typeof t=="boolean")t&&(e+=`#define ${n}
`);else if(typeof t=="number")e+=`#define ${n} ${t.toFixed()}
`;else if(typeof t=="object")if(u(t)){const{value:s,options:i,namespace:o}=t,r=o?`${o}_`:"";for(const c in i)e+=`#define ${r}${c} ${i[c].toFixed()}
`;e+=`#define ${n} ${r}${s}
`}else{const s=t.options;let i=0;for(const o in s)e+=`#define ${s[o]} ${(i++).toFixed()}
`;e+=`#define ${n} ${s[t.value]}
`}}return e}export{d as n,a as t};
