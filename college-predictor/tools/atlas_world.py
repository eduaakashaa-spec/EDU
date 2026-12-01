"""World-map opening shared by the three admissions atlases (Europe, Asia, Australia and New Zealand).

Each atlas map starts on the whole world with the three regions outlined, then zooms to its own region. Region buttons zoom to the other two,
show their universities by name and link to their atlases.

  patch(template, region)   adds the opening to an atlas page template (the Europe template or one derived from it)
  world(here, own, appdata) the data the page needs (D.world): the three regions and the other atlases' universities, read from the built
                            pages in app/data. After changing the universities of one atlas, rebuild the other two so their counts and dots match.
"""
import json
import os
import re

# key, name, button icon, atlas title, folder in app/data, portal address, padding around the universities (west, south, east, north) in degrees
REGIONS = [
    ('eu', 'Europe', '\U0001F1EA\U0001F1FA', 'Europe Admissions Atlas', 'europe', '/europe-admissions-atlas', (6, 5, 7, 5)),
    ('as', 'Asia', '\U0001F30F', 'Asia Admissions Atlas', 'asia', '/asia-admissions-atlas', (6, 5, 7, 6)),
    ('anz', 'Australia & New Zealand', '\U0001F998', 'Australia and New Zealand Admissions Atlas', 'anz', '/australia-new-zealand-admissions-atlas', (6, 4, 5, 9)),
]


def _built(appdata, folder):
    page = open(os.path.join(appdata, folder, 'atlas.html'), encoding='utf-8').read()
    return json.loads(re.search(r'var D=(\{.*?\});\n', page, re.S).group(1).replace('<\\/', '</'))


def _places(countries):
    names = [c['name'] for c in countries]
    return '%d countries' % len(names) if len(names) > 7 else (', '.join(names[:-1]) + ' and ' + names[-1] if len(names) > 1 else names[0])


def world(here, own, appdata, links=True):
    """D.world for the atlas whose region key is `here`; `own` is that atlas's own data (dict with unis and countries)."""
    zones, pins = [], []
    for key, name, icon, atlas, folder, url, pad in REGIONS:
        d = own if key == here else _built(appdata, folder)
        us = d['unis']
        lons, lats = [u['lon'] for u in us], [u['lat'] for u in us]
        zones.append(dict(key=key, name=name, icon=icon, atlas=atlas, n=len(us), places=_places(d['countries']), url=url if links and key != here else None, here=key == here,
                          box=[round(min(lons) - pad[0], 1), round(min(lats) - pad[1], 1), round(max(lons) + pad[2], 1), round(max(lats) + pad[3], 1)]))
        if key != here:
            pins += [dict(n=u['name'], s=u['short'], lat=u['lat'], lon=u['lon'], z=key) for u in us]
    return dict(zones=zones, pins=pins)


