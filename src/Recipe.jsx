
export default function RecipeCard({
  RecipeName,
  Time,
  serving,
  difficulty,
  type,
  cheafname,
  img
}) {
  return (
    <div className="recipe-container">
      <header className="recipe-header">
        <h2>{RecipeName}</h2>
        <p>{Time}</p>
      </header>

      <section className="recipe-details">
        <div>
          <p>{serving}</p>
          <p>{difficulty}</p>
          <p>{type}</p>
        </div>
        <img className="foodimage" src={img} />
      </section>

      <footer className="recipe-footer">
        <small>{cheafname}</small>
      </footer>
    </div>
  );
} 
