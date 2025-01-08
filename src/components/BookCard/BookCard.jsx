import { Link } from 'react-router-dom';
import { Card, Image } from '@chakra-ui/react';
import PropTypes from 'prop-types';

export default function BookCard({ title, imagePath })
{
  return (
    <Card.Root width="20%">
      <Link>
        <Card.Header>
          <Image src={imagePath} width="100%" />
        </Card.Header>

        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Card.Description>Opis książki</Card.Description>
        </Card.Body>

        <Card.Footer>Cena: XX.YY zł</Card.Footer>
      </Link>
    </Card.Root>
  );
}

BookCard.propTypes = {
  title: PropTypes.string.isRequired,
  imagePath: PropTypes.string.isRequired,
};
