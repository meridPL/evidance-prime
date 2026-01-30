"use client";
import { useState } from "react";
import { DownloadRuns } from "./components/download-runs";
import { ImageRune } from "./components/image-rune";

export default function Home() {
  const [number, setNumber] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setNumber(raw);
    setError("");
    if (raw === "") return;
    const parsed = parseInt(raw, 10);
    if (Number.isNaN(parsed)) {
      setError("Invalid number.");
      return;
    }
    if (parsed > 9999) {
      setError("Number cannot be greater than 9999.");
      return;
    }
    if (parsed < 1) {
      setError("Number cannot be less than 1.");
    }
  };

  const getNumber = () => {
    try {
      const parsed = Number.parseInt(number, 10);
      return Number.isNaN(parsed) ? 0 : parsed;
    } catch {
      return 0;
    }
  };

  const intNumber = getNumber();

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
        <ImageRune number={intNumber} />
      </div>
      <DownloadRuns disabled={intNumber <= 0 || intNumber > 9999} />
    </div>
  );
}
