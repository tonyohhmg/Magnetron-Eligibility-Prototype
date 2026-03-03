import StepNavigation from "./components/StepNavigation";
import YesNoQuestion from "./components/YesNoQuestion";
import ProgressBar from "./components/ProgressBar";
import ReviewStep from "./components/ReviewStep";
import ResultStep from "./components/ResultStep";
import SettlementInfoCard from "./components/SettlementInfoCard";
import "./App.css";
import { useState } from "react";

export default function App() {
  const totalSteps = 5;

  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    isMagnetronUser: null,
    wasActiveDuringPeriod: null,
    statesOfResidence: [],
    usedAppOrLocation: null,
    hasProof: null
  });

  const questions = {
    isMagnetronUser: "Were you a Magnetron Device customer?",
    wasActiveDuringPeriod:
      "Did you use a Magnetron Device between January 1, 2021 - Dec 31, 2023?",
    statesOfResidence: "Select your state of residence",
    usedAppOrLocation:
      "Did you use the Magnetron app or enable location services?",
    hasProof: "Do you have proof of account ownership?"
  };

  function isStepValid() {
    switch (currentStep) {
      case 1:
        return formData.isMagnetronUser !== null;
      case 2:
        return formData.wasActiveDuringPeriod !== null;
      case 3:
        return formData.statesOfResidence.length > 0;
      case 4:
        return formData.usedAppOrLocation !== null;
      case 5:
        return formData.hasProof !== null;
      default:
        return true;
    }
  }

  const handleNext = () => {
    // Smart early disqualification
    if (currentStep === 1 && formData.isMagnetronUser === "no") {
      setCurrentStep(7); // Jump directly to Result
      return;
    }

    setCurrentStep((prev) => prev + 1);
  };

  function handleBack() {
    setError(null);
    setCurrentStep((prev) => prev - 1);
  }

  function handleYesNo(field, value) {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));

    setError(null);
  }

  function handleCheckboxChange(stateName) {
    setFormData((prev) => {
      const exists = prev.statesOfResidence.includes(stateName);

      const updated = exists
        ? prev.statesOfResidence.filter((s) => s !== stateName)
        : [...prev.statesOfResidence, stateName];

      return {
        ...prev,
        statesOfResidence: updated
      };
    });

    setError(null);
  }

const determineEligibility = () => {
  if (formData.isMagnetronUser === "no") {
    return {
      status: "not-eligible",
      reason: "not-customer",
    };
  }

  if (formData.wasActiveDuringPeriod === "no") {
    return {
      status: "not-eligible",
      reason: "inactive-period",
    };
  }

  if (formData.hasProof === "no") {
    return {
      status: "needs-proof",
      reason: "no-documentation",
    };
  }

  return {
    status: "eligible",
    reason: null,
  };
};

  function handleConfirm() {
    setCurrentStep(7);
  }

  function renderStep() {
    switch (currentStep) {
      case 1:
        return (
          <>
            <YesNoQuestion
              question="Were you a Magnetron Device customer?"
              value={formData.isMagnetronUser}
              onChange={(val) => handleYesNo("isMagnetronUser", val)}
            />
          </>
        );

      case 2:
        return (
          <>
            <YesNoQuestion
              question="Did you use a Magnetron Device between January 1, 2021 - Dec 31, 2023?"
              value={formData.wasActiveDuringPeriod}
              onChange={(val) =>
                handleYesNo("wasActiveDuringPeriod", val)
              }
            />
          </>
        );

      case 3:
        const states = [
          "California",
          "Illinois",
          "New York",
          "Washington",
          "Colorado",
          "Texas"
        ];

        return (
          <>
            <h3 className="step-title">
              {questions.statesOfResidence}
            </h3>

            <div className="checkbox-list">
              {states.map((stateName) => (
                <label key={stateName} className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={formData.statesOfResidence.includes(stateName)}
                    onChange={() => handleCheckboxChange(stateName)}
                  />

                  <span className="custom-check">
                    <i className="bi bi-check-lg"></i>
                  </span>

                  <span className="checkbox-label">{stateName}</span>
                </label>
              ))}
            </div>
          </>
        );

      case 4:
        return (
          <>
            <YesNoQuestion
              question="Did you use the Magnetron app or enable location services?"
              value={formData.usedAppOrLocation}
              onChange={(val) =>
                handleYesNo("usedAppOrLocation", val)
              }
            />
          </>
        );

      case 5:
        return (
          <>
            <YesNoQuestion
              question="Do you have proof of account ownership?"
              value={formData.hasProof}
              onChange={(val) =>
                handleYesNo("hasProof", val)
              }
            />
          </>
        );

      case 6:
        return (
          <ReviewStep
            formData={formData}
            onBack={() => setCurrentStep(5)}
            onConfirm={handleConfirm}
            onEdit={(stepNumber) => setCurrentStep(stepNumber)}
          />
        );

        case 7:
          return (
            <ResultStep
              decision={determineEligibility()}
              formData={formData}
              onRestart={() => setCurrentStep(1)}
            />
          );
    }
  }

  return (
    <section className="hero-section">
      <div className="hero-inner">

        {/* HERO CONTENT (Settlement Info Lives Here Now) */}
        <div className="hero-content">
          <SettlementInfoCard />
        </div>

        {/* ELIGIBILITY CARD */}
        <div className="eligibility-card">
          <div className="card-header">
            <h2>Check Your Eligibility</h2>
            <p className="card-subtitle">
              Answer a few questions to determine if you qualify
            </p>
          </div>

          {currentStep <= 5 && (
            <ProgressBar
              currentStep={currentStep}
              totalSteps={totalSteps}
            />
          )}

          <div className="step-container">
            <div key={currentStep} className="step-content">
              {renderStep()}
            </div>
          </div>

          {error && (
            <div className="error-banner">
              ⚠ {error}
            </div>
          )}

          {currentStep <= 5 && (
            <StepNavigation
              currentStep={currentStep}
              totalSteps={totalSteps}
              isValid={isStepValid()}
              onNext={handleNext}
              onBack={handleBack}
            />
          )}
        </div>

      </div>
    </section>
  );
}

