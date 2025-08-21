import React, { useEffect, useState } from "react";
import AuditLogService from "../services/AuditLogService";

function AuditLogList() {
  const [logs, setLogs] = useState([]);

  const fetchLogs = () => {
    AuditLogService.getAllLogs()
      .then((res) => setLogs(res.data))
      .catch((err) => console.error("Error fetching logs", err));
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div>
      <h2>Audit Logs</h2>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Action</th>
            <th>Module</th>
            <th>IP Address</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id}>
              <td>{log.id}</td>
              <td>{log.userId}</td>
              <td>{log.action}</td>
              <td>{log.module}</td>
              <td>{log.ipAddress}</td>
              <td>{log.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AuditLogList;
