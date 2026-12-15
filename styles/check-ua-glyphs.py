# Checks that a TrueType font's cmap maps the 8 Ukrainian-specific code points (Є є І і Ї ї Ґ ґ).
# Usage: python3 styles/check-ua-glyphs.py <font.ttf>...  (no dependencies; TTF/OTF only, not WOFF2)
# Negative control: Jost and DM Sans report MISSING for all 8.
import struct, sys
UA = [0x0404, 0x0454, 0x0406, 0x0456, 0x0407, 0x0457, 0x0490, 0x0491]
def cmap(path):
    b = open(path, 'rb').read()
    n = struct.unpack('>H', b[4:6])[0]
    tables = {b[12+16*i:16+16*i].decode('latin1'): struct.unpack('>II', b[20+16*i:28+16*i]) for i in range(n)}
    off = tables['cmap'][0]
    cps = set()
    for i in range(struct.unpack('>H', b[off+2:off+4])[0]):
        plat, enc, sub = struct.unpack('>HHI', b[off+4+8*i:off+12+8*i]); s = off + sub
        fmt = struct.unpack('>H', b[s:s+2])[0]
        if fmt == 4:
            segx2 = struct.unpack('>H', b[s+6:s+8])[0]; seg = segx2 // 2
            ends = struct.unpack(f'>{seg}H', b[s+14:s+14+segx2]); starts = struct.unpack(f'>{seg}H', b[s+16+segx2:s+16+2*segx2])
            deltas = struct.unpack(f'>{seg}h', b[s+16+2*segx2:s+16+3*segx2]); ro_off = s+16+3*segx2
            ros = struct.unpack(f'>{seg}H', b[ro_off:ro_off+segx2])
            for k in range(seg):
                for c in range(starts[k], ends[k] + 1):
                    if c == 0xFFFF: continue
                    if ros[k] == 0: g = (c + deltas[k]) & 0xFFFF
                    else:
                        a = ro_off + 2*k + ros[k] + 2*(c - starts[k]); g = struct.unpack('>H', b[a:a+2])[0]
                        if g: g = (g + deltas[k]) & 0xFFFF
                    if g: cps.add(c)
        elif fmt == 12:
            ng = struct.unpack('>I', b[s+12:s+16])[0]
            for k in range(ng):
                a, e, g = struct.unpack('>III', b[s+16+12*k:s+28+12*k])
                if a <= 0x0491 and e >= 0x0404: cps.update(range(max(a,0x400), min(e,0x4ff)+1))
    return cps
for p in sys.argv[1:]:
    c = cmap(p); miss = [f'U+{x:04X}' for x in UA if x not in c]
    print(f"{p.split('/')[-1]:22} {'OK all 8 (Є є І і Ї ї Ґ ґ)' if not miss else 'MISSING ' + ' '.join(miss)}")
