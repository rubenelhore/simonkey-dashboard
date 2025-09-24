'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { LineChart } from '@/components/charts/LineChart';
import { DonutChart } from '@/components/charts/DonutChart';
import { useKPIs } from '@/hooks/useKPIs';
import {
  Users,
  Search,
  Filter,
  Download,
  UserPlus,
  Calendar,
  MapPin,
  Clock,
  TrendingUp,
  School,
  GraduationCap
} from 'lucide-react';

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [period, setPeriod] = useState(30);
  const { data: kpis, isLoading } = useKPIs(period, true, true);

  // Datos simulados de usuarios
  const users = [
    {
      id: 1,
      name: 'María González',
      email: 'maria.gonzalez@email.com',
      subscription: 'Pro',
      joinDate: '2024-01-15',
      lastActive: '2025-09-23',
      country: 'México',
      sessionsCount: 45,
      totalTime: 680,
      status: 'active'
    },
    {
      id: 2,
      name: 'Juan Pérez',
      email: 'juan.perez@email.com',
      subscription: 'Free',
      joinDate: '2024-03-20',
      lastActive: '2025-09-22',
      country: 'España',
      sessionsCount: 23,
      totalTime: 340,
      status: 'active'
    },
    {
      id: 3,
      name: 'Ana Rodriguez',
      email: 'ana.rodriguez@email.com',
      subscription: 'School',
      joinDate: '2024-02-10',
      lastActive: '2025-09-21',
      country: 'Colombia',
      sessionsCount: 67,
      totalTime: 890,
      status: 'active'
    },
    {
      id: 4,
      name: 'Carlos Martín',
      email: 'carlos.martin@email.com',
      subscription: 'University',
      joinDate: '2024-01-05',
      lastActive: '2025-09-20',
      country: 'Argentina',
      sessionsCount: 89,
      totalTime: 1240,
      status: 'active'
    },
    {
      id: 5,
      name: 'Laura Silva',
      email: 'laura.silva@email.com',
      subscription: 'Free',
      joinDate: '2024-04-12',
      lastActive: '2025-09-15',
      country: 'Chile',
      sessionsCount: 12,
      totalTime: 180,
      status: 'inactive'
    }
  ];

  const userGrowthData = [
    { date: '2025-09-17', newUsers: 125, totalUsers: 161500 },
    { date: '2025-09-18', newUsers: 142, totalUsers: 161642 },
    { date: '2025-09-19', newUsers: 158, totalUsers: 161800 },
    { date: '2025-09-20', newUsers: 134, totalUsers: 161934 },
    { date: '2025-09-21', newUsers: 167, totalUsers: 162101 },
    { date: '2025-09-22', newUsers: 145, totalUsers: 162246 },
    { date: '2025-09-23', newUsers: 189, totalUsers: 162435 },
  ];

  const countryData = [
    { name: 'México', value: 35, color: '#3B82F6' },
    { name: 'España', value: 25, color: '#10B981' },
    { name: 'Colombia', value: 15, color: '#F59E0B' },
    { name: 'Argentina', value: 12, color: '#EF4444' },
    { name: 'Chile', value: 8, color: '#8B5CF6' },
    { name: 'Otros', value: 5, color: '#6B7280' },
  ];

  const ageGroupData = [
    { name: '13-17', value: 28, color: '#3B82F6' },
    { name: '18-24', value: 32, color: '#10B981' },
    { name: '25-34', value: 25, color: '#F59E0B' },
    { name: '35-44', value: 12, color: '#EF4444' },
    { name: '45+', value: 3, color: '#8B5CF6' },
  ];

  const getSubscriptionBadge = (subscription: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      'Free': 'secondary',
      'Pro': 'default',
      'School': 'outline',
      'University': 'destructive'
    };
    return variants[subscription] || 'secondary';
  };

  const getStatusBadge = (status: string) => {
    return status === 'active' ? 'default' : 'secondary';
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Users className="h-8 w-8 text-blue-600" />
            Gestión de Usuarios
          </h1>
          <p className="text-muted-foreground">
            Administra y analiza la base de usuarios de Simonkey
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button size="sm">
            <UserPlus className="h-4 w-4 mr-2" />
            Invitar Usuario
          </Button>
        </div>
      </div>

      {/* KPIs de usuarios */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Usuarios
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {kpis?.kpis.totalUsers?.toLocaleString() || '0'}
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
              <UserPlus className="h-4 w-4" />
              Usuarios Nuevos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {userGrowthData[userGrowthData.length - 1]?.newUsers || 0}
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
              Usuarios Activos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {kpis?.kpis.dau?.toLocaleString() || '0'}
            </div>
            <div className="flex items-center text-sm text-red-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">-1.8%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              Retención 30d
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {kpis?.comparisons?.retention?.day30?.retentionRate || 0}%
            </div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">+2.1%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos de usuarios */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crecimiento de usuarios */}
        <Card>
          <CardHeader>
            <CardTitle>Crecimiento de Usuarios</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart
              data={userGrowthData}
              dataKeys={['newUsers', 'totalUsers']}
              colors={['#3B82F6', '#10B981']}
              height={300}
              loading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Distribución por país */}
        <Card>
          <CardHeader>
            <CardTitle>Usuarios por País</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={countryData}
              height={300}
              loading={isLoading}
            />
          </CardContent>
        </Card>
      </div>

      {/* Análisis demográfico */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grupos de edad */}
        <Card>
          <CardHeader>
            <CardTitle>Distribución por Edad</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={ageGroupData}
              height={250}
              loading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Distribución de suscripciones */}
        <Card>
          <CardHeader>
            <CardTitle>Tipos de Suscripción</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={kpis?.subscriptionDistribution?.map((sub) => {
                const getSubscriptionColor = (type: string): string => {
                  const colors: Record<string, string> = {
                    'Gratuito': '#94A3B8', // Gris elegante para usuarios gratuitos
                    'Premium': '#3B82F6',  // Azul vibrante para premium
                    'Institucional': '#10B981', // Verde para instituciones educativas
                    'Enterprise': '#F59E0B', // Naranja para empresas
                    'free': '#94A3B8',
                    'pro': '#3B82F6',
                    'school': '#10B981',
                    'university': '#F59E0B'
                  };
                  return colors[type] || '#94A3B8';
                };

                return {
                  name: sub.type.charAt(0).toUpperCase() + sub.type.slice(1).replace('_', ' '),
                  value: sub.count,
                  color: getSubscriptionColor(sub.type)
                };
              }) || []}
              height={250}
              loading={isLoading}
            />
          </CardContent>
        </Card>
      </div>

      {/* Lista de usuarios */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Lista de Usuarios</span>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar usuarios..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-64"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredUsers.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-sm text-muted-foreground">{user.email}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-sm font-medium">{user.sessionsCount}</div>
                    <div className="text-xs text-muted-foreground">Sesiones</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-medium">{Math.floor(user.totalTime / 60)}h</div>
                    <div className="text-xs text-muted-foreground">Tiempo total</div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {user.country}
                  </div>
                  <Badge variant={getSubscriptionBadge(user.subscription)}>
                    {user.subscription}
                  </Badge>
                  <Badge variant={getStatusBadge(user.status)}>
                    {user.status === 'active' ? 'Activo' : 'Inactivo'}
                  </Badge>
                  <div className="text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(user.lastActive).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}