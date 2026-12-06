import { Fragment } from "react";

import { ICON_PATHS, type IconName } from "./icon-paths";

type IconProps = { name: IconName; size: 32 | 64 };

export function Icon({ name, size }: IconProps) {
  return (
    <svg
      className={`icon ${name}`}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

// Wraps every digit 8 in .numeral-8, which turns off the stylised 8 (ss06),
// exactly where the source markup does.
export function Numerals({ text }: { text: string }) {
  const parts = text.split("8");
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {part}
          {index < parts.length - 1 && <span className="numeral-8">8</span>}
        </Fragment>
      ))}
    </>
  );
}
