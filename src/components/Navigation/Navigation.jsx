import { Text } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

export default function Navigation()
{
  return (
    <>
      <Link to="/book-categories?category=fantastyka">
        <Text textStyle="xl">Fantastyka</Text>
      </Link>
      <Link to="/book-categories?category=horror">
        <Text textStyle="xl">Horror</Text>
      </Link>
      <Link to="/book-categories?category=kryminal">
        <Text textStyle="xl">Kryminał</Text>
      </Link>
      <Link to="/book-categories?category=literatura-piekna">
        <Text textStyle="xl">Literatura piękna</Text>
      </Link>
      <Link to="/book-categories?category=naukowe">
        <Text textStyle="xl">Naukowe</Text>
      </Link>
      <Link to="/book-categories?category=religijne">
        <Text textStyle="xl">Religijne</Text>
      </Link>
      <Link to="/book-categories?category=rozwoj-osobisty">
        <Text textStyle="xl">Rozwój osobisty</Text>
      </Link>
      <Link to="/book-categories?category=science-fiction">
        <Text textStyle="xl">Science Fiction</Text>
      </Link>
    </>
  );
}
