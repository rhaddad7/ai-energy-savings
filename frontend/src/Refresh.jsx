import React, { useState } from "react";

const backend_url = process.env.REACT_APP_BACKEND_URL
console.log(`API Key: ${process.env.REACT_APP_BACKEND_URL}`);

function Refresh() {
  const [metrics, setMetrics] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent form submission refresh
    try {
      const res = await fetch(backend_url+"/refresh", {
        method: "GET",
      });
      const data = await res.json();
      alert("Latest Prometheus Data Pulled");
      setMetrics(data.response);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
    return(
        <div className="prometheus_metrics">
            <form  onSubmit={handleSubmit}>
             <button type="submit" className="refresh-button">Refresh Kepler data </button>
            </form>
            <div>
            <table border="1" style={{ width: "100%", textAlign: "left" }}>
                <thead>
                <tr>
                    <th>Timestamp</th>
                    <th>OpenShift Node</th>
                    <th>Value (in Joules)</th>
                </tr>
                </thead>
                <tbody>
                {metrics.map((metric, index) => (
                    <tr key={index}>
                    <td>{new Date(metric.timestamp).toLocaleString()}}</td>
                    <td>{metric.instance}</td>
                    <td>{metric.value.toLocaleString()}</td>
                    </tr>
                ))}
                </tbody>
        </table>
        </div>
        </div>
    );
};

export default Refresh;
