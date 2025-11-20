import useHistoryEvents from '../hooks/useHistoryEvents';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EventCard from '../components/EventCard';

function Home({ onNavigateToDateEvents }) {
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  const { events, loading, error } = useHistoryEvents(month, day);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <main>
      <section className="hero">
        <h1 className="hero__title">WikiPeña</h1>
        <p className="hero__tagline">La versión mejorada de Wikipedia.</p>
        <div className="hero__cta">
          <p>¿Quieres saber qué eventos históricos ocurrieron el día de tu nacimiento? Ven y revisa aquí.</p>
          <button className="btn btn--primary" onClick={onNavigateToDateEvents}>Explorar por fecha</button>
        </div>
      </section>

      <div className="home">
        <h2>Eventos históricos del {day}/{month}</h2>
        <ul className="home__event-list">
          {events.map((event, index) => (
            <li key={index} className="event-card">
              <div className="event-card__title"><strong>{event.year}:</strong></div>
              <div className="event-card__meta">{event.text}</div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

export default Home;

