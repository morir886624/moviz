import './App.css'
import Header from './components/Header/Header.jsx'
import {Routes, Route} from "react-router-dom"
import Accueil from './components/Accueil/Accueil.jsx'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/accueil" element={<Accueil />} />
      </Routes>
    </>
  )
}

export default App
