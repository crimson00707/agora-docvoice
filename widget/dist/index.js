import{useEffect as po,useRef as mo,useState as Lo}from"react";import{createPortal as xo}from"react-dom";import{forwardRef as pt,createElement as mt}from"react";var da=(e)=>e?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();function sa(e,a,t=[]){if(a==null)throw Error("[lucide]: iconNode is required when icon name is used");return{name:da(e),size:24,node:a,...t.length>0?{aliases:t}:{}}}var fa=(e)=>{let a="",t=!1;for(let o of e){if(o==="-"||o==="_"||o<=" "){t=a.length>0;continue}if(a.length===0)a+=o.toLowerCase();else a+=t?o.toUpperCase():o;t=!1}return a};var ia=(e)=>{let a=fa(e);return a.charAt(0).toUpperCase()+a.slice(1)};import{forwardRef as ct,createElement as La}from"react";var Me=(...e)=>e.filter((a,t,o)=>Boolean(a)&&a.trim()!==""&&o.indexOf(a)===t).join(" ").trim();var ie={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function _e(e){return e!==null&&e!==void 0}function na(e,a={}){let t=a.attributeNames??{},o=(x)=>t[x]??x,r=e.size??e.width??ie.width,l=e.size??e.height??ie.height,u=e.aliases?.filter((x)=>typeof x==="string"&&x.trim()!=="").map((x)=>`lucide-${x}`)??[],p=[...e.name?[`lucide-${e.name}`]:[],...u],s=a.className?.split(" ").filter(Boolean)??[],f=a.includeDefaultClasses===!1?Me(...s):Me("lucide",...p,...s),I=a.absoluteStrokeWidth?Number(a.strokeWidth??ie["stroke-width"])*Number(e.size??e.width??ie.width)/Number(a.size??a.width??ie.width):a.strokeWidth??ie["stroke-width"];return["svg",{...Object.entries(ie).reduce((x,[w,F])=>(x[o(w)]=F,x),{}),..."color"in a&&a.color&&{[o("stroke")]:a.color},..."size"in a&&_e(a.size)&&{[o("width")]:a.size,[o("height")]:a.size},..."width"in a&&_e(a.width)&&{[o("width")]:a.width},..."height"in a&&_e(a.height)&&{[o("height")]:a.height},[o("stroke-width")]:I,...f&&{[o("class")]:f},[o("viewBox")]:`0 0 ${r} ${l}`,...a.hasA11yProp===!1?{[o("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},e.node.map((x)=>{let[w,F,h]=x,D=a.nonScalingStroke?{[o("vector-effect")]:"non-scaling-stroke",...F}:F;return h?[w,D,h]:[w,D]})]}function ca(e,a={}){return na(e,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var pa=(e)=>{for(let a in e)if(a.startsWith("aria-")||a==="role"||a==="title")return!0;return!1};import{createContext as ft,useContext as it,useMemo as To,createElement as qo}from"react";var nt=ft({});var ma=()=>it(nt);var xa=ct(({color:e,size:a,width:t,height:o,strokeWidth:r,absoluteStrokeWidth:l,nonScalingStroke:u,className:p="",children:s,iconNode:f=[],icon:I={node:f,aliases:[],size:24},...C},x)=>{let{size:w=24,strokeWidth:F=2,absoluteStrokeWidth:h=!1,nonScalingStroke:D=!1,color:b="currentColor",className:P=""}=ma()??{},T=Boolean(s)||pa(C),[R,S,G=[]]=ca(I,{color:e??b,width:t??a??w,height:o??a??w,strokeWidth:r??F,absoluteStrokeWidth:l??h,nonScalingStroke:u??D,className:Me(P,p),hasA11yProp:T,attributes:C});return La(R,{ref:x,...S},[...G.map(([q,i])=>La(q,i)),...Array.isArray(s)?s:[s]])});function A(e,a=[],t=[]){let o=typeof e==="string"?sa(e,a,t):e,r=pt(({className:l,...u},p)=>mt(xa,{ref:p,icon:o,className:l,...u}));if(o.name)r.displayName=ia(o.name);return r}var Ia={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};Ia.node;var de=A(Ia);var Ca={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};Ca.node;var ve=A(Ca);var ha={name:"audio-lines",size:24,node:[["path",{d:"M2 10v3",key:"1fnikh"}],["path",{d:"M6 6v11",key:"11sgs0"}],["path",{d:"M10 3v18",key:"yhl04a"}],["path",{d:"M14 8v7",key:"3a1oy3"}],["path",{d:"M18 5v13",key:"123xd1"}],["path",{d:"M22 10v3",key:"154ddg"}]]};ha.node;var Be=A(ha);var ga={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};ga.node;var ke=A(ga);var Sa={name:"corner-down-right",size:24,node:[["path",{d:"m15 10 5 5-5 5",key:"qqa56n"}],["path",{d:"M4 4v7a4 4 0 0 0 4 4h12",key:"z08zvw"}]]};Sa.node;var De=A(Sa);var ka={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};ka.node;var Re=A(ka);var wa={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};wa.node;var Fe=A(wa);var ba={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};ba.node;var Te=A(ba);var Pa={name:"mic-off",size:24,node:[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M15 9.34V5a3 3 0 0 0-5.68-1.33",key:"1gzdoj"}],["path",{d:"M16.95 16.95A7 7 0 0 1 5 12v-2",key:"cqa7eg"}],["path",{d:"M18.89 13.23A7 7 0 0 0 19 12v-2",key:"16hl24"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M9 9v3a3 3 0 0 0 5.12 2.12",key:"r2i35w"}]]};Pa.node;var qe=A(Pa);var ya={name:"mic",size:24,node:[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]]};ya.node;var we=A(ya);var Aa={name:"minimize-2",size:24,node:[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]]};Aa.node;var Ue=A(Aa);var Ma={name:"phone-off",size:24,node:[["path",{d:"M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272",key:"1wngk7"}],["path",{d:"M22 2 2 22",key:"y4kqgn"}],["path",{d:"M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473",key:"10hv5p"}]]};Ma.node;var be=A(Ma);var va={name:"phone",size:24,node:[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]]};va.node;var Oe=A(va);var Ba={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]};Ba.node;var He=A(Ba);var Da={name:"square",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]};Da.node;var Ge=A(Da);var Ra={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};Ra.node;var ze=A(Ra);import{useEffect as Ce,useRef as me,useState as V}from"react";function Fa(e){var a,t,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(a=0;a<r;a++)e[a]&&(t=Fa(e[a]))&&(o&&(o+=" "),o+=t)}else for(t in e)e[t]&&(o&&(o+=" "),o+=t);return o}function We(){for(var e,a,t=0,o="",r=arguments.length;t<r;t++)(e=arguments[t])&&(a=Fa(e))&&(o&&(o+=" "),o+=a);return o}var Ta=(e)=>typeof e==="boolean"?`${e}`:e===0?"0":e,qa=We,Ua=(e,a)=>(t)=>{var o;if((a===null||a===void 0?void 0:a.variants)==null)return qa(e,t===null||t===void 0?void 0:t.class,t===null||t===void 0?void 0:t.className);let{variants:r,defaultVariants:l}=a,u=Object.keys(r).map((f)=>{let I=t===null||t===void 0?void 0:t[f],C=l===null||l===void 0?void 0:l[f];if(I===null)return null;let x=Ta(I)||Ta(C);return r[f][x]}),p=t&&Object.entries(t).reduce((f,I)=>{let[C,x]=I;if(x===void 0)return f;return f[C]=x,f},{}),s=a===null||a===void 0?void 0:(o=a.compoundVariants)===null||o===void 0?void 0:o.reduce((f,I)=>{let{class:C,className:x,...w}=I;return Object.entries(w).every((F)=>{let[h,D]=F;return Array.isArray(D)?D.includes({...l,...p}[h]):{...l,...p}[h]===D})?[...f,C,x]:f},[]);return qa(e,u,s,t===null||t===void 0?void 0:t.class,t===null||t===void 0?void 0:t.className)};var Lt=(e,a)=>{let t=Array(e.length+a.length);for(let o=0;o<e.length;o++)t[o]=e[o];for(let o=0;o<a.length;o++)t[e.length+o]=a[o];return t},xt=(e,a)=>({classGroupId:e,validator:a}),Va=(e=new Map,a=null,t)=>({nextPart:e,validators:a,classGroupId:t});var Oa=[];var It=(e)=>{let a=ht(e),{conflictingClassGroups:t,conflictingClassGroupModifiers:o}=e;return{getClassGroupId:(u)=>{if(u.startsWith("[")&&u.endsWith("]"))return Ct(u);let p=u.split("-"),s=p[0]===""&&p.length>1?1:0;return Na(p,s,a)},getConflictingClassGroupIds:(u,p)=>{if(p){let s=o[u],f=t[u];if(s){if(f)return Lt(f,s);return s}return f||Oa}return t[u]||Oa}}},Na=(e,a,t)=>{if(e.length-a===0)return t.classGroupId;let r=e[a],l=t.nextPart.get(r);if(l){let f=Na(e,a+1,l);if(f)return f}let u=t.validators;if(u===null)return;let p=a===0?e.join("-"):e.slice(a).join("-"),s=u.length;for(let f=0;f<s;f++){let I=u[f];if(I.validator(p))return I.classGroupId}return},Ct=(e)=>e.slice(1,-1).indexOf(":")===-1?void 0:(()=>{let a=e.slice(1,-1),t=a.indexOf(":"),o=a.slice(0,t);return o?"arbitrary.."+o:void 0})(),ht=(e)=>{let{theme:a,classGroups:t}=e;return gt(t,a)},gt=(e,a)=>{let t=Va();for(let o in e){let r=e[o];Qe(r,t,o,a)}return t},Qe=(e,a,t,o)=>{let r=e.length;for(let l=0;l<r;l++){let u=e[l];St(u,a,t,o)}},St=(e,a,t,o)=>{if(typeof e==="string"){kt(e,a,t);return}if(typeof e==="function"){wt(e,a,t,o);return}bt(e,a,t,o)},kt=(e,a,t)=>{let o=e===""?a:Wa(a,e);o.classGroupId=t},wt=(e,a,t,o)=>{if(Pt(e)){Qe(e(o),a,t,o);return}if(a.validators===null)a.validators=[];a.validators.push(xt(t,e))},bt=(e,a,t,o)=>{let r=Object.entries(e),l=r.length;for(let u=0;u<l;u++){let[p,s]=r[u];Qe(s,Wa(a,p),t,o)}},Wa=(e,a)=>{let t=e,o=a.split("-"),r=o.length;for(let l=0;l<r;l++){let u=o[l],p=t.nextPart.get(u);if(!p)p=Va(),t.nextPart.set(u,p);t=p}return t},Pt=(e)=>("isThemeGetter"in e)&&e.isThemeGetter===!0,yt=(e)=>{if(e<1)return{get:()=>{return},set:()=>{}};let a=0,t=Object.create(null),o=Object.create(null),r=(l,u)=>{if(t[l]=u,a++,a>e)a=0,o=t,t=Object.create(null)};return{get(l){let u=t[l];if(u!==void 0)return u;if((u=o[l])!==void 0)return r(l,u),u},set(l,u){if(l in t)t[l]=u;else r(l,u)}}};var At=[],Ha=(e,a,t,o,r)=>({modifiers:e,hasImportantModifier:a,baseClassName:t,maybePostfixModifierPosition:o,isExternal:r}),Mt=(e)=>{let{prefix:a,experimentalParseClassName:t}=e,o=(r)=>{let l=[],u=0,p=0,s=0,f,I=r.length;for(let h=0;h<I;h++){let D=r[h];if(u===0&&p===0){if(D===":"){l.push(r.slice(s,h)),s=h+1;continue}if(D==="/"){f=h;continue}}if(D==="[")u++;else if(D==="]")u--;else if(D==="(")p++;else if(D===")")p--}let C=l.length===0?r:r.slice(s),x=C,w=!1;if(C.endsWith("!"))x=C.slice(0,-1),w=!0;else if(C.startsWith("!"))x=C.slice(1),w=!0;let F=f&&f>s?f-s:void 0;return Ha(l,w,x,F)};if(a){let r=a+":",l=o;o=(u)=>u.startsWith(r)?l(u.slice(r.length)):Ha(At,!1,u,void 0,!0)}if(t){let r=o;o=(l)=>t({className:l,parseClassName:r})}return o},vt=(e)=>{let a=new Map;return e.orderSensitiveModifiers.forEach((t,o)=>{a.set(t,1e6+o)}),(t)=>{let o=[],r=[];for(let l=0;l<t.length;l++){let u=t[l],p=u[0]==="[",s=a.has(u);if(p||s){if(r.length>0)r.sort(),o.push(...r),r=[];o.push(u)}else r.push(u)}if(r.length>0)r.sort(),o.push(...r);return o}},Bt=(e)=>({cache:yt(e.cacheSize),parseClassName:Mt(e),sortModifiers:vt(e),postfixLookupClassGroupIds:Dt(e),...It(e)}),Dt=(e)=>{let a=Object.create(null),t=e.postfixLookupClassGroups;if(t)for(let o=0;o<t.length;o++)a[t[o]]=!0;return a},Rt=/\s+/,Ft=(e,a)=>{let{parseClassName:t,getClassGroupId:o,getConflictingClassGroupIds:r,sortModifiers:l,postfixLookupClassGroupIds:u}=a,p=[],s=e.trim().split(Rt),f="";for(let I=s.length-1;I>=0;I-=1){let C=s[I],{isExternal:x,modifiers:w,hasImportantModifier:F,baseClassName:h,maybePostfixModifierPosition:D}=t(C);if(x){f=C+(f.length>0?" "+f:f);continue}let b=!!D,P;if(b){let q=h.substring(0,D);P=o(q);let i=P&&u[P]?o(h):void 0;if(i&&i!==P)P=i,b=!1}else P=o(h);if(!P){if(!b){f=C+(f.length>0?" "+f:f);continue}if(P=o(h),!P){f=C+(f.length>0?" "+f:f);continue}b=!1}let T=w.length===0?"":w.length===1?w[0]:l(w).join(":"),R=F?T+"!":T,S=R+P;if(p.indexOf(S)>-1)continue;p.push(S);let G=r(P,b);for(let q=0;q<G.length;++q){let i=G[q];p.push(R+i)}f=C+(f.length>0?" "+f:f)}return f},Tt=(...e)=>{let a=0,t,o,r="";while(a<e.length)if(t=e[a++]){if(o=Xa(t))r&&(r+=" "),r+=o}return r},Xa=(e)=>{if(typeof e==="string")return e;let a,t="";for(let o=0;o<e.length;o++)if(e[o]){if(a=Xa(e[o]))t&&(t+=" "),t+=a}return t},qt=(e,...a)=>{let t,o,r,l,u=(s)=>{let f=a.reduce((I,C)=>C(I),e());return t=Bt(f),o=t.cache.get,r=t.cache.set,l=p,p(s)},p=(s)=>{let f=o(s);if(f)return f;let I=Ft(s,t);return r(s,I),I};return l=u,(...s)=>l(Tt(...s))},Ut=[],E=(e)=>{let a=(t)=>t[e]||Ut;return a.isThemeGetter=!0,a.themeKey=e,a},Ka=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,Za=/^\((?:(\w[\w-]*):)?(.+)\)$/i,Ot=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,Ht=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,Gt=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,zt=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/,Et=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,Vt=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,ne=(e)=>Ot.test(e),k=(e)=>!!e&&!Number.isNaN(Number(e)),ue=(e)=>!!e&&Number.isInteger(Number(e)),Je=(e)=>e.endsWith("%")&&k(e.slice(0,-1)),se=(e)=>Ht.test(e),_a=()=>!0,Nt=(e)=>Gt.test(e)&&!zt.test(e),je=()=>!1,Wt=(e)=>Et.test(e),Xt=(e)=>Vt.test(e),Kt=(e)=>!n(e)&&!c(e),Zt=(e)=>e.startsWith("@container")&&(e[10]==="/"&&e[11]!==void 0||e[11]==="s"&&e[16]!==void 0&&e.startsWith("-size/",10)||e[11]==="n"&&e[18]!==void 0&&e.startsWith("-normal/",10)),_t=(e)=>ce(e,ja,je),n=(e)=>Ka.test(e),xe=(e)=>ce(e,Ya,Nt),Ga=(e)=>ce(e,to,k),Jt=(e)=>ce(e,et,_a),Qt=(e)=>ce(e,$a,je),za=(e)=>ce(e,Ja,je),jt=(e)=>ce(e,Qa,Xt),Xe=(e)=>ce(e,at,Wt),c=(e)=>Za.test(e),Ee=(e)=>Ie(e,Ya),Yt=(e)=>Ie(e,$a),Ea=(e)=>Ie(e,Ja),$t=(e)=>Ie(e,ja),eo=(e)=>Ie(e,Qa),Ke=(e)=>Ie(e,at,!0),ao=(e)=>Ie(e,et,!0),ce=(e,a,t)=>{let o=Ka.exec(e);if(o){if(o[1])return a(o[1]);return t(o[2])}return!1},Ie=(e,a,t=!1)=>{let o=Za.exec(e);if(o){if(o[1])return a(o[1]);return t}return!1},Ja=(e)=>e==="position"||e==="percentage",Qa=(e)=>e==="image"||e==="url",ja=(e)=>e==="length"||e==="size"||e==="bg-size",Ya=(e)=>e==="length",to=(e)=>e==="number",$a=(e)=>e==="family-name",et=(e)=>e==="number"||e==="weight",at=(e)=>e==="shadow";var oo=()=>{let e=E("color"),a=E("font"),t=E("text"),o=E("font-weight"),r=E("tracking"),l=E("leading"),u=E("breakpoint"),p=E("container"),s=E("spacing"),f=E("radius"),I=E("shadow"),C=E("inset-shadow"),x=E("text-shadow"),w=E("drop-shadow"),F=E("blur"),h=E("perspective"),D=E("aspect"),b=E("ease"),P=E("animate"),T=()=>["auto","avoid","all","avoid-page","page","left","right","column"],R=()=>["center","top","bottom","left","right","top-left","left-top","top-right","right-top","bottom-right","right-bottom","bottom-left","left-bottom"],S=()=>[...R(),c,n],G=()=>["auto","hidden","clip","visible","scroll"],q=()=>["auto","contain","none"],i=()=>[c,n,s],g=()=>[ne,"full","auto",...i()],U=()=>[ue,"none","subgrid",c,n],J=()=>["auto",{span:["full",ue,c,n]},ue,c,n],z=()=>[ue,"auto",c,n],Q=()=>["auto","min","max","fr",c,n],X=()=>["start","end","center","between","around","evenly","stretch","baseline","center-safe","end-safe"],M=()=>["start","end","center","stretch","center-safe","end-safe"],N=()=>["auto",...i()],K=()=>[ne,"auto","full","dvw","dvh","lvw","lvh","svw","svh","min","max","fit",...i()],fe=()=>[p,ne,"screen","full","dvw","lvw","svw","min","max","fit",...i()],Y=()=>[ne,"screen","full","lh","dvh","lvh","svh","min","max","fit",...i()],m=()=>[e,c,n],he=()=>[...R(),Ea,za,{position:[c,n]}],ge=()=>["no-repeat",{repeat:["","x","y","space","round"]}],oe=()=>["auto","cover","contain",$t,_t,{size:[c,n]}],ee=()=>[Je,Ee,xe],O=()=>["","none","full",f,c,n],H=()=>["",k,Ee,xe],ae=()=>["solid","dashed","dotted","double"],Pe=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],v=()=>[k,Je,Ea,za],ye=()=>["","none",F,c,n],Le=()=>["none",k,c,n],re=()=>["none",k,c,n],d=()=>[k,c,n],y=()=>[ne,"full",...i()];return{cacheSize:500,theme:{animate:["spin","ping","pulse","bounce"],aspect:["video"],blur:[se],breakpoint:[se],color:[_a],container:[se],"drop-shadow":[se],ease:["in","out","in-out"],font:[Kt],"font-weight":["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"],"inset-shadow":[se],leading:["none","tight","snug","normal","relaxed","loose"],perspective:["dramatic","near","normal","midrange","distant","none"],radius:[se],shadow:[se],spacing:["px",k],text:[se],"text-shadow":[se],tracking:["tighter","tight","normal","wide","wider","widest"]},classGroups:{aspect:[{aspect:["auto","square",ne,n,c,D]}],container:["container"],"container-type":[{"@container":["","normal","size",c,n]}],"container-named":[Zt],columns:[{columns:[k,"auto",n,c,p]}],"break-after":[{"break-after":T()}],"break-before":[{"break-before":T()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],sr:["sr-only","not-sr-only"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:S()}],overflow:[{overflow:G()}],"overflow-x":[{"overflow-x":G()}],"overflow-y":[{"overflow-y":G()}],overscroll:[{overscroll:q()}],"overscroll-x":[{"overscroll-x":q()}],"overscroll-y":[{"overscroll-y":q()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:g()}],"inset-x":[{"inset-x":g()}],"inset-y":[{"inset-y":g()}],start:[{"inset-s":g(),start:g()}],end:[{"inset-e":g(),end:g()}],"inset-bs":[{"inset-bs":g()}],"inset-be":[{"inset-be":g()}],top:[{top:g()}],right:[{right:g()}],bottom:[{bottom:g()}],left:[{left:g()}],visibility:["visible","invisible","collapse"],z:[{z:[ue,"auto",c,n]}],basis:[{basis:[ne,"full","auto",p,...i()]}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["nowrap","wrap","wrap-reverse"]}],flex:[{flex:[k,ne,"auto","initial","none",n]}],grow:[{grow:["",k,c,n]}],shrink:[{shrink:["",k,c,n]}],order:[{order:[ue,"first","last","none",c,n]}],"grid-cols":[{"grid-cols":U()}],"col-start-end":[{col:J()}],"col-start":[{"col-start":z()}],"col-end":[{"col-end":z()}],"grid-rows":[{"grid-rows":U()}],"row-start-end":[{row:J()}],"row-start":[{"row-start":z()}],"row-end":[{"row-end":z()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":Q()}],"auto-rows":[{"auto-rows":Q()}],gap:[{gap:i()}],"gap-x":[{"gap-x":i()}],"gap-y":[{"gap-y":i()}],"justify-content":[{justify:[...X(),"normal"]}],"justify-items":[{"justify-items":[...M(),"normal"]}],"justify-self":[{"justify-self":["auto",...M()]}],"align-content":[{content:["normal",...X()]}],"align-items":[{items:[...M(),{baseline:["","last"]}]}],"align-self":[{self:["auto",...M(),{baseline:["","last"]}]}],"place-content":[{"place-content":X()}],"place-items":[{"place-items":[...M(),"baseline"]}],"place-self":[{"place-self":["auto",...M()]}],p:[{p:i()}],px:[{px:i()}],py:[{py:i()}],ps:[{ps:i()}],pe:[{pe:i()}],pbs:[{pbs:i()}],pbe:[{pbe:i()}],pt:[{pt:i()}],pr:[{pr:i()}],pb:[{pb:i()}],pl:[{pl:i()}],m:[{m:N()}],mx:[{mx:N()}],my:[{my:N()}],ms:[{ms:N()}],me:[{me:N()}],mbs:[{mbs:N()}],mbe:[{mbe:N()}],mt:[{mt:N()}],mr:[{mr:N()}],mb:[{mb:N()}],ml:[{ml:N()}],"space-x":[{"space-x":i()}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":i()}],"space-y-reverse":["space-y-reverse"],size:[{size:K()}],"inline-size":[{inline:["auto",...fe()]}],"min-inline-size":[{"min-inline":["auto",...fe()]}],"max-inline-size":[{"max-inline":["none",...fe()]}],"block-size":[{block:["auto",...Y()]}],"min-block-size":[{"min-block":["auto",...Y()]}],"max-block-size":[{"max-block":["none",...Y()]}],w:[{w:[p,"screen",...K()]}],"min-w":[{"min-w":[p,"screen","none",...K()]}],"max-w":[{"max-w":[p,"screen","none","prose",{screen:[u]},...K()]}],h:[{h:["screen","lh",...K()]}],"min-h":[{"min-h":["screen","lh","none",...K()]}],"max-h":[{"max-h":["screen","lh","none",...K()]}],"font-size":[{text:["base",t,Ee,xe]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:[o,ao,Jt]}],"font-stretch":[{"font-stretch":["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded",Je,n]}],"font-family":[{font:[Yt,Qt,a]}],"font-features":[{"font-features":[n]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:[r,c,n]}],"line-clamp":[{"line-clamp":[k,"none",c,Ga]}],leading:[{leading:["none",l,...i()]}],"list-image":[{"list-image":["none",c,n]}],"list-style-position":[{list:["inside","outside"]}],"list-style-type":[{list:["disc","decimal","none",c,n]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"placeholder-color":[{placeholder:m()}],"text-color":[{text:m()}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...ae(),"wavy"]}],"text-decoration-thickness":[{decoration:[k,"from-font","auto",c,xe]}],"text-decoration-color":[{decoration:m()}],"underline-offset":[{"underline-offset":[k,"auto",c,n]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:i()}],"tab-size":[{tab:[ue,c,n]}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",c,n]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],wrap:[{wrap:["break-word","anywhere","normal"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",c,n]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:he()}],"bg-repeat":[{bg:ge()}],"bg-size":[{bg:oe()}],"bg-image":[{bg:["none",{linear:[{to:["t","tr","r","br","b","bl","l","tl"]},ue,c,n],radial:["",c,n],conic:["",ue,c,n]},eo,jt]}],"bg-color":[{bg:m()}],"gradient-from-pos":[{from:ee()}],"gradient-via-pos":[{via:ee()}],"gradient-to-pos":[{to:ee()}],"gradient-from":[{from:m()}],"gradient-via":[{via:m()}],"gradient-to":[{to:m()}],rounded:[{rounded:O()}],"rounded-s":[{"rounded-s":O()}],"rounded-e":[{"rounded-e":O()}],"rounded-t":[{"rounded-t":O()}],"rounded-r":[{"rounded-r":O()}],"rounded-b":[{"rounded-b":O()}],"rounded-l":[{"rounded-l":O()}],"rounded-ss":[{"rounded-ss":O()}],"rounded-se":[{"rounded-se":O()}],"rounded-ee":[{"rounded-ee":O()}],"rounded-es":[{"rounded-es":O()}],"rounded-tl":[{"rounded-tl":O()}],"rounded-tr":[{"rounded-tr":O()}],"rounded-br":[{"rounded-br":O()}],"rounded-bl":[{"rounded-bl":O()}],"border-w":[{border:H()}],"border-w-x":[{"border-x":H()}],"border-w-y":[{"border-y":H()}],"border-w-s":[{"border-s":H()}],"border-w-e":[{"border-e":H()}],"border-w-bs":[{"border-bs":H()}],"border-w-be":[{"border-be":H()}],"border-w-t":[{"border-t":H()}],"border-w-r":[{"border-r":H()}],"border-w-b":[{"border-b":H()}],"border-w-l":[{"border-l":H()}],"divide-x":[{"divide-x":H()}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":H()}],"divide-y-reverse":["divide-y-reverse"],"border-style":[{border:[...ae(),"hidden","none"]}],"divide-style":[{divide:[...ae(),"hidden","none"]}],"border-color":[{border:m()}],"border-color-x":[{"border-x":m()}],"border-color-y":[{"border-y":m()}],"border-color-s":[{"border-s":m()}],"border-color-e":[{"border-e":m()}],"border-color-bs":[{"border-bs":m()}],"border-color-be":[{"border-be":m()}],"border-color-t":[{"border-t":m()}],"border-color-r":[{"border-r":m()}],"border-color-b":[{"border-b":m()}],"border-color-l":[{"border-l":m()}],"divide-color":[{divide:m()}],"outline-style":[{outline:[...ae(),"none","hidden"]}],"outline-offset":[{"outline-offset":[k,c,n]}],"outline-w":[{outline:["",k,Ee,xe]}],"outline-color":[{outline:m()}],shadow:[{shadow:["","inner","none",I,Ke,Xe]}],"shadow-color":[{shadow:m()}],"inset-shadow":[{"inset-shadow":["none",C,Ke,Xe]}],"inset-shadow-color":[{"inset-shadow":m()}],"ring-w":[{ring:H()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:m()}],"ring-offset-w":[{"ring-offset":[k,xe]}],"ring-offset-color":[{"ring-offset":m()}],"inset-ring-w":[{"inset-ring":H()}],"inset-ring-color":[{"inset-ring":m()}],"text-shadow":[{"text-shadow":["none",x,Ke,Xe]}],"text-shadow-color":[{"text-shadow":m()}],opacity:[{opacity:[k,c,n]}],"mix-blend":[{"mix-blend":[...Pe(),"plus-darker","plus-lighter"]}],"bg-blend":[{"bg-blend":Pe()}],"mask-clip":[{"mask-clip":["border","padding","content","fill","stroke","view"]},"mask-no-clip"],"mask-composite":[{mask:["add","subtract","intersect","exclude"]}],"mask-image-linear-pos":[{"mask-linear":[k]}],"mask-image-linear-from-pos":[{"mask-linear-from":v()}],"mask-image-linear-to-pos":[{"mask-linear-to":v()}],"mask-image-linear-from-color":[{"mask-linear-from":m()}],"mask-image-linear-to-color":[{"mask-linear-to":m()}],"mask-image-t-from-pos":[{"mask-t-from":v()}],"mask-image-t-to-pos":[{"mask-t-to":v()}],"mask-image-t-from-color":[{"mask-t-from":m()}],"mask-image-t-to-color":[{"mask-t-to":m()}],"mask-image-r-from-pos":[{"mask-r-from":v()}],"mask-image-r-to-pos":[{"mask-r-to":v()}],"mask-image-r-from-color":[{"mask-r-from":m()}],"mask-image-r-to-color":[{"mask-r-to":m()}],"mask-image-b-from-pos":[{"mask-b-from":v()}],"mask-image-b-to-pos":[{"mask-b-to":v()}],"mask-image-b-from-color":[{"mask-b-from":m()}],"mask-image-b-to-color":[{"mask-b-to":m()}],"mask-image-l-from-pos":[{"mask-l-from":v()}],"mask-image-l-to-pos":[{"mask-l-to":v()}],"mask-image-l-from-color":[{"mask-l-from":m()}],"mask-image-l-to-color":[{"mask-l-to":m()}],"mask-image-x-from-pos":[{"mask-x-from":v()}],"mask-image-x-to-pos":[{"mask-x-to":v()}],"mask-image-x-from-color":[{"mask-x-from":m()}],"mask-image-x-to-color":[{"mask-x-to":m()}],"mask-image-y-from-pos":[{"mask-y-from":v()}],"mask-image-y-to-pos":[{"mask-y-to":v()}],"mask-image-y-from-color":[{"mask-y-from":m()}],"mask-image-y-to-color":[{"mask-y-to":m()}],"mask-image-radial":[{"mask-radial":[c,n]}],"mask-image-radial-from-pos":[{"mask-radial-from":v()}],"mask-image-radial-to-pos":[{"mask-radial-to":v()}],"mask-image-radial-from-color":[{"mask-radial-from":m()}],"mask-image-radial-to-color":[{"mask-radial-to":m()}],"mask-image-radial-shape":[{"mask-radial":["circle","ellipse"]}],"mask-image-radial-size":[{"mask-radial":[{closest:["side","corner"],farthest:["side","corner"]}]}],"mask-image-radial-pos":[{"mask-radial-at":R()}],"mask-image-conic-pos":[{"mask-conic":[k]}],"mask-image-conic-from-pos":[{"mask-conic-from":v()}],"mask-image-conic-to-pos":[{"mask-conic-to":v()}],"mask-image-conic-from-color":[{"mask-conic-from":m()}],"mask-image-conic-to-color":[{"mask-conic-to":m()}],"mask-mode":[{mask:["alpha","luminance","match"]}],"mask-origin":[{"mask-origin":["border","padding","content","fill","stroke","view"]}],"mask-position":[{mask:he()}],"mask-repeat":[{mask:ge()}],"mask-size":[{mask:oe()}],"mask-type":[{"mask-type":["alpha","luminance"]}],"mask-image":[{mask:["none",c,n]}],filter:[{filter:["","none",c,n]}],blur:[{blur:ye()}],brightness:[{brightness:[k,c,n]}],contrast:[{contrast:[k,c,n]}],"drop-shadow":[{"drop-shadow":["","none",w,Ke,Xe]}],"drop-shadow-color":[{"drop-shadow":m()}],grayscale:[{grayscale:["",k,c,n]}],"hue-rotate":[{"hue-rotate":[k,c,n]}],invert:[{invert:["",k,c,n]}],saturate:[{saturate:[k,c,n]}],sepia:[{sepia:["",k,c,n]}],"backdrop-filter":[{"backdrop-filter":["","none",c,n]}],"backdrop-blur":[{"backdrop-blur":ye()}],"backdrop-brightness":[{"backdrop-brightness":[k,c,n]}],"backdrop-contrast":[{"backdrop-contrast":[k,c,n]}],"backdrop-grayscale":[{"backdrop-grayscale":["",k,c,n]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[k,c,n]}],"backdrop-invert":[{"backdrop-invert":["",k,c,n]}],"backdrop-opacity":[{"backdrop-opacity":[k,c,n]}],"backdrop-saturate":[{"backdrop-saturate":[k,c,n]}],"backdrop-sepia":[{"backdrop-sepia":["",k,c,n]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":i()}],"border-spacing-x":[{"border-spacing-x":i()}],"border-spacing-y":[{"border-spacing-y":i()}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["","all","colors","opacity","shadow","transform","none",c,n]}],"transition-behavior":[{transition:["normal","discrete"]}],duration:[{duration:[k,"initial",c,n]}],ease:[{ease:["linear","initial",b,c,n]}],delay:[{delay:[k,c,n]}],animate:[{animate:["none",P,c,n]}],backface:[{backface:["hidden","visible"]}],perspective:[{perspective:[h,c,n]}],"perspective-origin":[{"perspective-origin":S()}],rotate:[{rotate:Le()}],"rotate-x":[{"rotate-x":Le()}],"rotate-y":[{"rotate-y":Le()}],"rotate-z":[{"rotate-z":Le()}],scale:[{scale:re()}],"scale-x":[{"scale-x":re()}],"scale-y":[{"scale-y":re()}],"scale-z":[{"scale-z":re()}],"scale-3d":["scale-3d"],skew:[{skew:d()}],"skew-x":[{"skew-x":d()}],"skew-y":[{"skew-y":d()}],transform:[{transform:[c,n,"","none","gpu","cpu"]}],"transform-origin":[{origin:S()}],"transform-style":[{transform:["3d","flat"]}],translate:[{translate:y()}],"translate-x":[{"translate-x":y()}],"translate-y":[{"translate-y":y()}],"translate-z":[{"translate-z":y()}],"translate-none":["translate-none"],zoom:[{zoom:[ue,c,n]}],accent:[{accent:m()}],appearance:[{appearance:["none","auto"]}],"caret-color":[{caret:m()}],"color-scheme":[{scheme:["normal","dark","light","light-dark","only-dark","only-light"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",c,n]}],"field-sizing":[{"field-sizing":["fixed","content"]}],"pointer-events":[{"pointer-events":["auto","none"]}],resize:[{resize:["none","","y","x"]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scrollbar-thumb-color":[{"scrollbar-thumb":m()}],"scrollbar-track-color":[{"scrollbar-track":m()}],"scrollbar-gutter":[{"scrollbar-gutter":["auto","stable","both"]}],"scrollbar-w":[{scrollbar:["auto","thin","none"]}],"scroll-m":[{"scroll-m":i()}],"scroll-mx":[{"scroll-mx":i()}],"scroll-my":[{"scroll-my":i()}],"scroll-ms":[{"scroll-ms":i()}],"scroll-me":[{"scroll-me":i()}],"scroll-mbs":[{"scroll-mbs":i()}],"scroll-mbe":[{"scroll-mbe":i()}],"scroll-mt":[{"scroll-mt":i()}],"scroll-mr":[{"scroll-mr":i()}],"scroll-mb":[{"scroll-mb":i()}],"scroll-ml":[{"scroll-ml":i()}],"scroll-p":[{"scroll-p":i()}],"scroll-px":[{"scroll-px":i()}],"scroll-py":[{"scroll-py":i()}],"scroll-ps":[{"scroll-ps":i()}],"scroll-pe":[{"scroll-pe":i()}],"scroll-pbs":[{"scroll-pbs":i()}],"scroll-pbe":[{"scroll-pbe":i()}],"scroll-pt":[{"scroll-pt":i()}],"scroll-pr":[{"scroll-pr":i()}],"scroll-pb":[{"scroll-pb":i()}],"scroll-pl":[{"scroll-pl":i()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",c,n]}],fill:[{fill:["none",...m()]}],"stroke-w":[{stroke:[k,Ee,xe,Ga]}],stroke:[{stroke:["none",...m()]}],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{"container-named":["container-type"],overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","inset-bs","inset-be","start","end","top","right","bottom","left"],"inset-x":["start","end","right","left"],"inset-y":["inset-bs","inset-be","top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],p:["px","py","ps","pe","pbs","pbe","pt","pr","pb","pl"],px:["ps","pe","pr","pl"],py:["pbs","pbe","pt","pb"],m:["mx","my","ms","me","mbs","mbe","mt","mr","mb","ml"],mx:["ms","me","mr","ml"],my:["mbs","mbe","mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-x","border-w-y","border-w-s","border-w-e","border-w-bs","border-w-be","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-s","border-w-e","border-w-r","border-w-l"],"border-w-y":["border-w-bs","border-w-be","border-w-t","border-w-b"],"border-color":["border-color-x","border-color-y","border-color-s","border-color-e","border-color-bs","border-color-be","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-s","border-color-e","border-color-r","border-color-l"],"border-color-y":["border-color-bs","border-color-be","border-color-t","border-color-b"],translate:["translate-x","translate-y","translate-none"],"translate-none":["translate","translate-x","translate-y","translate-z"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mbs","scroll-mbe","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-ms","scroll-me","scroll-mr","scroll-ml"],"scroll-my":["scroll-mbs","scroll-mbe","scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pbs","scroll-pbe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-ps","scroll-pe","scroll-pr","scroll-pl"],"scroll-py":["scroll-pbs","scroll-pbe","scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]},postfixLookupClassGroups:["container-type"],orderSensitiveModifiers:["*","**","after","backdrop","before","details-content","file","first-letter","first-line","marker","placeholder","selection"]}};var tt=qt(oo);function ot(...e){return tt(We(e))}import{jsx as lo}from"react/jsx-runtime";var ro=Ua("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",outline:"border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",xs:"h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",sm:"h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",icon:"size-9","icon-xs":"size-6 rounded-md [&_svg:not([class*='size-'])]:size-3","icon-sm":"size-8","icon-lg":"size-10"}},defaultVariants:{variant:"default",size:"default"}});function te({className:e,variant:a="default",size:t="default",...o}){return lo("button",{"data-slot":"button","data-variant":a,"data-size":t,className:ot(ro({variant:a,size:t,className:e})),...o})}var Ye;function uo(e){return Ye??=new Promise((a,t)=>{let o=document.createElement("script");o.src=`${e}/rtc.js`,o.onload=()=>a(window.AgoraRTC),o.onerror=()=>{Ye=void 0,t(Error("RTC failed to load"))},document.head.append(o)}),Ye}var $e;function so(e){return $e??=new Promise((a,t)=>{let o=document.createElement("script");o.src=`${e}/captions.js`,o.onload=()=>a(window.docVoiceCaptions),o.onerror=()=>{$e=void 0,t(Error("Captions failed to load"))},document.head.append(o)}),$e}function rt(e,a,t,o,r,l={}){let u=l.apiUrl??"/docvoice",p="",s=!1,f,I,C=new AbortController,x,w,F,h=!1,D=0,b="Reconnecting… Please pause.",P=window.setTimeout(()=>void S("Connection timed out. Check your network and permissions."),60000),T=window.setTimeout(()=>void S("Call timed out. Please call again."),595000);async function R(g,U={id:p}){let J=await fetch(`${u}/voice/${g}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(U),keepalive:g==="stop",signal:AbortSignal.timeout(g==="start"?25000:8000)}),z=await J.json();if(!J.ok)throw new Ve(z.error||"Voice service unavailable. Please retry.");return z}async function S(g=""){if(s)return;if(s=!0,C.abort(),window.removeEventListener("pagehide",G),clearTimeout(x),clearTimeout(w),clearTimeout(T),clearTimeout(F),clearTimeout(P),I?.close(),f?.leave().catch(()=>{}),p){a("Ending call…");try{t((await R("stop")).events)}catch{g||="Mic off. Agent disconnect unconfirmed."}}o(g)}let G=()=>void S();window.addEventListener("pagehide",G);async function q(){try{let g=await R("events");if(s)return;if(D=0,g.recovering&&!h)h=!0,a(b),l.caption?.(b,"");t(g.events),x=window.setTimeout(q,200)}catch(g){if(s)return;if(!(g instanceof Ve)&&++D<=3){x=window.setTimeout(q,400*D);return}S(g instanceof Ve?g.message:"Disconnected.")}}async function i(){let g="Voice service unavailable.";try{a("Preparing call…");let U=await R("prepare",{session:e,locale:"en",page:l.pagePath??location.pathname});if(p=U.id,s){await R("stop");return}let J=await uo(u);if(s)return;if(J.setLogLevel(3),a("Allow microphone access…"),g="Check microphone permissions and input device.",I=await J.createMicrophoneAudioTrack({microphoneId:l.deviceId||void 0,AEC:!0,ANS:!0,AGC:!1,encoderConfig:"speech_standard"}),s){I.close();return}g="RTC connection failed.",a("Joining RTC…");let z=J.createClient({mode:"rtc",codec:"vp8"});if(f=z,z.on("user-left",(X)=>{if(s||String(X.uid)!==String(U.agentUid))return;if(!U.temporary){S("Agent disconnected.");return}h=!0,a(b),l.caption?.(b,""),clearTimeout(F),F=window.setTimeout(()=>void S("Reconnect failed. Continue by typing."),30000)}),z.on("user-published",async(X,M)=>{if(s||M!=="audio"||String(X.uid)!==String(U.agentUid))return;try{if(await z.subscribe(X,"audio"),s)return;if(!X.audioTrack||!I)throw Error("no audio");if(X.audioTrack.play(),clearTimeout(F),h)l.caption?.("Reconnected. Repeat your last question.","");h=!1,clearTimeout(P);let N=I;r((K)=>N.setMuted(K)),clearTimeout(w),a("Live · Interrupt anytime")}catch{S("Cannot play audio.")}}),await z.join(U.appId,U.channel,U.token,U.uid),s){await z.leave();return}let Q=l.caption;if(Q)so(u).then(async(X)=>{if(!s)await X(z,U,(M,N,K)=>{if(!h&&!s)Q(M,N,K)},C.signal)}).catch(()=>{if(!s)Q("Live captions unavailable","")});if(await z.publish(I),s)return;if(a(U.temporary?"Connecting temporary callback…":"Connecting agent…"),g="Agent unavailable.",w=window.setTimeout(()=>void S("No agent audio received."),30000),await R("start"),!s)q()}catch(U){S(U instanceof Ve?U.message:g)}}return i(),G}class Ve extends Error{}import{useEffect as ea,useRef as aa,useState as Ze}from"react";import{jsx as pe,jsxs as Ne}from"react/jsx-runtime";function lt({deviceId:e,setDeviceId:a,testing:t,setTesting:o}){let[r,l]=Ze([]),[u,p]=Ze(""),[s,f]=Ze(""),[I,C]=Ze(!1),x=aa(null),w=aa(()=>{}),F=aa(null);ea(()=>{if(!I)return;let b=navigator.mediaDevices,P=!0,T=()=>void b?.enumerateDevices?.().then((R)=>{if(P)l(R.filter((S)=>S.kind==="audioinput"))}).catch(()=>{});return T(),b?.addEventListener?.("devicechange",T),()=>{P=!1,b?.removeEventListener?.("devicechange",T)}},[I]),ea(()=>()=>{x.current?.abort()},[]),ea(()=>()=>{if(u)URL.revokeObjectURL(u)},[u]);function h(){x.current?.abort(),x.current=null,p(""),o(!1),f("")}async function D(){h();let b=new AbortController;x.current=b;let{signal:P}=b;o(!0),f("Waiting for microphone permission…");let T,R=()=>T?.getTracks().forEach((S)=>{S.stop()});w.current=h;try{if(T=await navigator.mediaDevices.getUserMedia({audio:{deviceId:e?{exact:e}:void 0,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!1}}),P.aborted){R();return}let S=new MediaRecorder(T),G=[],q=()=>{if(S.state!=="inactive")S.stop();R()},i=window.setTimeout(q,8000);P.addEventListener("abort",()=>{clearTimeout(i),q()},{once:!0}),S.ondataavailable=(g)=>{if(g.data.size)G.push(g.data)},S.onstop=()=>{if(clearTimeout(i),R(),P.aborted)return;if(o(!1),!G.length){f("No audio detected. Check your input.");return}p(URL.createObjectURL(new Blob(G,{type:S.mimeType}))),f("Microphone off. Play your recording.")},S.onerror=()=>{h(),f("Recording failed.")},w.current=q,S.start(),f("Try saying “How do I generate a Token?”"),navigator.mediaDevices.enumerateDevices().then((g)=>{if(!P.aborted)l(g.filter((U)=>U.kind==="audioinput"))}).catch(()=>{})}catch{if(R(),P.aborted)return;h(),f("Check microphone permissions and device.")}}return Ne("details",{className:"mx-4 shrink-0 text-xs",onToggle:(b)=>{let P=b.currentTarget.open;if(C(P),!P)h()},children:[Ne("summary",{className:"cursor-pointer py-2 text-muted-foreground",children:["Audio settings · ","Nova-3 English"]}),Ne("div",{className:"grid max-h-48 gap-2 overflow-auto rounded-xl bg-muted p-3",children:[Ne("select",{"aria-label":"Microphone",className:"w-full min-w-0 rounded-md bg-background p-2",disabled:t,value:e,onChange:(b)=>{h(),a(b.target.value)},children:[pe("option",{value:"",children:"Default microphone"}),r.filter((b)=>b.deviceId&&b.deviceId!=="default").map((b,P)=>pe("option",{value:b.deviceId,children:b.label||`Mic ${P+1}`},b.deviceId))]}),Ne("div",{className:"flex items-center gap-3",children:[pe("button",{type:"button",className:"text-blue-600 dark:text-blue-300",onClick:()=>t?w.current():void D(),children:t?"Stop test":"Test for 8 s"}),pe("span",{children:"Local playback only"}),u&&pe("button",{type:"button",onClick:h,children:"Clear"})]}),s&&pe("p",{role:"status",children:s}),u&&pe("audio",{"aria-label":"Play recording",ref:F,controls:!0,src:u,className:"h-9 w-full",children:pe("track",{kind:"captions"})})]})]})}import{jsx as L,jsxs as B,Fragment as dt}from"react/jsx-runtime";function fo(e,a){let t=new URL(e);return t.pathname===a&&!!t.hash&&["docs.agora.io"].includes(t.hostname)}function io(e){let{hash:a}=new URL(e),t=decodeURIComponent(a.slice(1));history.replaceState(history.state,"",location.pathname+location.search+a),window.dispatchEvent(new HashChangeEvent("hashchange"));let o=0,r=window.setInterval(()=>{let l=document.getElementById(t);if((!l||o<4)&&++o<30)return;clearInterval(r);let u=new URLSearchParams(location.search).get("s-highlight");if(!l||location.hash!==a&&u!==t.split(".").at(-1))return;let p=l.offsetHeight?l:l.parentElement??l;p.scrollIntoView?.({block:"center",behavior:"instant"}),p.animate?.([{backgroundColor:"rgba(59,130,246,.24)",outline:"2px solid #60a5fa"},{backgroundColor:"transparent",outline:"2px solid transparent"}],{duration:2400})},80)}function no({text:e,active:a,log:t}){let[o,r]=V(0),l=me(0);return Ce(()=>{if(!a||!e)return;let u=e.length<=30||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,p=e.match(/[a-zA-Z_][\w.]*|-?\d+(?:\.\d+)?(?:\s*(?:ms|seconds|minutes|hours|days|%))?|\p{Script=Han}{1,4}|./gsu)??[],s=u?e.length:Math.max(l.current,e.match(/^.{1,38}?[。？！]/u)?.[0].length??0);if(l.current=s,r(s),s>=e.length)return;let f=0,I=p.map((x)=>f+=x.length).filter((x)=>x>s),C=window.setInterval(()=>{if(s=I.shift()??e.length,l.current=s,r(s),t.current)t.current.scrollTop=t.current.scrollHeight;if(s>=e.length)clearInterval(C)},Math.min(38,Math.max(10,850/I.length)));return()=>clearInterval(C)},[a,e,t]),L(dt,{children:a&&e.length>30?e.slice(0,o):e})}function co({mute:e,stop:a}){let[t,o]=V(!1),[r,l]=V(!1),[u,p]=V(!1),[s,f]=V(0);Ce(()=>{let C=Date.now(),x=window.setInterval(()=>f(Math.floor((Date.now()-C)/1000)),1000);return()=>clearInterval(x)},[]);let I=[Math.floor(s/60),s%60].map((C)=>String(C).padStart(2,"0")).join(":");return B("div",{className:"mx-4 flex items-center gap-2 rounded-2xl bg-muted px-3 py-3",children:[B("div",{className:"mr-auto flex items-center gap-2 font-medium tabular-nums",children:[L(Be,{className:t?"size-5 text-muted-foreground":"size-5 text-emerald-600"}),I]}),B(te,{variant:"outline",disabled:r,onClick:async()=>{l(!0);try{await e(!t),o(!t),p(!1)}catch{p(!0)}finally{l(!1)}},children:[t?L(qe,{}):L(we,{}),u?"Retry":t?"Unmute":"Mute"]}),B(te,{className:"bg-red-600 text-white hover:bg-red-700",onClick:a,children:[L(be,{}),"Hang up"]})]})}function ta(e){let t=Date.now(),o=e;try{let r=JSON.parse(sessionStorage.getItem("docvoice.en.session.v1")??"null");if(!o&&r?.expires>t&&typeof r.id==="string"&&/^[a-f0-9-]{36}$/i.test(r.id))o=r.id;o||=crypto.randomUUID(),sessionStorage.setItem("docvoice.en.session.v1",JSON.stringify({id:o,expires:t+900000}))}catch{}return o||crypto.randomUUID()}function ut({apiUrl:e="/docvoice",pagePath:a,pageTitle:t,citationHref:o,onLocate:r}={}){let l=e.replace(/\/+$/,""),u=a??window.location.pathname,p=(d)=>fo(d,u);function s(d){if(p(d)&&!r?.(d))io(d)}function f(d){let y=o?.(d);if(!y)return d;let W=new URL(y,location.href);return["http:","https:"].includes(W.protocol)?W.href:d}let[I,C]=V(!1),[x,w]=V(),F=me(""),[h,D]=V(!1),[b,P]=V(""),[T,R]=V([]),[S,G]=V(!1),[q,i]=V(""),[g,U]=V(""),[J,z]=V(!1),[Q,X]=V({state:"",text:""}),[M,N]=V(!1),[K,fe]=V(""),[Y,m]=V(null),[he,ge]=V(""),oe=me(null),ee=me(""),O=me(null),H=me(null),ae=me(null),Pe=me(null),v=T.at(-1);Ce(()=>{if(!v?.locate||!v.source||F.current===v.id||v.phase==="interrupted"||!p(v.source.url))return;if(F.current=v.id,s(v.source.url),M)C(!0)},[v,M]),Ce(()=>()=>O.current?.abort(),[]),Ce(()=>{if(h)ae.current?.focus()},[h]),Ce(()=>{if(h&&T.length&&H.current)H.current.scrollTop=H.current.scrollHeight},[T,h]),Ce(()=>()=>oe.current?.(),[]);function ye(){if(oe.current){oe.current();return}if(O.current)return;if(ee.current=ta(ee.current),J)return;X({state:"",text:""}),w(void 0),N(!0),oe.current=rt(ee.current,fe,(d)=>{if(d.length)R((y)=>{let W=[...y],j=!1;for(let Z of d){let _=W.findIndex((Ae)=>Ae.id===Z.id);if(_<0)W.push(Z);else if(W[_].phase!==Z.phase||W[_].answer!==Z.answer||W[_].source?.url!==Z.source?.url)W[_]=Z;else continue;j=!0}return j?W:y})},(d)=>{oe.current=null,C(!1),w(void 0),N(!1),m(null),fe(d||"Call ended. Continue by typing."),ae.current?.focus()},(d)=>m(()=>d),{deviceId:g,apiUrl:l,pagePath:u,caption:(d,y,W)=>{if(X({state:d,text:y}),W)w((j)=>j?.turn===W.turn&&j.status===2?j:W);else if(y)w((j)=>j?.status===0?{...j,status:2}:j);else if(/Reconnecting/.test(d))w(void 0)}})}function Le(){oe.current?.(),z(!1),D(!1),C(!1),Pe.current?.focus()}async function re(d){let y=d.trim();if(!y||O.current||oe.current&&!Y)return;fe(""),ge("");let W=new AbortController;O.current=W,ee.current=ta(ee.current);let j=crypto.randomUUID(),Z=(_)=>R((Ae)=>Ae.map((Se)=>Se.id===j?{...Se,..._}:Se));R((_)=>[..._,{id:j,question:y,answer:""}]),G(!0),i(""),ae.current?.focus();try{let _=await fetch(`${l}/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:y,locale:"en",page:u,session:ee.current}),signal:AbortSignal.any([W.signal,AbortSignal.timeout(65000)])});if(!_.ok||!_.body){Z({error:_.status===502?(await _.json().catch(()=>null))?.error||"Search failed. Please try again.":"Please try again shortly."});return}let Ae=_.body.pipeThrough(new TextDecoderStream).getReader(),Se="",ra="";while(!0){let la=await Ae.read();if(la.done)break;let ua=(Se+la.value).split(`
`);Se=ua.pop()??"";for(let st of ua){let le=JSON.parse(st);if(le.done){Z({suggestions:le.suggestions});return}if(le.error){Z({error:le.error});return}if(le.source)Z({source:le.source,sources:le.sources,locate:le.locate});if(le.delta)ra+=le.delta,Z({answer:ra})}}Z({error:"Answer interrupted. Please retry."})}catch{if(W.signal.aborted)Z({error:"Stopped."});else Z({error:"Unable to connect to the docs assistant."})}finally{O.current=null,G(!1)}}return B(dt,{children:[B(te,{ref:Pe,"aria-expanded":h,hidden:h,className:"fixed right-5 bottom-5 z-40 h-11 rounded-full bg-blue-600 px-5 text-white shadow-lg hover:bg-blue-700",onClick:()=>{let d=window.getSelection(),y=d?.toString().trim()??"";ge(y&&y.length<=140&&d?.anchorNode?.parentElement?.closest("article,main")?y:""),P(t||document.querySelector("h1")?.textContent||document.title),D(!0)},children:[L(de,{}),"Ask AI"]}),h&&B("section",{"aria-label":"Docs assistant",onKeyDown:(d)=>{if(d.key==="Escape")Le()},className:I?"fixed bottom-5 right-3 z-50 flex max-w-[calc(100vw-24px)] max-sm:[&_.call-strip>div]:mx-0 max-sm:[&_.call-strip>div]:px-1 max-sm:[&_.call-strip>div>div]:hidden max-sm:[&_.call-strip>span]:max-w-16 items-center rounded-2xl border bg-background p-1 text-sm shadow-xl [&>*:not(.call-strip)]:hidden":"fixed right-3 bottom-3 z-50 flex h-[min(670px,calc(100dvh-24px))] w-[min(436px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border bg-background text-sm text-foreground shadow-2xl sm:right-5 sm:bottom-5 sm:max-h-[calc(100dvh-40px)]",children:[B("header",{className:"flex items-center gap-2 border-b bg-gradient-to-r from-blue-500/10 to-transparent px-4 py-3",children:[L(de,{className:"size-5 text-blue-500"}),L("strong",{className:"text-base",children:"Docs assistant"}),L("span",{className:"mr-auto text-xs text-muted-foreground",children:"Agora ConvoAI"}),L(te,{"aria-label":"New chat",title:"New chat",variant:"ghost",size:"icon",disabled:S||M,onClick:()=>{fe(""),ge(""),R([]),ee.current=ta(crypto.randomUUID()),i(""),ae.current?.focus()},children:L(He,{})}),Y&&L(te,{variant:"ghost",size:"icon","aria-label":"Minimize call",onClick:()=>C(!0),children:L(Ue,{})}),L(te,{"aria-label":"Close docs assistant",variant:"ghost",size:"icon",onClick:Le,children:L(ze,{})})]}),B("div",{className:"flex items-center gap-2 bg-muted/50 px-5 py-3 text-xs text-muted-foreground",children:[L(ke,{className:"size-4 shrink-0"}),B("span",{className:"truncate",children:["Current page ·"," ",b]})]}),!M&&L(lt,{deviceId:g,setDeviceId:U,testing:J,setTesting:z}),he&&!M&&B("button",{type:"button",disabled:S,className:"mx-4 mt-3 truncate rounded-lg bg-blue-500/10 px-3 py-2 text-left text-blue-700 dark:text-blue-300",onClick:()=>re(`Explain this documentation excerpt: ${he}`),children:["Ask about ·"," ",he]}),B("div",{ref:H,role:"log",className:"min-h-0 flex-1 space-y-6 overflow-auto overscroll-contain p-5 leading-6 [overflow-wrap:anywhere]",children:[!T.length&&B("div",{className:"pt-5",children:[L("h2",{className:"mb-2 text-xl font-semibold",children:M?"Ask your question":"How can I help?"}),L("p",{className:"mb-6 text-muted-foreground",children:M?"Interrupt anytime or keep typing after the call.":"Ask about an API or select text before opening this panel."}),!M&&["How does Web RTC Token authentication work?","What is Cloud Recording?","How do I join a Web RTC channel?"].map((d)=>B("button",{type:"button",disabled:M,onClick:()=>re(d),className:"mb-2 flex w-full items-center gap-2 rounded-xl border p-3 text-left hover:bg-muted",children:[L(De,{className:"size-4 shrink-0 text-blue-500"}),d]},d))]}),T.map((d)=>B("div",{className:"space-y-3",children:[B("div",{className:"ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-blue-600 px-4 py-2 text-white",children:[d.phase&&L(we,{className:"mr-1 inline size-3.5","aria-label":"Voice question"}),d.question]}),d.phase&&B("div",{className:"flex flex-wrap items-center justify-end gap-2 text-xs text-muted-foreground",children:[d.original&&B("details",{children:[L("summary",{className:"cursor-pointer",children:"Corrected using context"}),"Transcript ·"," ",d.original]}),L("button",{type:"button",className:"text-blue-600 hover:underline dark:text-blue-300",disabled:S||!!q.trim(),onClick:()=>{i(d.question),ae.current?.focus()},children:M?"Correct by typing":"Edit question"})]}),L("div",{className:"whitespace-pre-wrap",children:d.phase&&M&&d===v&&x&&String(d.turnId)===String(x.turn)&&x.status!==1&&d.phase!=="interrupted"?x.text||"Listening…":d.answer?L(no,{text:d.answer,active:d===v&&!d.error&&!d.phase,log:H}):!d.error&&d.phase!=="interrupted"&&d.phase!=="failed"&&(d.source?"Preparing answer…":"Reading question…")}),d.phase==="interrupted"&&L("p",{className:"text-xs text-muted-foreground",children:"Interrupted"}),d.phase==="failed"&&L("p",{role:"alert",className:"text-red-700 dark:text-red-300",children:"Voice answer interrupted. Please ask again."}),(d.sources??(d.source?[d.source]:[])).map((y)=>B("div",{children:[B("a",{href:f(y.url),target:"_blank",rel:"noreferrer",className:"flex items-center gap-2 rounded-xl border p-3 text-sm hover:bg-muted",children:[L(ke,{className:"size-4 shrink-0 text-blue-500"}),B("span",{className:"min-w-0 flex-1",children:[y.title,L("span",{className:"block truncate text-xs text-muted-foreground",children:decodeURIComponent(new URL(y.url).hash.slice(1))})]}),L(Re,{className:"size-4 shrink-0"})]}),y.preview&&B("details",{className:"mt-1 text-xs text-muted-foreground",children:[L("summary",{className:"cursor-pointer py-1",children:"Preview source"}),L("p",{className:"border-l-2 px-3 leading-5",children:y.preview})]})]},y.url)),d.source&&p(d.source.url)&&B("button",{type:"button",className:"inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline",onClick:()=>{if(d.source)s(d.source.url);if(M)C(!0)},children:[L(Fe,{className:"size-3.5"}),"Show on page"]}),d===v&&!S&&!d.error&&d.phase!=="interrupted"&&d.phase!=="pending"&&!!d.suggestions?.length&&L("div",{className:"flex flex-wrap gap-2",children:d.suggestions.map((y)=>L("button",{type:"button",className:"rounded-full border border-blue-500/25 bg-blue-500/5 px-3 py-1.5 text-xs text-blue-700 hover:bg-blue-500/15 dark:text-blue-300",onClick:()=>re(y),children:y},y))}),d.error&&B("p",{role:"alert",className:"text-red-700 dark:text-red-300",children:[d.error," ",L("button",{type:"button",className:"underline",disabled:S||M,onClick:()=>re(d.question),children:"Retry"})]})]},d.id))]}),M&&Q.state&&B("div",{className:"mx-4 mb-2 rounded-xl bg-blue-500/10 px-3 py-2","data-testid":"live-caption",children:[B("p",{className:"text-xs font-medium text-blue-700 dark:text-blue-300",children:[Q.state," · ","Nova-3"]}),Q.text&&L("p",{className:"mt-1 text-sm leading-5 [overflow-wrap:anywhere]",children:Q.text.slice(-100)})]}),K&&!(Y&&Q.state)&&L("p",{role:"status",className:"mx-5 mb-2 text-xs",children:K}),Y&&B("div",{className:"call-strip flex items-center gap-1 [&>div]:flex-1",children:[I&&B("span",{className:"ml-2 flex items-center gap-1 text-xs",children:[L("span",{className:"size-2 rounded-full bg-emerald-500"}),Q.state||K]}),L(co,{mute:Y,stop:ye}),I&&L(te,{variant:"ghost",size:"icon","aria-label":"Expand call",onClick:()=>C(!1),children:L(Te,{})})]}),B("form",{className:"mx-4 mt-2 flex items-center gap-2 rounded-xl border p-2 focus-within:border-blue-500",onSubmit:(d)=>{d.preventDefault(),re(q)},children:[B(te,{type:"button",variant:"ghost",hidden:!!Y,disabled:S||J,onClick:ye,className:M?"text-red-600":"text-blue-600",children:[M?L(be,{}):L(Oe,{}),M?"Hang up":"Voice call"]}),L("input",{disabled:M&&!Y,ref:ae,className:"min-w-0 flex-1 bg-transparent px-2 outline-none","aria-label":"Question",placeholder:T.length?"Ask a follow-up…":"Ask a question…",maxLength:500,value:q,onChange:(d)=>i(d.target.value)}),S?L(te,{type:"button",size:"icon",variant:"outline","aria-label":"Stop answer",onClick:()=>O.current?.abort(),children:L(Ge,{})}):L(te,{type:"submit",size:"icon","aria-label":"Send",disabled:S||M&&!Y||!q.trim(),className:"rounded-lg bg-blue-600 text-white hover:bg-blue-700",children:L(ve,{})})]}),L("p",{className:"p-3 text-center text-xs text-muted-foreground",children:"Public questions only. Search uses Agora MCP. Calls use Agora and speech providers. Temporary callbacks use localhost.run until hangup."})]})]})}import{jsx as oa,jsxs as Co,Fragment as Io}from"react/jsx-runtime";function S0a(e){let a=mo(null),[t,o]=Lo();return po(()=>{let r=a.current;o(r.shadowRoot??r.attachShadow({mode:"open"}))},[]),oa("div",{ref:a,"data-docvoice":"en",children:t&&xo(Co(Io,{children:[oa("style",{nonce:e.nonce,children:`:host {
  --background: #fbfaf7;
  --foreground: #0e0f12;
  --primary: oklch(0.32 0.02 270);
  --primary-foreground: white;
  --muted: #f4f2ec;
  --muted-foreground: #5b606b;
  --accent: var(--muted);
  --accent-foreground: var(--foreground);
  --border: rgb(14 15 18 / 0.075);
  --input: rgb(14 15 18 / 0.12);
  --ring: oklch(0.32 0.02 270 / 0.22);
  --radius: 0.625rem;
}
:host-context(.dark) {
  --background: #0b0c0e;
  --foreground: #f3f4f6;
  --primary: oklch(0.88 0.02 270);
  --primary-foreground: #0b0c0e;
  --muted: #0a0b0d;
  --muted-foreground: #9aa0ab;
  --border: rgb(255 255 255 / 0.07);
  --input: rgb(255 255 255 / 0.12);
  --ring: oklch(0.88 0.02 270 / 0.24);
}
@layer base {*,::before,::after{--tw-space-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;}}/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */
@layer properties;
@layer theme, base, components, utilities;
@layer theme {
  :root, :host {
    --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue",
      "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji",
      "Segoe UI Symbol", "Noto Color Emoji";
    --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
      "Courier New", monospace;
    --color-red-300: oklch(80.8% 0.114 19.571);
    --color-red-600: oklch(57.7% 0.245 27.325);
    --color-red-700: oklch(50.5% 0.213 27.518);
    --color-emerald-500: oklch(69.6% 0.17 162.48);
    --color-emerald-600: oklch(59.6% 0.145 163.225);
    --color-blue-300: oklch(80.9% 0.105 251.813);
    --color-blue-500: oklch(62.3% 0.214 259.815);
    --color-blue-600: oklch(54.6% 0.245 262.881);
    --color-blue-700: oklch(48.8% 0.243 264.376);
    --color-white: #fff;
    --spacing: 0.25rem;
    --text-xs: 0.75rem;
    --text-xs--line-height: calc(1 / 0.75);
    --text-sm: 0.875rem;
    --text-sm--line-height: calc(1.25 / 0.875);
    --text-base: 1rem;
    --text-base--line-height: calc(1.5 / 1);
    --text-xl: 1.25rem;
    --text-xl--line-height: calc(1.75 / 1.25);
    --font-weight-medium: 500;
    --font-weight-semibold: 600;
    --radius-2xl: 1rem;
    --default-transition-duration: 150ms;
    --default-transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    --default-font-family: var(--font-sans);
    --default-mono-font-family: var(--font-mono);
  }
}
@layer base {
  *, ::after, ::before, ::backdrop, ::file-selector-button {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    border: 0 solid;
  }
  html, :host {
    line-height: 1.5;
    -webkit-text-size-adjust: 100%;
    tab-size: 4;
    font-family: var(--default-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");
    font-feature-settings: var(--default-font-feature-settings, normal);
    font-variation-settings: var(--default-font-variation-settings, normal);
    -webkit-tap-highlight-color: transparent;
  }
  hr {
    height: 0;
    color: inherit;
    border-top-width: 1px;
  }
  abbr:where([title]) {
    -webkit-text-decoration: underline dotted;
    text-decoration: underline dotted;
  }
  h1, h2, h3, h4, h5, h6 {
    font-size: inherit;
    font-weight: inherit;
  }
  a {
    color: inherit;
    -webkit-text-decoration: inherit;
    text-decoration: inherit;
  }
  b, strong {
    font-weight: bolder;
  }
  code, kbd, samp, pre {
    font-family: var(--default-mono-font-family, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);
    font-feature-settings: var(--default-mono-font-feature-settings, normal);
    font-variation-settings: var(--default-mono-font-variation-settings, normal);
    font-size: 1em;
  }
  small {
    font-size: 80%;
  }
  sub, sup {
    font-size: 75%;
    line-height: 0;
    position: relative;
    vertical-align: baseline;
  }
  sub {
    bottom: -0.25em;
  }
  sup {
    top: -0.5em;
  }
  table {
    text-indent: 0;
    border-color: inherit;
    border-collapse: collapse;
  }
  :-moz-focusring:where(:not(iframe)) {
    outline: auto;
  }
  progress {
    vertical-align: baseline;
  }
  summary {
    display: list-item;
  }
  ol, ul, menu {
    list-style: none;
  }
  img, svg, video, canvas, audio, iframe, embed, object {
    display: block;
    vertical-align: middle;
  }
  img, video {
    max-width: 100%;
    height: auto;
  }
  button, input, select, optgroup, textarea, ::file-selector-button {
    font: inherit;
    font-feature-settings: inherit;
    font-variation-settings: inherit;
    letter-spacing: inherit;
    color: inherit;
    border-radius: 0;
    background-color: transparent;
    opacity: 1;
  }
  :where(select:is([multiple], [size])) optgroup {
    font-weight: bolder;
  }
  :where(select:is([multiple], [size])) optgroup option {
    padding-inline-start: 20px;
  }
  ::file-selector-button {
    margin-inline-end: 4px;
  }
  ::placeholder {
    opacity: 1;
  }
  @supports (not (-webkit-appearance: -apple-pay-button))  or (contain-intrinsic-size: 1px) {
    ::placeholder {
      color: currentcolor;
      @supports (color: color-mix(in lab, red, red)) {
        color: color-mix(in oklab, currentcolor 50%, transparent);
      }
    }
  }
  textarea {
    resize: vertical;
  }
  ::-webkit-search-decoration {
    -webkit-appearance: none;
  }
  ::-webkit-date-and-time-value {
    min-height: 1lh;
    text-align: inherit;
  }
  ::-webkit-datetime-edit {
    display: inline-flex;
  }
  ::-webkit-datetime-edit-fields-wrapper {
    padding: 0;
  }
  ::-webkit-datetime-edit, ::-webkit-datetime-edit-year-field, ::-webkit-datetime-edit-month-field, ::-webkit-datetime-edit-day-field, ::-webkit-datetime-edit-hour-field, ::-webkit-datetime-edit-minute-field, ::-webkit-datetime-edit-second-field, ::-webkit-datetime-edit-millisecond-field, ::-webkit-datetime-edit-meridiem-field {
    padding-block: 0;
  }
  ::-webkit-calendar-picker-indicator {
    line-height: 1;
  }
  :-moz-ui-invalid {
    box-shadow: none;
  }
  button, input:where([type="button"], [type="reset"], [type="submit"]), ::file-selector-button {
    appearance: button;
  }
  ::-webkit-inner-spin-button, ::-webkit-outer-spin-button {
    height: auto;
  }
  [hidden]:where(:not([hidden="until-found"])) {
    display: none !important;
  }
}
@layer utilities {
  .fixed {
    position: fixed;
  }
  .right-3 {
    right: calc(var(--spacing) * 3);
  }
  .right-5 {
    right: calc(var(--spacing) * 5);
  }
  .bottom-3 {
    bottom: calc(var(--spacing) * 3);
  }
  .bottom-5 {
    bottom: calc(var(--spacing) * 5);
  }
  .z-40 {
    z-index: 40;
  }
  .z-50 {
    z-index: 50;
  }
  .mx-4 {
    margin-inline: calc(var(--spacing) * 4);
  }
  .mx-5 {
    margin-inline: calc(var(--spacing) * 5);
  }
  .mt-1 {
    margin-top: var(--spacing);
  }
  .mt-2 {
    margin-top: calc(var(--spacing) * 2);
  }
  .mt-3 {
    margin-top: calc(var(--spacing) * 3);
  }
  .mr-1 {
    margin-right: var(--spacing);
  }
  .mr-auto {
    margin-right: auto;
  }
  .mb-2 {
    margin-bottom: calc(var(--spacing) * 2);
  }
  .mb-6 {
    margin-bottom: calc(var(--spacing) * 6);
  }
  .ml-2 {
    margin-left: calc(var(--spacing) * 2);
  }
  .ml-auto {
    margin-left: auto;
  }
  .block {
    display: block;
  }
  .flex {
    display: flex;
  }
  .grid {
    display: grid;
  }
  .hidden {
    display: none;
  }
  .inline {
    display: inline;
  }
  .inline-flex {
    display: inline-flex;
  }
  .size-2 {
    width: calc(var(--spacing) * 2);
    height: calc(var(--spacing) * 2);
  }
  .size-3\\.5 {
    width: calc(var(--spacing) * 3.5);
    height: calc(var(--spacing) * 3.5);
  }
  .size-4 {
    width: calc(var(--spacing) * 4);
    height: calc(var(--spacing) * 4);
  }
  .size-5 {
    width: calc(var(--spacing) * 5);
    height: calc(var(--spacing) * 5);
  }
  .size-6 {
    width: calc(var(--spacing) * 6);
    height: calc(var(--spacing) * 6);
  }
  .size-8 {
    width: calc(var(--spacing) * 8);
    height: calc(var(--spacing) * 8);
  }
  .size-9 {
    width: calc(var(--spacing) * 9);
    height: calc(var(--spacing) * 9);
  }
  .size-10 {
    width: calc(var(--spacing) * 10);
    height: calc(var(--spacing) * 10);
  }
  .h-6 {
    height: calc(var(--spacing) * 6);
  }
  .h-8 {
    height: calc(var(--spacing) * 8);
  }
  .h-9 {
    height: calc(var(--spacing) * 9);
  }
  .h-10 {
    height: calc(var(--spacing) * 10);
  }
  .h-11 {
    height: calc(var(--spacing) * 11);
  }
  .h-\\[min\\(670px\\,calc\\(100dvh-24px\\)\\)\\] {
    height: min(670px, calc(100dvh - 24px));
  }
  .max-h-48 {
    max-height: calc(var(--spacing) * 48);
  }
  .min-h-0 {
    min-height: 0px;
  }
  .w-\\[min\\(436px\\,calc\\(100vw-24px\\)\\)\\] {
    width: min(436px, calc(100vw - 24px));
  }
  .w-fit {
    width: fit-content;
  }
  .w-full {
    width: 100%;
  }
  .max-w-\\[90\\%\\] {
    max-width: 90%;
  }
  .max-w-\\[calc\\(100vw-24px\\)\\] {
    max-width: calc(100vw - 24px);
  }
  .min-w-0 {
    min-width: 0px;
  }
  .flex-1 {
    flex: 1;
  }
  .shrink-0 {
    flex-shrink: 0;
  }
  .cursor-pointer {
    cursor: pointer;
  }
  .flex-col {
    flex-direction: column;
  }
  .flex-wrap {
    flex-wrap: wrap;
  }
  .items-center {
    align-items: center;
  }
  .justify-center {
    justify-content: center;
  }
  .justify-end {
    justify-content: flex-end;
  }
  .gap-1 {
    gap: var(--spacing);
  }
  .gap-1\\.5 {
    gap: calc(var(--spacing) * 1.5);
  }
  .gap-2 {
    gap: calc(var(--spacing) * 2);
  }
  .gap-3 {
    gap: calc(var(--spacing) * 3);
  }
  :where(.space-y-3 > :not(:last-child)) {
    --tw-space-y-reverse: 0;
    margin-block-start: calc(calc(var(--spacing) * 3) * var(--tw-space-y-reverse));
    margin-block-end: calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-y-reverse)));
  }
  :where(.space-y-6 > :not(:last-child)) {
    --tw-space-y-reverse: 0;
    margin-block-start: calc(calc(var(--spacing) * 6) * var(--tw-space-y-reverse));
    margin-block-end: calc(calc(var(--spacing) * 6) * calc(1 - var(--tw-space-y-reverse)));
  }
  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .overflow-auto {
    overflow: auto;
  }
  .overflow-hidden {
    overflow: hidden;
  }
  .overscroll-contain {
    overscroll-behavior: contain;
  }
  .rounded-2xl {
    border-radius: var(--radius-2xl);
  }
  .rounded-full {
    border-radius: calc(infinity * 1px);
  }
  .rounded-lg {
    border-radius: var(--radius);
  }
  .rounded-md {
    border-radius: calc(var(--radius) - 0.125rem);
  }
  .rounded-xl {
    border-radius: calc(var(--radius) + 0.5rem);
  }
  .rounded-br-sm {
    border-bottom-right-radius: calc(var(--radius) - 0.375rem);
  }
  .border {
    border-style: var(--tw-border-style);
    border-width: 1px;
  }
  .border-b {
    border-bottom-style: var(--tw-border-style);
    border-bottom-width: 1px;
  }
  .border-l-2 {
    border-left-style: var(--tw-border-style);
    border-left-width: 2px;
  }
  .border-blue-500\\/25 {
    border-color: color-mix(in srgb, oklch(62.3% 0.214 259.815) 25%, transparent);
    @supports (color: color-mix(in lab, red, red)) {
      border-color: color-mix(in oklab, var(--color-blue-500) 25%, transparent);
    }
  }
  .bg-background {
    background-color: var(--background);
  }
  .bg-blue-500\\/5 {
    background-color: color-mix(in srgb, oklch(62.3% 0.214 259.815) 5%, transparent);
    @supports (color: color-mix(in lab, red, red)) {
      background-color: color-mix(in oklab, var(--color-blue-500) 5%, transparent);
    }
  }
  .bg-blue-500\\/10 {
    background-color: color-mix(in srgb, oklch(62.3% 0.214 259.815) 10%, transparent);
    @supports (color: color-mix(in lab, red, red)) {
      background-color: color-mix(in oklab, var(--color-blue-500) 10%, transparent);
    }
  }
  .bg-blue-600 {
    background-color: var(--color-blue-600);
  }
  .bg-emerald-500 {
    background-color: var(--color-emerald-500);
  }
  .bg-muted {
    background-color: var(--muted);
  }
  .bg-muted\\/50 {
    background-color: var(--muted);
    @supports (color: color-mix(in lab, red, red)) {
      background-color: color-mix(in oklab, var(--muted) 50%, transparent);
    }
  }
  .bg-primary {
    background-color: var(--primary);
  }
  .bg-red-600 {
    background-color: var(--color-red-600);
  }
  .bg-transparent {
    background-color: transparent;
  }
  .bg-gradient-to-r {
    --tw-gradient-position: to right in oklab;
    background-image: linear-gradient(var(--tw-gradient-stops));
  }
  .from-blue-500\\/10 {
    --tw-gradient-from: color-mix(in srgb, oklch(62.3% 0.214 259.815) 10%, transparent);
    @supports (color: color-mix(in lab, red, red)) {
      --tw-gradient-from: color-mix(in oklab, var(--color-blue-500) 10%, transparent);
    }
    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
  }
  .to-transparent {
    --tw-gradient-to: transparent;
    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
  }
  .p-1 {
    padding: var(--spacing);
  }
  .p-2 {
    padding: calc(var(--spacing) * 2);
  }
  .p-3 {
    padding: calc(var(--spacing) * 3);
  }
  .p-5 {
    padding: calc(var(--spacing) * 5);
  }
  .px-2 {
    padding-inline: calc(var(--spacing) * 2);
  }
  .px-3 {
    padding-inline: calc(var(--spacing) * 3);
  }
  .px-4 {
    padding-inline: calc(var(--spacing) * 4);
  }
  .px-5 {
    padding-inline: calc(var(--spacing) * 5);
  }
  .px-6 {
    padding-inline: calc(var(--spacing) * 6);
  }
  .py-1 {
    padding-block: var(--spacing);
  }
  .py-1\\.5 {
    padding-block: calc(var(--spacing) * 1.5);
  }
  .py-2 {
    padding-block: calc(var(--spacing) * 2);
  }
  .py-3 {
    padding-block: calc(var(--spacing) * 3);
  }
  .pt-5 {
    padding-top: calc(var(--spacing) * 5);
  }
  .text-center {
    text-align: center;
  }
  .text-left {
    text-align: left;
  }
  .text-base {
    font-size: var(--text-base);
    line-height: var(--tw-leading, var(--text-base--line-height));
  }
  .text-sm {
    font-size: var(--text-sm);
    line-height: var(--tw-leading, var(--text-sm--line-height));
  }
  .text-xl {
    font-size: var(--text-xl);
    line-height: var(--tw-leading, var(--text-xl--line-height));
  }
  .text-xs {
    font-size: var(--text-xs);
    line-height: var(--tw-leading, var(--text-xs--line-height));
  }
  .leading-5 {
    --tw-leading: calc(var(--spacing) * 5);
    line-height: calc(var(--spacing) * 5);
  }
  .leading-6 {
    --tw-leading: calc(var(--spacing) * 6);
    line-height: calc(var(--spacing) * 6);
  }
  .font-medium {
    --tw-font-weight: var(--font-weight-medium);
    font-weight: var(--font-weight-medium);
  }
  .font-semibold {
    --tw-font-weight: var(--font-weight-semibold);
    font-weight: var(--font-weight-semibold);
  }
  .\\[overflow-wrap\\:anywhere\\] {
    overflow-wrap: anywhere;
  }
  .whitespace-nowrap {
    white-space: nowrap;
  }
  .whitespace-pre-wrap {
    white-space: pre-wrap;
  }
  .text-blue-500 {
    color: var(--color-blue-500);
  }
  .text-blue-600 {
    color: var(--color-blue-600);
  }
  .text-blue-700 {
    color: var(--color-blue-700);
  }
  .text-emerald-600 {
    color: var(--color-emerald-600);
  }
  .text-foreground {
    color: var(--foreground);
  }
  .text-muted-foreground {
    color: var(--muted-foreground);
  }
  .text-primary {
    color: var(--primary);
  }
  .text-primary-foreground {
    color: var(--primary-foreground);
  }
  .text-red-600 {
    color: var(--color-red-600);
  }
  .text-red-700 {
    color: var(--color-red-700);
  }
  .text-white {
    color: var(--color-white);
  }
  .tabular-nums {
    --tw-numeric-spacing: tabular-nums;
    font-variant-numeric: var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,);
  }
  .underline {
    text-decoration-line: underline;
  }
  .underline-offset-4 {
    text-underline-offset: 4px;
  }
  .shadow-2xl {
    --tw-shadow: 0 25px 50px -12px var(--tw-shadow-color, rgb(0 0 0 / 0.25));
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }
  .shadow-lg {
    --tw-shadow: 0 10px 15px -3px var(--tw-shadow-color, rgb(0 0 0 / 0.1)), 0 4px 6px -4px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }
  .shadow-xl {
    --tw-shadow: 0 20px 25px -5px var(--tw-shadow-color, rgb(0 0 0 / 0.1)), 0 8px 10px -6px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }
  .shadow-xs {
    --tw-shadow: 0 1px 2px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.05));
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }
  .outline {
    outline-style: var(--tw-outline-style);
    outline-width: 1px;
  }
  .transition-all {
    transition-property: all;
    transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
    transition-duration: var(--tw-duration, var(--default-transition-duration));
  }
  .outline-none {
    --tw-outline-style: none;
    outline-style: none;
  }
  .focus-within\\:border-blue-500:focus-within {
    border-color: var(--color-blue-500);
  }
  @media (hover: hover) {
    .hover\\:bg-accent:hover {
      background-color: var(--accent);
    }
    .hover\\:bg-blue-500\\/15:hover {
      background-color: color-mix(in srgb, oklch(62.3% 0.214 259.815) 15%, transparent);
    }
    @supports (color: color-mix(in lab, red, red)) {
      .hover\\:bg-blue-500\\/15:hover {
        background-color: color-mix(in oklab, var(--color-blue-500) 15%, transparent);
      }
    }
    .hover\\:bg-blue-700:hover {
      background-color: var(--color-blue-700);
    }
    .hover\\:bg-muted:hover {
      background-color: var(--muted);
    }
    .hover\\:bg-primary\\/90:hover {
      background-color: var(--primary);
    }
    @supports (color: color-mix(in lab, red, red)) {
      .hover\\:bg-primary\\/90:hover {
        background-color: color-mix(in oklab, var(--primary) 90%, transparent);
      }
    }
    .hover\\:bg-red-700:hover {
      background-color: var(--color-red-700);
    }
    .hover\\:text-accent-foreground:hover {
      color: var(--accent-foreground);
    }
    .hover\\:underline:hover {
      text-decoration-line: underline;
    }
  }
  .focus-visible\\:border-ring:focus-visible {
    border-color: var(--ring);
  }
  .focus-visible\\:ring-\\[3px\\]:focus-visible {
    --tw-ring-shadow: var(--tw-ring-inset,) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }
  .focus-visible\\:ring-ring\\/50:focus-visible {
    --tw-ring-color: var(--ring);
    @supports (color: color-mix(in lab, red, red)) {
      --tw-ring-color: color-mix(in oklab, var(--ring) 50%, transparent);
    }
  }
  .disabled\\:pointer-events-none:disabled {
    pointer-events: none;
  }
  .disabled\\:opacity-50:disabled {
    opacity: 50%;
  }
  .has-\\[\\>svg\\]\\:px-1\\.5:has( > svg) {
    padding-inline: calc(var(--spacing) * 1.5);
  }
  .has-\\[\\>svg\\]\\:px-2\\.5:has( > svg) {
    padding-inline: calc(var(--spacing) * 2.5);
  }
  .has-\\[\\>svg\\]\\:px-3:has( > svg) {
    padding-inline: calc(var(--spacing) * 3);
  }
  .has-\\[\\>svg\\]\\:px-4:has( > svg) {
    padding-inline: calc(var(--spacing) * 4);
  }
  @media (width >= 40rem) {
    .sm\\:right-5 {
      right: calc(var(--spacing) * 5);
    }
    .sm\\:bottom-5 {
      bottom: calc(var(--spacing) * 5);
    }
    .sm\\:max-h-\\[calc\\(100dvh-40px\\)\\] {
      max-height: calc(100dvh - 40px);
    }
  }
  .dark\\:border-input:is(.dark *) {
    border-color: var(--input);
  }
  .dark\\:bg-input\\/30:is(.dark *) {
    background-color: var(--input);
    @supports (color: color-mix(in lab, red, red)) {
      background-color: color-mix(in oklab, var(--input) 30%, transparent);
    }
  }
  .dark\\:text-blue-300:is(.dark *) {
    color: var(--color-blue-300);
  }
  .dark\\:text-red-300:is(.dark *) {
    color: var(--color-red-300);
  }
  @media (hover: hover) {
    .dark\\:hover\\:bg-accent\\/50:is(.dark *):hover {
      background-color: var(--accent);
    }
    @supports (color: color-mix(in lab, red, red)) {
      .dark\\:hover\\:bg-accent\\/50:is(.dark *):hover {
        background-color: color-mix(in oklab, var(--accent) 50%, transparent);
      }
    }
    .dark\\:hover\\:bg-input\\/50:is(.dark *):hover {
      background-color: var(--input);
    }
    @supports (color: color-mix(in lab, red, red)) {
      .dark\\:hover\\:bg-input\\/50:is(.dark *):hover {
        background-color: color-mix(in oklab, var(--input) 50%, transparent);
      }
    }
  }
  @media (width < 40rem) {
    .max-sm\\:\\[\\&_\\.call-strip\\>div\\]\\:mx-0 .call-strip > div {
      margin-inline: 0px;
    }
    .max-sm\\:\\[\\&_\\.call-strip\\>div\\]\\:px-1 .call-strip > div {
      padding-inline: var(--spacing);
    }
    .max-sm\\:\\[\\&_\\.call-strip\\>div\\>div\\]\\:hidden .call-strip > div > div {
      display: none;
    }
    .max-sm\\:\\[\\&_\\.call-strip\\>span\\]\\:max-w-16 .call-strip > span {
      max-width: calc(var(--spacing) * 16);
    }
  }
  .\\[\\&_svg\\]\\:pointer-events-none svg {
    pointer-events: none;
  }
  .\\[\\&_svg\\]\\:shrink-0 svg {
    flex-shrink: 0;
  }
  .\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-3 svg:not([class*='size-']) {
    width: calc(var(--spacing) * 3);
    height: calc(var(--spacing) * 3);
  }
  .\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-4 svg:not([class*='size-']) {
    width: calc(var(--spacing) * 4);
    height: calc(var(--spacing) * 4);
  }
  .\\[\\&\\>\\*\\:not\\(\\.call-strip\\)\\]\\:hidden > :not(.call-strip) {
    display: none;
  }
  .\\[\\&\\>div\\]\\:flex-1 > div {
    flex: 1;
  }
}
@layer base {
  :host {
    display: contents;
    font-family: inherit;
    color: var(--foreground);
  }
  *, ::before, ::after {
    border-color: var(--border);
  }
  button:not(:disabled), summary {
    cursor: pointer;
  }
}
input::placeholder {
  color: var(--muted-foreground);
}
@property --tw-space-y-reverse {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-border-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}
@property --tw-gradient-position {
  syntax: "*";
  inherits: false;
}
@property --tw-gradient-from {
  syntax: "<color>";
  inherits: false;
  initial-value: #0000;
}
@property --tw-gradient-via {
  syntax: "<color>";
  inherits: false;
  initial-value: #0000;
}
@property --tw-gradient-to {
  syntax: "<color>";
  inherits: false;
  initial-value: #0000;
}
@property --tw-gradient-stops {
  syntax: "*";
  inherits: false;
}
@property --tw-gradient-via-stops {
  syntax: "*";
  inherits: false;
}
@property --tw-gradient-from-position {
  syntax: "<length-percentage>";
  inherits: false;
  initial-value: 0%;
}
@property --tw-gradient-via-position {
  syntax: "<length-percentage>";
  inherits: false;
  initial-value: 50%;
}
@property --tw-gradient-to-position {
  syntax: "<length-percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-leading {
  syntax: "*";
  inherits: false;
}
@property --tw-font-weight {
  syntax: "*";
  inherits: false;
}
@property --tw-ordinal {
  syntax: "*";
  inherits: false;
}
@property --tw-slashed-zero {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-figure {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-spacing {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-fraction {
  syntax: "*";
  inherits: false;
}
@property --tw-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-inset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-inset-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-inset-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-ring-color {
  syntax: "*";
  inherits: false;
}
@property --tw-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-inset-ring-color {
  syntax: "*";
  inherits: false;
}
@property --tw-inset-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-ring-inset {
  syntax: "*";
  inherits: false;
}
@property --tw-ring-offset-width {
  syntax: "<length>";
  inherits: false;
  initial-value: 0px;
}
@property --tw-ring-offset-color {
  syntax: "*";
  inherits: false;
  initial-value: #fff;
}
@property --tw-ring-offset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-outline-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}
@layer properties {
  @supports ((-webkit-hyphens: none) and (not (margin-trim: inline))) or ((-moz-orient: inline) and (not (color:rgb(from red r g b)))) {
    *, ::before, ::after, ::backdrop {
      --tw-space-y-reverse: 0;
      --tw-border-style: solid;
      --tw-gradient-position: initial;
      --tw-gradient-from: #0000;
      --tw-gradient-via: #0000;
      --tw-gradient-to: #0000;
      --tw-gradient-stops: initial;
      --tw-gradient-via-stops: initial;
      --tw-gradient-from-position: 0%;
      --tw-gradient-via-position: 50%;
      --tw-gradient-to-position: 100%;
      --tw-leading: initial;
      --tw-font-weight: initial;
      --tw-ordinal: initial;
      --tw-slashed-zero: initial;
      --tw-numeric-figure: initial;
      --tw-numeric-spacing: initial;
      --tw-numeric-fraction: initial;
      --tw-shadow: 0 0 #0000;
      --tw-shadow-color: initial;
      --tw-shadow-alpha: 100%;
      --tw-inset-shadow: 0 0 #0000;
      --tw-inset-shadow-color: initial;
      --tw-inset-shadow-alpha: 100%;
      --tw-ring-color: initial;
      --tw-ring-shadow: 0 0 #0000;
      --tw-inset-ring-color: initial;
      --tw-inset-ring-shadow: 0 0 #0000;
      --tw-ring-inset: initial;
      --tw-ring-offset-width: 0px;
      --tw-ring-offset-color: #fff;
      --tw-ring-offset-shadow: 0 0 #0000;
      --tw-outline-style: solid;
    }
  }
}
`}),oa(ut,{...e},e.apiUrl)]}),t)})}export{S0a as DocVoice};
