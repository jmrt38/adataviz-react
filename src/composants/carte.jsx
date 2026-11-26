import { determinerImage } from "../utils.js"
import { useState } from "react";

function Carte({rang, titre, auteur, type, reservations}) {
    const [ouvert, setOuvert] = useState(false);

    const image = determinerImage(type);
    return (
        <article className="carte">
            <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="image-carte"
                />
            <span className="rang">{rang}</span>
            <div className="présentation-titre">
                <h3>{titre}</h3>
                <p>{auteur}</p>
                <button className="afficher-details"
                type="button" onClick={() => setOuvert(!ouvert)}>
                    {ouvert ? "Masquer les détails" : "Voir les détails"}
                    <span>{ouvert ? "⌃" : "⌄"}</span>
                </button>
                {ouvert && <>
                <span>{type}</span>
                <p>{reservations} réservations</p>
                </>
                }
            </div>
        </article>
    )
}
export default Carte

