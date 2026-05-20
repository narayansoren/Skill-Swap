const Card = ({ children, className = '', hover = false, glass = false }) => {
  const base = glass ? 'card-glass' : hover ? 'card-hover' : 'card';
  return <div className={`${base} ${className}`}>{children}</div>;
};

export default Card;
