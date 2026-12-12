import React, { useState } from "react";
import { useForm, type RegisterOptions } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import { Loader } from "lucide-react";

interface FormData {
  name: string;
  enrollmentId: string;
  phone: string;
  email: string;
  resume: FileList;
  areaOfInterest: string;
  backlogs: string;
  college: string;
  cgpa: string;
}

type TextField = keyof Omit<FormData, "resume" | "backlogs">;

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const RESUME_EXT = /\.(pdf|docx?)$/i;

const InternshipRegistrationPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ defaultValues: { backlogs: "No" } });

  const onSubmit = async ({ resume, ...fields }: FormData) => {
    const body = new FormData();
    Object.entries(fields).forEach(([k, v]) => body.append(k, v));
    body.append("resume", resume[0]);

    try {
      setIsSubmitting(true);
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/internships`,
        body
      );
      if (response.data.success) {
        toast.success("Registration submitted successfully!");
        reset();
      } else {
        toast.error("Failed to submit your registration. Please try again.");
      }
    } catch (error) {
      toast.error(
        (axios.isAxiosError(error) && error.response?.data?.error) ||
          "An unexpected error occurred. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const field = (
    id: TextField,
    label: string,
    type: string,
    rules: RegisterOptions<FormData, TextField> = {}
  ) => (
    <div>
      <label htmlFor={id} className="form-label">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        id={id}
        type={type}
        className="form-input"
        {...(type === "number" && { step: "0.01" })}
        {...register(id, { required: `${label} is required`, ...rules })}
      />
      {errors[id] && <p className="form-error">{errors[id]?.message}</p>}
    </div>
  );

  return (
    <>
      <ToastContainer position="top-right" />
      <section className="pt-32 pb-16 bg-dark-200">
        <div className="container max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Internship Registration
          </h1>
          <p className="text-xl text-gray-300">
            Fill in your details to register for our internship programs.
          </p>
        </div>
      </section>

      <section className="section bg-black">
        <div className="container max-w-3xl">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-dark-100 p-8 rounded-2xl border border-gray-800 space-y-6"
          >
            {field("name", "Name", "text", {
              minLength: { value: 2, message: "Name is too short" },
            })}
            {field("enrollmentId", "Student Enrollment ID", "text")}
            {field("phone", "Phone Number", "tel", {
              pattern: {
                value: /^[+]?[0-9\s().-]{10,15}$/,
                message: "Please enter a valid phone number",
              },
            })}
            {field("email", "Email ID", "email", {
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Please enter a valid email address",
              },
            })}

            <div>
              <label htmlFor="resume" className="form-label">
                Resume Upload (PDF or Word, max 5 MB){" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                id="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                className="form-input"
                {...register("resume", {
                  required: "Resume is required",
                  validate: (files) =>
                    !files[0] ||
                    (RESUME_EXT.test(files[0].name) &&
                      files[0].size <= MAX_RESUME_BYTES) ||
                    "Resume must be a PDF or Word file up to 5 MB",
                })}
              />
              {errors.resume && (
                <p className="form-error">{errors.resume.message}</p>
              )}
            </div>

            {field("areaOfInterest", "Area of Interest", "text")}

            <div>
              <label htmlFor="backlogs" className="form-label">
                Any Backlogs? <span className="text-red-500">*</span>
              </label>
              <select
                id="backlogs"
                className="form-input"
                {...register("backlogs", { required: true })}
              >
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
            </div>

            {field("college", "College/University Name", "text")}
            {field("cgpa", "CGPA", "number", {
              min: { value: 0, message: "CGPA must be between 0 and 10" },
              max: { value: 10, message: "CGPA must be between 0 and 10" },
            })}

            <button
              type="submit"
              className="btn btn-primary w-full rounded-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader className="h-5 w-5 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Register"
              )}
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default InternshipRegistrationPage;
