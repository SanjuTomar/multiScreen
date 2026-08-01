import { useContext, useState } from "react";
import { FormContext } from "../context/FormContext";

import Card from "../components/Card/Card";
import ProgressBar from "../components/ProgressBar/ProgressBar";
import Navigation from "../components/Navigation/Navigation";
import Input from "../components/Input/Input";

import { validatePassword } from "../hooks/useValidation";

const PasswordStep = () => {
  const {
    formData,
    updateField,
    nextStep,
    prevStep,
  } = useContext(FormContext);

  const [error, setError] = useState("");

  const handleSubmit = () => {
    const err = validatePassword(formData.password);

    if (err) {
      setError(err);
      return;
    }

    setError("");
    nextStep();
  };

  return (
    <Card>
      <ProgressBar step={4} />

      <h2>Create Password</h2>

      <Input
        type="password"
        label="Password"
        name="password"
        value={formData.password}
        onChange={(e) =>
          updateField("password", e.target.value)
        }
        error={error}
        placeholder="Enter password"
      />

      <Navigation
        step={4}
        onBack={prevStep}
        onNext={handleSubmit}
      />
    </Card>
  );
};

export default PasswordStep;