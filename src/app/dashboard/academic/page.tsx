'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LineChart } from '@/components/charts/LineChart';
import { DonutChart } from '@/components/charts/DonutChart';
import { useAcademicMetrics } from '@/hooks/useAcademicMetrics';
import {
  GraduationCap,
  BookOpen,
  Target,
  Clock,
  TrendingUp,
  Users,
  Award,
  CalendarDays,
  RefreshCw,
  Brain,
  BarChart3
} from 'lucide-react';

export default function AcademicPage() {
  const [period, setPeriod] = useState(30);
  const { data: academic, isLoading, refetch } = useAcademicMetrics(period, true);

  // Datos para gráfico de progreso por hora
  const studyEffectivenessData = academic?.metrics?.studyEffectiveness?.map(item => ({
    hour: item.timeOfDay,
    score: item.averageScore,
    sessions: item.totalSessions
  })) || [];

  const getDifficultyColor = (difficulty: string): string => {
    const colors: Record<string, string> = {
      'Fácil': '#10B981',
      'Medio': '#F59E0B',
      'Difícil': '#EF4444'
    };
    return colors[difficulty] || '#6B7280';
  };

  const getPerformanceColor = (score: number): string => {
    if (score >= 85) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            Métricas Académicas
          </h1>
          <p className="text-muted-foreground">
            Análisis del rendimiento académico y progreso educativo
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4" />
            <span>{period} días</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isLoading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Actualizar
          </Button>
        </div>
      </div>

      {/* Period Selector */}
      <div className="flex gap-2">
        {[7, 30, 90].map((days) => (
          <Button
            key={days}
            variant={period === days ? "default" : "outline"}
            size="sm"
            onClick={() => setPeriod(days)}
          >
            {days} días
          </Button>
        ))}
      </div>

      {/* KPIs académicos principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target className="h-4 w-4" />
              Promedio Global
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {academic?.summary?.globalScoreAverage?.toFixed(1) || '0.0'}%
            </div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">+3.2%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Total Conceptos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {academic?.summary?.totalConcepts || 0}
            </div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">+15</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Tiempo por Pregunta
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {academic?.summary?.averageQuestionTime?.toFixed(1) || '0.0'}s
            </div>
            <div className="flex items-center text-sm text-red-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">-2.1%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Award className="h-4 w-4" />
              Progreso Promedio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {academic?.summary?.averageConceptProgress?.toFixed(1) || '0.0'}%
            </div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">+4.8%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Resumen académico */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Información Destacada
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <div className="text-sm text-muted-foreground">Materia Más Popular</div>
                <div className="font-semibold">{academic?.summary?.mostPopularSubject || 'N/A'}</div>
              </div>
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <div className="text-sm text-muted-foreground">Hora Pico de Estudio</div>
                <div className="font-semibold">{academic?.summary?.peakStudyHour || 'N/A'}</div>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribución de Dificultad</CardTitle>
          </CardHeader>
          <CardContent>
            {academic?.details?.difficultyDistribution ? (
              <DonutChart
                data={academic.details.difficultyDistribution.map(item => ({
                  name: item.difficulty,
                  value: item.count,
                  color: getDifficultyColor(item.difficulty)
                }))}
                height={200}
                loading={isLoading}
              />
            ) : (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Fácil</span>
                  <Badge style={{ backgroundColor: getDifficultyColor('Fácil') }}>45%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Medio</span>
                  <Badge style={{ backgroundColor: getDifficultyColor('Medio') }}>40%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Difícil</span>
                  <Badge style={{ backgroundColor: getDifficultyColor('Difícil') }}>15%</Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Gráficos de efectividad */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Efectividad por Hora del Día</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart
              data={studyEffectivenessData}
              dataKeys={['score']}
              colors={['#3B82F6']}
              height={300}
              loading={isLoading}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Materias Populares</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={academic?.metrics?.popularSubjects?.slice(0, 5).map((subject, index) => ({
                name: subject.subjectName,
                value: subject.totalSessions,
                color: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'][index]
              })) || []}
              height={300}
              loading={isLoading}
            />
          </CardContent>
        </Card>
      </div>

      {/* Top conceptos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Progreso de Conceptos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {academic?.metrics?.conceptsProgress?.slice(0, 8).map((concept, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="font-medium">{concept.conceptName}</div>
                  <div className="text-sm text-muted-foreground">
                    {concept.totalAttempts} intentos • {concept.correctAttempts} correctos
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-center">
                    <div className={`text-lg font-bold ${getPerformanceColor(concept.averageScore)}`}>
                      {concept.averageScore}%
                    </div>
                    <div className="text-xs text-muted-foreground">Promedio</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-foreground">
                      {concept.progressPercentage}%
                    </div>
                    <div className="text-xs text-muted-foreground">Progreso</div>
                  </div>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${concept.progressPercentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )) || (
              <div className="text-center py-8 text-muted-foreground">
                No hay datos de conceptos disponibles
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Materias detalladas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Análisis por Materia
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {academic?.metrics?.popularSubjects?.slice(0, 6).map((subject, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="font-medium">{subject.subjectName}</div>
                  <div className="text-sm text-muted-foreground">
                    {subject.totalUsers} usuarios activos
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-foreground">
                      {subject.totalSessions.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">Sesiones</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-foreground">
                      {subject.avgSessionDuration.toFixed(1)}min
                    </div>
                    <div className="text-xs text-muted-foreground">Duración</div>
                  </div>
                  {academic?.details?.subjectDropoutRates && (
                    <div className="text-center">
                      <div className="text-lg font-bold text-red-600">
                        {academic.details.subjectDropoutRates.find(s => s.subjectName === subject.subjectName)?.dropoutRate?.toFixed(1) || '0.0'}%
                      </div>
                      <div className="text-xs text-muted-foreground">Abandono</div>
                    </div>
                  )}
                </div>
              </div>
            )) || (
              <div className="text-center py-8 text-muted-foreground">
                No hay datos de materias disponibles
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Metadata */}
      {academic?.metadata && (
        <Card>
          <CardHeader>
            <CardTitle>Estado de los Datos Académicos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">Período Analizado</div>
                <div className="font-semibold">{academic.metadata.period} días</div>
              </div>
              <div>
                <div className="text-muted-foreground">Última Actualización</div>
                <div className="font-semibold">
                  {new Date(academic.metadata.timestamp).toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">Puntos de Datos</div>
                <div className="font-semibold">
                  {academic.metadata.dataPoints.concepts} conceptos • {academic.metadata.dataPoints.subjects} materias
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}