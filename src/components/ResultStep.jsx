import { useMemo } from "react";

export default function ResultStep({ decision, formData, onRestart }) {
  const { status, reason } = decision;

  // Generate timestamp once
  const timestamp = useMemo(() => {
    const now = new Date();
    return now.toLocaleString();
  }, []);

  // Generate reference ID once
  const referenceId = useMemo(() => {
    const random = Math.floor(10000 + Math.random() * 90000);
    return `MAG-${random}`;
  }, []);

  let title = "";
  let description = "";
  let icon = "";

  if (status === "eligible") {
    title = "You're Eligible!";
    description =
      "Based on your responses, you meet the criteria for the Avengers Magnetron Settlement. You may proceed with submitting your claim.";
    icon = "🎉";
  }

  if (status === "needs-proof") {
    title = "Additional Documentation Required";
    description =
      "You may qualify for the settlement, but proof of account ownership is required before your claim can proceed.";
    icon = "⚠️";
  }

  if (status === "not-eligible") {
    icon = "❌";

    if (reason === "not-customer") {
      title = "You're Not Eligible";
      description =
        "Eligibility requires being a Magnetron Device customer during the settlement period.";
    }

    if (reason === "inactive-period") {
      title = "You're Not Eligible";
      description =
        "Eligibility requires active account status between Jan 1, 2021 and Dec 31, 2023.";
    }
  }

  return (
    <div className="result-wrapper">
      <div className={`result-card ${status}`}>
        <div className="result-icon">{icon}</div>

        <h2>{title}</h2>

        <p className="result-description">{description}</p>

        <div className="result-meta">
          <div>
            <strong>Eligibility Check Completed:</strong>
            <br />
            {timestamp}
          </div>

          <div>
            <strong>Reference ID:</strong>
            <br />
            {referenceId}
          </div>
        </div>

        <div className="result-actions">
          {status === "eligible" && (
            <button className="button-primary">
              Proceed to Claim Submission
            </button>
          )}

          {status === "needs-proof" && (
            <button className="button-primary">
              Upload Documentation
            </button>
          )}

          <button
            className="button-secondary"
            onClick={onRestart}
          >
            Start Over
          </button>
        </div>
      </div>
    </div>
  );
}
