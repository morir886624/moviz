
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import classes from "./Ajouter.module.css";
import { MovieService } from "../../services/movie";

function Ajouter() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const navigate = useNavigate();
  const service = new MovieService(); 

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!title.trim()) {
        alert("Le titre est obligatoire");
        return;
      }

      await service.createMovie({
        title: title.trim(),
        description: description.trim(),
        releaseDate,
        imageUrl: imageUrl.trim(),
      });

      
      navigate("/films");
    } catch (err) {
      alert(err.message || "Erreur lors de l'ajout du film");
    }
  };

  return (
    <div className={classes["movie-form"]}>
      <h1>Ajouter un film</h1>

      <form onSubmit={handleSubmit}>
        <div className={classes["form-group"]}>
          <label htmlFor="title">Titre</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className={classes["form-group"]}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div className={classes["form-group"]}>
          <label htmlFor="releaseDate">Date de sortie</label>
          <input
            type="date"
            id="releaseDate"
            value={releaseDate}
            onChange={(e) => setReleaseDate(e.target.value)}
            required
          />
        </div>

        <div className={classes["form-group"]}>
          <label htmlFor="imageUrl">URL de l'image</label>
          <input
            type="url"
            id="imageUrl"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            required
          />
        </div>

        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}

export default Ajouter;
