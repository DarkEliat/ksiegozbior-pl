import { Link } from 'react-router-dom';

import { IconButton } from '@chakra-ui/react';
import { BiSolidBasket } from 'react-icons/bi';

export default function BasketButton()
{
  return (
    <Link to="/basket">
      <IconButton colorPalette="black" borderColor="black" size="xl" variant="outline" aria-label="Basket Button">
        <BiSolidBasket />
      </IconButton>
    </Link>
  );
}
