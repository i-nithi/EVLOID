"use strict";(()=>{function ur(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Yd(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var jn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ma={duration:.5,overwrite:!1,delay:0},Ou,mn,Nt,bi=1e8,Tt=1/bi,Ru=Math.PI*2,d_=Ru/4,p_=0,Zd=Math.sqrt,m_=Math.cos,g_=Math.sin,rn=function(e){return typeof e=="string"},Vt=function(e){return typeof e=="function"},fr=function(e){return typeof e=="number"},$A=function(e){return typeof e>"u"},Yi=function(e){return typeof e=="object"},Jn=function(e){return e!==!1},Uu=function(){return typeof window<"u"},HA=function(e){return Vt(e)||rn(e)},Kd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},wn=Array.isArray,__=/random\([^)]+\)/g,x_=/,\s*/g,Hd=/(?:-?\.?\d|\.)+/gi,Fu=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,vs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,yu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Hu=/[+-]=-?[.\d]+/,v_=/[^,'"\[\]\s]+/gi,y_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ft,Xi,Cu,ku,Ai={},GA={},$d,Jd=function(e){return(GA=uo(e,Ai))&&Tn},JA=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ba=function(e,t){return!t&&console.warn(e)},jd=function(e,t){return e&&(Ai[e]=t)&&GA&&(GA[e]=t)||Ai},Sa=function(){return 0},M_={suppressEvents:!0,isStart:!0,kill:!1},kA={suppressEvents:!0,kill:!1},b_={suppressEvents:!0},zu={},Vr=[],Pu={},Qd,Kn={},Mu={},kd=30,zA=[],Vu="",Gu=function(e){var t=e[0],n,i;if(Yi(t)||Vt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=zA.length;i--&&!zA[i].targetTest(t););n=zA[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Yu(e[i],n)))||e.splice(i,1);return e},Gr=function(e){return e._gsap||Gu(Si(e))[0]._gsap},Wu=function(e,t,n){return(n=e[t])&&Vt(n)?e[t]():$A(n)&&e.getAttribute&&e.getAttribute(t)||n},On=function(e,t){return(e=e.split(",")).forEach(t)||e},Gt=function(e){return Math.round(e*1e5)/1e5||0},Ut=function(e){return Math.round(e*1e7)/1e7||0},ys=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},S_=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},WA=function(){var e=Vr.length,t=Vr.slice(0),n,i;for(Pu={},Vr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Xu=function(e){return!!(e._initted||e._startAt||e.add)},ep=function(e,t,n,i){Vr.length&&!mn&&WA(),e.render(t,n,i||!!(mn&&t<0&&Xu(e))),Vr.length&&!mn&&WA()},tp=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(v_).length<2?t:rn(e)?e.trim():e},np=function(e){return e},li=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},w_=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},uo=function(e,t){for(var n in t)e[n]=t[n];return e},zd=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Yi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},XA=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},xa=function(e){var t=e.parent||Ft,n=e.keyframes?w_(wn(e.keyframes)):li;if(Jn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},T_=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},ip=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},jA=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Wr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},gs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},E_=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Iu=function(e,t,n,i){return e._startAt&&(mn?e._startAt.revert(kA):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},R_=function r(e){return!e||e._ts&&r(e.parent)},Vd=function(e){return e._repeat?ho(e._tTime,e=e.duration()+e._rDelay)*e:0},ho=function(e,t){var n=Math.floor(e=Ut(e/t));return e&&n===e?n-1:n},qA=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},QA=function(e){return e._end=Ut(e._start+(e._tDur/Math.abs(e._ts||e._rts||Tt)||0))},el=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Ut(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),QA(e),n._dirty||gs(n,e)),e},rp=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=qA(e.rawTime(),t),(!t._dur||Ra(0,t.totalDuration(),n)-t._tTime>Tt)&&t.render(n,!0)),gs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Tt}},qi=function(e,t,n,i){return t.parent&&Wr(t),t._start=Ut((fr(n)?n:!n&&YA(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ft?Mi(e,n,t):e._time)+t._delay),t._end=Ut(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),ip(e,t,"_first","_last",e._sort?"_start":0),YA(t)||(e._recent=t),i||rp(e,t),e._ts<0&&el(e,e._tTime),e},sp=function(e,t){return(Ai.ScrollTrigger||JA("scrollTrigger",t))&&Ai.ScrollTrigger.create(t,e)},op=function(e,t,n,i,s){if($u(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!mn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Qd!==$n.frame)return Vr.push(e),e._lazy=[s,i],1},C_=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},YA=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},P_=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&C_(e)&&!(!e._initted&&YA(e))||(e._ts<0||e._dp._ts<0)&&!YA(e))?0:1,a=e._rDelay,A=0,l,c,u;if(a&&e._repeat&&(A=Ra(0,e._tDur,t),c=ho(A,a),e._yoyo&&c&1&&(o=1-o),c!==ho(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||mn||i||e._zTime===Tt||!t&&e._zTime){if(!e._initted&&op(e,t,i,n,A))return;for(u=e._zTime,e._zTime=t||(n?Tt:0),n||(n=t&&!u),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=A,l=e._pt;l;)l.r(o,l.d),l=l._next;t<0&&Iu(e,t,n,!0),e._onUpdate&&!n&&ai(e,"onUpdate"),A&&e._repeat&&!n&&e.parent&&ai(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Wr(e,1),!n&&!mn&&(ai(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},I_=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},fo=function(e,t,n,i){var s=e._repeat,o=Ut(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Ut(o*(s+1)+e._rDelay*s):o,a>0&&!i&&el(e,e._tTime=e._tDur*a),e.parent&&QA(e),n||gs(e.parent,e),e},Gd=function(e){return e instanceof Sn?gs(e):fo(e,e._dur)},L_={_start:0,endTime:Sa,totalDuration:Sa},Mi=function r(e,t,n){var i=e.labels,s=e._recent||L_,o=e.duration()>=bi?s.endTime(!1):e._dur,a,A,l;return rn(t)&&(isNaN(t)||t in i)?(A=t.charAt(0),l=t.substr(-1)==="%",a=t.indexOf("="),A==="<"||A===">"?(a>=0&&(t=t.replace(/=/,"")),(A==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(l?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(A=parseFloat(t.charAt(a-1)+t.substr(a+1)),l&&n&&(A=A/100*(wn(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+A:o+A)):t==null?o:+t},va=function(e,t,n){var i=fr(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,A;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,A=n;A&&!("immediateRender"in a);)a=A.vars.defaults||{},A=Jn(A.vars.inherit)&&A.parent;o.immediateRender=Jn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new qt(t[0],o,t[s+1])},Xr=function(e,t){return e||e===0?t(e):t},Ra=function(e,t,n){return n<e?e:n>t?t:n},gn=function(e,t){return!rn(e)||!(t=y_.exec(e))?"":t[1]},D_=function(e,t,n){return Xr(n,function(i){return Ra(e,t,i)})},Lu=[].slice,ap=function(e,t){return e&&Yi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Yi(e[0]))&&!e.nodeType&&e!==Xi},B_=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return rn(i)&&!t||ap(i,1)?(s=n).push.apply(s,Si(i)):n.push(i)})||n},Si=function(e,t,n){return Nt&&!t&&Nt.selector?Nt.selector(e):rn(e)&&!n&&(Cu||!po())?Lu.call((t||ku).querySelectorAll(e),0):wn(e)?B_(e,n):ap(e)?Lu.call(e,0):e?[e]:[]},Du=function(e){return e=Si(e)[0]||ba("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Si(t,n.querySelectorAll?n:n===e?ba("Invalid scope")||ku.createElement("div"):e)}},Ap=function(e){return e.sort(function(){return .5-Math.random()})},lp=function(e){if(Vt(e))return e;var t=Yi(e)?e:{each:e},n=_s(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,A=isNaN(i)||a,l=t.axis,c=i,u=i;return rn(i)?c=u={center:.5,edges:.5,end:1}[i]||0:!a&&A&&(c=i[0],u=i[1]),function(h,f,g){var m=(g||t).length,p=o[m],d,y,M,_,w,T,S,R,v;if(!p){if(v=t.grid==="auto"?0:(t.grid||[1,bi])[1],!v){for(S=-bi;S<(S=g[v++].getBoundingClientRect().left)&&v<m;);v<m&&v--}for(p=o[m]=[],d=A?Math.min(v,m)*c-.5:i%v,y=v===bi?0:A?m*u/v-.5:i/v|0,S=0,R=bi,T=0;T<m;T++)M=T%v-d,_=y-(T/v|0),p[T]=w=l?Math.abs(l==="y"?_:M):Zd(M*M+_*_),w>S&&(S=w),w<R&&(R=w);i==="random"&&Ap(p),p.max=S-R,p.min=R,p.v=m=(parseFloat(t.amount)||parseFloat(t.each)*(v>m?m-1:l?l==="y"?m/v:v:Math.max(v,m/v))||0)*(i==="edges"?-1:1),p.b=m<0?s-m:s,p.u=gn(t.amount||t.each)||0,n=n&&m<0?Y_(n):n}return m=(p[h]-p.min)/p.max||0,Ut(p.b+(n?n(m):m)*p.v)+p.u}},Bu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Ut(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(fr(n)?0:gn(n))}},cp=function(e,t){var n=wn(e),i,s;return!n&&Yi(e)&&(i=n=e.radius||bi,e.values?(e=Si(e.values),(s=!fr(e[0]))&&(i*=i)):e=Bu(e.increment)),Xr(t,n?Vt(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),A=parseFloat(s?o.y:0),l=bi,c=0,u=e.length,h,f;u--;)s?(h=e[u].x-a,f=e[u].y-A,h=h*h+f*f):h=Math.abs(e[u]-a),h<l&&(l=h,c=u);return c=!i||l<=i?e[c]:o,s||c===o||fr(o)?c:c+gn(o)}:Bu(e))},up=function(e,t,n,i){return Xr(wn(e)?!t:n===!0?!!(n=0):!i,function(){return wn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},N_=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},O_=function(e,t){return function(n){return e(parseFloat(n))+(t||gn(n))}},U_=function(e,t,n){return fp(e,t,0,1,n)},hp=function(e,t,n){return Xr(n,function(i){return e[~~t(i)]})},F_=function r(e,t,n){var i=t-e;return wn(e)?hp(e,r(0,e.length),t):Xr(n,function(s){return(i+(s-e)%i)%i+e})},H_=function r(e,t,n){var i=t-e,s=i*2;return wn(e)?hp(e,r(0,e.length-1),t):Xr(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},mo=function(e){return e.replace(__,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(x_);return up(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},fp=function(e,t,n,i,s){var o=t-e,a=i-n;return Xr(s,function(A){return n+((A-e)/o*a||0)})},k_=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=rn(e),a={},A,l,c,u,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(wn(e)&&!wn(t)){for(c=[],u=e.length,h=u-2,l=1;l<u;l++)c.push(r(e[l-1],e[l]));u--,s=function(g){g*=u;var m=Math.min(h,~~g);return c[m](g-m)},n=t}else i||(e=uo(wn(e)?[]:{},e));if(!c){for(A in t)Zu.call(a,e,A,"get",t[A]);s=function(g){return Qu(g,a)||(o?e.p:e)}}}return Xr(n,s)},Wd=function(e,t,n){var i=e.labels,s=bi,o,a,A;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(A=o,s=a);return A},ai=function(e,t,n){var i=e.vars,s=i[t],o=Nt,a=e._ctx,A,l,c;if(s)return A=i[t+"Params"],l=i.callbackScope||e,n&&Vr.length&&WA(),a&&(Nt=a),c=A?s.apply(l,A):s.call(l),Nt=o,c},ga=function(e){return Wr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!mn),e.progress()<1&&ai(e,"onInterrupt"),e},co,dp=[],pp=function(e){if(e)if(e=!e.name&&e.default||e,Uu()||e.headless){var t=e.name,n=Vt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Sa,render:Qu,add:Zu,kill:ix,modifier:nx,rawVars:0},o={targetTest:0,get:0,getSetter:tl,aliases:{},register:0};if(po(),e!==i){if(Kn[t])return;li(i,li(XA(e,s),o)),uo(i.prototype,uo(s,XA(e,o))),Kn[i.prop=t]=i,e.targetTest&&(zA.push(i),zu[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}jd(t,i),e.register&&e.register(Tn,i,Un)}else dp.push(e)},Ct=255,_a={aqua:[0,Ct,Ct],lime:[0,Ct,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ct],navy:[0,0,128],white:[Ct,Ct,Ct],olive:[128,128,0],yellow:[Ct,Ct,0],orange:[Ct,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ct,0,0],pink:[Ct,192,203],cyan:[0,Ct,Ct],transparent:[Ct,Ct,Ct,0]},bu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ct+.5|0},mp=function(e,t,n){var i=e?fr(e)?[e>>16,e>>8&Ct,e&Ct]:0:_a.black,s,o,a,A,l,c,u,h,f,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),_a[e])i=_a[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ct,i&Ct,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ct,e&Ct]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(Hd),!t)A=+i[0]%360/360,l=+i[1]/100,c=+i[2]/100,o=c<=.5?c*(l+1):c+l-c*l,s=c*2-o,i.length>3&&(i[3]*=1),i[0]=bu(A+1/3,s,o),i[1]=bu(A,s,o),i[2]=bu(A-1/3,s,o);else if(~e.indexOf("="))return i=e.match(Fu),n&&i.length<4&&(i[3]=1),i}else i=e.match(Hd)||_a.transparent;i=i.map(Number)}return t&&!g&&(s=i[0]/Ct,o=i[1]/Ct,a=i[2]/Ct,u=Math.max(s,o,a),h=Math.min(s,o,a),c=(u+h)/2,u===h?A=l=0:(f=u-h,l=c>.5?f/(2-u-h):f/(u+h),A=u===s?(o-a)/f+(o<a?6:0):u===o?(a-s)/f+2:(s-o)/f+4,A*=60),i[0]=~~(A+.5),i[1]=~~(l*100+.5),i[2]=~~(c*100+.5)),n&&i.length<4&&(i[3]=1),i},gp=function(e){var t=[],n=[],i=-1;return e.split(hr).forEach(function(s){var o=s.match(vs)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Xd=function(e,t,n){var i="",s=(e+i).match(hr),o=t?"hsla(":"rgba(",a=0,A,l,c,u;if(!s)return e;if(s=s.map(function(h){return(h=mp(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(c=gp(e),A=n.c,A.join(i)!==c.c.join(i)))for(l=e.replace(hr,"1").split(vs),u=l.length-1;a<u;a++)i+=l[a]+(~A.indexOf(a)?s.shift()||o+"0,0,0,0)":(c.length?c:s.length?s:n).shift());if(!l)for(l=e.split(hr),u=l.length-1;a<u;a++)i+=l[a]+s[a];return i+l[u]},hr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in _a)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),z_=/hsl[a]?\(/,qu=function(e){var t=e.join(" "),n;if(hr.lastIndex=0,hr.test(t))return n=z_.test(t),e[1]=Xd(e[1],n),e[0]=Xd(e[0],n,gp(e[1])),!0},wa,$n=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],A,l,c,u,h,f,g=function m(p){var d=r()-i,y=p===!0,M,_,w,T;if((d>e||d<0)&&(n+=d-t),i+=d,w=i-n,M=w-o,(M>0||y)&&(T=++u.frame,h=w-u.time*1e3,u.time=w=w/1e3,o+=M+(M>=s?0:s-M),_=1),y||(A=l(m)),_)for(f=0;f<a.length;f++)a[f](w,h,T,p)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){$d&&(!Cu&&Uu()&&(Xi=Cu=window,ku=Xi.document||{},Ai.gsap=Tn,(Xi.gsapVersions||(Xi.gsapVersions=[])).push(Tn.version),Jd(GA||Xi.GreenSockGlobals||!Xi.gsap&&Xi||{}),dp.forEach(pp)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,A&&u.sleep(),l=c||function(p){return setTimeout(p,o-u.time*1e3+1|0)},wa=1,g(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(A),wa=0,l=Sa},lagSmoothing:function(p,d){e=p||1/0,t=Math.min(d||33,e)},fps:function(p){s=1e3/(p||240),o=u.time*1e3+s},add:function(p,d,y){var M=d?function(_,w,T,S){p(_,w,T,S),u.remove(M)}:p;return u.remove(p),a[y?"unshift":"push"](M),po(),M},remove:function(p,d){~(d=a.indexOf(p))&&a.splice(d,1)&&f>=d&&f--},_listeners:a},u})(),po=function(){return!wa&&$n.wake()},ht={},V_=/^[\d.\-M][\d.\-,\s]/,G_=/["']/g,W_=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,A,l;s<o;s++)A=n[s],a=s!==o-1?A.lastIndexOf(","):A.length,l=A.substr(0,a),t[i]=isNaN(l)?l.replace(G_,"").trim():+l,i=A.substr(a+1).trim();return t},X_=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},q_=function(e){var t=(e+"").split("("),n=ht[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[W_(t[1])]:X_(e).split(",").map(tp)):ht._CE&&V_.test(e)?ht._CE("",e):n},Y_=function(e){return function(t){return 1-e(1-t)}},_s=function(e,t){return e&&(Vt(e)?e:ht[e]||q_(e))||t},Ms=function(e,t,n,i){n===void 0&&(n=function(A){return 1-t(1-A)}),i===void 0&&(i=function(A){return A<.5?t(A*2)/2:1-t((1-A)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return On(e,function(a){ht[a]=Ai[a]=s,ht[o=a.toLowerCase()]=n;for(var A in s)ht[o+(A==="easeIn"?".in":A==="easeOut"?".out":".inOut")]=ht[a+"."+A]=s[A]}),s},_p=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Su=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Ru*(Math.asin(1/i)||0),a=function(c){return c===1?1:i*Math.pow(2,-10*c)*g_((c-o)*s)+1},A=e==="out"?a:e==="in"?function(l){return 1-a(1-l)}:_p(a);return s=Ru/s,A.config=function(l,c){return r(e,l,c)},A},wu=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:_p(n);return i.config=function(s){return r(e,s)},i};On("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Ms(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ht.Linear.easeNone=ht.none=ht.Linear.easeIn;Ms("Elastic",Su("in"),Su("out"),Su());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Ms("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ms("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ms("Circ",function(r){return-(Zd(1-r*r)-1)});Ms("Sine",function(r){return r===1?1:-m_(r*d_)+1});Ms("Back",wu("in"),wu("out"),wu());ht.SteppedEase=ht.steps=Ai.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Tt;return function(a){return((i*Ra(0,o,a)|0)+s)*n}}};Ma.ease=ht["quad.out"];On("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Vu+=r+","+r+"Params,"});var Yu=function(e,t){this.id=p_++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Wu,this.set=t?t.getSetter:tl},Ta=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,fo(this,+t.duration,1,1),this.data=t.data,Nt&&(this._ctx=Nt,Nt.data.push(this)),wa||$n.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,fo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(po(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(el(this,n),!s._dp||s.parent||rp(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&qi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Tt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),ep(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Vd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Vd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ho(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Tt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?qA(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Tt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Ra(-Math.abs(this._delay),a,s),i!==!1),QA(this),E_(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{po(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Tt,o;if(s)for(this._tTime-=Tt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Tt){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Ut(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&qi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Jn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?qA(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=b_);var i=mn;return mn=n,Xu(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),mn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Gd(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Gd(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Mi(this,n),Jn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Jn(i)),this._dur||(this._zTime=-Tt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Tt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Tt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Tt)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Vt(n)?n:np,A=function(){var c=i.then;i.then=null,s&&s(),Vt(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=c),o(a),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?A():i._prom=A})},e.kill=function(){ga(this)},r})();li(Ta.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Tt,_prom:0,_ps:!1,_rts:1});var Sn=(function(r){Yd(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Jn(n.sortChildren),Ft&&qi(n.parent||Ft,ur(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&sp(ur(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return va(0,arguments,this),this},t.from=function(i,s,o){return va(1,arguments,this),this},t.fromTo=function(i,s,o,a){return va(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,xa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new qt(i,s,Mi(this,o),1),this},t.call=function(i,s,o){return qi(this,qt.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,A,l,c){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=l,o.onCompleteParams=c,o.parent=this,new qt(i,o,Mi(this,A)),this},t.staggerFrom=function(i,s,o,a,A,l,c){return o.runBackwards=1,xa(o).immediateRender=Jn(o.immediateRender),this.staggerTo(i,s,o,a,A,l,c)},t.staggerFromTo=function(i,s,o,a,A,l,c,u){return a.startAt=o,xa(a).immediateRender=Jn(a.immediateRender),this.staggerTo(i,s,a,A,l,c,u)},t.render=function(i,s,o){var a=this._time,A=this._dirty?this.totalDuration():this._tDur,l=this._dur,c=i<=0?0:Ut(i),u=this._zTime<0!=i<0&&(this._initted||!l),h,f,g,m,p,d,y,M,_,w,T,S;if(this!==Ft&&c>A&&i>=0&&(c=A),c!==this._tTime||o||u){if(a!==this._time&&l&&(c+=this._time-a,i+=this._time-a),h=c,_=this._start,M=this._ts,d=!M,u&&(l||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=l+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(h=Ut(c%p),c===A?(m=this._repeat,h=l):(w=Ut(c/p),m=~~w,m&&m===w&&(h=l,m--),h>l&&(h=l)),w=ho(this._tTime,p),!a&&this._tTime&&w!==m&&this._tTime-w*p-this._dur<=0&&(w=m),T&&m&1&&(h=l-h,S=1),m!==w&&!this._lock){var R=T&&w&1,v=R===(T&&m&1);if(m<w&&(R=!R),a=R?0:c%l?l:c,this._lock=1,this.render(a||(S?0:Ut(m*p)),s,!l)._lock=0,this._tTime=c,!s&&this.parent&&ai(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1,w=m),a&&a!==this._time||d!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,A=this._tDur,v&&(this._lock=2,a=R?l:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!d)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=I_(this,Ut(a),Ut(h)),y&&(c-=h-(h=y._start))),this._tTime=c,this._time=h,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&c&&l&&!s&&!w&&(ai(this,"onStart"),this._tTime!==c))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||h>=f._start)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,o),h!==this._time||!this._ts&&!d){y=0,g&&(c+=this._zTime=-Tt);break}}f=g}else{f=this._last;for(var x=i<0?i:h;f;){if(g=f._prev,(f._act||x<=f._end)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(x-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(x-f._start)*f._ts,s,o||mn&&Xu(f)),h!==this._time||!this._ts&&!d){y=0,g&&(c+=this._zTime=x?-Tt:Tt);break}}f=g}}if(y&&!s&&(this.pause(),y.render(h>=a?0:-Tt)._zTime=h>=a?1:-1,this._ts))return this._start=_,QA(this),this.render(i,s,o);this._onUpdate&&!s&&ai(this,"onUpdate",!0),(c===A&&this._tTime>=this.totalDuration()||!c&&a)&&(_===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!l)&&(c===A&&this._ts>0||!c&&this._ts<0)&&Wr(this,1),!s&&!(i<0&&!a)&&(c||a||!A)&&(ai(this,c===A&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<A&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(fr(s)||(s=Mi(this,s,i)),!(i instanceof Ta)){if(wn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(rn(i))return this.addLabel(i,s);if(Vt(i))i=qt.delayedCall(0,i);else return this}return this!==i?qi(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-bi);for(var A=[],l=this._first;l;)l._start>=a&&(l instanceof qt?s&&A.push(l):(o&&A.push(l),i&&A.push.apply(A,l.getChildren(!0,s,o)))),l=l._next;return A},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return rn(i)?this.removeLabel(i):Vt(i)?this.killTweensOf(i):(i.parent===this&&jA(this,i),i===this._recent&&(this._recent=this._last),gs(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ut($n.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Mi(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=qt.delayedCall(0,s||Sa,o);return a.data="isPause",this._hasPause=1,qi(this,a,Mi(this,i))},t.removePause=function(i){var s=this._first;for(i=Mi(this,i);s;)s._start===i&&s.data==="isPause"&&Wr(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),A=a.length;A--;)zr!==a[A]&&a[A].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Si(i),A=this._first,l=fr(s),c;A;)A instanceof qt?S_(A._targets,a)&&(l?(!zr||A._initted&&A._ts)&&A.globalTime(0)<=s&&A.globalTime(A.totalDuration())>s:!s||A.isActive())&&o.push(A):(c=A.getTweensOf(a,s)).length&&o.push.apply(o,c),A=A._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Mi(o,i),A=s,l=A.startAt,c=A.onStart,u=A.onStartParams,h=A.immediateRender,f,g=qt.to(o,li({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale())||Tt,onStart:function(){if(o.pause(),!f){var p=s.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale());g._dur!==p&&fo(g,p,0,1).render(g._time,!0,!0),f=1}c&&c.apply(g,u||[])}},s));return h?g.render(0):g},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,li({startAt:{time:Mi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Wd(this,Mi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Wd(this,Mi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Tt)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,A=this.labels,l;for(i=Ut(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(l in A)A[l]>=o&&(A[l]+=i);return gs(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),gs(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,A=bi,l,c,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)l=a._prev,a._dirty&&a.totalDuration(),c=a._start,c>A&&o._sort&&a._ts&&!o._lock?(o._lock=1,qi(o,a,c-a._delay,1)._lock=0):A=c,c<0&&a._ts&&(s-=c,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Ut(c/o._ts),o._time-=c,o._tTime-=c),o.shiftChildren(-c,!1,-1/0),A=0),a._end>s&&a._ts&&(s=a._end),a=l;fo(o,o===Ft&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Ft._ts&&(ep(Ft,qA(i,Ft)),Qd=$n.frame),$n.frame>=kd){kd+=jn.autoSleep||120;var s=Ft._first;if((!s||!s._ts)&&jn.autoSleep&&$n._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||$n.sleep()}}},e})(Ta);li(Sn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Z_=function(e,t,n,i,s,o,a){var A=new Un(this._pt,e,t,0,1,ju,null,s),l=0,c=0,u,h,f,g,m,p,d,y;for(A.b=n,A.e=i,n+="",i+="",(d=~i.indexOf("random("))&&(i=mo(i)),o&&(y=[n,i],o(y,e,t),n=y[0],i=y[1]),h=n.match(yu)||[];u=yu.exec(i);)g=u[0],m=i.substring(l,u.index),f?f=(f+1)%5:m.substr(-5)==="rgba("&&(f=1),g!==h[c++]&&(p=parseFloat(h[c-1])||0,A._pt={_next:A._pt,p:m||c===1?m:",",s:p,c:g.charAt(1)==="="?ys(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},l=yu.lastIndex);return A.c=l<i.length?i.substring(l,i.length):"",A.fp=a,(Hu.test(i)||d)&&(A.e=0),this._pt=A,A},Zu=function(e,t,n,i,s,o,a,A,l,c){Vt(i)&&(i=i(s||0,e,o));var u=e[t],h=n!=="get"?n:Vt(u)?l?e[t.indexOf("set")||!Vt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():u,f=Vt(u)?l?Q_:vp:Ju,g;if(rn(i)&&(~i.indexOf("random(")&&(i=mo(i)),i.charAt(1)==="="&&(g=ys(h,i)+(gn(h)||0),(g||g===0)&&(i=g))),!c||h!==i||Nu)return!isNaN(h*i)&&i!==""?(g=new Un(this._pt,e,t,+h||0,i-(h||0),typeof u=="boolean"?tx:yp,0,f),l&&(g.fp=l),a&&g.modifier(a,this,e),this._pt=g):(!u&&!(t in e)&&JA(t,i),Z_.call(this,e,t,h,i,f,A||jn.stringFilter,l))},K_=function(e,t,n,i,s){if(Vt(e)&&(e=ya(e,s,t,n,i)),!Yi(e)||e.style&&e.nodeType||wn(e)||Kd(e))return rn(e)?ya(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=ya(e[a],s,t,n,i);return o},Ku=function(e,t,n,i,s,o){var a,A,l,c;if(Kn[e]&&(a=new Kn[e]).init(s,a.rawVars?t[e]:K_(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=A=new Un(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==co))for(l=n._ptLookup[n._targets.indexOf(s)],c=a._props.length;c--;)l[a._props[c]]=A;return a},zr,Nu,$u=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,A=i.lazy,l=i.onUpdate,c=i.runBackwards,u=i.yoyoEase,h=i.keyframes,f=i.autoRevert,g=e._dur,m=e._startAt,p=e._targets,d=e.parent,y=d&&d.data==="nested"?d.vars.targets:p,M=e._overwrite==="auto"&&!Ou,_=e.timeline,w=i.easeReverse||u,T,S,R,v,x,C,L,B,U,H,N,k,F;if(_&&(!h||!s)&&(s="none"),e._ease=_s(s,Ma.ease),e._rEase=w&&(_s(w)||e._ease),e._from=!_&&!!i.runBackwards,e._from&&(e.ratio=1),!_||h&&!i.stagger){if(B=p[0]?Gr(p[0]).harness:0,k=B&&i[B.prop],T=XA(i,zu),m&&(m._zTime<0&&m.progress(1),t<0&&c&&a&&!f?m.render(-1,!0):m.revert(c&&g?kA:M_),m._lazy=0),o){if(Wr(e._startAt=qt.set(p,li({data:"isStart",overwrite:!1,parent:d,immediateRender:!0,lazy:!m&&Jn(A),startAt:null,delay:0,onUpdate:l&&function(){return ai(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(mn||!a&&!f)&&e._startAt.revert(kA),a&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(c&&g&&!m){if(t&&(a=!1),R=li({overwrite:!1,data:"isFromStart",lazy:a&&!m&&Jn(A),immediateRender:a,stagger:0,parent:d},T),k&&(R[B.prop]=k),Wr(e._startAt=qt.set(p,R)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(mn?e._startAt.revert(kA):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Tt,Tt);else if(!t)return}for(e._pt=e._ptCache=0,A=g&&Jn(A)||A&&!g,S=0;S<p.length;S++){if(x=p[S],L=x._gsap||Gu(p)[S]._gsap,e._ptLookup[S]=H={},Pu[L.id]&&Vr.length&&WA(),N=y===p?S:y.indexOf(x),B&&(U=new B).init(x,k||T,e,N,y)!==!1&&(e._pt=v=new Un(e._pt,x,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(J){H[J]=v}),U.priority&&(C=1)),!B||k)for(R in T)Kn[R]&&(U=Ku(R,T,e,N,x,y))?U.priority&&(C=1):H[R]=v=Zu.call(e,x,R,"get",T[R],N,y,0,i.stringFilter);e._op&&e._op[S]&&e.kill(x,e._op[S]),M&&e._pt&&(zr=e,Ft.killTweensOf(x,H,e.globalTime(t)),F=!e.parent,zr=0),e._pt&&A&&(Pu[L.id]=1)}C&&eh(e),e._onInit&&e._onInit(e)}e._onUpdate=l,e._initted=(!e._op||e._pt)&&!F,h&&t<=0&&_.render(bi,!0,!0)},$_=function(e,t,n,i,s,o,a,A){var l=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,u,h,f;if(!l)for(l=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(c=h[f][t],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return Nu=1,e.vars[t]="+=0",$u(e,a),Nu=0,A?ba(t+" not eligible for reset. Try splitting into individual properties"):1;l.push(c)}for(f=l.length;f--;)u=l[f],c=u._pt||u,c.s=(i||i===0)&&!s?i:c.s+(i||0)+o*c.c,c.c=n-c.s,u.e&&(u.e=Gt(n)+gn(u.e)),u.b&&(u.b=c.s+gn(u.b))},J_=function(e,t){var n=e[0]?Gr(e[0]).harness:0,i=n&&n.aliases,s,o,a,A;if(!i)return t;s=uo({},t);for(o in i)if(o in s)for(A=i[o].split(","),a=A.length;a--;)s[A[a]]=s[o];return s},j_=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(wn(t))a=n[e]||(n[e]=[]),t.forEach(function(A,l){return a.push({t:l/(t.length-1)*100,v:A,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},ya=function(e,t,n,i,s){return Vt(e)?e.call(t,n,i,s):rn(e)&&~e.indexOf("random(")?mo(e):e},ZA=Vu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",xp={};On(ZA+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return xp[r]=1});ZA=ZA.split(",");var qt=(function(r){Yd(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:xa(i))||this;var A=a.vars,l=A.duration,c=A.delay,u=A.immediateRender,h=A.stagger,f=A.overwrite,g=A.keyframes,m=A.defaults,p=A.scrollTrigger,d=i.parent||Ft,y=(wn(n)||Kd(n)?fr(n[0]):"length"in i)?[n]:Si(n),M,_,w,T,S,R,v,x;if(a._targets=y.length?Gu(y):ba("GSAP target "+n+" not found. https://gsap.com",!jn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||h||HA(l)||HA(c)){i=a.vars;var C=i.easeReverse||i.yoyoEase;if(M=a.timeline=new Sn({data:"nested",defaults:m||{},targets:d&&d.data==="nested"?d.vars.targets:y}),M.kill(),M.parent=M._dp=ur(a),M._start=0,h||HA(l)||HA(c)){if(T=y.length,v=h&&lp(h),Yi(h))for(S in h)~ZA.indexOf(S)&&(x||(x={}),x[S]=h[S]);for(_=0;_<T;_++)w=XA(i,xp),w.stagger=0,C&&(w.easeReverse=C),x&&uo(w,x),R=y[_],w.duration=+ya(l,ur(a),_,R,y),w.delay=(+ya(c,ur(a),_,R,y)||0)-a._delay,!h&&T===1&&w.delay&&(a._delay=c=w.delay,a._start+=c,w.delay=0),M.to(R,w,v?v(_,R,y):0),M._ease=ht.none;M.duration()?l=c=0:a.timeline=0}else if(g){xa(li(M.vars.defaults,{ease:"none"})),M._ease=_s(g.ease||i.ease||"none");var L=0,B,U,H;if(wn(g))g.forEach(function(N){return M.to(y,N,">")}),M.duration();else{w={};for(S in g)S==="ease"||S==="easeEach"||j_(S,g[S],w,g.easeEach);for(S in w)for(B=w[S].sort(function(N,k){return N.t-k.t}),L=0,_=0;_<B.length;_++)U=B[_],H={ease:U.e,duration:(U.t-(_?B[_-1].t:0))/100*l},H[S]=U.v,M.to(y,H,L),L+=H.duration;M.duration()<l&&M.to({},{duration:l-M.duration()})}}l||a.duration(l=M.duration())}else a.timeline=0;return f===!0&&!Ou&&(zr=ur(a),Ft.killTweensOf(y),zr=0),qi(d,ur(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!l&&!g&&a._start===Ut(d._time)&&Jn(u)&&R_(ur(a))&&d.data!=="nested")&&(a._tTime=-Tt,a.render(Math.max(0,-c)||0)),p&&sp(ur(a),p),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,A=this._tDur,l=this._dur,c=i<0,u=i>A-Tt&&!c?A:i<Tt?0:i,h,f,g,m,p,d,y,M;if(!l)P_(this,i,s,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(h=u,M=this.timeline,this._repeat){if(m=l+this._rDelay,this._repeat<-1&&c)return this.totalTime(m*100+i,s,o);if(h=Ut(u%m),u===A?(g=this._repeat,h=l):(p=Ut(u/m),g=~~p,g&&g===p?(h=l,g--):h>l&&(h=l)),d=this._yoyo&&g&1,d&&(h=l-h),p=ho(this._tTime,m),h===a&&!o&&this._initted&&g===p)return this._tTime=u,this;g!==p&&this.vars.repeatRefresh&&!d&&!this._lock&&h!==m&&this._initted&&(this._lock=o=1,this.render(Ut(m*g),!0).invalidate()._lock=0)}if(!this._initted){if(op(this,c?i:h,o,s,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(l!==this._dur)return this.render(i,s,o)}if(this._rEase){var _=h<a;if(_!==this._inv){var w=_?a:l-a;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(_?-1:1)/w:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(h/l);if(this._from&&(this.ratio=y=1-y),this._tTime=u,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!s&&!p&&(ai(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(y,f.d),f=f._next;M&&M.render(i<0?i:M._dur*M._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(c&&Iu(this,i,s,o),ai(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&ai(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(c&&!this._onUpdate&&Iu(this,i,!0,!0),(i||!l)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Wr(this,1),!s&&!(c&&!a)&&(u||a||d)&&(ai(this,u===A?"onComplete":"onReverseComplete",!0),this._prom&&!(u<A&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,A){wa||$n.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||$u(this,l),c=this._ease(l/this._dur),$_(this,i,s,o,a,c,l,A)?this.resetTo(i,s,o,a,1):(el(this,0),this.parent||ip(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ga(this):this.scrollTrigger&&this.scrollTrigger.kill(!!mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,zr&&zr.vars.overwrite!==!0)._first||ga(this),this.parent&&o!==this.timeline.totalDuration()&&fo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,A=i?Si(i):a,l=this._ptLookup,c=this._pt,u,h,f,g,m,p,d;if((!s||s==="all")&&T_(a,A))return s==="all"&&(this._pt=0),ga(this);for(u=this._op=this._op||[],s!=="all"&&(rn(s)&&(m={},On(s,function(y){return m[y]=1}),s=m),s=J_(a,s)),d=a.length;d--;)if(~A.indexOf(a[d])){h=l[d],s==="all"?(u[d]=s,g=h,f={}):(f=u[d]=u[d]||{},g=s);for(m in g)p=h&&h[m],p&&((!("kill"in p.d)||p.d.kill(m)===!0)&&jA(this,p,"_pt"),delete h[m]),f!=="all"&&(f[m]=1)}return this._initted&&!this._pt&&c&&ga(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return va(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return va(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Ft.killTweensOf(i,s,o)},e})(Ta);li(qt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});On("staggerTo,staggerFrom,staggerFromTo",function(r){qt[r]=function(){var e=new Sn,t=Lu.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Ju=function(e,t,n){return e[t]=n},vp=function(e,t,n){return e[t](n)},Q_=function(e,t,n,i){return e[t](i.fp,n)},ex=function(e,t,n){return e.setAttribute(t,n)},tl=function(e,t){return Vt(e[t])?vp:$A(e[t])&&e.setAttribute?ex:Ju},yp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},tx=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},ju=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Qu=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},nx=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},ix=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?jA(this,t,"_pt"):t.dep||(n=1),t=i;return!n},rx=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},eh=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Un=(function(){function r(t,n,i,s,o,a,A,l,c){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||yp,this.d=A||this,this.set=l||Ju,this.pr=c||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=rx,this.m=n,this.mt=s,this.tween=i},r})();On(Vu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return zu[r]=1});Ai.TweenMax=Ai.TweenLite=qt;Ai.TimelineLite=Ai.TimelineMax=Sn;Ft=new Sn({sortChildren:!1,defaults:Ma,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});jn.stringFilter=qu;var xs=[],VA={},sx=[],qd=0,ox=0,Tu=function(e){return(VA[e]||sx).map(function(t){return t()})},Ea=function(){var e=Date.now(),t=[];e-qd>2&&(Tu("matchMediaInit"),xs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,A,l;for(a in i)o=Xi.matchMedia(i[a]).matches,o&&(A=1),o!==s[a]&&(s[a]=o,l=1);l&&(n.revert(),A&&t.push(n))}),Tu("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),qd=e,Tu("matchMedia"))},Mp=(function(){function r(t,n){this.selector=n&&Du(n),this.data=[],this._r=[],this.isReverted=!1,this.id=ox++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Vt(n)&&(s=i,i=n,n=Vt);var o=this,a=function(){var l=Nt,c=o.selector,u;return l&&l!==o&&l.data.push(o),s&&(o.selector=Du(s)),Nt=o,u=i.apply(o,arguments),Vt(u)&&o._r.push(u),Nt=l,o.selector=c,o.isReverted=!1,u};return o.last=a,n===Vt?a(o,function(A){return o.add(null,A)}):n?o[n]=a:a},e.ignore=function(n){var i=Nt;Nt=null,n(this),Nt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof qt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),A=s.data.length,l;A--;)l=s.data[A],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(c){return a.splice(a.indexOf(c),1)}));for(a.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,u){return u.g-c.g||-1/0}).forEach(function(c){return c.t.revert(n)}),A=s.data.length;A--;)l=s.data[A],l instanceof Sn?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof qt)&&l.revert&&l.revert(n);s._r.forEach(function(c){return c(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=xs.length;o--;)xs[o].id===this.id&&xs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ea):a.removeEventListener("change",Ea)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),ax=(function(){function r(t){this.contexts=[],this.scope=t,Nt&&Nt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Yi(n)||(n={matches:n});var o=new Mp(0,s||this.scope),a=o.conditions={},A,l,c;Nt&&!o.selector&&(o.selector=Nt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(l in n)l==="all"?c=1:(A=Xi.matchMedia(n[l]),A&&(xs.indexOf(o)<0&&xs.push(o),(a[l]=A.matches)&&(c=1),A.addListener?A.addListener(Ea):A.addEventListener("change",Ea),(o._mqs||(o._mqs=[])).push(A)));return c&&i(o,function(u){return o.add(null,u)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),KA={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return pp(i)})},timeline:function(e){return new Sn(e)},getTweensOf:function(e,t){return Ft.getTweensOf(e,t)},getProperty:function(e,t,n,i){rn(e)&&(e=Si(e)[0]);var s=Gr(e||{}).get,o=n?np:tp;return n==="native"&&(n=""),e&&(t?o((Kn[t]&&Kn[t].get||s)(e,t,n,i)):function(a,A,l){return o((Kn[a]&&Kn[a].get||s)(e,a,A,l))})},quickSetter:function(e,t,n){if(e=Si(e),e.length>1){var i=e.map(function(c){return Tn.quickSetter(c,t,n)}),s=i.length;return function(c){for(var u=s;u--;)i[u](c)}}e=e[0]||{};var o=Kn[t],a=Gr(e),A=a.harness&&(a.harness.aliases||{})[t]||t,l=o?function(c){var u=new o;co._pt=0,u.init(e,n?c+n:c,co,0,[e]),u.render(1,u),co._pt&&Qu(1,co)}:a.set(e,A);return o?l:function(c){return l(e,A,n?c+n:c,a,1)}},quickTo:function(e,t,n){var i,s=Tn.to(e,li((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(A,l,c){return s.resetTo(t,A,l,c)};return o.tween=s,o},isTweening:function(e){return Ft.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=_s(e.ease,Ma.ease)),zd(Ma,e||{})},config:function(e){return zd(jn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Kn[a]&&!Ai[a]&&ba(t+" effect requires "+a+" plugin.")}),Mu[t]=function(a,A,l){return n(Si(a),li(A||{},s),l)},o&&(Sn.prototype[t]=function(a,A,l){return this.add(Mu[t](a,Yi(A)?A:(l=A)&&{},this),l)})},registerEase:function(e,t){ht[e]=_s(t)},parseEase:function(e,t){return arguments.length?_s(e,t):ht},getById:function(e){return Ft.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Sn(e),i,s;for(n.smoothChildTiming=Jn(e.smoothChildTiming),Ft.remove(n),n._dp=0,n._time=n._tTime=Ft._time,i=Ft._first;i;)s=i._next,(t||!(!i._dur&&i instanceof qt&&i.vars.onComplete===i._targets[0]))&&qi(n,i,i._start-i._delay),i=s;return qi(Ft,n,0),n},context:function(e,t){return e?new Mp(e,t):Nt},matchMedia:function(e){return new ax(e)},matchMediaRefresh:function(){return xs.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Ea()},addEventListener:function(e,t){var n=VA[e]||(VA[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=VA[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:F_,wrapYoyo:H_,distribute:lp,random:up,snap:cp,normalize:U_,getUnit:gn,clamp:D_,splitColor:mp,toArray:Si,selector:Du,mapRange:fp,pipe:N_,unitize:O_,interpolate:k_,shuffle:Ap},install:Jd,effects:Mu,ticker:$n,updateRoot:Sn.updateRoot,plugins:Kn,globalTimeline:Ft,core:{PropTween:Un,globals:jd,Tween:qt,Timeline:Sn,Animation:Ta,getCache:Gr,_removeLinkedListItem:jA,reverting:function(){return mn},context:function(e){return e&&Nt&&(Nt.data.push(e),e._ctx=Nt),Nt},suppressOverwrites:function(e){return Ou=e}}};On("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return KA[r]=qt[r]});$n.add(Sn.updateRoot);co=KA.to({},{duration:0});var Ax=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},lx=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Ax(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},Eu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var A,l;if(rn(s)&&(A={},On(s,function(c){return A[c]=1}),s=A),t){A={};for(l in s)A[l]=t(s[l]);s=A}lx(a,s)}}}},Tn=KA.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,A;this.tween=n;for(o in t)A=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(A||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=A,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)mn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Eu("roundProps",Bu),Eu("modifiers"),Eu("snap",cp))||KA;qt.version=Sn.version=Tn.version="3.15.1";$d=1;Uu()&&po();var cx=ht.Power0,ux=ht.Power1,hx=ht.Power2,fx=ht.Power3,dx=ht.Power4,px=ht.Linear,mx=ht.Quad,gx=ht.Cubic,_x=ht.Quart,xx=ht.Quint,vx=ht.Strong,yx=ht.Elastic,Mx=ht.Back,bx=ht.SteppedEase,Sx=ht.Bounce,wx=ht.Sine,Tx=ht.Expo,Ex=ht.Circ;var bp,qr,_o,oh,Ts,Rx,Sp,ah,Cx=function(){return typeof window<"u"},pr={},ws=180/Math.PI,xo=Math.PI/180,go=Math.atan2,wp=1e8,Ah=/([A-Z])/g,Px=/(left|right|width|margin|padding|x)/i,Ix=/[\s,\(]\S/,Zi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},nh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Lx=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Dx=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Bx=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Nx=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Dp=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Bp=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Ox=function(e,t,n){return e.style[t]=n},Ux=function(e,t,n){return e.style.setProperty(t,n)},Fx=function(e,t,n){return e._gsap[t]=n},Hx=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},kx=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},zx=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Ht="transform",Qn=Ht+"Origin",Vx=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in pr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Zi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=dr(i,a)}):this.tfm[e]=o.x?o[e]:dr(i,e),e===Qn&&(this.tfm.zOrigin=o.zOrigin);else return Zi.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Ht)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Qn,t,"")),e=Ht}(s||t)&&this.props.push(e,t,s[e])},Np=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Gx=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Ah,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=ah(),(!s||!s.isStart)&&!n[Ht]&&(Np(n),i.zOrigin&&n[Qn]&&(n[Qn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Op=function(e,t){var n={target:e,props:[],revert:Gx,save:Vx};return e._gsap||Tn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Up,ih=function(e,t){var n=qr.createElementNS?qr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):qr.createElement(e);return n&&n.style?n:qr.createElement(e)},ci=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Ah,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,vo(t)||t,1)||""},Tp="O,Moz,ms,Ms,Webkit".split(","),vo=function(e,t,n){var i=t||Ts,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Tp[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Tp[o]:"")+e},rh=function(){Cx()&&window.document&&(bp=window,qr=bp.document,_o=qr.documentElement,Ts=ih("div")||{style:{}},Rx=ih("div"),Ht=vo(Ht),Qn=Ht+"Origin",Ts.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Up=!!vo("perspective"),ah=Tn.core.reverting,oh=1)},Ep=function(e){var t=e.ownerSVGElement,n=ih("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),_o.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),_o.removeChild(n),s},Rp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Fp=function(e){var t,n;try{t=e.getBBox()}catch{t=Ep(e),n=1}return t&&(t.width||t.height)||n||(t=Ep(e)),t&&!t.width&&!t.x&&!t.y?{x:+Rp(e,["x","cx","x1"])||0,y:+Rp(e,["y","cy","y1"])||0,width:0,height:0}:t},Hp=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Fp(e))},Zr=function(e,t){if(t){var n=e.style,i;t in pr&&t!==Qn&&(t=Ht),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Ah,"-$1").toLowerCase())):n.removeAttribute(t)}},Yr=function(e,t,n,i,s,o){var a=new Un(e._pt,t,n,0,1,o?Bp:Dp);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},Cp={deg:1,rad:1,turn:1},Wx={grid:1,flex:1},Kr=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Ts.style,A=Px.test(t),l=e.tagName.toLowerCase()==="svg",c=(l?"client":"offset")+(A?"Width":"Height"),u=100,h=i==="px",f=i==="%",g,m,p,d;if(i===o||!s||Cp[i]||Cp[o])return s;if(o!=="px"&&!h&&(s=r(e,t,n,"px")),d=e.getCTM&&Hp(e),(f||o==="%")&&(pr[t]||~t.indexOf("adius")))return g=d?e.getBBox()[A?"width":"height"]:e[c],Gt(f?s/g*u:s/100*g);if(a[A?"width":"height"]=u+(h?o:i),m=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!l?e:e.parentNode,d&&(m=(e.ownerSVGElement||{}).parentNode),(!m||m===qr||!m.appendChild)&&(m=qr.body),p=m._gsap,p&&f&&p.width&&A&&p.time===$n.time&&!p.uncache)return Gt(s/p.width*u);if(f&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=u+i,g=e[c],y?e.style[t]=y:Zr(e,t)}else(f||o==="%")&&!Wx[ci(m,"display")]&&(a.position=ci(e,"position")),m===e&&(a.position="static"),m.appendChild(Ts),g=Ts[c],m.removeChild(Ts),a.position="absolute";return A&&f&&(p=Gr(m),p.time=$n.time,p.width=m[c]),Gt(h?g*s/u:g&&s?u/g*s:0)},dr=function(e,t,n,i){var s;return oh||rh(),t in Zi&&t!=="transform"&&(t=Zi[t],~t.indexOf(",")&&(t=t.split(",")[0])),pr[t]&&t!=="transform"?(s=Ia(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:il(ci(e,Qn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=nl[t]&&nl[t](e,t,n)||ci(e,t)||Wu(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Kr(e,t,s,n)+n:s},Xx=function(e,t,n,i){if(!n||n==="none"){var s=vo(t,e,1),o=s&&ci(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=ci(e,"borderTopColor"))}var a=new Un(this._pt,e.style,t,0,1,ju),A=0,l=0,c,u,h,f,g,m,p,d,y,M,_,w;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ci(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(m=e.style[t],e.style[t]=i,i=ci(e,t)||i,m?e.style[t]=m:Zr(e,t)),c=[n,i],qu(c),n=c[0],i=c[1],h=n.match(vs)||[],w=i.match(vs)||[],w.length){for(;u=vs.exec(i);)p=u[0],y=i.substring(A,u.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),p!==(m=h[l++]||"")&&(f=parseFloat(m)||0,_=m.substr((f+"").length),p.charAt(1)==="="&&(p=ys(f,p)+_),d=parseFloat(p),M=p.substr((d+"").length),A=vs.lastIndex-M.length,M||(M=M||jn.units[t]||_,A===i.length&&(i+=M,a.e+=M)),_!==M&&(f=Kr(e,t,m,M)||0),a._pt={_next:a._pt,p:y||l===1?y:",",s:f,c:d-f,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=A<i.length?i.substring(A,i.length):""}else a.r=t==="display"&&i==="none"?Bp:Dp;return Hu.test(i)&&(a.e=0),this._pt=a,a},Pp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},qx=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Pp[n]||n,t[1]=Pp[i]||i,t.join(" ")},Yx=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,A,l;if(s==="all"||s===!0)i.cssText="",A=1;else for(s=s.split(","),l=s.length;--l>-1;)a=s[l],pr[a]&&(A=1,a=a==="transformOrigin"?Qn:Ht),Zr(n,a);A&&(Zr(n,Ht),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ia(n,1),o.uncache=1,Np(i)))}},nl={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Un(e._pt,t,n,0,0,Yx);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},Pa=[1,0,0,1,0,0],kp={},zp=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Ip=function(e){var t=ci(e,Ht);return zp(t)?Pa:t.substr(7).match(Fu).map(Gt)},lh=function(e,t){var n=e._gsap||Gr(e),i=e.style,s=Ip(e),o,a,A,l;return n.svg&&e.getAttribute("transform")?(A=e.transform.baseVal.consolidate().matrix,s=[A.a,A.b,A.c,A.d,A.e,A.f],s.join(",")==="1,0,0,1,0,0"?Pa:s):(s===Pa&&!e.offsetParent&&e!==_o&&!n.svg&&(A=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(l=1,a=e.nextElementSibling,_o.appendChild(e)),s=Ip(e),A?i.display=A:Zr(e,"display"),l&&(a?o.insertBefore(e,a):o?o.appendChild(e):_o.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},sh=function(e,t,n,i,s,o){var a=e._gsap,A=s||lh(e,!0),l=a.xOrigin||0,c=a.yOrigin||0,u=a.xOffset||0,h=a.yOffset||0,f=A[0],g=A[1],m=A[2],p=A[3],d=A[4],y=A[5],M=t.split(" "),_=parseFloat(M[0])||0,w=parseFloat(M[1])||0,T,S,R,v;n?A!==Pa&&(S=f*p-g*m)&&(R=_*(p/S)+w*(-m/S)+(m*y-p*d)/S,v=_*(-g/S)+w*(f/S)-(f*y-g*d)/S,_=R,w=v):(T=Fp(e),_=T.x+(~M[0].indexOf("%")?_/100*T.width:_),w=T.y+(~(M[1]||M[0]).indexOf("%")?w/100*T.height:w)),i||i!==!1&&a.smooth?(d=_-l,y=w-c,a.xOffset=u+(d*f+y*m)-d,a.yOffset=h+(d*g+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=_,a.yOrigin=w,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Qn]="0px 0px",o&&(Yr(o,a,"xOrigin",l,_),Yr(o,a,"yOrigin",c,w),Yr(o,a,"xOffset",u,a.xOffset),Yr(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",_+" "+w)},Ia=function(e,t){var n=e._gsap||new Yu(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",A=getComputedStyle(e),l=ci(e,Qn)||"0",c,u,h,f,g,m,p,d,y,M,_,w,T,S,R,v,x,C,L,B,U,H,N,k,F,J,I,re,de,ye,z,Z;return c=u=h=m=p=d=y=M=_=0,f=g=1,n.svg=!!(e.getCTM&&Hp(e)),A.translate&&((A.translate!=="none"||A.scale!=="none"||A.rotate!=="none")&&(i[Ht]=(A.translate!=="none"?"translate3d("+(A.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(A.rotate!=="none"?"rotate("+A.rotate+") ":"")+(A.scale!=="none"?"scale("+A.scale.split(" ").join(",")+") ":"")+(A[Ht]!=="none"?A[Ht]:"")),i.scale=i.rotate=i.translate="none"),S=lh(e,n.svg),n.svg&&(n.uncache?(F=e.getBBox(),l=n.xOrigin-F.x+"px "+(n.yOrigin-F.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),sh(e,k||l,!!k||n.originIsAbsolute,n.smooth!==!1,S)),w=n.xOrigin||0,T=n.yOrigin||0,S!==Pa&&(C=S[0],L=S[1],B=S[2],U=S[3],c=H=S[4],u=N=S[5],S.length===6?(f=Math.sqrt(C*C+L*L),g=Math.sqrt(U*U+B*B),m=C||L?go(L,C)*ws:0,y=B||U?go(B,U)*ws+m:0,y&&(g*=Math.abs(Math.cos(y*xo))),n.svg&&(c-=w-(w*C+T*B),u-=T-(w*L+T*U))):(Z=S[6],ye=S[7],I=S[8],re=S[9],de=S[10],z=S[11],c=S[12],u=S[13],h=S[14],R=go(Z,de),p=R*ws,R&&(v=Math.cos(-R),x=Math.sin(-R),k=H*v+I*x,F=N*v+re*x,J=Z*v+de*x,I=H*-x+I*v,re=N*-x+re*v,de=Z*-x+de*v,z=ye*-x+z*v,H=k,N=F,Z=J),R=go(-B,de),d=R*ws,R&&(v=Math.cos(-R),x=Math.sin(-R),k=C*v-I*x,F=L*v-re*x,J=B*v-de*x,z=U*x+z*v,C=k,L=F,B=J),R=go(L,C),m=R*ws,R&&(v=Math.cos(R),x=Math.sin(R),k=C*v+L*x,F=H*v+N*x,L=L*v-C*x,N=N*v-H*x,C=k,H=F),p&&Math.abs(p)+Math.abs(m)>359.9&&(p=m=0,d=180-d),f=Gt(Math.sqrt(C*C+L*L+B*B)),g=Gt(Math.sqrt(N*N+Z*Z)),R=go(H,N),y=Math.abs(R)>2e-4?R*ws:0,_=z?1/(z<0?-z:z):0),n.svg&&(k=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!zp(ci(e,Ht)),k&&e.setAttribute("transform",k))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(f*=-1,y+=m<=0?180:-180,m+=m<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=c-((n.xPercent=c&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Gt(f),n.scaleY=Gt(g),n.rotation=Gt(m)+a,n.rotationX=Gt(p)+a,n.rotationY=Gt(d)+a,n.skewX=y+a,n.skewY=M+a,n.transformPerspective=_+o,(n.zOrigin=parseFloat(l.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Qn]=il(l)),n.xOffset=n.yOffset=0,n.force3D=jn.force3D,n.renderTransform=n.svg?Kx:Up?Vp:Zx,n.uncache=0,n},il=function(e){return(e=e.split(" "))[0]+" "+e[1]},th=function(e,t,n){var i=gn(t);return Gt(parseFloat(t)+parseFloat(Kr(e,"x",n+"px",i)))+i},Zx=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Vp(e,t)},bs="0deg",Ca="0px",Ss=") ",Vp=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,A=n.z,l=n.rotation,c=n.rotationY,u=n.rotationX,h=n.skewX,f=n.skewY,g=n.scaleX,m=n.scaleY,p=n.transformPerspective,d=n.force3D,y=n.target,M=n.zOrigin,_="",w=d==="auto"&&e&&e!==1||d===!0;if(M&&(u!==bs||c!==bs)){var T=parseFloat(c)*xo,S=Math.sin(T),R=Math.cos(T),v;T=parseFloat(u)*xo,v=Math.cos(T),o=th(y,o,S*v*-M),a=th(y,a,-Math.sin(T)*-M),A=th(y,A,R*v*-M+M)}p!==Ca&&(_+="perspective("+p+Ss),(i||s)&&(_+="translate("+i+"%, "+s+"%) "),(w||o!==Ca||a!==Ca||A!==Ca)&&(_+=A!==Ca||w?"translate3d("+o+", "+a+", "+A+") ":"translate("+o+", "+a+Ss),l!==bs&&(_+="rotate("+l+Ss),c!==bs&&(_+="rotateY("+c+Ss),u!==bs&&(_+="rotateX("+u+Ss),(h!==bs||f!==bs)&&(_+="skew("+h+", "+f+Ss),(g!==1||m!==1)&&(_+="scale("+g+", "+m+Ss),y.style[Ht]=_||"translate(0, 0)"},Kx=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,A=n.rotation,l=n.skewX,c=n.skewY,u=n.scaleX,h=n.scaleY,f=n.target,g=n.xOrigin,m=n.yOrigin,p=n.xOffset,d=n.yOffset,y=n.forceCSS,M=parseFloat(o),_=parseFloat(a),w,T,S,R,v;A=parseFloat(A),l=parseFloat(l),c=parseFloat(c),c&&(c=parseFloat(c),l+=c,A+=c),A||l?(A*=xo,l*=xo,w=Math.cos(A)*u,T=Math.sin(A)*u,S=Math.sin(A-l)*-h,R=Math.cos(A-l)*h,l&&(c*=xo,v=Math.tan(l-c),v=Math.sqrt(1+v*v),S*=v,R*=v,c&&(v=Math.tan(c),v=Math.sqrt(1+v*v),w*=v,T*=v)),w=Gt(w),T=Gt(T),S=Gt(S),R=Gt(R)):(w=u,R=h,T=S=0),(M&&!~(o+"").indexOf("px")||_&&!~(a+"").indexOf("px"))&&(M=Kr(f,"x",o,"px"),_=Kr(f,"y",a,"px")),(g||m||p||d)&&(M=Gt(M+g-(g*w+m*S)+p),_=Gt(_+m-(g*T+m*R)+d)),(i||s)&&(v=f.getBBox(),M=Gt(M+i/100*v.width),_=Gt(_+s/100*v.height)),v="matrix("+w+","+T+","+S+","+R+","+M+","+_+")",f.setAttribute("transform",v),y&&(f.style[Ht]=v)},$x=function(e,t,n,i,s){var o=360,a=rn(s),A=parseFloat(s)*(a&&~s.indexOf("rad")?ws:1),l=A-i,c=i+l+"deg",u,h;return a&&(u=s.split("_")[1],u==="short"&&(l%=o,l!==l%(o/2)&&(l+=l<0?o:-o)),u==="cw"&&l<0?l=(l+o*wp)%o-~~(l/o)*o:u==="ccw"&&l>0&&(l=(l-o*wp)%o-~~(l/o)*o)),e._pt=h=new Un(e._pt,t,n,i,l,Lx),h.e=c,h.u="deg",e._props.push(n),h},Lp=function(e,t){for(var n in t)e[n]=t[n];return e},Jx=function(e,t,n){var i=Lp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,A,l,c,u,h,f,g;i.svg?(l=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ht]=t,a=Ia(n,1),Zr(n,Ht),n.setAttribute("transform",l)):(l=getComputedStyle(n)[Ht],o[Ht]=t,a=Ia(n,1),o[Ht]=l);for(A in pr)l=i[A],c=a[A],l!==c&&s.indexOf(A)<0&&(f=gn(l),g=gn(c),u=f!==g?Kr(n,A,l,g):parseFloat(l),h=parseFloat(c),e._pt=new Un(e._pt,a,A,u,h-u,nh),e._pt.u=g||0,e._props.push(A));Lp(a,i)};On("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});nl[e>1?"border"+r:r]=function(a,A,l,c,u){var h,f;if(arguments.length<4)return h=o.map(function(g){return dr(a,g,l)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(c+"").split(" "),f={},o.forEach(function(g,m){return f[g]=h[m]=h[m]||h[(m-1)/2|0]}),a.init(A,f,u)}});var ch={name:"css",register:rh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,A=n.vars.startAt,l,c,u,h,f,g,m,p,d,y,M,_,w,T,S,R,v;oh||rh(),this.styles=this.styles||Op(e),R=this.styles.props,this.tween=n;for(m in t)if(m!=="autoRound"&&(c=t[m],!(Kn[m]&&Ku(m,t,n,i,e,s)))){if(f=typeof c,g=nl[m],f==="function"&&(c=c.call(n,i,e,s),f=typeof c),f==="string"&&~c.indexOf("random(")&&(c=mo(c)),g)g(this,e,m,c,n)&&(S=1);else if(m.substr(0,2)==="--")l=(getComputedStyle(e).getPropertyValue(m)+"").trim(),c+="",hr.lastIndex=0,hr.test(l)||(p=gn(l),d=gn(c),d?p!==d&&(l=Kr(e,m,l,d)+d):p&&(c+=p)),this.add(a,"setProperty",l,c,i,s,0,0,m),o.push(m),R.push(m,0,a[m]);else if(f!=="undefined"){if(A&&m in A?(l=typeof A[m]=="function"?A[m].call(n,i,e,s):A[m],rn(l)&&~l.indexOf("random(")&&(l=mo(l)),gn(l+"")||l==="auto"||(l+=jn.units[m]||gn(dr(e,m))||""),(l+"").charAt(1)==="="&&(l=dr(e,m))):l=dr(e,m),h=parseFloat(l),y=f==="string"&&c.charAt(1)==="="&&c.substr(0,2),y&&(c=c.substr(2)),u=parseFloat(c),m in Zi&&(m==="autoAlpha"&&(h===1&&dr(e,"visibility")==="hidden"&&u&&(h=0),R.push("visibility",0,a.visibility),Yr(this,a,"visibility",h?"inherit":"hidden",u?"inherit":"hidden",!u)),m!=="scale"&&m!=="transform"&&(m=Zi[m],~m.indexOf(",")&&(m=m.split(",")[0]))),M=m in pr,M){if(this.styles.save(m),v=c,f==="string"&&c.substring(0,6)==="var(--"){if(c=ci(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var x=e.style.perspective;e.style.perspective=c,c=ci(e,"perspective"),x?e.style.perspective=x:Zr(e,"perspective")}u=parseFloat(c)}if(_||(w=e._gsap,w.renderTransform&&!t.parseTransform||Ia(e,t.parseTransform),T=t.smoothOrigin!==!1&&w.smooth,_=this._pt=new Un(this._pt,a,Ht,0,1,w.renderTransform,w,0,-1),_.dep=1),m==="scale")this._pt=new Un(this._pt,w,"scaleY",w.scaleY,(y?ys(w.scaleY,y+u):u)-w.scaleY||0,nh),this._pt.u=0,o.push("scaleY",m),m+="X";else if(m==="transformOrigin"){R.push(Qn,0,a[Qn]),c=qx(c),w.svg?sh(e,c,0,T,0,this):(d=parseFloat(c.split(" ")[2])||0,d!==w.zOrigin&&Yr(this,w,"zOrigin",w.zOrigin,d),Yr(this,a,m,il(l),il(c)));continue}else if(m==="svgOrigin"){sh(e,c,1,T,0,this);continue}else if(m in kp){$x(this,w,m,h,y?ys(h,y+c):c);continue}else if(m==="smoothOrigin"){Yr(this,w,"smooth",w.smooth,c);continue}else if(m==="force3D"){w[m]=c;continue}else if(m==="transform"){Jx(this,c,e);continue}}else m in a||(m=vo(m)||m);if(M||(u||u===0)&&(h||h===0)&&!Ix.test(c)&&m in a)p=(l+"").substr((h+"").length),u||(u=0),d=gn(c)||(m in jn.units?jn.units[m]:p),p!==d&&(h=Kr(e,m,l,d)),this._pt=new Un(this._pt,M?w:a,m,h,(y?ys(h,y+u):u)-h,!M&&(d==="px"||m==="zIndex")&&t.autoRound!==!1?Nx:nh),this._pt.u=d||0,M&&v!==c?(this._pt.b=l,this._pt.e=v,this._pt.r=Bx):p!==d&&d!=="%"&&(this._pt.b=l,this._pt.r=Dx);else if(m in a)Xx.call(this,e,m,l,y?y+c:c);else if(m in e)this.add(e,m,l||e[m],y?y+c:c,i,s);else if(m!=="parseTransform"){JA(m,c);continue}M||(m in a?R.push(m,0,a[m]):typeof e[m]=="function"?R.push(m,2,e[m]()):R.push(m,1,l||e[m])),o.push(m)}}S&&eh(this)},render:function(e,t){if(t.tween._time||!ah())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:dr,aliases:Zi,getSetter:function(e,t,n){var i=Zi[t];return i&&i.indexOf(",")<0&&(t=i),t in pr&&t!==Qn&&(e._gsap.x||dr(e,"x"))?n&&Sp===n?t==="scale"?Hx:Fx:(Sp=n||{})&&(t==="scale"?kx:zx):e.style&&!$A(e.style[t])?Ox:~t.indexOf("-")?Ux:tl(e,t)},core:{_removeProperty:Zr,_getMatrix:lh}};Tn.utils.checkPrefix=vo;Tn.core.getStyleSaver=Op;(function(r,e,t,n){var i=On(r+","+e+","+t,function(s){pr[s]=1});On(e,function(s){jn.units[s]="deg",kp[s]=1}),Zi[i[13]]=r+","+e,On(n,function(s){var o=s.split(":");Zi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");On("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){jn.units[r]="px"});Tn.registerPlugin(ch);var Re=Tn.registerPlugin(ch)||Tn,ET=Re.core.Tween;async function Gp(r,e,t){if(!r)throw new Error("The inquiry form is not configured.");let n=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:r,subject:"New Project Inquiry | Evloid",from_name:"Evloid",...e,replyto:e.email,botcheck:t})}),i=await n.json();if(!n.ok||!i||typeof i!="object"||!("success"in i)||i.success!==!0)throw new Error("Inquiry submission failed.")}function Wp(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function jx(r,e,t){return e&&Wp(r.prototype,e),t&&Wp(r,t),r}var _n,ol,Qx,ei,$r,Jr,Mo,qp,Es,bo,Yp,mr,Ni,Zp,Kp=function(){return _n||typeof window<"u"&&(_n=window.gsap)&&_n.registerPlugin&&_n},$p=1,yo=[],tt=[],Oi=[],Da=Date.now,uh=function(e,t){return t},ev=function(){var e=bo.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,tt),i.push.apply(i,Oi),tt=n,Oi=i,uh=function(o,a){return t[o](a)}},_r=function(e,t){return~Oi.indexOf(e)&&Oi[Oi.indexOf(e)+1][t]},Ba=function(e){return!!~Yp.indexOf(e)},Hn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Fn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},rl="scrollLeft",sl="scrollTop",hh=function(){return mr&&mr.isPressed||tt.cache++},al=function(e,t){var n=function i(s){if(s||s===0){$p&&ei.history.scrollRestoration!=="manual"&&(ei.history.scrollRestoration="manual");var o=mr&&mr.isPressed;s=i.v=Math.round(s)||(mr&&mr.iOS?1:0),e(s),i.cacheID=tt.cache,o&&uh("ss",s)}else(t||tt.cache!==i.cacheID||uh("ref"))&&(i.cacheID=tt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},En={s:rl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:al(function(r){return arguments.length?ei.scrollTo(r,Kt.sc()):ei.pageXOffset||$r[rl]||Jr[rl]||Mo[rl]||0})},Kt={s:sl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:En,sc:al(function(r){return arguments.length?ei.scrollTo(En.sc(),r):ei.pageYOffset||$r[sl]||Jr[sl]||Mo[sl]||0})},kn=function(e,t){return(t&&t._ctx&&t._ctx.selector||_n.utils.toArray)(e)[0]||(typeof e=="string"&&_n.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},tv=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},gr=function(e,t){var n=t.s,i=t.sc;Ba(e)&&(e=$r.scrollingElement||Jr);var s=tt.indexOf(e),o=i===Kt.sc?1:2;!~s&&(s=tt.push(e)-1),tt[s+o]||Hn(e,"scroll",hh);var a=tt[s+o],A=a||(tt[s+o]=al(_r(e,n),!0)||(Ba(e)?i:al(function(l){return arguments.length?e[n]=l:e[n]})));return A.target=e,a||(A.smooth=_n.getProperty(e,"scrollBehavior")==="smooth"),A},Al=function(e,t,n){var i=e,s=e,o=Da(),a=o,A=t||50,l=Math.max(500,A*3),c=function(g,m){var p=Da();m||p-o>A?(s=i,i=g,a=o,o=p):n?i+=g:i=s+(g-s)/(p-a)*(o-a)},u=function(){s=i=n?0:i,a=o=0},h=function(g){var m=a,p=s,d=Da();return(g||g===0)&&g!==i&&c(g),o===a||d-a>l?0:(i+(n?p:-p))/((n?d:o)-m)*1e3};return{update:c,reset:u,getVelocity:h}},La=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Xp=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Jp=function(){bo=_n.core.globals().ScrollTrigger,bo&&bo.core&&ev()},jp=function(e){return _n=e||Kp(),!ol&&_n&&typeof document<"u"&&document.body&&(ei=window,$r=document,Jr=$r.documentElement,Mo=$r.body,Yp=[ei,$r,Jr,Mo],Qx=_n.utils.clamp,Zp=_n.core.context||function(){},Es="onpointerenter"in Mo?"pointer":"mouse",qp=Wt.isTouch=ei.matchMedia&&ei.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ei||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ni=Wt.eventTypes=("ontouchstart"in Jr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Jr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return $p=0},500),ol=1),bo||Jp(),ol};En.op=Kt;tt.cache=0;var Wt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){ol||jp(_n)||console.warn("Please gsap.registerPlugin(Observer)"),bo||Jp();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,A=n.lineHeight,l=n.debounce,c=n.preventDefault,u=n.onStop,h=n.onStopDelay,f=n.ignore,g=n.wheelSpeed,m=n.event,p=n.onDragStart,d=n.onDragEnd,y=n.onDrag,M=n.onPress,_=n.onRelease,w=n.onRight,T=n.onLeft,S=n.onUp,R=n.onDown,v=n.onChangeX,x=n.onChangeY,C=n.onChange,L=n.onToggleX,B=n.onToggleY,U=n.onHover,H=n.onHoverEnd,N=n.onMove,k=n.ignoreCheck,F=n.isNormalizer,J=n.onGestureStart,I=n.onGestureEnd,re=n.onWheel,de=n.onEnable,ye=n.onDisable,z=n.onClick,Z=n.scrollSpeed,Q=n.capture,ie=n.allowClicks,pe=n.lockAxis,Ie=n.onLockAxis;this.target=a=kn(a)||Jr,this.vars=n,f&&(f=_n.utils.toArray(f)),i=i||1e-9,s=s||0,g=g||1,Z=Z||1,o=o||"wheel,touch,pointer",l=l!==!1,A||(A=parseFloat(ei.getComputedStyle(Mo).lineHeight)||22);var Me,Le,He,se,D,qe,Pe,q=this,Se=0,it=0,me=n.passive||!c&&n.passive!==!1,P=gr(a,En),b=gr(a,Kt),W=P(),$=b(),ee=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ni[0]==="pointerdown",te=Ba(a),Ae=a.ownerDocument||$r,le=[0,0,0],ue=[0,0,0],Ve=0,ae=function(){return Ve=Da()},ce=function(De,et){return(q.event=De)&&f&&tv(De.target,f)||et&&ee&&De.pointerType!=="touch"||k&&k(De,et)},Fe=function(){q._vx.reset(),q._vy.reset(),Le.pause(),u&&u(q)},Ue=function(){var De=q.deltaX=Xp(le),et=q.deltaY=Xp(ue),_e=Math.abs(De)>=i,Ke=Math.abs(et)>=i;C&&(_e||Ke)&&C(q,De,et,le,ue),_e&&(w&&q.deltaX>0&&w(q),T&&q.deltaX<0&&T(q),v&&v(q),L&&q.deltaX<0!=Se<0&&L(q),Se=q.deltaX,le[0]=le[1]=le[2]=0),Ke&&(R&&q.deltaY>0&&R(q),S&&q.deltaY<0&&S(q),x&&x(q),B&&q.deltaY<0!=it<0&&B(q),it=q.deltaY,ue[0]=ue[1]=ue[2]=0),(se||He)&&(N&&N(q),He&&(p&&He===1&&p(q),y&&y(q),He=0),se=!1),qe&&!(qe=!1)&&Ie&&Ie(q),D&&(re(q),D=!1),Me=0},we=function(De,et,_e){le[_e]+=De,ue[_e]+=et,q._vx.update(De),q._vy.update(et),l?Me||(Me=requestAnimationFrame(Ue)):Ue()},Qe=function(De,et){pe&&!Pe&&(q.axis=Pe=Math.abs(De)>Math.abs(et)?"x":"y",qe=!0),Pe!=="y"&&(le[2]+=De,q._vx.update(De,!0)),Pe!=="x"&&(ue[2]+=et,q._vy.update(et,!0)),l?Me||(Me=requestAnimationFrame(Ue)):Ue()},Ge=function(De){if(!ce(De,1)){De=La(De,c);var et=De.clientX,_e=De.clientY,Ke=et-q.x,Be=_e-q.y,Ye=q.isDragging;q.x=et,q.y=_e,(Ye||(Ke||Be)&&(Math.abs(q.startX-et)>=s||Math.abs(q.startY-_e)>=s))&&(He||(He=Ye?2:1),Ye||(q.isDragging=!0),Qe(Ke,Be))}},ft=q.onPress=function(be){ce(be,1)||be&&be.button||(q.axis=Pe=null,Le.pause(),q.isPressed=!0,be=La(be),Se=it=0,q.startX=q.x=be.clientX,q.startY=q.y=be.clientY,q._vx.reset(),q._vy.reset(),Hn(F?a:Ae,Ni[1],Ge,me,!0),q.deltaX=q.deltaY=0,M&&M(q))},O=q.onRelease=function(be){if(!ce(be,1)){Fn(F?a:Ae,Ni[1],Ge,!0);var De=!isNaN(q.y-q.startY),et=q.isDragging,_e=et&&(Math.abs(q.x-q.startX)>3||Math.abs(q.y-q.startY)>3),Ke=La(be);!_e&&De&&(q._vx.reset(),q._vy.reset(),c&&ie&&_n.delayedCall(.08,function(){if(Da()-Ve>300&&!be.defaultPrevented){if(be.target.click)be.target.click();else if(Ae.createEvent){var Be=Ae.createEvent("MouseEvents");Be.initMouseEvent("click",!0,!0,ei,1,Ke.screenX,Ke.screenY,Ke.clientX,Ke.clientY,!1,!1,!1,!1,0,null),be.target.dispatchEvent(Be)}}})),q.isDragging=q.isGesturing=q.isPressed=!1,u&&et&&!F&&Le.restart(!0),He&&Ue(),d&&et&&d(q),_&&_(q,_e)}},fe=function(De){return De.touches&&De.touches.length>1&&(q.isGesturing=!0)&&J(De,q.isDragging)},j=function(){return(q.isGesturing=!1)||I(q)},ne=function(De){if(!ce(De)){var et=P(),_e=b();we((et-W)*Z,(_e-$)*Z,1),W=et,$=_e,u&&Le.restart(!0)}},he=function(De){if(!ce(De)){De=La(De,c),re&&(D=!0);var et=(De.deltaMode===1?A:De.deltaMode===2?ei.innerHeight:1)*g;we(De.deltaX*et,De.deltaY*et,0),u&&!F&&Le.restart(!0)}},ge=function(De){if(!ce(De)){var et=De.clientX,_e=De.clientY,Ke=et-q.x,Be=_e-q.y;q.x=et,q.y=_e,se=!0,u&&Le.restart(!0),(Ke||Be)&&Qe(Ke,Be)}},We=function(De){q.event=De,U(q)},dt=function(De){q.event=De,H(q)},kt=function(De){return ce(De)||La(De,c)&&z(q)};Le=q._dc=_n.delayedCall(h||.25,Fe).pause(),q.deltaX=q.deltaY=0,q._vx=Al(0,50,!0),q._vy=Al(0,50,!0),q.scrollX=P,q.scrollY=b,q.isDragging=q.isGesturing=q.isPressed=!1,Zp(this),q.enable=function(be){return q.isEnabled||(Hn(te?Ae:a,"scroll",hh),o.indexOf("scroll")>=0&&Hn(te?Ae:a,"scroll",ne,me,Q),o.indexOf("wheel")>=0&&Hn(a,"wheel",he,me,Q),(o.indexOf("touch")>=0&&qp||o.indexOf("pointer")>=0)&&(Hn(a,Ni[0],ft,me,Q),Hn(Ae,Ni[2],O),Hn(Ae,Ni[3],O),ie&&Hn(a,"click",ae,!0,!0),z&&Hn(a,"click",kt),J&&Hn(Ae,"gesturestart",fe),I&&Hn(Ae,"gestureend",j),U&&Hn(a,Es+"enter",We),H&&Hn(a,Es+"leave",dt),N&&Hn(a,Es+"move",ge)),q.isEnabled=!0,q.isDragging=q.isGesturing=q.isPressed=se=He=!1,q._vx.reset(),q._vy.reset(),W=P(),$=b(),be&&be.type&&ft(be),de&&de(q)),q},q.disable=function(){q.isEnabled&&(yo.filter(function(be){return be!==q&&Ba(be.target)}).length||Fn(te?Ae:a,"scroll",hh),q.isPressed&&(q._vx.reset(),q._vy.reset(),Fn(F?a:Ae,Ni[1],Ge,!0)),Fn(te?Ae:a,"scroll",ne,Q),Fn(a,"wheel",he,Q),Fn(a,Ni[0],ft,Q),Fn(Ae,Ni[2],O),Fn(Ae,Ni[3],O),Fn(a,"click",ae,!0),Fn(a,"click",kt),Fn(Ae,"gesturestart",fe),Fn(Ae,"gestureend",j),Fn(a,Es+"enter",We),Fn(a,Es+"leave",dt),Fn(a,Es+"move",ge),q.isEnabled=q.isPressed=q.isDragging=!1,ye&&ye(q))},q.kill=q.revert=function(){q.disable();var be=yo.indexOf(q);be>=0&&yo.splice(be,1),mr===q&&(mr=0)},yo.push(q),F&&Ba(a)&&(mr=q),q.enable(m)},jx(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Wt.version="3.15.1";Wt.create=function(r){return new Wt(r)};Wt.register=jp;Wt.getAll=function(){return yo.slice()};Wt.getById=function(r){return yo.filter(function(e){return e.vars.id===r})[0]};Kp()&&_n.registerPlugin(Wt);var Ce,Eo,st,yt,fi,vt,Th,Sl,Ya,za,Oa,ll,Rn,El,xh,Vn,Qp,em,Ro,mm,fh,gm,zn,vh,_m,xm,jr,yh,Eh,Co,Rh,Qr,Mh,dh,cl=1,Cn=Date.now,ph=Cn(),Ei=0,Ua=0,tm=function(e,t,n){var i=hi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},nm=function(e,t){return t&&(!hi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},nv=function r(){return Ua&&requestAnimationFrame(r)},im=function(){return El=1},rm=function(){return El=0},Ki=function(e){return e},Fa=function(e){return Math.round(e*1e5)/1e5||0},vm=function(){return typeof window<"u"},ym=function(){return Ce||vm()&&(Ce=window.gsap)&&Ce.registerPlugin&&Ce},Ds=function(e){return!!~Th.indexOf(e)},Mm=function(e){return(e==="Height"?Rh:st["inner"+e])||fi["client"+e]||vt["client"+e]},bm=function(e){return _r(e,"getBoundingClientRect")||(Ds(e)?function(){return bl.width=st.innerWidth,bl.height=Rh,bl}:function(){return xr(e)})},iv=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=_r(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?Mm(s):e["client"+s])||0}},rv=function(e,t){return!t||~Oi.indexOf(e)?bm(e):function(){return bl}},$i=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=_r(e,n))?o()-bm(e)()[s]:Ds(e)?(fi[n]||vt[n])-Mm(i):e[n]-e["offset"+i])},ul=function(e,t){for(var n=0;n<Ro.length;n+=3)(!t||~t.indexOf(Ro[n+1]))&&e(Ro[n],Ro[n+1],Ro[n+2])},hi=function(e){return typeof e=="string"},Pn=function(e){return typeof e=="function"},Ha=function(e){return typeof e=="number"},Rs=function(e){return typeof e=="object"},Na=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},So=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},wo=Math.abs,Sm="left",wm="top",Ch="right",Ph="bottom",Ps="width",Is="height",Va="Right",Ga="Left",Wa="Top",Xa="Bottom",$t="padding",wi="margin",Io="Width",Ih="Height",sn="px",Ti=function(e){return st.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},sv=function(e){var t=Ti(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},sm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},xr=function(e,t){var n=t&&Ti(e)[xh]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ce.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},wl=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Tm=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},ov=function(e){return function(t){return Ce.utils.snap(Tm(e),t)}},Lh=function(e){var t=Ce.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},av=function(e){return function(t,n){return Lh(Tm(e))(t,n.direction)}},hl=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},un=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},cn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},fl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},om={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},dl={toggleActions:"play",anticipatePin:0},Tl={top:0,left:0,center:.5,bottom:1,right:1},xl=function(e,t){if(hi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Tl?Tl[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},pl=function(e,t,n,i,s,o,a,A){var l=s.startColor,c=s.endColor,u=s.fontSize,h=s.indent,f=s.fontWeight,g=yt.createElement("div"),m=Ds(n)||_r(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,d=m?vt:n.tagName==="IFRAME"?n.contentDocument.body:n,y=e.indexOf("start")!==-1,M=y?l:c,_="border-color:"+M+";font-size:"+u+";color:"+M+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return _+="position:"+((p||A)&&m?"fixed;":"absolute;"),(p||A||!m)&&(_+=(i===Kt?Ch:Ph)+":"+(o+parseFloat(h))+"px;"),a&&(_+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=y,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=_,g.innerText=t||t===0?e+"-"+t:e,d.children[0]?d.insertBefore(g,d.children[0]):d.appendChild(g),g._offset=g["offset"+i.op.d2],vl(g,0,i,y),g},vl=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Io]=1,s["border"+a+Io]=0,s[n.p]=t+"px",Ce.set(e,s)},rt=[],bh={},Za,am=function(){return Cn()-Ei>34&&(Za||(Za=requestAnimationFrame(vr)))},To=function(){(!zn||!zn.isPressed||zn.startX>vt.clientWidth)&&(tt.cache++,zn?Za||(Za=requestAnimationFrame(vr)):vr(),Ei||Ns("scrollStart"),Ei=Cn())},mh=function(){xm=st.innerWidth,_m=st.innerHeight},ka=function(e){tt.cache++,(e===!0||!Rn&&!gm&&!yt.fullscreenElement&&!yt.webkitFullscreenElement&&(!vh||xm!==st.innerWidth||Math.abs(st.innerHeight-_m)>st.innerHeight*.25))&&Sl.restart(!0)},Bs={},Av=[],Em=function r(){return cn(Ze,"scrollEnd",r)||Cs(!0)},Ns=function(e){return Bs[e]&&Bs[e].map(function(t){return t()})||Av},ui=[],Rm=function(e){for(var t=0;t<ui.length;t+=5)(!e||ui[t+4]&&ui[t+4].query===e)&&(ui[t].style.cssText=ui[t+1],ui[t].getBBox&&ui[t].setAttribute("transform",ui[t+2]||""),ui[t+3].uncache=1)},Cm=function(){tt.cache++,tt.forEach(function(e){return Pn(e)&&(e.rec=e())})},Dh=function(e,t){var n;for(Vn=0;Vn<rt.length;Vn++)n=rt[Vn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Qr=!0,t&&Rm(t),t||Ns("revert")},Pm=function(e,t){tt.cache++,(t||!Gn)&&tt.forEach(function(n){return Pn(n)&&n.cacheID++&&(n.rec=0)}),hi(e)&&(Eh=e,st.history.scrollRestoration!==e&&(st.history.scrollRestoration=e))},Gn,Ls=0,Am,lv=function(){if(Am!==Ls){var e=Am=Ls;requestAnimationFrame(function(){return e===Ls&&Cs(!0)})}},Im=function(){vt.appendChild(Co),Rh=!zn&&Co.offsetHeight||st.innerHeight,vt.removeChild(Co)},lm=function(e){return Ya(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Cs=function(e,t){if(fi=yt.documentElement,vt=yt.body,Th=[st,yt,fi,vt],Ei&&!e&&!Qr){un(Ze,"scrollEnd",Em);return}Im(),Gn=Ze.isRefreshing=!0,Qr||Cm();var n=Ns("refreshInit");mm&&Ze.sort(),t||Dh(),tt.forEach(function(i){Pn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),rt.slice(0).forEach(function(i){return i.refresh()}),Qr=!1,rt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Mh=1,lm(!0),rt.forEach(function(i){var s=$i(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),lm(!1),Mh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),tt.forEach(function(i){Pn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Pm(Eh,1),Sl.pause(),Ls++,Gn=2,vr(2),rt.forEach(function(i){return Pn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Gn=Ze.isRefreshing=!1,Ns("refresh")},Sh=0,yl=1,qa,vr=function(e){if(e===2||!Gn&&!Qr){Ze.isUpdating=!0,qa&&qa.update(0);var t=rt.length,n=Cn(),i=n-ph>=50,s=t&&rt[0].scroll();if(yl=Sh>s?-1:1,Gn||(Sh=s),i&&(Ei&&!El&&n-Ei>200&&(Ei=0,Ns("scrollEnd")),Oa=ph,ph=n),yl<0){for(Vn=t;Vn-- >0;)rt[Vn]&&rt[Vn].update(0,i);yl=1}else for(Vn=0;Vn<t;Vn++)rt[Vn]&&rt[Vn].update(0,i);Ze.isUpdating=!1}Za=0},wh=[Sm,wm,Ph,Ch,wi+Xa,wi+Va,wi+Wa,wi+Ga,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Ml=wh.concat([Ps,Is,"boxSizing","max"+Io,"max"+Ih,"position",wi,$t,$t+Wa,$t+Va,$t+Xa,$t+Ga]),cv=function(e,t,n){Po(n);var i=e._gsap;if(i.spacerIsNative)Po(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},gh=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=wh.length,o=t.style,a=e.style,A;s--;)A=wh[s],o[A]=n[A];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Ph]=a[Ch]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Ps]=wl(e,En)+sn,o[Is]=wl(e,Kt)+sn,o[$t]=a[wi]=a[wm]=a[Sm]="0",Po(i),a[Ps]=a["max"+Io]=n[Ps],a[Is]=a["max"+Ih]=n[Is],a[$t]=n[$t],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},uv=/([A-Z])/g,Po=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||Ce.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(uv,"-$1").toLowerCase())}},ml=function(e){for(var t=Ml.length,n=e.style,i=[],s=0;s<t;s++)i.push(Ml[s],n[Ml[s]]);return i.t=e,i},hv=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},bl={left:0,top:0},cm=function(e,t,n,i,s,o,a,A,l,c,u,h,f,g){Pn(e)&&(e=e(A)),hi(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?xl("0"+e.substr(3),n):0));var m=f?f.time():0,p,d,y;if(f&&f.seek(0),isNaN(e)||(e=+e),Ha(e))f&&(e=Ce.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,e)),a&&vl(a,n,i,!0);else{Pn(t)&&(t=t(A));var M=(e||"0").split(" "),_,w,T,S;y=kn(t,A)||vt,_=xr(y)||{},(!_||!_.left&&!_.top)&&Ti(y).display==="none"&&(S=y.style.display,y.style.display="block",_=xr(y),S?y.style.display=S:y.style.removeProperty("display")),w=xl(M[0],_[i.d]),T=xl(M[1]||"0",n),e=_[i.p]-l[i.p]-c+w+s-T,a&&vl(a,T,i,n-T<20||a._isStart&&T>20),n-=n-T}if(g&&(A[g]=e||-.001,e<0&&(e=0)),o){var R=e+n,v=o._isStart;p="scroll"+i.d2,vl(o,R,i,v&&R>20||!v&&(u?Math.max(vt[p],fi[p]):o.parentNode[p])<=R+1),u&&(l=xr(a),u&&(o.style[i.op.p]=l[i.op.p]-i.op.m-o._offset+sn))}return f&&y&&(p=xr(y),f.seek(h),d=xr(y),f._caScrollDist=p[i.p]-d[i.p],e=e/f._caScrollDist*h),f&&f.seek(m),f?e:Math.round(e)},fv=/(webkit|moz|length|cssText|inset)/i,um=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===vt){e._stOrig=s.cssText,a=Ti(e);for(o in a)!+o&&!fv.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;Ce.core.getCache(e).uncache=1,t.appendChild(e)}},Lm=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},gl=function(e,t,n){var i={};i[t.p]="+="+n,Ce.set(e,i)},hm=function(e,t){var n=gr(e,t),i="_scroll"+t.p2,s=function o(a,A,l,c,u){var h=o.tween,f=A.onComplete,g={};l=l||n();var m=Lm(n,l,function(){h.kill(),o.tween=0});return u=c&&u||0,c=c||a-l,h&&h.kill(),A[i]=a,A.inherit=!1,A.modifiers=g,g[i]=function(){return m(l+c*h.ratio+u*h.ratio*h.ratio)},A.onUpdate=function(){tt.cache++,o.tween&&vr()},A.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=Ce.to(e,A),h};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},un(e,"wheel",n.wheelHandler),Ze.isTouch&&un(e,"touchmove",n.wheelHandler),s},Ze=(function(){function r(t,n){Eo||r.register(Ce)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),yh(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ua){this.update=this.refresh=this.kill=Ki;return}n=sm(hi(n)||Ha(n)||n.nodeType?{trigger:n}:n,dl);var s=n,o=s.onUpdate,a=s.toggleClass,A=s.id,l=s.onToggle,c=s.onRefresh,u=s.scrub,h=s.trigger,f=s.pin,g=s.pinSpacing,m=s.invalidateOnRefresh,p=s.anticipatePin,d=s.onScrubComplete,y=s.onSnapComplete,M=s.once,_=s.snap,w=s.pinReparent,T=s.pinSpacer,S=s.containerAnimation,R=s.fastScrollEnd,v=s.preventOverlaps,x=n.horizontal||n.containerAnimation&&n.horizontal!==!1?En:Kt,C=!u&&u!==0,L=kn(n.scroller||st),B=Ce.core.getCache(L),U=Ds(L),H=("pinType"in n?n.pinType:_r(L,"pinType")||U&&"fixed")==="fixed",N=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],k=C&&n.toggleActions.split(" "),F="markers"in n?n.markers:dl.markers,J=U?0:parseFloat(Ti(L)["border"+x.p2+Io])||0,I=this,re=n.onRefreshInit&&function(){return n.onRefreshInit(I)},de=iv(L,U,x),ye=rv(L,U),z=0,Z=0,Q=0,ie=gr(L,x),pe,Ie,Me,Le,He,se,D,qe,Pe,q,Se,it,me,P,b,W,$,ee,te,Ae,le,ue,Ve,ae,ce,Fe,Ue,we,Qe,Ge,ft,O,fe,j,ne,he,ge,We,dt;if(I._startClamp=I._endClamp=!1,I._dir=x,p*=45,I.scroller=L,I.scroll=S?S.time.bind(S):ie,Le=ie(),Qr&&ie.rec==null&&(ie.rec=Le),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(mm=1,n.refreshPriority===-9999&&(qa=I)),B.tweenScroll=B.tweenScroll||{top:hm(L,Kt),left:hm(L,En)},I.tweenTo=pe=B.tweenScroll[x.p],I.scrubDuration=function(_e){fe=Ha(_e)&&_e,fe?O?O.duration(_e):O=Ce.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:fe,paused:!0,onComplete:function(){return d&&d(I)}}):(O&&O.progress(1).kill(),O=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(u),Ge=0,A||(A=i.vars.id)),_&&((!Rs(_)||_.push)&&(_={snapTo:_}),"scrollBehavior"in vt.style&&Ce.set(U?[vt,fi]:L,{scrollBehavior:"auto"}),tt.forEach(function(_e){return Pn(_e)&&_e.target===(U?yt.scrollingElement||fi:L)&&(_e.smooth=!1)}),Me=Pn(_.snapTo)?_.snapTo:_.snapTo==="labels"?ov(i):_.snapTo==="labelsDirectional"?av(i):_.directional!==!1?function(_e,Ke){return Lh(_.snapTo)(_e,Cn()-Z<500?0:Ke.direction)}:Ce.utils.snap(_.snapTo),j=_.duration||{min:.1,max:2},j=Rs(j)?za(j.min,j.max):za(j,j),ne=Ce.delayedCall(_.delay||fe/2||.1,function(){var _e=ie(),Ke=Cn()-Z<500,Be=pe.tween;if((Ke||Math.abs(I.getVelocity())<10)&&!Be&&!El&&z!==_e){var Ye=(_e-se)/P,Xt=i&&!C?i.totalProgress():Ye,ot=Ke?0:(Xt-ft)/(Cn()-Oa)*1e3||0,It=Ce.utils.clamp(-Ye,1-Ye,wo(ot/2)*ot/.185),en=Ye+(_.inertia===!1?0:It),Et,Rt,gt=_,si=gt.onStart,Lt=gt.onInterrupt,Bn=gt.onComplete;if(Et=Me(en,I),Ha(Et)||(Et=en),Rt=Math.max(0,Math.round(se+Et*P)),_e<=D&&_e>=se&&Rt!==_e){if(Be&&!Be._initted&&Be.data<=wo(Rt-_e))return;_.inertia===!1&&(It=Et-Ye),pe(Rt,{duration:j(wo(Math.max(wo(en-Xt),wo(Et-Xt))*.185/ot/.05||0)),ease:_.ease||"power3",data:wo(Rt-_e),onInterrupt:function(){return ne.restart(!0)&&Lt&&So(I,Lt)},onComplete:function(){I.update(),z=ie(),i&&!C&&(O?O.resetTo("totalProgress",Et,i._tTime/i._tDur):i.progress(Et)),Ge=ft=i&&!C?i.totalProgress():I.progress,y&&y(I),Bn&&So(I,Bn)}},_e,It*P,Rt-_e-It*P),si&&So(I,si,pe.tween)}}else I.isActive&&z!==_e&&ne.restart(!0)}).pause()),A&&(bh[A]=I),h=I.trigger=kn(h||f!==!0&&f),dt=h&&h._gsap&&h._gsap.stRevert,dt&&(dt=dt(I)),f=f===!0?h:kn(f),hi(a)&&(a={targets:h,className:a}),f&&(g===!1||g===wi||(g=!g&&f.parentNode&&f.parentNode.style&&Ti(f.parentNode).display==="flex"?!1:$t),I.pin=f,Ie=Ce.core.getCache(f),Ie.spacer?b=Ie.pinState:(T&&(T=kn(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),Ie.spacerIsNative=!!T,T&&(Ie.spacerState=ml(T))),Ie.spacer=ee=T||yt.createElement("div"),ee.classList.add("pin-spacer"),A&&ee.classList.add("pin-spacer-"+A),Ie.pinState=b=ml(f)),n.force3D!==!1&&Ce.set(f,{force3D:!0}),I.spacer=ee=Ie.spacer,Qe=Ti(f),ae=Qe[g+x.os2],Ae=Ce.getProperty(f),le=Ce.quickSetter(f,x.a,sn),gh(f,ee,Qe),$=ml(f)),F){it=Rs(F)?sm(F,om):om,q=pl("scroller-start",A,L,x,it,0),Se=pl("scroller-end",A,L,x,it,0,q),te=q["offset"+x.op.d2];var kt=kn(_r(L,"content")||L);qe=this.markerStart=pl("start",A,kt,x,it,te,0,S),Pe=this.markerEnd=pl("end",A,kt,x,it,te,0,S),S&&(We=Ce.quickSetter([qe,Pe],x.a,sn)),!H&&!(Oi.length&&_r(L,"fixedMarkers")===!0)&&(sv(U?vt:L),Ce.set([q,Se],{force3D:!0}),Fe=Ce.quickSetter(q,x.a,sn),we=Ce.quickSetter(Se,x.a,sn))}if(S){var be=S.vars.onUpdate,De=S.vars.onUpdateParams;S.eventCallback("onUpdate",function(){I.update(0,0,1),be&&be.apply(S,De||[])})}if(I.previous=function(){return rt[rt.indexOf(I)-1]},I.next=function(){return rt[rt.indexOf(I)+1]},I.revert=function(_e,Ke){if(!Ke)return I.kill(!0);var Be=_e!==!1||!I.enabled,Ye=Rn;Be!==I.isReverted&&(Be&&(he=Math.max(ie(),I.scroll.rec||0),Q=I.progress,ge=i&&i.progress()),qe&&[qe,Pe,q,Se].forEach(function(Xt){return Xt.style.display=Be?"none":"block"}),Be&&(Rn=I,I.update(Be)),f&&(!w||!I.isActive)&&(Be?cv(f,ee,b):gh(f,ee,Ti(f),ce)),Be||I.update(Be),Rn=Ye,I.isReverted=Be)},I.refresh=function(_e,Ke,Be,Ye){if(!((Rn||!I.enabled)&&!Ke)){if(f&&_e&&Ei){un(r,"scrollEnd",Em);return}!Gn&&re&&re(I),Rn=I,pe.tween&&!Be&&(pe.tween.kill(),pe.tween=0),O&&O.pause(),m&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function($e){return $e.vars.immediateRender&&$e.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var Xt=de(),ot=ye(),It=S?S.duration():$i(L,x),en=P<=.01||!P,Et=0,Rt=Ye||0,gt=Rs(Be)?Be.end:n.end,si=n.endTrigger||h,Lt=Rs(Be)?Be.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),Bn=I.pinnedContainer=n.pinnedContainer&&kn(n.pinnedContainer,I),xi=h&&Math.max(0,rt.indexOf(I))||0,tn=xi,nn,E,X,K,Y,V,oe,xe,Ee,Te,Oe,ze,Ne;for(F&&Rs(Be)&&(ze=Ce.getProperty(q,x.p),Ne=Ce.getProperty(Se,x.p));tn-- >0;)V=rt[tn],V.end||V.refresh(0,1)||(Rn=I),oe=V.pin,oe&&(oe===h||oe===f||oe===Bn)&&!V.isReverted&&(Te||(Te=[]),Te.unshift(V),V.revert(!0,!0)),V!==rt[tn]&&(xi--,tn--);for(Pn(Lt)&&(Lt=Lt(I)),Lt=tm(Lt,"start",I),se=cm(Lt,h,Xt,x,ie(),qe,q,I,ot,J,H,It,S,I._startClamp&&"_startClamp")||(f?-.001:0),Pn(gt)&&(gt=gt(I)),hi(gt)&&!gt.indexOf("+=")&&(~gt.indexOf(" ")?gt=(hi(Lt)?Lt.split(" ")[0]:"")+gt:(Et=xl(gt.substr(2),Xt),gt=hi(Lt)?Lt:(S?Ce.utils.mapRange(0,S.duration(),S.scrollTrigger.start,S.scrollTrigger.end,se):se)+Et,si=h)),gt=tm(gt,"end",I),D=Math.max(se,cm(gt||(si?"100% 0":It),si,Xt,x,ie()+Et,Pe,Se,I,ot,J,H,It,S,I._endClamp&&"_endClamp"))||-.001,Et=0,tn=xi;tn--;)V=rt[tn]||{},oe=V.pin,oe&&V.start-V._pinPush<=se&&!S&&V.end>0&&(nn=V.end-(I._startClamp?Math.max(0,V.start):V.start),(oe===h&&V.start-V._pinPush<se||oe===Bn)&&isNaN(Lt)&&(Et+=nn*(1-V.progress)),oe===f&&(Rt+=nn));if(se+=Et,D+=Et,I._startClamp&&(I._startClamp+=Et),I._endClamp&&!Gn&&(I._endClamp=D||-.001,D=Math.min(D,$i(L,x))),P=D-se||(se-=.01)&&.001,en&&(Q=Ce.utils.clamp(0,1,Ce.utils.normalize(se,D,he))),I._pinPush=Rt,qe&&Et&&(nn={},nn[x.a]="+="+Et,Bn&&(nn[x.p]="-="+ie()),Ce.set([qe,Pe],nn)),f&&!(Mh&&I.end>=$i(L,x)))nn=Ti(f),K=x===Kt,X=ie(),ue=parseFloat(Ae(x.a))+Rt,!It&&D>1&&(Oe=(U?yt.scrollingElement||fi:L).style,Oe={style:Oe,value:Oe["overflow"+x.a.toUpperCase()]},U&&Ti(vt)["overflow"+x.a.toUpperCase()]!=="scroll"&&(Oe.style["overflow"+x.a.toUpperCase()]="scroll")),gh(f,ee,nn),$=ml(f),E=xr(f,!0),xe=H&&gr(L,K?En:Kt)(),g?(ce=[g+x.os2,P+Rt+sn],ce.t=ee,tn=g===$t?wl(f,x)+P+Rt:0,tn&&(ce.push(x.d,tn+sn),ee.style.flexBasis!=="auto"&&(ee.style.flexBasis=tn+sn)),Po(ce),Bn&&rt.forEach(function($e){$e.pin===Bn&&$e.vars.pinSpacing!==!1&&($e._subPinOffset=!0)}),H&&ie(he)):(tn=wl(f,x),tn&&ee.style.flexBasis!=="auto"&&(ee.style.flexBasis=tn+sn)),H&&(Y={top:E.top+(K?X-se:xe)+sn,left:E.left+(K?xe:X-se)+sn,boxSizing:"border-box",position:"fixed"},Y[Ps]=Y["max"+Io]=Math.ceil(E.width)+sn,Y[Is]=Y["max"+Ih]=Math.ceil(E.height)+sn,Y[wi]=Y[wi+Wa]=Y[wi+Va]=Y[wi+Xa]=Y[wi+Ga]="0",Y[$t]=nn[$t],Y[$t+Wa]=nn[$t+Wa],Y[$t+Va]=nn[$t+Va],Y[$t+Xa]=nn[$t+Xa],Y[$t+Ga]=nn[$t+Ga],W=hv(b,Y,w),Gn&&ie(0)),i?(Ee=i._initted,fh(1),i.render(i.duration(),!0,!0),Ve=Ae(x.a)-ue+P+Rt,Ue=Math.abs(P-Ve)>1,H&&Ue&&W.splice(W.length-2,2),i.render(0,!0,!0),Ee||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),fh(0)):Ve=P,Oe&&(Oe.value?Oe.style["overflow"+x.a.toUpperCase()]=Oe.value:Oe.style.removeProperty("overflow-"+x.a));else if(h&&ie()&&!S)for(E=h.parentNode;E&&E!==vt;)E._pinOffset&&(se-=E._pinOffset,D-=E._pinOffset),E=E.parentNode;Te&&Te.forEach(function($e){return $e.revert(!1,!0)}),I.start=se,I.end=D,Le=He=Gn?he:ie(),!S&&!Gn&&!Qr&&(Le<he&&ie(he),I.scroll.rec=0),I.revert(!1,!0),Z=Cn(),ne&&(z=-1,ne.restart(!0)),Rn=0,i&&C&&(i._initted||ge)&&i.progress()!==ge&&i.progress(ge||0,!0).render(i.time(),!0,!0),(en||Q!==I.progress||S||m||i&&!i._initted)&&(i&&!C&&(i._initted||Q||i.vars.immediateRender!==!1)&&i.totalProgress(S&&se<-.001&&!Q?Ce.utils.normalize(se,D,0):Q,!0),I.progress=en||(Le-se)/P===Q?0:Q),f&&g&&(ee._pinOffset=Math.round(I.progress*Ve)),O&&O.invalidate(),isNaN(ze)||(ze-=Ce.getProperty(q,x.p),Ne-=Ce.getProperty(Se,x.p),gl(q,x,ze),gl(qe,x,ze-(Ye||0)),gl(Se,x,Ne),gl(Pe,x,Ne-(Ye||0))),en&&!Gn&&I.update(),c&&!Gn&&!me&&(me=!0,c(I),me=!1)}},I.getVelocity=function(){return(ie()-He)/(Cn()-Oa)*1e3||0},I.endAnimation=function(){Na(I.callbackAnimation),i&&(O?O.progress(1):i.paused()?C||Na(i,I.direction<0,1):Na(i,i.reversed()))},I.labelToScroll=function(_e){return i&&i.labels&&(se||I.refresh()||se)+i.labels[_e]/i.duration()*P||0},I.getTrailing=function(_e){var Ke=rt.indexOf(I),Be=I.direction>0?rt.slice(0,Ke).reverse():rt.slice(Ke+1);return(hi(_e)?Be.filter(function(Ye){return Ye.vars.preventOverlaps===_e}):Be).filter(function(Ye){return I.direction>0?Ye.end<=se:Ye.start>=D})},I.update=function(_e,Ke,Be){if(!(S&&!Be&&!_e)){var Ye=Gn===!0?he:I.scroll(),Xt=_e?0:(Ye-se)/P,ot=Xt<0?0:Xt>1?1:Xt||0,It=I.progress,en,Et,Rt,gt,si,Lt,Bn,xi;if(Ke&&(He=Le,Le=S?ie():Ye,_&&(ft=Ge,Ge=i&&!C?i.totalProgress():ot)),p&&f&&!Rn&&!cl&&Ei&&(!ot&&se<Ye+(Ye-He)/(Cn()-Oa)*p?ot=1e-4:ot===1&&D>Ye+(Ye-He)/(Cn()-Oa)*p&&(ot=.9999)),ot!==It&&I.enabled){if(en=I.isActive=!!ot&&ot<1,Et=!!It&&It<1,Lt=en!==Et,si=Lt||!!ot!=!!It,I.direction=ot>It?1:-1,I.progress=ot,si&&!Rn&&(Rt=ot&&!It?0:ot===1?1:It===1?2:3,C&&(gt=!Lt&&k[Rt+1]!=="none"&&k[Rt+1]||k[Rt],xi=i&&(gt==="complete"||gt==="reset"||gt in i))),v&&(Lt||xi)&&(xi||u||!i)&&(Pn(v)?v(I):I.getTrailing(v).forEach(function(X){return X.endAnimation()})),C||(O&&!Rn&&!cl?(O._dp._time-O._start!==O._time&&O.render(O._dp._time-O._start),O.resetTo?O.resetTo("totalProgress",ot,i._tTime/i._tDur):(O.vars.totalProgress=ot,O.invalidate().restart())):i&&i.totalProgress(ot,!!(Rn&&(Z||_e)))),f){if(_e&&g&&(ee.style[g+x.os2]=ae),!H)le(Fa(ue+Ve*ot));else if(si){if(Bn=!_e&&ot>It&&D+1>Ye&&Ye+1>=$i(L,x),w)if(!_e&&(en||Bn)){var tn=xr(f,!0),nn=Ye-se;um(f,vt,tn.top+(x===Kt?nn:0)+sn,tn.left+(x===Kt?0:nn)+sn)}else um(f,ee);Po(en||Bn?W:$),Ue&&ot<1&&en||le(ue+(ot===1&&!Bn?Ve:0))}}_&&!pe.tween&&!Rn&&!cl&&ne.restart(!0),a&&(Lt||M&&ot&&(ot<1||!dh))&&Ya(a.targets).forEach(function(X){return X.classList[en||M?"add":"remove"](a.className)}),o&&!C&&!_e&&o(I),si&&!Rn?(C&&(xi&&(gt==="complete"?i.pause().totalProgress(1):gt==="reset"?i.restart(!0).pause():gt==="restart"?i.restart(!0):i[gt]()),o&&o(I)),(Lt||!dh)&&(l&&Lt&&So(I,l),N[Rt]&&So(I,N[Rt]),M&&(ot===1?I.kill(!1,1):N[Rt]=0),Lt||(Rt=ot===1?1:3,N[Rt]&&So(I,N[Rt]))),R&&!en&&Math.abs(I.getVelocity())>(Ha(R)?R:2500)&&(Na(I.callbackAnimation),O?O.progress(1):Na(i,gt==="reverse"?1:!ot,1))):C&&o&&!Rn&&o(I)}if(we){var E=S?Ye/S.duration()*(S._caScrollDist||0):Ye;Fe(E+(q._isFlipped?1:0)),we(E)}We&&We(-Ye/S.duration()*(S._caScrollDist||0))}},I.enable=function(_e,Ke){I.enabled||(I.enabled=!0,un(L,"resize",ka),U||un(L,"scroll",To),re&&un(r,"refreshInit",re),_e!==!1&&(I.progress=Q=0,Le=He=z=ie()),Ke!==!1&&I.refresh())},I.getTween=function(_e){return _e&&pe?pe.tween:O},I.setPositions=function(_e,Ke,Be,Ye){if(S){var Xt=S.scrollTrigger,ot=S.duration(),It=Xt.end-Xt.start;_e=Xt.start+It*_e/ot,Ke=Xt.start+It*Ke/ot}I.refresh(!1,!1,{start:nm(_e,Be&&!!I._startClamp),end:nm(Ke,Be&&!!I._endClamp)},Ye),I.update()},I.adjustPinSpacing=function(_e){if(ce&&_e){var Ke=ce.indexOf(x.d)+1;ce[Ke]=parseFloat(ce[Ke])+_e+sn,ce[1]=parseFloat(ce[1])+_e+sn,Po(ce)}},I.disable=function(_e,Ke){if(_e!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,Ke||O&&O.pause(),he=0,Ie&&(Ie.uncache=1),re&&cn(r,"refreshInit",re),ne&&(ne.pause(),pe.tween&&pe.tween.kill()&&(pe.tween=0)),!U)){for(var Be=rt.length;Be--;)if(rt[Be].scroller===L&&rt[Be]!==I)return;cn(L,"resize",ka),U||cn(L,"scroll",To)}},I.kill=function(_e,Ke){I.disable(_e,Ke),O&&!Ke&&O.kill(),A&&delete bh[A];var Be=rt.indexOf(I);Be>=0&&rt.splice(Be,1),Be===Vn&&yl>0&&Vn--,Be=0,rt.forEach(function(Ye){return Ye.scroller===I.scroller&&(Be=1)}),Be||Gn||Qr||(I.scroll.rec=0),i&&(i.scrollTrigger=null,_e&&i.revert({kill:!1}),Ke||i.kill()),qe&&[qe,Pe,q,Se].forEach(function(Ye){return Ye.parentNode&&Ye.parentNode.removeChild(Ye)}),qa===I&&(qa=0),f&&(Ie&&(Ie.uncache=1),Be=0,rt.forEach(function(Ye){return Ye.pin===f&&Be++}),Be||(Ie.spacer=0)),n.onKill&&n.onKill(I)},rt.push(I),I.enable(!1,!1),dt&&dt(I),i&&i.add&&!P){var et=I.update;I.update=function(){I.update=et,tt.cache++,se||D||I.refresh()},Ce.delayedCall(.01,I.update),P=.01,se=D=0}else I.refresh();f&&lv()},r.register=function(n){return Eo||(Ce=n||ym(),vm()&&window.document&&r.enable(),Eo=Ua),Eo},r.defaults=function(n){if(n)for(var i in n)dl[i]=n[i];return dl},r.disable=function(n,i){Ua=0,rt.forEach(function(o){return o[i?"kill":"disable"](n)}),cn(st,"wheel",To),cn(yt,"scroll",To),clearInterval(ll),cn(yt,"touchcancel",Ki),cn(vt,"touchstart",Ki),hl(cn,yt,"pointerdown,touchstart,mousedown",im),hl(cn,yt,"pointerup,touchend,mouseup",rm),Sl.kill(),ul(cn);for(var s=0;s<tt.length;s+=3)fl(cn,tt[s],tt[s+1]),fl(cn,tt[s],tt[s+2])},r.enable=function(){if(st=window,yt=document,fi=yt.documentElement,vt=yt.body,Ce){if(Ya=Ce.utils.toArray,za=Ce.utils.clamp,yh=Ce.core.context||Ki,fh=Ce.core.suppressOverwrites||Ki,Eh=st.history.scrollRestoration||"auto",Sh=st.pageYOffset||0,Ce.core.globals("ScrollTrigger",r),vt){Ua=1,Co=document.createElement("div"),Co.style.height="100vh",Co.style.position="absolute",Im(),nv(),Wt.register(Ce),r.isTouch=Wt.isTouch,jr=Wt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),vh=Wt.isTouch===1,un(st,"wheel",To),Th=[st,yt,fi,vt],Ce.matchMedia?(r.matchMedia=function(c){var u=Ce.matchMedia(),h;for(h in c)u.add(h,c[h]);return u},Ce.addEventListener("matchMediaInit",function(){Cm(),Dh()}),Ce.addEventListener("matchMediaRevert",function(){return Rm()}),Ce.addEventListener("matchMedia",function(){Cs(0,1),Ns("matchMedia")}),Ce.matchMedia().add("(orientation: portrait)",function(){return mh(),mh})):console.warn("Requires GSAP 3.11.0 or later"),mh(),un(yt,"scroll",To);var n=vt.hasAttribute("style"),i=vt.style,s=i.borderTopStyle,o=Ce.core.Animation.prototype,a,A;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=xr(vt),Kt.m=Math.round(a.top+Kt.sc())||0,En.m=Math.round(a.left+En.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(vt.setAttribute("style",""),vt.removeAttribute("style")),ll=setInterval(am,250),Ce.delayedCall(.5,function(){return cl=0}),un(yt,"touchcancel",Ki),un(vt,"touchstart",Ki),hl(un,yt,"pointerdown,touchstart,mousedown",im),hl(un,yt,"pointerup,touchend,mouseup",rm),xh=Ce.utils.checkPrefix("transform"),Ml.push(xh),Eo=Cn(),Sl=Ce.delayedCall(.2,Cs).pause(),Ro=[yt,"visibilitychange",function(){var c=st.innerWidth,u=st.innerHeight;yt.hidden?(Qp=c,em=u):(Qp!==c||em!==u)&&ka()},yt,"DOMContentLoaded",Cs,st,"load",Cs,st,"resize",ka],ul(un),rt.forEach(function(c){return c.enable(0,1)}),A=0;A<tt.length;A+=3)fl(cn,tt[A],tt[A+1]),fl(cn,tt[A],tt[A+2])}else if(yt){var l=function c(){r.enable(),yt.removeEventListener("DOMContentLoaded",c)};yt.addEventListener("DOMContentLoaded",l)}}},r.config=function(n){"limitCallbacks"in n&&(dh=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(ll)||(ll=i)&&setInterval(am,i),"ignoreMobileResize"in n&&(vh=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ul(cn)||ul(un,n.autoRefreshEvents||"none"),gm=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=kn(n),o=tt.indexOf(s),a=Ds(s);~o&&tt.splice(o,a?6:2),i&&(a?Oi.unshift(st,i,vt,i,fi,i):Oi.unshift(s,i))},r.clearMatchMedia=function(n){rt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(hi(n)?kn(n):n).getBoundingClientRect(),a=o[s?Ps:Is]*i||0;return s?o.right-a>0&&o.left+a<st.innerWidth:o.bottom-a>0&&o.top+a<st.innerHeight},r.positionInViewport=function(n,i,s){hi(n)&&(n=kn(n));var o=n.getBoundingClientRect(),a=o[s?Ps:Is],A=i==null?a/2:i in Tl?Tl[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+A)/st.innerWidth:(o.top+A)/st.innerHeight},r.killAll=function(n){if(rt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Bs.killAll||[];Bs={},i.forEach(function(s){return s()})}},r})();Ze.version="3.15.1";Ze.saveStyles=function(r){return r?Ya(r).forEach(function(e){if(e&&e.style){var t=ui.indexOf(e);t>=0&&ui.splice(t,5),ui.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ce.core.getCache(e),yh())}}):ui};Ze.revert=function(r,e){return Dh(!r,e)};Ze.create=function(r,e){return new Ze(r,e)};Ze.refresh=function(r){return r?ka(!0):(Eo||Ze.register())&&Cs(!0)};Ze.update=function(r){return++tt.cache&&vr(r===!0?2:0)};Ze.clearScrollMemory=Pm;Ze.maxScroll=function(r,e){return $i(r,e?En:Kt)};Ze.getScrollFunc=function(r,e){return gr(kn(r),e?En:Kt)};Ze.getById=function(r){return bh[r]};Ze.getAll=function(){return rt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Ze.isScrolling=function(){return!!Ei};Ze.snapDirectional=Lh;Ze.addEventListener=function(r,e){var t=Bs[r]||(Bs[r]=[]);~t.indexOf(e)||t.push(e)};Ze.removeEventListener=function(r,e){var t=Bs[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Ze.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(l,c){var u=[],h=[],f=Ce.delayedCall(i,function(){c(u,h),u=[],h=[]}).pause();return function(g){u.length||f.restart(!0),u.push(g.trigger),h.push(g),s<=u.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Pn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Pn(s)&&(s=s(),un(Ze,"refresh",function(){return s=e.batchMax()})),Ya(r).forEach(function(A){var l={};for(a in n)l[a]=n[a];l.trigger=A,t.push(Ze.create(l))}),t};var fm=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},_h=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Wt.isTouch?" pinch-zoom":""):"none",e===fi&&r(vt,t)},_l={auto:1,scroll:1},dv=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Ce.core.getCache(s),a=Cn(),A;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==vt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(_l[(A=Ti(s)).overflowY]||_l[A.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Ds(s)&&(_l[(A=Ti(s)).overflowY]||_l[A.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Dm=function(e,t,n,i){return Wt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&dv,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&un(yt,Wt.eventTypes[0],pm,!1,!0)},onDisable:function(){return cn(yt,Wt.eventTypes[0],pm,!0)}})},pv=/(input|label|select|textarea)/i,dm,pm=function(e){var t=pv.test(e.target.tagName);(t||dm)&&(e._gsapAllow=!0,dm=t)},mv=function(e){Rs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,A,l=kn(e.target)||fi,c=Ce.core.globals().ScrollSmoother,u=c&&c.get(),h=jr&&(e.content&&kn(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=gr(l,Kt),g=gr(l,En),m=1,p=(Wt.isTouch&&st.visualViewport?st.visualViewport.scale*st.visualViewport.width:st.outerWidth)/st.innerWidth,d=0,y=Pn(i)?function(){return i(a)}:function(){return i||2.8},M,_,w=Dm(l,e.type,!0,s),T=function(){return _=!1},S=Ki,R=Ki,v=function(){A=$i(l,Kt),R=za(jr?1:0,A),n&&(S=za(0,$i(l,En))),M=Ls},x=function(){h._gsap.y=Fa(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},C=function(){if(_){requestAnimationFrame(T);var F=Fa(a.deltaY/2),J=R(f.v-F);if(h&&J!==f.v+f.offset){f.offset=J-f.v;var I=Fa((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",h._gsap.y=I+"px",f.cacheID=tt.cache,vr()}return!0}f.offset&&x(),_=!0},L,B,U,H,N=function(){v(),L.isActive()&&L.vars.scrollY>A&&(f()>A?L.progress(1)&&f(A):L.resetTo("scrollY",A))};return h&&Ce.set(h,{y:"+=0"}),e.ignoreCheck=function(k){return jr&&k.type==="touchmove"&&C(k)||m>1.05&&k.type!=="touchstart"||a.isGesturing||k.touches&&k.touches.length>1},e.onPress=function(){_=!1;var k=m;m=Fa((st.visualViewport&&st.visualViewport.scale||1)/p),L.pause(),k!==m&&_h(l,m>1.01?!0:n?!1:"x"),B=g(),U=f(),v(),M=Ls},e.onRelease=e.onGestureStart=function(k,F){if(f.offset&&x(),!F)H.restart(!0);else{tt.cache++;var J=y(),I,re;n&&(I=g(),re=I+J*.05*-k.velocityX/.227,J*=fm(g,I,re,$i(l,En)),L.vars.scrollX=S(re)),I=f(),re=I+J*.05*-k.velocityY/.227,J*=fm(f,I,re,$i(l,Kt)),L.vars.scrollY=R(re),L.invalidate().duration(J).play(.01),(jr&&L.vars.scrollY>=A||I>=A-1)&&Ce.to({},{onUpdate:N,duration:J})}o&&o(k)},e.onWheel=function(){L._ts&&L.pause(),Cn()-d>1e3&&(M=0,d=Cn())},e.onChange=function(k,F,J,I,re){if(Ls!==M&&v(),F&&n&&g(S(I[2]===F?B+(k.startX-k.x):g()+F-I[1])),J){f.offset&&x();var de=re[2]===J,ye=de?U+k.startY-k.y:f()+J-re[1],z=R(ye);de&&ye!==z&&(U+=z-ye),f(z)}(J||F)&&vr()},e.onEnable=function(){_h(l,n?!1:"x"),Ze.addEventListener("refresh",N),un(st,"resize",N),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=g.smooth=!1),w.enable()},e.onDisable=function(){_h(l,!0),cn(st,"resize",N),Ze.removeEventListener("refresh",N),w.kill()},e.lockAxis=e.lockAxis!==!1,a=new Wt(e),a.iOS=jr,jr&&!f()&&f(1),jr&&Ce.ticker.add(Ki),H=a._dc,L=Ce.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Lm(f,f(),function(){return L.pause()})},onUpdate:vr,onComplete:H.vars.onComplete}),a};Ze.sort=function(r){if(Pn(r))return rt.sort(r);var e=st.pageYOffset||0;return Ze.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+st.innerHeight}),rt.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Ze.observe=function(r){return new Wt(r)};Ze.normalizeScroll=function(r){if(typeof r>"u")return zn;if(r===!0&&zn)return zn.enable();if(r===!1){zn&&zn.kill(),zn=r;return}var e=r instanceof Wt?r:mv(r);return zn&&zn.target===e.target&&zn.kill(),Ds(e.target)&&(zn=e),e};Ze.core={_getVelocityProp:Al,_inputObserver:Dm,_scrollers:tt,_proxies:Oi,bridge:{ss:function(){Ei||Ns("scrollStart"),Ei=Cn()},ref:function(){return Rn}}};ym()&&Ce.registerPlugin(Ze);var Ka,$a,Bm=typeof Symbol=="function"?Symbol():"_split",Nh,gv=()=>Nh||Pl.register(window.gsap),Nm=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter:0,Ja=r=>r?typeof r=="string"?Ja(document.querySelectorAll(r)):"length"in r?Array.from(r).reduce((e,t)=>(typeof t=="string"?e.push(...Ja(t)):e.push(t),e),[]):[r]:[],Om=r=>Ja(r).filter(e=>e&&e.nodeType===1),Rl=[],Bh=function(){},_v={add:r=>r()},xv=/\s+/g,Um=new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.","gu"),Cl={left:0,top:0,width:0,height:0},vv=(r,e)=>{for(;++e<r.length&&r[e]===Cl;);return r[e]||Cl},Fm=({element:r,html:e,ariaL:t,ariaH:n})=>{r.innerHTML=e,t?r.setAttribute("aria-label",t):r.removeAttribute("aria-label"),n?r.setAttribute("aria-hidden",n):r.removeAttribute("aria-hidden")},Hm=(r,e)=>{if(e){let t=new Set(r.join("").match(e)||Rl),n=r.length,i,s,o,a;if(t.size)for(;--n>-1;){s=r[n];for(o of t)if(o.startsWith(s)&&o.length>s.length){for(i=0,a=s;o.startsWith(a+=r[n+ ++i])&&a.length<o.length;);if(i&&a.length===o.length){r[n]=o,r.splice(n+1,i);break}}}}return r},km=r=>window.getComputedStyle(r).display==="inline"&&(r.style.display="inline-block"),Lo=(r,e,t)=>e.insertBefore(typeof r=="string"?document.createTextNode(r):r,t),Oh=(r,e,t)=>{let n=e[r+"sClass"]||"",{tag:i="div",aria:s="auto",propIndex:o=!1}=e,a=r==="line"?"block":"inline-block",A=n.indexOf("++")>-1,l=c=>{let u=document.createElement(i),h=t.length+1;return n&&(u.className=n+(A?" "+n+h:"")),o&&u.style.setProperty("--"+r,h+""),s!=="none"&&u.setAttribute("aria-hidden","true"),i!=="span"&&(u.style.position="relative",u.style.display=a),u.textContent=c,t.push(u),u};return A&&(n=n.replace("++","")),l.collection=t,l},yv=(r,e,t,n)=>{let i=Oh("line",t,n),s=window.getComputedStyle(r).textAlign||"left";return(o,a)=>{let A=i("");for(A.style.textAlign=s,r.insertBefore(A,e[o]);o<a;o++)A.appendChild(e[o]);A.normalize()}},zm=(r,e,t,n,i,s,o,a,A,l)=>{var c;let u=Array.from(r.childNodes),h=0,{wordDelimiter:f,reduceWhiteSpace:g=!0,prepareText:m}=e,p=r.getBoundingClientRect(),d=p,y=!g&&window.getComputedStyle(r).whiteSpace.substring(0,3)==="pre",M=s&&l&&window.getComputedStyle(r).direction==="rtl",_=0,w=t.collection,T,S,R,v,x,C,L,B,U,H,N,k,F,J,I,re,de,ye;for(typeof f=="object"?(R=f.delimiter||f,S=f.replaceWith||""):S=f===""?"":f||" ",T=S!==" ";h<u.length;h++)if(v=u[h],v.nodeType===3){for(I=v.textContent||"",g?I=I.replace(xv," "):y&&(I=I.replace(/\n/g,S+`
`)),m&&(I=m(I,r)),v.textContent=I,x=S||R?I.split(R||S):I.match(a)||Rl,de=x[x.length-1],B=T?de.slice(-1)===" ":!de,de||x.pop(),d=p,L=T?x[0].charAt(0)===" ":!x[0],L&&Lo(" ",r,v),x[0]||x.shift(),Hm(x,A),s&&l||(v.textContent=""),U=1;U<=x.length;U++)if(re=x[U-1],!g&&y&&re.charAt(0)===`
`&&((c=v.previousSibling)==null||c.remove(),Lo(document.createElement("br"),r,v),re=re.slice(1)),!g&&re==="")Lo(S,r,v);else if(re===" ")r.insertBefore(document.createTextNode(" "),v);else{if(T&&re.charAt(0)===" "&&Lo(" ",r,v),_&&U===1&&!L&&w.indexOf(_.parentNode)>-1?(C=w[w.length-1],C.appendChild(document.createTextNode(n?"":re))):(C=t(n?"":re),Lo(C,r,v),_&&U===1&&!L&&C.insertBefore(_,C.firstChild)),n){if(N=Nm?Hm([...Nm.segment(re)].map(z=>z.segment),A):re.match(a)||Rl,A){let z=re.match(A);z&&z.some(Z=>N.indexOf(Z)<0)&&(N=re.match(a)||Rl)}for(ye=0;ye<N.length;ye++)C.appendChild(N[ye]===" "?document.createTextNode(" "):n(N[ye]))}if(s&&l){if(I=v.textContent=I.substring(re.length+1,I.length),H=C.getBoundingClientRect(),H.top>d.top&&(M?H.left>=d.left:H.left<=d.left)){for(k=r.cloneNode(),F=r.childNodes[0];F&&F!==C;)J=F,F=F.nextSibling,k.appendChild(J);r.parentNode.insertBefore(k,r),i&&km(k)}d=H}(U<x.length||B)&&Lo(U>=x.length?" ":T&&re.slice(-1)===" "?" "+S:S,r,v)}r.removeChild(v),_=0}else v.nodeType===1&&(o&&o.indexOf(v)>-1?(w.indexOf(v.previousSibling)>-1&&w[w.length-1].appendChild(v),_=v):(zm(v,e,t,n,i,s,o,a,A,!0),_=0),i&&km(v))},Vm=class Gm{constructor(e,t){this.isSplit=!1,gv(),this.elements=Om(e),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=t,this.elements.forEach(s=>{var o;t.overwrite!==!1&&((o=s[Bm])==null||o._data.orig.filter(({element:a})=>a===s).forEach(Fm)),s[Bm]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let n=[],i=()=>{let s=n.length,o;for(;s--;){o=n[s];let a=o.element.offsetWidth;if(a!==o.width){o.width=a,this._split();return}}};this._data={orig:n,obs:typeof ResizeObserver<"u"&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(i,200)})},Bh(this),this.split(t)}split(e){return(this._ctx||_v).add(()=>{this.isSplit&&this.revert(),this.vars=e=e||this.vars||{};let{type:t="chars,words,lines",aria:n="auto",deepSlice:i=!0,smartWrap:s,onSplit:o,autoSplit:a=!1,specialChars:A,mask:l}=this.vars,c=t.indexOf("lines")>-1,u=t.indexOf("chars")>-1,h=t.indexOf("words")>-1,f=u&&!h&&!c,g=A&&("push"in A?new RegExp("(?:"+A.join("|")+")","gu"):A),m=g?new RegExp(g.source+"|"+Um.source,"gu"):Um,p=!!e.ignore&&Om(e.ignore),{orig:d,animTime:y,obs:M}=this._data,_;(u||h||c)&&(this.elements.forEach((w,T)=>{d[T]={element:w,html:w.innerHTML,ariaL:w.getAttribute("aria-label"),ariaH:w.getAttribute("aria-hidden")},n==="auto"?w.setAttribute("aria-label",(w.textContent||"").trim()):n==="hidden"&&w.setAttribute("aria-hidden","true");let S=[],R=[],v=[],x=u?Oh("char",e,S):null,C=Oh("word",e,R),L,B,U,H;if(zm(w,e,C,x,f,i&&(c||f),p,m,g,!1),c){let N=Ja(w.childNodes),k=yv(w,N,e,v),F,J=[],I=0,re=window.getComputedStyle(w).direction==="rtl",de=N.map(Z=>Z.nodeType===1?Z.getBoundingClientRect():Cl),ye=Cl,z;for(L=0;L<N.length;L++)F=N[L],F.nodeType===1&&(F.nodeName==="BR"?((!L||N[L-1].nodeName!=="BR")&&(J.push(F),k(I,L+1)),I=L+1,ye=vv(de,L)):(z=de[L],L&&z.top>ye.top&&(re?z.left+z.width>ye.left+1:z.left<ye.left+ye.width-1)&&(k(I,L),I=L),ye=z));I<L&&k(I,L),J.forEach(Z=>{var Q;return(Q=Z.parentNode)==null?void 0:Q.removeChild(Z)})}if(!h){for(L=0;L<R.length;L++)if(B=R[L],u||!B.nextSibling||B.nextSibling.nodeType!==3)if(s&&!c){for(U=document.createElement("span"),U.style.whiteSpace="nowrap";B.firstChild;)U.appendChild(B.firstChild);B.replaceWith(U)}else B.replaceWith(...B.childNodes);else H=B.nextSibling,H&&H.nodeType===3&&(H.textContent=(B.textContent||"")+(H.textContent||""),B.remove());R.length=0,w.normalize()}this.lines.push(...v),this.words.push(...R),this.chars.push(...S)}),l&&this[l]&&this.masks.push(...this[l].map(w=>{let T=w.cloneNode();return w.replaceWith(T),T.appendChild(w),w.className&&(T.className=w.className.trim().split(" ").map(S=>S+"-mask").join(" ")),T.style.overflow="clip",T.style.verticalAlign="top",T}))),this.isSplit=!0,$a&&c&&a&&$a.addEventListener("loadingdone",this._split),(_=o&&o(this))&&_.totalTime&&(this._data.anim=y?_.totalTime(y):_),c&&a&&this.elements.forEach((w,T)=>{d[T].width=w.offsetWidth,M&&M.observe(w)})}),this}kill(){let{obs:e,t}=this._data;e&&e.disconnect(),clearTimeout(t),$a?.removeEventListener("loadingdone",this._split)}revert(){var e,t;if(this.isSplit){let{orig:n,anim:i}=this._data;this.kill(),n.forEach(Fm),this.chars.length=this.words.length=this.lines.length=n.length=this.masks.length=0,this.isSplit=!1,i&&(this._data.animTime=i.totalTime(),i.revert()),(t=(e=this.vars).onRevert)==null||t.call(e,this)}return this}static create(e,t){return new Gm(e,t)}static register(e){Ka=Ka||e||window.gsap,Ka&&(Ja=Ka.utils.toArray,Bh=Ka.core.context||Bh),!Nh&&window.innerWidth>0&&($a=document.fonts,Nh=!0)}};Vm.version="3.15.1";var Pl=Vm;var Tg=0,vf=1,Eg=2;var yf=1,Rg=2,or=3,Vi=0,Mn=1,Pi=2,Ur=0,Vs=1,js=2,Mf=3,bf=4,Cg=5,as=100,Pg=101,Ig=102,Lg=103,Dg=104,Bg=200,Ng=201,Og=202,Ug=203,nc=204,ic=205,Fg=206,Hg=207,kg=208,zg=209,Vg=210,Gg=211,Wg=212,Xg=213,qg=214,yc=0,Mc=1,bc=2,Gs=3,Sc=4,wc=5,Tc=6,Ec=7,Sf=0,Yg=1,Zg=2,Fr=0,Kg=1,$g=2,Jg=3,ar=4,jg=5,Qg=6,e0=7,lf="attached",t0="detached",wf=300,Qs=301,eo=302,Rc=303,Cc=304,CA=306,er=1e3,ji=1001,Yo=1002,vn=1003,Pc=1004;var to=1005;var fn=1006,ia=1007;var Wi=1008;var Ar=1009,Tf=1010,Ef=1011,ra=1012,Ic=1013,hs=1014,Ii=1015,sa=1016,Lc=1017,Dc=1018,no=1020,Rf=35902,Cf=1021,Pf=1022,_i=1023,If=1024,Lf=1025,zs=1026,Ws=1027,oa=1028,Bc=1029,Df=1030,Nc=1031;var Oc=1033,PA=33776,IA=33777,LA=33778,DA=33779,Uc=35840,Fc=35841,Hc=35842,kc=35843,zc=36196,Vc=37492,Gc=37496,Wc=37808,Xc=37809,qc=37810,Yc=37811,Zc=37812,Kc=37813,$c=37814,Jc=37815,jc=37816,Qc=37817,eu=37818,tu=37819,nu=37820,iu=37821,BA=36492,ru=36494,su=36495,Bf=36283,ou=36284,au=36285,Au=36286;var Xs=2300,qs=2301,tc=2302,cf=2400,uf=2401,hf=2402,n0=2500;var Nf=0,NA=1,aa=2,i0=3200,r0=3201;var Of=0,s0=1,Hr="",bt="srgb",yn="srgb-linear",AA="linear",St="srgb";var ks=7680;var ff=519,o0=512,a0=513,A0=514,Uf=515,l0=516,c0=517,u0=518,h0=519,rc=35044;var Ff="300 es",Qi=2e3,lA=2001;var Cr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wm=1234567,oA=Math.PI/180,Ys=180/Math.PI;function zi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function At(r,e,t){return Math.max(e,Math.min(t,r))}function Hf(r,e){return(r%e+e)%e}function Mv(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function bv(r,e,t){return r!==e?(t-r)/(e-r):0}function aA(r,e,t){return(1-t)*r+t*e}function Sv(r,e,t,n){return aA(r,e,1-Math.exp(-t*n))}function wv(r,e=1){return e-Math.abs(Hf(r,e*2)-e)}function Tv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Ev(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Rv(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Cv(r,e){return r+Math.random()*(e-r)}function Pv(r){return r*(.5-Math.random())}function Iv(r){r!==void 0&&(Wm=r);let e=Wm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lv(r){return r*oA}function Dv(r){return r*Ys}function Bv(r){return(r&r-1)===0&&r!==0}function Nv(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ov(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Uv(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),A=o(t/2),l=s((e+n)/2),c=o((e+n)/2),u=s((e-n)/2),h=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*c,A*u,A*h,a*l);break;case"YZY":r.set(A*h,a*c,A*u,a*l);break;case"ZXZ":r.set(A*u,A*h,a*c,a*l);break;case"XZX":r.set(a*c,A*g,A*f,a*l);break;case"YXY":r.set(A*f,a*c,A*g,a*l);break;case"ZYZ":r.set(A*g,A*f,a*c,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ki(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Mt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Dt={DEG2RAD:oA,RAD2DEG:Ys,generateUUID:zi,clamp:At,euclideanModulo:Hf,mapLinear:Mv,inverseLerp:bv,lerp:aA,damp:Sv,pingpong:wv,smoothstep:Tv,smootherstep:Ev,randInt:Rv,randFloat:Cv,randFloatSpread:Pv,seededRandom:Iv,degToRad:Lv,radToDeg:Dv,isPowerOfTwo:Bv,ceilPowerOfTwo:Nv,floorPowerOfTwo:Ov,setQuaternionFromProperEuler:Uv,normalize:Mt,denormalize:ki},at=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class r{constructor(e,t,n,i,s,o,a,A,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,A,l)}set(e,t,n,i,s,o,a,A,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=A,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],f=n[5],g=n[8],m=i[0],p=i[3],d=i[6],y=i[1],M=i[4],_=i[7],w=i[2],T=i[5],S=i[8];return s[0]=o*m+a*y+A*w,s[3]=o*p+a*M+A*T,s[6]=o*d+a*_+A*S,s[1]=l*m+c*y+u*w,s[4]=l*p+c*M+u*T,s[7]=l*d+c*_+u*S,s[2]=h*m+f*y+g*w,s[5]=h*p+f*M+g*T,s[8]=h*d+f*_+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-n*s*c+n*a*A+i*s*l-i*o*A}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8],u=c*o-a*l,h=a*A-c*s,f=l*s-o*A,g=t*u+n*h+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=u*m,e[1]=(i*l-c*n)*m,e[2]=(a*n-i*o)*m,e[3]=h*m,e[4]=(c*t-i*A)*m,e[5]=(i*s-a*t)*m,e[6]=f*m,e[7]=(n*A-l*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let A=Math.cos(s),l=Math.sin(s);return this.set(n*A,n*l,-n*(A*o+l*a)+o+e,-i*l,i*A,-i*(-l*o+A*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uh.makeScale(e,t)),this}rotate(e){return this.premultiply(Uh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uh=new je;function kf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Zo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function f0(){let r=Zo("canvas");return r.style.display="block",r}var Xm={};function fs(r){r in Xm||(Xm[r]=!0,console.warn(r))}function d0(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function p0(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function m0(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var qm=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ym=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fv(){let r={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(i.r=qo(i.r),i.g=qo(i.g),i.b=qo(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hr?AA:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[yn]:{primaries:e,whitePoint:n,transfer:AA,toXYZ:qm,fromXYZ:Ym,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:qm,fromXYZ:Ym,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),r}var ut=Fv();function Rr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Do,sc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Do===void 0&&(Do=Zo("canvas")),Do.width=e.width,Do.height=e.height;let n=Do.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Do}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Rr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rr(t[n]/255)*255):t[n]=Rr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hv=0,Ko=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Fh(i[o].image)):s.push(Fh(i[o]))}else s=Fh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Fh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?sc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kv=0,dn=class r extends Cr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=ji,i=ji,s=fn,o=Wi,a=_i,A=Ar,l=r.DEFAULT_ANISOTROPY,c=Hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=zi(),this.name="",this.source=new Ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=A,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=wf;dn.DEFAULT_ANISOTROPY=1;var mt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,A=e.elements,l=A[0],c=A[4],u=A[8],h=A[1],f=A[5],g=A[9],m=A[2],p=A[6],d=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+m)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(f+1)/2,w=(d+1)/2,T=(c+h)/4,S=(u+m)/4,R=(g+p)/4;return M>_&&M>w?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=T/n,s=S/n):_>w?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=T/i,s=R/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=S/s,i=R/s),this.set(n,i,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-m)*(u-m)+(h-c)*(h-c));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-m)/y,this.z=(h-c)/y,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends Cr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new dn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ko(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tr=class extends oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cA=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let A=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o+0],f=s[o+1],g=s[o+2],m=s[o+3];if(a===0){e[t+0]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=m;return}if(u!==m||A!==h||l!==f||c!==g){let p=1-a,d=A*h+l*f+c*g+u*m,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let w=Math.sqrt(M),T=Math.atan2(w,d*y);p=Math.sin(p*T)/w,a=Math.sin(a*T)/w}let _=a*y;if(A=A*p+h*_,l=l*p+f*_,c=c*p+g*_,u=u*p+m*_,p===1-a){let w=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=w,l*=w,c*=w,u*=w}}e[t]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],A=n[i+1],l=n[i+2],c=n[i+3],u=s[o],h=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+c*u+A*f-l*h,e[t+1]=A*g+c*h+l*u-a*f,e[t+2]=l*g+c*f+a*h-A*u,e[t+3]=c*g-a*u-A*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,A=Math.sin,l=a(n/2),c=a(i/2),u=a(s/2),h=A(n/2),f=A(i/2),g=A(s/2);switch(o){case"XYZ":this._x=h*c*u+l*f*g,this._y=l*f*u-h*c*g,this._z=l*c*g+h*f*u,this._w=l*c*u-h*f*g;break;case"YXZ":this._x=h*c*u+l*f*g,this._y=l*f*u-h*c*g,this._z=l*c*g-h*f*u,this._w=l*c*u+h*f*g;break;case"ZXY":this._x=h*c*u-l*f*g,this._y=l*f*u+h*c*g,this._z=l*c*g+h*f*u,this._w=l*c*u-h*f*g;break;case"ZYX":this._x=h*c*u-l*f*g,this._y=l*f*u+h*c*g,this._z=l*c*g-h*f*u,this._w=l*c*u+h*f*g;break;case"YZX":this._x=h*c*u+l*f*g,this._y=l*f*u+h*c*g,this._z=l*c*g-h*f*u,this._w=l*c*u-h*f*g;break;case"XZY":this._x=h*c*u-l*f*g,this._y=l*f*u-h*c*g,this._z=l*c*g+h*f*u,this._w=l*c*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],A=t[9],l=t[2],c=t[6],u=t[10],h=n+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-A)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-A)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(A+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(A+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,A=t._y,l=t._z,c=t._w;return this._x=n*c+o*a+i*l-s*A,this._y=i*c+o*A+s*a-n*l,this._z=s*c+o*l+n*A-i*a,this._w=o*c-n*a-i*A-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let A=1-a*a;if(A<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(A),c=Math.atan2(l,a),u=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,A=e.w,l=2*(o*i-a*n),c=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+A*l+o*u-a*c,this.y=n+A*c+a*l-s*u,this.z=i+A*u+s*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,A=t.z;return this.x=i*A-s*a,this.y=s*o-n*A,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hh.copy(this).projectOnVector(e),this.sub(Hh)}reflect(e){return this.sub(Hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hh=new G,Zm=new Ci,on=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Il.copy(n.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ja),Ll.subVectors(this.max,ja),Bo.subVectors(e.a,ja),No.subVectors(e.b,ja),Oo.subVectors(e.c,ja),es.subVectors(No,Bo),ts.subVectors(Oo,No),Os.subVectors(Bo,Oo);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Os.z,Os.y,es.z,0,-es.x,ts.z,0,-ts.x,Os.z,0,-Os.x,-es.y,es.x,0,-ts.y,ts.x,0,-Os.y,Os.x,0];return!kh(t,Bo,No,Oo,Ll)||(t=[1,0,0,0,1,0,0,0,1],!kh(t,Bo,No,Oo,Ll))?!1:(Dl.crossVectors(es,ts),t=[Dl.x,Dl.y,Dl.z],kh(t,Bo,No,Oo,Ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yr=[new G,new G,new G,new G,new G,new G,new G,new G],Ui=new G,Il=new on,Bo=new G,No=new G,Oo=new G,es=new G,ts=new G,Os=new G,ja=new G,Ll=new G,Dl=new G,Us=new G;function kh(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Us.fromArray(r,s);let a=i.x*Math.abs(Us.x)+i.y*Math.abs(Us.y)+i.z*Math.abs(Us.z),A=e.dot(Us),l=t.dot(Us),c=n.dot(Us);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>a)return!1}return!0}var zv=new on,Qa=new G,zh=new G,ti=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);let t=Qa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Qa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(zh)),this.expandByPoint(Qa.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mr=new G,Vh=new G,Bl=new G,ns=new G,Gh=new G,Nl=new G,Wh=new G,Zs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mr.copy(this.origin).addScaledVector(this.direction,t),Mr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Vh.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Vh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Bl),a=ns.dot(this.direction),A=-ns.dot(Bl),l=ns.lengthSq(),c=Math.abs(1-o*o),u,h,f,g;if(c>0)if(u=o*A-a,h=o*a-A,g=s*c,u>=0)if(h>=-g)if(h<=g){let m=1/c;u*=m,h*=m,f=u*(u+o*h+2*a)+h*(o*u+h+2*A)+l}else h=s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;else h=-s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;else h<=-g?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-A),s),f=-u*u+h*(h+2*A)+l):h<=g?(u=0,h=Math.min(Math.max(-s,-A),s),f=h*(h+2*A)+l):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-A),s),f=-u*u+h*(h+2*A)+l);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Vh).addScaledVector(Bl,h),f}intersectSphere(e,t){Mr.subVectors(e.center,this.origin);let n=Mr.dot(this.direction),i=Mr.dot(Mr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-h.z)*u,A=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,A=(e.min.z-h.z)*u),n>A||a>i)||((a>n||n!==n)&&(n=a),(A<i||i!==i)&&(i=A),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mr)!==null}intersectTriangle(e,t,n,i,s){Gh.subVectors(t,e),Nl.subVectors(n,e),Wh.crossVectors(Gh,Nl);let o=this.direction.dot(Wh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let A=a*this.direction.dot(Nl.crossVectors(ns,Nl));if(A<0)return null;let l=a*this.direction.dot(Gh.cross(ns));if(l<0||A+l>o)return null;let c=-a*ns.dot(Wh);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class r{constructor(e,t,n,i,s,o,a,A,l,c,u,h,f,g,m,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,A,l,c,u,h,f,g,m,p)}set(e,t,n,i,s,o,a,A,l,c,u,h,f,g,m,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=s,d[5]=o,d[9]=a,d[13]=A,d[2]=l,d[6]=c,d[10]=u,d[14]=h,d[3]=f,d[7]=g,d[11]=m,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Uo.setFromMatrixColumn(e,0).length(),s=1/Uo.setFromMatrixColumn(e,1).length(),o=1/Uo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=o*c,f=o*u,g=a*c,m=a*u;t[0]=A*c,t[4]=-A*u,t[8]=l,t[1]=f+g*l,t[5]=h-m*l,t[9]=-a*A,t[2]=m-h*l,t[6]=g+f*l,t[10]=o*A}else if(e.order==="YXZ"){let h=A*c,f=A*u,g=l*c,m=l*u;t[0]=h+m*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*c,t[9]=-a,t[2]=f*a-g,t[6]=m+h*a,t[10]=o*A}else if(e.order==="ZXY"){let h=A*c,f=A*u,g=l*c,m=l*u;t[0]=h-m*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*c,t[9]=m-h*a,t[2]=-o*l,t[6]=a,t[10]=o*A}else if(e.order==="ZYX"){let h=o*c,f=o*u,g=a*c,m=a*u;t[0]=A*c,t[4]=g*l-f,t[8]=h*l+m,t[1]=A*u,t[5]=m*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*A,t[10]=o*A}else if(e.order==="YZX"){let h=o*A,f=o*l,g=a*A,m=a*l;t[0]=A*c,t[4]=m-h*u,t[8]=g*u+f,t[1]=u,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=f*u+g,t[10]=h-m*u}else if(e.order==="XZY"){let h=o*A,f=o*l,g=a*A,m=a*l;t[0]=A*c,t[4]=-u,t[8]=l*c,t[1]=h*u+m,t[5]=o*c,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*c,t[10]=m*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vv,e,Gv)}lookAt(e,t,n){let i=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),is.crossVectors(n,di),is.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),is.crossVectors(n,di)),is.normalize(),Ol.crossVectors(di,is),i[0]=is.x,i[4]=Ol.x,i[8]=di.x,i[1]=is.y,i[5]=Ol.y,i[9]=di.y,i[2]=is.z,i[6]=Ol.z,i[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],f=n[13],g=n[2],m=n[6],p=n[10],d=n[14],y=n[3],M=n[7],_=n[11],w=n[15],T=i[0],S=i[4],R=i[8],v=i[12],x=i[1],C=i[5],L=i[9],B=i[13],U=i[2],H=i[6],N=i[10],k=i[14],F=i[3],J=i[7],I=i[11],re=i[15];return s[0]=o*T+a*x+A*U+l*F,s[4]=o*S+a*C+A*H+l*J,s[8]=o*R+a*L+A*N+l*I,s[12]=o*v+a*B+A*k+l*re,s[1]=c*T+u*x+h*U+f*F,s[5]=c*S+u*C+h*H+f*J,s[9]=c*R+u*L+h*N+f*I,s[13]=c*v+u*B+h*k+f*re,s[2]=g*T+m*x+p*U+d*F,s[6]=g*S+m*C+p*H+d*J,s[10]=g*R+m*L+p*N+d*I,s[14]=g*v+m*B+p*k+d*re,s[3]=y*T+M*x+_*U+w*F,s[7]=y*S+M*C+_*H+w*J,s[11]=y*R+M*L+_*N+w*I,s[15]=y*v+M*B+_*k+w*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],A=e[9],l=e[13],c=e[2],u=e[6],h=e[10],f=e[14],g=e[3],m=e[7],p=e[11],d=e[15];return g*(+s*A*u-i*l*u-s*a*h+n*l*h+i*a*f-n*A*f)+m*(+t*A*f-t*l*h+s*o*h-i*o*f+i*l*c-s*A*c)+p*(+t*l*u-t*a*f-s*o*u+n*o*f+s*a*c-n*l*c)+d*(-i*a*c-t*A*u+t*a*h+i*o*u-n*o*h+n*A*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8],u=e[9],h=e[10],f=e[11],g=e[12],m=e[13],p=e[14],d=e[15],y=u*p*l-m*h*l+m*A*f-a*p*f-u*A*d+a*h*d,M=g*h*l-c*p*l-g*A*f+o*p*f+c*A*d-o*h*d,_=c*m*l-g*u*l+g*a*f-o*m*f-c*a*d+o*u*d,w=g*u*A-c*m*A-g*a*h+o*m*h+c*a*p-o*u*p,T=t*y+n*M+i*_+s*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=y*S,e[1]=(m*h*s-u*p*s-m*i*f+n*p*f+u*i*d-n*h*d)*S,e[2]=(a*p*s-m*A*s+m*i*l-n*p*l-a*i*d+n*A*d)*S,e[3]=(u*A*s-a*h*s-u*i*l+n*h*l+a*i*f-n*A*f)*S,e[4]=M*S,e[5]=(c*p*s-g*h*s+g*i*f-t*p*f-c*i*d+t*h*d)*S,e[6]=(g*A*s-o*p*s-g*i*l+t*p*l+o*i*d-t*A*d)*S,e[7]=(o*h*s-c*A*s+c*i*l-t*h*l-o*i*f+t*A*f)*S,e[8]=_*S,e[9]=(g*u*s-c*m*s-g*n*f+t*m*f+c*n*d-t*u*d)*S,e[10]=(o*m*s-g*a*s+g*n*l-t*m*l-o*n*d+t*a*d)*S,e[11]=(c*a*s-o*u*s-c*n*l+t*u*l+o*n*f-t*a*f)*S,e[12]=w*S,e[13]=(c*m*i-g*u*i+g*n*h-t*m*h-c*n*p+t*u*p)*S,e[14]=(g*a*i-o*m*i-g*n*A+t*m*A+o*n*p-t*a*p)*S,e[15]=(o*u*i-c*a*i+c*n*A-t*u*A-o*n*h+t*a*h)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,A=e.z,l=s*o,c=s*a;return this.set(l*o+n,l*a-i*A,l*A+i*a,0,l*a+i*A,c*a+n,c*A-i*o,0,l*A-i*a,c*A+i*o,s*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,A=t._w,l=s+s,c=o+o,u=a+a,h=s*l,f=s*c,g=s*u,m=o*c,p=o*u,d=a*u,y=A*l,M=A*c,_=A*u,w=n.x,T=n.y,S=n.z;return i[0]=(1-(m+d))*w,i[1]=(f+_)*w,i[2]=(g-M)*w,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(h+d))*T,i[6]=(p+y)*T,i[7]=0,i[8]=(g+M)*S,i[9]=(p-y)*S,i[10]=(1-(h+m))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Uo.set(i[0],i[1],i[2]).length(),o=Uo.set(i[4],i[5],i[6]).length(),a=Uo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Fi.copy(this);let l=1/s,c=1/o,u=1/a;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=c,Fi.elements[5]*=c,Fi.elements[6]*=c,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,t.setFromRotationMatrix(Fi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Qi){let A=this.elements,l=2*s/(t-e),c=2*s/(n-i),u=(t+e)/(t-e),h=(n+i)/(n-i),f,g;if(a===Qi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===lA)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=u,A[12]=0,A[1]=0,A[5]=c,A[9]=h,A[13]=0,A[2]=0,A[6]=0,A[10]=f,A[14]=g,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Qi){let A=this.elements,l=1/(t-e),c=1/(n-i),u=1/(o-s),h=(t+e)*l,f=(n+i)*c,g,m;if(a===Qi)g=(o+s)*u,m=-2*u;else if(a===lA)g=s*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=2*l,A[4]=0,A[8]=0,A[12]=-h,A[1]=0,A[5]=2*c,A[9]=0,A[13]=-f,A[2]=0,A[6]=0,A[10]=m,A[14]=-g,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Uo=new G,Fi=new Je,Vv=new G(0,0,0),Gv=new G(1,1,1),is=new G,Ol=new G,di=new G,Km=new Je,$m=new Ci,Gi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],A=i[1],l=i[5],c=i[9],u=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-At(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(A,s));break;case"ZYX":this._y=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(A,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(At(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Km,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $m.setFromEuler(this),this.setFromQuaternion($m,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var uA=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wv=0,Jm=new G,Fo=new Ci,br=new Je,Ul=new G,eA=new G,Xv=new G,qv=new Ci,jm=new G(1,0,0),Qm=new G(0,1,0),eg=new G(0,0,1),tg={type:"added"},Yv={type:"removed"},Ho={type:"childadded",child:null},Xh={type:"childremoved",child:null},Ot=class r extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new G,t=new Gi,n=new Ci,i=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new je}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uA,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fo.setFromAxisAngle(e,t),this.quaternion.multiply(Fo),this}rotateOnWorldAxis(e,t){return Fo.setFromAxisAngle(e,t),this.quaternion.premultiply(Fo),this}rotateX(e){return this.rotateOnAxis(jm,e)}rotateY(e){return this.rotateOnAxis(Qm,e)}rotateZ(e){return this.rotateOnAxis(eg,e)}translateOnAxis(e,t){return Jm.copy(e).applyQuaternion(this.quaternion),this.position.add(Jm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jm,e)}translateY(e){return this.translateOnAxis(Qm,e)}translateZ(e){return this.translateOnAxis(eg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ul.copy(e):Ul.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),eA.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(eA,Ul,this.up):br.lookAt(Ul,eA,this.up),this.quaternion.setFromRotationMatrix(br),i&&(br.extractRotation(i.matrixWorld),Fo.setFromRotationMatrix(br),this.quaternion.premultiply(Fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tg),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yv),Xh.child=e,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tg),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eA,e,Xv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eA,qv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];s(e.shapes,u)}else s(e.shapes,A)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,l=this.material.length;A<l;A++)a.push(s(e.materials,this.material[A]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];i.animations.push(s(e.animations,A))}}if(t){let a=o(e.geometries),A=o(e.materials),l=o(e.textures),c=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let A=[];for(let l in a){let c=a[l];delete c.metadata,A.push(c)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ot.DEFAULT_UP=new G(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=new G,Sr=new G,qh=new G,wr=new G,ko=new G,zo=new G,ng=new G,Yh=new G,Zh=new G,Kh=new G,$h=new mt,Jh=new mt,jh=new mt,os=class r{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hi.subVectors(e,t),i.cross(Hi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Hi.subVectors(i,t),Sr.subVectors(n,t),qh.subVectors(e,t);let o=Hi.dot(Hi),a=Hi.dot(Sr),A=Hi.dot(qh),l=Sr.dot(Sr),c=Sr.dot(qh),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,f=(l*A-a*c)*h,g=(o*c-a*A)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(e,t,n,i,s,o,a,A){return this.getBarycoord(e,t,n,i,wr)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(s,wr.x),A.addScaledVector(o,wr.y),A.addScaledVector(a,wr.z),A)}static getInterpolatedAttribute(e,t,n,i,s,o){return $h.setScalar(0),Jh.setScalar(0),jh.setScalar(0),$h.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,n),jh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector($h,s.x),o.addScaledVector(Jh,s.y),o.addScaledVector(jh,s.z),o}static isFrontFacing(e,t,n,i){return Hi.subVectors(n,t),Sr.subVectors(e,t),Hi.cross(Sr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),Hi.cross(Sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;ko.subVectors(i,n),zo.subVectors(s,n),Yh.subVectors(e,n);let A=ko.dot(Yh),l=zo.dot(Yh);if(A<=0&&l<=0)return t.copy(n);Zh.subVectors(e,i);let c=ko.dot(Zh),u=zo.dot(Zh);if(c>=0&&u<=c)return t.copy(i);let h=A*u-c*l;if(h<=0&&A>=0&&c<=0)return o=A/(A-c),t.copy(n).addScaledVector(ko,o);Kh.subVectors(e,s);let f=ko.dot(Kh),g=zo.dot(Kh);if(g>=0&&f<=g)return t.copy(s);let m=f*l-A*g;if(m<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(zo,a);let p=c*g-f*u;if(p<=0&&u-c>=0&&f-g>=0)return ng.subVectors(s,i),a=(u-c)/(u-c+(f-g)),t.copy(i).addScaledVector(ng,a);let d=1/(p+m+h);return o=m*d,a=h*d,t.copy(n).addScaledVector(ko,o).addScaledVector(zo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},g0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function Qh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=Hf(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Qh(o,s,e+1/3),this.g=Qh(o,s,e),this.b=Qh(o,s,e-1/3)}return ut.toWorkingColorSpace(this,i),this}setStyle(e,t=bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=g0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}copyLinearToSRGB(e){return this.r=qo(e.r),this.g=qo(e.g),this.b=qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return ut.fromWorkingColorSpace(Ln.copy(this),e),Math.round(At(Ln.r*255,0,255))*65536+Math.round(At(Ln.g*255,0,255))*256+Math.round(At(Ln.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(Ln.copy(this),t);let n=Ln.r,i=Ln.g,s=Ln.b,o=Math.max(n,i,s),a=Math.min(n,i,s),A,l,c=(a+o)/2;if(a===o)A=0,l=0;else{let u=o-a;switch(l=c<=.5?u/(o+a):u/(2-o-a),o){case n:A=(i-s)/u+(i<s?6:0);break;case i:A=(s-n)/u+2;break;case s:A=(n-i)/u+4;break}A/=6}return e.h=A,e.s=l,e.l=c,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=bt){ut.fromWorkingColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,i=Ln.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Fl);let n=aA(rs.h,Fl.h,t),i=aA(rs.s,Fl.s,t),s=aA(rs.l,Fl.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Xe;Xe.NAMES=g0;var Zv=0,ni=class extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Vs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ic&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ff&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let A=s[a];delete A.metadata,o.push(A)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mi=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new G,Hl=new at,Kv=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var hA=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fA=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xn=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$v=0,Ri=new Je,ef=new Ot,Vo=new G,pi=new on,tA=new on,hn=new G,an=class r extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?fA:hA)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return ef.lookAt(e),ef.updateMatrix(),this.applyMatrix4(ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vo).negate(),this.translate(Vo.x,Vo.y,Vo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];tA.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(pi.min,tA.min),pi.expandByPoint(hn),hn.addVectors(pi.max,tA.max),pi.expandByPoint(hn)):(pi.expandByPoint(tA.min),pi.expandByPoint(tA.max))}pi.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)hn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(hn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],A=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)hn.fromBufferAttribute(a,l),A&&(Vo.fromBufferAttribute(e,l),hn.add(Vo)),i=Math.max(i,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],A=[];for(let R=0;R<n.count;R++)a[R]=new G,A[R]=new G;let l=new G,c=new G,u=new G,h=new at,f=new at,g=new at,m=new G,p=new G;function d(R,v,x){l.fromBufferAttribute(n,R),c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,x),h.fromBufferAttribute(s,R),f.fromBufferAttribute(s,v),g.fromBufferAttribute(s,x),c.sub(l),u.sub(l),f.sub(h),g.sub(h);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(m.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(C),a[R].add(m),a[v].add(m),a[x].add(m),A[R].add(p),A[v].add(p),A[x].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,v=y.length;R<v;++R){let x=y[R],C=x.start,L=x.count;for(let B=C,U=C+L;B<U;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new G,_=new G,w=new G,T=new G;function S(R){w.fromBufferAttribute(i,R),T.copy(w);let v=a[R];M.copy(v),M.sub(w.multiplyScalar(w.dot(v))).normalize(),_.crossVectors(T,v);let C=_.dot(A[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,v=y.length;R<v;++R){let x=y[R],C=x.start,L=x.count;for(let B=C,U=C+L;B<U;B+=3)S(e.getX(B+0)),S(e.getX(B+1)),S(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new G,s=new G,o=new G,a=new G,A=new G,l=new G,c=new G,u=new G;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),m=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,p),c.subVectors(o,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,g),A.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),a.add(c),A.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,A.x,A.y,A.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,A){let l=a.array,c=a.itemSize,u=a.normalized,h=new l.constructor(A.length*c),f=0,g=0;for(let m=0,p=A.length;m<p;m++){a.isInterleavedBufferAttribute?f=A[m]*a.data.stride+a.offset:f=A[m]*c;for(let d=0;d<c;d++)h[g++]=l[f++]}return new wt(h,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let A=i[a],l=e(A,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let A=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],f=e(h,n);A.push(f)}t.morphAttributes[a]=A}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let l=n[A];e.data.attributes[A]=l.toJSON(e.data)}let i={},s=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];c.push(f.toJSON(e.data))}c.length>0&&(i[A]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,f=u.length;h<f;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ig=new Je,Fs=new Zs,kl=new ti,rg=new G,zl=new G,Vl=new G,Gl=new G,tf=new G,Wl=new G,sg=new G,Xl=new G,lt=class extends Ot{constructor(e=new an,t=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Wl.set(0,0,0);for(let A=0,l=s.length;A<l;A++){let c=a[A],u=s[A];c!==0&&(tf.fromBufferAttribute(u,e),o?Wl.addScaledVector(tf,c):Wl.addScaledVector(tf.sub(t),c))}t.add(Wl)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(s),Fs.copy(e.ray).recast(e.near),!(kl.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(kl,rg)===null||Fs.origin.distanceToSquared(rg)>(e.far-e.near)**2))&&(ig.copy(s).invert(),Fs.copy(e.ray).applyMatrix4(ig),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,A=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=h.length;g<m;g++){let p=h[g],d=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,w=M;_<w;_+=3){let T=a.getX(_),S=a.getX(_+1),R=a.getX(_+2);i=ql(this,d,e,n,l,c,u,T,S,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let p=g,d=m;p<d;p+=3){let y=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);i=ql(this,o,e,n,l,c,u,y,M,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(A!==void 0)if(Array.isArray(o))for(let g=0,m=h.length;g<m;g++){let p=h[g],d=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(A.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,w=M;_<w;_+=3){let T=_,S=_+1,R=_+2;i=ql(this,d,e,n,l,c,u,T,S,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),m=Math.min(A.count,f.start+f.count);for(let p=g,d=m;p<d;p+=3){let y=p,M=p+1,_=p+2;i=ql(this,o,e,n,l,c,u,y,M,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Jv(r,e,t,n,i,s,o,a){let A;if(e.side===Mn?A=n.intersectTriangle(o,s,i,!0,a):A=n.intersectTriangle(i,s,o,e.side===Vi,a),A===null)return null;Xl.copy(a),Xl.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Xl);return l<t.near||l>t.far?null:{distance:l,point:Xl.clone(),object:r}}function ql(r,e,t,n,i,s,o,a,A,l){r.getVertexPosition(a,zl),r.getVertexPosition(A,Vl),r.getVertexPosition(l,Gl);let c=Jv(r,e,t,n,zl,Vl,Gl,sg);if(c){let u=new G;os.getBarycoord(sg,zl,Vl,Gl,u),i&&(c.uv=os.getInterpolatedAttribute(i,a,A,l,u,new at)),s&&(c.uv1=os.getInterpolatedAttribute(s,a,A,l,u,new at)),o&&(c.normal=os.getInterpolatedAttribute(o,a,A,l,u,new G),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:A,c:l,normal:new G,materialIndex:0};os.getNormal(zl,Vl,Gl,h.normal),c.face=h,c.barycoord=u}return c}var As=class r extends an{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let A=[],l=[],c=[],u=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(A),this.setAttribute("position",new xn(l,3)),this.setAttribute("normal",new xn(c,3)),this.setAttribute("uv",new xn(u,2));function g(m,p,d,y,M,_,w,T,S,R,v){let x=_/S,C=w/R,L=_/2,B=w/2,U=T/2,H=S+1,N=R+1,k=0,F=0,J=new G;for(let I=0;I<N;I++){let re=I*C-B;for(let de=0;de<H;de++){let ye=de*x-L;J[m]=ye*y,J[p]=re*M,J[d]=U,l.push(J.x,J.y,J.z),J[m]=0,J[p]=0,J[d]=T>0?1:-1,c.push(J.x,J.y,J.z),u.push(de/S),u.push(1-I/R),k+=1}}for(let I=0;I<R;I++)for(let re=0;re<S;re++){let de=h+re+H*I,ye=h+re+H*(I+1),z=h+(re+1)+H*(I+1),Z=h+(re+1)+H*I;A.push(de,ye,Z),A.push(ye,z,Z),F+=6}a.addGroup(f,F,v),f+=F,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function io(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Dn(r){let e={};for(let t=0;t<r.length;t++){let n=io(r[t]);for(let i in n)e[i]=n[i]}return e}function jv(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function zf(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var _0={clone:io,merge:Dn},Qv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ey=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qv,this.fragmentShader=ey,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=jv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},dA=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new G,og=new at,ag=new at,jt=class extends dA{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oA*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(oA*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,og,ag),t.subVectors(ag,og)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oA*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/A,t-=o.offsetY*n/l,i*=o.width/A,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Go=-90,Wo=1,Ac=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new jt(Go,Wo,e,t);i.layers=this.layers,this.add(i);let s=new jt(Go,Wo,e,t);s.layers=this.layers,this.add(s);let o=new jt(Go,Wo,e,t);o.layers=this.layers,this.add(o);let a=new jt(Go,Wo,e,t);a.layers=this.layers,this.add(a);let A=new jt(Go,Wo,e,t);A.layers=this.layers,this.add(A);let l=new jt(Go,Wo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,A]=t;for(let l of t)this.remove(l);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===lA)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,A,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,A),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(u,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pA=class extends dn{constructor(e,t,n,i,s,o,a,A,l,c){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,n,i,s,o,a,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new pA(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new As(5,5,5),s=new Xn({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Ur});s.uniforms.tEquirect.value=t;let o=new lt(i,s),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=fn),new Ac(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Qt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},ty={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let m of e.hand.values()){let p=t.getJointPose(m,n),d=this._getHandJoint(l,m);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(A.matrix.fromArray(s.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,s.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(s.linearVelocity)):A.hasLinearVelocity=!1,s.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(s.angularVelocity)):A.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ty)))}return a!==null&&(a.visible=i!==null),A!==null&&(A.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var qn=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wn=new G,jo=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ki(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ag=new G,lg=new mt,cg=new mt,ny=new G,ug=new Je,Yl=new G,nf=new ti,hg=new Je,rf=new Zs,mA=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lf,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yl),this.boundingBox.expandByPoint(Yl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yl),this.boundingSphere.expandByPoint(Yl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nf.copy(this.boundingSphere),nf.applyMatrix4(i),e.ray.intersectsSphere(nf)!==!1&&(hg.copy(i).invert(),rf.copy(e.ray).applyMatrix4(hg),!(this.boundingBox!==null&&rf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===t0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;lg.fromBufferAttribute(i.attributes.skinIndex,e),cg.fromBufferAttribute(i.attributes.skinWeight,e),Ag.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=cg.getComponent(s);if(o!==0){let a=lg.getComponent(s);ug.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ny.copy(Ag).applyMatrix4(ug),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Qo=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ks=class extends dn{constructor(e=null,t=1,n=1,i,s,o,a,A,l=vn,c=vn,u,h){super(null,o,a,A,l,c,i,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fg=new Je,iy=new Je,gA=class r{constructor(e=[],t=[]){this.uuid=zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:iy;fg.multiplyMatrices(a,t[s]),fg.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ks(t,e,e,_i,Ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Qo),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ls=class extends wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xo=new Je,dg=new Je,Zl=[],pg=new on,ry=new Je,nA=new lt,iA=new ti,_A=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ry)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xo),pg.copy(e.boundingBox).applyMatrix4(Xo),this.boundingBox.union(pg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xo),iA.copy(e.boundingSphere).applyMatrix4(Xo),this.boundingSphere.union(iA)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(nA.geometry=this.geometry,nA.material=this.material,nA.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),iA.copy(this.boundingSphere),iA.applyMatrix4(n),e.ray.intersectsSphere(iA)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Xo),dg.multiplyMatrices(n,Xo),nA.matrixWorld=dg,nA.raycast(e,Zl);for(let o=0,a=Zl.length;o<a;o++){let A=Zl[o];A.instanceId=s,A.object=this,t.push(A)}Zl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(i*this.count),i,this.count,oa,Ii));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,A=i*e;s[A]=a,s.set(n,A+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sf=new G,sy=new G,oy=new je,Ji=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=sf.subVectors(n,t).cross(sy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||oy.getNormalMatrix(e),i=this.coplanarPoint(sf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new ti,Kl=new G,ea=class{constructor(e=new Ji,t=new Ji,n=new Ji,i=new Ji,s=new Ji,o=new Ji){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qi){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],A=i[3],l=i[4],c=i[5],u=i[6],h=i[7],f=i[8],g=i[9],m=i[10],p=i[11],d=i[12],y=i[13],M=i[14],_=i[15];if(n[0].setComponents(A-s,h-l,p-f,_-d).normalize(),n[1].setComponents(A+s,h+l,p+f,_+d).normalize(),n[2].setComponents(A+o,h+c,p+g,_+y).normalize(),n[3].setComponents(A-o,h-c,p-g,_-y).normalize(),n[4].setComponents(A-a,h-u,p-m,_-M).normalize(),t===Qi)n[5].setComponents(A+a,h+u,p+m,_+M).normalize();else if(t===lA)n[5].setComponents(a,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Kl.x=i.normal.x>0?e.max.x:e.min.x,Kl.y=i.normal.y>0?e.max.y:e.min.y,Kl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class extends ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cc=new G,uc=new G,mg=new Je,rA=new Zs,$l=new ti,of=new G,gg=new G,$s=class extends Ot{constructor(e=new an,t=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)cc.fromBufferAttribute(t,i-1),uc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=cc.distanceTo(uc);e.setAttribute("lineDistance",new xn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(i),$l.radius+=s,e.ray.intersectsSphere($l)===!1)return;mg.copy(i).invert(),rA.copy(e.ray).applyMatrix4(mg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),A=a*a,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let m=f,p=g-1;m<p;m+=l){let d=c.getX(m),y=c.getX(m+1),M=Jl(this,e,rA,A,d,y,m);M&&t.push(M)}if(this.isLineLoop){let m=c.getX(g-1),p=c.getX(f),d=Jl(this,e,rA,A,m,p,g-1);d&&t.push(d)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let m=f,p=g-1;m<p;m+=l){let d=Jl(this,e,rA,A,m,m+1,m);d&&t.push(d)}if(this.isLineLoop){let m=Jl(this,e,rA,A,g-1,f,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Jl(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(cc.fromBufferAttribute(a,i),uc.fromBufferAttribute(a,s),t.distanceSqToSegment(cc,uc,of,gg)>n)return;of.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(of);if(!(l<e.near||l>e.far))return{distance:l,point:gg.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var _g=new G,xg=new G,cs=class extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)_g.fromBufferAttribute(t,i),xg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_g.distanceTo(xg);e.setAttribute("lineDistance",new xn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xA=class extends $s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ta=class extends ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vg=new Je,df=new Zs,jl=new ti,Ql=new G,Ir=class extends Ot{constructor(e=new an,t=new ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(i),jl.radius+=s,e.ray.intersectsSphere(jl)===!1)return;vg.copy(i).invert(),df.copy(e.ray).applyMatrix4(vg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),A=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=h,m=f;g<m;g++){let p=l.getX(g);Ql.fromBufferAttribute(u,p),yg(Ql,p,A,i,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=h,m=f;g<m;g++)Ql.fromBufferAttribute(u,g),yg(Ql,g,A,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function yg(r,e,t,n,i,s,o){let a=df.distanceSqToPoint(r);if(a<t){let A=new G;df.closestPointToPoint(r,A),A.applyMatrix4(n);let l=i.ray.origin.distanceTo(A);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var vA=class extends dn{constructor(e,t,n,i,s,o,a,A,l,c=zs){if(c!==zs&&c!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===zs&&(n=hs),n===void 0&&c===Ws&&(n=no),super(null,i,s,o,a,A,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:vn,this.minFilter=A!==void 0?A:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ko(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var yA=class r extends an{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),A=Math.floor(i),l=a+1,c=A+1,u=e/a,h=t/A,f=[],g=[],m=[],p=[];for(let d=0;d<c;d++){let y=d*h-o;for(let M=0;M<l;M++){let _=M*u-s;g.push(_,-y,0),m.push(0,0,1),p.push(M/a),p.push(1-d/A)}}for(let d=0;d<A;d++)for(let y=0;y<a;y++){let M=y+l*d,_=y+l*(d+1),w=y+1+l*(d+1),T=y+1+l*d;f.push(M,_,T),f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new xn(g,3)),this.setAttribute("normal",new xn(m,3)),this.setAttribute("uv",new xn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var ii=class extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Of,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ri=class extends ii{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hc=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ec(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ay(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ay(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Mg(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let A=0;A!==e;++A)i[o++]=r[a+A]}return i}function x0(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Lr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let A=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends Lr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cf,endingEnd:cf}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],A=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case uf:s=e,a=2*t-n;break;case hf:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case uf:o=e,A=2*n-t;break;case hf:o=1,A=n+i[1]-i[0];break;default:o=e-1,A=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(A-n),this._offsetPrev=s*c,this._offsetNext=o*c}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),m=g*g,p=m*g,d=-h*p+2*h*m-h*g,y=(1+h)*p+(-1.5-2*h)*m+(-.5+h)*g+1,M=(-1-f)*p+(1.5+f)*m+.5*g,_=f*p-f*m;for(let w=0;w!==a;++w)s[w]=d*o[c+w]+y*o[l+w]+M*o[A+w]+_*o[u+w];return s}},pc=class extends Lr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==a;++h)s[h]=o[l+h]*u+o[A+h]*c;return s}},mc=class extends Lr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ec(t,this.TimeBufferType),this.values=ec(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ec(e.times,Array),values:ec(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,A),e=!1;break}if(o!==null&&o>A){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,A,o),e=!1;break}o=A}if(i!==void 0&&ay(i))for(let a=0,A=i.length;a!==A;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===tc,s=e.length-1,o=1;for(let a=1;a<s;++a){let A=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(i)A=!0;else{let u=a*n,h=u-n,f=u+n;for(let g=0;g!==n;++g){let m=t[u+g];if(m!==t[h+g]||m!==t[f+g]){A=!0;break}}}if(A){if(a!==o){e[o]=e[a];let u=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,A=o*n,l=0;l!==n;++l)t[A+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=qs;var Dr=class extends gi{constructor(e,t,n){super(e,t,n)}};Dr.prototype.ValueTypeName="bool";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=Xs;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var MA=class extends gi{};MA.prototype.ValueTypeName="color";var nr=class extends gi{};nr.prototype.ValueTypeName="number";var gc=class extends Lr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Ci.slerpFlat(s,0,o,l-a,o,l,A);return s}},ir=class extends gi{InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends gi{constructor(e,t,n){super(e,t,n)}};Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Xs;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends gi{};rr.prototype.ValueTypeName="vector";var bA=class{constructor(e="",t=-1,n=[],i=n0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(cy(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(gi.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let A=[],l=[];A.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let c=Ay(A);A=Mg(A,1,c),l=Mg(l,1,c),!i&&A[0]===0&&(A.push(s),l.push(l[0])),o.push(new nr(".morphTargetInfluences["+t[a].name+"]",A,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,A=e.length;a<A;a++){let l=e[a],c=l.name.match(s);if(c&&c.length>1){let u=c[1],h=i[u];h||(i[u]=h=[]),h.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,h,f,g,m){if(f.length!==0){let p=[],d=[];x0(f,p,d,g),p.length!==0&&m.push(new u(h,p,d))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,A=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let m=0;m<h[g].morphTargets.length;m++)f[h[g].morphTargets[m]]=-1;for(let m in f){let p=[],d=[];for(let y=0;y!==h[g].morphTargets.length;++y){let M=h[g];p.push(M.time),d.push(M.morphTarget===m?1:0)}i.push(new nr(".morphTargetInfluence["+m+"]",p,d))}A=f.length*o}else{let f=".bones["+t[u].name+"]";n(rr,f+".position",h,"pos",i),n(ir,f+".quaternion",h,"rot",i),n(rr,f+".scale",h,"scl",i)}}return i.length===0?null:new this(s,A,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ly(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return nr;case"vector":case"vector2":case"vector3":case"vector4":return rr;case"color":return MA;case"quaternion":return ir;case"bool":case"boolean":return Dr;case"string":return Br}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function cy(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ly(r.type);if(r.times===void 0){let t=[],n=[];x0(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Er={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},_c=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,A,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,o,a),s=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},v0=new _c,sr=class{constructor(e){this.manager=e!==void 0?e:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr={},pf=class extends Error{constructor(e,t){super(e),this.response=t}},na=class extends sr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Er.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Tr[e]!==void 0){Tr[e].push({onLoad:t,onProgress:n,onError:i});return}Tr[e]=[],Tr[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,A=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=Tr[e],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,m=0,p=new ReadableStream({start(d){y();function y(){u.read().then(({done:M,value:_})=>{if(M)d.close();else{m+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:m,total:f});for(let T=0,S=c.length;T<S;T++){let R=c[T];R.onProgress&&R.onProgress(w)}d.enqueue(_),y()}},M=>{d.error(M)})}}});return new Response(p)}else throw new pf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(A){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Er.add(e,l);let c=Tr[e];delete Tr[e];for(let u=0,h=c.length;u<h;u++){let f=c[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let c=Tr[e];if(c===void 0)throw this.manager.itemError(e),l;delete Tr[e];for(let u=0,h=c.length;u<h;u++){let f=c[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var xc=class extends sr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Er.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Zo("img");function A(){c(),Er.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){c(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){a.removeEventListener("load",A,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var SA=class extends sr{constructor(e){super(e)}load(e,t,n,i){let s=new dn,o=new xc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},us=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Nr=class extends us{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},af=new Je,bg=new G,Sg=new G,wA=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bg.setFromMatrixPosition(e.matrixWorld),t.position.copy(bg),Sg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sg),t.updateMatrixWorld(),af.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(af),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(af)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mf=class extends wA{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ys*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},TA=class extends us{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new mf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wg=new Je,sA=new G,Af=new G,gf=class extends wA{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),sA.setFromMatrixPosition(e.matrixWorld),n.position.copy(sA),Af.copy(n.position),Af.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Af),n.updateMatrixWorld(),i.makeTranslation(-sA.x,-sA.y,-sA.z),wg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wg)}},Js=class extends us{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yn=class extends dA{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,A=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=c*this.view.offsetY,A=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,A,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_f=class extends wA{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yt=class extends us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new _f}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},EA=class extends us{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Or=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var RA=class extends sr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Er.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let A=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Er.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Er.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Er.add(e,A),s.manager.itemStart(e)}};var vc=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Vf="\\[\\]\\.:\\/",uy=new RegExp("["+Vf+"]","g"),Gf="[^"+Vf+"]",hy="[^"+Vf.replace("\\.","")+"]",fy=/((?:WC+[\/:])*)/.source.replace("WC",Gf),dy=/(WCOD+)?/.source.replace("WCOD",hy),py=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gf),my=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gf),gy=new RegExp("^"+fy+dy+py+my+"$"),_y=["material","materials","bones","map"],xf=class{constructor(e,t,n){let i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uy,"")}static parseTrackName(e){let t=gy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);_y.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let A=n(a.children);if(A)return A}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=xf;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BT=new Float32Array(1);function Wf(r,e,t,n){let i=xy(n);switch(t){case Cf:return r*e;case If:return r*e;case Lf:return r*e*2;case oa:return r*e/i.components*i.byteLength;case Bc:return r*e/i.components*i.byteLength;case Df:return r*e*2/i.components*i.byteLength;case Nc:return r*e*2/i.components*i.byteLength;case Pf:return r*e*3/i.components*i.byteLength;case _i:return r*e*4/i.components*i.byteLength;case Oc:return r*e*4/i.components*i.byteLength;case PA:case IA:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case LA:case DA:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fc:case kc:return Math.max(r,16)*Math.max(e,8)/4;case Uc:case Hc:return Math.max(r,8)*Math.max(e,8)/2;case zc:case Vc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Gc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case qc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case $c:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case jc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case eu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case tu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case nu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case iu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case BA:case ru:case su:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Bf:case ou:return Math.ceil(r/4)*Math.ceil(e/4)*8;case au:case Au:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xy(r){switch(r){case Ar:case Tf:return{byteLength:1,components:1};case ra:case Ef:case sa:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case hs:case Ic:case Ii:return{byteLength:4,components:1};case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function W0(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function yy(r){let e=new WeakMap;function t(a,A){let l=a.array,c=a.usage,u=l.byteLength,h=r.createBuffer();r.bindBuffer(A,h),r.bufferData(A,l,c),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,A,l){let c=A.array,u=A.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,c);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){let g=u[h],m=u[f];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++h,u[h]=m)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){let m=u[f];r.bufferSubData(l,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}A.clearUpdateRanges()}A.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let A=e.get(a);A&&(r.deleteBuffer(A.buffer),e.delete(a))}function o(a,A){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,A));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,A),l.version=a.version}}return{get:i,remove:s,update:o}}var My=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,by=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ty=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ey=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ry=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Py=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Iy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ly=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,By=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ny=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Oy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,qy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ky=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,iM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,AM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,dM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_M=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,vM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,MM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,CM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,IM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,OM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,FM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,WM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,XM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ZM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$M=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,JM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ib=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ob=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ab=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ab=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ub=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,db=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Pb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ob=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ub=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,qb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$b=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,eS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:My,alphahash_pars_fragment:by,alphamap_fragment:Sy,alphamap_pars_fragment:wy,alphatest_fragment:Ty,alphatest_pars_fragment:Ey,aomap_fragment:Ry,aomap_pars_fragment:Cy,batching_pars_vertex:Py,batching_vertex:Iy,begin_vertex:Ly,beginnormal_vertex:Dy,bsdfs:By,iridescence_fragment:Ny,bumpmap_pars_fragment:Oy,clipping_planes_fragment:Uy,clipping_planes_pars_fragment:Fy,clipping_planes_pars_vertex:Hy,clipping_planes_vertex:ky,color_fragment:zy,color_pars_fragment:Vy,color_pars_vertex:Gy,color_vertex:Wy,common:Xy,cube_uv_reflection_fragment:qy,defaultnormal_vertex:Yy,displacementmap_pars_vertex:Zy,displacementmap_vertex:Ky,emissivemap_fragment:$y,emissivemap_pars_fragment:Jy,colorspace_fragment:jy,colorspace_pars_fragment:Qy,envmap_fragment:eM,envmap_common_pars_fragment:tM,envmap_pars_fragment:nM,envmap_pars_vertex:iM,envmap_physical_pars_fragment:dM,envmap_vertex:rM,fog_vertex:sM,fog_pars_vertex:oM,fog_fragment:aM,fog_pars_fragment:AM,gradientmap_pars_fragment:lM,lightmap_pars_fragment:cM,lights_lambert_fragment:uM,lights_lambert_pars_fragment:hM,lights_pars_begin:fM,lights_toon_fragment:pM,lights_toon_pars_fragment:mM,lights_phong_fragment:gM,lights_phong_pars_fragment:_M,lights_physical_fragment:xM,lights_physical_pars_fragment:vM,lights_fragment_begin:yM,lights_fragment_maps:MM,lights_fragment_end:bM,logdepthbuf_fragment:SM,logdepthbuf_pars_fragment:wM,logdepthbuf_pars_vertex:TM,logdepthbuf_vertex:EM,map_fragment:RM,map_pars_fragment:CM,map_particle_fragment:PM,map_particle_pars_fragment:IM,metalnessmap_fragment:LM,metalnessmap_pars_fragment:DM,morphinstance_vertex:BM,morphcolor_vertex:NM,morphnormal_vertex:OM,morphtarget_pars_vertex:UM,morphtarget_vertex:FM,normal_fragment_begin:HM,normal_fragment_maps:kM,normal_pars_fragment:zM,normal_pars_vertex:VM,normal_vertex:GM,normalmap_pars_fragment:WM,clearcoat_normal_fragment_begin:XM,clearcoat_normal_fragment_maps:qM,clearcoat_pars_fragment:YM,iridescence_pars_fragment:ZM,opaque_fragment:KM,packing:$M,premultiplied_alpha_fragment:JM,project_vertex:jM,dithering_fragment:QM,dithering_pars_fragment:eb,roughnessmap_fragment:tb,roughnessmap_pars_fragment:nb,shadowmap_pars_fragment:ib,shadowmap_pars_vertex:rb,shadowmap_vertex:sb,shadowmask_pars_fragment:ob,skinbase_vertex:ab,skinning_pars_vertex:Ab,skinning_vertex:lb,skinnormal_vertex:cb,specularmap_fragment:ub,specularmap_pars_fragment:hb,tonemapping_fragment:fb,tonemapping_pars_fragment:db,transmission_fragment:pb,transmission_pars_fragment:mb,uv_pars_fragment:gb,uv_pars_vertex:_b,uv_vertex:xb,worldpos_vertex:vb,background_vert:yb,background_frag:Mb,backgroundCube_vert:bb,backgroundCube_frag:Sb,cube_vert:wb,cube_frag:Tb,depth_vert:Eb,depth_frag:Rb,distanceRGBA_vert:Cb,distanceRGBA_frag:Pb,equirect_vert:Ib,equirect_frag:Lb,linedashed_vert:Db,linedashed_frag:Bb,meshbasic_vert:Nb,meshbasic_frag:Ob,meshlambert_vert:Ub,meshlambert_frag:Fb,meshmatcap_vert:Hb,meshmatcap_frag:kb,meshnormal_vert:zb,meshnormal_frag:Vb,meshphong_vert:Gb,meshphong_frag:Wb,meshphysical_vert:Xb,meshphysical_frag:qb,meshtoon_vert:Yb,meshtoon_frag:Zb,points_vert:Kb,points_frag:$b,shadow_vert:Jb,shadow_frag:jb,sprite_vert:Qb,sprite_frag:eS},ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},lr={basic:{uniforms:Dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Dn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Dn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Dn([ve.points,ve.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Dn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Dn([ve.common,ve.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Dn([ve.sprite,ve.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:Dn([ve.common,ve.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Dn([ve.lights,ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};lr.physical={uniforms:Dn([lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var lu={r:0,b:0,g:0},ro=new Gi,tS=new Je;function nS(r,e,t,n,i,s,o){let a=new Xe(0),A=s===!0?0:1,l,c,u=null,h=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function m(M){let _=!1,w=g(M);w===null?d(a,A):w&&w.isColor&&(d(w,1),_=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(M,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===CA)?(c===void 0&&(c=new lt(new As(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:io(lr.backgroundCube.uniforms),vertexShader:lr.backgroundCube.vertexShader,fragmentShader:lr.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ro.copy(_.backgroundRotation),ro.x*=-1,ro.y*=-1,ro.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tS.makeRotationFromEuler(ro)),c.material.toneMapped=ut.getTransfer(w.colorSpace)!==St,(u!==w||h!==w.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=w,h=w.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new lt(new yA(2,2),new Xn({name:"BackgroundMaterial",uniforms:io(lr.background.uniforms),vertexShader:lr.background.vertexShader,fragmentShader:lr.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ut.getTransfer(w.colorSpace)!==St,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||h!==w.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=w,h=w.version,f=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,_){M.getRGB(lu,zf(r)),n.buffers.color.setClear(lu.r,lu.g,lu.b,_,o)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),A=_,d(a,A)},getClearAlpha:function(){return A},setClearAlpha:function(M){A=M,d(a,A)},render:m,addToRenderList:p,dispose:y}}function iS(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(x,C,L,B,U){let H=!1,N=u(B,L,C);s!==N&&(s=N,l(s.object)),H=f(x,B,L,U),H&&g(x,B,L,U),U!==null&&e.update(U,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(x,C,L,B),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function A(){return r.createVertexArray()}function l(x){return r.bindVertexArray(x)}function c(x){return r.deleteVertexArray(x)}function u(x,C,L){let B=L.wireframe===!0,U=n[x.id];U===void 0&&(U={},n[x.id]=U);let H=U[C.id];H===void 0&&(H={},U[C.id]=H);let N=H[B];return N===void 0&&(N=h(A()),H[B]=N),N}function h(x){let C=[],L=[],B=[];for(let U=0;U<t;U++)C[U]=0,L[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:B,object:x,attributes:{},index:null}}function f(x,C,L,B){let U=s.attributes,H=C.attributes,N=0,k=L.getAttributes();for(let F in k)if(k[F].location>=0){let I=U[F],re=H[F];if(re===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(re=x.instanceColor)),I===void 0||I.attribute!==re||re&&I.data!==re.data)return!0;N++}return s.attributesNum!==N||s.index!==B}function g(x,C,L,B){let U={},H=C.attributes,N=0,k=L.getAttributes();for(let F in k)if(k[F].location>=0){let I=H[F];I===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(I=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(I=x.instanceColor));let re={};re.attribute=I,I&&I.data&&(re.data=I.data),U[F]=re,N++}s.attributes=U,s.attributesNum=N,s.index=B}function m(){let x=s.newAttributes;for(let C=0,L=x.length;C<L;C++)x[C]=0}function p(x){d(x,0)}function d(x,C){let L=s.newAttributes,B=s.enabledAttributes,U=s.attributeDivisors;L[x]=1,B[x]===0&&(r.enableVertexAttribArray(x),B[x]=1),U[x]!==C&&(r.vertexAttribDivisor(x,C),U[x]=C)}function y(){let x=s.newAttributes,C=s.enabledAttributes;for(let L=0,B=C.length;L<B;L++)C[L]!==x[L]&&(r.disableVertexAttribArray(L),C[L]=0)}function M(x,C,L,B,U,H,N){N===!0?r.vertexAttribIPointer(x,C,L,U,H):r.vertexAttribPointer(x,C,L,B,U,H)}function _(x,C,L,B){m();let U=B.attributes,H=L.getAttributes(),N=C.defaultAttributeValues;for(let k in H){let F=H[k];if(F.location>=0){let J=U[k];if(J===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(J=x.instanceColor)),J!==void 0){let I=J.normalized,re=J.itemSize,de=e.get(J);if(de===void 0)continue;let ye=de.buffer,z=de.type,Z=de.bytesPerElement,Q=z===r.INT||z===r.UNSIGNED_INT||J.gpuType===Ic;if(J.isInterleavedBufferAttribute){let ie=J.data,pe=ie.stride,Ie=J.offset;if(ie.isInstancedInterleavedBuffer){for(let Me=0;Me<F.locationSize;Me++)d(F.location+Me,ie.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Me=0;Me<F.locationSize;Me++)p(F.location+Me);r.bindBuffer(r.ARRAY_BUFFER,ye);for(let Me=0;Me<F.locationSize;Me++)M(F.location+Me,re/F.locationSize,z,I,pe*Z,(Ie+re/F.locationSize*Me)*Z,Q)}else{if(J.isInstancedBufferAttribute){for(let ie=0;ie<F.locationSize;ie++)d(F.location+ie,J.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<F.locationSize;ie++)p(F.location+ie);r.bindBuffer(r.ARRAY_BUFFER,ye);for(let ie=0;ie<F.locationSize;ie++)M(F.location+ie,re/F.locationSize,z,I,re*Z,re/F.locationSize*ie*Z,Q)}}else if(N!==void 0){let I=N[k];if(I!==void 0)switch(I.length){case 2:r.vertexAttrib2fv(F.location,I);break;case 3:r.vertexAttrib3fv(F.location,I);break;case 4:r.vertexAttrib4fv(F.location,I);break;default:r.vertexAttrib1fv(F.location,I)}}}}y()}function w(){R();for(let x in n){let C=n[x];for(let L in C){let B=C[L];for(let U in B)c(B[U].object),delete B[U];delete C[L]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;let C=n[x.id];for(let L in C){let B=C[L];for(let U in B)c(B[U].object),delete B[U];delete C[L]}delete n[x.id]}function S(x){for(let C in n){let L=n[C];if(L[x.id]===void 0)continue;let B=L[x.id];for(let U in B)c(B[U].object),delete B[U];delete L[x.id]}}function R(){v(),o=!0,s!==i&&(s=i,l(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:m,enableAttribute:p,disableUnusedAttributes:y}}function rS(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,n,1)}function A(l,c,u,h){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],c[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,c,0,h,0,u);let g=0;for(let m=0;m<u;m++)g+=c[m]*h[m];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=A}function sS(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==_i&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let R=S===sa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ar&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ii&&!R)}function A(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=A(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),d=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function oS(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Ji,a=new je,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||i;return i=h,n=u.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let g=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,d=r.get(u);if(!i||g===null||g.length===0||s&&!p)s?c(null):l();else{let y=s?0:n,M=y*4,_=d.clippingState||null;A.value=_,_=c(g,h,M,f);for(let w=0;w!==M;++w)_[w]=t[w];d.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function l(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,h,f,g){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=A.value,g!==!0||p===null){let d=f+m*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,_=f;M!==m;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}A.value=p,A.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}function aS(r){let e=new WeakMap;function t(o,a){return a===Rc?o.mapping=Qs:a===Cc&&(o.mapping=eo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rc||a===Cc)if(e.has(o)){let A=e.get(o).texture;return t(A,o.mapping)}else{let A=o.image;if(A&&A.height>0){let l=new lc(A.height);return l.fromEquirectangularTexture(r,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let A=e.get(a);A!==void 0&&(e.delete(a),A.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var la=4,y0=[.125,.215,.35,.446,.526,.582],ao=20,Xf=new Yn,M0=new Xe,qf=null,Yf=0,Zf=0,Kf=!1,oo=(1+Math.sqrt(5))/2,Aa=1/oo,b0=[new G(-oo,Aa,0),new G(oo,Aa,0),new G(-Aa,0,oo),new G(Aa,0,oo),new G(0,oo,-Aa),new G(0,oo,Aa),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],AS=new G,ua=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=AS}=s;qf=this._renderer.getRenderTarget(),Yf=this._renderer.getActiveCubeFace(),Zf=this._renderer.getActiveMipmapLevel(),Kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let A=this._allocateTargets();return A.depthBuffer=!0,this._sceneToCubeUV(e,n,i,A,a),t>0&&this._blur(A,0,0,t),this._applyPMREM(A),this._cleanup(A),A}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=T0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=w0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qf,Yf,Zf),this._renderer.xr.enabled=Kf,e.scissorTest=!1,cu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qf=this._renderer.getRenderTarget(),Yf=this._renderer.getActiveCubeFace(),Zf=this._renderer.getActiveMipmapLevel(),Kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:sa,format:_i,colorSpace:yn,depthBuffer:!1},i=S0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=S0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lS(s)),this._blurMaterial=cS(s,e,t)}return i}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Xf)}_sceneToCubeUV(e,t,n,i,s){let A=new jt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(M0),u.toneMapping=Fr,u.autoClear=!1;let g=new mi({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),m=new lt(new As,g),p=!1,d=e.background;d?d.isColor&&(g.color.copy(d),e.background=null,p=!0):(g.color.copy(M0),p=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(A.up.set(0,l[y],0),A.position.set(s.x,s.y,s.z),A.lookAt(s.x+c[y],s.y,s.z)):M===1?(A.up.set(0,0,l[y]),A.position.set(s.x,s.y,s.z),A.lookAt(s.x,s.y+c[y],s.z)):(A.up.set(0,l[y],0),A.position.set(s.x,s.y,s.z),A.lookAt(s.x,s.y,s.z+c[y]));let _=this._cubeSize;cu(i,M*_,y>2?_:0,_,_),u.setRenderTarget(i),p&&u.render(m,A),u.render(e,A)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Qs||e.mapping===eo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=T0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=w0());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let A=this._cubeSize;cu(t,0,0,3*A,2*A),n.setRenderTarget(t),n.render(o,Xf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=b0[(i-s-1)%b0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let A=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new lt(this._lodPlanes[i],l),h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ao-1),m=s/g,p=isFinite(s)?1+Math.floor(c*m):ao;p>ao&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ao}`);let d=[],y=0;for(let S=0;S<ao;++S){let R=S/m,v=Math.exp(-R*R/2);d.push(v),S===0?y+=v:S<p&&(y+=2*v)}for(let S=0;S<d.length;S++)d[S]=d[S]/y;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-n;let _=this._sizeLods[i],w=3*_*(i>M-la?i-M+la:0),T=4*(this._cubeSize-_);cu(t,w,T,3*_,2*_),A.setRenderTarget(t),A.render(u,Xf)}};function lS(r){let e=[],t=[],n=[],i=r,s=r-la+1+y0.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let A=1/a;o>r-la?A=y0[o-r+la-1]:o===0&&(A=0),n.push(A);let l=1/(a-2),c=-l,u=1+l,h=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,m=3,p=2,d=1,y=new Float32Array(m*g*f),M=new Float32Array(p*g*f),_=new Float32Array(d*g*f);for(let T=0;T<f;T++){let S=T%3*2/3-1,R=T>2?0:-1,v=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];y.set(v,m*g*T),M.set(h,p*g*T);let x=[T,T,T,T,T,T];_.set(x,d*g*T)}let w=new an;w.setAttribute("position",new wt(y,m)),w.setAttribute("uv",new wt(M,p)),w.setAttribute("faceIndex",new wt(_,d)),e.push(w),i>la&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function S0(r,e,t){let n=new tr(r,e,t);return n.texture.mapping=CA,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cu(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function cS(r,e,t){let n=new Float32Array(ao),i=new G(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:ao,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function w0(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function T0(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function sd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function uS(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let A=a.mapping,l=A===Rc||A===Cc,c=A===Qs||A===eo;if(l||c){let u=e.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new ua(r)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||c&&f&&i(f)?(t===null&&(t=new ua(r)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let A=0,l=6;for(let c=0;c<l;c++)a[c]!==void 0&&A++;return A===l}function s(a){let A=a.target;A.removeEventListener("dispose",s);let l=e.get(A);l!==void 0&&(e.delete(A),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function hS(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function fS(r,e,t,n){let i={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function A(u){let h=u.attributes;for(let f in h)e.update(h[f],r.ARRAY_BUFFER)}function l(u){let h=[],f=u.index,g=u.attributes.position,m=0;if(f!==null){let y=f.array;m=f.version;for(let M=0,_=y.length;M<_;M+=3){let w=y[M+0],T=y[M+1],S=y[M+2];h.push(w,T,T,S,S,w)}}else if(g!==void 0){let y=g.array;m=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let w=M+0,T=M+1,S=M+2;h.push(w,T,T,S,S,w)}}else return;let p=new(kf(h)?fA:hA)(h,1);p.version=m;let d=s.get(u);d&&e.remove(d),s.set(u,p)}function c(u){let h=s.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:A,getWireframeAttribute:c}}function dS(r,e,t){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function A(h,f){r.drawElements(n,f,s,h*o),t.update(f,n,1)}function l(h,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,h*o,g),t.update(f,n,g))}function c(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,g);let p=0;for(let d=0;d<g;d++)p+=f[d];t.update(p,n,1)}function u(h,f,g,m){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)l(h[d]/o,f[d],m[d]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,m,0,g);let d=0;for(let y=0;y<g;y++)d+=f[y]*m[y];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=A,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function pS(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function mS(r,e,t){let n=new WeakMap,i=new mt;function s(o,a,A){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(a);if(h===void 0||h.count!==u){let v=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let _=a.attributes.position.count*M,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*w*4*u),S=new cA(T,_,w,u);S.type=Ii,S.needsUpdate=!0;let R=M*4;for(let x=0;x<u;x++){let C=p[x],L=d[x],B=y[x],U=_*w*4*x;for(let H=0;H<C.count;H++){let N=H*R;f===!0&&(i.fromBufferAttribute(C,H),T[U+N+0]=i.x,T[U+N+1]=i.y,T[U+N+2]=i.z,T[U+N+3]=0),g===!0&&(i.fromBufferAttribute(L,H),T[U+N+4]=i.x,T[U+N+5]=i.y,T[U+N+6]=i.z,T[U+N+7]=0),m===!0&&(i.fromBufferAttribute(B,H),T[U+N+8]=i.x,T[U+N+9]=i.y,T[U+N+10]=i.z,T[U+N+11]=B.itemSize===4?i.w:1)}}h={count:u,texture:S,size:new at(_,w)},n.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let g=a.morphTargetsRelative?1:1-f;A.getUniforms().setValue(r,"morphTargetBaseInfluence",g),A.getUniforms().setValue(r,"morphTargetInfluences",l)}A.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),A.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function gS(r,e,t,n){let i=new WeakMap;function s(A){let l=n.render.frame,c=A.geometry,u=e.get(A,c);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),A.isInstancedMesh&&(A.hasEventListener("dispose",a)===!1&&A.addEventListener("dispose",a),i.get(A)!==l&&(t.update(A.instanceMatrix,r.ARRAY_BUFFER),A.instanceColor!==null&&t.update(A.instanceColor,r.ARRAY_BUFFER),i.set(A,l))),A.isSkinnedMesh){let h=A.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return u}function o(){i=new WeakMap}function a(A){let l=A.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var X0=new dn,E0=new vA(1,1),q0=new cA,Y0=new ac,Z0=new pA,R0=[],C0=[],P0=new Float32Array(16),I0=new Float32Array(9),L0=new Float32Array(4);function ha(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=R0[i];if(s===void 0&&(s=new Float32Array(i),R0[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function An(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function ln(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function hu(r,e){let t=C0[e];t===void 0&&(t=new Int32Array(e),C0[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function _S(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function xS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;r.uniform2fv(this.addr,e),ln(t,e)}}function vS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;r.uniform3fv(this.addr,e),ln(t,e)}}function yS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;r.uniform4fv(this.addr,e),ln(t,e)}}function MS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(An(t,n))return;L0.set(n),r.uniformMatrix2fv(this.addr,!1,L0),ln(t,n)}}function bS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(An(t,n))return;I0.set(n),r.uniformMatrix3fv(this.addr,!1,I0),ln(t,n)}}function SS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(An(t,n))return;P0.set(n),r.uniformMatrix4fv(this.addr,!1,P0),ln(t,n)}}function wS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function TS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;r.uniform2iv(this.addr,e),ln(t,e)}}function ES(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;r.uniform3iv(this.addr,e),ln(t,e)}}function RS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;r.uniform4iv(this.addr,e),ln(t,e)}}function CS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function PS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;r.uniform2uiv(this.addr,e),ln(t,e)}}function IS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;r.uniform3uiv(this.addr,e),ln(t,e)}}function LS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;r.uniform4uiv(this.addr,e),ln(t,e)}}function DS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(E0.compareFunction=Uf,s=E0):s=X0,t.setTexture2D(e||s,i)}function BS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Y0,i)}function NS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Z0,i)}function OS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||q0,i)}function US(r){switch(r){case 5126:return _S;case 35664:return xS;case 35665:return vS;case 35666:return yS;case 35674:return MS;case 35675:return bS;case 35676:return SS;case 5124:case 35670:return wS;case 35667:case 35671:return TS;case 35668:case 35672:return ES;case 35669:case 35673:return RS;case 5125:return CS;case 36294:return PS;case 36295:return IS;case 36296:return LS;case 35678:case 36198:case 36298:case 36306:case 35682:return DS;case 35679:case 36299:case 36307:return BS;case 35680:case 36300:case 36308:case 36293:return NS;case 36289:case 36303:case 36311:case 36292:return OS}}function FS(r,e){r.uniform1fv(this.addr,e)}function HS(r,e){let t=ha(e,this.size,2);r.uniform2fv(this.addr,t)}function kS(r,e){let t=ha(e,this.size,3);r.uniform3fv(this.addr,t)}function zS(r,e){let t=ha(e,this.size,4);r.uniform4fv(this.addr,t)}function VS(r,e){let t=ha(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function GS(r,e){let t=ha(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function WS(r,e){let t=ha(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function XS(r,e){r.uniform1iv(this.addr,e)}function qS(r,e){r.uniform2iv(this.addr,e)}function YS(r,e){r.uniform3iv(this.addr,e)}function ZS(r,e){r.uniform4iv(this.addr,e)}function KS(r,e){r.uniform1uiv(this.addr,e)}function $S(r,e){r.uniform2uiv(this.addr,e)}function JS(r,e){r.uniform3uiv(this.addr,e)}function jS(r,e){r.uniform4uiv(this.addr,e)}function QS(r,e,t){let n=this.cache,i=e.length,s=hu(t,i);An(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||X0,s[o])}function ew(r,e,t){let n=this.cache,i=e.length,s=hu(t,i);An(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Y0,s[o])}function tw(r,e,t){let n=this.cache,i=e.length,s=hu(t,i);An(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Z0,s[o])}function nw(r,e,t){let n=this.cache,i=e.length,s=hu(t,i);An(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||q0,s[o])}function iw(r){switch(r){case 5126:return FS;case 35664:return HS;case 35665:return kS;case 35666:return zS;case 35674:return VS;case 35675:return GS;case 35676:return WS;case 5124:case 35670:return XS;case 35667:case 35671:return qS;case 35668:case 35672:return YS;case 35669:case 35673:return ZS;case 5125:return KS;case 36294:return $S;case 36295:return JS;case 36296:return jS;case 35678:case 36198:case 36298:case 36306:case 35682:return QS;case 35679:case 36299:case 36307:return ew;case 35680:case 36300:case 36308:case 36293:return tw;case 36289:case 36303:case 36311:case 36292:return nw}}var Jf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=US(t.type)}},jf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iw(t.type)}},Qf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},$f=/(\w+)(\])?(\[|\.)?/g;function D0(r,e){r.seq.push(e),r.map[e.id]=e}function rw(r,e,t){let n=r.name,i=n.length;for($f.lastIndex=0;;){let s=$f.exec(n),o=$f.lastIndex,a=s[1],A=s[2]==="]",l=s[3];if(A&&(a=a|0),l===void 0||l==="["&&o+2===i){D0(t,l===void 0?new Jf(a,r,e):new jf(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Qf(a),D0(t,u)),t=u}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);rw(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],A=n[a.id];A.needsUpdate!==!1&&a.setValue(e,A.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function B0(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var sw=37297,ow=0;function aw(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var N0=new je;function Aw(r){ut._getMatrix(N0,ut.workingColorSpace,r);let e=`mat3( ${N0.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(r)){case AA:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function O0(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+aw(r.getShaderSource(e),o)}else return i}function lw(r,e){let t=Aw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cw(r,e){let t;switch(e){case Kg:t="Linear";break;case $g:t="Reinhard";break;case Jg:t="Cineon";break;case ar:t="ACESFilmic";break;case Qg:t="AgX";break;case e0:t="Neutral";break;case jg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uu=new G;function uw(){ut.getLuminanceCoefficients(uu);let r=uu.x.toFixed(4),e=uu.y.toFixed(4),t=uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(OA).join(`
`)}function fw(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dw(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function OA(r){return r!==""}function U0(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function F0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pw=/^[ \t]*#include +<([\w\d./]+)>/gm;function ed(r){return r.replace(pw,gw)}var mw=new Map;function gw(r,e){let t=nt[e];if(t===void 0){let n=mw.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ed(t)}var _w=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H0(r){return r.replace(_w,xw)}function xw(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function k0(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vw(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===yf?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Rg?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===or&&(e="SHADOWMAP_TYPE_VSM"),e}function yw(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Qs:case eo:e="ENVMAP_TYPE_CUBE";break;case CA:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mw(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case eo:e="ENVMAP_MODE_REFRACTION";break}return e}function bw(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Sf:e="ENVMAP_BLENDING_MULTIPLY";break;case Yg:e="ENVMAP_BLENDING_MIX";break;case Zg:e="ENVMAP_BLENDING_ADD";break}return e}function Sw(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ww(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,A=vw(t),l=yw(t),c=Mw(t),u=bw(t),h=Sw(t),f=hw(t),g=fw(s),m=i.createProgram(),p,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(OA).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(OA).join(`
`),d.length>0&&(d+=`
`)):(p=[k0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(OA).join(`
`),d=[k0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?nt.tonemapping_pars_fragment:"",t.toneMapping!==Fr?cw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,lw("linearToOutputTexel",t.outputColorSpace),uw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(OA).join(`
`)),o=ed(o),o=U0(o,t),o=F0(o,t),a=ed(a),a=U0(a,t),a=F0(a,t),o=H0(o),a=H0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=y+p+o,_=y+d+a,w=B0(i,i.VERTEX_SHADER,M),T=B0(i,i.FRAGMENT_SHADER,_);i.attachShader(m,w),i.attachShader(m,T),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(C){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(m).trim(),B=i.getShaderInfoLog(w).trim(),U=i.getShaderInfoLog(T).trim(),H=!0,N=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,w,T);else{let k=O0(i,w,"vertex"),F=O0(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+k+`
`+F)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(B===""||U==="")&&(N=!1);N&&(C.diagnostics={runnable:H,programLog:L,vertexShader:{log:B,prefix:p},fragmentShader:{log:U,prefix:d}})}i.deleteShader(w),i.deleteShader(T),R=new ca(i,m),v=dw(i,m)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(m,sw)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ow++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}var Tw=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nd(e),t.set(e,n)),n}},nd=class{constructor(e){this.id=Tw++,this.code=e,this.usedTimes=0}};function Ew(r,e,t,n,i,s,o){let a=new uA,A=new td,l=new Set,c=[],u=i.logarithmicDepthBuffer,h=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,x,C,L,B){let U=L.fog,H=B.geometry,N=v.isMeshStandardMaterial?L.environment:null,k=(v.isMeshStandardMaterial?t:e).get(v.envMap||N),F=k&&k.mapping===CA?k.image.height:null,J=g[v.type];v.precision!==null&&(f=i.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let I=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,re=I!==void 0?I.length:0,de=0;H.morphAttributes.position!==void 0&&(de=1),H.morphAttributes.normal!==void 0&&(de=2),H.morphAttributes.color!==void 0&&(de=3);let ye,z,Z,Q;if(J){let be=lr[J];ye=be.vertexShader,z=be.fragmentShader}else ye=v.vertexShader,z=v.fragmentShader,A.update(v),Z=A.getVertexShaderID(v),Q=A.getFragmentShaderID(v);let ie=r.getRenderTarget(),pe=r.state.buffers.depth.getReversed(),Ie=B.isInstancedMesh===!0,Me=B.isBatchedMesh===!0,Le=!!v.map,He=!!v.matcap,se=!!k,D=!!v.aoMap,qe=!!v.lightMap,Pe=!!v.bumpMap,q=!!v.normalMap,Se=!!v.displacementMap,it=!!v.emissiveMap,me=!!v.metalnessMap,P=!!v.roughnessMap,b=v.anisotropy>0,W=v.clearcoat>0,$=v.dispersion>0,ee=v.iridescence>0,te=v.sheen>0,Ae=v.transmission>0,le=b&&!!v.anisotropyMap,ue=W&&!!v.clearcoatMap,Ve=W&&!!v.clearcoatNormalMap,ae=W&&!!v.clearcoatRoughnessMap,ce=ee&&!!v.iridescenceMap,Fe=ee&&!!v.iridescenceThicknessMap,Ue=te&&!!v.sheenColorMap,we=te&&!!v.sheenRoughnessMap,Qe=!!v.specularMap,Ge=!!v.specularColorMap,ft=!!v.specularIntensityMap,O=Ae&&!!v.transmissionMap,fe=Ae&&!!v.thicknessMap,j=!!v.gradientMap,ne=!!v.alphaMap,he=v.alphaTest>0,ge=!!v.alphaHash,We=!!v.extensions,dt=Fr;v.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(dt=r.toneMapping);let kt={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:ye,fragmentShader:z,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Me,batchingColor:Me&&B._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&B.instanceColor!==null,instancingMorph:Ie&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ie===null?r.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:yn,alphaToCoverage:!!v.alphaToCoverage,map:Le,matcap:He,envMap:se,envMapMode:se&&k.mapping,envMapCubeUVHeight:F,aoMap:D,lightMap:qe,bumpMap:Pe,normalMap:q,displacementMap:h&&Se,emissiveMap:it,normalMapObjectSpace:q&&v.normalMapType===s0,normalMapTangentSpace:q&&v.normalMapType===Of,metalnessMap:me,roughnessMap:P,anisotropy:b,anisotropyMap:le,clearcoat:W,clearcoatMap:ue,clearcoatNormalMap:Ve,clearcoatRoughnessMap:ae,dispersion:$,iridescence:ee,iridescenceMap:ce,iridescenceThicknessMap:Fe,sheen:te,sheenColorMap:Ue,sheenRoughnessMap:we,specularMap:Qe,specularColorMap:Ge,specularIntensityMap:ft,transmission:Ae,transmissionMap:O,thicknessMap:fe,gradientMap:j,opaque:v.transparent===!1&&v.blending===Vs&&v.alphaToCoverage===!1,alphaMap:ne,alphaTest:he,alphaHash:ge,combine:v.combine,mapUv:Le&&m(v.map.channel),aoMapUv:D&&m(v.aoMap.channel),lightMapUv:qe&&m(v.lightMap.channel),bumpMapUv:Pe&&m(v.bumpMap.channel),normalMapUv:q&&m(v.normalMap.channel),displacementMapUv:Se&&m(v.displacementMap.channel),emissiveMapUv:it&&m(v.emissiveMap.channel),metalnessMapUv:me&&m(v.metalnessMap.channel),roughnessMapUv:P&&m(v.roughnessMap.channel),anisotropyMapUv:le&&m(v.anisotropyMap.channel),clearcoatMapUv:ue&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:we&&m(v.sheenRoughnessMap.channel),specularMapUv:Qe&&m(v.specularMap.channel),specularColorMapUv:Ge&&m(v.specularColorMap.channel),specularIntensityMapUv:ft&&m(v.specularIntensityMap.channel),transmissionMapUv:O&&m(v.transmissionMap.channel),thicknessMapUv:fe&&m(v.thicknessMap.channel),alphaMapUv:ne&&m(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(q||b),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(Le||ne),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pe,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:de,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:dt,decodeVideoTexture:Le&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:it&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pi,flipSided:v.side===Mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:We&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&v.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function d(v){let x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)x.push(C),x.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(y(x,v),M(x,v),x.push(r.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function y(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function M(v,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let x=g[v.type],C;if(x){let L=lr[x];C=_0.clone(L.uniforms)}else C=v.uniforms;return C}function w(v,x){let C;for(let L=0,B=c.length;L<B;L++){let U=c[L];if(U.cacheKey===x){C=U,++C.usedTimes;break}}return C===void 0&&(C=new ww(r,x,v,s),c.push(C)),C}function T(v){if(--v.usedTimes===0){let x=c.indexOf(v);c[x]=c[c.length-1],c.pop(),v.destroy()}}function S(v){A.remove(v)}function R(){A.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:S,programs:c,dispose:R}}function Rw(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,A){r.get(o)[a]=A}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Cw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function z0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function V0(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,h,f,g,m,p){let d=r[e];return d===void 0?(d={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:m,group:p},r[e]=d):(d.id=u.id,d.object=u,d.geometry=h,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=m,d.group=p),e++,d}function a(u,h,f,g,m,p){let d=o(u,h,f,g,m,p);f.transmission>0?n.push(d):f.transparent===!0?i.push(d):t.push(d)}function A(u,h,f,g,m,p){let d=o(u,h,f,g,m,p);f.transmission>0?n.unshift(d):f.transparent===!0?i.unshift(d):t.unshift(d)}function l(u,h){t.length>1&&t.sort(u||Cw),n.length>1&&n.sort(h||z0),i.length>1&&i.sort(h||z0)}function c(){for(let u=e,h=r.length;u<h;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:A,finish:c,sort:l}}function Pw(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new V0,r.set(n,[o])):i>=s.length?(o=new V0,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Iw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Xe};break;case"SpotLight":t={position:new G,direction:new G,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new G,halfWidth:new G,halfHeight:new G};break}return r[e.id]=t,t}}}function Lw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Dw=0;function Bw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Nw(r){let e=new Iw,t=Lw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let i=new G,s=new Je,o=new Je;function a(l){let c=0,u=0,h=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,m=0,p=0,d=0,y=0,M=0,_=0,w=0,T=0,S=0;l.sort(Bw);for(let v=0,x=l.length;v<x;v++){let C=l[v],L=C.color,B=C.intensity,U=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=L.r*B,u+=L.g*B,h+=L.b*B;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],B);S++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,F=t.get(C);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=N,f++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(L).multiplyScalar(B),N.distance=U,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[m]=N;let k=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,k.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[m]=k.matrix,C.castShadow){let F=t.get(C);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,n.spotShadow[m]=F,n.spotShadowMap[m]=H,_++}m++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(L).multiplyScalar(B),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=N,p++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let k=C.shadow,F=t.get(C);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,F.shadowCameraNear=k.camera.near,F.shadowCameraFar=k.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=N,g++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(B),N.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[d]=N,d++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=h;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==m||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=m,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,R.directionalLength=f,R.pointLength=g,R.spotLength=m,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=S,n.version=Dw++)}function A(l,c){let u=0,h=0,f=0,g=0,m=0,p=c.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let M=l[d];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(M.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),m++}}}return{setup:a,setupView:A,state:n}}function G0(r){let e=new Nw(r),t=[],n=[];function i(c){l.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function A(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:A,pushLight:s,pushShadow:o}}function Ow(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new G0(r),e.set(i,[a])):s>=o.length?(a=new G0(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Uw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Hw(r,e,t){let n=new ea,i=new at,s=new at,o=new mt,a=new hc({depthPacking:r0}),A=new fc,l={},c=t.maxTextureSize,u={[Vi]:Mn,[Mn]:Vi,[Pi]:Pi},h=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Uw,fragmentShader:Fw}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new an;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new lt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let d=this.type;this.render=function(T,S,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let v=r.getRenderTarget(),x=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Ur),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=d!==or&&this.type===or,U=d===or&&this.type!==or;for(let H=0,N=T.length;H<N;H++){let k=T[H],F=k.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let J=F.getFrameExtents();if(i.multiply(J),s.copy(F.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/J.x),i.x=s.x*J.x,F.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/J.y),i.y=s.y*J.y,F.mapSize.y=s.y)),F.map===null||B===!0||U===!0){let re=this.type!==or?{minFilter:vn,magFilter:vn}:{};F.map!==null&&F.map.dispose(),F.map=new tr(i.x,i.y,re),F.map.texture.name=k.name+".shadowMap",F.camera.updateProjectionMatrix()}r.setRenderTarget(F.map),r.clear();let I=F.getViewportCount();for(let re=0;re<I;re++){let de=F.getViewport(re);o.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),L.viewport(o),F.updateMatrices(k,re),n=F.getFrustum(),_(S,R,F.camera,k,this.type)}F.isPointLightShadow!==!0&&this.type===or&&y(F,R),F.needsUpdate=!1}d=this.type,p.needsUpdate=!1,r.setRenderTarget(v,x,C)};function y(T,S){let R=e.update(m);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new tr(i.x,i.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(S,null,R,h,m,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(S,null,R,f,m,null)}function M(T,S,R,v){let x=null,C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)x=C;else if(x=R.isPointLight===!0?A:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let L=x.uuid,B=S.uuid,U=l[L];U===void 0&&(U={},l[L]=U);let H=U[B];H===void 0&&(H=x.clone(),U[B]=H,S.addEventListener("dispose",w)),x=H}if(x.visible=S.visible,x.wireframe=S.wireframe,v===or?x.side=S.shadowSide!==null?S.shadowSide:S.side:x.side=S.shadowSide!==null?S.shadowSide:u[S.side],x.alphaMap=S.alphaMap,x.alphaTest=S.alphaTest,x.map=S.map,x.clipShadows=S.clipShadows,x.clippingPlanes=S.clippingPlanes,x.clipIntersection=S.clipIntersection,x.displacementMap=S.displacementMap,x.displacementScale=S.displacementScale,x.displacementBias=S.displacementBias,x.wireframeLinewidth=S.wireframeLinewidth,x.linewidth=S.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let L=r.properties.get(x);L.light=R}return x}function _(T,S,R,v,x){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===or)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let B=e.update(T),U=T.material;if(Array.isArray(U)){let H=B.groups;for(let N=0,k=H.length;N<k;N++){let F=H[N],J=U[F.materialIndex];if(J&&J.visible){let I=M(T,J,v,x);T.onBeforeShadow(r,T,S,R,B,I,F),r.renderBufferDirect(R,null,B,I,T,F),T.onAfterShadow(r,T,S,R,B,I,F)}}}else if(U.visible){let H=M(T,U,v,x);T.onBeforeShadow(r,T,S,R,B,H,null),r.renderBufferDirect(R,null,B,H,T,null),T.onAfterShadow(r,T,S,R,B,H,null)}}let L=T.children;for(let B=0,U=L.length;B<U;B++)_(L[B],S,R,v,x)}function w(T){T.target.removeEventListener("dispose",w);for(let R in l){let v=l[R],x=T.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}var kw={[yc]:Mc,[bc]:Tc,[Sc]:Ec,[Gs]:wc,[Mc]:yc,[Tc]:bc,[Ec]:Sc,[wc]:Gs};function zw(r,e){function t(){let O=!1,fe=new mt,j=null,ne=new mt(0,0,0,0);return{setMask:function(he){j!==he&&!O&&(r.colorMask(he,he,he,he),j=he)},setLocked:function(he){O=he},setClear:function(he,ge,We,dt,kt){kt===!0&&(he*=dt,ge*=dt,We*=dt),fe.set(he,ge,We,dt),ne.equals(fe)===!1&&(r.clearColor(he,ge,We,dt),ne.copy(fe))},reset:function(){O=!1,j=null,ne.set(-1,0,0,0)}}}function n(){let O=!1,fe=!1,j=null,ne=null,he=null;return{setReversed:function(ge){if(fe!==ge){let We=e.get("EXT_clip_control");fe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let dt=he;he=null,this.setClear(dt)}fe=ge},getReversed:function(){return fe},setTest:function(ge){ge?ie(r.DEPTH_TEST):pe(r.DEPTH_TEST)},setMask:function(ge){j!==ge&&!O&&(r.depthMask(ge),j=ge)},setFunc:function(ge){if(fe&&(ge=kw[ge]),ne!==ge){switch(ge){case yc:r.depthFunc(r.NEVER);break;case Mc:r.depthFunc(r.ALWAYS);break;case bc:r.depthFunc(r.LESS);break;case Gs:r.depthFunc(r.LEQUAL);break;case Sc:r.depthFunc(r.EQUAL);break;case wc:r.depthFunc(r.GEQUAL);break;case Tc:r.depthFunc(r.GREATER);break;case Ec:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ne=ge}},setLocked:function(ge){O=ge},setClear:function(ge){he!==ge&&(fe&&(ge=1-ge),r.clearDepth(ge),he=ge)},reset:function(){O=!1,j=null,ne=null,he=null,fe=!1}}}function i(){let O=!1,fe=null,j=null,ne=null,he=null,ge=null,We=null,dt=null,kt=null;return{setTest:function(be){O||(be?ie(r.STENCIL_TEST):pe(r.STENCIL_TEST))},setMask:function(be){fe!==be&&!O&&(r.stencilMask(be),fe=be)},setFunc:function(be,De,et){(j!==be||ne!==De||he!==et)&&(r.stencilFunc(be,De,et),j=be,ne=De,he=et)},setOp:function(be,De,et){(ge!==be||We!==De||dt!==et)&&(r.stencilOp(be,De,et),ge=be,We=De,dt=et)},setLocked:function(be){O=be},setClear:function(be){kt!==be&&(r.clearStencil(be),kt=be)},reset:function(){O=!1,fe=null,j=null,ne=null,he=null,ge=null,We=null,dt=null,kt=null}}}let s=new t,o=new n,a=new i,A=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,f=[],g=null,m=!1,p=null,d=null,y=null,M=null,_=null,w=null,T=null,S=new Xe(0,0,0),R=0,v=!1,x=null,C=null,L=null,B=null,U=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=k>=2);let J=null,I={},re=r.getParameter(r.SCISSOR_BOX),de=r.getParameter(r.VIEWPORT),ye=new mt().fromArray(re),z=new mt().fromArray(de);function Z(O,fe,j,ne){let he=new Uint8Array(4),ge=r.createTexture();r.bindTexture(O,ge),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let We=0;We<j;We++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(fe,0,r.RGBA,1,1,ne,0,r.RGBA,r.UNSIGNED_BYTE,he):r.texImage2D(fe+We,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,he);return ge}let Q={};Q[r.TEXTURE_2D]=Z(r.TEXTURE_2D,r.TEXTURE_2D,1),Q[r.TEXTURE_CUBE_MAP]=Z(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[r.TEXTURE_2D_ARRAY]=Z(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Q[r.TEXTURE_3D]=Z(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(r.DEPTH_TEST),o.setFunc(Gs),Pe(!1),q(vf),ie(r.CULL_FACE),D(Ur);function ie(O){c[O]!==!0&&(r.enable(O),c[O]=!0)}function pe(O){c[O]!==!1&&(r.disable(O),c[O]=!1)}function Ie(O,fe){return u[O]!==fe?(r.bindFramebuffer(O,fe),u[O]=fe,O===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=fe),O===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=fe),!0):!1}function Me(O,fe){let j=f,ne=!1;if(O){j=h.get(fe),j===void 0&&(j=[],h.set(fe,j));let he=O.textures;if(j.length!==he.length||j[0]!==r.COLOR_ATTACHMENT0){for(let ge=0,We=he.length;ge<We;ge++)j[ge]=r.COLOR_ATTACHMENT0+ge;j.length=he.length,ne=!0}}else j[0]!==r.BACK&&(j[0]=r.BACK,ne=!0);ne&&r.drawBuffers(j)}function Le(O){return g!==O?(r.useProgram(O),g=O,!0):!1}let He={[as]:r.FUNC_ADD,[Pg]:r.FUNC_SUBTRACT,[Ig]:r.FUNC_REVERSE_SUBTRACT};He[Lg]=r.MIN,He[Dg]=r.MAX;let se={[Bg]:r.ZERO,[Ng]:r.ONE,[Og]:r.SRC_COLOR,[nc]:r.SRC_ALPHA,[Vg]:r.SRC_ALPHA_SATURATE,[kg]:r.DST_COLOR,[Fg]:r.DST_ALPHA,[Ug]:r.ONE_MINUS_SRC_COLOR,[ic]:r.ONE_MINUS_SRC_ALPHA,[zg]:r.ONE_MINUS_DST_COLOR,[Hg]:r.ONE_MINUS_DST_ALPHA,[Gg]:r.CONSTANT_COLOR,[Wg]:r.ONE_MINUS_CONSTANT_COLOR,[Xg]:r.CONSTANT_ALPHA,[qg]:r.ONE_MINUS_CONSTANT_ALPHA};function D(O,fe,j,ne,he,ge,We,dt,kt,be){if(O===Ur){m===!0&&(pe(r.BLEND),m=!1);return}if(m===!1&&(ie(r.BLEND),m=!0),O!==Cg){if(O!==p||be!==v){if((d!==as||_!==as)&&(r.blendEquation(r.FUNC_ADD),d=as,_=as),be)switch(O){case Vs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case js:r.blendFunc(r.ONE,r.ONE);break;case Mf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bf:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Vs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case js:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Mf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bf:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,M=null,w=null,T=null,S.set(0,0,0),R=0,p=O,v=be}return}he=he||fe,ge=ge||j,We=We||ne,(fe!==d||he!==_)&&(r.blendEquationSeparate(He[fe],He[he]),d=fe,_=he),(j!==y||ne!==M||ge!==w||We!==T)&&(r.blendFuncSeparate(se[j],se[ne],se[ge],se[We]),y=j,M=ne,w=ge,T=We),(dt.equals(S)===!1||kt!==R)&&(r.blendColor(dt.r,dt.g,dt.b,kt),S.copy(dt),R=kt),p=O,v=!1}function qe(O,fe){O.side===Pi?pe(r.CULL_FACE):ie(r.CULL_FACE);let j=O.side===Mn;fe&&(j=!j),Pe(j),O.blending===Vs&&O.transparent===!1?D(Ur):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let ne=O.stencilWrite;a.setTest(ne),ne&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),it(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(r.SAMPLE_ALPHA_TO_COVERAGE):pe(r.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(O){x!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),x=O)}function q(O){O!==Tg?(ie(r.CULL_FACE),O!==C&&(O===vf?r.cullFace(r.BACK):O===Eg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):pe(r.CULL_FACE),C=O}function Se(O){O!==L&&(N&&r.lineWidth(O),L=O)}function it(O,fe,j){O?(ie(r.POLYGON_OFFSET_FILL),(B!==fe||U!==j)&&(r.polygonOffset(fe,j),B=fe,U=j)):pe(r.POLYGON_OFFSET_FILL)}function me(O){O?ie(r.SCISSOR_TEST):pe(r.SCISSOR_TEST)}function P(O){O===void 0&&(O=r.TEXTURE0+H-1),J!==O&&(r.activeTexture(O),J=O)}function b(O,fe,j){j===void 0&&(J===null?j=r.TEXTURE0+H-1:j=J);let ne=I[j];ne===void 0&&(ne={type:void 0,texture:void 0},I[j]=ne),(ne.type!==O||ne.texture!==fe)&&(J!==j&&(r.activeTexture(j),J=j),r.bindTexture(O,fe||Q[O]),ne.type=O,ne.texture=fe)}function W(){let O=I[J];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $(){try{r.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{r.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{r.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{r.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{r.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{r.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{r.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{r.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{r.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Fe(){try{r.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(O){ye.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),ye.copy(O))}function we(O){z.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),z.copy(O))}function Qe(O,fe){let j=l.get(fe);j===void 0&&(j=new WeakMap,l.set(fe,j));let ne=j.get(O);ne===void 0&&(ne=r.getUniformBlockIndex(fe,O.name),j.set(O,ne))}function Ge(O,fe){let ne=l.get(fe).get(O);A.get(fe)!==ne&&(r.uniformBlockBinding(fe,ne,O.__bindingPointIndex),A.set(fe,ne))}function ft(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},J=null,I={},u={},h=new WeakMap,f=[],g=null,m=!1,p=null,d=null,y=null,M=null,_=null,w=null,T=null,S=new Xe(0,0,0),R=0,v=!1,x=null,C=null,L=null,B=null,U=null,ye.set(0,0,r.canvas.width,r.canvas.height),z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ie,disable:pe,bindFramebuffer:Ie,drawBuffers:Me,useProgram:Le,setBlending:D,setMaterial:qe,setFlipSided:Pe,setCullFace:q,setLineWidth:Se,setPolygonOffset:it,setScissorTest:me,activeTexture:P,bindTexture:b,unbindTexture:W,compressedTexImage2D:$,compressedTexImage3D:ee,texImage2D:ce,texImage3D:Fe,updateUBOMapping:Qe,uniformBlockBinding:Ge,texStorage2D:Ve,texStorage3D:ae,texSubImage2D:te,texSubImage3D:Ae,compressedTexSubImage2D:le,compressedTexSubImage3D:ue,scissor:Ue,viewport:we,reset:ft}}function Vw(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,c=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):Zo("canvas")}function m(P,b,W){let $=1,ee=me(P);if((ee.width>W||ee.height>W)&&($=W/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let te=Math.floor($*ee.width),Ae=Math.floor($*ee.height);u===void 0&&(u=g(te,Ae));let le=b?g(te,Ae):u;return le.width=te,le.height=Ae,le.getContext("2d").drawImage(P,0,0,te,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+te+"x"+Ae+")."),le}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function p(P){return P.generateMipmaps}function d(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(P,b,W,$,ee=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let te=b;if(b===r.RED&&(W===r.FLOAT&&(te=r.R32F),W===r.HALF_FLOAT&&(te=r.R16F),W===r.UNSIGNED_BYTE&&(te=r.R8)),b===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(te=r.R8UI),W===r.UNSIGNED_SHORT&&(te=r.R16UI),W===r.UNSIGNED_INT&&(te=r.R32UI),W===r.BYTE&&(te=r.R8I),W===r.SHORT&&(te=r.R16I),W===r.INT&&(te=r.R32I)),b===r.RG&&(W===r.FLOAT&&(te=r.RG32F),W===r.HALF_FLOAT&&(te=r.RG16F),W===r.UNSIGNED_BYTE&&(te=r.RG8)),b===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(te=r.RG8UI),W===r.UNSIGNED_SHORT&&(te=r.RG16UI),W===r.UNSIGNED_INT&&(te=r.RG32UI),W===r.BYTE&&(te=r.RG8I),W===r.SHORT&&(te=r.RG16I),W===r.INT&&(te=r.RG32I)),b===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(te=r.RGB8UI),W===r.UNSIGNED_SHORT&&(te=r.RGB16UI),W===r.UNSIGNED_INT&&(te=r.RGB32UI),W===r.BYTE&&(te=r.RGB8I),W===r.SHORT&&(te=r.RGB16I),W===r.INT&&(te=r.RGB32I)),b===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(te=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(te=r.RGBA16UI),W===r.UNSIGNED_INT&&(te=r.RGBA32UI),W===r.BYTE&&(te=r.RGBA8I),W===r.SHORT&&(te=r.RGBA16I),W===r.INT&&(te=r.RGBA32I)),b===r.RGB&&W===r.UNSIGNED_INT_5_9_9_9_REV&&(te=r.RGB9_E5),b===r.RGBA){let Ae=ee?AA:ut.getTransfer($);W===r.FLOAT&&(te=r.RGBA32F),W===r.HALF_FLOAT&&(te=r.RGBA16F),W===r.UNSIGNED_BYTE&&(te=Ae===St?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(te=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(te=r.RGB5_A1)}return(te===r.R16F||te===r.R32F||te===r.RG16F||te===r.RG32F||te===r.RGBA16F||te===r.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(P,b){let W;return P?b===null||b===hs||b===no?W=r.DEPTH24_STENCIL8:b===Ii?W=r.DEPTH32F_STENCIL8:b===ra&&(W=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hs||b===no?W=r.DEPTH_COMPONENT24:b===Ii?W=r.DEPTH_COMPONENT32F:b===ra&&(W=r.DEPTH_COMPONENT16),W}function w(P,b){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function T(P){let b=P.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&c.delete(b)}function S(P){let b=P.target;b.removeEventListener("dispose",S),x(b)}function R(P){let b=n.get(P);if(b.__webglInit===void 0)return;let W=P.source,$=h.get(W);if($){let ee=$[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&v(P),Object.keys($).length===0&&h.delete(W)}n.remove(P)}function v(P){let b=n.get(P);r.deleteTexture(b.__webglTexture);let W=P.source,$=h.get(W);delete $[b.__cacheKey],o.memory.textures--}function x(P){let b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let ee=0;ee<b.__webglFramebuffer[$].length;ee++)r.deleteFramebuffer(b.__webglFramebuffer[$][ee]);else r.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)r.deleteFramebuffer(b.__webglFramebuffer[$]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=P.textures;for(let $=0,ee=W.length;$<ee;$++){let te=n.get(W[$]);te.__webglTexture&&(r.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(W[$])}n.remove(P)}let C=0;function L(){C=0}function B(){let P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function U(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function H(P,b){let W=n.get(P);if(P.isVideoTexture&&Se(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(W,P,b);return}}t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+b)}function N(P,b){let W=n.get(P);if(P.version>0&&W.__version!==P.version){z(W,P,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+b)}function k(P,b){let W=n.get(P);if(P.version>0&&W.__version!==P.version){z(W,P,b);return}t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+b)}function F(P,b){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Z(W,P,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+b)}let J={[er]:r.REPEAT,[ji]:r.CLAMP_TO_EDGE,[Yo]:r.MIRRORED_REPEAT},I={[vn]:r.NEAREST,[Pc]:r.NEAREST_MIPMAP_NEAREST,[to]:r.NEAREST_MIPMAP_LINEAR,[fn]:r.LINEAR,[ia]:r.LINEAR_MIPMAP_NEAREST,[Wi]:r.LINEAR_MIPMAP_LINEAR},re={[o0]:r.NEVER,[h0]:r.ALWAYS,[a0]:r.LESS,[Uf]:r.LEQUAL,[A0]:r.EQUAL,[u0]:r.GEQUAL,[l0]:r.GREATER,[c0]:r.NOTEQUAL};function de(P,b){if(b.type===Ii&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===fn||b.magFilter===ia||b.magFilter===to||b.magFilter===Wi||b.minFilter===fn||b.minFilter===ia||b.minFilter===to||b.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,J[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,J[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,J[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,I[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,I[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===vn||b.minFilter!==to&&b.minFilter!==Wi||b.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ye(P,b){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",T));let $=b.source,ee=h.get($);ee===void 0&&(ee={},h.set($,ee));let te=U(b);if(te!==P.__cacheKey){ee[te]===void 0&&(ee[te]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ee[te].usedTimes++;let Ae=ee[P.__cacheKey];Ae!==void 0&&(ee[P.__cacheKey].usedTimes--,Ae.usedTimes===0&&v(b)),P.__cacheKey=te,P.__webglTexture=ee[te].texture}return W}function z(P,b,W){let $=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=r.TEXTURE_3D);let ee=ye(P,b),te=b.source;t.bindTexture($,P.__webglTexture,r.TEXTURE0+W);let Ae=n.get(te);if(te.version!==Ae.__version||ee===!0){t.activeTexture(r.TEXTURE0+W);let le=ut.getPrimaries(ut.workingColorSpace),ue=b.colorSpace===Hr?null:ut.getPrimaries(b.colorSpace),Ve=b.colorSpace===Hr||le===ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ae=m(b.image,!1,i.maxTextureSize);ae=it(b,ae);let ce=s.convert(b.format,b.colorSpace),Fe=s.convert(b.type),Ue=M(b.internalFormat,ce,Fe,b.colorSpace,b.isVideoTexture);de($,b);let we,Qe=b.mipmaps,Ge=b.isVideoTexture!==!0,ft=Ae.__version===void 0||ee===!0,O=te.dataReady,fe=w(b,ae);if(b.isDepthTexture)Ue=_(b.format===Ws,b.type),ft&&(Ge?t.texStorage2D(r.TEXTURE_2D,1,Ue,ae.width,ae.height):t.texImage2D(r.TEXTURE_2D,0,Ue,ae.width,ae.height,0,ce,Fe,null));else if(b.isDataTexture)if(Qe.length>0){Ge&&ft&&t.texStorage2D(r.TEXTURE_2D,fe,Ue,Qe[0].width,Qe[0].height);for(let j=0,ne=Qe.length;j<ne;j++)we=Qe[j],Ge?O&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,we.width,we.height,ce,Fe,we.data):t.texImage2D(r.TEXTURE_2D,j,Ue,we.width,we.height,0,ce,Fe,we.data);b.generateMipmaps=!1}else Ge?(ft&&t.texStorage2D(r.TEXTURE_2D,fe,Ue,ae.width,ae.height),O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ae.width,ae.height,ce,Fe,ae.data)):t.texImage2D(r.TEXTURE_2D,0,Ue,ae.width,ae.height,0,ce,Fe,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ge&&ft&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,Ue,Qe[0].width,Qe[0].height,ae.depth);for(let j=0,ne=Qe.length;j<ne;j++)if(we=Qe[j],b.format!==_i)if(ce!==null)if(Ge){if(O)if(b.layerUpdates.size>0){let he=Wf(we.width,we.height,b.format,b.type);for(let ge of b.layerUpdates){let We=we.data.subarray(ge*he/we.data.BYTES_PER_ELEMENT,(ge+1)*he/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,ge,we.width,we.height,1,ce,We)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,we.width,we.height,ae.depth,ce,we.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,j,Ue,we.width,we.height,ae.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?O&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,we.width,we.height,ae.depth,ce,Fe,we.data):t.texImage3D(r.TEXTURE_2D_ARRAY,j,Ue,we.width,we.height,ae.depth,0,ce,Fe,we.data)}else{Ge&&ft&&t.texStorage2D(r.TEXTURE_2D,fe,Ue,Qe[0].width,Qe[0].height);for(let j=0,ne=Qe.length;j<ne;j++)we=Qe[j],b.format!==_i?ce!==null?Ge?O&&t.compressedTexSubImage2D(r.TEXTURE_2D,j,0,0,we.width,we.height,ce,we.data):t.compressedTexImage2D(r.TEXTURE_2D,j,Ue,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?O&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,we.width,we.height,ce,Fe,we.data):t.texImage2D(r.TEXTURE_2D,j,Ue,we.width,we.height,0,ce,Fe,we.data)}else if(b.isDataArrayTexture)if(Ge){if(ft&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,Ue,ae.width,ae.height,ae.depth),O)if(b.layerUpdates.size>0){let j=Wf(ae.width,ae.height,b.format,b.type);for(let ne of b.layerUpdates){let he=ae.data.subarray(ne*j/ae.data.BYTES_PER_ELEMENT,(ne+1)*j/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ne,ae.width,ae.height,1,ce,Fe,he)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ce,Fe,ae.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ue,ae.width,ae.height,ae.depth,0,ce,Fe,ae.data);else if(b.isData3DTexture)Ge?(ft&&t.texStorage3D(r.TEXTURE_3D,fe,Ue,ae.width,ae.height,ae.depth),O&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ce,Fe,ae.data)):t.texImage3D(r.TEXTURE_3D,0,Ue,ae.width,ae.height,ae.depth,0,ce,Fe,ae.data);else if(b.isFramebufferTexture){if(ft)if(Ge)t.texStorage2D(r.TEXTURE_2D,fe,Ue,ae.width,ae.height);else{let j=ae.width,ne=ae.height;for(let he=0;he<fe;he++)t.texImage2D(r.TEXTURE_2D,he,Ue,j,ne,0,ce,Fe,null),j>>=1,ne>>=1}}else if(Qe.length>0){if(Ge&&ft){let j=me(Qe[0]);t.texStorage2D(r.TEXTURE_2D,fe,Ue,j.width,j.height)}for(let j=0,ne=Qe.length;j<ne;j++)we=Qe[j],Ge?O&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,ce,Fe,we):t.texImage2D(r.TEXTURE_2D,j,Ue,ce,Fe,we);b.generateMipmaps=!1}else if(Ge){if(ft){let j=me(ae);t.texStorage2D(r.TEXTURE_2D,fe,Ue,j.width,j.height)}O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ce,Fe,ae)}else t.texImage2D(r.TEXTURE_2D,0,Ue,ce,Fe,ae);p(b)&&d($),Ae.__version=te.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Z(P,b,W){if(b.image.length!==6)return;let $=ye(P,b),ee=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+W);let te=n.get(ee);if(ee.version!==te.__version||$===!0){t.activeTexture(r.TEXTURE0+W);let Ae=ut.getPrimaries(ut.workingColorSpace),le=b.colorSpace===Hr?null:ut.getPrimaries(b.colorSpace),ue=b.colorSpace===Hr||Ae===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ve=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,ce=[];for(let ne=0;ne<6;ne++)!Ve&&!ae?ce[ne]=m(b.image[ne],!0,i.maxCubemapSize):ce[ne]=ae?b.image[ne].image:b.image[ne],ce[ne]=it(b,ce[ne]);let Fe=ce[0],Ue=s.convert(b.format,b.colorSpace),we=s.convert(b.type),Qe=M(b.internalFormat,Ue,we,b.colorSpace),Ge=b.isVideoTexture!==!0,ft=te.__version===void 0||$===!0,O=ee.dataReady,fe=w(b,Fe);de(r.TEXTURE_CUBE_MAP,b);let j;if(Ve){Ge&&ft&&t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Qe,Fe.width,Fe.height);for(let ne=0;ne<6;ne++){j=ce[ne].mipmaps;for(let he=0;he<j.length;he++){let ge=j[he];b.format!==_i?Ue!==null?Ge?O&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,he,0,0,ge.width,ge.height,Ue,ge.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,he,Qe,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,he,0,0,ge.width,ge.height,Ue,we,ge.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,he,Qe,ge.width,ge.height,0,Ue,we,ge.data)}}}else{if(j=b.mipmaps,Ge&&ft){j.length>0&&fe++;let ne=me(ce[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Qe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ae){Ge?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ce[ne].width,ce[ne].height,Ue,we,ce[ne].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,ce[ne].width,ce[ne].height,0,Ue,we,ce[ne].data);for(let he=0;he<j.length;he++){let We=j[he].image[ne].image;Ge?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,he+1,0,0,We.width,We.height,Ue,we,We.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,he+1,Qe,We.width,We.height,0,Ue,we,We.data)}}else{Ge?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ue,we,ce[ne]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,Ue,we,ce[ne]);for(let he=0;he<j.length;he++){let ge=j[he];Ge?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,he+1,0,0,Ue,we,ge.image[ne]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,he+1,Qe,Ue,we,ge.image[ne])}}}p(b)&&d(r.TEXTURE_CUBE_MAP),te.__version=ee.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Q(P,b,W,$,ee,te){let Ae=s.convert(W.format,W.colorSpace),le=s.convert(W.type),ue=M(W.internalFormat,Ae,le,W.colorSpace),Ve=n.get(b),ae=n.get(W);if(ae.__renderTarget=b,!Ve.__hasExternalTextures){let ce=Math.max(1,b.width>>te),Fe=Math.max(1,b.height>>te);ee===r.TEXTURE_3D||ee===r.TEXTURE_2D_ARRAY?t.texImage3D(ee,te,ue,ce,Fe,b.depth,0,Ae,le,null):t.texImage2D(ee,te,ue,ce,Fe,0,Ae,le,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),q(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,ee,ae.__webglTexture,0,Pe(b)):(ee===r.TEXTURE_2D||ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,ee,ae.__webglTexture,te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(P,b,W){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){let $=b.depthTexture,ee=$&&$.isDepthTexture?$.type:null,te=_(b.stencilBuffer,ee),Ae=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=Pe(b);q(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le,te,b.width,b.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,le,te,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,te,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ae,r.RENDERBUFFER,P)}else{let $=b.textures;for(let ee=0;ee<$.length;ee++){let te=$[ee],Ae=s.convert(te.format,te.colorSpace),le=s.convert(te.type),ue=M(te.internalFormat,Ae,le,te.colorSpace),Ve=Pe(b);W&&q(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ve,ue,b.width,b.height):q(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ve,ue,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ue,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function pe(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);let ee=$.__webglTexture,te=Pe(b);if(b.depthTexture.format===zs)q(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0);else if(b.depthTexture.format===Ws)q(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ie(P){let b=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=$}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");pe(b.__webglFramebuffer,P)}else if(W){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=r.createRenderbuffer(),ie(b.__webglDepthbuffer[$],P,!1);else{let ee=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,te),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,te)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),ie(b.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,ee)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Me(P,b,W){let $=n.get(P);b!==void 0&&Q($.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&Ie(P)}function Le(P){let b=P.texture,W=n.get(P),$=n.get(b);P.addEventListener("dispose",S);let ee=P.textures,te=P.isWebGLCubeRenderTarget===!0,Ae=ee.length>1;if(Ae||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=b.version,o.memory.textures++),te){W.__webglFramebuffer=[];for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[le]=[];for(let ue=0;ue<b.mipmaps.length;ue++)W.__webglFramebuffer[le][ue]=r.createFramebuffer()}else W.__webglFramebuffer[le]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let le=0;le<b.mipmaps.length;le++)W.__webglFramebuffer[le]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Ae)for(let le=0,ue=ee.length;le<ue;le++){let Ve=n.get(ee[le]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&q(P)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){let ue=ee[le];W.__webglColorRenderbuffer[le]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[le]);let Ve=s.convert(ue.format,ue.colorSpace),ae=s.convert(ue.type),ce=M(ue.internalFormat,Ve,ae,ue.colorSpace,P.isXRRenderTarget===!0),Fe=Pe(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Fe,ce,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.RENDERBUFFER,W.__webglColorRenderbuffer[le])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),ie(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(te){t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),de(r.TEXTURE_CUBE_MAP,b);for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0)for(let ue=0;ue<b.mipmaps.length;ue++)Q(W.__webglFramebuffer[le][ue],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+le,ue);else Q(W.__webglFramebuffer[le],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);p(b)&&d(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let le=0,ue=ee.length;le<ue;le++){let Ve=ee[le],ae=n.get(Ve);t.bindTexture(r.TEXTURE_2D,ae.__webglTexture),de(r.TEXTURE_2D,Ve),Q(W.__webglFramebuffer,P,Ve,r.COLOR_ATTACHMENT0+le,r.TEXTURE_2D,0),p(Ve)&&d(r.TEXTURE_2D)}t.unbindTexture()}else{let le=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(le=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(le,$.__webglTexture),de(le,b),b.mipmaps&&b.mipmaps.length>0)for(let ue=0;ue<b.mipmaps.length;ue++)Q(W.__webglFramebuffer[ue],P,b,r.COLOR_ATTACHMENT0,le,ue);else Q(W.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,le,0);p(b)&&d(le),t.unbindTexture()}P.depthBuffer&&Ie(P)}function He(P){let b=P.textures;for(let W=0,$=b.length;W<$;W++){let ee=b[W];if(p(ee)){let te=y(P),Ae=n.get(ee).__webglTexture;t.bindTexture(te,Ae),d(te),t.unbindTexture()}}}let se=[],D=[];function qe(P){if(P.samples>0){if(q(P)===!1){let b=P.textures,W=P.width,$=P.height,ee=r.COLOR_BUFFER_BIT,te=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=n.get(P),le=b.length>1;if(le)for(let ue=0;ue<b.length;ue++)t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ue=0;ue<b.length;ue++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=r.STENCIL_BUFFER_BIT)),le){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[ue]);let Ve=n.get(b[ue]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ve,0)}r.blitFramebuffer(0,0,W,$,0,0,W,$,ee,r.NEAREST),A===!0&&(se.length=0,D.length=0,se.push(r.COLOR_ATTACHMENT0+ue),P.depthBuffer&&P.resolveDepthBuffer===!1&&(se.push(te),D.push(te),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),le)for(let ue=0;ue<b.length;ue++){t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[ue]);let Ve=n.get(b[ue]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,Ve,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&A){let b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Pe(P){return Math.min(i.maxSamples,P.samples)}function q(P){let b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Se(P){let b=o.render.frame;c.get(P)!==b&&(c.set(P,b),P.update())}function it(P,b){let W=P.colorSpace,$=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==yn&&W!==Hr&&(ut.getTransfer(W)===St?($!==_i||ee!==Ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=F,this.rebindTextures=Me,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=q}function Gw(r,e){function t(n,i=Hr){let s,o=ut.getTransfer(i);if(n===Ar)return r.UNSIGNED_BYTE;if(n===Lc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Rf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Tf)return r.BYTE;if(n===Ef)return r.SHORT;if(n===ra)return r.UNSIGNED_SHORT;if(n===Ic)return r.INT;if(n===hs)return r.UNSIGNED_INT;if(n===Ii)return r.FLOAT;if(n===sa)return r.HALF_FLOAT;if(n===Cf)return r.ALPHA;if(n===Pf)return r.RGB;if(n===_i)return r.RGBA;if(n===If)return r.LUMINANCE;if(n===Lf)return r.LUMINANCE_ALPHA;if(n===zs)return r.DEPTH_COMPONENT;if(n===Ws)return r.DEPTH_STENCIL;if(n===oa)return r.RED;if(n===Bc)return r.RED_INTEGER;if(n===Df)return r.RG;if(n===Nc)return r.RG_INTEGER;if(n===Oc)return r.RGBA_INTEGER;if(n===PA||n===IA||n===LA||n===DA)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===PA)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===IA)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===LA)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===DA)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===PA)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===IA)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===LA)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===DA)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Fc||n===Hc||n===kc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Uc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Vc||n===Gc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===zc||n===Vc)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===$c||n===Jc||n===jc||n===Qc||n===eu||n===tu||n===nu||n===iu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===iu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===BA||n===ru||n===su)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===BA)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ru)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===su)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bf||n===ou||n===au||n===Au)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===BA)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ou)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===au)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Au)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Ww=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new dn,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xn({vertexShader:Ww,fragmentShader:Xw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new yA(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends Cr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",A=1,l=null,c=null,u=null,h=null,f=null,g=null,m=new id,p=t.getContextAttributes(),d=null,y=null,M=[],_=[],w=new at,T=null,S=new jt;S.viewport=new mt;let R=new jt;R.viewport=new mt;let v=[S,R],x=new vc,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Z=M[z];return Z===void 0&&(Z=new $o,M[z]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(z){let Z=M[z];return Z===void 0&&(Z=new $o,M[z]=Z),Z.getGripSpace()},this.getHand=function(z){let Z=M[z];return Z===void 0&&(Z=new $o,M[z]=Z),Z.getHandSpace()};function B(z){let Z=_.indexOf(z.inputSource);if(Z===-1)return;let Q=M[Z];Q!==void 0&&(Q.update(z.inputSource,z.frame,l||o),Q.dispatchEvent({type:z.type,data:z.inputSource}))}function U(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",H);for(let z=0;z<M.length;z++){let Z=_[z];Z!==null&&(_[z]=null,M[z].disconnect(Z))}C=null,L=null,m.reset(),e.setRenderTarget(d),f=null,h=null,u=null,i=null,y=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",U),i.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ie=null,pe=null;p.depth&&(pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=p.stencil?Ws:zs,ie=p.stencil?no:hs);let Ie={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};u=new XRWebGLBinding(i,t),h=u.createProjectionLayer(Ie),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new tr(h.textureWidth,h.textureHeight,{format:_i,type:Ar,depthTexture:new vA(h.textureWidth,h.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new tr(f.framebufferWidth,f.framebufferHeight,{format:_i,type:Ar,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(A),l=null,o=await i.requestReferenceSpace(a),ye.setContext(i),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(z){for(let Z=0;Z<z.removed.length;Z++){let Q=z.removed[Z],ie=_.indexOf(Q);ie>=0&&(_[ie]=null,M[ie].disconnect(Q))}for(let Z=0;Z<z.added.length;Z++){let Q=z.added[Z],ie=_.indexOf(Q);if(ie===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=_.length){_.push(Q),ie=Ie;break}else if(_[Ie]===null){_[Ie]=Q,ie=Ie;break}if(ie===-1)break}let pe=M[ie];pe&&pe.connect(Q)}}let N=new G,k=new G;function F(z,Z,Q){N.setFromMatrixPosition(Z.matrixWorld),k.setFromMatrixPosition(Q.matrixWorld);let ie=N.distanceTo(k),pe=Z.projectionMatrix.elements,Ie=Q.projectionMatrix.elements,Me=pe[14]/(pe[10]-1),Le=pe[14]/(pe[10]+1),He=(pe[9]+1)/pe[5],se=(pe[9]-1)/pe[5],D=(pe[8]-1)/pe[0],qe=(Ie[8]+1)/Ie[0],Pe=Me*D,q=Me*qe,Se=ie/(-D+qe),it=Se*-D;if(Z.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(it),z.translateZ(Se),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),pe[10]===-1)z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let me=Me+Se,P=Le+Se,b=Pe-it,W=q+(ie-it),$=He*Le/P*me,ee=se*Le/P*me;z.projectionMatrix.makePerspective(b,W,$,ee,me,P),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function J(z,Z){Z===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Z.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let Z=z.near,Q=z.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),x.near=R.near=S.near=Z,x.far=R.far=S.far=Q,(C!==x.near||L!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,L=x.far),S.layers.mask=z.layers.mask|2,R.layers.mask=z.layers.mask|4,x.layers.mask=S.layers.mask|R.layers.mask;let ie=z.parent,pe=x.cameras;J(x,ie);for(let Ie=0;Ie<pe.length;Ie++)J(pe[Ie],ie);pe.length===2?F(x,S,R):x.projectionMatrix.copy(S.projectionMatrix),I(z,x,ie)};function I(z,Z,Q){Q===null?z.matrix.copy(Z.matrixWorld):(z.matrix.copy(Q.matrixWorld),z.matrix.invert(),z.matrix.multiply(Z.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ys*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&f===null))return A},this.setFoveation=function(z){A=z,h!==null&&(h.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(x)};let re=null;function de(z,Z){if(c=Z.getViewerPose(l||o),g=Z,c!==null){let Q=c.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ie=!1;Q.length!==x.cameras.length&&(x.cameras.length=0,ie=!0);for(let Me=0;Me<Q.length;Me++){let Le=Q[Me],He=null;if(f!==null)He=f.getViewport(Le);else{let D=u.getViewSubImage(h,Le);He=D.viewport,Me===0&&(e.setRenderTargetTextures(y,D.colorTexture,h.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(y))}let se=v[Me];se===void 0&&(se=new jt,se.layers.enable(Me),se.viewport=new mt,v[Me]=se),se.matrix.fromArray(Le.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Le.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(He.x,He.y,He.width,He.height),Me===0&&(x.matrix.copy(se.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ie===!0&&x.cameras.push(se)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){let Me=u.getDepthInformation(Q[0]);Me&&Me.isValid&&Me.texture&&m.init(e,Me,i.renderState)}}for(let Q=0;Q<M.length;Q++){let ie=_[Q],pe=M[Q];ie!==null&&pe!==void 0&&pe.update(ie,Z,l||o)}re&&re(z,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let ye=new W0;ye.setAnimationLoop(de),this.setAnimationLoop=function(z){re=z},this.dispose=function(){}}},so=new Gi,qw=new Je;function Yw(r,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,zf(r)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,y,M,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),u(p,d)):d.isMeshPhongMaterial?(s(p,d),c(p,d)):d.isMeshStandardMaterial?(s(p,d),h(p,d),d.isMeshPhysicalMaterial&&f(p,d,_)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),m(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?A(p,d,y,M):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Mn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Mn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=e.get(d),M=y.envMap,_=y.envMapRotation;M&&(p.envMap.value=M,so.copy(_),so.x*=-1,so.y*=-1,so.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),p.envMapRotation.value.setFromMatrix4(qw.makeRotationFromEuler(so)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function A(p,d,y,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=M*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function m(p,d){let y=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zw(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function A(y,M){let _=M.program;n.uniformBlockBinding(y,_)}function l(y,M){let _=i[y.id];_===void 0&&(g(y),_=c(y),i[y.id]=_,y.addEventListener("dispose",p));let w=M.program;n.updateUBOMapping(y,w);let T=e.render.frame;s[y.id]!==T&&(h(y),s[y.id]=T)}function c(y){let M=u();y.__bindingPointIndex=M;let _=r.createBuffer(),w=y.__size,T=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,w,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let M=i[y.id],_=y.uniforms,w=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let T=0,S=_.length;T<S;T++){let R=Array.isArray(_[T])?_[T]:[_[T]];for(let v=0,x=R.length;v<x;v++){let C=R[v];if(f(C,T,v,w)===!0){let L=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],U=0;for(let H=0;H<B.length;H++){let N=B[H],k=m(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,L+U,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,U),U+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,M,_,w){let T=y.value,S=M+"_"+_;if(w[S]===void 0)return typeof T=="number"||typeof T=="boolean"?w[S]=T:w[S]=T.clone(),!0;{let R=w[S];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[S]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(y){let M=y.uniforms,_=0,w=16;for(let S=0,R=M.length;S<R;S++){let v=Array.isArray(M[S])?M[S]:[M[S]];for(let x=0,C=v.length;x<C;x++){let L=v[x],B=Array.isArray(L.value)?L.value:[L.value];for(let U=0,H=B.length;U<H;U++){let N=B[U],k=m(N),F=_%w,J=F%k.boundary,I=F+J;_+=J,I!==0&&w-I<k.storage&&(_+=w-I),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=k.storage}}}let T=_%w;return T>0&&(_+=w-T),y.__size=_,y.__cache={},this}function m(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){let M=y.target;M.removeEventListener("dispose",p);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function d(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:A,update:l,dispose:d}}var Li=class{constructor(e={}){let{canvas:t=f0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),m=new Int32Array(4),p=null,d=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=Fr,this.toneMappingExposure=1;let _=this,w=!1,T=0,S=0,R=null,v=-1,x=null,C=new mt,L=new mt,B=null,U=new Xe(0),H=0,N=t.width,k=t.height,F=1,J=null,I=null,re=new mt(0,0,N,k),de=new mt(0,0,N,k),ye=!1,z=new ea,Z=!1,Q=!1;this.transmissionResolutionScale=1;let ie=new Je,pe=new Je,Ie=new G,Me=new mt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function se(){return R===null?F:1}let D=n;function qe(E,X){return t.getContext(E,X)}try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ge,!1),D===null){let X="webgl2";if(D=qe(X,E),D===null)throw qe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Pe,q,Se,it,me,P,b,W,$,ee,te,Ae,le,ue,Ve,ae,ce,Fe,Ue,we,Qe,Ge,ft,O;function fe(){Pe=new hS(D),Pe.init(),Ge=new Gw(D,Pe),q=new sS(D,Pe,e,Ge),Se=new zw(D,Pe),q.reverseDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),it=new pS(D),me=new Rw,P=new Vw(D,Pe,Se,me,q,Ge,it),b=new aS(_),W=new uS(_),$=new yy(D),ft=new iS(D,$),ee=new fS(D,$,it,ft),te=new gS(D,ee,$,it),Ue=new mS(D,q,P),ae=new oS(me),Ae=new Ew(_,b,W,Pe,q,ft,ae),le=new Yw(_,me),ue=new Pw,Ve=new Ow(Pe),Fe=new nS(_,b,W,Se,te,f,A),ce=new Hw(_,te,q),O=new Zw(D,it,q,Se),we=new rS(D,Pe,it),Qe=new dS(D,Pe,it),it.programs=Ae.programs,_.capabilities=q,_.extensions=Pe,_.properties=me,_.renderLists=ue,_.shadowMap=ce,_.state=Se,_.info=it}fe();let j=new rd(_,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=Pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(N,k,!1))},this.getSize=function(E){return E.set(N,k)},this.setSize=function(E,X,K=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,k=X,t.width=Math.floor(E*F),t.height=Math.floor(X*F),K===!0&&(t.style.width=E+"px",t.style.height=X+"px"),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(N*F,k*F).floor()},this.setDrawingBufferSize=function(E,X,K){N=E,k=X,F=K,t.width=Math.floor(E*K),t.height=Math.floor(X*K),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(re)},this.setViewport=function(E,X,K,Y){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,X,K,Y),Se.viewport(C.copy(re).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,X,K,Y){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,X,K,Y),Se.scissor(L.copy(de).multiplyScalar(F).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(E){Se.setScissorTest(ye=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){I=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,K=!0){let Y=0;if(E){let V=!1;if(R!==null){let oe=R.texture.format;V=oe===Oc||oe===Nc||oe===Bc}if(V){let oe=R.texture.type,xe=oe===Ar||oe===hs||oe===ra||oe===no||oe===Lc||oe===Dc,Ee=Fe.getClearColor(),Te=Fe.getClearAlpha(),Oe=Ee.r,ze=Ee.g,Ne=Ee.b;xe?(g[0]=Oe,g[1]=ze,g[2]=Ne,g[3]=Te,D.clearBufferuiv(D.COLOR,0,g)):(m[0]=Oe,m[1]=ze,m[2]=Ne,m[3]=Te,D.clearBufferiv(D.COLOR,0,m))}else Y|=D.COLOR_BUFFER_BIT}X&&(Y|=D.DEPTH_BUFFER_BIT),K&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Fe.dispose(),ue.dispose(),Ve.dispose(),me.dispose(),b.dispose(),W.dispose(),te.dispose(),ft.dispose(),O.dispose(),Ae.dispose(),j.dispose(),j.removeEventListener("sessionstart",_e),j.removeEventListener("sessionend",Ke),Be.stop()};function ne(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=it.autoReset,X=ce.enabled,K=ce.autoUpdate,Y=ce.needsUpdate,V=ce.type;fe(),it.autoReset=E,ce.enabled=X,ce.autoUpdate=K,ce.needsUpdate=Y,ce.type=V}function ge(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function We(E){let X=E.target;X.removeEventListener("dispose",We),dt(X)}function dt(E){kt(E),me.remove(E)}function kt(E){let X=me.get(E).programs;X!==void 0&&(X.forEach(function(K){Ae.releaseProgram(K)}),E.isShaderMaterial&&Ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,K,Y,V,oe){X===null&&(X=Le);let xe=V.isMesh&&V.matrixWorld.determinant()<0,Ee=si(E,X,K,Y,V);Se.setMaterial(Y,xe);let Te=K.index,Oe=1;if(Y.wireframe===!0){if(Te=ee.getWireframeAttribute(K),Te===void 0)return;Oe=2}let ze=K.drawRange,Ne=K.attributes.position,$e=ze.start*Oe,_t=(ze.start+ze.count)*Oe;oe!==null&&($e=Math.max($e,oe.start*Oe),_t=Math.min(_t,(oe.start+oe.count)*Oe)),Te!==null?($e=Math.max($e,0),_t=Math.min(_t,Te.count)):Ne!=null&&($e=Math.max($e,0),_t=Math.min(_t,Ne.count));let Zt=_t-$e;if(Zt<0||Zt===1/0)return;ft.setup(V,Y,Ee,K,Te);let zt,pt=we;if(Te!==null&&(zt=$.get(Te),pt=Qe,pt.setIndex(zt)),V.isMesh)Y.wireframe===!0?(Se.setLineWidth(Y.wireframeLinewidth*se()),pt.setMode(D.LINES)):pt.setMode(D.TRIANGLES);else if(V.isLine){let ke=Y.linewidth;ke===void 0&&(ke=1),Se.setLineWidth(ke*se()),V.isLineSegments?pt.setMode(D.LINES):V.isLineLoop?pt.setMode(D.LINE_LOOP):pt.setMode(D.LINE_STRIP)}else V.isPoints?pt.setMode(D.POINTS):V.isSprite&&pt.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))pt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ke=V._multiDrawStarts,pn=V._multiDrawCounts,xt=V._multiDrawCount,Bi=Te?$.get(Te).bytesPerElement:1,lo=me.get(Y).currentProgram.getUniforms();for(let oi=0;oi<xt;oi++)lo.setValue(D,"_gl_DrawID",oi),pt.render(ke[oi]/Bi,pn[oi])}else if(V.isInstancedMesh)pt.renderInstances($e,Zt,V.count);else if(K.isInstancedBufferGeometry){let ke=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,pn=Math.min(K.instanceCount,ke);pt.renderInstances($e,Zt,pn)}else pt.render($e,Zt)};function be(E,X,K){E.transparent===!0&&E.side===Pi&&E.forceSinglePass===!1?(E.side=Mn,E.needsUpdate=!0,Et(E,X,K),E.side=Vi,E.needsUpdate=!0,Et(E,X,K),E.side=Pi):Et(E,X,K)}this.compile=function(E,X,K=null){K===null&&(K=E),d=Ve.get(K),d.init(X),M.push(d),K.traverseVisible(function(V){V.isLight&&V.layers.test(X.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),E!==K&&E.traverseVisible(function(V){V.isLight&&V.layers.test(X.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();let Y=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let oe=V.material;if(oe)if(Array.isArray(oe))for(let xe=0;xe<oe.length;xe++){let Ee=oe[xe];be(Ee,K,V),Y.add(Ee)}else be(oe,K,V),Y.add(oe)}),d=M.pop(),Y},this.compileAsync=function(E,X,K=null){let Y=this.compile(E,X,K);return new Promise(V=>{function oe(){if(Y.forEach(function(xe){me.get(xe).currentProgram.isReady()&&Y.delete(xe)}),Y.size===0){V(E);return}setTimeout(oe,10)}Pe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let De=null;function et(E){De&&De(E)}function _e(){Be.stop()}function Ke(){Be.start()}let Be=new W0;Be.setAnimationLoop(et),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(E){De=E,j.setAnimationLoop(E),E===null?Be.stop():Be.start()},j.addEventListener("sessionstart",_e),j.addEventListener("sessionend",Ke),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(X),X=j.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,X,R),d=Ve.get(E,M.length),d.init(X),M.push(d),pe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z.setFromProjectionMatrix(pe),Q=this.localClippingEnabled,Z=ae.init(this.clippingPlanes,Q),p=ue.get(E,y.length),p.init(),y.push(p),j.enabled===!0&&j.isPresenting===!0){let oe=_.xr.getDepthSensingMesh();oe!==null&&Ye(oe,X,-1/0,_.sortObjects)}Ye(E,X,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(J,I),He=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,He&&Fe.addToRenderList(p,E),this.info.render.frame++,Z===!0&&ae.beginShadows();let K=d.state.shadowsArray;ce.render(K,E,X),Z===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,V=p.transmissive;if(d.setupLights(),X.isArrayCamera){let oe=X.cameras;if(V.length>0)for(let xe=0,Ee=oe.length;xe<Ee;xe++){let Te=oe[xe];ot(Y,V,E,Te)}He&&Fe.render(E);for(let xe=0,Ee=oe.length;xe<Ee;xe++){let Te=oe[xe];Xt(p,E,Te,Te.viewport)}}else V.length>0&&ot(Y,V,E,X),He&&Fe.render(E),Xt(p,E,X);R!==null&&S===0&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,X),ft.resetDefaultState(),v=-1,x=null,M.pop(),M.length>0?(d=M[M.length-1],Z===!0&&ae.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Ye(E,X,K,Y){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||z.intersectsSprite(E)){Y&&Me.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pe);let xe=te.update(E),Ee=E.material;Ee.visible&&p.push(E,xe,Ee,K,Me.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||z.intersectsObject(E))){let xe=te.update(E),Ee=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Me.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Me.copy(xe.boundingSphere.center)),Me.applyMatrix4(E.matrixWorld).applyMatrix4(pe)),Array.isArray(Ee)){let Te=xe.groups;for(let Oe=0,ze=Te.length;Oe<ze;Oe++){let Ne=Te[Oe],$e=Ee[Ne.materialIndex];$e&&$e.visible&&p.push(E,xe,$e,K,Me.z,Ne)}}else Ee.visible&&p.push(E,xe,Ee,K,Me.z,null)}}let oe=E.children;for(let xe=0,Ee=oe.length;xe<Ee;xe++)Ye(oe[xe],X,K,Y)}function Xt(E,X,K,Y){let V=E.opaque,oe=E.transmissive,xe=E.transparent;d.setupLightsView(K),Z===!0&&ae.setGlobalState(_.clippingPlanes,K),Y&&Se.viewport(C.copy(Y)),V.length>0&&It(V,X,K),oe.length>0&&It(oe,X,K),xe.length>0&&It(xe,X,K),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ot(E,X,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new tr(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?sa:Ar,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let oe=d.state.transmissionRenderTarget[Y.id],xe=Y.viewport||C;oe.setSize(xe.z*_.transmissionResolutionScale,xe.w*_.transmissionResolutionScale);let Ee=_.getRenderTarget();_.setRenderTarget(oe),_.getClearColor(U),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),He&&Fe.render(K);let Te=_.toneMapping;_.toneMapping=Fr;let Oe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),Z===!0&&ae.setGlobalState(_.clippingPlanes,Y),It(E,K,Y),P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ne=0,$e=X.length;Ne<$e;Ne++){let _t=X[Ne],Zt=_t.object,zt=_t.geometry,pt=_t.material,ke=_t.group;if(pt.side===Pi&&Zt.layers.test(Y.layers)){let pn=pt.side;pt.side=Mn,pt.needsUpdate=!0,en(Zt,K,Y,zt,pt,ke),pt.side=pn,pt.needsUpdate=!0,ze=!0}}ze===!0&&(P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe))}_.setRenderTarget(Ee),_.setClearColor(U,H),Oe!==void 0&&(Y.viewport=Oe),_.toneMapping=Te}function It(E,X,K){let Y=X.isScene===!0?X.overrideMaterial:null;for(let V=0,oe=E.length;V<oe;V++){let xe=E[V],Ee=xe.object,Te=xe.geometry,Oe=Y===null?xe.material:Y,ze=xe.group;Ee.layers.test(K.layers)&&en(Ee,X,K,Te,Oe,ze)}}function en(E,X,K,Y,V,oe){E.onBeforeRender(_,X,K,Y,V,oe),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(_,X,K,Y,E,oe),V.transparent===!0&&V.side===Pi&&V.forceSinglePass===!1?(V.side=Mn,V.needsUpdate=!0,_.renderBufferDirect(K,X,Y,V,E,oe),V.side=Vi,V.needsUpdate=!0,_.renderBufferDirect(K,X,Y,V,E,oe),V.side=Pi):_.renderBufferDirect(K,X,Y,V,E,oe),E.onAfterRender(_,X,K,Y,V,oe)}function Et(E,X,K){X.isScene!==!0&&(X=Le);let Y=me.get(E),V=d.state.lights,oe=d.state.shadowsArray,xe=V.state.version,Ee=Ae.getParameters(E,V.state,oe,X,K),Te=Ae.getProgramCacheKey(Ee),Oe=Y.programs;Y.environment=E.isMeshStandardMaterial?X.environment:null,Y.fog=X.fog,Y.envMap=(E.isMeshStandardMaterial?W:b).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",We),Oe=new Map,Y.programs=Oe);let ze=Oe.get(Te);if(ze!==void 0){if(Y.currentProgram===ze&&Y.lightsStateVersion===xe)return gt(E,Ee),ze}else Ee.uniforms=Ae.getUniforms(E),E.onBeforeCompile(Ee,_),ze=Ae.acquireProgram(Ee,Te),Oe.set(Te,ze),Y.uniforms=Ee.uniforms;let Ne=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=ae.uniform),gt(E,Ee),Y.needsLights=Bn(E),Y.lightsStateVersion=xe,Y.needsLights&&(Ne.ambientLightColor.value=V.state.ambient,Ne.lightProbe.value=V.state.probe,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.directionalShadowMap.value=V.state.directionalShadowMap,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotShadowMap.value=V.state.spotShadowMap,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMap.value=V.state.pointShadowMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=ze,Y.uniformsList=null,ze}function Rt(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=ca.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function gt(E,X){let K=me.get(E);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.batchingColor=X.batchingColor,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}function si(E,X,K,Y,V){X.isScene!==!0&&(X=Le),P.resetTextureUnits();let oe=X.fog,xe=Y.isMeshStandardMaterial?X.environment:null,Ee=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:yn,Te=(Y.isMeshStandardMaterial?W:b).get(Y.envMap||xe),Oe=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ze=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ne=!!K.morphAttributes.position,$e=!!K.morphAttributes.normal,_t=!!K.morphAttributes.color,Zt=Fr;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Zt=_.toneMapping);let zt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pt=zt!==void 0?zt.length:0,ke=me.get(Y),pn=d.state.lights;if(Z===!0&&(Q===!0||E!==x)){let Nn=E===x&&Y.id===v;ae.setState(Y,E,Nn)}let xt=!1;Y.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==pn.state.version||ke.outputColorSpace!==Ee||V.isBatchedMesh&&ke.batching===!1||!V.isBatchedMesh&&ke.batching===!0||V.isBatchedMesh&&ke.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ke.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ke.instancing===!1||!V.isInstancedMesh&&ke.instancing===!0||V.isSkinnedMesh&&ke.skinning===!1||!V.isSkinnedMesh&&ke.skinning===!0||V.isInstancedMesh&&ke.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ke.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ke.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ke.instancingMorph===!1&&V.morphTexture!==null||ke.envMap!==Te||Y.fog===!0&&ke.fog!==oe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ae.numPlanes||ke.numIntersection!==ae.numIntersection)||ke.vertexAlphas!==Oe||ke.vertexTangents!==ze||ke.morphTargets!==Ne||ke.morphNormals!==$e||ke.morphColors!==_t||ke.toneMapping!==Zt||ke.morphTargetsCount!==pt)&&(xt=!0):(xt=!0,ke.__version=Y.version);let Bi=ke.currentProgram;xt===!0&&(Bi=Et(Y,X,V));let lo=!1,oi=!1,ma=!1,Bt=Bi.getUniforms(),vi=ke.uniforms;if(Se.useProgram(Bi.program)&&(lo=!0,oi=!0,ma=!0),Y.id!==v&&(v=Y.id,oi=!0),lo||x!==E){Se.buffers.depth.getReversed()?(ie.copy(E.projectionMatrix),p0(ie),m0(ie),Bt.setValue(D,"projectionMatrix",ie)):Bt.setValue(D,"projectionMatrix",E.projectionMatrix),Bt.setValue(D,"viewMatrix",E.matrixWorldInverse);let Zn=Bt.map.cameraPosition;Zn!==void 0&&Zn.setValue(D,Ie.setFromMatrixPosition(E.matrixWorld)),q.logarithmicDepthBuffer&&Bt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Bt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,oi=!0,ma=!0)}if(V.isSkinnedMesh){Bt.setOptional(D,V,"bindMatrix"),Bt.setOptional(D,V,"bindMatrixInverse");let Nn=V.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Bt.setValue(D,"boneTexture",Nn.boneTexture,P))}V.isBatchedMesh&&(Bt.setOptional(D,V,"batchingTexture"),Bt.setValue(D,"batchingTexture",V._matricesTexture,P),Bt.setOptional(D,V,"batchingIdTexture"),Bt.setValue(D,"batchingIdTexture",V._indirectTexture,P),Bt.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&Bt.setValue(D,"batchingColorTexture",V._colorsTexture,P));let yi=K.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&Ue.update(V,K,Bi),(oi||ke.receiveShadow!==V.receiveShadow)&&(ke.receiveShadow=V.receiveShadow,Bt.setValue(D,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(vi.envMap.value=Te,vi.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&X.environment!==null&&(vi.envMapIntensity.value=X.environmentIntensity),oi&&(Bt.setValue(D,"toneMappingExposure",_.toneMappingExposure),ke.needsLights&&Lt(vi,ma),oe&&Y.fog===!0&&le.refreshFogUniforms(vi,oe),le.refreshMaterialUniforms(vi,Y,F,k,d.state.transmissionRenderTarget[E.id]),ca.upload(D,Rt(ke),vi,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ca.upload(D,Rt(ke),vi,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Bt.setValue(D,"center",V.center),Bt.setValue(D,"modelViewMatrix",V.modelViewMatrix),Bt.setValue(D,"normalMatrix",V.normalMatrix),Bt.setValue(D,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Nn=Y.uniformsGroups;for(let Zn=0,vu=Nn.length;Zn<vu;Zn++){let ms=Nn[Zn];O.update(ms,Bi),O.bind(ms,Bi)}}return Bi}function Lt(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function Bn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,X,K){me.get(E.texture).__webglTexture=X,me.get(E.depthTexture).__webglTexture=K;let Y=me.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=K===void 0,Y.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,X){let K=me.get(E);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0};let xi=D.createFramebuffer();this.setRenderTarget=function(E,X=0,K=0){R=E,T=X,S=K;let Y=!0,V=null,oe=!1,xe=!1;if(E){let Te=me.get(E);if(Te.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Te.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Te.__hasExternalTextures)P.rebindTextures(E,me.get(E.texture).__webglTexture,me.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ne=E.depthTexture;if(Te.__boundDepthTexture!==Ne){if(Ne!==null&&me.has(Ne)&&(E.width!==Ne.image.width||E.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(xe=!0);let ze=me.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[X])?V=ze[X][K]:V=ze[X],oe=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?V=me.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?V=ze[K]:V=ze,C.copy(E.viewport),L.copy(E.scissor),B=E.scissorTest}else C.copy(re).multiplyScalar(F).floor(),L.copy(de).multiplyScalar(F).floor(),B=ye;if(K!==0&&(V=xi),Se.bindFramebuffer(D.FRAMEBUFFER,V)&&Y&&Se.drawBuffers(E,V),Se.viewport(C),Se.scissor(L),Se.setScissorTest(B),oe){let Te=me.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+X,Te.__webglTexture,K)}else if(xe){let Te=me.get(E.texture),Oe=X;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Te.__webglTexture,K,Oe)}else if(E!==null&&K!==0){let Te=me.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Te.__webglTexture,K)}v=-1},this.readRenderTargetPixels=function(E,X,K,Y,V,oe,xe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=me.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Ee=Ee[xe]),Ee){Se.bindFramebuffer(D.FRAMEBUFFER,Ee);try{let Te=E.texture,Oe=Te.format,ze=Te.type;if(!q.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-Y&&K>=0&&K<=E.height-V&&D.readPixels(X,K,Y,V,Ge.convert(Oe),Ge.convert(ze),oe)}finally{let Te=R!==null?me.get(R).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,X,K,Y,V,oe,xe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=me.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Ee=Ee[xe]),Ee){let Te=E.texture,Oe=Te.format,ze=Te.type;if(!q.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=E.width-Y&&K>=0&&K<=E.height-V){Se.bindFramebuffer(D.FRAMEBUFFER,Ee);let Ne=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ne),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),D.readPixels(X,K,Y,V,Ge.convert(Oe),Ge.convert(ze),0);let $e=R!==null?me.get(R).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,$e);let _t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await d0(D,_t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ne),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.deleteBuffer(Ne),D.deleteSync(_t),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,X=null,K=0){E.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1]);let Y=Math.pow(2,-K),V=Math.floor(E.image.width*Y),oe=Math.floor(E.image.height*Y),xe=X!==null?X.x:0,Ee=X!==null?X.y:0;P.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,xe,Ee,V,oe),Se.unbindTexture()};let tn=D.createFramebuffer(),nn=D.createFramebuffer();this.copyTextureToTexture=function(E,X,K=null,Y=null,V=0,oe=null){E.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],X=arguments[2],oe=arguments[3]||0,K=null),oe===null&&(V!==0?(fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=V,V=0):oe=0);let xe,Ee,Te,Oe,ze,Ne,$e,_t,Zt,zt=E.isCompressedTexture?E.mipmaps[oe]:E.image;if(K!==null)xe=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Te=K.isBox3?K.max.z-K.min.z:1,Oe=K.min.x,ze=K.min.y,Ne=K.isBox3?K.min.z:0;else{let yi=Math.pow(2,-V);xe=Math.floor(zt.width*yi),Ee=Math.floor(zt.height*yi),E.isDataArrayTexture?Te=zt.depth:E.isData3DTexture?Te=Math.floor(zt.depth*yi):Te=1,Oe=0,ze=0,Ne=0}Y!==null?($e=Y.x,_t=Y.y,Zt=Y.z):($e=0,_t=0,Zt=0);let pt=Ge.convert(X.format),ke=Ge.convert(X.type),pn;X.isData3DTexture?(P.setTexture3D(X,0),pn=D.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(P.setTexture2DArray(X,0),pn=D.TEXTURE_2D_ARRAY):(P.setTexture2D(X,0),pn=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);let xt=D.getParameter(D.UNPACK_ROW_LENGTH),Bi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),lo=D.getParameter(D.UNPACK_SKIP_PIXELS),oi=D.getParameter(D.UNPACK_SKIP_ROWS),ma=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,zt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,zt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Oe),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ne);let Bt=E.isDataArrayTexture||E.isData3DTexture,vi=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let yi=me.get(E),Nn=me.get(X),Zn=me.get(yi.__renderTarget),vu=me.get(Nn.__renderTarget);Se.bindFramebuffer(D.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,vu.__webglFramebuffer);for(let ms=0;ms<Te;ms++)Bt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(E).__webglTexture,V,Ne+ms),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(X).__webglTexture,oe,Zt+ms)),D.blitFramebuffer(Oe,ze,xe,Ee,$e,_t,xe,Ee,D.DEPTH_BUFFER_BIT,D.NEAREST);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||me.has(E)){let yi=me.get(E),Nn=me.get(X);Se.bindFramebuffer(D.READ_FRAMEBUFFER,tn),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,nn);for(let Zn=0;Zn<Te;Zn++)Bt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yi.__webglTexture,V,Ne+Zn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yi.__webglTexture,V),vi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nn.__webglTexture,oe,Zt+Zn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nn.__webglTexture,oe),V!==0?D.blitFramebuffer(Oe,ze,xe,Ee,$e,_t,xe,Ee,D.COLOR_BUFFER_BIT,D.NEAREST):vi?D.copyTexSubImage3D(pn,oe,$e,_t,Zt+Zn,Oe,ze,xe,Ee):D.copyTexSubImage2D(pn,oe,$e,_t,Oe,ze,xe,Ee);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vi?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(pn,oe,$e,_t,Zt,xe,Ee,Te,pt,ke,zt.data):X.isCompressedArrayTexture?D.compressedTexSubImage3D(pn,oe,$e,_t,Zt,xe,Ee,Te,pt,zt.data):D.texSubImage3D(pn,oe,$e,_t,Zt,xe,Ee,Te,pt,ke,zt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,oe,$e,_t,xe,Ee,pt,ke,zt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,oe,$e,_t,zt.width,zt.height,pt,zt.data):D.texSubImage2D(D.TEXTURE_2D,oe,$e,_t,xe,Ee,pt,ke,zt);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,lo),D.pixelStorei(D.UNPACK_SKIP_ROWS,oi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ma),oe===0&&X.generateMipmaps&&D.generateMipmap(pn),Se.unbindTexture()},this.copyTextureToTexture3D=function(E,X,K=null,Y=null,V=0){return E.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],X=arguments[3],V=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,X,K,Y,V)},this.initRenderTarget=function(E){me.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){T=0,S=0,R=null,Se.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Kw="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAH//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHH//////4AAAAP////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////5//AfP///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8/////////////8//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPx///////+D/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////////8AAAAAAAAAAACEAAAAAAB//wAAAAAAAAAAAAB/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//+/////8f////////////////4AAAAAAAAAIf///gAAAAAH8AAAAAAAAAAAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////wAf///////////////AAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAP//////4AA///////////////+AAAAAAAAAH//8CAAAAAAAAAAAAAAAAAAAAAAA//zwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4B/4+D/9////AB////////////////4AAAAAAAAAD///wAAAAAAAAAAAAAAAAAAAAAAAAH3/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgB/8/g/z///8H/////////////////4AAAAAAAAAAP/x+AAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQ/4AACF+AH///gAf////////////////4AAAAAAAAAAB/h/wAAAAAAAAAAAAAAAAAAAAAAAAgCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wEAAAAD8AD//4gAf////////////////8AAAAAAAAAAH+AIAAAAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAOAAD3/4////gAH/////////////////AAAAAAAAAAAeAAAAAAAAAAAAAAAA/AAAAAAAAAAD/8/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8f4fID/4/+f//gAAD////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAAAAA/B////+AAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEA//v+D/4I/+D/AAAAAAAP////////////4AAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAA////////gAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///+APx+////wAAAAAAP////////////4AAAAAAAAAAAAAAAAAAAAAAAAH/8AAAAAAAA/////////AAAAAAAH//z/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/4AADz+f///4AAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAB////////gAAAAAAAAf/gfAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/+A8AAAAAPwHwCAAAAAAAA////////////8AAAAAAAAAAAAAAAAAAAAAAAAf4AAAAAAAAD////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//gAAPAH8f+H4E/AAAAAAAf///////////wAAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAAB////////////8A/wAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///AB/w/9/4fj+/8AAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAAAAD/AAAAQAAB////////////+A//AAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/z/8M/B///w///v8AAAAAAH//////////8AAAAAAAAAAAAAAAAAAAAAAAAP8AAAA/xgB////////////////AAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//v//+/Af+cB////+AAAAAAH//////////0AAAAAAAAAAAAAAAAAAAAAAAA/4AAAA/xx8////////////////gAAP///AAAAAAAAAAwAAAAAAAAAAAAAAAAA//f////gH+eA/////xAAAAAP//////////4AAAAAAAAAAAAAAAAAAAAAAAAf8AAAB/j/////////////////+AgQn///gAAAAAAAAA+AAAAAADwAAAAAAAAAD/D////gBx/g//////gAAAACf/////////8AAAAAAAAAAAAAAAQIAAAAAAAf/AAAf/v//////////////////x//////4AIAAAAAAH4AAAAAB//wgAAAAAAABAH////wAB/w///////gAAAB/////////9+AAAAAAAAAAAAAAA//AAAAAAAB/wAAf/j////////////////////////////AAAAAAHAAAAAA/////4gAAACcEAA/////4R/4P//////4AAAD//////////8AAAAAAAAAAAAAA///4AAAAAAAAAAAP/z////////////////////////////wAACAAAAAAAAD///////gAf/+N8B/////w+fwAP/9///8AAAD//////////gAAAAAAAAAAAAAP///+AAAAAAAAA/wP/3////////////////////////////w+BD/8AAAAAAH///////8D/////+f////D/n+QP/AH//+AAAAZ////////8AAAAAAAAAAAAAB//////wAAAAAAAf8f/3///////////////////////////////x//8gAAAH////////////////8f//fAZH+8P/AP//gAAAAB////////gAAAAAAAAAAAAAP//////8AIAABgEP/w/5///////////////////////////////////+AAAP/////////////////gD/8A/f/8P+APH//AAAAP///////+AAAAAAAAAAAAAAf///////gH4AP///////////////////////////////////////////wAAAf/////////////////4//////8f/AfD//4AAAf//////gAAAAAAAAAAAAAAB////////4D8////////4////////////////////////////////////+AAAP///////////////////////////APD//8AAA//////+AAAAAAAAAAAAAAAD////////+Hw////////z////////////////////////////////////9+AAZ//////////////////////////8AAH///4AAf/////8AAAAAEAAAAAAAAAH////////+B/////////f//////////////////////////////////////gP//////////////////////////zwAAP///wAA//////wAAA8EPgAAAAAAAAf//////w/4//////////////////////////////////////////////v//5///////////////////////////sAAAf/w/gAAP/////AAAB///gAAAAAAAA///4P//8CD//////////////////////////////////////////////0f4AP//////////////////////////PgA///8fAAAH///+AAAAAH//4AAAAAAAB///gP//8If//////////////////////////////////////////////gP4AH//////////////////////////f4D////iAAAH///4AAAAA///wAAAAAAAD///gf//8f///////////////////////////////////////////////AA4AAi////////////////////////8f+g/n//wAAAH///4AAAAAD//gAAAAAAAH///h////v//////////////////////////////////////////////4AADwABP//////////////////////+B/PwAA//wAAAD///wAAAAAP/gAAAAAAAAf//8P///////////////////////////////////////////////////4AAD+A////////////////////////+AIAgAB/34AAAB///wAAAAAACAAAAAAAAB///wf///////////////////////////////////////////////////8AAAIA////////////////////////+AAeAQAf9wAAAAf/+AAAAAAAAAAAAAAAB////A////////////////////////////////////////////////////+AAAAD////////////////////////AAAwd/+A/AAAAAP/+AAAAAAAAAAAAAAAD////Af//////////////////////////////////////////////7///8CAAAAH///////////////////////+AAAAZ//gBAAAAAH//AAAAAAAAAAAAAAAH///+Af//////////////////////////////////////////////3///wAAAAAB///////////////////////+AAAAA//+AAAAAAH/+AAAAAAAAAAAAAAAH///+Af////////////////////////////////////////////weH//8AAAAAAB///////////////////////8AAAAA//+AAAAAAB/8AAAAAAAAAAAAAAAD////A/////////////////////////////////////////////AIf//4AAAAAAe////n8P////////////////4AAAAAf/+AIAAAAAA8AAAAAAAAAAAAAAAD////wP+D/////////////////////////////////////////+AB/+HAAAAAAAOP//+P8Ag///////////////4AAAAAf/+AcAAAAAAAAAAAAAAAAAAAAAAD////gEEH/////////////////////////////////////////4AD/ICAAAAAAAAB//8OAAAD//////////////4AAAAA///A+AAAAAAAAAAAAAAAAAAAAAAB////gD/////////////////////////////////////////8P+AP4AAAAAAAAAAAz//AAAAA///////////////AAAAD///x/AAAAAAAAAAAAAAAAAAAfAAB/j//AD///////////////////////////////////////gAAPAA/wAAAAAAAAAAABP8AAAAAP//////////////AAAAAf////gAAAAAAAAAAAAAAAAAAeAAAOD/8AA//////////////////////////////////////+AAAAAD/gAAAAAAAAAAAAPzwAAAAAP/////////////gAAAAP////wAAAAAAAAAAAAAAAAAA/4AAAF/4AE//////////////////////////////////////8AAAAAf/4AAAAAAAAAAAA/PAAAAAAP/////////////+AAAAP////4AAAAAAAAAAAAAAAAAA/wAAB9/4Af//////////////////////////////////////wAAAAAf/4AAAAAAAAAAAB+MAAAAAAD//////////////wAAAP////8AAAAAAAAAAAAAAAAAB/wAAD4/wA///////////////////////////////////////gAAAAB//4AAAAAAAAAAAPwAAAAAAAB//////////////8AAAP////4AAAAAAAAAAAAAAAAAA/gAAD8/wA//////////////////////////////////////+AAAAAB//4AAAAAAAAAAA/wAAAAAAAA///////////////wAAf/////AAAAAAAAAAAAAAAAAA/wAAD3+AA//////////////////////////////////////8AAAAAD//AAAAAAAAAAAPwAAAAAAAAA////////////////8B//////gAAAAAAAAAAAAAAAAO/4AABz+AA//////////////////////////////////////wAAAAAD//AAAAAAAAAAA8AAAAAAAAAAP///////////////8P///////AAAAAAAAAAAAAAAAfv8AABwgP3//////////////////////////////////////8AAAAAD//gAAAAAAAAAAgAAAAAAAAAHv///////////////8H///////AAAAAAAAAAAAAAAA/B/AAB/9////////////////////////////////////////8cMAAAB/4AAAAAAAAAAAAAAAAAAAAAHh///////////////8H///////wAAAAAAAAAAAAAAD/A/AAv///////////////////////////////////////////+EAAAB/4AAAAAAAAAAAAAAAAAAAAAHB///////////////8D///////4AAAAAAAAAAAAAAB/P/gH/////////////////////////////////////////////8AAAB/4AAAAAAAAAAAAAAAAAAAAABB///////////////+D///////4AAAAAAAAAAAAAAB+P/8P/////////////////////////////////////////////+AAAB/AAAAAAAAAAAAAAAAAAAAAAAwP///////////////D///////4AAAAAAAAAAAAAAB+H/8P/////////////////////////////////////////////+AAAA+AAAAAAAAAAAAAAAAAAAAAAAAP///////////////n///////8AAAAAAAAAAAAAADgf/4f/////////////////////////////////////////////eAAAA+AAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////4AAAAAAAAAAAAAAAAH/5//////////////////////////////////////////////OAAAAQAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////hwAAAAAAAAAAAAAAAAP/3//////////////////////////////////////////////PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////DwAAAAAAAAAAAAAAAA+AP//////////////////////////////////////////////PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////////8PgD9AAAAAAAAAAAAAAAAQI///////////////////////////////////////////////PgAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+//////////////////jz4H/wAAAAAAAAAAAAAAAAP//////////////////////////////////////////////+PgAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+f/////////////////P8Af/wAAAAAAAAAAAAAAAP///////////////////////////////////////////////+eQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPf//////////////////wAP/4AAAAAAAAAAAAAAAH///////////////////////////////////////////////+MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHf//////////////////wAf/4AAAAAAAAAAAAAAAH///////////////////////////////////////////////8MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////7/8CAGwAAAAAAAAAAAAAAAAf/////////////////f////////////////////////////4OAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////+GANwAAAAAAAAAAAAAAAAP////////////3///8B////////////////////////////wfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////////3AAAAAAAAAAAAAAAAAAAH//////////n8D///wB////////////////////////////gJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////gAAAAAAAAAAAAAAAAAAH//////////B+H//+AB///////////////////////////+AYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////////8AAAAAAAAAAAAAAAAAAAH////n/////D////8AB///////////////////////////8AYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////+fAAAAAAAAAAAAAAAAAAAAH////l////+A+H//4Af///////////////////////////4AeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////x8AAAAAAAAAAAAAAAAAAAAH////w////8AQB//8A////////////////////////////4AfIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////BwAAAAAAAAAAAAAAAAAAPwH//8P8P///8AAA//+A////////////////////////////wA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////4AAAAAAAAAAAAAAAAAAAB/////wn8H///4AAAf/+Af///////////////////////////AD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////4AAAAAAAAAAAAAAAAAAAA////ABn+B///wAAAD/8AD/////////////////////////8cAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////8AAAAAAAAAAAAAAAAAAAA////ABz/A///wAeAB//AC/////////////////////////8AAHnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////+AAAAAAAAAAAAAAAAAAAB////gBg/4P//4D/AB//gAf////////////////////////wAAHiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////4AAAAAAAAAAAAAAAAAAAA///+AAgf8P/////wf//wAf////////////////////////wAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////gAAAAAAAAAAAAAAAAAAAA///wADwD/P//z//////4AP////////////////////////wAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////4AAAAAAAAAAAAAAAAAAAAA///gADwB/v/i///////4D//////////////////////j//gAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAAAAAAAAAAAAB///AADwAYn/B///////4B//////////////////////P/8AAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////gAAAAAAAAAAAAAAAAAAAAB///AADwAOD+D///////wB/////////////////////+GD8AAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////gAAAAAAAAAAAAAAAAAAAAD///gABAAeB/B///////gA/////////////////////wIH+AAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////AAAAAAAAAAAAAAAAAAAAAB///AAAAf4A/j///////gA/////////////////////4AH/AAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////+AAAAAAAAAAAAAAAAAAAAAA//+AAAA/4A/g///////wA/////////////////////8QH/AAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////+AAAAAAAAAAAAAAAAAAAAAA//8AA4aHgAeAf//////8A//////////////////////+AfgAE/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////+AAAAAAAAAAAAAAAAAAAAAA7/wP//+DgAcAf//////+A///////////////////////A/gAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////+AAAAAAAAAAAAAAAAAAAAAAB4Af//8AAAOABh5////////////////////////////wAfgAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////+AAAAAAAAAAAAAAAAAAAAAAAwH///8AAABAAAM////////////////////////////AAfgB//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////8AAAAAAAAAAAAAAAAAAAAAAB/////8AAAB+ADx///////////////////////////+AAfgf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////8AAAAAAAAAAAAAAAAAAAAAAB/////8AAAAQAD5///////////////////////////+AA+B//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////gAAAAAAAAAAAAAAAAAAAAAAD/////4AAAAAAAB////////////////////////////gA4H/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////AAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAD////////////////////////////gAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAD////////////////////////////wAA/6QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAB///////8AB8AAAH////////////////////////////wAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////gAAAAAAAAAAAAAAAAAAAAAAB////////gD/AAAH////////////////////////////4AAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAAAAAAAAAAAAAAAAAAAAAB////////gH/+AQP////////////////////////////8AAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAef//////////AAAAAAAAAAAAAAAAAAAAAAAD////////8D//5/P////////////////////////////8AAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAef//////////AAAAAAAAAAAAAAAAAAAAAAAD/////////n/////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOP//////////AAAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPH///////wE/AAAAAAAAAAAAAAAAAAAAAAAD///////////////////3///////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADn/////4DwAPgAAAAAAAAAAAAAAAAAAAAAAH///////////////////h///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB3/////gAAAPgAAAAAAAAAAAAAAAAAAAAAAP///////////////////h///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB7////+AAAAPgAAAAAAAAAAAAAAAAAAAAAD////////////////////g///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH9////8AAAAPgAAAAAAAAAAAAAAAAAAAAAH///////////////5////wf//////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8f///8AAAAPwgAAAAAAAAAAAAAAAAAAAAH///////////////x////4H//////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///8AAAAHz4AAAAAAAAAAAAAAAAAAAAP///////////////w////+D9/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOH///8AAAADyQAAAAAAAAAAAAAAAAAAAAf///////////////4f///+gS/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHH///8AAAADwQAAAAAAAAAAAAAAAAAAAA////////////////4f///+wG/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHh///4AAAABxgAAAAAAAAAAAAAAAAAAAA////////////////8P////wOB///////////////////+IAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHg///4AAAAABgAAAAAAAAAAAAAAAAAAAB////////////////+P////geAAAP////////////////8cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwf//4AAAAABgAAAAAAAAAAAAAAAAAAAB////////////////+P//////AAAP////////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYP//4AAAAAAgAAAAAAAAAAAAAAAAAAAD/////////////////D//////8AAP////////////////g8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcH//4AAAAPgAAAAAAAAAAAAAAAAAAAAH/////////////////B//////8AAB///////////////+A4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYH//4AAAB/5AAAAAAAAAAAAAAAAAAAAH/////////////////g///////AAA///////////////8A4AAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAD//4AAAB3/gAAAAAAAAAAAAAAAAAAAP/////////////////w///////AAA///////3//////+gAQAAAAAAAAAAAAAAAAAAAAAAAAABYAAAAAAAAAAAAAAAAD//4AABDAfwAAAAAAAAAAAAAAAAAAAP/////////////////w//////+AAAf//////j//////wAAQAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAB//8AA/gAB+AAAAAAAAAAAAAAAAAAAf/////////////////4//////+AAAf/////AD////+HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAD//8AB/gAB/gAAAAAAAAAAAAAAAAAAf/////////////////wf/////4AAAOf////gD////8GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAD//8AB/AAAfwAAAAAAAAAAAAAAAAAAH/////////////////wf/////4AAAAf///+AB////4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAB//+AD+AAA/n+AAAAAAAAAAAAAAAAAH/////////////////4H/////wAAAAf///8AA////wPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAA///AD/AAAAD/AAAAAAAAAAAAAAAAAH/////////////////4H/////wAAAAf///4AAf///wfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAP//4/+AAAgd/3AAAAAAAAAAAAAAAAH/////////////////4D/////wAAAAf///gAAP///weAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////+AAB8f/ngAAAAAAAAAAAAAAAH/////////////////8B/////AAAAAP///AAAP///4IAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////8AAA8AwHgAAAAAAAAAAAAAAAH/////////////////+B////+AAAAAP//+AAAH///8AAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAH/////////////////+A////4AAAAAP//4AAAH///8AAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAP//////////////////Af///QAAAAAH//4AAAH///+AAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//4QAAAAAAAAAAAAAAAAAAAAAAH//////////////////Af//4AAAAAAH//wAAAP3///gAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHD///AAAAAAAAAAAAAAAAAAAAAAP//////////////////gf//4AAAAAAH//AAAAGH///gAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAP//////////////////wf//gAAAAAAD/+AAAAAH///wAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAA///////////////////4f/8AAAAAAAD/+AAAAAH///wAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAAAAAAAAAAAAAAAAf//////////////////+P/wAAAAAAAB/+AAAAAD///wAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAAAAAAAAAAAAAAAAP///////////////////P+gAAAAAAAB/+AAAAAD///4AAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAAAAAAAAAAP////////////////////8AAAAAAAAB/+AAAAAB///4AAA9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAAP////////////////////gAAAAAAAAB/8AAAAAB///4AAAYOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wAAAyAAAAAAAAAAAAAAAAAP///////////////////4ABgAAAAAAA/8AAAAAD4f/4AAAIHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAD2AAAAAAAAAAAAAAAAAH///////////////////4AHgAAAAAAA/8AAAAABwP/4AAAHnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAA/ngAAAAAAAAAAAAAAAAD///////////////////4B/gAAAAAAAf8AAAAABwP/gAABDvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAB///H+AAAAAAAAAAAAAAA///////////////////8f/gAAAAAAAP8AAAAADgP/AAADH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAB////uAAAAAAAAAAAAAAA//////////////////////AAAAAAAAP8AAAAABgD+AAAGD2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4MD/f//4AAAAAAAAAAAAAAAf/////////////////////AAAAAAAAPyAAAAABgA4AAAMDyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+/H////+AAAAAAAAAAAAAAAP/////////////////////AAAAAAAAH7AAAAABwBwAAAcBjgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////AAAAAAAAAAAAAAAH////////////////////+AAAAAAAAHngAAAADwAgAAAQAngAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/x//////gAAAAAAAAAAAAAAH////////////////////+AAAAAAAADHgAAAAD4AAAAAgD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADx//////wAAAAAAAAAAAAAAD////////////////////8AAAAAAAABHwAAAAD4AAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAw//////8AAAAAAAAAAAAAAB////////////////////8AAAAAAAAAHwAAAAAYAAAAAAHvwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAA////////////////////4AAAAAAAAAHwAAAAAfAAAABgCegAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////+EAAAAAAAAAAAAAAP///////////////////4AAAAAAAAADwAAAAAPgAAADwAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////gAAAAAAAAAAAAAD///4D//////////////wAAAAAAAAACAAAAAAPwAAAH4ACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAB//+AD//////////////wAAAAAAAAAAAAAAD4PwAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////+AAAAAAAAAAAAAB/h4AD//////////////gAAAAAAAAAAAAAAD8H4AAA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////AAAAAAAAAAAAAAIAAAB7/////////////AAAAAAAAAAAAAAAB+H4AAA/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////AAAAAAAAAAAAAAAAAAAB////////////+AAAAAAAAAAAAAAAA/n4AAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////AAAAAAAAAAAAAAAAAAAAf///////////+AAAAAAAAAAAAAAAAPz4AAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////AAAAAAAAAAAAAAAAAAAAf///////////8AAAAAAAAAAAAAAAAH78AA//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAf///////////wAAAAAAAAAAAAAAAAH/8AE//4AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////4AAAAAAAAAAAAAAAAAAAf///////////AAAAAAAAAAAAAAAAAB/eAH//wACHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////4AAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAB/mAP//4cGPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////wAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAA/4AP//8/8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////gAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAA/8Af//h/4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////+AAAAAAAAAAAAAAAAAAA///////////wAAAAAAAAAAAAAAAAAAf4AP//hgAEAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////+4AAAAAAAAAAAAAAAAAB///////////gAAAAAAAAAAAAAAAAAAP4AH//zvgCH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAB///////////AAAAAAAAAAAAAAAAAAAP+AH//D+gAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////gAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAH/AD//D+AAB+DgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////0AAAAAAAAAAAAAAAAA//////////8AAAAAAAAAAAAAAAAAAAH/wD//D8AAA+P8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////+AAAAAAAAAAAAAAAAP/////////4AAAAAAAAAAAAAAAAAAAD/wD//H+ADh+f/gAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////AAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAAAB/4Av+D+B/4f//8AAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////gAAAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAAAAA/wAAeB+AwEf///wADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////wAAAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAAAAAfwAASBnAAAY///4AHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////8AAAAAAAAAAAAAAAB/////////gAAAAAAAAAAAAAAAAAAAAPwAAABtgAAAf//8AHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAB/////////AAAAAAAAAAAAAAAAAAAAAHwAAADjgAACB//8J8EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAA/////////AAAAAAAAAAAAAAAAAAAAAB+AAABhAAADA///P4GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////4AAAAAAAAAAAAAAA/////////AAAAAAAAAAAAAAAAAAAAAAfhAAAAAAADA///3wDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////4AAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAA//8AAAAAACAf//wADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////4AAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAAP/8AAAAAAAAf//gAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////4AAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAAA//gAAAAAAA///wAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////wAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAAAB/89zB4AAB/+D4AAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////wAAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAAAAAQ//HwAAAB+B4AAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////gAAAAAAAAAAAAAAAf////////wAAAAAAAAAAAAAAAAAAAAAAAABhAfAAAAA8A+AAAaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////gAAAAAAAAAAAAAAAP////////wAAAAAAAAAAAAAAAAAAAAAAAAAHwcAAAAAAAfgAAdAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////AAAAAAAAAAAAAAAAP////////4AAAAAAAAAAAAAAAAAAAAAAAAAAw4AAAAAAAfwAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////+AAAAAAAAAAAAAAAAH////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAwAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////8AAAAAAAAAAAAAAAAH////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////4AAAAAAAAAAAAAAAAH////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAdYAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////4AAAAAAAAAAAAAAAAP////////4AAcAAAAAAAAAAAAAAAAAAAAAAAAAAD/8AeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAP////////8AAcAAAAAAAAAAAAAAAAAAAAAAAAAAH/8AfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAf////////8AAcAAAAAAAAAAAAAAAAAAAAAAAAAAP/4AfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////gAAAAAAAAAAAAAAAAf////////8AB+AAAAAAAAAAAAAAAAAAAAAAAAAYf/4AfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////gAAAAAAAAAAAAAAAA/////////8AA+AAAAAAAAAAAAAAAAAAAAAAAAB8//wAfQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////gAAAAAAAAAAAAAAAA/////////8AB+AAAAAAAAAAAAAAAAAAAAAAAAD///wAf4AAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////gAAAAAAAAAAAAAAAA/////////4AH+AAAAAAAAAAAAAAAAAAAAAAAAH///wAf4AAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////gAAAAAAAAAAAAAAAB/////////4Af+AAAAAAAAAAAAAAAAAAAAAAAAP///+A/4AAAAAAGAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////gAAAAAAAAAAAAAAAB/////////4D/+AAAAAAAAAAAAAAAAAAAAAAAA/////A/4AAAAAADAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////AAAAAAAAAAAAAAAAB/////////gD/8AAAAAAAAAAAAAAAAAAAAAAAB/////w/8AAAAAABAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////AAAAAAAAAAAAAAAAB/////////AH/4AAAAAAAAAAAAAAAAAAAAAAAD/////5/8AAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////AAAAAAAAAAAAAAAAB////////4AD/4AAAAAAAAAAAAAAAAAAAAAAAD///////+AAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAB////////wAD/4AAAAAAAAAAAAAAAAAAAAAAAD///////+AAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAA////////gAD/4AAAAAAAAAAAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAAf//////+AAD/4AAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAAf//////+AAD/wAAAAAAAAAAAAAAAAAAAAAAD/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////8AAAAAAAAAAAAAAAAAP//////8AAD/wAAAAAAAAAAAAAAAAAAAAAAP/////////8AAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAP//////8AAH/gAAAAAAAAAAAAAAAAAAAAAB//////////8AAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAH//////+AAP/gAAAAAAAAAAAAAAAAAAAAAP//////////+AAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAH//////+AAP/AAAAAAAAAAAAAAAAAAAAAA///////////+AAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////gAAAAAAAAAAAAAAAAAD///////AAP/AAAAAAAAAAAAAAAAAAAAAB////////////wAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////gAAAAAAAAAAAAAAAAAD///////AAP/AAAAAAAAAAAAAAAAAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////gAAAAAAAAAAAAAAAAAAD///////AAH/AAAAAAAAAAAAAAAAAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////AAAAAAAAAAAAAAAAAAAD///////AAH/AAAAAAAAAAAAAAAAAAAAAB////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////8AAAAAAAAAAAAAAAAAAAD//////+AAH+AAAAAAAAAAAAAAAAAAAAAD////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAAAAAAAAAAAAAAB//////4AAD+AAAAAAAAAAAAAAAAAAAAAB////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAAAAAAAAAAAAAAAAAB//////gAAB4AAAAAAAAAAAAAAAAAAAAAA/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAAAAAAAAAAAAAAAAAB//////AAAAgAAAAAAAAAAAAAAAAAAAAAD/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAB//////AAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAAf////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////+AAAAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////4AAAAAAAAAAAAAAAAAAAAAH////8AAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////wAAAAAAAAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////wAAAAAAAAAAAAAAAAAAAAAB////wAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////gAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAH////w///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAAAAAAAAAA///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAH///4Af/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAH//+AAD/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////4AAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//4AAB/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAAAAAAAAAAA//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAA9////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////gAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+CAAAA5////4AAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////+eAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAT////wAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAH////wAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///AAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///AAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAAAAAAAf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHPAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYYAAAAAAAPPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//zgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf4AAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAfoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAb///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAb//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//wACQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP3wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAeAABAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAYAAAB/AA/wAAgAH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAAAAAA8AAAP/////gH///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////AIAAAAAP////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4//AAAB//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////gAAP//////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AH/////////wAA/////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAef/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/4P/////////wAB//////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAEAID4AAA/////////////wH////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/f/wAAAAAAAAAAAAAAAAAAAAAA/4///wf/////////////8AP////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAAAACAAA//////////////////////gP///////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///4AAAAAAAAAAAAAAAAHH/+f//////////////////////B/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAB/iAAAAAAB//n/4AAAAAAAAAAAAAAAAf/////////////////////////8B/////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAAAA//n/8AAAAAAAAAAAAAAAB/////////////////////////////////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAP/BAAQAAAAAQP/8AAAAAAAAAAAAAAAf////////////////////////////////////////////////////////////+AAAAAAAAAAAAAAAAAAAAHgQIAAAAH/wf//8AwgD///+AAAAAAAAAAAAAAH/////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAA8/wAgAAH/////////////+AAAAAAAAAAAAAAH/////////////////////////////////////////////////////////////4AAAAAAAAAAAAAAAAAB//+Hv//5AAD/////////////8AAAAAAAAAAAAAAD////////////////////////////////////////////////////////////+AAAAAAAAAAAAAAAAAD/////////+A8P////////////AAAAAAAAAAAAAAAP////////////////////////////////////////////////////////////wAAAAAAAAAAAAAAAeP/////////////////////////8AAAAAAAAAAAAAAD/////////////////////////////////////////////////////////////AAAAAAAAAAAAAAAAf//////////////////////////gAAAAAAAAAAAAAB/////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAf/////////////////////////wAAAAAAAAAAAAD///////////////////////////////////////////////////////////////8AAAAAAAAAAAAYAAP/////////////////////////4AAAAAAAAAAAAAP///////////////////////////////////////////////////////////////4AAAAAAAAAAAAf///////////////////////////AAAAAAAAAAAAAAD////////////////////////////////////////////////////////////////+AAAAAAAAAAAAf///////////////////////////4AAAAAAAAIAAAD/////////////////////////////////////////////////////////////////+AAAAAAAAAAHwf///////////////////////////gAAAAAAAH/4AA///////////////////////////////////////////////////////////////////8AAAAAAAAAP8A//////////////////////////gAAAAAAAAP/4AA///////////////////////////////////////////////////////////////////8AAAAAAAAAB/Af/////////////////////////AAAAAAAAAf/8AA//////////////////////////////////////////////////////////////////8AAAAAAAAAAAQAAAH///////////////////////4AAAAGAAD//8AAAA///////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAf///////////////////////8AB//gA///8AAAAP//////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAB/////////////////////////wA//gB//4AAAH////////////////////////////////////////////////////////////////4AAAAAAAAAAAAAD//////////////////////////////gBAAAQAAP//////////////////////////////////////////////////////////////////+AAAAAAAAAAAAAAP//////////////////////////////AAAAP/h////////////////////////////////////////////////////////////////////AAAAAAAAAAAAAAA///////////////////////////////gA////////////////////////////////////////////////////////////////////////8AAAAAAAAAAAAAB///////////////////////////////5//////////////////////////////////////////////////////////////////////////gAAAAAAAAAAAAB///////////////////////////////////////////////////////////////////////////////////////////////////////////wAAAAAAIAAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////4AAAf4f+AAAAAB/////////////////////////////////////////////////////////////////////////////////////////////////////////////4/////wAAAAA//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+AP////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////",$w=Uint8Array.from(atob(Kw),r=>r.charCodeAt(0));function K0(r,e){let t=(Math.floor((r+180)*2)%720+720)%720,n=Math.max(0,Math.min(359,Math.floor((90-e)*2)));return($w[n*90+(t>>3)]&128>>(t&7))!==0}function fu(r,e,t,n,i,s,o,a,A){let l=2*(i+s);for(let c=0;c<o;c+=1){let u=(c+Math.random()*.65)/o*l,h=0,f=0;u<i?(h=-i/2+u,f=s/2):u<i+s?(h=i/2,f=s/2-(u-i)):u<2*i+s?(h=i/2-(u-i-s),f=-s/2):(h=-i/2,f=-s/2+(u-2*i-s)),r.push({x:e+h,y:t+f,z:n,brightness:a,isSatellite:A})}}function du(r,e,t,n,i,s,o,a,A,l){for(let c=0;c<a;c+=1){let u=(c+Math.random()*.5)/a;r.push({x:e+(i-e)*u,y:t+(s-t)*u,z:n+(o-n)*u,brightness:A,isSatellite:l})}}function Jw(r){let e=[],t=f=>Math.max(4,Math.round(f*r/6e3));fu(e,0,0,0,2.72,1.72,t(520),1,0),fu(e,-1.94,-.1,.26,.66,1.12,t(220),.94,1),fu(e,1.96,.26,.22,.88,.64,t(210),.94,1),fu(e,1.72,-.56,.34,.68,.42,t(150),.9,1),du(e,-1.36,.05,.02,-1.61,-.02,.24,t(45),.78,1),du(e,-1.36,-.34,.02,-1.61,-.42,.26,t(35),.78,1),du(e,1.36,.28,.02,1.52,.26,.2,t(42),.78,1),du(e,1.24,-.48,.04,1.38,-.54,.32,t(38),.74,1);let n=[{cx:0,cy:0,cz:.015,w:2.72,h:1.72,satellite:0,share:.49,kind:"editor"},{cx:-1.94,cy:-.1,cz:.275,w:.66,h:1.12,satellite:1,share:.22,kind:"database"},{cx:1.96,cy:.26,cz:.235,w:.88,h:.64,satellite:1,share:.16,kind:"preview"},{cx:1.72,cy:-.56,cz:.355,w:.68,h:.42,satellite:1,share:.13,kind:"terminal"}],i=r-e.length,s="#e6eef8",o="#80b9ff",a="#ffcb5a",A="#9cdbb1",l="#ff3030",c="#f090ff",u="#30ff30",h="#3090ff";return n.forEach((f,g)=>{let m=document.createElement("canvas");m.width=800,m.height=Math.round(800*f.h/f.w);let p=m.getContext("2d",{willReadFrequently:!0});if(!p)throw new Error("Unable to create workspace particle targets");let d=m.width,y=m.height;p.save(),p.beginPath(),p.rect(14,14,d-28,y-28),p.clip(),p.textBaseline="middle",p.font="20px monospace";let M=(R,v,x,C=s)=>{p.fillStyle=C,p.fillText(R,v,x)},_=(R,v,x,C,L=s)=>{p.strokeStyle=L,p.lineWidth=2,p.beginPath(),p.moveTo(R,v),p.lineTo(x,C),p.stroke()};f.kind==="editor"?(M("CODE / EVLOID",32,34,s),M("main  \u2022",660,34,a),_(22,68,d-22,68),M("app.tsx  *",35,95,a),M("TypeScript",620,95,o),_(22,112,d-22,112,"#8a8a8a"),[["01  ","import ","{ createApp } from './core';"],["02  ","import ","{ build } from './studio';"],["03  ","",""],["04  ","const ","project = createApp({"],["05  ","  name: ","'EVLOID',"],["06  ","  craft: ","'digital experiences',"],["07  ","  launch: ","() => build()"],["08  ","","});"],["09  ","",""],["10  ","","project.launch();"]].forEach(([v,x,C],L)=>{let B=132+L*31;M(v,35,B,"#8a8a8a"),M(x,85,B,o),M(C,85+p.measureText(x).width,B,L===4||L===5?A:s)}),M("|",289,411,l),M("Ln 10   TypeScript",510,y-25,"#8a8a8a")):f.kind==="database"?(p.font="31px monospace",M("SQL / DATABASE",34,42,a),_(25,85,d-25,85),M("evloid_db",34,132,o),_(34,162,720,162,"#8a8a8a"),["SELECT","  project, status","FROM projects","WHERE active = true;","","RESULTS","id   project    status","01   website    live","02   api        ready"].forEach((v,x)=>M(v,34,208+x*65,x===0||x===2||x===3?o:x===5?a:x>=7?A:s)),_(34,570,720,570,"#8a8a8a"),M("connected  \u2022",34,860,h)):f.kind==="preview"?(p.font="25px monospace",M("LIVE PREVIEW",30,34,a),_(20,65,d-20,65),M("localhost:3000",34,92,o),_(28,115,d-28,115),p.font="900 25px Orbitron, monospace",M("EVLOID",55,155,s),p.font="25px monospace",M("BUILD SOMETHING",55,208,h),_(55,244,600,244,"#8a8a8a"),_(55,268,520,268,"#8a8a8a"),p.strokeStyle=a,p.strokeRect(55,305,230,48),M("EXPLORE",80,329,a),M("LIVE  \u2022",610,y-28,h)):(p.font="28px monospace",M("GIT / DEPLOY",30,42,a),_(20,75,d-20,75),M("> npm run build",34,120,s),M("  compiling...",34,165,u),M("> git push origin main",34,210,s),M("  deploy successful",34,255,A),M("> _",34,300,l)),p.restore();let w=p.getImageData(0,0,d,y).data,T=[];for(let R=14;R<y-14;R+=2)for(let v=14;v<d-14;v+=2){let x=(R*d+v)*4,C=w[x+3]/255;if(C<.18)continue;let L=w[x],B=w[x+1],U=w[x+2],H=L>230&&B<90&&U<90?4:B>220&&L<90?6:L>180&&U>180&&B<180?5:U>220&&L<100?7:L>230&&B>150&&U<130?2:B>170&&L<190&&U<200?3:U>220&&L<180?1:0;T.push({x:f.cx+(v/d-.5)*f.w,y:f.cy+(.5-R/y)*f.h,z:f.cz,brightness:.7+C*.3,isSatellite:f.satellite,style:H,content:!0})}if(!T.length)throw new Error("Workspace panel particle target is empty");let S=g===n.length-1?r-e.length:Math.floor(i*f.share);for(let R=0;R<S;R+=1)e.push(T[Math.floor((R+.5)*T.length/S)])}),e}function jw(){let r=[],e=[],t=(s,o,a,A,l,c)=>{let u=o-l/2,h=o+l/2,f=a-c/2,g=a+c/2;s.push(u,g,A,h,g,A,h,g,A,h,f,A,h,f,A,u,f,A,u,f,A,u,g,A)};t(r,0,0,0,2.72,1.72),r.push(-1.36,.68,0,1.36,.68,0),t(e,-1.94,-.1,.26,.66,1.12),e.push(-2.27,.3,.26,-1.61,.3,.26),t(e,1.96,.26,.22,.88,.64),e.push(1.52,.46,.22,2.4,.46,.22),t(e,1.72,-.56,.34,.68,.42),e.push(-1.36,.05,.02,-1.61,-.02,.24,-1.36,-.34,.02,-1.61,-.42,.26,1.36,.28,.02,1.52,.26,.2,1.24,-.48,.04,1.38,-.54,.32);let n=new an;n.setAttribute("position",new xn(r,3));let i=new an;return i.setAttribute("position",new xn(e,3)),{geometry:n,satelliteGeometry:i}}function $0(r,e,t){let n=new Qt;r.add(n);let i=t||(navigator.hardwareConcurrency||4)<8,s=i?5400:10800,o=i?300:650,a=1.48,A=Jw(s),l=new Float32Array(s*3),c=new Float32Array(s*3),u=new Float32Array(s*4),h=new Float32Array(s*2),f=new Float32Array(s),g=new Float32Array(s),m=Math.PI*(3-Math.sqrt(5)),p=s*8,d=[];for(let b=0;b<p;b+=1){let W=1-2*((b+.5)/p),$=Math.sqrt(Math.max(0,1-W*W)),ee=m*b,te=Math.cos(ee)*$,Ae=Math.sin(ee)*$,le=Math.asin(W)*180/Math.PI,ue=Math.atan2(Ae,te)*180/Math.PI;K0(ue,le)&&d.push(te,W,Ae)}let y=d.length/3;for(let b=0;b<s;b+=1){let W=Math.floor((b+.5)*y/s)*3;l[b*3]=d[W]*a,l[b*3+1]=d[W+1]*a,l[b*3+2]=d[W+2]*a;let $=A[b];f[b]=$.style||0,g[b]=$.content?1:0,c[b*3]=$.x,c[b*3+1]=$.y,c[b*3+2]=$.z,u[b*4]=Math.random(),u[b*4+1]=Math.random(),u[b*4+2]=Math.random(),u[b*4+3]=Math.random(),h[b*2]=.9+u[b*4+1]*.1,h[b*2+1]=$.brightness*($.isSatellite>.5?-1:1)}let M=new an;M.setAttribute("position",new wt(l,3)),M.setAttribute("aWebPos",new wt(c,3)),M.setAttribute("aSeed",new wt(u,4)),M.setAttribute("aRole",new wt(h,2)),M.setAttribute("aUiStyle",new wt(f,1)),M.setAttribute("aUiContent",new wt(g,1));let _={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uMorph:{value:0},uSwirl:{value:0},uSatellites:{value:0},uGlobeAngle:{value:-Math.PI/4},uGlobeYOffset:{value:0},uWebTilt:{value:new at(0,0)},uWorkspaceScale:{value:1}},w=new Xn({transparent:!0,depthWrite:!1,blending:js,uniforms:_,vertexShader:`
      attribute vec3 aWebPos;
      attribute vec4 aSeed;
      attribute vec2 aRole;
      attribute float aUiStyle;
      attribute float aUiContent;

      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uMorph;
      uniform float uSwirl;
      uniform float uSatellites;
      uniform float uGlobeAngle;
      uniform float uGlobeYOffset;
      uniform vec2 uWebTilt;
      uniform float uWorkspaceScale;

      varying float vAlpha;
      varying float vSilver;
      varying float vSeed;
      varying float vGold;
      varying float vUiStyle;
      varying float vUiContent;

      mat2 rot2(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        float stagger = aSeed.x;
        float localMorph = smoothstep(stagger * 0.22, 0.78 + stagger * 0.22, uMorph);
        float arc = sin(localMorph * 3.14159265);

        // Rotate only around the geographic north-south axis.
        vec3 globePos = position;
        globePos.xz = rot2(uGlobeAngle) * globePos.xz;
        vec3 globeNormal = globePos;
        globePos.y += uGlobeYOffset;

        // Ambient floating micro-drift on particles.
        float floatPhase = uTime * (0.45 + aSeed.y * 0.55) + aSeed.z * 6.2831;
        vec3 microDrift = vec3(
          sin(floatPhase),
          cos(floatPhase * 0.83 + aSeed.w * 3.14),
          sin(floatPhase * 0.67 - aSeed.x * 4.2)
        ) * (0.044 * arc);

        // Target website coordinates with gentle 3D inspection tilt in Phase 3.
        vec3 webPos = aWebPos;
        float isSatellite = aRole.y < 0.0 ? 1.0 : 0.0;
        if (isSatellite > 0.5) {
          float satScale = mix(0.65, 1.0, uSatellites);
          webPos *= satScale;
        }
        webPos *= uWorkspaceScale;
        webPos.xz = rot2(uWebTilt.x) * webPos.xz;
        webPos.yz = rot2(uWebTilt.y) * webPos.yz;

        // Swirling helical trajectory between globe and website interface.
        float swirlAngle = arc * uSwirl * (1.8 + aSeed.y * 2.2);
        vec3 midPos = mix(globePos, webPos, localMorph);
        midPos.xz = rot2(swirlAngle) * midPos.xz;
        float radialExpand = arc * abs(uSwirl) * (0.35 + aSeed.z * 0.72);
        vec3 swirlOut = normalize(midPos + vec3(0.001, 0.002, 0.001)) * radialExpand;
        swirlOut.y += sin(localMorph * 6.2831 + aSeed.w * 6.2831) * arc * 0.22;

        vec3 finalPos = midPos + swirlOut + microDrift;

        vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        // Depth-aware lighting & Phase 3 satellite fade.
        // Test the surface normal against the actual camera direction, including
        // perspective, so rear land never shows through oceans.
        vec3 viewNormal = normalize(normalMatrix * globeNormal);
        float facing = dot(viewNormal, normalize(-mvPosition.xyz));
        float front = smoothstep(0.0, 0.035, facing);
        float globeDepth = max(0.0, facing);
        float globeBright = aRole.x * front * mix(0.88, 1.0, globeDepth);
        float webBright = abs(aRole.y) * mix(1.0, uSatellites, isSatellite);
        // Animate content only. Frame and connector particles keep their positions.
        float cursor = 1.0 - step(.25, abs(aUiStyle - 4.0));
        float folder = 1.0 - step(.25, abs(aUiStyle - 5.0));
        float terminal = 1.0 - step(.25, abs(aUiStyle - 6.0));
        float preview = 1.0 - step(.25, abs(aUiStyle - 7.0));
        float syntax = 1.0 - step(.25, abs(aUiStyle - 1.0));
        float blink = mix(.18, 1.0, step(0.0, sin(uTime * 3.1)));
        float expansion = .7 + .3 * smoothstep(-.5,.5,sin(uTime * .8));
        float typing = .75 + .25 * smoothstep(-.6,.6,sin(uTime * 1.4 + aWebPos.x * 5.0));
        float codeLine = (1.0 - step(.028, abs(aWebPos.y + .537))) * step(-1.1, aWebPos.x) * step(aWebPos.x, -.37) * (1.0 - isSatellite);
        float typedTo = -1.1 + .73 * fract(uTime * .20);
        float typed = .3 + .7 * (1.0 - smoothstep(typedTo, typedTo + .04, aWebPos.x));
        webBright *= mix(1.0, typed, codeLine * (1.0 - cursor));
        webBright *= mix(1.0, blink, cursor) * mix(1.0, expansion, folder);
        webBright *= mix(1.0, .8 + .2 * sin(uTime * 1.3), terminal);
        webBright *= mix(1.0, .9 + .1 * sin(uTime * 1.5), preview) * mix(1.0, typing, syntax);
        webBright *= mix(1.0, .48, aUiContent);
        vUiContent = aUiContent * localMorph;
        vUiStyle = aUiStyle;
        float baseAlpha = mix(globeBright * 1.5, webBright, localMorph);

        float twinkle = 0.82 + 0.18 * sin(uTime * (1.6 + aSeed.w * 2.1) + aSeed.z * 25.0);
        vAlpha = clamp(baseAlpha * twinkle + arc * 0.16, 0.0, 1.0);
        vSilver = mix(globeDepth * 0.75, 0.85, localMorph);
        vSeed = aSeed.w;
        vGold = step(0.935, aSeed.z) * step(0.65, aRole.x) * localMorph;

        float baseSize = mix(12.0 + aRole.x * 8.2, 9.5 + abs(aRole.y) * 5.0, localMorph);
        gl_PointSize = clamp((baseSize + arc * 5.0 + vGold * 3.0) * mix(1.0, 1.4, vUiContent) * uPixelRatio / max(1.0, -mvPosition.z), 1.4, 15.0);
      }
    `,fragmentShader:`
      precision highp float;

      varying float vAlpha;
      varying float vSilver;
      varying float vSeed;
      varying float vGold;
      varying float vUiStyle;
      varying float vUiContent;
      uniform float uMorph;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * mix(18.0, 6.5, vUiContent));
        float halo = smoothstep(0.5, 0.05, d) * mix(0.50, 0.20, vUiContent);
        float intensity = (core + halo) * vAlpha;

        vec3 pureWhite = vec3(0.949, 0.957, 0.945);
        vec3 coolSilver = vec3(0.76, 0.78, 0.76);
        vec3 accentGold = vec3(1.0, 0.788, 0.157);
        vec3 color = mix(coolSilver, pureWhite, clamp(core * 0.85 + vSilver * 0.25, 0.0, 1.0));
        color = mix(color, accentGold, vGold * (1.0 - core * 0.35));
        vec3 syntaxColor = color;
        if (vUiStyle > .5 && vUiStyle < 1.5) syntaxColor = vec3(.82,.85,.82);
        else if (vUiStyle > 1.5 && vUiStyle < 2.5) syntaxColor = vec3(1.0,.80,.35);
        else if (vUiStyle > 2.5 && vUiStyle < 3.5) syntaxColor = vec3(.84,.87,.84);
        color = mix(color, syntaxColor, uMorph * .65);

        gl_FragColor = vec4(color, clamp(intensity, 0.0, 1.0));
      }
    `}),T=new Ir(M,w);n.add(T);let S=new an,R=Dt.degToRad(11.0168),v=Dt.degToRad(76.9558);S.setAttribute("position",new xn([Math.cos(R)*Math.cos(v)*a*1.012,Math.sin(R)*a*1.012,Math.cos(R)*Math.sin(v)*a*1.012],3));let x=new Xn({transparent:!0,depthWrite:!1,blending:js,uniforms:_,vertexShader:`uniform float uTime, uGlobeAngle, uGlobeYOffset, uPixelRatio, uMorph; varying float vVisible;
      mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
      void main() { vec3 p = position; p.xz = rot2(uGlobeAngle) * p.xz;
        vec3 globeNormal = p; p.y += uGlobeYOffset;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float facing = dot(normalize(normalMatrix * globeNormal), normalize(-mv.xyz));
        vVisible = smoothstep(0.0, 0.12, facing) * (1.0 - smoothstep(0.0, 0.3, uMorph)); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(105.0 * uPixelRatio / max(1.0, -mv.z), 12.0, 40.0); }`,fragmentShader:`uniform float uTime; varying float vVisible; void main() {
      float d = length(gl_PointCoord - vec2(0.5)); if (d > 0.5) discard;
      float pulse = 0.8 + 0.2 * sin(uTime * 2.2);
      float core = 1.0 - smoothstep(0.08, 0.15, d);
      float glow = exp(-d * 13.0) * 0.7;
      float wave = fract(uTime * 0.28); float ripple = exp(-pow((d - wave * 0.45) * 55.0, 2.0)) * (1.0 - wave) * 0.5;
      gl_FragColor = vec4(1.0, 0.025, 0.06, (core * pulse + glow + ripple) * vVisible);
    }`}),C=new Ir(S,x);n.add(C);let L=new Float32Array(o*3),B=new Float32Array(o*2),U=Math.ceil(Math.sqrt(o*1.7)),H=Math.ceil(o/U);for(let b=0;b<o;b+=1){let W=b%U,$=Math.floor(b/U);L[b*3]=(W+Math.random())/U,L[b*3+1]=($+Math.random())/H,B[b*2]=Math.random(),B[b*2+1]=Math.random()}let N=new an;N.setAttribute("position",new wt(L,3)),N.setAttribute("aDustSeed",new wt(B,2));let k=new Xn({transparent:!0,depthWrite:!1,depthTest:!1,blending:js,uniforms:{uTime:_.uTime,uPixelRatio:_.uPixelRatio},vertexShader:`attribute vec2 aDustSeed; uniform float uTime, uPixelRatio; varying float vDustAlpha;
      void main() {
        float phase = uTime * .15 + aDustSeed.x * 6.2831;
        vec2 p = position.xy + vec2(sin(phase), cos(phase * .8 + aDustSeed.y * 4.0)) * (.002 + .004 * aDustSeed.y);
        p = fract(p); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
        float twinkle = .5 + .5 * sin(uTime * (.65 + aDustSeed.y) + aDustSeed.x * 19.0);
        vDustAlpha = (.20 + .36 * pow(twinkle, 3.0)) * (.55 + .45 * aDustSeed.y);
        gl_PointSize = (1.1 + 1.5 * aDustSeed.y + step(.94, aDustSeed.x) * 2.0) * uPixelRatio;
      }`,fragmentShader:`precision highp float; varying float vDustAlpha;
      void main() { float d = length(gl_PointCoord - vec2(.5)); if (d > .5) discard;
        float glow = exp(-d * d * 12.0) * vDustAlpha;
        gl_FragColor = vec4(.949, .957, .945, glow); }`}),F=new Ir(N,k);F.frustumCulled=!1,F.renderOrder=-10,r.add(F);let{geometry:J,satelliteGeometry:I}=jw(),re=new Pr({color:15922417,transparent:!0,opacity:0,depthWrite:!1}),de=new Pr({color:15922417,transparent:!0,opacity:0,depthWrite:!1}),ye=new Qt,z=new cs(J,re),Z=new cs(I,de);ye.add(z,Z),n.add(ye);let Q={morph:0,swirl:0,wireframe:0,satellites:0},ie=0,pe=0,Ie=0,Me=0,Le=0,He=0,se=0,D=!1;function qe(){!e&&!D&&matchMedia("(hover: none), (pointer: coarse)").matches&&(D=!0,se=8)}let Pe=b=>{let W=Dt.clamp(b,0,1);return W*W*(3-2*W)};function q(b,W){_.uPixelRatio.value=Math.min(window.devicePixelRatio||1,b<700?1.5:2);let $=b/Math.max(1,W),ee=$<.72?.62:$<1.05?.78:1;n.scale.setScalar(ee);let te=$<.72?6.9:$<1.05?6:5.35,Ae=2*Math.tan(Dt.degToRad(21))*te,le=Math.max(0,Math.min(Ae*.26,Ae*.46-a*ee)),ue=Math.min(45,Math.max(35,W*.05));_.uGlobeYOffset.value=b<=760?Math.max(0,le-Ae*ue/Math.max(1,W))/ee:0;let Ve=Ae*.7/(1.72*ee),ae=Ae*$*.74/(4.8*ee);_.uWorkspaceScale.value=Math.max(.1,Math.min(Ve,ae,1.55))}function Se(b,W){!e&&!D&&(D=!0,se=0),ie=Dt.clamp(b,-1,1),pe=Dt.clamp(W,-1,1)}function it(b){Le=Dt.clamp(b,0,1)}function me(b){if(!e&&(He+=b,D)){let Ve=se%13,ae=Pe(Ve/2.5),ce=Pe((Ve-2.5-3)/2.5);Q.morph=ae*(1-ce),Q.wireframe=Q.morph,Q.satellites=Q.morph;let Fe=Ve<2.5+3?1:-1;Q.swirl=Fe*Math.sin(Q.morph*Math.PI)*.8,se+=b}Ie+=(ie-Ie)*.06,Me+=(pe-Me)*.06,_.uTime.value=He,_.uMorph.value=Q.morph,_.uSwirl.value=Q.swirl,_.uSatellites.value=Q.satellites,_.uGlobeAngle.value=-Math.PI/4+Math.sin(He*.16)*(Math.PI/12);let W=Math.sin(He*.45)*.18*Q.morph+Ie*.16,$=Math.cos(He*.35)*.07*Q.morph-Me*.12;_.uWebTilt.value.set(W,$),ye.rotation.set($,W,0),ye.scale.setScalar(_.uWorkspaceScale.value),re.opacity=Q.wireframe*.34,de.opacity=Q.wireframe*Q.satellites*.28;let ee=Dt.lerp(.65,1,Q.satellites);Z.scale.setScalar(ee),n.position.y=.08+Le*.65,n.position.z=-Le*2.2}function P(){r.remove(n),r.remove(F),S.dispose(),x.dispose(),M.dispose(),w.dispose(),N.dispose(),k.dispose(),J.dispose(),I.dispose(),re.dispose(),de.dispose()}return{start:qe,resize:q,setPointer:Se,setScrollProgress:it,update:me,dispose:P}}var bn=()=>matchMedia("(max-width: 900px) and (pointer: coarse)").matches,UA=new Set;function od(r){bn()&&(r.isActive?UA.add(r):UA.delete(r),document.documentElement.classList.toggle("mobile-pin-active",UA.size>0))}function ad(r){r&&(UA.delete(r),document.documentElement.classList.toggle("mobile-pin-active",UA.size>0))}function ds(r){let e=Math.min(window.devicePixelRatio||1,1),t=0,n=0,i=0;return r(e),s=>{let o=s-t;if(t=s,o<=0||o>200){n=0,i=0;return}i++,o>28&&n++,i>=45&&(n/i>.6&&e>.75&&(e=.75,r(e)),i=0,n=0)}}function pu(r,e){let t=document.querySelector(r);if(!bn()||!t||!("IntersectionObserver"in window)){e();return}let n=new IntersectionObserver(i=>{i.some(s=>s.isIntersecting)&&(n.disconnect(),e())},{rootMargin:"100% 100%"});n.observe(t)}function J0(r,e,t){let n=new Li({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"}),i=bn(),s=i?ds(w=>n.setPixelRatio(w)):null;n.setClearColor(328965,0),n.outputColorSpace=bt;let o=new qn,a=new jt(42,1,.1,40);a.position.set(0,0,5.4),a.lookAt(0,0,0);let A=$0(o,t,i),l=!0,c=!1,u=0,h=0,f=()=>{!u&&!c&&l&&!document.hidden&&(u=requestAnimationFrame(g))};function g(w){if(u=0,c||!l||document.hidden)return;s?.(w);let T=h?Math.min((w-h)/1e3,.05):.016;h=w,A.update(T),n.render(o,a),t?h=0:f()}function m(){let w=Math.max(1,r.clientWidth),T=Math.max(1,r.clientHeight),S=w/T;i||n.setPixelRatio(Math.min(window.devicePixelRatio||1,w<700?1.25:1.75)),n.setSize(w,T,!1),a.aspect=S,a.position.z=S<.72?6.9:S<1.05?6:5.35,a.updateProjectionMatrix(),A.resize(w,T),f()}let p=new IntersectionObserver(w=>{l=w[0].isIntersecting,l?(h=0,f()):u&&(cancelAnimationFrame(u),u=0,h=0)},{threshold:0});p.observe(e);let d=new ResizeObserver(m);d.observe(r);let y=()=>{document.hidden?u&&(cancelAnimationFrame(u),u=0,h=0):(h=0,f())};document.addEventListener("visibilitychange",y);let M=w=>{if(t||w.pointerType!=="mouse")return;let T=e.getBoundingClientRect(),S=((w.clientX-T.left)/Math.max(1,T.width)-.5)*2,R=((w.clientY-T.top)/Math.max(1,T.height)-.5)*2;A.setPointer(S,R),f()},_=()=>{A.setPointer(0,0),f()};return matchMedia("(hover: hover) and (pointer: fine)").matches&&(e.addEventListener("pointermove",M,{passive:!0}),e.addEventListener("pointerleave",_)),e.classList.add("has-promise-webgl"),m(),{ready:Promise.resolve(!0),start(){t||(A.start(),h=0,f())},setScrollProgress(w){A.setScrollProgress(w),f()},dispose(){c=!0,u&&cancelAnimationFrame(u),p.disconnect(),d.disconnect(),document.removeEventListener("visibilitychange",y),e.removeEventListener("pointermove",M),e.removeEventListener("pointerleave",_),A.dispose(),n.dispose()}}}function Ad(r,e){if(e===Nf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===aa||e===NA){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let A=0;A<a.count;A++)o.push(A);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===aa)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var cr=class extends sr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Or.extractUrlBase(e);o=Or.resolveURL(l,this.path)}else o=Or.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},A=new na(this.manager);A.setPath(this.path),A.setResponseType("arraybuffer"),A.setRequestHeader(this.requestHeader),A.setWithCredentials(this.withCredentials),A.load(e,function(l){try{s.parse(l,o,function(c){t(c),s.manager.itemEnd(e)},a)}catch(c){a(c)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},A=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(A.decode(new Uint8Array(e,0,4))===n_){try{o[ct.KHR_BINARY_GLTF]=new Pd(e)}catch(u){i&&i(u);return}s=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else s=JSON.parse(A.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ud(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let u=this.pluginCallbacks[c](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let c=0;c<s.extensionsUsed.length;++c){let u=s.extensionsUsed[c],h=s.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:o[u]=new fd;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[u]=new Id(s,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[u]=new Ld;break;case ct.KHR_MESH_QUANTIZATION:o[u]=new Dd;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Qw(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hd=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,A=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,c=new Xe(16777215);A.color!==void 0&&c.setRGB(A.color[0],A.color[1],A.color[2],yn);let u=A.range!==void 0?A.range:0;switch(A.type){case"directional":l=new Yt(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Js(c),l.distance=u;break;case"spot":l=new TA(c),l.distance=u,A.spot=A.spot||{},A.spot.innerConeAngle=A.spot.innerConeAngle!==void 0?A.spot.innerConeAngle:0,A.spot.outerConeAngle=A.spot.outerConeAngle!==void 0?A.spot.outerConeAngle:Math.PI/4,l.angle=A.spot.outerConeAngle,l.penumbra=1-A.spot.innerConeAngle/A.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+A.type)}return l.position.set(0,0,0),kr(l,A),A.intensity!==void 0&&(l.intensity=A.intensity),l.name=t.createUniqueName(A.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(A){return n._getNodeRef(t.cache,a,A)})}},fd=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return mi}extendParams(e,t,n){let i=[];e.color=new Xe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],yn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,bt))}return Promise.all(i)}},dd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new at(a,a)}return Promise.all(s)}},md=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},gd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},_d=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],yn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,bt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(a[0],a[1],a[2],yn),Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Md=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(a[0],a[1],a[2],yn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,bt)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Td=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],A=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(A=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,A);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ed=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],A=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(A=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,A);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Rd=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let A=i.byteOffset||0,l=i.byteLength||0,c=i.count,u=i.byteStride,h=new Uint8Array(a,A,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(c,u,h,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(c*u);return o.decodeGltfBuffer(new Uint8Array(f),c,u,h,i.mode,i.filter),f})})}else return null}},Cd=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Di.TRIANGLES&&l.mode!==Di.TRIANGLE_STRIP&&l.mode!==Di.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],A={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(c=>(A[l]=c,A[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let c=l.pop(),u=c.isGroup?c.children:[c],h=l[0].count,f=[];for(let g of u){let m=new Je,p=new G,d=new Ci,y=new G(1,1,1),M=new _A(g.geometry,g.material,h);for(let _=0;_<h;_++)A.TRANSLATION&&p.fromBufferAttribute(A.TRANSLATION,_),A.ROTATION&&d.fromBufferAttribute(A.ROTATION,_),A.SCALE&&y.fromBufferAttribute(A.SCALE,_),M.setMatrixAt(_,m.compose(p,d,y));for(let _ in A)if(_==="_COLOR_0"){let w=A[_];M.instanceColor=new ls(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,A[_]);Ot.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return c.isGroup?(c.clear(),c.add(...f),c):f[0]}))}},n_="glTF",FA=12,j0={JSON:1313821514,BIN:5130562},Pd=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,FA),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==n_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-FA,s=new DataView(e,FA),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let A=s.getUint32(o,!0);if(o+=4,A===j0.JSON){let l=new Uint8Array(e,FA+o,a);this.content=n.decode(l)}else if(A===j0.BIN){let l=FA+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Id=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},A={},l={};for(let c in o){let u=Nd[c]||c.toLowerCase();a[u]=o[c]}for(let c in e.attributes){let u=Nd[c]||c.toLowerCase();if(o[c]!==void 0){let h=n.accessors[e.attributes[c]],f=da[h.componentType];l[u]=f.name,A[u]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(c){return new Promise(function(u,h){i.decodeDracoFile(c,function(f){for(let g in f.attributes){let m=f.attributes[g],p=A[g];p!==void 0&&(m.normalized=p)}u(f)},a,l,yn,h)})})}},Ld=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Dd=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},mu=class extends Lr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=a*2,l=a*3,c=i-t,u=(n-t)/c,h=u*u,f=h*u,g=e*l,m=g-l,p=-2*f+3*h,d=f-h,y=1-p,M=d-h+u;for(let _=0;_!==a;_++){let w=o[m+_+a],T=o[m+_+A]*c,S=o[g+_+a],R=o[g+_]*c;s[_]=y*w+M*T+p*S+d*R}return s}},eT=new Ci,Bd=class extends mu{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return eT.fromArray(s).normalize().toArray(s),s}},Di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},da={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Q0={9728:vn,9729:fn,9984:Pc,9985:ia,9986:to,9987:Wi},e_={33071:ji,33648:Yo,10497:er},ld={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},tT={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function nT(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ii({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),r.DefaultMaterial}function Ao(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function kr(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function iT(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,c=e.length;l<c;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],A=[];for(let l=0,c=e.length;l<c;l++){let u=e[l];if(n){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(h)}if(i){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(h)}if(s){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;A.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(A)]).then(function(l){let c=l[0],u=l[1],h=l[2];return n&&(r.morphAttributes.position=c),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=h),r.morphTargetsRelative=!0,r})}function rT(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sT(r){let e,t=r.extensions&&r.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ud(t.attributes):e=r.indices+":"+ud(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+ud(r.targets[n]);return e}function ud(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Od(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oT(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var aT=new Je,Ud=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Qw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let A=a.match(/Version\/(\d+)/);i=n&&A?parseInt(A[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new SA(this.options.manager):this.textureLoader=new RA(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new na(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ao(s,a,i),kr(a,i),Promise.all(n._invokeAll(function(A){return A.afterRoot&&A.afterRoot(a)})).then(function(){for(let A of a.scenes)A.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,A=o.length;a<A;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let A=this.associations.get(o);A!=null&&this.associations.set(a,A);for(let[l,c]of o.children.entries())s(c,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Or.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ld[i.type],a=da[i.componentType],A=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new wt(l,o,A))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],A=ld[i.type],l=da[i.componentType],c=l.BYTES_PER_ELEMENT,u=c*A,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,m,p;if(f&&f!==u){let d=Math.floor(h/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,M=t.cache.get(y);M||(m=new l(a,d*f,i.count*f/c),M=new Jo(m,f/c),t.cache.add(y,M)),p=new jo(M,A,h%f/c,g)}else a===null?m=new l(i.count*A):m=new l(a,h,i.count*A),p=new wt(m,A,g);if(i.sparse!==void 0){let d=ld.SCALAR,y=da[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,w=new y(o[1],M,i.sparse.count*d),T=new l(o[2],_,i.sparse.count*A);a!==null&&(p=new wt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,R=w.length;S<R;S++){let v=w[S];if(p.setX(v,T[S*A]),A>=2&&p.setY(v,T[S*A+1]),A>=3&&p.setZ(v,T[S*A+2]),A>=4&&p.setW(v,T[S*A+3]),A>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let A=n.manager.getHandler(o.uri);A!==null&&(a=A)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],A=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[A])return this.textureCache[A];let l=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=o.name||a.name||"",c.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(c.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return c.magFilter=Q0[h.magFilter]||fn,c.minFilter=Q0[h.minFilter]||Wi,c.wrapS=e_[h.wrapS]||er,c.wrapT=e_[h.wrapT]||er,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==vn&&c.minFilter!==fn,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[A]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,A=o.uri||"",l=!1;if(o.bufferView!==void 0)A=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let h=new Blob([u],{type:o.mimeType});return A=a.createObjectURL(h),A});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let c=Promise.resolve(A).then(function(u){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(m){let p=new dn(m);p.needsUpdate=!0,h(p)}),t.load(Or.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(A),kr(u,o),u.userData.mimeType=o.mimeType||oT(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",A),u});return this.sourceCache[e]=c,c}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let A=s.associations.get(o);o=s.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,A)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,A=this.cache.get(a);A||(A=new ta,ni.prototype.copy.call(A,n),A.color.copy(n.color),A.map=n.map,A.sizeAttenuation=!1,this.cache.add(a,A)),n=A}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,A=this.cache.get(a);A||(A=new Pr,ni.prototype.copy.call(A,n),A.color.copy(n.color),A.map=n.map,this.cache.add(a,A)),n=A}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let A=this.cache.get(a);A||(A=n.clone(),s&&(A.vertexColors=!0),o&&(A.flatShading=!0),i&&(A.normalScale&&(A.normalScale.y*=-1),A.clearcoatNormalScale&&(A.clearcoatNormalScale.y*=-1)),this.cache.add(a,A),this.associations.set(A,this.associations.get(n))),n=A}e.material=n}getMaterialType(){return ii}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},A=s.extensions||{},l=[];if(A[ct.KHR_MATERIALS_UNLIT]){let u=i[ct.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],yn),a.opacity=h[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,bt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Pi);let c=s.alphaMode||cd.OPAQUE;if(c===cd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,c===cd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==mi&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new at(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==mi&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==mi){let u=s.emissiveFactor;a.emissive=new Xe().setRGB(u[0],u[1],u[2],yn)}return s.emissiveTexture!==void 0&&o!==mi&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,bt)),Promise.all(l).then(function(){let u=new o(a);return s.name&&(u.name=s.name),kr(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ao(i,u,s),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(A){return t_(A,a,t)})}let o=[];for(let a=0,A=e.length;a<A;a++){let l=e[a],c=sT(l),u=i[c];if(u)o.push(u.promise);else{let h;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=t_(new an,l,t),i[c]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let A=0,l=o.length;A<l;A++){let c=o[A].material===void 0?nT(this.cache):this.getDependency("material",o[A].material);a.push(c)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(A){let l=A.slice(0,A.length-1),c=A[A.length-1],u=[];for(let f=0,g=c.length;f<g;f++){let m=c[f],p=o[f],d,y=l[f];if(p.mode===Di.TRIANGLES||p.mode===Di.TRIANGLE_STRIP||p.mode===Di.TRIANGLE_FAN||p.mode===void 0)d=s.isSkinnedMesh===!0?new mA(m,y):new lt(m,y),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),p.mode===Di.TRIANGLE_STRIP?d.geometry=Ad(d.geometry,NA):p.mode===Di.TRIANGLE_FAN&&(d.geometry=Ad(d.geometry,aa));else if(p.mode===Di.LINES)d=new cs(m,y);else if(p.mode===Di.LINE_STRIP)d=new $s(m,y);else if(p.mode===Di.LINE_LOOP)d=new xA(m,y);else if(p.mode===Di.POINTS)d=new Ir(m,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&rT(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),kr(d,s),p.extensions&&Ao(i,d,p),t.assignFinalMaterial(d),u.push(d)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Ao(i,u[0],s),u[0];let h=new Qt;s.extensions&&Ao(i,h,s),t.associations.set(h,{meshes:e});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(Dt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Yn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),kr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],A=[];for(let l=0,c=o.length;l<c;l++){let u=o[l];if(u){a.push(u);let h=new Je;s!==null&&h.fromArray(s.array,l*16),A.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new gA(a,A)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],A=[],l=[],c=[];for(let u=0,h=i.channels.length;u<h;u++){let f=i.channels[u],g=i.samplers[f.sampler],m=f.target,p=m.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;m.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",d)),A.push(this.getDependency("accessor",y)),l.push(g),c.push(m))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(A),Promise.all(l),Promise.all(c)]).then(function(u){let h=u[0],f=u[1],g=u[2],m=u[3],p=u[4],d=[];for(let y=0,M=h.length;y<M;y++){let _=h[y],w=f[y],T=g[y],S=m[y],R=p[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let v=n._createAnimationTracks(_,w,T,S,R);if(v)for(let x=0;x<v.length;x++)d.push(v[x])}return new bA(s,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let A=0,l=i.weights.length;A<l;A++)a.morphTargetInfluences[A]=i.weights[A]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));let A=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),A]).then(function(l){let c=l[0],u=l[1],h=l[2];h!==null&&c.traverse(function(f){f.isSkinnedMesh&&f.bind(h,aT)});for(let f=0,g=u.length;f<g;f++)c.add(u[f]);return c})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],A=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return A&&a.push(A),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let c;if(s.isBone===!0?c=new Qo:l.length>1?c=new Qt:l.length===1?c=l[0]:c=new Ot,c!==l[0])for(let u=0,h=l.length;u<h;u++)c.add(l[u]);if(s.name&&(c.userData.name=s.name,c.name=o),kr(c,s),s.extensions&&Ao(n,c,s),s.matrix!==void 0){let u=new Je;u.fromArray(s.matrix),c.applyMatrix4(u)}else s.translation!==void 0&&c.position.fromArray(s.translation),s.rotation!==void 0&&c.quaternion.fromArray(s.rotation),s.scale!==void 0&&c.scale.fromArray(s.scale);return i.associations.has(c)||i.associations.set(c,{}),i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Qt;n.name&&(s.name=i.createUniqueName(n.name)),kr(s,n),n.extensions&&Ao(t,s,n);let o=n.nodes||[],a=[];for(let A=0,l=o.length;A<l;A++)a.push(i.getDependency("node",o[A]));return Promise.all(a).then(function(A){for(let c=0,u=A.length;c<u;c++)s.add(A[c]);let l=c=>{let u=new Map;for(let[h,f]of i.associations)(h instanceof ni||h instanceof dn)&&u.set(h,f);return c.traverse(h=>{let f=i.associations.get(h);f!=null&&u.set(h,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,A=[];ps[s.path]===ps.weights?e.traverse(function(h){h.morphTargetInfluences&&A.push(h.name?h.name:h.uuid)}):A.push(a);let l;switch(ps[s.path]){case ps.weights:l=nr;break;case ps.rotation:l=ir;break;case ps.position:case ps.scale:l=rr;break;default:switch(n.itemSize){case 1:l=nr;break;case 2:case 3:default:l=rr;break}break}let c=i.interpolation!==void 0?tT[i.interpolation]:qs,u=this._getArrayFromAccessor(n);for(let h=0,f=A.length;h<f;h++){let g=new l(A[h]+"."+ps[s.path],t.array,u,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Od(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ir?Bd:mu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function AT(r,e,t){let n=e.attributes,i=new on;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],A=a.min,l=a.max;if(A!==void 0&&l!==void 0){if(i.set(new G(A[0],A[1],A[2]),new G(l[0],l[1],l[2])),a.normalized){let c=Od(da[a.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new G,A=new G;for(let l=0,c=s.length;l<c;l++){let u=s[l];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(A.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),A.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),A.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let m=Od(da[h.componentType]);A.multiplyScalar(m)}a.max(A)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new ti;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function t_(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(A){r.setAttribute(a,A)})}for(let o in n){let a=Nd[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return ut.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),kr(r,e),AT(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?iT(r,e.targets,t):r})}var gu=class extends qn{constructor(){super();let e=new As;e.deleteAttribute("uv");let t=new ii({side:Mn}),n=new ii,i=new Js(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new lt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new lt(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new lt(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let A=new lt(e,n);A.position.set(6.167,.857,7.803),A.rotation.set(0,.561,0),A.scale.set(3.927,6.285,3.687),this.add(A);let l=new lt(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let c=new lt(e,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let u=new lt(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let h=new lt(e,pa(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let f=new lt(e,pa(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new lt(e,pa(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let m=new lt(e,pa(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let p=new lt(e,pa(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new lt(e,pa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function pa(r){let e=new mi;return e.color.setScalar(r),e}function i_(){let r=document.querySelector("[data-royal-gambit]"),e=r?.querySelector("[data-gambit-canvas]");if(!r||!e)return;let t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=null,i=null,s=null,o=null,a=null,A=null,l=0,c=!1,u=!1,h=0,f=0,g=0,m=0,p=null,d=null,y={reveal:t?1:0,tilt:t?1:0},M=r.querySelector(".gambit-title-mask h3"),_=r.querySelector(".gambit-tagline"),w=r.querySelectorAll(".gambit-topline span, .gambit-details, .gambit-repository"),T=N=>{if(l=0,!c||document.hidden||!n||!i||!s||!o||!a)return;d?.(N),g+=(h-g)*.07,m+=(f-m)*.07;let k=Dt.degToRad(28*y.tilt);o.rotation.z=k+g*.025,a.rotation.z=-k+g*.025,o.rotation.y=g*.038,a.rotation.y=g*.038,o.rotation.x=m*.025,a.rotation.x=m*.025,o.position.set(-.79+g*.035,-.12+y.reveal*.12+m*.025,0),a.position.set(.79+g*.035,-.12+y.reveal*.12+m*.025,0),n.domElement.style.opacity=String(y.reveal),n.render(i,s),!t&&(Math.abs(h-g)>.001||Math.abs(f-m)>.001||(p?.isActive()??!1))&&(l=requestAnimationFrame(T))},S=()=>{c&&!document.hidden&&!l&&(l=requestAnimationFrame(T))},R=()=>{if(!n||!s)return;let N=Math.max(1,e.clientWidth),k=Math.max(1,e.clientHeight),F=N/k,J=Math.max(6,8/F);s.left=-J*F/2,s.right=J*F/2,s.top=J/2,s.bottom=-J/2,s.updateProjectionMatrix(),n.setSize(N,k,!1),S()},v=()=>{if(c=!0,u){S();return}if(u=!0,r.classList.add("is-gambit-visible"),t){r.classList.add("gambit-static"),S();return}Re.set(M,{yPercent:110}),Re.set([_,...w],{autoAlpha:0,y:12}),p=Re.timeline({defaults:{ease:"power3.out"},onUpdate:S}),p.to(M,{yPercent:0,duration:.8},0).to(y,{reveal:1,tilt:1,duration:1.3},.35).to(_,{autoAlpha:1,y:0,duration:.5},1.23).to(w,{autoAlpha:1,y:0,duration:.55,stagger:.07},1.52),S()},x=new IntersectionObserver(N=>{c=N[0]?.intersectionRatio>.22,c?v():(h=0,f=0,l&&(cancelAnimationFrame(l),l=0))},{threshold:[0,.22,.35]});x.observe(r);let C=N=>{if(t||N.pointerType!=="mouse")return;let k=r.getBoundingClientRect();h=Dt.clamp((N.clientX-k.left)/k.width*2-1,-1,1),f=Dt.clamp((N.clientY-k.top)/k.height*2-1,-1,1),S()},L=()=>{h=0,f=0,S()};matchMedia("(pointer:fine)").matches&&(r.addEventListener("pointermove",C),r.addEventListener("pointerleave",L));let B=()=>{document.hidden&&l?(cancelAnimationFrame(l),l=0):document.hidden||S()};document.addEventListener("visibilitychange",B);let U=new ResizeObserver(R),H=()=>{cancelAnimationFrame(l),x.disconnect(),U.disconnect(),r.removeEventListener("pointermove",C),r.removeEventListener("pointerleave",L),document.removeEventListener("visibilitychange",B),p?.kill();for(let N of[o,a])N?.traverse(k=>{if(!(k instanceof lt))return;k.geometry.dispose();let F=Array.isArray(k.material)?k.material:[k.material];for(let J of F)J.dispose()});A?.dispose(),n?.dispose(),n?.domElement.remove(),i=null,o=null,a=null};window.addEventListener("pagehide",H,{once:!0});try{n=new Li({alpha:!0,antialias:!0,powerPreference:"high-performance"}),bn()?d=ds(re=>n?.setPixelRatio(re)):n.setPixelRatio(Math.min(devicePixelRatio||1,matchMedia("(max-width: 600px)").matches?1.25:1.75)),n.outputColorSpace=bt,n.toneMapping=ar,n.toneMappingExposure=.87,n.setClearColor(0,0),e.appendChild(n.domElement),i=new qn,s=new Yn,s.position.set(0,2.15,12),s.lookAt(0,2.15,0);let N=new ua(n);A=N.fromScene(new gu,.04).texture,i.environment=A,N.dispose(),i.add(new EA(16777215,.12));let k=new Yt(16774121,1.9);k.position.set(-4,5,7),i.add(k);let F=new Yt(16769982,.45);F.position.set(4,2,5),i.add(F);let J=new Yt(13018231,2.35);J.position.set(1,5,-4),i.add(J);let I=new cr;Promise.all([I.loadAsync("/static/models/mfalmion/bishop_ivory.glb"),I.loadAsync("/static/models/mfalmion/bishop_obsidian.glb")]).then(([re,de])=>{if(i){o=re.scene,a=de.scene;for(let ye of[o,a])ye.traverse(z=>{if(z instanceof lt){z.frustumCulled=!1;let Z=Array.isArray(z.material)?z.material:[z.material];for(let Q of Z)ye!==o||!(Q instanceof ii)||!Q.name.startsWith("Royal ivory")||(Q.envMapIntensity=.28,Q.color.set("#e2d0bb"),Q.roughness=.22,Q.needsUpdate=!0)}}),i.add(ye);e.classList.add("has-webgl"),R(),S()}}).catch(()=>{n?.dispose(),n?.domElement.remove(),n=null,e.classList.remove("has-webgl")}),U.observe(e),R()}catch{n?.dispose(),n?.domElement.remove(),n=null,r.classList.add("gambit-static")}}function r_(){let r=document.querySelector("[data-dsa]"),e=r?.querySelector("[data-dsa-model]");if(!r||!e)return;let t=r.querySelector(".dsa-tagline"),n=r.querySelector(".dsa-divider"),i=r.querySelector("[data-dsa-info]"),s=matchMedia("(prefers-reduced-motion: reduce)").matches,o;try{o=new Li({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return}let a=bn()?ds(B=>o.setPixelRatio(B)):null;a||o.setPixelRatio(Math.min(devicePixelRatio,1.5)),o.setClearColor(0,0),o.outputColorSpace=bt,o.toneMapping=ar,o.toneMappingExposure=1.2,e.appendChild(o.domElement);let A=new qn,l=new Yn;l.up.set(0,0,-1),A.add(new Nr(16773858,6444362,2));let c=new Yt(16773600,3.1);c.position.set(-3,5,7),A.add(c);let u=new Yt(16777215,1.6);u.position.set(5,4,2),A.add(u);let h=new Yt(16764830,1.5);h.position.set(1,-4,4),A.add(h);let f=new Qt;A.add(f);let g=!1,m=!1,p=!1,d=0,y=0,M=0,_=0,w=0,T=new G(2,1,1),S=()=>{g&&!document.hidden&&!d&&(d=requestAnimationFrame(R))};function R(B){d=0,!(!g||document.hidden)&&(a?.(B),_+=(y-_)*.08,w+=(M-w)*.08,f.rotation.x=w,f.rotation.z=_,o.render(A,l),(Math.abs(y-_)>3e-4||Math.abs(M-w)>3e-4)&&S())}function v(){let B=Math.max(1,e.clientWidth),U=Math.max(1,e.clientHeight);o.setSize(B,U,!1);let H=B/U,N=Math.max(T.z*1.5,T.x*1.3/H,1);l.left=-N*H/2,l.right=N*H/2,l.top=N/2,l.bottom=-N/2,l.updateProjectionMatrix(),S()}function x(){if(m||!g||!p)return;if(m=!0,s){S();return}let B=[];f.traverse(N=>{/^[DSA]_Layer_\d\d$/.test(N.name)&&B.push(N)}),B.sort((N,k)=>"DSA".indexOf(N.name[0])-"DSA".indexOf(k.name[0])||N.name.localeCompare(k.name));let U=B.map(N=>({object:N,position:N.position.clone(),rotation:N.rotation.clone()})),H=Re.timeline({onUpdate:S});U.forEach(({object:N,position:k},F)=>{N.position.y=k.y-F%14*.017,H.to(N.position,{y:k.y,duration:.85,ease:"power3.inOut"},.05+Math.floor(F/14)*.17+F%14*.018)}),t&&H.fromTo(t,{yPercent:110},{yPercent:0,duration:.48,ease:"power3.out"},1.25),n&&H.fromTo(n,{scaleX:0},{scaleX:1,duration:.45,ease:"power2.out"},1.48),i&&H.fromTo(i,{opacity:0,y:12},{opacity:1,y:0,duration:.5,ease:"power2.out"},1.63)}new cr().load("/static/models/dsa/dsa_complete.glb",B=>{let U=B.scene,H=new on().setFromObject(U),N=H.getCenter(new G);T=H.getSize(new G),U.position.sub(N),f.add(U),l.position.set(-3.2,8,-1.2),l.lookAt(0,0,0),p=!0,e.classList.add("has-webgl"),v(),x(),S()},void 0,()=>{o.domElement.remove(),o.dispose()}),new IntersectionObserver(B=>{g=B[0].isIntersecting&&B[0].intersectionRatio>=.3,g?(x(),S()):d&&(cancelAnimationFrame(d),d=0)},{threshold:[0,.3,.5]}).observe(r),document.addEventListener("visibilitychange",()=>{document.hidden&&d?(cancelAnimationFrame(d),d=0):document.hidden||S()}),new ResizeObserver(v).observe(e),v(),!s&&matchMedia("(pointer:fine)").matches&&(r.addEventListener("pointermove",B=>{if(!m)return;let U=r.getBoundingClientRect();y=Dt.clamp(((B.clientX-U.left)/U.width-.5)*.1047,-.0524,.0524),M=Dt.clamp(((B.clientY-U.top)/U.height-.5)*.1047,-.0524,.0524),S()}),r.addEventListener("pointerleave",()=>{y=0,M=0,S()}))}function s_(){let r=document.getElementById("masthead"),e=r?.querySelector(".masthead__glass"),t=r?.querySelector(".masthead__ripple"),n=r?.querySelector(".nav-links"),i=r?.querySelector(".nav-droplet");if(!r||!e||!t||!n||!i)return;let s=matchMedia("(prefers-reduced-motion: reduce)").matches,o=bn(),a=!1,A=null,l=()=>{let w=n.querySelector("a.is-active");if(!w||!n.offsetWidth){Re.set(i,{opacity:0}),a=!1;return}let T=w.offsetLeft,S=w.offsetWidth;if(s||!a){Re.set(i,{x:T,width:S,opacity:1}),a=!0;return}A?.kill(),A=Re.to(i,{x:T,width:S,opacity:1,duration:.55,ease:"power3.inOut",overwrite:!0}),Re.fromTo(i,{scaleX:1.07},{scaleX:1,duration:.7,ease:"elastic.out(1, .75)",overwrite:"auto"})},c=new MutationObserver(l);n.querySelectorAll("a").forEach(w=>c.observe(w,{attributes:!0,attributeFilter:["class"]})),new ResizeObserver(l).observe(n),l();let u=document.querySelector(".lab-panel--dsa"),h=document.querySelector(".proof"),f=0,g=0,m=0,p=scrollY,d=performance.now(),y=0,M=()=>{f=0,m=performance.now();let w=r.getBoundingClientRect(),T=w.top+w.height/2,S=u?.getBoundingClientRect(),R=[.2,.5,.8].map(B=>w.left+w.width*B),v=S&&T>=S.top&&T<=S.bottom?R.filter(B=>B>=S.left&&B<=S.right).length:0,x=h?.getBoundingClientRect(),C=!!(h?.classList.contains("proof--light-background")&&x&&T>=x.top&&T<=x.bottom),L=R.filter(B=>{let U=document.elementsFromPoint(B,T);for(let H of U){if(r.contains(H)||H===r||H.closest(".mobile-drawer, .glow-cursor-layer, .scroll-progress"))continue;let N=getComputedStyle(H).backgroundColor.match(/[\d.]+/g)?.map(Number);if(!(!N||N.length<3||N.length>3&&N[3]<.8))return .2126*N[0]+.7152*N[1]+.0722*N[2]>165}return!1}).length;r.classList.toggle("is-light",v>=2||C||L>=2)},_=()=>{if(f||g)return;let w=o?Math.max(0,140-(performance.now()-m)):0;w?g=window.setTimeout(()=>{g=0,f=requestAnimationFrame(M)},w):f=requestAnimationFrame(M)};window.addEventListener("resize",()=>{l(),_()},{passive:!0}),window.addEventListener("scroll",()=>{if(_(),s||o)return;let w=performance.now(),T=Math.max(16,w-d),S=Math.min(1,Math.abs(scrollY-p)/T/3);p=scrollY,d=w,Math.abs(S-y)>.06&&(y=S,Re.to(e,{scaleX:1+S*.009,scaleY:1-S*.006,duration:.35,ease:"power2.out",overwrite:"auto",onComplete:()=>{y=0,Re.to(e,{scaleX:1,scaleY:1,duration:.65,ease:"power2.out",overwrite:"auto"})}}))},{passive:!0}),h&&new MutationObserver(_).observe(h,{attributes:!0,attributeFilter:["class"]}),_(),!(s||o)&&(r.addEventListener("pointermove",w=>{let T=r.getBoundingClientRect(),S=(w.clientX-T.left)/T.width,R=(w.clientY-T.top)/T.height;Re.to(e,{"--glass-x":`${S*100}%`,"--glass-y":`${R*100}%`,x:(S-.5)*2,y:(R-.5)*1.5,duration:.55,ease:"power3.out",overwrite:"auto"})}),r.addEventListener("pointerleave",()=>Re.to(e,{"--glass-x":"50%","--glass-y":"50%",x:0,y:0,duration:.8,ease:"power3.out",overwrite:"auto"})),r.addEventListener("pointerdown",()=>{Re.fromTo(t,{scale:.15,opacity:.55},{scale:2.4,opacity:0,duration:.7,ease:"power2.out",overwrite:!0}),Re.fromTo(e,{scaleX:.992,scaleY:.96},{scaleX:1,scaleY:1,duration:.65,ease:"elastic.out(1, .8)",overwrite:"auto"})}))}function o_(){let r=document.querySelector("[data-morena]"),e=r?.querySelector("[data-morena-model]");if(!r||!e)return;let t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=r.querySelector("#morena-title"),i=r.querySelector(".morena-tagline"),s=r.querySelector(".morena-divider"),o=r.querySelector("[data-morena-info]"),a;try{a=new Li({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return}let A=bn(),l=A?ds(z=>a.setPixelRatio(z)):null;A||a.setPixelRatio(Math.min(devicePixelRatio,1.5)),a.setClearColor(0,0),a.outputColorSpace=bt,a.toneMapping=ar,a.toneMappingExposure=1.15,e.appendChild(a.domElement);let c=new qn,u=new Yn;u.up.set(0,0,-1),c.add(new Nr(16774891,7232336,2.5));let h=new Yt(16775404,3);h.position.set(-3,5,-6),c.add(h);let f=new Yt(16777215,1.5);f.position.set(4,5,2),c.add(f);let g=new Yt(16766892,1.1);g.position.set(1,-4,-3),c.add(g);let m=new Qt;c.add(m);let p=!1,d=!1,y=!1,M=t,_=0,w=0,T=0,S=0,R=0,v=new G(4,1,2),x,C,L,B,U,H,N=[],k=0,F=()=>{p&&!document.hidden&&!_&&(_=requestAnimationFrame(J))};function J(z){if(_=0,!(!p||document.hidden)){if(l?.(z),A&&M&&z-k<30){F();return}if(k=z,S+=(w-S)*.07,R+=(T-R)*.07,m.rotation.z=S,m.rotation.x=R,M&&!t){let Z=z*.001;if(B){let Q=Math.sin(Z*.65)*.5,ie=-1.18,pe=-.05;B.rotation.y=Q,B.position.x=ie-(Math.cos(Q)*ie+Math.sin(Q)*pe),B.position.z=pe-(-Math.sin(Q)*ie+Math.cos(Q)*pe)}U&&(U.scale.z=1+Math.sin(Z*2.3)*.06),H&&H.scale.setScalar(1+Math.sin(Z*2)*.045)}a.render(c,u),(M&&!t||Math.abs(w-S)>3e-4||Math.abs(T-R)>3e-4)&&F()}}function I(){let z=Math.max(1,e.clientWidth),Z=Math.max(1,e.clientHeight),Q=z/Z;a.setSize(z,Z,!1);let ie=Math.max(v.z*1.38,v.x*1.1/Q,1);u.left=-ie*Q/2,u.right=ie*Q/2,u.top=ie/2,u.bottom=-ie/2,u.updateProjectionMatrix(),F()}function re(z){if(!z||t)return;let Z=z.userData.restY;Re.timeline({onUpdate:F}).to(z.position,{y:Z-.055,duration:.12,ease:"power2.in"}).to(z.position,{y:Z,duration:.35,ease:"power2.out"})}function de(){if(y||!p||!d)return;if(y=!0,t){M=!0,L&&(L.visible=!0),F();return}L&&(L.visible=!1);let z=N.map(Q=>Q.color.clone());N.forEach(Q=>Q.color.set("#61513b"));let Z=Re.timeline({onUpdate:F});n&&Z.fromTo(n,{yPercent:110},{yPercent:0,duration:.65,ease:"power3.out"},0),Z.fromTo(m.position,{z:.25},{z:0,duration:1,ease:"power3.out"},.15),Z.fromTo(m.rotation,{y:.14},{y:0,duration:1,ease:"power3.out"},.15),Z.call(()=>re(x),[],.8),Z.call(()=>{L&&(L.visible=!0),M=!0,N.forEach((Q,ie)=>Re.to(Q.color,{r:z[ie].r,g:z[ie].g,b:z[ie].b,duration:.4,onUpdate:F}))},[],1.13),i&&Z.fromTo(i,{yPercent:110},{yPercent:0,duration:.45,ease:"power3.out"},1.4),s&&Z.fromTo(s,{scaleX:0},{scaleX:1,duration:.45,ease:"power2.out"},1.58),o&&Z.fromTo(o,{opacity:0,y:10},{opacity:1,y:0,duration:.5,ease:"power2.out"},1.75)}new cr().load("/static/models/morena/morena_complete.glb",z=>{let Z=z.scene,Q=new on().setFromObject(Z),ie=Q.getCenter(new G);v=Q.getSize(new G),Z.position.sub(ie),m.add(Z);let pe=new Uint8Array(16384),Ie=1701;for(let Le=0;Le<pe.length;Le++)Ie=Ie*1664525+1013904223>>>0,pe[Le]=110+(Ie>>>27);let Me=new Ks(pe,128,128,oa);Me.wrapS=Me.wrapT=er,Me.repeat.set(4,4),Me.magFilter=fn,Me.minFilter=fn,Me.needsUpdate=!0,Z.traverse(Le=>{if(!(Le instanceof lt)||!Le.geometry.attributes.uv)return;(Array.isArray(Le.material)?Le.material:[Le.material]).forEach(se=>{se instanceof ii&&se.name.includes("Bone matte")&&(se.bumpMap=Me,se.bumpScale=.003,se.needsUpdate=!0)})}),x=Z.getObjectByName("Action_Button"),C=Z.getObjectByName("Directional_Pad"),L=Z.getObjectByName("Screen_Graphics"),B=Z.getObjectByName("Radar_Sweep"),U=Z.getObjectByName("Waveform"),H=Z.getObjectByName("Status_Indicator");for(let Le of[x,C])Le&&(Le.userData.restY=Le.position.y);for(let Le of["Display_Surface","Display_Glass"]){let He=Z.getObjectByName(Le);if(He instanceof lt){let se=He.material.clone();He.material=se,N.push(se)}}u.position.set(-3.8,8,-1.8),u.lookAt(0,0,0),d=!0,e.classList.add("has-webgl"),I(),de(),F()},void 0,()=>{a.domElement.remove(),a.dispose()}),new IntersectionObserver(z=>{p=z[0].isIntersecting&&z[0].intersectionRatio>=.3,p?(de(),F()):_&&(cancelAnimationFrame(_),_=0)},{threshold:[0,.3,.5]}).observe(r),document.addEventListener("visibilitychange",()=>{document.hidden&&_?(cancelAnimationFrame(_),_=0):document.hidden||F()}),new ResizeObserver(I).observe(e),I(),!t&&matchMedia("(pointer:fine)").matches&&(r.addEventListener("pointermove",z=>{if(!y)return;let Z=r.getBoundingClientRect();w=Dt.clamp(((z.clientX-Z.left)/Z.width-.5)*.1047,-.0524,.0524),T=Dt.clamp(((z.clientY-Z.top)/Z.height-.5)*.1047,-.0524,.0524),F()}),r.addEventListener("pointerleave",()=>{w=0,T=0,F()}),e.addEventListener("pointerdown",z=>{let Z=e.getBoundingClientRect();re((z.clientX-Z.left)/Z.width>.7?x:C)}))}Re.registerPlugin(Ze);function a_(){let r=document.querySelector(".team-section");if(!r)return;let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=bn();if(!e){let _=r.querySelector("[data-team-reveal]"),w=r.querySelector("[data-team-lead]"),T=Array.from(r.querySelectorAll("[data-team-card]"));_&&Re.from(_,{opacity:0,y:22,duration:.72,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:_,start:"top 86%",once:!0}}),w&&Re.from(w,{opacity:0,y:36,scale:.985,duration:.92,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:w,start:"top 84%",once:!0}}),T.length&&!matchMedia("(max-width: 760px)").matches&&Re.from(T,{opacity:0,y:28,duration:.75,stagger:.14,delay:.12,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:T[0],start:"top 86%",once:!0}})}let n=r.querySelector("#team-wave-canvas");if(!n)return;let i=n.getContext("2d");if(!i)return;let s=t?20:32,o=t?10:14,a=0,A=0,l=1,c=!1,u=0,h=0,f=0,g=()=>{let _=r.getBoundingClientRect();a=Math.max(1,Math.round(_.width)),A=Math.max(1,Math.round(_.height)),l=Math.min(window.devicePixelRatio||1,t?1.25:1.75),n.width=Math.round(a*l),n.height=Math.round(A*l),i.setTransform(l,0,0,l,0,0),e&&m(0)},m=_=>{i.clearRect(0,0,a,A);let w=A*.16,T=A*.78;for(let S=0;S<o;S+=1){let R=S/Math.max(1,o-1),v=.48+R*.62,x=w+Math.pow(R,1.08)*T,C=Math.sin(R*Math.PI)*.28+.04;for(let L=0;L<s;L+=1){let B=L/Math.max(1,s-1),U=(B-.5)*a*(.88+R*.28)+a*.5,H=Math.sin(B*5.2+_*.65+R*2.4),N=Math.cos(B*3.1-_*.48+R*4.1),k=(H*16+N*9)*v,F=x+k,J=Math.max(0,(H+N)*.25+.5),I=C*(.45+J*.75),re=(.85+J*.95)*v;i.fillStyle=`rgba(232, 236, 242, ${I.toFixed(3)})`,i.beginPath(),i.arc(U,F,re,0,Math.PI*2),i.fill()}}},p=_=>{if(u=0,!c||document.hidden||e)return;let w=h?Math.min((_-h)/1e3,.05):.016;h=_,f+=w,m(f),u=requestAnimationFrame(p)},d=()=>{!u&&c&&!document.hidden&&!e&&(u=requestAnimationFrame(p))};new IntersectionObserver(_=>{c=_[0].isIntersecting,c?(h=0,e?m(0):d()):u&&(cancelAnimationFrame(u),u=0,h=0)},{threshold:0}).observe(r),new ResizeObserver(g).observe(r),document.addEventListener("visibilitychange",()=>{!document.hidden&&c&&!e?(h=0,d()):u&&(cancelAnimationFrame(u),u=0,h=0)}),g()}function A_(){let r=document.querySelector("[data-footer-wordmark]");if(!r||!("IntersectionObserver"in window))return;let e=matchMedia("(hover: hover) and (pointer: fine)").matches,t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=!1,i=!1,s=!1,o=0,a=-.13,A=.1,l=a,c=A,u=a,h=A,f,g,m,p,d=new G(1,1,1),y=()=>{s&&n&&!document.hidden&&!o&&(o=requestAnimationFrame(M))};function M(){o=0,!(!f||!n||document.hidden)&&(u+=(l-u)*.09,h+=(c-h)*.09,p.rotation.z=u,p.rotation.x=h,f.render(g,m),r?.classList.add("has-footer-webgl"),(Math.abs(l-u)>2e-4||Math.abs(c-h)>2e-4)&&y())}function _(){if(!f||!r)return;let T=r.clientWidth,S=r.clientHeight;if(!T||!S)return;f.setSize(T,S,!1);let R=T/S,v=Math.max(d.z/.73,d.x/(R*.93));m.left=-v*R/2,m.right=v*R/2,m.top=v/2,m.bottom=-v/2,m.updateProjectionMatrix(),y()}function w(){if(i||!r)return;i=!0;try{f=new Li({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return}f.setPixelRatio(Math.min(devicePixelRatio||1,e?1.5:1)),f.setClearColor(0,0),f.outputColorSpace=bt,f.toneMapping=ar,f.toneMappingExposure=1.25,f.domElement.className="site-footer__wordmark-canvas",f.domElement.setAttribute("aria-hidden","true"),r.appendChild(f.domElement),f.domElement.addEventListener("webglcontextlost",()=>{r.classList.remove("has-footer-webgl"),s=!1,o&&(cancelAnimationFrame(o),o=0)}),g=new qn,m=new Yn,m.up.set(0,0,-1),m.position.set(0,10,0),m.lookAt(0,0,0),g.add(new Nr(16777215,8947848,2));let T=new Yt(16777215,2.5);T.position.set(-3,6,-4),g.add(T);let S=new Yt(16777215,1.1);S.position.set(5,4,3),g.add(S);let R=new Yt(16777215,1.3);R.position.set(1,-4,-3),g.add(R),p=new Qt,g.add(p),new cr().load("/static/models/evloid/footer-wordmark.glb",v=>{if(!f||!r)return;let x=v.scene,C=new on().setFromObject(x);d=C.getSize(new G),x.position.sub(C.getCenter(new G)),p.add(x),s=!0,_(),y()},void 0,()=>{f?.domElement.remove(),f?.dispose(),f=void 0}),new ResizeObserver(_).observe(r),e&&!t&&(r.addEventListener("pointermove",v=>{let x=r.getBoundingClientRect();l=Dt.clamp(a+((v.clientX-x.left)/x.width-.5)*.4,-.33,.07),c=Dt.clamp(A+((v.clientY-x.top)/x.height-.5)*.24,-.02,.22),y()},{passive:!0}),r.addEventListener("pointerleave",()=>{l=a,c=A,y()}))}new IntersectionObserver(T=>{n=T[0].isIntersecting,n?(w(),y()):o&&(cancelAnimationFrame(o),o=0)},{threshold:0}).observe(r),document.addEventListener("visibilitychange",()=>{document.hidden&&o?(cancelAnimationFrame(o),o=0):y()})}function l_(r){let e=matchMedia("(max-width: 900px) and (prefers-reduced-motion: no-preference)"),t,n=innerWidth,i=0,s=()=>{if(t?.(),t=void 0,!e.matches)return;let o=document.querySelector("#hero"),a=document.querySelector(".proof"),A=a?.querySelector("[data-proof-stage]"),l=a?.querySelector("[data-proof-panel]"),c=a?.querySelector("[data-proof-label]"),u=document.querySelector("[data-lab]"),h=u?.querySelector("[data-lab-window]"),f=u?.querySelector("[data-lab-track]");if(!o||!a||!A||!l||!c||!u||!h||!f)return;let g=(se,D)=>{let qe=document.createElement("div");return qe.className=D,se.before(qe),qe.append(se),qe},m=(se,D)=>{se.before(D),se.remove()},p=g(o,"mobile-scroll-hero"),d=g(A,"mobile-scroll-work"),y=Array.from(a.querySelectorAll("[data-project]")),M=Array.from(a.querySelectorAll(".proof-frame")),_=Array.from(a.querySelectorAll(".proof-background")),w=Array.from(a.querySelectorAll("[data-proof-nav]")),T=a.querySelector("[data-proof-count]"),S=a.querySelector("[data-proof-progress]"),R=a.querySelector(".proof-backgrounds"),v=a.querySelector(".proof-film"),x=y[0]?.querySelector(".proof-project__left"),C=y[0]?.querySelector(".proof-project__right"),L=a.querySelector(".proof-bottom"),B=o.querySelector(".hero__content"),U=o.querySelector(".hero__stage"),H=o.querySelector(".hero__wordmark-mask"),N=o.querySelector(".hero__scroll");a.classList.add("is-cinematic"),document.body.classList.add("has-spatial-work"),d.style.setProperty("--mobile-scroll-pages",String(y.length));let k=Re.timeline({paused:!0,defaults:{ease:"none"}});B&&k.to(B,{scale:.9,y:-20,transformOrigin:"35% 50%",duration:.72},0),U&&k.to(U,{scale:.96,y:-20,transformOrigin:"50% 50%",duration:.78},0),H&&k.to(H,{scale:.96,y:-20,transformOrigin:"50% 50%",duration:.78},0),N&&k.to(N,{opacity:0,duration:.15},0),k.fromTo(l,{rotationX:5,scaleY:.985,transformPerspective:1600,transformOrigin:"50% 0%"},{rotationX:0,scaleY:1,duration:.43},.25),R&&k.fromTo(R,{opacity:0},{opacity:1,duration:.55},.2),v&&k.fromTo(v,{opacity:0,y:48,scale:.96},{opacity:1,y:0,scale:1,duration:.22},.59),k.fromTo(c,{clipPath:"inset(0 0 100% 0)",y:18},{clipPath:"inset(0 0 0% 0)",y:0,duration:.2},.61),x&&k.fromTo(x,{clipPath:"inset(0 0 100% 0)",y:28},{clipPath:"inset(0 0 0% 0)",y:0,duration:.22},.7),C&&k.fromTo(C,{clipPath:"inset(0 0 100% 0)",y:30},{clipPath:"inset(0 0 0% 0)",y:0,duration:.2},.76),L&&k.fromTo(L,{clipPath:"inset(0 0 100% 0)",y:18},{clipPath:"inset(0 0 0% 0)",y:0,duration:.12},.88);let F=w.map((se,D)=>{let qe=document.createElement("span");qe.id=`mobile-project-stop-${D}`,qe.className="mobile-project-stop",qe.style.top=`calc(${D} * 100svh)`,d.append(qe);let Pe=document.createElement("a");Pe.className=se.className,Pe.innerHTML=se.innerHTML,Pe.href=`#${qe.id}`;let q=se.getAttribute("aria-label");return q&&Pe.setAttribute("aria-label",q),se.replaceWith(Pe),{button:se,link:Pe,target:qe}}),J=Array.from(u.querySelectorAll(".lab-panel")),I=u.querySelector("[data-lab-progress]"),re=u.querySelector(".lab-progress > span:first-child"),de=innerHeight>=700?g(h,"mobile-scroll-lab"):null;de&&(u.classList.add("is-mobile-cinematic"),de.style.setProperty("--mobile-scroll-pages",String(J.length)));let ye=document.querySelector(".team-carousel"),z=ye?.querySelector(".team-grid"),Z=z?Array.from(z.querySelectorAll("[data-team-card]")):[],Q=null,ie=80;ye&&z&&Z.length>1&&innerWidth<=760&&innerHeight>=640&&(ie=Math.max(80,Math.ceil((document.querySelector(".masthead")?.getBoundingClientRect().bottom||76)+4)),ye.style.setProperty("--team-nav-clearance",`${ie}px`),ye.classList.add("is-pinned-carousel"),Q=g(ye,"mobile-scroll-team"),Q.style.setProperty("--team-nav-clearance",`${ie}px`),Q.style.setProperty("--mobile-scroll-pages",String(Z.length-1)));let pe=-1,Ie=0,Me=(se,D)=>Math.max(0,Math.min(D,se)),Le=()=>{Ie=0;let se=p.clientHeight/2;if(!se)return;let D=Me(-p.getBoundingClientRect().top/se,1),qe=Me(-d.getBoundingClientRect().top/se,y.length-1),Pe=de?Me(-de.getBoundingClientRect().top/se,J.length-1):0,q=Q?Me((ie-Q.getBoundingClientRect().top)/se,Z.length-1):0,Se=de?f.scrollWidth-h.clientWidth:0,it=Q&&z&&ye?z.scrollWidth-ye.clientWidth:0;k.progress(D),r(D*.16),a.style.pointerEvents=D>.98?"auto":"none";let me=Math.min(y.length-1,Math.round(qe));if(me!==pe&&(pe=me,a.classList.toggle("proof--light-background",y[me]?.id==="project-rajamanickam-chit-fund"),y.forEach((P,b)=>{P.classList.toggle("is-active",b===me),P.setAttribute("aria-hidden",String(b!==me)),P.inert=b!==me,Re.set(P,{opacity:b===me?1:0,y:b===me?0:12})}),F.forEach(({link:P},b)=>{P.classList.toggle("is-active",b===me),b===me?P.setAttribute("aria-current","true"):P.removeAttribute("aria-current")}),T&&(T.textContent=String(me+1).padStart(2,"0")),S&&(S.style.width=`${(me+1)/y.length*100}%`)),M.forEach((P,b)=>{let W=b-qe,$=Math.abs(W);Re.set(P,{xPercent:0,yPercent:-50,y:W*se*(W>0?.29:.38),scale:Math.max(.42,1-$*.52),opacity:Math.max(0,1-$*.55)*Math.min(1,Math.max(0,2-$)),zIndex:Math.round(10-$*5)})}),_.forEach((P,b)=>{P.style.opacity=String(Math.max(0,1-Math.abs(b-qe)))}),de){f.style.transform=`translate3d(${-Se*Pe/(J.length-1)}px,0,0)`;let P=Math.round(Pe);re&&(re.textContent=`${String(P+1).padStart(2,"0")} / ${String(J.length).padStart(2,"0")}`),u.classList.toggle("mobile-room-light",P>=2),I&&(I.style.transform=`scaleX(${.25+Pe/(J.length-1)*.75})`)}Q&&z&&(z.style.transform=`translate3d(${-it*q/(Z.length-1)}px,0,0)`)},He=()=>{Ie||(Ie=requestAnimationFrame(Le))};window.addEventListener("scroll",He,{passive:!0}),Le(),t=()=>{window.removeEventListener("scroll",He),cancelAnimationFrame(Ie),k.kill(),r(0),F.forEach(({button:se,link:D,target:qe})=>{D.replaceWith(se),qe.remove()}),y.forEach(se=>{se.inert=!1,se.removeAttribute("aria-hidden"),se.classList.remove("is-active"),Re.set(se,{clearProps:"all"})}),Re.set([a,l,c,R,v,x,C,L,...M,..._,B,U,H,N].filter(Boolean),{clearProps:"all"}),a.classList.remove("is-cinematic","proof--light-background"),document.body.classList.remove("has-spatial-work"),de&&(m(de,h),f.style.removeProperty("transform"),I?.style.removeProperty("transform"),u.classList.remove("is-mobile-cinematic","mobile-room-light"),re&&(re.textContent="01 / 02")),Q&&ye&&z&&(m(Q,ye),z.style.removeProperty("transform"),ye.style.removeProperty("--team-nav-clearance"),ye.classList.remove("is-pinned-carousel")),m(d,A),m(p,o)}};s(),window.addEventListener("resize",()=>{innerWidth!==n&&(n=innerWidth,clearTimeout(i),i=window.setTimeout(()=>{s(),Ze.refresh()},200))},{passive:!0}),matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",()=>{s(),Ze.refresh()})}Re.registerPlugin(Ze,Pl);var Fd=window.matchMedia("(max-width: 900px)"),h_=()=>Ze.config({ignoreMobileResize:Fd.matches,autoRefreshEvents:Fd.matches?"visibilitychange,DOMContentLoaded,load":"visibilitychange,DOMContentLoaded,load,resize"});h_();Fd.addEventListener("change",h_);var lT={"rajamanickam-chit-fund":"Rajamanickam Chit Funds","zsi-yogesh":"ZSI Portfolio",kaiforge:"KaiForge",palindrome:"Evloid",neuroshield:"NeuroShield",mfalmion:"Mfalmion"},xu=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,_u=null;function cT(r){let e=!1,t;t=Pl.create(r,{type:"lines",mask:"lines",autoSplit:!0,onSplit(s){s.lines.forEach(o=>{o.parentElement&&(o.parentElement.style.overflow="hidden")}),e?Re.set(s.lines,{clearProps:"transform,opacity"}):Re.set(s.lines,{yPercent:100,opacity:0})}});let n=()=>{e||(e=!0,Re.to(t.lines,{yPercent:0,opacity:1,duration:.8,stagger:.135,ease:"power3.out",clearProps:"transform,opacity"}))};if(!("IntersectionObserver"in window)){n();return}let i=new IntersectionObserver(s=>{s.some(o=>o.isIntersecting)&&(i.disconnect(),n())},{threshold:.1});i.observe(r)}function uT(){let r=document.documentElement,e=document.getElementById("intro-splash"),t=document.getElementById("intro-video"),n=document.getElementById("hero"),i=document.getElementById("hero-canvas"),s=document.getElementById("masthead");if(!n)return;let o=xu(),a=null;if(i)try{a=J0(i,n,o)}catch{i.style.display="none",n.classList.add("promise-webgl-unavailable")}_u=a;let A=n.querySelector(".hero__brand"),l=n.querySelector(".hero__stage"),c=Array.from(n.querySelectorAll(".hero__headline-line")),u=n.querySelector(".hero__lower"),h=n.querySelector(".hero__copy");o||(Re.set([A,u],{opacity:0,y:14}),c.length&&Re.set(c,{yPercent:110}),l&&Re.set(l,{opacity:0}),s&&Re.set(s,{opacity:0,y:-14}));let f=!1,g=()=>{if(f)return;if(f=!0,o){r.classList.remove("intro-active");return}let y=Re.timeline({defaults:{ease:"power3.out"}});l&&y.to(l,{opacity:1,duration:.85},0),y.call(()=>a?.start(),[],.05),A&&y.to(A,{opacity:1,y:0,duration:.7},.08),s&&y.to(s,{opacity:1,y:0,duration:.6,clearProps:"transform"},.15),c.length&&y.to(c,{yPercent:0,duration:.82,stagger:.12},.22),h&&y.call(()=>cT(h),[],.48),u&&y.to(u,{opacity:1,y:0,duration:.75},.48)},m=!1,p=0,d=async()=>{m||(m=!0,p&&clearTimeout(p),a&&await Promise.race([a.ready,new Promise(y=>setTimeout(()=>y(!1),2e3))]),!o&&e&&r.classList.contains("intro-active")?Re.to(e,{opacity:0,duration:.4,ease:"sine.inOut",onComplete:()=>{t?.pause(),r.classList.remove("intro-active"),e.style.opacity="",g()}}):(r.classList.remove("intro-active"),g()))};if(!o&&r.classList.contains("intro-active")&&e&&t){let y=t.dataset.src;y&&!t.getAttribute("src")&&(t.src=y),t.muted=!0,t.playsInline=!0,t.addEventListener("ended",()=>{d()},{once:!0}),t.addEventListener("error",()=>{d()},{once:!0}),t.addEventListener("loadedmetadata",()=>{p&&clearTimeout(p),p=window.setTimeout(()=>{d()},Number.isFinite(t.duration)&&t.duration>0?Math.ceil(t.duration*1e3)+1500:8e3)},{once:!0}),p=window.setTimeout(()=>{d()},8e3);let M=t.play();M&&typeof M.catch=="function"&&M.catch(()=>{d()})}else d()}function hT(){if(xu()||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=Array.from(document.querySelectorAll("[data-magnetic]"));for(let e of r){let t=Re.quickTo(e,"x",{duration:.42,ease:"power3.out"}),n=Re.quickTo(e,"y",{duration:.42,ease:"power3.out"});e.addEventListener("pointermove",i=>{let s=e.getBoundingClientRect();if(!s.width||!s.height)return;let o=((i.clientX-s.left)/s.width-.5)*14,a=((i.clientY-s.top)/s.height-.5)*10;t(o),n(a)}),e.addEventListener("pointerleave",()=>{t(0),n(0)})}}function fT(){let r=document.getElementById("scroll-progress"),e=document.getElementById("masthead"),t=Array.from(document.querySelectorAll("[data-nav-link]")),n=Array.from(document.querySelectorAll("main section[id]")),i=bn(),s=()=>{if(e&&e.classList.toggle("is-scrolled",window.scrollY>24),r&&!i){let o=document.documentElement.scrollHeight-window.innerHeight,a=o>0?Math.min(1,Math.max(0,window.scrollY/o)):0;r.style.transform=`scaleX(${a.toFixed(4)})`}};if(s(),window.addEventListener("scroll",s,{passive:!0}),n.length&&t.length&&"IntersectionObserver"in window){let o=new IntersectionObserver(a=>{for(let A of a){if(!A.isIntersecting)continue;let l=A.target.getAttribute("id");for(let c of t)c.classList.toggle("is-active",c.getAttribute("href")===`#${l}`)}},{rootMargin:"-42% 0px -48% 0px"});for(let a of n)o.observe(a)}}function dT(){let r=Array.from(document.querySelectorAll("[data-reveal]"));if(!r.length)return;if(xu()||!("IntersectionObserver"in window)){for(let t of r)t.classList.add("is-revealed");return}let e=new IntersectionObserver((t,n)=>{for(let i of t)i.isIntersecting&&(i.target.classList.add("is-revealed"),n.unobserve(i.target))},{threshold:.1,rootMargin:"0px 0px -30px 0px"});for(let t of r)t.getBoundingClientRect().top<window.innerHeight*.94?t.classList.add("is-revealed"):e.observe(t)}function pT(){let r=document.getElementById("menu-toggle"),e=document.getElementById("mobile-drawer");if(!r||!e)return;let t=i=>{r.setAttribute("aria-expanded",String(i)),e.setAttribute("aria-hidden",String(!i)),e.classList.toggle("is-open",i),e.inert=!i,document.body.style.overflow=i?"hidden":""};r.addEventListener("click",()=>{let i=r.getAttribute("aria-expanded")==="true";t(!i)});let n=e.querySelectorAll("[data-drawer-link]");for(let i of n)i.addEventListener("click",()=>t(!1));window.addEventListener("keydown",i=>{i.key==="Escape"&&r.getAttribute("aria-expanded")==="true"&&(t(!1),r.focus())})}function mT(){let r=Array.from(document.querySelectorAll("[data-work-filter]")),e=Array.from(document.querySelectorAll("[data-work-card]")),t=Array.from(document.querySelectorAll("[data-inspect-card]"));for(let n of r)n.addEventListener("click",()=>{let i=n.dataset.workFilter||"All";for(let s of r){let o=s===n;s.classList.toggle("is-active",o),s.setAttribute("aria-selected",String(o))}for(let s of e){let o=i==="All"||s.dataset.workGroup===i;s.hidden=!o}});for(let n of t)n.addEventListener("click",()=>{let i=n.getAttribute("aria-controls");if(!i)return;let s=document.getElementById(i),o=n.closest("[data-work-card]");if(!s)return;let a=n.getAttribute("aria-expanded")==="true";n.setAttribute("aria-expanded",String(!a)),s.hidden=a,o?.classList.toggle("is-expanded",!a),n.textContent=a?"Inspect Details +":"Hide Details \u2212"})}function gT(){let r=Array.from(document.querySelectorAll("[data-skill-filter]")),e=Array.from(document.querySelectorAll("[data-skill-item]")),t=document.getElementById("inspector-category"),n=document.getElementById("inspector-name"),i=document.getElementById("inspector-focus"),s=document.getElementById("inspector-summary"),o=document.getElementById("inspector-projects");if(!e.length)return;let a=A=>{for(let l of e){let c=l===A;l.classList.toggle("is-selected",c),l.setAttribute("aria-selected",String(c))}if(t&&(t.textContent=A.dataset.skillCategory||""),n&&(n.textContent=A.dataset.skillName||""),i&&(i.textContent=A.dataset.skillFocus||""),s&&(s.textContent=A.dataset.skillSummary||""),o){let l=(A.dataset.skillProjects||"").split(",").filter(Boolean);o.innerHTML="";for(let c of l){let u=document.createElement("a");u.href=`#project-${c}`,u.className="skill-project-chip",u.textContent=lT[c]||c,o.appendChild(u)}}};for(let A of e)A.addEventListener("click",()=>a(A)),A.addEventListener("mouseenter",()=>a(A));for(let A of r)A.addEventListener("click",()=>{let l=A.dataset.skillFilter||"all";for(let h of r){let f=h===A;h.classList.toggle("is-active",f),h.setAttribute("aria-selected",String(f))}let c=null;for(let h of e){let f=l==="all"||h.dataset.skillCategory===l;h.hidden=!f,f&&!c&&(c=h)}!e.find(h=>h.classList.contains("is-selected")&&!h.hidden)&&c&&a(c)})}function _T(){let r=document.getElementById("contact"),e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(r&&!e){let v=Array.from(r.querySelectorAll("[data-contact-reveal]"));if("IntersectionObserver"in window){let x=new IntersectionObserver(C=>{C.forEach(L=>{if(!L.isIntersecting)return;let B=L.target;window.setTimeout(()=>B.classList.remove("contact-will-reveal"),v.indexOf(B)%3*90),x.unobserve(B)})},{threshold:.12});v.forEach(C=>{C.classList.add("contact-will-reveal"),x.observe(C)})}if(window.matchMedia("(hover: hover) and (pointer: fine)").matches){let x=document.getElementById("contact-submit");x?.addEventListener("pointermove",C=>{let L=x.getBoundingClientRect();x.style.transform=`translate(${(C.clientX-L.left-L.width/2)*.07}px, ${(C.clientY-L.top-L.height/2)*.12}px)`}),x?.addEventListener("pointerleave",()=>{x.style.transform=""})}}let t=window.matchMedia("(max-width: 640px)"),n=Array.from(document.querySelectorAll(".service-card__toggle")),i=(v,x)=>{v.setAttribute("aria-expanded",String(x));for(let C of(v.getAttribute("aria-controls")||"").split(" ")){let L=document.getElementById(C);L&&(L.hidden=!x)}},s=()=>{for(let v of n)v.closest(".service-card")?.classList.toggle("service-card--collapsible",t.matches),i(v,!t.matches)};for(let v of n)v.addEventListener("click",()=>{let x=v.getAttribute("aria-expanded")!=="true";for(let C of n)i(C,C===v&&x)});s(),t.addEventListener("change",s);let o=document.getElementById("contact-form"),a=document.getElementById("contact-name"),A=document.getElementById("contact-email"),l=Array.from(document.querySelectorAll('#contact-form input[name="project_type"]')),c=document.getElementById("contact-description"),u=document.getElementById("description-count"),h=document.getElementById("contact-submit"),f=document.getElementById("form-status"),g=document.querySelectorAll("[data-select-service]");for(let v of g)v.addEventListener("click",()=>{let x=v.dataset.selectService,C=l.find(L=>L.value===x);C&&(C.checked=!0),a&&window.setTimeout(()=>a.focus(),350)});let m=document.querySelectorAll("[data-copy-text]");for(let v of m)v.addEventListener("click",async()=>{let x=v.dataset.copyText;if(x)try{await navigator.clipboard.writeText(x);let C=v.textContent;v.textContent="Copied",window.setTimeout(()=>{v.textContent=C},1600)}catch{}});if(!o||!a||!A||!l.length||!c||!h||!f)return;let p=()=>{u&&(u.textContent=`${c.value.length} / 2500`)};p(),c.addEventListener("input",p);let d=(v,x)=>{let C=document.getElementById(`error-${v}`);C&&(C.textContent=x)},y=()=>{for(let v of["name","email","project_type","description"])d(v,"");f.hidden=!0,f.className="form-status",f.textContent=""},M=(v,x)=>{f.hidden=!1,f.className=`form-status form-status--${v}`,f.textContent=x},_=v=>{let x=!0;return v.name.length<2&&(d("name","Please enter at least 2 characters."),x=!1),/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v.email)||(d("email","Please enter a valid email address."),x=!1),v.project_type||(d("project_type","Please select a service package."),x=!1),v.description.length<15&&(d("description","Please describe your project in at least 15 characters."),x=!1),x},w=!1,T=h.querySelector("span"),S=T?.textContent||"Send Project Inquiry",R=o.querySelector('input[name="botcheck"]');o.addEventListener("submit",async v=>{if(v.preventDefault(),w)return;y();let x={name:a.value.trim(),email:A.value.trim(),project_type:l.find(C=>C.checked)?.value.trim()||"",description:c.value.trim()};if(!_(x)){M("error","Please fix the highlighted fields before sending.");return}w=!0,h.disabled=!0,o.setAttribute("aria-busy","true"),T&&(T.textContent="Sending...");try{let C=window.EVLOID_WEB3FORMS_KEY||"";await Gp(C,x,R?.checked||!1),o.reset(),p(),M("success","Every great creation starts somewhere. Yours starts here.")}catch{M("error","We couldn't send your inquiry. Please try again or use the contact details above.")}finally{w=!1,h.disabled=!1,o.removeAttribute("aria-busy"),T&&(T.textContent=S)}})}document.addEventListener("DOMContentLoaded",()=>{uT(),hT(),fT(),dT(),pT(),mT(),gT(),a_(),_T()});function f_(){let r=document.querySelector(".proof"),e=document.querySelector("[data-proof-stage]"),t=document.querySelector("[data-proof-panel]"),n=document.querySelector("[data-proof-exhibition]"),i=document.querySelector("[data-proof-label]");if(!r||!e||!t||!n||!i)return;Re.matchMedia().add("(min-width: 901px) and (prefers-reduced-motion: no-preference)",()=>{let o=document.querySelector("#hero");if(!o)return;r.classList.add("is-cinematic"),document.body.classList.add("has-spatial-work");let a=o.querySelector(".hero__content"),A=o.querySelector(".hero__stage"),l=o.querySelector(".hero__wordmark-mask"),c=o.querySelector(".hero__scroll"),u=Re.utils.toArray("[data-project]",r),h=Re.utils.toArray(".proof-frame",r),f=Re.utils.toArray(".proof-background",r),g=r.querySelector(".proof-backgrounds"),m=r.querySelector(".proof-film"),p=u[0]?.querySelector(".proof-project__left"),d=u[0]?.querySelector(".proof-project__right"),y=r.querySelector(".proof-bottom"),M=Re.utils.toArray("[data-proof-nav]",r),_=r.querySelector("[data-proof-count]"),w=r.querySelector("[data-proof-progress]"),T=bn(),S=-1,R=window.innerHeight,v=H=>{H!==S&&(S=H,r.classList.toggle("proof--light-background",u[H]?.id==="project-rajamanickam-chit-fund"),u.forEach((N,k)=>{N.classList.toggle("is-active",k===H),N.setAttribute("aria-hidden",String(k!==H)),N.inert=k!==H,Re.set(N,{opacity:k===H?1:0,y:k===H?0:12})}),M.forEach((N,k)=>{N.classList.toggle("is-active",k===H),k===H?N.setAttribute("aria-current","true"):N.removeAttribute("aria-current")}),_&&(_.textContent=String(H+1).padStart(2,"0")),w&&(w.style.width=`${(H+1)/u.length*100}%`))},x=H=>{h.forEach((N,k)=>{let F=k-H,J=Math.abs(F),I=Math.max(0,1-J*.55)*Math.min(1,Math.max(0,2-J));Re.set(N,{xPercent:0,yPercent:-50,y:F*R*(F>0?.29:.38),scale:Math.max(.42,1-J*.52),opacity:I,zIndex:Math.round(10-J*5),...T?{}:{filter:`brightness(${Math.max(.54,1-J*.46)}) saturate(${Math.max(.78,1-J*.22)})`}})})};x(0),f.forEach((H,N)=>Re.set(H,{opacity:N===0?1:0})),v(0),Re.set(r,{pointerEvents:"none"});let C=Re.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:o,start:"top top",end:()=>`+=${window.innerHeight}`,pin:!0,pinSpacing:!0,scrub:!0,anticipatePin:T?0:1,refreshPriority:2,invalidateOnRefresh:!0,onToggle:od,onRefresh(){T&&o.parentElement?.classList.contains("pin-spacer")&&o.parentElement.classList.add("mobile-full-viewport-pin")},onUpdate(H){_u?.setScrollProgress(H.progress*.16),r.style.pointerEvents=H.progress>.98?"auto":"none"}}});a&&C.to(a,{scale:.9,y:-20,transformOrigin:"35% 50%",duration:.72},0),A&&C.to(A,{scale:.96,y:-20,transformOrigin:"50% 50%",duration:.78},0),l&&C.to(l,{scale:.96,y:-20,transformOrigin:"50% 50%",duration:.78},0),c&&C.to(c,{opacity:0,duration:.15},0),C.fromTo(t,{rotationX:5,scaleY:.985,transformPerspective:1600,transformOrigin:"50% 0%"},{rotationX:0,scaleY:1,duration:.43},.25),g&&C.fromTo(g,{opacity:0},{opacity:1,duration:.55},.2),m&&C.fromTo(m,{opacity:0,y:48,scale:.96,...T?{}:{filter:"blur(5px)"}},{opacity:1,y:0,scale:1,...T?{}:{filter:"blur(0px)"},duration:.22},.59),C.fromTo(i,{clipPath:"inset(0 0 100% 0)",y:18},{clipPath:"inset(0 0 0% 0)",y:0,duration:.2},.61),p&&C.fromTo(p,{clipPath:"inset(0 0 100% 0)",y:28},{clipPath:"inset(0 0 0% 0)",y:0,duration:.22},.7),d&&C.fromTo(d,{clipPath:"inset(0 0 100% 0)",y:30},{clipPath:"inset(0 0 0% 0)",y:0,duration:.2},.76),y&&C.fromTo(y,{clipPath:"inset(0 0 100% 0)",y:18},{clipPath:"inset(0 0 0% 0)",y:0,duration:.12},.88);let L=Ze.create({trigger:e,start:"top top",end:()=>`+=${window.innerHeight*(u.length-1)}`,pin:!0,scrub:!0,onToggle:od,onRefresh:()=>{R=window.innerHeight,T&&e.parentElement?.classList.contains("pin-spacer")&&e.parentElement.classList.add("mobile-full-viewport-pin")},onEnter:()=>C.progress(1),onEnterBack:()=>C.progress(1),onUpdate(H){let N=H.progress*(u.length-1),k=Math.min(u.length-1,Math.round(N));v(k),x(N),f.forEach((F,J)=>Re.set(F,{opacity:Math.max(0,1-Math.abs(J-N))}))}});M.forEach((H,N)=>{H.onclick=()=>{window.scrollTo({top:L.start+(L.end-L.start)*N/(u.length-1),behavior:"smooth"})}});let B=0,U=()=>{window.clearTimeout(B),B=window.setTimeout(()=>Ze.refresh(),160)};return T||window.addEventListener("resize",U),Ze.refresh(),()=>{T||window.removeEventListener("resize",U),window.clearTimeout(B),ad(L),ad(C.scrollTrigger),L.kill(),C.scrollTrigger?.kill(),C.kill(),_u?.setScrollProgress(0),r.classList.remove("is-cinematic","proof--light-background"),document.body.classList.remove("has-spatial-work"),u.forEach(H=>{H.inert=!1,H.removeAttribute("aria-hidden"),H.classList.remove("is-active"),Re.set(H,{clearProps:"all"})}),M.forEach(H=>{H.onclick=null}),Re.set([r,t,n,i,g,m,p,d,y,...h,...f,a,A,l,c].filter(Boolean),{clearProps:"all"})}})}document.addEventListener("DOMContentLoaded",f_);var c_=window.innerWidth,u_=0;window.addEventListener("resize",()=>{window.innerWidth!==c_&&(c_=window.innerWidth,window.clearTimeout(u_),u_=window.setTimeout(()=>{window.innerWidth>900&&!xu()&&!document.querySelector(".proof.is-cinematic")&&f_()},200))},{passive:!0});function xT(){let r=document.querySelector("[data-lab]"),e=r?.querySelector("[data-lab-window]"),t=r?.querySelector("[data-lab-track]"),n=r?.querySelector("[data-lab-progress]");if(!r||!e||!t||!n)return;let i=Re.matchMedia();i.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)",()=>{let s=r.querySelectorAll(".lab-panel--mfalmion .lab-scene, .lab-panel--dsa .lab-scene, .lab-panel--morena .lab-scene"),o=r.querySelectorAll(".lab-panel--intro .lab-intro__word"),a=r.querySelector(".lab-progress > span:first-child"),A=Re.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:e,start:"top top",end:()=>`+=${window.innerWidth}`,pin:!0,scrub:!0,anticipatePin:1,invalidateOnRefresh:!0,refreshPriority:-2,onUpdate(u){n.style.transform=`scaleX(${1+u.progress})`,a&&(a.textContent=u.progress<.5?"01 / 02":"02 / 02")}}});A.to(t,{x:()=>-window.innerWidth,duration:1},0),A.fromTo(s,{x:-24},{x:24,duration:1},0),o[0]&&A.to(o[0],{x:-10,duration:1},0),o[1]&&A.to(o[1],{x:12,duration:1},0),o[2]&&A.to(o[2],{x:-6,duration:1},0);let l=Array.from(r.querySelectorAll(".lab-panel__copy a")),c=[];return window.matchMedia("(pointer: fine)").matches&&l.forEach(u=>{let h=g=>{let m=u.getBoundingClientRect(),p=(g.clientX-m.left-m.width/2)*.12,d=(g.clientY-m.top-m.height/2)*.18;Re.to(u,{x:p,y:d,duration:.3,ease:"power2.out",overwrite:!0})},f=()=>{Re.to(u,{x:0,y:0,duration:.4,ease:"power2.out",overwrite:!0})};u.addEventListener("pointermove",h),u.addEventListener("pointerleave",f),c.push({link:u,move:h,leave:f})}),()=>{c.forEach(({link:u,move:h,leave:f})=>{u.removeEventListener("pointermove",h),u.removeEventListener("pointerleave",f)}),A.scrollTrigger?.kill(),A.kill(),Re.set([t,...s,...o,...l],{clearProps:"transform,clipPath"}),n.style.removeProperty("transform"),a&&(a.textContent="01 / 02")}}),i.add("(prefers-reduced-motion: no-preference)",()=>{let s=r.querySelector(".lab-panel--intro");if(!s)return;let o=s.querySelectorAll(".lab-intro__word"),a=s.querySelector(".lab-intro__eyebrow"),A=s.querySelector(".lab-intro__divider"),l=s.querySelectorAll(".lab-intro__paragraph, .lab-intro__explore"),c=Re.timeline({scrollTrigger:{trigger:s,start:"top 78%",toggleActions:"play none none reverse"},defaults:{ease:"power3.out"}});return a&&c.fromTo(a,{y:10,opacity:0},{y:0,opacity:1,duration:.6},0),o[0]&&c.fromTo(o[0],{yPercent:110},{yPercent:0,duration:.85},.15),o[1]&&c.fromTo(o[1],{x:-14,opacity:0},{x:0,opacity:1,duration:.7},.38),o[2]&&c.fromTo(o[2],{yPercent:110},{yPercent:0,duration:.9},.48),A&&c.fromTo(A,{scaleX:0},{scaleX:1,duration:.65},.9),c.fromTo(l,{y:8,opacity:0},{y:0,opacity:1,duration:.6,stagger:.12},1.12),()=>{c.scrollTrigger?.kill(),c.kill(),Re.set([...o,...l,...a?[a]:[],...A?[A]:[]],{clearProps:"transform,opacity"})}})}document.addEventListener("DOMContentLoaded",xT);document.addEventListener("DOMContentLoaded",()=>pu("[data-royal-gambit]",i_));document.addEventListener("DOMContentLoaded",()=>pu("[data-dsa]",r_));document.addEventListener("DOMContentLoaded",s_);document.addEventListener("DOMContentLoaded",()=>pu("[data-morena]",o_));document.addEventListener("DOMContentLoaded",()=>l_(r=>_u?.setScrollProgress(r)));document.addEventListener("DOMContentLoaded",A_);})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/SplitText.js:
  (*!
   * SplitText 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
