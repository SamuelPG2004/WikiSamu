import { useState, useEffect } from 'react';

function useHistoryEvents(month, day) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchEvents() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/all/${month}/${day}`
        );
       if (!res.ok) {
  if (res.status === 404) {
    throw new Error('No hay eventos disponibles para esta fecha.');
  } else {
    throw new Error('Error al conectar con la API.');
  }
}

        const data = await res.json();
        setEvents(data.events || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, [month, day]);

  return { events, loading, error };
}

export default useHistoryEvents;


