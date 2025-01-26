"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { api } from "@/redux/appData";
import { scheduleAccessTokenRefresh } from "./session";

const TokenRefresh = () => {
  const dispatch = useDispatch();


  useEffect(() => {
    // Initialize token refresh on app load
    scheduleAccessTokenRefresh(api, dispatch);
  }, [dispatch]);

  return null; // No UI rendering is required
};

export default TokenRefresh;



