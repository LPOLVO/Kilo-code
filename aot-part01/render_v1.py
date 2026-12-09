#!/usr/bin/env python3
"""AOT Part01 v1: cinematic montage on actual voiceover timeline (72.28s).
1080x1920 @30fps. Eased push/pull/tilt/pan on reference stills, impact shake,
procedural dust, Arabic overlays + synced captions (Pillow/raqm RTL)."""
import math, random, subprocess, sys
from PIL import Image, ImageDraw, ImageEnhance, ImageFont

BASE = "/workspace/app/aot-part01/Attack_on_Titan_Part_01"
W, H, FPS = 1080, 1920, 30
TOTAL_T = 72.28
NFRAMES = int(TOTAL_T * FPS)  # 2168
FONT_B = "/workspace/app/aot-part01/assets/fonts/Cairo-Bold.ttf"
FONT_X = "/workspace/app/aot-part01/assets/fonts/Cairo-Black.ttf"
OUT = sys.argv[1] if len(sys.argv) > 1 else "/workspace/app/aot-part01/work/v1_video_only.mp4"

def smoother(p):  # ease, velocity peak ~40%
    p = max(0.0, min(1.0, p)); return p*p*p*(p*(p*6-15)+10)

# name, file, t0, t1, z0, z1, c0, c1, dark0, dark1, fog(0..1), shake_amp, shake_t0rel, dust
SHOTS = [
 ("01_hook","environments/three_walls_map.png",0.00,9.08,1.00,1.18,(0.50,0.48),(0.50,0.43),0.00,0.10,0.0,0,0,0.0),
 ("02_titans","environments/three_walls_map.png",9.08,15.78,2.30,2.65,(0.14,0.32),(0.17,0.30),0.22,0.30,0.34,0,0,0.0),
 ("03a_walls","environments/wall_maria.png",15.78,20.32,1.05,1.18,(0.38,0.45),(0.40,0.42),0.00,0.04,0.0,0,0,0.0),
 ("03b_names","environments/three_walls_map.png",20.32,28.36,1.30,1.02,(0.50,0.52),(0.50,0.50),0.00,0.06,0.0,0,0,0.0),
 ("04a_market","objects/city_props.png",28.36,32.30,1.12,1.12,(0.34,0.48),(0.62,0.48),0.00,0.00,0.0,0,0,0.0),
 ("04b_rooftops","objects/rooftops.png",32.30,36.30,1.00,1.22,(0.50,0.52),(0.46,0.46),0.00,0.06,0.0,0,0,0.0),
 ("04c_gate_turn","environments/outer_gate.png",36.30,39.48,1.95,2.15,(0.50,0.24),(0.50,0.26),0.06,0.34,0.0,0,0,0.0),
 ("05_colossal","objects/titan_scale_reference.png",39.48,44.44,1.65,1.45,(0.48,0.66),(0.48,0.30),0.10,0.02,0.12,0,0,0.15),
 ("06_gate_breach","environments/outer_gate.png",44.44,50.96,2.05,1.28,(0.64,0.38),(0.50,0.46),0.02,0.10,0.0,16,0.0,0.55),
 ("07_chaos","environments/shiganshina_streets.png",50.96,56.40,1.55,1.08,(0.56,0.50),(0.53,0.50),0.05,0.18,0.0,2,0,0.22),
 ("08a_eren","characters/eren_child.png",56.40,59.00,2.65,2.35,(0.50,0.20),(0.50,0.23),0.00,0.05,0.0,0,0,0.0),
 ("08b_mikasa","characters/mikasa_child.png",59.00,61.45,2.25,2.00,(0.50,0.26),(0.50,0.30),0.00,0.05,0.0,0,0,0.0),
 ("08c_armin","characters/armin_child.png",61.45,64.51,2.45,2.15,(0.50,0.24),(0.50,0.27),0.00,0.08,0.0,0,0,0.0),
 ("09_final","environments/three_walls_map.png",64.51,72.28,1.38,1.05,(0.50,0.50),(0.50,0.50),0.18,0.58,0.0,0,0,0.0),
]
HARD_CUTS = {44.44, 50.96}  # impact cut / chaos cut: no crossfade

