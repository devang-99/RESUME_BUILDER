import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // Existing (DO NOT REMOVE)
  userData: null,

  // NEW: Resume Data (Shared across templates)
  resumeData: {
    name: "",
    email: "",
    mobile: "",
    professional_summary: "",
    skills: "",
    work_experience: "",
    projects: "",
    github: "",
    linkedIn: "",
    portFolio: "",
    photoURL: ""
  }
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // ✅ EXISTING ACTION (unchanged)
    saveUserData: (state, action) => {
      state.userData = action.payload;
    },

    // ✅ NEW ACTION (for resume builder)
    saveResumeData: (state, action) => {
      state.resumeData = action.payload;
    },

    clearUserData: (state) => {
      state.userData = null;
      state.resumeData = initialState.resumeData;
    },
  },
});

export const { saveUserData, saveResumeData, clearUserData } = userSlice.actions;
export default userSlice.reducer;
