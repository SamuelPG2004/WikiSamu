// src/components/EventCard.jsx
function EventCard({ year, text }) {
  return (
    <article className="card card--event">
      <h3 className="card__year">{year}</h3>
      <p className="card__text">{text}</p>
    </article>
  );
}

export default EventCard;
