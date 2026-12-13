// Carnet d'adresses : 12 catégories de prestataires sur lesquels Epicentre
// conseille les entreprises de la Plaine de l'Ain.
//
// Wording impératif : « on vous conseille », jamais « partenaires ».
//
// Aucun prestataire n'est nommé sur le site. Ce n'est PAS une interdiction
// légale : publier le nom et les coordonnées professionnelles d'une
// entreprise est licite. C'est un choix assumé, pour deux raisons :
//   1. Maintenance. Un annuaire public non tenu à jour (fermetures, tarifs
//      périmés) détruit la crédibilité de référence locale. Arbitré le
//      2026-09-14 : pas le temps de le maintenir.
//   2. Captation. La valeur n'est pas la liste, c'est le jugement sur qui
//      convient à quel format. Ce jugement ne peut de toute façon pas être
//      publié sans risque de dénigrement.
//
// Chaque fiche détaille donc les critères, les questions à se poser et les
// moments où écrire à Epicentre. Les recommandations nominatives sont
// transmises par mail ou intégrées au devis après cadrage.

export type CarnetCategory = {
  slug: string;
  shortLabel: string;
  cardLabel: string;
  title: string;
  metaDescription: string;
  intro: string;
  iconKey: IconKey;
  criteria: { title: string; desc: string }[];
  questions: string[];
  whenToCallUs: string;
  redFlags: string[];
  related: string[];
  budgetRange?: string;
};

export type IconKey =
  | 'lieu'
  | 'traiteur'
  | 'son-lumiere'
  | 'photobooth'
  | 'mobilier'
  | 'animation'
  | 'securite'
  | 'hotesses'
  | 'communication'
  | 'logistique'
  | 'captation'
  | 'scene';

