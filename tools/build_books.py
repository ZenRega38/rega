"""Builds the flipbook pages for the resume and portfolio from their PDFs.

    python tools/build_books.py --cv path/to/cv.pdf --portfolio path/to/portfolio.pdf

For each book it writes assets/books/<book>/page_N.webp and links.json (the PDF's
web links as boxes in percent of the page, so the viewer can make them clickable),
then prints the data-pages / data-ratio values for the footer links in index.html.
Needs PyMuPDF and Pillow (pip install pymupdf pillow).
"""
import argparse
import glob
import io
import json
import os

import fitz  # PyMuPDF
from PIL import Image, ImageChops, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Text-heavy resume: sharper and smaller as a 16-colour lossless WebP.
# Photo-heavy portfolio: lossy WebP.
BOOKS = {
    'cv': {'width': 1275, 'text': True, 'quality': 82},
    'portfolio': {'width': 1100, 'text': False, 'quality': 78},
}

# Links larger than this share of the page (e.g. a whole photo linking to its credit)
# would swallow the drag that turns the page, so they are left out.
MAX_LINK_AREA = 0.15


def render_page(page, width):
    zoom = width / page.rect.width
    pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
    return Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')


def save_page(img, path, cfg):
    if cfg['text']:
        quant = img.quantize(16, dither=Image.Dither.NONE).convert('RGB')
        err = sum(ImageStat.Stat(ImageChops.difference(img, quant)).mean) / 3
        if err < 1.5:  # page is text and flat colour, the palette loses nothing visible
            quant.save(path, 'WEBP', lossless=True, method=6)
            return
        img.save(path, 'WEBP', lossless=True, method=6)
    else:
        img.save(path, 'WEBP', quality=cfg['quality'], method=6)


def merge_boxes(boxes):
    """Joins the per-word/per-glyph boxes PDF tools emit for one link into one box per line."""
    merged = []
    for b in sorted(boxes, key=lambda r: (round(r.y0), r.x0)):
        for m in merged:
            same_line = abs(m.y0 - b.y0) < 2 and abs(m.y1 - b.y1) < 2
            if same_line and b.x0 <= m.x1 + max(4, m.height):  # word gaps are about one line height or less
                m |= b
                break
            if m.contains(b):
                break
        else:
            merged.append(fitz.Rect(b))
    return merged


def page_links(page):
    by_uri = {}
    for link in page.get_links():
        uri = link.get('uri')
        if link.get('kind') != fitz.LINK_URI or not uri:
            continue
        by_uri.setdefault(uri, []).append(fitz.Rect(link['from']) & page.rect)

    area = page.rect.width * page.rect.height
    out, skipped = [], 0
    for uri, boxes in by_uri.items():
        for r in merge_boxes(boxes):
            if r.is_empty:
                continue
            if r.width * r.height / area > MAX_LINK_AREA:
                skipped += 1
                continue
            pct = lambda v, total: round(v / total * 100, 3)
            out.append([pct(r.x0, page.rect.width), pct(r.y0, page.rect.height),
                        pct(r.width, page.rect.width), pct(r.height, page.rect.height), uri])
    return out, skipped


def build(book, pdf_path):
    cfg = BOOKS[book]
    out_dir = os.path.join(ROOT, 'assets', 'books', book)
    os.makedirs(out_dir, exist_ok=True)
    for old in glob.glob(os.path.join(out_dir, 'page_*.webp')):
        os.remove(old)

    doc = fitz.open(pdf_path)
    links, total_links, skipped = {}, 0, 0
    for i, page in enumerate(doc):
        save_page(render_page(page, cfg['width']), os.path.join(out_dir, f'page_{i + 1}.webp'), cfg)
        boxes, s = page_links(page)
        skipped += s
        if boxes:
            links[str(i + 1)] = boxes
            total_links += len(boxes)

    with open(os.path.join(out_dir, 'links.json'), 'w', encoding='utf-8') as f:
        json.dump(links, f, ensure_ascii=False, separators=(',', ':'))

    size_kb = sum(os.path.getsize(p) for p in glob.glob(os.path.join(out_dir, 'page_*.webp'))) // 1024
    first = doc[0].rect
    print(f'{book}: {doc.page_count} pages, {size_kb} KB of images, {total_links} links '
          f'({skipped} oversized skipped)')
    pdf_bytes = os.path.getsize(pdf_path)
    size = f'{pdf_bytes / 1048576:.0f} MB' if pdf_bytes >= 1048576 else f'{pdf_bytes // 1024} KB'
    print(f'  data-pages="{doc.page_count}" data-ratio="{first.width / first.height:.4f}" data-size="{size}"')


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--cv')
    ap.add_argument('--portfolio')
    args = ap.parse_args()
    for name in BOOKS:
        if getattr(args, name):
            build(name, getattr(args, name))
