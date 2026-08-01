import { useContext, useState } from "react";
import { FormContext } from "../context/FormContext";

import Card from "../components/Card/Card";
import ProgressBar from "../components/ProgressBar/ProgressBar";
import Input from "../components/Input/Input";
import Navigation from "../components/Navigation/Navigation";

import { validateName } from "../hooks/useValidation";

const NameStep = () => {
  const { formData, updateField, nextStep } =
    useContext(FormContext);

  const [error, setError] = useState("");

  const handleNext = () => {
    const err = validateName(formData.name);

    if (err) {
      setError(err);
      return;
    }

    setError("");
    nextStep();
  };

  return (
    <Card>
      <ProgressBar step={1} />

      <h2>Personal Information</h2>

      <Input
        label="Full Name"
        name="name"
        value={formData.name}
        onChange={(e) =>
          updateField("name", e.target.value)
        }
        error={error}
        placeholder="Enter your full name"
      />

      <Navigation
        step={1}
        onNext={handleNext}
      />
    </Card>
  );
};

export default NameStep;