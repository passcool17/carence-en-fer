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

Version **1.3.1** (14 déc. 2026). En 1.3.1 (correctifs QA des liens) : hors ligne, « Ouvrir dans … » vers une appli jamais ouverte reste dans le tiroir avec un avis ; la cible d’un lien est remise en vue après la mise en page. En 1.3.0 : liens avec Effet placebo et Combat le rhume (voir plus bas), lien direct vers un signe (`#/section/signes/fatigue` ouvre et surligne la fiche Fatigue), cache `carence-en-fer-1.3.0`, garde contre un fichier vide au déploiement, un seul rechargement automatique quand une nouvelle version prend la main. En 1.2.1 (12 déc. 2026) (correctifs du test QA de la 1.2.0) : plus de texte « false » ou « null » dans le quiz (intro à la 1re visite, résultat sans nouveau record) ; interligne normal (1,65) dans tous les paragraphes, y compris l’encadré adolescents de la section 8 ; les mots du lexique restent cliquables et soulignés dans le texte, et chaque section a en bas une barre « Mots du lexique de cette section » avec des puces d’au moins 44 px qui ouvrent la définition ; renvois [n] jamais coupés ; espaces insécables françaises avant : ; ! ? » et après « ; diagramme de la section 5 limité en largeur en paysage et sur ordinateur ; note de la page Sources reformulée ; la recherche « AAP » trouve la source. En 1.2.0 : section 5, sous-partie « L’adolescence : croissance et début des règles » (autour de 13 ans, repères NIH 8 mg de 9 à 13 ans, 15 mg pour les filles de 14 à 18 ans) ; section 8, encadré « Enfants et adolescents : pas de supplément de fer sans prise de sang (ferritine et hémoglobine) ni avis d’un médecin ou d’un pharmacien », les raisons de vérifier avant, et des gestes alimentaires en attendant le bilan, avec un lien vers la section Alimentation ; Résumé mis à jour ; 2 sources (AAP 2026, Duggirala 2026) et 2 termes de lexique. En 1.1.0 : nouvelle section 5 « Menstruations et carence en fer » (9 sections), 4 termes de lexique, 2 questions de quiz sur les règles, 6 sources (CDC, ACOG, StatPearls, Mansour 2021, Percy 2017, Harvey 2005). Version 1.0.0 : première publication. Modelée sur `effet-placebo` 1.1.0 (même architecture, même routeur, mêmes tests). HTML, CSS et JavaScript simples, sans build. Illustrations SVG dessinées pour l’app. Pensée pour le Galaxy S20 FE (412×915), aussi 915×412 et 1280×800. Mode sombre automatique. Hors ligne après la première visite. **En attente du test de Testeur QA.**

## Fonctions

- **9 sections** : 1 Carence en fer ou anémie ? · 2 Du fer à l’oxygène (schéma réserves → transferrine → globule rouge → oxygène) · 3 Les 7 signes du post (grille + fiches dépliables, étiquette « évocateur / peu spécifique ») · 4 Causes fréquentes · 5 **Menstruations et carence en fer** (pertes de fer, saignements menstruels abondants, repères CDC/ACOG, besoins en fer NIH avec diagramme, quand consulter) · 6 Diagnostic sanguin (ferritine, hémoglobine, VGM, saturation de la transferrine) · 7 Alimentation et absorption · 8 Prise en charge et précautions · 9 Résumé.
- **Favoris** et **progression de lecture** (`localStorage`, préfixe `fer.`).
- **Recherche** sans accents (sections, lexique, sources), mots surlignés.
- **Lexique** de 29 termes, liés dans le texte (soulignés, cliquables) et repris en bas de chaque section dans une barre « Mots du lexique » (puces ≥ 44 px, sans chevauchement, vérifiées par `elementFromPoint`).
- **Quiz** de 12 questions avec explications et sources.
- **Page Sources** : 28 références (titre, auteurs/organisme, année, type, sections, lien).
- PWA : manifeste, icônes 192/512/maskable, service worker versionné (cache `carence-en-fer-1.3.0`, anciens caches supprimés à l’activation, page en réseau d’abord). `VERSION` dans `js/app.js` **et** `sw.js`.

## Liens avec les autres applis santé (depuis le 14 déc. 2026)

Les 3 applis santé (Effet placebo, Carence en fer, Combat le rhume) se renvoient l’une à l’autre par **5 liens sourcés** (FP1, FP2, CP1, CP2, FC1), décrits dans `liens.json` (même fichier dans les 3 dépôts, aussi dans le cache hors ligne).

