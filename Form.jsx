import { useState } from "react";

function Form() {
  // INPUT STATE
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // ERROR STATE
  const [errors, setErrors] = useState({});

  // SUCCESS STATE
  const [success, setSuccess] = useState("");

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // VALIDATION FUNCTION
  const validate = () => {
    let newErrors = {};

    // NAME
    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    // EMAIL
    const emailRegex = /\S+@\S+\.\S+/;
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    // PASSWORD
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  // SUBMIT HANDLER
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    // IF NO ERROR
    if (Object.keys(validationErrors).length === 0) {
      setSuccess("Form submitted successfully!");

      // RESET FORM
      setForm({
        name: "",
        email: "",
        password: "",
      });

      setErrors({});
    } else {
      setSuccess("");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Form Validation Demo</h2>

      <form onSubmit={handleSubmit}>
        {/* NAME */}
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
          <p style={{ color: "red" }}>{errors.name}</p>
        </div>

        {/* EMAIL */}
        <div>
          <label>Email</label>
          <input
            type="text"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
          <p style={{ color: "red" }}>{errors.email}</p>
        </div>

        {/* PASSWORD */}
        <div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter password"
          />
          <p style={{ color: "red" }}>{errors.password}</p>
        </div>

        {/* BUTTON */}
        <button type="submit">Submit</button>
      </form>

      {/* SUCCESS MESSAGE */}
      {success && <p style={{ color: "green" }}>{success}</p>}
    </div>
  );
}

export default Form;
