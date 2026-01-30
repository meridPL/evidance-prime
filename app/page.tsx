"use client";
import { useState } from "react";
import { DownloadRuns } from "./comopnents/download-runs";
import { ImageRune } from "./comopnents/image-rune";

export default function Home() {
  const [number, setNumber] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    try {
      const number = parseInt(e.target.value);
      if (number > 9999) {
        return setError("Number cannot be greater than 9999.");
      }
      if (number < 1) {
        return setError("Number cannot be less than 1.");
      }
      setNumber(number.toString());
    } catch {
      setError("Niepoprawna liczba");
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
      <h1 className="text-3xl bold">Runes generator</h1>
      <label htmlFor="number-input" className="text-lg font-semibold">
        Write number from 1 to 9999
      </label>
      <input
        className="border p-2 rounded w-32 focus:outline-none focus:ring-2 focus:ring-blue-400"
        type="number"
        min={1}
        value={number}
        placeholder="np. 1234"
        onChange={handleChange}
      />
      <p className="text-red-500">{error}</p>

      <div>Image:</div>
      <div className="border-2  p-4 border-gray-200">
        <ImageRune number={intNumber} />
      </div>
      <DownloadRuns disabled={intNumber <= 0 || intNumber > 9999} />
    </div>
  );
}
