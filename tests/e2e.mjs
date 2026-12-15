// Test Playwright 412x915. Usage : node tests/e2e.mjs [URL de base] [--shots]   (défaut : serveur local à lancer soi-même)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
const BASE = (process.argv.find((a) => /^https?:/.test(a)) || 'http://localhost:38517/').replace(/\/?$/, '/');
const SHOTS = '/workspace/apps/carence-en-fer/shots';
const live = !/localhost|127\.0\.0\.1/.test(BASE);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-CA' });
const page = await ctx.newPage();
const errs = []; let pass = 0, fail = 0;
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errs.push(m.text()); });
page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
page.on('requestfailed', (r) => { if (!/ERR_INTERNET_DISCONNECTED/.test(r.failure()?.errorText || '')) errs.push('REQFAIL ' + r.url() + ' ' + (r.failure()?.errorText || '')); });
page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASE)) errs.push(`HTTP ${r.status()} ${r.url()}`); });
const ok = (c, msg) => { if (c) { pass++; } else { fail++; console.log('  ✗ ' + msg); } };
const go = async (h = '') => { await page.goto('about:blank'); await page.goto(BASE + h); await page.waitForSelector('#h1'); };

// 1. accueil
await go();
ok(await page.locator('html').getAttribute('lang') === 'fr', 'lang=fr');
ok(await page.locator('h1').count() === 1, 'un seul h1 (accueil)');
ok(await page.locator('ol.cards .card').count() === 9, '9 cartes de sections');
ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'pas de défilement horizontal');
ok(((await page.locator('.rappel').innerText()).replace(/[\u00a0\u202f]/g, ' ')).includes('ne remplace pas'), 'rappel « pas un avis médical » sur l’accueil');
ok(((await page.locator('#pg-count').innerText()).replace(/[\u00a0\u202f]/g, ' ')).startsWith('0 section sur 9'), 'progression : 0 section sur 9 au départ');

ok(((await page.locator('.rappel').innerText()).replace(/[\u00a0\u202f]/g, ' ')).includes('Application éducative : aucun conseil médical'), 'accueil : avertissement exact');
ok(((await page.locator('footer.foot').innerText()).replace(/[\u00a0\u202f]/g, ' ')).includes('aucun conseil médical'), 'pied de page : avertissement');
ok(await page.locator('audio').count() === 0, 'pas de lecteur audio');

