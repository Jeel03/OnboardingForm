import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setStep, saveAccount } from "../../redux/onboardingSlice";
import "./forms.css";

const AccountInfo = () => {
  const dispatch = useDispatch();
  const account = useSelector((state) => state.onboarding.data.account);
  const [errors, setErrors] = useState({});

const handleChange = (e) => {
  dispatch(saveAccount({ ...account, [e.target.name]: e.target.value }));
};


  const validate = () => {
    const newErrors = {};
    if (!account.username) newErrors.username = "Username required";
    if (account.password.length < 6)
      newErrors.password = "Password must be 6+ chars";
    if (account.password !== account.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (!validate()) return;
    dispatch(saveAccount({ username: account.username, password: account.password }));
    dispatch(setStep(5));
  };

  const handleBack = () => dispatch(setStep(3));

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <form onSubmit={handleNext}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={account.username}
              onChange={handleChange}
            />
            {errors.username && <p className="error">{errors.username}</p>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={account.password}
              onChange={handleChange}
            />
            {errors.password && <p className="error">{errors.password}</p>}
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={account.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && (
              <p className="error">{errors.confirmPassword}</p>
            )}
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

export default AccountInfo;

