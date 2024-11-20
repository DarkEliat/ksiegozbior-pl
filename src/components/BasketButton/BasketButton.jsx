import { Link } from 'react-router-dom';

import './BasketButton.css';

export default function BasketButton()
{
  return (
    <Link to="/basket">
      <div id="BasketButton">BasketButton</div>
    </Link>
  );
}
