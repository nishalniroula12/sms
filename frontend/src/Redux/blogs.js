// import { createSlice } from "@reduxjs/toolkit";

// export const blogs = createSlice({
//   name: "auth",
//   initialState: {
//     user: JSON.parse(localStorage.getItem("user")) || null,
//     token: localStorage.getItem("token") || null,
//   },
//   reducers: {
//     adddetails: (state, action) => {
//       state.user = action.payload.user;
//       state.token = action.payload.token;

//       // ✅ correct method
//       localStorage.setItem("token", action.payload.token);
//       localStorage.setItem("user", JSON.stringify(action.payload.user));
//     },

//     logout: (state) => {
//       state.user = null;
//       state.token = null;

//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//     }
//   },
// });

// export const { adddetails, logout } = blogs.actions;
// export default blogs.reducer;