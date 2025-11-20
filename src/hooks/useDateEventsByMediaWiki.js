import { useEffect, useState } from 'react';
import { getEnglishDatePageTitle } from '../utils/datePageTitle';

// Extrae texto plano de HTML y devuelve items [{year, text}]
function parseEventsHtml(html) {
  const container = document.createElement('div');
  container.innerHTML = html;

  let eventsList = null;

  // Estrategia 1: buscar por <span id="Events">
  const anchor = container.querySelector('span[id="Events"], span[id="events"]');
  if (anchor) {
    let node = anchor.closest('h2, h3')?.nextElementSibling;
    while (node) {
      if (node.tagName === 'UL') {
        eventsList = node;
        break;
      }
      node = node.nextElementSibling;
    }
  }

  // Estrategia 2: buscar encabezado con texto "Events"
  if (!eventsList) {
    const headings = container.querySelectorAll('h2, h3');
    for (const h of headings) {
      const text = (h.textContent || '').trim().toLowerCase();
      if (text === 'events') {
        let node = h.nextElementSibling;
        while (node) {
          if (node.tagName === 'UL') {
            eventsList = node;
            break;
          }
          node = node.nextElementSibling;
        }
        if (eventsList) break;
      }
    }
  }

  // Fallback: tomar el primer <ul> si no se encontró nada
  if (!eventsList) {
    eventsList = container.querySelector('ul');
  }

  const items = [];
  if (!eventsList) return items;

  eventsList.querySelectorAll('li').forEach(li => {
    const raw = (li.textContent || '').trim();
    const yearMatch = raw.match(/^(-?\d{1,4})\D/);
    const year = yearMatch ? Number(yearMatch[1]) : null;
    items.push({ year, text: raw });
  });

  return items;
}

export default function useDateEventsByMediaWiki(month, day) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchEvents() {
      setLoading(true);
      setError(null);
      setEvents([]);

      try {
        const title = getEnglishDatePageTitle(month, day);
        const url = `https://en.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(
          title
        )}&prop=text&formatversion=2&format=json&origin=*`;

        const res = await fetch(url);
        if (!res.ok) throw new Error('Error al conectar con MediaWiki API');
        const data = await res.json();

        if (!data?.parse?.text) {
          throw new Error('No se encontró contenido para esta fecha.');
        }

        const html = data.parse.text;
        const parsed = parseEventsHtml(html);

        if (parsed.length === 0) {
          throw new Error('No se encontraron eventos en la sección "Events".');
        }

        setEvents(parsed);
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
