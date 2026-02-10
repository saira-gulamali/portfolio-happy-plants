// https://static-task-assets.react-formula.com/capstone_sign_in_scene.png
// https://static-task-assets.react-formula.com/capstone_logo_dark.png
type FormContainerProps = {
  children: React.ReactNode;
};

const FormContainer = (props: FormContainerProps) => {
  const { children } = props;

  return (
    <div className="flex h-screen max-h-screen font-secondary">
      <div className="relative hidden md:flex">
        <div className="bg-black/10 w-full h-full absolute top-0 left-0  "></div>
        <div className="bg-green-500/10 w-full h-full absolute top-0 left-0  "></div>
        <img
          src="https://static-task-assets.react-formula.com/capstone_sign_in_scene.png"
          alt="logo"
          className=" w-full h-full object-cover"
        />
      </div>
      <div className="bg-emerald-50  flex flex-col items-center flex-1 ">
        <img
          src="https://static-task-assets.react-formula.com/capstone_logo_dark.png"
          alt="logo"
          className="w-18 my-4"
        />
        <div className="text-3xl font-primary font-bold mb-6 text-emerald-700">
          Happy Plants
        </div>
        {children}
      </div>
    </div>
  );
};

export default FormContainer;
