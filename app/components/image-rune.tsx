import { forwardRef } from "react";
import { Rune } from "./rune";

interface ImageRuneProps {
  number: number;
}

export const ImageRune = forwardRef<SVGSVGElement, ImageRuneProps>(
  ({ number }, ref) => {
    const digits = number.toString().split("").map(Number);
    const len = digits.length;

    const svgElements = digits.map((d, i) => {
      const pos = len - i; //  1 = ones (units) 2 = tens 3 = hundreds 4 = thousands

      let transform = "";
      if (pos === 2 && number >= 10) {
        transform = "translate(40,0) scale(-1,1)";
      } else if (pos === 3 && number >= 100) {
        transform = "translate(0,60) scale(1,-1)";
      } else if (pos === 4 && number >= 1000) {
        transform = "translate(40,60) scale(-1,-1)";
      }

      return (
        <g key={`digit-${i}-${d}`} transform={`${transform}`}>
          <Rune number={d} />
        </g>
      );
    });

    const width = 44;
    const height = 64;
    return (
      <svg
        ref={ref}
        width={width}
        height={height}
        viewBox={`-2 -2 ${width} ${height}`}
        xmlns="http://www.w3.org/2000/svg"
        data-number={number}
      >
        {svgElements}
      </svg>
    );
  }
);

ImageRune.displayName = "ImageRune";
