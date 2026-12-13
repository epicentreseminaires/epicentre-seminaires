// Configuration centralisée du site.
// Modifie une fois ici, ça se propage partout.

// Adresse de contact : protégée contre la collecte par les robots.
//
// L'adresse n'apparaît jamais en clair dans le HTML. Elle est stockée en deux
// morceaux et reconstituée dans le navigateur par le script de Base.astro :
// - un lien <a data-mail> reçoit le mailto au chargement ;
// - un élément <… data-mail-text> reçoit l'adresse en texte ;
// - un formulaire <form data-formsubmit> reçoit son action FormSubmit.
// Sans JavaScript, le visiteur voit MAIL_FALLBACK_TEXT et les liens mènent à /contact/.
export const MAIL_USER = 'contact';
export const MAIL_DOMAIN = 'epicentre-seminaires.fr';
export const MAIL_FALLBACK_TEXT = `${MAIL_USER} [at] ${MAIL_DOMAIN}`;

// Formulaires : service FormSubmit (https://formsubmit.co).
// Si vous retrouvez le mail d'activation FormSubmit, il contient un identifiant
// aléatoire (une suite de lettres et chiffres) qui remplace l'adresse dans l'URL.
// Collez-le ici : l'adresse ne sera même plus reconstituée pour les formulaires.
export const FORMSUBMIT_ID = '';

// Téléphone : NE PAS afficher sur les pages du site.
// Conservé uniquement pour les mentions légales, où la LCEN impose des
// coordonnées permettant de joindre l'éditeur. Tout le reste du parcours
// passe par le formulaire ou par mail.
export const CONTACT_PHONE_DISPLAY = '07 44 98 00 15';
export const CONTACT_PHONE_HREF = 'tel:+33744980015';

// URL canonique du site (utilisée pour SEO, og:image, sitemap)
export const SITE_URL = 'https://epicentre-seminaires.fr';
