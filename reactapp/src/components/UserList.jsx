import React, { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/userService";
import { Link } from "react-router-dom";
import "../styles/UserList.css";

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    getUsers()
      .then(res => setUsers(res.data))
      .catch(err => console.error("Error fetching users:", err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteUser(id)
        .then(() => loadUsers())
        .catch(err => console.error("Error deleting user:", err));
    }
  };

  return (
    <div className="userlist-container">
      <div className="header-row">
        <h2>User List</h2>
        <Link to="/users/add" className="add-button">Add User</Link>
      </div>
      <table className="custom-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Verified</th>
            <th>Roles</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.verified ? "Yes" : "No"}</td>
                <td>{user.roles?.join(", ")}</td>
                <td>{user.createdAt}</td>
                <td>
                  <Link to={`/users/edit/${user.id}`} className="edit-button">Edit</Link>
                  <button onClick={() => handleDelete(user.id)} className="delete-button">Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="no-data">No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
