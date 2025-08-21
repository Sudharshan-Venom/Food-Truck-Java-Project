import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getLicenses, deleteLicense } from "../services/licenseService";

const LicenseList = () => {
  const [licenses, setLicenses] = useState([]);

  useEffect(() => {
    loadLicenses();
  }, []);

  const loadLicenses = async () => {
    const data = await getLicenses();
    setLicenses(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this license?")) {
      await deleteLicense(id);
      loadLicenses();
    }
  };

  return (
    <div>
      <h2>Licenses</h2>
      <Link to="/licenses/add" className="btn btn-primary">Add License</Link>
      <table border="1" cellPadding="10" style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>License Number</th>
            <th>Issued Date</th>
            <th>Valid Till</th>
            <th>Revoked</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {licenses.map((l) => (
            <tr key={l.id}>
              <td>{l.id}</td>
              <td>{l.licenseNumber}</td>
              <td>{l.issuedDate}</td>
              <td>{l.validTill}</td>
              <td>{l.revoked ? "Yes" : "No"}</td>
              <td>
                <Link to={`/licenses/edit/${l.id}`}>Edit</Link>{" "}
                <button onClick={() => handleDelete(l.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LicenseList;
