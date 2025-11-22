import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  userDetails: {},
  status: "idle",
};

// GET USER DETAILS
export const getUserDetails = createAsyncThunk("user/getUser", async () => {
  const token = localStorage.getItem("token");
  const { data } = await axios.get(
    "http://localhost:5000/api/v1/user/getUser",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return data.userDetails;
});

//  UPDATE USER DETAILS
export const updateUserDetails = createAsyncThunk(
  "user/update",
  async (updatedData) => {
    const token = localStorage.getItem("token");
    const { data } = await axios.put(
      "http://localhost:5000/api/v1/user/update",
      updatedData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return data.updatedUser;
  }
);

// logout
export const logoutUser = createAsyncThunk("user/logout", async () => {
  const token = localStorage.getItem("token");
  const { data } = await axios.post(
    "http://localhost:5000/api/v1/user/logout",
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  localStorage.removeItem("token");
  return data;
});

//  SLICE
export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // GET USER
      .addCase(getUserDetails.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getUserDetails.fulfilled, (state, action) => {
        state.status = "idle";
        state.userDetails = action.payload;
      })
      .addCase(getUserDetails.rejected, (state) => {
        state.status = "failed";
      })

      // UPDATE USER
      .addCase(updateUserDetails.pending, (state) => {
        state.status = "pending";
      })
      .addCase(updateUserDetails.fulfilled, (state, action) => {
        state.status = "idle";
        state.userDetails = action.payload;
      })
      .addCase(updateUserDetails.rejected, (state) => {
        state.status = "failed";
      })
      .addCase(logoutUser.pending, (state) => {
        state.status = "pending";
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.status = "idle";
      })
      .addCase(logoutUser.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default userSlice.reducer;
