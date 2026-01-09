
import { useEffect, useState } from "react";
import { MovieService } from "../../services/movie";
import { AuthService } from "../../services/auth";
import classes from "./Films.module.css";

function Films() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const service = new MovieService();
  const auth = new AuthService();

  const loadMovies = async () => {
    const list = await service.getAllMovies();
    setMovies(list);
  };

  useEffect(() => {
    const logged = auth.isAuthenticated();
    setIsLoggedIn(logged);
    if (logged) loadMovies();

    const onUpdated = () => {
      if (auth.isAuthenticated()) loadMovies();
    };
    const onAuthChange = () => {
      const now = auth.isAuthenticated();
      setIsLoggedIn(now);
      if (now) {
        loadMovies();
      } else {
        setMovies([]);
        setSelectedMovie(null);
      }
    };

    window.addEventListener("movies-updated", onUpdated);
    window.addEventListener("auth-change", onAuthChange);
    return () => {
      window.removeEventListener("movies-updated", onUpdated);
      window.removeEventListener("auth-change", onAuthChange);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedMovie(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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
              <a
                key={movie.id}
                className={classes["movie-card"]}
                onClick={() => setSelectedMovie(movie)}
                title={`Voir ${movie.title}`}
              >
                {movie.imageUrl && (
                  <img
                    src={movie.imageUrl}
                    alt={movie.title}
                    className={classes["movie-img"]}
                  />
                )}
                <div className={classes["movie-card-content"]}>
                  <h2 className={classes["movie-title"]}>{movie.title}</h2>
                  <p className={classes["movie-desc"]}>
                    {movie.description?.slice(0, 100) || ""}…
                  </p>
                  {movie.releaseDate && (
                    <small className={classes["movie-date"]}>
                      Sortie : {movie.releaseDate}
                    </small>
                  )}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>

      {selectedMovie && (
        <div
          className={classes.overlay}
          onClick={() => setSelectedMovie(null)}
          aria-hidden="true"
        >
          <div
            className={classes.modal}
            role="dialog"
            aria-modal="true"
            aria-label={`Détails du film ${selectedMovie.title}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={classes.close}
              onClick={() => setSelectedMovie(null)}
              aria-label="Fermer"
            >
              ✕
            </button>

            {selectedMovie.imageUrl && (
              <img
                src={selectedMovie.imageUrl}
                alt={selectedMovie.title}
                className={classes["modal-img"]}
              />
            )}

            <div className={classes["modal-content"]}>
              <h2>{selectedMovie.title}</h2>
              {selectedMovie.releaseDate && (
                <p>
                  <strong>Date de sortie :</strong> {selectedMovie.releaseDate}
                </p>
              )}
              {selectedMovie.description &&  <p>Description : {selectedMovie.description}</p>}
            </div>

            <div className={classes["modal-actions"]}>
              <button className={classes.danger}>Modifier</button>
              <button className={classes.danger}>Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Films;
