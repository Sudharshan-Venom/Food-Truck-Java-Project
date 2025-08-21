import React, { useState } from "react";
import AuditLogService from "../services/AuditLogService";

function AuditLogForm({ onSave }) {
  const [log, setLog] = useState({
    userId: "",
    action: "",
    module: "",
    ipAddress: "",
    timestamp: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLog({ ...log, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    AuditLogService.createLog(log)
      .then((res) => {
        onSave();
        setLog({ userId: "", action: "", module: "", ipAddress: "", timestamp: "" });
      })
      .catch((err) => console.error("Error creating log", err));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Audit Log</h2>
      <input
        type="number"
        name="userId"
        placeholder="User ID"
        value={log.userId}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="action"
        placeholder="Action"
        value={log.action}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="module"
        placeholder="Module"
        value={log.module}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="ipAddress"
        placeholder="IP Address"
        value={log.ipAddress}
        onChange={handleChange}
        required
      />
      <input
        type="datetime-local"
        name="timestamp"
        value={log.timestamp}
        onChange={handleChange}
        required
      />
      <button type="submit">Save</button>
    </form>
  );
}

export default AuditLogForm;
