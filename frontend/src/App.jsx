import ServerStatus from "./serverStatus";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">SRE Simulator Dashboard</h1>
      <ServerStatus />
    </div>
  );
}
