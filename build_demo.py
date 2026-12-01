"""Tạo bản HTML chạy thử từ source; sửa source rồi chạy lại script để cập nhật demo."""
from pathlib import Path
import re
ROOT = Path(__file__).resolve().parent

def build():
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    html = re.sub(r'<link\b[^>]*href="css/style.css"[^>]*>', lambda _: '<style>\n' + (ROOT/'css/style.css').read_text(encoding='utf-8') + '\n</style>', html)
    html = re.sub(r'<script\b[^>]*src="([^"]+)"[^>]*>\s*</script>', lambda m: '<script>\n' + (ROOT/m.group(1)).read_text(encoding='utf-8') + '\n</script>', html)
    return html

if __name__ == '__main__':
    (ROOT / 'EcoSort_AI_Demo.html').write_text(build(),encoding='utf-8')
