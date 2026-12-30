// Çizim: WebGL. Su, taş ve ışık tek gölgelendiricide; canlılar ve eşya yapraklardan (Blender ile üretildi).
const VS_D = `attribute vec2 a;uniform vec2 uK,uB;varying vec2 p;void main(){p=uK+a*uB;gl_Position=vec4(a.x,-a.y,0.,1.);}`;
const ORTAK = `
precision highp float;
uniform vec4 uF;uniform vec2 uFy;uniform vec3 uFr;uniform vec4 uL[6];uniform vec3 uLr[6];uniform float uT;
uniform vec3 uSa,uSb;uniform float uSy;
vec3 suRenk(float y){return mix(uSa,uSb,smoothstep(uSy-5.,uSy+5.,y));}
vec3 ortam(float y){float d=max(y,0.);return vec3(exp(-d*.034),exp(-d*.0125),exp(-d*.0095))*vec3(1.,.97,.92)+suRenk(y)*mix(.72,1.25,smoothstep(20.,120.,d));}
float fener(vec2 p){vec2 v=p-uF.xy;float d=length(v);float k=max(0.,1.-d/uF.z);float c=dot(v/max(d,.01),uFy);return k*k*(.30+.95*smoothstep(.35,.96,c));}
`;
const FS_D = ORTAK + `
varying vec2 p;uniform sampler2D uD,uA,uC,uN;uniform vec2 uDb,uK2;uniform float uBl,uPx,uKum,uNef,uSis;uniform vec3 uTa,uTb,uYa,uYb;uniform vec2 uIsl;
float rampa(float x){return x<-1.?-1.:-1.+(x+1.)*.5;}
vec4 har(vec2 q){return texture2D(uD,q/uDb);}
float yog(vec2 q){if(q.x<0.||q.y<0.)return clamp((q.y-rampa(q.x))*1.2+.5,0.,1.);float g=har(q).r;return q.x<7.&&q.y<3.?max(g,clamp((q.y-rampa(q.x))*1.2+.5,0.,1.)*step(q.x,6.)):g;}
vec3 dok(vec2 q){vec3 a=texture2D(uA,q*.155).rgb;if(uBl<.01)return a;vec3 b=texture2D(uC,q*.155).rgb;return uBl>.99?b:mix(a,b,uBl);}
float dy(vec2 q){float a=texture2D(uA,q*.155).r;if(uBl<.01)return a;float b=texture2D(uC,q*.155).r;return uBl>.99?b:mix(a,b,uBl);}
vec3 gok(vec2 q){
  float h=clamp((-q.y-1.7)/13.,0.,1.);vec3 c=mix(vec3(.98,.78,.56),vec3(.38,.60,.80),pow(h,.55));
  float b=texture2D(uN,vec2(q.x*.012+uT*.0016,q.y*.045)).r*.65+texture2D(uN,vec2(q.x*.031-uT*.001,q.y*.09)).g*.35;
  c=mix(c,vec3(1.,.93,.86),smoothstep(.50,.78,b)*.75*smoothstep(.02,.35,h));
  vec2 g=q-vec2(uK2.x*.9+5.,-6.2);float s=length(g);c+=vec3(1.,.72,.42)*(.5*exp(-s*.42)+1.1*smoothstep(.62,.5,s));
  float t=texture2D(uN,vec2(q.x*.009+uK2.x*.012,.31)).r*3.6+texture2D(uN,vec2(q.x*.05,.71)).r*.5;float dg=smoothstep(.0,.06,q.y+1.7+t);if(q.y<-1.7)c=mix(c,mix(vec3(.42,.47,.52),vec3(.70,.62,.56),clamp((q.y+1.7+t)*.35,0.,1.)*.0+.35),dg*.85);
  if(q.y>=-1.7){float z=1./(q.y+1.86);float w=texture2D(uN,vec2((q.x-uK2.x)*.05*z*.35+uK2.x*.02,z*.32+uT*.02)).r;vec3 d=mix(vec3(.80,.66,.54),vec3(.10,.33,.40),smoothstep(-1.7,-.25,q.y));d+=vec3(1.,.8,.55)*smoothstep(.62,.8,w)*(.55*exp(-abs(q.x-uK2.x*.9-5.)*.28)+.10);c=d*(.88+.24*w);}
  return c;
}
void main(){
  float yz=sin(p.x*.9+uT*1.1)*.045+sin(p.x*2.3-uT*1.7)*.025+sin(p.x*.31+uT*.6)*.05;
  float f=yog(p);vec3 T=dok(p);float kn=4.*f*(1.-f);float f2=f+(T.r-.66)*.36*kn;float aa=uPx*.55+.012;float m=smoothstep(.5-aa,.5+aa,f2);
  vec3 c;vec4 H=har(max(p,vec2(.5)));if(p.x<0.||p.y<0.)H=vec4(f,0.,smoothstep(0.,3.,p.y-rampa(p.x)),1.);
  float fe=fener(p);
  if(m<.999){
    if(p.y<yz)c=gok(p);
    else{
      float d=p.y;vec3 s=suRenk(d);vec2 r=p-uK2;
      c=s*(.62+.45*smoothstep(12.,-12.,r.y))+vec3(.10,.27,.30)*exp(-d*.05)*.9;
      vec2 q=uK2*.55+r*.8;float n=texture2D(uN,q*.021+vec2(.0,.13)).r;float ka=smoothstep(.55,.60,n+(texture2D(uA,q*.11).r-.5)*.07);vec3 uz=c*(.50+.35*texture2D(uA,q*.13).r);c=mix(c,uz,ka*.75*smoothstep(6.,26.,d));
      q=uK2*.78+r*.92+vec2(31.,7.);n=texture2D(uN,q*.026).r;ka=smoothstep(.585,.61,n+(texture2D(uC,q*.13).r-.5)*.08);uz=c*(.34+.35*texture2D(uC,q*.15).r);c=mix(c,uz,ka*.8*smoothstep(10.,34.,d));
      float a=p.x*.75+p.y*.27;float hz=texture2D(uN,vec2(a*.028+uT*.0035,uT*.006)).r*.6+texture2D(uN,vec2(a*.083-uT*.006,.4+uT*.009)).r*.4;hz=smoothstep(.47,.78,hz);
      c+=vec3(.62,.86,.78)*hz*exp(-d*.027)*.5*(.75+.25*sin(uT*.4+a));
      c*=1.-.32*H.b;
      c+=uFr*fe*(.09+.10*texture2D(uN,p*.06+vec2(uT*.012,-uT*.008)).g);
      for(int i=0;i<6;i++){float l=length(p-uL[i].xy);c+=uLr[i]*.30*pow(max(0.,1.-l/uL[i].z),2.5);}
      float su=smoothstep(.22,0.,p.y-yz);c+=vec3(.75,.85,.78)*su*.55;
      if(uSis>.0){float k=texture2D(uN,p*.035+vec2(uT*.02,uT*.004)).r;c=mix(c,vec3(.30,.27,.22)*(.25+ .9*fe+.15),uSis*smoothstep(.3,.75,k)*.85);}
    }
  }
  if(m>.001){
    float e=.42;float gx=yog(p+vec2(e,0.))-yog(p-vec2(e,0.)),gy=yog(p+vec2(0.,e))-yog(p-vec2(0.,e));
    float b=.05;float hx=dy(p+vec2(b,0.))-T.r,hy=dy(p+vec2(0.,b))-T.r;
    float ke=1.-smoothstep(.55,1.,f);vec3 n=normalize(vec3(-hx*5.2-gx*1.25,-hy*5.2-gy*1.25,1.));
    float w=uBl;vec3 t1=mix(uTa,uTb,w),t2=mix(uYa,uYb,w);
    vec3 al=t1*(.35+1.05*T.g)*mix(vec3(1.),vec3(1.18,.98,.80),(T.b-.4)*.9);
    float ust=smoothstep(.12,.62,gy)*smoothstep(1.02,.60,f);al=mix(al,t2*(.55+.75*T.g),ust*.85*smoothstep(.25,.6,T.r+.25));
    if(p.y<2.5&&p.x<8.)al=mix(al,vec3(.72,.60,.43)*(.6+.6*T.g),smoothstep(2.5,1.,p.y));
    if(H.g>.02){float kt=H.g;vec3 k=kt>.8?vec3(.62,.16,.22):kt>.4?vec3(.52,.36,.17):vec3(.78,.74,.62);float dm=smoothstep(.38,.62,texture2D(uN,p*.21).b);al=mix(al,k*(.45+.8*T.g),clamp(kt>.4?1.:kt*4.,0.,1.)*.72);if(kt>.8)al+=vec3(.9,.12,.2)*dm*.35*(.6+.4*sin(uT*2.));else if(kt<.4)al*=.55+.65*dm;}
    float ic=1.-smoothstep(.45,1.,H.b);float ao=mix(.10,1.,ic)*(.62+.55*T.r);
    vec3 o=ortam(p.y);float gun=max(0.,dot(n,normalize(vec3(-.28,-.86,.55))));
    c=mix(c,al*o*(.20+.95*gun)*ao,m);
    float d=max(p.y,0.);float k1=texture2D(uN,p*.115+vec2(uT*.018,uT*.012)).b,k2=texture2D(uN,p*.108-vec2(uT*.015,-uT*.017)).b;float ca=pow(max(0.,1.-abs(k1-k2)*5.),5.);
    if(p.y>.1)c+=m*al*vec3(.9,1.,.82)*ca*exp(-d*.06)*1.15*max(0.,-n.y+.35)*ao;
    vec3 L=normalize(vec3(uF.xy-p,.85));float df=max(0.,dot(n,L));vec3 hv=normalize(L+vec3(0.,0.,1.));float sp=pow(max(0.,dot(n,hv)),38.);
    c+=m*uFr*fe*(al*df*2.1+uIsl.x*sp*.55)*mix(.35,1.,ic);
    for(int i=0;i<6;i++){vec2 v=uL[i].xy-p;float l=length(v);float at=pow(max(0.,1.-l/uL[i].z),2.);if(at>.0)c+=m*uLr[i]*at*al*(.35+1.2*max(0.,dot(n,normalize(vec3(v,.7)))))*mix(.4,1.,ic);}
  }
  float ac=p.y<1.2||p.x<1.?1.:smoothstep(.04,.75,H.a);
  c*=mix(.0,1.,ac);c+=(1.-ac)*vec3(.004,.010,.016);
  gl_FragColor=vec4(c,1.);
}`;
const VS_S = `attribute vec2 a;attribute vec2 u;attribute vec4 r;attribute float k;uniform vec2 uK,uB;varying vec2 p,t;varying vec4 c;varying float q;void main(){p=a;t=u;c=r;q=k;vec2 s=(a-uK)/uB;gl_Position=vec4(s.x,-s.y,0.,1.);}`;
const FS_S = ORTAK + `
varying vec2 p,t;varying vec4 c;varying float q;uniform sampler2D uS;
void main(){vec4 x=texture2D(uS,t);if(x.a<.004)discard;
 if(q>.5){float a=x.a*c.a;gl_FragColor=vec4(x.rgb*c.rgb*c.a,a*(q>1.5?0.:1.));return;}
 vec3 l=c.rgb+uFr*fener(p)*1.75;for(int i=0;i<6;i++){float d=length(p-uL[i].xy);l+=uLr[i]*.9*pow(max(0.,1.-d/uL[i].z),2.);}
 gl_FragColor=vec4(x.rgb*l,x.a)*c.a;}`;
