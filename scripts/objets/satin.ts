/**
 * Les quatre objets des cartes « Vous devenez l'entreprise... », en matière
 * satinée de la couleur de la carte, avec leur ombre portée. Rendus une fois
 * en images (rendre.ts), jamais dans le navigateur du visiteur.
 *
 * uShape : 0 la bulle (répond la première), 1 la coche (n'oublie plus rien),
 * 2 les barres (grandit sans recruter), 3 l'interrupteur (tourne sans vous).
 */
export const SATIN = /* glsl */ `
precision highp float;
uniform vec2 uRes; uniform vec2 uRot; uniform float uShape; uniform float uAA; uniform vec3 uBase; uniform vec3 uHaut;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float rbox(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
mat3 gM; float gId;
float body(vec3 p){
  gId=0.;
  if(uShape<.5){
    float d=rbox(p-vec3(0.,.14,0.),vec3(1.12,.80,.30),.29);
    vec3 pa=p-vec3(-.46,-.42,0.),ba=vec3(-.30,-.52,0.);float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);
    d=smin(d,length((pa-ba*h)*vec3(1.,1.,1.1))-mix(.30,.05,h),.10);
    float s=min(min(length(p-vec3(-.50,.14,.30)),length(p-vec3(0.,.14,.30))),length(p-vec3(.50,.14,.30)))-.155;
    if(s<d) gId=1.; return min(d,s);
  }
  if(uShape<1.5){
    float d=rbox(p,vec3(.98,.98,.27),.26);
    float k=min(cap(p,vec3(-.48,-.02,.30),vec3(-.13,-.38,.30),.135),cap(p,vec3(-.13,-.38,.30),vec3(.52,.42,.30),.135));
    if(k<d) gId=1.; return min(d,k);
  }
  if(uShape<2.5){
    float a=rbox(p-vec3(-.76,-.58,0.),vec3(.29,.42,.29),.14),b=rbox(p-vec3(0.,-.29,0.),vec3(.29,.71,.29),.14),c=rbox(p-vec3(.76,.04,0.),vec3(.29,1.04,.29),.14);
    if(c<min(a,b)) gId=1.; return min(min(a,b),c);
  }
  float d=cap(p,vec3(-.52,0.,0.),vec3(.52,0.,0.),.60); d=max(d,abs(p.z)-.36)-.05;
  float h=length((p-vec3(.52,0.,.32))*vec3(1.,1.,1.25))-.47;
  if(h<d) gId=1.; return min(d,h);
}
float map(vec3 p){return body(gM*p);}
vec3 nor(vec3 p){vec2 e=vec2(.0016,-.0016);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=0;i<6;i++){float h=.03+.11*float(i);o+=(h-map(p+n*h))*s;s*=.72;}return clamp(1.-1.1*o,0.,1.);}
float ombre(vec3 p,vec3 l){float r=1.,t=.05;for(int i=0;i<40;i++){float d=map(p+l*t);r=min(r,7.*d/t);t+=clamp(d,.03,.18);if(r<.004||t>5.)break;}return clamp(r,0.,1.);}
vec4 shade(vec2 uv){
  vec3 ro=vec3(0.,0.,5.4),rd=normalize(vec3(uv,-3.0)); float t=2.6,d=1.;
  for(int i=0;i<110;i++){d=map(ro+rd*t); if(d<.001||t>8.) break; t+=d*.8;}
  vec3 L=normalize(vec3(-.55,.85,.75));
  if(d>.004){
    float tp=(ro.z+.95)/-rd.z; vec3 q=ro+rd*tp; float sh=1.-ombre(q,L); float oc=1.-clamp(map(q)*1.6,0.,1.);
    return vec4(vec3(0.),clamp(sh*.34+oc*.30,0.,.55)*smoothstep(1.75,1.0,length(q.xy)));
  }
  vec3 p=ro+rd*t,n=nor(p); float id=gId; map(p); id=gId;
  float dif=clamp(dot(n,L)*.5+.5,0.,1.),sh=mix(.55,1.,ombre(p+n*.02,L)),oc=ao(p,n);
  vec3 base=mix(uBase,uHaut,id*.75);
  vec3 col=base*(.30+.95*dif*dif*sh)*mix(.45,1.,oc);
  float fr=pow(1.-clamp(dot(n,-rd),0.,1.),2.6);
  col+=uHaut*fr*.55*oc;
  vec3 r=reflect(rd,n);
  col+=mix(uHaut,vec3(1.),.6)*(pow(max(dot(r,L),0.),14.)*.32+pow(max(dot(r,normalize(vec3(-.3,.9,.55))),0.),60.)*.45)*sh;
  col+=uHaut*smoothstep(.2,1.,n.y)*.10;
  return vec4(col/(1.+col*.12),1.);
}
void main(){
  float c=cos(uRot.x),s=sin(uRot.x),k=cos(uRot.y),j=sin(uRot.y);
  gM=mat3(1.,0.,0.,0.,c,-s,0.,s,c)*mat3(k,0.,j,0.,1.,0.,-j,0.,k);
  vec4 acc=vec4(0.); float n=max(uAA,1.);
  for(float i=0.;i<9.;i++){ if(i>=n*n) break;
    vec2 o=(vec2(mod(i,n),floor(i/n))+.5)/n-.5;
    vec4 v=shade((gl_FragCoord.xy+o-.5*uRes)/(.5*min(uRes.x,uRes.y))); acc+=vec4(v.rgb*v.a,v.a); }
  gl_FragColor=acc/(n*n);
}`;