CAPTIONS = [
 (0.00,5.54,"فمدينة شيغانشينا، كان واحد السور ضخم هو آخر حاجة كتحمي الناس من العمالقة…"),
 (5.54,9.08,"ولكن فثواني، هاد السور ما بقاش كافي باش ينقذهم!"),
 (9.08,13.24,"من حوالي مية عام، بانو كائنات عملاقة كيتسمّاو العمالقة"),
 (13.24,15.78,"وكانو كيشكّلو خطر كبير على البشرية"),
 (15.78,20.32,"باش ينجيو راسهم، الناس بناو ثلاثة أسوار ضخمة، واحد داخل الآخر"),
 (20.32,23.40,"سور ماريا، سور روز، وسور سينا"),
 (23.40,28.36,"وكل سور كان كيشكل خط دفاع جديد باش يحمي الناس من الخطر اللي فالخارج"),
 (28.36,31.94,"ودازت السنين، والناس بداو كيتأقلمو مع هاد الحياة"),
 (31.94,36.30,"حتى ولاو حاسّين بالأمان، وكيظنو بلي هاد الأسوار غادي تحميهم ديما"),
 (36.92,39.14,"ولكن فواحد النهار، كلشي تبدّل…"),
 (39.48,44.44,"قدّام مدينة شيغانشينا، ظهر عملاق ضخم، كان أطول حتى من السور نفسه!"),
 (44.44,47.98,"وبضربة قوية، حطّم البوابة الخارجية ديال سور ماريا"),
 (47.98,50.96,"وفتح الطريق قدّام العمالقة باش يدخلو للمدينة"),
 (50.96,56.40,"فثواني، تحوّلات الحياة الهادئة لفوضى، والناس بداو كيقلبو على طريق باش ينجيو راسهم"),
 (56.40,59.60,"وسط هاد الكارثة، غادي نتعرفو على ثلاثة شباب"),
 (59.60,64.28,"إيرين، ميكاسا، وأرمين… اللي غادي يتبدّل مصيرهم من داك النهار"),
]

_cache = {}
def load(rel):
    if rel not in _cache: _cache[rel] = Image.open(f"{BASE}/{rel}").convert("RGB")
    return _cache[rel]

def crop_rect(img, z, cx, cy):
    iw, ih = img.size; ar = W / H
    cw = min(iw, ih * ar); ch = cw / ar
    cw0, ch0 = cw, ch
    cw /= z; ch /= z
    if cw > iw: cw = iw; ch = cw / ar
    if ch > ih: ch = ih; cw = ch * ar
    x = min(max(cx * iw - cw / 2, 0), iw - cw)
    y = min(max(cy * ih - ch / 2, 0), ih - ch)
    return (int(x), int(y), int(x + cw), int(y + ch))

def shot_at(t):
    for s in SHOTS:
        if s[2] <= t < s[3]: return s
    return SHOTS[-1]

def render_shot(s, t, frame_i):
    name, rel, t0, t1, z0, z1, c0, c1, d0, d1, fog, shake_amp, shake_rel, dust = s
    img = load(rel)
    p = smoother((t - t0) / max(t1 - t0, 1e-6))
    z = z0 + (z1 - z0) * p
    cx = c0[0] + (c1[0] - c0[0]) * p; cy = c0[1] + (c1[1] - c0[1]) * p
    # impact shake: decaying sine in first 0.95s after shake_rel
    tro = t - t0 - shake_rel
    if shake_amp and 0 <= tro < 0.95:
        amp = shake_amp * math.exp(-3.2 * tro)
        cx += amp * math.sin(tro * 55) / img.size[0] * 3
        cy += amp * math.cos(tro * 47) / img.size[1] * 3
    fr = img.crop(crop_rect(img, z, cx, cy)).resize((W, H), Image.LANCZOS)
    fr = ImageEnhance.Contrast(fr).enhance(1.05)
    fr = ImageEnhance.Color(fr).enhance(1.06)
    dark = d0 + (d1 - d0) * p
    if fog > 0:
        ov = Image.new("RGB", (W, H), (205, 210, 215))
        fr = Image.blend(fr, ov, fog * (1 - p * 0.5))
    if dark > 0:
        fr = Image.blend(fr, Image.new("RGB", (W, H), (0, 0, 0)), min(dark, 0.85))
    # impact flash (first 0.12s of gate breach)
    if name == "06_gate_breach" and tro < 0.12:
        fr = Image.blend(fr, Image.new("RGB", (W, H), (255, 244, 214)), 0.38 * (1 - tro / 0.12))
    # dust particles
    do = dust
    if name == "06_gate_breach": do *= max(0.15, 1 - tro / 6.0) if tro > 0 else 0
    if do > 0.01:
        rng = random.Random(frame_i * 7 + 13)
        layer = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(layer)
        for _ in range(70):
            x, y = rng.uniform(0, W), rng.uniform(H*0.25, H)
            r = rng.uniform(3, 16); a = int(120 * do * rng.uniform(0.3, 1))
            dr.ellipse([x-r, y-r*0.6, x+r, y+r*0.6], fill=(176, 141, 96, a))
        fr = Image.alpha_composite(fr.convert("RGBA"), layer).convert("RGB")
    # final fade to black
    if name == "09_final" and t > TOTAL_T - 1.4:
        a = min(1.0, (t - (TOTAL_T - 1.4)) / 1.4)
        fr = Image.blend(fr, Image.new("RGB", (W, H), (0, 0, 0)), a * 0.92)
    return fr

