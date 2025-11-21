
import React from 'react';

const MagicWandIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 4V2" />
    <path d="M15 16v-2" />
    <path d="M14 9h2" />
    <path d="M20 9h-2" />
    <path d="M17.8 11.8 19 13" />
    <path d="M12 5l-8.5 8.5a.5.5 0 0 0 0 .7l5.3 5.3a.5.5 0 0 0 .7 0L18 10" />
    <path d="M5 19l5-5" />
    <path d="m17.8 6.2-1.1 1.1" />
  </svg>
);

export default MagicWandIcon;
