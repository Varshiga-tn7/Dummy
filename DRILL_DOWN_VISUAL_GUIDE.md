# Drill-Down Feature - Visual User Guide

## Summary View → Detail View Journey

### STEP 1: Summary Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│  SAP Financial Intelligence Platform - Summary Dashboard    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Top Financial Exposure by Risk Factor                      │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                                        ← CLICK HERE    │  │
│  │ Vendor Concentration        [█████████████  156.25 Cr]   │
│  │ Transaction Frequency      [████████  567]               │
│  │ Manual Adjustments         [██████████  234.75 Cr]       │
│  │ Long Tail GL Spend         [█████████  198.75 Cr]        │
│  │ Unauthorized Postings      [████████  67]                │
│  │ Rare Vendor High Value     [███████████████  678.45 Cr]  │
│  └───────────────────────────────────────────────────────┘  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### STEP 2: Detail View (After Click)
```
┌─────────────────────────────────────────────────────────────────┐
│ Vendor Concentration - All GL Accounts         ← Back to Summary │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Exposure Chart (Vertical Bars)                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                                                           │  │
│  │  GL 1003 [██████ 156.25]  ← HIGHLIGHTED (Top Exposure)  │  │
│  │  GL 1001 [████████ 145.80]                               │  │
│  │  GL 1002 [██████ 134.50]                                 │  │
│  │  GL 1004 [███████ 128.00]                                │  │
│  │  GL 1005 [█████ 98.25]                                   │  │
│  │  GL 1006 [████ 87.50]                                    │  │
│  │  GL 1007 [███ 76.00]                                     │  │
│  │  GL 1008 [██ 54.25]                                      │  │
│  │          │ Exposure Value (Cr)                           │  │
│  │                                                           │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ON HOVER: Shows tooltip with GL details                        │
│  ┌─────────────────────────┐                                    │
│  │ GL Account: GL 1003     │                                    │
│  │ Exposure: 156.25        │                                    │
│  │ Metric: Vendor_Spend_Cr │                                    │
│  │ ⭐ Top Exposure         │                                    │
│  └─────────────────────────┘                                    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Color Scheme

### Summary View (Top Financial Exposure)
```
┌──────────────────────────────────────┐
│ Bar Colors                           │
├──────────────────────────────────────┤
│ All bars:        #E50000 (Bright Red)│
│ Text:            #E6F1FF (Light Blue)│
│ Background:      #021125 (Dark Blue) │
│ Hover opacity:   0.8                 │
└──────────────────────────────────────┘
```

### Detail View (GL Exposure Detail)
```
┌──────────────────────────────────────┐
│ Bar Colors                           │
├──────────────────────────────────────┤
│ Top GL bar:      #E50000 (Bright Red)│
│ Other GL bars:   #8B0000 (Dark Red)  │
│ Text:            #E6F1FF (Light Blue)│
│ Background:      #021125 (Dark Blue) │
│ Tooltip border:  #E50000 (Bright Red)│
│ Tooltip bg:      rgba(4,17,37, 0.95)│
│ Back button:     #E50000 background  │
│ Back hover:      #8B0000 background  │
└──────────────────────────────────────┘
```

## Interactive Elements

### Summary View Interactions
```
TOP FINANCIAL EXPOSURE CHART
├─ Hover on Bar
│  └─ Tooltip appears with:
│     ├─ Factor name
│     ├─ GL Account
│     ├─ Exposure value
│     ├─ Metric name
│     └─ Risk score
│
├─ Click on Bar
│  └─ Navigate to Detail View with factor data
│
└─ Click "Refresh"
   └─ Reload factor data
```

### Detail View Interactions
```
GL EXPOSURE DETAIL CHART
├─ Hover on Bar
│  └─ Tooltip appears with:
│     ├─ GL Account
│     ├─ Exposure value
│     ├─ Metric name
│     └─ "⭐ Top Exposure" (if highlighted GL)
│
├─ Click "← Back to Summary"
│  └─ Return to summary dashboard
│
└─ Click "Refresh"
   └─ Reload GL data for factor
```

## Drill-Down Data Flow

```
User Clicks Bar in Summary
         ↓
TopFinancialExposure triggers onDrillDown()
         ↓
