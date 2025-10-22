import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { getImageUrlByInitials } from "./dicebear";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export const registerUser = async (
  email,
  password,
  displayName,
  onProgress
) => {
  try {
    onProgress?.("Creating user account...");
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    onProgress?.("Generating user photo...");
    const photoURL = getImageUrlByInitials(displayName);

    onProgress?.("Updating profile...");
    await updateProfile(user, { displayName, photoURL });

    return { success: true, user, message: "Registration complete!" };
  } catch (error) {
    let message;
    switch (error.code) {
      case "auth/email-already-in-use":
        message = "This email is already registered.";
        break;
      case "auth/invalid-email":
        message = "Invalid email format.";
        break;
      case "auth/weak-password":
        message = "Password is too weak.";
        break;
      case "auth/network-request-failed":
        message = "Network error. Please try again.";
        break;
      default:
        message = error.message || "An unknown error occurred.";
    }

    return { success: false, message, code: error.code };
  }
};

export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return { success: true, user: userCredential.user };
  } catch (error) {
    let message;
    switch (error.code) {
      case "auth/invalid-email":
        message = "Invalid email address.";
        break;
      case "auth/user-disabled":
        message = "This account has been disabled.";
        break;
      case "auth/user-not-found":
        message = "No user found with this email.";
        break;
      case "auth/wrong-password":
        message = "Incorrect password.";
        break;
      case "auth/network-request-failed":
        message = "Network error. Please try again.";
        break;
      default:
        message = error.message || "Login failed. Please try again.";
    }

    return { success: false, error: message, code: error.code };
  }
};

export const loginWithProvider = async (provider) => {
  try {
    const userCredential = await signInWithPopup(auth, provider);
    return { success: true, user: userCredential.user };
  } catch (error) {
    let message;
    switch (error.code) {
      case "auth/popup-closed-by-user":
        message = "The popup was closed before completing the login.";
        break;
      case "auth/cancelled-popup-request":
        message = "Login popup request was cancelled. Try again.";
        break;
      case "auth/popup-blocked":
        message = "Popup was blocked by your browser. Please allow popups.";
        break;
      case "auth/network-request-failed":
        message = "Network error. Please try again.";
        break;
      default:
        message = error.message || "Login with provider failed.";
    }

    return { success: false, error: message, code: error.code };
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
    return { success: true, message: "Logged out successfully." };
  } catch (error) {
    let message = error.message || "Logout failed. Please try again.";
    return { success: false, error: message, code: error.code };
  }
};
