'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart } from '@/components/charts/LineChart';
import { DonutChart } from '@/components/charts/DonutChart';
import { useKPIs } from '@/hooks/useKPIs';
import { BarChart3, CalendarDays, RefreshCw, TrendingUp, Users, Clock, MousePointer } from 'lucide-react';

export default function AnalyticsPage() {
  const [period, setPeriod] = useState(30);
  const { data: kpis, isLoading, refetch } = useKPIs(period, true, true);

  const trendData = kpis?.trends?.historicalData || [];

  // Datos simulados para analytics avanzados
  const pageViewsData = [
    { date: '2025-09-17', views: 45000, unique: 32000 },
    { date: '2025-09-18', views: 48000, unique: 34000 },
    { date: '2025-09-19', views: 52000, unique: 36000 },
    { date: '2025-09-20', views: 49000, unique: 33000 },
    { date: '2025-09-21', views: 54000, unique: 38000 },
    { date: '2025-09-22', views: 51000, unique: 35000 },
    { date: '2025-09-23', views: 56000, unique: 39000 },
  ];

  const deviceData = [
    { name: 'Desktop', value: 45, color: '#3B82F6' },
    { name: 'Mobile', value: 40, color: '#10B981' },
    { name: 'Tablet', value: 15, color: '#F59E0B' },
  ];

  const trafficSources = [
    { name: 'Búsqueda Orgánica', value: 35, color: '#3B82F6' },
    { name: 'Directo', value: 25, color: '#10B981' },
    { name: 'Redes Sociales', value: 20, color: '#F59E0B' },
    { name: 'Referencias', value: 12, color: '#EF4444' },
    { name: 'Email', value: 8, color: '#8B5CF6' },
  ];

  const popularPages = [
    { page: '/dashboard', views: 12500, bounce: 25 },
    { page: '/cursos/matematicas', views: 8900, bounce: 30 },
    { page: '/perfil', views: 7200, bounce: 45 },
    { page: '/ejercicios', views: 6800, bounce: 20 },
    { page: '/estadisticas', views: 5400, bounce: 35 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            Analytics
          </h1>
          <p className="text-muted-foreground">
            Análisis detallado de comportamiento y engagement de usuarios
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

      {/* KPIs de Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <MousePointer className="h-4 w-4" />
              Page Views
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {pageViewsData.reduce((sum, day) => sum + day.views, 0).toLocaleString()}
            </div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">+12.3%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Usuarios Únicos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {pageViewsData.reduce((sum, day) => sum + day.unique, 0).toLocaleString()}
            </div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">+8.7%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Tiempo en Página
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              4m 32s
            </div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">+5.2%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Bounce Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              32.4%
            </div>
            <div className="flex items-center text-sm text-red-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">+2.1%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos principales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Page Views Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Tendencia de Page Views</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart
              data={pageViewsData}
              dataKeys={['views', 'unique']}
              colors={['#3B82F6', '#10B981']}
              height={300}
              loading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Usuarios Activos */}
        <Card>
          <CardHeader>
            <CardTitle>Usuarios Activos</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart
              data={trendData}
              dataKeys={['dau', 'wau']}
              colors={['#EF4444', '#F59E0B']}
              height={300}
              loading={isLoading}
            />
          </CardContent>
        </Card>
      </div>

      {/* Analytics detallados */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Dispositivos */}
        <Card>
          <CardHeader>
            <CardTitle>Dispositivos</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={deviceData}
              height={250}
              loading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Fuentes de Tráfico */}
        <Card>
          <CardHeader>
            <CardTitle>Fuentes de Tráfico</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={trafficSources}
              height={250}
              loading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Páginas Populares */}
        <Card>
          <CardHeader>
            <CardTitle>Páginas Más Visitadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {popularPages.map((page, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-sm">{page.page}</div>
                    <div className="text-xs text-muted-foreground">
                      {page.views.toLocaleString()} views • {page.bounce}% bounce
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Métricas de engagement */}
      <Card>
        <CardHeader>
          <CardTitle>Métricas de Engagement Detalladas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-foreground">
                {kpis?.engagement.totalSessions?.toLocaleString() || '0'}
              </div>
              <div className="text-sm text-muted-foreground">Sesiones Totales</div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-foreground">
                {((kpis?.engagement.totalSessions || 0) / (kpis?.engagement.activeUsers || 1)).toFixed(1)}
              </div>
              <div className="text-sm text-muted-foreground">Páginas por Sesión</div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-foreground">
                {kpis?.engagement.averageSessionTime?.toFixed(1) || '0.0'} min
              </div>
              <div className="text-sm text-muted-foreground">Duración Promedio</div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-foreground">
                {((1 - 0.324) * 100).toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Retención</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Comparativas por período - Temporalmente comentado para build */}
      {false && kpis?.comparisons && (
        <Card>
          <CardHeader>
            <CardTitle>Comparativas de Rendimiento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground">
              Métricas comparativas en desarrollo
            </div>
          </CardContent>
        </Card>
      )}

      {/* Comparativas simplificadas */}
      <Card>
        <CardHeader>
          <CardTitle>Comparativas de Rendimiento</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h3 className="font-semibold">Retención de Usuarios</h3>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">7 días:</span>
                  <span className="font-medium">85.3%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">30 días:</span>
                  <span className="font-medium">72.1%</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Nuevos Usuarios</h3>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Hoy:</span>
                  <span className="font-medium">542</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Ayer:</span>
                  <span className="font-medium">489</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Conversión</h3>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Free to Paid:</span>
                  <span className="font-medium">2.8%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Trial to Paid:</span>
                  <span className="font-medium">15.6%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}