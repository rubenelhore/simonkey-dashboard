import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, subDays } from 'date-fns';

const db = admin.firestore();

// Function para generar reportes automáticos
export const generateReports = functions.pubsub
  .schedule('0 6 * * 1') // Cada lunes a las 6 AM
  .timeZone('America/Mexico_City')
  .onRun(async (context) => {
    const reportDate = new Date();

    try {
      console.log(`Starting report generation for ${format(reportDate, 'yyyy-MM-dd')}`);

      // Generar reporte semanal
      const weeklyReport = await generateWeeklyReport(reportDate);

      // Generar reporte mensual si es inicio de mes
      let monthlyReport = null;
      if (reportDate.getDate() <= 7) { // Primera semana del mes
        monthlyReport = await generateMonthlyReport(reportDate);
      }

      // Guardar reportes
      const reportDoc = {
        generatedAt: admin.firestore.FieldValue.serverTimestamp(),
        reportDate: format(reportDate, 'yyyy-MM-dd'),
        weekly: weeklyReport,
        ...(monthlyReport && { monthly: monthlyReport }),
        version: '1.0'
      };

      await db.collection('reports').doc(`report_${format(reportDate, 'yyyy-MM-dd')}`).set(reportDoc);

      // Notificar a administradores (opcional)
      await notifyAdministrators(weeklyReport, monthlyReport);

      console.log('Reports generated successfully');

      return {
        success: true,
        reportDate: format(reportDate, 'yyyy-MM-dd'),
        weeklyReport: !!weeklyReport,
        monthlyReport: !!monthlyReport
      };

    } catch (error) {
      console.error('Error generating reports:', error);

      await db.collection('errorLogs').add({
        function: 'generateReports',
        error: error.message,
        timestamp: admin.firestore.FieldValue.serverTimestamp(),
        severity: 'medium'
      });

      throw error;
    }
  });

// Generar reporte semanal
async function generateWeeklyReport(date: Date) {
  const weekStart = startOfWeek(subDays(date, 7));
  const weekEnd = endOfWeek(subDays(date, 7));

  // Obtener métricas de la semana
  const weekId = `${format(weekStart, 'yyyy-MM-dd')}_${format(weekEnd, 'yyyy-MM-dd')}`;
  const weeklyMetricsDoc = await db.collection('weeklyMetrics').doc(weekId).get();

  if (!weeklyMetricsDoc.exists) {
    console.warn(`No weekly metrics found for ${weekId}`);
    return null;
  }

  const weeklyMetrics = weeklyMetricsDoc.data();

  // Obtener métricas diarias de la semana
  const dailyMetrics = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(weekStart);
    day.setDate(day.getDate() + i);
    const dayId = format(day, 'yyyy-MM-dd');

    const dailyDoc = await db.collection('dailyMetrics').doc(dayId).get();
    if (dailyDoc.exists) {
      dailyMetrics.push({
        date: dayId,
        ...dailyDoc.data()
      });
    }
  }

  // Calcular insights
  const insights = generateWeeklyInsights(weeklyMetrics, dailyMetrics);

  return {
    period: {
      start: format(weekStart, 'yyyy-MM-dd'),
      end: format(weekEnd, 'yyyy-MM-dd'),
      type: 'weekly'
    },
    summary: {
      wau: weeklyMetrics.wau,
      totalSessions: weeklyMetrics.totalSessions,
      newUsers: weeklyMetrics.newUsers,
      avgSessionDuration: Math.round(weeklyMetrics.avgSessionDuration * 100) / 100,
      retentionRate: Math.round(weeklyMetrics.retentionRate * 100) / 100,
      churnRate: Math.round(weeklyMetrics.churnRate * 100) / 100
    },
    dailyBreakdown: dailyMetrics,
    insights,
    generatedAt: new Date().toISOString()
  };
}

