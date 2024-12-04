import { Text } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

export default function Navigation()
{
  return (
    <>
      <Link to="/">
        <Text textStyle="xl">Strona główna</Text>
      </Link>
      <Link to="/basket">
        <Text textStyle="xl">Koszyk</Text>
      </Link>
      <Link to="/book">
        <Text textStyle="xl">Książka</Text>
      </Link>
      <Link to="/contact">
        <Text textStyle="xl">Kontakt</Text>
      </Link>
      <Link to="/login">
        <Text textStyle="xl">Zaloguj się!</Text>
      </Link>
      <Link to="/register">
        <Text textStyle="xl">Zarejestruj się!</Text>
      </Link>
      <Link to="/user-panel">
        <Text textStyle="xl">Panel użytkownika</Text>
      </Link>
    </>
  );
}
