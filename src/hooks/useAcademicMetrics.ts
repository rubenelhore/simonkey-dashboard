import { useQuery } from '@tanstack/react-query';

interface AcademicData {
  summary: {
    globalScoreAverage: number;
    totalConcepts: number;
    averageConceptProgress: number;
    averageQuestionTime: number;
    mostPopularSubject: string;
    peakStudyHour: string;
  };
  metrics: {
    conceptsProgress: Array<{
      conceptId: string;
      conceptName: string;
      totalAttempts: number;
      correctAttempts: number;
      averageScore: number;
      progressPercentage: number;
    }>;
    popularSubjects: Array<{
      subjectId: string;
      subjectName: string;
      totalSessions: number;
      totalUsers: number;
      avgSessionDuration: number;
    }>;
    studyEffectiveness: Array<{
      timeOfDay: string;
      averageScore: number;
      totalSessions: number;
      effectivenessScore: number;
    }>;
  };
  metadata: {
    period: number;
    startDate: string;
    endDate: string;
    timestamp: string;
    dataPoints: {
      concepts: number;
      subjects: number;
      hourlyData: number;
    };
  };
  details?: {
    difficultyDistribution: Array<{
      difficulty: string;
      count: number;
      percentage: number;
    }>;
    subjectDropoutRates: Array<{
      subjectName: string;
      dropoutRate: number;
    }>;
    conceptDetails: Array<{
      conceptId: string;
      conceptName: string;
      totalAttempts: number;
      correctAttempts: number;
      averageScore: number;
      progressPercentage: number;
    }>;
  };
}

export function useAcademicMetrics(period: number = 30, includeDetails: boolean = false) {
  return useQuery<AcademicData>({
    queryKey: ['academic-metrics', period, includeDetails],
    queryFn: async () => {
      const params = new URLSearchParams({
        period: period.toString(),
        ...(includeDetails && { details: 'true' }),
      });

      const response = await fetch(`/api/academic?${params}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    },
    refetchInterval: 10 * 60 * 1000, // Refetch every 10 minutes
    staleTime: 5 * 60 * 1000, // Data is fresh for 5 minutes
  });
}

