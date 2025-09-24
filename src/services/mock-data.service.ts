// Servicio de datos simulados realistas para Simonkey Dashboard
export class MockDataService {
  // Simular datos de usuarios activos
  static generateActiveUsers() {
    const today = new Date();
    const dau = Math.floor(Math.random() * 3000) + 8000; // 8K-11K usuarios diarios
    const wau = Math.floor(dau * 4.5 + Math.random() * 5000); // ~4.5x el DAU
    const mau = Math.floor(wau * 3.2 + Math.random() * 10000); // ~3.2x el WAU

    return {
      dau,
      wau,
      mau,
      totalUsers: Math.floor(mau * 2.5 + Math.random() * 20000) // Total acumulado
    };
  }

  // Simular distribución de suscripciones
  static generateSubscriptionDistribution() {
    const total = 25000;
    return [
      { type: 'free', count: Math.floor(total * 0.70), percentage: 70 },
      { type: 'pro', count: Math.floor(total * 0.20), percentage: 20 },
      { type: 'school', count: Math.floor(total * 0.08), percentage: 8 },
      { type: 'university', count: Math.floor(total * 0.02), percentage: 2 }
    ];
  }

  // Simular métricas de engagement
  static generateEngagementMetrics() {
    const totalSessions = Math.floor(Math.random() * 15000) + 45000; // 45K-60K sesiones
    const activeUsers = Math.floor(Math.random() * 3000) + 8000; // 8K-11K usuarios activos
    const avgSessionTime = Math.random() * 10 + 15; // 15-25 minutos
    const avgSessionsPerUser = totalSessions / activeUsers;
    const engagementScore = Math.floor(avgSessionTime * 2 + avgSessionsPerUser * 10);

    return {
      totalSessions,
      activeUsers,
      averageSessionTime: Math.round(avgSessionTime * 100) / 100,
      averageSessionsPerUser: Math.round(avgSessionsPerUser * 100) / 100,
      engagementScore: Math.min(engagementScore, 100)
    };
  }

  // Simular datos históricos para gráficos
  static generateHistoricalTrend(days: number = 7) {
    const data = [];
    const today = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      // Simular variación realista día a día
      const baseDau = 9000;
      const baseWau = 35000;
      const variation = (Math.random() - 0.5) * 0.2; // ±10% variación

      data.push({
        date: date.toISOString().split('T')[0],
        dau: Math.floor(baseDau * (1 + variation)),
        wau: Math.floor(baseWau * (1 + variation * 0.5))
      });
    }

    return data;
  }

  // Simular cambios porcentuales
  static generateChangeComparisons() {
    return {
      mauChange: (Math.random() - 0.3) * 20, // -6% a +14%
      dauChange: (Math.random() - 0.2) * 15, // -3% a +12%
      engagementChange: (Math.random() - 0.4) * 10, // -4% a +6%
      sessionTimeChange: (Math.random() - 0.5) * 8 // -4% a +4%
    };
  }

  // Simular métricas académicas
  static generateAcademicMetrics() {
    const concepts = [];
    const subjects = [];
    const studyEffectiveness = [];

    // Generar conceptos populares
    const conceptNames = [
      'Álgebra Básica', 'Geometría', 'Trigonometría', 'Cálculo Diferencial',
      'Probabilidad', 'Estadística', 'Funciones', 'Ecuaciones',
      'Física Mecánica', 'Química Orgánica'
    ];

    conceptNames.forEach((name, index) => {
      const totalAttempts = Math.floor(Math.random() * 5000) + 1000;
      const correctAttempts = Math.floor(totalAttempts * (0.6 + Math.random() * 0.3));

      concepts.push({
        conceptId: `concept_${index + 1}`,
        conceptName: name,
        totalAttempts,
        correctAttempts,
        averageScore: Math.round((correctAttempts / totalAttempts) * 100),
        progressPercentage: Math.floor(Math.random() * 40) + 60
      });
    });

    // Generar materias populares
    const subjectNames = [
      'Matemáticas', 'Física', 'Química', 'Biología', 'Historia',
      'Geografía', 'Literatura', 'Inglés'
    ];

    subjectNames.forEach((name, index) => {
      subjects.push({
        subjectId: `subject_${index + 1}`,
        subjectName: name,
        totalSessions: Math.floor(Math.random() * 8000) + 2000,
        totalUsers: Math.floor(Math.random() * 1500) + 500,
        avgSessionDuration: Math.round((Math.random() * 10 + 15) * 100) / 100
      });
    });

    // Generar efectividad por hora
    for (let hour = 6; hour <= 23; hour++) {
      const timeOfDay = `${hour}:00`;
      const totalSessions = Math.floor(Math.random() * 2000) + 500;
      const averageScore = Math.round((Math.random() * 20 + 70) * 100) / 100;

      studyEffectiveness.push({
        timeOfDay,
        averageScore,
        totalSessions,
        effectivenessScore: Math.round(averageScore * (totalSessions / 1000))
      });
    }

    const globalScoreAverage = Math.round((Math.random() * 10 + 80) * 100) / 100;
    const avgQuestionTime = Math.round((Math.random() * 30 + 45) * 100) / 100;
    const mostPopular = subjects.reduce((max, subject) =>
      subject.totalSessions > max.totalSessions ? subject : max
    );
    const peakHour = studyEffectiveness.reduce((max, current) =>
      current.effectivenessScore > max.effectivenessScore ? current : max
    );

    return {
      summary: {
        globalScoreAverage,
        totalConcepts: concepts.length,
        averageConceptProgress: Math.round(concepts.reduce((sum, c) => sum + c.progressPercentage, 0) / concepts.length * 100) / 100,
        averageQuestionTime: avgQuestionTime,
        mostPopularSubject: mostPopular.subjectName,
        peakStudyHour: peakHour.timeOfDay
      },
      metrics: {
        conceptsProgress: concepts.slice(0, 10),
        popularSubjects: subjects.slice(0, 10),
        studyEffectiveness: studyEffectiveness.filter(item => item.totalSessions > 0)
      },
      metadata: {
        period: 30,
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date().toISOString(),
        timestamp: new Date().toISOString(),
        dataPoints: {
          concepts: concepts.length,
          subjects: subjects.length,
          hourlyData: studyEffectiveness.length
        }
      }
    };
  }
}