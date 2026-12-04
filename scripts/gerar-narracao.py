#!/usr/bin/env python3
"""Gera a narração em áudio (MP3) de cada cena das histórias, com a voz padrão do projeto.

Voz padrão ("cadu solene"): voz "cadu" do Piper (pt_BR-cadu-medium, licença CC0), com fala mais
pausada, tom 14% mais grave, graves reforçados, agudos suavizados e leve ambiência, no estilo de um
narrador mais velho e solene. Gratuita e livre de royalties.

Uso:
    pip install piper-tts        # requer também ffmpeg instalado
    python3 scripts/gerar-narracao.py            # gera só o que falta ou mudou (incremental)
    python3 scripts/gerar-narracao.py --tudo     # regera todas as cenas
    python3 scripts/gerar-narracao.py --livro exodo

Saída:
    audio/pt-BR/<livro>/<cap>-<cena>.mp3
    audio/pt-BR/manifesto.json   hash do texto + voz de cada cena (o CI acusa áudio desatualizado)
    audio/pt-BR/indice.js        lista das cenas com áudio, lida pelo site (funciona também via file://)

O modelo de voz (~63 MB) é baixado uma vez para ~/.cache/inlumen/piper/ e conferido por SHA-256;
ele não é versionado no repositório.
"""
import argparse
import hashlib
import json
import os
import subprocess
import sys
import tempfile
import urllib.request
import wave

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDIOMA = 'pt-BR'

# ---- voz padrão do projeto (mudar aqui altera a assinatura e força regerar tudo) ----
VOZ = {
    'id': 'pt_BR-cadu-medium',
    'url': 'https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/cadu/medium/pt_BR-cadu-medium',
    'sha256_onnx': 'd5a662e3f606d5a49dd29ba9ce90c304ae45dd9543f8b0c773bcb0de282499de',
    'sha256_json': '28c27ae86debf5e304176c5be533bbb3a483e456f42272eeb7dbfede48dae741',
    'estilo': 'solene',
    'length_scale': 1.18,  # fala mais pausada
    'noise_scale': 0.45,   # entonação um pouco mais estável que o padrão (0.5)
    'noise_w_scale': 0.3,  # ritmo um pouco mais regular que o padrão (0.333)
    'tom': 0.86,           # tom 14% mais grave (asetrate + atempo, sem mudar a duração)
    # graves reforçados (140 Hz), agudos suavizados (3,5 kHz), leve ambiência e volume normalizado
    'acabamento': 'equalizer=f=140:t=q:w=1:g=4,equalizer=f=3500:t=q:w=1.5:g=-2,aecho=0.85:0.6:45|90:0.18|0.10,loudnorm=I=-18:TP=-2',
    'bitrate': '64k',      # MP3 mono
}
ASSINATURA = (f"{VOZ['id']}|{VOZ['estilo']}|ls={VOZ['length_scale']}|ns={VOZ['noise_scale']}|nw={VOZ['noise_w_scale']}"
              f"|tom={VOZ['tom']}|af={VOZ['acabamento']}|br={VOZ['bitrate']}")


def sha256(caminho):
    h = hashlib.sha256()
    with open(caminho, 'rb') as f:
        for bloco in iter(lambda: f.read(1 << 20), b''):
            h.update(bloco)
    return h.hexdigest()


def baixar_modelo():
    pasta = os.path.expanduser('~/.cache/inlumen/piper')
    os.makedirs(pasta, exist_ok=True)
    onnx, cfg = os.path.join(pasta, VOZ['id'] + '.onnx'), os.path.join(pasta, VOZ['id'] + '.onnx.json')
    for caminho, url, esperado in ((onnx, VOZ['url'] + '.onnx', VOZ['sha256_onnx']), (cfg, VOZ['url'] + '.onnx.json', VOZ['sha256_json'])):
        if not (os.path.exists(caminho) and sha256(caminho) == esperado):
            print(f'Baixando {os.path.basename(caminho)}…', file=sys.stderr)
            urllib.request.urlretrieve(url, caminho)
            if sha256(caminho) != esperado:
                sys.exit(f'Checksum inválido para {caminho}: o arquivo do modelo mudou na origem.')
    return onnx


