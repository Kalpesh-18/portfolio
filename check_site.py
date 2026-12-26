from pathlib import Path
from html.parser import HTMLParser
import json, re, subprocess
root = Path(__file__).resolve().parent
class References(HTMLParser):
    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in ('src','href') and value and not value.startswith(('#','data:','https:','mailto:','tel:')):
                assert (root/value).is_file(), value
html = (root/'index.html').read_text()
References().feed(html)
json.loads(re.search(r'application/ld\+json">(.*?)</script>',html,re.S)[1])
for path in re.findall(r"url\('([^']+)'\)", (root/'gallery.css').read_text()):
    assert (root/path).is_file(), path
files = re.findall(r'<script defer src="([^"]+)"',html)
code = '\n'.join((root/file).read_text() for file in files)
subprocess.run(['node','--check'], input=code, text=True, check=True)
assert list(root.rglob('*.pdf')) == [root/'Resume.pdf']
assert (root/'Resume.pdf').read_bytes().startswith(b'%PDF-')
assert 'download="Resume.pdf"' in code and "pdfUrl='Resume.pdf'" in code
assert 'tel:' not in html+code
print('Verified public assets, metadata, JavaScript and résumé download.')
