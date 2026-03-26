import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../config/api";
import toast from "react-hot-toast";


export const getAllUsers = createAsyncThunk(
  "users/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/users");
      return res.data.data.users;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);


export const updateProfile = createAsyncThunk(
  "users/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/users/${id}`, data);
      return res.data.data.user;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);


export const deleteUser = createAsyncThunk(
  "users/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/users/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder

  
      .addCase(getAllUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })

  
      .addCase(updateProfile.fulfilled, (state) => {
        toast.success("Profile updated");
      })

      
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(u => u._id !== action.payload);
        toast.success("User deleted");
      });
  },
});

export default userSlice.reducer;