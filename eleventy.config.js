export function aVille(nom) {
  if (nom.startsWith("Les ")) return "aux " + nom.slice(4);
  if (nom.startsWith("Le ")) return "au " + nom.slice(3);
  if (nom.startsWith("La ")) return "à la " + nom.slice(3);
  return "à " + nom;
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/assets/img/favicon.png": "favicon.png" });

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
