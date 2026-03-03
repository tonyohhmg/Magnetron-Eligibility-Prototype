export default function ReviewStep({
  formData,
  onBack,
  onConfirm,
  onEdit
}) {
  return (
    <div className="review-wrapper">
      <h3>Review Your Information</h3>

        <div className="review-summary-box">
            <div className="review-section">

            {/* Step 1 */}
            <div className="review-item">
            <div className="review-left">
                <span>Were you a Magnetron Device customer?</span>
            </div>

            <div className="review-right">
                <span className={`review-pill ${formData.isMagnetronUser}`}>
                {formData.isMagnetronUser}
                </span>

                <button
                className="edit-link"
                onClick={() => onEdit(1)}
                >
                Edit
                </button>
            </div>
            </div>

            {/* Step 2 */}
            <div className="review-item">
            <div className="review-left">
                <span>
                Did you use a Magnetron Device between January 1, 2021 - Dec 31, 2023?
                </span>
            </div>

            <div className="review-right">
                <span className={`review-pill ${formData.wasActiveDuringPeriod}`}>
                {formData.wasActiveDuringPeriod}
                </span>

                <button
                className="edit-link"
                onClick={() => onEdit(2)}
                >
                Edit
                </button>
            </div>
            </div>

            {/* Step 3 - States */}
            <div className="review-item">
            <div className="review-left">
                <span>Select your state of residence</span>
            </div>

            <div className="review-right">
                <div className="review-chips">
                {formData.statesOfResidence.map((state) => (
                    <span key={state} className="chip">
                    {state}
                    </span>
                ))}
                </div>

                <button
                className="edit-link"
                onClick={() => onEdit(3)}
                >
                Edit
                </button>
            </div>
            </div>

            {/* Step 4 */}
            <div className="review-item">
            <div className="review-left">
                <span>
                Did you use the Magnetron app or enable location services?
                </span>
            </div>

            <div className="review-right">
                <span className={`review-pill ${formData.usedAppOrLocation}`}>
                {formData.usedAppOrLocation}
                </span>

                <button
                className="edit-link"
                onClick={() => onEdit(4)}
                >
                Edit
                </button>
            </div>
            </div>

            {/* Step 5 */}
            <div className="review-item">
            <div className="review-left">
                <span>Do you have proof of account ownership?</span>
            </div>

            <div className="review-right">
                <span className={`review-pill ${formData.hasProof}`}>
                {formData.hasProof}
                </span>

                <button
                className="edit-link"
                onClick={() => onEdit(5)}
                >
                Edit
                </button>
            </div>
            </div>

        </div>
        </div>
      

      <div className="review-actions">
        <button onClick={onBack} className="button-secondary">
          Back
        </button>

        <button onClick={onConfirm} className="button-primary">
          Confirm & Check Eligibility
        </button>
      </div>
    </div>
  );
}

