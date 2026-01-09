
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import classes from './Header.module.css';
import img from './../../assets/logo.png';
import { AuthService } from "../../services/auth";

function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const auth = new AuthService();

  useEffect(() => {
    const refresh = () => setIsLoggedIn(auth.isAuthenticated());
    refresh();
    window.addEventListener("auth-change", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("auth-change", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const handleLogout = () => {
    auth.logout();
    window.dispatchEvent(new Event("auth-change"));
  };

  return (
    <header>
      <nav>
        <div className={classes.logo}>
          <NavLink to="/accueil">
            <img src={img} className={classes.logo} alt="Logo" />
          </NavLink>
        </div>

        <ul className={classes["nav-links"]}>
          <li>
            <NavLink
              to="/accueil"
              className={({ isActive }) =>
                `${classes.link} ${isActive ? classes.active : ""}`
              }
              end
            >
              Accueil
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/films"
              className={({ isActive }) =>
                `${classes.link} ${isActive ? classes.active : ""}`
              }
            >
              Films
            </NavLink>
          </li>

          {isLoggedIn ? (
            <>
              <li>
                <NavLink
                  to="/ajouter"
                  className={({ isActive }) =>
                    `${classes.link} ${isActive ? classes.active : ""}`
                  }
                >
                  Ajouter
                </NavLink>
              </li>
              <li>
                <button onClick={handleLogout} className={classes.link}>
                  Déconnexion
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink
                  to="/connexion"
                  className={({ isActive }) =>
                    `${classes.link} ${isActive ? classes.active : ""}`
                  }
                >
                  Connexion
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/inscription"
                  className={({ isActive }) =>
                    `${classes.link} ${isActive ? classes.active : ""}`
                  }
                >
                  Inscription
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