export const carnet: CarnetCategory[] = [
  {
    slug: 'lieu',
    shortLabel: 'Lieu',
    cardLabel: 'Trouver un lieu',
    iconKey: 'lieu',
    title: 'Comment choisir un lieu d\'événement d\'entreprise',
    metaDescription: 'Lieu d\'événement d\'entreprise dans la Plaine de l\'Ain : critères techniques, jauge, accessibilité. Recommandations sur-mesure.',
    intro: 'Le lieu conditionne le reste : jauge, dispositif technique, logistique. C\'est le premier sujet à cadrer, et celui où l\'on perd le plus de temps à comparer des offres qui ne se comparent pas.',
    criteria: [
      { title: 'La jauge réelle', desc: 'La capacité en dîner assis n\'est pas celle du cocktail debout. Vérifiez la jauge en plénière (assis face à la scène) et la jauge ERP, assises et issues comprises.' },
      { title: 'La technique pré-installée', desc: 'Son, lumière, écrans intégrés, accroches au plafond, alimentation triphasée. Un lieu équipé allège le poste production.' },
      { title: 'L\'accessibilité', desc: 'Distance à la gare TGV et à l\'aéroport, parking, autoroute, transferts. Décisif quand les invités viennent de loin.' },
      { title: 'Le classement ERP', desc: 'Type et catégorie ERP du lieu, dossier de sécurité existant ou à monter, passage en commission de sécurité selon la jauge.' },
      { title: 'Les contraintes acoustiques', desc: 'Voisinage, horaires, niveau sonore admis. Décisif pour une soirée dansante ou un groupe live.' },
      { title: 'La logistique catering', desc: 'Cuisine sur place, office traiteur, point d\'eau, électricité dédiée, accès camions séparé.' },
    ],
    questions: [
      'Quelle est la jauge exacte en configuration plénière assise et en configuration cocktail debout ?',
      'Quel est le classement ERP du lieu et la dernière date de visite de la commission de sécurité ?',
      'Le matériel son et lumière est-il inclus, ou faut-il prévoir une location complète ?',
      'Quelles sont les puissances électriques disponibles (mono, tri, ampérage) et les points de raccordement ?',
      'Y a-t-il une cuisine, un office traiteur, un accès véhicule séparé pour les prestataires ?',
      'Quels sont les horaires d\'accès montage et démontage, et à quel coût supplémentaire ?',
      'Le lieu impose-t-il des prestataires (traiteur, sécurité, technique) ou laisse-t-il libre choix ?',
    ],
    whenToCallUs: 'Quand plusieurs lieux se ressemblent sur le papier, ou quand le lieu vous est imposé et qu\'il faut en tirer le meilleur parti. Nous vérifions les jauges réelles et les contraintes techniques, et nous savons ce qui se négocie.',
    redFlags: [
      'Devis sans jauge précise par configuration',
      'Pas de mention du classement ERP',
      'Refus de communiquer les puissances électriques disponibles',
      'Forfait technique opaque sans liste d\'équipement',
    ],
    related: ['traiteur', 'logistique', 'securite'],
    budgetRange: 'À partir de 3 000 € HT pour une journée plénière 100 personnes, jusqu\'à plusieurs dizaines de milliers d\'€ pour des lieux d\'exception.',
  },
  {
    slug: 'traiteur',
    shortLabel: 'Traiteur',
    cardLabel: 'Trouver un traiteur',
    iconKey: 'traiteur',
    title: 'Comment choisir un traiteur événementiel',
    metaDescription: 'Traiteur événementiel d\'entreprise : grilles de prix, formats, critères de sélection. Recommandations adaptées à la Plaine de l\'Ain.',
    intro: 'Le traiteur fait partie de ce que les invités retiennent. Le choix se fait sur le format (cocktail, mange-debout, dîner assis), le grammage, l\'exécution sur place et la tenue du service sur une grande jauge.',
    criteria: [
      { title: 'Le format servi', desc: 'Cocktail dînatoire, mange-debout, dîner assis servi à l\'assiette, buffet : chaque format implique un nombre de pièces, de cuisiniers et un timing différents.' },
      { title: 'Le grammage', desc: 'Pour un cocktail dînatoire, comptez 14 à 16 pièces salées et 4 à 6 sucrées par personne. En dessous, les invités ont faim. Au-delà, c\'est du gaspillage.' },
      { title: 'L\'équipe sur site', desc: 'Nombre de cuisiniers et de serveurs sur place. Pour un dîner assis de 200 personnes, comptez au moins un serveur pour 12 à 15 convives.' },
      { title: 'La gestion des régimes', desc: 'Végétarien, végétalien, sans gluten, halal, casher : faites préciser la prise en charge dès le devis, et la part incluse sans surcoût.' },
      { title: 'La logistique froide', desc: 'Camion frigorifique, chambre froide sur place ou louée, chaîne du froid pour les pièces sensibles.' },
      { title: 'Le matériel inclus', desc: 'Vaisselle, verrerie, nappage, mange-debout, mobilier de service. Demandez la liste complète avec les quantités.' },
    ],
    questions: [
      'Quel est le grammage par personne en pièces salées et sucrées ?',
      'Combien de cuisiniers et serveurs seront-ils présents sur site ?',
      'Comment gérez-vous les régimes alimentaires spécifiques et à partir de quel pourcentage facturez-vous un complément ?',
      'Le matériel (vaisselle, verrerie, mobilier de service) est-il inclus ou loué en sus ?',
      'Avez-vous une cuisine froide sur place ou prévoyez-vous une zone de réchauffe ?',
      'Le service vin / boissons est-il inclus, et avec quelle gamme ?',
      'Avez-vous travaillé sur des jauges similaires à la nôtre dans les 12 derniers mois ?',
    ],
    whenToCallUs: 'Quand les devis ne se comparent pas : formats différents, grammages absents, prix au cocktail contre prix au dîner. Nous lisons les devis ligne à ligne et repérons ce qui est compté deux fois et ce qui manque.',
    redFlags: [
      'Pas de grammage précisé sur le devis',
      'Forfait service unique sans détail des effectifs sur site',
      'Pas de plan B en cas de souci logistique (panne camion, retard)',
      'Pas d\'expérience documentée sur la jauge demandée',
    ],
    related: ['lieu', 'mobilier', 'logistique'],
    budgetRange: 'Cocktail dînatoire : 35 à 80 € HT/personne. Dîner assis : 80 à 180 € HT/personne. Dîner de gala : à partir de 200 € HT/personne.',
  },
  {
    slug: 'son-lumiere',
    shortLabel: 'Son & lumière',
    cardLabel: 'Son, lumière, vidéo',
    iconKey: 'son-lumiere',
    title: 'Comment choisir un prestataire son, lumière et vidéo',
    metaDescription: 'Son, lumière, vidéo pour événement d\'entreprise : critères de sélection, équipement, équipe. Recommandations Plaine de l\'Ain.',
    intro: 'Un son mal réglé gâche les prises de parole. Une lumière mal pensée dessert la photo et la captation. C\'est le poste où l\'écart entre un amateur et un professionnel se remarque le plus vite.',
    criteria: [
      { title: 'L\'équipement nommé', desc: 'Marque, modèle et génération du matériel. « Système son professionnel » ne veut rien dire. « Line array L-Acoustics K2 » est une réponse.' },
      { title: 'La puissance dimensionnée', desc: 'Pour 300 personnes en plénière, comptez 4 à 6 kW de son utile. Pour 1 000 personnes en soirée dansante, on passe au line array et à 20 kW et plus.' },
      { title: 'L\'équipe technique', desc: 'Sonorisateur, éclairagiste, vidéaste, régisseur : chaque rôle nommé, avec son profil. Sur un événement à enjeu, évitez les techniciens à tout faire.' },
      { title: 'Le doublage des éléments critiques', desc: 'Console de secours, micro HF de secours, double régie écran : demandez explicitement le plan B.' },
      { title: 'La conduite et les répétitions', desc: 'Filage, raccord, répétition générale : combien de temps est prévu et facturé, qui est présent.' },
      { title: 'L\'expérience en jauge similaire', desc: 'Passer de 200 à 800 personnes change tout : line array, calage acoustique, distribution. Demandez des références équivalentes.' },
    ],
    questions: [
      'Quelle marque et quel modèle de système son utilisez-vous, et quelle puissance utile sur la jauge demandée ?',
      'Combien de techniciens sur site et avec quels rôles précis ?',
      'Le matériel critique (console, micro HF) est-il doublé ?',
      'Combien d\'heures de filage et de répétition sont incluses dans le devis ?',
      'Avez-vous le matériel en propre ou louez-vous pour cet événement ?',
      'Avez-vous produit sur des jauges et des formats similaires dans les 12 derniers mois ?',
      'En cas de panne le jour J, quel est le délai de remplacement matériel ?',
    ],
    whenToCallUs: 'Quand vous voulez vérifier que la production technique est à la hauteur de l\'enjeu, ou qu\'un devis vous est arrivé sans les éléments pour en juger. Nous lisons les fiches matériel et vérifions les dimensionnements.',
    redFlags: [
      'Liste matériel sans marque ni modèle',
      'Pas d\'équipe nommée par rôle',
      'Pas de mention du temps de répétition',
      'Refus de fournir une fiche technique détaillée',
    ],
    related: ['scene', 'captation', 'lieu'],
    budgetRange: 'Setup léger 100 personnes : 2 500 à 5 000 € HT/jour. Plénière 300 personnes : 8 000 à 18 000 € HT/jour. Convention 800+ : 25 000 € HT et plus.',
  },
  {
    slug: 'scene',
    shortLabel: 'Scène & structure',
    cardLabel: 'Scène & structure',
    iconKey: 'scene',
    title: 'Comment choisir un prestataire scène et structure',
    metaDescription: 'Scène, structure, podium, gril : critères techniques, dimensionnement, sécurité. Recommandations pour événement d\'entreprise.',
    intro: 'Une scène doit porter des charges (matériel, intervenants, vidéo), respecter les normes (CTS, ERP) et s\'intégrer à la scénographie. Un mauvais dimensionnement se voit toute la soirée et peut créer un risque.',
    criteria: [
      { title: 'Les dimensions', desc: 'Largeur selon le nombre d\'intervenants simultanés, profondeur selon le décor, hauteur selon la jauge et la visibilité depuis le fond de salle.' },
      { title: 'La structure (gril, ponts)', desc: 'Charge admissible du gril, calculs de structure, plan de levage, accroches sécurisées. Demandez la note de calcul pour les structures importantes.' },
      { title: 'L\'intégration vidéo et lumière', desc: 'Fixations prévues pour les écrans LED, ponts pour les projecteurs, alimentations intégrées. Moins de câbles au sol.' },
      { title: 'Le décor et les fonds de scène', desc: 'Habillage tissu, écrans LED, projection, décor en bois ou en carton expansé, selon l\'enjeu et le budget.' },
      { title: 'Les normes ERP / CTS', desc: 'Pour une scène en extérieur ou sous chapiteau : classement CTS obligatoire, dossier de sécurité, vérification réglementaire.' },
      { title: 'Le timing montage', desc: 'Une scène de 12 m × 6 m avec gril complet demande 8 à 12 heures de montage. À intégrer au rétroplanning.' },
    ],
    questions: [
      'Quelles sont les dimensions de la scène et la charge admissible du gril ?',
      'Quels sont les calculs de structure et qui les a établis ?',
      'Quel est le temps de montage prévu et combien de techniciens sur site ?',
      'Le décor et l\'habillage scénique sont-ils inclus ou en option ?',
      'L\'intégration des écrans, ponts lumière et alimentations est-elle prévue d\'origine ?',
      'En cas d\'extérieur, le classement CTS et le dossier de sécurité sont-ils inclus ?',
      'Avez-vous une assurance responsabilité civile structure ?',
    ],
    whenToCallUs: 'Pour un dispositif scénique d\'envergure : plénière de plus de 300 personnes, soirée scénographiée, lancement. Scène, lumière et vidéo se dimensionnent ensemble.',
    redFlags: [
      'Pas de calcul de structure pour les grosses jauges',
      'Pas de plan de levage pour les ponts',
      'Pas de mention du temps de montage et démontage',
      'Forfait scène sans précisions dimensionnelles',
    ],
    related: ['son-lumiere', 'lieu', 'securite'],
    budgetRange: 'Scène plénière 8 m × 4 m : 3 000 à 6 000 € HT. Scène gala 12 m × 8 m avec gril complet : 12 000 à 30 000 € HT. Structures chapiteau : devis spécifique.',
  },
  {
    slug: 'captation',
    shortLabel: 'Captation vidéo',
    cardLabel: 'Captation vidéo',
    iconKey: 'captation',
    title: 'Comment choisir un prestataire captation vidéo',
    metaDescription: 'Captation vidéo événement d\'entreprise : monocam, multicam, streaming live. Critères, livrables, droits d\'usage.',
    intro: 'La captation fait d\'un événement ponctuel un contenu réutilisable : site, réseaux, communication interne. Deux sujets décident de sa valeur : le périmètre du devis et les droits d\'usage.',
    criteria: [
      { title: 'Le dispositif caméras', desc: 'Monocam fixe, bicam (plan large et visage), multicam (3 à 6 caméras avec régie), steadicam : chaque dispositif sert un usage.' },
      { title: 'Le streaming live', desc: 'Diffusion en direct sur YouTube, LinkedIn ou une plateforme privée. Demandez la solution technique : encodeur, redondance internet, latence.' },
      { title: 'Le son captation', desc: 'Souvent négligé. Le son vient-il de la régie ou du micro de la caméra ? Une captation au son médiocre est inutilisable.' },
      { title: 'Le montage et les livrables', desc: 'Best-of de 2 à 3 minutes, intégrale, formats de 30 secondes pour les réseaux : faites préciser livrables, durées et délais.' },
      { title: 'Les droits d\'usage', desc: 'Cession de droits sur les rushes ou seulement sur le montage ? Usage interne ou diffusion publique ? Durée et territoire ?' },
      { title: 'Le délai de livraison', desc: 'Best-of dans la semaine, intégrale dans le mois. Un délai serré se paie.' },
    ],
    questions: [
      'Combien de caméras, fixes ou steady, avec quelles optiques ?',
      'Le son est-il capté directement de la régie son de l\'événement ?',
      'Les rushes nous appartiennent-ils, ou seulement le montage final ?',
      'Quels sont les livrables précis (best-of, intégrale, capsules réseaux) et leurs délais ?',
      'Le streaming live est-il en option et avec quelle solution technique ?',
      'Avez-vous une redondance internet en cas de panne ?',
      'Les droits cédés couvrent-ils l\'usage public, la durée et le territoire que vous prévoyez ?',
    ],
    whenToCallUs: 'Quand l\'événement a un enjeu de communication : lancement produit, assemblée générale, prise de parole du dirigeant. Nous cadrons la captation selon le plan de communication et négocions les droits.',
    redFlags: [
      'Pas de précision sur la cession de droits',
      'Devis sans détail de livrables',
      'Son pris par le micro de la caméra',
      'Pas de redondance pour un direct à enjeu',
    ],
    related: ['son-lumiere', 'communication', 'scene'],
    budgetRange: 'Monocam : 800 à 1 500 € HT/jour. Bicam + montage : 2 500 à 5 000 € HT. Multicam + streaming + montage post-event : 8 000 à 20 000 € HT.',
  },
  {
    slug: 'photobooth',
    shortLabel: 'Photobooth',
    cardLabel: 'Photobooth & photo',
    iconKey: 'photobooth',
    title: 'Comment choisir un photobooth ou un photographe événementiel',
    metaDescription: 'Photobooth, borne photo, photographe événement d\'entreprise : critères, formats, livrables. Recommandations Plaine de l\'Ain.',
    intro: 'Photobooth et photographe répondent à deux usages. Le premier anime et laisse un souvenir immédiat. Le second produit des images pour la communication. Les deux peuvent cohabiter, avec un brief propre à chacun.',
    criteria: [
      { title: 'Le format photobooth', desc: 'Borne fixe avec impression instantanée, photobooth animé par un photographe, photobooth 360, miroir interactif : chaque format a son coût et son usage.' },
      { title: 'L\'impression et la livraison numérique', desc: 'Tirage papier instantané, envoi par mail ou SMS, galerie en ligne dédiée à l\'événement.' },
      { title: 'La personnalisation', desc: 'Cadre aux couleurs de l\'entreprise, fond personnalisé, logo en filigrane, hashtag.' },
      { title: 'Pour le photographe : le brief éditorial', desc: 'Photo institutionnelle, ambiance, portraits d\'intervenants, photo presse : chaque usage a son cadrage et son timing.' },
      { title: 'La livraison photographe', desc: 'Délai de remise, format, première sélection (photo presse à J+1), galerie complète (J+5 à J+10), retouches incluses ou non.' },
      { title: 'Les droits cédés', desc: 'Usage interne, communication externe, presse, durée. À écrire noir sur blanc dans le devis.' },
    ],
    questions: [
      'Quel format de borne et avec ou sans animateur sur place ?',
      'L\'impression est-elle instantanée et le tirage personnalisé ?',
      'Existe-t-il une galerie en ligne dédiée pour la diffusion ?',
      'Pour un photographe : quel est le délai de livraison de la galerie complète ?',
      'Combien de photos retouchées sont incluses ?',
      'Les droits cédés couvrent-ils l\'usage public et la durée nécessaire ?',
      'Le matériel de secours (boîtier, flash) est-il prévu ?',
    ],
    whenToCallUs: 'Quand le dispositif photo doit s\'intégrer à la scénographie : cohérence visuelle, place dans le décor, livrables alignés sur le plan de communication.',
    redFlags: [
      'Devis photobooth sans précisions sur l\'impression et la galerie',
      'Photographe sans portfolio événementiel récent',
      'Cession de droits limitée non mentionnée',
      'Pas de matériel de secours',
    ],
    related: ['communication', 'animation', 'mobilier'],
    budgetRange: 'Photobooth simple : 800 à 1 500 € HT pour 4 h. Photographe événementiel : 1 500 à 4 000 € HT/jour selon livrables.',
  },
  {
    slug: 'mobilier',
    shortLabel: 'Mobilier',
    cardLabel: 'Mobilier & déco',
    iconKey: 'mobilier',
    title: 'Comment choisir un loueur de mobilier événementiel',
    metaDescription: 'Mobilier événementiel : tables, chaises, mange-debout, salons lounge. Critères de sélection, formats, logistique.',
    intro: 'Le mobilier fixe l\'allure de l\'événement. Avec des chaises de séminaire standard, une plénière ressemble à une réunion interne. Avec des assises choisies en accord avec le fond de scène, elle prend l\'allure d\'une convention. C\'est un poste modeste pour un effet visible.',
    criteria: [
      { title: 'La cohérence avec la scénographie', desc: 'Couleurs, matières, hauteurs : le mobilier s\'accorde au décor de scène et à l\'identité visuelle de l\'événement.' },
      { title: 'Le confort réel', desc: 'Sur une plénière de 4 heures, des chaises d\'entrée de gamme nuisent à l\'attention. Testez l\'assise en showroom.' },
      { title: 'Le dimensionnement', desc: 'Tables de 8 ou de 10 pour un dîner ? Mange-debout pour 4 ou pour 6 ? Salons proportionnés à la jauge ?' },
      { title: 'La logistique livraison', desc: 'Plages horaires de livraison, accès camion, mise en place ou simple dépose, reprise le jour même ou à J+1.' },
      { title: 'L\'état du parc', desc: 'Mobilier récent ou usé, défauts (taches, casses), uniformité du lot livré.' },
      { title: 'La gestion des imprévus', desc: 'Casse le jour J, mobilier défectueux, retard de livraison : quelle politique de remplacement et de pénalités ?' },
    ],
    questions: [
      'Le mobilier proposé est-il visible en showroom ou sur photos haute définition ?',
      'Quelles sont les plages horaires de livraison et de reprise, et facturées comment ?',
      'La mise en place est-elle incluse ou s\'agit-il d\'une simple dépose ?',
      'Que se passe-t-il en cas de casse ou de défaut le jour J ?',
      'Le lot est-il uniforme (même teinte, même état) ?',
      'Avez-vous un parc en propre ou sous-traitez-vous ?',
      'Existe-t-il un plan B (mobilier de remplacement disponible immédiatement) ?',
    ],
    whenToCallUs: 'Quand le mobilier doit s\'accorder à la scénographie, ou que vous comparez plusieurs catalogues. Nous lisons les devis, repérons les manques et coordonnons avec le décor de scène.',
    redFlags: [
      'Pas de showroom ni de photos haute définition',
      'Pas de mention de l\'état du parc',
      'Frais de livraison cachés ou facturés en double',
      'Pas de politique claire en cas de casse',
    ],
    related: ['lieu', 'traiteur', 'photobooth'],
    budgetRange: '500 € HT pour un setup léger. 2 000 à 8 000 € HT pour un dispositif convention. 15 000 € HT et plus pour un gala designé.',
  },
  {
    slug: 'animation',
    shortLabel: 'Animation',
    cardLabel: 'Animation & artistes',
    iconKey: 'animation',
    title: 'Comment choisir une animation événementielle d\'entreprise',
    metaDescription: 'Animation événement d\'entreprise : artistes, animateurs, conférenciers, DJ. Critères de sélection, formats, intégration scénique.',
    intro: 'L\'animation d\'entreprise tombe souvent dans l\'un de deux travers : le gadget, ou l\'absence d\'animation. La bonne animation sert le message et le format.',
    criteria: [
      { title: 'L\'adéquation au format', desc: 'Plénière institutionnelle, soirée de fin d\'année, dîner partenaires, lancement produit : chaque format appelle une animation différente.' },
      { title: 'L\'intervenant et son contenu', desc: 'Conférencier, animateur, artiste, DJ : demandez la fiche, le show-reel et des références récentes en entreprise.' },
      { title: 'L\'intégration scénique', desc: 'L\'animation s\'insère dans la conduite : transitions, micros, lumière, vidéo.' },
      { title: 'Le temps de scène', desc: 'Une conférence dure 35 à 45 minutes. Un DJ joue 2 à 4 heures. Un magicien de proximité intervient pendant le cocktail. À calibrer.' },
      { title: 'La gestion technique', desc: 'Fiche technique, rider, besoins son et lumière, matériel apporté ou loué.' },
      { title: 'La cession de droits image', desc: 'Pour un artiste, vérifiez les droits de captation et d\'utilisation des images après l\'événement.' },
    ],
    questions: [
      'Avez-vous une fiche technique et un show-reel récent en contexte corporate ?',
      'Combien de temps de scène est prévu et avec quelle conduite précise ?',
      'Quels sont les besoins techniques (son, lumière, scène, loge) ?',
      'La cession de droits image et son est-elle incluse ?',
      'Quel est le plan B en cas d\'annulation ?',
      'Avez-vous travaillé sur des événements de format et de jauge similaires ?',
      'L\'animation s\'intègre-t-elle dans la conduite globale ou fonctionne-t-elle en silo ?',
    ],
    whenToCallUs: 'Quand vous avez un format à animer (soirée, lancement) et cherchez une animation qui s\'accorde à la scénographie. Nous évitons les prestations superflues et calons les transitions.',
    redFlags: [
      'Pas de show-reel récent disponible',
      'Pas de fiche technique d\'animation',
      'Animation choisie sur catalogue sans lien avec le format',
      'Pas de plan B en cas d\'annulation',
    ],
    related: ['son-lumiere', 'scene', 'communication'],
    budgetRange: 'DJ set 4 h : 800 à 2 500 € HT. Animateur scénique pro : 1 500 à 5 000 € HT. Conférencier reconnu : 5 000 à 30 000 € HT et plus.',
  },
  {
    slug: 'securite',
    shortLabel: 'Sécurité',
    cardLabel: 'Sécurité & ERP',
    iconKey: 'securite',
    title: 'Comment choisir un prestataire sécurité événementielle',
    metaDescription: 'Sécurité événement d\'entreprise : SSIAP, agents privés, dossier ERP, commissaire de sécurité. Critères et obligations légales.',
    intro: 'Les obligations de sécurité dépendent de la jauge, du type d\'ERP et du dispositif. Une sécurité préparée en amont évite d\'improviser le jour J. Mal préparée, elle peut coûter l\'autorisation préfectorale.',
    criteria: [
      { title: 'La nature du dispositif', desc: 'Agents de sécurité privée (filtrage, contrôle d\'accès), agents SSIAP (sécurité incendie en ERP), service d\'ordre, équipe médicale, secouristes : chaque fonction a son cadre.' },
      { title: 'Le ratio agents / jauge', desc: 'Calcul réglementaire selon le type d\'ERP et la jauge. Un sous-effectif est un risque, un sur-effectif un coût inutile.' },
      { title: 'Le dossier de sécurité ERP', desc: 'Pour les grandes jauges ou les ERP non prévus pour ce type d\'événement, dossier à monter avec la commission communale ou départementale, dans les délais de validation.' },
      { title: 'La coordination avec les autorités', desc: 'Mairie, préfecture, pompiers, police : qui coordonne, dans quel délai, avec quelles pièces.' },
      { title: 'Le plan de prévention', desc: 'Pour un site industriel ou un événement en extérieur : PPSPS rédigé, coordination HSE, mesures spécifiques (alimentations, chapiteaux CTS).' },
      { title: 'L\'assurance', desc: 'Responsabilité civile organisateur dimensionnée à la jauge, assurance annulation pour les engagements importants.' },
    ],
    questions: [
      'Quel est le ratio agents / participants prévu, et sur quel calcul réglementaire ?',
      'Le dossier de sécurité ERP est-il rédigé en interne ou délégué ?',
      'Qui coordonne avec la mairie, la préfecture, les pompiers ?',
      'Avez-vous une équipe SSIAP, un service d\'ordre, un poste de secours ?',
      'Le plan de prévention est-il rédigé, et par qui ?',
      'Quelle est l\'assurance responsabilité civile et son plafond ?',
      'Avez-vous l\'expérience de la jauge demandée et du type ERP concerné ?',
    ],
    whenToCallUs: 'Au-delà de 300 personnes, dans un ERP non prévu pour ce type d\'événement, ou en extérieur sous structure CTS. Nous rédigeons le dossier, coordonnons avec les autorités et dimensionnons le dispositif.',
    redFlags: [
      'Pas de calcul de dimensionnement réglementaire',
      'Pas de coordination préfecture / mairie prévue',
      'Pas d\'attestation d\'assurance fournie',
      'Pas de plan de prévention pour un site industriel',
    ],
    related: ['lieu', 'logistique', 'scene'],
    budgetRange: 'Agent de sécurité : 25 à 35 € HT/heure. Agent SSIAP : 30 à 45 € HT/heure. Dossier sécurité grosse jauge : 1 500 à 5 000 € HT.',
  },
  {
    slug: 'hotesses',
    shortLabel: 'Hôtesses',
    cardLabel: 'Hôtesses & accueil',
    iconKey: 'hotesses',
    title: 'Comment choisir une équipe d\'hôtes et hôtesses d\'accueil',
    metaDescription: 'Hôtesses et hôtes d\'accueil événementiel : briefing, tenues, langues, ratios. Recommandations pour événement d\'entreprise.',
    intro: 'L\'accueil donne la première impression, au moment où l\'invité est le plus attentif. Une équipe mal briefée ou trop réduite pèse sur tout le début de l\'événement.',
    criteria: [
      { title: 'Le ratio accueil / jauge', desc: 'Pour 200 personnes en arrivée échelonnée, prévoyez 4 à 6 personnes au pic. Pour une convention de 800 personnes en arrivée groupée, 10 à 15.' },
      { title: 'Le profil et l\'expérience', desc: 'Hôtesse expérimentée ou étudiant débutant : pour un événement institutionnel, privilégiez l\'expérience.' },
      { title: 'Les langues parlées', desc: 'Anglais, allemand, italien, espagnol : à préciser dès le devis.' },
      { title: 'Le brief et la formation', desc: 'Programme, intervenants, lieux, plans B : un brief de 30 minutes en amont est indispensable.' },
      { title: 'Les tenues', desc: 'Tenues fournies par le prestataire ou par le client, code couleur, accessoires (badge, pin, écharpe).' },
      { title: 'La gestion du flux et des badges', desc: 'Badges imprimés sur place ou à l\'avance, liste d\'émargement, scan QR code, contrôle des accès sensibles (presse, VIP).' },
    ],
    questions: [
      'Combien de personnes prévues en pic d\'arrivée et combien en mode vitesse de croisière ?',
      'Quelle est l\'expérience moyenne de l\'équipe ?',
      'Quelles langues sont parlées et à quel niveau ?',
      'Combien de temps de brief est prévu en amont ?',
      'Les tenues sont-elles fournies et quel est le code visuel ?',
      'Quel système de badges est utilisé (pré-imprimés, impression sur place, QR) ?',
      'Quelle politique en cas de défection le jour J ?',
    ],
    whenToCallUs: 'Quand l\'accueil porte un message : institutionnel, international, VIP. Brief, effectif et coordination avec la sécurité se pensent ensemble.',
    redFlags: [
      'Pas de brief prévu en amont',
      'Pas d\'expérience documentée sur des événements similaires',
      'Tenues à fournir par le client sans cadrage',
      'Pas de plan B en cas de défection',
    ],
    related: ['communication', 'securite', 'logistique'],
    budgetRange: 'Hôte/hôtesse événementielle : 18 à 28 € HT/heure selon expérience. Forfait accueil 1 journée 6 personnes : 1 500 à 3 000 € HT.',
  },
  {
    slug: 'communication',
    shortLabel: 'Communication',
    cardLabel: 'Communication',
    iconKey: 'communication',
    title: 'Comment choisir un prestataire communication événementielle',
    metaDescription: 'Communication événementielle : invitations, signalétique, supports print, com post-événement. Critères et coordination.',
    intro: 'La communication encadre l\'événement : avant (invitation, save the date, inscription), pendant (signalétique, supports, badges), après (compte-rendu, vidéos, communiqué). Ces trois temps se travaillent ensemble.',
    criteria: [
      { title: 'L\'écosystème invitations', desc: 'Save the date, invitation, page d\'inscription, relances, confirmation : un parcours, pas des envois isolés.' },
      { title: 'La signalétique sur site', desc: 'Totems d\'accueil, kakémonos, marquage au sol, bannières de scène, signalétique de salle : une même ligne graphique partout.' },
      { title: 'La direction artistique', desc: 'Une identité propre à l\'événement (palette, typographie, motifs) ou la charte de l\'entreprise ? La première coûte plus, la seconde va plus vite.' },
      { title: 'Les supports print', desc: 'Programme, plaquette, livret intervenant, set de table : utile ou décoratif ? À arbitrer au cas par cas.' },
      { title: 'La gestion des réseaux le jour J', desc: 'Publication en direct sur LinkedIn, X ou Instagram, citations, formats vidéo prêts à diffuser. À cadrer avec la captation.' },
      { title: 'La capitalisation post-événement', desc: 'Compte-rendu interne, film de synthèse, communiqué, page bilan : ce que l\'événement laisse, et qui le produit.' },
    ],
    questions: [
      'L\'écosystème invitations / inscriptions / relances est-il géré sur une seule plateforme ?',
      'Avez-vous une direction artistique événementielle ou êtes-vous en simple exécution de charte ?',
      'La signalétique est-elle imprimée localement et installée par vous ?',
      'L\'animation des réseaux pendant l\'événement est-elle proposée ?',
      'Le compte-rendu post-événement est-il inclus ou en option ?',
      'La coordination avec la captation vidéo est-elle prévue ?',
      'Quels sont les délais de livraison print et le rétroplanning éditorial ?',
    ],
    whenToCallUs: 'Quand la communication doit s\'articuler avec la production et la captation. Nous calons les délais d\'impression sur le rétroplanning de production.',
    redFlags: [
      'Production print sans rétroplanning calé sur la production',
      'Pas de cohérence entre direction artistique et signalétique',
      'Pas de proposition de capitalisation post-événement',
      'Pas de coordination avec la captation',
    ],
    related: ['captation', 'photobooth', 'hotesses'],
    budgetRange: 'Identité événementielle + signalétique : 5 000 à 25 000 € HT. Animation réseaux 1 journée : 1 500 à 4 000 € HT. Compte-rendu post-event : 2 000 à 8 000 € HT.',
  },
  {
    slug: 'logistique',
    shortLabel: 'Logistique',
    cardLabel: 'Logistique & transport',
    iconKey: 'logistique',
    title: 'Comment organiser la logistique d\'un événement d\'entreprise',
    metaDescription: 'Logistique événement d\'entreprise : transferts, hébergement, accueil, gestion VIP. Coordination Plaine de l\'Ain, Lyon, Genève.',
    intro: 'Les invités retiennent un bus en retard, un parking saturé, une chambre non préparée, souvent plus que le contenu de la plénière. La logistique se pilote comme un projet, pas comme une suite d\'achats.',
    criteria: [
      { title: 'Les transferts', desc: 'Bus, navettes, taxis, transferts gare et aéroport : qui pilote, avec quel rétroplanning, quel coordinateur sur place.' },
      { title: 'L\'hébergement', desc: 'Bloc hôtel négocié, attribution des chambres VIP, envoi des informations, accompagnants. Pour 200 chambres réparties, c\'est un projet en soi.' },
      { title: 'Le parking', desc: 'Capacité dimensionnée à la jauge, signalétique d\'accès, voiturier en option, parking VIP séparé.' },
      { title: 'Le check-in invités', desc: 'Listes de présence, retardataires, accueil VIP distinct, bracelets ou badges.' },
      { title: 'Le portage matériel', desc: 'Acheminement des supports, du mobilier et des cadeaux vers le lieu, parfois sur plusieurs sites successifs.' },
      { title: 'La coordination jour J', desc: 'Un coordinateur logistique dédié, distinct du chef de projet. Talkie ou messagerie, listes de contrôle, suivi continu.' },
    ],
    questions: [
      'Qui est le coordinateur logistique dédié et avec quel canal de communication ?',
      'Quel est le rétroplanning des transferts et qui pilote le jour J ?',
      'Le bloc hôtel est-il négocié et qui gère l\'attribution VIP ?',
      'Le parking est-il dimensionné et signalé ?',
      'Le check-in invités est-il géré sur quelle plateforme ?',
      'Le portage matériel inter-sites est-il prévu ?',
      'Quel plan B en cas d\'aléa transport (panne bus, retard TGV) ?',
    ],
    whenToCallUs: 'Quand les invités viennent de loin, ou quand l\'événement dure plusieurs jours sur plusieurs sites. Nous établissons le rétroplanning, désignons un coordinateur et prévoyons les plans B.',
    redFlags: [
      'Pas de coordinateur logistique nommé',
      'Pas de rétroplanning transfert détaillé',
      'Bloc hôtel non négocié à 6 mois pour une grosse jauge',
      'Pas de plan B aléa transport',
    ],
    related: ['lieu', 'hotesses', 'securite'],
    budgetRange: 'Coordination logistique 1 jour : 1 500 à 4 000 € HT. Transferts navettes : devis sur volume. Bloc hôtel négocié : sans surcoût mais réservation 4 à 6 mois en avance.',
  },
];

export const getCategoryBySlug = (slug: string) => carnet.find((c) => c.slug === slug);
