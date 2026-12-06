var hi=Object.defineProperty;var rn=Object.getOwnPropertyDescriptor;var P=(e,i)=>{for(var t in i)hi(e,t,{get:i[t],enumerable:!0})};var g=(e,i,t,r)=>{for(var n=r>1?void 0:r?rn(i,t):i,a=e.length-1,o;a>=0;a--)(o=e[a])&&(n=(r?o(i,t,n):o(n))||n);return r&&n&&hi(i,t,n),n};var Ne=globalThis,Me=Ne.ShadowRoot&&(Ne.ShadyCSS===void 0||Ne.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,kt=Symbol(),pi=new WeakMap,ke=class{constructor(i,t,r){if(this._$cssResult$=!0,r!==kt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(Me&&i===void 0){let r=t!==void 0&&t.length===1;r&&(i=pi.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),r&&pi.set(t,i))}return i}toString(){return this.cssText}},mi=e=>new ke(typeof e=="string"?e:e+"",void 0,kt),$=(e,...i)=>{let t=e.length===1?e[0]:i.reduce((r,n,a)=>r+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[a+1],e[0]);return new ke(t,e,kt)},gi=(e,i)=>{if(Me)e.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let r=document.createElement("style"),n=Ne.litNonce;n!==void 0&&r.setAttribute("nonce",n),r.textContent=t.cssText,e.appendChild(r)}},Tt=Me?e=>e:e=>e instanceof CSSStyleSheet?(i=>{let t="";for(let r of i.cssRules)t+=r.cssText;return mi(t)})(e):e;var{is:nn,defineProperty:an,getOwnPropertyDescriptor:on,getOwnPropertyNames:sn,getOwnPropertySymbols:ln,getPrototypeOf:cn}=Object,W=globalThis,fi=W.trustedTypes,dn=fi?fi.emptyScript:"",un=W.reactiveElementPolyfillSupport,Te=(e,i)=>e,Ee={toAttribute(e,i){switch(i){case Boolean:e=e?dn:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,i){let t=e;switch(i){case Boolean:t=e!==null;break;case Number:t=e===null?null:Number(e);break;case Object:case Array:try{t=JSON.parse(e)}catch{t=null}}return t}},Pe=(e,i)=>!nn(e,i),_i={attribute:!0,type:String,converter:Ee,reflect:!1,useDefault:!1,hasChanged:Pe};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),W.litPropertyMetadata??(W.litPropertyMetadata=new WeakMap);var F=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??(this.l=[])).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=_i){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let r=Symbol(),n=this.getPropertyDescriptor(i,r,t);n!==void 0&&an(this.prototype,i,n)}}static getPropertyDescriptor(i,t,r){let{get:n,set:a}=on(this.prototype,i)??{get(){return this[t]},set(o){this[t]=o}};return{get:n,set(o){let l=n?.call(this);a?.call(this,o),this.requestUpdate(i,l,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??_i}static _$Ei(){if(this.hasOwnProperty(Te("elementProperties")))return;let i=cn(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(Te("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Te("properties"))){let t=this.properties,r=[...sn(t),...ln(t)];for(let n of r)this.createProperty(n,t[n])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[r,n]of t)this.elementProperties.set(r,n)}this._$Eh=new Map;for(let[t,r]of this.elementProperties){let n=this._$Eu(t,r);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let r=new Set(i.flat(1/0).reverse());for(let n of r)t.unshift(Tt(n))}else i!==void 0&&t.push(Tt(i));return t}static _$Eu(i,t){let r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??(this._$EO=new Set)).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let r of t.keys())this.hasOwnProperty(r)&&(i.set(r,this[r]),delete this[r]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return gi(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,r){this._$AK(i,r)}_$ET(i,t){let r=this.constructor.elementProperties.get(i),n=this.constructor._$Eu(i,r);if(n!==void 0&&r.reflect===!0){let a=(r.converter?.toAttribute!==void 0?r.converter:Ee).toAttribute(t,r.type);this._$Em=i,a==null?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(i,t){let r=this.constructor,n=r._$Eh.get(i);if(n!==void 0&&this._$Em!==n){let a=r.getPropertyOptions(n),o=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Ee;this._$Em=n;let l=o.fromAttribute(t,a.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(i,t,r,n=!1,a){if(i!==void 0){let o=this.constructor;if(n===!1&&(a=this[i]),r??(r=o.getPropertyOptions(i)),!((r.hasChanged??Pe)(a,t)||r.useDefault&&r.reflect&&a===this._$Ej?.get(i)&&!this.hasAttribute(o._$Eu(i,r))))return;this.C(i,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:r,reflect:n,wrapped:a},o){r&&!(this._$Ej??(this._$Ej=new Map)).has(i)&&(this._$Ej.set(i,o??t??this[i]),a!==!0||o!==void 0)||(this._$AL.has(i)||(this.hasUpdated||r||(t=void 0),this._$AL.set(i,t)),n===!0&&this._$Em!==i&&(this._$Eq??(this._$Eq=new Set)).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[n,a]of this._$Ep)this[n]=a;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[n,a]of r){let{wrapped:o}=a,l=this[n];o!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,a,l)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw i=!1,this._$EM(),r}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(i){}firstUpdated(i){}};F.elementStyles=[],F.shadowRootOptions={mode:"open"},F[Te("elementProperties")]=new Map,F[Te("finalized")]=new Map,un?.({ReactiveElement:F}),(W.reactiveElementVersions??(W.reactiveElementVersions=[])).push("2.1.2");var Ae=globalThis,vi=e=>e,Fe=Ae.trustedTypes,yi=Fe?Fe.createPolicy("lit-html",{createHTML:e=>e}):void 0,St="$lit$",O=`lit$${Math.random().toFixed(9).slice(2)}$`,At="?"+O,hn=`<${At}>`,de=document,$e=()=>de.createComment(""),De=e=>e===null||typeof e!="object"&&typeof e!="function",$t=Array.isArray,Ei=e=>$t(e)||typeof e?.[Symbol.iterator]=="function",Et=`[ 	
\f\r]`,Se=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,bi=/-->/g,wi=/>/g,le=RegExp(`>|${Et}(?:([^\\s"'>=/]+)(${Et}*=${Et}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),xi=/'/g,ki=/"/g,Si=/^(?:script|style|textarea|title)$/i,Dt=e=>(i,...t)=>({_$litType$:e,strings:i,values:t}),u=Dt(1),Ai=Dt(2),cs=Dt(3),U=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),Ti=new WeakMap,ce=de.createTreeWalker(de,129);function $i(e,i){if(!$t(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return yi!==void 0?yi.createHTML(i):i}var Di=(e,i)=>{let t=e.length-1,r=[],n,a=i===2?"<svg>":i===3?"<math>":"",o=Se;for(let l=0;l<t;l++){let s=e[l],d,h,p=-1,_=0;for(;_<s.length&&(o.lastIndex=_,h=o.exec(s),h!==null);)_=o.lastIndex,o===Se?h[1]==="!--"?o=bi:h[1]!==void 0?o=wi:h[2]!==void 0?(Si.test(h[2])&&(n=RegExp("</"+h[2],"g")),o=le):h[3]!==void 0&&(o=le):o===le?h[0]===">"?(o=n??Se,p=-1):h[1]===void 0?p=-2:(p=o.lastIndex-h[2].length,d=h[1],o=h[3]===void 0?le:h[3]==='"'?ki:xi):o===ki||o===xi?o=le:o===bi||o===wi?o=Se:(o=le,n=void 0);let v=o===le&&e[l+1].startsWith("/>")?" ":"";a+=o===Se?s+hn:p>=0?(r.push(d),s.slice(0,p)+St+s.slice(p)+O+v):s+O+(p===-2?l:v)}return[$i(e,a+(e[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),r]},Ce=class e{constructor({strings:i,_$litType$:t},r){let n;this.parts=[];let a=0,o=0,l=i.length-1,s=this.parts,[d,h]=Di(i,t);if(this.el=e.createElement(d,r),ce.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(n=ce.nextNode())!==null&&s.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(let p of n.getAttributeNames())if(p.endsWith(St)){let _=h[o++],v=n.getAttribute(p).split(O),w=/([.?@])?(.*)/.exec(_);s.push({type:1,index:a,name:w[2],strings:v,ctor:w[1]==="."?Ue:w[1]==="?"?Ge:w[1]==="@"?je:he}),n.removeAttribute(p)}else p.startsWith(O)&&(s.push({type:6,index:a}),n.removeAttribute(p));if(Si.test(n.tagName)){let p=n.textContent.split(O),_=p.length-1;if(_>0){n.textContent=Fe?Fe.emptyScript:"";for(let v=0;v<_;v++)n.append(p[v],$e()),ce.nextNode(),s.push({type:2,index:++a});n.append(p[_],$e())}}}else if(n.nodeType===8)if(n.data===At)s.push({type:2,index:a});else{let p=-1;for(;(p=n.data.indexOf(O,p+1))!==-1;)s.push({type:7,index:a}),p+=O.length-1}a++}}static createElement(i,t){let r=de.createElement("template");return r.innerHTML=i,r}};function ue(e,i,t=e,r){if(i===U)return i;let n=r!==void 0?t._$Co?.[r]:t._$Cl,a=De(i)?void 0:i._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),a===void 0?n=void 0:(n=new a(e),n._$AT(e,t,r)),r!==void 0?(t._$Co??(t._$Co=[]))[r]=n:t._$Cl=n),n!==void 0&&(i=ue(e,n._$AS(e,i.values),n,r)),i}var Oe=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:r}=this._$AD,n=(i?.creationScope??de).importNode(t,!0);ce.currentNode=n;let a=ce.nextNode(),o=0,l=0,s=r[0];for(;s!==void 0;){if(o===s.index){let d;s.type===2?d=new ve(a,a.nextSibling,this,i):s.type===1?d=new s.ctor(a,s.name,s.strings,this,i):s.type===6&&(d=new Ve(a,this,i)),this._$AV.push(d),s=r[++l]}o!==s?.index&&(a=ce.nextNode(),o++)}return ce.currentNode=de,n}p(i){let t=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(i,r,t),t+=r.strings.length-2):r._$AI(i[t])),t++}},ve=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,r,n){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=r,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=ue(this,i,t),De(i)?i===f||i==null||i===""?(this._$AH!==f&&this._$AR(),this._$AH=f):i!==this._$AH&&i!==U&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Ei(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==f&&De(this._$AH)?this._$AA.nextSibling.data=i:this.T(de.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:r}=i,n=typeof r=="number"?this._$AC(i):(r.el===void 0&&(r.el=Ce.createElement($i(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===n)this._$AH.p(t);else{let a=new Oe(n,this),o=a.u(this.options);a.p(t),this.T(o),this._$AH=a}}_$AC(i){let t=Ti.get(i.strings);return t===void 0&&Ti.set(i.strings,t=new Ce(i)),t}k(i){$t(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,r,n=0;for(let a of i)n===t.length?t.push(r=new e(this.O($e()),this.O($e()),this,this.options)):r=t[n],r._$AI(a),n++;n<t.length&&(this._$AR(r&&r._$AB.nextSibling,n),t.length=n)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let r=vi(i).nextSibling;vi(i).remove(),i=r}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},he=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,r,n,a){this.type=1,this._$AH=f,this._$AN=void 0,this.element=i,this.name=t,this._$AM=n,this.options=a,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=f}_$AI(i,t=this,r,n){let a=this.strings,o=!1;if(a===void 0)i=ue(this,i,t,0),o=!De(i)||i!==this._$AH&&i!==U,o&&(this._$AH=i);else{let l=i,s,d;for(i=a[0],s=0;s<a.length-1;s++)d=ue(this,l[r+s],t,s),d===U&&(d=this._$AH[s]),o||(o=!De(d)||d!==this._$AH[s]),d===f?i=f:i!==f&&(i+=(d??"")+a[s+1]),this._$AH[s]=d}o&&!n&&this.j(i)}j(i){i===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},Ue=class extends he{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===f?void 0:i}},Ge=class extends he{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==f)}},je=class extends he{constructor(i,t,r,n,a){super(i,t,r,n,a),this.type=5}_$AI(i,t=this){if((i=ue(this,i,t,0)??f)===U)return;let r=this._$AH,n=i===f&&r!==f||i.capture!==r.capture||i.once!==r.once||i.passive!==r.passive,a=i!==f&&(r===f||n);n&&this.element.removeEventListener(this.name,this,r),a&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},Ve=class{constructor(i,t,r){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(i){ue(this,i)}},Ci={M:St,P:O,A:At,C:1,L:Di,R:Oe,D:Ei,V:ue,I:ve,H:he,N:Ge,U:je,B:Ue,F:Ve},pn=Ae.litHtmlPolyfillSupport;pn?.(Ce,ve),(Ae.litHtmlVersions??(Ae.litHtmlVersions=[])).push("3.3.3");var zi=(e,i,t)=>{let r=t?.renderBefore??i,n=r._$litPart$;if(n===void 0){let a=t?.renderBefore??null;r._$litPart$=n=new ve(i.insertBefore($e(),a),a,void 0,t??{})}return n._$AI(e),n};var ze=globalThis,T=class extends F{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;let i=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=i.firstChild),i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=zi(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};T._$litElement$=!0,T.finalized=!0,ze.litElementHydrateSupport?.({LitElement:T});var mn=ze.litElementPolyfillSupport;mn?.({LitElement:T});(ze.litElementVersions??(ze.litElementVersions=[])).push("4.2.2");var gn={attribute:!0,type:String,converter:Ee,reflect:!1,hasChanged:Pe},fn=(e=gn,i,t)=>{let{kind:r,metadata:n}=t,a=globalThis.litPropertyMetadata.get(n);if(a===void 0&&globalThis.litPropertyMetadata.set(n,a=new Map),r==="setter"&&((e=Object.create(e)).wrapped=!0),a.set(t.name,e),r==="accessor"){let{name:o}=t;return{set(l){let s=i.get.call(this);i.set.call(this,l),this.requestUpdate(o,s,e,!0,l)},init(l){return l!==void 0&&this.C(o,void 0,e,l),l}}}if(r==="setter"){let{name:o}=t;return function(l){let s=this[o];i.call(this,l),this.requestUpdate(o,s,e,!0,l)}}throw Error("Unsupported decorator location: "+r)};function b(e){return(i,t)=>typeof t=="object"?fn(e,i,t):((r,n,a)=>{let o=n.hasOwnProperty(a);return n.constructor.createProperty(a,r),o?Object.getOwnPropertyDescriptor(n,a):void 0})(e,i,t)}function y(e){return b({...e,state:!0,attribute:!1})}var pe=(e,i,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof i!="object"&&Object.defineProperty(e,i,t),t);function R(e,i){return(t,r,n)=>{let a=o=>o.renderRoot?.querySelector(e)??null;if(i){let{get:o,set:l}=typeof r=="object"?t:n??(()=>{let s=Symbol();return{get(){return this[s]},set(d){this[s]=d}}})();return pe(t,r,{get(){let s=o.call(this);return s===void 0&&(s=a(this),(s!==null||this.hasUpdated)&&l.call(this,s)),s}})}return pe(t,r,{get(){return a(this)}})}}var Ct={};P(Ct,{card:()=>wn,common:()=>_n,default:()=>Tn,intervals:()=>vn,notifications:()=>bn,panel:()=>xn,templates:()=>kn,trigger_types:()=>yn});var _n={loading:"Loading...",none:"None",ungrouped:"Ungrouped",cancel:"Cancel",invalid_date:"Invalid date entered."},vn={day:"Day",days:"Days",week:"Week",weeks:"Weeks",month:"Month",months:"Months",year:"Year",years:"Years",every_uses:"Every {value} uses",every_runtime:"Every {value} runtime"},yn={time:"Time-based",date:"Fixed date",count:"Count-based",runtime:"Runtime-based"},bn={when:{due:"Due",overdue:"Overdue",due_and_overdue:"Due and overdue"}},wn={add_task:{added:'"{title}" added.',admin_only:"Only administrators can add tasks.",default_title:"Add Task",editor_title:"Title (leave empty for no title)",card_name:"Tasks: Add Task",card_description:"Create tasks from a dashboard \u2014 the Tasks panel's full add-task form, including trigger types, groups, and optional fields"}},xn={cards:{new:{title:"Create New Task",fields:{title:{heading:"Task Title"},interval_value:{heading:"Interval"},interval_type:{heading:"Interval Type"},last_performed:{heading:"Last Performed",helper:"Leave blank to use today"},anchor_date:{heading:"Anchor date",helper:"The schedule repeats from this fixed date"},tag:{heading:"Tag"},icon:{heading:"Icon"},label:{heading:"Label(s)"},area:{heading:"Area"},description:{heading:"Description"},trigger_type:{heading:"Trigger type"},count_entity_id:{heading:"Counted entity"},count_threshold:{heading:"Count threshold"},runtime_entity_id:{heading:"Runtime sensor"},runtime_threshold:{heading:"Runtime threshold"},group_id:{heading:"Group",helper:"Pick a group or type a new name"},notifications_enabled:{heading:"Enable notifications"},notification_target:{heading:"Notify service",helper:"Leave empty to use notify.notify"},notify_when:{heading:"Notify when"},notify_days_before_due:{heading:"Days before due",helper:"Optional due-soon reminder offset"},notification_time:{heading:"Time of day",helper:"When automatic notifications are sent"},notification_url:{heading:"Open URL",helper:"Optional URL for the notification's Open action"},active_months:{heading:"Active months",helper:"Seasonal tasks are only due in these months (empty = year-round)"}},sections:{optional:"Optional settings",notifications:"Notifications"},actions:{add_task:"Add Task"},alerts:{required:"Please fill all fields",error:"Error adding task. See console for details."}},current:{next:"Next Due",actions:{edit:"Edit",move:"Move to group"},alerts:{complete_success:'"{title}" marked complete. The next due date was recalculated.',complete_error:"Failed to mark task complete. See console for details.",remove_error:"Failed to remove the task. See console for details."},filter:{templates:"Browse templates",export:"Export CSV",clear:"Clear filters"}},groups:{title:"Groups",fields:{new_group:{heading:"New group"}},actions:{create:"Create",rename:"Rename",delete:"Delete",save:"Save"},empty:"No groups yet. Create one to organize your tasks.",confirm_delete:'Delete group "{title}"? Its tasks move to Ungrouped.',alerts:{error:"Failed to create the group. Check the browser console and Home Assistant logs.",exists:'Group "{title}" already exists.',rename_error:"Failed to rename the group. See console for details.",delete_error:"Failed to delete the group. See console for details."},confirm_delete_title:"Delete Group"}},dialog:{edit_task:{title:"Edit Task",fields:{interval_value:{heading:"Interval"},interval_type:{heading:"Interval Type"},last_performed:{heading:"Last Performed",helper:"Leave blank to use today"},anchor_date:{heading:"Anchor date",helper:"The schedule repeats from this fixed date"},tag:{heading:"Tag"},icon:{heading:"Icon"},label:{heading:"Label(s)"},area:{heading:"Area"},trigger_type:{heading:"Trigger type"},count_entity_id:{heading:"Counted entity"},count_threshold:{heading:"Count threshold"},runtime_entity_id:{heading:"Runtime sensor"},runtime_threshold:{heading:"Runtime threshold"},title:{heading:"Title"},description:{heading:"Description"},group_id:{heading:"Group",helper:"Pick a group or type a new name"},notifications_enabled:{heading:"Enable notifications"},notification_target:{heading:"Notify service",helper:"Leave empty to use notify.notify"},notify_when:{heading:"Notify when"},notify_days_before_due:{heading:"Days before due",helper:"Optional due-soon reminder offset"},notification_time:{heading:"Time of day",helper:"When automatic notifications are sent"},notification_url:{heading:"Open URL",helper:"Optional URL for the notification's Open action"},active_months:{heading:"Active months",helper:"Seasonal tasks are only due in these months (empty = year-round)"}},sections:{optional:"Optional settings",notifications:"Notifications",history:"History"},actions:{cancel:"Cancel",save:"Save",test_notification:"Send test notification"},alerts:{error:"Failed to save changes. See console for details.",test_error:"Failed to send the test notification. See console for details."}},move_task:{title:"Move task",fields:{group_id:{heading:"Group"}},actions:{cancel:"Cancel",move:"Move"},alerts:{error:"Failed to move the task. See console for details."}},confirm_complete:{title:"Mark Task Complete",message:'Mark "{title}" as complete? Last performed will be reset to today and the next due date will be recalculated based on the {interval} interval.',message_progress:'Mark "{title}" as complete? Progress ({interval}) will start over.',note_label:"Note (optional)",actions:{confirm:"Mark Complete"}},confirm_remove:{title:"Remove Task",message:'Remove "{title}"? This cannot be undone.',actions:{confirm:"Remove"}},templates:{title:"Task Templates",search:"Search templates...",import_csv:"Import from CSV",choose_csv:"Choose CSV file",csv_hint:"Columns: title (required), description, interval_value, interval_type, last_performed (YYYY-MM-DD), icon, group_id, trigger_type (time, date, count, runtime), anchor_date, active_months, count_entity_id, count_threshold, runtime_entity_id, runtime_threshold",csv_empty:"No importable rows found in the file.",no_matches:"No templates match your search.",import_count:"{count, plural, one {Import 1 task} other {Import # tasks}}",imported:"{count, plural, one {1 task imported.} other {# tasks imported.}}",import_failed:"Failed to import: {titles}",preview:{title:"Title",interval:"Interval",last_performed:"Last performed",group:"Group"},csv_errors:{empty_file:"The file is empty.",no_title_header:'The header row must include a "title" column.',missing_title:"Line {line}: missing title.",invalid_trigger_type:'Line {line}: invalid trigger_type "{value}" (use time, date, count, or runtime).',invalid_interval_value:'Line {line}: invalid interval_value "{value}".',invalid_interval_type:'Line {line}: invalid interval_type "{value}".',invalid_last_performed:"Line {line}: last_performed must be a real date in YYYY-MM-DD format.",invalid_anchor_date:"Line {line}: a fixed-date task needs anchor_date as a real date in YYYY-MM-DD format.",invalid_active_months:"Line {line}: active_months must be month numbers from 1 to 12.",invalid_count_entity:"Line {line}: a count-based task needs count_entity_id, an on/off entity such as switch.dishwasher.",invalid_count_threshold:"Line {line}: count_threshold must be a whole number of at least 1.",invalid_runtime_entity:"Line {line}: a runtime-based task needs runtime_entity_id, a sensor such as sensor.furnace_runtime.",invalid_runtime_threshold:"Line {line}: runtime_threshold must be a number greater than 0."}}},toolbar:{add_task:"Add task",manage_groups:"Manage groups"},nav:{all_tasks:"All tasks",done_editing:"Done"},list:{due_today:"Due today",days_overdue:"{count, plural, one {1 day overdue} other {# days overdue}}",days_left:"{count, plural, one {Due in 1 day} other {# days left}}",search:"Search tasks...",all_groups:"All groups",overdue:"Overdue",due_soon:"Due soon",upcoming:"Upcoming",no_tasks:"No tasks found",done:"Done",last_performed:"Last Performed",progress:"Progress",history:"History",complete:"Complete",remove:"Remove",all_caught_up:"All caught up",needs_attention:"{count, plural, one {1 task needs attention} other {# tasks need attention}}",done_today:"Done today",repeats:"Repeats",next_due:"Next due {date}",clear_search:"Clear search",group_by:"Group by",by_status:"Status"},empty:{title:"No tasks yet",message:"Add your first task, or start from the template library of common household tasks.",message_readonly:"Tasks added by an administrator will show up here."}},kn={categories:{hvac:"HVAC",plumbing:"Plumbing",electrical:"Electrical",appliances:"Appliances",interior:"Interior",exterior:"Exterior",yard:"Yard & garden",safety:"Safety",vehicles:"Vehicles"}},Tn={common:_n,intervals:vn,trigger_types:yn,notifications:bn,card:wn,panel:xn,templates:kn};var zt={};P(zt,{card:()=>Dn,common:()=>En,default:()=>Rn,intervals:()=>Sn,notifications:()=>$n,panel:()=>Cn,templates:()=>zn,trigger_types:()=>An});var En={loading:"Wird geladen...",none:"Keine",ungrouped:"Ohne Gruppe",cancel:"Abbrechen",invalid_date:"Ung\xFCltiges Datum eingegeben."},Sn={day:"Tag",days:"Tage",week:"Woche",weeks:"Wochen",month:"Monat",months:"Monate",year:"Jahr",years:"Jahre",every_uses:"Alle {value} Nutzungen",every_runtime:"Alle {value} Laufzeit"},An={time:"Zeitbasiert",date:"Festes Datum",count:"Z\xE4hlerbasiert",runtime:"Laufzeitbasiert"},$n={when:{due:"F\xE4llig",overdue:"\xDCberf\xE4llig",due_and_overdue:"F\xE4llig und \xFCberf\xE4llig"}},Dn={add_task:{added:'"{title}" wurde hinzugef\xFCgt.',admin_only:"Nur Administratoren k\xF6nnen Aufgaben hinzuf\xFCgen.",default_title:"Aufgabe hinzuf\xFCgen",editor_title:"Titel (leer lassen f\xFCr keinen Titel)",card_name:"Tasks: Aufgabe hinzuf\xFCgen",card_description:"Aufgaben direkt im Dashboard anlegen \u2013 mit dem vollst\xE4ndigen Formular des Tasks-Panels, inklusive Ausl\xF6sertypen, Gruppen und optionaler Felder"}},Cn={cards:{new:{title:"Neue Aufgabe erstellen",fields:{title:{heading:"Aufgabentitel"},interval_value:{heading:"Intervall"},interval_type:{heading:"Intervalltyp"},last_performed:{heading:"Zuletzt durchgef\xFChrt",helper:"Leer lassen, um heutiges Datum zu verwenden"},anchor_date:{heading:"Ankerdatum",helper:"Der Zeitplan wiederholt sich ab diesem festen Datum"},tag:{heading:"Tag"},icon:{heading:"Symbol"},label:{heading:"Bezeichnung(en)"},area:{heading:"Bereich"},trigger_type:{heading:"Ausl\xF6ser-Typ"},count_entity_id:{heading:"Gez\xE4hlte Entit\xE4t"},count_threshold:{heading:"Z\xE4hl-Schwellwert"},runtime_entity_id:{heading:"Laufzeit-Sensor"},runtime_threshold:{heading:"Laufzeit-Schwellwert"},description:{heading:"Beschreibung"},group_id:{heading:"Gruppe",helper:"Gruppe w\xE4hlen oder neuen Namen eingeben"},notifications_enabled:{heading:"Benachrichtigungen aktivieren"},notification_target:{heading:"Benachrichtigungsdienst",helper:"Leer lassen, um notify.notify zu verwenden"},notify_when:{heading:"Benachrichtigen bei"},notify_days_before_due:{heading:"Tage vor F\xE4lligkeit",helper:"Optionale Vorab-Erinnerung"},notification_time:{heading:"Uhrzeit",helper:"Wann automatische Benachrichtigungen gesendet werden"},notification_url:{heading:"URL \xF6ffnen",helper:"Optionale URL f\xFCr die Aktion \u201E\xD6ffnen\u201C der Benachrichtigung"},active_months:{heading:"Aktive Monate",helper:"Saisonale Aufgaben sind nur in diesen Monaten f\xE4llig (leer = ganzj\xE4hrig)"}},sections:{optional:"Optionale Einstellungen",notifications:"Benachrichtigungen"},actions:{add_task:"Aufgabe hinzuf\xFCgen"},alerts:{required:"Bitte alle Felder ausf\xFCllen",error:"Fehler beim Hinzuf\xFCgen der Aufgabe. Siehe Konsole f\xFCr Details."}},current:{next:"N\xE4chste F\xE4lligkeit",actions:{edit:"Bearbeiten",move:"In Gruppe verschieben"},alerts:{complete_success:'"{title}" wurde als erledigt markiert. Das n\xE4chste F\xE4lligkeitsdatum wurde neu berechnet.',complete_error:"Aufgabe konnte nicht als erledigt markiert werden. Details siehe Konsole.",remove_error:"Aufgabe konnte nicht entfernt werden. Details in der Konsole."},filter:{templates:"Vorlagen durchsuchen",export:"CSV exportieren",clear:"Filter zur\xFCcksetzen"}},groups:{title:"Gruppen",fields:{new_group:{heading:"Neue Gruppe"}},actions:{create:"Erstellen",rename:"Umbenennen",delete:"L\xF6schen",save:"Speichern"},empty:"Noch keine Gruppen. Erstellen Sie eine, um Aufgaben zu organisieren.",confirm_delete:'Gruppe "{title}" l\xF6schen? Ihre Aufgaben werden in "Ohne Gruppe" verschoben.',alerts:{error:"Gruppe konnte nicht erstellt werden. Pr\xFCfen Sie die Browserkonsole und die Home-Assistant-Protokolle.",exists:'Gruppe "{title}" existiert bereits.',rename_error:"Gruppe konnte nicht umbenannt werden. Details in der Konsole.",delete_error:"Gruppe konnte nicht gel\xF6scht werden. Details in der Konsole."},confirm_delete_title:"Gruppe l\xF6schen"}},dialog:{edit_task:{title:"Aufgabe bearbeiten",fields:{interval_value:{heading:"Intervall"},interval_type:{heading:"Intervalltyp"},last_performed:{heading:"Zuletzt durchgef\xFChrt",helper:"Leer lassen, um heutiges Datum zu verwenden"},anchor_date:{heading:"Ankerdatum",helper:"Der Zeitplan wiederholt sich ab diesem festen Datum"},tag:{heading:"Tag"},icon:{heading:"Symbol"},label:{heading:"Bezeichnung(en)"},area:{heading:"Bereich"},trigger_type:{heading:"Ausl\xF6ser-Typ"},count_entity_id:{heading:"Gez\xE4hlte Entit\xE4t"},count_threshold:{heading:"Z\xE4hl-Schwellwert"},runtime_entity_id:{heading:"Laufzeit-Sensor"},runtime_threshold:{heading:"Laufzeit-Schwellwert"},title:{heading:"Titel"},description:{heading:"Beschreibung"},group_id:{heading:"Gruppe",helper:"Gruppe w\xE4hlen oder neuen Namen eingeben"},notifications_enabled:{heading:"Benachrichtigungen aktivieren"},notification_target:{heading:"Benachrichtigungsdienst",helper:"Leer lassen, um notify.notify zu verwenden"},notify_when:{heading:"Benachrichtigen bei"},notify_days_before_due:{heading:"Tage vor F\xE4lligkeit",helper:"Optionale Vorab-Erinnerung"},notification_time:{heading:"Uhrzeit",helper:"Wann automatische Benachrichtigungen gesendet werden"},notification_url:{heading:"URL \xF6ffnen",helper:"Optionale URL f\xFCr die Aktion \u201E\xD6ffnen\u201C der Benachrichtigung"},active_months:{heading:"Aktive Monate",helper:"Saisonale Aufgaben sind nur in diesen Monaten f\xE4llig (leer = ganzj\xE4hrig)"}},sections:{optional:"Optionale Einstellungen",notifications:"Benachrichtigungen",history:"Verlauf"},actions:{cancel:"Abbrechen",save:"Speichern",test_notification:"Testbenachrichtigung senden"},alerts:{error:"\xC4nderungen konnten nicht gespeichert werden. Details in der Konsole.",test_error:"Testbenachrichtigung konnte nicht gesendet werden. Details in der Konsole."}},move_task:{title:"Aufgabe verschieben",fields:{group_id:{heading:"Gruppe"}},actions:{cancel:"Abbrechen",move:"Verschieben"},alerts:{error:"Aufgabe konnte nicht verschoben werden. Details in der Konsole."}},confirm_complete:{title:"Aufgabe als erledigt markieren",message:'"{title}" als erledigt markieren? Zuletzt durchgef\xFChrt wird auf heute zur\xFCckgesetzt und das n\xE4chste F\xE4lligkeitsdatum wird basierend auf dem Intervall von {interval} neu berechnet.',message_progress:'"{title}" als erledigt markieren? Der Fortschritt ({interval}) beginnt von vorn.',note_label:"Notiz (optional)",actions:{confirm:"Als erledigt markieren"}},confirm_remove:{title:"Aufgabe entfernen",message:'"{title}" entfernen? Dies kann nicht r\xFCckg\xE4ngig gemacht werden.',actions:{confirm:"Entfernen"}},templates:{title:"Aufgabenvorlagen",search:"Vorlagen durchsuchen...",import_csv:"Aus CSV importieren",choose_csv:"CSV-Datei ausw\xE4hlen",csv_hint:"Spalten: title (erforderlich), description, interval_value, interval_type, last_performed (JJJJ-MM-TT), icon, group_id, trigger_type (time, date, count, runtime), anchor_date, active_months, count_entity_id, count_threshold, runtime_entity_id, runtime_threshold",csv_empty:"Keine importierbaren Zeilen in der Datei gefunden.",no_matches:"Keine Vorlagen entsprechen deiner Suche.",import_count:"{count, plural, one {1 Aufgabe importieren} other {# Aufgaben importieren}}",imported:"{count, plural, one {1 Aufgabe importiert.} other {# Aufgaben importiert.}}",import_failed:"Import fehlgeschlagen: {titles}",preview:{title:"Titel",interval:"Intervall",last_performed:"Zuletzt erledigt",group:"Gruppe"},csv_errors:{empty_file:"Die Datei ist leer.",no_title_header:'Die Kopfzeile muss eine Spalte "title" enthalten.',missing_title:"Zeile {line}: Titel fehlt.",invalid_trigger_type:'Zeile {line}: ung\xFCltiger trigger_type "{value}" (erlaubt: time, date, count, runtime).',invalid_interval_value:'Zeile {line}: ung\xFCltiger interval_value "{value}".',invalid_interval_type:'Zeile {line}: ung\xFCltiger interval_type "{value}".',invalid_last_performed:"Zeile {line}: last_performed muss ein g\xFCltiges Datum im Format JJJJ-MM-TT sein.",invalid_anchor_date:"Zeile {line}: Eine Aufgabe mit festem Datum braucht anchor_date als g\xFCltiges Datum im Format JJJJ-MM-TT.",invalid_active_months:"Zeile {line}: active_months m\xFCssen Monatszahlen von 1 bis 12 sein.",invalid_count_entity:"Zeile {line}: Eine z\xE4hlerbasierte Aufgabe braucht count_entity_id, eine Ein/Aus-Entit\xE4t wie switch.dishwasher.",invalid_count_threshold:"Zeile {line}: count_threshold muss eine ganze Zahl von mindestens 1 sein.",invalid_runtime_entity:"Zeile {line}: Eine laufzeitbasierte Aufgabe braucht runtime_entity_id, einen Sensor wie sensor.furnace_runtime.",invalid_runtime_threshold:"Zeile {line}: runtime_threshold muss eine Zahl gr\xF6\xDFer als 0 sein."}}},toolbar:{add_task:"Aufgabe hinzuf\xFCgen",manage_groups:"Gruppen verwalten"},nav:{all_tasks:"Alle Aufgaben",done_editing:"Fertig"},list:{due_today:"Heute f\xE4llig",days_overdue:"{count, plural, one {1 Tag \xFCberf\xE4llig} other {# Tage \xFCberf\xE4llig}}",days_left:"{count, plural, one {F\xE4llig in 1 Tag} other {Noch # Tage}}",search:"Aufgaben suchen...",all_groups:"Alle Gruppen",overdue:"\xDCberf\xE4llig",due_soon:"Bald f\xE4llig",upcoming:"Anstehend",no_tasks:"Keine Aufgaben gefunden",done:"Erledigt",last_performed:"Zuletzt durchgef\xFChrt",progress:"Fortschritt",history:"Verlauf",complete:"Abschlie\xDFen",remove:"Entfernen",all_caught_up:"Alles erledigt",needs_attention:"{count, plural, one {1 Aufgabe braucht Aufmerksamkeit} other {# Aufgaben brauchen Aufmerksamkeit}}",done_today:"Heute erledigt",repeats:"Wiederholung",next_due:"Wieder f\xE4llig am {date}",clear_search:"Suche l\xF6schen",group_by:"Gruppieren nach",by_status:"Status"},empty:{title:"Noch keine Aufgaben",message:"F\xFCge deine erste Aufgabe hinzu oder starte mit der Vorlagenbibliothek f\xFCr typische Aufgaben im Haushalt.",message_readonly:"Aufgaben, die ein Administrator hinzuf\xFCgt, erscheinen hier."}},zn={categories:{hvac:"Heizung & Klima",plumbing:"Sanit\xE4r",electrical:"Elektrik",appliances:"Haushaltsger\xE4te",interior:"Innenbereich",exterior:"Au\xDFenbereich",yard:"Garten",safety:"Sicherheit",vehicles:"Fahrzeuge"}},Rn={common:En,intervals:Sn,trigger_types:An,notifications:$n,card:Dn,panel:Cn,templates:zn};var Rt={};P(Rt,{card:()=>Nn,common:()=>In,default:()=>Fn,intervals:()=>Ln,notifications:()=>Bn,panel:()=>Mn,templates:()=>Pn,trigger_types:()=>Hn});var In={loading:"Cargando...",none:"Ninguno",ungrouped:"Sin grupo",cancel:"Cancelar",invalid_date:"La fecha introducida no es v\xE1lida."},Ln={day:"D\xEDa",days:"D\xEDas",week:"Semana",weeks:"Semanas",month:"Mes",months:"Meses",year:"A\xF1o",years:"A\xF1os",every_uses:"Cada {value} usos",every_runtime:"Cada {value} de funcionamiento"},Hn={time:"Basado en tiempo",date:"Fecha fija",count:"Basado en conteo",runtime:"Basado en tiempo de funcionamiento"},Bn={when:{due:"Al vencer",overdue:"Con retraso",due_and_overdue:"Al vencer y con retraso"}},Nn={add_task:{added:'Se a\xF1adi\xF3 "{title}".',admin_only:"Solo los administradores pueden a\xF1adir tareas.",default_title:"A\xF1adir tarea",editor_title:"T\xEDtulo (d\xE9jalo vac\xEDo para no mostrar t\xEDtulo)",card_name:"Tasks: A\xF1adir tarea",card_description:"Crea tareas desde un panel de control con el formulario completo del panel Tasks, incluidos los tipos de activador, los grupos y los campos opcionales"}},Mn={cards:{new:{title:"Crear nueva tarea",fields:{title:{heading:"T\xEDtulo de la tarea"},interval_value:{heading:"Intervalo"},interval_type:{heading:"Tipo de intervalo"},last_performed:{heading:"\xDAltima realizaci\xF3n",helper:"Deja en blanco para usar hoy"},anchor_date:{heading:"Fecha de anclaje",helper:"La programaci\xF3n se repite a partir de esta fecha fija"},tag:{heading:"Tag"},icon:{heading:"Icono"},label:{heading:"Etiqueta(s)"},area:{heading:"\xC1rea"},description:{heading:"Descripci\xF3n"},trigger_type:{heading:"Tipo de disparador"},count_entity_id:{heading:"Entidad contada"},count_threshold:{heading:"Umbral de conteo"},runtime_entity_id:{heading:"Sensor de tiempo de funcionamiento"},runtime_threshold:{heading:"Umbral de tiempo de funcionamiento"},group_id:{heading:"Grupo",helper:"Elige un grupo o escribe un nombre nuevo"},notifications_enabled:{heading:"Activar notificaciones"},notification_target:{heading:"Servicio de notificaci\xF3n",helper:"Deja vac\xEDo para usar notify.notify"},notify_when:{heading:"Notificar cuando"},notify_days_before_due:{heading:"D\xEDas antes del vencimiento",helper:"Desfase opcional del recordatorio de vencimiento pr\xF3ximo"},notification_time:{heading:"Hora del d\xEDa",helper:"Cu\xE1ndo se env\xEDan las notificaciones autom\xE1ticas"},notification_url:{heading:"URL para abrir",helper:"URL opcional para la acci\xF3n Abrir de la notificaci\xF3n"},active_months:{heading:"Meses activos",helper:"Las tareas de temporada solo vencen en estos meses (vac\xEDo = todo el a\xF1o)"}},sections:{optional:"Ajustes opcionales",notifications:"Notificaciones"},actions:{add_task:"A\xF1adir tarea"},alerts:{required:"Completa todos los campos",error:"Error al a\xF1adir la tarea. Consulta la consola para m\xE1s detalles."}},current:{next:"Pr\xF3ximo vencimiento",actions:{edit:"Editar",move:"Mover a un grupo"},alerts:{complete_success:'"{title}" marcada como completada. Se recalcul\xF3 la pr\xF3xima fecha de vencimiento.',complete_error:"No se pudo marcar la tarea como completada. Consulta la consola para m\xE1s detalles.",remove_error:"No se pudo eliminar la tarea. Consulta la consola para m\xE1s detalles."},filter:{templates:"Explorar plantillas",export:"Exportar CSV",clear:"Borrar filtros"}},groups:{title:"Grupos",fields:{new_group:{heading:"Nuevo grupo"}},actions:{create:"Crear",rename:"Renombrar",delete:"Eliminar",save:"Guardar"},empty:"A\xFAn no hay grupos. Crea uno para organizar tus tareas.",confirm_delete:'\xBFEliminar el grupo "{title}"? Sus tareas se mover\xE1n a Sin grupo.',alerts:{error:"No se pudo crear el grupo. Revisa la consola del navegador y los registros de Home Assistant.",exists:'El grupo "{title}" ya existe.',rename_error:"No se pudo renombrar el grupo. Consulta la consola para m\xE1s detalles.",delete_error:"No se pudo eliminar el grupo. Consulta la consola para m\xE1s detalles."},confirm_delete_title:"Eliminar grupo"}},dialog:{edit_task:{title:"Editar tarea",fields:{interval_value:{heading:"Intervalo"},interval_type:{heading:"Tipo de intervalo"},last_performed:{heading:"\xDAltima realizaci\xF3n",helper:"Deja en blanco para usar hoy"},anchor_date:{heading:"Fecha de anclaje",helper:"La programaci\xF3n se repite a partir de esta fecha fija"},tag:{heading:"Tag"},icon:{heading:"Icono"},label:{heading:"Etiqueta(s)"},area:{heading:"\xC1rea"},trigger_type:{heading:"Tipo de disparador"},count_entity_id:{heading:"Entidad contada"},count_threshold:{heading:"Umbral de conteo"},runtime_entity_id:{heading:"Sensor de tiempo de funcionamiento"},runtime_threshold:{heading:"Umbral de tiempo de funcionamiento"},title:{heading:"T\xEDtulo"},description:{heading:"Descripci\xF3n"},group_id:{heading:"Grupo",helper:"Elige un grupo o escribe un nombre nuevo"},notifications_enabled:{heading:"Activar notificaciones"},notification_target:{heading:"Servicio de notificaci\xF3n",helper:"Deja vac\xEDo para usar notify.notify"},notify_when:{heading:"Notificar cuando"},notify_days_before_due:{heading:"D\xEDas antes del vencimiento",helper:"Desfase opcional del recordatorio de vencimiento pr\xF3ximo"},notification_time:{heading:"Hora del d\xEDa",helper:"Cu\xE1ndo se env\xEDan las notificaciones autom\xE1ticas"},notification_url:{heading:"URL para abrir",helper:"URL opcional para la acci\xF3n Abrir de la notificaci\xF3n"},active_months:{heading:"Meses activos",helper:"Las tareas de temporada solo vencen en estos meses (vac\xEDo = todo el a\xF1o)"}},sections:{optional:"Ajustes opcionales",notifications:"Notificaciones",history:"Historial"},actions:{cancel:"Cancelar",save:"Guardar",test_notification:"Enviar notificaci\xF3n de prueba"},alerts:{error:"No se pudieron guardar los cambios. Consulta la consola para m\xE1s detalles.",test_error:"No se pudo enviar la notificaci\xF3n de prueba. Consulta la consola para m\xE1s detalles."}},move_task:{title:"Mover tarea",fields:{group_id:{heading:"Grupo"}},actions:{cancel:"Cancelar",move:"Mover"},alerts:{error:"No se pudo mover la tarea. Consulta la consola para m\xE1s detalles."}},confirm_complete:{title:"Marcar tarea como completada",message:'\xBFMarcar "{title}" como completada? La \xFAltima realizaci\xF3n se restablecer\xE1 a hoy y la pr\xF3xima fecha de vencimiento se recalcular\xE1 seg\xFAn el intervalo de {interval}.',message_progress:'\xBFMarcar "{title}" como completada? El progreso ({interval}) comenzar\xE1 de nuevo.',note_label:"Nota (opcional)",actions:{confirm:"Marcar como completada"}},confirm_remove:{title:"Eliminar tarea",message:'\xBFEliminar "{title}"? Esta acci\xF3n no se puede deshacer.',actions:{confirm:"Eliminar"}},templates:{title:"Plantillas de tareas",search:"Buscar plantillas...",import_csv:"Importar desde CSV",choose_csv:"Elegir archivo CSV",csv_hint:"Columnas: title (obligatoria), description, interval_value, interval_type, last_performed (AAAA-MM-DD), icon, group_id, trigger_type (time, date, count, runtime), anchor_date, active_months, count_entity_id, count_threshold, runtime_entity_id, runtime_threshold",csv_empty:"No se encontraron filas importables en el archivo.",no_matches:"Ninguna plantilla coincide con tu b\xFAsqueda.",import_count:"{count, plural, one {Importar 1 tarea} other {Importar # tareas}}",imported:"{count, plural, one {1 tarea importada.} other {# tareas importadas.}}",import_failed:"Error al importar: {titles}",preview:{title:"T\xEDtulo",interval:"Intervalo",last_performed:"\xDAltima realizaci\xF3n",group:"Grupo"},csv_errors:{empty_file:"El archivo est\xE1 vac\xEDo.",no_title_header:'La fila de encabezado debe incluir una columna "title".',missing_title:"L\xEDnea {line}: falta el t\xEDtulo.",invalid_trigger_type:'L\xEDnea {line}: trigger_type "{value}" no v\xE1lido (usa time, date, count o runtime).',invalid_interval_value:'L\xEDnea {line}: interval_value "{value}" no v\xE1lido.',invalid_interval_type:'L\xEDnea {line}: interval_type "{value}" no v\xE1lido.',invalid_last_performed:"L\xEDnea {line}: last_performed debe ser una fecha real con el formato AAAA-MM-DD.",invalid_anchor_date:"L\xEDnea {line}: una tarea de fecha fija necesita anchor_date como una fecha real con el formato AAAA-MM-DD.",invalid_active_months:"L\xEDnea {line}: active_months deben ser n\xFAmeros de mes del 1 al 12.",invalid_count_entity:"L\xEDnea {line}: una tarea basada en conteo necesita count_entity_id, una entidad de encendido/apagado como switch.dishwasher.",invalid_count_threshold:"L\xEDnea {line}: count_threshold debe ser un n\xFAmero entero de al menos 1.",invalid_runtime_entity:"L\xEDnea {line}: una tarea basada en tiempo de funcionamiento necesita runtime_entity_id, un sensor como sensor.furnace_runtime.",invalid_runtime_threshold:"L\xEDnea {line}: runtime_threshold debe ser un n\xFAmero mayor que 0."}}},toolbar:{add_task:"A\xF1adir tarea",manage_groups:"Gestionar grupos"},nav:{all_tasks:"Todas las tareas",done_editing:"Listo"},list:{due_today:"Vence hoy",days_overdue:"{count, plural, one {1 d\xEDa de retraso} other {# d\xEDas de retraso}}",days_left:"{count, plural, one {Vence en 1 d\xEDa} other {Quedan # d\xEDas}}",search:"Buscar tareas...",all_groups:"Todos los grupos",overdue:"Atrasadas",due_soon:"Vencen pronto",upcoming:"Pr\xF3ximas",no_tasks:"No se encontraron tareas",done:"Hecho",last_performed:"\xDAltima realizaci\xF3n",progress:"Progreso",history:"Historial",complete:"Completar",remove:"Eliminar",all_caught_up:"Todo al d\xEDa",needs_attention:"{count, plural, one {1 tarea requiere atenci\xF3n} other {# tareas requieren atenci\xF3n}}",done_today:"Hecho hoy",repeats:"Se repite",next_due:"Pr\xF3ximo vencimiento: {date}",clear_search:"Borrar b\xFAsqueda",group_by:"Agrupar por",by_status:"Estado"},empty:{title:"A\xFAn no hay tareas",message:"A\xF1ade tu primera tarea o empieza con la biblioteca de plantillas de tareas dom\xE9sticas habituales.",message_readonly:"Las tareas que a\xF1ada un administrador aparecer\xE1n aqu\xED."}},Pn={categories:{hvac:"Climatizaci\xF3n",plumbing:"Fontaner\xEDa",electrical:"Electricidad",appliances:"Electrodom\xE9sticos",interior:"Interior",exterior:"Exterior",yard:"Jard\xEDn",safety:"Seguridad",vehicles:"Veh\xEDculos"}},Fn={common:In,intervals:Ln,trigger_types:Hn,notifications:Bn,card:Nn,panel:Mn,templates:Pn};var It={};P(It,{card:()=>Vn,common:()=>On,default:()=>Zn,intervals:()=>Un,notifications:()=>jn,panel:()=>qn,templates:()=>Wn,trigger_types:()=>Gn});var On={loading:"Chargement...",none:"Aucun",ungrouped:"Sans groupe",cancel:"Annuler",invalid_date:"Date saisie non valide."},Un={day:"Jour",days:"Jours",week:"Semaine",weeks:"Semaines",month:"Mois",months:"Mois",year:"Ann\xE9e",years:"Ann\xE9es",every_uses:"Toutes les {value} utilisations",every_runtime:"Tous les {value} de fonctionnement"},Gn={time:"Bas\xE9 sur le temps",date:"Date fixe",count:"Bas\xE9 sur un compteur",runtime:"Bas\xE9 sur le fonctionnement"},jn={when:{due:"\xC0 \xE9ch\xE9ance",overdue:"En retard",due_and_overdue:"\xC0 \xE9ch\xE9ance et en retard"}},Vn={add_task:{added:'"{title}" ajout\xE9e.',admin_only:"Seuls les administrateurs peuvent ajouter des t\xE2ches.",default_title:"Ajouter une t\xE2che",editor_title:"Titre (laisser vide pour aucun titre)",card_name:"Tasks : Ajouter une t\xE2che",card_description:"Cr\xE9ez des t\xE2ches depuis un tableau de bord avec le formulaire complet du panneau Tasks, y compris les types de d\xE9clencheur, les groupes et les champs facultatifs"}},qn={cards:{new:{title:"Cr\xE9er une nouvelle t\xE2che",fields:{title:{heading:"Titre de la t\xE2che"},interval_value:{heading:"Intervalle"},interval_type:{heading:"Type d'intervalle"},last_performed:{heading:"Derni\xE8re ex\xE9cution",helper:"Laissez vide pour utiliser aujourd'hui"},anchor_date:{heading:"Date d'ancrage",helper:"Le planning se r\xE9p\xE8te \xE0 partir de cette date fixe"},tag:{heading:"Tag"},icon:{heading:"Ic\xF4ne"},label:{heading:"Libell\xE9(s)"},area:{heading:"Pi\xE8ce"},description:{heading:"Description"},trigger_type:{heading:"Type de d\xE9clencheur"},count_entity_id:{heading:"Entit\xE9 compt\xE9e"},count_threshold:{heading:"Seuil de comptage"},runtime_entity_id:{heading:"Capteur de fonctionnement"},runtime_threshold:{heading:"Seuil de fonctionnement"},group_id:{heading:"Groupe",helper:"Choisissez un groupe ou saisissez un nouveau nom"},notifications_enabled:{heading:"Activer les notifications"},notification_target:{heading:"Service de notification",helper:"Laissez vide pour utiliser notify.notify"},notify_when:{heading:"Notifier quand"},notify_days_before_due:{heading:"Jours avant l'\xE9ch\xE9ance",helper:"D\xE9calage facultatif du rappel d'\xE9ch\xE9ance proche"},notification_time:{heading:"Heure de la journ\xE9e",helper:"Heure d'envoi des notifications automatiques"},notification_url:{heading:"URL \xE0 ouvrir",helper:"URL facultative pour l'action Ouvrir de la notification"},active_months:{heading:"Mois actifs",helper:"Les t\xE2ches saisonni\xE8res ne sont dues que pendant ces mois (vide = toute l'ann\xE9e)"}},sections:{optional:"Param\xE8tres facultatifs",notifications:"Notifications"},actions:{add_task:"Ajouter la t\xE2che"},alerts:{required:"Veuillez remplir tous les champs",error:"Erreur lors de l'ajout de la t\xE2che. Consultez la console pour plus de d\xE9tails."}},current:{next:"Prochaine \xE9ch\xE9ance",actions:{edit:"Modifier",move:"D\xE9placer vers un groupe"},alerts:{complete_success:'"{title}" marqu\xE9e comme termin\xE9e. La prochaine \xE9ch\xE9ance a \xE9t\xE9 recalcul\xE9e.',complete_error:"Impossible de marquer la t\xE2che comme termin\xE9e. Consultez la console pour plus de d\xE9tails.",remove_error:"Impossible de supprimer la t\xE2che. Consultez la console pour plus de d\xE9tails."},filter:{templates:"Parcourir les mod\xE8les",export:"Exporter en CSV",clear:"Effacer les filtres"}},groups:{title:"Groupes",fields:{new_group:{heading:"Nouveau groupe"}},actions:{create:"Cr\xE9er",rename:"Renommer",delete:"Supprimer",save:"Enregistrer"},empty:"Aucun groupe pour le moment. Cr\xE9ez-en un pour organiser vos t\xE2ches.",confirm_delete:'Supprimer le groupe "{title}" ? Ses t\xE2ches seront d\xE9plac\xE9es vers Sans groupe.',alerts:{error:"Impossible de cr\xE9er le groupe. V\xE9rifiez la console du navigateur et les journaux de Home Assistant.",exists:'Le groupe "{title}" existe d\xE9j\xE0.',rename_error:"Impossible de renommer le groupe. Consultez la console pour plus de d\xE9tails.",delete_error:"Impossible de supprimer le groupe. Consultez la console pour plus de d\xE9tails."},confirm_delete_title:"Supprimer le groupe"}},dialog:{edit_task:{title:"Modifier la t\xE2che",fields:{interval_value:{heading:"Intervalle"},interval_type:{heading:"Type d'intervalle"},last_performed:{heading:"Derni\xE8re ex\xE9cution",helper:"Laissez vide pour utiliser aujourd'hui"},anchor_date:{heading:"Date d'ancrage",helper:"Le planning se r\xE9p\xE8te \xE0 partir de cette date fixe"},tag:{heading:"Tag"},icon:{heading:"Ic\xF4ne"},label:{heading:"Libell\xE9(s)"},area:{heading:"Pi\xE8ce"},trigger_type:{heading:"Type de d\xE9clencheur"},count_entity_id:{heading:"Entit\xE9 compt\xE9e"},count_threshold:{heading:"Seuil de comptage"},runtime_entity_id:{heading:"Capteur de fonctionnement"},runtime_threshold:{heading:"Seuil de fonctionnement"},title:{heading:"Titre"},description:{heading:"Description"},group_id:{heading:"Groupe",helper:"Choisissez un groupe ou saisissez un nouveau nom"},notifications_enabled:{heading:"Activer les notifications"},notification_target:{heading:"Service de notification",helper:"Laissez vide pour utiliser notify.notify"},notify_when:{heading:"Notifier quand"},notify_days_before_due:{heading:"Jours avant l'\xE9ch\xE9ance",helper:"D\xE9calage facultatif du rappel d'\xE9ch\xE9ance proche"},notification_time:{heading:"Heure de la journ\xE9e",helper:"Heure d'envoi des notifications automatiques"},notification_url:{heading:"URL \xE0 ouvrir",helper:"URL facultative pour l'action Ouvrir de la notification"},active_months:{heading:"Mois actifs",helper:"Les t\xE2ches saisonni\xE8res ne sont dues que pendant ces mois (vide = toute l'ann\xE9e)"}},sections:{optional:"Param\xE8tres facultatifs",notifications:"Notifications",history:"Historique"},actions:{cancel:"Annuler",save:"Enregistrer",test_notification:"Envoyer une notification de test"},alerts:{error:"Impossible d'enregistrer les modifications. Consultez la console pour plus de d\xE9tails.",test_error:"Impossible d'envoyer la notification de test. Consultez la console pour plus de d\xE9tails."}},move_task:{title:"D\xE9placer la t\xE2che",fields:{group_id:{heading:"Groupe"}},actions:{cancel:"Annuler",move:"D\xE9placer"},alerts:{error:"Impossible de d\xE9placer la t\xE2che. Consultez la console pour plus de d\xE9tails."}},confirm_complete:{title:"Marquer la t\xE2che comme termin\xE9e",message:`Marquer "{title}" comme termin\xE9e ? La derni\xE8re ex\xE9cution sera r\xE9initialis\xE9e \xE0 aujourd'hui et la prochaine \xE9ch\xE9ance sera recalcul\xE9e en fonction de l'intervalle {interval}.`,message_progress:'Marquer "{title}" comme termin\xE9e ? La progression ({interval}) repartira de z\xE9ro.',note_label:"Note (facultatif)",actions:{confirm:"Marquer comme termin\xE9e"}},confirm_remove:{title:"Supprimer la t\xE2che",message:'Supprimer "{title}" ? Cette action est irr\xE9versible.',actions:{confirm:"Supprimer"}},templates:{title:"Mod\xE8les de t\xE2ches",search:"Rechercher des mod\xE8les...",import_csv:"Importer depuis un CSV",choose_csv:"Choisir un fichier CSV",csv_hint:"Colonnes : title (obligatoire), description, interval_value, interval_type, last_performed (AAAA-MM-JJ), icon, group_id, trigger_type (time, date, count, runtime), anchor_date, active_months, count_entity_id, count_threshold, runtime_entity_id, runtime_threshold",csv_empty:"Aucune ligne importable trouv\xE9e dans le fichier.",no_matches:"Aucun mod\xE8le ne correspond \xE0 votre recherche.",import_count:"{count, plural, one {Importer 1 t\xE2che} other {Importer # t\xE2ches}}",imported:"{count, plural, one {1 t\xE2che import\xE9e.} other {# t\xE2ches import\xE9es.}}",import_failed:"\xC9chec de l'importation : {titles}",preview:{title:"Titre",interval:"Intervalle",last_performed:"Derni\xE8re ex\xE9cution",group:"Groupe"},csv_errors:{empty_file:"Le fichier est vide.",no_title_header:`La ligne d'en-t\xEAte doit contenir une colonne "title".`,missing_title:"Ligne {line} : titre manquant.",invalid_trigger_type:'Ligne {line} : trigger_type "{value}" non valide (utilisez time, date, count ou runtime).',invalid_interval_value:'Ligne {line} : interval_value "{value}" non valide.',invalid_interval_type:'Ligne {line} : interval_type "{value}" non valide.',invalid_last_performed:"Ligne {line} : last_performed doit \xEAtre une date r\xE9elle au format AAAA-MM-JJ.",invalid_anchor_date:"Ligne {line} : une t\xE2che \xE0 date fixe n\xE9cessite anchor_date, une date r\xE9elle au format AAAA-MM-JJ.",invalid_active_months:"Ligne {line} : active_months doit contenir des num\xE9ros de mois de 1 \xE0 12.",invalid_count_entity:"Ligne {line} : une t\xE2che bas\xE9e sur un compteur n\xE9cessite count_entity_id, une entit\xE9 marche/arr\xEAt comme switch.dishwasher.",invalid_count_threshold:"Ligne {line} : count_threshold doit \xEAtre un nombre entier sup\xE9rieur ou \xE9gal \xE0 1.",invalid_runtime_entity:"Ligne {line} : une t\xE2che bas\xE9e sur le fonctionnement n\xE9cessite runtime_entity_id, un capteur comme sensor.furnace_runtime.",invalid_runtime_threshold:"Ligne {line} : runtime_threshold doit \xEAtre un nombre sup\xE9rieur \xE0 0."}}},toolbar:{add_task:"Ajouter une t\xE2che",manage_groups:"G\xE9rer les groupes"},nav:{all_tasks:"Toutes les t\xE2ches",done_editing:"Termin\xE9"},list:{due_today:"\xC9ch\xE9ance aujourd'hui",days_overdue:"{count, plural, one {1 jour de retard} other {# jours de retard}}",days_left:"{count, plural, one {\xC9ch\xE9ance dans 1 jour} other {# jours restants}}",search:"Rechercher des t\xE2ches...",all_groups:"Tous les groupes",overdue:"En retard",due_soon:"\xC9ch\xE9ance proche",upcoming:"\xC0 venir",no_tasks:"Aucune t\xE2che trouv\xE9e",done:"Termin\xE9",last_performed:"Derni\xE8re ex\xE9cution",progress:"Progression",history:"Historique",complete:"Terminer",remove:"Supprimer",all_caught_up:"Tout est \xE0 jour",needs_attention:"{count, plural, one {1 t\xE2che requiert votre attention} other {# t\xE2ches requi\xE8rent votre attention}}",done_today:"Fait aujourd'hui",repeats:"R\xE9p\xE9tition",next_due:"Prochaine \xE9ch\xE9ance : {date}",clear_search:"Effacer la recherche",group_by:"Regrouper par",by_status:"Statut"},empty:{title:"Aucune t\xE2che pour l'instant",message:"Ajoutez votre premi\xE8re t\xE2che ou partez de la biblioth\xE8que de mod\xE8les de t\xE2ches m\xE9nag\xE8res courantes.",message_readonly:"Les t\xE2ches ajout\xE9es par un administrateur appara\xEEtront ici."}},Wn={categories:{hvac:"CVC",plumbing:"Plomberie",electrical:"\xC9lectricit\xE9",appliances:"\xC9lectrom\xE9nager",interior:"Int\xE9rieur",exterior:"Ext\xE9rieur",yard:"Jardin",safety:"S\xE9curit\xE9",vehicles:"V\xE9hicules"}},Zn={common:On,intervals:Un,trigger_types:Gn,notifications:jn,card:Vn,panel:qn,templates:Wn};var Lt={};P(Lt,{card:()=>Qn,common:()=>Yn,default:()=>ia,intervals:()=>Jn,notifications:()=>Kn,panel:()=>ea,templates:()=>ta,trigger_types:()=>Xn});var Yn={loading:"Caricamento...",none:"Nessuno",ungrouped:"Senza gruppo",cancel:"Annulla",invalid_date:"Data inserita non valida."},Jn={day:"Giorno",days:"Giorni",week:"Settimana",weeks:"Settimane",month:"Mese",months:"Mesi",year:"Anno",years:"Anni",every_uses:"Ogni {value} utilizzi",every_runtime:"Ogni {value} di funzionamento"},Xn={time:"Basato sul tempo",date:"Data fissa",count:"Basato sul conteggio",runtime:"Basato sul tempo di funzionamento"},Kn={when:{due:"In scadenza",overdue:"Scadute",due_and_overdue:"In scadenza e scadute"}},Qn={add_task:{added:'"{title}" aggiunta.',admin_only:"Solo gli amministratori possono aggiungere attivit\xE0.",default_title:"Aggiungi attivit\xE0",editor_title:"Titolo (lascia vuoto per nessun titolo)",card_name:"Tasks: Aggiungi attivit\xE0",card_description:"Crea attivit\xE0 da una dashboard con il modulo completo del pannello Tasks, inclusi tipi di attivazione, gruppi e campi facoltativi"}},ea={cards:{new:{title:"Crea nuova attivit\xE0",fields:{title:{heading:"Titolo attivit\xE0"},interval_value:{heading:"Intervallo"},interval_type:{heading:"Tipo di intervallo"},last_performed:{heading:"Ultima esecuzione",helper:"Lascia vuoto per usare oggi"},anchor_date:{heading:"Data di riferimento",helper:"La pianificazione si ripete a partire da questa data fissa"},tag:{heading:"Tag"},icon:{heading:"Icona"},label:{heading:"Etichetta/e"},area:{heading:"Area"},description:{heading:"Descrizione"},trigger_type:{heading:"Tipo di attivazione"},count_entity_id:{heading:"Entit\xE0 conteggiata"},count_threshold:{heading:"Soglia di conteggio"},runtime_entity_id:{heading:"Sensore tempo di funzionamento"},runtime_threshold:{heading:"Soglia tempo di funzionamento"},group_id:{heading:"Gruppo",helper:"Scegli un gruppo o digita un nuovo nome"},notifications_enabled:{heading:"Abilita notifiche"},notification_target:{heading:"Servizio di notifica",helper:"Lascia vuoto per usare notify.notify"},notify_when:{heading:"Notifica quando"},notify_days_before_due:{heading:"Giorni prima della scadenza",helper:"Anticipo facoltativo per il promemoria di scadenza imminente"},notification_time:{heading:"Ora del giorno",helper:"Quando vengono inviate le notifiche automatiche"},notification_url:{heading:"URL da aprire",helper:"URL facoltativo per l'azione Apri della notifica"},active_months:{heading:"Mesi attivi",helper:"Le attivit\xE0 stagionali scadono solo in questi mesi (vuoto = tutto l'anno)"}},sections:{optional:"Impostazioni facoltative",notifications:"Notifiche"},actions:{add_task:"Aggiungi attivit\xE0"},alerts:{required:"Compila tutti i campi",error:"Errore durante l'aggiunta dell'attivit\xE0. Vedi la console per i dettagli."}},current:{next:"Prossima scadenza",actions:{edit:"Modifica",move:"Sposta nel gruppo"},alerts:{complete_success:'"{title}" contrassegnata come completata. La prossima scadenza \xE8 stata ricalcolata.',complete_error:"Impossibile contrassegnare l'attivit\xE0 come completata. Vedi la console per i dettagli.",remove_error:"Impossibile rimuovere l'attivit\xE0. Vedi la console per i dettagli."},filter:{templates:"Sfoglia modelli",export:"Esporta CSV",clear:"Cancella filtri"}},groups:{title:"Gruppi",fields:{new_group:{heading:"Nuovo gruppo"}},actions:{create:"Crea",rename:"Rinomina",delete:"Elimina",save:"Salva"},empty:"Nessun gruppo ancora. Creane uno per organizzare le tue attivit\xE0.",confirm_delete:'Eliminare il gruppo "{title}"? Le sue attivit\xE0 passeranno a Senza gruppo.',alerts:{error:"Impossibile creare il gruppo. Controlla la console del browser e i log di Home Assistant.",exists:'Il gruppo "{title}" esiste gi\xE0.',rename_error:"Impossibile rinominare il gruppo. Vedi la console per i dettagli.",delete_error:"Impossibile eliminare il gruppo. Vedi la console per i dettagli."},confirm_delete_title:"Elimina gruppo"}},dialog:{edit_task:{title:"Modifica attivit\xE0",fields:{interval_value:{heading:"Intervallo"},interval_type:{heading:"Tipo di intervallo"},last_performed:{heading:"Ultima esecuzione",helper:"Lascia vuoto per usare oggi"},anchor_date:{heading:"Data di riferimento",helper:"La pianificazione si ripete a partire da questa data fissa"},tag:{heading:"Tag"},icon:{heading:"Icona"},label:{heading:"Etichetta/e"},area:{heading:"Area"},trigger_type:{heading:"Tipo di attivazione"},count_entity_id:{heading:"Entit\xE0 conteggiata"},count_threshold:{heading:"Soglia di conteggio"},runtime_entity_id:{heading:"Sensore tempo di funzionamento"},runtime_threshold:{heading:"Soglia tempo di funzionamento"},title:{heading:"Titolo"},description:{heading:"Descrizione"},group_id:{heading:"Gruppo",helper:"Scegli un gruppo o digita un nuovo nome"},notifications_enabled:{heading:"Abilita notifiche"},notification_target:{heading:"Servizio di notifica",helper:"Lascia vuoto per usare notify.notify"},notify_when:{heading:"Notifica quando"},notify_days_before_due:{heading:"Giorni prima della scadenza",helper:"Anticipo facoltativo per il promemoria di scadenza imminente"},notification_time:{heading:"Ora del giorno",helper:"Quando vengono inviate le notifiche automatiche"},notification_url:{heading:"URL da aprire",helper:"URL facoltativo per l'azione Apri della notifica"},active_months:{heading:"Mesi attivi",helper:"Le attivit\xE0 stagionali scadono solo in questi mesi (vuoto = tutto l'anno)"}},sections:{optional:"Impostazioni facoltative",notifications:"Notifiche",history:"Cronologia"},actions:{cancel:"Annulla",save:"Salva",test_notification:"Invia notifica di prova"},alerts:{error:"Impossibile salvare le modifiche. Vedi la console per i dettagli.",test_error:"Impossibile inviare la notifica di prova. Vedi la console per i dettagli."}},move_task:{title:"Sposta attivit\xE0",fields:{group_id:{heading:"Gruppo"}},actions:{cancel:"Annulla",move:"Sposta"},alerts:{error:"Impossibile spostare l'attivit\xE0. Vedi la console per i dettagli."}},confirm_complete:{title:"Contrassegna attivit\xE0 come completata",message:`Contrassegnare "{title}" come completata? L'ultima esecuzione sar\xE0 reimpostata a oggi e la prossima scadenza sar\xE0 ricalcolata in base all'intervallo {interval}.`,message_progress:`Contrassegnare "{title}" come completata? L'avanzamento ({interval}) ripartir\xE0 da zero.`,note_label:"Nota (facoltativa)",actions:{confirm:"Contrassegna come completata"}},confirm_remove:{title:"Rimuovi attivit\xE0",message:`Rimuovere "{title}"? L'operazione non pu\xF2 essere annullata.`,actions:{confirm:"Rimuovi"}},templates:{title:"Modelli di attivit\xE0",search:"Cerca modelli...",import_csv:"Importa da CSV",choose_csv:"Scegli file CSV",csv_hint:"Colonne: title (obbligatoria), description, interval_value, interval_type, last_performed (AAAA-MM-GG), icon, group_id, trigger_type (time, date, count, runtime), anchor_date, active_months, count_entity_id, count_threshold, runtime_entity_id, runtime_threshold",csv_empty:"Nessuna riga importabile trovata nel file.",no_matches:"Nessun modello corrisponde alla ricerca.",import_count:"{count, plural, one {Importa 1 attivit\xE0} other {Importa # attivit\xE0}}",imported:"{count, plural, one {1 attivit\xE0 importata.} other {# attivit\xE0 importate.}}",import_failed:"Importazione non riuscita: {titles}",preview:{title:"Titolo",interval:"Intervallo",last_performed:"Ultima esecuzione",group:"Gruppo"},csv_errors:{empty_file:"Il file \xE8 vuoto.",no_title_header:'La riga di intestazione deve includere una colonna "title".',missing_title:"Riga {line}: titolo mancante.",invalid_trigger_type:'Riga {line}: trigger_type "{value}" non valido (usa time, date, count o runtime).',invalid_interval_value:'Riga {line}: interval_value "{value}" non valido.',invalid_interval_type:'Riga {line}: interval_type "{value}" non valido.',invalid_last_performed:"Riga {line}: last_performed deve essere una data reale nel formato AAAA-MM-GG.",invalid_anchor_date:"Riga {line}: un'attivit\xE0 a data fissa richiede anchor_date come data reale nel formato AAAA-MM-GG.",invalid_active_months:"Riga {line}: active_months deve contenere numeri di mese da 1 a 12.",invalid_count_entity:"Riga {line}: un'attivit\xE0 basata sul conteggio richiede count_entity_id, un'entit\xE0 acceso/spento come switch.dishwasher.",invalid_count_threshold:"Riga {line}: count_threshold deve essere un numero intero pari almeno a 1.",invalid_runtime_entity:"Riga {line}: un'attivit\xE0 basata sul tempo di funzionamento richiede runtime_entity_id, un sensore come sensor.furnace_runtime.",invalid_runtime_threshold:"Riga {line}: runtime_threshold deve essere un numero maggiore di 0."}}},toolbar:{add_task:"Aggiungi attivit\xE0",manage_groups:"Gestisci gruppi"},nav:{all_tasks:"Tutte le attivit\xE0",done_editing:"Fine"},list:{due_today:"Scade oggi",days_overdue:"{count, plural, one {1 giorno di ritardo} other {# giorni di ritardo}}",days_left:"{count, plural, one {Scade tra 1 giorno} other {# giorni rimanenti}}",search:"Cerca attivit\xE0...",all_groups:"Tutti i gruppi",overdue:"Scadute",due_soon:"In scadenza",upcoming:"In arrivo",no_tasks:"Nessuna attivit\xE0 trovata",done:"Completate",last_performed:"Ultima esecuzione",progress:"Avanzamento",history:"Cronologia",complete:"Completa",remove:"Rimuovi",all_caught_up:"Tutto in ordine",needs_attention:"{count, plural, one {1 attivit\xE0 richiede attenzione} other {# attivit\xE0 richiedono attenzione}}",done_today:"Fatte oggi",repeats:"Ripetizione",next_due:"Prossima scadenza: {date}",clear_search:"Cancella ricerca",group_by:"Raggruppa per",by_status:"Stato"},empty:{title:"Ancora nessuna attivit\xE0",message:"Aggiungi la tua prima attivit\xE0 o parti dalla libreria di modelli con le attivit\xE0 domestiche pi\xF9 comuni.",message_readonly:"Le attivit\xE0 aggiunte da un amministratore compariranno qui."}},ta={categories:{hvac:"Climatizzazione",plumbing:"Idraulica",electrical:"Impianto elettrico",appliances:"Elettrodomestici",interior:"Interni",exterior:"Esterni",yard:"Giardino",safety:"Sicurezza",vehicles:"Veicoli"}},ia={common:Yn,intervals:Jn,trigger_types:Xn,notifications:Kn,card:Qn,panel:ea,templates:ta};var Ht={};P(Ht,{card:()=>sa,common:()=>ra,default:()=>da,intervals:()=>na,notifications:()=>oa,panel:()=>la,templates:()=>ca,trigger_types:()=>aa});var ra={loading:"Laden...",none:"Geen",ungrouped:"Niet gegroepeerd",cancel:"Annuleren",invalid_date:"Ongeldige datum ingevoerd."},na={day:"Dag",days:"Dagen",week:"Week",weeks:"Weken",month:"Maand",months:"Maanden",year:"Jaar",years:"Jaren",every_uses:"Om de {value} gebruiksbeurten",every_runtime:"Om de {value} draaitijd"},aa={time:"Op basis van tijd",date:"Vaste datum",count:"Op basis van aantal",runtime:"Op basis van draaitijd"},oa={when:{due:"Op vervaldatum",overdue:"Achterstallig",due_and_overdue:"Op vervaldatum en achterstallig"}},sa={add_task:{added:'"{title}" toegevoegd.',admin_only:"Alleen beheerders kunnen taken toevoegen.",default_title:"Taak toevoegen",editor_title:"Titel (leeg laten voor geen titel)",card_name:"Tasks: Taak toevoegen",card_description:"Maak taken aan vanaf een dashboard met het volledige formulier van het Tasks-paneel, inclusief triggertypes, groepen en optionele velden"}},la={cards:{new:{title:"Nieuwe taak aanmaken",fields:{title:{heading:"Taaktitel"},interval_value:{heading:"Interval"},interval_type:{heading:"Intervaltype"},last_performed:{heading:"Laatst uitgevoerd",helper:"Laat leeg om vandaag te gebruiken"},anchor_date:{heading:"Ankerdatum",helper:"Het schema herhaalt zich vanaf deze vaste datum"},tag:{heading:"Tag"},icon:{heading:"Pictogram"},label:{heading:"Label(s)"},area:{heading:"Ruimte"},description:{heading:"Beschrijving"},trigger_type:{heading:"Triggertype"},count_entity_id:{heading:"Getelde entiteit"},count_threshold:{heading:"Teldrempel"},runtime_entity_id:{heading:"Draaitijdsensor"},runtime_threshold:{heading:"Draaitijddrempel"},group_id:{heading:"Groep",helper:"Kies een groep of typ een nieuwe naam"},notifications_enabled:{heading:"Meldingen inschakelen"},notification_target:{heading:"Meldingsservice",helper:"Laat leeg om notify.notify te gebruiken"},notify_when:{heading:"Melden wanneer"},notify_days_before_due:{heading:"Dagen v\xF3\xF3r vervaldatum",helper:"Optionele vooruitlooptijd voor de herinnering"},notification_time:{heading:"Tijdstip",helper:"Wanneer automatische meldingen worden verzonden"},notification_url:{heading:"URL openen",helper:"Optionele URL voor de Open-actie van de melding"},active_months:{heading:"Actieve maanden",helper:"Seizoenstaken zijn alleen in deze maanden verschuldigd (leeg = het hele jaar)"}},sections:{optional:"Optionele instellingen",notifications:"Meldingen"},actions:{add_task:"Taak toevoegen"},alerts:{required:"Vul alle velden in",error:"Fout bij het toevoegen van de taak. Zie de console voor details."}},current:{next:"Volgende vervaldatum",actions:{edit:"Bewerken",move:"Verplaatsen naar groep"},alerts:{complete_success:'"{title}" gemarkeerd als voltooid. De volgende vervaldatum is opnieuw berekend.',complete_error:"Kan de taak niet als voltooid markeren. Zie de console voor details.",remove_error:"Kan de taak niet verwijderen. Zie de console voor details."},filter:{templates:"Sjablonen bekijken",export:"CSV exporteren",clear:"Filters wissen"}},groups:{title:"Groepen",fields:{new_group:{heading:"Nieuwe groep"}},actions:{create:"Aanmaken",rename:"Hernoemen",delete:"Verwijderen",save:"Opslaan"},empty:"Nog geen groepen. Maak er een aan om je taken te organiseren.",confirm_delete:'Groep "{title}" verwijderen? De taken worden verplaatst naar Niet gegroepeerd.',alerts:{error:"Kan de groep niet aanmaken. Controleer de browserconsole en de Home Assistant-logboeken.",exists:'Groep "{title}" bestaat al.',rename_error:"Kan de groep niet hernoemen. Zie de console voor details.",delete_error:"Kan de groep niet verwijderen. Zie de console voor details."},confirm_delete_title:"Groep verwijderen"}},dialog:{edit_task:{title:"Taak bewerken",fields:{interval_value:{heading:"Interval"},interval_type:{heading:"Intervaltype"},last_performed:{heading:"Laatst uitgevoerd",helper:"Laat leeg om vandaag te gebruiken"},anchor_date:{heading:"Ankerdatum",helper:"Het schema herhaalt zich vanaf deze vaste datum"},tag:{heading:"Tag"},icon:{heading:"Pictogram"},label:{heading:"Label(s)"},area:{heading:"Ruimte"},trigger_type:{heading:"Triggertype"},count_entity_id:{heading:"Getelde entiteit"},count_threshold:{heading:"Teldrempel"},runtime_entity_id:{heading:"Draaitijdsensor"},runtime_threshold:{heading:"Draaitijddrempel"},title:{heading:"Titel"},description:{heading:"Beschrijving"},group_id:{heading:"Groep",helper:"Kies een groep of typ een nieuwe naam"},notifications_enabled:{heading:"Meldingen inschakelen"},notification_target:{heading:"Meldingsservice",helper:"Laat leeg om notify.notify te gebruiken"},notify_when:{heading:"Melden wanneer"},notify_days_before_due:{heading:"Dagen v\xF3\xF3r vervaldatum",helper:"Optionele vooruitlooptijd voor de herinnering"},notification_time:{heading:"Tijdstip",helper:"Wanneer automatische meldingen worden verzonden"},notification_url:{heading:"URL openen",helper:"Optionele URL voor de Open-actie van de melding"},active_months:{heading:"Actieve maanden",helper:"Seizoenstaken zijn alleen in deze maanden verschuldigd (leeg = het hele jaar)"}},sections:{optional:"Optionele instellingen",notifications:"Meldingen",history:"Geschiedenis"},actions:{cancel:"Annuleren",save:"Opslaan",test_notification:"Testmelding verzenden"},alerts:{error:"Kan de wijzigingen niet opslaan. Zie de console voor details.",test_error:"Kan de testmelding niet verzenden. Zie de console voor details."}},move_task:{title:"Taak verplaatsen",fields:{group_id:{heading:"Groep"}},actions:{cancel:"Annuleren",move:"Verplaatsen"},alerts:{error:"Kan de taak niet verplaatsen. Zie de console voor details."}},confirm_complete:{title:"Taak als voltooid markeren",message:'"{title}" als voltooid markeren? Laatst uitgevoerd wordt teruggezet naar vandaag en de volgende vervaldatum wordt opnieuw berekend op basis van het interval {interval}.',message_progress:'"{title}" als voltooid markeren? De voortgang ({interval}) begint opnieuw.',note_label:"Notitie (optioneel)",actions:{confirm:"Als voltooid markeren"}},confirm_remove:{title:"Taak verwijderen",message:'"{title}" verwijderen? Dit kan niet ongedaan worden gemaakt.',actions:{confirm:"Verwijderen"}},templates:{title:"Taaksjablonen",search:"Sjablonen zoeken...",import_csv:"Importeren uit CSV",choose_csv:"CSV-bestand kiezen",csv_hint:"Kolommen: title (verplicht), description, interval_value, interval_type, last_performed (JJJJ-MM-DD), icon, group_id, trigger_type (time, date, count, runtime), anchor_date, active_months, count_entity_id, count_threshold, runtime_entity_id, runtime_threshold",csv_empty:"Geen importeerbare rijen gevonden in het bestand.",no_matches:"Geen sjablonen gevonden voor je zoekopdracht.",import_count:"{count, plural, one {1 taak importeren} other {# taken importeren}}",imported:"{count, plural, one {1 taak ge\xEFmporteerd.} other {# taken ge\xEFmporteerd.}}",import_failed:"Importeren mislukt: {titles}",preview:{title:"Titel",interval:"Interval",last_performed:"Laatst uitgevoerd",group:"Groep"},csv_errors:{empty_file:"Het bestand is leeg.",no_title_header:'De kopregel moet een kolom "title" bevatten.',missing_title:"Regel {line}: titel ontbreekt.",invalid_trigger_type:'Regel {line}: ongeldige trigger_type "{value}" (gebruik time, date, count of runtime).',invalid_interval_value:'Regel {line}: ongeldige interval_value "{value}".',invalid_interval_type:'Regel {line}: ongeldige interval_type "{value}".',invalid_last_performed:"Regel {line}: last_performed moet een bestaande datum zijn in de notatie JJJJ-MM-DD.",invalid_anchor_date:"Regel {line}: een taak met vaste datum heeft anchor_date nodig als bestaande datum in de notatie JJJJ-MM-DD.",invalid_active_months:"Regel {line}: active_months moeten maandnummers van 1 tot en met 12 zijn.",invalid_count_entity:"Regel {line}: een taak op basis van aantal heeft count_entity_id nodig, een aan/uit-entiteit zoals switch.dishwasher.",invalid_count_threshold:"Regel {line}: count_threshold moet een geheel getal van minstens 1 zijn.",invalid_runtime_entity:"Regel {line}: een taak op basis van draaitijd heeft runtime_entity_id nodig, een sensor zoals sensor.furnace_runtime.",invalid_runtime_threshold:"Regel {line}: runtime_threshold moet een getal groter dan 0 zijn."}}},toolbar:{add_task:"Taak toevoegen",manage_groups:"Groepen beheren"},nav:{all_tasks:"Alle taken",done_editing:"Klaar"},list:{due_today:"Vervalt vandaag",days_overdue:"{count, plural, one {1 dag achterstallig} other {# dagen achterstallig}}",days_left:"{count, plural, one {Vervalt over 1 dag} other {Nog # dagen}}",search:"Taken zoeken...",all_groups:"Alle groepen",overdue:"Achterstallig",due_soon:"Vervalt binnenkort",upcoming:"Aankomend",no_tasks:"Geen taken gevonden",done:"Voltooid",last_performed:"Laatst uitgevoerd",progress:"Voortgang",history:"Geschiedenis",complete:"Voltooien",remove:"Verwijderen",all_caught_up:"Alles bijgewerkt",needs_attention:"{count, plural, one {1 taak vraagt aandacht} other {# taken vragen aandacht}}",done_today:"Vandaag gedaan",repeats:"Herhaling",next_due:"Volgende keer: {date}",clear_search:"Zoekopdracht wissen",group_by:"Groeperen op",by_status:"Status"},empty:{title:"Nog geen taken",message:"Voeg je eerste taak toe of begin met de sjabloonbibliotheek met veelvoorkomende huishoudelijke taken.",message_readonly:"Taken die een beheerder toevoegt, verschijnen hier."}},ca={categories:{hvac:"Verwarming & airco",plumbing:"Sanitair",electrical:"Elektra",appliances:"Apparaten",interior:"Binnen",exterior:"Buiten",yard:"Tuin",safety:"Veiligheid",vehicles:"Voertuigen"}},da={common:ra,intervals:na,trigger_types:aa,notifications:oa,card:sa,panel:la,templates:ca};var Bt={};P(Bt,{card:()=>ga,common:()=>ua,default:()=>va,intervals:()=>ha,notifications:()=>ma,panel:()=>fa,templates:()=>_a,trigger_types:()=>pa});var ua={loading:"\u0141adowanie...",none:"Brak",ungrouped:"Bez grupy",cancel:"Anuluj",invalid_date:"Wprowadzono nieprawid\u0142ow\u0105 dat\u0119."},ha={day:"Dzie\u0144",days:"Dni",week:"Tydzie\u0144",weeks:"Tygodnie",month:"Miesi\u0105c",months:"Miesi\u0105ce",year:"Rok",years:"Lata",every_uses:"Co {value} u\u017Cy\u0107",every_runtime:"Co {value} czasu pracy"},pa={time:"Na podstawie czasu",date:"Sta\u0142a data",count:"Na podstawie liczby u\u017Cy\u0107",runtime:"Na podstawie czasu pracy"},ma={when:{due:"Termin",overdue:"Po terminie",due_and_overdue:"Termin i po terminie"}},ga={add_task:{added:'Dodano "{title}".',admin_only:"Tylko administratorzy mog\u0105 dodawa\u0107 zadania.",default_title:"Dodaj zadanie",editor_title:"Tytu\u0142 (pozostaw puste, aby nie wy\u015Bwietla\u0107 tytu\u0142u)",card_name:"Tasks: Dodaj zadanie",card_description:"Tw\xF3rz zadania z poziomu dashboardu za pomoc\u0105 pe\u0142nego formularza panelu Tasks, w tym typ\xF3w wyzwalaczy, grup i p\xF3l opcjonalnych"}},fa={cards:{new:{title:"Utw\xF3rz nowe zadanie",fields:{title:{heading:"Tytu\u0142 zadania"},interval_value:{heading:"Interwa\u0142"},interval_type:{heading:"Typ interwa\u0142u"},last_performed:{heading:"Ostatnio wykonane",helper:"Pozostaw puste, aby u\u017Cy\u0107 dzisiejszej daty"},anchor_date:{heading:"Data odniesienia",helper:"Harmonogram powtarza si\u0119 od tej sta\u0142ej daty"},tag:{heading:"Tag"},icon:{heading:"Ikona"},label:{heading:"Etykieta(-y)"},area:{heading:"Obszar"},description:{heading:"Opis"},trigger_type:{heading:"Typ wyzwalacza"},count_entity_id:{heading:"Zliczana encja"},count_threshold:{heading:"Pr\xF3g liczby u\u017Cy\u0107"},runtime_entity_id:{heading:"Czujnik czasu pracy"},runtime_threshold:{heading:"Pr\xF3g czasu pracy"},group_id:{heading:"Grupa",helper:"Wybierz grup\u0119 lub wpisz now\u0105 nazw\u0119"},notifications_enabled:{heading:"W\u0142\u0105cz powiadomienia"},notification_target:{heading:"Us\u0142uga powiadomie\u0144",helper:"Pozostaw puste, aby u\u017Cy\u0107 notify.notify"},notify_when:{heading:"Powiadamiaj, gdy"},notify_days_before_due:{heading:"Dni przed terminem",helper:"Opcjonalne wyprzedzenie przypomnienia o zbli\u017Caj\u0105cym si\u0119 terminie"},notification_time:{heading:"Pora dnia",helper:"Kiedy wysy\u0142ane s\u0105 automatyczne powiadomienia"},notification_url:{heading:"Adres URL do otwarcia",helper:"Opcjonalny adres URL dla akcji Otw\xF3rz w powiadomieniu"},active_months:{heading:"Aktywne miesi\u0105ce",helper:"Zadania sezonowe s\u0105 wymagane tylko w tych miesi\u0105cach (puste = ca\u0142y rok)"}},sections:{optional:"Ustawienia opcjonalne",notifications:"Powiadomienia"},actions:{add_task:"Dodaj zadanie"},alerts:{required:"Wype\u0142nij wszystkie pola",error:"B\u0142\u0105d podczas dodawania zadania. Szczeg\xF3\u0142y w konsoli."}},current:{next:"Nast\u0119pny termin",actions:{edit:"Edytuj",move:"Przenie\u015B do grupy"},alerts:{complete_success:'"{title}" oznaczono jako wykonane. Nast\u0119pny termin zosta\u0142 przeliczony.',complete_error:"Nie uda\u0142o si\u0119 oznaczy\u0107 zadania jako wykonane. Szczeg\xF3\u0142y w konsoli.",remove_error:"Nie uda\u0142o si\u0119 usun\u0105\u0107 zadania. Szczeg\xF3\u0142y w konsoli."},filter:{templates:"Przegl\u0105daj szablony",export:"Eksportuj CSV",clear:"Wyczy\u015B\u0107 filtry"}},groups:{title:"Grupy",fields:{new_group:{heading:"Nowa grupa"}},actions:{create:"Utw\xF3rz",rename:"Zmie\u0144 nazw\u0119",delete:"Usu\u0144",save:"Zapisz"},empty:"Brak grup. Utw\xF3rz grup\u0119, aby uporz\u0105dkowa\u0107 zadania.",confirm_delete:'Usun\u0105\u0107 grup\u0119 "{title}"? Jej zadania trafi\u0105 do kategorii Bez grupy.',alerts:{error:"Nie uda\u0142o si\u0119 utworzy\u0107 grupy. Sprawd\u017A konsol\u0119 przegl\u0105darki i logi Home Assistant.",exists:'Grupa "{title}" ju\u017C istnieje.',rename_error:"Nie uda\u0142o si\u0119 zmieni\u0107 nazwy grupy. Szczeg\xF3\u0142y w konsoli.",delete_error:"Nie uda\u0142o si\u0119 usun\u0105\u0107 grupy. Szczeg\xF3\u0142y w konsoli."},confirm_delete_title:"Usu\u0144 grup\u0119"}},dialog:{edit_task:{title:"Edytuj zadanie",fields:{interval_value:{heading:"Interwa\u0142"},interval_type:{heading:"Typ interwa\u0142u"},last_performed:{heading:"Ostatnio wykonane",helper:"Pozostaw puste, aby u\u017Cy\u0107 dzisiejszej daty"},anchor_date:{heading:"Data odniesienia",helper:"Harmonogram powtarza si\u0119 od tej sta\u0142ej daty"},tag:{heading:"Tag"},icon:{heading:"Ikona"},label:{heading:"Etykieta(-y)"},area:{heading:"Obszar"},trigger_type:{heading:"Typ wyzwalacza"},count_entity_id:{heading:"Zliczana encja"},count_threshold:{heading:"Pr\xF3g liczby u\u017Cy\u0107"},runtime_entity_id:{heading:"Czujnik czasu pracy"},runtime_threshold:{heading:"Pr\xF3g czasu pracy"},title:{heading:"Tytu\u0142"},description:{heading:"Opis"},group_id:{heading:"Grupa",helper:"Wybierz grup\u0119 lub wpisz now\u0105 nazw\u0119"},notifications_enabled:{heading:"W\u0142\u0105cz powiadomienia"},notification_target:{heading:"Us\u0142uga powiadomie\u0144",helper:"Pozostaw puste, aby u\u017Cy\u0107 notify.notify"},notify_when:{heading:"Powiadamiaj, gdy"},notify_days_before_due:{heading:"Dni przed terminem",helper:"Opcjonalne wyprzedzenie przypomnienia o zbli\u017Caj\u0105cym si\u0119 terminie"},notification_time:{heading:"Pora dnia",helper:"Kiedy wysy\u0142ane s\u0105 automatyczne powiadomienia"},notification_url:{heading:"Adres URL do otwarcia",helper:"Opcjonalny adres URL dla akcji Otw\xF3rz w powiadomieniu"},active_months:{heading:"Aktywne miesi\u0105ce",helper:"Zadania sezonowe s\u0105 wymagane tylko w tych miesi\u0105cach (puste = ca\u0142y rok)"}},sections:{optional:"Ustawienia opcjonalne",notifications:"Powiadomienia",history:"Historia"},actions:{cancel:"Anuluj",save:"Zapisz",test_notification:"Wy\u015Blij powiadomienie testowe"},alerts:{error:"Nie uda\u0142o si\u0119 zapisa\u0107 zmian. Szczeg\xF3\u0142y w konsoli.",test_error:"Nie uda\u0142o si\u0119 wys\u0142a\u0107 powiadomienia testowego. Szczeg\xF3\u0142y w konsoli."}},move_task:{title:"Przenie\u015B zadanie",fields:{group_id:{heading:"Grupa"}},actions:{cancel:"Anuluj",move:"Przenie\u015B"},alerts:{error:"Nie uda\u0142o si\u0119 przenie\u015B\u0107 zadania. Szczeg\xF3\u0142y w konsoli."}},confirm_complete:{title:"Oznacz zadanie jako wykonane",message:'Oznaczy\u0107 "{title}" jako wykonane? Data ostatniego wykonania zostanie ustawiona na dzi\u015B, a nast\u0119pny termin zostanie przeliczony na podstawie interwa\u0142u {interval}.',message_progress:'Oznaczy\u0107 "{title}" jako wykonane? Post\u0119p ({interval}) zacznie si\u0119 od nowa.',note_label:"Notatka (opcjonalnie)",actions:{confirm:"Oznacz jako wykonane"}},confirm_remove:{title:"Usu\u0144 zadanie",message:'Usun\u0105\u0107 "{title}"? Tej operacji nie mo\u017Cna cofn\u0105\u0107.',actions:{confirm:"Usu\u0144"}},templates:{title:"Szablony zada\u0144",search:"Szukaj szablon\xF3w...",import_csv:"Importuj z CSV",choose_csv:"Wybierz plik CSV",csv_hint:"Kolumny: title (wymagana), description, interval_value, interval_type, last_performed (RRRR-MM-DD), icon, group_id, trigger_type (time, date, count, runtime), anchor_date, active_months, count_entity_id, count_threshold, runtime_entity_id, runtime_threshold",csv_empty:"Nie znaleziono wierszy do zaimportowania.",no_matches:"\u017Baden szablon nie pasuje do wyszukiwania.",import_count:"{count, plural, one {Importuj 1 zadanie} few {Importuj # zadania} many {Importuj # zada\u0144} other {Importuj # zadania}}",imported:"{count, plural, one {Zaimportowano 1 zadanie.} few {Zaimportowano # zadania.} many {Zaimportowano # zada\u0144.} other {Zaimportowano # zadania.}}",import_failed:"Nie uda\u0142o si\u0119 zaimportowa\u0107: {titles}",preview:{title:"Tytu\u0142",interval:"Interwa\u0142",last_performed:"Ostatnio wykonano",group:"Grupa"},csv_errors:{empty_file:"Plik jest pusty.",no_title_header:'Wiersz nag\u0142\xF3wka musi zawiera\u0107 kolumn\u0119 "title".',missing_title:"Wiersz {line}: brak tytu\u0142u.",invalid_trigger_type:'Wiersz {line}: nieprawid\u0142owy trigger_type "{value}" (u\u017Cyj time, date, count lub runtime).',invalid_interval_value:'Wiersz {line}: nieprawid\u0142owa warto\u015B\u0107 interval_value "{value}".',invalid_interval_type:'Wiersz {line}: nieprawid\u0142owy interval_type "{value}".',invalid_last_performed:"Wiersz {line}: last_performed musi by\u0107 istniej\u0105c\u0105 dat\u0105 w formacie RRRR-MM-DD.",invalid_anchor_date:"Wiersz {line}: zadanie ze sta\u0142\u0105 dat\u0105 wymaga anchor_date jako istniej\u0105cej daty w formacie RRRR-MM-DD.",invalid_active_months:"Wiersz {line}: active_months musz\u0105 by\u0107 numerami miesi\u0119cy od 1 do 12.",invalid_count_entity:"Wiersz {line}: zadanie oparte na liczbie u\u017Cy\u0107 wymaga count_entity_id, encji typu w\u0142\u0105cz/wy\u0142\u0105cz, np. switch.dishwasher.",invalid_count_threshold:"Wiersz {line}: count_threshold musi by\u0107 liczb\u0105 ca\u0142kowit\u0105 nie mniejsz\u0105 ni\u017C 1.",invalid_runtime_entity:"Wiersz {line}: zadanie oparte na czasie pracy wymaga runtime_entity_id, czujnika, np. sensor.furnace_runtime.",invalid_runtime_threshold:"Wiersz {line}: runtime_threshold musi by\u0107 liczb\u0105 wi\u0119ksz\u0105 od 0."}}},toolbar:{add_task:"Dodaj zadanie",manage_groups:"Zarz\u0105dzaj grupami"},nav:{all_tasks:"Wszystkie zadania",done_editing:"Gotowe"},list:{due_today:"Termin dzisiaj",days_overdue:"{count, plural, one {1 dzie\u0144 po terminie} few {# dni po terminie} many {# dni po terminie} other {# dnia po terminie}}",days_left:"{count, plural, one {Termin za 1 dzie\u0144} few {Zosta\u0142y # dni} many {Zosta\u0142o # dni} other {Zosta\u0142o # dnia}}",search:"Szukaj zada\u0144...",all_groups:"Wszystkie grupy",overdue:"Po terminie",due_soon:"Wkr\xF3tce termin",upcoming:"Nadchodz\u0105ce",no_tasks:"Nie znaleziono zada\u0144",done:"Wykonane",last_performed:"Ostatnio wykonane",progress:"Post\u0119p",history:"Historia",complete:"Wykonane",remove:"Usu\u0144",all_caught_up:"Wszystko zrobione",needs_attention:"{count, plural, one {1 zadanie wymaga uwagi} few {# zadania wymagaj\u0105 uwagi} many {# zada\u0144 wymaga uwagi} other {# zadania wymaga uwagi}}",done_today:"Zrobione dzisiaj",repeats:"Powtarzanie",next_due:"Nast\u0119pny termin: {date}",clear_search:"Wyczy\u015B\u0107 wyszukiwanie",group_by:"Grupuj wed\u0142ug",by_status:"Status"},empty:{title:"Brak zada\u0144",message:"Dodaj pierwsze zadanie lub zacznij od biblioteki szablon\xF3w typowych prac domowych.",message_readonly:"Zadania dodane przez administratora pojawi\u0105 si\u0119 tutaj."}},_a={categories:{hvac:"Ogrzewanie i klimatyzacja",plumbing:"Hydraulika",electrical:"Elektryka",appliances:"Sprz\u0119t AGD",interior:"Wn\u0119trze",exterior:"Na zewn\u0105trz",yard:"Ogr\xF3d",safety:"Bezpiecze\u0144stwo",vehicles:"Pojazdy"}},va={common:ua,intervals:ha,trigger_types:pa,notifications:ma,card:ga,panel:fa,templates:_a};var Nt={};P(Nt,{card:()=>ka,common:()=>ya,default:()=>Sa,intervals:()=>ba,notifications:()=>xa,panel:()=>Ta,templates:()=>Ea,trigger_types:()=>wa});var ya={loading:"Carregando...",none:"Nenhum",ungrouped:"Sem grupo",cancel:"Cancelar",invalid_date:"Data inv\xE1lida."},ba={day:"Dia",days:"Dias",week:"Semana",weeks:"Semanas",month:"M\xEAs",months:"Meses",year:"Ano",years:"Anos",every_uses:"A cada {value} usos",every_runtime:"A cada {value} de tempo de uso"},wa={time:"Por tempo",date:"Data fixa",count:"Por contagem",runtime:"Por tempo de uso"},xa={when:{due:"No vencimento",overdue:"Em atraso",due_and_overdue:"No vencimento e em atraso"}},ka={add_task:{added:'"{title}" adicionada.',admin_only:"Somente administradores podem adicionar tarefas.",default_title:"Adicionar tarefa",editor_title:"T\xEDtulo (deixe vazio para n\xE3o exibir t\xEDtulo)",card_name:"Tasks: Adicionar tarefa",card_description:"Crie tarefas a partir de um painel com o formul\xE1rio completo do painel Tasks, incluindo tipos de gatilho, grupos e campos opcionais"}},Ta={cards:{new:{title:"Criar nova tarefa",fields:{title:{heading:"T\xEDtulo da tarefa"},interval_value:{heading:"Intervalo"},interval_type:{heading:"Tipo de intervalo"},last_performed:{heading:"\xDAltima execu\xE7\xE3o",helper:"Deixe em branco para usar hoje"},anchor_date:{heading:"Data de refer\xEAncia",helper:"O agendamento se repete a partir desta data fixa"},tag:{heading:"Tag"},icon:{heading:"\xCDcone"},label:{heading:"Etiqueta(s)"},area:{heading:"\xC1rea"},description:{heading:"Descri\xE7\xE3o"},trigger_type:{heading:"Tipo de gatilho"},count_entity_id:{heading:"Entidade contada"},count_threshold:{heading:"Limite de contagem"},runtime_entity_id:{heading:"Sensor de tempo de uso"},runtime_threshold:{heading:"Limite de tempo de uso"},group_id:{heading:"Grupo",helper:"Escolha um grupo ou digite um novo nome"},notifications_enabled:{heading:"Ativar notifica\xE7\xF5es"},notification_target:{heading:"Servi\xE7o de notifica\xE7\xE3o",helper:"Deixe em branco para usar notify.notify"},notify_when:{heading:"Notificar quando"},notify_days_before_due:{heading:"Dias antes do vencimento",helper:"Anteced\xEAncia opcional do lembrete de vencimento"},notification_time:{heading:"Hor\xE1rio do dia",helper:"Quando as notifica\xE7\xF5es autom\xE1ticas s\xE3o enviadas"},notification_url:{heading:"URL para abrir",helper:"URL opcional para a a\xE7\xE3o Abrir da notifica\xE7\xE3o"},active_months:{heading:"Meses ativos",helper:"Tarefas sazonais s\xF3 vencem nesses meses (vazio = o ano todo)"}},sections:{optional:"Configura\xE7\xF5es opcionais",notifications:"Notifica\xE7\xF5es"},actions:{add_task:"Adicionar tarefa"},alerts:{required:"Preencha todos os campos",error:"Erro ao adicionar a tarefa. Veja o console para detalhes."}},current:{next:"Pr\xF3ximo vencimento",actions:{edit:"Editar",move:"Mover para grupo"},alerts:{complete_success:'"{title}" marcada como conclu\xEDda. O pr\xF3ximo vencimento foi recalculado.',complete_error:"Falha ao marcar a tarefa como conclu\xEDda. Veja o console para detalhes.",remove_error:"Falha ao remover a tarefa. Veja o console para detalhes."},filter:{templates:"Explorar modelos",export:"Exportar CSV",clear:"Limpar filtros"}},groups:{title:"Grupos",fields:{new_group:{heading:"Novo grupo"}},actions:{create:"Criar",rename:"Renomear",delete:"Excluir",save:"Salvar"},empty:"Nenhum grupo ainda. Crie um para organizar suas tarefas.",confirm_delete:'Excluir o grupo "{title}"? Suas tarefas ir\xE3o para Sem grupo.',alerts:{error:"Falha ao criar o grupo. Verifique o console do navegador e os logs do Home Assistant.",exists:'O grupo "{title}" j\xE1 existe.',rename_error:"Falha ao renomear o grupo. Veja o console para detalhes.",delete_error:"Falha ao excluir o grupo. Veja o console para detalhes."},confirm_delete_title:"Excluir grupo"}},dialog:{edit_task:{title:"Editar tarefa",fields:{interval_value:{heading:"Intervalo"},interval_type:{heading:"Tipo de intervalo"},last_performed:{heading:"\xDAltima execu\xE7\xE3o",helper:"Deixe em branco para usar hoje"},anchor_date:{heading:"Data de refer\xEAncia",helper:"O agendamento se repete a partir desta data fixa"},tag:{heading:"Tag"},icon:{heading:"\xCDcone"},label:{heading:"Etiqueta(s)"},area:{heading:"\xC1rea"},trigger_type:{heading:"Tipo de gatilho"},count_entity_id:{heading:"Entidade contada"},count_threshold:{heading:"Limite de contagem"},runtime_entity_id:{heading:"Sensor de tempo de uso"},runtime_threshold:{heading:"Limite de tempo de uso"},title:{heading:"T\xEDtulo"},description:{heading:"Descri\xE7\xE3o"},group_id:{heading:"Grupo",helper:"Escolha um grupo ou digite um novo nome"},notifications_enabled:{heading:"Ativar notifica\xE7\xF5es"},notification_target:{heading:"Servi\xE7o de notifica\xE7\xE3o",helper:"Deixe em branco para usar notify.notify"},notify_when:{heading:"Notificar quando"},notify_days_before_due:{heading:"Dias antes do vencimento",helper:"Anteced\xEAncia opcional do lembrete de vencimento"},notification_time:{heading:"Hor\xE1rio do dia",helper:"Quando as notifica\xE7\xF5es autom\xE1ticas s\xE3o enviadas"},notification_url:{heading:"URL para abrir",helper:"URL opcional para a a\xE7\xE3o Abrir da notifica\xE7\xE3o"},active_months:{heading:"Meses ativos",helper:"Tarefas sazonais s\xF3 vencem nesses meses (vazio = o ano todo)"}},sections:{optional:"Configura\xE7\xF5es opcionais",notifications:"Notifica\xE7\xF5es",history:"Hist\xF3rico"},actions:{cancel:"Cancelar",save:"Salvar",test_notification:"Enviar notifica\xE7\xE3o de teste"},alerts:{error:"Falha ao salvar as altera\xE7\xF5es. Veja o console para detalhes.",test_error:"Falha ao enviar a notifica\xE7\xE3o de teste. Veja o console para detalhes."}},move_task:{title:"Mover tarefa",fields:{group_id:{heading:"Grupo"}},actions:{cancel:"Cancelar",move:"Mover"},alerts:{error:"Falha ao mover a tarefa. Veja o console para detalhes."}},confirm_complete:{title:"Marcar tarefa como conclu\xEDda",message:'Marcar "{title}" como conclu\xEDda? A \xFAltima execu\xE7\xE3o ser\xE1 redefinida para hoje e o pr\xF3ximo vencimento ser\xE1 recalculado com base no intervalo de {interval}.',message_progress:'Marcar "{title}" como conclu\xEDda? O progresso ({interval}) recome\xE7ar\xE1 do zero.',note_label:"Nota (opcional)",actions:{confirm:"Marcar como conclu\xEDda"}},confirm_remove:{title:"Remover tarefa",message:'Remover "{title}"? Isso n\xE3o pode ser desfeito.',actions:{confirm:"Remover"}},templates:{title:"Modelos de tarefas",search:"Pesquisar modelos...",import_csv:"Importar de CSV",choose_csv:"Escolher arquivo CSV",csv_hint:"Colunas: title (obrigat\xF3ria), description, interval_value, interval_type, last_performed (AAAA-MM-DD), icon, group_id, trigger_type (time, date, count, runtime), anchor_date, active_months, count_entity_id, count_threshold, runtime_entity_id, runtime_threshold",csv_empty:"Nenhuma linha import\xE1vel encontrada no arquivo.",no_matches:"Nenhum modelo corresponde \xE0 sua pesquisa.",import_count:"{count, plural, one {Importar 1 tarefa} other {Importar # tarefas}}",imported:"{count, plural, one {1 tarefa importada.} other {# tarefas importadas.}}",import_failed:"Falha ao importar: {titles}",preview:{title:"T\xEDtulo",interval:"Intervalo",last_performed:"\xDAltima execu\xE7\xE3o",group:"Grupo"},csv_errors:{empty_file:"O arquivo est\xE1 vazio.",no_title_header:'A linha de cabe\xE7alho deve incluir uma coluna "title".',missing_title:"Linha {line}: t\xEDtulo ausente.",invalid_trigger_type:'Linha {line}: trigger_type "{value}" inv\xE1lido (use time, date, count ou runtime).',invalid_interval_value:'Linha {line}: interval_value "{value}" inv\xE1lido.',invalid_interval_type:'Linha {line}: interval_type "{value}" inv\xE1lido.',invalid_last_performed:"Linha {line}: last_performed deve ser uma data v\xE1lida no formato AAAA-MM-DD.",invalid_anchor_date:"Linha {line}: uma tarefa de data fixa precisa de anchor_date como uma data v\xE1lida no formato AAAA-MM-DD.",invalid_active_months:"Linha {line}: active_months devem ser n\xFAmeros de m\xEAs de 1 a 12.",invalid_count_entity:"Linha {line}: uma tarefa por contagem precisa de count_entity_id, uma entidade liga/desliga como switch.dishwasher.",invalid_count_threshold:"Linha {line}: count_threshold deve ser um n\xFAmero inteiro de pelo menos 1.",invalid_runtime_entity:"Linha {line}: uma tarefa por tempo de uso precisa de runtime_entity_id, um sensor como sensor.furnace_runtime.",invalid_runtime_threshold:"Linha {line}: runtime_threshold deve ser um n\xFAmero maior que 0."}}},toolbar:{add_task:"Adicionar tarefa",manage_groups:"Gerenciar grupos"},nav:{all_tasks:"Todas as tarefas",done_editing:"Concluir"},list:{due_today:"Vence hoje",days_overdue:"{count, plural, one {1 dia de atraso} other {# dias de atraso}}",days_left:"{count, plural, one {Vence em 1 dia} other {Faltam # dias}}",search:"Pesquisar tarefas...",all_groups:"Todos os grupos",overdue:"Atrasadas",due_soon:"Vence em breve",upcoming:"Pr\xF3ximas",no_tasks:"Nenhuma tarefa encontrada",done:"Conclu\xEDdas",last_performed:"\xDAltima execu\xE7\xE3o",progress:"Progresso",history:"Hist\xF3rico",complete:"Concluir",remove:"Remover",all_caught_up:"Tudo em dia",needs_attention:"{count, plural, one {1 tarefa precisa de aten\xE7\xE3o} other {# tarefas precisam de aten\xE7\xE3o}}",done_today:"Feito hoje",repeats:"Repete",next_due:"Pr\xF3ximo vencimento: {date}",clear_search:"Limpar busca",group_by:"Agrupar por",by_status:"Status"},empty:{title:"Nenhuma tarefa ainda",message:"Adicione sua primeira tarefa ou comece pela biblioteca de modelos de tarefas dom\xE9sticas comuns.",message_readonly:"As tarefas adicionadas por um administrador aparecer\xE3o aqui."}},Ea={categories:{hvac:"Climatiza\xE7\xE3o",plumbing:"Hidr\xE1ulica",electrical:"El\xE9trica",appliances:"Eletrodom\xE9sticos",interior:"Interior",exterior:"Exterior",yard:"Jardim",safety:"Seguran\xE7a",vehicles:"Ve\xEDculos"}},Sa={common:ya,intervals:ba,trigger_types:wa,notifications:xa,card:ka,panel:Ta,templates:Ea};var Mt={};P(Mt,{card:()=>za,common:()=>Aa,default:()=>La,intervals:()=>$a,notifications:()=>Ca,panel:()=>Ra,templates:()=>Ia,trigger_types:()=>Da});var Aa={loading:"\u6B63\u5728\u52A0\u8F7D\u2026",none:"\u65E0",ungrouped:"\u672A\u5206\u7EC4",cancel:"\u53D6\u6D88",invalid_date:"\u8F93\u5165\u7684\u65E5\u671F\u65E0\u6548\u3002"},$a={day:"\u5929",days:"\u5929",week:"\u5468",weeks:"\u5468",month:"\u4E2A\u6708",months:"\u4E2A\u6708",year:"\u5E74",years:"\u5E74",every_uses:"\u6BCF\u4F7F\u7528 {value} \u6B21",every_runtime:"\u8FD0\u884C\u65F6\u957F\u6BCF\u6EE1 {value}"},Da={time:"\u6309\u65F6\u95F4",date:"\u56FA\u5B9A\u65E5\u671F",count:"\u6309\u4F7F\u7528\u6B21\u6570",runtime:"\u6309\u8FD0\u884C\u65F6\u957F"},Ca={when:{due:"\u5230\u671F\u65F6",overdue:"\u903E\u671F\u65F6",due_and_overdue:"\u5230\u671F\u548C\u903E\u671F\u65F6"}},za={add_task:{added:"\u5DF2\u6DFB\u52A0\u201C{title}\u201D\u3002",admin_only:"\u53EA\u6709\u7BA1\u7406\u5458\u53EF\u4EE5\u6DFB\u52A0\u4EFB\u52A1\u3002",default_title:"\u6DFB\u52A0\u4EFB\u52A1",editor_title:"\u6807\u9898\uFF08\u7559\u7A7A\u5219\u4E0D\u663E\u793A\u6807\u9898\uFF09",card_name:"Tasks\uFF1A\u6DFB\u52A0\u4EFB\u52A1",card_description:"\u5728\u4EEA\u8868\u677F\u4E0A\u76F4\u63A5\u521B\u5EFA\u4EFB\u52A1\uFF0C\u4F7F\u7528 Tasks \u9762\u677F\u7684\u5B8C\u6574\u6DFB\u52A0\u4EFB\u52A1\u8868\u5355\uFF0C\u5305\u62EC\u89E6\u53D1\u7C7B\u578B\u3001\u5206\u7EC4\u548C\u53EF\u9009\u5B57\u6BB5"}},Ra={cards:{new:{title:"\u65B0\u5EFA\u4EFB\u52A1",fields:{title:{heading:"\u4EFB\u52A1\u6807\u9898"},interval_value:{heading:"\u95F4\u9694"},interval_type:{heading:"\u95F4\u9694\u5355\u4F4D"},last_performed:{heading:"\u4E0A\u6B21\u6267\u884C",helper:"\u7559\u7A7A\u5219\u4F7F\u7528\u4ECA\u5929"},anchor_date:{heading:"\u57FA\u51C6\u65E5\u671F",helper:"\u4ECE\u8FD9\u4E2A\u56FA\u5B9A\u65E5\u671F\u5F00\u59CB\u6309\u5468\u671F\u91CD\u590D"},tag:{heading:"NFC \u6807\u7B7E"},icon:{heading:"\u56FE\u6807"},label:{heading:"\u6807\u7B7E"},area:{heading:"\u533A\u57DF"},description:{heading:"\u63CF\u8FF0"},trigger_type:{heading:"\u89E6\u53D1\u7C7B\u578B"},count_entity_id:{heading:"\u8BA1\u6570\u5B9E\u4F53"},count_threshold:{heading:"\u8BA1\u6570\u9608\u503C"},runtime_entity_id:{heading:"\u8FD0\u884C\u65F6\u957F\u4F20\u611F\u5668"},runtime_threshold:{heading:"\u8FD0\u884C\u65F6\u957F\u9608\u503C"},group_id:{heading:"\u5206\u7EC4",helper:"\u9009\u62E9\u4E00\u4E2A\u5206\u7EC4\uFF0C\u6216\u8F93\u5165\u65B0\u5206\u7EC4\u7684\u540D\u79F0"},notifications_enabled:{heading:"\u542F\u7528\u901A\u77E5"},notification_target:{heading:"\u901A\u77E5\u670D\u52A1",helper:"\u7559\u7A7A\u5219\u4F7F\u7528 notify.notify"},notify_when:{heading:"\u901A\u77E5\u65F6\u673A"},notify_days_before_due:{heading:"\u63D0\u524D\u5929\u6570",helper:"\u53EF\u9009\uFF0C\u5728\u5230\u671F\u524D\u51E0\u5929\u53D1\u9001\u63D0\u9192"},notification_time:{heading:"\u901A\u77E5\u65F6\u95F4",helper:"\u81EA\u52A8\u901A\u77E5\u7684\u53D1\u9001\u65F6\u95F4"},notification_url:{heading:"\u6253\u5F00\u94FE\u63A5",helper:"\u53EF\u9009\uFF0C\u901A\u77E5\u4E2D\u201C\u6253\u5F00\u201D\u64CD\u4F5C\u6240\u7528\u7684\u94FE\u63A5"},active_months:{heading:"\u751F\u6548\u6708\u4EFD",helper:"\u5B63\u8282\u6027\u4EFB\u52A1\u53EA\u5728\u8FD9\u4E9B\u6708\u4EFD\u5230\u671F\uFF08\u7559\u7A7A = \u5168\u5E74\uFF09"}},sections:{optional:"\u53EF\u9009\u8BBE\u7F6E",notifications:"\u901A\u77E5"},actions:{add_task:"\u6DFB\u52A0\u4EFB\u52A1"},alerts:{required:"\u8BF7\u586B\u5199\u6240\u6709\u5B57\u6BB5",error:"\u6DFB\u52A0\u4EFB\u52A1\u65F6\u51FA\u9519\u3002\u8BE6\u60C5\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\u3002"}},current:{next:"\u4E0B\u6B21\u5230\u671F",actions:{edit:"\u7F16\u8F91",move:"\u79FB\u81F3\u5206\u7EC4"},alerts:{complete_success:"\u5DF2\u5C06\u201C{title}\u201D\u6807\u8BB0\u4E3A\u5B8C\u6210\uFF0C\u5E76\u91CD\u65B0\u8BA1\u7B97\u4E86\u4E0B\u6B21\u5230\u671F\u65E5\u671F\u3002",complete_error:"\u65E0\u6CD5\u5C06\u4EFB\u52A1\u6807\u8BB0\u4E3A\u5B8C\u6210\u3002\u8BE6\u60C5\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\u3002",remove_error:"\u65E0\u6CD5\u79FB\u9664\u4EFB\u52A1\u3002\u8BE6\u60C5\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\u3002"},filter:{templates:"\u6D4F\u89C8\u6A21\u677F",export:"\u5BFC\u51FA CSV",clear:"\u6E05\u9664\u7B5B\u9009"}},groups:{title:"\u5206\u7EC4",fields:{new_group:{heading:"\u65B0\u5206\u7EC4"}},actions:{create:"\u521B\u5EFA",rename:"\u91CD\u547D\u540D",delete:"\u5220\u9664",save:"\u4FDD\u5B58"},empty:"\u8FD8\u6CA1\u6709\u5206\u7EC4\u3002\u521B\u5EFA\u4E00\u4E2A\u5206\u7EC4\u6765\u6574\u7406\u60A8\u7684\u4EFB\u52A1\u3002",confirm_delete:"\u5220\u9664\u5206\u7EC4\u201C{title}\u201D\uFF1F\u5176\u4E2D\u7684\u4EFB\u52A1\u5C06\u79FB\u81F3\u201C\u672A\u5206\u7EC4\u201D\u3002",alerts:{error:"\u65E0\u6CD5\u521B\u5EFA\u5206\u7EC4\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u63A7\u5236\u53F0\u548C Home Assistant \u65E5\u5FD7\u3002",exists:"\u5206\u7EC4\u201C{title}\u201D\u5DF2\u5B58\u5728\u3002",rename_error:"\u65E0\u6CD5\u91CD\u547D\u540D\u5206\u7EC4\u3002\u8BE6\u60C5\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\u3002",delete_error:"\u65E0\u6CD5\u5220\u9664\u5206\u7EC4\u3002\u8BE6\u60C5\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\u3002"},confirm_delete_title:"\u5220\u9664\u5206\u7EC4"}},dialog:{edit_task:{title:"\u7F16\u8F91\u4EFB\u52A1",fields:{interval_value:{heading:"\u95F4\u9694"},interval_type:{heading:"\u95F4\u9694\u5355\u4F4D"},last_performed:{heading:"\u4E0A\u6B21\u6267\u884C",helper:"\u7559\u7A7A\u5219\u4F7F\u7528\u4ECA\u5929"},anchor_date:{heading:"\u57FA\u51C6\u65E5\u671F",helper:"\u4ECE\u8FD9\u4E2A\u56FA\u5B9A\u65E5\u671F\u5F00\u59CB\u6309\u5468\u671F\u91CD\u590D"},tag:{heading:"NFC \u6807\u7B7E"},icon:{heading:"\u56FE\u6807"},label:{heading:"\u6807\u7B7E"},area:{heading:"\u533A\u57DF"},trigger_type:{heading:"\u89E6\u53D1\u7C7B\u578B"},count_entity_id:{heading:"\u8BA1\u6570\u5B9E\u4F53"},count_threshold:{heading:"\u8BA1\u6570\u9608\u503C"},runtime_entity_id:{heading:"\u8FD0\u884C\u65F6\u957F\u4F20\u611F\u5668"},runtime_threshold:{heading:"\u8FD0\u884C\u65F6\u957F\u9608\u503C"},title:{heading:"\u6807\u9898"},description:{heading:"\u63CF\u8FF0"},group_id:{heading:"\u5206\u7EC4",helper:"\u9009\u62E9\u4E00\u4E2A\u5206\u7EC4\uFF0C\u6216\u8F93\u5165\u65B0\u5206\u7EC4\u7684\u540D\u79F0"},notifications_enabled:{heading:"\u542F\u7528\u901A\u77E5"},notification_target:{heading:"\u901A\u77E5\u670D\u52A1",helper:"\u7559\u7A7A\u5219\u4F7F\u7528 notify.notify"},notify_when:{heading:"\u901A\u77E5\u65F6\u673A"},notify_days_before_due:{heading:"\u63D0\u524D\u5929\u6570",helper:"\u53EF\u9009\uFF0C\u5728\u5230\u671F\u524D\u51E0\u5929\u53D1\u9001\u63D0\u9192"},notification_time:{heading:"\u901A\u77E5\u65F6\u95F4",helper:"\u81EA\u52A8\u901A\u77E5\u7684\u53D1\u9001\u65F6\u95F4"},notification_url:{heading:"\u6253\u5F00\u94FE\u63A5",helper:"\u53EF\u9009\uFF0C\u901A\u77E5\u4E2D\u201C\u6253\u5F00\u201D\u64CD\u4F5C\u6240\u7528\u7684\u94FE\u63A5"},active_months:{heading:"\u751F\u6548\u6708\u4EFD",helper:"\u5B63\u8282\u6027\u4EFB\u52A1\u53EA\u5728\u8FD9\u4E9B\u6708\u4EFD\u5230\u671F\uFF08\u7559\u7A7A = \u5168\u5E74\uFF09"}},sections:{optional:"\u53EF\u9009\u8BBE\u7F6E",notifications:"\u901A\u77E5",history:"\u5386\u53F2\u8BB0\u5F55"},actions:{cancel:"\u53D6\u6D88",save:"\u4FDD\u5B58",test_notification:"\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5"},alerts:{error:"\u65E0\u6CD5\u4FDD\u5B58\u66F4\u6539\u3002\u8BE6\u60C5\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\u3002",test_error:"\u65E0\u6CD5\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5\u3002\u8BE6\u60C5\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\u3002"}},move_task:{title:"\u79FB\u52A8\u4EFB\u52A1",fields:{group_id:{heading:"\u5206\u7EC4"}},actions:{cancel:"\u53D6\u6D88",move:"\u79FB\u52A8"},alerts:{error:"\u65E0\u6CD5\u79FB\u52A8\u4EFB\u52A1\u3002\u8BE6\u60C5\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\u3002"}},confirm_complete:{title:"\u5C06\u4EFB\u52A1\u6807\u8BB0\u4E3A\u5B8C\u6210",message:"\u5C06\u201C{title}\u201D\u6807\u8BB0\u4E3A\u5B8C\u6210\uFF1F\u4E0A\u6B21\u6267\u884C\u65E5\u671F\u5C06\u91CD\u7F6E\u4E3A\u4ECA\u5929\uFF0C\u5E76\u6309 {interval} \u7684\u95F4\u9694\u91CD\u65B0\u8BA1\u7B97\u4E0B\u6B21\u5230\u671F\u65E5\u671F\u3002",message_progress:"\u5C06\u201C{title}\u201D\u6807\u8BB0\u4E3A\u5B8C\u6210\uFF1F\u8FDB\u5EA6\uFF08{interval}\uFF09\u5C06\u91CD\u65B0\u5F00\u59CB\u8BA1\u7B97\u3002",note_label:"\u5907\u6CE8\uFF08\u53EF\u9009\uFF09",actions:{confirm:"\u6807\u8BB0\u4E3A\u5B8C\u6210"}},confirm_remove:{title:"\u79FB\u9664\u4EFB\u52A1",message:"\u79FB\u9664\u201C{title}\u201D\uFF1F\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002",actions:{confirm:"\u79FB\u9664"}},templates:{title:"\u4EFB\u52A1\u6A21\u677F",search:"\u641C\u7D22\u6A21\u677F\u2026",import_csv:"\u4ECE CSV \u5BFC\u5165",choose_csv:"\u9009\u62E9 CSV \u6587\u4EF6",csv_hint:"\u5217\uFF1Atitle\uFF08\u5FC5\u586B\uFF09\u3001description\u3001interval_value\u3001interval_type\u3001last_performed\uFF08YYYY-MM-DD\uFF09\u3001icon\u3001group_id\u3001trigger_type\uFF08time\u3001date\u3001count\u3001runtime\uFF09\u3001anchor_date\u3001active_months\u3001count_entity_id\u3001count_threshold\u3001runtime_entity_id\u3001runtime_threshold",csv_empty:"\u6587\u4EF6\u4E2D\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u884C\u3002",no_matches:"\u6CA1\u6709\u4E0E\u641C\u7D22\u5185\u5BB9\u5339\u914D\u7684\u6A21\u677F\u3002",import_count:"{count, plural, other {\u5BFC\u5165 # \u4E2A\u4EFB\u52A1}}",imported:"{count, plural, other {\u5DF2\u5BFC\u5165 # \u4E2A\u4EFB\u52A1\u3002}}",import_failed:"\u5BFC\u5165\u5931\u8D25\uFF1A{titles}",preview:{title:"\u6807\u9898",interval:"\u95F4\u9694",last_performed:"\u4E0A\u6B21\u6267\u884C",group:"\u5206\u7EC4"},csv_errors:{empty_file:"\u6587\u4EF6\u4E3A\u7A7A\u3002",no_title_header:"\u6807\u9898\u884C\u5FC5\u987B\u5305\u542B\u201Ctitle\u201D\u5217\u3002",missing_title:"\u7B2C {line} \u884C\uFF1A\u7F3A\u5C11\u6807\u9898\u3002",invalid_trigger_type:"\u7B2C {line} \u884C\uFF1Atrigger_type\u201C{value}\u201D\u65E0\u6548\uFF08\u53EF\u7528 time\u3001date\u3001count \u6216 runtime\uFF09\u3002",invalid_interval_value:"\u7B2C {line} \u884C\uFF1Ainterval_value\u201C{value}\u201D\u65E0\u6548\u3002",invalid_interval_type:"\u7B2C {line} \u884C\uFF1Ainterval_type\u201C{value}\u201D\u65E0\u6548\u3002",invalid_last_performed:"\u7B2C {line} \u884C\uFF1Alast_performed \u5FC5\u987B\u662F YYYY-MM-DD \u683C\u5F0F\u7684\u6709\u6548\u65E5\u671F\u3002",invalid_anchor_date:"\u7B2C {line} \u884C\uFF1A\u56FA\u5B9A\u65E5\u671F\u4EFB\u52A1\u9700\u8981 anchor_date\uFF0C\u4E14\u5FC5\u987B\u662F YYYY-MM-DD \u683C\u5F0F\u7684\u6709\u6548\u65E5\u671F\u3002",invalid_active_months:"\u7B2C {line} \u884C\uFF1Aactive_months \u5FC5\u987B\u662F 1 \u5230 12 \u7684\u6708\u4EFD\u6570\u5B57\u3002",invalid_count_entity:"\u7B2C {line} \u884C\uFF1A\u6309\u4F7F\u7528\u6B21\u6570\u7684\u4EFB\u52A1\u9700\u8981 count_entity_id\uFF0C\u5373\u5F00/\u5173\u7C7B\u5B9E\u4F53\uFF0C\u4F8B\u5982 switch.dishwasher\u3002",invalid_count_threshold:"\u7B2C {line} \u884C\uFF1Acount_threshold \u5FC5\u987B\u662F\u4E0D\u5C0F\u4E8E 1 \u7684\u6574\u6570\u3002",invalid_runtime_entity:"\u7B2C {line} \u884C\uFF1A\u6309\u8FD0\u884C\u65F6\u957F\u7684\u4EFB\u52A1\u9700\u8981 runtime_entity_id\uFF0C\u5373\u4F20\u611F\u5668\uFF0C\u4F8B\u5982 sensor.furnace_runtime\u3002",invalid_runtime_threshold:"\u7B2C {line} \u884C\uFF1Aruntime_threshold \u5FC5\u987B\u662F\u5927\u4E8E 0 \u7684\u6570\u5B57\u3002"}}},toolbar:{add_task:"\u6DFB\u52A0\u4EFB\u52A1",manage_groups:"\u7BA1\u7406\u5206\u7EC4"},nav:{all_tasks:"\u5168\u90E8\u4EFB\u52A1",done_editing:"\u5B8C\u6210"},list:{due_today:"\u4ECA\u5929\u5230\u671F",days_overdue:"{count, plural, other {\u5DF2\u903E\u671F # \u5929}}",days_left:"{count, plural, other {\u8FD8\u5269 # \u5929}}",search:"\u641C\u7D22\u4EFB\u52A1\u2026",all_groups:"\u5168\u90E8\u5206\u7EC4",overdue:"\u5DF2\u903E\u671F",due_soon:"\u5373\u5C06\u5230\u671F",upcoming:"\u7A0D\u540E\u5230\u671F",no_tasks:"\u672A\u627E\u5230\u4EFB\u52A1",done:"\u5DF2\u5B8C\u6210",last_performed:"\u4E0A\u6B21\u6267\u884C",progress:"\u8FDB\u5EA6",history:"\u5386\u53F2\u8BB0\u5F55",complete:"\u5B8C\u6210",remove:"\u79FB\u9664",all_caught_up:"\u6240\u6709\u4EFB\u52A1\u90FD\u5DF2\u5904\u7406\u5B8C\u6BD5",needs_attention:"{count, plural, other {# \u4E2A\u4EFB\u52A1\u9700\u8981\u5904\u7406}}",done_today:"\u4ECA\u5929\u5DF2\u5B8C\u6210",repeats:"\u91CD\u590D\u5468\u671F",next_due:"\u4E0B\u6B21\u5230\u671F\uFF1A{date}",clear_search:"\u6E05\u9664\u641C\u7D22",group_by:"\u5206\u7EC4\u65B9\u5F0F",by_status:"\u72B6\u6001"},empty:{title:"\u8FD8\u6CA1\u6709\u4EFB\u52A1",message:"\u6DFB\u52A0\u60A8\u7684\u7B2C\u4E00\u4E2A\u4EFB\u52A1\uFF0C\u6216\u4ECE\u5E38\u89C1\u5BB6\u52A1\u4EFB\u52A1\u7684\u6A21\u677F\u5E93\u5F00\u59CB\u3002",message_readonly:"\u7BA1\u7406\u5458\u6DFB\u52A0\u7684\u4EFB\u52A1\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002"}},Ia={categories:{hvac:"\u6696\u901A\u7A7A\u8C03",plumbing:"\u7ED9\u6392\u6C34",electrical:"\u7535\u6C14",appliances:"\u5BB6\u7528\u7535\u5668",interior:"\u5BA4\u5185",exterior:"\u5BA4\u5916",yard:"\u5EAD\u9662\u4E0E\u82B1\u56ED",safety:"\u5B89\u5168",vehicles:"\u8F66\u8F86"}},La={common:Aa,intervals:$a,trigger_types:Da,notifications:Ca,card:za,panel:Ra,templates:Ia};var qe=Reflect.apply,Ha=Function.prototype.bind,Ba=Array.prototype.slice,Na=JSON.stringify,Ma=Object.create,Pa=Object.defineProperty,Ri=Object.setPrototypeOf;function We(e,i){let t=i&&i.cache?i.cache:Va,r=i&&i.serializer?i.serializer:Hi;return(i&&i.strategy?i.strategy:Oa)(e,{cache:t,serializer:r})}function Fa(e){return e==null||typeof e=="number"||typeof e=="boolean"}function Ii(e,i,t,r){let n=Fa(r)?r:t(r),a=i.get(n);return typeof a>"u"&&(a=qe(e,this,[r]),i.set(n,a)),a}function Li(e,i,t){let r=qe(Ba,arguments,[3]);t===Hi&&Ri(r,null);let n=t(r),a=i.get(n);return typeof a>"u"&&(a=qe(e,this,r),i.set(n,a)),a}function Pt(e,i,t,r,n){return qe(Ha,t,[i,e,r,n])}function Oa(e,i){let t=e.length===1?Ii:Li;return Pt(e,this,t,i.cache.create(),i.serializer)}function Ua(e,i){return Pt(e,this,Li,i.cache.create(),i.serializer)}function Ga(e,i){return Pt(e,this,Ii,i.cache.create(),i.serializer)}var Hi=function(){return Ri(arguments,null),Na(arguments)},ja=class{constructor(){Pa(this,"cache",{__proto__:null,value:Ma(null),writable:!0,enumerable:!0,configurable:!0})}get(e){return this.cache[e]}set(e,i){this.cache[e]=i}},Va={create:function(){return new ja}},Ze={variadic:Ua,monadic:Ga};var qa=/(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;function Pi(e){let i={};return e.replace(qa,t=>{let r=t.length;switch(t[0]){case"G":i.era=r===4?"long":r===5?"narrow":"short";break;case"y":i.year=r===2?"2-digit":"numeric";break;case"Y":case"u":case"U":case"r":throw new RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");case"q":case"Q":throw new RangeError("`q/Q` (quarter) patterns are not supported");case"M":case"L":i.month=["numeric","2-digit","short","long","narrow"][r-1];break;case"w":case"W":throw new RangeError("`w/W` (week) patterns are not supported");case"d":i.day=["numeric","2-digit"][r-1];break;case"D":case"F":case"g":throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");case"E":i.weekday=r===4?"long":r===5?"narrow":"short";break;case"e":if(r<4)throw new RangeError("`e..eee` (weekday) patterns are not supported");i.weekday=["short","long","narrow","short"][r-3];break;case"c":if(r<4)throw new RangeError("`c..ccc` (weekday) patterns are not supported");i.weekday=["short","long","narrow","short"][r-3];break;case"a":i.hour12=!0;break;case"b":case"B":throw new RangeError("`b/B` (period) patterns are not supported, use `a` instead");case"h":i.hourCycle="h12",i.hour=["numeric","2-digit"][r-1];break;case"H":i.hourCycle="h23",i.hour=["numeric","2-digit"][r-1];break;case"K":i.hourCycle="h11",i.hour=["numeric","2-digit"][r-1];break;case"k":i.hourCycle="h24",i.hour=["numeric","2-digit"][r-1];break;case"j":case"J":case"C":throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");case"m":i.minute=["numeric","2-digit"][r-1];break;case"s":i.second=["numeric","2-digit"][r-1];break;case"S":case"A":throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead");case"z":i.timeZoneName=r<4?"short":"long";break;case"Z":case"O":case"v":case"V":case"X":case"x":throw new RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead")}return""}),i}var Wa=/[\t-\r \x85\u200E\u200F\u2028\u2029]/i;function Fi(e){if(e.length===0)throw new Error("Number skeleton cannot be empty");let i=e.split(Wa).filter(r=>r.length>0),t=[];for(let r of i){let n=r.split("/");if(n.length===0)throw new Error("Invalid number skeleton");let[a,...o]=n;for(let l of o)if(l.length===0)throw new Error("Invalid number skeleton");t.push({stem:a,options:o})}return t}function Za(e){return e.replace(/^(.*?)-/,"")}var Bi=/^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g,Oi=/^(@+)?(\+|#+)?[rs]?$/g,Ya=/(\*)(0+)|(#+)(0+)|(0+)/g,Ui=/^(0+)$/;function Ni(e){let i={};return e[e.length-1]==="r"?i.roundingPriority="morePrecision":e[e.length-1]==="s"&&(i.roundingPriority="lessPrecision"),e.replace(Oi,function(t,r,n){return typeof n!="string"?(i.minimumSignificantDigits=r.length,i.maximumSignificantDigits=r.length):n==="+"?i.minimumSignificantDigits=r.length:r[0]==="#"?i.maximumSignificantDigits=r.length:(i.minimumSignificantDigits=r.length,i.maximumSignificantDigits=r.length+(typeof n=="string"?n.length:0)),""}),i}function Gi(e){switch(e){case"sign-auto":return{signDisplay:"auto"};case"sign-accounting":case"()":return{currencySign:"accounting"};case"sign-always":case"+!":return{signDisplay:"always"};case"sign-accounting-always":case"()!":return{signDisplay:"always",currencySign:"accounting"};case"sign-except-zero":case"+?":return{signDisplay:"exceptZero"};case"sign-accounting-except-zero":case"()?":return{signDisplay:"exceptZero",currencySign:"accounting"};case"sign-never":case"+_":return{signDisplay:"never"}}}function Ja(e){let i;if(e[0]==="E"&&e[1]==="E"?(i={notation:"engineering"},e=e.slice(2)):e[0]==="E"&&(i={notation:"scientific"},e=e.slice(1)),i){let t=e.slice(0,2);if(t==="+!"?(i.signDisplay="always",e=e.slice(2)):t==="+?"&&(i.signDisplay="exceptZero",e=e.slice(2)),!Ui.test(e))throw new Error("Malformed concise eng/scientific notation");i.minimumIntegerDigits=e.length}return i}function Mi(e){let i={},t=Gi(e);return t||i}function ji(e){let i={};for(let t of e){switch(t.stem){case"percent":case"%":i.style="percent";continue;case"%x100":i.style="percent",i.scale=100;continue;case"currency":i.style="currency",i.currency=t.options[0];continue;case"group-off":case",_":i.useGrouping=!1;continue;case"precision-integer":case".":i.maximumFractionDigits=0;continue;case"measure-unit":i.style="unit",i.unit=Za(t.options[0]);continue;case"unit":i.style="unit",i.unit=t.options[0];continue;case"compact-short":case"K":i.notation="compact",i.compactDisplay="short";continue;case"compact-long":case"KK":i.notation="compact",i.compactDisplay="long";continue;case"scientific":i={...i,notation:"scientific",...t.options.reduce((a,o)=>({...a,...Mi(o)}),{})};continue;case"engineering":i={...i,notation:"engineering",...t.options.reduce((a,o)=>({...a,...Mi(o)}),{})};continue;case"notation-simple":i.notation="standard";continue;case"unit-width-narrow":i.currencyDisplay="narrowSymbol",i.unitDisplay="narrow";continue;case"unit-width-short":i.currencyDisplay="code",i.unitDisplay="short";continue;case"unit-width-full-name":i.currencyDisplay="name",i.unitDisplay="long";continue;case"unit-width-iso-code":i.currencyDisplay="symbol";continue;case"scale":i.scale=parseFloat(t.options[0]);continue;case"rounding-mode-floor":i.roundingMode="floor";continue;case"rounding-mode-ceiling":i.roundingMode="ceil";continue;case"rounding-mode-down":i.roundingMode="trunc";continue;case"rounding-mode-up":i.roundingMode="expand";continue;case"rounding-mode-half-even":i.roundingMode="halfEven";continue;case"rounding-mode-half-down":i.roundingMode="halfTrunc";continue;case"rounding-mode-half-up":i.roundingMode="halfExpand";continue;case"integer-width":if(t.options.length>1)throw new RangeError("integer-width stems only accept a single optional option");t.options[0].replace(Ya,function(a,o,l,s,d,h){if(o)i.minimumIntegerDigits=l.length;else{if(s&&d)throw new Error("We currently do not support maximum integer digits");if(h)throw new Error("We currently do not support exact integer digits")}return""});continue}if(Ui.test(t.stem)){i.minimumIntegerDigits=t.stem.length;continue}if(Bi.test(t.stem)){if(t.options.length>1)throw new RangeError("Fraction-precision stems only accept a single optional option");t.stem.replace(Bi,function(o,l,s,d,h,p){return s==="*"?i.minimumFractionDigits=l.length:d&&d[0]==="#"?i.maximumFractionDigits=d.length:h&&p?(i.minimumFractionDigits=h.length,i.maximumFractionDigits=h.length+p.length):(i.minimumFractionDigits=l.length,i.maximumFractionDigits=l.length),""});let a=t.options[0];a==="w"?i={...i,trailingZeroDisplay:"stripIfInteger"}:a&&(i={...i,...Ni(a)});continue}if(Oi.test(t.stem)){i={...i,...Ni(t.stem)};continue}let r=Gi(t.stem);r&&(i={...i,...r});let n=Ja(t.stem);n&&(i={...i,...n})}return i}var Xa=(function(e){return e[e.EXPECT_ARGUMENT_CLOSING_BRACE=1]="EXPECT_ARGUMENT_CLOSING_BRACE",e[e.EMPTY_ARGUMENT=2]="EMPTY_ARGUMENT",e[e.MALFORMED_ARGUMENT=3]="MALFORMED_ARGUMENT",e[e.EXPECT_ARGUMENT_TYPE=4]="EXPECT_ARGUMENT_TYPE",e[e.INVALID_ARGUMENT_TYPE=5]="INVALID_ARGUMENT_TYPE",e[e.EXPECT_ARGUMENT_STYLE=6]="EXPECT_ARGUMENT_STYLE",e[e.INVALID_NUMBER_SKELETON=7]="INVALID_NUMBER_SKELETON",e[e.INVALID_DATE_TIME_SKELETON=8]="INVALID_DATE_TIME_SKELETON",e[e.EXPECT_NUMBER_SKELETON=9]="EXPECT_NUMBER_SKELETON",e[e.EXPECT_DATE_TIME_SKELETON=10]="EXPECT_DATE_TIME_SKELETON",e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE=11]="UNCLOSED_QUOTE_IN_ARGUMENT_STYLE",e[e.EXPECT_SELECT_ARGUMENT_OPTIONS=12]="EXPECT_SELECT_ARGUMENT_OPTIONS",e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE=13]="EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE",e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE=14]="INVALID_PLURAL_ARGUMENT_OFFSET_VALUE",e[e.EXPECT_SELECT_ARGUMENT_SELECTOR=15]="EXPECT_SELECT_ARGUMENT_SELECTOR",e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR=16]="EXPECT_PLURAL_ARGUMENT_SELECTOR",e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT=17]="EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT",e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT=18]="EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT",e[e.INVALID_PLURAL_ARGUMENT_SELECTOR=19]="INVALID_PLURAL_ARGUMENT_SELECTOR",e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR=20]="DUPLICATE_PLURAL_ARGUMENT_SELECTOR",e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR=21]="DUPLICATE_SELECT_ARGUMENT_SELECTOR",e[e.MISSING_OTHER_CLAUSE=22]="MISSING_OTHER_CLAUSE",e[e.INVALID_TAG=23]="INVALID_TAG",e[e.INVALID_TAG_NAME=25]="INVALID_TAG_NAME",e[e.UNMATCHED_CLOSING_TAG=26]="UNMATCHED_CLOSING_TAG",e[e.UNCLOSED_TAG=27]="UNCLOSED_TAG",e})({});function Ut(e){return e.type===0}function Wi(e){return e.type===1}function Gt(e){return e.type===2}function jt(e){return e.type===3}function Vt(e){return e.type===4}function qt(e){return e.type===5}function Wt(e){return e.type===6}function Zi(e){return e.type===7}function Zt(e){return e.type===8}function Yt(e){return!!(e&&typeof e=="object"&&e.type===0)}function Ye(e){return!!(e&&typeof e=="object"&&e.type===1)}var Yi=/[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/,Ka=/([^\t-\r -\/:-@\[-\^`\{-~\x85\xA0-\xA7\xA9\xAB\xAC\xAE\xB0\xB1\xB6\xBB\xBF\xD7\xF7\u1680\u2000-\u200A\u2010-\u2029\u202F-\u203E\u2041-\u2053\u2055-\u205F\u2190-\u245F\u2500-\u2775\u2794-\u2BFF\u2E00-\u2E7F\u3000-\u3003\u3008-\u3020\u3030\uFD3E\uFD3F\uFE45\uFE46]*)/g,Re={"001":["H","h"],419:["h","H","hB","hb"],AC:["H","h","hb","hB"],AD:["H","hB"],AE:["h","hB","hb","H"],AF:["H","hb","hB","h"],AG:["h","hb","H","hB"],AI:["H","h","hb","hB"],AL:["h","H","hB"],AM:["H","hB"],AO:["H","hB"],AR:["H","h","hB","hb"],AS:["h","H"],AT:["H","hB"],AU:["h","hb","H","hB"],AW:["H","hB"],AX:["H"],AZ:["H","hB","h"],BA:["H","hB","h"],BB:["h","hb","H","hB"],BD:["h","hB","H"],BE:["H","hB"],BF:["H","hB"],BG:["H","hB","h"],BH:["h","hB","hb","H"],BI:["H","h"],BJ:["H","hB"],BL:["H","hB"],BM:["h","hb","H","hB"],BN:["hb","hB","h","H"],BO:["h","H","hB","hb"],BQ:["H"],BR:["H","hB"],BS:["h","hb","H","hB"],BT:["h","H"],BW:["H","h","hb","hB"],BY:["H","h"],BZ:["H","h","hb","hB"],CA:["h","hb","H","hB"],CC:["H","h","hb","hB"],CD:["hB","H"],CF:["H","h","hB"],CG:["H","hB"],CH:["H","hB","h"],CI:["H","hB"],CK:["H","h","hb","hB"],CL:["H","h","hB","hb"],CM:["H","h","hB"],CN:["H","hB","hb","h"],CO:["h","H","hB","hb"],CP:["H"],CR:["h","H","hB","hb"],CU:["h","H","hB","hb"],CV:["H","hB"],CW:["H","hB"],CX:["H","h","hb","hB"],CY:["h","H","hb","hB"],CZ:["H"],DE:["H","hB"],DG:["H","h","hb","hB"],DJ:["h","H"],DK:["H"],DM:["h","hb","H","hB"],DO:["h","H","hB","hb"],DZ:["h","hB","hb","H"],EA:["H","h","hB","hb"],EC:["h","H","hB","hb"],EE:["H","hB"],EG:["h","hB","hb","H"],EH:["h","hB","hb","H"],ER:["h","H"],ES:["H","hB","h","hb"],ET:["hB","hb","h","H"],FI:["H"],FJ:["h","hb","H","hB"],FK:["H","h","hb","hB"],FM:["h","hb","H","hB"],FO:["H","h"],FR:["H","hB"],GA:["H","hB"],GB:["H","h","hb","hB"],GD:["h","hb","H","hB"],GE:["H","hB","h"],GF:["H","hB"],GG:["H","h","hb","hB"],GH:["h","H"],GI:["H","h","hb","hB"],GL:["H","h"],GM:["h","hb","H","hB"],GN:["H","hB"],GP:["H","hB"],GQ:["H","hB","h","hb"],GR:["h","H","hb","hB"],GS:["H","h","hb","hB"],GT:["h","H","hB","hb"],GU:["h","hb","H","hB"],GW:["H","hB"],GY:["h","hb","H","hB"],HK:["h","hB","hb","H"],HN:["h","H","hB","hb"],HR:["H","hB"],HT:["H","hB"],HU:["H","h"],IC:["H","h","hB","hb"],ID:["H"],IE:["H","h","hb","hB"],IL:["H","hB"],IM:["H","h","hb","hB"],IN:["h","H"],IO:["H","h","hb","hB"],IQ:["h","hB","hb","H"],IR:["hB","H"],IS:["H"],IT:["H","hB"],JE:["H","h","hb","hB"],JM:["h","hb","H","hB"],JO:["h","hB","hb","H"],JP:["H","K","h"],KE:["hB","hb","H","h"],KG:["H","h","hB","hb"],KH:["hB","h","H","hb"],KI:["h","hb","H","hB"],KM:["H","h","hB","hb"],KN:["h","hb","H","hB"],KP:["h","H","hB","hb"],KR:["h","H","hB","hb"],KW:["h","hB","hb","H"],KY:["h","hb","H","hB"],KZ:["H","hB"],LA:["H","hb","hB","h"],LB:["h","hB","hb","H"],LC:["h","hb","H","hB"],LI:["H","hB","h"],LK:["H","h","hB","hb"],LR:["h","hb","H","hB"],LS:["h","H"],LT:["H","h","hb","hB"],LU:["H","h","hB"],LV:["H","hB","hb","h"],LY:["h","hB","hb","H"],MA:["H","h","hB","hb"],MC:["H","hB"],MD:["H","hB"],ME:["H","hB","h"],MF:["H","hB"],MG:["H","h"],MH:["h","hb","H","hB"],MK:["H","h","hb","hB"],ML:["H"],MM:["hB","hb","H","h"],MN:["H","h","hb","hB"],MO:["h","hB","hb","H"],MP:["h","hb","H","hB"],MQ:["H","hB"],MR:["h","hB","hb","H"],MS:["H","h","hb","hB"],MT:["H","h"],MU:["H","h"],MV:["H","h"],MW:["h","hb","H","hB"],MX:["h","H","hB","hb"],MY:["hb","hB","h","H"],MZ:["H","hB"],NA:["h","H","hB","hb"],NC:["H","hB"],NE:["H"],NF:["H","h","hb","hB"],NG:["H","h","hb","hB"],NI:["h","H","hB","hb"],NL:["H","hB"],NO:["H","h"],NP:["H","h","hB"],NR:["H","h","hb","hB"],NU:["H","h","hb","hB"],NZ:["h","hb","H","hB"],OM:["h","hB","hb","H"],PA:["h","H","hB","hb"],PE:["h","H","hB","hb"],PF:["H","h","hB"],PG:["h","H"],PH:["h","hB","hb","H"],PK:["h","hB","H"],PL:["H","h"],PM:["H","hB"],PN:["H","h","hb","hB"],PR:["h","H","hB","hb"],PS:["h","hB","hb","H"],PT:["H","hB"],PW:["h","H"],PY:["H","h","hB","hb"],QA:["h","hB","hb","H"],RE:["H","hB"],RO:["H","hB"],RS:["H","hB","h"],RU:["H"],RW:["hB","hb","H","h"],SA:["h","hB","hb","H"],SB:["h","hb","H","hB"],SC:["H","h","hB"],SD:["h","hB","hb","H"],SE:["H"],SG:["h","hb","H","hB"],SH:["H","h","hb","hB"],SI:["H","hB"],SJ:["H"],SK:["H"],SL:["h","hb","H","hB"],SM:["H","h","hB"],SN:["H","h","hB"],SO:["h","H"],SR:["H","hB"],SS:["h","hb","H","hB"],ST:["H","hB"],SV:["h","H","hB","hb"],SX:["H","h","hb","hB"],SY:["h","hB","hb","H"],SZ:["h","hb","H","hB"],TA:["H","h","hb","hB"],TC:["h","hb","H","hB"],TD:["h","H","hB"],TF:["H","h","hB"],TG:["H","hB"],TH:["H","h"],TJ:["H","h"],TL:["H","hB","hb","h"],TM:["H","h"],TN:["h","hB","hb","H"],TO:["h","H"],TR:["H","hB"],TT:["h","hb","H","hB"],TW:["hB","hb","h","H"],TZ:["hB","hb","H","h"],UA:["H","hB","h"],UG:["hB","hb","H","h"],UM:["h","hb","H","hB"],US:["h","hb","H","hB"],UY:["H","h","hB","hb"],UZ:["H","hB","h"],VA:["H","h","hB"],VC:["h","hb","H","hB"],VE:["h","H","hB","hb"],VG:["h","hb","H","hB"],VI:["h","hb","H","hB"],VN:["H","h"],VU:["h","H"],WF:["H","hB"],WS:["h","H"],XK:["H","hB","h"],YE:["h","hB","hb","H"],YT:["H","hB"],ZA:["H","h","hb","hB"],ZM:["H","hB"],ZW:["H","h"],"af-ZA":["H","h","hB","hb"],"ar-001":["h","hB","hb","H"],"ca-ES":["H","h","hB"],"en-001":["h","hb","H","hB"],"en-HK":["h","hb","H","hB"],"en-IL":["H","h","hb","hB"],"en-MY":["h","hb","H","hB"],"es-BR":["H","h","hB","hb"],"es-ES":["H","h","hB","hb"],"es-GQ":["H","h","hB","hb"],"fr-CA":["H","h","hB"],"gl-ES":["H","h","hB"],"gu-IN":["hB","hb","h","H"],"hi-IN":["hB","h","H"],"it-CH":["H","h","hB"],"it-IT":["H","h","hB"],"kn-IN":["hB","h","H"],"ku-SY":["H","hB"],"ml-IN":["hB","h","H"],"mr-IN":["hB","hb","h","H"],"pa-IN":["hB","hb","h","H"],"ta-IN":["hB","h","hb","H"],"te-IN":["hB","h","H"],"zu-ZA":["H","hB","hb","h"]};function Qa(e,i){let t="";for(let r=0;r<e.length;r++){let n=e.charAt(r);if(n==="j"){let a=0;for(;r+1<e.length&&e.charAt(r+1)===n;)a++,r++;let o=1+(a&1),l=a<2?1:3+(a>>1),s="a",d=eo(i);for((d=="H"||d=="k")&&(l=0);l-- >0;)t+=s;for(;o-- >0;)t=d+t}else n==="J"?t+="H":t+=n}return t}function eo(e){let i=e.hourCycle;if(i===void 0){let n=e;i=n.getHourCycles?.()[0]??n.hourCycles?.[0]}if(i)switch(i){case"h24":return"k";case"h23":return"H";case"h12":return"h";case"h11":return"K";default:throw new Error("Invalid hourCycle")}let t=e.language,r;return t!=="root"&&(r=e.maximize().region),(Re[`${t}-${r}`]||Re[r||""]||Re[t||""]||Re[`${t}-001`]||Re["001"])[0].charAt(0)}var to=new RegExp(`^${Yi.source}*`),io=new RegExp(`${Yi.source}*$`);function k(e,i){return{start:e,end:i}}var ro=!!Object.fromEntries,no=!!String.prototype.trimStart,ao=!!String.prototype.trimEnd,Vi=ro?Object.fromEntries:function(i){let t={};for(let[r,n]of i)t[r]=n;return t},oo=no?function(i){return i.trimStart()}:function(i){return i.replace(to,"")},so=ao?function(i){return i.trimEnd()}:function(i){return i.replace(io,"")},qi=lo();function lo(){try{let e=new RegExp("([^\\p{White_Space}\\p{Pattern_Syntax}]*)","yu");if(e.exec("a ")?.[1]==="a")return e}catch{}return Ka}function co(e,i){return qi.lastIndex=i,qi.exec(e)[1]??""}function uo(e){if(e.length===0)return null;let i=1,t=1;for(let r=0;r<e.length;){let n=e.charCodeAt(r);switch(n){case 35:case 39:case 60:case 123:case 125:return null}if(n===10)i++,t=1,r++;else if(t++,n>=55296&&n<=56319&&r+1<e.length){let a=e.charCodeAt(r+1);r+=a>=56320&&a<=57343?2:1}else r++}return{offset:e.length,line:i,column:t}}var ho=class{constructor(e,i={}){this.message=e,this.position={offset:0,line:1,column:1},this.ignoreTag=!!i.ignoreTag,this.locale=i.locale,this.requiresOtherClause=!!i.requiresOtherClause,this.shouldParseSkeletons=!!i.shouldParseSkeletons,this.captureEscapes=!!i.captureEscapes}parse(){if(this.offset()!==0)throw Error("parser can only be used once");if(this.message.length>0){let e=this.message.charCodeAt(0);if(e!==35&&e!==39&&e!==60&&e!==123&&e!==125){let i=uo(this.message);if(i){let t=this.clonePosition();return this.position=i,{val:[{type:0,value:this.message,...this.captureEscapes&&{rawValue:this.message},location:k(t,this.clonePosition())}],err:null}}}}return this.parseMessage(0,"",!1)}parseMessage(e,i,t){let r=[];for(;!this.isEOF();){let n=this.char();if(n===123){let a=this.parseArgument(e,t);if(a.err)return a;r.push(a.val)}else{if(n===125&&e>0)break;if(n===35&&(i==="plural"||i==="selectordinal")){let a=this.clonePosition();this.bump(),r.push({type:7,location:k(a,this.clonePosition())})}else if(n===60&&!this.ignoreTag&&this.peek()===47){if(t)break;return this.error(26,k(this.clonePosition(),this.clonePosition()))}else if(n===60&&!this.ignoreTag&&Ft(this.peek()||0)){let a=this.parseTag(e,i);if(a.err)return a;r.push(a.val)}else{let a=this.parseLiteral(e,i);if(a.err)return a;r.push(a.val)}}}return{val:r,err:null}}parseTag(e,i){let t=this.clonePosition();this.bump();let r=this.parseTagName();if(this.bumpSpace(),this.bumpIf("/>"))return{val:{type:0,value:`<${r}/>`,location:k(t,this.clonePosition())},err:null};if(this.bumpIf(">")){let n=this.parseMessage(e+1,i,!0);if(n.err)return n;let a=n.val,o=this.clonePosition();if(this.bumpIf("</")){if(this.isEOF()||!Ft(this.char()))return this.error(23,k(o,this.clonePosition()));let l=this.clonePosition();return r!==this.parseTagName()?this.error(26,k(l,this.clonePosition())):(this.bumpSpace(),this.bumpIf(">")?{val:{type:8,value:r,children:a,location:k(t,this.clonePosition())},err:null}:this.error(23,k(o,this.clonePosition())))}else return this.error(27,k(t,this.clonePosition()))}else return this.error(23,k(t,this.clonePosition()))}parseTagName(){let e=this.offset();for(this.bump();!this.isEOF()&&mo(this.char());)this.bump();return this.message.slice(e,this.offset())}parseLiteral(e,i){let t=this.clonePosition(),r="";for(;;){let a=this.tryParseQuote(i);if(a){r+=a;continue}let o=this.tryParseUnquoted(e,i);if(o){r+=o;continue}let l=this.tryParseLeftAngleBracket();if(l){r+=l;continue}break}let n=k(t,this.clonePosition());return{val:{type:0,value:r,location:n,...this.captureEscapes&&{rawValue:this.message.slice(t.offset,this.offset())}},err:null}}tryParseLeftAngleBracket(){return!this.isEOF()&&this.char()===60&&(this.ignoreTag||!po(this.peek()||0))?(this.bump(),"<"):null}tryParseQuote(e){if(this.isEOF()||this.char()!==39)return null;switch(this.peek()){case 39:return this.bump(),this.bump(),"'";case 123:case 60:case 62:case 125:break;case 35:if(e==="plural"||e==="selectordinal")break;return null;default:return null}this.bump();let i=[this.char()];for(this.bump();!this.isEOF();){let t=this.char();if(t===39)if(this.peek()===39)i.push(39),this.bump();else{this.bump();break}else i.push(t);this.bump()}return String.fromCodePoint(...i)}tryParseUnquoted(e,i){if(this.isEOF())return null;let t=this.char();return t===60||t===123||t===35&&(i==="plural"||i==="selectordinal")||t===125&&e>0?null:(this.bump(),String.fromCodePoint(t))}parseArgument(e,i){let t=this.clonePosition();if(this.bump(),this.bumpSpace(),this.isEOF())return this.error(1,k(t,this.clonePosition()));if(this.char()===125)return this.bump(),this.error(2,k(t,this.clonePosition()));let r=this.parseIdentifierIfPossible().value;if(!r)return this.error(3,k(t,this.clonePosition()));if(this.bumpSpace(),this.isEOF())return this.error(1,k(t,this.clonePosition()));switch(this.char()){case 125:return this.bump(),{val:{type:1,value:r,location:k(t,this.clonePosition())},err:null};case 44:return this.bump(),this.bumpSpace(),this.isEOF()?this.error(1,k(t,this.clonePosition())):this.parseArgumentOptions(e,i,r,t);default:return this.error(3,k(t,this.clonePosition()))}}parseIdentifierIfPossible(){let e=this.clonePosition(),i=this.offset(),t=co(this.message,i),r=i+t.length;return this.bumpTo(r),{value:t,location:k(e,this.clonePosition())}}parseArgumentOptions(e,i,t,r){let n=this.clonePosition(),a=this.parseIdentifierIfPossible().value,o=this.clonePosition();switch(a){case"":return this.error(4,k(n,o));case"number":case"date":case"time":{this.bumpSpace();let l=null;if(this.bumpIf(",")){this.bumpSpace();let h=this.clonePosition(),p=this.parseSimpleArgStyleIfPossible();if(p.err)return p;let _=so(p.val);if(_.length===0)return this.error(6,k(this.clonePosition(),this.clonePosition()));l={style:_,styleLocation:k(h,this.clonePosition())}}let s=this.tryParseArgumentClose(r);if(s.err)return s;let d=k(r,this.clonePosition());if(l&&l.style.startsWith("::")){let h=oo(l.style.slice(2));if(a==="number"){let p=this.parseNumberSkeletonFromString(h,l.styleLocation);return p.err?p:{val:{type:2,value:t,location:d,style:p.val},err:null}}else{if(h.length===0)return this.error(10,d);let p=h;this.locale&&(p=Qa(h,this.locale));let _={type:1,pattern:p,location:l.styleLocation,parsedOptions:this.shouldParseSkeletons?Pi(p):{}};return{val:{type:a==="date"?3:4,value:t,location:d,style:_},err:null}}}return{val:{type:a==="number"?2:a==="date"?3:4,value:t,location:d,style:l?.style??null},err:null}}case"plural":case"selectordinal":case"select":{let l=this.clonePosition();if(this.bumpSpace(),!this.bumpIf(","))return this.error(12,k(l,{...l}));this.bumpSpace();let s=this.parseIdentifierIfPossible(),d=0;if(a!=="select"&&s.value==="offset"){if(!this.bumpIf(":"))return this.error(13,k(this.clonePosition(),this.clonePosition()));this.bumpSpace();let v=this.tryParseDecimalInteger(13,14);if(v.err)return v;this.bumpSpace(),s=this.parseIdentifierIfPossible(),d=v.val}let h=this.tryParsePluralOrSelectOptions(e,a,i,s);if(h.err)return h;let p=this.tryParseArgumentClose(r);if(p.err)return p;let _=k(r,this.clonePosition());return a==="select"?{val:{type:5,value:t,options:Vi(h.val),location:_},err:null}:{val:{type:6,value:t,options:Vi(h.val),offset:d,pluralType:a==="plural"?"cardinal":"ordinal",location:_},err:null}}default:return this.error(5,k(n,o))}}tryParseArgumentClose(e){return this.isEOF()||this.char()!==125?this.error(1,k(e,this.clonePosition())):(this.bump(),{val:!0,err:null})}parseSimpleArgStyleIfPossible(){let e=0,i=this.clonePosition();for(;!this.isEOF();)switch(this.char()){case 39:{this.bump();let t=this.clonePosition();if(!this.bumpUntil("'"))return this.error(11,k(t,this.clonePosition()));this.bump();break}case 123:e+=1,this.bump();break;case 125:if(e>0)e-=1;else return{val:this.message.slice(i.offset,this.offset()),err:null};break;default:this.bump()}return{val:this.message.slice(i.offset,this.offset()),err:null}}parseNumberSkeletonFromString(e,i){let t=[];try{t=Fi(e)}catch{return this.error(7,i)}return{val:{type:0,tokens:t,location:i,parsedOptions:this.shouldParseSkeletons?ji(t):{}},err:null}}tryParsePluralOrSelectOptions(e,i,t,r){let n=!1,a=[],o=new Set,{value:l,location:s}=r;for(;;){if(l.length===0){let _=this.clonePosition();if(i!=="select"&&this.bumpIf("=")){let v=this.tryParseDecimalInteger(16,19);if(v.err)return v;s=k(_,this.clonePosition()),l=this.message.slice(_.offset,this.offset())}else break}if(o.has(l))return this.error(i==="select"?21:20,s);l==="other"&&(n=!0),this.bumpSpace();let d=this.clonePosition();if(!this.bumpIf("{"))return this.error(i==="select"?17:18,k(this.clonePosition(),this.clonePosition()));let h=this.parseMessage(e+1,i,t);if(h.err)return h;let p=this.tryParseArgumentClose(d);if(p.err)return p;a.push([l,{value:h.val,location:k(d,this.clonePosition())}]),o.add(l),this.bumpSpace(),{value:l,location:s}=this.parseIdentifierIfPossible()}return a.length===0?this.error(i==="select"?15:16,k(this.clonePosition(),this.clonePosition())):this.requiresOtherClause&&!n?this.error(22,k(this.clonePosition(),this.clonePosition())):{val:a,err:null}}tryParseDecimalInteger(e,i){let t=1,r=this.clonePosition();this.bumpIf("+")||this.bumpIf("-")&&(t=-1);let n=!1,a=0;for(;!this.isEOF();){let l=this.char();if(l>=48&&l<=57)n=!0,a=a*10+(l-48),this.bump();else break}let o=k(r,this.clonePosition());return n?(a*=t,Number.isSafeInteger(a)?{val:a,err:null}:this.error(i,o)):this.error(e,o)}offset(){return this.position.offset}isEOF(){return this.offset()===this.message.length}clonePosition(){return{offset:this.position.offset,line:this.position.line,column:this.position.column}}char(){let e=this.position.offset;if(e>=this.message.length)throw Error("out of bound");let i=this.message.codePointAt(e);if(i===void 0)throw Error(`Offset ${e} is at invalid UTF-16 code unit boundary`);return i}error(e,i){return{val:null,err:{kind:e,message:this.message,location:i}}}bump(){if(this.isEOF())return;let e=this.char();e===10?(this.position.line+=1,this.position.column=1,this.position.offset+=1):(this.position.column+=1,this.position.offset+=e<65536?1:2)}bumpIf(e){let i=this.offset();if(this.message.slice(i,i+e.length)===e){for(let t=0;t<e.length;t++)this.bump();return!0}return!1}bumpUntil(e){let i=this.offset(),t=this.message.indexOf(e,i);return t>=0?(this.bumpTo(t),!0):(this.bumpTo(this.message.length),!1)}bumpTo(e){if(this.offset()>e)throw Error(`targetOffset ${e} must be greater than or equal to the current offset ${this.offset()}`);for(e=Math.min(e,this.message.length);;){let i=this.offset();if(i===e)break;if(i>e)throw Error(`targetOffset ${e} is at invalid UTF-16 code unit boundary`);if(this.bump(),this.isEOF())break}}bumpSpace(){for(;!this.isEOF()&&go(this.char());)this.bump()}peek(){if(this.isEOF())return null;let e=this.char(),i=this.offset();return this.message.charCodeAt(i+(e>=65536?2:1))??null}};function Ft(e){return e>=97&&e<=122||e>=65&&e<=90}function po(e){return Ft(e)||e===47}function mo(e){return e===45||e===46||e>=48&&e<=57||e===95||e>=97&&e<=122||e>=65&&e<=90||e==183||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=893||e>=895&&e<=8191||e>=8204&&e<=8205||e>=8255&&e<=8256||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}function go(e){return e>=9&&e<=13||e===32||e===133||e>=8206&&e<=8207||e===8232||e===8233}function Ot(e){e.forEach(i=>{if(delete i.location,qt(i)||Wt(i))for(let t in i.options)delete i.options[t].location,Ot(i.options[t].value);else Gt(i)&&Yt(i.style)||(jt(i)||Vt(i))&&Ye(i.style)?delete i.style.location:Zt(i)&&Ot(i.children)})}function Ji(e,i={}){i={shouldParseSkeletons:!0,requiresOtherClause:!0,...i};let t=new ho(e,i).parse();if(t.err){let r=SyntaxError(Xa[t.err.kind]);throw r.location=t.err.location,r.originalMessage=t.err.message,r}return i?.captureLocation||Ot(t.val),t.val}var Xe=class extends Error{constructor(e,i,t){super(e),this.code=i,this.originalMessage=t}toString(){return`[formatjs Error: ${this.code}] ${this.message}`}},Xi=class extends Xe{constructor(e,i,t,r){super(`Invalid values for "${e}": "${i}". Options are "${Object.keys(t).join('", "')}"`,"INVALID_VALUE",r)}},fo=class extends Xe{constructor(e,i,t){super(`Value for "${e}" must be of type ${i}`,"INVALID_VALUE",t)}},_o=class extends Xe{constructor(e,i){super(`The intl string context variable "${e}" was not provided to the string "${i}"`,"MISSING_VALUE",i)}};function vo(e){return e.length<2?e:e.reduce((i,t)=>{let r=i[i.length-1];return!r||r.type!==0||t.type!==0?i.push(t):r.value+=t.value,i},[])}function yo(e){return typeof e=="function"}function Je(e,i,t,r,n,a,o){if(e.length===1&&Ut(e[0]))return[{type:0,value:e[0].value}];let l=[];for(let s of e){if(Ut(s)){l.push({type:0,value:s.value});continue}if(Zi(s)){typeof a=="number"&&l.push({type:0,value:t.getNumberFormat(i).format(a)});continue}let{value:d}=s;if(!(n&&d in n))throw new _o(d,o);let h=n[d];if(Wi(s)){(!h||typeof h=="string"||typeof h=="number"||typeof h=="bigint")&&(h=typeof h=="string"||typeof h=="number"||typeof h=="bigint"?String(h):""),l.push({type:typeof h=="string"?0:1,value:h});continue}if(jt(s)){let p=typeof s.style=="string"?r.date[s.style]:Ye(s.style)?s.style.parsedOptions:void 0;l.push({type:0,value:t.getDateTimeFormat(i,p).format(h)});continue}if(Vt(s)){let p=typeof s.style=="string"?r.time[s.style]:Ye(s.style)?s.style.parsedOptions:r.time.medium;l.push({type:0,value:t.getDateTimeFormat(i,p).format(h)});continue}if(Gt(s)){let p=typeof s.style=="string"?r.number[s.style]:Yt(s.style)?s.style.parsedOptions:void 0;if(p&&p.scale){let _=p.scale||1;if(typeof h=="bigint"){if(!Number.isInteger(_))throw new TypeError(`Cannot apply fractional scale ${_} to bigint value. Scale must be an integer when formatting bigint.`);h=h*BigInt(_)}else h=h*_}l.push({type:0,value:t.getNumberFormat(i,p).format(h)});continue}if(Zt(s)){let{children:p,value:_}=s,v=n[_];if(!yo(v))throw new fo(_,"function",o);let w=v(Je(p,i,t,r,n,a).map(x=>x.value));Array.isArray(w)||(w=[w]),l.push(...w.map(x=>({type:typeof x=="string"?0:1,value:x})))}if(qt(s)){let p=h,_=(Object.prototype.hasOwnProperty.call(s.options,p)?s.options[p]:void 0)||s.options.other;if(!_)throw new Xi(s.value,h,Object.keys(s.options),o);l.push(...Je(_.value,i,t,r,n));continue}if(Wt(s)){let p=`=${h}`,_=Object.prototype.hasOwnProperty.call(s.options,p)?s.options[p]:void 0;if(!_){if(!Intl.PluralRules)throw new Xe(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`,"MISSING_INTL_API",o);let w=typeof h=="bigint"?Number(h):h,x=t.getPluralRules(i,{type:s.pluralType}).select(w-(s.offset||0));_=(Object.prototype.hasOwnProperty.call(s.options,x)?s.options[x]:void 0)||s.options.other}if(!_)throw new Xi(s.value,h,Object.keys(s.options),o);let v=typeof h=="bigint"?Number(h):h;l.push(...Je(_.value,i,t,r,n,v-(s.offset||0)));continue}}return vo(l)}function bo(e,i){return i?{...e,...i,...Object.keys(e).reduce((t,r)=>(t[r]={...e[r],...i[r]},t),{})}:e}function wo(e,i){return i?Object.keys(e).reduce((t,r)=>(t[r]=bo(e[r],i[r]),t),{...e}):e}function Jt(e){return{create(){return{get(i){return e[i]},set(i,t){e[i]=t}}}}}function xo(e={number:{},dateTime:{},pluralRules:{}}){return{getNumberFormat:We((...i)=>new Intl.NumberFormat(...i),{cache:Jt(e.number),strategy:Ze.variadic}),getDateTimeFormat:We((...i)=>new Intl.DateTimeFormat(...i),{cache:Jt(e.dateTime),strategy:Ze.variadic}),getPluralRules:We((...i)=>new Intl.PluralRules(...i),{cache:Jt(e.pluralRules),strategy:Ze.variadic})}}var I,ko=(I=class{constructor(i,t=I.defaultLocale,r,n){if(this.formatterCache={number:{},dateTime:{},pluralRules:{}},this.format=(a=>{let o=this.formatToParts(a);if(o.length===1)return o[0].value;let l=o.reduce((s,d)=>(!s.length||d.type!==0||typeof s[s.length-1]!="string"?s.push(d.value):s[s.length-1]+=d.value,s),[]);return l.length<=1?l[0]||"":l}),this.formatToParts=(a=>Je(this.ast,this.locales,this.formatters,this.formats,a,void 0,this.message)),this.resolvedOptions=()=>({locale:this.resolvedLocale?.toString()||Intl.NumberFormat.supportedLocalesOf(this.locales)[0]}),this.getAst=()=>this.ast,this.locales=t,this.resolvedLocale=I.resolveLocale(t),typeof i=="string"){if(this.message=i,!I.__parse)throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");let{...a}=n||{};this.ast=I.__parse(i,{...a,locale:this.resolvedLocale})}else this.ast=i;if(!Array.isArray(this.ast))throw new TypeError("A message must be provided as a String or AST.");this.formats=wo(I.formats,r),this.formatters=n&&n.formatters||xo(this.formatterCache)}static get defaultLocale(){return I.memoizedDefaultLocale||(I.memoizedDefaultLocale=new Intl.NumberFormat().resolvedOptions().locale),I.memoizedDefaultLocale}},I.memoizedDefaultLocale=null,I.resolveLocale=i=>{if(typeof Intl.Locale>"u")return;let t=Intl.NumberFormat.supportedLocalesOf(i);return t.length>0?new Intl.Locale(t[0]):new Intl.Locale(typeof i=="string"?i:i[0])},I.__parse=Ji,I.formats={number:{integer:{maximumFractionDigits:0},currency:{style:"currency"},percent:{style:"percent"}},date:{short:{month:"numeric",day:"numeric",year:"2-digit"},medium:{month:"short",day:"numeric",year:"numeric"},long:{month:"long",day:"numeric",year:"numeric"},full:{weekday:"long",month:"long",day:"numeric",year:"numeric"}},time:{short:{hour:"numeric",minute:"numeric"},medium:{hour:"numeric",minute:"numeric",second:"numeric"},long:{hour:"numeric",minute:"numeric",second:"numeric",timeZoneName:"short"},full:{hour:"numeric",minute:"numeric",second:"numeric",timeZoneName:"short"}}},I),Ki=ko;var G={en:Ct,de:zt,es:Rt,fr:It,it:Lt,nl:Ht,pl:Bt,"pt-BR":Nt,"zh-Hans":Mt};function To(e){let i=e.replace(/['"]+/g,"");if(G[i])return G[i];let t=i.split("-")[0];if(G[t])return G[t];let r=Object.keys(G).find(n=>n.startsWith(t+"-"));return r?G[r]:G.en}function c(e,i,...t){var r;try{r=e.split(".").reduce((a,o)=>a[o],To(i))}catch{r=e.split(".").reduce((o,l)=>o[l],G.en)}if(r===void 0&&(r=e.split(".").reduce((a,o)=>a[o],G.en)),!t.length)return r;let n={};for(let a=0;a<t.length;a+=2){let o=t[a];o=o.replace(/^{([^}]+)?}$/,"$1"),n[o]=t[a+1]}try{return new Ki(r,i).format(n)}catch(a){return"Translation "+a}}var Qi=async()=>{await customElements.whenDefined("partial-panel-resolver"),await document.createElement("partial-panel-resolver")._getRoutes([{component_name:"config",url_path:"a"}])?.routes?.a?.load?.(),await customElements.whenDefined("ha-panel-config");let t=document.createElement("ha-panel-config");await t?.routerOptions?.routes?.dashboard?.load?.(),await t?.routerOptions?.routes?.general?.load?.(),await t?.routerOptions?.routes?.entities?.load?.(),await t?.routerOptions?.routes?.labels?.load?.(),await customElements.whenDefined("ha-config-dashboard")};var er;(function(e){e.language="language",e.system="system",e.comma_decimal="comma_decimal",e.decimal_comma="decimal_comma",e.space_comma="space_comma",e.none="none"})(er||(er={}));var tr;(function(e){e.language="language",e.system="system",e.am_pm="12",e.twenty_four="24"})(tr||(tr={}));var ir;(function(e){e.local="local",e.server="server"})(ir||(ir={}));var rr;(function(e){e.language="language",e.system="system",e.DMY="DMY",e.MDY="MDY",e.YMD="YMD"})(rr||(rr={}));var nr;(function(e){e.language="language",e.monday="monday",e.tuesday="tuesday",e.wednesday="wednesday",e.thursday="thursday",e.friday="friday",e.saturday="saturday",e.sunday="sunday"})(nr||(nr={}));var ar=(e,i)=>Eo(i).format(e),Eo=e=>new Intl.DateTimeFormat(e.language,{year:"numeric",month:"numeric",day:"numeric"});var or=(e,i,t,r)=>{r=r||{},t=t??{};let n=new Event(i,{bubbles:r.bubbles===void 0?!0:r.bubbles,cancelable:!!r.cancelable,composed:r.composed===void 0?!0:r.composed});return n.detail=t,e.dispatchEvent(n),n};var So=60,Ao=So*60,$o=Ao*24,ul=$o*7;var E=(e,i)=>{or(e,"hass-notification",{message:i})};var L=$`
    :host {
        color: var(--primary-text-color);
        background: var(--lovelace-background, var(--primary-background-color));
    }

    .header {
        background-color: var(--app-header-background-color);
        color: var(--app-header-text-color, white);
        border-bottom: var(--app-header-border-bottom, none);
    }

    .toolbar {
        height: var(--header-height);
        display: flex;
        align-items: center;
        font-size: 20px;
        padding: 0 16px;
        font-weight: 400;
        box-sizing: border-box;
    }

    .main-title {
        margin: 0 0 0 24px;
        line-height: 20px;
        flex-grow: 1;
    }

    .view {
        height: calc(100vh - 65px);
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 8px 16px;
        box-sizing: border-box;
    }

    ha-card {
        display: block;
        margin: 5px;
    }

    ha-expansion-panel {
        --input-fill-color: none;
    }

    .extras-panel{
        margin-bottom: 14px;
    }

    .warning {
        --mdc-theme-primary: var(--error-color);
        color: var(--primary-text-color);
    }

    ha-dialog {
        --mdc-dialog-min-width: 600px;
    }

    @media (max-width: 600px) {
        ha-dialog {
        --mdc-dialog-min-width: auto;
        }
    }
`,ye=$`
        :host {
            /* Status colors, from the theme. */
            --todo-overdue: var(--error-color, #db4437);
            --todo-due-soon: var(--warning-color, #ffa726);
            --todo-upcoming: var(--primary-color, #03a9f4);
            --todo-done: var(--success-color, #43a047);

            --hm-subtle: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
            --hm-hover: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
            --hm-c: var(--todo-upcoming);
        }

        /* Status scopes: --hm-c is the raw status color, --hm-ink the same
           hue pulled toward the text color so it stays legible as text on
           both light and dark themes (plain amber on white is not). */
        .overdue { --hm-c: var(--todo-overdue); }
        .due_soon { --hm-c: var(--todo-due-soon); }
        .upcoming { --hm-c: var(--todo-upcoming); }
        .done { --hm-c: var(--todo-done); }
        .overdue, .due_soon, .upcoming, .done, :host {
            --hm-ink: color-mix(in srgb, var(--hm-c) 78%, var(--primary-text-color));
        }

        button {
            font: inherit;
            color: inherit;
            background: none;
            border: none;
            margin: 0;
            padding: 0;
            cursor: pointer;
            -webkit-tap-highlight-color: transparent;
        }

        button:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 2px;
        }

        .icon-button {
            flex-shrink: 0;
            display: grid;
            place-items: center;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            color: var(--secondary-text-color);
            transition: background-color 0.15s, color 0.15s;
            --mdc-icon-size: 20px;
        }

        .icon-button:hover {
            background: var(--hm-subtle);
            color: var(--primary-text-color);
        }

        .icon-button.active {
            color: var(--primary-color);
            background: color-mix(in srgb, var(--primary-color) 12%, transparent);
        }

        .icon-button.small {
            width: 28px;
            height: 28px;
            --mdc-icon-size: 18px;
        }

        .chip-badge {
            display: inline-grid;
            place-items: center;
            min-width: 20px;
            height: 20px;
            padding: 0 6px;
            box-sizing: border-box;
            border-radius: 10px;
            font-size: 11px;
            font-weight: 700;
            background: color-mix(in srgb, var(--hm-c) 22%, transparent);
            color: var(--hm-ink);
        }
`;var Le=e=>{let[i]=e.split("T"),[t,r,n]=i.split("-").map(Number);return new Date(t,r-1,n)},be=e=>e.split("T")[0],Do=1440*60*1e3,Ie=e=>{let[i,t,r]=be(e).split("-").map(Number);return Math.round(Date.UTC(i,t-1,r)/Do)},Xt=(e,i=2)=>String(e).padStart(i,"0"),sr=new Map,Co=e=>{let i=e??"",t=sr.get(i);if(!t){let r={year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"};try{t=new Intl.DateTimeFormat("en-US",{...r,timeZone:e})}catch{t=new Intl.DateTimeFormat("en-US",r)}sr.set(i,t)}return t},Kt=(e,i)=>{let t={};return Co(i).formatToParts(e).forEach(r=>{r.type!=="literal"&&(t[r.type]=Number(r.value))}),{year:t.year,month:t.month,day:t.day,hour:t.hour%24,minute:t.minute,second:t.second}},j=(e,i)=>{let{year:t,month:r,day:n}=Kt(e,i);return`${Xt(t,4)}-${Xt(r)}-${Xt(n)}`},zo=(e,i)=>{let{year:t,month:r,day:n}=Kt(e,i),a=Date.UTC(t,r-1,n+1),o=s=>{let d=Kt(new Date(s),i);return Date.UTC(d.year,d.month-1,d.day,d.hour,d.minute,d.second)-Math.floor(s/1e3)*1e3},l=a-o(a);return new Date(a-o(l))},Ro=1e3,Io=2**31-1,lr=(e,i,t)=>{let r=i.getTime(),n=zo(i,t).getTime();return e.forEach(a=>{if(!a.next_due)return;let o=Date.parse(a.next_due);Number.isFinite(o)&&o>r&&o<n&&(n=o)}),Math.min(Math.max(n-r,0)+Ro,Io)},cr=(e,i)=>typeof e=="string"?be(e):j(e??new Date,i),me=e=>{let i=e.trigger_type??"time";return i==="time"||i==="date"},He=e=>`${e.progress_current??0} / ${e.progress_target??0}`,Qt=(e,i,t)=>{let r=e===1?i.slice(0,-1):i;return`${e} ${c(`intervals.${r}`,t)}`},ge=(e,i)=>{let t=e.trigger_type??"time";return t==="count"?c("intervals.every_uses",i,"{value}",String(e.count_threshold??0)):t==="runtime"?c("intervals.every_runtime",i,"{value}",String(e.runtime_threshold??0)):Qt(e.interval_value,e.interval_type,i)},Qe=(e,i,t,r)=>{let n=cr(t,r),a=null,o=null;me(e)&&e.next_due&&(a=Le(e.next_due),o=Ie(e.next_due)-Ie(n));let l;e.due?l="overdue":o!==null&&o<=i?l="due_soon":l="upcoming";let s=e.last_performed?be(e.last_performed)===n:!1;return{nextDue:a,daysUntilDue:o,status:l,completedToday:s}},ei=(e,i,t,r)=>{if(e.due)return 1;let n=l=>Math.min(Math.max(l,0),1);if(!me(e)){let l=e.progress_target??0;return l>0?n((e.progress_current??0)/l):0}if(!i.nextDue||!e.next_due||!e.last_performed)return 0;let a=Ie(e.last_performed),o=Ie(e.next_due)-a;return o<=0?1:n((Ie(cr(t,r))-a)/o)},dr=(e,i,t)=>{if(!me(i))return He(i);let r=e.daysUntilDue;return r===null?"":r===0?c("panel.list.due_today",t):r<0?c("panel.list.days_overdue",t,"{count}",Math.abs(r)):c("panel.list.days_left",t,"{count}",r)},et=(e,i,t,r)=>{let n=t.trim().toLowerCase();if(!n&&!r.length)return e;let a=new Map;return r.length&&i.forEach(o=>a.set(o.unique_id,o.labels)),e.filter(o=>{if(n&&!`${o.title}
${o.description??""}
${o.group_id??""}`.toLowerCase().includes(n))return!1;if(r.length){let l=a.get(o.id)??[];if(!r.some(s=>l.includes(s)))return!1}return!0})},ur=(e,i)=>{let t=new Set(e.map(n=>n.id)),r=new Set;return i.forEach(n=>{t.has(n.unique_id)&&n.labels.forEach(a=>r.add(a))}),r},hr=(e,i)=>{let t=e.filter(r=>i.has(r));return t.length===e.length?e:t},Be=e=>e.completedToday&&e.status!=="overdue"?"done":e.status,tt=(e,i)=>{let t=new Map;return e.forEach(r=>{let n=Be(r);if(n!=="overdue"&&n!=="due_soon")return;let a=i(r),o=t.get(a);o?(o.count+=1,n==="overdue"&&(o.status="overdue")):t.set(a,{count:1,status:n})}),t},ti=(e,i,t)=>{let r=new Intl.Collator(t),n=(o,l)=>o.nextDue&&l.nextDue?o.nextDue.getTime()-l.nextDue.getTime():o.nextDue?-1:l.nextDue?1:r.compare(i(o),i(l)),a={overdue:[],dueSoon:[],upcoming:[],done:[]};return e.forEach(o=>{let l=Be(o);l==="overdue"?a.overdue.push(o):l==="due_soon"?a.dueSoon.push(o):l==="done"?a.done.push(o):a.upcoming.push(o)}),a.overdue.sort(n),a.dueSoon.sort(n),a.upcoming.sort(n),a.done.sort(n),a},pr=(e,i,t,r)=>{let n=new Map;e.forEach(l=>{let s=i(l),d=n.get(s);d?d.push(l):n.set(s,[l])});let a=new Intl.Collator(r);return[...n.keys()].sort((l,s)=>l===""?1:s===""?-1:a.compare(l,s)).map(l=>{let s=ti(n.get(l),t,r);return{group:l,tasks:[...s.overdue,...s.dueSoon,...s.upcoming,...s.done]}})},Ke=class{constructor(i,t){this._fn=i;this._ms=t}schedule(){this.cancel(),this._timer=setTimeout(()=>{this._timer=void 0,this._fn()},this._ms)}cancel(){this._timer!==void 0&&clearTimeout(this._timer),this._timer=void 0}};var it=["days","weeks","months","years"];var mr=500;function gr(e){return{days:c("intervals.days",e),weeks:c("intervals.weeks",e),months:c("intervals.months",e),years:c("intervals.years",e)}}var re=()=>({title:"",trigger_type:"time",interval_value:"",interval_type:"days",last_performed:"",anchor_date:"",active_months:[],icon:"",label:[],tag:"",count_entity_id:"",count_threshold:"",runtime_entity_id:"",runtime_threshold:"",area:"",description:"",group_id:"",notifications_enabled:!1,notification_target:"",notification_time:"09:00",notification_url:"",notify_when:"due_and_overdue",notify_days_before_due:""}),vr=(e,i,t)=>({title:e.title,trigger_type:e.trigger_type??"time",interval_value:e.interval_value,interval_type:e.interval_type,last_performed:e.last_performed??"",anchor_date:e.anchor_date??"",active_months:(e.active_months??[]).map(String),icon:e.icon??"",label:t.map(r=>r.label_id),tag:e.tag_id??"",count_entity_id:e.count_entity_id??"",count_threshold:e.count_threshold??"",runtime_entity_id:e.runtime_entity_id??"",runtime_threshold:e.runtime_threshold??"",area:i?.area_id??"",description:e.description??"",group_id:e.group_id??"",notifications_enabled:e.notifications_enabled??!1,notification_target:e.notification_target??"",notification_time:e.notification_time??"09:00",notification_url:e.notification_url??"",notify_when:e.notify_when??"due_and_overdue",notify_days_before_due:e.notify_days_before_due??""}),Lo=e=>({name:"trigger_type",required:!0,selector:{select:{options:[{value:"time",label:c("trigger_types.time",e)},{value:"date",label:c("trigger_types.date",e)},{value:"count",label:c("trigger_types.count",e)},{value:"runtime",label:c("trigger_types.runtime",e)}],mode:"dropdown"}}}),Ho=e=>{let i;try{i=new Intl.DateTimeFormat(e,{month:"long"})}catch{i=new Intl.DateTimeFormat("en",{month:"long"})}return Array.from({length:12},(t,r)=>({value:String(r+1),label:i.format(new Date(2026,r,1,12))}))},Bo=e=>({name:"active_months",selector:{select:{options:Ho(e),multiple:!0,mode:"dropdown"}}}),fr=e=>({name:"interval_type",required:!0,selector:{select:{options:it.map(i=>({value:i,label:gr(e)[i]})),mode:"dropdown"}}}),ii=["binary_sensor","fan","group","humidifier","input_boolean","light","media_player","remote","script","siren","switch"],No=(e,i)=>e.trigger_type==="date"?[{name:"anchor_date",required:!0,selector:{date:{}}},{name:"interval_value",required:!0,selector:{number:{min:1,mode:"box"}}},fr(i)]:e.trigger_type==="count"?[{name:"count_entity_id",required:!0,selector:{entity:{filter:{domain:ii}}}},{name:"count_threshold",required:!0,selector:{number:{min:1,mode:"box"}}}]:e.trigger_type==="runtime"?[{name:"runtime_entity_id",required:!0,selector:{entity:{filter:{domain:"sensor"}}}},{name:"runtime_threshold",required:!0,selector:{number:{min:.1,step:.1,mode:"box"}}}]:[{name:"interval_value",required:!0,selector:{number:{min:1,mode:"box"}}},fr(i),Bo(i)],ri=(e,i)=>({name:"group_id",selector:{select:{options:[{value:"",label:c("common.ungrouped",i)},...e.map(t=>({value:t,label:t}))],mode:"dropdown",custom_value:!0}}}),rt=(e,i)=>[{name:"title",required:!0,selector:{text:{}}},Lo(i),...No(e,i)],nt={name:"last_performed",selector:{date:{}}},at=(e,i)=>[ri(e,i),{name:"icon",selector:{icon:{}}},{name:"tag",selector:{entity:{filter:{domain:"tag"}}}},{name:"area",selector:{area:{}}},{name:"label",selector:{label:{multiple:!0}}}],ot=e=>({name:"description",selector:{text:e?{multiline:!0}:{}}}),st=(e,i,t)=>{let r={name:"notifications_enabled",selector:{boolean:{}}};return e.notifications_enabled?[r,{name:"notification_target",selector:{select:{options:[{value:"",label:c("common.none",t)},...i.map(n=>({value:n,label:n}))],mode:"dropdown",custom_value:!0}}},{name:"notify_when",selector:{select:{options:[{value:"due",label:c("notifications.when.due",t)},{value:"overdue",label:c("notifications.when.overdue",t)},{value:"due_and_overdue",label:c("notifications.when.due_and_overdue",t)}],mode:"dropdown"}}},...e.trigger_type==="time"||e.trigger_type==="date"?[{name:"notify_days_before_due",selector:{number:{min:1,mode:"box"}}}]:[],{name:"notification_time",selector:{time:{no_second:!0}}},{name:"notification_url",selector:{text:{}}}]:[r]},Mo=1900,Po=2200,fe=e=>{let i=/^(\d{4})-(\d{2})-(\d{2})$/.exec((e??"").trim().split("T")[0]);if(!i)return null;let[t,r,n]=i.slice(1).map(Number);if(t<Mo||t>Po)return null;let a=new Date(Date.UTC(t,r-1,n));return a.getUTCMonth()!==r-1||a.getUTCDate()!==n?null:`${i[1]}-${i[2]}-${i[3]}`},lt=e=>!!e.last_performed?.trim()&&fe(e.last_performed)===null,ct=e=>e.title?.trim()?e.trigger_type==="count"?!!(e.count_entity_id?.trim()&&e.count_threshold):e.trigger_type==="runtime"?!!(e.runtime_entity_id?.trim()&&e.runtime_threshold):e.trigger_type==="date"?!!(fe(e.anchor_date)&&e.interval_value&&e.interval_type):!!(e.interval_value&&e.interval_type):!1,yr=e=>({notifications_enabled:e.notifications_enabled??!1,notification_target:e.notification_target?.trim()||null,notification_time:e.notification_time?.trim()||"09:00",notification_url:e.notification_url?.trim()||null,notify_when:e.notify_when||"due_and_overdue",notify_days_before_due:e.notify_days_before_due===""||e.notify_days_before_due==null?null:Number(e.notify_days_before_due)}),br=e=>{let i=e.trigger_type==="count",t=e.trigger_type==="runtime",r=e.trigger_type==="date",n=!i&&!t&&!r;return{trigger_type:e.trigger_type||"time",interval_value:i||t?1:Number(e.interval_value),interval_type:i||t?"days":e.interval_type,anchor_date:r?fe(e.anchor_date):null,active_months:n?(e.active_months??[]).map(Number):[],count_entity_id:i&&e.count_entity_id?.trim()||null,count_threshold:i?Number(e.count_threshold):0,runtime_entity_id:t&&e.runtime_entity_id?.trim()||null,runtime_threshold:t?Number(e.runtime_threshold):0}},dt=e=>{let i=br(e),t=fe(e.last_performed);return{title:e.title.trim(),interval_value:i.interval_value,interval_type:i.interval_type,trigger_type:i.trigger_type,...t?{last_performed:t}:{},tag_id:e.tag?.trim()||void 0,icon:e.icon?.trim()||"mdi:calendar-check",labels:e.label??[],area_id:e.area?.trim()||void 0,description:e.description||void 0,group_id:e.group_id?.trim()||void 0,...i.anchor_date?{anchor_date:i.anchor_date}:{},...i.active_months.length?{active_months:i.active_months}:{},...i.count_entity_id?{count_entity_id:i.count_entity_id,count_threshold:i.count_threshold}:{},...i.runtime_entity_id?{runtime_entity_id:i.runtime_entity_id,runtime_threshold:i.runtime_threshold}:{},...yr(e)}},ni=(e,i)=>({title:e.title.trim(),...br(e),last_performed:fe(e.last_performed)??i,icon:e.icon?.trim()||"mdi:calendar-check",labels:e.label??[],tag_id:e.tag?.trim()||null,area_id:e.area?.trim()||null,description:e.description??"",group_id:e.group_id?.trim()||null,...yr(e)}),Fo=["trigger_type","interval_value","interval_type","anchor_date","active_months","count_entity_id","count_threshold","runtime_entity_id","runtime_threshold"],Oo=new Set(["labels","active_months"]),_r=(e,i)=>Array.isArray(i)&&Oo.has(e)?JSON.stringify(i.map(String).sort()):JSON.stringify(i??null),wr=(e,i)=>{let t={};return Object.entries(i).forEach(([r,n])=>{_r(r,n)!==_r(r,e[r])&&(t[r]=n)}),i.trigger_type!==e.trigger_type&&Fo.forEach(r=>{t[r]=i[r]}),t};var Tr=["title","description","interval_value","interval_type","last_performed","icon","group_id","trigger_type","anchor_date","active_months","count_entity_id","count_threshold","runtime_entity_id","runtime_threshold"],Uo=["time","date","count","runtime"],Er=e=>{let i=[],t=[],r="",n=!1,a=e.charCodeAt(0)===65279?1:0,o=()=>{t.push(r),r=""},l=()=>{o(),t.some(s=>s.trim()!=="")&&i.push(t),t=[]};for(;a<e.length;){let s=e[a];if(n){if(s==='"'){if(e[a+1]==='"'){r+='"',a+=2;continue}n=!1,a+=1;continue}r+=s,a+=1;continue}if(s==='"'&&r===""){n=!0,a+=1;continue}if(s===","){o(),a+=1;continue}if(s===`
`||s==="\r"){s==="\r"&&e[a+1]===`
`&&(a+=1),l(),a+=1;continue}r+=s,a+=1}return(r!==""||t.length)&&l(),i},Go=/^\d{4}-\d{2}-\d{2}$/,xr=/^[a-z0-9_]+\.[a-z0-9_]+$/,jo=/^'*[=+\-@\t\r]/,Vo=/^'+[=+\-@\t\r]/,qo=e=>Vo.test(e)?e.slice(1):e,kr=e=>Go.test(e)?fe(e):null,Sr=(e,i="en")=>{let t=(o,...l)=>c(`panel.dialog.templates.csv_errors.${o}`,i,...l);if(!e.length)return{tasks:[],errors:[t("empty_file")]};let r=e[0].map(o=>o.trim().toLowerCase());if(!r.includes("title"))return{tasks:[],errors:[t("no_title_header")]};let n=[],a=[];return e.slice(1).forEach((o,l)=>{let s=l+2,d=D=>{let C=r.indexOf(D);return C>=0?qo(o[C]??"").trim():""},h=(D,C)=>{a.push(t(D,"{line}",s,"{value}",C??""))},p=d("title");if(!p)return h("missing_title");let _=d("trigger_type").toLowerCase(),v=_===""?"time":_;if(!Uo.includes(v))return h("invalid_trigger_type",_);let w=v==="time"||v==="date",x=1,H="days";if(w){let D=d("interval_value"),C=D===""?30:Number(D);if(!Number.isFinite(C)||C<1)return h("invalid_interval_value",D);x=Math.floor(C);let M=d("interval_type").toLowerCase();if(H=M===""?"days":M,!it.includes(H))return h("invalid_interval_type",M)}let oe=d("last_performed"),ui=oe?kr(oe):void 0;if(ui===null)return h("invalid_last_performed");let se={title:p,description:d("description")||void 0,trigger_type:v,interval_value:x,interval_type:H,last_performed:ui,icon:d("icon")||void 0,group_id:d("group_id")||void 0};if(v==="date"){let D=kr(d("anchor_date"));if(!D)return h("invalid_anchor_date");se.anchor_date=D}else if(v==="time"){let D=d("active_months");if(D){let C=D.split(/[\s,;]+/).filter(Boolean).map(Number);if(!C.every(M=>Number.isInteger(M)&&M>=1&&M<=12))return h("invalid_active_months");se.active_months=[...new Set(C)].sort((M,tn)=>M-tn)}}else if(v==="count"){let D=d("count_entity_id").toLowerCase();if(!xr.test(D)||!ii.includes(D.split(".")[0]))return h("invalid_count_entity");let C=Number(d("count_threshold")||NaN);if(!Number.isInteger(C)||C<1)return h("invalid_count_threshold");se.count_entity_id=D,se.count_threshold=C}else{let D=d("runtime_entity_id").toLowerCase();if(!xr.test(D)||D.split(".")[0]!=="sensor")return h("invalid_runtime_entity");let C=Number(d("runtime_threshold")||NaN);if(!Number.isFinite(C)||C<=0)return h("invalid_runtime_threshold");se.runtime_entity_id=D,se.runtime_threshold=C}n.push(se)}),{tasks:n,errors:a}},Ar=e=>({...re(),title:e.title,description:e.description??"",trigger_type:e.trigger_type,interval_value:e.interval_value,interval_type:e.interval_type,last_performed:e.last_performed??"",icon:e.icon??"",group_id:e.group_id??"",anchor_date:e.anchor_date??"",active_months:(e.active_months??[]).map(String),count_entity_id:e.count_entity_id??"",count_threshold:e.count_threshold??"",runtime_entity_id:e.runtime_entity_id??"",runtime_threshold:e.runtime_threshold??""}),Wo=e=>{let i=jo.test(e)?`'${e}`:e;return/[",\n\r]/.test(i)?`"${i.replace(/"/g,'""')}"`:i},Zo=e=>{let i=e.trigger_type??"time",t={title:e.title,description:e.description??"",interval_value:String(e.interval_value),interval_type:e.interval_type,last_performed:e.last_performed?be(e.last_performed):"",icon:e.icon??"",group_id:e.group_id??"",trigger_type:i,anchor_date:i==="date"&&e.anchor_date?be(e.anchor_date):"",active_months:i==="time"?(e.active_months??[]).join(" "):"",count_entity_id:i==="count"?e.count_entity_id??"":"",count_threshold:i==="count"&&e.count_threshold!=null?String(e.count_threshold):"",runtime_entity_id:i==="runtime"?e.runtime_entity_id??"":"",runtime_threshold:i==="runtime"&&e.runtime_threshold!=null?String(e.runtime_threshold):""};return Tr.map(r=>t[r])},$r=e=>{let i=[Tr.join(",")];return e.forEach(t=>i.push(Zo(t).map(Wo).join(","))),i.join(`\r
`)+`\r
`};var ut=class{constructor(){this._current=0;this._connected=!1}connect(){return this._current+=1,this._connected=!0,this._current}disconnect(){this._current+=1,this._connected=!1}isCurrent(i){return this._connected&&i===this._current}},ai=e=>{if(e)try{Promise.resolve(e()).catch(()=>{})}catch{}},Dr=async(e,i)=>{let t=await e;if(i())return t;ai(t)};var ht=e=>Object.keys(e.services?.notify??{}).filter(i=>i!=="notify").map(i=>`notify.${i}`).sort((i,t)=>i.localeCompare(t)),B=e=>customElements.get("ha-dialog-footer")?u`<ha-dialog-footer slot="footer">${e}</ha-dialog-footer>`:e,pt=(e,i,t,r=n=>ar(n,t))=>e?.length?u`
        <ul class="history-list">
            ${e.slice(-i).reverse().map(n=>u`
                <li>
                    ${r(Le(n.performed))}${n.note?u` — <span class="history-note">${n.note}</span>`:f}
                </li>
            `)}
        </ul>
    `:f,mt=$`
    .history-list {
        margin: 0;
        padding-left: 18px;
        font-size: 14px;
    }

    /* Wrap a long (uncapped) history list so the dialog doesn't grow. */
    .history-scroll {
        max-height: 180px;
        overflow-y: auto;
    }

    .history-list li {
        margin: 2px 0;
    }

    .history-note {
        color: var(--secondary-text-color);
    }
`;var gt=e=>e.callWS({type:"config/entity_registry/list"}),ft=e=>e.callWS({type:"config/label_registry/list"}),Cr=e=>e.callWS({type:"tasks/get_tasks"}),zr=(e,i)=>e.callWS({type:"tasks/get_task",task_id:i}),_t=(e,i)=>e.callWS({type:"tasks/add_task",...i}),Rr=(e,i)=>e.callWS({type:"tasks/remove_task",task_id:i}),Ir=(e,i,t)=>e.callWS({type:"tasks/complete_task",task_id:i,...t?{note:t}:{}}),vt=(e,i)=>e.callWS({type:"tasks/update_task",...i}),Lr=e=>e.callWS({type:"tasks/get_groups"}),Hr=(e,i)=>e.callWS({type:"tasks/create_group",group_id:i}),Br=(e,i,t)=>e.callWS({type:"tasks/rename_group",old_group_id:i,new_group_id:t}),Nr=(e,i)=>e.callWS({type:"tasks/delete_group",group_id:i}),Mr=e=>e.callWS({type:"tasks/get_config"}),Pr=(e,i)=>e.connection.subscribeMessage(i,{type:"tasks/subscribe_updates"});var Fr={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Or=e=>(...i)=>({_$litDirective$:e,values:i}),yt=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,t,r){this._$Ct=i,this._$AM=t,this._$Ci=r}_$AS(i,t){return this.update(i,t)}update(i,t){return this.render(...t)}};var{I:Yo}=Ci,Ur=e=>e;var Gr=()=>document.createComment(""),we=(e,i,t)=>{let r=e._$AA.parentNode,n=i===void 0?e._$AB:i._$AA;if(t===void 0){let a=r.insertBefore(Gr(),n),o=r.insertBefore(Gr(),n);t=new Yo(a,o,e,e.options)}else{let a=t._$AB.nextSibling,o=t._$AM,l=o!==e;if(l){let s;t._$AQ?.(e),t._$AM=e,t._$AP!==void 0&&(s=e._$AU)!==o._$AU&&t._$AP(s)}if(a!==n||l){let s=t._$AA;for(;s!==a;){let d=Ur(s).nextSibling;Ur(r).insertBefore(s,n),s=d}}}return t},ne=(e,i,t=e)=>(e._$AI(i,t),e),Jo={},jr=(e,i=Jo)=>e._$AH=i,Vr=e=>e._$AH,bt=e=>{e._$AR(),e._$AA.remove()};var qr=(e,i,t)=>{let r=new Map;for(let n=i;n<=t;n++)r.set(e[n],n);return r},oi=Or(class extends yt{constructor(e){if(super(e),e.type!==Fr.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,i,t){let r;t===void 0?t=i:i!==void 0&&(r=i);let n=[],a=[],o=0;for(let l of e)n[o]=r?r(l,o):o,a[o]=t(l,o),o++;return{values:a,keys:n}}render(e,i,t){return this.dt(e,i,t).values}update(e,[i,t,r]){let n=Vr(e),{values:a,keys:o}=this.dt(i,t,r);if(!Array.isArray(n))return this.ut=o,a;let l=this.ut??(this.ut=[]),s=[],d,h,p=0,_=n.length-1,v=0,w=a.length-1;for(;p<=_&&v<=w;)if(n[p]===null)p++;else if(n[_]===null)_--;else if(l[p]===o[v])s[v]=ne(n[p],a[v]),p++,v++;else if(l[_]===o[w])s[w]=ne(n[_],a[w]),_--,w--;else if(l[p]===o[w])s[w]=ne(n[p],a[w]),we(e,s[w+1],n[p]),p++,w--;else if(l[_]===o[v])s[v]=ne(n[_],a[v]),we(e,n[p],n[_]),_--,v++;else if(d===void 0&&(d=qr(o,v,w),h=qr(l,p,_)),d.has(l[p]))if(d.has(l[_])){let x=h.get(o[v]),H=x!==void 0?n[x]:null;if(H===null){let oe=we(e,n[p]);ne(oe,a[v]),s[v]=oe}else s[v]=ne(H,a[v]),we(e,n[p],H),n[x]=null;v++}else bt(n[_]),_--;else bt(n[p]),p++;for(;v<=w;){let x=we(e,s[w+1]);ne(x,a[v]),s[v++]=x}for(;p<=_;){let x=n[p++];x!==null&&bt(x)}return this.ut=o,jr(e,s),U}});var Xo=(e,i)=>{let t=e.language,r=me(i),n=r?ge(i,t):He(i);return{heading:c("panel.dialog.confirm_complete.title",t),message:c(r?"panel.dialog.confirm_complete.message":"panel.dialog.confirm_complete.message_progress",t,"{title}",i.title,"{interval}",n),confirmLabel:c("panel.dialog.confirm_complete.actions.confirm",t),cancelLabel:c("common.cancel",t),input:{label:c("panel.dialog.confirm_complete.note_label",t)},onConfirm:()=>{}}},Wr=(e,i,t,r,n=a=>a())=>{let a=t.language;i?.open({...Xo(t,r),onConfirm:o=>n(async()=>{try{await Ir(t,r.id,o),E(e,c("panel.cards.current.alerts.complete_success",a,"{title}",r.title))}catch(l){console.error("Failed to complete task:",l),E(e,c("panel.cards.current.alerts.complete_error",a))}})})},Zr=(e,i,t,r,n)=>{let a=t.language;i?.open({heading:c("panel.dialog.confirm_remove.title",a),message:c("panel.dialog.confirm_remove.message",a,"{title}",r?.title??""),confirmLabel:c("panel.dialog.confirm_remove.actions.confirm",a),cancelLabel:c("common.cancel",a),destructive:!0,onConfirm:async()=>{try{await Rr(t,n)}catch(o){console.error("Failed to remove task:",o),E(e,c("panel.cards.current.alerts.remove_error",a))}}})};var xe=class extends T{constructor(){super(...arguments);this._opts=null}open(t){this._opts=t}_close(){this._opts=null}_handleConfirm(){let t=this._opts?.onConfirm,r=this._input?.value.trim()||void 0;this._close(),t?.(r)}_renderButtons(){return u`
            <ha-button
                data-dialog="close"
                appearance="plain"
                slot="secondaryAction"
                @click=${this._close}
            >
                ${this._opts.cancelLabel}
            </ha-button>
            <ha-button
                slot="primaryAction"
                class="${this._opts.destructive?"warning":""}"
                @click=${this._handleConfirm}
            >
                ${this._opts.confirmLabel}
            </ha-button>
        `}render(){return this._opts?u`
            <ha-dialog
                open
                heading="${this._opts.heading}"
                header-title="${this._opts.heading}"
                @closed=${this._close}
            >
                <p>${this._opts.message}</p>

                ${this._opts.input?u`
                    <label class="confirm-input-label">
                        ${this._opts.input.label}
                        <input
                            class="confirm-input"
                            type="text"
                            maxlength=${mr}
                            placeholder=${this._opts.input.placeholder??""}
                        />
                    </label>
                `:f}

                ${B(this._renderButtons())}
            </ha-dialog>
        `:u``}};xe.styles=[L,$`
        .confirm-input-label {
            display: block;
            font-size: 12px;
            font-weight: 500;
            color: var(--secondary-text-color);
        }

        .confirm-input {
            display: block;
            width: 100%;
            box-sizing: border-box;
            margin-top: 4px;
            padding: 8px 10px;
            font-size: 14px;
            color: var(--primary-text-color);
            background: var(--secondary-background-color);
            border: 1px solid var(--divider-color);
            border-radius: 8px;
            outline: none;
        }
    `],g([y()],xe.prototype,"_opts",2),g([R(".confirm-input")],xe.prototype,"_input",2);customElements.get("hm-confirm-dialog")||customElements.define("hm-confirm-dialog",xe);var Ko=3,si=[{bucket:"overdue",key:"overdue",label:"panel.list.overdue",icon:"mdi:alert-circle-outline"},{bucket:"due_soon",key:"dueSoon",label:"panel.list.due_soon",icon:"mdi:clock-alert-outline"},{bucket:"upcoming",key:"upcoming",label:"panel.list.upcoming",icon:"mdi:calendar-check-outline"},{bucket:"done",key:"done",label:"panel.list.done_today",icon:"mdi:check-circle-outline"}],Yr={time:"mdi:calendar-refresh",date:"mdi:calendar-star",count:"mdi:counter",runtime:"mdi:timer-cog-outline"},ci=17,Jr=2*Math.PI*ci,li=e=>e.raw.group_id?.trim()||"",Xr=e=>e.raw.title,Qo=e=>e&&/^[a-z-]+$/.test(e)?`var(--${e}-color)`:e,S=class extends T{constructor(){super(...arguments);this.tasks=[];this.groups=[];this.heading="";this.dueSoonDays=14;this.today="";this.searchMode="toggle";this.showGroupChips=!0;this.groupFilter=null;this.groupBy="status";this.readonly=!1;this._completing=new Set;this._expandedTasks=new Set;this._collapsed=new Set;this._searchQuery="";this._searchOpen=!1;this._statusFilter="";this._formatDate=t=>{let r=this.hass?.locale?.language??this.hass?.language??"en";if(this._dateFormats?.lang!==r){let a=r;try{new Intl.DateTimeFormat(a)}catch{a=void 0}this._dateFormats={lang:r,short:new Intl.DateTimeFormat(a,{month:"short",day:"numeric"}),withYear:new Intl.DateTimeFormat(a,{month:"short",day:"numeric",year:"numeric"})}}return(t.getFullYear()===Number(this._today.slice(0,4))?this._dateFormats.short:this._dateFormats.withYear).format(t)}}get _hasUngrouped(){return this.tasks.some(t=>!t.group_id?.trim())}get _activeGroup(){let t=this.groupFilter;return t===null?null:t===""?this._hasUngrouped?"":null:this.groups.includes(t)?t:null}get _today(){return this.today||j(new Date,this.hass?.config?.time_zone)}get _view(){let t=this.hass?.language??"en",r=this._today,n=[this.tasks,this.groups,this._searchQuery,this.groupFilter,this._statusFilter,this.dueSoonDays,this.groupBy,t,r],a=this._viewCache;if(a&&a.deps.every((w,x)=>w===n[x]))return a.view;let o=et(this.tasks,[],this._searchQuery,[]).map(w=>({raw:w,...Qe(w,this.dueSoonDays,r)})),l=tt(o,li),s=this._activeGroup,d=s===null?o:o.filter(w=>li(w)===s),h=ti(d,Xr,t),p={overdue:h.overdue.length,due_soon:h.dueSoon.length,upcoming:h.upcoming.length,done:h.done.length},_;if(this.groupBy==="group"){let w=this._statusFilter?d.filter(x=>Be(x)===this._statusFilter):d;_=pr(w,li,Xr,t).map(({group:x,tasks:H})=>({key:`group:${x}`,tone:"group",label:x||c("common.ungrouped",t),tasks:H,attention:l.get(x)}))}else{let w=h;if(this._statusFilter){let x=si.find(H=>H.bucket===this._statusFilter).key;w={overdue:[],dueSoon:[],upcoming:[],done:[],[x]:h[x]}}_=si.map(({bucket:x,key:H,label:oe})=>({key:`status:${x}`,tone:x,label:c(oe,t),tasks:w[H]})).filter(x=>x.tasks.length>0)}let v={counts:p,sections:_,groupAttention:l};return this._viewCache={deps:n,view:v},v}_fire(t,r){this.dispatchEvent(new CustomEvent(t,{detail:r,bubbles:!0,composed:!0}))}_completeTask(t){this._completing.has(t.id)||Wr(this,this._confirmDialog,this.hass,t,async r=>{this._completing=new Set(this._completing).add(t.id);try{await r()}finally{let n=new Set(this._completing);n.delete(t.id),this._completing=n}})}_removeTask(t){let r=this.tasks.find(n=>n.id===t);Zr(this,this._confirmDialog,this.hass,r,t)}_toggleExpand(t){let r=new Set(this._expandedTasks);r.has(t)?r.delete(t):r.add(t),this._expandedTasks=r}_toggleSection(t){let r=new Set(this._collapsed);r.has(t)?r.delete(t):r.add(t),this._collapsed=r}_toggleStatusFilter(t){this._statusFilter=this._statusFilter===t?"":t;let r=`status:${t}`;if(this._collapsed.has(r)){let n=new Set(this._collapsed);n.delete(r),this._collapsed=n}}_setGroupFilter(t){this.groupFilter=t,this._fire("group-filter-changed",{group:t})}_setGroupBy(t){this.groupBy!==t&&(this.groupBy=t,this._fire("group-by-changed",{groupBy:t}))}async _toggleSearch(){if(this._searchOpen){this._searchOpen=!1,this._searchQuery="";return}this._searchOpen=!0,await this.updateComplete,this._searchInput?.focus()}_onSearchKeydown(t){t.key==="Escape"&&(this._searchQuery="",this.searchMode==="toggle"&&(this._searchOpen=!1))}render(){if(!this.hass)return u``;let t=this.hass.language,r=this._view,n=this.searchMode==="toggle"&&(this._searchOpen||!!this._searchQuery),a=this.showGroupChips&&this.groups.length>0,o=r.sections.reduce((l,s)=>l+s.tasks.length,0);return u`
            ${this._renderHeader(r.counts,n)}
            ${n?u`<div class="search-row">${this._renderSearchField()}</div>`:f}
            ${this._renderSummary(r.counts)}
            ${a?this._renderGroupChips(r):f}
            ${this._renderToolbar()}

            <div class="task-list">
                ${oi(r.sections,l=>l.key,l=>this._renderSection(l))}

                ${o===0?u`
                    <div class="empty">
                        <ha-icon icon="mdi:clipboard-check-outline"></ha-icon>
                        <span>${c("panel.list.no_tasks",t)}</span>
                    </div>
                `:f}
            </div>

            <hm-confirm-dialog></hm-confirm-dialog>
        `}_renderHeader(t,r){let n=this.hass.language,a=t.overdue+t.due_soon,o=t.overdue?"overdue":t.due_soon?"due_soon":"done";return u`
            <div class="header">
                <div class="header-icon ${o}">
                    <ha-icon icon=${a?"mdi:clipboard-text-clock-outline":"mdi:check-decagram-outline"}></ha-icon>
                </div>
                <div class="header-text">
                    <div class="title">${this.heading}</div>
                    <div class="subtitle ${o}">
                        ${a?c("panel.list.needs_attention",n,"{count}",a):c("panel.list.all_caught_up",n)}
                    </div>
                </div>
                ${this.searchMode==="header"?u`
                    <div class="header-search">${this._renderSearchField()}</div>
                `:u`
                    <button
                        class="icon-button ${r?"active":""}"
                        @click=${this._toggleSearch}
                        title=${c("panel.list.search",n)}
                        aria-label=${c("panel.list.search",n)}
                        aria-pressed=${r?"true":"false"}
                    >
                        <ha-icon icon="mdi:magnify"></ha-icon>
                    </button>
                `}
            </div>
        `}_renderSearchField(){let t=this.hass.language;return u`
            <div class="search">
                <ha-icon icon="mdi:magnify"></ha-icon>
                <input
                    type="search"
                    .value=${this._searchQuery}
                    @input=${r=>this._searchQuery=r.target.value}
                    @keydown=${this._onSearchKeydown}
                    placeholder=${c("panel.list.search",t)}
                    aria-label=${c("panel.list.search",t)}
                />
                ${this._searchQuery?u`
                    <button
                        class="icon-button small"
                        @click=${()=>{this._searchQuery="",this._searchInput?.focus()}}
                        title=${c("panel.list.clear_search",t)}
                        aria-label=${c("panel.list.clear_search",t)}
                    >
                        <ha-icon icon="mdi:close"></ha-icon>
                    </button>
                `:f}
            </div>
        `}_renderSummary(t){let r=this.hass.language;return u`
            <div class="summary ${this._statusFilter?"filtering":""}">
                ${si.slice(0,3).map(({bucket:n,label:a,icon:o})=>{let l=t[n],s=this._statusFilter===n;return u`
                        <button
                            class="tile ${n} ${l===0?"zero":""} ${s?"active":""}"
                            aria-pressed=${s?"true":"false"}
                            @click=${()=>this._toggleStatusFilter(n)}
                        >
                            <ha-icon icon=${o}></ha-icon>
                            <span class="tile-count">${l}</span>
                            <span class="tile-label">${c(a,r)}</span>
                        </button>
                    `})}
            </div>
        `}_renderGroupChips(t){let r=this.hass.language,n=this._activeGroup,a=(o,l)=>{let s=n===o,d=o===null?void 0:t.groupAttention.get(o);return u`
                <button
                    class="chip ${s?"selected":""}"
                    aria-pressed=${s?"true":"false"}
                    @click=${()=>this._setGroupFilter(s?null:o)}
                >
                    ${l}
                    ${d?u`
                        <span class="chip-badge ${d.status}">${d.count}</span>
                    `:f}
                </button>
            `};return u`
            <div class="chips" role="group">
                ${a(null,c("panel.list.all_groups",r))}
                ${this.groups.map(o=>a(o,o))}
                ${this._hasUngrouped?a("",c("common.ungrouped",r)):f}
            </div>
        `}_renderToolbar(){let t=this.hass.language,r=(n,a)=>u`
            <button
                class=${this.groupBy===n?"selected":""}
                aria-pressed=${this.groupBy===n?"true":"false"}
                @click=${()=>this._setGroupBy(n)}
            >${a}</button>
        `;return u`
            <div class="list-toolbar">
                <slot name="filters"></slot>
                <div class="segmented" role="group" aria-label=${c("panel.list.group_by",t)}>
                    <span class="segmented-label">${c("panel.list.group_by",t)}</span>
                    ${r("status",c("panel.list.by_status",t))}
                    ${r("group",c("panel.dialog.move_task.fields.group_id.heading",t))}
                </div>
            </div>
        `}_renderSection(t){let r=this._collapsed.has(t.key);return u`
            <section class="section ${t.tone}">
                <button
                    class="section-header"
                    aria-expanded=${r?"false":"true"}
                    @click=${()=>this._toggleSection(t.key)}
                >
                    <span class="section-title">${t.label}</span>
                    <span class="section-count">${t.tasks.length}</span>
                    ${t.attention?u`
                        <span class="chip-badge ${t.attention.status}">${t.attention.count}</span>
                    `:f}
                    <span class="section-rule"></span>
                    <ha-icon class="chevron ${r?"collapsed":""}" icon="mdi:chevron-down"></ha-icon>
                </button>
                ${r?f:u`
                    <div class="rows">
                        ${oi(t.tasks,n=>n.raw.id,n=>this._renderRow(n))}
                    </div>
                `}
            </section>
        `}_renderRow(t){let r=t.raw,n=this.hass.language,a=Be(t),o=a==="done",l=this._expandedTasks.has(r.id),s=this._completing.has(r.id),d=!!r.group_id&&this._activeGroup===null&&this.groupBy!=="group",h=o?c("panel.list.done",n):dr(t,r,n),p;return o&&t.nextDue?p=c("panel.list.next_due",n,"{date}",this._formatDate(t.nextDue)):!o&&t.nextDue&&(p=this._formatDate(t.nextDue)),u`
            <div class="row ${a} ${l?"expanded":""} ${s?"completing":""}">
                <button
                    class="row-main"
                    aria-expanded=${l?"true":"false"}
                    @click=${()=>this._toggleExpand(r.id)}
                >
                    ${this._renderRing(t,a)}
                    <span class="row-text">
                        <span class="row-title">${r.title}</span>
                        <span class="row-meta">
                            <!-- Narrow layouts show the due pill here instead of in .row-due. -->
                            <span class="pill meta-due">${h}</span>
                            ${d?u`
                                <span class="meta-item meta-group">
                                    <ha-icon icon="mdi:folder-outline"></ha-icon>
                                    <span class="meta-text">${r.group_id}</span>
                                </span>
                            `:f}
                            <span class="meta-item meta-interval">
                                <ha-icon icon="mdi:repeat"></ha-icon>${ge(r,n)}
                            </span>
                        </span>
                    </span>
                    <span class="row-due">
                        <span class="pill">${h}</span>
                        ${p?u`<span class="due-date">${p}</span>`:f}
                    </span>
                </button>
                <button
                    class="check"
                    @click=${()=>this._completeTask(r)}
                    ?disabled=${s||o}
                    title=${c(o?"panel.list.done":"panel.list.complete",n)}
                    aria-label=${`${c(o?"panel.list.done":"panel.list.complete",n)}: ${r.title}`}
                >
                    <ha-icon icon="mdi:check-bold"></ha-icon>
                </button>
                ${l?this._renderDetails(t):f}
            </div>
        `}_renderRing(t,r){let n=r==="done"?1:ei(t.raw,t,this._today),a=t.raw.icon||Yr[t.raw.trigger_type??"time"]||Yr.time;return u`
            <span class="ring">
                <svg viewBox="0 0 40 40" aria-hidden="true">
                    <circle class="ring-track" cx="20" cy="20" r=${ci}></circle>
                    ${n>.02?Ai`
                        <circle
                            class="ring-arc"
                            cx="20" cy="20" r=${ci}
                            stroke-dasharray=${Jr}
                            stroke-dashoffset=${Jr*(1-n)}
                        ></circle>
                    `:f}
                </svg>
                <ha-icon .icon=${a}></ha-icon>
            </span>
        `}_renderDetails(t){let r=t.raw,n=this.hass.language,a=me(r),o=ei(r,t,this._today),l=r.area_id?this.hass.areas?.[r.area_id]?.name:void 0,s=this.labelsByTask?.get(r.id)??[];return u`
            <div class="details">
                ${r.description?u`<p class="description">${r.description}</p>`:f}

                <div class="facts">
                    <div class="fact">
                        <span class="fact-label">${c("panel.list.last_performed",n)}</span>
                        <span class="fact-value">
                            ${r.last_performed?this._formatDate(Le(r.last_performed)):"\u2014"}
                        </span>
                    </div>
                    ${a?u`
                        <div class="fact">
                            <span class="fact-label">${c("panel.cards.current.next",n)}</span>
                            <span class="fact-value">${t.nextDue?this._formatDate(t.nextDue):"\u2014"}</span>
                        </div>
                    `:u`
                        <div class="fact">
                            <span class="fact-label">${c("panel.list.progress",n)}</span>
                            <span class="fact-value">${He(r)}</span>
                            <span class="bar"><span style="width: ${Math.round(o*100)}%"></span></span>
                        </div>
                    `}
                    <div class="fact">
                        <span class="fact-label">${c("panel.list.repeats",n)}</span>
                        <span class="fact-value">${ge(r,n)}</span>
                    </div>
                    ${l?u`
                        <div class="fact">
                            <span class="fact-label">${c("panel.cards.new.fields.area.heading",n)}</span>
                            <span class="fact-value">${l}</span>
                        </div>
                    `:f}
                    ${s.length?u`
                        <div class="fact">
                            <span class="fact-label">${c("panel.cards.new.fields.label.heading",n)}</span>
                            <span class="fact-value fact-labels">
                                ${s.map(d=>u`
                                    <span class="label-chip" style=${`--label-color: ${Qo(d.color)??"var(--primary-color)"}`}>
                                        ${d.icon?u`<ha-icon .icon=${d.icon}></ha-icon>`:f}${d.name}
                                    </span>
                                `)}
                            </span>
                        </div>
                    `:f}
                </div>

                ${r.history?.length?u`
                    <div class="history">
                        <span class="fact-label">${c("panel.list.history",n)}</span>
                        ${pt(r.history,Ko,this.hass.locale,this._formatDate)}
                    </div>
                `:f}

                ${this.readonly?f:u`
                    <div class="details-actions">
                        <button class="action-button" @click=${()=>this._fire("task-edit",{taskId:r.id})}>
                            <ha-icon icon="mdi:pencil-outline"></ha-icon>
                            ${c("panel.cards.current.actions.edit",n)}
                        </button>
                        <button class="action-button" @click=${()=>this._fire("task-move",{taskId:r.id})}>
                            <ha-icon icon="mdi:folder-move-outline"></ha-icon>
                            ${c("panel.cards.current.actions.move",n)}
                        </button>
                        <button class="action-button danger" @click=${()=>this._removeTask(r.id)}>
                            <ha-icon icon="mdi:delete-outline"></ha-icon>
                            ${c("panel.list.remove",n)}
                        </button>
                    </div>
                `}
            </div>
        `}};S.styles=[ye,mt,$`
        :host {
            display: block;
            /* Size-responsive to the list's own width, not the viewport. */
            container-type: inline-size;
        }

        /* Header */
        .header {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 12px;
            padding: 16px 12px 0 16px;
        }

        .header-search {
            flex: 0 1 300px;
            margin-left: auto;
            padding-right: 4px;
        }

        .header-icon {
            flex-shrink: 0;
            display: grid;
            place-items: center;
            width: 42px;
            height: 42px;
            border-radius: 12px;
            background: color-mix(in srgb, var(--hm-c) 14%, transparent);
            color: var(--hm-ink);
            --mdc-icon-size: 22px;
        }

        .header-text {
            flex: 1;
            min-width: 0;
        }

        .title {
            font-size: 18px;
            font-weight: 600;
            line-height: 24px;
            color: var(--primary-text-color);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .subtitle {
            font-size: 13px;
            font-weight: 500;
            line-height: 18px;
            color: var(--hm-ink);
        }

        /* Search */
        .search-row {
            padding: 12px 16px 0;
        }

        .search {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 0 6px 0 12px;
            height: 40px;
            border-radius: 12px;
            background: var(--hm-subtle);
            border: 1px solid transparent;
            color: var(--secondary-text-color);
            --mdc-icon-size: 20px;
            transition: border-color 0.15s;
        }

        .search:focus-within {
            border-color: var(--primary-color);
        }

        .search input {
            flex: 1;
            min-width: 0;
            height: 100%;
            border: none;
            outline: none;
            background: transparent;
            color: var(--primary-text-color);
            font: inherit;
            font-size: 14px;
        }

        .search input::-webkit-search-cancel-button {
            display: none;
        }

        .search input::placeholder {
            color: var(--secondary-text-color);
        }

        /* Summary tiles */
        .summary {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 8px;
            padding: 14px 16px 0;
        }

        .tile {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 2px;
            min-width: 0;
            padding: 10px 12px;
            border-radius: 14px;
            text-align: left;
            background: color-mix(in srgb, var(--hm-c) 12%, transparent);
            transition: box-shadow 0.15s, opacity 0.15s, background-color 0.15s;
        }

        .tile:hover {
            background: color-mix(in srgb, var(--hm-c) 18%, transparent);
        }

        .tile ha-icon {
            position: absolute;
            top: 10px;
            right: 10px;
            color: var(--hm-ink);
            opacity: 0.85;
            --mdc-icon-size: 18px;
        }

        .tile-count {
            font-size: 26px;
            font-weight: 600;
            line-height: 32px;
            color: var(--hm-ink);
            font-variant-numeric: tabular-nums;
        }

        .tile-label {
            max-width: 100%;
            font-size: 12px;
            font-weight: 500;
            color: var(--secondary-text-color);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .tile.zero {
            background: var(--hm-subtle);
        }

        .tile.zero .tile-count,
        .tile.zero ha-icon {
            color: var(--secondary-text-color);
            opacity: 0.6;
        }

        .tile.active {
            box-shadow: inset 0 0 0 2px var(--hm-c);
        }

        .summary.filtering .tile:not(.active) {
            opacity: 0.55;
        }

        /* Group chips */
        .chips {
            display: flex;
            gap: 8px;
            padding: 12px 16px 2px;
            overflow-x: auto;
            scrollbar-width: none;
            /* Fade the trailing edge so overflowing chips read as scrollable. */
            -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent);
            mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent);
        }

        .chips::-webkit-scrollbar {
            display: none;
        }

        .chip {
            flex-shrink: 0;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            height: 32px;
            padding: 0 12px;
            border-radius: 16px;
            border: 1px solid var(--divider-color);
            font-size: 13px;
            font-weight: 500;
            white-space: nowrap;
            color: var(--primary-text-color);
            transition: background-color 0.15s, border-color 0.15s;
        }

        .chip:hover {
            background: var(--hm-subtle);
        }

        .chip.selected {
            background: color-mix(in srgb, var(--primary-color) 14%, transparent);
            border-color: color-mix(in srgb, var(--primary-color) 45%, transparent);
            color: color-mix(in srgb, var(--primary-color) 80%, var(--primary-text-color));
        }

        /* Toolbar: host filters (slot) + the group-by control */
        .list-toolbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 8px 12px;
            padding: 12px 16px 0;
        }

        ::slotted([slot="filters"]) {
            flex: 1 1 auto;
            min-width: 0;
        }

        .segmented {
            display: inline-flex;
            align-items: center;
            gap: 2px;
            margin-left: auto;
            padding: 3px;
            border-radius: 18px;
            background: var(--hm-subtle);
        }

        .segmented-label {
            padding: 0 8px 0 10px;
            font-size: 12px;
            font-weight: 500;
            color: var(--secondary-text-color);
        }

        .segmented button {
            height: 28px;
            padding: 0 12px;
            border-radius: 14px;
            font-size: 13px;
            font-weight: 500;
            color: var(--secondary-text-color);
            transition: background-color 0.15s, color 0.15s;
        }

        .segmented button.selected {
            background: var(--card-background-color, var(--ha-card-background, #fff));
            color: var(--primary-text-color);
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
        }

        /* Sections */
        .task-list {
            padding: 6px 0 10px;
        }

        .section-header {
            display: flex;
            align-items: center;
            gap: 8px;
            width: 100%;
            padding: 14px 16px 6px;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: var(--hm-ink);
        }

        .section.upcoming .section-header {
            color: var(--secondary-text-color);
        }

        .section.group .section-header {
            color: var(--primary-text-color);
        }

        .section-header .chip-badge {
            min-width: 18px;
            height: 18px;
            padding: 0 5px;
            letter-spacing: 0;
        }

        .section-count {
            font-weight: 500;
            color: var(--secondary-text-color);
            font-variant-numeric: tabular-nums;
        }

        .section-rule {
            flex: 1;
            height: 1px;
            background: var(--divider-color);
        }

        .chevron {
            color: var(--secondary-text-color);
            transition: transform 0.2s;
            --mdc-icon-size: 18px;
        }

        .chevron.collapsed {
            transform: rotate(-90deg);
        }

        .rows {
            display: flex;
            flex-direction: column;
            gap: 2px;
            padding: 0 8px;
        }

        /* Task rows */
        .row {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto;
            align-items: center;
            padding-right: 8px;
            border-radius: 14px;
            transition: background-color 0.15s, opacity 0.2s;
        }

        .row:hover,
        .row.expanded {
            background: var(--hm-hover);
        }

        .row.completing {
            opacity: 0.5;
        }

        .row-main {
            display: flex;
            align-items: center;
            gap: 12px;
            min-width: 0;
            padding: 8px;
            border-radius: 14px;
            text-align: left;
        }

        .ring {
            position: relative;
            flex-shrink: 0;
            display: grid;
            place-items: center;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: color-mix(in srgb, var(--hm-c) 10%, transparent);
            color: var(--hm-ink);
            --mdc-icon-size: 20px;
        }

        .row.upcoming .ring {
            color: var(--secondary-text-color);
        }

        .ring svg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            transform: rotate(-90deg);
        }

        .ring-track {
            fill: none;
            stroke: color-mix(in srgb, var(--hm-c) 18%, transparent);
            stroke-width: 3;
        }

        .ring-arc {
            fill: none;
            stroke: var(--hm-c);
            stroke-width: 3;
            stroke-linecap: round;
            transition: stroke-dashoffset 0.4s ease;
        }

        .row-text {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 2px;
        }

        .row-title {
            font-size: 15px;
            font-weight: 500;
            line-height: 20px;
            color: var(--primary-text-color);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .row.done .row-title {
            color: var(--secondary-text-color);
        }

        .row-meta {
            display: flex;
            align-items: center;
            gap: 10px;
            min-width: 0;
            font-size: 12.5px;
            line-height: 16px;
            color: var(--secondary-text-color);
            --mdc-icon-size: 14px;
        }

        .meta-item {
            display: inline-flex;
            align-items: center;
            gap: 3px;
            white-space: nowrap;
        }

        .meta-group {
            min-width: 0;
        }

        .meta-text {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .meta-interval {
            flex-shrink: 0;
        }

        .meta-due {
            display: none;
        }

        .meta-item ha-icon {
            flex-shrink: 0;
            opacity: 0.8;
        }

        .row-due {
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 3px;
        }

        .pill {
            padding: 3px 9px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 600;
            line-height: 16px;
            white-space: nowrap;
            font-variant-numeric: tabular-nums;
            background: color-mix(in srgb, var(--hm-c) 15%, transparent);
            color: var(--hm-ink);
        }

        .row.upcoming .pill {
            background: var(--hm-subtle);
            color: var(--secondary-text-color);
        }

        .due-date {
            padding-right: 2px;
            font-size: 12px;
            line-height: 14px;
            color: var(--secondary-text-color);
            white-space: nowrap;
        }

        .check {
            display: grid;
            place-items: center;
            width: 40px;
            height: 40px;
            margin-left: 4px;
            border-radius: 50%;
            border: 2px solid var(--divider-color);
            color: var(--secondary-text-color);
            transition: background-color 0.15s, border-color 0.15s, color 0.15s, transform 0.1s;
            --mdc-icon-size: 20px;
        }

        .check:hover:not(:disabled) {
            background: var(--todo-done);
            border-color: var(--todo-done);
            color: var(--text-primary-color, #fff);
        }

        .check:active:not(:disabled) {
            transform: scale(0.92);
        }

        .check:disabled {
            cursor: default;
        }

        .row.done .check {
            background: var(--todo-done);
            border-color: var(--todo-done);
            color: var(--text-primary-color, #fff);
        }

        .row.completing .check {
            animation: hm-pulse 1s ease-in-out infinite;
        }

        /* Expanded details */
        .details {
            grid-column: 1 / -1;
            padding: 2px 8px 14px 60px;
            animation: hm-reveal 0.18s ease-out;
        }

        .description {
            margin: 0 0 12px;
            padding: 10px 12px;
            border-radius: 10px;
            border: 1px solid var(--divider-color);
            background: var(--card-background-color, var(--ha-card-background));
            font-size: 14px;
            line-height: 1.45;
            white-space: pre-wrap;
        }

        .facts {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 10px 16px;
        }

        .fact {
            display: flex;
            flex-direction: column;
            min-width: 0;
        }

        .fact-label {
            margin-bottom: 2px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            color: var(--secondary-text-color);
        }

        .fact-value {
            font-size: 14px;
            font-variant-numeric: tabular-nums;
        }

        .fact-labels {
            display: flex;
            flex-wrap: wrap;
            gap: 4px;
        }

        .label-chip {
            display: inline-flex;
            align-items: center;
            gap: 3px;
            padding: 1px 8px;
            border-radius: 10px;
            font-size: 12px;
            line-height: 18px;
            background: color-mix(in srgb, var(--label-color) 18%, transparent);
            color: color-mix(in srgb, var(--label-color) 70%, var(--primary-text-color));
            --mdc-icon-size: 14px;
        }

        .bar {
            height: 6px;
            margin-top: 5px;
            border-radius: 3px;
            overflow: hidden;
            background: color-mix(in srgb, var(--hm-c) 18%, transparent);
        }

        .bar > span {
            display: block;
            height: 100%;
            border-radius: 3px;
            background: var(--hm-c);
        }

        .history {
            margin-top: 12px;
        }

        /* Completion history as a small timeline, newest first. */
        .history .history-list {
            list-style: none;
            margin: 4px 0 0;
            padding: 0;
            font-size: 13px;
        }

        .history .history-list li {
            position: relative;
            margin: 0;
            padding: 2px 0 6px 18px;
        }

        .history .history-list li::before {
            content: "";
            position: absolute;
            left: 2px;
            top: 7px;
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: var(--divider-color);
        }

        .history .history-list li:first-child::before {
            background: var(--todo-done);
        }

        .history .history-list li:not(:last-child)::after {
            content: "";
            position: absolute;
            left: 5px;
            top: 16px;
            bottom: -2px;
            width: 1px;
            background: var(--divider-color);
        }

        .details-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 14px;
        }

        .action-button {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            height: 32px;
            padding: 0 14px 0 10px;
            border-radius: 16px;
            border: 1px solid var(--divider-color);
            font-size: 13px;
            font-weight: 500;
            transition: background-color 0.15s;
            --mdc-icon-size: 18px;
        }

        .action-button:hover {
            background: var(--hm-subtle);
        }

        .action-button.danger {
            color: var(--todo-overdue);
        }

        .action-button.danger:hover {
            background: color-mix(in srgb, var(--todo-overdue) 10%, transparent);
        }

        /* Empty state */
        .empty {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            padding: 28px 16px 20px;
            font-size: 14px;
            color: var(--secondary-text-color);
            --mdc-icon-size: 40px;
        }

        .empty ha-icon {
            opacity: 0.5;
        }

        @keyframes hm-reveal {
            from { opacity: 0; transform: translateY(-4px); }
            to { opacity: 1; transform: none; }
        }

        @keyframes hm-pulse {
            50% { transform: scale(0.9); }
        }

        /* Narrow lists (phones, narrow windows) — sized by the list, not
           the viewport. */
        @container (max-width: 560px) {
            .header-search {
                order: 3;
                flex-basis: 100%;
                margin-left: 0;
            }

            /* The control's aria-label still names it; the visible label
               would push it onto a row of its own. */
            .segmented-label {
                display: none;
            }
        }

        @container (max-width: 420px) {
            .tile ha-icon {
                display: none;
            }

            .tile-count {
                font-size: 22px;
                line-height: 28px;
            }

            .row-main {
                gap: 10px;
            }

            /* Give the title the full row: the due pill moves onto the
               meta line (the date is dropped) and long titles wrap. */
            .row-due {
                display: none;
            }

            .meta-due {
                display: inline-block;
                flex-shrink: 0;
                padding: 1px 7px;
                font-size: 11.5px;
            }

            .row-title {
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 2;
                white-space: normal;
            }

            .details {
                padding-left: 8px;
            }
        }

        @container (max-width: 340px) {
            .meta-interval {
                display: none;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
                animation: none !important;
                transition: none !important;
            }
        }
    `],g([b({attribute:!1})],S.prototype,"hass",2),g([b({attribute:!1})],S.prototype,"tasks",2),g([b({attribute:!1})],S.prototype,"groups",2),g([b()],S.prototype,"heading",2),g([b({type:Number})],S.prototype,"dueSoonDays",2),g([b()],S.prototype,"today",2),g([b()],S.prototype,"searchMode",2),g([b({type:Boolean})],S.prototype,"showGroupChips",2),g([b({attribute:!1})],S.prototype,"groupFilter",2),g([b()],S.prototype,"groupBy",2),g([b({attribute:!1})],S.prototype,"labelsByTask",2),g([b({type:Boolean})],S.prototype,"readonly",2),g([y()],S.prototype,"_completing",2),g([y()],S.prototype,"_expandedTasks",2),g([y()],S.prototype,"_collapsed",2),g([y()],S.prototype,"_searchQuery",2),g([y()],S.prototype,"_searchOpen",2),g([y()],S.prototype,"_statusFilter",2),g([R("hm-confirm-dialog")],S.prototype,"_confirmDialog",2),g([R(".search input")],S.prototype,"_searchInput",2);customElements.get("hm-task-list")||customElements.define("hm-task-list",S);var z=class extends T{constructor(){super(...arguments);this.groups=[];this.tasks=[];this.dueSoonDays=14;this.today="";this.selected=null;this.manageOnly=!1;this.readonly=!1;this._editing=!1;this._creating=!1;this._newName="";this._renaming=null;this._renameValue=""}get _isEditing(){return this.manageOnly||this._editing}get _stats(){let t=this.today||j(new Date,this.hass?.config?.time_zone),r=this._statsCache;if(r&&r.tasks===this.tasks&&r.dueSoonDays===this.dueSoonDays&&r.today===t)return r.stats;let n=d=>d.group_id?.trim()||"",a=new Map;this.tasks.forEach(d=>a.set(n(d),(a.get(n(d))??0)+1));let o=this.tasks.map(d=>({task:d,...Qe(d,this.dueSoonDays,t)})),l=tt(o,d=>n(d.task)),s={total:a,attention:l};return this._statsCache={tasks:this.tasks,dueSoonDays:this.dueSoonDays,today:t,stats:s},s}_select(t){this.dispatchEvent(new CustomEvent("group-selected",{detail:{group:t},bubbles:!0,composed:!0}))}async _focusInput(){await this.updateComplete,this._input?.focus(),this._input?.select()}_startCreate(){this._creating=!0,this._newName="",this._focusInput()}async _commitCreate(){let t=this._newName.trim();if(!t){this._creating=!1;return}if(this.groups.includes(t)){E(this,c("panel.cards.groups.alerts.exists",this.hass.language,"{title}",t));return}try{await Hr(this.hass,t),this._newName="",this._creating=this.manageOnly}catch(r){console.error("Failed to create group:",r),E(this,c("panel.cards.groups.alerts.error",this.hass.language))}}_startRename(t){this._renaming=t,this._renameValue=t,this._focusInput()}async _commitRename(){let t=this._renaming,r=this._renameValue.trim();if(!t||!r||t===r){this._renaming=null;return}if(this.groups.includes(r)){E(this,c("panel.cards.groups.alerts.exists",this.hass.language,"{title}",r));return}this._renaming=null;try{await Br(this.hass,t,r),this.selected===t&&this._select(r)}catch(n){console.error("Failed to rename group:",n),E(this,c("panel.cards.groups.alerts.rename_error",this.hass.language))}}_confirmDelete(t){let r=this.hass.language;this._confirmDialog?.open({heading:c("panel.cards.groups.confirm_delete_title",r),message:c("panel.cards.groups.confirm_delete",r,"{title}",t),confirmLabel:c("panel.cards.groups.actions.delete",r),cancelLabel:c("common.cancel",r),destructive:!0,onConfirm:async()=>{try{await Nr(this.hass,t),this.selected===t&&this._select(null)}catch(n){console.error("Failed to delete group:",n),E(this,c("panel.cards.groups.alerts.delete_error",this.hass.language))}}})}_onInputKeydown(t,r,n){t.key==="Enter"?r():t.key==="Escape"&&(t.stopPropagation(),n())}render(){if(!this.hass)return u``;let t=this.hass.language,{total:r}=this._stats,n=r.get("")??0,a=this._isEditing;return u`
            ${this.manageOnly?f:this._renderItem(null,c("panel.nav.all_tasks",t),"mdi:format-list-checks",this.tasks.length)}

            ${this.readonly&&!this.groups.length?f:u`
                <div class="nav-heading">
                    <span>${c("panel.cards.groups.title",t)}</span>
                    <span class="spacer"></span>
                    ${this.readonly?f:u`
                        <button
                            class="icon-button small"
                            @click=${this._startCreate}
                            title=${c("panel.cards.groups.fields.new_group.heading",t)}
                            aria-label=${c("panel.cards.groups.fields.new_group.heading",t)}
                        >
                            <ha-icon icon="mdi:plus"></ha-icon>
                        </button>
                    `}
                    ${this.readonly||this.manageOnly||!this.groups.length?f:u`
                        <button class="text-button" @click=${()=>{this._editing=!this._editing,this._renaming=null}}>
                            ${c(a?"panel.nav.done_editing":"panel.cards.current.actions.edit",t)}
                        </button>
                    `}
                </div>
            `}

            ${this.groups.map(o=>a?this._renderEditableItem(o):this._renderItem(o,o,"mdi:folder-outline",r.get(o)??0))}

            ${this._creating||this.manageOnly&&!this.groups.length?u`
                <div class="nav-item editing">
                    <ha-icon icon="mdi:folder-plus-outline"></ha-icon>
                    <input
                        class="nav-input"
                        .value=${this._newName}
                        placeholder=${c("panel.cards.groups.fields.new_group.heading",t)}
                        aria-label=${c("panel.cards.groups.fields.new_group.heading",t)}
                        @input=${o=>this._newName=o.target.value}
                        @keydown=${o=>this._onInputKeydown(o,()=>this._commitCreate(),()=>{this._creating=!1})}
                        @blur=${()=>{!this._newName.trim()&&!this.manageOnly&&(this._creating=!1)}}
                    />
                    <button
                        class="icon-button small"
                        @click=${this._commitCreate}
                        title=${c("panel.cards.groups.actions.create",t)}
                        aria-label=${c("panel.cards.groups.actions.create",t)}
                    >
                        <ha-icon icon="mdi:check"></ha-icon>
                    </button>
                </div>
            `:f}

            ${!this.groups.length&&!this._creating&&!this.manageOnly&&!this.readonly?u`
                <p class="empty">${c("panel.cards.groups.empty",t)}</p>
            `:f}

            ${!this.manageOnly&&n&&this.groups.length?this._renderItem("",c("common.ungrouped",t),"mdi:folder-hidden",n):f}

            <hm-confirm-dialog></hm-confirm-dialog>
        `}_renderItem(t,r,n,a){let o=this.selected===t,l=t===null?this._totalAttention():this._stats.attention.get(t);return u`
            <button
                class="nav-item ${o?"selected":""}"
                aria-current=${o?"true":"false"}
                ?disabled=${this._isEditing}
                @click=${()=>this._select(t)}
            >
                <ha-icon .icon=${o&&n==="mdi:folder-outline"?"mdi:folder":n}></ha-icon>
                <span class="nav-label">${r}</span>
                ${l?u`<span class="chip-badge ${l.status}">${l.count}</span>`:f}
                <span class="nav-count">${a}</span>
            </button>
        `}_renderEditableItem(t){let r=this.hass.language;return u`
            <div class="nav-item editing">
                <ha-icon icon="mdi:folder-outline"></ha-icon>
                ${this._renaming===t?u`
                    <input
                        class="nav-input"
                        .value=${this._renameValue}
                        aria-label=${c("panel.cards.groups.actions.rename",r)}
                        @input=${n=>this._renameValue=n.target.value}
                        @keydown=${n=>this._onInputKeydown(n,()=>this._commitRename(),()=>{this._renaming=null})}
                    />
                    <button
                        class="icon-button small"
                        @click=${this._commitRename}
                        title=${c("panel.cards.groups.actions.save",r)}
                        aria-label=${c("panel.cards.groups.actions.save",r)}
                    >
                        <ha-icon icon="mdi:check"></ha-icon>
                    </button>
                `:u`
                    <span class="nav-label">${t}</span>
                    <button
                        class="icon-button small"
                        @click=${()=>this._startRename(t)}
                        title=${c("panel.cards.groups.actions.rename",r)}
                        aria-label=${`${c("panel.cards.groups.actions.rename",r)}: ${t}`}
                    >
                        <ha-icon icon="mdi:pencil-outline"></ha-icon>
                    </button>
                    <button
                        class="icon-button small danger"
                        @click=${()=>this._confirmDelete(t)}
                        title=${c("panel.cards.groups.actions.delete",r)}
                        aria-label=${`${c("panel.cards.groups.actions.delete",r)}: ${t}`}
                    >
                        <ha-icon icon="mdi:delete-outline"></ha-icon>
                    </button>
                `}
            </div>
        `}_totalAttention(){let t=0,r="due_soon";return this._stats.attention.forEach(n=>{t+=n.count,n.status==="overdue"&&(r="overdue")}),t?{count:t,status:r}:void 0}};z.styles=[ye,$`
        :host {
            display: block;
        }

        .nav-item {
            display: flex;
            align-items: center;
            gap: 12px;
            width: 100%;
            min-height: 40px;
            padding: 0 10px 0 12px;
            box-sizing: border-box;
            border-radius: 10px;
            font-size: 14px;
            font-weight: 500;
            color: var(--primary-text-color);
            text-align: left;
            transition: background-color 0.15s;
            --mdc-icon-size: 20px;
        }

        .nav-item ha-icon {
            flex-shrink: 0;
            color: var(--secondary-text-color);
        }

        button.nav-item:hover:not(:disabled) {
            background: var(--hm-subtle);
        }

        button.nav-item:disabled {
            cursor: default;
            opacity: 0.6;
        }

        .nav-item.selected {
            background: color-mix(in srgb, var(--primary-color) 14%, transparent);
            color: color-mix(in srgb, var(--primary-color) 80%, var(--primary-text-color));
        }

        .nav-item.selected ha-icon {
            color: inherit;
        }

        .nav-item.editing {
            padding-right: 4px;
        }

        .nav-label {
            flex: 1;
            min-width: 0;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .nav-count {
            min-width: 16px;
            text-align: right;
            font-size: 12px;
            color: var(--secondary-text-color);
            font-variant-numeric: tabular-nums;
        }

        .nav-heading {
            display: flex;
            align-items: center;
            gap: 4px;
            padding: 14px 4px 4px 12px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: var(--secondary-text-color);
        }

        .spacer {
            flex: 1;
        }

        .text-button {
            height: 28px;
            padding: 0 10px;
            border-radius: 14px;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0;
            text-transform: none;
            color: var(--primary-color);
        }

        .text-button:hover {
            background: color-mix(in srgb, var(--primary-color) 10%, transparent);
        }

        .nav-input {
            flex: 1;
            min-width: 0;
            height: 32px;
            padding: 0 10px;
            box-sizing: border-box;
            border: 1px solid var(--primary-color);
            border-radius: 8px;
            background: var(--card-background-color, transparent);
            color: var(--primary-text-color);
            font: inherit;
            font-size: 14px;
            outline: none;
        }

        .icon-button.danger:hover {
            color: var(--todo-overdue);
            background: color-mix(in srgb, var(--todo-overdue) 10%, transparent);
        }

        .empty {
            margin: 4px 12px 8px;
            font-size: 13px;
            line-height: 1.4;
            color: var(--secondary-text-color);
        }
    `],g([b({attribute:!1})],z.prototype,"hass",2),g([b({attribute:!1})],z.prototype,"groups",2),g([b({attribute:!1})],z.prototype,"tasks",2),g([b({type:Number})],z.prototype,"dueSoonDays",2),g([b()],z.prototype,"today",2),g([b({attribute:!1})],z.prototype,"selected",2),g([b({type:Boolean})],z.prototype,"manageOnly",2),g([b({type:Boolean})],z.prototype,"readonly",2),g([y()],z.prototype,"_editing",2),g([y()],z.prototype,"_creating",2),g([y()],z.prototype,"_newName",2),g([y()],z.prototype,"_renaming",2),g([y()],z.prototype,"_renameValue",2),g([R("hm-confirm-dialog")],z.prototype,"_confirmDialog",2),g([R(".nav-input")],z.prototype,"_input",2);customElements.get("hm-group-nav")||customElements.define("hm-group-nav",z);var Kr=(e,i,t,r)=>{try{return c(`${e.keyPrefix}.${i}.${t}`,e.hass.language)??r}catch{return r}},wt=(e,i)=>u`
    <div class="field ${i.name}">
        <div class="field-label">
            ${Kr(e,i.name,"heading",i.name)}${i.required?" *":""}
        </div>
        <ha-selector
            .hass=${e.hass}
            .selector=${i.selector}
            .value=${e.data[i.name]}
            .helper=${Kr(e,i.name,"helper","")}
            .required=${i.required??!1}
            @value-changed=${t=>e.onChange(i.name,t)}
        ></ha-selector>
    </div>
`,xt=$`
    .fields-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
        column-gap: 8px;
        row-gap: 16px;
        align-items: start;
    }

    .field-label {
        font-size: 12px;
        font-weight: 500;
        color: var(--secondary-text-color);
        margin-bottom: 4px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .field ha-selector {
        display: block;
        width: 100%;
    }

    /* Description spans the full line below the other fields. */
    .field.description {
        grid-column: 1 / -1;
    }
`;var _e=class extends T{constructor(){super(...arguments);this.groups=[];this._formData=re();this._advancedOpen=!1;this._handleFieldChanged=(t,r)=>{r.stopPropagation(),this._formData={...this._formData,[t]:r.detail.value}};this._renderField=t=>wt({hass:this.hass,keyPrefix:"panel.cards.new.fields",data:this._formData,onChange:this._handleFieldChanged},t)}prefill(t){this._formData={...this._formData,...t}}async submit(){if(!ct(this._formData)){E(this,c("panel.cards.new.alerts.required",this.hass.language));return}if(lt(this._formData)){E(this,c("common.invalid_date",this.hass.language));return}try{let t=this._formData.title.trim();await _t(this.hass,dt(this._formData)),this._formData=re(),this.dispatchEvent(new CustomEvent("task-added",{detail:{title:t},bubbles:!0,composed:!0}))}catch(t){console.error("Failed to add task:",t),E(this,c("panel.cards.new.alerts.error",this.hass.language))}}render(){return this.hass?u`
            <div class="fields-grid">
                ${rt(this._formData,this.hass.language).map(this._renderField)}
            </div>

            <ha-expansion-panel
                header="${c("panel.cards.new.sections.optional",this.hass.language)}"
                .opened=${this._advancedOpen}
                @opened-changed=${t=>this._advancedOpen=t.detail.value}
                class="extras-panel"
            >
                <div class="fields-grid">
                    ${this._renderField(nt)}
                    ${at(this.groups,this.hass.language).map(this._renderField)}
                    ${this._renderField(ot(!1))}
                </div>

                <div class="section-label">
                    ${c("panel.cards.new.sections.notifications",this.hass.language)}
                </div>
                <div class="fields-grid">
                    ${st(this._formData,ht(this.hass),this.hass.language).map(this._renderField)}
                </div>
            </ha-expansion-panel>
        `:u``}};_e.styles=[L,xt,$`
        .section-label {
            font-weight: 500;
            color: var(--secondary-text-color);
            margin: 20px 0 12px;
        }
    `],g([b()],_e.prototype,"hass",2),g([b({attribute:!1})],_e.prototype,"groups",2),g([y()],_e.prototype,"_formData",2);customElements.get("hm-task-form")||customElements.define("hm-task-form",_e);var V=class extends T{constructor(){super(...arguments);this.groups=[];this._open=!1;this._submitting=!1}async open(t){this._open=!0,await this.updateComplete,t&&this._form?.prefill(t)}_close(){this._open=!1}async _submit(){if(!this._submitting){this._submitting=!0;try{await this._form?.submit()}finally{this._submitting=!1}}}_browseTemplates(){this._close(),this.dispatchEvent(new CustomEvent("browse-templates",{bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._open)return u``;let t=this.hass.language;return u`
            <ha-dialog
                open
                heading=${c("panel.cards.new.title",t)}
                header-title=${c("panel.cards.new.title",t)}
                prevent-scrim-close
                @closed=${this._close}
            >
                <hm-task-form
                    .hass=${this.hass}
                    .groups=${this.groups}
                    @task-added=${this._close}
                ></hm-task-form>

                ${B(u`
                    <ha-button appearance="plain" slot="secondaryAction" @click=${this._browseTemplates}>
                        ${c("panel.cards.current.filter.templates",t)}
                    </ha-button>
                    <ha-button
                        data-dialog="close"
                        appearance="plain"
                        slot="secondaryAction"
                        @click=${this._close}
                    >
                        ${c("common.cancel",t)}
                    </ha-button>
                    <ha-button
                        slot="primaryAction"
                        class="submit-button"
                        ?disabled=${this._submitting}
                        @click=${this._submit}
                    >
                        ${c("panel.cards.new.actions.add_task",t)}
                    </ha-button>
                `)}
            </ha-dialog>
        `}};V.styles=L,g([b()],V.prototype,"hass",2),g([b({attribute:!1})],V.prototype,"groups",2),g([y()],V.prototype,"_open",2),g([y()],V.prototype,"_submitting",2),g([R("hm-task-form")],V.prototype,"_form",2);customElements.get("hm-add-task-dialog")||customElements.define("hm-add-task-dialog",V);var q=class extends T{constructor(){super(...arguments);this.groups=[];this._taskId=null;this._formData=re();this._history=[];this._initialUpdates={};this._handleFieldChanged=(t,r)=>{r.stopPropagation(),this._formData={...this._formData,[t]:r.detail.value}};this._renderField=t=>wt({hass:this.hass,keyPrefix:"panel.dialog.edit_task.fields",data:this._formData,onChange:this._handleFieldChanged},t)}get _today(){return j(new Date,this.hass?.config?.time_zone)}async open(t){try{let[r,n,a]=await Promise.all([zr(this.hass,t),gt(this.hass),ft(this.hass)]),o=n.find(s=>s.platform==="tasks"&&s.unique_id===r.id),l=o?a.filter(s=>o.labels.includes(s.label_id)):[];this._formData=vr(r,o,l),this._initialUpdates=ni(this._formData,this._today),this._entityId=o?.entity_id,this._history=r.history??[],this._taskId=r.id}catch(r){console.error("Failed to fetch task for edit:",r)}}async _handleSaveClick(){if(!this._taskId)return;if(!ct(this._formData)){E(this,c("panel.cards.new.alerts.required",this.hass.language));return}if(lt(this._formData)){E(this,c("common.invalid_date",this.hass.language));return}let t=wr(this._initialUpdates,ni(this._formData,this._today));if(!Object.keys(t).length){this._close();return}try{await vt(this.hass,{task_id:this._taskId,updates:t}),this._close()}catch(r){console.error("Failed to update task:",r),E(this,c("panel.dialog.edit_task.alerts.error",this.hass.language))}}_close(){this._taskId=null,this._formData=re(),this._initialUpdates={},this._entityId=void 0,this._history=[]}async _handleTestNotification(){if(this._entityId)try{await this.hass.callService("tasks","send_task_notification",{entity_id:this._entityId})}catch(t){console.error("Failed to send test notification:",t),E(this,c("panel.dialog.edit_task.alerts.test_error",this.hass.language))}}render(){if(!this.hass||!this._taskId)return u``;let t=this.hass.language;return u`
            <ha-dialog
                open
                heading="${c("panel.dialog.edit_task.title",t)}: ${this._formData.title}"
                header-title="${c("panel.dialog.edit_task.title",t)}: ${this._formData.title}"
                prevent-scrim-close
                @closed=${this._close}
            >
                <div class="fields-grid">
                    ${rt(this._formData,t).map(this._renderField)}
                    ${this._renderField(nt)}
                </div>

                <div class="section-label">
                    ${c("panel.dialog.edit_task.sections.optional",t)}
                </div>

                <div class="fields-grid">
                    ${at(this.groups,t).map(this._renderField)}
                    ${this._renderField(ot(!0))}
                </div>

                <div class="section-label">
                    ${c("panel.dialog.edit_task.sections.notifications",t)}
                </div>

                <div class="fields-grid">
                    ${st(this._formData,ht(this.hass),t).map(this._renderField)}
                </div>
                ${this._formData.notifications_enabled?u`
                    <ha-button
                        appearance="plain"
                        size="small"
                        class="test-notification"
                        @click=${this._handleTestNotification}
                    >
                        ${c("panel.dialog.edit_task.actions.test_notification",t)}
                    </ha-button>
                `:""}

                ${this._history.length?u`
                    <div class="section-label">
                        ${c("panel.dialog.edit_task.sections.history",t)}
                    </div>
                    <div class="history-scroll">
                        ${pt(this._history,this._history.length,this.hass.locale)}
                    </div>
                `:f}

                ${B(u`
                    <ha-button
                        data-dialog="close"
                        appearance="plain"
                        slot="secondaryAction"
                        @click=${this._close}
                    >
                        ${c("panel.dialog.edit_task.actions.cancel",t)}
                    </ha-button>
                    <ha-button slot="primaryAction" @click=${this._handleSaveClick}>
                        ${c("panel.dialog.edit_task.actions.save",t)}
                    </ha-button>
                `)}
            </ha-dialog>
        `}};q.styles=[L,xt,mt,$`
        .section-label {
            font-weight: 500;
            color: var(--secondary-text-color);
            margin: 20px 0 12px;
        }

        .test-notification {
            margin-top: 12px;
        }
    `],g([b()],q.prototype,"hass",2),g([b({attribute:!1})],q.prototype,"groups",2),g([y()],q.prototype,"_taskId",2),g([y()],q.prototype,"_formData",2),g([y()],q.prototype,"_history",2);customElements.get("hm-edit-dialog")||customElements.define("hm-edit-dialog",q);var ae=class extends T{constructor(){super(...arguments);this.groups=[];this._task=null;this._groupId=""}open(t){this._task=t,this._groupId=t.group_id??""}_close(){this._task=null}async _handleMove(){if(this._task)try{await vt(this.hass,{task_id:this._task.id,updates:{group_id:this._groupId?.trim()||null}}),this._close()}catch(t){console.error("Failed to move task:",t),E(this,c("panel.dialog.move_task.alerts.error",this.hass.language))}}render(){if(!this.hass||!this._task)return u``;let t=this.hass.language;return u`
            <ha-dialog
                open
                heading="${c("panel.dialog.move_task.title",t)}: ${this._task.title}"
                header-title="${c("panel.dialog.move_task.title",t)}: ${this._task.title}"
                @closed=${this._close}
            >
                <ha-form
                    .hass=${this.hass}
                    .schema=${[ri(this.groups,t)]}
                    .computeLabel=${()=>c("panel.dialog.move_task.fields.group_id.heading",t)}
                    .data=${{group_id:this._groupId}}
                    @value-changed=${r=>this._groupId=r.detail.value.group_id??""}
                ></ha-form>

                ${B(u`
                    <ha-button
                        data-dialog="close"
                        appearance="plain"
                        slot="secondaryAction"
                        @click=${this._close}
                    >
                        ${c("panel.dialog.move_task.actions.cancel",t)}
                    </ha-button>
                    <ha-button slot="primaryAction" @click=${this._handleMove}>
                        ${c("panel.dialog.move_task.actions.move",t)}
                    </ha-button>
                `)}
            </ha-dialog>
        `}};ae.styles=L,g([b()],ae.prototype,"hass",2),g([b({attribute:!1})],ae.prototype,"groups",2),g([y()],ae.prototype,"_task",2),g([y()],ae.prototype,"_groupId",2);customElements.get("hm-move-dialog")||customElements.define("hm-move-dialog",ae);var Qr=["hvac","plumbing","electrical","appliances","interior","exterior","yard","safety","vehicles"],m=(e,i,t,r,n,a)=>({category:e,title:i,description:t,interval_value:r,interval_type:n,icon:a}),di=[m("hvac","Replace HVAC filter","Replace the furnace/air-handler filter; check size and MERV rating.",3,"months","mdi:air-filter"),m("hvac","Service furnace","Annual professional furnace inspection and tune-up before heating season.",1,"years","mdi:fire"),m("hvac","Service air conditioner","Annual professional A/C inspection and refrigerant check before cooling season.",1,"years","mdi:air-conditioner"),m("hvac","Clean A/C condenser coils","Rinse debris from the outdoor condenser unit and clear vegetation around it.",6,"months","mdi:hvac"),m("hvac","Clean air vents and registers","Vacuum supply and return registers; check for blockages.",6,"months","mdi:air-purifier"),m("hvac","Clean ceiling fan blades","Dust fan blades and check for wobble; reverse direction seasonally.",6,"months","mdi:ceiling-fan"),m("hvac","Replace humidifier filter","Replace the whole-home humidifier evaporator pad.",1,"years","mdi:air-humidifier"),m("hvac","Clean dehumidifier","Empty, clean the tank and filter, and check drainage.",3,"months","mdi:water-percent"),m("hvac","Have air ducts inspected","Inspect ductwork for leaks and dust buildup; consider cleaning.",5,"years","mdi:pipe"),m("hvac","Clean bathroom exhaust fans","Remove covers and vacuum dust from bathroom exhaust fans.",6,"months","mdi:fan"),m("plumbing","Flush water heater","Drain sediment from the water heater tank and test the pressure-relief valve.",1,"years","mdi:water-boiler"),m("plumbing","Test sump pump","Pour water into the sump pit and verify the pump runs and drains.",3,"months","mdi:water-pump"),m("plumbing","Clean faucet aerators","Unscrew aerators and rinse out sediment for steady flow.",6,"months","mdi:faucet"),m("plumbing","Check for plumbing leaks","Inspect under sinks, around toilets, and exposed pipes for moisture.",3,"months","mdi:pipe-leak"),m("plumbing","Clean shower heads","Descale shower heads with vinegar to restore spray pattern.",6,"months","mdi:shower-head"),m("plumbing","Inspect washing machine hoses","Check supply hoses for bulges or leaks; replace every 5 years.",6,"months","mdi:washing-machine"),m("plumbing","Clean garbage disposal","Freshen the disposal with ice, citrus peel, and a rinse.",1,"months","mdi:countertop"),m("plumbing","Snake slow drains","Clear hair and buildup from bathroom drains before they clog.",6,"months","mdi:pipe-wrench"),m("plumbing","Inspect toilet internals","Check flapper, fill valve, and for silent leaks with a dye test.",1,"years","mdi:toilet"),m("plumbing","Service water softener","Check salt level and clean the brine tank.",1,"months","mdi:water-opacity"),m("plumbing","Replace water filter cartridge","Replace under-sink or whole-home water filter cartridges.",6,"months","mdi:filter"),m("plumbing","Winterize outdoor faucets","Disconnect hoses, drain exterior spigots, and insulate before frost.",1,"years","mdi:snowflake-alert"),m("electrical","Test GFCI outlets","Press test/reset on every GFCI outlet to verify protection.",6,"months","mdi:power-socket-us"),m("electrical","Test AFCI breakers","Trip and reset arc-fault breakers in the panel.",6,"months","mdi:electric-switch"),m("electrical","Inspect electrical panel","Look for corrosion, heat marks, or loose breakers; label circuits.",1,"years","mdi:lightning-bolt"),m("electrical","Check cords and outlets","Inspect for frayed cords, warm outlets, and overloaded strips.",1,"years","mdi:power-plug"),m("electrical","Test backup generator","Run the generator under load and check oil and fuel.",3,"months","mdi:engine"),m("electrical","Replace UPS batteries","Test uninterruptible power supplies and replace aging batteries.",3,"years","mdi:battery-charging"),m("electrical","Dust electronics and vents","Blow dust from equipment vents, routers, and media consoles.",3,"months","mdi:desktop-classic"),m("appliances","Clean refrigerator coils","Vacuum condenser coils under/behind the fridge for efficiency.",6,"months","mdi:fridge"),m("appliances","Replace refrigerator water filter","Swap the fridge water/ice filter cartridge.",6,"months","mdi:cup-water"),m("appliances","Clean dishwasher filter","Remove and rinse the dishwasher filter; wipe door seals.",1,"months","mdi:dishwasher"),m("appliances","Run dishwasher cleaner","Run an empty hot cycle with dishwasher cleaner or vinegar.",3,"months","mdi:dishwasher-alert"),m("appliances","Clean washing machine","Run a tub-clean cycle and wipe the door gasket to prevent mildew.",3,"months","mdi:washing-machine"),m("appliances","Clean dryer lint duct","Disconnect the dryer and clear lint from the duct to the exterior vent.",1,"years","mdi:tumble-dryer"),m("appliances","Vacuum dryer lint housing","Vacuum the lint-screen housing and behind the dryer.",3,"months","mdi:tumble-dryer-alert"),m("appliances","Clean oven","Deep-clean the oven interior and door glass.",6,"months","mdi:stove"),m("appliances","Clean range hood filter","Degrease the range hood mesh filter in hot soapy water.",3,"months","mdi:fan"),m("appliances","Descale coffee maker","Run a descaling cycle through the coffee maker or espresso machine.",3,"months","mdi:coffee-maker"),m("appliances","Clean microwave and seals","Clean interior, turntable, and check door seals.",1,"months","mdi:microwave"),m("appliances","Defrost chest freezer","Defrost and clean the freezer; check door gaskets.",1,"years","mdi:fridge-bottom"),m("appliances","Replace vacuum filters","Replace or wash vacuum cleaner filters and check the brush roll.",6,"months","mdi:robot-vacuum"),m("interior","Deep clean carpets","Shampoo or steam-clean carpets and rugs.",1,"years","mdi:rug"),m("interior","Wash windows inside","Clean interior window glass, sills, and tracks.",6,"months","mdi:window-closed-variant"),m("interior","Clean window treatments","Dust or launder blinds, shades, and curtains.",6,"months","mdi:blinds"),m("interior","Touch up paint and caulk","Touch up wall paint; re-caulk tubs, showers, and backsplashes.",1,"years","mdi:format-paint"),m("interior","Lubricate door hinges and locks","Silence squeaks and lubricate locks with graphite.",1,"years","mdi:door"),m("interior","Clean baseboards and trim","Wipe down baseboards, door frames, and switch plates.",3,"months","mdi:broom"),m("interior","Rotate mattresses","Rotate (and flip if applicable) mattresses for even wear.",3,"months","mdi:bed"),m("interior","Wash pillows and duvets","Launder pillows, duvets, and mattress protectors.",6,"months","mdi:bed-king"),m("interior","Inspect attic and basement","Look for leaks, pests, and mold in the attic and basement/crawlspace.",6,"months","mdi:home-search"),m("interior","Check door and window seals","Inspect weatherstripping and replace worn seals.",1,"years","mdi:window-shutter"),m("interior","Clean light fixtures","Dust fixtures and wash glass shades; replace dim bulbs.",6,"months","mdi:ceiling-light"),m("interior","Descale humidifiers","Descale and disinfect portable humidifiers.",1,"months","mdi:air-humidifier"),m("exterior","Clean gutters","Remove leaves and debris from gutters and check downspout flow.",6,"months","mdi:home-roof"),m("exterior","Inspect roof","Check shingles/flashing for damage from the ground or ladder.",1,"years","mdi:home-alert"),m("exterior","Wash siding","Rinse or soft-wash siding to remove dirt and mildew.",1,"years","mdi:home-modern"),m("exterior","Wash windows outside","Clean exterior window glass and screens.",6,"months","mdi:window-open-variant"),m("exterior","Inspect driveway and walkways","Look for cracks to seal and settled pavers to relevel.",1,"years","mdi:road-variant"),m("exterior","Seal deck or fence","Clean and re-stain/seal wooden decks and fences.",2,"years","mdi:fence"),m("exterior","Inspect exterior paint and caulk","Check for peeling paint and failed caulk around openings.",1,"years","mdi:brush"),m("exterior","Clean garage door tracks","Clear tracks, lubricate rollers/springs, and test auto-reverse.",1,"years","mdi:garage"),m("exterior","Inspect foundation","Walk the foundation looking for new cracks or water pooling.",1,"years","mdi:home-floor-b"),m("exterior","Check chimney and cap","Inspect the chimney exterior and cap; schedule a sweep if used.",1,"years","mdi:fireplace"),m("exterior","Clean outdoor furniture","Wash outdoor furniture and check covers.",6,"months","mdi:table-chair"),m("exterior","Clean grill","Deep-clean grill grates and burners; check propane connections.",6,"months","mdi:grill"),m("yard","Fertilize lawn","Apply seasonal fertilizer appropriate for your grass type.",3,"months","mdi:grass"),m("yard","Prune trees and shrubs","Prune dead growth and branches near the house or lines.",1,"years","mdi:tree"),m("yard","Mulch garden beds","Refresh mulch in planting beds for moisture and weed control.",1,"years","mdi:flower"),m("yard","Service lawn mower","Change oil, sharpen the blade, and replace the spark plug.",1,"years","mdi:mower"),m("yard","Start up irrigation system","Recharge the sprinkler system and check heads in spring.",1,"years","mdi:sprinkler-variant"),m("yard","Winterize irrigation system","Blow out sprinkler lines before the first freeze.",1,"years","mdi:sprinkler"),m("yard","Clean and store hoses","Drain garden hoses and check spray nozzles.",1,"years","mdi:watering-can"),m("yard","Inspect trees after storms","Check for damaged limbs and clear debris.",6,"months","mdi:tree-outline"),m("yard","Reseed bare lawn spots","Overseed thin areas and water until established.",1,"years","mdi:seed"),m("safety","Test smoke detectors","Press the test button on every smoke detector.",1,"months","mdi:smoke-detector"),m("safety","Test carbon monoxide detectors","Test CO detectors and note their replacement date.",1,"months","mdi:molecule-co"),m("safety","Replace detector batteries","Replace batteries in smoke and CO detectors.",1,"years","mdi:battery-alert"),m("safety","Inspect fire extinguishers","Check gauge pressure, pin, and expiration on each extinguisher.",6,"months","mdi:fire-extinguisher"),m("safety","Practice fire escape plan","Review and practice the household emergency escape plan.",1,"years","mdi:exit-run"),m("safety","Check emergency kit","Rotate water, food, batteries, and medications in the emergency kit.",6,"months","mdi:medical-bag"),m("safety","Test security system","Test alarm sensors, cameras, and backup batteries.",6,"months","mdi:shield-home"),m("safety","Clean dryer vent exterior flap","Verify the exterior dryer vent flap opens and is lint-free.",6,"months","mdi:tumble-dryer"),m("safety","Test water shutoff valve","Exercise the main water shutoff so it moves freely in an emergency.",1,"years","mdi:valve"),m("safety","Restock first aid kit","Replace used and expired first aid supplies.",6,"months","mdi:bandage"),m("vehicles","Change vehicle oil","Change engine oil and filter per the manufacturer schedule.",6,"months","mdi:oil"),m("vehicles","Rotate tires","Rotate tires and check tread depth and pressure.",6,"months","mdi:tire"),m("vehicles","Replace wiper blades","Replace windshield wiper blades and top up washer fluid.",1,"years","mdi:wiper"),m("vehicles","Check vehicle battery","Test battery health and clean terminal corrosion.",1,"years","mdi:car-battery"),m("vehicles","Replace cabin air filter","Replace the vehicle cabin air filter.",1,"years","mdi:car-defrost-front"),m("vehicles","Wash and wax vehicle","Wash, decontaminate, and wax the paint.",3,"months","mdi:car-wash"),m("vehicles","Check bicycle tune-up","Lubricate the chain, check brakes and tire pressure.",6,"months","mdi:bike")];var N=class extends T{constructor(){super(...arguments);this._open=!1;this._query="";this._csvRows=null;this._csvErrors=[];this._importing=!1;this._session=0;this._close=()=>{this._open=!1,this._query="",this._resetCsv()}}open(){this._session+=1,this._open=!0}_resetCsv(){this._csvRows=null,this._csvErrors=[],this._fileInput&&(this._fileInput.value="")}get _filteredTemplates(){let t=this._query.trim().toLowerCase();return t?di.filter(r=>`${r.title}
${r.description}`.toLowerCase().includes(t)):di}_selectTemplate(t){this.dispatchEvent(new CustomEvent("template-selected",{detail:{template:t},bubbles:!0,composed:!0})),this._close()}async _handleFilePicked(t){let r=t.target,n=r.files?.[0];if(!n)return;let a=await n.text();r.value="";let o=Sr(Er(a),this.hass.language);this._csvRows=o.tasks,this._csvErrors=o.errors}async _handleImport(){let t=this._csvRows;if(!t?.length||this._importing)return;let r=this._session;this._importing=!0;let n=0,a=[];try{for(let o of t)try{await _t(this.hass,dt(Ar(o))),n+=1}catch(l){console.error("Failed to import task:",o.title,l),a.push(o.title)}}finally{this._importing=!1}this.dispatchEvent(new CustomEvent("csv-imported",{detail:{created:n,failures:a},bubbles:!0,composed:!0})),this._open&&this._session===r&&this._close()}_renderCsvSection(){let t=this.hass.language;return u`
            <div class="csv-section">
                <div class="csv-actions">
                    <ha-button appearance="plain" size="small" @click=${()=>this._fileInput?.click()}>
                        ${c("panel.dialog.templates.choose_csv",t)}
                    </ha-button>
                    <input type="file" accept=".csv,text/csv" hidden @change=${this._handleFilePicked} />
                    <span class="csv-hint">${c("panel.dialog.templates.csv_hint",t)}</span>
                </div>

                ${this._csvErrors.length?u`
                    <ul class="csv-errors">
                        ${this._csvErrors.map(r=>u`<li>${r}</li>`)}
                    </ul>
                `:f}

                ${this._csvRows?.length?u`
                    <div class="csv-preview">
                        <table>
                            <thead>
                                <tr>
                                    <th>${c("panel.dialog.templates.preview.title",t)}</th>
                                    <th>${c("panel.dialog.templates.preview.interval",t)}</th>
                                    <th>${c("panel.dialog.templates.preview.last_performed",t)}</th>
                                    <th>${c("panel.dialog.templates.preview.group",t)}</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${this._csvRows.map(r=>u`
                                    <tr>
                                        <td>${r.title}</td>
                                        <td>${ge(r,t)}</td>
                                        <td>${r.last_performed??"\u2014"}</td>
                                        <td>${r.group_id??"\u2014"}</td>
                                    </tr>
                                `)}
                            </tbody>
                        </table>
                    </div>
                    <ha-button
                        class="import-button"
                        .disabled=${this._importing}
                        @click=${this._handleImport}
                    >
                        ${c("panel.dialog.templates.import_count",t,"{count}",this._csvRows.length)}
                    </ha-button>
                `:this._csvRows!==null&&!this._csvErrors.length?u`
                    <span class="csv-hint">${c("panel.dialog.templates.csv_empty",t)}</span>
                `:f}
            </div>
        `}render(){if(!this.hass||!this._open)return u``;let t=this.hass.language,r=this._filteredTemplates;return u`
            <ha-dialog
                open
                heading="${c("panel.dialog.templates.title",t)}"
                header-title="${c("panel.dialog.templates.title",t)}"
                @closed=${this._close}
            >
                <input
                    class="search-input"
                    type="search"
                    .value=${this._query}
                    placeholder=${c("panel.dialog.templates.search",t)}
                    @input=${n=>{this._query=n.target.value}}
                />

                <div class="template-list">
                    ${Qr.map(n=>{let a=r.filter(o=>o.category===n);return a.length?u`
                            <div class="category-header">
                                ${c(`templates.categories.${n}`,t)}
                            </div>
                            ${a.map(o=>u`
                                <button class="template-row" @click=${()=>this._selectTemplate(o)}>
                                    <ha-icon .icon=${o.icon}></ha-icon>
                                    <span class="template-text">
                                        <span class="template-title">${o.title}</span>
                                        <span class="template-detail">
                                            ${Qt(o.interval_value,o.interval_type,t)} — ${o.description}
                                        </span>
                                    </span>
                                </button>
                            `)}
                        `:f})}
                    ${r.length===0?u`
                        <span class="csv-hint">${c("panel.dialog.templates.no_matches",t)}</span>
                    `:f}
                </div>

                <div class="section-label">${c("panel.dialog.templates.import_csv",t)}</div>
                ${this._renderCsvSection()}

                ${B(u`
                    <ha-button data-dialog="close" appearance="plain" slot="secondaryAction" @click=${this._close}>
                        ${c("common.cancel",t)}
                    </ha-button>
                `)}
            </ha-dialog>
        `}};N.styles=[L,$`
        ha-dialog {
            --mdc-dialog-min-width: min(720px, 95vw);
        }

        .search-input {
            width: 100%;
            box-sizing: border-box;
            padding: 10px 12px;
            border: 1px solid var(--divider-color);
            border-radius: 8px;
            background: var(--card-background-color);
            color: var(--primary-text-color);
            font: inherit;
        }

        .search-input:focus {
            outline: 2px solid var(--primary-color);
            outline-offset: -1px;
        }

        .template-list {
            max-height: 320px;
            overflow-y: auto;
            margin-top: 8px;
            border: 1px solid var(--divider-color);
            border-radius: 8px;
        }

        .category-header {
            position: sticky;
            top: 0;
            padding: 6px 12px;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            color: var(--secondary-text-color);
            background: var(--secondary-background-color);
        }

        .template-row {
            display: flex;
            gap: 12px;
            align-items: center;
            width: 100%;
            padding: 8px 12px;
            border: none;
            background: none;
            color: var(--primary-text-color);
            text-align: left;
            font: inherit;
            cursor: pointer;
        }

        .template-row:hover {
            background: var(--secondary-background-color);
        }

        .template-row ha-icon {
            color: var(--secondary-text-color);
            flex-shrink: 0;
        }

        .template-text {
            display: flex;
            flex-direction: column;
            min-width: 0;
        }

        .template-detail {
            font-size: 12px;
            color: var(--secondary-text-color);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .section-label {
            font-weight: 500;
            color: var(--secondary-text-color);
            margin: 20px 0 8px;
        }

        .csv-actions {
            display: flex;
            align-items: center;
            gap: 12px;
            flex-wrap: wrap;
        }

        .csv-hint {
            font-size: 12px;
            color: var(--secondary-text-color);
        }

        .csv-errors {
            margin: 8px 0 0;
            padding-left: 18px;
            font-size: 13px;
            color: var(--error-color, #b71c1c);
        }

        .csv-preview {
            max-height: 200px;
            overflow: auto;
            margin-top: 8px;
            border: 1px solid var(--divider-color);
            border-radius: 8px;
        }

        .csv-preview table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
        }

        .csv-preview th,
        .csv-preview td {
            padding: 6px 10px;
            text-align: left;
            border-bottom: 1px solid var(--divider-color);
            white-space: nowrap;
        }

        .csv-preview th {
            position: sticky;
            top: 0;
            background: var(--secondary-background-color);
        }

        .import-button {
            margin-top: 12px;
        }
    `],g([b()],N.prototype,"hass",2),g([y()],N.prototype,"_open",2),g([y()],N.prototype,"_query",2),g([y()],N.prototype,"_csvRows",2),g([y()],N.prototype,"_csvErrors",2),g([y()],N.prototype,"_importing",2),g([R('input[type="file"]')],N.prototype,"_fileInput",2);customElements.get("hm-template-dialog")||customElements.define("hm-template-dialog",N);var es=300,ts=880,en="tasks.panel.group_by",is=()=>{try{return localStorage.getItem(en)==="group"?"group":"status"}catch{return"status"}},rs=e=>e&&/^[a-z-]+$/.test(e)?`var(--${e}-color)`:e||"var(--primary-color)",A=class extends T{constructor(){super(...arguments);this._loaded=!1;this.tasks=[];this.groups=[];this.config=null;this.registry=[];this.labelRegistry=[];this._selectedLabels=[];this._groupFilter=null;this._groupBy=is();this._wide=!0;this._groupsDialogOpen=!1;this._today="";this._lifecycle=new ut;this._reload=new Ke(()=>{this._loadData().catch(t=>console.error("Failed to reload tasks:",t))},es);this._resizeObserver=new ResizeObserver(t=>{let n=(t[0]?.contentRect.width??0)>=ts;n!==this._wide&&(this._wide=n)});this._onReconnect=()=>{this._reload.schedule()};this._onLocationChanged=()=>{this._loaded&&this._openEditFromUrl()}}connectedCallback(){super.connectedCallback();let t=this._lifecycle.connect();this._resizeObserver.observe(this),window.addEventListener("location-changed",this._onLocationChanged),this._initialize(t)}disconnectedCallback(){super.disconnectedCallback(),this._lifecycle.disconnect(),this._resizeObserver.disconnect(),window.removeEventListener("location-changed",this._onLocationChanged),this._reload.cancel(),this._clearRefreshTimer(),this._connection?.removeEventListener("ready",this._onReconnect),this._connection=void 0,ai(this._unsubscribe),this._unsubscribe=void 0}willUpdate(t){if((t.has("tasks")||t.has("groups"))&&this._groupFilter!==null){let r=this._groupFilter;(r===""?this.tasks.some(a=>!a.group_id?.trim()):this.groups.includes(r))||(this._groupFilter=null)}if((t.has("tasks")||t.has("registry")||t.has("labelRegistry"))&&this._selectedLabels.length){let r=new Set(this._labelsInUse.map(n=>n.label_id));this._selectedLabels=hr(this._selectedLabels,r)}}async _initialize(t){let r=()=>this._lifecycle.isCurrent(t);if(await Qi(),!r())return;let n=await Mr(this.hass);if(!r()||(this.config=n,await this._loadData(),!r()))return;this._loaded=!0,this._openEditFromUrl();let a=this.hass.connection;a.addEventListener("ready",this._onReconnect),this._connection=a;try{let o=await Dr(Pr(this.hass,()=>this._reload.schedule()),r);o&&(this._unsubscribe=o)}catch(o){console.error("Failed to subscribe to task updates:",o)}}async _loadData(){let[t,r,n,a]=await Promise.all([Cr(this.hass),Lr(this.hass),gt(this.hass),ft(this.hass)]);this.tasks=t,this.groups=r,this.registry=n,this.labelRegistry=a,this._today=this._computeToday(),this._scheduleRefresh()}get _timeZone(){return this.hass?.config?.time_zone}_computeToday(){return j(new Date,this._timeZone)}_scheduleRefresh(){if(this._clearRefreshTimer(),!this.isConnected)return;let t=lr(this.tasks,new Date,this._timeZone);this._refreshTimer=setTimeout(()=>{this._refreshTimer=void 0,this._today=this._computeToday(),this._loadData().catch(r=>{console.error("Failed to refresh tasks:",r),this._scheduleRefresh()})},t)}_clearRefreshTimer(){this._refreshTimer!==void 0&&clearTimeout(this._refreshTimer),this._refreshTimer=void 0}get _onOwnPage(){let t=this.panel?.url_path;return!t||window.location.pathname.split("/")[1]===t}async _openEditFromUrl(){if(!this._onOwnPage)return;let t=new URL(window.location.href),r=t.searchParams.get("edit");r&&(t.searchParams.delete("edit"),history.replaceState(history.state,"",t.pathname+t.search+t.hash),!(!this._canManage||!this.tasks.some(n=>n.id===r))&&(await this.updateComplete,this._editDialog?.open(r)))}_handleMove(t){let r=this.tasks.find(n=>n.id===t.detail.taskId);r&&this._moveDialog?.open(r)}_handleTaskAdded(t){E(this,c("card.add_task.added",this.hass.language,"{title}",t.detail?.title??""))}_handleTemplateSelected(t){let r=t.detail.template;this._addDialog?.open({title:r.title,description:r.description,trigger_type:"time",interval_value:r.interval_value,interval_type:r.interval_type,icon:r.icon})}_handleCsvImported(t){let{created:r,failures:n}=t.detail,a=this.hass.language,o=[c("panel.dialog.templates.imported",a,"{count}",r)];n.length&&o.push(c("panel.dialog.templates.import_failed",a,"{titles}",n.join(", "))),E(this,o.join(" "))}_handleExportCsv(){let t=new Blob([$r(this.tasks)],{type:"text/csv"}),r=URL.createObjectURL(t),n=document.createElement("a");n.href=r,n.download="tasks.csv",n.click(),URL.revokeObjectURL(r)}_handleGroupByChanged(t){this._groupBy=t.detail.groupBy;try{localStorage.setItem(en,this._groupBy)}catch{}}_toggleLabel(t){this._selectedLabels=this._selectedLabels.includes(t)?this._selectedLabels.filter(r=>r!==t):[...this._selectedLabels,t]}get _visibleTasks(){let t=this._visibleCache;if(t&&t.tasks===this.tasks&&t.registry===this.registry&&t.labels===this._selectedLabels)return t.result;let r=et(this.tasks,this.registry,"",this._selectedLabels);return this._visibleCache={tasks:this.tasks,registry:this.registry,labels:this._selectedLabels,result:r},r}get _labelsInUse(){let t=this._labelsInUseCache;if(t&&t.tasks===this.tasks&&t.registry===this.registry&&t.labelRegistry===this.labelRegistry)return t.result;let r=ur(this.tasks,this.registry),n=this.labelRegistry.filter(a=>r.has(a.label_id));return this._labelsInUseCache={tasks:this.tasks,registry:this.registry,labelRegistry:this.labelRegistry,result:n},n}get _labelsByTask(){let t=this._labelsByTaskCache;if(t&&t.registry===this.registry&&t.labelRegistry===this.labelRegistry)return t.result;let r=new Map(this.labelRegistry.map(a=>[a.label_id,a])),n=new Map;return this.registry.forEach(a=>{if(a.platform!=="tasks"||!a.labels.length)return;let o=a.labels.map(l=>r.get(l)).filter(l=>!!l);o.length&&n.set(a.unique_id,o)}),this._labelsByTaskCache={registry:this.registry,labelRegistry:this.labelRegistry,result:n},n}get _canManage(){return!!this.hass?.user?.is_admin}get _dueSoonDays(){return this.config?.due_soon_days??14}get _heading(){let t=this.hass.language;return this._groupFilter===null?c("panel.nav.all_tasks",t):this._groupFilter===""?c("common.ungrouped",t):this._groupFilter}render(){if(!this.hass)return u``;if(!this._loaded)return u`<p class="loading">${c("common.loading",this.hass.language)}</p>`;let t=this.hass.language,r=this._wide,n=this._canManage;return u`
            <div class="header">
                <div class="toolbar ${r?"":"compact"}">
                    <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
                    <div class="main-title">${this.config?.options.sidebar_title}</div>
                    ${n?this._renderToolbarButton("mdi:book-open-variant-outline",c("panel.cards.current.filter.templates",t),()=>this._templateDialog?.open()):f}
                    ${this._renderToolbarButton("mdi:tray-arrow-down",c("panel.cards.current.filter.export",t),this._handleExportCsv)}
                    ${r||!n?f:this._renderToolbarButton("mdi:folder-cog-outline",c("panel.toolbar.manage_groups",t),()=>this._groupsDialogOpen=!0)}
                </div>
            </div>

            <div class="view ${r?"wide":""}">
                <div class="layout">
                    ${r?u`
                        <ha-card class="nav-card">
                            <hm-group-nav
                                .hass=${this.hass}
                                .groups=${this.groups}
                                .tasks=${this.tasks}
                                .dueSoonDays=${this._dueSoonDays}
                                .today=${this._today}
                                .selected=${this._groupFilter}
                                .readonly=${!n}
                                @group-selected=${a=>this._groupFilter=a.detail.group}
                            ></hm-group-nav>
                        </ha-card>
                    `:f}
                    <ha-card class="list-card">
                        ${this.tasks.length?this._renderList():this._renderOnboarding()}
                    </ha-card>
                </div>
            </div>

            ${n?this._renderManagement():f}
        `}_renderManagement(){let t=this.hass.language;return u`
            <button class="fab" @click=${()=>this._addDialog?.open()}>
                <ha-icon icon="mdi:plus"></ha-icon>
                <span>${c("panel.toolbar.add_task",t)}</span>
            </button>

            <hm-add-task-dialog
                .hass=${this.hass}
                .groups=${this.groups}
                @task-added=${this._handleTaskAdded}
                @browse-templates=${()=>this._templateDialog?.open()}
            ></hm-add-task-dialog>
            <hm-edit-dialog .hass=${this.hass} .groups=${this.groups}></hm-edit-dialog>
            <hm-move-dialog .hass=${this.hass} .groups=${this.groups}></hm-move-dialog>
            <hm-template-dialog
                .hass=${this.hass}
                @template-selected=${this._handleTemplateSelected}
                @csv-imported=${this._handleCsvImported}
            ></hm-template-dialog>
            ${this._groupsDialogOpen?this._renderGroupsDialog():f}
        `}_renderToolbarButton(t,r,n){return u`
            <button
                class="toolbar-button ${this._wide?"":"icon-only"}"
                @click=${n}
                title=${r}
                aria-label=${r}
            >
                <ha-icon .icon=${t}></ha-icon>
                ${this._wide?u`<span>${r}</span>`:f}
            </button>
        `}_renderList(){let t=this.hass.language,r=this._labelsInUse;return u`
            <hm-task-list
                .hass=${this.hass}
                .tasks=${this._visibleTasks}
                .groups=${this.groups}
                .heading=${this._heading}
                .dueSoonDays=${this._dueSoonDays}
                .today=${this._today}
                .searchMode=${this._wide?"header":"toggle"}
                .showGroupChips=${!this._wide}
                .readonly=${!this._canManage}
                .groupFilter=${this._groupFilter}
                .groupBy=${this._groupBy}
                .labelsByTask=${this._labelsByTask}
                @group-filter-changed=${n=>this._groupFilter=n.detail.group}
                @group-by-changed=${this._handleGroupByChanged}
                @task-edit=${n=>this._editDialog?.open(n.detail.taskId)}
                @task-move=${this._handleMove}
            >
                ${r.length||this._selectedLabels.length?u`
                    <div slot="filters" class="label-filters">
                        ${r.map(n=>{let a=this._selectedLabels.includes(n.label_id);return u`
                                <button
                                    class="label-filter ${a?"selected":""}"
                                    style=${`--label-color: ${rs(n.color)}`}
                                    aria-pressed=${a?"true":"false"}
                                    @click=${()=>this._toggleLabel(n.label_id)}
                                >
                                    <ha-icon .icon=${n.icon||"mdi:label-outline"}></ha-icon>
                                    ${n.name}
                                </button>
                            `})}
                        ${this._selectedLabels.length?u`
                            <button class="label-filter clear" @click=${()=>this._selectedLabels=[]}>
                                ${c("panel.cards.current.filter.clear",t)}
                            </button>
                        `:f}
                    </div>
                `:f}
            </hm-task-list>
        `}_renderOnboarding(){let t=this.hass.language;return u`
            <div class="onboarding">
                <div class="onboarding-icon"><ha-icon icon="mdi:home-heart"></ha-icon></div>
                <h2>${c("panel.empty.title",t)}</h2>
                ${this._canManage?u`
                    <p>${c("panel.empty.message",t)}</p>
                    <div class="onboarding-actions">
                        <button class="primary-button" @click=${()=>this._addDialog?.open()}>
                            <ha-icon icon="mdi:plus"></ha-icon>
                            ${c("panel.toolbar.add_task",t)}
                        </button>
                        <button class="secondary-button" @click=${()=>this._templateDialog?.open()}>
                            <ha-icon icon="mdi:book-open-variant-outline"></ha-icon>
                            ${c("panel.cards.current.filter.templates",t)}
                        </button>
                    </div>
                `:u`
                    <p>${c("panel.empty.message_readonly",t)}</p>
                `}
            </div>
        `}_renderGroupsDialog(){let t=this.hass.language,r=()=>this._groupsDialogOpen=!1;return u`
            <ha-dialog
                open
                heading=${c("panel.toolbar.manage_groups",t)}
                header-title=${c("panel.toolbar.manage_groups",t)}
                @closed=${n=>{n.target===n.currentTarget&&r()}}
            >
                <hm-group-nav
                    .hass=${this.hass}
                    .groups=${this.groups}
                    .tasks=${this.tasks}
                    .dueSoonDays=${this._dueSoonDays}
                    .today=${this._today}
                    manageOnly
                ></hm-group-nav>
                ${B(u`
                    <ha-button slot="primaryAction" data-dialog="close" @click=${r}>
                        ${c("panel.nav.done_editing",t)}
                    </ha-button>
                `)}
            </ha-dialog>
        `}};A.styles=[L,ye,$`
        :host {
            display: block;
        }

        .loading {
            padding: 24px;
        }

        /* Toolbar */
        .toolbar {
            gap: 4px;
        }

        .main-title {
            min-width: 0;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .toolbar.compact .main-title {
            margin-left: 12px;
        }

        .toolbar-button {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            height: 40px;
            padding: 0 14px 0 12px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 500;
            white-space: nowrap;
            transition: background-color 0.15s;
            --mdc-icon-size: 20px;
        }

        .toolbar-button.icon-only {
            justify-content: center;
            width: 40px;
            padding: 0;
        }

        .toolbar-button:hover {
            background: color-mix(in srgb, currentColor 10%, transparent);
        }

        /* Page layout: sidebar + list when wide, one column when narrow. */
        .view {
            display: block;
            padding: 8px 8px 96px;
            box-sizing: border-box;
        }

        .view.wide {
            padding: 24px 24px 104px;
        }

        .layout {
            display: grid;
            gap: 24px;
            max-width: 1280px;
            margin: 0 auto;
        }

        .view.wide .layout {
            grid-template-columns: 264px minmax(0, 1fr);
            align-items: start;
        }

        ha-card {
            margin: 0;
        }

        .nav-card {
            position: sticky;
            top: 0;
            padding: 8px;
        }

        .list-card {
            overflow: hidden;
            padding-bottom: 8px;
        }

        /* Label filters, slotted into the task list's toolbar row */
        .label-filters {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 6px;
        }

        .label-filter {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            height: 28px;
            padding: 0 10px 0 8px;
            border-radius: 14px;
            border: 1px solid var(--divider-color);
            font-size: 12.5px;
            font-weight: 500;
            color: var(--primary-text-color);
            transition: background-color 0.15s, border-color 0.15s;
            --mdc-icon-size: 16px;
        }

        .label-filter ha-icon {
            color: var(--label-color);
        }

        .label-filter:hover {
            background: var(--hm-subtle);
        }

        .label-filter.selected {
            background: color-mix(in srgb, var(--label-color) 18%, transparent);
            border-color: color-mix(in srgb, var(--label-color) 55%, transparent);
        }

        .label-filter.clear {
            padding: 0 10px;
            border-style: dashed;
            color: var(--secondary-text-color);
        }

        /* Add-task button, following Home Assistant's extended FAB pattern */
        .fab {
            position: fixed;
            right: 24px;
            bottom: calc(24px + env(safe-area-inset-bottom, 0px));
            z-index: 3;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            height: 56px;
            padding: 0 22px 0 18px;
            border-radius: 16px;
            background: var(--primary-color);
            color: var(--text-primary-color, #fff);
            font-size: 15px;
            font-weight: 500;
            box-shadow: 0 3px 5px -1px rgba(0, 0, 0, 0.2), 0 6px 10px rgba(0, 0, 0, 0.14), 0 1px 18px rgba(0, 0, 0, 0.12);
            transition: box-shadow 0.15s, transform 0.1s;
            --mdc-icon-size: 24px;
        }

        .fab:hover {
            box-shadow: 0 5px 5px -3px rgba(0, 0, 0, 0.2), 0 8px 10px 1px rgba(0, 0, 0, 0.14), 0 3px 14px 2px rgba(0, 0, 0, 0.12);
        }

        .fab:active {
            transform: scale(0.97);
        }

        /* First-run empty state */
        .onboarding {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            padding: 56px 24px 64px;
            text-align: center;
        }

        .onboarding-icon {
            display: grid;
            place-items: center;
            width: 72px;
            height: 72px;
            margin-bottom: 8px;
            border-radius: 22px;
            background: color-mix(in srgb, var(--primary-color) 14%, transparent);
            color: var(--primary-color);
            --mdc-icon-size: 40px;
        }

        .onboarding h2 {
            margin: 0;
            font-size: 20px;
            font-weight: 600;
        }

        .onboarding p {
            max-width: 420px;
            margin: 0;
            line-height: 1.5;
            color: var(--secondary-text-color);
        }

        .onboarding-actions {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 12px;
            margin-top: 16px;
        }

        .primary-button,
        .secondary-button {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            height: 40px;
            padding: 0 20px 0 14px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 500;
            --mdc-icon-size: 20px;
        }

        .primary-button {
            background: var(--primary-color);
            color: var(--text-primary-color, #fff);
        }

        .secondary-button {
            border: 1px solid var(--divider-color);
            color: var(--primary-color);
        }

        .secondary-button:hover {
            background: color-mix(in srgb, var(--primary-color) 8%, transparent);
        }
    `],g([b()],A.prototype,"hass",2),g([b()],A.prototype,"narrow",2),g([b({attribute:!1})],A.prototype,"panel",2),g([y()],A.prototype,"_loaded",2),g([y()],A.prototype,"tasks",2),g([y()],A.prototype,"groups",2),g([y()],A.prototype,"config",2),g([y()],A.prototype,"registry",2),g([y()],A.prototype,"labelRegistry",2),g([y()],A.prototype,"_selectedLabels",2),g([y()],A.prototype,"_groupFilter",2),g([y()],A.prototype,"_groupBy",2),g([y()],A.prototype,"_wide",2),g([y()],A.prototype,"_groupsDialogOpen",2),g([y()],A.prototype,"_today",2),g([R("hm-add-task-dialog")],A.prototype,"_addDialog",2),g([R("hm-edit-dialog")],A.prototype,"_editDialog",2),g([R("hm-move-dialog")],A.prototype,"_moveDialog",2),g([R("hm-template-dialog")],A.prototype,"_templateDialog",2);customElements.define("tasks-panel",A);export{A as TasksPanel};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
