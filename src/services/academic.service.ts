import { FirebaseService } from './firebase.service';
import { Timestamp } from 'firebase-admin/firestore';

export interface ConceptProgress {
  conceptId: string;
  conceptName: string;
  totalAttempts: number;
  correctAttempts: number;
  averageScore: number;
  progressPercentage: number;
}

export interface SubjectPopularity {
  subjectId: string;
  subjectName: string;
  totalSessions: number;
  totalUsers: number;
  avgSessionDuration: number;
}

export interface StudyEffectiveness {
  timeOfDay: string;
  averageScore: number;
  totalSessions: number;
  effectivenessScore: number;
}

export class AcademicService extends FirebaseService {
  // Promedio global de calificaciones
  async getGlobalScoreAverage(startDate: Date, endDate: Date): Promise<number> {
    const snapshot = await this.db
      .collection('quizResults')
      .where('completedAt', '>=', Timestamp.fromDate(startDate))
      .where('completedAt', '<=', Timestamp.fromDate(endDate))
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

  // Progreso por conceptos
  async getConceptsProgress(): Promise<ConceptProgress[]> {
    const snapshot = await this.db.collection('conceptAttempts').get();

    const conceptsMap = new Map<string, {
      conceptName: string;
      totalAttempts: number;
      correctAttempts: number;
      totalScore: number;
    }>();

    snapshot.docs.forEach(doc => {
      const data = doc.data();
      const conceptId = data.conceptId;
      const conceptName = data.conceptName || conceptId;
      const isCorrect = data.isCorrect || false;
      const score = data.score || 0;

      if (!conceptsMap.has(conceptId)) {
        conceptsMap.set(conceptId, {
          conceptName,
          totalAttempts: 0,
          correctAttempts: 0,
          totalScore: 0
        });
      }

      const concept = conceptsMap.get(conceptId)!;
      concept.totalAttempts++;
      concept.totalScore += score;
      if (isCorrect) {
        concept.correctAttempts++;
      }
    });

    return Array.from(conceptsMap.entries()).map(([conceptId, data]) => ({
      conceptId,
      conceptName: data.conceptName,
      totalAttempts: data.totalAttempts,
      correctAttempts: data.correctAttempts,
      averageScore: data.totalAttempts > 0 ? data.totalScore / data.totalAttempts : 0,
      progressPercentage: data.totalAttempts > 0 ? (data.correctAttempts / data.totalAttempts) * 100 : 0
    }));
  }

  // Materias más populares
  async getPopularSubjects(): Promise<SubjectPopularity[]> {
    const sessionsSnapshot = await this.db.collection('studySessions').get();

    const subjectsMap = new Map<string, {
      subjectName: string;
      totalSessions: number;
      users: Set<string>;
      totalDuration: number;
    }>();

    sessionsSnapshot.docs.forEach(doc => {
      const data = doc.data();
      const subjectId = data.subjectId;
      const subjectName = data.subjectName || subjectId;
      const userId = data.userId;
      const duration = this.calculateSessionDuration(data);

      if (!subjectsMap.has(subjectId)) {
        subjectsMap.set(subjectId, {
          subjectName,
          totalSessions: 0,
          users: new Set(),
          totalDuration: 0
        });
      }

      const subject = subjectsMap.get(subjectId)!;
      subject.totalSessions++;
      subject.users.add(userId);
      subject.totalDuration += duration;
    });

    return Array.from(subjectsMap.entries())
      .map(([subjectId, data]) => ({
        subjectId,
        subjectName: data.subjectName,
        totalSessions: data.totalSessions,
        totalUsers: data.users.size,
        avgSessionDuration: data.totalSessions > 0 ? data.totalDuration / data.totalSessions : 0
      }))
      .sort((a, b) => b.totalSessions - a.totalSessions);
  }

  // Efectividad del estudio por hora del día
  async getStudyEffectiveness(startDate: Date, endDate: Date): Promise<StudyEffectiveness[]> {
    const snapshot = await this.db
      .collection('quizResults')
      .where('completedAt', '>=', Timestamp.fromDate(startDate))
      .where('completedAt', '<=', Timestamp.fromDate(endDate))
      .get();

    const hourlyData = new Map<number, {
      totalScore: number;
      totalSessions: number;
    }>();

    snapshot.docs.forEach(doc => {
      const data = doc.data();
      const completedAt = data.completedAt as Timestamp;
      const hour = completedAt.toDate().getHours();
      const score = data.score || 0;

      if (!hourlyData.has(hour)) {
        hourlyData.set(hour, {
          totalScore: 0,
          totalSessions: 0
        });
      }

      const hourData = hourlyData.get(hour)!;
      hourData.totalScore += score;
      hourData.totalSessions++;
    });

    return Array.from(hourlyData.entries())
      .map(([hour, data]) => {
        const averageScore = data.totalSessions > 0 ? data.totalScore / data.totalSessions : 0;
        return {
          timeOfDay: `${hour.toString().padStart(2, '0')}:00`,
          averageScore,
          totalSessions: data.totalSessions,
          effectivenessScore: this.calculateEffectivenessScore(averageScore, data.totalSessions)
        };
      })
      .sort((a, b) => parseInt(a.timeOfDay) - parseInt(b.timeOfDay));
  }

  // Tiempo promedio por pregunta
  async getAverageQuestionTime(startDate: Date, endDate: Date): Promise<number> {
    const snapshot = await this.db
      .collection('questionAttempts')
      .where('attemptedAt', '>=', Timestamp.fromDate(startDate))
      .where('attemptedAt', '<=', Timestamp.fromDate(endDate))
      .get();

    let totalTime = 0;
    let totalQuestions = 0;

    snapshot.docs.forEach(doc => {
      const data = doc.data();
      if (data.timeSpent && typeof data.timeSpent === 'number') {
        totalTime += data.timeSpent;
        totalQuestions++;
      }
    });

    return totalQuestions > 0 ? totalTime / totalQuestions / 1000 : 0; // en segundos
  }

  // Distribución de dificultad de preguntas respondidas
  async getDifficultyDistribution(startDate: Date, endDate: Date): Promise<{ [key: string]: number }> {
    const snapshot = await this.db
      .collection('questionAttempts')
      .where('attemptedAt', '>=', Timestamp.fromDate(startDate))
      .where('attemptedAt', '<=', Timestamp.fromDate(endDate))
      .get();

    const distribution: { [key: string]: number } = {
      easy: 0,
      medium: 0,
      hard: 0
    };

    snapshot.docs.forEach(doc => {
      const data = doc.data();
      const difficulty = data.difficulty || 'medium';
      if (difficulty in distribution) {
        distribution[difficulty]++;
      }
    });

    return distribution;
  }

  // Tasa de abandono por materia
  async getSubjectDropoutRate(): Promise<{ subjectId: string; subjectName: string; dropoutRate: number }[]> {
    const sessionsSnapshot = await this.db.collection('studySessions').get();

    const subjectData = new Map<string, {
      subjectName: string;
      totalSessions: number;
      completedSessions: number;
    }>();

    sessionsSnapshot.docs.forEach(doc => {
      const data = doc.data();
      const subjectId = data.subjectId;
      const subjectName = data.subjectName || subjectId;
      const isCompleted = data.endTime && data.status === 'completed';

      if (!subjectData.has(subjectId)) {
        subjectData.set(subjectId, {
          subjectName,
          totalSessions: 0,
          completedSessions: 0
        });
      }

      const subject = subjectData.get(subjectId)!;
      subject.totalSessions++;
      if (isCompleted) {
        subject.completedSessions++;
      }
    });

    return Array.from(subjectData.entries()).map(([subjectId, data]) => ({
      subjectId,
      subjectName: data.subjectName,
      dropoutRate: data.totalSessions > 0 ? ((data.totalSessions - data.completedSessions) / data.totalSessions) * 100 : 0
    }));
  }

  // Helpers privados
  private calculateSessionDuration(sessionData: any): number {
    if (sessionData.endTime && sessionData.startTime) {
      const endTime = sessionData.endTime as Timestamp;
      const startTime = sessionData.startTime as Timestamp;
      return endTime.toMillis() - startTime.toMillis();
    }
    return 0;
  }

  private calculateEffectivenessScore(averageScore: number, totalSessions: number): number {
    // Score basado en puntuación promedio (0-70 puntos) y volumen de sesiones (0-30 puntos)
    const scorePoints = Math.min(averageScore / 100 * 70, 70);
    const volumePoints = Math.min(totalSessions / 50 * 30, 30);

    return Math.round(scorePoints + volumePoints);
  }
}