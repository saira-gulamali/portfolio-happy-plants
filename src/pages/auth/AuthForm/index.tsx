import { useState } from "react";
import Field from "./Field";

type AuthFormProps = {
  fields: { label: string; type: string }[];
  submitButtonLabel: string;
};

const AuthForm = (props: AuthFormProps) => {
  const { fields, submitButtonLabel } = props;

  const [values, setValues] = useState(() => {
    const initialValues: Record<string, string> = {};
    for (let field of fields) {
      initialValues[field.label] = "";
    }
    return initialValues;
  });

  console.log(values);
  return (
    <form className="font-secondary text-slate-600  flex flex-col gap-6 w-80 bg-slate-50 p-8 rounded-lg">
      {fields.map((field) => {
        return (
          <Field
            key={field.label}
            field={field}
            value={values[field.label]}
            onChange={(value: string) => {
              setValues({ ...values, [field.label]: value });
            }}
          />
        );
      })}
      <button className="bg-emerald-600 text-slate-200 py-2 mt-4 rounded-lg">
        {submitButtonLabel}
      </button>
    </form>
  );
};

export default AuthForm;
