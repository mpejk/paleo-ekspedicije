"""Polite, sequential Wikimedia Commons client (honours Retry-After)."""
import json, time, urllib.parse, urllib.request, urllib.error, re, html, sys
UA="PaleoLearningSite/0.1 (educational static page builder)"
def get(url, tries=8):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent":UA}), timeout=25) as r: return r.read()
        except urllib.error.HTTPError as e:
            if e.code not in (429,503): raise
            time.sleep(max(2.0, float(e.headers.get("retry-after") or 0))*(1+i*0.7))
    raise RuntimeError("rate limited: "+url[:90])
def api(**p):
    p.update(format="json"); time.sleep(1.1)
    return json.loads(get("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(p)))
strip=lambda s: re.sub(r"\s+"," ",html.unescape(re.sub(r"<[^>]+>","",s or ""))).strip()
def search(q, n=12, width=1280):
    d=api(action="query",generator="search",gsrnamespace=6,gsrlimit=n,gsrsearch=q,prop="imageinfo",iiprop="url|size|mime|extmetadata",iiurlwidth=width,iiextmetadatafilter="LicenseShortName|Artist|ImageDescription")
    out=[]
    for p in sorted(d.get("query",{}).get("pages",{}).values(), key=lambda p:p.get("index",99)):
        ii=p["imageinfo"][0]; m=ii.get("extmetadata",{}); g=lambda k: strip(m.get(k,{}).get("value"))
        out.append(dict(title=p["title"],w=ii.get("width"),h=ii.get("height"),kb=ii["size"]//1024,mime=ii["mime"],lic=g("LicenseShortName"),by=g("Artist")[:80],desc=g("ImageDescription")[:140],url=ii["url"],thumb=ii.get("thumburl"),page=ii.get("descriptionurl")))
    return out
if __name__=="__main__":
    for q in sys.argv[1:]:
        print("##",q)
        try:
            for r in search(q): print(" ",r["title"][5:],"|",r["w"],"x",r["h"],r["kb"],"KB |",r["lic"],"|",r["by"][:40])
        except Exception as e: print("  ERR",e)
