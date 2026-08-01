import { createContext, useState } from "react";

export const FormContext = createContext();

const initialState = {
  name: "",
  email: "",
  dob: "",
  password: "",
};

const FormProvider = ({ children }) => {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState(initialState);

  const nextStep = () => setStep((prev) => prev + 1);

  const prevStep = () => setStep((prev) => prev - 1);

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setStep(1);
    setFormData(initialState);
  };

  return (
    <FormContext.Provider
      value={{
        step,
        formData,
        nextStep,
        prevStep,
        updateField,
        resetForm,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};

export default FormProvider;