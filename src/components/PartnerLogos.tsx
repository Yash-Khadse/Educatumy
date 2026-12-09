import React from "react";

const partners = [
  { name: "MSME", src: "/partners/msme.svg", caption: "Registered MSME" },
  { name: "T-Hub", src: "/partners/thub.png", caption: "" },
];

// White chips keep the full-colour logos legible on the dark theme.
const PartnerLogos: React.FC<{ className?: string; size?: string }> = ({
  className = "",
  size = "h-12",
}) => (
  <div className={`flex flex-col items-center gap-4 ${className}`}>
    <ul className="flex flex-wrap items-start justify-center gap-6">
      {partners.map(({ name, src, caption }) => (
        <li key={name} className="flex flex-col items-center gap-2">
          <div className="bg-white rounded-xl px-4 py-2">
            <img src={src} alt={`${name} logo`} className={`${size} w-auto`} />
          </div>
          {caption && <span className="text-gray-400 text-sm">{caption}</span>}
        </li>
      ))}
    </ul>
  </div>
);

export default PartnerLogos;
