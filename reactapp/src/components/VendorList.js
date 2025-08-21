import React, { useEffect, useState } from "react";
import { getVendors, deleteVendor } from "../services/vendorService";
import { Link } from "react-router-dom";

const VendorList = () => {
  const [vendors, setVendors] = useState([]);

  const loadVendors = () => {
    getVendors().then((data) => setVendors(data));
  };

  useEffect(() => {
    loadVendors();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this vendor?")) {
      deleteVendor(id).then(() => loadVendors());
    }
  };

  return (
    <div>
      <h2>Vendors</h2>
      <Link to="/vendors/add">Add Vendor</Link>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Cuisine Specialties</th>
            <th>Operating Region</th>
            <th>Menu Highlights</th>
            <th>Phone Number</th>
            <th>User ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((v) => (
            <tr key={v.id}>
              <td>{v.id}</td>
              <td>{v.name}</td>
              <td>{v.cuisineSpecialties}</td>
              <td>{v.operatingRegion}</td>
              <td>{v.menuHighlights}</td>
              <td>{v.phoneNumber}</td>
              <td>{v.userId}</td>
              <td>
                <Link to={`/vendors/edit/${v.id}`}>Edit</Link> |{" "}
                <button onClick={() => handleDelete(v.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VendorList;
