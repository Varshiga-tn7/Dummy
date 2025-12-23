# TopFinancialExposure Component

## Overview

`TopFinancialExposure` is a reusable React component that renders a **horizontal bar chart** using D3.js to visualize the top financial exposure for each risk factor. It dynamically derives exposure values from multiple GL-level factor datasets (CSV files).

## Key Features

### 1. **Dynamic Data Derivation**
- Loads factor datasets from CSV files (vendor concentration, transaction frequency, manual adjustments, etc.)
- Automatically identifies the GL Account with maximum exposure for each factor
- Derives a clean dataset with one bar per risk factor
- Dynamically recomputes whenever factor datasets change

### 2. **Horizontal Bar Chart Rendering**
- Y-axis: Risk factor names
- X-axis: Financial exposure amounts (₹ Cr)
- One bar per factor with gradient styling (purple → cyan)
- Value labels on each bar showing exposure with unit
- Interactive hover and click behaviors

### 3. **Comprehensive Tooltips**
- Displays on hover near cursor (constrained within chart bounds)
- Shows: GL Account, Factor Name, Exposure Value with Unit, Exposure Metric, Risk Score
- Styled with dark background and neon accents matching GradientDescentAI theme

### 4. **Drill-Down Interactions**
- Click a bar to trigger drill-down to full GL exposure data for that factor
- Passes factor name, GL Account, and exposure value to parent handler
- Supports switching to detailed GL exposure chart with highlighting

