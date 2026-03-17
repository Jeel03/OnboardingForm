import {createSlice} from '@reduxjs/toolkit';

const onboardingSlice = createSlice({
    name: "onboarding",
    initialState: {
        step: 1,
       data: {
    personal: { fname: "", lname: "" },
    contact: { email: "", phone: "" },
    address: { address: "", city: "", state: "", zip: "" },
    account: { username: "" },
  },
    },
    reducers: {
        setStep: (state, action) => {
            state.step = action.payload;
        },
        savePersonal: (state, action) =>{
            state.data.personal = action.payload;
        },
        saveContact: (state, action) =>{
            state.data.contact = action.payload;
        },
        saveAddress: (state, action) =>{
            state.data.address = action.payload;
        },
        saveAccount: (state, action) =>{
            state.data.account = action.payload;
        },
    },
});

export const {setStep, savePersonal, saveContact, saveAddress, saveAccount} = onboardingSlice.actions;

export default onboardingSlice.reducer;