// Servicio de datos simulados realistas para Simonkey Dashboard
export class MockDataService {
  // Simular datos de usuarios activos realistas para Simonkey
  static generateActiveUsers() {
    const today = new Date();

    // Datos más realistas basados en una plataforma educativa en crecimiento
    const baseDau = 12500;
    const variation = (Math.random() - 0.5) * 0.15; // ±7.5% variación diaria
    const dau = Math.floor(baseDau * (1 + variation));

    const wau = Math.floor(dau * 5.2 + Math.random() * 2000); // Factor más alto para educación
    const mau = Math.floor(wau * 3.8 + Math.random() * 5000); // Mayor retención mensual

    return {
      dau,
      wau,
      mau,
      totalUsers: 285000 + Math.floor(Math.random() * 15000) // Base sólida + variación
    };
  }

  // Simular distribución de suscripciones más realista
  static generateSubscriptionDistribution() {
    const total = 65000; // Base de usuarios más amplia
    return [
      { type: 'Gratuito', count: Math.floor(total * 0.72), percentage: 72 },
      { type: 'Premium', count: Math.floor(total * 0.18), percentage: 18 },
      { type: 'Institucional', count: Math.floor(total * 0.07), percentage: 7 },
      { type: 'Enterprise', count: Math.floor(total * 0.03), percentage: 3 }
    ];
  }

  // Simular métricas de engagement para plataforma educativa
  static generateEngagementMetrics() {
    const baseSessions = 78000;
    const sessionVariation = (Math.random() - 0.5) * 0.12; // ±6% variación
    const totalSessions = Math.floor(baseSessions * (1 + sessionVariation));

    const baseActiveUsers = 12800;
    const userVariation = (Math.random() - 0.5) * 0.10; // ±5% variación
    const activeUsers = Math.floor(baseActiveUsers * (1 + userVariation));

    // Tiempo de sesión más realista para educación (estudio concentrado)
    const avgSessionTime = Math.random() * 8 + 22; // 22-30 minutos
    const avgSessionsPerUser = totalSessions / activeUsers;
    const engagementScore = Math.floor(avgSessionTime * 1.8 + avgSessionsPerUser * 8);

    return {
      totalSessions,
      activeUsers,
      averageSessionTime: Math.round(avgSessionTime * 100) / 100,
      averageSessionsPerUser: Math.round(avgSessionsPerUser * 100) / 100,
      engagementScore: Math.min(engagementScore, 100)
    };
  }

  // Simular datos históricos con tendencias realistas
  static generateHistoricalTrend(days: number = 7) {
    const data = [];
    const today = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      // Tendencia de crecimiento gradual con variación diaria
      const baseDau = 12500;
      const baseWau = 65000;

      // Factor de crecimiento temporal (más usuarios hacia el presente)
      const growthFactor = 1 + (days - 1 - i) * 0.008; // Crecimiento ~0.8% por día

      // Variación diaria natural
      const dayOfWeek = date.getDay();
      const weekendFactor = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.85 : 1.0; // Menos uso en fines de semana

      const variation = (Math.random() - 0.5) * 0.12; // ±6% variación aleatoria

      data.push({
        date: date.toISOString().split('T')[0],
        dau: Math.floor(baseDau * growthFactor * weekendFactor * (1 + variation)),
        wau: Math.floor(baseWau * growthFactor * (1 + variation * 0.3))
      });
    }

