import { Link } from 'react-router-dom';

export default function Navigation()
{
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Strona główna</Link>
        </li>
        <li>
          <Link to="/basket">Koszyk</Link>
        </li>
        <li>
          <Link to="/book">Książka</Link>
        </li>
        <li>
          <Link to="/contact">Kontakt</Link>
        </li>
        <li>
          <Link to="/login">Zaloguj się!</Link>
        </li>
        <li>
          <Link to="/register">Zarejestruj się!</Link>
        </li>
        <li>
          <Link to="/user-panel">Panel użytkownika</Link>
        </li>
      </ul>
    </nav>
  );
}
