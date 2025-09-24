# Frontend Architecture Documentation

## Overview

The Simonkey Dashboard frontend is built with Next.js 14, React 18, TypeScript, and Tailwind CSS, providing a modern, responsive, and accessible analytics dashboard.

## Technology Stack

### Core Technologies
- **Next.js 14**: App router, server and client components
- **React 18**: Component library with hooks and context
- **TypeScript**: Type safety and developer experience
- **Tailwind CSS**: Utility-first CSS framework

### UI and Design System
- **Radix UI**: Accessible component primitives
- **Headless UI**: Unstyled accessible components
- **Lucide React**: Modern icon library
- **class-variance-authority**: Type-safe variant management
- **next-themes**: Dark mode support

### Data Management
- **TanStack Query (React Query)**: Server state management
- **Recharts**: Chart and visualization library

### Development Tools
- **ESLint**: Code linting
- **Vitest**: Unit testing framework
- **Playwright**: End-to-end testing

## Architecture Overview

```
frontend/
├── app/                    # Next.js app router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Root page (redirects to dashboard)
│   ├── globals.css        # Global styles and CSS variables
│   ├── dashboard/         # Dashboard pages
│   │   ├── layout.tsx     # Dashboard layout wrapper
│   │   ├── page.tsx       # Main dashboard page
│   │   └── ...            # Additional dashboard pages
│   └── api/               # API routes (backend)
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── charts/           # Chart visualization components
│   ├── layout/           # Layout components
│   └── providers/        # Context providers
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
└── types/                # TypeScript type definitions
```

## Component Architecture

### Design System Hierarchy

```
Providers (Root)
├── ThemeProvider (Dark mode)
├── QueryClientProvider (Data fetching)
└── DashboardLayout
    ├── Sidebar (Navigation)
    ├── Header (User menu, notifications)
    └── Main Content
        ├── MetricCard (KPI displays)
        ├── Charts (LineChart, DonutChart)
        └── Data Tables
```

### Component Categories

#### 1. Layout Components

**DashboardLayout** (`src/components/layout/DashboardLayout.tsx`)
- Main application layout wrapper
- Manages sidebar state for mobile/desktop
- Provides consistent spacing and structure

**Sidebar** (`src/components/layout/Sidebar.tsx`)
- Navigation menu with route highlighting
- Responsive mobile drawer
- Role-based menu items

**Header** (`src/components/layout/Header.tsx`)
- User profile dropdown
- Theme toggle (dark/light mode)
- Notifications indicator
- Mobile menu trigger

#### 2. UI Base Components

**MetricCard** (`src/components/ui/MetricCard.tsx`)
- KPI display with trend indicators
- Loading states and animations
- Multiple format support (currency, percentage, time)
- Configurable change indicators

**Card** (`src/components/ui/card.tsx`)
- Base container component
- Consistent styling and spacing
- Dark mode support

**Button** (`src/components/ui/button.tsx`)
- Multiple variants (default, outline, ghost, etc.)
- Size variations
- Loading and disabled states

#### 3. Chart Components

**LineChart** (`src/components/charts/LineChart.tsx`)
- Multi-series line charts
- Responsive design
- Custom tooltips and legends
- Loading states

**DonutChart** (`src/components/charts/DonutChart.tsx`)
- Percentage-based data visualization
- Custom labels and colors
- Responsive sizing
- Interactive tooltips

### Data Flow Architecture

```
API Endpoints
     ↓
Custom Hooks (React Query)
     ↓
Dashboard Components
     ↓
UI Components
     ↓
Chart Libraries
```

#### Custom Hooks

**useKPIs** (`src/hooks/useKPIs.ts`)
- Fetches KPI data from `/api/kpis`
- Automatic refetching every 5 minutes
- Error handling and retry logic
- TypeScript interfaces for response data

**useAcademicMetrics** (`src/hooks/useAcademicMetrics.ts`)
- Fetches academic data from `/api/academic`
- Configurable period and detail levels
- Optimized caching strategy

## State Management

### Server State (React Query)
- **Cache Management**: 2-minute stale time, 5-minute refetch interval
- **Error Handling**: Automatic retry for network errors, no retry for 4xx errors
- **Background Updates**: Automatic data refresh when window regains focus
- **Optimistic Updates**: Immediate UI updates for better UX

### Client State
- **Theme State**: Managed by next-themes provider
- **Sidebar State**: Local component state in DashboardLayout
- **Form State**: Local state with React hooks

## Styling Architecture

### Design System

**CSS Variables** (`src/app/globals.css`)
```css
:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  --card: 0 0% 100%;
  --card-foreground: 240 10% 3.9%;
  /* ... additional variables */
}

.dark {
  --background: 240 10% 3.9%;
  --foreground: 0 0% 98%;
  /* ... dark mode overrides */
}
```

