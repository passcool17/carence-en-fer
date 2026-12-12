// Contenu des 8 sections. Balisage : **gras**, *italique*. Les termes du lexique sont liés automatiquement
// (première occurrence par section). `s` = identifiants de js/sources.js cités pour le bloc.
// Blocs : h, p, ul, note, cards, duo, stats, regions (dépliants), signes (les 7 signes du post), schema, srcmain.
export const RAPPEL = 'Application éducative : aucun conseil médical. Ne prenez pas de fer sans avis médical, et consultez un professionnel de santé pour tout symptôme qui dure.';

export const SECTIONS = [
  {
    id: 'definition', titre: 'Carence en fer ou anémie ?', court: 'Deux étapes d’un même problème, à ne pas confondre.', duree: '3 min',
    retenir: [
      'Carence en fer : les réserves de fer du corps sont trop basses.',
      'Anémie ferriprive : la carence est assez forte pour faire baisser l’hémoglobine.',
      'On peut manquer de fer sans être anémique, et déjà avoir des symptômes.',
      'C’est la carence nutritionnelle la plus fréquente au monde.',
    ],
    blocs: [
      { t: 'h', x: 'Ce que dit le post' },
      { t: 'p', x: 'Le post à l’origine de cette app le résume en trois phrases : la **carence en fer**, c’est quand les réserves de fer du corps sont trop basses. Le fer sert à fabriquer l’**hémoglobine**, la partie des globules rouges qui transporte l’oxygène. Si le manque de fer fait assez baisser l’hémoglobine, il provoque une **anémie ferriprive**.', s: ['post'] },
      { t: 'duo', oui: { titre: 'Carence en fer', i: ['Réserves de fer trop basses', 'Hémoglobine encore normale', 'Plus fréquente que l’anémie', 'Peut déjà donner de la fatigue'], s: ['cama19', 'pasricha'] }, non: { titre: 'Anémie ferriprive', i: ['Réserves vides', 'Hémoglobine sous le seuil', 'Globules rouges plus petits et plus pâles', 'Symptômes souvent plus nets'], s: ['nhlbi', 'spfer', 'whohb'] } },
      { t: 'p', x: 'Une revue du journal *Blood* (Société américaine d’hématologie) précise que l’anémie ferriprive touche **plus de 1,2 milliard** de personnes, et que la carence sans anémie est **encore plus fréquente**.', s: ['cama19'] },
      { t: 'p', x: 'La revue du *Lancet* ajoute un point important : l’anémie n’est qu’une des conséquences de la carence. Des troubles peuvent apparaître **avant** que l’hémoglobine ne baisse.', s: ['pasricha'] },
      { t: 'h', x: 'Qui est le plus touché ?' },
      { t: 'ul', i: ['Les enfants et les adolescents, qui grandissent vite.', 'Les femmes avant la ménopause (règles) et pendant la grossesse.', 'Les personnes des pays à revenu faible ou moyen.'], s: ['pasricha', 'cama19'] },
      { t: 'note', x: '**Une étape, pas une étiquette.** Le manque de fer s’installe en douceur : les réserves baissent d’abord, puis l’hémoglobine. Seule une prise de sang permet de savoir où l’on en est.', s: ['nhlbi', 'cama19'] },
    ],
  },
  {
    id: 'fer-oxygene', titre: 'Du fer à l’oxygène', court: 'Réserves, hémoglobine, globules rouges : le trajet du fer.', duree: '4 min',
    retenir: [
      'Un adulte contient 3 à 4 g de fer, surtout dans l’hémoglobine.',
      'Le reste est stocké sous forme de ferritine (foie, rate, moelle osseuse).',
      'La transferrine transporte le fer dans le sang.',
      'Sans assez de fer, la moelle fabrique des globules rouges plus petits et moins chargés en hémoglobine.',
    ],
    blocs: [
      { t: 'schema' },
      { t: 'h', x: 'Où se trouve le fer ?' },
      { t: 'p', x: 'Le corps d’un adulte contient **3 à 4 grammes** de fer. La plus grande partie est dans l’hémoglobine. Une bonne partie du reste est mise en réserve sous forme de **ferritine** (ou d’hémosidérine) dans le foie, la rate et la moelle osseuse. Une autre partie se trouve dans la myoglobine des muscles.', s: ['ods'] },
      { t: 'p', x: 'Dans le sang, le fer voyage accroché à une protéine de transport, la **transferrine**. Le corps perd peu de fer chaque jour (urine, selles, sueur, peau), mais les pertes sont plus grandes pendant les règles.', s: ['ods'] },
      { t: 'h', x: 'L’hémoglobine, le camion de l’oxygène' },
      { t: 'p', x: 'Chaque globule rouge contient de l’hémoglobine. Cette protéine porte un noyau, l’**hème**, qui contient du fer. C’est ce fer qui accroche l’oxygène dans les poumons et le libère dans les organes.', s: ['spfer', 'post'] },
      { t: 'cards', items: [
        { k: '1. Réserves', x: 'La ferritine baisse en premier. On ne ressent pas toujours quelque chose à ce stade.', s: ['whoferr', 'cama19'] },
        { k: '2. Production', x: 'La moelle osseuse reçoit moins de fer. Les nouveaux globules rouges sont plus petits (microcytaires) et plus pâles (hypochromes).', s: ['spfer'] },
        { k: '3. Anémie', x: 'L’hémoglobine passe sous le seuil : les organes reçoivent moins d’oxygène.', s: ['whohb', 'nhlbi'] },
      ] },
      { t: 'p', x: 'Le fer sert aussi ailleurs : muscles (myoglobine), croissance, développement du cerveau et fabrication de certaines hormones.', s: ['ods', 'spfer'] },
      { t: 'note', x: '**L’hepcidine, chef d’orchestre.** Cette hormone règle l’absorption du fer et sa sortie des réserves. Quand il y a une inflammation, elle « retient » le fer : il peut alors manquer aux globules rouges même si les réserves ne sont pas vides.', s: ['pasricha', 'cama19'] },
    ],
  },
  {
    id: 'signes', titre: 'Les 7 signes du post', court: 'Fatigue, paupières pâles, ongles, cheveux, lèvres, jambes : ce qu’ils valent vraiment.', duree: '6 min',
    retenir: [
      'Ce sont des signes possibles, pas une preuve : aucun ne suffit pour poser le diagnostic.',
      'Les plus parlants pour l’anémie : une conjonctive pâle et des ongles en cuillère.',
      'Fatigue, chute de cheveux et ongles cassants ont beaucoup d’autres causes.',
      'Une anémie légère ou modérée peut ne donner aucun symptôme.',
    ],
    blocs: [
      { t: 'p', x: 'L’infographie du post montre **7 signes possibles** de carence en fer. Les voici dans le même ordre, avec ce que disent les sources médicales. Pour chaque signe, une étiquette indique s’il est plutôt **évocateur** ou **peu spécifique**.', s: ['post'] },
      { t: 'signes', items: [
        { n: 1, id: 'fatigue', nom: 'Fatigue', en: 'Fatigue', tag: 'Peu spécifique', x: ['Avec l’essoufflement à l’effort, c’est une plainte fréquente de l’anémie ferriprive, mais non spécifique. Mais la fatigue a d’innombrables causes : sommeil, stress, infection, thyroïde, dépression…', 'Un essai randomisé publié dans le *CMAJ* (198 femmes réglées, fatiguées, **sans anémie** mais avec une ferritine sous 50 µg/L) a comparé 80 mg de fer par jour à un placebo pendant 12 semaines : le score de fatigue a baissé de **47,7 %** avec le fer contre **28,8 %** avec le placebo. Le fer n’a pas changé la qualité de vie, l’humeur ou l’anxiété.'], s: ['nhlbi', 'spfer', 'vaucher'] },
        { n: 2, id: 'paupieres', nom: 'Paupières intérieures pâles', en: 'Pale inner eyelids', tag: 'Évocateur', x: ['On tire doucement la paupière du bas : la muqueuse (la **conjonctive**) est normalement bien rose ou rouge. Pâle, elle peut traduire une anémie.', 'Dans une étude de 302 patients hospitalisés, une conjonctive franchement pâle rendait une anémie sévère (hémoglobine ≤ 90 g/L) bien plus probable (rapport de vraisemblance 4,49). Mais une conjonctive normale **n’écarte pas** l’anémie (rapport 0,61). Conclusion des auteurs : une pâleur suffit pour demander une prise de sang.'], s: ['sheth', 'ahmad'] },
        { n: 3, id: 'cheveux', nom: 'Chute de cheveux', en: 'Hair shedding', tag: 'Peu spécifique', x: ['Le lien est **discuté**. Une revue du *Journal of the American Academy of Dermatology* conclut que certaines études relient la carence en fer à divers types de chute de cheveux, et d’autres non.', 'Selon cette revue, les preuves sont insuffisantes pour dépister la carence chez tous ceux qui perdent leurs cheveux, ou pour donner du fer à une personne carencée **sans anémie** dans ce seul but. Une revue de 2019 juge le rôle des minéraux « pas entièrement clair » et demande de grands essais.'], s: ['trost', 'almohanna'] },
        { n: 4, id: 'ongles-cassants', nom: 'Ongles cassants', en: 'Brittle nails', tag: 'Peu spécifique', x: ['Des ongles fragiles, qui se dédoublent ou se cassent, sont très courants : eau, détergents, âge, maladies de la peau… Ils ne suffisent pas à évoquer un manque de fer.', 'Les sources médicales consultées décrivent surtout un signe d’ongle plus typique de la carence : l’ongle **en cuillère** (signe suivant). Des ongles cassants avec d’autres signes (fatigue, pâleur) justifient toutefois d’en parler à un médecin.'], s: ['ahmad', 'spfer'] },
        { n: 5, id: 'cuillere', nom: 'Ongles en cuillère', en: 'Spoon nails', tag: 'Évocateur', x: ['Le terme médical est **koïlonychie** : l’ongle s’amincit et se creuse au centre, au point de pouvoir retenir une goutte d’eau. C’est un signe classique de l’anémie ferriprive, cité avec la pâleur et la chéilite.', 'Comme les autres signes, il oriente mais ne remplace pas une prise de sang.'], s: ['ahmad', 'spfer'] },
        { n: 6, id: 'levres', nom: 'Fissures aux coins des lèvres', en: 'Cracks at corners of mouth', tag: 'Assez peu spécifique', x: ['C’est la **chéilite angulaire**, aussi appelée **perlèche** (un mot français qui évoque le fait de se lécher les lèvres). Les coins de la bouche rougissent, se fendillent et font mal.', 'Ses causes sont variées : salive qui stagne, champignons ou bactéries, prothèses dentaires mal ajustées… Elle peut aussi signaler un manque de nutriments, dont le fer. Elle fait partie des signes cités dans les revues sur l’anémie ferriprive.'], s: ['spac', 'ahmad'] },
        { n: 7, id: 'jambes', nom: 'Jambes sans repos', en: 'Restless legs', tag: 'Lien établi', x: ['Le **syndrome des jambes sans repos** est un besoin irrésistible de bouger les jambes, avec des sensations désagréables qui apparaissent au repos et s’aggravent le soir et la nuit.', 'Un manque de fer **dans le cerveau** est impliqué dans ce syndrome. Les lignes directrices internationales (IRLSSG, 2018) recommandent de vérifier la ferritine et de traiter par le fer quand les réserves sont basses ; le fer oral est « possiblement efficace » si la ferritine est ≤ 75 µg/L. Le NHLBI cite aussi ce syndrome parmi les complications d’une anémie ferriprive non traitée.'], s: ['sprls', 'allen', 'nhlbi'] },
      ] },
      { t: 'h', x: 'D’autres signes possibles' },
      { t: 'p', x: 'Le NIH cite aussi les étourdissements, les mains et pieds froids, la peau pâle, l’essoufflement et, dans les formes plus sérieuses, des douleurs dans la poitrine. Une anémie légère ou modérée peut ne donner **aucun** symptôme.', s: ['nhlbi'] },
      { t: 'note', x: '**Pourquoi ces signes ne suffisent pas.** Chacun peut avoir une autre cause, et leur absence ne prouve rien. Seule une prise de sang confirme une carence en fer (voir la section « Diagnostic sanguin »).', s: ['sheth', 'nhlbi'] },
    ],
  },
  {
    id: 'causes', titre: 'Causes fréquentes', court: 'Pertes, apports, absorption, besoins accrus.', duree: '4 min',
    retenir: [
      'Quatre grandes causes : pertes de sang, apports trop faibles, absorption difficile, besoins accrus.',
      'Avant la ménopause : surtout les règles et la grossesse.',
      'Chez l’homme et après la ménopause : chercher un saignement digestif.',
      'Il faut toujours chercher la cause, pas seulement donner du fer.',
    ],
    blocs: [
      { t: 'h', x: 'Quatre grandes familles de causes' },
      { t: 'cards', items: [
        { k: 'Pertes de sang', x: 'Le sang est riche en fer : des pertes lentes et répétées vident les réserves. Règles abondantes, saignement digestif (ulcère, maladie inflammatoire, cancer du côlon), blessures ou chirurgie.', s: ['snook', 'nhlbi'] },
        { k: 'Apports trop faibles', x: 'Une alimentation pauvre en fer est la première cause dans le monde. Les régimes végétariens demandent plus de fer, car le fer des plantes est moins bien absorbé.', s: ['spfer', 'ods'] },
        { k: 'Absorption difficile', x: 'Maladie cœliaque, maladies inflammatoires de l’intestin, chirurgie de l’estomac ou de l’intestin : le fer est mal absorbé.', s: ['pasricha', 'nhlbi', 'cama19'] },
        { k: 'Besoins accrus', x: 'Croissance de l’enfant et de l’adolescent, grossesse : le corps a besoin de plus de fer.', s: ['cama19'] },
      ] },
      { t: 'h', x: 'Selon le profil' },
      { t: 'p', x: 'Chez les femmes avant la ménopause, les causes les plus courantes sont les **règles** et la **grossesse**. Chez les hommes et les femmes après la ménopause, ce sont surtout les **pertes de sang digestives** et la malabsorption.', s: ['trost'] },
      { t: 'p', x: 'Selon les lignes directrices britanniques de gastroentérologie (BSG, 2021), environ **un tiers** des hommes et des femmes ménopausées qui ont une anémie ferriprive ont une maladie sous-jacente, le plus souvent dans le tube digestif.', s: ['snook'] },
      { t: 'note', x: '**Toujours chercher la cause.** Le *Lancet* recommande de chercher la cause chez toute personne carencée : penser à la maladie cœliaque, et faire un examen du tube digestif (endoscopie) chez l’homme et la femme ménopausée qui ont une anémie ferriprive.', s: ['pasricha', 'snook'] },
    ],
  },
  {
    id: 'diagnostic', titre: 'Diagnostic sanguin', court: 'Ferritine, hémoglobine, VGM, saturation de la transferrine.', duree: '5 min',
    retenir: [
      'La ferritine mesure les réserves : sous 15 µg/L chez l’adulte, la carence est probable (OMS).',
      'L’inflammation fait monter la ferritine et peut cacher une carence.',
      'L’hémoglobine dit s’il y a une anémie : seuils OMS de 130 g/L (hommes) et 120 g/L (femmes).',
      'Les signes du corps orientent ; la prise de sang confirme.',
    ],
    blocs: [
      { t: 'p', x: 'Pour savoir s’il y a une carence en fer, le médecin demande une prise de sang : **formule sanguine complète** (FSC), hémoglobine, fer et **ferritine**.', s: ['nhlbi'] },
      { t: 'regions', items: [
        { nom: 'Ferritine : les réserves', x: 'C’est le meilleur test courant des réserves. L’OMS (2020) retient une ferritine **sous 15 µg/L** chez l’adulte et l’adolescent en bonne santé (sous 12 µg/L chez le jeune enfant) pour parler de carence. En cas d’infection ou d’inflammation, le seuil monte à **70 µg/L** chez l’adulte (30 µg/L chez l’enfant), car l’inflammation fait monter la ferritine.', s: ['whoferr', 'daru'] },
        { nom: 'Hémoglobine : y a-t-il une anémie ?', x: 'Seuils de l’OMS (2024) : moins de **130 g/L** chez l’homme, moins de **120 g/L** chez la femme non enceinte (15 à 65 ans), moins de **110 g/L** pendant la grossesse (1er et 3e trimestres) et chez l’enfant de 2 à 5 ans. L’hémoglobine seule ne dit pas si l’anémie vient du fer.', s: ['whohb'] },
        { nom: 'VGM : la taille des globules rouges', x: 'Le volume globulaire moyen (VGM) mesure la taille moyenne des globules rouges. Dans l’anémie ferriprive, ils sont souvent plus petits (microcytose) et plus pâles (hypochromie).', s: ['spfer'] },
        { nom: 'Saturation de la transferrine', x: 'Elle indique quelle part de la transferrine transporte du fer. Basse, elle montre que peu de fer est disponible pour fabriquer les globules rouges. Elle aide quand la ferritine est difficile à lire, par exemple en cas d’inflammation.', s: ['trost', 'cama19'] },
      ] },
      { t: 'h', x: 'Pourquoi les signes seuls ne suffisent pas' },
      { t: 'ul', i: ['Les signes du post sont **possibles** mais pas propres au fer : la fatigue a mille causes.', 'Une anémie légère peut ne donner **aucun** symptôme.', 'Même la pâleur de la conjonctive, l’un des signes les plus utiles, ne permet pas d’écarter une anémie quand elle est absente.', 'Seule la prise de sang dit s’il y a une carence, une anémie, ou les deux.'], s: ['nhlbi', 'sheth'] },
      { t: 'note', x: '**Le piège de l’inflammation.** La ferritine monte en cas d’infection, d’inflammation ou de cancer. Une ferritine « normale » n’exclut donc pas toujours une carence : le médecin interprète l’ensemble des résultats.', s: ['trost', 'cama19', 'whoferr'] },
    ],
  },
  {
    id: 'alimentation', titre: 'Alimentation et absorption', court: 'Fer héminique ou non héminique, vitamine C, thé, café, calcium.', duree: '4 min',
    retenir: [
      'Deux formes de fer : héminique (viandes, poissons) et non héminique (plantes, aliments enrichis).',
      'La vitamine C aide à absorber le fer non héminique.',
      'Le thé noir (polyphénols), les phytates et le calcium freinent l’absorption.',
      'Besoins : 8 mg par jour pour un homme adulte, 18 mg pour une femme de 19 à 50 ans, 27 mg pendant la grossesse.',
    ],
    blocs: [
      { t: 'h', x: 'Deux formes de fer' },
      { t: 'duo', oui: { titre: 'Fer héminique', i: ['Viandes, volailles, poissons, fruits de mer', 'Mieux absorbé', 'Moins sensible aux autres aliments', 'Environ 10 à 15 % du fer mangé en Occident'], s: ['ods'] }, non: { titre: 'Fer non héminique', i: ['Légumineuses, céréales, légumes, noix, aliments enrichis (et aussi dans la viande)', 'Moins bien absorbé', 'Très sensible aux aliments du même repas', 'Seule forme dans les plantes'], s: ['ods'] } },
      { t: 'p', x: 'Le corps absorbe environ **14 à 18 %** du fer d’une alimentation mixte (avec viande, poisson et vitamine C), contre **5 à 12 %** d’une alimentation végétarienne. C’est pourquoi les besoins sont **1,8 fois** plus élevés chez les végétariens.', s: ['ods'] },
      { t: 'h', x: 'Ce qui aide, ce qui freine' },
      { t: 'cards', items: [
        { k: 'Aide : vitamine C', x: 'Un fruit ou un légume riche en vitamine C au même repas améliore l’absorption du fer non héminique. La viande, la volaille et le poisson l’améliorent aussi.', s: ['ods'] },
        { k: 'Freine : thé, polyphénols', x: 'Certains polyphénols et les phytates (céréales, légumineuses) réduisent l’absorption du fer non héminique. Le NHLBI cite le thé noir. Le café est souvent cité aussi, mais les sources retenues ici ne donnent pas de chiffre : mieux vaut boire thé et café à distance des repas riches en fer végétal si les réserves sont basses.', s: ['ods', 'nhlbi'] },
        { k: 'Freine : calcium', x: 'Le calcium peut réduire l’absorption des deux formes de fer. Les experts conseillent de prendre calcium et fer en suppléments à des moments différents.', s: ['ods'] },
      ] },
      { t: 'stats', items: [
        { n: '8 mg', l: 'par jour : homme adulte, et femme de 51 ans et plus' },
        { n: '18 mg', l: 'par jour : femme de 19 à 50 ans' },
        { n: '27 mg', l: 'par jour : grossesse' },
        { n: '45 mg', l: 'par jour : apport maximal tolérable chez l’adulte (aliments et suppléments)' },
      ], s: ['ods'] },
      { t: 'note', x: '**Dans un repas ordinaire, l’effet est modeste.** Selon le NIH, l’effet de ces facteurs est atténué dans une alimentation occidentale typique : ils changent peu le statut en fer de la plupart des gens. Ils comptent surtout quand les réserves sont déjà basses.', s: ['ods'] },
    ],
  },
  {
    id: 'prise-en-charge', titre: 'Prise en charge et précautions', court: 'Pas d’automédication, risques d’excès, quand consulter.', duree: '5 min',
    retenir: [
      'Le traitement se décide avec un médecin, après une prise de sang.',
      'Le fer par la bouche est le premier choix dans la plupart des cas ; le fer en perfusion existe aussi.',
      'Trop de fer est dangereux : hémochromatose, intoxication des enfants.',
      'Consultez si des signes durent, ou en cas de saignement.',
    ],
    blocs: [
      { t: 'h', x: 'Pourquoi pas d’automédication' },
      { t: 'p', x: 'Prendre du fer « au cas où » peut cacher la vraie cause (un saignement digestif, par exemple) et faire courir un risque d’excès. Les grandes revues insistent : il faut **traiter la carence et chercher sa cause**.', s: ['pasricha', 'cama19', 'snook'] },
      { t: 'h', x: 'Ce que le médecin peut proposer' },
      { t: 'ul', i: [
        '**Fer par la bouche** : le premier choix dans la plupart des cas. À forte dose (45 mg par jour ou plus), il peut causer nausées et constipation.',
        '**Une prise un jour sur deux** est parfois proposée : dans deux petits essais chez des femmes carencées, le fer donné un jour sur deux a été mieux absorbé (21,8 % contre 16,3 %), car une prise quotidienne fait monter l’hepcidine.',
        '**Fer en perfusion** (intraveineux) : une alternative efficace dans de plus en plus de situations, avec une réponse plus rapide.',
      ], s: ['pasricha', 'ods', 'stoffel', 'cama19'] },
      { t: 'h', x: 'Les risques d’un excès de fer' },
      { t: 'cards', items: [
        { k: 'Hémochromatose', x: 'Maladie héréditaire où le corps absorbe trop de fer, surtout chez les personnes d’origine nord-européenne. Le fer s’accumule dans le foie, le pancréas, le cœur, les articulations. Elle se repère par une ferritine et une saturation de la transferrine élevées, et se traite par des saignées.', s: ['sphh', 'ods'] },
        { k: 'Enfants', x: 'Aux États-Unis, l’étiquette obligatoire des produits contenant du fer avertit qu’une surdose accidentelle est une cause majeure d’intoxication mortelle chez l’enfant de moins de 6 ans. Rangez-les hors de portée.', s: ['ods'] },
        { k: 'Infections', x: 'Dans les régions où le paludisme est fréquent, le fer doit être donné avec des mesures de prévention et de traitement du paludisme.', s: ['cama19', 'ods'] },
      ] },
      { t: 'p', x: 'Environ 1 personne blanche sur 10 porte la mutation la plus courante du gène HFE (C282Y), mais seulement 4,4 sur 1 000 en ont deux copies et peuvent développer une hémochromatose.', s: ['ods'] },
      { t: 'h', x: 'Quand consulter ?' },
      { t: 'ul', i: ['Une fatigue, un essoufflement ou une pâleur qui durent.', 'Des règles très abondantes, du sang dans les selles ou des selles noires.', 'Un ou plusieurs des 7 signes, surtout s’ils s’accumulent.', 'Avant de prendre un supplément de fer, en particulier pour un enfant, pendant la grossesse ou avec une maladie chronique.', 'En urgence : douleur dans la poitrine ou essoufflement important.'], s: ['nhlbi', 'snook'] },
    ],
  },
  {
    id: 'resume', titre: 'Résumé', court: 'L’essentiel en une page.', duree: '2 min',
    retenir: [
      'Carence en fer = réserves basses ; anémie ferriprive = hémoglobine trop basse à cause du manque de fer.',
      'Le fer de l’hémoglobine transporte l’oxygène.',
      'Les 7 signes du post sont possibles, pas une preuve.',
      'La prise de sang (ferritine, hémoglobine) confirme ; la cause doit être cherchée.',
    ],
    blocs: [
      { t: 'h', x: 'En 8 phrases' },
      { t: 'ul', i: [
        'La carence en fer, c’est des réserves trop basses ; l’anémie ferriprive vient quand l’hémoglobine baisse.',
        'Le fer de l’hémoglobine transporte l’oxygène des poumons vers les organes.',
        'Fatigue, paupières pâles, chute de cheveux, ongles cassants, ongles en cuillère, coins des lèvres fendillés, jambes sans repos : des signes possibles, à confirmer.',
        'Les causes : pertes de sang, apports faibles, absorption difficile, besoins accrus.',
        'La ferritine mesure les réserves ; l’hémoglobine dit s’il y a une anémie.',
        'Le fer héminique (viandes, poissons) est mieux absorbé ; la vitamine C aide le fer des plantes.',
        'Le fer se prend avec un avis médical : trop de fer est dangereux.',
        'Chez l’homme et après la ménopause, une anémie ferriprive doit faire chercher un saignement digestif.',
      ], s: ['post', 'pasricha', 'cama19', 'snook'] },
      { t: 'h', x: 'Les chiffres à connaître' },
      { t: 'stats', items: [
        { n: '> 1,2 milliard', l: 'personnes avec une anémie ferriprive dans le monde' },
        { n: '< 15 µg/L', l: 'ferritine : carence probable chez l’adulte en bonne santé (OMS)' },
        { n: '130 / 120 g/L', l: 'hémoglobine : seuils d’anémie, hommes / femmes (OMS 2024)' },
        { n: '≈ 1 sur 3', l: 'hommes et femmes ménopausées avec une maladie sous-jacente, surtout digestive' },
      ], s: ['cama19', 'whoferr', 'whohb', 'snook'] },
      { t: 'h', x: 'Les sources à lire en priorité' },
      { t: 'srcmain', ids: ['nhlbi', 'ods', 'whoferr', 'whohb', 'pasricha', 'cama19', 'snook'] },
    ],
  },
];
