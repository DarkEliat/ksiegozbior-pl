import { Box, Text } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

export default function Navigation()
{
  return (
    <Box fontWeight="bold" textAlign="left">
      <Link to="/book-categories?category=Fantastyka">
        <Text textStyle="xl">Fantastyka</Text>
      </Link>
      <Link to="/book-categories?category=Horror">
        <Text textStyle="xl">Horror</Text>
      </Link>
      <Link to="/book-categories?category=Kryminał">
        <Text textStyle="xl">Kryminał</Text>
      </Link>
      <Link to="/book-categories?category=Literatura piękna">
        <Text textStyle="xl">Literatura piękna</Text>
      </Link>
      <Link to="/book-categories?category=Naukowe">
        <Text textStyle="xl">Naukowe</Text>
      </Link>
      <Link to="/book-categories?category=Religijne">
        <Text textStyle="xl">Religijne</Text>
      </Link>
      <Link to="/book-categories?category=Rozwój osobisty">
        <Text textStyle="xl">Rozwój osobisty</Text>
      </Link>
      <Link to="/book-categories?category=Science Fiction">
        <Text textStyle="xl">Science Fiction</Text>
      </Link>
    </Box>
  );
}
