import { useEffect, useState } from "react";

export default function ServiceStatus() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await fetch("http://localhost:5000/all-services");
        const data = await res.json();
        setServices(data);
      } catch (err) {
        console.error("Error fetching services:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHealth();

    // Optional: refresh every 1 second
    const interval = setInterval(fetchHealth, 1000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <p className="text-gray-500">Loading service status...</p>;
  }

  if (services.length === 0) {
    return <p className="text-red-500">No services found.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {services.map((service) => (
        <div
          key={service.service}
          className="p-4 border rounded-lg bg-white shadow hover:shadow-md transition"
        >
          <h3 className="text-lg font-semibold mb-2">{service.service}</h3>
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={
                service.status === "healthy" ? "text-green-600" : "text-red-600"
              }
            >
              {service.status}
            </span>
          </p>
          {service.uptime !== undefined && (
            <p>
              <strong>Uptime:</strong> {service.uptime} seconds
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
