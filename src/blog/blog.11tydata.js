// Réglages communs à tous les articles du blog (fichiers .md de ce dossier)
export default {
  layout: "layouts/article.njk",
  permalink: (data) => (data.page.fileSlug === "index" ? "/blog/" : `/blog/${data.page.fileSlug}/`),
  eleventyComputed: {
    crumbs: (data) => (data.page.fileSlug === "index" ? [{ name: "Conseils" }] : [{ name: "Conseils", url: "/blog/" }, { name: data.title }]),
    schema: (data) => {
      if (data.page.fileSlug === "index" || !data.title) return undefined;
      return JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: data.title,
        description: data.description,
        datePublished: new Date(data.page.date).toISOString().slice(0, 10),
        dateModified: new Date(data.updated || data.page.date).toISOString().slice(0, 10),
        inLanguage: "fr-FR",
        image: data.image ? "https://www.hygi3d.fr" + data.image : "https://www.hygi3d.fr/assets/img/partage-hygi3d.jpg",
        author: { "@type": "Organization", name: "HYGI3D", url: "https://www.hygi3d.fr/" },
        publisher: { "@id": "https://www.hygi3d.fr/#organisation" },
        mainEntityOfPage: "https://www.hygi3d.fr" + data.page.url
      });
    }
  }
};