// 2. chaque section
const ids = await page.$$eval('ol.cards .card', (a) => a.map((x) => x.getAttribute('href').split('/').pop()));
const srcIds = await page.evaluate(async () => (await import('./js/sources.js')).SOURCES.map((s) => s.id));
for (const id of ids) {
  await go('#/section/' + id);
  ok(await page.locator('h1').count() === 1, `${id}: un h1`);
  ok(((await page.locator('.rappel').innerText()).replace(/[\u00a0\u202f]/g, ' ')).includes('Application éducative : aucun conseil médical'), `${id}: rappel en fin de section`);
  ok(await page.locator('.fiche-src .src-chips li').count() >= 1, `${id}: sources de la section`);
  const levels = await page.$$eval('main h1,main h2,main h3,main h4', (a) => a.map((x) => +x.tagName[1]));
  ok(levels.every((l, i) => i === 0 || l <= levels[i - 1] + 1), `${id}: niveaux de titres sans saut`);
  const hrefs = await page.$$eval('a.cite', (a) => a.map((x) => x.getAttribute('href').split('/').pop()));
  ok(hrefs.every((h) => srcIds.includes(h)), `${id}: toutes les citations pointent vers une source`);
  ok(hrefs.length >= 3, `${id}: citations dans le texte (${hrefs.length})`);
}
// les 7 signes du post, dans l'ordre
await go('#/section/signes');
const SIGNES = ['Fatigue', 'Paupières intérieures pâles', 'Chute de cheveux', 'Ongles cassants', 'Ongles en cuillère', 'Fissures aux coins des lèvres', 'Jambes sans repos'];
const tiles = await page.$$eval('.sign-grid .sign-l', (a) => a.map((x) => x.textContent.replace(/[\u00a0\u202f]/g, ' ')));
ok(JSON.stringify(tiles) === JSON.stringify(SIGNES), '7 signes dans l’ordre du post : ' + tiles.join(' | '));
ok(await page.locator('.sign-grid svg.sign-ico').count() === 7, '7 pictogrammes SVG');
ok(await page.locator('.acc.signs details').count() === 7, '7 fiches dépliables');
await page.locator('.sign-tile').nth(4).click();
ok(await page.locator('#sig-cuillere[open]').count() === 1, 'toucher un signe ouvre sa fiche');
ok(((await page.locator('#sig-cuillere').innerText()).replace(/[\u00a0\u202f]/g, ' ')).includes('koïlonychie'), 'fiche ongles en cuillère : koïlonychie');
await go('#/section/fer-oxygene');
ok(await page.locator('figure.schema svg[role=img] title').count() === 1, 'schéma fer → hémoglobine → oxygène');
await go('#/section/diagnostic');
const marq = (await page.$$eval('.acc summary', (a) => a.map((x) => x.textContent.replace(/[\u00a0\u202f]/g, ' ')))).join(' ');
for (const need of ['Ferritine', 'Hémoglobine', 'VGM', 'Saturation de la transferrine']) ok(marq.includes(need), 'diagnostic : ' + need);
// v1.2.0 : adolescence et règle sur les suppléments
await go('#/section/menstruations');
const ad = (await page.locator('#main').innerText()).replace(/[\u00a0\u202f]/g, ' ');
for (const need of ['L’adolescence : croissance et début des règles', '13 ans', 'poussée de croissance', '9 à 13 ans', '8 mg', '14 à 18 ans', '15 mg', 'Application éducative : aucun conseil médical']) ok(ad.includes(need), 'section 5 adolescence : ' + need);
await page.getByRole('link', { name: /règle pour les enfants et les adolescents/ }).click();
await page.waitForFunction(() => document.querySelector('#h1')?.textContent.replace(/[\u00a0\u202f]/g, ' ') === 'Prise en charge et précautions');
ok(page.url().includes('#/section/prise-en-charge'), 'lien de la section 5 vers Prise en charge');
const pc = (await page.locator('#main').innerText()).replace(/[\u00a0\u202f]/g, ' ');
for (const need of ['Enfants et adolescents : la règle à retenir', 'Pas de supplément de fer chez un enfant ou un adolescent sans prise de sang (ferritine et hémoglobine) et sans l’avis d’un médecin ou d’un pharmacien', 'Effets digestifs', 'constipation', 'passer inaperçue', 'Risque d’excès', 'En attendant le bilan', 'vitamine C', 'produits laitiers', 'thé noir', 'Application éducative : aucun conseil médical']) ok(pc.includes(need), 'section 8 règle ados : ' + need);
ok(await page.locator('.note').filter({ hasText: 'Pas de supplément de fer chez un enfant' }).count() === 1, 'règle mise en évidence (encadré)');
await page.getByRole('link', { name: /Voir la section Alimentation/ }).click();
await page.waitForFunction(() => document.querySelector('#h1')?.textContent.replace(/[\u00a0\u202f]/g, ' ') === 'Alimentation et absorption');
ok(page.url().includes('#/section/alimentation'), 'lien vers la section Alimentation');
await go('#/section/resume');
ok(((await page.locator('#main').innerText()).replace(/[\u00a0\u202f]/g, ' ')).includes('pas de supplément de fer sans prise de sang'), 'résumé : règle ados mentionnée');
await go('#/lexique');
ok(await page.locator('#lex-adolescence').count() === 1 && await page.locator('#lex-supplement').count() === 1, 'lexique : adolescence et supplément de fer');

await go('#/');
const titres = await page.$$eval('ol.cards .card strong', (a) => a.map((x) => x.textContent.replace(/[\u00a0\u202f]/g, ' ')));
ok(titres.length === 9, '9 sections : ' + titres.join(' | '));
ok(titres[3] === 'Causes fréquentes' && titres[4] === 'Menstruations et carence en fer' && titres[5] === 'Diagnostic sanguin' && titres[8] === 'Résumé', 'section 5 = Menstruations, juste après Causes : ' + titres.join(' | '));

// section 5 : menstruations
await go('#/section/menstruations');
const m5 = (await page.locator('#main').innerText()).replace(/[\u00a0\u202f]/g, ' ');
for (const need of ['ménorragie', 'saignements menstruels abondants', '80 mL', '18 mg', '7 jours', 'pièce de 25 cents', 'Quand consulter', 'Application éducative : aucun conseil médical']) ok(m5.includes(need), 'section 5 contient : ' + need);
ok(await page.locator('figure.schema svg[role=img] title').count() === 1, 'section 5 : diagramme des besoins en fer');
ok(await page.locator('.fiche-src .src-chips li').count() >= 6, 'section 5 : sources liées');
ok(await page.locator('button.gloss').count() >= 2, 'section 5 : termes du lexique liés');
await go('#/section/signes');
ok(await page.locator('.sign-grid li').count() === 7, 'les 7 signes toujours intacts');


