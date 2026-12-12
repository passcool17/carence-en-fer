# Carence en fer : comprendre les signes

**Lien : https://passcool17.github.io/carence-en-fer/**
Dépôt : https://github.com/passcool17/carence-en-fer

Application web mobile (PWA) en français, éducative, sur la carence en fer et l’anémie ferriprive. **Application éducative : aucun conseil médical.** L’avertissement figure sur l’accueil, à la fin de chaque section et en bas de chaque page.

## Source d’inspiration (obligatoire)

- Post X de Doctors Overseas : https://x.com/DoctorsOverseas/status/2131768759786373221
- Texte : « Iron deficiency means the body's iron stores are too low. Iron is needed to make hemoglobin, the part of red blood cells that carries oxygen. If low iron reduces hemoglobin enough, it causes iron-deficiency anemia. »
- Vidéo enregistrée : `/workspace/iron-deficiency-2131768759786373221.mp4` (infographie « 7 POSSIBLE SIGNS OF IRON DEFICIENCY »). La section 3 reprend les 7 signes **dans le même ordre**, en grille 2 colonnes avec pastilles numérotées vertes et pictogrammes ronds au trait, comme l’infographie : 1 Fatigue, 2 Paupières intérieures pâles, 3 Chute de cheveux, 4 Ongles cassants, 5 Ongles en cuillère, 6 Fissures aux coins des lèvres, 7 Jambes sans repos.
- Pas de chanson, pas de lecteur audio, pas de fonction hors demande.

## État

Version **1.0.0** (12 déc. 2026). Modelée sur `effet-placebo` 1.1.0 (même architecture, même routeur, mêmes tests). HTML, CSS et JavaScript simples, sans build. Illustrations SVG dessinées pour l’app. Pensée pour le Galaxy S20 FE (412×915), aussi 915×412 et 1280×800. Mode sombre automatique. Hors ligne après la première visite. **En attente du test de Testeur QA.**

## Fonctions

- **8 sections** : 1 Carence en fer ou anémie ? · 2 Du fer à l’oxygène (schéma réserves → transferrine → globule rouge → oxygène) · 3 Les 7 signes du post (grille + fiches dépliables, étiquette « évocateur / peu spécifique ») · 4 Causes fréquentes · 5 Diagnostic sanguin (ferritine, hémoglobine, VGM, saturation de la transferrine) · 6 Alimentation et absorption · 7 Prise en charge et précautions · 8 Résumé.
- **Favoris** et **progression de lecture** (`localStorage`, préfixe `fer.`).
- **Recherche** sans accents (sections, lexique, sources), mots surlignés.
- **Lexique** de 23 termes, liés dans le texte (cibles ≥ 44 px, vérifiées par `elementFromPoint`).
- **Quiz** de 12 questions avec explications et sources.
- **Page Sources** : 20 références (titre, auteurs/organisme, année, type, sections, lien).
- PWA : manifeste, icônes 192/512/maskable, service worker versionné (cache `carence-en-fer-1.0.0`, anciens caches supprimés à l’activation, page en réseau d’abord). `VERSION` dans `js/app.js` **et** `sw.js`.

## Sources et vérification

Vérifié le 12 déc. 2026 : PubMed (E-utilities) pour chaque article (auteurs, revue, année, volume, pages, résumé) ; PDF officiels de l’OMS (ferritine 2020 : < 15 µg/L adulte, < 70 µg/L avec inflammation ; hémoglobine 2024 : < 130 g/L hommes, < 120 g/L femmes non enceintes, < 110 g/L grossesse 1er et 3e trimestres) ; fiche NIH ODS (mise à jour 4 sept. 2025, lue via une copie archivée car le site renvoie 403 aux robots) ; page NHLBI. **Aucune revue Cochrane.**

Choix de prudence : ongles cassants présentés comme peu spécifiques (aucune source solide trouvée qui les relie au fer ; les sources citent surtout la koïlonychie) ; café cité sans chiffre (le NHLBI cite le thé noir) ; chute de cheveux présentée comme un lien discuté (Trost 2006, Almohanna 2019).

Limite connue : PubMed, NCBI et NIH ODS affichent un contrôle anti-robot aux navigateurs automatisés ; `tests/liens.mjs` peut le signaler. Le lien X peut demander une connexion.

## Tests

- `node tests/e2e.mjs [URL] [--shots]` : 412×915 (8 sections, 7 signes dans l’ordre, schéma, citations, lexique, recherche sans accents, quiz 12/12, favoris et progression après rechargement, sources, cibles ≥ 44 px, `elementFromPoint`, manifeste, installabilité, service worker, hors ligne, mode sombre, console propre, 0 requête échouée), puis 915×412 et 1280×800. Captures dans `shots/` (ignoré par git).
- Serveur local : `python3 -m http.server 38517`. `npm install` une fois (ou lien `node_modules`).

## Suite possible

- Test de Testeur QA, puis carte dans le Portail PassCool.
- Illustrations par Atelier assets si Pascal le souhaite.
