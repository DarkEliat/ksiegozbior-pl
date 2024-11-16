import propTypes from 'prop-types';

import './MainContainer.css';

export default function MainContainer({ children })
{
  return <div id="MainContainer">{children}</div>;
}

MainContainer.propTypes = {
  children: propTypes.node.isRequired,
};
