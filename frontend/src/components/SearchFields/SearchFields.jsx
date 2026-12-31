import './SearchFields.css';

function SearchFields({ value, onChange, placeholder = 'Search' }) {
  return (
    <label className="search-field">
      <svg className="search-field-icon" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="8.8" cy="8.8" r="5.8" />
        <path d="m13.2 13.2 4 4" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </label>
  );
}

export default SearchFields;
