console.log("RegistrationForm loaded");
import { useState } from "react";

const initialValues = {
  username: "",
  email: "",
  password: "",
  country: "",
  subscribe: false,
};

const RegistrationForm = () => {
  const [formData, setFormData] = useState(initialValues);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    setSubmittedData(formData);
    setFormData(initialValues);
  };

  const rowStyle = { marginBottom: "16px" };
  const labelStyle = { display: "block", marginBottom: "4px" };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <div style={rowStyle}>
          <label style={labelStyle} htmlFor="username">
            Username:
          </label>
          <input
            id="username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        <div style={rowStyle}>
          <label style={labelStyle} htmlFor="email">
            Email:
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div style={rowStyle}>
          <label style={labelStyle} htmlFor="password">
            Password:
          </label>
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            minLength={6}
            required
          />
        </div>

        <div style={rowStyle}>
          <label style={labelStyle} htmlFor="country">
            Country:
          </label>
          <select
            id="country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            required
          >
            <option value="">-- Select a country --</option>
            <option value="Somalia">Somalia</option>
            <option value="Germany">Germany</option>
            <option value="Kenya">Kenya</option>
            <option value="Canada">Canada</option>
          </select>
        </div>

        <div style={rowStyle}>
          <label>
            <input
              type="checkbox"
              name="subscribe"
              checked={formData.subscribe}
              onChange={handleChange}
            />{" "}
            Subscribe to the newsletter
          </label>
        </div>

        <button type="submit">Submit</button>
      </form>

      {submittedData && (
        <div style={{ marginTop: "24px" }}>
          <h3>Submitted Data</h3>
          <p>
            <strong>Username:</strong> {submittedData.username}
          </p>
          <p>
            <strong>Email:</strong> {submittedData.email}
          </p>
          <p>
            <strong>Password:</strong>{" "}
            {"•".repeat(submittedData.password.length)}
          </p>
          <p>
            <strong>Country:</strong> {submittedData.country}
          </p>
          <p>
            <strong>Subscribed:</strong>{" "}
            {submittedData.subscribe ? "Yes" : "No"}
          </p>
        </div>
      )}
    </div>
  );
};

export default RegistrationForm;
