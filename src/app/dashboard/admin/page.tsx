'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LineChart } from '@/components/charts/LineChart';
import {
  Shield,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Server,
  Database,
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  TrendingUp,
  TrendingDown,
  Calendar,
  Bell,
  Settings,
  Download
} from 'lucide-react';

export default function AdminPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('24h');

  // Datos del sistema
  const systemHealth = {
    status: 'healthy',
    uptime: '99.98%',
    responseTime: '245ms',
    errorRate: '0.02%',
    lastIncident: '15 días atrás'
  };

  const serverMetrics = {
    cpuUsage: 23,
    memoryUsage: 67,
    diskUsage: 45,
    networkUsage: 12
  };

  const recentActivity = [
    {
      id: 1,
      type: 'user_action',
      description: 'Usuario admin@simonkey.com inició sesión',
      timestamp: '2025-09-23 17:30:00',
      severity: 'info'
    },
    {
      id: 2,
      type: 'system',
      description: 'Backup automático completado exitosamente',
      timestamp: '2025-09-23 17:00:00',
      severity: 'success'
    },
    {
      id: 3,
      type: 'security',
      description: 'Intento de acceso no autorizado detectado y bloqueado',
      timestamp: '2025-09-23 16:45:00',
      severity: 'warning'
    },
    {
      id: 4,
      type: 'performance',
      description: 'Tiempo de respuesta de API incrementado temporalmente',
      timestamp: '2025-09-23 16:30:00',
      severity: 'warning'
    },
    {
      id: 5,
      type: 'maintenance',
      description: 'Mantenimiento de base de datos programado completado',
      timestamp: '2025-09-23 15:00:00',
      severity: 'info'
    }
  ];

  const performanceData = [
    { time: '00:00', responseTime: 220, requests: 1200 },
    { time: '04:00', responseTime: 189, requests: 890 },
    { time: '08:00', responseTime: 267, requests: 2100 },
    { time: '12:00', responseTime: 298, requests: 3400 },
    { time: '16:00', responseTime: 245, requests: 2800 },
    { time: '20:00', responseTime: 201, requests: 1900 }
  ];

  const adminUsers = [
    {
      name: 'Carlos Admin',
      email: 'carlos@simonkey.com',
      role: 'Super Admin',
      lastLogin: '2025-09-23 17:30',
      status: 'online'
    },
    {
      name: 'María Supervisor',
      email: 'maria@simonkey.com',
      role: 'Content Admin',
      lastLogin: '2025-09-23 16:15',
      status: 'offline'
    },
    {
      name: 'Juan Moderador',
      email: 'juan@simonkey.com',
      role: 'Moderator',
      lastLogin: '2025-09-23 14:20',
      status: 'offline'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'success':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      case 'error':
        return 'text-red-600';
      default:
        return 'text-blue-600';
    }
  };

  const getSeverityBadge = (severity: string) => {
    const variants = {
      'success': 'default',
      'warning': 'outline',
      'error': 'destructive',
      'info': 'secondary'
    } as const;
    return variants[severity as keyof typeof variants] || 'secondary';
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_action':
        return <Users className="h-4 w-4" />;
      case 'security':
        return <Shield className="h-4 w-4" />;
      case 'system':
        return <Server className="h-4 w-4" />;
      case 'performance':
        return <Activity className="h-4 w-4" />;
      case 'maintenance':
        return <Settings className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    return status === 'online' ? 'text-green-600' : 'text-gray-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Shield className="h-8 w-8 text-blue-600" />
            Panel de Administración
          </h1>
          <p className="text-muted-foreground">
            Monitoreo del sistema y gestión administrativa de Simonkey
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar Logs
          </Button>
          <Button size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Configuración
          </Button>
        </div>
      </div>

      {/* Estado del sistema */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            Estado del Sistema
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">OPERATIVO</div>
              <div className="text-sm text-muted-foreground">Estado General</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{systemHealth.uptime}</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{systemHealth.responseTime}</div>
              <div className="text-sm text-muted-foreground">Tiempo de Respuesta</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{systemHealth.errorRate}</div>
              <div className="text-sm text-muted-foreground">Tasa de Error</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{systemHealth.lastIncident}</div>
              <div className="text-sm text-muted-foreground">Último Incidente</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Métricas del servidor */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Cpu className="h-4 w-4" />
              CPU
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {serverMetrics.cpuUsage}%
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${serverMetrics.cpuUsage}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Database className="h-4 w-4" />
              Memoria
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {serverMetrics.memoryUsage}%
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-yellow-600 h-2 rounded-full transition-all"
                style={{ width: `${serverMetrics.memoryUsage}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <HardDrive className="h-4 w-4" />
              Disco
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {serverMetrics.diskUsage}%
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all"
                style={{ width: `${serverMetrics.diskUsage}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Wifi className="h-4 w-4" />
              Red
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {serverMetrics.networkUsage}%
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full transition-all"
                style={{ width: `${serverMetrics.networkUsage}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráfico de rendimiento */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Rendimiento del Sistema</span>
            <div className="flex gap-2">
              {['1h', '24h', '7d', '30d'].map((period) => (
                <Button
                  key={period}
                  variant={selectedPeriod === period ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedPeriod(period)}
                >
                  {period}
                </Button>
              ))}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LineChart
            data={performanceData}
            dataKeys={['responseTime', 'requests']}
            colors={['#3B82F6', '#10B981']}
            height={300}
          />
        </CardContent>
      </Card>

      {/* Actividad reciente y usuarios admin */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Actividad reciente */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Actividad Reciente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className={`mt-0.5 ${getSeverityColor(activity.severity)}`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{activity.description}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                      <Calendar className="h-3 w-3" />
                      {activity.timestamp}
                      <Badge variant={getSeverityBadge(activity.severity)} className="ml-auto">
                        {activity.severity}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Usuarios administrativos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Usuarios Administrativos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {adminUsers.map((user, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-medium">{user.name}</div>
                      <div className="text-sm text-muted-foreground">{user.email}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline">{user.role}</Badge>
                    <div className="text-xs text-muted-foreground mt-1">
                      <span className={getStatusColor(user.status)}>
                        ● {user.status === 'online' ? 'En línea' : 'Desconectado'}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Último acceso: {user.lastLogin}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alertas y notificaciones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
            Alertas del Sistema
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <div className="flex-1">
                <div className="text-sm font-medium">Mantenimiento Programado</div>
                <div className="text-xs text-muted-foreground">
                  Se realizará mantenimiento de base de datos el 25/09/2025 a las 02:00 AM
                </div>
              </div>
              <Badge variant="outline">Programado</Badge>
            </div>

            <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <Bell className="h-5 w-5 text-blue-600" />
              <div className="flex-1">
                <div className="text-sm font-medium">Actualización Disponible</div>
                <div className="text-xs text-muted-foreground">
                  Nueva versión del sistema disponible: v2.1.3
                </div>
              </div>
              <Badge variant="secondary">Info</Badge>
            </div>

            <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="flex-1">
                <div className="text-sm font-medium">Backup Completado</div>
                <div className="text-xs text-muted-foreground">
                  Respaldo automático realizado exitosamente a las 17:00
                </div>
              </div>
              <Badge variant="default">Completado</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}