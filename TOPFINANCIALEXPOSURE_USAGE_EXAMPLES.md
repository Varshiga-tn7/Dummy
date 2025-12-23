# TopFinancialExposure Component - Usage Examples

## Basic Import & Usage

### Minimal Implementation
```javascript
import TopFinancialExposure from './components/TopFinancialExposure';

export default function Dashboard() {
  return (
    <TopFinancialExposure
      onAIExplain={() => console.log('AI Explain')}
      onDrillDown={(data) => console.log('Drill down:', data)}
      onDataRefresh={(data) => console.log('Data refreshed:', data)}
    />
  );
}
```

### Full Implementation (With Event Handlers)
```javascript
import React, { useState } from 'react';
import TopFinancialExposure from './components/TopFinancialExposure';
import styles from './Dashboard.module.css';

const Dashboard = ({ onLogout }) => {
  const [selectedFactor, setSelectedFactor] = useState(null);
  const [selectedGLAccount, setSelectedGLAccount] = useState(null);
  const [view, setView] = useState('summary'); // 'summary' or 'detail'

  const handleAIExplain = (context) => {
    // Open chatbot with context
    openChatbot({
      title: 'Top Financial Exposure',
      context: context,
    });
  };

  const handleDrillDown = (data) => {
    // Handle drill-down to GL detail view
    if (data.type === 'financialExposureFactor') {
      setSelectedFactor(data.factor);
      setSelectedGLAccount(data.glAccount);
      setView('detail');
      
      console.log('Drilling down to:', {
        factor: data.factor,
        glAccount: data.glAccount,
        exposure: data.exposureValue,
      });
    }
  };

  const handleDataRefresh = (freshData) => {
    // Update any dependent UI
    console.log('Fresh data received:', freshData);
  };

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>SAP Financial Intelligence Platform</h1>
      </header>

      <div className={styles.gridContainer}>
        {/* Bottom Left - TopFinancialExposure Chart */}
        <div className={styles.gridItem}>
          {view === 'summary' && (
            <TopFinancialExposure
              onAIExplain={() => handleAIExplain('Analyze GL-level exposures')}
              onDrillDown={handleDrillDown}
              onDataRefresh={handleDataRefresh}
            />
          )}
          
          {view === 'detail' && (
            <DetailGLExposureChart
              factor={selectedFactor}
              glAccount={selectedGLAccount}
              onBack={() => setView('summary')}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
```

---

## Customization Examples

### 1. Load Specific Factors Only
```javascript
// Load only vendor-related and authorization risks
<TopFinancialExposure
  factorKeys={[
    'vendor_concentration',
    'unauthorized_postings',
    'rare_vendor_high_value',
  ]}
  onAIExplain={handleExplain}
  onDrillDown={handleDrillDown}
/>
```

### 2. Custom Event Handling
```javascript
const handleDrillDown = (data) => {
  const {
    type,
    factor,
    glAccount,
    exposureValue,
  } = data;

  if (type === 'financialExposureFactor') {
    // Log analytics
    analyticsService.trackDrillDown({
      component: 'TopFinancialExposure',
      factor,
      glAccount,
      exposureValue,
      timestamp: new Date(),
    });

    // Navigate to detail view
    navigate(`/gl-details/${glAccount}`, {
      state: { factor, exposure: exposureValue },
    });

    // Show notification
    toast.info(`Viewing ${factor} exposure for GL ${glAccount}`);
  }
};
```

### 3. Handling Data Refresh
```javascript
const handleDataRefresh = (freshData) => {
  // Example: freshData is array of 6 exposure objects
  console.log('Exposures by factor:', freshData);
  
  freshData.forEach(exposure => {
    console.log(`${exposure.factor}: GL ${exposure.glAccount} = ${exposure.exposureValue} ${exposure.unit}`);
  });

  // Update state with fresh data
  setExposures(freshData);

  // Trigger dependent updates
  updateRiskSummary(freshData);
  refreshComplianceReport(freshData);
};
```

### 4. Combined Integration with Other Panels
```javascript
import TopFinancialExposure from './TopFinancialExposure';
import RiskReviewTable from './RiskReviewTable';
import BubbleChart from './BubbleChart';
import PlaceholderPanel from './PlaceholderPanel';

export default function Dashboard() {
  const [allExposures, setAllExposures] = useState([]);

  return (
    <div className={styles.gridContainer}>
      {/* Top Left */}
      <RiskReviewTable
        onDrillDown={handleDrillDown}
        exposures={allExposures}
      />

      {/* Top Right */}
      <BubbleChart
        onDrillDown={handleDrillDown}
        exposures={allExposures}
      />

      {/* Bottom Left - TopFinancialExposure */}
      <TopFinancialExposure
        onAIExplain={handleAIExplain}
        onDrillDown={handleDrillDown}
        onDataRefresh={(data) => setAllExposures(data)}
      />

      {/* Bottom Right */}
      <PlaceholderPanel
        onDrillDown={handleDrillDown}
        exposures={allExposures}
      />
    </div>
  );
}
```

