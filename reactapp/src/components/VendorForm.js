import React, { useEffect, useState } from "react";
import { createVendor, updateVendor, getVendorById } from "../services/vendorService";
import { useNavigate, useParams } from "react-router-dom";

const VendorForm = () => {
  const [vendor, setVendor] = useState({
    name: "",
    cuisineSpecialties: "",
    operatingRegion: "",
    menuHighlights: "",
    phoneNumber: "",
    userId: ""
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getVendorById(id).then((data) => setVendor(data));
    }
  }, [id]);

  const handleChange = (e) => {
    setVendor({ ...vendor, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      updateVendor(id, vendor).then(() => navigate("/vendors"));
    } else {
      createVendor(vendor).then(() => navigate("/vendors"));
    }
  };

  return (
    <div>
      <h2>{id ? "Edit Vendor" : "Add Vendor"}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            name="name"
            value={vendor.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Cuisine Specialties:</label>
          <input
            name="cuisineSpecialties"
            value={vendor.cuisineSpecialties}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Operating Region:</label>
          <input
            name="operatingRegion"
            value={vendor.operatingRegion}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Menu Highlights:</label>
          <input
            name="menuHighlights"
            value={vendor.menuHighlights}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Phone Number:</label>
          <input
            name="phoneNumber"
            value={vendor.phoneNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>User ID:</label>
          <input
            type="number"
            name="userId"
            value={vendor.userId}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Save Vendor</button>
      </form>
    </div>
  );
};

export default VendorForm;
