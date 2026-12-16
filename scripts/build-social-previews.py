#!/usr/bin/env python3
"""Generate static Kakao / Open Graph JPG/PNG previews from website-owned assets."""
from pathlib import Path
import io
import tempfile
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
OUTPUT = ASSETS / "social"
OUTPUT.mkdir(parents=True, exist_ok=True)
W, H = 1200, 630

def font_factory():
    src = ASSETS / "fonts" / "PretendardVariable.woff2"
    if src.exists():
        try:
            source = TTFont(str(src))
            source.flavor = None
            tmp = tempfile.NamedTemporaryFile(suffix=".ttf", delete=False)
            source.save(tmp.name)
            return lambda size: ImageFont.truetype(tmp.name, size)
        except Exception as e:
            print("Pretendard conversion unavailable", e)
    for path in ("/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
                 "/usr/share/fonts/truetype/nanum/NanumGothic.ttf"):
        if Path(path).exists():
            return lambda size: ImageFont.truetype(path, size)
    raise RuntimeError("No Korean-capable font found")

font = font_factory()
BG = "#FFFFFF"
DARK = "#213243"
BLUE = "#69829D"
PALE = "#EEF3F7"
CAPTION = "#64778B"

def base():
    image = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, 12, H), fill=BLUE)
    draw.text((78, 60), "건강미 세미나", fill="#4A647C", font=font(30))
    draw.line((80, 126, 691, 126), fill="#E3E9EE", width=2)
    return image, draw

def footer(draw):
    draw.line((82, 555, 700, 555), fill="#DCE5ED", width=2)
    draw.text((82, 575), "GEONGANGMI  SEMINAR", fill="#73899E", font=font(18))

def instructor():
    im, d = base()
    d.rectangle((746, 0, W, H), fill=PALE)
    d.text((82, 165), "최유하 대표원장", fill=DARK, font=font(64))
    d.text((84, 278), "현장 경험을", fill="#3F566D", font=font(44))
    d.text((84, 345), "실무 교육으로.", fill="#3F566D", font=font(44))
    d.text((84, 471), "약 20년 테라피스트 경험  ·  건강미 스파 4개 지점 운영", fill="#566C80", font=font(23))
    footer(d)
    photo = Image.open(ASSETS / "choi-yuha-profile.webp").convert("RGB")
    photo = ImageOps.contain(photo, (444, 444), Image.Resampling.LANCZOS)
    # The source photograph has a very light studio matte. Match its panel tone.
    pw, ph = photo.size
    matte = Image.new("RGB", (pw, ph), PALE)
    # Soft-edged vignette keeps existing studio background unobtrusive.
    im.paste(photo, (W - pw - 8, H - ph))
    im.save(OUTPUT / "instructor-og.png", "PNG", optimize=True)
    print("wrote", OUTPUT / "instructor-og.png")

def main():
    im, d = base()
    src = Image.open(ASSETS / "home-yuha-seminar.webp").convert("RGB")
    src = ImageOps.fit(src, (520, H), method=Image.Resampling.LANCZOS, centering=(0.94, 0.5))
    src = ImageEnhance.Color(src).enhance(0.14)
    im.paste(src, (680, 0))
    overlay = Image.new("RGBA", (520, H), (105,130,157,38))
    blended = Image.alpha_composite(src.convert("RGBA"), overlay).convert("RGB")
    im.paste(blended, (680, 0))
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 680, H), fill="#FFFFFF")
    d.rectangle((0, 0, 12, H), fill=BLUE)
    d.text((82, 65), "건강미 세미나", fill="#4A647C", font=font(30))
    d.line((80, 126, 640, 126), fill="#E3E9EE", width=2)
    d.text((82, 190), "현장 경험을,", fill=DARK, font=font(57))
    d.text((82, 275), "당신의 실력으로.", fill="#526D86", font=font(57))
    d.text((84, 446), "상담차트 · 근막 테크닉 · EMS 바디케어", fill="#596E81", font=font(23))
    d.line((82, 555, 638, 555), fill="#DCE5ED", width=2)
    d.text((82, 575), "GEONGANGMI  SEMINAR", fill="#73899E", font=font(18))
    im.save(OUTPUT / "seminar-og.png", "PNG", optimize=True)
    print("wrote", OUTPUT / "seminar-og.png")

if __name__ == "__main__":
    instructor()
    main()
