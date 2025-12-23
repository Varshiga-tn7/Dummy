# TopFinancialExposure Component - Visual Reference

## Chart Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ Top Financial Exposure by Risk Factor                  🔄 💡 ⋮ │  Header
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ₹0Cr  ₹10Cr  ₹20Cr  ₹30Cr  ₹40Cr  ₹50Cr  ₹60Cr  ₹70Cr         │  X-Axis Labels
│   │       │       │       │       │       │       │              │  & Grid Lines
│  ┌┴───────┴───────┴───────┴───────┴───────┴───────┴──────┐     │
│  │                                                        │      │
│  │ Vendor Concentration          [████████████░░]156.25 │      │ Bars with
│  │ Transaction Frequency         [█████████████░░░░] 567│  → Values
│  │ Manual Adjustments            [██████████████░░] 234 │      │ & Unit
│  │ Long Tail GL Spend            [████████████░░░░] 198 │      │
│  │ Unauthorized Postings         [████░░░░░░░░░░░░]  67 │      │
│  │ Rare Vendor High Value        [███████████████░░] 678│      │
│  │                                                        │      │
│  └┴───────┴───────┴───────┴───────┴───────┴───────┴──────┘     │
│    Financial Exposure (₹ Cr)                                     │  X-Axis Label
│                                                                   │
│  ↑ Tooltip on Hover:                                             │
│  ├─ Factor: Vendor Concentration                                │
│  ├─ GL Account: GL 1003                                         │
│  ├─ Exposure: 156.25 Cr                                         │
│  ├─ Metric: Vendor_Spend_Cr                                     │
│  └─ Risk Score: 78                                              │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Color Scheme

### Bar Gradient
```
Start: #9d4edd (Purple)
End:   #00d4ff (Cyan)
```
Creates smooth left-to-right gradient effect on each bar.

### Interactive States

**Default:**
- Opacity: 1.0
- Shadow: drop-shadow(0 4px 8px rgba(0, 212, 255, 0.2))

**Hover:**
- Opacity: 0.8
- Shadow: drop-shadow(0 8px 20px rgba(0, 212, 255, 0.6)) [Brighter]
- Cursor: pointer

**Click:**
- Triggers drill-down to GL detail view

## Tooltip Styling

```
┌───────────────────────────────┐
│  Factor: Vendor Concentration │  ← Cyan (#00d4ff)
│  GL Account: GL 1003          │  ← Cyan (#00d4ff)
│  Exposure: 156.25 Cr          │  ← Lime (#39ff14)
│  Metric: Vendor_Spend_Cr      │  ← Cyan (#00d4ff)
│  Risk Score: 78               │  ← Orange (#ff6b35)
└───────────────────────────────┘
  Background: rgba(4, 17, 37, 0.95)
  Border: 1px rgba(0, 212, 255, 0.4)
  Shadow: 0 8px 24px rgba(0, 212, 255, 0.3)
  Blur: backdrop-filter: blur(10px)
```

## Panel Layout

### Desktop (Full View)
```
┌────────────────────────────────────────────┐
│  [Title] [Refresh] [AI Chat] [Menu]       │  PanelHeader (60px)
├────────────────────────────────────────────┤
│                                            │
│  D3 Chart with Bars                       │  Chart Area (300px+)
│  - Axes, scales, grid lines               │
│  - Gradient bars                          │
│  - Value labels                           │
│  - Interactive tooltips                   │
│                                            │
└────────────────────────────────────────────┘
Panel: 16px padding
Border: 1px solid rgba(0, 212, 255, 0.2)
Background: Linear gradient (dark blue)
Border Radius: 16px
```

### Grid Position (2×2 Dashboard)
```
┌─────────────────────┬──────────────────────┐
│                     │                      │
│  Risk Review Table  │  Bubble Chart        │  Top Row
│                     │                      │
├─────────────────────┼──────────────────────┤
│                     │                      │
│  TopFinancial       │  Placeholder Panel   │  Bottom Row
│  Exposure (THIS)    │                      │
│                     │                      │
└─────────────────────┴──────────────────────┘
```

## Data Visualization Examples

### Example 1: Vendor Concentration
```
Factor: Vendor Concentration
Source: vendor_concentration.csv
┌──────────────────────────────────────────┐
│ GL Account: 1003                         │
│ Vendor: Sharma Textiles                  │
│ Vendor_Spend_Cr: 156.25 (MAX)           │
│ Risk: Critical                           │
│ Exposure Bar: [████████████░░] 156.25 Cr│
└──────────────────────────────────────────┘
```

### Example 2: Unauthorized Postings
```
Factor: Unauthorized Postings
Source: unauthorized_postings.csv
┌──────────────────────────────────────────┐
│ GL Account: 5003                         │
│ Posted By: User_C                        │
│ Unauthorized_Txn_Count: 67 (MAX)        │
│ Status: Pending                          │
│ Exposure Bar: [████░░░░░░░░░] 67 count  │
└──────────────────────────────────────────┘
```

## Responsive Breakpoints

### Desktop (> 768px)
```
┌────────────────────────────────────────────────┐
│ Panel: Full size with good spacing            │
│ Font: 12px (axes, tooltips)                   │
│ Min Height: 300px                             │
│ Chart Area: Dynamic width                     │
└────────────────────────────────────────────────┘
```

### Tablet (481px - 768px)
```
┌─────────────────────────────────────┐
│ Panel: Reduced padding (16px)        │
│ Font: 10px (axes, tooltips)         │
│ Min Height: 250px                   │
└─────────────────────────────────────┘
```

