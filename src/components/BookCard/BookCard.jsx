import { Link } from 'react-router-dom';
import { SlBasket } from 'react-icons/sl';
import { Box, Card, Flex, IconButton, Image, Text } from '@chakra-ui/react';
import PropTypes from 'prop-types';
import { Toaster } from '@ui/toaster';

import { useBasket } from '@contexts/GlobalContext/hooks';

export default function BookCard({ bookData })
{
  const basket = useBasket();

  return (
    <Card.Root width="20%" backgroundColor="gray.700" color="white">
      <Flex direction="column" justifyContent="space-between" alignItems="stretch" gap="2vh" height="100%">
        <Toaster />

        <Link to={`/book/${bookData.id}`}>
          <Card.Header>
            <Image src={bookData.coverImagePath} width="100%" />
          </Card.Header>

          <Card.Body>
            <Card.Title>{bookData.title}</Card.Title>
            <Card.Description color="white" fontStyle="italic">
              {bookData.author}
            </Card.Description>
          </Card.Body>
        </Link>

        <Card.Footer>
          <Box display="block">
            {bookData.stock > 0 && <Text color="white">Cena: {bookData.price.toFixed(2)} zł</Text>}

            <IconButton
              onClick={() => basket.add(bookData)}
              color="white"
              backgroundColor="gray.500"
              size="lg"
              variant="outline"
              padding="10px"
              marginTop="3"
              aria-label="Buy this book!"
              _hover={{ backgroundColor: 'gray' }}
            >
              <SlBasket />
              <Text>Do koszyka!</Text>
            </IconButton>
          </Box>
        </Card.Footer>
      </Flex>
    </Card.Root>
  );
}

BookCard.propTypes = {
  bookData: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    stock: PropTypes.number.isRequired,
    coverImagePath: PropTypes.string.isRequired,
  }).isRequired,
};