// Generar reporte mensual
async function generateMonthlyReport(date: Date) {
  const prevMonth = new Date(date.getFullYear(), date.getMonth() - 1);
  const monthStart = startOfMonth(prevMonth);
  const monthEnd = endOfMonth(prevMonth);
  const monthKey = format(prevMonth, 'yyyy-MM');

  // Intentar obtener datos mensuales agregados
  const monthlyDoc = await db.collection('monthlyMetrics').doc(monthKey).get();

  if (monthlyDoc.exists) {
    const monthlyData = monthlyDoc.data();

    return {
      period: {
        start: format(monthStart, 'yyyy-MM-dd'),
        end: format(monthEnd, 'yyyy-MM-dd'),
        type: 'monthly'
      },
      summary: {
        avgWAU: Math.round(monthlyData.avgWAU * 100) / 100,
        totalSessions: monthlyData.totalSessions,
        totalNewUsers: monthlyData.totalNewUsers,
        avgSessionDuration: Math.round(monthlyData.avgSessionDuration * 100) / 100,
        avgRetentionRate: Math.round(monthlyData.avgRetentionRate * 100) / 100,
        avgChurnRate: Math.round(monthlyData.avgChurnRate * 100) / 100
      },
      insights: generateMonthlyInsights(monthlyData),
      generatedAt: new Date().toISOString()
    };
  }

  // Si no hay datos mensuales, calcular desde semanales
  return await calculateMonthlyFromWeekly(monthStart, monthEnd, monthKey);
}

// Generar insights semanales
function generateWeeklyInsights(weeklyMetrics: any, dailyMetrics: any[]) {
  const insights = [];

  // Análisis de tendencia de usuarios activos
  if (dailyMetrics.length >= 2) {
    const firstHalf = dailyMetrics.slice(0, Math.ceil(dailyMetrics.length / 2));
    const secondHalf = dailyMetrics.slice(Math.ceil(dailyMetrics.length / 2));

    const firstHalfAvg = firstHalf.reduce((sum, day) => sum + day.dau, 0) / firstHalf.length;
    const secondHalfAvg = secondHalf.reduce((sum, day) => sum + day.dau, 0) / secondHalf.length;

    if (secondHalfAvg > firstHalfAvg * 1.1) {
      insights.push({
        type: 'positive',
        title: 'Crecimiento de usuarios activos',
        description: `Los usuarios activos diarios aumentaron un ${Math.round(((secondHalfAvg - firstHalfAvg) / firstHalfAvg) * 100)}% en la segunda mitad de la semana.`
      });
    } else if (secondHalfAvg < firstHalfAvg * 0.9) {
      insights.push({
        type: 'warning',
        title: 'Declive en usuarios activos',
        description: `Los usuarios activos diarios disminuyeron un ${Math.round(((firstHalfAvg - secondHalfAvg) / firstHalfAvg) * 100)}% en la segunda mitad de la semana.`
      });
    }
  }

  // Análisis de retención
  if (weeklyMetrics.retentionRate > 70) {
    insights.push({
      type: 'positive',
      title: 'Excelente retención',
      description: `La tasa de retención semanal del ${weeklyMetrics.retentionRate.toFixed(1)}% está por encima del objetivo.`
    });
  } else if (weeklyMetrics.retentionRate < 50) {
    insights.push({
      type: 'alert',
      title: 'Baja retención',
      description: `La tasa de retención semanal del ${weeklyMetrics.retentionRate.toFixed(1)}% requiere atención.`
    });
  }

  // Análisis de sesiones
  const avgSessionsPerUser = weeklyMetrics.totalSessions / weeklyMetrics.wau;
  if (avgSessionsPerUser > 5) {
    insights.push({
      type: 'positive',
      title: 'Alta frecuencia de uso',
      description: `Los usuarios tuvieron un promedio de ${avgSessionsPerUser.toFixed(1)} sesiones por semana.`
    });
  }

  return insights;
}

