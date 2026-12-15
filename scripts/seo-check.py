#!/usr/bin/env python3
"""On-page SEO / GEO snapshot of the site, for baselines and re-checks.

Usage:
    python3 -I scripts/seo-check.py                       # live site
    python3 -I scripts/seo-check.py http://localhost:3000 # local build
    python3 -I scripts/seo-check.py URL --out docs/seo/snapshot-2027-01-15.json

Reads every URL from <base>/sitemap.xml (falling back to the core pages) and
records title, description, canonical, H1s, JSON-LD types, word count, UK and
India mentions, plus robots.txt / llms.txt status. Standard library only.
"""

import html
import json
import re
import sys
import urllib.request
from datetime import date

UA = {"User-Agent": "Mozilla/5.0 (compatible; bgfp-seo-check/1.0)"}
CORE = ["/", "/services", "/film-production", "/marketing-strategy",
        "/software-development", "/projects", "/about-us", "/careers",
        "/contact", "/blog"]


def fetch(url, timeout=45):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.status, resp.headers.get("content-type", ""), \
            resp.read().decode("utf8", "ignore")


def ld_types(block):
    try:
        data = json.loads(html.unescape(block))
    except ValueError:
        return ["INVALID"]
    items = data if isinstance(data, list) else [data]
    out = []
    for item in items:
        t = item.get("@type") if isinstance(item, dict) else None
        out += t if isinstance(t, list) else [t]
    return out


def page(url):
    try:
        code, _, body = fetch(url)
    except Exception as exc:  # noqa: BLE001 - report, keep going
        return {"url": url, "error": str(exc)}

    def first(pattern):
        m = re.search(pattern, body, re.S | re.I)
        return html.unescape(m.group(1)).strip() if m else ""

    title = first(r"<title>(.*?)</title>")
    desc = first(r'<meta name="description" content="([^"]*)"')
    text = re.sub(r"<script.*?</script>|<style.*?</style>", " ", body,
                  flags=re.S)
    text = html.unescape(re.sub(r"<[^>]+>", " ", text))
    types = []
    for block in re.findall(
            r'<script type="application/ld\+json"[^>]*>(.*?)</script>',
            body, re.S):
        types += ld_types(block)
    return {
        "url": url,
        "status": code,
        "title": title,
        "title_len": len(title),
        "description_len": len(desc),
        "canonical": first(r'<link rel="canonical" href="([^"]*)"'),
        "h1": [html.unescape(re.sub(r"<[^>]+>", "", h)).strip()
               for h in re.findall(r"<h1[^>]*>(.*?)</h1>", body, re.S)],
        "jsonld_types": sorted({t for t in types if t}),
        "words": len(text.split()),
        "mentions_uk": len(re.findall(r"\bUK\b|United Kingdom|London",
                                      text)),
        "mentions_india": len(re.findall(r"\bIndia\b", text)),
        "title_mentions_india": "India" in title,
    }


def main():
    args = sys.argv[1:]
    out = None
    if "--out" in args:
        i = args.index("--out")
        out = args[i + 1]
        args = args[:i] + args[i + 2:]
    base = (args[0] if args else
            "https://www.birthgiverfilmproductions.com").rstrip("/")

    site = {}
    for path in ("/robots.txt", "/llms.txt", "/sitemap.xml"):
        try:
            code, ctype, body = fetch(base + path)
            site[path] = {"status": code, "content_type": ctype,
                          "is_html": body.lstrip().lower()
                          .startswith("<!doctype html")}
        except Exception as exc:  # noqa: BLE001
            site[path] = {"error": str(exc)}

    try:
        _, _, xml = fetch(base + "/sitemap.xml")
        urls = re.findall(r"<loc>([^<]+)</loc>", xml)
        # A local run still has production URLs in its sitemap.
        urls = [re.sub(r"^https?://[^/]+", base, u) for u in urls]
    except Exception:  # noqa: BLE001
        urls = [base + p for p in CORE]

    pages = [page(u) for u in urls]
    ok = [p for p in pages if "error" not in p]
    summary = {
        "pages": len(pages),
        "errors": len(pages) - len(ok),
        "pages_with_jsonld": sum(1 for p in ok if p["jsonld_types"]),
        "pages_with_one_h1": sum(1 for p in ok if len(p["h1"]) == 1),
        "titles_over_60": sum(1 for p in ok if p["title_len"] > 60),
        "descriptions_over_160": sum(1 for p in ok
                                     if p["description_len"] > 160),
        "titles_mentioning_india": sum(1 for p in ok
                                       if p["title_mentions_india"]),
        "pages_mentioning_india": sum(1 for p in ok if p["mentions_india"]),
    }
    report = {"date": date.today().isoformat(), "base": base,
              "site_files": site, "summary": summary, "pages": pages}
    text = json.dumps(report, indent=1, ensure_ascii=False)
    if out:
        with open(out, "w") as fh:
            fh.write(text + "\n")
    print(json.dumps({"site_files": site, "summary": summary}, indent=1))


if __name__ == "__main__":
    main()