---

## API Integration Examples

### Using with Redux
```javascript
import { useDispatch, useSelector } from 'react-redux';
import { setExposures, setSelectedFactor } from './slice/exposureSlice';

function Dashboard() {
  const dispatch = useDispatch();
  const exposures = useSelector(state => state.exposure.data);

  const handleDrillDown = (data) => {
    dispatch(setSelectedFactor({
      factor: data.factor,
      glAccount: data.glAccount,
      exposure: data.exposureValue,
    }));
  };

  return (
    <TopFinancialExposure
      onDrillDown={handleDrillDown}
      onDataRefresh={(data) => dispatch(setExposures(data))}
      onAIExplain={handleExplain}
    />
  );
}
```

### Using with Context API
```javascript
import { useContext } from 'react';
import { DashboardContext } from './context/DashboardContext';

function Dashboard() {
  const { setSelectedExposure, refreshExposureData } = useContext(DashboardContext);

  const handleDrillDown = (data) => {
    setSelectedExposure({
      ...data,
      viewMode: 'detail',
      timestamp: new Date(),
    });
  };

  return (
    <TopFinancialExposure
      onDrillDown={handleDrillDown}
      onDataRefresh={(data) => refreshExposureData(data)}
      onAIExplain={handleExplain}
    />
  );
}
```

---

## Data Manipulation Examples

### 1. Filter Exposures by Risk Score
```javascript
const handleDrillDown = (data) => {
  // Only allow drill-down for high-risk items (score > 70)
  if (data.riskScore > 70) {
    navigateToDetail(data);
  } else {
    alert(`Risk score (${data.riskScore}) below threshold for drill-down`);
  }
};
```

### 2. Track Exposure Trends
```javascript
const exposureHistory = [];

const handleDataRefresh = (freshData) => {
  const timestamp = new Date();
  
  exposureHistory.push({
    timestamp,
    exposures: freshData,
  });

  // Keep last 10 refreshes
  if (exposureHistory.length > 10) {
    exposureHistory.shift();
  }

  // Calculate trends
  const trends = calculateTrends(exposureHistory);
  console.log('Exposure trends:', trends);
};
```

### 3. Conditional Rendering Based on Data
```javascript
function Dashboard() {
  const [exposures, setExposures] = useState([]);
  const [criticalExposures, setCriticalExposures] = useState([]);

  const handleDataRefresh = (freshData) => {
    setExposures(freshData);

    // Identify critical exposures
    const critical = freshData.filter(
      e => e.exposureValue > 500 || e.riskScore > 80
    );
    setCriticalExposures(critical);

    // Show alert if critical
    if (critical.length > 0) {
      alert(`⚠️ ${critical.length} critical exposures detected!`);
    }
  };

  return (
    <>
      {criticalExposures.length > 0 && (
        <div className="alert alert-danger">
          {critical.length} critical exposures require attention
        </div>
      )}

      <TopFinancialExposure
        onDataRefresh={handleDataRefresh}
        // ... other props
      />
    </>
  );
}
```

---

## Advanced Use Cases

### 1. Real-time Data Updates
```javascript
function Dashboard() {
  useEffect(() => {
    // Poll for fresh data every 5 minutes
    const interval = setInterval(() => {
      const refreshBtn = document.querySelector('[data-refresh="true"]');
      if (refreshBtn) refreshBtn.click();
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return <TopFinancialExposure {...props} />;
}
```

### 2. Export Data on Drill-Down
```javascript
const handleDrillDown = async (data) => {
  // Fetch full dataset for this factor
  const fullDataset = await fetchFactorDataset(data.factor);

  // Create export file
  const csv = convertToCSV(fullDataset);
  downloadFile(csv, `${data.factor}_${data.glAccount}.csv`);

  // Navigate to detail
  navigate(`/gl-detail/${data.glAccount}`);
};
```

