function TitreImage() {

    return (
    <section className="titre-image">
        <img
          id="img-presentation"
          src="./src/images/Paris pastel avec Tour Eiffel et pont.png"
          alt="Image représentant un dessin de Paris avec la tour Eiffel"
        />
        <div className="titre-description">
          <h2>Les Oeuvres les plus populaires des bibliothèques parisiennes</h2>
          <p>
            Découvrez le classement des 1 000 titres les plus réservés dans les
            bibliothèques de prêt de Paris.
          </p>
        </div>
    </section>
    );
}
export default TitreImage;