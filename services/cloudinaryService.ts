// Environment variables for Cloudinary API configuration
const CLOUDINARY_URL = process.env.EXPO_PUBLIC_CLOUDINARY_URL;
const UPLOAD_PRESET = process.env.EXPO_PUBLIC_UPLOAD_PRESET;

// Uploads a local image file to Cloudinary and returns its secure URL
export const uploadToCloudinary = async (fileUri: string) => {
  // Validate required environment variables before proceeding
  if (!CLOUDINARY_URL || !UPLOAD_PRESET) {
    throw new Error(
      "Las variables de entorno de Cloudinary no están configuradas.",
    );
  }

  // Prepare payload with image uri and upload preset for unsigned upload
  const formData = new FormData();
  formData.append("file", {
    uri: fileUri,
    type: "image/jpeg",
    name: "profile_picture.jpg",
  } as any);
  formData.append("upload_preset", UPLOAD_PRESET);

  // Send POST request to Cloudinary API
  const response = await fetch(CLOUDINARY_URL, {
    method: "POST",
    body: formData,
    headers: { Accept: "application/json" },
  });

  const data = await response.json();

  // Ensure response contains a valid secure URL
  if (!data.secure_url) {
    throw new Error("No se pudo obtener la URL de Cloudinary");
  }

  return data.secure_url;
};
