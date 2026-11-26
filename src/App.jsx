import "./index.css";

import { useState, useEffect } from "react";

import Entete from "./composants/Entete";
import TitreImage from "./composants/titre-image";
import Carte from "./composants/carte";
import Filtres from "./composants/filtres";

import { formaterDonnee } from "./utils.js";

const url =
  "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/les-1000-titres-les-plus-reserves-dans-les-bibliotheques-de-pret/records";

function App() {
  const [oeuvres, setOeuvres] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [messageErreur, setMessageErreur] = useState("");
  const [recherche, setRecherche] = useState("");
  const [typeSelectionne, setTypeSelectionne] = useState("");
  const [triSelectionne, setTriSelectionne] = useState("");
  const [pageActuelle, setPageActuelle] = useState(1);

  const oeuvresParPage = 20;

  useEffect(() => {
    setPageActuelle(1);
  }, [recherche, typeSelectionne, triSelectionne]);

  useEffect(() => {
    const controleur = new AbortController();

    const charger = async () => {
      try {
        const toutesLesOeuvres = [];

        for (let offset = 0; offset < 1000; offset += 100) {
          const urlComplete = `${url}?order_by=reservations%20DESC&limit=100&offset=${offset}`;

          const reponse = await fetch(urlComplete, {
            signal: controleur.signal,
          });

          if (!reponse.ok) {
            throw new Error(`Erreur HTTP ! Statut : ${reponse.status}`);
          }

          const donnees = await reponse.json();

          toutesLesOeuvres.push(...donnees.results.map(formaterDonnee));
        }

        toutesLesOeuvres.sort((a, b) => a.rang - b.rang);

        setOeuvres(toutesLesOeuvres);
      } catch (erreur) {
        if (erreur.name !== "AbortError") {
          setMessageErreur(erreur.message);
        }
      } finally {
        if (!controleur.signal.aborted) {
          setChargement(false);
        }
      }
    };

    charger();

    return () => controleur.abort();
  }, []);

  function obtenirTitresFiltres() {
    const oeuvresFiltrees = oeuvres.filter((element) => {
      const titre = element.titre.toLowerCase();
      const auteur = element.auteur.toLowerCase();
      const rechercheMinuscule = recherche.toLowerCase();

      const correspondRecherche =
        recherche === "" ||
        titre.includes(rechercheMinuscule) ||
        auteur.includes(rechercheMinuscule);

      const correspondType =
        typeSelectionne === "" ||
        element.type === typeSelectionne ||
        (typeSelectionne === "__sans_type__" && element.type === "");

      return correspondRecherche && correspondType;
    });

    const oeuvresTries = [...oeuvresFiltrees];

    if (triSelectionne === "reservations-croissant") {
      oeuvresTries.sort((a, b) => a.reservations - b.reservations);
    } else if (triSelectionne === "reservations-decroissant") {
      oeuvresTries.sort((a, b) => b.reservations - a.reservations);
    } else if (triSelectionne === "titre-croissant") {
      oeuvresTries.sort((a, b) => a.titre.localeCompare(b.titre, "fr"));
    } else if (triSelectionne === "titre-decroissant") {
      oeuvresTries.sort((a, b) => b.titre.localeCompare(a.titre, "fr"));
    }

    return oeuvresTries;
  }

  const titresTries = obtenirTitresFiltres();

function obtenirPages() {
  const pages = [];

  if (nombrePages <= 5) {
    for (let i = 1; i <= nombrePages; i++) {
      pages.push(i);
    }
  } else if (pageActuelle <= 3) {
    pages.push(1, 2, 3, "...", nombrePages);
  } else if (pageActuelle >= nombrePages - 2) {
    pages.push(1, "...", nombrePages - 2, nombrePages - 1, nombrePages);
  } else {
    pages.push(
      1,
      "...",
      pageActuelle - 1,
      pageActuelle,
      pageActuelle + 1,
      "...",
      nombrePages,
    );
  }

  return pages;
}

  const nombrePages = Math.max(
    1,
    Math.ceil(titresTries.length / oeuvresParPage),
  );

  const indexDerniereOeuvre = pageActuelle * oeuvresParPage;
  const indexPremiereOeuvre = indexDerniereOeuvre - oeuvresParPage;

  const oeuvresAffichees = titresTries.slice(
    indexPremiereOeuvre,
    indexDerniereOeuvre,
  );

  if (chargement) {
    return <p>Chargement des œuvres...</p>;
  }

  if (messageErreur) {
    return <p>Erreur : {messageErreur}</p>;
  }

  return (
    <>
      <Entete />

      <TitreImage />

      <Filtres
        recherche={recherche}
        setRecherche={setRecherche}
        typeSelectionne={typeSelectionne}
        setTypeSelectionne={setTypeSelectionne}
        triSelectionne={triSelectionne}
        setTriSelectionne={setTriSelectionne}
      />

      <section className="conteneur-cartes">
        {oeuvresAffichees.map((titre) => (
          <Carte
            key={titre.id}
            rang={titre.rang}
            titre={titre.titre}
            type={titre.type}
            reservations={titre.reservations}
            auteur={titre.auteur}
          />
        ))}
      </section>

      <nav className="pagination">
  <button
    onClick={() => setPageActuelle(pageActuelle - 1)}
    disabled={pageActuelle === 1}
  >
    Précédent
  </button>

  {obtenirPages().map((page, index) =>
    page === "..." ? (
      <span key={`separateur-${index}`}>...</span>
    ) : (
      <button
        key={page}
        onClick={() => setPageActuelle(page)}
        className={pageActuelle === page ? "page-active" : ""}
      >
        {page}
      </button>
    ),
  )}

  <button
    onClick={() => setPageActuelle(pageActuelle + 1)}
    disabled={pageActuelle === nombrePages}
  >
    Suivant
  </button>
</nav>
    </>
  );
}

export default App;