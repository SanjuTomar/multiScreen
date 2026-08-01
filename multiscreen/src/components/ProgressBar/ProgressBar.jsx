import "./ProgressBar.css";

const ProgressBar = ({ step }) => {
  const progress = (step / 4) * 100;

  return (
    <>
      <div className="progress-header">
        Step {step} of 4
      </div>

      <div className="progress">
        <div
          className="progress-fill"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </>
  );
};

export default ProgressBar;