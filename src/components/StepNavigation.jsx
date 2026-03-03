export default function StepNavigation({
  currentStep,
  totalSteps,
  isValid,
  onNext,
  onBack
}) {
  if (currentStep > totalSteps) return null;

  return (
    <div className="navigation">
      {currentStep > 1 && (
        <button
          onClick={onBack}
          className="button-secondary"
        >
          Go Back
        </button>
      )}

      <button
        onClick={onNext}
        disabled={!isValid}
        className="button-primary next-btn"
      >
        {currentStep === totalSteps
          ? "Check Eligibility"
          : "Next Step"}
      </button>
    </div>
  );
}