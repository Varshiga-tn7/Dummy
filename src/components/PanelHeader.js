import React from 'react';
import styles from './PanelHeader.module.css';
import { colors } from '../styles/theme';

const PanelHeader = ({
  title,
  onAIExplain,
  onRefresh,
  onDrillDown,
  isLoading = false,
}) => {
  return (
    <div className={styles.panelHeader}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.iconContainer}>
        <button
          className={styles.iconButton}
          onClick={onAIExplain}
          title="AI Explain - Opens chatbot modal"
          aria-label="AI Explain"
        >
          <span className={styles.icon}>🤖</span>
        </button>
        <button
          className={`${styles.iconButton} ${isLoading ? styles.loading : ''}`}
          onClick={onRefresh}
          title="Refresh data"
          aria-label="Refresh"
          disabled={isLoading}
        >
          <span className={styles.icon}>🔄</span>
        </button>
        <button
          className={styles.iconButton}
          onClick={onDrillDown}
          title="Drill-down navigation"
          aria-label="Drill-down"
        >
          <span className={styles.icon}>➜</span>
        </button>
      </div>
    </div>
  );
};

export default PanelHeader;
