import { useQuery } from '@tanstack/react-query';

interface KPIData {
  kpis: {
    dau: number;
    wau: number;
    mau: number;
    totalUsers: number;
    averageSessionTime: number;
    engagementScore: number;
  };
  subscriptionDistribution: Array<{
    type: string;
    count: number;
    percentage: number;
  }>;
  engagement: {
    totalSessions: number;
    activeUsers: number;
    averageSessionTime: number;
    averageSessionsPerUser: number;
    engagementScore: number;
  };
  changes: {
    mauChange: number;
    dauChange: number;
    engagementChange: number;
    sessionTimeChange: number;
  };
  trends?: {
    historicalData: Array<{
      date: string;
      dau: number;
      wau: number;
    }>;
  };
  comparisons?: {
    periodComparison: Array<{
      metric: string;
      currentPeriod: number;
      previousPeriod: number;
      change: number;
      changeType: 'increase' | 'decrease' | 'neutral';
    }>;
    retention: {
      day7: {
        retentionRate: number;
        change: number;
      };
      day30: {
        retentionRate: number;
        change: number;
      };
    };
  };
  metadata: {
    period: number;
    timestamp: string;
    dataFreshness: string;
  };
}

export function useKPIs(period: number = 30, includeComparisons: boolean = false, includeTrends: boolean = false) {
  return useQuery<KPIData>({
    queryKey: ['kpis', period, includeComparisons, includeTrends],
    queryFn: async () => {
      const params = new URLSearchParams({
        period: period.toString(),
        ...(includeComparisons && { comparisons: 'true' }),
        ...(includeTrends && { trends: 'true' }),
      });

      const response = await fetch(`/api/kpis?${params}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    },
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
    staleTime: 2 * 60 * 1000, // Data is fresh for 2 minutes
  });
}