import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../../../config/firebase";

const getLoginErrorMessage = (error: unknown): string => {
  if (error instanceof Error && "code" in error) {
    const code = (error as { code: string }).code;

    switch (code) {
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        return "Invalid email or password.";
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      case "auth/too-many-requests":
        return "Too many attempts. Please try again later.";
      case "auth/user-disabled":
        return "This account has been disabled.";
      default:
        break;
    }
  }

  return "Sign in failed. Please try again.";
};

export const loginUser = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password,
    );
    return { user: userCredential.user, error: null };
  } catch (error) {
    return { user: null, error: getLoginErrorMessage(error) };
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
    return { error: null };
  } catch (error) {
    console.error(error);
    return { error: "Sign out failed. Please try again." };
  }
};
