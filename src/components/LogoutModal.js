import React from "react";
import styles from "./LogoutModal.module.css";

const LogoutModal = ({ isOpen, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.logoutModal}>
      <div className={styles.logoutModalContent}>
        <h3>Confirm Logout</h3>
        <p>Are you sure you want to log out?</p>
        <div className={styles.logoutModalButtons}>
          <button className={styles.logoutCancelButton} onClick={onCancel}>
            Cancel
          </button>
          <button className={styles.logoutConfirmButton} onClick={onConfirm}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
