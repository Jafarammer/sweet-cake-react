import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { registerSchema } from "../validations/authSchema";
import { registerUser } from "../service/authService";
import useMessage from "./useMessage";

const useRegister = () => {
  const navigate = useNavigate();

  const notify = useMessage();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      try {
        const payload = {
          name: values.name,
          email: values.email,
          phoneNumber: values.phoneNumber,
          password: values.password,
          confirmPassword: values.confirmPassword,
        };
        await registerUser(payload);
        navigate("/login");
        notify("Register successfully", "success");
      } catch (error) {
        notify("Failed to register", "error");
      }
    },
  });

  return {
    formik,
  };
};

export default useRegister;
