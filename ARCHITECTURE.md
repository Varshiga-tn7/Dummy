# SAP Financial Intelligence Platform – Architecture Document

## System Overview

The SAP Financial Intelligence Dashboard is a modern React-based web application that provides real-time financial analytics visualization with AI-powered insights.

```
┌─────────────────────────────────────────────────────────────┐
│                    User Interface Layer                      │
│  ┌──────────┬──────────┬──────────┬──────────────────────┐  │
│  │  Table   │  Bubble  │   Bar    │  Placeholder Panel   │  │
│  │ (TL)     │  Chart   │  Chart   │  (BR)               │  │
│  │          │  (TR)    │  (BL)    │                      │  │
│  └──────────┴──────────┴──────────┴──────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │          Chatbot Modal (Slide-in from Right)        │  │
│  │            Tooltips (Context-aware)                 │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
          │                                        │
          ▼                                        ▼
┌──────────────────────────────────┐  ┌──────────────────────┐
│   Component Layer                │  │  Styling Layer       │
│  - Dashboard.js                  │  │  - theme.js          │
│  - RiskReviewTable.js            │  │  - global.css        │
│  - BarChart.js (D3.js)           │  │  - *.module.css      │
│  - BubbleChart.js (D3.js)        │  │                      │
│  - ChatbotModal.js               │  └──────────────────────┘
│  - PanelHeader.js                │
│  - Tooltip.js                    │
│  - PlaceholderPanel.js           │
└──────────────────────────────────┘
          │
          ▼
┌──────────────────────────────────┐
│   Data Service Layer             │
│  - dataService.js                │
│    • fetchRiskReviewData()        │
│    • fetchFinancialExposureData() │
│    • fetchPlantEfficiencyData()   │
│    • refreshData()                │
└──────────────────────────────────┘
          │
          ▼
┌──────────────────────────────────┐
│   Mock Data Layer                │
│  - mockData.js                   │
│    • riskReviewData[]            │
│    • financialExposureData[]     │
│    • plantEfficiencyData[]       │
└──────────────────────────────────┘
```

## Component Architecture

### Core Components

#### Dashboard (Container Component)
- **Purpose**: Main layout container for all panels
- **Responsibility**: Grid layout, state management for modals
- **Size**: ~150 lines
- **Features**:
  - 2x2 responsive grid
  - Header with timestamp
  - Chatbot modal orchestration
  - Event delegation to child components

#### RiskReviewTable
- **Purpose**: Display risk items with financial metrics
- **Type**: Data table component
- **D3.js**: No (vanilla React table)
- **Features**:
  - Sorted risk data display
  - Hover row highlighting
  - Dynamic risk score coloring
  - Currency formatting (₹ Cr)
  - Tooltip on hover
  - Click drill-down

#### BarChart
- **Purpose**: Visualize financial exposure by category
- **Type**: D3.js visualization
- **Data**: Financial_Exposure.csv structure
- **Features**:
  - Gradient-filled bars
  - X: Category names
  - Y: ₹ values
  - Axis labels with formatting
  - Hover tooltip
  - Click drill-down
  - Responsive sizing

#### BubbleChart
- **Purpose**: Analyze plant efficiency vs. spend with risk
- **Type**: D3.js visualization
- **Data**: Plant_Efficiency.csv structure
- **Features**:
  - X: Spend (₹ Cr)
  - Y: Efficiency (%)
  - Bubble Size: Risk score
  - Bubble Color: Category (Manufacturing/Logistics/Distribution)
  - Legend with category colors
  - Hover tooltip
  - Click drill-down
  - Responsive sizing

#### PlaceholderPanel
- **Purpose**: Coming soon card for future features
- **Type**: Static component
- **Features**:
  - Animated icon
  - Feature description
  - Call-to-action button
  - Notification preference

#### PanelHeader (Reusable)
- **Purpose**: Consistent header for each panel
- **Props**:
  - `title`: Panel title
  - `onAIExplain`: Callback for AI button
  - `onRefresh`: Callback for refresh button
  - `onDrillDown`: Callback for drill-down
  - `isLoading`: Loading state for refresh spinner
