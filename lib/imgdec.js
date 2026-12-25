/* 브라우저가 직접 못 여는 그림(HEIC/HEIF · TIFF)을 WebP/PNG 로 바꿔 주는 일꾼(Web Worker). 그런 그림이 있을 때만 불러옴.
   libheif-js 1.23.7 (LGPL-3.0) · utif2 4.1.0 (MIT) · pako 1.0.11 (MIT/Zlib) — 원본 그대로, 라이선스는 이 폴더에 */
onmessage = async e => { const { id, buf } = e.data; try { const u = new Uint8Array(buf), tag = String.fromCharCode(...u.subarray(0, 12)); let w, h, px;
    if (tag.slice(4, 8) === 'ftyp') { if (!self.libheif) importScripts('libheif-bundle.js'); if (!self.__heif) self.__heif = await libheif(); const im = new __heif.HeifDecoder().decode(u)[0]; if (!im) throw Error('heic'); w = im.get_width(); h = im.get_height();
      px = await new Promise((ok, no) => im.display({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }, r => r ? ok(r.data) : no(Error('heic')))); }
    else if (/^(II\*\0|MM\0\*)/.test(tag)) { if (!self.UTIF) importScripts('pako_inflate.min.js', 'UTIF.js'); const f = UTIF.decode(buf); let best = null; for (const d of f) { UTIF.decodeImage(buf, d); if (d.width && (!best || d.width * d.height > best.width * best.height)) best = d; } if (!best) throw Error('tiff'); w = best.width; h = best.height; px = new Uint8ClampedArray(UTIF.toRGBA8(best)); }
    else throw Error('unknown');
    const a = new OffscreenCanvas(w, h); a.getContext('2d').putImageData(new ImageData(px, w, h), 0, 0); const k = Math.min(1, 1600 / Math.max(w, h)), b = new OffscreenCanvas(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k))), x = b.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(a, 0, 0, b.width, b.height);
    postMessage({ id, blob: await b.convertToBlob({ type: 'image/png' }) }); } catch (er) { postMessage({ id, err: String(er && er.message || er) }); } };
