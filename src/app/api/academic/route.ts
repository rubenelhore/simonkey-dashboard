import { NextRequest, NextResponse } from 'next/server';
import { RealDataService } from '@/services/real-data.service';
import { MockDataService } from '@/services/mock-data.service';

export async function GET(request: NextRequest) {
  try {
    // Try to get real academic data from Firebase, fallback to mock data

    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '30';
    const includeDetails = searchParams.get('details') === 'true';

    // Try to get real academic data with fallback to mock data
    const academicData = await RealDataService.getAcademicMetrics();

    let detailedMetrics = {};

    if (includeDetails) {
      detailedMetrics = {
        difficultyDistribution: [
          { difficulty: 'Fácil', count: 3200, percentage: 45 },
          { difficulty: 'Medio', count: 2800, percentage: 40 },
          { difficulty: 'Difícil', count: 1000, percentage: 15 }
        ],
        subjectDropoutRates: academicData.metrics.popularSubjects.map(subject => ({
          subjectName: subject.subjectName,
          dropoutRate: Math.random() * 15 + 5 // 5-20% dropout
        })).slice(0, 10),
        conceptDetails: academicData.metrics.conceptsProgress.slice(0, 20)
      };
    }

    const response = {
      ...academicData,
      ...(includeDetails && { details: detailedMetrics })
    };

    return NextResponse.json(response);

  } catch (error) {
    console.error('Error fetching academic metrics:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? (error as Error).message : 'An error occurred'
      },
      { status: 500 }
    );
  }
}

// POST para recalcular métricas académicas
export async function POST(request: NextRequest) {
  try {
    // Demo mode - no permissions check required

    const { period } = await request.json();
    const periodDays = period || 30;

    const academicService = new AcademicService();
    const endDate = new Date();
    const startDate = new Date(endDate.getTime() - periodDays * 24 * 60 * 60 * 1000);

    // Recalcular métricas académicas
    const [
      globalScoreAvg,
      conceptsProgress,
      popularSubjects
    ] = await Promise.all([
      academicService.getGlobalScoreAverage(startDate, endDate),
      academicService.getConceptsProgress(),
      academicService.getPopularSubjects()
    ]);

    // Guardar en cache
    const { db } = await import('@/lib/firebase-admin');
    await db().collection('academicCache').doc('latest').set({
      globalScoreAverage: globalScoreAvg,
      totalConcepts: conceptsProgress.length,
      totalSubjects: popularSubjects.length,
      lastUpdated: new Date(),
      updatedBy: 'demo-user',
      period: periodDays
    });

    return NextResponse.json({
      message: 'Academic metrics updated successfully',
      summary: {
        globalScoreAverage: Math.round(globalScoreAvg * 100) / 100,
        conceptsAnalyzed: conceptsProgress.length,
        subjectsAnalyzed: popularSubjects.length
      },
      updatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error updating academic metrics:', error);
    return NextResponse.json(
      { error: 'Failed to update academic metrics' },
      { status: 500 }
    );
  }
}