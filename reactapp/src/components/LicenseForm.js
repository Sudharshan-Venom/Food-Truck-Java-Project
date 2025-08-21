import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { saveLicense, getLicenseById } from "../services/licenseService";

const LicenseForm = () => {
  const [license, setLicense] = useState({
    licenseNumber: "",
    issuedDate: "",
    validTill: "",
    pdfUrl: "",
    applicationId: "",
    revoked: false,
    revokedReason: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const loadLicense = async () => {
      const data = await getLicenseById(id);
      setLicense(data);
    };

    if (id) {
      loadLicense();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLicense({
      ...license,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveLicense(license);
    navigate("/licenses");
  };

  return (
    <div>
      <h2>{id ? "Edit License" : "Add License"}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>License Number:</label>
          <input
            type="text"
            name="licenseNumber"
            value={license.licenseNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Issued Date:</label>
          <input
            type="date"
            name="issuedDate"
            value={license.issuedDate}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Valid Till:</label>
          <input
            type="date"
            name="validTill"
            value={license.validTill}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>PDF URL:</label>
          <input
            type="text"
            name="pdfUrl"
            value={license.pdfUrl}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Application ID:</label>
          <input
            type="number"
            name="applicationId"
            value={license.applicationId || ""}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              name="revoked"
              checked={license.revoked}
              onChange={handleChange}
            />
            Revoked
          </label>
        </div>

        {license.revoked && (
          <div>
            <label>Revoked Reason:</label>
            <input
              type="text"
              name="revokedReason"
              value={license.revokedReason}
              onChange={handleChange}
            />
          </div>
        )}

        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default LicenseForm;