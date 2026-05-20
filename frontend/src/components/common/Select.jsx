const Select = ({ label, error, options = [], className = '', ...props }) => {
  return (
    <div className={`w-full ${className}`}>
      {label && <label className="label">{label}</label>}
      <select className={`input ${error ? 'input-error' : ''}`} {...props}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
};

export default Select;
