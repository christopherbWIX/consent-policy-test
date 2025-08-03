/**
This file allows you to define backend functions that you can call from the front end of this app with type-safety.

Here's how you can call your web method from your frontend code:

import { getBannerSettings, setBannerSettings } from '<path-to-your-web-methods-directory>/banner-data.web';

// Example: Fetch banner settings from the backend
getBannerSettings()
  .then(settings => console.log('Banner Settings:', settings));

// Example: Update banner settings from the frontend
const newSettings = {
  enabled: false,
  backgroundColor: "#000000"
};

setBannerSettings(newSettings)
  .then(updated => console.log('Updated Settings:', updated));

// To learn more, check out our documentation: https://wix.to/6LV6Oka.
*/

import { webMethod, Permissions } from '@wix/web-methods';

import { getAppData, updateAppData } from "./database";
import { BannerSettings } from "../types";


export const getBannerSettings = webMethod(Permissions.Anyone, () => {
  const bannerSettings: BannerSettings = {
    enabled: true,
    bannerMessage: "Write your message here.",
  };
  return bannerSettings;
});

export const setBannerSettings = webMethod(
  Permissions.Anyone,
  (bannerSettings: BannerSettings) => {
    // For now, just return the input settings
    // Later you can add real persistence logic
    console.log('Saving banner settings:', bannerSettings);
    return bannerSettings;
  }
);