def patch(s, region):
    """Add the world-map opening to an atlas template; `region` is how the note names this atlas's region (for example 'Europe')."""
    s = s.replace('\r\n', '\n')

    def rep(a, b, n=1):
        nonlocal s
        assert s.count(a) == n, (a[:70], s.count(a))
        s = s.replace(a, b)

    def sub(pattern, b):
        nonlocal s
        s, n = re.subn(pattern, lambda m: b, s, flags=re.S)
        assert n == 1, (pattern[:60], n)

    # ---- world-map opening ----
    rep('.pin{cursor:pointer}',
        '#map rect.zone{fill:var(--orb);fill-opacity:.1;stroke:var(--orb);stroke-width:1.6;stroke-dasharray:6 4;opacity:0;pointer-events:none;transition:opacity .3s}\n'
        '#map.world rect.zone{opacity:1;pointer-events:all;cursor:pointer}#map.world rect.zone:hover{fill-opacity:.22}\n'
        '.zl{font:700 12px "Num",system-ui,sans-serif;fill:var(--head);paint-order:stroke;stroke:var(--card);stroke-width:3px;pointer-events:none}\n'
        '.wd{fill:var(--navy);stroke:var(--card);stroke-width:1;cursor:pointer}.wd.me{fill:var(--orb)}\n'
        '#zinfo{min-height:2.6em;margin:-4px 0 8px}\n'
        '.pin{cursor:pointer}')
    sub(r'        <svg id="map" viewBox="0 0 700 620" role="img" aria-label="[^"]*"></svg>',
        '        <div class="filters" id="zones" role="group" aria-label="Zoom the map to a region"></div>\n'
        '        <div class="note" id="zinfo" aria-live="polite"></div>\n'
        '        <svg id="map" viewBox="0 0 700 430" role="img" aria-label="World map that zooms to Europe, Asia, and Australia and New Zealand, with the featured universities"></svg>')
    sub(r'Tap a flag to open the university\. Tap a shaded country[^<]*',
        'The map opens on the world and zooms to %s. Tap a flag to open the university, or a shaded country to filter. '
        'Use the region buttons to see the world and the other two regions. Drag or pinch to move.' % region)
    rep("gp=svg.append('g'),proj,zoomT=d3.zoomIdentity,pins=[],mapOK=false;",
        "gd=svg.append('g'),gl=svg.append('g'),gp=svg.append('g'),proj,zoomT=d3.zoomIdentity,pins=[],mapOK=false,MH=430,wm=true,goZone=function(){};")
    rep("  var W=700,H=620,", "  var W=700,H=MH,")
    sub(r"  proj=d3\.geo\w+\(\)[^\n]*\n  proj\.fitExtent\([^\n]*\n",
        "  /* one projection for the whole world (cut in the Pacific, so New Zealand is not on the edge); regions are reached by zooming */\n"
        "  proj=d3.geoMercator().rotate([-10,0]);\n  proj.fitExtent([[4,4],[W-4,H-4]],{type:'MultiPoint',coordinates:[[-169,-56],[189,73]]});\n")
    sub(r"  var z=d3\.zoom\(\)\.scaleExtent\(\[1,9\]\).*?\n  \};\n\}\n", r"""  var Z=D.world.zones.map(function(o){var a=proj([o.box[0],o.box[3]]),b=proj([o.box[2],o.box[1]]);o.px=[a[0],a[1],b[0],b[1]];return o});
  var home=Z.filter(function(o){return o.here})[0],cur='world',total=d3.sum(Z,function(o){return o.n});
  var fitT=function(px,cap){var k=Math.min(W/(px[2]-px[0]),H/(px[3]-px[1]),cap||14);return d3.zoomIdentity.translate(W/2-k*(px[0]+px[2])/2,H/2-k*(px[1]+px[3])/2).scale(k)};
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var move=function(t,ms){if(still||!ms)svg.call(z.transform,t);else svg.transition().duration(ms).call(z.transform,t)};
  root.append('g').selectAll('rect').data(Z).enter().append('rect').attr('class','zone').attr('vector-effect','non-scaling-stroke').attr('rx',4)
    .attr('x',function(o){return o.px[0]}).attr('y',function(o){return o.px[1]}).attr('width',function(o){return o.px[2]-o.px[0]}).attr('height',function(o){return o.px[3]-o.px[1]})
    .on('click',function(e,o){goZone(o.key)}).append('title').text(function(o){return o.name+': '+o.n+' universities'});
  gl.selectAll('text').data(Z).enter().append('text').attr('class','zl').text(function(o){return o.name+' · '+o.n});
  var dots=D.world.pins.concat(D.unis.map(function(u){return{n:u.name,lat:u.lat,lon:u.lon,z:home.key,me:1}}));
  dots.forEach(function(d){d.p=proj([d.lon,d.lat])});
  gd.selectAll('circle').data(dots).enter().append('circle').attr('class',function(d){return 'wd'+(d.me?' me':'')}).attr('r',3)
    .on('click',function(e,d){goZone(d.z)}).append('title').text(function(d){return d.n});
  var overlay=function(){
    gd.selectAll('circle').attr('cx',function(d){return zoomT.apply(d.p)[0]}).attr('cy',function(d){return zoomT.apply(d.p)[1]}).style('display',wm?null:'none');
    gl.selectAll('text').style('display',wm?null:'none').attr('x',function(o){return Math.max(4,Math.min(W-4-(o.name.length+5)*6.9,zoomT.apply([o.px[0],o.px[1]])[0]))}).attr('y',function(o){return zoomT.apply([o.px[0],o.px[1]])[1]-5});
  };
  var z=d3.zoom().scaleExtent([1,40]).translateExtent([[0,0],[W,H]]).on('zoom',function(e){zoomT=e.transform;wm=zoomT.k<2.2;svg.classed('world',wm);root.attr('transform',zoomT);gc.selectAll('path').attr('vector-effect','non-scaling-stroke');overlay();drawPins()});
  svg.call(z).on('dblclick.zoom',null);
  $('#zones').innerHTML='<button data-z="world" aria-pressed="true">🌍 World</button>'+Z.map(function(o){return '<button data-z="'+o.key+'" aria-pressed="false">'+o.icon+' '+esc(o.name)+' <span class="num">'+o.n+'</span></button>'}).join('');
  var info=function(){
    var o=Z.filter(function(a){return a.key===cur})[0];
    document.querySelectorAll('#zones button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.z===cur)});
    $('#zinfo').innerHTML=!o?'<b class="num">'+total+' universities</b> across three regions in the EduAakashaA atlases. Tap a region to zoom in.'
      :o.here?'<b class="num">'+o.n+' universities</b> in '+esc(o.places)+'. Tap a flag on the map to open a university.'
      :'<b>'+esc(o.name)+':</b> <span class="num">'+o.n+'</span> universities in '+esc(o.places)+'. '+(o.url?'<a href="'+esc(o.url)+'" target="_blank" rel="noopener">Open the '+esc(o.atlas)+' ↗</a>':'Open the '+esc(o.atlas)+' from Member Home in the portal.');
  };
  goZone=function(key,ms){
    cur=key;started=true;var o=Z.filter(function(a){return a.key===key})[0];
    move(o?fitT(o.px):d3.zoomIdentity,ms==null?1100:ms);info();
  };
  var started=false;
  $('#zones').addEventListener('click',function(e){var b=e.target.closest('button[data-z]');if(b)goZone(b.dataset.z)});
  $('#zin').onclick=function(){svg.call(z.scaleBy,1.6)};$('#zout').onclick=function(){svg.call(z.scaleBy,1/1.6)};$('#zreset').onclick=function(){goZone(home.key)};
  window.__zoomTo=function(iso){
    var s=D.unis.filter(function(u){return u.iso===iso}).map(function(u){return proj([u.lon,u.lat])});
    if(!s.length){goZone(home.key,600);return}
    var ex=d3.extent(s,function(p){return p[0]}),ey=d3.extent(s,function(p){return p[1]});
    cur=home.key;started=true;move(fitT([ex[0]-9,ey[0]-9,ex[1]+9,ey[1]+9],fitT(home.px).k*2.2),600);info();
  };
  /* opening: show the world first, then travel to this atlas's region */
  svg.classed('world',true);overlay();info();
  if(still){goZone(home.key,0)}else{setTimeout(function(){if(!started)goZone(home.key,1900)},1500)}
}
""")
    rep("var list=pins.filter(function(p){if(!show[p.u.key])return false;", "var list=wm?[]:pins.filter(function(p){if(!show[p.u.key])return false;")
    rep("a[0]<720&&a[1]>-20&&a[1]<640})", "a[0]<720&&a[1]>-20&&a[1]<MH+20})")
    rep("a.y=Math.max(12,Math.min(608,a.y));", "a.y=Math.max(12,Math.min(MH-12,a.y));")
    # the other two atlases' universities get name labels when the map is zoomed to their region (no flag, no profile: the label is a pointer only)
    rep("pins.push({u:u,ax:p[0],ay:p[1],w:u.short.length*6.4+30})});",
        "pins.push({u:u,ax:p[0],ay:p[1],w:u.short.length*6.4+30})});\n"
        "  D.world.pins.forEach(function(d){var p=proj([d.lon,d.lat]);pins.push({u:{key:'w-'+d.z+'-'+d.s,short:d.s,name:d.n,iso:'',far:d.z},ax:p[0],ay:p[1],w:d.s.length*6.4+14})});")
    rep("pins.filter(function(p){if(!show[p.u.key])return false;", "pins.filter(function(p){if(!p.u.far&&!show[p.u.key])return false;")
    rep("openUni(p.u.key)", "(p.u.far?0:openUni(p.u.key))", 2)
    rep(".html(function(p){return flagInner(p.u.iso)})", ".html(function(p){return p.u.far?'':flagInner(p.u.iso)})")
    rep(".attr('x',function(p){return -p.w/2+24})", ".attr('x',function(p){return -p.w/2+(p.u.far?7:24)})")
    rep("en.append('title').text(function(p){return p.u.name+", "en.append('title').text(function(p){return p.u.far?p.u.name:p.u.name+")
    return s
