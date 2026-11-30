"""Build the hero layers for laptop-dive from one AI-generated photo (pure PIL, no numpy).

  media/hero-src.webp  1448x1086 photo: you at a desk with a laptop on a green wall.

Outputs:
  media/plate.jpg    the empty scene: wall + desk + plant + mug + notebook, no person, no chair,
                     no laptop, extended by EXT_L/EXT_R/EXT_T so it covers wide and tall screens.
  media/person.webp  the original photo with the green wall keyed to transparent, so the
                     wordmark can sit behind your head and the whole layer can fade out.

Coordinates in the page's .frame are photo pixels; plate.jpg is placed at (-EXT_L, -EXT_T).
Run:  python scripts/build-plates.py   (from the laptop-dive folder)
"""
import random
from PIL import Image

SRC = 'media/hero-src.webp'
EXT_L, EXT_R, EXT_T = 520, 520, 460
EXT_B = 360            # desk continues below the photo (phones frame the laptop higher)
DESK_Y = 937           # wall/desk boundary row
FEATHER = 90           # px faded at the photo's left/right edges

src = Image.open(SRC).convert('RGB')
W, H = src.size
sp = src.load()
random.seed(7)


def avg(box):
    return src.crop(box).resize((1, 1), Image.BOX).getpixel((0, 0))


