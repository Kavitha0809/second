import React, { useState } from "react";
import styles from "../../styles/SpotAwardForm.module.css";
import EmployeeAndJustification from "./EmployeeAndJustification.jsx";
import Confirm from "../Confirm.jsx";
import ViewPolicies from "./ViewPolicies.jsx";

const SpotAwardForm = ({ onSubmit }) => {
  const [employeeName, setEmployeeName] = useState("Enter Employee Name");
  const [justification, setJustification] = useState("test");

  const resetForm = () => {
    setEmployeeName("Enter Employee Name");
    setJustification("test");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onSubmit) {
      onSubmit({
        employeeName,
        justification,
      });
    }

    // Reset form after submission
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit} className={styles.rectangle}>
      <div className={styles.inner}>
        <EmployeeAndJustification
          employeeName={employeeName}
          justification={justification}
          onEmployeeNameChange={setEmployeeName}
          onJustificationChange={setJustification}
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, width: "100%" }}>
          <div style={{ marginTop: 28 }}>
            <ViewPolicies onClick={() => { /* open policies modal or link */ }} />
          </div>
          <div style={{ marginLeft: "auto" }}>
            <Confirm label="Submit" onClick={handleSubmit} />
          </div>
        </div>
      </div>
    </form>
  );
};

export default SpotAwardForm;


