import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setStep, saveAddress } from "../../redux/onboardingSlice";
import "./forms.css";

const AddressInfo = () => {
  const dispatch = useDispatch();
  const address = useSelector((state) => state.onboarding.data.address);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    dispatch(saveAddress({ ...address, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!address.address) newErrors.address = "Address required";
    if (!address.city) newErrors.city = "City required";
    if (!address.state) newErrors.state = "State required";
    if (address.zip.length !== 6) newErrors.zip = "Zip must be 6 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (!validate()) return;
    dispatch(setStep(4));
  };

  const handleBack = () => dispatch(setStep(2));

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <form onSubmit={handleNext}>
          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={address.address}
              onChange={handleChange}
            />
            {errors.address && <p className="error">{errors.address}</p>}
          </div>
          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={address.city}
              onChange={handleChange}
            />
            {errors.city && <p className="error">{errors.city}</p>}
          </div>
          <div className="form-group">
            <label>State</label>
            <input
              type="text"
              name="state"
              value={address.state}
              onChange={handleChange}
            />
            {errors.state && <p className="error">{errors.state}</p>}
          </div>
          <div className="form-group">
            <label>Zip</label>
            <input
              type="text"
              name="zip"
              value={address.zip}
              onChange={handleChange}
            />
            {errors.zip && <p className="error">{errors.zip}</p>}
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

export default AddressInfo;

