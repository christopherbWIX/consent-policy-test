// Implement your real database logic here

import { BannerSettings } from "../types";

export const getAppData = async () => {

  let bannerSettings: BannerSettings = {
    enabled: true,
    bannerMessage: "Write your message here.",
  };
  return bannerSettings;
};

export const updateAppData = async (bannerSettings: BannerSettings) => {
  console.log("Data updated", JSON.stringify(bannerSettings, null, 2));
};

