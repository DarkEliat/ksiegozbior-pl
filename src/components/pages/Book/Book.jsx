import { Box, Flex, Heading, IconButton, Image, Spacer, Tabs, Text } from '@chakra-ui/react';

import { SlBasket } from 'react-icons/sl';

import BookCard from '../../BookCard/BookCard';

export default function Book()
{
  return (
    <Flex
      direction="column"
      justifyContent="space-between"
      alignItems="flex-start"
      gap="5vh"
      height="100%"
      width="100%"
    >
      <Box textAlign="left" width="100%">
        <Heading size="4xl">Planeta Zła</Heading>
        <Text>Robert Sheckley</Text>
        <Flex direction="row" justifyContent="space-between" width="100%">
          <Image src="/books/PlanetaZla_RobertSheckley.png" width="40%" />

          <Flex direction="column" justifyContent="flex-start" alignItems="flex-end" gap="2vh">
            <Heading>Cena: XX.YY zł</Heading>
            <Text>Dostępność: W magazynie</Text>
            <IconButton colorPalette="teal" size="lg" variant="outline" padding="10px" aria-label="Buy this book!">
              <SlBasket />
              <Text color="black">Dodaj do koszyka</Text>
            </IconButton>
          </Flex>
        </Flex>
      </Box>

      <Tabs.Root defaultValue="description">
        <Tabs.List>
          <Tabs.Trigger value="description">Opis książki</Tabs.Trigger>
          <Tabs.Trigger value="technicalData">Dane techniczne</Tabs.Trigger>
          <Tabs.Trigger value="delivery">Dostawa</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="description">Opis książki</Tabs.Content>
        <Tabs.Content value="technicalData">Dane techniczne</Tabs.Content>
        <Tabs.Content value="delivery">Dostawa</Tabs.Content>
      </Tabs.Root>

      <Spacer />

      <Box textAlign="left" width="100%">
        <Heading>Inne książki tego autora:</Heading>
        <Flex direction="row" justifyContent="flex-start" gap="5vh" width="100%">
          <BookCard title="Czarujące Obiekty Latające" imagePath="/books/CzarujaceObiektyLatajace_RobertSheckley.png" />
          <BookCard title="Królestwo Bogów" imagePath="/books/KrolestwoBogow_RobertSheckley.png" />
          <BookCard title="Playboy Science Fiction" imagePath="/books/PlayboyScienceFiction_RobertSheckley.png" />
        </Flex>
      </Box>
    </Flex>
  );
}
