import AuthForm from "../Components/AuthForm";
import { login } from "../api";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const navigate = useNavigate();

  const handleLogin = async (data) => {
    const res = await login(data);
    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);
    navigate("/events");
  };

  return <AuthForm type="login" onSubmit={handleLogin} />;
}
