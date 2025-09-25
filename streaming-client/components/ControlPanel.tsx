"use client";

import { useState } from "react";

interface ControlPanelProps {
  onStartStreaming: (count: number, delay: number) => void;
  onStopStreaming: () => void;
  onClearData: () => void;
  isStreaming: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  onStartStreaming,
  onStopStreaming,
  onClearData,
  isStreaming,
}) => {
  const [count, setCount] = useState<number>(1000);
  const [delay, setDelay] = useState<number>(100);

  const handleStart = () => {
    onStartStreaming(count, delay);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Stream Controls
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label
            htmlFor="count"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Item Count
          </label>
          <input
            id="count"
            type="number"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value) || 1000)}
            min="1"
            max="10000"
            className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isStreaming ? "text-gray-400" : "text-black"
            }`}
            disabled={isStreaming}
          />
        </div>

        <div>
          <label
            htmlFor="delay"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Delay (ms)
          </label>
          <input
            id="delay"
            type="number"
            value={delay}
            onChange={(e) => setDelay(parseInt(e.target.value) || 0)}
            min="0"
            max="5000"
            className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isStreaming ? "text-gray-400" : "text-black "
            }`}
            disabled={isStreaming}
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleStart}
          disabled={isStreaming}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            isStreaming
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {isStreaming ? "Streaming..." : "Start Streaming"}
        </button>

        <button
          onClick={onStopStreaming}
          disabled={!isStreaming}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            !isStreaming
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
        >
          Stop Stream
        </button>

        <button
          onClick={onClearData}
          disabled={isStreaming}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            isStreaming
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-gray-600 text-white hover:bg-gray-700"
          }`}
        >
          Clear Data
        </button>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>
          <strong>Count:</strong> Number of items to stream (1-10,000)
        </p>
        <p>
          <strong>Delay:</strong> Delay between items in milliseconds
          (0-5,000ms)
        </p>
      </div>
    </div>
  );
};
