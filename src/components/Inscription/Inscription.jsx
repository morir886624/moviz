
import { useState } from "react";
import classes from './Inscription.module.css';
import { AuthService } from "../../services/auth"; 
import { useNavigate } from "react-router-dom";

function Inscription() {
    const [nickname, setNickname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            const auth = new AuthService();                      
            const user = await auth.register(nickname, email, password);
            setSuccess(`Bienvenue ${user.nickname} !`);
            setTimeout(() => navigate("/accueil"), 500);
        } catch (err) {
            setError(err.message || "Une erreur est survenue");
        }
    };

    return (
        <div className="auth-form">
            <h1>Inscription</h1>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}
            <form id="register-form" onSubmit={handleSubmit}>
                <div className={classes["form-group"]}>
                    <label htmlFor="nickname">Pseudo</label>
                    <input
                        type="text"
                        id="nickname"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        required
                    />
                </div>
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
                <button type="submit">S'inscrire</button>
            </form>
        </div>
    );
}

export default Inscription;
