
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import classes from "./Connexion.module.css";
import { AuthService } from "../../services/auth";

function Connexion() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const auth = new AuthService(); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await auth.login(email, password);
      window.dispatchEvent(new Event("auth-change")); 
      navigate("/accueil"); 
    } catch  {
      alert("Identifiants invalides"); 
    }
  };

  return (
    <div className={classes["auth-form"]}>
      <h1>Connexion</h1>
      <form onSubmit={handleSubmit}>
        <div className={classes["form-group"]}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className={classes["form-group"]}>
          <label htmlFor="password">Mot de passe</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}

export default Connexion;
