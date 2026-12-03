/* HYGI3D — interactions : diagnostic, formulaires e-mail, questionnaire */
(function () {
  var EMAIL = "contact@hygi3d.fr";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function mailto(subject, lines) {
    return "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
  }
  // Groupe de boutons à choix unique (aria-pressed)
  function chooser(root, onPick) {
    $$("[data-v]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("[data-v]", root).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        onPick(b.getAttribute("data-v"), b);
      });
    });
  }

  /* ---------- Diagnostic express ---------- */
  var PESTS = {
    rats: { label: "Rats & souris", service: "Dératisation", url: "/services/deratisation/",
      signs: "Crottes, traces de grignotage sur les emballages ou les câbles, bruits de grattement dans les cloisons la nuit, odeur d’urine.",
      method: "On repère les points d’entrée et les zones de passage, on pose des postes d’appâtage sécurisés, puis on vous conseille pour boucher les accès." },
    cafards: { label: "Cafards", service: "Désinsectisation", url: "/services/cafards/",
      signs: "Insectes qui fuient la lumière en cuisine ou salle de bain, petites crottes noires, mues, odeur rance.",
      method: "Gel insecticide ciblé dans les fissures, derrière l’électroménager et les gaines, là où ils se cachent vraiment." },
    punaises: { label: "Punaises de lit", service: "Désinsectisation", url: "/services/punaises-de-lit/",
      signs: "Piqûres groupées ou en ligne au réveil, petites taches noires sur le matelas et le sommier, traces de sang sur les draps.",
      method: "Inspection pièce par pièce, traitement de la literie, des plinthes et du mobilier, avec une fiche de préparation avant notre passage." },
    puces: { label: "Puces", service: "Désinsectisation", url: "/services/punaises-de-lit/",
      signs: "Piqûres aux chevilles, animaux qui se grattent sans arrêt, petits points noirs sur les tapis ou les couchages.",
      method: "Traitement des sols, tapis et couchages, en coordination avec le traitement de vos animaux par le vétérinaire." },
    fourmis: { label: "Fourmis", service: "Désinsectisation", url: "/services/cafards/",
      signs: "Colonnes de fourmis le long des plinthes, dans les placards ou près des points d’eau.",
      method: "On remonte la piste jusqu’au nid et on applique un appât qui détruit la colonie entière, pas seulement les ouvrières." },
    desinf: { label: "Désinfection", service: "Désinfection", url: "/services/desinfection/",
      signs: "Local à assainir après une infestation, vide-ordures ou local poubelles, surfaces exposées à un risque sanitaire.",
      method: "Nettoyage des zones à risque puis application d’un désinfectant professionnel adapté aux surfaces et à l’usage des lieux." }
  };
  var diag = $("#diagnostic");
  if (diag) {
    var st = { pest: "punaises", place: "Logement", zone: "Île-de-France" };
    var render = function () {
      var p = PESTS[st.pest];
      $("[data-out=service]", diag).textContent = p.service;
      $("[data-out=label]", diag).textContent = p.label;
      $("[data-out=signs]", diag).textContent = p.signs;
      $("[data-out=method]", diag).textContent = p.method;
      $("[data-out=more]", diag).setAttribute("href", p.url);
      $("[data-out=sum]", diag).textContent = "Votre besoin : " + p.service.toLowerCase() + " · " + p.label.toLowerCase() + " · " + st.place.toLowerCase() + " · " + st.zone + ".";
    };
    chooser($("[data-group=pest]", diag), function (v) { st.pest = v; render(); });
    chooser($("[data-group=place]", diag), function (v) { st.place = v; render(); });
    chooser($("[data-group=zone]", diag), function (v) { st.zone = v; render(); });
    render();
  }

  /* ---------- Formulaire de devis -> e-mail pré-rempli ---------- */
  $$("form[data-devis]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var g = function (n) { return (f.elements[n] && f.elements[n].value || "").trim(); };
      var url = mailto("Demande de devis – " + g("nuisible") + (g("cp") ? " – " + g("cp") : ""), [
        "Bonjour HYGI3D,", "", "Je souhaite un devis.", "",
        "Nom : " + g("nom"), "Téléphone : " + g("tel"), "E-mail : " + g("email"), "Code postal : " + g("cp"),
        "Problème : " + g("nuisible"), "", "Détails : " + g("message")]);
      window.location.href = url;
      f.closest("[data-sendbox]").classList.add("is-sent");
    });
  });
  $$("[data-reset]").forEach(function (b) {
    b.addEventListener("click", function () { b.closest("[data-sendbox]").classList.remove("is-sent"); });
  });

  /* ---------- Questionnaire « Rejoindre l'aventure » ---------- */
  var join = $("#questionnaire");
  if (join) {
    var j = { step: 1, profil: "Technicien·ne 3D", exp: "", certi: "", region: "" };
    var names = ["Votre profil", "Votre expérience", "Votre région", "Vos coordonnées"];
    var show = function () {
      $$(".jstep", join).forEach(function (s) { s.classList.toggle("on", +s.getAttribute("data-step") === j.step); });
      $("[data-out=jstep]", join).textContent = "Étape " + j.step + " sur 4";
      $("[data-out=jname]", join).textContent = names[j.step - 1];
      $(".progress i", join).style.width = (j.step * 25) + "%";
      $("[data-j=back]", join).hidden = j.step === 1;
      $("[data-j=next]", join).hidden = j.step === 4;
      $("[data-j=send]", join).hidden = j.step !== 4;
    };
    chooser($("[data-group=profil]", join), function (v) { j.profil = v; });
    chooser($("[data-group=exp]", join), function (v) { j.exp = v; });
    chooser($("[data-group=certi]", join), function (v) { j.certi = v; });
    chooser($("[data-group=region]", join), function (v) { j.region = v; });
    $("[data-j=back]", join).addEventListener("click", function () { j.step = Math.max(1, j.step - 1); show(); });
    $("[data-j=next]", join).addEventListener("click", function () { j.step = Math.min(4, j.step + 1); show(); });
    $("[data-j=send]", join).addEventListener("click", function () {
      var g = function (n) { var el = join.querySelector("[name=" + n + "]"); return el ? el.value.trim() : ""; };
      window.location.href = mailto("Candidature HYGI3D – " + j.profil + (j.region ? " – " + j.region : ""), [
        "Bonjour HYGI3D,", "", "Je souhaite rejoindre l’aventure.", "",
        "Profil : " + j.profil, "Expérience 3D : " + (j.exp || "—"), "Certibiocide : " + (j.certi || "—"),
        "Région : " + (j.region || "—"), "Ville / secteur : " + g("ville"), "",
        "Nom : " + g("cnom"), "Téléphone : " + g("ctel"), "E-mail : " + g("cemail"), "", "Motivation : " + g("motivation")]);
      join.classList.add("is-sent");
    });
    show();
  }
})();
