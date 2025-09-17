import AuthForm from "../Components/AuthForm";
import { signup } from "../api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const handleSignup = async (data) => {
    await signup(data);
    navigate("/login");
  };

  return <AuthForm type="signup" onSubmit={handleSignup} />;
}
