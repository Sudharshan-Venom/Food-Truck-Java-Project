import React, { useEffect, useState } from "react";
import { fetchRoles, deleteRole } from "../services/roleService";
import { Link } from "react-router-dom";
import "../styles/RoleList.css";

export default function RoleList() {
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    loadRoles();
  }, []);

  const loadRoles = async () => {
    try {
      const res = await fetchRoles();
      setRoles(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load roles");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this role?")) return;
    try {
      await deleteRole(id);
      setRoles(roles.filter((r) => r.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete role");
    }
  };

  return (
    <div className="role-list-container">
      <h1>Roles</h1>

      <Link to="/roles/new" className="add-role-btn">
        + Add Role
      </Link>

      <div className="table-wrapper">
        <table className="role-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {roles.length > 0 ? (
              roles.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.name}</td>
                  <td>
                    <Link to={`/roles/${r.id}/edit`} className="edit-btn">
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="no-data">
                  No roles found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
