// Formats : ce qu'on produit en clé en main, et ce qu'on oriente vers d'autres.
//
// Deux familles distinctes :
// - « on fait » : production complète, périmètre de niche d'Epicentre.
// - « on oriente » : on ne produit pas mais on connaît qui le fait bien. Service
//   public et SEO complémentaire : on capture les requêtes même quand on ne
//   produit pas, en orientant honnêtement vers le bon interlocuteur.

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

export type FormatType = 'on-fait' | 'on-oriente';

export type FormatEntry = {
  slug: string;
  type: FormatType;
  shortLabel: string;
  cardLabel: string;
  iconKey: IconKey;
  title: string;
  metaDescription: string;
  intro: string;
  /** URL d'une image cinéma 21:9 affichée en hero de la fiche format. Optionnel. */
  cover?: string;
  // Pour les formats « on fait »
  definition?: string;
  method?: { title: string; desc: string }[];
  dispositif?: { label: string; desc: string }[];
  schedule?: { time: string; label: string; desc?: string }[];
  budgetRange?: string;
  relatedCarnet?: string[];
  // Pour les formats « on oriente »
  whyNotUs?: string;
  bestApproach?: string;
  whoToCall?: string;
};

export const formats: FormatEntry[] = [
  // ============================================================
  // CE QU'ON FAIT
  // ============================================================
  {
    slug: 'pleniere-entreprise',
    type: 'on-fait',
    shortLabel: 'Conférence',
    cardLabel: 'Conférence, congrès, plénière',
    iconKey: 'scene',
    title: 'Conférence, congrès, plénière d\'entreprise : production scénographiée',
    metaDescription: 'Plénière, conférence, congrès d\'entreprise dans la Plaine de l\'Ain, l\'Ain et Lyon : scène, son, lumière, vidéo, IMAG. Production complète.',
    intro: 'Conférence, congrès et plénière reposent sur la même mécanique : un public assis, une scène, des intervenants, un message à faire passer. Le dispositif change avec la jauge et la durée. L\'exigence reste la même : un son intelligible et une lumière au service du propos.',
    cover: 'https://enjoylife.b-cdn.net/Epicentre/congres.jpg',
    definition: 'Un public assis face à une scène. Conférence : intervenants ciblés, 2 à 4 heures, 100 à 800 personnes. Plénière : temps fort d\'un séminaire ou d\'une convention, 200 à 1 500 personnes. Congrès : plusieurs jours, intervenants multiples, ateliers parallèles, 300 à 2 000 personnes.',
    method: [
      { title: 'Cadrage du dispositif', desc: 'Jauge, durée, format des prises de parole, intervenants, message clé. Le dispositif se dimensionne à partir de là.' },
      { title: 'Scénographie 3D', desc: 'Scène, fond de scène, IMAG, lumière et mobilier modélisés à l\'échelle avant signature. Vous voyez l\'événement avant qu\'il ait lieu.' },
      { title: 'Production technique', desc: 'Son, lumière, vidéo et structure choisis dans notre carnet. Le matériel est nommé sur le devis, l\'équipe identifiée par rôle.' },
      { title: 'Conduite et régie', desc: 'Filage et raccord en amont, régie générale le jour J. Les tops sont calés, les plans B écrits.' },
    ],
    dispositif: [
      { label: 'Scène', desc: 'Praticables modulaires, gril lumière calculé à la charge, fond de scène tendu ou écran LED.' },
      { label: 'Son', desc: 'Line array de façade dimensionné à la jauge, micros HF pour les intervenants, IEM ou retours, console numérique.' },
      { label: 'Lumière', desc: 'Face découpe pour les intervenants, contres, latéraux, lyres pour les effets. Conduite programmée en amont.' },
      { label: 'Vidéo', desc: 'IMAG (retransmission des intervenants), slides, lecture vidéo, écrans LED ou vidéoprojection selon le lieu.' },
      { label: 'Captation', desc: 'Multicam pour les grandes jauges, son pris directement en régie. Livrables : best-of et intégrale.' },
      { label: 'Régie', desc: 'Régies son, lumière et vidéo, et une régie générale qui synchronise. Une personne par rôle.' },
    ],
    schedule: [
      { time: 'J-1', label: 'Montage', desc: 'Structure, son, lumière, vidéo. Calage acoustique, programmation lumière.' },
      { time: 'J 8h', label: 'Filage technique', desc: 'Filage complet en régie, raccord des transitions.' },
      { time: 'J 9h30', label: 'Filage intervenants', desc: 'Passage de chaque intervenant sur scène : micro, slides, déplacements.' },
      { time: 'J 13h30', label: 'Ouverture portes', desc: 'Accueil, café, contrôle d\'accès.' },
      { time: 'J 14h', label: 'Plénière', desc: 'Conduite en régie, captation.' },
      { time: 'J 17h', label: 'Cocktail / clôture', desc: 'Transition vers le format suivant ou clôture.' },
      { time: 'J+1', label: 'Démontage', desc: 'Restitution du lieu, inventaire du matériel, envoi des captations en post-production.' },
    ],
    budgetRange: 'Plénière 100 personnes : 8 000 à 18 000 € HT en production technique. Plénière 300 personnes : 25 000 à 50 000 € HT. Convention 800 personnes scénographiée : 60 000 à 150 000 € HT.',
    relatedCarnet: ['scene', 'son-lumiere', 'captation', 'lieu'],
  },
  {
    slug: 'gala-entreprise',
    type: 'on-fait',
    shortLabel: 'Soirée',
    cardLabel: 'Soirée d\'entreprise & remise de prix',
    iconKey: 'animation',
    title: 'Soirée d\'entreprise & remise de prix : dîner assis scénographié',
    metaDescription: 'Soirée d\'entreprise, gala, remise de prix : dîner assis scénographié, scène, animation, captation. Production complète Plaine de l\'Ain et région lyonnaise.',
    intro: 'La soirée d\'entreprise sert à rassembler et à récompenser. Dîner assis, scénographie de salle, prises de parole, remise de prix, animation : sa réussite tient aux détails de scénographie et à la fluidité du déroulé.',
    cover: 'https://enjoylife.b-cdn.net/Epicentre/epicentre-villieu.jpg',
    definition: 'Dîner d\'entreprise avec programme scénique : prises de parole, remises de prix, animation, parfois spectacle. 100 à 1 200 personnes. Lieu privatisé (château, hôtel, salle communale) ou salle aménagée. Durée : 4 à 6 heures. Souvent en clôture d\'une conférence, d\'un congrès ou d\'un événement de recrutement.',
    method: [
      { title: 'Direction scénographique', desc: 'Identité visuelle propre à la soirée : couleurs, mobilier, fleurs, lumière d\'ambiance, fond de scène.' },
      { title: 'Production scène', desc: 'Scène dimensionnée pour les prises de parole et les artistes éventuels. Son et lumière réglés pour l\'intelligibilité et pour l\'ambiance.' },
      { title: 'Conduite serrée', desc: 'Chaque tableau (entrée, prise de parole, remise de prix, intermède, dessert, danse) calé à la minute, sans temps mort.' },
      { title: 'Coordination traiteur', desc: 'Service tenu sur toute la jauge : rythme des plats, régimes alimentaires, fluidité. Le service donne son rythme à la soirée.' },
    ],
    dispositif: [
      { label: 'Scène & fond de scène', desc: 'Praticables, fond tissu tendu ou écran LED, vidéos d\'introduction pour les remises de prix, lumière dédiée.' },
      { label: 'Son ambiance et scène', desc: 'Diffusion d\'ambiance pendant le dîner, plein régime pour les prises de parole, DJ ou groupe en fin de soirée.' },
      { label: 'Lumière d\'ambiance', desc: 'Suspensions décoratives, projecteurs teintés, gobos logo, transitions douces entre les tableaux.' },
      { label: 'Mobilier & décor', desc: 'Tables rondes ou en chevron, nappage, art de la table, centres de table, mange-debout pour le cocktail.' },
      { label: 'Animation', desc: 'Maître de cérémonie, intermède artistique, vidéos, DJ ou groupe. Voir la fiche animation pour les critères de choix.' },
      { label: 'Captation', desc: 'Photographe, photobooth en option, vidéaste pour un film de synthèse.' },
    ],
    budgetRange: 'Gala 150 personnes : 35 000 à 80 000 € HT (production + scénographie + animation, hors traiteur). Gala 500 personnes scénographié : 150 000 à 400 000 € HT.',
    relatedCarnet: ['traiteur', 'animation', 'mobilier', 'son-lumiere', 'photobooth'],
  },
  {
    slug: 'lancement-produit',
    type: 'on-fait',
    shortLabel: 'Lancement',
    cardLabel: 'Lancement de produit',
    iconKey: 'captation',
    title: 'Lancement de produit : reveal scénographié + presse',
    metaDescription: 'Lancement de produit en entreprise : reveal scénographié, dispositif presse, captation, communication. Production complète et coordination.',
    intro: 'Le lancement de produit est un événement de communication. Le dévoilement doit produire un effet visuel net. Le dispositif presse prépare la reprise médiatique. La captation alimente la communication des semaines suivantes.',
    cover: 'https://enjoylife.b-cdn.net/Epicentre/presentation.png',
    definition: 'Événement qui dévoile un produit, un service ou une marque, en interne (équipes, distributeurs) ou en externe (presse, clients, partenaires). 100 à 800 personnes. Déroulé type : attente, prise de parole, dévoilement, démonstration, cocktail.',
    method: [
      { title: 'Conception du dévoilement', desc: 'Le moment du dévoilement se conçoit en amont : lumière, vidéo, son, parfois mécanique scénique.' },
      { title: 'Dispositif presse', desc: 'Espace presse, dossier de presse, photos HD, dirigeants disponibles pour les interviews, embargo et calendrier de diffusion.' },
      { title: 'Captation et direct', desc: 'Multicam pour l\'archive, formats courts pour les réseaux le jour même, diffusion en direct possible pour un public à distance.' },
      { title: 'Communication après l\'événement', desc: 'Film de synthèse, communiqué, formats pour les réseaux, page bilan.' },
    ],
    dispositif: [
      { label: 'Scène et dispositif de dévoilement', desc: 'Rideau, projection mapping, bascule lumière, mécanique scénique selon le budget.' },
      { label: 'Vidéo', desc: 'Teaser, film de présentation, contenu du dévoilement, produits en amont dans la direction artistique de l\'événement.' },
      { label: 'Espace produit', desc: 'Showroom dédié, démonstrations, prise en main, mise en lumière.' },
      { label: 'Dispositif presse', desc: 'Espace interview, fond presse logoté, dossier de presse imprimé et numérique, photographe officiel.' },
      { label: 'Cocktail', desc: 'Après le dévoilement, pour les échanges. En général en mange-debout.' },
      { label: 'Captation multicam et direct', desc: 'Voir la fiche captation. Le contenu sert ensuite à la communication.' },
    ],
    budgetRange: 'Lancement interne 100 personnes : 25 000 à 60 000 € HT. Lancement presse + clients 300 personnes scénographié : 80 000 à 250 000 € HT. Lancement majeur avec mapping et show : 300 000 € HT et plus.',
    relatedCarnet: ['captation', 'scene', 'communication', 'photobooth', 'son-lumiere'],
  },
  {
    slug: 'inauguration-site',
    type: 'on-fait',
    shortLabel: 'Inauguration',
    cardLabel: 'Inauguration de site',
    iconKey: 'logistique',
    title: 'Inauguration de site industriel ou de bâtiment',
    metaDescription: 'Inauguration de site industriel ou de bâtiment dans la Plaine de l\'Ain et l\'Ain : discours, captation, presse, cocktail. Coordination ERP.',
    intro: 'L\'inauguration associe un dispositif événementiel et des contraintes industrielles : site en activité, règles de sécurité propres, présence officielle (élus, presse, dirigeants), invités venus de loin. Elle se pilote avec les codes des deux milieux.',
    cover: 'https://enjoylife.b-cdn.net/Epicentre/inauguration-plainedel%27ain.jpg',
    definition: 'Cérémonie officielle qui marque l\'ouverture, l\'agrandissement ou la livraison d\'un site (usine, plateforme logistique, bâtiment institutionnel). 100 à 600 personnes. Présence fréquente d\'élus, de la presse et des partenaires économiques.',
    method: [
      { title: 'Coordination industrielle', desc: 'Plan de prévention, coordination HSE avec le site, accès véhicules, parcours visiteurs sécurisé, EPI selon les zones.' },
      { title: 'Protocole officiel', desc: 'Ordre des prises de parole, accueil des élus, dispositif presse, photos officielles.' },
      { title: 'Scénographie sur site', desc: 'Adaptation à l\'environnement industriel : tente CTS en extérieur, scène mobile, éclairage maîtrisé, sonorisation sur grandes distances.' },
      { title: 'Dispositif visite', desc: 'Parcours guidé, animateurs techniques briefés, signalétique de sécurité, gestion du flux d\'invités.' },
    ],
    dispositif: [
      { label: 'Espace cérémonie', desc: 'Tente CTS ou hall équipé, scène modulaire, son adapté à l\'acoustique du lieu, souvent réverbérante.' },
      { label: 'Visite de site', desc: 'Parcours sécurisé, panneaux explicatifs, animateurs techniques, contrôle d\'accès aux zones sensibles.' },
      { label: 'Presse et captation', desc: 'Zone presse, photographe officiel, photos diffusables, captation des prises de parole.' },
      { label: 'Cocktail', desc: 'Espace traiteur abrité. Traiteur au fait des contraintes industrielles : hygiène, accès véhicules.' },
      { label: 'Sécurité', desc: 'Service d\'ordre, contrôle d\'accès des invités, coordination avec la sécurité du site.' },
      { label: 'Logistique', desc: 'Parking dimensionné, navettes depuis la gare ou les hôtels, accueil multilingue si besoin.' },
    ],
    budgetRange: 'Inauguration site industriel 200 personnes : 30 000 à 80 000 € HT. Inauguration majeure avec ministre + presse : 100 000 à 250 000 € HT.',
    relatedCarnet: ['securite', 'logistique', 'communication', 'lieu', 'hotesses'],
  },
  {
    slug: 'concert-entreprise',
    type: 'on-fait',
    shortLabel: 'Concert',
    cardLabel: 'Concert privé d\'entreprise',
    iconKey: 'son-lumiere',
    title: 'Concert privé d\'entreprise : production scénique complète',
    metaDescription: 'Concert privé d\'entreprise : booking artistique, scène, son grand format, lumière, sécurité spectateurs. Production Plaine de l\'Ain, Lyon, Genève.',
    intro: 'Le concert privé sert à fidéliser ou à récompenser. Booking, scène, son grand format, sécurité des spectateurs : sa production obéit à des règles propres, différentes de celles d\'une conférence ou d\'une soirée.',
    cover: 'https://enjoylife.b-cdn.net/Epicentre/concert.jpg',
    definition: 'Concert d\'un artiste ou d\'un groupe dans un cadre privé : showcase, soirée d\'équipe, clôture de congrès, lancement. 200 à 5 000 personnes. Implique les relations avec l\'artiste, le rider technique, la sécurité des spectateurs, les déclarations SACEM et les autorisations ERP/CTS.',
    method: [
      { title: 'Booking artistique', desc: 'Choix adapté au public et au budget, négociation du cachet, contrat, lecture du rider technique et hospitality.' },
      { title: 'Production scénique', desc: 'Scène dimensionnée à la jauge, son grand format, lumière concert, backline selon rider, loges.' },
      { title: 'Sécurité spectateurs', desc: 'Barrière de scène, stewards, plan de prévention, circulation des flux, ouverture des portes encadrée.' },
      { title: 'Captation et droits', desc: 'Captation soumise à l\'accord de l\'artiste, droits SACEM, livraison prévue au contrat.' },
    ],
    dispositif: [
      { label: 'Scène concert', desc: 'Gril lourd avec calculs de charge, retours, backstage, accès artistes, rampes techniques.' },
      { label: 'Son grand format', desc: 'Line array dimensionné à la jauge et au lieu, retours wedge ou IEM, consoles façade et retours, ingénieurs son fournis ou coordonnés avec l\'équipe de l\'artiste.' },
      { label: 'Lumière concert', desc: 'Lyres asservies, blinders, suiveurs, machines à brouillard, conduite live ou programmée selon l\'artiste.' },
      { label: 'Backline', desc: 'Matériel fourni selon le rider : batterie, amplis, claviers, percussions. Coordination avec le tour manager.' },
      { label: 'Loges artistes', desc: 'Espace privatif sécurisé, hospitality selon rider, accès véhicule.' },
      { label: 'Sécurité', desc: 'Barrière de scène, stewards accrédités, agents de sécurité, plan de prévention validé en amont, lien avec les secours.' },
    ],
    budgetRange: 'Showcase intimiste 200 personnes : 30 000 à 80 000 € HT (production technique hors cachet artiste). Concert clôture de convention 800 personnes : 80 000 à 200 000 € HT. Concert majeur avec tête d\'affiche : varie fortement selon le cachet artistique.',
    relatedCarnet: ['son-lumiere', 'scene', 'securite', 'captation'],
  },
  {
    slug: 'evenement-recrutement',
    type: 'on-fait',
    shortLabel: 'Recrutement',
    cardLabel: 'Événement de recrutement Plaine de l\'Ain',
    iconKey: 'communication',
    title: 'Événement de recrutement Plaine de l\'Ain : production scénographiée',
    metaDescription: 'Événement de recrutement scénographié dans la Plaine de l\'Ain : forum entreprises, job dating, branding employeur. Production complète.',
    intro: 'Le bassin de la Plaine de l\'Ain concentre des besoins de recrutement importants : logistique, industrie, services, distribution. Un événement de recrutement se distingue d\'un simple forum par sa scénographie et la place donnée à la marque employeur. Il peut se prolonger par une soirée ou un concert.',
    cover: 'https://enjoylife.b-cdn.net/Epicentre/recrutement.jpg',
    definition: 'Événement organisé par une entreprise ou un groupement d\'entreprises pour attirer, qualifier et engager des candidats : forum métiers, job dating, portes ouvertes industrielles, soirée de recrutement. 100 à 2 000 candidats sur la journée.',
    method: [
      { title: 'Stratégie marque employeur', desc: 'Direction artistique alignée sur la communication RH, identité visuelle dédiée, discours employeur décliné sur tous les supports.' },
      { title: 'Scénographie d\'accueil', desc: 'Parcours candidat pensé de bout en bout, espaces d\'attente confortables, marque visible dès l\'arrivée, collecte simple des données candidats.' },
      { title: 'Dispositifs candidat', desc: 'Espaces de présentation, salles d\'entretien équipées, démonstrations métiers, mises en situation pour les postes opérationnels.' },
      { title: 'Animation soirée', desc: 'En option, une soirée (DJ, concert, cocktail) prolonge l\'événement.' },
    ],
    dispositif: [
      { label: 'Espace forum', desc: 'Stands employeur scénographiés, signalétique métiers, bornes d\'orientation, kits candidat (programme, plan, badge).' },
      { label: 'Salles d\'entretien', desc: 'Modulaires, équipées d\'une tablette ou d\'un écran, horaires affichés, isolation acoustique.' },
      { label: 'Espace de présentation', desc: 'Scène avec son et lumière pour les prises de parole employeur, les présentations métiers, les témoignages de salariés.' },
      { label: 'Démonstrations métiers', desc: 'Modules qui montrent le quotidien des postes, ateliers animés, mises en situation pour les profils techniques.' },
      { label: 'Identité visuelle', desc: 'Signalétique cohérente, totems, écrans LED, kits candidat, vestiaire, photobooth en option.' },
      { label: 'Soirée combinée', desc: 'Cocktail, DJ ou concert privé pour les candidats retenus. Voir les fiches soirée et concert.' },
    ],
    budgetRange: 'Forum recrutement scénographié 500 candidats : 25 000 à 60 000 € HT. Événement employeur de plus de 1 000 candidats avec soirée : 80 000 à 200 000 € HT.',
    relatedCarnet: ['communication', 'mobilier', 'son-lumiere', 'animation', 'hotesses'],
  },
  {
    slug: 'reunion-strategique',
    type: 'on-fait',
    shortLabel: 'Réunion stratégique',
    cardLabel: 'Réunion stratégique en business center',
    iconKey: 'mobilier',
    title: 'Réunion stratégique d\'entreprise : business center, écran XXL, traiteur',
    metaDescription: 'Réunion stratégique d\'une journée ou demi-journée : salle privée, écran TV XXL, traiteur, scénographie soignée. Plaine de l\'Ain et Lyon.',
    intro: 'Une réunion en petit comité demande la même rigueur qu\'un événement à grande jauge : silence, écran adapté, son intelligible, sièges tenables sur une journée, repas calés sur l\'ordre du jour.',
    cover: 'https://enjoylife.b-cdn.net/Epicentre/business-center.jpg',
    definition: 'Réunion de 8 à 30 personnes, sur une journée ou une demi-journée, en business center, hôtel ou lieu privatisé. Comité de direction, conseil d\'administration, séminaire stratégique restreint, comité d\'investissement, négociation. Le confort, la confidentialité et la qualité audiovisuelle priment sur le spectaculaire.',
    method: [
      { title: 'Choix de la salle', desc: 'Business center adapté au nombre, écran de 75 à 110 pouces selon la salle, isolation acoustique et confidentialité vérifiées avec le lieu.' },
      { title: 'Scénographie de réunion', desc: 'Disposition de table (U, chevron, ovale), écran placé à bonne hauteur et bonne distance, lumière réglable, sièges confortables pour la journée.' },
      { title: 'Production audiovisuelle', desc: 'Écran au bon format, sonorisation discrète, enregistrement si les décisions doivent être archivées, visioconférence pour les participants à distance.' },
      { title: 'Repas et pauses', desc: 'Café d\'accueil, déjeuner assis ou buffet selon le rythme de la journée, pauses alignées sur l\'ordre du jour.' },
    ],
    dispositif: [
      { label: 'Salle privée', desc: 'Business center, isolation acoustique, occultation de la lumière naturelle, climatisation.' },
      { label: 'Écran TV XXL', desc: '75 à 110 pouces selon la salle, hauteur réglée pour une lecture assise, enceintes complémentaires en cas de visioconférence multi-sites.' },
      { label: 'Mobilier ergonomique', desc: 'Table en U, chevron ou ovale, sièges ergonomiques pour la journée, paperboards.' },
      { label: 'Captation discrète', desc: 'Enregistrement audio des décisions, transcription, transmission sécurisée. En option, captation vidéo confidentielle.' },
      { label: 'Traiteur', desc: 'Café d\'accueil, déjeuner assis ou buffet, pauses selon l\'ordre du jour, boissons en libre-service.' },
      { label: 'Confidentialité', desc: 'Badges d\'accès, aucun affichage public du nom de la réunion, accords de confidentialité signés par les hôtesses et les techniciens, téléphones laissés en zone tampon.' },
    ],
    budgetRange: 'Réunion stratégique 12 personnes journée : 1 200 à 3 500 € HT (salle, écran, traiteur). Réunion direction 20 personnes 1 jour avec captation et confidentialité renforcée : 3 500 à 8 000 € HT.',
    relatedCarnet: ['lieu', 'traiteur'],
  },
  {
    slug: 'evenement-sur-mesure',
    type: 'on-fait',
    shortLabel: 'Sur-mesure',
    cardLabel: 'Événement sur-mesure',
    iconKey: 'lieu',
    title: 'Événement sur-mesure : votre format, votre lieu, votre dispositif',
    metaDescription: 'Événement entreprise sur-mesure : construction éphémère, marquise scénographiée, format hybride. Plaine de l\'Ain, terrain privé, site industriel.',
    intro: 'Certains projets sortent des formats habituels : une marquise montée dans un champ, une journée qui enchaîne conférence, concert et cocktail dînatoire, un événement de plusieurs jours sur un site privé, un lieu à équiper entièrement. Nous prenons alors en charge la conception de la structure éphémère, la production technique et la coordination logistique.',
    cover: 'https://enjoylife.b-cdn.net/Epicentre/epicentre_hero.jpg',
    definition: 'Événement dont le format, le lieu ou le dispositif sort du standard. Construction éphémère possible (marquise, chapiteau, structure tendue) sur terrain privé ou site industriel. Format hybride combinant plusieurs déroulés. 100 à 2 000 personnes.',
    method: [
      { title: 'Cadrage du projet', desc: 'On part de votre intention, pas d\'un format figé : lieu envisagé, jauge, durée, calendrier, message.' },
      { title: 'Conception architecturale éphémère', desc: 'Si le lieu est nu : modélisation 3D de la structure (marquise, chapiteau CTS, scène extérieure), plan d\'implantation, calculs de charge et de sécurité, dossiers ERP.' },
      { title: 'Production technique intégrée', desc: 'Son, lumière, vidéo et scénographie dimensionnés au dispositif. Prestataires choisis selon les contraintes du projet.' },
      { title: 'Coordination logistique', desc: 'Accès véhicules, électricité, accueil, traiteur, hébergement, transferts, signalétique.' },
    ],
    dispositif: [
      { label: 'Structure éphémère', desc: 'Marquise cristal, chapiteau CTS, tente vitrée, structure tendue. Calculs au vent, ancrage, dossier sécurité, montage et démontage.' },
      { label: 'Scène et production', desc: 'Scène modulaire, gril lumière accroché à la structure, son et vidéo selon le format.' },
      { label: 'Aménagement intérieur', desc: 'Plancher si le terrain est irrégulier, mobilier, chauffage ou climatisation selon la saison, sanitaires et vestiaires temporaires.' },
      { label: 'Alimentation', desc: 'Raccordement à une source existante ou groupes électrogènes silencieux dimensionnés à la consommation, distribution sécurisée.' },
      { label: 'Sécurité ERP/CTS', desc: 'Dossier sécurité monté en amont, validation préfectorale, plan de prévention, agents de sécurité, plan d\'évacuation, passage en commission.' },
      { label: 'Coordination terrain', desc: 'Chef de projet dédié, régie générale le jour J, une équipe par poste, gestion des aléas du lieu (météo, accès, voisinage).' },
    ],
    budgetRange: 'Marquise scénographiée 200 personnes en plein air avec production technique : 80 000 à 200 000 € HT. Format hybride 500 personnes multi-jours en site privé : 250 000 à 700 000 € HT et plus selon la complexité du dispositif.',
    relatedCarnet: ['lieu', 'logistique', 'son-lumiere', 'scene', 'securite', 'traiteur'],
  },

  // ============================================================
  // CE QU'ON ORIENTE
  // ============================================================
  {
    slug: 'team-building',
    type: 'on-oriente',
    shortLabel: 'Team building',
    cardLabel: 'Team building',
    iconKey: 'animation',
    title: 'Team building d\'entreprise : pourquoi on vous oriente',
    metaDescription: 'Team building d\'entreprise : critères de choix, formats, prestataires. On ne produit pas mais on vous oriente vers les bons interlocuteurs.',
    intro: 'Le team building n\'est pas notre métier. Il a ses spécialistes et ses formats. Quand on nous le demande, nous orientons vers des confrères dont c\'est le métier.',
    whyNotUs: 'Nous produisons des événements à enjeu scénique : plénières, soirées, lancements, captation. Le team building demande d\'autres compétences : animation, pédagogie, encadrement d\'activités.',
    bestApproach: 'Commencez par préciser l\'objectif : cohésion d\'équipe (séminaire avec activité), récompense (sortie, voyage), travail collectif (atelier, hackathon). Chaque objectif appelle un prestataire différent. Un objectif flou est la première cause d\'échec.',
    whoToCall: 'Une agence spécialisée en team building. Si l\'activité s\'inscrit dans une convention dont nous assurons la production, nous coordonnons avec votre prestataire : la régie générale prend le relais aux transitions.',
  },
  {
    slug: 'salon-stand',
    type: 'on-oriente',
    shortLabel: 'Salon, stand',
    cardLabel: 'Salon & stand',
    iconKey: 'mobilier',
    title: 'Salon professionnel et stand : pourquoi on vous oriente',
    metaDescription: 'Salon, stand professionnel : critères de choix, prestataires, logistique. On ne produit pas mais on conseille les bons interlocuteurs.',
    intro: 'Le salon et le stand sont une discipline à part : standistes, scénographie commerciale, flux de visiteurs, collecte de contacts. Ce n\'est pas notre métier.',
    whyNotUs: 'Un stand n\'a presque rien à voir avec une plénière. Montage en quelques heures, règlement du salon, surface réduite, objectifs commerciaux : ces contraintes demandent des spécialistes.',
    bestApproach: 'Cadrez d\'abord l\'objectif : stand d\'image, démonstration produit ou collecte de contacts. Chaque objectif change le brief et l\'animation du stand. Fixez aussi le résultat attendu, pour pouvoir le mesurer.',
    whoToCall: 'Un standiste, national ou régional selon le salon. Si votre stand accueille des prises de parole (mini-conférences, démonstrations en direct), nous pouvons en produire la partie audiovisuelle et scénique.',
  },
  {
    slug: 'evenement-prive',
    type: 'on-oriente',
    shortLabel: 'Mariage, privé',
    cardLabel: 'Mariage & événement privé',
    iconKey: 'animation',
    title: 'Mariage, anniversaire, événement privé : pourquoi on vous oriente',
    metaDescription: 'Mariage, anniversaire, événement privé : critères et orientation prestataires. Hors périmètre Plaine, l\'agence intervient sur l\'angle production technique uniquement.',
    intro: 'Mariages, anniversaires et fêtes de famille ont leurs propres prestataires : organisateurs de mariage, traiteurs, photographes, DJ. Nous travaillons pour les entreprises : nous ne sommes pas le bon interlocuteur pour organiser un mariage.',
    whyNotUs: 'Un mariage obéit à des codes que les organisateurs de mariage connaissent mieux que nous. Notre méthode est pensée pour l\'événement d\'entreprise.',
    bestApproach: 'Pour un mariage de grande jauge avec un dispositif technique poussé (groupe live, scène, captation), nous pouvons assurer la seule production technique, aux côtés de votre organisateur. Pour un événement privé classique, adressez-vous directement aux spécialistes.',
    whoToCall: 'Organisateurs de mariage, traiteurs spécialisés, lieux privatisables avec coordination intégrée. Vous traitez avec eux en direct.',
  },
  {
    slug: 'location-materiel-sec',
    type: 'on-oriente',
    shortLabel: 'Location matériel',
    cardLabel: 'Location matériel sec',
    iconKey: 'logistique',
    title: 'Location de matériel événementiel : pourquoi on vous oriente',
    metaDescription: 'Location de matériel événementiel sec (son, lumière, scène, mobilier) : on n\'est pas loueur, on conseille les bons interlocuteurs.',
    intro: 'Nous ne louons pas de matériel. Notre métier est de concevoir et de piloter la production. Pour une location sèche, sans technicien sur place, nous orientons vers les loueurs spécialisés.',
    whyNotUs: 'La valeur d\'Epicentre tient au pilotage. Un loueur amortit son parc sur de nombreuses locations : ses tarifs sont plus serrés que ceux d\'une agence. Vous paieriez notre marge sans profiter de notre travail.',
    bestApproach: 'Précisez si vous cherchez du matériel seul (un loueur sera plus économique) ou un dispositif avec technicien de scène ou sonorisateur (c\'est notre métier). La frontière n\'est pas toujours nette : deux lignes par mail suffisent pour la clarifier.',
    whoToCall: 'Un loueur professionnel de la région ou un prestataire audiovisuel du bassin lyonnais. Pour une location avec technicien, écrivez-nous : nous regardons si cela relève de notre métier ou si nous vous orientons.',
  },
];

export const getFormatBySlug = (slug: string) => formats.find((f) => f.slug === slug);
export const formatsOnFait = formats.filter((f) => f.type === 'on-fait');
export const formatsOnOriente = formats.filter((f) => f.type === 'on-oriente');
