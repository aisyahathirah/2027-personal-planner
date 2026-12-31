from pathlib import Path
r=Path(__file__).parent; s=r/'src'
js=''.join((s/n).read_text() for n in ['config.js','core.js','views.js','events.js','sample-data.js','storage.js'])
html=(s/'index.template.html').read_text().replace('/*CSS*/',(s/'styles.css').read_text()).replace('/*JS*/',js)
(r/'index.html').write_text(html)
