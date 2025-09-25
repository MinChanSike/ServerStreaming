"use client";

import { useState, useCallback, useRef } from "react";
import { DataItem, StreamingStats } from "@/types/DataItem";

export const useStreamingData = () => {
  const [data, setData] = useState<DataItem[]>([]);
  const [stats, setStats] = useState<StreamingStats>({
    totalReceived: 0,
    avgValue: 0,
    isStreaming: false,
    error: null,
    itemsPerSecond: 0,
    startTime: null,
  });

  const abortControllerRef = useRef<AbortController | null>(null);

  const startStreaming = useCallback(
    async (count: number = 1000, delay: number = 100) => {
      // Cancel any existing stream
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      abortControllerRef.current = new AbortController();

      setData([]);
      setStats({
        totalReceived: 0,
        avgValue: 0,
        isStreaming: true,
        error: null,
        itemsPerSecond: 0,
        startTime: Date.now(),
      });

      try {
        const response = await fetch(
          `http://localhost:7108/api/data/stream-json?count=${count}&delay=${delay}`,
          {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
            signal: abortControllerRef.current.signal,
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error("Response body is null");
        }

        const decoder = new TextDecoder();
        let buffer = "";
        const receivedItems: DataItem[] = [];
        let totalValue = 0;

        while (true) {
          const { done, value } = await reader.read();

          if (done) break;

          buffer += decoder.decode(value, { stream: true });

          // Parse JSON objects as they become complete
          let openBraces = 0;
          let jsonStart = -1;
          let i = 0;

          while (i < buffer.length) {
            const char = buffer[i];

            if (char === "{") {
              if (openBraces === 0) {
                jsonStart = i;
              }
              openBraces++;
            } else if (char === "}") {
              openBraces--;

              if (openBraces === 0 && jsonStart !== -1) {
                // We have a complete JSON object
                const jsonStr = buffer.substring(jsonStart, i + 1);

                try {
                  const item: DataItem = JSON.parse(jsonStr);
                  receivedItems.push(item);
                  totalValue += item.Value;

                  // Update UI immediately for real-time feedback
                  console.log("Received item:", item);
                  setData((prev) => [...prev, item]);

                  const avgValue = totalValue / receivedItems.length;
                  const currentTime = Date.now();
                  setStats((prev) => {
                    const elapsedSeconds = prev.startTime
                      ? (currentTime - prev.startTime) / 1000
                      : 1;
                    const itemsPerSecond =
                      elapsedSeconds > 0
                        ? Math.round(
                            (receivedItems.length / elapsedSeconds) * 10
                          ) / 10
                        : 0;

                    return {
                      ...prev,
                      totalReceived: receivedItems.length,
                      avgValue: Math.round(avgValue * 100) / 100,
                      itemsPerSecond,
                    };
                  });
                } catch (parseError) {
                  console.warn("Parse error for JSON:", jsonStr, parseError);
                }

                // Remove processed JSON from buffer
                buffer = buffer.substring(i + 1);
                i = -1; // Reset counter since buffer changed
                jsonStart = -1;
              }
            }
            i++;
          }
        }

        // Parse any remaining data in buffer
        if (buffer.trim()) {
          try {
            const cleanBuffer = buffer.replace(/^\[|\]$|^,/, "").trim();
            if (cleanBuffer) {
              const item: DataItem = JSON.parse(cleanBuffer);
              receivedItems.push(item);
              totalValue += item.Value;

              console.log("Received remaining item:", item);
              setData((prev) => [...prev, item]);
            }
          } catch (parseError) {
            console.warn("Final parse error:", parseError);
          }
        }

        // Final stats update with the current totalValue
        const avgValue =
          receivedItems.length > 0 ? totalValue / receivedItems.length : 0;

        setStats((prev) => ({
          ...prev,
          totalReceived: receivedItems.length,
          avgValue: Math.round(avgValue * 100) / 100,
          isStreaming: false,
        }));
      } catch (error: unknown) {
        if (error instanceof Error && error.name !== "AbortError") {
          setStats((prev) => ({
            ...prev,
            isStreaming: false,
            error: error.message || "An error occurred while streaming data",
          }));
        }
      }
    },
    []
  );

  const stopStreaming = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setStats((prev) => ({ ...prev, isStreaming: false }));
  }, []);

  const clearData = useCallback(() => {
    setData([]);
    setStats({
      totalReceived: 0,
      avgValue: 0,
      isStreaming: false,
      error: null,
      itemsPerSecond: 0,
      startTime: null,
    });
  }, []);

  return {
    data,
    stats,
    startStreaming,
    stopStreaming,
    clearData,
  };
};