// taş rengi, tortu rengi, doku, ıslaklık — bölge başına
const TAS_R = [[[.52, .46, .37], [.78, .68, .48], 'kaya'], [[.36, .38, .29], [.36, .46, .17], 'kaya'], [[.52, .38, .36], [.66, .50, .36], 'mercan'], [[.34, .35, .33], [.42, .43, .31], 'kaya'], [[.40, .34, .30], [.46, .40, .34], 'kaya'],
  [[.24, .27, .36], [.27, .33, .42], 'kaya'], [[.62, .78, .92], [.95, 1.05, 1.12], 'buz'], [[.22, .18, .17], [.40, .24, .13], 'bazalt'], [[.44, .41, .35], [.66, .61, .50], 'kum'], [[.19, .18, .25], [.22, .21, .30], 'bazalt']];
const DOKU = ['kaya', 'mercan', 'buz', 'bazalt', 'kum', 'gurultu'];

class Cizim {
  constructor(tuval, D) {
    this.c = tuval; this.D = D; const g = this.g = tuval.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.DN_CEKIM });
    if (!g) throw new Error('webgl'); this.kalite = 1; this.kesA = new Uint8Array(GW * GH); this.pr = []; this.tip = {}; this.v = new Float32Array(9 * 6 * 4096); this.n = 0;
    this.kam = { x: -6, y: -3, s: 40 }; this.t = 0; this.sars = 0; this.balik = []; this.iz = []; this.kisi = []; this.oz = {};
  }
  async kur() {
    const g = this.g; const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; };
    const pro = (v, f, at) => { const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, v)); g.attachShader(p, sh(g.FRAGMENT_SHADER, f)); at.forEach((a, i) => g.bindAttribLocation(p, i, a)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p)); const u = {}; const n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = g.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = g.getUniformLocation(p, a); } return { p, u }; };
    this.pd = pro(VS_D, FS_D, ['a']); this.ps = pro(VS_S, FS_S, ['a', 'u', 'r', 'k']);
    this.vd = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, this.vd); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); this.vs = g.createBuffer();
    const yk = s => new Promise((ok, ol) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ol(new Error('resim')); i.src = s; });
    const [yap, dok] = await Promise.all([Promise.all(['dalgic', 'esya', 'canli', 'kasaba', 'bekci'].map(k => yk(RES[k]))), Promise.all(DOKU.map(k => yk(RES['doku_' + k])))]);
    this.img = yap; this.tex = yap.map(i => this.doku(i, 2)); this.dt = {}; dok.forEach((i, k) => this.dt[DOKU[k]] = this.doku(i, 1)); this.fx = this.doku(this.efekt(), 0); this.boy = yap.map(i => [i.width, i.height]).concat([[256, 128]]); this.tex.push(this.fx);
    this.td = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.td); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, GW, GH, 0, g.RGBA, g.UNSIGNED_BYTE, null); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b);
    this.satir = new Uint8Array(GW * GH * 4); this.blur = new Uint8Array(GW * GH); this.boyut();
  }
  doku(i, tek) { const g = this.g, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, tek !== 1); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, i); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); if (tek) { g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); } if (tek !== 1) { if (!tek) g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); } g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); return t; }
  efekt() { // yumuşak nokta, kabarcık, duman, halka, düz
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); let r = x.createRadialGradient(32, 32, 0, 32, 32, 31); r.addColorStop(0, '#fff'); r.addColorStop(.35, 'rgba(255,255,255,.42)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64);
    r = x.createRadialGradient(96, 32, 12, 96, 32, 29); r.addColorStop(0, 'rgba(210,240,255,.05)'); r.addColorStop(.7, 'rgba(210,240,255,.16)'); r.addColorStop(.92, 'rgba(235,250,255,.85)'); r.addColorStop(1, 'rgba(235,250,255,0)'); x.fillStyle = r; x.beginPath(); x.arc(96, 32, 30, 0, 7); x.fill(); r = x.createRadialGradient(86, 21, 0, 86, 21, 8); r.addColorStop(0, '#fff'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(76, 11, 22, 22);
    for (let i = 0; i < 26; i++) { const a = karma(i, 1, 4) * 6.28, u = karma(i, 2, 4) * 16, q = 6 + karma(i, 3, 4) * 10, X = 160 + Math.cos(a) * u, Y = 32 + Math.sin(a) * u; r = x.createRadialGradient(X, Y, 0, X, Y, q); r.addColorStop(0, 'rgba(255,255,255,.22)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(128, 0, 64, 64); }
    r = x.createRadialGradient(224, 32, 14, 224, 32, 31); r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(.8, 'rgba(255,255,255,.9)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(192, 0, 64, 64);
    r = x.createLinearGradient(0, 68, 0, 124); r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(.25, 'rgba(255,255,255,.75)'); r.addColorStop(.5, 'rgba(255,255,255,.5)'); r.addColorStop(.75, 'rgba(255,255,255,.75)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(4, 68, 56, 56); x.fillStyle = '#fff'; x.fillRect(68, 68, 56, 56); return c;
  }
  boyut() { const w = innerWidth, h = innerHeight, d = Math.min(window.devicePixelRatio || 1, 2) * this.kalite; this.w = w; this.h = h; this.c.width = Math.round(w * d); this.c.height = Math.round(h * d); this.kam.s = kis(26, 62, Math.sqrt(w * h) / 13.4); this.s0 = this.kam.s; }
  // ---- harita dokusu
  haritaTam() { this.kesA.set(this.O.kes.map(v => v ? 255 : 0)); this.bulanik(0, GH); this.sat(0, GH); }
  bulanik(a, b) { const y = this.D.yog, B = this.blur; for (let j = Math.max(2, a); j < Math.min(GH - 2, b); j++) for (let i = 0; i < GW; i++) { let t = 0; for (let q = -2; q <= 2; q++) for (let p = -2; p <= 2; p++) { const x = i + p < 0 ? 0 : i + p >= GW ? GW - 1 : i + p; t += y[(j + q) * GW + x]; } B[j * GW + i] = t / 25; } }
  sat(a, b) { a = Math.max(0, a | 0); b = Math.min(GH, Math.ceil(b)); if (b <= a) return; const n = b - a, s = this.satir, y = this.D.yog, m = this.D.mal, KT = [0, 0, 128, 0, 255, 48]; for (let i = a * GW, k = 0; i < b * GW; i++) { s[k++] = y[i]; s[k++] = KT[m[i]]; s[k++] = this.blur[i]; s[k++] = this.kesA[i]; } const g = this.g; g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.td); g.texSubImage2D(g.TEXTURE_2D, 0, 0, a, GW, n, g.RGBA, g.UNSIGNED_BYTE, s.subarray(0, n * GW * 4)); }
  // ---- yığın çizim
  bas(s) { if (this.sy !== s) { this.bosalt(); this.sy = s; } }
  bosalt() { if (!this.n) return; const g = this.g; g.bindTexture(g.TEXTURE_2D, this.tex[this.sy]); g.bufferData(g.ARRAY_BUFFER, this.v.subarray(0, this.n * 9), g.DYNAMIC_DRAW); g.drawArrays(g.TRIANGLES, 0, this.n); this.n = 0; }
  dort(P, U, r, a, k) { if (this.n + 6 > 4096 * 6) this.bosalt(); const v = this.v; let i = this.n * 9; for (const q of DORT) { v[i++] = P[q * 2]; v[i++] = P[q * 2 + 1]; v[i++] = U[q * 2]; v[i++] = U[q * 2 + 1]; v[i++] = r[0]; v[i++] = r[1]; v[i++] = r[2]; v[i++] = a; v[i++] = k; } this.n += 6; }
  // ad yaprak adı; x,y dünya; o ölçek; a açı; ay: ayna(1/-1); dik: dikey ayna
  res(ad, x, y, { o = 1, a = 0, ay = 1, dik = 1, r = BIR, s = 1, k = 0, ox = 1, oy = 1 } = {}) {
    const f = KARE[ad]; if (!f) return; this.bas(f[0]); const [W, H] = this.boy[f[0]], m = o / f[7]; const x0 = -f[5] * m * ox, x1 = (f[3] - f[5]) * m * ox, y0 = -f[6] * m * oy, y1 = (f[4] - f[6]) * m * oy, c = Math.cos(a), n = Math.sin(a); const P = PT, U = UT; let i = 0; for (const [p, q] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) { const u = p * ay, v = q * dik; P[i++] = x + u * c - v * n; P[i++] = y + u * n + v * c; }
    const u0 = f[1] / W, u1 = (f[1] + f[3]) / W, v0 = f[2] / H, v1 = (f[2] + f[4]) / H; U[0] = u0; U[1] = v0; U[2] = u1; U[3] = v0; U[4] = u1; U[5] = v1; U[6] = u0; U[7] = v1; this.dort(P, U, r, s, k);
  }
  // nokta dizisi boyunca bükülen şerit. yatay: resmin uzun kenarı x
  serit(ad, N, en, { yatay = 1, r = BIR, s = 1, k = 0, ters = 0, dik = 1, v0 = 0, v1 = 1 } = {}) {
    const f = KARE[ad]; this.bas(f[0]); const [W, H] = this.boy[f[0]], n = N.length - 1; let lx, ly;
    for (let i = 0; i <= n; i++) { const a = N[Math.max(0, i - 1)], b = N[Math.min(n, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const w = (typeof en === 'function' ? en(i / n) : en) / 2 * dik; const A = [N[i][0] + dy * w, N[i][1] - dx * w, N[i][0] - dy * w, N[i][1] + dx * w];
      if (i) { let t0 = (i - 1) / n, t1 = i / n; if (ters) { t0 = 1 - t0; t1 = 1 - t1; } t0 = v0 + (v1 - v0) * t0; t1 = v0 + (v1 - v0) * t1; const U = UT; if (yatay) { const a0 = (f[1] + f[3] * t0) / W, a1 = (f[1] + f[3] * t1) / W, c0 = f[2] / H, c1 = (f[2] + f[4]) / H; U[0] = a0; U[1] = c0; U[2] = a1; U[3] = c0; U[4] = a1; U[5] = c1; U[6] = a0; U[7] = c1; } else { const a0 = (f[2] + f[4] * t0) / H, a1 = (f[2] + f[4] * t1) / H, c0 = f[1] / W, c1 = (f[1] + f[3]) / W; U[0] = c0; U[1] = a0; U[2] = c0; U[3] = a1; U[4] = c1; U[5] = a1; U[6] = c1; U[7] = a0; } const P = PT; P[0] = lx[0]; P[1] = lx[1]; P[2] = A[0]; P[3] = A[1]; P[4] = A[2]; P[5] = A[3]; P[6] = lx[2]; P[7] = lx[3]; this.dort(P, U, r, s, k); } lx = A; }
  }
  // efekt karesi: 0 nokta 1 kabarcık 2 duman 3 halka 4 kenarı parlak bant 5 düz
  ef(no, x, y, w, h, r, s, k = 2, a = 0) { this.bas(5); const u = (no % 4) * 64, v = no > 3 ? 64 : 0, e = no > 3 ? 8 : 0; const c = Math.cos(a) , n = Math.sin(a), P = PT, U = UT; let i = 0; for (const [p, q] of [[-w, -h], [w, -h], [w, h], [-w, h]]) { P[i++] = x + p * c - q * n; P[i++] = y + p * n + q * c; } const u0 = (u + e) / 256, u1 = (u + 64 - e) / 256, v0 = (v + (no > 3 ? 4 : 0)) / 128, v1 = (v + 64 - (no > 3 ? 4 : 0)) / 128; U[0] = u0; U[1] = v0; U[2] = u1; U[3] = v0; U[4] = u1; U[5] = v1; U[6] = u0; U[7] = v1; this.dort(P, U, r, s, k); }
  // ---- ışık
  ort(y) { const d = Math.max(0, y), z = bolgeNo(d), s = BOLGE[z].su, k = .5 + .75 * yumus(20, 120, d); return [Math.exp(-d * .034) + s[0] * k, Math.exp(-d * .0125) * .92 + s[1] * k, Math.exp(-d * .0095) * .85 + s[2] * k]; }
  acikMi(x, y) { if (y < 1 || x < 1) return 1; const xi = kis(0, GW - 1, x | 0), yi = kis(0, GH - 1, y | 0); return this.kesA[yi * GW + xi] / 255; }
  par(x, y, o) { if (this.pr.length < 420) this.pr.push({ x, y, vx: 0, vy: 0, t: 1, s: 1, b: .1, no: 0, r: BIR, ...o }); }
  kabarcik(x, y, n = 3, g = .1) { for (let i = 0; i < n; i++) this.par(x + (Math.random() - .5) * g * 3, y + (Math.random() - .5) * g * 2, { no: 1, b: .03 + Math.random() * g * .8, vy: -1.4 - Math.random() * 1.1, vx: (Math.random() - .5) * .5, t: 1.6 + Math.random() * 1.6, kab: 1, f: Math.random() * 6 }); }
  tozKaldir(x, y, n, renk, g = .5) { for (let i = 0; i < n; i++) this.par(x + (Math.random() - .5) * .5, y + (Math.random() - .5) * .4, { no: 2, b: .18 + Math.random() * g, vx: (Math.random() - .5) * 1.3, vy: (Math.random() - .5) * .9, t: .9 + Math.random() * 1.3, r: renk, s: .5, buyu: .5 }); }
  // ---- kare
  kare(O, dt, girdi) {
    this.O = O; const g = this.g, K = O.K, k = this.kam, D = this.D; this.t += dt; { const w = O.savas, hs = w ? kis(19, this.s0, Math.min(this.w / (Math.abs(w.x - K.x) + 5.6), this.h / (Math.abs(w.y - K.y) + 9))) : this.s0; k.s += (hs - k.s) * (1 - Math.exp(-dt * 2.2)); } const W = this.w / k.s / 2, H = this.h / k.s / 2; this.W2 = W; this.H2 = H;
    // kamera
    let hx = K.x + kis(-2.4, 2.4, K.vx * .28), hy = K.y + kis(-2.8, 2.8, K.vy * .32); if (K.mod === 'yuru') { hx = K.x + K.vx * .22; hy = this.altBosluk ? -H + 1 + this.altBosluk / k.s : Math.min(-1.2, -H + 3.4); } else hy += (this.altBosluk || 0) / k.s * .5;
    if (O.savas) { hx = (K.x + O.savas.x) / 2; hy = (K.y + O.savas.y) / 2; } if (this.bak) { hx = this.bak[0]; hy = this.bak[1]; }
    hx += (this.yanBosluk || 0) / k.s / 2; hx = kis(KASABA_SOL + W - 3, Math.max(GW - W, W), hx); if (W * 2 > GW) hx = GW / 2; const uz = Math.hypot(hx - k.x, hy - k.y); if (uz > 40) { k.x = hx; k.y = hy; } else { const h = 1 - Math.exp(-dt * 4.2); k.x += (hx - k.x) * h; k.y += (hy - k.y) * h; } if (!isFinite(k.x + k.y)) { k.x = K.x; k.y = K.y; }
    let sx = 0, sy = 0; if (this.sars > 0) { this.sars -= dt; const s = Math.min(.3, this.sars) * .5; sx = (Math.random() - .5) * s; sy = (Math.random() - .5) * s; } const cx = k.x + sx, cy = k.y + sy; this.cx = cx; this.cy = cy;
    // harita dokusunu güncelle
    const ya = Math.max(0, (cy - H - 3) | 0), yb = Math.min(GH, Math.ceil(cy + H + 3)); for (const i of O.isik) if (this.kesA[i] < 2) this.kesA[i] = 2; O.isik.length = 0; if (yb > ya) { let kirli = 0; const a = this.kesA, e = O.kes, dv = Math.max(1, dt * 420 | 0); for (let i = ya * GW; i < yb * GW; i++) if (e[i] && a[i] < 255) { a[i] = Math.min(255, a[i] + dv); kirli = 1; } if (D.yeni) { this.bulanik(ya, yb); D.yeni = 0; kirli = 1; } if (kirli) this.sat(ya, yb); }
    // ışıklar
    this.L = []; this.hazirla(O, dt); const so = O.enHiz ? O.fenerR() : 6; const ad = Math.max(0, K.y); const gc = yumus(4, 55, ad); const z1 = bolgeNo(Math.max(0, cy - 4)), z2 = Math.min(9, z1 + 1), sn = BOLGE[z2].y; const ta = TAS_R[z1], tb = TAS_R[z2]; const bl = z1 === 9 ? 0 : 0; const L = this.L.slice(0, 6); while (L.length < 6) L.push([0, -999, 1, 0, 0, 0]);
    const gz = K.mod === 'yuz' ? 1 : 0; const fy = [Math.cos(this.fa ?? K.yon), Math.sin(this.fa ?? K.yon)], fg = gz * (.12 + 1.05 * gc + .5 * yumus(200, 420, ad)) * (1 - .5 * O.kum); const FL = [K.x + fy[0] * .5, K.y + fy[1] * .5, so + 2.5, 0];
    g.viewport(0, 0, this.c.width, this.c.height); g.disable(g.BLEND);
    const ort = p => { g.useProgram(p.p); const u = p.u; g.uniform2f(u.uK, cx, cy); g.uniform2f(u.uB, W, H); g.uniform4fv(u.uF, FL); g.uniform2f(u.uFy, fy[0], fy[1]); g.uniform3f(u.uFr, fg, fg * .93, fg * .78); g.uniform4fv(u.uL, new Float32Array(L.flatMap(l => [l[0], l[1], l[2], 0]))); g.uniform3fv(u.uLr, new Float32Array(L.flatMap(l => [l[3], l[4], l[5]]))); if (u.uT) g.uniform1f(u.uT, this.t); if (u.uSa) { g.uniform3fv(u.uSa, BOLGE[z1].su); g.uniform3fv(u.uSb, BOLGE[z2].su); g.uniform1f(u.uSy, z1 === 9 ? 1e4 : sn); } return u; };
    // iki bölge aynı ekrandaysa sınırda iki şerit halinde çizilir
    const u = ort(this.pd); g.bindBuffer(g.ARRAY_BUFFER, this.vd); g.enableVertexAttribArray(0); for (let i = 1; i < 4; i++) g.disableVertexAttribArray(i); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.td); g.uniform1i(u.uD, 0); g.activeTexture(g.TEXTURE3); g.bindTexture(g.TEXTURE_2D, this.dt.gurultu); g.uniform1i(u.uN, 3); g.uniform1i(u.uA, 1); g.uniform1i(u.uC, 2); g.uniform2f(u.uDb, GW, GH); g.uniform2f(u.uK2, cx, cy); g.uniform1f(u.uPx, 1 / k.s / Math.min(2, window.devicePixelRatio || 1)); g.uniform1f(u.uSis, O.kum * .9); g.uniform2f(u.uIsl, .55, 0); g.uniform3fv(u.uTa, ta[0]); g.uniform3fv(u.uYa, ta[1]); g.uniform3fv(u.uTb, tb[0]); g.uniform3fv(u.uYb, tb[1]);
    g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.dt[ta[2]]); g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, this.dt[tb[2]]);
    const py = kis(0, 1, (sn - (cy - H)) / (2 * H)), Hp = this.c.height, cut = z1 === 9 ? Hp : Math.round(py * Hp); g.enable(g.SCISSOR_TEST);
    if (cut > 0) { g.scissor(0, Hp - cut, this.c.width, cut); g.uniform1f(u.uBl, 0); g.drawArrays(g.TRIANGLES, 0, 3); } if (cut < Hp) { g.scissor(0, 0, this.c.width, Hp - cut); g.uniform1f(u.uBl, 1); g.drawArrays(g.TRIANGLES, 0, 3); } g.disable(g.SCISSOR_TEST);
    // resimler
    const us = ort(this.ps); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.bindBuffer(g.ARRAY_BUFFER, this.vs); for (let i = 0; i < 4; i++) g.enableVertexAttribArray(i); g.vertexAttribPointer(0, 2, g.FLOAT, false, 36, 0); g.vertexAttribPointer(1, 2, g.FLOAT, false, 36, 8); g.vertexAttribPointer(2, 4, g.FLOAT, false, 36, 16); g.vertexAttribPointer(3, 1, g.FLOAT, false, 36, 32); g.activeTexture(g.TEXTURE0); g.uniform1i(us.uS, 0); this.sy = -1; this.n = 0;
    this.sahne(O, dt, girdi); this.bosalt();
  }
}
const DORT = [0, 1, 2, 0, 2, 3], BIR = [1, 1, 1], PT = new Float32Array(8), UT = new Float32Array(8);
