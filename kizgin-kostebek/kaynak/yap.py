# Bu klasördeki parçaları tek dosyada (../index.html) birleştirir
import base64,pathlib
s=pathlib.Path(__file__).parent
L="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212"
X="U+0100-0130,U+0132-0151,U+0154-02BA,U+1E00-1E9F,U+20A0-20AB"
f=''
for ad,w,d in [('Paytone One',400,'pay'),('Nunito',800,'nun')]:
    for u,r in [('l',L),('x',X)]:
        b=base64.b64encode((s/'font'/f'{d}-{u}.woff2').read_bytes()).decode()
        f+=f"@font-face{{font-family:'{ad}';font-weight:{w};src:url(data:font/woff2;base64,{b}) format('woff2');unicode-range:{r}}}\n"
kod='\n'.join((s/n).read_text() for n in ['kural.js','ses.js','cizim.js','doku.js','yerler.js','canlilar.js','makine.js','urunler.js','kasaba.js','kurulus.js','koy.js','muze.js','giris.js','ekran.js','tasi.js','arayuz.js'])
sayfa=(s/'sayfa.html').read_text().replace('/*FONT*/',f).replace('/*KOD*/',kod)
# telefona kurma kodu yalnız github.io adresinde devreye girer
assert sayfa.count('</title>')==1
sayfa=sayfa.replace('</title>','</title>\n'+(s/'kur'/'bas.html').read_text().strip(),1)
# GitHub Pages deponun kökünden de docs klasöründen de yayın yapacak biçimde ayarlanabilir: ikisine de aynı dosyalar yazılır
for d in [s.parent,s.parent.parent/'docs'/'kizgin-kostebek']:
    d.mkdir(parents=True,exist_ok=True)
    (d/'index.html').write_text(sayfa)
    for n in ['sw.js','manifest.webmanifest','ikon-180.png','ikon-192.png','ikon-512.png']:
        (d/n).write_bytes((s/'kur'/n).read_bytes())
