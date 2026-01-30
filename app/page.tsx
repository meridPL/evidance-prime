"use client";
import { useRef, useState } from "react";
import { DownloadRuns } from "./components/download-runs";
import { ImageRune } from "./components/image-rune";
import { getRuneNumber, validateRuneNumber } from "@/lib/validate-rune-number";

export default function Home() {
  const [number, setNumber] = useState("");
  const [error, setError] = useState("");
  const svgRef = useRef<SVGSVGElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setNumber(raw);
    const result = validateRuneNumber(raw);
    setError(result.ok ? "" : result.error);
  };

  const intNumber = getRuneNumber(number);

  return (
    <div className="flex gap-4 flex-col w-full items-center py-6">
      <h1 className="text-3xl font-bold">Runes generator</h1>
      <label htmlFor="number-input" className="text-lg font-semibold">
        Write number from 1 to 9999
      </label>
      <input
        id="number-input"
        className="border p-2 rounded w-32 focus:outline-none focus:ring-2 focus:ring-blue-400"
        type="number"
        min={1}
        value={number}
        placeholder="np. 1234"
        onChange={handleChange}
        aria-describedby={error ? "number-error" : undefined}
      />
      <p id="number-error" className="text-red-500" role="alert">
        {error}
      </p>

      <div>Image:</div>
      <div className="border-2  p-4 border-gray-200">
        <ImageRune ref={svgRef} number={intNumber} />
      </div>
      <DownloadRuns
        svgRef={svgRef}
        number={intNumber}
        disabled={intNumber <= 0 || intNumber > 9999}
      />
    </div>
  );
}
