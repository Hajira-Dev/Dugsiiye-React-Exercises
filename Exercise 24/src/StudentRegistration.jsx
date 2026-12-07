import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

const STORAGE_KEY = "studentRegistrationForm";

const emptyValues = {
  studentName: "",
  email: "",
  gradeLevel: "",
  subjects: [],
};

const SUBJECTS = [
  { value: "math", label: "Mathematics" },
  { value: "science", label: "Science" },
  { value: "english", label: "English" },
];

// Bonus 3: load saved data (falls back to empty values)
const loadSavedValues = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...emptyValues, ...JSON.parse(saved) } : emptyValues;
  } catch {
    return emptyValues;
  }
};

// Bonus 4: custom error styling (red border + light red background)
const inputClass = (error) =>
  `w-full rounded border p-2 outline-none transition focus:ring-2 ${
    error
      ? "border-red-500 bg-red-50 focus:ring-red-300"
      : "border-gray-300 bg-white focus:ring-rose-300"
  }`;

const ErrorMessage = ({ error }) =>
  error ? (
    <p
      role="alert"
      className="mt-1 flex items-center gap-1 text-sm font-medium text-red-600"
    >
      <span aria-hidden="true">⚠️</span>
      {error.message}
    </p>
  ) : null;

const StudentRegistration = () => {
  const [success, setSuccess] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: loadSavedValues() });

  // Bonus 3: save to localStorage on every change
  useEffect(() => {
    const subscription = watch((values) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  // Bonus 2: an async handler keeps isSubmitting true until it finishes
  const onSubmit = async (data) => {
    // Simulated API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Form submitted:", data);
    setSuccess(data);
    reset(emptyValues);
    localStorage.removeItem(STORAGE_KEY);
  };

  // Bonus 1: reset button handler
  const handleReset = () => {
    reset(emptyValues);
    localStorage.removeItem(STORAGE_KEY);
    setSuccess(null);
  };

  return (
    <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-6 text-2xl font-bold">Student Registration</h2>

      {success && (
        <div className="mb-4 rounded border border-green-400 bg-green-50 p-3 text-sm text-green-800">
          ✅ Thanks, {success.studentName}! Your registration was received.
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Student Name */}
        <div>
          <label
            htmlFor="studentName"
            className="mb-1 block text-sm font-medium"
          >
            Student Name
          </label>
          <input
            id="studentName"
            {...register("studentName", {
              required: "Name is required",
              minLength: {
                value: 2,
                message: "Name must be at least 2 characters",
              },
            })}
            className={inputClass(errors.studentName)}
          />
          <ErrorMessage error={errors.studentName} />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format",
              },
            })}
            className={inputClass(errors.email)}
          />
          <ErrorMessage error={errors.email} />
        </div>

        {/* Grade Level */}
        <div>
          <label
            htmlFor="gradeLevel"
            className="mb-1 block text-sm font-medium"
          >
            Grade Level
          </label>
          <select
            id="gradeLevel"
            {...register("gradeLevel", { required: "Please select a grade" })}
            className={inputClass(errors.gradeLevel)}
          >
            <option value="">Select Grade</option>
            <option value="9">Grade 9</option>
            <option value="10">Grade 10</option>
            <option value="11">Grade 11</option>
            <option value="12">Grade 12</option>
          </select>
          <ErrorMessage error={errors.gradeLevel} />
        </div>

        {/* Subjects Interest */}
        <div>
          <p className="mb-2 block text-sm font-medium">Subjects Interest</p>
          <div
            className={`space-y-2 rounded border p-3 ${
              errors.subjects ? "border-red-500 bg-red-50" : "border-gray-200"
            }`}
          >
            {SUBJECTS.map((subject) => (
              <label key={subject.value} className="flex items-center">
                <input
                  type="checkbox"
                  value={subject.value}
                  {...register("subjects", {
                    validate: (value) =>
                      (value && value.length > 0) ||
                      "Select at least one subject",
                  })}
                  className="mr-2"
                />
                {subject.label}
              </label>
            ))}
          </div>
          <ErrorMessage error={errors.subjects} />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex flex-1 items-center justify-center gap-2 rounded bg-rose-500 py-2 text-white hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting && (
              <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            )}
            {isSubmitting ? "Registering..." : "Register"}
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={isSubmitting}
            className="rounded border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-100 disabled:opacity-60"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentRegistration;
