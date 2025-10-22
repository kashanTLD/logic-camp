import React, { useState } from "react";
import type { DragEvent, ChangeEvent } from "react";
import { UploadCloud, X } from "lucide-react";

interface FileUploadProps {
  title?: string;
  onFileSelect?: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({
  title = "Upload File",
  onFileSelect,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      onFileSelect?.(file);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setSelectedFile(file);
      onFileSelect?.(file);
    }
  };

  const clearFile = () => setSelectedFile(null);

  return (
    <div
      className="w-full bg-gray/60 border border-gray/30 rounded-2xl p-6 text-center transition-all duration-300 hover:bg-gray/70"
      style={{ fontFamily: "var(--font-Poppins)" }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {!selectedFile ? (
        <label className="flex flex-col items-center justify-center cursor-pointer">
          <UploadCloud
            size={40}
            className={`mb-3 transition-all ${
              isDragging ? "text-parrot scale-110" : "text-parrot/70"
            }`}
          />
          <span className="text-white/90 font-medium">{title}</span>
          <span className="text-sm text-white/50 mt-1">
            Click to browse or drag & drop here
          </span>
          <input
            type="file"
            className="hidden"
            onChange={handleFileChange}
            accept="*/*"
          />
        </label>
      ) : (
        <div className="flex flex-col items-center justify-center">
          <p className="text-white font-medium">{selectedFile.name}</p>
          <p className="text-white/60 text-sm mb-3">
            {(selectedFile.size / 1024).toFixed(2)} KB
          </p>
          <button
            onClick={clearFile}
            className="flex items-center gap-2 px-4 py-2 bg-red-600/20 text-red-400 rounded-xl hover:bg-red-600/30 transition-all"
          >
            <X size={16} />
            Remove File
          </button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
