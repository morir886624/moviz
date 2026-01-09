import classes from './Header.module.css';
import img from './../../assets/logo.png'
import { NavLink } from "react-router-dom";

function Header(){
    return(
        <header>
            <nav>
                <div className={classes.logo}>
                    <img src={img} className={classes.logo}/>
                </div>
                <ul className={classes["nav-links"]}>
                    <li><NavLink to='/accueil'>Accueil</NavLink></li>
                    <li><a href="#" data-page="movies" className={classes.active}>Films</a></li>
                    <li className={classes["auth-required"]} ><a href="#" data-page="add-movie">Ajouter</a></li>
                    <li className={classes["guest-only"]} ><a href="#" data-page="login" className="">Connexion</a></li>
                    <li className={classes["guest-only"]} ><a href="#" data-page="register" className="">Inscription</a></li>
                    <li className={classes["auth-required"]} ><a href="#" id="logout" className="">Déconnexion</a></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header