    return data;
  }

  // Simular cambios porcentuales realistas para crecimiento
  static generateChangeComparisons() {
    // Tendencia positiva pero con variaciones realistas
    return {
      mauChange: (Math.random() - 0.15) * 12 + 3.5, // Promedio +3.5%, rango -1.3% a +8.3%
      dauChange: (Math.random() - 0.20) * 10 + 2.8, // Promedio +2.8%, rango -2.2% a +7.8%
      engagementChange: (Math.random() - 0.25) * 8 + 1.9, // Promedio +1.9%, rango -2.1% a +5.9%
      sessionTimeChange: (Math.random() - 0.30) * 6 + 1.2 // Promedio +1.2%, rango -1.6% a +4.0%
    };
  }

  // Simular métricas académicas
  static generateAcademicMetrics() {
    const concepts: any[] = [];
    const subjects: any[] = [];
    const studyEffectiveness: any[] = [];

    // Generar conceptos populares con dificultad variada
    const conceptNames = [
      'Operaciones Básicas', 'Fracciones', 'Álgebra Básica', 'Geometría Plana',
      'Trigonometría', 'Ecuaciones Lineales', 'Funciones', 'Probabilidad',
      'Estadística Descriptiva', 'Cálculo Diferencial', 'Logaritmos', 'Matrices',
      'Física: Cinemática', 'Química: Enlaces', 'Biología: Célula'
    ];

    conceptNames.forEach((name, index) => {
      // Ajustar dificultad según el concepto
      const difficulty = index < 4 ? 'easy' : index < 10 ? 'medium' : 'hard';
      const baseAttempts = difficulty === 'easy' ? 8000 : difficulty === 'medium' ? 5500 : 3200;
      const baseAccuracy = difficulty === 'easy' ? 0.82 : difficulty === 'medium' ? 0.72 : 0.61;

      const totalAttempts = Math.floor(baseAttempts * (0.85 + Math.random() * 0.30));
      const accuracyVariation = (Math.random() - 0.5) * 0.15; // ±7.5% variación
      const finalAccuracy = Math.max(0.4, Math.min(0.95, baseAccuracy + accuracyVariation));
      const correctAttempts = Math.floor(totalAttempts * finalAccuracy);

      concepts.push({
        conceptId: `concept_${index + 1}`,
        conceptName: name,
        totalAttempts,
        correctAttempts,
        averageScore: Math.round(finalAccuracy * 100),
        progressPercentage: Math.floor(Math.random() * 25 + (difficulty === 'easy' ? 75 : difficulty === 'medium' ? 65 : 55)),
        difficulty: difficulty
      });
    });

    // Generar materias populares con distribución realista
    const subjectData = [
      { name: 'Matemáticas', popularity: 1.0, avgDuration: 28 },
      { name: 'Física', popularity: 0.65, avgDuration: 25 },
      { name: 'Química', popularity: 0.58, avgDuration: 24 },
      { name: 'Biología', popularity: 0.72, avgDuration: 22 },
      { name: 'Historia', popularity: 0.45, avgDuration: 19 },
      { name: 'Geografía', popularity: 0.38, avgDuration: 18 },
      { name: 'Literatura', popularity: 0.41, avgDuration: 21 },
      { name: 'Inglés', popularity: 0.83, avgDuration: 26 },
      { name: 'Programación', popularity: 0.52, avgDuration: 32 },
      { name: 'Estadística', popularity: 0.47, avgDuration: 27 }
    ];

    subjectData.forEach((subject, index) => {
      const baseSessions = 12000;
      const sessionVariation = (Math.random() - 0.5) * 0.20; // ±10%
      const totalSessions = Math.floor(baseSessions * subject.popularity * (1 + sessionVariation));

      const baseUsers = 2800;
      const userVariation = (Math.random() - 0.5) * 0.18; // ±9%
      const totalUsers = Math.floor(baseUsers * subject.popularity * (1 + userVariation));

      const durationVariation = (Math.random() - 0.5) * 0.25; // ±12.5%
      const avgSessionDuration = Math.round((subject.avgDuration * (1 + durationVariation)) * 100) / 100;

      subjects.push({
        subjectId: `subject_${index + 1}`,
        subjectName: subject.name,
        totalSessions,
        totalUsers,
        avgSessionDuration
      });
    });

    // Generar efectividad por hora con patrones realistas
    for (let hour = 6; hour <= 23; hour++) {
      const timeOfDay = `${hour}:00`;

      // Patrones de uso realistas durante el día
      let sessionMultiplier = 1.0;
      let scoreMultiplier = 1.0;

      if (hour >= 6 && hour <= 8) { // Mañana temprano
        sessionMultiplier = 0.4;
        scoreMultiplier = 1.15; // Mayor concentración
      } else if (hour >= 9 && hour <= 12) { // Mañana
        sessionMultiplier = 1.2;
        scoreMultiplier = 1.10;
      } else if (hour >= 13 && hour <= 15) { // Después del almuerzo
        sessionMultiplier = 0.8;
        scoreMultiplier = 0.95;
      } else if (hour >= 16 && hour <= 18) { // Tarde
        sessionMultiplier = 1.5;
        scoreMultiplier = 1.05;
      } else if (hour >= 19 && hour <= 21) { // Noche
        sessionMultiplier = 1.8; // Peak hour
        scoreMultiplier = 1.08;
      } else { // Noche tardía
        sessionMultiplier = 0.6;
        scoreMultiplier = 0.92;
      }

      const baseSessions = 3200;
      const totalSessions = Math.floor(baseSessions * sessionMultiplier * (0.85 + Math.random() * 0.30));

      const baseScore = 76;
      const scoreVariation = (Math.random() - 0.5) * 8; // ±4 puntos
      const averageScore = Math.round((baseScore * scoreMultiplier + scoreVariation) * 100) / 100;

      studyEffectiveness.push({
        timeOfDay,
        averageScore: Math.max(50, Math.min(95, averageScore)),
        totalSessions,
        effectivenessScore: Math.round(averageScore * (totalSessions / 1000))
      });
    }

    // Métricas globales más realistas
    const conceptScores = concepts.map(c => c.averageScore);
    const globalScoreAverage = Math.round((conceptScores.reduce((sum, score) => sum + score, 0) / conceptScores.length) * 100) / 100;

    const avgQuestionTime = Math.round((Math.random() * 20 + 52) * 100) / 100; // 52-72 segundos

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