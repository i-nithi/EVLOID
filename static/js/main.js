"use strict";(()=>{function lr(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Ld(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var $n={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},va={duration:.5,overwrite:!1,delay:0},Tu,dn,Bt,Si=1e8,bt=1/Si,_u=Math.PI*2,O_=_u/4,F_=0,Bd=Math.sqrt,H_=Math.cos,k_=Math.sin,tn=function(e){return typeof e=="string"},zt=function(e){return typeof e=="function"},ur=function(e){return typeof e=="number"},XA=function(e){return typeof e>"u"},qi=function(e){return typeof e=="object"},Kn=function(e){return e!==!1},Eu=function(){return typeof window<"u"},BA=function(e){return zt(e)||tn(e)},Nd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},bn=Array.isArray,z_=/random\([^)]+\)/g,V_=/,\s*/g,wd=/(?:-?\.?\d|\.)+/gi,Ru=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,xs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,uu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Cu=/[+-]=-?[.\d]+/,G_=/[^,'"\[\]\s]+/gi,W_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ot,Wi,xu,Pu,oi={},FA={},Ud,Od=function(e){return(FA=uo(e,oi))&&wn},qA=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ya=function(e,t){return!t&&console.warn(e)},Fd=function(e,t){return e&&(oi[e]=t)&&FA&&(FA[e]=t)||oi},Ma=function(){return 0},X_={suppressEvents:!0,isStart:!0,kill:!1},NA={suppressEvents:!0,kill:!1},q_={suppressEvents:!0},Iu={},Hr=[],vu={},Hd,Yn={},hu={},Td=30,UA=[],Du="",Lu=function(e){var t=e[0],n,i;if(qi(t)||zt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=UA.length;i--&&!UA[i].targetTest(t););n=UA[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Ou(e[i],n)))||e.splice(i,1);return e},kr=function(e){return e._gsap||Lu(bi(e))[0]._gsap},Bu=function(e,t,n){return(n=e[t])&&zt(n)?e[t]():XA(n)&&e.getAttribute&&e.getAttribute(t)||n},Un=function(e,t){return(e=e.split(",")).forEach(t)||e},Vt=function(e){return Math.round(e*1e5)/1e5||0},Ut=function(e){return Math.round(e*1e7)/1e7||0},vs=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Y_=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},HA=function(){var e=Hr.length,t=Hr.slice(0),n,i;for(vu={},Hr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Nu=function(e){return!!(e._initted||e._startAt||e.add)},kd=function(e,t,n,i){Hr.length&&!dn&&HA(),e.render(t,n,i||!!(dn&&t<0&&Nu(e))),Hr.length&&!dn&&HA()},zd=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(G_).length<2?t:tn(e)?e.trim():e},Vd=function(e){return e},ai=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Z_=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},uo=function(e,t){for(var n in t)e[n]=t[n];return e},Ed=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=qi(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},kA=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},ga=function(e){var t=e.parent||Ot,n=e.keyframes?Z_(bn(e.keyframes)):ai;if(Kn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},K_=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Gd=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},YA=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},zr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ms=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},$_=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},yu=function(e,t,n,i){return e._startAt&&(dn?e._startAt.revert(NA):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},J_=function s(e){return!e||e._ts&&s(e.parent)},Rd=function(e){return e._repeat?ho(e._tTime,e=e.duration()+e._rDelay)*e:0},ho=function(e,t){var n=Math.floor(e=Ut(e/t));return e&&n===e?n-1:n},zA=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ZA=function(e){return e._end=Ut(e._start+(e._tDur/Math.abs(e._ts||e._rts||bt)||0))},KA=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Ut(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ZA(e),n._dirty||ms(n,e)),e},Wd=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=zA(e.rawTime(),t),(!t._dur||Ta(0,t.totalDuration(),n)-t._tTime>bt)&&t.render(n,!0)),ms(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-bt}},Xi=function(e,t,n,i){return t.parent&&zr(t),t._start=Ut((ur(n)?n:!n&&VA(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ot?Mi(e,n,t):e._time)+t._delay),t._end=Ut(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Gd(e,t,"_first","_last",e._sort?"_start":0),VA(t)||(e._recent=t),i||Wd(e,t),e._ts<0&&KA(e,e._tTime),e},Xd=function(e,t){return(oi.ScrollTrigger||qA("scrollTrigger",t))&&oi.ScrollTrigger.create(t,e)},qd=function(e,t,n,i,r){if(ku(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!dn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Hd!==Zn.frame)return Hr.push(e),e._lazy=[r,i],1},j_=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},VA=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Q_=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&j_(e)&&!(!e._initted&&VA(e))||(e._ts<0||e._dp._ts<0)&&!VA(e))?0:1,a=e._rDelay,A=0,l,c,u;if(a&&e._repeat&&(A=Ta(0,e._tDur,t),c=ho(A,a),e._yoyo&&c&1&&(o=1-o),c!==ho(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||dn||i||e._zTime===bt||!t&&e._zTime){if(!e._initted&&qd(e,t,i,n,A))return;for(u=e._zTime,e._zTime=t||(n?bt:0),n||(n=t&&!u),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=A,l=e._pt;l;)l.r(o,l.d),l=l._next;t<0&&yu(e,t,n,!0),e._onUpdate&&!n&&si(e,"onUpdate"),A&&e._repeat&&!n&&e.parent&&si(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&zr(e,1),!n&&!dn&&(si(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},e0=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},fo=function(e,t,n,i){var r=e._repeat,o=Ut(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:Ut(o*(r+1)+e._rDelay*r):o,a>0&&!i&&KA(e,e._tTime=e._tDur*a),e.parent&&ZA(e),n||ms(e.parent,e),e},Cd=function(e){return e instanceof Sn?ms(e):fo(e,e._dur)},t0={_start:0,endTime:Ma,totalDuration:Ma},Mi=function s(e,t,n){var i=e.labels,r=e._recent||t0,o=e.duration()>=Si?r.endTime(!1):e._dur,a,A,l;return tn(t)&&(isNaN(t)||t in i)?(A=t.charAt(0),l=t.substr(-1)==="%",a=t.indexOf("="),A==="<"||A===">"?(a>=0&&(t=t.replace(/=/,"")),(A==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(l?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(A=parseFloat(t.charAt(a-1)+t.substr(a+1)),l&&n&&(A=A/100*(bn(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+A:o+A)):t==null?o:+t},_a=function(e,t,n){var i=ur(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,A;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,A=n;A&&!("immediateRender"in a);)a=A.vars.defaults||{},A=Kn(A.vars.inherit)&&A.parent;o.immediateRender=Kn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new Xt(t[0],o,t[r+1])},Vr=function(e,t){return e||e===0?t(e):t},Ta=function(e,t,n){return n<e?e:n>t?t:n},pn=function(e,t){return!tn(e)||!(t=W_.exec(e))?"":t[1]},n0=function(e,t,n){return Vr(n,function(i){return Ta(e,t,i)})},Mu=[].slice,Yd=function(e,t){return e&&qi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&qi(e[0]))&&!e.nodeType&&e!==Wi},i0=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return tn(i)&&!t||Yd(i,1)?(r=n).push.apply(r,bi(i)):n.push(i)})||n},bi=function(e,t,n){return Bt&&!t&&Bt.selector?Bt.selector(e):tn(e)&&!n&&(xu||!po())?Mu.call((t||Pu).querySelectorAll(e),0):bn(e)?i0(e,n):Yd(e)?Mu.call(e,0):e?[e]:[]},Su=function(e){return e=bi(e)[0]||ya("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return bi(t,n.querySelectorAll?n:n===e?ya("Invalid scope")||Pu.createElement("div"):e)}},Zd=function(e){return e.sort(function(){return .5-Math.random()})},Kd=function(e){if(zt(e))return e;var t=qi(e)?e:{each:e},n=gs(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,A=isNaN(i)||a,l=t.axis,c=i,u=i;return tn(i)?c=u={center:.5,edges:.5,end:1}[i]||0:!a&&A&&(c=i[0],u=i[1]),function(h,f,g){var m=(g||t).length,p=o[m],d,y,v,_,b,T,S,C,M;if(!p){if(M=t.grid==="auto"?0:(t.grid||[1,Si])[1],!M){for(S=-Si;S<(S=g[M++].getBoundingClientRect().left)&&M<m;);M<m&&M--}for(p=o[m]=[],d=A?Math.min(M,m)*c-.5:i%M,y=M===Si?0:A?m*u/M-.5:i/M|0,S=0,C=Si,T=0;T<m;T++)v=T%M-d,_=y-(T/M|0),p[T]=b=l?Math.abs(l==="y"?_:v):Bd(v*v+_*_),b>S&&(S=b),b<C&&(C=b);i==="random"&&Zd(p),p.max=S-C,p.min=C,p.v=m=(parseFloat(t.amount)||parseFloat(t.each)*(M>m?m-1:l?l==="y"?m/M:M:Math.max(M,m/M))||0)*(i==="edges"?-1:1),p.b=m<0?r-m:r,p.u=pn(t.amount||t.each)||0,n=n&&m<0?m0(n):n}return m=(p[h]-p.min)/p.max||0,Ut(p.b+(n?n(m):m)*p.v)+p.u}},bu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Ut(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(ur(n)?0:pn(n))}},$d=function(e,t){var n=bn(e),i,r;return!n&&qi(e)&&(i=n=e.radius||Si,e.values?(e=bi(e.values),(r=!ur(e[0]))&&(i*=i)):e=bu(e.increment)),Vr(t,n?zt(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),A=parseFloat(r?o.y:0),l=Si,c=0,u=e.length,h,f;u--;)r?(h=e[u].x-a,f=e[u].y-A,h=h*h+f*f):h=Math.abs(e[u]-a),h<l&&(l=h,c=u);return c=!i||l<=i?e[c]:o,r||c===o||ur(o)?c:c+pn(o)}:bu(e))},Jd=function(e,t,n,i){return Vr(bn(e)?!t:n===!0?!!(n=0):!i,function(){return bn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},r0=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},s0=function(e,t){return function(n){return e(parseFloat(n))+(t||pn(n))}},o0=function(e,t,n){return Qd(e,t,0,1,n)},jd=function(e,t,n){return Vr(n,function(i){return e[~~t(i)]})},a0=function s(e,t,n){var i=t-e;return bn(e)?jd(e,s(0,e.length),t):Vr(n,function(r){return(i+(r-e)%i)%i+e})},A0=function s(e,t,n){var i=t-e,r=i*2;return bn(e)?jd(e,s(0,e.length-1),t):Vr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},mo=function(e){return e.replace(z_,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(V_);return Jd(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Qd=function(e,t,n,i,r){var o=t-e,a=i-n;return Vr(r,function(A){return n+((A-e)/o*a||0)})},l0=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var o=tn(e),a={},A,l,c,u,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(bn(e)&&!bn(t)){for(c=[],u=e.length,h=u-2,l=1;l<u;l++)c.push(s(e[l-1],e[l]));u--,r=function(g){g*=u;var m=Math.min(h,~~g);return c[m](g-m)},n=t}else i||(e=uo(bn(e)?[]:{},e));if(!c){for(A in t)Fu.call(a,e,A,"get",t[A]);r=function(g){return Gu(g,a)||(o?e.p:e)}}}return Vr(n,r)},Pd=function(e,t,n){var i=e.labels,r=Si,o,a,A;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(A=o,r=a);return A},si=function(e,t,n){var i=e.vars,r=i[t],o=Bt,a=e._ctx,A,l,c;if(r)return A=i[t+"Params"],l=i.callbackScope||e,n&&Hr.length&&HA(),a&&(Bt=a),c=A?r.apply(l,A):r.call(l),Bt=o,c},pa=function(e){return zr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!dn),e.progress()<1&&si(e,"onInterrupt"),e},co,ep=[],tp=function(e){if(e)if(e=!e.name&&e.default||e,Eu()||e.headless){var t=e.name,n=zt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Ma,render:Gu,add:Fu,kill:T0,modifier:w0,rawVars:0},o={targetTest:0,get:0,getSetter:$A,aliases:{},register:0};if(po(),e!==i){if(Yn[t])return;ai(i,ai(kA(e,r),o)),uo(i.prototype,uo(r,kA(e,o))),Yn[i.prop=t]=i,e.targetTest&&(UA.push(i),Iu[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Fd(t,i),e.register&&e.register(wn,i,On)}else ep.push(e)},Rt=255,ma={aqua:[0,Rt,Rt],lime:[0,Rt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Rt],navy:[0,0,128],white:[Rt,Rt,Rt],olive:[128,128,0],yellow:[Rt,Rt,0],orange:[Rt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Rt,0,0],pink:[Rt,192,203],cyan:[0,Rt,Rt],transparent:[Rt,Rt,Rt,0]},fu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Rt+.5|0},np=function(e,t,n){var i=e?ur(e)?[e>>16,e>>8&Rt,e&Rt]:0:ma.black,r,o,a,A,l,c,u,h,f,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ma[e])i=ma[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Rt,i&Rt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Rt,e&Rt]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(wd),!t)A=+i[0]%360/360,l=+i[1]/100,c=+i[2]/100,o=c<=.5?c*(l+1):c+l-c*l,r=c*2-o,i.length>3&&(i[3]*=1),i[0]=fu(A+1/3,r,o),i[1]=fu(A,r,o),i[2]=fu(A-1/3,r,o);else if(~e.indexOf("="))return i=e.match(Ru),n&&i.length<4&&(i[3]=1),i}else i=e.match(wd)||ma.transparent;i=i.map(Number)}return t&&!g&&(r=i[0]/Rt,o=i[1]/Rt,a=i[2]/Rt,u=Math.max(r,o,a),h=Math.min(r,o,a),c=(u+h)/2,u===h?A=l=0:(f=u-h,l=c>.5?f/(2-u-h):f/(u+h),A=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,A*=60),i[0]=~~(A+.5),i[1]=~~(l*100+.5),i[2]=~~(c*100+.5)),n&&i.length<4&&(i[3]=1),i},ip=function(e){var t=[],n=[],i=-1;return e.split(cr).forEach(function(r){var o=r.match(xs)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Id=function(e,t,n){var i="",r=(e+i).match(cr),o=t?"hsla(":"rgba(",a=0,A,l,c,u;if(!r)return e;if(r=r.map(function(h){return(h=np(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(c=ip(e),A=n.c,A.join(i)!==c.c.join(i)))for(l=e.replace(cr,"1").split(xs),u=l.length-1;a<u;a++)i+=l[a]+(~A.indexOf(a)?r.shift()||o+"0,0,0,0)":(c.length?c:r.length?r:n).shift());if(!l)for(l=e.split(cr),u=l.length-1;a<u;a++)i+=l[a]+r[a];return i+l[u]},cr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ma)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),c0=/hsl[a]?\(/,Uu=function(e){var t=e.join(" "),n;if(cr.lastIndex=0,cr.test(t))return n=c0.test(t),e[1]=Id(e[1],n),e[0]=Id(e[0],n,ip(e[1])),!0},Sa,Zn=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],A,l,c,u,h,f,g=function m(p){var d=s()-i,y=p===!0,v,_,b,T;if((d>e||d<0)&&(n+=d-t),i+=d,b=i-n,v=b-o,(v>0||y)&&(T=++u.frame,h=b-u.time*1e3,u.time=b=b/1e3,o+=v+(v>=r?0:r-v),_=1),y||(A=l(m)),_)for(f=0;f<a.length;f++)a[f](b,h,T,p)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){Ud&&(!xu&&Eu()&&(Wi=xu=window,Pu=Wi.document||{},oi.gsap=wn,(Wi.gsapVersions||(Wi.gsapVersions=[])).push(wn.version),Od(FA||Wi.GreenSockGlobals||!Wi.gsap&&Wi||{}),ep.forEach(tp)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,A&&u.sleep(),l=c||function(p){return setTimeout(p,o-u.time*1e3+1|0)},Sa=1,g(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(A),Sa=0,l=Ma},lagSmoothing:function(p,d){e=p||1/0,t=Math.min(d||33,e)},fps:function(p){r=1e3/(p||240),o=u.time*1e3+r},add:function(p,d,y){var v=d?function(_,b,T,S){p(_,b,T,S),u.remove(v)}:p;return u.remove(p),a[y?"unshift":"push"](v),po(),v},remove:function(p,d){~(d=a.indexOf(p))&&a.splice(d,1)&&f>=d&&f--},_listeners:a},u})(),po=function(){return!Sa&&Zn.wake()},ut={},u0=/^[\d.\-M][\d.\-,\s]/,h0=/["']/g,f0=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,A,l;r<o;r++)A=n[r],a=r!==o-1?A.lastIndexOf(","):A.length,l=A.substr(0,a),t[i]=isNaN(l)?l.replace(h0,"").trim():+l,i=A.substr(a+1).trim();return t},d0=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},p0=function(e){var t=(e+"").split("("),n=ut[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[f0(t[1])]:d0(e).split(",").map(zd)):ut._CE&&u0.test(e)?ut._CE("",e):n},m0=function(e){return function(t){return 1-e(1-t)}},gs=function(e,t){return e&&(zt(e)?e:ut[e]||p0(e))||t},ys=function(e,t,n,i){n===void 0&&(n=function(A){return 1-t(1-A)}),i===void 0&&(i=function(A){return A<.5?t(A*2)/2:1-t((1-A)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return Un(e,function(a){ut[a]=oi[a]=r,ut[o=a.toLowerCase()]=n;for(var A in r)ut[o+(A==="easeIn"?".in":A==="easeOut"?".out":".inOut")]=ut[a+"."+A]=r[A]}),r},rp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},du=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/_u*(Math.asin(1/i)||0),a=function(c){return c===1?1:i*Math.pow(2,-10*c)*k_((c-o)*r)+1},A=e==="out"?a:e==="in"?function(l){return 1-a(1-l)}:rp(a);return r=_u/r,A.config=function(l,c){return s(e,l,c)},A},pu=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:rp(n);return i.config=function(r){return s(e,r)},i};Un("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;ys(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ut.Linear.easeNone=ut.none=ut.Linear.easeIn;ys("Elastic",du("in"),du("out"),du());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};ys("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);ys("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});ys("Circ",function(s){return-(Bd(1-s*s)-1)});ys("Sine",function(s){return s===1?1:-H_(s*O_)+1});ys("Back",pu("in"),pu("out"),pu());ut.SteppedEase=ut.steps=oi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-bt;return function(a){return((i*Ta(0,o,a)|0)+r)*n}}};va.ease=ut["quad.out"];Un("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Du+=s+","+s+"Params,"});var Ou=function(e,t){this.id=F_++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Bu,this.set=t?t.getSetter:$A},ba=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,fo(this,+t.duration,1,1),this.data=t.data,Bt&&(this._ctx=Bt,Bt.data.push(this)),Sa||Zn.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,fo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(po(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(KA(this,n),!r._dp||r.parent||Wd(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Xi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===bt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),kd(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Rd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Rd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?ho(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-bt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?zA(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-bt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Ta(-Math.abs(this._delay),a,r),i!==!1),ZA(this),$_(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{po(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==bt,o;if(r)for(this._tTime-=bt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+bt){r=!1;break}o=o._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=Ut(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Xi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Kn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?zA(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=q_);var i=dn;return dn=n,Nu(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),dn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Cd(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Cd(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Mi(this,n),Kn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Kn(i)),this._dur||(this._zTime=-bt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-bt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-bt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-bt)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=zt(n)?n:Vd,A=function(){var c=i.then;i.then=null,r&&r(),zt(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=c),o(a),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?A():i._prom=A})},e.kill=function(){pa(this)},s})();ai(ba.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-bt,_prom:0,_ps:!1,_rts:1});var Sn=(function(s){Ld(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Kn(n.sortChildren),Ot&&Xi(n.parent||Ot,lr(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Xd(lr(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return _a(0,arguments,this),this},t.from=function(i,r,o){return _a(1,arguments,this),this},t.fromTo=function(i,r,o,a){return _a(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,ga(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Xt(i,r,Mi(this,o),1),this},t.call=function(i,r,o){return Xi(this,Xt.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,A,l,c){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=l,o.onCompleteParams=c,o.parent=this,new Xt(i,o,Mi(this,A)),this},t.staggerFrom=function(i,r,o,a,A,l,c){return o.runBackwards=1,ga(o).immediateRender=Kn(o.immediateRender),this.staggerTo(i,r,o,a,A,l,c)},t.staggerFromTo=function(i,r,o,a,A,l,c,u){return a.startAt=o,ga(a).immediateRender=Kn(a.immediateRender),this.staggerTo(i,r,a,A,l,c,u)},t.render=function(i,r,o){var a=this._time,A=this._dirty?this.totalDuration():this._tDur,l=this._dur,c=i<=0?0:Ut(i),u=this._zTime<0!=i<0&&(this._initted||!l),h,f,g,m,p,d,y,v,_,b,T,S;if(this!==Ot&&c>A&&i>=0&&(c=A),c!==this._tTime||o||u){if(a!==this._time&&l&&(c+=this._time-a,i+=this._time-a),h=c,_=this._start,v=this._ts,d=!v,u&&(l||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=l+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,o);if(h=Ut(c%p),c===A?(m=this._repeat,h=l):(b=Ut(c/p),m=~~b,m&&m===b&&(h=l,m--),h>l&&(h=l)),b=ho(this._tTime,p),!a&&this._tTime&&b!==m&&this._tTime-b*p-this._dur<=0&&(b=m),T&&m&1&&(h=l-h,S=1),m!==b&&!this._lock){var C=T&&b&1,M=C===(T&&m&1);if(m<b&&(C=!C),a=C?0:c%l?l:c,this._lock=1,this.render(a||(S?0:Ut(m*p)),r,!l)._lock=0,this._tTime=c,!r&&this.parent&&si(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1,b=m),a&&a!==this._time||d!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,A=this._tDur,M&&(this._lock=2,a=C?l:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!d)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=e0(this,Ut(a),Ut(h)),y&&(c-=h-(h=y._start))),this._tTime=c,this._time=h,this._act=!!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&c&&l&&!r&&!b&&(si(this,"onStart"),this._tTime!==c))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||h>=f._start)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,r,o),h!==this._time||!this._ts&&!d){y=0,g&&(c+=this._zTime=-bt);break}}f=g}else{f=this._last;for(var x=i<0?i:h;f;){if(g=f._prev,(f._act||x<=f._end)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(x-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(x-f._start)*f._ts,r,o||dn&&Nu(f)),h!==this._time||!this._ts&&!d){y=0,g&&(c+=this._zTime=x?-bt:bt);break}}f=g}}if(y&&!r&&(this.pause(),y.render(h>=a?0:-bt)._zTime=h>=a?1:-1,this._ts))return this._start=_,ZA(this),this.render(i,r,o);this._onUpdate&&!r&&si(this,"onUpdate",!0),(c===A&&this._tTime>=this.totalDuration()||!c&&a)&&(_===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!l)&&(c===A&&this._ts>0||!c&&this._ts<0)&&zr(this,1),!r&&!(i<0&&!a)&&(c||a||!A)&&(si(this,c===A&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<A&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(ur(r)||(r=Mi(this,r,i)),!(i instanceof ba)){if(bn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(tn(i))return this.addLabel(i,r);if(zt(i))i=Xt.delayedCall(0,i);else return this}return this!==i?Xi(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Si);for(var A=[],l=this._first;l;)l._start>=a&&(l instanceof Xt?r&&A.push(l):(o&&A.push(l),i&&A.push.apply(A,l.getChildren(!0,r,o)))),l=l._next;return A},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return tn(i)?this.removeLabel(i):zt(i)?this.killTweensOf(i):(i.parent===this&&YA(this,i),i===this._recent&&(this._recent=this._last),ms(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ut(Zn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Mi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=Xt.delayedCall(0,r||Ma,o);return a.data="isPause",this._hasPause=1,Xi(this,a,Mi(this,i))},t.removePause=function(i){var r=this._first;for(i=Mi(this,i);r;)r._start===i&&r.data==="isPause"&&zr(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),A=a.length;A--;)Fr!==a[A]&&a[A].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=bi(i),A=this._first,l=ur(r),c;A;)A instanceof Xt?Y_(A._targets,a)&&(l?(!Fr||A._initted&&A._ts)&&A.globalTime(0)<=r&&A.globalTime(A.totalDuration())>r:!r||A.isActive())&&o.push(A):(c=A.getTweensOf(a,r)).length&&o.push.apply(o,c),A=A._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=Mi(o,i),A=r,l=A.startAt,c=A.onStart,u=A.onStartParams,h=A.immediateRender,f,g=Xt.to(o,ai({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale())||bt,onStart:function(){if(o.pause(),!f){var p=r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale());g._dur!==p&&fo(g,p,0,1).render(g._time,!0,!0),f=1}c&&c.apply(g,u||[])}},r));return h?g.render(0):g},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,ai({startAt:{time:Mi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Pd(this,Mi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Pd(this,Mi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+bt)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,A=this.labels,l;for(i=Ut(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(l in A)A[l]>=o&&(A[l]+=i);return ms(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ms(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,A=Si,l,c,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)l=a._prev,a._dirty&&a.totalDuration(),c=a._start,c>A&&o._sort&&a._ts&&!o._lock?(o._lock=1,Xi(o,a,c-a._delay,1)._lock=0):A=c,c<0&&a._ts&&(r-=c,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Ut(c/o._ts),o._time-=c,o._tTime-=c),o.shiftChildren(-c,!1,-1/0),A=0),a._end>r&&a._ts&&(r=a._end),a=l;fo(o,o===Ot&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Ot._ts&&(kd(Ot,zA(i,Ot)),Hd=Zn.frame),Zn.frame>=Td){Td+=$n.autoSleep||120;var r=Ot._first;if((!r||!r._ts)&&$n.autoSleep&&Zn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Zn.sleep()}}},e})(ba);ai(Sn.prototype,{_lock:0,_hasPause:0,_forcing:0});var g0=function(e,t,n,i,r,o,a){var A=new On(this._pt,e,t,0,1,Vu,null,r),l=0,c=0,u,h,f,g,m,p,d,y;for(A.b=n,A.e=i,n+="",i+="",(d=~i.indexOf("random("))&&(i=mo(i)),o&&(y=[n,i],o(y,e,t),n=y[0],i=y[1]),h=n.match(uu)||[];u=uu.exec(i);)g=u[0],m=i.substring(l,u.index),f?f=(f+1)%5:m.substr(-5)==="rgba("&&(f=1),g!==h[c++]&&(p=parseFloat(h[c-1])||0,A._pt={_next:A._pt,p:m||c===1?m:",",s:p,c:g.charAt(1)==="="?vs(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},l=uu.lastIndex);return A.c=l<i.length?i.substring(l,i.length):"",A.fp=a,(Cu.test(i)||d)&&(A.e=0),this._pt=A,A},Fu=function(e,t,n,i,r,o,a,A,l,c){zt(i)&&(i=i(r||0,e,o));var u=e[t],h=n!=="get"?n:zt(u)?l?e[t.indexOf("set")||!zt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():u,f=zt(u)?l?M0:op:zu,g;if(tn(i)&&(~i.indexOf("random(")&&(i=mo(i)),i.charAt(1)==="="&&(g=vs(h,i)+(pn(h)||0),(g||g===0)&&(i=g))),!c||h!==i||wu)return!isNaN(h*i)&&i!==""?(g=new On(this._pt,e,t,+h||0,i-(h||0),typeof u=="boolean"?b0:ap,0,f),l&&(g.fp=l),a&&g.modifier(a,this,e),this._pt=g):(!u&&!(t in e)&&qA(t,i),g0.call(this,e,t,h,i,f,A||$n.stringFilter,l))},_0=function(e,t,n,i,r){if(zt(e)&&(e=xa(e,r,t,n,i)),!qi(e)||e.style&&e.nodeType||bn(e)||Nd(e))return tn(e)?xa(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=xa(e[a],r,t,n,i);return o},Hu=function(e,t,n,i,r,o){var a,A,l,c;if(Yn[e]&&(a=new Yn[e]).init(r,a.rawVars?t[e]:_0(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=A=new On(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==co))for(l=n._ptLookup[n._targets.indexOf(r)],c=a._props.length;c--;)l[a._props[c]]=A;return a},Fr,wu,ku=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,A=i.lazy,l=i.onUpdate,c=i.runBackwards,u=i.yoyoEase,h=i.keyframes,f=i.autoRevert,g=e._dur,m=e._startAt,p=e._targets,d=e.parent,y=d&&d.data==="nested"?d.vars.targets:p,v=e._overwrite==="auto"&&!Tu,_=e.timeline,b=i.easeReverse||u,T,S,C,M,x,P,B,L,N,V,O,G,F;if(_&&(!h||!r)&&(r="none"),e._ease=gs(r,va.ease),e._rEase=b&&(gs(b)||e._ease),e._from=!_&&!!i.runBackwards,e._from&&(e.ratio=1),!_||h&&!i.stagger){if(L=p[0]?kr(p[0]).harness:0,G=L&&i[L.prop],T=kA(i,Iu),m&&(m._zTime<0&&m.progress(1),t<0&&c&&a&&!f?m.render(-1,!0):m.revert(c&&g?NA:X_),m._lazy=0),o){if(zr(e._startAt=Xt.set(p,ai({data:"isStart",overwrite:!1,parent:d,immediateRender:!0,lazy:!m&&Kn(A),startAt:null,delay:0,onUpdate:l&&function(){return si(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn||!a&&!f)&&e._startAt.revert(NA),a&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(c&&g&&!m){if(t&&(a=!1),C=ai({overwrite:!1,data:"isFromStart",lazy:a&&!m&&Kn(A),immediateRender:a,stagger:0,parent:d},T),G&&(C[L.prop]=G),zr(e._startAt=Xt.set(p,C)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn?e._startAt.revert(NA):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,bt,bt);else if(!t)return}for(e._pt=e._ptCache=0,A=g&&Kn(A)||A&&!g,S=0;S<p.length;S++){if(x=p[S],B=x._gsap||Lu(p)[S]._gsap,e._ptLookup[S]=V={},vu[B.id]&&Hr.length&&HA(),O=y===p?S:y.indexOf(x),L&&(N=new L).init(x,G||T,e,O,y)!==!1&&(e._pt=M=new On(e._pt,x,N.name,0,1,N.render,N,0,N.priority),N._props.forEach(function(j){V[j]=M}),N.priority&&(P=1)),!L||G)for(C in T)Yn[C]&&(N=Hu(C,T,e,O,x,y))?N.priority&&(P=1):V[C]=M=Fu.call(e,x,C,"get",T[C],O,y,0,i.stringFilter);e._op&&e._op[S]&&e.kill(x,e._op[S]),v&&e._pt&&(Fr=e,Ot.killTweensOf(x,V,e.globalTime(t)),F=!e.parent,Fr=0),e._pt&&A&&(vu[B.id]=1)}P&&Wu(e),e._onInit&&e._onInit(e)}e._onUpdate=l,e._initted=(!e._op||e._pt)&&!F,h&&t<=0&&_.render(Si,!0,!0)},x0=function(e,t,n,i,r,o,a,A){var l=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,u,h,f;if(!l)for(l=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(c=h[f][t],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return wu=1,e.vars[t]="+=0",ku(e,a),wu=0,A?ya(t+" not eligible for reset. Try splitting into individual properties"):1;l.push(c)}for(f=l.length;f--;)u=l[f],c=u._pt||u,c.s=(i||i===0)&&!r?i:c.s+(i||0)+o*c.c,c.c=n-c.s,u.e&&(u.e=Vt(n)+pn(u.e)),u.b&&(u.b=c.s+pn(u.b))},v0=function(e,t){var n=e[0]?kr(e[0]).harness:0,i=n&&n.aliases,r,o,a,A;if(!i)return t;r=uo({},t);for(o in i)if(o in r)for(A=i[o].split(","),a=A.length;a--;)r[A[a]]=r[o];return r},y0=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(bn(t))a=n[e]||(n[e]=[]),t.forEach(function(A,l){return a.push({t:l/(t.length-1)*100,v:A,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},xa=function(e,t,n,i,r){return zt(e)?e.call(t,n,i,r):tn(e)&&~e.indexOf("random(")?mo(e):e},GA=Du+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",sp={};Un(GA+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return sp[s]=1});GA=GA.split(",");var Xt=(function(s){Ld(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:ga(i))||this;var A=a.vars,l=A.duration,c=A.delay,u=A.immediateRender,h=A.stagger,f=A.overwrite,g=A.keyframes,m=A.defaults,p=A.scrollTrigger,d=i.parent||Ot,y=(bn(n)||Nd(n)?ur(n[0]):"length"in i)?[n]:bi(n),v,_,b,T,S,C,M,x;if(a._targets=y.length?Lu(y):ya("GSAP target "+n+" not found. https://gsap.com",!$n.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||h||BA(l)||BA(c)){i=a.vars;var P=i.easeReverse||i.yoyoEase;if(v=a.timeline=new Sn({data:"nested",defaults:m||{},targets:d&&d.data==="nested"?d.vars.targets:y}),v.kill(),v.parent=v._dp=lr(a),v._start=0,h||BA(l)||BA(c)){if(T=y.length,M=h&&Kd(h),qi(h))for(S in h)~GA.indexOf(S)&&(x||(x={}),x[S]=h[S]);for(_=0;_<T;_++)b=kA(i,sp),b.stagger=0,P&&(b.easeReverse=P),x&&uo(b,x),C=y[_],b.duration=+xa(l,lr(a),_,C,y),b.delay=(+xa(c,lr(a),_,C,y)||0)-a._delay,!h&&T===1&&b.delay&&(a._delay=c=b.delay,a._start+=c,b.delay=0),v.to(C,b,M?M(_,C,y):0),v._ease=ut.none;v.duration()?l=c=0:a.timeline=0}else if(g){ga(ai(v.vars.defaults,{ease:"none"})),v._ease=gs(g.ease||i.ease||"none");var B=0,L,N,V;if(bn(g))g.forEach(function(O){return v.to(y,O,">")}),v.duration();else{b={};for(S in g)S==="ease"||S==="easeEach"||y0(S,g[S],b,g.easeEach);for(S in b)for(L=b[S].sort(function(O,G){return O.t-G.t}),B=0,_=0;_<L.length;_++)N=L[_],V={ease:N.e,duration:(N.t-(_?L[_-1].t:0))/100*l},V[S]=N.v,v.to(y,V,B),B+=V.duration;v.duration()<l&&v.to({},{duration:l-v.duration()})}}l||a.duration(l=v.duration())}else a.timeline=0;return f===!0&&!Tu&&(Fr=lr(a),Ot.killTweensOf(y),Fr=0),Xi(d,lr(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!l&&!g&&a._start===Ut(d._time)&&Kn(u)&&J_(lr(a))&&d.data!=="nested")&&(a._tTime=-bt,a.render(Math.max(0,-c)||0)),p&&Xd(lr(a),p),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,A=this._tDur,l=this._dur,c=i<0,u=i>A-bt&&!c?A:i<bt?0:i,h,f,g,m,p,d,y,v;if(!l)Q_(this,i,r,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(h=u,v=this.timeline,this._repeat){if(m=l+this._rDelay,this._repeat<-1&&c)return this.totalTime(m*100+i,r,o);if(h=Ut(u%m),u===A?(g=this._repeat,h=l):(p=Ut(u/m),g=~~p,g&&g===p?(h=l,g--):h>l&&(h=l)),d=this._yoyo&&g&1,d&&(h=l-h),p=ho(this._tTime,m),h===a&&!o&&this._initted&&g===p)return this._tTime=u,this;g!==p&&this.vars.repeatRefresh&&!d&&!this._lock&&h!==m&&this._initted&&(this._lock=o=1,this.render(Ut(m*g),!0).invalidate()._lock=0)}if(!this._initted){if(qd(this,c?i:h,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(l!==this._dur)return this.render(i,r,o)}if(this._rEase){var _=h<a;if(_!==this._inv){var b=_?a:l-a;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(_?-1:1)/b:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(h/l);if(this._from&&(this.ratio=y=1-y),this._tTime=u,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!p&&(si(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(y,f.d),f=f._next;v&&v.render(i<0?i:v._dur*v._ease(h/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(c&&yu(this,i,r,o),si(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&si(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(c&&!this._onUpdate&&yu(this,i,!0,!0),(i||!l)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&zr(this,1),!r&&!(c&&!a)&&(u||a||d)&&(si(this,u===A?"onComplete":"onReverseComplete",!0),this._prom&&!(u<A&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,A){Sa||Zn.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||ku(this,l),c=this._ease(l/this._dur),x0(this,i,r,o,a,c,l,A)?this.resetTo(i,r,o,a,1):(KA(this,0),this.parent||Gd(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?pa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!dn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Fr&&Fr.vars.overwrite!==!0)._first||pa(this),this.parent&&o!==this.timeline.totalDuration()&&fo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,A=i?bi(i):a,l=this._ptLookup,c=this._pt,u,h,f,g,m,p,d;if((!r||r==="all")&&K_(a,A))return r==="all"&&(this._pt=0),pa(this);for(u=this._op=this._op||[],r!=="all"&&(tn(r)&&(m={},Un(r,function(y){return m[y]=1}),r=m),r=v0(a,r)),d=a.length;d--;)if(~A.indexOf(a[d])){h=l[d],r==="all"?(u[d]=r,g=h,f={}):(f=u[d]=u[d]||{},g=r);for(m in g)p=h&&h[m],p&&((!("kill"in p.d)||p.d.kill(m)===!0)&&YA(this,p,"_pt"),delete h[m]),f!=="all"&&(f[m]=1)}return this._initted&&!this._pt&&c&&pa(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return _a(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return _a(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return Ot.killTweensOf(i,r,o)},e})(ba);ai(Xt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Un("staggerTo,staggerFrom,staggerFromTo",function(s){Xt[s]=function(){var e=new Sn,t=Mu.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var zu=function(e,t,n){return e[t]=n},op=function(e,t,n){return e[t](n)},M0=function(e,t,n,i){return e[t](i.fp,n)},S0=function(e,t,n){return e.setAttribute(t,n)},$A=function(e,t){return zt(e[t])?op:XA(e[t])&&e.setAttribute?S0:zu},ap=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},b0=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Vu=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Gu=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},w0=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},T0=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?YA(this,t,"_pt"):t.dep||(n=1),t=i;return!n},E0=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Wu=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},On=(function(){function s(t,n,i,r,o,a,A,l,c){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||ap,this.d=A||this,this.set=l||zu,this.pr=c||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=E0,this.m=n,this.mt=r,this.tween=i},s})();Un(Du+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Iu[s]=1});oi.TweenMax=oi.TweenLite=Xt;oi.TimelineLite=oi.TimelineMax=Sn;Ot=new Sn({sortChildren:!1,defaults:va,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});$n.stringFilter=Uu;var _s=[],OA={},R0=[],Dd=0,C0=0,mu=function(e){return(OA[e]||R0).map(function(t){return t()})},wa=function(){var e=Date.now(),t=[];e-Dd>2&&(mu("matchMediaInit"),_s.forEach(function(n){var i=n.queries,r=n.conditions,o,a,A,l;for(a in i)o=Wi.matchMedia(i[a]).matches,o&&(A=1),o!==r[a]&&(r[a]=o,l=1);l&&(n.revert(),A&&t.push(n))}),mu("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Dd=e,mu("matchMedia"))},Ap=(function(){function s(t,n){this.selector=n&&Su(n),this.data=[],this._r=[],this.isReverted=!1,this.id=C0++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){zt(n)&&(r=i,i=n,n=zt);var o=this,a=function(){var l=Bt,c=o.selector,u;return l&&l!==o&&l.data.push(o),r&&(o.selector=Su(r)),Bt=o,u=i.apply(o,arguments),zt(u)&&o._r.push(u),Bt=l,o.selector=c,o.isReverted=!1,u};return o.last=a,n===zt?a(o,function(A){return o.add(null,A)}):n?o[n]=a:a},e.ignore=function(n){var i=Bt;Bt=null,n(this),Bt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Xt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),A=r.data.length,l;A--;)l=r.data[A],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(c){return a.splice(a.indexOf(c),1)}));for(a.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,u){return u.g-c.g||-1/0}).forEach(function(c){return c.t.revert(n)}),A=r.data.length;A--;)l=r.data[A],l instanceof Sn?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof Xt)&&l.revert&&l.revert(n);r._r.forEach(function(c){return c(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=_s.length;o--;)_s[o].id===this.id&&_s.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(wa):a.removeEventListener("change",wa)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),P0=(function(){function s(t){this.contexts=[],this.scope=t,Bt&&Bt.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){qi(n)||(n={matches:n});var o=new Ap(0,r||this.scope),a=o.conditions={},A,l,c;Bt&&!o.selector&&(o.selector=Bt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(l in n)l==="all"?c=1:(A=Wi.matchMedia(n[l]),A&&(_s.indexOf(o)<0&&_s.push(o),(a[l]=A.matches)&&(c=1),A.addListener?A.addListener(wa):A.addEventListener("change",wa),(o._mqs||(o._mqs=[])).push(A)));return c&&i(o,function(u){return o.add(null,u)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),WA={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return tp(i)})},timeline:function(e){return new Sn(e)},getTweensOf:function(e,t){return Ot.getTweensOf(e,t)},getProperty:function(e,t,n,i){tn(e)&&(e=bi(e)[0]);var r=kr(e||{}).get,o=n?Vd:zd;return n==="native"&&(n=""),e&&(t?o((Yn[t]&&Yn[t].get||r)(e,t,n,i)):function(a,A,l){return o((Yn[a]&&Yn[a].get||r)(e,a,A,l))})},quickSetter:function(e,t,n){if(e=bi(e),e.length>1){var i=e.map(function(c){return wn.quickSetter(c,t,n)}),r=i.length;return function(c){for(var u=r;u--;)i[u](c)}}e=e[0]||{};var o=Yn[t],a=kr(e),A=a.harness&&(a.harness.aliases||{})[t]||t,l=o?function(c){var u=new o;co._pt=0,u.init(e,n?c+n:c,co,0,[e]),u.render(1,u),co._pt&&Gu(1,co)}:a.set(e,A);return o?l:function(c){return l(e,A,n?c+n:c,a,1)}},quickTo:function(e,t,n){var i,r=wn.to(e,ai((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(A,l,c){return r.resetTo(t,A,l,c)};return o.tween=r,o},isTweening:function(e){return Ot.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=gs(e.ease,va.ease)),Ed(va,e||{})},config:function(e){return Ed($n,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Yn[a]&&!oi[a]&&ya(t+" effect requires "+a+" plugin.")}),hu[t]=function(a,A,l){return n(bi(a),ai(A||{},r),l)},o&&(Sn.prototype[t]=function(a,A,l){return this.add(hu[t](a,qi(A)?A:(l=A)&&{},this),l)})},registerEase:function(e,t){ut[e]=gs(t)},parseEase:function(e,t){return arguments.length?gs(e,t):ut},getById:function(e){return Ot.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Sn(e),i,r;for(n.smoothChildTiming=Kn(e.smoothChildTiming),Ot.remove(n),n._dp=0,n._time=n._tTime=Ot._time,i=Ot._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Xt&&i.vars.onComplete===i._targets[0]))&&Xi(n,i,i._start-i._delay),i=r;return Xi(Ot,n,0),n},context:function(e,t){return e?new Ap(e,t):Bt},matchMedia:function(e){return new P0(e)},matchMediaRefresh:function(){return _s.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||wa()},addEventListener:function(e,t){var n=OA[e]||(OA[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=OA[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:a0,wrapYoyo:A0,distribute:Kd,random:Jd,snap:$d,normalize:o0,getUnit:pn,clamp:n0,splitColor:np,toArray:bi,selector:Su,mapRange:Qd,pipe:r0,unitize:s0,interpolate:l0,shuffle:Zd},install:Od,effects:hu,ticker:Zn,updateRoot:Sn.updateRoot,plugins:Yn,globalTimeline:Ot,core:{PropTween:On,globals:Fd,Tween:Xt,Timeline:Sn,Animation:ba,getCache:kr,_removeLinkedListItem:YA,reverting:function(){return dn},context:function(e){return e&&Bt&&(Bt.data.push(e),e._ctx=Bt),Bt},suppressOverwrites:function(e){return Tu=e}}};Un("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return WA[s]=Xt[s]});Zn.add(Sn.updateRoot);co=WA.to({},{duration:0});var I0=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},D0=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=I0(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},gu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var A,l;if(tn(r)&&(A={},Un(r,function(c){return A[c]=1}),r=A),t){A={};for(l in r)A[l]=t(r[l]);r=A}D0(a,r)}}}},wn=WA.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,A;this.tween=n;for(o in t)A=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(A||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=A,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)dn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},gu("roundProps",bu),gu("modifiers"),gu("snap",$d))||WA;Xt.version=Sn.version=wn.version="3.15.1";Ud=1;Eu()&&po();var L0=ut.Power0,B0=ut.Power1,N0=ut.Power2,U0=ut.Power3,O0=ut.Power4,F0=ut.Linear,H0=ut.Quad,k0=ut.Cubic,z0=ut.Quart,V0=ut.Quint,G0=ut.Strong,W0=ut.Elastic,X0=ut.Back,q0=ut.SteppedEase,Y0=ut.Bounce,Z0=ut.Sine,K0=ut.Expo,$0=ut.Circ;var lp,Gr,_o,$u,ws,J0,cp,Ju,j0=function(){return typeof window<"u"},fr={},bs=180/Math.PI,xo=Math.PI/180,go=Math.atan2,up=1e8,ju=/([A-Z])/g,Q0=/(left|right|width|margin|padding|x)/i,ex=/[\s,\(]\S/,Yi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},qu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},tx=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},nx=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ix=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},rx=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},xp=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},vp=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},sx=function(e,t,n){return e.style[t]=n},ox=function(e,t,n){return e.style.setProperty(t,n)},ax=function(e,t,n){return e._gsap[t]=n},Ax=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},lx=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},cx=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},Ft="transform",Jn=Ft+"Origin",ux=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in fr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Yi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=hr(i,a)}):this.tfm[e]=o.x?o[e]:hr(i,e),e===Jn&&(this.tfm.zOrigin=o.zOrigin);else return Yi.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf(Ft)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Jn,t,"")),e=Ft}(r||t)&&this.props.push(e,t,r[e])},yp=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},hx=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(ju,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Ju(),(!r||!r.isStart)&&!n[Ft]&&(yp(n),i.zOrigin&&n[Jn]&&(n[Jn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Mp=function(e,t){var n={target:e,props:[],revert:hx,save:ux};return e._gsap||wn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Sp,Yu=function(e,t){var n=Gr.createElementNS?Gr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Gr.createElement(e);return n&&n.style?n:Gr.createElement(e)},Ai=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(ju,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,vo(t)||t,1)||""},hp="O,Moz,ms,Ms,Webkit".split(","),vo=function(e,t,n){var i=t||ws,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(hp[o]+e in r););return o<0?null:(o===3?"ms":o>=0?hp[o]:"")+e},Zu=function(){j0()&&window.document&&(lp=window,Gr=lp.document,_o=Gr.documentElement,ws=Yu("div")||{style:{}},J0=Yu("div"),Ft=vo(Ft),Jn=Ft+"Origin",ws.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Sp=!!vo("perspective"),Ju=wn.core.reverting,$u=1)},fp=function(e){var t=e.ownerSVGElement,n=Yu("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),_o.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),_o.removeChild(n),r},dp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},bp=function(e){var t,n;try{t=e.getBBox()}catch{t=fp(e),n=1}return t&&(t.width||t.height)||n||(t=fp(e)),t&&!t.width&&!t.x&&!t.y?{x:+dp(e,["x","cx","x1"])||0,y:+dp(e,["y","cy","y1"])||0,width:0,height:0}:t},wp=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&bp(e))},Xr=function(e,t){if(t){var n=e.style,i;t in fr&&t!==Jn&&(t=Ft),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(ju,"-$1").toLowerCase())):n.removeAttribute(t)}},Wr=function(e,t,n,i,r,o){var a=new On(e._pt,t,n,0,1,o?vp:xp);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},pp={deg:1,rad:1,turn:1},fx={grid:1,flex:1},qr=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=ws.style,A=Q0.test(t),l=e.tagName.toLowerCase()==="svg",c=(l?"client":"offset")+(A?"Width":"Height"),u=100,h=i==="px",f=i==="%",g,m,p,d;if(i===o||!r||pp[i]||pp[o])return r;if(o!=="px"&&!h&&(r=s(e,t,n,"px")),d=e.getCTM&&wp(e),(f||o==="%")&&(fr[t]||~t.indexOf("adius")))return g=d?e.getBBox()[A?"width":"height"]:e[c],Vt(f?r/g*u:r/100*g);if(a[A?"width":"height"]=u+(h?o:i),m=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!l?e:e.parentNode,d&&(m=(e.ownerSVGElement||{}).parentNode),(!m||m===Gr||!m.appendChild)&&(m=Gr.body),p=m._gsap,p&&f&&p.width&&A&&p.time===Zn.time&&!p.uncache)return Vt(r/p.width*u);if(f&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=u+i,g=e[c],y?e.style[t]=y:Xr(e,t)}else(f||o==="%")&&!fx[Ai(m,"display")]&&(a.position=Ai(e,"position")),m===e&&(a.position="static"),m.appendChild(ws),g=ws[c],m.removeChild(ws),a.position="absolute";return A&&f&&(p=kr(m),p.time=Zn.time,p.width=m[c]),Vt(h?g*r/u:g&&r?u/g*r:0)},hr=function(e,t,n,i){var r;return $u||Zu(),t in Yi&&t!=="transform"&&(t=Yi[t],~t.indexOf(",")&&(t=t.split(",")[0])),fr[t]&&t!=="transform"?(r=Ca(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:jA(Ai(e,Jn))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=JA[t]&&JA[t](e,t,n)||Ai(e,t)||Bu(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?qr(e,t,r,n)+n:r},dx=function(e,t,n,i){if(!n||n==="none"){var r=vo(t,e,1),o=r&&Ai(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=Ai(e,"borderTopColor"))}var a=new On(this._pt,e.style,t,0,1,Vu),A=0,l=0,c,u,h,f,g,m,p,d,y,v,_,b;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Ai(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(m=e.style[t],e.style[t]=i,i=Ai(e,t)||i,m?e.style[t]=m:Xr(e,t)),c=[n,i],Uu(c),n=c[0],i=c[1],h=n.match(xs)||[],b=i.match(xs)||[],b.length){for(;u=xs.exec(i);)p=u[0],y=i.substring(A,u.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),p!==(m=h[l++]||"")&&(f=parseFloat(m)||0,_=m.substr((f+"").length),p.charAt(1)==="="&&(p=vs(f,p)+_),d=parseFloat(p),v=p.substr((d+"").length),A=xs.lastIndex-v.length,v||(v=v||$n.units[t]||_,A===i.length&&(i+=v,a.e+=v)),_!==v&&(f=qr(e,t,m,v)||0),a._pt={_next:a._pt,p:y||l===1?y:",",s:f,c:d-f,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=A<i.length?i.substring(A,i.length):""}else a.r=t==="display"&&i==="none"?vp:xp;return Cu.test(i)&&(a.e=0),this._pt=a,a},mp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},px=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=mp[n]||n,t[1]=mp[i]||i,t.join(" ")},mx=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,A,l;if(r==="all"||r===!0)i.cssText="",A=1;else for(r=r.split(","),l=r.length;--l>-1;)a=r[l],fr[a]&&(A=1,a=a==="transformOrigin"?Jn:Ft),Xr(n,a);A&&(Xr(n,Ft),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ca(n,1),o.uncache=1,yp(i)))}},JA={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new On(e._pt,t,n,0,0,mx);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},Ra=[1,0,0,1,0,0],Tp={},Ep=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},gp=function(e){var t=Ai(e,Ft);return Ep(t)?Ra:t.substr(7).match(Ru).map(Vt)},Qu=function(e,t){var n=e._gsap||kr(e),i=e.style,r=gp(e),o,a,A,l;return n.svg&&e.getAttribute("transform")?(A=e.transform.baseVal.consolidate().matrix,r=[A.a,A.b,A.c,A.d,A.e,A.f],r.join(",")==="1,0,0,1,0,0"?Ra:r):(r===Ra&&!e.offsetParent&&e!==_o&&!n.svg&&(A=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(l=1,a=e.nextElementSibling,_o.appendChild(e)),r=gp(e),A?i.display=A:Xr(e,"display"),l&&(a?o.insertBefore(e,a):o?o.appendChild(e):_o.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Ku=function(e,t,n,i,r,o){var a=e._gsap,A=r||Qu(e,!0),l=a.xOrigin||0,c=a.yOrigin||0,u=a.xOffset||0,h=a.yOffset||0,f=A[0],g=A[1],m=A[2],p=A[3],d=A[4],y=A[5],v=t.split(" "),_=parseFloat(v[0])||0,b=parseFloat(v[1])||0,T,S,C,M;n?A!==Ra&&(S=f*p-g*m)&&(C=_*(p/S)+b*(-m/S)+(m*y-p*d)/S,M=_*(-g/S)+b*(f/S)-(f*y-g*d)/S,_=C,b=M):(T=bp(e),_=T.x+(~v[0].indexOf("%")?_/100*T.width:_),b=T.y+(~(v[1]||v[0]).indexOf("%")?b/100*T.height:b)),i||i!==!1&&a.smooth?(d=_-l,y=b-c,a.xOffset=u+(d*f+y*m)-d,a.yOffset=h+(d*g+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=_,a.yOrigin=b,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Jn]="0px 0px",o&&(Wr(o,a,"xOrigin",l,_),Wr(o,a,"yOrigin",c,b),Wr(o,a,"xOffset",u,a.xOffset),Wr(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",_+" "+b)},Ca=function(e,t){var n=e._gsap||new Ou(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",A=getComputedStyle(e),l=Ai(e,Jn)||"0",c,u,h,f,g,m,p,d,y,v,_,b,T,S,C,M,x,P,B,L,N,V,O,G,F,j,I,oe,Re,Ce,W,K;return c=u=h=m=p=d=y=v=_=0,f=g=1,n.svg=!!(e.getCTM&&wp(e)),A.translate&&((A.translate!=="none"||A.scale!=="none"||A.rotate!=="none")&&(i[Ft]=(A.translate!=="none"?"translate3d("+(A.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(A.rotate!=="none"?"rotate("+A.rotate+") ":"")+(A.scale!=="none"?"scale("+A.scale.split(" ").join(",")+") ":"")+(A[Ft]!=="none"?A[Ft]:"")),i.scale=i.rotate=i.translate="none"),S=Qu(e,n.svg),n.svg&&(n.uncache?(F=e.getBBox(),l=n.xOrigin-F.x+"px "+(n.yOrigin-F.y)+"px",G=""):G=!t&&e.getAttribute("data-svg-origin"),Ku(e,G||l,!!G||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,T=n.yOrigin||0,S!==Ra&&(P=S[0],B=S[1],L=S[2],N=S[3],c=V=S[4],u=O=S[5],S.length===6?(f=Math.sqrt(P*P+B*B),g=Math.sqrt(N*N+L*L),m=P||B?go(B,P)*bs:0,y=L||N?go(L,N)*bs+m:0,y&&(g*=Math.abs(Math.cos(y*xo))),n.svg&&(c-=b-(b*P+T*L),u-=T-(b*B+T*N))):(K=S[6],Ce=S[7],I=S[8],oe=S[9],Re=S[10],W=S[11],c=S[12],u=S[13],h=S[14],C=go(K,Re),p=C*bs,C&&(M=Math.cos(-C),x=Math.sin(-C),G=V*M+I*x,F=O*M+oe*x,j=K*M+Re*x,I=V*-x+I*M,oe=O*-x+oe*M,Re=K*-x+Re*M,W=Ce*-x+W*M,V=G,O=F,K=j),C=go(-L,Re),d=C*bs,C&&(M=Math.cos(-C),x=Math.sin(-C),G=P*M-I*x,F=B*M-oe*x,j=L*M-Re*x,W=N*x+W*M,P=G,B=F,L=j),C=go(B,P),m=C*bs,C&&(M=Math.cos(C),x=Math.sin(C),G=P*M+B*x,F=V*M+O*x,B=B*M-P*x,O=O*M-V*x,P=G,V=F),p&&Math.abs(p)+Math.abs(m)>359.9&&(p=m=0,d=180-d),f=Vt(Math.sqrt(P*P+B*B+L*L)),g=Vt(Math.sqrt(O*O+K*K)),C=go(V,O),y=Math.abs(C)>2e-4?C*bs:0,_=W?1/(W<0?-W:W):0),n.svg&&(G=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Ep(Ai(e,Ft)),G&&e.setAttribute("transform",G))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(f*=-1,y+=m<=0?180:-180,m+=m<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=c-((n.xPercent=c&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Vt(f),n.scaleY=Vt(g),n.rotation=Vt(m)+a,n.rotationX=Vt(p)+a,n.rotationY=Vt(d)+a,n.skewX=y+a,n.skewY=v+a,n.transformPerspective=_+o,(n.zOrigin=parseFloat(l.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Jn]=jA(l)),n.xOffset=n.yOffset=0,n.force3D=$n.force3D,n.renderTransform=n.svg?_x:Sp?Rp:gx,n.uncache=0,n},jA=function(e){return(e=e.split(" "))[0]+" "+e[1]},Xu=function(e,t,n){var i=pn(t);return Vt(parseFloat(t)+parseFloat(qr(e,"x",n+"px",i)))+i},gx=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Rp(e,t)},Ms="0deg",Ea="0px",Ss=") ",Rp=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,A=n.z,l=n.rotation,c=n.rotationY,u=n.rotationX,h=n.skewX,f=n.skewY,g=n.scaleX,m=n.scaleY,p=n.transformPerspective,d=n.force3D,y=n.target,v=n.zOrigin,_="",b=d==="auto"&&e&&e!==1||d===!0;if(v&&(u!==Ms||c!==Ms)){var T=parseFloat(c)*xo,S=Math.sin(T),C=Math.cos(T),M;T=parseFloat(u)*xo,M=Math.cos(T),o=Xu(y,o,S*M*-v),a=Xu(y,a,-Math.sin(T)*-v),A=Xu(y,A,C*M*-v+v)}p!==Ea&&(_+="perspective("+p+Ss),(i||r)&&(_+="translate("+i+"%, "+r+"%) "),(b||o!==Ea||a!==Ea||A!==Ea)&&(_+=A!==Ea||b?"translate3d("+o+", "+a+", "+A+") ":"translate("+o+", "+a+Ss),l!==Ms&&(_+="rotate("+l+Ss),c!==Ms&&(_+="rotateY("+c+Ss),u!==Ms&&(_+="rotateX("+u+Ss),(h!==Ms||f!==Ms)&&(_+="skew("+h+", "+f+Ss),(g!==1||m!==1)&&(_+="scale("+g+", "+m+Ss),y.style[Ft]=_||"translate(0, 0)"},_x=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,A=n.rotation,l=n.skewX,c=n.skewY,u=n.scaleX,h=n.scaleY,f=n.target,g=n.xOrigin,m=n.yOrigin,p=n.xOffset,d=n.yOffset,y=n.forceCSS,v=parseFloat(o),_=parseFloat(a),b,T,S,C,M;A=parseFloat(A),l=parseFloat(l),c=parseFloat(c),c&&(c=parseFloat(c),l+=c,A+=c),A||l?(A*=xo,l*=xo,b=Math.cos(A)*u,T=Math.sin(A)*u,S=Math.sin(A-l)*-h,C=Math.cos(A-l)*h,l&&(c*=xo,M=Math.tan(l-c),M=Math.sqrt(1+M*M),S*=M,C*=M,c&&(M=Math.tan(c),M=Math.sqrt(1+M*M),b*=M,T*=M)),b=Vt(b),T=Vt(T),S=Vt(S),C=Vt(C)):(b=u,C=h,T=S=0),(v&&!~(o+"").indexOf("px")||_&&!~(a+"").indexOf("px"))&&(v=qr(f,"x",o,"px"),_=qr(f,"y",a,"px")),(g||m||p||d)&&(v=Vt(v+g-(g*b+m*S)+p),_=Vt(_+m-(g*T+m*C)+d)),(i||r)&&(M=f.getBBox(),v=Vt(v+i/100*M.width),_=Vt(_+r/100*M.height)),M="matrix("+b+","+T+","+S+","+C+","+v+","+_+")",f.setAttribute("transform",M),y&&(f.style[Ft]=M)},xx=function(e,t,n,i,r){var o=360,a=tn(r),A=parseFloat(r)*(a&&~r.indexOf("rad")?bs:1),l=A-i,c=i+l+"deg",u,h;return a&&(u=r.split("_")[1],u==="short"&&(l%=o,l!==l%(o/2)&&(l+=l<0?o:-o)),u==="cw"&&l<0?l=(l+o*up)%o-~~(l/o)*o:u==="ccw"&&l>0&&(l=(l-o*up)%o-~~(l/o)*o)),e._pt=h=new On(e._pt,t,n,i,l,tx),h.e=c,h.u="deg",e._props.push(n),h},_p=function(e,t){for(var n in t)e[n]=t[n];return e},vx=function(e,t,n){var i=_p({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,A,l,c,u,h,f,g;i.svg?(l=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ft]=t,a=Ca(n,1),Xr(n,Ft),n.setAttribute("transform",l)):(l=getComputedStyle(n)[Ft],o[Ft]=t,a=Ca(n,1),o[Ft]=l);for(A in fr)l=i[A],c=a[A],l!==c&&r.indexOf(A)<0&&(f=pn(l),g=pn(c),u=f!==g?qr(n,A,l,g):parseFloat(l),h=parseFloat(c),e._pt=new On(e._pt,a,A,u,h-u,qu),e._pt.u=g||0,e._props.push(A));_p(a,i)};Un("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});JA[e>1?"border"+s:s]=function(a,A,l,c,u){var h,f;if(arguments.length<4)return h=o.map(function(g){return hr(a,g,l)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(c+"").split(" "),f={},o.forEach(function(g,m){return f[g]=h[m]=h[m]||h[(m-1)/2|0]}),a.init(A,f,u)}});var eh={name:"css",register:Zu,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,A=n.vars.startAt,l,c,u,h,f,g,m,p,d,y,v,_,b,T,S,C,M;$u||Zu(),this.styles=this.styles||Mp(e),C=this.styles.props,this.tween=n;for(m in t)if(m!=="autoRound"&&(c=t[m],!(Yn[m]&&Hu(m,t,n,i,e,r)))){if(f=typeof c,g=JA[m],f==="function"&&(c=c.call(n,i,e,r),f=typeof c),f==="string"&&~c.indexOf("random(")&&(c=mo(c)),g)g(this,e,m,c,n)&&(S=1);else if(m.substr(0,2)==="--")l=(getComputedStyle(e).getPropertyValue(m)+"").trim(),c+="",cr.lastIndex=0,cr.test(l)||(p=pn(l),d=pn(c),d?p!==d&&(l=qr(e,m,l,d)+d):p&&(c+=p)),this.add(a,"setProperty",l,c,i,r,0,0,m),o.push(m),C.push(m,0,a[m]);else if(f!=="undefined"){if(A&&m in A?(l=typeof A[m]=="function"?A[m].call(n,i,e,r):A[m],tn(l)&&~l.indexOf("random(")&&(l=mo(l)),pn(l+"")||l==="auto"||(l+=$n.units[m]||pn(hr(e,m))||""),(l+"").charAt(1)==="="&&(l=hr(e,m))):l=hr(e,m),h=parseFloat(l),y=f==="string"&&c.charAt(1)==="="&&c.substr(0,2),y&&(c=c.substr(2)),u=parseFloat(c),m in Yi&&(m==="autoAlpha"&&(h===1&&hr(e,"visibility")==="hidden"&&u&&(h=0),C.push("visibility",0,a.visibility),Wr(this,a,"visibility",h?"inherit":"hidden",u?"inherit":"hidden",!u)),m!=="scale"&&m!=="transform"&&(m=Yi[m],~m.indexOf(",")&&(m=m.split(",")[0]))),v=m in fr,v){if(this.styles.save(m),M=c,f==="string"&&c.substring(0,6)==="var(--"){if(c=Ai(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var x=e.style.perspective;e.style.perspective=c,c=Ai(e,"perspective"),x?e.style.perspective=x:Xr(e,"perspective")}u=parseFloat(c)}if(_||(b=e._gsap,b.renderTransform&&!t.parseTransform||Ca(e,t.parseTransform),T=t.smoothOrigin!==!1&&b.smooth,_=this._pt=new On(this._pt,a,Ft,0,1,b.renderTransform,b,0,-1),_.dep=1),m==="scale")this._pt=new On(this._pt,b,"scaleY",b.scaleY,(y?vs(b.scaleY,y+u):u)-b.scaleY||0,qu),this._pt.u=0,o.push("scaleY",m),m+="X";else if(m==="transformOrigin"){C.push(Jn,0,a[Jn]),c=px(c),b.svg?Ku(e,c,0,T,0,this):(d=parseFloat(c.split(" ")[2])||0,d!==b.zOrigin&&Wr(this,b,"zOrigin",b.zOrigin,d),Wr(this,a,m,jA(l),jA(c)));continue}else if(m==="svgOrigin"){Ku(e,c,1,T,0,this);continue}else if(m in Tp){xx(this,b,m,h,y?vs(h,y+c):c);continue}else if(m==="smoothOrigin"){Wr(this,b,"smooth",b.smooth,c);continue}else if(m==="force3D"){b[m]=c;continue}else if(m==="transform"){vx(this,c,e);continue}}else m in a||(m=vo(m)||m);if(v||(u||u===0)&&(h||h===0)&&!ex.test(c)&&m in a)p=(l+"").substr((h+"").length),u||(u=0),d=pn(c)||(m in $n.units?$n.units[m]:p),p!==d&&(h=qr(e,m,l,d)),this._pt=new On(this._pt,v?b:a,m,h,(y?vs(h,y+u):u)-h,!v&&(d==="px"||m==="zIndex")&&t.autoRound!==!1?rx:qu),this._pt.u=d||0,v&&M!==c?(this._pt.b=l,this._pt.e=M,this._pt.r=ix):p!==d&&d!=="%"&&(this._pt.b=l,this._pt.r=nx);else if(m in a)dx.call(this,e,m,l,y?y+c:c);else if(m in e)this.add(e,m,l||e[m],y?y+c:c,i,r);else if(m!=="parseTransform"){qA(m,c);continue}v||(m in a?C.push(m,0,a[m]):typeof e[m]=="function"?C.push(m,2,e[m]()):C.push(m,1,l||e[m])),o.push(m)}}S&&Wu(this)},render:function(e,t){if(t.tween._time||!Ju())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:hr,aliases:Yi,getSetter:function(e,t,n){var i=Yi[t];return i&&i.indexOf(",")<0&&(t=i),t in fr&&t!==Jn&&(e._gsap.x||hr(e,"x"))?n&&cp===n?t==="scale"?Ax:ax:(cp=n||{})&&(t==="scale"?lx:cx):e.style&&!XA(e.style[t])?sx:~t.indexOf("-")?ox:$A(e,t)},core:{_removeProperty:Xr,_getMatrix:Qu}};wn.utils.checkPrefix=vo;wn.core.getStyleSaver=Mp;(function(s,e,t,n){var i=Un(s+","+e+","+t,function(r){fr[r]=1});Un(e,function(r){$n.units[r]="deg",Tp[r]=1}),Yi[i[13]]=s+","+e,Un(n,function(r){var o=r.split(":");Yi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Un("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){$n.units[s]="px"});wn.registerPlugin(eh);var De=wn.registerPlugin(eh)||wn,Xw=De.core.Tween;function Cp(s,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function yx(s,e,t){return e&&Cp(s.prototype,e),t&&Cp(s,t),s}var mn,tl,Mx,jn,Yr,Zr,Mo,Ip,Ts,So,Dp,dr,Bi,Lp,Bp=function(){return mn||typeof window<"u"&&(mn=window.gsap)&&mn.registerPlugin&&mn},Np=1,yo=[],tt=[],Ni=[],Ia=Date.now,th=function(e,t){return t},Sx=function(){var e=So.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,tt),i.push.apply(i,Ni),tt=n,Ni=i,th=function(o,a){return t[o](a)}},mr=function(e,t){return~Ni.indexOf(e)&&Ni[Ni.indexOf(e)+1][t]},Da=function(e){return!!~Dp.indexOf(e)},Hn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:i!==!1,capture:!!r})},Fn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},QA="scrollLeft",el="scrollTop",nh=function(){return dr&&dr.isPressed||tt.cache++},nl=function(e,t){var n=function i(r){if(r||r===0){Np&&jn.history.scrollRestoration!=="manual"&&(jn.history.scrollRestoration="manual");var o=dr&&dr.isPressed;r=i.v=Math.round(r)||(dr&&dr.iOS?1:0),e(r),i.cacheID=tt.cache,o&&th("ss",r)}else(t||tt.cache!==i.cacheID||th("ref"))&&(i.cacheID=tt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Tn={s:QA,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:nl(function(s){return arguments.length?jn.scrollTo(s,Zt.sc()):jn.pageXOffset||Yr[QA]||Zr[QA]||Mo[QA]||0})},Zt={s:el,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Tn,sc:nl(function(s){return arguments.length?jn.scrollTo(Tn.sc(),s):jn.pageYOffset||Yr[el]||Zr[el]||Mo[el]||0})},kn=function(e,t){return(t&&t._ctx&&t._ctx.selector||mn.utils.toArray)(e)[0]||(typeof e=="string"&&mn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},bx=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},pr=function(e,t){var n=t.s,i=t.sc;Da(e)&&(e=Yr.scrollingElement||Zr);var r=tt.indexOf(e),o=i===Zt.sc?1:2;!~r&&(r=tt.push(e)-1),tt[r+o]||Hn(e,"scroll",nh);var a=tt[r+o],A=a||(tt[r+o]=nl(mr(e,n),!0)||(Da(e)?i:nl(function(l){return arguments.length?e[n]=l:e[n]})));return A.target=e,a||(A.smooth=mn.getProperty(e,"scrollBehavior")==="smooth"),A},il=function(e,t,n){var i=e,r=e,o=Ia(),a=o,A=t||50,l=Math.max(500,A*3),c=function(g,m){var p=Ia();m||p-o>A?(r=i,i=g,a=o,o=p):n?i+=g:i=r+(g-r)/(p-a)*(o-a)},u=function(){r=i=n?0:i,a=o=0},h=function(g){var m=a,p=r,d=Ia();return(g||g===0)&&g!==i&&c(g),o===a||d-a>l?0:(i+(n?p:-p))/((n?d:o)-m)*1e3};return{update:c,reset:u,getVelocity:h}},Pa=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Pp=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Up=function(){So=mn.core.globals().ScrollTrigger,So&&So.core&&Sx()},Op=function(e){return mn=e||Bp(),!tl&&mn&&typeof document<"u"&&document.body&&(jn=window,Yr=document,Zr=Yr.documentElement,Mo=Yr.body,Dp=[jn,Yr,Zr,Mo],Mx=mn.utils.clamp,Lp=mn.core.context||function(){},Ts="onpointerenter"in Mo?"pointer":"mouse",Ip=Gt.isTouch=jn.matchMedia&&jn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in jn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Bi=Gt.eventTypes=("ontouchstart"in Zr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Zr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Np=0},500),tl=1),So||Up(),tl};Tn.op=Zt;tt.cache=0;var Gt=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(n){tl||Op(mn)||console.warn("Please gsap.registerPlugin(Observer)"),So||Up();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,A=n.lineHeight,l=n.debounce,c=n.preventDefault,u=n.onStop,h=n.onStopDelay,f=n.ignore,g=n.wheelSpeed,m=n.event,p=n.onDragStart,d=n.onDragEnd,y=n.onDrag,v=n.onPress,_=n.onRelease,b=n.onRight,T=n.onLeft,S=n.onUp,C=n.onDown,M=n.onChangeX,x=n.onChangeY,P=n.onChange,B=n.onToggleX,L=n.onToggleY,N=n.onHover,V=n.onHoverEnd,O=n.onMove,G=n.ignoreCheck,F=n.isNormalizer,j=n.onGestureStart,I=n.onGestureEnd,oe=n.onWheel,Re=n.onEnable,Ce=n.onDisable,W=n.onClick,K=n.scrollSpeed,ie=n.capture,ne=n.allowClicks,ge=n.lockAxis,Le=n.onLockAxis;this.target=a=kn(a)||Zr,this.vars=n,f&&(f=mn.utils.toArray(f)),i=i||1e-9,r=r||0,g=g||1,K=K||1,o=o||"wheel,touch,pointer",l=l!==!1,A||(A=parseFloat(jn.getComputedStyle(Mo).lineHeight)||22);var Te,Be,qe,he,D,vt,ke,X=this,Se=0,de=0,ae=n.passive||!c&&n.passive!==!1,R=pr(a,Tn),w=pr(a,Zt),q=R(),ee=w(),Q=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Bi[0]==="pointerdown",J=Da(a),ce=a.ownerDocument||Yr,Ae=[0,0,0],pe=[0,0,0],Ze=0,se=function(){return Ze=Ia()},le=function(Pe,et){return(X.event=Pe)&&f&&bx(Pe.target,f)||et&&Q&&Pe.pointerType!=="touch"||G&&G(Pe,et)},Fe=function(){X._vx.reset(),X._vy.reset(),Be.pause(),u&&u(X)},Oe=function(){var Pe=X.deltaX=Pp(Ae),et=X.deltaY=Pp(pe),_e=Math.abs(Pe)>=i,Ye=Math.abs(et)>=i;P&&(_e||Ye)&&P(X,Pe,et,Ae,pe),_e&&(b&&X.deltaX>0&&b(X),T&&X.deltaX<0&&T(X),M&&M(X),B&&X.deltaX<0!=Se<0&&B(X),Se=X.deltaX,Ae[0]=Ae[1]=Ae[2]=0),Ye&&(C&&X.deltaY>0&&C(X),S&&X.deltaY<0&&S(X),x&&x(X),L&&X.deltaY<0!=de<0&&L(X),de=X.deltaY,pe[0]=pe[1]=pe[2]=0),(he||qe)&&(O&&O(X),qe&&(p&&qe===1&&p(X),y&&y(X),qe=0),he=!1),vt&&!(vt=!1)&&Le&&Le(X),D&&(oe(X),D=!1),Te=0},Me=function(Pe,et,_e){Ae[_e]+=Pe,pe[_e]+=et,X._vx.update(Pe),X._vy.update(et),l?Te||(Te=requestAnimationFrame(Oe)):Oe()},Qe=function(Pe,et){ge&&!ke&&(X.axis=ke=Math.abs(Pe)>Math.abs(et)?"x":"y",vt=!0),ke!=="y"&&(Ae[2]+=Pe,X._vx.update(Pe,!0)),ke!=="x"&&(pe[2]+=et,X._vy.update(et,!0)),l?Te||(Te=requestAnimationFrame(Oe)):Oe()},Ve=function(Pe){if(!le(Pe,1)){Pe=Pa(Pe,c);var et=Pe.clientX,_e=Pe.clientY,Ye=et-X.x,Ie=_e-X.y,Xe=X.isDragging;X.x=et,X.y=_e,(Xe||(Ye||Ie)&&(Math.abs(X.startX-et)>=r||Math.abs(X.startY-_e)>=r))&&(qe||(qe=Xe?2:1),Xe||(X.isDragging=!0),Qe(Ye,Ie))}},ht=X.onPress=function(ye){le(ye,1)||ye&&ye.button||(X.axis=ke=null,Be.pause(),X.isPressed=!0,ye=Pa(ye),Se=de=0,X.startX=X.x=ye.clientX,X.startY=X.y=ye.clientY,X._vx.reset(),X._vy.reset(),Hn(F?a:ce,Bi[1],Ve,ae,!0),X.deltaX=X.deltaY=0,v&&v(X))},U=X.onRelease=function(ye){if(!le(ye,1)){Fn(F?a:ce,Bi[1],Ve,!0);var Pe=!isNaN(X.y-X.startY),et=X.isDragging,_e=et&&(Math.abs(X.x-X.startX)>3||Math.abs(X.y-X.startY)>3),Ye=Pa(ye);!_e&&Pe&&(X._vx.reset(),X._vy.reset(),c&&ne&&mn.delayedCall(.08,function(){if(Ia()-Ze>300&&!ye.defaultPrevented){if(ye.target.click)ye.target.click();else if(ce.createEvent){var Ie=ce.createEvent("MouseEvents");Ie.initMouseEvent("click",!0,!0,jn,1,Ye.screenX,Ye.screenY,Ye.clientX,Ye.clientY,!1,!1,!1,!1,0,null),ye.target.dispatchEvent(Ie)}}})),X.isDragging=X.isGesturing=X.isPressed=!1,u&&et&&!F&&Be.restart(!0),qe&&Oe(),d&&et&&d(X),_&&_(X,_e)}},fe=function(Pe){return Pe.touches&&Pe.touches.length>1&&(X.isGesturing=!0)&&j(Pe,X.isDragging)},$=function(){return(X.isGesturing=!1)||I(X)},te=function(Pe){if(!le(Pe)){var et=R(),_e=w();Me((et-q)*K,(_e-ee)*K,1),q=et,ee=_e,u&&Be.restart(!0)}},ue=function(Pe){if(!le(Pe)){Pe=Pa(Pe,c),oe&&(D=!0);var et=(Pe.deltaMode===1?A:Pe.deltaMode===2?jn.innerHeight:1)*g;Me(Pe.deltaX*et,Pe.deltaY*et,0),u&&!F&&Be.restart(!0)}},me=function(Pe){if(!le(Pe)){var et=Pe.clientX,_e=Pe.clientY,Ye=et-X.x,Ie=_e-X.y;X.x=et,X.y=_e,he=!0,u&&Be.restart(!0),(Ye||Ie)&&Qe(Ye,Ie)}},Ge=function(Pe){X.event=Pe,N(X)},ft=function(Pe){X.event=Pe,V(X)},Ht=function(Pe){return le(Pe)||Pa(Pe,c)&&W(X)};Be=X._dc=mn.delayedCall(h||.25,Fe).pause(),X.deltaX=X.deltaY=0,X._vx=il(0,50,!0),X._vy=il(0,50,!0),X.scrollX=R,X.scrollY=w,X.isDragging=X.isGesturing=X.isPressed=!1,Lp(this),X.enable=function(ye){return X.isEnabled||(Hn(J?ce:a,"scroll",nh),o.indexOf("scroll")>=0&&Hn(J?ce:a,"scroll",te,ae,ie),o.indexOf("wheel")>=0&&Hn(a,"wheel",ue,ae,ie),(o.indexOf("touch")>=0&&Ip||o.indexOf("pointer")>=0)&&(Hn(a,Bi[0],ht,ae,ie),Hn(ce,Bi[2],U),Hn(ce,Bi[3],U),ne&&Hn(a,"click",se,!0,!0),W&&Hn(a,"click",Ht),j&&Hn(ce,"gesturestart",fe),I&&Hn(ce,"gestureend",$),N&&Hn(a,Ts+"enter",Ge),V&&Hn(a,Ts+"leave",ft),O&&Hn(a,Ts+"move",me)),X.isEnabled=!0,X.isDragging=X.isGesturing=X.isPressed=he=qe=!1,X._vx.reset(),X._vy.reset(),q=R(),ee=w(),ye&&ye.type&&ht(ye),Re&&Re(X)),X},X.disable=function(){X.isEnabled&&(yo.filter(function(ye){return ye!==X&&Da(ye.target)}).length||Fn(J?ce:a,"scroll",nh),X.isPressed&&(X._vx.reset(),X._vy.reset(),Fn(F?a:ce,Bi[1],Ve,!0)),Fn(J?ce:a,"scroll",te,ie),Fn(a,"wheel",ue,ie),Fn(a,Bi[0],ht,ie),Fn(ce,Bi[2],U),Fn(ce,Bi[3],U),Fn(a,"click",se,!0),Fn(a,"click",Ht),Fn(ce,"gesturestart",fe),Fn(ce,"gestureend",$),Fn(a,Ts+"enter",Ge),Fn(a,Ts+"leave",ft),Fn(a,Ts+"move",me),X.isEnabled=X.isPressed=X.isDragging=!1,Ce&&Ce(X))},X.kill=X.revert=function(){X.disable();var ye=yo.indexOf(X);ye>=0&&yo.splice(ye,1),dr===X&&(dr=0)},yo.push(X),F&&Da(a)&&(dr=X),X.enable(m)},yx(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Gt.version="3.15.1";Gt.create=function(s){return new Gt(s)};Gt.register=Op;Gt.getAll=function(){return yo.slice()};Gt.getById=function(s){return yo.filter(function(e){return e.vars.id===s})[0]};Bp()&&mn.registerPlugin(Gt);var Ee,Eo,rt,yt,ui,xt,mh,xl,Xa,Ha,Ba,rl,En,Ml,lh,Vn,Fp,Hp,Ro,tm,ih,nm,zn,ch,im,rm,Kr,uh,gh,Co,_h,$r,hh,rh,sl=1,Rn=Date.now,sh=Rn(),Ei=0,Na=0,kp=function(e,t,n){var i=ci(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},zp=function(e,t){return t&&(!ci(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},wx=function s(){return Na&&requestAnimationFrame(s)},Vp=function(){return Ml=1},Gp=function(){return Ml=0},Zi=function(e){return e},Ua=function(e){return Math.round(e*1e5)/1e5||0},sm=function(){return typeof window<"u"},om=function(){return Ee||sm()&&(Ee=window.gsap)&&Ee.registerPlugin&&Ee},Ds=function(e){return!!~mh.indexOf(e)},am=function(e){return(e==="Height"?_h:rt["inner"+e])||ui["client"+e]||xt["client"+e]},Am=function(e){return mr(e,"getBoundingClientRect")||(Ds(e)?function(){return _l.width=rt.innerWidth,_l.height=_h,_l}:function(){return gr(e)})},Tx=function(e,t,n){var i=n.d,r=n.d2,o=n.a;return(o=mr(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?am(r):e["client"+r])||0}},Ex=function(e,t){return!t||~Ni.indexOf(e)?Am(e):function(){return _l}},Ki=function(e,t){var n=t.s,i=t.d2,r=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=mr(e,n))?o()-Am(e)()[r]:Ds(e)?(ui[n]||xt[n])-am(i):e[n]-e["offset"+i])},ol=function(e,t){for(var n=0;n<Ro.length;n+=3)(!t||~t.indexOf(Ro[n+1]))&&e(Ro[n],Ro[n+1],Ro[n+2])},ci=function(e){return typeof e=="string"},Cn=function(e){return typeof e=="function"},Oa=function(e){return typeof e=="number"},Es=function(e){return typeof e=="object"},La=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},bo=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},wo=Math.abs,lm="left",cm="top",xh="right",vh="bottom",Cs="width",Ps="height",ka="Right",za="Left",Va="Top",Ga="Bottom",Kt="padding",wi="margin",Io="Width",yh="Height",nn="px",Ti=function(e){return rt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Rx=function(e){var t=Ti(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Wp=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},gr=function(e,t){var n=t&&Ti(e)[lh]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ee.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},vl=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},um=function(e){var t=[],n=e.labels,i=e.duration(),r;for(r in n)t.push(n[r]/i);return t},Cx=function(e){return function(t){return Ee.utils.snap(um(e),t)}},Mh=function(e){var t=Ee.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return t(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=t(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:t(r<0?i-e:i+e)}},Px=function(e){return function(t,n){return Mh(um(e))(t,n.direction)}},al=function(e,t,n,i){return n.split(",").forEach(function(r){return e(t,r,i)})},An=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:!i,capture:!!r})},an=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Al=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Xp={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ll={toggleActions:"play",anticipatePin:0},yl={top:0,left:0,center:.5,bottom:1,right:1},dl=function(e,t){if(ci(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in yl?yl[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},cl=function(e,t,n,i,r,o,a,A){var l=r.startColor,c=r.endColor,u=r.fontSize,h=r.indent,f=r.fontWeight,g=yt.createElement("div"),m=Ds(n)||mr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,d=m?xt:n.tagName==="IFRAME"?n.contentDocument.body:n,y=e.indexOf("start")!==-1,v=y?l:c,_="border-color:"+v+";font-size:"+u+";color:"+v+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return _+="position:"+((p||A)&&m?"fixed;":"absolute;"),(p||A||!m)&&(_+=(i===Zt?xh:vh)+":"+(o+parseFloat(h))+"px;"),a&&(_+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=y,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=_,g.innerText=t||t===0?e+"-"+t:e,d.children[0]?d.insertBefore(g,d.children[0]):d.appendChild(g),g._offset=g["offset"+i.op.d2],pl(g,0,i,y),g},pl=function(e,t,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Io]=1,r["border"+a+Io]=0,r[n.p]=t+"px",Ee.set(e,r)},it=[],fh={},qa,qp=function(){return Rn()-Ei>34&&(qa||(qa=requestAnimationFrame(_r)))},To=function(){(!zn||!zn.isPressed||zn.startX>xt.clientWidth)&&(tt.cache++,zn?qa||(qa=requestAnimationFrame(_r)):_r(),Ei||Bs("scrollStart"),Ei=Rn())},oh=function(){rm=rt.innerWidth,im=rt.innerHeight},Fa=function(e){tt.cache++,(e===!0||!En&&!nm&&!yt.fullscreenElement&&!yt.webkitFullscreenElement&&(!ch||rm!==rt.innerWidth||Math.abs(rt.innerHeight-im)>rt.innerHeight*.25))&&xl.restart(!0)},Ls={},Ix=[],hm=function s(){return an(Ke,"scrollEnd",s)||Rs(!0)},Bs=function(e){return Ls[e]&&Ls[e].map(function(t){return t()})||Ix},li=[],fm=function(e){for(var t=0;t<li.length;t+=5)(!e||li[t+4]&&li[t+4].query===e)&&(li[t].style.cssText=li[t+1],li[t].getBBox&&li[t].setAttribute("transform",li[t+2]||""),li[t+3].uncache=1)},dm=function(){tt.cache++,tt.forEach(function(e){return Cn(e)&&(e.rec=e())})},Sh=function(e,t){var n;for(Vn=0;Vn<it.length;Vn++)n=it[Vn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));$r=!0,t&&fm(t),t||Bs("revert")},pm=function(e,t){tt.cache++,(t||!Gn)&&tt.forEach(function(n){return Cn(n)&&n.cacheID++&&(n.rec=0)}),ci(e)&&(gh=e,rt.history.scrollRestoration!==e&&(rt.history.scrollRestoration=e))},Gn,Is=0,Yp,Dx=function(){if(Yp!==Is){var e=Yp=Is;requestAnimationFrame(function(){return e===Is&&Rs(!0)})}},mm=function(){xt.appendChild(Co),_h=!zn&&Co.offsetHeight||rt.innerHeight,xt.removeChild(Co)},Zp=function(e){return Xa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Rs=function(e,t){if(ui=yt.documentElement,xt=yt.body,mh=[rt,yt,ui,xt],Ei&&!e&&!$r){An(Ke,"scrollEnd",hm);return}mm(),Gn=Ke.isRefreshing=!0,$r||dm();var n=Bs("refreshInit");tm&&Ke.sort(),t||Sh(),tt.forEach(function(i){Cn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),it.slice(0).forEach(function(i){return i.refresh()}),$r=!1,it.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),hh=1,Zp(!0),it.forEach(function(i){var r=Ki(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),Zp(!1),hh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),tt.forEach(function(i){Cn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),pm(gh,1),xl.pause(),Is++,Gn=2,_r(2),it.forEach(function(i){return Cn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Gn=Ke.isRefreshing=!1,Bs("refresh")},dh=0,ml=1,Wa,_r=function(e){if(e===2||!Gn&&!$r){Ke.isUpdating=!0,Wa&&Wa.update(0);var t=it.length,n=Rn(),i=n-sh>=50,r=t&&it[0].scroll();if(ml=dh>r?-1:1,Gn||(dh=r),i&&(Ei&&!Ml&&n-Ei>200&&(Ei=0,Bs("scrollEnd")),Ba=sh,sh=n),ml<0){for(Vn=t;Vn-- >0;)it[Vn]&&it[Vn].update(0,i);ml=1}else for(Vn=0;Vn<t;Vn++)it[Vn]&&it[Vn].update(0,i);Ke.isUpdating=!1}qa=0},ph=[lm,cm,vh,xh,wi+Ga,wi+ka,wi+Va,wi+za,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],gl=ph.concat([Cs,Ps,"boxSizing","max"+Io,"max"+yh,"position",wi,Kt,Kt+Va,Kt+ka,Kt+Ga,Kt+za]),Lx=function(e,t,n){Po(n);var i=e._gsap;if(i.spacerIsNative)Po(i.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},ah=function(e,t,n,i){if(!e._gsap.swappedIn){for(var r=ph.length,o=t.style,a=e.style,A;r--;)A=ph[r],o[A]=n[A];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[vh]=a[xh]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Cs]=vl(e,Tn)+nn,o[Ps]=vl(e,Zt)+nn,o[Kt]=a[wi]=a[cm]=a[lm]="0",Po(i),a[Cs]=a["max"+Io]=n[Cs],a[Ps]=a["max"+yh]=n[Ps],a[Kt]=n[Kt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Bx=/([A-Z])/g,Po=function(e){if(e){var t=e.t.style,n=e.length,i=0,r,o;for((e.t._gsap||Ee.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],r=e[i],o?t[r]=o:t[r]&&t.removeProperty(r.replace(Bx,"-$1").toLowerCase())}},ul=function(e){for(var t=gl.length,n=e.style,i=[],r=0;r<t;r++)i.push(gl[r],n[gl[r]]);return i.t=e,i},Nx=function(e,t,n){for(var i=[],r=e.length,o=n?8:0,a;o<r;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},_l={left:0,top:0},Kp=function(e,t,n,i,r,o,a,A,l,c,u,h,f,g){Cn(e)&&(e=e(A)),ci(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?dl("0"+e.substr(3),n):0));var m=f?f.time():0,p,d,y;if(f&&f.seek(0),isNaN(e)||(e=+e),Oa(e))f&&(e=Ee.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,e)),a&&pl(a,n,i,!0);else{Cn(t)&&(t=t(A));var v=(e||"0").split(" "),_,b,T,S;y=kn(t,A)||xt,_=gr(y)||{},(!_||!_.left&&!_.top)&&Ti(y).display==="none"&&(S=y.style.display,y.style.display="block",_=gr(y),S?y.style.display=S:y.style.removeProperty("display")),b=dl(v[0],_[i.d]),T=dl(v[1]||"0",n),e=_[i.p]-l[i.p]-c+b+r-T,a&&pl(a,T,i,n-T<20||a._isStart&&T>20),n-=n-T}if(g&&(A[g]=e||-.001,e<0&&(e=0)),o){var C=e+n,M=o._isStart;p="scroll"+i.d2,pl(o,C,i,M&&C>20||!M&&(u?Math.max(xt[p],ui[p]):o.parentNode[p])<=C+1),u&&(l=gr(a),u&&(o.style[i.op.p]=l[i.op.p]-i.op.m-o._offset+nn))}return f&&y&&(p=gr(y),f.seek(h),d=gr(y),f._caScrollDist=p[i.p]-d[i.p],e=e/f._caScrollDist*h),f&&f.seek(m),f?e:Math.round(e)},Ux=/(webkit|moz|length|cssText|inset)/i,$p=function(e,t,n,i){if(e.parentNode!==t){var r=e.style,o,a;if(t===xt){e._stOrig=r.cssText,a=Ti(e);for(o in a)!+o&&!Ux.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=e._stOrig;Ee.core.getCache(e).uncache=1,t.appendChild(e)}},gm=function(e,t,n){var i=t,r=i;return function(o){var a=Math.round(e());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},hl=function(e,t,n){var i={};i[t.p]="+="+n,Ee.set(e,i)},Jp=function(e,t){var n=pr(e,t),i="_scroll"+t.p2,r=function o(a,A,l,c,u){var h=o.tween,f=A.onComplete,g={};l=l||n();var m=gm(n,l,function(){h.kill(),o.tween=0});return u=c&&u||0,c=c||a-l,h&&h.kill(),A[i]=a,A.inherit=!1,A.modifiers=g,g[i]=function(){return m(l+c*h.ratio+u*h.ratio*h.ratio)},A.onUpdate=function(){tt.cache++,o.tween&&_r()},A.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=Ee.to(e,A),h};return e[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},An(e,"wheel",n.wheelHandler),Ke.isTouch&&An(e,"touchmove",n.wheelHandler),r},Ke=(function(){function s(t,n){Eo||s.register(Ee)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),uh(this),this.init(t,n)}var e=s.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Na){this.update=this.refresh=this.kill=Zi;return}n=Wp(ci(n)||Oa(n)||n.nodeType?{trigger:n}:n,ll);var r=n,o=r.onUpdate,a=r.toggleClass,A=r.id,l=r.onToggle,c=r.onRefresh,u=r.scrub,h=r.trigger,f=r.pin,g=r.pinSpacing,m=r.invalidateOnRefresh,p=r.anticipatePin,d=r.onScrubComplete,y=r.onSnapComplete,v=r.once,_=r.snap,b=r.pinReparent,T=r.pinSpacer,S=r.containerAnimation,C=r.fastScrollEnd,M=r.preventOverlaps,x=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Tn:Zt,P=!u&&u!==0,B=kn(n.scroller||rt),L=Ee.core.getCache(B),N=Ds(B),V=("pinType"in n?n.pinType:mr(B,"pinType")||N&&"fixed")==="fixed",O=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],G=P&&n.toggleActions.split(" "),F="markers"in n?n.markers:ll.markers,j=N?0:parseFloat(Ti(B)["border"+x.p2+Io])||0,I=this,oe=n.onRefreshInit&&function(){return n.onRefreshInit(I)},Re=Tx(B,N,x),Ce=Ex(B,N),W=0,K=0,ie=0,ne=pr(B,x),ge,Le,Te,Be,qe,he,D,vt,ke,X,Se,de,ae,R,w,q,ee,Q,J,ce,Ae,pe,Ze,se,le,Fe,Oe,Me,Qe,Ve,ht,U,fe,$,te,ue,me,Ge,ft;if(I._startClamp=I._endClamp=!1,I._dir=x,p*=45,I.scroller=B,I.scroll=S?S.time.bind(S):ne,Be=ne(),$r&&ne.rec==null&&(ne.rec=Be),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(tm=1,n.refreshPriority===-9999&&(Wa=I)),L.tweenScroll=L.tweenScroll||{top:Jp(B,Zt),left:Jp(B,Tn)},I.tweenTo=ge=L.tweenScroll[x.p],I.scrubDuration=function(_e){fe=Oa(_e)&&_e,fe?U?U.duration(_e):U=Ee.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:fe,paused:!0,onComplete:function(){return d&&d(I)}}):(U&&U.progress(1).kill(),U=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(u),Ve=0,A||(A=i.vars.id)),_&&((!Es(_)||_.push)&&(_={snapTo:_}),"scrollBehavior"in xt.style&&Ee.set(N?[xt,ui]:B,{scrollBehavior:"auto"}),tt.forEach(function(_e){return Cn(_e)&&_e.target===(N?yt.scrollingElement||ui:B)&&(_e.smooth=!1)}),Te=Cn(_.snapTo)?_.snapTo:_.snapTo==="labels"?Cx(i):_.snapTo==="labelsDirectional"?Px(i):_.directional!==!1?function(_e,Ye){return Mh(_.snapTo)(_e,Rn()-K<500?0:Ye.direction)}:Ee.utils.snap(_.snapTo),$=_.duration||{min:.1,max:2},$=Es($)?Ha($.min,$.max):Ha($,$),te=Ee.delayedCall(_.delay||fe/2||.1,function(){var _e=ne(),Ye=Rn()-K<500,Ie=ge.tween;if((Ye||Math.abs(I.getVelocity())<10)&&!Ie&&!Ml&&W!==_e){var Xe=(_e-he)/R,Wt=i&&!P?i.totalProgress():Xe,st=Ye?0:(Wt-ht)/(Rn()-Ba)*1e3||0,It=Ee.utils.clamp(-Xe,1-Xe,wo(st/2)*st/.185),jt=Xe+(_.inertia===!1?0:It),Tt,Et,mt=_,ii=mt.onStart,Dt=mt.onInterrupt,Bn=mt.onComplete;if(Tt=Te(jt,I),Oa(Tt)||(Tt=jt),Et=Math.max(0,Math.round(he+Tt*R)),_e<=D&&_e>=he&&Et!==_e){if(Ie&&!Ie._initted&&Ie.data<=wo(Et-_e))return;_.inertia===!1&&(It=Tt-Xe),ge(Et,{duration:$(wo(Math.max(wo(jt-Wt),wo(Tt-Wt))*.185/st/.05||0)),ease:_.ease||"power3",data:wo(Et-_e),onInterrupt:function(){return te.restart(!0)&&Dt&&bo(I,Dt)},onComplete:function(){I.update(),W=ne(),i&&!P&&(U?U.resetTo("totalProgress",Tt,i._tTime/i._tDur):i.progress(Tt)),Ve=ht=i&&!P?i.totalProgress():I.progress,y&&y(I),Bn&&bo(I,Bn)}},_e,It*R,Et-_e-It*R),ii&&bo(I,ii,ge.tween)}}else I.isActive&&W!==_e&&te.restart(!0)}).pause()),A&&(fh[A]=I),h=I.trigger=kn(h||f!==!0&&f),ft=h&&h._gsap&&h._gsap.stRevert,ft&&(ft=ft(I)),f=f===!0?h:kn(f),ci(a)&&(a={targets:h,className:a}),f&&(g===!1||g===wi||(g=!g&&f.parentNode&&f.parentNode.style&&Ti(f.parentNode).display==="flex"?!1:Kt),I.pin=f,Le=Ee.core.getCache(f),Le.spacer?w=Le.pinState:(T&&(T=kn(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),Le.spacerIsNative=!!T,T&&(Le.spacerState=ul(T))),Le.spacer=Q=T||yt.createElement("div"),Q.classList.add("pin-spacer"),A&&Q.classList.add("pin-spacer-"+A),Le.pinState=w=ul(f)),n.force3D!==!1&&Ee.set(f,{force3D:!0}),I.spacer=Q=Le.spacer,Qe=Ti(f),se=Qe[g+x.os2],ce=Ee.getProperty(f),Ae=Ee.quickSetter(f,x.a,nn),ah(f,Q,Qe),ee=ul(f)),F){de=Es(F)?Wp(F,Xp):Xp,X=cl("scroller-start",A,B,x,de,0),Se=cl("scroller-end",A,B,x,de,0,X),J=X["offset"+x.op.d2];var Ht=kn(mr(B,"content")||B);vt=this.markerStart=cl("start",A,Ht,x,de,J,0,S),ke=this.markerEnd=cl("end",A,Ht,x,de,J,0,S),S&&(Ge=Ee.quickSetter([vt,ke],x.a,nn)),!V&&!(Ni.length&&mr(B,"fixedMarkers")===!0)&&(Rx(N?xt:B),Ee.set([X,Se],{force3D:!0}),Fe=Ee.quickSetter(X,x.a,nn),Me=Ee.quickSetter(Se,x.a,nn))}if(S){var ye=S.vars.onUpdate,Pe=S.vars.onUpdateParams;S.eventCallback("onUpdate",function(){I.update(0,0,1),ye&&ye.apply(S,Pe||[])})}if(I.previous=function(){return it[it.indexOf(I)-1]},I.next=function(){return it[it.indexOf(I)+1]},I.revert=function(_e,Ye){if(!Ye)return I.kill(!0);var Ie=_e!==!1||!I.enabled,Xe=En;Ie!==I.isReverted&&(Ie&&(ue=Math.max(ne(),I.scroll.rec||0),ie=I.progress,me=i&&i.progress()),vt&&[vt,ke,X,Se].forEach(function(Wt){return Wt.style.display=Ie?"none":"block"}),Ie&&(En=I,I.update(Ie)),f&&(!b||!I.isActive)&&(Ie?Lx(f,Q,w):ah(f,Q,Ti(f),le)),Ie||I.update(Ie),En=Xe,I.isReverted=Ie)},I.refresh=function(_e,Ye,Ie,Xe){if(!((En||!I.enabled)&&!Ye)){if(f&&_e&&Ei){An(s,"scrollEnd",hm);return}!Gn&&oe&&oe(I),En=I,ge.tween&&!Ie&&(ge.tween.kill(),ge.tween=0),U&&U.pause(),m&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function($e){return $e.vars.immediateRender&&$e.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var Wt=Re(),st=Ce(),It=S?S.duration():Ki(B,x),jt=R<=.01||!R,Tt=0,Et=Xe||0,mt=Es(Ie)?Ie.end:n.end,ii=n.endTrigger||h,Dt=Es(Ie)?Ie.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),Bn=I.pinnedContainer=n.pinnedContainer&&kn(n.pinnedContainer,I),xi=h&&Math.max(0,it.indexOf(I))||0,Qt=xi,en,E,k,Z,Y,H,re,xe,we,be,Ue,ze,Ne;for(F&&Es(Ie)&&(ze=Ee.getProperty(X,x.p),Ne=Ee.getProperty(Se,x.p));Qt-- >0;)H=it[Qt],H.end||H.refresh(0,1)||(En=I),re=H.pin,re&&(re===h||re===f||re===Bn)&&!H.isReverted&&(be||(be=[]),be.unshift(H),H.revert(!0,!0)),H!==it[Qt]&&(xi--,Qt--);for(Cn(Dt)&&(Dt=Dt(I)),Dt=kp(Dt,"start",I),he=Kp(Dt,h,Wt,x,ne(),vt,X,I,st,j,V,It,S,I._startClamp&&"_startClamp")||(f?-.001:0),Cn(mt)&&(mt=mt(I)),ci(mt)&&!mt.indexOf("+=")&&(~mt.indexOf(" ")?mt=(ci(Dt)?Dt.split(" ")[0]:"")+mt:(Tt=dl(mt.substr(2),Wt),mt=ci(Dt)?Dt:(S?Ee.utils.mapRange(0,S.duration(),S.scrollTrigger.start,S.scrollTrigger.end,he):he)+Tt,ii=h)),mt=kp(mt,"end",I),D=Math.max(he,Kp(mt||(ii?"100% 0":It),ii,Wt,x,ne()+Tt,ke,Se,I,st,j,V,It,S,I._endClamp&&"_endClamp"))||-.001,Tt=0,Qt=xi;Qt--;)H=it[Qt]||{},re=H.pin,re&&H.start-H._pinPush<=he&&!S&&H.end>0&&(en=H.end-(I._startClamp?Math.max(0,H.start):H.start),(re===h&&H.start-H._pinPush<he||re===Bn)&&isNaN(Dt)&&(Tt+=en*(1-H.progress)),re===f&&(Et+=en));if(he+=Tt,D+=Tt,I._startClamp&&(I._startClamp+=Tt),I._endClamp&&!Gn&&(I._endClamp=D||-.001,D=Math.min(D,Ki(B,x))),R=D-he||(he-=.01)&&.001,jt&&(ie=Ee.utils.clamp(0,1,Ee.utils.normalize(he,D,ue))),I._pinPush=Et,vt&&Tt&&(en={},en[x.a]="+="+Tt,Bn&&(en[x.p]="-="+ne()),Ee.set([vt,ke],en)),f&&!(hh&&I.end>=Ki(B,x)))en=Ti(f),Z=x===Zt,k=ne(),pe=parseFloat(ce(x.a))+Et,!It&&D>1&&(Ue=(N?yt.scrollingElement||ui:B).style,Ue={style:Ue,value:Ue["overflow"+x.a.toUpperCase()]},N&&Ti(xt)["overflow"+x.a.toUpperCase()]!=="scroll"&&(Ue.style["overflow"+x.a.toUpperCase()]="scroll")),ah(f,Q,en),ee=ul(f),E=gr(f,!0),xe=V&&pr(B,Z?Tn:Zt)(),g?(le=[g+x.os2,R+Et+nn],le.t=Q,Qt=g===Kt?vl(f,x)+R+Et:0,Qt&&(le.push(x.d,Qt+nn),Q.style.flexBasis!=="auto"&&(Q.style.flexBasis=Qt+nn)),Po(le),Bn&&it.forEach(function($e){$e.pin===Bn&&$e.vars.pinSpacing!==!1&&($e._subPinOffset=!0)}),V&&ne(ue)):(Qt=vl(f,x),Qt&&Q.style.flexBasis!=="auto"&&(Q.style.flexBasis=Qt+nn)),V&&(Y={top:E.top+(Z?k-he:xe)+nn,left:E.left+(Z?xe:k-he)+nn,boxSizing:"border-box",position:"fixed"},Y[Cs]=Y["max"+Io]=Math.ceil(E.width)+nn,Y[Ps]=Y["max"+yh]=Math.ceil(E.height)+nn,Y[wi]=Y[wi+Va]=Y[wi+ka]=Y[wi+Ga]=Y[wi+za]="0",Y[Kt]=en[Kt],Y[Kt+Va]=en[Kt+Va],Y[Kt+ka]=en[Kt+ka],Y[Kt+Ga]=en[Kt+Ga],Y[Kt+za]=en[Kt+za],q=Nx(w,Y,b),Gn&&ne(0)),i?(we=i._initted,ih(1),i.render(i.duration(),!0,!0),Ze=ce(x.a)-pe+R+Et,Oe=Math.abs(R-Ze)>1,V&&Oe&&q.splice(q.length-2,2),i.render(0,!0,!0),we||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),ih(0)):Ze=R,Ue&&(Ue.value?Ue.style["overflow"+x.a.toUpperCase()]=Ue.value:Ue.style.removeProperty("overflow-"+x.a));else if(h&&ne()&&!S)for(E=h.parentNode;E&&E!==xt;)E._pinOffset&&(he-=E._pinOffset,D-=E._pinOffset),E=E.parentNode;be&&be.forEach(function($e){return $e.revert(!1,!0)}),I.start=he,I.end=D,Be=qe=Gn?ue:ne(),!S&&!Gn&&!$r&&(Be<ue&&ne(ue),I.scroll.rec=0),I.revert(!1,!0),K=Rn(),te&&(W=-1,te.restart(!0)),En=0,i&&P&&(i._initted||me)&&i.progress()!==me&&i.progress(me||0,!0).render(i.time(),!0,!0),(jt||ie!==I.progress||S||m||i&&!i._initted)&&(i&&!P&&(i._initted||ie||i.vars.immediateRender!==!1)&&i.totalProgress(S&&he<-.001&&!ie?Ee.utils.normalize(he,D,0):ie,!0),I.progress=jt||(Be-he)/R===ie?0:ie),f&&g&&(Q._pinOffset=Math.round(I.progress*Ze)),U&&U.invalidate(),isNaN(ze)||(ze-=Ee.getProperty(X,x.p),Ne-=Ee.getProperty(Se,x.p),hl(X,x,ze),hl(vt,x,ze-(Xe||0)),hl(Se,x,Ne),hl(ke,x,Ne-(Xe||0))),jt&&!Gn&&I.update(),c&&!Gn&&!ae&&(ae=!0,c(I),ae=!1)}},I.getVelocity=function(){return(ne()-qe)/(Rn()-Ba)*1e3||0},I.endAnimation=function(){La(I.callbackAnimation),i&&(U?U.progress(1):i.paused()?P||La(i,I.direction<0,1):La(i,i.reversed()))},I.labelToScroll=function(_e){return i&&i.labels&&(he||I.refresh()||he)+i.labels[_e]/i.duration()*R||0},I.getTrailing=function(_e){var Ye=it.indexOf(I),Ie=I.direction>0?it.slice(0,Ye).reverse():it.slice(Ye+1);return(ci(_e)?Ie.filter(function(Xe){return Xe.vars.preventOverlaps===_e}):Ie).filter(function(Xe){return I.direction>0?Xe.end<=he:Xe.start>=D})},I.update=function(_e,Ye,Ie){if(!(S&&!Ie&&!_e)){var Xe=Gn===!0?ue:I.scroll(),Wt=_e?0:(Xe-he)/R,st=Wt<0?0:Wt>1?1:Wt||0,It=I.progress,jt,Tt,Et,mt,ii,Dt,Bn,xi;if(Ye&&(qe=Be,Be=S?ne():Xe,_&&(ht=Ve,Ve=i&&!P?i.totalProgress():st)),p&&f&&!En&&!sl&&Ei&&(!st&&he<Xe+(Xe-qe)/(Rn()-Ba)*p?st=1e-4:st===1&&D>Xe+(Xe-qe)/(Rn()-Ba)*p&&(st=.9999)),st!==It&&I.enabled){if(jt=I.isActive=!!st&&st<1,Tt=!!It&&It<1,Dt=jt!==Tt,ii=Dt||!!st!=!!It,I.direction=st>It?1:-1,I.progress=st,ii&&!En&&(Et=st&&!It?0:st===1?1:It===1?2:3,P&&(mt=!Dt&&G[Et+1]!=="none"&&G[Et+1]||G[Et],xi=i&&(mt==="complete"||mt==="reset"||mt in i))),M&&(Dt||xi)&&(xi||u||!i)&&(Cn(M)?M(I):I.getTrailing(M).forEach(function(k){return k.endAnimation()})),P||(U&&!En&&!sl?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",st,i._tTime/i._tDur):(U.vars.totalProgress=st,U.invalidate().restart())):i&&i.totalProgress(st,!!(En&&(K||_e)))),f){if(_e&&g&&(Q.style[g+x.os2]=se),!V)Ae(Ua(pe+Ze*st));else if(ii){if(Bn=!_e&&st>It&&D+1>Xe&&Xe+1>=Ki(B,x),b)if(!_e&&(jt||Bn)){var Qt=gr(f,!0),en=Xe-he;$p(f,xt,Qt.top+(x===Zt?en:0)+nn,Qt.left+(x===Zt?0:en)+nn)}else $p(f,Q);Po(jt||Bn?q:ee),Oe&&st<1&&jt||Ae(pe+(st===1&&!Bn?Ze:0))}}_&&!ge.tween&&!En&&!sl&&te.restart(!0),a&&(Dt||v&&st&&(st<1||!rh))&&Xa(a.targets).forEach(function(k){return k.classList[jt||v?"add":"remove"](a.className)}),o&&!P&&!_e&&o(I),ii&&!En?(P&&(xi&&(mt==="complete"?i.pause().totalProgress(1):mt==="reset"?i.restart(!0).pause():mt==="restart"?i.restart(!0):i[mt]()),o&&o(I)),(Dt||!rh)&&(l&&Dt&&bo(I,l),O[Et]&&bo(I,O[Et]),v&&(st===1?I.kill(!1,1):O[Et]=0),Dt||(Et=st===1?1:3,O[Et]&&bo(I,O[Et]))),C&&!jt&&Math.abs(I.getVelocity())>(Oa(C)?C:2500)&&(La(I.callbackAnimation),U?U.progress(1):La(i,mt==="reverse"?1:!st,1))):P&&o&&!En&&o(I)}if(Me){var E=S?Xe/S.duration()*(S._caScrollDist||0):Xe;Fe(E+(X._isFlipped?1:0)),Me(E)}Ge&&Ge(-Xe/S.duration()*(S._caScrollDist||0))}},I.enable=function(_e,Ye){I.enabled||(I.enabled=!0,An(B,"resize",Fa),N||An(B,"scroll",To),oe&&An(s,"refreshInit",oe),_e!==!1&&(I.progress=ie=0,Be=qe=W=ne()),Ye!==!1&&I.refresh())},I.getTween=function(_e){return _e&&ge?ge.tween:U},I.setPositions=function(_e,Ye,Ie,Xe){if(S){var Wt=S.scrollTrigger,st=S.duration(),It=Wt.end-Wt.start;_e=Wt.start+It*_e/st,Ye=Wt.start+It*Ye/st}I.refresh(!1,!1,{start:zp(_e,Ie&&!!I._startClamp),end:zp(Ye,Ie&&!!I._endClamp)},Xe),I.update()},I.adjustPinSpacing=function(_e){if(le&&_e){var Ye=le.indexOf(x.d)+1;le[Ye]=parseFloat(le[Ye])+_e+nn,le[1]=parseFloat(le[1])+_e+nn,Po(le)}},I.disable=function(_e,Ye){if(_e!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,Ye||U&&U.pause(),ue=0,Le&&(Le.uncache=1),oe&&an(s,"refreshInit",oe),te&&(te.pause(),ge.tween&&ge.tween.kill()&&(ge.tween=0)),!N)){for(var Ie=it.length;Ie--;)if(it[Ie].scroller===B&&it[Ie]!==I)return;an(B,"resize",Fa),N||an(B,"scroll",To)}},I.kill=function(_e,Ye){I.disable(_e,Ye),U&&!Ye&&U.kill(),A&&delete fh[A];var Ie=it.indexOf(I);Ie>=0&&it.splice(Ie,1),Ie===Vn&&ml>0&&Vn--,Ie=0,it.forEach(function(Xe){return Xe.scroller===I.scroller&&(Ie=1)}),Ie||Gn||$r||(I.scroll.rec=0),i&&(i.scrollTrigger=null,_e&&i.revert({kill:!1}),Ye||i.kill()),vt&&[vt,ke,X,Se].forEach(function(Xe){return Xe.parentNode&&Xe.parentNode.removeChild(Xe)}),Wa===I&&(Wa=0),f&&(Le&&(Le.uncache=1),Ie=0,it.forEach(function(Xe){return Xe.pin===f&&Ie++}),Ie||(Le.spacer=0)),n.onKill&&n.onKill(I)},it.push(I),I.enable(!1,!1),ft&&ft(I),i&&i.add&&!R){var et=I.update;I.update=function(){I.update=et,tt.cache++,he||D||I.refresh()},Ee.delayedCall(.01,I.update),R=.01,he=D=0}else I.refresh();f&&Dx()},s.register=function(n){return Eo||(Ee=n||om(),sm()&&window.document&&s.enable(),Eo=Na),Eo},s.defaults=function(n){if(n)for(var i in n)ll[i]=n[i];return ll},s.disable=function(n,i){Na=0,it.forEach(function(o){return o[i?"kill":"disable"](n)}),an(rt,"wheel",To),an(yt,"scroll",To),clearInterval(rl),an(yt,"touchcancel",Zi),an(xt,"touchstart",Zi),al(an,yt,"pointerdown,touchstart,mousedown",Vp),al(an,yt,"pointerup,touchend,mouseup",Gp),xl.kill(),ol(an);for(var r=0;r<tt.length;r+=3)Al(an,tt[r],tt[r+1]),Al(an,tt[r],tt[r+2])},s.enable=function(){if(rt=window,yt=document,ui=yt.documentElement,xt=yt.body,Ee){if(Xa=Ee.utils.toArray,Ha=Ee.utils.clamp,uh=Ee.core.context||Zi,ih=Ee.core.suppressOverwrites||Zi,gh=rt.history.scrollRestoration||"auto",dh=rt.pageYOffset||0,Ee.core.globals("ScrollTrigger",s),xt){Na=1,Co=document.createElement("div"),Co.style.height="100vh",Co.style.position="absolute",mm(),wx(),Gt.register(Ee),s.isTouch=Gt.isTouch,Kr=Gt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),ch=Gt.isTouch===1,An(rt,"wheel",To),mh=[rt,yt,ui,xt],Ee.matchMedia?(s.matchMedia=function(c){var u=Ee.matchMedia(),h;for(h in c)u.add(h,c[h]);return u},Ee.addEventListener("matchMediaInit",function(){dm(),Sh()}),Ee.addEventListener("matchMediaRevert",function(){return fm()}),Ee.addEventListener("matchMedia",function(){Rs(0,1),Bs("matchMedia")}),Ee.matchMedia().add("(orientation: portrait)",function(){return oh(),oh})):console.warn("Requires GSAP 3.11.0 or later"),oh(),An(yt,"scroll",To);var n=xt.hasAttribute("style"),i=xt.style,r=i.borderTopStyle,o=Ee.core.Animation.prototype,a,A;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=gr(xt),Zt.m=Math.round(a.top+Zt.sc())||0,Tn.m=Math.round(a.left+Tn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(xt.setAttribute("style",""),xt.removeAttribute("style")),rl=setInterval(qp,250),Ee.delayedCall(.5,function(){return sl=0}),An(yt,"touchcancel",Zi),An(xt,"touchstart",Zi),al(An,yt,"pointerdown,touchstart,mousedown",Vp),al(An,yt,"pointerup,touchend,mouseup",Gp),lh=Ee.utils.checkPrefix("transform"),gl.push(lh),Eo=Rn(),xl=Ee.delayedCall(.2,Rs).pause(),Ro=[yt,"visibilitychange",function(){var c=rt.innerWidth,u=rt.innerHeight;yt.hidden?(Fp=c,Hp=u):(Fp!==c||Hp!==u)&&Fa()},yt,"DOMContentLoaded",Rs,rt,"load",Rs,rt,"resize",Fa],ol(An),it.forEach(function(c){return c.enable(0,1)}),A=0;A<tt.length;A+=3)Al(an,tt[A],tt[A+1]),Al(an,tt[A],tt[A+2])}else if(yt){var l=function c(){s.enable(),yt.removeEventListener("DOMContentLoaded",c)};yt.addEventListener("DOMContentLoaded",l)}}},s.config=function(n){"limitCallbacks"in n&&(rh=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(rl)||(rl=i)&&setInterval(qp,i),"ignoreMobileResize"in n&&(ch=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ol(an)||ol(An,n.autoRefreshEvents||"none"),nm=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=kn(n),o=tt.indexOf(r),a=Ds(r);~o&&tt.splice(o,a?6:2),i&&(a?Ni.unshift(rt,i,xt,i,ui,i):Ni.unshift(r,i))},s.clearMatchMedia=function(n){it.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(ci(n)?kn(n):n).getBoundingClientRect(),a=o[r?Cs:Ps]*i||0;return r?o.right-a>0&&o.left+a<rt.innerWidth:o.bottom-a>0&&o.top+a<rt.innerHeight},s.positionInViewport=function(n,i,r){ci(n)&&(n=kn(n));var o=n.getBoundingClientRect(),a=o[r?Cs:Ps],A=i==null?a/2:i in yl?yl[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+A)/rt.innerWidth:(o.top+A)/rt.innerHeight},s.killAll=function(n){if(it.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Ls.killAll||[];Ls={},i.forEach(function(r){return r()})}},s})();Ke.version="3.15.1";Ke.saveStyles=function(s){return s?Xa(s).forEach(function(e){if(e&&e.style){var t=li.indexOf(e);t>=0&&li.splice(t,5),li.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ee.core.getCache(e),uh())}}):li};Ke.revert=function(s,e){return Sh(!s,e)};Ke.create=function(s,e){return new Ke(s,e)};Ke.refresh=function(s){return s?Fa(!0):(Eo||Ke.register())&&Rs(!0)};Ke.update=function(s){return++tt.cache&&_r(s===!0?2:0)};Ke.clearScrollMemory=pm;Ke.maxScroll=function(s,e){return Ki(s,e?Tn:Zt)};Ke.getScrollFunc=function(s,e){return pr(kn(s),e?Tn:Zt)};Ke.getById=function(s){return fh[s]};Ke.getAll=function(){return it.filter(function(s){return s.vars.id!=="ScrollSmoother"})};Ke.isScrolling=function(){return!!Ei};Ke.snapDirectional=Mh;Ke.addEventListener=function(s,e){var t=Ls[s]||(Ls[s]=[]);~t.indexOf(e)||t.push(e)};Ke.removeEventListener=function(s,e){var t=Ls[s],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Ke.batch=function(s,e){var t=[],n={},i=e.interval||.016,r=e.batchMax||1e9,o=function(l,c){var u=[],h=[],f=Ee.delayedCall(i,function(){c(u,h),u=[],h=[]}).pause();return function(g){u.length||f.restart(!0),u.push(g.trigger),h.push(g),r<=u.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Cn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Cn(r)&&(r=r(),An(Ke,"refresh",function(){return r=e.batchMax()})),Xa(s).forEach(function(A){var l={};for(a in n)l[a]=n[a];l.trigger=A,t.push(Ke.create(l))}),t};var jp=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Ah=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Gt.isTouch?" pinch-zoom":""):"none",e===ui&&s(xt,t)},fl={auto:1,scroll:1},Ox=function(e){var t=e.event,n=e.target,i=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,o=r._gsap||Ee.core.getCache(r),a=Rn(),A;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==xt&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(fl[(A=Ti(r)).overflowY]||fl[A.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Ds(r)&&(fl[(A=Ti(r)).overflowY]||fl[A.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},_m=function(e,t,n,i){return Gt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Ox,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&An(yt,Gt.eventTypes[0],em,!1,!0)},onDisable:function(){return an(yt,Gt.eventTypes[0],em,!0)}})},Fx=/(input|label|select|textarea)/i,Qp,em=function(e){var t=Fx.test(e.target.tagName);(t||Qp)&&(e._gsapAllow=!0,Qp=t)},Hx=function(e){Es(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,r=t.allowNestedScroll,o=t.onRelease,a,A,l=kn(e.target)||ui,c=Ee.core.globals().ScrollSmoother,u=c&&c.get(),h=Kr&&(e.content&&kn(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=pr(l,Zt),g=pr(l,Tn),m=1,p=(Gt.isTouch&&rt.visualViewport?rt.visualViewport.scale*rt.visualViewport.width:rt.outerWidth)/rt.innerWidth,d=0,y=Cn(i)?function(){return i(a)}:function(){return i||2.8},v,_,b=_m(l,e.type,!0,r),T=function(){return _=!1},S=Zi,C=Zi,M=function(){A=Ki(l,Zt),C=Ha(Kr?1:0,A),n&&(S=Ha(0,Ki(l,Tn))),v=Is},x=function(){h._gsap.y=Ua(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},P=function(){if(_){requestAnimationFrame(T);var F=Ua(a.deltaY/2),j=C(f.v-F);if(h&&j!==f.v+f.offset){f.offset=j-f.v;var I=Ua((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",h._gsap.y=I+"px",f.cacheID=tt.cache,_r()}return!0}f.offset&&x(),_=!0},B,L,N,V,O=function(){M(),B.isActive()&&B.vars.scrollY>A&&(f()>A?B.progress(1)&&f(A):B.resetTo("scrollY",A))};return h&&Ee.set(h,{y:"+=0"}),e.ignoreCheck=function(G){return Kr&&G.type==="touchmove"&&P(G)||m>1.05&&G.type!=="touchstart"||a.isGesturing||G.touches&&G.touches.length>1},e.onPress=function(){_=!1;var G=m;m=Ua((rt.visualViewport&&rt.visualViewport.scale||1)/p),B.pause(),G!==m&&Ah(l,m>1.01?!0:n?!1:"x"),L=g(),N=f(),M(),v=Is},e.onRelease=e.onGestureStart=function(G,F){if(f.offset&&x(),!F)V.restart(!0);else{tt.cache++;var j=y(),I,oe;n&&(I=g(),oe=I+j*.05*-G.velocityX/.227,j*=jp(g,I,oe,Ki(l,Tn)),B.vars.scrollX=S(oe)),I=f(),oe=I+j*.05*-G.velocityY/.227,j*=jp(f,I,oe,Ki(l,Zt)),B.vars.scrollY=C(oe),B.invalidate().duration(j).play(.01),(Kr&&B.vars.scrollY>=A||I>=A-1)&&Ee.to({},{onUpdate:O,duration:j})}o&&o(G)},e.onWheel=function(){B._ts&&B.pause(),Rn()-d>1e3&&(v=0,d=Rn())},e.onChange=function(G,F,j,I,oe){if(Is!==v&&M(),F&&n&&g(S(I[2]===F?L+(G.startX-G.x):g()+F-I[1])),j){f.offset&&x();var Re=oe[2]===j,Ce=Re?N+G.startY-G.y:f()+j-oe[1],W=C(Ce);Re&&Ce!==W&&(N+=W-Ce),f(W)}(j||F)&&_r()},e.onEnable=function(){Ah(l,n?!1:"x"),Ke.addEventListener("refresh",O),An(rt,"resize",O),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=g.smooth=!1),b.enable()},e.onDisable=function(){Ah(l,!0),an(rt,"resize",O),Ke.removeEventListener("refresh",O),b.kill()},e.lockAxis=e.lockAxis!==!1,a=new Gt(e),a.iOS=Kr,Kr&&!f()&&f(1),Kr&&Ee.ticker.add(Zi),V=a._dc,B=Ee.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:gm(f,f(),function(){return B.pause()})},onUpdate:_r,onComplete:V.vars.onComplete}),a};Ke.sort=function(s){if(Cn(s))return it.sort(s);var e=rt.pageYOffset||0;return Ke.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+rt.innerHeight}),it.sort(s||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Ke.observe=function(s){return new Gt(s)};Ke.normalizeScroll=function(s){if(typeof s>"u")return zn;if(s===!0&&zn)return zn.enable();if(s===!1){zn&&zn.kill(),zn=s;return}var e=s instanceof Gt?s:Hx(s);return zn&&zn.target===e.target&&zn.kill(),Ds(e.target)&&(zn=e),e};Ke.core={_getVelocityProp:il,_inputObserver:_m,_scrollers:tt,_proxies:Ni,bridge:{ss:function(){Ei||Bs("scrollStart"),Ei=Rn()},ref:function(){return En}}};om()&&Ee.registerPlugin(Ke);var tg=0,af=1,ng=2;var Af=1,ig=2,sr=3,zi=0,Mn=1,Pi=2,Br=0,zs=1,js=2,lf=3,cf=4,rg=5,rs=100,sg=101,og=102,ag=103,Ag=104,lg=200,cg=201,ug=202,hg=203,Zl=204,Kl=205,fg=206,dg=207,pg=208,mg=209,gg=210,_g=211,xg=212,vg=213,yg=214,fc=0,dc=1,pc=2,Vs=3,mc=4,gc=5,_c=6,xc=7,uf=0,Mg=1,Sg=2,Nr=0,bg=1,wg=2,Tg=3,ls=4,Eg=5,Rg=6,Cg=7,Kh="attached",Pg="detached",hf=300,Qs=301,eo=302,vc=303,yc=304,bA=306,Qi=1e3,Ji=1001,qo=1002,_n=1003,Mc=1004;var to=1005;var un=1006,na=1007;var Gi=1008;var or=1009,ff=1010,df=1011,ia=1012,Sc=1013,cs=1014,Ii=1015,ra=1016,bc=1017,wc=1018,no=1020,pf=35902,mf=1021,gf=1022,_i=1023,_f=1024,xf=1025,ks=1026,Gs=1027,sa=1028,Tc=1029,vf=1030,Ec=1031;var Rc=1033,wA=33776,TA=33777,EA=33778,RA=33779,Cc=35840,Pc=35841,Ic=35842,Dc=35843,Lc=36196,Bc=37492,Nc=37496,Uc=37808,Oc=37809,Fc=37810,Hc=37811,kc=37812,zc=37813,Vc=37814,Gc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,Zc=37820,Kc=37821,CA=36492,$c=36494,Jc=36495,yf=36283,jc=36284,Qc=36285,eu=36286;var Ws=2300,Xs=2301,Yl=2302,$h=2400,Jh=2401,jh=2402,Ig=2500;var Mf=0,PA=1,oa=2,Dg=3200,Lg=3201;var Sf=0,Bg=1,Ur="",Pt="srgb",xn="srgb-linear",iA="linear",St="srgb";var Hs=7680;var Qh=519,Ng=512,Ug=513,Og=514,bf=515,Fg=516,Hg=517,kg=518,zg=519,$l=35044;var wf="300 es",ji=2e3,rA=2001;var Er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xm=1234567,tA=Math.PI/180,qs=180/Math.PI;function ki(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function Tf(s,e){return(s%e+e)%e}function kx(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function zx(s,e,t){return s!==e?(t-s)/(e-s):0}function nA(s,e,t){return(1-t)*s+t*e}function Vx(s,e,t,n){return nA(s,e,1-Math.exp(-t*n))}function Gx(s,e=1){return e-Math.abs(Tf(s,e*2)-e)}function Wx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Xx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function qx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Yx(s,e){return s+Math.random()*(e-s)}function Zx(s){return s*(.5-Math.random())}function Kx(s){s!==void 0&&(xm=s);let e=xm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $x(s){return s*tA}function Jx(s){return s*qs}function jx(s){return(s&s-1)===0&&s!==0}function Qx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ev(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tv(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),A=o(t/2),l=r((e+n)/2),c=o((e+n)/2),u=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*c,A*u,A*h,a*l);break;case"YZY":s.set(A*h,a*c,A*u,a*l);break;case"ZXZ":s.set(A*u,A*h,a*c,a*l);break;case"XZX":s.set(a*c,A*g,A*f,a*l);break;case"YXY":s.set(A*f,a*c,A*g,a*l);break;case"ZYZ":s.set(A*g,A*f,a*c,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var qt={DEG2RAD:tA,RAD2DEG:qs,generateUUID:ki,clamp:at,euclideanModulo:Tf,mapLinear:kx,inverseLerp:zx,lerp:nA,damp:Vx,pingpong:Gx,smoothstep:Wx,smootherstep:Xx,randInt:qx,randFloat:Yx,randFloatSpread:Zx,seededRandom:Kx,degToRad:$x,radToDeg:Jx,isPowerOfTwo:jx,ceilPowerOfTwo:Qx,floorPowerOfTwo:ev,setQuaternionFromProperEuler:tv,normalize:Mt,denormalize:Hi},ot=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class s{constructor(e,t,n,i,r,o,a,A,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,A,l)}set(e,t,n,i,r,o,a,A,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=r,c[5]=A,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],f=n[5],g=n[8],m=i[0],p=i[3],d=i[6],y=i[1],v=i[4],_=i[7],b=i[2],T=i[5],S=i[8];return r[0]=o*m+a*y+A*b,r[3]=o*p+a*v+A*T,r[6]=o*d+a*_+A*S,r[1]=l*m+c*y+u*b,r[4]=l*p+c*v+u*T,r[7]=l*d+c*_+u*S,r[2]=h*m+f*y+g*b,r[5]=h*p+f*v+g*T,r[8]=h*d+f*_+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-n*r*c+n*a*A+i*r*l-i*o*A}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8],u=c*o-a*l,h=a*A-c*r,f=l*r-o*A,g=t*u+n*h+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=u*m,e[1]=(i*l-c*n)*m,e[2]=(a*n-i*o)*m,e[3]=h*m,e[4]=(c*t-i*A)*m,e[5]=(i*r-a*t)*m,e[6]=f*m,e[7]=(n*A-l*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*o+l*a)+o+e,-i*l,i*A,-i*(-l*o+A*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bh.makeScale(e,t)),this}rotate(e){return this.premultiply(bh.makeRotation(-e)),this}translate(e,t){return this.premultiply(bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bh=new je;function Ef(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Yo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vg(){let s=Yo("canvas");return s.style.display="block",s}var vm={};function us(s){s in vm||(vm[s]=!0,console.warn(s))}function Gg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Wg(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xg(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ym=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mm=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nv(){let s={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(i.r=Xo(i.r),i.g=Xo(i.g),i.b=Xo(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ur?iA:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[xn]:{primaries:e,whitePoint:n,transfer:iA,toXYZ:ym,fromXYZ:Mm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:ym,fromXYZ:Mm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),s}var ct=nv();function Tr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Do,Jl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Do===void 0&&(Do=Yo("canvas")),Do.width=e.width,Do.height=e.height;let n=Do.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Do}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Tr(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tr(t[n]/255)*255):t[n]=Tr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},iv=0,Zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(wh(i[o].image)):r.push(wh(i[o]))}else r=wh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function wh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rv=0,hn=class s extends Er{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ji,i=Ji,r=un,o=Gi,a=_i,A=or,l=s.DEFAULT_ANISOTROPY,c=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=ki(),this.name="",this.source=new Zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=A,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=hf;hn.DEFAULT_ANISOTROPY=1;var pt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,A=e.elements,l=A[0],c=A[4],u=A[8],h=A[1],f=A[5],g=A[9],m=A[2],p=A[6],d=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+m)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(f+1)/2,b=(d+1)/2,T=(c+h)/4,S=(u+m)/4,C=(g+p)/4;return v>_&&v>b?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=S/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=C/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=S/r,i=C/r),this.set(n,i,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-m)*(u-m)+(h-c)*(h-c));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-m)/y,this.z=(h-c)/y,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jl=class extends Er{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new hn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Zo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},er=class extends jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sA=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let A=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o+0],f=r[o+1],g=r[o+2],m=r[o+3];if(a===0){e[t+0]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=m;return}if(u!==m||A!==h||l!==f||c!==g){let p=1-a,d=A*h+l*f+c*g+u*m,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let b=Math.sqrt(v),T=Math.atan2(b,d*y);p=Math.sin(p*T)/b,a=Math.sin(a*T)/b}let _=a*y;if(A=A*p+h*_,l=l*p+f*_,c=c*p+g*_,u=u*p+m*_,p===1-a){let b=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=b,l*=b,c*=b,u*=b}}e[t]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],A=n[i+1],l=n[i+2],c=n[i+3],u=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+c*u+A*f-l*h,e[t+1]=A*g+c*h+l*u-a*f,e[t+2]=l*g+c*f+a*h-A*u,e[t+3]=c*g-a*u-A*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,A=Math.sin,l=a(n/2),c=a(i/2),u=a(r/2),h=A(n/2),f=A(i/2),g=A(r/2);switch(o){case"XYZ":this._x=h*c*u+l*f*g,this._y=l*f*u-h*c*g,this._z=l*c*g+h*f*u,this._w=l*c*u-h*f*g;break;case"YXZ":this._x=h*c*u+l*f*g,this._y=l*f*u-h*c*g,this._z=l*c*g-h*f*u,this._w=l*c*u+h*f*g;break;case"ZXY":this._x=h*c*u-l*f*g,this._y=l*f*u+h*c*g,this._z=l*c*g+h*f*u,this._w=l*c*u-h*f*g;break;case"ZYX":this._x=h*c*u-l*f*g,this._y=l*f*u+h*c*g,this._z=l*c*g-h*f*u,this._w=l*c*u+h*f*g;break;case"YZX":this._x=h*c*u+l*f*g,this._y=l*f*u+h*c*g,this._z=l*c*g-h*f*u,this._w=l*c*u-h*f*g;break;case"XZY":this._x=h*c*u-l*f*g,this._y=l*f*u-h*c*g,this._z=l*c*g+h*f*u,this._w=l*c*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],A=t[9],l=t[2],c=t[6],u=t[10],h=n+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-A)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-A)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(A+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(A+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,A=t._y,l=t._z,c=t._w;return this._x=n*c+o*a+i*l-r*A,this._y=i*c+o*A+r*a-n*l,this._z=r*c+o*l+n*A-i*a,this._w=o*c-n*a-i*A-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let A=1-a*a;if(A<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(A),c=Math.atan2(l,a),u=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,A=e.w,l=2*(o*i-a*n),c=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+A*l+o*u-a*c,this.y=n+A*c+a*l-r*u,this.z=i+A*u+r*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,A=t.z;return this.x=i*A-r*a,this.y=r*o-n*A,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new z,Sm=new Ci,vn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sl.copy(n.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ya),bl.subVectors(this.max,Ya),Lo.subVectors(e.a,Ya),Bo.subVectors(e.b,Ya),No.subVectors(e.c,Ya),Jr.subVectors(Bo,Lo),jr.subVectors(No,Bo),Ns.subVectors(Lo,No);let t=[0,-Jr.z,Jr.y,0,-jr.z,jr.y,0,-Ns.z,Ns.y,Jr.z,0,-Jr.x,jr.z,0,-jr.x,Ns.z,0,-Ns.x,-Jr.y,Jr.x,0,-jr.y,jr.x,0,-Ns.y,Ns.x,0];return!Eh(t,Lo,Bo,No,bl)||(t=[1,0,0,0,1,0,0,0,1],!Eh(t,Lo,Bo,No,bl))?!1:(wl.crossVectors(Jr,jr),t=[wl.x,wl.y,wl.z],Eh(t,Lo,Bo,No,bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},xr=[new z,new z,new z,new z,new z,new z,new z,new z],Ui=new z,Sl=new vn,Lo=new z,Bo=new z,No=new z,Jr=new z,jr=new z,Ns=new z,Ya=new z,bl=new z,wl=new z,Us=new z;function Eh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Us.fromArray(s,r);let a=i.x*Math.abs(Us.x)+i.y*Math.abs(Us.y)+i.z*Math.abs(Us.z),A=e.dot(Us),l=t.dot(Us),c=n.dot(Us);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>a)return!1}return!0}var sv=new vn,Za=new z,Rh=new z,Qn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Za,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(Rh)),this.expandByPoint(Za.copy(e.center).sub(Rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vr=new z,Ch=new z,Tl=new z,Qr=new z,Ph=new z,El=new z,Ih=new z,Ys=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ch.copy(e).add(t).multiplyScalar(.5),Tl.copy(t).sub(e).normalize(),Qr.copy(this.origin).sub(Ch);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Tl),a=Qr.dot(this.direction),A=-Qr.dot(Tl),l=Qr.lengthSq(),c=Math.abs(1-o*o),u,h,f,g;if(c>0)if(u=o*A-a,h=o*a-A,g=r*c,u>=0)if(h>=-g)if(h<=g){let m=1/c;u*=m,h*=m,f=u*(u+o*h+2*a)+h*(o*u+h+2*A)+l}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;else h<=-g?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-A),r),f=-u*u+h*(h+2*A)+l):h<=g?(u=0,h=Math.min(Math.max(-r,-A),r),f=h*(h+2*A)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-A),r),f=-u*u+h*(h+2*A)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ch).addScaledVector(Tl,h),f}intersectSphere(e,t){vr.subVectors(e.center,this.origin);let n=vr.dot(this.direction),i=vr.dot(vr)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),c>=0?(r=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(r=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-h.z)*u,A=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,A=(e.min.z-h.z)*u),n>A||a>i)||((a>n||n!==n)&&(n=a),(A<i||i!==i)&&(i=A),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,n,i,r){Ph.subVectors(t,e),El.subVectors(n,e),Ih.crossVectors(Ph,El);let o=this.direction.dot(Ih),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qr.subVectors(this.origin,e);let A=a*this.direction.dot(El.crossVectors(Qr,El));if(A<0)return null;let l=a*this.direction.dot(Ph.cross(Qr));if(l<0||A+l>o)return null;let c=-a*Qr.dot(Ih);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class s{constructor(e,t,n,i,r,o,a,A,l,c,u,h,f,g,m,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,A,l,c,u,h,f,g,m,p)}set(e,t,n,i,r,o,a,A,l,c,u,h,f,g,m,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=A,d[2]=l,d[6]=c,d[10]=u,d[14]=h,d[3]=f,d[7]=g,d[11]=m,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Uo.setFromMatrixColumn(e,0).length(),r=1/Uo.setFromMatrixColumn(e,1).length(),o=1/Uo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=o*c,f=o*u,g=a*c,m=a*u;t[0]=A*c,t[4]=-A*u,t[8]=l,t[1]=f+g*l,t[5]=h-m*l,t[9]=-a*A,t[2]=m-h*l,t[6]=g+f*l,t[10]=o*A}else if(e.order==="YXZ"){let h=A*c,f=A*u,g=l*c,m=l*u;t[0]=h+m*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*c,t[9]=-a,t[2]=f*a-g,t[6]=m+h*a,t[10]=o*A}else if(e.order==="ZXY"){let h=A*c,f=A*u,g=l*c,m=l*u;t[0]=h-m*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*c,t[9]=m-h*a,t[2]=-o*l,t[6]=a,t[10]=o*A}else if(e.order==="ZYX"){let h=o*c,f=o*u,g=a*c,m=a*u;t[0]=A*c,t[4]=g*l-f,t[8]=h*l+m,t[1]=A*u,t[5]=m*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*A,t[10]=o*A}else if(e.order==="YZX"){let h=o*A,f=o*l,g=a*A,m=a*l;t[0]=A*c,t[4]=m-h*u,t[8]=g*u+f,t[1]=u,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=f*u+g,t[10]=h-m*u}else if(e.order==="XZY"){let h=o*A,f=o*l,g=a*A,m=a*l;t[0]=A*c,t[4]=-u,t[8]=l*c,t[1]=h*u+m,t[5]=o*c,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*c,t[10]=m*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ov,e,av)}lookAt(e,t,n){let i=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),es.crossVectors(n,hi),es.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),es.crossVectors(n,hi)),es.normalize(),Rl.crossVectors(hi,es),i[0]=es.x,i[4]=Rl.x,i[8]=hi.x,i[1]=es.y,i[5]=Rl.y,i[9]=hi.y,i[2]=es.z,i[6]=Rl.z,i[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],f=n[13],g=n[2],m=n[6],p=n[10],d=n[14],y=n[3],v=n[7],_=n[11],b=n[15],T=i[0],S=i[4],C=i[8],M=i[12],x=i[1],P=i[5],B=i[9],L=i[13],N=i[2],V=i[6],O=i[10],G=i[14],F=i[3],j=i[7],I=i[11],oe=i[15];return r[0]=o*T+a*x+A*N+l*F,r[4]=o*S+a*P+A*V+l*j,r[8]=o*C+a*B+A*O+l*I,r[12]=o*M+a*L+A*G+l*oe,r[1]=c*T+u*x+h*N+f*F,r[5]=c*S+u*P+h*V+f*j,r[9]=c*C+u*B+h*O+f*I,r[13]=c*M+u*L+h*G+f*oe,r[2]=g*T+m*x+p*N+d*F,r[6]=g*S+m*P+p*V+d*j,r[10]=g*C+m*B+p*O+d*I,r[14]=g*M+m*L+p*G+d*oe,r[3]=y*T+v*x+_*N+b*F,r[7]=y*S+v*P+_*V+b*j,r[11]=y*C+v*B+_*O+b*I,r[15]=y*M+v*L+_*G+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],A=e[9],l=e[13],c=e[2],u=e[6],h=e[10],f=e[14],g=e[3],m=e[7],p=e[11],d=e[15];return g*(+r*A*u-i*l*u-r*a*h+n*l*h+i*a*f-n*A*f)+m*(+t*A*f-t*l*h+r*o*h-i*o*f+i*l*c-r*A*c)+p*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*c-n*l*c)+d*(-i*a*c-t*A*u+t*a*h+i*o*u-n*o*h+n*A*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8],u=e[9],h=e[10],f=e[11],g=e[12],m=e[13],p=e[14],d=e[15],y=u*p*l-m*h*l+m*A*f-a*p*f-u*A*d+a*h*d,v=g*h*l-c*p*l-g*A*f+o*p*f+c*A*d-o*h*d,_=c*m*l-g*u*l+g*a*f-o*m*f-c*a*d+o*u*d,b=g*u*A-c*m*A-g*a*h+o*m*h+c*a*p-o*u*p,T=t*y+n*v+i*_+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=y*S,e[1]=(m*h*r-u*p*r-m*i*f+n*p*f+u*i*d-n*h*d)*S,e[2]=(a*p*r-m*A*r+m*i*l-n*p*l-a*i*d+n*A*d)*S,e[3]=(u*A*r-a*h*r-u*i*l+n*h*l+a*i*f-n*A*f)*S,e[4]=v*S,e[5]=(c*p*r-g*h*r+g*i*f-t*p*f-c*i*d+t*h*d)*S,e[6]=(g*A*r-o*p*r-g*i*l+t*p*l+o*i*d-t*A*d)*S,e[7]=(o*h*r-c*A*r+c*i*l-t*h*l-o*i*f+t*A*f)*S,e[8]=_*S,e[9]=(g*u*r-c*m*r-g*n*f+t*m*f+c*n*d-t*u*d)*S,e[10]=(o*m*r-g*a*r+g*n*l-t*m*l-o*n*d+t*a*d)*S,e[11]=(c*a*r-o*u*r-c*n*l+t*u*l+o*n*f-t*a*f)*S,e[12]=b*S,e[13]=(c*m*i-g*u*i+g*n*h-t*m*h-c*n*p+t*u*p)*S,e[14]=(g*a*i-o*m*i-g*n*A+t*m*A+o*n*p-t*a*p)*S,e[15]=(o*u*i-c*a*i+c*n*A-t*u*A-o*n*h+t*a*h)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,A=e.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-i*A,l*A+i*a,0,l*a+i*A,c*a+n,c*A-i*o,0,l*A-i*a,c*A+i*o,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,A=t._w,l=r+r,c=o+o,u=a+a,h=r*l,f=r*c,g=r*u,m=o*c,p=o*u,d=a*u,y=A*l,v=A*c,_=A*u,b=n.x,T=n.y,S=n.z;return i[0]=(1-(m+d))*b,i[1]=(f+_)*b,i[2]=(g-v)*b,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(h+d))*T,i[6]=(p+y)*T,i[7]=0,i[8]=(g+v)*S,i[9]=(p-y)*S,i[10]=(1-(h+m))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Uo.set(i[0],i[1],i[2]).length(),o=Uo.set(i[4],i[5],i[6]).length(),a=Uo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Oi.copy(this);let l=1/r,c=1/o,u=1/a;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=c,Oi.elements[5]*=c,Oi.elements[6]*=c,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,t.setFromRotationMatrix(Oi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ji){let A=this.elements,l=2*r/(t-e),c=2*r/(n-i),u=(t+e)/(t-e),h=(n+i)/(n-i),f,g;if(a===ji)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===rA)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=u,A[12]=0,A[1]=0,A[5]=c,A[9]=h,A[13]=0,A[2]=0,A[6]=0,A[10]=f,A[14]=g,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ji){let A=this.elements,l=1/(t-e),c=1/(n-i),u=1/(o-r),h=(t+e)*l,f=(n+i)*c,g,m;if(a===ji)g=(o+r)*u,m=-2*u;else if(a===rA)g=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=2*l,A[4]=0,A[8]=0,A[12]=-h,A[1]=0,A[5]=2*c,A[9]=0,A[13]=-f,A[2]=0,A[6]=0,A[10]=m,A[14]=-g,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Uo=new z,Oi=new Je,ov=new z(0,0,0),av=new z(1,1,1),es=new z,Rl=new z,hi=new z,bm=new Je,wm=new Ci,Vi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],A=i[1],l=i[5],c=i[9],u=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wm.setFromEuler(this),this.setFromQuaternion(wm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var oA=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Av=0,Tm=new z,Oo=new Ci,yr=new Je,Cl=new z,Ka=new z,lv=new z,cv=new Ci,Em=new z(1,0,0),Rm=new z(0,1,0),Cm=new z(0,0,1),Pm={type:"added"},uv={type:"removed"},Fo={type:"childadded",child:null},Dh={type:"childremoved",child:null},Nt=class s extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new Vi,n=new Ci,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new je}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oA,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.premultiply(Oo),this}rotateX(e){return this.rotateOnAxis(Em,e)}rotateY(e){return this.rotateOnAxis(Rm,e)}rotateZ(e){return this.rotateOnAxis(Cm,e)}translateOnAxis(e,t){return Tm.copy(e).applyQuaternion(this.quaternion),this.position.add(Tm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Em,e)}translateY(e){return this.translateOnAxis(Rm,e)}translateZ(e){return this.translateOnAxis(Cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cl.copy(e):Cl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(Ka,Cl,this.up):yr.lookAt(Cl,Ka,this.up),this.quaternion.setFromRotationMatrix(yr),i&&(yr.extractRotation(i.matrixWorld),Oo.setFromRotationMatrix(yr),this.quaternion.premultiply(Oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pm),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uv),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pm),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,e,lv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,cv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];r(e.shapes,u)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,l=this.material.length;A<l;A++)a.push(r(e.materials,this.material[A]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];i.animations.push(r(e.animations,A))}}if(t){let a=o(e.geometries),A=o(e.materials),l=o(e.textures),c=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let A=[];for(let l in a){let c=a[l];delete c.metadata,A.push(c)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Nt.DEFAULT_UP=new z(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new z,Mr=new z,Lh=new z,Sr=new z,Ho=new z,ko=new z,Im=new z,Bh=new z,Nh=new z,Uh=new z,Oh=new pt,Fh=new pt,Hh=new pt,is=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fi.subVectors(e,t),i.cross(Fi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fi.subVectors(i,t),Mr.subVectors(n,t),Lh.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(Mr),A=Fi.dot(Lh),l=Mr.dot(Mr),c=Mr.dot(Lh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*A-a*c)*h,g=(o*c-a*A)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Sr)===null?!1:Sr.x>=0&&Sr.y>=0&&Sr.x+Sr.y<=1}static getInterpolation(e,t,n,i,r,o,a,A){return this.getBarycoord(e,t,n,i,Sr)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,Sr.x),A.addScaledVector(o,Sr.y),A.addScaledVector(a,Sr.z),A)}static getInterpolatedAttribute(e,t,n,i,r,o){return Oh.setScalar(0),Fh.setScalar(0),Hh.setScalar(0),Oh.fromBufferAttribute(e,t),Fh.fromBufferAttribute(e,n),Hh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Oh,r.x),o.addScaledVector(Fh,r.y),o.addScaledVector(Hh,r.z),o}static isFrontFacing(e,t,n,i){return Fi.subVectors(n,t),Mr.subVectors(e,t),Fi.cross(Mr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),Mr.subVectors(this.a,this.b),Fi.cross(Mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ho.subVectors(i,n),ko.subVectors(r,n),Bh.subVectors(e,n);let A=Ho.dot(Bh),l=ko.dot(Bh);if(A<=0&&l<=0)return t.copy(n);Nh.subVectors(e,i);let c=Ho.dot(Nh),u=ko.dot(Nh);if(c>=0&&u<=c)return t.copy(i);let h=A*u-c*l;if(h<=0&&A>=0&&c<=0)return o=A/(A-c),t.copy(n).addScaledVector(Ho,o);Uh.subVectors(e,r);let f=Ho.dot(Uh),g=ko.dot(Uh);if(g>=0&&f<=g)return t.copy(r);let m=f*l-A*g;if(m<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ko,a);let p=c*g-f*u;if(p<=0&&u-c>=0&&f-g>=0)return Im.subVectors(r,i),a=(u-c)/(u-c+(f-g)),t.copy(i).addScaledVector(Im,a);let d=1/(p+m+h);return o=m*d,a=h*d,t.copy(n).addScaledVector(Ho,o).addScaledVector(ko,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function kh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=Tf(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=kh(o,r,e+1/3),this.g=kh(o,r,e),this.b=kh(o,r,e-1/3)}return ct.toWorkingColorSpace(this,i),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=qg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Xo(e.r),this.g=Xo(e.g),this.b=Xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return ct.fromWorkingColorSpace(In.copy(this),e),Math.round(at(In.r*255,0,255))*65536+Math.round(at(In.g*255,0,255))*256+Math.round(at(In.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(In.copy(this),t);let n=In.r,i=In.g,r=In.b,o=Math.max(n,i,r),a=Math.min(n,i,r),A,l,c=(a+o)/2;if(a===o)A=0,l=0;else{let u=o-a;switch(l=c<=.5?u/(o+a):u/(2-o-a),o){case n:A=(i-r)/u+(i<r?6:0);break;case i:A=(r-n)/u+2;break;case r:A=(n-i)/u+4;break}A/=6}return e.h=A,e.s=l,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Pt){ct.fromWorkingColorSpace(In.copy(this),e);let t=In.r,n=In.g,i=In.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(Pl);let n=nA(ts.h,Pl.h,t),i=nA(ts.s,Pl.s,t),r=nA(ts.l,Pl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new We;We.NAMES=qg;var hv=0,ei=class extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=zs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Kl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Kl&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},di=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new z,Il=new ot,fv=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$l,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Il.fromBufferAttribute(this,t),Il.applyMatrix3(e),this.setXY(t,Il.x,Il.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$l&&(e.usage=this.usage),e}};var aA=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var AA=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gn=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dv=0,Ri=new Je,zh=new Nt,zo=new z,fi=new vn,$a=new vn,ln=new z,rn=class s extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ef(e)?AA:aA)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zo).negate(),this.translate(zo.x,zo.y,zo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$a.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(fi.min,$a.min),fi.expandByPoint(ln),ln.addVectors(fi.max,$a.max),fi.expandByPoint(ln)):(fi.expandByPoint($a.min),fi.expandByPoint($a.max))}fi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)ln.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],A=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)ln.fromBufferAttribute(a,l),A&&(zo.fromBufferAttribute(e,l),ln.add(zo)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],A=[];for(let C=0;C<n.count;C++)a[C]=new z,A[C]=new z;let l=new z,c=new z,u=new z,h=new ot,f=new ot,g=new ot,m=new z,p=new z;function d(C,M,x){l.fromBufferAttribute(n,C),c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),h.fromBufferAttribute(r,C),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),c.sub(l),u.sub(l),f.sub(h),g.sub(h);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(m.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(P),a[C].add(m),a[M].add(m),a[x].add(m),A[C].add(p),A[M].add(p),A[x].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,M=y.length;C<M;++C){let x=y[C],P=x.start,B=x.count;for(let L=P,N=P+B;L<N;L+=3)d(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new z,_=new z,b=new z,T=new z;function S(C){b.fromBufferAttribute(i,C),T.copy(b);let M=a[C];v.copy(M),v.sub(b.multiplyScalar(b.dot(M))).normalize(),_.crossVectors(T,M);let P=_.dot(A[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,M=y.length;C<M;++C){let x=y[C],P=x.start,B=x.count;for(let L=P,N=P+B;L<N;L+=3)S(e.getX(L+0)),S(e.getX(L+1)),S(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new z,r=new z,o=new z,a=new z,A=new z,l=new z,c=new z,u=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),m=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,p),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),a.fromBufferAttribute(n,g),A.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),a.add(c),A.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,A.x,A.y,A.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,A){let l=a.array,c=a.itemSize,u=a.normalized,h=new l.constructor(A.length*c),f=0,g=0;for(let m=0,p=A.length;m<p;m++){a.isInterleavedBufferAttribute?f=A[m]*a.data.stride+a.offset:f=A[m]*c;for(let d=0;d<c;d++)h[g++]=l[f++]}return new wt(h,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let A=i[a],l=e(A,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let A=[],l=r[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],f=e(h,n);A.push(f)}t.morphAttributes[a]=A}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let l=n[A];e.data.attributes[A]=l.toJSON(e.data)}let i={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];c.push(f.toJSON(e.data))}c.length>0&&(i[A]=c,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],u=r[l];for(let h=0,f=u.length;h<f;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dm=new Je,Os=new Ys,Dl=new Qn,Lm=new z,Ll=new z,Bl=new z,Nl=new z,Vh=new z,Ul=new z,Bm=new z,Ol=new z,At=class extends Nt{constructor(e=new rn,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ul.set(0,0,0);for(let A=0,l=r.length;A<l;A++){let c=a[A],u=r[A];c!==0&&(Vh.fromBufferAttribute(u,e),o?Ul.addScaledVector(Vh,c):Ul.addScaledVector(Vh.sub(t),c))}t.add(Ul)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Dl.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Dl,Lm)===null||Os.origin.distanceToSquared(Lm)>(e.far-e.near)**2))&&(Dm.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Dm),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=h.length;g<m;g++){let p=h[g],d=o[p.materialIndex],y=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,b=v;_<b;_+=3){let T=a.getX(_),S=a.getX(_+1),C=a.getX(_+2);i=Fl(this,d,e,n,l,c,u,T,S,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let p=g,d=m;p<d;p+=3){let y=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);i=Fl(this,o,e,n,l,c,u,y,v,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(A!==void 0)if(Array.isArray(o))for(let g=0,m=h.length;g<m;g++){let p=h[g],d=o[p.materialIndex],y=Math.max(p.start,f.start),v=Math.min(A.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,b=v;_<b;_+=3){let T=_,S=_+1,C=_+2;i=Fl(this,d,e,n,l,c,u,T,S,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),m=Math.min(A.count,f.start+f.count);for(let p=g,d=m;p<d;p+=3){let y=p,v=p+1,_=p+2;i=Fl(this,o,e,n,l,c,u,y,v,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function pv(s,e,t,n,i,r,o,a){let A;if(e.side===Mn?A=n.intersectTriangle(o,r,i,!0,a):A=n.intersectTriangle(i,r,o,e.side===zi,a),A===null)return null;Ol.copy(a),Ol.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ol);return l<t.near||l>t.far?null:{distance:l,point:Ol.clone(),object:s}}function Fl(s,e,t,n,i,r,o,a,A,l){s.getVertexPosition(a,Ll),s.getVertexPosition(A,Bl),s.getVertexPosition(l,Nl);let c=pv(s,e,t,n,Ll,Bl,Nl,Bm);if(c){let u=new z;is.getBarycoord(Bm,Ll,Bl,Nl,u),i&&(c.uv=is.getInterpolatedAttribute(i,a,A,l,u,new ot)),r&&(c.uv1=is.getInterpolatedAttribute(r,a,A,l,u,new ot)),o&&(c.normal=is.getInterpolatedAttribute(o,a,A,l,u,new z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:A,c:l,normal:new z,materialIndex:0};is.getNormal(Ll,Bl,Nl,h.normal),c.face=h,c.barycoord=u}return c}var ss=class s extends rn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let A=[],l=[],c=[],u=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(A),this.setAttribute("position",new gn(l,3)),this.setAttribute("normal",new gn(c,3)),this.setAttribute("uv",new gn(u,2));function g(m,p,d,y,v,_,b,T,S,C,M){let x=_/S,P=b/C,B=_/2,L=b/2,N=T/2,V=S+1,O=C+1,G=0,F=0,j=new z;for(let I=0;I<O;I++){let oe=I*P-L;for(let Re=0;Re<V;Re++){let Ce=Re*x-B;j[m]=Ce*y,j[p]=oe*v,j[d]=N,l.push(j.x,j.y,j.z),j[m]=0,j[p]=0,j[d]=T>0?1:-1,c.push(j.x,j.y,j.z),u.push(Re/S),u.push(1-I/C),G+=1}}for(let I=0;I<C;I++)for(let oe=0;oe<S;oe++){let Re=h+oe+V*I,Ce=h+oe+V*(I+1),W=h+(oe+1)+V*(I+1),K=h+(oe+1)+V*I;A.push(Re,Ce,K),A.push(Ce,W,K),F+=6}a.addGroup(f,F,M),f+=F,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function io(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Dn(s){let e={};for(let t=0;t<s.length;t++){let n=io(s[t]);for(let i in n)e[i]=n[i]}return e}function mv(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Rf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Yg={clone:io,merge:Dn},gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gv,this.fragmentShader=_v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},lA=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new z,Nm=new ot,Um=new ot,Jt=class extends lA{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tA*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(tA*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Nm,Um),t.subVectors(Um,Nm)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tA*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/A,t-=o.offsetY*n/l,i*=o.width/A,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vo=-90,Go=1,ec=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(Vo,Go,e,t);i.layers=this.layers,this.add(i);let r=new Jt(Vo,Go,e,t);r.layers=this.layers,this.add(r);let o=new Jt(Vo,Go,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Vo,Go,e,t);a.layers=this.layers,this.add(a);let A=new Jt(Vo,Go,e,t);A.layers=this.layers,this.add(A);let l=new Jt(Vo,Go,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,A]=t;for(let l of t)this.remove(l);if(e===ji)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===rA)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,A),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(u,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cA=class extends hn{constructor(e,t,n,i,r,o,a,A,l,c){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,n,i,r,o,a,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new cA(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ss(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Br});r.uniforms.tEquirect.value=t;let o=new At(i,r),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=un),new ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},cn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xv={type:"move"},Ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let m of e.hand.values()){let p=t.getJointPose(m,n),d=this._getHandJoint(l,m);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xv)))}return a!==null&&(a.visible=i!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var pi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$l,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wn=new z,Jo=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Om=new z,Fm=new pt,Hm=new pt,vv=new z,km=new Je,Hl=new z,Gh=new Qn,zm=new Je,Wh=new Ys,uA=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kh,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hl),this.boundingBox.expandByPoint(Hl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hl),this.boundingSphere.expandByPoint(Hl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gh.copy(this.boundingSphere),Gh.applyMatrix4(i),e.ray.intersectsSphere(Gh)!==!1&&(zm.copy(i).invert(),Wh.copy(e.ray).applyMatrix4(zm),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Fm.fromBufferAttribute(i.attributes.skinIndex,e),Hm.fromBufferAttribute(i.attributes.skinWeight,e),Om.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Hm.getComponent(r);if(o!==0){let a=Fm.getComponent(r);km.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(vv.copy(Om).applyMatrix4(km),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},jo=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zs=class extends hn{constructor(e=null,t=1,n=1,i,r,o,a,A,l=_n,c=_n,u,h){super(null,o,a,A,l,c,i,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vm=new Je,yv=new Je,hA=class s{constructor(e=[],t=[]){this.uuid=ki(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:yv;Vm.multiplyMatrices(a,t[r]),Vm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zs(t,e,e,_i,Ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new jo),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},os=class extends wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wo=new Je,Gm=new Je,kl=[],Wm=new vn,Mv=new Je,Ja=new At,ja=new Qn,fA=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Mv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wo),Wm.copy(e.boundingBox).applyMatrix4(Wo),this.boundingBox.union(Wm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wo),ja.copy(e.boundingSphere).applyMatrix4(Wo),this.boundingSphere.union(ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ja.geometry=this.geometry,Ja.material=this.material,Ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(n),e.ray.intersectsSphere(ja)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Wo),Gm.multiplyMatrices(n,Wo),Ja.matrixWorld=Gm,Ja.raycast(e,kl);for(let o=0,a=kl.length;o<a;o++){let A=kl[o];A.instanceId=r,A.object=this,t.push(A)}kl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(i*this.count),i,this.count,sa,Ii));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,A=i*e;r[A]=a,r.set(n,A+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xh=new z,Sv=new z,bv=new je,$i=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Xh.subVectors(n,t).cross(Sv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bv.getNormalMatrix(e),i=this.coplanarPoint(Xh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new Qn,zl=new z,Qo=class{constructor(e=new $i,t=new $i,n=new $i,i=new $i,r=new $i,o=new $i){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ji){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],A=i[3],l=i[4],c=i[5],u=i[6],h=i[7],f=i[8],g=i[9],m=i[10],p=i[11],d=i[12],y=i[13],v=i[14],_=i[15];if(n[0].setComponents(A-r,h-l,p-f,_-d).normalize(),n[1].setComponents(A+r,h+l,p+f,_+d).normalize(),n[2].setComponents(A+o,h+c,p+g,_+y).normalize(),n[3].setComponents(A-o,h-c,p-g,_-y).normalize(),n[4].setComponents(A-a,h-u,p-m,_-v).normalize(),t===ji)n[5].setComponents(A+a,h+u,p+m,_+v).normalize();else if(t===rA)n[5].setComponents(a,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zl.x=i.normal.x>0?e.max.x:e.min.x,zl.y=i.normal.y>0?e.max.y:e.min.y,zl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Rr=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new z,ic=new z,Xm=new Je,Qa=new Ys,Vl=new Qn,qh=new z,qm=new z,Ks=class extends Nt{constructor(e=new rn,t=new Rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)nc.fromBufferAttribute(t,i-1),ic.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=nc.distanceTo(ic);e.setAttribute("lineDistance",new gn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(i),Vl.radius+=r,e.ray.intersectsSphere(Vl)===!1)return;Xm.copy(i).invert(),Qa.copy(e.ray).applyMatrix4(Xm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),A=a*a,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let m=f,p=g-1;m<p;m+=l){let d=c.getX(m),y=c.getX(m+1),v=Gl(this,e,Qa,A,d,y,m);v&&t.push(v)}if(this.isLineLoop){let m=c.getX(g-1),p=c.getX(f),d=Gl(this,e,Qa,A,m,p,g-1);d&&t.push(d)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let m=f,p=g-1;m<p;m+=l){let d=Gl(this,e,Qa,A,m,m+1,m);d&&t.push(d)}if(this.isLineLoop){let m=Gl(this,e,Qa,A,g-1,f,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gl(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(nc.fromBufferAttribute(a,i),ic.fromBufferAttribute(a,r),t.distanceSqToSegment(nc,ic,qh,qm)>n)return;qh.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(qh);if(!(l<e.near||l>e.far))return{distance:l,point:qm.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Ym=new z,Zm=new z,as=class extends Ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ym.fromBufferAttribute(t,i),Zm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ym.distanceTo(Zm);e.setAttribute("lineDistance",new gn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},dA=class extends Ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ea=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Km=new Je,ef=new Ys,Wl=new Qn,Xl=new z,Cr=class extends Nt{constructor(e=new rn,t=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(i),Wl.radius+=r,e.ray.intersectsSphere(Wl)===!1)return;Km.copy(i).invert(),ef.copy(e.ray).applyMatrix4(Km);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),A=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=h,m=f;g<m;g++){let p=l.getX(g);Xl.fromBufferAttribute(u,p),$m(Xl,p,A,i,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=h,m=f;g<m;g++)Xl.fromBufferAttribute(u,g),$m(Xl,g,A,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $m(s,e,t,n,i,r,o){let a=ef.distanceSqToPoint(s);if(a<t){let A=new z;ef.closestPointToPoint(s,A),A.applyMatrix4(n);let l=i.ray.origin.distanceTo(A);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pA=class extends hn{constructor(e,t,n,i,r,o,a,A,l,c=ks){if(c!==ks&&c!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ks&&(n=cs),n===void 0&&c===Gs&&(n=no),super(null,i,r,o,a,A,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:_n,this.minFilter=A!==void 0?A:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var mA=class s extends rn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),A=Math.floor(i),l=a+1,c=A+1,u=e/a,h=t/A,f=[],g=[],m=[],p=[];for(let d=0;d<c;d++){let y=d*h-o;for(let v=0;v<l;v++){let _=v*u-r;g.push(_,-y,0),m.push(0,0,1),p.push(v/a),p.push(1-d/A)}}for(let d=0;d<A;d++)for(let y=0;y<a;y++){let v=y+l*d,_=y+l*(d+1),b=y+1+l*(d+1),T=y+1+l*d;f.push(v,_,T),f.push(_,b,T)}this.setIndex(f),this.setAttribute("position",new gn(g,3)),this.setAttribute("normal",new gn(m,3)),this.setAttribute("uv",new gn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ti=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sf,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ni=class extends ti{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rc=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ql(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Tv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Jm(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let A=0;A!==e;++A)i[o++]=s[a+A]}return i}function Zg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Pr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends Pr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],A=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=e,a=2*t-n;break;case jh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case Jh:o=e,A=2*n-t;break;case jh:o=1,A=n+i[1]-i[0];break;default:o=e-1,A=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(A-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),m=g*g,p=m*g,d=-h*p+2*h*m-h*g,y=(1+h)*p+(-1.5-2*h)*m+(-.5+h)*g+1,v=(-1-f)*p+(1.5+f)*m+.5*g,_=f*p-f*m;for(let b=0;b!==a;++b)r[b]=d*o[c+b]+y*o[l+b]+v*o[A+b]+_*o[u+b];return r}},ac=class extends Pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==a;++h)r[h]=o[l+h]*u+o[A+h]*c;return r}},Ac=class extends Pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},mi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ql(t,this.TimeBufferType),this.values=ql(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ql(e.times,Array),values:ql(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case Yl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,A),e=!1;break}if(o!==null&&o>A){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,A,o),e=!1;break}o=A}if(i!==void 0&&wv(i))for(let a=0,A=i.length;a!==A;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yl,r=e.length-1,o=1;for(let a=1;a<r;++a){let A=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(i)A=!0;else{let u=a*n,h=u-n,f=u+n;for(let g=0;g!==n;++g){let m=t[u+g];if(m!==t[h+g]||m!==t[f+g]){A=!0;break}}}if(A){if(a!==o){e[o]=e[a];let u=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,A=o*n,l=0;l!==n;++l)t[A+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Xs;var Ir=class extends mi{constructor(e,t,n){super(e,t,n)}};Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=Ws;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var gA=class extends mi{};gA.prototype.ValueTypeName="color";var tr=class extends mi{};tr.prototype.ValueTypeName="number";var lc=class extends Pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Ci.slerpFlat(r,0,o,l-a,o,l,A);return r}},nr=class extends mi{InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends mi{constructor(e,t,n){super(e,t,n)}};Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=Ws;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends mi{};ir.prototype.ValueTypeName="vector";var _A=class{constructor(e="",t=-1,n=[],i=Ig){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ki(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Rv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(mi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let A=[],l=[];A.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let c=Tv(A);A=Jm(A,1,c),l=Jm(l,1,c),!i&&A[0]===0&&(A.push(r),l.push(l[0])),o.push(new tr(".morphTargetInfluences["+t[a].name+"]",A,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,A=e.length;a<A;a++){let l=e[a],c=l.name.match(r);if(c&&c.length>1){let u=c[1],h=i[u];h||(i[u]=h=[]),h.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,h,f,g,m){if(f.length!==0){let p=[],d=[];Zg(f,p,d,g),p.length!==0&&m.push(new u(h,p,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,A=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let m=0;m<h[g].morphTargets.length;m++)f[h[g].morphTargets[m]]=-1;for(let m in f){let p=[],d=[];for(let y=0;y!==h[g].morphTargets.length;++y){let v=h[g];p.push(v.time),d.push(v.morphTarget===m?1:0)}i.push(new tr(".morphTargetInfluence["+m+"]",p,d))}A=f.length*o}else{let f=".bones["+t[u].name+"]";n(ir,f+".position",h,"pos",i),n(nr,f+".quaternion",h,"rot",i),n(ir,f+".scale",h,"scl",i)}}return i.length===0?null:new this(r,A,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Ev(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return tr;case"vector":case"vector2":case"vector3":case"vector4":return ir;case"color":return gA;case"quaternion":return nr;case"bool":case"boolean":return Ir;case"string":return Dr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Rv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ev(s.type);if(s.times===void 0){let t=[],n=[];Zg(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var wr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},cc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,A,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},Kg=new cc,rr=class{constructor(e){this.manager=e!==void 0?e:Kg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var br={},tf=class extends Error{constructor(e,t){super(e),this.response=t}},ta=class extends rr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=wr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(br[e]!==void 0){br[e].push({onLoad:t,onProgress:n,onError:i});return}br[e]=[],br[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,A=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=br[e],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,m=0,p=new ReadableStream({start(d){y();function y(){u.read().then(({done:v,value:_})=>{if(v)d.close();else{m+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:m,total:f});for(let T=0,S=c.length;T<S;T++){let C=c[T];C.onProgress&&C.onProgress(b)}d.enqueue(_),y()}},v=>{d.error(v)})}}});return new Response(p)}else throw new tf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(A){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{wr.add(e,l);let c=br[e];delete br[e];for(let u=0,h=c.length;u<h;u++){let f=c[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let c=br[e];if(c===void 0)throw this.manager.itemError(e),l;delete br[e];for(let u=0,h=c.length;u<h;u++){let f=c[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var uc=class extends rr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Yo("img");function A(){c(),wr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){c(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){a.removeEventListener("load",A,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var xA=class extends rr{constructor(e){super(e)}load(e,t,n,i){let r=new hn,o=new uc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},As=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$s=class extends As{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yh=new Je,jm=new z,Qm=new z,vA=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qo,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;jm.setFromMatrixPosition(e.matrixWorld),t.position.copy(jm),Qm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qm),t.updateMatrixWorld(),Yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nf=class extends vA{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=qs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},yA=class extends As{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new nf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},eg=new Je,eA=new z,Zh=new z,rf=class extends vA{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),eA.setFromMatrixPosition(e.matrixWorld),n.position.copy(eA),Zh.copy(n.position),Zh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zh),n.updateMatrixWorld(),i.makeTranslation(-eA.x,-eA.y,-eA.z),eg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eg)}},Js=class extends As{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gi=class extends lA{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,A=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,A=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sf=class extends vA{constructor(){super(new gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yn=class extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new sf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},MA=class extends As{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Lr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var SA=class extends rr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wr.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let A=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return wr.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),wr.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});wr.add(e,A),r.manager.itemStart(e)}};var hc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Cf="\\[\\]\\.:\\/",Cv=new RegExp("["+Cf+"]","g"),Pf="[^"+Cf+"]",Pv="[^"+Cf.replace("\\.","")+"]",Iv=/((?:WC+[\/:])*)/.source.replace("WC",Pf),Dv=/(WCOD+)?/.source.replace("WCOD",Pv),Lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pf),Bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pf),Nv=new RegExp("^"+Iv+Dv+Lv+Bv+"$"),Uv=["material","materials","bones","map"],of=class{constructor(e,t,n){let i=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cv,"")}static parseTrackName(e){let t=Nv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Uv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let A=n(a.children);if(A)return A}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=of;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $w=new Float32Array(1);function If(s,e,t,n){let i=Ov(n);switch(t){case mf:return s*e;case _f:return s*e;case xf:return s*e*2;case sa:return s*e/i.components*i.byteLength;case Tc:return s*e/i.components*i.byteLength;case vf:return s*e*2/i.components*i.byteLength;case Ec:return s*e*2/i.components*i.byteLength;case gf:return s*e*3/i.components*i.byteLength;case _i:return s*e*4/i.components*i.byteLength;case Rc:return s*e*4/i.components*i.byteLength;case wA:case TA:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case EA:case RA:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Dc:return Math.max(s,16)*Math.max(e,8)/4;case Cc:case Ic:return Math.max(s,8)*Math.max(e,8)/2;case Lc:case Bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case CA:case $c:case Jc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case yf:case jc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Qc:case eu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ov(s){switch(s){case or:case ff:return{byteLength:1,components:1};case ia:case df:case ra:return{byteLength:2,components:1};case bc:case wc:return{byteLength:2,components:4};case cs:case Sc:case Ii:return{byteLength:4,components:1};case pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function x_(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Hv(s){let e=new WeakMap;function t(a,A){let l=a.array,c=a.usage,u=l.byteLength,h=s.createBuffer();s.bindBuffer(A,h),s.bufferData(A,l,c),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,A,l){let c=A.array,u=A.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,c);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){let g=u[h],m=u[f];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++h,u[h]=m)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){let m=u[f];s.bufferSubData(l,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}A.clearUpdateRanges()}A.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let A=e.get(a);A&&(s.deleteBuffer(A.buffer),e.delete(a))}function o(a,A){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,A));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,A),l.version=a.version}}return{get:i,remove:r,update:o}}var kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zv=`#ifdef USE_ALPHAHASH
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
#endif`,Vv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qv=`#ifdef USE_AOMAP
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
#endif`,Yv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zv=`#ifdef USE_BATCHING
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
#endif`,Kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$v=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qv=`#ifdef USE_IRIDESCENCE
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
#endif`,ey=`#ifdef USE_BUMPMAP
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
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ay=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ly=`#define PI 3.141592653589793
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
} // validated`,cy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uy=`vec3 transformedNormal = objectNormal;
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
#endif`,hy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,my="gl_FragColor = linearToOutputTexel( gl_FragColor );",gy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_y=`#ifdef USE_ENVMAP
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
#endif`,xy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,by=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ey=`#ifdef USE_GRADIENTMAP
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
}`,Ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iy=`uniform bool receiveShadow;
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
#endif`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,By=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ny=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oy=`PhysicalMaterial material;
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
#endif`,Fy=`struct PhysicalMaterial {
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
}`,Hy=`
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
#endif`,ky=`#if defined( RE_IndirectDiffuse )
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
#endif`,zy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ky=`#if defined( USE_POINTS_UV )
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
#endif`,$y=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tM=`#ifdef USE_MORPHTARGETS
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
#endif`,nM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,AM=`#ifdef USE_NORMALMAP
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
#endif`,lM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_M=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bM=`float getShadowMask() {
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
}`,wM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,TM=`#ifdef USE_SKINNING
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
#endif`,EM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RM=`#ifdef USE_SKINNING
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
#endif`,CM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,PM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,IM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,LM=`#ifdef USE_TRANSMISSION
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
#endif`,BM=`#ifdef USE_TRANSMISSION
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
#endif`,NM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,HM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kM=`uniform sampler2D t2D;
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
}`,zM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,GM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XM=`#include <common>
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
}`,qM=`#if DEPTH_PACKING == 3200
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
}`,YM=`#define DISTANCE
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
}`,ZM=`#define DISTANCE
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
}`,KM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$M=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JM=`uniform float scale;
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
}`,jM=`uniform vec3 diffuse;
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
}`,QM=`#include <common>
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
}`,eS=`uniform vec3 diffuse;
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
}`,tS=`#define LAMBERT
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
}`,nS=`#define LAMBERT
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
}`,iS=`#define MATCAP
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
}`,rS=`#define MATCAP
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
}`,sS=`#define NORMAL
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
}`,oS=`#define NORMAL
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
}`,aS=`#define PHONG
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
}`,AS=`#define PHONG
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
}`,lS=`#define STANDARD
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
}`,cS=`#define STANDARD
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
}`,uS=`#define TOON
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
}`,hS=`#define TOON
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
}`,fS=`uniform float size;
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
}`,dS=`uniform vec3 diffuse;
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
}`,pS=`#include <common>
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
}`,mS=`uniform vec3 color;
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
}`,gS=`uniform float rotation;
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
}`,_S=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:kv,alphahash_pars_fragment:zv,alphamap_fragment:Vv,alphamap_pars_fragment:Gv,alphatest_fragment:Wv,alphatest_pars_fragment:Xv,aomap_fragment:qv,aomap_pars_fragment:Yv,batching_pars_vertex:Zv,batching_vertex:Kv,begin_vertex:$v,beginnormal_vertex:Jv,bsdfs:jv,iridescence_fragment:Qv,bumpmap_pars_fragment:ey,clipping_planes_fragment:ty,clipping_planes_pars_fragment:ny,clipping_planes_pars_vertex:iy,clipping_planes_vertex:ry,color_fragment:sy,color_pars_fragment:oy,color_pars_vertex:ay,color_vertex:Ay,common:ly,cube_uv_reflection_fragment:cy,defaultnormal_vertex:uy,displacementmap_pars_vertex:hy,displacementmap_vertex:fy,emissivemap_fragment:dy,emissivemap_pars_fragment:py,colorspace_fragment:my,colorspace_pars_fragment:gy,envmap_fragment:_y,envmap_common_pars_fragment:xy,envmap_pars_fragment:vy,envmap_pars_vertex:yy,envmap_physical_pars_fragment:Dy,envmap_vertex:My,fog_vertex:Sy,fog_pars_vertex:by,fog_fragment:wy,fog_pars_fragment:Ty,gradientmap_pars_fragment:Ey,lightmap_pars_fragment:Ry,lights_lambert_fragment:Cy,lights_lambert_pars_fragment:Py,lights_pars_begin:Iy,lights_toon_fragment:Ly,lights_toon_pars_fragment:By,lights_phong_fragment:Ny,lights_phong_pars_fragment:Uy,lights_physical_fragment:Oy,lights_physical_pars_fragment:Fy,lights_fragment_begin:Hy,lights_fragment_maps:ky,lights_fragment_end:zy,logdepthbuf_fragment:Vy,logdepthbuf_pars_fragment:Gy,logdepthbuf_pars_vertex:Wy,logdepthbuf_vertex:Xy,map_fragment:qy,map_pars_fragment:Yy,map_particle_fragment:Zy,map_particle_pars_fragment:Ky,metalnessmap_fragment:$y,metalnessmap_pars_fragment:Jy,morphinstance_vertex:jy,morphcolor_vertex:Qy,morphnormal_vertex:eM,morphtarget_pars_vertex:tM,morphtarget_vertex:nM,normal_fragment_begin:iM,normal_fragment_maps:rM,normal_pars_fragment:sM,normal_pars_vertex:oM,normal_vertex:aM,normalmap_pars_fragment:AM,clearcoat_normal_fragment_begin:lM,clearcoat_normal_fragment_maps:cM,clearcoat_pars_fragment:uM,iridescence_pars_fragment:hM,opaque_fragment:fM,packing:dM,premultiplied_alpha_fragment:pM,project_vertex:mM,dithering_fragment:gM,dithering_pars_fragment:_M,roughnessmap_fragment:xM,roughnessmap_pars_fragment:vM,shadowmap_pars_fragment:yM,shadowmap_pars_vertex:MM,shadowmap_vertex:SM,shadowmask_pars_fragment:bM,skinbase_vertex:wM,skinning_pars_vertex:TM,skinning_vertex:EM,skinnormal_vertex:RM,specularmap_fragment:CM,specularmap_pars_fragment:PM,tonemapping_fragment:IM,tonemapping_pars_fragment:DM,transmission_fragment:LM,transmission_pars_fragment:BM,uv_pars_fragment:NM,uv_pars_vertex:UM,uv_vertex:OM,worldpos_vertex:FM,background_vert:HM,background_frag:kM,backgroundCube_vert:zM,backgroundCube_frag:VM,cube_vert:GM,cube_frag:WM,depth_vert:XM,depth_frag:qM,distanceRGBA_vert:YM,distanceRGBA_frag:ZM,equirect_vert:KM,equirect_frag:$M,linedashed_vert:JM,linedashed_frag:jM,meshbasic_vert:QM,meshbasic_frag:eS,meshlambert_vert:tS,meshlambert_frag:nS,meshmatcap_vert:iS,meshmatcap_frag:rS,meshnormal_vert:sS,meshnormal_frag:oS,meshphong_vert:aS,meshphong_frag:AS,meshphysical_vert:lS,meshphysical_frag:cS,meshtoon_vert:uS,meshtoon_frag:hS,points_vert:fS,points_frag:dS,shadow_vert:pS,shadow_frag:mS,sprite_vert:gS,sprite_frag:_S},ve={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ar={basic:{uniforms:Dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new We(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Dn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Dn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new We(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Dn([ve.points,ve.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Dn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Dn([ve.common,ve.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Dn([ve.sprite,ve.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:Dn([ve.common,ve.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Dn([ve.lights,ve.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ar.physical={uniforms:Dn([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var tu={r:0,b:0,g:0},ro=new Vi,xS=new Je;function vS(s,e,t,n,i,r,o){let a=new We(0),A=r===!0?0:1,l,c,u=null,h=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function m(v){let _=!1,b=g(v);b===null?d(a,A):b&&b.isColor&&(d(b,1),_=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(v,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===bA)?(c===void 0&&(c=new At(new ss(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:io(ar.backgroundCube.uniforms),vertexShader:ar.backgroundCube.vertexShader,fragmentShader:ar.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ro.copy(_.backgroundRotation),ro.x*=-1,ro.y*=-1,ro.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xS.makeRotationFromEuler(ro)),c.material.toneMapped=ct.getTransfer(b.colorSpace)!==St,(u!==b||h!==b.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new At(new mA(2,2),new Xn({name:"BackgroundMaterial",uniforms:io(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ct.getTransfer(b.colorSpace)!==St,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,_){v.getRGB(tu,Rf(s)),n.buffers.color.setClear(tu.r,tu.g,tu.b,_,o)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),A=_,d(a,A)},getClearAlpha:function(){return A},setClearAlpha:function(v){A=v,d(a,A)},render:m,addToRenderList:p,dispose:y}}function yS(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(x,P,B,L,N){let V=!1,O=u(L,B,P);r!==O&&(r=O,l(r.object)),V=f(x,L,B,N),V&&g(x,L,B,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(x,P,B,L),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function A(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function c(x){return s.deleteVertexArray(x)}function u(x,P,B){let L=B.wireframe===!0,N=n[x.id];N===void 0&&(N={},n[x.id]=N);let V=N[P.id];V===void 0&&(V={},N[P.id]=V);let O=V[L];return O===void 0&&(O=h(A()),V[L]=O),O}function h(x){let P=[],B=[],L=[];for(let N=0;N<t;N++)P[N]=0,B[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:L,object:x,attributes:{},index:null}}function f(x,P,B,L){let N=r.attributes,V=P.attributes,O=0,G=B.getAttributes();for(let F in G)if(G[F].location>=0){let I=N[F],oe=V[F];if(oe===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor)),I===void 0||I.attribute!==oe||oe&&I.data!==oe.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function g(x,P,B,L){let N={},V=P.attributes,O=0,G=B.getAttributes();for(let F in G)if(G[F].location>=0){let I=V[F];I===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(I=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(I=x.instanceColor));let oe={};oe.attribute=I,I&&I.data&&(oe.data=I.data),N[F]=oe,O++}r.attributes=N,r.attributesNum=O,r.index=L}function m(){let x=r.newAttributes;for(let P=0,B=x.length;P<B;P++)x[P]=0}function p(x){d(x,0)}function d(x,P){let B=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;B[x]=1,L[x]===0&&(s.enableVertexAttribArray(x),L[x]=1),N[x]!==P&&(s.vertexAttribDivisor(x,P),N[x]=P)}function y(){let x=r.newAttributes,P=r.enabledAttributes;for(let B=0,L=P.length;B<L;B++)P[B]!==x[B]&&(s.disableVertexAttribArray(B),P[B]=0)}function v(x,P,B,L,N,V,O){O===!0?s.vertexAttribIPointer(x,P,B,N,V):s.vertexAttribPointer(x,P,B,L,N,V)}function _(x,P,B,L){m();let N=L.attributes,V=B.getAttributes(),O=P.defaultAttributeValues;for(let G in V){let F=V[G];if(F.location>=0){let j=N[G];if(j===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(j=x.instanceColor)),j!==void 0){let I=j.normalized,oe=j.itemSize,Re=e.get(j);if(Re===void 0)continue;let Ce=Re.buffer,W=Re.type,K=Re.bytesPerElement,ie=W===s.INT||W===s.UNSIGNED_INT||j.gpuType===Sc;if(j.isInterleavedBufferAttribute){let ne=j.data,ge=ne.stride,Le=j.offset;if(ne.isInstancedInterleavedBuffer){for(let Te=0;Te<F.locationSize;Te++)d(F.location+Te,ne.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Te=0;Te<F.locationSize;Te++)p(F.location+Te);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let Te=0;Te<F.locationSize;Te++)v(F.location+Te,oe/F.locationSize,W,I,ge*K,(Le+oe/F.locationSize*Te)*K,ie)}else{if(j.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)d(F.location+ne,j.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ne=0;ne<F.locationSize;ne++)p(F.location+ne);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let ne=0;ne<F.locationSize;ne++)v(F.location+ne,oe/F.locationSize,W,I,oe*K,oe/F.locationSize*ne*K,ie)}}else if(O!==void 0){let I=O[G];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv(F.location,I);break;case 3:s.vertexAttrib3fv(F.location,I);break;case 4:s.vertexAttrib4fv(F.location,I);break;default:s.vertexAttrib1fv(F.location,I)}}}}y()}function b(){C();for(let x in n){let P=n[x];for(let B in P){let L=P[B];for(let N in L)c(L[N].object),delete L[N];delete P[B]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;let P=n[x.id];for(let B in P){let L=P[B];for(let N in L)c(L[N].object),delete L[N];delete P[B]}delete n[x.id]}function S(x){for(let P in n){let B=n[P];if(B[x.id]===void 0)continue;let L=B[x.id];for(let N in L)c(L[N].object),delete L[N];delete B[x.id]}}function C(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:m,enableAttribute:p,disableUnusedAttributes:y}}function MS(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,n,1)}function A(l,c,u,h){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],c[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,c,0,h,0,u);let g=0;for(let m=0;m<u;m++)g+=c[m]*h[m];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=A}function SS(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==_i&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let C=S===ra&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==or&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ii&&!C)}function A(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=A(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:T}}function bS(s){let e=this,t=null,n=0,i=!1,r=!1,o=new $i,a=new je,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||i;return i=h,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let g=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?c(null):l();else{let y=r?0:n,v=y*4,_=d.clippingState||null;A.value=_,_=c(g,h,v,f);for(let b=0;b!==v;++b)_[b]=t[b];d.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function l(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,h,f,g){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=A.value,g!==!0||p===null){let d=f+m*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let v=0,_=f;v!==m;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}A.value=p,A.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}function wS(s){let e=new WeakMap;function t(o,a){return a===vc?o.mapping=Qs:a===yc&&(o.mapping=eo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vc||a===yc)if(e.has(o)){let A=e.get(o).texture;return t(A,o.mapping)}else{let A=o.image;if(A&&A.height>0){let l=new tc(A.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let A=e.get(a);A!==void 0&&(e.delete(a),A.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Aa=4,$g=[.125,.215,.35,.446,.526,.582],ao=20,Df=new gi,Jg=new We,Lf=null,Bf=0,Nf=0,Uf=!1,oo=(1+Math.sqrt(5))/2,aa=1/oo,jg=[new z(-oo,aa,0),new z(oo,aa,0),new z(-aa,0,oo),new z(aa,0,oo),new z(0,oo,-aa),new z(0,oo,aa),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],TS=new z,ca=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=TS}=r;Lf=this._renderer.getRenderTarget(),Bf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),Uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let A=this._allocateTargets();return A.depthBuffer=!0,this._sceneToCubeUV(e,n,i,A,a),t>0&&this._blur(A,0,0,t),this._applyPMREM(A),this._cleanup(A),A}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=t_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lf,Bf,Nf),this._renderer.xr.enabled=Uf,e.scissorTest=!1,nu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lf=this._renderer.getRenderTarget(),Bf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),Uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:ra,format:_i,colorSpace:xn,depthBuffer:!1},i=Qg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qg(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ES(r)),this._blurMaterial=RS(r,e,t)}return i}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Df)}_sceneToCubeUV(e,t,n,i,r){let A=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Jg),u.toneMapping=Nr,u.autoClear=!1;let g=new di({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),m=new At(new ss,g),p=!1,d=e.background;d?d.isColor&&(g.color.copy(d),e.background=null,p=!0):(g.color.copy(Jg),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(A.up.set(0,l[y],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x+c[y],r.y,r.z)):v===1?(A.up.set(0,0,l[y]),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y+c[y],r.z)):(A.up.set(0,l[y],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y,r.z+c[y]));let _=this._cubeSize;nu(i,v*_,y>2?_:0,_,_),u.setRenderTarget(i),p&&u.render(m,A),u.render(e,A)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Qs||e.mapping===eo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=t_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=e_());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let A=this._cubeSize;nu(t,0,0,3*A,2*A),n.setRenderTarget(t),n.render(o,Df)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jg[(i-r-1)%jg.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let A=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new At(this._lodPlanes[i],l),h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ao-1),m=r/g,p=isFinite(r)?1+Math.floor(c*m):ao;p>ao&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ao}`);let d=[],y=0;for(let S=0;S<ao;++S){let C=S/m,M=Math.exp(-C*C/2);d.push(M),S===0?y+=M:S<p&&(y+=2*M)}for(let S=0;S<d.length;S++)d[S]=d[S]/y;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;let _=this._sizeLods[i],b=3*_*(i>v-Aa?i-v+Aa:0),T=4*(this._cubeSize-_);nu(t,b,T,3*_,2*_),A.setRenderTarget(t),A.render(u,Df)}};function ES(s){let e=[],t=[],n=[],i=s,r=s-Aa+1+$g.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let A=1/a;o>s-Aa?A=$g[o-s+Aa-1]:o===0&&(A=0),n.push(A);let l=1/(a-2),c=-l,u=1+l,h=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,m=3,p=2,d=1,y=new Float32Array(m*g*f),v=new Float32Array(p*g*f),_=new Float32Array(d*g*f);for(let T=0;T<f;T++){let S=T%3*2/3-1,C=T>2?0:-1,M=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];y.set(M,m*g*T),v.set(h,p*g*T);let x=[T,T,T,T,T,T];_.set(x,d*g*T)}let b=new rn;b.setAttribute("position",new wt(y,m)),b.setAttribute("uv",new wt(v,p)),b.setAttribute("faceIndex",new wt(_,d)),e.push(b),i>Aa&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qg(s,e,t){let n=new er(s,e,t);return n.texture.mapping=bA,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nu(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function RS(s,e,t){let n=new Float32Array(ao),i=new z(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:ao,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qf(),fragmentShader:`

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
		`,blending:Br,depthTest:!1,depthWrite:!1})}function e_(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qf(),fragmentShader:`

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
		`,blending:Br,depthTest:!1,depthWrite:!1})}function t_(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Br,depthTest:!1,depthWrite:!1})}function qf(){return`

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
	`}function CS(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let A=a.mapping,l=A===vc||A===yc,c=A===Qs||A===eo;if(l||c){let u=e.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new ca(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||c&&f&&i(f)?(t===null&&(t=new ca(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let A=0,l=6;for(let c=0;c<l;c++)a[c]!==void 0&&A++;return A===l}function r(a){let A=a.target;A.removeEventListener("dispose",r);let l=e.get(A);l!==void 0&&(e.delete(A),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function PS(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&us("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function IS(s,e,t,n){let i={},r=new WeakMap;function o(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function A(u){let h=u.attributes;for(let f in h)e.update(h[f],s.ARRAY_BUFFER)}function l(u){let h=[],f=u.index,g=u.attributes.position,m=0;if(f!==null){let y=f.array;m=f.version;for(let v=0,_=y.length;v<_;v+=3){let b=y[v+0],T=y[v+1],S=y[v+2];h.push(b,T,T,S,S,b)}}else if(g!==void 0){let y=g.array;m=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let b=v+0,T=v+1,S=v+2;h.push(b,T,T,S,S,b)}}else return;let p=new(Ef(h)?AA:aA)(h,1);p.version=m;let d=r.get(u);d&&e.remove(d),r.set(u,p)}function c(u){let h=r.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:A,getWireframeAttribute:c}}function DS(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function A(h,f){s.drawElements(n,f,r,h*o),t.update(f,n,1)}function l(h,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,h*o,g),t.update(f,n,g))}function c(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let p=0;for(let d=0;d<g;d++)p+=f[d];t.update(p,n,1)}function u(h,f,g,m){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)l(h[d]/o,f[d],m[d]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,m,0,g);let d=0;for(let y=0;y<g;y++)d+=f[y]*m[y];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=A,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function LS(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function BS(s,e,t){let n=new WeakMap,i=new pt;function r(o,a,A){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(a);if(h===void 0||h.count!==u){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let _=a.attributes.position.count*v,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*b*4*u),S=new sA(T,_,b,u);S.type=Ii,S.needsUpdate=!0;let C=v*4;for(let x=0;x<u;x++){let P=p[x],B=d[x],L=y[x],N=_*b*4*x;for(let V=0;V<P.count;V++){let O=V*C;f===!0&&(i.fromBufferAttribute(P,V),T[N+O+0]=i.x,T[N+O+1]=i.y,T[N+O+2]=i.z,T[N+O+3]=0),g===!0&&(i.fromBufferAttribute(B,V),T[N+O+4]=i.x,T[N+O+5]=i.y,T[N+O+6]=i.z,T[N+O+7]=0),m===!0&&(i.fromBufferAttribute(L,V),T[N+O+8]=i.x,T[N+O+9]=i.y,T[N+O+10]=i.z,T[N+O+11]=L.itemSize===4?i.w:1)}}h={count:u,texture:S,size:new ot(_,b)},n.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let g=a.morphTargetsRelative?1:1-f;A.getUniforms().setValue(s,"morphTargetBaseInfluence",g),A.getUniforms().setValue(s,"morphTargetInfluences",l)}A.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),A.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function NS(s,e,t,n){let i=new WeakMap;function r(A){let l=n.render.frame,c=A.geometry,u=e.get(A,c);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),A.isInstancedMesh&&(A.hasEventListener("dispose",a)===!1&&A.addEventListener("dispose",a),i.get(A)!==l&&(t.update(A.instanceMatrix,s.ARRAY_BUFFER),A.instanceColor!==null&&t.update(A.instanceColor,s.ARRAY_BUFFER),i.set(A,l))),A.isSkinnedMesh){let h=A.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return u}function o(){i=new WeakMap}function a(A){let l=A.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var v_=new hn,n_=new pA(1,1),y_=new sA,M_=new Ql,S_=new cA,i_=[],r_=[],s_=new Float32Array(16),o_=new Float32Array(9),a_=new Float32Array(4);function ua(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=i_[i];if(r===void 0&&(r=new Float32Array(i),i_[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function on(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ru(s,e){let t=r_[e];t===void 0&&(t=new Int32Array(e),r_[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function US(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function OS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),on(t,e)}}function FS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),on(t,e)}}function HS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),on(t,e)}}function kS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;a_.set(n),s.uniformMatrix2fv(this.addr,!1,a_),on(t,n)}}function zS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;o_.set(n),s.uniformMatrix3fv(this.addr,!1,o_),on(t,n)}}function VS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;s_.set(n),s.uniformMatrix4fv(this.addr,!1,s_),on(t,n)}}function GS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function WS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),on(t,e)}}function XS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),on(t,e)}}function qS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),on(t,e)}}function YS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ZS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),on(t,e)}}function KS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),on(t,e)}}function $S(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),on(t,e)}}function JS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(n_.compareFunction=bf,r=n_):r=v_,t.setTexture2D(e||r,i)}function jS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||M_,i)}function QS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||S_,i)}function eb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||y_,i)}function tb(s){switch(s){case 5126:return US;case 35664:return OS;case 35665:return FS;case 35666:return HS;case 35674:return kS;case 35675:return zS;case 35676:return VS;case 5124:case 35670:return GS;case 35667:case 35671:return WS;case 35668:case 35672:return XS;case 35669:case 35673:return qS;case 5125:return YS;case 36294:return ZS;case 36295:return KS;case 36296:return $S;case 35678:case 36198:case 36298:case 36306:case 35682:return JS;case 35679:case 36299:case 36307:return jS;case 35680:case 36300:case 36308:case 36293:return QS;case 36289:case 36303:case 36311:case 36292:return eb}}function nb(s,e){s.uniform1fv(this.addr,e)}function ib(s,e){let t=ua(e,this.size,2);s.uniform2fv(this.addr,t)}function rb(s,e){let t=ua(e,this.size,3);s.uniform3fv(this.addr,t)}function sb(s,e){let t=ua(e,this.size,4);s.uniform4fv(this.addr,t)}function ob(s,e){let t=ua(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ab(s,e){let t=ua(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ab(s,e){let t=ua(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function lb(s,e){s.uniform1iv(this.addr,e)}function cb(s,e){s.uniform2iv(this.addr,e)}function ub(s,e){s.uniform3iv(this.addr,e)}function hb(s,e){s.uniform4iv(this.addr,e)}function fb(s,e){s.uniform1uiv(this.addr,e)}function db(s,e){s.uniform2uiv(this.addr,e)}function pb(s,e){s.uniform3uiv(this.addr,e)}function mb(s,e){s.uniform4uiv(this.addr,e)}function gb(s,e,t){let n=this.cache,i=e.length,r=ru(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||v_,r[o])}function _b(s,e,t){let n=this.cache,i=e.length,r=ru(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||M_,r[o])}function xb(s,e,t){let n=this.cache,i=e.length,r=ru(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||S_,r[o])}function vb(s,e,t){let n=this.cache,i=e.length,r=ru(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||y_,r[o])}function yb(s){switch(s){case 5126:return nb;case 35664:return ib;case 35665:return rb;case 35666:return sb;case 35674:return ob;case 35675:return ab;case 35676:return Ab;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return ub;case 35669:case 35673:return hb;case 5125:return fb;case 36294:return db;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return xb;case 36289:case 36303:case 36311:case 36292:return vb}}var Ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tb(t.type)}},Hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yb(t.type)}},kf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Of=/(\w+)(\])?(\[|\.)?/g;function A_(s,e){s.seq.push(e),s.map[e.id]=e}function Mb(s,e,t){let n=s.name,i=n.length;for(Of.lastIndex=0;;){let r=Of.exec(n),o=Of.lastIndex,a=r[1],A=r[2]==="]",l=r[3];if(A&&(a=a|0),l===void 0||l==="["&&o+2===i){A_(t,l===void 0?new Ff(a,s,e):new Hf(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new kf(a),A_(t,u)),t=u}}}var la=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Mb(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(e,A.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function l_(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Sb=37297,bb=0;function wb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var c_=new je;function Tb(s){ct._getMatrix(c_,ct.workingColorSpace,s);let e=`mat3( ${c_.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(s)){case iA:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function u_(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+wb(s.getShaderSource(e),o)}else return i}function Eb(s,e){let t=Tb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rb(s,e){let t;switch(e){case bg:t="Linear";break;case wg:t="Reinhard";break;case Tg:t="Cineon";break;case ls:t="ACESFilmic";break;case Rg:t="AgX";break;case Cg:t="Neutral";break;case Eg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var iu=new z;function Cb(){ct.getLuminanceCoefficients(iu);let s=iu.x.toFixed(4),e=iu.y.toFixed(4),t=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(IA).join(`
`)}function Ib(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Db(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function IA(s){return s!==""}function h_(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function f_(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function zf(s){return s.replace(Lb,Nb)}var Bb=new Map;function Nb(s,e){let t=nt[e];if(t===void 0){let n=Bb.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zf(t)}var Ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d_(s){return s.replace(Ub,Ob)}function Ob(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function p_(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Fb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Af?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ig?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===sr&&(e="SHADOWMAP_TYPE_VSM"),e}function Hb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qs:case eo:e="ENVMAP_TYPE_CUBE";break;case bA:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kb(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case eo:e="ENVMAP_MODE_REFRACTION";break}return e}function zb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case uf:e="ENVMAP_BLENDING_MULTIPLY";break;case Mg:e="ENVMAP_BLENDING_MIX";break;case Sg:e="ENVMAP_BLENDING_ADD";break}return e}function Vb(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gb(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,A=Fb(t),l=Hb(t),c=kb(t),u=zb(t),h=Vb(t),f=Pb(t),g=Ib(r),m=i.createProgram(),p,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(IA).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(IA).join(`
`),d.length>0&&(d+=`
`)):(p=[p_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(IA).join(`
`),d=[p_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nr?"#define TONE_MAPPING":"",t.toneMapping!==Nr?nt.tonemapping_pars_fragment:"",t.toneMapping!==Nr?Rb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Eb("linearToOutputTexel",t.outputColorSpace),Cb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(IA).join(`
`)),o=zf(o),o=h_(o,t),o=f_(o,t),a=zf(a),a=h_(a,t),a=f_(a,t),o=d_(o),a=d_(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=y+p+o,_=y+d+a,b=l_(i,i.VERTEX_SHADER,v),T=l_(i,i.FRAGMENT_SHADER,_);i.attachShader(m,b),i.attachShader(m,T),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(P){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(b).trim(),N=i.getShaderInfoLog(T).trim(),V=!0,O=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,b,T);else{let G=u_(i,b,"vertex"),F=u_(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+G+`
`+F)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(L===""||N==="")&&(O=!1);O&&(P.diagnostics={runnable:V,programLog:B,vertexShader:{log:L,prefix:p},fragmentShader:{log:N,prefix:d}})}i.deleteShader(b),i.deleteShader(T),C=new la(i,m),M=Db(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(m,Sb)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}var Wb=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gf(e),t.set(e,n)),n}},Gf=class{constructor(e){this.id=Wb++,this.code=e,this.usedTimes=0}};function Xb(s,e,t,n,i,r,o){let a=new oA,A=new Vf,l=new Set,c=[],u=i.logarithmicDepthBuffer,h=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,x,P,B,L){let N=B.fog,V=L.geometry,O=M.isMeshStandardMaterial?B.environment:null,G=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),F=G&&G.mapping===bA?G.image.height:null,j=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let I=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,oe=I!==void 0?I.length:0,Re=0;V.morphAttributes.position!==void 0&&(Re=1),V.morphAttributes.normal!==void 0&&(Re=2),V.morphAttributes.color!==void 0&&(Re=3);let Ce,W,K,ie;if(j){let ye=ar[j];Ce=ye.vertexShader,W=ye.fragmentShader}else Ce=M.vertexShader,W=M.fragmentShader,A.update(M),K=A.getVertexShaderID(M),ie=A.getFragmentShaderID(M);let ne=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),Le=L.isInstancedMesh===!0,Te=L.isBatchedMesh===!0,Be=!!M.map,qe=!!M.matcap,he=!!G,D=!!M.aoMap,vt=!!M.lightMap,ke=!!M.bumpMap,X=!!M.normalMap,Se=!!M.displacementMap,de=!!M.emissiveMap,ae=!!M.metalnessMap,R=!!M.roughnessMap,w=M.anisotropy>0,q=M.clearcoat>0,ee=M.dispersion>0,Q=M.iridescence>0,J=M.sheen>0,ce=M.transmission>0,Ae=w&&!!M.anisotropyMap,pe=q&&!!M.clearcoatMap,Ze=q&&!!M.clearcoatNormalMap,se=q&&!!M.clearcoatRoughnessMap,le=Q&&!!M.iridescenceMap,Fe=Q&&!!M.iridescenceThicknessMap,Oe=J&&!!M.sheenColorMap,Me=J&&!!M.sheenRoughnessMap,Qe=!!M.specularMap,Ve=!!M.specularColorMap,ht=!!M.specularIntensityMap,U=ce&&!!M.transmissionMap,fe=ce&&!!M.thicknessMap,$=!!M.gradientMap,te=!!M.alphaMap,ue=M.alphaTest>0,me=!!M.alphaHash,Ge=!!M.extensions,ft=Nr;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ft=s.toneMapping);let Ht={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:Ce,fragmentShader:W,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:ie,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Te,batchingColor:Te&&L._colorsTexture!==null,instancing:Le,instancingColor:Le&&L.instanceColor!==null,instancingMorph:Le&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ne===null?s.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:xn,alphaToCoverage:!!M.alphaToCoverage,map:Be,matcap:qe,envMap:he,envMapMode:he&&G.mapping,envMapCubeUVHeight:F,aoMap:D,lightMap:vt,bumpMap:ke,normalMap:X,displacementMap:h&&Se,emissiveMap:de,normalMapObjectSpace:X&&M.normalMapType===Bg,normalMapTangentSpace:X&&M.normalMapType===Sf,metalnessMap:ae,roughnessMap:R,anisotropy:w,anisotropyMap:Ae,clearcoat:q,clearcoatMap:pe,clearcoatNormalMap:Ze,clearcoatRoughnessMap:se,dispersion:ee,iridescence:Q,iridescenceMap:le,iridescenceThicknessMap:Fe,sheen:J,sheenColorMap:Oe,sheenRoughnessMap:Me,specularMap:Qe,specularColorMap:Ve,specularIntensityMap:ht,transmission:ce,transmissionMap:U,thicknessMap:fe,gradientMap:$,opaque:M.transparent===!1&&M.blending===zs&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:ue,alphaHash:me,combine:M.combine,mapUv:Be&&m(M.map.channel),aoMapUv:D&&m(M.aoMap.channel),lightMapUv:vt&&m(M.lightMap.channel),bumpMapUv:ke&&m(M.bumpMap.channel),normalMapUv:X&&m(M.normalMap.channel),displacementMapUv:Se&&m(M.displacementMap.channel),emissiveMapUv:de&&m(M.emissiveMap.channel),metalnessMapUv:ae&&m(M.metalnessMap.channel),roughnessMapUv:R&&m(M.roughnessMap.channel),anisotropyMapUv:Ae&&m(M.anisotropyMap.channel),clearcoatMapUv:pe&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Me&&m(M.sheenRoughnessMap.channel),specularMapUv:Qe&&m(M.specularMap.channel),specularColorMapUv:Ve&&m(M.specularColorMap.channel),specularIntensityMapUv:ht&&m(M.specularIntensityMap.channel),transmissionMapUv:U&&m(M.transmissionMap.channel),thicknessMapUv:fe&&m(M.thicknessMap.channel),alphaMapUv:te&&m(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(X||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Be||te),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Re,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ft,decodeVideoTexture:Be&&M.map.isVideoTexture===!0&&ct.getTransfer(M.map.colorSpace)===St,decodeVideoTextureEmissive:de&&M.emissiveMap.isVideoTexture===!0&&ct.getTransfer(M.emissiveMap.colorSpace)===St,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pi,flipSided:M.side===Mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ge&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&M.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function d(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)x.push(P),x.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(x,M),v(x,M),x.push(s.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function y(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function v(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let x=g[M.type],P;if(x){let B=ar[x];P=Yg.clone(B.uniforms)}else P=M.uniforms;return P}function b(M,x){let P;for(let B=0,L=c.length;B<L;B++){let N=c[B];if(N.cacheKey===x){P=N,++P.usedTimes;break}}return P===void 0&&(P=new Gb(s,x,M,r),c.push(P)),P}function T(M){if(--M.usedTimes===0){let x=c.indexOf(M);c[x]=c[c.length-1],c.pop(),M.destroy()}}function S(M){A.remove(M)}function C(){A.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:S,programs:c,dispose:C}}function qb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,A){s.get(o)[a]=A}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Yb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function m_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function g_(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,h,f,g,m,p){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:m,group:p},s[e]=d):(d.id=u.id,d.object=u,d.geometry=h,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=m,d.group=p),e++,d}function a(u,h,f,g,m,p){let d=o(u,h,f,g,m,p);f.transmission>0?n.push(d):f.transparent===!0?i.push(d):t.push(d)}function A(u,h,f,g,m,p){let d=o(u,h,f,g,m,p);f.transmission>0?n.unshift(d):f.transparent===!0?i.unshift(d):t.unshift(d)}function l(u,h){t.length>1&&t.sort(u||Yb),n.length>1&&n.sort(h||m_),i.length>1&&i.sort(h||m_)}function c(){for(let u=e,h=s.length;u<h;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:A,finish:c,sort:l}}function Zb(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new g_,s.set(n,[o])):i>=r.length?(o=new g_,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Kb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new We};break;case"SpotLight":t={position:new z,direction:new z,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function $b(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Jb=0;function jb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Qb(s){let e=new Kb,t=$b(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let i=new z,r=new Je,o=new Je;function a(l){let c=0,u=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,m=0,p=0,d=0,y=0,v=0,_=0,b=0,T=0,S=0;l.sort(jb);for(let M=0,x=l.length;M<x;M++){let P=l[M],B=P.color,L=P.intensity,N=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=B.r*L,u+=B.g*L,h+=B.b*L;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],L);S++}else if(P.isDirectionalLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,F=t.get(P);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=O,f++}else if(P.isSpotLight){let O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(B).multiplyScalar(L),O.distance=N,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[m]=O;let G=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,G.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[m]=G.matrix,P.castShadow){let F=t.get(P);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.spotShadow[m]=F,n.spotShadowMap[m]=V,_++}m++}else if(P.isRectAreaLight){let O=e.get(P);O.color.copy(B).multiplyScalar(L),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=O,p++}else if(P.isPointLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let G=P.shadow,F=t.get(P);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=O,g++}else if(P.isHemisphereLight){let O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(L),O.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[d]=O,d++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=h;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==m||C.rectAreaLength!==p||C.hemiLength!==d||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=m,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,C.directionalLength=f,C.pointLength=g,C.spotLength=m,C.rectAreaLength=p,C.hemiLength=d,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=S,n.version=Jb++)}function A(l,c){let u=0,h=0,f=0,g=0,m=0,p=c.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let v=l[d];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),h++}else if(v.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),m++}}}return{setup:a,setupView:A,state:n}}function __(s){let e=new Qb(s),t=[],n=[];function i(c){l.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function A(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:A,pushLight:r,pushShadow:o}}function ew(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new __(s),e.set(i,[a])):r>=o.length?(a=new __(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var tw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nw=`uniform sampler2D shadow_pass;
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
}`;function iw(s,e,t){let n=new Qo,i=new ot,r=new ot,o=new pt,a=new rc({depthPacking:Lg}),A=new sc,l={},c=t.maxTextureSize,u={[zi]:Mn,[Mn]:zi,[Pi]:Pi},h=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:tw,fragmentShader:nw}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new At(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Af;let d=this.type;this.render=function(T,S,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let M=s.getRenderTarget(),x=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Br),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=d!==sr&&this.type===sr,N=d===sr&&this.type!==sr;for(let V=0,O=T.length;V<O;V++){let G=T[V],F=G.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let j=F.getFrameExtents();if(i.multiply(j),r.copy(F.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/j.x),i.x=r.x*j.x,F.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/j.y),i.y=r.y*j.y,F.mapSize.y=r.y)),F.map===null||L===!0||N===!0){let oe=this.type!==sr?{minFilter:_n,magFilter:_n}:{};F.map!==null&&F.map.dispose(),F.map=new er(i.x,i.y,oe),F.map.texture.name=G.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let I=F.getViewportCount();for(let oe=0;oe<I;oe++){let Re=F.getViewport(oe);o.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),B.viewport(o),F.updateMatrices(G,oe),n=F.getFrustum(),_(S,C,F.camera,G,this.type)}F.isPointLightShadow!==!0&&this.type===sr&&y(F,C),F.needsUpdate=!1}d=this.type,p.needsUpdate=!1,s.setRenderTarget(M,x,P)};function y(T,S){let C=e.update(m);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new er(i.x,i.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(S,null,C,h,m,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(S,null,C,f,m,null)}function v(T,S,C,M){let x=null,P=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)x=P;else if(x=C.isPointLight===!0?A:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let B=x.uuid,L=S.uuid,N=l[B];N===void 0&&(N={},l[B]=N);let V=N[L];V===void 0&&(V=x.clone(),N[L]=V,S.addEventListener("dispose",b)),x=V}if(x.visible=S.visible,x.wireframe=S.wireframe,M===sr?x.side=S.shadowSide!==null?S.shadowSide:S.side:x.side=S.shadowSide!==null?S.shadowSide:u[S.side],x.alphaMap=S.alphaMap,x.alphaTest=S.alphaTest,x.map=S.map,x.clipShadows=S.clipShadows,x.clippingPlanes=S.clippingPlanes,x.clipIntersection=S.clipIntersection,x.displacementMap=S.displacementMap,x.displacementScale=S.displacementScale,x.displacementBias=S.displacementBias,x.wireframeLinewidth=S.wireframeLinewidth,x.linewidth=S.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let B=s.properties.get(x);B.light=C}return x}function _(T,S,C,M,x){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===sr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let L=e.update(T),N=T.material;if(Array.isArray(N)){let V=L.groups;for(let O=0,G=V.length;O<G;O++){let F=V[O],j=N[F.materialIndex];if(j&&j.visible){let I=v(T,j,M,x);T.onBeforeShadow(s,T,S,C,L,I,F),s.renderBufferDirect(C,null,L,I,T,F),T.onAfterShadow(s,T,S,C,L,I,F)}}}else if(N.visible){let V=v(T,N,M,x);T.onBeforeShadow(s,T,S,C,L,V,null),s.renderBufferDirect(C,null,L,V,T,null),T.onAfterShadow(s,T,S,C,L,V,null)}}let B=T.children;for(let L=0,N=B.length;L<N;L++)_(B[L],S,C,M,x)}function b(T){T.target.removeEventListener("dispose",b);for(let C in l){let M=l[C],x=T.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var rw={[fc]:dc,[pc]:_c,[mc]:xc,[Vs]:gc,[dc]:fc,[_c]:pc,[xc]:mc,[gc]:Vs};function sw(s,e){function t(){let U=!1,fe=new pt,$=null,te=new pt(0,0,0,0);return{setMask:function(ue){$!==ue&&!U&&(s.colorMask(ue,ue,ue,ue),$=ue)},setLocked:function(ue){U=ue},setClear:function(ue,me,Ge,ft,Ht){Ht===!0&&(ue*=ft,me*=ft,Ge*=ft),fe.set(ue,me,Ge,ft),te.equals(fe)===!1&&(s.clearColor(ue,me,Ge,ft),te.copy(fe))},reset:function(){U=!1,$=null,te.set(-1,0,0,0)}}}function n(){let U=!1,fe=!1,$=null,te=null,ue=null;return{setReversed:function(me){if(fe!==me){let Ge=e.get("EXT_clip_control");fe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let ft=ue;ue=null,this.setClear(ft)}fe=me},getReversed:function(){return fe},setTest:function(me){me?ne(s.DEPTH_TEST):ge(s.DEPTH_TEST)},setMask:function(me){$!==me&&!U&&(s.depthMask(me),$=me)},setFunc:function(me){if(fe&&(me=rw[me]),te!==me){switch(me){case fc:s.depthFunc(s.NEVER);break;case dc:s.depthFunc(s.ALWAYS);break;case pc:s.depthFunc(s.LESS);break;case Vs:s.depthFunc(s.LEQUAL);break;case mc:s.depthFunc(s.EQUAL);break;case gc:s.depthFunc(s.GEQUAL);break;case _c:s.depthFunc(s.GREATER);break;case xc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}te=me}},setLocked:function(me){U=me},setClear:function(me){ue!==me&&(fe&&(me=1-me),s.clearDepth(me),ue=me)},reset:function(){U=!1,$=null,te=null,ue=null,fe=!1}}}function i(){let U=!1,fe=null,$=null,te=null,ue=null,me=null,Ge=null,ft=null,Ht=null;return{setTest:function(ye){U||(ye?ne(s.STENCIL_TEST):ge(s.STENCIL_TEST))},setMask:function(ye){fe!==ye&&!U&&(s.stencilMask(ye),fe=ye)},setFunc:function(ye,Pe,et){($!==ye||te!==Pe||ue!==et)&&(s.stencilFunc(ye,Pe,et),$=ye,te=Pe,ue=et)},setOp:function(ye,Pe,et){(me!==ye||Ge!==Pe||ft!==et)&&(s.stencilOp(ye,Pe,et),me=ye,Ge=Pe,ft=et)},setLocked:function(ye){U=ye},setClear:function(ye){Ht!==ye&&(s.clearStencil(ye),Ht=ye)},reset:function(){U=!1,fe=null,$=null,te=null,ue=null,me=null,Ge=null,ft=null,Ht=null}}}let r=new t,o=new n,a=new i,A=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,f=[],g=null,m=!1,p=null,d=null,y=null,v=null,_=null,b=null,T=null,S=new We(0,0,0),C=0,M=!1,x=null,P=null,B=null,L=null,N=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=G>=2);let j=null,I={},oe=s.getParameter(s.SCISSOR_BOX),Re=s.getParameter(s.VIEWPORT),Ce=new pt().fromArray(oe),W=new pt().fromArray(Re);function K(U,fe,$,te){let ue=new Uint8Array(4),me=s.createTexture();s.bindTexture(U,me),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<$;Ge++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,te,0,s.RGBA,s.UNSIGNED_BYTE,ue):s.texImage2D(fe+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ue);return me}let ie={};ie[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),ie[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ie[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(s.DEPTH_TEST),o.setFunc(Vs),ke(!1),X(af),ne(s.CULL_FACE),D(Br);function ne(U){c[U]!==!0&&(s.enable(U),c[U]=!0)}function ge(U){c[U]!==!1&&(s.disable(U),c[U]=!1)}function Le(U,fe){return u[U]!==fe?(s.bindFramebuffer(U,fe),u[U]=fe,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=fe),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function Te(U,fe){let $=f,te=!1;if(U){$=h.get(fe),$===void 0&&($=[],h.set(fe,$));let ue=U.textures;if($.length!==ue.length||$[0]!==s.COLOR_ATTACHMENT0){for(let me=0,Ge=ue.length;me<Ge;me++)$[me]=s.COLOR_ATTACHMENT0+me;$.length=ue.length,te=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,te=!0);te&&s.drawBuffers($)}function Be(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let qe={[rs]:s.FUNC_ADD,[sg]:s.FUNC_SUBTRACT,[og]:s.FUNC_REVERSE_SUBTRACT};qe[ag]=s.MIN,qe[Ag]=s.MAX;let he={[lg]:s.ZERO,[cg]:s.ONE,[ug]:s.SRC_COLOR,[Zl]:s.SRC_ALPHA,[gg]:s.SRC_ALPHA_SATURATE,[pg]:s.DST_COLOR,[fg]:s.DST_ALPHA,[hg]:s.ONE_MINUS_SRC_COLOR,[Kl]:s.ONE_MINUS_SRC_ALPHA,[mg]:s.ONE_MINUS_DST_COLOR,[dg]:s.ONE_MINUS_DST_ALPHA,[_g]:s.CONSTANT_COLOR,[xg]:s.ONE_MINUS_CONSTANT_COLOR,[vg]:s.CONSTANT_ALPHA,[yg]:s.ONE_MINUS_CONSTANT_ALPHA};function D(U,fe,$,te,ue,me,Ge,ft,Ht,ye){if(U===Br){m===!0&&(ge(s.BLEND),m=!1);return}if(m===!1&&(ne(s.BLEND),m=!0),U!==rg){if(U!==p||ye!==M){if((d!==rs||_!==rs)&&(s.blendEquation(s.FUNC_ADD),d=rs,_=rs),ye)switch(U){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case js:s.blendFunc(s.ONE,s.ONE);break;case lf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case js:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case lf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,v=null,b=null,T=null,S.set(0,0,0),C=0,p=U,M=ye}return}ue=ue||fe,me=me||$,Ge=Ge||te,(fe!==d||ue!==_)&&(s.blendEquationSeparate(qe[fe],qe[ue]),d=fe,_=ue),($!==y||te!==v||me!==b||Ge!==T)&&(s.blendFuncSeparate(he[$],he[te],he[me],he[Ge]),y=$,v=te,b=me,T=Ge),(ft.equals(S)===!1||Ht!==C)&&(s.blendColor(ft.r,ft.g,ft.b,Ht),S.copy(ft),C=Ht),p=U,M=!1}function vt(U,fe){U.side===Pi?ge(s.CULL_FACE):ne(s.CULL_FACE);let $=U.side===Mn;fe&&($=!$),ke($),U.blending===zs&&U.transparent===!1?D(Br):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let te=U.stencilWrite;a.setTest(te),te&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),de(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function ke(U){x!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),x=U)}function X(U){U!==tg?(ne(s.CULL_FACE),U!==P&&(U===af?s.cullFace(s.BACK):U===ng?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ge(s.CULL_FACE),P=U}function Se(U){U!==B&&(O&&s.lineWidth(U),B=U)}function de(U,fe,$){U?(ne(s.POLYGON_OFFSET_FILL),(L!==fe||N!==$)&&(s.polygonOffset(fe,$),L=fe,N=$)):ge(s.POLYGON_OFFSET_FILL)}function ae(U){U?ne(s.SCISSOR_TEST):ge(s.SCISSOR_TEST)}function R(U){U===void 0&&(U=s.TEXTURE0+V-1),j!==U&&(s.activeTexture(U),j=U)}function w(U,fe,$){$===void 0&&(j===null?$=s.TEXTURE0+V-1:$=j);let te=I[$];te===void 0&&(te={type:void 0,texture:void 0},I[$]=te),(te.type!==U||te.texture!==fe)&&(j!==$&&(s.activeTexture($),j=$),s.bindTexture(U,fe||ie[U]),te.type=U,te.texture=fe)}function q(){let U=I[j];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ee(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ze(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(U){Ce.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Ce.copy(U))}function Me(U){W.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),W.copy(U))}function Qe(U,fe){let $=l.get(fe);$===void 0&&($=new WeakMap,l.set(fe,$));let te=$.get(U);te===void 0&&(te=s.getUniformBlockIndex(fe,U.name),$.set(U,te))}function Ve(U,fe){let te=l.get(fe).get(U);A.get(fe)!==te&&(s.uniformBlockBinding(fe,te,U.__bindingPointIndex),A.set(fe,te))}function ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},j=null,I={},u={},h=new WeakMap,f=[],g=null,m=!1,p=null,d=null,y=null,v=null,_=null,b=null,T=null,S=new We(0,0,0),C=0,M=!1,x=null,P=null,B=null,L=null,N=null,Ce.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ge,bindFramebuffer:Le,drawBuffers:Te,useProgram:Be,setBlending:D,setMaterial:vt,setFlipSided:ke,setCullFace:X,setLineWidth:Se,setPolygonOffset:de,setScissorTest:ae,activeTexture:R,bindTexture:w,unbindTexture:q,compressedTexImage2D:ee,compressedTexImage3D:Q,texImage2D:le,texImage3D:Fe,updateUBOMapping:Qe,uniformBlockBinding:Ve,texStorage2D:Ze,texStorage3D:se,texSubImage2D:J,texSubImage3D:ce,compressedTexSubImage2D:Ae,compressedTexSubImage3D:pe,scissor:Oe,viewport:Me,reset:ht}}function ow(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,c=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return f?new OffscreenCanvas(R,w):Yo("canvas")}function m(R,w,q){let ee=1,Q=ae(R);if((Q.width>q||Q.height>q)&&(ee=q/Math.max(Q.width,Q.height)),ee<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let J=Math.floor(ee*Q.width),ce=Math.floor(ee*Q.height);u===void 0&&(u=g(J,ce));let Ae=w?g(J,ce):u;return Ae.width=J,Ae.height=ce,Ae.getContext("2d").drawImage(R,0,0,J,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+J+"x"+ce+")."),Ae}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function p(R){return R.generateMipmaps}function d(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(R,w,q,ee,Q=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=w;if(w===s.RED&&(q===s.FLOAT&&(J=s.R32F),q===s.HALF_FLOAT&&(J=s.R16F),q===s.UNSIGNED_BYTE&&(J=s.R8)),w===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.R8UI),q===s.UNSIGNED_SHORT&&(J=s.R16UI),q===s.UNSIGNED_INT&&(J=s.R32UI),q===s.BYTE&&(J=s.R8I),q===s.SHORT&&(J=s.R16I),q===s.INT&&(J=s.R32I)),w===s.RG&&(q===s.FLOAT&&(J=s.RG32F),q===s.HALF_FLOAT&&(J=s.RG16F),q===s.UNSIGNED_BYTE&&(J=s.RG8)),w===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RG8UI),q===s.UNSIGNED_SHORT&&(J=s.RG16UI),q===s.UNSIGNED_INT&&(J=s.RG32UI),q===s.BYTE&&(J=s.RG8I),q===s.SHORT&&(J=s.RG16I),q===s.INT&&(J=s.RG32I)),w===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RGB8UI),q===s.UNSIGNED_SHORT&&(J=s.RGB16UI),q===s.UNSIGNED_INT&&(J=s.RGB32UI),q===s.BYTE&&(J=s.RGB8I),q===s.SHORT&&(J=s.RGB16I),q===s.INT&&(J=s.RGB32I)),w===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),q===s.UNSIGNED_INT&&(J=s.RGBA32UI),q===s.BYTE&&(J=s.RGBA8I),q===s.SHORT&&(J=s.RGBA16I),q===s.INT&&(J=s.RGBA32I)),w===s.RGB&&q===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),w===s.RGBA){let ce=Q?iA:ct.getTransfer(ee);q===s.FLOAT&&(J=s.RGBA32F),q===s.HALF_FLOAT&&(J=s.RGBA16F),q===s.UNSIGNED_BYTE&&(J=ce===St?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(R,w){let q;return R?w===null||w===cs||w===no?q=s.DEPTH24_STENCIL8:w===Ii?q=s.DEPTH32F_STENCIL8:w===ia&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===cs||w===no?q=s.DEPTH_COMPONENT24:w===Ii?q=s.DEPTH_COMPONENT32F:w===ia&&(q=s.DEPTH_COMPONENT16),q}function b(R,w){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==_n&&R.minFilter!==un?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function T(R){let w=R.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&c.delete(w)}function S(R){let w=R.target;w.removeEventListener("dispose",S),x(w)}function C(R){let w=n.get(R);if(w.__webglInit===void 0)return;let q=R.source,ee=h.get(q);if(ee){let Q=ee[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(R),Object.keys(ee).length===0&&h.delete(q)}n.remove(R)}function M(R){let w=n.get(R);s.deleteTexture(w.__webglTexture);let q=R.source,ee=h.get(q);delete ee[w.__cacheKey],o.memory.textures--}function x(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let Q=0;Q<w.__webglFramebuffer[ee].length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[ee][Q]);else s.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)s.deleteFramebuffer(w.__webglFramebuffer[ee]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let q=R.textures;for(let ee=0,Q=q.length;ee<Q;ee++){let J=n.get(q[ee]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(q[ee])}n.remove(R)}let P=0;function B(){P=0}function L(){let R=P;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function N(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function V(R,w){let q=n.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let ee=R.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(q,R,w);return}}t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+w)}function O(R,w){let q=n.get(R);if(R.version>0&&q.__version!==R.version){W(q,R,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+w)}function G(R,w){let q=n.get(R);if(R.version>0&&q.__version!==R.version){W(q,R,w);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+w)}function F(R,w){let q=n.get(R);if(R.version>0&&q.__version!==R.version){K(q,R,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+w)}let j={[Qi]:s.REPEAT,[Ji]:s.CLAMP_TO_EDGE,[qo]:s.MIRRORED_REPEAT},I={[_n]:s.NEAREST,[Mc]:s.NEAREST_MIPMAP_NEAREST,[to]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[na]:s.LINEAR_MIPMAP_NEAREST,[Gi]:s.LINEAR_MIPMAP_LINEAR},oe={[Ng]:s.NEVER,[zg]:s.ALWAYS,[Ug]:s.LESS,[bf]:s.LEQUAL,[Og]:s.EQUAL,[kg]:s.GEQUAL,[Fg]:s.GREATER,[Hg]:s.NOTEQUAL};function Re(R,w){if(w.type===Ii&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===un||w.magFilter===na||w.magFilter===to||w.magFilter===Gi||w.minFilter===un||w.minFilter===na||w.minFilter===to||w.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,j[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,j[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,j[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,I[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,I[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,oe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==to&&w.minFilter!==Gi||w.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ce(R,w){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));let ee=w.source,Q=h.get(ee);Q===void 0&&(Q={},h.set(ee,Q));let J=N(w);if(J!==R.__cacheKey){Q[J]===void 0&&(Q[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),Q[J].usedTimes++;let ce=Q[R.__cacheKey];ce!==void 0&&(Q[R.__cacheKey].usedTimes--,ce.usedTimes===0&&M(w)),R.__cacheKey=J,R.__webglTexture=Q[J].texture}return q}function W(R,w,q){let ee=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=s.TEXTURE_3D);let Q=Ce(R,w),J=w.source;t.bindTexture(ee,R.__webglTexture,s.TEXTURE0+q);let ce=n.get(J);if(J.version!==ce.__version||Q===!0){t.activeTexture(s.TEXTURE0+q);let Ae=ct.getPrimaries(ct.workingColorSpace),pe=w.colorSpace===Ur?null:ct.getPrimaries(w.colorSpace),Ze=w.colorSpace===Ur||Ae===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let se=m(w.image,!1,i.maxTextureSize);se=de(w,se);let le=r.convert(w.format,w.colorSpace),Fe=r.convert(w.type),Oe=v(w.internalFormat,le,Fe,w.colorSpace,w.isVideoTexture);Re(ee,w);let Me,Qe=w.mipmaps,Ve=w.isVideoTexture!==!0,ht=ce.__version===void 0||Q===!0,U=J.dataReady,fe=b(w,se);if(w.isDepthTexture)Oe=_(w.format===Gs,w.type),ht&&(Ve?t.texStorage2D(s.TEXTURE_2D,1,Oe,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,Oe,se.width,se.height,0,le,Fe,null));else if(w.isDataTexture)if(Qe.length>0){Ve&&ht&&t.texStorage2D(s.TEXTURE_2D,fe,Oe,Qe[0].width,Qe[0].height);for(let $=0,te=Qe.length;$<te;$++)Me=Qe[$],Ve?U&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Me.width,Me.height,le,Fe,Me.data):t.texImage2D(s.TEXTURE_2D,$,Oe,Me.width,Me.height,0,le,Fe,Me.data);w.generateMipmaps=!1}else Ve?(ht&&t.texStorage2D(s.TEXTURE_2D,fe,Oe,se.width,se.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se.width,se.height,le,Fe,se.data)):t.texImage2D(s.TEXTURE_2D,0,Oe,se.width,se.height,0,le,Fe,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ve&&ht&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Oe,Qe[0].width,Qe[0].height,se.depth);for(let $=0,te=Qe.length;$<te;$++)if(Me=Qe[$],w.format!==_i)if(le!==null)if(Ve){if(U)if(w.layerUpdates.size>0){let ue=If(Me.width,Me.height,w.format,w.type);for(let me of w.layerUpdates){let Ge=Me.data.subarray(me*ue/Me.data.BYTES_PER_ELEMENT,(me+1)*ue/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,me,Me.width,Me.height,1,le,Ge)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Me.width,Me.height,se.depth,le,Me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Oe,Me.width,Me.height,se.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Me.width,Me.height,se.depth,le,Fe,Me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,$,Oe,Me.width,Me.height,se.depth,0,le,Fe,Me.data)}else{Ve&&ht&&t.texStorage2D(s.TEXTURE_2D,fe,Oe,Qe[0].width,Qe[0].height);for(let $=0,te=Qe.length;$<te;$++)Me=Qe[$],w.format!==_i?le!==null?Ve?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,Me.width,Me.height,le,Me.data):t.compressedTexImage2D(s.TEXTURE_2D,$,Oe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?U&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Me.width,Me.height,le,Fe,Me.data):t.texImage2D(s.TEXTURE_2D,$,Oe,Me.width,Me.height,0,le,Fe,Me.data)}else if(w.isDataArrayTexture)if(Ve){if(ht&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Oe,se.width,se.height,se.depth),U)if(w.layerUpdates.size>0){let $=If(se.width,se.height,w.format,w.type);for(let te of w.layerUpdates){let ue=se.data.subarray(te*$/se.data.BYTES_PER_ELEMENT,(te+1)*$/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,se.width,se.height,1,le,Fe,ue)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,le,Fe,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,se.width,se.height,se.depth,0,le,Fe,se.data);else if(w.isData3DTexture)Ve?(ht&&t.texStorage3D(s.TEXTURE_3D,fe,Oe,se.width,se.height,se.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,le,Fe,se.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,se.width,se.height,se.depth,0,le,Fe,se.data);else if(w.isFramebufferTexture){if(ht)if(Ve)t.texStorage2D(s.TEXTURE_2D,fe,Oe,se.width,se.height);else{let $=se.width,te=se.height;for(let ue=0;ue<fe;ue++)t.texImage2D(s.TEXTURE_2D,ue,Oe,$,te,0,le,Fe,null),$>>=1,te>>=1}}else if(Qe.length>0){if(Ve&&ht){let $=ae(Qe[0]);t.texStorage2D(s.TEXTURE_2D,fe,Oe,$.width,$.height)}for(let $=0,te=Qe.length;$<te;$++)Me=Qe[$],Ve?U&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,le,Fe,Me):t.texImage2D(s.TEXTURE_2D,$,Oe,le,Fe,Me);w.generateMipmaps=!1}else if(Ve){if(ht){let $=ae(se);t.texStorage2D(s.TEXTURE_2D,fe,Oe,$.width,$.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le,Fe,se)}else t.texImage2D(s.TEXTURE_2D,0,Oe,le,Fe,se);p(w)&&d(ee),ce.__version=J.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function K(R,w,q){if(w.image.length!==6)return;let ee=Ce(R,w),Q=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+q);let J=n.get(Q);if(Q.version!==J.__version||ee===!0){t.activeTexture(s.TEXTURE0+q);let ce=ct.getPrimaries(ct.workingColorSpace),Ae=w.colorSpace===Ur?null:ct.getPrimaries(w.colorSpace),pe=w.colorSpace===Ur||ce===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Ze=w.isCompressedTexture||w.image[0].isCompressedTexture,se=w.image[0]&&w.image[0].isDataTexture,le=[];for(let te=0;te<6;te++)!Ze&&!se?le[te]=m(w.image[te],!0,i.maxCubemapSize):le[te]=se?w.image[te].image:w.image[te],le[te]=de(w,le[te]);let Fe=le[0],Oe=r.convert(w.format,w.colorSpace),Me=r.convert(w.type),Qe=v(w.internalFormat,Oe,Me,w.colorSpace),Ve=w.isVideoTexture!==!0,ht=J.__version===void 0||ee===!0,U=Q.dataReady,fe=b(w,Fe);Re(s.TEXTURE_CUBE_MAP,w);let $;if(Ze){Ve&&ht&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Qe,Fe.width,Fe.height);for(let te=0;te<6;te++){$=le[te].mipmaps;for(let ue=0;ue<$.length;ue++){let me=$[ue];w.format!==_i?Oe!==null?Ve?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ue,0,0,me.width,me.height,Oe,me.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ue,Qe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ue,0,0,me.width,me.height,Oe,Me,me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ue,Qe,me.width,me.height,0,Oe,Me,me.data)}}}else{if($=w.mipmaps,Ve&&ht){$.length>0&&fe++;let te=ae(le[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Qe,te.width,te.height)}for(let te=0;te<6;te++)if(se){Ve?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,le[te].width,le[te].height,Oe,Me,le[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Qe,le[te].width,le[te].height,0,Oe,Me,le[te].data);for(let ue=0;ue<$.length;ue++){let Ge=$[ue].image[te].image;Ve?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ue+1,0,0,Ge.width,Ge.height,Oe,Me,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ue+1,Qe,Ge.width,Ge.height,0,Oe,Me,Ge.data)}}else{Ve?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Oe,Me,le[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Qe,Oe,Me,le[te]);for(let ue=0;ue<$.length;ue++){let me=$[ue];Ve?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ue+1,0,0,Oe,Me,me.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ue+1,Qe,Oe,Me,me.image[te])}}}p(w)&&d(s.TEXTURE_CUBE_MAP),J.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ie(R,w,q,ee,Q,J){let ce=r.convert(q.format,q.colorSpace),Ae=r.convert(q.type),pe=v(q.internalFormat,ce,Ae,q.colorSpace),Ze=n.get(w),se=n.get(q);if(se.__renderTarget=w,!Ze.__hasExternalTextures){let le=Math.max(1,w.width>>J),Fe=Math.max(1,w.height>>J);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,J,pe,le,Fe,w.depth,0,ce,Ae,null):t.texImage2D(Q,J,pe,le,Fe,0,ce,Ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),X(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,Q,se.__webglTexture,0,ke(w)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,Q,se.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(R,w,q){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let ee=w.depthTexture,Q=ee&&ee.isDepthTexture?ee.type:null,J=_(w.stencilBuffer,Q),ce=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=ke(w);X(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,J,w.width,w.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,J,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,J,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,R)}else{let ee=w.textures;for(let Q=0;Q<ee.length;Q++){let J=ee[Q],ce=r.convert(J.format,J.colorSpace),Ae=r.convert(J.type),pe=v(J.internalFormat,ce,Ae,J.colorSpace),Ze=ke(w);q&&X(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,pe,w.width,w.height):X(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze,pe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,pe,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ge(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(w.depthTexture);ee.__renderTarget=w,(!ee.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);let Q=ee.__webglTexture,J=ke(w);if(w.depthTexture.format===ks)X(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(w.depthTexture.format===Gs)X(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Le(R){let w=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ee=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",Q)};ee.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=ee}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ge(w.__webglFramebuffer,R)}else if(q){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=s.createRenderbuffer(),ne(w.__webglDepthbuffer[ee],R,!1);else{let Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,J)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ne(w.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(R,w,q){let ee=n.get(R);w!==void 0&&ie(ee.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Le(R)}function Be(R){let w=R.texture,q=n.get(R),ee=n.get(w);R.addEventListener("dispose",S);let Q=R.textures,J=R.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=w.version,o.memory.textures++),J){q.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[Ae]=[];for(let pe=0;pe<w.mipmaps.length;pe++)q.__webglFramebuffer[Ae][pe]=s.createFramebuffer()}else q.__webglFramebuffer[Ae]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ae=0;Ae<w.mipmaps.length;Ae++)q.__webglFramebuffer[Ae]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(ce)for(let Ae=0,pe=Q.length;Ae<pe;Ae++){let Ze=n.get(Q[Ae]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&X(R)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ae=0;Ae<Q.length;Ae++){let pe=Q[Ae];q.__webglColorRenderbuffer[Ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[Ae]);let Ze=r.convert(pe.format,pe.colorSpace),se=r.convert(pe.type),le=v(pe.internalFormat,Ze,se,pe.colorSpace,R.isXRRenderTarget===!0),Fe=ke(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,le,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,q.__webglColorRenderbuffer[Ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),Re(s.TEXTURE_CUBE_MAP,w);for(let Ae=0;Ae<6;Ae++)if(w.mipmaps&&w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)ie(q.__webglFramebuffer[Ae][pe],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pe);else ie(q.__webglFramebuffer[Ae],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);p(w)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let Ae=0,pe=Q.length;Ae<pe;Ae++){let Ze=Q[Ae],se=n.get(Ze);t.bindTexture(s.TEXTURE_2D,se.__webglTexture),Re(s.TEXTURE_2D,Ze),ie(q.__webglFramebuffer,R,Ze,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,0),p(Ze)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let Ae=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ae=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ee.__webglTexture),Re(Ae,w),w.mipmaps&&w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)ie(q.__webglFramebuffer[pe],R,w,s.COLOR_ATTACHMENT0,Ae,pe);else ie(q.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,Ae,0);p(w)&&d(Ae),t.unbindTexture()}R.depthBuffer&&Le(R)}function qe(R){let w=R.textures;for(let q=0,ee=w.length;q<ee;q++){let Q=w[q];if(p(Q)){let J=y(R),ce=n.get(Q).__webglTexture;t.bindTexture(J,ce),d(J),t.unbindTexture()}}}let he=[],D=[];function vt(R){if(R.samples>0){if(X(R)===!1){let w=R.textures,q=R.width,ee=R.height,Q=s.COLOR_BUFFER_BIT,J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=n.get(R),Ae=w.length>1;if(Ae)for(let pe=0;pe<w.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let pe=0;pe<w.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ce.__webglColorRenderbuffer[pe]);let Ze=n.get(w[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ze,0)}s.blitFramebuffer(0,0,q,ee,0,0,q,ee,Q,s.NEAREST),A===!0&&(he.length=0,D.length=0,he.push(s.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(he.push(J),D.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ae)for(let pe=0;pe<w.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,ce.__webglColorRenderbuffer[pe]);let Ze=n.get(w[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,Ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&A){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ke(R){return Math.min(i.maxSamples,R.samples)}function X(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Se(R){let w=o.render.frame;c.get(R)!==w&&(c.set(R,w),R.update())}function de(R,w){let q=R.colorSpace,ee=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==xn&&q!==Ur&&(ct.getTransfer(q)===St?(ee!==_i||Q!==or)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function ae(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=B,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=Te,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=X}function aw(s,e){function t(n,i=Ur){let r,o=ct.getTransfer(i);if(n===or)return s.UNSIGNED_BYTE;if(n===bc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===pf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ff)return s.BYTE;if(n===df)return s.SHORT;if(n===ia)return s.UNSIGNED_SHORT;if(n===Sc)return s.INT;if(n===cs)return s.UNSIGNED_INT;if(n===Ii)return s.FLOAT;if(n===ra)return s.HALF_FLOAT;if(n===mf)return s.ALPHA;if(n===gf)return s.RGB;if(n===_i)return s.RGBA;if(n===_f)return s.LUMINANCE;if(n===xf)return s.LUMINANCE_ALPHA;if(n===ks)return s.DEPTH_COMPONENT;if(n===Gs)return s.DEPTH_STENCIL;if(n===sa)return s.RED;if(n===Tc)return s.RED_INTEGER;if(n===vf)return s.RG;if(n===Ec)return s.RG_INTEGER;if(n===Rc)return s.RGBA_INTEGER;if(n===wA||n===TA||n===EA||n===RA)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wA)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===TA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===EA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===RA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wA)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===TA)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===EA)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===RA)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Bc||n===Nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Bc)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uc||n===Oc||n===Fc||n===Hc||n===kc||n===zc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===CA||n===$c||n===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===CA)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yf||n===jc||n===Qc||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===CA)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Aw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lw=`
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

}`,Wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new hn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xn({vertexShader:Aw,fragmentShader:lw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new mA(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xf=class extends Er{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",A=1,l=null,c=null,u=null,h=null,f=null,g=null,m=new Wf,p=t.getContextAttributes(),d=null,y=null,v=[],_=[],b=new ot,T=null,S=new Jt;S.viewport=new pt;let C=new Jt;C.viewport=new pt;let M=[S,C],x=new hc,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=v[W];return K===void 0&&(K=new Ko,v[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=v[W];return K===void 0&&(K=new Ko,v[W]=K),K.getGripSpace()},this.getHand=function(W){let K=v[W];return K===void 0&&(K=new Ko,v[W]=K),K.getHandSpace()};function L(W){let K=_.indexOf(W.inputSource);if(K===-1)return;let ie=v[K];ie!==void 0&&(ie.update(W.inputSource,W.frame,l||o),ie.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",V);for(let W=0;W<v.length;W++){let K=_[W];K!==null&&(_[W]=null,v[W].disconnect(K))}P=null,B=null,m.reset(),e.setRenderTarget(d),f=null,h=null,u=null,i=null,y=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",N),i.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,ne=null,ge=null;p.depth&&(ge=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=p.stencil?Gs:ks,ne=p.stencil?no:cs);let Le={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=new XRWebGLBinding(i,t),h=u.createProjectionLayer(Le),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new er(h.textureWidth,h.textureHeight,{format:_i,type:or,depthTexture:new pA(h.textureWidth,h.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new er(f.framebufferWidth,f.framebufferHeight,{format:_i,type:or,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(A),l=null,o=await i.requestReferenceSpace(a),Ce.setContext(i),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(W){for(let K=0;K<W.removed.length;K++){let ie=W.removed[K],ne=_.indexOf(ie);ne>=0&&(_[ne]=null,v[ne].disconnect(ie))}for(let K=0;K<W.added.length;K++){let ie=W.added[K],ne=_.indexOf(ie);if(ne===-1){for(let Le=0;Le<v.length;Le++)if(Le>=_.length){_.push(ie),ne=Le;break}else if(_[Le]===null){_[Le]=ie,ne=Le;break}if(ne===-1)break}let ge=v[ne];ge&&ge.connect(ie)}}let O=new z,G=new z;function F(W,K,ie){O.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(ie.matrixWorld);let ne=O.distanceTo(G),ge=K.projectionMatrix.elements,Le=ie.projectionMatrix.elements,Te=ge[14]/(ge[10]-1),Be=ge[14]/(ge[10]+1),qe=(ge[9]+1)/ge[5],he=(ge[9]-1)/ge[5],D=(ge[8]-1)/ge[0],vt=(Le[8]+1)/Le[0],ke=Te*D,X=Te*vt,Se=ne/(-D+vt),de=Se*-D;if(K.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(de),W.translateZ(Se),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ge[10]===-1)W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ae=Te+Se,R=Be+Se,w=ke-de,q=X+(ne-de),ee=qe*Be/R*ae,Q=he*Be/R*ae;W.projectionMatrix.makePerspective(w,q,ee,Q,ae,R),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function j(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let K=W.near,ie=W.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),x.near=C.near=S.near=K,x.far=C.far=S.far=ie,(P!==x.near||B!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,B=x.far),S.layers.mask=W.layers.mask|2,C.layers.mask=W.layers.mask|4,x.layers.mask=S.layers.mask|C.layers.mask;let ne=W.parent,ge=x.cameras;j(x,ne);for(let Le=0;Le<ge.length;Le++)j(ge[Le],ne);ge.length===2?F(x,S,C):x.projectionMatrix.copy(S.projectionMatrix),I(W,x,ne)};function I(W,K,ie){ie===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(ie.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=qs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&f===null))return A},this.setFoveation=function(W){A=W,h!==null&&(h.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(x)};let oe=null;function Re(W,K){if(c=K.getViewerPose(l||o),g=K,c!==null){let ie=c.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ne=!1;ie.length!==x.cameras.length&&(x.cameras.length=0,ne=!0);for(let Te=0;Te<ie.length;Te++){let Be=ie[Te],qe=null;if(f!==null)qe=f.getViewport(Be);else{let D=u.getViewSubImage(h,Be);qe=D.viewport,Te===0&&(e.setRenderTargetTextures(y,D.colorTexture,h.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(y))}let he=M[Te];he===void 0&&(he=new Jt,he.layers.enable(Te),he.viewport=new pt,M[Te]=he),he.matrix.fromArray(Be.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Be.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(qe.x,qe.y,qe.width,qe.height),Te===0&&(x.matrix.copy(he.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ne===!0&&x.cameras.push(he)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){let Te=u.getDepthInformation(ie[0]);Te&&Te.isValid&&Te.texture&&m.init(e,Te,i.renderState)}}for(let ie=0;ie<v.length;ie++){let ne=_[ie],ge=v[ie];ne!==null&&ge!==void 0&&ge.update(ne,K,l||o)}oe&&oe(W,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Ce=new x_;Ce.setAnimationLoop(Re),this.setAnimationLoop=function(W){oe=W},this.dispose=function(){}}},so=new Vi,cw=new Je;function uw(s,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Rf(s)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,y,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),c(p,d)):d.isMeshStandardMaterial?(r(p,d),h(p,d),d.isMeshPhysicalMaterial&&f(p,d,_)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),m(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?A(p,d,y,v):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Mn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Mn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=e.get(d),v=y.envMap,_=y.envMapRotation;v&&(p.envMap.value=v,so.copy(_),so.x*=-1,so.y*=-1,so.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),p.envMapRotation.value.setFromMatrix4(cw.makeRotationFromEuler(so)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function A(p,d,y,v){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=v*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function m(p,d){let y=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hw(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function A(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=i[y.id];_===void 0&&(g(y),_=c(y),i[y.id]=_,y.addEventListener("dispose",p));let b=v.program;n.updateUBOMapping(y,b);let T=e.render.frame;r[y.id]!==T&&(h(y),r[y.id]=T)}function c(y){let v=u();y.__bindingPointIndex=v;let _=s.createBuffer(),b=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let v=i[y.id],_=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,S=_.length;T<S;T++){let C=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,x=C.length;M<x;M++){let P=C[M];if(f(P,T,M,b)===!0){let B=P.__offset,L=Array.isArray(P.value)?P.value:[P.value],N=0;for(let V=0;V<L.length;V++){let O=L[V],G=m(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,B+N,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,N),N+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,_,b){let T=y.value,S=v+"_"+_;if(b[S]===void 0)return typeof T=="number"||typeof T=="boolean"?b[S]=T:b[S]=T.clone(),!0;{let C=b[S];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return b[S]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(y){let v=y.uniforms,_=0,b=16;for(let S=0,C=v.length;S<C;S++){let M=Array.isArray(v[S])?v[S]:[v[S]];for(let x=0,P=M.length;x<P;x++){let B=M[x],L=Array.isArray(B.value)?B.value:[B.value];for(let N=0,V=L.length;N<V;N++){let O=L[N],G=m(O),F=_%b,j=F%G.boundary,I=F+j;_+=j,I!==0&&b-I<G.storage&&(_+=b-I),B.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=G.storage}}}let T=_%b;return T>0&&(_+=b-T),y.__size=_,y.__cache={},this}function m(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function d(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:A,update:l,dispose:d}}var Ar=class{constructor(e={}){let{canvas:t=Vg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),m=new Int32Array(4),p=null,d=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Nr,this.toneMappingExposure=1;let _=this,b=!1,T=0,S=0,C=null,M=-1,x=null,P=new pt,B=new pt,L=null,N=new We(0),V=0,O=t.width,G=t.height,F=1,j=null,I=null,oe=new pt(0,0,O,G),Re=new pt(0,0,O,G),Ce=!1,W=new Qo,K=!1,ie=!1;this.transmissionResolutionScale=1;let ne=new Je,ge=new Je,Le=new z,Te=new pt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function he(){return C===null?F:1}let D=n;function vt(E,k){return t.getContext(E,k)}try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",me,!1),D===null){let k="webgl2";if(D=vt(k,E),D===null)throw vt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ke,X,Se,de,ae,R,w,q,ee,Q,J,ce,Ae,pe,Ze,se,le,Fe,Oe,Me,Qe,Ve,ht,U;function fe(){ke=new PS(D),ke.init(),Ve=new aw(D,ke),X=new SS(D,ke,e,Ve),Se=new sw(D,ke),X.reverseDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),de=new LS(D),ae=new qb,R=new ow(D,ke,Se,ae,X,Ve,de),w=new wS(_),q=new CS(_),ee=new Hv(D),ht=new yS(D,ee),Q=new IS(D,ee,de,ht),J=new NS(D,Q,ee,de),Oe=new BS(D,X,R),se=new bS(ae),ce=new Xb(_,w,q,ke,X,ht,se),Ae=new uw(_,ae),pe=new Zb,Ze=new ew(ke),Fe=new vS(_,w,q,Se,J,f,A),le=new iw(_,J,X),U=new hw(D,de,X,Se),Me=new MS(D,ke,de),Qe=new DS(D,ke,de),de.programs=ce.programs,_.capabilities=X,_.extensions=ke,_.properties=ae,_.renderLists=pe,_.shadowMap=le,_.state=Se,_.info=de}fe();let $=new Xf(_,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(O,G,!1))},this.getSize=function(E){return E.set(O,G)},this.setSize=function(E,k,Z=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,G=k,t.width=Math.floor(E*F),t.height=Math.floor(k*F),Z===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(O*F,G*F).floor()},this.setDrawingBufferSize=function(E,k,Z){O=E,G=k,F=Z,t.width=Math.floor(E*Z),t.height=Math.floor(k*Z),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(oe)},this.setViewport=function(E,k,Z,Y){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,k,Z,Y),Se.viewport(P.copy(oe).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(Re)},this.setScissor=function(E,k,Z,Y){E.isVector4?Re.set(E.x,E.y,E.z,E.w):Re.set(E,k,Z,Y),Se.scissor(B.copy(Re).multiplyScalar(F).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(E){Se.setScissorTest(Ce=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){I=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Z=!0){let Y=0;if(E){let H=!1;if(C!==null){let re=C.texture.format;H=re===Rc||re===Ec||re===Tc}if(H){let re=C.texture.type,xe=re===or||re===cs||re===ia||re===no||re===bc||re===wc,we=Fe.getClearColor(),be=Fe.getClearAlpha(),Ue=we.r,ze=we.g,Ne=we.b;xe?(g[0]=Ue,g[1]=ze,g[2]=Ne,g[3]=be,D.clearBufferuiv(D.COLOR,0,g)):(m[0]=Ue,m[1]=ze,m[2]=Ne,m[3]=be,D.clearBufferiv(D.COLOR,0,m))}else Y|=D.COLOR_BUFFER_BIT}k&&(Y|=D.DEPTH_BUFFER_BIT),Z&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Fe.dispose(),pe.dispose(),Ze.dispose(),ae.dispose(),w.dispose(),q.dispose(),J.dispose(),ht.dispose(),U.dispose(),ce.dispose(),$.dispose(),$.removeEventListener("sessionstart",_e),$.removeEventListener("sessionend",Ye),Ie.stop()};function te(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=de.autoReset,k=le.enabled,Z=le.autoUpdate,Y=le.needsUpdate,H=le.type;fe(),de.autoReset=E,le.enabled=k,le.autoUpdate=Z,le.needsUpdate=Y,le.type=H}function me(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ge(E){let k=E.target;k.removeEventListener("dispose",Ge),ft(k)}function ft(E){Ht(E),ae.remove(E)}function Ht(E){let k=ae.get(E).programs;k!==void 0&&(k.forEach(function(Z){ce.releaseProgram(Z)}),E.isShaderMaterial&&ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Z,Y,H,re){k===null&&(k=Be);let xe=H.isMesh&&H.matrixWorld.determinant()<0,we=ii(E,k,Z,Y,H);Se.setMaterial(Y,xe);let be=Z.index,Ue=1;if(Y.wireframe===!0){if(be=Q.getWireframeAttribute(Z),be===void 0)return;Ue=2}let ze=Z.drawRange,Ne=Z.attributes.position,$e=ze.start*Ue,gt=(ze.start+ze.count)*Ue;re!==null&&($e=Math.max($e,re.start*Ue),gt=Math.min(gt,(re.start+re.count)*Ue)),be!==null?($e=Math.max($e,0),gt=Math.min(gt,be.count)):Ne!=null&&($e=Math.max($e,0),gt=Math.min(gt,Ne.count));let Yt=gt-$e;if(Yt<0||Yt===1/0)return;ht.setup(H,Y,we,Z,be);let kt,dt=Me;if(be!==null&&(kt=ee.get(be),dt=Qe,dt.setIndex(kt)),H.isMesh)Y.wireframe===!0?(Se.setLineWidth(Y.wireframeLinewidth*he()),dt.setMode(D.LINES)):dt.setMode(D.TRIANGLES);else if(H.isLine){let He=Y.linewidth;He===void 0&&(He=1),Se.setLineWidth(He*he()),H.isLineSegments?dt.setMode(D.LINES):H.isLineLoop?dt.setMode(D.LINE_LOOP):dt.setMode(D.LINE_STRIP)}else H.isPoints?dt.setMode(D.POINTS):H.isSprite&&dt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))dt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let He=H._multiDrawStarts,fn=H._multiDrawCounts,_t=H._multiDrawCount,Li=be?ee.get(be).bytesPerElement:1,lo=ae.get(Y).currentProgram.getUniforms();for(let ri=0;ri<_t;ri++)lo.setValue(D,"_gl_DrawID",ri),dt.render(He[ri]/Li,fn[ri])}else if(H.isInstancedMesh)dt.renderInstances($e,Yt,H.count);else if(Z.isInstancedBufferGeometry){let He=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,fn=Math.min(Z.instanceCount,He);dt.renderInstances($e,Yt,fn)}else dt.render($e,Yt)};function ye(E,k,Z){E.transparent===!0&&E.side===Pi&&E.forceSinglePass===!1?(E.side=Mn,E.needsUpdate=!0,Tt(E,k,Z),E.side=zi,E.needsUpdate=!0,Tt(E,k,Z),E.side=Pi):Tt(E,k,Z)}this.compile=function(E,k,Z=null){Z===null&&(Z=E),d=Ze.get(Z),d.init(k),v.push(d),Z.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),E!==Z&&E.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();let Y=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let re=H.material;if(re)if(Array.isArray(re))for(let xe=0;xe<re.length;xe++){let we=re[xe];ye(we,Z,H),Y.add(we)}else ye(re,Z,H),Y.add(re)}),d=v.pop(),Y},this.compileAsync=function(E,k,Z=null){let Y=this.compile(E,k,Z);return new Promise(H=>{function re(){if(Y.forEach(function(xe){ae.get(xe).currentProgram.isReady()&&Y.delete(xe)}),Y.size===0){H(E);return}setTimeout(re,10)}ke.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Pe=null;function et(E){Pe&&Pe(E)}function _e(){Ie.stop()}function Ye(){Ie.start()}let Ie=new x_;Ie.setAnimationLoop(et),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(E){Pe=E,$.setAnimationLoop(E),E===null?Ie.stop():Ie.start()},$.addEventListener("sessionstart",_e),$.addEventListener("sessionend",Ye),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,k,C),d=Ze.get(E,v.length),d.init(k),v.push(d),ge.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),W.setFromProjectionMatrix(ge),ie=this.localClippingEnabled,K=se.init(this.clippingPlanes,ie),p=pe.get(E,y.length),p.init(),y.push(p),$.enabled===!0&&$.isPresenting===!0){let re=_.xr.getDepthSensingMesh();re!==null&&Xe(re,k,-1/0,_.sortObjects)}Xe(E,k,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(j,I),qe=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,qe&&Fe.addToRenderList(p,E),this.info.render.frame++,K===!0&&se.beginShadows();let Z=d.state.shadowsArray;le.render(Z,E,k),K===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,H=p.transmissive;if(d.setupLights(),k.isArrayCamera){let re=k.cameras;if(H.length>0)for(let xe=0,we=re.length;xe<we;xe++){let be=re[xe];st(Y,H,E,be)}qe&&Fe.render(E);for(let xe=0,we=re.length;xe<we;xe++){let be=re[xe];Wt(p,E,be,be.viewport)}}else H.length>0&&st(Y,H,E,k),qe&&Fe.render(E),Wt(p,E,k);C!==null&&S===0&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(_,E,k),ht.resetDefaultState(),M=-1,x=null,v.pop(),v.length>0?(d=v[v.length-1],K===!0&&se.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Xe(E,k,Z,Y){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||W.intersectsSprite(E)){Y&&Te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let xe=J.update(E),we=E.material;we.visible&&p.push(E,xe,we,Z,Te.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||W.intersectsObject(E))){let xe=J.update(E),we=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Te.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Te.copy(xe.boundingSphere.center)),Te.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(we)){let be=xe.groups;for(let Ue=0,ze=be.length;Ue<ze;Ue++){let Ne=be[Ue],$e=we[Ne.materialIndex];$e&&$e.visible&&p.push(E,xe,$e,Z,Te.z,Ne)}}else we.visible&&p.push(E,xe,we,Z,Te.z,null)}}let re=E.children;for(let xe=0,we=re.length;xe<we;xe++)Xe(re[xe],k,Z,Y)}function Wt(E,k,Z,Y){let H=E.opaque,re=E.transmissive,xe=E.transparent;d.setupLightsView(Z),K===!0&&se.setGlobalState(_.clippingPlanes,Z),Y&&Se.viewport(P.copy(Y)),H.length>0&&It(H,k,Z),re.length>0&&It(re,k,Z),xe.length>0&&It(xe,k,Z),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function st(E,k,Z,Y){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new er(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?ra:or,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let re=d.state.transmissionRenderTarget[Y.id],xe=Y.viewport||P;re.setSize(xe.z*_.transmissionResolutionScale,xe.w*_.transmissionResolutionScale);let we=_.getRenderTarget();_.setRenderTarget(re),_.getClearColor(N),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),qe&&Fe.render(Z);let be=_.toneMapping;_.toneMapping=Nr;let Ue=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),K===!0&&se.setGlobalState(_.clippingPlanes,Y),It(E,Z,Y),R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re),ke.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ne=0,$e=k.length;Ne<$e;Ne++){let gt=k[Ne],Yt=gt.object,kt=gt.geometry,dt=gt.material,He=gt.group;if(dt.side===Pi&&Yt.layers.test(Y.layers)){let fn=dt.side;dt.side=Mn,dt.needsUpdate=!0,jt(Yt,Z,Y,kt,dt,He),dt.side=fn,dt.needsUpdate=!0,ze=!0}}ze===!0&&(R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re))}_.setRenderTarget(we),_.setClearColor(N,V),Ue!==void 0&&(Y.viewport=Ue),_.toneMapping=be}function It(E,k,Z){let Y=k.isScene===!0?k.overrideMaterial:null;for(let H=0,re=E.length;H<re;H++){let xe=E[H],we=xe.object,be=xe.geometry,Ue=Y===null?xe.material:Y,ze=xe.group;we.layers.test(Z.layers)&&jt(we,k,Z,be,Ue,ze)}}function jt(E,k,Z,Y,H,re){E.onBeforeRender(_,k,Z,Y,H,re),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(_,k,Z,Y,E,re),H.transparent===!0&&H.side===Pi&&H.forceSinglePass===!1?(H.side=Mn,H.needsUpdate=!0,_.renderBufferDirect(Z,k,Y,H,E,re),H.side=zi,H.needsUpdate=!0,_.renderBufferDirect(Z,k,Y,H,E,re),H.side=Pi):_.renderBufferDirect(Z,k,Y,H,E,re),E.onAfterRender(_,k,Z,Y,H,re)}function Tt(E,k,Z){k.isScene!==!0&&(k=Be);let Y=ae.get(E),H=d.state.lights,re=d.state.shadowsArray,xe=H.state.version,we=ce.getParameters(E,H.state,re,k,Z),be=ce.getProgramCacheKey(we),Ue=Y.programs;Y.environment=E.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(E.isMeshStandardMaterial?q:w).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ue===void 0&&(E.addEventListener("dispose",Ge),Ue=new Map,Y.programs=Ue);let ze=Ue.get(be);if(ze!==void 0){if(Y.currentProgram===ze&&Y.lightsStateVersion===xe)return mt(E,we),ze}else we.uniforms=ce.getUniforms(E),E.onBeforeCompile(we,_),ze=ce.acquireProgram(we,be),Ue.set(be,ze),Y.uniforms=we.uniforms;let Ne=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=se.uniform),mt(E,we),Y.needsLights=Bn(E),Y.lightsStateVersion=xe,Y.needsLights&&(Ne.ambientLightColor.value=H.state.ambient,Ne.lightProbe.value=H.state.probe,Ne.directionalLights.value=H.state.directional,Ne.directionalLightShadows.value=H.state.directionalShadow,Ne.spotLights.value=H.state.spot,Ne.spotLightShadows.value=H.state.spotShadow,Ne.rectAreaLights.value=H.state.rectArea,Ne.ltc_1.value=H.state.rectAreaLTC1,Ne.ltc_2.value=H.state.rectAreaLTC2,Ne.pointLights.value=H.state.point,Ne.pointLightShadows.value=H.state.pointShadow,Ne.hemisphereLights.value=H.state.hemi,Ne.directionalShadowMap.value=H.state.directionalShadowMap,Ne.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ne.spotShadowMap.value=H.state.spotShadowMap,Ne.spotLightMatrix.value=H.state.spotLightMatrix,Ne.spotLightMap.value=H.state.spotLightMap,Ne.pointShadowMap.value=H.state.pointShadowMap,Ne.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=ze,Y.uniformsList=null,ze}function Et(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=la.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function mt(E,k){let Z=ae.get(E);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function ii(E,k,Z,Y,H){k.isScene!==!0&&(k=Be),R.resetTextureUnits();let re=k.fog,xe=Y.isMeshStandardMaterial?k.environment:null,we=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xn,be=(Y.isMeshStandardMaterial?q:w).get(Y.envMap||xe),Ue=Y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ze=!!Z.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ne=!!Z.morphAttributes.position,$e=!!Z.morphAttributes.normal,gt=!!Z.morphAttributes.color,Yt=Nr;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Yt=_.toneMapping);let kt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,dt=kt!==void 0?kt.length:0,He=ae.get(Y),fn=d.state.lights;if(K===!0&&(ie===!0||E!==x)){let Nn=E===x&&Y.id===M;se.setState(Y,E,Nn)}let _t=!1;Y.version===He.__version?(He.needsLights&&He.lightsStateVersion!==fn.state.version||He.outputColorSpace!==we||H.isBatchedMesh&&He.batching===!1||!H.isBatchedMesh&&He.batching===!0||H.isBatchedMesh&&He.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&He.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&He.instancing===!1||!H.isInstancedMesh&&He.instancing===!0||H.isSkinnedMesh&&He.skinning===!1||!H.isSkinnedMesh&&He.skinning===!0||H.isInstancedMesh&&He.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&He.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&He.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&He.instancingMorph===!1&&H.morphTexture!==null||He.envMap!==be||Y.fog===!0&&He.fog!==re||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==se.numPlanes||He.numIntersection!==se.numIntersection)||He.vertexAlphas!==Ue||He.vertexTangents!==ze||He.morphTargets!==Ne||He.morphNormals!==$e||He.morphColors!==gt||He.toneMapping!==Yt||He.morphTargetsCount!==dt)&&(_t=!0):(_t=!0,He.__version=Y.version);let Li=He.currentProgram;_t===!0&&(Li=Tt(Y,k,H));let lo=!1,ri=!1,da=!1,Lt=Li.getUniforms(),vi=He.uniforms;if(Se.useProgram(Li.program)&&(lo=!0,ri=!0,da=!0),Y.id!==M&&(M=Y.id,ri=!0),lo||x!==E){Se.buffers.depth.getReversed()?(ne.copy(E.projectionMatrix),Wg(ne),Xg(ne),Lt.setValue(D,"projectionMatrix",ne)):Lt.setValue(D,"projectionMatrix",E.projectionMatrix),Lt.setValue(D,"viewMatrix",E.matrixWorldInverse);let qn=Lt.map.cameraPosition;qn!==void 0&&qn.setValue(D,Le.setFromMatrixPosition(E.matrixWorld)),X.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,ri=!0,da=!0)}if(H.isSkinnedMesh){Lt.setOptional(D,H,"bindMatrix"),Lt.setOptional(D,H,"bindMatrixInverse");let Nn=H.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Lt.setValue(D,"boneTexture",Nn.boneTexture,R))}H.isBatchedMesh&&(Lt.setOptional(D,H,"batchingTexture"),Lt.setValue(D,"batchingTexture",H._matricesTexture,R),Lt.setOptional(D,H,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",H._indirectTexture,R),Lt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",H._colorsTexture,R));let yi=Z.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&Oe.update(H,Z,Li),(ri||He.receiveShadow!==H.receiveShadow)&&(He.receiveShadow=H.receiveShadow,Lt.setValue(D,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(vi.envMap.value=be,vi.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(vi.envMapIntensity.value=k.environmentIntensity),ri&&(Lt.setValue(D,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&Dt(vi,da),re&&Y.fog===!0&&Ae.refreshFogUniforms(vi,re),Ae.refreshMaterialUniforms(vi,Y,F,G,d.state.transmissionRenderTarget[E.id]),la.upload(D,Et(He),vi,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(la.upload(D,Et(He),vi,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Lt.setValue(D,"center",H.center),Lt.setValue(D,"modelViewMatrix",H.modelViewMatrix),Lt.setValue(D,"normalMatrix",H.normalMatrix),Lt.setValue(D,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Nn=Y.uniformsGroups;for(let qn=0,cu=Nn.length;qn<cu;qn++){let ps=Nn[qn];U.update(ps,Li),U.bind(ps,Li)}}return Li}function Dt(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Bn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,k,Z){ae.get(E.texture).__webglTexture=k,ae.get(E.depthTexture).__webglTexture=Z;let Y=ae.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=Z===void 0,Y.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){let Z=ae.get(E);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0};let xi=D.createFramebuffer();this.setRenderTarget=function(E,k=0,Z=0){C=E,T=k,S=Z;let Y=!0,H=null,re=!1,xe=!1;if(E){let be=ae.get(E);if(be.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(be.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(be.__hasExternalTextures)R.rebindTextures(E,ae.get(E.texture).__webglTexture,ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ne=E.depthTexture;if(be.__boundDepthTexture!==Ne){if(Ne!==null&&ae.has(Ne)&&(E.width!==Ne.image.width||E.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(xe=!0);let ze=ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[k])?H=ze[k][Z]:H=ze[k],re=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?H=ae.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?H=ze[Z]:H=ze,P.copy(E.viewport),B.copy(E.scissor),L=E.scissorTest}else P.copy(oe).multiplyScalar(F).floor(),B.copy(Re).multiplyScalar(F).floor(),L=Ce;if(Z!==0&&(H=xi),Se.bindFramebuffer(D.FRAMEBUFFER,H)&&Y&&Se.drawBuffers(E,H),Se.viewport(P),Se.scissor(B),Se.setScissorTest(L),re){let be=ae.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,be.__webglTexture,Z)}else if(xe){let be=ae.get(E.texture),Ue=k;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.__webglTexture,Z,Ue)}else if(E!==null&&Z!==0){let be=ae.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,be.__webglTexture,Z)}M=-1},this.readRenderTargetPixels=function(E,k,Z,Y,H,re,xe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){Se.bindFramebuffer(D.FRAMEBUFFER,we);try{let be=E.texture,Ue=be.format,ze=be.type;if(!X.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-Y&&Z>=0&&Z<=E.height-H&&D.readPixels(k,Z,Y,H,Ve.convert(Ue),Ve.convert(ze),re)}finally{let be=C!==null?ae.get(C).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(E,k,Z,Y,H,re,xe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){let be=E.texture,Ue=be.format,ze=be.type;if(!X.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-Y&&Z>=0&&Z<=E.height-H){Se.bindFramebuffer(D.FRAMEBUFFER,we);let Ne=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ne),D.bufferData(D.PIXEL_PACK_BUFFER,re.byteLength,D.STREAM_READ),D.readPixels(k,Z,Y,H,Ve.convert(Ue),Ve.convert(ze),0);let $e=C!==null?ae.get(C).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,$e);let gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gg(D,gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ne),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,re),D.deleteBuffer(Ne),D.deleteSync(gt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,Z=0){E.isTexture!==!0&&(us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);let Y=Math.pow(2,-Z),H=Math.floor(E.image.width*Y),re=Math.floor(E.image.height*Y),xe=k!==null?k.x:0,we=k!==null?k.y:0;R.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,xe,we,H,re),Se.unbindTexture()};let Qt=D.createFramebuffer(),en=D.createFramebuffer();this.copyTextureToTexture=function(E,k,Z=null,Y=null,H=0,re=null){E.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],k=arguments[2],re=arguments[3]||0,Z=null),re===null&&(H!==0?(us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=H,H=0):re=0);let xe,we,be,Ue,ze,Ne,$e,gt,Yt,kt=E.isCompressedTexture?E.mipmaps[re]:E.image;if(Z!==null)xe=Z.max.x-Z.min.x,we=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,Ue=Z.min.x,ze=Z.min.y,Ne=Z.isBox3?Z.min.z:0;else{let yi=Math.pow(2,-H);xe=Math.floor(kt.width*yi),we=Math.floor(kt.height*yi),E.isDataArrayTexture?be=kt.depth:E.isData3DTexture?be=Math.floor(kt.depth*yi):be=1,Ue=0,ze=0,Ne=0}Y!==null?($e=Y.x,gt=Y.y,Yt=Y.z):($e=0,gt=0,Yt=0);let dt=Ve.convert(k.format),He=Ve.convert(k.type),fn;k.isData3DTexture?(R.setTexture3D(k,0),fn=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),fn=D.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),fn=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let _t=D.getParameter(D.UNPACK_ROW_LENGTH),Li=D.getParameter(D.UNPACK_IMAGE_HEIGHT),lo=D.getParameter(D.UNPACK_SKIP_PIXELS),ri=D.getParameter(D.UNPACK_SKIP_ROWS),da=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,kt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,kt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ue),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ne);let Lt=E.isDataArrayTexture||E.isData3DTexture,vi=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let yi=ae.get(E),Nn=ae.get(k),qn=ae.get(yi.__renderTarget),cu=ae.get(Nn.__renderTarget);Se.bindFramebuffer(D.READ_FRAMEBUFFER,qn.__webglFramebuffer),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,cu.__webglFramebuffer);for(let ps=0;ps<be;ps++)Lt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ae.get(E).__webglTexture,H,Ne+ps),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ae.get(k).__webglTexture,re,Yt+ps)),D.blitFramebuffer(Ue,ze,xe,we,$e,gt,xe,we,D.DEPTH_BUFFER_BIT,D.NEAREST);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||ae.has(E)){let yi=ae.get(E),Nn=ae.get(k);Se.bindFramebuffer(D.READ_FRAMEBUFFER,Qt),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,en);for(let qn=0;qn<be;qn++)Lt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yi.__webglTexture,H,Ne+qn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yi.__webglTexture,H),vi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nn.__webglTexture,re,Yt+qn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nn.__webglTexture,re),H!==0?D.blitFramebuffer(Ue,ze,xe,we,$e,gt,xe,we,D.COLOR_BUFFER_BIT,D.NEAREST):vi?D.copyTexSubImage3D(fn,re,$e,gt,Yt+qn,Ue,ze,xe,we):D.copyTexSubImage2D(fn,re,$e,gt,Ue,ze,xe,we);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vi?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(fn,re,$e,gt,Yt,xe,we,be,dt,He,kt.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(fn,re,$e,gt,Yt,xe,we,be,dt,kt.data):D.texSubImage3D(fn,re,$e,gt,Yt,xe,we,be,dt,He,kt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,re,$e,gt,xe,we,dt,He,kt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,re,$e,gt,kt.width,kt.height,dt,kt.data):D.texSubImage2D(D.TEXTURE_2D,re,$e,gt,xe,we,dt,He,kt);D.pixelStorei(D.UNPACK_ROW_LENGTH,_t),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Li),D.pixelStorei(D.UNPACK_SKIP_PIXELS,lo),D.pixelStorei(D.UNPACK_SKIP_ROWS,ri),D.pixelStorei(D.UNPACK_SKIP_IMAGES,da),re===0&&k.generateMipmaps&&D.generateMipmap(fn),Se.unbindTexture()},this.copyTextureToTexture3D=function(E,k,Z=null,Y=null,H=0){return E.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],k=arguments[3],H=arguments[4]||0),us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,Z,Y,H)},this.initRenderTarget=function(E){ae.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){T=0,S=0,C=null,Se.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var fw="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAH//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHH//////4AAAAP////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////5//AfP///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8/////////////8//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPx///////+D/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////////8AAAAAAAAAAACEAAAAAAB//wAAAAAAAAAAAAB/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//+/////8f////////////////4AAAAAAAAAIf///gAAAAAH8AAAAAAAAAAAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////wAf///////////////AAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAP//////4AA///////////////+AAAAAAAAAH//8CAAAAAAAAAAAAAAAAAAAAAAA//zwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4B/4+D/9////AB////////////////4AAAAAAAAAD///wAAAAAAAAAAAAAAAAAAAAAAAAH3/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgB/8/g/z///8H/////////////////4AAAAAAAAAAP/x+AAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQ/4AACF+AH///gAf////////////////4AAAAAAAAAAB/h/wAAAAAAAAAAAAAAAAAAAAAAAAgCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wEAAAAD8AD//4gAf////////////////8AAAAAAAAAAH+AIAAAAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAOAAD3/4////gAH/////////////////AAAAAAAAAAAeAAAAAAAAAAAAAAAA/AAAAAAAAAAD/8/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8f4fID/4/+f//gAAD////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAAAAA/B////+AAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEA//v+D/4I/+D/AAAAAAAP////////////4AAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAA////////gAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///+APx+////wAAAAAAP////////////4AAAAAAAAAAAAAAAAAAAAAAAAH/8AAAAAAAA/////////AAAAAAAH//z/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/4AADz+f///4AAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAB////////gAAAAAAAAf/gfAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/+A8AAAAAPwHwCAAAAAAAA////////////8AAAAAAAAAAAAAAAAAAAAAAAAf4AAAAAAAAD////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//gAAPAH8f+H4E/AAAAAAAf///////////wAAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAAB////////////8A/wAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///AB/w/9/4fj+/8AAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAAAAD/AAAAQAAB////////////+A//AAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/z/8M/B///w///v8AAAAAAH//////////8AAAAAAAAAAAAAAAAAAAAAAAAP8AAAA/xgB////////////////AAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//v//+/Af+cB////+AAAAAAH//////////0AAAAAAAAAAAAAAAAAAAAAAAA/4AAAA/xx8////////////////gAAP///AAAAAAAAAAwAAAAAAAAAAAAAAAAA//f////gH+eA/////xAAAAAP//////////4AAAAAAAAAAAAAAAAAAAAAAAAf8AAAB/j/////////////////+AgQn///gAAAAAAAAA+AAAAAADwAAAAAAAAAD/D////gBx/g//////gAAAACf/////////8AAAAAAAAAAAAAAAQIAAAAAAAf/AAAf/v//////////////////x//////4AIAAAAAAH4AAAAAB//wgAAAAAAABAH////wAB/w///////gAAAB/////////9+AAAAAAAAAAAAAAA//AAAAAAAB/wAAf/j////////////////////////////AAAAAAHAAAAAA/////4gAAACcEAA/////4R/4P//////4AAAD//////////8AAAAAAAAAAAAAA///4AAAAAAAAAAAP/z////////////////////////////wAACAAAAAAAAD///////gAf/+N8B/////w+fwAP/9///8AAAD//////////gAAAAAAAAAAAAAP///+AAAAAAAAA/wP/3////////////////////////////w+BD/8AAAAAAH///////8D/////+f////D/n+QP/AH//+AAAAZ////////8AAAAAAAAAAAAAB//////wAAAAAAAf8f/3///////////////////////////////x//8gAAAH////////////////8f//fAZH+8P/AP//gAAAAB////////gAAAAAAAAAAAAAP//////8AIAABgEP/w/5///////////////////////////////////+AAAP/////////////////gD/8A/f/8P+APH//AAAAP///////+AAAAAAAAAAAAAAf///////gH4AP///////////////////////////////////////////wAAAf/////////////////4//////8f/AfD//4AAAf//////gAAAAAAAAAAAAAAB////////4D8////////4////////////////////////////////////+AAAP///////////////////////////APD//8AAA//////+AAAAAAAAAAAAAAAD////////+Hw////////z////////////////////////////////////9+AAZ//////////////////////////8AAH///4AAf/////8AAAAAEAAAAAAAAAH////////+B/////////f//////////////////////////////////////gP//////////////////////////zwAAP///wAA//////wAAA8EPgAAAAAAAAf//////w/4//////////////////////////////////////////////v//5///////////////////////////sAAAf/w/gAAP/////AAAB///gAAAAAAAA///4P//8CD//////////////////////////////////////////////0f4AP//////////////////////////PgA///8fAAAH///+AAAAAH//4AAAAAAAB///gP//8If//////////////////////////////////////////////gP4AH//////////////////////////f4D////iAAAH///4AAAAA///wAAAAAAAD///gf//8f///////////////////////////////////////////////AA4AAi////////////////////////8f+g/n//wAAAH///4AAAAAD//gAAAAAAAH///h////v//////////////////////////////////////////////4AADwABP//////////////////////+B/PwAA//wAAAD///wAAAAAP/gAAAAAAAAf//8P///////////////////////////////////////////////////4AAD+A////////////////////////+AIAgAB/34AAAB///wAAAAAACAAAAAAAAB///wf///////////////////////////////////////////////////8AAAIA////////////////////////+AAeAQAf9wAAAAf/+AAAAAAAAAAAAAAAB////A////////////////////////////////////////////////////+AAAAD////////////////////////AAAwd/+A/AAAAAP/+AAAAAAAAAAAAAAAD////Af//////////////////////////////////////////////7///8CAAAAH///////////////////////+AAAAZ//gBAAAAAH//AAAAAAAAAAAAAAAH///+Af//////////////////////////////////////////////3///wAAAAAB///////////////////////+AAAAA//+AAAAAAH/+AAAAAAAAAAAAAAAH///+Af////////////////////////////////////////////weH//8AAAAAAB///////////////////////8AAAAA//+AAAAAAB/8AAAAAAAAAAAAAAAD////A/////////////////////////////////////////////AIf//4AAAAAAe////n8P////////////////4AAAAAf/+AIAAAAAA8AAAAAAAAAAAAAAAD////wP+D/////////////////////////////////////////+AB/+HAAAAAAAOP//+P8Ag///////////////4AAAAAf/+AcAAAAAAAAAAAAAAAAAAAAAAD////gEEH/////////////////////////////////////////4AD/ICAAAAAAAAB//8OAAAD//////////////4AAAAA///A+AAAAAAAAAAAAAAAAAAAAAAB////gD/////////////////////////////////////////8P+AP4AAAAAAAAAAAz//AAAAA///////////////AAAAD///x/AAAAAAAAAAAAAAAAAAAfAAB/j//AD///////////////////////////////////////gAAPAA/wAAAAAAAAAAABP8AAAAAP//////////////AAAAAf////gAAAAAAAAAAAAAAAAAAeAAAOD/8AA//////////////////////////////////////+AAAAAD/gAAAAAAAAAAAAPzwAAAAAP/////////////gAAAAP////wAAAAAAAAAAAAAAAAAA/4AAAF/4AE//////////////////////////////////////8AAAAAf/4AAAAAAAAAAAA/PAAAAAAP/////////////+AAAAP////4AAAAAAAAAAAAAAAAAA/wAAB9/4Af//////////////////////////////////////wAAAAAf/4AAAAAAAAAAAB+MAAAAAAD//////////////wAAAP////8AAAAAAAAAAAAAAAAAB/wAAD4/wA///////////////////////////////////////gAAAAB//4AAAAAAAAAAAPwAAAAAAAB//////////////8AAAP////4AAAAAAAAAAAAAAAAAA/gAAD8/wA//////////////////////////////////////+AAAAAB//4AAAAAAAAAAA/wAAAAAAAA///////////////wAAf/////AAAAAAAAAAAAAAAAAA/wAAD3+AA//////////////////////////////////////8AAAAAD//AAAAAAAAAAAPwAAAAAAAAA////////////////8B//////gAAAAAAAAAAAAAAAAO/4AABz+AA//////////////////////////////////////wAAAAAD//AAAAAAAAAAA8AAAAAAAAAAP///////////////8P///////AAAAAAAAAAAAAAAAfv8AABwgP3//////////////////////////////////////8AAAAAD//gAAAAAAAAAAgAAAAAAAAAHv///////////////8H///////AAAAAAAAAAAAAAAA/B/AAB/9////////////////////////////////////////8cMAAAB/4AAAAAAAAAAAAAAAAAAAAAHh///////////////8H///////wAAAAAAAAAAAAAAD/A/AAv///////////////////////////////////////////+EAAAB/4AAAAAAAAAAAAAAAAAAAAAHB///////////////8D///////4AAAAAAAAAAAAAAB/P/gH/////////////////////////////////////////////8AAAB/4AAAAAAAAAAAAAAAAAAAAABB///////////////+D///////4AAAAAAAAAAAAAAB+P/8P/////////////////////////////////////////////+AAAB/AAAAAAAAAAAAAAAAAAAAAAAwP///////////////D///////4AAAAAAAAAAAAAAB+H/8P/////////////////////////////////////////////+AAAA+AAAAAAAAAAAAAAAAAAAAAAAAP///////////////n///////8AAAAAAAAAAAAAADgf/4f/////////////////////////////////////////////eAAAA+AAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////4AAAAAAAAAAAAAAAAH/5//////////////////////////////////////////////OAAAAQAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////hwAAAAAAAAAAAAAAAAP/3//////////////////////////////////////////////PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////DwAAAAAAAAAAAAAAAA+AP//////////////////////////////////////////////PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////////8PgD9AAAAAAAAAAAAAAAAQI///////////////////////////////////////////////PgAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+//////////////////jz4H/wAAAAAAAAAAAAAAAAP//////////////////////////////////////////////+PgAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+f/////////////////P8Af/wAAAAAAAAAAAAAAAP///////////////////////////////////////////////+eQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPf//////////////////wAP/4AAAAAAAAAAAAAAAH///////////////////////////////////////////////+MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHf//////////////////wAf/4AAAAAAAAAAAAAAAH///////////////////////////////////////////////8MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////7/8CAGwAAAAAAAAAAAAAAAAf/////////////////f////////////////////////////4OAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////+GANwAAAAAAAAAAAAAAAAP////////////3///8B////////////////////////////wfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////////3AAAAAAAAAAAAAAAAAAAH//////////n8D///wB////////////////////////////gJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////gAAAAAAAAAAAAAAAAAAH//////////B+H//+AB///////////////////////////+AYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////////8AAAAAAAAAAAAAAAAAAAH////n/////D////8AB///////////////////////////8AYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////+fAAAAAAAAAAAAAAAAAAAAH////l////+A+H//4Af///////////////////////////4AeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////x8AAAAAAAAAAAAAAAAAAAAH////w////8AQB//8A////////////////////////////4AfIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////BwAAAAAAAAAAAAAAAAAAPwH//8P8P///8AAA//+A////////////////////////////wA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////4AAAAAAAAAAAAAAAAAAAB/////wn8H///4AAAf/+Af///////////////////////////AD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////4AAAAAAAAAAAAAAAAAAAA////ABn+B///wAAAD/8AD/////////////////////////8cAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////8AAAAAAAAAAAAAAAAAAAA////ABz/A///wAeAB//AC/////////////////////////8AAHnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////+AAAAAAAAAAAAAAAAAAAB////gBg/4P//4D/AB//gAf////////////////////////wAAHiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////4AAAAAAAAAAAAAAAAAAAA///+AAgf8P/////wf//wAf////////////////////////wAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////gAAAAAAAAAAAAAAAAAAAA///wADwD/P//z//////4AP////////////////////////wAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////4AAAAAAAAAAAAAAAAAAAAA///gADwB/v/i///////4D//////////////////////j//gAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAAAAAAAAAAAAB///AADwAYn/B///////4B//////////////////////P/8AAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////gAAAAAAAAAAAAAAAAAAAAB///AADwAOD+D///////wB/////////////////////+GD8AAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////gAAAAAAAAAAAAAAAAAAAAD///gABAAeB/B///////gA/////////////////////wIH+AAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////AAAAAAAAAAAAAAAAAAAAAB///AAAAf4A/j///////gA/////////////////////4AH/AAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////+AAAAAAAAAAAAAAAAAAAAAA//+AAAA/4A/g///////wA/////////////////////8QH/AAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////+AAAAAAAAAAAAAAAAAAAAAA//8AA4aHgAeAf//////8A//////////////////////+AfgAE/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////+AAAAAAAAAAAAAAAAAAAAAA7/wP//+DgAcAf//////+A///////////////////////A/gAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////+AAAAAAAAAAAAAAAAAAAAAAB4Af//8AAAOABh5////////////////////////////wAfgAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////+AAAAAAAAAAAAAAAAAAAAAAAwH///8AAABAAAM////////////////////////////AAfgB//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////8AAAAAAAAAAAAAAAAAAAAAAB/////8AAAB+ADx///////////////////////////+AAfgf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////8AAAAAAAAAAAAAAAAAAAAAAB/////8AAAAQAD5///////////////////////////+AA+B//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////gAAAAAAAAAAAAAAAAAAAAAAD/////4AAAAAAAB////////////////////////////gA4H/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////AAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAD////////////////////////////gAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAD////////////////////////////wAA/6QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAB///////8AB8AAAH////////////////////////////wAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////gAAAAAAAAAAAAAAAAAAAAAAB////////gD/AAAH////////////////////////////4AAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAAAAAAAAAAAAAAAAAAAAAB////////gH/+AQP////////////////////////////8AAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAef//////////AAAAAAAAAAAAAAAAAAAAAAAD////////8D//5/P////////////////////////////8AAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAef//////////AAAAAAAAAAAAAAAAAAAAAAAD/////////n/////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOP//////////AAAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPH///////wE/AAAAAAAAAAAAAAAAAAAAAAAD///////////////////3///////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADn/////4DwAPgAAAAAAAAAAAAAAAAAAAAAAH///////////////////h///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB3/////gAAAPgAAAAAAAAAAAAAAAAAAAAAAP///////////////////h///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB7////+AAAAPgAAAAAAAAAAAAAAAAAAAAAD////////////////////g///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH9////8AAAAPgAAAAAAAAAAAAAAAAAAAAAH///////////////5////wf//////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8f///8AAAAPwgAAAAAAAAAAAAAAAAAAAAH///////////////x////4H//////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///8AAAAHz4AAAAAAAAAAAAAAAAAAAAP///////////////w////+D9/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOH///8AAAADyQAAAAAAAAAAAAAAAAAAAAf///////////////4f///+gS/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHH///8AAAADwQAAAAAAAAAAAAAAAAAAAA////////////////4f///+wG/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHh///4AAAABxgAAAAAAAAAAAAAAAAAAAA////////////////8P////wOB///////////////////+IAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHg///4AAAAABgAAAAAAAAAAAAAAAAAAAB////////////////+P////geAAAP////////////////8cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwf//4AAAAABgAAAAAAAAAAAAAAAAAAAB////////////////+P//////AAAP////////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYP//4AAAAAAgAAAAAAAAAAAAAAAAAAAD/////////////////D//////8AAP////////////////g8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcH//4AAAAPgAAAAAAAAAAAAAAAAAAAAH/////////////////B//////8AAB///////////////+A4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYH//4AAAB/5AAAAAAAAAAAAAAAAAAAAH/////////////////g///////AAA///////////////8A4AAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAD//4AAAB3/gAAAAAAAAAAAAAAAAAAAP/////////////////w///////AAA///////3//////+gAQAAAAAAAAAAAAAAAAAAAAAAAAABYAAAAAAAAAAAAAAAAD//4AABDAfwAAAAAAAAAAAAAAAAAAAP/////////////////w//////+AAAf//////j//////wAAQAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAB//8AA/gAB+AAAAAAAAAAAAAAAAAAAf/////////////////4//////+AAAf/////AD////+HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAD//8AB/gAB/gAAAAAAAAAAAAAAAAAAf/////////////////wf/////4AAAOf////gD////8GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAD//8AB/AAAfwAAAAAAAAAAAAAAAAAAH/////////////////wf/////4AAAAf///+AB////4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAB//+AD+AAA/n+AAAAAAAAAAAAAAAAAH/////////////////4H/////wAAAAf///8AA////wPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAA///AD/AAAAD/AAAAAAAAAAAAAAAAAH/////////////////4H/////wAAAAf///4AAf///wfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAP//4/+AAAgd/3AAAAAAAAAAAAAAAAH/////////////////4D/////wAAAAf///gAAP///weAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////+AAB8f/ngAAAAAAAAAAAAAAAH/////////////////8B/////AAAAAP///AAAP///4IAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////8AAA8AwHgAAAAAAAAAAAAAAAH/////////////////+B////+AAAAAP//+AAAH///8AAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAH/////////////////+A////4AAAAAP//4AAAH///8AAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAP//////////////////Af///QAAAAAH//4AAAH///+AAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//4QAAAAAAAAAAAAAAAAAAAAAAH//////////////////Af//4AAAAAAH//wAAAP3///gAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHD///AAAAAAAAAAAAAAAAAAAAAAP//////////////////gf//4AAAAAAH//AAAAGH///gAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAP//////////////////wf//gAAAAAAD/+AAAAAH///wAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAA///////////////////4f/8AAAAAAAD/+AAAAAH///wAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAAAAAAAAAAAAAAAAf//////////////////+P/wAAAAAAAB/+AAAAAD///wAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAAAAAAAAAAAAAAAAP///////////////////P+gAAAAAAAB/+AAAAAD///4AAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAAAAAAAAAAP////////////////////8AAAAAAAAB/+AAAAAB///4AAA9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAAP////////////////////gAAAAAAAAB/8AAAAAB///4AAAYOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wAAAyAAAAAAAAAAAAAAAAAP///////////////////4ABgAAAAAAA/8AAAAAD4f/4AAAIHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAD2AAAAAAAAAAAAAAAAAH///////////////////4AHgAAAAAAA/8AAAAABwP/4AAAHnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAA/ngAAAAAAAAAAAAAAAAD///////////////////4B/gAAAAAAAf8AAAAABwP/gAABDvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAB///H+AAAAAAAAAAAAAAA///////////////////8f/gAAAAAAAP8AAAAADgP/AAADH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAB////uAAAAAAAAAAAAAAA//////////////////////AAAAAAAAP8AAAAABgD+AAAGD2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4MD/f//4AAAAAAAAAAAAAAAf/////////////////////AAAAAAAAPyAAAAABgA4AAAMDyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+/H////+AAAAAAAAAAAAAAAP/////////////////////AAAAAAAAH7AAAAABwBwAAAcBjgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////AAAAAAAAAAAAAAAH////////////////////+AAAAAAAAHngAAAADwAgAAAQAngAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/x//////gAAAAAAAAAAAAAAH////////////////////+AAAAAAAADHgAAAAD4AAAAAgD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADx//////wAAAAAAAAAAAAAAD////////////////////8AAAAAAAABHwAAAAD4AAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAw//////8AAAAAAAAAAAAAAB////////////////////8AAAAAAAAAHwAAAAAYAAAAAAHvwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAA////////////////////4AAAAAAAAAHwAAAAAfAAAABgCegAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////+EAAAAAAAAAAAAAAP///////////////////4AAAAAAAAADwAAAAAPgAAADwAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////gAAAAAAAAAAAAAD///4D//////////////wAAAAAAAAACAAAAAAPwAAAH4ACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAB//+AD//////////////wAAAAAAAAAAAAAAD4PwAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////+AAAAAAAAAAAAAB/h4AD//////////////gAAAAAAAAAAAAAAD8H4AAA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////AAAAAAAAAAAAAAIAAAB7/////////////AAAAAAAAAAAAAAAB+H4AAA/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////AAAAAAAAAAAAAAAAAAAB////////////+AAAAAAAAAAAAAAAA/n4AAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////AAAAAAAAAAAAAAAAAAAAf///////////+AAAAAAAAAAAAAAAAPz4AAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////AAAAAAAAAAAAAAAAAAAAf///////////8AAAAAAAAAAAAAAAAH78AA//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAf///////////wAAAAAAAAAAAAAAAAH/8AE//4AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////4AAAAAAAAAAAAAAAAAAAf///////////AAAAAAAAAAAAAAAAAB/eAH//wACHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////4AAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAB/mAP//4cGPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////wAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAA/4AP//8/8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////gAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAA/8Af//h/4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////+AAAAAAAAAAAAAAAAAAA///////////wAAAAAAAAAAAAAAAAAAf4AP//hgAEAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////+4AAAAAAAAAAAAAAAAAB///////////gAAAAAAAAAAAAAAAAAAP4AH//zvgCH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAB///////////AAAAAAAAAAAAAAAAAAAP+AH//D+gAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////gAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAH/AD//D+AAB+DgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////0AAAAAAAAAAAAAAAAA//////////8AAAAAAAAAAAAAAAAAAAH/wD//D8AAA+P8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////+AAAAAAAAAAAAAAAAP/////////4AAAAAAAAAAAAAAAAAAAD/wD//H+ADh+f/gAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////AAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAAAB/4Av+D+B/4f//8AAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////gAAAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAAAAA/wAAeB+AwEf///wADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////wAAAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAAAAAfwAASBnAAAY///4AHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////8AAAAAAAAAAAAAAAB/////////gAAAAAAAAAAAAAAAAAAAAPwAAABtgAAAf//8AHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAB/////////AAAAAAAAAAAAAAAAAAAAAHwAAADjgAACB//8J8EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAA/////////AAAAAAAAAAAAAAAAAAAAAB+AAABhAAADA///P4GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////4AAAAAAAAAAAAAAA/////////AAAAAAAAAAAAAAAAAAAAAAfhAAAAAAADA///3wDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////4AAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAA//8AAAAAACAf//wADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////4AAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAAP/8AAAAAAAAf//gAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////4AAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAAA//gAAAAAAA///wAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////wAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAAAB/89zB4AAB/+D4AAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////wAAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAAAAAQ//HwAAAB+B4AAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////gAAAAAAAAAAAAAAAf////////wAAAAAAAAAAAAAAAAAAAAAAAABhAfAAAAA8A+AAAaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////gAAAAAAAAAAAAAAAP////////wAAAAAAAAAAAAAAAAAAAAAAAAAHwcAAAAAAAfgAAdAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////AAAAAAAAAAAAAAAAP////////4AAAAAAAAAAAAAAAAAAAAAAAAAAw4AAAAAAAfwAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////+AAAAAAAAAAAAAAAAH////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAwAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////8AAAAAAAAAAAAAAAAH////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////4AAAAAAAAAAAAAAAAH////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAdYAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////4AAAAAAAAAAAAAAAAP////////4AAcAAAAAAAAAAAAAAAAAAAAAAAAAAD/8AeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAP////////8AAcAAAAAAAAAAAAAAAAAAAAAAAAAAH/8AfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAf////////8AAcAAAAAAAAAAAAAAAAAAAAAAAAAAP/4AfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////gAAAAAAAAAAAAAAAAf////////8AB+AAAAAAAAAAAAAAAAAAAAAAAAAYf/4AfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////gAAAAAAAAAAAAAAAA/////////8AA+AAAAAAAAAAAAAAAAAAAAAAAAB8//wAfQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////gAAAAAAAAAAAAAAAA/////////8AB+AAAAAAAAAAAAAAAAAAAAAAAAD///wAf4AAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////gAAAAAAAAAAAAAAAA/////////4AH+AAAAAAAAAAAAAAAAAAAAAAAAH///wAf4AAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////gAAAAAAAAAAAAAAAB/////////4Af+AAAAAAAAAAAAAAAAAAAAAAAAP///+A/4AAAAAAGAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////gAAAAAAAAAAAAAAAB/////////4D/+AAAAAAAAAAAAAAAAAAAAAAAA/////A/4AAAAAADAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////AAAAAAAAAAAAAAAAB/////////gD/8AAAAAAAAAAAAAAAAAAAAAAAB/////w/8AAAAAABAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////AAAAAAAAAAAAAAAAB/////////AH/4AAAAAAAAAAAAAAAAAAAAAAAD/////5/8AAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////AAAAAAAAAAAAAAAAB////////4AD/4AAAAAAAAAAAAAAAAAAAAAAAD///////+AAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAB////////wAD/4AAAAAAAAAAAAAAAAAAAAAAAD///////+AAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAA////////gAD/4AAAAAAAAAAAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAAf//////+AAD/4AAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAAf//////+AAD/wAAAAAAAAAAAAAAAAAAAAAAD/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////8AAAAAAAAAAAAAAAAAP//////8AAD/wAAAAAAAAAAAAAAAAAAAAAAP/////////8AAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAP//////8AAH/gAAAAAAAAAAAAAAAAAAAAAB//////////8AAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAH//////+AAP/gAAAAAAAAAAAAAAAAAAAAAP//////////+AAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAH//////+AAP/AAAAAAAAAAAAAAAAAAAAAA///////////+AAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////gAAAAAAAAAAAAAAAAAD///////AAP/AAAAAAAAAAAAAAAAAAAAAB////////////wAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////gAAAAAAAAAAAAAAAAAD///////AAP/AAAAAAAAAAAAAAAAAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////gAAAAAAAAAAAAAAAAAAD///////AAH/AAAAAAAAAAAAAAAAAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////AAAAAAAAAAAAAAAAAAAD///////AAH/AAAAAAAAAAAAAAAAAAAAAB////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////8AAAAAAAAAAAAAAAAAAAD//////+AAH+AAAAAAAAAAAAAAAAAAAAAD////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAAAAAAAAAAAAAAB//////4AAD+AAAAAAAAAAAAAAAAAAAAAB////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAAAAAAAAAAAAAAAAAB//////gAAB4AAAAAAAAAAAAAAAAAAAAAA/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAAAAAAAAAAAAAAAAAB//////AAAAgAAAAAAAAAAAAAAAAAAAAAD/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAB//////AAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAAf////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////+AAAAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////4AAAAAAAAAAAAAAAAAAAAAH////8AAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////wAAAAAAAAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////wAAAAAAAAAAAAAAAAAAAAAB////wAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////gAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAH////w///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAAAAAAAAAA///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAH///4Af/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAH//+AAD/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////4AAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//4AAB/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAAAAAAAAAAA//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAA9////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////gAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+CAAAA5////4AAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////+eAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAT////wAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAH////wAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///AAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///AAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAAAAAAAf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHPAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYYAAAAAAAPPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//zgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf4AAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAfoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAb///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAb//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//wACQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP3wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAeAABAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAYAAAB/AA/wAAgAH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAAAAAA8AAAP/////gH///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////AIAAAAAP////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4//AAAB//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////gAAP//////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AH/////////wAA/////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAef/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/4P/////////wAB//////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAEAID4AAA/////////////wH////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/f/wAAAAAAAAAAAAAAAAAAAAAA/4///wf/////////////8AP////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAAAACAAA//////////////////////gP///////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///4AAAAAAAAAAAAAAAAHH/+f//////////////////////B/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAB/iAAAAAAB//n/4AAAAAAAAAAAAAAAAf/////////////////////////8B/////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAAAA//n/8AAAAAAAAAAAAAAAB/////////////////////////////////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAP/BAAQAAAAAQP/8AAAAAAAAAAAAAAAf////////////////////////////////////////////////////////////+AAAAAAAAAAAAAAAAAAAAHgQIAAAAH/wf//8AwgD///+AAAAAAAAAAAAAAH/////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAA8/wAgAAH/////////////+AAAAAAAAAAAAAAH/////////////////////////////////////////////////////////////4AAAAAAAAAAAAAAAAAB//+Hv//5AAD/////////////8AAAAAAAAAAAAAAD////////////////////////////////////////////////////////////+AAAAAAAAAAAAAAAAAD/////////+A8P////////////AAAAAAAAAAAAAAAP////////////////////////////////////////////////////////////wAAAAAAAAAAAAAAAeP/////////////////////////8AAAAAAAAAAAAAAD/////////////////////////////////////////////////////////////AAAAAAAAAAAAAAAAf//////////////////////////gAAAAAAAAAAAAAB/////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAf/////////////////////////wAAAAAAAAAAAAD///////////////////////////////////////////////////////////////8AAAAAAAAAAAAYAAP/////////////////////////4AAAAAAAAAAAAAP///////////////////////////////////////////////////////////////4AAAAAAAAAAAAf///////////////////////////AAAAAAAAAAAAAAD////////////////////////////////////////////////////////////////+AAAAAAAAAAAAf///////////////////////////4AAAAAAAAIAAAD/////////////////////////////////////////////////////////////////+AAAAAAAAAAHwf///////////////////////////gAAAAAAAH/4AA///////////////////////////////////////////////////////////////////8AAAAAAAAAP8A//////////////////////////gAAAAAAAAP/4AA///////////////////////////////////////////////////////////////////8AAAAAAAAAB/Af/////////////////////////AAAAAAAAAf/8AA//////////////////////////////////////////////////////////////////8AAAAAAAAAAAQAAAH///////////////////////4AAAAGAAD//8AAAA///////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAf///////////////////////8AB//gA///8AAAAP//////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAB/////////////////////////wA//gB//4AAAH////////////////////////////////////////////////////////////////4AAAAAAAAAAAAAD//////////////////////////////gBAAAQAAP//////////////////////////////////////////////////////////////////+AAAAAAAAAAAAAAP//////////////////////////////AAAAP/h////////////////////////////////////////////////////////////////////AAAAAAAAAAAAAAA///////////////////////////////gA////////////////////////////////////////////////////////////////////////8AAAAAAAAAAAAAB///////////////////////////////5//////////////////////////////////////////////////////////////////////////gAAAAAAAAAAAAB///////////////////////////////////////////////////////////////////////////////////////////////////////////wAAAAAAIAAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////4AAAf4f+AAAAAB/////////////////////////////////////////////////////////////////////////////////////////////////////////////4/////wAAAAA//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+AP////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////",dw=Uint8Array.from(atob(fw),s=>s.charCodeAt(0));function b_(s,e){let t=(Math.floor((s+180)*2)%720+720)%720,n=Math.max(0,Math.min(359,Math.floor((90-e)*2)));return(dw[n*90+(t>>3)]&128>>(t&7))!==0}function su(s,e,t,n,i,r,o,a,A){let l=2*(i+r);for(let c=0;c<o;c+=1){let u=(c+Math.random()*.65)/o*l,h=0,f=0;u<i?(h=-i/2+u,f=r/2):u<i+r?(h=i/2,f=r/2-(u-i)):u<2*i+r?(h=i/2-(u-i-r),f=-r/2):(h=-i/2,f=-r/2+(u-2*i-r)),s.push({x:e+h,y:t+f,z:n,brightness:a,isSatellite:A})}}function ou(s,e,t,n,i,r,o,a,A,l){for(let c=0;c<a;c+=1){let u=(c+Math.random()*.5)/a;s.push({x:e+(i-e)*u,y:t+(r-t)*u,z:n+(o-n)*u,brightness:A,isSatellite:l})}}function pw(s){let e=[],t=f=>Math.max(4,Math.round(f*s/6e3));su(e,0,0,0,2.72,1.72,t(520),1,0),su(e,-1.94,-.1,.26,.66,1.12,t(220),.94,1),su(e,1.96,.26,.22,.88,.64,t(210),.94,1),su(e,1.72,-.56,.34,.68,.42,t(150),.9,1),ou(e,-1.36,.05,.02,-1.61,-.02,.24,t(45),.78,1),ou(e,-1.36,-.34,.02,-1.61,-.42,.26,t(35),.78,1),ou(e,1.36,.28,.02,1.52,.26,.2,t(42),.78,1),ou(e,1.24,-.48,.04,1.38,-.54,.32,t(38),.74,1);let n=[{cx:0,cy:0,cz:.015,w:2.72,h:1.72,satellite:0,share:.49,kind:"editor"},{cx:-1.94,cy:-.1,cz:.275,w:.66,h:1.12,satellite:1,share:.22,kind:"explorer"},{cx:1.96,cy:.26,cz:.235,w:.88,h:.64,satellite:1,share:.16,kind:"preview"},{cx:1.72,cy:-.56,cz:.355,w:.68,h:.42,satellite:1,share:.13,kind:"terminal"}],i=s-e.length,r="#e6eef8",o="#80b9ff",a="#ffcb5a",A="#9cdbb1",l="#ff3030",c="#f090ff",u="#30ff30",h="#3090ff";return n.forEach((f,g)=>{let m=document.createElement("canvas");m.width=800,m.height=Math.round(800*f.h/f.w);let p=m.getContext("2d",{willReadFrequently:!0});if(!p)throw new Error("Unable to create workspace particle targets");let d=m.width,y=m.height;p.save(),p.beginPath(),p.rect(14,14,d-28,y-28),p.clip(),p.textBaseline="middle",p.font="20px monospace";let v=(C,M,x,P=r)=>{p.fillStyle=P,p.fillText(C,M,x)},_=(C,M,x,P,B=r)=>{p.strokeStyle=B,p.lineWidth=2,p.beginPath(),p.moveTo(C,M),p.lineTo(x,P),p.stroke()};f.kind==="editor"?(v("PSEUDOCODE / app.tsx",32,34,r),v("main  \u2022",660,34,a),_(22,68,d-22,68),v("app.tsx  *",35,95,a),v("TypeScript",620,95,o),[["01  ","import ","{ createApp } from './core';"],["02  ","import ","{ build } from './studio';"],["03  ","",""],["04  ","const ","project = createApp({"],["05  ","  name: ","'PSEUDOCODE',"],["06  ","  craft: ","'digital experiences',"],["07  ","  launch: ","() => build()"],["08  ","","});"],["09  ","",""],["10  ","","project.launch();"]].forEach(([M,x,P],B)=>{let L=132+B*31;v(M,35,L,"#8a8a8a"),v(x,85,L,o),v(P,85+p.measureText(x).width,L,B===4||B===5?A:r)}),v("|",289,411,l),v("Ln 10   TypeScript",510,y-25,"#8a8a8a")):f.kind==="explorer"?(p.font="29px monospace",v("EXPLORER",34,42,a),_(25,85,d-25,85),["v  PSEUDOCODE","  v  src","    v  components","      #  App.tsx","      #  Hero.tsx","    >  api","  >  assets","  #  config.ts","  #  package.json"].forEach((M,x)=>v(M,32,135+x*65,x===3?a:x>1&&x<6?c:r)),_(35,331,685,331,"#a07930")):f.kind==="preview"?(p.font="25px monospace",v("LIVE PREVIEW",30,34,a),_(20,65,d-20,65),v("localhost:3000",34,92,o),_(28,115,d-28,115),v("PSEUDOCODE",55,155,r),v("BUILD SOMETHING",55,208,h),_(55,244,600,244,"#8a8a8a"),_(55,268,520,268,"#8a8a8a"),p.strokeStyle=a,p.strokeRect(55,305,230,48),v("EXPLORE",80,329,a),v("LIVE  \u2022",610,y-28,h)):(p.font="28px monospace",v("TERMINAL / BUILD",30,42,a),_(20,75,d-20,75),v("> npm run build",34,120,r),v("  compiling...",34,165,u),v("> git push origin main",34,210,r),v("  deploy successful",34,255,A),v("> _",34,300,l)),p.restore();let b=p.getImageData(0,0,d,y).data,T=[];for(let C=14;C<y-14;C+=2)for(let M=14;M<d-14;M+=2){let x=(C*d+M)*4,P=b[x+3]/255;if(P<.18)continue;let B=b[x],L=b[x+1],N=b[x+2],V=B>230&&L<90&&N<90?4:L>220&&B<90?6:B>180&&N>180&&L<180?5:N>220&&B<100?7:B>230&&L>150&&N<130?2:L>170&&B<190&&N<200?3:N>220&&B<180?1:0;T.push({x:f.cx+(M/d-.5)*f.w,y:f.cy+(.5-C/y)*f.h,z:f.cz,brightness:.7+P*.3,isSatellite:f.satellite,style:V})}if(!T.length)throw new Error("Workspace panel particle target is empty");let S=g===n.length-1?s-e.length:Math.floor(i*f.share);for(let C=0;C<S;C+=1)e.push(T[Math.floor((C+.5)*T.length/S)])}),e}function mw(){let s=[],e=[],t=(r,o,a,A,l,c)=>{let u=o-l/2,h=o+l/2,f=a-c/2,g=a+c/2;r.push(u,g,A,h,g,A,h,g,A,h,f,A,h,f,A,u,f,A,u,f,A,u,g,A)};t(s,0,0,0,2.72,1.72),s.push(-1.36,.68,0,1.36,.68,0),t(e,-1.94,-.1,.26,.66,1.12),e.push(-2.27,.3,.26,-1.61,.3,.26),t(e,1.96,.26,.22,.88,.64),e.push(1.52,.46,.22,2.4,.46,.22),t(e,1.72,-.56,.34,.68,.42),e.push(-1.36,.05,.02,-1.61,-.02,.24,-1.36,-.34,.02,-1.61,-.42,.26,1.36,.28,.02,1.52,.26,.2,1.24,-.48,.04,1.38,-.54,.32);let n=new rn;n.setAttribute("position",new gn(s,3));let i=new rn;return i.setAttribute("position",new gn(e,3)),{geometry:n,satelliteGeometry:i}}function w_(s,e,t){let n=new cn;s.add(n);let i=t||(navigator.hardwareConcurrency||4)<8,r=i?5400:10800,o=i?180:340,a=1.48,A=pw(r),l=new Float32Array(r*3),c=new Float32Array(r*3),u=new Float32Array(r*4),h=new Float32Array(r*2),f=new Float32Array(r),g=Math.PI*(3-Math.sqrt(5)),m=r*8,p=[];for(let de=0;de<m;de+=1){let ae=1-2*((de+.5)/m),R=Math.sqrt(Math.max(0,1-ae*ae)),w=g*de,q=Math.cos(w)*R,ee=Math.sin(w)*R,Q=Math.asin(ae)*180/Math.PI,J=Math.atan2(ee,q)*180/Math.PI;b_(J,Q)&&p.push(q,ae,ee)}let d=p.length/3;for(let de=0;de<r;de+=1){let ae=Math.floor((de+.5)*d/r)*3;l[de*3]=p[ae]*a,l[de*3+1]=p[ae+1]*a,l[de*3+2]=p[ae+2]*a;let R=A[de];f[de]=R.style||0,c[de*3]=R.x,c[de*3+1]=R.y,c[de*3+2]=R.z,u[de*4]=Math.random(),u[de*4+1]=Math.random(),u[de*4+2]=Math.random(),u[de*4+3]=Math.random(),h[de*2]=.9+u[de*4+1]*.1,h[de*2+1]=R.brightness*(R.isSatellite>.5?-1:1)}let y=new rn;y.setAttribute("position",new wt(l,3)),y.setAttribute("aWebPos",new wt(c,3)),y.setAttribute("aSeed",new wt(u,4)),y.setAttribute("aRole",new wt(h,2)),y.setAttribute("aUiStyle",new wt(f,1));let v={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uMorph:{value:0},uSwirl:{value:0},uSatellites:{value:0},uGlobeAngle:{value:-Math.PI/4},uWebTilt:{value:new ot(0,0)}},_=new Xn({transparent:!0,depthWrite:!1,blending:js,uniforms:v,vertexShader:`
      attribute vec3 aWebPos;
      attribute vec4 aSeed;
      attribute vec2 aRole;
      attribute float aUiStyle;

      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uMorph;
      uniform float uSwirl;
      uniform float uSatellites;
      uniform float uGlobeAngle;
      uniform vec2 uWebTilt;

      varying float vAlpha;
      varying float vSilver;
      varying float vSeed;
      varying float vGold;
      varying float vUiStyle;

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
        vec3 viewNormal = normalize(normalMatrix * globePos);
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
        vUiStyle = aUiStyle;
        float baseAlpha = mix(globeBright * 1.5, webBright, localMorph);

        float twinkle = 0.82 + 0.18 * sin(uTime * (1.6 + aSeed.w * 2.1) + aSeed.z * 25.0);
        vAlpha = clamp(baseAlpha * twinkle + arc * 0.16, 0.0, 1.0);
        vSilver = mix(globeDepth * 0.75, 0.85, localMorph);
        vSeed = aSeed.w;
        vGold = step(0.935, aSeed.z) * step(0.65, aRole.x) * localMorph;

        float baseSize = mix(12.0 + aRole.x * 8.2, 9.5 + abs(aRole.y) * 5.0, localMorph);
        gl_PointSize = clamp((baseSize + arc * 5.0 + vGold * 3.0) * uPixelRatio / max(1.0, -mvPosition.z), 1.4, 15.0);
      }
    `,fragmentShader:`
      precision highp float;

      varying float vAlpha;
      varying float vSilver;
      varying float vSeed;
      varying float vGold;
      varying float vUiStyle;
      uniform float uMorph;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * 18.0);
        float halo = smoothstep(0.5, 0.05, d) * 0.50;
        float intensity = (core + halo) * vAlpha;

        vec3 pureWhite = vec3(1.0, 1.0, 1.0);
        vec3 coolSilver = vec3(0.76, 0.79, 0.84);
        vec3 accentGold = vec3(1.0, 0.788, 0.157);
        vec3 color = mix(coolSilver, pureWhite, clamp(core * 0.85 + vSilver * 0.25, 0.0, 1.0));
        color = mix(color, accentGold, vGold * (1.0 - core * 0.35));
        vec3 syntaxColor = color;
        if (vUiStyle > .5 && vUiStyle < 1.5) syntaxColor = vec3(.55,.74,1.0);
        else if (vUiStyle > 1.5 && vUiStyle < 2.5) syntaxColor = vec3(1.0,.80,.35);
        else if (vUiStyle > 2.5 && vUiStyle < 3.5) syntaxColor = vec3(.68,.90,.75);
        color = mix(color, syntaxColor, uMorph * .65);

        gl_FragColor = vec4(color, clamp(intensity, 0.0, 1.0));
      }
    `}),b=new Cr(y,_);n.add(b);let T=new rn,S=qt.degToRad(11.0168),C=qt.degToRad(76.9558);T.setAttribute("position",new gn([Math.cos(S)*Math.cos(C)*a*1.012,Math.sin(S)*a*1.012,Math.cos(S)*Math.sin(C)*a*1.012],3));let M=new Xn({transparent:!0,depthWrite:!1,blending:js,uniforms:v,vertexShader:`uniform float uTime, uGlobeAngle, uPixelRatio, uMorph; varying float vVisible;
      mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
      void main() { vec3 p = position; p.xz = rot2(uGlobeAngle) * p.xz;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float facing = dot(normalize(normalMatrix * p), normalize(-mv.xyz));
        vVisible = smoothstep(0.0, 0.12, facing) * (1.0 - smoothstep(0.0, 0.3, uMorph)); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(105.0 * uPixelRatio / max(1.0, -mv.z), 12.0, 40.0); }`,fragmentShader:`uniform float uTime; varying float vVisible; void main() {
      float d = length(gl_PointCoord - vec2(0.5)); if (d > 0.5) discard;
      float pulse = 0.8 + 0.2 * sin(uTime * 2.2);
      float core = 1.0 - smoothstep(0.08, 0.15, d);
      float glow = exp(-d * 13.0) * 0.7;
      float wave = fract(uTime * 0.28); float ripple = exp(-pow((d - wave * 0.45) * 55.0, 2.0)) * (1.0 - wave) * 0.5;
      gl_FragColor = vec4(1.0, 0.025, 0.06, (core * pulse + glow + ripple) * vVisible);
    }`}),x=new Cr(T,M);n.add(x);let P=new Float32Array(o*3),B=new Float32Array(o*2);for(let de=0;de<o;de+=1){let ae=1.65+Math.random()*2.1,R=Math.random()*Math.PI*2,w=Math.acos(2*Math.random()-1);P[de*3]=ae*Math.sin(w)*Math.cos(R)*1.35,P[de*3+1]=ae*Math.cos(w)*.88,P[de*3+2]=ae*Math.sin(w)*Math.sin(R)*.9,B[de*2]=Math.random(),B[de*2+1]=Math.random()}let L=new rn;L.setAttribute("position",new wt(P,3)),L.setAttribute("aDustSeed",new wt(B,2));let N=new Xn({transparent:!0,depthWrite:!1,blending:js,uniforms:{uTime:v.uTime,uPixelRatio:v.uPixelRatio},vertexShader:`
      attribute vec2 aDustSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vDustAlpha;

      void main() {
        vec3 pos = position;
        float phase = uTime * 0.28 + aDustSeed.x * 6.2831;
        pos.x += sin(phase) * 0.09;
        pos.y += cos(phase * 0.77 + aDustSeed.y * 4.0) * 0.08;
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;
        float glitter = pow(0.5 + 0.5 * sin(uTime * (1.8 + aDustSeed.y * 2.4) + aDustSeed.x * 19.0), 2.5);
        vDustAlpha = 0.12 + glitter * 0.45;
        gl_PointSize = clamp((6.5 + glitter * 4.5) * uPixelRatio / max(1.0, -mv.z), 1.0, 8.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying float vDustAlpha;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float glow = exp(-d * d * 16.0) * vDustAlpha;
        gl_FragColor = vec4(0.92, 0.94, 0.98, glow);
      }
    `}),V=new Cr(L,N);n.add(V);let{geometry:O,satelliteGeometry:G}=mw(),F=new Rr({color:15067374,transparent:!0,opacity:0,depthWrite:!1}),j=new Rr({color:12765396,transparent:!0,opacity:0,depthWrite:!1}),I=new cn,oe=new as(O,F),Re=new as(G,j);I.add(oe,Re),n.add(I);let Ce={morph:0,swirl:0,wireframe:0,satellites:0},W=0,K=0,ie=0,ne=0,ge=0,Le=0,Te=0,Be=!1;function qe(){}let he=de=>{let ae=qt.clamp(de,0,1);return ae*ae*(3-2*ae)};function D(de,ae){v.uPixelRatio.value=Math.min(window.devicePixelRatio||1,de<700?1.5:2);let R=de/Math.max(1,ae),w=R<.72?.62:R<1.05?.78:1;n.scale.setScalar(w)}function vt(de,ae){!e&&!Be&&(Be=!0,Te=0),W=qt.clamp(de,-1,1),K=qt.clamp(ae,-1,1)}function ke(de){ge=qt.clamp(de,0,1)}function X(de){if(!e&&(Le+=de,Be)){let ce=Te%13,Ae=he(ce/2.5),pe=he((ce-2.5-3)/2.5);Ce.morph=Ae*(1-pe),Ce.wireframe=Ce.morph,Ce.satellites=Ce.morph;let Ze=ce<2.5+3?1:-1;Ce.swirl=Ze*Math.sin(Ce.morph*Math.PI)*.8,Te+=de}ie+=(W-ie)*.06,ne+=(K-ne)*.06,v.uTime.value=Le,v.uMorph.value=Ce.morph,v.uSwirl.value=Ce.swirl,v.uSatellites.value=Ce.satellites,v.uGlobeAngle.value=-Math.PI/4+Math.sin(Le*.16)*(Math.PI/12);let ae=Math.sin(Le*.45)*.18*Ce.morph+ie*.16,R=Math.cos(Le*.35)*.07*Ce.morph-ne*.12;v.uWebTilt.value.set(ae,R),I.rotation.set(R,ae,0),F.opacity=Ce.wireframe*.34,j.opacity=Ce.wireframe*Ce.satellites*.28;let w=qt.lerp(.65,1,Ce.satellites);Re.scale.setScalar(w),n.position.y=.08+ge*.65,n.position.z=-ge*2.2}function Se(){s.remove(n),T.dispose(),M.dispose(),y.dispose(),_.dispose(),L.dispose(),N.dispose(),O.dispose(),G.dispose(),F.dispose(),j.dispose()}return{start:qe,resize:D,setPointer:vt,setScrollProgress:ke,update:X,dispose:Se}}var Ln=()=>matchMedia("(max-width: 900px) and (pointer: coarse)").matches;function hs(s){let e=Math.min(window.devicePixelRatio||1,1),t=0,n=0,i=0;return s(e),r=>{let o=r-t;if(t=r,o<=0||o>200){n=0,i=0;return}i++,o>28&&n++,i>=45&&(n/i>.6&&e>.75&&(e=.75,s(e)),i=0,n=0)}}function au(s,e){let t=document.querySelector(s);if(!Ln()||!t||!("IntersectionObserver"in window)){e();return}let n=new IntersectionObserver(i=>{i.some(r=>r.isIntersecting)&&(n.disconnect(),e())},{rootMargin:"100% 100%"});n.observe(t)}function T_(s,e,t){let n=new Ar({canvas:s,alpha:!0,antialias:!0,powerPreference:"high-performance"}),i=Ln(),r=i?hs(b=>n.setPixelRatio(b)):null;n.setClearColor(328965,0),n.outputColorSpace=Pt;let o=new pi,a=new Jt(42,1,.1,40);a.position.set(0,0,5.4),a.lookAt(0,0,0);let A=w_(o,t,i),l=!0,c=!1,u=0,h=0,f=()=>{!u&&!c&&l&&!document.hidden&&(u=requestAnimationFrame(g))};function g(b){if(u=0,c||!l||document.hidden)return;r?.(b);let T=h?Math.min((b-h)/1e3,.05):.016;h=b,A.update(T),n.render(o,a),t?h=0:f()}function m(){let b=Math.max(1,s.clientWidth),T=Math.max(1,s.clientHeight),S=b/T;i||n.setPixelRatio(Math.min(window.devicePixelRatio||1,b<700?1.25:1.75)),n.setSize(b,T,!1),a.aspect=S,a.position.z=S<.72?6.9:S<1.05?6:5.35,a.updateProjectionMatrix(),A.resize(b,T),f()}let p=new IntersectionObserver(b=>{l=b[0].isIntersecting,l?(h=0,f()):u&&(cancelAnimationFrame(u),u=0,h=0)},{threshold:0});p.observe(e);let d=new ResizeObserver(m);d.observe(s);let y=()=>{document.hidden?u&&(cancelAnimationFrame(u),u=0,h=0):(h=0,f())};document.addEventListener("visibilitychange",y);let v=b=>{if(t||b.pointerType!=="mouse")return;let T=e.getBoundingClientRect(),S=((b.clientX-T.left)/Math.max(1,T.width)-.5)*2,C=((b.clientY-T.top)/Math.max(1,T.height)-.5)*2;A.setPointer(S,C),f()},_=()=>{A.setPointer(0,0),f()};return matchMedia("(hover: hover) and (pointer: fine)").matches&&(e.addEventListener("pointermove",v,{passive:!0}),e.addEventListener("pointerleave",_)),e.classList.add("has-promise-webgl"),m(),{ready:Promise.resolve(!0),start(){t||(A.start(),h=0,f())},setScrollProgress(b){A.setScrollProgress(b),f()},dispose(){c=!0,u&&cancelAnimationFrame(u),p.disconnect(),d.disconnect(),document.removeEventListener("visibilitychange",y),e.removeEventListener("pointermove",v),e.removeEventListener("pointerleave",_),A.dispose(),n.dispose()}}}function Yf(s,e){if(e===Mf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===oa||e===PA){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let A=0;A<a.count;A++)o.push(A);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===oa)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ds=class extends rr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new dd(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Lr.extractUrlBase(e);o=Lr.resolveURL(l,this.path)}else o=Lr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},A=new ta(this.manager);A.setPath(this.path),A.setResponseType("arraybuffer"),A.setRequestHeader(this.requestHeader),A.setWithCredentials(this.withCredentials),A.load(e,function(l){try{r.parse(l,o,function(c){t(c),r.manager.itemEnd(e)},a)}catch(c){a(c)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},A=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(A.decode(new Uint8Array(e,0,4))===I_){try{o[lt.KHR_BINARY_GLTF]=new pd(e)}catch(u){i&&i(u);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(A.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Md(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let u=this.pluginCallbacks[c](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let c=0;c<r.extensionsUsed.length;++c){let u=r.extensionsUsed[c],h=r.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:o[u]=new jf;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[u]=new md(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[u]=new gd;break;case lt.KHR_MESH_QUANTIZATION:o[u]=new _d;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function gw(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jf=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,A=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,c=new We(16777215);A.color!==void 0&&c.setRGB(A.color[0],A.color[1],A.color[2],xn);let u=A.range!==void 0?A.range:0;switch(A.type){case"directional":l=new yn(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Js(c),l.distance=u;break;case"spot":l=new yA(c),l.distance=u,A.spot=A.spot||{},A.spot.innerConeAngle=A.spot.innerConeAngle!==void 0?A.spot.innerConeAngle:0,A.spot.outerConeAngle=A.spot.outerConeAngle!==void 0?A.spot.outerConeAngle:Math.PI/4,l.angle=A.spot.outerConeAngle,l.penumbra=1-A.spot.innerConeAngle/A.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+A.type)}return l.position.set(0,0,0),Or(l,A),A.intensity!==void 0&&(l.intensity=A.intensity),l.name=t.createUniqueName(A.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(A){return n._getNodeRef(t.cache,a,A)})}},jf=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return di}extendParams(e,t,n){let i=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(i)}},Qf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ed=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ot(a,a)}return Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},nd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],xn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],xn),Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ad=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],xn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Pt)),Promise.all(r)}},Ad=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},ld=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},cd=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ud=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],A=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(A=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,A);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},hd=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],A=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(A=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,A);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},fd=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let A=i.byteOffset||0,l=i.byteLength||0,c=i.count,u=i.byteStride,h=new Uint8Array(a,A,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(c,u,h,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(c*u);return o.decodeGltfBuffer(new Uint8Array(f),c,u,h,i.mode,i.filter),f})})}else return null}},dd=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Di.TRIANGLES&&l.mode!==Di.TRIANGLE_STRIP&&l.mode!==Di.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],A={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(c=>(A[l]=c,A[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let c=l.pop(),u=c.isGroup?c.children:[c],h=l[0].count,f=[];for(let g of u){let m=new Je,p=new z,d=new Ci,y=new z(1,1,1),v=new fA(g.geometry,g.material,h);for(let _=0;_<h;_++)A.TRANSLATION&&p.fromBufferAttribute(A.TRANSLATION,_),A.ROTATION&&d.fromBufferAttribute(A.ROTATION,_),A.SCALE&&y.fromBufferAttribute(A.SCALE,_),v.setMatrixAt(_,m.compose(p,d,y));for(let _ in A)if(_==="_COLOR_0"){let b=A[_];v.instanceColor=new os(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,A[_]);Nt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return c.isGroup?(c.clear(),c.add(...f),c):f[0]}))}},I_="glTF",LA=12,E_={JSON:1313821514,BIN:5130562},pd=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,LA),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==I_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-LA,r=new DataView(e,LA),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let A=r.getUint32(o,!0);if(o+=4,A===E_.JSON){let l=new Uint8Array(e,LA+o,a);this.content=n.decode(l)}else if(A===E_.BIN){let l=LA+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},md=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},A={},l={};for(let c in o){let u=vd[c]||c.toLowerCase();a[u]=o[c]}for(let c in e.attributes){let u=vd[c]||c.toLowerCase();if(o[c]!==void 0){let h=n.accessors[e.attributes[c]],f=ha[h.componentType];l[u]=f.name,A[u]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(c){return new Promise(function(u,h){i.decodeDracoFile(c,function(f){for(let g in f.attributes){let m=f.attributes[g],p=A[g];p!==void 0&&(m.normalized=p)}u(f)},a,l,xn,h)})})}},gd=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_d=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},Au=class extends Pr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=a*2,l=a*3,c=i-t,u=(n-t)/c,h=u*u,f=h*u,g=e*l,m=g-l,p=-2*f+3*h,d=f-h,y=1-p,v=d-h+u;for(let _=0;_!==a;_++){let b=o[m+_+a],T=o[m+_+A]*c,S=o[g+_+a],C=o[g+_]*c;r[_]=y*b+v*T+p*S+d*C}return r}},_w=new Ci,xd=class extends Au{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return _w.fromArray(r).normalize().toArray(r),r}},Di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},R_={9728:_n,9729:un,9984:Mc,9985:na,9986:to,9987:Gi},C_={33071:Ji,33648:qo,10497:Qi},Zf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},xw={CUBICSPLINE:void 0,LINEAR:Xs,STEP:Ws},Kf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ti({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),s.DefaultMaterial}function Ao(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Or(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yw(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,c=e.length;l<c;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],A=[];for(let l=0,c=e.length;l<c;l++){let u=e[l];if(n){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(h)}if(i){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(h)}if(r){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;A.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(A)]).then(function(l){let c=l[0],u=l[1],h=l[2];return n&&(s.morphAttributes.position=c),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function Mw(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Sw(s){let e,t=s.extensions&&s.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$f(t.attributes):e=s.indices+":"+$f(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+$f(s.targets[n]);return e}function $f(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function yd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ww=new Je,Md=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let A=a.match(/Version\/(\d+)/);i=n&&A?parseInt(A[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new xA(this.options.manager):this.textureLoader=new SA(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ta(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ao(r,a,i),Or(a,i),Promise.all(n._invokeAll(function(A){return A.afterRoot&&A.afterRoot(a)})).then(function(){for(let A of a.scenes)A.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,A=o.length;a<A;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let A=this.associations.get(o);A!=null&&this.associations.set(a,A);for(let[l,c]of o.children.entries())r(c,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Lr.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Zf[i.type],a=ha[i.componentType],A=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new wt(l,o,A))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],A=Zf[i.type],l=ha[i.componentType],c=l.BYTES_PER_ELEMENT,u=c*A,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,m,p;if(f&&f!==u){let d=Math.floor(h/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,v=t.cache.get(y);v||(m=new l(a,d*f,i.count*f/c),v=new $o(m,f/c),t.cache.add(y,v)),p=new Jo(v,A,h%f/c,g)}else a===null?m=new l(i.count*A):m=new l(a,h,i.count*A),p=new wt(m,A,g);if(i.sparse!==void 0){let d=Zf.SCALAR,y=ha[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,b=new y(o[1],v,i.sparse.count*d),T=new l(o[2],_,i.sparse.count*A);a!==null&&(p=new wt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,C=b.length;S<C;S++){let M=b[S];if(p.setX(M,T[S*A]),A>=2&&p.setY(M,T[S*A+1]),A>=3&&p.setZ(M,T[S*A+2]),A>=4&&p.setW(M,T[S*A+3]),A>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let A=n.manager.getHandler(o.uri);A!==null&&(a=A)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],A=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[A])return this.textureCache[A];let l=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=o.name||a.name||"",c.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(c.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return c.magFilter=R_[h.magFilter]||un,c.minFilter=R_[h.minFilter]||Gi,c.wrapS=C_[h.wrapS]||Qi,c.wrapT=C_[h.wrapT]||Qi,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==_n&&c.minFilter!==un,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[A]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,A=o.uri||"",l=!1;if(o.bufferView!==void 0)A=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let h=new Blob([u],{type:o.mimeType});return A=a.createObjectURL(h),A});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let c=Promise.resolve(A).then(function(u){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(m){let p=new hn(m);p.needsUpdate=!0,h(p)}),t.load(Lr.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(A),Or(u,o),u.userData.mimeType=o.mimeType||bw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",A),u});return this.sourceCache[e]=c,c}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let A=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,A)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,A=this.cache.get(a);A||(A=new ea,ei.prototype.copy.call(A,n),A.color.copy(n.color),A.map=n.map,A.sizeAttenuation=!1,this.cache.add(a,A)),n=A}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,A=this.cache.get(a);A||(A=new Rr,ei.prototype.copy.call(A,n),A.color.copy(n.color),A.map=n.map,this.cache.add(a,A)),n=A}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let A=this.cache.get(a);A||(A=n.clone(),r&&(A.vertexColors=!0),o&&(A.flatShading=!0),i&&(A.normalScale&&(A.normalScale.y*=-1),A.clearcoatNormalScale&&(A.clearcoatNormalScale.y*=-1)),this.cache.add(a,A),this.associations.set(A,this.associations.get(n))),n=A}e.material=n}getMaterialType(){return ti}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},A=r.extensions||{},l=[];if(A[lt.KHR_MATERIALS_UNLIT]){let u=i[lt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],xn),a.opacity=h[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Pi);let c=r.alphaMode||Kf.OPAQUE;if(c===Kf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,c===Kf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==di&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ot(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==di&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==di){let u=r.emissiveFactor;a.emissive=new We().setRGB(u[0],u[1],u[2],xn)}return r.emissiveTexture!==void 0&&o!==di&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Or(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ao(i,u,r),u})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(A){return P_(A,a,t)})}let o=[];for(let a=0,A=e.length;a<A;a++){let l=e[a],c=Sw(l),u=i[c];if(u)o.push(u.promise);else{let h;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=P_(new rn,l,t),i[c]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let A=0,l=o.length;A<l;A++){let c=o[A].material===void 0?vw(this.cache):this.getDependency("material",o[A].material);a.push(c)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(A){let l=A.slice(0,A.length-1),c=A[A.length-1],u=[];for(let f=0,g=c.length;f<g;f++){let m=c[f],p=o[f],d,y=l[f];if(p.mode===Di.TRIANGLES||p.mode===Di.TRIANGLE_STRIP||p.mode===Di.TRIANGLE_FAN||p.mode===void 0)d=r.isSkinnedMesh===!0?new uA(m,y):new At(m,y),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),p.mode===Di.TRIANGLE_STRIP?d.geometry=Yf(d.geometry,PA):p.mode===Di.TRIANGLE_FAN&&(d.geometry=Yf(d.geometry,oa));else if(p.mode===Di.LINES)d=new as(m,y);else if(p.mode===Di.LINE_STRIP)d=new Ks(m,y);else if(p.mode===Di.LINE_LOOP)d=new dA(m,y);else if(p.mode===Di.POINTS)d=new Cr(m,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&Mw(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Or(d,r),p.extensions&&Ao(i,d,p),t.assignFinalMaterial(d),u.push(d)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ao(i,u[0],r),u[0];let h=new cn;r.extensions&&Ao(i,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(qt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new gi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Or(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],A=[];for(let l=0,c=o.length;l<c;l++){let u=o[l];if(u){a.push(u);let h=new Je;r!==null&&h.fromArray(r.array,l*16),A.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new hA(a,A)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],A=[],l=[],c=[];for(let u=0,h=i.channels.length;u<h;u++){let f=i.channels[u],g=i.samplers[f.sampler],m=f.target,p=m.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;m.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",d)),A.push(this.getDependency("accessor",y)),l.push(g),c.push(m))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(A),Promise.all(l),Promise.all(c)]).then(function(u){let h=u[0],f=u[1],g=u[2],m=u[3],p=u[4],d=[];for(let y=0,v=h.length;y<v;y++){let _=h[y],b=f[y],T=g[y],S=m[y],C=p[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=n._createAnimationTracks(_,b,T,S,C);if(M)for(let x=0;x<M.length;x++)d.push(M[x])}return new _A(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let A=0,l=i.weights.length;A<l;A++)a.morphTargetInfluences[A]=i.weights[A]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));let A=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),A]).then(function(l){let c=l[0],u=l[1],h=l[2];h!==null&&c.traverse(function(f){f.isSkinnedMesh&&f.bind(h,ww)});for(let f=0,g=u.length;f<g;f++)c.add(u[f]);return c})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],A=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return A&&a.push(A),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let c;if(r.isBone===!0?c=new jo:l.length>1?c=new cn:l.length===1?c=l[0]:c=new Nt,c!==l[0])for(let u=0,h=l.length;u<h;u++)c.add(l[u]);if(r.name&&(c.userData.name=r.name,c.name=o),Or(c,r),r.extensions&&Ao(n,c,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),c.applyMatrix4(u)}else r.translation!==void 0&&c.position.fromArray(r.translation),r.rotation!==void 0&&c.quaternion.fromArray(r.rotation),r.scale!==void 0&&c.scale.fromArray(r.scale);return i.associations.has(c)||i.associations.set(c,{}),i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new cn;n.name&&(r.name=i.createUniqueName(n.name)),Or(r,n),n.extensions&&Ao(t,r,n);let o=n.nodes||[],a=[];for(let A=0,l=o.length;A<l;A++)a.push(i.getDependency("node",o[A]));return Promise.all(a).then(function(A){for(let c=0,u=A.length;c<u;c++)r.add(A[c]);let l=c=>{let u=new Map;for(let[h,f]of i.associations)(h instanceof ei||h instanceof hn)&&u.set(h,f);return c.traverse(h=>{let f=i.associations.get(h);f!=null&&u.set(h,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,A=[];fs[r.path]===fs.weights?e.traverse(function(h){h.morphTargetInfluences&&A.push(h.name?h.name:h.uuid)}):A.push(a);let l;switch(fs[r.path]){case fs.weights:l=tr;break;case fs.rotation:l=nr;break;case fs.position:case fs.scale:l=ir;break;default:switch(n.itemSize){case 1:l=tr;break;case 2:case 3:default:l=ir;break}break}let c=i.interpolation!==void 0?xw[i.interpolation]:Xs,u=this._getArrayFromAccessor(n);for(let h=0,f=A.length;h<f;h++){let g=new l(A[h]+"."+fs[r.path],t.array,u,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=yd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof nr?xd:Au;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Tw(s,e,t){let n=e.attributes,i=new vn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],A=a.min,l=a.max;if(A!==void 0&&l!==void 0){if(i.set(new z(A[0],A[1],A[2]),new z(l[0],l[1],l[2])),a.normalized){let c=yd(ha[a.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,A=new z;for(let l=0,c=r.length;l<c;l++){let u=r[l];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(A.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),A.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),A.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let m=yd(ha[h.componentType]);A.multiplyScalar(m)}a.max(A)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Qn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function P_(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(A){s.setAttribute(a,A)})}for(let o in n){let a=vd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ct.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Or(s,e),Tw(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?yw(s,e.targets,t):s})}var lu=class extends pi{constructor(){super();let e=new ss;e.deleteAttribute("uv");let t=new ti({side:Mn}),n=new ti,i=new Js(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new At(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new At(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new At(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let A=new At(e,n);A.position.set(6.167,.857,7.803),A.rotation.set(0,.561,0),A.scale.set(3.927,6.285,3.687),this.add(A);let l=new At(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let c=new At(e,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let u=new At(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let h=new At(e,fa(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let f=new At(e,fa(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new At(e,fa(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let m=new At(e,fa(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let p=new At(e,fa(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new At(e,fa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fa(s){let e=new di;return e.color.setScalar(s),e}function D_(){let s=document.querySelector("[data-royal-gambit]"),e=s?.querySelector("[data-gambit-canvas]");if(!s||!e)return;let t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=null,i=null,r=null,o=null,a=null,A=null,l=0,c=!1,u=!1,h=0,f=0,g=0,m=0,p=null,d=null,y={reveal:t?1:0,tilt:t?1:0},v=s.querySelector(".gambit-title-mask h3"),_=s.querySelector(".gambit-tagline"),b=s.querySelectorAll(".gambit-topline span, .gambit-details, .gambit-repository"),T=O=>{if(l=0,!c||document.hidden||!n||!i||!r||!o||!a)return;d?.(O),g+=(h-g)*.07,m+=(f-m)*.07;let G=qt.degToRad(28*y.tilt);o.rotation.z=G+g*.025,a.rotation.z=-G+g*.025,o.rotation.y=g*.038,a.rotation.y=g*.038,o.rotation.x=m*.025,a.rotation.x=m*.025,o.position.set(-.79+g*.035,-.12+y.reveal*.12+m*.025,0),a.position.set(.79+g*.035,-.12+y.reveal*.12+m*.025,0),n.domElement.style.opacity=String(y.reveal),n.render(i,r),!t&&(Math.abs(h-g)>.001||Math.abs(f-m)>.001||(p?.isActive()??!1))&&(l=requestAnimationFrame(T))},S=()=>{c&&!document.hidden&&!l&&(l=requestAnimationFrame(T))},C=()=>{if(!n||!r)return;let O=Math.max(1,e.clientWidth),G=Math.max(1,e.clientHeight),F=O/G,j=Math.max(6,8/F);r.left=-j*F/2,r.right=j*F/2,r.top=j/2,r.bottom=-j/2,r.updateProjectionMatrix(),n.setSize(O,G,!1),S()},M=()=>{if(c=!0,u){S();return}if(u=!0,s.classList.add("is-gambit-visible"),t){s.classList.add("gambit-static"),S();return}De.set(v,{yPercent:110}),De.set([_,...b],{autoAlpha:0,y:12}),p=De.timeline({defaults:{ease:"power3.out"},onUpdate:S}),p.to(v,{yPercent:0,duration:.8},0).to(y,{reveal:1,tilt:1,duration:1.3},.35).to(_,{autoAlpha:1,y:0,duration:.5},1.23).to(b,{autoAlpha:1,y:0,duration:.55,stagger:.07},1.52),S()},x=new IntersectionObserver(O=>{c=O[0]?.intersectionRatio>.22,c?M():(h=0,f=0,l&&(cancelAnimationFrame(l),l=0))},{threshold:[0,.22,.35]});x.observe(s);let P=O=>{if(t||O.pointerType!=="mouse")return;let G=s.getBoundingClientRect();h=qt.clamp((O.clientX-G.left)/G.width*2-1,-1,1),f=qt.clamp((O.clientY-G.top)/G.height*2-1,-1,1),S()},B=()=>{h=0,f=0,S()};matchMedia("(pointer:fine)").matches&&(s.addEventListener("pointermove",P),s.addEventListener("pointerleave",B));let L=()=>{document.hidden&&l?(cancelAnimationFrame(l),l=0):document.hidden||S()};document.addEventListener("visibilitychange",L);let N=new ResizeObserver(C),V=()=>{cancelAnimationFrame(l),x.disconnect(),N.disconnect(),s.removeEventListener("pointermove",P),s.removeEventListener("pointerleave",B),document.removeEventListener("visibilitychange",L),p?.kill();for(let O of[o,a])O?.traverse(G=>{if(!(G instanceof At))return;G.geometry.dispose();let F=Array.isArray(G.material)?G.material:[G.material];for(let j of F)j.dispose()});A?.dispose(),n?.dispose(),n?.domElement.remove(),i=null,o=null,a=null};window.addEventListener("pagehide",V,{once:!0});try{n=new Ar({alpha:!0,antialias:!0,powerPreference:"high-performance"}),Ln()?d=hs(oe=>n?.setPixelRatio(oe)):n.setPixelRatio(Math.min(devicePixelRatio||1,matchMedia("(max-width: 600px)").matches?1.25:1.75)),n.outputColorSpace=Pt,n.toneMapping=ls,n.toneMappingExposure=.87,n.setClearColor(0,0),e.appendChild(n.domElement),i=new pi,r=new gi,r.position.set(0,2.15,12),r.lookAt(0,2.15,0);let O=new ca(n);A=O.fromScene(new lu,.04).texture,i.environment=A,O.dispose(),i.add(new MA(16777215,.12));let G=new yn(16774121,1.9);G.position.set(-4,5,7),i.add(G);let F=new yn(16769982,.45);F.position.set(4,2,5),i.add(F);let j=new yn(13018231,2.35);j.position.set(1,5,-4),i.add(j);let I=new ds;Promise.all([I.loadAsync("/static/models/mfalmion/bishop_ivory.glb"),I.loadAsync("/static/models/mfalmion/bishop_obsidian.glb")]).then(([oe,Re])=>{if(i){o=oe.scene,a=Re.scene;for(let Ce of[o,a])Ce.traverse(W=>{if(W instanceof At){W.frustumCulled=!1;let K=Array.isArray(W.material)?W.material:[W.material];for(let ie of K)Ce!==o||!(ie instanceof ti)||!ie.name.startsWith("Royal ivory")||(ie.envMapIntensity=.28,ie.color.set("#e2d0bb"),ie.roughness=.22,ie.needsUpdate=!0)}}),i.add(Ce);e.classList.add("has-webgl"),C(),S()}}).catch(()=>{n?.dispose(),n?.domElement.remove(),n=null,e.classList.remove("has-webgl")}),N.observe(e),C()}catch{n?.dispose(),n?.domElement.remove(),n=null,s.classList.add("gambit-static")}}function L_(){let s=document.querySelector("[data-dsa]"),e=s?.querySelector("[data-dsa-model]");if(!s||!e)return;let t=s.querySelector(".dsa-tagline"),n=s.querySelector(".dsa-divider"),i=s.querySelector("[data-dsa-info]"),r=matchMedia("(prefers-reduced-motion: reduce)").matches,o;try{o=new Ar({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return}let a=Ln()?hs(L=>o.setPixelRatio(L)):null;a||o.setPixelRatio(Math.min(devicePixelRatio,1.5)),o.setClearColor(0,0),o.outputColorSpace=Pt,o.toneMapping=ls,o.toneMappingExposure=1.2,e.appendChild(o.domElement);let A=new pi,l=new gi;l.up.set(0,0,-1),A.add(new $s(16773858,6444362,2));let c=new yn(16773600,3.1);c.position.set(-3,5,7),A.add(c);let u=new yn(16777215,1.6);u.position.set(5,4,2),A.add(u);let h=new yn(16764830,1.5);h.position.set(1,-4,4),A.add(h);let f=new cn;A.add(f);let g=!1,m=!1,p=!1,d=0,y=0,v=0,_=0,b=0,T=new z(2,1,1),S=()=>{g&&!document.hidden&&!d&&(d=requestAnimationFrame(C))};function C(L){d=0,!(!g||document.hidden)&&(a?.(L),_+=(y-_)*.08,b+=(v-b)*.08,f.rotation.x=b,f.rotation.z=_,o.render(A,l),(Math.abs(y-_)>3e-4||Math.abs(v-b)>3e-4)&&S())}function M(){let L=Math.max(1,e.clientWidth),N=Math.max(1,e.clientHeight);o.setSize(L,N,!1);let V=L/N,O=Math.max(T.z*1.5,T.x*1.3/V,1);l.left=-O*V/2,l.right=O*V/2,l.top=O/2,l.bottom=-O/2,l.updateProjectionMatrix(),S()}function x(){if(m||!g||!p)return;if(m=!0,r){S();return}let L=[];f.traverse(O=>{/^[DSA]_Layer_\d\d$/.test(O.name)&&L.push(O)}),L.sort((O,G)=>"DSA".indexOf(O.name[0])-"DSA".indexOf(G.name[0])||O.name.localeCompare(G.name));let N=L.map(O=>({object:O,position:O.position.clone(),rotation:O.rotation.clone()})),V=De.timeline({onUpdate:S});N.forEach(({object:O,position:G},F)=>{O.position.y=G.y-F%14*.017,V.to(O.position,{y:G.y,duration:.85,ease:"power3.inOut"},.05+Math.floor(F/14)*.17+F%14*.018)}),t&&V.fromTo(t,{yPercent:110},{yPercent:0,duration:.48,ease:"power3.out"},1.25),n&&V.fromTo(n,{scaleX:0},{scaleX:1,duration:.45,ease:"power2.out"},1.48),i&&V.fromTo(i,{opacity:0,y:12},{opacity:1,y:0,duration:.5,ease:"power2.out"},1.63)}new ds().load("/static/models/dsa/dsa_complete.glb",L=>{let N=L.scene,V=new vn().setFromObject(N),O=V.getCenter(new z);T=V.getSize(new z),N.position.sub(O),f.add(N),l.position.set(-3.2,8,-1.2),l.lookAt(0,0,0),p=!0,e.classList.add("has-webgl"),M(),x(),S()},void 0,()=>{o.domElement.remove(),o.dispose()}),new IntersectionObserver(L=>{g=L[0].isIntersecting&&L[0].intersectionRatio>=.3,g?(x(),S()):d&&(cancelAnimationFrame(d),d=0)},{threshold:[0,.3,.5]}).observe(s),document.addEventListener("visibilitychange",()=>{document.hidden&&d?(cancelAnimationFrame(d),d=0):document.hidden||S()}),new ResizeObserver(M).observe(e),M(),!r&&matchMedia("(pointer:fine)").matches&&(s.addEventListener("pointermove",L=>{if(!m)return;let N=s.getBoundingClientRect();y=qt.clamp(((L.clientX-N.left)/N.width-.5)*.1047,-.0524,.0524),v=qt.clamp(((L.clientY-N.top)/N.height-.5)*.1047,-.0524,.0524),S()}),s.addEventListener("pointerleave",()=>{y=0,v=0,S()}))}function B_(){let s=document.getElementById("masthead"),e=s?.querySelector(".masthead__glass"),t=s?.querySelector(".masthead__ripple"),n=s?.querySelector(".nav-links"),i=s?.querySelector(".nav-droplet");if(!s||!e||!t||!n||!i)return;let r=matchMedia("(prefers-reduced-motion: reduce)").matches,o=Ln(),a=!1,A=null,l=()=>{let b=n.querySelector("a.is-active");if(!b||!n.offsetWidth){De.set(i,{opacity:0}),a=!1;return}let T=b.offsetLeft,S=b.offsetWidth;if(r||!a){De.set(i,{x:T,width:S,opacity:1}),a=!0;return}A?.kill(),A=De.to(i,{x:T,width:S,opacity:1,duration:.55,ease:"power3.inOut",overwrite:!0}),De.fromTo(i,{scaleX:1.07},{scaleX:1,duration:.7,ease:"elastic.out(1, .75)",overwrite:"auto"})},c=new MutationObserver(l);n.querySelectorAll("a").forEach(b=>c.observe(b,{attributes:!0,attributeFilter:["class"]})),new ResizeObserver(l).observe(n),l();let u=document.querySelector(".lab-panel--dsa"),h=document.querySelector(".proof"),f=0,g=0,m=0,p=scrollY,d=performance.now(),y=0,v=()=>{f=0,m=performance.now();let b=s.getBoundingClientRect(),T=b.top+b.height/2,S=u?.getBoundingClientRect(),C=[.2,.5,.8].map(L=>b.left+b.width*L),M=S&&T>=S.top&&T<=S.bottom?C.filter(L=>L>=S.left&&L<=S.right).length:0,x=h?.getBoundingClientRect(),P=!!(h?.classList.contains("proof--light-background")&&x&&T>=x.top&&T<=x.bottom),B=C.filter(L=>{let N=document.elementsFromPoint(L,T);for(let V of N){if(s.contains(V)||V===s||V.closest(".mobile-drawer, .glow-cursor-layer, .scroll-progress"))continue;let O=getComputedStyle(V).backgroundColor.match(/[\d.]+/g)?.map(Number);if(!(!O||O.length<3||O.length>3&&O[3]<.8))return .2126*O[0]+.7152*O[1]+.0722*O[2]>165}return!1}).length;s.classList.toggle("is-light",M>=2||P||B>=2)},_=()=>{if(f||g)return;let b=o?Math.max(0,140-(performance.now()-m)):0;b?g=window.setTimeout(()=>{g=0,f=requestAnimationFrame(v)},b):f=requestAnimationFrame(v)};window.addEventListener("resize",()=>{l(),_()},{passive:!0}),window.addEventListener("scroll",()=>{if(_(),r||o)return;let b=performance.now(),T=Math.max(16,b-d),S=Math.min(1,Math.abs(scrollY-p)/T/3);p=scrollY,d=b,Math.abs(S-y)>.06&&(y=S,De.to(e,{scaleX:1+S*.009,scaleY:1-S*.006,duration:.35,ease:"power2.out",overwrite:"auto",onComplete:()=>{y=0,De.to(e,{scaleX:1,scaleY:1,duration:.65,ease:"power2.out",overwrite:"auto"})}}))},{passive:!0}),h&&new MutationObserver(_).observe(h,{attributes:!0,attributeFilter:["class"]}),_(),!(r||o)&&(s.addEventListener("pointermove",b=>{let T=s.getBoundingClientRect(),S=(b.clientX-T.left)/T.width,C=(b.clientY-T.top)/T.height;De.to(e,{"--glass-x":`${S*100}%`,"--glass-y":`${C*100}%`,x:(S-.5)*2,y:(C-.5)*1.5,duration:.55,ease:"power3.out",overwrite:"auto"})}),s.addEventListener("pointerleave",()=>De.to(e,{"--glass-x":"50%","--glass-y":"50%",x:0,y:0,duration:.8,ease:"power3.out",overwrite:"auto"})),s.addEventListener("pointerdown",()=>{De.fromTo(t,{scale:.15,opacity:.55},{scale:2.4,opacity:0,duration:.7,ease:"power2.out",overwrite:!0}),De.fromTo(e,{scaleX:.992,scaleY:.96},{scaleX:1,scaleY:1,duration:.65,ease:"elastic.out(1, .8)",overwrite:"auto"})}))}function N_(){let s=document.querySelector("[data-morena]"),e=s?.querySelector("[data-morena-model]");if(!s||!e)return;let t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=s.querySelector("#morena-title"),i=s.querySelector(".morena-tagline"),r=s.querySelector(".morena-divider"),o=s.querySelector("[data-morena-info]"),a;try{a=new Ar({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return}let A=Ln(),l=A?hs(W=>a.setPixelRatio(W)):null;A||a.setPixelRatio(Math.min(devicePixelRatio,1.5)),a.setClearColor(0,0),a.outputColorSpace=Pt,a.toneMapping=ls,a.toneMappingExposure=1.15,e.appendChild(a.domElement);let c=new pi,u=new gi;u.up.set(0,0,-1),c.add(new $s(16774891,7232336,2.5));let h=new yn(16775404,3);h.position.set(-3,5,-6),c.add(h);let f=new yn(16777215,1.5);f.position.set(4,5,2),c.add(f);let g=new yn(16766892,1.1);g.position.set(1,-4,-3),c.add(g);let m=new cn;c.add(m);let p=!1,d=!1,y=!1,v=t,_=0,b=0,T=0,S=0,C=0,M=new z(4,1,2),x,P,B,L,N,V,O=[],G=0,F=()=>{p&&!document.hidden&&!_&&(_=requestAnimationFrame(j))};function j(W){if(_=0,!(!p||document.hidden)){if(l?.(W),A&&v&&W-G<30){F();return}if(G=W,S+=(b-S)*.07,C+=(T-C)*.07,m.rotation.z=S,m.rotation.x=C,v&&!t){let K=W*.001;if(L){let ie=Math.sin(K*.65)*.5,ne=-1.18,ge=-.05;L.rotation.y=ie,L.position.x=ne-(Math.cos(ie)*ne+Math.sin(ie)*ge),L.position.z=ge-(-Math.sin(ie)*ne+Math.cos(ie)*ge)}N&&(N.scale.z=1+Math.sin(K*2.3)*.06),V&&V.scale.setScalar(1+Math.sin(K*2)*.045)}a.render(c,u),(v&&!t||Math.abs(b-S)>3e-4||Math.abs(T-C)>3e-4)&&F()}}function I(){let W=Math.max(1,e.clientWidth),K=Math.max(1,e.clientHeight),ie=W/K;a.setSize(W,K,!1);let ne=Math.max(M.z*1.38,M.x*1.1/ie,1);u.left=-ne*ie/2,u.right=ne*ie/2,u.top=ne/2,u.bottom=-ne/2,u.updateProjectionMatrix(),F()}function oe(W){if(!W||t)return;let K=W.userData.restY;De.timeline({onUpdate:F}).to(W.position,{y:K-.055,duration:.12,ease:"power2.in"}).to(W.position,{y:K,duration:.35,ease:"power2.out"})}function Re(){if(y||!p||!d)return;if(y=!0,t){v=!0,B&&(B.visible=!0),F();return}B&&(B.visible=!1);let W=O.map(ie=>ie.color.clone());O.forEach(ie=>ie.color.set("#61513b"));let K=De.timeline({onUpdate:F});n&&K.fromTo(n,{yPercent:110},{yPercent:0,duration:.65,ease:"power3.out"},0),K.fromTo(m.position,{z:.25},{z:0,duration:1,ease:"power3.out"},.15),K.fromTo(m.rotation,{y:.14},{y:0,duration:1,ease:"power3.out"},.15),K.call(()=>oe(x),[],.8),K.call(()=>{B&&(B.visible=!0),v=!0,O.forEach((ie,ne)=>De.to(ie.color,{r:W[ne].r,g:W[ne].g,b:W[ne].b,duration:.4,onUpdate:F}))},[],1.13),i&&K.fromTo(i,{yPercent:110},{yPercent:0,duration:.45,ease:"power3.out"},1.4),r&&K.fromTo(r,{scaleX:0},{scaleX:1,duration:.45,ease:"power2.out"},1.58),o&&K.fromTo(o,{opacity:0,y:10},{opacity:1,y:0,duration:.5,ease:"power2.out"},1.75)}new ds().load("/static/models/morena/morena_complete.glb",W=>{let K=W.scene,ie=new vn().setFromObject(K),ne=ie.getCenter(new z);M=ie.getSize(new z),K.position.sub(ne),m.add(K);let ge=new Uint8Array(16384),Le=1701;for(let Be=0;Be<ge.length;Be++)Le=Le*1664525+1013904223>>>0,ge[Be]=110+(Le>>>27);let Te=new Zs(ge,128,128,sa);Te.wrapS=Te.wrapT=Qi,Te.repeat.set(4,4),Te.magFilter=un,Te.minFilter=un,Te.needsUpdate=!0,K.traverse(Be=>{if(!(Be instanceof At)||!Be.geometry.attributes.uv)return;(Array.isArray(Be.material)?Be.material:[Be.material]).forEach(he=>{he instanceof ti&&he.name.includes("Bone matte")&&(he.bumpMap=Te,he.bumpScale=.003,he.needsUpdate=!0)})}),x=K.getObjectByName("Action_Button"),P=K.getObjectByName("Directional_Pad"),B=K.getObjectByName("Screen_Graphics"),L=K.getObjectByName("Radar_Sweep"),N=K.getObjectByName("Waveform"),V=K.getObjectByName("Status_Indicator");for(let Be of[x,P])Be&&(Be.userData.restY=Be.position.y);for(let Be of["Display_Surface","Display_Glass"]){let qe=K.getObjectByName(Be);if(qe instanceof At){let he=qe.material.clone();qe.material=he,O.push(he)}}u.position.set(-3.8,8,-1.8),u.lookAt(0,0,0),d=!0,e.classList.add("has-webgl"),I(),Re(),F()},void 0,()=>{a.domElement.remove(),a.dispose()}),new IntersectionObserver(W=>{p=W[0].isIntersecting&&W[0].intersectionRatio>=.3,p?(Re(),F()):_&&(cancelAnimationFrame(_),_=0)},{threshold:[0,.3,.5]}).observe(s),document.addEventListener("visibilitychange",()=>{document.hidden&&_?(cancelAnimationFrame(_),_=0):document.hidden||F()}),new ResizeObserver(I).observe(e),I(),!t&&matchMedia("(pointer:fine)").matches&&(s.addEventListener("pointermove",W=>{if(!y)return;let K=s.getBoundingClientRect();b=qt.clamp(((W.clientX-K.left)/K.width-.5)*.1047,-.0524,.0524),T=qt.clamp(((W.clientY-K.top)/K.height-.5)*.1047,-.0524,.0524),F()}),s.addEventListener("pointerleave",()=>{b=0,T=0,F()}),e.addEventListener("pointerdown",W=>{let K=e.getBoundingClientRect();oe((W.clientX-K.left)/K.width>.7?x:P)}))}De.registerPlugin(Ke);function U_(){let s=document.querySelector(".team-section");if(!s)return;let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=Ln();if(!e){let _=s.querySelector("[data-team-reveal]"),b=s.querySelector("[data-team-lead]"),T=Array.from(s.querySelectorAll("[data-team-card]"));_&&De.from(_,{opacity:0,y:22,duration:.72,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:_,start:"top 86%",once:!0}}),b&&De.from(b,{opacity:0,y:36,scale:.985,duration:.92,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:b,start:"top 84%",once:!0}}),T.length&&De.from(T,{opacity:0,y:28,duration:.75,stagger:.14,delay:.12,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:T[0],start:"top 86%",once:!0}})}let n=s.querySelector("#team-wave-canvas");if(!n)return;let i=n.getContext("2d");if(!i)return;let r=t?20:32,o=t?10:14,a=0,A=0,l=1,c=!1,u=0,h=0,f=0,g=()=>{let _=s.getBoundingClientRect();a=Math.max(1,Math.round(_.width)),A=Math.max(1,Math.round(_.height)),l=Math.min(window.devicePixelRatio||1,t?1.25:1.75),n.width=Math.round(a*l),n.height=Math.round(A*l),i.setTransform(l,0,0,l,0,0),e&&m(0)},m=_=>{i.clearRect(0,0,a,A);let b=A*.16,T=A*.78;for(let S=0;S<o;S+=1){let C=S/Math.max(1,o-1),M=.48+C*.62,x=b+Math.pow(C,1.08)*T,P=Math.sin(C*Math.PI)*.28+.04;for(let B=0;B<r;B+=1){let L=B/Math.max(1,r-1),N=(L-.5)*a*(.88+C*.28)+a*.5,V=Math.sin(L*5.2+_*.65+C*2.4),O=Math.cos(L*3.1-_*.48+C*4.1),G=(V*16+O*9)*M,F=x+G,j=Math.max(0,(V+O)*.25+.5),I=P*(.45+j*.75),oe=(.85+j*.95)*M;i.fillStyle=`rgba(232, 236, 242, ${I.toFixed(3)})`,i.beginPath(),i.arc(N,F,oe,0,Math.PI*2),i.fill()}}},p=_=>{if(u=0,!c||document.hidden||e)return;let b=h?Math.min((_-h)/1e3,.05):.016;h=_,f+=b,m(f),u=requestAnimationFrame(p)},d=()=>{!u&&c&&!document.hidden&&!e&&(u=requestAnimationFrame(p))};new IntersectionObserver(_=>{c=_[0].isIntersecting,c?(h=0,e?m(0):d()):u&&(cancelAnimationFrame(u),u=0,h=0)},{threshold:0}).observe(s),new ResizeObserver(g).observe(s),document.addEventListener("visibilitychange",()=>{!document.hidden&&c&&!e?(h=0,d()):u&&(cancelAnimationFrame(u),u=0,h=0)}),g()}De.registerPlugin(Ke);var Ew={"rajamanickam-chit-fund":"Rajamanickam Chit Funds","zsi-yogesh":"ZSI Portfolio",kaiforge:"KaiForge",palindrome:"Pseudocode",neuroshield:"NeuroShield",mfalmion:"Mfalmion"},bd=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,Sd=null;function Rw(){let s=document.documentElement,e=document.getElementById("intro-splash"),t=document.getElementById("intro-video"),n=document.getElementById("hero"),i=document.getElementById("hero-canvas"),r=document.getElementById("masthead");if(!n)return;let o=bd(),a=null;if(i)try{a=T_(i,n,o)}catch{i.style.display="none",n.classList.add("promise-webgl-unavailable")}Sd=a;let A=n.querySelector(".hero__brand"),l=n.querySelector(".hero__stage"),c=Array.from(n.querySelectorAll(".hero__headline-line")),u=n.querySelector(".hero__lower");o||(De.set([A,u],{opacity:0,y:14}),c.length&&De.set(c,{yPercent:110}),l&&De.set(l,{opacity:0}),r&&De.set(r,{opacity:0,y:-14}));let h=!1,f=()=>{if(h)return;if(h=!0,o){s.classList.remove("intro-active");return}let d=De.timeline({defaults:{ease:"power3.out"}});l&&d.to(l,{opacity:1,duration:.85},0),d.call(()=>a?.start(),[],.05),A&&d.to(A,{opacity:1,y:0,duration:.7},.08),r&&d.to(r,{opacity:1,y:0,duration:.6,clearProps:"transform"},.15),c.length&&d.to(c,{yPercent:0,duration:.82,stagger:.12},.22),u&&d.to(u,{opacity:1,y:0,duration:.75},.48)},g=!1,m=0,p=async()=>{g||(g=!0,m&&clearTimeout(m),a&&await Promise.race([a.ready,new Promise(d=>setTimeout(()=>d(!1),2e3))]),!o&&e&&s.classList.contains("intro-active")?De.to(e,{opacity:0,duration:.4,ease:"sine.inOut",onComplete:()=>{t?.pause(),s.classList.remove("intro-active"),e.style.opacity="",f()}}):(s.classList.remove("intro-active"),f()))};if(!o&&s.classList.contains("intro-active")&&e&&t){let d=t.dataset.src;d&&!t.getAttribute("src")&&(t.src=d),t.muted=!0,t.playsInline=!0,t.addEventListener("ended",()=>{p()},{once:!0}),t.addEventListener("error",()=>{p()},{once:!0}),t.addEventListener("loadedmetadata",()=>{m&&clearTimeout(m),m=window.setTimeout(()=>{p()},Number.isFinite(t.duration)&&t.duration>0?Math.ceil(t.duration*1e3)+1500:8e3)},{once:!0}),m=window.setTimeout(()=>{p()},8e3);let y=t.play();y&&typeof y.catch=="function"&&y.catch(()=>{p()})}else p()}function Cw(){if(bd()||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let s=Array.from(document.querySelectorAll("[data-magnetic]"));for(let e of s){let t=De.quickTo(e,"x",{duration:.42,ease:"power3.out"}),n=De.quickTo(e,"y",{duration:.42,ease:"power3.out"});e.addEventListener("pointermove",i=>{let r=e.getBoundingClientRect();if(!r.width||!r.height)return;let o=((i.clientX-r.left)/r.width-.5)*14,a=((i.clientY-r.top)/r.height-.5)*10;t(o),n(a)}),e.addEventListener("pointerleave",()=>{t(0),n(0)})}}function Pw(){let s=document.getElementById("scroll-progress"),e=document.getElementById("masthead"),t=Array.from(document.querySelectorAll("[data-nav-link]")),n=Array.from(document.querySelectorAll("main section[id]")),i=Ln(),r=()=>{if(e&&e.classList.toggle("is-scrolled",window.scrollY>24),s&&!i){let o=document.documentElement.scrollHeight-window.innerHeight,a=o>0?Math.min(1,Math.max(0,window.scrollY/o)):0;s.style.transform=`scaleX(${a.toFixed(4)})`}};if(r(),window.addEventListener("scroll",r,{passive:!0}),n.length&&t.length&&"IntersectionObserver"in window){let o=new IntersectionObserver(a=>{for(let A of a){if(!A.isIntersecting)continue;let l=A.target.getAttribute("id");for(let c of t)c.classList.toggle("is-active",c.getAttribute("href")===`#${l}`)}},{rootMargin:"-42% 0px -48% 0px"});for(let a of n)o.observe(a)}}function Iw(){let s=Array.from(document.querySelectorAll("[data-reveal]"));if(!s.length)return;if(bd()||!("IntersectionObserver"in window)){for(let t of s)t.classList.add("is-revealed");return}let e=new IntersectionObserver((t,n)=>{for(let i of t)i.isIntersecting&&(i.target.classList.add("is-revealed"),n.unobserve(i.target))},{threshold:.1,rootMargin:"0px 0px -30px 0px"});for(let t of s)t.getBoundingClientRect().top<window.innerHeight*.94?t.classList.add("is-revealed"):e.observe(t)}function Dw(){let s=document.getElementById("menu-toggle"),e=document.getElementById("mobile-drawer");if(!s||!e)return;let t=i=>{s.setAttribute("aria-expanded",String(i)),e.setAttribute("aria-hidden",String(!i)),e.classList.toggle("is-open",i),e.inert=!i,document.body.style.overflow=i?"hidden":""};s.addEventListener("click",()=>{let i=s.getAttribute("aria-expanded")==="true";t(!i)});let n=e.querySelectorAll("[data-drawer-link]");for(let i of n)i.addEventListener("click",()=>t(!1));window.addEventListener("keydown",i=>{i.key==="Escape"&&s.getAttribute("aria-expanded")==="true"&&(t(!1),s.focus())})}function Lw(){let s=Array.from(document.querySelectorAll("[data-work-filter]")),e=Array.from(document.querySelectorAll("[data-work-card]")),t=Array.from(document.querySelectorAll("[data-inspect-card]"));for(let n of s)n.addEventListener("click",()=>{let i=n.dataset.workFilter||"All";for(let r of s){let o=r===n;r.classList.toggle("is-active",o),r.setAttribute("aria-selected",String(o))}for(let r of e){let o=i==="All"||r.dataset.workGroup===i;r.hidden=!o}});for(let n of t)n.addEventListener("click",()=>{let i=n.getAttribute("aria-controls");if(!i)return;let r=document.getElementById(i),o=n.closest("[data-work-card]");if(!r)return;let a=n.getAttribute("aria-expanded")==="true";n.setAttribute("aria-expanded",String(!a)),r.hidden=a,o?.classList.toggle("is-expanded",!a),n.textContent=a?"Inspect Details +":"Hide Details \u2212"})}function Bw(){let s=Array.from(document.querySelectorAll("[data-skill-filter]")),e=Array.from(document.querySelectorAll("[data-skill-item]")),t=document.getElementById("inspector-category"),n=document.getElementById("inspector-name"),i=document.getElementById("inspector-focus"),r=document.getElementById("inspector-summary"),o=document.getElementById("inspector-projects");if(!e.length)return;let a=A=>{for(let l of e){let c=l===A;l.classList.toggle("is-selected",c),l.setAttribute("aria-selected",String(c))}if(t&&(t.textContent=A.dataset.skillCategory||""),n&&(n.textContent=A.dataset.skillName||""),i&&(i.textContent=A.dataset.skillFocus||""),r&&(r.textContent=A.dataset.skillSummary||""),o){let l=(A.dataset.skillProjects||"").split(",").filter(Boolean);o.innerHTML="";for(let c of l){let u=document.createElement("a");u.href=`#project-${c}`,u.className="skill-project-chip",u.textContent=Ew[c]||c,o.appendChild(u)}}};for(let A of e)A.addEventListener("click",()=>a(A)),A.addEventListener("mouseenter",()=>a(A));for(let A of s)A.addEventListener("click",()=>{let l=A.dataset.skillFilter||"all";for(let h of s){let f=h===A;h.classList.toggle("is-active",f),h.setAttribute("aria-selected",String(f))}let c=null;for(let h of e){let f=l==="all"||h.dataset.skillCategory===l;h.hidden=!f,f&&!c&&(c=h)}!e.find(h=>h.classList.contains("is-selected")&&!h.hidden)&&c&&a(c)})}function Nw(){let s=window.matchMedia("(max-width: 640px)"),e=Array.from(document.querySelectorAll(".service-card__toggle")),t=(v,_)=>{v.setAttribute("aria-expanded",String(_));for(let b of(v.getAttribute("aria-controls")||"").split(" ")){let T=document.getElementById(b);T&&(T.hidden=!_)}},n=()=>{for(let v of e)v.closest(".service-card")?.classList.toggle("service-card--collapsible",s.matches),t(v,!s.matches)};for(let v of e)v.addEventListener("click",()=>{let _=v.getAttribute("aria-expanded")!=="true";for(let b of e)t(b,b===v&&_)});n(),s.addEventListener("change",n);let i=document.getElementById("contact-form"),r=document.getElementById("contact-name"),o=document.getElementById("contact-email"),a=document.getElementById("contact-type"),A=document.getElementById("contact-description"),l=document.getElementById("description-count"),c=document.getElementById("contact-submit"),u=document.getElementById("form-status"),h=document.querySelectorAll("[data-select-service]");for(let v of h)v.addEventListener("click",()=>{let _=v.dataset.selectService;_&&a&&(a.value=_),r&&window.setTimeout(()=>r.focus(),350)});let f=document.querySelectorAll("[data-copy-text]");for(let v of f)v.addEventListener("click",async()=>{let _=v.dataset.copyText;if(_)try{await navigator.clipboard.writeText(_);let b=v.textContent;v.textContent="Copied",window.setTimeout(()=>{v.textContent=b},1600)}catch{}});if(!i||!r||!o||!a||!A||!c||!u)return;let g=()=>{l&&(l.textContent=`${A.value.length} / 2500`)};g(),A.addEventListener("input",g);let m=(v,_)=>{let b=document.getElementById(`error-${v}`);b&&(b.textContent=_)},p=()=>{for(let v of["name","email","project_type","description"])m(v,"");u.hidden=!0,u.className="form-status",u.textContent=""},d=(v,_)=>{u.hidden=!1,u.className=`form-status form-status--${v}`,u.textContent=_},y=v=>{let _=!0;return v.name.length<2&&(m("name","Please enter at least 2 characters."),_=!1),/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v.email)||(m("email","Please enter a valid email address."),_=!1),v.project_type||(m("project_type","Please select a service package."),_=!1),v.description.length<15&&(m("description","Please describe your project in at least 15 characters."),_=!1),_};i.addEventListener("submit",async v=>{v.preventDefault(),p();let _={name:r.value.trim(),email:o.value.trim(),project_type:a.value.trim(),description:A.value.trim()};if(!y(_)){d("error","Please fix the highlighted fields before sending.");return}let b=encodeURIComponent(`Project inquiry: ${_.project_type}`),T=encodeURIComponent(`Name: ${_.name}
Email: ${_.email}
Service: ${_.project_type}

Project brief:
${_.description}`);window.location.href=`mailto:antoniusjairusofficial@gmail.com?subject=${b}&body=${T}`,d("success","Your email app should open with a draft. Please send it to complete your inquiry.")})}document.addEventListener("DOMContentLoaded",()=>{Rw(),Cw(),Pw(),Iw(),Dw(),Lw(),Bw(),U_(),Nw()});function Uw(){let s=document.querySelector(".proof"),e=document.querySelector("[data-proof-stage]"),t=document.querySelector("[data-proof-panel]"),n=document.querySelector("[data-proof-exhibition]"),i=document.querySelector("[data-proof-label]");if(!s||!e||!t||!n||!i)return;De.matchMedia().add("(prefers-reduced-motion: no-preference)",()=>{let o=document.querySelector("#hero");if(!o)return;s.classList.add("is-cinematic"),document.body.classList.add("has-spatial-work");let a=o.querySelector(".hero__content"),A=o.querySelector(".hero__stage"),l=o.querySelector(".hero__wordmark-mask"),c=o.querySelector(".hero__scroll"),u=De.utils.toArray("[data-project]",s),h=De.utils.toArray(".proof-frame",s),f=De.utils.toArray(".proof-background",s),g=s.querySelector(".proof-backgrounds"),m=s.querySelector(".proof-film"),p=u[0]?.querySelector(".proof-project__left"),d=u[0]?.querySelector(".proof-project__right"),y=s.querySelector(".proof-bottom"),v=De.utils.toArray("[data-proof-nav]",s),_=s.querySelector("[data-proof-count]"),b=s.querySelector("[data-proof-progress]"),T=Ln(),S=-1,C=N=>{N!==S&&(S=N,s.classList.toggle("proof--light-background",u[N]?.id==="project-rajamanickam-chit-fund"),u.forEach((V,O)=>{V.classList.toggle("is-active",O===N),V.setAttribute("aria-hidden",String(O!==N)),V.inert=O!==N,De.set(V,{opacity:O===N?1:0,y:O===N?0:12})}),v.forEach((V,O)=>{V.classList.toggle("is-active",O===N),O===N?V.setAttribute("aria-current","true"):V.removeAttribute("aria-current")}),_&&(_.textContent=String(N+1).padStart(2,"0")),b&&(b.style.width=`${(N+1)/u.length*100}%`))},M=N=>{h.forEach((V,O)=>{let G=O-N,F=Math.abs(G),j=Math.max(0,1-F*.55)*Math.min(1,Math.max(0,2-F));De.set(V,{xPercent:0,yPercent:-50,y:G*window.innerHeight*(G>0?.29:.38),scale:Math.max(.42,1-F*.52),opacity:j,zIndex:Math.round(10-F*5),...T?{}:{filter:`brightness(${Math.max(.54,1-F*.46)}) saturate(${Math.max(.78,1-F*.22)})`}})})};M(0),f.forEach((N,V)=>De.set(N,{opacity:V===0?1:0})),C(0),De.set(s,{pointerEvents:"none"});let x=De.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:o,start:"top top",end:()=>`+=${window.innerHeight}`,pin:!0,pinSpacing:!0,scrub:!0,anticipatePin:1,refreshPriority:2,invalidateOnRefresh:!0,onUpdate(N){Sd?.setScrollProgress(N.progress*.16),s.style.pointerEvents=N.progress>.98?"auto":"none"}}});a&&x.to(a,{scale:.9,y:-20,transformOrigin:"35% 50%",duration:.72},0),A&&x.to(A,{scale:.96,y:-20,transformOrigin:"50% 50%",duration:.78},0),l&&x.to(l,{scale:.96,y:-20,transformOrigin:"50% 50%",duration:.78},0),c&&x.to(c,{opacity:0,duration:.15},0),x.fromTo(t,{rotationX:5,scaleY:.985,transformPerspective:1600,transformOrigin:"50% 0%"},{rotationX:0,scaleY:1,duration:.43},.25),g&&x.fromTo(g,{opacity:0},{opacity:1,duration:.55},.2),m&&x.fromTo(m,{opacity:0,y:48,scale:.96,...T?{}:{filter:"blur(5px)"}},{opacity:1,y:0,scale:1,...T?{}:{filter:"blur(0px)"},duration:.22},.59),x.fromTo(i,{clipPath:"inset(0 0 100% 0)",y:18},{clipPath:"inset(0 0 0% 0)",y:0,duration:.2},.61),p&&x.fromTo(p,{clipPath:"inset(0 0 100% 0)",y:28},{clipPath:"inset(0 0 0% 0)",y:0,duration:.22},.7),d&&x.fromTo(d,{clipPath:"inset(0 0 100% 0)",y:30},{clipPath:"inset(0 0 0% 0)",y:0,duration:.2},.76),y&&x.fromTo(y,{clipPath:"inset(0 0 100% 0)",y:18},{clipPath:"inset(0 0 0% 0)",y:0,duration:.12},.88);let P=Ke.create({trigger:e,start:"top top",end:()=>`+=${window.innerHeight*(u.length-1)}`,pin:!0,scrub:!0,onEnter:()=>x.progress(1),onEnterBack:()=>x.progress(1),onUpdate(N){let V=N.progress*(u.length-1),O=Math.min(u.length-1,Math.round(V));C(O),M(V),f.forEach((G,F)=>De.set(G,{opacity:Math.max(0,1-Math.abs(F-V))}))}});v.forEach((N,V)=>{N.onclick=()=>{window.scrollTo({top:P.start+(P.end-P.start)*V/(u.length-1),behavior:"smooth"})}});let B=0,L=()=>{window.clearTimeout(B),B=window.setTimeout(()=>Ke.refresh(),160)};return window.addEventListener("resize",L),Ke.refresh(),()=>{window.removeEventListener("resize",L),window.clearTimeout(B),P.kill(),x.scrollTrigger?.kill(),x.kill(),Sd?.setScrollProgress(0),s.classList.remove("is-cinematic","proof--light-background"),document.body.classList.remove("has-spatial-work"),u.forEach(N=>{N.inert=!1,N.removeAttribute("aria-hidden"),N.classList.remove("is-active"),De.set(N,{clearProps:"all"})}),v.forEach(N=>{N.onclick=null}),De.set([s,t,n,i,g,m,p,d,y,...h,...f,a,A,l,c].filter(Boolean),{clearProps:"all"})}})}document.addEventListener("DOMContentLoaded",Uw);function Ow(){let s=document.querySelector("[data-lab]"),e=s?.querySelector("[data-lab-window]"),t=s?.querySelector("[data-lab-track]"),n=s?.querySelector("[data-lab-progress]");if(!s||!e||!t||!n)return;let i=De.matchMedia();i.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)",()=>{let r=s.querySelectorAll(".lab-panel--mfalmion .lab-scene, .lab-panel--dsa .lab-scene, .lab-panel--morena .lab-scene"),o=s.querySelectorAll(".lab-panel--intro .lab-intro__word"),a=s.querySelector(".lab-progress > span:first-child"),A=De.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:e,start:"top top",end:()=>`+=${window.innerWidth}`,pin:!0,scrub:!0,anticipatePin:1,invalidateOnRefresh:!0,refreshPriority:-2,onUpdate(u){n.style.transform=`scaleX(${1+u.progress})`,a&&(a.textContent=u.progress<.5?"01 / 02":"02 / 02")}}});A.to(t,{x:()=>-window.innerWidth,duration:1},0),A.fromTo(r,{x:-24},{x:24,duration:1},0),o[0]&&A.to(o[0],{x:-10,duration:1},0),o[1]&&A.to(o[1],{x:12,duration:1},0),o[2]&&A.to(o[2],{x:-6,duration:1},0);let l=Array.from(s.querySelectorAll(".lab-panel__copy a")),c=[];return window.matchMedia("(pointer: fine)").matches&&l.forEach(u=>{let h=g=>{let m=u.getBoundingClientRect(),p=(g.clientX-m.left-m.width/2)*.12,d=(g.clientY-m.top-m.height/2)*.18;De.to(u,{x:p,y:d,duration:.3,ease:"power2.out",overwrite:!0})},f=()=>{De.to(u,{x:0,y:0,duration:.4,ease:"power2.out",overwrite:!0})};u.addEventListener("pointermove",h),u.addEventListener("pointerleave",f),c.push({link:u,move:h,leave:f})}),()=>{c.forEach(({link:u,move:h,leave:f})=>{u.removeEventListener("pointermove",h),u.removeEventListener("pointerleave",f)}),A.scrollTrigger?.kill(),A.kill(),De.set([t,...r,...o,...l],{clearProps:"transform,clipPath"}),n.style.removeProperty("transform"),a&&(a.textContent="01 / 02")}}),i.add("(max-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",()=>{let r=De.utils.toArray(".lab-panel",s),o=s.querySelector(".lab-progress > span:first-child");s.classList.add("is-mobile-cinematic");let a=De.to(t,{x:()=>-(t.scrollWidth-e.clientWidth),ease:"none",scrollTrigger:{trigger:e,start:"top top",end:()=>`+=${window.innerHeight*(r.length-1)}`,pin:!0,scrub:!0,anticipatePin:1,invalidateOnRefresh:!0,onUpdate(A){let l=Math.min(r.length-1,Math.round(A.progress*(r.length-1)));o&&(o.textContent=`${String(l+1).padStart(2,"0")} / ${String(r.length).padStart(2,"0")}`),s.classList.toggle("mobile-room-light",l>=2),n.style.transform=`scaleX(${.25+A.progress*.75})`}}});return Ke.refresh(),()=>{a.scrollTrigger?.kill(),a.kill(),De.set(t,{clearProps:"transform"}),n.style.removeProperty("transform"),o&&(o.textContent="01 / 02"),s.classList.remove("is-mobile-cinematic","mobile-room-light")}}),i.add("(prefers-reduced-motion: no-preference)",()=>{let r=s.querySelector(".lab-panel--intro");if(!r)return;let o=r.querySelectorAll(".lab-intro__word"),a=r.querySelector(".lab-intro__eyebrow"),A=r.querySelector(".lab-intro__divider"),l=r.querySelectorAll(".lab-intro__paragraph, .lab-intro__explore"),c=De.timeline({scrollTrigger:{trigger:r,start:"top 78%",toggleActions:"play none none reverse"},defaults:{ease:"power3.out"}});return a&&c.fromTo(a,{y:10,opacity:0},{y:0,opacity:1,duration:.6},0),o[0]&&c.fromTo(o[0],{yPercent:110},{yPercent:0,duration:.85},.15),o[1]&&c.fromTo(o[1],{x:-14,opacity:0},{x:0,opacity:1,duration:.7},.38),o[2]&&c.fromTo(o[2],{yPercent:110},{yPercent:0,duration:.9},.48),A&&c.fromTo(A,{scaleX:0},{scaleX:1,duration:.65},.9),c.fromTo(l,{y:8,opacity:0},{y:0,opacity:1,duration:.6,stagger:.12},1.12),()=>{c.scrollTrigger?.kill(),c.kill(),De.set([...o,...l,...a?[a]:[],...A?[A]:[]],{clearProps:"transform,opacity"})}})}document.addEventListener("DOMContentLoaded",Ow);document.addEventListener("DOMContentLoaded",()=>au("[data-royal-gambit]",D_));document.addEventListener("DOMContentLoaded",()=>au("[data-dsa]",L_));document.addEventListener("DOMContentLoaded",B_);document.addEventListener("DOMContentLoaded",()=>au("[data-morena]",N_));})();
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

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
