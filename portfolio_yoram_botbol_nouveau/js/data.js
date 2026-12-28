/* =====================================================================
   DONNÉES DU PORTFOLIO — Yoram Botbol — BTS SIO SLAM
   👉 Tu ne modifies QUE ce fichier.
   👉 Les images sont dans assets/shots/ (ajoute les tiennes et
      mets leur chemin dans "galerie").
   ===================================================================== */

const portfolio = {

  profil: {
    prenom: "Yoram",
    nom: "Botbol",
    photo: "assets/photo.jpg",
    statut: "BTS SIO option SLAM · 2e année · ORT Montreuil",
    titre: "Développeur d'applications en formation",
    accroche: "Étudiant en BTS SIO option SLAM.",
    cv: "docs/CV_Yoram_Botbol.pdf",
    email: "yoram.botbol@ortmontreuil.fr",
    github: "https://github.com/Yoram1111",
    linkedin: ""
  },

  /* « Qui je suis » en 3 cartes */
  moi: [
    { icone: "spark", titre: "Curieux de l'IA", texte: "L'intelligence artificielle m'intéresse : je suis ses nouveautés et ses usages dans le développement." },
    { icone: "code", titre: "Passionné de nouvelles technologies", texte: "C'est ce qui m'a donné envie de choisir le BTS SIO." },
    { icone: "cap", titre: "Objectif bac+5", texte: "Bachelor ou licence après le BTS, idéalement en alternance." }
  ],
  moiPlus: ["Bac 2024", "1 an à l'étranger (hébreu)", "BTS SIO SLAM", "Téléconseiller", "Restauration", "Vente indépendante"],

  /* Chronologie. Une étape avec "page" ouvre sa page détaillée. */
  chronologie: [
    { date: "2024", titre: "Bac général", texte: "Ozar Hatorah — Paris 13e" },
    { date: "2024 – 2025", titre: "Année à l'étranger", texte: "Apprentissage de l'hébreu" },
    { date: "2025 – 2026", titre: "BTS SIO — 1re année", texte: "ORT Montreuil" },
    { date: "Juin 2026", titre: "Stage de 1re année", texte: "Site web en Vue.js", page: "stage1", image: "assets/shots/st-accueil.jpg" },
    { date: "2026 – 2027", titre: "BTS SIO — 2e année", texte: "Option SLAM" },
    { date: "Sept. 2026 – fév. 2027", titre: "Projet NeuroLink Clinic", texte: "JavaFX + Symfony, en équipe", page: "neurolink", image: "assets/shots/nl-tableau-de-bord.jpg" },
    { date: "Janv. – fév. 2027", titre: "Stage de 2e année", texte: "4 janvier → 5 février 2027", page: "stage2" },
    { date: "Après le BTS", titre: "Bachelor ou licence", texte: "Vers un bac+5" }
  ],

  competences: [
    { cat: "Langages", items: ["Java", "PHP", "SQL", "HTML / CSS"] },
    { cat: "Frameworks & outils", items: ["Symfony", "JavaFX", "Vue.js 3", "MariaDB", "Docker", "Git / GitHub", "PHPUnit"] },
    { cat: "Savoir-être", items: ["Rigueur", "Adaptation", "Esprit d'équipe", "Relation client"] },
    { cat: "Langues", items: ["Français", "Anglais", "Hébreu"] }
  ],

  /* ===== PAGES ===== */
  pages: {

    stage1: {
      tag: "Étape 1 · Stage de 1re année",
      titre: "Un site web en Vue.js pour un vrai client",
      sousTitre: "Juin 2026 · en distanciel · avec un développeur web indépendant",
      image: "assets/shots/st-accueil.jpg",
      tuteur: {
        texte: "Mon tuteur travaille à l'ORT Montreuil et exerce en parallèle comme développeur web indépendant : il crée des sites pour ses propres clients. Il est aussi ambassadeur Notion. C'est lui qui m'a formé à Vue.js et m'a confié un vrai projet client.",
        github: "https://github.com/Phenixel"
      },
      stats: [["Juin 2026", "période"], ["100 %", "à distance"], ["8", "composants Vue"], ["1", "vrai client"]],
      cartes: [
        ["learn", "Formation Vue.js", "Composants, réactivité, données."],
        ["search", "Étude d'un vrai projet", "Le site Petite Jérusalem de mon tuteur."],
        ["doc", "Cahier des charges", "Un atelier de tapissier à Paris."],
        ["code", "Développement", "Le même site que mon tuteur, en parallèle."],
        ["compare", "Comparaison", "Nos deux versions, côte à côte."]
      ],
      galerie: [
        ["assets/shots/st-accueil.jpg", "Page d'accueil"],
        ["assets/shots/st-apropos.jpg", "À propos et valeurs de l'atelier"],
        ["assets/shots/st-prestations.jpg", "Prestations et tarifs"],
        ["assets/shots/st-mobile.jpg", "Version mobile", "mobile"]
      ],
      techno: ["Vue 3", "Vite", "CSS", "ESLint"],
      defi: {
        probleme: "Je découvrais Vue.js : passer d'une page HTML à des composants.",
        solution: "La formation de mon tuteur et l'étude du code de Petite Jérusalem."
      },
      bilan: "J'ai vu ce qui fait un projet professionnel : code organisé, tests, déploiement automatique.",
      liens: [
        ["Mon code sur GitHub", "https://github.com/Yoram1111/PROJET-STAGE"],
        ["Petite Jérusalem", "https://petite-jerusalem.fr/"]
      ]
    },

    neurolink: {
      tag: "Étape 2 · Projet SLAM de 2e année",
      titre: "NeuroLink Clinic",
      sousTitre: "Le système d'information d'une clinique d'implants cybernétiques",
      image: "assets/shots/nl-tableau-de-bord.jpg",
      stats: [["2", "applications"], ["3", "étudiants"], ["50", "implants au catalogue"], ["68", "tests automatisés"]],
      applis: [
        { nom: "Poste clinique", techno: "Java · JavaFX", icone: "code", type: "Application installée sur les ordinateurs de la clinique",
          pour: "Le personnel administratif et l'administrateur, sur place",
          fait: ["Gérer le personnel, les patients et les médecins", "Gérer les salles d'opération", "Traiter les demandes de rendez-vous : accepter ou refuser", "Planifier les interventions (salle + chirurgien)", "Synchroniser le catalogue avec l'API de la maison mère"] },
        { nom: "Portail web", techno: "Symfony · PHP", icone: "globe", type: "Site web, accessible depuis n'importe quel navigateur",
          pour: "Les patients et les médecins, depuis chez eux",
          fait: ["Patient : consulter le catalogue des implants", "Patient : demander un rendez-vous et suivre sa demande", "Patient : voir son dossier médical", "Médecin : voir son planning d'interventions", "Médecin : rédiger les comptes rendus"] }
      ],
      lien2: "Les deux applications partagent la même base MariaDB : une demande faite sur le portail web apparaît directement sur le poste clinique, qui la traite.",
      archi: true,
      cartes: [
        ["db", "Base de données", "Entités, données de test, Docker."],
        ["search", "Catalogue des implants", "Recherche, filtre, fiche détaillée."],
        ["calendar", "Demande de rendez-vous", "Formulaire, suivi, accès protégé."],
        ["lock", "Sécurité", "Blocage après 5 échecs, rôles."],
        ["sync", "Synchronisation API", "Catalogue de la maison mère (Java)."],
        ["check", "Qualité", "68 tests, style de code, README."]
      ],
      galerie: [
        { titre: "Portail web — Symfony", items: [
          ["assets/shots/nl-connexion.jpg", "Connexion sécurisée"],
          ["assets/shots/nl-tableau-de-bord.jpg", "Tableau de bord patient"],
          ["assets/shots/nl-catalogue.jpg", "Catalogue des implants — ma partie"],
          ["assets/shots/nl-demande.jpg", "Demande de rendez-vous — ma partie"],
          ["assets/shots/nl-mes-demandes.jpg", "Suivi des demandes — ma partie"],
          ["assets/shots/nl-dossier.jpg", "Dossier médical"],
          ["assets/shots/nl-planning.jpg", "Planning du médecin (V2)"],
          ["assets/shots/nl-mcd.jpg", "Modèle de données (MCD)"]
        ]},
        { titre: "Poste clinique — JavaFX", note: "Écrans de l'application, affichés sans données", items: [
          ["assets/shots/java-connexion.jpg", "Connexion du personnel"],
          ["assets/shots/java-admin-tableau.jpg", "Tableau de bord admin + synchronisation API"],
          ["assets/shots/java-creation-personnel.jpg", "Création d'un compte"],
          ["assets/shots/java-personnel-tableau.jpg", "Tableau de bord du personnel"],
          ["assets/shots/java-detail-demande.jpg", "Traitement d'une demande"],
          ["assets/shots/java-planning.jpg", "Planning des interventions"]
        ]}
      ],
      techno: ["Symfony 7.4", "PHP", "Twig", "Doctrine", "Java", "JavaFX", "MariaDB", "Docker", "PHPUnit", "Git"],
      defi: {
        probleme: "Deux applications, PHP et Java, sur une seule base de données.",
        solution: "Schéma géré par Symfony (migrations) et base créée automatiquement par Docker."
      },
      bilan: "Travail en équipe sur Git, sécurité d'une application et tests automatisés.",
      liens: [
        ["Code du portail web", "https://github.com/ort-montreuil/BTS-SIO-G4-2027-NEUROLINK-web"],
        ["Code du poste JavaFX", "https://github.com/ort-montreuil/BTS-SIO-G4-2027-NEUROLINK-java"]
      ]
    },

    stage2: {
      tag: "Étape 3 · Stage de 2e année",
      titre: "Stage de 2e année",
      sousTitre: "Du 4 janvier au 5 février 2027",
      aVenir: true
    }
  },

  ordre: ["stage1", "neurolink", "stage2"],

  /* Projets à lancer pendant l'oral */
  demos: [
    {
      nom: "Site Tapisserie Paris 8",
      contexte: "Stage 1 · Vue 3",
      image: "assets/shots/st-accueil.jpg",
      github: "https://github.com/Yoram1111/PROJET-STAGE",
      commandes: ["git clone https://github.com/Yoram1111/PROJET-STAGE.git", "cd PROJET-STAGE", "npm install", "npm run dev"],
      note: "Puis ouvrir http://localhost:5173"
    },
    {
      nom: "NeuroLink — portail web",
      contexte: "Symfony + MariaDB",
      image: "assets/shots/nl-catalogue.jpg",
      github: "https://github.com/ort-montreuil/BTS-SIO-G4-2027-NEUROLINK-web",
      commandes: ["cd BTS-SIO-G4-2027-NEUROLINK-web", "composer install", "docker compose up -d", "php bin/console doctrine:migrations:migrate --no-interaction", "php -S 127.0.0.1:8000 -t public"],
      note: "Compte test : patient1@mail.com / NeuroLink2026!"
    },
    {
      nom: "NeuroLink — poste clinique",
      contexte: "JavaFX + MariaDB",
      image: "assets/shots/java-admin-tableau.jpg",
      github: "https://github.com/ort-montreuil/BTS-SIO-G4-2027-NEUROLINK-java",
      commandes: ["cd BTS-SIO-G4-2027-NEUROLINK-java", "mvn javafx:run"],
      note: "Base lancée depuis le dépôt web. Compte : admin@neurolink.fr"
    }
  ],

  conclusion: "Après le BTS : bachelor ou licence, vers un bac+5 en informatique, idéalement en alternance."
};
