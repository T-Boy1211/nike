import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from 'axios';
import { jwtDecode } from 'jwt-decode'
import { toast } from "react-toast";

const validationSchema = Yup.object({
  firstName: Yup.string().required("First Name is required"),
  lastName: Yup.string().required("Last Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const handleSignup = async () => {
  try {
    const url = "http://localhost:1973/user/signup";
    const res = await axios.post(url);
    res.message ? toast.success(res.message) : toast.error(res.error);

    const token = res.token;
    const decoded = jwtDecode(token);
    localStorage.setItem(decoded)
  } catch (error) {
    return error;
  }
};

const Signup = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black">
      <div className="bg-stone-500 flex flex-col space-y-9 justify-around items-center rounded-3xl w-150 p-9">
        <h1 className="capitalize text-3xl font-serif font-extrabold">
          signup
        </h1>
        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            email: "",
            password: "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSignup}
        >
          {({ touched, errors }) => (
            <Form className="space-y-5">
              {["firstName", "lastName", "email", "password"].map((field) => (
                <div key={field}>
                  <Field
                    name={field}
                    type={field}
                    placeholder={field}
                    className={`w-full border-2 border-green-400 rounded-3xl text-center font-serif py-1 font-medium  ${
                      touched[field] && errors[field]
                        ? "border-red-500 focus:ring-red-500"
                        : "focus:ring-indigo-500"
                    }`}
                  />
                  <ErrorMessage
                    name={field}
                    component="div"
                    className="text-red-500 text-sm italic text-center"
                  />
                </div>
              ))}
              <button type="submit" className="text-white w-full font-serif bg-stone-950 py-1 rounded-full hover:bg-gray-950">submit</button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Signup;
