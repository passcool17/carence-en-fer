// Sources : l'ordre donne le numéro [n] affiché partout. Les « sections » de chaque source
// sont calculées automatiquement à partir des citations (content.js, lexique.js, quiz.js).
// Chaque référence a été vérifiée le 12 déc. 2026 : PubMed (E-utilities) pour auteurs, revue, année,
// volume, pages et résumé ; PDF de l'OMS (IRIS) ; fiche NIH ODS (copie archivée, mise à jour du 4 sept. 2025).
// Chaque chiffre cité a été relu dans le résumé ou le texte de la source. Aucune revue Cochrane.
export const CONSULTE = '12 déc. 2026';
const pm = (n) => `https://pubmed.ncbi.nlm.nih.gov/${n}/`;
export const SOURCES = [
  // Source d'inspiration
  { id: 'post', titre: '7 possible signs of iron deficiency (publication et infographie)', org: 'Doctors Overseas (@DoctorsOverseas) sur X', annee: '2026', type: 'Source d’inspiration (réseau social)', langue: 'EN', url: 'https://x.com/DoctorsOverseas/status/2131768759786373221' },
  // Références officielles
  { id: 'nhlbi', titre: 'Iron-Deficiency Anemia', org: 'NHLBI · National Institutes of Health (NIH, États-Unis)', annee: '2022 (mise à jour 24 mars)', type: 'Page santé officielle', langue: 'EN', url: 'https://www.nhlbi.nih.gov/health/anemia/iron-deficiency-anemia' },
  { id: 'ods', titre: 'Iron: Fact Sheet for Health Professionals', org: 'Office of Dietary Supplements · NIH (États-Unis)', annee: '2025 (mise à jour 4 sept.)', type: 'Fiche de référence officielle', langue: 'EN', url: 'https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/' },
  { id: 'whoferr', titre: 'WHO guideline on use of ferritin concentrations to assess iron status in individuals and populations', org: 'Organisation mondiale de la Santé (OMS)', annee: '2020', type: 'Ligne directrice officielle', langue: 'EN', url: 'https://www.who.int/publications/i/item/9789240000124' },
  { id: 'whohb', titre: 'Guideline on haemoglobin cutoffs to define anaemia in individuals and populations', org: 'Organisation mondiale de la Santé (OMS)', annee: '2024', type: 'Ligne directrice officielle', langue: 'EN', url: 'https://www.who.int/publications/i/item/9789240088542' },
  // Grandes revues
  { id: 'pasricha', titre: 'Iron deficiency', org: 'Pasricha SR, Tye-Din J, Muckenthaler MU, Swinkels DW · The Lancet 397:233–248', annee: '2021', type: 'Revue (séminaire)', langue: 'EN', url: pm(33285139) },
  { id: 'cama19', titre: 'Iron deficiency', org: 'Camaschella C · Blood (ASH) 133(1):30–39', annee: '2019', type: 'Revue', langue: 'EN', url: pm(30401704) },
  { id: 'snook', titre: 'British Society of Gastroenterology guidelines for the management of iron deficiency anaemia in adults', org: 'Snook J, Bhala N, Beales ILP, Cannings D, et al. · Gut 70:2030–2051', annee: '2021', type: 'Lignes directrices (BSG)', langue: 'EN', url: pm(34497146) },
  { id: 'ahmad', titre: 'An Updated Review on Iron Deficiency Anemia: From Epidemiology to Diagnosis, Etiology, Prevention and Treatment', org: 'Ahmad AMR, Ashraf Z, Awan MA, Shah SHBU, et al. · Journal of Blood Medicine 17', annee: '2026', type: 'Revue', langue: 'EN', url: pm(42516809) },
  // StatPearls
  { id: 'spfer', titre: 'Iron Deficiency and Microcytic Hypochromic Anemia', org: 'StatPearls (NCBI Bookshelf) · Hanif N, Rout P, Anwer F', annee: '2026', type: 'Fiche médicale de référence', langue: 'EN', url: pm(32809711) },
  { id: 'spac', titre: 'Angular Cheilitis', org: 'StatPearls (NCBI Bookshelf) · Brizuela M, Daley JO', annee: '2025', type: 'Fiche médicale de référence', langue: 'EN', url: pm(30725614) },
  { id: 'sprls', titre: 'Restless Legs Syndrome', org: 'StatPearls (NCBI Bookshelf) · Mansur A, Castillo PR, Rocha Cabrero F, Bokhari SRA', annee: '2023', type: 'Fiche médicale de référence', langue: 'EN', url: pm(28613628) },
  { id: 'sphh', titre: 'Hemochromatosis', org: 'StatPearls (NCBI Bookshelf) · Killeen RB, Vadakekut ES', annee: '2026', type: 'Fiche médicale de référence', langue: 'EN', url: pm(28613612) },
  // Études sur les signes
  { id: 'vaucher', titre: 'Effect of iron supplementation on fatigue in nonanemic menstruating women with low ferritin: a randomized controlled trial', org: 'Vaucher P, et al. · CMAJ 184:1247–1254', annee: '2012', type: 'Essai randomisé contre placebo', langue: 'EN', url: pm(22777991) },
  { id: 'sheth', titre: 'The relation of conjunctival pallor to the presence of anemia', org: 'Sheth TN, Choudhry NK, Bowes M, Detsky AS · Journal of General Internal Medicine 12:102–106', annee: '1997', type: 'Étude diagnostique', langue: 'EN', url: pm(9051559) },
  { id: 'trost', titre: 'The diagnosis and treatment of iron deficiency and its potential relationship to hair loss', org: 'Trost LB, Bergfeld WF, Calogeras E · Journal of the American Academy of Dermatology 54:824–844', annee: '2006', type: 'Revue', langue: 'EN', url: pm(16635664) },
  { id: 'almohanna', titre: 'The Role of Vitamins and Minerals in Hair Loss: A Review', org: 'Almohanna HM, Ahmed AA, Tsatalis JP, Tosti A · Dermatology and Therapy 9:51–70', annee: '2019', type: 'Revue', langue: 'EN', url: pm(30547302) },
  { id: 'allen', titre: 'Evidence-based and consensus clinical practice guidelines for the iron treatment of restless legs syndrome/Willis-Ekbom disease in adults and children: an IRLSSG task force report', org: 'Allen RP, Picchietti DL, Auerbach M, Cho YW, et al. · Sleep Medicine 41:27–44', annee: '2018', type: 'Lignes directrices (IRLSSG)', langue: 'EN', url: pm(29425576) },
  // Diagnostic et traitement
  { id: 'daru', titre: 'Serum ferritin thresholds for the diagnosis of iron deficiency in pregnancy: a systematic review', org: 'Daru J, Allotey J, Peña-Rosas JP, Khan KS · Transfusion Medicine 27:167–174', annee: '2017', type: 'Revue systématique', langue: 'EN', url: pm(28425182) },
  { id: 'stoffel', titre: 'Iron absorption from oral iron supplements given on consecutive versus alternate days and as single morning doses versus twice-daily split dosing in iron-depleted women', org: 'Stoffel NU, Cercamondi CI, Brittenham G, Zeder C, et al. · The Lancet Haematology 4:e524–e533', annee: '2017', type: 'Deux essais randomisés (isotopes)', langue: 'EN', url: pm(29032957) },
  // Menstruations
  { id: 'cdc', titre: 'About Heavy Menstrual Bleeding', org: 'CDC · Bleeding Disorders in Women (États-Unis)', annee: '2026 (page consultée le 12 déc.)', type: 'Page santé officielle', langue: 'EN', url: 'https://www.cdc.gov/female-blood-disorders/about/heavy-menstrual-bleeding.html' },
  { id: 'acog', titre: 'Heavy Menstrual Bleeding (FAQ193)', org: 'American College of Obstetricians and Gynecologists (ACOG)', annee: '2021 (révisée mai 2026)', type: 'Page patient officielle', langue: 'EN', url: 'https://www.acog.org/womens-health/faqs/heavy-menstrual-bleeding' },
  { id: 'spaub', titre: 'Abnormal Uterine Bleeding', org: 'StatPearls (NCBI Bookshelf) · Mikes BA, Vadakekut ES, Sparzak PB', annee: '2025', type: 'Fiche médicale de référence', langue: 'EN', url: pm(30422508) },
  { id: 'mansour', titre: 'A Review of Clinical Guidelines on the Management of Iron Deficiency and Iron-Deficiency Anemia in Women with Heavy Menstrual Bleeding', org: 'Mansour D, Hofmann A, Gemzell-Danielsson K · Advances in Therapy 38:201–225', annee: '2021', type: 'Revue de 22 lignes directrices', langue: 'EN', url: pm(33247314) },
  { id: 'percy', titre: 'Iron deficiency and iron deficiency anaemia in women', org: 'Percy L, Mansour D, Fraser I · Best Practice & Research Clinical Obstetrics & Gynaecology 40:55–67', annee: '2017', type: 'Revue', langue: 'EN', url: pm(28029503) },
  { id: 'harvey', titre: 'Impact of menstrual blood loss and diet on iron deficiency among women in the UK', org: 'Harvey LJ, Armah CN, Dainty JR, Foxall RJ · British Journal of Nutrition 94:557–564', annee: '2005', type: 'Étude chez 90 femmes', langue: 'EN', url: pm(16197581) },
  // Adolescents
  { id: 'aap', titre: 'Prevention, Screening, Diagnosis, and Treatment of Iron Deficiency and Iron Deficiency Anemia in Infants, Children, and Adolescents: Clinical Report', org: 'Powers JM, Heeney MM, Hord J, Lehmann CU, et al. · Pediatrics (American Academy of Pediatrics) 158(1)', annee: '2026 (juil.)', type: 'Rapport clinique (AAP)', langue: 'EN', url: pm(42324084) },
  { id: 'duggi', titre: 'Burden and Associated Factors of Anaemia Among Rural School-Going Adolescent Girls in North Coastal Andhra Pradesh, India: A Cross-Sectional Study', org: 'Duggirala S, Bose S, Karuturi R, et al. · Cureus 18', annee: '2026', type: 'Étude transversale (adolescentes de 13 à 17 ans)', langue: 'EN', url: pm(42524146) },
];
