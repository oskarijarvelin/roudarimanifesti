# Allekirjoittajabadget

Badget organisaatioille, jotka ovat allekirjoittaneet Roudarimanifestin. Käytettävissä sähköpostin allekirjoituksissa, kotisivuilla ja uutiskirjeissä.

## Tiedostot

| Tiedosto | Käyttö |
|---|---|
| `allekirjoittanut-tumma.svg` | Kotisivut (skaalautuu terävänä) |
| `allekirjoittanut-tumma.png` / `@2x.png` | Uutiskirjeet ja tummat taustat |
| `allekirjoittanut-vaalea.svg` | Kotisivut, vaalea tausta |
| `allekirjoittanut-vaalea.png` / `@2x.png` | Sähköpostin allekirjoitukset, uutiskirjeet |

Koko 600 × 190 px. Suosituskoko sähköpostin allekirjoituksessa: leveys 300 px (korkeus 95 px); uutiskirjeessä 450–600 px.

## Kotisivu (HTML)

```html
<a href="https://oskarijarvelin.github.io/roudarimanifesti/" target="_blank" rel="noopener">
  <img src="https://oskarijarvelin.github.io/roudarimanifesti/badget/allekirjoittanut-tumma.svg"
       alt="Roudarimanifesti: olemme sitoutuneet parempaan työhön" width="300" height="95" loading="lazy">
</a>
```

Vaihda `tumma` → `vaalea` vaaleilla sivuilla. SVG:n sijaan voit käyttää PNG:tä (muista `@2x` terävyyden vuoksi).

## Sähköpostin allekirjoitus

Useimmat sähköpostiohjelmat eivät tue SVG:tä. Käytä vaaleaa PNG:ää ja suoraa URL:ää (esim. Gmail: asetukset → allekirjoitus → kuvan lisäys URL:lla):

```
https://oskarijarvelin.github.io/roudarimanifesti/badget/allekirjoittanut-vaalea.png
```

Suosituskoko 300 × 95 px. Linkitä kuva manifestisivuun, jos ohjelmasi sallii sen.

## Uutiskirje

Käytä `@2x`-PNG:tä (600 × 190 px näytettynä 450–600 px levyisenä):

```html
<a href="https://oskarijarvelin.github.io/roudarimanifesti/">
  <img src="https://oskarijarvelin.github.io/roudarimanifesti/badget/allekirjoittanut-vaalea@2x.png"
       alt="Roudarimanifesti: olemme sitoutuneet parempaan työhön" width="600" height="190"
       style="display:block; max-width:100%; height:auto;">
</a>
```

## Ilme

- Tumma: sivuston tumma tausta (#0e1116), keltainen ROUDARI (#ffd60a), vaalea MANIFESTI (#e8e6e1)
- Vaalea: vaalea tausta (#fafaf8), tummennettu keltainen ROUDARI (#cc9400) kontrastin vuoksi, tumma MANIFESTI (#161a20)
