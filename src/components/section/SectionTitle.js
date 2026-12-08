import React from "react";

export const SectionTitleUnderline = () => (
  <span
    aria-hidden="true"
    className="absolute left-1/2 -bottom-2 h-1 w-72 max-w-full -translate-x-1/2 rounded bg-gradient-to-r from-green-600 via-emerald-500 to-transparent"
  />
);

const SectionTitle = ({ title, className = "", subtitle }) => {
  return (
    <div className="text-center mb-10 -mt-6">
      <h1 className={`relative inline-block text-3xl md:text-5xl font-bold p-2 text-emerald-900 ${className}`}>
        {title}
        <SectionTitleUnderline />
      </h1>

      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mt-6">
        {subtitle}
      </p>
    </div>
  );
};

export default SectionTitle;
