/*!
 * © Peculiar Ventures https://peculiarventures.com/ - MIT License
 */
import{h as e,H as n}from"./p-BLL8P1sy.js";import{i as a,E as l}from"./p-DITgQdMj.js";import{L as t}from"./p-o8QPFo_l.js";import{T as r,B as s}from"./p-CFZahja8.js";import{A as o,D as u}from"./p-CmYRQqAA.js";
/**
 * @license
 * Copyright (c) Peculiar Ventures, LLC.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function i(e){return{getAuthKeyIdParentLink:n=>e.authKeyIdParentLink?.replace("{{authKeyId}}",n),getAuthKeyIdSiblingsLink:n=>e.authKeyIdSiblingsLink?.replace("{{authKeyId}}",n),getSubjectKeyIdChildrenLink:n=>e.subjectKeyIdChildrenLink?.replace("{{subjectKeyId}}",n),getSubjectKeyIdSiblingsLink:n=>e.subjectKeyIdSiblingsLink?.replace("{{subjectKeyId}}",n),getIssuerDnLink:()=>e.issuerDnLink}}
/**
 * @license
 * Copyright (c) Peculiar Ventures, LLC.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
/**
 * @license
 * Copyright (c) Peculiar Ventures, LLC.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
const c=(n,a)=>e("tr",null,e("td",{colSpan:2},e("table",null,a))),d=n=>{const{value:a}=n;return a?[e("tr",{class:"title"},e("td",{colSpan:2},e(r,{variant:"s1",color:"black"},a))),e("tr",null,e("td",{colSpan:2,class:"divider"},e("span",null)))]:null},m=n=>{const{name:a,value:l,monospace:s,collapse:u,href:i,extraValue:c}=n;if(!a)return null;if(null==l)return null;let d;d=u?e("span",{class:"text_hider"},e("span",{class:"text_hider_content"},l),e("details",{class:"text_hider_toggle"},e("summary",{class:"button m_no_padding","aria-label":"Show full value"},e(o,{color:"secondary"})))):l;const m=!!l.toString();return e("tr",null,e("td",{colSpan:m?1:2},e(r,{variant:"b2",color:"gray-9"},a)),m&&e("td",{class:{monospace:Boolean(s)}},function(e){return 0===e.indexOf("http")}(l.toString())||i?e(t,{variant:"b2",href:i||l.toString()},l):e(r,{variant:"b2",color:"black"},d,c)))},p=n=>{const{serialNumber:l,version:t,validity:r,notBefore:s,notAfter:o,lastUpdate:u,nextUpdate:i,type:c}=n;return[e(d,{value:"Basic Information"}),e(m,{name:"Type",value:c}),e(m,{name:"Serial Number",value:l,monospace:!0}),e(m,{name:"Version",value:t}),e(m,{name:"Validity",value:r}),e(m,{name:"Issued",value:s?a(s):void 0}),e(m,{name:"Expired",value:o?a(o):void 0}),e(m,{name:"Last Update",value:u?a(u):void 0}),e(m,{name:"Next Update",value:i?a(i):void 0})]},v=n=>[e(m,{name:"Algorithm",value:l(n.algorithm)}),e(m,{name:"Named Curve",value:n.namedCurve?l(n.namedCurve):void 0}),e(m,{name:"Exponent",value:n.exponent}),e(m,{name:"Modulus",value:n.modulusBits}),e(m,{name:"Value",value:n.value,monospace:!0,collapse:!0})],f=({publicKey:n})=>n?[e(d,{value:"Public Key Info"}),v(n),n.parts?.map(n=>e(c,null,v(n)))]:null,h=({title:n,name:a,href:r})=>[e(d,{value:r?e(t,{href:r},n):n}),a.map(n=>e(m,{name:l(n.type,!0),value:n.value}))],b=n=>[e(m,{name:"Algorithm",value:l(n.algorithm)}),n.mtcProofError&&e(m,{name:"MTC Proof Error",value:n.mtcProofError}),!n.mtcProof&&e(m,{name:"Value",value:n.value||"(none)",monospace:!0,collapse:!0})],y=({signature:n})=>{if(!n)return null;const a=n.mtcProof;return[e(d,{value:"Signature"}),b(n),a&&[e(m,{name:"Start",value:a.start}),e(m,{name:"End",value:a.end}),e(m,{name:"Subtree Size",value:a.subtreeSize}),e(m,{name:"Landmark Relative",value:a.isLandmarkRelative?"YES":"NO"}),a.inclusionProof.length>0&&e(m,{name:"Inclusion Proof",value:a.inclusionProof.join("\n"),monospace:!0,collapse:!0}),a.signatures.map(n=>e(c,null,e(m,{name:"Cosigner ID",value:n.cosignerId}),e(m,{name:"Signature",value:n.signature,monospace:!0,collapse:!0})))],n.parts?.map(n=>e(c,null,b(n)))]},g=n=>{const{thumbprints:a}=n;if(!a)return null;const l=Object.keys(a);return l.length?[e(d,{value:"Fingerprints"}),l.map(n=>e(m,{name:n,value:a[n],monospace:!0}))]:null},S=n=>{const{certificate:a}=n;return[e(d,{value:"Miscellaneous"}),e("tr",null,e("td",null,e(s,{startIcon:e(u,null),onClick:()=>a.download("pem")},"Download PEM"))),e("tr",null,e("td",null,e(s,{startIcon:e(u,null),onClick:()=>a.download("der")},"Download DER")))]};function I(n,a,l){return e(m,{name:n,value:a,monospace:!0,extraValue:l.map(([n,a])=>a&&e("span",null," [",e(t,{href:a},n),"]"))})}function j(n,a){return n.title&&!n.value?.toString()?[e(m,{name:l(n.title),value:""}),e(c,null,n.children?.map(e=>j(e,a)))]:n.children?.length?e(c,null,n.title&&e("tr",null,e("td",{colSpan:2},e(r,{variant:"b2",color:"gray-9"},l(n.title)))),n.children.map(e=>j(e,a))):function(n,a){const t=l(n.title??"",!0),r=
/**
 * @license
 * Copyright (c) Peculiar Ventures, LLC.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function(e){if(!e._type||null==e.value)return;const n=String(e.value);switch(e._type){case"dNSName":return`https://search.censys.io/search?resource=hosts&q=dns.names%3A${n}`;case"iPAddress":return`https://search.censys.io/search?resource=hosts&q=ip%3A${n}`;case"lei":return`https://search.gleif.org/#/record/${n}`;default:return}}(n),s=null!=n.value?l(String(n.value)):"";return null!=n.value&&"authorityKeyId"===n._type?I(t,s,[["parents",a.getAuthKeyIdParentLink?.(s)],["siblings",a.getAuthKeyIdSiblingsLink?.(s)]]):null!=n.value&&"subjectKeyId"===n._type?I(t,s,[["children",a.getSubjectKeyIdChildrenLink?.(s)],["siblings",a.getSubjectKeyIdSiblingsLink?.(s)]]):e(m,{name:t,value:"boolean"==typeof n.value?n.value?"YES":"NO":s,href:r})}(n,a)}
/**
 * @license
 * Copyright (c) Peculiar Ventures, LLC.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */const E=n=>{const{extensions:a,title:t="Extensions",...s}=n;return a?.length?[e(d,{value:t}),a.map(n=>[e("tr",null,e("td",{colSpan:2},e(r,{variant:"s2",color:"gray-9"},l(n.oid)))),e(m,{name:"Critical",value:n.critical?"YES":"NO"}),n.children.map(e=>j(e,s)),e("tr",null,e("td",{colSpan:2,class:"divider"},e("span",null)))])]:null},x=new WeakMap;function K(e,n){return async function(e,n){const a=(x.get(e)??0)+1,l=()=>x.get(e)===a;x.set(e,a),n.onStart?.();try{const e=await n.run();l()&&void 0!==e&&n.onSuccess(e)}catch(e){l()&&n.onError(e)}}(e,{onStart:()=>{e.certificateDecodeError=void 0},run:n,onSuccess:n=>{e.certificateDecoded=n},onError:n=>{e.certificateDecodeError=n,console.error("Error certificate parse:",n)}})}function k(e,n){return e instanceof n?e:"string"==typeof e?new n(e):void 0}
/**
 * @license
 * Copyright (c) Peculiar Ventures, LLC.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function w({viewer:a,subject:l,body:t}){return a.certificateDecodeError?e("div",{class:"status_wrapper"},e(r,null,"There was an error decoding this ",l,".")):a.certificateDecoded?e(n,null,e("table",null,t(a.certificateDecoded))):e("div",{class:"status_wrapper"},e(r,null,"There is no ",l," available."))}export{p as B,S as M,h as N,f as P,d as R,y as S,g as T,E as a,i as b,m as c,K as d,c as e,j as f,w as r,k as t}