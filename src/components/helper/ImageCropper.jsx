import React, { useState } from "react";
import Cropper from "react-easy-crop";

const ImageCropper = ({ selectedPicture, onCropDone, onCropCancel }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedArea, setCroppedArea] = useState(null);
  const [aspectRatio, setAspectRatio] = useState(4 / 4);

  const onCropComplete = (croppedArea, croppedAreaPixels) => {
    setCroppedArea(croppedAreaPixels);
  };

  return (
    <div className="flex flex-col items-center justify-end rounded-lg overflow-hidden shadow-md w-full h-full">
      <div className="w-full h-[60vh] md:h-[70vh] lg:h-[80vh]">
        <Cropper
          image={selectedPicture}
          aspect={aspectRatio}
          crop={crop}
          zoom={zoom}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropComplete}
          style={{
            containerStyle: {
              width: "100%",
              height: "100%",
            },
          }}
        />
      </div>

      {/* buttons */}
      <div className="flex justify-center items-center gap-2 z-50 absolute bottom-[5%] left-1/2 transform -translate-x-1/2">
        <button
          className=" px-2 py-1 rounded-md border-2 border-[#1895B0] cursor-pointer text-sm md:text-base lg:text-lg"
          onClick={onCropCancel}
        >
          Cancel
        </button>
        <button
          className="bg-[#1895B0] px-2 py-1 rounded-md border-2 border-[#1895B0] cursor-pointer text-sm md:text-base lg:text-lg"
          onClick={() => onCropDone(croppedArea)}
        >
          Crop & Apply
        </button>
      </div>
    </div>
  );
};

export default ImageCropper;
