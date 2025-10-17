import { ErrorMessage, Field, Form, Formik } from "formik";
import { toast } from "react-toast";
import * as Yup from "yup";
import axios from "axios";
import { jwtDecode } from 'jwt-decode'

const Signin = () => {
  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const handleSignin = async () => {
    try {
      const url = "http://localhost:1973/user/signin";
      const res = await axios.post(url);
      res.message ? toast.success(res.message) : toast.error(res.message.error);

      const token = res.token;
      const decoded = jwtDecode(token);
      localStorage.setItem(decoded);
    } catch (error) {
      return error;
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black">
      <div className="bg-stone-500 flex flex-col space-y-9 justify-around items-center rounded-3xl w-100 p-9">
        <h1 className="capitalize text-3xl font-serif font-extrabold">
          signin
        </h1>
        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSignin}
        >
          {({ errors, touched }) => (
            <Form className="space-y-5">
              {["email", "password"].map((field) => (
                <div key={field}>
                  <Field
                    name={field}
                    type={field}
                    placeholder={field}
                    className={`w-full border-2 border-green-400 rounded-3xl text-center text-sans-serif font-medium py-1 ${
                      touched[field] && errors[field]
                        ? "border-red-500 focus:ring-red-500"
                        : "focus:ring-indigo-500"
                    }`}
                  />
                  <ErrorMessage
                    name={field}
                    component="div"
                    className="text-center text-sm text-red-600 font-extralight italic"
                  />
                </div>
              ))}
              <button
                type="submit"
                className=" text-white bg-stone-950 font-serif w-full rounded-full hover:bg-gray-950 py-1"
              >
                submit
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Signin;
