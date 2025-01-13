import { Box, Flex, Heading, IconButton, Image, List, Spacer, Tabs, Text } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SlBasket } from 'react-icons/sl';
import { Toaster } from '@ui/toaster';

import BookCard from '@components/BookCard';
import { getBookById, getBooksByAuthor } from '@db/books';
import { useBasket } from '@contexts/GlobalContext/hooks';

export default function Book()
{
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [otherBooks, setOtherBooks] = useState([]);
  const basket = useBasket();

  useEffect(() =>
  {
    async function fetchBook()
    {
      const fetchedBook = await getBookById(id);
      setBook(fetchedBook);

      const fetchedOtherBooks = await getBooksByAuthor(fetchedBook.author, fetchedBook.id);
      setOtherBooks(fetchedOtherBooks);
    }

    fetchBook();
  }, [id]);

  if (!book) return <Text>Ładowanie...</Text>;

  return (
    <Flex
      direction="column"
      justifyContent="space-between"
      alignItems="flex-start"
      gap="5vh"
      height="100%"
      width="100%"
    >
      <Toaster />

      <Box textAlign="left" width="100%">
        <Heading size="4xl">{book.title}</Heading>
        <Text>{book.author}</Text>
        <Flex direction="row" justifyContent="space-between" width="100%">
          <Image src={book.coverImagePath} width="20%" />

          <Flex direction="column" justifyContent="flex-start" alignItems="flex-end" gap="2vh">
            <Heading>Cena: {book.price.toFixed(2)} zł</Heading>
            <Text>Dostępność: {book.stock > 0 ? 'W magazynie' : 'Brak w magazynie'}</Text>
            <IconButton
              onClick={() => basket.add(book)}
              color="white"
              backgroundColor="gray.600"
              size="lg"
              variant="outline"
              padding="10px"
              marginTop="3"
              aria-label="Buy this book!"
              _hover={{ backgroundColor: 'gray.500' }}
            >
              <SlBasket />
              <Text>Dodaj do koszyka</Text>
            </IconButton>
          </Flex>
        </Flex>
      </Box>

      <Tabs.Root defaultValue="description" textAlign="left">
        <Tabs.List>
          <Tabs.Trigger value="description">Opis książki</Tabs.Trigger>
          <Tabs.Trigger value="technicalData">Dane techniczne</Tabs.Trigger>
          <Tabs.Trigger value="delivery">Dostawa</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="description">{book.description}</Tabs.Content>
        <Tabs.Content value="technicalData">
          {' '}
          <List.Root>
            <List.Item>ISBN: {book.technicalData.isbn || 'Brak danych'}</List.Item>
            <List.Item>Liczba stron: {book.technicalData.pages || 'Brak danych'}</List.Item>
            <List.Item>Język: {book.technicalData.language || 'Brak danych'}</List.Item>
            <List.Item>Wydawnictwo: {book.technicalData.publisher || 'Brak danych'}</List.Item>
            <List.Item>Format: {book.technicalData.format || 'Brak danych'}</List.Item>
          </List.Root>
        </Tabs.Content>
        <Tabs.Content value="delivery">
          <List.Root>
            <List.Item>Metoda dostawy: {book.delivery.method || 'Brak danych'}</List.Item>
            <List.Item>Szacowany czas dostawy: {book.delivery.estimated_days || 'Brak danych'}</List.Item>
            <List.Item>Koszt dostawy: {book.delivery.cost || 'Brak danych'}</List.Item>
          </List.Root>
        </Tabs.Content>
      </Tabs.Root>

      <Spacer />

      {otherBooks.length > 0 && (
        <Box textAlign="left" width="100%">
          <Heading>Inne książki tego autora:</Heading>
          <Flex direction="row" justifyContent="flex-start" gap="5vh" width="100%">
            {otherBooks.map(otherBook => (
              <BookCard key={otherBook.id} bookData={otherBook} />
            ))}
          </Flex>
        </Box>
      )}
    </Flex>
  );
}
