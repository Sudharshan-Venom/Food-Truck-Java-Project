import React, { useEffect, useState } from "react";
import { createRole, getRoleById, updateRole } from "../services/roleService";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/RoleForm.css";

const RoleForm = () => {
  const [name, setName] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getRoleById(id)
        .then(res => setName(res.data.name))
        .catch(err => console.error("Error fetching role:", err));
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const role = { name };

    if (id) {
      updateRole(id, role)
        .then(() => navigate("/roles"))
        .catch(err => console.error("Error updating role:", err));
    } else {
      createRole(role)
        .then(() => navigate("/roles"))
        .catch(err => console.error("Error creating role:", err));
    }
  };

  return (
    <div className="role-form-container">
      <h2>{id ? "Edit Role" : "Add Role"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Role Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="submit-btn">
          {id ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
};

export default RoleForm;