### 5. **Theme Integration**
- Dark background with gradient accents (deep blue #041125 to medium blue #071226)
- Neon cyan (#00d4ff) and purple (#9d4edd) accent colors
- Rounded corners (border-radius: 16px)
- Backdrop blur effects
- Smooth animations and transitions

## Component Props

```javascript
<TopFinancialExposure
  onAIExplain={function}      // Handler for AI explanation button
  onDrillDown={function}      // Handler for bar click (factor drill-down)
  onDataRefresh={function}    // Handler when data is refreshed
  factorKeys={Array}          // Optional: array of factor keys to load
                              // Default: all 6 factors
/>
```

### Factor Keys (Default Load All)

```javascript
[
  'vendor_concentration',      // Vendor_Spend_Cr metric
  'transaction_frequency',     // Frequency metric
  'large_manual_adjustments',  // Spend_Cr metric
  'long_tail_gl_spend',        // Spend_Cr metric
  'unauthorized_postings',     // Unauthorized_Txn_Count metric
  'rare_vendor_high_value',    // Transaction_Value_Cr metric
]
```

## Data Flow

### CSV Dataset Structure

Each factor dataset (CSV) contains:
- **GL_Account**: General Ledger account identifier
- **Exposure Metric**: Factor-specific value (e.g., Vendor_Spend_Cr, Frequency, Unauthorized_Txn_Count)
- **Additional Fields**: Supporting data (vendor info, account description, risk indicators, etc.)

Example - vendor_concentration.csv:
```csv
GL_Account,Vendor_ID,Vendor_Name,Vendor_Spend_Cr,Risk_Indicator
1001,V001,Rajesh Electronics,125.50,High
1002,V002,Kumar Manufacturing,89.75,Medium
1003,V003,Sharma Textiles,156.25,Critical
```

### Derived Dataset

For each factor, the component:

1. Loads the CSV data from `/public/data/{filename}`
2. Finds the record with maximum exposure metric value
3. Extracts: GL_Account, Exposure Value, Factor Name, Unit
4. Generates estimated risk score (60-95 range)

Result per factor:
```javascript
{
  factor: "Vendor Concentration",
  glAccount: "1003",
  exposureValue: 156.25,
  exposureMetric: "Vendor_Spend_Cr",
  unit: "Cr",
  riskScore: 78,
  // ... plus all CSV row fields
}
```

## D3.js Implementation Details

### Scales
- **X-Scale (Linear)**: Domain from 0 to max exposure value
- **Y-Scale (Band)**: Each factor gets a band on the Y-axis with padding

### Visual Elements
- **Bars**: Gradient fill (purple to cyan) with drop-shadow filter
- **Grid Lines**: Subtle dotted lines for X-axis values
- **Axes**: Labeled with proper formatting (₹ Cr currency)
- **Labels**: Exposure values displayed on bar ends

### Interactions
```javascript
// Hover: Show tooltip, increase opacity, enhance shadow
.on('mouseenter', ...)

// Leave: Restore opacity, hide tooltip
.on('mouseleave', ...)

// Click: Trigger drill-down handler
.on('click', ...)
```

## CSS Classes

### Main Styles (TopFinancialExposure.module.css)

```css
.panel              // Main container with gradient background
.chartContainer     // SVG wrapper with fixed dimensions
.bar               // D3 bar elements with hover effects
.axis              // Axis styling (color, font, opacity)
.axisLabel         // Axis label text styling
.gridLine          // Grid line styling
.tooltip           // Tooltip positioning and styling
.loadingOverlay    // Loading state overlay
.errorMessage      // Error state message
```

### Responsive Breakpoints
- **Desktop**: Full size with 16px padding
- **Tablet (≤768px)**: Reduced font sizes and height
- **Mobile (≤480px)**: Minimal padding, smaller font, min-height 200px

## Usage Example

### Basic Integration in Dashboard

```javascript
import TopFinancialExposure from './components/TopFinancialExposure';

function Dashboard() {
  const handleDrillDown = (data) => {
    console.log('Drill-down for factor:', data.factor);
    // Switch to full GL exposure chart for this factor
  };

  return (
    <TopFinancialExposure
      onAIExplain={() => openAIChat('Explain this chart')}
      onDrillDown={handleDrillDown}
      onDataRefresh={(data) => console.log('Data refreshed:', data)}
    />
  );
}
```

### Custom Factor Subset

```javascript
// Load only specific factors
<TopFinancialExposure
  factorKeys={['vendor_concentration', 'unauthorized_postings']}
  onDrillDown={handleDrillDown}
  onAIExplain={handleExplain}
/>
```

## API Integration (dataService.js)

### Functions Used

```javascript
// Load and parse CSV files
loadCSVData(filename)
// Returns: Array of objects parsed from CSV

// Fetch top exposures across all/selected factors
fetchTopFinancialExposures(factorKeys)
// Returns: Array of {factor, glAccount, exposureValue, riskScore, ...}

// Load full dataset for a factor (for drill-down)
fetchFactorDataset(factorKey)
// Returns: Array of all records in that factor's CSV
```

## File Structure

```
Company/
├── public/data/
│   ├── vendor_concentration.csv
│   ├── transaction_frequency.csv
│   ├── large_manual_adjustments.csv
│   ├── long_tail_gl_spend.csv
│   ├── unauthorized_postings.csv
│   └── rare_vendor_high_value.csv
├── src/
│   ├── api/
│   │   └── dataService.js (enhanced)
│   ├── components/
│   │   ├── TopFinancialExposure.js
│   │   ├── TopFinancialExposure.module.css
│   │   └── Dashboard.js (updated)
```

## Tooltip Display

The tooltip shows inside chart bounds with the following information:

```
┌─────────────────────────────┐
│ Factor: Vendor Concentration│
│ GL Account: GL 1003         │
│ Exposure: 156.25 Cr         │
│ Metric: Vendor_Spend_Cr     │
│ Risk Score: 78              │
└─────────────────────────────┘
```

Color scheme:
- **Labels**: Purple (#9d4edd)
- **Values**: Cyan (#00d4ff)
- **Amount**: Lime (#39ff14)
- **Risk Score**: Orange (#ff6b35)

## Error Handling

- **CSV Loading Errors**: Displays error message in chart area
- **Missing Data**: Filters out null/invalid records
- **Invalid Factor Keys**: Logs warning and skips unknown factors
- **Network Failures**: Shows user-friendly error message with retry option (refresh button)

## Performance Considerations

- **SVG Rendering**: Optimized with viewBox for responsive sizing
- **Data Parsing**: CSV parsing done client-side with memoization
- **D3 Bindings**: Efficient data joins with minimal DOM manipulation
- **Loading States**: Shows spinner overlay without blocking UI

## Browser Support

- Modern browsers supporting ES6, D3.js 7+, and CSS Grid
- Mobile-responsive with touch-friendly tooltip areas
- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## Future Enhancements

1. **Animated Bar Growth**: Transitions when data updates
2. **Custom Units**: Support different currency and count units
3. **Sorting**: Interactive sorting by exposure value or factor name
4. **Export**: Download chart as PNG or SVG
5. **Configurability**: Font sizes, colors, margins via props
6. **Comparison Mode**: Compare factor exposures across time periods
7. **Confidence Intervals**: Display uncertainty bands on bars
