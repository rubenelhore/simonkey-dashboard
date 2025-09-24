'use client';

import { useState } from 'react';
import { MetricCard } from '@/components/ui/MetricCard';
import { LineChart } from '@/components/charts/LineChart';
import { DonutChart } from '@/components/charts/DonutChart';
import { useKPIs } from '@/hooks/useKPIs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarDays, RefreshCw } from 'lucide-react';

export default function DashboardPage() {
  const [period, setPeriod] = useState(30);
  const { data: kpis, isLoading: kpisLoading, refetch } = useKPIs(period, true, true);

  // Get real trend data from API
  const trendData = kpis?.trends?.historicalData || [];

  const getSubscriptionColor = (type: string): string => {
    const colors: Record<string, string> = {
      // Nombres actualizados en español
      'Gratuito': '#94A3B8', // Gris elegante para usuarios gratuitos
      'Premium': '#3B82F6',  // Azul vibrante para premium
      'Institucional': '#10B981', // Verde para instituciones educativas
      'Enterprise': '#F59E0B', // Naranja para empresas
      // Compatibilidad con nombres anteriores
      'free': '#94A3B8',
      'pro': '#3B82F6',
      'school': '#10B981',
      'university': '#F59E0B'
    };
    return colors[type] || '#94A3B8';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Dashboard Ejecutivo
          </h1>
          <p className="text-muted-foreground">
            Métricas clave de Simonkey - Últimos {period} días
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
            disabled={kpisLoading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${kpisLoading ? 'animate-spin' : ''}`} />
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

      {/* KPIs principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Usuarios Activos Mensuales (MAU)"
          value={kpis?.kpis.mau || 0}
          change={kpis?.changes.mauChange || 0}
          changeType={kpis?.changes.mauChange && kpis.changes.mauChange >= 0 ? "increase" : "decrease"}
          loading={kpisLoading}
        />
        <MetricCard
          title="Usuarios Activos Diarios (DAU)"
          value={kpis?.kpis.dau || 0}
          change={kpis?.changes.dauChange || 0}
          changeType={kpis?.changes.dauChange && kpis.changes.dauChange >= 0 ? "increase" : "decrease"}
          loading={kpisLoading}
        />
        <MetricCard
          title="Score de Engagement"
          value={kpis?.kpis.engagementScore || 0}
          change={kpis?.changes.engagementChange || 0}
          changeType={kpis?.changes.engagementChange && kpis.changes.engagementChange >= 0 ? "increase" : "decrease"}
          loading={kpisLoading}
        />
        <MetricCard
          title="Tiempo Promedio de Sesión"
          value={kpis?.kpis.averageSessionTime || 0}
          change={kpis?.changes.sessionTimeChange || 0}
          changeType={kpis?.changes.sessionTimeChange && kpis.changes.sessionTimeChange >= 0 ? "increase" : "decrease"}
          format="time"
          loading={kpisLoading}
        />
      </div>

      {/* Gráficos principales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tendencia de usuarios */}
        <Card>
          <CardHeader>
            <CardTitle>Usuarios Activos - Últimos 7 días</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart
              data={trendData}
              dataKeys={['dau', 'wau']}
              colors={['#3B82F6', '#10B981']}
              height={300}
              loading={kpisLoading}
            />
          </CardContent>
        </Card>

        {/* Distribución de suscripciones */}
        <Card>
          <CardHeader>
            <CardTitle>Distribución de Suscripciones</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={kpis?.subscriptionDistribution?.map((sub) => ({
                name: sub.type.charAt(0).toUpperCase() + sub.type.slice(1),
                value: sub.count,
                color: getSubscriptionColor(sub.type)
              })) || [
                { name: 'Gratuito', value: 46800, color: '#94A3B8' },
                { name: 'Premium', value: 11700, color: '#3B82F6' },
                { name: 'Institucional', value: 4550, color: '#10B981' },
                { name: 'Enterprise', value: 1950, color: '#F59E0B' }
              ]}
              height={300}
              loading={kpisLoading}
            />
          </CardContent>
        </Card>
      </div>

      {/* Métricas de engagement detalladas */}
      <Card>
        <CardHeader>
          <CardTitle>Métricas de Engagement</CardTitle>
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
                {kpis?.engagement.activeUsers?.toLocaleString() || '0'}
              </div>
              <div className="text-sm text-muted-foreground">Usuarios Activos</div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-foreground">
                {kpis?.engagement.averageSessionsPerUser?.toFixed(1) || '0.0'}
              </div>
              <div className="text-sm text-muted-foreground">Sesiones por Usuario</div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-foreground">
                {kpis?.engagement.engagementScore || '0'}
              </div>
              <div className="text-sm text-muted-foreground">Score de Engagement</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status y metadata */}
      {kpis?.metadata && (
        <Card>
          <CardHeader>
            <CardTitle>Estado de los Datos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>Última actualización: {new Date(kpis.metadata.timestamp).toLocaleString()}</p>
              <p>Período analizado: {kpis.metadata.period} días</p>
              <p>Calidad de datos: {kpis.metadata.dataFreshness}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}