import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { startOfDay, endOfDay, subDays, subWeeks, format } from 'date-fns';

const db = admin.firestore();

// Function para cálculos nocturnos diarios
export const calculateDailyMetrics = functions.pubsub
  .schedule('0 2 * * *') // Cada día a las 2 AM
  .timeZone('America/Mexico_City')
  .onRun(async (context) => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    try {
      console.log(`Starting daily metrics calculation for ${yesterday.toISOString().split('T')[0]}`);

      // Calcular métricas del día anterior
      const metrics = {
        date: yesterday.toISOString().split('T')[0],
        dau: await calculateDAU(yesterday),
        totalSessions: await calculateTotalSessions(yesterday),
        newUsers: await calculateNewUsers(yesterday),
        avgSessionDuration: await calculateAvgSessionDuration(yesterday),
        totalQuizzes: await calculateTotalQuizzes(yesterday),
        avgQuizScore: await calculateAvgQuizScore(yesterday),
        timestamp: admin.firestore.FieldValue.serverTimestamp()
      };

      // Guardar en collection de métricas diarias
      await db.collection('dailyMetrics').doc(metrics.date).set(metrics);

      console.log(`Daily metrics calculated for ${metrics.date}:`, metrics);

      return { success: true, date: metrics.date, metrics };

    } catch (error) {
      console.error('Error calculating daily metrics:', error);
      throw error;
    }
  });

// Function para agregaciones semanales
export const calculateWeeklyMetrics = functions.pubsub
  .schedule('0 3 * * 1') // Cada lunes a las 3 AM
  .timeZone('America/Mexico_City')
  .onRun(async (context) => {
    const lastWeek = subWeeks(new Date(), 1);
    const startOfWeek = startOfDay(subDays(lastWeek, lastWeek.getDay()));
    const endOfWeek = endOfDay(subDays(startOfWeek, -6));

    try {
      console.log(`Starting weekly metrics calculation for week ${format(startOfWeek, 'yyyy-MM-dd')} to ${format(endOfWeek, 'yyyy-MM-dd')}`);

      const metrics = {
        weekStart: format(startOfWeek, 'yyyy-MM-dd'),
        weekEnd: format(endOfWeek, 'yyyy-MM-dd'),
        wau: await calculateWAU(startOfWeek, endOfWeek),
        totalSessions: await calculateTotalSessionsInPeriod(startOfWeek, endOfWeek),
        newUsers: await calculateNewUsersInPeriod(startOfWeek, endOfWeek),
        avgSessionDuration: await calculateAvgSessionDurationInPeriod(startOfWeek, endOfWeek),
        retentionRate: await calculateRetentionRate(startOfWeek),
        churnRate: await calculateChurnRate(startOfWeek, endOfWeek),
        timestamp: admin.firestore.FieldValue.serverTimestamp()
      };

      const weekId = `${format(startOfWeek, 'yyyy-MM-dd')}_${format(endOfWeek, 'yyyy-MM-dd')}`;
      await db.collection('weeklyMetrics').doc(weekId).set(metrics);

      console.log(`Weekly metrics calculated for ${weekId}:`, metrics);

      return { success: true, weekId, metrics };

    } catch (error) {
      console.error('Error calculating weekly metrics:', error);
      throw error;
    }
  });

// Funciones auxiliares para cálculos
async function calculateDAU(date: Date): Promise<number> {
  const start = startOfDay(date);
  const end = endOfDay(date);

  const snapshot = await db
    .collection('studySessions')
    .where('startTime', '>=', admin.firestore.Timestamp.fromDate(start))
    .where('startTime', '<=', admin.firestore.Timestamp.fromDate(end))
    .get();

  const uniqueUsers = new Set<string>();
  snapshot.docs.forEach(doc => {
    const data = doc.data();
    if (data.userId) {
      uniqueUsers.add(data.userId);
    }
  });

  return uniqueUsers.size;
}

async function calculateWAU(startDate: Date, endDate: Date): Promise<number> {
  const snapshot = await db
    .collection('studySessions')
    .where('startTime', '>=', admin.firestore.Timestamp.fromDate(startDate))
    .where('startTime', '<=', admin.firestore.Timestamp.fromDate(endDate))
    .get();

  const uniqueUsers = new Set<string>();
  snapshot.docs.forEach(doc => {
    const data = doc.data();
    if (data.userId) {
      uniqueUsers.add(data.userId);
    }
  });

  return uniqueUsers.size;
}

async function calculateTotalSessions(date: Date): Promise<number> {
  const start = startOfDay(date);
  const end = endOfDay(date);

  const snapshot = await db
    .collection('studySessions')
    .where('startTime', '>=', admin.firestore.Timestamp.fromDate(start))
    .where('startTime', '<=', admin.firestore.Timestamp.fromDate(end))
    .get();

  return snapshot.size;
}

async function calculateTotalSessionsInPeriod(startDate: Date, endDate: Date): Promise<number> {
  const snapshot = await db
    .collection('studySessions')
    .where('startTime', '>=', admin.firestore.Timestamp.fromDate(startDate))
    .where('startTime', '<=', admin.firestore.Timestamp.fromDate(endDate))
    .get();

  return snapshot.size;
}

