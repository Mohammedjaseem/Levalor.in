import { ChevronLeft, ChevronRight } from "lucide-react";
import AdvancedModal from "../elements/AdvancedModal";

function ImageViewerModal({
  open,
  onClose,
  title,
  images = [], // Default to empty array
  currentImageIndex,
  setCurrentImageIndex,
}) {
  if (!images || images.length === 0) return null;
  
  return (
    <AdvancedModal
      open={open}
      onClose={onClose}
      title={title || "Image Viewer"}
      size="xl"
      hideFooter={true}
    >
      <div className="relative">
        <div className="flex justify-center mb-4 max-h-[70vh]">
          <img
            src={images[currentImageIndex]?.picture}
            alt={title || "Image"}
            className="h-full w-auto max-w-full rounded-lg object-contain"
          />
        </div>
        {images.length > 1 && (
          <div className="flex justify-between items-center mt-4">
            <button
              onClick={() =>
                setCurrentImageIndex((prev) =>
                  prev > 0 ? prev - 1 : images.length - 1
                )
              }
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <span className="text-sm text-gray-600">
              {currentImageIndex + 1} of {images.length}
            </span>

            <button
              onClick={() =>
                setCurrentImageIndex((prev) =>
                  prev < images.length - 1 ? prev + 1 : 0
                )
              }
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </AdvancedModal>
  );
}

export default ImageViewerModal;
