# Backend Services Documentation

## Overview

The Simonkey Dashboard backend consists of modular services for data aggregation, API endpoints, and automated processing using Firebase Admin SDK and Cloud Functions.

## Architecture

### Service Layer Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     API Layer (Next.js)                     │
├─────────────────────────────────────────────────────────────┤
│                     Service Layer                           │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │ FirebaseService │  │   KPIService    │  │AcademicService│ │
│  │    (Base)       │  │                 │  │              │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
├─────────────────────────────────────────────────────────────┤
│                Authentication & Authorization                │
├─────────────────────────────────────────────────────────────┤
│                     Firebase Layer                          │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │   Firestore     │  │   Functions     │  │     Auth     │ │
│  │   Database      │  │  (Scheduled)    │  │   Service    │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Core Services

### 1. FirebaseService (Base Class)

**Location**: `src/services/firebase.service.ts`

Base service that provides common Firebase operations:

- **User Analytics**: Active users calculation, subscription distribution
- **Data Aggregation**: Collection statistics, user registration tracking
- **Session Management**: Session duration calculations, user activity tracking

**Key Methods**:
- `getActiveUsers(startDate, endDate)`: Calculate active users in period
- `getSubscriptionDistribution()`: Get subscription type distribution
- `getUsersRegisteredBetween()`: Get new users in date range

### 2. KPIService

**Location**: `src/services/kpi.service.ts`

Extends FirebaseService to provide key performance indicators:

**Metrics Provided**:
- **DAU/WAU/MAU**: Daily, Weekly, Monthly Active Users
- **Retention**: User retention rates by cohort
- **Session Analytics**: Average session time, sessions per user
- **Conversion**: Free to paid conversion rates
- **Churn**: User churn rate calculations
- **Engagement**: Combined engagement scoring

**Key Methods**:
- `getDailyActiveUsers(date)`: Calculate DAU
- `getRetentionRate(cohortDate, days)`: Calculate retention
- `getEngagementMetrics(startDate, endDate)`: Comprehensive engagement data

### 3. AcademicService

**Location**: `src/services/academic.service.ts`

Provides educational metrics and academic analytics:

**Metrics Provided**:
- **Score Analytics**: Global average scores, quiz performance
- **Concept Progress**: Individual concept mastery tracking
- **Subject Popularity**: Most studied subjects and engagement
- **Study Effectiveness**: Time-of-day performance analysis
- **Difficulty Analysis**: Question difficulty distribution

**Key Methods**:
- `getGlobalScoreAverage(startDate, endDate)`: Calculate average scores
- `getConceptsProgress()`: Get concept mastery data
- `getStudyEffectiveness()`: Analyze optimal study times

## API Endpoints

### KPIs Endpoint

**URL**: `/api/kpis`

**GET Parameters**:
- `period`: Number of days for analysis (default: 30)
- `comparisons`: Include comparison data (true/false)

**Response Structure**:
```json
{
  "kpis": {
    "dau": 1250,
    "wau": 7800,
    "mau": 25000,
    "totalUsers": 125000,
    "averageSessionTime": 18.5,
    "engagementScore": 78
  },
  "subscriptionDistribution": [
    { "type": "free", "count": 100000, "percentage": 80 },
    { "type": "pro", "count": 20000, "percentage": 16 }
  ],
  "engagement": {
    "totalSessions": 45000,
    "activeUsers": 25000,
    "averageSessionTime": 18.5,
    "averageSessionsPerUser": 1.8
  },
  "metadata": {
    "period": 30,
    "timestamp": "2024-01-15T10:30:00Z",
    "dataFreshness": "real-time"
  }
}
```

### Academic Endpoint

**URL**: `/api/academic`

**GET Parameters**:
- `period`: Number of days for analysis (default: 30)
- `details`: Include detailed breakdowns (true/false)

**Response Structure**:
```json
{
  "summary": {
    "globalScoreAverage": 78.5,
    "totalConcepts": 245,
    "averageConceptProgress": 65.2,
    "averageQuestionTime": 12.3,
    "mostPopularSubject": "Mathematics",
    "peakStudyHour": "19:00"
  },
  "metrics": {
    "conceptsProgress": [
      {
        "conceptId": "algebra_basics",
        "conceptName": "Algebra Basics",
        "totalAttempts": 1250,
        "correctAttempts": 980,
        "averageScore": 78.4,
        "progressPercentage": 78.4
      }
    ],
    "popularSubjects": [
      {
        "subjectId": "math",
        "subjectName": "Mathematics",
        "totalSessions": 15000,
        "totalUsers": 8500,
        "avgSessionDuration": 1200000
      }
    ],
    "studyEffectiveness": [
      {
        "timeOfDay": "19:00",
        "averageScore": 82.3,
        "totalSessions": 2500,
        "effectivenessScore": 87
      }
    ]
  }
}
```

## Authentication & Authorization

### Authentication Flow

1. **Token Verification**: Bearer token validation using Firebase Admin
2. **Permission Check**: Role-based access control
3. **Dashboard Access**: Specific dashboard permissions verification

### Supported Roles

- **Admin**: Full access to all endpoints and data
- **Manager**: Read access to all metrics, limited write access
- **Analyst**: Read access to metrics and academic data
- **Viewer**: Read-only access to basic metrics

