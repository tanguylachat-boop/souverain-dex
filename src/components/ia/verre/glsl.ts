/**
 * Les objets en verre du site, dessinés par le processeur graphique : le X de
 * LX (le signe « multiplié par ») et un anneau torsadé. Une forme est une
 * fonction de distance, chaque pixel lance un rayon, traverse le verre une
 * fois et lit la couleur d'un ciel d'aube imaginaire. Aucun fichier 3D,
 * aucune librairie. Le même code sert à la page (Verre.tsx) et aux images
 * d'attente (scripts/objets/rendre.ts).
 *
 * uShape : 0 le X, 1 l'anneau. uAA : 1 en direct, plus pour une image fixe.
 */
export const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

export const VERRE = /* glsl */ `
precision highp float;
uniform vec2 uRes; uniform float uT; uniform vec2 uRot; uniform float uShape; uniform float uAA;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float rbox(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
mat3 gM;
// gDoux à 1 : la même forme, aux arêtes fondues (voir normaleDouce).
float gDoux;
float map(vec3 p){
  p=gM*p;
  if(uShape<.5){
    p.xy*=r2(.7854);
    float tw=.55+.16*sin(uT*.35);
    vec3 a=p; a.yz*=r2(a.x*tw); vec3 b=p; b.xz*=r2(b.y*(1.1-tw));
    float r=mix(.13,.25,gDoux);
    return smin(rbox(a,vec3(1.18,.27,.27),r),rbox(b,vec3(.27,1.18,.27),r),mix(.24,.42,gDoux));
  }
  float an=atan(p.y,p.x); vec2 q=vec2(length(p.xy)-.96,p.z); q*=r2(an*1.5+uT*.3);
  if(gDoux>.5){vec2 r=vec2(.30,.15); float k=length(q/r); return k*(k-1.)/max(length(q/(r*r)),.01);}
  vec2 w=abs(q)-vec2(.27,.12)+.09; return length(max(w,0.))+min(max(w.x,w.y),0.)-.09;
}
vec3 nor(vec3 p){vec2 e=vec2(.0014,-.0014);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
// À l'intérieur du verre, une arête vive vue à travers une autre dessine une
// cassure en zigzag : le rayon entre et sort donc sur une forme adoucie.
vec3 normaleDouce(vec3 p){gDoux=1.;vec3 n=nor(p);gDoux=0.;return n;}
vec3 env(vec3 d){
  float y=d.y*.5+.5;
  vec3 c=mix(vec3(.03,.03,.16),vec3(.20,.05,.46),smoothstep(.0,.42,y));
  c=mix(c,vec3(1.05,.10,.20),smoothstep(.34,.54,y)*(1.-smoothstep(.62,.86,y)));
  c=mix(c,vec3(1.25,.46,.20),smoothstep(.50,.64,y)*(1.-smoothstep(.70,.95,y)));
  c+=vec3(1.,.86,.74)*pow(max(dot(d,normalize(vec3(-.55,.62,.55))),0.),22.)*3.2;
  c+=vec3(.30,.42,1.2)*pow(max(dot(d,normalize(vec3(.62,-.5,.6))),0.),6.)*1.1;
  c+=vec3(1.1,.18,.52)*pow(max(dot(d,normalize(vec3(-.8,-.25,.5))),0.),4.)*.8;
  return c;
}
// La boîte à lumière : un reflet blanc net, en surface seulement.
float boite(vec3 d){return smoothstep(.90,.975,dot(d,normalize(vec3(.75,.55,.35))))*1.9;}
vec3 film(float t){return .5+.5*cos(6.28318*(t*vec3(1.,1.12,1.32)+vec3(.0,.30,.52)));}
vec4 shade(vec2 uv){
  vec3 ro=vec3(0.,0.,4.2),rd=normalize(vec3(uv,-2.35));
  float b=dot(ro,rd),h=b*b-dot(ro,ro)+2.9; if(h<0.) return vec4(0.);
  float t=-b-sqrt(h),tm=-b+sqrt(h),d=1.,m=1.,tb=t,cov=1.;
  for(int i=0;i<60;i++){d=map(ro+rd*t); if(d<m){m=d;tb=t;} if(d<.0012||t>tm) break; t+=d*.88;}
  // Le rayon passe à moins d'un pixel de l'objet : bord lissé, sans suréchantillonner.
  if(d>.004){float px=2.*tb/(2.35*min(uRes.x,uRes.y)); cov=1.-m/(1.5*px); if(cov<=0.) return vec4(0.); t=tb;}
  vec3 p=ro+rd*t,n=nor(p); float ndv=clamp(dot(n,-rd),0.,1.),fr=pow(1.-ndv,2.8);
  vec3 rf=reflect(rd,n),refl=env(rf)+boite(rf),ri=refract(rd,normaleDouce(p),.69); float s=.03;
  for(int i=0;i<22;i++){float q=-map(p+ri*s); if(q<.002&&s>.1) break; s+=max(q,.022);}
  s-=max(map(p+ri*s),0.);
  vec3 p2=p+ri*s,n2=-normaleDouce(p2),o;
  vec3 a=refract(ri,n2,1.36),g=refract(ri,n2,1.46),e=refract(ri,n2,1.56),z=reflect(ri,n2);
  // Vers l'angle critique, le rayon qui sort se fond dans celui qui rebondit.
  float ci=dot(ri,n2); vec3 et=vec3(1.36,1.46,1.56);
  o=mix(env(z),vec3(env(a).r,env(g).g,env(e).b),smoothstep(0.,.42,1.-et*et*(1.-ci*ci)));
  vec3 col=o*exp(-s*vec3(.22,1.0,.62))+vec3(1.,.07,.12)*(1.-exp(-s*1.1))*.42;
  vec3 ir=film(ndv*1.15+dot(n,vec3(.35,.5,.2))*.55+p.y*.22+uT*.02);
  col+=refl*(.20+1.05*fr)+mix(vec3(dot(ir,vec3(.33))),ir,1.3)*vec3(1.2,.55,.95)*(.10+.62*fr);
  col+=vec3(1.,.96,.92)*pow(max(dot(reflect(rd,n),normalize(vec3(-.45,.75,.6))),0.),70.)*2.;
  col=pow(max(col/(1.+col*.30),0.),vec3(.88));
  return vec4(col,cov*clamp(.60+fr*.7+dot(col,vec3(.33))*.5,0.,1.));
}
void main(){
  gDoux=0.;
  float c=cos(uRot.x),s=sin(uRot.x),k=cos(uRot.y),j=sin(uRot.y);
  gM=mat3(1.,0.,0.,0.,c,-s,0.,s,c)*mat3(k,0.,j,0.,1.,0.,-j,0.,k);
  vec4 acc=vec4(0.); float n=max(uAA,1.);
  for(float i=0.;i<9.;i++){ if(i>=n*n) break;
    vec2 o=(vec2(mod(i,n),floor(i/n))+.5)/n-.5;
    vec4 v=shade((gl_FragCoord.xy+o-.5*uRes)/(.5*min(uRes.x,uRes.y))); acc+=vec4(v.rgb*v.a,v.a); }
  gl_FragColor=acc/(n*n);
}`;
