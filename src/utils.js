export const determinerImage = (type) => {
    if (type.toLowerCase().includes("dvd")) {
        return {
            src: "./src/images/dvd.png",
            alt: "Logo d'un document de type DVD"
        };

    } else if (type.toLowerCase().includes("bande dessinée")) {
        return {
            src: "./src/images/BD.png",
            alt: "Logo d'un document de type bande dessinée"
        };

    } else if (type.toLowerCase().includes("nouveauté")) {
        return {
            src: "./src/images/nouveauté.png",
            alt: "Logo d'une forme avec NEW inscrit à l'intérieur"
        };

    } else {
        return {
            src: "./src/images/livre.png",
            alt: "Logo d'un document de type livre"
        };
    }
};

export const formaterDonnee = (item) => {

  return {
    id: item.rang,
    rang: item.rang,
    type: item.type_de_document ?? "",
    reservations: item.reservations,
    titre: item.titre,
    auteur: item.auteur ?? "",
  }
}