def chave_texto(texto):
    return hashlib.sha256(f'{ASSINATURA}|{texto}'.encode('utf-8')).hexdigest()[:16]


def salvar(pasta_audio, manifesto):
    with open(os.path.join(pasta_audio, 'manifesto.json'), 'w', encoding='utf-8') as f:
        json.dump(manifesto, f, ensure_ascii=False, indent=0, sort_keys=True)
    with open(os.path.join(pasta_audio, 'indice.js'), 'w', encoding='utf-8') as f:
        f.write('/* Cenas com narração em áudio (gerado por scripts/gerar-narracao.py; não edite à mão). */\n')
        f.write(f"NARRACAO.registrar({json.dumps(IDIOMA)}, {json.dumps(sorted(manifesto['cenas']))});\n")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--tudo', action='store_true', help='regera todas as cenas')
    ap.add_argument('--livro', help='só um livro (id de js/livros.js)')
    args = ap.parse_args()

    cenas = json.loads(subprocess.check_output(['node', os.path.join(RAIZ, 'scripts/listar-cenas.js'), IDIOMA]))
    if args.livro:
        cenas = [c for c in cenas if c['livro'] == args.livro]
    pasta_audio = os.path.join(RAIZ, 'audio', IDIOMA)
    arq_manifesto = os.path.join(pasta_audio, 'manifesto.json')
    manifesto = {'voz': ASSINATURA, 'cenas': {}}
    if os.path.exists(arq_manifesto):
        with open(arq_manifesto, encoding='utf-8') as f:
            antigo = json.load(f)
        if antigo.get('voz') == ASSINATURA:
            manifesto = antigo

    pendentes = []
    for c in cenas:
        k = f"{c['livro']}/{c['cap']}/{c['cena']}"
        destino = os.path.join(pasta_audio, c['livro'], f"{c['cap']}-{c['cena']}.mp3")
        if args.tudo or manifesto['cenas'].get(k) != chave_texto(c['texto']) or not os.path.exists(destino):
            pendentes.append((k, c, destino))
    print(f'{len(cenas)} cenas; {len(pendentes)} a gerar.', file=sys.stderr)
    validas = {f"{c['livro']}/{c['cap']}/{c['cena']}" for c in cenas} if not args.livro else None
    if not pendentes:
        if validas is not None:
            manifesto['cenas'] = {k: v for k, v in manifesto['cenas'].items() if k in validas}
        os.makedirs(pasta_audio, exist_ok=True)
        salvar(pasta_audio, manifesto)
        return

    from piper import PiperVoice, SynthesisConfig  # importado só quando há trabalho
    voz = PiperVoice.load(baixar_modelo())
    cfg = SynthesisConfig(length_scale=VOZ['length_scale'], noise_scale=VOZ['noise_scale'], noise_w_scale=VOZ['noise_w_scale'])
    with tempfile.TemporaryDirectory() as tmp:
        for i, (k, c, destino) in enumerate(pendentes, 1):
            wav = os.path.join(tmp, 'cena.wav')
            with wave.open(wav, 'wb') as w:
                voz.synthesize_wav(c['texto'], w, syn_config=cfg)
            with wave.open(wav) as w:
                sr = w.getframerate()
            os.makedirs(os.path.dirname(destino), exist_ok=True)
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav,
                            '-af', f"asetrate={sr}*{VOZ['tom']},aresample={sr},atempo=1/{VOZ['tom']},{VOZ['acabamento']}",
                            '-ac', '1', '-b:a', VOZ['bitrate'], destino], check=True)
            manifesto['cenas'][k] = chave_texto(c['texto'])
            if i % 10 == 0 or i == len(pendentes):
                print(f'  {i}/{len(pendentes)}  {k}', file=sys.stderr)
                salvar(pasta_audio, manifesto)  # salva o progresso

    # remove do manifesto as cenas que não existem mais (só quando o livro inteiro foi considerado)
    if validas is not None:
        manifesto['cenas'] = {k: v for k, v in manifesto['cenas'].items() if k in validas}
    salvar(pasta_audio, manifesto)


if __name__ == '__main__':
    main()
