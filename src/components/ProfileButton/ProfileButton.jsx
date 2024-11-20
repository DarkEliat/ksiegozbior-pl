import { Link } from 'react-router-dom';

import './ProfileButton.css';

export default function ProfileButton()
{
  return (
    <Link to="/user-panel">
      <div id="ProfileButton">ProfileButton</div>
    </Link>
  );
}
