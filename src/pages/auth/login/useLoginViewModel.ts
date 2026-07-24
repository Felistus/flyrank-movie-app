import { useState, type ChangeEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loginUser } from "./LoginModel";

type LoginLocationState = {
  from?: string;
};

export const useLoginViewModel = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: ChangeEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Email and password are required.");
      return;
    }

    setLoading(true);

    const { user, error: loginError } = await loginUser(email, password);

    setLoading(false);

    if (loginError) {
      setError(loginError);
      return;
    }

    if (user) {
      const redirectTo =
        (location.state as LoginLocationState | null)?.from ?? "/";
      navigate(redirectTo, { replace: true });
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    loading,
    error,
    handleSubmit,
  };
};
