import { MockDataService } from './mock-data.service';

export class RealDataService {
  static async getActiveUsers(startDate: Date, endDate: Date) {
    // Always use mock data for now - Firebase integration will be added later
    console.log('Using mock data for active users');
    return MockDataService.generateActiveUsers();
  }

  static async getSubscriptionDistribution() {
    // Always use mock data for now
    console.log('Using mock data for subscription distribution');
    return MockDataService.generateSubscriptionDistribution();
  }

  static async getEngagementMetrics(startDate: Date, endDate: Date) {
    // Always use mock data for now
    console.log('Using mock data for engagement metrics');
    return MockDataService.generateEngagementMetrics();
  }

  static async getHistoricalTrend(days: number = 7) {
    // Always use mock data for now
    console.log('Using mock data for historical trend');
    return MockDataService.generateHistoricalTrend(days);
  }

  static async getAcademicMetrics() {
    // Always use mock data for now
    console.log('Using mock data for academic metrics');
    return MockDataService.generateAcademicMetrics();
  }
}