### Mobile (≤ 480px)
```
┌──────────────────────┐
│ Panel: Compact (12px)│
│ Font: 8-9px         │
│ Min Height: 200px   │
│ Single column layout │
└──────────────────────┘
```

## Interaction Sequence

### 1. User Hovers Over Bar
```
Before:
Bar with shadow: drop-shadow(0 4px 8px ...)
Opacity: 1.0

Action: Mouse enters bar element

After:
Bar with enhanced shadow: drop-shadow(0 8px 20px ...)
Opacity: 0.8
Tooltip appears near cursor
```

### 2. Tooltip Appears
```
1. Calculate position relative to container
2. Check boundaries (left, right, top, bottom)
3. Position tooltip at (x, y)
4. Display with fade-in effect
```

### 3. User Moves Away from Bar
```
Before: Tooltip visible

Action: Mouse leaves bar element

After: Tooltip hidden
Bar opacity restored to 1.0
Shadow returns to normal
```

### 4. User Clicks Bar
```
Action: Click detected on bar

Trigger: onDrillDown event handler
Data passed:
{
  type: 'financialExposureFactor',
  factor: 'Vendor Concentration',
  glAccount: '1003',
  exposureValue: 156.25
}

Parent component receives event and:
- Switches view to GL detail chart
- Highlights GL 1003
- Shows all related transactions
```

## Theme Application

### Background Colors
```
Primary Gradient:
  From: #041125 (Deep dark blue)
  To:   #071226 (Medium dark blue)
  Direction: 180deg (top to bottom)
  Used in: Panel background

Secondary Gradient:
  From: rgba(7, 27, 38, 0.86)
  To:   rgba(10, 33, 56, 0.86)
  With backdrop blur: 10px
  Creates depth effect
```

### Accent Colors
```
Cyan (#00d4ff):
  - Y-axis labels
  - Axis label text
  - Tooltip values
  - Bar end value labels
  - Border highlights

Purple (#9d4edd):
  - Bar start gradient
  - Axis tick marks
  - Tooltip labels

Orange (#ff6b35):
  - Risk scores
  - Warning indicators

Lime Green (#39ff14):
  - Exposure amounts
  - Positive metrics
```

## Animations

### Component Mount
```
Slide In Animation:
- Duration: 0.5s
- Delay: 0.1s
- Timing: ease
- Transform: translateY(20px) → 0
- Opacity: 0 → 1

@keyframes slideInUp {
  from: { opacity: 0; transform: translateY(20px); }
  to: { opacity: 1; transform: translateY(0); }
}
```

### Loading State
```
Spinner Rotation:
- Duration: 0.8s
- Timing: linear
- Repeat: infinite
- Border: 3px, 70% opacity
- Border-top: 3px, cyan color

@keyframes spin {
  to: { transform: rotate(360deg); }
}
```

### Bar Transitions
```
All transitions: 0.3s ease
- Opacity changes
- Filter changes
- Z-index changes
Smooth visual feedback on interaction
```

## CSV Data Mapping

### Column to Metric Mapping

```
vendor_concentration.csv
├─ GL_Account → Y-axis factor ID
└─ Vendor_Spend_Cr → X-axis exposure value

transaction_frequency.csv
├─ GL_Account → Y-axis factor ID
└─ Frequency → X-axis exposure value

large_manual_adjustments.csv
├─ GL_Account → Y-axis factor ID
└─ Spend_Cr → X-axis exposure value

long_tail_gl_spend.csv
├─ GL_Account → Y-axis factor ID
└─ Spend_Cr → X-axis exposure value

unauthorized_postings.csv
├─ GL_Account → Y-axis factor ID
└─ Unauthorized_Txn_Count → X-axis exposure value

rare_vendor_high_value.csv
├─ GL_Account → Y-axis factor ID
└─ Transaction_Value_Cr → X-axis exposure value
```

## Error States

### CSV Load Failure
```
┌─────────────────────────────────┐
│ [Title] [Refresh] [AI] [Menu]   │
├─────────────────────────────────┤
│                                 │
│    Failed to load exposure data │
│         Please try again         │
│           [Retry with refresh]  │
│                                 │
└─────────────────────────────────┘
```

### No Data Available
```
┌─────────────────────────────────┐
│ [Title] [Refresh] [AI] [Menu]   │
├─────────────────────────────────┤
│                                 │
│     No exposure data available   │
│                                 │
└─────────────────────────────────┘
```

### Loading State
```
┌─────────────────────────────────┐
│ [Title] [Refresh] [AI] [Menu]   │
├─────────────────────────────────┤
│                                 │
│            ⟳⟳⟳⟳                │  Spinning loader
│         Loading...              │
│                                 │
└─────────────────────────────────┘
```

## Accessibility Features

### Current Implementation
- Semantic HTML structure
- Color contrast for readability
- Responsive tooltip positioning
- Clear error messages

### Recommended Enhancements
```javascript
// Add ARIA labels
.attr('role', 'img')
.attr('aria-label', 'Financial exposure chart by risk factor')

// Add keyboard navigation
.on('keydown', handleKeyboard)

// Add screen reader text
<span className="sr-only">
  Chart showing vendor concentration exposure of 156.25 Cr for GL 1003
</span>
```

---

This visual reference should help understand the component's appearance, behavior, and styling at a glance.
