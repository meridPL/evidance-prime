import { type RefObject } from "react";
import { cn } from "../ui/utils";

interface DownloadRunsProps {
  svgRef: RefObject<SVGSVGElement | null>;
  number: number;
  disabled: boolean;
}

export const DownloadRuns = ({
  svgRef,
  number,
  disabled,
}: DownloadRunsProps) => {
  const handleDownload = () => {
    const svgElement = svgRef.current;
    if (!svgElement) return;

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const blob = new Blob([svgString], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `number_${number}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <button
        onClick={handleDownload}
        disabled={disabled}
        className={cn("mt-4 p-2 bg-blue-500 text-white rounded", {
          "opacity-40 cursor-not-allowed": disabled,
        })}
        aria-label="Pobierz runy jako plik SVG"
      >
        Download SVG
      </button>
    </div>
  );
};
