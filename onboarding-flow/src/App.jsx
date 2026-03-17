import React from "react";
import { useSelector } from "react-redux";
import StepIndicator from "./components/stepIndicator";
import PersonalInfo from "./components/forms/personalInfo";
import ContactInfo from "./components/forms/ContactInfo";
import AddressInfo from "./components/forms/AddressInfo";
import AccountInfo from "./components/forms/AccountInfo";
import Summary from "./components/forms/Summary"; 
import "./App.css";

const App = () => {
  const step = useSelector((state) => state.onboarding.step);

  const renderStep = () => {
    switch (step) {
      case 1:
        return <PersonalInfo />;
      case 2:
        return <ContactInfo />;
      case 3:
        return <AddressInfo />;
      case 4:
        return <AccountInfo />;
      case 5:
        return <Summary />; 
      default:
        return <PersonalInfo />;
    }
  };

  return (
    <div className="onboarding-container">
      <StepIndicator currentStep={step} />
      {renderStep()}
    </div>
  );
};

export default App;