// Generar insights mensuales
function generateMonthlyInsights(monthlyData: any) {
  const insights = [];

  // Análisis de crecimiento mensual
  if (monthlyData.totalNewUsers > 1000) {
    insights.push({
      type: 'positive',
      title: 'Fuerte crecimiento',
      description: `Se registraron ${monthlyData.totalNewUsers} nuevos usuarios este mes.`
    });
  }

  // Análisis de engagement
  if (monthlyData.avgSessionDuration > 20) {
    insights.push({
      type: 'positive',
      title: 'Alto engagement',
      description: `La duración promedio de sesión de ${monthlyData.avgSessionDuration.toFixed(1)} minutos indica un buen engagement.`
    });
  }

  return insights;
}

// Calcular métricas mensuales desde datos semanales
async function calculateMonthlyFromWeekly(monthStart: Date, monthEnd: Date, monthKey: string) {
  const weeklySnapshot = await db
    .collection('weeklyMetrics')
    .where('weekStart', '>=', format(monthStart, 'yyyy-MM-dd'))
    .where('weekStart', '<=', format(monthEnd, 'yyyy-MM-dd'))
    .get();

  if (weeklySnapshot.empty) {
    return null;
  }

  const weeklyData = weeklySnapshot.docs.map(doc => doc.data());

  const summary = {
    avgWAU: weeklyData.reduce((sum, week) => sum + week.wau, 0) / weeklyData.length,
    totalSessions: weeklyData.reduce((sum, week) => sum + week.totalSessions, 0),
    totalNewUsers: weeklyData.reduce((sum, week) => sum + week.newUsers, 0),
    avgSessionDuration: weeklyData.reduce((sum, week) => sum + week.avgSessionDuration, 0) / weeklyData.length,
    avgRetentionRate: weeklyData.reduce((sum, week) => sum + week.retentionRate, 0) / weeklyData.length,
    avgChurnRate: weeklyData.reduce((sum, week) => sum + week.churnRate, 0) / weeklyData.length
  };

  return {
    period: {
      start: format(monthStart, 'yyyy-MM-dd'),
      end: format(monthEnd, 'yyyy-MM-dd'),
      type: 'monthly'
    },
    summary: {
      avgWAU: Math.round(summary.avgWAU * 100) / 100,
      totalSessions: summary.totalSessions,
      totalNewUsers: summary.totalNewUsers,
      avgSessionDuration: Math.round(summary.avgSessionDuration * 100) / 100,
      avgRetentionRate: Math.round(summary.avgRetentionRate * 100) / 100,
      avgChurnRate: Math.round(summary.avgChurnRate * 100) / 100
    },
    insights: generateMonthlyInsights(summary),
    generatedAt: new Date().toISOString()
  };
}

// Notificar administradores
async function notifyAdministrators(weeklyReport: any, monthlyReport: any) {
  try {
    const adminUsers = await db
      .collection('dashboardUsers')
      .where('role', '==', 'admin')
      .where('notifications.reports', '==', true)
      .get();

    const notifications = [];

    adminUsers.docs.forEach(doc => {
      const userData = doc.data();
      notifications.push({
        userId: doc.id,
        email: userData.email,
        type: 'report_generated',
        title: 'Nuevos reportes disponibles',
        message: `Se han generado nuevos reportes: ${weeklyReport ? 'Semanal' : ''}${monthlyReport ? ', Mensual' : ''}`,
        data: {
          weeklyReport: !!weeklyReport,
          monthlyReport: !!monthlyReport
        },
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        read: false
      });
    });

    // Guardar notificaciones
    const batch = db.batch();
    notifications.forEach(notification => {
      const notificationRef = db.collection('notifications').doc();
      batch.set(notificationRef, notification);
    });

    await batch.commit();

    console.log(`Sent notifications to ${notifications.length} administrators`);

  } catch (error) {
    console.error('Error notifying administrators:', error);
  }
}