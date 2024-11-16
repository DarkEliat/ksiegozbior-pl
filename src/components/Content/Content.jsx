import './Content.css';

export default function Content({ children })
{
  return <div className="Content">{children}</div>;
}

Content.propTypes = {
  children: null,
};
