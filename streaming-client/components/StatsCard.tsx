"use client";

import { StreamingStats } from "@/types/DataItem";

interface StatsCardProps {
  stats: StreamingStats;
}

export const StatsCard: React.FC<StatsCardProps> = ({ stats }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Streaming Statistics
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">
            {stats.totalReceived.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">Items Received</div>
        </div>

        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">
            {stats.avgValue.toFixed(2)}
          </div>
          <div className="text-sm text-gray-500">Average Value</div>
        </div>

        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600">
            {stats.itemsPerSecond.toFixed(1)}
          </div>
          <div className="text-sm text-gray-500">Items/sec</div>
        </div>

        <div className="text-center">
          <div
            className={`text-2xl font-bold ${
              stats.isStreaming ? "text-yellow-600" : "text-gray-600"
            }`}
          >
            {stats.isStreaming ? "Active" : "Idle"}
          </div>
          <div className="text-sm text-gray-500">Status</div>
        </div>

        <div className="text-center">
          <div
            className={`text-2xl font-bold ${
              stats.error ? "text-red-600" : "text-green-600"
            }`}
          >
            {stats.error ? "Error" : "OK"}
          </div>
          <div className="text-sm text-gray-500">Health</div>
        </div>
      </div>

      {stats.error && (
        <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          <strong>Error:</strong> {stats.error}
        </div>
      )}

      {stats.isStreaming && (
        <div className="mt-4">
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
            <span className="text-sm text-blue-600">Streaming data...</span>
          </div>
        </div>
      )}
    </div>
  );
};
