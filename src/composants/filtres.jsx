
function Filtres(
    {recherche,
    typeSelectionne,
    triSelectionne,
    setRecherche,
    setTypeSelectionne,
    setTriSelectionne}) {

    return (
        <form className="filtres">
            <input
          type="search"
          id="recherche"
          value={recherche}
          onChange={(event) => setRecherche(event.target.value)}
          placeholder="Rechercher un livre ou un auteur..."
        />
        <select
        id="type-document"
        value={typeSelectionne}
        onChange={(event) => setTypeSelectionne(event.target.value)}
        >
          <option value="">Tous les types</option>
          <option value="Livre adulte">Livre adulte</option>
          <option value="Bande dessinée adulte">Bande dessinée adulte</option>
          <option value="Nouveauté">Nouveauté</option>
          <option value="Bande dessinée jeunesse">
            Bande dessinée jeunesse
          </option>
          <option value="DVD nouveautés tous publics">
            DVD nouveautés tous publics
          </option>
          <option value="DVD tous publics">DVD tous publics</option>
          <option value="DVD > 12 ans"> DVD 12 ans +</option>
          <option value="coffret DVD tous publics">
            Coffret DVD tous publics
          </option>
          <option value="__sans_type__">Type non renseigné</option>
        </select>

        <select
        id="tri"
        value={triSelectionne}
        onChange={(event) => setTriSelectionne(event.target.value)}
        >
          <option value="">Trier par</option>
          <option value="reservations-croissant">Moins réservés</option>
          <option value="reservations-decroissant">Plus réservés</option>
          <option value="titre-croissant">Titre (A-Z)</option>
          <option value="titre-decroissant">Titre (Z-A)</option>
        </select>
        </form>
    );
}
export default Filtres