def draw_text_center(dr, text, y, font, fill=(255,255,255), stroke=3, max_w=950):
    words = text.split(); lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if dr.textlength(trial, font=font, direction="rtl") <= max_w or not cur: cur = trial
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    lh = font.size + 18
    for i, ln in enumerate(lines):
        dr.text((W//2, y + i*lh), ln, font=font, fill=fill, direction="rtl", anchor="mm",
                stroke_width=stroke, stroke_fill=(0,0,0,200))
    return y + len(lines)*lh

f_cap = ImageFont.truetype(FONT_B, 42)
f_tag = ImageFont.truetype(FONT_X, 64)
f_wall = ImageFont.truetype(FONT_X, 58)
f_final = ImageFont.truetype(FONT_X, 62)
f_name = ImageFont.truetype(FONT_X, 72)

def overlays(fr, t):
    dr = ImageDraw.Draw(fr, "RGBA")
    # wall name sequential overlays (03b) — placed mid-frame, caption stays bottom
    if 20.32 <= t < 28.36:
        labels = [("سور ماريا", 20.32), ("سور روز", 21.35), ("سور سينا", 22.38)]
        y = 1180
        for txt, ts in labels:
            if t >= ts:
                a = min(1.0, (t - ts) / 0.4)
                dr.text((300, y), txt, font=f_wall, fill=(255,255,255,int(255*a)),
                        direction="rtl", anchor="mm", stroke_width=4, stroke_fill=(0,0,0,int(200*a)))
            y += 96
    # character name tags
    tags = [("08a_eren","إيرين",56.40),("08b_mikasa","ميكاسا",59.00),("08c_armin","أرمين",61.45)]
    sname = shot_at(t)[0]
    for sn, txt, ts in tags:
        if sname == sn:
            a = min(1.0, (t - ts) / 0.35)
            dr.text((W//2, 1520), txt, font=f_name, fill=(255,214,120,int(255*a)),
                    direction="rtl", anchor="mm", stroke_width=4, stroke_fill=(0,0,0,int(210*a)))
    # final cliffhanger text
    if t >= 64.51:
        a = min(1.0, (t - 64.51) / 0.6)
        f2 = ImageFont.truetype(FONT_X, 56)
        draw_text_center(dr, "واش الأسوار كانت فعلاً كتحمي البشرية؟", 790, f2, max_w=920)
    if t >= 70.82:
        dr.text((W//2, 1030), "يتبع — الجزء الثاني", font=f_tag, fill=(255,214,120,255),
                direction="rtl", anchor="mm", stroke_width=4, stroke_fill=(0,0,0,210))
    # captions (suppressed under final overlay)
    if t < 64.51:
        for a, b, txt in CAPTIONS:
            if a <= t < b:
                draw_text_center(dr, txt, 1690, f_cap)
                break
    return fr

def main():
    cmd = ["ffmpeg","-y","-v","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}",
           "-r",str(FPS),"-i","-","-an","-c:v","libx264","-pix_fmt","yuv420p",
           "-preset","medium","-crf","17","-movflags","+faststart",OUT]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    cuts = [s[2] for s in SHOTS[1:]]
    for i in range(NFRAMES):
        t = (i + 0.5) / FPS
        s = shot_at(t); fr = render_shot(s, t, i)
        # 0.15s cross-dissolve at soft cuts
        for ct in cuts:
            if ct not in HARD_CUTS and abs(t - ct) < 0.075:
                prev = [x for x in SHOTS if abs(x[3] - ct) < 0.01][0]
                a = (t - (ct - 0.075)) / 0.15
                fr2 = render_shot(prev, t, i)
                fr = Image.blend(fr2, fr, max(0.0, min(1.0, a)))
                break
        overlays(fr, t)
        proc.stdin.write(fr.tobytes())
        if i % 300 == 0: print(f"frame {i}/{NFRAMES} t={t:.1f}s", flush=True)
    proc.stdin.close(); proc.wait()
    print("DONE", OUT, "rc=", proc.returncode)

if __name__ == "__main__":
    main()
