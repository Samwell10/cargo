// import { clearUserInfo } from "@/redux/slices/userSlice";
// import {
//   clearRefreshIntervalId,
//   setRefreshIntervalId,
// } from "../redux/slices/refreshIntervalSlice";
// import { store } from "@/redux/store";

// export function setCookie(name, value, maxAge) {
//   document.cookie = `${name}=${value}; max-age=${maxAge}; path=/; Secure; SameSite=Strict;`;
// }

// export function getCookie(name) {
//   const cookies = document.cookie.split("; ");

//   const cookie = cookies.find((c) => c.startsWith(name + "="));

//   return cookie ? cookie.split("=")[1] : null;
// }

// export function auth() {
//   const refreshToken = getCookie("refreshToken");
//   return !!refreshToken && refreshToken !== "undefined";
// }

// // export async function refreshAccessToken(api, dispatch) {
// //   const refreshToken = getCookie("refresh_token");
// //   if (!refreshToken || refreshToken === "undefined") return false; // No refresh token, return false

// //   try {
// //     const credentials = {
// //       refresh: refreshToken,
// //     };

// //     const result = await dispatch(
// //       api.endpoints.tokenRefresh.initiate(credentials)
// //     );
// //     // const result = await api.endpoints.tokenRefresh.initiate(credentials);

// //     console.warn("g", result);

// //     if (result?.data?.data) {
// //       setCookie("access_token", data?.data?.access, 15 * 60);
// //       setCookie("refresh_token", data?.data?.refresh, 7 * 24 * 60 * 60);
// //       return true; // Successfully refreshed
// //     }
// //   } catch (error) {
// //     console.error("Failed to refresh access token:", error);
// //   }

// //   return false; // Failed to refresh
// // }

// export async function refreshAccessToken(api, dispatch) {
//   const refreshToken = getCookie("refresh_token");
//   if (!refreshToken || refreshToken === "undefined") {
//     console.error("No refresh token found or it's invalid.");
//     return false;
//   }

//   try {
//     console.log("Attempting to refresh token with:", { refreshToken });
//     const credentials = { refresh: refreshToken };

//     const result = await dispatch(
//       api.endpoints.tokenRefresh.initiate(credentials)
//     );

//     console.log("Token refresh result:", result);

//     if (result?.data) {
//       console.log("Access token refreshed successfully:", result.data);
//       setCookie("access_token", result.data.access, 15 * 60);
//       //   setCookie("refresh_token", result.data.refresh, 7 * 24 * 60 * 60);
//       return true; // Successfully refreshed
//     } else {
//       console.error("Token refresh failed. No data in response.");
//     }
//   } catch (error) {
//     console.error("Failed to refresh access token:", error);
//   }

//   return false; // Failed to refresh
// }

// export function scheduleAccessTokenRefresh(api, dispatch) {
//   const access_token = getCookie("access_token");
//   if (!access_token || access_token === "undefined") return;

//   //   const refreshInterval = 13 * 60 * 1000; // 13 minutes in milliseconds
//   const refreshInterval = 10 * 1000;

//   const refresh = async () => {
//     const refreshed = await refreshAccessToken(api, dispatch);
//     if (refreshed) {
//       // Schedule the next refresh
//       setTimeout(refresh, refreshInterval);
//     } else {
//       console.warn(
//         "Unable to refresh access token. User may need to log in again."
//       );
//       // Clear the refresh interval

//       // Check if refresh_token exists before attempting logout
//       const refreshToken = getCookie("refresh_token");
//       if (refreshToken && refreshToken !== "undefined") {
//         // Dispatch logout action
//         try {
//           await api.endpoints.logout.initiate({ refreshToken });
//         } catch (error) {
//           console.error("Logout failed:", error);
//         }
//       } else {
//         // If no refresh_token, perform logout actions
//         document.cookie =
//           "access_token=; max-age=0; path=/; Secure; SameSite=Strict";
//         document.cookie =
//           "refresh_token=; max-age=0; path=/; Secure; SameSite=Strict";
//         dispatch(clearUserInfo());
//         dispatch(clearRefreshIntervalId());

//         window.location.href = "/login";
//       }
//     }
//   };

//   const currentIntervalId = store.getState().refreshInterval.refreshIntervalId;
//   if (currentIntervalId) {
//     clearInterval(currentIntervalId);
//   }

//   const intervalId = setInterval(refresh, refreshInterval);
//   dispatch(setRefreshIntervalId(intervalId));
// }

import {
  clearLastRefreshTime,
  setLastRefreshTime,
} from "../redux/slices/refreshIntervalSlice";
import { clearUserInfo } from "../redux/slices/userSlice";
// import { store } from "../redux/store";

export function setCookie(name, value, maxAge) {
  document.cookie = `${name}=${value}; max-age=${maxAge}; path=/; Secure; SameSite=Strict;`;
}

export function getCookie(name) {
  const cookies = document.cookie.split("; ");
  const cookie = cookies.find((c) => c.startsWith(name + "="));
  return cookie ? cookie.split("=")[1] : null;
}

export function auth() {
  const accessToken = getCookie("access_token");
  return !!accessToken && accessToken !== "undefined";
}