// 3. lexique lié depuis le texte
await go('#/section/signes');
const gl = page.locator('button.gloss').first();
ok(await gl.count() === 1, 'termes du lexique liés dans le texte');
await gl.click();
ok(await page.locator('dialog#gloss[open]').count() === 1, 'définition ouverte');
ok(((await page.locator('#gloss-d').innerText()).replace(/[\u00a0\u202f]/g, ' ')).length > 20, 'définition non vide');
await page.keyboard.press('Escape');
ok(await page.locator('dialog#gloss[open]').count() === 0, 'définition fermée (Échap)');
await go('#/lexique');
const nLex = await page.locator('.lex-item').count();
ok(nLex >= 20, `lexique : ${nLex} termes`);
await page.fill('#lq', 'ferritine');
ok(await page.locator('.lex-item:not([hidden])').count() >= 1, 'filtre du lexique');
await go('#/lexique/ferritine');
ok(await page.locator('#lex-ferritine.hl').count() === 1, 'lien direct vers un terme');

// 4. recherche (sans accents)
await go('#/recherche?q=ferritine');
ok(await page.locator('.hit').count() >= 3, 'recherche : résultats pour « ferritine »');
await page.fill('#sq', 'hemoglobine');
await page.waitForTimeout(300);
ok(await page.locator('.hit').count() >= 2, 'recherche sans accent : « hemoglobine » trouve « hémoglobine »');
await page.fill('#sq', 'Ecole');
await page.fill('#sq', 'cheilite perleche');
await page.waitForTimeout(300);
ok(await page.locator('.hit').count() >= 2, 'recherche : « cheilite perleche » sans accents');
for (const q of ['menstruations', 'menorragies', 'regles abondantes', 'reglés']) { await page.fill('#sq', q); await page.waitForTimeout(300); const hrefs = await page.$$eval('.hit', (a) => a.map((x) => x.getAttribute('href'))); ok(hrefs.some((h) => h.includes('menstruations') || h.includes('lexique/sma') || h.includes('lexique/menstruations')), 'recherche « ' + q + ' » trouve les menstruations : ' + hrefs.slice(0, 4).join(',')); }
for (const [q, want] of [['adolescent', 'menstruations'], ['13 ans', 'menstruations'], ['pharmacien', 'prise-en-charge']]) { await page.fill('#sq', q); await page.waitForTimeout(300); const hrefs = await page.$$eval('.hit', (a) => a.map((x) => x.getAttribute('href'))); ok(hrefs.some((h) => h.includes(want)), 'recherche « ' + q + ' » trouve ' + want + ' : ' + hrefs.slice(0, 4).join(',')); }
await page.fill('#sq', 'zzzzqq');
await page.waitForTimeout(300);
ok(await page.locator('.empty').count() === 1, 'recherche : état vide');
await go('#/');
await page.fill('#hq', 'ongles'); await page.keyboard.press('Enter');
await page.waitForSelector('.hit');
ok(page.url().includes('recherche?q=ongles'), 'recherche depuis l’accueil');

// 5. quiz
const quiz = await page.evaluate(async () => (await import('./js/quiz.js')).QUIZ);
ok(quiz.length === 12, 'quiz : 12 questions');
ok(quiz.filter((q) => /règles|menstru/i.test(q.q + q.e)).length >= 2, 'quiz : au moins 2 questions sur les règles');
ok(quiz.every((q) => (q.s || []).length >= 1), 'quiz : chaque question cite au moins une source');
await go('#/quiz');
await page.evaluate(() => localStorage.removeItem('fer.quizBest'));
await page.click('text=Commencer le quiz');
for (let i = 0; i < quiz.length; i++) {
  await page.locator('.opt input').nth(quiz[i].a).check();
  await page.click('button[type=submit]');
  ok(await page.locator('.feedback .ok').count() === 1, `quiz Q${i + 1} : bonne réponse reconnue`);
  ok(((await page.locator('.feedback').innerText()).replace(/[\u00a0\u202f]/g, ' ')).length > 40, `quiz Q${i + 1} : explication`);
  await page.click('button[type=submit]');
}
ok(((await page.locator('.score').innerText()).replace(/[\u00a0\u202f]/g, ' ')).startsWith('12 sur 12'), 'quiz : score 12/12');
await go('#/quiz');
ok(((await page.locator('.best').innerText()).replace(/[\u00a0\u202f]/g, ' ')).includes('12 sur 12'), 'quiz : meilleur score gardé après rechargement');
await page.click('text=Commencer le quiz');
await page.locator('.opt input').nth((quiz[0].a + 1) % 4).check(); await page.click('button[type=submit]');
ok(await page.locator('.feedback .ko').count() === 1 && await page.locator('.opt.good').count() === 1, 'quiz : mauvaise réponse corrigée');

