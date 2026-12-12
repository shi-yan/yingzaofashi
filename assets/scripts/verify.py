"""Audit exported binary STL topology, dimensions and source pairing."""
from collections import Counter, defaultdict
from pathlib import Path
from struct import unpack_from, iter_unpack
import math

files = sorted(Path('models').glob('*.stl'))
assert {p.stem for p in files} == {p.stem for p in Path('models').glob('*.scad')}
volumes = {}
for path in files:
    data = path.read_bytes()
    count, = unpack_from('<I', data, 80)
    assert count and len(data) == 84 + count * 50
    edges = Counter()
    links = defaultdict(dict)
    volume = 0
    for row in iter_unpack('<12fH', data[84:]):
        a, b, c = row[3:6], row[6:9], row[9:12]
        for v,x,y in ((a,b,c),(b,c,a),(c,a,b)):
            links[v][x]=y
        edges.update([(a,b), (b,c), (c,a)])
        volume += sum(a[i]*(b[i-2]*c[i-1]-b[i-1]*c[i-2]) for i in range(3))/6
    assert all(edges[b,a] == n == 1 and a != b for (a,b), n in edges.items()), path
    assert math.isfinite(volume) and volume > 0, path
    for vertex, fan in links.items():
        start = key = next(iter(fan))
        while key in fan:
            key = fan.pop(key)
        assert key == start and not fan, (path,vertex)
    if path.stem.startswith('zhou-'):
        h = int(path.stem.split('-')[1])
        for axis, length in zip(zip(*links), (min(15,h/10),.03*h,h)):
            assert math.isclose(max(axis)-min(axis), length, abs_tol=1e-5), path
    volumes[path.stem] = volume
    if path.stem.startswith('cai-'):
        u = [.60,.55,.50,.48,.44,.40,.35,.30][int(path.stem[-1])-1]
        for dim, factor in zip(zip(*(a for a,b in edges)),(60,10,15)):
            assert math.isclose(max(dim)-min(dim),factor*u,abs_tol=1e-5), path
print(len(files), 'paired closed meshes passed')
parts = ['lu','nidao','hua'] + ['san','jiao','ling']*2
expected = sum(volumes[key] for key in parts)
print('Nine-piece union vs sum in cubic cun', volumes['dougong'], expected)
assert math.isclose(volumes['dougong'], expected,rel_tol=1e-6)

# Source coverage and bundle parity. Does not require an internet connection.
import json
import base64
from urllib.parse import urlparse

catalog_text = Path('assets/js/catalog.js').read_text()
catalog = json.loads(catalog_text.split('=',1)[1])
assert {item['id'] for item in catalog['items']} == set(volumes)
assert catalog_text in Path('Timber-Atlas.html').read_text()
source_index = Path('sources.md').read_text()
for item in catalog['items']:
    name = item['id']
    assert item['code'] == Path('models', name + '.scad').read_text()
    assert base64.b64decode(item['data']) == Path('models', name + '.stl').read_bytes()
    sources = item['sources']
    assert len(sources)>=2 and sources[0]['url'] != sources[1]['url']
    assert all('#:~:text=' in s['url'] for s in sources[:2])
    for source in sources:
        url=source['url']
        assert urlparse(url).scheme == 'https' and url in item['code'] and url in source_index
    if name=='caisson':
        assert item['dims']==[84,84,53]
    if name=='lattice-double':
        assert item['dims']==[27.5,2.5,100]
    if name in ('infill-single','infill-double'):
        assert item['dims']==[50,1.2,13.2 if name.endswith('single') else 21.6]
print('Verified model sources, file parity and selected cross-referenced dimensions.')
