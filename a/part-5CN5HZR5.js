import{a as v,b as P}from"./part-JKLE4MKX.js";var re=`#version 300 es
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
}`,ne=`#version 300 es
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
}`;async function ie(){let r=document.querySelector("canvas"),n=r.parentElement,e=r.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"});if(!e){n.hidden=!0;return}let x=new Image;x.src="/luno-dz/media/silk-sm.webp";let[u]=await Promise.all([fetch("/luno-dz/media/drop.bin").then(t=>{if(!t.ok)throw Error("Missing mesh");return t.arrayBuffer()}),x.decode()]),[w,A]=new Uint32Array(u,0,2);if(u.byteLength!==8+w*24+A*2)throw Error("Unexpected mesh layout");let i=e.createProgram();for(let[t,s]of[[e.VERTEX_SHADER,re],[e.FRAGMENT_SHADER,ne]]){let o=e.createShader(t);if(e.shaderSource(o,s),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(o)||"Shader");e.attachShader(i,o),e.deleteShader(o)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(e.getProgramInfoLog(i)||"Link");e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array(u,8,w*6),e.STATIC_DRAW);for(let t of[0,1])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,3,e.FLOAT,!1,24,t*12);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(u,8+w*24,A),e.STATIC_DRAW),e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,x);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,t,e.MIRRORED_REPEAT);e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE);let V=e.getUniformLocation(i,"pose"),$=e.getUniformLocation(i,"spin"),q=e.getUniformLocation(i,"time"),p=matchMedia("(prefers-reduced-motion: reduce)"),K=document.querySelector(".hero"),j=document.querySelector(".art"),c=0,l=0,b=0,B=0,h=0,L=!1,M=!1,S=!1,D=!1,E=0,g=0,I=0,F=0,a=0,R=0;function J(){c=n.clientWidth,h=document.documentElement.clientWidth,l=K.offsetHeight;let t=j.getBoundingClientRect();b=t.top+scrollY+t.height*.17,B=t.right-Math.max(0,c*.35-window.innerWidth+t.right),L=h<=700,M=L||h/innerHeight<=1.1,r.width=r.height=Math.round(c*Math.min(devicePixelRatio,1.8)),e.viewport(0,0,r.width,r.height)}function m(t,s){let o=p.matches;a+=o?0:Math.min(s,60)*.001;let z=1-Math.exp(-s*.005);E+=(I-E)*z,g+=(F-g)*z;let C=o?0:scrollY,d=Math.min(1,Math.max(0,C/l)),X=d*d*(3-2*d),Y=M?80.5:33.7,k=h*Y/100,Q=k+(B-k)*X+(o?0:Math.sin(a*.9)*6+E*11),Z=(M?l*.365:l*.556)*(1-d)+b*d-C+(o?0:Math.sin(1.3*a)*6+g*13),ee=(L?.82:.87)+Math.sin(Math.PI*d)*.52,te=o?`calc(${Y}vw - 50%)`:`${Q-c/2}px`;n.style.transform=`translate3d(${te},${Z-c/2}px,0) scale(${ee})`,e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1f(q,a),R=o?0:X;let H=a*.27+R*4.4;for(let[f,[G,W,oe]]of[[0,0,.445],[-.5,.56,.117],[.52,-.43,.154],[-.38,.81,.053]].entries()){let O=f?.06*Math.sin(a*1.35+f*2):0,_=f?R*2.7:0;e.uniform3f(V,G*Math.cos(_)-W*Math.sin(_)+O,W*Math.cos(_)+G*Math.sin(_)+O,oe*(1+.035*Math.sin(a*1.8+f))),e.uniform3f($,H+f+(o?0:E*.55),.45*Math.sin(a*.67)+(o?0:g*.45),-.32+Math.sin(H)*.65+R*3+f),e.drawElements(e.TRIANGLES,A,e.UNSIGNED_SHORT,0)}r.dataset.rendered||(r.dataset.rendered="true")}function T(){J(),v.ticker.remove(m),S=!1,p.matches?(n.classList.remove("travelling"),n.style.visibility="visible",n.style.position="absolute",m(0,0)):(n.style.position="fixed",U())}function U(){if(p.matches||D)return;let t=scrollY<=b+c+16&&!document.hidden,s=scrollY>l*.54;n.classList.contains("travelling")!==s&&n.classList.toggle("travelling",s),n.style.visibility=t?"visible":"hidden",t!==S&&(S=t,t?(m(0,0),v.ticker.add(m)):v.ticker.remove(m))}let N=new AbortController,y=N.signal;window.addEventListener("pointermove",t=>{I=t.clientX/h-.5,F=t.clientY/l-.5},{passive:!0,signal:y}),window.addEventListener("scroll",U,{passive:!0,signal:y}),P.addEventListener("refresh",T),document.addEventListener("visibilitychange",U,{signal:y}),p.addEventListener("change",T,{signal:y}),r.addEventListener("webglcontextlost",t=>{t.preventDefault(),D=!0,v.ticker.remove(m),P.removeEventListener("refresh",T),N.abort(),delete r.dataset.rendered,n.style.visibility="hidden"},{once:!0}),r.addEventListener("webglcontextrestored",()=>{ie().catch(console.warn)},{once:!0}),T()}export{ie as water};
