import Button from "../Button/Button";
import "./Navigation.css";

const Navigation = ({
  step,
  onBack,
  onNext,
}) => {
  return (
    <div className="navigation">

      {step > 1 && (
        <Button onClick={onBack}>
          Back
        </Button>
      )}

      {step < 4 ? (
        <Button onClick={onNext}>
          Next
        </Button>
      ) : (
        <Button onClick={onNext}>
          Submit
        </Button>
      )}

    </div>
  );
};

export default Navigation;