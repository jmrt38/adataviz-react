const brutes = [
    {
      "rang": 1,
      "type_de_document": "Livre adulte",
      "reservations": 1058.0,
      "titre": "Le grand monde",
      "auteur": "Lemaitre,  Pierre"
    },
    {
      "rang": 2,
      "type_de_document": "Livre adulte",
      "reservations": 1039.0,
      "titre": "Connemara : roman",
      "auteur": "Mathieu,  Nicolas"
    },
    {
      "rang": 3,
      "type_de_document": "Livre adulte",
      "reservations": 949.0,
      "titre": "anéantir",
      "auteur": "Houellebecq,  Michel"
    },
    {
      "rang": 4,
      "type_de_document": "Livre adulte",
      "reservations": 760.0,
      "titre": "Le mage du Kremlin : roman",
      "auteur": "Da Empoli,  Giuliano"
    },
    {
      "rang": 5,
      "type_de_document": "Livre adulte",
      "reservations": 755.0,
      "titre": "La décision : roman",
      "auteur": "Tuil,  Karine"
    },
    {
      "rang": 6,
      "type_de_document": null,
      "reservations": 749.0,
      "titre": "La carte postale : roman",
      "auteur": "Berest,  Anne"
    },
    {
      "rang": 7,
      "type_de_document": "Livre adulte",
      "reservations": 747.0,
      "titre": "Cher connard : roman",
      "auteur": "Despentes,  Virginie"
    },
    {
      "rang": 8,
      "type_de_document": "Livre adulte",
      "reservations": 712.0,
      "titre": "La plus secrète mémoire des hommes",
      "auteur": "Sarr,  Mohamed Mbougar"
    },
    {
      "rang": 9,
      "type_de_document": null,
      "reservations": 649.0,
      "titre": "Le monde sans fin",
      "auteur": "Blain,  Christophe"
    },
    {
      "rang": 10,
      "type_de_document": "Livre adulte",
      "reservations": 642.0,
      "titre": "L'affaire Alaska Sanders",
      "auteur": "Dicker,  Joël"
    },
    {
      "rang": 11,
      "type_de_document": "Livre adulte",
      "reservations": 614.0,
      "titre": "Regardez-nous danser",
      "auteur": "Slimani,  Leïla"
    },
    {
      "rang": 12,
      "type_de_document": "Livre adulte",
      "reservations": 522.0,
      "titre": "Réinventer l'amour : comment le patriarcat sabote les relations hétérosexuelles",
      "auteur": "Chollet,  Mona"
    },
    {
      "rang": 13,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 521.0,
      "titre": "Le jeune acteur",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 14,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 510.0,
      "titre": "Une jeunesse au Moyen-Orient, 1992-1994",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 15,
      "type_de_document": "Nouveauté",
      "reservations": 505.0,
      "titre": "S'adapter",
      "auteur": "Dupont-Monod,  Clara"
    },
    {
      "rang": 16,
      "type_de_document": "Livre adulte",
      "reservations": 473.0,
      "titre": "Numéro deux",
      "auteur": "Foenkinos,  David"
    },
    {
      "rang": 17,
      "type_de_document": "Livre adulte",
      "reservations": 467.0,
      "titre": "Leurs enfants après eux : roman",
      "auteur": "Mathieu,  Nicolas"
    },
    {
      "rang": 18,
      "type_de_document": "Livre adulte",
      "reservations": 462.0,
      "titre": "L'anomalie",
      "auteur": "Le Tellier,  Hervé"
    },
    {
      "rang": 19,
      "type_de_document": "Bande dessinée jeunesse",
      "reservations": 458.0,
      "titre": "Spy x Family. 2",
      "auteur": "End?,  Tatsuya"
    },
    {
      "rang": 20,
      "type_de_document": "Bande dessinée jeunesse",
      "reservations": 454.0,
      "titre": "Spy x Family. 3",
      "auteur": "End?,  Tatsuya"
    },
    {
      "rang": 21,
      "type_de_document": "Livre adulte",
      "reservations": 450.0,
      "titre": "Vivre vite",
      "auteur": "Giraud,  Brigitte"
    },
    {
      "rang": 22,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 432.0,
      "titre": "Une jeunesse au Moyen-Orient, 1978-1984",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 23,
      "type_de_document": null,
      "reservations": 426.0,
      "titre": "Spy x Family. 4",
      "auteur": "End?,  Tatsuya"
    },
    {
      "rang": 24,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 408.0,
      "titre": "Spy x Family. 5",
      "auteur": "End?,  Tatsuya"
    },
    {
      "rang": 25,
      "type_de_document": "Livre adulte",
      "reservations": 398.0,
      "titre": "Dans les brumes de Capelans",
      "auteur": "Norek,  Olivier"
    },
    {
      "rang": 26,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 394.0,
      "titre": "L'Arabe du futur. 2. Une jeunesse au Moyen-Orient, 1984-1985",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 27,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 386.0,
      "titre": "Une jeunesse au Moyen-Orient, 1987-1992",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 28,
      "type_de_document": "Livre adulte",
      "reservations": 367.0,
      "titre": "Ton absence n'est que ténèbres : roman",
      "auteur": "Jón Kalman Stefánsson"
    },
    {
      "rang": 29,
      "type_de_document": "DVD nouveautés tous publics",
      "reservations": 359.0,
      "titre": "Illusions perdues",
      "auteur": null
    },
    {
      "rang": 30,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 355.0,
      "titre": "Histoire de mes 16 ans",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 31,
      "type_de_document": "Bande dessinée jeunesse",
      "reservations": 353.0,
      "titre": "Spy x Family. 1",
      "auteur": "End?,  Tatsuya"
    },
    {
      "rang": 32,
      "type_de_document": "Nouveauté",
      "reservations": 350.0,
      "titre": "Quand tu écouteras cette chanson",
      "auteur": "Lafon,  Lola"
    },
    {
      "rang": 33,
      "type_de_document": "Livre adulte",
      "reservations": 345.0,
      "titre": "Vivre avec nos morts : petit traité de consolation",
      "auteur": "Horvilleur,  Delphine"
    },
    {
      "rang": 34,
      "type_de_document": "Livre adulte",
      "reservations": 345.0,
      "titre": "Nom",
      "auteur": "Debré,  Constance"
    },
    {
      "rang": 35,
      "type_de_document": "DVD tous publics",
      "reservations": 343.0,
      "titre": "Drive My Car",
      "auteur": null
    },
    {
      "rang": 36,
      "type_de_document": "Nouveauté",
      "reservations": 338.0,
      "titre": "Le livre des soeurs : roman",
      "auteur": "Nothomb,  Amélie"
    },
    {
      "rang": 37,
      "type_de_document": "DVD tous publics",
      "reservations": 337.0,
      "titre": "Dune",
      "auteur": null
    },
    {
      "rang": 38,
      "type_de_document": "DVD tous publics",
      "reservations": 332.0,
      "titre": "Bac Nord",
      "auteur": null
    },
    {
      "rang": 39,
      "type_de_document": "Livre adulte",
      "reservations": 330.0,
      "titre": "Paris-Briançon : roman",
      "auteur": "Besson,  Philippe"
    },
    {
      "rang": 40,
      "type_de_document": "Bande dessinée jeunesse",
      "reservations": 328.0,
      "titre": "Spy x Family. 6",
      "auteur": "End?,  Tatsuya"
    },
    {
      "rang": 41,
      "type_de_document": null,
      "reservations": 328.0,
      "titre": "V13",
      "auteur": "Carrère,  Emmanuel"
    },
    {
      "rang": 42,
      "type_de_document": "Livre adulte",
      "reservations": 321.0,
      "titre": "Les abeilles grises",
      "auteur": "Kourkov,  Andrei"
    },
    {
      "rang": 43,
      "type_de_document": "Livre adulte",
      "reservations": 320.0,
      "titre": "Etre à sa place",
      "auteur": "Marin,  Claire"
    },
    {
      "rang": 44,
      "type_de_document": "Nouveauté",
      "reservations": 319.0,
      "titre": "Les cahiers d'Esther : histoire de mes 10 ans",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 45,
      "type_de_document": "Livre adulte",
      "reservations": 314.0,
      "titre": "Mon mari",
      "auteur": "Ventura,  Maud"
    },
    {
      "rang": 47,
      "type_de_document": null,
      "reservations": 311.0,
      "titre": "Le jeune homme",
      "auteur": "Ernaux,  Annie"
    },
    {
      "rang": 46,
      "type_de_document": "Livre adulte",
      "reservations": 311.0,
      "titre": "Les enfants sont rois : roman",
      "auteur": "Vigan,  Delphine de"
    },
    {
      "rang": 48,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 308.0,
      "titre": "Une jeunesse au Moyen-Orient : 1985-1987",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 49,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 296.0,
      "titre": "Le droit du sol : journal d'un vertige",
      "auteur": "Davodeau,  Etienne"
    },
    {
      "rang": 50,
      "type_de_document": "Nouveauté",
      "reservations": 295.0,
      "titre": "Les cahiers d'Esther. Histoires de mes 11 ans",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 51,
      "type_de_document": "Nouveauté",
      "reservations": 293.0,
      "titre": "Les cahiers d'Esther. 6. Histoires de mes 15 ans",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 52,
      "type_de_document": "DVD tous publics",
      "reservations": 292.0,
      "titre": "Mourir peut attendre",
      "auteur": null
    },
    {
      "rang": 53,
      "type_de_document": null,
      "reservations": 290.0,
      "titre": "La vie clandestine",
      "auteur": "Sabolo,  Monica"
    },
    {
      "rang": 54,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 289.0,
      "titre": "La jeune femme et la mer",
      "auteur": "Meurisse,  Catherine"
    },
    {
      "rang": 55,
      "type_de_document": "Livre adulte",
      "reservations": 288.0,
      "titre": "Sorcières : la puissance invaincue des femmes",
      "auteur": "Chollet,  Mona"
    },
    {
      "rang": 56,
      "type_de_document": "Livre adulte",
      "reservations": 280.0,
      "titre": "Feu",
      "auteur": "Pourchet,  Maria"
    },
    {
      "rang": 57,
      "type_de_document": "Livre adulte",
      "reservations": 273.0,
      "titre": "La crue : roman",
      "auteur": "McDowell,  Michael"
    },
    {
      "rang": 58,
      "type_de_document": "DVD tous publics",
      "reservations": 266.0,
      "titre": "Onoda. 10 000 nuits dans la jungle",
      "auteur": null
    },
    {
      "rang": 59,
      "type_de_document": "DVD tous publics",
      "reservations": 264.0,
      "titre": "Boîte noire",
      "auteur": null
    },
    {
      "rang": 60,
      "type_de_document": "Livre adulte",
      "reservations": 261.0,
      "titre": "Le voyant d'Etampes",
      "auteur": "Quentin,  Abel"
    },
    {
      "rang": 61,
      "type_de_document": null,
      "reservations": 261.0,
      "titre": "Faites votre glucose révolution : la formule scientifique efficace pour perdre du poids et retrouver votre énergie",
      "auteur": "Inchauspé,  Jessie"
    },
    {
      "rang": 62,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 259.0,
      "titre": "Les strates",
      "auteur": "Bagieu,  Pénélope"
    },
    {
      "rang": 63,
      "type_de_document": "Livre adulte",
      "reservations": 259.0,
      "titre": "Une sortie honorable : récit",
      "auteur": "Vuillard,  Éric"
    },
    {
      "rang": 64,
      "type_de_document": "Livre adulte",
      "reservations": 257.0,
      "titre": "Trois : roman",
      "auteur": "Perrin,  Valérie"
    },
    {
      "rang": 65,
      "type_de_document": null,
      "reservations": 256.0,
      "titre": "Guerre",
      "auteur": "Céline,  Louis-Ferdinand"
    },
    {
      "rang": 66,
      "type_de_document": "Bande dessinée jeunesse",
      "reservations": 252.0,
      "titre": "Une vérité qui blesse",
      "auteur": "Oda,  Eiichiro"
    },
    {
      "rang": 68,
      "type_de_document": "Nouveauté",
      "reservations": 250.0,
      "titre": "Spy x Family. 7",
      "auteur": "End?,  Tatsuya"
    },
    {
      "rang": 67,
      "type_de_document": "Livre adulte",
      "reservations": 250.0,
      "titre": "Les cahiers d'Esther. 5. Histoires de mes 14 ans",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 69,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 248.0,
      "titre": "Les cahiers d'Esther. 3. Histoire de mes 12 ans",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 70,
      "type_de_document": "Nouveauté",
      "reservations": 248.0,
      "titre": "La familia grande",
      "auteur": "Kouchner,  Camille"
    },
    {
      "rang": 71,
      "type_de_document": "Livre adulte",
      "reservations": 248.0,
      "titre": "Les vertueux",
      "auteur": "Khadra,  Yasmina"
    },
    {
      "rang": 72,
      "type_de_document": "Livre adulte",
      "reservations": 246.0,
      "titre": "Le pays des autres : roman",
      "auteur": "Slimani,  Leïla"
    },
    {
      "rang": 73,
      "type_de_document": "Nouveauté",
      "reservations": 241.0,
      "titre": "Chien 51 : roman",
      "auteur": "Gaudé,  Laurent"
    },
    {
      "rang": 74,
      "type_de_document": "Nouveauté",
      "reservations": 240.0,
      "titre": "Les fossoyeurs : révélations sur le système qui maltraite nos aînés",
      "auteur": "Castanet,  Victor"
    },
    {
      "rang": 75,
      "type_de_document": "Livre adulte",
      "reservations": 239.0,
      "titre": "La France sous nos yeux : économie, paysages, nouveaux modes de vie",
      "auteur": "Fourquet,  Jérôme"
    },
    {
      "rang": 76,
      "type_de_document": "DVD > 12 ans",
      "reservations": 239.0,
      "titre": "Le Dernier duel",
      "auteur": null
    },
    {
      "rang": 77,
      "type_de_document": "Bande dessinée jeunesse",
      "reservations": 238.0,
      "titre": "Pour qui sonne le glas",
      "auteur": "Oda,  Eiichiro"
    },
    {
      "rang": 78,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 237.0,
      "titre": "Les cahiers d'Esther. 4. Histoires de mes 13 ans",
      "auteur": "Sattouf,  Riad"
    },
    {
      "rang": 79,
      "type_de_document": "DVD nouveautés tous publics",
      "reservations": 237.0,
      "titre": "La Loi de Téhéran",
      "auteur": null
    },
    {
      "rang": 80,
      "type_de_document": "DVD tous publics",
      "reservations": 236.0,
      "titre": "Annette",
      "auteur": null
    },
    {
      "rang": 81,
      "type_de_document": "Livre adulte",
      "reservations": 235.0,
      "titre": "Labyrinthes",
      "auteur": "Thilliez,  Franck"
    },
    {
      "rang": 82,
      "type_de_document": "Bande dessinée jeunesse",
      "reservations": 230.0,
      "titre": "Luffy versus la bande à Baggy !!",
      "auteur": "Oda,  Eiichiro"
    },
    {
      "rang": 83,
      "type_de_document": "Bande dessinée jeunesse",
      "reservations": 227.0,
      "titre": "Romance dawn",
      "auteur": "Oda,  Eiichiro"
    },
    {
      "rang": 85,
      "type_de_document": "Livre adulte",
      "reservations": 226.0,
      "titre": "Les années",
      "auteur": "Ernaux,  Annie"
    },
    {
      "rang": 84,
      "type_de_document": "Livre adulte",
      "reservations": 226.0,
      "titre": "Là où chantent les écrevisses",
      "auteur": "Owens,  Delia"
    },
    {
      "rang": 86,
      "type_de_document": null,
      "reservations": 225.0,
      "titre": "Premier sang : roman",
      "auteur": "Nothomb,  Amélie"
    },
    {
      "rang": 87,
      "type_de_document": "Livre adulte",
      "reservations": 225.0,
      "titre": "Le gosse : roman",
      "auteur": "Olmi,  Véronique"
    },
    {
      "rang": 88,
      "type_de_document": "Livre adulte",
      "reservations": 224.0,
      "titre": "La patience des traces : roman",
      "auteur": "Benameur,  Jeanne"
    },
    {
      "rang": 89,
      "type_de_document": "coffret DVD tous publics",
      "reservations": 222.0,
      "titre": "The  Crown. Saison 4",
      "auteur": null
    },
    {
      "rang": 90,
      "type_de_document": "DVD nouveautés tous publics",
      "reservations": 220.0,
      "titre": "House of Gucci",
      "auteur": null
    },
    {
      "rang": 91,
      "type_de_document": "DVD nouveautés tous publics",
      "reservations": 219.0,
      "titre": "Licorice Pizza",
      "auteur": null
    },
    {
      "rang": 92,
      "type_de_document": "Livre adulte",
      "reservations": 215.0,
      "titre": "Lucia : thriller",
      "auteur": "Minier,  Bernard"
    },
    {
      "rang": 93,
      "type_de_document": "Livre adulte",
      "reservations": 213.0,
      "titre": "Nouveau départ",
      "auteur": "Howard,  Elizabeth Jane"
    },
    {
      "rang": 94,
      "type_de_document": "Livre adulte",
      "reservations": 211.0,
      "titre": "Changer l'eau des fleurs : roman",
      "auteur": "Perrin,  Valérie"
    },
    {
      "rang": 95,
      "type_de_document": "Nouveauté",
      "reservations": 210.0,
      "titre": "Les gens de Bilbao naissent où ils veulent",
      "auteur": "Larrea,  Maria"
    },
    {
      "rang": 96,
      "type_de_document": "Livre adulte",
      "reservations": 208.0,
      "titre": "Trouver ma place : 22 protocoles pour accéder au bonheur",
      "auteur": "Calestrémé,  Natacha"
    },
    {
      "rang": 97,
      "type_de_document": "Bande dessinée adulte",
      "reservations": 205.0,
      "titre": "Peau d'homme",
      "auteur": "Hubert"
    },
    {
      "rang": 98,
      "type_de_document": "Livre adulte",
      "reservations": 203.0,
      "titre": "Monument national",
      "auteur": "Deck,  Julia"
    },
    {
      "rang": 99,
      "type_de_document": "Livre adulte",
      "reservations": 202.0,
      "titre": "La clé de votre énergie : 22 protocoles pour vous libérer émotionnellement",
      "auteur": "Calestrémé,  Natacha"
    },
    {
      "rang": 101,
      "type_de_document": "Nouveauté",
      "reservations": 202.0,
      "titre": "Normal people",
      "auteur": "Rooney,  Sally"
    }
  ]

const formaterDonnee = (item) => {

  return {
    id: item.rang,
    rang: item.rang,
    type: item.type_de_document ?? "",
    reservations: item.reservations,
    titre: item.titre,
    auteur: item.auteur ?? "",
  }
}

const titres = brutes.map(formaterDonnee)
export default titres