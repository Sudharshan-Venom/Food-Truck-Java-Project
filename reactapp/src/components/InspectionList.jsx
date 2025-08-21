import React, { useEffect, useState } from "react";
import {
  getInspections,
  deleteInspection,
  getApplicationById,
  getUserById,
} from "../services/inspectionService";
import { Link } from "react-router-dom";

const InspectionList = () => {
  const [inspections, setInspections] = useState([]);
  const [applicationsMap, setApplicationsMap] = useState({});
  const [inspectorsMap, setInspectorsMap] = useState({});

  useEffect(() => {
    loadInspections();
  }, []);

  const loadInspections = async () => {
    try {
      const res = await getInspections();
      const data = res.data;

      const uniqueAppIds = [...new Set(data.map(i => i.applicationId))];
      const uniqueInspectorIds = [...new Set(data.map(i => i.inspectorId))];

      const appMap = {};
      for (const appId of uniqueAppIds) {
        if (appId) {
          try {
            const appRes = await getApplicationById(appId);
            appMap[appId] = appRes.data;
          } catch {}
        }
      }

      const inspectorMap = {};
      for (const inspectorId of uniqueInspectorIds) {
        if (inspectorId) {
          try {
            const inspectorRes = await getUserById(inspectorId);
            inspectorMap[inspectorId] = inspectorRes.data;
          } catch {}
        }
      }

      setApplicationsMap(appMap);
      setInspectorsMap(inspectorMap);
      setInspections(data);
    } catch (err) {
      console.error("Error fetching inspections:", err);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this inspection?")) {
      deleteInspection(id)
        .then(() => loadInspections())
        .catch(err => console.error("Error deleting inspection:", err));
    }
  };

  return (
    <div className="container">
      <h2>Inspections</h2>
      <Link to="/inspections/add" className="btn btn-primary">Add Inspection</Link>
      <table className="table mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Application ID</th>
            <th>App Status</th>
            <th>Inspector</th>
            <th>Inspection Date</th>
            <th>Completed</th>
            <th>Geo Photo</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {inspections.map(ins => {
            const app = applicationsMap[ins.applicationId] || {};
            const inspector = inspectorsMap[ins.inspectorId] || {};
            return (
              <tr key={ins.id}>
                <td>{ins.id}</td>
                <td>{ins.applicationId}</td>
                <td>{app.status || "—"}</td>
                <td>{inspector.name || inspector.username || "—"}</td>
                <td>{ins.inspectionDate}</td>
                <td>{ins.completed ? "✅" : "❌"}</td>
                <td>
                  {ins.geoTagPhotoUrl ? (
                    <a href={ins.geoTagPhotoUrl} target="_blank" rel="noopener noreferrer">
                      View
                    </a>
                  ) : "—"}
                </td>
                <td>{ins.createdAt}</td>
                <td>
                  <button
                    onClick={() => handleDelete(ins.id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
          {inspections.length === 0 && (
            <tr>
              <td colSpan="9" className="text-center">No inspections found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InspectionList;
