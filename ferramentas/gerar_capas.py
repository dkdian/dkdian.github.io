"""Gera a imagem de capa (problema, solução e resultado) de cada projeto, em PT e EN.

O texto vem do campo "capa" de assets/projetos/<slug>.js e assets/projetos/en/<slug>.js.
Uso: python ferramentas/gerar_capas.py   (precisa de Pillow e da fonte Inter instalada)
As imagens vão para assets/img/<slug>-capa-resumo-pt.png e -en.png.
"""
import json, os, re, sys
from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PASTA_FONTE = os.environ.get("PASTA_INTER", "/usr/share/fonts/opentype/inter")
W, H = 1600, 900

PAPER = "#F3F6F4"; CARD = "#FFFFFF"; INK = "#0F2033"; MUTED = "#566879"; LINE = "#DCE4E0"
ACCENT = "#0E7C5A"; ACCENT_SOFT = "#E0F2EA"; NEG = "#B4372A"; NEG_SOFT = "#FBEBE8"
PANEL = "#0F2740"; PANEL_INK = "#EAF2F8"; PANEL_MUTED = "#9FB6C9"

ROTULOS = {
    "pt": {"problema": "PROBLEMA", "solucao": "SOLUÇÃO", "resultado": "RESULTADO",
           "antes": "ANTES", "depois": "DEPOIS", "rodape": "Demonstração com dados fictícios"},
    "en": {"problema": "PROBLEM", "solucao": "SOLUTION", "resultado": "RESULT",
           "antes": "BEFORE", "depois": "AFTER", "rodape": "Demo with fictional data"},
}


def fonte(peso, tam):
    return ImageFont.truetype(os.path.join(PASTA_FONTE, f"Inter-{peso}.otf"), tam)


def objeto(caminho, chave):
    """Lê o objeto JSON de um campo no arquivo .js do projeto."""
    s = open(caminho, encoding="utf-8").read()
    m = re.search(r'\n  "' + chave + r'": (\{.*?\n  \}|"[^"]*")', s, re.S)
    return json.loads(m.group(1)) if m else None


def quebrar(d, texto, f, largura):
    linhas, atual = [], ""
    for p in texto.split():
        t = (atual + " " + p).strip()
        if d.textlength(t, font=f) <= largura:
            atual = t
        else:
            linhas.append(atual); atual = p
    if atual: linhas.append(atual)
    return linhas


def caixa(d, x, y, w, h, raio, cor, borda=None):
    d.rounded_rectangle([x, y, x + w, y + h], radius=raio, fill=cor, outline=borda, width=2 if borda else 0)


def seta(d, x, y, cor, tam=44):
    d.line([x, y, x + tam, y], fill=cor, width=7)
    d.polygon([(x + tam + 4, y), (x + tam - 16, y - 16), (x + tam - 16, y + 16)], fill=cor)


def desenhar(capa, area, idioma, destino):
    R = ROTULOS[idioma]
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    M = 80

    # Cabeçalho: tipo de solução e título
    fa = fonte("Bold", 24)
    tw = d.textlength(area.upper(), font=fa)
    caixa(d, M, 64, tw + 36, 46, 23, ACCENT_SOFT)
    d.text((M + 18, 87), area.upper(), font=fa, fill=ACCENT, anchor="lm")
    tam = 58
    while tam > 40 and d.textlength(capa["titulo"], font=fonte("ExtraBold", tam)) > W - 2 * M:
        tam -= 2
    d.text((M, 134), capa["titulo"], font=fonte("ExtraBold", tam), fill=INK)

    # Faixa escura com o número, antes e depois
    fy = 236; fh = 250
    caixa(d, M, fy, W - 2 * M, fh, 28, PANEL)
    fr = fonte("Bold", 22)
    fn = fonte("Black", 124 if max(len(capa["antes"]), len(capa["depois"])) <= 7 else 100)
    x = M + 60; base = fy + 172
    d.text((x, fy + 34), R["antes"], font=fr, fill=PANEL_MUTED)
    d.text((x, base), capa["antes"], font=fn, fill="#F2A79C", anchor="ls")
    wa = d.textlength(capa["antes"], font=fn)
    d.line([x - 4, base - 44, x + wa + 4, base - 44], fill="#F2A79C", width=5)
    x2 = x + wa + 48
    seta(d, x2, base - 44, PANEL_MUTED, 60)
    x3 = x2 + 116
    d.text((x3, fy + 34), R["depois"], font=fr, fill="#7FE0B8")
    d.text((x3, base), capa["depois"], font=fn, fill="#7FE0B8", anchor="ls")
    fl = fonte("Medium", 30)
    d.text((x, fy + 212), capa["legenda"], font=fl, fill=PANEL_INK, anchor="lm")

    # Três cartões: problema, solução, resultado
    gy = fy + fh + 30; gap = 28
    cw = (W - 2 * M - 2 * gap) / 3; chh = H - gy - 78
    flab = fonte("Bold", 22); ftx = fonte("SemiBold", 29)
    for i, (k, cor, fundo) in enumerate((("problema", NEG, NEG_SOFT), ("solucao", INK, CARD), ("resultado", ACCENT, ACCENT_SOFT))):
        cx = M + i * (cw + gap)
        caixa(d, cx, gy, cw, chh, 22, fundo, LINE if k == "solucao" else None)
        d.rectangle([cx + 28, gy + 30, cx + 72, gy + 36], fill=cor)
        d.text((cx + 28, gy + 50), R[k], font=flab, fill=cor)
        ty = gy + 92
        linhas = quebrar(d, capa[k], ftx, cw - 56)
        f_ = ftx; lh = 38
        if len(linhas) > 4:
            f_ = fonte("SemiBold", 25); linhas = quebrar(d, capa[k], f_, cw - 56); lh = 33
        for ln in linhas:
            d.text((cx + 28, ty), ln, font=f_, fill=INK); ty += lh

    frod = fonte("Medium", 22)
    d.text((M, H - 40), R["rodape"], font=frod, fill=MUTED, anchor="lm")
    d.text((W - M, H - 40), "dkdian.github.io", font=fonte("Bold", 22), fill=ACCENT, anchor="rm")
    im.save(destino, optimize=True)


def main():
    ordem = re.findall(r'"([^"]+)"', open(os.path.join(RAIZ, "assets/projetos/ordem.js"), encoding="utf-8").read().split("[", 1)[1])
    for slug in ordem:
        for idioma, arq in (("pt", f"assets/projetos/{slug}.js"), ("en", f"assets/projetos/en/{slug}.js")):
            caminho = os.path.join(RAIZ, arq)
            capa = objeto(caminho, "capa")
            area = objeto(caminho, "area")
            if not capa:
                print("sem capa:", arq); continue
            destino = os.path.join(RAIZ, "assets/img", capa["imagem"])
            desenhar(capa, area, idioma, destino)
            print("ok", destino)


if __name__ == "__main__":
    main()
