# TopFinancialExposure Component - Integration Guide

## Quick Start

### 1. Component Location
```
src/components/TopFinancialExposure.js
src/components/TopFinancialExposure.module.css
```

### 2. Data Files Location
```
public/data/vendor_concentration.csv
public/data/transaction_frequency.csv
public/data/large_manual_adjustments.csv
public/data/long_tail_gl_spend.csv
public/data/unauthorized_postings.csv
public/data/rare_vendor_high_value.csv
```

### 3. Import in Dashboard
```javascript
import TopFinancialExposure from './TopFinancialExposure';
```

### 4. Render in Grid Layout
```javascript
<div className={styles.gridItem}>
  <TopFinancialExposure
    onAIExplain={() => handleAIExplain('Top Financial Exposure', context)}
    onDrillDown={handleDrillDown}
    onDataRefresh={handleDataRefresh}
  />
</div>
```

## How It Works

### Step 1: Component Initialization
- Component mounts and calls `fetchTopFinancialExposures()`
- Shows loading spinner while fetching CSV data

### Step 2: Data Loading
1. `loadCSVData(filename)` fetches each CSV from `/public/data/`
2. CSV parser converts text to array of objects
3. For each factor dataset:
   - Finds row with MAX exposure metric value
   - Extracts GL_Account, exposure value, metric name
   - Generates simulated risk score (60-95)

### Step 3: D3 Rendering
- Creates horizontal bar chart with:
  - Y-axis: Factor names
  - X-axis: Exposure amounts in ₹ Cr
  - Gradient bars (purple → cyan)
  - Value labels on bars
  - Interactive tooltips

### Step 4: User Interactions

#### Hover
```
→ Bar opacity changes
→ Drop-shadow enhances
→ Tooltip appears with details:
  - GL Account
  - Factor name
  - Exposure value & unit
  - Risk score
```

#### Click
```
→ onDrillDown() handler called
→ Data object:
  {
    type: 'financialExposureFactor',
    factor: 'Vendor Concentration',
    glAccount: '1003',
    exposureValue: 156.25
  }
→ Parent can switch to detailed GL view
```

#### Refresh Button (in PanelHeader)
```
→ Reloads all factor CSV files
→ Recomputes top exposures
→ Updates chart
```

## Customization

### Load Only Specific Factors
```javascript
<TopFinancialExposure
  factorKeys={['vendor_concentration', 'unauthorized_postings']}
  onAIExplain={handleExplain}
  onDrillDown={handleDrillDown}
/>
```

### Handle Drill-Down Events
```javascript
const handleDrillDown = (data) => {
  if (data.type === 'financialExposureFactor') {
    console.log('Drilling down to:', data.factor);
    console.log('GL Account:', data.glAccount);
    console.log('Exposure:', data.exposureValue);
    
    // Example: Switch to GL exposure view
    switchToGLExposureView(data.factor, data.glAccount);
  }
};
```

### Modify Chart Dimensions
Edit in component or pass as props:
```javascript
const containerWidth = containerRef.current.clientWidth; // Current: dynamic
const containerHeight = containerRef.current.clientHeight; // Current: dynamic
const margin = { top: 20, right: 40, bottom: 60, left: 200 }; // Customize here
```

### Change Colors/Styling
Edit `TopFinancialExposure.module.css`:
```css
.bar {
  filter: drop-shadow(0 4px 8px rgba(0, 212, 255, 0.2));
  /* Modify shadow color/intensity */
}

.axisLabel {
  fill: #00d4ff; /* Change axis label color */
  font-size: 12px;
}

.tooltip {
  background: rgba(4, 17, 37, 0.95); /* Change tooltip background */
}
```

## Adding New Factor Datasets

### 1. Create CSV File
Create `public/data/your_factor_name.csv`:
```csv
GL_Account,Metric_Name,Other_Field,Risk_Indicator
GL001,100.50,Data1,High
GL002,75.25,Data2,Medium
GL003,125.75,Data3,Critical
```

### 2. Add Factor Config
In `src/api/dataService.js`, add to `factorConfigs`:
```javascript
your_factor_name: {
  filename: 'your_factor_name.csv',
  label: 'Your Factor Display Name',
  exposureMetric: 'Metric_Name',       // Column name with exposure values
  glAccountField: 'GL_Account',
  additionalFields: ['Other_Field', 'Risk_Indicator'],
},
```

