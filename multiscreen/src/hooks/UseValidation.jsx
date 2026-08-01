const validateName = (name) => {
  if (!name.trim()) {
    return "Name is required";
  }

  if (name.trim().length < 3) {
    return "Name must be at least 3 characters";
  }

  return "";
};

const validateEmail = (email) => {
  if (!email.trim()) {
    return "Email is required";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return "Please enter a valid email";
  }

  return "";
};

const validateDOB = (dob) => {
  if (!dob) {
    return "Date of Birth is required";
  }

  return "";
};

const validatePassword = (password) => {
  if (!password) {
    return "Password is required";
  }

  if (password.length < 8) {
    return "Password must contain at least 8 characters";
  }

  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

  if (!regex.test(password)) {
    return "Password must contain uppercase, lowercase and number";
  }

  return "";
};

export {
  validateName,
  validateEmail,
  validateDOB,
  validatePassword,
};