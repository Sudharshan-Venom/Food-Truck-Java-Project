import React, { useEffect, useState } from "react";
import { createUser, getUserById, updateUser } from "../services/userService";
import { useNavigate, useParams } from "react-router-dom";
import { fetchRoles } from "../services/roleService";
import "../styles/UserForm.css";

const UserForm = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [verified, setVerified] = useState(false);
  const [roles, setRoles] = useState([]);
  const [allRoles, setAllRoles] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    loadRoles();
    if (id) {
      getUserById(id)
        .then(res => {
          setUsername(res.data.username);
          setEmail(res.data.email);
          setVerified(res.data.verified);
          setRoles(res.data.roles || []);
        })
        .catch(err => console.error("Error fetching user:", err));
    }
  }, [id]);

  const loadRoles = () => {
    fetchRoles()
      .then(res => setAllRoles(res.data))
      .catch(err => console.error("Error fetching roles:", err));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = {
      username,
      email,
      verified,
      roles,
      createdAt: new Date().toISOString()
    };

    if (id) {
      updateUser(id, user)
        .then(() => navigate("/users"))
        .catch(err => console.error("Error updating user:", err));
    } else {
      createUser(user)
        .then(() => navigate("/users"))
        .catch(err => console.error("Error creating user:", err));
    }
  };

  const handleRoleChange = (e) => {
    const value = e.target.value;
    setRoles(prev =>
      prev.includes(value) ? prev.filter(r => r !== value) : [...prev, value]
    );
  };

  return (
    <div className="container user-form-container">
      <h2>{id ? "Edit User" : "Add User"}</h2>
      <form onSubmit={handleSubmit}>
        
        {/* Username */}
        <div className="mb-3">
          <label>Username</label>
          <input
            type="text"
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Roles */}
        <div className="mb-3">
          <label>Roles</label>
          <div className="checkbox-group">
            {allRoles.map(role => (
              <label key={role.id} className="checkbox-inline">
                <input
                  type="checkbox"
                  value={role.name}
                  checked={roles.includes(role.name)}
                  onChange={handleRoleChange}
                />
                {role.name}
              </label>
            ))}
          </div>
        </div>

        {/* Verified */}
        <div className="mb-3 checkbox-inline">
          <input
            type="checkbox"
            checked={verified}
            onChange={(e) => setVerified(e.target.checked)}
          />
          <label>Verified</label>
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-success">
          {id ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
};

export default UserForm;
