import { useContext } from "react";

import FormProvider, { FormContext } from "./context/FormContext";

import NameStep from "./pages/NameStep";
import EmailStep from "./pages/EmailStep";
import DobStep from "./pages/DobStep";
import PasswordStep from "./pages/PasswordStep";
import Success from "./pages/Success";

function FormContainer() {
  const { step } = useContext(FormContext);

  switch (step) {
    case 1:
      return <NameStep />;

    case 2:
      return <EmailStep />;

    case 3:
      return <DobStep />;

    case 4:
      return <PasswordStep />;

    case 5:
      return <Success />;

    default:
      return <NameStep />;
  }
}

function App() {
  return (
    <FormProvider>
      <FormContainer />
    </FormProvider>
  );
}

export default App;