// 6. favoris et progression
await page.evaluate(() => { localStorage.removeItem('fer.read'); localStorage.removeItem('fer.fav'); localStorage.removeItem('fer.last'); });
await go('#/section/signes');
await page.click('#fav-btn');
ok(await page.locator('#fav-btn[aria-pressed="true"]').count() === 1, 'favori : bouton activé');
await page.click('#read-btn');
ok(await page.locator('#read-btn[aria-pressed="true"]').count() === 1, 'lecture : « Lue » activé');
await page.reload(); await page.waitForSelector('#h1');
ok(await page.locator('#fav-btn[aria-pressed="true"]').count() === 1 && await page.locator('#read-btn[aria-pressed="true"]').count() === 1, 'favori et lecture gardés après rechargement');
await go();
ok(await page.locator('#favs .card').count() === 1, 'accueil : section « Mes favoris »');
ok(((await page.locator('#pg-count').innerText()).replace(/[\u00a0\u202f]/g, ' ')).startsWith('1 section sur 9'), 'accueil : progression 1 sur 9');
ok(((await page.locator('.cards .card').nth(2).innerText()).replace(/[\u00a0\u202f]/g, ' ')).includes('Lue'), 'carte marquée « Lue »');
// lecture automatique : atteindre le bas de la section la marque comme lue
await go('#/section/definition');
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(500);
ok(await page.locator('#read-btn[aria-pressed="true"]').count() === 1, 'lecture automatique en bas de page');
await go();
ok(((await page.locator('#pg-count').innerText()).replace(/[\u00a0\u202f]/g, ' ')).startsWith('2 sections sur 9'), 'accueil : progression 2 sur 9');
await page.click('#pg-reset');
ok(((await page.locator('#pg-count').innerText()).replace(/[\u00a0\u202f]/g, ' ')).startsWith('0 section sur 9'), 'progression remise à zéro');
await page.evaluate(() => localStorage.removeItem('fer.fav'));

// 7. sources : tableau
await go('#/sources');
const nRows = await page.locator('.src-table tbody tr').count();
ok(nRows === srcIds.length, `sources : ${nRows} lignes`);
ok(await page.locator('.src-table tbody tr:not(:has(.sec-chips li))').count() === 0, 'chaque source liée à une section');
ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'sources : lisible à 412 px sans défilement horizontal');
await go('#/sources/ods');
ok(await page.locator('#src-ods.hl').count() === 1, 'lien direct vers une source');
const ext = await page.$$eval('.src-table td.c-l a', (a) => a.map((x) => x.href));
ok(ext.length === srcIds.length, 'sources : un lien cliquable par ligne');
const secLinks = await page.$$eval('.src-table .sec-chips a', (a) => a.length);
ok(secLinks >= 25, `sources : ${secLinks} liens vers des sections`);

// 7b. pas d’astérisques bruts (*italique* / **gras**) dans les pages rendues
{
  const routes = ['', ...ids.map((id) => `#/section/${id}`), '#/lexique', '#/quiz', '#/sources', '#/recherche?q=fer'];
  for (const r of routes) {
    await go(r);
    await page.$$eval('details', (ds) => ds.forEach((d) => { d.open = true; }));
    const leftover = await page.$eval('#main', (el) => {
      const t = el.innerText;
      const i = t.indexOf('*');
      return i < 0 ? '' : t.slice(Math.max(0, i - 24), i + 24).replace(/\s+/g, ' ');
    });
    ok(!leftover, `${r || 'accueil'} : pas d’astérisque brut` + (leftover ? ` (« ${leftover} »)` : ''));
  }
}

// 8. cibles tactiles >= 44 px
const small = [];
for (const [route, sel] of [['', '.btn,.card,.tile,.tabs a,.brand,input[type=search]'], ['#/section/signes', '.btn,.src-chips a,.crumb a,.tabs a,button.lexchip,a.cite,summary,.sign-tile'], ['#/section/diagnostic', 'summary,.btn'], ['#/sources', '.sec-chips a,.src-table a.url,.c-t a'], ['#/recherche?q=fer', '.hit']]) {
  await go(route);
  const r = await page.$$eval(sel, (els) => els.filter((e) => e.offsetParent).map((e) => { const b = e.getBoundingClientRect(); return { s: e.className || e.tagName, w: Math.round(b.width), h: Math.round(b.height) }; }).filter((x) => x.h < 44 || x.w < 44));
  r.forEach((x) => small.push(`${route} ${x.s} ${x.w}x${x.h}`));
}
ok(small.length === 0, 'cibles tactiles >= 44 px : ' + small.slice(0, 5).join(' | '));

