import determinerImage from "../utils"


function Carte({rang, titre, auteur, type, reservations}) {

    const image = determinerImage(type);
    return (
        <article className="carte">
            <div className="présentation-titre">
                <span className="rang">{rang}</span>
                <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="image-carte"
                />
                <h3>{titre}</h3>
                <p>{auteur}</p>
                <span>{type}</span>
                <p>{reservations}</p>
            </div>
        </article>
    )
}
export default Carte