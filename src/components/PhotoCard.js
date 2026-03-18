function PhotoCard({ title, location, date, image, description, onDelete }) {
  return (
    <article className="card">
      <img className="card__image" src={image} alt={title} />
      <div className="card__content">
        <p className="card__meta">
          <span>{location}</span>
          <span>{date}</span>
        </p>
        <h2>{title}</h2>
        <p>{description}</p>
        <button className="card__button" type="button" onClick={onDelete}>
          Delete entry
        </button>
      </div>
    </article>
  );
}

export default PhotoCard;
