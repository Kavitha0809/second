import React, { useState } from "react";
import styles from "./EmployeeDetails.module.css";
import JustificationDropdown from "./JustificationDropdown.jsx";

const EmployeeDetails = ({ onEmployeeNameChange, onJustificationChange }) => {
  const [employeeName, setEmployeeName] = useState("");
  const [showError, setShowError] = useState(false);

  const handleEmployeeNameChange = (e) => {
    const value = e.target.value;
    setEmployeeName(value);
    if (onEmployeeNameChange) {
      onEmployeeNameChange(value);
    }
    if (value.trim()) {
      setShowError(false);
    }
  };

  const handleJustificationChange = (value) => {
    if (onJustificationChange) {
      onJustificationChange(value);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.leftSection}>
        <div className={styles.label}>Employee Name</div>
        <div className={styles.inputContainer}>
          <div className={styles.inputFrame}>
            <input
              className={styles.input}
              type="text"
              placeholder="Chandra Sekhar Mudhragiri Guru"
              value={employeeName}
              onChange={handleEmployeeNameChange}
              aria-label="Employee Name"
            />
          </div>
        </div>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.label}>Justification For Nomination</div>
        <div className={styles.inputContainer}>
          <JustificationDropdown
            onSelectionChange={handleJustificationChange}
            options={["Test", "Outstanding Performance", "Innovation", "Leadership", "Team Collaboration"]}
          />
        </div>
        <div className={`${styles.errorMessage} ${showError ? styles.visible : ""}`}>
          please fill the field
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;

