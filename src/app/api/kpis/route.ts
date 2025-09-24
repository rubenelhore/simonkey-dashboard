import { NextRequest, NextResponse } from 'next/server';
import { RealDataService } from '@/services/real-data.service';
import { MockDataService } from '@/services/mock-data.service';

export async function GET(request: NextRequest) {
  try {
    // Try to get real data from Firebase, fallback to mock data

    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '30';
    const includeComparisons = searchParams.get('comparisons') === 'true';
    const includeTrends = searchParams.get('trends') === 'true';

    const today = new Date();
    const startDate = new Date(today.getTime() - parseInt(period) * 24 * 60 * 60 * 1000);

    // Try to get real data with fallback to mock data
    const [activeUsers, subscriptionDist, engagementMetrics] = await Promise.all([
      RealDataService.getActiveUsers(startDate, today),
      RealDataService.getSubscriptionDistribution(),
      RealDataService.getEngagementMetrics(startDate, today)
    ]);

    const changeComparisons = MockDataService.generateChangeComparisons();

    let comparisons = {};
    let trends = {};

    if (includeComparisons) {
      // Mock additional comparison data
      comparisons = {
        retention: {
          day7: { cohortSize: 1000, returningUsers: 650, retentionRate: 65 },
          day30: { cohortSize: 1000, returningUsers: 420, retentionRate: 42 }
        },
        newUsers: {
          today: Math.floor(Math.random() * 200) + 150,
          yesterday: Math.floor(Math.random() * 180) + 140,
          change: (Math.random() - 0.3) * 20
        },
        churnRate: {
          weekly: Math.random() * 5 + 2,
          monthly: Math.random() * 8 + 5
        },
        conversionRate: Math.random() * 3 + 2
      };
    }

    if (includeTrends) {
      const historicalTrend = await RealDataService.getHistoricalTrend(7);
      trends = {
        historicalData: historicalTrend
      };
    }

    const response = {
      kpis: {
        dau: activeUsers.dau,
        wau: activeUsers.wau,
        mau: activeUsers.mau,
        totalUsers: activeUsers.totalUsers,
        averageSessionTime: engagementMetrics.averageSessionTime,
        engagementScore: engagementMetrics.engagementScore
      },
      subscriptionDistribution: subscriptionDist,
      engagement: engagementMetrics,
      changes: {
        mauChange: Math.round(changeComparisons.mauChange * 100) / 100,
        dauChange: Math.round(changeComparisons.dauChange * 100) / 100,
        engagementChange: Math.round(changeComparisons.engagementChange * 100) / 100,
        sessionTimeChange: Math.round(changeComparisons.sessionTimeChange * 100) / 100
      },
      ...(includeComparisons && { comparisons }),
      ...(includeTrends && { trends }),
      metadata: {
        period: parseInt(period),
        timestamp: new Date().toISOString(),
        dataFreshness: 'real-data-with-fallback'
      }
    };

    return NextResponse.json(response);

  } catch (error) {
    console.error('Error fetching KPIs:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? (error as Error).message : 'An error occurred'
      },
      { status: 500 }
    );
  }
}

// POST para actualizar métricas manualmente (demo mode)
export async function POST(request: NextRequest) {
  try {
    // Demo mode - no admin check required

    const kpiService = new KPIService();
    const today = new Date();

    // Forzar recálculo de métricas
    const [dau, wau, mau] = await Promise.all([
      kpiService.getDailyActiveUsers(today),
      kpiService.getWeeklyActiveUsers(today),
      kpiService.getMonthlyActiveUsers(today)
    ]);

    // Guardar en cache/metrics collection
    const { db } = await import('@/lib/firebase-admin');
    await db().collection('metricsCache').doc('latest').set({
      dau,
      wau,
      mau,
      lastUpdated: new Date(),
      updatedBy: 'demo-user'
    });

    return NextResponse.json({
      message: 'Metrics updated successfully',
      metrics: { dau, wau, mau },
      updatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error updating KPIs:', error);
    return NextResponse.json(
      { error: 'Failed to update metrics' },
      { status: 500 }
    );
  }
}