async function calculateNewUsers(date: Date): Promise<number> {
  const start = startOfDay(date);
  const end = endOfDay(date);

  const snapshot = await db
    .collection('users')
    .where('createdAt', '>=', admin.firestore.Timestamp.fromDate(start))
    .where('createdAt', '<=', admin.firestore.Timestamp.fromDate(end))
    .get();

  return snapshot.size;
}

async function calculateNewUsersInPeriod(startDate: Date, endDate: Date): Promise<number> {
  const snapshot = await db
    .collection('users')
    .where('createdAt', '>=', admin.firestore.Timestamp.fromDate(startDate))
    .where('createdAt', '<=', admin.firestore.Timestamp.fromDate(endDate))
    .get();

  return snapshot.size;
}

async function calculateAvgSessionDuration(date: Date): Promise<number> {
  const start = startOfDay(date);
  const end = endOfDay(date);

  const snapshot = await db
    .collection('studySessions')
    .where('startTime', '>=', admin.firestore.Timestamp.fromDate(start))
    .where('startTime', '<=', admin.firestore.Timestamp.fromDate(end))
    .get();

  let totalDuration = 0;
  let validSessions = 0;

  snapshot.docs.forEach(doc => {
    const data = doc.data();
    if (data.endTime && data.startTime) {
      const duration = data.endTime.toMillis() - data.startTime.toMillis();
      totalDuration += duration;
      validSessions++;
    }
  });

  return validSessions > 0 ? totalDuration / validSessions / (1000 * 60) : 0; // en minutos
}

async function calculateAvgSessionDurationInPeriod(startDate: Date, endDate: Date): Promise<number> {
  const snapshot = await db
    .collection('studySessions')
    .where('startTime', '>=', admin.firestore.Timestamp.fromDate(startDate))
    .where('startTime', '<=', admin.firestore.Timestamp.fromDate(endDate))
    .get();

  let totalDuration = 0;
  let validSessions = 0;

  snapshot.docs.forEach(doc => {
    const data = doc.data();
    if (data.endTime && data.startTime) {
      const duration = data.endTime.toMillis() - data.startTime.toMillis();
      totalDuration += duration;
      validSessions++;
    }
  });

  return validSessions > 0 ? totalDuration / validSessions / (1000 * 60) : 0;
}

async function calculateTotalQuizzes(date: Date): Promise<number> {
  const start = startOfDay(date);
  const end = endOfDay(date);

  const snapshot = await db
    .collection('quizResults')
    .where('completedAt', '>=', admin.firestore.Timestamp.fromDate(start))
    .where('completedAt', '<=', admin.firestore.Timestamp.fromDate(end))
    .get();

  return snapshot.size;
}

async function calculateAvgQuizScore(date: Date): Promise<number> {
  const start = startOfDay(date);
  const end = endOfDay(date);

  const snapshot = await db
    .collection('quizResults')
    .where('completedAt', '>=', admin.firestore.Timestamp.fromDate(start))
    .where('completedAt', '<=', admin.firestore.Timestamp.fromDate(end))
    .get();

  let totalScore = 0;
  let totalQuizzes = 0;

  snapshot.docs.forEach(doc => {
    const data = doc.data();
    if (data.score && typeof data.score === 'number') {
      totalScore += data.score;
      totalQuizzes++;
    }
  });

  return totalQuizzes > 0 ? totalScore / totalQuizzes : 0;
}

async function calculateRetentionRate(weekStart: Date): Promise<number> {
  // Usuarios que fueron activos la semana anterior
  const prevWeekStart = subWeeks(weekStart, 1);
  const prevWeekEnd = endOfDay(subDays(weekStart, 1));

  const prevWeekUsers = await getActiveUsersInPeriod(prevWeekStart, prevWeekEnd);
  const currentWeekEnd = endOfDay(subDays(weekStart, -6));
  const currentWeekUsers = await getActiveUsersInPeriod(weekStart, currentWeekEnd);

  const retainedUsers = prevWeekUsers.filter(user => currentWeekUsers.includes(user));

  return prevWeekUsers.length > 0 ? (retainedUsers.length / prevWeekUsers.length) * 100 : 0;
}

async function calculateChurnRate(weekStart: Date, weekEnd: Date): Promise<number> {
  const prevWeekStart = subWeeks(weekStart, 1);
  const prevWeekEnd = endOfDay(subDays(weekStart, 1));

  const prevWeekUsers = await getActiveUsersInPeriod(prevWeekStart, prevWeekEnd);
  const currentWeekUsers = await getActiveUsersInPeriod(weekStart, weekEnd);

  const churnedUsers = prevWeekUsers.filter(user => !currentWeekUsers.includes(user));

  return prevWeekUsers.length > 0 ? (churnedUsers.length / prevWeekUsers.length) * 100 : 0;
}

async function getActiveUsersInPeriod(startDate: Date, endDate: Date): Promise<string[]> {
  const snapshot = await db
    .collection('studySessions')
    .where('startTime', '>=', admin.firestore.Timestamp.fromDate(startDate))
    .where('startTime', '<=', admin.firestore.Timestamp.fromDate(endDate))
    .get();

  const uniqueUsers = new Set<string>();
  snapshot.docs.forEach(doc => {
    const data = doc.data();
    if (data.userId) {
      uniqueUsers.add(data.userId);
    }
  });

  return Array.from(uniqueUsers);
}