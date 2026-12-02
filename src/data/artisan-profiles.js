import { prepareListingPhoto } from "./property-listings.js";

const STORAGE_KEY = "rentnaija:artisan-profiles";

function storeArtisanProfiles(profiles) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
  } catch (error) {
    if (
      error instanceof DOMException &&
      (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED")
    ) {
      throw new Error("This browser is out of storage. Try registering without a profile photo.");
    }

    throw error;
  }
}

export function getArtisanProfiles() {
  const serializedProfiles = window.localStorage.getItem(STORAGE_KEY);
  if (!serializedProfiles) {
    return [];
  }

  const profiles = JSON.parse(serializedProfiles);
  if (
    !Array.isArray(profiles) ||
    !profiles.every(
      (profile) =>
        profile &&
        typeof profile === "object" &&
        typeof profile.id === "string" &&
        typeof profile.name === "string" &&
        typeof profile.trade === "string"
    )
  ) {
    throw new Error("Saved artisan profiles are not in a readable format.");
  }

  return profiles;
}

export async function saveArtisanProfile(profile, photoFile) {
  const photo = photoFile ? await prepareListingPhoto(photoFile) : "";
  const profiles = getArtisanProfiles();
  const savedProfile = {
    ...profile,
    photo,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  storeArtisanProfiles([savedProfile, ...profiles]);
  window.dispatchEvent(new Event("artisan-profiles-updated"));
  return savedProfile;
}
