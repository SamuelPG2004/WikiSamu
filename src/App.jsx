import { useState } from 'react';
import Home from './pages/Home';
import DateEvents from './pages/DateEvents';
import Favorites from './pages/Favorites';


function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div>
      <nav className={`nav ${currentView === 'home' ? '' : 'nav--light'}`}>
        <div className="nav__inner">
          <ul className="nav__list">
            <li className="nav__item">
              <button 
                className={`nav__link ${currentView === 'home' ? 'nav__link--active' : ''}`}
                onClick={() => setCurrentView('home')}
              >
                Home
              </button>
            </li>
            <li className="nav__item">
              <button 
                className={`nav__link ${currentView === 'dateEvents' ? 'nav__link--active' : ''}`}
                onClick={() => setCurrentView('dateEvents')}
              >
                Buscar por fecha
              </button>
            </li>
            <li className="nav__item">
              <button 
                className={`nav__link ${currentView === 'favorites' ? 'nav__link--active' : ''}`}
                onClick={() => setCurrentView('favorites')}
              >
                Favoritos
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {currentView === 'home' && <Home onNavigateToDateEvents={() => setCurrentView('dateEvents')} />}
      {currentView === 'dateEvents' && <DateEvents />}
      {currentView === 'favorites' && <Favorites />}
    </div>
  );
}

export default App;