### Permissions System

```typescript
export const PERMISSIONS = {
  READ_METRICS: 'read:metrics',
  READ_USERS: 'read:users',
  READ_ACADEMIC: 'read:academic',
  WRITE_CONFIG: 'write:config',
  ADMIN: 'admin'
} as const;
```

## Firebase Functions

### Scheduled Aggregations

**Location**: `functions/src/aggregations.ts`

#### Daily Metrics Calculation
- **Schedule**: Every day at 2 AM (Mexico City timezone)
- **Function**: `calculateDailyMetrics`
- **Output**: Stores in `dailyMetrics` collection

**Calculated Metrics**:
- DAU (Daily Active Users)
- Total sessions
- New user registrations
- Average session duration
- Quiz completion metrics

#### Weekly Metrics Calculation
- **Schedule**: Every Monday at 3 AM
- **Function**: `calculateWeeklyMetrics`
- **Output**: Stores in `weeklyMetrics` collection

**Calculated Metrics**:
- WAU (Weekly Active Users)
- Retention rates
- Churn rates
- Weekly engagement trends

### Data Cleanup

**Location**: `functions/src/cleanup.ts`

#### Automated Cleanup
- **Schedule**: First day of each month at 4 AM
- **Function**: `cleanupOldData`
- **Actions**:
  - Remove metrics older than 6 months
  - Compress weekly data to monthly aggregations
  - Clean up error logs
  - Optimize storage usage

### Report Generation

**Location**: `functions/src/reports.ts`

#### Automated Reports
- **Schedule**: Every Monday at 6 AM
- **Function**: `generateReports`
- **Outputs**:
  - Weekly performance reports
  - Monthly summaries (when applicable)
  - Automated insights and trends
  - Administrator notifications

## Database Schema

### Collections Structure

```
firestore/
├── users/                     # User profiles and subscription data
├── studySessions/            # Learning session records
├── quizResults/              # Quiz completion and scoring
├── conceptAttempts/          # Individual concept practice
├── questionAttempts/         # Question-level analytics
├── subscriptionChanges/      # Subscription change tracking
├── dailyMetrics/            # Daily aggregated metrics
├── weeklyMetrics/           # Weekly aggregated metrics
├── monthlyMetrics/          # Monthly aggregated metrics
├── metricsCache/            # Real-time metrics cache
├── academicCache/           # Academic metrics cache
├── reports/                 # Generated reports
├── dashboardUsers/          # Dashboard user permissions
├── notifications/           # System notifications
└── errorLogs/              # Error tracking and monitoring
```

### Firestore Indexes

**Required Composite Indexes**:

1. **studySessions**: `userId + startTime (desc)`
2. **studySessions**: `startTime + endTime`
3. **studySessions**: `subjectId + startTime (desc)`
4. **quizResults**: `userId + completedAt (desc)`
5. **quizResults**: `completedAt + score (desc)`
6. **conceptAttempts**: `conceptId + attemptedAt (desc)`

## Environment Variables

### Required Configuration

```bash
# Firebase Admin SDK
FIREBASE_PROJECT_ID=simonkey-5c78f
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-...@simonkey-5c78f.iam.gserviceaccount.com

# Firebase Client SDK
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=simonkey-5c78f.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=simonkey-5c78f
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=simonkey-5c78f.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

## Deployment

### Firebase Functions Deployment

```bash
# Build and deploy functions
cd functions
npm install
npm run build
firebase deploy --only functions

# Deploy specific function
firebase deploy --only functions:calculateDailyMetrics
```

### Next.js API Deployment

```bash
# Build and deploy to Vercel
npm run build
vercel --prod

# Or deploy to Firebase Hosting
npm run build
npm run export
firebase deploy --only hosting
```

## Monitoring & Logging

### Error Handling

- All services include comprehensive error handling
- Errors are logged to `errorLogs` collection
- Critical errors trigger administrator notifications
- Development mode provides detailed error messages

### Performance Monitoring

- API response times tracked
- Firebase function execution metrics
- Database query performance monitoring
- Real-time error rate tracking

## Security Considerations

### Firebase Security Rules

- Role-based access control implemented
- User data isolated by ownership
- Admin functions protected
- Audit trails for all modifications

### API Security

- Bearer token authentication required
- Permission-based endpoint access
- Rate limiting on sensitive operations
- Input validation and sanitization

## Usage Examples

### Service Integration

```typescript
// Using KPI Service
import { KPIService } from '@/services/kpi.service';

const kpiService = new KPIService();
const metrics = await kpiService.getEngagementMetrics(startDate, endDate);

// Using Academic Service
import { AcademicService } from '@/services/academic.service';

const academicService = new AcademicService();
const concepts = await academicService.getConceptsProgress();
```

### API Usage

```javascript
// Fetch KPIs with comparisons
const response = await fetch('/api/kpis?period=30&comparisons=true', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

// Fetch academic metrics with details
const academicData = await fetch('/api/academic?period=7&details=true', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

This backend architecture provides a scalable, maintainable foundation for the Simonkey Dashboard with comprehensive analytics, automated processing, and robust security.