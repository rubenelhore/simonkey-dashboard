export interface KPI {
  id: string;
  name: string;
  value: number | string;
  previousValue?: number | string;
  change?: number;
  changeType?: 'increase' | 'decrease' | 'neutral';
  format?: 'number' | 'percentage' | 'currency' | 'time';
}

export interface DashboardMetrics {
  mau: number;
  dau: number;
  retention: number;
  avgSessionTime: number;
  subscriptionDistribution: SubscriptionData[];
}

export interface SubscriptionData {
  type: 'free' | 'pro' | 'school' | 'university';
  count: number;
  percentage: number;
}