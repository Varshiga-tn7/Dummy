# SAP Financial Intelligence Platform – UI Layout Guide

## Dashboard Grid Layout

```
┌────────────────────────────────────────────────────────────────────────────┐
│                                                                            │
│  SAP Financial Intelligence Platform                      Last Updated: .. │
│  Summary Dashboard                                                        │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────┬──────────────────────────────────────┐
│                                      │                                      │
│   WHAT TO REVIEW THIS MONTH          │   PLANT EFFICIENCY SUMMARY           │
│   [🤖] [🔄] [➜]                      │   [🤖] [🔄] [➜]                      │
│                                      │                                      │
│   ┌──────────────────────────────┐   │   ┌──────────────────────────────┐   │
│   │ Risk Item │ ₹ Exposure │Risk │   │   │                              │   │
│   │────────────────────────────│   │   │   │                              │   │
│   │ Inventory │ ₹2.45 Cr  │ 85  │   │   │   │    Bubble Chart (D3.js)    │   │
│   │ Vendor    │ ₹1.88 Cr  │ 78  │   │   │   │    X: Spend                │   │
│   │ Supply    │ ₹1.52 Cr  │ 72  │   │   │   │    Y: Efficiency %         │   │
│   │ Receivble │ ₹1.24 Cr  │ 68  │   │   │   │    Size: Risk Score        │   │
│   │ Equipment │ ₹0.98 Cr  │ 55  │   │   │   │    Color: Category         │   │
│   │                          │   │   │   │                              │   │
│   └──────────────────────────────┘   │   └──────────────────────────────┘   │
│                                      │                                      │
│   Hover: Tooltip appears             │   Hover: Tooltip appears             │
│   Click: Drill-down                  │   Click: Drill-down                  │
│                                      │                                      │
└──────────────────────────────────────┴──────────────────────────────────────┘

┌──────────────────────────────────────┬──────────────────────────────────────┐
│                                      │                                      │
│   TOP FINANCIAL EXPOSURE (₹ Cr)      │   COMING SOON: CONTROL CONCENTRATION │
│   [🤖] [🔄] [➜]                      │   [🤖] [🔄] [➜]                      │
│                                      │                                      │
│   ┌──────────────────────────────┐   │   ┌──────────────────────────────┐   │
│   │        Bar Chart (D3.js)     │   │   │                              │   │
│   │   ████    ██████   █████     │   │   │          🔐                  │   │
│   │   ████    ██████   █████     │   │   │                              │   │
│   │   ████    ██████   █████     │   │   │  Control Concentration Risk  │   │
│   │   ████    ██████   █████     │   │   │                              │   │
│   │   ────────────────────────   │   │   │  Advanced risk concentration │   │
│   │   Raw WIP  Finished Maint...  │   │   │  analysis coming soon...     │   │
│   │                              │   │   │                              │   │
│   │   X: Category                │   │   │  📊 Analytics                │   │
│   │   Y: Amount (₹ Cr)           │   │   │  ⚠️  Risk Alerts             │   │
│   │                              │   │   │  📈 Mitigation Tracking      │   │
│   └──────────────────────────────┘   │   │                              │   │
│                                      │   │  [Get Notified]              │   │
│   Hover: Tooltip appears             │   │                              │   │
│   Click: Drill-down                  │   └──────────────────────────────┘   │
│                                      │                                      │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

## Component Hierarchy

```
App (Root)
└── Dashboard (Container)
    ├── Header
    │   ├── Title
    │   └── Timestamp
    ├── Grid Container
    │   ├── GridItem (Top-Left)
    │   │   └── RiskReviewTable
    │   │       ├── PanelHeader
    │   │       │   ├── Title
    │   │       │   └── IconButtons (🤖 🔄 ➜)
    │   │       ├── Table
    │   │       │   ├── TableHead
    │   │       │   └── TableBody (with Hover)
    │   │       └── Tooltip (on Hover)
    │   │
    │   ├── GridItem (Top-Right)
    │   │   └── BubbleChart (D3.js)
    │   │       ├── PanelHeader
    │   │       │   ├── Title
    │   │       │   └── IconButtons (🤖 🔄 ➜)
    │   │       ├── SVG Canvas (D3)
    │   │       │   ├── XAxis
    │   │       │   ├── YAxis
    │   │       │   └── Bubbles (with Hover)
    │   │       ├── Legend
    │   │       └── Tooltip (on Hover)
    │   │
    │   ├── GridItem (Bottom-Left)
    │   │   └── BarChart (D3.js)
    │   │       ├── PanelHeader
    │   │       │   ├── Title
    │   │       │   └── IconButtons (🤖 🔄 ➜)
    │   │       ├── SVG Canvas (D3)
    │   │       │   ├── Bars
    │   │       │   ├── XAxis
    │   │       │   └── YAxis
    │   │       └── Tooltip (on Hover)
    │   │
    │   └── GridItem (Bottom-Right)
    │       └── PlaceholderPanel
    │           ├── PanelHeader
    │           │   ├── Title
    │           │   └── IconButtons (🤖 🔄 ➜)
    │           └── Placeholder Content
    │               ├── Icon (animated)
    │               ├── Title
    │               ├── Description
    │               ├── Features List
    │               └── CTA Button
    │
    └── ChatbotModal (Overlay)
        ├── Header
        │   ├── Title
        │   └── CloseButton (✕)
        ├── MessageContainer
        │   ├── BotMessage
        │   └── UserMessage (repeated)
        └── InputContainer
            ├── InputField
            └── SendButton
