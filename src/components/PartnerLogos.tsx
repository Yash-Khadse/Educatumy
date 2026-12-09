import React from "react";

const partners = [
  { name: "MSME", src: "/partners/msme.svg" },
  { name: "T-Hub", src: "/partners/thub.png" },
];

// White chips keep the full-colour logos legible on the dark theme.
const PartnerLogos: React.FC<{ className?: string; size?: string }> = ({
  className = "",
  size = "h-12",
}) => (
  <div className={`flex flex-col items-center gap-4 ${className}`}>
    <p className="text-gray-400 text-sm">Recognised by</p>
    <ul className="flex flex-wrap items-center justify-center gap-4">
      {partners.map(({ name, src }) => (
        <li key={name} className="bg-white rounded-xl px-4 py-2">
          <img src={src} alt={`${name} logo`} className={`${size} w-auto`} />
        </li>
      ))}
    </ul>
  </div>
);

export default PartnerLogos;
