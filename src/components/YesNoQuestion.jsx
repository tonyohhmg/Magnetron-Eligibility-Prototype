export default function YesNoQuestion({
  question,
  value,
  onChange
}) {
  const options = ["yes", "no", "not_sure"];

  return (
    <div>
      <h3 className="step-title">{question}</h3>

      <div className="button-group">
        {options.map((option) => (
            <button
                key={option}
                onClick={() => onChange(option)}
                className={`button-option ${value === option ? "selected" : ""}`}
                >
                <div className="option-indicator">
                    {value === option && <i className="bi bi-check-lg"></i>}
                </div>
                <span>{option.replace("_", " ").toUpperCase()}</span>
            </button>
        ))}
      </div>
    </div>
  );
}