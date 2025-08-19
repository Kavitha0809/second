import React, { useState } from "react";
import styles from "./EmployeeAndJustification.module.css";
import JustificationSelect from "./JustificationSelect.jsx";

const EmployeeAndJustification = ({ onEmployeeNameChange, onJustificationChange }) => {
  const [employeeName, setEmployeeName] = useState("");
  const [justification, setJustification] = useState("");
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
    setJustification(value);
    if (onJustificationChange) {
      onJustificationChange(value);
    }
  };

  return (
    <div className={styles.container}>
      {/* Left Section - Employee Name */}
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

      {/* Right Section - Justification For Nomination */}
      <div className={styles.rightSection}>
        <div className={styles.label}>Justification For Nomination</div>
        <div className={styles.inputContainer}>
          <JustificationSelect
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

export default EmployeeAndJustification;


