"use client";

import { useStreamingData } from "@/hooks/useStreamingData";
import { ControlPanel } from "@/components/ControlPanel";
import { StatsCard } from "@/components/StatsCard";
import { DataTable } from "@/components/DataTable";

export default function Home() {
  const { data, stats, startStreaming, stopStreaming, clearData } =
    useStreamingData();

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Data Streaming Demo
          </h1>
          <p className="text-lg text-gray-600">
            Real-time streaming from .NET Web API to Next.js Client
          </p>
        </div>

        <div className="grid gap-6">
          {/* Control Panel */}
          <ControlPanel
            onStartStreaming={startStreaming}
            onStopStreaming={stopStreaming}
            onClearData={clearData}
            isStreaming={stats.isStreaming}
          />

          {/* Statistics */}
          <StatsCard stats={stats} />

          {/* Data Table */}
          {data.length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Received Data (Latest Items)
              </h2>
              <DataTable data={data} maxRows={20} />
            </div>
          )}

          {/* Instructions */}
          {data.length === 0 && !stats.isStreaming && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">
                Getting Started
              </h3>
              <ol className="list-decimal list-inside text-blue-700 space-y-1">
                <li>
                  Make sure the .NET Web API is running on http://localhost:7180
                </li>
                <li>Adjust the item count and delay settings above</li>
                <li>
                  Click &quot;Start Streaming&quot; to begin receiving data
                </li>
                <li>Watch the real-time statistics and data table update</li>
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
