import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setStep } from "../../redux/onboardingSlice";
import "./forms.css";

const Summary = () => {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.onboarding.data);


  const handleEdit = (stepNumber) => {
    dispatch(setStep(stepNumber));
  };

  
  const handleSave = () => {
    console.log("Final onboarding data:", data);
    alert("All data saved successfully! Check console for details.");
    
  };

  return (
    <div className="form-wrapper ">
      <div className="form-card ">
        <h2 className="form-title">Summary & Review</h2>

       
        <div className="summary-section">
          <h3>
            Personal Info{" "}
            <button
              className="btn btn-edit"
              onClick={() => handleEdit(1)}
            >
              Edit
            </button>
          </h3>
          <p>First Name: {data.personal.fname}</p>
          <p>Last Name: {data.personal.lname}</p>
        </div>

        
        <div className="summary-section">
          <h3>
            Contact Info{" "}
            <button
              className="btn btn-edit"
              onClick={() => handleEdit(2)}
            >
              Edit
            </button>
          </h3>
          <p>Email: {data.contact.email}</p>
          <p>Phone: {data.contact.phone}</p>
        </div>

        
        <div className="summary-section">
          <h3>
            Address Info{" "}
            <button
              className="btn btn-edit"
              onClick={() => handleEdit(3)}
            >
              Edit
            </button>
          </h3>
          <p>Address: {data.address.address}</p>
          <p>City: {data.address.city}</p>
          <p>State: {data.address.state}</p>
          <p>Zip: {data.address.zip}</p>
        </div>

    
        <div className="summary-section">
          <h3>
            Account Info{" "}
            <button
              className="btn btn-edit"
              onClick={() => handleEdit(4)}
            >
              Edit
            </button>
          </h3>
          <p>Username: {data.account.username}</p>
        </div>

    
        <div className="form-buttons typeB-buttons">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSave}
          >
            Save / Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Summary;
