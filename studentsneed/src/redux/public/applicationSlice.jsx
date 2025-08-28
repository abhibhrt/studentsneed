import { createSlice } from "@reduxjs/toolkit";

const applicationSlice = createSlice({
  name: "applications",
  initialState: {
    myApplications: [],
    transactions: [],
    loading: false,
    error: null,
  },
  reducers: {
    setMyApplications: (state, action) => {
      state.myApplications = action.payload;
    },
    setTransactions: (state, action) => {
      state.transactions = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setMyApplications, setTransactions, setLoading, setError } =
  applicationSlice.actions;

export default applicationSlice.reducer;