- **Features**:
  - Gradient text title
  - Three action icons (🤖 🔄 ➜)
  - Loading animation on refresh
  - Hover effects on buttons

#### ChatbotModal (Overlay)
- **Purpose**: AI assistant for data analysis
- **Type**: Modal component
- **Features**:
  - Slide-in from right side
  - Context-aware initial prompt
  - Message history
  - Simulated bot responses
  - Full-height sidebar
  - Close button and overlay click

#### Tooltip (Context Menu)
- **Purpose**: Show detailed information on hover
- **Type**: Fixed position component
- **Props**:
  - `data`: Object with financial attributes
  - `position`: {x, y} coordinates
- **Shows**:
  - Amount (₹ Cr)
  - Percentage contribution
  - Risk score/Confidence
  - Category labels
  - Count/Volume

## State Management

### Component-Level State

**Dashboard (Parent)**
- `chatbotOpen`: boolean
- `chatbotContext`: string
- `chatbotTitle`: string

**RiskReviewTable**
- `data`: Array of risk items
- `isLoading`: boolean
- `hoveredRowId`: number
- `tooltipData`: object
- `tooltipPosition`: {x, y}

**BarChart**
- `data`: Array of categories
- `isLoading`: boolean
- `tooltipData`: object
- `tooltipPosition`: {x, y}

**BubbleChart**
- `data`: Array of plants
- `isLoading`: boolean
- `tooltipData`: object
- `tooltipPosition`: {x, y}

**ChatbotModal**
- `messages`: Array of message objects
- `inputValue`: string

### Data Flow

1. **Initial Load**: Component mounts → `useEffect` triggers → `fetchData()` → setState with data
2. **Refresh**: User clicks refresh → `onRefresh` called → `loadData()` → new data fetched
3. **Hover**: Mouse over row/bar/bubble → Calculate position → Show tooltip
4. **Click**: User clicks item → `onDrillDown` callback → Drill-down event triggered
5. **AI Explain**: User clicks 🤖 → Set chatbot context → Open modal → User types question

## Styling Architecture

### Design System (theme.js)
```javascript
colors = {
  primary: { dark, medium, light },
  accent: { cyan, purple, lime, orange },
  financial: { positive, negative, neutral, warning },
  neutral: { white, light, medium, dark, darkGray },
  chart: { primary, secondary, tertiary, ... }
}

gradients = {
  headerGradient,
  accentGradient,
  panelGradient
}

fonts = { primary, mono }
spacing = { xs, sm, md, lg, xl, xxl }
shadows = { light, medium, heavy, neon }
borderRadius = { small, medium, large, xlarge }
```

### CSS Modules
Each component has scoped CSS preventing class name conflicts:
- `.panel` - Container styling
- `.header` - Header styling
- `.grid` - Layout grid
- Component-specific classes

### Global Styles
- Background gradients
- Font smoothing
- Scrollbar styling
- Selection colors
- Animation keyframes
- Utility classes

## API Integration

### Data Service Architecture

```javascript
// Mock API layer (simulates real API)
dataService.js
  ├── fetchRiskReviewData()
  │   └── Returns Promise<riskItems[]>
  ├── fetchFinancialExposureData()
  │   └── Returns Promise<exposures[]>
  ├── fetchPlantEfficiencyData()
  │   └── Returns Promise<plants[]>
  └── refreshData(type)
      └── Generic refresh function
```

### Mock Data Structure

**riskReviewData**
```javascript
{
  id: 1,
  riskItem: "Inventory Obsolescence - Plant A",
  exposure: 24500000,        // ₹ 2.45 Cr
  riskScore: 85,             // 0-100
  confidence: 92             // % confidence
}
```

**financialExposureData**
```javascript
{
  category: "Raw Materials",
  amount: 45000000,          // ₹ 4.5 Cr
  unit: "Cr"                 // Currency unit
}
```

**plantEfficiencyData**
```javascript
{
  id: 1,
  plant: "Plant A - Mumbai",
  spend: 12500000,           // ₹ 1.25 Cr
  efficiency: 82,            // 0-100 %
  riskScore: 45,             // 0-100
  category: "Manufacturing"  // Category type
}
```

