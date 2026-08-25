function SelectField({ id, label, value, options, onChange }) {
  const selectId = id || label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="rh-select-field">
      <label htmlFor={selectId} className="rh-select-label">
        {label}
      </label>

      <div className="rh-select-control">
        <select
          id={selectId}
          name={selectId}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="rh-select-input"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <span className="rh-select-icon" aria-hidden="true">
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
            <path
              d="m5 7.5 5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

export default SelectField;
