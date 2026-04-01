import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../services/api";

// UPLOAD FILE
export const uploadFile = createAsyncThunk(
  "files/upload",
  async (file, thunkAPI) => {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await API.post("/files/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response.data;
    } catch (error) {
      let message = "Something went wrong during upload";

      // ✅ backend custom error message
      if (error.response?.data?.message) {
        message = error.response.data.message;
      }
      // ✅ axios network error fallback
      else if (error.message === "Network Error") {
        message = "File exceeds maximum size limit";
      }

      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const getDownloadLink = createAsyncThunk(
  "files/downloadLink",
  async (id, thunkAPI) => {
    try {
      const response = await API.get(`/files/${id}/download-link`);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue("Unable to get file link");
    }
  },
);

// GET FILES
export const fetchFiles = createAsyncThunk(
  "files/fetch",
  async (_, thunkAPI) => {
    try {
      const response = await API.get("/files");
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue("Fetch failed");
    }
  },
);

// DELETE FILE
export const deleteFile = createAsyncThunk(
  "files/delete",
  async (id, thunkAPI) => {
    try {
      await API.delete(`/files/${id}`);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue("Delete failed");
    }
  },
);

const fileSlice = createSlice({
  name: "files",
  initialState: {
    files: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFiles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFiles.fulfilled, (state, action) => {
        state.loading = false;
        state.files = action.payload;
      })
      .addCase(fetchFiles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(uploadFile.pending, (state) => {
        state.loading = true;
      })
      .addCase(uploadFile.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(uploadFile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteFile.fulfilled, (state, action) => {
        state.files = state.files.filter((file) => file.id !== action.payload);
      });
  },
});

export default fileSlice.reducer;
