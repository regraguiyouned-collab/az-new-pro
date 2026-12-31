// ===== MAQUETTE : photos d'exemple, infos à confirmer. Ce n'est pas le site officiel. =====
window.CONFIG = {
  maquette: true,     // le bandeau en haut, « Photo d'exemple » sur chaque photo, et « à confirmer » là où il y a "?"

  // Nom affiché sur le site et sur toutes les images des deux sites
  nom: "AZ NEW PRO",

  // Numéro WhatsApp au format international, sans + ni espaces.
  // Exemple : "212612345678". Laissez "" pour cacher le bouton.
  whatsapp: "212661538844",

  // true = prix visibles, false = « Prix sur demande »
  afficherPrix: true,

  // Prix P5 vidéo couleur, en DH HT : [simple face, double face]
  prix: {
    "72x40":   [2300, 4250],
    "104x40":  [3200, 6100],
    "72x72":   [4100, 7850],
    "136x40":  [4150, 8000],
    "104x72":  [5900, 11450],
    "104x104": [8550, 16800],
    "200x72":  [10700, 21050]
  },

  // Prix P10 une couleur, en DH HT : [simple face, double face]
  prixP10: {
    "72x40":   [1250, 2200],
    "104x40":  [1700, 3050],
    "72x72":   [2050, 3750],
    "136x40":  [2100, 3900],
    "104x72":  [2850, 5350],
    "104x104": [3950, 7600],
    "200x72":  [5150, 10000]
  },


  // ===== FACULTATIF : laissez "" et rien ne s'affiche sur le site =====
  // N'écrivez que des choses vraies : le client les lit avant d'acheter.
  // Une seule langue : "2 ans"        Deux langues : { fr: "2 ans", ar: "سنتان" }

  // --- Dans le bloc du prix ---
  garantie: "?",       // "2 ans"
  delai: "?",          // "7 jours"
  pose: "",           // "À Casablanca : 500 DH"
  livraison: "",      // "Partout au Maroc"
  tva: 0,             // 20 = montre aussi le prix avec 20 % de TVA
  reponse: "",        // "Réponse dans la journée"

  // --- Dans « Comment commander » ---
  paiement: "",       // "La moitié à la commande"
  autorisation: "",   // "On s'occupe du dossier à la commune"

  // --- Dans la fiche technique ---
  changerTexte: "?",   // "Avec votre téléphone, en WiFi"
  pluie: "?",          // "Résiste à la pluie et à la poussière"
  soleil: "?",         // "Lisible en plein soleil"
  courant: "",        // "220 V, 150 W"
  panne: "",          // "Réparation chez vous"

  // --- En bas de page ---
  ville: "",          // "Casablanca"
  adresse: "?",        // "12 rue …, Casablanca"
  carte: "",          // le lien Google Maps (il commence par https://)
  horaires: "?",       // "Du lundi au samedi, 9 h à 19 h"
  telephone: "",      // seulement si ce n'est pas le numéro WhatsApp
  contact: "",        // le prénom de celui qui répond
  email: "",
  societe: "",        // "AZ NEW PRO SARL"
  ice: "",
  rc: "",
  presentation: "",   // une phrase sur l'entreprise

  // --- Vos vraies photos ---
  // Mettez les images dans un dossier « photos », à côté de ce fichier, puis une ligne par photo :
  //   { place: "pose", src: "photos/pharmacie.jpg", texte: "Pharmacie, 104 × 72 cm, Casablanca" },
  // place : "pose" (un écran posé, 4 photos au plus), "double" (un écran double face),
  //         "pres" (les points LED de près), "installation" (la pose), "atelier" (chez vous)
  photos: [
    // la façade vide, tout en haut : l'écran du visiteur est posé dessus. cm : pixels pour 1 cm ; x, y : le milieu de l'écran
    { place: "facade", src: "photos/rue.jpg", w: 1600, h: 1200, cm: 4.536, x: 800, y: 240 },
    { place: "pose", src: "photos/restaurant.jpg", texte: { fr: "Restaurant, 136 × 40 cm. Ville à confirmer", ar: "مطعم، \u2066136 × 40\u2069 سم. المدينة للتأكيد" } },
    { place: "pose", src: "photos/epicerie-ar.jpg", texte: { fr: "Épicerie, 104 × 72 cm. Ville à confirmer", ar: "بقالة، \u2066104 × 72\u2069 سم. المدينة للتأكيد" } },
    { place: "pose", src: "photos/garage.jpg", texte: { fr: "Garage, 200 × 72 cm. Ville à confirmer", ar: "كراج، \u2066200 × 72\u2069 سم. المدينة للتأكيد" } },
    { place: "pose", src: "photos/pharmacie.jpg", texte: { fr: "Pharmacie, 136 × 40 cm. Ville à confirmer", ar: "صيدلية، \u2066136 × 40\u2069 سم. المدينة للتأكيد" } },
    { place: "double", src: "photos/double-face.jpg", texte: { fr: "Double face, 104 × 104 cm", ar: "وجهان، \u2066104 × 104\u2069 سم" } }
  ]
};
