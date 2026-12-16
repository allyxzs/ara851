
"""Print e GIF do estúdio (PIL): softbox, fundo infinito, banquinho."""
import os
from PIL import Image, ImageDraw, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(AQUI, "..", "assets")
os.makedirs(ASSETS, exist_ok=True)

def fonte(n):
    for c in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        if os.path.exists(c):
            return ImageFont.truetype(c, n)
    return ImageFont.load_default()

def cena(brilho=1.0):
    img = Image.new("RGB", (1200, 760), (16, 14, 20))
    d = ImageDraw.Draw(img, "RGBA")
    d.text((44, 30), "ARA 851 - Retrato Artistico", fill=(232, 226, 212), font=fonte(34))
    d.text((44, 74), "softbox - fundo infinito - banquinho", fill=(167, 159, 141), font=fonte(20))
    # fundo infinito curvo
    d.rounded_rectangle([300, 140, 760, 660], radius=70, fill=(233, 226, 210))
    d.rectangle([300, 140, 760, 560], fill=(239, 233, 218))
    # feixe e softbox
    alfa = int(70 * brilho)
    d.polygon([(190, 220), (640, 300), (640, 560), (190, 470)], fill=(245, 214, 123, alfa))
    d.polygon([(90, 200), (205, 235), (205, 465), (90, 500)], fill=(255, 246, 216), outline=(38, 34, 46), width=8)
    d.line([(145, 500), (145, 690)], fill=(58, 53, 71), width=9)
    d.line([(145, 690), (95, 716)], fill=(58, 53, 71), width=7)
    d.line([(145, 690), (198, 716)], fill=(58, 53, 71), width=7)
    # modelo + triangulo de Rembrandt + banquinho
    d.ellipse([560, 300, 630, 384], fill=(217, 160, 102))
    d.polygon([(588, 356), (604, 356), (596, 376)], fill=(255, 233, 168))
    d.rounded_rectangle([535, 380, 655, 600], radius=46, fill=(74, 53, 80))
    d.rectangle([540, 606, 650, 622], fill=(109, 76, 47))
    d.line([(552, 622), (542, 676)], fill=(84, 56, 31), width=9)
    d.line([(638, 622), (648, 676)], fill=(84, 56, 31), width=9)
    d.rectangle([0, 688, 1200, 760], fill=(27, 24, 34))
    d.rectangle([800, 140, 1156, 660], fill=(27, 24, 34), outline=(53, 48, 64), width=2)
    linhas = ["Sessao demo", "", "Esquema: Rembrandt", "softbox a 45 graus", "razao 4:1", "",
              "triangulo de luz", "na bochecha sombra", "", "checklist:", "[ ] fundo preto fosco",
              "[ ] foco no olho", "[ ] cartao cinza", "[ ] dirigir, nao ordenar"]
    for i, t in enumerate(linhas):
        d.text((826, 166 + i * 34), t, fill=(245, 214, 123) if i == 0 else (232, 226, 212), font=fonte(21))
    return img.convert("RGB")

cena(1.0).save(os.path.join(ASSETS, "print.png"))
quadros = [cena(b) for b in (0.25, 0.5, 0.8, 1.0, 1.0, 0.8, 0.5, 0.25)]
quadros[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True, append_images=quadros[1:],
                duration=300, loop=0)
print("assets 851 ok")
