import { useState } from 'react';
import useDateEventsByMediaWiki from '../hooks/useDateEventsByMediaWiki';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EventCard from '../components/EventCard';

function isValidDate(day, month, year = new Date().getFullYear()) {
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export default function DateEvents() {
  const [month, setMonth] = useState(1);
  const [day, setDay] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState(null);

  const { events, loading, error } = useDateEventsByMediaWiki(month, day);

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValidDate(day, month)) {
      setValidationError('La fecha seleccionada no es válida.');
      setSubmitted(false);
      return;
    }
    setValidationError(null);
    setSubmitted(true);
  }

  return (
    <div className="date-events">
      <section className="date-events__header">
        <h2>Buscar eventos por fecha</h2>
        <p>Selecciona un día y mes para explorar eventos históricos.</p>
      </section>

      <form className="date-events__form" onSubmit={handleSubmit}>
        <div className="date-events__field">
          <label htmlFor="month">Mes:</label>
          <select id="month" value={month} onChange={e => setMonth(Number(e.target.value))}>
            {[...Array(12)].map((_, i) => (
              <option key={i + 1} value={i + 1}>{new Date(0, i).toLocaleString('es-ES', { month: 'long' })}</option>
            ))}
          </select>
        </div>

        <div className="date-events__field">
          <label htmlFor="day">Día:</label>
          <select id="day" value={day} onChange={e => setDay(Number(e.target.value))}>
            {[...Array(31)].map((_, i) => (
              <option key={i + 1} value={i + 1}>{i + 1}</option>
            ))}
          </select>
        </div>

        <button className="btn btn--primary" type="submit">Buscar</button>
      </form>

      {validationError && <ErrorMessage message={validationError} />}

      {submitted && (
        <section className="date-events__results">
          {loading && <Loader />}
          {error && <ErrorMessage message={error} />}
          {!loading && !error &&
            events.map((event, index) => (
              <div key={index} className="event-card">
                <div className="event-card__title">
                  <strong>{event.year}:</strong>
                </div>
                <div className="event-card__meta">
                  {event.text}
                </div>
              </div>
            ))}
        </section>
      )}
    </div>
  );
}
