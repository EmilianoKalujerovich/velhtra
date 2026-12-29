#!/usr/bin/env python3
"""Genera el catálogo de soluciones y las páginas por rubro a partir de content/soluciones.json.

Salida (archivos estáticos que se suben tal cual, sin build en el deploy):
  soluciones/index.html                 catálogo con filtro por rubro
  soluciones/<rubro>/index.html         una página por rubro
  js/solutions-i18n.js                  textos ES/EN de todo lo anterior (también los usa la home)
  sitemap.xml

Uso: python3 scripts/build_solutions.py
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://velhtra.com/'
ASSET_V = '12'
# Soluciones con video (fuente: velhtra-video-presentation, Sol*.tsx). Duración que muestra el botón.
VIDEOS = {'consultas': '0:26', 'turnos': '0:24', 'cobranzas': '0:24'}

ICONS = {
    'brain': '<path d="M12 5.5a3 3 0 0 0-5.8-1A3.2 3.2 0 0 0 4 9.6a3.6 3.6 0 0 0 .6 6A3.4 3.4 0 0 0 8 20.5a3.2 3.2 0 0 0 4-3Z"/><path d="M12 5.5a3 3 0 0 1 5.8-1A3.2 3.2 0 0 1 20 9.6a3.6 3.6 0 0 1-.6 6 3.4 3.4 0 0 1-3.4 4.9 3.2 3.2 0 0 1-4-3Z"/>',
    'chat': '<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
    'calendar': '<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="m9 15 2 2 4-4"/>',
    'card': '<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6.5 14.5h4"/>',
    'doc': '<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8Z"/><path d="M14 2.5V8h5.5M8.5 13h7M8.5 17h4"/>',
    'clock': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    'funnel': '<path d="M3.5 4.5h17l-6.5 8v6l-4 2v-8Z"/>',
    'refresh': '<path d="M20 11a8 8 0 0 0-14.6-4.5L3 9"/><path d="M3 4v5h5"/><path d="M4 13a8 8 0 0 0 14.6 4.5L21 15"/><path d="M21 20v-5h-5"/>',
    'star': '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
    'chart': '<path d="M3 3.5v17h17.5"/><path d="m7 15 4-4.5 3 3L20 7"/>',
    'code': '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    'receipt': '<path d="M5 2.5h14v19l-3-2-2.3 2-2.2-2-2.3 2-2.2-2-2 2Z"/><path d="M8.5 7.5h7M8.5 11.5h7M8.5 15.5h4"/>',
    'swap': '<path d="M4 8h14l-4-4"/><path d="M20 16H6l4 4"/>',
    'docclock': '<path d="M12 21.5H6.5a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2H14L19.5 8v2.5"/><path d="M14 2.5V8h5.5"/><circle cx="17.5" cy="17.5" r="4"/><path d="M17.5 15.6v1.9l1.3 1"/>',
    'inbox': '<path d="M3 13.5 5.5 5h13L21 13.5V19a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19Z"/><path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5"/>',
    'send': '<path d="M21.5 2.5 10.5 13.5"/><path d="m21.5 2.5-7 19-4-8-8-4Z"/>',
    'target': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    'grid': '<rect x="3" y="3" width="7.5" height="9" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="5" rx="1.5"/><rect x="13.5" y="11" width="7.5" height="10" rx="1.5"/><rect x="3" y="15" width="7.5" height="6" rx="1.5"/>',
    'bell': '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15Z"/><path d="M10 21h4"/>',
    'docchart': '<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8Z"/><path d="M14 2.5V8h5.5"/><path d="M8.5 17.5v-3M12 17.5V12M15.5 17.5v-2"/>',
    'browser': '<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M2.5 8.5h19M6 6.3h.01M8.5 6.3h.01"/><circle cx="12" cy="13" r="2"/><path d="M8.5 17.5a3.5 3.5 0 0 1 7 0"/>',
    'plug': '<path d="M9 2.5v5M15 2.5v5"/><path d="M6.5 7.5h11V11a5.5 5.5 0 0 1-11 0Z"/><path d="M12 16.5v5"/>',
    'table': '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M3 15h18M9 4v16"/>',
}


def svg(name):
    return ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" '
            'stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + '</svg>')


def plain(s):
    """Texto sin etiquetas, para <title>, meta y atributos."""
    return html.unescape(re.sub(r'<[^>]+>', '', s))


def iname(p, ind):
    """Nombre del rubro en español."""
    return p.es['ind.' + ind['id'] + '.name']


def attr(s):
    return html.escape(plain(s), quote=True)


class Page:
    """Arma una página con textos en español (los que ve Google y quien no tiene JS) y data-i18n para el cambio de idioma."""

    def __init__(self, dict_es):
        self.es = dict_es

    def t(self, key, tag='span', cls='', extra=''):
        c = f' class="{cls}"' if cls else ''
        e = f' {extra}' if extra else ''
        return f'<{tag}{c}{e} data-i18n="{key}">{self.es[key]}</{tag}>'


def build_dicts(data):
    es, en = dict(data['ui']['es']), dict(data['ui']['en'])
    for s in data['solutions']:
        for lang, d in (('es', es), ('en', en)):
            for k, v in s[lang].items():
                d[f'sol.{s["id"]}.{k}'] = v
    for lang, d in (('es', es), ('en', en)):
        for k, v in data['custom'][lang].items():
            d[f'sol.custom.{k}'] = v
    for ind in data['industries']:
        for lang, d in (('es', es), ('en', en)):
            for k, v in ind[lang].items():
                if k == 'chat':
                    for n, (_, msg) in enumerate(v, 1):
                        d[f'ind.{ind["id"]}.chat{n}'] = msg
                else:
                    d[f'ind.{ind["id"]}.{k}'] = v
    return es, en


# ---------- piezas comunes ----------

def head(p, R, title_key, desc_key, path):
    return f'''<!doctype html>
<html lang="es" data-i18n-title="{title_key}" data-i18n-desc="{desc_key}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>{attr(p.es[title_key])}</title>
<meta name="description" content="{attr(p.es[desc_key])}" />
<link rel="canonical" href="{SITE}{path}" />
<meta name="theme-color" content="#05060f" />
<meta property="og:type" content="website" />
<meta property="og:title" content="{attr(p.es[title_key])}" />
<meta property="og:description" content="{attr(p.es[desc_key])}" />
<meta property="og:url" content="{SITE}{path}" />
<meta property="og:image" content="{SITE}assets/logo.jpg" />
<meta name="twitter:card" content="summary" />
<link rel="icon" type="image/svg+xml" href="{R}assets/favicon.svg" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{R}css/styles.css?v={ASSET_V}">
</head>
<body class="subpage">
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <mask id="v-cut" maskUnits="userSpaceOnUse" x="200" y="250" width="620" height="580">
      <rect x="200" y="250" width="620" height="580" fill="#fff"/>
      <path d="M222 296L427 375M800 296L597 375" stroke="#000" stroke-width="14"/>
      <circle cx="427" cy="375" r="36" fill="#000"/>
      <circle cx="597" cy="375" r="36" fill="#000"/>
    </mask>
    <symbol id="velhtra-v" viewBox="200 250 620 580">
      <path d="M222 296H414L512 680L600 296H800L560 790H465Z" fill="currentColor" mask="url(#v-cut)"/>
      <path d="M427 375L512 450L597 375M512 450V520" stroke="currentColor" stroke-width="13" fill="none" stroke-linejoin="round"/>
      <circle cx="427" cy="375" r="21" fill="currentColor"/>
      <circle cx="597" cy="375" r="21" fill="currentColor"/>
      <circle cx="512" cy="532" r="27" fill="#22d3ee"/>
    </symbol>
  </defs>
</svg>

<div class="beam" aria-hidden="true"></div>
<div class="grid-dots" aria-hidden="true"></div>
'''


def header(p, R):
    links = (
        f'<a href="{R}soluciones/" class="on" aria-current="page" data-i18n="nav.solutions">{p.es["nav.solutions"]}</a>\n'
        f'      <a href="{R}#proceso" data-i18n="nav.process">{p.es["nav.process"]}</a>\n'
        f'      <a href="{R}#resultados" data-i18n="nav.results">{p.es["nav.results"]}</a>\n'
        f'      <a href="{R}#nosotros" data-i18n="nav.about">{p.es["nav.about"]}</a>\n'
        f'      <a href="{R}#academy" class="nav-academy"><span data-i18n="nav.academy">{p.es["nav.academy"]}</span> <small data-i18n="nav.soon">{p.es["nav.soon"]}</small></a>\n'
        f'      <a href="#contacto" data-i18n="nav.contact">{p.es["nav.contact"]}</a>'
    )
    return f'''
<header id="hdr">
  <div class="wrap nav">
    <a href="{R}" class="logo"><svg><use href="#velhtra-v"/></svg>VELHTRA</a>
    <nav class="nav-links">
      {links}
    </nav>
    <div class="nav-actions">
      <div class="lang" role="group" aria-label="Idioma / Language">
        <button type="button" data-lang="es" class="on" aria-pressed="true">ES</button>
        <button type="button" data-lang="en" aria-pressed="false">EN</button>
      </div>
      <button type="button" class="btn btn-ghost nav-cta" data-open-demo><span data-i18n="cta.demo">{p.es["cta.demo"]}</span> <span class="arr">→</span></button>
      <button type="button" class="burger" id="burger" aria-expanded="false" aria-controls="mobileMenu" data-i18n-attr="aria-label:nav.menu" aria-label="Abrir menú"><span></span><span></span></button>
    </div>
  </div>
  <div class="mobile-menu" id="mobileMenu" hidden>
    <nav>
      {links}
    </nav>
    <button type="button" class="btn btn-primary btn-block" data-open-demo><span data-i18n="cta.demo">{p.es["cta.demo"]}</span> <span class="arr">→</span></button>
  </div>
</header>
'''


def final_cta(p, R):
    return f'''
  <section id="contacto" style="padding:40px 0 0">
    <div class="wrap">
      <div class="final solo rv">
        <div>
          <span class="eyebrow" data-i18n="final.eyebrow">{p.es["final.eyebrow"]}</span>
          <h2 style="margin-top:18px" data-i18n="final.titleSol">{p.es["final.titleSol"]}</h2>
          <p class="sec-lead" data-i18n="final.leadSol">{p.es["final.leadSol"]}</p>
          <div class="cta-row">
            <button type="button" class="btn btn-primary" data-open-demo><span data-i18n="cta.demo">{p.es["cta.demo"]}</span> <span class="arr">→</span></button>
          </div>
        </div>
      </div>
    </div>
  </section>
'''


def footer(p, R, industries):
    inds = ''.join(
        f'<a href="{R}soluciones/{i["slug"]}/" data-i18n="ind.{i["id"]}.name">{iname(p, i)}</a>'
        for i in industries)
    return f'''
<footer>
  <div class="wrap">
    <div class="foot">
      <div>
        <a href="{R}" class="logo"><svg><use href="#velhtra-v"/></svg>VELHTRA</a>
        <p class="about" data-i18n="footer.about">{p.es["footer.about"]}</p>
      </div>
      <div><h4 data-i18n="nav.solutions">{p.es["nav.solutions"]}</h4>{inds}<a href="{R}soluciones/" data-i18n="footer.allSolutions">{p.es["footer.allSolutions"]}</a></div>
      <div><h4 data-i18n="footer.company">{p.es["footer.company"]}</h4><a href="{R}#proceso" data-i18n="nav.process">{p.es["nav.process"]}</a><a href="{R}#resultados" data-i18n="nav.results">{p.es["nav.results"]}</a><a href="{R}#nosotros" data-i18n="nav.about">{p.es["nav.about"]}</a><a href="{R}#academy">Velhtra Academy</a><a href="#contacto" data-i18n="nav.contact">{p.es["nav.contact"]}</a></div>
      <div><h4 data-i18n="footer.follow">{p.es["footer.follow"]}</h4><a href="https://www.linkedin.com/in/velhtra-ai-50679b44a/" target="_blank" rel="noopener">LinkedIn</a><a href="{R}">Instagram</a><a href="{R}">X</a></div>
    </div>
    <div class="bigword" aria-hidden="true">VELHTRA</div>
    <div class="legal"><span>© 2026 Velhtra</span><span data-i18n="footer.tagline">{p.es["footer.tagline"]}</span></div>
  </div>
</footer>

<script src="{R}js/i18n.js?v={ASSET_V}"></script>
<script src="{R}js/solutions-i18n.js?v={ASSET_V}"></script>
<script src="{R}js/modal.js?v={ASSET_V}"></script>
<script src="{R}js/form.js?v={ASSET_V}"></script>
<script src="{R}js/page.js?v={ASSET_V}"></script>
</body>
</html>
'''


def sol_video(R, sid):
    return (f'<button type="button" class="sol-video" data-sol-video="{R}assets/video/sol/{sid}.mp4" data-i18n-attr="aria-label:solvideo.play" aria-label="Ver el video">'
            f'<img src="{R}assets/video/sol/{sid}.jpg" alt="" loading="lazy" width="960" height="540">'
            f'<span class="video-play-pill"><span class="video-play-btn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>'
            f'<span class="video-play-label"><span data-i18n="solvideo.cta">Mirá cómo funciona</span> <span class="video-dur">{VIDEOS[sid]}</span></span></span></button>')


def sol_card(p, s, data_ind='', delay='', R=''):
    sid = s['id']
    feat = R and sid in VIDEOS
    k = lambda f: f'sol.{sid}.{f}'
    di = f' data-ind="{data_ind}"' if data_ind is not None else ''
    di += f' data-cat="{s["cat"]}"'
    body_open, body_close = ('<div class="sol-body">', f'</div>{sol_video(R, sid)}') if feat else ('', '')
    return f'''        <article class="card sol{' sol-feat' if feat else ''} rv{delay}" id="{sid}"{di}><div class="card-in">{body_open}
          <div class="sol-head"><div class="ico">{svg(s["icon"])}</div>{p.t(k("tag"), cls="tag")}</div>
          {p.t(k("title"), "h3")}
          {p.t(k("problem"), "p", "problem")}
          {p.t(k("text"), "p")}
          {p.t("card.how", "div", "sol-label")}
          <ol class="how">{p.t(k("s1"), "li")}{p.t(k("s2"), "li")}{p.t(k("s3"), "li")}</ol>
          <div class="measure">{p.t("card.measure", "span", "sol-label")}{p.t(k("measure"), "p")}</div>
          <button type="button" class="btn btn-ghost card-cta" data-open-demo data-demo-sol="{sid}"><span data-i18n="card.cta">{p.es["card.cta"]}</span> <span class="arr">→</span></button>{body_close}
        </div></article>
'''


def star_chat(p, sid):
    k = lambda f: f'sol.{sid}.{f}'
    return (f'<div class="star-chat">{p.t(k("q1"), "div", "star-q")}'
            f'<div class="star-a">{p.t(k("a1"))}{p.t(k("src"), "small")}</div>'
            f'{p.t(k("q2"), "div", "star-q")}{p.t(k("note"), "p", "star-note")}</div>')


def star_card(p, s):
    """Solución estrella: ocupa toda la fila, arriba del catálogo, con una conversación de ejemplo."""
    sid = s['id']
    k = lambda f: f'sol.{sid}.{f}'
    return f'''        <article class="card sol sol-feat sol-star rv" id="{sid}" data-ind="*" data-cat="{s["cat"]}"><div class="card-in"><div class="sol-body">
          <div class="sol-head"><div class="ico">{svg(s["icon"])}</div>{p.t(k("badge"), cls="star-badge")}</div>
          {p.t(k("title"), "h3")}
          {p.t(k("problem"), "p", "problem")}
          {p.t(k("text"), "p")}
          {p.t("card.how", "div", "sol-label")}
          <ol class="how">{p.t(k("s1"), "li")}{p.t(k("s2"), "li")}{p.t(k("s3"), "li")}</ol>
          <div class="measure">{p.t("card.measure", "span", "sol-label")}{p.t(k("measure"), "p")}</div>
          <button type="button" class="btn btn-primary card-cta" data-open-demo data-demo-sol="{sid}"><span data-i18n="card.cta">{p.es["card.cta"]}</span> <span class="arr">→</span></button></div>{star_chat(p, sid)}
        </div></article>
'''


def custom_card(p, delay=''):
    return f'''        <article class="card sol sol-custom rv{delay}" data-ind="*"><div class="card-in">
          <div class="sol-head"><div class="ico">{svg("code")}</div></div>
          {p.t("sol.custom.title", "h3")}
          {p.t("sol.custom.text", "p")}
          <button type="button" class="btn btn-primary card-cta" data-open-demo><span data-i18n="sol.custom.cta">{p.es["sol.custom.cta"]}</span> <span class="arr">→</span></button>
        </div></article>
'''


def crumbs(p, R, items):
    parts = []
    for href, key in items:
        if href:
            parts.append(f'<a href="{href}" data-i18n="{key}">{p.es[key]}</a>')
        else:
            parts.append(f'<span aria-current="page" data-i18n="{key}">{p.es[key]}</span>')
    return '<nav class="crumbs rv" aria-label="Breadcrumb">' + '<i>/</i>'.join(parts) + '</nav>'


# ---------- páginas ----------

def industry_tags(data):
    """Rubros en los que aparece cada solución al filtrar: su paquete principal más los extra que declara."""
    tags = {}
    for ind in data['industries']:
        for sid in ind['solutions']:
            tags.setdefault(sid, []).append(ind['id'])
    for sol in data['solutions']:
        for iid in sol.get('industries', []):
            if iid not in tags.setdefault(sol['id'], []):
                tags[sol['id']].append(iid)
    return tags


def catalog(p, data):
    R = '../'
    tags = industry_tags(data)

    def chip(group, value, key, href=''):
        on = value == 'all'
        h = f' data-href="{href}"' if href else ''
        return (f'<button type="button" data-filter-group="{group}" data-filter="{value}"{h} '
                f'class="{"on" if on else ""}" aria-pressed="{"true" if on else "false"}" data-i18n="{key}">{p.es[key]}</button>')

    rubro_chips = [chip('rubro', 'all', 'cat.all')] + [
        chip('rubro', ind['id'], f'ind.{ind["id"]}.name', ind['slug'] + '/') for ind in data['industries']]
    tipo_chips = [chip('tipo', 'all', 'cat.allTypes')] + [chip('tipo', c, f'type.{c}') for c in data['categories']]

    groups = ''.join(f'''
      <div class="sol-group" data-group="{x["cat"]}">
        <div class="cards cols-2" data-spotlight>
{star_card(p, x)}        </div>
      </div>
''' for x in data['solutions'] if x.get('star'))
    for c in data['categories']:
        sols = [x for x in data['solutions'] if x['cat'] == c and not x.get('star')]
        cards = ''.join(
            sol_card(p, x, '*' if x.get('all') else ' '.join(tags.get(x['id'], [])), f' d{n % 2}' if n % 2 else '', R)
            for n, x in enumerate(sols))
        groups += f'''
      <div class="sol-group" data-group="{c}" id="tipo-{c}">
        <div class="sol-group-head rv">
          {p.t(f"type.{c}", "h2")}
          {p.t(f"type.{c}.lead", "p", "sec-lead")}
        </div>
        <div class="cards cols-2" data-spotlight>
{cards}        </div>
      </div>
'''
    body = f'''
<main id="top">
  <section class="page-hero">
    <div class="wrap">
      {crumbs(p, R, [(R, "crumb.home"), (None, "crumb.solutions")])}
      <span class="eyebrow rv" data-i18n="cat.eyebrow">{p.es["cat.eyebrow"]}</span>
      <h1 class="rv d1" data-i18n="cat.title">{p.es["cat.title"]}</h1>
      <p class="sec-lead rv d2" data-i18n="cat.lead">{p.es["cat.lead"]}</p>
      <div class="filters rv d3">
        <div class="filter">
          {p.t("cat.rubroLabel", "span", "filter-label")}
          <div class="chips" role="group" data-i18n-attr="aria-label:cat.rubroLabel" aria-label="{attr(p.es["cat.rubroLabel"])}">
            {"".join(rubro_chips)}
          </div>
        </div>
        <div class="filter">
          {p.t("cat.tipoLabel", "span", "filter-label")}
          <div class="chips" role="group" data-i18n-attr="aria-label:cat.tipoLabel" aria-label="{attr(p.es["cat.tipoLabel"])}">
            {"".join(tipo_chips)}
          </div>
        </div>
        <a class="ind-link" id="indLink" href="#" hidden><span data-i18n="cat.seeIndustry">{p.es["cat.seeIndustry"]}</span> <span class="arr">→</span></a>
      </div>
    </div>
  </section>

  <section class="block" style="padding-top:24px" id="solGrid">
    <div class="wrap">{groups}
      <div class="cards cols-2 sol-custom-wrap" data-spotlight>
{custom_card(p)}      </div>
    </div>
  </section>
{final_cta(p, R)}</main>
'''
    return head(p, R, 'cat.metaTitle', 'cat.metaDesc', 'soluciones/') + header(p, R) + body + footer(p, R, data['industries'])


def industry(p, data, ind):
    R = '../../'
    iid = ind['id']
    k = lambda f: f'ind.{iid}.{f}'
    by_id = {s['id']: s for s in data['solutions']}
    pains = ''.join(
        f'<div class="pain rv d{n}"><span class="pain-n">0{n}</span>{p.t(k(f"p{n}t"), "h3")}{p.t(k(f"p{n}"), "p")}</div>'
        for n in (1, 2, 3))
    cards = ''.join(sol_card(p, by_id[sid], None, f' d{n % 2}' if n % 2 else '', R) for n, sid in enumerate(ind['solutions']))
    extra = [x for x in data['solutions'] if iid in x.get('industries', []) and x['id'] not in ind['solutions']]
    more_cards = ''.join(
        f'''        <article class="card rv{f' d{n % 3}' if n % 3 else ''}"><div class="card-in">
          <div class="ico">{svg(x["icon"])}</div>
          {p.t(f"sol.{x['id']}.title", "h3")}
          {p.t(f"sol.{x['id']}.short", "p")}
          <a href="{R}soluciones/#{x['id']}" class="more"><span data-i18n="card.more">{p.es["card.more"]}</span> <span class="arr">→</span></a>
        </div></article>
''' for n, x in enumerate(extra))
    more = f'''
  <section class="block" style="padding-top:40px">
    <div class="wrap">
      <span class="eyebrow rv" data-i18n="ind.moreEyebrow">{p.es["ind.moreEyebrow"]}</span>
      <h2 class="rv d1" data-i18n="ind.moreTitle">{p.es["ind.moreTitle"]}</h2>
      <div class="cards more-cards" data-spotlight>
{more_cards}      </div>
    </div>
  </section>
''' if extra else ''
    chat = ''.join(
        f'<div class="msg {side}" data-i18n="{k(f"chat{n}")}">{msg}</div>'
        for n, (side, msg) in enumerate(ind['es']['chat'], 1))
    others = ''.join(
        f'<a href="{R}soluciones/{o["slug"]}/" class="rubro" data-i18n="ind.{o["id"]}.name">{iname(p, o)}</a>'
        for o in data['industries'] if o['id'] != iid)
    faqs = ''.join(
        f'<details class="faq rv"><summary>{p.t(q, "span")}</summary>{p.t(a, "p")}</details>'
        for q, a in ((k('faqQ'), k('faqA')), ('faq.tools.q', 'faq.tools.a'),
                     ('faq.handoff.q', 'faq.handoff.a'), ('faq.time.q', 'faq.time.a')))
    body = f'''
<main id="top">
  <section class="page-hero">
    <div class="wrap">
      {crumbs(p, R, [(R, "crumb.home"), (R + "soluciones/", "crumb.solutions"), (None, k("name"))])}
      <span class="eyebrow rv" data-i18n="{k("name")}">{p.es[k("name")]}</span>
      <h1 class="rv d1" data-i18n="{k("title")}">{p.es[k("title")]}</h1>
      <p class="sec-lead rv d2" data-i18n="{k("lead")}">{p.es[k("lead")]}</p>
      <div class="cta-row rv d3">
        <button type="button" class="btn btn-primary" data-open-demo><span data-i18n="cta.demo">{p.es["cta.demo"]}</span> <span class="arr">→</span></button>
        <a href="{R}soluciones/" class="btn btn-ghost"><span data-i18n="footer.allSolutions">{p.es["footer.allSolutions"]}</span> <span class="arr">→</span></a>
      </div>
    </div>
  </section>

  <section class="block" style="padding-top:56px">
    <div class="wrap">
      <span class="eyebrow rv" data-i18n="ind.painsEyebrow">{p.es["ind.painsEyebrow"]}</span>
      <h2 class="rv d1" data-i18n="ind.painsTitle">{p.es["ind.painsTitle"]}</h2>
      <div class="pains">{pains}</div>
    </div>
  </section>

  <section class="block" style="padding-top:40px">
    <div class="wrap">
      <span class="eyebrow rv" data-i18n="ind.bundleEyebrow">{p.es["ind.bundleEyebrow"]}</span>
      <h2 class="rv d1" data-i18n="ind.bundleTitle">{p.es["ind.bundleTitle"]}</h2>
      <p class="sec-lead rv d2" data-i18n="ind.bundleLead">{p.es["ind.bundleLead"]}</p>
      <div class="cards cols-2" data-spotlight>
{cards}      </div>
    </div>
  </section>

{more}
  <section class="block" style="padding-top:40px">
    <div class="wrap chat-sec">
      <div>
        <span class="eyebrow rv" data-i18n="ind.chatEyebrow">{p.es["ind.chatEyebrow"]}</span>
        <h2 class="rv d1" data-i18n="ind.chatTitle">{p.es["ind.chatTitle"]}</h2>
        <ul class="ticks rv d2">{p.t("ind.chatB1", "li")}{p.t("ind.chatB2", "li")}{p.t("ind.chatB3", "li")}</ul>
      </div>
      <div class="chat rv d2" aria-hidden="true">
        <div class="chat-top"><span class="chat-av"><svg><use href="#velhtra-v"/></svg></span><span><b>VELHTRA</b><small data-i18n="ind.chatName">{p.es["ind.chatName"]}</small></span></div>
        <div class="chat-body">{chat}</div>
      </div>
      <p class="note chat-note" data-i18n="ind.chatNote">{p.es["ind.chatNote"]}</p>
    </div>
  </section>

  <section class="block" style="padding-top:40px">
    <div class="wrap faq-wrap">
      <div>
        <span class="eyebrow rv" data-i18n="ind.faqEyebrow">{p.es["ind.faqEyebrow"]}</span>
        <h2 class="rv d1" data-i18n="ind.faqTitle">{p.es["ind.faqTitle"]}</h2>
      </div>
      <div class="faqs">{faqs}</div>
    </div>
  </section>

  <section class="block" style="padding-top:0;padding-bottom:40px">
    <div class="wrap">
      <span class="eyebrow rv" data-i18n="ind.otherEyebrow">{p.es["ind.otherEyebrow"]}</span>
      <div class="rubros rv d1">{others}</div>
    </div>
  </section>
{final_cta(p, R)}</main>
'''
    return head(p, R, k('metaTitle'), k('metaDesc'), f'soluciones/{ind["slug"]}/') + header(p, R) + body + footer(p, R, data['industries'])


def i18n_js(es, en):
    dump = lambda d: json.dumps(d, ensure_ascii=False, indent=2, sort_keys=True)
    return ('// GENERADO por scripts/build_solutions.py a partir de content/soluciones.json. No editar a mano.\n'
            f'window.velhtraI18n.extend({{\n"es": {dump(es)},\n"en": {dump(en)}\n}});\n')


def sitemap(data):
    urls = [SITE, SITE + 'soluciones/'] + [f'{SITE}soluciones/{i["slug"]}/' for i in data['industries']]
    body = ''.join(f'  <url><loc>{u}</loc></url>\n' for u in urls)
    return f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{body}</urlset>\n'


def main():
    data = json.loads((ROOT / 'content/soluciones.json').read_text(encoding='utf-8'))
    es, en = build_dicts(data)

    # Textos generales (nav, footer, formulario) que viven en js/i18n.js
    base = (ROOT / 'js/i18n.js').read_text(encoding='utf-8')
    es_base = base.split('\n    en: {')[0]
    for key in re.findall(r"'([\w.]+)':", es_base):
        m = re.search(r"'" + re.escape(key) + r"':\s*'((?:[^'\\]|\\.)*)'", es_base)
        if m and key not in es:
            es[key] = m.group(1).replace("\\'", "'")

    p = Page(es)
    out = {
        'soluciones/index.html': catalog(p, data),
        'js/solutions-i18n.js': i18n_js(build_dicts(data)[0], en),
        'sitemap.xml': sitemap(data),
    }
    for ind in data['industries']:
        out[f'soluciones/{ind["slug"]}/index.html'] = industry(p, data, ind)

    for rel, text in out.items():
        path = ROOT / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding='utf-8')
        print('escrito', rel)


if __name__ == '__main__':
    main()
