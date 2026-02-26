import imageCompression from "browser-image-compression";

const options = {
  maxSizeMB: 1,
  maxWidthOrHeight: 1920,
  useWebWorker: true,
};

export const imageCompressor = async (selectedPicture) => {
  const compressedBlob = await imageCompression(selectedPicture, options);

  // Explicitly set the desired file name
  const compressedFile = new File([compressedBlob], selectedPicture.name);
  return compressedFile;
};
