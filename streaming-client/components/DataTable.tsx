"use client";

import { DataItem } from "@/types/DataItem";

interface DataTableProps {
  data: DataItem[];
  maxRows?: number;
}

export const DataTable: React.FC<DataTableProps> = ({ data, maxRows = 20 }) => {
  const displayData = data.slice(-maxRows).reverse(); // Show newest items first

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Value
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {displayData.map((item, index) => (
            <tr
              key={`${item.Id}-${index}`}
              className={`${
                index < 3
                  ? "bg-green-100 animate-pulse"
                  : index < 10
                  ? "bg-green-50"
                  : ""
              } transition-colors duration-1000`}
            >
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {item.Id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {item.Name}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {item.Value.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {data.length > maxRows && (
        <p className="text-sm text-gray-500 mt-2">
          Showing latest {maxRows} of {data.length} items (newest first)
        </p>
      )}
    </div>
  );
};
