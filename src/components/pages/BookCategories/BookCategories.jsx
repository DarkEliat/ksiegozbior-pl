import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Flex, Heading } from '@chakra-ui/react';

import BookCard from '@components/BookCard';
import { getBooksByCategory } from '@db/books';

const categories = ['science-fiction','kryminal', 'literatura-piekna', 'rozwoj-osobisty', 'fantastyka', 'naukowe', 'religijne', 'horror'];

export default function BookCategories()
{
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const category = params.get('category');
  const [books, setBooks] = useState([]);

  useEffect(() =>
  {
    if (categories.includes(category)) getBooksByCategory(category).then(setBooks).catch(console.error);
    else setBooks([]);
  }, [category]);

  return (
    <Flex direction="column" justifyContent="flex-start" alignItems="stretch" gap="3vh" width="100%">
      <Heading size="5xl" alignSelf="flex-start">
        {category ? `Kategoria: ${category}` : 'Brak kategorii'}
      </Heading>
      <Flex direction="row" justifyContent="flex-start" flexWrap="wrap" gap="2vh" width="100%">
        {books.map(book => (
          <BookCard key={book.id} title={book.title} imagePath={book.imagePath} />
        ))}
      </Flex>
    </Flex>
  );
}
