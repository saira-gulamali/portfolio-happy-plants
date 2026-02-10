import { Link } from "react-router";
import AuthForm from "./AuthForm";
import FormContainer from "./FormContainer";

const SignUpPage = () => {
  return (
    <FormContainer>
      <AuthForm
        fields={[
          { label: "email", type: "email" },
          { label: "password", type: "password" },
          { label: "confirm password", type: "password" },
        ]}
        submitButtonLabel="Create Account"
      />
      <Link to="/" className="text-emerald-600  mt-2 text-center">
        Already have an account? Sign In
      </Link>
    </FormContainer>
  );
};

export default SignUpPage;
