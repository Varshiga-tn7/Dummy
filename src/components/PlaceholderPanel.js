import React, { useState } from 'react';
import PanelHeader from './PanelHeader';
import styles from './PlaceholderPanel.module.css';

const PlaceholderPanel = ({
  onAIExplain,
  onDrillDown,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className={styles.panel}>
      <PanelHeader
        title="Control Concentration Risk"
        onAIExplain={onAIExplain}
        onRefresh={handleRefresh}
        onDrillDown={() => onDrillDown?.({ type: 'placeholder', data: {} })}
        isLoading={isLoading}
      />

      <div className={styles.placeholderContent}>
        <div className={styles.iconWrapper}>
          <span className={styles.icon}>🔐</span>
        </div>
        <h3 className={styles.title}>Control Concentration Risk</h3>
        <p className={styles.description}>
          Advanced risk concentration analysis and mitigation strategies coming soon. This component will help identify and manage vendor, customer, and asset concentration risks.
        </p>
        <div className={styles.features}>
          <div className={styles.feature}>
            <span>📊</span>
            <span>Concentration Analytics</span>
          </div>
          <div className={styles.feature}>
            <span>⚠️</span>
            <span>Risk Alerts</span>
          </div>
          <div className={styles.feature}>
            <span>📈</span>
            <span>Mitigation Tracking</span>
          </div>
        </div>
        <button className={styles.notifyButton} onClick={() => alert('Notification preferences coming soon!')}>
          Get Notified When Available
        </button>
      </div>
    </div>
  );
};

export default PlaceholderPanel;
