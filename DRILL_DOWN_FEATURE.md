# GL Exposure Detail View - Implementation Guide

## Overview

The drill-down functionality has been implemented to allow users to navigate from the **Top Financial Exposure** summary chart to a detailed view showing all GL accounts for a selected factor.

## How It Works

### User Flow

1. **Summary View**: User sees the dashboard with the Top Financial Exposure chart showing the highest exposure GL for each of 6 factors
2. **Click Action**: User clicks on a bar in the Top Financial Exposure chart
3. **Detail View**: The dashboard transitions to a full-screen detail view showing:
   - All GL accounts for the selected factor
   - A vertical bar chart with exposure values
   - The previously-selected GL account highlighted in bright red (#E50000)
   - Other GL accounts in darker red (#8B0000)
4. **Back Navigation**: User clicks "← Back to Summary" button to return to the summary dashboard

## Components

### 1. GLExposureDetail.js (NEW)
**Purpose**: Full-screen detail view component showing all GL accounts for a selected factor

**Key Features**:
- Displays vertical bar chart with all GL accounts for a factor
- Highlights the top exposure GL account with bright red (#E50000)
- Other GL accounts shown in darker red (#8B0000)
- Interactive tooltips on hover showing:
  - GL Account number
  - Exposure value
  - Metric name
  - "⭐ Top Exposure" indicator for the highlighted GL
- Back button to return to summary
- Loading indicator while fetching data
- Error handling with fallback messages
- Fully responsive (desktop, tablet, mobile)

**Data Flow**:
```
GLExposureDetail receives:
- factor: Factor name (e.g., "Vendor Concentration")
- glAccount: Top exposure GL account (e.g., "1003")
- exposureMetric: Metric column name (e.g., "Vendor_Spend_Cr")
- onBack: Callback function to return to summary

GLExposureDetail fetches:
- Full dataset from CSV using fetchFactorDataset()
- Sorts data by exposure metric (descending)
- Renders all GL accounts in chart
```

### 2. Dashboard.js (UPDATED)
**Changes**:
- Added `detailView` state to manage summary/detail view toggle
- Updated `handleDrillDown()` to check for `data.type === 'financialExposureFactor'` events
- When detected, stores factor info in `detailView` state and shows detail component
- Conditional rendering: shows either detail view OR summary dashboard based on `detailView` state
- Detail view accessible via `<GLExposureDetail>` component with props
- Back button callback `onBack={() => setDetailView(null)}` returns to summary

**Code Snippet**:
```javascript
const [detailView, setDetailView] = useState(null);

const handleDrillDown = (data) => {
  if (data.type === 'financialExposureFactor') {
    // Navigate to detail view with factor info
    setDetailView({
      factor: data.factor,
      glAccount: data.glAccount,
      exposureValue: data.exposureValue,
      exposureMetric: data.exposureMetric,
    });
  }
  // ... other drill-down handlers
};

// Conditional rendering
return (
  <div className={styles.dashboard}>
    {detailView && (
      <div className={styles.detailViewOverlay}>
        <GLExposureDetail
          factor={detailView.factor}
          glAccount={detailView.glAccount}
          exposureMetric={detailView.exposureMetric}
          onBack={() => setDetailView(null)}
        />
      </div>
    )}

    {!detailView && (
      // Summary dashboard content...
    )}
  </div>
);
```

### 3. TopFinancialExposure.js (UPDATED)
**Changes**:
- Updated click handler to pass `exposureMetric` in drill-down event
- This metric is used to sort/identify the correct column in the detail view dataset

```javascript
.on('click', (event, d) => {
  onDrillDown?.({
    type: 'financialExposureFactor',
    factor: d.factor,
    glAccount: d.glAccount,
    exposureValue: d.exposureValue,
    exposureMetric: d.exposureMetric,  // <-- NEW
  });
});
```

### 4. GLExposureDetail.module.css (NEW)
**Purpose**: Complete styling for the detail view component

**Key Styles**:
- `.detailPanel`: Main container with flex layout
- `.backButton`: Styled button with hover effects (#E50000 background, #E6F1FF text)
- `.chartContainer`: SVG container with proper sizing
- `.bar`: Bar chart styling with transitions and hover effects
- `.tooltip`: Positioned tooltip with dark background and blur effect
- `.loadingOverlay`: Spinner animation while loading
- Responsive breakpoints for mobile/tablet/desktop

### 5. Dashboard.module.css (UPDATED)
**New Addition**:
```css
.detailViewOverlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, #041125 0%, #071226 100%);
  z-index: 1000;
  overflow: auto;
  padding: 20px;
  animation: fadeIn 0.3s ease;
}
```

This creates a full-screen overlay that covers the summary dashboard with fade-in animation.

## Data Service Integration

The `dataService.js` already had the `fetchFactorDataset()` function which:
1. Takes a factor key (e.g., 'vendor_concentration')
2. Looks up the factor configuration
3. Fetches and parses the CSV file
4. Returns the full dataset (all GL accounts)

**Used by GLExposureDetail**:
```javascript
const result = await fetchFactorDataset(factorKey);
// Returns array of GL account records with all their data
```

## Factor Mapping

GLExposureDetail maps factor names to their data keys:
```javascript
const factorKeyMap = {
  'Vendor Concentration': 'vendor_concentration',
  'Transaction Frequency': 'transaction_frequency',
  'Manual Adjustments': 'large_manual_adjustments',
  'Long Tail GL Spend': 'long_tail_gl_spend',
  'Unauthorized Postings': 'unauthorized_postings',
  'Rare Vendor High Value': 'rare_vendor_high_value',
};
```

This allows the detail view to dynamically fetch the correct CSV file based on the factor name passed from the summary chart.

## User Experience

### Visual Design
- **Colors**: Maintains GradientDescentAI theme with #E6F1FF text and #E50000 highlights
- **Animations**: Smooth fade-in transition to detail view
- **Feedback**: Loading spinner, hover effects, tooltips with relevant data
- **Accessibility**: Back button clearly marked with arrow, high contrast colors

### Interactions
1. **Click on Bar**: Smooth transition to detail view
2. **Hover on Bars**: Tooltip appears with GL account details
3. **Back Button**: Quick return to summary with single click
4. **Responsive**: Works seamlessly on desktop, tablet, and mobile devices

## Testing Checklist

✅ Click on "Top Financial Exposure" bars → Detail view appears
✅ Detail view shows all GL accounts for selected factor
✅ Top exposure GL is highlighted in bright red
✅ Hover on bars → Tooltips appear with correct data
✅ "Back to Summary" button returns to dashboard
✅ No console errors or warnings
✅ Responsive design works on all screen sizes
✅ Loading spinner appears while fetching data
✅ Error messages display correctly if data fails to load

## File Structure

```
Company/
  src/
    components/
      Dashboard.js                 [UPDATED] - Detail view state management
      Dashboard.module.css         [UPDATED] - Detail view overlay styles
      TopFinancialExposure.js     [UPDATED] - Pass exposureMetric to drill-down
      GLExposureDetail.js         [NEW] - Full detail view component
      GLExposureDetail.module.css [NEW] - Detail view styling
    api/
      dataService.js              [UNCHANGED] - Already has fetchFactorDataset()
```

## Future Enhancements

Possible extensions to this feature:
1. **Drill-down to GL Details**: Further detail view showing transactions for a specific GL
2. **Export Data**: Download CSV of all GL accounts for a factor
3. **Time-Series Comparison**: See how GL exposures change over time
4. **Filtering**: Filter detail view by GL type, exposure range, etc.
5. **Analytics**: Add statistics (mean, median, percentiles) to detail view
6. **Drill-up**: From GL detail, return to factor detail, then to summary

## Technical Notes

- **State Management**: Uses React hooks (`useState`) for view state
- **Data Fetching**: Leverages existing `fetchFactorDataset()` from dataService
- **Memory Management**: D3 SVG properly cleaned up on component unmount
- **Error Handling**: Graceful fallbacks for missing data
- **Performance**: CSV caching prevents duplicate fetches
- **Styling**: CSS Modules for scoped styles, no style conflicts

