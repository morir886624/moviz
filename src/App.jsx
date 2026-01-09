import './App.css'
import Header from './components/Header/Header.jsx'
import {Routes, Route} from "react-router-dom"
import Accueil from './components/Accueil/Accueil.jsx'
import Footer from './components/Footer/Footer.jsx'
import Films from './components/Films/Films.jsx'
import Connexion from './components/Connexion/Connexion.jsx'
import Inscription from './components/Inscription/Inscription.jsx'
import Ajouter from './components/Ajouter/Ajouter.jsx'
function App() {

  return (
    <>
      <Header />
      <main>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/accueil" element={<Accueil />} />
        <Route path="/films" element={<Films />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/ajouter" element={<Ajouter />} />
      </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
