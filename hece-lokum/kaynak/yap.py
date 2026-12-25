# Bu klasördeki parçaları tek dosyada (../index.html) birleştirir
import base64,pathlib
k=pathlib.Path(__file__).parent
L="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212"
X="U+0100-0130,U+0132-0151,U+0154-02BA,U+1E00-1E9F,U+20A0-20AB"
f=''
for ad,w,d in [('Paytone One','400','paytone'),('Figtree','500 800','figtree')]:
    for u,r in [('l',L),('x',X)]:
        b=base64.b64encode((k/'font'/f'{d}-{u}.woff2').read_bytes()).decode()
        f+=f"@font-face{{font-family:'{ad}';font-weight:{w};src:url(data:font/woff2;base64,{b}) format('woff2');unicode-range:{r}}}\n"
oku=lambda n:(k/n).read_text(encoding='utf8')
kod='\n'.join(oku(n) for n in ['kelimeler.js','oyun.js'])
(k.parent/'index.html').write_text(oku('sayfa.html').replace('/*FONT*/',f).replace('/*KOD*/',kod),encoding='utf8')
