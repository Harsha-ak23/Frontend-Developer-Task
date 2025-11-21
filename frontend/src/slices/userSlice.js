import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  userDetails: {},
  status: "idle",
  error: null,
};

// --------------------- GET USER DETAILS ---------------------
export const getUserDetails = createAsyncThunk(
  "user/getUser",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/user/getUser"
      );
      return data.userDetails;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to load user"
      );
    }
  }
);

// --------------------- UPDATE USER DETAILS ---------------------
export const updateUserDetails = createAsyncThunk(
  "user/update",
  async (updatedData, { rejectWithValue }) => {
    try {
      const { data } = await axios.put(
        "http://localhost:5000/api/v1/user/update",
        updatedData
      );
      return data.updatedUser;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Update failed");
    }
  }
);

// --------------------- SLICE ---------------------
export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // GET USER
      .addCase(getUserDetails.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getUserDetails.fulfilled, (state, action) => {
        state.status = "idle";
        state.userDetails = action.payload;
      })
      .addCase(getUserDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // UPDATE USER
      .addCase(updateUserDetails.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateUserDetails.fulfilled, (state, action) => {
        state.status = "idle";
        state.userDetails = action.payload;
      })
      .addCase(updateUserDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default userSlice.reducer;
