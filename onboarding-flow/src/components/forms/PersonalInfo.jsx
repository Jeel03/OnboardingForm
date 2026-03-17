import { useSelector, useDispatch } from "react-redux";
import { setStep, savePersonal } from "../../redux/onboardingSlice";
import "./forms.css";

const PersonalInfo = () => {
  const dispatch = useDispatch();
  const personal = useSelector((state) => state.onboarding.data.personal);

  const handleChange = (e) => {
    dispatch(savePersonal({ ...personal, [e.target.name]: e.target.value }));
  };

  const handleNext = () => {
    dispatch(setStep(2));
  };

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            name="fname"
            value={personal.fname}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            name="lname"
            value={personal.lname}
            onChange={handleChange}
          />
        </div>

        <div className="form-buttons">
          <button className="btn btn-primary" onClick={handleNext}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;

































