import CommonForm from "@/components/common/form";
// import { useToast } from "@/components/ui/use-toast";
import { loginFormControls } from "@/config";
import { loginUser } from "@/store/auth-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const initialState = {
  email: "",
  password: "",
};

function AuthLogin() {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();
   const navigate = useNavigate();
//   const { toast } = useToast();

  function onSubmit(event) {
    event.preventDefault();

    // dispatch(loginUser(formData)).then((data) => {
    //   if (data?.payload?.success) {
    //     toast({
    //       title: data?.payload?.message,
    //     });
    //   } else {
    //     toast({
    //       title: data?.payload?.message,
    //       variant: "destructive",
    //     });
    //   }
    // });
  //   dispatch(loginUser(formData)).then((data) => {
  //     console.log(data)
  //   if (data?.payload?.success) {
  //     toast.success(data?.payload?.message );
  //     navigate("/shop/home");
  //   } else {
  //     toast.error(data?.payload?.message);
  //   }
  // });

  dispatch(loginUser(formData)).then((data) => {
  if (data?.payload?.success) {

    const userRole = data?.payload?.user?.role;

    toast.success(data?.payload?.message);

    if (userRole === "admin") {
      navigate("/admin");
    } else {
      navigate("/shop/home");
    }

  } else {
    toast.error(data?.payload?.message);
  }
});
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Sign in to your account
        </h1>
        <p className="mt-2">
          Don't have an account
          <Link
            className="font-medium ml-2 text-primary hover:underline"
            to="/auth/register"
          >
            Register
          </Link>
        </p>
      </div>
      <CommonForm
        formControls={loginFormControls}
        buttonText={"Sign In"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
      />
    </div>
  );
}

export default AuthLogin;




 