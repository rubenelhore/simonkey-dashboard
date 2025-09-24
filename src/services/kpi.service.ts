import { FirebaseService } from './firebase.service';
import { startOfDay, endOfDay, subDays, subWeeks, subMonths } from 'date-fns';
import { Timestamp } from 'firebase-admin/firestore';

export interface RetentionData {
  cohortSize: number;
  returningUsers: number;
  retentionRate: number;
}

export class KPIService extends FirebaseService {
  // DAU (Usuarios Activos Diarios)
  async getDailyActiveUsers(date: Date = new Date()): Promise<number> {
    const start = startOfDay(date);
    const end = endOfDay(date);
    return this.getActiveUsers(start, end);
  }

  // WAU (Usuarios Activos Semanales)
  async getWeeklyActiveUsers(date: Date = new Date()): Promise<number> {
    const start = subDays(date, 7);
    const end = date;
    return this.getActiveUsers(start, end);
  }

  // MAU (Usuarios Activos Mensuales)
  async getMonthlyActiveUsers(date: Date = new Date()): Promise<number> {
    const start = subMonths(date, 1);
    const end = date;
    return this.getActiveUsers(start, end);
  }

  // Tasa de retención
  async getRetentionRate(cohortDate: Date, retentionDays: number): Promise<RetentionData> {
    // Usuarios que se registraron en cohortDate
    const cohortStart = startOfDay(cohortDate);
    const cohortEnd = endOfDay(cohortDate);

    const cohortUsers = await this.getUsersRegisteredBetween(cohortStart, cohortEnd);

    // Usuarios que regresaron después de retentionDays
    const returnDate = new Date(cohortDate);
    returnDate.setDate(returnDate.getDate() + retentionDays);

    const returnStart = startOfDay(returnDate);
    const returnEnd = endOfDay(returnDate);

    const returningUsers = await this.getActiveUsersBetween(returnStart, returnEnd);
    const cohortReturning = cohortUsers.filter(user => returningUsers.includes(user));

    return {
      cohortSize: cohortUsers.length,
      returningUsers: cohortReturning.length,
      retentionRate: cohortUsers.length > 0 ? (cohortReturning.length / cohortUsers.length) * 100 : 0
    };
  }

  // Tiempo promedio de sesión
  async getAverageSessionTime(startDate: Date, endDate: Date): Promise<number> {
    const sessions = await this.getSessionsBetween(startDate, endDate);

    let totalDuration = 0;
    let validSessions = 0;

    sessions.forEach(session => {
      if (session.endTime && session.startTime) {
        const endTime = session.endTime as Timestamp;
        const startTime = session.startTime as Timestamp;
        const duration = endTime.toMillis() - startTime.toMillis();
        totalDuration += duration;
        validSessions++;
      }
    });

    return validSessions > 0 ? totalDuration / validSessions / (1000 * 60) : 0; // en minutos
  }

  // Nuevos usuarios por período
  async getNewUsers(startDate: Date, endDate: Date): Promise<number> {
    const users = await this.getUsersRegisteredBetween(startDate, endDate);
    return users.length;
  }

  // Usuarios nuevos hoy vs ayer
  async getNewUsersComparison(): Promise<{ today: number; yesterday: number; change: number }> {
    const today = new Date();
    const yesterday = subDays(today, 1);

    const [todayUsers, yesterdayUsers] = await Promise.all([
      this.getNewUsers(startOfDay(today), endOfDay(today)),
      this.getNewUsers(startOfDay(yesterday), endOfDay(yesterday))
    ]);

    const change = yesterdayUsers > 0 ? ((todayUsers - yesterdayUsers) / yesterdayUsers) * 100 : 0;

    return {
      today: todayUsers,
      yesterday: yesterdayUsers,
      change
    };
  }

  // Sesiones totales por período
  async getTotalSessions(startDate: Date, endDate: Date): Promise<number> {
    const sessions = await this.getSessionsBetween(startDate, endDate);
    return sessions.length;
  }

  // Promedio de sesiones por usuario
  async getAverageSessionsPerUser(startDate: Date, endDate: Date): Promise<number> {
    const [totalSessions, activeUsers] = await Promise.all([
      this.getTotalSessions(startDate, endDate),
      this.getActiveUsers(startDate, endDate)
    ]);

    return activeUsers > 0 ? totalSessions / activeUsers : 0;
  }

  // Tasa de conversión (free to paid)
  async getConversionRate(startDate: Date, endDate: Date): Promise<number> {
    const snapshot = await this.db
      .collection('subscriptionChanges')
      .where('changeDate', '>=', Timestamp.fromDate(startDate))
      .where('changeDate', '<=', Timestamp.fromDate(endDate))
      .where('fromPlan', '==', 'free')
      .where('toPlan', 'in', ['pro', 'school', 'university'])
      .get();

    const conversions = snapshot.size;
    const totalFreeUsers = await this.getFreeUsersCount();

    return totalFreeUsers > 0 ? (conversions / totalFreeUsers) * 100 : 0;
  }

