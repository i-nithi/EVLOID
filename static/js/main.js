"use strict";(()=>{function ur(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Xd(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var jn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ma={duration:.5,overwrite:!1,delay:0},Bu,mn,Bt,bi=1e8,Tt=1/bi,Eu=Math.PI*2,p0=Eu/4,m0=0,qd=Math.sqrt,g0=Math.cos,_0=Math.sin,rn=function(e){return typeof e=="string"},Vt=function(e){return typeof e=="function"},fr=function(e){return typeof e=="number"},$A=function(e){return typeof e>"u"},Yi=function(e){return typeof e=="object"},Jn=function(e){return e!==!1},Uu=function(){return typeof window<"u"},HA=function(e){return Vt(e)||rn(e)},Yd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},wn=Array.isArray,v0=/random\([^)]+\)/g,x0=/,\s*/g,Od=/(?:-?\.?\d|\.)+/gi,Ou=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,xs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,xu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Fu=/[+-]=-?[.\d]+/,y0=/[^,'"\[\]\s]+/gi,M0=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ft,Xi,Ru,Hu,Ai={},GA={},Zd,Kd=function(e){return(GA=uo(e,Ai))&&Tn},JA=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ba=function(e,t){return!t&&console.warn(e)},$d=function(e,t){return e&&(Ai[e]=t)&&GA&&(GA[e]=t)||Ai},Sa=function(){return 0},b0={suppressEvents:!0,isStart:!0,kill:!1},kA={suppressEvents:!0,kill:!1},S0={suppressEvents:!0},ku={},Vr=[],Cu={},Jd,Kn={},yu={},Fd=30,zA=[],zu="",Vu=function(e){var t=e[0],n,i;if(Yi(t)||Vt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=zA.length;i--&&!zA[i].targetTest(t););n=zA[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new qu(e[i],n)))||e.splice(i,1);return e},Gr=function(e){return e._gsap||Vu(Si(e))[0]._gsap},Gu=function(e,t,n){return(n=e[t])&&Vt(n)?e[t]():$A(n)&&e.getAttribute&&e.getAttribute(t)||n},Un=function(e,t){return(e=e.split(",")).forEach(t)||e},Gt=function(e){return Math.round(e*1e5)/1e5||0},Ot=function(e){return Math.round(e*1e7)/1e7||0},ys=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},w0=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},WA=function(){var e=Vr.length,t=Vr.slice(0),n,i;for(Cu={},Vr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Wu=function(e){return!!(e._initted||e._startAt||e.add)},jd=function(e,t,n,i){Vr.length&&!mn&&WA(),e.render(t,n,i||!!(mn&&t<0&&Wu(e))),Vr.length&&!mn&&WA()},Qd=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(y0).length<2?t:rn(e)?e.trim():e},ep=function(e){return e},li=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},T0=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},uo=function(e,t){for(var n in t)e[n]=t[n];return e},Hd=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Yi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},XA=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},va=function(e){var t=e.parent||Ft,n=e.keyframes?T0(wn(e.keyframes)):li;if(Jn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},E0=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},tp=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},jA=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Wr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},gs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},R0=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Pu=function(e,t,n,i){return e._startAt&&(mn?e._startAt.revert(kA):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},C0=function r(e){return!e||e._ts&&r(e.parent)},kd=function(e){return e._repeat?ho(e._tTime,e=e.duration()+e._rDelay)*e:0},ho=function(e,t){var n=Math.floor(e=Ot(e/t));return e&&n===e?n-1:n},qA=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},QA=function(e){return e._end=Ot(e._start+(e._tDur/Math.abs(e._ts||e._rts||Tt)||0))},el=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Ot(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),QA(e),n._dirty||gs(n,e)),e},np=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=qA(e.rawTime(),t),(!t._dur||Ra(0,t.totalDuration(),n)-t._tTime>Tt)&&t.render(n,!0)),gs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Tt}},qi=function(e,t,n,i){return t.parent&&Wr(t),t._start=Ot((fr(n)?n:!n&&YA(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ft?Mi(e,n,t):e._time)+t._delay),t._end=Ot(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),tp(e,t,"_first","_last",e._sort?"_start":0),YA(t)||(e._recent=t),i||np(e,t),e._ts<0&&el(e,e._tTime),e},ip=function(e,t){return(Ai.ScrollTrigger||JA("scrollTrigger",t))&&Ai.ScrollTrigger.create(t,e)},rp=function(e,t,n,i,s){if(Ku(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!mn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Jd!==$n.frame)return Vr.push(e),e._lazy=[s,i],1},P0=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},YA=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},I0=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&P0(e)&&!(!e._initted&&YA(e))||(e._ts<0||e._dp._ts<0)&&!YA(e))?0:1,a=e._rDelay,A=0,l,c,u;if(a&&e._repeat&&(A=Ra(0,e._tDur,t),c=ho(A,a),e._yoyo&&c&1&&(o=1-o),c!==ho(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||mn||i||e._zTime===Tt||!t&&e._zTime){if(!e._initted&&rp(e,t,i,n,A))return;for(u=e._zTime,e._zTime=t||(n?Tt:0),n||(n=t&&!u),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=A,l=e._pt;l;)l.r(o,l.d),l=l._next;t<0&&Pu(e,t,n,!0),e._onUpdate&&!n&&ai(e,"onUpdate"),A&&e._repeat&&!n&&e.parent&&ai(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Wr(e,1),!n&&!mn&&(ai(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},L0=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},fo=function(e,t,n,i){var s=e._repeat,o=Ot(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Ot(o*(s+1)+e._rDelay*s):o,a>0&&!i&&el(e,e._tTime=e._tDur*a),e.parent&&QA(e),n||gs(e.parent,e),e},zd=function(e){return e instanceof Sn?gs(e):fo(e,e._dur)},D0={_start:0,endTime:Sa,totalDuration:Sa},Mi=function r(e,t,n){var i=e.labels,s=e._recent||D0,o=e.duration()>=bi?s.endTime(!1):e._dur,a,A,l;return rn(t)&&(isNaN(t)||t in i)?(A=t.charAt(0),l=t.substr(-1)==="%",a=t.indexOf("="),A==="<"||A===">"?(a>=0&&(t=t.replace(/=/,"")),(A==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(l?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(A=parseFloat(t.charAt(a-1)+t.substr(a+1)),l&&n&&(A=A/100*(wn(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+A:o+A)):t==null?o:+t},xa=function(e,t,n){var i=fr(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,A;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,A=n;A&&!("immediateRender"in a);)a=A.vars.defaults||{},A=Jn(A.vars.inherit)&&A.parent;o.immediateRender=Jn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new qt(t[0],o,t[s+1])},Xr=function(e,t){return e||e===0?t(e):t},Ra=function(e,t,n){return n<e?e:n>t?t:n},gn=function(e,t){return!rn(e)||!(t=M0.exec(e))?"":t[1]},N0=function(e,t,n){return Xr(n,function(i){return Ra(e,t,i)})},Iu=[].slice,sp=function(e,t){return e&&Yi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Yi(e[0]))&&!e.nodeType&&e!==Xi},B0=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return rn(i)&&!t||sp(i,1)?(s=n).push.apply(s,Si(i)):n.push(i)})||n},Si=function(e,t,n){return Bt&&!t&&Bt.selector?Bt.selector(e):rn(e)&&!n&&(Ru||!po())?Iu.call((t||Hu).querySelectorAll(e),0):wn(e)?B0(e,n):sp(e)?Iu.call(e,0):e?[e]:[]},Lu=function(e){return e=Si(e)[0]||ba("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Si(t,n.querySelectorAll?n:n===e?ba("Invalid scope")||Hu.createElement("div"):e)}},op=function(e){return e.sort(function(){return .5-Math.random()})},ap=function(e){if(Vt(e))return e;var t=Yi(e)?e:{each:e},n=_s(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,A=isNaN(i)||a,l=t.axis,c=i,u=i;return rn(i)?c=u={center:.5,edges:.5,end:1}[i]||0:!a&&A&&(c=i[0],u=i[1]),function(h,f,m){var g=(m||t).length,p=o[g],d,M,y,_,S,T,b,R,x;if(!p){if(x=t.grid==="auto"?0:(t.grid||[1,bi])[1],!x){for(b=-bi;b<(b=m[x++].getBoundingClientRect().left)&&x<g;);x<g&&x--}for(p=o[g]=[],d=A?Math.min(x,g)*c-.5:i%x,M=x===bi?0:A?g*u/x-.5:i/x|0,b=0,R=bi,T=0;T<g;T++)y=T%x-d,_=M-(T/x|0),p[T]=S=l?Math.abs(l==="y"?_:y):qd(y*y+_*_),S>b&&(b=S),S<R&&(R=S);i==="random"&&op(p),p.max=b-R,p.min=R,p.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(x>g?g-1:l?l==="y"?g/x:x:Math.max(x,g/x))||0)*(i==="edges"?-1:1),p.b=g<0?s-g:s,p.u=gn(t.amount||t.each)||0,n=n&&g<0?Z0(n):n}return g=(p[h]-p.min)/p.max||0,Ot(p.b+(n?n(g):g)*p.v)+p.u}},Du=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Ot(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(fr(n)?0:gn(n))}},Ap=function(e,t){var n=wn(e),i,s;return!n&&Yi(e)&&(i=n=e.radius||bi,e.values?(e=Si(e.values),(s=!fr(e[0]))&&(i*=i)):e=Du(e.increment)),Xr(t,n?Vt(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),A=parseFloat(s?o.y:0),l=bi,c=0,u=e.length,h,f;u--;)s?(h=e[u].x-a,f=e[u].y-A,h=h*h+f*f):h=Math.abs(e[u]-a),h<l&&(l=h,c=u);return c=!i||l<=i?e[c]:o,s||c===o||fr(o)?c:c+gn(o)}:Du(e))},lp=function(e,t,n,i){return Xr(wn(e)?!t:n===!0?!!(n=0):!i,function(){return wn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},U0=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},O0=function(e,t){return function(n){return e(parseFloat(n))+(t||gn(n))}},F0=function(e,t,n){return up(e,t,0,1,n)},cp=function(e,t,n){return Xr(n,function(i){return e[~~t(i)]})},H0=function r(e,t,n){var i=t-e;return wn(e)?cp(e,r(0,e.length),t):Xr(n,function(s){return(i+(s-e)%i)%i+e})},k0=function r(e,t,n){var i=t-e,s=i*2;return wn(e)?cp(e,r(0,e.length-1),t):Xr(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},mo=function(e){return e.replace(v0,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(x0);return lp(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},up=function(e,t,n,i,s){var o=t-e,a=i-n;return Xr(s,function(A){return n+((A-e)/o*a||0)})},z0=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=rn(e),a={},A,l,c,u,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(wn(e)&&!wn(t)){for(c=[],u=e.length,h=u-2,l=1;l<u;l++)c.push(r(e[l-1],e[l]));u--,s=function(m){m*=u;var g=Math.min(h,~~m);return c[g](m-g)},n=t}else i||(e=uo(wn(e)?[]:{},e));if(!c){for(A in t)Yu.call(a,e,A,"get",t[A]);s=function(m){return ju(m,a)||(o?e.p:e)}}}return Xr(n,s)},Vd=function(e,t,n){var i=e.labels,s=bi,o,a,A;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(A=o,s=a);return A},ai=function(e,t,n){var i=e.vars,s=i[t],o=Bt,a=e._ctx,A,l,c;if(s)return A=i[t+"Params"],l=i.callbackScope||e,n&&Vr.length&&WA(),a&&(Bt=a),c=A?s.apply(l,A):s.call(l),Bt=o,c},ga=function(e){return Wr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!mn),e.progress()<1&&ai(e,"onInterrupt"),e},co,hp=[],fp=function(e){if(e)if(e=!e.name&&e.default||e,Uu()||e.headless){var t=e.name,n=Vt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Sa,render:ju,add:Yu,kill:rv,modifier:iv,rawVars:0},o={targetTest:0,get:0,getSetter:tl,aliases:{},register:0};if(po(),e!==i){if(Kn[t])return;li(i,li(XA(e,s),o)),uo(i.prototype,uo(s,XA(e,o))),Kn[i.prop=t]=i,e.targetTest&&(zA.push(i),ku[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}$d(t,i),e.register&&e.register(Tn,i,On)}else hp.push(e)},Ct=255,_a={aqua:[0,Ct,Ct],lime:[0,Ct,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ct],navy:[0,0,128],white:[Ct,Ct,Ct],olive:[128,128,0],yellow:[Ct,Ct,0],orange:[Ct,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ct,0,0],pink:[Ct,192,203],cyan:[0,Ct,Ct],transparent:[Ct,Ct,Ct,0]},Mu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ct+.5|0},dp=function(e,t,n){var i=e?fr(e)?[e>>16,e>>8&Ct,e&Ct]:0:_a.black,s,o,a,A,l,c,u,h,f,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),_a[e])i=_a[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ct,i&Ct,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ct,e&Ct]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(Od),!t)A=+i[0]%360/360,l=+i[1]/100,c=+i[2]/100,o=c<=.5?c*(l+1):c+l-c*l,s=c*2-o,i.length>3&&(i[3]*=1),i[0]=Mu(A+1/3,s,o),i[1]=Mu(A,s,o),i[2]=Mu(A-1/3,s,o);else if(~e.indexOf("="))return i=e.match(Ou),n&&i.length<4&&(i[3]=1),i}else i=e.match(Od)||_a.transparent;i=i.map(Number)}return t&&!m&&(s=i[0]/Ct,o=i[1]/Ct,a=i[2]/Ct,u=Math.max(s,o,a),h=Math.min(s,o,a),c=(u+h)/2,u===h?A=l=0:(f=u-h,l=c>.5?f/(2-u-h):f/(u+h),A=u===s?(o-a)/f+(o<a?6:0):u===o?(a-s)/f+2:(s-o)/f+4,A*=60),i[0]=~~(A+.5),i[1]=~~(l*100+.5),i[2]=~~(c*100+.5)),n&&i.length<4&&(i[3]=1),i},pp=function(e){var t=[],n=[],i=-1;return e.split(hr).forEach(function(s){var o=s.match(xs)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Gd=function(e,t,n){var i="",s=(e+i).match(hr),o=t?"hsla(":"rgba(",a=0,A,l,c,u;if(!s)return e;if(s=s.map(function(h){return(h=dp(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(c=pp(e),A=n.c,A.join(i)!==c.c.join(i)))for(l=e.replace(hr,"1").split(xs),u=l.length-1;a<u;a++)i+=l[a]+(~A.indexOf(a)?s.shift()||o+"0,0,0,0)":(c.length?c:s.length?s:n).shift());if(!l)for(l=e.split(hr),u=l.length-1;a<u;a++)i+=l[a]+s[a];return i+l[u]},hr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in _a)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),V0=/hsl[a]?\(/,Xu=function(e){var t=e.join(" "),n;if(hr.lastIndex=0,hr.test(t))return n=V0.test(t),e[1]=Gd(e[1],n),e[0]=Gd(e[0],n,pp(e[1])),!0},wa,$n=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],A,l,c,u,h,f,m=function g(p){var d=r()-i,M=p===!0,y,_,S,T;if((d>e||d<0)&&(n+=d-t),i+=d,S=i-n,y=S-o,(y>0||M)&&(T=++u.frame,h=S-u.time*1e3,u.time=S=S/1e3,o+=y+(y>=s?0:s-y),_=1),M||(A=l(g)),_)for(f=0;f<a.length;f++)a[f](S,h,T,p)};return u={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){Zd&&(!Ru&&Uu()&&(Xi=Ru=window,Hu=Xi.document||{},Ai.gsap=Tn,(Xi.gsapVersions||(Xi.gsapVersions=[])).push(Tn.version),Kd(GA||Xi.GreenSockGlobals||!Xi.gsap&&Xi||{}),hp.forEach(fp)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,A&&u.sleep(),l=c||function(p){return setTimeout(p,o-u.time*1e3+1|0)},wa=1,m(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(A),wa=0,l=Sa},lagSmoothing:function(p,d){e=p||1/0,t=Math.min(d||33,e)},fps:function(p){s=1e3/(p||240),o=u.time*1e3+s},add:function(p,d,M){var y=d?function(_,S,T,b){p(_,S,T,b),u.remove(y)}:p;return u.remove(p),a[M?"unshift":"push"](y),po(),y},remove:function(p,d){~(d=a.indexOf(p))&&a.splice(d,1)&&f>=d&&f--},_listeners:a},u})(),po=function(){return!wa&&$n.wake()},ut={},G0=/^[\d.\-M][\d.\-,\s]/,W0=/["']/g,X0=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,A,l;s<o;s++)A=n[s],a=s!==o-1?A.lastIndexOf(","):A.length,l=A.substr(0,a),t[i]=isNaN(l)?l.replace(W0,"").trim():+l,i=A.substr(a+1).trim();return t},q0=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Y0=function(e){var t=(e+"").split("("),n=ut[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[X0(t[1])]:q0(e).split(",").map(Qd)):ut._CE&&G0.test(e)?ut._CE("",e):n},Z0=function(e){return function(t){return 1-e(1-t)}},_s=function(e,t){return e&&(Vt(e)?e:ut[e]||Y0(e))||t},Ms=function(e,t,n,i){n===void 0&&(n=function(A){return 1-t(1-A)}),i===void 0&&(i=function(A){return A<.5?t(A*2)/2:1-t((1-A)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Un(e,function(a){ut[a]=Ai[a]=s,ut[o=a.toLowerCase()]=n;for(var A in s)ut[o+(A==="easeIn"?".in":A==="easeOut"?".out":".inOut")]=ut[a+"."+A]=s[A]}),s},mp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},bu=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Eu*(Math.asin(1/i)||0),a=function(c){return c===1?1:i*Math.pow(2,-10*c)*_0((c-o)*s)+1},A=e==="out"?a:e==="in"?function(l){return 1-a(1-l)}:mp(a);return s=Eu/s,A.config=function(l,c){return r(e,l,c)},A},Su=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:mp(n);return i.config=function(s){return r(e,s)},i};Un("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Ms(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ut.Linear.easeNone=ut.none=ut.Linear.easeIn;Ms("Elastic",bu("in"),bu("out"),bu());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Ms("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ms("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ms("Circ",function(r){return-(qd(1-r*r)-1)});Ms("Sine",function(r){return r===1?1:-g0(r*p0)+1});Ms("Back",Su("in"),Su("out"),Su());ut.SteppedEase=ut.steps=Ai.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Tt;return function(a){return((i*Ra(0,o,a)|0)+s)*n}}};Ma.ease=ut["quad.out"];Un("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return zu+=r+","+r+"Params,"});var qu=function(e,t){this.id=m0++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Gu,this.set=t?t.getSetter:tl},Ta=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,fo(this,+t.duration,1,1),this.data=t.data,Bt&&(this._ctx=Bt,Bt.data.push(this)),wa||$n.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,fo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(po(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(el(this,n),!s._dp||s.parent||np(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&qi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Tt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),jd(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+kd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+kd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ho(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Tt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?qA(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Tt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Ra(-Math.abs(this._delay),a,s),i!==!1),QA(this),R0(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{po(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Tt,o;if(s)for(this._tTime-=Tt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Tt){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Ot(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&qi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Jn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?qA(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=S0);var i=mn;return mn=n,Wu(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),mn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,zd(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,zd(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Mi(this,n),Jn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Jn(i)),this._dur||(this._zTime=-Tt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Tt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Tt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Tt)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Vt(n)?n:ep,A=function(){var c=i.then;i.then=null,s&&s(),Vt(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=c),o(a),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?A():i._prom=A})},e.kill=function(){ga(this)},r})();li(Ta.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Tt,_prom:0,_ps:!1,_rts:1});var Sn=(function(r){Xd(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Jn(n.sortChildren),Ft&&qi(n.parent||Ft,ur(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&ip(ur(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return xa(0,arguments,this),this},t.from=function(i,s,o){return xa(1,arguments,this),this},t.fromTo=function(i,s,o,a){return xa(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,va(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new qt(i,s,Mi(this,o),1),this},t.call=function(i,s,o){return qi(this,qt.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,A,l,c){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=l,o.onCompleteParams=c,o.parent=this,new qt(i,o,Mi(this,A)),this},t.staggerFrom=function(i,s,o,a,A,l,c){return o.runBackwards=1,va(o).immediateRender=Jn(o.immediateRender),this.staggerTo(i,s,o,a,A,l,c)},t.staggerFromTo=function(i,s,o,a,A,l,c,u){return a.startAt=o,va(a).immediateRender=Jn(a.immediateRender),this.staggerTo(i,s,a,A,l,c,u)},t.render=function(i,s,o){var a=this._time,A=this._dirty?this.totalDuration():this._tDur,l=this._dur,c=i<=0?0:Ot(i),u=this._zTime<0!=i<0&&(this._initted||!l),h,f,m,g,p,d,M,y,_,S,T,b;if(this!==Ft&&c>A&&i>=0&&(c=A),c!==this._tTime||o||u){if(a!==this._time&&l&&(c+=this._time-a,i+=this._time-a),h=c,_=this._start,y=this._ts,d=!y,u&&(l||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=l+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(h=Ot(c%p),c===A?(g=this._repeat,h=l):(S=Ot(c/p),g=~~S,g&&g===S&&(h=l,g--),h>l&&(h=l)),S=ho(this._tTime,p),!a&&this._tTime&&S!==g&&this._tTime-S*p-this._dur<=0&&(S=g),T&&g&1&&(h=l-h,b=1),g!==S&&!this._lock){var R=T&&S&1,x=R===(T&&g&1);if(g<S&&(R=!R),a=R?0:c%l?l:c,this._lock=1,this.render(a||(b?0:Ot(g*p)),s,!l)._lock=0,this._tTime=c,!s&&this.parent&&ai(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,S=g),a&&a!==this._time||d!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,A=this._tDur,x&&(this._lock=2,a=R?l:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!d)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=L0(this,Ot(a),Ot(h)),M&&(c-=h-(h=M._start))),this._tTime=c,this._time=h,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&c&&l&&!s&&!S&&(ai(this,"onStart"),this._tTime!==c))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(m=f._next,(f._act||h>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,o),h!==this._time||!this._ts&&!d){M=0,m&&(c+=this._zTime=-Tt);break}}f=m}else{f=this._last;for(var v=i<0?i:h;f;){if(m=f._prev,(f._act||v<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(v-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(v-f._start)*f._ts,s,o||mn&&Wu(f)),h!==this._time||!this._ts&&!d){M=0,m&&(c+=this._zTime=v?-Tt:Tt);break}}f=m}}if(M&&!s&&(this.pause(),M.render(h>=a?0:-Tt)._zTime=h>=a?1:-1,this._ts))return this._start=_,QA(this),this.render(i,s,o);this._onUpdate&&!s&&ai(this,"onUpdate",!0),(c===A&&this._tTime>=this.totalDuration()||!c&&a)&&(_===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!l)&&(c===A&&this._ts>0||!c&&this._ts<0)&&Wr(this,1),!s&&!(i<0&&!a)&&(c||a||!A)&&(ai(this,c===A&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<A&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(fr(s)||(s=Mi(this,s,i)),!(i instanceof Ta)){if(wn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(rn(i))return this.addLabel(i,s);if(Vt(i))i=qt.delayedCall(0,i);else return this}return this!==i?qi(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-bi);for(var A=[],l=this._first;l;)l._start>=a&&(l instanceof qt?s&&A.push(l):(o&&A.push(l),i&&A.push.apply(A,l.getChildren(!0,s,o)))),l=l._next;return A},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return rn(i)?this.removeLabel(i):Vt(i)?this.killTweensOf(i):(i.parent===this&&jA(this,i),i===this._recent&&(this._recent=this._last),gs(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ot($n.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Mi(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=qt.delayedCall(0,s||Sa,o);return a.data="isPause",this._hasPause=1,qi(this,a,Mi(this,i))},t.removePause=function(i){var s=this._first;for(i=Mi(this,i);s;)s._start===i&&s.data==="isPause"&&Wr(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),A=a.length;A--;)zr!==a[A]&&a[A].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Si(i),A=this._first,l=fr(s),c;A;)A instanceof qt?w0(A._targets,a)&&(l?(!zr||A._initted&&A._ts)&&A.globalTime(0)<=s&&A.globalTime(A.totalDuration())>s:!s||A.isActive())&&o.push(A):(c=A.getTweensOf(a,s)).length&&o.push.apply(o,c),A=A._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Mi(o,i),A=s,l=A.startAt,c=A.onStart,u=A.onStartParams,h=A.immediateRender,f,m=qt.to(o,li({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale())||Tt,onStart:function(){if(o.pause(),!f){var p=s.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale());m._dur!==p&&fo(m,p,0,1).render(m._time,!0,!0),f=1}c&&c.apply(m,u||[])}},s));return h?m.render(0):m},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,li({startAt:{time:Mi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Vd(this,Mi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Vd(this,Mi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Tt)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,A=this.labels,l;for(i=Ot(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(l in A)A[l]>=o&&(A[l]+=i);return gs(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),gs(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,A=bi,l,c,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)l=a._prev,a._dirty&&a.totalDuration(),c=a._start,c>A&&o._sort&&a._ts&&!o._lock?(o._lock=1,qi(o,a,c-a._delay,1)._lock=0):A=c,c<0&&a._ts&&(s-=c,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Ot(c/o._ts),o._time-=c,o._tTime-=c),o.shiftChildren(-c,!1,-1/0),A=0),a._end>s&&a._ts&&(s=a._end),a=l;fo(o,o===Ft&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Ft._ts&&(jd(Ft,qA(i,Ft)),Jd=$n.frame),$n.frame>=Fd){Fd+=jn.autoSleep||120;var s=Ft._first;if((!s||!s._ts)&&jn.autoSleep&&$n._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||$n.sleep()}}},e})(Ta);li(Sn.prototype,{_lock:0,_hasPause:0,_forcing:0});var K0=function(e,t,n,i,s,o,a){var A=new On(this._pt,e,t,0,1,Ju,null,s),l=0,c=0,u,h,f,m,g,p,d,M;for(A.b=n,A.e=i,n+="",i+="",(d=~i.indexOf("random("))&&(i=mo(i)),o&&(M=[n,i],o(M,e,t),n=M[0],i=M[1]),h=n.match(xu)||[];u=xu.exec(i);)m=u[0],g=i.substring(l,u.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),m!==h[c++]&&(p=parseFloat(h[c-1])||0,A._pt={_next:A._pt,p:g||c===1?g:",",s:p,c:m.charAt(1)==="="?ys(p,m)-p:parseFloat(m)-p,m:f&&f<4?Math.round:0},l=xu.lastIndex);return A.c=l<i.length?i.substring(l,i.length):"",A.fp=a,(Fu.test(i)||d)&&(A.e=0),this._pt=A,A},Yu=function(e,t,n,i,s,o,a,A,l,c){Vt(i)&&(i=i(s||0,e,o));var u=e[t],h=n!=="get"?n:Vt(u)?l?e[t.indexOf("set")||!Vt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():u,f=Vt(u)?l?ev:_p:$u,m;if(rn(i)&&(~i.indexOf("random(")&&(i=mo(i)),i.charAt(1)==="="&&(m=ys(h,i)+(gn(h)||0),(m||m===0)&&(i=m))),!c||h!==i||Nu)return!isNaN(h*i)&&i!==""?(m=new On(this._pt,e,t,+h||0,i-(h||0),typeof u=="boolean"?nv:vp,0,f),l&&(m.fp=l),a&&m.modifier(a,this,e),this._pt=m):(!u&&!(t in e)&&JA(t,i),K0.call(this,e,t,h,i,f,A||jn.stringFilter,l))},$0=function(e,t,n,i,s){if(Vt(e)&&(e=ya(e,s,t,n,i)),!Yi(e)||e.style&&e.nodeType||wn(e)||Yd(e))return rn(e)?ya(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=ya(e[a],s,t,n,i);return o},Zu=function(e,t,n,i,s,o){var a,A,l,c;if(Kn[e]&&(a=new Kn[e]).init(s,a.rawVars?t[e]:$0(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=A=new On(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==co))for(l=n._ptLookup[n._targets.indexOf(s)],c=a._props.length;c--;)l[a._props[c]]=A;return a},zr,Nu,Ku=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,A=i.lazy,l=i.onUpdate,c=i.runBackwards,u=i.yoyoEase,h=i.keyframes,f=i.autoRevert,m=e._dur,g=e._startAt,p=e._targets,d=e.parent,M=d&&d.data==="nested"?d.vars.targets:p,y=e._overwrite==="auto"&&!Bu,_=e.timeline,S=i.easeReverse||u,T,b,R,x,v,C,P,D,B,F,N,k,O;if(_&&(!h||!s)&&(s="none"),e._ease=_s(s,Ma.ease),e._rEase=S&&(_s(S)||e._ease),e._from=!_&&!!i.runBackwards,e._from&&(e.ratio=1),!_||h&&!i.stagger){if(D=p[0]?Gr(p[0]).harness:0,k=D&&i[D.prop],T=XA(i,ku),g&&(g._zTime<0&&g.progress(1),t<0&&c&&a&&!f?g.render(-1,!0):g.revert(c&&m?kA:b0),g._lazy=0),o){if(Wr(e._startAt=qt.set(p,li({data:"isStart",overwrite:!1,parent:d,immediateRender:!0,lazy:!g&&Jn(A),startAt:null,delay:0,onUpdate:l&&function(){return ai(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(mn||!a&&!f)&&e._startAt.revert(kA),a&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(c&&m&&!g){if(t&&(a=!1),R=li({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Jn(A),immediateRender:a,stagger:0,parent:d},T),k&&(R[D.prop]=k),Wr(e._startAt=qt.set(p,R)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(mn?e._startAt.revert(kA):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Tt,Tt);else if(!t)return}for(e._pt=e._ptCache=0,A=m&&Jn(A)||A&&!m,b=0;b<p.length;b++){if(v=p[b],P=v._gsap||Vu(p)[b]._gsap,e._ptLookup[b]=F={},Cu[P.id]&&Vr.length&&WA(),N=M===p?b:M.indexOf(v),D&&(B=new D).init(v,k||T,e,N,M)!==!1&&(e._pt=x=new On(e._pt,v,B.name,0,1,B.render,B,0,B.priority),B._props.forEach(function(K){F[K]=x}),B.priority&&(C=1)),!D||k)for(R in T)Kn[R]&&(B=Zu(R,T,e,N,v,M))?B.priority&&(C=1):F[R]=x=Yu.call(e,v,R,"get",T[R],N,M,0,i.stringFilter);e._op&&e._op[b]&&e.kill(v,e._op[b]),y&&e._pt&&(zr=e,Ft.killTweensOf(v,F,e.globalTime(t)),O=!e.parent,zr=0),e._pt&&A&&(Cu[P.id]=1)}C&&Qu(e),e._onInit&&e._onInit(e)}e._onUpdate=l,e._initted=(!e._op||e._pt)&&!O,h&&t<=0&&_.render(bi,!0,!0)},J0=function(e,t,n,i,s,o,a,A){var l=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,u,h,f;if(!l)for(l=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(c=h[f][t],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return Nu=1,e.vars[t]="+=0",Ku(e,a),Nu=0,A?ba(t+" not eligible for reset. Try splitting into individual properties"):1;l.push(c)}for(f=l.length;f--;)u=l[f],c=u._pt||u,c.s=(i||i===0)&&!s?i:c.s+(i||0)+o*c.c,c.c=n-c.s,u.e&&(u.e=Gt(n)+gn(u.e)),u.b&&(u.b=c.s+gn(u.b))},j0=function(e,t){var n=e[0]?Gr(e[0]).harness:0,i=n&&n.aliases,s,o,a,A;if(!i)return t;s=uo({},t);for(o in i)if(o in s)for(A=i[o].split(","),a=A.length;a--;)s[A[a]]=s[o];return s},Q0=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(wn(t))a=n[e]||(n[e]=[]),t.forEach(function(A,l){return a.push({t:l/(t.length-1)*100,v:A,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},ya=function(e,t,n,i,s){return Vt(e)?e.call(t,n,i,s):rn(e)&&~e.indexOf("random(")?mo(e):e},ZA=zu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",gp={};Un(ZA+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return gp[r]=1});ZA=ZA.split(",");var qt=(function(r){Xd(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:va(i))||this;var A=a.vars,l=A.duration,c=A.delay,u=A.immediateRender,h=A.stagger,f=A.overwrite,m=A.keyframes,g=A.defaults,p=A.scrollTrigger,d=i.parent||Ft,M=(wn(n)||Yd(n)?fr(n[0]):"length"in i)?[n]:Si(n),y,_,S,T,b,R,x,v;if(a._targets=M.length?Vu(M):ba("GSAP target "+n+" not found. https://gsap.com",!jn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,m||h||HA(l)||HA(c)){i=a.vars;var C=i.easeReverse||i.yoyoEase;if(y=a.timeline=new Sn({data:"nested",defaults:g||{},targets:d&&d.data==="nested"?d.vars.targets:M}),y.kill(),y.parent=y._dp=ur(a),y._start=0,h||HA(l)||HA(c)){if(T=M.length,x=h&&ap(h),Yi(h))for(b in h)~ZA.indexOf(b)&&(v||(v={}),v[b]=h[b]);for(_=0;_<T;_++)S=XA(i,gp),S.stagger=0,C&&(S.easeReverse=C),v&&uo(S,v),R=M[_],S.duration=+ya(l,ur(a),_,R,M),S.delay=(+ya(c,ur(a),_,R,M)||0)-a._delay,!h&&T===1&&S.delay&&(a._delay=c=S.delay,a._start+=c,S.delay=0),y.to(R,S,x?x(_,R,M):0),y._ease=ut.none;y.duration()?l=c=0:a.timeline=0}else if(m){va(li(y.vars.defaults,{ease:"none"})),y._ease=_s(m.ease||i.ease||"none");var P=0,D,B,F;if(wn(m))m.forEach(function(N){return y.to(M,N,">")}),y.duration();else{S={};for(b in m)b==="ease"||b==="easeEach"||Q0(b,m[b],S,m.easeEach);for(b in S)for(D=S[b].sort(function(N,k){return N.t-k.t}),P=0,_=0;_<D.length;_++)B=D[_],F={ease:B.e,duration:(B.t-(_?D[_-1].t:0))/100*l},F[b]=B.v,y.to(M,F,P),P+=F.duration;y.duration()<l&&y.to({},{duration:l-y.duration()})}}l||a.duration(l=y.duration())}else a.timeline=0;return f===!0&&!Bu&&(zr=ur(a),Ft.killTweensOf(M),zr=0),qi(d,ur(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!l&&!m&&a._start===Ot(d._time)&&Jn(u)&&C0(ur(a))&&d.data!=="nested")&&(a._tTime=-Tt,a.render(Math.max(0,-c)||0)),p&&ip(ur(a),p),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,A=this._tDur,l=this._dur,c=i<0,u=i>A-Tt&&!c?A:i<Tt?0:i,h,f,m,g,p,d,M,y;if(!l)I0(this,i,s,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(h=u,y=this.timeline,this._repeat){if(g=l+this._rDelay,this._repeat<-1&&c)return this.totalTime(g*100+i,s,o);if(h=Ot(u%g),u===A?(m=this._repeat,h=l):(p=Ot(u/g),m=~~p,m&&m===p?(h=l,m--):h>l&&(h=l)),d=this._yoyo&&m&1,d&&(h=l-h),p=ho(this._tTime,g),h===a&&!o&&this._initted&&m===p)return this._tTime=u,this;m!==p&&this.vars.repeatRefresh&&!d&&!this._lock&&h!==g&&this._initted&&(this._lock=o=1,this.render(Ot(g*m),!0).invalidate()._lock=0)}if(!this._initted){if(rp(this,c?i:h,o,s,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(l!==this._dur)return this.render(i,s,o)}if(this._rEase){var _=h<a;if(_!==this._inv){var S=_?a:l-a;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=S?(_?-1:1)/S:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(h/l);if(this._from&&(this.ratio=M=1-M),this._tTime=u,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!s&&!p&&(ai(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;y&&y.render(i<0?i:y._dur*y._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(c&&Pu(this,i,s,o),ai(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&ai(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(c&&!this._onUpdate&&Pu(this,i,!0,!0),(i||!l)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Wr(this,1),!s&&!(c&&!a)&&(u||a||d)&&(ai(this,u===A?"onComplete":"onReverseComplete",!0),this._prom&&!(u<A&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,A){wa||$n.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||Ku(this,l),c=this._ease(l/this._dur),J0(this,i,s,o,a,c,l,A)?this.resetTo(i,s,o,a,1):(el(this,0),this.parent||tp(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ga(this):this.scrollTrigger&&this.scrollTrigger.kill(!!mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,zr&&zr.vars.overwrite!==!0)._first||ga(this),this.parent&&o!==this.timeline.totalDuration()&&fo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,A=i?Si(i):a,l=this._ptLookup,c=this._pt,u,h,f,m,g,p,d;if((!s||s==="all")&&E0(a,A))return s==="all"&&(this._pt=0),ga(this);for(u=this._op=this._op||[],s!=="all"&&(rn(s)&&(g={},Un(s,function(M){return g[M]=1}),s=g),s=j0(a,s)),d=a.length;d--;)if(~A.indexOf(a[d])){h=l[d],s==="all"?(u[d]=s,m=h,f={}):(f=u[d]=u[d]||{},m=s);for(g in m)p=h&&h[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&jA(this,p,"_pt"),delete h[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&c&&ga(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return xa(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return xa(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Ft.killTweensOf(i,s,o)},e})(Ta);li(qt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Un("staggerTo,staggerFrom,staggerFromTo",function(r){qt[r]=function(){var e=new Sn,t=Iu.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var $u=function(e,t,n){return e[t]=n},_p=function(e,t,n){return e[t](n)},ev=function(e,t,n,i){return e[t](i.fp,n)},tv=function(e,t,n){return e.setAttribute(t,n)},tl=function(e,t){return Vt(e[t])?_p:$A(e[t])&&e.setAttribute?tv:$u},vp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},nv=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Ju=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},ju=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},iv=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},rv=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?jA(this,t,"_pt"):t.dep||(n=1),t=i;return!n},sv=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Qu=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},On=(function(){function r(t,n,i,s,o,a,A,l,c){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||vp,this.d=A||this,this.set=l||$u,this.pr=c||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=sv,this.m=n,this.mt=s,this.tween=i},r})();Un(zu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return ku[r]=1});Ai.TweenMax=Ai.TweenLite=qt;Ai.TimelineLite=Ai.TimelineMax=Sn;Ft=new Sn({sortChildren:!1,defaults:Ma,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});jn.stringFilter=Xu;var vs=[],VA={},ov=[],Wd=0,av=0,wu=function(e){return(VA[e]||ov).map(function(t){return t()})},Ea=function(){var e=Date.now(),t=[];e-Wd>2&&(wu("matchMediaInit"),vs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,A,l;for(a in i)o=Xi.matchMedia(i[a]).matches,o&&(A=1),o!==s[a]&&(s[a]=o,l=1);l&&(n.revert(),A&&t.push(n))}),wu("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Wd=e,wu("matchMedia"))},xp=(function(){function r(t,n){this.selector=n&&Lu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=av++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Vt(n)&&(s=i,i=n,n=Vt);var o=this,a=function(){var l=Bt,c=o.selector,u;return l&&l!==o&&l.data.push(o),s&&(o.selector=Lu(s)),Bt=o,u=i.apply(o,arguments),Vt(u)&&o._r.push(u),Bt=l,o.selector=c,o.isReverted=!1,u};return o.last=a,n===Vt?a(o,function(A){return o.add(null,A)}):n?o[n]=a:a},e.ignore=function(n){var i=Bt;Bt=null,n(this),Bt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof qt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),A=s.data.length,l;A--;)l=s.data[A],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(c){return a.splice(a.indexOf(c),1)}));for(a.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,u){return u.g-c.g||-1/0}).forEach(function(c){return c.t.revert(n)}),A=s.data.length;A--;)l=s.data[A],l instanceof Sn?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof qt)&&l.revert&&l.revert(n);s._r.forEach(function(c){return c(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=vs.length;o--;)vs[o].id===this.id&&vs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ea):a.removeEventListener("change",Ea)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),Av=(function(){function r(t){this.contexts=[],this.scope=t,Bt&&Bt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Yi(n)||(n={matches:n});var o=new xp(0,s||this.scope),a=o.conditions={},A,l,c;Bt&&!o.selector&&(o.selector=Bt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(l in n)l==="all"?c=1:(A=Xi.matchMedia(n[l]),A&&(vs.indexOf(o)<0&&vs.push(o),(a[l]=A.matches)&&(c=1),A.addListener?A.addListener(Ea):A.addEventListener("change",Ea),(o._mqs||(o._mqs=[])).push(A)));return c&&i(o,function(u){return o.add(null,u)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),KA={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return fp(i)})},timeline:function(e){return new Sn(e)},getTweensOf:function(e,t){return Ft.getTweensOf(e,t)},getProperty:function(e,t,n,i){rn(e)&&(e=Si(e)[0]);var s=Gr(e||{}).get,o=n?ep:Qd;return n==="native"&&(n=""),e&&(t?o((Kn[t]&&Kn[t].get||s)(e,t,n,i)):function(a,A,l){return o((Kn[a]&&Kn[a].get||s)(e,a,A,l))})},quickSetter:function(e,t,n){if(e=Si(e),e.length>1){var i=e.map(function(c){return Tn.quickSetter(c,t,n)}),s=i.length;return function(c){for(var u=s;u--;)i[u](c)}}e=e[0]||{};var o=Kn[t],a=Gr(e),A=a.harness&&(a.harness.aliases||{})[t]||t,l=o?function(c){var u=new o;co._pt=0,u.init(e,n?c+n:c,co,0,[e]),u.render(1,u),co._pt&&ju(1,co)}:a.set(e,A);return o?l:function(c){return l(e,A,n?c+n:c,a,1)}},quickTo:function(e,t,n){var i,s=Tn.to(e,li((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(A,l,c){return s.resetTo(t,A,l,c)};return o.tween=s,o},isTweening:function(e){return Ft.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=_s(e.ease,Ma.ease)),Hd(Ma,e||{})},config:function(e){return Hd(jn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Kn[a]&&!Ai[a]&&ba(t+" effect requires "+a+" plugin.")}),yu[t]=function(a,A,l){return n(Si(a),li(A||{},s),l)},o&&(Sn.prototype[t]=function(a,A,l){return this.add(yu[t](a,Yi(A)?A:(l=A)&&{},this),l)})},registerEase:function(e,t){ut[e]=_s(t)},parseEase:function(e,t){return arguments.length?_s(e,t):ut},getById:function(e){return Ft.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Sn(e),i,s;for(n.smoothChildTiming=Jn(e.smoothChildTiming),Ft.remove(n),n._dp=0,n._time=n._tTime=Ft._time,i=Ft._first;i;)s=i._next,(t||!(!i._dur&&i instanceof qt&&i.vars.onComplete===i._targets[0]))&&qi(n,i,i._start-i._delay),i=s;return qi(Ft,n,0),n},context:function(e,t){return e?new xp(e,t):Bt},matchMedia:function(e){return new Av(e)},matchMediaRefresh:function(){return vs.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Ea()},addEventListener:function(e,t){var n=VA[e]||(VA[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=VA[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:H0,wrapYoyo:k0,distribute:ap,random:lp,snap:Ap,normalize:F0,getUnit:gn,clamp:N0,splitColor:dp,toArray:Si,selector:Lu,mapRange:up,pipe:U0,unitize:O0,interpolate:z0,shuffle:op},install:Kd,effects:yu,ticker:$n,updateRoot:Sn.updateRoot,plugins:Kn,globalTimeline:Ft,core:{PropTween:On,globals:$d,Tween:qt,Timeline:Sn,Animation:Ta,getCache:Gr,_removeLinkedListItem:jA,reverting:function(){return mn},context:function(e){return e&&Bt&&(Bt.data.push(e),e._ctx=Bt),Bt},suppressOverwrites:function(e){return Bu=e}}};Un("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return KA[r]=qt[r]});$n.add(Sn.updateRoot);co=KA.to({},{duration:0});var lv=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},cv=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=lv(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},Tu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var A,l;if(rn(s)&&(A={},Un(s,function(c){return A[c]=1}),s=A),t){A={};for(l in s)A[l]=t(s[l]);s=A}cv(a,s)}}}},Tn=KA.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,A;this.tween=n;for(o in t)A=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(A||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=A,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)mn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Tu("roundProps",Du),Tu("modifiers"),Tu("snap",Ap))||KA;qt.version=Sn.version=Tn.version="3.15.1";Zd=1;Uu()&&po();var uv=ut.Power0,hv=ut.Power1,fv=ut.Power2,dv=ut.Power3,pv=ut.Power4,mv=ut.Linear,gv=ut.Quad,_v=ut.Cubic,vv=ut.Quart,xv=ut.Quint,yv=ut.Strong,Mv=ut.Elastic,bv=ut.Back,Sv=ut.SteppedEase,wv=ut.Bounce,Tv=ut.Sine,Ev=ut.Expo,Rv=ut.Circ;var yp,qr,_o,sh,Ts,Cv,Mp,oh,Pv=function(){return typeof window<"u"},pr={},ws=180/Math.PI,vo=Math.PI/180,go=Math.atan2,bp=1e8,ah=/([A-Z])/g,Iv=/(left|right|width|margin|padding|x)/i,Lv=/[\s,\(]\S/,Zi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},th=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Dv=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Nv=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Bv=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Uv=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Ip=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Lp=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Ov=function(e,t,n){return e.style[t]=n},Fv=function(e,t,n){return e.style.setProperty(t,n)},Hv=function(e,t,n){return e._gsap[t]=n},kv=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},zv=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},Vv=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Ht="transform",Qn=Ht+"Origin",Gv=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in pr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Zi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=dr(i,a)}):this.tfm[e]=o.x?o[e]:dr(i,e),e===Qn&&(this.tfm.zOrigin=o.zOrigin);else return Zi.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Ht)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Qn,t,"")),e=Ht}(s||t)&&this.props.push(e,t,s[e])},Dp=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Wv=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(ah,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=oh(),(!s||!s.isStart)&&!n[Ht]&&(Dp(n),i.zOrigin&&n[Qn]&&(n[Qn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Np=function(e,t){var n={target:e,props:[],revert:Wv,save:Gv};return e._gsap||Tn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Bp,nh=function(e,t){var n=qr.createElementNS?qr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):qr.createElement(e);return n&&n.style?n:qr.createElement(e)},ci=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(ah,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,xo(t)||t,1)||""},Sp="O,Moz,ms,Ms,Webkit".split(","),xo=function(e,t,n){var i=t||Ts,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Sp[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Sp[o]:"")+e},ih=function(){Pv()&&window.document&&(yp=window,qr=yp.document,_o=qr.documentElement,Ts=nh("div")||{style:{}},Cv=nh("div"),Ht=xo(Ht),Qn=Ht+"Origin",Ts.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Bp=!!xo("perspective"),oh=Tn.core.reverting,sh=1)},wp=function(e){var t=e.ownerSVGElement,n=nh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),_o.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),_o.removeChild(n),s},Tp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Up=function(e){var t,n;try{t=e.getBBox()}catch{t=wp(e),n=1}return t&&(t.width||t.height)||n||(t=wp(e)),t&&!t.width&&!t.x&&!t.y?{x:+Tp(e,["x","cx","x1"])||0,y:+Tp(e,["y","cy","y1"])||0,width:0,height:0}:t},Op=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Up(e))},Zr=function(e,t){if(t){var n=e.style,i;t in pr&&t!==Qn&&(t=Ht),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(ah,"-$1").toLowerCase())):n.removeAttribute(t)}},Yr=function(e,t,n,i,s,o){var a=new On(e._pt,t,n,0,1,o?Lp:Ip);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},Ep={deg:1,rad:1,turn:1},Xv={grid:1,flex:1},Kr=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Ts.style,A=Iv.test(t),l=e.tagName.toLowerCase()==="svg",c=(l?"client":"offset")+(A?"Width":"Height"),u=100,h=i==="px",f=i==="%",m,g,p,d;if(i===o||!s||Ep[i]||Ep[o])return s;if(o!=="px"&&!h&&(s=r(e,t,n,"px")),d=e.getCTM&&Op(e),(f||o==="%")&&(pr[t]||~t.indexOf("adius")))return m=d?e.getBBox()[A?"width":"height"]:e[c],Gt(f?s/m*u:s/100*m);if(a[A?"width":"height"]=u+(h?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!l?e:e.parentNode,d&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===qr||!g.appendChild)&&(g=qr.body),p=g._gsap,p&&f&&p.width&&A&&p.time===$n.time&&!p.uncache)return Gt(s/p.width*u);if(f&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=u+i,m=e[c],M?e.style[t]=M:Zr(e,t)}else(f||o==="%")&&!Xv[ci(g,"display")]&&(a.position=ci(e,"position")),g===e&&(a.position="static"),g.appendChild(Ts),m=Ts[c],g.removeChild(Ts),a.position="absolute";return A&&f&&(p=Gr(g),p.time=$n.time,p.width=g[c]),Gt(h?m*s/u:m&&s?u/m*s:0)},dr=function(e,t,n,i){var s;return sh||ih(),t in Zi&&t!=="transform"&&(t=Zi[t],~t.indexOf(",")&&(t=t.split(",")[0])),pr[t]&&t!=="transform"?(s=Ia(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:il(ci(e,Qn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=nl[t]&&nl[t](e,t,n)||ci(e,t)||Gu(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Kr(e,t,s,n)+n:s},qv=function(e,t,n,i){if(!n||n==="none"){var s=xo(t,e,1),o=s&&ci(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=ci(e,"borderTopColor"))}var a=new On(this._pt,e.style,t,0,1,Ju),A=0,l=0,c,u,h,f,m,g,p,d,M,y,_,S;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ci(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=ci(e,t)||i,g?e.style[t]=g:Zr(e,t)),c=[n,i],Xu(c),n=c[0],i=c[1],h=n.match(xs)||[],S=i.match(xs)||[],S.length){for(;u=xs.exec(i);)p=u[0],M=i.substring(A,u.index),m?m=(m+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(m=1),p!==(g=h[l++]||"")&&(f=parseFloat(g)||0,_=g.substr((f+"").length),p.charAt(1)==="="&&(p=ys(f,p)+_),d=parseFloat(p),y=p.substr((d+"").length),A=xs.lastIndex-y.length,y||(y=y||jn.units[t]||_,A===i.length&&(i+=y,a.e+=y)),_!==y&&(f=Kr(e,t,g,y)||0),a._pt={_next:a._pt,p:M||l===1?M:",",s:f,c:d-f,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=A<i.length?i.substring(A,i.length):""}else a.r=t==="display"&&i==="none"?Lp:Ip;return Fu.test(i)&&(a.e=0),this._pt=a,a},Rp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Yv=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Rp[n]||n,t[1]=Rp[i]||i,t.join(" ")},Zv=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,A,l;if(s==="all"||s===!0)i.cssText="",A=1;else for(s=s.split(","),l=s.length;--l>-1;)a=s[l],pr[a]&&(A=1,a=a==="transformOrigin"?Qn:Ht),Zr(n,a);A&&(Zr(n,Ht),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ia(n,1),o.uncache=1,Dp(i)))}},nl={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new On(e._pt,t,n,0,0,Zv);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},Pa=[1,0,0,1,0,0],Fp={},Hp=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Cp=function(e){var t=ci(e,Ht);return Hp(t)?Pa:t.substr(7).match(Ou).map(Gt)},Ah=function(e,t){var n=e._gsap||Gr(e),i=e.style,s=Cp(e),o,a,A,l;return n.svg&&e.getAttribute("transform")?(A=e.transform.baseVal.consolidate().matrix,s=[A.a,A.b,A.c,A.d,A.e,A.f],s.join(",")==="1,0,0,1,0,0"?Pa:s):(s===Pa&&!e.offsetParent&&e!==_o&&!n.svg&&(A=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(l=1,a=e.nextElementSibling,_o.appendChild(e)),s=Cp(e),A?i.display=A:Zr(e,"display"),l&&(a?o.insertBefore(e,a):o?o.appendChild(e):_o.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},rh=function(e,t,n,i,s,o){var a=e._gsap,A=s||Ah(e,!0),l=a.xOrigin||0,c=a.yOrigin||0,u=a.xOffset||0,h=a.yOffset||0,f=A[0],m=A[1],g=A[2],p=A[3],d=A[4],M=A[5],y=t.split(" "),_=parseFloat(y[0])||0,S=parseFloat(y[1])||0,T,b,R,x;n?A!==Pa&&(b=f*p-m*g)&&(R=_*(p/b)+S*(-g/b)+(g*M-p*d)/b,x=_*(-m/b)+S*(f/b)-(f*M-m*d)/b,_=R,S=x):(T=Up(e),_=T.x+(~y[0].indexOf("%")?_/100*T.width:_),S=T.y+(~(y[1]||y[0]).indexOf("%")?S/100*T.height:S)),i||i!==!1&&a.smooth?(d=_-l,M=S-c,a.xOffset=u+(d*f+M*g)-d,a.yOffset=h+(d*m+M*p)-M):a.xOffset=a.yOffset=0,a.xOrigin=_,a.yOrigin=S,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Qn]="0px 0px",o&&(Yr(o,a,"xOrigin",l,_),Yr(o,a,"yOrigin",c,S),Yr(o,a,"xOffset",u,a.xOffset),Yr(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",_+" "+S)},Ia=function(e,t){var n=e._gsap||new qu(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",A=getComputedStyle(e),l=ci(e,Qn)||"0",c,u,h,f,m,g,p,d,M,y,_,S,T,b,R,x,v,C,P,D,B,F,N,k,O,K,L,j,ae,pe,V,Z;return c=u=h=g=p=d=M=y=_=0,f=m=1,n.svg=!!(e.getCTM&&Op(e)),A.translate&&((A.translate!=="none"||A.scale!=="none"||A.rotate!=="none")&&(i[Ht]=(A.translate!=="none"?"translate3d("+(A.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(A.rotate!=="none"?"rotate("+A.rotate+") ":"")+(A.scale!=="none"?"scale("+A.scale.split(" ").join(",")+") ":"")+(A[Ht]!=="none"?A[Ht]:"")),i.scale=i.rotate=i.translate="none"),b=Ah(e,n.svg),n.svg&&(n.uncache?(O=e.getBBox(),l=n.xOrigin-O.x+"px "+(n.yOrigin-O.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),rh(e,k||l,!!k||n.originIsAbsolute,n.smooth!==!1,b)),S=n.xOrigin||0,T=n.yOrigin||0,b!==Pa&&(C=b[0],P=b[1],D=b[2],B=b[3],c=F=b[4],u=N=b[5],b.length===6?(f=Math.sqrt(C*C+P*P),m=Math.sqrt(B*B+D*D),g=C||P?go(P,C)*ws:0,M=D||B?go(D,B)*ws+g:0,M&&(m*=Math.abs(Math.cos(M*vo))),n.svg&&(c-=S-(S*C+T*D),u-=T-(S*P+T*B))):(Z=b[6],pe=b[7],L=b[8],j=b[9],ae=b[10],V=b[11],c=b[12],u=b[13],h=b[14],R=go(Z,ae),p=R*ws,R&&(x=Math.cos(-R),v=Math.sin(-R),k=F*x+L*v,O=N*x+j*v,K=Z*x+ae*v,L=F*-v+L*x,j=N*-v+j*x,ae=Z*-v+ae*x,V=pe*-v+V*x,F=k,N=O,Z=K),R=go(-D,ae),d=R*ws,R&&(x=Math.cos(-R),v=Math.sin(-R),k=C*x-L*v,O=P*x-j*v,K=D*x-ae*v,V=B*v+V*x,C=k,P=O,D=K),R=go(P,C),g=R*ws,R&&(x=Math.cos(R),v=Math.sin(R),k=C*x+P*v,O=F*x+N*v,P=P*x-C*v,N=N*x-F*v,C=k,F=O),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,d=180-d),f=Gt(Math.sqrt(C*C+P*P+D*D)),m=Gt(Math.sqrt(N*N+Z*Z)),R=go(F,N),M=Math.abs(R)>2e-4?R*ws:0,_=V?1/(V<0?-V:V):0),n.svg&&(k=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Hp(ci(e,Ht)),k&&e.setAttribute("transform",k))),Math.abs(M)>90&&Math.abs(M)<270&&(s?(f*=-1,M+=g<=0?180:-180,g+=g<=0?180:-180):(m*=-1,M+=M<=0?180:-180)),t=t||n.uncache,n.x=c-((n.xPercent=c&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Gt(f),n.scaleY=Gt(m),n.rotation=Gt(g)+a,n.rotationX=Gt(p)+a,n.rotationY=Gt(d)+a,n.skewX=M+a,n.skewY=y+a,n.transformPerspective=_+o,(n.zOrigin=parseFloat(l.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Qn]=il(l)),n.xOffset=n.yOffset=0,n.force3D=jn.force3D,n.renderTransform=n.svg?$v:Bp?kp:Kv,n.uncache=0,n},il=function(e){return(e=e.split(" "))[0]+" "+e[1]},eh=function(e,t,n){var i=gn(t);return Gt(parseFloat(t)+parseFloat(Kr(e,"x",n+"px",i)))+i},Kv=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,kp(e,t)},bs="0deg",Ca="0px",Ss=") ",kp=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,A=n.z,l=n.rotation,c=n.rotationY,u=n.rotationX,h=n.skewX,f=n.skewY,m=n.scaleX,g=n.scaleY,p=n.transformPerspective,d=n.force3D,M=n.target,y=n.zOrigin,_="",S=d==="auto"&&e&&e!==1||d===!0;if(y&&(u!==bs||c!==bs)){var T=parseFloat(c)*vo,b=Math.sin(T),R=Math.cos(T),x;T=parseFloat(u)*vo,x=Math.cos(T),o=eh(M,o,b*x*-y),a=eh(M,a,-Math.sin(T)*-y),A=eh(M,A,R*x*-y+y)}p!==Ca&&(_+="perspective("+p+Ss),(i||s)&&(_+="translate("+i+"%, "+s+"%) "),(S||o!==Ca||a!==Ca||A!==Ca)&&(_+=A!==Ca||S?"translate3d("+o+", "+a+", "+A+") ":"translate("+o+", "+a+Ss),l!==bs&&(_+="rotate("+l+Ss),c!==bs&&(_+="rotateY("+c+Ss),u!==bs&&(_+="rotateX("+u+Ss),(h!==bs||f!==bs)&&(_+="skew("+h+", "+f+Ss),(m!==1||g!==1)&&(_+="scale("+m+", "+g+Ss),M.style[Ht]=_||"translate(0, 0)"},$v=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,A=n.rotation,l=n.skewX,c=n.skewY,u=n.scaleX,h=n.scaleY,f=n.target,m=n.xOrigin,g=n.yOrigin,p=n.xOffset,d=n.yOffset,M=n.forceCSS,y=parseFloat(o),_=parseFloat(a),S,T,b,R,x;A=parseFloat(A),l=parseFloat(l),c=parseFloat(c),c&&(c=parseFloat(c),l+=c,A+=c),A||l?(A*=vo,l*=vo,S=Math.cos(A)*u,T=Math.sin(A)*u,b=Math.sin(A-l)*-h,R=Math.cos(A-l)*h,l&&(c*=vo,x=Math.tan(l-c),x=Math.sqrt(1+x*x),b*=x,R*=x,c&&(x=Math.tan(c),x=Math.sqrt(1+x*x),S*=x,T*=x)),S=Gt(S),T=Gt(T),b=Gt(b),R=Gt(R)):(S=u,R=h,T=b=0),(y&&!~(o+"").indexOf("px")||_&&!~(a+"").indexOf("px"))&&(y=Kr(f,"x",o,"px"),_=Kr(f,"y",a,"px")),(m||g||p||d)&&(y=Gt(y+m-(m*S+g*b)+p),_=Gt(_+g-(m*T+g*R)+d)),(i||s)&&(x=f.getBBox(),y=Gt(y+i/100*x.width),_=Gt(_+s/100*x.height)),x="matrix("+S+","+T+","+b+","+R+","+y+","+_+")",f.setAttribute("transform",x),M&&(f.style[Ht]=x)},Jv=function(e,t,n,i,s){var o=360,a=rn(s),A=parseFloat(s)*(a&&~s.indexOf("rad")?ws:1),l=A-i,c=i+l+"deg",u,h;return a&&(u=s.split("_")[1],u==="short"&&(l%=o,l!==l%(o/2)&&(l+=l<0?o:-o)),u==="cw"&&l<0?l=(l+o*bp)%o-~~(l/o)*o:u==="ccw"&&l>0&&(l=(l-o*bp)%o-~~(l/o)*o)),e._pt=h=new On(e._pt,t,n,i,l,Dv),h.e=c,h.u="deg",e._props.push(n),h},Pp=function(e,t){for(var n in t)e[n]=t[n];return e},jv=function(e,t,n){var i=Pp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,A,l,c,u,h,f,m;i.svg?(l=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ht]=t,a=Ia(n,1),Zr(n,Ht),n.setAttribute("transform",l)):(l=getComputedStyle(n)[Ht],o[Ht]=t,a=Ia(n,1),o[Ht]=l);for(A in pr)l=i[A],c=a[A],l!==c&&s.indexOf(A)<0&&(f=gn(l),m=gn(c),u=f!==m?Kr(n,A,l,m):parseFloat(l),h=parseFloat(c),e._pt=new On(e._pt,a,A,u,h-u,th),e._pt.u=m||0,e._props.push(A));Pp(a,i)};Un("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});nl[e>1?"border"+r:r]=function(a,A,l,c,u){var h,f;if(arguments.length<4)return h=o.map(function(m){return dr(a,m,l)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(c+"").split(" "),f={},o.forEach(function(m,g){return f[m]=h[g]=h[g]||h[(g-1)/2|0]}),a.init(A,f,u)}});var lh={name:"css",register:ih,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,A=n.vars.startAt,l,c,u,h,f,m,g,p,d,M,y,_,S,T,b,R,x;sh||ih(),this.styles=this.styles||Np(e),R=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(c=t[g],!(Kn[g]&&Zu(g,t,n,i,e,s)))){if(f=typeof c,m=nl[g],f==="function"&&(c=c.call(n,i,e,s),f=typeof c),f==="string"&&~c.indexOf("random(")&&(c=mo(c)),m)m(this,e,g,c,n)&&(b=1);else if(g.substr(0,2)==="--")l=(getComputedStyle(e).getPropertyValue(g)+"").trim(),c+="",hr.lastIndex=0,hr.test(l)||(p=gn(l),d=gn(c),d?p!==d&&(l=Kr(e,g,l,d)+d):p&&(c+=p)),this.add(a,"setProperty",l,c,i,s,0,0,g),o.push(g),R.push(g,0,a[g]);else if(f!=="undefined"){if(A&&g in A?(l=typeof A[g]=="function"?A[g].call(n,i,e,s):A[g],rn(l)&&~l.indexOf("random(")&&(l=mo(l)),gn(l+"")||l==="auto"||(l+=jn.units[g]||gn(dr(e,g))||""),(l+"").charAt(1)==="="&&(l=dr(e,g))):l=dr(e,g),h=parseFloat(l),M=f==="string"&&c.charAt(1)==="="&&c.substr(0,2),M&&(c=c.substr(2)),u=parseFloat(c),g in Zi&&(g==="autoAlpha"&&(h===1&&dr(e,"visibility")==="hidden"&&u&&(h=0),R.push("visibility",0,a.visibility),Yr(this,a,"visibility",h?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=Zi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in pr,y){if(this.styles.save(g),x=c,f==="string"&&c.substring(0,6)==="var(--"){if(c=ci(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var v=e.style.perspective;e.style.perspective=c,c=ci(e,"perspective"),v?e.style.perspective=v:Zr(e,"perspective")}u=parseFloat(c)}if(_||(S=e._gsap,S.renderTransform&&!t.parseTransform||Ia(e,t.parseTransform),T=t.smoothOrigin!==!1&&S.smooth,_=this._pt=new On(this._pt,a,Ht,0,1,S.renderTransform,S,0,-1),_.dep=1),g==="scale")this._pt=new On(this._pt,S,"scaleY",S.scaleY,(M?ys(S.scaleY,M+u):u)-S.scaleY||0,th),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){R.push(Qn,0,a[Qn]),c=Yv(c),S.svg?rh(e,c,0,T,0,this):(d=parseFloat(c.split(" ")[2])||0,d!==S.zOrigin&&Yr(this,S,"zOrigin",S.zOrigin,d),Yr(this,a,g,il(l),il(c)));continue}else if(g==="svgOrigin"){rh(e,c,1,T,0,this);continue}else if(g in Fp){Jv(this,S,g,h,M?ys(h,M+c):c);continue}else if(g==="smoothOrigin"){Yr(this,S,"smooth",S.smooth,c);continue}else if(g==="force3D"){S[g]=c;continue}else if(g==="transform"){jv(this,c,e);continue}}else g in a||(g=xo(g)||g);if(y||(u||u===0)&&(h||h===0)&&!Lv.test(c)&&g in a)p=(l+"").substr((h+"").length),u||(u=0),d=gn(c)||(g in jn.units?jn.units[g]:p),p!==d&&(h=Kr(e,g,l,d)),this._pt=new On(this._pt,y?S:a,g,h,(M?ys(h,M+u):u)-h,!y&&(d==="px"||g==="zIndex")&&t.autoRound!==!1?Uv:th),this._pt.u=d||0,y&&x!==c?(this._pt.b=l,this._pt.e=x,this._pt.r=Bv):p!==d&&d!=="%"&&(this._pt.b=l,this._pt.r=Nv);else if(g in a)qv.call(this,e,g,l,M?M+c:c);else if(g in e)this.add(e,g,l||e[g],M?M+c:c,i,s);else if(g!=="parseTransform"){JA(g,c);continue}y||(g in a?R.push(g,0,a[g]):typeof e[g]=="function"?R.push(g,2,e[g]()):R.push(g,1,l||e[g])),o.push(g)}}b&&Qu(this)},render:function(e,t){if(t.tween._time||!oh())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:dr,aliases:Zi,getSetter:function(e,t,n){var i=Zi[t];return i&&i.indexOf(",")<0&&(t=i),t in pr&&t!==Qn&&(e._gsap.x||dr(e,"x"))?n&&Mp===n?t==="scale"?kv:Hv:(Mp=n||{})&&(t==="scale"?zv:Vv):e.style&&!$A(e.style[t])?Ov:~t.indexOf("-")?Fv:tl(e,t)},core:{_removeProperty:Zr,_getMatrix:Ah}};Tn.utils.checkPrefix=xo;Tn.core.getStyleSaver=Np;(function(r,e,t,n){var i=Un(r+","+e+","+t,function(s){pr[s]=1});Un(e,function(s){jn.units[s]="deg",Fp[s]=1}),Zi[i[13]]=r+","+e,Un(n,function(s){var o=s.split(":");Zi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Un("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){jn.units[r]="px"});Tn.registerPlugin(lh);var Ce=Tn.registerPlugin(lh)||Tn,CT=Ce.core.Tween;async function zp(r,e,t){if(!r)throw new Error("The inquiry form is not configured.");let n=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:r,subject:"New Project Inquiry | Evloid",from_name:"Evloid",...e,replyto:e.email,botcheck:t})}),i=await n.json();if(!n.ok||!i||typeof i!="object"||!("success"in i)||i.success!==!0)throw new Error("Inquiry submission failed.")}function Vp(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function Qv(r,e,t){return e&&Vp(r.prototype,e),t&&Vp(r,t),r}var _n,ol,ex,ei,$r,Jr,Mo,Wp,Es,bo,Xp,mr,Bi,qp,Yp=function(){return _n||typeof window<"u"&&(_n=window.gsap)&&_n.registerPlugin&&_n},Zp=1,yo=[],et=[],Ui=[],Da=Date.now,ch=function(e,t){return t},tx=function(){var e=bo.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,et),i.push.apply(i,Ui),et=n,Ui=i,ch=function(o,a){return t[o](a)}},_r=function(e,t){return~Ui.indexOf(e)&&Ui[Ui.indexOf(e)+1][t]},Na=function(e){return!!~Xp.indexOf(e)},Hn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Fn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},rl="scrollLeft",sl="scrollTop",uh=function(){return mr&&mr.isPressed||et.cache++},al=function(e,t){var n=function i(s){if(s||s===0){Zp&&ei.history.scrollRestoration!=="manual"&&(ei.history.scrollRestoration="manual");var o=mr&&mr.isPressed;s=i.v=Math.round(s)||(mr&&mr.iOS?1:0),e(s),i.cacheID=et.cache,o&&ch("ss",s)}else(t||et.cache!==i.cacheID||ch("ref"))&&(i.cacheID=et.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},En={s:rl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:al(function(r){return arguments.length?ei.scrollTo(r,Kt.sc()):ei.pageXOffset||$r[rl]||Jr[rl]||Mo[rl]||0})},Kt={s:sl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:En,sc:al(function(r){return arguments.length?ei.scrollTo(En.sc(),r):ei.pageYOffset||$r[sl]||Jr[sl]||Mo[sl]||0})},kn=function(e,t){return(t&&t._ctx&&t._ctx.selector||_n.utils.toArray)(e)[0]||(typeof e=="string"&&_n.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},nx=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},gr=function(e,t){var n=t.s,i=t.sc;Na(e)&&(e=$r.scrollingElement||Jr);var s=et.indexOf(e),o=i===Kt.sc?1:2;!~s&&(s=et.push(e)-1),et[s+o]||Hn(e,"scroll",uh);var a=et[s+o],A=a||(et[s+o]=al(_r(e,n),!0)||(Na(e)?i:al(function(l){return arguments.length?e[n]=l:e[n]})));return A.target=e,a||(A.smooth=_n.getProperty(e,"scrollBehavior")==="smooth"),A},Al=function(e,t,n){var i=e,s=e,o=Da(),a=o,A=t||50,l=Math.max(500,A*3),c=function(m,g){var p=Da();g||p-o>A?(s=i,i=m,a=o,o=p):n?i+=m:i=s+(m-s)/(p-a)*(o-a)},u=function(){s=i=n?0:i,a=o=0},h=function(m){var g=a,p=s,d=Da();return(m||m===0)&&m!==i&&c(m),o===a||d-a>l?0:(i+(n?p:-p))/((n?d:o)-g)*1e3};return{update:c,reset:u,getVelocity:h}},La=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Gp=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Kp=function(){bo=_n.core.globals().ScrollTrigger,bo&&bo.core&&tx()},$p=function(e){return _n=e||Yp(),!ol&&_n&&typeof document<"u"&&document.body&&(ei=window,$r=document,Jr=$r.documentElement,Mo=$r.body,Xp=[ei,$r,Jr,Mo],ex=_n.utils.clamp,qp=_n.core.context||function(){},Es="onpointerenter"in Mo?"pointer":"mouse",Wp=Wt.isTouch=ei.matchMedia&&ei.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ei||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Bi=Wt.eventTypes=("ontouchstart"in Jr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Jr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Zp=0},500),ol=1),bo||Kp(),ol};En.op=Kt;et.cache=0;var Wt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){ol||$p(_n)||console.warn("Please gsap.registerPlugin(Observer)"),bo||Kp();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,A=n.lineHeight,l=n.debounce,c=n.preventDefault,u=n.onStop,h=n.onStopDelay,f=n.ignore,m=n.wheelSpeed,g=n.event,p=n.onDragStart,d=n.onDragEnd,M=n.onDrag,y=n.onPress,_=n.onRelease,S=n.onRight,T=n.onLeft,b=n.onUp,R=n.onDown,x=n.onChangeX,v=n.onChangeY,C=n.onChange,P=n.onToggleX,D=n.onToggleY,B=n.onHover,F=n.onHoverEnd,N=n.onMove,k=n.ignoreCheck,O=n.isNormalizer,K=n.onGestureStart,L=n.onGestureEnd,j=n.onWheel,ae=n.onEnable,pe=n.onDisable,V=n.onClick,Z=n.scrollSpeed,ne=n.capture,re=n.allowClicks,ve=n.lockAxis,Ne=n.onLockAxis;this.target=a=kn(a)||Jr,this.vars=n,f&&(f=_n.utils.toArray(f)),i=i||1e-9,s=s||0,m=m||1,Z=Z||1,o=o||"wheel,touch,pointer",l=l!==!1,A||(A=parseFloat(ei.getComputedStyle(Mo).lineHeight)||22);var Te,Le,ke,ue,U,xt,Fe,q=this,be=0,ot=0,Ee=n.passive||!c&&n.passive!==!1,I=gr(a,En),w=gr(a,Kt),X=I(),Q=w(),ee=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Bi[0]==="pointerdown",te=Na(a),Ae=a.ownerDocument||$r,le=[0,0,0],he=[0,0,0],Ve=0,oe=function(){return Ve=Da()},ce=function(Pe,Qe){return(q.event=Pe)&&f&&nx(Pe.target,f)||Qe&&ee&&Pe.pointerType!=="touch"||k&&k(Pe,Qe)},Oe=function(){q._vx.reset(),q._vy.reset(),Le.pause(),u&&u(q)},Ue=function(){var Pe=q.deltaX=Gp(le),Qe=q.deltaY=Gp(he),ge=Math.abs(Pe)>=i,Ye=Math.abs(Qe)>=i;C&&(ge||Ye)&&C(q,Pe,Qe,le,he),ge&&(S&&q.deltaX>0&&S(q),T&&q.deltaX<0&&T(q),x&&x(q),P&&q.deltaX<0!=be<0&&P(q),be=q.deltaX,le[0]=le[1]=le[2]=0),Ye&&(R&&q.deltaY>0&&R(q),b&&q.deltaY<0&&b(q),v&&v(q),D&&q.deltaY<0!=ot<0&&D(q),ot=q.deltaY,he[0]=he[1]=he[2]=0),(ue||ke)&&(N&&N(q),ke&&(p&&ke===1&&p(q),M&&M(q),ke=0),ue=!1),xt&&!(xt=!1)&&Ne&&Ne(q),U&&(j(q),U=!1),Te=0},Me=function(Pe,Qe,ge){le[ge]+=Pe,he[ge]+=Qe,q._vx.update(Pe),q._vy.update(Qe),l?Te||(Te=requestAnimationFrame(Ue)):Ue()},je=function(Pe,Qe){ve&&!Fe&&(q.axis=Fe=Math.abs(Pe)>Math.abs(Qe)?"x":"y",xt=!0),Fe!=="y"&&(le[2]+=Pe,q._vx.update(Pe,!0)),Fe!=="x"&&(he[2]+=Qe,q._vy.update(Qe,!0)),l?Te||(Te=requestAnimationFrame(Ue)):Ue()},Ge=function(Pe){if(!ce(Pe,1)){Pe=La(Pe,c);var Qe=Pe.clientX,ge=Pe.clientY,Ye=Qe-q.x,Ie=ge-q.y,qe=q.isDragging;q.x=Qe,q.y=ge,(qe||(Ye||Ie)&&(Math.abs(q.startX-Qe)>=s||Math.abs(q.startY-ge)>=s))&&(ke||(ke=qe?2:1),qe||(q.isDragging=!0),je(Ye,Ie))}},ht=q.onPress=function(ye){ce(ye,1)||ye&&ye.button||(q.axis=Fe=null,Le.pause(),q.isPressed=!0,ye=La(ye),be=ot=0,q.startX=q.x=ye.clientX,q.startY=q.y=ye.clientY,q._vx.reset(),q._vy.reset(),Hn(O?a:Ae,Bi[1],Ge,Ee,!0),q.deltaX=q.deltaY=0,y&&y(q))},H=q.onRelease=function(ye){if(!ce(ye,1)){Fn(O?a:Ae,Bi[1],Ge,!0);var Pe=!isNaN(q.y-q.startY),Qe=q.isDragging,ge=Qe&&(Math.abs(q.x-q.startX)>3||Math.abs(q.y-q.startY)>3),Ye=La(ye);!ge&&Pe&&(q._vx.reset(),q._vy.reset(),c&&re&&_n.delayedCall(.08,function(){if(Da()-Ve>300&&!ye.defaultPrevented){if(ye.target.click)ye.target.click();else if(Ae.createEvent){var Ie=Ae.createEvent("MouseEvents");Ie.initMouseEvent("click",!0,!0,ei,1,Ye.screenX,Ye.screenY,Ye.clientX,Ye.clientY,!1,!1,!1,!1,0,null),ye.target.dispatchEvent(Ie)}}})),q.isDragging=q.isGesturing=q.isPressed=!1,u&&Qe&&!O&&Le.restart(!0),ke&&Ue(),d&&Qe&&d(q),_&&_(q,ge)}},de=function(Pe){return Pe.touches&&Pe.touches.length>1&&(q.isGesturing=!0)&&K(Pe,q.isDragging)},J=function(){return(q.isGesturing=!1)||L(q)},ie=function(Pe){if(!ce(Pe)){var Qe=I(),ge=w();Me((Qe-X)*Z,(ge-Q)*Z,1),X=Qe,Q=ge,u&&Le.restart(!0)}},fe=function(Pe){if(!ce(Pe)){Pe=La(Pe,c),j&&(U=!0);var Qe=(Pe.deltaMode===1?A:Pe.deltaMode===2?ei.innerHeight:1)*m;Me(Pe.deltaX*Qe,Pe.deltaY*Qe,0),u&&!O&&Le.restart(!0)}},me=function(Pe){if(!ce(Pe)){var Qe=Pe.clientX,ge=Pe.clientY,Ye=Qe-q.x,Ie=ge-q.y;q.x=Qe,q.y=ge,ue=!0,u&&Le.restart(!0),(Ye||Ie)&&je(Ye,Ie)}},We=function(Pe){q.event=Pe,B(q)},ft=function(Pe){q.event=Pe,F(q)},kt=function(Pe){return ce(Pe)||La(Pe,c)&&V(q)};Le=q._dc=_n.delayedCall(h||.25,Oe).pause(),q.deltaX=q.deltaY=0,q._vx=Al(0,50,!0),q._vy=Al(0,50,!0),q.scrollX=I,q.scrollY=w,q.isDragging=q.isGesturing=q.isPressed=!1,qp(this),q.enable=function(ye){return q.isEnabled||(Hn(te?Ae:a,"scroll",uh),o.indexOf("scroll")>=0&&Hn(te?Ae:a,"scroll",ie,Ee,ne),o.indexOf("wheel")>=0&&Hn(a,"wheel",fe,Ee,ne),(o.indexOf("touch")>=0&&Wp||o.indexOf("pointer")>=0)&&(Hn(a,Bi[0],ht,Ee,ne),Hn(Ae,Bi[2],H),Hn(Ae,Bi[3],H),re&&Hn(a,"click",oe,!0,!0),V&&Hn(a,"click",kt),K&&Hn(Ae,"gesturestart",de),L&&Hn(Ae,"gestureend",J),B&&Hn(a,Es+"enter",We),F&&Hn(a,Es+"leave",ft),N&&Hn(a,Es+"move",me)),q.isEnabled=!0,q.isDragging=q.isGesturing=q.isPressed=ue=ke=!1,q._vx.reset(),q._vy.reset(),X=I(),Q=w(),ye&&ye.type&&ht(ye),ae&&ae(q)),q},q.disable=function(){q.isEnabled&&(yo.filter(function(ye){return ye!==q&&Na(ye.target)}).length||Fn(te?Ae:a,"scroll",uh),q.isPressed&&(q._vx.reset(),q._vy.reset(),Fn(O?a:Ae,Bi[1],Ge,!0)),Fn(te?Ae:a,"scroll",ie,ne),Fn(a,"wheel",fe,ne),Fn(a,Bi[0],ht,ne),Fn(Ae,Bi[2],H),Fn(Ae,Bi[3],H),Fn(a,"click",oe,!0),Fn(a,"click",kt),Fn(Ae,"gesturestart",de),Fn(Ae,"gestureend",J),Fn(a,Es+"enter",We),Fn(a,Es+"leave",ft),Fn(a,Es+"move",me),q.isEnabled=q.isPressed=q.isDragging=!1,pe&&pe(q))},q.kill=q.revert=function(){q.disable();var ye=yo.indexOf(q);ye>=0&&yo.splice(ye,1),mr===q&&(mr=0)},yo.push(q),O&&Na(a)&&(mr=q),q.enable(g)},Qv(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Wt.version="3.15.1";Wt.create=function(r){return new Wt(r)};Wt.register=$p;Wt.getAll=function(){return yo.slice()};Wt.getById=function(r){return yo.filter(function(e){return e.vars.id===r})[0]};Yp()&&_n.registerPlugin(Wt);var Re,Eo,it,yt,fi,vt,wh,Sl,Ya,za,Ua,ll,Rn,El,_h,Vn,Jp,jp,Ro,dm,hh,pm,zn,vh,mm,gm,jr,xh,Th,Co,Eh,Qr,yh,fh,cl=1,Cn=Date.now,dh=Cn(),Ei=0,Oa=0,Qp=function(e,t,n){var i=hi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},em=function(e,t){return t&&(!hi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},ix=function r(){return Oa&&requestAnimationFrame(r)},tm=function(){return El=1},nm=function(){return El=0},Ki=function(e){return e},Fa=function(e){return Math.round(e*1e5)/1e5||0},_m=function(){return typeof window<"u"},vm=function(){return Re||_m()&&(Re=window.gsap)&&Re.registerPlugin&&Re},Ds=function(e){return!!~wh.indexOf(e)},xm=function(e){return(e==="Height"?Eh:it["inner"+e])||fi["client"+e]||vt["client"+e]},ym=function(e){return _r(e,"getBoundingClientRect")||(Ds(e)?function(){return bl.width=it.innerWidth,bl.height=Eh,bl}:function(){return vr(e)})},rx=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=_r(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?xm(s):e["client"+s])||0}},sx=function(e,t){return!t||~Ui.indexOf(e)?ym(e):function(){return bl}},$i=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=_r(e,n))?o()-ym(e)()[s]:Ds(e)?(fi[n]||vt[n])-xm(i):e[n]-e["offset"+i])},ul=function(e,t){for(var n=0;n<Ro.length;n+=3)(!t||~t.indexOf(Ro[n+1]))&&e(Ro[n],Ro[n+1],Ro[n+2])},hi=function(e){return typeof e=="string"},Pn=function(e){return typeof e=="function"},Ha=function(e){return typeof e=="number"},Rs=function(e){return typeof e=="object"},Ba=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},So=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},wo=Math.abs,Mm="left",bm="top",Rh="right",Ch="bottom",Ps="width",Is="height",Va="Right",Ga="Left",Wa="Top",Xa="Bottom",$t="padding",wi="margin",Io="Width",Ph="Height",sn="px",Ti=function(e){return it.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},ox=function(e){var t=Ti(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},im=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},vr=function(e,t){var n=t&&Ti(e)[_h]!=="matrix(1, 0, 0, 1, 0, 0)"&&Re.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},wl=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Sm=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},ax=function(e){return function(t){return Re.utils.snap(Sm(e),t)}},Ih=function(e){var t=Re.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},Ax=function(e){return function(t,n){return Ih(Sm(e))(t,n.direction)}},hl=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},un=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},cn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},fl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},rm={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},dl={toggleActions:"play",anticipatePin:0},Tl={top:0,left:0,center:.5,bottom:1,right:1},vl=function(e,t){if(hi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Tl?Tl[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},pl=function(e,t,n,i,s,o,a,A){var l=s.startColor,c=s.endColor,u=s.fontSize,h=s.indent,f=s.fontWeight,m=yt.createElement("div"),g=Ds(n)||_r(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,d=g?vt:n.tagName==="IFRAME"?n.contentDocument.body:n,M=e.indexOf("start")!==-1,y=M?l:c,_="border-color:"+y+";font-size:"+u+";color:"+y+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return _+="position:"+((p||A)&&g?"fixed;":"absolute;"),(p||A||!g)&&(_+=(i===Kt?Rh:Ch)+":"+(o+parseFloat(h))+"px;"),a&&(_+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=M,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=_,m.innerText=t||t===0?e+"-"+t:e,d.children[0]?d.insertBefore(m,d.children[0]):d.appendChild(m),m._offset=m["offset"+i.op.d2],xl(m,0,i,M),m},xl=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Io]=1,s["border"+a+Io]=0,s[n.p]=t+"px",Re.set(e,s)},nt=[],Mh={},Za,sm=function(){return Cn()-Ei>34&&(Za||(Za=requestAnimationFrame(xr)))},To=function(){(!zn||!zn.isPressed||zn.startX>vt.clientWidth)&&(et.cache++,zn?Za||(Za=requestAnimationFrame(xr)):xr(),Ei||Bs("scrollStart"),Ei=Cn())},ph=function(){gm=it.innerWidth,mm=it.innerHeight},ka=function(e){et.cache++,(e===!0||!Rn&&!pm&&!yt.fullscreenElement&&!yt.webkitFullscreenElement&&(!vh||gm!==it.innerWidth||Math.abs(it.innerHeight-mm)>it.innerHeight*.25))&&Sl.restart(!0)},Ns={},lx=[],wm=function r(){return cn(Ze,"scrollEnd",r)||Cs(!0)},Bs=function(e){return Ns[e]&&Ns[e].map(function(t){return t()})||lx},ui=[],Tm=function(e){for(var t=0;t<ui.length;t+=5)(!e||ui[t+4]&&ui[t+4].query===e)&&(ui[t].style.cssText=ui[t+1],ui[t].getBBox&&ui[t].setAttribute("transform",ui[t+2]||""),ui[t+3].uncache=1)},Em=function(){et.cache++,et.forEach(function(e){return Pn(e)&&(e.rec=e())})},Lh=function(e,t){var n;for(Vn=0;Vn<nt.length;Vn++)n=nt[Vn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Qr=!0,t&&Tm(t),t||Bs("revert")},Rm=function(e,t){et.cache++,(t||!Gn)&&et.forEach(function(n){return Pn(n)&&n.cacheID++&&(n.rec=0)}),hi(e)&&(Th=e,it.history.scrollRestoration!==e&&(it.history.scrollRestoration=e))},Gn,Ls=0,om,cx=function(){if(om!==Ls){var e=om=Ls;requestAnimationFrame(function(){return e===Ls&&Cs(!0)})}},Cm=function(){vt.appendChild(Co),Eh=!zn&&Co.offsetHeight||it.innerHeight,vt.removeChild(Co)},am=function(e){return Ya(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Cs=function(e,t){if(fi=yt.documentElement,vt=yt.body,wh=[it,yt,fi,vt],Ei&&!e&&!Qr){un(Ze,"scrollEnd",wm);return}Cm(),Gn=Ze.isRefreshing=!0,Qr||Em();var n=Bs("refreshInit");dm&&Ze.sort(),t||Lh(),et.forEach(function(i){Pn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),nt.slice(0).forEach(function(i){return i.refresh()}),Qr=!1,nt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),yh=1,am(!0),nt.forEach(function(i){var s=$i(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),am(!1),yh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),et.forEach(function(i){Pn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Rm(Th,1),Sl.pause(),Ls++,Gn=2,xr(2),nt.forEach(function(i){return Pn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Gn=Ze.isRefreshing=!1,Bs("refresh")},bh=0,yl=1,qa,xr=function(e){if(e===2||!Gn&&!Qr){Ze.isUpdating=!0,qa&&qa.update(0);var t=nt.length,n=Cn(),i=n-dh>=50,s=t&&nt[0].scroll();if(yl=bh>s?-1:1,Gn||(bh=s),i&&(Ei&&!El&&n-Ei>200&&(Ei=0,Bs("scrollEnd")),Ua=dh,dh=n),yl<0){for(Vn=t;Vn-- >0;)nt[Vn]&&nt[Vn].update(0,i);yl=1}else for(Vn=0;Vn<t;Vn++)nt[Vn]&&nt[Vn].update(0,i);Ze.isUpdating=!1}Za=0},Sh=[Mm,bm,Ch,Rh,wi+Xa,wi+Va,wi+Wa,wi+Ga,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Ml=Sh.concat([Ps,Is,"boxSizing","max"+Io,"max"+Ph,"position",wi,$t,$t+Wa,$t+Va,$t+Xa,$t+Ga]),ux=function(e,t,n){Po(n);var i=e._gsap;if(i.spacerIsNative)Po(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},mh=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Sh.length,o=t.style,a=e.style,A;s--;)A=Sh[s],o[A]=n[A];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Ch]=a[Rh]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Ps]=wl(e,En)+sn,o[Is]=wl(e,Kt)+sn,o[$t]=a[wi]=a[bm]=a[Mm]="0",Po(i),a[Ps]=a["max"+Io]=n[Ps],a[Is]=a["max"+Ph]=n[Is],a[$t]=n[$t],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},hx=/([A-Z])/g,Po=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||Re.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(hx,"-$1").toLowerCase())}},ml=function(e){for(var t=Ml.length,n=e.style,i=[],s=0;s<t;s++)i.push(Ml[s],n[Ml[s]]);return i.t=e,i},fx=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},bl={left:0,top:0},Am=function(e,t,n,i,s,o,a,A,l,c,u,h,f,m){Pn(e)&&(e=e(A)),hi(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?vl("0"+e.substr(3),n):0));var g=f?f.time():0,p,d,M;if(f&&f.seek(0),isNaN(e)||(e=+e),Ha(e))f&&(e=Re.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,e)),a&&xl(a,n,i,!0);else{Pn(t)&&(t=t(A));var y=(e||"0").split(" "),_,S,T,b;M=kn(t,A)||vt,_=vr(M)||{},(!_||!_.left&&!_.top)&&Ti(M).display==="none"&&(b=M.style.display,M.style.display="block",_=vr(M),b?M.style.display=b:M.style.removeProperty("display")),S=vl(y[0],_[i.d]),T=vl(y[1]||"0",n),e=_[i.p]-l[i.p]-c+S+s-T,a&&xl(a,T,i,n-T<20||a._isStart&&T>20),n-=n-T}if(m&&(A[m]=e||-.001,e<0&&(e=0)),o){var R=e+n,x=o._isStart;p="scroll"+i.d2,xl(o,R,i,x&&R>20||!x&&(u?Math.max(vt[p],fi[p]):o.parentNode[p])<=R+1),u&&(l=vr(a),u&&(o.style[i.op.p]=l[i.op.p]-i.op.m-o._offset+sn))}return f&&M&&(p=vr(M),f.seek(h),d=vr(M),f._caScrollDist=p[i.p]-d[i.p],e=e/f._caScrollDist*h),f&&f.seek(g),f?e:Math.round(e)},dx=/(webkit|moz|length|cssText|inset)/i,lm=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===vt){e._stOrig=s.cssText,a=Ti(e);for(o in a)!+o&&!dx.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;Re.core.getCache(e).uncache=1,t.appendChild(e)}},Pm=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},gl=function(e,t,n){var i={};i[t.p]="+="+n,Re.set(e,i)},cm=function(e,t){var n=gr(e,t),i="_scroll"+t.p2,s=function o(a,A,l,c,u){var h=o.tween,f=A.onComplete,m={};l=l||n();var g=Pm(n,l,function(){h.kill(),o.tween=0});return u=c&&u||0,c=c||a-l,h&&h.kill(),A[i]=a,A.inherit=!1,A.modifiers=m,m[i]=function(){return g(l+c*h.ratio+u*h.ratio*h.ratio)},A.onUpdate=function(){et.cache++,o.tween&&xr()},A.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=Re.to(e,A),h};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},un(e,"wheel",n.wheelHandler),Ze.isTouch&&un(e,"touchmove",n.wheelHandler),s},Ze=(function(){function r(t,n){Eo||r.register(Re)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),xh(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Oa){this.update=this.refresh=this.kill=Ki;return}n=im(hi(n)||Ha(n)||n.nodeType?{trigger:n}:n,dl);var s=n,o=s.onUpdate,a=s.toggleClass,A=s.id,l=s.onToggle,c=s.onRefresh,u=s.scrub,h=s.trigger,f=s.pin,m=s.pinSpacing,g=s.invalidateOnRefresh,p=s.anticipatePin,d=s.onScrubComplete,M=s.onSnapComplete,y=s.once,_=s.snap,S=s.pinReparent,T=s.pinSpacer,b=s.containerAnimation,R=s.fastScrollEnd,x=s.preventOverlaps,v=n.horizontal||n.containerAnimation&&n.horizontal!==!1?En:Kt,C=!u&&u!==0,P=kn(n.scroller||it),D=Re.core.getCache(P),B=Ds(P),F=("pinType"in n?n.pinType:_r(P,"pinType")||B&&"fixed")==="fixed",N=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],k=C&&n.toggleActions.split(" "),O="markers"in n?n.markers:dl.markers,K=B?0:parseFloat(Ti(P)["border"+v.p2+Io])||0,L=this,j=n.onRefreshInit&&function(){return n.onRefreshInit(L)},ae=rx(P,B,v),pe=sx(P,B),V=0,Z=0,ne=0,re=gr(P,v),ve,Ne,Te,Le,ke,ue,U,xt,Fe,q,be,ot,Ee,I,w,X,Q,ee,te,Ae,le,he,Ve,oe,ce,Oe,Ue,Me,je,Ge,ht,H,de,J,ie,fe,me,We,ft;if(L._startClamp=L._endClamp=!1,L._dir=v,p*=45,L.scroller=P,L.scroll=b?b.time.bind(b):re,Le=re(),Qr&&re.rec==null&&(re.rec=Le),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(dm=1,n.refreshPriority===-9999&&(qa=L)),D.tweenScroll=D.tweenScroll||{top:cm(P,Kt),left:cm(P,En)},L.tweenTo=ve=D.tweenScroll[v.p],L.scrubDuration=function(ge){de=Ha(ge)&&ge,de?H?H.duration(ge):H=Re.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:de,paused:!0,onComplete:function(){return d&&d(L)}}):(H&&H.progress(1).kill(),H=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(u),Ge=0,A||(A=i.vars.id)),_&&((!Rs(_)||_.push)&&(_={snapTo:_}),"scrollBehavior"in vt.style&&Re.set(B?[vt,fi]:P,{scrollBehavior:"auto"}),et.forEach(function(ge){return Pn(ge)&&ge.target===(B?yt.scrollingElement||fi:P)&&(ge.smooth=!1)}),Te=Pn(_.snapTo)?_.snapTo:_.snapTo==="labels"?ax(i):_.snapTo==="labelsDirectional"?Ax(i):_.directional!==!1?function(ge,Ye){return Ih(_.snapTo)(ge,Cn()-Z<500?0:Ye.direction)}:Re.utils.snap(_.snapTo),J=_.duration||{min:.1,max:2},J=Rs(J)?za(J.min,J.max):za(J,J),ie=Re.delayedCall(_.delay||de/2||.1,function(){var ge=re(),Ye=Cn()-Z<500,Ie=ve.tween;if((Ye||Math.abs(L.getVelocity())<10)&&!Ie&&!El&&V!==ge){var qe=(ge-ue)/I,Xt=i&&!C?i.totalProgress():qe,rt=Ye?0:(Xt-ht)/(Cn()-Ua)*1e3||0,It=Re.utils.clamp(-qe,1-qe,wo(rt/2)*rt/.185),en=qe+(_.inertia===!1?0:It),Et,Rt,mt=_,si=mt.onStart,Lt=mt.onInterrupt,Nn=mt.onComplete;if(Et=Te(en,L),Ha(Et)||(Et=en),Rt=Math.max(0,Math.round(ue+Et*I)),ge<=U&&ge>=ue&&Rt!==ge){if(Ie&&!Ie._initted&&Ie.data<=wo(Rt-ge))return;_.inertia===!1&&(It=Et-qe),ve(Rt,{duration:J(wo(Math.max(wo(en-Xt),wo(Et-Xt))*.185/rt/.05||0)),ease:_.ease||"power3",data:wo(Rt-ge),onInterrupt:function(){return ie.restart(!0)&&Lt&&So(L,Lt)},onComplete:function(){L.update(),V=re(),i&&!C&&(H?H.resetTo("totalProgress",Et,i._tTime/i._tDur):i.progress(Et)),Ge=ht=i&&!C?i.totalProgress():L.progress,M&&M(L),Nn&&So(L,Nn)}},ge,It*I,Rt-ge-It*I),si&&So(L,si,ve.tween)}}else L.isActive&&V!==ge&&ie.restart(!0)}).pause()),A&&(Mh[A]=L),h=L.trigger=kn(h||f!==!0&&f),ft=h&&h._gsap&&h._gsap.stRevert,ft&&(ft=ft(L)),f=f===!0?h:kn(f),hi(a)&&(a={targets:h,className:a}),f&&(m===!1||m===wi||(m=!m&&f.parentNode&&f.parentNode.style&&Ti(f.parentNode).display==="flex"?!1:$t),L.pin=f,Ne=Re.core.getCache(f),Ne.spacer?w=Ne.pinState:(T&&(T=kn(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),Ne.spacerIsNative=!!T,T&&(Ne.spacerState=ml(T))),Ne.spacer=ee=T||yt.createElement("div"),ee.classList.add("pin-spacer"),A&&ee.classList.add("pin-spacer-"+A),Ne.pinState=w=ml(f)),n.force3D!==!1&&Re.set(f,{force3D:!0}),L.spacer=ee=Ne.spacer,je=Ti(f),oe=je[m+v.os2],Ae=Re.getProperty(f),le=Re.quickSetter(f,v.a,sn),mh(f,ee,je),Q=ml(f)),O){ot=Rs(O)?im(O,rm):rm,q=pl("scroller-start",A,P,v,ot,0),be=pl("scroller-end",A,P,v,ot,0,q),te=q["offset"+v.op.d2];var kt=kn(_r(P,"content")||P);xt=this.markerStart=pl("start",A,kt,v,ot,te,0,b),Fe=this.markerEnd=pl("end",A,kt,v,ot,te,0,b),b&&(We=Re.quickSetter([xt,Fe],v.a,sn)),!F&&!(Ui.length&&_r(P,"fixedMarkers")===!0)&&(ox(B?vt:P),Re.set([q,be],{force3D:!0}),Oe=Re.quickSetter(q,v.a,sn),Me=Re.quickSetter(be,v.a,sn))}if(b){var ye=b.vars.onUpdate,Pe=b.vars.onUpdateParams;b.eventCallback("onUpdate",function(){L.update(0,0,1),ye&&ye.apply(b,Pe||[])})}if(L.previous=function(){return nt[nt.indexOf(L)-1]},L.next=function(){return nt[nt.indexOf(L)+1]},L.revert=function(ge,Ye){if(!Ye)return L.kill(!0);var Ie=ge!==!1||!L.enabled,qe=Rn;Ie!==L.isReverted&&(Ie&&(fe=Math.max(re(),L.scroll.rec||0),ne=L.progress,me=i&&i.progress()),xt&&[xt,Fe,q,be].forEach(function(Xt){return Xt.style.display=Ie?"none":"block"}),Ie&&(Rn=L,L.update(Ie)),f&&(!S||!L.isActive)&&(Ie?ux(f,ee,w):mh(f,ee,Ti(f),ce)),Ie||L.update(Ie),Rn=qe,L.isReverted=Ie)},L.refresh=function(ge,Ye,Ie,qe){if(!((Rn||!L.enabled)&&!Ye)){if(f&&ge&&Ei){un(r,"scrollEnd",wm);return}!Gn&&j&&j(L),Rn=L,ve.tween&&!Ie&&(ve.tween.kill(),ve.tween=0),H&&H.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(Ke){return Ke.vars.immediateRender&&Ke.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var Xt=ae(),rt=pe(),It=b?b.duration():$i(P,v),en=I<=.01||!I,Et=0,Rt=qe||0,mt=Rs(Ie)?Ie.end:n.end,si=n.endTrigger||h,Lt=Rs(Ie)?Ie.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),Nn=L.pinnedContainer=n.pinnedContainer&&kn(n.pinnedContainer,L),vi=h&&Math.max(0,nt.indexOf(L))||0,tn=vi,nn,E,W,$,Y,z,se,_e,we,Se,Be,ze,De;for(O&&Rs(Ie)&&(ze=Re.getProperty(q,v.p),De=Re.getProperty(be,v.p));tn-- >0;)z=nt[tn],z.end||z.refresh(0,1)||(Rn=L),se=z.pin,se&&(se===h||se===f||se===Nn)&&!z.isReverted&&(Se||(Se=[]),Se.unshift(z),z.revert(!0,!0)),z!==nt[tn]&&(vi--,tn--);for(Pn(Lt)&&(Lt=Lt(L)),Lt=Qp(Lt,"start",L),ue=Am(Lt,h,Xt,v,re(),xt,q,L,rt,K,F,It,b,L._startClamp&&"_startClamp")||(f?-.001:0),Pn(mt)&&(mt=mt(L)),hi(mt)&&!mt.indexOf("+=")&&(~mt.indexOf(" ")?mt=(hi(Lt)?Lt.split(" ")[0]:"")+mt:(Et=vl(mt.substr(2),Xt),mt=hi(Lt)?Lt:(b?Re.utils.mapRange(0,b.duration(),b.scrollTrigger.start,b.scrollTrigger.end,ue):ue)+Et,si=h)),mt=Qp(mt,"end",L),U=Math.max(ue,Am(mt||(si?"100% 0":It),si,Xt,v,re()+Et,Fe,be,L,rt,K,F,It,b,L._endClamp&&"_endClamp"))||-.001,Et=0,tn=vi;tn--;)z=nt[tn]||{},se=z.pin,se&&z.start-z._pinPush<=ue&&!b&&z.end>0&&(nn=z.end-(L._startClamp?Math.max(0,z.start):z.start),(se===h&&z.start-z._pinPush<ue||se===Nn)&&isNaN(Lt)&&(Et+=nn*(1-z.progress)),se===f&&(Rt+=nn));if(ue+=Et,U+=Et,L._startClamp&&(L._startClamp+=Et),L._endClamp&&!Gn&&(L._endClamp=U||-.001,U=Math.min(U,$i(P,v))),I=U-ue||(ue-=.01)&&.001,en&&(ne=Re.utils.clamp(0,1,Re.utils.normalize(ue,U,fe))),L._pinPush=Rt,xt&&Et&&(nn={},nn[v.a]="+="+Et,Nn&&(nn[v.p]="-="+re()),Re.set([xt,Fe],nn)),f&&!(yh&&L.end>=$i(P,v)))nn=Ti(f),$=v===Kt,W=re(),he=parseFloat(Ae(v.a))+Rt,!It&&U>1&&(Be=(B?yt.scrollingElement||fi:P).style,Be={style:Be,value:Be["overflow"+v.a.toUpperCase()]},B&&Ti(vt)["overflow"+v.a.toUpperCase()]!=="scroll"&&(Be.style["overflow"+v.a.toUpperCase()]="scroll")),mh(f,ee,nn),Q=ml(f),E=vr(f,!0),_e=F&&gr(P,$?En:Kt)(),m?(ce=[m+v.os2,I+Rt+sn],ce.t=ee,tn=m===$t?wl(f,v)+I+Rt:0,tn&&(ce.push(v.d,tn+sn),ee.style.flexBasis!=="auto"&&(ee.style.flexBasis=tn+sn)),Po(ce),Nn&&nt.forEach(function(Ke){Ke.pin===Nn&&Ke.vars.pinSpacing!==!1&&(Ke._subPinOffset=!0)}),F&&re(fe)):(tn=wl(f,v),tn&&ee.style.flexBasis!=="auto"&&(ee.style.flexBasis=tn+sn)),F&&(Y={top:E.top+($?W-ue:_e)+sn,left:E.left+($?_e:W-ue)+sn,boxSizing:"border-box",position:"fixed"},Y[Ps]=Y["max"+Io]=Math.ceil(E.width)+sn,Y[Is]=Y["max"+Ph]=Math.ceil(E.height)+sn,Y[wi]=Y[wi+Wa]=Y[wi+Va]=Y[wi+Xa]=Y[wi+Ga]="0",Y[$t]=nn[$t],Y[$t+Wa]=nn[$t+Wa],Y[$t+Va]=nn[$t+Va],Y[$t+Xa]=nn[$t+Xa],Y[$t+Ga]=nn[$t+Ga],X=fx(w,Y,S),Gn&&re(0)),i?(we=i._initted,hh(1),i.render(i.duration(),!0,!0),Ve=Ae(v.a)-he+I+Rt,Ue=Math.abs(I-Ve)>1,F&&Ue&&X.splice(X.length-2,2),i.render(0,!0,!0),we||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),hh(0)):Ve=I,Be&&(Be.value?Be.style["overflow"+v.a.toUpperCase()]=Be.value:Be.style.removeProperty("overflow-"+v.a));else if(h&&re()&&!b)for(E=h.parentNode;E&&E!==vt;)E._pinOffset&&(ue-=E._pinOffset,U-=E._pinOffset),E=E.parentNode;Se&&Se.forEach(function(Ke){return Ke.revert(!1,!0)}),L.start=ue,L.end=U,Le=ke=Gn?fe:re(),!b&&!Gn&&!Qr&&(Le<fe&&re(fe),L.scroll.rec=0),L.revert(!1,!0),Z=Cn(),ie&&(V=-1,ie.restart(!0)),Rn=0,i&&C&&(i._initted||me)&&i.progress()!==me&&i.progress(me||0,!0).render(i.time(),!0,!0),(en||ne!==L.progress||b||g||i&&!i._initted)&&(i&&!C&&(i._initted||ne||i.vars.immediateRender!==!1)&&i.totalProgress(b&&ue<-.001&&!ne?Re.utils.normalize(ue,U,0):ne,!0),L.progress=en||(Le-ue)/I===ne?0:ne),f&&m&&(ee._pinOffset=Math.round(L.progress*Ve)),H&&H.invalidate(),isNaN(ze)||(ze-=Re.getProperty(q,v.p),De-=Re.getProperty(be,v.p),gl(q,v,ze),gl(xt,v,ze-(qe||0)),gl(be,v,De),gl(Fe,v,De-(qe||0))),en&&!Gn&&L.update(),c&&!Gn&&!Ee&&(Ee=!0,c(L),Ee=!1)}},L.getVelocity=function(){return(re()-ke)/(Cn()-Ua)*1e3||0},L.endAnimation=function(){Ba(L.callbackAnimation),i&&(H?H.progress(1):i.paused()?C||Ba(i,L.direction<0,1):Ba(i,i.reversed()))},L.labelToScroll=function(ge){return i&&i.labels&&(ue||L.refresh()||ue)+i.labels[ge]/i.duration()*I||0},L.getTrailing=function(ge){var Ye=nt.indexOf(L),Ie=L.direction>0?nt.slice(0,Ye).reverse():nt.slice(Ye+1);return(hi(ge)?Ie.filter(function(qe){return qe.vars.preventOverlaps===ge}):Ie).filter(function(qe){return L.direction>0?qe.end<=ue:qe.start>=U})},L.update=function(ge,Ye,Ie){if(!(b&&!Ie&&!ge)){var qe=Gn===!0?fe:L.scroll(),Xt=ge?0:(qe-ue)/I,rt=Xt<0?0:Xt>1?1:Xt||0,It=L.progress,en,Et,Rt,mt,si,Lt,Nn,vi;if(Ye&&(ke=Le,Le=b?re():qe,_&&(ht=Ge,Ge=i&&!C?i.totalProgress():rt)),p&&f&&!Rn&&!cl&&Ei&&(!rt&&ue<qe+(qe-ke)/(Cn()-Ua)*p?rt=1e-4:rt===1&&U>qe+(qe-ke)/(Cn()-Ua)*p&&(rt=.9999)),rt!==It&&L.enabled){if(en=L.isActive=!!rt&&rt<1,Et=!!It&&It<1,Lt=en!==Et,si=Lt||!!rt!=!!It,L.direction=rt>It?1:-1,L.progress=rt,si&&!Rn&&(Rt=rt&&!It?0:rt===1?1:It===1?2:3,C&&(mt=!Lt&&k[Rt+1]!=="none"&&k[Rt+1]||k[Rt],vi=i&&(mt==="complete"||mt==="reset"||mt in i))),x&&(Lt||vi)&&(vi||u||!i)&&(Pn(x)?x(L):L.getTrailing(x).forEach(function(W){return W.endAnimation()})),C||(H&&!Rn&&!cl?(H._dp._time-H._start!==H._time&&H.render(H._dp._time-H._start),H.resetTo?H.resetTo("totalProgress",rt,i._tTime/i._tDur):(H.vars.totalProgress=rt,H.invalidate().restart())):i&&i.totalProgress(rt,!!(Rn&&(Z||ge)))),f){if(ge&&m&&(ee.style[m+v.os2]=oe),!F)le(Fa(he+Ve*rt));else if(si){if(Nn=!ge&&rt>It&&U+1>qe&&qe+1>=$i(P,v),S)if(!ge&&(en||Nn)){var tn=vr(f,!0),nn=qe-ue;lm(f,vt,tn.top+(v===Kt?nn:0)+sn,tn.left+(v===Kt?0:nn)+sn)}else lm(f,ee);Po(en||Nn?X:Q),Ue&&rt<1&&en||le(he+(rt===1&&!Nn?Ve:0))}}_&&!ve.tween&&!Rn&&!cl&&ie.restart(!0),a&&(Lt||y&&rt&&(rt<1||!fh))&&Ya(a.targets).forEach(function(W){return W.classList[en||y?"add":"remove"](a.className)}),o&&!C&&!ge&&o(L),si&&!Rn?(C&&(vi&&(mt==="complete"?i.pause().totalProgress(1):mt==="reset"?i.restart(!0).pause():mt==="restart"?i.restart(!0):i[mt]()),o&&o(L)),(Lt||!fh)&&(l&&Lt&&So(L,l),N[Rt]&&So(L,N[Rt]),y&&(rt===1?L.kill(!1,1):N[Rt]=0),Lt||(Rt=rt===1?1:3,N[Rt]&&So(L,N[Rt]))),R&&!en&&Math.abs(L.getVelocity())>(Ha(R)?R:2500)&&(Ba(L.callbackAnimation),H?H.progress(1):Ba(i,mt==="reverse"?1:!rt,1))):C&&o&&!Rn&&o(L)}if(Me){var E=b?qe/b.duration()*(b._caScrollDist||0):qe;Oe(E+(q._isFlipped?1:0)),Me(E)}We&&We(-qe/b.duration()*(b._caScrollDist||0))}},L.enable=function(ge,Ye){L.enabled||(L.enabled=!0,un(P,"resize",ka),B||un(P,"scroll",To),j&&un(r,"refreshInit",j),ge!==!1&&(L.progress=ne=0,Le=ke=V=re()),Ye!==!1&&L.refresh())},L.getTween=function(ge){return ge&&ve?ve.tween:H},L.setPositions=function(ge,Ye,Ie,qe){if(b){var Xt=b.scrollTrigger,rt=b.duration(),It=Xt.end-Xt.start;ge=Xt.start+It*ge/rt,Ye=Xt.start+It*Ye/rt}L.refresh(!1,!1,{start:em(ge,Ie&&!!L._startClamp),end:em(Ye,Ie&&!!L._endClamp)},qe),L.update()},L.adjustPinSpacing=function(ge){if(ce&&ge){var Ye=ce.indexOf(v.d)+1;ce[Ye]=parseFloat(ce[Ye])+ge+sn,ce[1]=parseFloat(ce[1])+ge+sn,Po(ce)}},L.disable=function(ge,Ye){if(ge!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,Ye||H&&H.pause(),fe=0,Ne&&(Ne.uncache=1),j&&cn(r,"refreshInit",j),ie&&(ie.pause(),ve.tween&&ve.tween.kill()&&(ve.tween=0)),!B)){for(var Ie=nt.length;Ie--;)if(nt[Ie].scroller===P&&nt[Ie]!==L)return;cn(P,"resize",ka),B||cn(P,"scroll",To)}},L.kill=function(ge,Ye){L.disable(ge,Ye),H&&!Ye&&H.kill(),A&&delete Mh[A];var Ie=nt.indexOf(L);Ie>=0&&nt.splice(Ie,1),Ie===Vn&&yl>0&&Vn--,Ie=0,nt.forEach(function(qe){return qe.scroller===L.scroller&&(Ie=1)}),Ie||Gn||Qr||(L.scroll.rec=0),i&&(i.scrollTrigger=null,ge&&i.revert({kill:!1}),Ye||i.kill()),xt&&[xt,Fe,q,be].forEach(function(qe){return qe.parentNode&&qe.parentNode.removeChild(qe)}),qa===L&&(qa=0),f&&(Ne&&(Ne.uncache=1),Ie=0,nt.forEach(function(qe){return qe.pin===f&&Ie++}),Ie||(Ne.spacer=0)),n.onKill&&n.onKill(L)},nt.push(L),L.enable(!1,!1),ft&&ft(L),i&&i.add&&!I){var Qe=L.update;L.update=function(){L.update=Qe,et.cache++,ue||U||L.refresh()},Re.delayedCall(.01,L.update),I=.01,ue=U=0}else L.refresh();f&&cx()},r.register=function(n){return Eo||(Re=n||vm(),_m()&&window.document&&r.enable(),Eo=Oa),Eo},r.defaults=function(n){if(n)for(var i in n)dl[i]=n[i];return dl},r.disable=function(n,i){Oa=0,nt.forEach(function(o){return o[i?"kill":"disable"](n)}),cn(it,"wheel",To),cn(yt,"scroll",To),clearInterval(ll),cn(yt,"touchcancel",Ki),cn(vt,"touchstart",Ki),hl(cn,yt,"pointerdown,touchstart,mousedown",tm),hl(cn,yt,"pointerup,touchend,mouseup",nm),Sl.kill(),ul(cn);for(var s=0;s<et.length;s+=3)fl(cn,et[s],et[s+1]),fl(cn,et[s],et[s+2])},r.enable=function(){if(it=window,yt=document,fi=yt.documentElement,vt=yt.body,Re){if(Ya=Re.utils.toArray,za=Re.utils.clamp,xh=Re.core.context||Ki,hh=Re.core.suppressOverwrites||Ki,Th=it.history.scrollRestoration||"auto",bh=it.pageYOffset||0,Re.core.globals("ScrollTrigger",r),vt){Oa=1,Co=document.createElement("div"),Co.style.height="100vh",Co.style.position="absolute",Cm(),ix(),Wt.register(Re),r.isTouch=Wt.isTouch,jr=Wt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),vh=Wt.isTouch===1,un(it,"wheel",To),wh=[it,yt,fi,vt],Re.matchMedia?(r.matchMedia=function(c){var u=Re.matchMedia(),h;for(h in c)u.add(h,c[h]);return u},Re.addEventListener("matchMediaInit",function(){Em(),Lh()}),Re.addEventListener("matchMediaRevert",function(){return Tm()}),Re.addEventListener("matchMedia",function(){Cs(0,1),Bs("matchMedia")}),Re.matchMedia().add("(orientation: portrait)",function(){return ph(),ph})):console.warn("Requires GSAP 3.11.0 or later"),ph(),un(yt,"scroll",To);var n=vt.hasAttribute("style"),i=vt.style,s=i.borderTopStyle,o=Re.core.Animation.prototype,a,A;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=vr(vt),Kt.m=Math.round(a.top+Kt.sc())||0,En.m=Math.round(a.left+En.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(vt.setAttribute("style",""),vt.removeAttribute("style")),ll=setInterval(sm,250),Re.delayedCall(.5,function(){return cl=0}),un(yt,"touchcancel",Ki),un(vt,"touchstart",Ki),hl(un,yt,"pointerdown,touchstart,mousedown",tm),hl(un,yt,"pointerup,touchend,mouseup",nm),_h=Re.utils.checkPrefix("transform"),Ml.push(_h),Eo=Cn(),Sl=Re.delayedCall(.2,Cs).pause(),Ro=[yt,"visibilitychange",function(){var c=it.innerWidth,u=it.innerHeight;yt.hidden?(Jp=c,jp=u):(Jp!==c||jp!==u)&&ka()},yt,"DOMContentLoaded",Cs,it,"load",Cs,it,"resize",ka],ul(un),nt.forEach(function(c){return c.enable(0,1)}),A=0;A<et.length;A+=3)fl(cn,et[A],et[A+1]),fl(cn,et[A],et[A+2])}else if(yt){var l=function c(){r.enable(),yt.removeEventListener("DOMContentLoaded",c)};yt.addEventListener("DOMContentLoaded",l)}}},r.config=function(n){"limitCallbacks"in n&&(fh=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(ll)||(ll=i)&&setInterval(sm,i),"ignoreMobileResize"in n&&(vh=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ul(cn)||ul(un,n.autoRefreshEvents||"none"),pm=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=kn(n),o=et.indexOf(s),a=Ds(s);~o&&et.splice(o,a?6:2),i&&(a?Ui.unshift(it,i,vt,i,fi,i):Ui.unshift(s,i))},r.clearMatchMedia=function(n){nt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(hi(n)?kn(n):n).getBoundingClientRect(),a=o[s?Ps:Is]*i||0;return s?o.right-a>0&&o.left+a<it.innerWidth:o.bottom-a>0&&o.top+a<it.innerHeight},r.positionInViewport=function(n,i,s){hi(n)&&(n=kn(n));var o=n.getBoundingClientRect(),a=o[s?Ps:Is],A=i==null?a/2:i in Tl?Tl[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+A)/it.innerWidth:(o.top+A)/it.innerHeight},r.killAll=function(n){if(nt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Ns.killAll||[];Ns={},i.forEach(function(s){return s()})}},r})();Ze.version="3.15.1";Ze.saveStyles=function(r){return r?Ya(r).forEach(function(e){if(e&&e.style){var t=ui.indexOf(e);t>=0&&ui.splice(t,5),ui.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Re.core.getCache(e),xh())}}):ui};Ze.revert=function(r,e){return Lh(!r,e)};Ze.create=function(r,e){return new Ze(r,e)};Ze.refresh=function(r){return r?ka(!0):(Eo||Ze.register())&&Cs(!0)};Ze.update=function(r){return++et.cache&&xr(r===!0?2:0)};Ze.clearScrollMemory=Rm;Ze.maxScroll=function(r,e){return $i(r,e?En:Kt)};Ze.getScrollFunc=function(r,e){return gr(kn(r),e?En:Kt)};Ze.getById=function(r){return Mh[r]};Ze.getAll=function(){return nt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Ze.isScrolling=function(){return!!Ei};Ze.snapDirectional=Ih;Ze.addEventListener=function(r,e){var t=Ns[r]||(Ns[r]=[]);~t.indexOf(e)||t.push(e)};Ze.removeEventListener=function(r,e){var t=Ns[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Ze.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(l,c){var u=[],h=[],f=Re.delayedCall(i,function(){c(u,h),u=[],h=[]}).pause();return function(m){u.length||f.restart(!0),u.push(m.trigger),h.push(m),s<=u.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Pn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Pn(s)&&(s=s(),un(Ze,"refresh",function(){return s=e.batchMax()})),Ya(r).forEach(function(A){var l={};for(a in n)l[a]=n[a];l.trigger=A,t.push(Ze.create(l))}),t};var um=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},gh=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Wt.isTouch?" pinch-zoom":""):"none",e===fi&&r(vt,t)},_l={auto:1,scroll:1},px=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Re.core.getCache(s),a=Cn(),A;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==vt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(_l[(A=Ti(s)).overflowY]||_l[A.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Ds(s)&&(_l[(A=Ti(s)).overflowY]||_l[A.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Im=function(e,t,n,i){return Wt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&px,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&un(yt,Wt.eventTypes[0],fm,!1,!0)},onDisable:function(){return cn(yt,Wt.eventTypes[0],fm,!0)}})},mx=/(input|label|select|textarea)/i,hm,fm=function(e){var t=mx.test(e.target.tagName);(t||hm)&&(e._gsapAllow=!0,hm=t)},gx=function(e){Rs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,A,l=kn(e.target)||fi,c=Re.core.globals().ScrollSmoother,u=c&&c.get(),h=jr&&(e.content&&kn(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=gr(l,Kt),m=gr(l,En),g=1,p=(Wt.isTouch&&it.visualViewport?it.visualViewport.scale*it.visualViewport.width:it.outerWidth)/it.innerWidth,d=0,M=Pn(i)?function(){return i(a)}:function(){return i||2.8},y,_,S=Im(l,e.type,!0,s),T=function(){return _=!1},b=Ki,R=Ki,x=function(){A=$i(l,Kt),R=za(jr?1:0,A),n&&(b=za(0,$i(l,En))),y=Ls},v=function(){h._gsap.y=Fa(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},C=function(){if(_){requestAnimationFrame(T);var O=Fa(a.deltaY/2),K=R(f.v-O);if(h&&K!==f.v+f.offset){f.offset=K-f.v;var L=Fa((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",h._gsap.y=L+"px",f.cacheID=et.cache,xr()}return!0}f.offset&&v(),_=!0},P,D,B,F,N=function(){x(),P.isActive()&&P.vars.scrollY>A&&(f()>A?P.progress(1)&&f(A):P.resetTo("scrollY",A))};return h&&Re.set(h,{y:"+=0"}),e.ignoreCheck=function(k){return jr&&k.type==="touchmove"&&C(k)||g>1.05&&k.type!=="touchstart"||a.isGesturing||k.touches&&k.touches.length>1},e.onPress=function(){_=!1;var k=g;g=Fa((it.visualViewport&&it.visualViewport.scale||1)/p),P.pause(),k!==g&&gh(l,g>1.01?!0:n?!1:"x"),D=m(),B=f(),x(),y=Ls},e.onRelease=e.onGestureStart=function(k,O){if(f.offset&&v(),!O)F.restart(!0);else{et.cache++;var K=M(),L,j;n&&(L=m(),j=L+K*.05*-k.velocityX/.227,K*=um(m,L,j,$i(l,En)),P.vars.scrollX=b(j)),L=f(),j=L+K*.05*-k.velocityY/.227,K*=um(f,L,j,$i(l,Kt)),P.vars.scrollY=R(j),P.invalidate().duration(K).play(.01),(jr&&P.vars.scrollY>=A||L>=A-1)&&Re.to({},{onUpdate:N,duration:K})}o&&o(k)},e.onWheel=function(){P._ts&&P.pause(),Cn()-d>1e3&&(y=0,d=Cn())},e.onChange=function(k,O,K,L,j){if(Ls!==y&&x(),O&&n&&m(b(L[2]===O?D+(k.startX-k.x):m()+O-L[1])),K){f.offset&&v();var ae=j[2]===K,pe=ae?B+k.startY-k.y:f()+K-j[1],V=R(pe);ae&&pe!==V&&(B+=V-pe),f(V)}(K||O)&&xr()},e.onEnable=function(){gh(l,n?!1:"x"),Ze.addEventListener("refresh",N),un(it,"resize",N),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=m.smooth=!1),S.enable()},e.onDisable=function(){gh(l,!0),cn(it,"resize",N),Ze.removeEventListener("refresh",N),S.kill()},e.lockAxis=e.lockAxis!==!1,a=new Wt(e),a.iOS=jr,jr&&!f()&&f(1),jr&&Re.ticker.add(Ki),F=a._dc,P=Re.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Pm(f,f(),function(){return P.pause()})},onUpdate:xr,onComplete:F.vars.onComplete}),a};Ze.sort=function(r){if(Pn(r))return nt.sort(r);var e=it.pageYOffset||0;return Ze.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+it.innerHeight}),nt.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Ze.observe=function(r){return new Wt(r)};Ze.normalizeScroll=function(r){if(typeof r>"u")return zn;if(r===!0&&zn)return zn.enable();if(r===!1){zn&&zn.kill(),zn=r;return}var e=r instanceof Wt?r:gx(r);return zn&&zn.target===e.target&&zn.kill(),Ds(e.target)&&(zn=e),e};Ze.core={_getVelocityProp:Al,_inputObserver:Im,_scrollers:et,_proxies:Ui,bridge:{ss:function(){Ei||Bs("scrollStart"),Ei=Cn()},ref:function(){return Rn}}};vm()&&Re.registerPlugin(Ze);var Ka,$a,Lm=typeof Symbol=="function"?Symbol():"_split",Nh,_x=()=>Nh||Pl.register(window.gsap),Dm=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter:0,Ja=r=>r?typeof r=="string"?Ja(document.querySelectorAll(r)):"length"in r?Array.from(r).reduce((e,t)=>(typeof t=="string"?e.push(...Ja(t)):e.push(t),e),[]):[r]:[],Nm=r=>Ja(r).filter(e=>e&&e.nodeType===1),Rl=[],Dh=function(){},vx={add:r=>r()},xx=/\s+/g,Bm=new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.","gu"),Cl={left:0,top:0,width:0,height:0},yx=(r,e)=>{for(;++e<r.length&&r[e]===Cl;);return r[e]||Cl},Um=({element:r,html:e,ariaL:t,ariaH:n})=>{r.innerHTML=e,t?r.setAttribute("aria-label",t):r.removeAttribute("aria-label"),n?r.setAttribute("aria-hidden",n):r.removeAttribute("aria-hidden")},Om=(r,e)=>{if(e){let t=new Set(r.join("").match(e)||Rl),n=r.length,i,s,o,a;if(t.size)for(;--n>-1;){s=r[n];for(o of t)if(o.startsWith(s)&&o.length>s.length){for(i=0,a=s;o.startsWith(a+=r[n+ ++i])&&a.length<o.length;);if(i&&a.length===o.length){r[n]=o,r.splice(n+1,i);break}}}}return r},Fm=r=>window.getComputedStyle(r).display==="inline"&&(r.style.display="inline-block"),Lo=(r,e,t)=>e.insertBefore(typeof r=="string"?document.createTextNode(r):r,t),Bh=(r,e,t)=>{let n=e[r+"sClass"]||"",{tag:i="div",aria:s="auto",propIndex:o=!1}=e,a=r==="line"?"block":"inline-block",A=n.indexOf("++")>-1,l=c=>{let u=document.createElement(i),h=t.length+1;return n&&(u.className=n+(A?" "+n+h:"")),o&&u.style.setProperty("--"+r,h+""),s!=="none"&&u.setAttribute("aria-hidden","true"),i!=="span"&&(u.style.position="relative",u.style.display=a),u.textContent=c,t.push(u),u};return A&&(n=n.replace("++","")),l.collection=t,l},Mx=(r,e,t,n)=>{let i=Bh("line",t,n),s=window.getComputedStyle(r).textAlign||"left";return(o,a)=>{let A=i("");for(A.style.textAlign=s,r.insertBefore(A,e[o]);o<a;o++)A.appendChild(e[o]);A.normalize()}},Hm=(r,e,t,n,i,s,o,a,A,l)=>{var c;let u=Array.from(r.childNodes),h=0,{wordDelimiter:f,reduceWhiteSpace:m=!0,prepareText:g}=e,p=r.getBoundingClientRect(),d=p,M=!m&&window.getComputedStyle(r).whiteSpace.substring(0,3)==="pre",y=s&&l&&window.getComputedStyle(r).direction==="rtl",_=0,S=t.collection,T,b,R,x,v,C,P,D,B,F,N,k,O,K,L,j,ae,pe;for(typeof f=="object"?(R=f.delimiter||f,b=f.replaceWith||""):b=f===""?"":f||" ",T=b!==" ";h<u.length;h++)if(x=u[h],x.nodeType===3){for(L=x.textContent||"",m?L=L.replace(xx," "):M&&(L=L.replace(/\n/g,b+`
`)),g&&(L=g(L,r)),x.textContent=L,v=b||R?L.split(R||b):L.match(a)||Rl,ae=v[v.length-1],D=T?ae.slice(-1)===" ":!ae,ae||v.pop(),d=p,P=T?v[0].charAt(0)===" ":!v[0],P&&Lo(" ",r,x),v[0]||v.shift(),Om(v,A),s&&l||(x.textContent=""),B=1;B<=v.length;B++)if(j=v[B-1],!m&&M&&j.charAt(0)===`
`&&((c=x.previousSibling)==null||c.remove(),Lo(document.createElement("br"),r,x),j=j.slice(1)),!m&&j==="")Lo(b,r,x);else if(j===" ")r.insertBefore(document.createTextNode(" "),x);else{if(T&&j.charAt(0)===" "&&Lo(" ",r,x),_&&B===1&&!P&&S.indexOf(_.parentNode)>-1?(C=S[S.length-1],C.appendChild(document.createTextNode(n?"":j))):(C=t(n?"":j),Lo(C,r,x),_&&B===1&&!P&&C.insertBefore(_,C.firstChild)),n){if(N=Dm?Om([...Dm.segment(j)].map(V=>V.segment),A):j.match(a)||Rl,A){let V=j.match(A);V&&V.some(Z=>N.indexOf(Z)<0)&&(N=j.match(a)||Rl)}for(pe=0;pe<N.length;pe++)C.appendChild(N[pe]===" "?document.createTextNode(" "):n(N[pe]))}if(s&&l){if(L=x.textContent=L.substring(j.length+1,L.length),F=C.getBoundingClientRect(),F.top>d.top&&(y?F.left>=d.left:F.left<=d.left)){for(k=r.cloneNode(),O=r.childNodes[0];O&&O!==C;)K=O,O=O.nextSibling,k.appendChild(K);r.parentNode.insertBefore(k,r),i&&Fm(k)}d=F}(B<v.length||D)&&Lo(B>=v.length?" ":T&&j.slice(-1)===" "?" "+b:b,r,x)}r.removeChild(x),_=0}else x.nodeType===1&&(o&&o.indexOf(x)>-1?(S.indexOf(x.previousSibling)>-1&&S[S.length-1].appendChild(x),_=x):(Hm(x,e,t,n,i,s,o,a,A,!0),_=0),i&&Fm(x))},km=class zm{constructor(e,t){this.isSplit=!1,_x(),this.elements=Nm(e),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=t,this.elements.forEach(s=>{var o;t.overwrite!==!1&&((o=s[Lm])==null||o._data.orig.filter(({element:a})=>a===s).forEach(Um)),s[Lm]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let n=[],i=()=>{let s=n.length,o;for(;s--;){o=n[s];let a=o.element.offsetWidth;if(a!==o.width){o.width=a,this._split();return}}};this._data={orig:n,obs:typeof ResizeObserver<"u"&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(i,200)})},Dh(this),this.split(t)}split(e){return(this._ctx||vx).add(()=>{this.isSplit&&this.revert(),this.vars=e=e||this.vars||{};let{type:t="chars,words,lines",aria:n="auto",deepSlice:i=!0,smartWrap:s,onSplit:o,autoSplit:a=!1,specialChars:A,mask:l}=this.vars,c=t.indexOf("lines")>-1,u=t.indexOf("chars")>-1,h=t.indexOf("words")>-1,f=u&&!h&&!c,m=A&&("push"in A?new RegExp("(?:"+A.join("|")+")","gu"):A),g=m?new RegExp(m.source+"|"+Bm.source,"gu"):Bm,p=!!e.ignore&&Nm(e.ignore),{orig:d,animTime:M,obs:y}=this._data,_;(u||h||c)&&(this.elements.forEach((S,T)=>{d[T]={element:S,html:S.innerHTML,ariaL:S.getAttribute("aria-label"),ariaH:S.getAttribute("aria-hidden")},n==="auto"?S.setAttribute("aria-label",(S.textContent||"").trim()):n==="hidden"&&S.setAttribute("aria-hidden","true");let b=[],R=[],x=[],v=u?Bh("char",e,b):null,C=Bh("word",e,R),P,D,B,F;if(Hm(S,e,C,v,f,i&&(c||f),p,g,m,!1),c){let N=Ja(S.childNodes),k=Mx(S,N,e,x),O,K=[],L=0,j=window.getComputedStyle(S).direction==="rtl",ae=N.map(Z=>Z.nodeType===1?Z.getBoundingClientRect():Cl),pe=Cl,V;for(P=0;P<N.length;P++)O=N[P],O.nodeType===1&&(O.nodeName==="BR"?((!P||N[P-1].nodeName!=="BR")&&(K.push(O),k(L,P+1)),L=P+1,pe=yx(ae,P)):(V=ae[P],P&&V.top>pe.top&&(j?V.left+V.width>pe.left+1:V.left<pe.left+pe.width-1)&&(k(L,P),L=P),pe=V));L<P&&k(L,P),K.forEach(Z=>{var ne;return(ne=Z.parentNode)==null?void 0:ne.removeChild(Z)})}if(!h){for(P=0;P<R.length;P++)if(D=R[P],u||!D.nextSibling||D.nextSibling.nodeType!==3)if(s&&!c){for(B=document.createElement("span"),B.style.whiteSpace="nowrap";D.firstChild;)B.appendChild(D.firstChild);D.replaceWith(B)}else D.replaceWith(...D.childNodes);else F=D.nextSibling,F&&F.nodeType===3&&(F.textContent=(D.textContent||"")+(F.textContent||""),D.remove());R.length=0,S.normalize()}this.lines.push(...x),this.words.push(...R),this.chars.push(...b)}),l&&this[l]&&this.masks.push(...this[l].map(S=>{let T=S.cloneNode();return S.replaceWith(T),T.appendChild(S),S.className&&(T.className=S.className.trim().split(" ").map(b=>b+"-mask").join(" ")),T.style.overflow="clip",T.style.verticalAlign="top",T}))),this.isSplit=!0,$a&&c&&a&&$a.addEventListener("loadingdone",this._split),(_=o&&o(this))&&_.totalTime&&(this._data.anim=M?_.totalTime(M):_),c&&a&&this.elements.forEach((S,T)=>{d[T].width=S.offsetWidth,y&&y.observe(S)})}),this}kill(){let{obs:e,t}=this._data;e&&e.disconnect(),clearTimeout(t),$a?.removeEventListener("loadingdone",this._split)}revert(){var e,t;if(this.isSplit){let{orig:n,anim:i}=this._data;this.kill(),n.forEach(Um),this.chars.length=this.words.length=this.lines.length=n.length=this.masks.length=0,this.isSplit=!1,i&&(this._data.animTime=i.totalTime(),i.revert()),(t=(e=this.vars).onRevert)==null||t.call(e,this)}return this}static create(e,t){return new zm(e,t)}static register(e){Ka=Ka||e||window.gsap,Ka&&(Ja=Ka.utils.toArray,Dh=Ka.core.context||Dh),!Nh&&window.innerWidth>0&&($a=document.fonts,Nh=!0)}};km.version="3.15.1";var Pl=km;var Sg=0,vf=1,wg=2;var xf=1,Tg=2,or=3,Vi=0,Mn=1,Pi=2,Or=0,Vs=1,js=2,yf=3,Mf=4,Eg=5,as=100,Rg=101,Cg=102,Pg=103,Ig=104,Lg=200,Dg=201,Ng=202,Bg=203,nc=204,ic=205,Ug=206,Og=207,Fg=208,Hg=209,kg=210,zg=211,Vg=212,Gg=213,Wg=214,yc=0,Mc=1,bc=2,Gs=3,Sc=4,wc=5,Tc=6,Ec=7,bf=0,Xg=1,qg=2,Fr=0,Yg=1,Zg=2,Kg=3,ar=4,$g=5,Jg=6,jg=7,Af="attached",Qg="detached",Sf=300,Qs=301,eo=302,Rc=303,Cc=304,CA=306,er=1e3,ji=1001,Yo=1002,xn=1003,Pc=1004;var to=1005;var fn=1006,ia=1007;var Wi=1008;var Ar=1009,wf=1010,Tf=1011,ra=1012,Ic=1013,hs=1014,Ii=1015,sa=1016,Lc=1017,Dc=1018,no=1020,Ef=35902,Rf=1021,Cf=1022,_i=1023,Pf=1024,If=1025,zs=1026,Ws=1027,oa=1028,Nc=1029,Lf=1030,Bc=1031;var Uc=1033,PA=33776,IA=33777,LA=33778,DA=33779,Oc=35840,Fc=35841,Hc=35842,kc=35843,zc=36196,Vc=37492,Gc=37496,Wc=37808,Xc=37809,qc=37810,Yc=37811,Zc=37812,Kc=37813,$c=37814,Jc=37815,jc=37816,Qc=37817,eu=37818,tu=37819,nu=37820,iu=37821,NA=36492,ru=36494,su=36495,Df=36283,ou=36284,au=36285,Au=36286;var Xs=2300,qs=2301,tc=2302,lf=2400,cf=2401,uf=2402,e_=2500;var Nf=0,BA=1,aa=2,t_=3200,n_=3201;var Bf=0,i_=1,Hr="",bt="srgb",yn="srgb-linear",AA="linear",St="srgb";var ks=7680;var hf=519,r_=512,s_=513,o_=514,Uf=515,a_=516,A_=517,l_=518,c_=519,rc=35044;var Of="300 es",Qi=2e3,lA=2001;var Cr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vm=1234567,oA=Math.PI/180,Ys=180/Math.PI;function zi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function at(r,e,t){return Math.max(e,Math.min(t,r))}function Ff(r,e){return(r%e+e)%e}function bx(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Sx(r,e,t){return r!==e?(t-r)/(e-r):0}function aA(r,e,t){return(1-t)*r+t*e}function wx(r,e,t,n){return aA(r,e,1-Math.exp(-t*n))}function Tx(r,e=1){return e-Math.abs(Ff(r,e*2)-e)}function Ex(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Rx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Cx(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Px(r,e){return r+Math.random()*(e-r)}function Ix(r){return r*(.5-Math.random())}function Lx(r){r!==void 0&&(Vm=r);let e=Vm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dx(r){return r*oA}function Nx(r){return r*Ys}function Bx(r){return(r&r-1)===0&&r!==0}function Ux(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ox(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Fx(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),A=o(t/2),l=s((e+n)/2),c=o((e+n)/2),u=s((e-n)/2),h=o((e-n)/2),f=s((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":r.set(a*c,A*u,A*h,a*l);break;case"YZY":r.set(A*h,a*c,A*u,a*l);break;case"ZXZ":r.set(A*u,A*h,a*c,a*l);break;case"XZX":r.set(a*c,A*m,A*f,a*l);break;case"YXY":r.set(A*f,a*c,A*m,a*l);break;case"ZYZ":r.set(A*m,A*f,a*c,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ki(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Mt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Dt={DEG2RAD:oA,RAD2DEG:Ys,generateUUID:zi,clamp:at,euclideanModulo:Ff,mapLinear:bx,inverseLerp:Sx,lerp:aA,damp:wx,pingpong:Tx,smoothstep:Ex,smootherstep:Rx,randInt:Cx,randFloat:Px,randFloatSpread:Ix,seededRandom:Lx,degToRad:Dx,radToDeg:Nx,isPowerOfTwo:Bx,ceilPowerOfTwo:Ux,floorPowerOfTwo:Ox,setQuaternionFromProperEuler:Fx,normalize:Mt,denormalize:ki},st=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class r{constructor(e,t,n,i,s,o,a,A,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,A,l)}set(e,t,n,i,s,o,a,A,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=A,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],f=n[5],m=n[8],g=i[0],p=i[3],d=i[6],M=i[1],y=i[4],_=i[7],S=i[2],T=i[5],b=i[8];return s[0]=o*g+a*M+A*S,s[3]=o*p+a*y+A*T,s[6]=o*d+a*_+A*b,s[1]=l*g+c*M+u*S,s[4]=l*p+c*y+u*T,s[7]=l*d+c*_+u*b,s[2]=h*g+f*M+m*S,s[5]=h*p+f*y+m*T,s[8]=h*d+f*_+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-n*s*c+n*a*A+i*s*l-i*o*A}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8],u=c*o-a*l,h=a*A-c*s,f=l*s-o*A,m=t*u+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(i*l-c*n)*g,e[2]=(a*n-i*o)*g,e[3]=h*g,e[4]=(c*t-i*A)*g,e[5]=(i*s-a*t)*g,e[6]=f*g,e[7]=(n*A-l*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let A=Math.cos(s),l=Math.sin(s);return this.set(n*A,n*l,-n*(A*o+l*a)+o+e,-i*l,i*A,-i*(-l*o+A*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uh.makeScale(e,t)),this}rotate(e){return this.premultiply(Uh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uh=new Je;function Hf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Zo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function u_(){let r=Zo("canvas");return r.style.display="block",r}var Gm={};function fs(r){r in Gm||(Gm[r]=!0,console.warn(r))}function h_(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function f_(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function d_(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Wm=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xm=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hx(){let r={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(i.r=qo(i.r),i.g=qo(i.g),i.b=qo(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hr?AA:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[yn]:{primaries:e,whitePoint:n,transfer:AA,toXYZ:Wm,fromXYZ:Xm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Wm,fromXYZ:Xm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),r}var ct=Hx();function Rr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Do,sc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Do===void 0&&(Do=Zo("canvas")),Do.width=e.width,Do.height=e.height;let n=Do.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Do}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Rr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rr(t[n]/255)*255):t[n]=Rr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kx=0,Ko=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Oh(i[o].image)):s.push(Oh(i[o]))}else s=Oh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Oh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?sc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zx=0,dn=class r extends Cr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=ji,i=ji,s=fn,o=Wi,a=_i,A=Ar,l=r.DEFAULT_ANISOTROPY,c=Hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=zi(),this.name="",this.source=new Ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=A,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Sf;dn.DEFAULT_ANISOTROPY=1;var pt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,A=e.elements,l=A[0],c=A[4],u=A[8],h=A[1],f=A[5],m=A[9],g=A[2],p=A[6],d=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+g)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,S=(d+1)/2,T=(c+h)/4,b=(u+g)/4,R=(m+p)/4;return y>_&&y>S?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=b/n):_>S?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=T/i,s=R/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=b/s,i=R/s),this.set(n,i,s,t),this}let M=Math.sqrt((p-m)*(p-m)+(u-g)*(u-g)+(h-c)*(h-c));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-g)/M,this.z=(h-c)/M,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends Cr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new dn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ko(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tr=class extends oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cA=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let A=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o+0],f=s[o+1],m=s[o+2],g=s[o+3];if(a===0){e[t+0]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=m,e[t+3]=g;return}if(u!==g||A!==h||l!==f||c!==m){let p=1-a,d=A*h+l*f+c*m+u*g,M=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let S=Math.sqrt(y),T=Math.atan2(S,d*M);p=Math.sin(p*T)/S,a=Math.sin(a*T)/S}let _=a*M;if(A=A*p+h*_,l=l*p+f*_,c=c*p+m*_,u=u*p+g*_,p===1-a){let S=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=S,l*=S,c*=S,u*=S}}e[t]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],A=n[i+1],l=n[i+2],c=n[i+3],u=s[o],h=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+c*u+A*f-l*h,e[t+1]=A*m+c*h+l*u-a*f,e[t+2]=l*m+c*f+a*h-A*u,e[t+3]=c*m-a*u-A*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,A=Math.sin,l=a(n/2),c=a(i/2),u=a(s/2),h=A(n/2),f=A(i/2),m=A(s/2);switch(o){case"XYZ":this._x=h*c*u+l*f*m,this._y=l*f*u-h*c*m,this._z=l*c*m+h*f*u,this._w=l*c*u-h*f*m;break;case"YXZ":this._x=h*c*u+l*f*m,this._y=l*f*u-h*c*m,this._z=l*c*m-h*f*u,this._w=l*c*u+h*f*m;break;case"ZXY":this._x=h*c*u-l*f*m,this._y=l*f*u+h*c*m,this._z=l*c*m+h*f*u,this._w=l*c*u-h*f*m;break;case"ZYX":this._x=h*c*u-l*f*m,this._y=l*f*u+h*c*m,this._z=l*c*m-h*f*u,this._w=l*c*u+h*f*m;break;case"YZX":this._x=h*c*u+l*f*m,this._y=l*f*u+h*c*m,this._z=l*c*m-h*f*u,this._w=l*c*u-h*f*m;break;case"XZY":this._x=h*c*u-l*f*m,this._y=l*f*u-h*c*m,this._z=l*c*m+h*f*u,this._w=l*c*u+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],A=t[9],l=t[2],c=t[6],u=t[10],h=n+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-A)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-A)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(A+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(A+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,A=t._y,l=t._z,c=t._w;return this._x=n*c+o*a+i*l-s*A,this._y=i*c+o*A+s*a-n*l,this._z=s*c+o*l+n*A-i*a,this._w=o*c-n*a-i*A-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let A=1-a*a;if(A<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(A),c=Math.atan2(l,a),u=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,A=e.w,l=2*(o*i-a*n),c=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+A*l+o*u-a*c,this.y=n+A*c+a*l-s*u,this.z=i+A*u+s*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,A=t.z;return this.x=i*A-s*a,this.y=s*o-n*A,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fh.copy(this).projectOnVector(e),this.sub(Fh)}reflect(e){return this.sub(Fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fh=new G,qm=new Ci,on=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Oi):Oi.fromBufferAttribute(s,o),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Il.copy(n.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ja),Ll.subVectors(this.max,ja),No.subVectors(e.a,ja),Bo.subVectors(e.b,ja),Uo.subVectors(e.c,ja),es.subVectors(Bo,No),ts.subVectors(Uo,Bo),Us.subVectors(No,Uo);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Us.z,Us.y,es.z,0,-es.x,ts.z,0,-ts.x,Us.z,0,-Us.x,-es.y,es.x,0,-ts.y,ts.x,0,-Us.y,Us.x,0];return!Hh(t,No,Bo,Uo,Ll)||(t=[1,0,0,0,1,0,0,0,1],!Hh(t,No,Bo,Uo,Ll))?!1:(Dl.crossVectors(es,ts),t=[Dl.x,Dl.y,Dl.z],Hh(t,No,Bo,Uo,Ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yr=[new G,new G,new G,new G,new G,new G,new G,new G],Oi=new G,Il=new on,No=new G,Bo=new G,Uo=new G,es=new G,ts=new G,Us=new G,ja=new G,Ll=new G,Dl=new G,Os=new G;function Hh(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Os.fromArray(r,s);let a=i.x*Math.abs(Os.x)+i.y*Math.abs(Os.y)+i.z*Math.abs(Os.z),A=e.dot(Os),l=t.dot(Os),c=n.dot(Os);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>a)return!1}return!0}var Vx=new on,Qa=new G,kh=new G,ti=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vx.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);let t=Qa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Qa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(kh)),this.expandByPoint(Qa.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mr=new G,zh=new G,Nl=new G,ns=new G,Vh=new G,Bl=new G,Gh=new G,Zs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mr.copy(this.origin).addScaledVector(this.direction,t),Mr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){zh.copy(e).add(t).multiplyScalar(.5),Nl.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(zh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Nl),a=ns.dot(this.direction),A=-ns.dot(Nl),l=ns.lengthSq(),c=Math.abs(1-o*o),u,h,f,m;if(c>0)if(u=o*A-a,h=o*a-A,m=s*c,u>=0)if(h>=-m)if(h<=m){let g=1/c;u*=g,h*=g,f=u*(u+o*h+2*a)+h*(o*u+h+2*A)+l}else h=s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;else h=-s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;else h<=-m?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-A),s),f=-u*u+h*(h+2*A)+l):h<=m?(u=0,h=Math.min(Math.max(-s,-A),s),f=h*(h+2*A)+l):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-A),s),f=-u*u+h*(h+2*A)+l);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(zh).addScaledVector(Nl,h),f}intersectSphere(e,t){Mr.subVectors(e.center,this.origin);let n=Mr.dot(this.direction),i=Mr.dot(Mr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-h.z)*u,A=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,A=(e.min.z-h.z)*u),n>A||a>i)||((a>n||n!==n)&&(n=a),(A<i||i!==i)&&(i=A),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mr)!==null}intersectTriangle(e,t,n,i,s){Vh.subVectors(t,e),Bl.subVectors(n,e),Gh.crossVectors(Vh,Bl);let o=this.direction.dot(Gh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let A=a*this.direction.dot(Bl.crossVectors(ns,Bl));if(A<0)return null;let l=a*this.direction.dot(Vh.cross(ns));if(l<0||A+l>o)return null;let c=-a*ns.dot(Gh);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class r{constructor(e,t,n,i,s,o,a,A,l,c,u,h,f,m,g,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,A,l,c,u,h,f,m,g,p)}set(e,t,n,i,s,o,a,A,l,c,u,h,f,m,g,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=s,d[5]=o,d[9]=a,d[13]=A,d[2]=l,d[6]=c,d[10]=u,d[14]=h,d[3]=f,d[7]=m,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Oo.setFromMatrixColumn(e,0).length(),s=1/Oo.setFromMatrixColumn(e,1).length(),o=1/Oo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=o*c,f=o*u,m=a*c,g=a*u;t[0]=A*c,t[4]=-A*u,t[8]=l,t[1]=f+m*l,t[5]=h-g*l,t[9]=-a*A,t[2]=g-h*l,t[6]=m+f*l,t[10]=o*A}else if(e.order==="YXZ"){let h=A*c,f=A*u,m=l*c,g=l*u;t[0]=h+g*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*c,t[9]=-a,t[2]=f*a-m,t[6]=g+h*a,t[10]=o*A}else if(e.order==="ZXY"){let h=A*c,f=A*u,m=l*c,g=l*u;t[0]=h-g*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*c,t[9]=g-h*a,t[2]=-o*l,t[6]=a,t[10]=o*A}else if(e.order==="ZYX"){let h=o*c,f=o*u,m=a*c,g=a*u;t[0]=A*c,t[4]=m*l-f,t[8]=h*l+g,t[1]=A*u,t[5]=g*l+h,t[9]=f*l-m,t[2]=-l,t[6]=a*A,t[10]=o*A}else if(e.order==="YZX"){let h=o*A,f=o*l,m=a*A,g=a*l;t[0]=A*c,t[4]=g-h*u,t[8]=m*u+f,t[1]=u,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=f*u+m,t[10]=h-g*u}else if(e.order==="XZY"){let h=o*A,f=o*l,m=a*A,g=a*l;t[0]=A*c,t[4]=-u,t[8]=l*c,t[1]=h*u+g,t[5]=o*c,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*c,t[10]=g*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gx,e,Wx)}lookAt(e,t,n){let i=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),is.crossVectors(n,di),is.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),is.crossVectors(n,di)),is.normalize(),Ul.crossVectors(di,is),i[0]=is.x,i[4]=Ul.x,i[8]=di.x,i[1]=is.y,i[5]=Ul.y,i[9]=di.y,i[2]=is.z,i[6]=Ul.z,i[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],f=n[13],m=n[2],g=n[6],p=n[10],d=n[14],M=n[3],y=n[7],_=n[11],S=n[15],T=i[0],b=i[4],R=i[8],x=i[12],v=i[1],C=i[5],P=i[9],D=i[13],B=i[2],F=i[6],N=i[10],k=i[14],O=i[3],K=i[7],L=i[11],j=i[15];return s[0]=o*T+a*v+A*B+l*O,s[4]=o*b+a*C+A*F+l*K,s[8]=o*R+a*P+A*N+l*L,s[12]=o*x+a*D+A*k+l*j,s[1]=c*T+u*v+h*B+f*O,s[5]=c*b+u*C+h*F+f*K,s[9]=c*R+u*P+h*N+f*L,s[13]=c*x+u*D+h*k+f*j,s[2]=m*T+g*v+p*B+d*O,s[6]=m*b+g*C+p*F+d*K,s[10]=m*R+g*P+p*N+d*L,s[14]=m*x+g*D+p*k+d*j,s[3]=M*T+y*v+_*B+S*O,s[7]=M*b+y*C+_*F+S*K,s[11]=M*R+y*P+_*N+S*L,s[15]=M*x+y*D+_*k+S*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],A=e[9],l=e[13],c=e[2],u=e[6],h=e[10],f=e[14],m=e[3],g=e[7],p=e[11],d=e[15];return m*(+s*A*u-i*l*u-s*a*h+n*l*h+i*a*f-n*A*f)+g*(+t*A*f-t*l*h+s*o*h-i*o*f+i*l*c-s*A*c)+p*(+t*l*u-t*a*f-s*o*u+n*o*f+s*a*c-n*l*c)+d*(-i*a*c-t*A*u+t*a*h+i*o*u-n*o*h+n*A*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8],u=e[9],h=e[10],f=e[11],m=e[12],g=e[13],p=e[14],d=e[15],M=u*p*l-g*h*l+g*A*f-a*p*f-u*A*d+a*h*d,y=m*h*l-c*p*l-m*A*f+o*p*f+c*A*d-o*h*d,_=c*g*l-m*u*l+m*a*f-o*g*f-c*a*d+o*u*d,S=m*u*A-c*g*A-m*a*h+o*g*h+c*a*p-o*u*p,T=t*M+n*y+i*_+s*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/T;return e[0]=M*b,e[1]=(g*h*s-u*p*s-g*i*f+n*p*f+u*i*d-n*h*d)*b,e[2]=(a*p*s-g*A*s+g*i*l-n*p*l-a*i*d+n*A*d)*b,e[3]=(u*A*s-a*h*s-u*i*l+n*h*l+a*i*f-n*A*f)*b,e[4]=y*b,e[5]=(c*p*s-m*h*s+m*i*f-t*p*f-c*i*d+t*h*d)*b,e[6]=(m*A*s-o*p*s-m*i*l+t*p*l+o*i*d-t*A*d)*b,e[7]=(o*h*s-c*A*s+c*i*l-t*h*l-o*i*f+t*A*f)*b,e[8]=_*b,e[9]=(m*u*s-c*g*s-m*n*f+t*g*f+c*n*d-t*u*d)*b,e[10]=(o*g*s-m*a*s+m*n*l-t*g*l-o*n*d+t*a*d)*b,e[11]=(c*a*s-o*u*s-c*n*l+t*u*l+o*n*f-t*a*f)*b,e[12]=S*b,e[13]=(c*g*i-m*u*i+m*n*h-t*g*h-c*n*p+t*u*p)*b,e[14]=(m*a*i-o*g*i-m*n*A+t*g*A+o*n*p-t*a*p)*b,e[15]=(o*u*i-c*a*i+c*n*A-t*u*A-o*n*h+t*a*h)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,A=e.z,l=s*o,c=s*a;return this.set(l*o+n,l*a-i*A,l*A+i*a,0,l*a+i*A,c*a+n,c*A-i*o,0,l*A-i*a,c*A+i*o,s*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,A=t._w,l=s+s,c=o+o,u=a+a,h=s*l,f=s*c,m=s*u,g=o*c,p=o*u,d=a*u,M=A*l,y=A*c,_=A*u,S=n.x,T=n.y,b=n.z;return i[0]=(1-(g+d))*S,i[1]=(f+_)*S,i[2]=(m-y)*S,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(h+d))*T,i[6]=(p+M)*T,i[7]=0,i[8]=(m+y)*b,i[9]=(p-M)*b,i[10]=(1-(h+g))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Oo.set(i[0],i[1],i[2]).length(),o=Oo.set(i[4],i[5],i[6]).length(),a=Oo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Fi.copy(this);let l=1/s,c=1/o,u=1/a;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=c,Fi.elements[5]*=c,Fi.elements[6]*=c,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,t.setFromRotationMatrix(Fi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Qi){let A=this.elements,l=2*s/(t-e),c=2*s/(n-i),u=(t+e)/(t-e),h=(n+i)/(n-i),f,m;if(a===Qi)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===lA)f=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=u,A[12]=0,A[1]=0,A[5]=c,A[9]=h,A[13]=0,A[2]=0,A[6]=0,A[10]=f,A[14]=m,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Qi){let A=this.elements,l=1/(t-e),c=1/(n-i),u=1/(o-s),h=(t+e)*l,f=(n+i)*c,m,g;if(a===Qi)m=(o+s)*u,g=-2*u;else if(a===lA)m=s*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=2*l,A[4]=0,A[8]=0,A[12]=-h,A[1]=0,A[5]=2*c,A[9]=0,A[13]=-f,A[2]=0,A[6]=0,A[10]=g,A[14]=-m,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Oo=new G,Fi=new $e,Gx=new G(0,0,0),Wx=new G(1,1,1),is=new G,Ul=new G,di=new G,Ym=new $e,Zm=new Ci,Gi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],A=i[1],l=i[5],c=i[9],u=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(A,s));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(A,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ym.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ym,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zm.setFromEuler(this),this.setFromQuaternion(Zm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var uA=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xx=0,Km=new G,Fo=new Ci,br=new $e,Ol=new G,eA=new G,qx=new G,Yx=new Ci,$m=new G(1,0,0),Jm=new G(0,1,0),jm=new G(0,0,1),Qm={type:"added"},Zx={type:"removed"},Ho={type:"childadded",child:null},Wh={type:"childremoved",child:null},Ut=class r extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new G,t=new Gi,n=new Ci,i=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new Je}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uA,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fo.setFromAxisAngle(e,t),this.quaternion.multiply(Fo),this}rotateOnWorldAxis(e,t){return Fo.setFromAxisAngle(e,t),this.quaternion.premultiply(Fo),this}rotateX(e){return this.rotateOnAxis($m,e)}rotateY(e){return this.rotateOnAxis(Jm,e)}rotateZ(e){return this.rotateOnAxis(jm,e)}translateOnAxis(e,t){return Km.copy(e).applyQuaternion(this.quaternion),this.position.add(Km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($m,e)}translateY(e){return this.translateOnAxis(Jm,e)}translateZ(e){return this.translateOnAxis(jm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ol.copy(e):Ol.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),eA.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(eA,Ol,this.up):br.lookAt(Ol,eA,this.up),this.quaternion.setFromRotationMatrix(br),i&&(br.extractRotation(i.matrixWorld),Fo.setFromRotationMatrix(br),this.quaternion.premultiply(Fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qm),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zx),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qm),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eA,e,qx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eA,Yx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];s(e.shapes,u)}else s(e.shapes,A)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,l=this.material.length;A<l;A++)a.push(s(e.materials,this.material[A]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];i.animations.push(s(e.animations,A))}}if(t){let a=o(e.geometries),A=o(e.materials),l=o(e.textures),c=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let A=[];for(let l in a){let c=a[l];delete c.metadata,A.push(c)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ut.DEFAULT_UP=new G(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=new G,Sr=new G,Xh=new G,wr=new G,ko=new G,zo=new G,eg=new G,qh=new G,Yh=new G,Zh=new G,Kh=new pt,$h=new pt,Jh=new pt,os=class r{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hi.subVectors(e,t),i.cross(Hi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Hi.subVectors(i,t),Sr.subVectors(n,t),Xh.subVectors(e,t);let o=Hi.dot(Hi),a=Hi.dot(Sr),A=Hi.dot(Xh),l=Sr.dot(Sr),c=Sr.dot(Xh),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,f=(l*A-a*c)*h,m=(o*c-a*A)*h;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(e,t,n,i,s,o,a,A){return this.getBarycoord(e,t,n,i,wr)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(s,wr.x),A.addScaledVector(o,wr.y),A.addScaledVector(a,wr.z),A)}static getInterpolatedAttribute(e,t,n,i,s,o){return Kh.setScalar(0),$h.setScalar(0),Jh.setScalar(0),Kh.fromBufferAttribute(e,t),$h.fromBufferAttribute(e,n),Jh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Kh,s.x),o.addScaledVector($h,s.y),o.addScaledVector(Jh,s.z),o}static isFrontFacing(e,t,n,i){return Hi.subVectors(n,t),Sr.subVectors(e,t),Hi.cross(Sr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),Hi.cross(Sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;ko.subVectors(i,n),zo.subVectors(s,n),qh.subVectors(e,n);let A=ko.dot(qh),l=zo.dot(qh);if(A<=0&&l<=0)return t.copy(n);Yh.subVectors(e,i);let c=ko.dot(Yh),u=zo.dot(Yh);if(c>=0&&u<=c)return t.copy(i);let h=A*u-c*l;if(h<=0&&A>=0&&c<=0)return o=A/(A-c),t.copy(n).addScaledVector(ko,o);Zh.subVectors(e,s);let f=ko.dot(Zh),m=zo.dot(Zh);if(m>=0&&f<=m)return t.copy(s);let g=f*l-A*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(zo,a);let p=c*m-f*u;if(p<=0&&u-c>=0&&f-m>=0)return eg.subVectors(s,i),a=(u-c)/(u-c+(f-m)),t.copy(i).addScaledVector(eg,a);let d=1/(p+g+h);return o=g*d,a=h*d,t.copy(n).addScaledVector(ko,o).addScaledVector(zo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},p_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function jh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=Ff(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=jh(o,s,e+1/3),this.g=jh(o,s,e),this.b=jh(o,s,e-1/3)}return ct.toWorkingColorSpace(this,i),this}setStyle(e,t=bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=p_[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}copyLinearToSRGB(e){return this.r=qo(e.r),this.g=qo(e.g),this.b=qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return ct.fromWorkingColorSpace(Ln.copy(this),e),Math.round(at(Ln.r*255,0,255))*65536+Math.round(at(Ln.g*255,0,255))*256+Math.round(at(Ln.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Ln.copy(this),t);let n=Ln.r,i=Ln.g,s=Ln.b,o=Math.max(n,i,s),a=Math.min(n,i,s),A,l,c=(a+o)/2;if(a===o)A=0,l=0;else{let u=o-a;switch(l=c<=.5?u/(o+a):u/(2-o-a),o){case n:A=(i-s)/u+(i<s?6:0);break;case i:A=(s-n)/u+2;break;case s:A=(n-i)/u+4;break}A/=6}return e.h=A,e.s=l,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=bt){ct.fromWorkingColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,i=Ln.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Fl);let n=aA(rs.h,Fl.h,t),i=aA(rs.s,Fl.s,t),s=aA(rs.l,Fl.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Xe;Xe.NAMES=p_;var Kx=0,ni=class extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Vs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ic&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let A=s[a];delete A.metadata,o.push(A)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mi=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new G,Hl=new st,$x=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$x++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var hA=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fA=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vn=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jx=0,Ri=new $e,Qh=new Ut,Vo=new G,pi=new on,tA=new on,hn=new G,an=class r extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hf(e)?fA:hA)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return Qh.lookAt(e),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vo).negate(),this.translate(Vo.x,Vo.y,Vo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];tA.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(pi.min,tA.min),pi.expandByPoint(hn),hn.addVectors(pi.max,tA.max),pi.expandByPoint(hn)):(pi.expandByPoint(tA.min),pi.expandByPoint(tA.max))}pi.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)hn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(hn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],A=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)hn.fromBufferAttribute(a,l),A&&(Vo.fromBufferAttribute(e,l),hn.add(Vo)),i=Math.max(i,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],A=[];for(let R=0;R<n.count;R++)a[R]=new G,A[R]=new G;let l=new G,c=new G,u=new G,h=new st,f=new st,m=new st,g=new G,p=new G;function d(R,x,v){l.fromBufferAttribute(n,R),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,v),h.fromBufferAttribute(s,R),f.fromBufferAttribute(s,x),m.fromBufferAttribute(s,v),c.sub(l),u.sub(l),f.sub(h),m.sub(h);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(C),a[R].add(g),a[x].add(g),a[v].add(g),A[R].add(p),A[x].add(p),A[v].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,x=M.length;R<x;++R){let v=M[R],C=v.start,P=v.count;for(let D=C,B=C+P;D<B;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new G,_=new G,S=new G,T=new G;function b(R){S.fromBufferAttribute(i,R),T.copy(S);let x=a[R];y.copy(x),y.sub(S.multiplyScalar(S.dot(x))).normalize(),_.crossVectors(T,x);let C=_.dot(A[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,x=M.length;R<x;++R){let v=M[R],C=v.start,P=v.count;for(let D=C,B=C+P;D<B;D+=3)b(e.getX(D+0)),b(e.getX(D+1)),b(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new G,s=new G,o=new G,a=new G,A=new G,l=new G,c=new G,u=new G;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),g=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),c.subVectors(o,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,m),A.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(c),A.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,A.x,A.y,A.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,A){let l=a.array,c=a.itemSize,u=a.normalized,h=new l.constructor(A.length*c),f=0,m=0;for(let g=0,p=A.length;g<p;g++){a.isInterleavedBufferAttribute?f=A[g]*a.data.stride+a.offset:f=A[g]*c;for(let d=0;d<c;d++)h[m++]=l[f++]}return new wt(h,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let A=i[a],l=e(A,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let A=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],f=e(h,n);A.push(f)}t.morphAttributes[a]=A}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let l=n[A];e.data.attributes[A]=l.toJSON(e.data)}let i={},s=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];c.push(f.toJSON(e.data))}c.length>0&&(i[A]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,f=u.length;h<f;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tg=new $e,Fs=new Zs,kl=new ti,ng=new G,zl=new G,Vl=new G,Gl=new G,ef=new G,Wl=new G,ig=new G,Xl=new G,At=class extends Ut{constructor(e=new an,t=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Wl.set(0,0,0);for(let A=0,l=s.length;A<l;A++){let c=a[A],u=s[A];c!==0&&(ef.fromBufferAttribute(u,e),o?Wl.addScaledVector(ef,c):Wl.addScaledVector(ef.sub(t),c))}t.add(Wl)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(s),Fs.copy(e.ray).recast(e.near),!(kl.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(kl,ng)===null||Fs.origin.distanceToSquared(ng)>(e.far-e.near)**2))&&(tg.copy(s).invert(),Fs.copy(e.ray).applyMatrix4(tg),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,A=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=h.length;m<g;m++){let p=h[m],d=o[p.materialIndex],M=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,S=y;_<S;_+=3){let T=a.getX(_),b=a.getX(_+1),R=a.getX(_+2);i=ql(this,d,e,n,l,c,u,T,b,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=m,d=g;p<d;p+=3){let M=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);i=ql(this,o,e,n,l,c,u,M,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(A!==void 0)if(Array.isArray(o))for(let m=0,g=h.length;m<g;m++){let p=h[m],d=o[p.materialIndex],M=Math.max(p.start,f.start),y=Math.min(A.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,S=y;_<S;_+=3){let T=_,b=_+1,R=_+2;i=ql(this,d,e,n,l,c,u,T,b,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(A.count,f.start+f.count);for(let p=m,d=g;p<d;p+=3){let M=p,y=p+1,_=p+2;i=ql(this,o,e,n,l,c,u,M,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function jx(r,e,t,n,i,s,o,a){let A;if(e.side===Mn?A=n.intersectTriangle(o,s,i,!0,a):A=n.intersectTriangle(i,s,o,e.side===Vi,a),A===null)return null;Xl.copy(a),Xl.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Xl);return l<t.near||l>t.far?null:{distance:l,point:Xl.clone(),object:r}}function ql(r,e,t,n,i,s,o,a,A,l){r.getVertexPosition(a,zl),r.getVertexPosition(A,Vl),r.getVertexPosition(l,Gl);let c=jx(r,e,t,n,zl,Vl,Gl,ig);if(c){let u=new G;os.getBarycoord(ig,zl,Vl,Gl,u),i&&(c.uv=os.getInterpolatedAttribute(i,a,A,l,u,new st)),s&&(c.uv1=os.getInterpolatedAttribute(s,a,A,l,u,new st)),o&&(c.normal=os.getInterpolatedAttribute(o,a,A,l,u,new G),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:A,c:l,normal:new G,materialIndex:0};os.getNormal(zl,Vl,Gl,h.normal),c.face=h,c.barycoord=u}return c}var As=class r extends an{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let A=[],l=[],c=[],u=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(A),this.setAttribute("position",new vn(l,3)),this.setAttribute("normal",new vn(c,3)),this.setAttribute("uv",new vn(u,2));function m(g,p,d,M,y,_,S,T,b,R,x){let v=_/b,C=S/R,P=_/2,D=S/2,B=T/2,F=b+1,N=R+1,k=0,O=0,K=new G;for(let L=0;L<N;L++){let j=L*C-D;for(let ae=0;ae<F;ae++){let pe=ae*v-P;K[g]=pe*M,K[p]=j*y,K[d]=B,l.push(K.x,K.y,K.z),K[g]=0,K[p]=0,K[d]=T>0?1:-1,c.push(K.x,K.y,K.z),u.push(ae/b),u.push(1-L/R),k+=1}}for(let L=0;L<R;L++)for(let j=0;j<b;j++){let ae=h+j+F*L,pe=h+j+F*(L+1),V=h+(j+1)+F*(L+1),Z=h+(j+1)+F*L;A.push(ae,pe,Z),A.push(pe,V,Z),O+=6}a.addGroup(f,O,x),f+=O,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function io(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Dn(r){let e={};for(let t=0;t<r.length;t++){let n=io(r[t]);for(let i in n)e[i]=n[i]}return e}function Qx(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function kf(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var m_={clone:io,merge:Dn},ey=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ty=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ey,this.fragmentShader=ty,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=Qx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},dA=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new G,rg=new st,sg=new st,jt=class extends dA{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oA*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(oA*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,rg,sg),t.subVectors(sg,rg)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oA*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/A,t-=o.offsetY*n/l,i*=o.width/A,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Go=-90,Wo=1,Ac=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new jt(Go,Wo,e,t);i.layers=this.layers,this.add(i);let s=new jt(Go,Wo,e,t);s.layers=this.layers,this.add(s);let o=new jt(Go,Wo,e,t);o.layers=this.layers,this.add(o);let a=new jt(Go,Wo,e,t);a.layers=this.layers,this.add(a);let A=new jt(Go,Wo,e,t);A.layers=this.layers,this.add(A);let l=new jt(Go,Wo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,A]=t;for(let l of t)this.remove(l);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===lA)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,A,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,A),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(u,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pA=class extends dn{constructor(e,t,n,i,s,o,a,A,l,c){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,n,i,s,o,a,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new pA(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new As(5,5,5),s=new Xn({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Or});s.uniforms.tEquirect.value=t;let o=new At(i,s),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=fn),new Ac(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Qt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),d=this._getHandJoint(l,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(A.matrix.fromArray(s.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,s.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(s.linearVelocity)):A.hasLinearVelocity=!1,s.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(s.angularVelocity)):A.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return a!==null&&(a.visible=i!==null),A!==null&&(A.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var qn=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wn=new G,jo=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ki(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var og=new G,ag=new pt,Ag=new pt,iy=new G,lg=new $e,Yl=new G,tf=new ti,cg=new $e,nf=new Zs,mA=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Af,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yl),this.boundingBox.expandByPoint(Yl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yl),this.boundingSphere.expandByPoint(Yl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tf.copy(this.boundingSphere),tf.applyMatrix4(i),e.ray.intersectsSphere(tf)!==!1&&(cg.copy(i).invert(),nf.copy(e.ray).applyMatrix4(cg),!(this.boundingBox!==null&&nf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Af?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ag.fromBufferAttribute(i.attributes.skinIndex,e),Ag.fromBufferAttribute(i.attributes.skinWeight,e),og.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Ag.getComponent(s);if(o!==0){let a=ag.getComponent(s);lg.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(iy.copy(og).applyMatrix4(lg),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Qo=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ks=class extends dn{constructor(e=null,t=1,n=1,i,s,o,a,A,l=xn,c=xn,u,h){super(null,o,a,A,l,c,i,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ug=new $e,ry=new $e,gA=class r{constructor(e=[],t=[]){this.uuid=zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:ry;ug.multiplyMatrices(a,t[s]),ug.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ks(t,e,e,_i,Ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Qo),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ls=class extends wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xo=new $e,hg=new $e,Zl=[],fg=new on,sy=new $e,nA=new At,iA=new ti,_A=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xo),fg.copy(e.boundingBox).applyMatrix4(Xo),this.boundingBox.union(fg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xo),iA.copy(e.boundingSphere).applyMatrix4(Xo),this.boundingSphere.union(iA)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(nA.geometry=this.geometry,nA.material=this.material,nA.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),iA.copy(this.boundingSphere),iA.applyMatrix4(n),e.ray.intersectsSphere(iA)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Xo),hg.multiplyMatrices(n,Xo),nA.matrixWorld=hg,nA.raycast(e,Zl);for(let o=0,a=Zl.length;o<a;o++){let A=Zl[o];A.instanceId=s,A.object=this,t.push(A)}Zl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(i*this.count),i,this.count,oa,Ii));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,A=i*e;s[A]=a,s.set(n,A+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rf=new G,oy=new G,ay=new Je,Ji=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=rf.subVectors(n,t).cross(oy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ay.getNormalMatrix(e),i=this.coplanarPoint(rf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new ti,Kl=new G,ea=class{constructor(e=new Ji,t=new Ji,n=new Ji,i=new Ji,s=new Ji,o=new Ji){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qi){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],A=i[3],l=i[4],c=i[5],u=i[6],h=i[7],f=i[8],m=i[9],g=i[10],p=i[11],d=i[12],M=i[13],y=i[14],_=i[15];if(n[0].setComponents(A-s,h-l,p-f,_-d).normalize(),n[1].setComponents(A+s,h+l,p+f,_+d).normalize(),n[2].setComponents(A+o,h+c,p+m,_+M).normalize(),n[3].setComponents(A-o,h-c,p-m,_-M).normalize(),n[4].setComponents(A-a,h-u,p-g,_-y).normalize(),t===Qi)n[5].setComponents(A+a,h+u,p+g,_+y).normalize();else if(t===lA)n[5].setComponents(a,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Kl.x=i.normal.x>0?e.max.x:e.min.x,Kl.y=i.normal.y>0?e.max.y:e.min.y,Kl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class extends ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cc=new G,uc=new G,dg=new $e,rA=new Zs,$l=new ti,sf=new G,pg=new G,$s=class extends Ut{constructor(e=new an,t=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)cc.fromBufferAttribute(t,i-1),uc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=cc.distanceTo(uc);e.setAttribute("lineDistance",new vn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(i),$l.radius+=s,e.ray.intersectsSphere($l)===!1)return;dg.copy(i).invert(),rA.copy(e.ray).applyMatrix4(dg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),A=a*a,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=f,p=m-1;g<p;g+=l){let d=c.getX(g),M=c.getX(g+1),y=Jl(this,e,rA,A,d,M,g);y&&t.push(y)}if(this.isLineLoop){let g=c.getX(m-1),p=c.getX(f),d=Jl(this,e,rA,A,g,p,m-1);d&&t.push(d)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=f,p=m-1;g<p;g+=l){let d=Jl(this,e,rA,A,g,g+1,g);d&&t.push(d)}if(this.isLineLoop){let g=Jl(this,e,rA,A,m-1,f,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Jl(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(cc.fromBufferAttribute(a,i),uc.fromBufferAttribute(a,s),t.distanceSqToSegment(cc,uc,sf,pg)>n)return;sf.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(sf);if(!(l<e.near||l>e.far))return{distance:l,point:pg.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var mg=new G,gg=new G,cs=class extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)mg.fromBufferAttribute(t,i),gg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mg.distanceTo(gg);e.setAttribute("lineDistance",new vn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vA=class extends $s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ta=class extends ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_g=new $e,ff=new Zs,jl=new ti,Ql=new G,Ir=class extends Ut{constructor(e=new an,t=new ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(i),jl.radius+=s,e.ray.intersectsSphere(jl)===!1)return;_g.copy(i).invert(),ff.copy(e.ray).applyMatrix4(_g);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),A=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=h,g=f;m<g;m++){let p=l.getX(m);Ql.fromBufferAttribute(u,p),vg(Ql,p,A,i,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=h,g=f;m<g;m++)Ql.fromBufferAttribute(u,m),vg(Ql,m,A,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function vg(r,e,t,n,i,s,o){let a=ff.distanceSqToPoint(r);if(a<t){let A=new G;ff.closestPointToPoint(r,A),A.applyMatrix4(n);let l=i.ray.origin.distanceTo(A);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xA=class extends dn{constructor(e,t,n,i,s,o,a,A,l,c=zs){if(c!==zs&&c!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===zs&&(n=hs),n===void 0&&c===Ws&&(n=no),super(null,i,s,o,a,A,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:xn,this.minFilter=A!==void 0?A:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ko(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var yA=class r extends an{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),A=Math.floor(i),l=a+1,c=A+1,u=e/a,h=t/A,f=[],m=[],g=[],p=[];for(let d=0;d<c;d++){let M=d*h-o;for(let y=0;y<l;y++){let _=y*u-s;m.push(_,-M,0),g.push(0,0,1),p.push(y/a),p.push(1-d/A)}}for(let d=0;d<A;d++)for(let M=0;M<a;M++){let y=M+l*d,_=M+l*(d+1),S=M+1+l*(d+1),T=M+1+l*d;f.push(y,_,T),f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new vn(m,3)),this.setAttribute("normal",new vn(g,3)),this.setAttribute("uv",new vn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var ii=class extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bf,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ri=class extends ii{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hc=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ec(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Ay(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ly(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function xg(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let A=0;A!==e;++A)i[o++]=r[a+A]}return i}function g_(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Lr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let A=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends Lr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lf,endingEnd:lf}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],A=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case cf:s=e,a=2*t-n;break;case uf:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case cf:o=e,A=2*n-t;break;case uf:o=1,A=n+i[1]-i[0];break;default:o=e-1,A=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(A-n),this._offsetPrev=s*c,this._offsetNext=o*c}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),g=m*m,p=g*m,d=-h*p+2*h*g-h*m,M=(1+h)*p+(-1.5-2*h)*g+(-.5+h)*m+1,y=(-1-f)*p+(1.5+f)*g+.5*m,_=f*p-f*g;for(let S=0;S!==a;++S)s[S]=d*o[c+S]+M*o[l+S]+y*o[A+S]+_*o[u+S];return s}},pc=class extends Lr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==a;++h)s[h]=o[l+h]*u+o[A+h]*c;return s}},mc=class extends Lr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ec(t,this.TimeBufferType),this.values=ec(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ec(e.times,Array),values:ec(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,A),e=!1;break}if(o!==null&&o>A){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,A,o),e=!1;break}o=A}if(i!==void 0&&Ay(i))for(let a=0,A=i.length;a!==A;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===tc,s=e.length-1,o=1;for(let a=1;a<s;++a){let A=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(i)A=!0;else{let u=a*n,h=u-n,f=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[h+m]||g!==t[f+m]){A=!0;break}}}if(A){if(a!==o){e[o]=e[a];let u=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,A=o*n,l=0;l!==n;++l)t[A+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=qs;var Dr=class extends gi{constructor(e,t,n){super(e,t,n)}};Dr.prototype.ValueTypeName="bool";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=Xs;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var MA=class extends gi{};MA.prototype.ValueTypeName="color";var nr=class extends gi{};nr.prototype.ValueTypeName="number";var gc=class extends Lr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Ci.slerpFlat(s,0,o,l-a,o,l,A);return s}},ir=class extends gi{InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends gi{constructor(e,t,n){super(e,t,n)}};Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=Xs;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends gi{};rr.prototype.ValueTypeName="vector";var bA=class{constructor(e="",t=-1,n=[],i=e_){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(uy(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(gi.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let A=[],l=[];A.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let c=ly(A);A=xg(A,1,c),l=xg(l,1,c),!i&&A[0]===0&&(A.push(s),l.push(l[0])),o.push(new nr(".morphTargetInfluences["+t[a].name+"]",A,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,A=e.length;a<A;a++){let l=e[a],c=l.name.match(s);if(c&&c.length>1){let u=c[1],h=i[u];h||(i[u]=h=[]),h.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,h,f,m,g){if(f.length!==0){let p=[],d=[];g_(f,p,d,m),p.length!==0&&g.push(new u(h,p,d))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,A=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},m;for(m=0;m<h.length;m++)if(h[m].morphTargets)for(let g=0;g<h[m].morphTargets.length;g++)f[h[m].morphTargets[g]]=-1;for(let g in f){let p=[],d=[];for(let M=0;M!==h[m].morphTargets.length;++M){let y=h[m];p.push(y.time),d.push(y.morphTarget===g?1:0)}i.push(new nr(".morphTargetInfluence["+g+"]",p,d))}A=f.length*o}else{let f=".bones["+t[u].name+"]";n(rr,f+".position",h,"pos",i),n(ir,f+".quaternion",h,"rot",i),n(rr,f+".scale",h,"scl",i)}}return i.length===0?null:new this(s,A,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function cy(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return nr;case"vector":case"vector2":case"vector3":case"vector4":return rr;case"color":return MA;case"quaternion":return ir;case"bool":case"boolean":return Dr;case"string":return Nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function uy(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=cy(r.type);if(r.times===void 0){let t=[],n=[];g_(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Er={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},_c=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,A,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,o,a),s=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null}}},__=new _c,sr=class{constructor(e){this.manager=e!==void 0?e:__,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr={},df=class extends Error{constructor(e,t){super(e),this.response=t}},na=class extends sr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Er.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Tr[e]!==void 0){Tr[e].push({onLoad:t,onProgress:n,onError:i});return}Tr[e]=[],Tr[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,A=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=Tr[e],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,m=f!==0,g=0,p=new ReadableStream({start(d){M();function M(){u.read().then(({done:y,value:_})=>{if(y)d.close();else{g+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:f});for(let T=0,b=c.length;T<b;T++){let R=c[T];R.onProgress&&R.onProgress(S)}d.enqueue(_),M()}},y=>{d.error(y)})}}});return new Response(p)}else throw new df(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(A){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Er.add(e,l);let c=Tr[e];delete Tr[e];for(let u=0,h=c.length;u<h;u++){let f=c[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let c=Tr[e];if(c===void 0)throw this.manager.itemError(e),l;delete Tr[e];for(let u=0,h=c.length;u<h;u++){let f=c[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var vc=class extends sr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Er.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Zo("img");function A(){c(),Er.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){c(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){a.removeEventListener("load",A,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var SA=class extends sr{constructor(e){super(e)}load(e,t,n,i){let s=new dn,o=new vc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},us=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Br=class extends us{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},of=new $e,yg=new G,Mg=new G,wA=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yg.setFromMatrixPosition(e.matrixWorld),t.position.copy(yg),Mg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mg),t.updateMatrixWorld(),of.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pf=class extends wA{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ys*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},TA=class extends us{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new pf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bg=new $e,sA=new G,af=new G,mf=class extends wA{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),sA.setFromMatrixPosition(e.matrixWorld),n.position.copy(sA),af.copy(n.position),af.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(af),n.updateMatrixWorld(),i.makeTranslation(-sA.x,-sA.y,-sA.z),bg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bg)}},Js=class extends us{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yn=class extends dA{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,A=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=c*this.view.offsetY,A=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,A,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gf=class extends wA{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yt=class extends us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new gf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},EA=class extends us{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ur=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var RA=class extends sr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Er.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let A=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Er.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Er.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Er.add(e,A),s.manager.itemStart(e)}};var xc=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var zf="\\[\\]\\.:\\/",hy=new RegExp("["+zf+"]","g"),Vf="[^"+zf+"]",fy="[^"+zf.replace("\\.","")+"]",dy=/((?:WC+[\/:])*)/.source.replace("WC",Vf),py=/(WCOD+)?/.source.replace("WCOD",fy),my=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vf),gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vf),_y=new RegExp("^"+dy+py+my+gy+"$"),vy=["material","materials","bones","map"],_f=class{constructor(e,t,n){let i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hy,"")}static parseTrackName(e){let t=_y.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);vy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let A=n(a.children);if(A)return A}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=_f;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UT=new Float32Array(1);function Gf(r,e,t,n){let i=xy(n);switch(t){case Rf:return r*e;case Pf:return r*e;case If:return r*e*2;case oa:return r*e/i.components*i.byteLength;case Nc:return r*e/i.components*i.byteLength;case Lf:return r*e*2/i.components*i.byteLength;case Bc:return r*e*2/i.components*i.byteLength;case Cf:return r*e*3/i.components*i.byteLength;case _i:return r*e*4/i.components*i.byteLength;case Uc:return r*e*4/i.components*i.byteLength;case PA:case IA:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case LA:case DA:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fc:case kc:return Math.max(r,16)*Math.max(e,8)/4;case Oc:case Hc:return Math.max(r,8)*Math.max(e,8)/2;case zc:case Vc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Gc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case qc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case $c:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case jc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case eu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case tu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case nu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case iu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case NA:case ru:case su:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Df:case ou:return Math.ceil(r/4)*Math.ceil(e/4)*8;case au:case Au:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xy(r){switch(r){case Ar:case wf:return{byteLength:1,components:1};case ra:case Tf:case sa:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case hs:case Ic:case Ii:return{byteLength:4,components:1};case Ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function V_(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function My(r){let e=new WeakMap;function t(a,A){let l=a.array,c=a.usage,u=l.byteLength,h=r.createBuffer();r.bindBuffer(A,h),r.bufferData(A,l,c),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,A,l){let c=A.array,u=A.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,c);else{u.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<u.length;f++){let m=u[h],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++h,u[h]=g)}u.length=h+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];r.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}A.clearUpdateRanges()}A.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let A=e.get(a);A&&(r.deleteBuffer(A.buffer),e.delete(a))}function o(a,A){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,A));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,A),l.version=a.version}}return{get:i,remove:s,update:o}}var by=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sy=`#ifdef USE_ALPHAHASH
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
#endif`,wy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ty=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ry=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cy=`#ifdef USE_AOMAP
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
#endif`,Py=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iy=`#ifdef USE_BATCHING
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
#endif`,Ly=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ny=`vec3 objectNormal = vec3( normal );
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
} // validated`,Uy=`#ifdef USE_IRIDESCENCE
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qy=`#define PI 3.141592653589793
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
} // validated`,Yy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zy=`vec3 transformedNormal = objectNormal;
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
#endif`,Ky=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$y=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qy="gl_FragColor = linearToOutputTexel( gl_FragColor );",eM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tM=`#ifdef USE_ENVMAP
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
#endif`,nM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iM=`#ifdef USE_ENVMAP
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
#endif`,rM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sM=`#ifdef USE_ENVMAP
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
#endif`,oM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,aM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,AM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cM=`#ifdef USE_GRADIENTMAP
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
}`,uM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dM=`uniform bool receiveShadow;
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
#endif`,pM=`#ifdef USE_ENVMAP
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
#endif`,mM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_M=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vM=`varying vec3 vViewPosition;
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
#endif`,yM=`struct PhysicalMaterial {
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
}`,MM=`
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
#endif`,bM=`#if defined( RE_IndirectDiffuse )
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
#endif`,SM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,CM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LM=`#if defined( USE_POINTS_UV )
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
#endif`,DM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UM=`#if defined( USE_MORPHCOLORS )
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
#endif`,FM=`#ifdef USE_MORPHTARGETS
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
#endif`,HM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,VM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,XM=`#ifdef USE_NORMALMAP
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
#endif`,qM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,YM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$M=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,JM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ob=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ab=`float getShadowMask() {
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
}`,Ab=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lb=`#ifdef USE_SKINNING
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
#endif`,cb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ub=`#ifdef USE_SKINNING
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
#endif`,hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,db=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mb=`#ifdef USE_TRANSMISSION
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
#endif`,gb=`#ifdef USE_TRANSMISSION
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bb=`uniform sampler2D t2D;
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
}`,Sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`#include <common>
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
}`,Cb=`#if DEPTH_PACKING == 3200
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
}`,Pb=`#define DISTANCE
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
}`,Ib=`#define DISTANCE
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Db=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nb=`uniform float scale;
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
}`,Ub=`#include <common>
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
}`,Fb=`#define LAMBERT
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
}`,Hb=`#define LAMBERT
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
}`,kb=`#define MATCAP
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
}`,zb=`#define MATCAP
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
}`,Vb=`#define NORMAL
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
}`,Gb=`#define NORMAL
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
}`,Wb=`#define PHONG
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
}`,Xb=`#define PHONG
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
}`,qb=`#define STANDARD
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
}`,Yb=`#define STANDARD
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
}`,Zb=`#define TOON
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
}`,Kb=`#define TOON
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
}`,$b=`uniform float size;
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
}`,Jb=`uniform vec3 diffuse;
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
}`,jb=`#include <common>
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
}`,Qb=`uniform vec3 color;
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
}`,eS=`uniform float rotation;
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
}`,tS=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:by,alphahash_pars_fragment:Sy,alphamap_fragment:wy,alphamap_pars_fragment:Ty,alphatest_fragment:Ey,alphatest_pars_fragment:Ry,aomap_fragment:Cy,aomap_pars_fragment:Py,batching_pars_vertex:Iy,batching_vertex:Ly,begin_vertex:Dy,beginnormal_vertex:Ny,bsdfs:By,iridescence_fragment:Uy,bumpmap_pars_fragment:Oy,clipping_planes_fragment:Fy,clipping_planes_pars_fragment:Hy,clipping_planes_pars_vertex:ky,clipping_planes_vertex:zy,color_fragment:Vy,color_pars_fragment:Gy,color_pars_vertex:Wy,color_vertex:Xy,common:qy,cube_uv_reflection_fragment:Yy,defaultnormal_vertex:Zy,displacementmap_pars_vertex:Ky,displacementmap_vertex:$y,emissivemap_fragment:Jy,emissivemap_pars_fragment:jy,colorspace_fragment:Qy,colorspace_pars_fragment:eM,envmap_fragment:tM,envmap_common_pars_fragment:nM,envmap_pars_fragment:iM,envmap_pars_vertex:rM,envmap_physical_pars_fragment:pM,envmap_vertex:sM,fog_vertex:oM,fog_pars_vertex:aM,fog_fragment:AM,fog_pars_fragment:lM,gradientmap_pars_fragment:cM,lightmap_pars_fragment:uM,lights_lambert_fragment:hM,lights_lambert_pars_fragment:fM,lights_pars_begin:dM,lights_toon_fragment:mM,lights_toon_pars_fragment:gM,lights_phong_fragment:_M,lights_phong_pars_fragment:vM,lights_physical_fragment:xM,lights_physical_pars_fragment:yM,lights_fragment_begin:MM,lights_fragment_maps:bM,lights_fragment_end:SM,logdepthbuf_fragment:wM,logdepthbuf_pars_fragment:TM,logdepthbuf_pars_vertex:EM,logdepthbuf_vertex:RM,map_fragment:CM,map_pars_fragment:PM,map_particle_fragment:IM,map_particle_pars_fragment:LM,metalnessmap_fragment:DM,metalnessmap_pars_fragment:NM,morphinstance_vertex:BM,morphcolor_vertex:UM,morphnormal_vertex:OM,morphtarget_pars_vertex:FM,morphtarget_vertex:HM,normal_fragment_begin:kM,normal_fragment_maps:zM,normal_pars_fragment:VM,normal_pars_vertex:GM,normal_vertex:WM,normalmap_pars_fragment:XM,clearcoat_normal_fragment_begin:qM,clearcoat_normal_fragment_maps:YM,clearcoat_pars_fragment:ZM,iridescence_pars_fragment:KM,opaque_fragment:$M,packing:JM,premultiplied_alpha_fragment:jM,project_vertex:QM,dithering_fragment:eb,dithering_pars_fragment:tb,roughnessmap_fragment:nb,roughnessmap_pars_fragment:ib,shadowmap_pars_fragment:rb,shadowmap_pars_vertex:sb,shadowmap_vertex:ob,shadowmask_pars_fragment:ab,skinbase_vertex:Ab,skinning_pars_vertex:lb,skinning_vertex:cb,skinnormal_vertex:ub,specularmap_fragment:hb,specularmap_pars_fragment:fb,tonemapping_fragment:db,tonemapping_pars_fragment:pb,transmission_fragment:mb,transmission_pars_fragment:gb,uv_pars_fragment:_b,uv_pars_vertex:vb,uv_vertex:xb,worldpos_vertex:yb,background_vert:Mb,background_frag:bb,backgroundCube_vert:Sb,backgroundCube_frag:wb,cube_vert:Tb,cube_frag:Eb,depth_vert:Rb,depth_frag:Cb,distanceRGBA_vert:Pb,distanceRGBA_frag:Ib,equirect_vert:Lb,equirect_frag:Db,linedashed_vert:Nb,linedashed_frag:Bb,meshbasic_vert:Ub,meshbasic_frag:Ob,meshlambert_vert:Fb,meshlambert_frag:Hb,meshmatcap_vert:kb,meshmatcap_frag:zb,meshnormal_vert:Vb,meshnormal_frag:Gb,meshphong_vert:Wb,meshphong_frag:Xb,meshphysical_vert:qb,meshphysical_frag:Yb,meshtoon_vert:Zb,meshtoon_frag:Kb,points_vert:$b,points_frag:Jb,shadow_vert:jb,shadow_frag:Qb,sprite_vert:eS,sprite_frag:tS},xe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},lr={basic:{uniforms:Dn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Dn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Dn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Dn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Dn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Dn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Dn([xe.points,xe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Dn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Dn([xe.common,xe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Dn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Dn([xe.sprite,xe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Dn([xe.common,xe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Dn([xe.lights,xe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};lr.physical={uniforms:Dn([lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var lu={r:0,b:0,g:0},ro=new Gi,nS=new $e;function iS(r,e,t,n,i,s,o){let a=new Xe(0),A=s===!0?0:1,l,c,u=null,h=0,f=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function g(y){let _=!1,S=m(y);S===null?d(a,A):S&&S.isColor&&(d(S,1),_=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(y,_){let S=m(_);S&&(S.isCubeTexture||S.mapping===CA)?(c===void 0&&(c=new At(new As(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:io(lr.backgroundCube.uniforms),vertexShader:lr.backgroundCube.vertexShader,fragmentShader:lr.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ro.copy(_.backgroundRotation),ro.x*=-1,ro.y*=-1,ro.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nS.makeRotationFromEuler(ro)),c.material.toneMapped=ct.getTransfer(S.colorSpace)!==St,(u!==S||h!==S.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new At(new yA(2,2),new Xn({name:"BackgroundMaterial",uniforms:io(lr.background.uniforms),vertexShader:lr.background.vertexShader,fragmentShader:lr.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ct.getTransfer(S.colorSpace)!==St,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,_){y.getRGB(lu,kf(r)),n.buffers.color.setClear(lu.r,lu.g,lu.b,_,o)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),A=_,d(a,A)},getClearAlpha:function(){return A},setClearAlpha:function(y){A=y,d(a,A)},render:g,addToRenderList:p,dispose:M}}function rS(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(v,C,P,D,B){let F=!1,N=u(D,P,C);s!==N&&(s=N,l(s.object)),F=f(v,D,P,B),F&&m(v,D,P,B),B!==null&&e.update(B,r.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(v,C,P,D),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function A(){return r.createVertexArray()}function l(v){return r.bindVertexArray(v)}function c(v){return r.deleteVertexArray(v)}function u(v,C,P){let D=P.wireframe===!0,B=n[v.id];B===void 0&&(B={},n[v.id]=B);let F=B[C.id];F===void 0&&(F={},B[C.id]=F);let N=F[D];return N===void 0&&(N=h(A()),F[D]=N),N}function h(v){let C=[],P=[],D=[];for(let B=0;B<t;B++)C[B]=0,P[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,C,P,D){let B=s.attributes,F=C.attributes,N=0,k=P.getAttributes();for(let O in k)if(k[O].location>=0){let L=B[O],j=F[O];if(j===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),L===void 0||L.attribute!==j||j&&L.data!==j.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function m(v,C,P,D){let B={},F=C.attributes,N=0,k=P.getAttributes();for(let O in k)if(k[O].location>=0){let L=F[O];L===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(L=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(L=v.instanceColor));let j={};j.attribute=L,L&&L.data&&(j.data=L.data),B[O]=j,N++}s.attributes=B,s.attributesNum=N,s.index=D}function g(){let v=s.newAttributes;for(let C=0,P=v.length;C<P;C++)v[C]=0}function p(v){d(v,0)}function d(v,C){let P=s.newAttributes,D=s.enabledAttributes,B=s.attributeDivisors;P[v]=1,D[v]===0&&(r.enableVertexAttribArray(v),D[v]=1),B[v]!==C&&(r.vertexAttribDivisor(v,C),B[v]=C)}function M(){let v=s.newAttributes,C=s.enabledAttributes;for(let P=0,D=C.length;P<D;P++)C[P]!==v[P]&&(r.disableVertexAttribArray(P),C[P]=0)}function y(v,C,P,D,B,F,N){N===!0?r.vertexAttribIPointer(v,C,P,B,F):r.vertexAttribPointer(v,C,P,D,B,F)}function _(v,C,P,D){g();let B=D.attributes,F=P.getAttributes(),N=C.defaultAttributeValues;for(let k in F){let O=F[k];if(O.location>=0){let K=B[k];if(K===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){let L=K.normalized,j=K.itemSize,ae=e.get(K);if(ae===void 0)continue;let pe=ae.buffer,V=ae.type,Z=ae.bytesPerElement,ne=V===r.INT||V===r.UNSIGNED_INT||K.gpuType===Ic;if(K.isInterleavedBufferAttribute){let re=K.data,ve=re.stride,Ne=K.offset;if(re.isInstancedInterleavedBuffer){for(let Te=0;Te<O.locationSize;Te++)d(O.location+Te,re.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Te=0;Te<O.locationSize;Te++)p(O.location+Te);r.bindBuffer(r.ARRAY_BUFFER,pe);for(let Te=0;Te<O.locationSize;Te++)y(O.location+Te,j/O.locationSize,V,L,ve*Z,(Ne+j/O.locationSize*Te)*Z,ne)}else{if(K.isInstancedBufferAttribute){for(let re=0;re<O.locationSize;re++)d(O.location+re,K.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let re=0;re<O.locationSize;re++)p(O.location+re);r.bindBuffer(r.ARRAY_BUFFER,pe);for(let re=0;re<O.locationSize;re++)y(O.location+re,j/O.locationSize,V,L,j*Z,j/O.locationSize*re*Z,ne)}}else if(N!==void 0){let L=N[k];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv(O.location,L);break;case 3:r.vertexAttrib3fv(O.location,L);break;case 4:r.vertexAttrib4fv(O.location,L);break;default:r.vertexAttrib1fv(O.location,L)}}}}M()}function S(){R();for(let v in n){let C=n[v];for(let P in C){let D=C[P];for(let B in D)c(D[B].object),delete D[B];delete C[P]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let P in C){let D=C[P];for(let B in D)c(D[B].object),delete D[B];delete C[P]}delete n[v.id]}function b(v){for(let C in n){let P=n[C];if(P[v.id]===void 0)continue;let D=P[v.id];for(let B in D)c(D[B].object),delete D[B];delete P[v.id]}}function R(){x(),o=!0,s!==i&&(s=i,l(s.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:x,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:p,disableUnusedAttributes:M}}function sS(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let m=0;m<u;m++)f+=c[m];t.update(f,n,1)}function A(l,c,u,h){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],c[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=c[g]*h[g];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=A}function oS(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==_i&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let R=b===sa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Ar&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ii&&!R)}function A(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=A(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),d=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:S,maxSamples:T}}function aS(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Ji,a=new Je,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||i;return i=h,n=u.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let m=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,d=r.get(u);if(!i||m===null||m.length===0||s&&!p)s?c(null):l();else{let M=s?0:n,y=M*4,_=d.clippingState||null;A.value=_,_=c(m,h,y,f);for(let S=0;S!==y;++S)_[S]=t[S];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,h,f,m){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=A.value,m!==!0||p===null){let d=f+g*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,_=f;y!==g;++y,_+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}A.value=p,A.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function AS(r){let e=new WeakMap;function t(o,a){return a===Rc?o.mapping=Qs:a===Cc&&(o.mapping=eo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rc||a===Cc)if(e.has(o)){let A=e.get(o).texture;return t(A,o.mapping)}else{let A=o.image;if(A&&A.height>0){let l=new lc(A.height);return l.fromEquirectangularTexture(r,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let A=e.get(a);A!==void 0&&(e.delete(a),A.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var la=4,v_=[.125,.215,.35,.446,.526,.582],ao=20,Wf=new Yn,x_=new Xe,Xf=null,qf=0,Yf=0,Zf=!1,oo=(1+Math.sqrt(5))/2,Aa=1/oo,y_=[new G(-oo,Aa,0),new G(oo,Aa,0),new G(-Aa,0,oo),new G(Aa,0,oo),new G(0,oo,-Aa),new G(0,oo,Aa),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],lS=new G,ua=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=lS}=s;Xf=this._renderer.getRenderTarget(),qf=this._renderer.getActiveCubeFace(),Yf=this._renderer.getActiveMipmapLevel(),Zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let A=this._allocateTargets();return A.depthBuffer=!0,this._sceneToCubeUV(e,n,i,A,a),t>0&&this._blur(A,0,0,t),this._applyPMREM(A),this._cleanup(A),A}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xf,qf,Yf),this._renderer.xr.enabled=Zf,e.scissorTest=!1,cu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xf=this._renderer.getRenderTarget(),qf=this._renderer.getActiveCubeFace(),Yf=this._renderer.getActiveMipmapLevel(),Zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:sa,format:_i,colorSpace:yn,depthBuffer:!1},i=M_(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=M_(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cS(s)),this._blurMaterial=uS(s,e,t)}return i}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Wf)}_sceneToCubeUV(e,t,n,i,s){let A=new jt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(x_),u.toneMapping=Fr,u.autoClear=!1;let m=new mi({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new At(new As,m),p=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,p=!0):(m.color.copy(x_),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(A.up.set(0,l[M],0),A.position.set(s.x,s.y,s.z),A.lookAt(s.x+c[M],s.y,s.z)):y===1?(A.up.set(0,0,l[M]),A.position.set(s.x,s.y,s.z),A.lookAt(s.x,s.y+c[M],s.z)):(A.up.set(0,l[M],0),A.position.set(s.x,s.y,s.z),A.lookAt(s.x,s.y,s.z+c[M]));let _=this._cubeSize;cu(i,y*_,M>2?_:0,_,_),u.setRenderTarget(i),p&&u.render(g,A),u.render(e,A)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Qs||e.mapping===eo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=S_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=b_());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let A=this._cubeSize;cu(t,0,0,3*A,2*A),n.setRenderTarget(t),n.render(o,Wf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=y_[(i-s-1)%y_.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let A=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new At(this._lodPlanes[i],l),h=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ao-1),g=s/m,p=isFinite(s)?1+Math.floor(c*g):ao;p>ao&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ao}`);let d=[],M=0;for(let b=0;b<ao;++b){let R=b/g,x=Math.exp(-R*R/2);d.push(x),b===0?M+=x:b<p&&(M+=2*x)}for(let b=0;b<d.length;b++)d[b]=d[b]/M;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:y}=this;h.dTheta.value=m,h.mipInt.value=y-n;let _=this._sizeLods[i],S=3*_*(i>y-la?i-y+la:0),T=4*(this._cubeSize-_);cu(t,S,T,3*_,2*_),A.setRenderTarget(t),A.render(u,Wf)}};function cS(r){let e=[],t=[],n=[],i=r,s=r-la+1+v_.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let A=1/a;o>r-la?A=v_[o-r+la-1]:o===0&&(A=0),n.push(A);let l=1/(a-2),c=-l,u=1+l,h=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,m=6,g=3,p=2,d=1,M=new Float32Array(g*m*f),y=new Float32Array(p*m*f),_=new Float32Array(d*m*f);for(let T=0;T<f;T++){let b=T%3*2/3-1,R=T>2?0:-1,x=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];M.set(x,g*m*T),y.set(h,p*m*T);let v=[T,T,T,T,T,T];_.set(v,d*m*T)}let S=new an;S.setAttribute("position",new wt(M,g)),S.setAttribute("uv",new wt(y,p)),S.setAttribute("faceIndex",new wt(_,d)),e.push(S),i>la&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function M_(r,e,t){let n=new tr(r,e,t);return n.texture.mapping=CA,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cu(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function uS(r,e,t){let n=new Float32Array(ao),i=new G(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:ao,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:rd(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function b_(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rd(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function S_(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function rd(){return`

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
	`}function hS(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let A=a.mapping,l=A===Rc||A===Cc,c=A===Qs||A===eo;if(l||c){let u=e.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new ua(r)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||c&&f&&i(f)?(t===null&&(t=new ua(r)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let A=0,l=6;for(let c=0;c<l;c++)a[c]!==void 0&&A++;return A===l}function s(a){let A=a.target;A.removeEventListener("dispose",s);let l=e.get(A);l!==void 0&&(e.delete(A),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function fS(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function dS(r,e,t,n){let i={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete i[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function A(u){let h=u.attributes;for(let f in h)e.update(h[f],r.ARRAY_BUFFER)}function l(u){let h=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let M=f.array;g=f.version;for(let y=0,_=M.length;y<_;y+=3){let S=M[y+0],T=M[y+1],b=M[y+2];h.push(S,T,T,b,b,S)}}else if(m!==void 0){let M=m.array;g=m.version;for(let y=0,_=M.length/3-1;y<_;y+=3){let S=y+0,T=y+1,b=y+2;h.push(S,T,T,b,b,S)}}else return;let p=new(Hf(h)?fA:hA)(h,1);p.version=g;let d=s.get(u);d&&e.remove(d),s.set(u,p)}function c(u){let h=s.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:A,getWireframeAttribute:c}}function pS(r,e,t){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function A(h,f){r.drawElements(n,f,s,h*o),t.update(f,n,1)}function l(h,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,h*o,m),t.update(f,n,m))}function c(h,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,m);let p=0;for(let d=0;d<m;d++)p+=f[d];t.update(p,n,1)}function u(h,f,m,g){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)l(h[d]/o,f[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,g,0,m);let d=0;for(let M=0;M<m;M++)d+=f[M]*g[M];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=A,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function mS(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function gS(r,e,t){let n=new WeakMap,i=new pt;function s(o,a,A){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(a);if(h===void 0||h.count!==u){let x=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",x)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*S*4*u),b=new cA(T,_,S,u);b.type=Ii,b.needsUpdate=!0;let R=y*4;for(let v=0;v<u;v++){let C=p[v],P=d[v],D=M[v],B=_*S*4*v;for(let F=0;F<C.count;F++){let N=F*R;f===!0&&(i.fromBufferAttribute(C,F),T[B+N+0]=i.x,T[B+N+1]=i.y,T[B+N+2]=i.z,T[B+N+3]=0),m===!0&&(i.fromBufferAttribute(P,F),T[B+N+4]=i.x,T[B+N+5]=i.y,T[B+N+6]=i.z,T[B+N+7]=0),g===!0&&(i.fromBufferAttribute(D,F),T[B+N+8]=i.x,T[B+N+9]=i.y,T[B+N+10]=i.z,T[B+N+11]=D.itemSize===4?i.w:1)}}h={count:u,texture:b,size:new st(_,S)},n.set(a,h),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let m=a.morphTargetsRelative?1:1-f;A.getUniforms().setValue(r,"morphTargetBaseInfluence",m),A.getUniforms().setValue(r,"morphTargetInfluences",l)}A.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),A.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function _S(r,e,t,n){let i=new WeakMap;function s(A){let l=n.render.frame,c=A.geometry,u=e.get(A,c);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),A.isInstancedMesh&&(A.hasEventListener("dispose",a)===!1&&A.addEventListener("dispose",a),i.get(A)!==l&&(t.update(A.instanceMatrix,r.ARRAY_BUFFER),A.instanceColor!==null&&t.update(A.instanceColor,r.ARRAY_BUFFER),i.set(A,l))),A.isSkinnedMesh){let h=A.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return u}function o(){i=new WeakMap}function a(A){let l=A.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var G_=new dn,w_=new xA(1,1),W_=new cA,X_=new ac,q_=new pA,T_=[],E_=[],R_=new Float32Array(16),C_=new Float32Array(9),P_=new Float32Array(4);function ha(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=T_[i];if(s===void 0&&(s=new Float32Array(i),T_[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function An(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function ln(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function hu(r,e){let t=E_[e];t===void 0&&(t=new Int32Array(e),E_[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function vS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function xS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;r.uniform2fv(this.addr,e),ln(t,e)}}function yS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;r.uniform3fv(this.addr,e),ln(t,e)}}function MS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;r.uniform4fv(this.addr,e),ln(t,e)}}function bS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(An(t,n))return;P_.set(n),r.uniformMatrix2fv(this.addr,!1,P_),ln(t,n)}}function SS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(An(t,n))return;C_.set(n),r.uniformMatrix3fv(this.addr,!1,C_),ln(t,n)}}function wS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(An(t,n))return;R_.set(n),r.uniformMatrix4fv(this.addr,!1,R_),ln(t,n)}}function TS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ES(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;r.uniform2iv(this.addr,e),ln(t,e)}}function RS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;r.uniform3iv(this.addr,e),ln(t,e)}}function CS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;r.uniform4iv(this.addr,e),ln(t,e)}}function PS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function IS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;r.uniform2uiv(this.addr,e),ln(t,e)}}function LS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;r.uniform3uiv(this.addr,e),ln(t,e)}}function DS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;r.uniform4uiv(this.addr,e),ln(t,e)}}function NS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(w_.compareFunction=Uf,s=w_):s=G_,t.setTexture2D(e||s,i)}function BS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||X_,i)}function US(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||q_,i)}function OS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||W_,i)}function FS(r){switch(r){case 5126:return vS;case 35664:return xS;case 35665:return yS;case 35666:return MS;case 35674:return bS;case 35675:return SS;case 35676:return wS;case 5124:case 35670:return TS;case 35667:case 35671:return ES;case 35668:case 35672:return RS;case 35669:case 35673:return CS;case 5125:return PS;case 36294:return IS;case 36295:return LS;case 36296:return DS;case 35678:case 36198:case 36298:case 36306:case 35682:return NS;case 35679:case 36299:case 36307:return BS;case 35680:case 36300:case 36308:case 36293:return US;case 36289:case 36303:case 36311:case 36292:return OS}}function HS(r,e){r.uniform1fv(this.addr,e)}function kS(r,e){let t=ha(e,this.size,2);r.uniform2fv(this.addr,t)}function zS(r,e){let t=ha(e,this.size,3);r.uniform3fv(this.addr,t)}function VS(r,e){let t=ha(e,this.size,4);r.uniform4fv(this.addr,t)}function GS(r,e){let t=ha(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function WS(r,e){let t=ha(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function XS(r,e){let t=ha(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function qS(r,e){r.uniform1iv(this.addr,e)}function YS(r,e){r.uniform2iv(this.addr,e)}function ZS(r,e){r.uniform3iv(this.addr,e)}function KS(r,e){r.uniform4iv(this.addr,e)}function $S(r,e){r.uniform1uiv(this.addr,e)}function JS(r,e){r.uniform2uiv(this.addr,e)}function jS(r,e){r.uniform3uiv(this.addr,e)}function QS(r,e){r.uniform4uiv(this.addr,e)}function ew(r,e,t){let n=this.cache,i=e.length,s=hu(t,i);An(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||G_,s[o])}function tw(r,e,t){let n=this.cache,i=e.length,s=hu(t,i);An(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||X_,s[o])}function nw(r,e,t){let n=this.cache,i=e.length,s=hu(t,i);An(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||q_,s[o])}function iw(r,e,t){let n=this.cache,i=e.length,s=hu(t,i);An(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||W_,s[o])}function rw(r){switch(r){case 5126:return HS;case 35664:return kS;case 35665:return zS;case 35666:return VS;case 35674:return GS;case 35675:return WS;case 35676:return XS;case 5124:case 35670:return qS;case 35667:case 35671:return YS;case 35668:case 35672:return ZS;case 35669:case 35673:return KS;case 5125:return $S;case 36294:return JS;case 36295:return jS;case 36296:return QS;case 35678:case 36198:case 36298:case 36306:case 35682:return ew;case 35679:case 36299:case 36307:return tw;case 35680:case 36300:case 36308:case 36293:return nw;case 36289:case 36303:case 36311:case 36292:return iw}}var $f=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=FS(t.type)}},Jf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rw(t.type)}},jf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Kf=/(\w+)(\])?(\[|\.)?/g;function I_(r,e){r.seq.push(e),r.map[e.id]=e}function sw(r,e,t){let n=r.name,i=n.length;for(Kf.lastIndex=0;;){let s=Kf.exec(n),o=Kf.lastIndex,a=s[1],A=s[2]==="]",l=s[3];if(A&&(a=a|0),l===void 0||l==="["&&o+2===i){I_(t,l===void 0?new $f(a,r,e):new Jf(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new jf(a),I_(t,u)),t=u}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);sw(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],A=n[a.id];A.needsUpdate!==!1&&a.setValue(e,A.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function L_(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var ow=37297,aw=0;function Aw(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var D_=new Je;function lw(r){ct._getMatrix(D_,ct.workingColorSpace,r);let e=`mat3( ${D_.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(r)){case AA:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function N_(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Aw(r.getShaderSource(e),o)}else return i}function cw(r,e){let t=lw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uw(r,e){let t;switch(e){case Yg:t="Linear";break;case Zg:t="Reinhard";break;case Kg:t="Cineon";break;case ar:t="ACESFilmic";break;case Jg:t="AgX";break;case jg:t="Neutral";break;case $g:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uu=new G;function hw(){ct.getLuminanceCoefficients(uu);let r=uu.x.toFixed(4),e=uu.y.toFixed(4),t=uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(UA).join(`
`)}function dw(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pw(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function UA(r){return r!==""}function B_(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function U_(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qf(r){return r.replace(mw,_w)}var gw=new Map;function _w(r,e){let t=tt[e];if(t===void 0){let n=gw.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qf(t)}var vw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O_(r){return r.replace(vw,xw)}function xw(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function F_(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function yw(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===xf?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Tg?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===or&&(e="SHADOWMAP_TYPE_VSM"),e}function Mw(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Qs:case eo:e="ENVMAP_TYPE_CUBE";break;case CA:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bw(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case eo:e="ENVMAP_MODE_REFRACTION";break}return e}function Sw(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case bf:e="ENVMAP_BLENDING_MULTIPLY";break;case Xg:e="ENVMAP_BLENDING_MIX";break;case qg:e="ENVMAP_BLENDING_ADD";break}return e}function ww(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Tw(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,A=yw(t),l=Mw(t),c=bw(t),u=Sw(t),h=ww(t),f=fw(t),m=dw(s),g=i.createProgram(),p,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(UA).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(UA).join(`
`),d.length>0&&(d+=`
`)):(p=[F_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(UA).join(`
`),d=[F_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?tt.tonemapping_pars_fragment:"",t.toneMapping!==Fr?uw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,cw("linearToOutputTexel",t.outputColorSpace),hw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(UA).join(`
`)),o=Qf(o),o=B_(o,t),o=U_(o,t),a=Qf(a),a=B_(a,t),a=U_(a,t),o=O_(o),a=O_(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Of?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=M+p+o,_=M+d+a,S=L_(i,i.VERTEX_SHADER,y),T=L_(i,i.FRAGMENT_SHADER,_);i.attachShader(g,S),i.attachShader(g,T),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(C){if(r.debug.checkShaderErrors){let P=i.getProgramInfoLog(g).trim(),D=i.getShaderInfoLog(S).trim(),B=i.getShaderInfoLog(T).trim(),F=!0,N=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,S,T);else{let k=N_(i,S,"vertex"),O=N_(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+k+`
`+O)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||B==="")&&(N=!1);N&&(C.diagnostics={runnable:F,programLog:P,vertexShader:{log:D,prefix:p},fragmentShader:{log:B,prefix:d}})}i.deleteShader(S),i.deleteShader(T),R=new ca(i,g),x=pw(i,g)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let x;this.getAttributes=function(){return x===void 0&&b(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(g,ow)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var Ew=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new td(e),t.set(e,n)),n}},td=class{constructor(e){this.id=Ew++,this.code=e,this.usedTimes=0}};function Rw(r,e,t,n,i,s,o){let a=new uA,A=new ed,l=new Set,c=[],u=i.logarithmicDepthBuffer,h=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,v,C,P,D){let B=P.fog,F=D.geometry,N=x.isMeshStandardMaterial?P.environment:null,k=(x.isMeshStandardMaterial?t:e).get(x.envMap||N),O=k&&k.mapping===CA?k.image.height:null,K=m[x.type];x.precision!==null&&(f=i.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let L=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=L!==void 0?L.length:0,ae=0;F.morphAttributes.position!==void 0&&(ae=1),F.morphAttributes.normal!==void 0&&(ae=2),F.morphAttributes.color!==void 0&&(ae=3);let pe,V,Z,ne;if(K){let ye=lr[K];pe=ye.vertexShader,V=ye.fragmentShader}else pe=x.vertexShader,V=x.fragmentShader,A.update(x),Z=A.getVertexShaderID(x),ne=A.getFragmentShaderID(x);let re=r.getRenderTarget(),ve=r.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,Te=D.isBatchedMesh===!0,Le=!!x.map,ke=!!x.matcap,ue=!!k,U=!!x.aoMap,xt=!!x.lightMap,Fe=!!x.bumpMap,q=!!x.normalMap,be=!!x.displacementMap,ot=!!x.emissiveMap,Ee=!!x.metalnessMap,I=!!x.roughnessMap,w=x.anisotropy>0,X=x.clearcoat>0,Q=x.dispersion>0,ee=x.iridescence>0,te=x.sheen>0,Ae=x.transmission>0,le=w&&!!x.anisotropyMap,he=X&&!!x.clearcoatMap,Ve=X&&!!x.clearcoatNormalMap,oe=X&&!!x.clearcoatRoughnessMap,ce=ee&&!!x.iridescenceMap,Oe=ee&&!!x.iridescenceThicknessMap,Ue=te&&!!x.sheenColorMap,Me=te&&!!x.sheenRoughnessMap,je=!!x.specularMap,Ge=!!x.specularColorMap,ht=!!x.specularIntensityMap,H=Ae&&!!x.transmissionMap,de=Ae&&!!x.thicknessMap,J=!!x.gradientMap,ie=!!x.alphaMap,fe=x.alphaTest>0,me=!!x.alphaHash,We=!!x.extensions,ft=Fr;x.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ft=r.toneMapping);let kt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:pe,fragmentShader:V,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:ne,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Te,batchingColor:Te&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:re===null?r.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:yn,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:ke,envMap:ue,envMapMode:ue&&k.mapping,envMapCubeUVHeight:O,aoMap:U,lightMap:xt,bumpMap:Fe,normalMap:q,displacementMap:h&&be,emissiveMap:ot,normalMapObjectSpace:q&&x.normalMapType===i_,normalMapTangentSpace:q&&x.normalMapType===Bf,metalnessMap:Ee,roughnessMap:I,anisotropy:w,anisotropyMap:le,clearcoat:X,clearcoatMap:he,clearcoatNormalMap:Ve,clearcoatRoughnessMap:oe,dispersion:Q,iridescence:ee,iridescenceMap:ce,iridescenceThicknessMap:Oe,sheen:te,sheenColorMap:Ue,sheenRoughnessMap:Me,specularMap:je,specularColorMap:Ge,specularIntensityMap:ht,transmission:Ae,transmissionMap:H,thicknessMap:de,gradientMap:J,opaque:x.transparent===!1&&x.blending===Vs&&x.alphaToCoverage===!1,alphaMap:ie,alphaTest:fe,alphaHash:me,combine:x.combine,mapUv:Le&&g(x.map.channel),aoMapUv:U&&g(x.aoMap.channel),lightMapUv:xt&&g(x.lightMap.channel),bumpMapUv:Fe&&g(x.bumpMap.channel),normalMapUv:q&&g(x.normalMap.channel),displacementMapUv:be&&g(x.displacementMap.channel),emissiveMapUv:ot&&g(x.emissiveMap.channel),metalnessMapUv:Ee&&g(x.metalnessMap.channel),roughnessMapUv:I&&g(x.roughnessMap.channel),anisotropyMapUv:le&&g(x.anisotropyMap.channel),clearcoatMapUv:he&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(x.sheenRoughnessMap.channel),specularMapUv:je&&g(x.specularMap.channel),specularColorMapUv:Ge&&g(x.specularColorMap.channel),specularIntensityMapUv:ht&&g(x.specularIntensityMap.channel),transmissionMapUv:H&&g(x.transmissionMap.channel),thicknessMapUv:de&&g(x.thicknessMap.channel),alphaMapUv:ie&&g(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(q||w),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Le||ie),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ve,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ae,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:ft,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:ot&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pi,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:We&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&x.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function d(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)v.push(C),v.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(M(v,x),y(v,x),v.push(r.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function M(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function y(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function _(x){let v=m[x.type],C;if(v){let P=lr[v];C=m_.clone(P.uniforms)}else C=x.uniforms;return C}function S(x,v){let C;for(let P=0,D=c.length;P<D;P++){let B=c[P];if(B.cacheKey===v){C=B,++C.usedTimes;break}}return C===void 0&&(C=new Tw(r,v,x,s),c.push(C)),C}function T(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),x.destroy()}}function b(x){A.remove(x)}function R(){A.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:S,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:R}}function Cw(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,A){r.get(o)[a]=A}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Pw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function H_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function k_(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,h,f,m,g,p){let d=r[e];return d===void 0?(d={id:u.id,object:u,geometry:h,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:p},r[e]=d):(d.id=u.id,d.object=u,d.geometry=h,d.material=f,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=g,d.group=p),e++,d}function a(u,h,f,m,g,p){let d=o(u,h,f,m,g,p);f.transmission>0?n.push(d):f.transparent===!0?i.push(d):t.push(d)}function A(u,h,f,m,g,p){let d=o(u,h,f,m,g,p);f.transmission>0?n.unshift(d):f.transparent===!0?i.unshift(d):t.unshift(d)}function l(u,h){t.length>1&&t.sort(u||Pw),n.length>1&&n.sort(h||H_),i.length>1&&i.sort(h||H_)}function c(){for(let u=e,h=r.length;u<h;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:A,finish:c,sort:l}}function Iw(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new k_,r.set(n,[o])):i>=s.length?(o=new k_,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Lw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Xe};break;case"SpotLight":t={position:new G,direction:new G,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new G,halfWidth:new G,halfHeight:new G};break}return r[e.id]=t,t}}}function Dw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Nw=0;function Bw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Uw(r){let e=new Lw,t=Dw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let i=new G,s=new $e,o=new $e;function a(l){let c=0,u=0,h=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,m=0,g=0,p=0,d=0,M=0,y=0,_=0,S=0,T=0,b=0;l.sort(Bw);for(let x=0,v=l.length;x<v;x++){let C=l[x],P=C.color,D=C.intensity,B=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=P.r*D,u+=P.g*D,h+=P.b*D;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],D);b++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,O=t.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=N,f++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(P).multiplyScalar(D),N.distance=B,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[g]=N;let k=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,k.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[g]=k.matrix,C.castShadow){let O=t.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=F,_++}g++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(P).multiplyScalar(D),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=N,p++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let k=C.shadow,O=t.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=C.shadow.matrix,y++}n.point[m]=N,m++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(D),N.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[d]=N,d++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=h;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==M||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==S||R.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=p,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,R.directionalLength=f,R.pointLength=m,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=M,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=S,R.numLightProbes=b,n.version=Nw++)}function A(l,c){let u=0,h=0,f=0,m=0,g=0,p=c.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){let y=l[d];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),g++}}}return{setup:a,setupView:A,state:n}}function z_(r){let e=new Uw(r),t=[],n=[];function i(c){l.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function A(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:A,pushLight:s,pushShadow:o}}function Ow(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new z_(r),e.set(i,[a])):s>=o.length?(a=new z_(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hw=`uniform sampler2D shadow_pass;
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
}`;function kw(r,e,t){let n=new ea,i=new st,s=new st,o=new pt,a=new hc({depthPacking:n_}),A=new fc,l={},c=t.maxTextureSize,u={[Vi]:Mn,[Mn]:Vi,[Pi]:Pi},h=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Fw,fragmentShader:Hw}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new an;m.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new At(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xf;let d=this.type;this.render=function(T,b,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let x=r.getRenderTarget(),v=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),P=r.state;P.setBlending(Or),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=d!==or&&this.type===or,B=d===or&&this.type!==or;for(let F=0,N=T.length;F<N;F++){let k=T[F],O=k.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let K=O.getFrameExtents();if(i.multiply(K),s.copy(O.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/K.x),i.x=s.x*K.x,O.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/K.y),i.y=s.y*K.y,O.mapSize.y=s.y)),O.map===null||D===!0||B===!0){let j=this.type!==or?{minFilter:xn,magFilter:xn}:{};O.map!==null&&O.map.dispose(),O.map=new tr(i.x,i.y,j),O.map.texture.name=k.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();let L=O.getViewportCount();for(let j=0;j<L;j++){let ae=O.getViewport(j);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),P.viewport(o),O.updateMatrices(k,j),n=O.getFrustum(),_(b,R,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===or&&M(O,R),O.needsUpdate=!1}d=this.type,p.needsUpdate=!1,r.setRenderTarget(x,v,C)};function M(T,b){let R=e.update(g);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new tr(i.x,i.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(b,null,R,h,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(b,null,R,f,g,null)}function y(T,b,R,x){let v=null,C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)v=C;else if(v=R.isPointLight===!0?A:a,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let P=v.uuid,D=b.uuid,B=l[P];B===void 0&&(B={},l[P]=B);let F=B[D];F===void 0&&(F=v.clone(),B[D]=F,b.addEventListener("dispose",S)),v=F}if(v.visible=b.visible,v.wireframe=b.wireframe,x===or?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:u[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=r.properties.get(v);P.light=R}return v}function _(T,b,R,x,v){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===or)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let D=e.update(T),B=T.material;if(Array.isArray(B)){let F=D.groups;for(let N=0,k=F.length;N<k;N++){let O=F[N],K=B[O.materialIndex];if(K&&K.visible){let L=y(T,K,x,v);T.onBeforeShadow(r,T,b,R,D,L,O),r.renderBufferDirect(R,null,D,L,T,O),T.onAfterShadow(r,T,b,R,D,L,O)}}}else if(B.visible){let F=y(T,B,x,v);T.onBeforeShadow(r,T,b,R,D,F,null),r.renderBufferDirect(R,null,D,F,T,null),T.onAfterShadow(r,T,b,R,D,F,null)}}let P=T.children;for(let D=0,B=P.length;D<B;D++)_(P[D],b,R,x,v)}function S(T){T.target.removeEventListener("dispose",S);for(let R in l){let x=l[R],v=T.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}var zw={[yc]:Mc,[bc]:Tc,[Sc]:Ec,[Gs]:wc,[Mc]:yc,[Tc]:bc,[Ec]:Sc,[wc]:Gs};function Vw(r,e){function t(){let H=!1,de=new pt,J=null,ie=new pt(0,0,0,0);return{setMask:function(fe){J!==fe&&!H&&(r.colorMask(fe,fe,fe,fe),J=fe)},setLocked:function(fe){H=fe},setClear:function(fe,me,We,ft,kt){kt===!0&&(fe*=ft,me*=ft,We*=ft),de.set(fe,me,We,ft),ie.equals(de)===!1&&(r.clearColor(fe,me,We,ft),ie.copy(de))},reset:function(){H=!1,J=null,ie.set(-1,0,0,0)}}}function n(){let H=!1,de=!1,J=null,ie=null,fe=null;return{setReversed:function(me){if(de!==me){let We=e.get("EXT_clip_control");de?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let ft=fe;fe=null,this.setClear(ft)}de=me},getReversed:function(){return de},setTest:function(me){me?re(r.DEPTH_TEST):ve(r.DEPTH_TEST)},setMask:function(me){J!==me&&!H&&(r.depthMask(me),J=me)},setFunc:function(me){if(de&&(me=zw[me]),ie!==me){switch(me){case yc:r.depthFunc(r.NEVER);break;case Mc:r.depthFunc(r.ALWAYS);break;case bc:r.depthFunc(r.LESS);break;case Gs:r.depthFunc(r.LEQUAL);break;case Sc:r.depthFunc(r.EQUAL);break;case wc:r.depthFunc(r.GEQUAL);break;case Tc:r.depthFunc(r.GREATER);break;case Ec:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ie=me}},setLocked:function(me){H=me},setClear:function(me){fe!==me&&(de&&(me=1-me),r.clearDepth(me),fe=me)},reset:function(){H=!1,J=null,ie=null,fe=null,de=!1}}}function i(){let H=!1,de=null,J=null,ie=null,fe=null,me=null,We=null,ft=null,kt=null;return{setTest:function(ye){H||(ye?re(r.STENCIL_TEST):ve(r.STENCIL_TEST))},setMask:function(ye){de!==ye&&!H&&(r.stencilMask(ye),de=ye)},setFunc:function(ye,Pe,Qe){(J!==ye||ie!==Pe||fe!==Qe)&&(r.stencilFunc(ye,Pe,Qe),J=ye,ie=Pe,fe=Qe)},setOp:function(ye,Pe,Qe){(me!==ye||We!==Pe||ft!==Qe)&&(r.stencilOp(ye,Pe,Qe),me=ye,We=Pe,ft=Qe)},setLocked:function(ye){H=ye},setClear:function(ye){kt!==ye&&(r.clearStencil(ye),kt=ye)},reset:function(){H=!1,de=null,J=null,ie=null,fe=null,me=null,We=null,ft=null,kt=null}}}let s=new t,o=new n,a=new i,A=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,f=[],m=null,g=!1,p=null,d=null,M=null,y=null,_=null,S=null,T=null,b=new Xe(0,0,0),R=0,x=!1,v=null,C=null,P=null,D=null,B=null,F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=k>=2);let K=null,L={},j=r.getParameter(r.SCISSOR_BOX),ae=r.getParameter(r.VIEWPORT),pe=new pt().fromArray(j),V=new pt().fromArray(ae);function Z(H,de,J,ie){let fe=new Uint8Array(4),me=r.createTexture();r.bindTexture(H,me),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let We=0;We<J;We++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(de,0,r.RGBA,1,1,ie,0,r.RGBA,r.UNSIGNED_BYTE,fe):r.texImage2D(de+We,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,fe);return me}let ne={};ne[r.TEXTURE_2D]=Z(r.TEXTURE_2D,r.TEXTURE_2D,1),ne[r.TEXTURE_CUBE_MAP]=Z(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[r.TEXTURE_2D_ARRAY]=Z(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ne[r.TEXTURE_3D]=Z(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(r.DEPTH_TEST),o.setFunc(Gs),Fe(!1),q(vf),re(r.CULL_FACE),U(Or);function re(H){c[H]!==!0&&(r.enable(H),c[H]=!0)}function ve(H){c[H]!==!1&&(r.disable(H),c[H]=!1)}function Ne(H,de){return u[H]!==de?(r.bindFramebuffer(H,de),u[H]=de,H===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=de),H===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=de),!0):!1}function Te(H,de){let J=f,ie=!1;if(H){J=h.get(de),J===void 0&&(J=[],h.set(de,J));let fe=H.textures;if(J.length!==fe.length||J[0]!==r.COLOR_ATTACHMENT0){for(let me=0,We=fe.length;me<We;me++)J[me]=r.COLOR_ATTACHMENT0+me;J.length=fe.length,ie=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,ie=!0);ie&&r.drawBuffers(J)}function Le(H){return m!==H?(r.useProgram(H),m=H,!0):!1}let ke={[as]:r.FUNC_ADD,[Rg]:r.FUNC_SUBTRACT,[Cg]:r.FUNC_REVERSE_SUBTRACT};ke[Pg]=r.MIN,ke[Ig]=r.MAX;let ue={[Lg]:r.ZERO,[Dg]:r.ONE,[Ng]:r.SRC_COLOR,[nc]:r.SRC_ALPHA,[kg]:r.SRC_ALPHA_SATURATE,[Fg]:r.DST_COLOR,[Ug]:r.DST_ALPHA,[Bg]:r.ONE_MINUS_SRC_COLOR,[ic]:r.ONE_MINUS_SRC_ALPHA,[Hg]:r.ONE_MINUS_DST_COLOR,[Og]:r.ONE_MINUS_DST_ALPHA,[zg]:r.CONSTANT_COLOR,[Vg]:r.ONE_MINUS_CONSTANT_COLOR,[Gg]:r.CONSTANT_ALPHA,[Wg]:r.ONE_MINUS_CONSTANT_ALPHA};function U(H,de,J,ie,fe,me,We,ft,kt,ye){if(H===Or){g===!0&&(ve(r.BLEND),g=!1);return}if(g===!1&&(re(r.BLEND),g=!0),H!==Eg){if(H!==p||ye!==x){if((d!==as||_!==as)&&(r.blendEquation(r.FUNC_ADD),d=as,_=as),ye)switch(H){case Vs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case js:r.blendFunc(r.ONE,r.ONE);break;case yf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mf:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Vs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case js:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case yf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mf:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,y=null,S=null,T=null,b.set(0,0,0),R=0,p=H,x=ye}return}fe=fe||de,me=me||J,We=We||ie,(de!==d||fe!==_)&&(r.blendEquationSeparate(ke[de],ke[fe]),d=de,_=fe),(J!==M||ie!==y||me!==S||We!==T)&&(r.blendFuncSeparate(ue[J],ue[ie],ue[me],ue[We]),M=J,y=ie,S=me,T=We),(ft.equals(b)===!1||kt!==R)&&(r.blendColor(ft.r,ft.g,ft.b,kt),b.copy(ft),R=kt),p=H,x=!1}function xt(H,de){H.side===Pi?ve(r.CULL_FACE):re(r.CULL_FACE);let J=H.side===Mn;de&&(J=!J),Fe(J),H.blending===Vs&&H.transparent===!1?U(Or):U(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let ie=H.stencilWrite;a.setTest(ie),ie&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ot(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?re(r.SAMPLE_ALPHA_TO_COVERAGE):ve(r.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(H){v!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),v=H)}function q(H){H!==Sg?(re(r.CULL_FACE),H!==C&&(H===vf?r.cullFace(r.BACK):H===wg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ve(r.CULL_FACE),C=H}function be(H){H!==P&&(N&&r.lineWidth(H),P=H)}function ot(H,de,J){H?(re(r.POLYGON_OFFSET_FILL),(D!==de||B!==J)&&(r.polygonOffset(de,J),D=de,B=J)):ve(r.POLYGON_OFFSET_FILL)}function Ee(H){H?re(r.SCISSOR_TEST):ve(r.SCISSOR_TEST)}function I(H){H===void 0&&(H=r.TEXTURE0+F-1),K!==H&&(r.activeTexture(H),K=H)}function w(H,de,J){J===void 0&&(K===null?J=r.TEXTURE0+F-1:J=K);let ie=L[J];ie===void 0&&(ie={type:void 0,texture:void 0},L[J]=ie),(ie.type!==H||ie.texture!==de)&&(K!==J&&(r.activeTexture(J),K=J),r.bindTexture(H,de||ne[H]),ie.type=H,ie.texture=de)}function X(){let H=L[K];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Q(){try{r.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{r.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{r.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{r.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{r.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{r.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(){try{r.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{r.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{r.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{r.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(H){pe.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),pe.copy(H))}function Me(H){V.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),V.copy(H))}function je(H,de){let J=l.get(de);J===void 0&&(J=new WeakMap,l.set(de,J));let ie=J.get(H);ie===void 0&&(ie=r.getUniformBlockIndex(de,H.name),J.set(H,ie))}function Ge(H,de){let ie=l.get(de).get(H);A.get(de)!==ie&&(r.uniformBlockBinding(de,ie,H.__bindingPointIndex),A.set(de,ie))}function ht(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},K=null,L={},u={},h=new WeakMap,f=[],m=null,g=!1,p=null,d=null,M=null,y=null,_=null,S=null,T=null,b=new Xe(0,0,0),R=0,x=!1,v=null,C=null,P=null,D=null,B=null,pe.set(0,0,r.canvas.width,r.canvas.height),V.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:ve,bindFramebuffer:Ne,drawBuffers:Te,useProgram:Le,setBlending:U,setMaterial:xt,setFlipSided:Fe,setCullFace:q,setLineWidth:be,setPolygonOffset:ot,setScissorTest:Ee,activeTexture:I,bindTexture:w,unbindTexture:X,compressedTexImage2D:Q,compressedTexImage3D:ee,texImage2D:ce,texImage3D:Oe,updateUBOMapping:je,uniformBlockBinding:Ge,texStorage2D:Ve,texStorage3D:oe,texSubImage2D:te,texSubImage3D:Ae,compressedTexSubImage2D:le,compressedTexSubImage3D:he,scissor:Ue,viewport:Me,reset:ht}}function Gw(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,c=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return f?new OffscreenCanvas(I,w):Zo("canvas")}function g(I,w,X){let Q=1,ee=Ee(I);if((ee.width>X||ee.height>X)&&(Q=X/Math.max(ee.width,ee.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let te=Math.floor(Q*ee.width),Ae=Math.floor(Q*ee.height);u===void 0&&(u=m(te,Ae));let le=w?m(te,Ae):u;return le.width=te,le.height=Ae,le.getContext("2d").drawImage(I,0,0,te,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+te+"x"+Ae+")."),le}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function p(I){return I.generateMipmaps}function d(I){r.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(I,w,X,Q,ee=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let te=w;if(w===r.RED&&(X===r.FLOAT&&(te=r.R32F),X===r.HALF_FLOAT&&(te=r.R16F),X===r.UNSIGNED_BYTE&&(te=r.R8)),w===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(te=r.R8UI),X===r.UNSIGNED_SHORT&&(te=r.R16UI),X===r.UNSIGNED_INT&&(te=r.R32UI),X===r.BYTE&&(te=r.R8I),X===r.SHORT&&(te=r.R16I),X===r.INT&&(te=r.R32I)),w===r.RG&&(X===r.FLOAT&&(te=r.RG32F),X===r.HALF_FLOAT&&(te=r.RG16F),X===r.UNSIGNED_BYTE&&(te=r.RG8)),w===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(te=r.RG8UI),X===r.UNSIGNED_SHORT&&(te=r.RG16UI),X===r.UNSIGNED_INT&&(te=r.RG32UI),X===r.BYTE&&(te=r.RG8I),X===r.SHORT&&(te=r.RG16I),X===r.INT&&(te=r.RG32I)),w===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(te=r.RGB8UI),X===r.UNSIGNED_SHORT&&(te=r.RGB16UI),X===r.UNSIGNED_INT&&(te=r.RGB32UI),X===r.BYTE&&(te=r.RGB8I),X===r.SHORT&&(te=r.RGB16I),X===r.INT&&(te=r.RGB32I)),w===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(te=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(te=r.RGBA16UI),X===r.UNSIGNED_INT&&(te=r.RGBA32UI),X===r.BYTE&&(te=r.RGBA8I),X===r.SHORT&&(te=r.RGBA16I),X===r.INT&&(te=r.RGBA32I)),w===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(te=r.RGB9_E5),w===r.RGBA){let Ae=ee?AA:ct.getTransfer(Q);X===r.FLOAT&&(te=r.RGBA32F),X===r.HALF_FLOAT&&(te=r.RGBA16F),X===r.UNSIGNED_BYTE&&(te=Ae===St?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(te=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(te=r.RGB5_A1)}return(te===r.R16F||te===r.R32F||te===r.RG16F||te===r.RG32F||te===r.RGBA16F||te===r.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(I,w){let X;return I?w===null||w===hs||w===no?X=r.DEPTH24_STENCIL8:w===Ii?X=r.DEPTH32F_STENCIL8:w===ra&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hs||w===no?X=r.DEPTH_COMPONENT24:w===Ii?X=r.DEPTH_COMPONENT32F:w===ra&&(X=r.DEPTH_COMPONENT16),X}function S(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function T(I){let w=I.target;w.removeEventListener("dispose",T),R(w),w.isVideoTexture&&c.delete(w)}function b(I){let w=I.target;w.removeEventListener("dispose",b),v(w)}function R(I){let w=n.get(I);if(w.__webglInit===void 0)return;let X=I.source,Q=h.get(X);if(Q){let ee=Q[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&x(I),Object.keys(Q).length===0&&h.delete(X)}n.remove(I)}function x(I){let w=n.get(I);r.deleteTexture(w.__webglTexture);let X=I.source,Q=h.get(X);delete Q[w.__cacheKey],o.memory.textures--}function v(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let ee=0;ee<w.__webglFramebuffer[Q].length;ee++)r.deleteFramebuffer(w.__webglFramebuffer[Q][ee]);else r.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)r.deleteFramebuffer(w.__webglFramebuffer[Q]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let X=I.textures;for(let Q=0,ee=X.length;Q<ee;Q++){let te=n.get(X[Q]);te.__webglTexture&&(r.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(X[Q])}n.remove(I)}let C=0;function P(){C=0}function D(){let I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function B(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function F(I,w){let X=n.get(I);if(I.isVideoTexture&&be(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(X,I,w);return}}t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+w)}function N(I,w){let X=n.get(I);if(I.version>0&&X.__version!==I.version){V(X,I,w);return}t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+w)}function k(I,w){let X=n.get(I);if(I.version>0&&X.__version!==I.version){V(X,I,w);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+w)}function O(I,w){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Z(X,I,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+w)}let K={[er]:r.REPEAT,[ji]:r.CLAMP_TO_EDGE,[Yo]:r.MIRRORED_REPEAT},L={[xn]:r.NEAREST,[Pc]:r.NEAREST_MIPMAP_NEAREST,[to]:r.NEAREST_MIPMAP_LINEAR,[fn]:r.LINEAR,[ia]:r.LINEAR_MIPMAP_NEAREST,[Wi]:r.LINEAR_MIPMAP_LINEAR},j={[r_]:r.NEVER,[c_]:r.ALWAYS,[s_]:r.LESS,[Uf]:r.LEQUAL,[o_]:r.EQUAL,[l_]:r.GEQUAL,[a_]:r.GREATER,[A_]:r.NOTEQUAL};function ae(I,w){if(w.type===Ii&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===fn||w.magFilter===ia||w.magFilter===to||w.magFilter===Wi||w.minFilter===fn||w.minFilter===ia||w.minFilter===to||w.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,K[w.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,K[w.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,K[w.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,L[w.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,L[w.minFilter]),w.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==to&&w.minFilter!==Wi||w.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function pe(I,w){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",T));let Q=w.source,ee=h.get(Q);ee===void 0&&(ee={},h.set(Q,ee));let te=B(w);if(te!==I.__cacheKey){ee[te]===void 0&&(ee[te]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ee[te].usedTimes++;let Ae=ee[I.__cacheKey];Ae!==void 0&&(ee[I.__cacheKey].usedTimes--,Ae.usedTimes===0&&x(w)),I.__cacheKey=te,I.__webglTexture=ee[te].texture}return X}function V(I,w,X){let Q=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=r.TEXTURE_3D);let ee=pe(I,w),te=w.source;t.bindTexture(Q,I.__webglTexture,r.TEXTURE0+X);let Ae=n.get(te);if(te.version!==Ae.__version||ee===!0){t.activeTexture(r.TEXTURE0+X);let le=ct.getPrimaries(ct.workingColorSpace),he=w.colorSpace===Hr?null:ct.getPrimaries(w.colorSpace),Ve=w.colorSpace===Hr||le===he?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let oe=g(w.image,!1,i.maxTextureSize);oe=ot(w,oe);let ce=s.convert(w.format,w.colorSpace),Oe=s.convert(w.type),Ue=y(w.internalFormat,ce,Oe,w.colorSpace,w.isVideoTexture);ae(Q,w);let Me,je=w.mipmaps,Ge=w.isVideoTexture!==!0,ht=Ae.__version===void 0||ee===!0,H=te.dataReady,de=S(w,oe);if(w.isDepthTexture)Ue=_(w.format===Ws,w.type),ht&&(Ge?t.texStorage2D(r.TEXTURE_2D,1,Ue,oe.width,oe.height):t.texImage2D(r.TEXTURE_2D,0,Ue,oe.width,oe.height,0,ce,Oe,null));else if(w.isDataTexture)if(je.length>0){Ge&&ht&&t.texStorage2D(r.TEXTURE_2D,de,Ue,je[0].width,je[0].height);for(let J=0,ie=je.length;J<ie;J++)Me=je[J],Ge?H&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,Me.width,Me.height,ce,Oe,Me.data):t.texImage2D(r.TEXTURE_2D,J,Ue,Me.width,Me.height,0,ce,Oe,Me.data);w.generateMipmaps=!1}else Ge?(ht&&t.texStorage2D(r.TEXTURE_2D,de,Ue,oe.width,oe.height),H&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,oe.width,oe.height,ce,Oe,oe.data)):t.texImage2D(r.TEXTURE_2D,0,Ue,oe.width,oe.height,0,ce,Oe,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ge&&ht&&t.texStorage3D(r.TEXTURE_2D_ARRAY,de,Ue,je[0].width,je[0].height,oe.depth);for(let J=0,ie=je.length;J<ie;J++)if(Me=je[J],w.format!==_i)if(ce!==null)if(Ge){if(H)if(w.layerUpdates.size>0){let fe=Gf(Me.width,Me.height,w.format,w.type);for(let me of w.layerUpdates){let We=Me.data.subarray(me*fe/Me.data.BYTES_PER_ELEMENT,(me+1)*fe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,me,Me.width,Me.height,1,ce,We)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Me.width,Me.height,oe.depth,ce,Me.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,J,Ue,Me.width,Me.height,oe.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?H&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Me.width,Me.height,oe.depth,ce,Oe,Me.data):t.texImage3D(r.TEXTURE_2D_ARRAY,J,Ue,Me.width,Me.height,oe.depth,0,ce,Oe,Me.data)}else{Ge&&ht&&t.texStorage2D(r.TEXTURE_2D,de,Ue,je[0].width,je[0].height);for(let J=0,ie=je.length;J<ie;J++)Me=je[J],w.format!==_i?ce!==null?Ge?H&&t.compressedTexSubImage2D(r.TEXTURE_2D,J,0,0,Me.width,Me.height,ce,Me.data):t.compressedTexImage2D(r.TEXTURE_2D,J,Ue,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?H&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,Me.width,Me.height,ce,Oe,Me.data):t.texImage2D(r.TEXTURE_2D,J,Ue,Me.width,Me.height,0,ce,Oe,Me.data)}else if(w.isDataArrayTexture)if(Ge){if(ht&&t.texStorage3D(r.TEXTURE_2D_ARRAY,de,Ue,oe.width,oe.height,oe.depth),H)if(w.layerUpdates.size>0){let J=Gf(oe.width,oe.height,w.format,w.type);for(let ie of w.layerUpdates){let fe=oe.data.subarray(ie*J/oe.data.BYTES_PER_ELEMENT,(ie+1)*J/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ie,oe.width,oe.height,1,ce,Oe,fe)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ce,Oe,oe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ue,oe.width,oe.height,oe.depth,0,ce,Oe,oe.data);else if(w.isData3DTexture)Ge?(ht&&t.texStorage3D(r.TEXTURE_3D,de,Ue,oe.width,oe.height,oe.depth),H&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ce,Oe,oe.data)):t.texImage3D(r.TEXTURE_3D,0,Ue,oe.width,oe.height,oe.depth,0,ce,Oe,oe.data);else if(w.isFramebufferTexture){if(ht)if(Ge)t.texStorage2D(r.TEXTURE_2D,de,Ue,oe.width,oe.height);else{let J=oe.width,ie=oe.height;for(let fe=0;fe<de;fe++)t.texImage2D(r.TEXTURE_2D,fe,Ue,J,ie,0,ce,Oe,null),J>>=1,ie>>=1}}else if(je.length>0){if(Ge&&ht){let J=Ee(je[0]);t.texStorage2D(r.TEXTURE_2D,de,Ue,J.width,J.height)}for(let J=0,ie=je.length;J<ie;J++)Me=je[J],Ge?H&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,ce,Oe,Me):t.texImage2D(r.TEXTURE_2D,J,Ue,ce,Oe,Me);w.generateMipmaps=!1}else if(Ge){if(ht){let J=Ee(oe);t.texStorage2D(r.TEXTURE_2D,de,Ue,J.width,J.height)}H&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ce,Oe,oe)}else t.texImage2D(r.TEXTURE_2D,0,Ue,ce,Oe,oe);p(w)&&d(Q),Ae.__version=te.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Z(I,w,X){if(w.image.length!==6)return;let Q=pe(I,w),ee=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+X);let te=n.get(ee);if(ee.version!==te.__version||Q===!0){t.activeTexture(r.TEXTURE0+X);let Ae=ct.getPrimaries(ct.workingColorSpace),le=w.colorSpace===Hr?null:ct.getPrimaries(w.colorSpace),he=w.colorSpace===Hr||Ae===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ve=w.isCompressedTexture||w.image[0].isCompressedTexture,oe=w.image[0]&&w.image[0].isDataTexture,ce=[];for(let ie=0;ie<6;ie++)!Ve&&!oe?ce[ie]=g(w.image[ie],!0,i.maxCubemapSize):ce[ie]=oe?w.image[ie].image:w.image[ie],ce[ie]=ot(w,ce[ie]);let Oe=ce[0],Ue=s.convert(w.format,w.colorSpace),Me=s.convert(w.type),je=y(w.internalFormat,Ue,Me,w.colorSpace),Ge=w.isVideoTexture!==!0,ht=te.__version===void 0||Q===!0,H=ee.dataReady,de=S(w,Oe);ae(r.TEXTURE_CUBE_MAP,w);let J;if(Ve){Ge&&ht&&t.texStorage2D(r.TEXTURE_CUBE_MAP,de,je,Oe.width,Oe.height);for(let ie=0;ie<6;ie++){J=ce[ie].mipmaps;for(let fe=0;fe<J.length;fe++){let me=J[fe];w.format!==_i?Ue!==null?Ge?H&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe,0,0,me.width,me.height,Ue,me.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe,je,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe,0,0,me.width,me.height,Ue,Me,me.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe,je,me.width,me.height,0,Ue,Me,me.data)}}}else{if(J=w.mipmaps,Ge&&ht){J.length>0&&de++;let ie=Ee(ce[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,de,je,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(oe){Ge?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ce[ie].width,ce[ie].height,Ue,Me,ce[ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,je,ce[ie].width,ce[ie].height,0,Ue,Me,ce[ie].data);for(let fe=0;fe<J.length;fe++){let We=J[fe].image[ie].image;Ge?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe+1,0,0,We.width,We.height,Ue,Me,We.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe+1,je,We.width,We.height,0,Ue,Me,We.data)}}else{Ge?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ue,Me,ce[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,je,Ue,Me,ce[ie]);for(let fe=0;fe<J.length;fe++){let me=J[fe];Ge?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe+1,0,0,Ue,Me,me.image[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe+1,je,Ue,Me,me.image[ie])}}}p(w)&&d(r.TEXTURE_CUBE_MAP),te.__version=ee.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ne(I,w,X,Q,ee,te){let Ae=s.convert(X.format,X.colorSpace),le=s.convert(X.type),he=y(X.internalFormat,Ae,le,X.colorSpace),Ve=n.get(w),oe=n.get(X);if(oe.__renderTarget=w,!Ve.__hasExternalTextures){let ce=Math.max(1,w.width>>te),Oe=Math.max(1,w.height>>te);ee===r.TEXTURE_3D||ee===r.TEXTURE_2D_ARRAY?t.texImage3D(ee,te,he,ce,Oe,w.depth,0,Ae,le,null):t.texImage2D(ee,te,he,ce,Oe,0,Ae,le,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),q(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,ee,oe.__webglTexture,0,Fe(w)):(ee===r.TEXTURE_2D||ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,ee,oe.__webglTexture,te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function re(I,w,X){if(r.bindRenderbuffer(r.RENDERBUFFER,I),w.depthBuffer){let Q=w.depthTexture,ee=Q&&Q.isDepthTexture?Q.type:null,te=_(w.stencilBuffer,ee),Ae=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=Fe(w);q(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le,te,w.width,w.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,le,te,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,te,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ae,r.RENDERBUFFER,I)}else{let Q=w.textures;for(let ee=0;ee<Q.length;ee++){let te=Q[ee],Ae=s.convert(te.format,te.colorSpace),le=s.convert(te.type),he=y(te.internalFormat,Ae,le,te.colorSpace),Ve=Fe(w);X&&q(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ve,he,w.width,w.height):q(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ve,he,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,he,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ve(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),F(w.depthTexture,0);let ee=Q.__webglTexture,te=Fe(w);if(w.depthTexture.format===zs)q(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0);else if(w.depthTexture.format===Ws)q(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ne(I){let w=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){let ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",ee)};Q.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=Q}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ve(w.__webglFramebuffer,I)}else if(X){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=r.createRenderbuffer(),re(w.__webglDepthbuffer[Q],I,!1);else{let ee=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,te),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,te)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),re(w.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,ee)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Te(I,w,X){let Q=n.get(I);w!==void 0&&ne(Q.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Ne(I)}function Le(I){let w=I.texture,X=n.get(I),Q=n.get(w);I.addEventListener("dispose",b);let ee=I.textures,te=I.isWebGLCubeRenderTarget===!0,Ae=ee.length>1;if(Ae||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=w.version,o.memory.textures++),te){X.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[le]=[];for(let he=0;he<w.mipmaps.length;he++)X.__webglFramebuffer[le][he]=r.createFramebuffer()}else X.__webglFramebuffer[le]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)X.__webglFramebuffer[le]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(Ae)for(let le=0,he=ee.length;le<he;le++){let Ve=n.get(ee[le]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&q(I)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){let he=ee[le];X.__webglColorRenderbuffer[le]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[le]);let Ve=s.convert(he.format,he.colorSpace),oe=s.convert(he.type),ce=y(he.internalFormat,Ve,oe,he.colorSpace,I.isXRRenderTarget===!0),Oe=Fe(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Oe,ce,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.RENDERBUFFER,X.__webglColorRenderbuffer[le])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),re(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(te){t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),ae(r.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)ne(X.__webglFramebuffer[le][he],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+le,he);else ne(X.__webglFramebuffer[le],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);p(w)&&d(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let le=0,he=ee.length;le<he;le++){let Ve=ee[le],oe=n.get(Ve);t.bindTexture(r.TEXTURE_2D,oe.__webglTexture),ae(r.TEXTURE_2D,Ve),ne(X.__webglFramebuffer,I,Ve,r.COLOR_ATTACHMENT0+le,r.TEXTURE_2D,0),p(Ve)&&d(r.TEXTURE_2D)}t.unbindTexture()}else{let le=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(le,Q.__webglTexture),ae(le,w),w.mipmaps&&w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)ne(X.__webglFramebuffer[he],I,w,r.COLOR_ATTACHMENT0,le,he);else ne(X.__webglFramebuffer,I,w,r.COLOR_ATTACHMENT0,le,0);p(w)&&d(le),t.unbindTexture()}I.depthBuffer&&Ne(I)}function ke(I){let w=I.textures;for(let X=0,Q=w.length;X<Q;X++){let ee=w[X];if(p(ee)){let te=M(I),Ae=n.get(ee).__webglTexture;t.bindTexture(te,Ae),d(te),t.unbindTexture()}}}let ue=[],U=[];function xt(I){if(I.samples>0){if(q(I)===!1){let w=I.textures,X=I.width,Q=I.height,ee=r.COLOR_BUFFER_BIT,te=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=n.get(I),le=w.length>1;if(le)for(let he=0;he<w.length;he++)t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let he=0;he<w.length;he++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=r.STENCIL_BUFFER_BIT)),le){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[he]);let Ve=n.get(w[he]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ve,0)}r.blitFramebuffer(0,0,X,Q,0,0,X,Q,ee,r.NEAREST),A===!0&&(ue.length=0,U.length=0,ue.push(r.COLOR_ATTACHMENT0+he),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ue.push(te),U.push(te),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,U)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),le)for(let he=0;he<w.length;he++){t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[he]);let Ve=n.get(w[he]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.TEXTURE_2D,Ve,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&A){let w=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Fe(I){return Math.min(i.maxSamples,I.samples)}function q(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function be(I){let w=o.render.frame;c.get(I)!==w&&(c.set(I,w),I.update())}function ot(I,w){let X=I.colorSpace,Q=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==yn&&X!==Hr&&(ct.getTransfer(X)===St?(Q!==_i||ee!==Ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=Te,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=q}function Ww(r,e){function t(n,i=Hr){let s,o=ct.getTransfer(i);if(n===Ar)return r.UNSIGNED_BYTE;if(n===Lc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ef)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===wf)return r.BYTE;if(n===Tf)return r.SHORT;if(n===ra)return r.UNSIGNED_SHORT;if(n===Ic)return r.INT;if(n===hs)return r.UNSIGNED_INT;if(n===Ii)return r.FLOAT;if(n===sa)return r.HALF_FLOAT;if(n===Rf)return r.ALPHA;if(n===Cf)return r.RGB;if(n===_i)return r.RGBA;if(n===Pf)return r.LUMINANCE;if(n===If)return r.LUMINANCE_ALPHA;if(n===zs)return r.DEPTH_COMPONENT;if(n===Ws)return r.DEPTH_STENCIL;if(n===oa)return r.RED;if(n===Nc)return r.RED_INTEGER;if(n===Lf)return r.RG;if(n===Bc)return r.RG_INTEGER;if(n===Uc)return r.RGBA_INTEGER;if(n===PA||n===IA||n===LA||n===DA)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===PA)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===IA)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===LA)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===DA)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===PA)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===IA)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===LA)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===DA)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===Fc||n===Hc||n===kc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Oc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Vc||n===Gc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===zc||n===Vc)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===$c||n===Jc||n===jc||n===Qc||n===eu||n===tu||n===nu||n===iu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===iu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===NA||n===ru||n===su)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===NA)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ru)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===su)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Df||n===ou||n===au||n===Au)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===NA)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ou)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===au)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Au)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Xw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qw=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new dn,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xn({vertexShader:Xw,fragmentShader:qw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new yA(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends Cr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",A=1,l=null,c=null,u=null,h=null,f=null,m=null,g=new nd,p=t.getContextAttributes(),d=null,M=null,y=[],_=[],S=new st,T=null,b=new jt;b.viewport=new pt;let R=new jt;R.viewport=new pt;let x=[b,R],v=new xc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Z=y[V];return Z===void 0&&(Z=new $o,y[V]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(V){let Z=y[V];return Z===void 0&&(Z=new $o,y[V]=Z),Z.getGripSpace()},this.getHand=function(V){let Z=y[V];return Z===void 0&&(Z=new $o,y[V]=Z),Z.getHandSpace()};function D(V){let Z=_.indexOf(V.inputSource);if(Z===-1)return;let ne=y[Z];ne!==void 0&&(ne.update(V.inputSource,V.frame,l||o),ne.dispatchEvent({type:V.type,data:V.inputSource}))}function B(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",F);for(let V=0;V<y.length;V++){let Z=_[V];Z!==null&&(_[V]=null,y[V].disconnect(Z))}C=null,P=null,g.reset(),e.setRenderTarget(d),f=null,h=null,u=null,i=null,M=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",B),i.addEventListener("inputsourceschange",F),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,re=null,ve=null;p.depth&&(ve=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?Ws:zs,re=p.stencil?no:hs);let Ne={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};u=new XRWebGLBinding(i,t),h=u.createProjectionLayer(Ne),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new tr(h.textureWidth,h.textureHeight,{format:_i,type:Ar,depthTexture:new xA(h.textureWidth,h.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new tr(f.framebufferWidth,f.framebufferHeight,{format:_i,type:Ar,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(A),l=null,o=await i.requestReferenceSpace(a),pe.setContext(i),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(V){for(let Z=0;Z<V.removed.length;Z++){let ne=V.removed[Z],re=_.indexOf(ne);re>=0&&(_[re]=null,y[re].disconnect(ne))}for(let Z=0;Z<V.added.length;Z++){let ne=V.added[Z],re=_.indexOf(ne);if(re===-1){for(let Ne=0;Ne<y.length;Ne++)if(Ne>=_.length){_.push(ne),re=Ne;break}else if(_[Ne]===null){_[Ne]=ne,re=Ne;break}if(re===-1)break}let ve=y[re];ve&&ve.connect(ne)}}let N=new G,k=new G;function O(V,Z,ne){N.setFromMatrixPosition(Z.matrixWorld),k.setFromMatrixPosition(ne.matrixWorld);let re=N.distanceTo(k),ve=Z.projectionMatrix.elements,Ne=ne.projectionMatrix.elements,Te=ve[14]/(ve[10]-1),Le=ve[14]/(ve[10]+1),ke=(ve[9]+1)/ve[5],ue=(ve[9]-1)/ve[5],U=(ve[8]-1)/ve[0],xt=(Ne[8]+1)/Ne[0],Fe=Te*U,q=Te*xt,be=re/(-U+xt),ot=be*-U;if(Z.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ot),V.translateZ(be),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ve[10]===-1)V.projectionMatrix.copy(Z.projectionMatrix),V.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ee=Te+be,I=Le+be,w=Fe-ot,X=q+(re-ot),Q=ke*Le/I*Ee,ee=ue*Le/I*Ee;V.projectionMatrix.makePerspective(w,X,Q,ee,Ee,I),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function K(V,Z){Z===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Z.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let Z=V.near,ne=V.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),v.near=R.near=b.near=Z,v.far=R.far=b.far=ne,(C!==v.near||P!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,P=v.far),b.layers.mask=V.layers.mask|2,R.layers.mask=V.layers.mask|4,v.layers.mask=b.layers.mask|R.layers.mask;let re=V.parent,ve=v.cameras;K(v,re);for(let Ne=0;Ne<ve.length;Ne++)K(ve[Ne],re);ve.length===2?O(v,b,R):v.projectionMatrix.copy(b.projectionMatrix),L(V,v,re)};function L(V,Z,ne){ne===null?V.matrix.copy(Z.matrixWorld):(V.matrix.copy(ne.matrixWorld),V.matrix.invert(),V.matrix.multiply(Z.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Z.projectionMatrix),V.projectionMatrixInverse.copy(Z.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ys*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&f===null))return A},this.setFoveation=function(V){A=V,h!==null&&(h.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let j=null;function ae(V,Z){if(c=Z.getViewerPose(l||o),m=Z,c!==null){let ne=c.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let re=!1;ne.length!==v.cameras.length&&(v.cameras.length=0,re=!0);for(let Te=0;Te<ne.length;Te++){let Le=ne[Te],ke=null;if(f!==null)ke=f.getViewport(Le);else{let U=u.getViewSubImage(h,Le);ke=U.viewport,Te===0&&(e.setRenderTargetTextures(M,U.colorTexture,h.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(M))}let ue=x[Te];ue===void 0&&(ue=new jt,ue.layers.enable(Te),ue.viewport=new pt,x[Te]=ue),ue.matrix.fromArray(Le.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Le.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(ke.x,ke.y,ke.width,ke.height),Te===0&&(v.matrix.copy(ue.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),re===!0&&v.cameras.push(ue)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){let Te=u.getDepthInformation(ne[0]);Te&&Te.isValid&&Te.texture&&g.init(e,Te,i.renderState)}}for(let ne=0;ne<y.length;ne++){let re=_[ne],ve=y[ne];re!==null&&ve!==void 0&&ve.update(re,Z,l||o)}j&&j(V,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let pe=new V_;pe.setAnimationLoop(ae),this.setAnimationLoop=function(V){j=V},this.dispose=function(){}}},so=new Gi,Yw=new $e;function Zw(r,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,kf(r)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,M,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),u(p,d)):d.isMeshPhongMaterial?(s(p,d),c(p,d)):d.isMeshStandardMaterial?(s(p,d),h(p,d),d.isMeshPhysicalMaterial&&f(p,d,_)):d.isMeshMatcapMaterial?(s(p,d),m(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),g(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?A(p,d,M,y):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Mn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Mn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let M=e.get(d),y=M.envMap,_=M.envMapRotation;y&&(p.envMap.value=y,so.copy(_),so.x*=-1,so.y*=-1,so.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),p.envMapRotation.value.setFromMatrix4(Yw.makeRotationFromEuler(so)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function A(p,d,M,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=y*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){let M=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kw(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function A(M,y){let _=y.program;n.uniformBlockBinding(M,_)}function l(M,y){let _=i[M.id];_===void 0&&(m(M),_=c(M),i[M.id]=_,M.addEventListener("dispose",p));let S=y.program;n.updateUBOMapping(M,S);let T=e.render.frame;s[M.id]!==T&&(h(M),s[M.id]=T)}function c(M){let y=u();M.__bindingPointIndex=y;let _=r.createBuffer(),S=M.__size,T=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,S,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let y=i[M.id],_=M.uniforms,S=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,b=_.length;T<b;T++){let R=Array.isArray(_[T])?_[T]:[_[T]];for(let x=0,v=R.length;x<v;x++){let C=R[x];if(f(C,T,x,S)===!0){let P=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],B=0;for(let F=0;F<D.length;F++){let N=D[F],k=g(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,P+B,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,B),B+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,P,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,y,_,S){let T=M.value,b=y+"_"+_;if(S[b]===void 0)return typeof T=="number"||typeof T=="boolean"?S[b]=T:S[b]=T.clone(),!0;{let R=S[b];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return S[b]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(M){let y=M.uniforms,_=0,S=16;for(let b=0,R=y.length;b<R;b++){let x=Array.isArray(y[b])?y[b]:[y[b]];for(let v=0,C=x.length;v<C;v++){let P=x[v],D=Array.isArray(P.value)?P.value:[P.value];for(let B=0,F=D.length;B<F;B++){let N=D[B],k=g(N),O=_%S,K=O%k.boundary,L=O+K;_+=K,L!==0&&S-L<k.storage&&(_+=S-L),P.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=k.storage}}}let T=_%S;return T>0&&(_+=S-T),M.__size=_,M.__cache={},this}function g(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){let y=M.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function d(){for(let M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:A,update:l,dispose:d}}var Li=class{constructor(e={}){let{canvas:t=u_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),g=new Int32Array(4),p=null,d=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=Fr,this.toneMappingExposure=1;let _=this,S=!1,T=0,b=0,R=null,x=-1,v=null,C=new pt,P=new pt,D=null,B=new Xe(0),F=0,N=t.width,k=t.height,O=1,K=null,L=null,j=new pt(0,0,N,k),ae=new pt(0,0,N,k),pe=!1,V=new ea,Z=!1,ne=!1;this.transmissionResolutionScale=1;let re=new $e,ve=new $e,Ne=new G,Te=new pt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function ue(){return R===null?O:1}let U=n;function xt(E,W){return t.getContext(E,W)}try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",me,!1),U===null){let W="webgl2";if(U=xt(W,E),U===null)throw xt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Fe,q,be,ot,Ee,I,w,X,Q,ee,te,Ae,le,he,Ve,oe,ce,Oe,Ue,Me,je,Ge,ht,H;function de(){Fe=new fS(U),Fe.init(),Ge=new Ww(U,Fe),q=new oS(U,Fe,e,Ge),be=new Vw(U,Fe),q.reverseDepthBuffer&&h&&be.buffers.depth.setReversed(!0),ot=new mS(U),Ee=new Cw,I=new Gw(U,Fe,be,Ee,q,Ge,ot),w=new AS(_),X=new hS(_),Q=new My(U),ht=new rS(U,Q),ee=new dS(U,Q,ot,ht),te=new _S(U,ee,Q,ot),Ue=new gS(U,q,I),oe=new aS(Ee),Ae=new Rw(_,w,X,Fe,q,ht,oe),le=new Zw(_,Ee),he=new Iw,Ve=new Ow(Fe),Oe=new iS(_,w,X,be,te,f,A),ce=new kw(_,te,q),H=new Kw(U,ot,q,be),Me=new sS(U,Fe,ot),je=new pS(U,Fe,ot),ot.programs=Ae.programs,_.capabilities=q,_.extensions=Fe,_.properties=Ee,_.renderLists=he,_.shadowMap=ce,_.state=be,_.info=ot}de();let J=new id(_,U);this.xr=J,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=Fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(N,k,!1))},this.getSize=function(E){return E.set(N,k)},this.setSize=function(E,W,$=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,k=W,t.width=Math.floor(E*O),t.height=Math.floor(W*O),$===!0&&(t.style.width=E+"px",t.style.height=W+"px"),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(N*O,k*O).floor()},this.setDrawingBufferSize=function(E,W,$){N=E,k=W,O=$,t.width=Math.floor(E*$),t.height=Math.floor(W*$),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(j)},this.setViewport=function(E,W,$,Y){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,W,$,Y),be.viewport(C.copy(j).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(ae)},this.setScissor=function(E,W,$,Y){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,W,$,Y),be.scissor(P.copy(ae).multiplyScalar(O).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(E){be.setScissorTest(pe=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){L=E},this.getClearColor=function(E){return E.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,$=!0){let Y=0;if(E){let z=!1;if(R!==null){let se=R.texture.format;z=se===Uc||se===Bc||se===Nc}if(z){let se=R.texture.type,_e=se===Ar||se===hs||se===ra||se===no||se===Lc||se===Dc,we=Oe.getClearColor(),Se=Oe.getClearAlpha(),Be=we.r,ze=we.g,De=we.b;_e?(m[0]=Be,m[1]=ze,m[2]=De,m[3]=Se,U.clearBufferuiv(U.COLOR,0,m)):(g[0]=Be,g[1]=ze,g[2]=De,g[3]=Se,U.clearBufferiv(U.COLOR,0,g))}else Y|=U.COLOR_BUFFER_BIT}W&&(Y|=U.DEPTH_BUFFER_BIT),$&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Oe.dispose(),he.dispose(),Ve.dispose(),Ee.dispose(),w.dispose(),X.dispose(),te.dispose(),ht.dispose(),H.dispose(),Ae.dispose(),J.dispose(),J.removeEventListener("sessionstart",ge),J.removeEventListener("sessionend",Ye),Ie.stop()};function ie(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=ot.autoReset,W=ce.enabled,$=ce.autoUpdate,Y=ce.needsUpdate,z=ce.type;de(),ot.autoReset=E,ce.enabled=W,ce.autoUpdate=$,ce.needsUpdate=Y,ce.type=z}function me(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function We(E){let W=E.target;W.removeEventListener("dispose",We),ft(W)}function ft(E){kt(E),Ee.remove(E)}function kt(E){let W=Ee.get(E).programs;W!==void 0&&(W.forEach(function($){Ae.releaseProgram($)}),E.isShaderMaterial&&Ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,$,Y,z,se){W===null&&(W=Le);let _e=z.isMesh&&z.matrixWorld.determinant()<0,we=si(E,W,$,Y,z);be.setMaterial(Y,_e);let Se=$.index,Be=1;if(Y.wireframe===!0){if(Se=ee.getWireframeAttribute($),Se===void 0)return;Be=2}let ze=$.drawRange,De=$.attributes.position,Ke=ze.start*Be,gt=(ze.start+ze.count)*Be;se!==null&&(Ke=Math.max(Ke,se.start*Be),gt=Math.min(gt,(se.start+se.count)*Be)),Se!==null?(Ke=Math.max(Ke,0),gt=Math.min(gt,Se.count)):De!=null&&(Ke=Math.max(Ke,0),gt=Math.min(gt,De.count));let Zt=gt-Ke;if(Zt<0||Zt===1/0)return;ht.setup(z,Y,we,$,Se);let zt,dt=Me;if(Se!==null&&(zt=Q.get(Se),dt=je,dt.setIndex(zt)),z.isMesh)Y.wireframe===!0?(be.setLineWidth(Y.wireframeLinewidth*ue()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(z.isLine){let He=Y.linewidth;He===void 0&&(He=1),be.setLineWidth(He*ue()),z.isLineSegments?dt.setMode(U.LINES):z.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else z.isPoints?dt.setMode(U.POINTS):z.isSprite&&dt.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))dt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let He=z._multiDrawStarts,pn=z._multiDrawCounts,_t=z._multiDrawCount,Ni=Se?Q.get(Se).bytesPerElement:1,lo=Ee.get(Y).currentProgram.getUniforms();for(let oi=0;oi<_t;oi++)lo.setValue(U,"_gl_DrawID",oi),dt.render(He[oi]/Ni,pn[oi])}else if(z.isInstancedMesh)dt.renderInstances(Ke,Zt,z.count);else if($.isInstancedBufferGeometry){let He=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,pn=Math.min($.instanceCount,He);dt.renderInstances(Ke,Zt,pn)}else dt.render(Ke,Zt)};function ye(E,W,$){E.transparent===!0&&E.side===Pi&&E.forceSinglePass===!1?(E.side=Mn,E.needsUpdate=!0,Et(E,W,$),E.side=Vi,E.needsUpdate=!0,Et(E,W,$),E.side=Pi):Et(E,W,$)}this.compile=function(E,W,$=null){$===null&&($=E),d=Ve.get($),d.init(W),y.push(d),$.traverseVisible(function(z){z.isLight&&z.layers.test(W.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),E!==$&&E.traverseVisible(function(z){z.isLight&&z.layers.test(W.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();let Y=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let se=z.material;if(se)if(Array.isArray(se))for(let _e=0;_e<se.length;_e++){let we=se[_e];ye(we,$,z),Y.add(we)}else ye(se,$,z),Y.add(se)}),d=y.pop(),Y},this.compileAsync=function(E,W,$=null){let Y=this.compile(E,W,$);return new Promise(z=>{function se(){if(Y.forEach(function(_e){Ee.get(_e).currentProgram.isReady()&&Y.delete(_e)}),Y.size===0){z(E);return}setTimeout(se,10)}Fe.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Pe=null;function Qe(E){Pe&&Pe(E)}function ge(){Ie.stop()}function Ye(){Ie.start()}let Ie=new V_;Ie.setAnimationLoop(Qe),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(E){Pe=E,J.setAnimationLoop(E),E===null?Ie.stop():Ie.start()},J.addEventListener("sessionstart",ge),J.addEventListener("sessionend",Ye),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(W),W=J.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,W,R),d=Ve.get(E,y.length),d.init(W),y.push(d),ve.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V.setFromProjectionMatrix(ve),ne=this.localClippingEnabled,Z=oe.init(this.clippingPlanes,ne),p=he.get(E,M.length),p.init(),M.push(p),J.enabled===!0&&J.isPresenting===!0){let se=_.xr.getDepthSensingMesh();se!==null&&qe(se,W,-1/0,_.sortObjects)}qe(E,W,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(K,L),ke=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ke&&Oe.addToRenderList(p,E),this.info.render.frame++,Z===!0&&oe.beginShadows();let $=d.state.shadowsArray;ce.render($,E,W),Z===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,z=p.transmissive;if(d.setupLights(),W.isArrayCamera){let se=W.cameras;if(z.length>0)for(let _e=0,we=se.length;_e<we;_e++){let Se=se[_e];rt(Y,z,E,Se)}ke&&Oe.render(E);for(let _e=0,we=se.length;_e<we;_e++){let Se=se[_e];Xt(p,E,Se,Se.viewport)}}else z.length>0&&rt(Y,z,E,W),ke&&Oe.render(E),Xt(p,E,W);R!==null&&b===0&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,W),ht.resetDefaultState(),x=-1,v=null,y.pop(),y.length>0?(d=y[y.length-1],Z===!0&&oe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function qe(E,W,$,Y){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){Y&&Te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);let _e=te.update(E),we=E.material;we.visible&&p.push(E,_e,we,$,Te.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){let _e=te.update(E),we=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Te.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Te.copy(_e.boundingSphere.center)),Te.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(we)){let Se=_e.groups;for(let Be=0,ze=Se.length;Be<ze;Be++){let De=Se[Be],Ke=we[De.materialIndex];Ke&&Ke.visible&&p.push(E,_e,Ke,$,Te.z,De)}}else we.visible&&p.push(E,_e,we,$,Te.z,null)}}let se=E.children;for(let _e=0,we=se.length;_e<we;_e++)qe(se[_e],W,$,Y)}function Xt(E,W,$,Y){let z=E.opaque,se=E.transmissive,_e=E.transparent;d.setupLightsView($),Z===!0&&oe.setGlobalState(_.clippingPlanes,$),Y&&be.viewport(C.copy(Y)),z.length>0&&It(z,W,$),se.length>0&&It(se,W,$),_e.length>0&&It(_e,W,$),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function rt(E,W,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new tr(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?sa:Ar,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let se=d.state.transmissionRenderTarget[Y.id],_e=Y.viewport||C;se.setSize(_e.z*_.transmissionResolutionScale,_e.w*_.transmissionResolutionScale);let we=_.getRenderTarget();_.setRenderTarget(se),_.getClearColor(B),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),ke&&Oe.render($);let Se=_.toneMapping;_.toneMapping=Fr;let Be=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),Z===!0&&oe.setGlobalState(_.clippingPlanes,Y),It(E,$,Y),I.updateMultisampleRenderTarget(se),I.updateRenderTargetMipmap(se),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let De=0,Ke=W.length;De<Ke;De++){let gt=W[De],Zt=gt.object,zt=gt.geometry,dt=gt.material,He=gt.group;if(dt.side===Pi&&Zt.layers.test(Y.layers)){let pn=dt.side;dt.side=Mn,dt.needsUpdate=!0,en(Zt,$,Y,zt,dt,He),dt.side=pn,dt.needsUpdate=!0,ze=!0}}ze===!0&&(I.updateMultisampleRenderTarget(se),I.updateRenderTargetMipmap(se))}_.setRenderTarget(we),_.setClearColor(B,F),Be!==void 0&&(Y.viewport=Be),_.toneMapping=Se}function It(E,W,$){let Y=W.isScene===!0?W.overrideMaterial:null;for(let z=0,se=E.length;z<se;z++){let _e=E[z],we=_e.object,Se=_e.geometry,Be=Y===null?_e.material:Y,ze=_e.group;we.layers.test($.layers)&&en(we,W,$,Se,Be,ze)}}function en(E,W,$,Y,z,se){E.onBeforeRender(_,W,$,Y,z,se),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(_,W,$,Y,E,se),z.transparent===!0&&z.side===Pi&&z.forceSinglePass===!1?(z.side=Mn,z.needsUpdate=!0,_.renderBufferDirect($,W,Y,z,E,se),z.side=Vi,z.needsUpdate=!0,_.renderBufferDirect($,W,Y,z,E,se),z.side=Pi):_.renderBufferDirect($,W,Y,z,E,se),E.onAfterRender(_,W,$,Y,z,se)}function Et(E,W,$){W.isScene!==!0&&(W=Le);let Y=Ee.get(E),z=d.state.lights,se=d.state.shadowsArray,_e=z.state.version,we=Ae.getParameters(E,z.state,se,W,$),Se=Ae.getProgramCacheKey(we),Be=Y.programs;Y.environment=E.isMeshStandardMaterial?W.environment:null,Y.fog=W.fog,Y.envMap=(E.isMeshStandardMaterial?X:w).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",We),Be=new Map,Y.programs=Be);let ze=Be.get(Se);if(ze!==void 0){if(Y.currentProgram===ze&&Y.lightsStateVersion===_e)return mt(E,we),ze}else we.uniforms=Ae.getUniforms(E),E.onBeforeCompile(we,_),ze=Ae.acquireProgram(we,Se),Be.set(Se,ze),Y.uniforms=we.uniforms;let De=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(De.clippingPlanes=oe.uniform),mt(E,we),Y.needsLights=Nn(E),Y.lightsStateVersion=_e,Y.needsLights&&(De.ambientLightColor.value=z.state.ambient,De.lightProbe.value=z.state.probe,De.directionalLights.value=z.state.directional,De.directionalLightShadows.value=z.state.directionalShadow,De.spotLights.value=z.state.spot,De.spotLightShadows.value=z.state.spotShadow,De.rectAreaLights.value=z.state.rectArea,De.ltc_1.value=z.state.rectAreaLTC1,De.ltc_2.value=z.state.rectAreaLTC2,De.pointLights.value=z.state.point,De.pointLightShadows.value=z.state.pointShadow,De.hemisphereLights.value=z.state.hemi,De.directionalShadowMap.value=z.state.directionalShadowMap,De.directionalShadowMatrix.value=z.state.directionalShadowMatrix,De.spotShadowMap.value=z.state.spotShadowMap,De.spotLightMatrix.value=z.state.spotLightMatrix,De.spotLightMap.value=z.state.spotLightMap,De.pointShadowMap.value=z.state.pointShadowMap,De.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=ze,Y.uniformsList=null,ze}function Rt(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=ca.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function mt(E,W){let $=Ee.get(E);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.batchingColor=W.batchingColor,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.instancingMorph=W.instancingMorph,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}function si(E,W,$,Y,z){W.isScene!==!0&&(W=Le),I.resetTextureUnits();let se=W.fog,_e=Y.isMeshStandardMaterial?W.environment:null,we=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:yn,Se=(Y.isMeshStandardMaterial?X:w).get(Y.envMap||_e),Be=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ze=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),De=!!$.morphAttributes.position,Ke=!!$.morphAttributes.normal,gt=!!$.morphAttributes.color,Zt=Fr;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Zt=_.toneMapping);let zt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,dt=zt!==void 0?zt.length:0,He=Ee.get(Y),pn=d.state.lights;if(Z===!0&&(ne===!0||E!==v)){let Bn=E===v&&Y.id===x;oe.setState(Y,E,Bn)}let _t=!1;Y.version===He.__version?(He.needsLights&&He.lightsStateVersion!==pn.state.version||He.outputColorSpace!==we||z.isBatchedMesh&&He.batching===!1||!z.isBatchedMesh&&He.batching===!0||z.isBatchedMesh&&He.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&He.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&He.instancing===!1||!z.isInstancedMesh&&He.instancing===!0||z.isSkinnedMesh&&He.skinning===!1||!z.isSkinnedMesh&&He.skinning===!0||z.isInstancedMesh&&He.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&He.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&He.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&He.instancingMorph===!1&&z.morphTexture!==null||He.envMap!==Se||Y.fog===!0&&He.fog!==se||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==oe.numPlanes||He.numIntersection!==oe.numIntersection)||He.vertexAlphas!==Be||He.vertexTangents!==ze||He.morphTargets!==De||He.morphNormals!==Ke||He.morphColors!==gt||He.toneMapping!==Zt||He.morphTargetsCount!==dt)&&(_t=!0):(_t=!0,He.__version=Y.version);let Ni=He.currentProgram;_t===!0&&(Ni=Et(Y,W,z));let lo=!1,oi=!1,ma=!1,Nt=Ni.getUniforms(),xi=He.uniforms;if(be.useProgram(Ni.program)&&(lo=!0,oi=!0,ma=!0),Y.id!==x&&(x=Y.id,oi=!0),lo||v!==E){be.buffers.depth.getReversed()?(re.copy(E.projectionMatrix),f_(re),d_(re),Nt.setValue(U,"projectionMatrix",re)):Nt.setValue(U,"projectionMatrix",E.projectionMatrix),Nt.setValue(U,"viewMatrix",E.matrixWorldInverse);let Zn=Nt.map.cameraPosition;Zn!==void 0&&Zn.setValue(U,Ne.setFromMatrixPosition(E.matrixWorld)),q.logarithmicDepthBuffer&&Nt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Nt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,oi=!0,ma=!0)}if(z.isSkinnedMesh){Nt.setOptional(U,z,"bindMatrix"),Nt.setOptional(U,z,"bindMatrixInverse");let Bn=z.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Nt.setValue(U,"boneTexture",Bn.boneTexture,I))}z.isBatchedMesh&&(Nt.setOptional(U,z,"batchingTexture"),Nt.setValue(U,"batchingTexture",z._matricesTexture,I),Nt.setOptional(U,z,"batchingIdTexture"),Nt.setValue(U,"batchingIdTexture",z._indirectTexture,I),Nt.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&Nt.setValue(U,"batchingColorTexture",z._colorsTexture,I));let yi=$.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&Ue.update(z,$,Ni),(oi||He.receiveShadow!==z.receiveShadow)&&(He.receiveShadow=z.receiveShadow,Nt.setValue(U,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(xi.envMap.value=Se,xi.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&W.environment!==null&&(xi.envMapIntensity.value=W.environmentIntensity),oi&&(Nt.setValue(U,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&Lt(xi,ma),se&&Y.fog===!0&&le.refreshFogUniforms(xi,se),le.refreshMaterialUniforms(xi,Y,O,k,d.state.transmissionRenderTarget[E.id]),ca.upload(U,Rt(He),xi,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ca.upload(U,Rt(He),xi,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Nt.setValue(U,"center",z.center),Nt.setValue(U,"modelViewMatrix",z.modelViewMatrix),Nt.setValue(U,"normalMatrix",z.normalMatrix),Nt.setValue(U,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Bn=Y.uniformsGroups;for(let Zn=0,vu=Bn.length;Zn<vu;Zn++){let ms=Bn[Zn];H.update(ms,Ni),H.bind(ms,Ni)}}return Ni}function Lt(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function Nn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,W,$){Ee.get(E.texture).__webglTexture=W,Ee.get(E.depthTexture).__webglTexture=$;let Y=Ee.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=$===void 0,Y.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,W){let $=Ee.get(E);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0};let vi=U.createFramebuffer();this.setRenderTarget=function(E,W=0,$=0){R=E,T=W,b=$;let Y=!0,z=null,se=!1,_e=!1;if(E){let Se=Ee.get(E);if(Se.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Se.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Se.__hasExternalTextures)I.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let De=E.depthTexture;if(Se.__boundDepthTexture!==De){if(De!==null&&Ee.has(De)&&(E.width!==De.image.width||E.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(_e=!0);let ze=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[W])?z=ze[W][$]:z=ze[W],se=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?z=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[$]:z=ze,C.copy(E.viewport),P.copy(E.scissor),D=E.scissorTest}else C.copy(j).multiplyScalar(O).floor(),P.copy(ae).multiplyScalar(O).floor(),D=pe;if($!==0&&(z=vi),be.bindFramebuffer(U.FRAMEBUFFER,z)&&Y&&be.drawBuffers(E,z),be.viewport(C),be.scissor(P),be.setScissorTest(D),se){let Se=Ee.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Se.__webglTexture,$)}else if(_e){let Se=Ee.get(E.texture),Be=W;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.__webglTexture,$,Be)}else if(E!==null&&$!==0){let Se=Ee.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,$)}x=-1},this.readRenderTargetPixels=function(E,W,$,Y,z,se,_e){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we){be.bindFramebuffer(U.FRAMEBUFFER,we);try{let Se=E.texture,Be=Se.format,ze=Se.type;if(!q.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-Y&&$>=0&&$<=E.height-z&&U.readPixels(W,$,Y,z,Ge.convert(Be),Ge.convert(ze),se)}finally{let Se=R!==null?Ee.get(R).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(E,W,$,Y,z,se,_e){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we){let Se=E.texture,Be=Se.format,ze=Se.type;if(!q.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=E.width-Y&&$>=0&&$<=E.height-z){be.bindFramebuffer(U.FRAMEBUFFER,we);let De=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,De),U.bufferData(U.PIXEL_PACK_BUFFER,se.byteLength,U.STREAM_READ),U.readPixels(W,$,Y,z,Ge.convert(Be),Ge.convert(ze),0);let Ke=R!==null?Ee.get(R).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,Ke);let gt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await h_(U,gt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,De),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,se),U.deleteBuffer(De),U.deleteSync(gt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,$=0){E.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1]);let Y=Math.pow(2,-$),z=Math.floor(E.image.width*Y),se=Math.floor(E.image.height*Y),_e=W!==null?W.x:0,we=W!==null?W.y:0;I.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,_e,we,z,se),be.unbindTexture()};let tn=U.createFramebuffer(),nn=U.createFramebuffer();this.copyTextureToTexture=function(E,W,$=null,Y=null,z=0,se=null){E.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],W=arguments[2],se=arguments[3]||0,$=null),se===null&&(z!==0?(fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=z,z=0):se=0);let _e,we,Se,Be,ze,De,Ke,gt,Zt,zt=E.isCompressedTexture?E.mipmaps[se]:E.image;if($!==null)_e=$.max.x-$.min.x,we=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Be=$.min.x,ze=$.min.y,De=$.isBox3?$.min.z:0;else{let yi=Math.pow(2,-z);_e=Math.floor(zt.width*yi),we=Math.floor(zt.height*yi),E.isDataArrayTexture?Se=zt.depth:E.isData3DTexture?Se=Math.floor(zt.depth*yi):Se=1,Be=0,ze=0,De=0}Y!==null?(Ke=Y.x,gt=Y.y,Zt=Y.z):(Ke=0,gt=0,Zt=0);let dt=Ge.convert(W.format),He=Ge.convert(W.type),pn;W.isData3DTexture?(I.setTexture3D(W,0),pn=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(I.setTexture2DArray(W,0),pn=U.TEXTURE_2D_ARRAY):(I.setTexture2D(W,0),pn=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let _t=U.getParameter(U.UNPACK_ROW_LENGTH),Ni=U.getParameter(U.UNPACK_IMAGE_HEIGHT),lo=U.getParameter(U.UNPACK_SKIP_PIXELS),oi=U.getParameter(U.UNPACK_SKIP_ROWS),ma=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,zt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,zt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Be),U.pixelStorei(U.UNPACK_SKIP_ROWS,ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,De);let Nt=E.isDataArrayTexture||E.isData3DTexture,xi=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){let yi=Ee.get(E),Bn=Ee.get(W),Zn=Ee.get(yi.__renderTarget),vu=Ee.get(Bn.__renderTarget);be.bindFramebuffer(U.READ_FRAMEBUFFER,Zn.__webglFramebuffer),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,vu.__webglFramebuffer);for(let ms=0;ms<Se;ms++)Nt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,z,De+ms),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(W).__webglTexture,se,Zt+ms)),U.blitFramebuffer(Be,ze,_e,we,Ke,gt,_e,we,U.DEPTH_BUFFER_BIT,U.NEAREST);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||Ee.has(E)){let yi=Ee.get(E),Bn=Ee.get(W);be.bindFramebuffer(U.READ_FRAMEBUFFER,tn),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,nn);for(let Zn=0;Zn<Se;Zn++)Nt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yi.__webglTexture,z,De+Zn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yi.__webglTexture,z),xi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bn.__webglTexture,se,Zt+Zn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bn.__webglTexture,se),z!==0?U.blitFramebuffer(Be,ze,_e,we,Ke,gt,_e,we,U.COLOR_BUFFER_BIT,U.NEAREST):xi?U.copyTexSubImage3D(pn,se,Ke,gt,Zt+Zn,Be,ze,_e,we):U.copyTexSubImage2D(pn,se,Ke,gt,Be,ze,_e,we);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xi?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(pn,se,Ke,gt,Zt,_e,we,Se,dt,He,zt.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(pn,se,Ke,gt,Zt,_e,we,Se,dt,zt.data):U.texSubImage3D(pn,se,Ke,gt,Zt,_e,we,Se,dt,He,zt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,se,Ke,gt,_e,we,dt,He,zt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,se,Ke,gt,zt.width,zt.height,dt,zt.data):U.texSubImage2D(U.TEXTURE_2D,se,Ke,gt,_e,we,dt,He,zt);U.pixelStorei(U.UNPACK_ROW_LENGTH,_t),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ni),U.pixelStorei(U.UNPACK_SKIP_PIXELS,lo),U.pixelStorei(U.UNPACK_SKIP_ROWS,oi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ma),se===0&&W.generateMipmaps&&U.generateMipmap(pn),be.unbindTexture()},this.copyTextureToTexture3D=function(E,W,$=null,Y=null,z=0){return E.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],W=arguments[3],z=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,W,$,Y,z)},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){T=0,b=0,R=null,be.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var $w="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAH//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHH//////4AAAAP////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////5//AfP///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8/////////////8//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPx///////+D/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////////8AAAAAAAAAAACEAAAAAAB//wAAAAAAAAAAAAB/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//+/////8f////////////////4AAAAAAAAAIf///gAAAAAH8AAAAAAAAAAAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////wAf///////////////AAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAP//////4AA///////////////+AAAAAAAAAH//8CAAAAAAAAAAAAAAAAAAAAAAA//zwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4B/4+D/9////AB////////////////4AAAAAAAAAD///wAAAAAAAAAAAAAAAAAAAAAAAAH3/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgB/8/g/z///8H/////////////////4AAAAAAAAAAP/x+AAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQ/4AACF+AH///gAf////////////////4AAAAAAAAAAB/h/wAAAAAAAAAAAAAAAAAAAAAAAAgCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wEAAAAD8AD//4gAf////////////////8AAAAAAAAAAH+AIAAAAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAOAAD3/4////gAH/////////////////AAAAAAAAAAAeAAAAAAAAAAAAAAAA/AAAAAAAAAAD/8/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8f4fID/4/+f//gAAD////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAAAAA/B////+AAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEA//v+D/4I/+D/AAAAAAAP////////////4AAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAA////////gAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///+APx+////wAAAAAAP////////////4AAAAAAAAAAAAAAAAAAAAAAAAH/8AAAAAAAA/////////AAAAAAAH//z/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/4AADz+f///4AAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAB////////gAAAAAAAAf/gfAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/+A8AAAAAPwHwCAAAAAAAA////////////8AAAAAAAAAAAAAAAAAAAAAAAAf4AAAAAAAAD////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//gAAPAH8f+H4E/AAAAAAAf///////////wAAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAAB////////////8A/wAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///AB/w/9/4fj+/8AAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAAAAD/AAAAQAAB////////////+A//AAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/z/8M/B///w///v8AAAAAAH//////////8AAAAAAAAAAAAAAAAAAAAAAAAP8AAAA/xgB////////////////AAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//v//+/Af+cB////+AAAAAAH//////////0AAAAAAAAAAAAAAAAAAAAAAAA/4AAAA/xx8////////////////gAAP///AAAAAAAAAAwAAAAAAAAAAAAAAAAA//f////gH+eA/////xAAAAAP//////////4AAAAAAAAAAAAAAAAAAAAAAAAf8AAAB/j/////////////////+AgQn///gAAAAAAAAA+AAAAAADwAAAAAAAAAD/D////gBx/g//////gAAAACf/////////8AAAAAAAAAAAAAAAQIAAAAAAAf/AAAf/v//////////////////x//////4AIAAAAAAH4AAAAAB//wgAAAAAAABAH////wAB/w///////gAAAB/////////9+AAAAAAAAAAAAAAA//AAAAAAAB/wAAf/j////////////////////////////AAAAAAHAAAAAA/////4gAAACcEAA/////4R/4P//////4AAAD//////////8AAAAAAAAAAAAAA///4AAAAAAAAAAAP/z////////////////////////////wAACAAAAAAAAD///////gAf/+N8B/////w+fwAP/9///8AAAD//////////gAAAAAAAAAAAAAP///+AAAAAAAAA/wP/3////////////////////////////w+BD/8AAAAAAH///////8D/////+f////D/n+QP/AH//+AAAAZ////////8AAAAAAAAAAAAAB//////wAAAAAAAf8f/3///////////////////////////////x//8gAAAH////////////////8f//fAZH+8P/AP//gAAAAB////////gAAAAAAAAAAAAAP//////8AIAABgEP/w/5///////////////////////////////////+AAAP/////////////////gD/8A/f/8P+APH//AAAAP///////+AAAAAAAAAAAAAAf///////gH4AP///////////////////////////////////////////wAAAf/////////////////4//////8f/AfD//4AAAf//////gAAAAAAAAAAAAAAB////////4D8////////4////////////////////////////////////+AAAP///////////////////////////APD//8AAA//////+AAAAAAAAAAAAAAAD////////+Hw////////z////////////////////////////////////9+AAZ//////////////////////////8AAH///4AAf/////8AAAAAEAAAAAAAAAH////////+B/////////f//////////////////////////////////////gP//////////////////////////zwAAP///wAA//////wAAA8EPgAAAAAAAAf//////w/4//////////////////////////////////////////////v//5///////////////////////////sAAAf/w/gAAP/////AAAB///gAAAAAAAA///4P//8CD//////////////////////////////////////////////0f4AP//////////////////////////PgA///8fAAAH///+AAAAAH//4AAAAAAAB///gP//8If//////////////////////////////////////////////gP4AH//////////////////////////f4D////iAAAH///4AAAAA///wAAAAAAAD///gf//8f///////////////////////////////////////////////AA4AAi////////////////////////8f+g/n//wAAAH///4AAAAAD//gAAAAAAAH///h////v//////////////////////////////////////////////4AADwABP//////////////////////+B/PwAA//wAAAD///wAAAAAP/gAAAAAAAAf//8P///////////////////////////////////////////////////4AAD+A////////////////////////+AIAgAB/34AAAB///wAAAAAACAAAAAAAAB///wf///////////////////////////////////////////////////8AAAIA////////////////////////+AAeAQAf9wAAAAf/+AAAAAAAAAAAAAAAB////A////////////////////////////////////////////////////+AAAAD////////////////////////AAAwd/+A/AAAAAP/+AAAAAAAAAAAAAAAD////Af//////////////////////////////////////////////7///8CAAAAH///////////////////////+AAAAZ//gBAAAAAH//AAAAAAAAAAAAAAAH///+Af//////////////////////////////////////////////3///wAAAAAB///////////////////////+AAAAA//+AAAAAAH/+AAAAAAAAAAAAAAAH///+Af////////////////////////////////////////////weH//8AAAAAAB///////////////////////8AAAAA//+AAAAAAB/8AAAAAAAAAAAAAAAD////A/////////////////////////////////////////////AIf//4AAAAAAe////n8P////////////////4AAAAAf/+AIAAAAAA8AAAAAAAAAAAAAAAD////wP+D/////////////////////////////////////////+AB/+HAAAAAAAOP//+P8Ag///////////////4AAAAAf/+AcAAAAAAAAAAAAAAAAAAAAAAD////gEEH/////////////////////////////////////////4AD/ICAAAAAAAAB//8OAAAD//////////////4AAAAA///A+AAAAAAAAAAAAAAAAAAAAAAB////gD/////////////////////////////////////////8P+AP4AAAAAAAAAAAz//AAAAA///////////////AAAAD///x/AAAAAAAAAAAAAAAAAAAfAAB/j//AD///////////////////////////////////////gAAPAA/wAAAAAAAAAAABP8AAAAAP//////////////AAAAAf////gAAAAAAAAAAAAAAAAAAeAAAOD/8AA//////////////////////////////////////+AAAAAD/gAAAAAAAAAAAAPzwAAAAAP/////////////gAAAAP////wAAAAAAAAAAAAAAAAAA/4AAAF/4AE//////////////////////////////////////8AAAAAf/4AAAAAAAAAAAA/PAAAAAAP/////////////+AAAAP////4AAAAAAAAAAAAAAAAAA/wAAB9/4Af//////////////////////////////////////wAAAAAf/4AAAAAAAAAAAB+MAAAAAAD//////////////wAAAP////8AAAAAAAAAAAAAAAAAB/wAAD4/wA///////////////////////////////////////gAAAAB//4AAAAAAAAAAAPwAAAAAAAB//////////////8AAAP////4AAAAAAAAAAAAAAAAAA/gAAD8/wA//////////////////////////////////////+AAAAAB//4AAAAAAAAAAA/wAAAAAAAA///////////////wAAf/////AAAAAAAAAAAAAAAAAA/wAAD3+AA//////////////////////////////////////8AAAAAD//AAAAAAAAAAAPwAAAAAAAAA////////////////8B//////gAAAAAAAAAAAAAAAAO/4AABz+AA//////////////////////////////////////wAAAAAD//AAAAAAAAAAA8AAAAAAAAAAP///////////////8P///////AAAAAAAAAAAAAAAAfv8AABwgP3//////////////////////////////////////8AAAAAD//gAAAAAAAAAAgAAAAAAAAAHv///////////////8H///////AAAAAAAAAAAAAAAA/B/AAB/9////////////////////////////////////////8cMAAAB/4AAAAAAAAAAAAAAAAAAAAAHh///////////////8H///////wAAAAAAAAAAAAAAD/A/AAv///////////////////////////////////////////+EAAAB/4AAAAAAAAAAAAAAAAAAAAAHB///////////////8D///////4AAAAAAAAAAAAAAB/P/gH/////////////////////////////////////////////8AAAB/4AAAAAAAAAAAAAAAAAAAAABB///////////////+D///////4AAAAAAAAAAAAAAB+P/8P/////////////////////////////////////////////+AAAB/AAAAAAAAAAAAAAAAAAAAAAAwP///////////////D///////4AAAAAAAAAAAAAAB+H/8P/////////////////////////////////////////////+AAAA+AAAAAAAAAAAAAAAAAAAAAAAAP///////////////n///////8AAAAAAAAAAAAAADgf/4f/////////////////////////////////////////////eAAAA+AAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////4AAAAAAAAAAAAAAAAH/5//////////////////////////////////////////////OAAAAQAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////hwAAAAAAAAAAAAAAAAP/3//////////////////////////////////////////////PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////DwAAAAAAAAAAAAAAAA+AP//////////////////////////////////////////////PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////////8PgD9AAAAAAAAAAAAAAAAQI///////////////////////////////////////////////PgAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+//////////////////jz4H/wAAAAAAAAAAAAAAAAP//////////////////////////////////////////////+PgAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+f/////////////////P8Af/wAAAAAAAAAAAAAAAP///////////////////////////////////////////////+eQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPf//////////////////wAP/4AAAAAAAAAAAAAAAH///////////////////////////////////////////////+MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHf//////////////////wAf/4AAAAAAAAAAAAAAAH///////////////////////////////////////////////8MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////7/8CAGwAAAAAAAAAAAAAAAAf/////////////////f////////////////////////////4OAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////+GANwAAAAAAAAAAAAAAAAP////////////3///8B////////////////////////////wfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////////3AAAAAAAAAAAAAAAAAAAH//////////n8D///wB////////////////////////////gJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////gAAAAAAAAAAAAAAAAAAH//////////B+H//+AB///////////////////////////+AYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////////8AAAAAAAAAAAAAAAAAAAH////n/////D////8AB///////////////////////////8AYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////+fAAAAAAAAAAAAAAAAAAAAH////l////+A+H//4Af///////////////////////////4AeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////x8AAAAAAAAAAAAAAAAAAAAH////w////8AQB//8A////////////////////////////4AfIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////BwAAAAAAAAAAAAAAAAAAPwH//8P8P///8AAA//+A////////////////////////////wA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////4AAAAAAAAAAAAAAAAAAAB/////wn8H///4AAAf/+Af///////////////////////////AD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////4AAAAAAAAAAAAAAAAAAAA////ABn+B///wAAAD/8AD/////////////////////////8cAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////8AAAAAAAAAAAAAAAAAAAA////ABz/A///wAeAB//AC/////////////////////////8AAHnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////+AAAAAAAAAAAAAAAAAAAB////gBg/4P//4D/AB//gAf////////////////////////wAAHiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////4AAAAAAAAAAAAAAAAAAAA///+AAgf8P/////wf//wAf////////////////////////wAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////gAAAAAAAAAAAAAAAAAAAA///wADwD/P//z//////4AP////////////////////////wAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////4AAAAAAAAAAAAAAAAAAAAA///gADwB/v/i///////4D//////////////////////j//gAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAAAAAAAAAAAAB///AADwAYn/B///////4B//////////////////////P/8AAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////gAAAAAAAAAAAAAAAAAAAAB///AADwAOD+D///////wB/////////////////////+GD8AAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////gAAAAAAAAAAAAAAAAAAAAD///gABAAeB/B///////gA/////////////////////wIH+AAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////AAAAAAAAAAAAAAAAAAAAAB///AAAAf4A/j///////gA/////////////////////4AH/AAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////+AAAAAAAAAAAAAAAAAAAAAA//+AAAA/4A/g///////wA/////////////////////8QH/AAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////+AAAAAAAAAAAAAAAAAAAAAA//8AA4aHgAeAf//////8A//////////////////////+AfgAE/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////+AAAAAAAAAAAAAAAAAAAAAA7/wP//+DgAcAf//////+A///////////////////////A/gAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////+AAAAAAAAAAAAAAAAAAAAAAB4Af//8AAAOABh5////////////////////////////wAfgAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////+AAAAAAAAAAAAAAAAAAAAAAAwH///8AAABAAAM////////////////////////////AAfgB//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////8AAAAAAAAAAAAAAAAAAAAAAB/////8AAAB+ADx///////////////////////////+AAfgf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////8AAAAAAAAAAAAAAAAAAAAAAB/////8AAAAQAD5///////////////////////////+AA+B//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////gAAAAAAAAAAAAAAAAAAAAAAD/////4AAAAAAAB////////////////////////////gA4H/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////AAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAD////////////////////////////gAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAD////////////////////////////wAA/6QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAB///////8AB8AAAH////////////////////////////wAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////gAAAAAAAAAAAAAAAAAAAAAAB////////gD/AAAH////////////////////////////4AAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAAAAAAAAAAAAAAAAAAAAAB////////gH/+AQP////////////////////////////8AAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAef//////////AAAAAAAAAAAAAAAAAAAAAAAD////////8D//5/P////////////////////////////8AAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAef//////////AAAAAAAAAAAAAAAAAAAAAAAD/////////n/////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOP//////////AAAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPH///////wE/AAAAAAAAAAAAAAAAAAAAAAAD///////////////////3///////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADn/////4DwAPgAAAAAAAAAAAAAAAAAAAAAAH///////////////////h///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB3/////gAAAPgAAAAAAAAAAAAAAAAAAAAAAP///////////////////h///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB7////+AAAAPgAAAAAAAAAAAAAAAAAAAAAD////////////////////g///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH9////8AAAAPgAAAAAAAAAAAAAAAAAAAAAH///////////////5////wf//////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8f///8AAAAPwgAAAAAAAAAAAAAAAAAAAAH///////////////x////4H//////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///8AAAAHz4AAAAAAAAAAAAAAAAAAAAP///////////////w////+D9/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOH///8AAAADyQAAAAAAAAAAAAAAAAAAAAf///////////////4f///+gS/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHH///8AAAADwQAAAAAAAAAAAAAAAAAAAA////////////////4f///+wG/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHh///4AAAABxgAAAAAAAAAAAAAAAAAAAA////////////////8P////wOB///////////////////+IAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHg///4AAAAABgAAAAAAAAAAAAAAAAAAAB////////////////+P////geAAAP////////////////8cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwf//4AAAAABgAAAAAAAAAAAAAAAAAAAB////////////////+P//////AAAP////////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYP//4AAAAAAgAAAAAAAAAAAAAAAAAAAD/////////////////D//////8AAP////////////////g8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcH//4AAAAPgAAAAAAAAAAAAAAAAAAAAH/////////////////B//////8AAB///////////////+A4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYH//4AAAB/5AAAAAAAAAAAAAAAAAAAAH/////////////////g///////AAA///////////////8A4AAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAD//4AAAB3/gAAAAAAAAAAAAAAAAAAAP/////////////////w///////AAA///////3//////+gAQAAAAAAAAAAAAAAAAAAAAAAAAABYAAAAAAAAAAAAAAAAD//4AABDAfwAAAAAAAAAAAAAAAAAAAP/////////////////w//////+AAAf//////j//////wAAQAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAB//8AA/gAB+AAAAAAAAAAAAAAAAAAAf/////////////////4//////+AAAf/////AD////+HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAD//8AB/gAB/gAAAAAAAAAAAAAAAAAAf/////////////////wf/////4AAAOf////gD////8GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAD//8AB/AAAfwAAAAAAAAAAAAAAAAAAH/////////////////wf/////4AAAAf///+AB////4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAB//+AD+AAA/n+AAAAAAAAAAAAAAAAAH/////////////////4H/////wAAAAf///8AA////wPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAA///AD/AAAAD/AAAAAAAAAAAAAAAAAH/////////////////4H/////wAAAAf///4AAf///wfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAP//4/+AAAgd/3AAAAAAAAAAAAAAAAH/////////////////4D/////wAAAAf///gAAP///weAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////+AAB8f/ngAAAAAAAAAAAAAAAH/////////////////8B/////AAAAAP///AAAP///4IAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////8AAA8AwHgAAAAAAAAAAAAAAAH/////////////////+B////+AAAAAP//+AAAH///8AAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAH/////////////////+A////4AAAAAP//4AAAH///8AAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAP//////////////////Af///QAAAAAH//4AAAH///+AAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//4QAAAAAAAAAAAAAAAAAAAAAAH//////////////////Af//4AAAAAAH//wAAAP3///gAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHD///AAAAAAAAAAAAAAAAAAAAAAP//////////////////gf//4AAAAAAH//AAAAGH///gAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAP//////////////////wf//gAAAAAAD/+AAAAAH///wAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAA///////////////////4f/8AAAAAAAD/+AAAAAH///wAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAAAAAAAAAAAAAAAAf//////////////////+P/wAAAAAAAB/+AAAAAD///wAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAAAAAAAAAAAAAAAAP///////////////////P+gAAAAAAAB/+AAAAAD///4AAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAAAAAAAAAAP////////////////////8AAAAAAAAB/+AAAAAB///4AAA9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAAP////////////////////gAAAAAAAAB/8AAAAAB///4AAAYOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wAAAyAAAAAAAAAAAAAAAAAP///////////////////4ABgAAAAAAA/8AAAAAD4f/4AAAIHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAD2AAAAAAAAAAAAAAAAAH///////////////////4AHgAAAAAAA/8AAAAABwP/4AAAHnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAA/ngAAAAAAAAAAAAAAAAD///////////////////4B/gAAAAAAAf8AAAAABwP/gAABDvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAB///H+AAAAAAAAAAAAAAA///////////////////8f/gAAAAAAAP8AAAAADgP/AAADH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAB////uAAAAAAAAAAAAAAA//////////////////////AAAAAAAAP8AAAAABgD+AAAGD2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4MD/f//4AAAAAAAAAAAAAAAf/////////////////////AAAAAAAAPyAAAAABgA4AAAMDyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+/H////+AAAAAAAAAAAAAAAP/////////////////////AAAAAAAAH7AAAAABwBwAAAcBjgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////AAAAAAAAAAAAAAAH////////////////////+AAAAAAAAHngAAAADwAgAAAQAngAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/x//////gAAAAAAAAAAAAAAH////////////////////+AAAAAAAADHgAAAAD4AAAAAgD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADx//////wAAAAAAAAAAAAAAD////////////////////8AAAAAAAABHwAAAAD4AAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAw//////8AAAAAAAAAAAAAAB////////////////////8AAAAAAAAAHwAAAAAYAAAAAAHvwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAA////////////////////4AAAAAAAAAHwAAAAAfAAAABgCegAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////+EAAAAAAAAAAAAAAP///////////////////4AAAAAAAAADwAAAAAPgAAADwAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////gAAAAAAAAAAAAAD///4D//////////////wAAAAAAAAACAAAAAAPwAAAH4ACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAB//+AD//////////////wAAAAAAAAAAAAAAD4PwAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////+AAAAAAAAAAAAAB/h4AD//////////////gAAAAAAAAAAAAAAD8H4AAA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////AAAAAAAAAAAAAAIAAAB7/////////////AAAAAAAAAAAAAAAB+H4AAA/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////AAAAAAAAAAAAAAAAAAAB////////////+AAAAAAAAAAAAAAAA/n4AAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////AAAAAAAAAAAAAAAAAAAAf///////////+AAAAAAAAAAAAAAAAPz4AAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////AAAAAAAAAAAAAAAAAAAAf///////////8AAAAAAAAAAAAAAAAH78AA//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAf///////////wAAAAAAAAAAAAAAAAH/8AE//4AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////4AAAAAAAAAAAAAAAAAAAf///////////AAAAAAAAAAAAAAAAAB/eAH//wACHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////4AAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAB/mAP//4cGPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////wAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAA/4AP//8/8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////gAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAA/8Af//h/4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////+AAAAAAAAAAAAAAAAAAA///////////wAAAAAAAAAAAAAAAAAAf4AP//hgAEAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////+4AAAAAAAAAAAAAAAAAB///////////gAAAAAAAAAAAAAAAAAAP4AH//zvgCH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAB///////////AAAAAAAAAAAAAAAAAAAP+AH//D+gAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////gAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAH/AD//D+AAB+DgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////0AAAAAAAAAAAAAAAAA//////////8AAAAAAAAAAAAAAAAAAAH/wD//D8AAA+P8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////+AAAAAAAAAAAAAAAAP/////////4AAAAAAAAAAAAAAAAAAAD/wD//H+ADh+f/gAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////AAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAAAB/4Av+D+B/4f//8AAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////gAAAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAAAAA/wAAeB+AwEf///wADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////wAAAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAAAAAfwAASBnAAAY///4AHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////8AAAAAAAAAAAAAAAB/////////gAAAAAAAAAAAAAAAAAAAAPwAAABtgAAAf//8AHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAB/////////AAAAAAAAAAAAAAAAAAAAAHwAAADjgAACB//8J8EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAA/////////AAAAAAAAAAAAAAAAAAAAAB+AAABhAAADA///P4GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////4AAAAAAAAAAAAAAA/////////AAAAAAAAAAAAAAAAAAAAAAfhAAAAAAADA///3wDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////4AAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAA//8AAAAAACAf//wADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////4AAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAAP/8AAAAAAAAf//gAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////4AAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAAA//gAAAAAAA///wAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////wAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAAAB/89zB4AAB/+D4AAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////wAAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAAAAAQ//HwAAAB+B4AAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////gAAAAAAAAAAAAAAAf////////wAAAAAAAAAAAAAAAAAAAAAAAABhAfAAAAA8A+AAAaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////gAAAAAAAAAAAAAAAP////////wAAAAAAAAAAAAAAAAAAAAAAAAAHwcAAAAAAAfgAAdAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////AAAAAAAAAAAAAAAAP////////4AAAAAAAAAAAAAAAAAAAAAAAAAAw4AAAAAAAfwAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////+AAAAAAAAAAAAAAAAH////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAwAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////8AAAAAAAAAAAAAAAAH////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////4AAAAAAAAAAAAAAAAH////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAdYAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////4AAAAAAAAAAAAAAAAP////////4AAcAAAAAAAAAAAAAAAAAAAAAAAAAAD/8AeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAP////////8AAcAAAAAAAAAAAAAAAAAAAAAAAAAAH/8AfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAf////////8AAcAAAAAAAAAAAAAAAAAAAAAAAAAAP/4AfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////gAAAAAAAAAAAAAAAAf////////8AB+AAAAAAAAAAAAAAAAAAAAAAAAAYf/4AfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////gAAAAAAAAAAAAAAAA/////////8AA+AAAAAAAAAAAAAAAAAAAAAAAAB8//wAfQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////gAAAAAAAAAAAAAAAA/////////8AB+AAAAAAAAAAAAAAAAAAAAAAAAD///wAf4AAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////gAAAAAAAAAAAAAAAA/////////4AH+AAAAAAAAAAAAAAAAAAAAAAAAH///wAf4AAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////gAAAAAAAAAAAAAAAB/////////4Af+AAAAAAAAAAAAAAAAAAAAAAAAP///+A/4AAAAAAGAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////gAAAAAAAAAAAAAAAB/////////4D/+AAAAAAAAAAAAAAAAAAAAAAAA/////A/4AAAAAADAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////AAAAAAAAAAAAAAAAB/////////gD/8AAAAAAAAAAAAAAAAAAAAAAAB/////w/8AAAAAABAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////AAAAAAAAAAAAAAAAB/////////AH/4AAAAAAAAAAAAAAAAAAAAAAAD/////5/8AAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////AAAAAAAAAAAAAAAAB////////4AD/4AAAAAAAAAAAAAAAAAAAAAAAD///////+AAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAB////////wAD/4AAAAAAAAAAAAAAAAAAAAAAAD///////+AAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAA////////gAD/4AAAAAAAAAAAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAAf//////+AAD/4AAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAAAAAAf//////+AAD/wAAAAAAAAAAAAAAAAAAAAAAD/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////8AAAAAAAAAAAAAAAAAP//////8AAD/wAAAAAAAAAAAAAAAAAAAAAAP/////////8AAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAP//////8AAH/gAAAAAAAAAAAAAAAAAAAAAB//////////8AAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAH//////+AAP/gAAAAAAAAAAAAAAAAAAAAAP//////////+AAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAH//////+AAP/AAAAAAAAAAAAAAAAAAAAAA///////////+AAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////gAAAAAAAAAAAAAAAAAD///////AAP/AAAAAAAAAAAAAAAAAAAAAB////////////wAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////gAAAAAAAAAAAAAAAAAD///////AAP/AAAAAAAAAAAAAAAAAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////gAAAAAAAAAAAAAAAAAAD///////AAH/AAAAAAAAAAAAAAAAAAAAAB////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////AAAAAAAAAAAAAAAAAAAD///////AAH/AAAAAAAAAAAAAAAAAAAAAB////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////8AAAAAAAAAAAAAAAAAAAD//////+AAH+AAAAAAAAAAAAAAAAAAAAAD////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAAAAAAAAAAAAAAB//////4AAD+AAAAAAAAAAAAAAAAAAAAAB////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAAAAAAAAAAAAAAAAAB//////gAAB4AAAAAAAAAAAAAAAAAAAAAA/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAAAAAAAAAAAAAAAAAB//////AAAAgAAAAAAAAAAAAAAAAAAAAAD/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAB//////AAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAAf////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////+AAAAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////4AAAAAAAAAAAAAAAAAAAAAH////8AAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////wAAAAAAAAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////wAAAAAAAAAAAAAAAAAAAAAB////wAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////gAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAH////w///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAAAAAAAAAA///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAH///4Af/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAH//+AAD/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////4AAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//4AAB/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAAAAAAAAAAA//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAA9////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////gAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+CAAAA5////4AAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////+eAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAT////wAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAH////wAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///AAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///AAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAAAAAAAf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHPAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYYAAAAAAAPPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//zgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf4AAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAfoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAb///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAb//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//wACQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP3wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAeAABAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAYAAAB/AA/wAAgAH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAAAAAA8AAAP/////gH///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////AIAAAAAP////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4//AAAB//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////gAAP//////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AH/////////wAA/////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAef/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/4P/////////wAB//////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAEAID4AAA/////////////wH////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/f/wAAAAAAAAAAAAAAAAAAAAAA/4///wf/////////////8AP////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAAAACAAA//////////////////////gP///////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///4AAAAAAAAAAAAAAAAHH/+f//////////////////////B/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAB/iAAAAAAB//n/4AAAAAAAAAAAAAAAAf/////////////////////////8B/////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAAAA//n/8AAAAAAAAAAAAAAAB/////////////////////////////////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAP/BAAQAAAAAQP/8AAAAAAAAAAAAAAAf////////////////////////////////////////////////////////////+AAAAAAAAAAAAAAAAAAAAHgQIAAAAH/wf//8AwgD///+AAAAAAAAAAAAAAH/////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAA8/wAgAAH/////////////+AAAAAAAAAAAAAAH/////////////////////////////////////////////////////////////4AAAAAAAAAAAAAAAAAB//+Hv//5AAD/////////////8AAAAAAAAAAAAAAD////////////////////////////////////////////////////////////+AAAAAAAAAAAAAAAAAD/////////+A8P////////////AAAAAAAAAAAAAAAP////////////////////////////////////////////////////////////wAAAAAAAAAAAAAAAeP/////////////////////////8AAAAAAAAAAAAAAD/////////////////////////////////////////////////////////////AAAAAAAAAAAAAAAAf//////////////////////////gAAAAAAAAAAAAAB/////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAf/////////////////////////wAAAAAAAAAAAAD///////////////////////////////////////////////////////////////8AAAAAAAAAAAAYAAP/////////////////////////4AAAAAAAAAAAAAP///////////////////////////////////////////////////////////////4AAAAAAAAAAAAf///////////////////////////AAAAAAAAAAAAAAD////////////////////////////////////////////////////////////////+AAAAAAAAAAAAf///////////////////////////4AAAAAAAAIAAAD/////////////////////////////////////////////////////////////////+AAAAAAAAAAHwf///////////////////////////gAAAAAAAH/4AA///////////////////////////////////////////////////////////////////8AAAAAAAAAP8A//////////////////////////gAAAAAAAAP/4AA///////////////////////////////////////////////////////////////////8AAAAAAAAAB/Af/////////////////////////AAAAAAAAAf/8AA//////////////////////////////////////////////////////////////////8AAAAAAAAAAAQAAAH///////////////////////4AAAAGAAD//8AAAA///////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAf///////////////////////8AB//gA///8AAAAP//////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAB/////////////////////////wA//gB//4AAAH////////////////////////////////////////////////////////////////4AAAAAAAAAAAAAD//////////////////////////////gBAAAQAAP//////////////////////////////////////////////////////////////////+AAAAAAAAAAAAAAP//////////////////////////////AAAAP/h////////////////////////////////////////////////////////////////////AAAAAAAAAAAAAAA///////////////////////////////gA////////////////////////////////////////////////////////////////////////8AAAAAAAAAAAAAB///////////////////////////////5//////////////////////////////////////////////////////////////////////////gAAAAAAAAAAAAB///////////////////////////////////////////////////////////////////////////////////////////////////////////wAAAAAAIAAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////4AAAf4f+AAAAAB/////////////////////////////////////////////////////////////////////////////////////////////////////////////4/////wAAAAA//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+AP////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////",Jw=Uint8Array.from(atob($w),r=>r.charCodeAt(0));function Y_(r,e){let t=(Math.floor((r+180)*2)%720+720)%720,n=Math.max(0,Math.min(359,Math.floor((90-e)*2)));return(Jw[n*90+(t>>3)]&128>>(t&7))!==0}function fu(r,e,t,n,i,s,o,a,A){let l=2*(i+s);for(let c=0;c<o;c+=1){let u=(c+Math.random()*.65)/o*l,h=0,f=0;u<i?(h=-i/2+u,f=s/2):u<i+s?(h=i/2,f=s/2-(u-i)):u<2*i+s?(h=i/2-(u-i-s),f=-s/2):(h=-i/2,f=-s/2+(u-2*i-s)),r.push({x:e+h,y:t+f,z:n,brightness:a,isSatellite:A})}}function du(r,e,t,n,i,s,o,a,A,l){for(let c=0;c<a;c+=1){let u=(c+Math.random()*.5)/a;r.push({x:e+(i-e)*u,y:t+(s-t)*u,z:n+(o-n)*u,brightness:A,isSatellite:l})}}function jw(r){let e=[],t=f=>Math.max(4,Math.round(f*r/6e3));fu(e,0,0,0,2.72,1.72,t(520),1,0),fu(e,-1.94,-.1,.26,.66,1.12,t(220),.94,1),fu(e,1.96,.26,.22,.88,.64,t(210),.94,1),fu(e,1.72,-.56,.34,.68,.42,t(150),.9,1),du(e,-1.36,.05,.02,-1.61,-.02,.24,t(45),.78,1),du(e,-1.36,-.34,.02,-1.61,-.42,.26,t(35),.78,1),du(e,1.36,.28,.02,1.52,.26,.2,t(42),.78,1),du(e,1.24,-.48,.04,1.38,-.54,.32,t(38),.74,1);let n=[{cx:0,cy:0,cz:.015,w:2.72,h:1.72,satellite:0,share:.49,kind:"editor"},{cx:-1.94,cy:-.1,cz:.275,w:.66,h:1.12,satellite:1,share:.22,kind:"database"},{cx:1.96,cy:.26,cz:.235,w:.88,h:.64,satellite:1,share:.16,kind:"preview"},{cx:1.72,cy:-.56,cz:.355,w:.68,h:.42,satellite:1,share:.13,kind:"terminal"}],i=r-e.length,s="#e6eef8",o="#80b9ff",a="#ffcb5a",A="#9cdbb1",l="#ff3030",c="#f090ff",u="#30ff30",h="#3090ff";return n.forEach((f,m)=>{let g=document.createElement("canvas");g.width=800,g.height=Math.round(800*f.h/f.w);let p=g.getContext("2d",{willReadFrequently:!0});if(!p)throw new Error("Unable to create workspace particle targets");let d=g.width,M=g.height;p.save(),p.beginPath(),p.rect(14,14,d-28,M-28),p.clip(),p.textBaseline="middle",p.font="20px monospace";let y=(R,x,v,C=s)=>{p.fillStyle=C,p.fillText(R,x,v)},_=(R,x,v,C,P=s)=>{p.strokeStyle=P,p.lineWidth=2,p.beginPath(),p.moveTo(R,x),p.lineTo(v,C),p.stroke()};f.kind==="editor"?(y("CODE / EVLOID",32,34,s),y("main  \u2022",660,34,a),_(22,68,d-22,68),y("app.tsx  *",35,95,a),y("TypeScript",620,95,o),_(22,112,d-22,112,"#8a8a8a"),[["01  ","import ","{ createApp } from './core';"],["02  ","import ","{ build } from './studio';"],["03  ","",""],["04  ","const ","project = createApp({"],["05  ","  name: ","'EVLOID',"],["06  ","  craft: ","'digital experiences',"],["07  ","  launch: ","() => build()"],["08  ","","});"],["09  ","",""],["10  ","","project.launch();"]].forEach(([x,v,C],P)=>{let D=132+P*31;y(x,35,D,"#8a8a8a"),y(v,85,D,o),y(C,85+p.measureText(v).width,D,P===4||P===5?A:s)}),y("|",289,411,l),y("Ln 10   TypeScript",510,M-25,"#8a8a8a")):f.kind==="database"?(p.font="31px monospace",y("SQL / DATABASE",34,42,a),_(25,85,d-25,85),y("evloid_db",34,132,o),_(34,162,720,162,"#8a8a8a"),["SELECT","  project, status","FROM projects","WHERE active = true;","","RESULTS","id   project    status","01   website    live","02   api        ready"].forEach((x,v)=>y(x,34,208+v*65,v===0||v===2||v===3?o:v===5?a:v>=7?A:s)),_(34,570,720,570,"#8a8a8a"),y("connected  \u2022",34,860,h)):f.kind==="preview"?(p.font="25px monospace",y("LIVE PREVIEW",30,34,a),_(20,65,d-20,65),y("localhost:3000",34,92,o),_(28,115,d-28,115),p.font="900 25px Orbitron, monospace",y("EVLOID",55,155,s),p.font="25px monospace",y("BUILD SOMETHING",55,208,h),_(55,244,600,244,"#8a8a8a"),_(55,268,520,268,"#8a8a8a"),p.strokeStyle=a,p.strokeRect(55,305,230,48),y("EXPLORE",80,329,a),y("LIVE  \u2022",610,M-28,h)):(p.font="28px monospace",y("GIT / DEPLOY",30,42,a),_(20,75,d-20,75),y("> npm run build",34,120,s),y("  compiling...",34,165,u),y("> git push origin main",34,210,s),y("  deploy successful",34,255,A),y("> _",34,300,l)),p.restore();let S=p.getImageData(0,0,d,M).data,T=[];for(let R=14;R<M-14;R+=2)for(let x=14;x<d-14;x+=2){let v=(R*d+x)*4,C=S[v+3]/255;if(C<.18)continue;let P=S[v],D=S[v+1],B=S[v+2],F=P>230&&D<90&&B<90?4:D>220&&P<90?6:P>180&&B>180&&D<180?5:B>220&&P<100?7:P>230&&D>150&&B<130?2:D>170&&P<190&&B<200?3:B>220&&P<180?1:0;T.push({x:f.cx+(x/d-.5)*f.w,y:f.cy+(.5-R/M)*f.h,z:f.cz,brightness:.7+C*.3,isSatellite:f.satellite,style:F,content:!0})}if(!T.length)throw new Error("Workspace panel particle target is empty");let b=m===n.length-1?r-e.length:Math.floor(i*f.share);for(let R=0;R<b;R+=1)e.push(T[Math.floor((R+.5)*T.length/b)])}),e}function Qw(){let r=[],e=[],t=(s,o,a,A,l,c)=>{let u=o-l/2,h=o+l/2,f=a-c/2,m=a+c/2;s.push(u,m,A,h,m,A,h,m,A,h,f,A,h,f,A,u,f,A,u,f,A,u,m,A)};t(r,0,0,0,2.72,1.72),r.push(-1.36,.68,0,1.36,.68,0),t(e,-1.94,-.1,.26,.66,1.12),e.push(-2.27,.3,.26,-1.61,.3,.26),t(e,1.96,.26,.22,.88,.64),e.push(1.52,.46,.22,2.4,.46,.22),t(e,1.72,-.56,.34,.68,.42),e.push(-1.36,.05,.02,-1.61,-.02,.24,-1.36,-.34,.02,-1.61,-.42,.26,1.36,.28,.02,1.52,.26,.2,1.24,-.48,.04,1.38,-.54,.32);let n=new an;n.setAttribute("position",new vn(r,3));let i=new an;return i.setAttribute("position",new vn(e,3)),{geometry:n,satelliteGeometry:i}}function Z_(r,e,t){let n=new Qt;r.add(n);let i=t||(navigator.hardwareConcurrency||4)<8,s=i?5400:10800,o=i?300:650,a=1.48,A=jw(s),l=new Float32Array(s*3),c=new Float32Array(s*3),u=new Float32Array(s*4),h=new Float32Array(s*2),f=new Float32Array(s),m=new Float32Array(s),g=Math.PI*(3-Math.sqrt(5)),p=s*8,d=[];for(let w=0;w<p;w+=1){let X=1-2*((w+.5)/p),Q=Math.sqrt(Math.max(0,1-X*X)),ee=g*w,te=Math.cos(ee)*Q,Ae=Math.sin(ee)*Q,le=Math.asin(X)*180/Math.PI,he=Math.atan2(Ae,te)*180/Math.PI;Y_(he,le)&&d.push(te,X,Ae)}let M=d.length/3;for(let w=0;w<s;w+=1){let X=Math.floor((w+.5)*M/s)*3;l[w*3]=d[X]*a,l[w*3+1]=d[X+1]*a,l[w*3+2]=d[X+2]*a;let Q=A[w];f[w]=Q.style||0,m[w]=Q.content?1:0,c[w*3]=Q.x,c[w*3+1]=Q.y,c[w*3+2]=Q.z,u[w*4]=Math.random(),u[w*4+1]=Math.random(),u[w*4+2]=Math.random(),u[w*4+3]=Math.random(),h[w*2]=.9+u[w*4+1]*.1,h[w*2+1]=Q.brightness*(Q.isSatellite>.5?-1:1)}let y=new an;y.setAttribute("position",new wt(l,3)),y.setAttribute("aWebPos",new wt(c,3)),y.setAttribute("aSeed",new wt(u,4)),y.setAttribute("aRole",new wt(h,2)),y.setAttribute("aUiStyle",new wt(f,1)),y.setAttribute("aUiContent",new wt(m,1));let _={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uMorph:{value:0},uSwirl:{value:0},uSatellites:{value:0},uGlobeAngle:{value:-Math.PI/4},uGlobeYOffset:{value:0},uWebTilt:{value:new st(0,0)},uWorkspaceScale:{value:1}},S=new Xn({transparent:!0,depthWrite:!1,blending:js,uniforms:_,vertexShader:`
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
    `}),T=new Ir(y,S);n.add(T);let b=new an,R=Dt.degToRad(11.0168),x=Dt.degToRad(76.9558);b.setAttribute("position",new vn([Math.cos(R)*Math.cos(x)*a*1.012,Math.sin(R)*a*1.012,Math.cos(R)*Math.sin(x)*a*1.012],3));let v=new Xn({transparent:!0,depthWrite:!1,blending:js,uniforms:_,vertexShader:`uniform float uTime, uGlobeAngle, uGlobeYOffset, uPixelRatio, uMorph; varying float vVisible;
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
    }`}),C=new Ir(b,v);n.add(C);let P=new Float32Array(o*3),D=new Float32Array(o*2),B=Math.ceil(Math.sqrt(o*1.7)),F=Math.ceil(o/B);for(let w=0;w<o;w+=1){let X=w%B,Q=Math.floor(w/B);P[w*3]=(X+Math.random())/B,P[w*3+1]=(Q+Math.random())/F,D[w*2]=Math.random(),D[w*2+1]=Math.random()}let N=new an;N.setAttribute("position",new wt(P,3)),N.setAttribute("aDustSeed",new wt(D,2));let k=new Xn({transparent:!0,depthWrite:!1,depthTest:!1,blending:js,uniforms:{uTime:_.uTime,uPixelRatio:_.uPixelRatio},vertexShader:`attribute vec2 aDustSeed; uniform float uTime, uPixelRatio; varying float vDustAlpha;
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
        gl_FragColor = vec4(.949, .957, .945, glow); }`}),O=new Ir(N,k);O.frustumCulled=!1,O.renderOrder=-10,r.add(O);let{geometry:K,satelliteGeometry:L}=Qw(),j=new Pr({color:15922417,transparent:!0,opacity:0,depthWrite:!1}),ae=new Pr({color:15922417,transparent:!0,opacity:0,depthWrite:!1}),pe=new Qt,V=new cs(K,j),Z=new cs(L,ae);pe.add(V,Z),n.add(pe);let ne={morph:0,swirl:0,wireframe:0,satellites:0},re=0,ve=0,Ne=0,Te=0,Le=0,ke=0,ue=0,U=!1;function xt(){!e&&!U&&matchMedia("(hover: none), (pointer: coarse)").matches&&(U=!0,ue=8)}let Fe=w=>{let X=Dt.clamp(w,0,1);return X*X*(3-2*X)};function q(w,X){_.uPixelRatio.value=Math.min(window.devicePixelRatio||1,w<700?1.5:2);let Q=w/Math.max(1,X),ee=Q<.72?.62:Q<1.05?.78:1;n.scale.setScalar(ee);let te=Q<.72?6.9:Q<1.05?6:5.35,Ae=2*Math.tan(Dt.degToRad(21))*te,le=Math.max(0,Math.min(Ae*.26,Ae*.46-a*ee)),he=Math.min(45,Math.max(35,X*.05));_.uGlobeYOffset.value=w<=760?Math.max(0,le-Ae*he/Math.max(1,X))/ee:0;let Ve=Ae*.7/(1.72*ee),oe=Ae*Q*.74/(4.8*ee);_.uWorkspaceScale.value=Math.max(.1,Math.min(Ve,oe,1.55))}function be(w,X){!e&&!U&&(U=!0,ue=0),re=Dt.clamp(w,-1,1),ve=Dt.clamp(X,-1,1)}function ot(w){Le=Dt.clamp(w,0,1)}function Ee(w){if(!e&&(ke+=w,U)){let Ve=ue%13,oe=Fe(Ve/2.5),ce=Fe((Ve-2.5-3)/2.5);ne.morph=oe*(1-ce),ne.wireframe=ne.morph,ne.satellites=ne.morph;let Oe=Ve<2.5+3?1:-1;ne.swirl=Oe*Math.sin(ne.morph*Math.PI)*.8,ue+=w}Ne+=(re-Ne)*.06,Te+=(ve-Te)*.06,_.uTime.value=ke,_.uMorph.value=ne.morph,_.uSwirl.value=ne.swirl,_.uSatellites.value=ne.satellites,_.uGlobeAngle.value=-Math.PI/4+Math.sin(ke*.16)*(Math.PI/12);let X=Math.sin(ke*.45)*.18*ne.morph+Ne*.16,Q=Math.cos(ke*.35)*.07*ne.morph-Te*.12;_.uWebTilt.value.set(X,Q),pe.rotation.set(Q,X,0),pe.scale.setScalar(_.uWorkspaceScale.value),j.opacity=ne.wireframe*.34,ae.opacity=ne.wireframe*ne.satellites*.28;let ee=Dt.lerp(.65,1,ne.satellites);Z.scale.setScalar(ee),n.position.y=.08+Le*.65,n.position.z=-Le*2.2}function I(){r.remove(n),r.remove(O),b.dispose(),v.dispose(),y.dispose(),S.dispose(),N.dispose(),k.dispose(),K.dispose(),L.dispose(),j.dispose(),ae.dispose()}return{start:xt,resize:q,setPointer:be,setScrollProgress:ot,update:Ee,dispose:I}}var bn=()=>matchMedia("(max-width: 900px) and (pointer: coarse)").matches,OA=new Set;function K_(r){bn()&&(r.isActive?OA.add(r):OA.delete(r),document.documentElement.classList.toggle("mobile-pin-active",OA.size>0))}function $_(r){r&&(OA.delete(r),document.documentElement.classList.toggle("mobile-pin-active",OA.size>0))}function ds(r){let e=Math.min(window.devicePixelRatio||1,1),t=0,n=0,i=0;return r(e),s=>{let o=s-t;if(t=s,o<=0||o>200){n=0,i=0;return}i++,o>28&&n++,i>=45&&(n/i>.6&&e>.75&&(e=.75,r(e)),i=0,n=0)}}function pu(r,e){let t=document.querySelector(r);if(!bn()||!t||!("IntersectionObserver"in window)){e();return}let n=new IntersectionObserver(i=>{i.some(s=>s.isIntersecting)&&(n.disconnect(),e())},{rootMargin:"100% 100%"});n.observe(t)}function J_(r,e,t){let n=new Li({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"}),i=bn(),s=i?ds(S=>n.setPixelRatio(S)):null;n.setClearColor(328965,0),n.outputColorSpace=bt;let o=new qn,a=new jt(42,1,.1,40);a.position.set(0,0,5.4),a.lookAt(0,0,0);let A=Z_(o,t,i),l=!0,c=!1,u=0,h=0,f=()=>{!u&&!c&&l&&!document.hidden&&(u=requestAnimationFrame(m))};function m(S){if(u=0,c||!l||document.hidden)return;s?.(S);let T=h?Math.min((S-h)/1e3,.05):.016;h=S,A.update(T),n.render(o,a),t?h=0:f()}function g(){let S=Math.max(1,r.clientWidth),T=Math.max(1,r.clientHeight),b=S/T;i||n.setPixelRatio(Math.min(window.devicePixelRatio||1,S<700?1.25:1.75)),n.setSize(S,T,!1),a.aspect=b,a.position.z=b<.72?6.9:b<1.05?6:5.35,a.updateProjectionMatrix(),A.resize(S,T),f()}let p=new IntersectionObserver(S=>{l=S[0].isIntersecting,l?(h=0,f()):u&&(cancelAnimationFrame(u),u=0,h=0)},{threshold:0});p.observe(e);let d=new ResizeObserver(g);d.observe(r);let M=()=>{document.hidden?u&&(cancelAnimationFrame(u),u=0,h=0):(h=0,f())};document.addEventListener("visibilitychange",M);let y=S=>{if(t||S.pointerType!=="mouse")return;let T=e.getBoundingClientRect(),b=((S.clientX-T.left)/Math.max(1,T.width)-.5)*2,R=((S.clientY-T.top)/Math.max(1,T.height)-.5)*2;A.setPointer(b,R),f()},_=()=>{A.setPointer(0,0),f()};return matchMedia("(hover: hover) and (pointer: fine)").matches&&(e.addEventListener("pointermove",y,{passive:!0}),e.addEventListener("pointerleave",_)),e.classList.add("has-promise-webgl"),g(),{ready:Promise.resolve(!0),start(){t||(A.start(),h=0,f())},setScrollProgress(S){A.setScrollProgress(S),f()},dispose(){c=!0,u&&cancelAnimationFrame(u),p.disconnect(),d.disconnect(),document.removeEventListener("visibilitychange",M),e.removeEventListener("pointermove",y),e.removeEventListener("pointerleave",_),A.dispose(),n.dispose()}}}function sd(r,e){if(e===Nf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===aa||e===BA){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let A=0;A<a.count;A++)o.push(A);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===aa)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var cr=class extends sr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ur.extractUrlBase(e);o=Ur.resolveURL(l,this.path)}else o=Ur.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},A=new na(this.manager);A.setPath(this.path),A.setResponseType("arraybuffer"),A.setRequestHeader(this.requestHeader),A.setWithCredentials(this.withCredentials),A.load(e,function(l){try{s.parse(l,o,function(c){t(c),s.manager.itemEnd(e)},a)}catch(c){a(c)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},A=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(A.decode(new Uint8Array(e,0,4))===n0){try{o[lt.KHR_BINARY_GLTF]=new Ed(e)}catch(u){i&&i(u);return}s=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else s=JSON.parse(A.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Nd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let u=this.pluginCallbacks[c](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let c=0;c<s.extensionsUsed.length;++c){let u=s.extensionsUsed[c],h=s.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:o[u]=new cd;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Rd(s,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[u]=new Cd;break;case lt.KHR_MESH_QUANTIZATION:o[u]=new Pd;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function eT(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ld=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,A=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,c=new Xe(16777215);A.color!==void 0&&c.setRGB(A.color[0],A.color[1],A.color[2],yn);let u=A.range!==void 0?A.range:0;switch(A.type){case"directional":l=new Yt(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Js(c),l.distance=u;break;case"spot":l=new TA(c),l.distance=u,A.spot=A.spot||{},A.spot.innerConeAngle=A.spot.innerConeAngle!==void 0?A.spot.innerConeAngle:0,A.spot.outerConeAngle=A.spot.outerConeAngle!==void 0?A.spot.outerConeAngle:Math.PI/4,l.angle=A.spot.outerConeAngle,l.penumbra=1-A.spot.innerConeAngle/A.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+A.type)}return l.position.set(0,0,0),kr(l,A),A.intensity!==void 0&&(l.intensity=A.intensity),l.name=t.createUniqueName(A.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(A){return n._getNodeRef(t.cache,a,A)})}},cd=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return mi}extendParams(e,t,n){let i=[];e.color=new Xe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],yn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,bt))}return Promise.all(i)}},ud=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},hd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new st(a,a)}return Promise.all(s)}},fd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},pd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],yn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,bt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},md=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(a[0],a[1],a[2],yn),Promise.all(s)}},_d=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(a[0],a[1],a[2],yn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,bt)),Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},bd=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],A=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(A=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,A);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Sd=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],A=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(A=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,A);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wd=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let A=i.byteOffset||0,l=i.byteLength||0,c=i.count,u=i.byteStride,h=new Uint8Array(a,A,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(c,u,h,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(c*u);return o.decodeGltfBuffer(new Uint8Array(f),c,u,h,i.mode,i.filter),f})})}else return null}},Td=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Di.TRIANGLES&&l.mode!==Di.TRIANGLE_STRIP&&l.mode!==Di.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],A={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(c=>(A[l]=c,A[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let c=l.pop(),u=c.isGroup?c.children:[c],h=l[0].count,f=[];for(let m of u){let g=new $e,p=new G,d=new Ci,M=new G(1,1,1),y=new _A(m.geometry,m.material,h);for(let _=0;_<h;_++)A.TRANSLATION&&p.fromBufferAttribute(A.TRANSLATION,_),A.ROTATION&&d.fromBufferAttribute(A.ROTATION,_),A.SCALE&&M.fromBufferAttribute(A.SCALE,_),y.setMatrixAt(_,g.compose(p,d,M));for(let _ in A)if(_==="_COLOR_0"){let S=A[_];y.instanceColor=new ls(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,A[_]);Ut.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return c.isGroup?(c.clear(),c.add(...f),c):f[0]}))}},n0="glTF",FA=12,j_={JSON:1313821514,BIN:5130562},Ed=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,FA),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==n0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-FA,s=new DataView(e,FA),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let A=s.getUint32(o,!0);if(o+=4,A===j_.JSON){let l=new Uint8Array(e,FA+o,a);this.content=n.decode(l)}else if(A===j_.BIN){let l=FA+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},A={},l={};for(let c in o){let u=Ld[c]||c.toLowerCase();a[u]=o[c]}for(let c in e.attributes){let u=Ld[c]||c.toLowerCase();if(o[c]!==void 0){let h=n.accessors[e.attributes[c]],f=da[h.componentType];l[u]=f.name,A[u]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(c){return new Promise(function(u,h){i.decodeDracoFile(c,function(f){for(let m in f.attributes){let g=f.attributes[m],p=A[m];p!==void 0&&(g.normalized=p)}u(f)},a,l,yn,h)})})}},Cd=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Pd=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},mu=class extends Lr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=a*2,l=a*3,c=i-t,u=(n-t)/c,h=u*u,f=h*u,m=e*l,g=m-l,p=-2*f+3*h,d=f-h,M=1-p,y=d-h+u;for(let _=0;_!==a;_++){let S=o[g+_+a],T=o[g+_+A]*c,b=o[m+_+a],R=o[m+_]*c;s[_]=M*S+y*T+p*b+d*R}return s}},tT=new Ci,Id=class extends mu{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return tT.fromArray(s).normalize().toArray(s),s}},Di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},da={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Q_={9728:xn,9729:fn,9984:Pc,9985:ia,9986:to,9987:Wi},e0={33071:ji,33648:Yo,10497:er},od={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nT={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},ad={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iT(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ii({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),r.DefaultMaterial}function Ao(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function kr(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rT(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,c=e.length;l<c;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],A=[];for(let l=0,c=e.length;l<c;l++){let u=e[l];if(n){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(h)}if(i){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(h)}if(s){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;A.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(A)]).then(function(l){let c=l[0],u=l[1],h=l[2];return n&&(r.morphAttributes.position=c),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=h),r.morphTargetsRelative=!0,r})}function sT(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function oT(r){let e,t=r.extensions&&r.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ad(t.attributes):e=r.indices+":"+Ad(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Ad(r.targets[n]);return e}function Ad(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Dd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function aT(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var AT=new $e,Nd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let A=a.match(/Version\/(\d+)/);i=n&&A?parseInt(A[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new SA(this.options.manager):this.textureLoader=new RA(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new na(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ao(s,a,i),kr(a,i),Promise.all(n._invokeAll(function(A){return A.afterRoot&&A.afterRoot(a)})).then(function(){for(let A of a.scenes)A.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,A=o.length;a<A;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let A=this.associations.get(o);A!=null&&this.associations.set(a,A);for(let[l,c]of o.children.entries())s(c,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Ur.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=od[i.type],a=da[i.componentType],A=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new wt(l,o,A))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],A=od[i.type],l=da[i.componentType],c=l.BYTES_PER_ELEMENT,u=c*A,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,g,p;if(f&&f!==u){let d=Math.floor(h/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,y=t.cache.get(M);y||(g=new l(a,d*f,i.count*f/c),y=new Jo(g,f/c),t.cache.add(M,y)),p=new jo(y,A,h%f/c,m)}else a===null?g=new l(i.count*A):g=new l(a,h,i.count*A),p=new wt(g,A,m);if(i.sparse!==void 0){let d=od.SCALAR,M=da[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,S=new M(o[1],y,i.sparse.count*d),T=new l(o[2],_,i.sparse.count*A);a!==null&&(p=new wt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let b=0,R=S.length;b<R;b++){let x=S[b];if(p.setX(x,T[b*A]),A>=2&&p.setY(x,T[b*A+1]),A>=3&&p.setZ(x,T[b*A+2]),A>=4&&p.setW(x,T[b*A+3]),A>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let A=n.manager.getHandler(o.uri);A!==null&&(a=A)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],A=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[A])return this.textureCache[A];let l=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=o.name||a.name||"",c.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(c.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return c.magFilter=Q_[h.magFilter]||fn,c.minFilter=Q_[h.minFilter]||Wi,c.wrapS=e0[h.wrapS]||er,c.wrapT=e0[h.wrapT]||er,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==xn&&c.minFilter!==fn,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[A]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,A=o.uri||"",l=!1;if(o.bufferView!==void 0)A=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let h=new Blob([u],{type:o.mimeType});return A=a.createObjectURL(h),A});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let c=Promise.resolve(A).then(function(u){return new Promise(function(h,f){let m=h;t.isImageBitmapLoader===!0&&(m=function(g){let p=new dn(g);p.needsUpdate=!0,h(p)}),t.load(Ur.resolveURL(u,s.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(A),kr(u,o),u.userData.mimeType=o.mimeType||aT(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",A),u});return this.sourceCache[e]=c,c}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let A=s.associations.get(o);o=s.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,A)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,A=this.cache.get(a);A||(A=new ta,ni.prototype.copy.call(A,n),A.color.copy(n.color),A.map=n.map,A.sizeAttenuation=!1,this.cache.add(a,A)),n=A}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,A=this.cache.get(a);A||(A=new Pr,ni.prototype.copy.call(A,n),A.color.copy(n.color),A.map=n.map,this.cache.add(a,A)),n=A}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let A=this.cache.get(a);A||(A=n.clone(),s&&(A.vertexColors=!0),o&&(A.flatShading=!0),i&&(A.normalScale&&(A.normalScale.y*=-1),A.clearcoatNormalScale&&(A.clearcoatNormalScale.y*=-1)),this.cache.add(a,A),this.associations.set(A,this.associations.get(n))),n=A}e.material=n}getMaterialType(){return ii}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},A=s.extensions||{},l=[];if(A[lt.KHR_MATERIALS_UNLIT]){let u=i[lt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],yn),a.opacity=h[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,bt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Pi);let c=s.alphaMode||ad.OPAQUE;if(c===ad.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,c===ad.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==mi&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new st(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==mi&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==mi){let u=s.emissiveFactor;a.emissive=new Xe().setRGB(u[0],u[1],u[2],yn)}return s.emissiveTexture!==void 0&&o!==mi&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,bt)),Promise.all(l).then(function(){let u=new o(a);return s.name&&(u.name=s.name),kr(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ao(i,u,s),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(A){return t0(A,a,t)})}let o=[];for(let a=0,A=e.length;a<A;a++){let l=e[a],c=oT(l),u=i[c];if(u)o.push(u.promise);else{let h;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=t0(new an,l,t),i[c]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let A=0,l=o.length;A<l;A++){let c=o[A].material===void 0?iT(this.cache):this.getDependency("material",o[A].material);a.push(c)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(A){let l=A.slice(0,A.length-1),c=A[A.length-1],u=[];for(let f=0,m=c.length;f<m;f++){let g=c[f],p=o[f],d,M=l[f];if(p.mode===Di.TRIANGLES||p.mode===Di.TRIANGLE_STRIP||p.mode===Di.TRIANGLE_FAN||p.mode===void 0)d=s.isSkinnedMesh===!0?new mA(g,M):new At(g,M),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),p.mode===Di.TRIANGLE_STRIP?d.geometry=sd(d.geometry,BA):p.mode===Di.TRIANGLE_FAN&&(d.geometry=sd(d.geometry,aa));else if(p.mode===Di.LINES)d=new cs(g,M);else if(p.mode===Di.LINE_STRIP)d=new $s(g,M);else if(p.mode===Di.LINE_LOOP)d=new vA(g,M);else if(p.mode===Di.POINTS)d=new Ir(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&sT(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),kr(d,s),p.extensions&&Ao(i,d,p),t.assignFinalMaterial(d),u.push(d)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Ao(i,u[0],s),u[0];let h=new Qt;s.extensions&&Ao(i,h,s),t.associations.set(h,{meshes:e});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(Dt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Yn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),kr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],A=[];for(let l=0,c=o.length;l<c;l++){let u=o[l];if(u){a.push(u);let h=new $e;s!==null&&h.fromArray(s.array,l*16),A.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new gA(a,A)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],A=[],l=[],c=[];for(let u=0,h=i.channels.length;u<h;u++){let f=i.channels[u],m=i.samplers[f.sampler],g=f.target,p=g.node,d=i.parameters!==void 0?i.parameters[m.input]:m.input,M=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",d)),A.push(this.getDependency("accessor",M)),l.push(m),c.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(A),Promise.all(l),Promise.all(c)]).then(function(u){let h=u[0],f=u[1],m=u[2],g=u[3],p=u[4],d=[];for(let M=0,y=h.length;M<y;M++){let _=h[M],S=f[M],T=m[M],b=g[M],R=p[M];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let x=n._createAnimationTracks(_,S,T,b,R);if(x)for(let v=0;v<x.length;v++)d.push(x[v])}return new bA(s,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let A=0,l=i.weights.length;A<l;A++)a.morphTargetInfluences[A]=i.weights[A]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));let A=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),A]).then(function(l){let c=l[0],u=l[1],h=l[2];h!==null&&c.traverse(function(f){f.isSkinnedMesh&&f.bind(h,AT)});for(let f=0,m=u.length;f<m;f++)c.add(u[f]);return c})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],A=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return A&&a.push(A),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let c;if(s.isBone===!0?c=new Qo:l.length>1?c=new Qt:l.length===1?c=l[0]:c=new Ut,c!==l[0])for(let u=0,h=l.length;u<h;u++)c.add(l[u]);if(s.name&&(c.userData.name=s.name,c.name=o),kr(c,s),s.extensions&&Ao(n,c,s),s.matrix!==void 0){let u=new $e;u.fromArray(s.matrix),c.applyMatrix4(u)}else s.translation!==void 0&&c.position.fromArray(s.translation),s.rotation!==void 0&&c.quaternion.fromArray(s.rotation),s.scale!==void 0&&c.scale.fromArray(s.scale);return i.associations.has(c)||i.associations.set(c,{}),i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Qt;n.name&&(s.name=i.createUniqueName(n.name)),kr(s,n),n.extensions&&Ao(t,s,n);let o=n.nodes||[],a=[];for(let A=0,l=o.length;A<l;A++)a.push(i.getDependency("node",o[A]));return Promise.all(a).then(function(A){for(let c=0,u=A.length;c<u;c++)s.add(A[c]);let l=c=>{let u=new Map;for(let[h,f]of i.associations)(h instanceof ni||h instanceof dn)&&u.set(h,f);return c.traverse(h=>{let f=i.associations.get(h);f!=null&&u.set(h,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,A=[];ps[s.path]===ps.weights?e.traverse(function(h){h.morphTargetInfluences&&A.push(h.name?h.name:h.uuid)}):A.push(a);let l;switch(ps[s.path]){case ps.weights:l=nr;break;case ps.rotation:l=ir;break;case ps.position:case ps.scale:l=rr;break;default:switch(n.itemSize){case 1:l=nr;break;case 2:case 3:default:l=rr;break}break}let c=i.interpolation!==void 0?nT[i.interpolation]:qs,u=this._getArrayFromAccessor(n);for(let h=0,f=A.length;h<f;h++){let m=new l(A[h]+"."+ps[s.path],t.array,u,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dd(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ir?Id:mu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function lT(r,e,t){let n=e.attributes,i=new on;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],A=a.min,l=a.max;if(A!==void 0&&l!==void 0){if(i.set(new G(A[0],A[1],A[2]),new G(l[0],l[1],l[2])),a.normalized){let c=Dd(da[a.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new G,A=new G;for(let l=0,c=s.length;l<c;l++){let u=s[l];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],f=h.min,m=h.max;if(f!==void 0&&m!==void 0){if(A.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),A.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),A.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),h.normalized){let g=Dd(da[h.componentType]);A.multiplyScalar(g)}a.max(A)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new ti;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function t0(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(A){r.setAttribute(a,A)})}for(let o in n){let a=Ld[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return ct.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),kr(r,e),lT(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?rT(r,e.targets,t):r})}var gu=class extends qn{constructor(){super();let e=new As;e.deleteAttribute("uv");let t=new ii({side:Mn}),n=new ii,i=new Js(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new At(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new At(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new At(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let A=new At(e,n);A.position.set(6.167,.857,7.803),A.rotation.set(0,.561,0),A.scale.set(3.927,6.285,3.687),this.add(A);let l=new At(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let c=new At(e,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let u=new At(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let h=new At(e,pa(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let f=new At(e,pa(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new At(e,pa(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let g=new At(e,pa(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let p=new At(e,pa(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new At(e,pa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function pa(r){let e=new mi;return e.color.setScalar(r),e}function i0(){let r=document.querySelector("[data-royal-gambit]"),e=r?.querySelector("[data-gambit-canvas]");if(!r||!e)return;let t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=null,i=null,s=null,o=null,a=null,A=null,l=0,c=!1,u=!1,h=0,f=0,m=0,g=0,p=null,d=null,M={reveal:t?1:0,tilt:t?1:0},y=r.querySelector(".gambit-title-mask h3"),_=r.querySelector(".gambit-tagline"),S=r.querySelectorAll(".gambit-topline span, .gambit-details, .gambit-repository"),T=N=>{if(l=0,!c||document.hidden||!n||!i||!s||!o||!a)return;d?.(N),m+=(h-m)*.07,g+=(f-g)*.07;let k=Dt.degToRad(28*M.tilt);o.rotation.z=k+m*.025,a.rotation.z=-k+m*.025,o.rotation.y=m*.038,a.rotation.y=m*.038,o.rotation.x=g*.025,a.rotation.x=g*.025,o.position.set(-.79+m*.035,-.12+M.reveal*.12+g*.025,0),a.position.set(.79+m*.035,-.12+M.reveal*.12+g*.025,0),n.domElement.style.opacity=String(M.reveal),n.render(i,s),!t&&(Math.abs(h-m)>.001||Math.abs(f-g)>.001||(p?.isActive()??!1))&&(l=requestAnimationFrame(T))},b=()=>{c&&!document.hidden&&!l&&(l=requestAnimationFrame(T))},R=()=>{if(!n||!s)return;let N=Math.max(1,e.clientWidth),k=Math.max(1,e.clientHeight),O=N/k,K=Math.max(6,8/O);s.left=-K*O/2,s.right=K*O/2,s.top=K/2,s.bottom=-K/2,s.updateProjectionMatrix(),n.setSize(N,k,!1),b()},x=()=>{if(c=!0,u){b();return}if(u=!0,r.classList.add("is-gambit-visible"),t){r.classList.add("gambit-static"),b();return}Ce.set(y,{yPercent:110}),Ce.set([_,...S],{autoAlpha:0,y:12}),p=Ce.timeline({defaults:{ease:"power3.out"},onUpdate:b}),p.to(y,{yPercent:0,duration:.8},0).to(M,{reveal:1,tilt:1,duration:1.3},.35).to(_,{autoAlpha:1,y:0,duration:.5},1.23).to(S,{autoAlpha:1,y:0,duration:.55,stagger:.07},1.52),b()},v=new IntersectionObserver(N=>{c=N[0]?.intersectionRatio>.22,c?x():(h=0,f=0,l&&(cancelAnimationFrame(l),l=0))},{threshold:[0,.22,.35]});v.observe(r);let C=N=>{if(t||N.pointerType!=="mouse")return;let k=r.getBoundingClientRect();h=Dt.clamp((N.clientX-k.left)/k.width*2-1,-1,1),f=Dt.clamp((N.clientY-k.top)/k.height*2-1,-1,1),b()},P=()=>{h=0,f=0,b()};matchMedia("(pointer:fine)").matches&&(r.addEventListener("pointermove",C),r.addEventListener("pointerleave",P));let D=()=>{document.hidden&&l?(cancelAnimationFrame(l),l=0):document.hidden||b()};document.addEventListener("visibilitychange",D);let B=new ResizeObserver(R),F=()=>{cancelAnimationFrame(l),v.disconnect(),B.disconnect(),r.removeEventListener("pointermove",C),r.removeEventListener("pointerleave",P),document.removeEventListener("visibilitychange",D),p?.kill();for(let N of[o,a])N?.traverse(k=>{if(!(k instanceof At))return;k.geometry.dispose();let O=Array.isArray(k.material)?k.material:[k.material];for(let K of O)K.dispose()});A?.dispose(),n?.dispose(),n?.domElement.remove(),i=null,o=null,a=null};window.addEventListener("pagehide",F,{once:!0});try{n=new Li({alpha:!0,antialias:!0,powerPreference:"high-performance"}),bn()?d=ds(j=>n?.setPixelRatio(j)):n.setPixelRatio(Math.min(devicePixelRatio||1,matchMedia("(max-width: 600px)").matches?1.25:1.75)),n.outputColorSpace=bt,n.toneMapping=ar,n.toneMappingExposure=.87,n.setClearColor(0,0),e.appendChild(n.domElement),i=new qn,s=new Yn,s.position.set(0,2.15,12),s.lookAt(0,2.15,0);let N=new ua(n);A=N.fromScene(new gu,.04).texture,i.environment=A,N.dispose(),i.add(new EA(16777215,.12));let k=new Yt(16774121,1.9);k.position.set(-4,5,7),i.add(k);let O=new Yt(16769982,.45);O.position.set(4,2,5),i.add(O);let K=new Yt(13018231,2.35);K.position.set(1,5,-4),i.add(K);let L=new cr;Promise.all([L.loadAsync("/static/models/mfalmion/bishop_ivory.glb"),L.loadAsync("/static/models/mfalmion/bishop_obsidian.glb")]).then(([j,ae])=>{if(i){o=j.scene,a=ae.scene;for(let pe of[o,a])pe.traverse(V=>{if(V instanceof At){V.frustumCulled=!1;let Z=Array.isArray(V.material)?V.material:[V.material];for(let ne of Z)pe!==o||!(ne instanceof ii)||!ne.name.startsWith("Royal ivory")||(ne.envMapIntensity=.28,ne.color.set("#e2d0bb"),ne.roughness=.22,ne.needsUpdate=!0)}}),i.add(pe);e.classList.add("has-webgl"),R(),b()}}).catch(()=>{n?.dispose(),n?.domElement.remove(),n=null,e.classList.remove("has-webgl")}),B.observe(e),R()}catch{n?.dispose(),n?.domElement.remove(),n=null,r.classList.add("gambit-static")}}function r0(){let r=document.querySelector("[data-dsa]"),e=r?.querySelector("[data-dsa-model]");if(!r||!e)return;let t=r.querySelector(".dsa-tagline"),n=r.querySelector(".dsa-divider"),i=r.querySelector("[data-dsa-info]"),s=matchMedia("(prefers-reduced-motion: reduce)").matches,o;try{o=new Li({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return}let a=bn()?ds(D=>o.setPixelRatio(D)):null;a||o.setPixelRatio(Math.min(devicePixelRatio,1.5)),o.setClearColor(0,0),o.outputColorSpace=bt,o.toneMapping=ar,o.toneMappingExposure=1.2,e.appendChild(o.domElement);let A=new qn,l=new Yn;l.up.set(0,0,-1),A.add(new Br(16773858,6444362,2));let c=new Yt(16773600,3.1);c.position.set(-3,5,7),A.add(c);let u=new Yt(16777215,1.6);u.position.set(5,4,2),A.add(u);let h=new Yt(16764830,1.5);h.position.set(1,-4,4),A.add(h);let f=new Qt;A.add(f);let m=!1,g=!1,p=!1,d=0,M=0,y=0,_=0,S=0,T=new G(2,1,1),b=()=>{m&&!document.hidden&&!d&&(d=requestAnimationFrame(R))};function R(D){d=0,!(!m||document.hidden)&&(a?.(D),_+=(M-_)*.08,S+=(y-S)*.08,f.rotation.x=S,f.rotation.z=_,o.render(A,l),(Math.abs(M-_)>3e-4||Math.abs(y-S)>3e-4)&&b())}function x(){let D=Math.max(1,e.clientWidth),B=Math.max(1,e.clientHeight);o.setSize(D,B,!1);let F=D/B,N=Math.max(T.z*1.5,T.x*1.3/F,1);l.left=-N*F/2,l.right=N*F/2,l.top=N/2,l.bottom=-N/2,l.updateProjectionMatrix(),b()}function v(){if(g||!m||!p)return;if(g=!0,s){b();return}let D=[];f.traverse(N=>{/^[DSA]_Layer_\d\d$/.test(N.name)&&D.push(N)}),D.sort((N,k)=>"DSA".indexOf(N.name[0])-"DSA".indexOf(k.name[0])||N.name.localeCompare(k.name));let B=D.map(N=>({object:N,position:N.position.clone(),rotation:N.rotation.clone()})),F=Ce.timeline({onUpdate:b});B.forEach(({object:N,position:k},O)=>{N.position.y=k.y-O%14*.017,F.to(N.position,{y:k.y,duration:.85,ease:"power3.inOut"},.05+Math.floor(O/14)*.17+O%14*.018)}),t&&F.fromTo(t,{yPercent:110},{yPercent:0,duration:.48,ease:"power3.out"},1.25),n&&F.fromTo(n,{scaleX:0},{scaleX:1,duration:.45,ease:"power2.out"},1.48),i&&F.fromTo(i,{opacity:0,y:12},{opacity:1,y:0,duration:.5,ease:"power2.out"},1.63)}new cr().load("/static/models/dsa/dsa_complete.glb",D=>{let B=D.scene,F=new on().setFromObject(B),N=F.getCenter(new G);T=F.getSize(new G),B.position.sub(N),f.add(B),l.position.set(-3.2,8,-1.2),l.lookAt(0,0,0),p=!0,e.classList.add("has-webgl"),x(),v(),b()},void 0,()=>{o.domElement.remove(),o.dispose()}),new IntersectionObserver(D=>{m=D[0].isIntersecting&&D[0].intersectionRatio>=.3,m?(v(),b()):d&&(cancelAnimationFrame(d),d=0)},{threshold:[0,.3,.5]}).observe(r),document.addEventListener("visibilitychange",()=>{document.hidden&&d?(cancelAnimationFrame(d),d=0):document.hidden||b()}),new ResizeObserver(x).observe(e),x(),!s&&matchMedia("(pointer:fine)").matches&&(r.addEventListener("pointermove",D=>{if(!g)return;let B=r.getBoundingClientRect();M=Dt.clamp(((D.clientX-B.left)/B.width-.5)*.1047,-.0524,.0524),y=Dt.clamp(((D.clientY-B.top)/B.height-.5)*.1047,-.0524,.0524),b()}),r.addEventListener("pointerleave",()=>{M=0,y=0,b()}))}function s0(){let r=document.getElementById("masthead"),e=r?.querySelector(".masthead__glass"),t=r?.querySelector(".masthead__ripple"),n=r?.querySelector(".nav-links"),i=r?.querySelector(".nav-droplet");if(!r||!e||!t||!n||!i)return;let s=matchMedia("(prefers-reduced-motion: reduce)").matches,o=bn(),a=!1,A=null,l=()=>{let S=n.querySelector("a.is-active");if(!S||!n.offsetWidth){Ce.set(i,{opacity:0}),a=!1;return}let T=S.offsetLeft,b=S.offsetWidth;if(s||!a){Ce.set(i,{x:T,width:b,opacity:1}),a=!0;return}A?.kill(),A=Ce.to(i,{x:T,width:b,opacity:1,duration:.55,ease:"power3.inOut",overwrite:!0}),Ce.fromTo(i,{scaleX:1.07},{scaleX:1,duration:.7,ease:"elastic.out(1, .75)",overwrite:"auto"})},c=new MutationObserver(l);n.querySelectorAll("a").forEach(S=>c.observe(S,{attributes:!0,attributeFilter:["class"]})),new ResizeObserver(l).observe(n),l();let u=document.querySelector(".lab-panel--dsa"),h=document.querySelector(".proof"),f=0,m=0,g=0,p=scrollY,d=performance.now(),M=0,y=()=>{f=0,g=performance.now();let S=r.getBoundingClientRect(),T=S.top+S.height/2,b=u?.getBoundingClientRect(),R=[.2,.5,.8].map(D=>S.left+S.width*D),x=b&&T>=b.top&&T<=b.bottom?R.filter(D=>D>=b.left&&D<=b.right).length:0,v=h?.getBoundingClientRect(),C=!!(h?.classList.contains("proof--light-background")&&v&&T>=v.top&&T<=v.bottom),P=R.filter(D=>{let B=document.elementsFromPoint(D,T);for(let F of B){if(r.contains(F)||F===r||F.closest(".mobile-drawer, .glow-cursor-layer, .scroll-progress"))continue;let N=getComputedStyle(F).backgroundColor.match(/[\d.]+/g)?.map(Number);if(!(!N||N.length<3||N.length>3&&N[3]<.8))return .2126*N[0]+.7152*N[1]+.0722*N[2]>165}return!1}).length;r.classList.toggle("is-light",x>=2||C||P>=2)},_=()=>{if(f||m)return;let S=o?Math.max(0,140-(performance.now()-g)):0;S?m=window.setTimeout(()=>{m=0,f=requestAnimationFrame(y)},S):f=requestAnimationFrame(y)};window.addEventListener("resize",()=>{l(),_()},{passive:!0}),window.addEventListener("scroll",()=>{if(_(),s||o)return;let S=performance.now(),T=Math.max(16,S-d),b=Math.min(1,Math.abs(scrollY-p)/T/3);p=scrollY,d=S,Math.abs(b-M)>.06&&(M=b,Ce.to(e,{scaleX:1+b*.009,scaleY:1-b*.006,duration:.35,ease:"power2.out",overwrite:"auto",onComplete:()=>{M=0,Ce.to(e,{scaleX:1,scaleY:1,duration:.65,ease:"power2.out",overwrite:"auto"})}}))},{passive:!0}),h&&new MutationObserver(_).observe(h,{attributes:!0,attributeFilter:["class"]}),_(),!(s||o)&&(r.addEventListener("pointermove",S=>{let T=r.getBoundingClientRect(),b=(S.clientX-T.left)/T.width,R=(S.clientY-T.top)/T.height;Ce.to(e,{"--glass-x":`${b*100}%`,"--glass-y":`${R*100}%`,x:(b-.5)*2,y:(R-.5)*1.5,duration:.55,ease:"power3.out",overwrite:"auto"})}),r.addEventListener("pointerleave",()=>Ce.to(e,{"--glass-x":"50%","--glass-y":"50%",x:0,y:0,duration:.8,ease:"power3.out",overwrite:"auto"})),r.addEventListener("pointerdown",()=>{Ce.fromTo(t,{scale:.15,opacity:.55},{scale:2.4,opacity:0,duration:.7,ease:"power2.out",overwrite:!0}),Ce.fromTo(e,{scaleX:.992,scaleY:.96},{scaleX:1,scaleY:1,duration:.65,ease:"elastic.out(1, .8)",overwrite:"auto"})}))}function o0(){let r=document.querySelector("[data-morena]"),e=r?.querySelector("[data-morena-model]");if(!r||!e)return;let t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=r.querySelector("#morena-title"),i=r.querySelector(".morena-tagline"),s=r.querySelector(".morena-divider"),o=r.querySelector("[data-morena-info]"),a;try{a=new Li({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return}let A=bn(),l=A?ds(V=>a.setPixelRatio(V)):null;A||a.setPixelRatio(Math.min(devicePixelRatio,1.5)),a.setClearColor(0,0),a.outputColorSpace=bt,a.toneMapping=ar,a.toneMappingExposure=1.15,e.appendChild(a.domElement);let c=new qn,u=new Yn;u.up.set(0,0,-1),c.add(new Br(16774891,7232336,2.5));let h=new Yt(16775404,3);h.position.set(-3,5,-6),c.add(h);let f=new Yt(16777215,1.5);f.position.set(4,5,2),c.add(f);let m=new Yt(16766892,1.1);m.position.set(1,-4,-3),c.add(m);let g=new Qt;c.add(g);let p=!1,d=!1,M=!1,y=t,_=0,S=0,T=0,b=0,R=0,x=new G(4,1,2),v,C,P,D,B,F,N=[],k=0,O=()=>{p&&!document.hidden&&!_&&(_=requestAnimationFrame(K))};function K(V){if(_=0,!(!p||document.hidden)){if(l?.(V),A&&y&&V-k<30){O();return}if(k=V,b+=(S-b)*.07,R+=(T-R)*.07,g.rotation.z=b,g.rotation.x=R,y&&!t){let Z=V*.001;if(D){let ne=Math.sin(Z*.65)*.5,re=-1.18,ve=-.05;D.rotation.y=ne,D.position.x=re-(Math.cos(ne)*re+Math.sin(ne)*ve),D.position.z=ve-(-Math.sin(ne)*re+Math.cos(ne)*ve)}B&&(B.scale.z=1+Math.sin(Z*2.3)*.06),F&&F.scale.setScalar(1+Math.sin(Z*2)*.045)}a.render(c,u),(y&&!t||Math.abs(S-b)>3e-4||Math.abs(T-R)>3e-4)&&O()}}function L(){let V=Math.max(1,e.clientWidth),Z=Math.max(1,e.clientHeight),ne=V/Z;a.setSize(V,Z,!1);let re=Math.max(x.z*1.38,x.x*1.1/ne,1);u.left=-re*ne/2,u.right=re*ne/2,u.top=re/2,u.bottom=-re/2,u.updateProjectionMatrix(),O()}function j(V){if(!V||t)return;let Z=V.userData.restY;Ce.timeline({onUpdate:O}).to(V.position,{y:Z-.055,duration:.12,ease:"power2.in"}).to(V.position,{y:Z,duration:.35,ease:"power2.out"})}function ae(){if(M||!p||!d)return;if(M=!0,t){y=!0,P&&(P.visible=!0),O();return}P&&(P.visible=!1);let V=N.map(ne=>ne.color.clone());N.forEach(ne=>ne.color.set("#61513b"));let Z=Ce.timeline({onUpdate:O});n&&Z.fromTo(n,{yPercent:110},{yPercent:0,duration:.65,ease:"power3.out"},0),Z.fromTo(g.position,{z:.25},{z:0,duration:1,ease:"power3.out"},.15),Z.fromTo(g.rotation,{y:.14},{y:0,duration:1,ease:"power3.out"},.15),Z.call(()=>j(v),[],.8),Z.call(()=>{P&&(P.visible=!0),y=!0,N.forEach((ne,re)=>Ce.to(ne.color,{r:V[re].r,g:V[re].g,b:V[re].b,duration:.4,onUpdate:O}))},[],1.13),i&&Z.fromTo(i,{yPercent:110},{yPercent:0,duration:.45,ease:"power3.out"},1.4),s&&Z.fromTo(s,{scaleX:0},{scaleX:1,duration:.45,ease:"power2.out"},1.58),o&&Z.fromTo(o,{opacity:0,y:10},{opacity:1,y:0,duration:.5,ease:"power2.out"},1.75)}new cr().load("/static/models/morena/morena_complete.glb",V=>{let Z=V.scene,ne=new on().setFromObject(Z),re=ne.getCenter(new G);x=ne.getSize(new G),Z.position.sub(re),g.add(Z);let ve=new Uint8Array(16384),Ne=1701;for(let Le=0;Le<ve.length;Le++)Ne=Ne*1664525+1013904223>>>0,ve[Le]=110+(Ne>>>27);let Te=new Ks(ve,128,128,oa);Te.wrapS=Te.wrapT=er,Te.repeat.set(4,4),Te.magFilter=fn,Te.minFilter=fn,Te.needsUpdate=!0,Z.traverse(Le=>{if(!(Le instanceof At)||!Le.geometry.attributes.uv)return;(Array.isArray(Le.material)?Le.material:[Le.material]).forEach(ue=>{ue instanceof ii&&ue.name.includes("Bone matte")&&(ue.bumpMap=Te,ue.bumpScale=.003,ue.needsUpdate=!0)})}),v=Z.getObjectByName("Action_Button"),C=Z.getObjectByName("Directional_Pad"),P=Z.getObjectByName("Screen_Graphics"),D=Z.getObjectByName("Radar_Sweep"),B=Z.getObjectByName("Waveform"),F=Z.getObjectByName("Status_Indicator");for(let Le of[v,C])Le&&(Le.userData.restY=Le.position.y);for(let Le of["Display_Surface","Display_Glass"]){let ke=Z.getObjectByName(Le);if(ke instanceof At){let ue=ke.material.clone();ke.material=ue,N.push(ue)}}u.position.set(-3.8,8,-1.8),u.lookAt(0,0,0),d=!0,e.classList.add("has-webgl"),L(),ae(),O()},void 0,()=>{a.domElement.remove(),a.dispose()}),new IntersectionObserver(V=>{p=V[0].isIntersecting&&V[0].intersectionRatio>=.3,p?(ae(),O()):_&&(cancelAnimationFrame(_),_=0)},{threshold:[0,.3,.5]}).observe(r),document.addEventListener("visibilitychange",()=>{document.hidden&&_?(cancelAnimationFrame(_),_=0):document.hidden||O()}),new ResizeObserver(L).observe(e),L(),!t&&matchMedia("(pointer:fine)").matches&&(r.addEventListener("pointermove",V=>{if(!M)return;let Z=r.getBoundingClientRect();S=Dt.clamp(((V.clientX-Z.left)/Z.width-.5)*.1047,-.0524,.0524),T=Dt.clamp(((V.clientY-Z.top)/Z.height-.5)*.1047,-.0524,.0524),O()}),r.addEventListener("pointerleave",()=>{S=0,T=0,O()}),e.addEventListener("pointerdown",V=>{let Z=e.getBoundingClientRect();j((V.clientX-Z.left)/Z.width>.7?v:C)}))}Ce.registerPlugin(Ze);function cT(r){let e=matchMedia("(max-width: 760px)"),t=matchMedia("(prefers-reduced-motion: reduce)"),n,i=()=>{if(n?.(),n=void 0,!e.matches)return;let s=r.querySelector(".team-carousel"),o=s?.querySelector(".team-grid"),a=o?Array.from(o.querySelectorAll("[data-team-card]")):[],A=s?.querySelector("[data-team-carousel-prev]"),l=s?.querySelector("[data-team-carousel-next]"),c=s?.querySelector("[data-team-carousel-pagination]");if(!s||!o||a.length<2||!A||!l||!c)return;let u=0,h=!1,f=!1,m=0,g=null,p=a.map((F,N)=>{let k=document.createElement("button"),O=F.querySelector(".team-card__name")?.textContent?.trim()||`Team member ${N+1}`;return k.type="button",k.setAttribute("aria-label",`Show ${O}`),k.addEventListener("click",()=>_(N,!0)),c.append(k),k}),d=()=>{window.clearTimeout(m),m=0},M=()=>{d(),!(!h||f||t.matches)&&(m=window.setTimeout(()=>_((u+1)%a.length),5e3))},y=()=>{o.style.transform=`translate3d(${-u*s.clientWidth}px, 0, 0)`,a.forEach((F,N)=>F.setAttribute("aria-hidden",String(N!==u))),p.forEach((F,N)=>{N===u?F.setAttribute("aria-current","true"):F.removeAttribute("aria-current")})},_=(F,N=!1)=>{u=(F+a.length)%a.length,y(),N&&(f=!1),M()},S=()=>{f=!0,d()},T=()=>{f=!1,M()},b=()=>_(u-1,!0),R=()=>_(u+1,!0),x=F=>{F.pointerType==="touch"&&(g=F.clientX,S())},v=F=>{if(g===null)return;let N=F.clientX-g;g=null,Math.abs(N)>42?_(u+(N<0?1:-1),!0):T()},C=()=>{g=null,T()},P=new IntersectionObserver(([F])=>{h=F.isIntersecting,h?M():d()},{threshold:.2}),D=new ResizeObserver(y),B=()=>{document.hidden?d():M()};A.addEventListener("click",b),l.addEventListener("click",R),s.addEventListener("pointerdown",x,{passive:!0}),s.addEventListener("pointerup",v,{passive:!0}),s.addEventListener("pointercancel",C,{passive:!0}),document.addEventListener("visibilitychange",B),P.observe(s),D.observe(s),y(),n=()=>{d(),P.disconnect(),D.disconnect(),A.removeEventListener("click",b),l.removeEventListener("click",R),s.removeEventListener("pointerdown",x),s.removeEventListener("pointerup",v),s.removeEventListener("pointercancel",C),document.removeEventListener("visibilitychange",B),p.forEach(F=>F.remove()),a.forEach(F=>F.removeAttribute("aria-hidden")),o.style.removeProperty("transform")}};e.addEventListener("change",i),t.addEventListener("change",i),i()}function a0(){let r=document.querySelector(".team-section");if(!r)return;let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=bn();if(cT(r),!e){let _=r.querySelector("[data-team-reveal]"),S=r.querySelector("[data-team-lead]"),T=Array.from(r.querySelectorAll("[data-team-card]"));_&&Ce.from(_,{opacity:0,y:22,duration:.72,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:_,start:"top 86%",once:!0}}),S&&Ce.from(S,{opacity:0,y:36,scale:.985,duration:.92,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:S,start:"top 84%",once:!0}}),T.length&&!matchMedia("(max-width: 760px)").matches&&Ce.from(T,{opacity:0,y:28,duration:.75,stagger:.14,delay:.12,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:T[0],start:"top 86%",once:!0}})}let n=r.querySelector("#team-wave-canvas");if(!n)return;let i=n.getContext("2d");if(!i)return;let s=t?20:32,o=t?10:14,a=0,A=0,l=1,c=!1,u=0,h=0,f=0,m=()=>{let _=r.getBoundingClientRect();a=Math.max(1,Math.round(_.width)),A=Math.max(1,Math.round(_.height)),l=Math.min(window.devicePixelRatio||1,t?1.25:1.75),n.width=Math.round(a*l),n.height=Math.round(A*l),i.setTransform(l,0,0,l,0,0),e&&g(0)},g=_=>{i.clearRect(0,0,a,A);let S=A*.16,T=A*.78;for(let b=0;b<o;b+=1){let R=b/Math.max(1,o-1),x=.48+R*.62,v=S+Math.pow(R,1.08)*T,C=Math.sin(R*Math.PI)*.28+.04;for(let P=0;P<s;P+=1){let D=P/Math.max(1,s-1),B=(D-.5)*a*(.88+R*.28)+a*.5,F=Math.sin(D*5.2+_*.65+R*2.4),N=Math.cos(D*3.1-_*.48+R*4.1),k=(F*16+N*9)*x,O=v+k,K=Math.max(0,(F+N)*.25+.5),L=C*(.45+K*.75),j=(.85+K*.95)*x;i.fillStyle=`rgba(232, 236, 242, ${L.toFixed(3)})`,i.beginPath(),i.arc(B,O,j,0,Math.PI*2),i.fill()}}},p=_=>{if(u=0,!c||document.hidden||e)return;let S=h?Math.min((_-h)/1e3,.05):.016;h=_,f+=S,g(f),u=requestAnimationFrame(p)},d=()=>{!u&&c&&!document.hidden&&!e&&(u=requestAnimationFrame(p))};new IntersectionObserver(_=>{c=_[0].isIntersecting,c?(h=0,e?g(0):d()):u&&(cancelAnimationFrame(u),u=0,h=0)},{threshold:0}).observe(r),new ResizeObserver(m).observe(r),document.addEventListener("visibilitychange",()=>{!document.hidden&&c&&!e?(h=0,d()):u&&(cancelAnimationFrame(u),u=0,h=0)}),m()}function A0(){let r=document.querySelector("[data-footer-wordmark]");if(!r||!("IntersectionObserver"in window))return;let e=matchMedia("(hover: hover) and (pointer: fine)").matches,t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=!1,i=!1,s=!1,o=0,a=-.13,A=.1,l=a,c=A,u=a,h=A,f,m,g,p,d=new G(1,1,1),M=0,y=0,_=()=>{s&&n&&!document.hidden&&!o&&(o=requestAnimationFrame(S))};function S(){o=0,!(!f||!n||document.hidden)&&(u+=(l-u)*.09,h+=(c-h)*.09,p.rotation.z=u,p.rotation.x=h,f.render(m,g),r?.classList.add("has-footer-webgl"),(Math.abs(l-u)>2e-4||Math.abs(c-h)>2e-4)&&_())}function T(){if(!f||!r)return;let R=r.clientWidth,x=r.clientHeight;if(!R||!x)return;(R!==M||x!==y)&&(f.setSize(R,x,!1),M=R,y=x);let v=R/x,C=Math.max(d.z/.73,d.x/(v*.93));g.left=-C*v/2,g.right=C*v/2,g.top=C/2,g.bottom=-C/2,g.updateProjectionMatrix(),_()}function b(){if(i||!r)return;i=!0;try{f=new Li({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return}f.setPixelRatio(Math.min(devicePixelRatio||1,e?1.5:1)),f.setClearColor(0,0),f.outputColorSpace=bt,f.toneMapping=ar,f.toneMappingExposure=1.25,f.domElement.className="site-footer__wordmark-canvas",r.style.position="relative",Object.assign(f.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none",display:"block"}),f.domElement.setAttribute("aria-hidden","true"),r.appendChild(f.domElement),f.domElement.addEventListener("webglcontextlost",()=>{r.classList.remove("has-footer-webgl"),s=!1,o&&(cancelAnimationFrame(o),o=0)}),m=new qn,g=new Yn,g.up.set(0,0,-1),g.position.set(0,10,0),g.lookAt(0,0,0),m.add(new Br(16777215,8947848,2));let R=new Yt(16777215,2.5);R.position.set(-3,6,-4),m.add(R);let x=new Yt(16777215,1.1);x.position.set(5,4,3),m.add(x);let v=new Yt(16777215,1.3);v.position.set(1,-4,-3),m.add(v),p=new Qt,m.add(p),new cr().load("/static/models/evloid/footer-wordmark.glb",C=>{if(!f||!r)return;let P=C.scene,D=new on().setFromObject(P);d=D.getSize(new G),P.position.sub(D.getCenter(new G)),p.add(P),s=!0,T(),_()},void 0,()=>{f?.domElement.remove(),f?.dispose(),f=void 0}),new ResizeObserver(T).observe(r),e&&!t&&(r.addEventListener("pointermove",C=>{let P=r.getBoundingClientRect();l=Dt.clamp(a+((C.clientX-P.left)/P.width-.5)*.4,-.33,.07),c=Dt.clamp(A+((C.clientY-P.top)/P.height-.5)*.24,-.02,.22),_()},{passive:!0}),r.addEventListener("pointerleave",()=>{l=a,c=A,_()}))}new IntersectionObserver(R=>{n=R[0].isIntersecting,n?(b(),_()):o&&(cancelAnimationFrame(o),o=0)},{threshold:0}).observe(r),document.addEventListener("visibilitychange",()=>{document.hidden&&o?(cancelAnimationFrame(o),o=0):_()})}function l0(r){let e=matchMedia("(max-width: 900px) and (prefers-reduced-motion: no-preference)"),t,n=0,i=()=>{if(t?.(),t=void 0,!e.matches)return;let o=document.querySelector("#hero"),a=document.querySelector(".proof"),A=a?.querySelector("[data-proof-stage]"),l=a?.querySelector("[data-proof-panel]"),c=a?.querySelector("[data-proof-label]");if(!a||!A||!l||!c)return;let u=(K,L)=>{let j=document.createElement("div");return j.className=L,K.before(j),j.append(K),j},h=(K,L)=>{K.before(L),K.remove()},f=u(A,"mobile-scroll-work"),m=Array.from(a.querySelectorAll("[data-project]")),g=Array.from(a.querySelectorAll(".proof-frame")),p=Array.from(a.querySelectorAll(".proof-background")),d=Array.from(a.querySelectorAll("[data-proof-nav]")),M=a.querySelector("[data-proof-count]"),y=a.querySelector("[data-proof-progress]"),_=a.querySelector(".proof-backgrounds"),S=a.querySelector(".proof-film"),T=m[0]?.querySelector(".proof-project__left"),b=m[0]?.querySelector(".proof-project__right"),R=a.querySelector(".proof-bottom"),x=o?.querySelector(".hero__content"),v=o?.querySelector(".hero__stage"),C=o?.querySelector(".hero__wordmark-mask"),P=o?.querySelector(".hero__scroll");a.classList.add("is-cinematic"),document.body.classList.add("has-spatial-work"),f.style.setProperty("--mobile-scroll-pages",String(m.length));let D=d.map((K,L)=>{let j=document.createElement("span");j.id=`mobile-project-stop-${L}`,j.className="mobile-project-stop",j.style.top=`calc(${L} * 100svh)`,f.append(j);let ae=document.createElement("a");ae.className=K.className,ae.innerHTML=K.innerHTML,ae.href=`#${j.id}`;let pe=K.getAttribute("aria-label");return pe&&ae.setAttribute("aria-label",pe),K.replaceWith(ae),{button:K,link:ae,target:j}}),B=-1,F=0,N=(K,L)=>Math.max(0,Math.min(L,K)),k=()=>{F=0;let K=f.clientHeight/m.length;if(!K)return;let L=N(-f.getBoundingClientRect().top/K,m.length-1),j=Math.min(m.length-1,Math.round(L));j!==B&&(B=j,a.classList.toggle("proof--light-background",m[j]?.id==="project-rajamanickam-chit-fund"),m.forEach((ae,pe)=>{ae.classList.toggle("is-active",pe===j),ae.setAttribute("aria-hidden",String(pe!==j)),ae.inert=pe!==j,Ce.set(ae,{opacity:pe===j?1:0,y:pe===j?0:12})}),D.forEach(({link:ae},pe)=>{ae.classList.toggle("is-active",pe===j),pe===j?ae.setAttribute("aria-current","true"):ae.removeAttribute("aria-current")}),M&&(M.textContent=String(j+1).padStart(2,"0")),y&&(y.style.width=`${(j+1)/m.length*100}%`)),g.forEach((ae,pe)=>{let V=pe-L,Z=Math.abs(V);Ce.set(ae,{xPercent:0,yPercent:-50,y:V*K*(V>0?.29:.38),scale:Math.max(.42,1-Z*.52),opacity:Math.max(0,1-Z*.55)*Math.min(1,Math.max(0,2-Z)),zIndex:Math.round(10-Z*5)})}),p.forEach((ae,pe)=>{ae.style.opacity=String(Math.max(0,1-Math.abs(pe-L)))})},O=()=>{F||(F=requestAnimationFrame(k))};window.addEventListener("scroll",O,{passive:!0}),k(),t=()=>{window.removeEventListener("scroll",O),cancelAnimationFrame(F),r(0),D.forEach(({button:K,link:L,target:j})=>{L.replaceWith(K),j.remove()}),m.forEach(K=>{K.inert=!1,K.removeAttribute("aria-hidden"),K.classList.remove("is-active"),Ce.set(K,{clearProps:"all"})}),Ce.set([a,l,c,_,S,T,b,R,...g,...p,x,v,C,P].filter(Boolean),{clearProps:"all"}),a.classList.remove("is-cinematic","proof--light-background"),document.body.classList.remove("has-spatial-work"),h(f,A)}};i();let s=()=>{clearTimeout(n),n=window.setTimeout(()=>{i(),Ze.refresh()},200)};window.addEventListener("resize",s,{passive:!0}),window.visualViewport?.addEventListener("resize",s,{passive:!0}),window.addEventListener("load",s,{once:!0}),document.fonts?.addEventListener("loadingdone",s),matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",s)}function c0(){let r=matchMedia("(max-width: 900px)"),e=matchMedia("(prefers-reduced-motion: reduce)"),t,n=()=>{if(t?.(),t=void 0,!r.matches)return;let i=document.querySelector("[data-lab]"),s=i?.querySelector("[data-lab-window]"),o=i?.querySelector("[data-lab-track]"),a=i?Array.from(i.querySelectorAll("[data-lab-panel]")):[],A=i?.querySelector("[data-lab-carousel-prev]"),l=i?.querySelector("[data-lab-carousel-next]"),c=i?.querySelector("[data-lab-carousel-pagination]"),u=i?.querySelector(".lab-progress > span:first-child");if(!i||!s||!o||a.length<2||!A||!l||!c)return;i.classList.add("is-mobile-carousel");let h=0,f=!1,m=!1,g=0,p=null,d=a.map((N,k)=>{let O=document.createElement("button");return O.type="button",O.setAttribute("aria-label",`Show Lab panel ${k+1}`),O.addEventListener("click",()=>S(k,!0)),c.append(O),O}),M=()=>{window.clearTimeout(g),g=0},y=()=>{M(),!(!f||m||e.matches)&&(g=window.setTimeout(()=>S((h+1)%a.length),5e3))},_=()=>{o.style.transform=`translate3d(${-h*s.clientWidth}px,0,0)`,a.forEach((N,k)=>N.setAttribute("aria-hidden",String(k!==h))),d.forEach((N,k)=>k===h?N.setAttribute("aria-current","true"):N.removeAttribute("aria-current")),u&&(u.textContent=`${String(h+1).padStart(2,"0")} / ${String(a.length).padStart(2,"0")}`),i.classList.toggle("mobile-room-light",h>=2)},S=(N,k=!1)=>{h=(N+a.length)%a.length,_(),k&&(m=!1),y()},T=()=>{m=!0,M()},b=()=>{m=!1,y()},R=()=>S(h-1,!0),x=()=>S(h+1,!0),v=N=>{N.pointerType==="touch"&&(p=N.clientX,T())},C=N=>{if(p===null)return;let k=N.clientX-p;p=null,Math.abs(k)>42?S(h+(k<0?1:-1),!0):b()},P=()=>{p=null,b()},D=new IntersectionObserver(([N])=>{f=N.isIntersecting,f?y():M()},{threshold:.2}),B=new ResizeObserver(_),F=()=>{document.hidden?M():y()};A.addEventListener("click",R),l.addEventListener("click",x),s.addEventListener("pointerdown",v,{passive:!0}),s.addEventListener("pointerup",C,{passive:!0}),s.addEventListener("pointercancel",P,{passive:!0}),document.addEventListener("visibilitychange",F),D.observe(i),B.observe(s),_(),t=()=>{M(),D.disconnect(),B.disconnect(),A.removeEventListener("click",R),l.removeEventListener("click",x),s.removeEventListener("pointerdown",v),s.removeEventListener("pointerup",C),s.removeEventListener("pointercancel",P),document.removeEventListener("visibilitychange",F),d.forEach(N=>N.remove()),a.forEach(N=>N.removeAttribute("aria-hidden")),o.style.removeProperty("transform"),i.classList.remove("is-mobile-carousel","mobile-room-light"),u&&(u.textContent="01 / 04")}};n(),r.addEventListener("change",n),e.addEventListener("change",n)}Ce.registerPlugin(Ze,Pl);var Bd=window.matchMedia("(max-width: 900px)"),f0=()=>Ze.config({ignoreMobileResize:Bd.matches,autoRefreshEvents:Bd.matches?"visibilitychange,DOMContentLoaded,load":"visibilitychange,DOMContentLoaded,load,resize"});f0();Bd.addEventListener("change",f0);var uT={"rajamanickam-chit-fund":"Rajamanickam Chit Funds","zsi-yogesh":"ZSI Portfolio",kaiforge:"KaiForge",neuroshield:"NeuroShield",mfalmion:"Mfalmion"},_u=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ud=null;function hT(r){let e=!1,t;t=Pl.create(r,{type:"lines",mask:"lines",autoSplit:!0,onSplit(s){s.lines.forEach(o=>{o.parentElement&&(o.parentElement.style.overflow="hidden")}),e?Ce.set(s.lines,{clearProps:"transform,opacity"}):Ce.set(s.lines,{yPercent:100,opacity:0})}});let n=()=>{e||(e=!0,Ce.to(t.lines,{yPercent:0,opacity:1,duration:.8,stagger:.135,ease:"power3.out",clearProps:"transform,opacity"}))};if(!("IntersectionObserver"in window)){n();return}let i=new IntersectionObserver(s=>{s.some(o=>o.isIntersecting)&&(i.disconnect(),n())},{threshold:.1});i.observe(r)}function fT(){let r=document.documentElement,e=document.getElementById("intro-splash"),t=document.getElementById("intro-video"),n=document.getElementById("hero"),i=document.getElementById("hero-canvas"),s=document.getElementById("masthead");if(!n)return;let o=_u(),a=null;if(i)try{a=J_(i,n,o)}catch{i.style.display="none",n.classList.add("promise-webgl-unavailable")}Ud=a;let A=n.querySelector(".hero__brand"),l=n.querySelector(".hero__stage"),c=Array.from(n.querySelectorAll(".hero__headline-line")),u=n.querySelector(".hero__lower"),h=n.querySelector(".hero__copy");o||(Ce.set([A,u],{opacity:0,y:14}),c.length&&Ce.set(c,{yPercent:110}),l&&Ce.set(l,{opacity:0}),s&&Ce.set(s,{opacity:0,y:-14}));let f=!1,m=()=>{if(f)return;if(f=!0,o){r.classList.remove("intro-active");return}let M=Ce.timeline({defaults:{ease:"power3.out"}});l&&M.to(l,{opacity:1,duration:.85},0),M.call(()=>a?.start(),[],.05),A&&M.to(A,{opacity:1,y:0,duration:.7},.08),s&&M.to(s,{opacity:1,y:0,duration:.6,clearProps:"transform"},.15),c.length&&M.to(c,{yPercent:0,duration:.82,stagger:.12},.22),h&&M.call(()=>hT(h),[],.48),u&&M.to(u,{opacity:1,y:0,duration:.75},.48)},g=!1,p=0,d=async()=>{g||(g=!0,p&&clearTimeout(p),a&&await Promise.race([a.ready,new Promise(M=>setTimeout(()=>M(!1),2e3))]),!o&&e&&r.classList.contains("intro-active")?Ce.to(e,{opacity:0,duration:.4,ease:"sine.inOut",onComplete:()=>{t?.pause(),r.classList.remove("intro-active"),e.style.opacity="",m()}}):(r.classList.remove("intro-active"),m()))};if(!o&&r.classList.contains("intro-active")&&e&&t){let M=t.dataset.src;M&&!t.getAttribute("src")&&(t.src=M),t.muted=!0,t.playsInline=!0,t.addEventListener("ended",()=>{d()},{once:!0}),t.addEventListener("error",()=>{d()},{once:!0}),t.addEventListener("loadedmetadata",()=>{p&&clearTimeout(p),p=window.setTimeout(()=>{d()},Number.isFinite(t.duration)&&t.duration>0?Math.ceil(t.duration*1e3)+1500:8e3)},{once:!0}),p=window.setTimeout(()=>{d()},8e3);let y=t.play();y&&typeof y.catch=="function"&&y.catch(()=>{d()})}else d()}function dT(){if(_u()||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=Array.from(document.querySelectorAll("[data-magnetic]"));for(let e of r){let t=Ce.quickTo(e,"x",{duration:.42,ease:"power3.out"}),n=Ce.quickTo(e,"y",{duration:.42,ease:"power3.out"});e.addEventListener("pointermove",i=>{let s=e.getBoundingClientRect();if(!s.width||!s.height)return;let o=((i.clientX-s.left)/s.width-.5)*14,a=((i.clientY-s.top)/s.height-.5)*10;t(o),n(a)}),e.addEventListener("pointerleave",()=>{t(0),n(0)})}}function pT(){let r=document.getElementById("scroll-progress"),e=document.getElementById("masthead"),t=Array.from(document.querySelectorAll("[data-nav-link]")),n=Array.from(document.querySelectorAll("main section[id]")),i=bn(),s=()=>{if(e&&e.classList.toggle("is-scrolled",window.scrollY>24),r&&!i){let a=document.documentElement.scrollHeight-window.innerHeight,A=a>0?Math.min(1,Math.max(0,window.scrollY/a)):0;r.style.transform=`scaleX(${A.toFixed(4)})`}};s(),window.addEventListener("scroll",s,{passive:!0});let o={hero:"/",work:"/projects/",services:"/services/",founder:"/team/",contact:"/contact/"};if(window.location.pathname!=="/"&&t.forEach(a=>a.classList.toggle("is-active",a.pathname.replace(/\/$/,"")===window.location.pathname.replace(/\/$/,""))),window.location.pathname==="/"&&n.length&&t.length&&"IntersectionObserver"in window){let a=new IntersectionObserver(A=>{for(let l of A){if(!l.isIntersecting)continue;let c=l.target.getAttribute("id"),u=o[c||""];u&&window.location.pathname!==u&&window.history.replaceState(window.history.state,"",u);for(let h of t)h.classList.toggle("is-active",h.getAttribute("href")===u)}},{rootMargin:"-42% 0px -48% 0px"});for(let A of n)a.observe(A)}}function mT(){let r=Array.from(document.querySelectorAll("[data-reveal]"));if(!r.length)return;if(_u()||!("IntersectionObserver"in window)){for(let t of r)t.classList.add("is-revealed");return}let e=new IntersectionObserver((t,n)=>{for(let i of t)i.isIntersecting&&(i.target.classList.add("is-revealed"),n.unobserve(i.target))},{threshold:.1,rootMargin:"0px 0px -30px 0px"});for(let t of r)t.getBoundingClientRect().top<window.innerHeight*.94?t.classList.add("is-revealed"):e.observe(t)}function gT(){let r=document.getElementById("menu-toggle"),e=document.getElementById("mobile-drawer");if(!r||!e)return;let t=i=>{r.setAttribute("aria-expanded",String(i)),e.setAttribute("aria-hidden",String(!i)),e.classList.toggle("is-open",i),e.inert=!i,document.body.style.overflow=i?"hidden":""};r.addEventListener("click",()=>{let i=r.getAttribute("aria-expanded")==="true";t(!i)});let n=e.querySelectorAll("[data-drawer-link]");for(let i of n)i.addEventListener("click",()=>t(!1));window.addEventListener("keydown",i=>{i.key==="Escape"&&r.getAttribute("aria-expanded")==="true"&&(t(!1),r.focus())})}function _T(){let r=Array.from(document.querySelectorAll("[data-work-filter]")),e=Array.from(document.querySelectorAll("[data-work-card]")),t=Array.from(document.querySelectorAll("[data-inspect-card]"));for(let n of r)n.addEventListener("click",()=>{let i=n.dataset.workFilter||"All";for(let s of r){let o=s===n;s.classList.toggle("is-active",o),s.setAttribute("aria-selected",String(o))}for(let s of e){let o=i==="All"||s.dataset.workGroup===i;s.hidden=!o}});for(let n of t)n.addEventListener("click",()=>{let i=n.getAttribute("aria-controls");if(!i)return;let s=document.getElementById(i),o=n.closest("[data-work-card]");if(!s)return;let a=n.getAttribute("aria-expanded")==="true";n.setAttribute("aria-expanded",String(!a)),s.hidden=a,o?.classList.toggle("is-expanded",!a),n.textContent=a?"Inspect Details +":"Hide Details \u2212"})}function vT(){let r=Array.from(document.querySelectorAll("[data-skill-filter]")),e=Array.from(document.querySelectorAll("[data-skill-item]")),t=document.getElementById("inspector-category"),n=document.getElementById("inspector-name"),i=document.getElementById("inspector-focus"),s=document.getElementById("inspector-summary"),o=document.getElementById("inspector-projects");if(!e.length)return;let a=A=>{for(let l of e){let c=l===A;l.classList.toggle("is-selected",c),l.setAttribute("aria-selected",String(c))}if(t&&(t.textContent=A.dataset.skillCategory||""),n&&(n.textContent=A.dataset.skillName||""),i&&(i.textContent=A.dataset.skillFocus||""),s&&(s.textContent=A.dataset.skillSummary||""),o){let l=(A.dataset.skillProjects||"").split(",").filter(Boolean);o.innerHTML="";for(let c of l){let u=document.createElement("a");u.href=`/projects/#project-${c}`,u.className="skill-project-chip",u.textContent=uT[c]||c,o.appendChild(u)}}};for(let A of e)A.addEventListener("click",()=>a(A)),A.addEventListener("mouseenter",()=>a(A));for(let A of r)A.addEventListener("click",()=>{let l=A.dataset.skillFilter||"all";for(let h of r){let f=h===A;h.classList.toggle("is-active",f),h.setAttribute("aria-selected",String(f))}let c=null;for(let h of e){let f=l==="all"||h.dataset.skillCategory===l;h.hidden=!f,f&&!c&&(c=h)}!e.find(h=>h.classList.contains("is-selected")&&!h.hidden)&&c&&a(c)})}function xT(){let r=document.getElementById("contact"),e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(r&&!e){let C=Array.from(r.querySelectorAll("[data-contact-reveal]"));if("IntersectionObserver"in window){let P=new IntersectionObserver(D=>{D.forEach(B=>{if(!B.isIntersecting)return;let F=B.target;window.setTimeout(()=>F.classList.remove("contact-will-reveal"),C.indexOf(F)%3*90),P.unobserve(F)})},{threshold:.12});C.forEach(D=>{D.classList.add("contact-will-reveal"),P.observe(D)})}if(window.matchMedia("(hover: hover) and (pointer: fine)").matches){let P=document.getElementById("contact-submit");P?.addEventListener("pointermove",D=>{let B=P.getBoundingClientRect();P.style.transform=`translate(${(D.clientX-B.left-B.width/2)*.07}px, ${(D.clientY-B.top-B.height/2)*.12}px)`}),P?.addEventListener("pointerleave",()=>{P.style.transform=""})}}let t=window.matchMedia("(max-width: 640px)"),n=Array.from(document.querySelectorAll(".service-card__toggle")),i=(C,P)=>{C.setAttribute("aria-expanded",String(P));for(let D of(C.getAttribute("aria-controls")||"").split(" ")){let B=document.getElementById(D);B&&(B.hidden=!P)}},s=()=>{for(let C of n)C.closest(".service-card")?.classList.toggle("service-card--collapsible",t.matches),i(C,!t.matches)};for(let C of n)C.addEventListener("click",()=>{let P=C.getAttribute("aria-expanded")!=="true";for(let D of n)i(D,D===C&&P)});s(),t.addEventListener("change",s);let o=document.getElementById("contact-form"),a=document.getElementById("contact-name"),A=document.getElementById("contact-email"),l=Array.from(document.querySelectorAll('#contact-form input[name="project_type"]')),c=document.getElementById("contact-description"),u=document.getElementById("description-count"),h=document.getElementById("contact-submit"),f=document.getElementById("form-status"),m=new URLSearchParams(window.location.search).get("service"),g=l.find(C=>C.value===m);g&&(g.checked=!0);let p=document.querySelectorAll("[data-select-service]");for(let C of p)C.addEventListener("click",()=>{let P=C.dataset.selectService,D=l.find(B=>B.value===P);D&&(D.checked=!0),a&&window.setTimeout(()=>a.focus(),350)});let d=document.querySelectorAll("[data-copy-text]");for(let C of d)C.addEventListener("click",async()=>{let P=C.dataset.copyText;if(P)try{await navigator.clipboard.writeText(P);let D=C.textContent;C.textContent="Copied",window.setTimeout(()=>{C.textContent=D},1600)}catch{}});if(!o||!a||!A||!l.length||!c||!h||!f)return;let M=()=>{u&&(u.textContent=`${c.value.length} / 2500`)};M(),c.addEventListener("input",M);let y=(C,P)=>{let D=document.getElementById(`error-${C}`);D&&(D.textContent=P)},_=()=>{for(let C of["name","email","project_type","description"])y(C,"");f.hidden=!0,f.className="form-status",f.textContent=""},S=(C,P)=>{f.hidden=!1,f.className=`form-status form-status--${C}`,f.textContent=P},T=C=>{let P=!0;return C.name.length<2&&(y("name","Please enter at least 2 characters."),P=!1),/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(C.email)||(y("email","Please enter a valid email address."),P=!1),C.project_type||(y("project_type","Please select a service package."),P=!1),C.description.length<15&&(y("description","Please describe your project in at least 15 characters."),P=!1),P},b=!1,R=h.querySelector("span"),x=R?.textContent||"Send Project Inquiry",v=o.querySelector('input[name="botcheck"]');o.addEventListener("submit",async C=>{if(C.preventDefault(),b)return;_();let P={name:a.value.trim(),email:A.value.trim(),project_type:l.find(D=>D.checked)?.value.trim()||"",description:c.value.trim()};if(!T(P)){S("error","Please fix the highlighted fields before sending.");return}b=!0,h.disabled=!0,o.setAttribute("aria-busy","true"),R&&(R.textContent="Sending...");try{let D=window.EVLOID_WEB3FORMS_KEY||"";await zp(D,P,v?.checked||!1),o.reset(),M(),S("success","Every great creation starts somewhere. Yours starts here.")}catch{S("error","We couldn't send your inquiry. Please try again or use the contact details above.")}finally{b=!1,h.disabled=!1,o.removeAttribute("aria-busy"),R&&(R.textContent=x)}})}document.addEventListener("DOMContentLoaded",()=>{fT(),dT(),pT(),mT(),gT(),_T(),vT(),a0(),xT()});function d0(){let r=document.querySelector(".proof"),e=document.querySelector("[data-proof-stage]"),t=document.querySelector("[data-proof-panel]"),n=document.querySelector("[data-proof-exhibition]"),i=document.querySelector("[data-proof-label]");if(!r||!e||!t||!n||!i)return;Ce.matchMedia().add("(min-width: 901px) and (prefers-reduced-motion: no-preference)",()=>{let o=document.querySelector("#hero");r.classList.add("is-cinematic"),document.body.classList.add("has-spatial-work");let a=o?.querySelector(".hero__content"),A=o?.querySelector(".hero__stage"),l=o?.querySelector(".hero__wordmark-mask"),c=o?.querySelector(".hero__scroll"),u=Ce.utils.toArray("[data-project]",r),h=Ce.utils.toArray(".proof-frame",r),f=Ce.utils.toArray(".proof-background",r),m=r.querySelector(".proof-backgrounds"),g=r.querySelector(".proof-film"),p=u[0]?.querySelector(".proof-project__left"),d=u[0]?.querySelector(".proof-project__right"),M=r.querySelector(".proof-bottom"),y=Ce.utils.toArray("[data-proof-nav]",r),_=r.querySelector("[data-proof-count]"),S=r.querySelector("[data-proof-progress]"),T=bn(),b=-1,R=window.innerHeight,x=B=>{B!==b&&(b=B,r.classList.toggle("proof--light-background",u[B]?.id==="project-rajamanickam-chit-fund"),u.forEach((F,N)=>{F.classList.toggle("is-active",N===B),F.setAttribute("aria-hidden",String(N!==B)),F.inert=N!==B,Ce.set(F,{opacity:N===B?1:0,y:N===B?0:12})}),y.forEach((F,N)=>{F.classList.toggle("is-active",N===B),N===B?F.setAttribute("aria-current","true"):F.removeAttribute("aria-current")}),_&&(_.textContent=String(B+1).padStart(2,"0")),S&&(S.style.width=`${(B+1)/u.length*100}%`))},v=B=>{h.forEach((F,N)=>{let k=N-B,O=Math.abs(k),K=Math.max(0,1-O*.55)*Math.min(1,Math.max(0,2-O));Ce.set(F,{xPercent:0,yPercent:-50,y:k*R*(k>0?.29:.38),scale:Math.max(.42,1-O*.52),opacity:K,zIndex:Math.round(10-O*5),...T?{}:{filter:`brightness(${Math.max(.54,1-O*.46)}) saturate(${Math.max(.78,1-O*.22)})`}})})};v(0),f.forEach((B,F)=>Ce.set(B,{opacity:F===0?1:0})),x(0);let C=Ze.create({trigger:e,start:"top top",end:()=>`+=${window.innerHeight*(u.length-1)}`,pin:!0,scrub:!0,onToggle:K_,onRefresh:()=>{R=window.innerHeight,T&&e.parentElement?.classList.contains("pin-spacer")&&e.parentElement.classList.add("mobile-full-viewport-pin")},onUpdate(B){let F=B.progress*(u.length-1),N=Math.min(u.length-1,Math.round(F));x(N),v(F),f.forEach((k,O)=>Ce.set(k,{opacity:Math.max(0,1-Math.abs(O-F))}))}});y.forEach((B,F)=>{B.onclick=()=>{window.scrollTo({top:C.start+(C.end-C.start)*F/(u.length-1),behavior:"smooth"})}});let P=0,D=()=>{window.clearTimeout(P),P=window.setTimeout(()=>Ze.refresh(),160)};return T||window.addEventListener("resize",D),Ze.refresh(),()=>{T||window.removeEventListener("resize",D),window.clearTimeout(P),$_(C),C.kill(),Ud?.setScrollProgress(0),r.classList.remove("is-cinematic","proof--light-background"),document.body.classList.remove("has-spatial-work"),u.forEach(B=>{B.inert=!1,B.removeAttribute("aria-hidden"),B.classList.remove("is-active"),Ce.set(B,{clearProps:"all"})}),y.forEach(B=>{B.onclick=null}),Ce.set([r,t,n,i,m,g,p,d,M,...h,...f,a,A,l,c].filter(Boolean),{clearProps:"all"})}})}document.addEventListener("DOMContentLoaded",d0);var u0=window.innerWidth,h0=0;window.addEventListener("resize",()=>{window.innerWidth!==u0&&(u0=window.innerWidth,window.clearTimeout(h0),h0=window.setTimeout(()=>{window.innerWidth>900&&!_u()&&!document.querySelector(".proof.is-cinematic")&&d0()},200))},{passive:!0});function yT(){let r=document.querySelector("[data-lab]"),e=r?.querySelector("[data-lab-window]"),t=r?.querySelector("[data-lab-track]"),n=r?.querySelector("[data-lab-progress]");if(!r||!e||!t||!n)return;let i=Ce.matchMedia();i.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)",()=>{let s=r.querySelectorAll(".lab-panel--mfalmion .lab-scene, .lab-panel--dsa .lab-scene, .lab-panel--morena .lab-scene"),o=r.querySelectorAll(".lab-panel--intro .lab-intro__word"),a=r.querySelector(".lab-progress > span:first-child"),A=Ce.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:e,start:"top top",end:()=>`+=${window.innerWidth}`,pin:!0,scrub:!0,anticipatePin:1,invalidateOnRefresh:!0,refreshPriority:-2,onUpdate(u){n.style.transform=`scaleX(${1+u.progress})`,a&&(a.textContent=u.progress<.5?"01 / 02":"02 / 02")}}});A.to(t,{x:()=>-window.innerWidth,duration:1},0),A.fromTo(s,{x:-24},{x:24,duration:1},0),o[0]&&A.to(o[0],{x:-10,duration:1},0),o[1]&&A.to(o[1],{x:12,duration:1},0),o[2]&&A.to(o[2],{x:-6,duration:1},0);let l=Array.from(r.querySelectorAll(".lab-panel__copy a")),c=[];return window.matchMedia("(pointer: fine)").matches&&l.forEach(u=>{let h=m=>{let g=u.getBoundingClientRect(),p=(m.clientX-g.left-g.width/2)*.12,d=(m.clientY-g.top-g.height/2)*.18;Ce.to(u,{x:p,y:d,duration:.3,ease:"power2.out",overwrite:!0})},f=()=>{Ce.to(u,{x:0,y:0,duration:.4,ease:"power2.out",overwrite:!0})};u.addEventListener("pointermove",h),u.addEventListener("pointerleave",f),c.push({link:u,move:h,leave:f})}),()=>{c.forEach(({link:u,move:h,leave:f})=>{u.removeEventListener("pointermove",h),u.removeEventListener("pointerleave",f)}),A.scrollTrigger?.kill(),A.kill(),Ce.set([t,...s,...o,...l],{clearProps:"transform,clipPath"}),n.style.removeProperty("transform"),a&&(a.textContent="01 / 02")}}),i.add("(prefers-reduced-motion: no-preference)",()=>{let s=r.querySelector(".lab-panel--intro");if(!s)return;let o=s.querySelectorAll(".lab-intro__word"),a=s.querySelector(".lab-intro__eyebrow"),A=s.querySelector(".lab-intro__divider"),l=s.querySelectorAll(".lab-intro__paragraph, .lab-intro__explore"),c=Ce.timeline({scrollTrigger:{trigger:s,start:"top 78%",toggleActions:"play none none reverse"},defaults:{ease:"power3.out"}});return a&&c.fromTo(a,{y:10,opacity:0},{y:0,opacity:1,duration:.6},0),o[0]&&c.fromTo(o[0],{yPercent:110},{yPercent:0,duration:.85},.15),o[1]&&c.fromTo(o[1],{x:-14,opacity:0},{x:0,opacity:1,duration:.7},.38),o[2]&&c.fromTo(o[2],{yPercent:110},{yPercent:0,duration:.9},.48),A&&c.fromTo(A,{scaleX:0},{scaleX:1,duration:.65},.9),c.fromTo(l,{y:8,opacity:0},{y:0,opacity:1,duration:.6,stagger:.12},1.12),()=>{c.scrollTrigger?.kill(),c.kill(),Ce.set([...o,...l,...a?[a]:[],...A?[A]:[]],{clearProps:"transform,opacity"})}})}document.addEventListener("DOMContentLoaded",yT);document.addEventListener("DOMContentLoaded",()=>pu("[data-royal-gambit]",i0));document.addEventListener("DOMContentLoaded",()=>pu("[data-dsa]",r0));document.addEventListener("DOMContentLoaded",s0);document.addEventListener("DOMContentLoaded",()=>pu("[data-morena]",o0));document.addEventListener("DOMContentLoaded",()=>l0(r=>Ud?.setScrollProgress(r)));document.addEventListener("DOMContentLoaded",c0);document.addEventListener("DOMContentLoaded",A0);})();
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
