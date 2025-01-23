import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  refreshIntervalId: null,
};

const refreshIntervalSlice = createSlice({
  name: "refreshInterval",
  initialState,
  reducers: {
    setRefreshIntervalId: (state, action) => {
      state.refreshIntervalId = action.payload;
    },
    clearRefreshIntervalId: (state) => {
      state.refreshIntervalId = null;
    },
  },
});

export const { setRefreshIntervalId, clearRefreshIntervalId } =
  refreshIntervalSlice.actions;

export default refreshIntervalSlice.reducer;
