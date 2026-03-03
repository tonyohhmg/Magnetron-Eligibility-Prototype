export default function ProgressBar({ currentStep, totalSteps }) {
  const percent = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="progress-container">
        <div>
        Step {currentStep} of {totalSteps}
        </div>

        <div className="progress-bar">
        <div
            className="progress-fill"
            style={{ width: `${percent}%` }}
        />
        </div>
    </div>
    );
}