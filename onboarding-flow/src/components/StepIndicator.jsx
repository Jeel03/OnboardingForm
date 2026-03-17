import { useDispatch, useSelector } from "react-redux";
import { setStep } from "../redux/onboardingSlice";
import "./StepIndicator.css";

export default function StepIndicator() {
  const dispatch = useDispatch();
  const step = useSelector((state) => state.onboarding.step);

  const steps = [
    { number: 1, label: "Personal" },
    { number: 2, label: "Contact" },
    { number: 3, label: "Address" },
    { number: 4, label: "Account" },
    { number: 5, label: "Summary" }
  ];

  return (
    <div className="step-indicator">
      {steps.map((s) => (
        <div
          key={s.number}
          className={`step ${step === s.number ? "active" : ""}`}
          onClick={() => dispatch(setStep(s.number))}
        >
          {s.label}
        </div>
      ))}
    </div>
  );
}