  // Obtener cantidad de usuarios free
  private async getFreeUsersCount(): Promise<number> {
    const snapshot = await this.db
      .collection('users')
      .where('subscription', '==', 'free')
      .get();

    return snapshot.size;
  }

  // Churn rate (usuarios que dejaron de ser activos)
  async getChurnRate(period: 'weekly' | 'monthly' = 'monthly'): Promise<number> {
    const days = period === 'weekly' ? 7 : 30;
    const today = new Date();

    const currentPeriodStart = subDays(today, days);
    const previousPeriodStart = subDays(currentPeriodStart, days);

    const [currentUsers, previousUsers] = await Promise.all([
      this.getActiveUsersBetween(currentPeriodStart, today),
      this.getActiveUsersBetween(previousPeriodStart, currentPeriodStart)
    ]);

    const churned = previousUsers.filter(user => !currentUsers.includes(user));

    return previousUsers.length > 0 ? (churned.length / previousUsers.length) * 100 : 0;
  }

  // Métricas de engagement
  async getEngagementMetrics(startDate: Date, endDate: Date) {
    const [
      totalSessions,
      activeUsers,
      avgSessionTime,
      avgSessionsPerUser
    ] = await Promise.all([
      this.getTotalSessions(startDate, endDate),
      this.getActiveUsers(startDate, endDate),
      this.getAverageSessionTime(startDate, endDate),
      this.getAverageSessionsPerUser(startDate, endDate)
    ]);

    return {
      totalSessions,
      activeUsers,
      averageSessionTime: Math.round(avgSessionTime * 100) / 100,
      averageSessionsPerUser: Math.round(avgSessionsPerUser * 100) / 100,
      engagementScore: this.calculateEngagementScore(avgSessionTime, avgSessionsPerUser)
    };
  }

  // Calcular score de engagement
  private calculateEngagementScore(avgSessionTime: number, avgSessionsPerUser: number): number {
    // Score basado en tiempo de sesión (0-50 puntos) y frecuencia (0-50 puntos)
    const timeScore = Math.min(avgSessionTime / 30 * 50, 50); // Max 50 puntos para 30+ min
    const frequencyScore = Math.min(avgSessionsPerUser / 5 * 50, 50); // Max 50 puntos para 5+ sesiones

    return Math.round(timeScore + frequencyScore);
  }

  // Obtener datos históricos para gráficos de tendencia
  async getHistoricalTrend(days: number = 7): Promise<Array<{date: string, dau: number, wau: number}>> {
    const today = new Date();
    const trendData: Array<{date: string, dau: number, wau: number}> = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = subDays(today, i);
      const [dau, wau] = await Promise.all([
        this.getDailyActiveUsers(date),
        this.getWeeklyActiveUsers(date)
      ]);

      trendData.push({
        date: date.toISOString().split('T')[0],
        dau,
        wau
      });
    }

    return trendData;
  }

  // Obtener comparaciones de cambio porcentual
  async getChangeComparisons(period: number): Promise<{
    mauChange: number;
    dauChange: number;
    engagementChange: number;
    sessionTimeChange: number;
  }> {
    const today = new Date();
    const currentPeriodStart = subDays(today, period);
    const previousPeriodStart = subDays(currentPeriodStart, period);

    const [
      currentMAU,
      previousMAU,
      currentDAU,
      previousDAU,
      currentEngagement,
      previousEngagement
    ] = await Promise.all([
      this.getMonthlyActiveUsers(today),
      this.getMonthlyActiveUsers(currentPeriodStart),
      this.getDailyActiveUsers(today),
      this.getDailyActiveUsers(currentPeriodStart),
      this.getEngagementMetrics(currentPeriodStart, today),
      this.getEngagementMetrics(previousPeriodStart, currentPeriodStart)
    ]);

    return {
      mauChange: previousMAU > 0 ? ((currentMAU - previousMAU) / previousMAU) * 100 : 0,
      dauChange: previousDAU > 0 ? ((currentDAU - previousDAU) / previousDAU) * 100 : 0,
      engagementChange: previousEngagement.engagementScore > 0 ?
        ((currentEngagement.engagementScore - previousEngagement.engagementScore) / previousEngagement.engagementScore) * 100 : 0,
      sessionTimeChange: previousEngagement.averageSessionTime > 0 ?
        ((currentEngagement.averageSessionTime - previousEngagement.averageSessionTime) / previousEngagement.averageSessionTime) * 100 : 0
    };
  }
}