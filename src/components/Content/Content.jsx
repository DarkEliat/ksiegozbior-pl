import propTypes from 'prop-types';

import './Content.css';

export default function Content({ children })
{
  return <main className="Content">{children}</main>;
}

Content.propTypes = {
  children: propTypes.node,
};
