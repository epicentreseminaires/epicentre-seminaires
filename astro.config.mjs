import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Site déployé via GitHub Pages avec custom domain epicentre-seminaires.fr.
// Le CNAME dans /public/ assure le bon domaine ; le site Astro est servi à la racine.
//
// Architecture : un seul site, l'agence Plaine de l'Ain. Le sous-site du lieu
// d'Épinac a été dépublié en septembre 2026 ; ses anciennes URLs et celles de
// la structure historique /plaine-de-lain/* sont redirigées pour préserver le SEO.
export default defineConfig({
  site: 'https://epicentre-seminaires.fr',
  redirects: {
    // Pages fusionnées lors de l'épurement de septembre 2026 : moins de concepts,
    // le contenu est absorbé dans la page qui reste.
    '/a-propos/': '/agence/',
    '/equipement/': '/process/',
    '/orienter/': '/productions/',
    // Carnet d'adresses et pages « on vous oriente » retirés (décembre 2026) :
    // pages sans contenu actionnable, retirées par souci d'épure.
    '/conseiller/': '/',
    '/conseiller/lieu/': '/',
    '/conseiller/traiteur/': '/',
    '/conseiller/son-lumiere/': '/',
    '/conseiller/scene/': '/',
    '/conseiller/captation/': '/',
    '/conseiller/photobooth/': '/',
    '/conseiller/mobilier/': '/',
    '/conseiller/animation/': '/',
    '/conseiller/securite/': '/',
    '/conseiller/hotesses/': '/',
    '/conseiller/communication/': '/',
    '/conseiller/logistique/': '/',
    '/orienter/team-building/': '/productions/',
    '/orienter/salon-stand/': '/productions/',
    '/orienter/evenement-prive/': '/productions/',
    '/orienter/location-materiel-sec/': '/productions/',
    // Slugs production fusionnés ou retirés (mai 2026)
    '/productions/convention-entreprise/': '/productions/pleniere-entreprise/',
    '/productions/captation-multicam/': '/productions/',
    // Anciennes URLs /plaine-de-lain/* → racine
    '/plaine-de-lain/': '/',
    '/plaine-de-lain/agence/': '/agence/',
    '/plaine-de-lain/productions/': '/productions/',
    '/plaine-de-lain/realisations/': '/realisations/',
    '/plaine-de-lain/contact/': '/contact/',
    '/plaine-de-lain/seminaire-amberieu-en-bugey/': '/seminaire-amberieu-en-bugey/',
    '/plaine-de-lain/seminaire-lagnieu/': '/seminaire-lagnieu/',
    '/plaine-de-lain/seminaire-meximieux/': '/seminaire-meximieux/',
    '/plaine-de-lain/seminaire-saint-vulbas/': '/seminaire-saint-vulbas/',
    '/plaine-de-lain/seminaire-perouges/': '/seminaire-perouges/',
    // Sous-site d'Épinac dépublié en septembre 2026 : les anciennes URLs
    // retombent sur l'accueil plutôt que sur un domaine mort.
    '/epinac/': '/',
    '/epinac/le-domaine/': '/',
    '/epinac/productions/': '/',
    '/epinac/contact/': '/',
    '/epinac/seminaire-autun/': '/',
    '/epinac/seminaire-beaune/': '/',
    '/epinac/seminaire-le-creusot/': '/',
    '/epinac/seminaire-depuis-dijon/': '/',
    '/epinac/seminaire-depuis-geneve/': '/',
    '/epinac/seminaire-depuis-lyon/': '/',
    '/epinac/seminaire-depuis-macon/': '/',
    '/epinac/seminaire-depuis-paris/': '/',
  },
  integrations: [
    tailwind(),
    sitemap({
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: new Date(),
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr-FR' },
      },
      filter: (page) => !page.includes('/merci/') && !page.includes('/plaine-de-lain/') && !page.includes('/epinac/'),
      serialize(item) {
        // Priorités SEO sur-mesure : la home et le hub Épinac tirent le plus
        const url = item.url;
        if (url === 'https://epicentre-seminaires.fr/') item.priority = 1.0;
        else if (url.endsWith('/epinac/')) item.priority = 0.9;
        // Pages lieux Plaine SEO porteuses (cocon géo)
        else if (/\/seminaire-(amberieu|lagnieu|meximieux|saint-vulbas|perouges|montluel|miribel|bellegarde|beynost-dagneux|villars-les-dombes|au-vert-pres-de-lyon)/.test(url)) item.priority = 0.85;
        else if (url === 'https://epicentre-seminaires.fr/ain/') item.priority = 0.85;
        // Pages géo étendues (Lyon, Bourg, Genève, Mâcon, Oyonnax)
        else if (/\/agence-evenementielle-(lyon|bourg|geneve|macon|oyonnax|grenoble|annecy)/.test(url)) item.priority = 0.85;
        // Pages catégorie lexique (15 pages SEO porteuses pour glossaire)
        else if (url.match(/\/lexique\/[a-z]+\/$/)) item.priority = 0.8;
        // Pages production formats
        else if (url.match(/\/productions\/[a-z-]+\/$/)) item.priority = 0.8;
        // Articles journal stratégiques : piliers GEO et longue traîne institutionnelle
        else if (/\/journal\/(modelisation-3d|inauguration-industrielle-pipa|evenement-groupama|reunion-confidentielle|evenement-entre-lyon-geneve|pleniere-gala-evenement|lieux-seminaire-evenement|convention-ekinox|valexpo-oyonnax|business-center-dirigeants)/.test(url)) item.priority = 0.85;
        // Articles journal : porteurs de longue traîne
        else if (url.includes('/journal/') && !url.endsWith('/journal/')) item.priority = 0.75;
        // Pages structurantes (process, equipement, agence, productions, realisations)
        else if (/\/(agence|productions|realisations|process|journal)\/$/.test(url)) item.priority = 0.7;
        // Pages contact : moins prioritaires (transactionnelles)
        else if (url.includes('/contact/')) item.priority = 0.5;
        else item.priority = 0.7;
        return item;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
  trailingSlash: 'always',
});
