const GAME_CONFIG = {
  title: "Une Famille en Or",
  event: "NOUVEL AN",
  name: "Chez Anat & Ophé",

  teams: [
    "TEAM ANAT",
    "TEAM OPHE"
  ]
};


// Les réponses du sondage seront à renseigner ici.
// Pour chaque question, ajoute les 6 réponses les plus citées.
// "votes" = nombre de personnes ayant donné cette réponse.

const QUESTIONS = [
  {
    question: "Citez quelque chose qu’on fait le soir du Nouvel An.",
    answers: [
      { text: "Boire du champagne", votes: 35 },
      { text: "Faire le compte à rebours", votes: 25 },
      { text: "Danser", votes: 15 },
      { text: "S’embrasser à minuit", votes: 12 },
      { text: "Faire un bon repas", votes: 8 },
      { text: "Prendre de bonnes résolutions", votes: 5 }
    ]
  },
  {
    question: "Citez quelque chose qu’on promet de faire au 1er janvier.",
    answers: [
      { text: "Faire du sport", votes: 32 },
      { text: "Perdre du poids", votes: 24 },
      { text: "Arrêter de fumer", votes: 15 },
      { text: "Faire des économies", votes: 12 },
      { text: "Manger plus sainement", votes: 10 },
      { text: "Être moins stressé", votes: 7 }
    ]
  },
  {
    question: "Citez quelque chose qu’on ne devrait jamais faire lors d’un premier rendez-vous amoureux.",
    answers: [
      { text: "Parler de son ex", votes: 35 },
      { text: "Passer son temps sur son téléphone", votes: 25 },
      { text: "Arriver en retard", votes: 15 },
      { text: "Parler uniquement de soi", votes: 12 },
      { text: "Faire des remarques déplacées", votes: 8 },
      { text: "Partir sans payer sa part", votes: 5 }
    ]
  },
  {
    question: "Citez quelque chose qu’on cache quand des invités arrivent à l’improviste.",
    answers: [
      { text: "Le linge qui traîne", votes: 30 },
      { text: "La vaisselle sale", votes: 25 },
      { text: "Le bazar", votes: 20 },
      { text: "Les affaires personnelles", votes: 10 },
      { text: "La poussière", votes: 8 },
      { text: "Les poubelles", votes: 7 }
    ]
  },
  {
    question: "Citez un cadeau qu’on fait semblant d’aimer.",
    answers: [
      { text: "Des chaussettes", votes: 28 },
      { text: "Un pull moche", votes: 25 },
      { text: "Un parfum", votes: 18 },
      { text: "Un objet de décoration", votes: 12 },
      { text: "Un livre", votes: 10 },
      { text: "Un coffret de produits de beauté", votes: 7 }
    ]
  },
  {
    question: "Citez quelque chose qu’on fait quand personne ne nous regarde.",
    answers: [
      { text: "Se gratter", votes: 30 },
      { text: "Danser", votes: 22 },
      { text: "Chanter", votes: 20 },
      { text: "Se curer le nez", votes: 15 },
      { text: "Parler tout seul", votes: 8 },
      { text: "Lâcher un pet", votes: 5 }
    ]
  },
  {
    question: "Citez un sujet qui peut déclencher une dispute pendant un repas de famille.",
    answers: [
      { text: "La politique", votes: 40 },
      { text: "L’argent", votes: 20 },
      { text: "La religion", votes: 12 },
      { text: "L’éducation des enfants", votes: 12 },
      { text: "Les histoires de famille", votes: 10 },
      { text: "Le football", votes: 6 }
    ]
  },
  {
    question: "Citez quelque chose qu’on oublie souvent avant de partir en vacances.",
    answers: [
      { text: "Le chargeur de téléphone", votes: 30 },
      { text: "La brosse à dents", votes: 25 },
      { text: "Les médicaments", votes: 15 },
      { text: "Le maillot de bain", votes: 12 },
      { text: "Les papiers d’identité", votes: 10 },
      { text: "Les lunettes", votes: 8 }
    ]
  },
  {
    question: "Citez quelque chose qu’on fait le lendemain d’une soirée bien arrosée.",
    answers: [
      { text: "Boire de l’eau", votes: 30 },
      { text: "Dormir", votes: 25 },
      { text: "Prendre un médicament", votes: 15 },
      { text: "Manger gras", votes: 12 },
      { text: "Rester dans le canapé", votes: 10 },
      { text: "Dire « je ne boirai plus jamais »", votes: 8 }
    ]
  },
  {
    question: "Citez une raison pour laquelle on arrive en retard à une soirée.",
    answers: [
      { text: "Les embouteillages", votes: 30 },
      { text: "On a mis trop de temps à se préparer", votes: 25 },
      { text: "On s’est perdu", votes: 15 },
      { text: "On ne trouvait pas de place", votes: 12 },
      { text: "On a oublié quelque chose", votes: 10 },
      { text: "Les enfants n’étaient pas prêts", votes: 8 }
    ]
  }
];

// Exemple de format :
// answers: [
//   { text: "Ratatouille", votes: 8 },
//   { text: "Bœuf bourguignon", votes: 6 },
//   { text: "Crêpes", votes: 5 },
//   { text: "Raclette", votes: 4 },
//   { text: "Quiche", votes: 3 },
//   { text: "Cassoulet", votes: 2 }
// ]
