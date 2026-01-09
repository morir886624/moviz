
import { useEffect, useState } from "react";
import { MovieService } from "../../services/movie";
import { AuthService } from "../../services/auth"; 
import classes from "./Films.module.css";

function Films() {
  const [movies, setMovies] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const movieService = new MovieService();
  const authService = new AuthService();

  const loadMovies = async () => {
    const list = await movieService.getAllMovies();
    setMovies(list);
  };

  useEffect(() => {
    
    setIsLoggedIn(authService.isAuthenticated());

    if (authService.isAuthenticated()) {
      loadMovies();
    }

    
    const onUpdated = () => {
      if (authService.isAuthenticated()) {
        loadMovies();
      }
    };

    window.addEventListener("movies-updated", onUpdated);
    window.addEventListener("auth-change", () => setIsLoggedIn(authService.isAuthenticated()));

    return () => {
      window.removeEventListener("movies-updated", onUpdated);
      window.removeEventListener("auth-change", () => setIsLoggedIn(authService.isAuthenticated()));
    };
  }, []);

  return (
    <main id="app">
      <div className={classes["movies-page"]}>
        <h1>Films</h1>

        {!isLoggedIn ? (
          <p>Veuillez vous connecter pour voir les films.</p>
        ) : movies.length === 0 ? (
          <p>Aucun film pour le moment.</p>
        ) : (
          <div className={classes["movies-grid"]}>
            {movies.map((movie) => (
              <div key={movie.id} className={classes["movie-card"]}>
                {movie.imageUrl && <img src={movie.imageUrl} alt={movie.title} />}
                <div className={classes["movie-card-content"]}>
                  <h2>{movie.title}</h2>
                  <p>{movie.description}</p>
                  {movie.releaseDate && <small>Sortie : {movie.releaseDate}</small>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Films;
``
