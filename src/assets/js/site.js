/* HYGI3D — interactions : diagnostic, formulaires, questionnaire, menu mobile */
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
    puces: { label: "Puces", service: "Désinsectisation", url: "/services/puces/",
      signs: "Piqûres aux chevilles, animaux qui se grattent sans arrêt, petits points noirs sur les tapis ou les couchages.",
      method: "Traitement des sols, tapis et couchages, en coordination avec le traitement de vos animaux par le vétérinaire." },
    fourmis: { label: "Fourmis", service: "Désinsectisation", url: "/services/fourmis/",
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

  /* ---------- Envoi des formulaires (Netlify Forms), repli sur un e-mail pré-rempli ---------- */
  function sendForm(form) {
    var body = new URLSearchParams(new FormData(form)).toString();
    return fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body })
      .then(function (r) { if (!r.ok) throw new Error(r.status); });
  }

  /* ---------- Formulaire de devis ---------- */
  $$("form[data-devis]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = f.querySelector("[type=submit]");
      btn.disabled = true;
      var g = function (n) { return (f.elements[n] && f.elements[n].value || "").trim(); };
      sendForm(f).then(function () {
        f.closest("[data-sendbox]").classList.add("is-sent"); f.reset();
      }).catch(function () {
        window.location.href = mailto("Demande de devis – " + g("nuisible") + (g("cp") ? " – " + g("cp") : ""), [
          "Bonjour HYGI3D,", "", "Je souhaite un devis.", "",
          "Nom : " + g("nom"), "Téléphone : " + g("tel"), "E-mail : " + g("email"), "Code postal : " + g("cp"),
          "Problème : " + g("nuisible"), "", "Détails : " + g("message")]);
      }).then(function () { btn.disabled = false; });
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
    var jform = join.querySelector("form");
    var setH = function (n, v) { jform.elements[n].value = v; };
    $("[data-j=send]", join).addEventListener("click", function () {
      var req = [jform.elements.cnom, jform.elements.ctel];
      for (var i = 0; i < req.length; i++) { if (!req[i].value.trim()) { req[i].reportValidity(); req[i].focus(); return; } }
      setH("profil", j.profil); setH("experience", j.exp); setH("certibiocide", j.certi); setH("region", j.region);
      var g = function (n) { var el = jform.elements[n]; return el ? el.value.trim() : ""; };
      var btn = this; btn.disabled = true;
      sendForm(jform).then(function () { join.classList.add("is-sent"); }).catch(function () {
        window.location.href = mailto("Candidature HYGI3D – " + j.profil + (j.region ? " – " + j.region : ""), [
          "Bonjour HYGI3D,", "", "Je souhaite rejoindre l’aventure.", "",
          "Profil : " + j.profil, "Expérience 3D : " + (j.exp || "—"), "Certibiocide : " + (j.certi || "—"),
          "Région : " + (j.region || "—"), "Ville / secteur : " + g("ville"), "",
          "Nom : " + g("cnom"), "Téléphone : " + g("ctel"), "E-mail : " + g("cemail"), "", "Motivation : " + g("motivation")]);
      }).then(function () { btn.disabled = false; });
    });
    show();
  }

  /* ---------- Barre mobile : lien devis vers l'accueil si la page n'a pas de formulaire ---------- */
  if (!document.getElementById("devis")) $$('a[href="#devis"]').forEach(function (a) { a.setAttribute("href", "/#devis"); });

  /* ---------- Comptage anonyme des clics « Appeler » et « SMS » (formulaire Netlify « clics ») ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="sms:"]');
    if (!a || !navigator.sendBeacon) return;
    var zone = a.closest(".mbar") ? "barre-mobile" : a.closest(".topbar") ? "menu" : a.closest("footer") ? "pied-de-page" : a.closest(".hero, .page-hero") ? "haut-de-page"
      : (a.closest("section[id]") || {}).id || (a.closest("section") ? "section" : "autre");
    var body = new URLSearchParams({ "form-name": "clics", type: a.href.indexOf("sms:") === 0 ? "sms" : "appel",
      page: location.pathname, emplacement: zone }).toString();
    try { navigator.sendBeacon("/", new Blob([body], { type: "application/x-www-form-urlencoded" })); } catch (err) {}
  });

  /* ---------- Menu mobile ---------- */
  var tog = $("[data-menu]");
  if (tog) {
    tog.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      tog.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$(".nav a").forEach(function (a) { a.addEventListener("click", function () {
      document.body.classList.remove("menu-open"); tog.setAttribute("aria-expanded", "false"); }); });
  }
})();
