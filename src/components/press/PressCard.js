import React from "react";
import MiniPreviewVideo from "./MiniPreviewVideo";

const PressCard = ({ name, image, video, onClick, className = "" }) => {
  const isValidSrc = video && video.trim() !== "";

  return (
    <button
      type="button"
      aria-label={`${name}: videoyu oynat`}
      className={`group flex h-full w-full flex-col overflow-hidden rounded-lg bg-white text-left shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 ${className}`}
      onClick={onClick}
    >
      <span className="relative block aspect-video w-full overflow-hidden bg-black">
        {isValidSrc ? (
          <MiniPreviewVideo src={video} previewTime={5000} />
        ) : image ? (
          <img src={image} alt="" className="h-full w-full object-cover" />
        ) : (
          <span className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100" />
        )}
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-blue-700 shadow-sm transition-transform group-hover:scale-110">
            <svg className="ml-1 h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.24-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
            </svg>
          </span>
        </span>
      </span>
      {name && (
        <span className="block w-full p-4 text-base font-medium text-emerald-900">
          {name}
        </span>
      )}
    </button>
  );
};

export default PressCard;
