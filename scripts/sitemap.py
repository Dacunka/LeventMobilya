"""Kullanım: python3 scripts/sitemap.py https://site-adresi.com/"""
import argparse
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

parser = argparse.ArgumentParser(description="Yayın adresi için sitemap.xml oluşturur.")
parser.add_argument("url", help="Sitenin tam yayın adresi")
args = parser.parse_args()
address = urlsplit(args.url)
if address.scheme not in ("https", "http") or not address.hostname or address.query or address.fragment:
    parser.error("Geçerli bir site adresi girin.")

base = args.url.rstrip("/") + "/"
root = Path(__file__).resolve().parents[1]
urls = ET.Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
for page in sorted(root.glob("*.html")):
    url = ET.SubElement(urls, "url")
    ET.SubElement(url, "loc").text = base + ("" if page.name == "index.html" else page.name)
ET.indent(urls)
ET.ElementTree(urls).write(root / "sitemap.xml", encoding="utf-8", xml_declaration=True)
