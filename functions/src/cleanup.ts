import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { subMonths, subWeeks } from 'date-fns';

const db = admin.firestore();

// Function para limpiar datos antiguos
export const cleanupOldData = functions.pubsub
  .schedule('0 4 1 * *') // Primer día de cada mes a las 4 AM
  .timeZone('America/Mexico_City')
  .onRun(async (context) => {
    const cutoffDate = subMonths(new Date(), 6); // Mantener solo últimos 6 meses

    try {
      console.log(`Starting cleanup of data older than ${cutoffDate.toISOString()}`);

      // Limpiar métricas diarias antiguas (mantener 6 meses)
      const oldDailyMetrics = await db
        .collection('dailyMetrics')
        .where('timestamp', '<', admin.firestore.Timestamp.fromDate(cutoffDate))
        .get();

      const dailyBatch = db.batch();
      oldDailyMetrics.docs.forEach(doc => {
        dailyBatch.delete(doc.ref);
      });

      if (oldDailyMetrics.size > 0) {
        await dailyBatch.commit();
        console.log(`Deleted ${oldDailyMetrics.size} old daily metrics records`);
      }

      // Limpiar cache de métricas antiguas
      const oldCache = await db
        .collection('metricsCache')
        .where('lastUpdated', '<', admin.firestore.Timestamp.fromDate(subWeeks(new Date(), 2)))
        .get();

      const cacheBatch = db.batch();
      oldCache.docs.forEach(doc => {
        if (doc.id !== 'latest') { // Mantener el documento 'latest'
          cacheBatch.delete(doc.ref);
        }
      });

      if (oldCache.size > 0) {
        await cacheBatch.commit();
        console.log(`Deleted ${oldCache.size} old cache records`);
      }

      // Limpiar logs de errores antiguos
      const oldErrorLogs = await db
        .collection('errorLogs')
        .where('timestamp', '<', admin.firestore.Timestamp.fromDate(subMonths(new Date(), 3)))
        .get();

      const errorBatch = db.batch();
      oldErrorLogs.docs.forEach(doc => {
        errorBatch.delete(doc.ref);
      });

      if (oldErrorLogs.size > 0) {
        await errorBatch.commit();
        console.log(`Deleted ${oldErrorLogs.size} old error log records`);
      }

      // Comprimir datos semanales antiguos a mensuales
      await compressWeeklyToMonthly(cutoffDate);

      console.log('Cleanup completed successfully');

      return {
        success: true,
        deletedRecords: {
          dailyMetrics: oldDailyMetrics.size,
          cache: oldCache.size,
          errorLogs: oldErrorLogs.size
        },
        cutoffDate: cutoffDate.toISOString()
      };

    } catch (error) {
      console.error('Error during cleanup:', error);

      // Log error for monitoring
      await db.collection('errorLogs').add({
        function: 'cleanupOldData',
        error: error.message,
        timestamp: admin.firestore.FieldValue.serverTimestamp(),
        severity: 'high'
      });

      throw error;
    }
  });

// Function auxiliar para comprimir datos semanales a mensuales
async function compressWeeklyToMonthly(cutoffDate: Date): Promise<void> {
  const oldWeeklyMetrics = await db
    .collection('weeklyMetrics')
    .where('timestamp', '<', admin.firestore.Timestamp.fromDate(cutoffDate))
    .get();

  if (oldWeeklyMetrics.size === 0) {
    return;
  }

  // Agrupar por mes
  const monthlyAggregations: { [key: string]: any[] } = {};

  oldWeeklyMetrics.docs.forEach(doc => {
    const data = doc.data();
    const date = new Date(data.weekStart);
    const monthKey = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;

    if (!monthlyAggregations[monthKey]) {
      monthlyAggregations[monthKey] = [];
    }
    monthlyAggregations[monthKey].push(data);
  });

  // Crear agregaciones mensuales
  const monthlyBatch = db.batch();

  for (const [monthKey, weeklyData] of Object.entries(monthlyAggregations)) {
    const monthlyDoc = db.collection('monthlyMetrics').doc(monthKey);

    const aggregated = {
      month: monthKey,
      avgWAU: weeklyData.reduce((sum, week) => sum + week.wau, 0) / weeklyData.length,
      totalSessions: weeklyData.reduce((sum, week) => sum + week.totalSessions, 0),
      totalNewUsers: weeklyData.reduce((sum, week) => sum + week.newUsers, 0),
      avgSessionDuration: weeklyData.reduce((sum, week) => sum + week.avgSessionDuration, 0) / weeklyData.length,
      avgRetentionRate: weeklyData.reduce((sum, week) => sum + week.retentionRate, 0) / weeklyData.length,
      avgChurnRate: weeklyData.reduce((sum, week) => sum + week.churnRate, 0) / weeklyData.length,
      weeksIncluded: weeklyData.length,
      compressedAt: admin.firestore.FieldValue.serverTimestamp()
    };

    monthlyBatch.set(monthlyDoc, aggregated);
  }

  await monthlyBatch.commit();

  // Eliminar datos semanales antiguos
  const weeklyBatch = db.batch();
  oldWeeklyMetrics.docs.forEach(doc => {
    weeklyBatch.delete(doc.ref);
  });

  await weeklyBatch.commit();

  console.log(`Compressed ${oldWeeklyMetrics.size} weekly records into ${Object.keys(monthlyAggregations).length} monthly records`);
}