// 8b. le centre de chaque gloss / citation appartient à l’élément (toutes les fiches)
const miss = [];
for (const id of ids) {
  await go('#/section/' + id);
  await page.$$eval('details', (ds) => ds.forEach((d) => { d.open = true; }));
  if (!(await page.locator('.lexbar button.lexchip').count())) miss.push(id + ' : barre « Mots du lexique » absente');
  const n = await page.locator('button.gloss, a.cite').count();
  for (let i = 0; i < n; i++) {
    const loc = page.locator('button.gloss, a.cite').nth(i);
    await loc.evaluate((e) => {
      const header = 64, footer = 88;
      const b0 = e.getBoundingClientRect();
      const cy = b0.top + b0.height / 2;
      const mid = header + (innerHeight - footer - header) / 2;
      if (cy < header || cy > innerHeight - footer) window.scrollBy(0, cy - mid);
    });
    const r = await loc.evaluate((e) => {
      const b = e.getBoundingClientRect();
      const x = b.left + b.width / 2, y = b.top + b.height / 2;
      const top = document.elementFromPoint(x, y);
      return { ok: !!(top && (top === e || e.contains(top))), t: (e.textContent || '').trim().slice(0, 40), w: +b.width.toFixed(2), h: +b.height.toFixed(2), cls: e.className, hit: top ? ((top.className || '') + ' ' + top.tagName).trim() : 'null' };
    });
    if (!r.ok) miss.push(`${id} «${r.t}» ${r.w}x${r.h} -> ${r.hit}`);
    if (/lexchip/.test(r.cls) && (r.w < 44 || r.h < 44)) miss.push(`${id} «${r.t}» ${r.cls} ${r.w}x${r.h} < 44`);
  }
}
ok(miss.length === 0, 'elementFromPoint au centre = l’élément : ' + miss.slice(0, 6).join(' | '));

// 9. manifeste + installabilité
const mres = await page.request.get(BASE + 'manifest.webmanifest'); const man = await mres.json();
ok(mres.status() === 200 && man.display === 'standalone' && man.lang === 'fr' && man.name && man.short_name, 'manifeste : champs de base');
ok(man.icons.some((i) => i.sizes === '192x192') && man.icons.some((i) => i.sizes === '512x512') && man.icons.some((i) => i.purpose === 'maskable'), 'manifeste : icônes 192, 512, maskable');
for (const i of man.icons) { const r = await page.request.get(new URL(i.src, BASE + 'manifest.webmanifest').href); ok(r.status() === 200, 'icône ' + i.src); }
ok(new URL(man.start_url, BASE).href.startsWith(new URL(man.scope, BASE).href), 'start_url dans le scope');
{
  const tmp = fs.mkdtempSync('/tmp/fer-pw-');
  const pc = await chromium.launchPersistentContext(tmp, { executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'], viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true });
  const pp = pc.pages()[0] || await pc.newPage();
  await pp.goto(BASE); await pp.waitForSelector('#h1'); await pp.evaluate(() => navigator.serviceWorker.ready);
  const cdp = await pc.newCDPSession(pp);
  const inst = await cdp.send('Page.getInstallabilityErrors');
  ok(inst.installabilityErrors.length === 0, 'installable (aucune erreur Chrome) : ' + JSON.stringify(inst.installabilityErrors));
  const pm = await cdp.send('Page.getAppManifest');
  ok(!pm.errors?.length, 'manifeste sans erreur : ' + JSON.stringify(pm.errors));
  await pc.close(); fs.rmSync(tmp, { recursive: true, force: true });
}

// 10. service worker + hors ligne
await go();
await page.evaluate(() => navigator.serviceWorker.ready);
await page.reload(); await page.waitForSelector('#h1');
const sw = await page.evaluate(async () => ({ ctrl: !!navigator.serviceWorker.controller, keys: await caches.keys() }));
ok(sw.ctrl, 'service worker actif et contrôle la page');
ok(sw.keys.length === 1 && /^carence-en-fer-\d+\.\d+\.\d+/.test(sw.keys[0]), 'cache versionné : ' + sw.keys);
await ctx.setOffline(true);
await page.reload(); await page.waitForSelector('#h1');
ok(await page.locator('ol.cards .card').count() === 9, 'hors ligne : l’accueil se charge');
await page.goto(BASE + '#/section/signes'); await page.waitForSelector('#h1');
ok(((await page.locator('h1').innerText()).replace(/[\u00a0\u202f]/g, ' ')) === 'Les 7 signes du post', 'hors ligne : une section s’ouvre');
await page.goto(BASE + '#/sources'); await page.waitForSelector('.src-table');
ok(await page.locator('.src-table tbody tr').count() === srcIds.length, 'hors ligne : tableau des sources');
await page.goto(BASE + '#/quiz'); await page.waitForSelector('text=Commencer le quiz');
ok(true, 'hors ligne : quiz');
await ctx.setOffline(false);

// 11. mode sombre + captures + autres formats
await page.emulateMedia({ colorScheme: 'dark' }); await go();
const bgDark = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
await page.emulateMedia({ colorScheme: 'light' }); await go();
const bgLight = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
ok(bgDark !== bgLight, 'mode sombre automatique (' + bgLight + ' / ' + bgDark + ')');
const tag = live ? 'live' : 'local';
const shot = (pg, n) => pg.screenshot({ path: path.join(SHOTS, n + '-' + tag + '.png') });
if (process.argv.includes('--shots')) {
  fs.mkdirSync(SHOTS, { recursive: true });
  await go(); await shot(page, '01-accueil-412x915');
  await go('#/section/signes'); await page.locator('.sign-grid').scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -70)); await shot(page, '02-signes-412x915');
  await page.locator('.sign-tile').nth(6).click(); await page.waitForTimeout(200); await page.evaluate(() => window.scrollBy(0, -70)); await shot(page, '03-signe7-412x915');
  await go('#/section/fer-oxygene'); await page.locator('figure.schema').scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -80)); await shot(page, '04-schema-412x915');
  await go('#/section/menstruations'); await page.evaluate(() => window.scrollTo(0, 0)); await shot(page, '11-menstruations-412x915');
  await page.locator('figure.schema').scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -80)); await shot(page, '12-menstruations-besoins-412x915');
  await go('#/section/menstruations'); await page.getByText('L’adolescence : croissance et début des règles').scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -70)); await shot(page, '13-adolescence-412x915');
  await go('#/section/prise-en-charge'); await page.getByText('Enfants et adolescents : la règle à retenir').scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -70)); await shot(page, '14-regle-ados-412x915');
  await go('#/quiz'); await page.click('text=Commencer le quiz'); await page.locator('.opt input').nth(quiz[0].a).check(); await page.click('button[type=submit]'); await shot(page, '05-quiz-412x915');
  await go('#/sources'); await page.locator('.src-table tbody tr').nth(0).scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -60)); await shot(page, '06-sources-412x915');
  await page.emulateMedia({ colorScheme: 'dark' });
  await go(); await shot(page, '07-accueil-sombre-412x915');
  await go('#/section/signes'); await page.locator('.sign-grid').scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -70)); await shot(page, '08-signes-sombre-412x915');
  await page.emulateMedia({ colorScheme: 'light' });
}
for (const [w, hgt, nm] of [[915, 412, 'paysage'], [1280, 800, 'bureau']]) {
  const c2 = await browser.newContext({ viewport: { width: w, height: hgt }, deviceScaleFactor: 1, isMobile: w < 1000, hasTouch: w < 1000, locale: 'fr-CA' });
  const p2 = await c2.newPage(); const e2 = [];
  p2.on('console', (m) => { if (['error', 'warning'].includes(m.type())) e2.push(m.text()); });
  p2.on('pageerror', (e) => e2.push(e.message));
  p2.on('requestfailed', (r) => e2.push('FAIL ' + r.url()));
  for (const r of ['', '#/section/signes', '#/quiz', '#/sources']) {
    await p2.goto(BASE + r); await p2.waitForSelector('#h1');
    ok(await p2.evaluate(() => document.documentElement.scrollWidth <= innerWidth), nm + ' ' + w + 'x' + hgt + ' ' + (r || 'accueil') + ' : pas de défilement horizontal');
  }
  if (process.argv.includes('--shots')) {
    await p2.goto(BASE); await p2.waitForSelector('#h1'); await shot(p2, '09-accueil-' + nm + '-' + w + 'x' + hgt);
    await p2.goto(BASE + '#/section/signes'); await p2.waitForSelector('.sign-grid'); await p2.locator('.sign-grid').scrollIntoViewIfNeeded(); await shot(p2, '10-signes-' + nm + '-' + w + 'x' + hgt);
  }
  ok(e2.length === 0, nm + ' : console propre et 0 requête échouée : ' + e2.slice(0, 3).join(' | '));
  await c2.close();
}

