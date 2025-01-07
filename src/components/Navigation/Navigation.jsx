import { Text } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

export default function Navigation()
{
  return (
    <>
      <Link to="/book-categories?category=fantasy">
        <Text textStyle="xl">Fantasy</Text>
      </Link>
      <Link to="/book-categories?category=sci-fi">
        <Text textStyle="xl">Sci-Fi</Text>
      </Link>
      <Link to="/book-categories?category=self-help">
        <Text textStyle="xl">Self help</Text>
      </Link>
      <Link to="/book-categories?category=education">
        <Text textStyle="xl">Education</Text>
      </Link>
      <Link to="/book-categories?category=religion">
        <Text textStyle="xl">Religion</Text>
      </Link>
      <Link to="/book-categories?category=drama">
        <Text textStyle="xl">Drama</Text>
      </Link>
      <Link to="/book-categories?category=horror">
        <Text textStyle="xl">Horror</Text>
      </Link>
    </>
  );
}
