import { useEffect, useState } from 'react';
import { Flex, Heading } from '@chakra-ui/react';

import BookCard from '@components/BookCard';
import { getRecommendedBooks } from '@db/books';

export default function Home()
{
  const [books, setBooks] = useState([]);

  useEffect(() =>
  {
    const fetchBooks = async () =>
    {
      const recommendedBooks = await getRecommendedBooks();
      setBooks(recommendedBooks);
    };

    fetchBooks();
  }, []);

  return (
    <Flex direction="column" justifyContent="flex-start" alignItems="stretch" gap="3vh" width="100%">
      <Heading size="5xl" alignSelf="flex-start">
        Polecane książki
      </Heading>
      <Flex direction="row" justifyContent="flex-start" flexWrap="wrap" gap="2vh" width="100%">
        {books.map(book => (
          <BookCard key={book.id} bookData={book} />
        ))}
      </Flex>
    </Flex>
  );
}
