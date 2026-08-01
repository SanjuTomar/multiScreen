import { useContext } from "react";

import { FormContext } from "../context/FormContext";

import Card from "../components/Card/Card";
import Button from "../components/Button/Button";

const Success = () => {
  const { formData, resetForm } = useContext(FormContext);

  return (
    <Card>
      <h1>🎉 Signup Successful</h1>

      <hr />

      <p>
        <strong>Name:</strong> {formData.name}
      </p>

      <p>
        <strong>Email:</strong> {formData.email}
      </p>

      <p>
        <strong>Date of Birth:</strong> {formData.dob}
      </p>

      <p>
        <strong>Password:</strong>{" "}
        {"*".repeat(formData.password.length)}
      </p>

      <div
        style={{
          marginTop: "25px",
        }}
      >
        <Button onClick={resetForm}>
          Register Another User
        </Button>
      </div>
    </Card>
  );
};

export default Success;