import { Link } from 'react-router-dom';
import { LuShoppingCart } from 'react-icons/lu';
import { FaRegTrashAlt } from 'react-icons/fa';
import { Box, Flex, Heading, IconButton, Text } from '@chakra-ui/react';
import { EmptyState } from '@ui/empty-state';

import { useBasket } from '@contexts/GlobalContext/hooks';
import { NumberInputField, NumberInputRoot } from '@components/ui/number-input';

export default function Basket()
{
  const basket = useBasket();

  return (
    <Flex direction="column" gap="4" width="100%">
      <Heading size="5xl" marginBottom="4" textAlign="left">
        Koszyk
      </Heading>
      {basket.items.length === 0 ? (
        <EmptyState
          icon={<LuShoppingCart />}
          title="Twój koszyk jest pusty"
          description="Liczymy, że znajdziesz coś dla siebie!"
          width="100%"
          height="100%"
        />
      ) : (
        <Box>
          {basket.items.map(item => (
            <Flex
              key={item.id}
              direction="row"
              justify="space-between"
              align="center"
              width="100%"
              backgroundColor="gray.300"
              borderWidth="1px"
              borderRadius="lg"
              borderColor="black"
              padding="3"
              marginBottom="4"
            >
              <Box width="60%" _hover={{ textDecoration: 'underline' }}>
                <Link to={'/book/' + item.id}>
                  <Text textAlign="left" fontSize="xl" _hover={{ textDecoration: 'underline' }}>
                    <b>{item.title}</b> - {item.author}
                  </Text>
                </Link>
              </Box>
              <Box width="20%">
                <Text fontWeight="bold">{(item.quantity * item.price).toFixed(2)} zł</Text>
              </Box>
              <Box width="10%">
                <NumberInputRoot
                  allowOverflow={false}
                  min="1"
                  value={item.quantity}
                  onValueChange={e => basket.setQuantity(item.id, e.value)}
                  size="md"
                >
                  <NumberInputField onKeyDown={e => e.preventDefault()} borderColor="black" />
                </NumberInputRoot>
              </Box>
              <IconButton onClick={() => basket.remove(item.id)}>
                <FaRegTrashAlt ariant="outline" color="red" />
              </IconButton>
            </Flex>
          ))}

          <Text textAlign="right" fontSize="2xl" fontWeight="bold">
            Suma: {basket.items.reduce((total, item) => total + item.quantity * item.price, 0).toFixed(2)} zł
          </Text>
        </Box>
      )}
    </Flex>
  );
}