## Interaction Flows

### Hover Interaction Flow
```
User Moves Mouse
    ↓
onMouseEnter triggered on element
    ↓
Calculate element position & dimensions
    ↓
Create tooltip data object
    ↓
setState({ tooltipData, tooltipPosition })
    ↓
Tooltip component renders with fixed position
    ↓
User moves mouse away
    ↓
onMouseLeave triggered
    ↓
setState({ tooltipData: null })
    ↓
Tooltip disappears
```

### Drill-Down Flow
```
User Clicks Row/Bar/Bubble
    ↓
onClick handler triggered
    ↓
Call onDrillDown(data) callback
    ↓
Dashboard receives drill-down event
    ↓
Log event and show alert with data
    ↓
(In real app: navigate to detail page)
```

### Chatbot Flow
```
User Clicks 🤖 Icon
    ↓
handleAIExplain() called
    ↓
Set chatbot context & title
    ↓
setState({ chatbotOpen: true })
    ↓
ChatbotModal renders with initial prompt
    ↓
User types message
    ↓
handleSendMessage() called
    ↓
Add user message to history
    ↓
Simulate bot response after 500ms
    ↓
Add bot message to history
    ↓
Clear input field
    ↓
User can continue conversation
```

### Refresh Flow
```
User Clicks 🔄 Icon
    ↓
onRefresh handler triggered
    ↓
setState({ isLoading: true })
    ↓
Call fetchData() via dataService
    ↓
Mock API returns data after 300ms
    ↓
setState({ data, isLoading: false })
    ↓
Chart re-renders with new data
    ↓
Spinner animation stops
```

## Performance Optimization

### Rendering Optimization
- **CSS Modules**: Prevents style conflicts
- **useEffect Dependencies**: Controlled component updates
- **SVG Rendering**: D3.js handles efficient DOM updates
- **Transform Animations**: Uses GPU acceleration (transform, opacity)

### Data Optimization
- **Mock API Delay**: 300ms simulates network latency
- **Lazy Tooltip Rendering**: Only renders when needed
- **Component Memoization**: Can add React.memo if needed
- **CSS Transitions**: Hardware-accelerated

### Browser Performance
- **Smooth Scrolling**: Hardware acceleration
- **Animation Timing**: 60fps target
- **Bundle Size**: Minimal dependencies (React, D3.js)

## Responsive Design Strategy

### Breakpoints
- **Desktop (>1400px)**: Full 2x2 grid, large spacing
- **Laptop (1024-1400px)**: 2x2 grid, adjusted padding
- **Tablet (768-1024px)**: Flexible layout
- **Mobile (<768px)**: Single column stack

### Grid Changes
```css
/* Desktop */
grid-template-columns: repeat(2, 1fr)
gap: 24px

/* Tablet */
grid-template-columns: 1fr
gap: 20px

/* Mobile */
grid-template-columns: 1fr
gap: 16px
```

## Future Enhancement Paths

### Immediate (Phase 1)
- [ ] Connect to real backend API
- [ ] Add authentication/authorization
- [ ] Implement actual chatbot with NLP
- [ ] Add data export (CSV/PDF)
- [ ] Real-time data updates (WebSocket)

### Short-term (Phase 2)
- [ ] Advanced filtering and search
- [ ] Custom date ranges
- [ ] Saved views/dashboards
- [ ] Drill-down detail pages
- [ ] Concentration risk panel

### Long-term (Phase 3)
- [ ] Predictive analytics
- [ ] Machine learning insights
- [ ] Multi-tenant support
- [ ] Mobile app version
- [ ] Advanced visualizations

## Security Considerations

### Current State (Development)
- Mock data only
- No authentication
- No data encryption

### Production Ready
- [ ] HTTPS only
- [ ] JWT token authentication
- [ ] Role-based access control
- [ ] Data encryption in transit
- [ ] API rate limiting
- [ ] Input validation
- [ ] XSS prevention
- [ ] CSRF protection

---

**Architecture Version**: 1.0.0  
**Last Updated**: December 2024  
**Maintained By**: Development Team