```

## Color Legend

```
Primary Backgrounds:
  #1a1a2e  ████ Deep Navy (Main background)
  #16213e  ████ Medium Blue (Cards)
  #0f3460  ████ Light Blue (Accents)

Accent Colors:
  #00d4ff  ████ Cyan (Primary highlight)
  #9d4edd  ████ Purple (Secondary highlight)
  #39ff14  ████ Neon Green (Positive/Success)
  #ff6b35  ████ Warm Orange (Risk/Warning)
  #ffd60a  ████ Yellow (Caution)

Neutral:
  #ffffff  ████ White (Text)
  #e0e0e0  ████ Light Gray (Secondary text)
  #9d4edd  ████ Purple (Tertiary text)
```

## Icon Interactions

### Header Icons (Each Panel)

```
🤖 AI Explain Icon
├─ Hover: Cyan glow (#00d4ff)
├─ Click: Opens ChatbotModal
└─ Tooltip: "AI Explain - Opens chatbot modal"

🔄 Refresh Icon
├─ Hover: Cyan glow (#00d4ff)
├─ Click: Reloads data from API
├─ Loading: Spinning animation
└─ Tooltip: "Refresh data"

➜ Drill-Down Icon
├─ Hover: Cyan glow (#00d4ff)
├─ Click: Navigate to details
└─ Tooltip: "Drill-down navigation"
```

## Tooltip Appearance

```
┌─────────────────────────────────┐
│ RISK ITEM: Inventory Obsol...  │
│ AMOUNT: ₹2.45 Cr              │
│ CONTRIBUTION: 15.2%            │
│ RISK SCORE: 85                │
│ CONFIDENCE: 92%                │
└─────────────────────────────────┘
  ◀─ Arrow pointer to element
```

## Chatbot Modal

```
╔════════════════════════════════════════╗
║  Financial AI Assistant             ✕  ║
╠════════════════════════════════════════╣
║                                        ║
║  🤖 Hello! I'm here to help you       ║
║  analyze "What to Review This Month".  ║
║  Ask me any questions about this data. ║
║                                        ║
║                                        ║
║  You: Can you explain the risks?      ║
║                                        ║
║  🤖 Based on the data, I can provide  ║
║  insights about financial metrics...  ║
║                                        ║
╠════════════════════════════════════════╣
║ [                          ] [Send]    ║
║  Ask me anything...                    ║
╚════════════════════════════════════════╝
```

## Responsive Breakpoints

### Desktop (>1400px)
```
┌─────────────────────┬─────────────────────┐
│    Panel 1          │    Panel 2          │
│  (50% width)        │  (50% width)        │
├─────────────────────┼─────────────────────┤
│    Panel 3          │    Panel 4          │
│  (50% width)        │  (50% width)        │
└─────────────────────┴─────────────────────┘
Gap: 24px, Padding: 40px
```

### Tablet (1024px-1400px)
```
┌─────────────────────┬─────────────────────┐
│    Panel 1          │    Panel 2          │
│  (50% width)        │  (50% width)        │
├─────────────────────┼─────────────────────┤
│    Panel 3          │    Panel 4          │
│  (50% width)        │  (50% width)        │
└─────────────────────┴─────────────────────┘
Gap: 20px, Padding: 32px
```

### Mobile (<1024px)
```
┌──────────────────────────────────┐
│        Panel 1                   │
│    (100% width)                  │
├──────────────────────────────────┤
│        Panel 2                   │
│    (100% width)                  │
├──────────────────────────────────┤
│        Panel 3                   │
│    (100% width)                  │
├──────────────────────────────────┤
│        Panel 4                   │
│    (100% width)                  │
└──────────────────────────────────┘
Gap: 16px, Padding: 16px
```

## Animation Effects

### Entrance Animations
- Dashboard slides down (from top)
- Left panels slide from left
- Right panels slide from right
- Bottom panels slide up

### Hover Animations
- Icons scale up 115% with glow
- Table rows highlight and shift
- Chart elements increase opacity
- Tooltips fade in

### Interactive Animations
- Chatbot modal slides from right
- Message animations slide in
- Spinner rotation on refresh
- Buttons transform on click

## Data Flow Diagram

```
User Interaction (Click/Hover)
        ↓
   Event Handler
        ↓
  State Update
        ↓
Component Re-render
        ↓
D3 Updates (Charts) OR
DOM Updates (Table)
        ↓
Visual Change
```

## File Organization

```
src/
├── components/          (8 React components)
│   ├── Dashboard.js     (Main layout)
│   ├── RiskReviewTable.js
│   ├── BarChart.js      (D3.js)
│   ├── BubbleChart.js   (D3.js)
│   ├── PlaceholderPanel.js
│   ├── PanelHeader.js   (Reusable)
│   ├── ChatbotModal.js
│   └── Tooltip.js       (Reusable)
├── api/
│   └── dataService.js   (Mock API)
├── data/
│   └── mockData.js
├── styles/
│   ├── theme.js         (Design tokens)
│   └── global.css       (Global styles)
└── App.js              (Root component)
```

## Legend

| Symbol | Meaning |
|--------|---------|
| 🤖 | AI Explain Icon |
| 🔄 | Refresh Icon |
| ➜ | Drill-down Navigation Icon |
| ✕ | Close Button |
| ████ | Color Swatch |
| ← | Arrow Pointer |
| ┌─┐ | Box Border |
| ╔═╗ | Bold Box Border |

---

**UI Layout Version**: 1.0  
**Last Updated**: December 2024