**Utility Functions** (`src/lib/utils.ts`)
```typescript
// Class name merging with conflict resolution
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### Responsive Design

**Breakpoints**:
- `sm`: 640px+
- `md`: 768px+
- `lg`: 1024px+
- `xl`: 1280px+

**Grid System**:
- Mobile-first approach
- Flexible grid layouts for metrics
- Responsive chart containers

## Accessibility

### ARIA Support
- Semantic HTML structure
- Screen reader friendly navigation
- Focus management
- Keyboard navigation support

### Color and Contrast
- High contrast mode support
- Colorblind-friendly chart colors
- Focus indicators
- Dark mode accessibility

## Performance Optimization

### Code Splitting
- Route-based splitting with Next.js
- Dynamic imports for heavy components
- Tree shaking for unused code

### Data Loading
- **Suspense Boundaries**: Loading states for async components
- **Prefetching**: Route prefetching for faster navigation
- **Caching**: Intelligent cache management with React Query
- **Background Updates**: Non-blocking data refreshes

### Bundle Optimization
- **First Load JS**: 87.5 kB shared bundle
- **Dashboard Page**: 114 kB additional
- **Chart Libraries**: Lazy loaded when needed

## Development Workflow

### Component Development
```bash
# Create new component
mkdir src/components/feature
touch src/components/feature/FeatureComponent.tsx

# Add to index file for clean imports
echo "export { FeatureComponent } from './FeatureComponent'" >> src/components/feature/index.ts
```

### Type Safety
```typescript
// Interface definitions
interface ComponentProps {
  data: MetricData[];
  loading?: boolean;
  onRefresh?: () => void;
}

// Generic hooks
function useApi<T>(endpoint: string): QueryResult<T>
```

### Testing Strategy

**Unit Tests** (Vitest)
```typescript
// Component testing
import { render, screen } from '@testing-library/react'
import { MetricCard } from './MetricCard'

test('displays metric value correctly', () => {
  render(<MetricCard title="DAU" value={1250} />)
  expect(screen.getByText('1,250')).toBeInTheDocument()
})
```

**E2E Tests** (Playwright)
```typescript
// User flow testing
test('dashboard loads with correct metrics', async ({ page }) => {
  await page.goto('/dashboard')
  await expect(page.locator('[data-testid="dau-metric"]')).toBeVisible()
})
```

## Deployment

### Build Process
```bash
npm run build     # Production build
npm run start     # Production server
npm run lint      # Code quality check
```

### Environment Configuration
```env
NEXT_PUBLIC_API_URL=https://api.simonkey.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=simonkey-5c78f
# ... additional public environment variables
```

### Static Export (Optional)
```bash
npm run build && npm run export
# Generates static files in ./out directory
```

## Browser Support

### Supported Browsers
- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

### Progressive Enhancement
- Core functionality works without JavaScript
- Enhanced interactions with client-side hydration
- Graceful degradation for older browsers

## Security Considerations

### Client-Side Security
- **XSS Prevention**: React's built-in protection + Content Security Policy
- **Data Sanitization**: Input validation and sanitization
- **Authentication**: Token-based auth with secure storage
- **HTTPS**: Enforced in production

### Data Protection
- **Sensitive Data**: No sensitive data in client bundles
- **API Tokens**: Secure token management
- **User Sessions**: Secure session handling

## Future Enhancements

### Planned Features
1. **Advanced Filtering**: Date range pickers, multi-dimensional filters
2. **Real-time Updates**: WebSocket integration for live data
3. **Custom Dashboards**: User-configurable dashboard layouts
4. **Export Features**: PDF/Excel export functionality
5. **Mobile App**: React Native version

### Performance Improvements
1. **Virtual Scrolling**: For large data tables
2. **Image Optimization**: Next.js Image component
3. **Service Worker**: Offline capability
4. **Bundle Analysis**: Continued optimization

## Usage Examples

### Creating a New Dashboard Page

```typescript
// src/app/dashboard/analytics/page.tsx
'use client';

import { useKPIs } from '@/hooks/useKPIs';
import { MetricCard } from '@/components/ui/MetricCard';

export default function AnalyticsPage() {
  const { data, isLoading } = useKPIs(30);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="Total Users"
          value={data?.kpis.totalUsers || 0}
          loading={isLoading}
        />
      </div>
    </div>
  );
}
```

### Adding a New Chart Component

```typescript
// src/components/charts/BarChart.tsx
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis } from 'recharts';

interface BarChartProps {
  data: any[];
  dataKey: string;
}

export function BarChart({ data, dataKey }: BarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsBarChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Bar dataKey={dataKey} fill="hsl(var(--primary))" />
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}
```

This frontend architecture provides a solid foundation for the Simonkey Dashboard with excellent developer experience, user experience, and maintainability.