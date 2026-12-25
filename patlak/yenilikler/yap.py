# Güncelleme notu üretir; kural: madde en çok 10 kelime (başlık dahil), başlıklar hiçbir notta tekrar etmez
import json,pathlib,sys
k=pathlib.Path(__file__).parent; eski=set()
for f in sorted(k.glob('*.json')):
    d=json.loads(f.read_text())
    for b,m in d['maddeler']:
        n=len((b+' '+m).split()); assert n<=10,(n,b,m)
        assert b.lower() not in eski,b; eski.add(b.lower())
    li=''.join(f'<li><h2>{b}</h2><p>{m}</p></li>' for b,m in d['maddeler'])
    f.with_suffix('.html').write_text(f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><title>{d['baslik']}</title>
<meta name="claude:search" content="{d['arama']}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Titan+One&display=swap">
<style>:root{{color-scheme:light}}*{{box-sizing:border-box;min-width:0}}body{{margin:0;background:#12827f;color:#fff3d6;font:600 18px/1.35 'Baloo 2','Trebuchet MS',sans-serif}}
header{{background:repeating-linear-gradient(90deg,#e23a2e 0 48px,#d02f25 48px 96px);padding:40px 16px 34px;text-align:center;border-bottom:10px solid #ffc629}}
h1{{font:400 clamp(34px,7vw,52px)/1.05 'Titan One','Arial Black',sans-serif;margin:0 0 8px}}header p{{margin:0}}
ul{{list-style:none;margin:0 auto;padding:28px 16px 40px;max-width:1040px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px}}
li{{background:#fff3d6;color:#17302f;border-radius:16px;padding:16px 18px;box-shadow:0 6px 0 #0b5554}}h2{{font:400 23px/1.1 'Titan One','Arial Black',sans-serif;color:#b3261c;margin:0 0 6px}}li p{{margin:0}}
a{{color:#ffe08a}}footer{{text-align:center;padding:0 16px 40px}}</style></head><body>
<header><h1>{d['baslik']}</h1><p>{d['tarih']}</p></header><main><ul>{li}</ul></main><footer><a href="{d['oyun']}">Oyunu aç</a></footer></body></html>''')
    print(f.stem,len(d['maddeler']),'madde tamam')
