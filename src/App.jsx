import "./index.css"
import Entete from './composants/Entete'
import TitreImage from "./composants/titre-image"
import Carte from "./composants/carte"
import titres from "./donnees"

function App() {

  return (
    <>
    <Entete></Entete>
    <TitreImage></TitreImage>
    {titres.map((titre) => (
    <Carte key={titre.id} rang={titre.rang} titre={titre.titre} type={titre.type} reservations={titre.reservations} auteur={titre.auteur}></Carte>
    ))}
    </>
  )
}

export default App