Pass drill-down event:
{
  type: 'financialExposureFactor',
  factor: 'Vendor Concentration',
  glAccount: '1003',
  exposureValue: 156.25,
  exposureMetric: 'Vendor_Spend_Cr'
}
         ↓
Dashboard.handleDrillDown() receives event
         ↓
Check: data.type === 'financialExposureFactor'? YES
         ↓
setDetailView({
  factor: 'Vendor Concentration',
  glAccount: '1003',
  exposureValue: 156.25,
  exposureMetric: 'Vendor_Spend_Cr'
})
         ↓
Dashboard renders GLExposureDetail overlay
         ↓
GLExposureDetail mounts
         ↓
Fetch full dataset via fetchFactorDataset('vendor_concentration')
         ↓
Load CSV data from public/data/vendor_concentration.csv
         ↓
Sort by 'Vendor_Spend_Cr' (descending)
         ↓
Render vertical bar chart with all GL accounts
         ↓
Highlight GL 1003 with bright red (#E50000)
         ↓
Display other GLs with dark red (#8B0000)
         ↓
Ready for user interaction (hover, click, etc.)
```

## 6 Factor Datasets

When you click different bars in the summary, each loads its own CSV:

```
1. Vendor Concentration
   └─ CSV: vendor_concentration.csv
      └─ Metric: Vendor_Spend_Cr
      └─ Top GL: 1003 (156.25 Cr)
      └─ Shows: Vendor spending concentration

2. Transaction Frequency
   └─ CSV: transaction_frequency.csv
      └─ Metric: Frequency
      └─ Top GL: 2004 (567 transactions)
      └─ Shows: Number of transactions per GL

3. Manual Adjustments
   └─ CSV: large_manual_adjustments.csv
      └─ Metric: Spend_Cr
      └─ Top GL: 3003 (234.75 Cr)
      └─ Shows: Large manual adjustment amounts

4. Long Tail GL Spend
   └─ CSV: long_tail_gl_spend.csv
      └─ Metric: Spend_Cr
      └─ Top GL: 4005 (198.75 Cr)
      └─ Shows: Low-frequency GL spending

5. Unauthorized Postings
   └─ CSV: unauthorized_postings.csv
      └─ Metric: Unauthorized_Txn_Count
      └─ Top GL: 5003 (67 transactions)
      └─ Shows: Number of unauthorized transactions

6. Rare Vendor High Value
   └─ CSV: rare_vendor_high_value.csv
      └─ Metric: Transaction_Value_Cr
      └─ Top GL: 6003 (678.45 Cr)
      └─ Shows: High-value transactions with rare vendors
```

## Mobile Responsiveness

### Desktop (>768px)
```
┌─────────────────────────────────────────┐
│ Full-width detail chart                 │
│ Large font sizes, full tooltips         │
│ Back button with text and arrow         │
└─────────────────────────────────────────┘
```

### Tablet (481-768px)
```
┌──────────────────────────────┐
│ Adjusted chart size          │
│ Medium font sizes            │
│ Compact tooltips             │
│ Back button remains visible  │
└──────────────────────────────┘
```

### Mobile (≤480px)
```
┌──────────────┐
│ Stacked view │
│ Small fonts  │
│ Simplified   │
│ tooltips     │
│ Back button  │
│ always ready │
└──────────────┘
```

## Error Handling

```
Detail View Loading
    ↓
├─ Success
│  └─ Display chart with all GL accounts
│
├─ CSV Load Error
│  └─ "Failed to load GL exposure data."
│  └─ Empty state message
│
└─ Empty Data
   └─ "No data available"
   └─ Message displayed to user
```

## Animation Transitions

### Summary → Detail
```
Summary Dashboard (visible)
         ↓
DetailViewOverlay appears (fadeIn animation)
└─ opacity: 0 → 1 (0.3s ease)
         ↓
Detail View fully rendered
```

### Detail → Summary
```
Detail View (visible)
         ↓
setDetailView(null) called
         ↓
DetailViewOverlay removed
         ↓
Summary Dashboard appears (instant)
```

## Accessibility Features

✓ Back button clearly labeled with arrow: "← Back to Summary"
✓ High contrast colors (#E6F1FF text on dark background)
✓ Meaningful tooltips on hover
✓ Loading indicator with spinner animation
✓ Error messages for failed data loads
✓ Keyboard navigation support (via React)
✓ Responsive design for all screen sizes

