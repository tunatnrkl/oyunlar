# Bu klasördeki parçaları tek dosyada (../index.html) birleştirir
import base64, pathlib
k = pathlib.Path(__file__).parent
f = ''
for ad, w, d in [('Lilita One', '400', 'lilita'), ('Nunito', '700 900', 'nunito')]:
    b = base64.b64encode((k / 'font' / f'{d}.woff2').read_bytes()).decode()
    f += f"@font-face{{font-family:'{ad}';font-weight:{w};src:url(data:font/woff2;base64,{b}) format('woff2')}}\n"
kod = '\n'.join((k / n).read_text(encoding='utf-8') for n in ['engine.js', 'art.js', 'sound.js', 'main.js'])
(k.parent / 'index.html').write_text((k / 'sayfa.html').read_text(encoding='utf-8').replace('/*FONT*/', f).replace('/*KOD*/', kod), encoding='utf-8')
