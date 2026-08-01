import { useContext, useState } from "react";
import { FormContext } from "../context/FormContext";

import Card from "../components/Card/Card";
import ProgressBar from "../components/ProgressBar/ProgressBar";
import Navigation from "../components/Navigation/Navigation";
import Input from "../components/Input/Input";

import { validateDOB } from "../hooks/useValidation";

const DobStep = () => {
  const {
    formData,
    updateField,
    nextStep,
    prevStep,
  } = useContext(FormContext);

  const [error, setError] = useState("");

  const handleNext = () => {
    const err = validateDOB(formData.dob);

    if (err) {
      setError(err);
      return;
    }

    setError("");
    nextStep();
  };

  return (
    <Card>
      <ProgressBar step={3} />

      <h2>Date of Birth</h2>

      <Input
        type="date"
        label="Date of Birth"
        name="dob"
        value={formData.dob}
        onChange={(e) =>
          updateField("dob", e.target.value)
        }
        error={error}
      />

      <Navigation
        step={3}
        onBack={prevStep}
        onNext={handleNext}
      />
    </Card>
  );
};

export default DobStep;