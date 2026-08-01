import { useContext, useState } from "react";
import { FormContext } from "../context/FormContext";

import Card from "../components/Card/Card";
import ProgressBar from "../components/ProgressBar/ProgressBar";
import Navigation from "../components/Navigation/Navigation";
import Input from "../components/Input/Input";

import { validateEmail } from "../hooks/useValidation";

const EmailStep = () => {
  const {
    formData,
    updateField,
    nextStep,
    prevStep,
  } = useContext(FormContext);

  const [error, setError] = useState("");

  const handleNext = () => {
    const err = validateEmail(formData.email);

    if (err) {
      setError(err);
      return;
    }

    setError("");
    nextStep();
  };

  return (
    <Card>
      <ProgressBar step={2} />

      <h2>Email</h2>

      <Input
        label="Email Address"
        name="email"
        value={formData.email}
        onChange={(e) =>
          updateField("email", e.target.value)
        }
        error={error}
        placeholder="Enter email"
      />

      <Navigation
        step={2}
        onBack={prevStep}
        onNext={handleNext}
      />
    </Card>
  );
};

export default EmailStep;