### 3. Include in Component
```javascript
<TopFinancialExposure
  factorKeys={[
    'vendor_concentration',
    'transaction_frequency',
    'your_factor_name',  // Add here
  ]}
/>
```

## Tooltip Customization

Current tooltip fields:
- Factor name
- GL Account
- Exposure value (formatted with unit)
- Exposure metric (column name)
- Risk score

To add more fields, edit tooltip rendering in component:
```javascript
{tooltipData && (
  <div>
    {/* Existing fields */}
    <div>
      <span>New Field:</span>
      <span>{tooltipData.someNewField}</span>
    </div>
  </div>
)}
```

And when creating tooltipData:
```javascript
setTooltipData({
  // ... existing
  someNewField: d.someNewField,
});
```

## Error Handling

### CSV Loading Fails
- Check file path: `/public/data/{filename}`
- Verify CSV format (comma-separated, headers in first row)
- Check browser console for specific error
- Component shows error message in chart area

### Data Parsing Errors
- Ensure numeric columns parse correctly
- Non-numeric values kept as strings
- Missing values become `undefined`

### Display Shows "No exposure data available"
- Verify CSV files exist
- Check that CSV has correct columns
- Ensure at least one data row with GL_Account

## Performance Tips

1. **CSV File Size**: Keep CSV files reasonably sized (< 10MB)
2. **Number of Factors**: Component handles 6+ factors efficiently
3. **Refresh Frequency**: Debounce refresh calls to avoid excessive loading
4. **Mobile**: Responsive design handles all screen sizes

## Testing the Component

### Verify Data Loading
```javascript
// In browser console
await fetchTopFinancialExposures();
// Should return array of 6 exposure objects
```

### Check CSV Parsing
```javascript
await loadCSVData('vendor_concentration.csv');
// Should return array of parsed rows
```

### Monitor D3 Rendering
- Open DevTools Elements tab
- Look for `<svg>` element in chart container
- Inspect bars for gradient fill `url(#barGradientHorizontal)`
- Check tooltip positioning on hover

## Browser DevTools Debugging

### Console Logs
```javascript
// Component logs these:
console.error('Error loading financial exposures:', error)
console.error('Error loading CSV', error)
```

### React DevTools
- Check state: `data`, `isLoading`, `error`, `tooltipData`
- Verify props are passed correctly
- Monitor re-renders

### Network Tab
- Should see GET requests to `/data/*.csv`
- Verify 200 responses for CSV files
- Check response time (should be quick)

## Accessibility

### Keyboard Navigation
- Currently tooltip shows on hover only
- Consider adding keyboard support for accessibility

### Screen Readers
- Add ARIA labels to chart elements
- Describe bars, values, and interactions

Example enhancement:
```javascript
.attr('role', 'img')
.attr('aria-label', `${d.factor}: ₹${d.exposureValue} Cr exposure, GL ${d.glAccount}`)
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Chart doesn't appear | Check CSS is imported, container has dimensions |
| No bars visible | Verify CSV files exist and have GL_Account column |
| Tooltip not showing | Check container has proper ref, position calculation |
| Data not updating | Verify refresh handler is called, CSV files are fresh |
| Slow rendering | Check CSV file sizes, consider pagination |

## Related Components

- **PanelHeader**: Provides title, AI explain button, refresh button
- **Tooltip**: Custom tooltip component (inline in TopFinancialExposure)
- **Dashboard**: Parent component managing grid layout
- **dataService**: CSV loading and data derivation logic

## Dependencies

- `React 18.2.0+`
- `D3.js 7.8.5+`
- CSS Modules support

Install if needed:
```bash
npm install d3 --save
```

## Production Checklist

- [ ] CSV files deployed to `/public/data/`
- [ ] All factor configs added to dataService
- [ ] Component imported in Dashboard
- [ ] Grid layout dimensions tested on target screens
- [ ] Tooltips test on mobile (touch-friendly)
- [ ] Error states tested (missing CSV, parse errors)
- [ ] Drill-down handler implemented in parent
- [ ] AI explain handler implemented
- [ ] Refresh handler tested
- [ ] Theme colors verified with design team
