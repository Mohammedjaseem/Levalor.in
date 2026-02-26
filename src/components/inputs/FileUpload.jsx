import { useState, useRef, useCallback } from "react";
import { UploadCloud, X, Image as ImageIcon, Trash2 } from "lucide-react";

const FileUpload = ({
  onFileChange,
  previewUrl,
  accept = "image/*",
  label = "Upload File",
  description = "JPG, PNG or GIF (Max. 5MB)",
  maxSize = 5, // in MB
}) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(previewUrl || null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const validateFile = useCallback(
    (file) => {
      setError("");

      // Check file type
      const isAllowedType = accept.split(",").some((type) => {
        const trimmedType = type.trim();
        if (trimmedType.endsWith("/*")) {
          return file.type.startsWith(trimmedType.split("/*")[0]);
        }
        return file.type === trimmedType;
      });

      if (!isAllowedType) {
        setError(`Please upload a file of type: ${accept}`);
        return false;
      }

      // Check file size
      const isLtSize = file.size / 1024 / 1024 < maxSize;
      if (!isLtSize) {
        setError(`File size must be less than ${maxSize}MB`);
        return false;
      }

      return true;
    },
    [accept, maxSize]
  );

  const handleFileChange = useCallback(
    (selectedFile) => {
      if (!selectedFile) return;

      if (validateFile(selectedFile)) {
        setFile(selectedFile);
        onFileChange(selectedFile);

        // Create preview for images
        if (selectedFile.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onload = () => {
            setPreview(reader.result);
          };
          reader.readAsDataURL(selectedFile);
        } else {
          setPreview(null);
        }
      }
    },
    [onFileChange, validateFile]
  );

  const handleInputChange = (e) => {
    const selectedFile = e.target.files[0];
    handleFileChange(selectedFile);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    handleFileChange(droppedFile);
  };

  const handleRemove = () => {
    setFile(null);
    setPreview(null);
    onFileChange(null);
    setError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="space-y-2 w-full">
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleInputChange}
        accept={accept}
        className="hidden"
      />

      {/* Upload area */}
      {!preview ? (
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
            isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={triggerFileInput}
        >
          <div className="flex flex-col items-center justify-center space-y-3">
            <UploadCloud
              className={`w-10 h-10 ${
                isDragging ? "text-blue-500" : "text-gray-400"
              }`}
            />
            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-700">
                {isDragging ? "Drop file here" : label}
              </p>
              <p className="text-xs text-gray-500">{description}</p>
            </div>
            <button
              type="button"
              className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors"
            >
              Select File
            </button>
          </div>
        </div>
      ) : (
        <div className="relative group">
          {/* Preview container */}
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            {preview ? (
              <div className="relative">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-48 object-contain bg-gray-100"
                />
                <div className="absolute inset-0 bg-black/75 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
                  <button
                    type="button"
                    className="p-2 bg-white bg-opacity-90 rounded-full text-red-600 hover:bg-opacity-100 transition-all shadow-md"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove();
                    }}
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6 bg-gray-50 flex flex-col items-center justify-center space-y-2">
                <span className="text-sm font-medium text-gray-700">
                  {file?.name}
                </span>
                <button
                  type="button"
                  className="text-red-600 hover:text-red-800 text-sm font-medium flex items-center gap-1"
                  onClick={handleRemove}
                >
                  <X className="w-4 h-4" />
                  Remove File
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Error message */}
      {error && (
        <p className="text-sm text-red-600 flex items-center gap-1">
          <X className="w-4 h-4" />
          {error}
        </p>
      )}

      {/* File info */}
      {file && !preview && (
        <div className="text-sm text-gray-700">
          <p>Selected file: {file.name}</p>
          <p>Size: {(file.size / 1024 / 1024).toFixed(2)} MB</p>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
