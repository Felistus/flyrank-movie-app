import { useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "./RegisterModel";

export const useRegisterViewModel = () => {
  const navigate = useNavigate();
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

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    const { user, error: registerError } = await registerUser(email, password);

    setLoading(false);

    if (registerError) {
      setError(registerError);
      return;
    }

    if (user) {
      navigate("/login", { replace: true });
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
