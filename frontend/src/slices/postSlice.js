import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = { posts: [], status: "idle" };

//  CREATE POST
export const createPost = createAsyncThunk(
  "posts/create",
  async (postDetails) => {
    const token = localStorage.getItem("token");
    const { data } = await axios.post(
      "http://localhost:5000/api/v1/post/create",
      postDetails,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return data.newPost;
  }
);

//  GET ALL POSTS
export const getAllPost = createAsyncThunk("post/get", async () => {
  const token = localStorage.getItem("token");
  const { data } = await axios.get("http://localhost:5000/api/v1/post/getAll", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return data.posts;
});

//  UPDATE POST
export const updatePost = createAsyncThunk(
  "post/update",
  async ({ id, updatedPost }) => {
    const token = localStorage.getItem("token");
    const { data } = await axios.put(
      `http://localhost:5000/api/v1/post/update/${id}`,
      updatedPost,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return data.updatedPost; // ensure backend returns updatedPost
  }
);

// DELETE POST
export const deletePost = createAsyncThunk("post/delete", async ({ id }) => {
  const token = localStorage.getItem("token");
  await axios.delete(`http://localhost:5000/api/v1/post/delete/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return id; // return deleted id
});

//  SLICE
export const postSlice = createSlice({
  name: "post",
  initialState,
  extraReducers: (builder) => {
    builder

      // CREATE POST
      .addCase(createPost.pending, (state) => {
        state.status = "pending";
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.status = "idle";
        state.posts.push(action.payload);
      })
      .addCase(createPost.rejected, (state) => {
        state.status = "failed";
      })

      // GET ALL POSTS
      .addCase(getAllPost.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getAllPost.fulfilled, (state, action) => {
        state.status = "idle";
        state.posts = action.payload;
      })
      .addCase(getAllPost.rejected, (state) => {
        state.status = "failed";
      })

      // UPDATE POST
      .addCase(updatePost.pending, (state) => {
        state.status = "pending";
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        state.status = "idle";
        const updated = action.payload;
        state.posts = state.posts.map((p) =>
          p._id === updated._id ? updated : p
        );
      })
      .addCase(updatePost.rejected, (state) => {
        state.status = "failed";
      })

      // DELETE POST
      .addCase(deletePost.pending, (state) => {
        state.status = "pending";
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.status = "idle";
        const id = action.payload;
        state.posts = state.posts.filter((p) => p._id !== id);
      })
      .addCase(deletePost.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default postSlice.reducer;
