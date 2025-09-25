# Data Streaming Demo

This project demonstrates real-time data streaming from a .NET Web API to a Next.js client application.

![Data Streaming Dashboard](./Screenshot.png)
_Real-time streaming interface with live statistics and data visualization_

## Architecture

- **Backend**: .NET 8 Web API with streaming endpoints
- **Frontend**: Next.js 15 with TypeScript and Tailwind CSS
- **Data Flow**: Server-Sent Events using `IAsyncEnumerable` and manual JSON streaming

## Features

- **Streaming Endpoints**: Two different approaches to streaming large datasets

  - `/api/data/stream`: Uses `IAsyncEnumerable<DataItem>` for built-in JSON streaming
  - `/api/data/stream-json`: Manual JSON streaming with custom response handling

- **Real-time Client**:

  - Consumes streaming data using Fetch API with ReadableStream
  - Real-time UI updates with live statistics
  - Configurable item count and delay between items
  - Stream control (start/stop/clear)

- **Data Model**:
  ```csharp
  public class DataItem {
      public int Id { get; set; }
      public string Name { get; set; }
      public double Value { get; set; }
  }
  ```

## Project Structure

```
ServerStreaming/
├── StreamingAPI/                 # .NET Web API
│   ├── Controllers/
│   │   └── DataController.cs     # Streaming endpoints
│   ├── Models/
│   │   └── DataItem.cs          # Data model
│   └── Program.cs               # CORS configuration
│
└── streaming-client/            # Next.js Client
    ├── app/
    │   └── page.tsx            # Main UI
    ├── components/
    │   ├── ControlPanel.tsx    # Stream controls
    │   ├── DataTable.tsx       # Data display
    │   └── StatsCard.tsx       # Statistics
    ├── hooks/
    │   └── useStreamingData.ts # Streaming logic
    └── types/
        └── DataItem.ts         # TypeScript types
```

## Getting Started

### Prerequisites

- .NET 8 SDK
- Node.js 18+ with npm

### Running the Application

1. **Start the .NET Web API**:

   ```bash
   cd StreamingAPI
   dotnet run
   ```

   The API will be available at:

   - HTTP: http://localhost:7108

2. **Start the Next.js Client**:

   ```bash
   cd streaming-client
   npm install  # First time only
   npm run dev
   ```

   The client will be available at: http://localhost:3000

3. **Test the Application**:
   - Open http://localhost:3000 in your browser
   - Configure the item count and delay
   - Click "Start Streaming" to begin receiving data
   - Watch real-time statistics and data updates

## API Endpoints

### GET `/api/data/stream`

Returns streaming data using `IAsyncEnumerable<DataItem>`.

**Parameters**:

- `count` (int, default: 1000): Number of items to stream
- `delay` (int, default: 100): Delay in milliseconds between items

### GET `/api/data/stream-json`

Returns streaming JSON data with manual response handling.

**Parameters**:

- `count` (int, default: 1000): Number of items to stream
- `delay` (int, default: 100): Delay in milliseconds between items

## Technical Details

### Backend Streaming

- Uses `IAsyncEnumerable` for memory-efficient streaming
- Manual JSON streaming with `Response.WriteAsync()` for fine control
- CORS configured for Next.js client
- Cancellation token support for stopping streams

### Frontend Streaming

- Uses Fetch API with `ReadableStream` to consume data
- Implements proper stream parsing and error handling
- Real-time UI updates using React state management
- Graceful handling of stream interruption and errors

## Demo Features

- **Configurable Parameters**: Adjust item count (1-10,000) and delay (0-5,000ms)
- **Real-time Statistics**: Total items received, average value, streaming status
- **Live Data Table**: Shows the latest 20 items with visual indicators for new data
- **Stream Control**: Start, stop, and clear data functionality
- **Error Handling**: Displays connection errors and stream failures
- **Responsive UI**: Works on desktop and mobile devices

## Performance

The application can handle streaming thousands of items efficiently:

- Memory usage remains constant due to streaming approach
- UI updates are batched for optimal performance
- Network bandwidth is used efficiently with incremental data transfer

This demonstrates a scalable pattern for real-time data applications where large datasets need to be transferred from server to client without overwhelming either side.
