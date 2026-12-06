export function aVille(nom) {
  if (nom.startsWith("Les ")) return "aux " + nom.slice(4);
  if (nom.startsWith("Le ")) return "au " + nom.slice(3);
  if (nom.startsWith("La ")) return "à la " + nom.slice(3);
  return "à " + nom;
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/assets/img/favicon.png": "favicon.png" });

  // Photos : sert la version WebP (plus légère) et une version réduite pour les petits écrans.
  // Les JPG restent pour les aperçus de partage (og:image) et les données structurées.
  const PHOTOS = {
    deratisation: [1400, 800, "(max-width:640px) 100vw, (max-width:1100px) 50vw, 600px"],
    desinfection: [1400, 800, "(max-width:640px) 100vw, (max-width:1100px) 50vw, 600px"],
    punaises: [1400, 800, "(max-width:640px) 100vw, (max-width:1100px) 50vw, 600px"],
    portrait: [820, 480, "(max-width:640px) 86vw, 440px"],
    intervention: [1774, 800, "(max-width:1200px) 100vw, 1150px"],
  };
  eleventyConfig.addTransform("photos-webp", function (html) {
    if (!(this.page.outputPath || "").endsWith(".html")) return html;
    return html.replace(/<img([^>]*?) src="\/assets\/img\/([a-z]+)\.jpg"/g, (m, before, name) => {
      const p = PHOTOS[name];
      if (!p) return m;
      return `<img${before} src="/assets/img/${name}.webp" srcset="/assets/img/${name}-${p[1]}.webp ${p[1]}w, /assets/img/${name}.webp ${p[0]}w" sizes="${p[2]}"`;
    });
  });

  // Articles du blog, du plus récent au plus ancien
  eleventyConfig.addCollection("articles", (api) =>
    api.getFilteredByGlob("src/blog/*.md").sort((a, b) => b.date - a.date)
  );

  // Date en français : 3 décembre 2026
  eleventyConfig.addFilter("dateFr", (d) =>
    new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));

  // "CA Versailles Grand Parc (CAVGP)" -> "Communauté d'agglomération Versailles Grand Parc"
  eleventyConfig.addFilter("epciNom", (s) => {
    if (!s) return "";
    return s
      .replace(/\s*\([^)]*\)\s*$/, "")
      .replace(/^CA de /, "Communauté d’agglomération de ")
      .replace(/^CA /, "Communauté d’agglomération ")
      .replace(/^CU /, "Communauté urbaine ")
      .replace(/^CC /, "Communauté de communes ");
  });

  // "à Versailles", "au Chesnay-Rocquencourt", "aux Alluets-le-Roi"
  eleventyConfig.addFilter("aVille", aVille);

  eleventyConfig.addFilter("absoluteUrl", (path, base) => new URL(path, base).toString());
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("otherCities", (cities, slug, zone, n) =>
    cities.filter((c) => c.slug !== slug && c.zone === zone).slice(0, n)
  );

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md", "html"]
  };
}
