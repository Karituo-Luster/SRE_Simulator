import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());

// Track Node API uptime
let nodeStartTime = Date.now();
let nodeUptime = 0;
let nodeStartTime2 = Date.now();

// Node API health endpoint
app.get("/health", (req, res) => {
  const uptimeSeconds = Math.floor((Date.now() - nodeStartTime) / 1000);
  nodeUptime = uptimeSeconds; // update uptime
  res.json({
    service: "node-api",
    status: "healthy",
    uptime: nodeUptime,
  });
});

// Aggregate all services and reset uptime to 0 if unhealthy
app.get("/all-services", async (req, res) => {
  const services = [];

  // Node API
  let nodeStatus = "healthy"; // You could simulate unhealthy here if needed
  if (nodeStatus !== "healthy") {
    nodeUptime = 0;
  } else {
    nodeUptime = Math.floor((Date.now() - nodeStartTime) / 1000);
  }
  services.push({ service: "node-api", status: nodeStatus, uptime: nodeUptime });

  // Deno service 1
    const response = await fetch("http://localhost:8001");
    const statusText = await response.text();
    let uptimeSeconds = Math.floor((Date.now() - nodeStartTime2) / 1000);
    if(statusText=="unhealthy"){
      uptimeSeconds = 0;
      nodeStartTime2 = Date.now();
    }
    services.push({ service: "kys", status: statusText, uptime: uptimeSeconds });

  res.json(services);
});

app.listen(PORT, () => console.log(`Backend API running on port ${PORT}`));
