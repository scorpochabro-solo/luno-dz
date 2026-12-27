import{a as u,b as P}from"./part-JKLE4MKX.js";var ie=`#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
uniform vec3 pose;
uniform vec3 spin;
out vec3 n;
out vec3 v;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 orient(vec3 p){
  p.xz=rot(spin.x)*p.xz;
  p.yz=rot(spin.y)*p.yz;
  p.xy=rot(spin.z)*p.xy;
  return p;
}
void main(){
 v=orient(position);
 n=orient(normal);
 gl_Position=vec4(pose.xy+v.xy*pose.z*(4.4/(4.7-v.z)), -v.z*.45, 1.);
}`,ae=`#version 300 es
precision highp float;
in vec3 n;
in vec3 v;
uniform sampler2D lightMap;
uniform float time;
out vec4 outColor;
void main(){
 vec3 N=normalize(n);
 vec3 V=normalize(vec3(0.,0.,4.7)-v);
 float c=max(dot(N,V),0.);
 float fresnel=.022+.978*pow(1.-c,3.8);
 vec3 R=reflect(-V,N);
 vec3 T=refract(-V,N,0.7502);
 vec2 shift=vec2(.035*sin(time*.45),.06*cos(time*.33));
 vec2 uv=vec2(.61,.49)+vec2(1.0,1.18)*T.xy+.065*v.xy+shift;
 vec3 inside=texture(lightMap,uv).rgb;
 vec3 sky=texture(lightMap,R.xy*.46+vec2(.5,.52)+shift).rgb;
 vec3 warm=vec3(1.,.865,.67);
 float strip=smoothstep(.92,.995,dot(R,normalize(vec3(-.72,.80,-.23))));
 float dotLight=pow(max(0.,dot(R,normalize(vec3(-.38,.67,.62)))),148.);
 float focus=pow(max(0.,dot(N,normalize(vec3(.32,-.78,.40)))),12.);
 float rim=pow(1.-c,1.95);
 vec3 col=mix(inside*vec3(.69,.60,.50),sky*1.35+warm*.36,fresnel);
 col+=warm*(strip*.86+focus*.85+rim*.27)+vec3(1.35)*dotLight;
 col+=vec3(.84,.72,.48)*pow(abs(dot(R,normalize(vec3(.75,-.32,-.25)))),25.)*.68;
 float alpha=.52+min(.48,rim+strip+dotLight+focus);
 outColor=vec4(col,alpha);
}`;async function se(){let o=document.querySelector("canvas"),n=o.parentElement,e=o.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"});if(!e){n.hidden=!0;return}let h=new Image,B="/luno-dz/media/silk-sm",I=document.querySelector(".scene.active img")?.currentSrc.endsWith(".avif");h.src=B+(I?".avif":".webp");let[p]=await Promise.all([fetch("/luno-dz/media/drop.bin").then(t=>{if(!t.ok)throw Error("Missing mesh");return t.arrayBuffer()}),h.decode().catch(t=>{if(!I)throw t;return h.src=B+".webp",h.decode()})]),[_,A]=new Uint32Array(p,0,2);if(p.byteLength!==8+_*24+A*2)throw Error("Unexpected mesh layout");let i=e.createProgram();for(let[t,s]of[[e.VERTEX_SHADER,ie],[e.FRAGMENT_SHADER,ae]]){let r=e.createShader(t);if(e.shaderSource(r,s),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r)||"Shader");e.attachShader(i,r),e.deleteShader(r)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(e.getProgramInfoLog(i)||"Link");e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array(p,8,_*6),e.STATIC_DRAW);for(let t of[0,1])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,3,e.FLOAT,!1,24,t*12);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(p,8+_*24,A),e.STATIC_DRAW),e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,h);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,t,e.MIRRORED_REPEAT);e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE);let q=e.getUniformLocation(i,"pose"),K=e.getUniformLocation(i,"spin"),j=e.getUniformLocation(i,"time"),E=matchMedia("(prefers-reduced-motion: reduce)"),J=document.querySelector(".hero"),Q=document.querySelector(".art"),c=0,l=0,b=0,D=0,v=0,L=!1,M=!1,S=!1,F=!1,g=0,R=0,N=0,z=0,a=0,T=0;function Z(){c=n.clientWidth,v=document.documentElement.clientWidth,l=J.offsetHeight;let t=Q.getBoundingClientRect();b=t.top+scrollY+t.height*.17,D=t.right-Math.max(0,c*.35-window.innerWidth+t.right),L=v<=700,M=L||v/innerHeight<=1.1,o.width=o.height=Math.round(c*Math.min(devicePixelRatio,1.8)),e.viewport(0,0,o.width,o.height)}function m(t,s){let r=E.matches;a+=r?0:Math.min(s,60)*.001;let X=1-Math.exp(-s*.005);g+=(N-g)*X,R+=(z-R)*X;let Y=r?0:scrollY,d=Math.min(1,Math.max(0,Y/l)),k=d*d*(3-2*d),H=M?80.5:33.7,G=v*H/100,ee=G+(D-G)*k+(r?0:Math.sin(a*.9)*6+g*11),te=(M?l*.365:l*.556)*(1-d)+b*d-Y+(r?0:Math.sin(1.3*a)*6+R*13),re=(L?.82:.87)+Math.sin(Math.PI*d)*.52,oe=r?`calc(${H}vw - 50%)`:`${ee-c/2}px`;n.style.transform=`translate3d(${oe},${te-c/2}px,0) scale(${re})`,e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1f(j,a),T=r?0:k;let W=a*.27+T*4.4;for(let[f,[O,V,ne]]of[[0,0,.445],[-.5,.56,.117],[.52,-.43,.154],[-.38,.81,.053]].entries()){let $=f?.06*Math.sin(a*1.35+f*2):0,x=f?T*2.7:0;e.uniform3f(q,O*Math.cos(x)-V*Math.sin(x)+$,V*Math.cos(x)+O*Math.sin(x)+$,ne*(1+.035*Math.sin(a*1.8+f))),e.uniform3f(K,W+f+(r?0:g*.55),.45*Math.sin(a*.67)+(r?0:R*.45),-.32+Math.sin(W)*.65+T*3+f),e.drawElements(e.TRIANGLES,A,e.UNSIGNED_SHORT,0)}o.dataset.rendered||(o.dataset.rendered="true")}function y(){Z(),u.ticker.remove(m),S=!1,E.matches?(n.classList.remove("travelling"),n.style.visibility="visible",n.style.position="absolute",m(0,0)):(n.style.position="fixed",U())}function U(){if(E.matches||F)return;let t=scrollY<=b+c+16&&!document.hidden,s=scrollY>l*.54;n.classList.contains("travelling")!==s&&n.classList.toggle("travelling",s),n.style.visibility=t?"visible":"hidden",t!==S&&(S=t,t?(m(0,0),u.ticker.add(m)):u.ticker.remove(m))}let C=new AbortController,w=C.signal;window.addEventListener("pointermove",t=>{N=t.clientX/v-.5,z=t.clientY/l-.5},{passive:!0,signal:w}),window.addEventListener("scroll",U,{passive:!0,signal:w}),P.addEventListener("refresh",y),document.addEventListener("visibilitychange",U,{signal:w}),E.addEventListener("change",y,{signal:w}),o.addEventListener("webglcontextlost",t=>{t.preventDefault(),F=!0,u.ticker.remove(m),P.removeEventListener("refresh",y),C.abort(),delete o.dataset.rendered,n.style.visibility="hidden"},{once:!0}),o.addEventListener("webglcontextrestored",()=>{se().catch(console.warn)},{once:!0}),y()}export{se as water};
