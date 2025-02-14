"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { api } from "@/redux/appData";
import { scheduleAccessTokenRefresh } from "./session";

const TokenRefresh = () => {
  const dispatch = useDispatch();

  const lastRefreshTime = useSelector(
    (state) => state.refreshInterval.lastRefreshTime
  );

  console.log("lastRefreshTime", lastRefreshTime);


  useEffect(() => {
    scheduleAccessTokenRefresh(api, dispatch, lastRefreshTime);
  }, [lastRefreshTime]);

  return null;
};

export default TokenRefresh;
