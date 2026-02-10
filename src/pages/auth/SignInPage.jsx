import { Link } from "react-router";
import AuthForm from "./AuthForm";
import FormContainer from "./FormContainer";

const SignInPage = () => {
  return (
    <FormContainer>
      <div className="flex flex-col">
        <AuthForm
          fields={[
            { label: "email", type: "email" },
            { label: "password", type: "password" },
          ]}
          submitButtonLabel="Sign In"
        />
        <Link to="/sign-up" className="text-emerald-600  mt-4 text-center">
          Don't have an account? Sign Up
        </Link>
      </div>
    </FormContainer>
  );
};

export default SignInPage;
