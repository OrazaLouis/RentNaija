const STORAGE_KEY = "rentnaija:property-listings";
const MAX_PHOTO_SIZE = 1500000;

function storePropertyListings(listings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
  } catch (error) {
    if (
      error instanceof DOMException &&
      (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED")
    ) {
      throw new Error("This browser is out of storage. Remove older listings or use a smaller photo.");
    }

    throw error;
  }
}

export function getPropertyListings() {
  const serializedListings = window.localStorage.getItem(STORAGE_KEY);
  if (!serializedListings) {
    return [];
  }

  const listings = JSON.parse(serializedListings);
  if (
    !Array.isArray(listings) ||
    !listings.every((listing) => listing && typeof listing === "object")
  ) {
    throw new Error("Saved property listings are not in a readable format.");
  }

  return listings;
}

export function savePropertyListing(listing) {
  const savedListings = getPropertyListings();
  const savedListing = {
    ...listing,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  storePropertyListings([savedListing, ...savedListings]);
  return savedListing;
}

export function updatePropertyListing(id, listing) {
  const savedListings = getPropertyListings();
  const existingListing = savedListings.find((savedListing) => savedListing.id === id);
  if (!existingListing) {
    throw new Error("This listing could not be found. Return to your dashboard and try again.");
  }

  const updatedListing = {
    ...existingListing,
    ...listing,
    id,
    createdAt: existingListing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  storePropertyListings(
    savedListings.map((savedListing) =>
      savedListing.id === id ? updatedListing : savedListing
    )
  );
  return updatedListing;
}

export function deletePropertyListing(id) {
  const savedListings = getPropertyListings();
  if (!savedListings.some((listing) => listing.id === id)) {
    throw new Error("This listing could not be found. Refresh your dashboard and try again.");
  }

  const remainingListings = savedListings.filter((listing) => listing.id !== id);
  storePropertyListings(remainingListings);
  return remainingListings;
}

export async function prepareListingPhoto(file) {
  if (typeof createImageBitmap !== "function") {
    throw new Error("This browser cannot process the selected photo.");
  }

  const image = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1200 / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);

    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("The selected photo could not be processed.");
    }

    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const photo = await new Promise((resolve) => {
      canvas.toBlob(resolve, "image/jpeg", 0.76);
    });

    if (!photo) {
      throw new Error("The selected photo could not be processed.");
    }
    if (photo.size > MAX_PHOTO_SIZE) {
      throw new Error("Choose a smaller photo; the compressed image must be under 1.5 MB.");
    }

    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject(new Error("The selected photo could not be read."));
        }
      };
      reader.onerror = () => reject(new Error("The selected photo could not be read."));
      reader.readAsDataURL(photo);
    });
  } finally {
    image.close();
  }
}