// 13. correctifs v1.2.1
{
  const hasFalse = async () => page.evaluate(() => /\bfalse\b/.test(document.querySelector('#main').textContent));
  // P2 #1 : pas de « false » littéral
  await page.goto('about:blank'); await page.goto(BASE + '#/quiz'); await page.evaluate(() => localStorage.removeItem('fer.quizBest'));
  await go('#/quiz');
  ok(!(await hasFalse()), 'quiz : pas de « false » à l’intro (1re visite)');
  await page.evaluate(() => localStorage.setItem('fer.quizBest', '12'));
  await page.click('text=Commencer le quiz');
  for (let i = 0; i < quiz.length; i++) {
    await page.locator('.opt input').nth((quiz[i].a + 1) % 4).check();
    await page.click('button[type=submit]'); await page.click('button[type=submit]');
  }
  ok(((await page.locator('.score').innerText()).replace(/[\u00a0\u202f]/g, ' ')).startsWith('0 sur 12'), 'quiz : score 0/12 (pas un nouveau record)');
  ok(await page.locator('.best').count() === 0 && !(await hasFalse()), 'quiz : pas de « false » au résultat sans nouveau record');
  await page.evaluate(() => localStorage.setItem('fer.quizBest', '12'));
  await go('#/quiz');
  ok(((await page.locator('.best').innerText()).replace(/[\u00a0\u202f]/g, ' ')).includes('12 sur 12') && !(await hasFalse()), 'quiz : meilleur score affiché, sans « false »');
  await page.evaluate(() => localStorage.removeItem('fer.quizBest'));

  // P2 #2 : interligne normal + lexique accessible
  const lineGaps = (sel) => page.$$eval(sel, (els) => els.map((e) => {
    const rg = document.createRange(); rg.selectNodeContents(e);
    const tops = [...new Set([...rg.getClientRects()].filter((r) => r.width > 0 && r.height > 0 && r.height < 40).map((r) => Math.round(r.top)))].sort((a, b) => a - b);
    let g = 0; for (let i = 1; i < tops.length; i++) g = Math.max(g, tops[i] - tops[i - 1]);
    return { g, lh: getComputedStyle(e).lineHeight, t: e.innerText.slice(0, 30) };
  }));
  const gaps = []; const lhBad = [];
  for (const id of ids) {
    await go('#/section/' + id);
    await page.$$eval('details', (ds) => ds.forEach((d) => { d.open = true; }));
    const r = await lineGaps('.prose p:not(.sign-card p), .prose li:not(.sign-grid li):not(.sign-grid li *), .note p, .acc-body p, .kcard p, .duo-list li');
    r.forEach((x) => { if (x.g > 36) gaps.push(id + ' ' + x.g + 'px « ' + x.t + ' »'); if (parseFloat(x.lh) > 32) lhBad.push(id + ' ' + x.lh); });
  }
  ok(gaps.length === 0, 'interligne des paragraphes <= 32 px : ' + gaps.slice(0, 4).join(' | '));
  ok(lhBad.length === 0, 'line-height calculé <= 32 px : ' + lhBad.slice(0, 4).join(' | '));
  await go('#/section/prise-en-charge');
  const callout = await page.evaluate(() => {
    const hd = [...document.querySelectorAll('main *')].find((e) => e.children.length === 0 && e.textContent.replace(/[\u00a0\u202f]/g, ' ').includes('Enfants et adolescents : la règle à retenir'));
    const box = hd.closest('.note, aside, .acc-body, details') || hd.parentElement;
    const ps = [...box.querySelectorAll('p')];
    return ps.map((e) => { const rg = document.createRange(); rg.selectNodeContents(e); const tops = [...new Set([...rg.getClientRects()].filter((r) => r.width > 0 && r.height > 0).map((r) => Math.round(r.top)))].sort((a, b) => a - b); let g = 0; for (let i = 1; i < tops.length; i++) g = Math.max(g, tops[i] - tops[i - 1]); return { g, lh: getComputedStyle(e).lineHeight, gloss: e.querySelectorAll('button.gloss').length }; });
  });
  ok(callout.length > 0 && callout.every((x) => x.g <= 36 && parseFloat(x.lh) <= 32), 'section 8 : encadré adolescents, interligne <= 32 px : ' + JSON.stringify(callout));
  const lex = [];
  for (const id of ids) {
    await go('#/section/' + id);
    await page.$$eval('details', (ds) => ds.forEach((d) => { d.open = true; }));
    const inl = await page.locator('.prose button.gloss, .note button.gloss, .acc-body button.gloss, .kcard button.gloss').count();
    const chips = page.locator('.lexbar button.lexchip');
    const nc = await chips.count();
    if (inl > 0 && nc === 0) lex.push(id + ' : pas de barre lexique');
    const boxes = [];
    for (let i = 0; i < nc; i++) {
      const c = chips.nth(i); await c.scrollIntoViewIfNeeded();
      const r = await c.evaluate((e) => { const b = e.getBoundingClientRect(); const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return { w: b.width, h: b.height, l: b.left, t: b.top, r: b.right, b: b.bottom, ok: !!(t && (t === e || e.contains(t))), term: e.dataset.term, txt: e.textContent }; });
      if (r.h < 44 || r.w < 44) lex.push(id + ' puce « ' + r.txt + ' » ' + Math.round(r.w) + 'x' + Math.round(r.h));
      if (!r.ok) lex.push(id + ' puce « ' + r.txt + ' » centre couvert');
      boxes.push(r);
      await c.click();
      const opened = await page.locator('#gloss[open]').count();
      const title = opened ? (await page.locator('#gloss-t').innerText()).replace(/[\u00a0\u202f]/g, ' ') : '';
      if (!opened || title.trim() !== r.txt.trim()) lex.push(id + ' puce « ' + r.txt + ' » n’ouvre pas sa définition');
      if (opened) { await page.click('#gloss-x'); await page.waitForTimeout(50); }
    }
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i], b = boxes[j]; if (a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b) lex.push(id + ' puces qui se chevauchent'); }
    const inlineOk = await page.$$eval('.prose button.gloss:not(.lexchip)', (els) => els.every((e) => { e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return t && (t === e || e.contains(t)); }));
    if (!inlineOk) lex.push(id + ' mot du lexique dans le texte : centre couvert');
  }
  ok(lex.length === 0, 'lexique : puces >= 44 px, sans chevauchement, définition ouverte : ' + lex.slice(0, 5).join(' | '));

  // P3 #3 : renvois [n] jamais coupés
  const split = [];
  for (const w of [[412, 915], [320, 700]]) {
    await page.setViewportSize({ width: w[0], height: w[1] });
    for (const id of [...ids.map((x) => '#/section/' + x), '#/sources', '#/lexique']) {
      await go(id); await page.$$eval('details', (ds) => ds.forEach((d) => { d.open = true; }));
      const r = await page.$$eval('a.cite, .src-chips .n', (els) => els.filter((e) => e.offsetParent && (e.getClientRects().length > 1 || getComputedStyle(e).whiteSpace !== 'nowrap')).map((e) => e.textContent));
      r.forEach((x) => split.push(w[0] + ' ' + id + ' ' + x));
    }
  }
  await page.setViewportSize({ width: 412, height: 915 });
  ok(split.length === 0, 'renvois [n] sur une seule ligne : ' + split.slice(0, 4).join(' | '));

  // P3 #4 : espaces insécables françaises
  const orph = [];
  for (const r of ['', ...ids.map((x) => '#/section/' + x), '#/lexique', '#/quiz', '#/sources', '#/recherche?q=fer', '#/recherche?q=zzzz']) {
    await go(r); await page.$$eval('details', (ds) => ds.forEach((d) => { d.open = true; }));
    const m = await page.evaluate(() => (document.body.innerText.match(/ [:;!?»]|« /g) || []).length);
    if (m) orph.push((r || 'accueil') + ':' + m);
  }
  ok(orph.length === 0, 'pas d’espace ordinaire avant : ; ! ? » ni après « : ' + orph.join(' | '));

  // P3 #5 : graphique de la section 5 en paysage et sur ordinateur
  for (const [w, hgt] of [[915, 412], [1280, 800]]) {
    const c3 = await browser.newContext({ viewport: { width: w, height: hgt }, deviceScaleFactor: 1, locale: 'fr-CA' });
    const p3 = await c3.newPage();
    await p3.goto(BASE + '#/section/menstruations'); await p3.waitForSelector('figure.schema');
    const hb = await p3.locator('figure.schema').first().evaluate((e) => { const b = e.getBoundingClientRect(); return { h: Math.round(b.height), w: Math.round(b.width) }; });
    ok(hb.h <= hgt * 0.8, 'graphique section 5 ' + w + 'x' + hgt + ' : hauteur ' + hb.h + ' px <= 80 % de l’écran');
    if (process.argv.includes('--shots')) { await p3.locator('figure.schema').first().scrollIntoViewIfNeeded(); await p3.screenshot({ path: path.join(SHOTS, (w < 1000 ? 'landscape' : 'desktop') + '-s5-chart-' + tag + '.png') }); }
    await c3.close();
  }

  // P3 #6 : pas de « Cochrane » sur la page Sources
  await go('#/sources');
  ok(!/cochrane/i.test(await page.evaluate(() => document.body.innerText + ' ' + document.body.innerHTML)), 'Sources : 0 occurrence de « Cochrane »');

  // P3 #10 : recherche « AAP »
  await go('#/recherche?q=AAP'); await page.waitForTimeout(300);
  ok(await page.locator('.hit').count() >= 1, 'recherche « AAP » : au moins un résultat');

  // version
  await go();
  ok(((await page.locator('footer.foot').innerText()).replace(/[\u00a0\u202f]/g, ' ')).includes('1.3.0'), 'pied de page : version 1.3.0');

  if (process.argv.includes('--shots')) {
    await go('#/section/prise-en-charge'); await page.getByText('Enfants et adolescents : la règle à retenir').scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -70)); await shot(page, 'portrait-s8');
    await go('#/section/prise-en-charge'); await page.locator('.lexbar').scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -120)); await shot(page, 'portrait-s8-lexique');
    await go('#/section/menstruations'); await page.getByText('L’adolescence : croissance et début des règles').scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -70)); await shot(page, 'portrait-s5');
    await page.evaluate(() => localStorage.removeItem('fer.quizBest'));
    await go('#/quiz'); await shot(page, 'portrait-quiz-intro');
  }
}

// 12. console
const real = errs.filter((e) => !/Failed to load resource: net::ERR_INTERNET_DISCONNECTED/.test(e) && !/ERR_INTERNET_DISCONNECTED/.test(e));
ok(real.length === 0, 'console propre : ' + real.slice(0, 3).join(' | '));
await browser.close();
console.log(`${fail ? 'ÉCHEC' : 'TOUT EST OK'} : ${pass} contrôles réussis, ${fail} échecs (${BASE})`);
process.exit(fail ? 1 : 0);
