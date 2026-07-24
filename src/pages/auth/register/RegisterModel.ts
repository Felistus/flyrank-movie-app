import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../../../config/firebase";

const getRegisterErrorMessage = (error: unknown): string => {
  if (error instanceof Error && "code" in error) {
    const code = (error as { code: string }).code;

    switch (code) {
      case "auth/email-already-in-use":
        return "An account with this email already exists.";
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      case "auth/weak-password":
        return "Password must be at least 6 characters.";
      case "auth/operation-not-allowed":
        return "Email registration is not enabled.";
      default:
        break;
    }
  }

  return "Registration failed. Please try again.";
};

export const registerUser = async (email: string, password: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );
    await signOut(auth);
    return { user: userCredential.user, error: null };
  } catch (error) {
    return { user: null, error: getRegisterErrorMessage(error) };
  }
};
