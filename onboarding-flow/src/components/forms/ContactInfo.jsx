import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setStep, saveContact } from "../../redux/onboardingSlice";
import "./forms.css";

const ContactInfo = () => {
  const dispatch = useDispatch();
  const contact = useSelector((state) => state.onboarding.data.contact);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    dispatch(saveContact({ ...contact, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!contact.email.includes("@")) newErrors.email = "Enter a valid email";
    if (contact.phone.length < 10)
      newErrors.phone = "Phone must be at least 10 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (!validate()) return;
    dispatch(setStep(3));
  };

  const handleBack = () => {
    dispatch(setStep(1));
  };

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <form onSubmit={handleNext}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={contact.email}
              onChange={handleChange}
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={contact.phone}
              onChange={handleChange}
            />
            {errors.phone && <p className="error">{errors.phone}</p>}
          </div>

          <div className="form-buttons">
            <button type="button" className="btn btn-secondary" onClick={handleBack}>
              Back
            </button>
            <button type="submit" className="btn btn-primary">
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactInfo;