// export async function refreshAccessToken(api, dispatch) {
//   const refreshToken = getCookie("refresh_token");
//   if (!refreshToken || refreshToken === "undefined") {
//     console.error("No refresh token found or it's invalid.");
//     return false;
//   }

//   try {
//     console.log("Attempting to refresh token with:", { refreshToken });
//     const credentials = { refresh: refreshToken };

//     const result = await dispatch(
//       api.endpoints.tokenRefresh.initiate(credentials)
//     );

//     console.log("Token refresh result:", result);

//     if (result?.data) {
//       console.log("Access token refreshed successfully:", result.data);
//       setCookie("access_token", result.data.access, 15 * 60); // 15 minutes
//       return true;
//     } else {
//       console.error("Token refresh failed. No data in response.");
//     }
//   } catch (error) {
//     console.error("Failed to refresh access token:", error);
//   }

//   return false; // Failed to refresh
// }

// export function scheduleAccessTokenRefresh(api, dispatch) {
//   const accessToken = getCookie("access_token");
//   if (!accessToken || accessToken === "undefined") return;

//   const refreshInterval = 10 * 60 * 1000; // 13 minutes in milliseconds
//   // const refreshInterval =  1000; // 13 minutes in milliseconds

//   const refresh = async () => {
//     const refreshed = await refreshAccessToken(api, dispatch);
//     if (refreshed) {
//       console.log("Scheduled next token refresh.");
//       setTimeout(refresh, refreshInterval);
//     } else {
//       console.warn(
//         "Unable to refresh access token. User may need to log in again."
//       );

//       const refreshToken = getCookie("refresh_token");
//       if (refreshToken && refreshToken !== "undefined") {
//         try {
//           await api.endpoints.logout.initiate({ refreshToken });
//         } catch (error) {
//           console.error("Logout failed:", error);
//         }
//       }

//       document.cookie =
//         "access_token=; max-age=0; path=/; Secure; SameSite=Strict";
//       document.cookie =
//         "refresh_token=; max-age=0; path=/; Secure; SameSite=Strict";
//       document.cookie = "user=; max-age=0; path=/; Secure; SameSite=Strict";
//       dispatch(clearUserInfo());
//       dispatch(clearRefreshIntervalId());

//       window.location.href = "/login";
//     }
//   };

//   //   const currentIntervalId = store.getState().refreshInterval.refreshIntervalId;
//   //   if (currentIntervalId) {
//   //     clearInterval(currentIntervalId);
//   //   }

//   const intervalId = setInterval(async () => {
//     await refresh();
//   }, refreshInterval);
//   dispatch(setRefreshIntervalId(intervalId));
// }

export async function refreshAccessToken(api, dispatch) {
  const refreshToken = getCookie("refresh_token");
  if (!refreshToken || refreshToken === "undefined") {
    console.error("No refresh token found or it's invalid.");
    return false;
  }

  try {
    console.log("Attempting to refresh token with:", { refreshToken });
    const credentials = { refresh: refreshToken };

    const result = await dispatch(
      api.endpoints.tokenRefresh.initiate(credentials)
    );

    console.log("Token refresh result:", result);

    if (result?.data) {
      console.log("Access token refreshed successfully:", result.data);
      setCookie("access_token", result.data.access, 15 * 60); // 15 minutes

      // ✅ Save last refresh time
      dispatch(setLastRefreshTime(Date.now()));
      return true;
    } else {
      console.error("Token refresh failed. No data in response.");
    }
  } catch (error) {
    console.error("Failed to refresh access token:", error);
  }

  return false; // Failed to refresh
}

export function scheduleAccessTokenRefresh(api, dispatch, lastRefreshTime) {
  const accessToken = getCookie("access_token");
  if (!accessToken || accessToken === "undefined") return;

  const refreshInterval = 10 * 60 * 1000; // 10 minutes

  let timeLeft = refreshInterval;
  if (lastRefreshTime) {
    const elapsed = Date.now() - lastRefreshTime;
    timeLeft = Math.max(refreshInterval - elapsed, 0);
  }

  console.log(`Next refresh in: ${timeLeft / 1000} seconds`);

  const refresh = async () => {
    const refreshed = await refreshAccessToken(api, dispatch);
    if (refreshed) {
      console.log("Scheduled next token refresh.");
      setTimeout(refresh, refreshInterval);
    } else {
      console.warn("Unable to refresh access token. Logging out...");
      const refreshToken = getCookie("refresh_token");
      if (refreshToken && refreshToken !== "undefined") {
        try {
          await api.endpoints.logout.initiate({ refreshToken });
        } catch (error) {
          console.error("Logout failed:", error);
        }
      }

      document.cookie =
        "access_token=; max-age=0; path=/; Secure; SameSite=Strict";
      document.cookie =
        "refresh_token=; max-age=0; path=/; Secure; SameSite=Strict";
      document.cookie = "user=; max-age=0; path=/; Secure; SameSite=Strict";
      dispatch(clearUserInfo());
      dispatch(clearLastRefreshTime());

      window.location.href = "/login";
    }
  };

  setTimeout(refresh, timeLeft);
}
