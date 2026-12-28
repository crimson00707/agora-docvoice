import{useEffect as po,useRef as mo,useState as Lo}from"react";import{createPortal as xo}from"react-dom";import{forwardRef as pt,createElement as mt}from"react";var da=(e)=>e?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();function sa(e,a,t=[]){if(a==null)throw Error("[lucide]: iconNode is required when icon name is used");return{name:da(e),size:24,node:a,...t.length>0?{aliases:t}:{}}}var fa=(e)=>{let a="",t=!1;for(let o of e){if(o==="-"||o==="_"||o<=" "){t=a.length>0;continue}if(a.length===0)a+=o.toLowerCase();else a+=t?o.toUpperCase():o;t=!1}return a};var ia=(e)=>{let a=fa(e);return a.charAt(0).toUpperCase()+a.slice(1)};import{forwardRef as ct,createElement as La}from"react";var Me=(...e)=>e.filter((a,t,o)=>Boolean(a)&&a.trim()!==""&&o.indexOf(a)===t).join(" ").trim();var ie={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function _e(e){return e!==null&&e!==void 0}function na(e,a={}){let t=a.attributeNames??{},o=(I)=>t[I]??I,l=e.size??e.width??ie.width,u=e.size??e.height??ie.height,d=e.aliases?.filter((I)=>typeof I==="string"&&I.trim()!=="").map((I)=>`lucide-${I}`)??[],p=[...e.name?[`lucide-${e.name}`]:[],...d],c=a.className?.split(" ").filter(Boolean)??[],r=a.includeDefaultClasses===!1?Me(...c):Me("lucide",...p,...c),h=a.absoluteStrokeWidth?Number(a.strokeWidth??ie["stroke-width"])*Number(e.size??e.width??ie.width)/Number(a.size??a.width??ie.width):a.strokeWidth??ie["stroke-width"];return["svg",{...Object.entries(ie).reduce((I,[b,U])=>(I[o(b)]=U,I),{}),..."color"in a&&a.color&&{[o("stroke")]:a.color},..."size"in a&&_e(a.size)&&{[o("width")]:a.size,[o("height")]:a.size},..."width"in a&&_e(a.width)&&{[o("width")]:a.width},..."height"in a&&_e(a.height)&&{[o("height")]:a.height},[o("stroke-width")]:h,...r&&{[o("class")]:r},[o("viewBox")]:`0 0 ${l} ${u}`,...a.hasA11yProp===!1?{[o("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},e.node.map((I)=>{let[b,U,C]=I,y=a.nonScalingStroke?{[o("vector-effect")]:"non-scaling-stroke",...U}:U;return C?[b,y,C]:[b,y]})]}function ca(e,a={}){return na(e,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var pa=(e)=>{for(let a in e)if(a.startsWith("aria-")||a==="role"||a==="title")return!0;return!1};import{createContext as ft,useContext as it,useMemo as To,createElement as qo}from"react";var nt=ft({});var ma=()=>it(nt);var xa=ct(({color:e,size:a,width:t,height:o,strokeWidth:l,absoluteStrokeWidth:u,nonScalingStroke:d,className:p="",children:c,iconNode:r=[],icon:h={node:r,aliases:[],size:24},...x},I)=>{let{size:b=24,strokeWidth:U=2,absoluteStrokeWidth:C=!1,nonScalingStroke:y=!1,color:P="currentColor",className:S=""}=ma()??{},D=Boolean(c)||pa(x),[H,k,R=[]]=ca(h,{color:e??P,width:t??a??b,height:o??a??b,strokeWidth:l??U,absoluteStrokeWidth:u??C,nonScalingStroke:d??y,className:Me(S,p),hasA11yProp:D,attributes:x});return La(H,{ref:I,...k},[...R.map(([T,f])=>La(T,f)),...Array.isArray(c)?c:[c]])});function M(e,a=[],t=[]){let o=typeof e==="string"?sa(e,a,t):e,l=pt(({className:u,...d},p)=>mt(xa,{ref:p,icon:o,className:u,...d}));if(o.name)l.displayName=ia(o.name);return l}var Ia={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};Ia.node;var se=M(Ia);var Ca={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};Ca.node;var ve=M(Ca);var ha={name:"audio-lines",size:24,node:[["path",{d:"M2 10v3",key:"1fnikh"}],["path",{d:"M6 6v11",key:"11sgs0"}],["path",{d:"M10 3v18",key:"yhl04a"}],["path",{d:"M14 8v7",key:"3a1oy3"}],["path",{d:"M18 5v13",key:"123xd1"}],["path",{d:"M22 10v3",key:"154ddg"}]]};ha.node;var Be=M(ha);var ga={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};ga.node;var ke=M(ga);var Sa={name:"corner-down-right",size:24,node:[["path",{d:"m15 10 5 5-5 5",key:"qqa56n"}],["path",{d:"M4 4v7a4 4 0 0 0 4 4h12",key:"z08zvw"}]]};Sa.node;var De=M(Sa);var ka={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};ka.node;var Re=M(ka);var wa={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};wa.node;var Fe=M(wa);var ba={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};ba.node;var Te=M(ba);var Pa={name:"mic-off",size:24,node:[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M15 9.34V5a3 3 0 0 0-5.68-1.33",key:"1gzdoj"}],["path",{d:"M16.95 16.95A7 7 0 0 1 5 12v-2",key:"cqa7eg"}],["path",{d:"M18.89 13.23A7 7 0 0 0 19 12v-2",key:"16hl24"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M9 9v3a3 3 0 0 0 5.12 2.12",key:"r2i35w"}]]};Pa.node;var qe=M(Pa);var ya={name:"mic",size:24,node:[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]]};ya.node;var we=M(ya);var Aa={name:"minimize-2",size:24,node:[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]]};Aa.node;var Ue=M(Aa);var Ma={name:"phone-off",size:24,node:[["path",{d:"M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272",key:"1wngk7"}],["path",{d:"M22 2 2 22",key:"y4kqgn"}],["path",{d:"M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473",key:"10hv5p"}]]};Ma.node;var be=M(Ma);var va={name:"phone",size:24,node:[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]]};va.node;var Oe=M(va);var Ba={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]};Ba.node;var He=M(Ba);var Da={name:"square",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]};Da.node;var Ge=M(Da);var Ra={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};Ra.node;var ze=M(Ra);import{useEffect as Ce,useRef as me,useState as N}from"react";function Fa(e){var a,t,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var l=e.length;for(a=0;a<l;a++)e[a]&&(t=Fa(e[a]))&&(o&&(o+=" "),o+=t)}else for(t in e)e[t]&&(o&&(o+=" "),o+=t);return o}function We(){for(var e,a,t=0,o="",l=arguments.length;t<l;t++)(e=arguments[t])&&(a=Fa(e))&&(o&&(o+=" "),o+=a);return o}var Ta=(e)=>typeof e==="boolean"?`${e}`:e===0?"0":e,qa=We,Ua=(e,a)=>(t)=>{var o;if((a===null||a===void 0?void 0:a.variants)==null)return qa(e,t===null||t===void 0?void 0:t.class,t===null||t===void 0?void 0:t.className);let{variants:l,defaultVariants:u}=a,d=Object.keys(l).map((r)=>{let h=t===null||t===void 0?void 0:t[r],x=u===null||u===void 0?void 0:u[r];if(h===null)return null;let I=Ta(h)||Ta(x);return l[r][I]}),p=t&&Object.entries(t).reduce((r,h)=>{let[x,I]=h;if(I===void 0)return r;return r[x]=I,r},{}),c=a===null||a===void 0?void 0:(o=a.compoundVariants)===null||o===void 0?void 0:o.reduce((r,h)=>{let{class:x,className:I,...b}=h;return Object.entries(b).every((U)=>{let[C,y]=U;return Array.isArray(y)?y.includes({...u,...p}[C]):{...u,...p}[C]===y})?[...r,x,I]:r},[]);return qa(e,d,c,t===null||t===void 0?void 0:t.class,t===null||t===void 0?void 0:t.className)};var Lt=(e,a)=>{let t=Array(e.length+a.length);for(let o=0;o<e.length;o++)t[o]=e[o];for(let o=0;o<a.length;o++)t[e.length+o]=a[o];return t},xt=(e,a)=>({classGroupId:e,validator:a}),Va=(e=new Map,a=null,t)=>({nextPart:e,validators:a,classGroupId:t});var Oa=[];var It=(e)=>{let a=ht(e),{conflictingClassGroups:t,conflictingClassGroupModifiers:o}=e;return{getClassGroupId:(d)=>{if(d.startsWith("[")&&d.endsWith("]"))return Ct(d);let p=d.split("-"),c=p[0]===""&&p.length>1?1:0;return Na(p,c,a)},getConflictingClassGroupIds:(d,p)=>{if(p){let c=o[d],r=t[d];if(c){if(r)return Lt(r,c);return c}return r||Oa}return t[d]||Oa}}},Na=(e,a,t)=>{if(e.length-a===0)return t.classGroupId;let l=e[a],u=t.nextPart.get(l);if(u){let r=Na(e,a+1,u);if(r)return r}let d=t.validators;if(d===null)return;let p=a===0?e.join("-"):e.slice(a).join("-"),c=d.length;for(let r=0;r<c;r++){let h=d[r];if(h.validator(p))return h.classGroupId}return},Ct=(e)=>e.slice(1,-1).indexOf(":")===-1?void 0:(()=>{let a=e.slice(1,-1),t=a.indexOf(":"),o=a.slice(0,t);return o?"arbitrary.."+o:void 0})(),ht=(e)=>{let{theme:a,classGroups:t}=e;return gt(t,a)},gt=(e,a)=>{let t=Va();for(let o in e){let l=e[o];Qe(l,t,o,a)}return t},Qe=(e,a,t,o)=>{let l=e.length;for(let u=0;u<l;u++){let d=e[u];St(d,a,t,o)}},St=(e,a,t,o)=>{if(typeof e==="string"){kt(e,a,t);return}if(typeof e==="function"){wt(e,a,t,o);return}bt(e,a,t,o)},kt=(e,a,t)=>{let o=e===""?a:Wa(a,e);o.classGroupId=t},wt=(e,a,t,o)=>{if(Pt(e)){Qe(e(o),a,t,o);return}if(a.validators===null)a.validators=[];a.validators.push(xt(t,e))},bt=(e,a,t,o)=>{let l=Object.entries(e),u=l.length;for(let d=0;d<u;d++){let[p,c]=l[d];Qe(c,Wa(a,p),t,o)}},Wa=(e,a)=>{let t=e,o=a.split("-"),l=o.length;for(let u=0;u<l;u++){let d=o[u],p=t.nextPart.get(d);if(!p)p=Va(),t.nextPart.set(d,p);t=p}return t},Pt=(e)=>("isThemeGetter"in e)&&e.isThemeGetter===!0,yt=(e)=>{if(e<1)return{get:()=>{return},set:()=>{}};let a=0,t=Object.create(null),o=Object.create(null),l=(u,d)=>{if(t[u]=d,a++,a>e)a=0,o=t,t=Object.create(null)};return{get(u){let d=t[u];if(d!==void 0)return d;if((d=o[u])!==void 0)return l(u,d),d},set(u,d){if(u in t)t[u]=d;else l(u,d)}}};var At=[],Ha=(e,a,t,o,l)=>({modifiers:e,hasImportantModifier:a,baseClassName:t,maybePostfixModifierPosition:o,isExternal:l}),Mt=(e)=>{let{prefix:a,experimentalParseClassName:t}=e,o=(l)=>{let u=[],d=0,p=0,c=0,r,h=l.length;for(let C=0;C<h;C++){let y=l[C];if(d===0&&p===0){if(y===":"){u.push(l.slice(c,C)),c=C+1;continue}if(y==="/"){r=C;continue}}if(y==="[")d++;else if(y==="]")d--;else if(y==="(")p++;else if(y===")")p--}let x=u.length===0?l:l.slice(c),I=x,b=!1;if(x.endsWith("!"))I=x.slice(0,-1),b=!0;else if(x.startsWith("!"))I=x.slice(1),b=!0;let U=r&&r>c?r-c:void 0;return Ha(u,b,I,U)};if(a){let l=a+":",u=o;o=(d)=>d.startsWith(l)?u(d.slice(l.length)):Ha(At,!1,d,void 0,!0)}if(t){let l=o;o=(u)=>t({className:u,parseClassName:l})}return o},vt=(e)=>{let a=new Map;return e.orderSensitiveModifiers.forEach((t,o)=>{a.set(t,1e6+o)}),(t)=>{let o=[],l=[];for(let u=0;u<t.length;u++){let d=t[u],p=d[0]==="[",c=a.has(d);if(p||c){if(l.length>0)l.sort(),o.push(...l),l=[];o.push(d)}else l.push(d)}if(l.length>0)l.sort(),o.push(...l);return o}},Bt=(e)=>({cache:yt(e.cacheSize),parseClassName:Mt(e),sortModifiers:vt(e),postfixLookupClassGroupIds:Dt(e),...It(e)}),Dt=(e)=>{let a=Object.create(null),t=e.postfixLookupClassGroups;if(t)for(let o=0;o<t.length;o++)a[t[o]]=!0;return a},Rt=/\s+/,Ft=(e,a)=>{let{parseClassName:t,getClassGroupId:o,getConflictingClassGroupIds:l,sortModifiers:u,postfixLookupClassGroupIds:d}=a,p=[],c=e.trim().split(Rt),r="";for(let h=c.length-1;h>=0;h-=1){let x=c[h],{isExternal:I,modifiers:b,hasImportantModifier:U,baseClassName:C,maybePostfixModifierPosition:y}=t(x);if(I){r=x+(r.length>0?" "+r:r);continue}let P=!!y,S;if(P){let T=C.substring(0,y);S=o(T);let f=S&&d[S]?o(C):void 0;if(f&&f!==S)S=f,P=!1}else S=o(C);if(!S){if(!P){r=x+(r.length>0?" "+r:r);continue}if(S=o(C),!S){r=x+(r.length>0?" "+r:r);continue}P=!1}let D=b.length===0?"":b.length===1?b[0]:u(b).join(":"),H=U?D+"!":D,k=H+S;if(p.indexOf(k)>-1)continue;p.push(k);let R=l(S,P);for(let T=0;T<R.length;++T){let f=R[T];p.push(H+f)}r=x+(r.length>0?" "+r:r)}return r},Tt=(...e)=>{let a=0,t,o,l="";while(a<e.length)if(t=e[a++]){if(o=Xa(t))l&&(l+=" "),l+=o}return l},Xa=(e)=>{if(typeof e==="string")return e;let a,t="";for(let o=0;o<e.length;o++)if(e[o]){if(a=Xa(e[o]))t&&(t+=" "),t+=a}return t},qt=(e,...a)=>{let t,o,l,u,d=(c)=>{let r=a.reduce((h,x)=>x(h),e());return t=Bt(r),o=t.cache.get,l=t.cache.set,u=p,p(c)},p=(c)=>{let r=o(c);if(r)return r;let h=Ft(c,t);return l(c,h),h};return u=d,(...c)=>u(Tt(...c))},Ut=[],V=(e)=>{let a=(t)=>t[e]||Ut;return a.isThemeGetter=!0,a.themeKey=e,a},Ka=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,Za=/^\((?:(\w[\w-]*):)?(.+)\)$/i,Ot=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,Ht=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,Gt=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,zt=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/,Et=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,Vt=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,ne=(e)=>Ot.test(e),g=(e)=>!!e&&!Number.isNaN(Number(e)),de=(e)=>!!e&&Number.isInteger(Number(e)),Je=(e)=>e.endsWith("%")&&g(e.slice(0,-1)),fe=(e)=>Ht.test(e),_a=()=>!0,Nt=(e)=>Gt.test(e)&&!zt.test(e),je=()=>!1,Wt=(e)=>Et.test(e),Xt=(e)=>Vt.test(e),Kt=(e)=>!i(e)&&!n(e),Zt=(e)=>e.startsWith("@container")&&(e[10]==="/"&&e[11]!==void 0||e[11]==="s"&&e[16]!==void 0&&e.startsWith("-size/",10)||e[11]==="n"&&e[18]!==void 0&&e.startsWith("-normal/",10)),_t=(e)=>ce(e,ja,je),i=(e)=>Ka.test(e),xe=(e)=>ce(e,Ya,Nt),Ga=(e)=>ce(e,to,g),Jt=(e)=>ce(e,et,_a),Qt=(e)=>ce(e,$a,je),za=(e)=>ce(e,Ja,je),jt=(e)=>ce(e,Qa,Xt),Xe=(e)=>ce(e,at,Wt),n=(e)=>Za.test(e),Ee=(e)=>Ie(e,Ya),Yt=(e)=>Ie(e,$a),Ea=(e)=>Ie(e,Ja),$t=(e)=>Ie(e,ja),eo=(e)=>Ie(e,Qa),Ke=(e)=>Ie(e,at,!0),ao=(e)=>Ie(e,et,!0),ce=(e,a,t)=>{let o=Ka.exec(e);if(o){if(o[1])return a(o[1]);return t(o[2])}return!1},Ie=(e,a,t=!1)=>{let o=Za.exec(e);if(o){if(o[1])return a(o[1]);return t}return!1},Ja=(e)=>e==="position"||e==="percentage",Qa=(e)=>e==="image"||e==="url",ja=(e)=>e==="length"||e==="size"||e==="bg-size",Ya=(e)=>e==="length",to=(e)=>e==="number",$a=(e)=>e==="family-name",et=(e)=>e==="number"||e==="weight",at=(e)=>e==="shadow";var oo=()=>{let e=V("color"),a=V("font"),t=V("text"),o=V("font-weight"),l=V("tracking"),u=V("leading"),d=V("breakpoint"),p=V("container"),c=V("spacing"),r=V("radius"),h=V("shadow"),x=V("inset-shadow"),I=V("text-shadow"),b=V("drop-shadow"),U=V("blur"),C=V("perspective"),y=V("aspect"),P=V("ease"),S=V("animate"),D=()=>["auto","avoid","all","avoid-page","page","left","right","column"],H=()=>["center","top","bottom","left","right","top-left","left-top","top-right","right-top","bottom-right","right-bottom","bottom-left","left-bottom"],k=()=>[...H(),n,i],R=()=>["auto","hidden","clip","visible","scroll"],T=()=>["auto","contain","none"],f=()=>[n,i,c],O=()=>[ne,"full","auto",...f()],F=()=>[de,"none","subgrid",n,i],q=()=>["auto",{span:["full",de,n,i]},de,n,i],J=()=>[de,"auto",n,i],z=()=>["auto","min","max","fr",n,i],oe=()=>["start","end","center","between","around","evenly","stretch","baseline","center-safe","end-safe"],w=()=>["start","end","center","stretch","center-safe","end-safe"],W=()=>["auto",...f()],K=()=>[ne,"auto","full","dvw","dvh","lvw","lvh","svw","svh","min","max","fit",...f()],j=()=>[p,ne,"screen","full","dvw","lvw","svw","min","max","fit",...f()],Y=()=>[ne,"screen","full","lh","dvh","lvh","svh","min","max","fit",...f()],m=()=>[e,n,i],he=()=>[...H(),Ea,za,{position:[n,i]}],ge=()=>["no-repeat",{repeat:["","x","y","space","round"]}],re=()=>["auto","cover","contain",$t,_t,{size:[n,i]}],ee=()=>[Je,Ee,xe],G=()=>["","none","full",r,n,i],E=()=>["",g,Ee,xe],ae=()=>["solid","dashed","dotted","double"],Pe=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],v=()=>[g,Je,Ea,za],ye=()=>["","none",U,n,i],Le=()=>["none",g,n,i],le=()=>["none",g,n,i],s=()=>[g,n,i],A=()=>[ne,"full",...f()];return{cacheSize:500,theme:{animate:["spin","ping","pulse","bounce"],aspect:["video"],blur:[fe],breakpoint:[fe],color:[_a],container:[fe],"drop-shadow":[fe],ease:["in","out","in-out"],font:[Kt],"font-weight":["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"],"inset-shadow":[fe],leading:["none","tight","snug","normal","relaxed","loose"],perspective:["dramatic","near","normal","midrange","distant","none"],radius:[fe],shadow:[fe],spacing:["px",g],text:[fe],"text-shadow":[fe],tracking:["tighter","tight","normal","wide","wider","widest"]},classGroups:{aspect:[{aspect:["auto","square",ne,i,n,y]}],container:["container"],"container-type":[{"@container":["","normal","size",n,i]}],"container-named":[Zt],columns:[{columns:[g,"auto",i,n,p]}],"break-after":[{"break-after":D()}],"break-before":[{"break-before":D()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],sr:["sr-only","not-sr-only"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:k()}],overflow:[{overflow:R()}],"overflow-x":[{"overflow-x":R()}],"overflow-y":[{"overflow-y":R()}],overscroll:[{overscroll:T()}],"overscroll-x":[{"overscroll-x":T()}],"overscroll-y":[{"overscroll-y":T()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:O()}],"inset-x":[{"inset-x":O()}],"inset-y":[{"inset-y":O()}],start:[{"inset-s":O(),start:O()}],end:[{"inset-e":O(),end:O()}],"inset-bs":[{"inset-bs":O()}],"inset-be":[{"inset-be":O()}],top:[{top:O()}],right:[{right:O()}],bottom:[{bottom:O()}],left:[{left:O()}],visibility:["visible","invisible","collapse"],z:[{z:[de,"auto",n,i]}],basis:[{basis:[ne,"full","auto",p,...f()]}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["nowrap","wrap","wrap-reverse"]}],flex:[{flex:[g,ne,"auto","initial","none",i]}],grow:[{grow:["",g,n,i]}],shrink:[{shrink:["",g,n,i]}],order:[{order:[de,"first","last","none",n,i]}],"grid-cols":[{"grid-cols":F()}],"col-start-end":[{col:q()}],"col-start":[{"col-start":J()}],"col-end":[{"col-end":J()}],"grid-rows":[{"grid-rows":F()}],"row-start-end":[{row:q()}],"row-start":[{"row-start":J()}],"row-end":[{"row-end":J()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":z()}],"auto-rows":[{"auto-rows":z()}],gap:[{gap:f()}],"gap-x":[{"gap-x":f()}],"gap-y":[{"gap-y":f()}],"justify-content":[{justify:[...oe(),"normal"]}],"justify-items":[{"justify-items":[...w(),"normal"]}],"justify-self":[{"justify-self":["auto",...w()]}],"align-content":[{content:["normal",...oe()]}],"align-items":[{items:[...w(),{baseline:["","last"]}]}],"align-self":[{self:["auto",...w(),{baseline:["","last"]}]}],"place-content":[{"place-content":oe()}],"place-items":[{"place-items":[...w(),"baseline"]}],"place-self":[{"place-self":["auto",...w()]}],p:[{p:f()}],px:[{px:f()}],py:[{py:f()}],ps:[{ps:f()}],pe:[{pe:f()}],pbs:[{pbs:f()}],pbe:[{pbe:f()}],pt:[{pt:f()}],pr:[{pr:f()}],pb:[{pb:f()}],pl:[{pl:f()}],m:[{m:W()}],mx:[{mx:W()}],my:[{my:W()}],ms:[{ms:W()}],me:[{me:W()}],mbs:[{mbs:W()}],mbe:[{mbe:W()}],mt:[{mt:W()}],mr:[{mr:W()}],mb:[{mb:W()}],ml:[{ml:W()}],"space-x":[{"space-x":f()}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":f()}],"space-y-reverse":["space-y-reverse"],size:[{size:K()}],"inline-size":[{inline:["auto",...j()]}],"min-inline-size":[{"min-inline":["auto",...j()]}],"max-inline-size":[{"max-inline":["none",...j()]}],"block-size":[{block:["auto",...Y()]}],"min-block-size":[{"min-block":["auto",...Y()]}],"max-block-size":[{"max-block":["none",...Y()]}],w:[{w:[p,"screen",...K()]}],"min-w":[{"min-w":[p,"screen","none",...K()]}],"max-w":[{"max-w":[p,"screen","none","prose",{screen:[d]},...K()]}],h:[{h:["screen","lh",...K()]}],"min-h":[{"min-h":["screen","lh","none",...K()]}],"max-h":[{"max-h":["screen","lh","none",...K()]}],"font-size":[{text:["base",t,Ee,xe]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:[o,ao,Jt]}],"font-stretch":[{"font-stretch":["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded",Je,i]}],"font-family":[{font:[Yt,Qt,a]}],"font-features":[{"font-features":[i]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:[l,n,i]}],"line-clamp":[{"line-clamp":[g,"none",n,Ga]}],leading:[{leading:["none",u,...f()]}],"list-image":[{"list-image":["none",n,i]}],"list-style-position":[{list:["inside","outside"]}],"list-style-type":[{list:["disc","decimal","none",n,i]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"placeholder-color":[{placeholder:m()}],"text-color":[{text:m()}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...ae(),"wavy"]}],"text-decoration-thickness":[{decoration:[g,"from-font","auto",n,xe]}],"text-decoration-color":[{decoration:m()}],"underline-offset":[{"underline-offset":[g,"auto",n,i]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:f()}],"tab-size":[{tab:[de,n,i]}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",n,i]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],wrap:[{wrap:["break-word","anywhere","normal"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",n,i]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:he()}],"bg-repeat":[{bg:ge()}],"bg-size":[{bg:re()}],"bg-image":[{bg:["none",{linear:[{to:["t","tr","r","br","b","bl","l","tl"]},de,n,i],radial:["",n,i],conic:["",de,n,i]},eo,jt]}],"bg-color":[{bg:m()}],"gradient-from-pos":[{from:ee()}],"gradient-via-pos":[{via:ee()}],"gradient-to-pos":[{to:ee()}],"gradient-from":[{from:m()}],"gradient-via":[{via:m()}],"gradient-to":[{to:m()}],rounded:[{rounded:G()}],"rounded-s":[{"rounded-s":G()}],"rounded-e":[{"rounded-e":G()}],"rounded-t":[{"rounded-t":G()}],"rounded-r":[{"rounded-r":G()}],"rounded-b":[{"rounded-b":G()}],"rounded-l":[{"rounded-l":G()}],"rounded-ss":[{"rounded-ss":G()}],"rounded-se":[{"rounded-se":G()}],"rounded-ee":[{"rounded-ee":G()}],"rounded-es":[{"rounded-es":G()}],"rounded-tl":[{"rounded-tl":G()}],"rounded-tr":[{"rounded-tr":G()}],"rounded-br":[{"rounded-br":G()}],"rounded-bl":[{"rounded-bl":G()}],"border-w":[{border:E()}],"border-w-x":[{"border-x":E()}],"border-w-y":[{"border-y":E()}],"border-w-s":[{"border-s":E()}],"border-w-e":[{"border-e":E()}],"border-w-bs":[{"border-bs":E()}],"border-w-be":[{"border-be":E()}],"border-w-t":[{"border-t":E()}],"border-w-r":[{"border-r":E()}],"border-w-b":[{"border-b":E()}],"border-w-l":[{"border-l":E()}],"divide-x":[{"divide-x":E()}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":E()}],"divide-y-reverse":["divide-y-reverse"],"border-style":[{border:[...ae(),"hidden","none"]}],"divide-style":[{divide:[...ae(),"hidden","none"]}],"border-color":[{border:m()}],"border-color-x":[{"border-x":m()}],"border-color-y":[{"border-y":m()}],"border-color-s":[{"border-s":m()}],"border-color-e":[{"border-e":m()}],"border-color-bs":[{"border-bs":m()}],"border-color-be":[{"border-be":m()}],"border-color-t":[{"border-t":m()}],"border-color-r":[{"border-r":m()}],"border-color-b":[{"border-b":m()}],"border-color-l":[{"border-l":m()}],"divide-color":[{divide:m()}],"outline-style":[{outline:[...ae(),"none","hidden"]}],"outline-offset":[{"outline-offset":[g,n,i]}],"outline-w":[{outline:["",g,Ee,xe]}],"outline-color":[{outline:m()}],shadow:[{shadow:["","inner","none",h,Ke,Xe]}],"shadow-color":[{shadow:m()}],"inset-shadow":[{"inset-shadow":["none",x,Ke,Xe]}],"inset-shadow-color":[{"inset-shadow":m()}],"ring-w":[{ring:E()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:m()}],"ring-offset-w":[{"ring-offset":[g,xe]}],"ring-offset-color":[{"ring-offset":m()}],"inset-ring-w":[{"inset-ring":E()}],"inset-ring-color":[{"inset-ring":m()}],"text-shadow":[{"text-shadow":["none",I,Ke,Xe]}],"text-shadow-color":[{"text-shadow":m()}],opacity:[{opacity:[g,n,i]}],"mix-blend":[{"mix-blend":[...Pe(),"plus-darker","plus-lighter"]}],"bg-blend":[{"bg-blend":Pe()}],"mask-clip":[{"mask-clip":["border","padding","content","fill","stroke","view"]},"mask-no-clip"],"mask-composite":[{mask:["add","subtract","intersect","exclude"]}],"mask-image-linear-pos":[{"mask-linear":[g]}],"mask-image-linear-from-pos":[{"mask-linear-from":v()}],"mask-image-linear-to-pos":[{"mask-linear-to":v()}],"mask-image-linear-from-color":[{"mask-linear-from":m()}],"mask-image-linear-to-color":[{"mask-linear-to":m()}],"mask-image-t-from-pos":[{"mask-t-from":v()}],"mask-image-t-to-pos":[{"mask-t-to":v()}],"mask-image-t-from-color":[{"mask-t-from":m()}],"mask-image-t-to-color":[{"mask-t-to":m()}],"mask-image-r-from-pos":[{"mask-r-from":v()}],"mask-image-r-to-pos":[{"mask-r-to":v()}],"mask-image-r-from-color":[{"mask-r-from":m()}],"mask-image-r-to-color":[{"mask-r-to":m()}],"mask-image-b-from-pos":[{"mask-b-from":v()}],"mask-image-b-to-pos":[{"mask-b-to":v()}],"mask-image-b-from-color":[{"mask-b-from":m()}],"mask-image-b-to-color":[{"mask-b-to":m()}],"mask-image-l-from-pos":[{"mask-l-from":v()}],"mask-image-l-to-pos":[{"mask-l-to":v()}],"mask-image-l-from-color":[{"mask-l-from":m()}],"mask-image-l-to-color":[{"mask-l-to":m()}],"mask-image-x-from-pos":[{"mask-x-from":v()}],"mask-image-x-to-pos":[{"mask-x-to":v()}],"mask-image-x-from-color":[{"mask-x-from":m()}],"mask-image-x-to-color":[{"mask-x-to":m()}],"mask-image-y-from-pos":[{"mask-y-from":v()}],"mask-image-y-to-pos":[{"mask-y-to":v()}],"mask-image-y-from-color":[{"mask-y-from":m()}],"mask-image-y-to-color":[{"mask-y-to":m()}],"mask-image-radial":[{"mask-radial":[n,i]}],"mask-image-radial-from-pos":[{"mask-radial-from":v()}],"mask-image-radial-to-pos":[{"mask-radial-to":v()}],"mask-image-radial-from-color":[{"mask-radial-from":m()}],"mask-image-radial-to-color":[{"mask-radial-to":m()}],"mask-image-radial-shape":[{"mask-radial":["circle","ellipse"]}],"mask-image-radial-size":[{"mask-radial":[{closest:["side","corner"],farthest:["side","corner"]}]}],"mask-image-radial-pos":[{"mask-radial-at":H()}],"mask-image-conic-pos":[{"mask-conic":[g]}],"mask-image-conic-from-pos":[{"mask-conic-from":v()}],"mask-image-conic-to-pos":[{"mask-conic-to":v()}],"mask-image-conic-from-color":[{"mask-conic-from":m()}],"mask-image-conic-to-color":[{"mask-conic-to":m()}],"mask-mode":[{mask:["alpha","luminance","match"]}],"mask-origin":[{"mask-origin":["border","padding","content","fill","stroke","view"]}],"mask-position":[{mask:he()}],"mask-repeat":[{mask:ge()}],"mask-size":[{mask:re()}],"mask-type":[{"mask-type":["alpha","luminance"]}],"mask-image":[{mask:["none",n,i]}],filter:[{filter:["","none",n,i]}],blur:[{blur:ye()}],brightness:[{brightness:[g,n,i]}],contrast:[{contrast:[g,n,i]}],"drop-shadow":[{"drop-shadow":["","none",b,Ke,Xe]}],"drop-shadow-color":[{"drop-shadow":m()}],grayscale:[{grayscale:["",g,n,i]}],"hue-rotate":[{"hue-rotate":[g,n,i]}],invert:[{invert:["",g,n,i]}],saturate:[{saturate:[g,n,i]}],sepia:[{sepia:["",g,n,i]}],"backdrop-filter":[{"backdrop-filter":["","none",n,i]}],"backdrop-blur":[{"backdrop-blur":ye()}],"backdrop-brightness":[{"backdrop-brightness":[g,n,i]}],"backdrop-contrast":[{"backdrop-contrast":[g,n,i]}],"backdrop-grayscale":[{"backdrop-grayscale":["",g,n,i]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[g,n,i]}],"backdrop-invert":[{"backdrop-invert":["",g,n,i]}],"backdrop-opacity":[{"backdrop-opacity":[g,n,i]}],"backdrop-saturate":[{"backdrop-saturate":[g,n,i]}],"backdrop-sepia":[{"backdrop-sepia":["",g,n,i]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":f()}],"border-spacing-x":[{"border-spacing-x":f()}],"border-spacing-y":[{"border-spacing-y":f()}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["","all","colors","opacity","shadow","transform","none",n,i]}],"transition-behavior":[{transition:["normal","discrete"]}],duration:[{duration:[g,"initial",n,i]}],ease:[{ease:["linear","initial",P,n,i]}],delay:[{delay:[g,n,i]}],animate:[{animate:["none",S,n,i]}],backface:[{backface:["hidden","visible"]}],perspective:[{perspective:[C,n,i]}],"perspective-origin":[{"perspective-origin":k()}],rotate:[{rotate:Le()}],"rotate-x":[{"rotate-x":Le()}],"rotate-y":[{"rotate-y":Le()}],"rotate-z":[{"rotate-z":Le()}],scale:[{scale:le()}],"scale-x":[{"scale-x":le()}],"scale-y":[{"scale-y":le()}],"scale-z":[{"scale-z":le()}],"scale-3d":["scale-3d"],skew:[{skew:s()}],"skew-x":[{"skew-x":s()}],"skew-y":[{"skew-y":s()}],transform:[{transform:[n,i,"","none","gpu","cpu"]}],"transform-origin":[{origin:k()}],"transform-style":[{transform:["3d","flat"]}],translate:[{translate:A()}],"translate-x":[{"translate-x":A()}],"translate-y":[{"translate-y":A()}],"translate-z":[{"translate-z":A()}],"translate-none":["translate-none"],zoom:[{zoom:[de,n,i]}],accent:[{accent:m()}],appearance:[{appearance:["none","auto"]}],"caret-color":[{caret:m()}],"color-scheme":[{scheme:["normal","dark","light","light-dark","only-dark","only-light"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",n,i]}],"field-sizing":[{"field-sizing":["fixed","content"]}],"pointer-events":[{"pointer-events":["auto","none"]}],resize:[{resize:["none","","y","x"]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scrollbar-thumb-color":[{"scrollbar-thumb":m()}],"scrollbar-track-color":[{"scrollbar-track":m()}],"scrollbar-gutter":[{"scrollbar-gutter":["auto","stable","both"]}],"scrollbar-w":[{scrollbar:["auto","thin","none"]}],"scroll-m":[{"scroll-m":f()}],"scroll-mx":[{"scroll-mx":f()}],"scroll-my":[{"scroll-my":f()}],"scroll-ms":[{"scroll-ms":f()}],"scroll-me":[{"scroll-me":f()}],"scroll-mbs":[{"scroll-mbs":f()}],"scroll-mbe":[{"scroll-mbe":f()}],"scroll-mt":[{"scroll-mt":f()}],"scroll-mr":[{"scroll-mr":f()}],"scroll-mb":[{"scroll-mb":f()}],"scroll-ml":[{"scroll-ml":f()}],"scroll-p":[{"scroll-p":f()}],"scroll-px":[{"scroll-px":f()}],"scroll-py":[{"scroll-py":f()}],"scroll-ps":[{"scroll-ps":f()}],"scroll-pe":[{"scroll-pe":f()}],"scroll-pbs":[{"scroll-pbs":f()}],"scroll-pbe":[{"scroll-pbe":f()}],"scroll-pt":[{"scroll-pt":f()}],"scroll-pr":[{"scroll-pr":f()}],"scroll-pb":[{"scroll-pb":f()}],"scroll-pl":[{"scroll-pl":f()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",n,i]}],fill:[{fill:["none",...m()]}],"stroke-w":[{stroke:[g,Ee,xe,Ga]}],stroke:[{stroke:["none",...m()]}],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{"container-named":["container-type"],overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","inset-bs","inset-be","start","end","top","right","bottom","left"],"inset-x":["start","end","right","left"],"inset-y":["inset-bs","inset-be","top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],p:["px","py","ps","pe","pbs","pbe","pt","pr","pb","pl"],px:["ps","pe","pr","pl"],py:["pbs","pbe","pt","pb"],m:["mx","my","ms","me","mbs","mbe","mt","mr","mb","ml"],mx:["ms","me","mr","ml"],my:["mbs","mbe","mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-x","border-w-y","border-w-s","border-w-e","border-w-bs","border-w-be","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-s","border-w-e","border-w-r","border-w-l"],"border-w-y":["border-w-bs","border-w-be","border-w-t","border-w-b"],"border-color":["border-color-x","border-color-y","border-color-s","border-color-e","border-color-bs","border-color-be","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-s","border-color-e","border-color-r","border-color-l"],"border-color-y":["border-color-bs","border-color-be","border-color-t","border-color-b"],translate:["translate-x","translate-y","translate-none"],"translate-none":["translate","translate-x","translate-y","translate-z"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mbs","scroll-mbe","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-ms","scroll-me","scroll-mr","scroll-ml"],"scroll-my":["scroll-mbs","scroll-mbe","scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pbs","scroll-pbe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-ps","scroll-pe","scroll-pr","scroll-pl"],"scroll-py":["scroll-pbs","scroll-pbe","scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]},postfixLookupClassGroups:["container-type"],orderSensitiveModifiers:["*","**","after","backdrop","before","details-content","file","first-letter","first-line","marker","placeholder","selection"]}};var tt=qt(oo);function ot(...e){return tt(We(e))}import{jsx as lo}from"react/jsx-runtime";var ro=Ua("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",outline:"border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",xs:"h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",sm:"h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",icon:"size-9","icon-xs":"size-6 rounded-md [&_svg:not([class*='size-'])]:size-3","icon-sm":"size-8","icon-lg":"size-10"}},defaultVariants:{variant:"default",size:"default"}});function te({className:e,variant:a="default",size:t="default",...o}){return lo("button",{"data-slot":"button","data-variant":a,"data-size":t,className:ot(ro({variant:a,size:t,className:e})),...o})}var Ye;function uo(e){return Ye??=new Promise((a,t)=>{let o=document.createElement("script");o.src=`${e}/rtc.js`,o.onload=()=>a(window.AgoraRTC),o.onerror=()=>{Ye=void 0,t(Error("RTC failed to load"))},document.head.append(o)}),Ye}var $e;function so(e){return $e??=new Promise((a,t)=>{let o=document.createElement("script");o.src=`${e}/captions.js`,o.onload=()=>a(window.docVoiceCaptions),o.onerror=()=>{$e=void 0,t(Error("Captions failed to load"))},document.head.append(o)}),$e}function rt(e,a,t,o,l,u={}){let d=u.apiUrl??"/docvoice",p=200,c="",r=!1,h,x,I=new AbortController,b,U,C,y=!1,P=0,S="Reconnecting… Please pause.",D=window.setTimeout(()=>void R("Connection timed out. Check your network and permissions."),60000),H=window.setTimeout(()=>void R("Call timed out. Please call again."),595000);async function k(F,q={id:c}){let J=await fetch(`${d}/voice/${F}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(q),keepalive:F==="stop",signal:AbortSignal.timeout(F==="start"?25000:8000)}),z=await J.json();if(!J.ok)throw new Ve(z.error||"Voice service unavailable. Please retry.");return z}async function R(F=""){if(r)return;if(r=!0,I.abort(),window.removeEventListener("pagehide",T),clearTimeout(b),clearTimeout(U),clearTimeout(H),clearTimeout(C),clearTimeout(D),x?.close(),h?.leave().catch(()=>{}),c){a("Ending call…");try{t((await k("stop")).events)}catch{F||="Mic off. Agent disconnect unconfirmed."}}o(F)}let T=()=>void R();window.addEventListener("pagehide",T);async function f(){try{let F=await k("events");if(r)return;if(P=0,F.recovering&&!y)y=!0,a(S),u.caption?.(S,"");t(F.events),b=window.setTimeout(f,p)}catch(F){if(r)return;if(!(F instanceof Ve)&&++P<=3){b=window.setTimeout(f,400*P);return}R(F instanceof Ve?F.message:"Disconnected.")}}async function O(){let F="Voice service unavailable.";try{a("Preparing call…");let q=await k("prepare",{session:e,locale:"en",page:u.pagePath??location.pathname});if(c=q.id,q.pollMs===1200)p=q.pollMs;if(r){await k("stop");return}let J=await uo(d);if(r)return;if(J.setLogLevel(3),a("Allow microphone access…"),F="Check microphone permissions and input device.",x=await J.createMicrophoneAudioTrack({microphoneId:u.deviceId||void 0,AEC:!0,ANS:!0,AGC:!1,encoderConfig:"speech_standard"}),r){x.close();return}F="RTC connection failed.",a("Joining RTC…");let z=J.createClient({mode:"rtc",codec:"vp8"});if(h=z,z.on("user-left",(w)=>{if(r||String(w.uid)!==String(q.agentUid))return;if(!q.temporary){R("Agent disconnected.");return}y=!0,a(S),u.caption?.(S,""),clearTimeout(C),C=window.setTimeout(()=>void R("Reconnect failed. Continue by typing."),30000)}),z.on("user-published",async(w,W)=>{if(r||W!=="audio"||String(w.uid)!==String(q.agentUid))return;try{if(await z.subscribe(w,"audio"),r)return;if(!w.audioTrack||!x)throw Error("no audio");if(w.audioTrack.play(),clearTimeout(C),y)u.caption?.("Reconnected. Repeat your last question.","");y=!1,clearTimeout(D);let K=x;l((j)=>K.setMuted(j)),clearTimeout(U),a("Live · Interrupt anytime")}catch{R("Cannot play audio.")}}),await z.join(q.appId,q.channel,q.token,q.uid),r){await z.leave();return}let oe=u.caption;if(oe)so(d).then(async(w)=>{if(!r)await w(z,q,(W,K,j)=>{if(!y&&!r)oe(W,K,j)},I.signal)}).catch(()=>{if(!r)oe("Live captions unavailable","")});if(await z.publish(x),r)return;if(a(q.temporary?"Connecting temporary callback…":"Connecting agent…"),F="Agent unavailable.",U=window.setTimeout(()=>void R("No agent audio received."),30000),await k("start"),!r)f()}catch(q){R(q instanceof Ve?q.message:F)}}return O(),T}class Ve extends Error{}import{useEffect as ea,useRef as aa,useState as Ze}from"react";import{jsx as pe,jsxs as Ne}from"react/jsx-runtime";function lt({deviceId:e,setDeviceId:a,testing:t,setTesting:o}){let[l,u]=Ze([]),[d,p]=Ze(""),[c,r]=Ze(""),[h,x]=Ze(!1),I=aa(null),b=aa(()=>{}),U=aa(null);ea(()=>{if(!h)return;let P=navigator.mediaDevices,S=!0,D=()=>void P?.enumerateDevices?.().then((H)=>{if(S)u(H.filter((k)=>k.kind==="audioinput"))}).catch(()=>{});return D(),P?.addEventListener?.("devicechange",D),()=>{S=!1,P?.removeEventListener?.("devicechange",D)}},[h]),ea(()=>()=>{I.current?.abort()},[]),ea(()=>()=>{if(d)URL.revokeObjectURL(d)},[d]);function C(){I.current?.abort(),I.current=null,p(""),o(!1),r("")}async function y(){C();let P=new AbortController;I.current=P;let{signal:S}=P;o(!0),r("Waiting for microphone permission…");let D,H=()=>D?.getTracks().forEach((k)=>{k.stop()});b.current=C;try{if(D=await navigator.mediaDevices.getUserMedia({audio:{deviceId:e?{exact:e}:void 0,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!1}}),S.aborted){H();return}let k=new MediaRecorder(D),R=[],T=()=>{if(k.state!=="inactive")k.stop();H()},f=window.setTimeout(T,8000);S.addEventListener("abort",()=>{clearTimeout(f),T()},{once:!0}),k.ondataavailable=(O)=>{if(O.data.size)R.push(O.data)},k.onstop=()=>{if(clearTimeout(f),H(),S.aborted)return;if(o(!1),!R.length){r("No audio detected. Check your input.");return}p(URL.createObjectURL(new Blob(R,{type:k.mimeType}))),r("Microphone off. Play your recording.")},k.onerror=()=>{C(),r("Recording failed.")},b.current=T,k.start(),r("Try saying “How do I generate a Token?”"),navigator.mediaDevices.enumerateDevices().then((O)=>{if(!S.aborted)u(O.filter((F)=>F.kind==="audioinput"))}).catch(()=>{})}catch{if(H(),S.aborted)return;C(),r("Check microphone permissions and device.")}}return Ne("details",{className:"mx-4 shrink-0 text-xs",onToggle:(P)=>{let S=P.currentTarget.open;if(x(S),!S)C()},children:[Ne("summary",{className:"cursor-pointer py-2 text-muted-foreground",children:["Audio settings · ","Nova-3 English"]}),Ne("div",{className:"grid max-h-48 gap-2 overflow-auto rounded-xl bg-muted p-3",children:[Ne("select",{"aria-label":"Microphone",className:"w-full min-w-0 rounded-md bg-background p-2",disabled:t,value:e,onChange:(P)=>{C(),a(P.target.value)},children:[pe("option",{value:"",children:"Default microphone"}),l.filter((P)=>P.deviceId&&P.deviceId!=="default").map((P,S)=>pe("option",{value:P.deviceId,children:P.label||`Mic ${S+1}`},P.deviceId))]}),Ne("div",{className:"flex items-center gap-3",children:[pe("button",{type:"button",className:"text-blue-600 dark:text-blue-300",onClick:()=>t?b.current():void y(),children:t?"Stop test":"Test for 8 s"}),pe("span",{children:"Local playback only"}),d&&pe("button",{type:"button",onClick:C,children:"Clear"})]}),c&&pe("p",{role:"status",children:c}),d&&pe("audio",{"aria-label":"Play recording",ref:U,controls:!0,src:d,className:"h-9 w-full",children:pe("track",{kind:"captions"})})]})]})}import{jsx as L,jsxs as B,Fragment as dt}from"react/jsx-runtime";function fo(e,a){let t=new URL(e);return t.pathname===a&&!!t.hash&&["docs.agora.io"].includes(t.hostname)}function io(e){let{hash:a}=new URL(e),t=decodeURIComponent(a.slice(1));history.replaceState(history.state,"",location.pathname+location.search+a),window.dispatchEvent(new HashChangeEvent("hashchange"));let o=0,l=window.setInterval(()=>{let u=document.getElementById(t);if((!u||o<4)&&++o<30)return;clearInterval(l);let d=new URLSearchParams(location.search).get("s-highlight");if(!u||location.hash!==a&&d!==t.split(".").at(-1))return;let p=u.offsetHeight?u:u.parentElement??u;p.scrollIntoView?.({block:"center",behavior:"instant"}),p.animate?.([{backgroundColor:"rgba(59,130,246,.24)",outline:"2px solid #60a5fa"},{backgroundColor:"transparent",outline:"2px solid transparent"}],{duration:2400})},80)}function no({text:e,active:a,log:t}){let[o,l]=N(0),u=me(0);return Ce(()=>{if(!a||!e)return;let d=e.length<=30||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,p=e.match(/[a-zA-Z_][\w.]*|-?\d+(?:\.\d+)?(?:\s*(?:ms|seconds|minutes|hours|days|%))?|\p{Script=Han}{1,4}|./gsu)??[],c=d?e.length:Math.max(u.current,e.match(/^.{1,38}?[。？！]/u)?.[0].length??0);if(u.current=c,l(c),c>=e.length)return;let r=0,h=p.map((I)=>r+=I.length).filter((I)=>I>c),x=window.setInterval(()=>{if(c=h.shift()??e.length,u.current=c,l(c),t.current)t.current.scrollTop=t.current.scrollHeight;if(c>=e.length)clearInterval(x)},Math.min(38,Math.max(10,850/h.length)));return()=>clearInterval(x)},[a,e,t]),L(dt,{children:a&&e.length>30?e.slice(0,o):e})}function co({mute:e,stop:a}){let[t,o]=N(!1),[l,u]=N(!1),[d,p]=N(!1),[c,r]=N(0);Ce(()=>{let x=Date.now(),I=window.setInterval(()=>r(Math.floor((Date.now()-x)/1000)),1000);return()=>clearInterval(I)},[]);let h=[Math.floor(c/60),c%60].map((x)=>String(x).padStart(2,"0")).join(":");return B("div",{className:"mx-4 flex items-center gap-2 rounded-2xl bg-muted px-3 py-3",children:[B("div",{className:"mr-auto flex items-center gap-2 font-medium tabular-nums",children:[L(Be,{className:t?"size-5 text-muted-foreground":"size-5 text-emerald-600"}),h]}),B(te,{variant:"outline",disabled:l,onClick:async()=>{u(!0);try{await e(!t),o(!t),p(!1)}catch{p(!0)}finally{u(!1)}},children:[t?L(qe,{}):L(we,{}),d?"Retry":t?"Unmute":"Mute"]}),B(te,{className:"bg-red-600 text-white hover:bg-red-700",onClick:a,children:[L(be,{}),"Hang up"]})]})}function ta(e){let t=Date.now(),o=e;try{let l=JSON.parse(sessionStorage.getItem("docvoice.en.session.v1")??"null");if(!o&&l?.expires>t&&typeof l.id==="string"&&/^[a-f0-9-]{36}$/i.test(l.id))o=l.id;o||=crypto.randomUUID(),sessionStorage.setItem("docvoice.en.session.v1",JSON.stringify({id:o,expires:t+900000}))}catch{}return o||crypto.randomUUID()}function ut({apiUrl:e="/docvoice",pagePath:a,pageTitle:t,citationHref:o,onLocate:l}={}){let u=e.replace(/\/+$/,""),d=a??window.location.pathname,p=(s)=>fo(s,d);function c(s){if(p(s)&&!l?.(s))io(s)}function r(s){let A=o?.(s);if(!A)return s;let X=new URL(A,location.href);return["http:","https:"].includes(X.protocol)?X.href:s}let[h,x]=N(!1),[I,b]=N(),U=me(""),[C,y]=N(!1),[P,S]=N(""),[D,H]=N([]),[k,R]=N(!1),[T,f]=N(""),[O,F]=N(""),[q,J]=N(!1),[z,oe]=N({state:"",text:""}),[w,W]=N(!1),[K,j]=N(""),[Y,m]=N(null),[he,ge]=N(""),re=me(null),ee=me(""),G=me(null),E=me(null),ae=me(null),Pe=me(null),v=D.at(-1);Ce(()=>{if(!v?.locate||!v.source||U.current===v.id||v.phase==="interrupted"||!p(v.source.url))return;if(U.current=v.id,c(v.source.url),w)x(!0)},[v,w]),Ce(()=>()=>G.current?.abort(),[]),Ce(()=>{if(C)ae.current?.focus()},[C]),Ce(()=>{if(C&&D.length&&E.current)E.current.scrollTop=E.current.scrollHeight},[D,C]),Ce(()=>()=>re.current?.(),[]);function ye(){if(re.current){re.current();return}if(G.current)return;if(ee.current=ta(ee.current),q)return;oe({state:"",text:""}),b(void 0),W(!0),re.current=rt(ee.current,j,(s)=>{if(s.length)H((A)=>{let X=[...A],Q=!1;for(let Z of s){let _=X.findIndex((Ae)=>Ae.id===Z.id);if(_<0)X.push(Z);else if(X[_].phase!==Z.phase||X[_].answer!==Z.answer||X[_].source?.url!==Z.source?.url)X[_]=Z;else continue;Q=!0}return Q?X:A})},(s)=>{re.current=null,x(!1),b(void 0),W(!1),m(null),j(s||"Call ended. Continue by typing."),ae.current?.focus()},(s)=>m(()=>s),{deviceId:O,apiUrl:u,pagePath:d,caption:(s,A,X)=>{if(oe({state:s,text:A}),X)b((Q)=>Q?.turn===X.turn&&Q.status===2?Q:X);else if(A)b((Q)=>Q?.status===0?{...Q,status:2}:Q);else if(/Reconnecting/.test(s))b(void 0)}})}function Le(){re.current?.(),J(!1),y(!1),x(!1),Pe.current?.focus()}async function le(s){let A=s.trim();if(!A||G.current||re.current&&!Y)return;j(""),ge("");let X=new AbortController;G.current=X,ee.current=ta(ee.current);let Q=crypto.randomUUID(),Z=(_)=>H((Ae)=>Ae.map((Se)=>Se.id===Q?{...Se,..._}:Se));H((_)=>[..._,{id:Q,question:A,answer:""}]),R(!0),f(""),ae.current?.focus();try{let _=await fetch(`${u}/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:A,locale:"en",page:d,session:ee.current}),signal:AbortSignal.any([X.signal,AbortSignal.timeout(65000)])});if(!_.ok||!_.body){Z({error:_.status===502?(await _.json().catch(()=>null))?.error||"Search failed. Please try again.":"Please try again shortly."});return}let Ae=_.body.pipeThrough(new TextDecoderStream).getReader(),Se="",ra="";while(!0){let la=await Ae.read();if(la.done)break;let ua=(Se+la.value).split(`
`);Se=ua.pop()??"";for(let st of ua){let ue=JSON.parse(st);if(ue.done){Z({suggestions:ue.suggestions});return}if(ue.error){Z({error:ue.error});return}if(ue.source)Z({source:ue.source,sources:ue.sources,locate:ue.locate});if(ue.delta)ra+=ue.delta,Z({answer:ra})}}Z({error:"Answer interrupted. Please retry."})}catch{if(X.signal.aborted)Z({error:"Stopped."});else Z({error:"Unable to connect to the docs assistant."})}finally{G.current=null,R(!1)}}return B(dt,{children:[B(te,{ref:Pe,"aria-expanded":C,hidden:C,className:"fixed right-5 bottom-5 z-40 h-11 rounded-full bg-blue-600 px-5 text-white shadow-lg hover:bg-blue-700",onClick:()=>{let s=window.getSelection(),A=s?.toString().trim()??"";ge(A&&A.length<=140&&s?.anchorNode?.parentElement?.closest("article,main")?A:""),S(t||document.querySelector("h1")?.textContent||document.title),y(!0)},children:[L(se,{}),"Ask AI"]}),C&&B("section",{"aria-label":"Docs assistant",onKeyDown:(s)=>{if(s.key==="Escape")Le()},className:h?"fixed bottom-5 right-3 z-50 flex max-w-[calc(100vw-24px)] max-sm:[&_.call-strip>div]:mx-0 max-sm:[&_.call-strip>div]:px-1 max-sm:[&_.call-strip>div>div]:hidden max-sm:[&_.call-strip>span]:max-w-16 items-center rounded-2xl border bg-background p-1 text-sm shadow-xl [&>*:not(.call-strip)]:hidden":"fixed right-3 bottom-3 z-50 flex h-[min(670px,calc(100dvh-24px))] w-[min(436px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border bg-background text-sm text-foreground shadow-2xl sm:right-5 sm:bottom-5 sm:max-h-[calc(100dvh-40px)]",children:[B("header",{className:"flex items-center gap-2 border-b bg-gradient-to-r from-blue-500/10 to-transparent px-4 py-3",children:[L(se,{className:"size-5 text-blue-500"}),L("strong",{className:"text-base",children:"Docs assistant"}),L("span",{className:"mr-auto text-xs text-muted-foreground",children:"Agora ConvoAI"}),L(te,{"aria-label":"New chat",title:"New chat",variant:"ghost",size:"icon",disabled:k||w,onClick:()=>{j(""),ge(""),H([]),ee.current=ta(crypto.randomUUID()),f(""),ae.current?.focus()},children:L(He,{})}),Y&&L(te,{variant:"ghost",size:"icon","aria-label":"Minimize call",onClick:()=>x(!0),children:L(Ue,{})}),L(te,{"aria-label":"Close docs assistant",variant:"ghost",size:"icon",onClick:Le,children:L(ze,{})})]}),B("div",{className:"flex items-center gap-2 bg-muted/50 px-5 py-3 text-xs text-muted-foreground",children:[L(ke,{className:"size-4 shrink-0"}),B("span",{className:"truncate",children:["Current page ·"," ",P]})]}),!w&&L(lt,{deviceId:O,setDeviceId:F,testing:q,setTesting:J}),he&&!w&&B("button",{type:"button",disabled:k,className:"mx-4 mt-3 truncate rounded-lg bg-blue-500/10 px-3 py-2 text-left text-blue-700 dark:text-blue-300",onClick:()=>le(`Explain this documentation excerpt: ${he}`),children:["Ask about ·"," ",he]}),B("div",{ref:E,role:"log",className:"min-h-0 flex-1 space-y-6 overflow-auto overscroll-contain p-5 leading-6 [overflow-wrap:anywhere]",children:[!D.length&&B("div",{className:"pt-5",children:[L("h2",{className:"mb-2 text-xl font-semibold",children:w?"Ask your question":"How can I help?"}),L("p",{className:"mb-6 text-muted-foreground",children:w?"Interrupt anytime or keep typing after the call.":"Ask about an API or select text before opening this panel."}),!w&&["How does Web RTC Token authentication work?","What is Cloud Recording?","How do I join a Web RTC channel?"].map((s)=>B("button",{type:"button",disabled:w,onClick:()=>le(s),className:"mb-2 flex w-full items-center gap-2 rounded-xl border p-3 text-left hover:bg-muted",children:[L(De,{className:"size-4 shrink-0 text-blue-500"}),s]},s))]}),D.map((s)=>B("div",{className:"space-y-3",children:[B("div",{className:"ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-blue-600 px-4 py-2 text-white",children:[s.phase&&L(we,{className:"mr-1 inline size-3.5","aria-label":"Voice question"}),s.question]}),s.phase&&B("div",{className:"flex flex-wrap items-center justify-end gap-2 text-xs text-muted-foreground",children:[s.original&&B("details",{children:[L("summary",{className:"cursor-pointer",children:"Corrected using context"}),"Transcript ·"," ",s.original]}),L("button",{type:"button",className:"text-blue-600 hover:underline dark:text-blue-300",disabled:k||!!T.trim(),onClick:()=>{f(s.question),ae.current?.focus()},children:w?"Correct by typing":"Edit question"})]}),L("div",{className:"whitespace-pre-wrap",children:s.phase&&w&&s===v&&I&&String(s.turnId)===String(I.turn)&&I.status!==1&&s.phase!=="interrupted"?I.text||"Listening…":s.answer?L(no,{text:s.answer,active:s===v&&!s.error&&!s.phase,log:E}):!s.error&&s.phase!=="interrupted"&&s.phase!=="failed"&&(s.source?"Preparing answer…":"Reading question…")}),s.phase==="interrupted"&&L("p",{className:"text-xs text-muted-foreground",children:"Interrupted"}),s.phase==="failed"&&L("p",{role:"alert",className:"text-red-700 dark:text-red-300",children:"Voice answer interrupted. Please ask again."}),(s.sources??(s.source?[s.source]:[])).map((A)=>B("div",{children:[B("a",{href:r(A.url),target:"_blank",rel:"noreferrer",className:"flex items-center gap-2 rounded-xl border p-3 text-sm hover:bg-muted",children:[L(ke,{className:"size-4 shrink-0 text-blue-500"}),B("span",{className:"min-w-0 flex-1",children:[A.title,L("span",{className:"block truncate text-xs text-muted-foreground",children:decodeURIComponent(new URL(A.url).hash.slice(1))})]}),L(Re,{className:"size-4 shrink-0"})]}),A.preview&&B("details",{className:"mt-1 text-xs text-muted-foreground",children:[L("summary",{className:"cursor-pointer py-1",children:"Preview source"}),L("p",{className:"border-l-2 px-3 leading-5",children:A.preview})]})]},A.url)),s.source&&p(s.source.url)&&B("button",{type:"button",className:"inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline",onClick:()=>{if(s.source)c(s.source.url);if(w)x(!0)},children:[L(Fe,{className:"size-3.5"}),"Show on page"]}),s===v&&!k&&!s.error&&s.phase!=="interrupted"&&s.phase!=="pending"&&!!s.suggestions?.length&&L("div",{className:"flex flex-wrap gap-2",children:s.suggestions.map((A)=>L("button",{type:"button",className:"rounded-full border border-blue-500/25 bg-blue-500/5 px-3 py-1.5 text-xs text-blue-700 hover:bg-blue-500/15 dark:text-blue-300",onClick:()=>le(A),children:A},A))}),s.error&&B("p",{role:"alert",className:"text-red-700 dark:text-red-300",children:[s.error," ",L("button",{type:"button",className:"underline",disabled:k||w,onClick:()=>le(s.question),children:"Retry"})]})]},s.id))]}),w&&z.state&&B("div",{className:"mx-4 mb-2 rounded-xl bg-blue-500/10 px-3 py-2","data-testid":"live-caption",children:[B("p",{className:"text-xs font-medium text-blue-700 dark:text-blue-300",children:[z.state," · ","Nova-3"]}),z.text&&L("p",{className:"mt-1 text-sm leading-5 [overflow-wrap:anywhere]",children:z.text.slice(-100)})]}),K&&!(Y&&z.state)&&L("p",{role:"status",className:"mx-5 mb-2 text-xs",children:K}),Y&&B("div",{className:"call-strip flex items-center gap-1 [&>div]:flex-1",children:[h&&B("span",{className:"ml-2 flex items-center gap-1 text-xs",children:[L("span",{className:"size-2 rounded-full bg-emerald-500"}),z.state||K]}),L(co,{mute:Y,stop:ye}),h&&L(te,{variant:"ghost",size:"icon","aria-label":"Expand call",onClick:()=>x(!1),children:L(Te,{})})]}),B("form",{className:"mx-4 mt-2 flex items-center gap-2 rounded-xl border p-2 focus-within:border-blue-500",onSubmit:(s)=>{s.preventDefault(),le(T)},children:[B(te,{type:"button",variant:"ghost",hidden:!!Y,disabled:k||q,onClick:ye,className:w?"text-red-600":"text-blue-600",children:[w?L(be,{}):L(Oe,{}),w?"Hang up":"Voice call"]}),L("input",{disabled:w&&!Y,ref:ae,className:"min-w-0 flex-1 bg-transparent px-2 outline-none","aria-label":"Question",placeholder:D.length?"Ask a follow-up…":"Ask a question…",maxLength:500,value:T,onChange:(s)=>f(s.target.value)}),k?L(te,{type:"button",size:"icon",variant:"outline","aria-label":"Stop answer",onClick:()=>G.current?.abort(),children:L(Ge,{})}):L(te,{type:"submit",size:"icon","aria-label":"Send",disabled:k||w&&!Y||!T.trim(),className:"rounded-lg bg-blue-600 text-white hover:bg-blue-700",children:L(ve,{})})]}),L("p",{className:"p-3 text-center text-xs text-muted-foreground",children:"Public questions only. Search uses Agora MCP. Calls use Agora and speech providers. Temporary callbacks use localhost.run until hangup."})]})]})}import{jsx as oa,jsxs as Co,Fragment as Io}from"react/jsx-runtime";function S0a(e){let a=mo(null),[t,o]=Lo();return po(()=>{let l=a.current;o(l.shadowRoot??l.attachShadow({mode:"open"}))},[]),oa("div",{ref:a,"data-docvoice":"en",children:t&&xo(Co(Io,{children:[oa("style",{nonce:e.nonce,children:`:host {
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
