import { useState, useEffect } from "react";

const STORAGE_KEY = "developerApplicationForm";

const ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "UI/UX Designer",
  "Product Manager",
];

const SKILLS = [
  "React",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Python",
  "Java",
  "UI Design",
  "API Development",
];

const initialValues = {
  fullName: "",
  email: "",
  role: "",
  experience: "",
  skills: [],
  agreeToTerms: false,
  notifications: false,
};

const validateField = (name, value) => {
  switch (name) {
    case "fullName": {
      const v = value.trim();
      if (!v) return "Full name is required";
      if (!/^[A-Za-z ]+$/.test(v)) return "Use letters and spaces only";
      if (v.length < 2 || v.length > 30) return "Name must be 2-30 characters";
      return "";
    }
    case "email": {
      const v = value.trim();
      if (!v) return "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))
        return "Please enter a valid email address";
      return "";
    }
    case "role":
      return value ? "" : "Please select a role";
    case "experience": {
      if (value === "") return "Experience is required";
      const n = Number(value);
      if (Number.isNaN(n)) return "Please enter a valid number";
      if (!Number.isInteger(n)) return "Use a whole number";
      if (n < 0 || n > 50) return "Experience must be between 0 and 50";
      return "";
    }
    case "skills":
      return value.length > 0 ? "" : "Please select at least one skill";
    case "agreeToTerms":
      return value ? "" : "You must agree to the terms";
    default:
      return "";
  }
};

const validateAll = (values) => {
  const errors = {};
  Object.keys(values).forEach((key) => {
    const message = validateField(key, values[key]);
    if (message) errors[key] = message;
  });
  return errors;
};

const loadSavedValues = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...initialValues, ...JSON.parse(saved) } : initialValues;
  } catch {
    return initialValues;
  }
};

const inputBase =
  "mt-1 block w-full rounded-lg border bg-white px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2";

const inputStates = {
  normal: "border-zinc-300 focus:ring-blue-500",
  error: "border-red-300 focus:ring-red-500",
  success: "border-green-400 focus:ring-green-500",
};

const Field = ({ label, htmlFor, error, children }) => (
  <div>
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium text-zinc-700"
    >
      {label}
    </label>
    {children}
    {error && (
      <p className="mt-2 text-sm text-red-600" role="alert">
        {error}
      </p>
    )}
  </div>
);

const ApplicationForm = () => {
  const [formData, setFormData] = useState(loadSavedValues);
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const errors = validateAll(formData);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  const markTouched = (name) =>
    setTouched((prev) => ({ ...prev, [name]: true }));

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    markTouched(name);
  };

  const handleSkillChange = (skill) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
    markTouched("skills");
  };

  const resetForm = () => {
    setFormData(initialValues);
    setTouched({});
    setSubmitAttempted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);

    setTimeout(() => {
      console.log("Form submitted:", formData);
      setSubmitted(formData);
      setIsSubmitting(false);
      resetForm();
    }, 1500);
  };

  const showError = (name) =>
    touched[name] || submitAttempted ? errors[name] : "";

  const inputClass = (name) => {
    let state = "normal";
    if (touched[name] || submitAttempted) {
      state = errors[name] ? "error" : "success";
    }
    return `${inputBase} ${inputStates[state]}`;
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md rounded-xl bg-white p-8 shadow-lg ring-1 ring-zinc-900/5">
        <h2 className="mb-8 text-center text-2xl font-semibold text-zinc-900">
          Developer Application Form
        </h2>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <Field
            label="Full Name"
            htmlFor="fullName"
            error={showError("fullName")}
          >
            <input
              id="fullName"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={() => markTouched("fullName")}
              className={inputClass("fullName")}
            />
          </Field>

          <Field label="Email" htmlFor="email" error={showError("email")}>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={() => markTouched("email")}
              className={inputClass("email")}
            />
          </Field>

          <Field label="Role" htmlFor="role" error={showError("role")}>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              onBlur={() => markTouched("role")}
              className={inputClass("role")}
            >
              <option value="">Select a role</option>
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </Field>

          <Field
            label="Years of Experience"
            htmlFor="experience"
            error={showError("experience")}
          >
            <input
              id="experience"
              type="number"
              name="experience"
              min="0"
              max="50"
              value={formData.experience}
              onChange={handleChange}
              onBlur={() => markTouched("experience")}
              className={inputClass("experience")}
            />
          </Field>

          <div>
            <p className="mb-2 block text-sm font-medium text-zinc-700">
              Skills
            </p>
            <div className="grid grid-cols-2 gap-4">
              {SKILLS.map((skill) => (
                <label key={skill} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.skills.includes(skill)}
                    onChange={() => handleSkillChange(skill)}
                    className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-zinc-600">{skill}</span>
                </label>
              ))}
            </div>
            {showError("skills") && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                {showError("skills")}
              </p>
            )}
          </div>

          <div>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-zinc-700">
                I agree to the terms and conditions
              </span>
            </label>
            {showError("agreeToTerms") && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                {showError("agreeToTerms")}
              </p>
            )}
          </div>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="notifications"
              checked={formData.notifications}
              onChange={handleChange}
              className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-zinc-700">
              Receive notifications about new opportunities
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting && (
              <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            )}
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>

      {submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-green-100 text-3xl">
              ✅
            </div>
            <h3 className="text-xl font-bold text-zinc-800">
              Application Sent!
            </h3>
            <p className="mt-2 text-zinc-500">
              Thanks, {submitted.fullName.trim()}. We'll contact you at{" "}
              {submitted.email.trim()}.
            </p>
            <button
              onClick={() => setSubmitted(null)}
              className="mt-6 rounded-lg bg-rose-600 px-6 py-2 text-sm font-semibold text-white hover:bg-rose-500"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationForm;
