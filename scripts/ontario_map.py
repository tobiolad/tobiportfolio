"""Reproduce the portfolio map from three public downloads, without a runtime API.
Requires pyshp 3, shapely >=2.1 and pyproj 3. Run from the repo root:
python scripts/ontario_map.py ontbuilds-communities-20260914.csv ne_10m_admin_1_states_provinces.zip ne_10m_lakes.zip
Ontario source and checksum: github.com/tobiolad/ont-communities/blob/main/docs/AUDIT.md
Natural Earth: naturalearthdata.com, 1:10m states/provinces and lakes (public domain).
"""
import csv
import hashlib
import json
import sys
from pathlib import Path

import shapefile
from pyproj import Transformer
from shapely.geometry import shape, box, LineString
from shapely.ops import unary_union
from shapely import transform

_, source, provinces, lakes = sys.argv
if hashlib.md5(Path(source).read_bytes()).hexdigest() != '7ebcf40da7a93cd9b46c5e10893ea8c1':
    raise ValueError("Expected the November 2026 project snapshot")
project = Transformer.from_crs(4326,
    '+proj=lcc +lon_0=-85 +lat_0=49 +lat_1=45 +lat_2=55 +units=m +datum=WGS84', always_xy=True)

def xy(lon, lat):
    x, y = project.transform(lon, lat)
    return 316 + x/3650, 267 - y/3650

def path(geom):
    if geom.is_empty:
        return ''
    if hasattr(geom, 'geoms'):
        return ''.join(path(g) for g in geom.geoms)
    if geom.geom_type == 'Polygon':
        if geom.area < 1:
            return ''
        return path(geom.exterior) + ''.join(path(r) for r in geom.interiors if r.length>6)
    return 'M' + ' '.join(f'{x:.1f},{y:.1f}' for x,y in geom.coords) + ('Z' if geom.is_ring else '')

window = box(-160,-120,860,640)
def read(filename):
    for record in shapefile.Reader(filename).iterShapeRecords(bbox=(-115,29,-50,70)):
        area = shape(record.shape.__geo_interface__).intersection(box(-115,29,-50,70))
        if area.area < .018:
            continue
        local = transform(area,xy,interleaved=False).intersection(window)
        if local.area > 8:
            yield record.record['name'], local.simplify(.35)

regions = dict(read(provinces))
grid = [LineString([xy(lon,lat) for lon in range(-115,-49)]) for lat in range(30,70,3)]
grid += [LineString([xy(lon,lat) for lat in range(29,70)]) for lon in range(-115,-49,5)]
layers = dict(ontario=path(regions.pop('Ontario')), land=''.join(map(path,regions.values())),
              water=path(unary_union([a for _,a in read(lakes)])),
              grid=''.join(path(l.intersection(window)) for l in grid))
groups = {'Complete':[], 'Under construction':[], 'Planning':[]}
with open(source,encoding='utf-8-sig') as csv_file:
    for row in csv.DictReader(csv_file):
        if not row['Latitude'] or '|' in row['Latitude']:
            continue
        x,y=xy(float(row['Longitude']),float(row['Latitude']))
        groups[row['Status']].append(f'M{x:.1f},{y:.1f}h.01')
layers['series'] = [dict(status=k,count=len(v),points=''.join(v)) for k,v in groups.items()]
Path('src/data/ontario.json').write_text(json.dumps(layers,indent=2)+'\n')
