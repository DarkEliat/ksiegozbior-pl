import { Link } from 'react-router-dom';
import { Box, Card, Flex, Heading, Image } from '@chakra-ui/react';

import BookCard from '../../BookCard/BookCard';

export default function Home()
{
  return (
    <Flex direction="column" justifyContent="flex-start" alignItems="stretch" gap="3vh" width="100%">
      <Heading size="5xl" alignSelf="flex-start">
        Polecane książki
      </Heading>
      <Flex direction="row" justifyContent="flex-start" flexWrap="wrap" gap="2vh" width="100%">
        <BookCard title="Planeta Zła" imagePath="/books/PlanetaZla_RobertSheckley.png" />
        <BookCard title="Rdza" imagePath="/books/Rdza_JakubMalecki.png" />
        <BookCard title="Atomowe Nawyki" imagePath="/books/AtomoweNawyki_JamesClear.png" />
        <BookCard title="Wojna Makowa" imagePath="/books/WojnaMakowa_RebeccaF.Kuang.png" />
        <BookCard title="Wykłady z fizyki" imagePath="/books/WykladyZFizyki_JerzyBodzenta.png" />
        <BookCard title="Włam się do mózgu" imagePath="/books/WlamSieDoMozgu_RadekKotarski.png" />
        <BookCard
          title="JavaScript i wzorce projektowe"
          imagePath="/books/JavaScriptIWzorceProjektowe_SimonTimms.png"
        />
        <BookCard title="Sprawa Chrystusa" imagePath="/books/SprawaChrystusa_LeeStrobel.png" />
      </Flex>
    </Flex>
  );
}
