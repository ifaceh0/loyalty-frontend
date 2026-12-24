import { useEffect } from "react";
import { API_BASE_URL } from "../apiConfig";
import { fetchWithAuth } from "./fetchWithAuth";

export default function SessionSync() {
  useEffect(() => {
    // Detect logout or session expiry in another browser tab.
    const handleStorageChange = (event) => {
      if (
        event.key === "isLoggedIn" &&
        event.oldValue === "true" &&
        event.newValue !== "true"
      ) {
        if (window.location.pathname !== "/signin") {
          window.location.replace("/signin");
        }
      }
    };

    // Recheck the backend session when the user returns to this tab.
    const verifySession = async () => {
      if (localStorage.getItem("isLoggedIn") !== "true") {
        return;
      }

      try {
        await fetchWithAuth(`${API_BASE_URL}/api/auth/current-user`);
      } catch (error) {
        // Network errors should not automatically log the user out.
        console.error("Session revalidation failed:", error);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        verifySession();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return null;
}