// export const fetchWithAuth = async (url, options = {}) => {
//   const response = await fetch(url, {
//     ...options,
//     credentials: "include",
//   });

//   if (response.status === 401 || response.status === 403) {
//     localStorage.clear();
//     window.location.href = "/signin";
//     return;
//   }

//   return response;
// };







import { clearClientSession } from "./session";

// Prevent multiple simultaneous 401 responses from
// triggering multiple redirects.
let redirectingToSignin = false;

export const fetchWithAuth = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    credentials: "include",
  });

  if (response.status === 401) {
    clearClientSession();

    if (window.location.pathname !== "/signin") {
      if (!redirectingToSignin) {
        redirectingToSignin = true;
        window.location.replace("/signin");
      }
    } else {
      redirectingToSignin = false;
    }
  }

  // 403 is a permission error, not necessarily an expired session.
  return response;
};