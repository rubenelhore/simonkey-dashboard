'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { DonutChart } from '@/components/charts/DonutChart';
import {
  BookOpen,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Users,
  Clock,
  TrendingUp,
  FileText,
  Video,
  Image,
  Download,
  Upload,
  Filter
} from 'lucide-react';

export default function ContentPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // Datos simulados de contenido
  const contentData = [
    {
      id: 1,
      title: 'Álgebra Básica - Ecuaciones Lineales',
      type: 'lesson',
      subject: 'Matemáticas',
      views: 12500,
      duration: '25 min',
      difficulty: 'Medio',
      status: 'published',
      lastUpdated: '2025-09-20',
      author: 'Prof. María González'
    },
    {
      id: 2,
      title: 'Introducción a la Geometría',
      type: 'video',
      subject: 'Matemáticas',
      views: 8900,
      duration: '18 min',
      difficulty: 'Fácil',
      status: 'published',
      lastUpdated: '2025-09-18',
      author: 'Prof. Juan Pérez'
    },
    {
      id: 3,
      title: 'Ejercicios de Trigonometría',
      type: 'exercise',
      subject: 'Matemáticas',
      views: 6700,
      duration: '30 min',
      difficulty: 'Difícil',
      status: 'draft',
      lastUpdated: '2025-09-15',
      author: 'Prof. Ana Rodríguez'
    },
    {
      id: 4,
      title: 'Química Orgánica - Hidrocarburos',
      type: 'lesson',
      subject: 'Química',
      views: 5400,
      duration: '35 min',
      difficulty: 'Difícil',
      status: 'published',
      lastUpdated: '2025-09-22',
      author: 'Prof. Carlos Martín'
    },
    {
      id: 5,
      title: 'Historia de México - Independencia',
      type: 'lesson',
      subject: 'Historia',
      views: 4200,
      duration: '40 min',
      difficulty: 'Medio',
      status: 'published',
      lastUpdated: '2025-09-19',
      author: 'Prof. Laura Silva'
    },
  ];

  const contentStats = {
    totalContent: 1250,
    totalViews: 89400,
    avgRating: 4.7,
    totalAuthors: 45
  };

  const contentByType = [
    { name: 'Lecciones', value: 45, color: '#3B82F6' },
    { name: 'Videos', value: 30, color: '#10B981' },
    { name: 'Ejercicios', value: 20, color: '#F59E0B' },
    { name: 'Evaluaciones', value: 5, color: '#EF4444' },
  ];

  const contentBySubject = [
    { name: 'Matemáticas', value: 35, color: '#3B82F6' },
    { name: 'Física', value: 25, color: '#10B981' },
    { name: 'Química', value: 20, color: '#F59E0B' },
    { name: 'Historia', value: 12, color: '#EF4444' },
    { name: 'Otros', value: 8, color: '#8B5CF6' },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'lesson':
        return <BookOpen className="h-4 w-4" />;
      case 'video':
        return <Video className="h-4 w-4" />;
      case 'exercise':
        return <FileText className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      'published': 'default',
      'draft': 'secondary',
      'archived': 'outline'
    } as const;
    return variants[status as keyof typeof variants] || 'secondary';
  };

  const getDifficultyBadge = (difficulty: string) => {
    const variants = {
      'Fácil': 'secondary',
      'Medio': 'outline',
      'Difícil': 'destructive'
    } as const;
    return variants[difficulty as keyof typeof variants] || 'secondary';
  };

  const filteredContent = contentData.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-blue-600" />
            Gestión de Contenido
          </h1>
          <p className="text-muted-foreground">
            Administra y analiza el contenido educativo de Simonkey
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Importar
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Contenido
          </Button>
        </div>
      </div>

      {/* KPIs de contenido */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Total Contenido
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {contentStats.totalContent.toLocaleString()}
            </div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">+24 este mes</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Visualizaciones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {contentStats.totalViews.toLocaleString()}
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
              <TrendingUp className="h-4 w-4" />
              Rating Promedio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {contentStats.avgRating}/5.0
            </div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">+0.2</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Autores Activos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {contentStats.totalAuthors}
            </div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="ml-1">+3 nuevos</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Análisis de contenido */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Contenido por Tipo</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={contentByType}
              height={250}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contenido por Materia</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={contentBySubject}
              height={250}
            />
          </CardContent>
        </Card>
      </div>

      {/* Lista de contenido */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Biblioteca de Contenido</span>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar contenido..."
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
            {filteredContent.map((content) => (
              <div key={content.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    {getTypeIcon(content.type)}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{content.title}</div>
                    <div className="text-sm text-muted-foreground">
                      por {content.author} • {content.subject}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-sm font-medium">{content.views.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Views</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-medium flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {content.duration}
                    </div>
                    <div className="text-xs text-muted-foreground">Duración</div>
                  </div>
                  <Badge variant={getDifficultyBadge(content.difficulty)}>
                    {content.difficulty}
                  </Badge>
                  <Badge variant={getStatusBadge(content.status)}>
                    {content.status === 'published' ? 'Publicado' : 'Borrador'}
                  </Badge>
                  <div className="text-xs text-muted-foreground">
                    {new Date(content.lastUpdated).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Métricas de engagement de contenido */}
      <Card>
        <CardHeader>
          <CardTitle>Top Contenido Más Popular</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {contentData.slice(0, 5).map((content, index) => (
              <div key={content.id} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{content.title}</div>
                  <div className="text-xs text-muted-foreground">{content.subject}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium">{content.views.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">Views</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium">{content.duration}</div>
                  <div className="text-xs text-muted-foreground">Duración</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}