// Deprem sınaması (araclar/deprem.js KAYIT_KLASÖRÜ): çöküntüden sonra açık depolardan ve en derin noktadan yüzeye yol kalıyor mu
const K=require('../kaynak/kural.js'),{EN,BOY}=K,fs=require('fs');let kotu=0,say=0,dolan=0;
const D=process.argv[2];for(const f of fs.readdirSync(D)){const{s}=JSON.parse(fs.readFileSync(D+'/'+f));if(s.derin<150)continue;K.tamamla(s);
 const ulas=()=>{const g=new Uint8Array(EN*BOY),L=[];for(let x=1;x<EN-1;x++){g[x]=1;L.push(x)}for(const i of L)for(const j of[i+EN,i-1,i+1,i-EN])if(j>=EN&&j<EN*BOY&&!g[j]&&s.H[j]=='.'&&j%EN&&j%EN<EN-1){g[j]=1;L.push(j)}return g};
 const a=ulas();s.sure=1e6;const o=new K.Oyun(s);o.r=()=>.1;const once=s.H.filter((c,i)=>c=='.'&&s.G[i]).length;if(!o.dukkandanCik())continue;say++;const b=ulas(),son=s.H.filter((c,i)=>c=='.'&&s.G[i]).length;dolan+=1-son/once;
 K.DEPO.forEach((d,n)=>{const i=d.y*EN+K.DEPO_X;if(s.dpo[n].ac&&a[i]&&!b[i]){kotu++;console.log(f,'depo yolu kapandı',n)}})}
console.log({say,kotu,dolanOran:(dolan/say).toFixed(2)})
