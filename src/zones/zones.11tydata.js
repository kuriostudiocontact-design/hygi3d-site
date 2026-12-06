import { aVille } from "../../eleventy.config.js";

// FAQ propre à chaque ville : affichée sur la page ET reprise dans les données structurées FAQPage
export default {
  eleventyComputed: {
    faqItems: (data) => {
      const v = data.ville;
      if (!v) return undefined;
      const cps = v.cp.join(", ");
      const agence = v.zone === "lyon"
        ? "notre agence de Lyon"
        : v.slug === "les-alluets-le-roi"
          ? "notre siège, ici même aux Alluets-le-Roi"
          : v.slug === "villiers-saint-frederic"
          ? "notre agence, ici même à Villiers-Saint-Frédéric"
          : "notre agence de Villiers-Saint-Frédéric, au cœur des Yvelines";
      return [
        { q: `Intervenez-vous ${aVille(v.nom)} ?`, a: `Oui. HYGI3D intervient ${aVille(v.nom)} (${cps}) et dans les communes voisines depuis ${agence}, pour les particuliers comme pour les professionnels.` },
        { q: `Quels nuisibles traitez-vous ${aVille(v.nom)} ?`, a: "Rats et souris (dératisation), punaises de lit, cafards et blattes, puces et fourmis (désinsectisation), ainsi que la désinfection de locaux, vide-ordures et locaux poubelles." },
        { q: `Combien coûte une intervention ${aVille(v.nom)} ?`, a: "Le prix dépend du nuisible, de la surface et du niveau d’infestation. Le devis par téléphone est gratuit : appelez le 06 66 55 10 44. Si une visite sur place est nécessaire, elle coûte 70 € TTC, déduits de la facture si vous acceptez le devis." },
        { q: "Locataire, propriétaire, copropriété : qui doit payer le traitement ?", a: "Cela dépend de l’origine de l’infestation et du bail. Depuis la loi ELAN de 2018, un logement loué doit être exempt d’espèces nuisibles et parasites au moment de la location. Pour les parties communes, c’est en général au syndic d’intervenir. En cas de doute, renseignez-vous auprès de votre bailleur ou de l’ADIL." },
        { q: "Vos techniciens sont-ils certifiés ?", a: "Oui : l’équipe HYGI3D détient le Certibiocide, le certificat obligatoire pour utiliser les produits biocides professionnels contre les rongeurs et les insectes, et le tient à jour." }
      ];
    }
  }
};
