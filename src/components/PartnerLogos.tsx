import React from "react";

const partners = [
  { name: "MSME", src: "/partners/msme.svg", caption: "Registered MSME" },
  { name: "T-Hub", src: "/partners/thub.png", caption: "T-Hub Incubated" },
];

const PartnerLogos: React.FC<{ className?: string; size?: string }> = ({
  className = "justify-center",
  size = "h-20",
}) => (
  <ul className={`flex flex-wrap items-center gap-x-12 gap-y-5 ${className}`}>
    {partners.map(({ name, src, caption }) => (
      <li key={name} className="flex items-center gap-3">
        <span>
          <img src={src} alt={`${name} logo`} className={`${size} w-auto`} />
        </span>
        {caption && <span className="text-gray-300 text-sm font-medium">{caption}</span>}
      </li>
    ))}
  </ul>
);

export default PartnerLogos;