- Sous chaque élément concerné, une section **« Liens avec les autres applis »** ouvre un tiroir (glisser vers le bas, Échap ou ✕ pour fermer) avec la raison du lien, son étiquette (fait établi, rapprochement pédagogique…), une note de prudence, les **sources** (PMID quand il y en a) et **« Ouvrir dans … »**. Petite vibration seulement après un geste ; animation désactivée si « réduire les animations » est actif.
- Le lien ouvre l’élément exact de l’autre appli (`#/<vue>/<élément>?de=<appli>&retour=<élément>`). Une pastille **« ← Retour à … »** reste dans la barre du haut et ramène à la section de liens d’origine.
- Pied de page commun « Les 3 applis santé » et, sur l’accueil, une petite constellation des 3 applis.
- Aucun nouveau conseil médical : chaque lien dit seulement ce que disent déjà les applis et leurs sources. Aucune source Cochrane qui contredirait les applis.
- Code : `js/liens.js` et `liens.css` (identiques dans les 3 dépôts). Test : `node tests/liens-applis.mjs [RACINE]` (les 3 applis servies côte à côte, par défaut http://127.0.0.1:38795/ ; ou https://passcool17.github.io/) : chaque lien dans les deux sens, pastille retour, tiroir, clair/sombre 412×915, paysage 915×412, mouvement réduit, hors ligne (y compris appli cible jamais ouverte : avis dans le tiroir), console propre.
- **En attente du test de Testeur QA.**

## Sources et vérification

Vérifié le 12 déc. 2026 : PubMed (E-utilities) pour chaque article (auteurs, revue, année, volume, pages, résumé) ; PDF officiels de l’OMS (ferritine 2020 : < 15 µg/L adulte, < 70 µg/L avec inflammation ; hémoglobine 2024 : < 130 g/L hommes, < 120 g/L femmes non enceintes, < 110 g/L grossesse 1er et 3e trimestres) ; fiche NIH ODS (mise à jour 4 sept. 2025, lue via une copie archivée car le site renvoie 403 aux robots) ; page NHLBI. **Aucune revue Cochrane.**

Section 5 : seuil de 80 mL, durée et volume d’un cycle normal (StatPearls, 2025), repères de règles abondantes (CDC, ACOG), « jusqu’à un tiers » (Mansour 2021), « plus de 20 % » (Percy 2017), 90 femmes et ferritine < 10 µg/L (Harvey 2005) et repères de 8 / 15 / 18 / 27 mg (NIH ODS) ont été relus dans les résumés ou les pages. Aucune quantité de fer perdue par millilitre n’est donnée : aucune source vérifiée n’a été retenue.

Adolescents (1.2.0) : les repères 8 mg (9–13 ans) et 15 mg (filles de 14–18 ans) viennent du tableau 1 de la fiche NIH ODS ; « besoins accrus par la croissance rapide et le début des règles » vient du résumé de Duggirala 2026 ; le rapport clinique de l’AAP (Pediatrics, juillet 2026, PMID 42324084) n’a été lu que par son résumé (texte intégral bloqué aux robots) : il sert de cadre (enfants et adolescents, pertes par règles abondantes), pas de citation précise. Les effets digestifs viennent du NHLBI et de MedlinePlus (constipation ou diarrhée fréquentes). Aucune source ne dit « souvent » pour une fréquence chiffrée : le texte dit « souvent » au sens des effets indésirables fréquents décrits par ces sources.

Choix de prudence : ongles cassants présentés comme peu spécifiques (aucune source solide trouvée qui les relie au fer ; les sources citent surtout la koïlonychie) ; café cité sans chiffre (le NHLBI cite le thé noir) ; chute de cheveux présentée comme un lien discuté (Trost 2006, Almohanna 2019).

Limite connue : PubMed, NCBI et NIH ODS affichent un contrôle anti-robot aux navigateurs automatisés ; `tests/liens.mjs` peut le signaler. Le lien X peut demander une connexion.

## Tests

- `node tests/e2e.mjs [URL] [--shots]` : 412×915 (9 sections, section 5 menstruations, 7 signes dans l’ordre, schéma, citations, lexique, recherche sans accents, quiz 12/12, favoris et progression après rechargement, sources, cibles ≥ 44 px, `elementFromPoint`, correctifs 1.2.1 (pas de « false » dans le quiz, interligne ≤ 32 px, puces du lexique, renvois [n], espaces insécables, diagramme en paysage, recherche « AAP »), manifeste, installabilité, service worker, hors ligne, mode sombre, console propre, 0 requête échouée), puis 915×412 et 1280×800. Captures dans `shots/` (ignoré par git).
- Serveur local : `python3 -m http.server 38517`. `npm install` une fois (ou lien `node_modules`).

## Suite possible

- Test de Testeur QA, puis carte dans le Portail PassCool.
- Illustrations par Atelier assets si Pascal le souhaite.
