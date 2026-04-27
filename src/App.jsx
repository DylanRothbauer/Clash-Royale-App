import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import CardCatalog from './pages/CardCatalog';
import MyLibrary from './pages/MyLibrary';
import Clans from './pages/Clans';
import Player from './pages/Player';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <nav className="nav">
        <span className="nav-brand">Clash Royale API App</span>
        <div className="nav-links">
          <NavLink to="/" end>Card Catalog</NavLink>
          <NavLink to="/library">My Library</NavLink>
          <NavLink to="/clans">Clans</NavLink>
          <NavLink to='/player'>Player Search</NavLink>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<CardCatalog />} />
        <Route path="/library" element={<MyLibrary />} />
        <Route path="/clans" element={<Clans />} />
        <Route path="/player" element={<Player />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
