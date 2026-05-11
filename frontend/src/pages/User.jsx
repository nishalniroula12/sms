import axios from "axios";
import { Formik } from "formik";
import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { adddetails } from "../Redux/blogs.js";

const User = () => {
  const nav = useNavigate();
  // const dispatch =useDispatch();
  return (
    <div className="min-h-screen  flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 px-4 w-500">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Welcome Back
        </h2>
        <p className="text-center text-gray-500 mb-8">Login to your account</p>

        <Formik
          initialValues={{
            email: "",
            password: "",
          }}
          onSubmit={async (values, { resetForm }) => {
            try {
              const res = await axios.post(
                "http://localhost:5000/api/login",
                values,
                { withCredentials: true }
              );
          
              console.log("LOGIN RESPONSE:", res.data);
          
              const user = res.data.user || res.data.user;
              const token = res.data.token;

          
              if (res.data.success) {
                // dispatch(adddetails({user:res.data.user, token:res.data.token})); // or user
                localStorage.setItem("token", res.data.token);
                console.log(user)
                console.log(token)
                nav("/dashboard");
              }
          
              resetForm();
            } catch (error) {
              console.log(error.response?.data || error.message);
              alert("Login failed");
            }
            }}>
          {({ handleChange, handleSubmit, values }) => (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Login
                </button>

                <button
                  type="button"
                  onClick={() => nav("/register")}
                  className="w-full border border-indigo-500 text-indigo-600 py-2 rounded-lg hover:bg-indigo-50 transition"
                >
                  Create Account
                </button>
              </div>
            </form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default User;
