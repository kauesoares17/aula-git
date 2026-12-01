#!/usr/bin/env python3
"""
Narração com as vozes neurais da Microsoft (serviço de "Ler em voz alta" do Edge, via edge-tts).

Uso:
  python3 tools/narrar.py shorts/<pasta> [--voz pt-BR-AntonioNeural] [--rate +0%] [--amostras]

Precisa antes:  pip install edge-tts   e o host speech.platform.bing.com liberado na rede.
Lê shorts/<pasta>/scenes.json (gerado por: node tools/render.cjs .../short.html --scenes) e gera:
  narracao.wav  — a voz inteira, cada cena começando no seu tempo
  timing.js     — tempo de cada palavra (o short.html usa pra sincronizar a legenda)
Cada cena que passar do tempo é regerada um pouco mais rápida (até +10%); se ainda não couber,
a cena ganha tempo (o short.html lê a nova duração do timing.js).
Vozes pt-BR: pt-BR-AntonioNeural, pt-BR-FranciscaNeural, pt-BR-ThalitaMultilingualNeural.
Uso não oficial do serviço do Edge: pra canal monetizado, prefira o Azure AI Speech.
"""
import argparse, asyncio, json, os, subprocess, sys, tempfile

import edge_tts

LEAD = 0.15     # a fala começa 0,15 s depois do início da cena
TAIL = 0.35     # folga mínima no fim da cena


async def synth(text, voice, rate):
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")   # ambientes com proxy
    c = edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary", proxy=proxy)
    audio, words = bytearray(), []
    async for ch in c.stream():
        if ch["type"] == "audio":
            audio += ch["data"]
        elif ch["type"] == "WordBoundary":
            words.append({"w": ch["text"], "a": ch["offset"] / 1e7, "b": (ch["offset"] + ch["duration"]) / 1e7})
    return bytes(audio), words


def duration(path):
    out = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path])
    return float(out)


def pct(n):
    return f"{n:+d}%"


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pasta")
    ap.add_argument("--voz", default="pt-BR-AntonioNeural")
    ap.add_argument("--rate", default="+0%")
    ap.add_argument("--amostras", action="store_true", help="só gera amostras da cena 1 em cada voz pt-BR")
    a = ap.parse_args()
    scenes = json.load(open(os.path.join(a.pasta, "scenes.json")))
    tmp = tempfile.mkdtemp()

    if a.amostras:
        for v in ["pt-BR-AntonioNeural", "pt-BR-FranciscaNeural", "pt-BR-ThalitaMultilingualNeural"]:
            audio, _ = await synth(scenes[0].get("fala") or scenes[0]["narr"], v, a.rate)
            out = os.path.join(a.pasta, f"amostra-{v.split('-')[2].replace('Neural', '').replace('Multilingual', '')}.mp3")
            open(out, "wb").write(audio)
            print("→", out)
        return

    base = int(a.rate.rstrip("%"))
    timing, parts, start = [], [], 0.0
    for i, s in enumerate(scenes):
        text = s.get("fala") or s["narr"]
        rate = base
        while True:
            audio, words = await synth(text, a.voz, pct(rate))
            mp3 = os.path.join(tmp, f"c{i}.mp3")
            open(mp3, "wb").write(audio)
            d = duration(mp3)
            if LEAD + d <= s["dur"] - TAIL or rate >= base + 10:
                break
            rate += 5
        dur = max(s["dur"], round(LEAD + d + TAIL + 0.1, 1))
        flag = f"  → cena esticada de {s['dur']:.1f} s" if dur > s["dur"] else ""
        print(f"cena {i + 1:2d}: {d:5.2f} s de fala em {dur:.1f} s  (rate {pct(rate)}){flag}")
        for w in words:
            w["a"] = round(w["a"] + LEAD, 3)
            w["b"] = round(w["b"] + LEAD, 3)
        timing.append({"words": words, "end": round(LEAD + d, 3), "same": not s.get("fala"), "dur": dur})
        parts.append((mp3, start + LEAD))
        start += dur

    # monta a faixa inteira com cada cena no seu tempo
    total = start + 1
    print(f"duração total: {total:.1f} s")
    cmd = ["ffmpeg", "-y", "-loglevel", "error"]
    for mp3, _ in parts:
        cmd += ["-i", mp3]
    filt = "".join(f"[{k}:a]adelay={int(st * 1000)}:all=1[a{k}];" for k, (_, st) in enumerate(parts))
    filt += "".join(f"[a{k}]" for k in range(len(parts))) + f"amix=inputs={len(parts)}:normalize=0,apad,atrim=0:{total}[out]"
    wav = os.path.join(a.pasta, "narracao.wav")
    subprocess.check_call(cmd + ["-filter_complex", filt, "-map", "[out]", "-ar", "48000", wav])
    with open(os.path.join(a.pasta, "timing.js"), "w") as f:
        f.write("/* gerado por tools/narrar.py — tempo de cada palavra falada, por cena */\n")
        f.write(f"window.NARR_VOICE = {json.dumps(a.voz)};\nwindow.NARR_TIMING = {json.dumps(timing, ensure_ascii=False)};\n")
    print("→", wav)
    print("→", os.path.join(a.pasta, "timing.js"))


asyncio.run(main())