# ---- wall model: row colour (right strip) x column vignette (clean top rows) ----
row_r = [avg((1300, y, 1440, y + 1)) for y in range(H)]
top_ref = avg((1300, 0, 1440, 120))
# blur the profile so JPEG blocks in the source do not turn into vertical stripes
col_prof = list(src.crop((0, 0, W, 120)).resize((W // 24, 1), Image.BOX).resize((W, 1), Image.BILINEAR).get_flattened_data())


def col_at(x):
    if 0 <= x < W:
        return col_prof[x]
    edge = col_prof[0] if x < 0 else col_prof[W - 1]
    d = -x if x < 0 else x - W + 1
    f = 1 - 0.22 * min(1.0, d / 520)
    return tuple(c * f for c in edge)


def wall(x, y):
    yy = min(max(y, 0), DESK_Y - 1)
    r = row_r[yy]
    c = col_at(x)
    up = 1.0
    if y < 0:                      # darken gently toward the top of the extension
        up = 1 - 0.28 * min(1.0, -y / EXT_T)
    return tuple(c[i] * (r[i] / max(top_ref[i], 1)) * up for i in range(3))


# ---- desk model: right-strip row colour + horizontal light falloff from clean rows ----
desk_prof = list(src.crop((0, 1040, W, 1080)).resize((W // 12, 1), Image.BOX).resize((W, 1), Image.BILINEAR).get_flattened_data())
ref_x = 1370


def desk(x, y):
    xx = min(max(x, 0), W - 1)       # the extension continues the edge column
    r = row_r[min(y, H - 1)]
    return tuple(r[i] + desk_prof[xx][i] - desk_prof[ref_x][i] for i in range(3))


def model(x, y):
    return desk(x, y) if y >= DESK_Y else wall(x, y)


# ---- green-wall key: 1 = keep (person/plant), 0 = wall ----
def key(p):
    r, g, b = p
    m = (g - r) / (g + 1)
    a = (0.78 - m) / 0.42
    if g < 22 and r < 22:          # near-black (hair, shirt shadows) is never wall
        a = max(a, 1.0)
    return 0.0 if a < 0 else 1.0 if a > 1 else a


def in_removal_box(x, y):
    """Where the person, chair and laptop are, the plate gets the pure model."""
    if y < DESK_Y:
        x0 = 306 if y >= 820 else 296 if y >= 500 else 318   # chair from y~520; keep leaf tips and the mug
        return x0 <= x <= 1252
    if y < 955:
        return 306 <= x <= 1252           # sleeve strip above the notebook
    return 470 <= x <= 1252               # desk right of the notebook (laptop + shadow)


def mix(a, b, t):
    return tuple(a[i] * (1 - t) + b[i] * t for i in range(3))


def clamp8(c):
    return tuple(max(0, min(255, int(round(v + random.uniform(-1.2, 1.2))))) for v in c)


PW, PH = W + EXT_L + EXT_R, H + EXT_T + EXT_B
plate = Image.new('RGB', (PW, PH))
pp = plate.load()
person = Image.new('RGBA', (W, H))
pe = person.load()

for Y in range(PH):
    y = Y - EXT_T
    for X in range(PW):
        x = X - EXT_L
        if 0 <= x < W and 0 <= y < H:
            o = sp[x, y]
            if in_removal_box(x, y):
                c = model(x, y)
                # soften the right edge of the box into the original pixels
                if x > 1236:
                    c = mix(c, o, (x - 1236) / 16)
            elif y < DESK_Y:
                c = mix(model(x, y), o, key(o))
            else:
                c = o
            # feather the photo's side edges into the extension
            if x < FEATHER:
                c = mix(model(x, y), c, x / FEATHER)
            elif x > W - 1 - FEATHER:
                c = mix(model(x, y), c, (W - 1 - x) / FEATHER)
            pp[X, Y] = clamp8(c)

            a = key(o) if y < DESK_Y else 1.0
            if x < FEATHER:
                a *= x / FEATHER
            elif x > W - 1 - FEATHER:
                a *= (W - 1 - x) / FEATHER
            pe[x, y] = o + (int(a * 255),)
        elif y >= H:                      # desk front, darkening slightly toward the bottom
            f = 1 - 0.18 * min(1.0, (y - H) / EXT_B)
            pp[X, Y] = clamp8(tuple(v * f for v in model(x, H - 1 - 6)))
        else:
            pp[X, Y] = clamp8(model(x, y))

# fade the plate's outer edges into the page background (#042518) here rather than with a
# CSS mask: a mask on this large image is expensive to repaint while the camera zooms
STAGE = (4, 37, 24)
FADE_T, FADE_S = 160, 140
for Y in range(PH):
    for X in range(PW):
        t = min(1.0, Y / FADE_T, X / FADE_S, (PW - 1 - X) / FADE_S)
        if t < 1:
            c = pp[X, Y]
            pp[X, Y] = tuple(int(STAGE[i] + (c[i] - STAGE[i]) * t) for i in range(3))

plate.save('media/plate.jpg', quality=86, optimize=True, progressive=True)


# ---- tidy the top of the hair in the cutout ----
# The green key keeps every flyaway strand. Open the alpha (erode then dilate) to drop strands
# thinner than ~9px, smooth the outline, and strip the green wall tint from the new edge.
# Only applies above the forehead; the effect fades out between HAIR_FULL and HAIR_END.
from PIL import ImageChops, ImageFilter

HAIR_BOX = (500, 80, 940, 350)      # head region in photo pixels (with padding)
HAIR_FULL, HAIR_END = 285, 345      # full cleanup above y=285, none below y=345


def tidy_hair(img):
    box = HAIR_BOX
    region = img.crop(box)
    a = region.getchannel('A')
    opened = a.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MaxFilter(9))
    smooth = opened.filter(ImageFilter.GaussianBlur(2.2)).point(lambda v: max(0, min(255, (v - 70) * 255 // 120)))
    cleaned = ImageChops.darker(a, smooth)          # only ever removes, never adds hair
    # vertical fade so the face, ears and sides below the hairline stay untouched
    fade = Image.new('L', region.size)
    fp = fade.load()
    for y in range(region.size[1]):
        Y = y + box[1]
        t = 255 if Y <= HAIR_FULL else 0 if Y >= HAIR_END else int(255 * (HAIR_END - Y) / (HAIR_END - HAIR_FULL))
        for x in range(region.size[0]):
            fp[x, y] = t
    new_a = Image.composite(cleaned, a, fade)
    # de-green every pixel within ~4px of the new edge (wall spill on the hair tips)
    rgb = region.convert('RGB')
    rp, ap = rgb.load(), new_a.load()
    near = new_a.filter(ImageFilter.MinFilter(9)).load()
    for y in range(region.size[1]):
        for x in range(region.size[0]):
            if ap[x, y] > 0 and near[x, y] < 250:
                r, g, b = rp[x, y]
                if g > r:
                    rp[x, y] = (r, r, min(b, int(r * 0.85)))
    rgb.putalpha(new_a)
    img.paste(rgb, box)
    return img


person = tidy_hair(person)
person.save('media/person.webp', quality=88, method=6)
print('plate', plate.size, 'person', person.size)
