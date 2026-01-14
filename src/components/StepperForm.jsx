import { useState } from "react";

const steps = ["Personal", "Contact", "Review"];

export default function Stepper() {
  const [currentStep, setCurrentStep] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      {/* Step Indicator */}
      <div className="flex justify-between mb-8 relative">
        {steps.map((step, index) => (
          <div key={index} className="flex-1 text-center z-10">
            <div
              className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center font-bold transition-all duration-500
              ${
                index <= currentStep
                  ? "bg-blue-600 text-white"
                  : "bg-gray-300 text-gray-600"
              }`}
            >
              {index + 1}
            </div>
            <p className="mt-2 text-sm">{step}</p>
          </div>
        ))}

        {/* Progress Bar */}
        <div className="absolute top-5 left-0 w-full h-1 bg-gray-300 -z-10">
          <div
            className="h-1 bg-blue-600 transition-all duration-500"
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${currentStep * 100}%)` }}
        >
          {/* Step 1 */}
          <div className="w-full flex-shrink-0">
            <h2 className="text-xl font-semibold mb-4">Personal Details</h2>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="input"
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              className="input"
            />
          </div>

          {/* Step 2 */}
          <div className="w-full flex-shrink-0">
            <h2 className="text-xl font-semibold mb-4">Contact Details</h2>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="input"
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="input"
            />
          </div>

          {/* Step 3 */}
          <div className="w-full flex-shrink-0">
            <h2 className="text-xl font-semibold mb-4">Review</h2>
            <div className="space-y-2">
              <p>
                <b>Name:</b> {formData.name}
              </p>
              <p>
                <b>Age:</b> {formData.age}
              </p>
              <p>
                <b>Email:</b> {formData.email}
              </p>
              <p>
                <b>Phone:</b> {formData.phone}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <button
          onClick={prevStep}
          disabled={currentStep === 0}
          className="px-4 py-2 rounded bg-gray-300 disabled:opacity-50"
        >
          Back
        </button>

        {currentStep < steps.length - 1 ? (
          <button
            onClick={nextStep}
            className="px-4 py-2 rounded bg-blue-600 text-white"
          >
            Next
          </button>
        ) : (
          <button
            onClick={() => alert("Form Submitted")}
            className="px-4 py-2 rounded bg-green-600 text-white"
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
}