### 3. Multi-factor Comparison
```javascript
function Dashboard() {
  const [selectedFactors, setSelectedFactors] = useState([]);

  const handleDrillDown = (data) => {
    setSelectedFactors(prev => [...prev, data.factor]);
  };

  return (
    <>
      <TopFinancialExposure
        onDrillDown={handleDrillDown}
        {...props}
      />

      {selectedFactors.length > 0 && (
        <FactorComparisonChart
          factors={selectedFactors}
          onRemove={(factor) => 
            setSelectedFactors(prev => prev.filter(f => f !== factor))
          }
        />
      )}
    </>
  );
}
```

### 4. Drill-down with Animation
```javascript
const handleDrillDown = (data) => {
  // Add animation class
  const panel = document.querySelector('[data-panel="exposure"]');
  panel.classList.add('fade-out');

  // Navigate after animation
  setTimeout(() => {
    navigate(`/gl-details/${data.glAccount}`, {
      state: { factor: data.factor },
    });
  }, 300);
};
```

### 5. Toast Notifications
```javascript
import { toast } from 'react-toastify';

const handleDrillDown = (data) => {
  toast.info(
    `Opening ${data.factor} for GL Account ${data.glAccount}`,
    { autoClose: 2000 }
  );
  navigate(`/gl-details/${data.glAccount}`);
};

const handleDataRefresh = (data) => {
  toast.success('Exposure data refreshed', { autoClose: 1500 });
};
```

---

## Component Props Deep Dive

### onAIExplain Callback
```javascript
<TopFinancialExposure
  onAIExplain={() => {
    // Called when user clicks AI Explain button
    // Typically opens a chatbot modal with context
    openChatbot({
      title: 'Top Financial Exposure by Risk Factor',
      context: 'Explain the top financial exposures derived from GL-level factor datasets',
    });
  }}
/>
```

### onDrillDown Callback
```javascript
<TopFinancialExposure
  onDrillDown={(data) => {
    // Called when user clicks a bar
    // data structure:
    // {
    //   type: 'financialExposureFactor',
    //   factor: 'Vendor Concentration',
    //   glAccount: '1003',
    //   exposureValue: 156.25
    // }
  }}
/>
```

### onDataRefresh Callback
```javascript
<TopFinancialExposure
  onDataRefresh={(data) => {
    // Called when data is loaded/refreshed
    // data is array of 6 (or custom) exposure objects:
    // [
    //   {
    //     factor: 'Vendor Concentration',
    //     glAccount: '1003',
    //     exposureValue: 156.25,
    //     exposureMetric: 'Vendor_Spend_Cr',
    //     unit: 'Cr',
    //     riskScore: 78,
    //     // ... other fields from CSV
    //   },
    //   // ... more factors
    // ]
  }}
/>
```

### factorKeys Prop (Optional)
```javascript
// Default: Load all 6 factors
<TopFinancialExposure {...props} />

// Custom: Load subset
<TopFinancialExposure
  factorKeys={[
    'vendor_concentration',
    'unauthorized_postings',
  ]}
  {...props}
/>

// All available factors:
// - 'vendor_concentration'
// - 'transaction_frequency'
// - 'large_manual_adjustments'
// - 'long_tail_gl_spend'
// - 'unauthorized_postings'
// - 'rare_vendor_high_value'
```

---

## Testing Examples

### Unit Test
```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import TopFinancialExposure from './TopFinancialExposure';

describe('TopFinancialExposure', () => {
  it('renders chart without crashing', () => {
    render(
      <TopFinancialExposure
        onAIExplain={() => {}}
        onDrillDown={() => {}}
        onDataRefresh={() => {}}
      />
    );
    expect(screen.getByText(/Top Financial Exposure/i)).toBeInTheDocument();
  });

  it('handles bar click', () => {
    const handleDrillDown = jest.fn();
    render(
      <TopFinancialExposure
        onDrillDown={handleDrillDown}
        onAIExplain={() => {}}
        onDataRefresh={() => {}}
      />
    );

    const bar = screen.getByRole('img', { name: /exposure/i });
    fireEvent.click(bar);
    expect(handleDrillDown).toHaveBeenCalled();
  });
});
```

### Integration Test
```javascript
describe('Dashboard with TopFinancialExposure', () => {
  it('shows tooltip on bar hover', async () => {
    const { getByText } = render(<Dashboard />);
    const bar = getByText(/Vendor Concentration/i);

    fireEvent.mouseEnter(bar);
    
    expect(getByText(/GL Account/i)).toBeInTheDocument();
    expect(getByText(/Risk Score/i)).toBeInTheDocument();
  });
});
```

---

This examples file covers various real-world usage scenarios for the TopFinancialExposure component.
